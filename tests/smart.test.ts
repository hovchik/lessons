import { after, before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { eq } from "drizzle-orm";
import { removeDir } from "./tmp";
import { quizPick } from "./shown";
import { partsRight, type Key, type QuizResponse, type Shown } from "../src/lib/questions";
import { numberSlip, ruleTutor } from "../src/lib/rule-tutor";
// Server modules are imported in before(): they open the database, so DATABASE_PATH has to be set first.

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lessons-smart-"));
process.env.DATABASE_PATH = path.join(dir, "test.db");
delete process.env.ANTHROPIC_API_KEY;
delete process.env.TUTOR;

/* --------------------------------------------------------- the rules alone */

const LESSON = `Green leaves catch sunlight and use its energy to build food from water and carbon dioxide.

During photosynthesis the leaves of green plants give off oxygen in bright sunlight.

Nitrogen fills most of the air around us, but plants cannot take it from there.

Roots hold the plant in the soil and drink water with dissolved minerals.

The stem carries water upwards and holds the crown towards the sky.

Flowers attract insects, and after pollination fruits with seeds grow in their place.

In autumn many trees drop their foliage and rest until spring comes back.

## Answers

1. Leaves of green plants give off oxygen.`;

const ask = (shown: Shown<string>, key: Key<string>, response: QuizResponse | null, o: Partial<Parameters<typeof ruleTutor>[0]> = {}) =>
  ruleTutor({ mode: "hint", level: 1, locale: "en", index: 0, shown, key, response, parts: partsRight(key, response ?? undefined), explanation: null, lesson: { text: LESSON, shown, key }, ...o });

const gas = { kind: "choice" as const, prompt: "Which gas do the leaves of green plants give off in sunlight?", options: ["nitrogen", "oxygen", "argon"] };
const gasKey = { kind: "choice" as const, answer: 1 };

test("level 1 quotes the lesson but never a sentence with the answer in it", () => {
  const hint = ask(gas, gasKey, 0);
  assert.match(hint, /catch sunlight/);
  assert.doesNotMatch(hint, /oxygen/i);
  const sides = { kind: "number" as const, prompt: "How many sides does a square have?" };
  const text = "Every square you ever draw has four equal sides and four right angles.";
  assert.doesNotMatch(ask(sides, { kind: "number", answer: 4, tolerance: 0 }, "5", { lesson: { text, shown: sides, key: { kind: "number", answer: 4, tolerance: 0 } } }), /four/, "a number in words counts too");
  assert.match(ask(gas, gasKey, 0, { lesson: null }), /Read the question again/, "with no lesson there is still a next step");
});

test("level 2 for a choice shows the lesson with the answer left out, and rules an option out only when two are left", () => {
  const three = ask(gas, gasKey, 0, { level: 2 });
  assert.match(three, /give off … in bright sunlight/);
  assert.doesNotMatch(three, /oxygen|argon/i, "ruling out argon would leave only the answer");
  const four = { ...gas, options: [...gas.options, "helium"] };
  assert.match(ask(four, gasKey, 0, { level: 2 }), /“argon” does not fit either/);
  assert.match(ask(four, gasKey, 0, { level: 2, index: 1 }), /“helium” does not fit either/, "the same one the quiz crosses out");
});

test("a wrong number is read for what went wrong", () => {
  assert.equal(numberSlip(-75, 75, false), "sign");
  assert.equal(numberSlip(7.5, 75, false), "ten");
  assert.equal(numberSlip(7500, 75, false), "ten");
  assert.equal(numberSlip(270, 75, true), "unit");
  assert.equal(numberSlip(270, 75, false), "smaller");
  assert.equal(numberSlip(74, 75, false), "close");
  assert.equal(numberSlip(20, 75, false), "bigger");
  assert.equal(numberSlip(-5, -2, false), "bigger");
  assert.equal(numberSlip(3, 0, false), "smaller");
  assert.equal(numberSlip(NaN, 75, false), null);
  const speed = { kind: "number" as const, prompt: "Speed?", unit: "km/h" };
  const key = { kind: "number" as const, answer: 75, tolerance: 0 };
  assert.match(ask(speed, key, "100", { level: 2 }), /smaller than yours/);
  assert.doesNotMatch(ask(speed, key, "100", { level: 2 }), /75/);
  assert.match(ask(speed, key, "270", { level: 2 }), /must be in km\/h/);
});

test("gaps, orders and pairs each get their own bigger step", () => {
  const gap = { kind: "gap" as const, prompt: "Fill in", text: "___ and ___", gaps: 2 };
  const hint = ask(gap, { kind: "gap", accepted: ["salt", "water|H2O"] }, ["salt", "milk"], { level: 2 });
  assert.match(hint, /^Gap 2: .*“w” and has 5 letters/);
  assert.match(ask({ ...gap, gaps: 1 }, { kind: "gap", accepted: ["ուսուցիչ"] }, ["x"], { level: 2, locale: "hy" }), /«ու» տառով և ունի 6 տառ/, "ու is one letter");
  const order = { kind: "order" as const, prompt: "Order", items: ["egg", "bird", "chick"] };
  const orderKey = { kind: "order" as const, answer: [0, 2, 1] };
  assert.match(ask(order, orderKey, [1, 2, 0], { level: 2 }), /“egg” comes first/);
  assert.match(ask(order, orderKey, [0, 1, 2], { level: 2 }), /up to and including “egg”/);
  const match = { kind: "match" as const, prompt: "Match", left: ["cat", "dog", "cow"], right: ["bark", "moo", "meow"] };
  const matchKey = { kind: "match" as const, answer: [2, 0, 1] };
  assert.match(ask(match, matchKey, [0, 1, 2], { level: 2 }), /“cat” goes with “meow”/);
  const nearly = ask(match, matchKey, [2, 1, 0], { level: 2 });
  assert.match(nearly, /“cat” and “meow” are a right pair/, "giving one of two wrong pairs would give both");
});

test("why: the right answer, then the written explanation or the lesson passage", () => {
  const why = ask(gas, gasKey, 0, { mode: "why" });
  assert.match(why, /^The right answer: oxygen\. The lesson says: “During photosynthesis/);
  assert.match(why, /About your answer, “nitrogen”/);
  assert.match(ask(gas, gasKey, 2, { mode: "why", explanation: "Leaves make it from water." }), /oxygen\. Leaves make it from water\./);
  for (const locale of ["ru", "hy"]) assert.match(ask(gas, gasKey, null, { mode: "why", locale }), /oxygen/);
});

/* ------------------------------------------------------ with the database */

type Modules = {
  client: typeof import("../src/server/db/client");
  tutor: typeof import("../src/server/tutor");
  next: typeof import("../src/server/next-steps");
  progress: typeof import("../src/server/progress");
};
let m: Modules;
const tx = (s: string) => ({ en: s, hy: s, ru: s });
const quiz = [{ prompt: tx(gas.prompt), options: gas.options.map(tx), answer: 1 }];

before(async () => {
  m = { client: await import("../src/server/db/client"), tutor: await import("../src/server/tutor"), next: await import("../src/server/next-steps"), progress: await import("../src/server/progress") };
  const db = await m.client.getDb();
  const { schema } = m.client;
  await db.insert(schema.subjects).values({ id: "science", name: tx("Science"), description: tx(""), color: "emerald", icon: "leaf" }).run();
  await db.insert(schema.courses).values({ id: "science-5", subjectId: "science", grade: 5, title: tx("Science 5"), description: tx(""), curriculumNotes: { armenia: tx(""), russia: tx("") }, hoursPerWeek: { armenia: 2, russia: 2 } }).run();
  await db.insert(schema.units).values([1, 2].map((n) => ({ id: `u${n}`, courseId: "science-5", position: n, title: tx(`Unit ${n}`), summary: tx("") }))).run();
  await db.insert(schema.skills).values([1, 2].map((n) => ({ id: `s${n}`, courseId: "science-5", unitId: `u${n}`, position: n, title: tx(`Unit ${n}`) }))).run();
  await db.insert(schema.skillPrereqs).values({ skillId: "s2", prereqId: "s1" }).run();
  for (const [id, n, position] of [["a", 1, 1], ["b", 1, 2], ["c", 2, 3], ["d", 2, 4]] as const) {
    await db.insert(schema.lessons).values({ id, unitId: `u${n}`, courseId: "science-5", position, slug: id, title: tx(`Lesson ${id}`), objectives: { en: [], hy: [], ru: [] }, content: tx(LESSON), quiz, status: "published" }).run();
    await db.insert(schema.lessonSkills).values({ lessonId: id, skillId: `s${n}` }).run();
  }
  await db.insert(schema.users).values(["new", "low", "ok"].map((id) => ({ id, username: id, displayName: id, passwordHash: "x", grade: 5 }))).run();
});
beforeEach(() => {
  delete process.env.ANTHROPIC_API_KEY;
  delete process.env.TUTOR;
});
after(() => removeDir(dir));

const wrong = quizPick("a", 0, 0, 3);
const req = { userId: "new", itemId: "quiz:a#0", mode: "hint" as const, level: 1 as const, locale: "en", response: wrong };

test("without a key the tutor still helps, and nothing goes into Claude's hint cache", async () => {
  assert.equal(m.tutor.tutorEnabled(), true);
  const r = await m.tutor.helpTutor(req);
  assert.ok("text" in r && /catch sunlight/.test(r.text));
  assert.deepEqual(await m.tutor.helpTutor({ ...req, itemId: "quiz:nope#0" }), { error: "unknown" });
  // An answer that does not fit the question is treated as none.
  assert.ok("text" in (await m.tutor.helpTutor({ ...req, level: 2, response: 99 })));
  let calls = 0;
  const good = async () => (calls++, "From Claude");
  assert.deepEqual(await m.tutor.helpTutor(req, good), { text: "From Claude" }, "the rule-based hint was not cached");
  assert.equal(calls, 1);
});

test("when Claude fails or its limit is reached the rules answer; TUTOR=off is off", async () => {
  const down = async () => { throw new Error("down"); };
  const r = await m.tutor.helpTutor({ ...req, level: 2 }, down);
  assert.ok("text" in r && /give off …/.test(r.text));
  const { LIMITS, take } = await import("../src/server/rate-limit");
  for (let i = 0; i < LIMITS.tutorUser.max; i++) await take("tutor:busy", LIMITS.tutorUser);
  const never = async () => assert.fail("over the limit");
  assert.ok("text" in (await m.tutor.helpTutor({ ...req, userId: "busy", mode: "why" }, never)));
  process.env.TUTOR = "off";
  assert.equal(m.tutor.tutorEnabled(), false);
  assert.deepEqual(await m.tutor.helpTutor(req), { error: "unavailable" });
});

test("unpublished lessons, courses and exams give no hints or answers", async () => {
  const db = await m.client.getDb();
  const { schema } = m.client;
  const why = { ...req, mode: "why" as const, response: null };
  const exam = { kind: "trial" as const, system: "armenia" as const, subjectId: "science", grade: 5, title: tx("Exam"), description: tx(""), format: tx(""), durationMin: 10 };
  const question = { prompt: tx(gas.prompt), options: gas.options.map(tx), answer: 1, ref: { lessonId: "b", slug: "b", index: 0 } };
  await db.insert(schema.exams).values([{ ...exam, id: "open", questions: [question] }, { ...exam, id: "hidden", status: "draft", questions: [question] }]).run();
  await db.update(schema.lessons).set({ status: "draft" }).where(eq(schema.lessons.id, "b")).run();
  try {
    assert.deepEqual(await m.tutor.helpTutor({ ...why, itemId: "quiz:b#0" }), { error: "unknown" });
    assert.deepEqual(await m.tutor.helpTutor({ ...why, itemId: "exam:hidden#0" }), { error: "unknown" });
    const r = await m.tutor.helpTutor({ ...why, itemId: "exam:open#0" });
    assert.ok("text" in r && /oxygen/.test(r.text) && !/The lesson says/.test(r.text), "an open exam does not quote a hidden lesson");
    await db.update(schema.courses).set({ published: false }).run();
    assert.deepEqual(await m.tutor.helpTutor({ ...why, itemId: "quiz:a#0" }), { error: "unknown" });
  } finally {
    await db.update(schema.courses).set({ published: true }).run();
    await db.update(schema.lessons).set({ status: "published" }).run();
  }
});

/* ---------------------------------------------------- what to do next */

test("steps are ranked: the weak basis, the low or started lesson, the next lesson; no repeats, three at most", () => {
  const s = (reason: "weak" | "low" | "started" | "next" | "first", href: string) => ({ reason, href, title: tx(href), subjectId: "science", grade: 5 });
  const { rankSteps } = m.next;
  assert.deepEqual(rankSteps([s("next", "/n"), s("low", "/l"), s("weak", "/w"), s("started", "/st")]).map((x) => x.reason), ["weak", "low", "started"]);
  assert.deepEqual(rankSteps([s("next", "/a"), s("started", "/a")]).map((x) => x.reason), ["started"]);
});

test("a new pupil gets the first lesson of their grade", async () => {
  const steps = await m.next.nextSteps({ id: "new", grade: 5 });
  assert.deepEqual(steps.map((s) => [s.reason, s.href]), [["first", "/science/5/a"]]);
  assert.deepEqual(await m.next.nextSteps({ id: "new", grade: null }), []);
});

test("a low score points to the weak unit under it, the lesson itself and the next one", async () => {
  await m.progress.recordQuizResult({ userId: "low", lessonId: "c", answers: [quizPick("c", 0, 0, 3)] });
  const steps = await m.next.nextSteps({ id: "low", grade: 5 });
  assert.deepEqual(steps.map((s) => [s.reason, s.href]), [["weak", "/science/5#unit-1"], ["low", "/science/5/c"], ["next", "/science/5/d"]]);
  assert.equal(steps[1].percent, 0);
});

test("a good score leads on, and a lesson with only its quick check answered is one to finish", async () => {
  await m.progress.recordQuizResult({ userId: "ok", lessonId: "a", answers: [quizPick("a", 0, 1, 3)] });
  const db = await m.client.getDb();
  await db.insert(m.client.schema.answerEvents).values({ id: "e1", userId: "ok", itemId: "check:c#0", source: "check", refId: "c", courseId: "science-5", correct: true, createdAt: new Date().toISOString() }).run();
  const steps = await m.next.nextSteps({ id: "ok", grade: 5 });
  assert.deepEqual(steps.map((s) => [s.reason, s.href]), [["started", "/science/5/c"], ["next", "/science/5/b"]]);
});
