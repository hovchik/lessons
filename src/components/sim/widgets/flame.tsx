"use client";

import { useId, useState, type ReactNode } from "react";
import { ArtFrame } from "@/components/art/frame";
import { cn } from "@/lib/utils";
import { CPK } from "@/lib/sim/molecule";
import type { SimProps } from "../sim-block";
import { Note, Stage, useClock } from "../kit";
import { L, t } from "../labels";
import { Ball, Block, Glow, Shadow } from "../mech/draw";

/* ---------- lab kit, shared by the chemistry pictures ---------- */

type Pt = readonly [number, number];
export const TAU = Math.PI * 2;
const n1 = (v: number) => v.toFixed(1);

/** A smooth closed outline through the points. */
export function blob(pts: Pt[]) {
  const mid = (a: Pt, b: Pt) => `${n1((a[0] + b[0]) / 2)},${n1((a[1] + b[1]) / 2)}`;
  return `M${mid(pts[pts.length - 1], pts[0])} ${pts.map((p, i) => `Q${n1(p[0])},${n1(p[1])} ${mid(p, pts[(i + 1) % pts.length])}`).join(" ")} Z`;
}

/** One layer of a flame: waves of three frequencies run up it and grow towards the tip. */
function tongue(x: number, y: number, w: number, h: number, s: number, [a, b, c]: number[], seed: number) {
  const left: Pt[] = [], right: Pt[] = [];
  const H = h * (1 + 0.08 * Math.sin(a * s + seed) + 0.06 * Math.sin(c * s));
  for (let i = 0; i <= 9; i++) {
    const u = i / 9;
    const sway = w * 0.6 * u ** 1.4 * (0.5 * Math.sin(a * s - 3.2 * u + seed) + 0.32 * Math.sin(b * s - 6.1 * u + 2 * seed) + 0.18 * Math.sin(c * s - 10.7 * u + 3 * seed));
    const half = w * 0.98 * (u + 0.1) ** 0.45 * (1 - u) ** 0.75 * (1 + 0.12 * u * Math.sin(b * s - 5 * u));
    left.push([x + sway - half, y - H * u]);
    right.unshift([x + sway + half, y - H * u]);
  }
  return blob([...left, ...right]);
}

const YELLOW = ["#f97316", "#fbbf24", "#fff7d6"], GAS = ["#6366f1", "#60a5fa", "#e0f2fe"];
/** A layered turbulent flame standing on (x, y). `s` is the time; for a looping phase pass 2πp and keep the whole-number `f`. */
export function Fire({ x, y, w, h, s, f = [3, 5, 8], gas, colors = gas ? GAS : YELLOW }: { x: number; y: number; w: number; h: number; s: number; f?: number[]; gas?: boolean; colors?: string[] }) {
  return (
    <g>
      {gas || colors === YELLOW ? <Glow x={x} y={y - h * 0.45} r={h * 0.8} cool={gas} opacity={0.35} /> : null}
      <path d={tongue(x, y, w, h, s, f, 0.4)} fill={colors[0]} opacity={gas ? 0.4 : 0.6} />
      <path d={tongue(x, y, w * 0.74, h * 0.78, s, f, 1.1)} fill={colors[1]} opacity={gas ? 0.5 : 0.85} />
      <path d={tongue(x, y, w * 0.44, h * (gas ? 0.36 : 0.5), s, f, 1.9)} fill={colors[2]} opacity="0.9" />
    </g>
  );
}

/** A Bunsen burner standing at height `y`; its flame starts `h` above. */
export function Burner({ x, y, h = 30, fire = 22, s, f }: { x: number; y: number; h?: number; fire?: number; s: number; f?: number[] }) {
  return (
    <g>
      <Shadow x={x} y={y} r={18} />
      <Fire x={x} y={y - h + 1} w={fire * 0.42} h={fire} s={s} f={f} gas />
      <path d={`M${x - 14},${y} Q${x - 13},${y - 6} ${x - 5},${y - 7} L${x + 5},${y - 7} Q${x + 13},${y - 6} ${x + 14},${y} Z`} fill="#475569" />
      <path d={`M${x - 14},${y} Q${x - 13},${y - 6} ${x - 5},${y - 7} L${x + 5},${y - 7} Q${x + 13},${y - 6} ${x + 14},${y} Z`} fill="url(#lit-rod)" />
      <Block x={x - 4} y={y - h} w={8} h={h - 6} color="#b08d57" lit="rod" />
      <Block x={x - 5.5} y={y - 15} w={11} h={6} color="#94a3b8" lit="rod" rx={1} />
    </g>
  );
}

