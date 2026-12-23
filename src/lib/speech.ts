/** Turns lesson text into what a voice can read. Pure; the button is in src/components/site/read-aloud.tsx. */

/** One line of text, without emoji (a voice would name them). */
export const blockText = (s: string) => s.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "").replace(/\s+/g, " ").trim();

const MAX = 220; // some voices stop in the middle of a longer text

/** Splits a block into sentences (Armenian ends them with ։), and a very long one at a space. */
export function sentences(text: string): string[] {
  const clean = blockText(text);
  if (!clean) return [];
  return clean.replace(/([.!?։…])\s+/g, "$1\n").split("\n").flatMap((s) => {
    const out: string[] = [];
    for (let rest = s; rest; ) {
      const cut = rest.length > MAX ? rest.lastIndexOf(" ", MAX) : -1;
      out.push(cut > 0 ? rest.slice(0, cut) : rest);
      rest = cut > 0 ? rest.slice(cut + 1) : "";
    }
    return out;
  });
}

const GREEK: Record<string, string> = { Delta: "Δ", alpha: "α", beta: "β", gamma: "γ", lambda: "λ", mu: "μ", pi: "π", rho: "ρ", varphi: "φ", varepsilon: "ε", eta: "η", omega: "ω" };

/** A formula in plain signs if it is simple; otherwise the word for "formula", since a voice would read ½ as “12”. */
export function sayMath(tex: string, formula: string): string {
  const s = tex
    .replace(/\\(?:text|mathrm|textbf)\{([^{}\\]*)\}/g, "$1")
    .replace(/\{,\}/g, ",")
    .replace(/\^\{?2\}?(?!\d)/g, "²")
    .replace(/\^\{?3\}?(?!\d)/g, "³")
    .replace(/\\(?:cdot|times)(?![a-zA-Z])/g, "×")
    .replace(/\\([a-zA-Z]+) ?/g, (all, name) => GREEK[name] ?? all)
    .replace(/\\%/g, "%")
    .replace(/\\[,;: ]/g, " ");
  return /[\\^_{}&]/.test(s) ? formula : blockText(s);
}
