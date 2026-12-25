import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { eq } from "drizzle-orm";
import { removeDir } from "./tmp";
import { WHAT_IFS, whatIfOf } from "../src/content/whatif";
import { MYSTERIES } from "../src/content/mysteries";
import { displayForm, isRight } from "../src/lib/questions";
import type { QuizQuestion } from "../src/server/db/schema";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lessons-duels-"));
process.env.DATABASE_PATH = path.join(dir, "test.db");
type Modules = { client: typeof import("../src/server/db/client"); duels: typeof import("../src/server/duels"); classes: typeof import("../src/server/classes") };
let m: Modules;
const tx = (s: string) => ({ en: s, hy: s, ru: s });
const LANGS = ["en", "hy", "ru"] as const;
const NOW = new Date("2026-03-10T10:00:00Z");
const quiz = (from: number, n: number): QuizQuestion[] => Array.from({ length: n }, (_, i) => ({ kind: "number", prompt: tx(`n${from + i}`), answer: from + i }));

before(async () => {
  m = { client: await import("../src/server/db/client"), duels: await import("../src/server/duels"), classes: await import("../src/server/classes") };
  const db = await m.client.getDb();
  const { schema } = m.client;
  await db.insert(schema.subjects).values([{ id: "math", name: tx("Math"), description: tx(""), color: "indigo", icon: "calculator" }, { id: "music", name: tx("Music"), description: tx(""), color: "indigo", icon: "music" }]).run();
  await db.insert(schema.courses).values(["math", "music"].flatMap((s) => [3, 4].map((grade) => ({ id: `${s}-${grade}`, subjectId: s, grade, title: tx(s), description: tx(""), curriculumNotes: { armenia: tx(""), russia: tx("") }, hoursPerWeek: { armenia: 4, russia: 4 } })))).run();
  await db.insert(schema.units).values(["math-3", "math-4", "music-3"].map((id) => ({ id: `${id}-u`, courseId: id, position: 1, title: tx("U"), summary: tx("") }))).run();
  const lesson = (course: string, slug: string, q: QuizQuestion[], status = "published") => ({ id: `${course}-${slug}`, unitId: `${course}-u`, courseId: course, position: 1, slug, title: tx(slug), objectives: { en: [], hy: [], ru: [] }, content: tx("Body"), quiz: q, status });
  await db.insert(schema.lessons).values([lesson("math-3", "a", quiz(0, 6)), lesson("math-3", "b", quiz(100, 6)), lesson("math-3", "draft", quiz(200, 50), "draft"), lesson("math-4", "c", quiz(300, 9)), lesson("music-3", "d", quiz(400, 2))]).run();
  await db.insert(schema.users).values([["teacher", null], ["ani", 3], ["aram", 4], ["other", 3], ["eva", 3]].map(([id, grade]) => ({ id: id as string, username: `u-${id}`, displayName: (id as string).toUpperCase(), passwordHash: "x", grade: grade as number | null }))).run();
  await db.insert(schema.classes).values([{ id: "c", ownerId: "teacher", name: "3A", code: "ABCDEF" }, { id: "c2", ownerId: "teacher", name: "3B", code: "BCDEFG" }]).run();
  await db.insert(schema.classMembers).values([{ classId: "c", userId: "ani" }, { classId: "c", userId: "aram" }, { classId: "c", userId: "eva" }, { classId: "c2", userId: "other" }]).run();
  for (const userId of ["ani", "aram"]) await db.insert(schema.lessonProgress).values({ userId, lessonId: "math-3-a", courseId: "math-3", completedAt: "2026-03-01T00:00:00Z", updatedAt: "2026-03-01T00:00:00Z" }).run();
});
after(() => removeDir(dir));