export const Bench = ({ y, h, w = 320 }: { y: number; h: number; w?: number }) => <Block x={0} y={y} w={w} h={h} color="#dfcdb2" />;

const EDGE = "#8294ab";
/** Clear glass over whatever is inside the outline `d`. */
export const Glass = ({ d }: { d: string }) => <path d={d} fill="url(#mat-glass)" stroke={EDGE} strokeWidth="1.5" strokeLinejoin="round" />;
/** The flat top of a liquid in a round vessel, seen a little from above. */
export const Surface = ({ x, y, r, color }: { x: number; y: number; r: number; color: string }) => (
  <g>
    <ellipse cx={x} cy={y} rx={Math.max(0, r)} ry={Math.max(1, r * 0.11)} fill={color} style={{ transition: "fill 500ms ease" }} />
    <ellipse cx={x} cy={y} rx={Math.max(0, r)} ry={Math.max(1, r * 0.11)} fill="#fff" fillOpacity="0.45" stroke="#fff" strokeOpacity="0.8" strokeWidth="0.6" />
  </g>
);

/** A beaker; (x, y) is its top left corner, `level` the filled part, `children` float in the liquid. */
export function Beaker({ x, y, w = 80, h = 90, level = 0.6, color = "#bae6fd", opacity = 0.75, children }: {
  x: number; y: number; w?: number; h?: number; level?: number; color?: string; opacity?: number; children?: ReactNode;
}) {
  const top = y + (h - 2) * (1 - level) + 1, B = y + h, R = x + w;
  const wall = `L${x},${B - 8} Q${x},${B} ${x + 8},${B} L${R - 8},${B} Q${R},${B} ${R},${B - 8}`;
  const liquid = `M${x},${top} ${wall} L${R},${top} Z`;
  return (
    <g>
      <Shadow x={x + w / 2} y={B} r={w * 0.52} />
      <ellipse cx={x + w / 2} cy={y} rx={w / 2 + 1} ry={w * 0.055} fill="#fff" fillOpacity="0.5" stroke={EDGE} strokeWidth="1" />
      {level > 0 ? (
        <g opacity={opacity}>
          <path d={liquid} fill={color} style={{ transition: "fill 500ms ease" }} />
          <path d={liquid} fill="url(#lit-rod)" opacity="0.35" />
          <Surface x={x + w / 2} y={top} r={w / 2} color={color} />
        </g>
      ) : null}
      {children}
      <Glass d={`M${x - 4},${y - 2} Q${x},${y} ${x},${y + 5} ${wall} L${R},${y}`} />
      {[0.3, 0.45, 0.6, 0.75].map((k) => <line key={k} x1={R - 11} x2={R - 4} y1={y + h * k} y2={y + h * k} stroke="#fff" strokeWidth="1.2" opacity="0.9" />)}
      <line x1={x + w * 0.1} x2={x + w * 0.1} y1={y + 9} y2={B - 12} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
    </g>
  );
}

/** Conical (Erlenmeyer) flask, `w` is the base width. */
export function Flask({ x, y, w = 90, h = 90, level = 0.4, color = "#e0f2fe", opacity = 0.8 }: { x: number; y: number; w?: number; h?: number; level?: number; color?: string; opacity?: number }) {
  const neck = w * 0.13, nh = h * 0.28, cx = x + w / 2, B = y + h, R = x + w;
  const top = B - (h - nh) * level, half = w / 2 - (w / 2 - neck) * level;
  const base = `L${x + 3},${B - 7} Q${x},${B} ${x + 9},${B} L${R - 9},${B} Q${R},${B} ${R - 3},${B - 7}`;
  return (
    <g>
      <Shadow x={cx} y={B} r={w * 0.52} />
      <ellipse cx={cx} cy={y} rx={neck + 1.5} ry="1.8" fill="#fff" fillOpacity="0.6" stroke={EDGE} />
      {level > 0 ? (
        <g opacity={opacity}>
          <path d={`M${cx - half},${top} ${base} L${cx + half},${top} Z`} fill={color} style={{ transition: "fill 500ms ease" }} />
          <path d={`M${cx - half},${top} ${base} L${cx + half},${top} Z`} fill="url(#lit-rod)" opacity="0.35" />
          <Surface x={cx} y={top} r={half} color={color} />
        </g>
      ) : null}
      <Glass d={`M${cx - neck},${y} L${cx - neck},${y + nh} ${base} L${cx + neck},${y + nh} L${cx + neck},${y}`} />
      <line x1={cx - neck - 1} y1={y + nh + 7} x2={x + w * 0.16} y2={B - 12} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
    </g>
  );
}

