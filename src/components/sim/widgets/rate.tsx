"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Graph, Note, PlayBar, Readouts, Slider, Stage, Toggle, fmt, reducedMotion, useClock, useFrames, useStepper } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, Glow, Shadow } from "../mech/draw";
import { gauss, type Mol, stepGas } from "../molecules";
import { Glass, Molec } from "./flame";

const W = {
  rate: t("Experiment: what speeds up a reaction?", "Փորձ․ ինչն է արագացնում ռեակցիան", "Опыт: что ускоряет реакцию?"),
  rateHint: t(
    "Red and blue molecules react only when they hit each other hard enough (with more than the activation energy). Warm them up, crowd them together or add a catalyst and compare the graphs.",
    "Կարմիր և կապույտ մոլեկուլները փոխազդում են միայն այն դեպքում, երբ բավական ուժեղ են բախվում (ակտիվացման էներգիայից ավելի)։ Տաքացրո՛ւ, ավելացրո՛ւ կոնցենտրացիան կամ ավելացրո՛ւ կատալիզատոր և համեմատի՛ր գրաֆիկները։",
    "Красные и синие молекулы реагируют, только если сталкиваются достаточно сильно (с энергией больше энергии активации). Нагрей их, увеличь концентрацию или добавь катализатор и сравни графики.",
  ),
  temp: t("Temperature", "Ջերմաստիճան", "Температура"),
  conc: t("Concentration (molecules)", "Կոնցենտրացիա (մոլեկուլներ)", "Концентрация (молекулы)"),
  cat: t("Catalyst", "Կատալիզատոր", "Катализатор"),
  made: t("product", "արգասիք", "продукт"),
  left: t("Reactants left", "Մնացած ելանյութեր", "Осталось реагентов"),
  formed: t("Product formed", "Առաջացած արգասիք", "Образовалось продукта"),
  hits: t("Collisions", "Բախումներ", "Столкновения"),
  useful: t("Successful", "Արդյունավետ", "Успешные"),
  catNote: t("The catalyst lowers the energy needed, so more collisions succeed. It is not used up.", "Կատալիզատորը նվազեցնում է անհրաժեշտ էներգիան, ուստի ավելի շատ բախումներ են արդյունավետ լինում։ Այն չի ծախսվում։", "Катализатор снижает нужную энергию, поэтому больше столкновений успешны. Сам он не расходуется."),
  eq: t("Experiment: chemical equilibrium", "Փորձ․ քիմիական հավասարակշռություն", "Опыт: химическое равновесие"),
  eqHint: t(
    "In a closed syringe colourless N₂O₄ and brown NO₂ turn into each other: N₂O₄ ⇌ 2NO₂, the forward reaction absorbs heat. Change the conditions and see which way the equilibrium shifts.",
    "Փակ ներարկիչում անգույն N₂O₄-ը և գորշ NO₂-ը փոխարկվում են միմյանց․ N₂O₄ ⇌ 2NO₂, ուղիղ ռեակցիան կլանում է ջերմություն։ Փոխի՛ր պայմանները և տե՛ս, թե որ կողմ է շեղվում հավասարակշռությունը։",
    "В закрытом шприце бесцветный N₂O₄ и бурый NO₂ превращаются друг в друга: N₂O₄ ⇌ 2NO₂, прямая реакция идёт с поглощением тепла. Меняй условия и смотри, куда смещается равновесие.",
  ),
  press: t("Pressure", "Ճնշում", "Давление"),
  heat: t("Heating favours the reaction that absorbs heat: more brown NO₂.", "Տաքացումը նպաստում է ջերմություն կլանող ռեակցիային․ ավելի շատ գորշ NO₂։", "Нагревание смещает равновесие в сторону реакции с поглощением тепла: больше бурого NO₂."),
  cool: t("Cooling favours the reaction that releases heat: more colourless N₂O₄.", "Սառեցումը նպաստում է ջերմություն անջատող ռեակցիային․ ավելի շատ անգույն N₂O₄։", "Охлаждение смещает равновесие в сторону реакции с выделением тепла: больше бесцветного N₂O₄."),
  squeeze: t("Squeezing favours the side with fewer gas molecules: N₂O₄ (1 molecule instead of 2).", "Սեղմելը նպաստում է այն կողմին, որտեղ գազի մոլեկուլներն ավելի քիչ են․ N₂O₄ (1 մոլեկուլ՝ 2-ի փոխարեն)։", "Сжатие смещает равновесие в сторону меньшего числа молекул газа: N₂O₄ (1 молекула вместо 2)."),
  expand: t("Lowering the pressure favours the side with more gas molecules: NO₂.", "Ճնշումն իջեցնելը նպաստում է այն կողմին, որտեղ գազի մոլեկուլներն ավելի շատ են․ NO₂։", "Понижение давления смещает равновесие в сторону большего числа молекул газа: NO₂."),
  share: t("NO₂ share", "NO₂-ի բաժին", "Доля NO₂"),
};

