"use client";

import { Clock, Delete, Lightbulb } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Level } from "@/lib/brain";
import { conflicts, makeSudoku, nextStep, SUDOKU, type Hint } from "@/lib/brain/sudoku";
import { cn } from "@/lib/utils";
import { clock, Done, Hud, useGridFocus, useResult, useSeconds, type BoardProps } from "./kit";

export function SudokuBoard({ option, onAgain, onChange }: BoardProps) {
  const t = useTranslations("brain");
  const level = option as Level;
  const { n, rows, cols } = SUDOKU[level];
  const [{ puzzle, solution }] = useState(() => makeSudoku(level));
  const [grid, setGrid] = useState(puzzle);
  const [hints, setHints] = useState(0);
  const [hint, setHint] = useState<Hint | { wrong: number } | null>(null);
  const { best, result, finish } = useResult("sudoku", option);
  const time = useSeconds(!result);
  const { at, go, onArrow, cell } = useGridFocus(n);
  const bad = conflicts(level, grid);
  const where = (i: number) => ({ row: Math.floor(i / n) + 1, col: (i % n) + 1 });

  const put = (value: number) => {
    if (result || puzzle[at]) return;
    const next = grid.map((v, i) => (i === at ? value : v));
    setGrid(next);
    setHint(null);
    if (next.every((v, i) => v === solution[i])) finish(hints ? null : time.read());
  };
  const askHint = () => {
    // A step is only sound on a board without mistakes, so a wrong number comes first.
    const wrong = grid.findIndex((v, i) => v && v !== solution[i]);
    const next = wrong >= 0 ? { wrong } : nextStep(level, grid);
    if (!next) return;
    setHints(hints + 1);
    setHint(next);
    go("wrong" in next ? next.wrong : next.cell);
  };
  const hintText = () => {
    if (!hint) return "";
    if ("wrong" in hint) return t("sudoku.hintWrong", where(hint.wrong));
    const place = { value: hint.value, ...where(hint.cell) };
    if (!hint.unit) return t("sudoku.hintCell", place);
    return t(`sudoku.hint_${hint.unit.kind}`, place);
  };
  const lit = hint && "unit" in hint ? (hint.unit?.cells ?? []) : [];

  return (
    <>
      <Hud best={best} format={clock}>
        <span className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" />{clock(time.seconds)}</span>
        <span>{t("hintsUsed", { n: hints })}</span>
      </Hud>
      {result && (
        <Done title={t("sudoku.done", { time: clock(result.score ?? time.seconds) })} won record={result.record} onAgain={onAgain} onChange={onChange}>
          {hints > 0 && <p className="text-sm text-muted-foreground">{t("withHints")}</p>}
        </Done>
      )}
      <div
        className="clay mx-auto w-full max-w-lg p-3 sm:p-5"
        onKeyDown={(e) => {
          if (e.ctrlKey || e.metaKey || e.altKey) return;
          if (/^[1-9]$/.test(e.key) && Number(e.key) <= n) put(Number(e.key));
          else if (["0", "Backspace", "Delete"].includes(e.key)) put(0);
        }}
      >
        <div role="grid" aria-label={t("sudoku.name")} onKeyDown={onArrow} className="grid overflow-hidden rounded-[6px] border-2 border-foreground/70" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {Array.from({ length: n }, (_, r) => (
            <div key={r} role="row" className="contents">
              {Array.from({ length: n }, (_, c) => {
                const i = r * n + c;
                const v = grid[i];
                const state = puzzle[i] ? "given" : bad.has(i) ? "repeated" : null;
                return (
                  <button
                    key={c}
                    type="button"
                    role="gridcell"
                    {...cell(i)}
                    onClick={() => go(i)}
                    aria-selected={at === i}
                    aria-invalid={bad.has(i) || undefined}
                    aria-label={`${t("cell", where(i))}: ${v || t("empty")}${state ? `, ${t(state)}` : ""}${puzzle[i] && bad.has(i) ? `, ${t("repeated")}` : ""}`}
                    className={cn(
                      "relative grid aspect-square place-items-center border-border tabular-nums outline-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-primary",
                      n === 9 ? "text-xl sm:text-2xl" : "text-3xl",
                      c < n - 1 && ((c + 1) % cols ? "border-r" : "border-r-2 border-r-foreground/70"),
                      r < n - 1 && ((r + 1) % rows ? "border-b" : "border-b-2 border-b-foreground/70"),
                      puzzle[i] ? "bg-muted font-black" : "bg-card font-semibold text-primary",
                      lit.includes(i) && "bg-amber-100",
                      bad.has(i) && "bg-red-100 text-destructive",
                      at === i && "ring-3 ring-inset ring-primary",
                    )}
                  >
                    {v || ""}
                    {bad.has(i) && <span className="absolute right-0.5 top-0 text-xs font-black" aria-hidden="true">!</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <p aria-live="polite" className="min-h-12 py-3 text-sm font-bold">{hintText()}</p>
        {!result && (
          <>
            <div role="group" aria-label={t("numbers")} className="grid grid-cols-5 gap-2">
              {Array.from({ length: n }, (_, k) => (
                <Button key={k} type="button" variant="secondary" size="sm" className="px-0 text-lg" onClick={() => put(k + 1)}>{k + 1}</Button>
              ))}
              <Button type="button" variant="secondary" size="sm" className="px-0" aria-label={t("erase")} onClick={() => put(0)}><Delete className="size-5" aria-hidden="true" /></Button>
            </div>
            <Button type="button" className="mt-3 w-full" onClick={askHint}><Lightbulb className="size-5" aria-hidden="true" />{t("sudoku.hint")}</Button>
          </>
        )}
      </div>
    </>
  );
}