/** Graduated burette with a tap; `level` is the fraction still inside. */
export function Burette({ x, y, h = 120, level = 1, color = "#e0e7ff", open = false }: { x: number; y: number; h?: number; level?: number; color?: string; open?: boolean }) {
  const w = 12, cx = x + w / 2, top = y + 4 + (h - 4) * (1 - level);
  return (
    <g>
      <rect x={x} y={top} width={w} height={Math.max(0, y + h - top)} fill={color} />
      {level > 0 ? <path d={`M${x},${top} Q${cx},${top + 4} ${x + w},${top}`} fill="#fbfcff" stroke="#6366f1" strokeWidth="0.8" /> : null}
      <path d={`M${x + 1},${y + h} L${cx - 1.8},${y + h + 6} L${cx - 1.2},${y + h + 18} L${cx + 1.2},${y + h + 18} L${cx + 1.8},${y + h + 6} L${x + w - 1},${y + h} Z`} fill={color} stroke={EDGE} />
      <Glass d={`M${x},${y} L${x},${y + h} L${x + w},${y + h} L${x + w},${y}`} />
      {Array.from({ length: 21 }, (_, i) => <line key={i} x1={x} x2={x + (i % 4 === 0 ? 7 : 4)} y1={y + 4 + ((h - 4) * i) / 20} y2={y + 4 + ((h - 4) * i) / 20} stroke="#475569" strokeWidth="0.6" />)}
      <circle cx={cx} cy={y + h + 8} r="3.6" fill="#e2e8f0" stroke={EDGE} />
      <g transform={`rotate(${open ? 90 : 0} ${cx} ${y + h + 8})`}><Block x={cx - 9} y={y + h + 6} w={18} h={4} rx={2} color="#2563eb" lit="bar" /></g>
    </g>
  );
}

/** Bubbles rising in a box; they swell and speed up on the way. The phase `p` in 0..1 loops. */
export function Bubbles({ x, y, w, h, n = 8, p, r = 2.5, color = "#fff", seed = 1 }: { x: number; y: number; w: number; h: number; n?: number; p: number; r?: number; color?: string; seed?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const ph = (p + i / n) % 1, R = r * (0.45 + 0.6 * ph);
        const cx = x + (((i * 37 + seed * 13) % 97) / 97) * w + Math.sin(ph * 14 + i) * 1.6, cy = y + h - h * ph ** 1.3;
        return (
          <g key={i} opacity={Math.min(1, (1 - ph) * 8)}>
            <circle cx={cx} cy={cy} r={R} fill={color} fillOpacity="0.55" stroke="#64748b" strokeWidth="0.6" />
            <circle cx={cx - R * 0.35} cy={cy - R * 0.35} r={R * 0.28} fill="#fff" />
          </g>
        );
      })}
    </g>
  );
}

