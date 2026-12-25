"use client";

import { RotateCcw, Settings2, Trophy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button, buttonClasses } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import type { BrainGame } from "@/lib/brain";
import { useHoldRefresh } from "@/lib/live";

/** Pieces the thinking games share: the personal best, the clock, the bar above a board and the result card. */

/** `option` is the level, or the number of discs for the Towers of Hanoi. */
export type BoardProps = { option: string; onAgain: () => void; onChange: () => void };

const bestKey = (game: BrainGame, option: string) => `lessons:brain:${game}:${option}`;
export function readBest(game: BrainGame, option: string): number | null {
  try {
    return Number(localStorage.getItem(bestKey(game, option))) || null;
  } catch {
    return null;
  }
}
export function writeBest(game: BrainGame, option: string, value: number) {
  try {
    localStorage.setItem(bestKey(game, option), String(value));
  } catch {
    // Private mode: the best just isn't remembered.
  }
}

type Result = { score: number | null; record: boolean };
/** The end of a round. The lowest score is the best; a null score (gave up, used hints) never counts. */
export function useResult(game: BrainGame, option: string) {
  const [best] = useState(() => readBest(game, option));
  const [result, setResult] = useState<Result | null>(null);
  useHoldRefresh(!result);
  const finish = (score: number | null) => {
    const record = score !== null && (best === null || score < best);
    if (record) writeBest(game, option, score);
    setResult({ score, record });
  };
  return { best, result, finish };
}

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Seconds since the board appeared, stopping when the round is over. */
export function useSeconds(running: boolean) {
  const [start] = useState(() => Date.now());
  const [now, setNow] = useState(start);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [running]);
  // At least a second, because 0 would read as "no best yet".
  return { seconds: Math.floor((now - start) / 1000), read: () => Math.max(1, Math.round((Date.now() - start) / 1000)) };
}

export function Hud({ children, best, format = String }: { children: React.ReactNode; best: number | null; format?: (n: number) => string }) {
  const t = useTranslations("brain");
  return (
    <div className="clay-sm flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm font-extrabold tabular-nums">
      {children}
      {best !== null && (
        <span className="inline-flex items-center gap-1 text-amber-700">
          <Trophy className="size-4" aria-hidden="true" />
          {t("best", { n: format(best) })}
        </span>
      )}
    </div>
  );
}

export function Done({ title, won, record, onAgain, onChange, children }: { title: string; won: boolean; record: boolean; children?: React.ReactNode } & Pick<BoardProps, "onAgain" | "onChange">) {
  const t = useTranslations("brain");
  const again = useRef<HTMLButtonElement>(null);
  useEffect(() => again.current?.focus(), []);
  return (
    <div role="status" className="clay fx-rise relative space-y-4 p-5 text-center sm:p-7">
      {won && <Confetti />}
      <p className="text-2xl font-black">{title}</p>
      {record && <p className="font-extrabold text-amber-700">{t("record")}</p>}
      {children}
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <button ref={again} type="button" className={buttonClasses({ size: "lg" })} onClick={onAgain}>
          <RotateCcw className="size-5" aria-hidden="true" />
          {t("again")}
        </button>
        <Button size="lg" variant="secondary" type="button" onClick={onChange}>
          <Settings2 className="size-5" aria-hidden="true" />
          {t("change")}
        </Button>
      </div>
    </div>
  );
}

/** One Tab stop for an n × n board: the arrow keys move between its cells. */
export function useGridFocus(n: number) {
  const [at, setAt] = useState(0);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => {
    setAt(i);
    cells.current[i]?.focus();
  };
  const onArrow = (e: React.KeyboardEvent) => {
    const r = Math.floor(at / n);
    const c = at % n;
    const to = { ArrowUp: [r - 1, c], ArrowDown: [r + 1, c], ArrowLeft: [r, c - 1], ArrowRight: [r, c + 1], Home: [r, 0], End: [r, n - 1] }[e.key];
    if (!to) return;
    e.preventDefault();
    if (to.every((x) => x >= 0 && x < n)) go(to[0] * n + to[1]);
  };
  const cell = (i: number) => ({
    ref: (el: HTMLButtonElement | null) => {
      cells.current[i] = el;
    },
    tabIndex: at === i ? 0 : -1,
    onFocus: () => setAt(i),
  });
  return { at, go, onArrow, cell };
}
