"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { AnswerArea } from "@/components/site/answer-area";
import type { WhatIf } from "@/content/whatif";
import { choiceOrder } from "@/lib/questions";
import { pick } from "@/lib/utils";

/** Guess first, then read why. Nothing is scored; the browser only remembers today's guess. */
export function WhatIfPlay({ item, day }: { item: WhatIf; day: string }) {
  const t = useTranslations("whatif");
  const locale = useLocale();
  const [guess, setGuess] = useState<number | null>(null);
  const order = choiceOrder(`whatif:${item.id}`, item.options.length);
  const answer = order.indexOf(item.answer);
  useEffect(() => {
    try {
      const [d, g] = (localStorage.getItem("lessons:whatif") ?? "").split(" ");
      if (d === day && order[Number(g)] !== undefined) setGuess(Number(g));
    } catch {
      // Private mode: the question just starts fresh.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per day; the order is fixed for the question
  }, [day]);
  const choose = (g: number) => {
    setGuess(g);
    try {
      localStorage.setItem("lessons:whatif", `${day} ${g}`);
    } catch {}
  };
  return (
    <section className="clay space-y-4 p-4 sm:p-7" aria-labelledby="whatif-q">
      <h2 id="whatif-q" className="text-xl font-black leading-snug text-balance sm:text-2xl">{pick(item.question, locale)}</h2>
      <AnswerArea shown={{ kind: "choice", prompt: "", options: order.map((o) => pick(item.options[o], locale)) }} value={guess ?? undefined} onChange={(r) => choose(r as number)} reveal={guess === null ? null : { kind: "choice", answer }} labelledBy="whatif-q" />
      <div role="status">
        {guess !== null && (
          <div className="fx-in rounded-[var(--radius)] bg-muted p-4">
            <p className="font-extrabold">{t(guess === answer ? "right" : "surprise")}</p>
            <p className="mt-1">{pick(item.why, locale)}</p>
            <p className="mt-3 text-sm font-semibold text-muted-foreground">{t("tomorrow")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
