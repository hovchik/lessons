/**
 * Auto-generated calculation practice for grades 1–9: every topic makes
 * endless problems at the pupil's grade, checked exactly (fractions and
 * decimals are compared as rationals, so 0.5 and 1/2 are both right).
 * Pure: the play page and the tests share it.
 *
 * Prompt text is plain: × ÷ and the true minus sign −, fractions written
 * a/b (the page draws them stacked; "/" never means divide), decimals with
 * a point (the page shows a comma in Armenian and Russian).
 */

export const CALC_TOPICS = ["add", "times", "divide", "multiply", "order", "fractions", "decimals", "negatives", "percent", "powers", "equations"] as const;
export type CalcTopic = (typeof CALC_TOPICS)[number];
export type CalcChoice = CalcTopic | "mix";

/** The grades each topic is made for. */
export const TOPIC_GRADES: Record<CalcTopic, [number, number]> = {
  add: [1, 4],
  times: [2, 5],
  divide: [3, 5],
  multiply: [4, 6],
  order: [3, 7],
  fractions: [4, 7],
  decimals: [5, 7],
  negatives: [6, 8],
  percent: [6, 9],
  powers: [7, 9],
  equations: [7, 9],
};

export const CALC_GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
export const SPRINT_SECONDS = 60;
export const CALM_QUESTIONS = 20;

export function topicsFor(grade: number): CalcTopic[] {
  return CALC_TOPICS.filter((t) => grade >= TOPIC_GRADES[t][0] && grade <= TOPIC_GRADES[t][1]);
}

/** A problem worded in the page's language: these few need words around the numbers. */
export type Words = { key: "percentOf" | "percentUp" | "percentDown" | "whatPercent"; p?: number; n: number; m?: number };

export type Problem = {
  topic: CalcTopic;
  /** The sum to show, e.g. "3/4 + 1/8" or "3x + 5 = 20"; empty when `words` says it. */
  text: string;
  words?: Words;
  /** What is asked for: "x" for equations, "%" for a percentage, "?" for the missing number in "7 + ? = 15", otherwise the result. */
  ask?: "x" | "%" | "?";
  answer: Rational;
  /** Whether the answer is a fraction (the pad then offers "/"). */
  fraction: boolean;
  /** Whether the answer may have a decimal point. */
  decimal: boolean;
};

// ---------- rationals ----------

export type Rational = { n: number; d: number };
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export function rat(n: number, d = 1): Rational {
  if (d === 0) throw new Error("zero denominator");
  if (d < 0) return rat(-n, -d);
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
}
const add = (a: Rational, b: Rational) => rat(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Rational, b: Rational) => rat(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Rational, b: Rational) => rat(a.n * b.n, a.d * b.d);
const div = (a: Rational, b: Rational) => rat(a.n * b.d, a.d * b.n);
export const same = (a: Rational, b: Rational) => a.n === b.n && a.d === b.d;

/** The answer as the pupil would write it: an integer, a fraction or a short decimal. */
export function showRational(r: Rational, decimal: boolean): string {
  const sign = r.n < 0 ? "−" : "";
  const n = Math.abs(r.n);
  if (r.d === 1) return sign + n;
  if (decimal) {
    // Only 2s and 5s in the denominator: a terminating decimal.
    let d = r.d;
    let places = 0;
    while (d % 10 === 0 || d % 2 === 0 || d % 5 === 0) {
      if (d % 10 === 0) d /= 10;
      else if (d % 2 === 0) d /= 2;
      else d /= 5;
      places++;
    }
    if (d === 1) return sign + (n / r.d).toFixed(Math.min(places, 6)).replace(/\.?0+$/, "");
  }
  return `${sign}${n}/${r.d}`;
}

/**
 * Reads what the pupil typed: "12", "−3", "0,75", "3/4", "-7/2". A comma is
 * a decimal comma. Anything else (two signs, "1/0", letters) is null.
 */
