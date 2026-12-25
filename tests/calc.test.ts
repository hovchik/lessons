import assert from "node:assert/strict";
import { test } from "node:test";
import { CALC_GRADES, makeProblem, newRound, problemKey, same, seeded, topicsFor, type CalcChoice, type Problem, type Rational } from "../src/lib/calc";

const choices = CALC_GRADES.flatMap((g) => [...topicsFor(g), "mix" as const].map((c): [number, CalcChoice] => [g, c]));
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";

/** Works out an expression on its own, apart from the generators. */
function calc(text: string, x = 0): number {
  const js = text
    .replace(new RegExp(`√(\\d+)`, "g"), "Math.sqrt($1)")
    .replace(/√\(/g, "Math.sqrt(")
    .replace(new RegExp(`[${SUP}]+`, "g"), (s) => `**${[...s].map((c) => SUP.indexOf(c)).join("")}`)
    .replace(/^−(\d+\*\*\d+)$/, "-($1)")
    .replace(/(\d)x/g, "$1*x")
    .replace(/(\d)\(/g, "$1*(")
    .replace(/(\d+)\/(\d+)/g, "($1/$2)")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-");
  return Function("x", `return ${js}`)(x) as number;
}
const value = (r: Rational) => r.n / r.d;
const close = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));

function correct(p: Problem): boolean {
  const v = value(p.answer);
  if (p.words) {
    const { key, n, p: pc = 0, m = 1 } = p.words;
    return close(v, { percentOf: (n * pc) / 100, percentUp: n * (1 + pc / 100), percentDown: n * (1 - pc / 100), whatPercent: (100 * n) / m }[key]);
  }
  if (p.ask !== "?" && p.ask !== "x") return close(calc(p.text), v);
  const [left, right] = p.text.replace("?", "x").split(" = ");
  return close(calc(left, v), calc(right, v));
}

