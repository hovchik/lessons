"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Level } from "@/lib/brain";
import { computerMove, makeNim, powersOf, takeStones, winningMove, type NimMove } from "@/lib/brain/nim";
import { useHoldRefresh } from "@/lib/live";
import { cn } from "@/lib/utils";
import { Done, Hud, readBest, writeBest, type BoardProps } from "./kit";

export function NimBoard({ option, onAgain, onChange }: BoardProps) {
  const t = useTranslations("brain");
  const level = option as Level;
  const [start] = useState(() => makeNim(level));
  const [piles, setPiles] = useState(start);
  const [chosen, setChosen] = useState<NimMove | null>(null);
  const [thinking, setThinking] = useState(false);
  const [won, setWon] = useState<boolean | null>(null);
  const [said, setSaid] = useState("");
  // Here the record is the number of games won, not a lowest score.
  const [wins, setWins] = useState(() => readBest("nim", option) ?? 0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useHoldRefresh(won === null);

  const play = () => {
    if (!chosen || thinking) return;
    const next = takeStones(piles, chosen);
    setPiles(next);
    setChosen(null);
    if (!next.some(Boolean)) {
      setWon(true);
      setWins(wins + 1);
      writeBest("nim", option, wins + 1);
      return;
    }
    setThinking(true);
    setSaid(t("nim.thinking"));
    timer.current = setTimeout(() => {
      const move = computerMove(next, level);
      const after = takeStones(next, move);
      setPiles(after);
      setThinking(false);
      setSaid(t("nim.took", { n: move.take, pile: move.pile + 1 }));
      if (!after.some(Boolean)) setWon(false);
    }, 900);
  };
  const first = winningMove(start)!;
  const split = (pile: number) => [pile, ...(powersOf(pile).length > 1 ? [powersOf(pile).join(" + ")] : [])].join(" = ");

  return (
    <>
      <Hud best={null}>
        <span>{t("nim.wins", { n: wins })}</span>
      </Hud>
      {won !== null && (
        <Done title={t(won ? "nim.won" : "nim.lost")} won={won} record={false} onAgain={onAgain} onChange={onChange}>
          <div className="mx-auto max-w-md space-y-2 rounded-[var(--radius)] bg-muted/60 p-4 text-left text-sm">
            <p className="font-extrabold">{t("nim.secret")}</p>
            <p>{t(level === "easy" ? "nim.ideaTwo" : "nim.idea")}</p>
            {level !== "easy" && (
              <ul className="font-bold tabular-nums">
                {start.map((p, i) => <li key={i}>{t("nim.pile", { n: i + 1 })}: {split(p)}</li>)}
              </ul>
            )}
            <p>{t("nim.first", { n: first.take, pile: first.pile + 1, piles: takeStones(start, first).join(", ") })}</p>
          </div>
        </Done>
      )}
      {won === null && (
        <div className="clay space-y-3 p-4 sm:p-6">
          <p aria-live="polite" className="min-h-6 text-sm font-bold">{said || t("nim.yourTurn")}</p>
          {piles.map((count, pile) => (
            <div key={pile} role="group" aria-label={`${t("nim.pile", { n: pile + 1 })}: ${count}`} className="rounded-[var(--radius)] bg-muted/60 p-2">
              <p className="px-1 text-xs font-extrabold text-muted-foreground" aria-hidden="true">{t("nim.pile", { n: pile + 1 })}: {count}</p>
              <div className="grid min-h-11 grid-cols-7 gap-1">
                {Array.from({ length: count }, (_, i) => {
                  const take = count - i;
                  const on = chosen?.pile === pile && take <= chosen.take;
                  return (
                    <button
                      key={i}
                      type="button"
                      aria-label={t("nim.take", { n: take })}
                      aria-pressed={chosen?.pile === pile && chosen.take === take}
                      aria-disabled={thinking}
                      onClick={() => !thinking && setChosen({ pile, take })}
                      className="grid h-11 touch-manipulation place-items-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-primary"
                    >
                      <span className={cn("grid size-8 place-items-center rounded-full border-2 text-base font-black sm:size-9", on ? "border-dashed border-destructive bg-card text-destructive" : "border-stone-600 bg-stone-400")} aria-hidden="true">
                        {on ? "×" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <Button type="button" size="lg" className="w-full" aria-disabled={!chosen || thinking} onClick={play}>
            {thinking ? t("nim.thinking") : chosen ? t("nim.take", { n: chosen.take }) : t("nim.choose")}
          </Button>
        </div>
      )}
    </>
  );
}
