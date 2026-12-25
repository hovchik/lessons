import type { I18nText } from "../../types";

/** `easy` items come first in a round; `note` is shown with the answer. */
export type PackItem = { q: I18nText; a: I18nText; group: string; easy?: boolean; note?: I18nText };

/** A table as text: a `# group` line, then lines of cells split by `|`. */
export function rows(raw: string): { group: string; cells: string[] }[] {
  let group = "";
  return raw.trim().split("\n").flatMap((line) => {
    if (!line.startsWith("# ")) return [{ group, cells: line.split("|") }];
    group = line.slice(2);
    return [];
  });
}

const same = (x: string): I18nText => ({ en: x, hy: x, ru: x });

/** Opposites: both words stay in their own language; the note translates them. */
export const opposites = (raw: string, note: (words: string, x: string, y: string) => I18nText): PackItem[] =>
  rows(raw).map(({ group, cells: [q, a, x, y] }) => ({ group, q: same(q), a: same(a), note: note(`${q} – ${a}`, x, y) }));
