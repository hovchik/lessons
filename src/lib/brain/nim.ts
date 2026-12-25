import type { Rng } from "@/lib/calc";
import type { Level } from ".";

/** Nim: take any number of stones from one pile; whoever takes the last stone wins. */

export const NIM: Record<Level, { piles: number; max: number; smart: number }> = {
  easy: { piles: 2, max: 6, smart: 0 },
  middle: { piles: 3, max: 5, smart: 0.5 },
  hard: { piles: 4, max: 7, smart: 1 },
};
export type NimMove = { pile: number; take: number };

export const nimSum = (piles: number[]) => piles.reduce((a, b) => a ^ b, 0);
export const takeStones = (piles: number[], { pile, take }: NimMove) => piles.map((p, i) => (i === pile ? p - take : p));

/** The move that leaves every power of two paired, or null when the position is already lost. */
export function winningMove(piles: number[]): NimMove | null {
  const sum = nimSum(piles);
  const pile = piles.findIndex((p) => (p ^ sum) < p);
  return pile < 0 ? null : { pile, take: piles[pile] - (piles[pile] ^ sum) };
}

/** How a pile splits into 4s, 2s and 1s. */
export const powersOf = (pile: number) => [4, 2, 1].filter((p) => pile & p);

/** The pupil moves first, so the start is always one that good play wins. */
export function makeNim(level: Level, rng: Rng = Math.random): number[] {
  const { piles, max } = NIM[level];
  for (;;) {
    const start = Array.from({ length: piles }, () => 1 + Math.floor(rng() * max));
    if (nimSum(start)) return start;
  }
}

export function computerMove(piles: number[], level: Level, rng: Rng = Math.random): NimMove {
  if (rng() < NIM[level].smart) {
    // From a lost position, one stone from the biggest pile keeps the game going longest.
    return winningMove(piles) ?? { pile: piles.indexOf(Math.max(...piles)), take: 1 };
  }
  const moves = piles.flatMap((p, pile) => Array.from({ length: p }, (_, i) => ({ pile, take: i + 1 })));
  return moves[Math.floor(rng() * moves.length)];
}