/** Drops that grow on a tip at y0, break off and fall freely to y1; `n` per loop. */
export function Drip({ x, y0, y1, p, n = 2, color = "#38bdf8" }: { x: number; y0: number; y1: number; p: number; n?: number; color?: string }) {
  const q = (p * n) % 1, grow = Math.min(1, q / 0.55), fall = Math.max(0, (q - 0.55) / 0.35);
  if (fall > 1) return <ellipse cx={x} cy={y1} rx={(fall - 1) * 40} ry={(fall - 1) * 5} fill="none" stroke="#fff" strokeWidth="1" />;
  const y = y0 + 2 + (y1 - y0 - 2) * fall * fall, r = 0.6 + 1.9 * grow;
  return (
    <g>
      <path d={`M${x},${y - r * 2.2} C${x + r * 0.4},${y - r} ${x + r},${y - r * 0.5} ${x + r},${y} A${r},${r} 0 0 1 ${x - r},${y} C${x - r},${y - r * 0.5} ${x - r * 0.4},${y - r} ${x},${y - r * 2.2} Z`} fill={color} />
      <circle cx={x - r * 0.3} cy={y} r={r * 0.3} fill="#fff" opacity="0.8" />
    </g>
  );
}

/**
 * Liquid in a tilted vessel w × h with the pouring lip at (0, 0), turned by `th` clockwise: the
 * surface stays level and never stands above the lip. `area` is what was inside; returns what is left.
 */
export function tilted(w: number, h: number, th: number, area: number) {
  const c = Math.cos(th), s = Math.sin(th);
  const box = [[-w, 0], [0, 0], [0, h], [-w, h]].map(([x, y]) => [x * c - y * s, x * s + y * c] as const);
  const below = (l: number) => {
    const out: Pt[] = [];
    box.forEach((a, i) => {
      const b = box[(i + 1) % 4];
      if (a[1] >= l) out.push(a);
      if (a[1] >= l !== b[1] >= l) out.push([a[0] + ((b[0] - a[0]) * (l - a[1])) / (b[1] - a[1]), l]);
    });
    return { pts: out, area: Math.abs(out.reduce((sum, a, i) => { const b = out[(i + 1) % out.length]; return sum + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2 };
  };
  let lo = -w - h, hi = w + h;
  for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (below(m).area > area) lo = m; else hi = m; }
  const level = Math.max(hi, 0);
  return { box, level, ...below(level) };
}

/** The tilted vessel itself, with its lip at (x, y); `flip` pours to the left. */
export function Pouring({ x, y, w, h, th, area, color, flip, children }: { x: number; y: number; w: number; h: number; th: number; area: number; color: string; flip?: boolean; children?: ReactNode }) {
  const v = tilted(w, h, th, area);
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})${flip ? " scale(-1 1)" : ""}`}>
      {v.pts.length > 2 ? <polygon points={v.pts.map((a) => a.map(n1).join(",")).join(" ")} fill={color} opacity="0.8" /> : null}
      {children}
      <g transform={`rotate(${n1((th * 180) / Math.PI)})`}>
        <Glass d={`M3,-3 Q0,0 0,5 L0,${h - 7} Q0,${h} -7,${h} L${7 - w},${h} Q${-w},${h} ${-w},${h - 7} L${-w},0`} />
        <line x1={7 - w} x2={7 - w} y1="8" y2={h - 12} stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
      </g>
    </g>
  );
}

/** A lit ball with a symbol on it. */
export function Atom({ x, y, r = 9, c, label, dark, opacity }: { x: number; y: number; r?: number; c: string; label?: string; dark?: boolean; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <Ball x={x} y={y} r={r} color={c} />
      {label ? <text x={x} y={y + r * 0.32} textAnchor="middle" fontSize={n1(Math.min(10, r * 1.05, (3.5 * r) / (label.length + 0.6)))} fontWeight="900" fill={dark ? "#1e1b4b" : "#fff"}>{label}</text> : null}
    </g>
  );
}

/** A stick between two atoms: one, two or three lit rods. */
export function Bond({ a, b, w = 5, order = 1, opacity }: { a: readonly number[]; b: readonly number[]; w?: number; order?: number; opacity?: number }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, wide = order === 1 ? w : w * 0.62;
  const rod = (o: number, d: number) => ({ x1: n1(a[0] + nx * o - d), y1: n1(a[1] + ny * o - d), x2: n1(b[0] + nx * o - d), y2: n1(b[1] + ny * o - d) });
  return (
    <g opacity={opacity} strokeLinecap="round">
      {(order === 1 ? [0] : order === 2 ? [-3.2, 3.2] : [-4.6, 0, 4.6]).map((o) => (
        <g key={o}>
          <line {...rod(o, 0)} stroke="#64748b" strokeWidth={wide} />
          <line {...rod(o, 0.65)} stroke="#cbd5e1" strokeWidth={wide * 0.45} />
        </g>
      ))}
    </g>
  );
}

const sin = Math.sin, cos = Math.cos;
/** Small molecules as touching balls: element, radius, place. H₂O and NO₂ open towards +x. */
const SHAPES: Record<string, Array<[string, number, number, number]>> = {
  H2: [["H", 3.4, -2.3, 0], ["H", 3.4, 2.3, 0]],
  N2: [["N", 5, -3.4, 0], ["N", 5, 3.4, 0]],
  O2: [["O", 5, -3.6, 0], ["O", 5, 3.6, 0]],
  Cl2: [["Cl", 6, -4.6, 0], ["Cl", 6, 4.6, 0]],
  H2O: [["H", 3.2, 6.2 * cos(0.912), 6.2 * sin(0.912)], ["H", 3.2, 6.2 * cos(0.912), -6.2 * sin(0.912)], ["O", 5, 0, 0]],
  CO2: [["O", 4.8, -7, 0], ["O", 4.8, 7, 0], ["C", 5, 0, 0]],
  CO: [["O", 4.8, 3.6, 0], ["C", 5, -3.4, 0]],
  SO2: [["O", 4.8, 7 * cos(1.04), 7 * sin(1.04)], ["O", 4.8, 7 * cos(1.04), -7 * sin(1.04)], ["S", 6, 0, 0]],
  SO3: [["O", 4.8, 0, -7.6], ["O", 4.8, -6.6, 3.8], ["O", 4.8, 6.6, 3.8], ["S", 6, 0, 0]],
  NO2: [["O", 4.4, 6 * cos(1.17), 6 * sin(1.17)], ["O", 4.4, 6 * cos(1.17), -6 * sin(1.17)], ["N", 4.6, 0, 0]],
  N2O4: [["O", 4.4, 6, 5.6], ["O", 4.4, 6, -5.6], ["O", 4.4, -6, 5.6], ["O", 4.4, -6, -5.6], ["N", 4.6, 3.6, 0], ["N", 4.6, -3.6, 0]],
  NH3: [["H", 3.2, -4.8, 2.6], ["H", 3.2, 4.8, 2.6], ["N", 5, 0, 0], ["H", 3.2, 0.4, 4.6]],
};
export function Molec({ f, x, y, a = 0, k = 1, opacity }: { f: string; x: number; y: number; a?: number; k?: number; opacity?: number }) {
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1((a * 180) / Math.PI)}) scale(${k})`} opacity={opacity}>
      {SHAPES[f].map(([el, r, dx, dy], i) => <Ball key={i} x={dx} y={dy} r={r} color={el === "H" ? "#e2e8f0" : CPK[el]} />)}
    </g>
  );
}

