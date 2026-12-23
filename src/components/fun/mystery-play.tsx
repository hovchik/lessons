"use client";

import { Check, Lightbulb, NotebookPen, RotateCcw, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { AnswerArea } from "@/components/site/answer-area";
import { Button, buttonClasses } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { mysteryById } from "@/content/mysteries";
import { Link } from "@/i18n/navigation";
import { defaultResponse, displayForm, isComplete, isRight, localShown, type QuizResponse } from "@/lib/questions";
import { pick } from "@/lib/utils";
import type { I18nText } from "@/server/db/schema";

/** A detective story: answer to open the next chapter, with a notebook of clues. Progress stays in this browser. */
export function MysteryPlay({ id }: { id: string }) {
  const t = useTranslations("mysteries");
  const locale = useLocale();
  const f = (x: I18nText) => pick(x, locale);
  const story = mysteryById(id)!;
  const store = `lessons:mystery:${id}`;
  const [step, setStep] = useState(0);
  const [value, setValue] = useState<QuizResponse | undefined>();
  const [wrong, setWrong] = useState(false);
  useEffect(() => {
    try {
      const n = Number(localStorage.getItem(store));
      if (Number.isInteger(n) && n > 0 && n <= story.steps.length) setStep(n);
    } catch {
      // Private mode: the story just starts from the beginning.
    }
  }, [store, story]);
  // The button that was pressed is gone, so a keyboard or screen reader goes on from the new chapter.
  const chapter = useRef<HTMLElement>(null);
  const moved = useRef(false);
  useEffect(() => { if (moved.current) chapter.current?.focus(); }, [step]);
  const go = (n: number) => {
    moved.current = true;
    setStep(n);
    setValue(undefined);
    setWrong(false);
    try {
      localStorage.setItem(store, String(n));
    } catch {}
  };

  const over = step >= story.steps.length;
  const at = over ? null : story.steps[step];
  const form = at && displayForm(at.q, `${id}#${step}`);
  const shown = form && localShown(form.shown, f);
  const response = shown ? defaultResponse(shown, value) : undefined;

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_18rem] md:items-start">
      <div className="space-y-4">
        {step === 0 && <p className="clay p-5 text-lg leading-relaxed">{f(story.intro)}</p>}
        {at && form && shown ? (
          <section key={step} ref={chapter} tabIndex={-1} aria-labelledby="mystery-q" className="outline-none clay fx-in space-y-4 p-4 sm:p-7">
            <p className="text-sm font-extrabold uppercase tracking-wide" style={{ color: "var(--s-text)" }}>{t("chapter", { n: step + 1, total: story.steps.length })}</p>
            <p className="text-lg leading-relaxed">{f(at.text)}</p>
            <p id="mystery-q" className="text-lg font-extrabold">{shown.prompt}</p>
            <AnswerArea shown={shown} value={value} onChange={(r) => { setValue(r); setWrong(false); }} labelledBy="mystery-q" />
            {wrong && (
              <p role="alert" className="fx-in flex items-start gap-2 rounded-[var(--radius)] bg-amber-50 p-4 font-semibold text-amber-900">
                <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden="true" /><span><b>{t("notYet")}</b> {f(at.hint)}</span>
              </p>
            )}
            <Button onClick={() => (isRight(form.key, response) ? go(step + 1) : setWrong(true))} disabled={!isComplete(shown, response)}>
              <Check className="size-5" aria-hidden="true" />{t("check")}
            </Button>
          </section>
        ) : (
          <section ref={chapter} tabIndex={-1} role="status" className="outline-none clay fx-in relative space-y-4 p-5 sm:p-8">
            <Confetti />
            <h2 className="text-2xl font-black">{t("solved")}</h2>
            <p className="text-lg leading-relaxed">{f(story.ending)}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/mysteries" className={buttonClasses({})}><Search className="size-5" aria-hidden="true" />{t("more")}</Link>
              <Button variant="secondary" onClick={() => go(0)}><RotateCcw className="size-5" aria-hidden="true" />{t("again")}</Button>
            </div>
          </section>
        )}
      </div>
      <aside aria-labelledby="notebook" className="clay-sm space-y-2 bg-amber-50 p-4 text-amber-950 md:sticky md:top-24">
        <h2 id="notebook" className="flex items-center gap-2 font-extrabold"><NotebookPen className="size-5" aria-hidden="true" />{t("notebook")}</h2>
        <div aria-live="polite">{step === 0 ? <p className="text-sm">{t("noClues")}</p> : (
          <ol className="list-decimal space-y-1.5 pl-5 text-sm font-semibold">
            {story.steps.slice(0, step).map((s, i) => <li key={i}>{f(s.clue)}</li>)}
          </ol>
        )}</div>
      </aside>
    </div>
  );
}
