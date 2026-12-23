"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState, type MouseEvent } from "react";
import { OUTLINE, SEVAN } from "@/content/places";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type MapPlace = { id: string; emoji: string; at: [number, number]; name: string; text: string; lessons: { href: string; title: string; course: string; done: boolean }[] };

const S = 200;
const W = 520, H = 510;
/** Longitude and latitude to the drawing; a degree of longitude is shorter this far north. */
const xy = ([lon, lat]: [number, number]) => [(lon - 43.32) * 0.765 * S + 8, (41.32 - lat) * S] as const;
const pathOf = (points: [number, number][]) => `M${points.map((p) => xy(p).map((n) => n.toFixed(1)).join(" ")).join("L")}Z`;
const visited = (p: MapPlace) => p.lessons.some((l) => l.done);

/** The map and the list say the same: the list is for keyboards, screen readers and small fingers. */
export function ArmeniaMap({ places, signedIn }: { places: MapPlace[]; signedIn: boolean }) {
  const t = useTranslations("armenia");
  const [id, setId] = useState(places[0].id);
  const card = useRef<HTMLElement>(null);
  const place = places.find((p) => p.id === id)!;
  const choose = (next: string) => {
    setId(next);
    card.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  // A tap picks the nearest place, so close ones can be hit on a phone too.
  const tap = (e: MouseEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * W, y = ((e.clientY - box.top) / box.height) * H;
    const near = places.map((p) => ({ id: p.id, d: Math.hypot(xy(p.at)[0] - x, xy(p.at)[1] - y) })).sort((a, b) => a.d - b.d)[0];
    if (near.d < 45) choose(near.id);
  };
  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:items-start">
      <section aria-label={t("title")} className="clay p-3 sm:p-5">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full cursor-pointer" onClick={tap} aria-hidden="true">
          <path d={pathOf(OUTLINE)} fill="#e7d9b4" stroke="#b08d4f" strokeWidth="4" strokeLinejoin="round" />
          <path d={pathOf(SEVAN)} fill="#4aa3dd" stroke="#2c7fb8" strokeWidth="2" strokeLinejoin="round" />
          {[...places].sort((a, b) => Number(a.id === id) - Number(b.id === id)).map((p) => {
            const [x, y] = xy(p.at);
            const on = p.id === id;
            return (
              <g key={p.id} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${on ? 1.5 : 1})`}>
                <circle r="13" fill="#fff" stroke={on ? "#4f46e5" : visited(p) ? "#15803d" : "#8a7446"} strokeWidth={on || visited(p) ? 3.5 : 1.5} />
                <text fontSize="14" textAnchor="middle" dominantBaseline="central">{p.emoji}</text>
              </g>
            );
          })}
        </svg>
        <p className="mt-1 text-xs text-muted-foreground">{t("outline")}</p>
      </section>
      <div className="space-y-4">
        <section ref={card} aria-live="polite" className="clay scroll-m-24 space-y-3 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-xl font-black"><span aria-hidden="true">{place.emoji}</span>{place.name}</h2>
          <p>{place.text}</p>
          <h3 className="text-sm font-extrabold text-muted-foreground">{t("lessons")}</h3>
          <ul className="space-y-1">
            {place.lessons.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-12 items-center gap-3 rounded-[var(--radius)] bg-muted px-3 py-2 hover:text-primary">
                  <span className="min-w-0 flex-1"><span className="block font-bold leading-snug">{l.title}</span><span className="block text-xs text-muted-foreground">{l.course}</span></span>
                  {l.done ? <CheckCircle2 className="size-5 shrink-0 text-success" aria-label={t("done")} /> : <ArrowRight className="size-5 shrink-0" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="places-title" className="clay p-5 sm:p-6">
          <h2 id="places-title" className="font-extrabold">{t("places")}</h2>
          {signedIn && <p className="text-sm text-muted-foreground">{t("visited", { n: places.filter(visited).length, total: places.length })}</p>}
          <ul className="mt-3 flex flex-wrap gap-2">
            {places.map((p) => (
              <li key={p.id}>
                <button type="button" aria-pressed={p.id === id} onClick={() => choose(p.id)} className={cn("clay-sm clay-press flex min-h-11 items-center gap-1.5 px-3 text-sm font-bold", p.id === id && "ring-3 ring-primary")}>
                  <span aria-hidden="true">{p.emoji}</span>{p.name}
                  {visited(p) && <CheckCircle2 className="size-4 text-success" aria-label={t("done")} />}
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
