"use client";

import type { ReactNode } from "react";
import { CPK } from "@/lib/sim/molecule";
import { Arrow } from "../kit";
import { L, t } from "../labels";
import { Atom, Beaker, Bench, Bond, Bubbles, Burner, Drip, Fire, Flask, Glass, Molec, Pouring, Surface, TAU, tilted } from "../widgets/flame";
import { Ball, Block, ease, electron, Glow, scatter, Shadow, Tag } from "./draw";
import type { Mech } from "./types";

/* ---------------- shared pieces ---------------- */

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** A one-time action between the phases a and b. */
export const seg = (p: number, a: number, b: number) => ease(((p - a) / (b - a)) * 0.75);
export const blend = (a: string, b: string, k: number) => `color-mix(in srgb, ${b} ${Math.round(k * 100)}%, ${a})`;
/** Points scattered over a box without touching: one in each cell of a grid. */
export function spread(n: number, x: number, y: number, w: number, h: number, seed = 1) {
  const cols = Math.max(1, Math.round(Math.sqrt((n * w) / h))), rows = Math.ceil(n / cols);
  return scatter(n, 0, 0, 1, 1, seed).map((d, i) => ({ x: x + (((i % cols) + 0.2 + d.x * 0.6) * w) / cols, y: y + ((Math.floor(i / cols) + 0.2 + d.y * 0.6) * h) / rows }));
}
/** The restless motion of particle `k` in a liquid; the same at p = 0 and p = 1. */
export const jig = (p: number, k: number, r = 3) => ({ x: r * (Math.sin(TAU * p + k * 2.4) + 0.5 * Math.sin(TAU * 3 * p + k * 1.3)) - r * (Math.sin(k * 2.4) + 0.5 * Math.sin(k * 1.3)), y: r * (Math.cos(TAU * p + k * 1.7) + 0.5 * Math.sin(TAU * 2 * p + k * 3.1)) - r * (Math.cos(k * 1.7) + 0.5 * Math.sin(k * 3.1)) });

const NA = CPK.Na, CL = CPK.Cl, CU2 = "#2563eb", CU = CPK.Cu;
const el = (n: number) => (n ? Array.from({ length: n }, (_, k) => k) : []);

/** Steam: puffs that rise, swell and thin out. */
export function Steam({ x, y, w = 40, h = 50, p, n = 6 }: { x: number; y: number; w?: number; h?: number; p: number; n?: number }) {
  return <g>{el(n).map((k) => { const q = (p + k / n) % 1; return <circle key={k} cx={x + (((k * 5) % n) / n - 0.4) * w + Math.sin(q * 5 + k) * 5} cy={y - h * q} r={3 + 7 * q} fill="#a9bccf" opacity={0.42 * (1 - q) * Math.min(1, q * 6)} />; })}</g>;
}

/** A glass funnel with a paper cone; `level` is the liquid in it. The stem ends 80 below the rim. */
function Funnel({ x, y, level = 0, color = "#d8c49c", children }: { x: number; y: number; level?: number; color?: string; children?: ReactNode }) {
  const tip = y + 42, top = tip - 34 * level, half = 27 * level;
  return (
    <g>
      <ellipse cx={x} cy={y} rx="37" ry="4.5" fill="#fff" stroke="#8294ab" />
      <path d={`M${x - 31},${y + 1} Q${x},${y - 6} ${x + 31},${y + 1} L${x},${tip + 2} Z`} fill="#efe3c4" />
      <path d={`M${x - 31},${y + 1} Q${x},${y + 8} ${x + 31},${y + 1} L${x},${tip + 2} Z`} fill="#fdf8ea" stroke="#d5c392" strokeWidth="0.8" />
      <path d={`M${x},${tip} L${x + 11},${y + 4}`} stroke="#d5c392" strokeWidth="0.8" />
      {level > 0.02 ? (
        <g>
          <path d={`M${x - half},${top} L${x},${tip} L${x + half},${top} Z`} fill={color} opacity="0.85" />
          <Surface x={x} y={top} r={half} color={color} />
        </g>
      ) : null}
      {children}
      <Glass d={`M${x - 38},${y} L${x - 4.5},${y + 46} L${x - 4.5},${y + 80} L${x + 4.5},${y + 76} L${x + 4.5},${y + 46} L${x + 38},${y}`} />
    </g>
  );
}

/** Grain `k` of the sand lying in the tip of a paper cone. */
function coneGrain(k: number, x: number, tip: number) {
  const row = Math.floor((Math.sqrt(8 * k + 1) - 1) / 2), i = k - (row * (row + 1)) / 2;
  return { x: x + (i - row / 2) * 4.3, y: tip - 4 - row * 3.7 - ((k * 7) % 3) * 0.5 };
}
const Grain = ({ x, y, k }: { x: number; y: number; k: number }) => <circle cx={x} cy={y} r="2.2" fill={["#c99a4a", "#b5853a", "#dcb469"][k % 3]} stroke="#7c5a22" strokeWidth="0.4" />;

function Stand({ x, y, to, arm }: { x: number; y: number; to: number; arm: number }) {
  return (
    <g>
      <Shadow x={x - 8} y={to} r={24} />
      <Block x={x - 28} y={to - 5} w={36} h={5} color="#475569" rx={1.5} />
      <Block x={x - 2} y={y} w={4} h={to - y - 4} color="#a8b3c2" lit="rod" />
      <Block x={Math.min(arm, x)} y={y + 19} w={Math.abs(x - arm)} h={3} color="#64748b" lit="bar" />
      <Block x={x - 4} y={y + 16} w={8} h={9} color="#475569" rx={1.5} />
    </g>
  );
}

/* ---------------- filtration ---------------- */

const FX = 176, FY = 64;

const filtration: Mech = {
  title: t("Filtration step by step", "Զտում քայլ առ քայլ", "Фильтрование шаг за шагом"),
  caps: [
    t("A mixture of sand and water: sand does not dissolve, so it can be held back by a filter.", "Ավազի և ջրի խառնուրդ․ ավազը չի լուծվում, ուստի այն կարելի է պահել զտիչով։", "Смесь песка и воды: песок не растворяется, поэтому его можно задержать фильтром."),
    t("Pour the mixture slowly down a glass rod into a funnel lined with filter paper.", "Խառնուրդը դանդաղ լցրո՛ւ ապակե ձողի երկայնքով զտիչ թղթով ձագարի մեջ։", "Медленно лей смесь по стеклянной палочке в воронку с бумажным фильтром."),
    t("Water passes through the tiny pores of the paper. Grains of sand are too big and stay behind.", "Ջուրն անցնում է թղթի մանր ծակոտիներով։ Ավազահատիկները շատ մեծ են և մնում են։", "Вода проходит через мелкие поры бумаги. Песчинки слишком крупные и остаются."),
    t("The clear liquid below is the filtrate; the sand on the paper is the residue.", "Ներքևում հավաքված պարզ հեղուկը ֆիլտրատն է, թղթի վրա մնացած ավազը՝ նստվածքը։", "Прозрачная жидкость внизу — фильтрат, песок на бумаге — осадок."),
  ],
  draw: (i, p, lang) => {
    const w = 50, h = 64, area = w * h * 0.7, th = (seg(p, 0.18, 0.95) * 91 * Math.PI) / 180;
    const f = i === 1 ? 1 - tilted(w, h, th, area).area / area : i > 1 ? 1 : 0;
    const go = seg(p, 0, 0.2), k = ease(p);
    const level = i === 1 ? 0.85 * f : i === 2 ? lerp(0.85, 0.12, k) : i === 3 ? lerp(0.12, 0, k) : 0;
    const got = i === 1 ? 0.16 * f : i === 2 ? lerp(0.16, 0.5, k) : i === 3 ? 0.5 : 0;
    const grains = 28;
    const bottom = (n: number) => ({ x: 4 + (n % 10) * 4.5 + (Math.floor(n / 10) % 2) * 2, y: h - 3.5 - Math.floor(n / 10) * 3.6 });
    return (
      <g>
        <Bench y={204} h={16} />
        <Stand x={232} y={62} to={206} arm={FX} />
        <Beaker x={142} y={136} w={68} h={71} level={got} color="#8fd3f5" />
        <Funnel x={FX} y={FY} level={level} color={i < 2 ? "#d8c49c" : blend("#d8c49c", "#cfe3ea", i === 2 ? k : 1)}>
          {el(grains).map((n) => ((n + 1) / grains <= f ? <Grain key={n} k={n} {...coneGrain(n, FX, FY + 42)} /> : null))}
        </Funnel>
        {f > 0.1 ? <Drip x={FX + 1} y0={FY + 78} y1={206 - 69 * got} p={p} n={i === 3 ? 1 : 3} color="#5fbdec" /> : null}
        {i === 0 ? (
          <Beaker x={28} y={142} w={w} h={h} level={0.7} color="#d8c49c">
            {el(grains).map((n) => { const g = bottom(n); return <Grain key={n} k={n} x={28 + g.x} y={142 + g.y} />; })}
          </Beaker>
        ) : null}
        {i === 1 ? (
          <g>
            <line x1="154" y1="26" x2="170" y2="94" stroke="#a9b8ca" strokeWidth="4" strokeLinecap="round" />
            <line x1="153.5" y1="26" x2="169.5" y2="94" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
            {f > 0.01 && f < 0.97 ? <path d={`M150,53 Q158,54 161,62 L${lerp(170, 172, f)},${FY + 42 - 34 * level}`} fill="none" stroke="#cdb482" strokeWidth={2 + Math.sin(TAU * 5 * p) * 0.4} strokeLinecap="round" /> : null}
            <Pouring x={lerp(78, 150, go)} y={lerp(142, 53, go)} w={w} h={h} th={th} area={area} color="#d8c49c">
              <g transform={`rotate(${(th * 180) / Math.PI})`}>
                {el(grains).map((n) => { const g = bottom(n); return (grains - n) / grains > f ? <Grain key={n} k={n} x={g.x - w} y={g.y} /> : null; })}
              </g>
            </Pouring>
          </g>
        ) : null}
        {i === 3 ? (
          <g>
            <Arrow x1={242} y1={102} x2={186} y2={98} color="#a16207" width={2} />
            <Tag x={246} y={106} anchor="start" color="#a16207">{L(t("residue", "նստվածք", "осадок"), lang)}</Tag>
            <Arrow x1={242} y1={184} x2={206} y2={184} color="#0284c7" width={2} />
            <Tag x={246} y={188} anchor="start" color="#0284c7">{L(t("filtrate", "ֆիլտրատ", "фильтрат"), lang)}</Tag>
          </g>
        ) : <Tag x={216} y={48} anchor="start">{L(t("filter paper", "զտիչ թուղթ", "фильтр"), lang)}</Tag>}
      </g>
    );
  },
};

