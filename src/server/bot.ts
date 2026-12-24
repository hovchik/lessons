import { and, asc, eq, gt, isNotNull, ne, sql } from "drizzle-orm";
import { newCode, normalizeCode, ownedClass } from "./classes";
import { getDb, schema } from "./db/client";
import type { I18nText } from "./db/schema";
import { LIMITS, refund, take } from "./rate-limit";
import { pick } from "@/lib/utils";

/**
 * A Telegram bot per class. The teacher makes it in @BotFather and gives the site its token; a parent
 * or pupil sends it /start and the class's bot password, and from then on gets the class's posts.
 * The bot knows only chat numbers, so it never says anything about one child.
 *
 * The server asks Telegram for news (long polling), which needs no public address. One server worker
 * at a time does it, the one holding the lease in app_meta.
 */

type Reply = { ok: boolean; result?: unknown; error_code?: number; parameters?: { retry_after?: number } };
/** `error_code` 0 means Telegram could not be reached. */
export type Api = (token: string, method: string, body?: object, signal?: AbortSignal) => Promise<Reply>;
type Message = { chat: { id: number; type: string }; from?: { language_code?: string }; text?: string };
export type Update = { update_id: number; message?: Message };

const TOKEN = /^\d{5,20}:[A-Za-z0-9_-]{30,100}$/;
const PASS_LENGTH = 8;
const POLL_SECONDS = 25;

const telegram: Api = async (token, method, body = {}, signal) => {
  const timeout = AbortSignal.timeout(method === "getUpdates" ? (POLL_SECONDS + 10) * 1000 : 10_000);
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    });
    return (await res.json()) as Reply;
  } catch {
    return { ok: false, error_code: 0 }; // not logged: the address holds the token
  }
};

const T = {
  ask: {
    en: "Hello! This is the bot of class “{name}”. Send me the password the teacher gave you.",
    hy: "Բարև Ձեզ։ Սա «{name}» դասարանի բոտն է։ Ուղարկեք գաղտնաբառը, որը տվել է ուսուցիչը։",
    ru: "Здравствуйте! Это бот класса «{name}». Отправьте пароль, который дал учитель.",
  },
  wrong: { en: "This password is not right. Check it with the teacher.", hy: "Գաղտնաբառը սխալ է։ Ստուգեք այն ուսուցչի հետ։", ru: "Пароль неверный. Уточните его у учителя." },
  wait: { en: "Too many tries. Try again in 15 minutes.", hy: "Չափազանց շատ փորձեր։ Փորձեք 15 րոպեից։", ru: "Слишком много попыток. Попробуйте через 15 минут." },
  welcome: {
    en: "Done! You will get the messages and tasks of class “{name}” here. To stop, send /stop.",
    hy: "Պատրաստ է։ Այստեղ կստանաք «{name}» դասարանի հաղորդագրություններն ու առաջադրանքները։ Դադարեցնելու համար ուղարկեք /stop։",
    ru: "Готово! Здесь будут сообщения и задания класса «{name}». Чтобы отписаться, отправьте /stop.",
  },
  already: {
    en: "You are getting the messages of class “{name}”. The teacher does not see what you write here. To stop, send /stop.",
    hy: "Դուք ստանում եք «{name}» դասարանի հաղորդագրությունները։ Ուսուցիչը չի տեսնում այստեղ գրածը։ Դադարեցնելու համար ուղարկեք /stop։",
    ru: "Вы получаете сообщения класса «{name}». Учитель не видит то, что вы пишете здесь. Чтобы отписаться, отправьте /stop.",
  },
  stopped: { en: "You will get no more messages. To come back, send /start.", hy: "Այլևս հաղորդագրություններ չեք ստանա։ Վերադառնալու համար ուղարկեք /start։", ru: "Сообщений больше не будет. Чтобы вернуться, отправьте /start." },
  task: { en: "Task, due {day}", hy: "Առաջադրանք՝ մինչև {day}", ru: "Задание до {day}" },
} satisfies Record<string, I18nText>;

// ---- What the teacher does ----

export async function connectBot(ownerId: string, classId: string, rawToken: string, api: Api = telegram): Promise<{ name: string; pass: string } | { error: "class" | "token" | "used" | "offline" }> {
  const c = await ownedClass(ownerId, classId);
  if (!c) return { error: "class" };
  const token = rawToken.trim();
  if (!TOKEN.test(token)) return { error: "token" };
  const me = await api(token, "getMe");
  if (!me.ok) return { error: me.error_code === 401 || me.error_code === 404 ? "token" : "offline" };
  const db = await getDb();
  const cl = schema.classes;
  if (await db.select({ id: cl.id }).from(cl).where(and(eq(cl.botToken, token), ne(cl.id, classId))).get()) return { error: "used" };
  await api(token, "deleteWebhook"); // a bot with a webhook can't be polled
  const name = (me.result as { username: string }).username;
  const pass = newCode(PASS_LENGTH);
  await db.batch([db.update(cl).set({ botToken: token, botName: name, botPass: pass, botDown: false }).where(eq(cl.id, classId)), db.delete(schema.botChats).where(eq(schema.botChats.classId, classId))]);
  return { name, pass };
}

