"use client";

import { Play, RotateCcw, Settings2, Trophy } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button, buttonClasses } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { PACK_SPEECH, PACKS } from "@/content/games/packs";
import { WORDS } from "@/content/games/words";
import { useHoldRefresh } from "@/lib/live";
import { dealPairs, PAIR_DECKS, type PairCard, type PairDeck } from "@/lib/packs";
import { cn, pick } from "@/lib/utils";
import { hasLongWord } from "@/lib/words";

const SIZES = [6, 10] as const;
const ICONS: Record<PairDeck, string> = { words: "🐱", capitals: "🌍", elements: "⚗️", opposites: "↔️", "opposites-hy": "↔️", "opposites-ru": "↔️" };
const bestKey = (deck: PairDeck, size: number) => `lessons:pairs:${deck}:${size}`;

/** Memory: turn two cards over and find what belongs together. The fewest tries is kept in this browser. */
export function PairsGame() {
  const t = useTranslations("games");
  const locale = useLocale();
  const [deck, setDeck] = useState<PairDeck>("words");
  const [size, setSize] = useState<(typeof SIZES)[number]>(6);
  const [cards, setCards] = useState<PairCard[] | null>(null);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [tries, setTries] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lang = (deck === "words" ? "en-GB" : PACK_SPEECH[deck])?.slice(0, 2);
  const over = cards !== null && found.length === size;
  useHoldRefresh(cards !== null && !over);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const again = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (over) again.current?.focus(); }, [over]);

  const start = () => {
    if (timer.current) clearTimeout(timer.current);
    const faces = deck === "words" ? WORDS.map((w) => [w.emoji, w.en] as [string, string]) : PACKS[deck].map((x) => [pick(x.q, locale), pick(x.a, locale)] as [string, string]);
    setCards(dealPairs(faces, size));
    setOpen([]);
    setFound([]);
    setTries(0);
    try {
      setBest(Number(localStorage.getItem(bestKey(deck, size))) || null);
    } catch {
      setBest(null);
    }
  };

  const turn = (i: number) => {
    // A third card closes the two that did not match, without waiting.
    const before = open.length === 2 ? [] : open;
    if (!cards || before.includes(i) || found.includes(cards[i].pair)) return;
    if (timer.current) clearTimeout(timer.current);
    const now = [...before, i];
    setOpen(now);
    if (now.length < 2) return;
    const n = tries + 1;
    setTries(n);
    if (cards[now[0]].pair !== cards[now[1]].pair) {
      timer.current = setTimeout(() => setOpen([]), 1500);
      return;
    }
    setFound([...found, cards[i].pair]);
    if (found.length + 1 === size && (best === null || n < best)) {
      try {
        localStorage.setItem(bestKey(deck, size), String(n));
      } catch {
        // Private mode: the best just isn't remembered.
      }
    }
  };

  if (!cards) {
    return (
      <section className="clay space-y-6 p-4 sm:p-7" aria-label={t("setup")}>
        <fieldset>
          <legend className="mb-2 text-sm font-extrabold">{t("pairs.deck")}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {PAIR_DECKS.map((d) => (
              <button key={d} type="button" aria-pressed={deck === d} onClick={() => setDeck(d)} className={cn("clay-sm clay-press flex min-h-16 items-center gap-3 p-3 text-left font-extrabold", deck === d && "ring-3 ring-primary")}>
                <span className="text-3xl" aria-hidden="true">{ICONS[d]}</span>{t(d === "words" ? "words.name" : `packs.${d}.name`)}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-extrabold">{t("pairs.size")}</legend>
          <div className="flex flex-wrap gap-3">
            {SIZES.map((n) => (
              <button key={n} type="button" aria-pressed={size === n} onClick={() => setSize(n)} className={cn("clay-sm clay-press min-h-12 px-5 font-extrabold", size === n && "ring-3 ring-primary")}>{t("pairs.count", { n })}</button>
            ))}
          </div>
        </fieldset>
        <Button size="lg" className="w-full sm:w-auto" onClick={start}><Play className="size-5" aria-hidden="true" />{t("start")}</Button>
      </section>
    );
  }

  const record = over && (best === null || tries < best);
  return (
    <section className="space-y-4" aria-label={t("pairs.name")}>
      <div className="clay-sm flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm font-extrabold tabular-nums">
        <span aria-live="polite">{t("pairs.found", { n: found.length, total: size })}</span>
        <span>{t("pairs.tries", { n: tries })}</span>
        {best !== null && <span className="inline-flex items-center gap-1 text-amber-700"><Trophy className="size-4" aria-hidden="true" />{t("pairs.best", { n: best })}</span>}
      </div>
      {over && (
        <div role="status" className="clay fx-rise relative space-y-4 p-5 text-center sm:p-7">
          {record && <Confetti />}
          <p className="text-2xl font-black">{t("pairs.over", { n: tries })}</p>
          {record && <p className="font-extrabold text-amber-700">{t("pairs.record")}</p>}
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <button ref={again} type="button" className={buttonClasses({ size: "lg" })} onClick={start}><RotateCcw className="size-5" aria-hidden="true" />{t("again")}</button>
            <Button size="lg" variant="secondary" onClick={() => setCards(null)}><Settings2 className="size-5" aria-hidden="true" />{t("change")}</Button>
          </div>
        </div>
      )}
      <ul className={cn("grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3", size === 10 && "sm:grid-cols-5")}>
        {cards.map((c, i) => {
          const matched = found.includes(c.pair);
          const up = matched || open.includes(i);
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => turn(i)}
                aria-disabled={up}
                aria-label={`${t("pairs.card", { n: i + 1 })}${up ? `: ${c.face}` : ""}`}
                className={cn("grid aspect-[4/3] w-full place-items-center rounded-[var(--radius)] border-2 p-1 text-center font-black leading-tight shadow-clay-sm transition-colors", up ? (matched ? "border-success bg-success/10" : "border-primary bg-card") : "border-transparent bg-primary text-primary-foreground hover:brightness-110")}
              >
                <span lang={up ? lang : undefined} className={cn("max-w-full break-words", up && !/[\p{L}]/u.test(c.face) ? "text-4xl" : ["hyphens-auto", up && hasLongWord(c.face) ? "text-[11px] sm:text-sm" : "text-sm sm:text-lg"])}>{up ? c.face : "?"}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <span className="sr-only" aria-live="polite" lang={lang}>{open.map((i) => cards[i].face).join(", ")}</span>
    </section>
  );
}
