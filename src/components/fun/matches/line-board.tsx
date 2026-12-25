"use client";

import { useTranslations } from "next-intl";
import type { Seat } from "@/lib/matches";
import { canPlace, LINES, lineBoard, winLine, type LineGame } from "@/lib/matches/lines";
import { cn } from "@/lib/utils";
import { CellGrid } from "./cell-grid";

/** Seat 0 plays filled stones, seat 1 rings, so they differ in more than colour. */
export function Stone({ seat, className }: { seat: Seat; className?: string }) {
  return <span aria-hidden="true" className={cn("block aspect-square rounded-full", seat === 0 ? "bg-rose-600" : "border-[0.3em] border-amber-500 bg-white", className)} />;
}

/** Four in a row (any cell drops into its column) and five in a row. */
export function LineBoard({ game, moves, seat, other, onMove }: { game: LineGame; moves: number[]; seat: Seat; other: string; onMove?: (move: number) => void }) {
  const t = useTranslations("matches");
  const { cols } = LINES[game];
  const { board, last } = lineBoard(game, moves);
  const line = winLine(game, moves);
  const four = game === "four";
  return (
    <div className={cn("mx-auto w-full space-y-3", four ? "max-w-md" : "max-w-xl")}>
      <CellGrid
        cols={cols}
        cells={board.map((_, i) => i)}
        label={t(`games.${game}`)}
        name={(i) => t("cell.grid", { c: (i % cols) + 1, r: Math.floor(i / cols) + 1, what: board[i] === null ? t("cell.none") : board[i] === seat ? t("cell.mine") : other })}
        onPick={onMove && ((i) => { const move = four ? i % cols : i; if (canPlace(game, moves, move)) onMove(move); })}
        className={cn("rounded-[14px]", four ? "bg-indigo-600 p-1" : "overflow-hidden bg-stone-300 p-px")}
        cellClass={() => (four ? "p-[8%]" : "border border-stone-300 bg-amber-50 p-[10%]")}
      >
        {(i) => (
          <span className={cn("grid size-full place-items-center rounded-full", four && "bg-indigo-100", i === last && "ring-3 ring-stone-900", line?.includes(i) && "ring-3 ring-emerald-500")}>
            {board[i] !== null && <Stone seat={board[i]} className={cn("w-full", four ? "text-xl" : "text-xs")} />}
          </span>
        )}
      </CellGrid>
      {onMove && <p className="text-sm text-muted-foreground">{t(`${game}Help`)}</p>}
    </div>
  );
}
