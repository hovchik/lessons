"use client";

import { Check, Flag, Handshake, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { inCheck } from "@/components/sim/chess-core";
import { ConfirmButton, send } from "@/components/site/class-actions";
import { Button, buttonClasses } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { Link, useRouter } from "@/i18n/navigation";
import { replay } from "@/lib/matches/chess";
import { LINES, lineBoard } from "@/lib/matches/lines";
import { shipCells } from "@/lib/matches/sea";
import type { MatchAction, MatchView } from "@/server/matches";
import { ChessGame } from "./chess-game";
import { LearnFirst } from "./learn-first";
import { LineBoard, Stone } from "./line-board";
import { SeaBoards, seaName, SeaPlace } from "./sea-board";

/** How soon the other's move shows on an open page. shortcut: polling, move to server push when thousands play at once. */
const POLL_MS = 3_000;

/** One match: whose turn it is, the board, and what the pupil can do. Follows the other's moves while the page is visible. */
export function MatchPlay({ initial }: { initial: MatchView }) {
  const t = useTranslations("matches");
  const router = useRouter();
  const [view, setView] = useState(initial);
  const [gone, setGone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<"locked" | "refused" | "other" | null>(null);
  const { game, other, status, seat, sea, result } = view;
  const url = `/api/matches/${view.id}`;
  const over = gone || status === "done";
  // A slow poll must not undo a move that was saved after it was asked.
  const update = (next: MatchView) => setView((v) => (next.version >= v.version ? next : v));
  // "That move didn't count" is out of date once the board has changed.
  const [seen, setSeen] = useState(view.version);
  if (seen !== view.version) {
    setSeen(view.version);
    setError(null);
  }

  useEffect(() => {
    if (over) return;
    let stopped = false, asking = false;
    const load = async () => {
      if (asking || document.visibilityState === "hidden") return;
      asking = true;
      try {
        const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
        if (stopped) return;
        if (res.status === 404) setGone(true);
        else if (res.ok) {
          const next = ((await res.json()) as { view: MatchView }).view;
          if (!stopped) update(next);
        }
      } catch {
        // Offline: the next one catches up.
      } finally {
        asking = false;
      }
    };
    const id = setInterval(load, POLL_MS);
    document.addEventListener("visibilitychange", load);
    return () => {
      stopped = true;
      clearInterval(id);
      document.removeEventListener("visibilitychange", load);
    };
  }, [url, over]);

  const act = async (action: MatchAction) => {
    if (busy) return;
    setBusy(true);
    setError(null);
    const r = await send(url, "POST", action);
    setBusy(false);
    if (r.ok) update(r.data.view as MatchView);
    else if (r.status === 404) setGone(true);
    else setError(r.data.error === "locked" || r.data.error === "refused" ? r.data.error : "other");
  };

  const all = <Link href="/matches" className={buttonClasses({ variant: "secondary" })}>{t("all")}</Link>;
  if (gone) {
    return (
      <section role="status" className="clay space-y-4 p-6 text-center">
        <h2 className="text-xl font-black">{t("status.gone")}</h2>
        <p className="text-muted-foreground">{t("goneText")}</p>
        {all}
      </section>
    );
  }

  const locked = view.pass !== null && !view.pass.open;
  const placing = status === "playing" && sea && !sea.fleet;
  const onMove = status === "playing" && view.myTurn && !placing && !locked && !busy ? (move: string | number) => act({ do: "move", move }) : undefined;
  const headline = result
    ? t(result.result)
    : status === "invited"
      ? t(view.iStarted ? "status.invitedMine" : "status.invitedTheirs", { name: other })
      : placing
        ? t("status.place")
        : sea && !sea.ready
          ? t("status.placing", { name: other })
          : t(view.myTurn ? "status.mine" : "status.theirs", { name: other });
  const reason = !result || result.reason === "win" ? null : result.reason === "resign" ? t(result.result === "won" ? "reason.resignWon" : "reason.resignLost", { name: other }) : t(`reason.${result.reason}`);
  const last = () => {
    if (sea?.last) {
      const side = sea.last.atMe ? sea.mine : sea.theirs, cell = sea.last.cell;
      const what = side.sunk.some((s) => shipCells(s).includes(cell)) ? "sunk" : side.shots.some((s) => s.cell === cell && s.hit) ? "hit" : "miss";
      return t(sea.last.atMe ? "sea.lastAtMe" : "sea.lastMine", { name: other, cell: seaName(cell), what: t(`sea.${what}`) });
    }
    if (game === "sea" || !view.moves.length) return null;
    if (game !== "chess") {
      const { cols } = LINES[game], cell = lineBoard(game, view.moves as number[]).last;
      const what = (view.moves.length - 1) % 2 === seat ? t("cell.mine") : other;
      return t("last", { move: t("cell.grid", { c: (cell % cols) + 1, r: Math.floor(cell / cols) + 1, what }) });
    }
    const moves = view.moves as string[], m = moves[moves.length - 1], p = replay(moves);
    return `${t("last", { move: `${m.slice(0, 2)}–${m.slice(2, 4)}` })}${!result && inCheck(p.board, p.turn) ? `. ${t("check")}` : ""}`;
  };
  const lastText = last();

  return (
    <div className="space-y-5">
      <div className="clay relative space-y-1 p-4 text-center sm:p-5">
        {result?.result === "won" && <Confetti />}
        <div role="status" aria-live="polite" className="space-y-1">
          <p className="text-xl font-black sm:text-2xl">{headline}</p>
          {reason && <p className="font-bold">{reason}</p>}
          {lastText && <p className="text-sm text-muted-foreground">{lastText}</p>}
          {view.draw && <p className="text-sm font-bold">{t(view.draw === "mine" ? "drawMine" : "drawTheirs", { name: other })}</p>}
        </div>
        {status !== "invited" && game === "chess" && <p className="text-sm text-muted-foreground">{t(seat === 0 ? "playWhite" : "playBlack")}</p>}
        {status !== "invited" && (game === "four" || game === "five") && (
          <p className="flex items-center justify-center gap-4 text-sm font-bold">
            <span className="flex items-center gap-1.5"><Stone seat={seat} className="w-5 text-xs" />{t("you")}</span>
            <span className="flex items-center gap-1.5"><Stone seat={seat === 0 ? 1 : 0} className="w-5 text-xs" />{other}</span>
          </p>
        )}
      </div>
      {error && <p role="alert" className="text-center text-sm font-bold text-destructive">{t(`error.${error}`)}</p>}
      {locked && (view.myTurn || status === "invited") && <LearnFirst pass={view.pass!} />}

      {status === "invited" ? (
        !view.iStarted && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button disabled={busy || locked} onClick={() => act({ do: "accept" })}><Check className="size-5" aria-hidden="true" />{t("accept")}</Button>
            <ConfirmButton icon={X} label={t("decline")} confirm={t("declineSure")} onConfirm={async () => { if ((await send(url, "DELETE")).ok) router.push("/matches"); else setError("other"); }} />
          </div>
        )
      ) : placing ? (
        !locked && <SeaPlace busy={busy} onReady={(ships) => act({ do: "fleet", ships })} />
      ) : sea ? (
        <SeaBoards sea={sea} onMove={onMove} />
      ) : game === "chess" ? (
        <ChessGame moves={view.moves as string[]} seat={seat} other={other} over={over} onMove={onMove} />
      ) : game !== "sea" ? (
        <LineBoard game={game} moves={view.moves as number[]} seat={seat} other={other} onMove={onMove} />
      ) : null}

      <div className="flex flex-wrap items-center justify-center gap-3">
        {status === "playing" && game === "chess" && view.draw !== "mine" && (
          <Button size="sm" variant="secondary" disabled={busy} onClick={() => act({ do: "draw" })}><Handshake className="size-5" aria-hidden="true" />{t(view.draw ? "acceptDraw" : "offerDraw")}</Button>
        )}
        {status === "playing" && <ConfirmButton icon={Flag} label={t("resign")} confirm={t("resignSure")} onConfirm={() => act({ do: "resign" })} />}
        {status !== "playing" && all}
      </div>
    </div>
  );
}
