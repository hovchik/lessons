import { and, desc, eq, gte, inArray, lt, or } from "drizzle-orm";
import { cleanText } from "@/lib/account";
import { addDays, isoDay } from "@/lib/exam-plan";
import { joinedClasses, ownedClass } from "./classes";
import { MAX_DUE_DAYS, validDay } from "./classwork";
import { getDb, schema } from "./db/client";
import type { I18nText } from "./db/schema";
import { myDuels } from "./duels";
import { myInvites } from "./matches";
import type { Game } from "@/lib/matches";

/** Messages and tasks in the teacher's own words. Pupils see them on the site; the class bot (bot.ts) sends them on. */

export const MAX_POST = 2000;
/** How long pupils see a message, and a task after its day. */
const SHOWN_DAYS = 14;
const SHOWN_POSTS = 30;

export type PostInput = { kind: "message" | "task"; text: string; dueDay?: string | null };

export async function addPost(ownerId: string, classId: string, post: PostInput, now = new Date()): Promise<{ ok: true } | { error: "class" | "text" | "due" }> {
  if (!(await ownedClass(ownerId, classId))) return { error: "class" };
  // Line by line, because cleanText puts everything on one line.
  const text = post.text.split(/\r?\n/).map((l) => cleanText(l, l.length)).join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (!text || text.length > MAX_POST) return { error: "text" };
  const today = isoDay(now);
  const dueDay = post.kind === "task" ? (post.dueDay ?? "") : null;
  if (dueDay !== null && (!validDay(dueDay) || dueDay < today || dueDay > addDays(today, MAX_DUE_DAYS))) return { error: "due" };
  const db = await getDb();
  await db.insert(schema.classPosts).values({ classId, kind: post.kind, text, dueDay, createdAt: now.toISOString() }).run();
  return { ok: true };
}

export async function removePost(ownerId: string, classId: string, id: number) {
  if (!(await ownedClass(ownerId, classId))) return false;
  const db = await getDb();
  const p = schema.classPosts;
  return (await db.delete(p).where(and(eq(p.id, id), eq(p.classId, classId))).run()).rowsAffected > 0;
}

/** The teacher's list, newest first. The caller has checked that the class is the teacher's. */
export async function classPosts(classId: string) {
  const db = await getDb();
  const p = schema.classPosts;
  return db.select().from(p).where(eq(p.classId, classId)).orderBy(desc(p.id)).limit(SHOWN_POSTS).all();
}

/** What a pupil sees from all their classes, newest first. */
export async function pupilPosts(userId: string, now = new Date()) {
  const joined = await joinedClasses(userId);
  if (!joined.length) return [];
  const since = addDays(isoDay(now), -SHOWN_DAYS);
  const db = await getDb();
  const p = schema.classPosts;
  const rows = await db
    .select()
    .from(p)
    .where(and(inArray(p.classId, joined.map((c) => c.id)), or(and(eq(p.kind, "message"), gte(p.createdAt, since)), gte(p.dueDay, since))))
    .orderBy(desc(p.id))
    .limit(SHOWN_POSTS)
    .all();
  const names = new Map(joined.map((c) => [c.id, c.name]));
  return rows.map((r) => ({ ...r, className: names.get(r.classId)! }));
}

/** A classmate's challenge this pupil has not answered yet. */
export type PlayRequest = { id: string; from: string } & ({ kind: "match"; game: Game } | { kind: "duel"; subject: I18nText });
export type PostNews = { unread: number; latest: { id: number; className: string; text: string } | null; /** How many pupils are in the classes with duels on: when it changes, open pages refresh. */ duels: number; requests: PlayRequest[] };

async function playRequests(userId: string, now: Date): Promise<PlayRequest[]> {
  const [matches, duels] = await Promise.all([myInvites(userId, now), myDuels(userId, now)]);
  return [
    ...matches.map((m) => ({ ...m, kind: "match" as const })),
    ...duels.filter((d) => d.invite).map((d) => ({ id: d.id, from: d.other, kind: "duel" as const, subject: d.subject })),
  ];
}

/** What the header flags: the posts the pupil has not read with the newest of them, and classmates' challenges. Null for an account in no class. */
export async function postNews(userId: string, now = new Date()): Promise<PostNews | null> {
  const joined = await joinedClasses(userId);
  if (!joined.length) return null;
  const db = await getDb();
  const cm = schema.classMembers;
  const dueling = joined.filter((c) => c.duels).map((c) => c.id);
  const [me, posts, duels, requests] = await Promise.all([
    db.select({ seen: schema.users.seenPostId }).from(schema.users).where(eq(schema.users.id, userId)).get(),
    pupilPosts(userId, now),
    dueling.length ? db.$count(cm, inArray(cm.classId, dueling)) : 0,
    dueling.length ? playRequests(userId, now) : [],
  ]);
  const fresh = posts.filter((p) => p.id > (me?.seen ?? 0));
  const p = fresh[0];
  return { unread: fresh.length, latest: p ? { id: p.id, className: p.className, text: p.text } : null, duels, requests };
}

/** The pupil has read everything up to this post. */
export async function markPostsSeen(userId: string, upTo: number) {
  const db = await getDb();
  const u = schema.users;
  await db.update(u).set({ seenPostId: upTo }).where(and(eq(u.id, userId), lt(u.seenPostId, upTo))).run();
}
