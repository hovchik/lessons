"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import { list } from "@/lib/art/spec";
import { cn } from "@/lib/utils";
import type { SimProps } from "../sim-block";
import { EqList, Note, Stage, Toggle, clamp, reducedMotion, useClock, useFrames, useLoop } from "../kit";
import { L, t } from "../labels";
import { Ball, Block, ease, electron, Glow, Tag } from "../mech/draw";
import { type Box, gauss, type Mol, stepGas } from "../molecules";
import { Atom, Beaker, Bench, Bubbles, Molec, Pouring, tilted } from "./flame";

const W = {
  ex: t("Experiment: ion exchange", "Փորձ․ իոնափոխանակություն", "Опыт: ионный обмен"),
  exHint: t(
    "In solution the salts, acids and bases are already split into ions. Pour the two together: a reaction happens only if some ions can leave the solution as a precipitate, a gas or water.",
    "Լուծույթում աղերը, թթուները և հիմքերն արդեն տրոհված են իոնների։ Միացրո՛ւ լուծույթները․ ռեակցիա տեղի է ունենում միայն այն դեպքում, երբ որոշ իոններ դուրս են գալիս լուծույթից նստվածքի, գազի կամ ջրի ձևով։",
    "В растворе соли, кислоты и основания уже распались на ионы. Слей растворы: реакция идёт, только если какие-то ионы уходят из раствора в осадок, газ или воду.",
  ),
  dis: t("Experiment: does the solution conduct?", "Փորձ․ հոսանք հաղորդու՞մ է լուծույթը", "Опыт: проводит ли раствор ток?"),
  disHint: t(
    "Dissolve a substance and close the circuit. The lamp lights only if the solution has free ions. Strong electrolytes break up completely, weak ones only a little, non-electrolytes not at all.",
    "Լուծի՛ր նյութը և փակի՛ր շղթան։ Լամպը վառվում է միայն այն դեպքում, երբ լուծույթում կան ազատ իոններ։ Ուժեղ էլեկտրոլիտները տրոհվում են ամբողջությամբ, թույլերը՝ մասամբ, ոչ էլեկտրոլիտները՝ ընդհանրապես չեն տրոհվում։",
    "Растворяй вещество и замыкай цепь. Лампа горит, только если в растворе есть свободные ионы. Сильные электролиты распадаются полностью, слабые немного, неэлектролиты совсем нет.",
  ),
  mix: t("Pour together", "Միացնել", "Слить"),
  again: t("Again", "Նորից", "Снова"),
  molecular: t("Molecular", "Մոլեկուլային", "Молекулярное"),
  full: t("Full ionic", "Լրիվ իոնային", "Полное ионное"),
  short: t("Short ionic", "Կրճատ իոնային", "Сокращённое ионное"),
  ppt: t("A precipitate forms: the ions leave the solution as an insoluble solid.", "Առաջանում է նստվածք․ իոնները լուծույթից դուրս են գալիս անլույծ պինդ նյութի ձևով։", "Выпадает осадок: ионы уходят из раствора в нерастворимое твёрдое вещество."),
  gas: t("A gas bubbles out of the solution.", "Լուծույթից գազ է անջատվում։", "Из раствора выделяется газ."),
  water: t("The ions join into water molecules, which hardly split up.", "Իոնները միանում են ջրի մոլեկուլների, որոնք գրեթե չեն տրոհվում։", "Ионы соединяются в молекулы воды, которые почти не распадаются."),
  none: t("No precipitate, gas or water: all the ions just swim around together. There is no reaction.", "Ոչ նստվածք, ոչ գազ, ոչ ջուր․ բոլոր իոնները պարզապես լողում են միասին։ Ռեակցիա չկա։", "Ни осадка, ни газа, ни воды: все ионы просто плавают вместе. Реакции нет."),
  spect: t("Ions that stay unchanged on both sides are spectators: they are crossed out in the short equation.", "Երկու կողմում անփոփոխ մնացող իոնները «դիտորդներ» են․ կրճատ հավասարման մեջ դրանք ջնջվում են։", "Ионы, которые не меняются, — «зрители»: в сокращённом уравнении их вычёркивают."),
  current: t("Close the circuit", "Փակել շղթան", "Замкнуть цепь"),
  strong: t("strong electrolyte", "ուժեղ էլեկտրոլիտ", "сильный электролит"),
  weak: t("weak electrolyte", "թույլ էլեկտրոլիտ", "слабый электролит"),
  non: t("non-electrolyte", "ոչ էլեկտրոլիտ", "неэлектролит"),
  type: t("Type", "Տեսակ", "Тип"),
  eq: t("Dissociation", "Դիսոցում", "Диссоциация"),
  cathode: t("cathode", "կաթոդ", "катод"),
  anode: t("anode", "անոդ", "анод"),
  sugar: t("sugar", "շաքար", "сахар"),
};

