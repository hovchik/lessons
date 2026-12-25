import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { removeDir } from "./tmp";
import { MISSIONS, missionById, type SimValues } from "../src/content/missions";
import { TROPHIES } from "../src/content/trophies";
import { courses } from "../src/content";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lessons-classwork-"));
process.env.DATABASE_PATH = path.join(dir, "test.db");

type Modules = { client: typeof import("../src/server/db/client"); work: typeof import("../src/server/classwork"); classes: typeof import("../src/server/classes"); missions: typeof import("../src/server/missions") };
let m: Modules;
const tx = (s: string) => ({ en: s, hy: s, ru: s });
const NOW = new Date("2026-03-10T10:00:00Z");
const at = (day: string) => `2026-03-${day}T09:00:00.000Z`;
let n = 0;

/** `count` first-try answers to different questions of one lesson. */
async function answer(userId: string, day: string, count: number, correct: boolean, over: { hintUsed?: boolean; source?: "quiz" | "diagnostic"; lesson?: string } = {}) {
  const db = await m.client.getDb();
  const lesson = over.lesson ?? "math-3-times";
  await db.insert(m.client.schema.answerEvents).values(
    Array.from({ length: count }, (_, i) => ({ id: `e${n++}`, userId, itemId: `quiz:${lesson}#${i}`, source: over.source ?? ("quiz" as const), refId: lesson, courseId: "math-3", correct, hintUsed: over.hintUsed ?? false, createdAt: at(day) })),
  ).run();
}

before(async () => {
  m = { client: await import("../src/server/db/client"), work: await import("../src/server/classwork"), classes: await import("../src/server/classes"), missions: await import("../src/server/missions") };
  const db = await m.client.getDb();
  const { schema } = m.client;
  await db.insert(schema.subjects).values({ id: "math", name: tx("Math"), description: tx(""), color: "indigo", icon: "calculator" }).run();
  await db.insert(schema.courses).values({ id: "math-3", subjectId: "math", grade: 3, title: tx("Math 3"), description: tx(""), curriculumNotes: { armenia: tx(""), russia: tx("") }, hoursPerWeek: { armenia: 4, russia: 4 } }).run();
  await db.insert(schema.units).values({ id: "math-3-u1", courseId: "math-3", position: 1, title: tx("Tables"), summary: tx("") }).run();
  const lesson = (slug: string, status: string) => ({ id: `math-3-${slug}`, unitId: "math-3-u1", courseId: "math-3", position: 1, slug, title: tx(slug), objectives: { en: [], hy: [], ru: [] }, content: tx("Body"), quiz: [], status });
  await db.insert(schema.lessons).values([lesson("times", "published"), lesson("easy", "published"), lesson("draft", "draft")]).run();
  await db.insert(schema.users).values(["teacher", "ani", "aram", "other"].map((id) => ({ id, username: id, displayName: id, passwordHash: "x" }))).run();
  await db.insert(schema.classes).values({ id: "c", ownerId: "teacher", name: "3A", code: "ABCDEF" }).run();
  await db.insert(schema.classMembers).values([{ classId: "c", userId: "ani", joinedAt: "2026-03-01 08:00:00" }, { classId: "c", userId: "aram", joinedAt: "2026-03-10 08:00:00" }]).run();
});
after(() => removeDir(dir));

test("missions and trophies are complete in three languages and lead to a real lesson", () => {
  assert.equal(new Set(MISSIONS.map((x) => x.id)).size, MISSIONS.length);
  for (const x of MISSIONS) {
    for (const l of ["en", "hy", "ru"] as const) for (const k of ["title", "task", "hint", "why"] as const) assert.ok(x[k][l].trim(), `${x.id} ${k} ${l}`);
    const course = courses.find((c) => c.subject === x.subject && c.grade === x.grade);
    assert.ok(course?.units.some((u) => u.lessons.some((ls) => ls.slug === x.lesson)), `${x.id}: no lesson ${x.subject} ${x.grade} ${x.lesson}`);
  }
  for (const x of TROPHIES) for (const l of ["en", "hy", "ru"] as const) assert.ok(x.name[l] && x.fact[l]);
});