export function parseAnswer(raw: string): Rational | null {
  const s = raw.replace(/\s+/g, "").replace(/[−–]/g, "-").replace(",", ".");
  const m = /^(-?)(\d+(?:\.\d+)?|\.\d+)(?:\/(\d+))?$/.exec(s);
  if (!m) return null;
  const [, sign, num, den] = m;
  const [whole, frac = ""] = num.split(".");
  const top = Number((whole || "0") + frac);
  const scale = 10 ** frac.length;
  if (den !== undefined) {
    if (frac || Number(den) === 0) return null; // "1.5/2" is not a way to write a fraction
    return rat((sign ? -1 : 1) * top, Number(den));
  }
  return rat((sign ? -1 : 1) * top, scale);
}

export const isRight = (p: Problem, raw: string) => {
  const r = parseAnswer(raw);
  return r !== null && same(r, p.answer);
};

// ---------- random helpers ----------

export type Rng = () => number;
/** A small seeded generator (mulberry32) so tests can replay problems. */
export function seeded(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (rng: Rng, lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));
const pick = <T,>(rng: Rng, xs: readonly T[]): T => xs[Math.floor(rng() * xs.length)];
/** Plus or minus a number from lo to hi. */
const signed = (rng: Rng, lo: number, hi: number) => (rng() < 0.5 ? -1 : 1) * int(rng, lo, hi);
/** Draws again until the value is wanted (every use wants most of its range). */
const until = <T,>(draw: () => T, ok: (x: T) => boolean): T => {
  let x = draw();
  while (!ok(x)) x = draw();
  return x;
};

/** A number in a sum: negatives after an operator go in brackets. */
const num = (x: number, first = false) => (x < 0 ? (first ? `−${-x}` : `(−${-x})`) : String(x));
const dec = (x: number) => String(Math.round(x * 1e6) / 1e6);
const fr = (r: Rational) => (r.d === 1 ? String(r.n) : `${r.n}/${r.d}`);

const plain = (topic: CalcTopic, text: string, answer: Rational, extra: Partial<Problem> = {}): Problem => ({
  topic,
  text,
  answer,
  fraction: false,
  decimal: false,
  ...extra,
});

// ---------- generators ----------

/** The kinds of problem a topic has at a grade, each with fresh numbers; the list's length depends on the grade alone. */
type Forms = (() => Problem)[];

const missing = (topic: CalcTopic, text: string, answer: Rational, extra: Partial<Problem> = {}) => plain(topic, text, answer, { ask: "?", ...extra });

function addSub(g: number, rng: Rng): Forms {
  const [min, max] = g <= 1 ? [4, 20] : g === 2 ? [20, 100] : g === 3 ? [100, 1000] : [1000, 10000];
  // Round numbers too, once the numbers are long: 340 + 270.
  const step = pick(rng, g <= 2 ? [1] : g === 3 ? [1, 1, 10] : [1, 10, 100]);
  // Split the total so that neither part is tiny next to the other.
  const total = int(rng, min / step, max / step);
  const least = Math.max(1, Math.ceil(total * 0.12));
  const a = int(rng, least, total - least) * step;
  const c = total * step;
  const b = c - a;
  return [
    () => plain("add", `${a} + ${b}`, rat(c)),
    () => plain("add", `${c} − ${b}`, rat(a)),
    () => missing("add", `${a} + ? = ${c}`, rat(b)),
    () => missing("add", `${c} − ? = ${a}`, rat(b)),
  ];
}

function times(g: number, rng: Rng): Forms {
  const a = g <= 2 ? pick(rng, [2, 3, 4, 5, 10]) : int(rng, 2, 10);
  const b = int(rng, 2, 10);
  return [
    () => plain("times", `${a} × ${b}`, rat(a * b)),
    () => plain("times", `${b} × ${a}`, rat(a * b)),
    () => missing("times", `${a} × ? = ${a * b}`, rat(b)),
  ];
}