type IonDef = [label: string, color: string, n: number];
type Product = { kind: "ppt" | "gas" | "water"; f: string; color: string; n: number };
type Rx = { a: string; b: string; ia: IonDef[]; ib: IonDef[]; na: number; nb: number; gone: string[]; products: Product[]; mol: string; full: string; short: string };

const C = { Na: "#a855f7", Cl: "#84cc16", K: "#8b5cf6", NO3: "#0ea5e9", SO4: "#f59e0b", OH: "#2563eb", H: "#ef4444", Ba: "#14b8a6", Ag: "#94a3b8", Cu: "#1d4ed8", Fe: "#b45309", CO3: "#64748b", NH4: "#db2777" };

export const EXCHANGE: Record<string, Rx> = {
  barium: {
    a: "BaCl₂", b: "Na₂SO₄", ia: [["Ba²⁺", C.Ba, 1], ["Cl⁻", C.Cl, 2]], ib: [["Na⁺", C.Na, 2], ["SO₄²⁻", C.SO4, 1]], na: 2, nb: 2,
    gone: ["Ba²⁺", "SO₄²⁻"], products: [{ kind: "ppt", f: "BaSO₄", color: "#f8fafc", n: 2 }],
    mol: "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl", full: "Ba²⁺ + 2Cl⁻ + 2Na⁺ + SO₄²⁻ → BaSO₄↓ + 2Na⁺ + 2Cl⁻", short: "Ba²⁺ + SO₄²⁻ → BaSO₄↓",
  },
  silver: {
    a: "AgNO₃", b: "NaCl", ia: [["Ag⁺", C.Ag, 1], ["NO₃⁻", C.NO3, 1]], ib: [["Na⁺", C.Na, 1], ["Cl⁻", C.Cl, 1]], na: 3, nb: 3,
    gone: ["Ag⁺", "Cl⁻"], products: [{ kind: "ppt", f: "AgCl", color: "#f1f5f9", n: 3 }],
    mol: "AgNO₃ + NaCl → AgCl↓ + NaNO₃", full: "Ag⁺ + NO₃⁻ + Na⁺ + Cl⁻ → AgCl↓ + Na⁺ + NO₃⁻", short: "Ag⁺ + Cl⁻ → AgCl↓",
  },
  copper: {
    a: "CuSO₄", b: "NaOH", ia: [["Cu²⁺", C.Cu, 1], ["SO₄²⁻", C.SO4, 1]], ib: [["Na⁺", C.Na, 1], ["OH⁻", C.OH, 1]], na: 2, nb: 4,
    gone: ["Cu²⁺", "OH⁻"], products: [{ kind: "ppt", f: "Cu(OH)₂", color: "#60a5fa", n: 2 }],
    mol: "CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄", full: "Cu²⁺ + SO₄²⁻ + 2Na⁺ + 2OH⁻ → Cu(OH)₂↓ + 2Na⁺ + SO₄²⁻", short: "Cu²⁺ + 2OH⁻ → Cu(OH)₂↓",
  },
  iron: {
    a: "FeCl₃", b: "NaOH", ia: [["Fe³⁺", C.Fe, 1], ["Cl⁻", C.Cl, 3]], ib: [["Na⁺", C.Na, 1], ["OH⁻", C.OH, 1]], na: 1, nb: 3,
    gone: ["Fe³⁺", "OH⁻"], products: [{ kind: "ppt", f: "Fe(OH)₃", color: "#b45309", n: 1 }],
    mol: "FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl", full: "Fe³⁺ + 3Cl⁻ + 3Na⁺ + 3OH⁻ → Fe(OH)₃↓ + 3Na⁺ + 3Cl⁻", short: "Fe³⁺ + 3OH⁻ → Fe(OH)₃↓",
  },
  carbonate: {
    a: "Na₂CO₃", b: "HCl", ia: [["Na⁺", C.Na, 2], ["CO₃²⁻", C.CO3, 1]], ib: [["H⁺", C.H, 1], ["Cl⁻", C.Cl, 1]], na: 1, nb: 2,
    gone: ["CO₃²⁻", "H⁺"], products: [{ kind: "gas", f: "CO₂", color: "#e2e8f0", n: 1 }, { kind: "water", f: "H₂O", color: "#7dd3fc", n: 1 }],
    mol: "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑", full: "2Na⁺ + CO₃²⁻ + 2H⁺ + 2Cl⁻ → 2Na⁺ + 2Cl⁻ + H₂O + CO₂↑", short: "CO₃²⁻ + 2H⁺ → H₂O + CO₂↑",
  },
  neutral: {
    a: "HCl", b: "NaOH", ia: [["H⁺", C.H, 1], ["Cl⁻", C.Cl, 1]], ib: [["Na⁺", C.Na, 1], ["OH⁻", C.OH, 1]], na: 3, nb: 3,
    gone: ["H⁺", "OH⁻"], products: [{ kind: "water", f: "H₂O", color: "#7dd3fc", n: 3 }],
    mol: "HCl + NaOH → NaCl + H₂O", full: "H⁺ + Cl⁻ + Na⁺ + OH⁻ → Na⁺ + Cl⁻ + H₂O", short: "H⁺ + OH⁻ → H₂O",
  },
  ammonium: {
    a: "NH₄Cl", b: "NaOH", ia: [["NH₄⁺", C.NH4, 1], ["Cl⁻", C.Cl, 1]], ib: [["Na⁺", C.Na, 1], ["OH⁻", C.OH, 1]], na: 2, nb: 2,
    gone: ["NH₄⁺", "OH⁻"], products: [{ kind: "gas", f: "NH₃", color: "#fbcfe8", n: 2 }, { kind: "water", f: "H₂O", color: "#7dd3fc", n: 2 }],
    mol: "NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O", full: "NH₄⁺ + Cl⁻ + Na⁺ + OH⁻ → Na⁺ + Cl⁻ + NH₃↑ + H₂O", short: "NH₄⁺ + OH⁻ → NH₃↑ + H₂O",
  },
  none: {
    a: "NaCl", b: "KNO₃", ia: [["Na⁺", C.Na, 1], ["Cl⁻", C.Cl, 1]], ib: [["K⁺", C.K, 1], ["NO₃⁻", C.NO3, 1]], na: 3, nb: 3,
    gone: [], products: [],
    mol: "NaCl + KNO₃ ↛", full: "Na⁺ + Cl⁻ + K⁺ + NO₃⁻ → Na⁺ + Cl⁻ + K⁺ + NO₃⁻", short: "—",
  },
};

