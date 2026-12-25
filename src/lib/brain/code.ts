import type { Rng } from "@/lib/calc";
import { shuffle } from "@/lib/words";
import type { Level } from ".";

export const CODE: Record<Level, { places: number; digits: string }> = {
  easy: { places: 3, digits: "123456" },
  middle: { places: 4, digits: "12345678" },
  hard: { places: 5, digits: "0123456789" },
};

/** A secret code; all its digits are different. */
export const makeCode = (level: Level, rng: Rng = Math.random) => shuffle([...CODE[level].digits], rng).slice(0, CODE[level].places).join("");

/** What was typed, reduced to a possible guess: allowed digits, each once, no more than fit. */
export const cleanGuess = (level: Level, raw: string) => [...new Set(raw)].filter((d) => CODE[level].digits.includes(d)).slice(0, CODE[level].places).join("");

/** `placed`: right digit in the right place. `moved`: the digit is in the code, but elsewhere. */
export function scoreGuess(secret: string, guess: string) {
  const placed = [...guess].filter((d, i) => secret[i] === d).length;
  return { placed, moved: [...guess].filter((d) => secret.includes(d)).length - placed };
}
