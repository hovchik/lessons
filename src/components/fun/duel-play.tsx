"use client";

import { Check, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { AnswerArea } from "@/components/site/answer-area";
import { Button, buttonClasses } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { Link, useRouter } from "@/i18n/navigation";
import { defaultResponse, isComplete, localKey, localShown, type QuizResponse } from "@/lib/questions";
import { cn, pick } from "@/lib/utils";
import type { DuelAnswer, DuelView } from "@/server/duels";
import type { I18nText } from "@/server/db/schema";

/** The pupil's side of a duel: one question at a time, checked on the server, then the result or the wait for it. */
export function DuelPlay({ view }: { view: DuelView }) {
  const t = useTranslations("duels");
  const locale = useLocale();
  const router = useRouter();
  const f = (x: I18nText) => pick(x, locale);
  const [mine, setMine] = useState(view.mine);
  const [index, setIndex] = useState(view.mine.length);
  const [value, setValue] = useState<QuizResponse | undefined>();
  const [checked, setChecked] = useState<DuelAnswer | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const total = view.questions.length;
  // The button that was pressed is gone, so a keyboard or screen reader goes on from the new question.
  const question = useRef<HTMLParagraphElement>(null);
  const start = useRef(index);
  useEffect(() => { if (index !== start.current) question.current?.focus(); }, [index]);

  const marks = (
    <ol className="flex gap-2" aria-label={t("marks")}>
      {view.questions.map((_, i) => (
        <li key={i} className={cn("grid size-9 place-items-center rounded-full text-sm font-extrabold", i >= mine.length ? "bg-muted text-muted-foreground" : mine[i] ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800")}>
          {i >= mine.length ? i + 1 : mine[i] ? <Check className="size-5" aria-label={t("right")} /> : <X className="size-5" aria-label={t("wrong")} />}
        </li>
      ))}
    </ol>
  );

  if (index >= total) {
    const r = view.result;
    return (
      <section role="status" className="clay fx-in relative space-y-4 p-6 text-center sm:p-8">
        {r && r.mine > r.theirs && <Confetti />}
        <h2 className="text-2xl font-black">{r ? t(r.mine > r.theirs ? "won" : r.mine < r.theirs ? "lost" : "draw") : view.otherDone ? t("counting") : t("waiting", { name: view.other })}</h2>
        {r && <p className="text-lg font-bold tabular-nums">{t("score", { mine: r.mine, theirs: r.theirs, name: view.other })}</p>}
        {!r && !view.otherDone && <p className="text-muted-foreground">{t("waitingText")}</p>}
        <div className="flex justify-center">{marks}</div>
        <Link href="/duels" className={buttonClasses({ variant: "secondary" })}>{t("all")}</Link>
      </section>
    );
  }

  const shown = localShown(view.questions[index], f);
  const response = defaultResponse(shown, value);
  const check = async () => {
    if (busy || checked || response === undefined || !isComplete(shown, response)) return;
    setBusy(true);
    setError(false);
    try {
      const res = await fetch(`/api/duels/${view.id}/answer`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ index, response }) });
      if (res.status === 409) return window.location.reload(); // answered in another tab, or the duel is over
      if (!res.ok) throw new Error(String(res.status));
      const a = (await res.json()) as DuelAnswer;
      setValue(response);
      setChecked(a);
      setMine([...mine, a.correct]);
    } catch {
      setError(true);
    }
    setBusy(false);
  };
  const next = () => {
    setValue(undefined);
    setChecked(null);
    setIndex(index + 1);
    if (index + 1 >= total) router.refresh(); // brings the other's score, if they have finished
  };

  return (
    <div className="space-y-4">
      {marks}
      <section className="clay space-y-4 p-4 sm:p-7" aria-labelledby="duel-q">
        <p id="duel-q" ref={question} tabIndex={-1} className="outline-none whitespace-pre-line text-lg font-bold leading-snug sm:text-xl">{shown.prompt}</p>
        <AnswerArea key={index} shown={shown} value={value} onChange={setValue} disabled={busy} reveal={checked ? localKey(checked.key, f) : null} labelledBy="duel-q" />
        <div role="status">
          {checked && (
            <div className={cn("fx-in rounded-[var(--radius)] p-4", checked.correct ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900")}>
              <p className="font-extrabold">{t(checked.correct ? "right" : "wrong")}</p>
              {checked.explanation && <p className="mt-1 text-sm">{f(checked.explanation)}</p>}
            </div>
          )}
        </div>
        {checked ? (
          <Button onClick={next}>{t(index + 1 >= total ? "finish" : "next")}</Button>
        ) : (
          <Button onClick={check} disabled={busy || !isComplete(shown, response)}><Check className="size-5" aria-hidden="true" />{t("check")}</Button>
        )}
        {error && <p role="alert" className="text-sm font-bold text-destructive">{t("error.other")}</p>}
      </section>
    </div>
  );
}