/** A new password. Everyone has to give it again: that is how a teacher shuts one person out. */
export async function renewPass(ownerId: string, classId: string) {
  const c = await ownedClass(ownerId, classId);
  if (!c?.botToken) return false;
  const db = await getDb();
  await db.batch([db.update(schema.classes).set({ botPass: newCode(PASS_LENGTH) }).where(eq(schema.classes.id, classId)), db.delete(schema.botChats).where(eq(schema.botChats.classId, classId))]);
  return true;
}

export async function disconnectBot(ownerId: string, classId: string) {
  if (!(await ownedClass(ownerId, classId))) return false;
  const db = await getDb();
  await db.batch([db.update(schema.classes).set({ botToken: null, botName: null, botPass: null }).where(eq(schema.classes.id, classId)), db.delete(schema.botChats).where(eq(schema.botChats.classId, classId))]);
  return true;
}

export async function chatCount(classId: string) {
  const db = await getDb();
  const row = await db.select({ n: sql<number>`count(*)` }).from(schema.botChats).where(eq(schema.botChats.classId, classId)).get();
  return Number(row?.n ?? 0);
}

// ---- What a parent or pupil does ----

export async function handleUpdate(classId: string, update: Update, api: Api = telegram) {
  const msg = update.message;
  if (!msg?.text || msg.chat.type !== "private") return; // in a group everyone would read the password
  const db = await getDb();
  const cl = schema.classes, bc = schema.botChats;
  // Read each time: the password may have changed since the last message.
  const c = await db.select().from(cl).where(eq(cl.id, classId)).get();
  if (!c?.botToken || !c.botPass) return;
  const chatId = String(msg.chat.id);
  const mine = and(eq(bc.classId, classId), eq(bc.chatId, chatId));
  const say = (text: I18nText) => api(c.botToken!, "sendMessage", { chat_id: chatId, text: pick(text, msg.from?.language_code?.slice(0, 2) ?? "en").replace("{name}", () => c.name) });

  const [, command, rest] = /^\/(\w+)(?:@\w+)?\s*([\s\S]*)$/.exec(msg.text.trim()) ?? [];
  if (command === "stop") {
    await db.delete(bc).where(mine).run();
    return say(T.stopped);
  }
  if (await db.select({ id: bc.chatId }).from(bc).where(mine).get()) return say(T.already);
  const typed = normalizeCode(command ? (command === "start" ? rest : "") : msg.text);
  if (!typed) return say(T.ask);
  const key = `bot-pass:${classId}:${chatId}`;
  if (await take(key, LIMITS.botPassChat)) return say(T.wait);
  if (typed !== c.botPass) return say(T.wrong);
  await refund(key);
  // Only what is posted from now on.
  await db.insert(bc).values({ classId, chatId, lastPostId: sql`(select coalesce(max(${schema.classPosts.id}), 0) from ${schema.classPosts})` }).onConflictDoNothing().run();
  return say(T.welcome);
}

// ---- Sending posts ----

/** Classes Telegram asked us to slow down for, until when. */
const paused = new Map<string, number>();

