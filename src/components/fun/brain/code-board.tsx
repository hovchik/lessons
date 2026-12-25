"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { Level } from "@/lib/brain";
import { cleanGuess, CODE, makeCode, scoreGuess } from "@/lib/brain/code";
import { Done, Hud, useResult, type BoardProps } from "./kit";

export function CodeBoard({ option, onAgain, onChange }: BoardProps) {
  const t = useTranslations("brain");
  const level = option as Level;
  const { places, digits } = CODE[level];
  const [secret] = useState(() => makeCode(level));
  const [guess, setGuess] = useState("");
  const [tries, setTries] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const { best, result, finish } = useResult("code", option);
  const last = tries.at(-1);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    input.current?.focus();
    if (guess.length < places) return;
    setTries([...tries, guess]);
    setGuess("");
    if (guess === secret) finish(tries.length + 1);
  };

  return (
    <>
      <Hud best={best}>
        <span>{t("code.tries", { n: tries.length })}</span>
      </Hud>
      {result && (
        <Done title={result.score ? t("code.done", { n: result.score }) : t("code.was", { code: secret })} won={!!result.score} record={result.record} onAgain={onAgain} onChange={onChange}>
          {result.score && <p className="text-3xl font-black tracking-[0.3em]">{secret}</p>}
        </Done>
      )}
      <div className="clay mx-auto w-full max-w-lg space-y-4 p-4 sm:p-6">
        {!result && (
          <form onSubmit={submit} className="space-y-3">
            <label className="block text-sm font-extrabold">
              {t("code.label", { places, from: digits[0], to: digits.at(-1)! })}
              <input
                ref={input}
                value={guess}
                onChange={(e) => setGuess(cleanGuess(level, e.target.value))}
                inputMode="numeric"
                autoComplete="off"
                placeholder={"•".repeat(places)}
                className="mt-2 min-h-14 w-full rounded-[var(--radius)] border-2 border-border bg-card px-4 text-center text-3xl font-black tracking-[0.3em] tabular-nums outline-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/40"
              />
            </label>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" className="flex-1" aria-disabled={guess.length < places}>{t("code.check")}</Button>
              <Button type="button" variant="ghost" onClick={() => finish(null)}>{t("giveUp")}</Button>
            </div>
          </form>
        )}
        <p aria-live="polite" className="sr-only">{last && !result ? `${last}: ${t("code.result", scoreGuess(secret, last))}` : ""}</p>
        {tries.length > 0 && (
          <ol reversed className="divide-y divide-border/70" aria-label={t("code.history")}>
            {tries.map((g, i) => ({ g, i })).reverse().map(({ g, i }) => {
              const { placed, moved } = scoreGuess(secret, g);
              return (
                  <li key={i} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
                    <span className="text-2xl font-black tracking-[0.2em] tabular-nums">{g}</span>
                    <span className="flex items-center gap-3 text-sm font-bold">
                      <span className="tracking-widest text-primary" aria-hidden="true">{"●".repeat(placed)}{"○".repeat(moved)}</span>
                      {t("code.result", { placed, moved })}
                    </span>
                  </li>
              );
            })}
          </ol>
        )}
      </div>
    </>
  );
}
