import { and, asc, desc, eq, gte, inArray, isNotNull, lte, ne, sql } from "drizzle-orm";
import { getDb, schema } from "./db/client";
import type { AssignmentKind, I18nText } from "./db/schema";
import { joinedClasses, ownedClass } from "./classes";
import { newId } from "./user-auth";
import { missionById } from "@/content/missions";
import { trophyOf } from "@/content/trophies";
import { addDays, isoDay } from "@/lib/exam-plan";

/**
 * What a class does together: a week's shared quest, work the teacher sets, and the lessons
 * worth teaching again. Pupils see only the class total and their own part, never each other's.
 */

export const QUEST_DAYS = 7;
export const QUEST_GOAL = { min: 10, max: 5000 };
/** How many right answers one experiment mission is worth in a quest. */
export const MISSION_WORTH = 5;
export const MAX_WORK = 30;
const SMALL_CLASS = 5;
export const MAX_DUE_DAYS = 90;

// ---- Quests ----

type QuestRow = typeof schema.classQuests.$inferSelect;
export type Quest = { startDay: string; endDay: string; goal: number; progress: number; state: "active" | "done" | "over"; wonToday: boolean };

const memberIds = async (classId: string) => {
  const db = await getDb();
  const cm = schema.classMembers;
  return (await db.select({ id: cm.userId }).from(cm).where(eq(cm.classId, classId)).all()).map((r) => r.id);
};
const endOf = (startDay: string) => addDays(startDay, QUEST_DAYS - 1);

/**
 * Each pupil's part from `from` to `to`: a question answered right on the first try counts once a day,
 * like the points. Work from before the day a pupil joined the class doesn't count.
 */
async function parts(classId: string, from: string, to: string): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  const db = await getDb();
  const ae = schema.answerEvents, mr = schema.missionResults, cm = schema.classMembers;
  const joined = sql`substr(${cm.joinedAt}, 1, 10)`; // stored as "YYYY-MM-DD HH:MM:SS"
  const day = sql`substr(${ae.createdAt}, 1, 10)`;
  const until = addDays(to, 1);
  const [answers, missions] = await Promise.all([
    db
      .select({ userId: ae.userId, n: sql<number>`count(distinct ${day} || ' ' || ${ae.itemId})` })
      .from(cm)
      .innerJoin(ae, eq(ae.userId, cm.userId))
      .where(and(eq(cm.classId, classId), gte(ae.createdAt, joined), gte(ae.createdAt, from), sql`${ae.createdAt} < ${until}`, eq(ae.correct, true), eq(ae.hintUsed, false), ne(ae.source, "diagnostic")))
      .groupBy(ae.userId)
      .all(),
    db
      .select({ userId: mr.userId, n: sql<number>`count(*)` })
      .from(cm)
      .innerJoin(mr, eq(mr.userId, cm.userId))
      .where(and(eq(cm.classId, classId), gte(mr.createdAt, joined), gte(mr.createdAt, from), sql`${mr.createdAt} < ${until}`))
      .groupBy(mr.userId)
      .all(),
  ]);
  for (const r of answers) out.set(r.userId, Number(r.n));
  for (const r of missions) out.set(r.userId, (out.get(r.userId) ?? 0) + Number(r.n) * MISSION_WORTH);
  return out;
}

async function latestQuest(classId: string): Promise<QuestRow | null> {
  const db = await getDb();
  const cq = schema.classQuests;
  return (await db.select().from(cq).where(eq(cq.classId, classId)).orderBy(desc(cq.startDay)).limit(1).get()) ?? null;
}

