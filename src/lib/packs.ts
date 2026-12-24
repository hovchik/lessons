import { PACK_IDS, PACKS, type PackId, type PackItem } from "@/content/games/packs";
import type { Rng } from "./calc";
import { shuffle } from "./words";

export const packGameId = (pack: PackId) => `quiz:${pack}`;
export const isPackId = (x: string): x is PackId => (PACK_IDS as readonly string[]).includes(x);
export const validPackGameId = (id: string) => PACK_IDS.some((p) => packGameId(p) === id);

/** An item not asked lately, and four answers: its own and three of the same group. */
export function nextPackRound(pack: PackId, recent: string[], rng: Rng = Math.random): { item: PackItem; options: PackItem[] } {
  const pool = PACKS[pack];
  const fresh = pool.filter((x) => !recent.includes(x.q.en));
  const item = fresh[Math.floor(rng() * fresh.length)];
  const others = shuffle(pool.filter((x) => x.group === item.group && x !== item), rng).slice(0, 3);
  return { item, options: shuffle([item, ...others], rng) };
}

export const PAIR_DECKS = ["words", ...PACK_IDS] as const;
export type PairDeck = (typeof PAIR_DECKS)[number];
export type PairCard = { pair: string; face: string };

/** Cards for the memory game: `n` of the pairs, both halves, mixed. */
export const dealPairs = (faces: [string, string][], n: number, rng: Rng = Math.random): PairCard[] =>
  shuffle(shuffle(faces, rng).slice(0, n).flatMap(([a, b]) => [{ pair: b, face: a }, { pair: b, face: b }]), rng);