function divide(g: number, rng: Rng): Forms {
  const b = int(rng, 2, 10);
  const q = int(rng, 2, 10);
  const by = (d: number, x: number) => plain("divide", `${d * x} ÷ ${d}`, rat(x));
  const forms: Forms = [() => by(b, q), () => missing("divide", `${b * q} ÷ ? = ${q}`, rat(b))];
  if (g >= 4) {
    const d = int(rng, 2, 9);
    forms.push(() => by(d, int(rng, 2, 9) * 10));
    if (g === 4) forms.push(() => by(d, int(rng, 11, Math.floor(99 / d))));
    else forms.push(() => by(d, int(rng, Math.ceil(100 / d), Math.floor(999 / d))), () => by(pick(rng, [11, 12, 15, 20, 25]), int(rng, 2, 12)));
  }
  return forms;
}

function multiply(g: number, rng: Rng): Forms {
  const of = (a: number, b: number) => plain("multiply", `${a} × ${b}`, rat(a * b));
  const forms: Forms = [
    () => of(int(rng, 2, g <= 4 ? 99 : 999), pick(rng, g <= 4 ? [10, 100] : [10, 100, 1000])),
    () => of(int(rng, 12, 99), int(rng, 2, 9)),
  ];
  if (g >= 5) {
    forms.push(
      () => of(int(rng, 11, g === 5 ? 25 : 40), int(rng, 11, g === 5 ? 19 : 30)),
      () => of(int(rng, 2, 9) * 10, int(rng, 2, 9) * 10),
    );
  }
  return forms;
}

function order(g: number, rng: Rng): Forms {
  const s = g <= 3 ? 9 : g <= 5 ? 12 : 20;
  const a = int(rng, 2, s);
  const b = int(rng, 2, 9);
  const c = until(() => int(rng, 2, 9), (x) => x !== b);
  const less = Math.min(a, b * c - 1);
  const forms: Forms = [
    () => plain("order", `${a} + ${b} × ${c}`, rat(a + b * c)),
    () => plain("order", `${b} × ${c} − ${less}`, rat(b * c - less)),
    () => plain("order", `${a} + ${b * c} ÷ ${c}`, rat(a + b)),
    () => plain("order", `${b * c + a} − ${b} × ${c}`, rat(a)),
  ];
  if (g >= 4) {
    forms.push(
      () => plain("order", `(${a} + ${b}) × ${c}`, rat((a + b) * c)),
      () => plain("order", `${a * c + b} − ${a * c} ÷ ${c}`, rat(b + a * c - a)),
      () => plain("order", `${c} × (${a + b} − ${b})`, rat(c * a)),
    );
  }
  if (g >= 6) {
    const d = int(rng, 2, 9);
    const [lo, hi] = [Math.min(b, c), Math.max(b, c) + 1];
    forms.push(
      () => plain("order", `${a} × (${hi} − ${lo}) + ${d}`, rat(a * (hi - lo) + d)),
      () => plain("order", `${d * b} ÷ ${b} + ${a} × ${c}`, rat(d + a * c)),
      () => plain("order", `${b * b + a} − ${b}²`, rat(a)),
    );
  }
  return forms;
}

function fractions(g: number, rng: Rng): Forms {
  const ex = { fraction: true };
  if (g === 4) {
    const d = int(rng, 3, 12);
    const a = int(rng, 1, d - 1);
    const b = until(() => int(rng, 1, d - 1), (x) => x !== a);
    const [hi, lo] = [Math.max(a, b), Math.min(a, b)];
    return [
      () => plain("fractions", `${a}/${d} + ${b}/${d}`, rat(a + b, d), ex),
      () => plain("fractions", `${hi}/${d} − ${lo}/${d}`, rat(hi - lo, d), ex),
      () => missing("fractions", `${lo}/${d} + ? = ${hi}/${d}`, rat(hi - lo, d), ex),
    ];
  }
  // In lowest terms, or 2/4, 3/6, 4/8… would make 1/2 turn up far too often.
  const one = () => {
    const d = pick(rng, [2, 3, 4, 5, 6, 8, 10, 12]);
    return rat(until(() => int(rng, 1, d - 1), (n) => gcd(n, d) === 1), d);
  };
  const x = one();
  const y = until(one, (r) => !same(r, x));
  const [hi, lo] = x.n * y.d > y.n * x.d ? [x, y] : [y, x];
  const n = rat(x.d * int(rng, 2, g === 5 ? 6 : 12));
  const forms: Forms = [
    () => plain("fractions", `${fr(x)} + ${fr(y)}`, add(x, y), ex),
    () => plain("fractions", `${fr(hi)} − ${fr(lo)}`, sub(hi, lo), ex),
    // A fraction of a whole number with a whole answer.
    () => plain("fractions", `${fr(x)} × ${fr(n)}`, mul(x, n), ex),
    () => missing("fractions", `${fr(lo)} + ? = ${fr(hi)}`, sub(hi, lo), ex),
  ];
  if (g >= 6) {
    forms.push(
      () => plain("fractions", `${fr(x)} × ${fr(y)}`, mul(x, y), ex),
      () => plain("fractions", `${fr(x)} ÷ ${fr(y)}`, div(x, y), ex),
    );
  }
  return forms;
}