/** Sends every post to the chats that have not had it. Each chat remembers how far it got, so a restart carries on from there. */
export async function deliver(api: Api = telegram, mayGoOn: () => boolean = () => true) {
  const db = await getDb();
  const cl = schema.classes, bc = schema.botChats, p = schema.classPosts;
  const rows = await db
    .select({ classId: cl.id, className: cl.name, token: cl.botToken, locale: schema.users.locale, chatId: bc.chatId, postId: p.id, kind: p.kind, text: p.text, dueDay: p.dueDay })
    .from(bc)
    .innerJoin(cl, eq(cl.id, bc.classId))
    .innerJoin(schema.users, eq(schema.users.id, cl.ownerId))
    .innerJoin(p, and(eq(p.classId, bc.classId), gt(p.id, bc.lastPostId)))
    .where(isNotNull(cl.botToken))
    .orderBy(asc(p.id))
    .all();
  const byClass = new Map<string, typeof rows>();
  for (const r of rows) byClass.set(r.classId, [...(byClass.get(r.classId) ?? []), r]);

  await Promise.all(
    [...byClass].map(async ([classId, todo]) => {
      if ((paused.get(classId) ?? 0) > Date.now()) return;
      const gone = new Set<string>();
      // One at a time keeps a class under Telegram's 30 messages a second.
      for (const r of todo) {
        if (!mayGoOn()) return;
        if (gone.has(r.chatId)) continue;
        // Taken away since the list was read: a new password, /stop, a removed post.
        const chat = and(eq(bc.classId, classId), eq(bc.chatId, r.chatId));
        const still = await db.select({ id: p.id }).from(bc).innerJoin(p, eq(p.id, r.postId)).where(chat).get();
        if (!still) continue;
        const day = r.dueDay && new Intl.DateTimeFormat(r.locale, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${r.dueDay}T00:00:00Z`));
        const head = day ? `${r.className}\n📌 ${pick(T.task, r.locale).replace("{day}", day)}` : r.className;
        const res = await api(r.token!, "sendMessage", { chat_id: r.chatId, text: `${head}\n\n${r.text}` });
        if (res.error_code === 403) {
          gone.add(r.chatId); // blocked the bot, or deleted their account
          await db.delete(bc).where(chat).run();
        } else if (res.ok || res.error_code === 400) {
          // A message Telegram will never take must not hold up the ones after it.
          await db.update(bc).set({ lastPostId: r.postId }).where(chat).run();
        } else {
          paused.set(classId, Date.now() + (res.parameters?.retry_after ?? 10) * 1000);
          return;
        }
      }
    }),
  );
}

// ---- The background loop ----

const LEASE_MS = 20_000;
const TICK_MS = 3000;

/** Takes or keeps the lease; `mine.until` is the value this worker wrote last. Only one worker's write can succeed. */
export async function holdLease(mine: { until: number }, now = Date.now()) {
  const db = await getDb();
  const until = now + LEASE_MS;
  const m = schema.appMeta;
  const res = await db
    .insert(m)
    .values({ key: "bot_lease", value: until })
    .onConflictDoUpdate({ target: m.key, set: { value: until }, setWhere: sql`${m.value} = ${mine.until} or ${m.value} < ${now}` })
    .run();
  if (res.rowsAffected) mine.until = until;
  return res.rowsAffected > 0;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Asks once for new messages and answers them. Says where to go on from, and how long to wait before asking again. */
export async function pollOnce(classId: string, token: string, offset: number, api: Api = telegram, signal?: AbortSignal): Promise<{ offset: number; wait: number }> {
  const res = await api(token, "getUpdates", { offset, timeout: POLL_SECONDS, allowed_updates: ["message"] }, signal);
  if (signal?.aborted) return { offset, wait: 0 };
  const refused = res.error_code === 401 || res.error_code === 404;
  if (res.ok || refused) {
    const db = await getDb();
    const cl = schema.classes;
    await db.update(cl).set({ botDown: refused }).where(and(eq(cl.id, classId), eq(cl.botToken, token), ne(cl.botDown, refused))).run();
  }
  if (!res.ok) {
    if (res.error_code === 409) {
      console.error(`class bot: another program also reads the bot of class ${classId}`);
      await api(token, "deleteWebhook");
    }
    return { offset, wait: refused ? 60_000 : (res.parameters?.retry_after ?? 5) * 1000 };
  }
  for (const u of res.result as Update[]) {
    offset = u.update_id + 1;
    await handleUpdate(classId, u, api).catch((e) => console.error("class bot: a message failed", e));
  }
  return { offset, wait: 0 };
}

async function poll(classId: string, token: string, signal: AbortSignal) {
  let offset = 0;
  while (!signal.aborted) {
    try {
      const r = await pollOnce(classId, token, offset, telegram, signal);
      offset = r.offset;
      if (r.wait) await sleep(r.wait);
    } catch (e) {
      console.error("class bot: reading messages failed", e instanceof Error ? e.name : ""); // the query in the error holds the token
      await sleep(5000);
    }
  }
}

/** Started once per server worker (src/instrumentation.ts). */
export function startBots() {
  // shortcut: one open request per class bot, all from one worker; move to webhooks at about a thousand bots.
  const polls = new Map<string, AbortController>(); // by "classId token"
  const mine = { until: 0 };
  let ticking = false, sending = false, leader = false;
  const tick = async () => {
    if (ticking) return;
    ticking = true;
    try {
      leader = await holdLease(mine);
      const db = await getDb();
      const cl = schema.classes;
      const bots = leader ? await db.select({ id: cl.id, token: cl.botToken }).from(cl).where(isNotNull(cl.botToken)).all() : [];
      const wanted = new Map(bots.map((b) => [`${b.id} ${b.token}`, b]));
      for (const [key, abort] of polls) {
        if (wanted.has(key)) continue;
        abort.abort();
        polls.delete(key);
      }
      for (const [key, b] of wanted) {
        if (polls.has(key)) continue;
        const abort = new AbortController();
        polls.set(key, abort);
        void poll(b.id, b.token!, abort.signal);
      }
      if (bots.length && !sending) {
        sending = true;
        // Not awaited: a long delivery must not let the lease run out.
        void deliver(telegram, () => leader)
          .catch((e) => console.error("class bot: sending failed", e))
          .finally(() => (sending = false));
      }
    } catch (e) {
      console.error("class bot: the loop failed", e);
    } finally {
      ticking = false;
    }
  };
  setInterval(tick, TICK_MS);
}
