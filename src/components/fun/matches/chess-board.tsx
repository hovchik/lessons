"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { file, inCheck, isLight, kingOf, parseMove, rank, sqName, type Color, type Kind } from "@/components/sim/chess-core";
import { moveName, promotes, replay, targets } from "@/lib/matches/chess";
import type { Seat } from "@/lib/matches";
import { cn } from "@/lib/utils";
import { CellGrid } from "./cell-grid";

const GLYPH: Record<Kind, string> = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };

/** The same look as the chessboards in the lessons. */
function Piece({ t, c }: { t: Kind; c: Color }) {
  const white = c === "w";
  return (
    <svg viewBox="0 0 30 30" className="size-full" aria-hidden="true">
      <text x={15} y={16} textAnchor="middle" dominantBaseline="central" fill={white ? "#fff" : "#111827"} stroke={white ? "#1f2937" : "#111827"} strokeWidth={white ? 1.6 : 0.6} paintOrder="stroke" style={{ fontSize: 26 }}>
        {GLYPH[t]}{"︎"}
      </text>
    </svg>
  );
}

/** The board from the player's own side: tap a piece, tap a square, and choose the piece when a pawn is promoted. */
export function ChessBoard({ moves, seat, onMove }: { moves: string[]; seat: Seat; onMove?: (move: string) => void }) {
  const t = useTranslations("matches");
  const me: Color = seat === 0 ? "w" : "b";
  const pos = useMemo(() => replay(moves), [moves]);
  const [sel, setSel] = useState<number | null>(null);
  const [promo, setPromo] = useState<{ from: number; to: number } | null>(null);
  // A new move clears the choice. No remount: the keyboard focus stays on its square.
  const [seen, setSeen] = useState(moves.length);
  if (seen !== moves.length) {
    setSeen(moves.length);
    setSel(null);
    setPromo(null);
  }
  const goes = useMemo(() => (sel === null ? [] : targets(pos, sel)), [pos, sel]);
  const last = moves.length ? parseMove(moves[moves.length - 1])! : null;
  const checked = inCheck(pos.board, pos.turn) ? kingOf(pos.board, pos.turn) : -1;
  const cells = Array.from({ length: 64 }, (_, i) => (me === "w" ? (7 - rank(i)) * 8 + file(i) : rank(i) * 8 + 7 - file(i)));

  const pick = (i: number) => {
    setPromo(null);
    if (sel === null || !goes.includes(i)) return setSel(pos.board[i]?.c === me && i !== sel ? i : null);
    if (promotes(pos, sel, i)) return setPromo({ from: sel, to: i });
    onMove!(moveName(sel, i));
  };
  const name = (i: number) => {
    const p = pos.board[i];
    const text = p ? t("cell.piece", { cell: sqName(i), piece: t(`piece.${p.t}`), side: t(`side.${p.c}`) }) : t("cell.empty", { cell: sqName(i) });
    return goes.includes(i) ? t("cell.go", { text }) : text;
  };
  return (
    <div className="mx-auto w-full max-w-[34rem] space-y-3">
      <CellGrid
        cols={8}
        cells={cells}
        label={t("games.chess")}
        name={name}
        selected={sel}
        onPick={onMove && pick}
        className="overflow-hidden rounded-[10px] ring-2 ring-[#7c5a3c]"
        cellClass={(i) => {
          const light = isLight(i);
          if (i === sel) return "bg-sky-300";
          if (i === checked) return "bg-red-400";
          if (last && (i === last.from || i === last.to)) return light ? "bg-[#f5dc6e]" : "bg-[#d8b23f]";
          return light ? "bg-[#f0d9b5]" : "bg-[#b58863]";
        }}
      >
        {(i) => {
          const p = pos.board[i], left = file(i) === (me === "w" ? 0 : 7), bottom = rank(i) === (me === "w" ? 0 : 7);
          return (
            <>
              {left && <span aria-hidden="true" className="absolute left-0.5 top-0 text-[10px] font-bold text-stone-900">{rank(i) + 1}</span>}
              {bottom && <span aria-hidden="true" className="absolute bottom-0 right-0.5 text-[10px] font-bold text-stone-900">{sqName(i)[0]}</span>}
              {p && <Piece {...p} />}
              {goes.includes(i) && <span aria-hidden="true" className={cn("pointer-events-none absolute rounded-full", p ? "inset-0.5 border-4 border-teal-700/75" : "size-1/3 bg-teal-700/60")} />}
            </>
          );
        }}
      </CellGrid>
      {promo && (
        <fieldset className="fx-in">
          <legend className="mb-2 text-sm font-extrabold">{t("promote")}</legend>
          <div className="flex gap-2">
            {(["q", "r", "b", "n"] as const).map((k, i) => (
              <button key={k} type="button" autoFocus={i === 0} aria-label={t(`piece.${k}`)} onClick={(e) => {
                // These buttons go away with the move, so the keyboard goes back to the board.
                e.currentTarget.closest("fieldset")!.parentElement!.querySelector<HTMLElement>(`[data-cell="${promo.to}"]`)?.focus();
                onMove?.(moveName(promo.from, promo.to, k));
              }} className="clay-sm clay-press size-14 bg-[#f0d9b5] p-1">
                <Piece t={k} c={me} />
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {onMove && <p className="text-sm text-muted-foreground">{t("chessHelp")}</p>}
    </div>
  );
}