test("a mission accepts its goal and refuses a near miss or a shortcut", () => {
  const cases: Record<string, { yes: SimValues; no: SimValues[] }> = {
    "lever-one-for-three": { yes: { n1: 3, n2: 1, left: 3, right: 3 }, no: [{ n1: 2, n2: 1, left: 6, right: 4 }, { n1: 2, n2: 2, left: 4, right: 4 }] },
    "ohm-half-amp": { yes: { i: 0.5, p: 3 }, no: [{ i: 0.6, p: 3.6 }, { i: 0.5, p: 2.5 }] },
    "parallel-three-ohms": { yes: { lit: 2, r1: 4, r2: 12, total: 3 }, no: [{ lit: 2, r1: 6, r2: 6, total: 3 }, { lit: 1, r1: 3, r2: 12, total: 3 }, { lit: 0, r1: 4, r2: 12, total: Infinity }] },
    "lens-twice": { yes: { real: true, k: 2 }, no: [{ real: false, k: 2 }, { real: true, k: 0.6 }, { real: false, k: Infinity }] },
    "pendulum-second": { yes: { planet: "earth", swings: 3, period: 1.004 }, no: [{ planet: "jupiter", swings: 3, period: 1 }, { planet: "earth", swings: 0, period: 1 }] },
    "carts-stop": { yes: { over: true, sticky: true, u1: 1, u2: -2, after: 0 }, no: [{ over: false, sticky: true, u1: 1, u2: -2, after: 0 }, { over: true, sticky: true, u1: 0, u2: 0, after: 0 }] },
    "satellite-circle": { yes: { v: 7.9, round: true }, no: [{ v: 7.9, round: false }, { v: 9, round: true }] },
    "cannon-over-the-wall": { yes: { landed: true, range: 25.3, top: 13.6 }, no: [{ landed: true, range: 26.1, top: 11 }, { landed: true, range: 25, top: 4 }, { landed: false, range: 25, top: 14 }] },
    "trap-the-light": { yes: { tir: true, from: "water", to: "air", angle: 49 }, no: [{ tir: true, from: "water", to: "air", angle: 60 }, { tir: true, from: "glass", to: "air", angle: 49 }] },
    "ethane-atoms": { yes: { balanced: true, smallest: true }, no: [{ balanced: false, smallest: true }, { balanced: true, smallest: false }] },
    "ten-percent": { yes: { mass: 200, share: 0.1 }, no: [{ mass: 220, share: 0.0909 }, { mass: 100, share: 0.1 }] },
    "clinic-saline": { yes: { mass: 109, share: 1 / 109 }, no: [{ mass: 100, share: 0.01 }, { mass: 191, share: 1 / 191 }] },
    "ten-times-weaker": { yes: { ph: 1.954 }, no: [{ ph: 1 }, { ph: 7 }, { ph: 2.3 }] },
    "rocket-water": { yes: { balanced: true, smallest: true }, no: [{ balanced: false, smallest: true }, { balanced: true, smallest: false }] },
    "leaf-kitchen": { yes: { balanced: true, smallest: true }, no: [{ balanced: false, smallest: true }, { balanced: true, smallest: false }] },
    "bread-from-air": { yes: { balanced: true, smallest: true }, no: [{ balanced: false, smallest: true }, { balanced: true, smallest: false }] },
    "rail-welding": { yes: { balanced: true, smallest: true }, no: [{ balanced: false, smallest: true }, { balanced: true, smallest: false }] },
    "blast-furnace": { yes: { balanced: true, smallest: true }, no: [{ balanced: false, smallest: true }, { balanced: true, smallest: false }] },
    "neutral-point": { yes: { ph: 7 }, no: [{ ph: 1 }, { ph: 11.7 }] },
  };
  // From this one on: the missions for grades 1–7 before it are played in tests/missions.test.ts.
  assert.deepEqual(Object.keys(cases).sort(), MISSIONS.slice(MISSIONS.findIndex((x) => x.id === "lever-one-for-three")).map((x) => x.id).sort());
  for (const [id, c] of Object.entries(cases)) {
    assert.equal(missionById(id)!.solved(c.yes), true, id);
    for (const v of c.no) assert.equal(missionById(id)!.solved(v), false, `${id} ${JSON.stringify(v)}`);
    assert.equal(missionById(id)!.solved({}), false, `${id}: nothing reported`);
  }
});

