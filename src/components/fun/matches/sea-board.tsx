"use client";

import { Check, Dices, Eraser, MoveHorizontal, MoveVertical, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { fits, FLEET, randomFleet, SEA, shipCells, type Ship } from "@/lib/matches/sea";
import { cn } from "@/lib/utils";
import type { MatchView } from "@/server/matches";
import { CellGrid } from "./cell-grid";

const CELLS = Array.from({ length: SEA * SEA }, (_, i) => i);
/** 0 → A1, 99 → J10. */
export const seaName = (i: number) => `${String.fromCharCode(65 + (i % SEA))}${Math.floor(i / SEA) + 1}`;

type Side = NonNullable<MatchView["sea"]>["mine"];

/** One sea: the ships that may be seen on it and the shots at it. */
function Sea({ label, ships, side, enemy, last, onPick }: { label: string; ships: Ship[]; side?: Side; enemy?: boolean; last?: number; onPick?: (cell: number) => void }) {
  const t = useTranslations("matches");
  const ship = new Set(ships.flatMap(shipCells)), sunk = new Set(side?.sunk.flatMap(shipCells));
  const shots = new Map(side?.shots.map((s) => [s.cell, s.hit]));
  const what = (i: number) => (sunk.has(i) ? "sunk" : shots.has(i) ? (shots.get(i) ? "hit" : "miss") : ship.has(i) ? "ship" : enemy ? "unknown" : "water");
  return (
    <div className="grid grid-cols-[1.25rem_1fr] grid-rows-[1.25rem_auto] text-xs font-bold text-muted-foreground">
      <span />
      <div aria-hidden="true" className="grid grid-cols-10 place-items-center">{CELLS.slice(0, SEA).map((i) => <span key={i}>{seaName(i)[0]}</span>)}</div>
      <div aria-hidden="true" className="grid grid-rows-10 items-center">{CELLS.slice(0, SEA).map((i) => <span key={i}>{i + 1}</span>)}</div>
      <CellGrid
        cols={SEA}
        cells={CELLS}
        label={label}
        name={(i) => t(`cell.${what(i)}`, { cell: seaName(i) })}
        onPick={onPick}
        className="overflow-hidden rounded-[10px] ring-2 ring-sky-700"
        cellClass={(i) => cn("border border-sky-300", { sunk: "bg-red-700 text-white", hit: "bg-red-300 text-red-950", miss: "bg-sky-100", ship: "bg-slate-600", unknown: "bg-sky-100", water: "bg-sky-100" }[what(i)], i === last && "z-[1] ring-3 ring-amber-500")}
      >
        {(i) => (shots.has(i) ? shots.get(i) ? <X className="size-4/5" strokeWidth={3} aria-hidden="true" /> : <span aria-hidden="true" className="size-1/4 rounded-full bg-sky-800" /> : null)}
      </CellGrid>
    </div>
  );
}

/** Placing the fleet: longest ship first, by tapping, or all at random. */
export function SeaPlace({ busy, onReady }: { busy: boolean; onReady: (ships: Ship[]) => void }) {
  const t = useTranslations("matches");
  const [ships, setShips] = useState<Ship[]>([]);
  const [down, setDown] = useState(false);
  const [noFit, setNoFit] = useState(false);
  const left: number[] = [...FLEET];
  for (const s of ships) left.splice(left.indexOf(s.len), 1);
  const pick = (cell: number) => {
    const on = ships.find((s) => shipCells(s).includes(cell));
    if (on) {
      setNoFit(false);
      return setShips(ships.filter((s) => s !== on));
    }
    if (!left.length) return;
    const ship = { at: cell, len: left[0], down };
    const ok = fits(ship, ships);
    setNoFit(!ok);
    if (ok) setShips([...ships, ship]);
  };
  const fill = (next: Ship[]) => { setShips(next); setNoFit(false); };
  return (
    <section className="mx-auto w-full max-w-md space-y-3" aria-label={t("sea.own")}>
      <p className="text-sm text-muted-foreground">{t("sea.placeHelp")}</p>
      <p role="status" className="font-bold">
        {noFit && <span className="block text-destructive">{t("sea.noFit")}</span>}
        {left.length ? t("sea.next", { len: left[0], n: left.length }) : t("sea.ready")}
      </p>
      <Sea label={t("sea.own")} ships={ships} onPick={pick} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setDown(!down)}>{down ? <MoveVertical className="size-5" aria-hidden="true" /> : <MoveHorizontal className="size-5" aria-hidden="true" />}{t(down ? "sea.down" : "sea.across")}</Button>
        <Button type="button" size="sm" variant="secondary" onClick={() => fill(randomFleet())}><Dices className="size-5" aria-hidden="true" />{t("sea.random")}</Button>
        <Button type="button" size="sm" variant="secondary" disabled={!ships.length} onClick={() => fill([])}><Eraser className="size-5" aria-hidden="true" />{t("sea.clear")}</Button>
      </div>
      <Button type="button" disabled={busy || left.length > 0} onClick={() => onReady(ships)}><Check className="size-5" aria-hidden="true" />{t("sea.done")}</Button>
    </section>
  );
}

/** Both seas: the enemy's to fire at, and the pupil's own. */
export function SeaBoards({ sea, onMove }: { sea: NonNullable<MatchView["sea"]>; onMove?: (cell: number) => void }) {
  const t = useTranslations("matches");
  const tried = sea.theirs.shots.map((s) => s.cell);
  return (
    <div className="space-y-3">
      {onMove && <p className="text-sm text-muted-foreground">{t("sea.help")}</p>}
      <div className="grid gap-6 md:grid-cols-2">
        {([["enemy", sea.theirs], ["own", sea.mine]] as const).map(([who, side]) => (
          <section key={who} aria-labelledby={`sea-${who}`} className="mx-auto w-full max-w-md space-y-2">
            <h2 id={`sea-${who}`} className="flex justify-between gap-3 font-extrabold">{t(`sea.${who}`)}<span className="text-sm text-muted-foreground">{t("sea.left", { n: FLEET.length - side.sunk.length })}</span></h2>
            <Sea
              label={t(`sea.${who}`)}
              ships={(who === "own" ? sea.fleet : sea.enemy) ?? []}
              side={side}
              enemy={who === "enemy" && !sea.enemy}
              last={sea.last && sea.last.atMe === (who === "own") ? sea.last.cell : undefined}
              onPick={who === "enemy" && onMove ? (cell) => { if (!tried.includes(cell)) onMove(cell); } : undefined}
            />
          </section>
        ))}
      </div>
    </div>
  );
}