/* ---------- collision theory ---------- */

type S = { ps: Mol[]; hits: number; good: number; hist: Array<[number, number]>; time: number; next: number };

const BOX = { w: 300, h: 150 };
const RED = "#ef4444", BLUE = "#3b82f6";

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
const count = (s: S) => s.ps.filter((p) => p.c === 2).length;

function init(n: number): S {
  const r = rng(7 + n), cols = Math.ceil(Math.sqrt(n * 4));
  const ps = Array.from({ length: n * 2 }, (_, i): Mol => ({
    x: ((i % cols) + 0.3 + r() * 0.4) * (BOX.w / cols), y: 8 + (Math.floor(i / cols) + 0.3 + r() * 0.4) * ((BOX.h - 26) / Math.ceil((n * 2) / cols)),
    vx: gauss(r) * 42, vy: gauss(r) * 42, r: 5, m: 1, c: (i + Math.floor(i / cols)) % 2, a: 0, w: 0,
  }));
  // equal numbers of both kinds
  ps.forEach((p, i) => { if (ps.filter((q) => q.c === p.c).length > n) ps[i].c = 1 - p.c; });
  return { ps, hits: 0, good: 0, hist: [[0, 0]], time: 0, next: 0.5 };
}

/** A red and a blue molecule that are about to touch either join, if the blow is harder than `ea`, or bounce off elastically. */
function step(s: S, dt: number, ea: number, speed: number, floor: number): S {
  const lost = new Set<Mol>();
  for (let i = 0; i < s.ps.length; i++) for (let j = i + 1; j < s.ps.length; j++) {
    const a = s.ps[i], b = s.ps[j];
    if (a.c + b.c !== 1 || lost.has(a) || lost.has(b)) continue;
    const vx = b.vx - a.vx, vy = b.vy - a.vy, dx = b.x - a.x + vx * dt, dy = b.y - a.y + vy * dt, d = Math.hypot(dx, dy) || 1;
    if (d >= a.r + b.r) continue;
    const v = -(vx * dx + vy * dy) / d;
    if (v <= 0) continue;
    s.hits++;
    if (v < ea) continue;
    s.good++;
    lost.add(b);
    const side = a.c === 0 ? 1 : -1;
    Object.assign(a, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, vx: (a.vx + b.vx) / 2, vy: (a.vy + b.vy) / 2, m: 2, r: 7, c: 2, a: Math.atan2(dy * side, dx * side), w: (vx * dy - vy * dx) / 60, hx: s.time });
  }
  if (lost.size) s.ps = s.ps.filter((p) => !lost.has(p));
  stepGas(s.ps, dt, speed, () => ({ x0: 1, x1: BOX.w - 1, y0: 1, y1: floor }));
  s.time += dt;
  if (s.time >= s.next) {
    s.hist = [...s.hist, [Number(s.time.toFixed(1)), count(s)]];
    s.next += 0.5;
  }
  return s;
}

export default function Rate({ spec, lang }: SimProps) {
  if (spec.opts.mode === "equilibrium") return <Equilibrium spec={spec} lang={lang} />;
  return <Collisions spec={spec} lang={lang} />;
}

