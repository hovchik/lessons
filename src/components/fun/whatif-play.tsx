"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";
import { AnswerArea } from "@/components/site/answer-area";
import type { WhatIf } from "@/content/whatif";
import { choiceOrder } from "@/lib/questions";
import { pick } from "@/lib/utils";

/** Guess first, then read why. Nothing is scored; the browser only remembers the guess of each day. */
export function WhatIfPlay({ item, day, today }: { item: WhatIf; day: string; today?: boolean }) {
  const t = useTranslations("whatif");
  const locale = useLocale();
  const title = useId();
  const [guess, setGuess] = useState<number | null>(null);
  const order = choiceOrder(`whatif:${item.id}`, item.options.length);
  const answer = order.indexOf(item.answer);
  useEffect(() => {
    try {
      const g = localStorage.getItem(`lessons:whatif:${day}`);
      if (g !== null && order[Number(g)] !== undefined) setGuess(Number(g));
    } catch {
      // Private mode: the question just starts fresh.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per day; the order is fixed for the question
  }, [day]);
  const choose = (g: number) => {
    setGuess(g);
    try {
      localStorage.setItem(`lessons:whatif:${day}`, String(g));
    } catch {}
  };
  return (
    <section className="clay space-y-4 p-4 sm:p-7" aria-labelledby={title}>
      <h2 id={title} className="text-xl font-black leading-snug text-balance sm:text-2xl">{pick(item.question, locale)}</h2>
      <AnswerArea shown={{ kind: "choice", prompt: "", options: order.map((o) => pick(item.options[o], locale)) }} value={guess ?? undefined} onChange={(r) => choose(r as number)} reveal={guess === null ? null : { kind: "choice", answer }} labelledBy={title} />
      <div role="status">
        {guess !== null && (
          <div className="fx-in rounded-[var(--radius)] bg-muted p-4">
            <p className="font-extrabold">{t(guess === answer ? "right" : "surprise")}</p>
            <p className="mt-1">{pick(item.why, locale)}</p>
            {today && <p className="mt-3 text-sm font-semibold text-muted-foreground">{t("tomorrow")}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
