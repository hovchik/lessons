"use client";

import { Play } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { PACK_SPEECH, type PackId } from "@/content/games/packs";
import { nextPackRound, packGameId } from "@/lib/packs";
import { pick } from "@/lib/utils";
import { ChoiceRound } from "./choice-round";
import { ModePicker, readGuestBest, type GameMode } from "./game-kit";

type Bests = Partial<Record<GameMode, number>>;

/** A quick quiz (src/content/games/packs): pick how to play, then four answers to each question. */
export function PackGame({ pack, bests: serverBests, signedIn }: { pack: PackId; bests: Bests; signedIn: boolean }) {
  const t = useTranslations("games");
  const locale = useLocale();
  const [mode, setMode] = useState<GameMode>("sprint");
  const [playing, setPlaying] = useState(false);
  const [bests, setBests] = useState(serverBests);
  const gameId = packGameId(pack);
  const speech = PACK_SPEECH[pack];
  const make = useCallback(
    (recent: string[]) => {
      const { item, options } = nextPackRound(pack, recent);
      return { id: item.q.en, big: pick(item.q, locale), options: options.map((o) => pick(o.a, locale)), right: pick(item.a, locale), note: item.note && !speech?.startsWith(locale) ? pick(item.note, locale) : undefined };
    },
    [pack, locale, speech],
  );
  useEffect(() => {
    if (!signedIn) setBests({ sprint: readGuestBest(gameId, "sprint"), calm: readGuestBest(gameId, "calm") });
  }, [signedIn, gameId]);

  if (playing) {
    return (
      <ChoiceRound
        gameId={gameId}
        mode={mode}
        name={t(`packs.${pack}.name`)}
        question={t(`packs.${pack}.prompt`)}
        make={make}
        speech={speech}
        signedIn={signedIn}
        onBest={(score) => setBests((b) => ({ ...b, [mode]: Math.max(score, b[mode] ?? 0) }))}
        onSettings={() => setPlaying(false)}
      />
    );
  }
  return (
    <section className="clay space-y-6 p-4 sm:p-7" aria-label={t("setup")}>
      <ModePicker mode={mode} onChange={setMode} bests={bests} />
      <Button size="lg" className="w-full sm:w-auto" onClick={() => setPlaying(true)}><Play className="size-5" aria-hidden="true" />{t("start")}</Button>
    </section>
  );
}
