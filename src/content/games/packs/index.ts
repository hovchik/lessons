import { CAPITALS } from "./capitals";
import { ELEMENT_ITEMS } from "./elements";
import type { PackItem } from "./item";
import { OPPOSITES_EN } from "./opposites-en";
import { OPPOSITES_HY } from "./opposites-hy";
import { OPPOSITES_RU } from "./opposites-ru";

/**
 * Quick quizzes: a question and four answers, three of them taken from other items of the same
 * group, so the wrong ones are always believable. Scores are saved as `quiz:<id>`.
 */
export type { PackItem };
export const PACK_IDS = ["capitals", "elements", "opposites", "opposites-hy", "opposites-ru"] as const;
export type PackId = (typeof PACK_IDS)[number];

export const PACKS: Record<PackId, PackItem[]> = {
  capitals: CAPITALS,
  elements: ELEMENT_ITEMS,
  opposites: OPPOSITES_EN,
  "opposites-hy": OPPOSITES_HY,
  "opposites-ru": OPPOSITES_RU,
};

/** Packs of words in one language, whatever language the site is in: they can be read aloud. */
export type SpeechLang = "en-GB" | "hy-AM" | "ru-RU";
export const PACK_SPEECH: Partial<Record<PackId, SpeechLang>> = { opposites: "en-GB", "opposites-hy": "hy-AM", "opposites-ru": "ru-RU" };
