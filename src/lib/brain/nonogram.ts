import type { Rng } from "@/lib/calc";
import type { Level } from ".";

export const NONOGRAM: Record<Level, number> = { easy: 5, middle: 8, hard: 10 };

/** The lengths of the runs of filled cells, or [0] for an empty line. */
export function clueOf(line: boolean[]): number[] {
  const runs = line.map((x) => (x ? "x" : " ")).join("").split(" ").filter(Boolean);
  return runs.length ? runs.map((r) => r.length) : [0];
}

export const rowOf = <T,>(grid: T[], n: number, r: number) => grid.slice(r * n, r * n + n);
export const colOf = <T,>(grid: T[], n: number, c: number) => grid.filter((_, i) => i % n === c);
export const cluesOf = (grid: boolean[], n: number) => ({
  rows: Array.from({ length: n }, (_, i) => clueOf(rowOf(grid, n, i))),
  cols: Array.from({ length: n }, (_, i) => clueOf(colOf(grid, n, i))),
});
export type Clues = ReturnType<typeof cluesOf>;

/** Every way to fill a line of n cells, as bit masks, grouped by its clue. */
const cache = new Map<number, Map<string, number[]>>();
function linesFor(n: number) {
  let byClue = cache.get(n);
  if (!byClue) {
    byClue = new Map();
    for (let mask = 0; mask < 1 << n; mask++) {
      const key = clueOf(Array.from({ length: n }, (_, i) => !!(mask & (1 << i)))).join();
      byClue.set(key, [...(byClue.get(key) ?? []), mask]);
    }
    cache.set(n, byClue);
  }
  return byClue;
}

/** Solves one line at a time, keeping only what is certain; null marks a cell the clues alone don't settle. */
export function solveByLines({ rows, cols }: Clues): (boolean | null)[] {
  const n = rows.length;
  const byClue = linesFor(n);
  const grid: (boolean | null)[] = Array(n * n).fill(null);
  for (let changed = true; changed; ) {
    changed = false;
    for (let k = 0; k < 2 * n; k++) {
      const cells = Array.from({ length: n }, (_, i) => (k < n ? k * n + i : i * n + k - n));
      const fits = byClue.get((k < n ? rows[k] : cols[k - n]).join())!.filter((m) => cells.every((c, i) => grid[c] === null || grid[c] === !!(m & (1 << i))));
      const always = fits.reduce((a, m) => a & m, -1);
      const ever = fits.reduce((a, m) => a | m, 0);
      cells.forEach((c, i) => {
        const bit = 1 << i;
        if (grid[c] !== null || (!(always & bit) && ever & bit)) return;
        grid[c] = !!(always & bit);
        changed = true;
      });
    }
  }
  return grid;
}

/** Clues that line-by-line logic settles completely, so there is one picture and no guessing. */
export function makeNonogram(level: Level, rng: Rng = Math.random): { clues: Clues; solution: boolean[] } {
  const n = NONOGRAM[level];
  let solution = Array.from({ length: n * n }, () => rng() < 0.58);
  for (;;) {
    const clues = cluesOf(solution, n);
    const known = solveByLines(clues);
    if (!known.includes(null)) return { clues, solution };
    // Filling the unsettled cells always ends: each round leaves fewer empty ones.
    solution = solution.map((x, i) => x || known[i] === null);
  }
}
