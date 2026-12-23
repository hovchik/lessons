"use client";

import { Pause, Square, Volume2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { sayMath, sentences } from "@/lib/speech";
import { cn } from "@/lib/utils";

const BLOCKS = "h2, h3, h4, p, li";
/** A formula on a line of its own (one inside a list item is read with the item). */
const FORMULAS = ".prose-lesson > .katex-display, .prose-lesson > blockquote > .katex-display";

/** What to read, block by block: the lesson's own text, without drawings, simulations, tables and code. */
function script(body: HTMLElement, formula: string): { el: HTMLElement; text: string }[] {
  return [...body.querySelectorAll<HTMLElement>(`${BLOCKS}, ${FORMULAS}`)].flatMap((el) => {
    const top = el.closest(".prose-lesson > *");
    if (!top?.matches("h2, h3, h4, p, ul, ol, blockquote, .katex-display") || el.closest("figure")) return [];
    const copy = el.cloneNode(true) as HTMLElement;
    // Paragraphs and lists inside this one are read as blocks of their own.
    copy.querySelectorAll(`${BLOCKS}, figure, table, pre, svg, button`).forEach((x) => x.remove());
    copy.querySelectorAll(".katex").forEach((x) => x.replaceWith(` ${sayMath(x.querySelector("annotation")?.textContent ?? "\\", formula)} `));
    return sentences(copy.textContent ?? "").map((text) => ({ el, text }));
  });
}

/** Reads the lesson aloud with a voice the device already has; without one for this language there is no button. */
export function ReadAloud({ bodyId, lang }: { bodyId: string; lang: string }) {
  const t = useTranslations("aloud");
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const lines = useRef<{ el: HTMLElement; text: string }[]>([]);
  const at = useRef(0);
  const run = useRef(0); // a cancelled sentence still reports its end; an old run is ignored

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const find = () => {
      // Only voices on the device itself: the others send the text to a company's server.
      setVoice(speechSynthesis.getVoices().find((v) => v.localService && v.lang.toLowerCase().split(/[-_]/)[0] === lang) ?? null);
    };
    find();
    speechSynthesis.addEventListener("voiceschanged", find);
    return () => speechSynthesis.removeEventListener("voiceschanged", find);
  }, [lang]);

  const quiet = useCallback(() => {
    run.current++;
    window.speechSynthesis?.cancel();
    lines.current.forEach((l) => l.el.classList.remove("being-read"));
  }, []);
  useEffect(() => quiet, [quiet]);

  // The pupil closes the book to write from memory (recall-prompt.tsx): stop at once, not after the sentence.
  useEffect(() => {
    const body = document.getElementById(bodyId);
    if (state === "idle" || !body) return;
    const watch = new MutationObserver(() => {
      if (!body.hasAttribute("inert")) return;
      quiet();
      setState("idle");
    });
    watch.observe(body, { attributes: true, attributeFilter: ["inert"] });
    return () => watch.disconnect();
  }, [state, bodyId, quiet]);

  const stop = () => {
    quiet();
    at.current = 0;
    setState("idle");
  };
  const speak = () => {
    const mine = run.current;
    const body = document.getElementById(bodyId);
    if (!body || body.hasAttribute("inert")) return stop();
    // A refresh of the page draws lists anew; the text is the same, so the place in it still holds.
    if (lines.current[at.current]?.el.isConnected === false) lines.current = script(body, t("formula"));
    const line = lines.current[at.current];
    if (!line) return stop();
    lines.current.forEach((l) => l.el.classList.toggle("being-read", l.el === line.el));
    line.el.scrollIntoView({ block: "nearest" });
    const u = new SpeechSynthesisUtterance(line.text);
    u.voice = voice;
    u.lang = voice!.lang;
    u.onend = () => {
      if (mine !== run.current) return;
      at.current++;
      speak();
    };
    u.onerror = () => mine === run.current && stop();
    speechSynthesis.speak(u);
  };
  const play = () => {
    const body = document.getElementById(bodyId);
    if (!body || !voice) return;
    quiet();
    if (state === "idle") {
      lines.current = script(body, t("formula"));
      at.current = 0;
    }
    setState("playing");
    speak();
  };
  // Pausing stops the voice and remembers the sentence: speechSynthesis.pause() does not work on Android.
  const pause = () => {
    quiet();
    setState("paused");
  };

  if (!voice) return null;
  return (
    <div role="group" aria-label={t("read")} className={cn("flex w-fit flex-wrap items-center gap-2", state !== "idle" && "clay-sm sticky top-20 z-20 p-1.5")}>
      {state === "playing" ? (
        <Button size="sm" variant="secondary" onClick={pause}><Pause className="size-4" aria-hidden="true" />{t("pause")}</Button>
      ) : (
        <Button size="sm" variant="secondary" onClick={play}><Volume2 className="size-4" aria-hidden="true" />{t(state === "paused" ? "resume" : "read")}</Button>
      )}
      {state !== "idle" && <Button size="sm" variant="ghost" onClick={stop}><Square className="size-4" aria-hidden="true" />{t("stop")}</Button>}
    </div>
  );
}
