import { rat, same, type Rational, type Rng } from "@/lib/calc";
import type { Level } from ".";

export const OPS = ["+", "−", "×", "÷"] as const;
export type Op = (typeof OPS)[number];
export const TARGET: Record<Level, { target: number; max: number }> = {
  easy: { target: 10, max: 9 },
  middle: { target: 24, max: 9 },
  hard: { target: 24, max: 13 },
};

/** An exact result; null only for division by zero. */
export function calculate(a: Rational, op: Op, b: Rational): Rational | null {
  if (op === "+") return rat(a.n * b.d + b.n * a.d, a.d * b.d);
  if (op === "−") return rat(a.n * b.d - b.n * a.d, a.d * b.d);
  if (op === "×") return rat(a.n * b.n, a.d * b.d);
  return b.n === 0 ? null : rat(a.n * b.d, a.d * b.n);
}

type Term = { v: Rational; text: string; rank: number };
const wrap = (x: Term, brackets: boolean) => (brackets ? `(${x.text})` : x.text);
function join(a: Term, op: Op, b: Term): Term | null {
  const v = calculate(a.v, op, b.v);
  if (!v) return null;
  const rank = op === "+" || op === "−" ? 1 : 2;
  return { v, rank, text: `${wrap(a, a.rank < rank)} ${op} ${wrap(b, b.rank < rank || (b.rank === rank && (op === "−" || op === "÷")))}` };
}

/** One way to reach the target using every number once, or null. `whole` allows no fractions on the way. */
export function solveTarget(nums: number[], target: number, { ops = OPS, whole = false }: { ops?: readonly Op[]; whole?: boolean } = {}): string | null {
  const goal = rat(target);
  const search = (terms: Term[]): string | null => {
    if (terms.length === 1) return same(terms[0].v, goal) ? terms[0].text : null;
    for (let i = 0; i < terms.length; i++) {
      for (let j = 0; j < terms.length; j++) {
        if (i === j) continue;
        const rest = terms.filter((_, k) => k !== i && k !== j);
        for (const op of ops) {
          if (i > j && (op === "+" || op === "×")) continue;
          const made = join(terms[i], op, terms[j]);
          // A step below zero is never needed: the same sum can be taken the other way round.
          if (!made || made.v.n < 0 || (whole && made.v.d !== 1)) continue;
          const found = search([...rest, made]);
          if (found) return found;
        }
      }
    }
    return null;
  };
  return search(nums.map((n) => ({ v: rat(n), text: String(n), rank: 3 })));
}

/** Easy needs only + and −, middle stays in whole numbers, hard can't be done with + and − alone. */
export function makeTarget(level: Level, rng: Rng = Math.random): { nums: number[]; target: number; solution: string } {
  const { target, max } = TARGET[level];
  for (;;) {
    const nums = Array.from({ length: 4 }, () => 1 + Math.floor(rng() * max));
    const simple = solveTarget(nums, target, { ops: ["+", "−"] });
    const solution = level === "easy" ? simple : level === "hard" && simple ? null : (solveTarget(nums, target, { whole: true }) ?? (level === "hard" ? solveTarget(nums, target) : null));
    if (solution) return { nums, target, solution };
  }
}
