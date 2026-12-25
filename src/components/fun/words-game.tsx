"use client";

import { Play } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { WORD_LEVELS, nextWordRound, wordsGameId, type WordLevel } from "@/lib/words";
import { cn } from "@/lib/utils";
import { ChoiceRound } from "./choice-round";
import { ModePicker, readGuestBest, type GameMode } from "./game-kit";

type Settings = { level: WordLevel; mode: GameMode };

/**
 * English words: a picture, a button to hear its word and four words to choose
 * from, then the word in the pupil's own language. Keys 1–4 pick an option.
 */
export function WordsGame({ initial, bests: serverBests, signedIn }: { initial: Settings; bests: Record<string, number>; signedIn: boolean }) {
  const t = useTranslations("games");
  const [settings, setSettings] = useState<Settings>(initial);
  const [phase, setPhase] = useState<"setup" | "play">("setup");
  const [bests, setBests] = useState(serverBests);
  const locale = useLocale();
  const { level } = settings;
  const gameId = wordsGameId(level);
  const make = useCallback(
    (recent: string[]) => {
      const { word, options } = nextWordRound(level, recent);
      return { id: word.en, big: word.emoji, bigLabel: t("words.picture"), options, right: word.en, note: locale === "en" ? undefined : locale === "hy" ? word.hy : word.ru };
    },
    [level, locale, t],
  );

  useEffect(() => {
    if (signedIn) return;
    const found: Record<string, number> = {};
    for (const l of WORD_LEVELS) {
      for (const m of ["sprint", "calm"] as const) {
        const b = readGuestBest(wordsGameId(l), m);
        if (b !== undefined) found[`${wordsGameId(l)}:${m}`] = b;
      }
    }
    setBests(found);
  }, [signedIn]);

  if (phase === "play") {
    return (
      <ChoiceRound
        key={`${gameId}:${settings.mode}`}
        gameId={gameId}
        mode={settings.mode}
        name={t("words.name")}
        question={t("words.prompt")}
        make={make}
        speech="en-GB"
        signedIn={signedIn}
        onBest={(score) => setBests((b) => ({ ...b, [`${gameId}:${settings.mode}`]: Math.max(score, b[`${gameId}:${settings.mode}`] ?? 0) }))}
        onSettings={() => setPhase("setup")}
      />
    );
  }

  return (
    <section className="clay space-y-6 p-4 sm:p-7" aria-label={t("setup")}>
      <fieldset>
        <legend className="mb-2 text-sm font-extrabold">{t("words.level")}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {WORD_LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={settings.level === l}
              onClick={() => setSettings((s) => ({ ...s, level: l }))}
              className={cn("clay-sm clay-press flex min-h-16 items-center gap-3 p-3 text-left", settings.level === l && "ring-3 ring-primary")}
            >
              <span className="text-3xl" aria-hidden="true">{l === 1 ? "🐱" : "🦒"}</span>
              <span>
                <span className="block font-extrabold">{t(`words.levels.${l}.name`)}</span>
                <span className="block text-xs text-muted-foreground">{t(`words.levels.${l}.about`)}</span>
              </span>
            </button>
          ))}
        </div>
      </fieldset>
      <ModePicker mode={settings.mode} onChange={(mode) => setSettings((s) => ({ ...s, mode }))} bests={{ sprint: bests[`${gameId}:sprint`], calm: bests[`${gameId}:calm`] }} />
      <Button
        size="lg"
        className="w-full sm:w-auto"
        onClick={() => {
          window.history.replaceState(null, "", `${window.location.pathname}?level=${settings.level}&mode=${settings.mode}`);
          setPhase("play");
        }}
      >
        <Play className="size-5" aria-hidden="true" />
        {t("start")}
      </Button>
    </section>
  );
}