function decimals(g: number, rng: Rng): Forms {
  const ex = { decimal: true };
  // Counted in tenths or hundredths, and never a whole number in disguise.
  const part = (hi: number) => until(() => int(rng, 2, hi), (n) => n % 10 !== 0);
  const a = part(99);
  const b = until(() => part(99), (n) => n !== a);
  const [hi, lo] = [Math.max(a, b), Math.min(a, b)];
  const k = pick(rng, [10, 100]);
  const m = int(rng, 2, 9);
  const forms: Forms = [
    () => plain("decimals", `${dec(a / 10)} + ${dec(b / 10)}`, rat(a + b, 10), ex),
    () => plain("decimals", `${dec(hi / 10)} − ${dec(lo / 10)}`, rat(hi - lo, 10), ex),
    () => missing("decimals", `${dec(lo / 10)} + ? = ${dec(hi / 10)}`, rat(hi - lo, 10), ex),
    () => {
      const n = part(999);
      return plain("decimals", `${dec(n / 100)} × ${k}`, rat(n * k, 100), ex);
    },
    () => {
      const n = part(999);
      return plain("decimals", `${dec(n / 10)} ÷ ${k}`, rat(n, 10 * k), ex);
    },
  ];
  if (g >= 6) {
    forms.push(
      () => plain("decimals", `${dec(a / 10)} × ${m}`, rat(a * m, 10), ex),
      () => {
        const n = part(g === 6 ? 12 : 25);
        return plain("decimals", `${dec(n / 10)} × ${dec(m / 10)}`, rat(n * m, 100), ex);
      },
      () => plain("decimals", `${dec((a * m) / 10)} ÷ ${m}`, rat(a, 10), ex),
    );
  }
  return forms;
}

function negatives(g: number, rng: Rng): Forms {
  // At least one negative number, or it is just ordinary arithmetic; never a number and its opposite.
  const pair = (lo: number, hi: number) => {
    const x = signed(rng, lo, hi);
    const y = until(() => (x > 0 ? -int(rng, lo, hi) : signed(rng, lo, hi)), (n) => Math.abs(n) !== Math.abs(x));
    return [x, y];
  };
  const [a, b] = pair(1, g === 6 ? 20 : 30);
  const neg = -Math.abs(a);
  const forms: Forms = [
    () => plain("negatives", `${num(a, true)} + ${num(b)}`, rat(a + b)),
    () => plain("negatives", `${num(a, true)} − ${num(b)}`, rat(a - b)),
    () => missing("negatives", `${num(neg, true)} + ? = ${num(neg + b, true)}`, rat(b)),
  ];
  if (g >= 7) {
    const [x, y] = pair(2, 12);
    forms.push(
      () => plain("negatives", `${num(x, true)} × ${num(y)}`, rat(x * y)),
      () => plain("negatives", `${num(x * y, true)} ÷ ${num(y)}`, rat(x)),
    );
  }
  if (g >= 8) {
    const c = signed(rng, 2, 9);
    forms.push(() => plain("negatives", `${num(a, true)} + ${num(b)} × ${num(c)}`, rat(a + b * c)));
  }
  return forms;
}