const expand = (defs: IonDef[], units: number) => defs.flatMap(([s, c, n]) => Array.from({ length: n * units }, () => ({ s, c })));
export default function Ions({ spec, lang }: SimProps) {
  if (spec.opts.mode === "dissolve") return <Dissolve spec={spec} lang={lang} />;
  return <Exchange spec={spec} lang={lang} />;
}

type Ion = Mol & { s: string; col: string; b: boolean; unit: number; into: boolean; drop: boolean };
type Made = Product & { x: number; y: number; vy: number; at: number; slot: number };
type Mixing = { ps: Ion[]; made: Made[] };

const A = { x: 20, y: 88, w: 150, h: 108 }, B = { x: 220, y: 112, w: 76, h: 84 }, FLOOR = 196, DONE = 3.4;
const AREA = { a: A.w * 50, b: B.w * 66 }; // the liquid in the two beakers, seen from the side
const LIQUID: Record<string, string> = { copper: "#8cc0f7", iron: "#f2d6a0" };

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** Ions standing apart in a box, each with its own chance velocity. */
function crowd(ions: Array<{ s: string; c: string }>, box: Box, seed: number) {
  const r = rng(seed), n = ions.length, W = box.x1 - box.x0, H = box.y1 - box.y0;
  const cols = Math.max(1, Math.round(Math.sqrt((n * W) / H))), rows = Math.ceil(n / cols);
  const place = ions.map((_, i) => i).map((i) => [r(), i]).sort((p, q) => p[0] - q[0]).map(([, i]) => i);
  return ions.map((ion, i): Mol & { s: string; col: string } => ({
    x: box.x0 + (((place[i] % cols) + 0.4 + r() * 0.2) * W) / cols, y: box.y0 + ((Math.floor(place[i] / cols) + 0.4 + r() * 0.2) * H) / rows,
    vx: gauss(r) * 20, vy: gauss(r) * 20, r: ion.s.length > 3 ? 10.5 : 9, m: 1, c: 0, a: 0, w: 0, s: ion.s, col: ion.c,
  }));
}