function Collisions({ spec, lang }: SimProps) {
  const [temp, setTemp] = useState(300);
  const [n, setN] = useState(12);
  const [cat, setCat] = useState(false);
  const [runs, setRuns] = useState<Array<{ pts: Array<[number, number]>; label: string }>>([]);
  const clock = useClock({ until: 20 });
  const ea = cat ? 70 : 110, speed = 60 * Math.sqrt(temp / 300), floor = BOX.h - (cat ? 11 : 1);
  const key = `${temp}-${n}-${cat}`;
  const s = useStepper(clock.t, () => init(n), (st, dt) => step(st, dt, ea, speed, floor), 0.01);
  const made = count(s);
  const change = (f: () => void) => {
    if (s.hist.length > 2) setRuns((r) => [...r.slice(-1), { pts: s.hist, label: key }]);
    f();
    clock.reset();
  };
  return (
    <ArtFrame kind="experiment" title={L(W.rate, lang)} body={spec.body || L(W.rateHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={BOX.w} h={BOX.h} label={L(W.rate, lang)} bg={cat ? "#f0fdf4" : `hsl(${220 - (temp - 250) * 0.5} 80% 97%)`}>
          {cat ? <g><Block x={0} y={BOX.h - 7} w={BOX.w} h={7} color="#86efac" />{Array.from({ length: 34 }, (_, i) => <Ball key={i} x={4.5 + i * 9} y={BOX.h - 5} r={5} color={i % 3 ? "#22c55e" : "#4ade80"} />)}</g> : null}
          {s.ps.map((p, i) => {
            if (p.c !== 2) return <Ball key={i} x={p.x} y={p.y} r={5} color={p.c === 0 ? RED : BLUE} />;
            const dx = Math.cos(p.a) * 4.2, dy = Math.sin(p.a) * 4.2, age = s.time - (p.hx ?? 0);
            return (
              <g key={i}>
                {age < 0.45 ? <Glow x={p.x} y={p.y} r={10 + age * 34} opacity={1 - age / 0.45} /> : null}
                <Ball x={p.x - dx} y={p.y - dy} r={5} color={RED} /><Ball x={p.x + dx} y={p.y + dy} r={5} color={BLUE} />
              </g>
            );
          })}
          <rect x="0.75" y="0.75" width={BOX.w - 1.5} height={BOX.h - 1.5} rx="6" fill="url(#mat-glass)" fillOpacity="0.35" stroke="#94a3b8" strokeWidth="1.5" />
        </Stage>
        <div>
          <Graph x={[0, 20]} y={[0, 20]} series={[...runs.map((r, i) => ({ pts: r.pts, color: "#cbd5e1", dash: i ? undefined : "4 3" })), { pts: s.hist, color: "#7c3aed" }]} xLabel={un("s", lang)} yLabel={L(W.made, lang)} />
          <Readouts items={[[L(W.formed, lang), String(made), "#7c3aed"], [L(W.hits, lang), String(s.hits)], [L(W.useful, lang), String(s.good)]]} />
        </div>
      </div>
      <PlayBar clock={clock} lang={lang} />
      <Slider label={L(W.temp, lang)} value={temp} min={250} max={450} step={25} unit={un("K", lang)} lang={lang} onChange={(v) => change(() => setTemp(v))} />
      <Slider label={L(W.conc, lang)} value={n} min={4} max={20} step={2} digits={0} lang={lang} onChange={(v) => change(() => setN(v))} />
      <Toggle on={cat} label={L(W.cat, lang)} onChange={(v) => change(() => setCat(v))} />
      {cat ? <Note>{L(W.catNote, lang)}</Note> : null}
    </ArtFrame>
  );
}

/* ---------- Le Chatelier: N2O4 ⇌ 2NO2 ---------- */

export function alphaNO2(T: number, P: number) {
  const kp = 0.15 * Math.exp((-57000 / 8.314) * (1 / T - 1 / 298));
  return Math.sqrt(kp / (kp + 4 * P));
}

type Gas = { ps: Mol[]; len: number; wait: number };
const N0 = 10;
const NO2 = { r: 7, m: 1, c: 2 }, N2O4 = { r: 9, m: 2, c: 4 };

function fillSyringe(d: number, len: number): Gas {
  const r = rng(31), n = N0 + d, cols = Math.max(1, Math.round(Math.sqrt((n * len) / 76)));
  return { len, wait: 1.5, ps: Array.from({ length: n }, (_, i) => ({ ...(i < 2 * d ? NO2 : N2O4), x: 26 + (((i % cols) + 0.5) * len) / cols, y: 40 + ((Math.floor(i / cols) + 0.5) * 72) / Math.ceil(n / cols), vx: gauss(r) * 30, vy: gauss(r) * 30, a: r() * 6, w: gauss(r) })) };
}

function split(g: Gas) {
  const p = g.ps.find((q) => q.c === 4);
  if (!p) return;
  const nx = Math.cos(p.a), ny = Math.sin(p.a), half = (s: number): Mol => ({ ...p, ...NO2, x: p.x + nx * 7 * s, y: p.y + ny * 7 * s, vx: p.vx + nx * 30 * s, vy: p.vy + ny * 30 * s, a: p.a + (s > 0 ? 0 : Math.PI), w: s });
  g.ps = [...g.ps.filter((q) => q !== p), half(1), half(-1)];
}
function join(g: Gas) {
  const free = g.ps.filter((q) => q.c === 2);
  let best: [Mol, Mol] | null = null, near = Infinity;
  for (const a of free) for (const b of free) { const d = Math.hypot(a.x - b.x, a.y - b.y); if (a !== b && d < near) { near = d; best = [a, b]; } }
  if (!best || near > 17) return false; // they have to meet first
  const [a, b] = best;
  g.ps = [...g.ps.filter((q) => q !== a && q !== b), { ...a, ...N2O4, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, vx: (a.vx + b.vx) / 2, vy: (a.vy + b.vy) / 2, a: Math.atan2(b.y - a.y, b.x - a.x), w: a.w / 2 }];
  return true;
}
/** Moves the gas and the piston. At equilibrium both reactions go on, equally often; otherwise one of them runs ahead. */
function stepSyringe(g: Gas, dt: number, d: number, len: number, T: number) {
  g.len += (len - g.len) * Math.min(1, dt * 5);
  if (Math.abs(len - g.len) < 0.3) g.len = len;
  g.wait -= dt;
  const now = g.ps.filter((q) => q.c === 2).length / 2;
  if (g.wait < 0) {
    if (now < d) { split(g); g.wait = 0.3; }
    else if (now > d) { if (join(g)) g.wait = 0.3; }
    else if (d > 0 && join(g)) { split(g); g.wait = 1.5; }
  }
  stepGas(g.ps, dt, 46 * Math.sqrt(T / 300), () => ({ x0: 27, x1: 25 + g.len, y0: 38, y1: 114 }));
}

function Equilibrium({ spec, lang }: SimProps) {
  const [T, setT] = useState(298);
  const [P, setP] = useState(1);
  const [last, setLast] = useState<"heat" | "cool" | "squeeze" | "expand" | null>(null);
  const a = alphaNO2(T, P);
  // each N₂O₄ that splits gives two NO₂, so the atoms always add up
  const d = Math.round(a * N0), no2 = 2 * d, n2o4 = N0 - d;
  const len = Math.round(190 / Math.sqrt(P));
  const conc = ((2 * a) / (1 + a)) * (P / T) * 298;
  const [g] = useState(() => fillSyringe(d, len));
  const [, setTick] = useState(0);
  const settled = g.len === len && g.ps.filter((q) => q.c === 2).length === no2;
  useFrames(!settled || !reducedMotion(), (dt) => { stepSyringe(g, dt, d, len, T); setTick((n) => (n + 1) % 1e6); });
  const end = 26 + g.len;
  return (
    <ArtFrame kind="experiment" title={L(W.eq, lang)} body={spec.body || L(W.eqHint, lang)}>
      <Stage w={320} h={138} label={L(W.eq, lang)}>
        <Shadow x={160} y={128} r={130} height={90} />
        <Block x={end + 8} y={69} w={Math.max(4, 306 - end)} h={14} color="#cbd5e1" lit="bar" stroke="#94a3b8" />
        <rect x="26" y="37" width={g.len} height="78" fill="#b45309" opacity={Math.min(0.62, conc * 0.75).toFixed(2)} style={{ transition: "opacity 900ms ease" }} />
        {g.ps.map((m, i) => <Molec key={i} f={m.c === 4 ? "N2O4" : "NO2"} x={m.x} y={m.y} a={m.a} k={m.c === 4 ? 0.95 : 0.9} />)}
        <Block x={end} y={38} w={11} h={76} color="#334155" rx={3} lit="bar" /><path d={`M${end + 3.5},38 v76 M${end + 7.5},38 v76`} stroke="#0f172a" strokeWidth="1" />
        <Block x={10} y={69} w={16} h={14} color="#dbe4ee" lit="bar" stroke="#94a3b8" /><Block x={3} y={66} w={10} h={20} color="#e11d48" lit="bar" rx={3} />
        <Glass d="M304,36 L30,36 Q25,36 25,41 L25,111 Q25,116 30,116 L304,116" />
        <path d="M34,43 H296" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.4" />
        {Array.from({ length: 13 }, (_, i) => <line key={i} x1={44 + i * 20} x2={44 + i * 20} y1={116} y2={i % 2 ? 111 : 107} stroke="#475569" strokeWidth="1" />)}
        <Block x={302} y={28} w={5} h={96} color="#dbe4ee" lit="bar" stroke="#94a3b8" rx={2} />
        <text x="30" y="24" className="sim-small">N₂O₄ ⇌ 2NO₂</text>
      </Stage>
      <Slider label={L(W.temp, lang)} value={T} min={250} max={400} step={10} unit={un("K", lang)} lang={lang} onChange={(v) => { setLast(v > T ? "heat" : "cool"); setT(v); }} />
      <Slider label={L(W.press, lang)} value={P} min={0.5} max={4} step={0.5} unit={un("atm", lang)} lang={lang} onChange={(v) => { setLast(v > P ? "squeeze" : "expand"); setP(v); }} />
      <Readouts items={[["N₂O₄", String(n2o4)], ["NO₂", String(no2), "#92400e"], [L(W.share, lang), `${fmt(((2 * a) / (1 + a)) * 100, 0, lang)}%`]]} />
      {last ? <Note>{L(W[last], lang)}</Note> : null}
    </ArtFrame>
  );
}