/* ---------- flame tests ---------- */

const W = {
  title: t("Experiment: flame tests", "Փորձ․ բոցի գունավորում", "Опыт: окрашивание пламени"),
  hint: t(
    "Dip a clean wire loop into a salt and hold it in the flame. Heat lifts the metal's electrons to higher levels; when they fall back they give out light of a colour that belongs to that metal only.",
    "Մաքուր մետաղալարի օղակը թաթախի՛ր աղի մեջ և մտցրո՛ւ բոցի մեջ։ Ջերմությունը մետաղի էլեկտրոնները բարձրացնում է ավելի բարձր մակարդակներ․ հետ իջնելիս նրանք ճառագում են միայն այդ մետաղին բնորոշ գույնի լույս։",
    "Окуни чистую проволочную петлю в соль и внеси в пламя. Тепло поднимает электроны металла на более высокие уровни; возвращаясь, они испускают свет цвета, присущего только этому металлу.",
  ),
  dip: t("Into the flame", "Բոցի մեջ", "В пламя"),
  out: t("Take out", "Հանել", "Вынуть"),
  why: t("This is how chemists find a metal in a sample, and how fireworks get their colours.", "Այսպես են քիմիկոսները հայտնաբերում մետաղը նմուշում, և այսպես են հրավառությունները գույն ստանում։", "Так химики находят металл в образце, и так фейерверки получают свои цвета."),
};

