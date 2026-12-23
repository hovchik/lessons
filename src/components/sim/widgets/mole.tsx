"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import { list } from "@/lib/art/spec";
import { BY_SYMBOL, parseFormula } from "@/lib/sim/elements";
import { CPK } from "@/lib/sim/molecule";
import { cn } from "@/lib/utils";
import type { SimProps } from "../sim-block";
import { chemText } from "../chem-draw";
import { Choice, Note, Readouts, Slider, Stage, fmt, useLoop } from "../kit";
import { L, t, un } from "../labels";
import { Block, Shadow } from "../mech/draw";
import { Bench, Glass, Surface, TAU } from "./flame";

const W = {
  mass: t("Relative molecular mass and composition", "Հարաբերական մոլեկուլային զանգված և բաղադրություն", "Относительная молекулярная масса и состав"),
  massHint: t(
    "Mr is the sum of the relative atomic masses of all atoms in the formula. The mass fraction of an element is the share of Mr that its atoms bring: w = n·Ar / Mr.",
    "Mr-ը բանաձևի բոլոր ատոմների հարաբերական ատոմային զանգվածների գումարն է։ Տարրի զանգվածային բաժինը Mr-ի այն մասն է, որը բերում են նրա ատոմները․ w = n·Ar / Mr։",
    "Mr равна сумме относительных атомных масс всех атомов в формуле. Массовая доля элемента — это часть Mr, которую дают его атомы: w = n·Ar / Mr.",
  ),
  amount: t("Experiment: one mole", "Փորձ․ մեկ մոլ", "Опыт: один моль"),
  amountHint: t(
    "A mole is 6.02·10²³ particles. Its mass in grams equals Mr, and one mole of any gas takes 22.4 L at normal conditions. Change the amount and compare substances.",
    "Մոլը 6,02·10²³ մասնիկ է։ Նրա զանգվածը գրամներով հավասար է Mr-ին, իսկ ցանկացած գազի մեկ մոլը նորմալ պայմաններում զբաղեցնում է 22,4 լ։ Փոխի՛ր քանակը և համեմատի՛ր նյութերը։",
    "Моль — это 6,02·10²³ частиц. Его масса в граммах равна Mr, а моль любого газа при нормальных условиях занимает 22,4 л. Меняй количество и сравнивай вещества.",
  ),
  n: t("Amount n", "Քանակ n", "Количество n"),
  m: t("Mass m = n·M", "Զանգված m = n·M", "Масса m = n·M"),
  N: t("Particles N = n·Nₐ", "Մասնիկներ N = n·Nₐ", "Частиц N = n·Nₐ"),
  V: t("Volume V = n·22.4", "Ծավալ V = n·22,4", "Объём V = n·22,4"),
  M: t("Molar mass M", "Մոլային զանգված M", "Молярная масса M"),
  gas: t("Every gas balloon has the same volume for the same amount, but they weigh differently.", "Նույն քանակի դեպքում գազով բոլոր փուչիկներն ունեն նույն ծավալը, բայց տարբեր զանգված։", "При одинаковом количестве все шарики с газом одного объёма, но весят по-разному."),
  solid: t("Solids and liquids have no common molar volume: compare the heaps.", "Պինդ և հեղուկ նյութերն ընդհանուր մոլային ծավալ չունեն․ համեմատի՛ր կույտերը։", "У твёрдых веществ и жидкостей нет общего молярного объёма: сравни кучки."),
  gasK: t("gases", "գազեր", "газы"),
  solidK: t("solids and liquids", "պինդ և հեղուկ", "твёрдые и жидкие"),
};

const ar = (s: string) => (s === "Cl" ? 35.5 : Math.round(BY_SYMBOL[s].mass));
export const mr = (f: string) => Object.entries(parseFormula(f) ?? {}).reduce((a, [s, n]) => a + ar(s) * n, 0);
const tint = (s: string) => (s === "H" ? "#94a3b8" : CPK[s] ?? "#a78bfa");

const MASS_SET = ["H2O", "CO2", "NaCl", "H2SO4", "CaCO3", "Fe2O3", "CuSO4", "NH4NO3", "C6H12O6", "Ca3(PO4)2"];

export default function Mole({ spec, lang }: SimProps) {
  if (spec.opts.mode === "amount") return <Amount spec={spec} lang={lang} />;
  return <Mass spec={spec} lang={lang} />;
}