test("a solved mission is saved once, and an unknown one is refused", async () => {
  assert.equal(await m.missions.saveMission("other", "ten-percent", NOW), true);
  assert.equal(await m.missions.saveMission("other", "ten-percent", NOW), true);
  assert.equal(await m.missions.saveMission("other", "no-such", NOW), false);
  assert.deepEqual([...(await m.missions.solvedMissions("other"))], ["ten-percent"]);
});

test("a class quest adds up honest work of its own pupils in its week, and keeps the win", async () => {
  assert.deepEqual(await m.work.startQuest("other", "c", 20, NOW), { error: "class" }, "only the owner starts one");
  assert.deepEqual(await m.work.startQuest("teacher", "c", 5, NOW), { error: "goal" });
  assert.deepEqual(await m.work.startQuest("teacher", "c", 20, NOW), { ok: true });
  assert.deepEqual(await m.work.startQuest("teacher", "c", 30, NOW), { error: "active" });

  await answer("ani", "10", 6, true);
  await answer("ani", "10", 6, true); // the same questions again that day count once
  await answer("ani", "10", 3, false);
  await answer("ani", "10", 3, true, { hintUsed: true, lesson: "math-3-easy" });
  await answer("ani", "10", 3, true, { source: "diagnostic", lesson: "math-3-easy" });
  await answer("ani", "09", 9, true); // the day before it began
  await answer("other", "10", 9, true); // not in the class
  let q = (await m.work.getQuest("c", NOW))!;
  assert.deepEqual({ progress: q.progress, state: q.state, endDay: q.endDay }, { progress: 6, state: "active", endDay: "2026-03-16" });
  assert.equal((await m.work.pupilWork("ani", NOW)).classes[0].mine, 6);

  await m.missions.saveMission("aram", "neutral-point", NOW);
  assert.equal((await m.work.getQuest("c", NOW))!.progress, 11, "a mission counts as 5");
  await answer("aram", "11", 9, true);
  q = (await m.work.getQuest("c", new Date("2026-03-11T12:00:00Z")))!;
  assert.deepEqual({ progress: q.progress, state: q.state }, { progress: 20, state: "done" });
  assert.equal((await m.work.classTrophies("c")).length, 1);

  const db = await m.client.getDb();
  await db.delete(m.client.schema.answerEvents).run();
  assert.equal((await m.work.getQuest("c", new Date("2026-03-12T12:00:00Z")))!.state, "done", "a win is never taken back");
  assert.deepEqual(await m.work.startQuest("teacher", "c", 30, new Date("2026-03-11T13:00:00Z")), { error: "active" }, "the day of a win would count twice");
  assert.deepEqual(await m.work.startQuest("teacher", "c", 30, new Date("2026-03-12T12:00:00Z")), { ok: true }, "a new one after a win");
  assert.equal((await m.work.getQuest("c", new Date("2026-03-25T12:00:00Z")))!.state, "over");
  assert.equal((await m.work.classTrophies("c")).length, 1);
});

test("a pupil cannot work out a classmate's part from the class total", async () => {
  const db = await m.client.getDb();
  const { schema } = m.client;
  const ids = ["p1", "p2", "p3", "p4", "p5"];
  await db.insert(schema.users).values(ids.map((id) => ({ id, username: id, displayName: id, passwordHash: "x" }))).run();
  await db.insert(schema.classes).values({ id: "d", ownerId: "teacher", name: "3B", code: "BCDEFG" }).run();
  const join = (userId: string, joinedAt = "2026-03-01 08:00:00") => db.insert(schema.classMembers).values({ classId: "d", userId, joinedAt }).run();
  for (const id of ids.slice(0, 4)) await join(id);
  await m.work.startQuest("teacher", "d", 100, NOW);
  await answer("p1", "10", 27, true);
  const seen = async () => (await m.work.pupilWork("p2", NOW)).classes[0].quest!.progress;
  assert.equal(await seen(), null, "too few pupils for a number");
  await answer("p5", "10", 40, true);
  await join("p5", "2026-03-11 08:00:00");
  assert.equal(await seen(), 20, "rounded down to a tenth of the goal");
  assert.equal((await m.work.getQuest("d", NOW))!.progress, 27, "exact for the teacher, without work from before joining");
  await answer("p1", "11", 73, true);
  assert.equal(await m.classes.removeMember("p1", "d", "p1"), true);
  assert.equal((await m.work.getQuest("d", NOW))!.state, "done", "a win nobody had looked at stays when a pupil leaves");
});