/* ---------------- distillation ---------------- */

const distillation: Mech = {
  title: t("Distillation step by step", "Թորում քայլ առ քայլ", "Перегонка шаг за шагом"),
  caps: [
    t("Salt water is heated in a flask. Salt and water boil at very different temperatures.", "Աղաջուրը տաքացվում է կոլբայում։ Աղը և ջուրը եռում են շատ տարբեր ջերմաստիճաններում։", "Солёную воду нагревают в колбе. Соль и вода кипят при очень разных температурах."),
    t("At 100 °C the water boils. Its vapour rises and goes into the condenser; the salt cannot evaporate.", "100 °C-ում ջուրը եռում է։ Գոլորշին բարձրանում և անցնում է սառնարան, իսկ աղը չի կարող գոլորշիանալ։", "При 100 °C вода кипит. Пар поднимается и идёт в холодильник; соль испариться не может."),
    t("Cold water flows around the condenser tube. The vapour cools and turns back into liquid drops.", "Սառնարանի խողովակի շուրջը սառը ջուր է հոսում։ Գոլորշին սառչում և նորից կաթիլների է վերածվում։", "Вокруг трубки холодильника течёт холодная вода. Пар остывает и снова превращается в капли."),
    t("Pure water (the distillate) collects in the receiver. The salt is left in the flask.", "Մաքուր ջուրը (թորվածքը) հավաքվում է ընդունիչում։ Աղը մնում է կոլբայում։", "Чистая вода (дистиллят) собирается в приёмнике. Соль остаётся в колбе."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const level = i === 0 ? 0.52 : i === 1 ? lerp(0.52, 0.48, k) : i === 2 ? lerp(0.48, 0.32, k) : lerp(0.32, 0.03, k);
    const got = i < 2 ? 0 : i === 2 ? 0.24 * k : lerp(0.24, 0.72, k);
    const cx = 62, cy = 124, r = 30, top = cy + r - 2 * r * level, half = Math.sqrt(Math.max(0, r * r - (top - cy) ** 2));
    // the way of the vapour: up the neck, down the condenser, into the adapter
    const way = [[62, 104], [62, 74], [76, 76], [234, 141], [246, 150]];
    const at = (s: number) => {
      const len = way.slice(1).map((b, n) => Math.hypot(b[0] - way[n][0], b[1] - way[n][1]));
      let d = s * len.reduce((a, b) => a + b, 0), n = 0;
      while (n < len.length - 1 && d > len[n]) d -= len[n++];
      return { x: lerp(way[n][0], way[n + 1][0], d / len[n]), y: lerp(way[n][1], way[n + 1][1], d / len[n]) };
    };
    const tube = "M66,74 L76,76 L232,140 Q246,146 246,160";
    const cool = i >= 2;
    return (
      <g>
        <Bench y={204} h={16} />
        <Burner x={cx} y={206} h={24} fire={24} s={TAU * p} />
        <path d={`M${cx - 26},157 L${cx - 34},206 M${cx + 26},157 L${cx + 34},206`} stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        <Block x={cx - 30} y={154} w={60} h={3} color="#64748b" lit="bar" />
        <Block x={200} y={118} w={4} h={86} color="#a8b3c2" lit="rod" />
        <Block x={186} y={201} w={32} h={5} color="#475569" rx={1.5} />
        <path d={`M${cx - half},${top} A${r},${r} 0 ${level > 0.5 ? 1 : 0} 0 ${cx + half},${top} Z`} fill="#8fd3f5" opacity="0.85" />
        <Surface x={cx} y={top} r={half} color="#8fd3f5" />
        {i >= 1 ? <Bubbles x={cx - half * 0.7} y={top} w={half * 1.4} h={cy + r - top - 3} n={i === 3 && k > 0.8 ? 3 : 9} p={(p * 2) % 1} r={2.6} seed={3} /> : null}
        {i === 3 ? el(16).map((n) => <Block key={n} x={cx - 15 + ((n * 7) % 16) * 1.8} y={cy + r - 5 - (n % 3) * 1.6 + Math.abs(((n * 7) % 16) - 8) * -0.35} w={3.4} h={3.4} color="#fff" stroke="#94a3b8" opacity={seg(p, 0.35 + n * 0.02, 0.6 + n * 0.02)} />) : null}
        <Glass d={`M${cx - 7},62 L${cx - 7},96 A${r},${r} 0 1 0 ${cx + 7},96 L${cx + 7},62`} />
        <path d={`M${cx - 19},${cy - 12} Q${cx - 24},${cy + 2} ${cx - 17},${cy + 14}`} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />
        <Block x={cx - 6} y={54} w={12} h={11} color="#b45309" lit="rod" rx={1} />
        <path d={tube} fill="none" stroke="#8294ab" strokeWidth="8" />
        <path d={tube} fill="none" stroke="#f4f9ff" strokeWidth="5.4" />
        <g transform="translate(108 89) rotate(22.3)">
          <rect x="0" y="-10" width="106" height="20" rx="8" fill={cool ? "#7cc4f5" : "#e2e8f0"} opacity="0.55" />
          {cool ? <path d="M104,-6 H4 M104,6 H4" stroke="#2563eb" strokeWidth="1.4" strokeDasharray="6 7" strokeDashoffset={-p * 52} opacity="0.6" /> : null}
          <rect x="0" y="-10" width="106" height="20" rx="8" fill="url(#lit-bar)" opacity="0.6" stroke="#8294ab" strokeWidth="1.4" />
          <Block x={90} y={9} w={7} h={11} color="#bfe0f7" lit="rod" /><Block x={10} y={-20} w={7} h={11} color="#bfe0f7" lit="rod" />
        </g>
        {i >= 1 ? el(9).map((n) => {
          const s = (p + n / 9) % 1, a = at(s), drop = cool && s > 0.55;
          const seen = i === 1 ? Math.max(0, 1 - s * 1.5) : 1;
          return drop ? <Ball key={n} x={a.x - 0.8} y={a.y + 1.6} r={1.9} color="#0ea5e9" /> : <circle key={n} cx={a.x + (s < 0.15 ? Math.sin(n * 2) * 4 : 0)} cy={a.y} r={s < 0.15 ? 3.4 : 2.4} fill="#94a3b8" opacity={0.75 * seen * Math.min(1, s * 10)} />;
        }) : null}
        {cool ? <Arrow x1={177} y1={166} x2={184} y2={148} color="#2563eb" width={2} head={6} /> : null}
        {cool ? <Arrow x1={127} y1={74} x2={130} y2={54} color="#2563eb" width={2} head={6} /> : null}
        <Flask x={219} y={154} w={54} h={52} level={got} color="#8fd3f5" />
        {cool ? <Drip x={246} y0={160} y1={206 - 37 * got} p={p} n={3} color="#0ea5e9" /> : null}
        <Tag x={cx} y={44}>{L(t("salt water", "աղաջուր", "солёная вода"), lang)}</Tag>
        <Tag x={176} y={86} anchor="start">{L(t("condenser", "սառնարան", "холодильник"), lang)}</Tag>
        <Tag x={246} y={217}>{L(t("pure water", "մաքուր ջուր", "чистая вода"), lang)}</Tag>
      </g>
    );
  },
};

/* ---------------- separating a mixture ---------------- */

const Crystal = ({ x, y, s = 4.4 }: { x: number; y: number; s?: number }) => <Block x={x - s / 2} y={y - s / 2} w={s} h={s} color="#fff" stroke="#8294ab" />;
const HEAP = scatter(66, 0, 0, 1, 1, 5).map((d) => { const x = (d.x - 0.5) * 92, top = 146 - 15 * Math.cos((x / 54) * 1.57); return { x: 160 + x, y: top + d.y * Math.max(2, 172 - (x / 9) ** 2 / 1.4 - top) }; });
const bowl = "M98,146 Q106,184 138,186 L182,186 Q214,184 222,146";

const separate: Mech = {
  title: t("Separating a mixture of iron, sand and salt", "Երկաթի, ավազի և աղի խառնուրդի բաժանում", "Разделение смеси железа, песка и соли"),
  caps: [
    t("A mixture of iron filings, sand and salt. Each part has a property the others do not.", "Երկաթի փոշու, ավազի և աղի խառնուրդ։ Յուրաքանչյուր բաղադրիչ ունի այնպիսի հատկություն, որը մյուսները չունեն։", "Смесь железных опилок, песка и соли. У каждой части есть свойство, которого нет у других."),
    t("A magnet pulls out the iron: only iron is attracted.", "Մագնիսը դուրս է քաշում երկաթը․ ձգվում է միայն երկաթը։", "Магнит вытаскивает железо: притягивается только оно."),
    t("Add water: the salt dissolves, the sand does not. Filtering keeps the sand on the paper.", "Ավելացրո՛ւ ջուր․ աղը լուծվում է, ավազը՝ ոչ։ Զտելիս ավազը մնում է թղթի վրա։", "Добавь воду: соль растворяется, песок нет. При фильтровании песок остаётся на бумаге."),
    t("Evaporate the salt solution: water leaves as vapour and salt crystals stay in the dish.", "Գոլորշիացրո՛ւ աղի լուծույթը․ ջուրը հեռանում է գոլորշու ձևով, աղի բյուրեղները մնում են թասում։", "Выпари раствор соли: вода уходит паром, кристаллы соли остаются в чашке."),
  ],
  draw: (i, p, lang) => {
    const down = i === 1 ? seg(p, 0, 0.3) : 1;
    return (
      <g>
        <Bench y={i < 2 ? 186 : 204} h={40} />
        {i <= 1 ? (
          <g>
            <Shadow x={160} y={188} r={50} />
            <ellipse cx="160" cy="146" rx="62" ry="9" fill="#e2e8f0" stroke="#a8b3c2" />
            <path d="M106,146 Q160,114 214,146 Q196,180 160,180 Q124,180 106,146 Z" fill="#cbb084" />
            {HEAP.map((g, n) => {
              if (n % 3 === 0) return null;
              return n % 3 === 1 ? <Grain key={n} k={n} x={g.x} y={g.y} /> : <Crystal key={n} x={g.x} y={g.y} s={3.8} />;
            })}
            {HEAP.map((g, n) => {
              if (n % 3) return null;
              const m = n / 3, pole = m % 2 ? 178 : 142;
              // the pull grows as the filing comes nearer, so it jumps up faster and faster
              const f = i === 1 ? Math.min(1, Math.max(0, (p - 0.28 - (Math.abs(g.x - pole) + g.y - 130) * 0.0035) / 0.2)) ** 2.5 : 0;
              const a = ((m >> 1) - 5) * 0.27, R = 7 + (m % 3) * 2.6, tx = pole + Math.sin(a) * R, ty = 80 + Math.cos(a) * R;
              return <ellipse key={n} rx="2.7" ry="1.4" transform={`translate(${lerp(g.x, tx, f)} ${lerp(g.y, ty, f)}) rotate(${lerp(n * 40, 90 - a * 57, f)})`} fill="#334155" stroke="#0f172a" strokeWidth="0.4" />;
            })}
            <path d={`${bowl} Q160,164 98,146 Z`} fill="#f8fafc" stroke="#a8b3c2" />
            <path d={`${bowl} Q160,164 98,146 Z`} fill="url(#lit-rod)" opacity="0.6" />
            {i === 1 ? (
              <g transform={`translate(0 ${lerp(-60, 0, down)})`}>
                {["#dc2626", "url(#lit-rod)"].map((c) => <path key={c} d="M134,70 L134,48 A26,26 0 0 1 186,48 L186,70 L170,70 L170,48 A10,10 0 0 0 150,48 L150,70 Z" fill={c} />)}
                <Block x={134} y={68} w={16} h={14} color="#cbd5e1" lit="rod" /><Block x={170} y={68} w={16} h={14} color="#cbd5e1" lit="rod" />
              </g>
            ) : null}
            <Tag x={i ? 68 : 160} y={i ? 126 : 106}>{L(t("iron + sand + salt", "երկաթ + ավազ + աղ", "железо + песок + соль"), lang)}</Tag>
          </g>
        ) : null}
        {i === 2 ? (
          <g>
            <Stand x={216} y={52} to={206} arm={160} />
            <Beaker x={126} y={132} w={68} h={74} level={lerp(0.12, 0.55, ease(p))} color="#a5dcf5" />
            <Funnel x={160} y={54} level={lerp(0.85, 0.1, ease(p))} color="#cfe6ef">{el(28).map((n) => <Grain key={n} k={n} {...coneGrain(n, 160, 96)} />)}</Funnel>
            <Drip x={161} y0={132} y1={204 - 72 * lerp(0.12, 0.55, ease(p))} p={p} n={3} color="#5fbdec" />
            <Tag x={226} y={90} anchor="start" color="#a16207">{L(t("sand", "ավազ", "песок"), lang)}</Tag>
            <Tag x={224} y={182} anchor="start" color="#0284c7">{L(t("salt solution", "աղի լուծույթ", "раствор соли"), lang)}</Tag>
          </g>
        ) : null}
        {i === 3 ? (() => {
          const lv = 1 - seg(p, 0, 0.9), y = lerp(121, 116, lv), half = 54 * lv ** 0.4;
          return (
            <g>
              <path d="M126,146 L112,206 M194,146 L208,206" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
              <Block x={118} y={146} w={84} h={3} color="#64748b" lit="bar" />
              <Burner x={160} y={206} h={30} fire={26} s={TAU * p} />
              <ellipse cx="160" cy="114" rx="60" ry="8" fill="#e2e8f0" stroke="#a8b3c2" />
              {lv > 0.02 ? <Surface x={160} y={y} r={half} color="#a5dcf5" /> : null}
              {el(26).map((n) => { const x = ((n * 11) % 26) - 13; return <Crystal key={n} x={160 + x * 2.6} y={123 - (n % 4) * 2.6 * (1 - Math.abs(x) / 16) - x * x * 0.035} s={2.2 + 2.6 * seg(p, 0.15 + n * 0.012, 0.6 + n * 0.012)} />; })}
              <path d="M100,114 Q106,142 138,146 L182,146 Q214,142 220,114 Q160,136 100,114 Z" fill="#f8fafc" stroke="#a8b3c2" />
              <path d="M100,114 Q106,142 138,146 L182,146 Q214,142 220,114 Q160,136 100,114 Z" fill="url(#lit-rod)" opacity="0.6" />
              <Steam x={160} y={110} w={80} h={76} p={p} n={8} />
              <Tag x={262} y={136}>{L(t("salt crystals", "աղի բյուրեղներ", "кристаллы соли"), lang)}</Tag>
            </g>
          );
        })() : null}
        {i >= 2 ? <g><Ball x={26} y={26} r={7} color="#475569" /><text x="38" y="29" className="sim-small">Fe ✓</text></g> : null}
      </g>
    );
  },
};

/* ---------------- ionic bond ---------------- */

const slot = (k: number, n: number, s: number) => (k / n) * TAU - Math.PI / 2 + s * 0.3;

/** An atom with electron shells; `shells` lists electrons per shell from the inside out, `outer` moves the electrons of the last one. */
function ShellAtom({ x, y, sym, shells, color, charge, outer }: { x: number; y: number; sym: string; shells: number[]; color: string; charge?: string; outer?: number[] }) {
  const R = 18 + (shells.length - 1) * 11;
  return (
    <g>
      <circle cx={x} cy={y} r={R + 5} fill={color} opacity="0.08" />
      {shells.map((n, s) => {
        const r = 18 + s * 11, at = s === shells.length - 1 && outer ? outer : el(n).map((k) => slot(k, n, s));
        return (
          <g key={s}>
            <circle cx={x} cy={y} r={r} fill="none" stroke="#a5b4cb" strokeWidth="0.9" />
            {at.map((a, k) => <Ball key={k} x={x + Math.cos(a) * r} y={y + Math.sin(a) * r} r={3.2} color="#2563eb" />)}
          </g>
        );
      })}
      <Atom x={x} y={y} r={11} c={color} label={sym} />
      {charge ? <text x={x + R * 0.72 + 9} y={y - R * 0.72 - 3} textAnchor="middle" fontSize="17" fontWeight="900" fill={color}>{charge}</text> : null}
    </g>
  );
}

const ionic: Mech = {
  title: t("How an ionic bond forms", "Ինչպես է առաջանում իոնային կապը", "Как образуется ионная связь"),
  caps: [
    t("A sodium atom has one electron in its outer shell (2, 8, 1); chlorine has seven (2, 8, 7).", "Նատրիումի ատոմն արտաքին շերտում ունի մեկ էլեկտրոն (2, 8, 1), քլորը՝ յոթ (2, 8, 7)։", "У атома натрия один электрон на внешнем слое (2, 8, 1), у хлора семь (2, 8, 7)."),
    t("Sodium gives its outer electron to chlorine. Both now have a complete outer shell of eight.", "Նատրիումն իր արտաքին էլեկտրոնը տալիս է քլորին։ Այժմ երկուսն էլ ունեն ութ էլեկտրոնից բաղկացած ավարտուն արտաքին շերտ։", "Натрий отдаёт внешний электрон хлору. Теперь у обоих завершённый внешний слой из восьми."),
    t("Sodium became a positive ion Na⁺, chlorine a negative ion Cl⁻.", "Նատրիումը դարձավ դրական իոն Na⁺, քլորը՝ բացասական իոն Cl⁻։", "Натрий стал положительным ионом Na⁺, хлор — отрицательным ионом Cl⁻."),
    t("Opposite charges attract: this attraction is the ionic bond. Many ions build a crystal of NaCl.", "Հակադիր լիցքերը ձգում են միմյանց․ այս ձգողությունը իոնային կապն է։ Շատ իոններ կազմում են NaCl-ի բյուրեղ։", "Разноимённые заряды притягиваются: это и есть ионная связь. Множество ионов образуют кристалл NaCl."),
  ],
  draw: (i, p, lang) => {
    if (i === 3) {
      const D = 32;
      const layer = (dx: number, dy: number, odd: number, fade: number) => el(24).map((k) => {
        const c = k % 6, row = Math.floor(k / 6), na = (c + row) % 2 === odd, m = jig(p, k + odd * 9, 0.7);
        return <Atom key={`${odd}${k}`} x={74 + c * D + dx + m.x} y={62 + row * D + dy + m.y} r={na ? 11.5 : 20.5} c={blend(na ? NA : CL, "#fbfcff", fade)} label={fade ? undefined : na ? "Na⁺" : "Cl⁻"} />;
      });
      return (
        <g>
          {layer(16, -15, 1, 0.45)}
          {layer(0, 0, 0, 0)}
          <Tag x={160} y={210}>{L(t("ionic crystal NaCl", "իոնային բյուրեղ NaCl", "ионный кристалл NaCl"), lang)}</Tag>
        </g>
      );
    }
    const k = i === 1 ? seg(p, 0.1, 0.8) : i, a0 = slot(0, 1, 2), a1 = slot(7, 8, 2), y = 100;
    // the ions already pull each other a little closer once they are charged
    const d = i === 2 ? 12 * ease(p) : 0, x1 = 78 + d, x2 = 236 - d;
    const from = [x1 + Math.cos(a0) * 40, y + Math.sin(a0) * 40], to = [x2 + Math.cos(a1) * 40, y + Math.sin(a1) * 40];
    const ex = lerp(lerp(from[0], 150, k), lerp(150, to[0], k), k), ey = lerp(lerp(from[1], 14, k), lerp(14, to[1], k), k);
    return (
      <g>
        {i < 2 ? <circle cx={x1} cy={y} r={40} fill="none" stroke="#a5b4cb" strokeWidth="0.9" opacity={i ? 1 - k : 1} /> : null}
        <ShellAtom x={x1} y={y} sym="Na" shells={[2, 8]} color={NA} charge={i === 2 ? "+" : undefined} />
        <ShellAtom x={x2} y={y} sym="Cl" shells={[2, 8, 8]} color={CL} charge={i === 2 ? "−" : undefined} outer={i < 2 ? el(7).map((n) => lerp(slot(n, 7, 2), slot(n, 8, 2), k)) : undefined} />
        {i <= 1 ? <Ball x={ex} y={ey} r={4} color="#f59e0b" /> : null}
        {i === 1 ? <path d={`M${from.join()} Q150,14 ${to.join()}`} fill="none" stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="3 4" opacity="0.7" /> : null}
        {i === 2 ? <g><Arrow x1={x1 + 36} y1={y} x2={x1 + 54} y2={y} color="#4f46e5" width={2.4} /><Arrow x1={x2 - 47} y1={y} x2={x2 - 63} y2={y} color="#4f46e5" width={2.4} /></g> : null}
        <Tag x={x1} y={166}>{k > 0.95 ? "Na⁺ (2, 8)" : "Na (2, 8, 1)"}</Tag>
        <Tag x={x2} y={166}>{k > 0.95 ? "Cl⁻ (2, 8, 8)" : "Cl (2, 8, 7)"}</Tag>
        {i === 2 ? <Tag x={157} y={200} color="#4f46e5">Na⁺ + Cl⁻ → NaCl</Tag> : null}
      </g>
    );
  },
};

/* ---------------- covalent bond ---------------- */

const covalent: Mech = {
  title: t("How a covalent bond forms", "Ինչպես է առաջանում կովալենտ կապը", "Как образуется ковалентная связь"),
  caps: [
    t("Two hydrogen atoms each have one electron. Neither wants to give its electron away.", "Ջրածնի երկու ատոմներից յուրաքանչյուրն ունի մեկ էլեկտրոն։ Ոչ մեկը չի ուզում տալ իր էլեկտրոնը։", "У каждого из двух атомов водорода по одному электрону. Ни один не хочет его отдавать."),
    t("The atoms come close and their electron clouds overlap.", "Ատոմները մոտենում են, և նրանց էլեկտրոնային ամպերը վրածածկվում են։", "Атомы сближаются, и их электронные облака перекрываются."),
    t("The two electrons form a shared pair that belongs to both atoms: H–H. This is a non-polar covalent bond.", "Երկու էլեկտրոնները կազմում են ընդհանուր զույգ, որը պատկանում է երկու ատոմին․ H–H։ Սա ոչ բևեռային կովալենտ կապ է։", "Два электрона образуют общую пару, принадлежащую обоим атомам: H–H. Это ковалентная неполярная связь."),
    t("In H–Cl the chlorine pulls the shared pair closer (it is more electronegative): a polar bond with δ+ on H and δ− on Cl.", "H–Cl-ում քլորն ընդհանուր զույգն ավելի մոտ է քաշում (այն ավելի էլեկտրաբացասական է)․ բևեռային կապ՝ H-ի վրա δ+, Cl-ի վրա δ−։", "В H–Cl хлор сильнее притягивает общую пару (он более электроотрицателен): полярная связь, δ+ на H и δ− на Cl."),
  ],
  draw: (i, p, lang) => {
    const y = 104, k = ease(p), shake = Math.sin(TAU * 4 * p) * 1.2;
    if (i === 3) {
      const e = lerp(150, 176, k), x1 = 120 - shake * 0.9, x2 = 208;
      return (
        <g>
          <circle cx={x1} cy={y} r={lerp(46, 36, k)} fill="url(#mat-glow-cool)" />
          <circle cx={x2} cy={y} r={lerp(66, 74, k)} fill="url(#mat-glow-cool)" />
          <ellipse cx={e} cy={y} rx="30" ry="26" fill="url(#mat-glow-cool)" />
          <Atom x={x1} y={y} r={12} c="#e2e8f0" label="H" dark />
          <Atom x={x2} y={y} r={20} c={CL} label="Cl" />
          {electron(e, y - 6 - shake * 0.5, 4.4)}{electron(e, y + 6 + shake * 0.5, 4.4)}
          <Tag x={104} y={60} color="#e11d48">δ+</Tag>
          <Tag x={222} y={32} color="#2563eb">δ−</Tag>
          <Tag x={160} y={196}>H–Cl</Tag>
        </g>
      );
    }
    // they are pulled together faster and faster and stop where attraction and repulsion balance
    const d = i === 0 ? 74 + 3 * Math.sin(TAU * p) : i === 1 ? lerp(74, 27, k * k) : 27 + shake;
    const a = TAU * p, x1 = 160 - d, x2 = 160 + d, pair = i === 2 ? k : 0;
    const e1 = i < 2 ? [x1 + Math.cos(a) * 25, y + Math.sin(a) * 25] : [lerp(158, 160, pair), y - 7 * pair + shake * 0.4];
    const e2 = i < 2 ? [x2 - Math.cos(a) * 25, y - Math.sin(a) * 25] : [lerp(162, 160, pair), y + 7 * pair - shake * 0.4];
    return (
      <g>
        <circle cx={x1} cy={y} r="48" fill="url(#mat-glow-cool)" /><circle cx={x2} cy={y} r="48" fill="url(#mat-glow-cool)" />
        {i === 2 ? <ellipse cx="160" cy={y} rx="26" ry="32" fill="url(#mat-glow-cool)" opacity={pair} /> : null}
        <Atom x={x1} y={y} r={12} c="#e2e8f0" label="H" dark />
        <Atom x={x2} y={y} r={12} c="#e2e8f0" label="H" dark />
        {electron(e1[0], e1[1], 4.4)}{electron(e2[0], e2[1], 4.4)}
        {i === 2 ? (
          <g>
            <Tag x={160} y={46}>{L(t("shared pair", "ընդհանուր զույգ", "общая пара"), lang)}</Tag>
            <Tag x={160} y={190}>H· + ·H → H:H (H–H)</Tag>
          </g>
        ) : null}
      </g>
    );
  },
};

/* ---------------- metallic bond ---------------- */

const metallic: Mech = {
  title: t("How a metallic bond works", "Ինչպես է աշխատում մետաղային կապը", "Как устроена металлическая связь"),
  caps: [
    t("Metal atoms hold their few outer electrons only weakly.", "Մետաղի ատոմները թույլ են պահում իրենց սակավաթիվ արտաքին էլեկտրոնները։", "Атомы металла слабо удерживают свои немногочисленные внешние электроны."),
    t("In a piece of metal these electrons leave their atoms and move freely: positive ions sit in a sea of shared electrons.", "Մետաղի կտորում այդ էլեկտրոնները լքում են ատոմները և ազատ շարժվում․ դրական իոնները գտնվում են ընդհանուր էլեկտրոնների «ծովում»։", "В куске металла эти электроны покидают атомы и свободно движутся: положительные ионы находятся в «море» общих электронов."),
    t("Connect a battery: the free electrons drift towards the + end. That is why metals conduct electricity.", "Միացրո՛ւ մարտկոց․ ազատ էլեկտրոնները շարժվում են դեպի + բևեռը։ Ահա թե ինչու են մետաղները հոսանք հաղորդում։", "Подключи батарейку: свободные электроны дрейфуют к «+». Поэтому металлы проводят ток."),
  ],
  draw: (i, p, lang) => {
    const gap = 48, ions = el(15).map((k) => ({ x: 64 + (k % 5) * gap, y: 58 + Math.floor(k / 5) * gap }));
    return (
      <g>
        {i === 2 ? (
          <g>
            <path d="M34,106 L16,106 L16,204 L134,204 M186,204 L304,204 L304,106 L286,106" fill="none" stroke="#475569" strokeWidth="2.6" strokeLinejoin="round" />
            <Block x={134} y={195} w={46} h={18} color="#334155" lit="bar" rx={3} /><Block x={164} y={195} w={16} h={18} color="#e11d48" lit="bar" rx={2} /><Block x={180} y={200} w={6} h={8} color="#cbd5e1" lit="bar" rx={1} />
            <Tag x={122} y={198}>−</Tag><Tag x={198} y={198}>+</Tag>
          </g>
        ) : null}
        {i ? <Block x={34} y={30} w={252} h={152} color="#e4dcf3" rx={8} stroke="#b9a7dc" /> : null}
        {ions.map((c, k) => { const m = jig(p, k, 0.9); return <Atom key={k} x={c.x + m.x} y={c.y + m.y} r={14} c={NA} label={i ? "Na⁺" : "Na"} />; })}
        {ions.map((c, k) => {
          if (!i) {
            const a = TAU * p * (k % 2 ? 1 : -1) + k * 2.1;
            return <g key={k}><circle cx={c.x} cy={c.y} r="20" fill="none" stroke="#a5b4cb" strokeWidth="0.8" />{electron(c.x + Math.cos(a) * 20, c.y + Math.sin(a) * 20, 3.8)}</g>;
          }
          // each step of the drift brings an electron to the place of the next one, so the loop has no seam
          const row = Math.floor(k / 5), at = c.x - 24 + (i === 2 ? p * gap : 0), T = TAU * p;
          const x = 40 + ((((at - 40 + Math.sin(2 * T + at * 0.11 + row * 2) * 13 + Math.sin(5 * T + at * 0.23) * 5) % 240) + 240) % 240);
          return <g key={k}>{electron(x, c.y + 24 + Math.sin(3 * T + at * 0.17 + row) * 9 - (row === 2 ? 4 : 0), 3.8)}</g>;
        })}
        {i === 2 ? <Arrow x1={118} y1={19} x2={196} y2={19} color="#2563eb" label="e⁻" /> : null}
        {i === 1 ? <Tag x={160} y={204}>{L(t("electron sea", "էլեկտրոնների ծով", "электронное море"), lang)}</Tag> : null}
      </g>
    );
  },
};

/* ---------------- electrolysis ---------------- */

const EL_IONS = spread(12, 108, 92, 104, 100, 3), EL_CU = [1, 3, 8, 10];

const electrolysis: Mech = {
  title: t("Electrolysis of copper(II) chloride", "Պղնձի(II) քլորիդի էլեկտրոլիզ", "Электролиз хлорида меди(II)"),
  caps: [
    t("In the solution CuCl₂ is split into Cu²⁺ and Cl⁻ ions that move randomly.", "Լուծույթում CuCl₂-ը տրոհված է Cu²⁺ և Cl⁻ իոնների, որոնք քաոսային շարժվում են։", "В растворе CuCl₂ распался на ионы Cu²⁺ и Cl⁻, которые движутся хаотично."),
    t("Switch on the current. Positive Cu²⁺ ions move to the negative cathode, Cl⁻ ions to the positive anode.", "Միացրո՛ւ հոսանքը։ Դրական Cu²⁺ իոնները շարժվում են դեպի բացասական կաթոդ, Cl⁻ իոնները՝ դեպի դրական անոդ։", "Включи ток. Положительные ионы Cu²⁺ идут к отрицательному катоду, ионы Cl⁻ — к положительному аноду."),
    t("At the cathode each Cu²⁺ takes two electrons and becomes copper metal: Cu²⁺ + 2e⁻ → Cu (reduction).", "Կաթոդում յուրաքանչյուր Cu²⁺ վերցնում է երկու էլեկտրոն և դառնում մետաղական պղինձ․ Cu²⁺ + 2e⁻ → Cu (վերականգնում)։", "На катоде каждый Cu²⁺ принимает два электрона и становится медью: Cu²⁺ + 2e⁻ → Cu (восстановление)."),
    t("At the anode chloride ions give up electrons and form chlorine gas: 2Cl⁻ − 2e⁻ → Cl₂↑ (oxidation).", "Անոդում քլորիդ իոնները տալիս են էլեկտրոններ և առաջացնում քլոր գազ․ 2Cl⁻ − 2e⁻ → Cl₂↑ (օքսիդացում)։", "На аноде хлорид-ионы отдают электроны и образуют газ хлор: 2Cl⁻ − 2e⁻ → Cl₂↑ (окисление)."),
  ],
  draw: (i, p, lang) => {
    const wire = "M84,44 L84,16 L136,16", wire2 = "M184,16 L236,16 L236,44";
    // electrons leave the anode, pass the battery and arrive at the cathode
    const flow = (x: number, up: boolean) => el(4).map((k) => { const d = ((p + k / 4) % 1) * 80; return <g key={`${x}${k}`}>{up ? electron(d < 28 ? x : x - d + 28, d < 28 ? 44 - d : 16, 3) : electron(d < 52 ? x - d : x - 52, d < 52 ? 16 : d - 36, 3)}</g>; });
    const goneCu = i === 2 ? 0 : 2; // copper ions that already sit on the cathode
    return (
      <g>
        <path d={wire} fill="none" stroke="#475569" strokeWidth="2.4" /><path d={wire2} fill="none" stroke="#475569" strokeWidth="2.4" />
        <Block x={136} y={7} w={42} h={18} color="#334155" lit="bar" rx={3} /><Block x={163} y={7} w={15} h={18} color="#e11d48" lit="bar" rx={2} /><Block x={178} y={12} w={6} h={8} color="#cbd5e1" lit="bar" rx={1} />
        <text x="146" y="20" fontSize="12" fontWeight="900" fill="#fff" textAnchor="middle">−</text><text x="170.5" y="20" fontSize="12" fontWeight="900" fill="#fff" textAnchor="middle">+</text>
        <Beaker x={56} y={62} w={208} h={146} level={0.86} color={blend("#7fd0dd", "#c3ebf0", i === 3 ? 0.4 * ease(p) + 0.2 : i === 2 ? 0.2 * ease(p) : 0)}>
          <Block x={78} y={42} w={12} h={150} color="#4b5563" lit="rod" rx={1.5} />
          <Block x={230} y={42} w={12} h={150} color="#4b5563" lit="rod" rx={1.5} />
          {i >= 2 ? el(16).map((k) => { const s = i === 3 ? 1 : seg(p, 0.25 + k * 0.03, 0.5 + k * 0.03); return s > 0 ? <Ball key={k} x={90 + (k % 3) * 0.8} y={98 + k * 6} r={(2.6 + (k % 4) * 0.7) * s} color={CU} /> : null; }) : null}
          {EL_IONS.map((d, n) => {
            const cu = EL_CU.includes(n), m = jig(p, n, 2), q = cu ? EL_CU.indexOf(n) : n - EL_CU.filter((c) => c < n).length;
            if (cu && q < goneCu && i === 3) return null;
            const mv = i === 0 ? 0 : i === 1 ? ease(p) : 1;
            const near = { x: cu ? 104 + (q % 2) * 16 : 216 - (q % 2) * 19, y: cu ? 102 + q * 25 : 92 + q * 12.6 };
            const x = lerp(d.x, near.x, mv * 0.92) + m.x, y = lerp(d.y, near.y, mv) + m.y;
            if (i === 2 && cu && q < 2) {
              const s = seg(p, 0.05 + q * 0.2, 0.55 + q * 0.2), hit = seg(p, 0.45 + q * 0.2, 0.6 + q * 0.2);
              return (
                <g key={n}>
                  <Atom x={lerp(x, 97, s)} y={y} r={10} c={blend(CU2, CU, hit)} label={hit > 0.5 ? "Cu" : "Cu²⁺"} />
                  {hit < 1 ? [-5, 5].map((o) => <g key={o}>{electron(lerp(84, 94, hit), y + o, 3.2)}</g>) : null}
                </g>
              );
            }
            if (i === 3 && !cu && q > 3) {
              // two pairs, one after the other: touch the anode, leave the electrons, rise as Cl₂
              const pair = q > 5 ? 1 : 0, other = q % 2, s = Math.max(0, p - pair * 0.3) / 0.7;
              const hit = seg(s, 0, 0.4), up = Math.max(0, s - 0.45) / 0.55, yy = 170 - pair * 34 - 100 * up ** 1.4;
              return (
                <g key={n} opacity={1 - seg(up, 0.8, 1)}>
                  <Atom x={lerp(x, 216 - up * 4, hit)} y={lerp(y, yy + (other ? 6 : -6), hit)} r={9} c={CL} label={hit > 0.95 ? "Cl" : "Cl⁻"} />
                  {hit > 0.6 && up < 0.15 ? electron(lerp(224, 236, up / 0.15), yy + (other ? 6 : -6), 3.2) : null}
                </g>
              );
            }
            return <Atom key={n} x={x} y={y} r={cu ? 10 : 9} c={cu ? CU2 : CL} label={cu ? "Cu²⁺" : "Cl⁻"} />;
          })}
          {i === 3 ? <Bubbles x={218} y={86} w={9} h={104} n={9} p={p} r={2.6} color="#d9f99d" /> : null}
        </Beaker>
        {i ? <g>{flow(136, false)}{flow(236, true)}</g> : null}
        <Tag x={77} y={38} color="#1d4ed8" anchor="end">− {L(t("cathode", "կաթոդ", "катод"), lang)}</Tag>
        <Tag x={243} y={38} color="#b91c1c" anchor="start">+ {L(t("anode", "անոդ", "анод"), lang)}</Tag>
        {i === 2 ? <Tag x={160} y={224} color="#c2410c">Cu²⁺ + 2e⁻ → Cu</Tag> : null}
        {i === 3 ? <Tag x={160} y={224} color="#4d7c0f">2Cl⁻ − 2e⁻ → Cl₂↑</Tag> : null}
      </g>
    );
  },
  h: 230,
};

/* ---------------- dissolving salt ---------------- */

const SALT = el(12).map((k) => ({ x: 104 + (k % 4) * 26, y: 80 + Math.floor(k / 4) * 26, na: ((k % 4) + Math.floor(k / 4)) % 2 === 0 }));
const LAST = spread(12, 24, 22, 276, 172, 7);
// which sides of an ion at the edge of the crystal the water can reach
const SIDES: Record<number, number[]> = { 0: [-1.57, 3.14], 1: [-1.57], 2: [-1.75], 3: [-1.9, -1.05, -0.2, 0.55], 4: [3.14], 8: [3.14, 1.57], 9: [1.57], 10: [1.57], 11: [1.57, 0.1] };
const WATERS = el(12).flatMap((ion) => el(ion === 3 ? 6 : 2).map((n, _, all) => ({ ion, side: SIDES[ion]?.[n], end: (n / all.length) * TAU + ion })));
const FREE = spread(48, 14, 12, 292, 196, 4).filter((d) => d.x < 84 || d.x > 204 || d.y < 58 || d.y > 154);

const dissolve: Mech = {
  title: t("How salt dissolves in water", "Ինչպես է աղը լուծվում ջրում", "Как соль растворяется в воде"),
  caps: [
    t("A salt crystal is built of Na⁺ and Cl⁻ ions. Water molecules are polar: O is slightly negative, H slightly positive.", "Աղի բյուրեղը կազմված է Na⁺ և Cl⁻ իոններից։ Ջրի մոլեկուլները բևեռային են․ O-ն թույլ բացասական է, H-ը՝ թույլ դրական։", "Кристалл соли состоит из ионов Na⁺ и Cl⁻. Молекулы воды полярны: O слегка отрицателен, H слегка положителен."),
    t("Water molecules turn towards the ions at the edge: O towards Na⁺, H towards Cl⁻.", "Ջրի մոլեկուլները շրջվում են եզրի իոնների կողմը․ O-ն դեպի Na⁺, H-ը դեպի Cl⁻։", "Молекулы воды поворачиваются к ионам на краю: O к Na⁺, H к Cl⁻."),
    t("They pull an ion out of the crystal and surround it with a shell: a hydrated ion.", "Նրանք իոնը դուրս են քաշում բյուրեղից և շրջապատում թաղանթով․ առաջանում է հիդրատացված իոն։", "Они вытаскивают ион из кристалла и окружают его оболочкой: получается гидратированный ион."),
    t("Ion by ion the crystal disappears; the ions spread evenly through the water.", "Իոն առ իոն բյուրեղն անհետանում է, իոնները հավասարաչափ բաշխվում են ջրում։", "Ион за ионом кристалл исчезает; ионы равномерно распределяются в воде."),
  ],
  draw: (i, p) => {
    const k = ease(p);
    const ion = (n: number) => {
      const g = SALT[n], out = n === 3 ? (i === 2 ? k : i > 2 ? 1 : 0) : 0;
      const a = n === 3 ? { x: lerp(g.x, 250, out), y: lerp(g.y, 66, out) } : g;
      const s = i === 3 ? seg(p, ((n * 5) % 12) * 0.035, 0.45 + ((n * 5) % 12) * 0.035) : 0, m = jig(p, n, i === 3 ? 2 * s : 0.5);
      return { x: lerp(a.x, LAST[n].x, s) + m.x, y: lerp(a.y, LAST[n].y, s) + m.y, s, out };
    };
    return (
      <g>
        <rect width="320" height="220" fill="#c4e4f5" />
        {SALT.map((g, n) => { const a = ion(n); return <Atom key={n} x={a.x} y={a.y} r={g.na ? 9.4 : 15.4} c={g.na ? NA : CL} label={g.na ? "Na⁺" : "Cl⁻"} />; })}
        {WATERS.map((w, n) => {
          const f = FREE[(n * 5) % FREE.length], m = jig(p, n + 20, 3), a = ion(w.ion), na = SALT[w.ion].na;
          const own = w.side != null;
          const on = i === 0 ? 0 : own ? (i === 1 ? k : 1) : w.ion === 3 && i >= 2 ? (i === 2 ? k : 1) : a.s;
          const turn = w.ion === 3 ? a.out : a.s;
          const side = lerp(own ? w.side! : w.end, w.end, own ? turn : 1);
          const R = (na ? 9.4 : 15.4) + (na ? 6.5 : 9.5);
          // O turns to Na⁺, H turns to Cl⁻
          const face = side + (na ? 0 : Math.PI), free = n * 2.1 + Math.sin(TAU * p + n) * 0.5;
          return <Molec key={n} f="H2O" x={lerp(f.x + m.x, a.x + Math.cos(side) * R, on)} y={lerp(f.y + m.y, a.y + Math.sin(side) * R, on)} a={lerp(free, face, on)} k={1.1} />;
        })}
      </g>
    );
  },
};

/* ---------------- redox: zinc in copper sulfate ---------------- */

const redox: Mech = {
  title: t("Oxidation and reduction: zinc in copper sulfate", "Օքսիդացում և վերականգնում․ ցինկը պղնձարջասպի լուծույթում", "Окисление и восстановление: цинк в растворе медного купороса"),
  caps: [
    t("A zinc plate stands in a blue solution with Cu²⁺ ions.", "Ցինկե թիթեղը դրված է Cu²⁺ իոններով կապույտ լուծույթում։", "Цинковая пластинка стоит в синем растворе с ионами Cu²⁺."),
    t("A zinc atom gives two electrons and goes into solution as Zn²⁺. Losing electrons is oxidation; zinc is the reducing agent.", "Ցինկի ատոմը տալիս է երկու էլեկտրոն և անցնում լուծույթ որպես Zn²⁺։ Էլեկտրոններ տալը օքսիդացում է, ցինկը վերականգնիչ է։", "Атом цинка отдаёт два электрона и переходит в раствор как Zn²⁺. Отдача электронов — окисление; цинк — восстановитель."),
    t("A Cu²⁺ ion takes the two electrons and becomes a copper atom on the plate. Gaining electrons is reduction; Cu²⁺ is the oxidising agent.", "Cu²⁺ իոնը վերցնում է երկու էլեկտրոնը և դառնում պղնձի ատոմ թիթեղի վրա։ Էլեկտրոններ վերցնելը վերականգնում է, Cu²⁺-ը օքսիդիչ է։", "Ион Cu²⁺ принимает два электрона и становится атомом меди на пластинке. Приём электронов — восстановление; Cu²⁺ — окислитель."),
    t("Overall: Zn + Cu²⁺ → Zn²⁺ + Cu. The electrons lost always equal the electrons gained.", "Ընդհանուր՝ Zn + Cu²⁺ → Zn²⁺ + Cu։ Տրված էլեկտրոնների թիվը միշտ հավասար է ընդունվածների թվին։", "Итог: Zn + Cu²⁺ → Zn²⁺ + Cu. Число отданных электронов всегда равно числу принятых."),
  ],
  draw: (i, p, lang) => {
    const ZN = "#8b98a9", k = ease(p);
    const cu = spread(6, 122, 84, 150, 110, 2), done = i === 3 ? k : 0;
    const e = (x: number, y: number, o = 1) => <g opacity={o}>{electron(x, y, 3.6)}</g>;
    return (
      <g>
        <Beaker x={40} y={52} w={240} h={154} level={0.88} color={blend("#5aa7f0", "#d3e8fb", 0.75 * done)}>
          <Block x={70} y={26} w={28} h={164} color="#aab4c2" rx={1.5} stroke="#7b8798" />
          {el(9).map((n) => <Atom key={n} x={91} y={84 + n * 12} r={5.6} c={ZN} opacity={i >= 1 && n === 2 && (i > 1 || k > 0.02) ? 0.25 : 1} />)}
          {i >= 2 ? el(i === 3 ? 26 : 1).map((n) => { const s = i === 2 ? (k > 0.98 ? 1 : 0) : n ? seg(p, 0.1 + n * 0.02, 0.35 + n * 0.02) : 1; return s ? <Ball key={n} x={102 + (n % 3) * 2.2} y={n ? 78 + ((n * 41) % 108) : 142} r={(n ? 3.6 + (n % 3) : 10) * s} color={CU} /> : null; }) : null}
          {i < 3 ? cu.map((d, n) => { const m = jig(p, n, 3); return i && (d.x > 176 && d.y < 132 || n === 0 || (n === 4 && i === 2)) ? null : <Atom key={n} x={d.x + m.x} y={d.y + m.y} r={11} c={CU2} label="Cu²⁺" />; }) : null}
          {i === 1 ? (
            <g>
              <Atom x={lerp(91, 150, k)} y={lerp(108, 98, k)} r={lerp(6, 11, seg(p, 0, 0.2))} c={ZN} label={k > 0.35 ? "Zn²⁺" : "Zn"} />
              {e(lerp(86, 84, k), lerp(108, 136, k))}{e(lerp(94, 84, k), lerp(110, 148, k))}
            </g>
          ) : null}
          {i === 2 ? (
            <g>
              <Atom x={150 + jig(p, 2).x} y={98 + jig(p, 2).y} r={11} c={ZN} label="Zn²⁺" />
              {k < 0.98 ? <Atom x={lerp(cu[4].x, 104, seg(p, 0, 0.55))} y={lerp(cu[4].y, 142, seg(p, 0, 0.55))} r={11} c={blend(CU2, CU, seg(p, 0.5, 0.75))} label={seg(p, 0.5, 0.75) > 0.5 ? "Cu" : "Cu²⁺"} /> : <Atom x={104} y={142} r={11} c={CU} label="Cu" />}
              {e(lerp(84, 98, seg(p, 0.45, 0.7)), 136, 1 - seg(p, 0.62, 0.75))}{e(lerp(84, 98, seg(p, 0.45, 0.7)), 148, 1 - seg(p, 0.62, 0.75))}
            </g>
          ) : null}
          {i === 3 ? cu.map((d, n) => {
            const m = jig(p, n, 3), s = n < 4 ? seg(p, 0.05 + n * 0.08, 0.5 + n * 0.08) : 0, away = seg(p, 0.15 + n * 0.08, 0.7 + n * 0.08);
            return (
              <g key={n}>
                {s < 1 ? <Atom x={lerp(d.x, 106, s) + m.x * (1 - s)} y={d.y + m.y * (1 - s)} r={11 * (1 - 0.5 * s * s)} c={blend(CU2, CU, s ** 4)} label="Cu²⁺" /> : null}
                {n < 4 && away > 0 ? <Atom x={lerp(94, d.x + 6, away) + m.x * away} y={lerp(90 + n * 26, d.y, away) + m.y * away} r={11 * Math.min(1, 0.5 + away)} c={ZN} label="Zn²⁺" /> : null}
              </g>
            );
          }) : null}
        </Beaker>
        <Tag x={84} y={20}>Zn</Tag>
        {i === 1 || i === 2 ? (
          <g>
            <Tag x={i === 1 ? 226 : 230} y={96} color={i === 1 ? "#92400e" : "#1e3a8a"}>{i === 1 ? "Zn − 2e⁻ → Zn²⁺" : "Cu²⁺ + 2e⁻ → Cu"}</Tag>
            <Tag x={i === 1 ? 226 : 230} y={114} color={i === 1 ? "#92400e" : "#1e3a8a"}>{L(i === 1 ? t("oxidation", "օքսիդացում", "окисление") : t("reduction", "վերականգնում", "восстановление"), lang)}</Tag>
          </g>
        ) : null}
        {i === 3 ? <Tag x={160} y={223} color="#4f46e5">Zn + Cu²⁺ → Zn²⁺ + Cu</Tag> : null}
      </g>
    );
  },
  h: 230,
};

/* ---------------- combustion: breaking and making bonds ---------------- */

const combustion: Mech = {
  title: t("Burning methane: bonds break and form", "Մեթանի այրում․ կապերը քանդվում և առաջանում են", "Горение метана: связи рвутся и образуются"),
  caps: [
    t("One methane molecule CH₄ and two oxygen molecules O₂ collide.", "Մեթանի մեկ մոլեկուլ CH₄ և թթվածնի երկու մոլեկուլ O₂ բախվում են։", "Одна молекула метана CH₄ и две молекулы кислорода O₂ сталкиваются."),
    t("Bonds break and the atoms come apart. Breaking bonds takes energy in.", "Կապերը քանդվում են, և ատոմներն առանձնանում են։ Կապերը քանդելու համար էներգիա է պահանջվում։", "Связи рвутся, атомы расходятся. На разрыв связей энергия затрачивается."),
    t("The atoms join in a new way: CO₂ and two H₂O. Making the new bonds gives out more energy than was taken in.", "Ատոմները միանում են նոր ձևով․ CO₂ և երկու H₂O։ Նոր կապերի առաջացումն ավելի շատ էներգիա է անջատում, քան ծախսվել էր։", "Атомы соединяются по-новому: CO₂ и две H₂O. При образовании новых связей выделяется больше энергии, чем было затрачено."),
    t("The atoms are the same, only rearranged; the extra energy leaves as heat and light: CH₄ + 2O₂ → CO₂ + 2H₂O + Q.", "Ատոմները նույնն են, միայն վերադասավորված․ ավելցուկային էներգիան դուրս է գալիս ջերմության և լույսի ձևով․ CH₄ + 2O₂ → CO₂ + 2H₂O + Q։", "Атомы те же, только переставлены; лишняя энергия выходит теплом и светом: CH₄ + 2O₂ → CO₂ + 2H₂O + Q."),
  ],
  draw: (i, p, lang) => {
    const H = "#e2e8f0", O = CPK.O, k = ease(p);
    type A = { c: string; l: string; r: number; a: [number, number]; b: [number, number]; z: [number, number]; from: [number, number]; fly: [number, number] };
    const m1: [number, number] = [-34, 10], m2: [number, number] = [44, -26], m3: [number, number] = [44, 26];
    const up: [number, number] = [0, -10], dl: [number, number] = [-22, 8], dr: [number, number] = [22, 8];
    const atoms: A[] = [
      { c: CPK.C, l: "C", r: 13, a: [112, 100], b: [120, 96], z: [160, 62], from: m1, fly: up },
      { c: H, l: "H", r: 8, a: [112, 78], b: [96, 50], z: [70, 153], from: m1, fly: dl },
      { c: H, l: "H", r: 8, a: [91, 108], b: [58, 92], z: [104, 153], from: m1, fly: dl },
      { c: H, l: "H", r: 8, a: [133, 108], b: [142, 142], z: [216, 153], from: m1, fly: dr },
      { c: H, l: "H", r: 8, a: [110, 123], b: [84, 146], z: [250, 153], from: m1, fly: dr },
      { c: O, l: "O", r: 11, a: [190, 70], b: [186, 48], z: [134, 62], from: m2, fly: up },
      { c: O, l: "O", r: 11, a: [208, 76], b: [246, 68], z: [186, 62], from: m2, fly: up },
      { c: O, l: "O", r: 11, a: [190, 140], b: [182, 118], z: [87, 140], from: m3, fly: dl },
      { c: O, l: "O", r: 11, a: [206, 130], b: [252, 146], z: [233, 140], from: m3, fly: dr },
    ];
    const P = atoms.map((x, n) => {
      const j = jig(p, n, i === 0 ? 0 : 1.6);
      if (i === 0) return [x.a[0] + x.from[0] * (1 - k), x.a[1] + x.from[1] * (1 - k)];
      if (i === 1) return [lerp(x.a[0], x.b[0], k) + j.x, lerp(x.a[1], x.b[1], k) + j.y];
      if (i === 2) return [lerp(x.b[0], x.z[0], k) + j.x * (1 - k), lerp(x.b[1], x.z[1], k) + j.y * (1 - k)];
      // the hot products fly apart and vibrate
      return [x.z[0] + x.fly[0] * k, x.z[1] + x.fly[1] * k + (n % 2 ? 1 : -1) * Math.sin(TAU * 6 * p) * 1.2];
    });
    const old = i === 0 ? 1 : i === 1 ? 1 - seg(p, 0.05, 0.3) : 0, made = i === 2 ? seg(p, 0.55, 0.75) : i === 3 ? 1 : 0;
    const heat = i === 2 ? seg(p, 0.5, 0.95) : i === 3 ? 1 : 0;
    return (
      <g>
        {heat ? <Glow x={160} y={108} r={128 + 6 * Math.sin(TAU * 3 * p)} opacity={0.75 * heat} /> : null}
        {i === 3 ? <g opacity="0.55"><Fire x={160} y={176} w={56} h={92} s={TAU * p} /></g> : null}
        {old ? ([[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [5, 6, 2], [7, 8, 2]]).map(([a, b, o]) => <Bond key={`${a}${b}`} a={P[a]} b={P[b]} order={o} opacity={old} />) : null}
        {made ? ([[0, 5, 2], [0, 6, 2], [7, 1, 1], [7, 2, 1], [8, 3, 1], [8, 4, 1]]).map(([a, b, o]) => <Bond key={`${a}${b}`} a={P[a]} b={P[b]} order={o} opacity={made} />) : null}
        {atoms.map((x, n) => <Atom key={n} x={P[n][0]} y={P[n][1]} r={x.r} c={x.c} label={x.l} dark={x.c === H} />)}
        {i === 1 ? <g><Arrow x1={160} y1={196} x2={160} y2={166} color="#2563eb" /><Tag x={160} y={210} color="#2563eb">{L(t("energy in", "էներգիա է ծախսվում", "энергия затрачивается"), lang)}</Tag></g> : null}
        {i === 2 ? <Tag x={160} y={206} color="#c2410c">{L(t("energy out", "էներգիա է անջատվում", "энергия выделяется"), lang)}</Tag> : null}
        {i === 3 ? <Tag x={160} y={206} color="#4f46e5">CH₄ + 2O₂ → CO₂ + 2H₂O + Q</Tag> : null}
      </g>
    );
  },
};

/* ---------------- catalyst ---------------- */

/** The energy along the way: the products lie lower, as in burning. */
const hill = (h: number) => (x: number) => 112 + 34 / (1 + Math.exp((165 - x) / 11)) - h * Math.exp(-(((x - 150) / 32) ** 2));
const HI = hill(80), LO = hill(36);

/** Rolls a molecule with the given energy over the hill (or back from it) by v² = 2g(E − V); 60 places over the whole trip. */
function trip(V: (x: number) => number, y0: number) {
  const v = (x: number) => Math.sqrt(Math.max(0, 2 * 60 * (V(x) - y0)));
  let x = 24, dir = 1;
  const xs = [x];
  while (x < 298 && x >= 24 && xs.length < 9000) {
    if (dir > 0 && v(x + 0.4) < 4) dir = -1;
    x += dir * Math.max(4, v(x)) * 0.01;
    xs.push(x);
  }
  return el(61).map((k) => xs[Math.round((k / 60) * (xs.length - 1))]);
}
// the height each molecule can climb to; only the last one passes the high hill
const REACH = [84, 72, 62, 78, 26];
const TRIPS = [HI, LO].map((V) => REACH.map((y) => trip(V, y)));

const catalyst: Mech = {
  title: t("How a catalyst speeds up a reaction", "Ինչպես է կատալիզատորն արագացնում ռեակցիան", "Как катализатор ускоряет реакцию"),
  caps: [
    t("To react, molecules must climb an energy hill: the activation energy Eₐ.", "Փոխազդելու համար մոլեկուլները պետք է հաղթահարեն էներգետիկ «բլուր»՝ ակտիվացման էներգիան Eₐ։", "Чтобы прореагировать, молекулы должны преодолеть энергетический «холм» — энергию активации Eₐ."),
    t("Only the few molecules with enough energy get over, so the reaction is slow.", "Միայն բավական էներգիա ունեցող քիչ մոլեկուլներն են անցնում, ուստի ռեակցիան դանդաղ է։", "Перевалить могут лишь немногие молекулы с достаточной энергией, поэтому реакция идёт медленно."),
    t("A catalyst offers a different path with a lower hill. Many more molecules get over each second.", "Կատալիզատորն առաջարկում է այլ ճանապարհ՝ ավելի ցածր բլուրով։ Ամեն վայրկյան շատ ավելի մոլեկուլներ են անցնում։", "Катализатор открывает другой путь с более низким холмом. Каждую секунду перевалить успевает гораздо больше молекул."),
    t("The start and the end are the same and the catalyst is not used up: it only makes the way easier.", "Սկիզբը և վերջը նույնն են, իսկ կատալիզատորը չի ծախսվում․ այն միայն հեշտացնում է ճանապարհը։", "Начало и конец те же, а катализатор не расходуется: он лишь облегчает путь."),
  ],
  draw: (i, p, lang) => {
    const low = i >= 2, V = low ? LO : HI;
    const pts = (f: (x: number) => number) => el(71).map((k) => `${20 + k * 4},${f(20 + k * 4).toFixed(1)}`).join(" ");
    return (
      <g>
        {low ? <polygon points={`20,196 ${pts(HI)} 300,196`} fill="#fecdd3" opacity="0.35" /> : null}
        <polygon points={`20,196 ${pts(V)} 300,196`} fill={low ? "#bbf7d0" : "#fecdd3"} />
        <polygon points={`20,196 ${pts(V)} 300,196`} fill="url(#lit-face)" />
        <polyline points={pts(HI)} fill="none" stroke="#e11d48" strokeWidth="2.6" strokeDasharray={low ? "5 4" : undefined} />
        {low ? <polyline points={pts(LO)} fill="none" stroke="#16a34a" strokeWidth="3" /> : null}
        <Arrow x1={20} y1={196} x2={20} y2={14} color="#64748b" width={1.6} head={7} />
        <line x1="20" y1="196" x2="306" y2="196" stroke="#64748b" strokeWidth="1.6" />
        <text x="27" y="22" className="sim-axis is-name">E</text>
        <line x1="24" y1="112" x2="206" y2="112" stroke="#64748b" strokeWidth="0.8" strokeDasharray="3 3" />
        <Arrow x1={142} y1={112} x2={142} y2={HI(142) + 2} color="#e11d48" width={2} head={6} />
        <Tag x={156} y={low ? 60 : 76} color="#e11d48">Eₐ</Tag>
        {low ? <g><Arrow x1={153} y1={112} x2={153} y2={LO(153) + 2} color="#15803d" width={2} head={6} /><Tag x={176} y={104} color="#15803d">Eₐ′</Tag></g> : null}
        {i === 0 ? el(4).map((n) => { const x = 40 + n * 17 + Math.sin(TAU * p + n * 2) * 4; return <Ball key={n} x={x} y={HI(x) - 7} r={6} color="#4f46e5" />; }) : REACH.map((_, n) => {
          const q = (p + n * 0.21) % 1, xs = TRIPS[low ? 1 : 0][n], f = q * 60, a = Math.min(59, Math.floor(f)), x = lerp(xs[a], xs[a + 1], f - a);
          const passed = x > 165;
          return <Ball key={n} x={x} y={V(x) - 7} r={6} color={passed ? "#f59e0b" : "#4f46e5"} opacity={Math.min(1, q * 12, (1 - q) * 12)} />;
        })}
        <Tag x={66} y={132}>{L(t("reactants", "ելանյութեր", "реагенты"), lang)}</Tag>
        <Tag x={254} y={168}>{L(t("products", "արգասիքներ", "продукты"), lang)}</Tag>
        {low ? <Tag x={194} y={62} anchor="start" color="#15803d">{L(t("with catalyst", "կատալիզատորով", "с катализатором"), lang)}</Tag> : null}
      </g>
    );
  },
};

export const CHEM_A: Record<string, Mech> = { filtration, distillation, separate, ionic, covalent, metallic, electrolysis, dissolve, redox, combustion, catalyst };