test("what-ifs and mysteries are complete, and every mystery can be solved", () => {
  assert.equal(WHAT_IFS.length, 30);
  assert.equal(new Set(WHAT_IFS.map((x) => x.id)).size, 30);
  for (const x of WHAT_IFS) {
    assert.ok(x.answer >= 0 && x.answer < x.options.length, x.id);
    for (const l of LANGS) assert.ok(x.question[l] && x.why[l] && x.options.every((o) => o[l]) && new Set(x.options.map((o) => o[l])).size === x.options.length, `${x.id} ${l}`);
  }
  assert.notEqual(whatIfOf("2026-12-24").id, whatIfOf("2026-12-25").id);
  assert.equal(whatIfOf("2026-12-24").id, whatIfOf("2027-01-23").id, "starts over after 30 days");
  assert.ok(whatIfOf("2020-01-01"));
  assert.equal(MYSTERIES.length, 26);
  assert.equal(new Set(MYSTERIES.map((x) => x.id)).size, 26);
  for (const s of MYSTERIES) {
    for (const l of LANGS) assert.ok(s.title[l] && s.intro[l] && s.ending[l] && s.steps.every((p) => p.text[l] && p.hint[l] && p.clue[l] && p.q.prompt[l]), `${s.id} ${l}`);
    for (const [i, p] of s.steps.entries()) {
      const { key } = displayForm(p.q, `${s.id}#${i}`);
      const answer = key.kind === "number" ? String(key.answer) : key.kind === "gap" ? key.accepted.map((a) => a.en.split("|")[0]) : key.answer;
      assert.ok(isRight(key, answer), `${s.id} ${i}`);
    }
  }
});

test("turning duels on shows for a pupil at once, also when no classmate has joined yet", async () => {
  const { postNews } = await import("../src/server/class-posts");
  const c = await m.classes.createClass("teacher", "Alone", 3);
  if (!("class" in c) || !c.class) throw new Error("class not created");
  await m.classes.joinClass("other", c.class.code);
  const on = async () => (await postNews("other"))!.duels;
  assert.equal(await on(), 0);
  assert.deepEqual(await m.duels.classmates("other"), []);
  await m.classes.setDuels("teacher", c.class.id, true);
  assert.equal(await on(), 1);
  assert.deepEqual(await m.duels.classmates("other"), [{ id: c.class.id, name: "Alone", mates: [] }]);
  await m.classes.joinClass("eva", c.class.code);
  assert.equal(await on(), 2, "a new classmate shows at once too");
  await m.classes.deleteClass("teacher", c.class.id);
});

test("duels are off until the teacher turns them on, and stay inside the class", async () => {
  const go = (from: string, to: string, subject = "math", classId = "c") => m.duels.startDuel(from, { classId, toId: to, subjectId: subject }, NOW);
  assert.deepEqual(await go("ani", "aram"), { error: "off" });
  assert.deepEqual(await m.duels.classmates("ani"), []);
  assert.equal(await m.classes.setDuels("ani", "c", true), false, "only the owner");
  assert.equal(await m.classes.setDuels("teacher", "c", true), true);
  assert.deepEqual((await m.duels.classmates("ani")).map((c) => [c.id, c.mates]), [["c", [{ id: "aram", name: "ARAM" }, { id: "eva", name: "EVA" }]]], "display names only, not yourself");
  assert.deepEqual(await go("ani", "other"), { error: "mate" });
  assert.deepEqual(await go("other", "ani"), { error: "off" }, "not in the class");
  assert.deepEqual(await go("ani", "ani"), { error: "mate" });
  assert.deepEqual(await go("ani", "teacher"), { error: "mate" });
  assert.deepEqual(await go("ani", "aram", "music"), { error: "questions" }, "too few questions");
});