/** Where the second beaker is and how much of it has been poured, by the clock. */
function pour(t: number) {
  const go = ease(Math.min(1, t / 0.55) * 0.75) - ease(clamp((t - 1.95) / 0.5, 0, 1) * 0.75);
  const th = 1.78 * (ease(clamp((t - 0.35) / 1.3, 0, 1) * 0.75) - ease(clamp((t - 1.8) / 0.5, 0, 1) * 0.75));
  const most = 1.78 * ease(clamp((t - 0.35) / 1.3, 0, 1) * 0.75);
  const left = tilted(B.w, B.h, most, AREA.b).area;
  return { x: B.x + (150 - B.x) * go, y: B.y + (82 - B.y) * go, th, left: t > 1.7 ? 0 : left };
}
const topOf = (left: number) => FLOOR - (AREA.a + AREA.b - left) / A.w;

function start(R: Rx): Mixing {
  const a = expand(R.ia, R.na), b = expand(R.ib, R.nb);
  const of = (side: typeof a) => side.filter((i) => R.gone.includes(i.s)).length;
  const units = Math.max(1, of(a)), each = of(b) / units;
  let na = 0, nb = 0;
  const box = { x0: A.x + 3, x1: A.x + A.w - 3, y0: FLOOR - AREA.a / A.w + 3, y1: FLOOR - 3 };
  return {
    made: [],
    ps: [
      ...crowd(a, box, 11).map((p) => ({ ...p, b: false, into: true, drop: false, unit: R.gone.includes(p.s) ? na++ : -1 })),
      ...crowd(b, { x0: B.x + 2, x1: B.x + B.w - 2, y0: FLOOR - AREA.b / B.w + 2, y1: FLOOR - 2 }, 23).map((p) => ({ ...p, b: true, into: false, drop: false, unit: R.gone.includes(p.s) ? Math.floor(nb++ / each) : -1 })),
    ],
  };
}