function percent(g: number, rng: Rng): Forms {
  const p = pick(rng, g === 6 ? [5, 10, 20, 25, 50, 75] : [5, 10, 15, 20, 25, 30, 40, 50, 60, 75]);
  const n = (100 / gcd(p, 100)) * int(rng, 2, g === 6 ? 20 : g === 7 ? 12 : 30);
  const m = until(() => pick(rng, [20, 25, 40, 50, 60, 80, 120, 200, 300, 400, 500]), (x) => (x * p) % 100 === 0);
  const say = (words: Words, answer: number, ex: Partial<Problem> = {}) => plain("percent", "", rat(answer), { words, ...ex });
  const forms: Forms = [
    () => say({ key: "percentOf", p, n }, (p * n) / 100),
    // "What percent of m is n?"
    () => say({ key: "whatPercent", n: (m * p) / 100, m }, p, { ask: "%" }),
  ];
  if (g >= 7) {
    forms.push(
      () => say({ key: "percentUp", p, n }, n + (p * n) / 100),
      () => say({ key: "percentDown", p, n }, n - (p * n) / 100),
    );
  }
  return forms;
}

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (n: number) => [...String(n)].map((c) => SUP[Number(c)]).join("");
/** Base and highest exponent: cubes and up that are worth knowing or quick to work out. */
const POWERS = [[2, 10], [2, 10], [3, 5], [4, 4], [5, 4], [6, 3], [10, 6]] as const;

function powers(g: number, rng: Rng): Forms {
  const p = (text: string, answer: number) => plain("powers", text, rat(answer));
  const top = g === 7 ? 15 : 20;
  // 2², 3²… and the round ones, 30² = 900.
  const base = () => (rng() < 0.7 ? int(rng, 2, top) : int(rng, 2, 9) * 10);
  const a = int(rng, 2, 10);
  const b = until(() => int(rng, 2, 10), (x) => x !== a);
  const [hi, lo] = [Math.max(a, b), Math.min(a, b)];
  const forms: Forms = [
    () => {
      const x = base();
      return p(`${x}²`, x * x);
    },
    () => {
      const [x, most] = pick(rng, POWERS);
      const e = int(rng, 3, most);
      return p(`${x}${sup(e)}`, x ** e);
    },
    () => {
      const e = int(rng, 2, 6);
      return p(`${a} × 10${sup(e)}`, a * 10 ** e);
    },
    () => p(`${a}² + ${b}²`, a * a + b * b),
    () => p(`${hi}² − ${lo}²`, hi * hi - lo * lo),
  ];
  if (g >= 8) {
    forms.push(
      () => {
        const x = base();
        return p(`√${x * x}`, x);
      },
      () => p(`√${a * a} + √${b * b}`, a + b),
      () => {
        const x = int(rng, 2, 12);
        return rng() < 0.5 ? p(`(−${x})²`, x * x) : p(`−${x}²`, -x * x);
      },
      // The zero power inside a sum: alone, its answer would always be 1.
      () => p(`${a}² + ${int(rng, 2, 99)}⁰`, a * a + 1),
    );
  }
  if (g >= 9) {
    forms.push(
      () => {
        const [x, most] = pick(rng, [[2, 5], [3, 3], [10, 3]] as const);
        const m = int(rng, 2, most);
        const n = int(rng, 2, most);
        return p(`${x}${sup(m)} × ${x}${sup(n)}`, x ** (m + n));
      },
      () => p(`√(${lo * lo} × ${hi * hi})`, lo * hi),
      () => {
        const x = pick(rng, [2, 3, 5, 7, 10]);
        const e = int(rng, 1, 3);
        const n = int(rng, 2, 8);
        return p(`${x}${sup(n + e)} ÷ ${x}${sup(n)}`, x ** e);
      },
    );
  }
  return forms;
}