test("a duel: the same five questions for both, one answer each, results only at the end and only for the two", async () => {
  const made = await m.duels.startDuel("ani", { classId: "c", toId: "aram", subjectId: "math" }, NOW);
  assert.ok("id" in made);
  const id = made.id;
  assert.deepEqual(await m.duels.startDuel("aram", { classId: "c", toId: "ani", subjectId: "math" }, NOW), { error: "open" }, "one open duel per pair");
  const view = async (u: string) => (await m.duels.getDuel(u, id, NOW))!;
  const a = await view("ani"), b = await view("aram");
  assert.deepEqual(a.questions, b.questions);
  assert.equal(a.questions.length, 5);
  const nums = a.questions.map((q) => Number(q.prompt.en.slice(1)));
  assert.ok(nums.every((x) => x < 6), "from the lesson both finished, in the lower grade");
  assert.equal(new Set(nums).size, 5);
  assert.ok(!/"answer"|seed/.test(JSON.stringify(a)), "neither the key nor what it could be worked out from is sent");
  assert.equal(await m.duels.getDuel("eva", id, NOW), null);
  assert.equal(await m.duels.getDuel("teacher", id, NOW), null);

  const say = (u: string, i: number, ok: boolean) => m.duels.answerDuel(u, id, i, ok ? String(nums[i]) : "-1", NOW);
  assert.equal(await say("eva", 0, true), null);
  assert.equal((await say("ani", 0, true))!.correct, true);
  assert.equal(await say("ani", 0, false), null, "no second go");
  assert.equal(await say("ani", 2, true), null, "in order");
  assert.equal(await m.duels.answerDuel("ani", id, 1, 7, NOW), null, "wrong shape");
  const twice = await Promise.all([say("ani", 1, true), say("ani", 1, false)]);
  assert.equal(twice.filter(Boolean).length, 1, "a double click counts once");
  const second = twice[0] ? 1 : 0;
  for (const i of [2, 3, 4]) await say("ani", i, i === 2);
  assert.equal((await view("ani")).result, null);
  assert.equal((await view("aram")).otherDone, true);
  assert.ok(!JSON.stringify(await view("aram")).includes("theirs"), "no score before you have played");
  assert.deepEqual((await m.duels.myDuels("aram", NOW)).map((d) => [d.state, d.invite]), [["play", true]]);
  assert.deepEqual((await m.duels.myDuels("ani", NOW)).map((d) => [d.state, d.invite]), [["wait", false]]);
  for (let i = 0; i < 5; i++) await say("aram", i, i < 4);
  assert.equal((await m.duels.myDuels("aram", NOW))[0].invite, false, "answered");
  assert.deepEqual((await view("aram")).result, { mine: 4, theirs: 2 + second });
  assert.deepEqual((await view("ani")).result, { mine: 2 + second, theirs: 4 });
  assert.deepEqual(await m.duels.myDuels("eva", NOW), []);
});

test("challenges can't be piled on: parallel ones, repeats and a daily limit; the challenged pupil can decline", async () => {
  const start = (from: string, to: string, now: Date) => m.duels.startDuel(from, { classId: "c", toId: to, subjectId: "math" }, now);
  const day = (n: number) => new Date(NOW.getTime() + n * 86_400_000 + n * 1000);
  const first = await start("ani", "eva", NOW);
  assert.ok("id" in first);
  assert.equal(await m.duels.getDuel("eva", first.id, day(8)), null, "too old to play");
  const many = await Promise.all(Array.from({ length: 12 }, () => start("ani", "eva", day(8))));
  assert.equal(many.filter((r) => "id" in r).length, 1, "one open duel per pair, also at the same moment (and an old one doesn't count)");
  const open = (await m.duels.myDuels("eva", day(8)))[0].id;
  assert.equal(await m.duels.declineDuel("ani", open), false, "only the challenged pupil declines");
  assert.equal(await m.duels.declineDuel("eva", open), true);
  assert.deepEqual(await m.duels.myDuels("ani", day(8)), []);
  for (let i = 0; i < 2; i++) {
    const r = await start("ani", "eva", day(8));
    assert.ok("id" in r);
    await m.duels.declineDuel("eva", r.id);
  }
  assert.deepEqual(await start("ani", "eva", day(8)), { error: "limit" }, "three a day with the same classmate");
  assert.ok("id" in (await start("ani", "eva", day(10))));
});

test("duels go when a pupil leaves, is blocked, or the teacher turns them off", async () => {
  const db = await m.client.getDb();
  const { schema } = m.client;
  const now = new Date("2026-04-20T10:00:00Z");
  const start = (from: string, to: string) => m.duels.startDuel(from, { classId: "c", toId: to, subjectId: "math" }, now);
  const count = async (u: string) => (await m.duels.myDuels(u, now)).length;
  await start("ani", "eva");
  await start("ani", "aram");
  assert.equal(await count("ani"), 2);
  await db.update(schema.users).set({ disabled: true }).where(eq(schema.users.id, "eva")).run();
  assert.equal(await count("ani"), 1);
  assert.deepEqual((await m.duels.classmates("ani"))[0].mates.map((x) => x.id), ["aram"]);
  await m.classes.removeMember("aram", "c", "aram");
  assert.equal(await count("ani"), 0);
  await db.update(schema.users).set({ disabled: false }).where(eq(schema.users.id, "eva")).run();
  assert.equal(await count("ani"), 1);
  await m.classes.setDuels("teacher", "c", false);
  await m.classes.setDuels("teacher", "c", true);
  assert.equal(await count("ani"), 0, "turning duels off deletes them");
});