function step(m: Mixing, R: Rx, t: number, dt: number) {
  const v = pour(t), top = topOf(t > 0 ? v.left : AREA.b), gone = t > 0 ? 1 - v.left / AREA.b : 0;
  const inA = { x0: A.x + 3, x1: A.x + A.w - 3, y0: top + 3, y1: FLOOR - 3 };
  const other = m.ps.filter((p) => p.b);
  other.forEach((p, i) => {
    if (p.into || gone < (i + 0.6) / other.length) return;
    Object.assign(p, { into: true, drop: true, x: v.x - 8, y: v.y + 4, vx: -14, vy: 40 });
  });
  for (const p of m.ps) {
    if (!p.drop) continue;
    p.vy += 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.y > top + p.r + 6) { p.drop = false; p.vy = 45; }
  }
  // ions that can leave the solution find each other; the rest only swim
  if (t > 1) {
    for (let u = 0; u < 4; u++) {
      const g = m.ps.filter((p) => p.unit === u);
      if (g.length < 2 || g.some((p) => !p.into || p.drop)) continue;
      const x = g.reduce((s, p) => s + p.x, 0) / g.length, y = g.reduce((s, p) => s + p.y, 0) / g.length;
      const pull = 260 * Math.max(0.3, t - 1);
      let far = 0;
      for (const p of g) {
        const d = Math.hypot(p.x - x, p.y - y) || 1;
        far = Math.max(far, d);
        p.vx += (((x - p.x) / d) * pull - p.vx * 2) * dt; p.vy += (((y - p.y) / d) * pull - p.vy * 2) * dt;
      }
      if (far > 12.5 && t < DONE - 0.4) continue;
      m.ps = m.ps.filter((p) => p.unit !== u);
      R.products.forEach((pr, j) => m.made.push({ ...pr, x: x + (j ? 9 : R.products.length > 1 ? -9 : 0), y, vy: 0, at: t, slot: u }));
    }
  }
  const swim = m.ps.filter((p) => p.into && !p.drop), still = m.ps.filter((p) => !p.into);
  if (swim.length) stepGas(swim, dt, 24, () => inA);
  if (still.length && t === 0) stepGas(still, dt, 24, () => ({ x0: B.x + 2, x1: B.x + B.w - 2, y0: FLOOR - AREA.b / B.w + 2, y1: FLOOR - 2 }));
  for (const d of m.made) {
    const goal = d.kind === "ppt" ? FLOOR - 8 : d.kind === "gas" ? 34 + d.slot * 10 : d.y;
    const want = d.kind === "ppt" ? 34 : d.kind === "gas" ? (d.y > top ? -62 : -26) : 0;
    d.vy += (want - d.vy) * Math.min(1, dt * 5);
    d.y = d.kind === "ppt" ? Math.min(goal, d.y + d.vy * dt) : d.kind === "gas" ? Math.max(goal, d.y + d.vy * dt) : clamp(d.y + 6 * Math.sin(t * 2 + d.slot) * dt, top + 14, FLOOR - 14);
    const x = d.kind === "ppt" ? A.x + A.w / 2 + (d.slot - (d.n - 1) / 2) * 44 : A.x + 38 + d.slot * (d.kind === "gas" ? 62 : 37);
    d.x += (x - d.x) * Math.min(1, dt * 1.6);
  }
}

/** Loose flakes of a precipitate. */
const Flakes = ({ x, y, color }: { x: number; y: number; color: string }) => <g>{[[-10, 3], [10, 3], [-5, -2], [5, -3], [0, 4], [-15, 5], [15, 5]].map(([dx, dy], i) => <Ball key={i} x={x + dx} y={y + dy} r={5 - (i % 3) * 0.7} color={color} />)}</g>;