export const SALTS: Record<string, { color: string; name: ReturnType<typeof t> }> = {
  Li: { color: "#e11d48", name: t("crimson", "մուգ կարմիր", "карминово-красный") },
  Na: { color: "#facc15", name: t("bright yellow", "վառ դեղին", "ярко-жёлтый") },
  K: { color: "#c084fc", name: t("lilac", "մանուշակագույն", "фиолетовый") },
  Ca: { color: "#f97316", name: t("brick red", "աղյուսակարմիր", "кирпично-красный") },
  Sr: { color: "#dc2626", name: t("red", "կարմիր", "красный") },
  Ba: { color: "#84cc16", name: t("yellow-green", "դեղնականաչ", "жёлто-зелёный") },
  Cu: { color: "#14b8a6", name: t("blue-green", "կապտականաչ", "сине-зелёный") },
};

export default function Flame({ spec, lang }: SimProps) {
  const [salt, setSalt] = useState(spec.args[0] && SALTS[spec.args[0]] ? spec.args[0] : "Na");
  const [inside, setInside] = useState(false);
  const { t: s } = useClock({ autoplay: true });
  const id = useId();
  const c = SALTS[salt].color;
  const f = [6.1, 6.1 * Math.SQRT2, 6.1 * Math.E]; // no common period: the flame never repeats
  const shown = { opacity: inside ? 1 : 0, transition: `opacity 500ms ease ${inside ? "450ms" : "0ms"}` };
  return (
    <ArtFrame kind="experiment" title={L(W.title, lang)} body={spec.body || L(W.hint, lang)}>
      <Stage w={320} h={200} label={L(W.title, lang)} bg="#1b1838">
        <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity="0.5" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient></defs>
        <Block x={0} y={184} w={320} h={16} color="#4a3a2c" />
        <Burner x={140} y={186} h={48} fire={104} s={s} f={f} />
        <g style={shown}>
          <circle cx={140} cy={80} r={120 + 4 * Math.sin(f[1] * s)} fill={`url(#${id})`} />
          <ellipse cx={140} cy={188} rx="110" ry="8" fill={c} opacity="0.2" />
          <Fire x={140} y={112} w={42} h={90} s={s} f={f} colors={[c, c, `color-mix(in srgb, ${c} 35%, #fff)`]} />
        </g>
        <g style={{ transform: `translate(${inside ? 0 : 78}px, ${inside ? 0 : -24}px)`, transition: "transform 600ms ease" }}>
          <line x1={146} y1={103} x2={246} y2={74} stroke="#94a3b8" strokeWidth="1.6" />
          <line x1={146} y1={103} x2={176} y2={94} stroke="#fb923c" strokeWidth="1.8" style={shown} />
          <circle cx={141} cy={104.5} r="5" fill="none" stroke="#94a3b8" strokeWidth="1.6" />
          <circle cx={141} cy={104.5} r="5" fill="none" stroke="#fdba74" strokeWidth="1.8" style={shown} />
          {[[-2, -1], [2, 0], [0, 2.4], [-1, 1]].map(([x, y], i) => <Block key={i} x={139.5 + x} y={103 + y} w={3} h={3} color={salt === "Cu" ? "#5eead4" : "#f8fafc"} />)}
          <g transform="rotate(-16 246 74)"><Block x={244} y={69.5} w={56} h={9} rx={4} color="#92400e" lit="bar" /></g>
        </g>
        {inside ? <text x={14} y={24} className="sim-tag" fill={c}>{salt}: {L(SALTS[salt].name, lang)}</text> : null}
      </Stage>
      <div className="art-row">
        <button type="button" className="art-btn is-primary" onClick={() => setInside(!inside)}>{L(inside ? W.out : W.dip, lang)}</button>
      </div>
      {inside ? <Note>{L(W.why, lang)}</Note> : null}
      <div className="art-chips">
        {Object.keys(SALTS).map((s) => (
          <button key={s} type="button" className={cn("art-chip", s === salt && "is-active")} onClick={() => setSalt(s)}>
            {s}Cl{s === "Ca" || s === "Sr" || s === "Ba" || s === "Cu" ? "₂" : ""}
          </button>
        ))}
      </div>
    </ArtFrame>
  );
}
