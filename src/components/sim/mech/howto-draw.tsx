"use client";

import type { ReactNode } from "react";
import type { ArtLang, Tr } from "@/lib/art/spec";
import { L } from "../labels";
import { Ball, Glow, Shadow, ease } from "./draw";

/* Small drawing pieces shared by the how-to step players (mech/howto-*.tsx). */

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Eased progress that finishes halfway through the loop and then holds. */
export const K = (p: number) => ease(Math.min(1, p * 1.5));
/** A gentle back-and-forth wobble, -1…1. */
export const wob = (p: number, n = 2) => Math.sin(p * Math.PI * 2 * n);

/** A point on the picture. */
export type Pt = [number, number];
/** Same step, shifted phase: for rows of drops, bubbles or puffs that follow each other without a jump. */
export const cyc = (p: number, shift = 0) => (((p + shift) % 1) + 1) % 1;
/** Progress of the part of k between a and b, 0…1. */
export const part = (k: number, a: number, b: number) => Math.min(1, Math.max(0, (k - a) / (b - a)));

export const INK = "#1e1b4b";
export const SKIN = "#f5c9a5";
export const SKIN_D = "#d69a6d";
export const GRASS = "#86efac";
export const SOIL = "#a16207";
export const WATER = "#38bdf8";
export const WOOD = "#92400e";
export const RED = "#dc2626";
export const GREEN = "#16a34a";

/** Text in the picture; `|` breaks the line. */
export const Tx = ({ x, y, s, lang, size = 9, fill = INK, anchor = "middle", w = 800 }: { x: number; y: number; s: Tr; lang: ArtLang; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; w?: number }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={w} fill={fill}>
    {L(s, lang).split("|").map((line, k) => <tspan key={k} x={x} dy={k ? size * 1.15 : 0}>{line}</tspan>)}
  </text>
);

