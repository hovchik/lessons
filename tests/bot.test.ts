import { after, before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { Api } from "../src/server/bot";
import { removeDir } from "./tmp";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lessons-bot-"));
process.env.DATABASE_PATH = path.join(dir, "test.db");

type Modules = { client: typeof import("../src/server/db/client"); classes: typeof import("../src/server/classes"); posts: typeof import("../src/server/class-posts"); bot: typeof import("../src/server/bot"); limits: typeof import("../src/server/rate-limit") };
let m: Modules;
let classId: string, pass: string;
const TOKEN = `123456789:${"a".repeat(35)}`;

/** A Telegram that remembers what it was asked to send; `fail` answers with an error for a chat. */
let sent: { chat: string; text: string }[] = [];
let fail: Record<string, { error_code: number; parameters?: { retry_after: number } }> = {};
const api: Api = async (_token, method, body) => {
  if (method === "getMe") return { ok: true, result: { username: "class3a_bot" } };
  if (method !== "sendMessage") return { ok: true, result: true };
  const { chat_id, text } = body as { chat_id: string; text: string };
  if (fail[chat_id]) return { ok: false, ...fail[chat_id] };
  sent.push({ chat: chat_id, text });
  return { ok: true };
};

before(async () => {
  m = { client: await import("../src/server/db/client"), classes: await import("../src/server/classes"), posts: await import("../src/server/class-posts"), bot: await import("../src/server/bot"), limits: await import("../src/server/rate-limit") };
  const db = await m.client.getDb();
  await db.insert(m.client.schema.users).values(["teacher", "other"].map((id) => ({ id, username: id, displayName: id, passwordHash: "x" }))).run();
});
after(() => removeDir(dir));
beforeEach(async () => {
  await m.limits.resetRateLimits();
  sent = [];
  fail = {};
  // A class of its own for each test, also because a slowed-down class stays paused for a while.
  const db = await m.client.getDb();
  await db.delete(m.client.schema.classes).run();
  const c = await m.classes.createClass("teacher", "3A");
  classId = "class" in c && c.class ? c.class.id : "";
  const b = await m.bot.connectBot("teacher", classId, ` ${TOKEN}\n`, api);
  if (!("pass" in b)) throw new Error("bot not connected");
  pass = b.pass;
});

const say = (chat: number, text: string, type = "private", lang = "en") => m.bot.handleUpdate(classId, { update_id: 1, message: { chat: { id: chat, type }, from: { language_code: lang }, text } }, api);
const post = (text: string) => m.posts.addPost("teacher", classId, { kind: "message", text });
const got = (chat: number) => sent.filter((s) => s.chat === String(chat)).map((s) => s.text);

test("/start and the password subscribe, in one message or two, in any letter case", async () => {
  await say(1, `/start ${pass}`);
  await say(2, "/start");
  assert.match(got(2)[0], /password/);
  assert.equal(await m.bot.chatCount(classId), 1);
  await say(2, ` ${pass.toLowerCase()} `);
  await say(3, "/start WRONG234", "private", "ru-RU");
  assert.match(got(3)[0], /Пароль неверный/);
  assert.equal(await m.bot.chatCount(classId), 2);
});

test("after five wrong tries even the right password has to wait, for that chat only", async () => {
  for (let i = 0; i < 5; i++) await say(1, "WRONG234");
  await say(1, pass);
  assert.match(got(1).at(-1)!, /15 minutes/);
  assert.equal(await m.bot.chatCount(classId), 0);
  await say(2, pass);
  assert.equal(await m.bot.chatCount(classId), 1);
});

test("/stop unsubscribes, and a group gets no answer", async () => {
  await say(1, pass);
  await say(1, "/stop");
  await say(-5, `/start ${pass}`, "group");
  assert.equal(await m.bot.chatCount(classId), 0);
  assert.deepEqual(got(-5), []);
});

test("a chat gets what is posted after it joined, once, tasks with their day", async () => {
  await post("before");
  await say(1, pass);
  sent = [];
  await post("one");
  const today = new Date();
  await m.posts.addPost("teacher", classId, { kind: "task", text: "two", dueDay: today.toISOString().slice(0, 10) }, today);
  await m.bot.deliver(api);
  await m.bot.deliver(api);
  assert.equal(sent.length, 2);
  assert.equal(got(1)[0], "3A\n\none");
  assert.match(got(1)[1], /^3A\n📌 Task, due .*\d.*\n\ntwo$/);
});

test("a chat that blocked the bot is dropped and the others still get the post", async () => {
  await say(1, pass);
  await say(2, pass);
  sent = [];
  await post("hello");
  fail = { "1": { error_code: 403 } };
  await m.bot.deliver(api);
  assert.equal(await m.bot.chatCount(classId), 1);
  assert.equal(got(2).length, 1);
});

test("when Telegram says slow down or is away, the post waits and nobody reached before gets it twice", async () => {
  await say(1, pass);
  await say(2, pass);
  sent = [];
  await post("hello");
  fail = { "2": { error_code: 429, parameters: { retry_after: 0.05 } } };
  await m.bot.deliver(api);
  fail = {};
  await new Promise((r) => setTimeout(r, 80));
  await m.bot.deliver(api);
  assert.deepEqual([got(1).length, got(2).length], [1, 1]);
});

test("a message Telegram refuses does not hold up the next one", async () => {
  await say(1, pass);
  await post("bad");
  fail = { "1": { error_code: 400 } };
  await m.bot.deliver(api);
  fail = {};
  sent = [];
  await post("good");
  await m.bot.deliver(api);
  assert.deepEqual(got(1), ["3A\n\ngood"]);
});

test("a bot serves one class, a new password drops every chat, and only the owner decides", async () => {
  const second = await m.classes.createClass("other", "4B");
  const otherId = "class" in second && second.class ? second.class.id : "";
  assert.deepEqual(await m.bot.connectBot("other", otherId, TOKEN, api), { error: "used" });
  assert.deepEqual(await m.bot.connectBot("other", classId, TOKEN, api), { error: "class" });
  assert.deepEqual(await m.bot.connectBot("other", otherId, "../getMe", api), { error: "token" });
  assert.deepEqual(await m.bot.connectBot("other", otherId, `99${TOKEN}`, async () => ({ ok: false, error_code: 0 })), { error: "offline" });
  await say(1, pass);
  assert.equal(await m.bot.renewPass("other", classId), false);
  assert.equal(await m.bot.disconnectBot("other", classId), false);
  assert.equal(await m.bot.renewPass("teacher", classId), true);
  assert.equal(await m.bot.chatCount(classId), 0);
  await say(1, pass);
  assert.equal(await m.bot.chatCount(classId), 0, "the old password no longer works");
});

test("a token Telegram no longer takes is noted for the teacher, until it works again", async () => {
  const down = async () => (await m.classes.ownedClass("teacher", classId))!.botDown;
  const answer = (r: Awaited<ReturnType<Api>>) => m.bot.pollOnce(classId, TOKEN, 7, async () => r);
  assert.deepEqual((await answer({ ok: false, error_code: 0 })).offset, 7);
  assert.equal(await down(), false, "no connection is not the token's fault");
  await answer({ ok: false, error_code: 401 });
  assert.equal(await down(), true);
  assert.deepEqual(await answer({ ok: true, result: [{ update_id: 41 }] }), { offset: 42, wait: 0 });
  assert.equal(await down(), false);
  const asked: string[] = [];
  await m.bot.pollOnce(classId, TOKEN, 0, async (_t, method) => (asked.push(method), { ok: method !== "getUpdates", error_code: 409 }));
  assert.deepEqual(asked, ["getUpdates", "deleteWebhook"], "another program's webhook is taken off");
});

test("a delivery under way stops for chats and posts taken away meanwhile", async () => {
  await say(1, pass);
  await say(2, pass);
  sent = [];
  await post("hello");
  const during: Api = async (...a) => {
    const r = await api(...a);
    await m.bot.renewPass("teacher", classId);
    return r;
  };
  await m.bot.deliver(during);
  assert.equal(sent.length, 1);
});

test("one worker holds the lease until it stops renewing it", async () => {
  const a = { until: 0 }, b = { until: 0 };
  assert.deepEqual(await Promise.all([m.bot.holdLease(a, 1000), m.bot.holdLease(b, 1000)]), [true, false]);
  assert.equal(await m.bot.holdLease(a, 10_000), true);
  assert.equal(await m.bot.holdLease(b, 25_000), false);
  assert.equal(await m.bot.holdLease(b, 31_000), true);
  assert.equal(await m.bot.holdLease(a, 32_000), false);
});
