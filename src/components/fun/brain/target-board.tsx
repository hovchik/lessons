"use client";

import { Clock, Undo2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { MathText } from "@/components/fun/math-text";
import { Button } from "@/components/ui/button";
import type { Level } from "@/lib/brain";
import { calculate, makeTarget, OPS, type Op } from "@/lib/brain/target";
import { rat, same, showRational, type Rational } from "@/lib/calc";
import { cn } from "@/lib/utils";
import { clock, Done, Hud, useResult, useSeconds, type BoardProps } from "./kit";

const OP_NAMES: Record<Op, "plus" | "minus" | "times" | "over"> = { "+": "plus", "−": "minus", "×": "times", "÷": "over" };
const show = (v: Rational) => showRational(v, false);
type Slots = (Rational | null)[];

export function TargetBoard({ option, onAgain, onChange }: BoardProps) {
  const t = useTranslations("brain");
  const locale = useLocale();
  const [{ nums, target, solution }] = useState(() => makeTarget(option as Level));
  // Every position so far, with the step that led to it: undo drops the last one.
  const [past, setPast] = useState<{ slots: Slots; step: string }[]>(() => [{ slots: nums.map((n) => rat(n)), step: "" }]);
  const [first, setFirst] = useState<number | null>(null);
  const [op, setOp] = useState<Op | null>(null);
  const [said, setSaid] = useState("");
  const { best, result, finish } = useResult("target", option);
  const time = useSeconds(!result);
  const { slots } = past.at(-1)!;

  const tap = (i: number) => {
    const b = slots[i];
    if (!b || result) return;
    setSaid("");
    if (first === i) return setFirst(null);
    const a = first === null ? null : slots[first];
    if (!a || !op) return setFirst(i);
    const v = calculate(a, op, b);
    if (!v) return setSaid(t("target.zero"));
    const step = `${show(a)} ${op} ${b.n < 0 ? `(${show(b)})` : show(b)} = ${show(v)}`;
    // The result lands on the tapped card, so the keyboard focus stays on it.
    const next = slots.map((x, k) => (k === i ? v : k === first ? null : x));
    setPast([...past, { slots: next, step }]);
    setFirst(i);
    setOp(null);
    setSaid(step);
    if (next.filter(Boolean).length > 1) return;
    if (same(v, rat(target))) finish(time.read());
    else setSaid(t("target.miss", { step, target }));
  };
  const undo = () => {
    if (past.length > 1) setPast(past.slice(0, -1));
    setFirst(null);
    setOp(null);
    setSaid("");
  };

  return (
    <>
      <Hud best={best} format={clock}>
        <span className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" />{clock(time.seconds)}</span>
      </Hud>
      {result && (
        <Done title={result.score ? t("target.done", { target, time: clock(result.score) }) : t("target.gaveUp")} won={!!result.score} record={result.record} onAgain={onAgain} onChange={onChange}>
          <p className="text-sm font-bold text-muted-foreground">{t("target.oneWay")}</p>
          <p className="text-xl font-black tabular-nums">{solution} = {target}</p>
        </Done>
      )}
      <div className="clay mx-auto w-full max-w-lg space-y-4 p-4 sm:p-6">
        <p className="text-center text-xl font-black">{t("target.goal", { target })}</p>
        <div role="group" aria-label={t("numbers")} className="grid grid-cols-4 gap-2 sm:gap-3">
          {slots.map((v, i) =>
            v ? (
              <button key={i} type="button" aria-pressed={first === i} onClick={() => tap(i)} className={cn("clay-sm clay-press grid aspect-square place-items-center text-2xl font-black tabular-nums sm:text-3xl", first === i && "ring-4 ring-primary")}>
                <span><MathText text={show(v)} locale={locale} /></span>
              </button>
            ) : (
              <span key={i} className="aspect-square rounded-[var(--radius)] border-2 border-dashed border-border" aria-hidden="true" />
            ),
          )}
        </div>
        {!result && (
          <>
            <div role="group" aria-label={t("target.signs")} className="grid grid-cols-4 gap-2 sm:gap-3">
              {OPS.map((o) => (
                <Button key={o} type="button" variant="secondary" aria-label={t(`target.${OP_NAMES[o]}`)} aria-pressed={op === o} onClick={() => setOp(op === o ? null : o)} className={cn("px-0 text-2xl", op === o && "ring-4 ring-primary")}>{o}</Button>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="secondary" className="flex-1" aria-disabled={past.length < 2} onClick={undo}><Undo2 className="size-5" aria-hidden="true" />{t("target.undo")}</Button>
              <Button type="button" variant="ghost" onClick={() => finish(null)}>{t("giveUp")}</Button>
            </div>
          </>
        )}
        {/* A plain step is already in the list below, so here it is only for screen readers. */}
        <p aria-live="polite" className={cn("text-sm font-bold", said === past.at(-1)!.step && "sr-only")}>{said}</p>
        {past.length > 1 && (
          <ol className="space-y-1 text-lg font-bold tabular-nums" aria-label={t("target.steps")}>
            {past.slice(1).map((p, i) => <li key={i}>{p.step}</li>)}
          </ol>
        )}
      </div>
    </>
  );
}
