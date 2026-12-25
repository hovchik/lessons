"use client";

import { Clock, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { Level } from "@/lib/brain";
import { clueOf, colOf, makeNonogram, NONOGRAM, rowOf } from "@/lib/brain/nonogram";
import { cn } from "@/lib/utils";
import { clock, Done, Hud, useGridFocus, useResult, useSeconds, type BoardProps } from "./kit";

const STATES = ["empty", "filled", "crossed"] as const;

export function NonogramBoard({ option, onAgain, onChange }: BoardProps) {
  const t = useTranslations("brain");
  const level = option as Level;
  const n = NONOGRAM[level];
  const [{ clues, solution }] = useState(() => makeNonogram(level));
  const [marks, setMarks] = useState<number[]>(() => solution.map(() => 0));
  const [said, setSaid] = useState("");
  const { best, result, finish } = useResult("nonogram", option);
  const time = useSeconds(!result);
  const { go, onArrow, cell } = useGridFocus(n);
  const filled = marks.map((m) => m === 1);
  const rowDone = (r: number) => clueOf(rowOf(filled, n, r)).join() === clues.rows[r].join();
  const colDone = (c: number) => clueOf(colOf(filled, n, c)).join() === clues.cols[c].join();

  const turn = (i: number) => {
    go(i);
    if (result) return;
    const next = marks.map((m, k) => (k === i ? (m + 1) % 3 : m));
    setMarks(next);
    setSaid(t(STATES[next[i]]));
    if (next.every((m, k) => (m === 1) === solution[k])) finish(time.read());
  };
  const clueClass = (done: boolean) => cn("flex text-sm font-extrabold tabular-nums leading-tight sm:text-base", done && "text-muted-foreground line-through");

  return (
    <>
      <Hud best={best} format={clock}>
        <span className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" />{clock(time.seconds)}</span>
      </Hud>
      {result && <Done title={t("nonogram.done", { time: clock(result.score!) })} won record={result.record} onAgain={onAgain} onChange={onChange} />}
      <div className="clay mx-auto w-full max-w-lg p-2.5 sm:p-5">
        <div role="grid" aria-label={t("nonogram.name")} onKeyDown={onArrow} className="grid" style={{ gridTemplateColumns: `auto repeat(${n}, minmax(0, 1fr))` }}>
          <div role="row" className="contents">
            <span role="presentation" />
            {clues.cols.map((clue, c) => (
              <div key={c} role="columnheader" aria-label={`${t("column", { n: c + 1 })}: ${clue.join(", ")}`} className={cn(clueClass(colDone(c)), "flex-col items-center justify-end pb-1")}>
                {clue.map((x, k) => <span key={k}>{x}</span>)}
              </div>
            ))}
          </div>
          {clues.rows.map((clue, r) => (
            <div key={r} role="row" className="contents">
              <div role="rowheader" aria-label={`${t("row", { n: r + 1 })}: ${clue.join(", ")}`} className={cn(clueClass(rowDone(r)), "items-center justify-end gap-1 pr-1.5")}>
                {clue.map((x, k) => <span key={k}>{x}</span>)}
              </div>
              {clues.cols.map((colClue, c) => {
                const i = r * n + c;
                return (
                  <button
                    key={c}
                    type="button"
                    role="gridcell"
                    {...cell(i)}
                    onClick={() => turn(i)}
                    aria-label={`${t("cell", { row: r + 1, col: c + 1 })}: ${t(STATES[marks[i]])}. ${t("nonogram.clues", { row: clue.join(", "), col: colClue.join(", ") })}`}
                    className={cn(
                      "grid aspect-square touch-manipulation place-items-center border border-slate-300 outline-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-primary",
                      c % 5 === 0 && "border-l-2 border-l-foreground/70",
                      r % 5 === 0 && "border-t-2 border-t-foreground/70",
                      c === n - 1 && "border-r-2 border-r-foreground/70",
                      r === n - 1 && "border-b-2 border-b-foreground/70",
                      marks[i] === 1 ? "bg-primary" : "bg-card",
                    )}
                  >
                    {marks[i] === 2 && !result && <X className="size-3/5 text-muted-foreground" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">{said}</p>
      </div>
    </>
  );
}