/** The class's latest quest. The first look after the goal is reached writes the win down. */
export async function getQuest(classId: string, now = new Date()): Promise<Quest | null> {
  const row = await latestQuest(classId);
  if (!row) return null;
  const { startDay, goal } = row;
  const endDay = endOf(startDay);
  const today = isoDay(now);
  // The day of the win is still in this quest's week: a new one from today would count its answers twice.
  const won = (at: string): Quest => ({ startDay, endDay, goal, progress: goal, state: "done", wonToday: at.slice(0, 10) === today && today <= endDay });
  if (row.completedAt) return won(row.completedAt);
  const sum = [...(await parts(classId, startDay, endDay)).values()].reduce((a, b) => a + b, 0);
  if (sum >= goal) {
    const db = await getDb();
    const cq = schema.classQuests;
    await db.update(cq).set({ completedAt: now.toISOString() }).where(and(eq(cq.classId, classId), eq(cq.startDay, startDay))).run();
    return won(now.toISOString());
  }
  return { startDay, endDay, goal, progress: sum, state: today > endDay ? "over" : "active", wonToday: false };
}

export async function startQuest(ownerId: string, classId: string, goal: number, now = new Date()): Promise<{ ok: true } | { error: "class" | "goal" | "active" }> {
  if (!(await ownedClass(ownerId, classId))) return { error: "class" };
  if (!Number.isInteger(goal) || goal < QUEST_GOAL.min || goal > QUEST_GOAL.max) return { error: "goal" };
  // Also settles the last quest, so a win nobody has looked at yet is not lost.
  const last = await getQuest(classId, now);
  if (last?.state === "active" || last?.wonToday) return { error: "active" };
  const db = await getDb();
  // The key takes one quest a day per class, so a double click starts one.
  const res = await db.insert(schema.classQuests).values({ classId, startDay: isoDay(now), goal }).onConflictDoNothing().run();
  return res.rowsAffected ? { ok: true } : { error: "active" };
}

/** Trophies the class has won, oldest first. */
export async function classTrophies(classId: string) {
  const db = await getDb();
  const cq = schema.classQuests;
  const row = await db.select({ n: sql<number>`count(*)` }).from(cq).where(and(eq(cq.classId, classId), isNotNull(cq.completedAt))).get();
  return Array.from({ length: Number(row?.n ?? 0) }, (_, i) => trophyOf(i + 1));
}

// ---- Work the teacher sets ----

export type WorkItem = { id: string; kind: AssignmentKind; refId: string; dueDay: string; redo: boolean; title: I18nText; href: string };
type Who = { userId: string; displayName: string };

export function validDay(day: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(day) && !Number.isNaN(Date.parse(`${day}T00:00:00Z`)) && isoDay(new Date(`${day}T00:00:00Z`)) === day;
}

/** Titles and links of published lessons, by id. */
async function lessonRefs(ids: string[]) {
  if (!ids.length) return new Map<string, { title: I18nText; href: string }>();
  const db = await getDb();
  const rows = await db
    .select({ id: schema.lessons.id, title: schema.lessons.title, slug: schema.lessons.slug, subjectId: schema.courses.subjectId, grade: schema.courses.grade })
    .from(schema.lessons)
    .innerJoin(schema.courses, eq(schema.courses.id, schema.lessons.courseId))
    .where(and(inArray(schema.lessons.id, ids), eq(schema.lessons.status, "published")))
    .all();
  return new Map(rows.map((r) => [r.id, { title: r.title, href: `/${r.subjectId}/${r.grade}/${r.slug}` }]));
}

/** Adds title and link; a lesson or mission that is gone is left out. */
async function withRefs<T extends { kind: AssignmentKind; refId: string }>(rows: T[]) {
  const lessons = await lessonRefs(rows.filter((r) => r.kind === "lesson").map((r) => r.refId));
  return rows.flatMap((r) => {
    const mission = r.kind === "mission" ? missionById(r.refId) : null;
    const ref = mission ? { title: mission.title, href: `/missions/${mission.id}` } : r.kind === "lesson" ? lessons.get(r.refId) : undefined;
    return ref ? [{ ...r, ...ref }] : [];
  });
}