function Exchange({ spec, lang }: SimProps) {
  const ids = list(spec.opts.set, spec.args.length ? spec.args : Object.keys(EXCHANGE)).filter((k) => EXCHANGE[k]);
  const [id, setId] = useState(ids[0] ?? "barium");
  const R = EXCHANGE[id];
  const clock = useClock({ until: 6 });
  const [sim, setSim] = useState(() => start(R));
  const [, setTick] = useState(0);
  const t = clock.t, mixed = t > 0, over = t >= DONE;
  useFrames(clock.playing || !reducedMotion(), (dt) => {
    step(sim, R, t, dt);
    setTick((n) => (n + 1) % 1e6);
  });
  const kinds = new Set(R.products.map((x) => x.kind));
  const again = (n: string) => { setId(n); setSim(start(EXCHANGE[n])); clock.reset(); };
  const v = pour(t), left = mixed ? v.left : AREA.b, top = topOf(left), liquid = tilted(B.w, B.h, v.th, left);
  const spent = 1 - sim.ps.filter((p) => p.unit >= 0).length / Math.max(1, expand(R.ia, R.na).concat(expand(R.ib, R.nb)).filter((i) => R.gone.includes(i.s)).length);
  const blue = LIQUID[id], tint = (k: number) => (blue ? `color-mix(in srgb, ${blue} ${Math.round(k * 100)}%, #cfeafa)` : "#cfeafa");
  // the ions still in the tilted beaker keep together in what is left of its liquid
  const inB = (p: Ion) => {
    if (!mixed) return [p.x, p.y];
    const c = Math.cos(v.th), s = Math.sin(v.th), lx = p.x - B.x - B.w, ly = p.y - B.y;
    const pts = liquid.pts.length ? liquid.pts : [[0, 0] as const], mx = pts.reduce((q, a) => q + a[0], 0) / pts.length, my = pts.reduce((q, a) => q + a[1], 0) / pts.length;
    const k = (left / AREA.b) * (1 - 0.25 * Math.sin(Math.min(1.57, v.th)));
    const w0 = -B.w / 2, h0 = B.h - 33, x = -(lx + B.w) - w0, y = ly - h0; // the lip is on the left, so the picture is mirrored
    return [v.x - (mx + (x * c - y * s) * k), v.y + my + (x * s + y * c) * k];
  };
  return (
    <ArtFrame kind="experiment" title={L(W.ex, lang)} body={spec.body || L(W.exHint, lang)}>
      <Stage w={320} h={220} label={L(W.ex, lang)}>
        <Bench y={FLOOR - 2} h={26} />
        <Beaker {...A} level={(FLOOR - top) / A.h} color={tint(1 - spent)}>
          {kinds.has("gas") && t > 1.4 && t < 5 ? <Bubbles x={A.x + 10} y={top} w={A.w - 20} h={FLOOR - top - 6} n={12} p={(t * 0.9) % 1} r={3} /> : null}
          {sim.ps.filter((p) => p.into).map((p, i) => <Atom key={i} x={p.x} y={p.y} r={p.r} c={p.col} label={p.s} />)}
          {sim.made.filter((d) => d.kind !== "gas").map((d, i) => d.kind === "ppt" ? (
            <g key={i}><Flakes x={d.x} y={d.y} color={d.color} /><text x={d.x} y={d.y - 9} textAnchor="middle" className="sim-tag" style={{ fontSize: 8.5 }}>{d.f}</text></g>
          ) : <g key={i}><Molec f="H2O" x={d.x} y={d.y} a={t + d.slot} k={1.5} /><text x={d.x} y={d.y + 17} textAnchor="middle" className="sim-tag" style={{ fontSize: 8 }}>H₂O</text></g>)}
        </Beaker>
        {mixed && t > 0.6 && left > 30 && t < 1.7 ? <path d={`M${v.x + 3},${v.y} Q${v.x - 7},${v.y + 1} ${v.x - 9},${top}`} fill="none" stroke={blue ? "#cfeafa" : "#a9d8f2"} strokeWidth="5" strokeLinecap="round" /> : null}
        {t > 2.45 ? <Beaker {...B} level={0} /> : mixed ? <Pouring x={v.x} y={v.y} w={B.w} h={B.h} th={v.th} area={left} color="#cfeafa" flip /> : <Beaker {...B} level={0.79} color="#cfeafa" />}
        {sim.ps.filter((p) => !p.into).map((p, i) => { const [x, y] = inB(p); return <Atom key={i} x={x} y={y} r={p.r} c={p.col} label={p.s} />; })}
        {sim.made.filter((d) => d.kind === "gas").map((d, i) => (
          <g key={i}><circle cx={d.x} cy={d.y} r="14" fill="#fff" fillOpacity="0.55" stroke="#94a3b8" /><Molec f={d.f === "CO₂" ? "CO2" : "NH3"} x={d.x} y={d.y} a={0.5 * Math.sin(t * 2 + d.slot)} /><Tag x={d.x + 18} y={d.y + 3.5} anchor="start">{d.f}</Tag></g>
        ))}
        <Tag x={A.x + A.w / 2} y={213}>{mixed ? `${R.a} + ${R.b}` : R.a}</Tag>
        {mixed ? null : <Tag x={B.x + B.w / 2} y={213}>{R.b}</Tag>}
      </Stage>
      <div className="art-row">
        <button type="button" className="art-btn is-primary" onClick={() => (mixed ? again(id) : clock.setPlaying(true))}>
          {L(mixed ? W.again : W.mix, lang)}
        </button>
      </div>
      {over ? (
        <>
          <EqList items={[[L(W.molecular, lang), R.mol], [L(W.full, lang), R.full], [L(W.short, lang), R.short, "#4f46e5"]]} />
          <Note tone={R.products.length ? "good" : undefined}>
            {R.products.length ? `${L(kinds.has("ppt") ? W.ppt : kinds.has("gas") ? W.gas : W.water, lang)} ${L(W.spect, lang)}` : L(W.none, lang)}
          </Note>
        </>
      ) : null}
      {ids.length > 1 ? (
        <div className="art-chips">
          {ids.map((n) => <button key={n} type="button" className={cn("art-chip", n === id && "is-active")} onClick={() => again(n)}>{EXCHANGE[n].a} + {EXCHANGE[n].b}</button>)}
        </div>
      ) : null}
    </ArtFrame>
  );
}