function equations(g: number, rng: Rng): Forms {
  const x = signed(rng, 1, g === 7 ? 10 : 12);
  const a = int(rng, 2, 9);
  const b = signed(rng, 1, 20);
  const plus = (c: number) => (c === 0 ? "" : c > 0 ? ` + ${c}` : ` − ${-c}`);
  const lin = (k: number, c: number) => `${k === 1 ? "" : k}x${plus(c)}`;
  const eq = (left: string, right: number | string, answer = x): Problem => plain("equations", `${left} = ${typeof right === "number" ? num(right, true) : right}`, rat(answer), { ask: "x" });
  const forms: Forms = [
    () => eq(lin(a, b), a * x + b),
    () => eq(`${Math.abs(b)} − ${a}x`, Math.abs(b) - a * x),
  ];
  if (g === 7) forms.push(() => eq(lin(1, b), x + b));
  if (g >= 8) {
    const c = int(rng, 1, a - 1);
    forms.push(() => eq(lin(a, b), lin(c, a * x + b - c * x)));
  }
  if (g >= 9) {
    // x / a + b = c with a whole x: build x as a multiple of a.
    const q = signed(rng, 1, 6);
    forms.push(
      () => eq(`${a}(x${plus(b)})`, a * (x + b)),
      () => eq(`x/${a}${plus(b)}`, q + b, q * a),
    );
  }
  return forms;
}

const GENERATORS: Record<CalcTopic, (g: number, rng: Rng) => Forms> = {
  add: addSub,
  times,
  divide,
  multiply,
  order,
  fractions,
  decimals,
  negatives,
  percent,
  powers,
  equations,
};

/** A topic outside the grade's range is clamped to its nearest grade, so the difficulty never jumps. */
const formsOf = (topic: CalcTopic, grade: number, rng: Rng) => {
  const [lo, hi] = TOPIC_GRADES[topic];
  return GENERATORS[topic](Math.min(hi, Math.max(lo, grade)), rng);
};

/** One problem for a grade; "mix" draws from all of the grade's topics. */
export function makeProblem(choice: CalcChoice, grade: number, rng: Rng = Math.random): Problem {
  const topic = choice === "mix" ? pick(rng, topicsFor(grade)) : choice;
  return pick(rng, formsOf(topic, grade, rng))();
}

/** The next problem, avoiding the last few so the same sum doesn't come right back. */
export function nextProblem(choice: CalcChoice, grade: number, recent: string[], rng: Rng = Math.random): Problem {
  let p = makeProblem(choice, grade, rng);
  for (let i = 0; i < 12 && recent.includes(problemKey(p)); i++) p = makeProblem(choice, grade, rng);
  return p;
}

/** The same for 3 × 7, 7 × 3 and 3 × ? = 21: one fact, however it is asked. */
export function problemKey(p: Problem): string {
  if (p.words) return JSON.stringify(p.words);
  const text = p.ask === "?" ? p.text.replace("?", num(p.answer.n) + (p.answer.d > 1 ? `/${p.answer.d}` : "")).replace(/ = .*/, "") : p.text;
  const m = /^(\S+) ([+×]) (\S+)$/.exec(text.replace(/\((−\d+)\)/g, "$1"));
  return m ? [m[1], m[3]].sort().join(` ${m[2]} `) : text;
}

// ---------- a round ----------

/**
 * Roughly how hard the numbers are, to compare problems of one form: longer
 * numbers are harder, zeros at the end are free, and so is nothing carried.
 */
function effort(p: Problem): number {
  const shown = p.words ? Object.values(p.words).join(" ") : p.text.replace(new RegExp(`[${SUP}]+`, "g"), (s) => ` ${[...s].map((c) => SUP.indexOf(c)).join("")}`);
  const nums = [...(shown.match(/\d+/g) ?? []), String(Math.abs(p.answer.n)), String(p.answer.d)];
  let e = nums.reduce((sum, n) => sum + Math.log2(1 + Number(n.replace(/0+$/, ""))), 0);
  if (p.topic === "add") {
    // Two parts and their total, in some order: each carry (or borrow) loses 9 from the digit sum.
    const [c, a, b] = nums.slice(0, 3).map(Number).sort((x, y) => y - x);
    const digits = (n: number) => [...String(n)].reduce((sum, d) => sum + Number(d), 0);
    e += (digits(a) + digits(b) - digits(c)) / 3;
  }
  return e;
}

