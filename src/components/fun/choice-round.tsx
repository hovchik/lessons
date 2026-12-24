"use client";

import { ArrowRight, Volume2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CALM_QUESTIONS, SPRINT_SECONDS } from "@/lib/calc";
import { useHoldRefresh } from "@/lib/live";
import { cn } from "@/lib/utils";
import { GameHud, GameOver, useClock, useSaveRound, type GameMode, type Missed } from "./game-kit";

/** Says an English word aloud with the browser's own voice, when it has one. */
function speak(text: string) {
  try {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch {
    // No voice: the word is still on screen.
  }
}

/** One question: something to look at, and four answers. */
export type Choice = { id: string; big: string; /** Names a picture for a screen reader. */ bigLabel?: string; options: string[]; right: string; /** Shown with the answer. */ note?: string };

type Props = {
  gameId: string;
  mode: GameMode;
  name: string;
  question: string;
  /** The next question, avoiding the ones asked lately. Keep it stable (useCallback). */
  make: (recent: string[]) => Choice;
  /** The answers are English words: offer to say them. */
  english?: boolean;
  signedIn: boolean;
  onBest: (score: number) => void;
  onSettings: () => void;
};

/** A round of a four-answer game (English words, the quick quizzes). Keys 1–4 pick an answer. */
export function ChoiceRound({ gameId, mode, name, question, make: draw, english, signedIn, onBest, onSettings }: Props) {
  const t = useTranslations("games");
  const recent = useRef<string[]>([]);
  const make = useCallback(() => {
    const next = draw(recent.current);
    recent.current = [next.id, ...recent.current].slice(0, 12);
    return next;
  }, [draw]);

  const [round, setRound] = useState(0);
  const [q, setQ] = useState<Choice>(() => make());
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [asked, setAsked] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [missed, setMissed] = useState<Missed[]>([]);
  const [over, setOver] = useState(false);
  const [result, setResult] = useState<{ previousBest: number | null; saved: boolean } | undefined>();
  const save = useSaveRound(signedIn);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useHoldRefresh(!over);
  // On a phone the game sits below the page header: bring it into view when a round starts.
  const top = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!over) top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [over, round]);

  const finish = useCallback(() => setOver(true), []);
  const left = useClock(SPRINT_SECONDS, mode === "sprint" && !over, finish);

  const scoreRef = useRef({ score, asked });
  scoreRef.current = { score, asked };
  useEffect(() => {
    if (!over) return;
    if (timer.current) clearTimeout(timer.current);
    const { score: s, asked: a } = scoreRef.current;
    save(gameId, mode, s, a).then((r) => {
      setResult(r);
      if (r.saved) onBest(s);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [over]);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const advance = useCallback(() => {
    setChosen(null);
    setQ(make());
  }, [make]);

  const answer = useCallback(
    (option: string) => {
      if (chosen || over) return;
      setChosen(option);
      const right = option === q.right;
      const nextAsked = asked + 1;
      setAsked(nextAsked);
      if (right) {
        setScore((s) => s + 1);
        setCombo(combo + 1);
        setBestCombo((b) => Math.max(b, combo + 1));
      } else {
        setCombo(0);
        setMissed((m) => [...m, { prompt: <span className={q.bigLabel && "text-2xl"}>{q.big}</span>, answer: q.right, given: option }]);
      }
      const last = mode === "calm" && nextAsked >= CALM_QUESTIONS;
      if (right || mode === "sprint") timer.current = setTimeout(() => (last ? setOver(true) : advance()), right ? (mode === "sprint" ? 450 : 900) : 1300);
    },
    [chosen, over, q, asked, combo, mode, advance],
  );

  // Keys 1–4 pick an option; Enter moves on after a wrong answer in calm mode.
  useEffect(() => {
    if (over) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea")) return;
      const n = Number(e.key);
      if (n >= 1 && n <= q.options.length) answer(q.options[n - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answer, q, over]);

  const next = () => {
    if (mode === "calm" && asked >= CALM_QUESTIONS) setOver(true);
    else advance();
  };

  const again = () => {
    setRound((r) => r + 1);
    recent.current = [];
    setQ(make());
    setChosen(null);
    setScore(0);
    setAsked(0);
    setCombo(0);
    setBestCombo(0);
    setMissed([]);
    setResult(undefined);
    setOver(false);
  };

  if (over) {
    return (
      <GameOver
        key={round}
        mode={mode}
        score={score}
        total={asked}
        bestCombo={bestCombo}
        previousBest={result ? result.previousBest : undefined}
        saveFailed={!!result && !result.saved}
        missed={missed}
        onAgain={again}
        onSettings={onSettings}
      />
    );
  }

  const wrong = chosen !== null && chosen !== q.right;
  return (
    <section ref={top} className="clay scroll-mt-20 space-y-5 p-4 sm:p-7" aria-label={name}>
      <GameHud mode={mode} left={left} seconds={SPRINT_SECONDS} asked={asked} of={CALM_QUESTIONS} score={score} combo={combo} />
      <div key={q.id + asked} className="fx-next space-y-2 text-center">
        <p id="choice-q" className="text-sm font-bold text-muted-foreground">{question}</p>
        {q.bigLabel ? (
          <p className="text-7xl leading-none sm:text-8xl" role="img" aria-label={q.bigLabel}>{q.big}</p>
        ) : (
          <p lang={english ? "en" : undefined} className="text-balance break-words text-4xl font-black sm:text-5xl">{q.big}</p>
        )}
        <p role="status" aria-live="assertive" className="flex min-h-9 items-center justify-center gap-2 text-lg font-extrabold">
          {chosen && (
            <>
              <span className={wrong ? "text-destructive" : "text-success"}>
                {q.right}
                {q.note && <span className="font-semibold text-muted-foreground"> · {q.note}</span>}
              </span>
              {english && (
                <button type="button" onClick={() => speak(q.right)} className="grid size-9 place-items-center rounded-full text-primary hover:bg-muted" aria-label={t("words.listen")}>
                  <Volume2 className="size-5" aria-hidden="true" />
                </button>
              )}
            </>
          )}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3" role="group" aria-labelledby="choice-q">
        {q.options.map((o, i) => {
          const isRight = chosen !== null && o === q.right;
          const isWrong = chosen === o && o !== q.right;
          return (
            <button
              key={o}
              type="button"
              onClick={() => answer(o)}
              disabled={chosen !== null}
              lang={english ? "en" : undefined}
              className={cn(
                "clay-sm clay-press relative flex min-h-16 items-center justify-center px-3 text-lg font-extrabold sm:text-xl",
                isRight && "fx-right bg-emerald-50 text-success ring-3 ring-success",
                isWrong && "fx-wrong bg-red-50 text-destructive ring-3 ring-destructive",
                chosen !== null && !isRight && !isWrong && "opacity-50",
              )}
            >
              <span className="absolute left-2 top-1.5 hidden text-xs font-bold text-muted-foreground sm:block" aria-hidden="true">{i + 1}</span>
              {o}
            </button>
          );
        })}
      </div>
      {wrong && mode === "calm" && (
        <Button size="lg" className="w-full" onClick={next} autoFocus>
          {t("next")}
          <ArrowRight className="size-5" aria-hidden="true" />
        </Button>
      )}
    </section>
  );
}
