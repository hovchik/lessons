"use client";

import { Play, Settings2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button, buttonClasses } from "@/components/ui/button";
import { LEVELS, type BrainGame, type Level } from "@/lib/brain";
import { HANOI_DEFAULT, HANOI_DISCS, leastMoves } from "@/lib/brain/hanoi";
import { cn } from "@/lib/utils";
import { CodeBoard } from "./code-board";
import { HanoiBoard } from "./hanoi-board";
import type { BoardProps } from "./kit";
import { NimBoard } from "./nim-board";
import { NonogramBoard } from "./nonogram-board";
import { SudokuBoard } from "./sudoku-board";
import { TargetBoard } from "./target-board";

const BOARDS: Record<BrainGame, React.ComponentType<BoardProps>> = {
  sudoku: SudokuBoard,
  code: CodeBoard,
  nonogram: NonogramBoard,
  hanoi: HanoiBoard,
  nim: NimBoard,
  target: TargetBoard,
};

/** The rules and the level picker, then the board. A puzzle is made only after Start, so never on the server. */
export function BrainPlay({ game, level }: { game: BrainGame; level: Level }) {
  const t = useTranslations("brain");
  const [option, setOption] = useState<string>(game === "hanoi" ? String(HANOI_DEFAULT[level]) : level);
  const [round, setRound] = useState(0);
  const board = useRef<HTMLElement>(null);
  const setup = useRef<HTMLButtonElement>(null);
  const played = useRef(false);
  useEffect(() => {
    if (round) {
      played.current = true;
      board.current?.focus();
    } else if (played.current) setup.current?.focus();
  }, [round]);
  const Board = BOARDS[game];
  const options =
    game === "hanoi"
      ? HANOI_DISCS.map((n) => ({ id: String(n), name: t("hanoi.discs", { n }), about: t("hanoi.least", { n: leastMoves(n) }) }))
      : LEVELS.map((l) => ({ id: l, name: t(`levels.${l}`), about: t(`${game}.${l}`) }));
  const how = (
    <ol className="list-decimal space-y-1.5 pl-5 text-sm sm:text-base">
      {(["how1", "how2", "how3"] as const).map((k) => <li key={k}>{t(`${game}.${k}`)}</li>)}
    </ol>
  );

  if (!round) {
    return (
      <section className="clay space-y-6 p-4 sm:p-7" aria-label={t("setup")}>
        <div>
          <h2 className="mb-2 text-lg font-extrabold">{t("how")}</h2>
          {how}
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-extrabold">{t("level")}</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {options.map((o) => (
              <button key={o.id} type="button" aria-pressed={option === o.id} onClick={() => setOption(o.id)} className={cn("clay-sm clay-press min-h-14 px-4 py-2 text-left", option === o.id && "ring-3 ring-primary")}>
                <span className="block font-extrabold">{o.name}</span>
                <span className="block text-sm text-muted-foreground">{o.about}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <button ref={setup} type="button" className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })} onClick={() => setRound(1)}>
          <Play className="size-5" aria-hidden="true" />
          {t("start")}
        </button>
      </section>
    );
  }

  return (
    <section ref={board} tabIndex={-1} aria-label={t(`${game}.name`)} className="space-y-4 outline-none">
      <Board key={round} option={option} onAgain={() => setRound(round + 1)} onChange={() => setRound(0)} />
      <details className="clay-sm px-4 py-2">
        <summary className="min-h-11 cursor-pointer content-center font-extrabold">{t("how")}</summary>
        <div className="pb-3">{how}</div>
      </details>
      <Button type="button" size="sm" variant="ghost" onClick={() => setRound(0)}>
        <Settings2 className="size-4" aria-hidden="true" />
        {t("change")}
      </Button>
    </section>
  );
}
