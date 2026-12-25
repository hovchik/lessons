import type { Level } from ".";

export const HANOI_DISCS = [3, 4, 5, 6, 7] as const;
export const HANOI_DEFAULT: Record<Level, number> = { easy: 3, middle: 4, hard: 5 };

/** Three pegs, each listed from the bottom disc up; a bigger number is a bigger disc. */
export type Pegs = number[][];
export const startPegs = (discs: number): Pegs => [Array.from({ length: discs }, (_, i) => discs - i), [], []];
export const leastMoves = (discs: number) => 2 ** discs - 1;

export const canMove = (pegs: Pegs, from: number, to: number) => {
  const disc = pegs[from].at(-1);
  return from !== to && disc !== undefined && disc < (pegs[to].at(-1) ?? Infinity);
};
export const moveDisc = (pegs: Pegs, from: number, to: number): Pegs =>
  canMove(pegs, from, to) ? pegs.map((p, i) => (i === from ? p.slice(0, -1) : i === to ? [...p, pegs[from].at(-1)!] : p)) : pegs;

export const isMoved = (pegs: Pegs) => !pegs[0].length && !pegs[1].length;
