import { MIDDLE } from "./mysteries/middle";
import { SENIOR } from "./mysteries/senior";
import { YOUNG } from "./mysteries/young";
import type { I18nText, QuizQuestion } from "./types";

/** A detective story: each right answer opens a clue and the next chapter; the last question names the answer. */
export type Mystery = {
  id: string;
  emoji: string;
  /** From–to, for example "5–7". */
  grades: string;
  title: I18nText;
  intro: I18nText;
  /** `clue` goes into the notebook once the question is answered. */
  steps: { text: I18nText; q: QuizQuestion; hint: I18nText; clue: I18nText }[];
  ending: I18nText;
};

export const MYSTERIES: Mystery[] = [...YOUNG, ...MIDDLE, ...SENIOR];
export const mysteryById = (id: string) => MYSTERIES.find((m) => m.id === id) ?? null;

/** The stories by age, easiest first; with a grade, that grade's stories come first and are not repeated below. */
export function mysteryGroups(grade?: number | null) {
  const own = (m: Mystery) => {
    const [from, to] = m.grades.split("–").map(Number);
    return !!grade && from <= grade && grade <= to;
  };
  return [
    { key: "mine" as const, stories: MYSTERIES.filter(own) },
    ...([["young", YOUNG], ["middle", MIDDLE], ["senior", SENIOR]] as const).map(([key, all]) => ({ key, stories: all.filter((m) => !own(m)) })),
  ].filter((g) => g.stories.length > 0);
}
