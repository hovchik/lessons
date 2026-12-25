/** The thinking games: their ids, levels and the default level for a grade. */

export const BRAIN_GAMES = ["sudoku", "code", "nonogram", "hanoi", "nim", "target"] as const;
export type BrainGame = (typeof BRAIN_GAMES)[number];
export const isBrainGame = (s: string): s is BrainGame => (BRAIN_GAMES as readonly string[]).includes(s);

export const LEVELS = ["easy", "middle", "hard"] as const;
export type Level = (typeof LEVELS)[number];

export const levelFor = (grade: number | null | undefined): Level => (!grade || grade <= 3 ? "easy" : grade <= 7 ? "middle" : "hard");
