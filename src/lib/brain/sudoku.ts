import type { Rng } from "@/lib/calc";
import { shuffle } from "@/lib/words";
import type { Level } from ".";

/** Box size and how many numbers are left on the board. */
export const SUDOKU: Record<Level, { n: number; rows: number; cols: number; givens: number }> = {
  easy: { n: 4, rows: 2, cols: 2, givens: 6 },
  middle: { n: 6, rows: 2, cols: 3, givens: 14 },
  hard: { n: 9, rows: 3, cols: 3, givens: 32 },
};

export type Unit = { kind: "row" | "col" | "box"; index: number; cells: number[] };
/** `cell`: no other number fits there. A row, column or box: the only place in it for `value`. */
export type Hint = { cell: number; value: number; unit: Unit | null };

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export const boxOf = (level: Level, cell: number) => {
  const { n, rows, cols } = SUDOKU[level];
  return Math.floor(Math.floor(cell / n) / rows) * rows + Math.floor((cell % n) / cols);
};

function makeUnits(level: Level): Unit[] {
  const { n } = SUDOKU[level];
  const all = range(n * n);
  return range(n).flatMap((index): Unit[] => [
    { kind: "box", index, cells: all.filter((c) => boxOf(level, c) === index) },
    { kind: "row", index, cells: all.filter((c) => Math.floor(c / n) === index) },
    { kind: "col", index, cells: all.filter((c) => c % n === index) },
  ]);
}
const UNITS: Record<Level, Unit[]> = { easy: makeUnits("easy"), middle: makeUnits("middle"), hard: makeUnits("hard") };

/** The next step that follows from the numbers on the board (0 = empty), or null. */
export function nextStep(level: Level, grid: number[]): Hint | null {
  const { n } = SUDOKU[level];
  const units = UNITS[level];
  const used = grid.map(() => 0);
  for (const u of units) {
    const mask = u.cells.reduce((m, c) => m | (1 << grid[c]), 0);
    for (const c of u.cells) used[c] |= mask;
  }
  for (const unit of units) {
    for (let value = 1; value <= n; value++) {
      if (unit.cells.some((c) => grid[c] === value)) continue;
      const places = unit.cells.filter((c) => !grid[c] && !(used[c] & (1 << value)));
      if (places.length === 1) return { cell: places[0], value, unit };
    }
  }
  for (let cell = 0; cell < grid.length; cell++) {
    if (grid[cell]) continue;
    const fits = range(n).filter((i) => !(used[cell] & (2 << i)));
    if (fits.length === 1) return { cell, value: fits[0] + 1, unit: null };
  }
  return null;
}

/** Fills the board by single logical steps alone; null when they run out. */
export function solveBySteps(level: Level, start: number[]): number[] | null {
  const grid = [...start];
  while (grid.includes(0)) {
    const step = nextStep(level, grid);
    if (!step) return null;
    grid[step.cell] = step.value;
  }
  return grid;
}

/** Row or column numbers, shuffled inside their bands and band by band: this keeps a sudoku valid. */
const mixLines = (n: number, band: number, rng: Rng) => shuffle(range(n / band), rng).flatMap((b) => shuffle(range(band), rng).map((i) => b * band + i));

/**
 * A puzzle that can be finished by single logical steps, never by guessing.
 * Every step is forced, so there is exactly one solution and always a hint.
 */
export function makeSudoku(level: Level, rng: Rng = Math.random): { puzzle: number[]; solution: number[] } {
  const { n, rows, cols, givens } = SUDOKU[level];
  const digits = shuffle(range(n), rng);
  const cs = mixLines(n, cols, rng);
  const solution = mixLines(n, rows, rng).flatMap((r) => cs.map((c) => digits[(cols * (r % rows) + Math.floor(r / rows) + c) % n] + 1));
  const puzzle = [...solution];
  let left = n * n;
  for (const cell of shuffle(range(n * n), rng)) {
    if (left === givens) break;
    puzzle[cell] = 0;
    if (solveBySteps(level, puzzle)) left--;
    else puzzle[cell] = solution[cell];
  }
  return { puzzle, solution };
}

/** Cells whose number is repeated in their row, column or box. */
export function conflicts(level: Level, grid: number[]): Set<number> {
  const bad = new Set<number>();
  for (const { cells } of UNITS[level]) for (const c of cells) if (grid[c] && cells.some((d) => d !== c && grid[d] === grid[c])) bad.add(c);
  return bad;
}