type Sol = { f: string; type: "strong" | "weak" | "non"; ions: Array<[string, string]>; eq: string; color?: string };
export const SOLUTES: Record<string, Sol> = {
  NaCl: { f: "NaCl", type: "strong", ions: [["Na⁺", C.Na], ["Cl⁻", C.Cl]], eq: "NaCl → Na⁺ + Cl⁻" },
  HCl: { f: "HCl", type: "strong", ions: [["H⁺", C.H], ["Cl⁻", C.Cl]], eq: "HCl → H⁺ + Cl⁻" },
  NaOH: { f: "NaOH", type: "strong", ions: [["Na⁺", C.Na], ["OH⁻", C.OH]], eq: "NaOH → Na⁺ + OH⁻" },
  CuSO4: { f: "CuSO₄", type: "strong", ions: [["Cu²⁺", C.Cu], ["SO₄²⁻", C.SO4]], eq: "CuSO₄ → Cu²⁺ + SO₄²⁻", color: "#93c5fd" },
  CH3COOH: { f: "CH₃COOH", type: "weak", ions: [["H⁺", C.H], ["Ac⁻", "#16a34a"]], eq: "CH₃COOH ⇄ CH₃COO⁻ + H⁺" },
  sugar: { f: "C₁₂H₂₂O₁₁", type: "non", ions: [], eq: "—" },
};

