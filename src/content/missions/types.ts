import type { I18nText } from "../types";

/** What a simulation reports about its state (useSimReport in src/components/sim/kit.tsx). */
export type SimValues = Record<string, number | string | boolean>;
export type Mission = {
  id: string;
  /** Subject id from src/content/subjects.ts. */
  subject: string;
  grade: number;
  emoji: string;
  /** The simulation, as in a ```sim block. */
  sim: string;
  /** Slug of the lesson that teaches it, in the same subject and grade. */
  lesson: string;
  title: I18nText;
  task: I18nText;
  hint: I18nText;
  /** Shown once it is solved: why it works. */
  why: I18nText;
  solved: (v: SimValues) => boolean;
};

export const t = (en: string, hy: string, ru: string): I18nText => ({ en, hy, ru });
export const near = (x: SimValues[string] | undefined, to: number, by: number) => typeof x === "number" && Math.abs(x - to) <= by;