type DoneQuery = { id: string; kind: AssignmentKind; refId: string; redo: boolean; createdAt: string };
/** "userId workId" for all work these pupils have finished. */
async function finished(userIds: string[], work: DoneQuery[]) {
  if (!userIds.length || !work.length) return new Set<string>();
  const refIds = work.map((w) => w.refId);
  const db = await getDb();
  const lp = schema.lessonProgress, mr = schema.missionResults;
  const [lessons, missions] = await Promise.all([
    db.select({ u: lp.userId, r: lp.lessonId, at: lp.updatedAt }).from(lp).where(and(inArray(lp.userId, userIds), inArray(lp.lessonId, refIds), isNotNull(lp.completedAt))).all(),
    db.select({ u: mr.userId, r: mr.missionId, at: mr.createdAt }).from(mr).where(and(inArray(mr.userId, userIds), inArray(mr.missionId, refIds))).all(),
  ]);
  return new Set(work.flatMap((w) => (w.kind === "lesson" ? lessons : missions).filter((x) => x.r === w.refId && (!w.redo || x.at >= w.createdAt)).map((x) => `${x.u} ${w.id}`)));
}

/** Sets a lesson or mission for the class; setting it again moves the date. */
export async function setWork(ownerId: string, classId: string, work: { kind: AssignmentKind; refId: string; dueDay: string; redo?: boolean }, now = new Date()): Promise<{ ok: true } | { error: "class" | "ref" | "due" | "limit" }> {
  if (!(await ownedClass(ownerId, classId))) return { error: "class" };
  const today = isoDay(now);
  if (!validDay(work.dueDay) || work.dueDay < today || work.dueDay > addDays(today, MAX_DUE_DAYS)) return { error: "due" };
  if (!(await withRefs([work])).length) return { error: "ref" };
  const db = await getDb();
  const a = schema.assignments;
  // Only what the teacher can see and take back: a lesson unpublished since is not in the list.
  const others = await withRefs(await db.select({ kind: a.kind, refId: a.refId }).from(a).where(and(eq(a.classId, classId), sql`not (${a.kind} = ${work.kind} and ${a.refId} = ${work.refId})`)).all());
  if (others.length >= MAX_WORK) return { error: "limit" };
  await db
    .insert(a)
    .values({ id: newId(), classId, ...work, createdAt: now.toISOString() })
    .onConflictDoUpdate({ target: [a.classId, a.kind, a.refId], set: { dueDay: work.dueDay, ...(work.redo ? { redo: true, createdAt: now.toISOString() } : {}) } })
    .run();
  return { ok: true };
}

export async function removeWork(ownerId: string, classId: string, id: string) {
  if (!(await ownedClass(ownerId, classId))) return false;
  const db = await getDb();
  const a = schema.assignments;
  return (await db.delete(a).where(and(eq(a.id, id), eq(a.classId, classId))).run()).rowsAffected > 0;
}

/** The teacher's list: each piece of work, who has finished it and who has not. */
export async function classWork(classId: string): Promise<Array<WorkItem & { done: Who[]; left: Who[] }>> {
  const db = await getDb();
  const a = schema.assignments, cm = schema.classMembers, u = schema.users;
  const [rows, pupils] = await Promise.all([
    db.select({ id: a.id, kind: a.kind, refId: a.refId, dueDay: a.dueDay, redo: a.redo, createdAt: a.createdAt }).from(a).where(eq(a.classId, classId)).orderBy(asc(a.dueDay), asc(a.createdAt)).all(),
    db.select({ userId: u.id, displayName: u.displayName }).from(cm).innerJoin(u, eq(u.id, cm.userId)).where(eq(cm.classId, classId)).orderBy(asc(u.displayName)).all(),
  ]);
  const done = await finished(pupils.map((p) => p.userId), rows);
  const has = (p: Who, w: { id: string }) => done.has(`${p.userId} ${w.id}`);
  return (await withRefs(rows)).map((w) => ({ ...w, done: pupils.filter((p) => has(p, w)), left: pupils.filter((p) => !has(p, w)) }));
}

/** The total minus your own part would give a classmate away: pupils see it in tenths of the goal, and in a small class not at all. */
const forPupils = (q: Quest, pupils: number) => {
  if (q.state === "done") return q;
  const step = Math.ceil(q.goal / 10);
  return { ...q, progress: pupils < SMALL_CLASS ? null : Math.floor(q.progress / step) * step };
};

