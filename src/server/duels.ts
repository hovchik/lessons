import { randomBytes, randomInt } from "node:crypto";
import { and, asc, desc, eq, gte, inArray, lt, ne, or, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/sqlite-core";
import { getDb, schema } from "./db/client";
import type { I18nText, QuizQuestion } from "./db/schema";
import { LIMITS, refund, take } from "./rate-limit";
import { newId } from "./user-auth";
import { displayForm, recordFor, validResponse, type Key, type QuizResponse, type Shown } from "@/lib/questions";

/**
 * Duels: a pupil challenges a classmate to the same five questions, and each answers in their own
 * time. Only in a class whose teacher turned duels on, because classmates then see each other's
 * display names. Only the two players see a result, and only once both have finished. There are no
 * messages, no points and no ranking; the challenged pupil can decline. A duel is gone after a week.
 */

export const DUEL_QUESTIONS = 5;
const WEEK = 7 * 86_400_000;
const d = schema.duels, c = schema.classes, cm = schema.classMembers, u = schema.users;
const since = (now: Date) => new Date(now.getTime() - WEEK).toISOString();

/** The pupil's classes where duels are on, with everyone they can challenge (nobody, until a classmate joins). */
export async function classmates(userId: string) {
  const db = await getDb();
  const me = alias(cm, "me");
  const rows = await db
    .select({ id: c.id, name: c.name, mateId: u.id, mate: u.displayName })
    .from(me)
    .innerJoin(c, and(eq(c.id, me.classId), eq(c.duels, true)))
    .leftJoin(cm, and(eq(cm.classId, c.id), ne(cm.userId, userId)))
    .leftJoin(u, and(eq(u.id, cm.userId), eq(u.disabled, false)))
    .where(eq(me.userId, userId))
    .orderBy(asc(c.createdAt), asc(c.id), asc(u.displayName))
    .all();
  const out: { id: string; name: string; mates: { id: string; name: string }[] }[] = [];
  for (const r of rows) {
    if (out.at(-1)?.id !== r.id) out.push({ id: r.id, name: r.name, mates: [] });
    if (r.mateId && r.mate) out.at(-1)!.mates.push({ id: r.mateId, name: r.mate });
  }
  return out;
}

/** Subjects taught in this grade, for the challenge form. */
export async function duelSubjects(grade: number | null) {
  const db = await getDb();
  const s = schema.subjects, co = schema.courses;
  return db.selectDistinct({ id: s.id, name: s.name, order: s.sortOrder }).from(co).innerJoin(s, eq(s.id, co.subjectId)).where(grade ? eq(co.grade, grade) : undefined).orderBy(asc(s.sortOrder)).all();
}

/**
 * Five questions both can be expected to know: from the lower of the two grades, and from lessons
 * both have finished if those hold enough. Null if the course is too small.
 */
async function pickQuestions(ids: [string, string], grade: number, subjectId: string): Promise<QuizQuestion[] | null> {
  const db = await getDb();
  const l = schema.lessons, lp = schema.lessonProgress, co = schema.courses;
  const lessons = await db.select({ id: l.id, quiz: l.quiz }).from(l).innerJoin(co, eq(co.id, l.courseId)).where(and(eq(co.subjectId, subjectId), eq(co.grade, grade), eq(l.status, "published"))).all();
  const both = new Set(
    (await db.select({ id: lp.lessonId }).from(lp).where(and(inArray(lp.userId, ids), sql`${lp.completedAt} is not null`, inArray(lp.lessonId, lessons.map((x) => x.id)))).groupBy(lp.lessonId).having(sql`count(*) = 2`).all()).map((x) => x.id),
  );
  const known = lessons.filter((x) => both.has(x.id)).flatMap((x) => x.quiz);
  const pool = known.length >= DUEL_QUESTIONS ? known : lessons.flatMap((x) => x.quiz);
  if (pool.length < DUEL_QUESTIONS) return null;
  return Array.from({ length: DUEL_QUESTIONS }, () => pool.splice(randomInt(pool.length), 1)[0]);
}

export async function startDuel(fromId: string, input: { classId: string; toId: string; subjectId: string }, now = new Date()): Promise<{ id: string } | { error: "off" | "mate" | "open" | "limit" | "questions" }> {
  const cls = (await classmates(fromId)).find((x) => x.id === input.classId);
  if (!cls) return { error: "off" };
  if (!cls.mates.some((m) => m.id === input.toId)) return { error: "mate" };
  const db = await getDb();
  const ids: [string, string] = [fromId, input.toId];
  await db.delete(d).where(and(inArray(d.fromId, ids), lt(d.createdAt, since(now)))).run();
  const grades = (await db.select({ g: u.grade }).from(u).where(inArray(u.id, ids)).all()).flatMap((x) => x.g ?? []);
  const questions = grades.length ? await pickQuestions(ids, Math.min(...grades), input.subjectId) : null;
  if (!questions) return { error: "questions" };
  const [a, b] = ids;
  const keys = [`duel:${a}`, `duel:${a}:${b}`] as const;
  if (await take(keys[0], LIMITS.duelUser, now.getTime())) return { error: "limit" };
  if (await take(keys[1], LIMITS.duelPair, now.getTime())) {
    await refund(keys[0]);
    return { error: "limit" };
  }
  const id = newId();
  // One statement, so parallel challenges can't open two duels between the same two pupils.
  const res = await db.run(sql`
    insert into duels (id, class_id, from_id, to_id, subject_id, questions, from_right, to_right, seed, created_at)
    select ${id}, ${input.classId}, ${a}, ${b}, ${input.subjectId}, ${JSON.stringify(questions)}, '[]', '[]', ${randomBytes(12).toString("base64url")}, ${now.toISOString()}
    where not exists (
      select 1 from duels where created_at >= ${since(now)} and ((from_id = ${a} and to_id = ${b}) or (from_id = ${b} and to_id = ${a}))
        and min(json_array_length(from_right), json_array_length(to_right)) < ${DUEL_QUESTIONS})`);
  if (res.rowsAffected) return { id };
  await Promise.all(keys.map(refund));
  return { error: "open" };
}

/** The challenged pupil says no: the duel is gone for both. Not once they have finished it. */
export async function declineDuel(userId: string, id: string) {
  const db = await getDb();
  return (await db.delete(d).where(and(eq(d.id, id), eq(d.toId, userId), sql`json_array_length(${d.toRight}) < ${DUEL_QUESTIONS}`)).run()).rowsAffected > 0;
}

const done = (right: boolean[]) => right.length >= DUEL_QUESTIONS;
const score = (right: boolean[]) => right.filter(Boolean).length;

/** The pupil's duels of the last week in classes that still allow them, newest first. */
async function rowsOf(userId: string, now: Date, id?: string) {
  const db = await getDb();
  const from = alias(u, "from_user"), to = alias(u, "to_user"), fromIn = alias(cm, "from_in"), toIn = alias(cm, "to_in");
  return (
    await db
      .select({ duel: d, from: from.displayName, to: to.displayName, subject: schema.subjects.name })
      .from(d)
      .innerJoin(c, and(eq(c.id, d.classId), eq(c.duels, true)))
      .innerJoin(from, and(eq(from.id, d.fromId), eq(from.disabled, false)))
      .innerJoin(to, and(eq(to.id, d.toId), eq(to.disabled, false)))
      // Both still in the class.
      .innerJoin(fromIn, and(eq(fromIn.classId, d.classId), eq(fromIn.userId, d.fromId)))
      .innerJoin(toIn, and(eq(toIn.classId, d.classId), eq(toIn.userId, d.toId)))
      .innerJoin(schema.subjects, eq(schema.subjects.id, d.subjectId))
      .where(and(or(eq(d.fromId, userId), eq(d.toId, userId)), gte(d.createdAt, since(now)), id ? eq(d.id, id) : undefined))
      .orderBy(desc(d.createdAt))
      .all()
  ).map((r) => {
    const iStarted = r.duel.fromId === userId;
    const mine = iStarted ? r.duel.fromRight : r.duel.toRight, theirs = iStarted ? r.duel.toRight : r.duel.fromRight;
    return { duel: r.duel, subject: r.subject, iStarted, other: iStarted ? r.to : r.from, mine, theirs };
  });
}
type Row = Awaited<ReturnType<typeof rowsOf>>[number];
/** Both scores, once both have finished: before that neither learns anything about the other's. */
const resultOf = (r: Row) => (done(r.mine) && done(r.theirs) ? { mine: score(r.mine), theirs: score(r.theirs) } : null);

export async function myDuels(userId: string, now = new Date()) {
  return (await rowsOf(userId, now)).map((r) => ({
    id: r.duel.id,
    other: r.other,
    iStarted: r.iStarted,
    /** Challenged, and not begun yet. */
    invite: !r.iStarted && !r.mine.length,
    subject: r.subject,
    state: !done(r.mine) ? ("play" as const) : done(r.theirs) ? ("done" as const) : ("wait" as const),
    result: resultOf(r),
  }));
}

export type DuelView = { id: string; other: string; subject: I18nText; questions: Shown<I18nText>[]; mine: boolean[]; otherDone: boolean; result: { mine: number; theirs: number } | null };

const formOf = (duel: Row["duel"], i: number) => displayForm(duel.questions[i], `${duel.seed}#${i}`);

/** One duel as its player sees it, without the answers; null for anyone else. */
export async function getDuel(userId: string, id: string, now = new Date()): Promise<DuelView | null> {
  const [r] = await rowsOf(userId, now, id);
  if (!r) return null;
  return { id, other: r.other, subject: r.subject, questions: r.duel.questions.map((_, i) => formOf(r.duel, i).shown), mine: r.mine, otherDone: done(r.theirs), result: resultOf(r) };
}

export type DuelAnswer = { correct: boolean; key: Key<I18nText>; explanation: I18nText | null };

/** Takes the answer to the next question, once. Null if it is not theirs, not the next one, or the wrong shape. */
export async function answerDuel(userId: string, id: string, index: number, response: unknown, now = new Date()): Promise<DuelAnswer | null> {
  const [r] = await rowsOf(userId, now, id);
  if (!r || done(r.mine) || index !== r.mine.length) return null;
  const { shown, key } = formOf(r.duel, index);
  if (!validResponse(shown, response)) return null;
  const { correct } = recordFor(shown, key, response as QuizResponse);
  const db = await getDb();
  const col = r.iStarted ? d.fromRight : d.toRight;
  // Only over the answers it was read with, so two clicks can't both count.
  const res = await db.update(d).set({ [r.iStarted ? "fromRight" : "toRight"]: [...r.mine, correct] }).where(and(eq(d.id, id), eq(col, r.mine))).run();
  return res.rowsAffected ? { correct, key, explanation: r.duel.questions[index].explanation ?? null } : null;
}
