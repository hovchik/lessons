import { ELEMENTS } from "@/lib/sim/elements";
import type { PackItem } from "./item";

const WELL_KNOWN = new Set(["Fe", "Ni", "Cu", "Zn", "Br", "Ag", "Sn", "I", "Pt", "Au", "Hg", "Pb", "U"]);

/** All 118: the symbol is the question; wrong answers come from the same family (metals of the same period). */
export const ELEMENT_ITEMS: PackItem[] = ELEMENTS.map((e) => ({
  q: { en: e.sym, hy: e.sym, ru: e.sym },
  a: e.name,
  group: e.z >= 104 ? "superheavy" : e.family === "transition" ? `transition-${e.period}` : e.family,
  easy: e.z <= 20 || WELL_KNOWN.has(e.sym),
}));