/** A dashed curved arrow along an SVG path. */
export const Arrow = ({ d, c = "#7c3aed", w = 2, dash = true }: { d: string; c?: string; w?: number; dash?: boolean }) => (
  <g>
    <defs>
      <marker id={`howto-arr-${c.slice(1)}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 Z" fill={c} />
      </marker>
    </defs>
    <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash ? "4 3" : undefined} strokeLinecap="round" markerEnd={`url(#howto-arr-${c.slice(1)})`} />
  </g>
);

/** A round tick or cross badge. */
export const Mark = ({ x, y, ok, r = 9 }: { x: number; y: number; ok: boolean; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={ok ? GREEN : RED} stroke="#fff" strokeWidth="1.5" />
    {ok ? (
      <path d={`M${x - r * 0.45},${y} l${r * 0.3},${r * 0.35} l${r * 0.55},${-r * 0.7}`} stroke="#fff" strokeWidth={r * 0.28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d={`M${x - r * 0.4},${y - r * 0.4} l${r * 0.8},${r * 0.8} M${x + r * 0.4},${y - r * 0.4} l${-r * 0.8},${r * 0.8}`} stroke="#fff" strokeWidth={r * 0.28} strokeLinecap="round" />
    )}
  </g>
);

/** One shape drawn in its colour and then lit. */
export const Lit = ({ d, c, lit = "face", stroke, sw = 1, opacity }: { d: string; c: string; lit?: "face" | "rod" | "bar" | "ball"; stroke?: string; sw?: number; opacity?: number }) => (
  <g opacity={opacity}>
    <path d={d} fill={c} />
    <path d={d} fill={`url(#lit-${lit})`} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
  </g>
);

const disc = (x: number, y: number, r: number) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;

/** Foam: soap bubbles that sit close together and tremble. */
export function Bubbles({ x, y, w = 60, h = 30, n = 8, p = 0, color = "#e0f2fe" }: { x: number; y: number; w?: number; h?: number; n?: number; p?: number; color?: string }) {
  const out: ReactNode[] = [];
  for (let k = 0; k < n; k++) {
    const a = k * 2.4, d = Math.sqrt((k + 0.5) / n) / 2;
    const bx = x + Math.cos(a) * d * w + Math.sin(p * 6.283 + k) * 1.2;
    const by = y + Math.sin(a) * d * h + Math.cos(p * 6.283 + k * 2) * 1.2;
    const r = 3 + ((k * 5) % 4) * 1.3;
    out.push(
      <g key={k}>
        <circle cx={bx} cy={by} r={r} fill={color} fillOpacity="0.8" stroke="#a5cfe8" strokeWidth="0.7" />
        <circle cx={bx - r * 0.35} cy={by - r * 0.35} r={r * 0.28} fill="#fff" />
      </g>,
    );
  }
  return <g>{out}</g>;
}

/** Puffs of steam or smoke that rise, spread and fade. */
export const Steam = ({ x, y, p, n = 4, h = 40, w = 10, c = "#cbd5e1" }: { x: number; y: number; p: number; n?: number; h?: number; w?: number; c?: string }) => (
  <g>
    {Array.from({ length: n }, (_, j) => {
      const f = cyc(p, j / n);
      return <circle key={j} cx={x + Math.sin(f * 5 + j * 2) * w * f + ((j % 3) - 1) * w * 0.5} cy={y - f * h} r={2.5 + f * w * 0.8} fill={c} opacity={0.65 * Math.sin(Math.PI * f)} />;
    })}
  </g>
);

/** Water falling straight down from a tap. */
export const Stream = ({ x, y, h, w = 8, p, c = "#7cc9f2" }: { x: number; y: number; h: number; w?: number; p: number; c?: string }) => (
  <g>
    <path d={`M${x - w / 2},${y} C${x - w / 2},${y + h * 0.3} ${x - w * 0.36},${y + h * 0.5} ${x - w * 0.34},${y + h} H${x + w * 0.34} C${x + w * 0.36},${y + h * 0.5} ${x + w / 2},${y + h * 0.3} ${x + w / 2},${y} Z`} fill={c} opacity="0.75" />
    <line x1={x - w * 0.12} y1={y} x2={x - w * 0.12} y2={y + h} stroke="#fff" strokeWidth={w * 0.2} strokeDasharray="14 10" strokeDashoffset={-p * 144} opacity="0.75" />
    <line x1={x + w * 0.2} y1={y} x2={x + w * 0.2} y2={y + h} stroke="#fff" strokeWidth={w * 0.12} strokeDasharray="8 16" strokeDashoffset={-p * 168} opacity="0.7" />
  </g>
);

/** A flickering flame; s is its height in px. */
export function Flame({ x, y, s = 30, p = 0 }: { x: number; y: number; s?: number; p?: number }) {
  const T = Math.PI * 2;
  const h = s * (1 + Math.sin(p * T * 3) * 0.07 + Math.sin(p * T * 5 + 1) * 0.05), w = s * 0.36;
  const sway = Math.sin(p * T * 2) * w * 0.3;
  const tongue = (f: number, g: number) => `M${x + sway * f},${y - h * f} C${x + sway * f + w * 0.2},${y - h * f * 0.72} ${x + w * g * 1.15},${y - h * f * 0.5} ${x + w * g},${y - h * f * 0.2} C${x + w * g * 0.9},${y} ${x - w * g * 0.9},${y} ${x - w * g},${y - h * f * 0.2} C${x - w * g * 1.2},${y - h * f * 0.48} ${x + sway * f - w * 0.35},${y - h * f * 0.6} ${x + sway * f},${y - h * f} Z`;
  return (
    <g>
      <Glow x={x} y={y - h * 0.4} r={s * 0.9} opacity={0.55} />
      <path d={tongue(1, 1)} fill="#ea580c" opacity="0.92" />
      <path d={tongue(0.74, 0.74)} fill="#fb923c" />
      <path d={tongue(0.52, 0.5)} fill="#fde047" />
      <path d={tongue(0.28, 0.28)} fill="#fffbeb" />
    </g>
  );
}

/** A water drop. */
export const Drop = ({ x, y, s = 6, fill = WATER }: { x: number; y: number; s?: number; fill?: string }) => (
  <g>
    <path d={`M${x},${y - s} C${x + s * 0.3},${y - s * 0.4} ${x + s * 0.7},${y} ${x + s * 0.65},${y + s * 0.35} C${x + s * 0.55},${y + s * 1.05} ${x - s * 0.55},${y + s * 1.05} ${x - s * 0.65},${y + s * 0.35} C${x - s * 0.7},${y} ${x - s * 0.3},${y - s * 0.4} ${x},${y - s} Z`} fill={fill} />
    <circle cx={x - s * 0.22} cy={y + s * 0.2} r={s * 0.18} fill="#fff" opacity="0.8" />
  </g>
);

export const Sun = ({ x, y, r = 14, p = 0 }: { x: number; y: number; r?: number; p?: number }) => (
  <g>
    <Glow x={x} y={y} r={r * 2.6} opacity={0.85 + Math.sin(p * Math.PI * 2) * 0.08} />
    <Ball x={x} y={y} r={r} color="#fcd34d" />
  </g>
);

export const Tree = ({ x, y, s = 1, fill = "#3f9142" }: { x: number; y: number; s?: number; fill?: string }) => {
  const crown = [[0, -36, 13], [-11, -28, 11], [11, -28, 11], [-5, -22, 9], [6, -21, 9], [1, -29, 13]].map(([a, b, r]) => disc(x + a * s, y + b * s, r * s)).join(" ");
  return (
    <g>
      <Shadow x={x} y={y} r={15 * s} />
      <Lit d={`M${x - 3.6 * s},${y + s} Q${x - 2 * s},${y - 8 * s} ${x - 2.4 * s},${y - 22 * s} h${4.6 * s} Q${x + 2 * s},${y - 8 * s} ${x + 4 * s},${y + s} Z`} c="#7a5230" lit="rod" />
      <path d={`M${x},${y - 13 * s} l${-6 * s},${-8 * s} M${x},${y - 12 * s} l${6 * s},${-9 * s}`} stroke="#6b4526" strokeWidth={1.8 * s} strokeLinecap="round" />
      <path d={crown} fill={fill} />
      <path d={[[-6, -36, 7], [6, -32, 6], [-13, -29, 5]].map(([a, b, r]) => disc(x + a * s, y + b * s, r * s)).join(" ")} fill="#fff" opacity="0.13" />
      <path d={[[6, -20, 7], [-6, -19, 6], [15, -25, 6]].map(([a, b, r]) => disc(x + a * s, y + b * s, r * s)).join(" ")} fill="#052e16" opacity="0.16" />
    </g>
  );
};

/* ---- people: joints come from where the hands and feet are, so limbs keep their length ---- */

/** A limb of two bones: where the elbow or knee is, and where the end really gets to. */
const limb = (a: Pt, to: Pt, l1: number, l2: number, bend: number): [Pt, Pt] => {
  const dx = to[0] - a[0], dy = to[1] - a[1];
  const d = Math.min(l1 + l2 - 0.01, Math.max(Math.abs(l1 - l2) + 0.01, Math.hypot(dx, dy)));
  const t = Math.atan2(dy, dx), q = Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  return [[a[0] + Math.cos(t + bend * q) * l1, a[1] + Math.sin(t + bend * q) * l1], [a[0] + Math.cos(t) * d, a[1] + Math.sin(t) * d]];
};

/** Outline of a bone with flesh on it: wide at one end, narrow at the other. */
export const bone = (a: Pt, b: Pt, r1: number, r2: number) => {
  const t = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(t), ny = Math.cos(t);
  return `M${a[0] + nx * r1},${a[1] + ny * r1} L${b[0] + nx * r2},${b[1] + ny * r2} A${r2},${r2} 0 0 0 ${b[0] - nx * r2},${b[1] - ny * r2} L${a[0] - nx * r1},${a[1] - ny * r1} A${r1},${r1} 0 0 0 ${a[0] + nx * r1},${a[1] + ny * r1} Z`;
};

const Piece = ({ d, c, far }: { d: string; c: string; far?: boolean }) => (
  <g><path d={d} fill={c} />{far ? <path d={d} fill="#0f172a" opacity="0.24" /> : <path d={d} fill="url(#lit-face)" />}</g>
);

type Look = { shirt?: string; pants?: string; hair?: string; skin?: string; long?: boolean };

/** A head in profile looking to the right, centred on the skull; u = 1 % of an adult's height. */
export function HeadSide({ x, y, u, dir = 1, rot = 0, hair = "#4a2f1b", skin = SKIN, shut, open }: { x: number; y: number; u: number; dir?: 1 | -1; rot?: number; hair?: string; skin?: string; shut?: boolean; open?: boolean }) {
  const face = `M1.5,-6.8 C4.4,-6.6 5.5,-4.4 5.4,-2.2 C5.4,-1.5 5.6,-0.9 6.1,0 L7.2,1.5 Q7.3,2.2 6,2.3 L6.2,3.2 L5.7,3.7 L6,4.5 C6,5.2 5.5,5.4 5.6,6 C5.4,7.1 4,7.2 3,6.9 C1.4,6.4 -0.2,5.8 -1.2,4.6 L-2,7 L-5.4,5 C-6.6,2 -6.8,0 -6.4,-1.5 C-6.2,-5 -3,-6.9 1.5,-6.8 Z`;
  const near = u > 2;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${dir * u},${u})`}>
      <path d={face} fill={skin} />
      <path d={face} fill="url(#lit-face)" />
      <path d="M5.2,-3.6 C5.2,-6.9 2.5,-8 -0.5,-8 C-5,-8 -7.6,-5 -7.4,-0.5 C-7.3,2.5 -6.4,4.6 -4.8,5.2 C-4.2,3.4 -3.4,1.8 -2.6,0.2 C-2,-1.6 -1,-2.8 1,-3 C2.5,-3.1 4,-3.2 5.2,-3.6 Z" fill={hair} />
      <path d="M2,-7.4 C-3,-8 -6.4,-5 -6.8,-1" stroke="#fff" strokeWidth="0.9" fill="none" opacity="0.18" />
      <ellipse cx={-1.4} cy={0.9} rx={1.25} ry={1.8} fill={skin} stroke={SKIN_D} strokeWidth="0.4" />
      {shut ? (
        <path d="M3.2,-0.6 Q4,-0.1 4.8,-0.6" stroke={INK} strokeWidth="0.4" fill="none" strokeLinecap="round" />
      ) : (
        <g>
          {near ? <ellipse cx={4.1} cy={-0.7} rx={0.95} ry={0.65} fill="#fff" /> : null}
          <ellipse cx={4.35} cy={-0.7} rx={0.5} ry={0.62} fill={INK} />
        </g>
      )}
      <path d="M3,-2.1 Q4.2,-2.6 5.1,-2" stroke={hair} strokeWidth="0.45" fill="none" strokeLinecap="round" />
      {open ? <ellipse cx={5.2} cy={3.9} rx={0.95} ry={0.8} fill="#7f1d1d" /> : <path d="M5.9,3.7 Q5,3.9 4.4,3.7" stroke="#b4654a" strokeWidth="0.4" fill="none" strokeLinecap="round" />}
      {near ? <path d="M5.9,1.9 Q5.4,2.1 5.2,1.7 M-1.9,0 Q-0.8,-0.3 -0.9,1.1 Q-1,1.9 -1.6,1.9" stroke={SKIN_D} strokeWidth="0.35" fill="none" /> : null}
    </g>
  );
}

/** Where a point of the face is in the picture for a `Side` person (local head units, e.g. nose tip [7.2, 1.5], mouth [6, 3.7]). */
export const faceAt = ({ hip, u, kid, dir = 1, lean = 0, nod = 0 }: Pick<SideProps, "hip" | "u" | "kid" | "dir" | "lean" | "nod">, [fx, fy]: Pt): Pt => {
  const a = (lean * dir * Math.PI) / 180, b = ((lean + nod) * dir * Math.PI) / 180, hs = kid ? 1.38 : 1;
  const x = (1.4 + Math.sin((nod * Math.PI) / 180) * 5) * dir, y = 37.5 + 4.5 * hs;
  return [hip[0] + (x * Math.cos(a) + y * Math.sin(a) + (fx * dir * Math.cos(b) - fy * Math.sin(b)) * hs) * u, hip[1] + (x * Math.sin(a) - y * Math.cos(a) + (fx * dir * Math.sin(b) + fy * Math.cos(b)) * hs) * u];
};

type SideProps = Look & {
  /** the hip joint; everything else hangs from it */
  hip: Pt;
  /** 1 % of the grown-up height */
  u: number;
  kid?: boolean;
  dir?: 1 | -1;
  /** degrees the trunk leans forward */
  lean?: number;
  /** degrees the head drops forward, on top of the lean */
  nod?: number;
  /** near and far hand */
  hands?: [Pt | null, Pt | null];
  /** near and far ankle */
  feet: [Pt, Pt];
  /** turn of the shoes, for kneeling and lying */
  toes?: number;
  shut?: boolean;
  open?: boolean;
  /** how far the chest is pushed in, in u */
  press?: number;
  /** draw all but the near arm, or only the near arm (to put something between them) */
  show?: "body" | "arm";
};

/** A person from the side. Limbs are solved from the hip, hands and feet, all given in picture coordinates. */
export function Side({ hip, u, kid, dir = 1, lean = 0, nod = 0, hands = [null, null], feet, toes = 0, shut, open, press = 0, show, shirt = "#6366f1", pants = "#334155", hair = "#4a2f1b", skin = SKIN, long }: SideProps) {
  const a = (lean * dir * Math.PI) / 180;
  const up = (x: number, y: number): Pt => [hip[0] + (x * dir * Math.cos(a) + y * Math.sin(a)) * u, hip[1] + (x * dir * Math.sin(a) - y * Math.cos(a)) * u];
  const sh = up(0, 28.5);
  const hs = kid ? 1.38 : 1;
  const head = up(1.4 + Math.sin((nod * Math.PI) / 180) * 5, 37.5 + 4.5 * hs);
  const arm = (to: Pt | null, far: boolean) => {
    const [elbow, wrist] = limb(sh, to ?? [sh[0] + (far ? 1 : 3) * dir * u, sh[1] + 30 * u], 17 * u, 14.5 * u, dir);
    const t = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]);
    const palm: Pt = [wrist[0] + Math.cos(t) * 3.6 * u, wrist[1] + Math.sin(t) * 3.6 * u];
    const tip = (turn: number, l: number, r: number) => bone(palm, [palm[0] + Math.cos(t + turn * dir) * l * u, palm[1] + Math.sin(t + turn * dir) * l * u], r * u, r * 0.75 * u);
    return (
      <g>
        <Piece d={`${bone(elbow, wrist, 2.2 * u, 1.55 * u)} ${bone(wrist, palm, 1.9 * u, 1.7 * u)} ${tip(0.15, 3.4, 1.5)} ${tip(-0.9, 2.6, 0.8)}`} c={skin} far={far} />
        <Piece d={long ? `${bone(sh, elbow, 3.3 * u, 2.6 * u)} ${bone(elbow, wrist, 2.6 * u, 2 * u)}` : bone(sh, [lerp(sh[0], elbow[0], 0.72), lerp(sh[1], elbow[1], 0.72)], 3.3 * u, 2.9 * u)} c={shirt} far={far} />
        {long ? null : <Piece d={bone([lerp(sh[0], elbow[0], 0.74), lerp(sh[1], elbow[1], 0.74)], elbow, 2.3 * u, 2.2 * u)} c={skin} far={far} />}
      </g>
    );
  };
  const leg = (to: Pt, far: boolean) => {
    const [knee, ankle] = limb(hip, to, 23 * u, 23 * u, -dir);
    return (
      <g>
        <g transform={`translate(${ankle[0]},${ankle[1]}) rotate(${toes * dir}) scale(${dir * u},${u})`}>
          <path d="M-3.2,-1.5 C-3.8,1 -3.6,3 -3.4,4 H8.6 C8.8,2.2 7,1.2 4.6,0.6 L2.4,-1.8 Z" fill={far ? "#1f2937" : "#374151"} />
          <path d="M-3.5,3.2 H8.7 V4.2 H-3.5 Z" fill="#e5e7eb" />
        </g>
        <Piece d={`${bone(hip, knee, 5.2 * u, 3.6 * u)} ${bone(knee, ankle, 3.6 * u, 2.6 * u)}`} c={pants} far={far} />
      </g>
    );
  };
  if (show === "arm") return arm(hands[0], false);
  const c = 6 - press;
  return (
    <g>
      {arm(hands[1], true)}
      {leg(feet[1], true)}
      <Piece d={bone(up(0.2, 29), [lerp(up(0.2, 29)[0], head[0], 0.8), lerp(up(0.2, 29)[1], head[1], 0.8)], 3 * u, 2.7 * u)} c={skin} />
      <HeadSide x={head[0]} y={head[1]} u={u * hs} dir={dir} rot={(lean + nod) * dir} hair={hair} skin={skin} shut={shut} open={open} />
      {leg(feet[0], false)}
      <g transform={`translate(${hip[0]},${hip[1]}) rotate(${lean * dir}) scale(${dir * u},${u})`}>
        {["shirt", "light"].map((k) => <path key={k} d={`M-5.4,3 C-6.4,-6 -5.2,-13 -6.4,-21 C-6.9,-28 -4.4,-32.4 -0.4,-33 C3.6,-32.8 ${5.4 - press * 0.4},-29.5 ${c},-22 C${c - 0.2},-15 5,-8 5.6,3 Z`} fill={k === "shirt" ? shirt : "url(#lit-face)"} />)}
      </g>
      {show === "body" ? null : arm(hands[0], false)}
    </g>
  );
}

/** Someone walking to the right (dir 1) or left at x; `far` is the distance walked, so the standing foot never slides. */
export function Walk({ x, y, h, far, ...rest }: Omit<SideProps, "hip" | "u" | "feet"> & { x: number; y: number; h: number; far: number }) {
  const u = h / 100, dir = rest.dir ?? 1, step = 26 * u;
  const foot = (shift: number): Pt => {
    const f = cyc(far / (step / 0.6), shift);
    return f < 0.6 ? [x + dir * (0.5 - f / 0.6) * step, y - 4 * u] : [x + dir * (-0.5 + (f - 0.6) / 0.4) * step, y - 4 * u - Math.sin(((f - 0.6) / 0.4) * Math.PI) * 5 * u];
  };
  const near = foot(0), other = foot(0.5);
  const hip: Pt = [x, y - 49 * u];
  const swing = (ankle: Pt): Pt => [x + (x - ankle[0]) * 0.9 + 3 * dir * u, y - 51 * u];
  return (
    <g>
      <Shadow x={x} y={y} r={13 * u} />
      <Side {...rest} hip={hip} u={u} lean={rest.lean ?? 3} feet={[near, other]} hands={rest.hands ?? [swing(near), swing(other)]} />
    </g>
  );
}

type FrontProps = Look & {
  /** the ground point between the feet */
  x: number;
  y: number;
  /** height in px */
  h: number;
  kid?: boolean;
  /** angle of each arm: 0 = down, 90 = sideways, 180 = up */
  arms?: [number, number];
  /** or where each hand is (left and right in the picture) */
  hands?: [Pt | null, Pt | null];
  mood?: "smile" | "calm" | "worry" | "talk" | "shut" | "none";
  /** height of the hips in % of the body height: lower to crouch or kneel */
  hipUp?: number;
  /** how long the trunk looks: less than 1 when it leans to us */
  trunk?: number;
  legs?: boolean;
  tilt?: number;
};

/** A person from the front, both feet on the ground. */
export function Front({ x, y, h, kid, arms = [14, 14], hands, mood = "calm", hipUp = 50, trunk = 1, legs = true, tilt = 0, shirt = "#6366f1", pants = "#334155", hair = "#4a2f1b", skin = SKIN, long }: FrontProps) {
  const u = h / 100, hs = kid ? 1.38 : 1;
  const hy = y - hipUp * u, sy = hy - 29.5 * u * trunk;
  const arm = (side: -1 | 1, deg: number, to?: Pt | null) => {
    const sx = x + side * 8.6 * u, a = (deg * Math.PI) / 180, b = ((deg < 90 ? deg - 9 : deg + 9) * Math.PI) / 180;
    const [elbow, wrist] = to ? limb([sx, sy], to, 17 * u, 14.5 * u, to[1] < sy ? side : -side) : [[sx + side * Math.sin(a) * 17 * u, sy + Math.cos(a) * 17 * u] as Pt, [sx + side * (Math.sin(a) * 17 + Math.sin(b) * 14.5) * u, sy + (Math.cos(a) * 17 + Math.cos(b) * 14.5) * u] as Pt];
    const t = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]);
    const palm: Pt = [wrist[0] + Math.cos(t) * 3.6 * u, wrist[1] + Math.sin(t) * 3.6 * u];
    const cut: Pt = long ? wrist : [lerp(sx, elbow[0], 0.7), lerp(sy, elbow[1], 0.7)];
    return (
      <g>
        <Piece d={`${bone([sx, sy], elbow, 2.3 * u, 2.2 * u)} ${bone(elbow, wrist, 2.2 * u, 1.55 * u)} ${bone(wrist, palm, 1.9 * u, 1.8 * u)}`} c={skin} />
        <Piece d={long ? `${bone([sx, sy], elbow, 3.2 * u, 2.6 * u)} ${bone(elbow, wrist, 2.6 * u, 2.1 * u)}` : bone([sx, sy], cut, 3.2 * u, 2.9 * u)} c={shirt} />
      </g>
    );
  };
  const leg = (side: -1 | 1) => {
    const [knee, ankle] = limb([x + side * 4 * u, hy], [x + side * 5 * u, y - 3.4 * u], 23 * u, 23.6 * u, -side);
    return (
      <g>
        <Piece d={bone([ankle[0] + side * 0.6 * u, ankle[1] + 0.6 * u], [ankle[0] + side * 1.6 * u, ankle[1] + 1 * u], 2.8 * u, 2.4 * u)} c="#374151" />
        <Piece d={`${bone([x + side * 4 * u, hy], knee, 4.7 * u, 3.5 * u)} ${bone(knee, ankle, 3.5 * u, 2.6 * u)}`} c={pants} />
      </g>
    );
  };
  return (
    <g>
      {legs ? <g><Shadow x={x} y={y} r={13 * u} />{leg(-1)}{leg(1)}</g> : null}
      <Piece d={bone([x, sy + 2 * u], [x, sy - 7 * u], 2.9 * u, 2.6 * u)} c={skin} />
      <g transform={`translate(${x},${hy}) scale(${u},${u * trunk})`}>
        {[shirt, "url(#lit-face)"].map((c) => <path key={c} d="M-3.2,-33 C-6,-32.4 -10,-32 -11,-28.6 L-8.4,-20 C-7.6,-13 -7.4,-7 -8.2,4 H8.2 C7.4,-7 7.6,-13 8.4,-20 L11,-28.6 C10,-32 6,-32.4 3.2,-33 Q0,-30.4 -3.2,-33 Z" fill={c} />)}
      </g>
      <g transform={`translate(${x},${sy - 8 * u - 5 * u * hs}) rotate(${tilt}) scale(${u * hs})`}>
        <path d="M-5.6,0.6 a1.1,1.5 0 1 0 0.4,2 M5.6,0.6 a1.1,1.5 0 1 1 -0.4,2" fill={skin} stroke={SKIN_D} strokeWidth="0.3" />
        {[skin, "url(#lit-face)"].map((c) => <path key={c} d="M0,-6.8 C4,-6.8 5.6,-4 5.5,-0.5 C5.4,3.4 3.4,6.8 0,6.8 C-3.4,6.8 -5.4,3.4 -5.5,-0.5 C-5.6,-4 -4,-6.8 0,-6.8 Z" fill={c} />)}
        <path d="M-5.7,0.2 C-6.6,-5 -4,-8 0,-8 C4,-8 6.6,-5 5.7,0.2 C5,-1.4 4.8,-3 4,-3.9 C1.6,-3 -2,-3 -3.2,-4.4 C-4.6,-3 -5,-1.4 -5.7,0.2 Z" fill={hair} />
        {mood === "none" ? null : (
          <g fill="none" stroke={INK} strokeWidth="0.55" strokeLinecap="round">
            {mood === "shut" ? <path d="M-3.1,0.2 q0.9,0.6 1.8,0 M1.3,0.2 q0.9,0.6 1.8,0" /> : <path d="M-2.2,-0.1 v0.5 M2.2,-0.1 v0.5" strokeWidth="1.15" />}
            <path d={mood === "worry" ? "M-3.2,-1.7 L-1.4,-2.2 M3.2,-1.7 L1.4,-2.2" : "M-3.2,-1.8 q0.9,-0.6 1.8,0 M1.4,-1.8 q0.9,-0.6 1.8,0"} stroke={hair} />
            <path d="M0,0.8 q0.7,1.3 -0.3,1.6" stroke={SKIN_D} strokeWidth="0.4" />
            {mood === "talk" ? <ellipse cx={0} cy={4.1} rx={1.4} ry={1} fill="#7f1d1d" stroke="none" /> : <path d={mood === "smile" ? "M-2,3.5 q2,1.8 4,0" : mood === "worry" ? "M-1.6,4.4 q1.6,-1.2 3.2,0" : "M-1.6,3.9 q1.6,0.7 3.2,0"} stroke="#a5503c" />}
          </g>
        )}
      </g>
      {arm(-1, arms[0], hands?.[0])}
      {arm(1, arms[1], hands?.[1])}
    </g>
  );
}

/** A schoolchild about 50·s px tall: `arms` gives the angle of each arm in degrees (0 = down, 90 = sideways). */
export const Kid = ({ x, y, s = 1, face = true, mood = "smile", ...rest }: { x: number; y: number; s?: number; face?: boolean } & Omit<FrontProps, "h" | "kid" | "x" | "y">) => (
  <Front x={x} y={y} h={52 * s} kid mood={face ? mood : "shut"} {...rest} />
);

/** A grown-up (taller, for "with an adult" scenes). */
export const Adult = ({ x, y, s = 1, shirt = "#0f766e", ...rest }: { x: number; y: number; s?: number } & Omit<FrontProps, "h" | "kid" | "x" | "y">) => (
  <Front x={x} y={y} h={70 * s} shirt={shirt} hair="#3b3330" {...rest} />
);

/* ---- hands, close up ---- */

/** One outline for four fingers, thumb and palm, fingers up, thumb to the right. */
const HAND = (() => {
  const fingers = [[-11, -9, -13, 14.5, 2.7], [-4.2, -13.5, -4, 19.5, 3.05], [3, -14.5, 2, 21.5, 3.15], [10, -12.5, 8, 19, 3.05]];
  let d = "M-8.6,20 C-9.4,12 -14.6,6 -14.2,-6";
  for (const [x, y, deg, len, r] of fingers) {
    const a = (deg * Math.PI) / 180, ux = Math.sin(a), uy = -Math.cos(a);
    const at = (side: number, l: number, k = 1) => `${(x + ux * l + side * r * k * Math.cos(a)).toFixed(1)},${(y + uy * l + side * r * k * Math.sin(a)).toFixed(1)}`;
    d += ` L${at(-1, 0)} L${at(-1, len - r, 0.82)} A${r * 0.85},${r * 0.85} 0 0 1 ${at(1, len - r, 0.82)} L${at(1, 0)}`;
  }
  return `${d} C13.6,-8 13.6,-5 14,-3 C17,-6 20,-11 22.6,-16 C24.6,-19.4 29,-17.4 27.8,-13.6 C25.6,-6 21,2 15.6,8 C11,12.6 9,15 9,20 Z`;
})();

type HandProps = { x: number; y: number; s?: number; rot?: number; flip?: boolean; fill?: string; /** length of forearm shown */ arm?: number; cuff?: string };

const Wrist = ({ arm, fill, cuff }: { arm: number; fill: string; cuff: string }) =>
  arm > 0 ? (
    <g>
      <Lit d={`M-8.6,17 L-9.6,${20 + arm} H10 L9,17 Z`} c={fill} lit="rod" />
      {arm > 20 ? <Lit d={`M-11.5,36 Q0,39 11.5,36 L13.5,${20 + arm} H-13.5 Z`} c={cuff} lit="rod" /> : null}
    </g>
  ) : null;

/**
 * An open hand, fingers up, centred on the palm. `back` shows the back of the hand,
 * `flip` mirrors it (left hand), `rot` turns it in degrees.
 */
export const Hand = ({ x, y, s = 1, rot = 0, flip, fill = SKIN, back, arm = 24, cuff = "#64748b" }: HandProps & { back?: boolean }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
    <Wrist arm={arm} fill={fill} cuff={cuff} />
    <Lit d={HAND} c={fill} stroke={SKIN_D} sw={0.9} />
    {back ? (
      <g>
        {[[-14, -21.6, -13], [-5.4, -31, -4], [3.7, -34, 2], [12.4, -29, 8]].map(([a, b, r]) => <rect key={a} x={-1.7} y={-1.8} width={3.4} height={4} rx={1.5} fill="#fdeae2" stroke={SKIN_D} strokeWidth="0.4" transform={`translate(${a},${b}) rotate(${r})`} />)}
        <path d="M-12.6,-8 q1.6,-2 3.2,0 M-5.8,-12 q1.6,-2 3.2,0 M1.4,-12.6 q1.7,-2 3.4,0 M8.4,-10.6 q1.6,-2 3,0 M-3,-6 L-1,8 M4,-7 L3,8" stroke={SKIN_D} strokeWidth="0.7" fill="none" opacity="0.8" />
      </g>
    ) : (
      <path d="M12,-7 C5,-4 -1,2 0,15 M12.4,-4 C6,-3 -4,-1 -10,5 M-12,-3 C-5,-3 3,-6 7,-10 M-13.6,-17 h4 M-6.4,-21 h4.6 M0.8,-22.6 h4.8 M9,-20 l4.6,0.6" stroke={SKIN_D} strokeWidth="0.75" fill="none" strokeLinecap="round" />
    )}
  </g>
);

/** A closed hand holding something that runs left to right; the forearm goes down. */
export const Grip = ({ x, y, s = 1, rot = 0, flip, fill = SKIN, arm = 24, cuff = "#64748b" }: HandProps) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
    <Wrist arm={arm} fill={fill} cuff={cuff} />
    <Lit d="M-13,-6 C-14,6 -11,14 -8.8,20 H9 C11,15 15,8 14,-6 Z" c={fill} stroke={SKIN_D} sw={0.9} />
    {[[-9.7, 15], [-3.2, 17], [3.4, 17.4], [10, 16]].map(([fx, l]) => <Lit key={fx} d={`M${fx - 3.3},-8 q0,-4 3.3,-4 q3.3,0 3.3,4 v${l - 6} q0,3.6 -3.3,3.6 q-3.3,0 -3.3,-3.6 Z`} c={fill} stroke={SKIN_D} sw={0.8} />)}
    <Lit d="M15,3 C16,10 11,14 4,13.6 C-1,13.2 -3,11.8 -3,9.6 C-3,7.4 0,7 4,7.4 C8,7.6 9,5 10,1.6 Z" c={fill} stroke={SKIN_D} sw={0.8} />
  </g>
);

/** A flat hand from the side, fingertips to the right, palm down; the forearm goes to the left. */
export const FlatHand = ({ x, y, s = 1, rot = 0, flip, fill = SKIN, arm = 24, cuff = "#64748b" }: HandProps) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
    {arm > 0 ? (
      <g>
        <Lit d={`M-18,-5.4 L${-20 - arm},-7.4 V7.4 L-18,5.6 Z`} c={fill} lit="bar" />
        {arm > 20 ? <Lit d={`M-34,-9 Q-37,0 -34,9 L${-20 - arm},10.5 V-10.5 Z`} c={cuff} lit="bar" /> : null}
      </g>
    ) : null}
    <Lit d="M-20,-5.4 C-10,-7.6 2,-7.6 11,-6 C18,-5 25,-3.4 28,-1.4 C30.4,0.4 29,2.6 26,2.6 C20,2.8 14,3 9,4.2 C0,6.6 -10,6.4 -20,5.6 Z" c={fill} lit="bar" stroke={SKIN_D} sw={0.9} />
    <path d="M10,-0.8 C16,-1.6 22,-0.8 27,0.4" stroke={SKIN_D} strokeWidth="0.6" fill="none" />
    <Lit d="M-9,1.5 C-3,2 3,3.4 8,6 C11.6,8 10,11.4 6.4,10.6 C0,9.4 -6,8.4 -10,6 Z" c={fill} lit="bar" stroke={SKIN_D} sw={0.8} />
  </g>
);

/** A bare forearm close up, lying level with the hand to the left; its wrist is at 0, 0. */
export const Forearm = ({ sleeve = "#4f8fe0" }: { sleeve?: string }) => (
  <g>
    <Lit d="M-6,-11 C40,-14 80,-22 130,-24 H260 V24 H130 C80,22 40,14 -6,11 Z" c={SKIN} lit="bar" stroke={SKIN_D} />
    <Lit d="M150,-28 Q144,0 150,28 H270 V-28 Z" c={sleeve} lit="bar" />
    <Hand x={-22} y={0} rot={-90} s={1.15} back arm={0} />
  </g>
);

/* ---- small instruments ---- */

/** A clock face with the part of the hour already gone filled in. */
export const Dial = ({ x, y, r = 26, f, c = "#7dd3fc", children }: { x: number; y: number; r?: number; f: number; c?: string; children?: ReactNode }) => {
  const a = Math.min(0.9999, Math.max(0, f)) * Math.PI * 2, q = r * 0.8;
  const ex = x + Math.sin(a) * q, ey = y - Math.cos(a) * q;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="url(#mat-metal)" />
      <circle cx={x} cy={y} r={r * 0.88} fill="#fff" />
      <path d={`M${x},${y} V${y - q} A${q},${q} 0 ${a > Math.PI ? 1 : 0} 1 ${ex},${ey} Z`} fill={c} opacity="0.75" />
      {Array.from({ length: 12 }, (_, j) => <line key={j} x1={x} y1={y - r * 0.84} x2={x} y2={y - r * (j % 3 ? 0.76 : 0.68)} stroke="#64748b" strokeWidth={j % 3 ? 0.8 : 1.4} transform={`rotate(${j * 30} ${x} ${y})`} />)}
      {children ?? <g><line x1={x} y1={y} x2={ex} y2={ey} stroke="#334155" strokeWidth={r * 0.08} strokeLinecap="round" /><circle cx={x} cy={y} r={r * 0.09} fill="#334155" /></g>}
    </g>
  );
};

/** A mobile phone w wide with whatever is on its screen (drawn from the screen's centre). */
export const Mobile = ({ x, y, w = 56, screen = "#f8fafc", children }: { x: number; y: number; w?: number; screen?: string; children?: ReactNode }) => {
  const h = w * 1.95;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.15} fill="#111827" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.15} fill="url(#lit-face)" stroke="#475569" strokeWidth="1" />
      <rect x={-w * 0.45} y={-h / 2 + w * 0.05} width={w * 0.9} height={h - w * 0.1} rx={w * 0.1} fill={screen} />
      <rect x={-w * 0.12} y={-h / 2 + w * 0.09} width={w * 0.24} height={w * 0.06} rx={w * 0.03} fill="#111827" />
      {children}
    </g>
  );
};

/** A point turned by `deg` (clockwise in the picture) round `c`. */
export const turn = ([x, y]: Pt, [cx, cy]: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)];
};

/** Liquid leaving a lip sideways and falling: a parabola with a level start. */
export const Pour = ({ from, to, p, c = "#7cc9f2", w = 6 }: { from: Pt; to: Pt; p: number; c?: string; w?: number }) => {
  const d = `M${from[0]},${from[1]} Q${(from[0] + to[0]) / 2},${from[1]} ${to[0]},${to[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={c} strokeWidth={w} />
      <path d={d} stroke="#fff" strokeWidth={w * 0.3} strokeDasharray="10 12" strokeDashoffset={-p * 176} opacity="0.6" />
    </g>
  );
};

/**
 * A glass jar standing on (x, y). Tilt it (degrees, to the right) round `pivot` and the liquid keeps a level
 * surface; what rises above the lip has run out, so `fill` is only the upper limit.
 */
export function Glass({ x, y, w = 70, h = 100, tilt = 0, pivot, fill = 0, c = "#8fd0f2", slope = 0, rx = 10, children }: { x: number; y: number; w?: number; h?: number; tilt?: number; pivot?: Pt; fill?: number; c?: string; slope?: number; rx?: number; children?: ReactNode }) {
  const at = pivot ?? [x, y - h / 2], tan = Math.tan((Math.min(89, Math.max(0.01, tilt)) * Math.PI) / 180);
  const f = Math.min(fill, w * tan < h ? 1 - (w / 2 / h) * tan : h / (2 * w * tan));
  const [, top] = f * h > (w / 2) * tan ? turn([x, y - f * h], at, tilt) : turn([x + w / 2, y - Math.sqrt(2 * f * w * h * tan)], at, tilt);
  const id = `howto-jar-${[x, y, w, h, tilt].map((n) => Math.round(n * 10)).join("_")}`;
  const box = { x: x - w / 2, y: y - h, width: w, height: h, rx };
  return (
    <g>
      <clipPath id={id}><rect {...box} transform={`rotate(${tilt} ${at[0]} ${at[1]})`} /></clipPath>
      <rect {...box} fill="#eef6fb" opacity="0.75" transform={`rotate(${tilt} ${at[0]} ${at[1]})`} />
      {f > 0 ? (
        <g clipPath={`url(#${id})`}>
          <path d={`M${x - 160},${top + slope * 2.3} L${x + 160},${top - slope * 2.3} V${top + 320} H${x - 160} Z`} fill={c} />
          <path d={`M${x - 160},${top + slope * 2.3} L${x + 160},${top - slope * 2.3}`} stroke="#fff" strokeWidth="2" opacity="0.6" />
        </g>
      ) : null}
      <g transform={`rotate(${tilt} ${at[0]} ${at[1]})`}>
        {children}
        <rect {...box} fill="url(#mat-glass)" stroke="#94a3b8" strokeWidth="1.6" />
        <path d={`M${x - w / 2 + 6},${y - h + 12} V${y - 14}`} stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      </g>
    </g>
  );
}

/** Two or more ropes: each is cut into pieces, and pieces with a higher `z` lie on top. */
export const Ropes = ({ w = 8, list }: { w?: number; list: Array<{ c: string; parts: Array<{ d: string; z: number; /** how much of the piece is laid already */ k?: number }> }> }) => (
  <g fill="none" strokeLinejoin="round">
    {list.flatMap((r) => r.parts.map((q) => ({ ...q, c: r.c }))).filter((q) => q.k !== 0).sort((a, b) => a.z - b.z).map((q, j) => q.k !== undefined && q.k < 1 ? (
      <path key={j} d={q.d} pathLength={1} strokeDasharray={`${q.k} 2`} stroke={q.c} strokeWidth={w} strokeLinecap="round" />
    ) : (
      <g key={j}>
        <path d={q.d} stroke="#0f172a" strokeWidth={w + 2} opacity={q.z ? 0.35 : 0.2} />
        <path d={q.d} stroke={q.c} strokeWidth={w} strokeLinecap="round" />
        <path d={q.d} stroke="#fff" strokeWidth={w * 0.3} strokeDasharray={`${w * 0.35} ${w * 0.5}`} opacity="0.35" />
      </g>
    ))}
  </g>
);

/** A label pill: rounded box with centred text; it grows for long words and stays inside the picture. */
export const Pill = ({ x, y, s, lang, fill = "#fff", stroke = INK, color = INK, size = 8.5, w = 70 }: { x: number; y: number; s: Tr; lang: ArtLang; fill?: string; stroke?: string; color?: string; size?: number; w?: number }) => {
  const box = Math.min(312, Math.max(w, L(s, lang).length * size * (lang === "hy" ? 0.7 : 0.62) + 16)), cx = Math.min(316 - box / 2, Math.max(4 + box / 2, x));
  return (
    <g>
      <rect x={cx - box / 2} y={y - size - 3} width={box} height={size * 2 + 2} rx={size + 1} fill={fill} stroke={stroke} strokeWidth="1.2" />
      <Tx x={cx} y={y + size * 0.1} s={s} lang={lang} size={size} fill={color} />
    </g>
  );
};

/** Sky over the whole picture. */
export const Sky = ({ fill = "url(#mat-sky)" }: { fill?: string }) => <rect width={320} height={220} fill={fill} />;

/** Ground strip across the picture. */
export const Ground = ({ y, w = 320, h = 220, fill }: { y: number; w?: number; h?: number; fill?: string }) => (
  <g>
    <rect x={0} y={y} width={w} height={h - y} fill={fill ?? "url(#mat-grass)"} />
    {fill ? <rect x={0} y={y} width={w} height={h - y} fill="url(#lit-face)" /> : null}
  </g>
);

/** A wall and a wooden table top, for things done at home. */
export const Desk = ({ y = 170, wall = "#f1f5f9", top }: { y?: number; wall?: string; top?: string }) => (
  <g>
    <rect width={320} height={220} fill={wall} />
    <rect width={320} height={y} fill="url(#lit-face)" opacity="0.35" />
    <rect y={y} width={320} height={220 - y} fill={top ?? "url(#mat-wood)"} />
    {top ? <rect y={y} width={320} height={220 - y} fill="url(#lit-face)" /> : <path d={`M0,${y + 13} H320 M0,${y + 29} H320`} stroke="#7a4d22" strokeWidth="0.8" opacity="0.35" />}
    <rect y={y} width={320} height={2} fill="#fff" opacity="0.4" />
  </g>
);

/* ---- a camp fire round (160, 164) ---- */

/** The ring of stones round the fire; half of it stands in front of the wood. */
export const Stones = ({ front, o = 1 }: { front?: boolean; o?: number }) => (
  <g opacity={o}>{Array.from({ length: 12 }, (_, k) => k).filter((k) => (Math.sin((k / 12) * Math.PI * 2 + 0.2) > 0) === !!front).map((k) => {
    const a = (k / 12) * Math.PI * 2 + 0.2, x = 160 + Math.cos(a) * 68, y = 164 + Math.sin(a) * 25;
    return <Lit key={k} d={`M${x - 14},${y + 3} C${x - 15},${y - 7} ${x - 7},${y - 10 - (k % 3) * 2} ${x + 2},${y - 9} C${x + 12},${y - 9} ${x + 16},${y - 1} ${x + 14},${y + 4} C${x + 8},${y + 9} ${x - 8},${y + 9} ${x - 14},${y + 3} Z`} c={["#9a948c", "#aba59b", "#87827b"][k % 3]} />;
  })}</g>
);
export const Tinder = ({ o = 1, burnt = 0 }: { o?: number; burnt?: number }) => (
  <g opacity={o}>
    <ellipse cx={160} cy={164} rx={24} ry={10} fill="#c9a25a" />
    {Array.from({ length: 22 }, (_, k) => <path key={k} d={`M${140 + ((k * 17) % 40)},${168 - (k % 4) * 2} q${(k % 5) * 3 - 6},${-8 - (k % 3) * 3} ${(k % 2 ? 9 : -9)},${-12 - (k % 4) * 2}`} stroke={burnt > k / 22 ? "#3b2f2a" : ["#e2c47c", "#a9803c", "#d6b169"][k % 3]} strokeWidth="1.6" fill="none" strokeLinecap="round" />)}
  </g>
);
export const Teepee = ({ n, big = 0, burnt }: { n: number; big?: number; burnt?: boolean }) => (
  <g>
    {Array.from({ length: n }, (_, k) => {
      const u = ((k * 5) % 9) / 8 * 2 - 1, foot: Pt = [160 + u * 40, 168 + (1 - u * u) * (k % 2 ? 8 : -6)];
      return <Lit key={k} d={bone(foot, [160 - u * 5, 104 - (k % 3) * 3], 2.5, 1.5)} c={burnt ? "#3f2c22" : k % 2 ? "#8a5f38" : "#74502f"} />;
    })}
    {big ? [-1, 1, -0.35].map((s, j) => { const q = part(big, j / 3, (j + 1) / 3); return q > 0 ? <Lit key={s} d={bone([160 + s * 54 + (1 - q) * s * 40, 174 + (j === 2 ? 6 : 0) - (1 - q) * 30], [160 - s * 4 + (1 - q) * s * 40, 92 - (1 - q) * 30], 7, 5.4)} c="#6b4526" lit="bar" /> : null; }) : null}
  </g>
);
