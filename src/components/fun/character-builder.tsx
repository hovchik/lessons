"use client";

import { Check, Lock, Shuffle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CHARACTER, SLOTS, type Look, type Part } from "@/content/character";
import { useRouter } from "@/i18n/navigation";
import { cn, pick } from "@/lib/utils";
import { Character } from "./character";

/** Picks the parts of the character. Locked ones show the points they need; points are never spent. */
export function CharacterBuilder({ initial, points }: { initial: Look; points: number }) {
  const t = useTranslations("character");
  const locale = useLocale();
  const router = useRouter();
  const [look, setLook] = useState(initial);
  const [status, setStatus] = useState<"busy" | "saved" | "error" | null>(null);
  const open = (slot: keyof Look, p: Part) => (p.points ?? 0) <= points || initial[slot] === p.id;
  const change = (l: Look) => {
    setLook(l);
    setStatus(null);
  };
  const next = Math.min(...Object.values(CHARACTER).flatMap((ps) => ps.map((p) => p.points ?? 0)).filter((n) => n > points));
  const save = async () => {
    setStatus("busy");
    try {
      const res = await fetch("/api/character", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(look) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("saved");
      router.refresh();
    } catch {
      setStatus("error");
    }
  };
  return (
    <div className="grid gap-5 md:grid-cols-[17rem_1fr] md:items-start">
      <section aria-label={t("yours")} className="clay z-10 space-y-3 p-4 sm:p-5 md:sticky md:top-24">
        <Character look={look} label={t("drawing")} className="mx-auto w-44 rounded-[20px] shadow-clay-sm md:w-full" />
        <p className="text-center font-extrabold tabular-nums">{t("points", { n: points })}</p>
        <p className="text-center text-sm text-muted-foreground">{Number.isFinite(next) ? t("next", { n: next - points }) : t("allOpen")}</p>
        <div className="flex justify-center gap-2">
          <Button onClick={save} disabled={status === "busy"}><Check className="size-5" aria-hidden="true" />{t("save")}</Button>
          <Button
            variant="secondary"
            disabled={status === "busy"}
            aria-label={t("shuffle")}
            title={t("shuffle")}
            onClick={() => change(Object.fromEntries(SLOTS.map((s) => { const can = CHARACTER[s].filter((p) => open(s, p)); return [s, can[Math.floor(Math.random() * can.length)].id]; })) as Look)}
          >
            <Shuffle className="size-5" aria-hidden="true" />
          </Button>
        </div>
        <p role="status" className={cn("min-h-5 text-center text-sm font-bold", status === "error" ? "text-destructive" : "text-success")}>{status === "saved" ? t("saved") : status === "error" ? t("error") : ""}</p>
      </section>
      <div className="space-y-4">
        {SLOTS.map((slot) => (
          <fieldset key={slot} disabled={status === "busy"} className="clay p-4 sm:p-5">
            <legend className="float-left mb-3 w-full text-lg font-extrabold">{t(`slot.${slot}`)}</legend>
            <div className="clear-both flex flex-wrap gap-2">
              {CHARACTER[slot].map((p) => {
                const can = open(slot, p);
                return (
                  <label
                    key={p.id}
                    className={cn(
                      "clay-sm flex min-h-11 items-center gap-2 px-3 text-sm font-bold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                      can ? "clay-press cursor-pointer" : "cursor-not-allowed bg-muted text-muted-foreground shadow-none",
                      look[slot] === p.id && "ring-3 ring-primary",
                    )}
                  >
                    <input type="radio" name={slot} value={p.id} checked={look[slot] === p.id} disabled={!can} onChange={() => change({ ...look, [slot]: p.id })} className="sr-only" />
                    {p.value?.startsWith("#") ? <span className="size-6 rounded-full border border-black/15" style={{ background: p.value }} aria-hidden="true" /> : p.value && <span aria-hidden="true">{p.value}</span>}
                    {pick(p.name, locale)}
                    {!can && <span className="inline-flex items-center gap-1 text-xs tabular-nums"><Lock className="size-3.5" aria-hidden="true" />{t("needs", { n: p.points! })}</span>}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