/** Hands out everything once in random order before anything again, and never the same thing twice running. */
function shuffleBag<T>(xs: readonly T[], rng: Rng): () => T {
  let left: T[] = [];
  let last: T | undefined;
  return () => {
    if (!left.length) {
      left = [...xs];
      for (let i = left.length - 1; i > 0; i--) {
        const j = int(rng, 0, i);
        [left[i], left[j]] = [left[j], left[i]];
      }
      if (left.at(-1) === last) left.unshift(left.pop()!);
    }
    return (last = left.pop()!);
  };
}

/** A right answer this fast counts towards harder numbers. */
const QUICK_MS = 8000;
/** A missed problem comes back after this many others. */
const RETRY_AFTER = 3;

export type Round = { next: () => Problem; answered: (right: boolean, ms: number) => void };

/**
 * One round of play. Topics and forms are spread evenly, no fact is asked
 * twice while there are others, and no answer comes twice running. Three quick
 * right answers make the numbers harder and a mistake makes them easier, always
 * inside the grade; a missed problem comes back once, a few questions later.
 */
export function newRound(choice: CalcChoice, grade: number, rng: Rng = Math.random): Round {
  const topics = choice === "mix" ? topicsFor(grade) : [choice];
  const nextTopic = shuffleBag(topics, rng);
  const nextForm = Object.fromEntries(topics.map((t) => [t, shuffleBag(formsOf(t, grade, rng).map((_, i) => i), rng)]));
  let seen: string[] = [];
  let retries: { p: Problem; due: number }[] = [];
  let last: Problem | undefined;
  let isRetry = false;
  let asked = 0;
  let level = 0; // −2 (easier) … 2 (harder)
  let streak = 0;
  const fresh = (p: Problem) => !(last && same(p.answer, last.answer)) && !seen.includes(problemKey(p));

  const draw = (topic: CalcTopic): Problem => {
    for (;;) {
      for (let f = formsOf(topic, grade, rng).length; f > 0; f--) {
        const form = nextForm[topic]();
        // The further from the middle, the more problems the easiest or hardest is picked from.
        const want = 1 + 2 * Math.abs(level);
        const found: Problem[] = [];
        for (let i = 0; i < 60 && found.length < want; i++) {
          const p = formsOf(topic, grade, rng)[form]();
          if (fresh(p)) found.push(p);
        }
        if (found.length) return found.reduce((best, p) => ((effort(p) - effort(best)) * level > 0 ? p : best));
      }
      seen = seen.slice(-8); // a long sprint has used the topic up: start over
    }
  };

  return {
    next() {
      asked++;
      const due = isRetry ? undefined : retries.find((r) => r.due <= asked && !same(r.p.answer, last!.answer));
      isRetry = !!due;
      if (due) retries = retries.filter((r) => r !== due);
      last = due ? due.p : draw(nextTopic());
      seen.push(problemKey(last));
      return last;
    },
    answered(right, ms) {
      if (!right) {
        level = Math.max(-2, level - 1);
        streak = 0;
        if (!isRetry) retries.push({ p: last!, due: asked + RETRY_AFTER + 1 });
      } else if (ms < QUICK_MS || level < 0) {
        // Back up from the easy numbers at any speed; beyond the middle only quick answers count.
        if (++streak === 3) {
          level = Math.min(2, level + 1);
          streak = 0;
        }
      } else streak = 0;
    },
  };
}

/** The id a score is saved under, e.g. "calc:times:3". */
export const calcGameId = (choice: CalcChoice, grade: number) => `calc:${choice}:${grade}`;
export function parseCalcGameId(id: string): { choice: CalcChoice; grade: number } | null {
  const m = /^calc:([a-z]+):([1-9])$/.exec(id);
  if (!m) return null;
  const choice = m[1] as CalcChoice;
  if (choice !== "mix" && !CALC_TOPICS.includes(choice)) return null;
  return { choice, grade: Number(m[2]) };
}