function Dissolve({ spec, lang }: SimProps) {
  const ids = list(spec.opts.set, Object.keys(SOLUTES)).filter((k) => SOLUTES[k]);
  const [id, setId] = useState(ids[0] ?? "NaCl");
  const [on, setOn] = useState(false);
  const p = useLoop(3);
  const S = SOLUTES[id];
  const units = 8;
  const split = S.type === "strong" ? units : S.type === "weak" ? 1 : 0;
  const glow = on ? split / units : 0;
  const box = { x0: 98, x1: 222, y0: 92, y1: 180 };
  const make = (n: string) => {
    const Q = SOLUTES[n], whole = Q.type === "strong" ? 0 : Q.type === "weak" ? units - 1 : units;
    return crowd([...Array.from({ length: units - whole }, () => Q.ions.map(([s, c]) => ({ s, c }))).flat(), ...Array.from({ length: whole }, () => ({ s: Q.type === "non" ? "sugar" : "AcH", c: "#94a3b8" }))], box, 5);
  };
  const [ps, setPs] = useState(() => make(id));
  const [, setTick] = useState(0);
  useFrames(!reducedMotion(), (dt) => {
    // the field pulls the positive ions to the cathode and the negative ones to the anode
    if (on) for (const q of ps) q.vx += (q.s.includes("⁺") ? -1 : q.s.includes("⁻") ? 1 : 0) * 70 * dt;
    stepGas(ps, dt, 26, () => box);
    setTick((n) => (n + 1) % 1e6);
  });
  // electrons run from the anode through the lamp to the battery and on to the cathode
  const wire = (q: number) => { const d = q * 188; return d < 20 ? [234, 38 - d] : d < 168 ? [234 - (d - 20), 18] : [86, 18 + d - 168]; };
  return (
    <ArtFrame kind="experiment" title={L(W.dis, lang)} body={spec.body || L(W.disHint, lang)}>
      <Stage w={320} h={200} label={L(W.dis, lang)}>
        <Bench y={188} h={12} />
        <path d="M86,44 L86,18 L148,18 M172,18 L234,18 L234,44" fill="none" stroke="#475569" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="148" y1="18" x2={on ? 172 : 169} y2={on ? 18 : 6} stroke="#475569" strokeWidth="2.6" strokeLinecap="round" style={{ transition: "all 200ms ease" }} />
        <circle cx="148" cy="18" r="2.6" fill="#1e293b" /><circle cx="172" cy="18" r="2.6" fill="#1e293b" />
        <Block x={104} y={12} w={14} h={12} color="#334155" lit="bar" rx={2} /><Block x={118} y={12} w={14} h={12} color="#e11d48" lit="bar" rx={2} /><Block x={132} y={15} w={3} h={6} color="#cbd5e1" />
        <text x="111" y="21.5" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">−</text><text x="125" y="21.5" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">+</text>
        {glow ? Array.from({ length: 9 }, (_, i) => { const [x, y] = wire((p * (glow > 0.5 ? 2 : 1) + i / 9) % 1); return <g key={i} opacity={x > 101 && x < 137 ? 0 : 1}>{electron(x, y, 2.6)}</g>; }) : null}
        {glow ? <Glow x={204} y={19} r={16 + glow * 26} opacity={0.4 + glow * 0.6} /> : null}
        <circle cx="204" cy="18" r="13" fill={glow ? `rgba(253,224,71,${0.2 + glow * 0.7})` : "#eef2f7"} /><circle cx="204" cy="18" r="13" fill="url(#mat-glass)" stroke="#64748b" strokeWidth="1.4" />
        <path d="M191,18 L198,18 L199.5,11 L202,20 L204,11 L206,20 L208.5,11 L210,18 L217,18" fill="none" stroke={glow > 0.5 ? "#fff" : glow ? "#ea580c" : "#64748b"} strokeWidth="1.4" strokeLinejoin="round" />
        <Beaker x={60} y={62} w={200} h={126} level={0.82} color={S.color ?? "#cfeafa"}>
          <Block x={82} y={42} w={8} h={130} color="#475569" lit="rod" rx={1.5} /><Block x={230} y={42} w={8} h={130} color="#475569" lit="rod" rx={1.5} />
          {ps.map((q, i) => <Atom key={i} x={q.x} y={q.y} r={q.r} c={q.col} label={q.s === "sugar" ? L(W.sugar, lang) : q.s} />)}
        </Beaker>
        <text x={78} y={54} textAnchor="end" className="sim-small">− {L(W.cathode, lang)}</text>
        <text x={242} y={54} className="sim-small">+ {L(W.anode, lang)}</text>
      </Stage>
      <Toggle on={on} label={L(W.current, lang)} onChange={setOn} />
      <EqList items={[[L(W.type, lang), L(W[S.type], lang), S.type === "strong" ? "#16a34a" : S.type === "weak" ? "#d97706" : "#64748b"], [L(W.eq, lang), S.eq]]} />
      <div className="art-chips">
        {ids.map((n) => <button key={n} type="button" className={cn("art-chip", n === id && "is-active")} onClick={() => { setId(n); setPs(make(n)); }}>{n === "sugar" ? L(W.sugar, lang) : SOLUTES[n].f}</button>)}
      </div>
    </ArtFrame>
  );
}