/** What a pupil sees: each class's quest with their own part, and the set work they have not finished. */
export async function pupilWork(userId: string, now = new Date()) {
  const joined = await joinedClasses(userId);
  if (!joined.length) return { classes: [], todo: [] };
  const today = isoDay(now);
  const db = await getDb();
  const a = schema.assignments;
  const [classes, rows] = await Promise.all([
    Promise.all(
      joined.map(async (c) => {
        const latest = await getQuest(c.id, now);
        const quest = latest && addDays(latest.endDay, QUEST_DAYS) >= today ? latest : null;
        const mine = quest ? ((await parts(c.id, quest.startDay, quest.endDay)).get(userId) ?? 0) : 0;
        return { id: c.id, name: c.name, quest: quest && forPupils(quest, (await memberIds(c.id)).length), mine, trophies: await classTrophies(c.id) };
      }),
    ),
    // Work long past its date stops asking.
    db.select({ id: a.id, kind: a.kind, refId: a.refId, dueDay: a.dueDay, redo: a.redo, createdAt: a.createdAt, classId: a.classId }).from(a).where(and(inArray(a.classId, joined.map((c) => c.id)), gte(a.dueDay, addDays(today, -14)))).orderBy(asc(a.dueDay)).all(),
  ]);
  const done = await finished([userId], rows);
  const names = new Map(joined.map((c) => [c.id, c.name]));
  const todo = (await withRefs(rows.filter((r) => !done.has(`${userId} ${r.id}`)))).map((w) => ({ ...w, className: names.get(w.classId)!, late: w.dueDay < today }));
  return { classes, todo };
}
export type PupilWork = Awaited<ReturnType<typeof pupilWork>>;

// ---- Teach this again ----

/** Answers a pupil must have given in a lesson before they count, and the share right below which they struggle. */
const MIN_ANSWERS = 3;
const STRUGGLING = 0.6;

/** Lessons of the last 30 days where the most pupils struggle, by answers without hints. The placement test asks about things not taught yet, so it is left out. */
export async function teachAgain(classId: string, now = new Date()) {
  const ids = await memberIds(classId);
  if (!ids.length) return [];
  const db = await getDb();
  const ae = schema.answerEvents;
  const lessonId = sql<string>`substr(${ae.itemId}, 6, instr(${ae.itemId}, '#') - 6)`;
  const rows = await db
    .select({ userId: ae.userId, lessonId, n: sql<number>`count(*)`, right: sql<number>`sum(${ae.correct})` })
    .from(ae)
    .where(and(inArray(ae.userId, ids), eq(ae.hintUsed, false), ne(ae.source, "diagnostic"), gte(ae.createdAt, addDays(isoDay(now), -30)), lte(ae.createdAt, now.toISOString()), sql`${ae.itemId} like 'quiz:%#%'`))
    .groupBy(ae.userId, lessonId)
    .having(sql`count(*) >= ${MIN_ANSWERS}`)
    .all();
  const by = new Map<string, { struggling: number; tried: number; n: number; right: number }>();
  for (const r of rows) {
    const x = by.get(r.lessonId) ?? { struggling: 0, tried: 0, n: 0, right: 0 };
    const n = Number(r.n), right = Number(r.right);
    by.set(r.lessonId, { struggling: x.struggling + (right / n < STRUGGLING ? 1 : 0), tried: x.tried + 1, n: x.n + n, right: x.right + right });
  }
  // In a small class one pupil is enough, as in the list of missed questions.
  const least = ids.length >= 4 ? 2 : 1;
  const top = [...by].filter(([, x]) => x.struggling >= least).sort(([, a], [, b]) => b.struggling - a.struggling || a.right / a.n - b.right / b.n).slice(0, 5);
  const refs = await lessonRefs(top.map(([id]) => id));
  return top.flatMap(([id, x]) => {
    const ref = refs.get(id);
    return ref ? [{ lessonId: id, ...ref, struggling: x.struggling, tried: x.tried, right: x.right / x.n }] : [];
  });
}
