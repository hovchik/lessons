"use client";

import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Seat } from "@/lib/matches";
import { replay } from "@/lib/matches/chess";
import { GLYPH, mistakeAt, written, type Mistake } from "@/lib/matches/chess-review";
import { cn } from "@/lib/utils";
import { ChessBoard } from "./chess-board";

/** The most mistakes named after a game: a long list would only discourage. */
const NAMED = 5;
const numberOf = (at: number) => Math.floor(at / 2) + 1;

/** The board with the list of moves, any of which can be looked at again, and after the game what to learn from it. */
export function ChessGame({ moves, seat, other, over, onMove }: { moves: string[]; seat: Seat; other: string; over: boolean; onMove?: (move: string) => void }) {
  const t = useTranslations("matches");
  /** How many moves are on the board, if not all of them. */
  const [shown, setShown] = useState<number | null>(null);
  const board = useRef<HTMLDivElement>(null);
  const earlier = shown !== null;
  const onBoard = useMemo(() => (earlier ? moves.slice(0, shown) : moves), [moves, earlier, shown]);
  const show = (n: number) => {
    setShown(n < moves.length ? n : null);
    board.current?.scrollIntoView({ block: "nearest" });
  };
  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)]">
        <div ref={board} className="scroll-mt-20 space-y-3">
          <ChessBoard moves={onBoard} seat={seat} onMove={earlier ? undefined : onMove} />
          {earlier && (
            <div role="status" className="flex flex-wrap items-center justify-center gap-3 text-sm font-bold">
              {t("history.earlier")}
              <Button size="sm" variant="secondary" onClick={() => {
                // This button goes away, so the keyboard goes back to the board.
                board.current?.querySelector<HTMLElement>('[data-cell][tabindex="0"]')?.focus();
                setShown(null);
              }}>{t("history.back")}</Button>
            </div>
          )}
        </div>
        <History moves={moves} current={onBoard.length - 1} onShow={show} />
      </div>
      {over && moves.length > seat && <Review moves={moves} seat={seat} other={other} onShow={show} />}
    </div>
  );
}

function History({ moves, current, onShow }: { moves: string[]; current: number; onShow: (n: number) => void }) {
  const t = useTranslations("matches");
  const list = useRef<HTMLOListElement>(null);
  const lines = useMemo(() => moves.map((m, i) => written(replay(moves.slice(0, i)).board, m)), [moves]);
  // The newest move stays in sight.
  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [moves.length]);
  return (
    <section aria-labelledby="chess-moves" className="clay-sm flex flex-col gap-2 self-start p-4">
      <h2 id="chess-moves" className="font-extrabold">{t("history.title")}</h2>
      {!lines.length && <p className="text-sm text-muted-foreground">{t("history.empty")}</p>}
      <ol ref={list} className="grid max-h-60 grid-cols-2 gap-1 overflow-y-auto lg:max-h-[28rem]">
        {lines.map(({ piece, text }, i) => (
          <li key={i} className="flex items-center gap-1">
            <span aria-hidden="true" className="w-6 shrink-0 text-right text-xs text-muted-foreground tabular-nums">{i % 2 ? "" : `${numberOf(i)}.`}</span>
            <button
              type="button"
              aria-label={t("history.move", { n: numberOf(i), piece: t(`piece.${piece}`), move: text })}
              aria-current={i === current ? "step" : undefined}
              onClick={() => onShow(i + 1)}
              className={cn("min-h-11 min-w-0 flex-1 whitespace-nowrap rounded-lg px-1.5 text-left text-sm font-bold tabular-nums hover:bg-muted", i === current && "bg-primary/15")}
            >
              {GLYPH[piece]} {text}
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** The pupil's own most costly moves, and why each was one. Worked out here in the browser, a move at a time so the page stays usable. */
function Review({ moves, seat, other, onShow }: { moves: string[]; seat: Seat; other: string; onShow: (n: number) => void }) {
  const t = useTranslations("matches");
  const [found, setFound] = useState<Mistake[] | null>(null);
  useEffect(() => {
    const all: Mistake[] = [];
    let at: number = seat;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      if (at >= moves.length) return setFound(all.sort((a, b) => b.lost - a.lost).slice(0, NAMED).sort((a, b) => a.at - b.at));
      const m = mistakeAt(moves, at);
      if (m) all.push(m);
      at += 2;
      timer = setTimeout(step);
    };
    timer = setTimeout(step);
    return () => clearTimeout(timer);
  }, [moves, seat]);

  const words = (before: number, move: string) => {
    const { piece, text } = written(replay(moves.slice(0, before)).board, move);
    return { piece: t(`piece.${piece}`), move: text };
  };
  const why = (m: Mistake) => {
    if ("reply" in m) {
      const r = words(m.at + 1, m.reply), args = { name: other, reply: `${r.piece} ${r.move}` };
      if (m.why !== "losesPiece") return t(`review.why.${m.why}`, args);
      return t(m.guarded ? "review.why.losesGuarded" : "review.why.losesFree", { ...args, piece: t(`piece.${m.piece}`), cell: m.cell });
    }
    return m.why === "missedPiece" ? t("review.why.missedPiece", { piece: t(`piece.${m.piece}`), cell: m.cell }) : t(`review.why.${m.why}`);
  };
  return (
    <section aria-labelledby="chess-review" className="clay space-y-3 p-4 sm:p-6">
      <h2 id="chess-review" className="text-xl font-extrabold">{t("review.title")}</h2>
      <p role="status" className="text-sm text-muted-foreground">{t(!found ? "review.looking" : found.length ? "review.intro" : "review.none")}</p>
      {found && found.length > 0 && (
        <ol className="space-y-3">
          {found.map((m) => (
            <li key={m.at}>
              {/* What was missed is seen before the move, what it allowed after it. */}
              <button type="button" onClick={() => onShow("reply" in m || m.why === "draw" ? m.at + 1 : m.at)} className="clay-sm clay-press block w-full space-y-1 p-4 text-left">
                <span className="block font-extrabold">{t("review.move", { n: numberOf(m.at), ...words(m.at, moves[m.at]) })}</span>
                <span className="block">{why(m)}</span>
                <span className="block text-sm font-bold text-primary">{t("review.better", words(m.at, m.better))}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