function Mass({ spec, lang }: SimProps) {
  const set = list(spec.opts.set, spec.args.length ? spec.args : MASS_SET).filter((f) => parseFormula(f));
  const [f, setF] = useState(set[0] ?? "H2O");
  const comp = Object.entries(parseFormula(f) ?? {});
  const M = mr(f);
  let x = 20;
  return (
    <ArtFrame kind="look" title={L(W.mass, lang)} body={spec.body || L(W.massHint, lang)}>
      <p className="sim-question" style={{ textAlign: "center" }}>
        Mr({chemText(f)}) = {comp.map(([s, n]) => (n > 1 ? `${n}·${fmt(ar(s), 1, lang)}` : fmt(ar(s), 1, lang))).join(" + ")} = {fmt(M, 1, lang)}
      </p>
      <Stage w={320} h={70} label={L(W.mass, lang)}>
        {comp.map(([s, n]) => {
          const w = (ar(s) * n * 280) / M;
          const x0 = x;
          x += w;
          return (
            <g key={s}>
              <Block x={x0} y={8} w={Math.max(w - 1, 0.5)} h={30} rx={4} color={tint(s)} lit="bar" />
              {w > 26 ? <text x={x0 + w / 2} y={28} textAnchor="middle" style={{ fontSize: 12, fontWeight: 900 }} fill="#fff">{s}</text> : null}
              {w > 34 ? <text x={x0 + w / 2} y={56} textAnchor="middle" className="sim-small">{fmt((ar(s) * n * 100) / M, 1, lang)}%</text> : null}
            </g>
          );
        })}
      </Stage>
      <Readouts items={comp.map(([s, n]) => [`w(${s})`, `${fmt((ar(s) * n * 100) / M, 1, lang)}%`, tint(s)])} />
      <div className="art-chips">
        {set.map((n) => <button key={n} type="button" className={cn("art-chip", n === f && "is-active")} onClick={() => setF(n)}>{chemText(n)}</button>)}
      </div>
    </ArtFrame>
  );
}

const GASES = ["H2", "He", "CH4", "N2", "O2", "CO2"];
const GAS_COLOR: Record<string, string> = { H2: "#93c5fd", He: "#f9a8d4", CH4: "#86efac", N2: "#a5b4fc", O2: "#fca5a5", CO2: "#94a3b8" };
const SOLIDS = ["H2O", "NaCl", "Fe", "S", "CaCO3", "C12H22O11"];
const DENSITY: Record<string, number> = { H2O: 1, NaCl: 2.16, Fe: 7.87, S: 2.07, CaCO3: 2.71, C12H22O11: 1.59 };

const BALLOON_AIR = 28; // gases lighter than air (about 29 g/mol) lift the balloon
/** Places of the solids on the table: the sugar heap needs most room. */
const SOLID_X = [26, 70, 114, 158, 210, 276];

function Balloon({ x, r, c, up, s, children }: { x: number; r: number; c: string; up: boolean; s: number; children: React.ReactNode }) {
  const cy = up ? 104 - r : 137 - r, rx = r * 0.88;
  const d = `M${x},${cy + r} C${x - rx * 0.6},${cy + r * 0.8} ${x - rx},${cy + r * 0.3} ${x - rx},${cy - r * 0.15} A${rx},${r * 0.85} 0 0 1 ${x + rx},${cy - r * 0.15} C${x + rx},${cy + r * 0.3} ${x + rx * 0.6},${cy + r * 0.8} ${x},${cy + r} Z`;
  return (
    <g>
      <Shadow x={x} y={141} r={r * 0.8} height={up ? 36 : 0} />
      <g transform={up ? `rotate(${(2.2 * Math.sin(s)).toFixed(2)} ${x} 140)` : undefined}>
        {up ? <path d={`M${x},106 Q${x + 3},122 ${x},139`} fill="none" stroke="#64748b" strokeWidth="1" /> : null}
        <path d={d} fill={c} opacity="0.92" /><path d={d} fill="url(#lit-ball)" /><path d={`M${x - 2.6},${cy + r + 3} L${x},${cy + r - 0.5} L${x + 2.6},${cy + r + 3} Z`} fill={c} stroke="#475569" strokeWidth="0.4" />
        <text x={x} y={cy + 2} textAnchor="middle" className="sim-tag">{children}</text>
      </g>
      {up ? <Block x={x - 4} y={136} w={8} h={5} color="#64748b" rx={1} /> : null}
    </g>
  );
}