/** Nothing to work out: 0 + 5, 7 − 7, 6 × 1, 8 ÷ 8, 1³… */
function trivial(p: Problem): boolean {
  if (p.words) return false;
  if (p.answer.n === 0 && p.topic !== "equations" && p.topic !== "negatives" && p.topic !== "order") return true;
  if (/^[(−]*1[⁰¹²³⁴⁵⁶⁷⁸⁹]|^√1$/.test(p.text)) return true;
  const m = /^\(?−?(\S+?)\)? ([+−×÷]) \(?−?(\S+?)\)?(?: = \S+)?$/.exec(p.text);
  if (!m) return false;
  const [, a, op, b] = m;
  return a === "0" || b === "0" || (op === "−" && a === b && p.topic !== "negatives") || ("×÷".includes(op) && (b === "1" || a === (op === "×" ? "1" : b)));
}

/** Plays a round; `right` says how question i is answered. */
function play(choice: CalcChoice, grade: number, seed: number, n = 20, right: (i: number) => boolean = () => true, ms = 3000) {
  const round = newRound(choice, grade, seeded(seed));
  return Array.from({ length: n }, (_, i) => {
    const p = round.next();
    round.answered(right(i), ms);
    return p;
  });
}

test("every answer is exactly right, and nothing is trivial", () => {
  for (const [g, c] of choices) {
    const rng = seeded(g * 31);
    const all = [...Array.from({ length: 1500 }, () => makeProblem(c, g, rng)), ...play(c, g, g, 60), ...play(c, g, g, 60, () => false)];
    for (const p of all) {
      assert.ok(correct(p), `${c} ${g}: ${p.text || JSON.stringify(p.words)} is not ${p.answer.n}/${p.answer.d}`);
      assert.ok(!trivial(p), `${c} ${g}: ${p.text} is trivial`);
    }
  }
});

test("a round repeats no fact and never the same answer twice running", () => {
  for (const [g, c] of choices) {
    for (let seed = 0; seed < 60; seed++) {
      const ps = play(c, g, seed);
      assert.equal(new Set(ps.map(problemKey)).size, ps.length, `${c} ${g} seed ${seed}`);
      for (let i = 1; i < ps.length; i++) assert.ok(!same(ps[i].answer, ps[i - 1].answer), `${c} ${g}: ${ps[i - 1].text}, ${ps[i].text}`);
    }
  }
  const key = (text: string, n: number, ask?: "?") => problemKey({ topic: "times", text, answer: { n, d: 1 }, ask, fraction: false, decimal: false });
  assert.equal(key("3 × 7", 21), key("7 × 3", 21));
  assert.equal(key("3 × ? = 21", 7, "?"), key("7 × 3", 21));
  assert.notEqual(key("12 − 7", 5), key("12 − 5", 7));
  // A sprint longer than the pool still goes on.
  assert.equal(play("times", 2, 1, 200).length, 200);
});

test("topics and forms are spread evenly", () => {
  for (const g of CALC_GRADES) {
    const topics = topicsFor(g);
    const ps = play("mix", g, g, topics.length * 4);
    for (const t of topics) assert.equal(ps.filter((p) => p.topic === t).length, 4, `${t} ${g}`);
    if (topics.length > 1) for (let i = 1; i < ps.length; i++) assert.notEqual(ps[i].topic, ps[i - 1].topic);
  }
  // Four forms of adding and taking away: five of each in twenty.
  const adds = play("add", 2, 4);
  assert.equal(adds.filter((p) => p.ask === "?").length, 10);
  assert.equal(adds.filter((p) => p.text.includes("+")).length, 10);
});

test("sums have parts of a fair size, and carrying is common", () => {
  for (const g of [1, 2, 3, 4]) {
    const rng = seeded(g);
    let carries = 0;
    for (let i = 0; i < 2000; i++) {
      const p = makeProblem("add", g, rng);
      const [c, a, b] = [...p.text.match(/\d+/g)!.map(Number), p.answer.n].sort((x, y) => y - x);
      assert.equal(a + b, c);
      assert.ok(b >= c * 0.1 || (g === 1 && b >= 1), p.text);
      if ((a % 10) + (b % 10) > 9 || (a % 100) + (b % 100) > 99) carries++;
    }
    assert.ok(carries > 500 && carries < 1700, `grade ${g}: ${carries} of 2000 carry`);
  }
});

test("quick right answers make it harder, mistakes easier, inside the grade", () => {
  const mean = (c: CalcChoice, g: number, right: boolean, ms: number, size: (p: Problem) => number) => {
    const ps = Array.from({ length: 80 }, (_, seed) => play(c, g, seed, 20, () => right, ms).slice(8)).flat();
    return ps.reduce((s, p) => s + size(p), 0) / ps.length;
  };
  const product = (p: Problem) => Math.max(...p.text.match(/\d+/g)!.map(Number), p.answer.n);
  const tens = (p: Problem) => Number(p.words?.p !== undefined && p.words.p % 10 !== 0);
  for (const [c, g, size] of [["times", 4, product], ["add", 1, product], ["add", 2, product], ["percent", 7, tens]] as const) {
    const [easy, middle, hard] = [mean(c, g, false, 3000, size), mean(c, g, true, 60_000, size), mean(c, g, true, 3000, size)];
    assert.ok(easy < middle && middle < hard, `${c} ${g}: ${easy} < ${middle} < ${hard}`);
  }
  for (const p of play("add", 1, 3, 40)) assert.ok([...p.text.match(/\d+/g)!.map(Number), p.answer.n].every((n) => n <= 20), p.text);
});

test("a missed problem comes back once, a few questions later", () => {
  for (const [g, c] of choices) {
    for (let seed = 0; seed < 20; seed++) {
      const ps = play(c, g, seed, 20, (i) => i !== 2);
      const at = ps.flatMap((p, i) => (problemKey(p) === problemKey(ps[2]) ? [i] : []));
      assert.equal(at.length, 2, `${c} ${g} seed ${seed}: ${at}`);
      assert.ok(at[1] >= 6 && at[1] <= 9, `${c} ${g} seed ${seed}: ${at}`);
    }
    // Someone who misses everything still gets new problems in between.
    const lost = play(c, g, 5, 20, () => false);
    assert.ok(new Set(lost.map(problemKey)).size >= 11, `${c} ${g}`);
  }
});
