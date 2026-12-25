"use client";

import { Flag } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { canMove, isMoved, leastMoves, moveDisc, startPegs } from "@/lib/brain/hanoi";
import { cn } from "@/lib/utils";
import { Done, Hud, useResult, type BoardProps } from "./kit";

const COLORS = ["#b91c1c", "#c2410c", "#a16207", "#15803d", "#0369a1", "#4f46e5", "#86198f"];

export function HanoiBoard({ option, onAgain, onChange }: BoardProps) {
  const t = useTranslations("brain");
  const discs = Number(option);
  const least = leastMoves(discs);
  const [pegs, setPegs] = useState(() => startPegs(discs));
  const [held, setHeld] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [said, setSaid] = useState("");
  const { best, result, finish } = useResult("hanoi", option);

  const tap = (peg: number) => {
    if (result) return;
    if (held === null) {
      const disc = pegs[peg].at(-1);
      if (disc === undefined) return setSaid(t("hanoi.nothing"));
      setHeld(peg);
      return setSaid(t("hanoi.lifted", { disc }));
    }
    if (peg === held) {
      setHeld(null);
      return setSaid(t("hanoi.back"));
    }
    if (!canMove(pegs, held, peg)) return setSaid(t("hanoi.tooBig"));
    const next = moveDisc(pegs, held, peg);
    setSaid(t("hanoi.moved", { disc: pegs[held].at(-1)!, peg: peg + 1 }));
    setPegs(next);
    setHeld(null);
    setMoves(moves + 1);
    if (isMoved(next)) finish(moves + 1);
  };

  return (
    <>
      <Hud best={best}>
        <span>{t("hanoi.moves", { n: moves })}</span>
        <span>{t("hanoi.least", { n: least })}</span>
      </Hud>
      {result && (
        <Done title={t("hanoi.done", { n: moves })} won record={result.record} onAgain={onAgain} onChange={onChange}>
          <p className="font-bold">{moves === least ? t("hanoi.perfect") : t("hanoi.could", { n: least })}</p>
          <p className="mx-auto max-w-md text-sm text-muted-foreground">{t("hanoi.idea")}</p>
        </Done>
      )}
      <div className="clay p-3 sm:p-6">
        <p aria-live="polite" className="min-h-10 text-center text-sm font-bold">{said}</p>
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {pegs.map((peg, p) => (
            <button
              key={p}
              type="button"
              onClick={() => tap(p)}
              aria-pressed={held === p}
              aria-label={`${t("hanoi.peg", { n: p + 1 })}${p === 2 ? `, ${t("hanoi.goal")}` : ""}: ${peg.length ? t("hanoi.stack", { list: [...peg].reverse().join(", ") }) : t("empty")}`}
              className={cn("relative flex touch-manipulation flex-col justify-end rounded-[var(--radius)] border-2 border-border bg-muted/60 px-1 pb-1 outline-none focus-visible:ring-3 focus-visible:ring-primary", held === p && "border-primary bg-card")}
              style={{ height: `${discs * 1.75 + 5.5}rem` }}
            >
              <span className="absolute bottom-8 left-1/2 w-2 -translate-x-1/2 rounded-full bg-stone-400" style={{ height: `${discs * 1.75 + 0.75}rem` }} aria-hidden="true" />
              <span className="relative flex w-full flex-col-reverse items-center" aria-hidden="true">
                {peg.map((disc, i) => (
                  <span
                    key={disc}
                    className={cn("grid h-7 place-items-center rounded-full border border-white/70 text-sm font-black text-white transition-transform motion-reduce:transition-none", held === p && i === peg.length - 1 && "-translate-y-5 ring-3 ring-primary")}
                    style={{ width: `${28 + (disc / discs) * 70}%`, background: COLORS[disc - 1] }}
                  >
                    {disc}
                  </span>
                ))}
              </span>
              <span className="relative mt-1 flex h-6 w-full items-center justify-center gap-1 border-t-2 border-stone-400 text-sm font-extrabold" aria-hidden="true">
                {p + 1}
                {p === 2 && <Flag className="size-4" />}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
