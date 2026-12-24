"use client";

import { ArrowRight, CheckCircle2, Maximize, Minus, Plus, Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { NEIGHBOUR_SHAPES, REGION_SHAPES, RIVERS, SEVAN } from "@/content/armenia-geo";
import { regionAt, type Point } from "@/content/places";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type MapPlace = { id: string; emoji: string; at: Point; region?: string; name: string; text: string; lessons: { href: string; title: string; course: string; done: boolean }[] };
export type MapRegion = { id: string; area: number; name: string; centre: string; text: string };

const S = 200;
const LON = 43.1, LAT = 41.5;
const W = 580, H = 570;
const MAX_ZOOM = 10;
/** Longitude and latitude to the drawing; a degree of longitude is shorter this far north. */
const xy = ([lon, lat]: Point) => [(lon - LON) * 0.765 * S, (LAT - lat) * S] as const;
const lonLat = (x: number, y: number): Point => [x / (0.765 * S) + LON, LAT - y / S];
const line = (points: Point[]) => `M${points.map((p) => xy(p).map((n) => n.toFixed(1)).join(" ")).join("L")}`;
const shape = (rings: Point[][]) => rings.map((r) => `${line(r)}Z`).join("");

/** Where a name would lie under a flag, its place is chosen by hand; the others go in the middle. */
const LABEL_AT: Record<string, Point> = {
  shirak: [43.82, 40.6], lori: [44.5, 40.97], aragatsotn: [43.92, 40.43], armavir: [43.93, 40.02], ararat: [44.86, 39.84],
  gegharkunik: [45.62, 40.13], "vayots-dzor": [45.43, 39.66], syunik: [46.0, 39.44],
};
const REGION_PATHS = Object.entries(REGION_SHAPES).map(([id, rings]) => {
  const main = rings.reduce((a, b) => (b.length > a.length ? b : a)).map(xy);
  const mid = (i: 0 | 1) => (Math.min(...main.map((p) => p[i])) + Math.max(...main.map((p) => p[i]))) / 2;
  const [x, y] = LABEL_AT[id] ? xy(LABEL_AT[id]) : [mid(0), mid(1)];
  return { id, d: shape(rings), x, y };
});
const NEIGHBOUR_PATHS = Object.entries(NEIGHBOUR_SHAPES).map(([id, rings]) => ({ id, d: shape(rings) }));
const RIVER_PATH = RIVERS.map(line).join("");
const COLORS: Record<string, string> = {
  tavush: "#b9d8a0", lori: "#f3d58f", shirak: "#e9b8a0", gegharkunik: "#c9d9ee", kotayk: "#f0c3cf", aragatsotn: "#d6cdea",
  armavir: "#f6e3a1", yerevan: "#f19c86", ararat: "#c5e3cf", "vayots-dzor": "#e6c79c", syunik: "#bfd9d3",
};
const NEIGHBOUR_LABELS = [["georgia", 44.35, 41.38], ["azerbaijan", 46.35, 40.45], ["turkey", 43.33, 40.4], ["iran", 45.5, 38.75]] as const;

type View = { k: number; x: number; y: number };
const WHOLE: View = { k: 1, x: 0, y: 0 };
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** The view with the map always filling the frame. */
const fit = ({ k, x, y }: View): View => ({ k, x: clamp(x, W - W * k, 0), y: clamp(y, H - H * k, 0) });
/** Zooms by `by`, keeping the point (cx, cy) of the frame where it is. */
const zoomAt = (v: View, by: number, cx: number, cy: number): View => {
  const k = clamp(v.k * by, 1, MAX_ZOOM);
  return fit({ k, x: cx - ((cx - v.x) * k) / v.k, y: cy - ((cy - v.y) * k) / v.k });
};
const centred = (at: Point, k: number): View => fit({ k, x: W / 2 - xy(at)[0] * k, y: H / 2 - xy(at)[1] * k });

const visited = (p: MapPlace) => p.lessons.some((l) => l.done);
const shuffled = <T,>(xs: T[]) => xs.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

type Game = { order: string[]; at: number; missed: string[]; last: { id: string; right: boolean } | null };

/** The map and the lists say the same: the lists are for keyboards, screen readers and small fingers. */
export function ArmeniaMap({ places, regions, signedIn }: { places: MapPlace[]; regions: MapRegion[]; signedIn: boolean }) {
  const t = useTranslations("armenia");
  const locale = useLocale();
  const [picked, setPicked] = useState<{ place: string } | { region: string }>({ place: places[0].id });
  const [view, setView] = useState(WHOLE);
  const [smooth, setSmooth] = useState(false);
  const [game, setGame] = useState<Game | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const card = useRef<HTMLElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const fingers = useRef(new Map<number, [number, number]>());
  const moved = useRef(0);
  const zoom = useRef(view.k);
  useEffect(() => {
    zoom.current = view.k;
  }, [view.k]);

  const regionName = (id: string) => regions.find((r) => r.id === id)!.name;
  const place = "place" in picked ? places.find((p) => p.id === picked.place)! : null;
  const region = "region" in picked ? regions.find((r) => r.id === picked.region)! : null;
  const target = game?.order[game.at];
  const show = (next: typeof picked) => {
    setPicked(next);
    card.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const move = (next: (v: View) => View) => {
    setSmooth(true);
    setView(next);
  };

  /** Where a pointer is, in the drawing's units before zooming. */
  const inFrame = (clientX: number, clientY: number) => {
    const box = svg.current!.getBoundingClientRect();
    return [((clientX - box.left) / box.width) * W, ((clientY - box.top) / box.height) * H] as const;
  };

  const guess = (id: string) =>
    setGame((g) => {
      if (!g || g.at >= g.order.length) return g;
      const now = g.order[g.at];
      if (id === now) return { ...g, at: g.at + 1, last: { id, right: true } };
      return { ...g, missed: g.missed.includes(now) ? g.missed : [...g.missed, now], last: { id, right: false } };
    });

  // A tap picks the nearest flag, so close ones can be hit on a phone too; away from the flags it picks the region.
  const tap = (clientX: number, clientY: number) => {
    const [fx, fy] = inFrame(clientX, clientY);
    const x = (fx - view.x) / view.k, y = (fy - view.y) / view.k;
    const under = regionAt(lonLat(x, y));
    if (game) {
      if (under) guess(under.id);
      return;
    }
    // Measured to the middle of the flag, which flies above its place.
    const near = places.map((p) => ({ id: p.id, d: Math.hypot(xy(p.at)[0] - x + 8 / view.k, xy(p.at)[1] - y - 17 / view.k) * view.k })).sort((a, b) => a.d - b.d)[0];
    if (near.d < 20) show({ place: near.id });
    else if (under) show({ region: under.id });
  };

  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    if (fingers.current.size === 0) moved.current = 0;
    fingers.current.set(e.pointerId, [e.clientX, e.clientY]);
    e.currentTarget.setPointerCapture(e.pointerId);
    setSmooth(false);
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const was = fingers.current.get(e.pointerId);
    if (!was) return;
    const now: [number, number] = [e.clientX, e.clientY];
    const other = [...fingers.current].find(([id]) => id !== e.pointerId)?.[1];
    fingers.current.set(e.pointerId, now);
    moved.current += Math.hypot(now[0] - was[0], now[1] - was[1]);
    if (moved.current < 6) return;
    const a = inFrame(...was), b = inFrame(...now);
    if (!other) return setView((v) => fit({ ...v, x: v.x + b[0] - a[0], y: v.y + b[1] - a[1] }));
    // Two fingers: how far apart they are zooms, and their middle drags the map along.
    const o = inFrame(...other);
    const by = Math.hypot(b[0] - o[0], b[1] - o[1]) / Math.max(1, Math.hypot(a[0] - o[0], a[1] - o[1]));
    setView((v) => zoomAt(fit({ ...v, x: v.x + (b[0] - a[0]) / 2, y: v.y + (b[1] - a[1]) / 2 }), by, (b[0] + o[0]) / 2, (b[1] + o[1]) / 2));
  };
  const onUp = (e: PointerEvent<SVGSVGElement>) => {
    if (!fingers.current.delete(e.pointerId)) return;
    if (e.type === "pointerup" && fingers.current.size === 0 && moved.current < 6) tap(e.clientX, e.clientY);
  };

  // React's own wheel listener is passive and could not keep the page from scrolling along.
  useEffect(() => {
    const el = svg.current!;
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0 && zoom.current <= 1) return; // already the whole map: let the page scroll
      e.preventDefault();
      const [x, y] = inFrame(e.clientX, e.clientY);
      setSmooth(false);
      setView((v) => zoomAt(v, Math.exp(-clamp(e.deltaY, -120, 120) / 400), x, y));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // The pressed button goes away, so a keyboard goes on from the question.
  const start = () => {
    status.current?.focus({ preventScroll: true });
    setGame({ order: shuffled(regions.map((r) => r.id)), at: 0, missed: [], last: null });
    move(() => WHOLE);
  };
  const over = game !== null && game.at >= game.order.length;
  const k = view.k;
  const ease = smooth ? "transform 450ms ease-out" : undefined;
  const chip = "clay-sm clay-press flex min-h-11 items-center gap-1.5 px-3 text-sm font-bold";

  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:items-start">
      <section aria-label={t("title")} className="clay space-y-3 p-3 sm:p-5 lg:sticky lg:top-20">
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-2">
          <div ref={status} tabIndex={-1} role="status" className="min-w-0 flex-1 outline-none">
            {game && (
              <>
                <p className="text-lg font-black leading-snug">{over ? t("find.over", { n: game.order.length - game.missed.length, total: game.order.length }) : t("find.where", { name: regionName(target!) })}</p>
                <p className={cn("text-sm font-bold", !game.last ? "text-muted-foreground" : game.last.right ? "text-success" : "text-destructive")}>
                  {game.last ? t(game.last.right ? "find.right" : "find.wrong", { name: regionName(game.last.id) }) : t("find.progress", { n: 1, total: game.order.length })}
                </p>
              </>
            )}
          </div>
          {(!game || over) && <Button onClick={start}><Search className="size-5" aria-hidden="true" />{t(over ? "find.again" : "find.start")}</Button>}
          {game && <Button variant="secondary" onClick={() => { status.current?.focus({ preventScroll: true }); setGame(null); }}><X className="size-5" aria-hidden="true" />{t("find.stop")}</Button>}
        </div>
        <div className="relative overflow-hidden rounded-[var(--radius)] border border-border bg-[#e8e4d8]">
          <svg
            ref={svg}
            viewBox={`0 0 ${W} ${H}`}
            className={cn("block w-full select-none", k > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-pointer")}
            // Unzoomed, a finger moving up or down scrolls the page past the map.
            style={{ touchAction: k > 1 ? "none" : "pan-y" }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            aria-hidden={game ? undefined : true}
          >
            <g className="motion-reduce:!transition-none" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${k})`, transition: ease }}>
              {NEIGHBOUR_PATHS.map((n) => <path key={n.id} d={n.d} fill="#efebe0" stroke="#b9b09a" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
              {REGION_PATHS.map((r) => {
                const found = game && game.order.indexOf(r.id) < game.at;
                const wrong = game?.last && !game.last.right && game.last.id === r.id;
                return (
                  <path
                    key={r.id}
                    d={r.d}
                    fill={found ? "#86c98f" : wrong ? "#ef9a9a" : COLORS[r.id]}
                    stroke="#8a7446"
                    strokeWidth={region?.id === r.id && !game ? 3 : 1}
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    className="transition-[filter,fill] duration-200 hover:brightness-95 focus-visible:stroke-[#1e1b4b] focus-visible:stroke-[5px] focus-visible:outline-none"
                    {...(game && !over && {
                      role: "button",
                      tabIndex: 0,
                      "aria-label": regionName(r.id),
                      onKeyDown: (e: KeyboardEvent) => {
                        if (e.key !== "Enter" && e.key !== " ") return;
                        e.preventDefault();
                        guess(r.id);
                      },
                    })}
                  />
                );
              })}
              <path d={RIVER_PATH} fill="none" stroke="#4aa3dd" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" pointerEvents="none" />
              <path d={shape([SEVAN])} fill="#4aa3dd" stroke="#2c7fb8" strokeWidth="1" vectorEffect="non-scaling-stroke" pointerEvents="none" />
              <g pointerEvents="none" textAnchor="middle" fontWeight="800">
                {NEIGHBOUR_LABELS.map(([id, lon, lat]) => <text key={id} x={xy([lon, lat])[0]} y={xy([lon, lat])[1]} fontSize={14 / k} fill="#756c55">{t(id)}</text>)}
                {REGION_PATHS.filter((r) => !game || game.order.indexOf(r.id) < game.at).map((r) => (
                  <text key={r.id} x={r.x} y={r.y} fontSize={(r.id === "yerevan" ? 9 : 12) / k} fill="#4b3f22" stroke="#fff" strokeWidth={3 / k} paintOrder="stroke" opacity="0.85">{regionName(r.id)}</text>
                ))}
              </g>
              {!game && [...places].sort((a, b) => Number(a.id === place?.id) - Number(b.id === place?.id) || b.at[1] - a.at[1]).map((p) => {
                const [x, y] = xy(p.at);
                const on = p.id === place?.id;
                return (
                  <g key={p.id} pointerEvents="none" className="motion-reduce:!transition-none" style={{ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(on ? 1.5 : 1) / k})`, transition: ease }}>
                    <circle r="2.5" fill="#3b2f17" />
                    <path d="M0 0V-26" stroke="#3b2f17" strokeWidth="2" strokeLinecap="round" />
                    <path d="M0-26C6-29 11-23 19-26V-10C11-7 6-13 0-10Z" fill={on ? "#4f46e5" : visited(p) ? "#15803d" : "#d9480f"} stroke="#fff" strokeWidth="1" />
                    <text x="9.5" y="-17.5" fontSize="11" textAnchor="middle" dominantBaseline="central">{p.emoji}</text>
                    {(on || k >= 2) && <text y="11" fontSize={on ? 8.5 : 11} fontWeight="800" textAnchor="middle" fill="#1e1b4b" stroke="#fff" strokeWidth="3" paintOrder="stroke">{p.name}</text>}
                  </g>
                );
              })}
            </g>
          </svg>
          <div className="absolute right-2 top-2 flex flex-col gap-2">
            {([["zoomIn", Plus, () => move((v) => zoomAt(v, 1.7, W / 2, H / 2)), k >= MAX_ZOOM], ["zoomOut", Minus, () => move((v) => zoomAt(v, 1 / 1.7, W / 2, H / 2)), k <= 1], ["whole", Maximize, () => move(() => WHOLE), k <= 1]] as const).map(([key, Icon, go, off]) => (
              <button key={key} type="button" onClick={go} disabled={off} aria-label={t(key)} title={t(key)} className="grid size-11 place-items-center rounded-xl border border-border bg-card/95 text-foreground shadow-clay-sm hover:bg-muted disabled:opacity-50">
                <Icon className="size-5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{t("hint")}</p>
        <p className="text-xs text-muted-foreground">{t("outline")}</p>
      </section>
      <div className="space-y-4">
        <section ref={card} aria-live="polite" className="clay scroll-m-24 space-y-3 p-5 sm:p-6">
          {place && (
            <>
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
            </>
          )}
          {region && (
            <>
              <h2 className="flex items-center gap-2 text-xl font-black"><span className="size-5 shrink-0 rounded-md border border-[#8a7446]" style={{ background: COLORS[region.id] }} aria-hidden="true" />{region.name}</h2>
              <p>{region.text}</p>
              <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <div className="flex gap-1.5"><dt className="text-muted-foreground">{t("centre")}:</dt><dd className="font-bold">{region.centre}</dd></div>
                <div className="flex gap-1.5"><dt className="text-muted-foreground">{t("area")}:</dt><dd className="font-bold">{t("km2", { n: region.area.toLocaleString(locale) })}</dd></div>
              </dl>
              {places.some((p) => p.region === region.id) && (
                <>
                  <h3 className="text-sm font-extrabold text-muted-foreground">{t("placesIn")}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {places.filter((p) => p.region === region.id).map((p) => (
                      <li key={p.id}><button type="button" onClick={() => show({ place: p.id })} className={chip}><span aria-hidden="true">{p.emoji}</span>{p.name}</button></li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </section>
        {!game && (
          <>
            <section aria-labelledby="places-title" className="clay p-5 sm:p-6">
              <h2 id="places-title" className="font-extrabold">{t("places")}</h2>
              {signedIn && <p className="text-sm text-muted-foreground">{t("visited", { n: places.filter(visited).length, total: places.length })}</p>}
              <ul className="mt-3 flex flex-wrap gap-2">
                {places.map((p) => (
                  <li key={p.id}>
                    <button type="button" aria-pressed={p.id === place?.id} onClick={() => { show({ place: p.id }); move((v) => centred(p.at, Math.max(v.k, 3))); }} className={cn(chip, p.id === place?.id && "ring-3 ring-primary")}>
                      <span aria-hidden="true">{p.emoji}</span>{p.name}
                      {visited(p) && <CheckCircle2 className="size-4 text-success" aria-label={t("done")} />}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="regions-title" className="clay p-5 sm:p-6">
              <h2 id="regions-title" className="font-extrabold">{t("regions")}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {regions.map((r) => (
                  <li key={r.id}>
                    <button type="button" aria-pressed={r.id === region?.id} onClick={() => { const p = REGION_PATHS.find((x) => x.id === r.id)!; show({ region: r.id }); move(() => centred(lonLat(p.x, p.y), 2)); }} className={cn(chip, r.id === region?.id && "ring-3 ring-primary")}>
                      <span className="size-4 rounded border border-[#8a7446]" style={{ background: COLORS[r.id] }} aria-hidden="true" />{r.name}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
