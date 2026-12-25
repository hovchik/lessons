"use client";

import { ChessKnight, CircleDot, Grid3x3, LockKeyhole, Send, Ship, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { inputClass, send } from "@/components/site/class-actions";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { GAMES, isFun, type Game } from "@/lib/matches";
import { cn } from "@/lib/utils";

type Named = { id: string; name: string };
const ICONS: Record<Game, LucideIcon> = { chess: ChessKnight, sea: Ship, four: CircleDot, five: Grid3x3 };
const ERRORS = ["off", "mate", "open", "limit", "locked"];

/** Invites a classmate to a game. `open`: whether the entertainment games are unlocked today. */
export function MatchForm({ classes, open }: { classes: (Named & { mates: Named[] })[]; open: boolean }) {
  const t = useTranslations("matches");
  const router = useRouter();
  const [who, setWho] = useState("");
  const [game, setGame] = useState<Game>("chess");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        const [classId, toId] = who.split(" ");
        const r = await send("/api/matches", "POST", { classId, toId, game });
        if (r.ok) return router.push(`/matches/${r.data.id as string}`);
        setBusy(false);
        setError(ERRORS.includes(r.data.error as string) ? t(`error.${r.data.error as "off"}`) : t("error.other"));
      }}
    >
      <fieldset>
        <legend className="mb-2 text-sm font-bold">{t("game")}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {GAMES.map((g) => {
            const locked = isFun(g) && !open;
            const Icon = locked ? LockKeyhole : ICONS[g];
            return (
              <label key={g} className={cn("clay-sm flex min-h-16 items-center gap-3 p-3 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-primary", locked ? "opacity-70" : "clay-press cursor-pointer", game === g && "ring-3 ring-primary")}>
                <input type="radio" name="game" value={g} checked={game === g} disabled={locked} onChange={() => setGame(g)} className="sr-only" />
                <span className="grid size-10 shrink-0 place-items-center rounded-[12px] text-white" style={{ background: "var(--s)" }}><Icon className="size-5" aria-hidden="true" /></span>
                <span className="min-w-0">
                  <span className="block font-extrabold">{t(`games.${g}`)}</span>
                  {(locked || !isFun(g)) && <span className="block text-xs text-muted-foreground">{t(locked ? "locked" : "always")}</span>}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="match-who" className="block text-sm font-bold">{t("who")}</label>
          <select id="match-who" required value={who} onChange={(e) => setWho(e.target.value)} className={inputClass}>
            <option value="" disabled>{t("choose")}</option>
            {classes.map((c) => (
              <optgroup key={c.id} label={c.name}>
                {c.mates.map((m) => <option key={m.id} value={`${c.id} ${m.id}`}>{m.name}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
        <Button type="submit" disabled={busy || !who}><Send className="size-5" aria-hidden="true" />{t("invite")}</Button>
      </div>
      {error && <p role="alert" className="text-sm font-bold text-destructive">{error}</p>}
    </form>
  );
}