/** One solid on the table, drawn to scale: `v` is its volume in cm³. */
function Lump({ f, x, v }: { f: string; x: number; v: number }) {
  const y = 141, a = 3 * Math.cbrt(v), r = 1.11 * a, h = r * 0.7;
  if (f === "H2O") {
    const top = y - 3 - (v * 27) / 113;
    return <g><Shadow x={x} y={y} r={13} /><rect x={x - 6} y={top} width="12" height={y - 3 - top} fill="#7dc4ee" opacity="0.85" /><Surface x={x} y={top} r={6} color="#7dc4ee" /><Glass d={`M${x - 8},${y - 38} L${x - 6},${y - 35} V${y - 3} H${x + 6} V${y - 35}`} /><Block x={x - 10} y={y - 3} w={20} h={3} color="#cbd8e6" lit="bar" stroke="#8294ab" rx={1} /></g>;
  }
  if (f === "Fe") {
    const q = a * 0.4, x0 = x - a / 2 - q / 2, y0 = y - a;
    return <g><Shadow x={x} y={y} r={a} /><Block x={x0} y={y0} w={a} h={a} color="#78818f" /><polygon points={`${x0},${y0} ${x0 + q},${y0 - q * 0.7} ${x0 + a + q},${y0 - q * 0.7} ${x0 + a},${y0}`} fill="#b3bbc7" /><polygon points={`${x0 + a},${y0} ${x0 + a + q},${y0 - q * 0.7} ${x0 + a + q},${y - q * 0.7} ${x0 + a},${y}`} fill="#4b5563" /></g>;
  }
  const c = f === "S" ? "#f2cf2a" : f === "CaCO3" ? "#dcd6c8" : "#f1f5f9";
  const d = f === "CaCO3" ? `M${x - r},${y} L${x - r * 0.8},${y - h * 0.6} L${x - r * 0.3},${y - h} L${x + r * 0.35},${y - h * 0.9} L${x + r * 0.85},${y - h * 0.45} L${x + r},${y} Z`
    : `M${x - r},${y} Q${x - r * 0.5},${y - h * 0.45} ${x - r * 0.18},${y - h * 0.94} Q${x},${y - h * 1.06} ${x + r * 0.18},${y - h * 0.94} Q${x + r * 0.5},${y - h * 0.45} ${x + r},${y} Z`;
  return (
    <g>
      <Shadow x={x} y={y} r={r} /><path d={d} fill={c} /><path d={d} fill="url(#lit-face)" stroke="#94a3b8" strokeWidth="0.6" />
      {f === "CaCO3" ? <path d={`M${x - r * 0.3},${y - h} L${x - r * 0.1},${y - h * 0.4} L${x + r * 0.85},${y - h * 0.45} M${x - r * 0.1},${y - h * 0.4} L${x - r * 0.3},${y}`} fill="none" stroke="#8b8573" strokeWidth="0.7" />
        : Array.from({ length: 16 }, (_, i) => { const u = ((i * 0.618) % 1) * 2 - 1, w = ((i * 0.38) % 1) * (1 - Math.abs(u)); return <rect key={i} x={x + u * r * 0.85 - 0.8} y={y - 1.8 - w * h * 0.8} width="1.6" height="1.6" fill={f === "S" ? "#fdf0a0" : "#fff"} stroke="#94a3b8" strokeWidth="0.25" />; })}
    </g>
  );
}

function Amount({ spec, lang }: SimProps) {
  const [kind, setKind] = useState<"gas" | "solid">(spec.opts.kind === "solid" ? "solid" : "gas");
  const [n, setN] = useState(1);
  const subs = kind === "gas" ? GASES : SOLIDS;
  const [sel, setSel] = useState(kind === "gas" ? "O2" : "H2O");
  const cur = subs.includes(sel) ? sel : subs[0];
  const M = mr(cur);
  const p = useLoop(5);
  const maxM = Math.max(...subs.map(mr));
  return (
    <ArtFrame kind="experiment" title={L(W.amount, lang)} body={spec.body || L(W.amountHint, lang)}>
      <Stage w={320} h={172} label={L(W.amount, lang)}>
        <Bench y={138} h={34} />
        {subs.map((s, i) => {
          const gas = kind === "gas", cx = gas ? 30 + i * 52 : SOLID_X[i], v = (n * mr(s)) / (DENSITY[s] ?? 1);
          return (
            <g key={s} opacity={s === cur ? 1 : 0.6}>
              {gas ? <Balloon x={cx} r={15 * Math.cbrt(n)} c={GAS_COLOR[s]} up={mr(s) < BALLOON_AIR} s={TAU * p + i}>{chemText(s)}</Balloon> : <Lump f={s} x={cx} v={v} />}
              <text x={cx} y={154} textAnchor="middle" className="sim-small">{gas ? `${fmt(n * mr(s), 1, lang)} ${un("g", lang)}` : chemText(s)}</text>
              {gas ? null : <text x={cx} y={166} textAnchor="middle" className="sim-small">{fmt(v, 0, lang)} {un("cm3", lang)}</text>}
            </g>
          );
        })}
        <Block x={6} y={6} w={(M / maxM) * 120} h={8} rx={4} color="#a78bfa" lit="bar" />
        <text x={8} y={26} className="sim-small">M({chemText(cur)}) = {fmt(M, 1, lang)} {un("gmol", lang)}</text>
      </Stage>
      <Slider label={L(W.n, lang)} value={n} min={0.5} max={4} step={0.5} unit={un("mol", lang)} lang={lang} onChange={setN} />
      <Readouts
        items={[
          [L(W.M, lang), `${fmt(M, 1, lang)} ${un("gmol", lang)}`],
          [L(W.m, lang), `${fmt(n * M, 1, lang)} ${un("g", lang)}`, "#4f46e5"],
          [L(W.N, lang), `${fmt(n * 6.02, 2, lang)}·10²³`],
          ...(kind === "gas" ? [[L(W.V, lang), `${fmt(n * 22.4, 1, lang)} ${un("L", lang)}`, "#0891b2"] as [string, string, string]] : []),
        ]}
      />
      <Note>{L(kind === "gas" ? W.gas : W.solid, lang)}</Note>
      <Choice value={kind} options={[["gas", L(W.gasK, lang)], ["solid", L(W.solidK, lang)]]} onChange={setKind} />
      <div className="art-chips">
        {subs.map((s) => <button key={s} type="button" className={cn("art-chip", s === cur && "is-active")} onClick={() => setSel(s)}>{chemText(s)}</button>)}
      </div>
    </ArtFrame>
  );
}