test("set work: only the owner sets it, and each pupil's part shows as done", async () => {
  const set = (o: string, kind: "lesson" | "mission", ref: string, due = "2026-03-12") => m.work.setWork(o, "c", { kind, refId: ref, dueDay: due }, NOW);
  assert.deepEqual(await set("other", "lesson", "math-3-times"), { error: "class" });
  assert.deepEqual(await set("teacher", "lesson", "math-3-draft"), { error: "ref" }, "an unpublished lesson");
  assert.deepEqual(await set("teacher", "mission", "no-such"), { error: "ref" });
  assert.deepEqual(await set("teacher", "lesson", "math-3-times", "2026-03-09"), { error: "due" }, "in the past");
  assert.deepEqual(await set("teacher", "lesson", "math-3-times", "2026-13-45"), { error: "due" }, "not a day");
  assert.deepEqual(await set("teacher", "lesson", "math-3-times"), { ok: true });
  assert.deepEqual(await set("teacher", "lesson", "math-3-times", "2026-03-15"), { ok: true }, "setting it again moves the date");
  assert.deepEqual(await set("teacher", "mission", "neutral-point"), { ok: true });

  const db = await m.client.getDb();
  await db.insert(m.client.schema.lessonProgress).values({ userId: "ani", lessonId: "math-3-times", courseId: "math-3", completedAt: at("10"), updatedAt: at("10") }).run();
  const work = await m.work.classWork("c");
  assert.deepEqual(work.map((w) => [w.refId, w.dueDay, w.done.map((p) => p.userId), w.left.map((p) => p.userId)]), [
    ["neutral-point", "2026-03-12", ["aram"], ["ani"]],
    ["math-3-times", "2026-03-15", ["ani"], ["aram"]],
  ]);
  assert.deepEqual((await m.work.pupilWork("ani", NOW)).todo.map((w) => w.refId), ["neutral-point"], "a pupil sees what is left");
  assert.deepEqual((await m.work.pupilWork("other", NOW)).todo, []);
  assert.equal(await m.work.removeWork("other", "c", work[0].id), false);
  assert.equal(await m.work.removeWork("teacher", "c", work[0].id), true);
  assert.equal((await m.work.classWork("c")).length, 1);

  // "Teach this again": Ani finished the lesson before, so only doing it after it was set counts.
  assert.deepEqual(await m.work.setWork("teacher", "c", { kind: "lesson", refId: "math-3-times", dueDay: "2026-03-15", redo: true }, NOW), { ok: true });
  assert.deepEqual((await m.work.pupilWork("ani", NOW)).todo.map((w) => w.refId), ["math-3-times"]);
  await db.update(m.client.schema.lessonProgress).set({ updatedAt: at("11") }).run();
  assert.deepEqual((await m.work.pupilWork("ani", NOW)).todo, []);
});

test("teach again lists lessons where several pupils struggle, not one bad day or a hard question", async () => {
  await answer("ani", "10", 4, false);
  await answer("aram", "10", 4, false);
  await answer("aram", "10", 1, true);
  await answer("ani", "10", 5, true, { lesson: "math-3-easy" });
  await answer("aram", "10", 1, false, { lesson: "math-3-easy" });
  for (const id of ["ani", "aram"]) await answer(id, "10", 4, false, { source: "diagnostic", lesson: "math-3-easy" }); // the placement test
  const rows = await m.work.teachAgain("c", NOW);
  assert.deepEqual(rows.map((r) => [r.lessonId, r.struggling, r.tried, Math.round(r.right * 100)]), [["math-3-times", 2, 2, 11]]);
  assert.equal(rows[0].href, "/math/3/times");
});
