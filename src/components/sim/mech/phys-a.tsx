"use client";

import type { ReactNode } from "react";
import { Arrow, clamp, deg } from "../kit";
import { L, t } from "../labels";
import { Ball, Block, ease, electron, Glow, Particle, Photon, scatter, Shadow, Tag } from "./draw";
import type { Mech } from "./types";

/* ---------------- pieces shared by the physics mechanisms ---------------- */

export type Pt = [number, number];
export const TAU = 2 * Math.PI;

/** Mixes two #rrggbb colours. */
export const mix = (a: string, b: string, f: number) =>
  `#${[1, 3, 5].map((k) => Math.round(parseInt(a.slice(k, k + 2), 16) * (1 - f) + parseInt(b.slice(k, k + 2), 16) * f).toString(16).padStart(2, "0")).join("")}`;

/** Any shape in its colour with light over it. */
export function Lit({ d, color, lit = "face", stroke, opacity }: { d: string; color: string; lit?: "face" | "rod" | "bar" | "ball"; stroke?: string; opacity?: number }) {
  return <g opacity={opacity}><path d={d} fill={color} stroke={stroke} /><path d={d} fill={`url(#lit-${lit})`} /></g>;
}

/** A round wire or pipe. */
export function Wire({ d, color = "#475569", w = 3, opacity }: { d: string; color?: string; w?: number; opacity?: number }) {
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={opacity}>
      <path d={d} stroke={color} strokeWidth={w} />
      <path d={d} stroke="#fff" strokeWidth={w * 0.3} opacity="0.45" />
    </g>
  );
}

export const line = (pts: Pt[]) => pts.map(([x, y], k) => `${k ? "L" : "M"}${x} ${y}`).join(" ");

/** The point at the fraction f of a broken line. */
export function along(pts: Pt[], f: number): Pt {
  const seg = pts.slice(1).map((b, k) => Math.hypot(b[0] - pts[k][0], b[1] - pts[k][1]));
  let d = clamp(f, 0, 1) * seg.reduce((a, b) => a + b, 0), s = 0;
  while (s < seg.length - 1 && d > seg[s]) d -= seg[s++];
  const [a, b] = [pts[s], pts[s + 1]], q = seg[s] ? d / seg[s] : 0;
  return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q];
}

/** Equal dots moving along a line; `shift` counts gaps between dots, so a whole number per loop is seamless. */
export function Flow({ pts, n, shift, color = "#2563eb", r = 2.5, minus }: { pts: Pt[]; n: number; shift: number; color?: string; r?: number; minus?: boolean }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => {
        const [x, y] = along(pts, ((((k + shift) / n) % 1) + 1) % 1);
        return minus ? <g key={k}>{electron(x, y, r)}</g> : <circle key={k} cx={x} cy={y} r={r} fill={color} stroke="#fff" strokeWidth="0.7" />;
      })}
    </g>
  );
}

const bounce = (u: number) => { const f = ((u % 2) + 2) % 2; return f > 1 ? 2 - f : f; };

/** Molecules flying straight and bouncing off the walls of a 1×1 box; a whole `speed` keeps the loop seamless. */
export const gas = (n: number, seed: number, p: number, speed = 1) =>
  Array.from({ length: n }, (_, k) => ({ x: bounce(1.23607 * (k + seed) + 2 * p * speed * (k % 2 ? 1 : -1)), y: bounce(1.50976 * (k + seed) + 2 * p * speed * (k % 3 ? 1 : -1) * (k % 5 ? 1 : 2)) }));

/** A box seen a little from above and from the right. */
export function Box3({ x, y, w, h, dx = 12, dy = -8, color }: { x: number; y: number; w: number; h: number; dx?: number; dy?: number; color: string }) {
  return (
    <g>
      <path d={`M${x} ${y} l${dx} ${dy} h${w} l${-dx} ${-dy} Z`} fill={mix(color, "#ffffff", 0.45)} />
      <path d={`M${x + w} ${y} l${dx} ${dy} v${h} l${-dx} ${-dy} Z`} fill={mix(color, "#000000", 0.3)} />
      <Block x={x} y={y} w={w} h={h} color={color} />
    </g>
  );
}

/** A turning wheel seen edge-on: only the teeth on the near side show. `up` = standing axle. */
export function Drum({ x, y, r, w, n, turn, color, up }: { x: number; y: number; r: number; w: number; n: number; turn: number; color: string; up?: boolean }) {
  return (
    <g transform={up ? `rotate(90 ${x} ${y})` : undefined}>
      <Block x={x - w / 2} y={y - r} w={w} h={2 * r} color={color} lit="bar" rx={1.5} />
      {Array.from({ length: n }, (_, k) => {
        const a = (k / n + turn) * TAU;
        return Math.cos(a) > 0.05 ? <line key={k} x1={x - w / 2} x2={x + w / 2} y1={y + r * Math.sin(a)} y2={y + r * Math.sin(a)} stroke="#0f172a" strokeWidth={0.4 + 1.6 * Math.cos(a)} opacity="0.7" /> : null;
      })}
    </g>
  );
}

/** A light bulb; b = brightness 0…1. */
export function Lamp({ x, y, b = 0, r = 12 }: { x: number; y: number; b?: number; r?: number }) {
  return (
    <g>
      {b > 0.02 ? <Glow x={x} y={y} r={r * (1.6 + 1.6 * b)} opacity={b} /> : null}
      <Block x={x - r * 0.42} y={y + r * 0.8} w={r * 0.84} h={r * 0.8} color="#94a3b8" lit="rod" rx={1.5} />
      <path d={`M${x - r * 0.42} ${y + r * 1.13} h${r * 0.84} M${x - r * 0.42} ${y + r * 1.37} h${r * 0.84}`} stroke="#475569" strokeWidth="0.8" />
      <path d={`M${x - r * 0.4} ${y + r * 0.86} A${r} ${r} 0 1 1 ${x + r * 0.4} ${y + r * 0.86} Z`} fill={mix("#f1f5f9", "#fef08a", b)} stroke="#64748b" />
      <path d={`M${x - r * 0.2} ${y + r * 0.8} L${x - r * 0.42} ${y - r * 0.1} l${r * 0.21} ${r * 0.24} l${r * 0.21} ${-r * 0.24} l${r * 0.21} ${r * 0.24} l${r * 0.21} ${-r * 0.24} L${x + r * 0.2} ${y + r * 0.8}`} fill="none" stroke={mix("#64748b", "#ea580c", b)} strokeWidth="1.3" />
      <path d={`M${x - r * 0.62} ${y - r * 0.2} A${r * 0.66} ${r * 0.66} 0 0 1 ${x - r * 0.1} ${y - r * 0.66}`} fill="none" stroke="#fff" strokeWidth={r * 0.16} strokeLinecap="round" opacity="0.9" />
    </g>
  );
}

/** A lying battery cell; its plus end is on the right unless `flip`. */
export function Battery({ x, y, flip, w = 50 }: { x: number; y: number; flip?: boolean; w?: number }) {
  const s = flip ? -1 : 1, e = x + (s * w) / 2;
  return (
    <g>
      <Block x={Math.min(e, e + 4 * s)} y={y - 4} w={4} h={8} color="#cbd5e1" lit="bar" />
      <Block x={x - w / 2} y={y - 9} w={w} h={18} color="#334155" lit="bar" rx={2.5} />
      <Block x={flip ? x - w / 2 : x + w / 2 - w * 0.36} y={y - 9} w={w * 0.36} h={18} color="#ea8a2e" lit="bar" rx={2.5} />
      <text x={x + s * w * 0.32} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">+</text>
      <text x={x - s * w * 0.32} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">−</text>
    </g>
  );
}

/** A copper coil with a standing axis; turn it with `rot`. */
export function Coil({ x, y, len, r, n, rot = 0, core }: { x: number; y: number; len: number; r: number; n: number; rot?: number; core?: boolean }) {
  const s = len / n, y0 = y - len / 2 + s / 2, turns = Array.from({ length: n }, (_, k) => y0 + k * s);
  return (
    <g transform={`rotate(${rot} ${x} ${y})`} fill="none">
      {turns.map((v) => <path key={v} d={`M${x - r} ${v} a${r} ${r * 0.3} 0 0 1 ${2 * r} 0`} stroke="#7c3f12" strokeWidth={s * 0.5} />)}
      {core ? <Block x={x - r * 0.6} y={y - len / 2 - 6} w={r * 1.2} h={len + 12} color="#64748b" lit="rod" rx={1.5} /> : null}
      {turns.map((v) => (
        <g key={v}>
          <path d={`M${x - r} ${v} a${r} ${r * 0.3} 0 0 0 ${2 * r} 0`} stroke="#c2691f" strokeWidth={s * 0.62} strokeLinecap="round" />
          <path d={`M${x - r * 0.7} ${v + r * 0.17} a${r} ${r * 0.3} 0 0 0 ${r} ${r * 0.1}`} stroke="#fcd9a8" strokeWidth={s * 0.16} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

/** A thermometer filled to the fraction f. */
export function Thermo({ x, y, h, f }: { x: number; y: number; h: number; f: number }) {
  return (
    <g>
      <rect x={x - 5} y={y} width="10" height={h} rx="5" fill="#f8fafc" stroke="#94a3b8" />
      <rect x={x - 1.8} y={y + h - (h - 8) * f} width="3.6" height={(h - 8) * f} fill="#dc2626" />
      <Ball x={x} y={y + h} r={8} color="#dc2626" />
      {[0.2, 0.4, 0.6, 0.8, 1].map((q) => <line key={q} x1={x + 5} x2={x + 9} y1={y + h - (h - 8) * q} y2={y + h - (h - 8) * q} stroke="#64748b" />)}
    </g>
  );
}

/** A soft puff of steam or smoke, f = its age 0…1. */
export const puff = (key: number, x: number, y: number, r: number, f: number, dark = 0.5) =>
  <circle key={key} cx={x} cy={y} r={r * (0.7 + 1.1 * f)} fill="url(#lit-shadow)" opacity={dark * Math.min(1, f * 6) * (1 - f)} />;

/** Streaks of wind that fade in, fly to the right and fade out. */
export const gusts = (x: number, w: number, ys: number[], p: number) => ys.flatMap((y, k) => [0, 0.5].map((h) => {
  const f = (p + h + k * 0.29) % 1;
  return <path key={`${k}${h}`} d={`M${x + f * w} ${y} q9 -6 18 0 t18 0 t18 0`} fill="none" stroke="#64809c" strokeWidth="1.8" strokeLinecap="round" opacity={0.75 * Math.sin(Math.PI * f)} />;
}));

/** A sheet of wavy water: the ripples run a whole number of waves per loop. */
export const ripple = (x: number, w: number, y: number, bottom: number, p: number, amp = 2, waves = 4) =>
  `M${x} ${bottom} ${Array.from({ length: 41 }, (_, k) => `L${x + (k / 40) * w} ${(y + amp * Math.sin(TAU * ((k / 40) * waves - p))).toFixed(2)}`).join(" ")} L${x + w} ${bottom} Z`;

export const night = (n: number, seed: number, w = 320, h = 220): ReactNode =>
  <g fill="#fff">{scatter(n, 0, 0, w, h, seed).map((q, k) => <circle key={k} cx={q.x} cy={q.y} r={k % 5 ? 0.6 : 1.1} opacity={0.35 + (k % 4) * 0.18} />)}</g>;

/** A planet lit by a far Sun on its left. */
export function Earth({ x, y, r }: { x: number; y: number; r: number }) {
  const s = r / 20;
  return (
    <g>
      <circle cx={x} cy={y} r={r * 1.1} fill="#7dd3fc" opacity="0.25" />
      <circle cx={x} cy={y} r={r} fill="#2f7fd6" />
      <g transform={`translate(${x} ${y}) scale(${s})`} fill="#5fae57">
        <path d="M-13 -12 Q-6 -19 1 -16 Q3 -11 -3 -9 Q-2 -4 -7 -3 Q-12 -4 -16 -8 Z" />
        <path d="M-6 0 Q1 -2 5 3 Q4 9 0 15 Q-3 14 -4 8 Q-8 5 -6 0 Z" />
        <path d="M8 -13 Q15 -10 17 -4 Q13 0 9 -4 Q5 -8 8 -13 Z" />
        <path d="M-7 18.5 Q0 16.5 7 18.5 Q0 21 -7 18.5 Z" fill="#fff" />
      </g>
      <circle cx={x} cy={y} r={r} fill="url(#lit-ball)" opacity="0.7" />
      <path d={`M${x} ${y - r} A${r} ${r} 0 0 1 ${x} ${y + r} A${r * 0.25} ${r} 0 0 0 ${x} ${y - r} Z`} fill="#020617" opacity="0.6" />
    </g>
  );
}

const lerp = (a: number, b: number, f: number) => a + (b - a) * f;

/* The cams push the valves down exactly by this lift; u = strokes since the valve began to open. */
const lift = (u: number) => (u > 0 && u < 1 ? 9 * (1 - (1 - Math.sin(Math.PI * u)) ** 3) : 0);
const camShape = (from: number) => `${line(Array.from({ length: 72 }, (_, j): Pt => {
  const R = 7 + lift(j / 18 - from), a = Math.PI / 2 - (j / 72) * TAU;
  return [+(R * Math.cos(a)).toFixed(2), +(R * Math.sin(a)).toFixed(2)];
}))} Z`;
const CAMS = [camShape(0), camShape(3)];

/* ---------------- four-stroke engine ---------------- */

const engine4: Mech = {
  title: t("How a four-stroke engine works", "Ինչպես է աշխատում քառատակտ շարժիչը", "Как работает четырёхтактный двигатель"),
  h: 288,
  caps: [
    t("Intake. The piston moves down and the inlet valve is open: a mixture of fuel vapour and air is drawn into the cylinder.", "Ներծծում։ Մխոցն իջնում է, ներածման փականը բաց է․ վառելիքի գոլորշու և օդի խառնուրդը ներծծվում է գլանի մեջ։", "Впуск. Поршень движется вниз, впускной клапан открыт: смесь паров топлива и воздуха засасывается в цилиндр."),
    t("Compression. Both valves are closed. The piston moves up and squeezes the mixture, which gets hot.", "Սեղմում։ Երկու փականներն էլ փակ են։ Մխոցը բարձրանում է և սեղմում խառնուրդը, որը տաքանում է։", "Сжатие. Оба клапана закрыты. Поршень идёт вверх и сжимает смесь, она нагревается."),
    t("Power stroke. A spark from the plug ignites the mixture. The hot gases expand and push the piston down: only this stroke does useful work.", "Աշխատանքային տակտ։ Մոմի կայծը բոցավառում է խառնուրդը։ Տաք գազերն ընդարձակվում են և մխոցը հրում ներքև․ օգտակար աշխատանք կատարվում է միայն այս տակտում։", "Рабочий ход. Искра свечи поджигает смесь. Горячие газы расширяются и толкают поршень вниз: полезную работу совершает только этот такт."),
    t("Exhaust. The outlet valve opens and the piston pushes the burnt gases out. Then the four strokes repeat.", "Արտանետում։ Արտածման փականը բացվում է, և մխոցը դուրս է մղում այրված գազերը։ Հետո չորս տակտերը կրկնվում են։", "Выпуск. Выпускной клапан открывается, и поршень выталкивает отработанные газы. Затем четыре такта повторяются."),
  ],
  draw: (i, p, lang) => {
    const u = i + p, th = Math.PI * u;
    const cx = 160, cy = 228, r = 28, rod = 80, deck = 88;
    const pinX = cx + r * Math.sin(th), pinY = cy - r * Math.cos(th);
    const wrist = pinY - Math.sqrt(rod * rod - (pinX - cx) ** 2);
    const crown = wrist - 20;
    const burnt = i === 2 ? 38 * clamp(p / 0.2, 0, 1) : 0;
    const fresh = i === 0 ? "#dbeefb" : mix("#dbeefb", "#f9c48c", i === 1 ? p * p : 1);
    const fire = p < 0.3 ? mix("#fff3b0", "#fb923c", p / 0.3) : mix("#fb923c", "#cf9a7c", (p - 0.3) / 0.7);
    const port = (s: number): Pt[] => [[cx - s * 122, 66], [cx - s * 40, 66], [cx - s * 25, 72], [cx - s * 20, deck + 3]];
    const n = 28;
    const molecules = gas(n, 3, p, i === 2 ? 2 : 1).map((q, k) => {
      const inside: Pt = [125 + q.x * 70, deck + 4 + q.y * (crown - deck - 8)];
      // the charge comes in through one port and leaves through the other, molecule by molecule
      const s = i === 0 ? (p - (k / n) * 0.84) / 0.15 : i === 3 ? 1 - (p - 0.02 - (k / n) * 0.78) / 0.15 : 1;
      const [px, py] = port(i === 3 ? -1 : 1)[3];
      const [x, y] = s >= 1 ? inside : s > 0 ? [lerp(px, inside[0], s), lerp(py, inside[1], s)] : along(port(i === 3 ? -1 : 1), 1 + s * 0.35);
      const done = i === 3 || (i === 2 && Math.abs(x - cx) < burnt);
      return s < -2.8 ? null : <circle key={k} cx={x} cy={y} r={k % 4 ? 1.7 : 2.3} fill={done ? "#6b4a3a" : k % 4 ? "#2b7fb8" : "#d9620f"} />;
    });
    const valve = (x: number, k: number, color: string) => {
      const d = lift(u - k * 3), top = 27 + d, y = deck + d;
      return (
        <g>
          <path d={`M${x - 1.5} ${top} h3 V${y - 9} Q${x + 2} ${y - 3} ${x + 12} ${y - 1} v3 h-24 v-3 Q${x - 2} ${y - 3} ${x - 1.5} ${y - 9} Z`} fill={color} />
          <path d={line(Array.from({ length: 11 }, (_, j): Pt => [x + (j % 2 ? 7 : -7), top + 4 + ((50 - top) * j) / 10]))} fill="none" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
          <Block x={x - 9} y={top + 1} w={18} h={3} color="#94a3b8" />
          <g transform={`translate(${x} 20) rotate(${deg(th / 2)})`}>
            <path d={CAMS[k]} fill="#64748b" stroke="#334155" />
            <circle r="3" fill="#e2e8f0" stroke="#334155" />
          </g>
        </g>
      );
    };
    return (
      <g>
        {/* cylinder block with its water jacket, crankcase with oil */}
        <circle cx={cx} cy={cy} r="54" fill="#8391a5" />
        <Block x={98} y={deck} w={124} h={102} color="#a3b0c2" />
        <path d="M105 94 h8 v72 h-8 Z M207 94 h8 v72 h-8 Z" fill="#8fd0f0" stroke="#7b8798" />
        <circle cx={cx} cy={cy} r="47" fill="#e9eef4" />
        <rect x="122" y={deck} width="76" height="116" fill="#e9eef4" />
        <path d={`M${cx - 27.6} ${cy + 38} h55.2 A47 47 0 0 1 ${cx - 27.6} ${cy + 38} Z`} fill="#b7791f" opacity="0.85" />
        <Block x={98} y={54} w={124} h={34} color="#8c9bb0" />
        {[1, -1].map((s) => (
          <g key={s} fill="none">
            <path d={line(port(s))} stroke="#66748a" strokeWidth="20" strokeLinejoin="round" />
            <path d={line(port(s))} stroke={s > 0 ? "#dbeefb" : i === 3 ? "#d9c6bb" : "#e7e5e4"} strokeWidth="14" strokeLinejoin="round" />
          </g>
        ))}
        {/* the gas and the flame that spreads from the spark */}
        <rect x="122" y={deck} width="76" height={crown - deck} fill={i === 3 ? mix("#cf9a7c", "#e2d8d2", p) : fresh} />
        {burnt ? <rect x={cx - burnt} y={deck} width={burnt * 2} height={crown - deck} rx={p < 0.2 ? 6 : 0} fill={fire} /> : null}
        {molecules}
        {valve(140, 0, "#1d6fa5")}
        {valve(180, 1, "#b45309")}
        {/* spark plug */}
        <path d="M160 0 V38" stroke="#1e293b" strokeWidth="2.5" />
        <Block x={157} y={36} w={6} h={20} color="#f8fafc" lit="rod" stroke="#94a3b8" />
        <Block x={155} y={56} w={10} h={30} color="#94a3b8" lit="rod" />
        <path d="M160 86 v4 M165 86 v8 h-5" fill="none" stroke="#334155" strokeWidth="1.5" />
        {i === 2 && p < 0.12 ? <><Glow x={160} y={92} r={16} /><path d="M160 89 l-2 2 l3 1 l-2 3" fill="none" stroke="#fff" strokeWidth="1.6" /></> : null}
        {/* crankshaft: web, counterweight, crank pin */}
        <g transform={`translate(${cx} ${cy}) rotate(${deg(th)})`}>
          <Lit d="M-9 -30 A10 10 0 0 1 9 -30 L12 2 L31 12 A34 34 0 0 1 -31 12 L-12 2 Z" color="#66748a" lit="rod" stroke="#475569" />
          <circle r="9" fill="#cbd5e1" stroke="#475569" />
        </g>
        {/* piston with rings, connecting rod */}
        <Block x={122.5} y={crown} w={75} h={34} color="#b8c4d3" lit="rod" rx={2} stroke="#64748b" />
        {[5, 10, 15].map((d) => <line key={d} x1="122" x2="198" y1={crown + d} y2={crown + d} stroke="#334155" strokeWidth="1.6" />)}
        <g transform={`translate(${cx} ${wrist}) rotate(${-deg(Math.asin((pinX - cx) / rod))})`}>
          <Lit d={`M-4 0 L-6 ${rod} H6 L4 0 Z`} color="#7c8aa0" lit="rod" stroke="#475569" />
          <circle r="7.5" fill="#8f9db2" stroke="#475569" /><circle r="3.6" fill="#e2e8f0" stroke="#475569" />
          <circle cy={rod} r="10.5" fill="#8f9db2" stroke="#475569" /><circle cy={rod} r="6" fill="#e2e8f0" stroke="#475569" />
        </g>
        {i === 0 ? <Arrow x1={52} y1={66} x2={92} y2={66} color="#0369a1" /> : null}
        {i === 3 ? <Arrow x1={228} y1={66} x2={272} y2={66} color="#b45309" /> : null}
        <Tag x={62} y={50} color="#0369a1">{L(t("inlet", "ներածում", "впуск"), lang)}</Tag>
        <Tag x={260} y={50} color="#b45309">{L(t("outlet", "արտածում", "выпуск"), lang)}</Tag>
        <path d="M222 14 L162 44" stroke="#1e1b4b" strokeWidth="0.8" />
        <Tag x={224} y={17} anchor="start">{L(t("spark plug", "վառման մոմ", "свеча"), lang)}</Tag>
        <Tag x={92} y={crown + 20} anchor="end">{L(t("piston", "մխոց", "поршень"), lang)}</Tag>
        <Tag x={102} y={cy + 4} anchor="end">{L(t("crankshaft", "ծնկաձև լիսեռ", "коленвал"), lang)}</Tag>
      </g>
    );
  },
};

/* ---------------- DC motor ---------------- */

const motor: Mech = {
  title: t("How an electric motor turns", "Ինչպես է պտտվում էլեկտրաշարժիչը", "Как вращается электродвигатель"),
  h: 226,
  caps: [
    t("A coil sits between the poles of a magnet. The magnetic field goes from N to S.", "Կոճը գտնվում է մագնիսի բևեռների միջև։ Մագնիսական դաշտն ուղղված է N-ից S։", "Рамка находится между полюсами магнита. Магнитное поле направлено от N к S."),
    t("Current flows through the coil: out of the page on one side (⊙) and into it on the other (⊗).", "Կոճով հոսանք է անցնում․ մի կողմում դեպի մեզ (⊙), մյուս կողմում՝ մեզանից (⊗)։", "По рамке идёт ток: с одной стороны к нам (⊙), с другой — от нас (⊗)."),
    t("The Ampère force pushes one side up and the other side down, so the coil starts to turn.", "Ամպերի ուժը մի կողմը հրում է վեր, մյուսը՝ վար, և կոճը սկսում է պտտվել։", "Сила Ампера толкает одну сторону вверх, другую вниз, и рамка начинает поворачиваться."),
    t("Every half turn the commutator swaps the current, so the force keeps turning the coil the same way.", "Ամեն կես պտույտից հետո կոլեկտորը փոխում է հոսանքի ուղղությունը, և ուժը կոճը պտտում է միշտ նույն կողմը։", "Каждые пол-оборота коллектор меняет направление тока, и сила всё время вращает рамку в одну сторону."),
  ],
  draw: (i, p) => {
    const th = -0.35 - (i >= 2 ? p * TAU : 0);
    const cx = 166, cy = 104, R = 42, back: Pt = [28, -22];
    const ax = cx - 26, ay = cy + 20;
    const on = i >= 1 && Math.abs(Math.cos(th)) > 0.12;
    const sides = [th + Math.PI, th].map((a, k) => ({ a, x: cx + R * Math.cos(a), y: cy - R * Math.sin(a), color: k ? "#d98a3d" : "#b4541a" }));
    const [l, r] = sides[0].x < sides[1].x ? sides : [sides[1], sides[0]];
    const far = (w: { x: number; y: number }): Pt => [w.x + back[0], w.y + back[1]];
    const seg = (w: { a: number }): Pt => [ax + 11 * Math.cos(w.a), ay - 11 * Math.sin(w.a)];
    return (
      <g>
        <Box3 x={12} y={56} w={58} h={104} dx={26} dy={-20} color="#dc2645" />
        <Box3 x={250} y={56} w={42} h={104} dx={24} dy={-20} color="#2563eb" />
        <text x="41" y="118" textAnchor="middle" fontSize="28" fontWeight="900" fill="#fff">N</text>
        <text x="272" y="118" textAnchor="middle" fontSize="28" fontWeight="900" fill="#fff">S</text>
        {[64, 100, 136].map((y) => <Arrow key={y} x1={98} y1={y} x2={246} y2={y} color="#93c5fd" width={1.5} head={6} />)}
        <Wire d={`M${ax} ${ay} L${cx + back[0] * 1.35} ${cy + back[1] * 1.35}`} color="#64748b" w={5} />
        <Wire d={line([far(l), far(r)])} color="#c2691f" w={6} />
        {[l, r].map((w) => <Wire key={w.color} d={line([far(w), [w.x, w.y], seg(w)])} color={w.color} w={6} />)}
        {on ? <Flow pts={[seg(r), [r.x, r.y], far(r), far(l), [l.x, l.y], seg(l)]} n={12} shift={3 * p} color="#fde047" r={2.2} /> : null}
        {/* the split ring: each half belongs to one side of the coil and rubs against the brushes */}
        {sides.map((w) => {
          const at = (d: number) => `${ax + 11 * Math.cos(w.a + d)} ${ay - 11 * Math.sin(w.a + d)}`;
          return <path key={w.color} d={`M${at(-1.4)} A11 11 0 0 0 ${at(1.4)}`} fill="none" stroke={w.color} strokeWidth="7" />;
        })}
        <Wire d={`M${ax - 22} ${ay} H${ax - 48} V208 H${ax - 25}`} color="#1d4ed8" w={2.5} />
        <Wire d={`M${ax + 22} ${ay} H${ax + 48} V208 H${ax + 28}`} color="#dc2626" w={2.5} />
        <Block x={ax - 26} y={ay - 5} w={11} h={10} color="#334155" />
        <Block x={ax + 15} y={ay - 5} w={11} h={10} color="#334155" />
        <Battery x={ax} y={208} />
        {[l, r].map((w) => (
          <g key={w.color}>
            <circle cx={w.x} cy={w.y} r="8" fill="#fff" stroke={w.color} strokeWidth="3" />
            {on ? w === l
              ? <circle cx={w.x} cy={w.y} r="2.5" fill="#1e1b4b" />
              : <path d={`M${w.x - 3.5} ${w.y - 3.5} l7 7 m0 -7 l-7 7`} stroke="#1e1b4b" strokeWidth="2" /> : null}
            {on && i >= 2 ? <Arrow x1={w.x} y1={w.y + (w === l ? -11 : 11)} x2={w.x} y2={w.y + (w === l ? -40 : 40)} color="#e11d48" label="F" /> : null}
          </g>
        ))}
      </g>
    );
  },
};

/* ---------------- electrisation ---------------- */

const electrisation: Mech = {
  title: t("Charging by rubbing", "Էլեկտրականացում շփումով", "Электризация трением"),
  caps: [
    t("A glass rod and a piece of silk are both neutral: each has as many positive as negative charges.", "Ապակե ձողը և մետաքսի կտորը չեզոք են․ յուրաքանչյուրն ունի հավասար թվով դրական և բացասական լիցքեր։", "Стеклянная палочка и шёлк нейтральны: в каждом поровну положительных и отрицательных зарядов."),
    t("When we rub them, some electrons move from the glass to the silk.", "Երբ դրանք շփում ենք, էլեկտրոնների մի մասն ապակուց անցնում է մետաքսին։", "При трении часть электронов переходит со стекла на шёлк."),
    t("Now the glass has too few electrons and is positive; the silk has extra electrons and is negative. The charges are equal in size.", "Այժմ ապակին ունի էլեկտրոնների պակաս և դրական է, մետաքսն ունի ավելորդ էլեկտրոններ և բացասական է։ Լիցքերը մեծությամբ հավասար են։", "Теперь у стекла не хватает электронов, оно заряжено положительно; у шёлка лишние электроны, он заряжен отрицательно. Заряды равны по модулю."),
    t("A charged rod attracts small pieces of paper. Like charges repel, unlike charges attract.", "Լիցքավորված ձողը ձգում է թղթի մանր կտորներ։ Նույնանուն լիցքերը վանում են, տարանունները՝ ձգում։", "Заряженная палочка притягивает кусочки бумаги. Одноимённые заряды отталкиваются, разноимённые притягиваются."),
  ],
  draw: (i, p, lang) => {
    const go = ease(p);
    const lie = 122, rubbing = 60;
    const silkY = i === 0 ? lie : i === 1 ? lerp(lie, rubbing, ease(p * 5)) : lerp(rubbing, lie, go);
    const rub = i === 1 ? Math.sin(TAU * 4 * p) * 16 * ease(p * 5) * (1 - clamp((p - 0.9) * 10, 0, 1)) : 0;
    const sx = 104 + rub;
    const moving = [3, 4, 7, 8];
    const rod = (
      <g>
        <Block x={28} y={42} w={264} h={28} rx={14} color="#cfe9f7" lit="bar" stroke="#7fb8d6" opacity={0.92} />
        <rect x="40" y="46" width="240" height="4" rx="2" fill="#fff" opacity="0.8" />
      </g>
    );
    const silk = `M${sx} ${silkY + 4} q14 -9 28 -2 t28 -1 t28 2 t28 -2 q6 18 0 34 q-14 9 -28 3 t-28 1 t-28 -3 t-28 4 q-6 -18 0 -36 Z`;
    return (
      <g>
        {i === 3 ? <><Block x={0} y={184} w={320} h={36} color="#c08a4e" /><rect y="184" width="320" height="3" fill="#8a5a2b" opacity="0.5" /></> : null}
        {rod}
        {i < 3 ? (
          <g>
            <Lit d={silk} color="#f4c95d" stroke="#d99a1c" />
            <path d={`M${sx + 24} ${silkY + 6} q6 14 0 28 M${sx + 58} ${silkY + 5} q-6 14 1 30 M${sx + 88} ${silkY + 6} q5 13 -1 28`} fill="none" stroke="#c98a17" strokeWidth="1.2" opacity="0.7" />
          </g>
        ) : null}
        {Array.from({ length: 12 }, (_, k) => {
          const x = 50 + k * 20, m = moving.indexOf(k), f = m < 0 || i === 0 ? 0 : i === 1 ? ease(clamp((p - 0.12 - m * 0.13) * 3, 0, 1)) : 1;
          return (
            <g key={k}>
              <Particle x={x} y={51} r={4} color="#e11d48" sign="+" />
              {i === 3 && f ? null : electron(lerp(x, sx + 20 + m * 24, f), lerp(62, silkY + 31, f), 4)}
              {i < 3 && k < 6 ? <><Particle x={sx + 10 + k * 18.5} y={silkY + 11} r={4} color="#e11d48" sign="+" />{electron(sx + 10 + k * 18.5, silkY + 21, 4)}</> : null}
            </g>
          );
        })}
        {i === 3 ? Array.from({ length: 6 }, (_, k) => {
          // the pull grows as the paper gets closer, so it flies up faster and faster
          const f = clamp((p - 0.08 - k * 0.05) / 0.3, 0, 1) ** 2.6, x = 58 + k * 41, top = 77 + (k % 2) * 2;
          return (
            <g key={k}>
              <Shadow x={x} y={184} r={7} height={f * 100} />
              <g transform={`translate(${x} ${lerp(181, top, f)}) rotate(${lerp(k * 37, 8 - (k % 3) * 8, f)})`}>
                <Lit d="M-7 -4 L6 -5 L8 3 L-5 5 Z" color="#ffffff" stroke="#94a3b8" />
              </g>
            </g>
          );
        }) : null}
        <Tag x={160} y={32}>{L(t("glass", "ապակի", "стекло"), lang)} {i >= 2 ? "(+)" : ""}</Tag>
        {i < 3 ? <Tag x={160 + rub} y={silkY + 56}>{L(t("silk", "մետաքս", "шёлк"), lang)} {i === 2 ? "(−)" : ""}</Tag> : null}
        {i === 1 ? <Arrow x1={246} y1={74} x2={246} y2={98} color="#2563eb" label="e⁻" /> : null}
      </g>
    );
  },
};

/* ---------------- electroscope ---------------- */

const electroscope: Mech = {
  title: t("How an electroscope works", "Ինչպես է աշխատում էլեկտրացույցը", "Как работает электроскоп"),
  caps: [
    t("An electroscope is a metal rod with two light leaves at the bottom, inside a glass case. When it is neutral, the leaves hang down.", "Էլեկտրացույցը մետաղե ձող է, որի ներքևում ապակե պատյանի մեջ երկու թեթև թերթիկ կա։ Չեզոք վիճակում թերթիկները կախված են։", "Электроскоп — металлический стержень с двумя лёгкими листочками внизу, в стеклянном корпусе. Когда он не заряжен, листочки висят."),
    t("Bring a negative rod close. Its charge pushes electrons in the metal down to the leaves; both leaves become negative and spread apart.", "Մոտեցրո՛ւ բացասական ձողը։ Դրա լիցքը մետաղի էլեկտրոնները հրում է ներքև՝ դեպի թերթիկները․ երկու թերթիկներն էլ դառնում են բացասական և բացվում են։", "Поднеси отрицательно заряженную палочку. Её заряд отталкивает электроны металла вниз, к листочкам; оба становятся отрицательными и расходятся."),
    t("Touch the top with the rod: some electrons go over to the electroscope.", "Ձողով դիպի՛ր գագաթին․ էլեկտրոնների մի մասն անցնում է էլեկտրացույցին։", "Коснись палочкой шарика: часть электронов переходит на электроскоп."),
    t("Take the rod away. The electroscope keeps its negative charge and the leaves stay apart. The wider they spread, the bigger the charge.", "Հեռացրո՛ւ ձողը։ Էլեկտրացույցը պահպանում է բացասական լիցքը, և թերթիկները մնում են բացված։ Որքան շատ են բացված, այնքան մեծ է լիցքը։", "Убери палочку. Электроскоп сохраняет отрицательный заряд, листочки остаются разведёнными. Чем сильнее они разошлись, тем больше заряд."),
  ],
  draw: (i, p) => {
    const f = ease(p);
    // tip of the charged rod: far, near, touching, far again
    const [far, near, touch]: Pt[] = [[250, -8], [184, 25], [169, 33]];
    const [a, b] = i === 1 ? [far, near] : i === 2 ? [near, touch] : [touch, far];
    const rod: Pt = [lerp(a[0], b[0], f), lerp(a[1], b[1], f)];
    const ang = i === 0 ? 0.04 : i === 1 ? 0.04 + 0.5 * f ** 3 : i === 2 ? 0.54 + 0.1 * f : 0.64 - 0.1 * f;
    const leaf = (s: number, d = 46): Pt => [160 + s * d * Math.sin(ang), 136 + d * Math.cos(ang)];
    const given = i === 2 ? clamp((p - 0.6) / 0.3, 0, 1) : i === 3 ? 1 : 0;
    return (
      <g>
        <Shadow x={160} y={212} r={52} />
        <Block x={118} y={198} w={84} h={11} rx={4} color="#475569" lit="bar" />
        <Block x={150} y={182} w={20} h={18} color="#64748b" lit="rod" />
        <circle cx="160" cy="124" r="66" fill="#eef4fa" stroke="#64748b" strokeWidth="6" />
        <circle cx="160" cy="124" r="66" fill="none" stroke="#e2e8f0" strokeWidth="2" />
        <Block x={148} y={50} w={24} h={18} rx={3} color="#1f2937" lit="rod" />
        <Block x={157} y={42} w={6} h={96} color="#d4a72c" lit="rod" />
        {[-1, 1].map((s) => {
          const [x, y] = leaf(s);
          return <path key={s} d={`M160 136 L${x - 4} ${y} L${x + 4} ${y} Z`} fill="#f2c94c" stroke="#a87b12" strokeLinejoin="round" />;
        })}
        <Ball x={160} y={36} r={11} color="#d4a72c" />
        <path d="M112 96 A56 56 0 0 1 140 72" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
        <circle cx="160" cy="124" r="63" fill="url(#mat-glass)" />
        {i === 1 || i === 2 ? [0, 1, 2, 3].map((k) => {
          const s = k % 2 ? 1 : -1, q = i === 1 ? f ** 2 : 1, end = leaf(s, 22 + (k > 1 ? 16 : 0));
          const [x, y] = along([[160, 40], [160, 136], [end[0] + s * 6, end[1]]], q * (1 + 0.25 * k) - 0.25 * k);
          return i === 1 && p < 0.1 ? null : <g key={k}>{electron(x, y, 4)}</g>;
        }) : null}
        {(i === 1 && f > 0.3) || (i === 2 && given === 0) ? [-6, 6].map((d) => <text key={d} x={160 + d} y="40" textAnchor="middle" fontSize="12" fontWeight="900" fill="#b91c1c">+</text>) : null}
        {i === 2 && given > 0 ? <g>{electron(...along([rod, [160, 36]], given), 4)}{electron(...along([rod, [160, 36], [160, 90]], given), 4)}</g> : null}
        {i === 3 ? <g>{electron(160, 36, 4)}{electron(160, 90, 4)}{[-1, 1].flatMap((s) => [22, 38].map((d) => { const [x, y] = leaf(s, d); return <g key={`${s}${d}`}>{electron(x + s * 6, y, 4)}</g>; }))}</g> : null}
        {i > 0 ? (
          <g transform={`translate(${rod[0]} ${rod[1]}) rotate(-24)`}>
            <Block x={0} y={-8} w={170} h={16} rx={8} color="#3f3a4a" lit="bar" />
            {[0, 1, 2, 3, 4].map((k) => <g key={k}>{electron(11 + k * 17, 0, 4.5)}</g>)}
          </g>
        ) : null}
      </g>
    );
  },
};

/* ---------------- liquid thermometer ---------------- */

const thermometer: Mech = {
  title: t("How a thermometer works", "Ինչպես է աշխատում ջերմաչափը", "Как работает термометр"),
  caps: [
    t("A liquid thermometer has a bulb of liquid (alcohol or mercury), a thin tube and a scale.", "Հեղուկային ջերմաչափն ունի հեղուկով (սպիրտ կամ սնդիկ) անոթիկ, բարակ խողովակ և սանդղակ։", "Жидкостный термометр состоит из резервуара с жидкостью (спирт или ртуть), тонкой трубки и шкалы."),
    t("Put the bulb into warm water. The liquid warms up, expands and rises in the tube.", "Անոթիկը դի՛ր տաք ջրի մեջ։ Հեղուկը տաքանում է, ընդարձակվում և բարձրանում խողովակով։", "Опусти резервуар в тёплую воду. Жидкость нагревается, расширяется и поднимается по трубке."),
    t("Wait until the column stops: the thermometer and the water now have the same temperature (thermal equilibrium).", "Սպասի՛ր, մինչև սյունը կանգնի․ ջերմաչափը և ջուրն այժմ ունեն նույն ջերմաստիճանը (ջերմային հավասարակշռություն)։", "Подожди, пока столбик остановится: термометр и вода теперь имеют одинаковую температуру (тепловое равновесие)."),
    t("Read the scale with your eye level with the top of the column. Here the division value is 2 °C, so the reading is 36 °C ± 1 °C.", "Կարդա՛ սանդղակը՝ աչքը պահելով սյան վերին եզրի մակարդակին։ Այստեղ բաժանման արժեքը 2 °C է, ուստի ցուցմունքը 36 °C ± 1 °C է։", "Снимай показание, держа глаз на уровне верха столбика. Здесь цена деления 2 °C, значит, показание 36 °C ± 1 °C."),
  ],
  draw: (i, p, lang) => {
    // the warm water comes up around the bulb, then the liquid warms up as Newton's law says
    const up = i === 1 ? 84 * (1 - ease(p * 4)) : 0;
    const T = i === 0 ? 20 : i === 1 ? 36 - 16 * Math.exp(-7 * Math.max(0, p - 0.15)) : 36;
    const Y = (c: number) => 156 - c * 2.5;
    return (
      <g>
        <Block x={122} y={16} w={50} h={150} rx={8} color="#fbfaf4" stroke="#94a3b8" />
        <rect x="130" y="22" width="10" height="150" rx="5" fill="#e6eef5" stroke="#94a3b8" />
        <rect x="133" y={Y(T)} width="4" height={182 - Y(T)} fill="#dc2626" />
        <Ball x={135} y={182} r={10} color="#dc2626" />
        {Array.from({ length: 26 }, (_, k) => k * 2).map((c) => (
          <g key={c}>
            <line x1="143" x2={c % 10 === 0 ? 153 : 148} y1={Y(c)} y2={Y(c)} stroke="#334155" strokeWidth={c % 10 === 0 ? 1.2 : 0.8} />
            {c % 10 === 0 ? <text x="156" y={Y(c) + 3} className="sim-axis">{c}</text> : null}
          </g>
        ))}
        {i >= 1 ? (
          <g transform={`translate(0 ${up})`}>
            <Shadow x={135} y={214} r={56} />
            <path d={ripple(83, 104, 172, 210, p, i === 1 ? 1.4 : 0.6, 3)} fill="#7cc9f2" opacity="0.55" />
            <path d="M80 158 h4 v46 q0 6 6 6 h90 q6 0 6 -6 v-46 h4" fill="url(#mat-glass)" stroke="#7b93ab" strokeWidth="2.5" strokeLinejoin="round" />
            {[0, 1, 2, 3].map((k) => { const f = (p + k / 4) % 1; return puff(k, (k % 2 ? 176 : 98) + Math.sin(TAU * f) * 4, 162 - f * 34, 11, f); })}
          </g>
        ) : null}
        {i === 3 ? (
          <g>
            <line x1="140" x2="238" y1={Y(T)} y2={Y(T)} stroke="#4f46e5" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d={`M238 ${Y(T)} Q256 ${Y(T) - 19} 288 ${Y(T) - 6} L288 ${Y(T) + 8} Q256 ${Y(T) + 18} 238 ${Y(T)} Z`} fill="#fff" stroke="#8a5a44" strokeWidth="1.5" />
            <ellipse cx="246" cy={Y(T)} rx="5" ry="9" fill="#7c4a21" /><ellipse cx="244.500" cy={Y(T)} rx="2.500" ry="5" fill="#0f172a" />
            <path d={`M234 ${Y(T) - 5} Q254 ${Y(T) - 24} 290 ${Y(T) - 9} M240 ${Y(T) - 24} Q262 ${Y(T) - 36} 292 ${Y(T) - 22}`} fill="none" stroke="#5b3a29" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : null}
        <Tag x={74} y={190} anchor="end">{L(t("bulb", "անոթիկ", "резервуар"), lang)}</Tag>
        <Tag x={114} y={70} anchor="end">{L(t("tube", "խողովակ", "трубка"), lang)}</Tag>
        <Tag x={214} y={Y(T) - 8} color="#e11d48">{Math.round(T)} °C</Tag>
      </g>
    );
  },
};

/* ---------------- evaporation ---------------- */

const evaporation: Mech = {
  title: t("Why evaporation cools", "Ինչու է գոլորշիացումը սառեցնում", "Почему испарение охлаждает"),
  caps: [
    t("Molecules of a liquid move at different speeds: some slowly (blue), some fast (red).", "Հեղուկի մոլեկուլները շարժվում են տարբեր արագություններով․ ոմանք՝ դանդաղ (կապույտ), ոմանք՝ արագ (կարմիր)։", "Молекулы жидкости движутся с разными скоростями: одни медленно (синие), другие быстро (красные)."),
    t("The fastest molecules near the surface can break away from the others and fly out: this is evaporation.", "Մակերևույթի մոտ գտնվող ամենաարագ մոլեկուլները կարող են պոկվել մյուսներից և դուրս թռչել․ սա գոլորշիացումն է։", "Самые быстрые молекулы у поверхности могут оторваться от остальных и вылететь: это испарение."),
    t("The molecules left behind are slower on average, so the liquid gets colder. That is why we feel cold after a swim.", "Մնացած մոլեկուլները միջինում ավելի դանդաղ են, ուստի հեղուկը սառչում է։ Դրա համար է լողալուց հետո մեզ ցուրտ լինում։", "Оставшиеся молекулы в среднем медленнее, поэтому жидкость охлаждается. Вот почему после купания становится холодно."),
    t("Wind, a higher temperature and a larger surface make evaporation faster. In a closed jar the vapour becomes saturated: as many molecules return as leave.", "Քամին, ավելի բարձր ջերմաստիճանը և ավելի մեծ մակերեսը արագացնում են գոլորշիացումը։ Փակ անոթում գոլորշին դառնում է հագեցած․ վերադարձող և հեռացող մոլեկուլները հավասար են։", "Ветер, более высокая температура и большая площадь ускоряют испарение. В закрытой банке пар становится насыщенным: сколько молекул вылетает, столько и возвращается."),
  ],
  draw: (i, p, lang) => {
    const f = ease(p);
    const SLOW = "#3b82f6", MID = "#8b5cf6", FAST = "#ef4444";
    const jiggle = (x: number, y: number, k: number, a: number, color: string) => <Ball key={k} x={x + a * Math.sin(TAU * (2 + (k % 2)) * p + k)} y={y + a * Math.cos(TAU * (1 + (k % 3)) * p + 2 * k)} r={6} color={color} />;
    if (i === 3) return (
      <g>
        {/* open dish in the wind */}
        {gusts(-40, 170, [44, 66, 88], p)}
        <Shadow x={92} y={206} r={86} />
        <rect x="22" y="152" width="140" height="48" fill="url(#mat-water)" opacity="0.55" />
        {Array.from({ length: 14 }, (_, k) => jiggle(34 + (k % 7) * 19.5, 164 + Math.floor(k / 7) * 21, k, k % 5 === 2 ? 4 : 2, k % 5 === 2 ? FAST : k % 3 ? SLOW : MID))}
        {Array.from({ length: 5 }, (_, k) => { const q = (p + k / 5) % 1; return <Ball key={k} x={30 + ((k * 37) % 95) + 75 * q * q} y={150 - 100 * q} r={5} color={FAST} opacity={Math.min(1, 5 - 5 * q)} />; })}
        <path d="M18 140 v58 q0 4 4 4 h140 q4 0 4 -4 v-58" fill="url(#mat-glass)" stroke="#7b93ab" strokeWidth="2.5" />
        {/* closed jar: as many molecules return as leave */}
        <Shadow x={256} y={206} r={46} />
        <rect x="214" y="152" width="84" height="48" fill="url(#mat-water)" opacity="0.55" />
        {Array.from({ length: 8 }, (_, k) => jiggle(226 + (k % 4) * 20, 164 + Math.floor(k / 4) * 21, k, k % 5 === 2 ? 4 : 2, k % 5 === 2 ? FAST : k % 3 ? SLOW : MID))}
        {gas(7, 8, p).map((q, k) => <Ball key={k} x={221 + q.x * 70} y={74 + q.y * 68} r={5} color={k % 2 ? FAST : MID} />)}
        <Arrow x1={244} y1={150} x2={244} y2={122} color="#e11d48" width={2} head={6} />
        <Arrow x1={268} y1={122} x2={268} y2={150} color="#2563eb" width={2} head={6} />
        <path d="M211 66 v132 q0 4 4 4 h82 q4 0 4 -4 v-132 Z" fill="url(#mat-glass)" stroke="#7b93ab" strokeWidth="2.5" />
        <Block x={206} y={54} w={100} h={13} rx={3} color="#c98a4b" lit="bar" />
        <Tag x={60} y={28} color="#64748b">{L(t("wind", "քամի", "ветер"), lang)}</Tag>
        <Tag x={256} y={44}>{L(t("saturated vapour", "հագեցած գոլորշի", "насыщенный пар"), lang)}</Tag>
      </g>
    );
    const cool = i === 2 ? f : 0;
    return (
      <g>
        <Shadow x={142} y={208} r={130} />
        <path d={ripple(22, 236, 104, 204, p, 1.2, 5)} fill="url(#mat-water)" opacity="0.5" />
        {Array.from({ length: 48 }, (_, k) => {
          const c = k % 12, row = Math.floor(k / 12), x = 34 + c * 19.2, y = 118 + row * 22;
          const top = row === 0 ? [1, 8, 4, 10, 6].indexOf(c) : -1;
          const fast = top >= 0 || (row > 0 && k % 9 === 5);
          if (top >= 0 && i >= 1) {
            // it breaks away one after another and then flies on freely
            const s = i === 1 ? p - 0.05 - top * 0.12 : 1;
            if (s > 0) return s > 0.62 ? null : <Ball key={k} x={x + s * (top % 2 ? 26 : -18)} y={y - 190 * s} r={6} color={FAST} opacity={clamp(6 - s * 10, 0, 1)} />;
          }
          return jiggle(x, y, k, (fast ? 4.5 : k % 3 ? 1.6 : 2.6) * (1 - 0.45 * cool), fast ? mix(FAST, MID, cool) : k % 3 ? SLOW : mix(MID, SLOW, cool * 0.7));
        })}
        <path d="M18 78 v122 q0 5 5 5 h234 q5 0 5 -5 v-122" fill="url(#mat-glass)" stroke="#7b93ab" strokeWidth="2.5" />
        <Thermo x={294} y={70} h={118} f={0.62 - 0.22 * cool} />
        <Tag x={140} y={218} color="#0369a1">{L(t("water", "ջուր", "вода"), lang)}</Tag>
        {i === 2 ? <Tag x={140} y={60} color="#2563eb">{L(t("it gets colder", "սառչում է", "охлаждается"), lang)} ↓ °C</Tag> : null}
      </g>
    );
  },
};

/* ---------------- boiling ---------------- */

const boiling: Mech = {
  title: t("What happens when water boils", "Ինչ է կատարվում, երբ ջուրը եռում է", "Что происходит при кипении воды"),
  caps: [
    t("We heat water from below. Tiny bubbles of air and vapour appear on the bottom and the walls.", "Ջուրը տաքացնում ենք ներքևից։ Հատակին և պատերին հայտնվում են օդի և գոլորշու մանր պղպջակներ։", "Нагреваем воду снизу. На дне и стенках появляются мелкие пузырьки воздуха и пара."),
    t("The bubbles grow and rise, but in the cooler water above they collapse: the kettle makes a noise before it boils.", "Պղպջակները մեծանում են և բարձրանում, բայց վերևի ավելի սառը ջրում փլուզվում են․ թեյնիկն աղմկում է եռալուց առաջ։", "Пузырьки растут и поднимаются, но в верхних, более холодных слоях схлопываются: чайник шумит перед закипанием."),
    t("At 100 °C (at normal pressure) bubbles of vapour reach the surface and burst: the water boils. Its temperature stays the same while it boils.", "100 °C-ում (նորմալ ճնշման դեպքում) գոլորշու պղպջակները հասնում են մակերևույթին և պայթում․ ջուրը եռում է։ Եռալու ընթացքում նրա ջերմաստիճանը չի փոխվում։", "При 100 °C (при нормальном давлении) пузырьки пара доходят до поверхности и лопаются: вода кипит. Во время кипения её температура не меняется."),
    t("Lower pressure means a lower boiling point: in Yerevan water boils at about 97 °C, on the top of Aragats at about 86 °C.", "Ավելի ցածր ճնշման դեպքում եռման ջերմաստիճանն ավելի ցածր է․ Երևանում ջուրը եռում է մոտ 97 °C-ում, Արագածի գագաթին՝ մոտ 86 °C-ում։", "Чем ниже давление, тем ниже температура кипения: в Ереване вода кипит примерно при 97 °C, на вершине Арагаца — около 86 °C."),
  ],
  draw: (i, p, lang) => {
    const temp = [60, 90, 100, 86][i], boils = i >= 2;
    const top = 74, bottom = 176;
    return (
      <g>
        {i === 3 ? <><rect width="320" height="220" fill="url(#mat-sky)" /><path d="M0 160 L58 74 L84 104 L120 48 L158 96 L196 58 L236 108 L262 90 L320 160 V220 H0 Z" fill="#a5b4cf" /><path d="M120 48 L138 71 L126 70 L118 80 L108 67 Z M196 58 L212 78 L200 76 L192 84 L184 71 Z M58 74 L69 87 L58 88 L48 89 Z" fill="#fff" /></> : null}
        {/* gas ring */}
        <Block x={78} y={206} w={144} h={10} rx={4} color="#334155" lit="bar" />
        <Block x={138} y={198} w={24} h={10} color="#475569" lit="rod" />
        {Array.from({ length: 9 }, (_, k) => {
          const x = 94 + k * 14, h = 17 + 3 * Math.sin(TAU * 3 * p + k * 2.1);
          return <g key={k}><path d={`M${x - 5} 206 Q${x - 6} ${206 - h * 0.5} ${x + Math.sin(TAU * 2 * p + k)} ${206 - h} Q${x + 6} ${206 - h * 0.5} ${x + 5} 206 Z`} fill="#3b82f6" opacity="0.75" /><path d={`M${x - 2.5} 206 Q${x - 3} ${206 - h * 0.3} ${x} ${206 - h * 0.55} Q${x + 3} ${206 - h * 0.3} ${x + 2.5} 206 Z`} fill="#dbeafe" /></g>;
        })}
        <path d={ripple(73, 154, top, 184, p, boils ? 2.6 : 0.7, 4)} fill={mix("#a9dcf7", "#bfe3f5", temp / 100)} opacity="0.85" />
        {i === 0 ? scatter(26, 84, 0, 132, 1, 9).map((b, k) => {
          const wall = k % 4 === 0;
          return <circle key={k} cx={wall ? (k % 8 ? 76 : 224) : b.x} cy={wall ? 100 + k * 3 : 180} r={0.8 + (1 + (k % 3) * 0.5) * ease(p)} fill="#fff" stroke="#38a3d8" strokeWidth="0.8" />;
        }) : scatter(18, 86, 0, 128, 1, 9).map((b, k) => {
          const s = (p * (boils ? 2 : 1) + k / 18) % 1;
          // in cooler water the vapour condenses and the bubble collapses on the way
          const r = boils ? 2 + 5.5 * s : s < 0.5 ? 1.5 + 7 * s : 5 * Math.sqrt(Math.max(0, 1 - (s - 0.5) / 0.14));
          const y = bottom - s * (bottom - top + 2);
          return r < 0.3 ? null : (
            <g key={k}>
              <ellipse cx={b.x + Math.sin(TAU * 2 * s + k) * 3} cy={y} rx={r * 1.08} ry={r * 0.94} fill="#f2fbff" fillOpacity="0.8" stroke="#38a3d8" />
              {r > 3 ? <circle cx={b.x + Math.sin(TAU * 2 * s + k) * 3 - r * 0.35} cy={y - r * 0.35} r={r * 0.2} fill="#fff" /> : null}
            </g>
          );
        })}
        {boils ? Array.from({ length: 9 }, (_, k) => { const s = (p + k / 9) % 1; return puff(k, 92 + ((k * 47) % 118) + 8 * Math.sin(TAU * s + k), top - 14 - 56 * s, 13, s); }) : null}
        <path d="M64 46 q7 0 7 7 V178 q0 8 8 8 H221 q8 0 8 -8 V53 q0 -7 7 -7" fill="url(#mat-glass)" stroke="#7b93ab" strokeWidth="2.5" />
        <Thermo x={276} y={44} h={138} f={temp / 110} />
        <Tag x={276} y={34} color="#e11d48">{temp} °C</Tag>
        {i === 3 ? <Tag x={150} y={20}>{L(t("Aragats, 4090 m", "Արագած, 4090 մ", "Арагац, 4090 м"), lang)}</Tag> : null}
      </g>
    );
  },
};

/* ---------------- eclipses ---------------- */

const eclipse: Mech = {
  title: t("Solar and lunar eclipses", "Արեգակի և Լուսնի խավարումներ", "Солнечные и лунные затмения"),
  dark: true,
  caps: [
    t("Light travels in straight lines, so every lit body has a shadow behind it. The Moon goes around the Earth, and the Earth around the Sun.", "Լույսը տարածվում է ուղիղ գծերով, ուստի ամեն լուսավորված մարմին իր հետևում ստվեր ունի։ Լուսինը պտտվում է Երկրի, իսկ Երկիրը՝ Արեգակի շուրջը։", "Свет распространяется прямолинейно, поэтому за каждым освещённым телом есть тень. Луна обращается вокруг Земли, а Земля — вокруг Солнца."),
    t("Solar eclipse: the Moon passes between the Sun and the Earth. Where its full shadow falls, the Sun is hidden completely; in the half-shadow, partly.", "Արեգակի խավարում․ Լուսինն անցնում է Արեգակի և Երկրի միջև։ Որտեղ ընկնում է նրա լրիվ ստվերը, Արեգակն ամբողջովին ծածկվում է, կիսաստվերում՝ մասամբ։", "Солнечное затмение: Луна проходит между Солнцем и Землёй. Где падает её полная тень, Солнце закрыто целиком, в полутени — частично."),
    t("Lunar eclipse: the Earth is between the Sun and the Moon, and the Moon enters the Earth's shadow. It turns dark red.", "Լուսնի խավարում․ Երկիրը Արեգակի և Լուսնի միջև է, և Լուսինը մտնում է Երկրի ստվերի մեջ։ Այն դառնում է մուգ կարմիր։", "Лунное затмение: Земля между Солнцем и Луной, и Луна входит в земную тень. Она становится тёмно-красной."),
    t("Eclipses do not happen every month because the Moon's orbit is tilted by about 5° to the Earth's orbit.", "Խավարումները ամեն ամիս չեն լինում, որովհետև Լուսնի ուղեծիրը Երկրի ուղեծրի նկատմամբ թեքված է մոտ 5°-ով։", "Затмения бывают не каждый месяц, потому что орбита Луны наклонена к орбите Земли примерно на 5°."),
  ],
  draw: (i, p, lang) => {
    const ex = 222, ey = 110, orbit = 58, sun: Pt = [22, ey], R = 40, rE = 20, rM = 7;
    const f = ease(p);
    // a = 0: behind the Earth, a = π: between the Earth and the Sun
    const a = i === 1 ? Math.PI - 0.8 * (1 - f) : i === 2 ? -0.8 * (1 - f) : p * TAU;
    const flat = i === 3 ? 7 : 16, tilt = i === 3 ? -0.24 : 0;
    const mx = ex + orbit * Math.cos(a), my = ey - flat * Math.sin(a) + tilt * orbit * Math.cos(a);
    const front = Math.sin(a) < 0;
    // full shadow: a cone that narrows to a point; half-shadow: a cone that widens
    const shade = (x: number, y: number, r: number, reach: number) => {
      const D = Math.hypot(x - sun[0], y - sun[1]), ux = (x - sun[0]) / D, uy = (y - sun[1]) / D;
      const tip = Math.min(reach, (r * D) / (R - r)), end = r - ((R - r) * tip) / D, wide = r + ((R + r) * reach) / D;
      const quad = (d: number, w: number) => `M${x - uy * r} ${y + ux * r} L${x + ux * d - uy * w} ${y + uy * d + ux * w} L${x + ux * d + uy * w} ${y + uy * d - ux * w} L${x + uy * r} ${y - ux * r} Z`;
      return <g><path d={quad(reach, wide)} fill="#000" opacity="0.32" /><path d={quad(tip, end)} fill="#000" opacity="0.75" /></g>;
    };
    // how deep the Moon is in the Earth's full shadow
    const red = i === 2 ? clamp((21 - Math.abs(orbit * Math.sin(a))) / 14, 0, 1) : 0;
    const moon = (
      <g>
        <Ball x={mx} y={my} r={rM} color={mix("#d6dae0", "#a83a1c", red)} />
        {red < 0.5 ? <path d={`M${mx} ${my - rM} a${rM} ${rM} 0 0 1 0 ${2 * rM} Z`} fill="#020617" opacity="0.6" /> : null}
      </g>
    );
    return (
      <g>
        {night(46, 5)}
        <path d={`M22 ${ey - R} L320 ${ey - 62} V${ey + 62} L22 ${ey + R} Z`} fill="#fde68a" opacity="0.13" />
        {i === 3 ? <line x1="60" x2="314" y1={ey} y2={ey} stroke="#fde68a" strokeDasharray="4 3" opacity="0.7" /> : null}
        {i !== 1 ? shade(ex, ey, rE, 100) : null}
        <g transform={`rotate(${deg(Math.atan(tilt))} ${ex} ${ey})`}><ellipse cx={ex} cy={ey} rx={orbit * Math.hypot(1, tilt)} ry={flat} fill="none" stroke="#94a3b8" strokeDasharray="3 3" /></g>
        {front ? null : moon}
        <Earth x={ex} y={ey} r={rE} />
        {i === 1 || i === 3 ? shade(mx, my, rM, Math.max(0, i === 1 ? ex - mx - 19 + 3 * (1 - f) : -Math.cos(a) * 42)) : null}
        {i === 1 ? <g opacity={clamp(f * 6 - 5, 0, 1)}><ellipse cx={ex - 16} cy={ey} rx="4" ry="11" fill="#000" opacity="0.4" /><ellipse cx={ex - 18.5} cy={ey} rx="1.5" ry="3.5" fill="#000" /></g> : null}
        {front || i === 1 ? moon : null}
        <Glow x={sun[0]} y={ey} r={78} />
        <Ball x={sun[0]} y={ey} r={R} color="#fbbf24" />
        <Tag x={32} y={ey + 62} color="#fde047">{L(t("Sun", "Արեգակ", "Солнце"), lang)}</Tag>
        <Tag x={ex} y={ey + 46} color="#93c5fd">{L(t("Earth", "Երկիր", "Земля"), lang)}</Tag>
        <Tag x={clamp(mx, 30, 296)} y={my - 13} color="#e2e8f0">{L(t("Moon", "Լուսին", "Луна"), lang)}</Tag>
        {i === 3 ? <Tag x={ex + 74} y={ey + 14} color="#fde68a">5°</Tag> : null}
      </g>
    );
  },
};

/* ---------------- echo sounder ---------------- */

const echo: Mech = {
  title: t("Measuring depth with an echo", "Խորության չափումը արձագանքով", "Измерение глубины эхолотом"),
  caps: [
    t("A ship's echo sounder sends a short pulse of sound down into the water.", "Նավի արձագանքաչափը ջրի մեջ ներքև կարճ ձայնային ազդանշան է ուղարկում։", "Эхолот корабля посылает вниз в воду короткий звуковой импульс."),
    t("Sound travels through water at about 1500 m/s, much faster than in air (340 m/s).", "Ջրում ձայնը տարածվում է մոտ 1500 մ/վ արագությամբ, շատ ավելի արագ, քան օդում (340 մ/վ)։", "В воде звук распространяется со скоростью около 1500 м/с, гораздо быстрее, чем в воздухе (340 м/с)."),
    t("The pulse reflects from the sea bed and comes back as an echo.", "Ազդանշանն անդրադառնում է հատակից և վերադառնում որպես արձագանք։", "Импульс отражается от дна и возвращается эхом."),
    t("The echo returns after t = 0.4 s. The sound went down and back, so the depth is h = v·t/2 = 1500·0.4/2 = 300 m.", "Արձագանքը վերադառնում է t = 0,4 վ հետո։ Ձայնը գնաց ներքև և վերադարձավ, ուստի խորությունը h = v·t/2 = 1500·0,4/2 = 300 մ է։", "Эхо вернулось через t = 0,4 с. Звук прошёл вниз и обратно, поэтому глубина h = v·t/2 = 1500·0,4/2 = 300 м."),
  ],
  draw: (i, p, lang) => {
    const x = 146, top = 60, bed = 190, H = bed - top;
    // one speed all the way: down in one loop, up in the next
    const way = (i <= 1 ? p : i === 2 ? 1 + p : 0) * H;
    const back = way > H;
    const bob = Math.sin(TAU * p) * 1.2;
    const wave = (k: number) => {
      const s = way - k * 7;
      if (s < 3) return null;
      // the echo looks as if it came from a mirror image of the ship under the sea bed
      const cy = s > H ? 2 * bed - top : top, dir = s > H ? -1 : 1, w = 0.36;
      return <path key={k} d={`M${x - s * Math.sin(w)} ${cy + dir * s * Math.cos(w)} A${s} ${s} 0 0 ${dir > 0 ? 0 : 1} ${x + s * Math.sin(w)} ${cy + dir * s * Math.cos(w)}`} fill="none" stroke={s > H ? "#dc2626" : "#312e81"} strokeWidth={2.8 - k * 0.6} strokeLinecap="round" opacity={1 - k * 0.28} />;
    };
    return (
      <g>
        <rect width="320" height="60" fill="url(#mat-sky)" />
        <path d={ripple(0, 320, 50, 220, p, 1.6, 4)} fill="#4aa3d8" />
        <rect y="54" width="320" height="166" fill="url(#mat-water)" />
        <path d="M0 196 Q40 184 84 191 T180 190 T262 184 T320 192 V220 H0 Z" fill="#8a6a43" /><path d="M0 196 Q40 184 84 191 T180 190 T262 184 T320 192 V220 H0 Z" fill="url(#lit-face)" />
        {[[30, 197, 7], [70, 199, 4], [226, 195, 6], [286, 193, 8]].map(([a, b, r]) => <ellipse key={a} cx={a} cy={b} rx={r} ry={r * 0.6} fill="#6b5130" />)}
        <g transform={`translate(0 ${bob}) rotate(${Math.cos(TAU * p) * 0.6} 146 50)`}>
          <Lit d="M66 34 L232 30 Q222 46 208 58 H88 Q72 54 66 34 Z" color="#33475f" />
          <path d="M73 47 Q78 56 88 58 H208 Q214 53 218 47 Z" fill="#b13a34" />
          <Block x={84} y={16} w={44} h={18} color="#f1f5f9" /><Block x={92} y={4} w={26} h={13} color="#e2e8f0" />
          {[95, 103, 111].map((v) => <rect key={v} x={v} y="7" width="5" height="5" fill="#38668c" />)}
          {[90, 100, 110, 120].map((v) => <circle key={v} cx={v} cy="25" r="2" fill="#38668c" />)}
          <Block x={134} y={12} w={10} h={21} color="#d9622b" lit="rod" />
          <path d="M196 31 V8 M196 10 L170 32 M196 10 L224 30" stroke="#475569" fill="none" />
          <Block x={x - 7} y={57} w={14} h={5} color="#facc15" lit="bar" rx={2} />
        </g>
        {i <= 2 ? [2, 1, 0].map(wave) : (
          <g>
            <Arrow x1={136} y1={68} x2={136} y2={186} color="#312e81" width={2} />
            <Arrow x1={156} y1={186} x2={156} y2={68} color="#dc2626" width={2} />
            <Tag x={170} y={122} anchor="start">h = 300 {L(t("m", "մ", "м"), lang)}</Tag>
            <Tag x={170} y={138} anchor="start">t = {L(t("0.4 s", "0,4 վ", "0,4 с"), lang)}</Tag>
          </g>
        )}
        {back || i === 3 ? null : <Arrow x1={x + 70} y1={92} x2={x + 70} y2={122} color="#312e81" width={2} />}
        {back ? <Arrow x1={x + 70} y1={122} x2={x + 70} y2={92} color="#dc2626" width={2} /> : null}
        <Tag x={270} y={110} color="#0c4a6e">v ≈ 1500 {L(t("m/s", "մ/վ", "м/с"), lang)}</Tag>
      </g>
    );
  },
};

/* ---------------- conductor in a field ---------------- */

const conductor: Mech = {
  title: t("A metal in an electric field", "Մետաղը էլեկտրական դաշտում", "Металл в электрическом поле"),
  caps: [
    t("A metal has free electrons that can move inside it. Without a field they move at random and the metal is neutral.", "Մետաղն ունի ազատ էլեկտրոններ, որոնք կարող են շարժվել նրա ներսում։ Առանց դաշտի նրանք շարժվում են քաոսային, և մետաղը չեզոք է։", "В металле есть свободные электроны, которые могут двигаться внутри. Без поля они движутся хаотично, металл нейтрален."),
    t("Switch on an outside field E. It pushes the electrons against the field lines.", "Միացրո՛ւ արտաքին E դաշտը։ Այն էլեկտրոնները հրում է ուժագծերին հակառակ։", "Включим внешнее поле E. Оно толкает электроны против силовых линий."),
    t("Electrons pile up on one side (−) and leave positive charge on the other (+).", "Էլեկտրոնները կուտակվում են մի կողմում (−), իսկ մյուս կողմում մնում է դրական լիցք (+)։", "Электроны скапливаются на одной стороне (−), а на другой остаётся положительный заряд (+)."),
    t("These charges make their own field that cancels the outside one: inside the metal E = 0. That is why a metal cage protects from electric fields.", "Այդ լիցքերը ստեղծում են իրենց դաշտը, որը չեզոքացնում է արտաքինը․ մետաղի ներսում E = 0։ Դրա համար է մետաղե վանդակը պաշտպանում էլեկտրական դաշտից։", "Эти заряды создают своё поле, которое гасит внешнее: внутри металла E = 0. Поэтому металлическая клетка защищает от электрического поля."),
  ],
  draw: (i, p) => {
    const f = ease(p), sep = i === 0 ? 0 : i === 1 ? f * 0.5 : i === 2 ? 0.5 + f * 0.5 : 1;
    const inner = i === 0 ? 0 : 1 - sep;
    return (
      <g>
        {i >= 1 ? [48, 84, 120, 156, 192].map((y) => {
          const hit = y > 52 && y < 180;
          return hit
            ? <g key={y}><Arrow x1={8} y1={y} x2={90} y2={y} color="#d97706" width={2} head={7} /><Arrow x1={232} y1={y} x2={312} y2={y} color="#d97706" width={2} head={7} /></g>
            : <Arrow key={y} x1={8} y1={y} x2={312} y2={y} color="#d97706" width={2} head={7} />;
        }) : null}
        <Box3 x={94} y={66} w={126} h={108} color="#b4bfcd" />
        {/* the lattice of ions stays; the electrons move between them */}
        {Array.from({ length: 24 }, (_, k) => {
          const c = k % 6, bare = c === 5 && sep > 0.25;
          return <g key={k}><Ball x={107 + c * 20} y={81 + Math.floor(k / 6) * 26} r={6} color={bare ? "#e11d48" : "#e9a3ac"} /><text x={107 + c * 20} y={84.5 + Math.floor(k / 6) * 26} textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">+</text></g>;
        })}
        {inner > 0.05 ? [94, 120, 146].map((y) => <Arrow key={y} x1={104} y1={y} x2={212} y2={y} color="#f59e0b" width={0.6 + 1.6 * inner} head={6} />) : null}
        {gas(24, 4, p).map((q, k) => {
          const pile = k < 4 ? sep : 0;
          // the rest keep moving at random and stay neutral together with the ions
          const x = 101 + q.x * (112 - (k < 4 ? 0 : 14 * sep)), y = 73 + q.y * 94;
          return <g key={k}>{electron(lerp(x, 99, pile), lerp(y, 84 + k * 24, pile), 3.6)}</g>;
        })}
        {i === 3 ? <Tag x={157} y={124}>E = 0</Tag> : null}
        {i >= 1 ? <Tag x={300} y={36} anchor="end" color="#b45309">E</Tag> : null}
      </g>
    );
  },
};

/* ---------------- oil drop (size of a molecule) ---------------- */

const oildrop: Mech = {
  title: t("How big is a molecule?", "Որքա՞ն է մոլեկուլի չափը", "Каков размер молекулы?"),
  caps: [
    t("Sprinkle fine powder on water and let one tiny drop of oil fall on it. We know the drop's volume V.", "Ջրի վրա նուրբ փոշի ցանի՛ր և վրան կաթեցրո՛ւ յուղի մեկ փոքրիկ կաթիլ։ Կաթիլի V ծավալը հայտնի է։", "Посыпь воду мелким порошком и капни на неё одну крошечную каплю масла. Объём капли V известен."),
    t("The oil spreads out and pushes the powder away until the film is only one molecule thick.", "Յուղը տարածվում է և հրում փոշին, մինչև թաղանթի հաստությունը դառնում է ընդամենը մեկ մոլեկուլ։", "Масло растекается и раздвигает порошок, пока плёнка не станет толщиной в одну молекулу."),
    t("Measure the area S of the round film.", "Չափի՛ր կլոր թաղանթի S մակերեսը։", "Измерь площадь S круглой плёнки."),
    t("The thickness of the film is the size of one molecule: d = V / S, about 10⁻⁹ m. A million molecules in a row make only one millimetre.", "Թաղանթի հաստությունը մեկ մոլեկուլի չափն է․ d = V / S, մոտ 10⁻⁹ մ։ Միլիոն մոլեկուլ շարքով կազմում են ընդամենը մեկ միլիմետր։", "Толщина плёнки — это размер одной молекулы: d = V / S, около 10⁻⁹ м. Миллион молекул в ряд — всего один миллиметр."),
  ],
  draw: (i, p, lang) => {
    const cx = 150, cy = 148, k = 0.4;
    const R = i === 0 ? 0 : i === 1 ? 4 + 72 * ease(p) : 76;
    const fall = clamp((p - 0.35) / 0.25, 0, 1);
    return (
      <g>
        <Shadow x={cx} y={cy + 14} r={136} />
        <ellipse cx={cx} cy={cy + 10} rx="140" ry={140 * k} fill="#7d8ea3" />
        <ellipse cx={cx} cy={cy} rx="140" ry={140 * k} fill="#dbe3ec" stroke="#8294a9" />
        <ellipse cx={cx} cy={cy + 2} rx="132" ry={132 * k} fill="#8ccbee" /><ellipse cx={cx} cy={cy + 2} rx="132" ry={132 * k} fill="url(#lit-face)" />
        {i === 0 && fall === 1 ? <ellipse cx={cx} cy={cy} rx={4 + 90 * (p - 0.6)} ry={(4 + 90 * (p - 0.6)) * k} fill="none" stroke="#fff" opacity={1.2 - 2 * (p - 0.5)} /> : null}
        {R ? <><ellipse cx={cx} cy={cy} rx={R} ry={R * k} fill={mix("#f0b429", "#fbe38a", R / 76)} opacity="0.85" stroke="#c98a17" /><ellipse cx={cx - R * 0.25} cy={cy - R * k * 0.35} rx={R * 0.5} ry={R * k * 0.3} fill="#fff" opacity="0.35" /></> : null}
        {/* the powder is pushed outwards and crowds round the film */}
        {scatter(170, -128, -128, 256, 256, 3).map((q, j) => {
          const r = Math.hypot(q.x, q.y);
          if (r > 126 || r < 3) return null;
          const out = Math.sqrt(r * r + R * R * (1 - (r / 128) ** 2)) / r;
          return <circle key={j} cx={cx + q.x * out} cy={cy + q.y * out * k} r="1.3" fill="#5b4a3a" />;
        })}
        {i === 0 ? (
          <g>
            <Lit d="M143 0 H157 V26 L152 46 H148 L143 26 Z" color="#d7ebf7" lit="rod" stroke="#7b93ab" />
            <path d="M145 12 H155 V26 L151.5 42 H148.5 L145 26 Z" fill="#f0b429" />
            {fall < 1 ? <Ball x={cx} y={48 + 98 * fall * fall} r={1.5 + 3 * Math.min(1, p / 0.33)} color="#f0b429" /> : <ellipse cx={cx} cy={cy} rx="5" ry="2.5" fill="#f0b429" stroke="#c98a17" />}
          </g>
        ) : null}
        {i >= 2 ? <><Arrow x1={cx} y1={cy} x2={cx + R} y2={cy} color="#1e1b4b" width={1.6} head={6} /><Tag x={cx + 34} y={cy - 5}>R</Tag><Tag x={cx - 28} y={cy + 4}>S = πR²</Tag></> : null}
        {i === 3 ? (
          <g>
            {/* the film under a huge magnification: molecules stand side by side in one layer */}
            <path d={`M${cx + 60} ${cy - 18} L204 74 M${cx + 60} ${cy - 18} L306 74`} stroke="#64748b" strokeWidth="0.8" />
            <rect x="196" y="10" width="116" height="66" rx="8" fill="#fff" stroke="#64748b" />
            <path d="M197 54 H311 V68 q0 7 -7 7 H204 q-7 0 -7 -7 Z" fill="#8ccbee" />
            {Array.from({ length: 8 }, (_, j) => <g key={j}><path d={`M${206 + j * 11} 50 q3 -5 0 -10 t0 -12 t0 -7`} fill="none" stroke="#c98a17" strokeWidth="3" strokeLinecap="round" /><Ball x={206 + j * 11} y={52} r={4.5} color="#dc6b2f" /></g>)}
            <path d="M294 19 h8 M294 56 h8" stroke="#1e1b4b" /><Arrow x1={298} y1={38} x2={298} y2={20} color="#1e1b4b" width={1.4} head={5} /><Arrow x1={298} y1={38} x2={298} y2={55} color="#1e1b4b" width={1.4} head={5} />
            <Tag x={306} y={41}>d</Tag>
            <Tag x={98} y={50}>d = V / S ≈ 10⁻⁹ {L(t("m", "մ", "м"), lang)}</Tag>
          </g>
        ) : null}
      </g>
    );
  },
};

/* ---------------- LC circuit ---------------- */

const lc: Mech = {
  title: t("Oscillations in an LC circuit", "Տատանումներ LC կոնտուրում", "Колебания в LC-контуре"),
  caps: [
    t("The capacitor is charged: all the energy is in its electric field. There is no current yet.", "Կոնդենսատորը լիցքավորված է․ ամբողջ էներգիան նրա էլեկտրական դաշտում է։ Հոսանք դեռ չկա։", "Конденсатор заряжен: вся энергия в его электрическом поле. Тока пока нет."),
    t("The capacitor discharges through the coil. The current grows slowly because of self-induction, and the coil's magnetic field grows.", "Կոնդենսատորը լիցքաթափվում է կոճի միջով։ Ինքնամակածման պատճառով հոսանքն աճում է դանդաղ, և կոճի մագնիսական դաշտն աճում է։", "Конденсатор разряжается через катушку. Из-за самоиндукции ток растёт постепенно, и растёт магнитное поле катушки."),
    t("The capacitor is empty and the current is largest: all the energy is now in the magnetic field.", "Կոնդենսատորը դատարկ է, իսկ հոսանքն ամենամեծն է․ ամբողջ էներգիան այժմ մագնիսական դաշտում է։", "Конденсатор разряжен, ток максимален: вся энергия теперь в магнитном поле."),
    t("The coil keeps the current going and charges the capacitor the other way round. Then everything runs back: T = 2π√(LC).", "Կոճը պահպանում է հոսանքը և կոնդենսատորը լիցքավորում հակառակ նշանով։ Հետո ամեն ինչ կրկնվում է հակառակ ուղղությամբ․ T = 2π√(LC)։", "Катушка поддерживает ток и перезаряжает конденсатор с обратным знаком. Затем всё повторяется в обратную сторону: T = 2π√(LC)."),
  ],
  draw: (i, p) => {
    // q = cos ωt, I = sin ωt: a quarter of the period in step 2, another in step 4
    const ph = (Math.PI / 2) * (i === 0 ? 0 : i === 2 ? 1 : (i === 3 ? 1 : 0) + clamp(p / 0.75, 0, 1));
    const q = Math.cos(ph), I = Math.sin(ph), full = Math.abs(q), on = I > 0.05;
    const ring: Pt[] = [[62, 98], [62, 46], [246, 46], [246, 178], [62, 178], [62, 126]];
    return (
      <g>
        <Wire d={line(ring.slice(0, 4))} /><Wire d={line(ring.slice(3))} />
        <Flow pts={ring.slice(0, 3).concat([[246, 74]])} n={9} shift={-2.5 * (1 - q)} minus r={3.6} />
        <Flow pts={[[246, 152], ...ring.slice(3)]} n={8} shift={-2.5 * (1 - q)} minus r={3.6} />
        {/* capacitor: its field goes from + to − */}
        {[36, 49, 62, 75, 88].map((x) => full > 0.06 ? <Arrow key={x} x1={x} y1={q > 0 ? 103 : 121} x2={x} y2={q > 0 ? 121 : 103} color="#f59e0b" width={0.5 + 1.8 * full} head={5} /> : null)}
        <Box3 x={30} y={96} w={64} h={6} dx={8} dy={-5} color="#94a3b8" />
        <Box3 x={30} y={122} w={64} h={6} dx={8} dy={-5} color="#94a3b8" />
        {[0, 1, 2, 3, 4].map((k) => (
          <g key={k} opacity={clamp(full * 5 - k, 0, 1)}>
            <Particle x={36 + k * 13} y={86} r={5} color={q > 0 ? "#e11d48" : "#2563eb"} sign={q > 0 ? "+" : "−"} />
            <Particle x={36 + k * 13} y={136} r={5} color={q > 0 ? "#2563eb" : "#e11d48"} sign={q > 0 ? "−" : "+"} />
          </g>
        ))}
        {/* the coil and its magnetic field */}
        {on ? [0, 1].map((k) => [-1, 1].map((s) => (
          <g key={`${k}${s}`} opacity={I}>
            <ellipse cx={246 + s * (18 + k * 7)} cy="112" rx={12 + k * 9} ry={56 + k * 10} fill="none" stroke="#3b82f6" strokeWidth={0.6 + 1.6 * I} />
            <Arrow x1={246 + s * (30 + k * 16)} y1={108} x2={246 + s * (30 + k * 16)} y2={120} color="#3b82f6" width={1.5} head={7} />
          </g>
        ))) : null}
        <Coil x={246} y={112} len={78} r={19} n={7} />
        {on ? <Arrow x1={140 - 28 * I} y1={34} x2={140 + 28 * I} y2={34} color="#059669" label="I" /> : null}
        {([[88, "#f59e0b", q * q], [170, "#3b82f6", I * I]] as const).map(([x, c, w]) => <g key={x}><rect x={x} y="206" width="62" height="8" rx="4" fill="#e2e8f0" /><Block x={x} y={206} w={62 * w} h={8} rx={4} color={c} lit="bar" /></g>)}
        <Tag x={119} y={200} color="#b45309">W_E</Tag>
        <Tag x={201} y={200} color="#2563eb">W_B</Tag>
        <Tag x={18} y={116}>C</Tag>
        <Tag x={246} y={38}>L</Tag>
      </g>
    );
  },
};

/* ---------------- self-induction ---------------- */

const selfinduction: Mech = {
  title: t("Self-induction with two lamps", "Ինքնամակածումը երկու լամպով", "Самоиндукция на опыте с двумя лампами"),
  caps: [
    t("Two equal lamps: one in series with a resistor, the other with a coil that has an iron core.", "Երկու միանման լամպ․ մեկը հաջորդաբար միացված է ռեզիստորին, մյուսը՝ երկաթե միջուկով կոճին։", "Две одинаковые лампы: одна включена последовательно с резистором, другая — с катушкой с железным сердечником."),
    t("Close the switch. Lamp 1 lights at once, lamp 2 lights up slowly: the coil makes an EMF that slows down the growth of the current.", "Փակի՛ր բանալին։ 1-ին լամպն անմիջապես վառվում է, 2-րդը՝ աստիճանաբար․ կոճում առաջանում է ԷլՇՈւ, որը դանդաղեցնում է հոսանքի աճը։", "Замкни ключ. Лампа 1 загорается сразу, лампа 2 — постепенно: в катушке возникает ЭДС, которая замедляет рост тока."),
    t("Open the switch. The coil keeps its current going for a moment: now it flows round through both lamps, so they go out gradually, not at once. This is self-induction, ℰ = −L·ΔI/Δt.", "Բացի՛ր բանալին։ Կոճը մի պահ պահպանում է հոսանքը․ այժմ այն անցնում է երկու լամպերով, ուստի դրանք մարում են աստիճանաբար, ոչ թե միանգամից։ Սա ինքնամակածումն է՝ ℰ = −L·ΔI/Δt։", "Разомкни ключ. Катушка ещё мгновение поддерживает ток: теперь он идёт по кругу через обе лампы, поэтому они гаснут постепенно, а не сразу. Это самоиндукция, ℰ = −L·ΔI/Δt."),
  ],
  draw: (i, p, lang) => {
    const s = Math.max(0, p - 0.1), rate = i === 1 ? 5 : 3, late = 1 - Math.exp(-rate * s), passed = late / rate;
    const I1 = i === 1 ? (s > 0 ? 1 : 0) : i === 2 ? (p < 0.1 ? 1 : 1 - late) : 0;
    const I2 = i === 1 ? late : I1;
    // charge that has gone through each branch; after switching off, the coil drives it backwards through lamp 1
    const q1 = i === 1 ? s : i === 2 ? Math.min(p, 0.1) - passed : 0;
    const q2 = i === 1 ? s - passed : i === 2 ? Math.min(p, 0.1) + passed : 0;
    const open = i === 0 ? 1 : i === 1 ? 1 - clamp(p / 0.1, 0, 1) : clamp((p - 0.08) / 0.08, 0, 1);
    const main = i === 1 ? q1 + q2 : i === 2 ? 2 * Math.min(p, 0.1) : 0;
    return (
      <g>
        <Wire d="M34 178 V52 H286 V178 H214 M34 112 H286 M34 178 H66 M116 178 H166" />
        {i > 0 ? <>
          <Flow pts={[[286, 52], [34, 52]]} n={8} shift={8 * q1} minus r={3.4} />
          <Flow pts={[[286, 112], [34, 112]]} n={8} shift={8 * q2} minus r={3.4} />
          <Flow pts={[[34, 112], [34, 178], [66, 178]]} n={3} shift={4 * main} minus r={3.4} />
          <Flow pts={[[214, 178], [286, 178], [286, 112]]} n={5} shift={4 * main} minus r={3.4} />
        </> : null}
        <Block x={92} y={44} w={58} h={16} rx={6} color="#d9b98a" lit="bar" stroke="#8a6a43" />
        {[["#7c3f12", 104], ["#1e1b4b", 114], ["#dc2626", 124], ["#d4a72c", 138]].map(([c, x]) => <rect key={x} x={x} y="44" width="4" height="16" fill={c as string} />)}
        <Coil x={121} y={112} len={64} r={15} n={9} rot={90} core />
        <Lamp x={222} y={42} b={I1 * I1} r={13} />
        <Lamp x={222} y={102} b={I2 * I2} r={13} />
        <Battery x={91} y={178} flip />
        {/* knife switch */}
        <Block x={158} y={184} w={64} h={6} rx={2} color="#8a5a2b" lit="bar" />
        <Block x={164} y={172} w={5} h={13} color="#d4a72c" lit="rod" /><Block x={211} y={172} w={5} h={13} color="#d4a72c" lit="rod" />
        <g transform={`rotate(${-32 * open} 166 177)`}><Block x={166} y={174.5} w={48} h={5} color="#c98a4b" lit="bar" /><Block x={208} y={172} w={18} h={9} rx={3} color="#1f2937" lit="bar" /></g>
        <Tag x={121} y={38}>R</Tag>
        <Tag x={121} y={142}>L</Tag>
        <Tag x={222} y={22}>1</Tag>
        <Tag x={246} y={98}>2</Tag>
        <Tag x={190} y={204}>{L(t("switch", "բանալի", "ключ"), lang)}</Tag>
      </g>
    );
  },
};

/* ---------------- power lines ---------------- */

const powerline: Mech = {
  title: t("From the power station to your home", "Էլեկտրակայանից մինչև քո տուն", "От электростанции до дома"),
  caps: [
    t("A generator at the power station makes alternating current at about 10 000 V.", "Էլեկտրակայանի գեներատորը ստեղծում է փոփոխական հոսանք՝ մոտ 10 000 Վ լարմամբ։", "Генератор электростанции вырабатывает переменный ток напряжением около 10 000 В."),
    t("A step-up transformer raises the voltage to hundreds of thousands of volts. The power stays the same, so the current becomes much smaller.", "Բարձրացնող տրանսֆորմատորը լարումը հասցնում է հարյուր հազարավոր վոլտի։ Հզորությունը նույնն է, ուստի հոսանքը շատ ավելի փոքր է դառնում։", "Повышающий трансформатор поднимает напряжение до сотен тысяч вольт. Мощность та же, поэтому ток становится намного меньше."),
    t("A small current loses little energy as heat in the long wires, because the losses are P = I²R.", "Փոքր հոսանքը երկար լարերում քիչ էներգիա է կորցնում ջերմության տեսքով, որովհետև կորուստները P = I²R են։", "Малый ток теряет мало энергии на нагрев длинных проводов, ведь потери P = I²R."),
    t("Step-down transformers near the town lower the voltage again, and the sockets at home get 220 V.", "Քաղաքի մոտ իջեցնող տրանսֆորմատորները նորից իջեցնում են լարումը, և տան վարդակներին հասնում է 220 Վ։", "Понижающие трансформаторы у города снова снижают напряжение, и в домашних розетках 220 В."),
  ],
  draw: (i, p, lang) => {
    const V = ["10 000 V", "500 000 V", "500 000 V", "220 V"][i];
    const sag = (a: Pt, b: Pt, d: number): Pt[] => Array.from({ length: 9 }, (_, k) => { const f = k / 8; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f) + 4 * d * f * (1 - f)]; });
    const span = (dx: number) => [...sag([82 + dx, 136], [120 + dx, 84], 5), ...sag([120 + dx, 84], [172 + dx, 84], 9), ...sag([172 + dx, 84], [224 + dx, 84], 9), ...sag([224 + dx, 84], [246 + dx, 136], 5)];
    const trafo = (x: number, lit: boolean) => (
      <g>
        {lit ? <Glow x={x} y={152} r={34} opacity={0.8} /> : null}
        {[-8, 0, 8].map((d) => <g key={d}><Block x={x + d - 2} y={136} w={4} h={11} color="#b45309" lit="rod" /><circle cx={x + d} cy="136" r="1.8" fill="#475569" /></g>)}
        <Block x={x - 13} y={146} w={26} h={28} rx={2} color="#5b7f86" />
        {[-9, -4, 1, 6].map((d) => <rect key={d} x={x + d} y="151" width="2.5" height="19" fill="#0f172a" opacity="0.3" />)}
      </g>
    );
    const wires: [Pt[], Pt[]] = [span(-8), span(8)];
    return (
      <g>
        <rect width="320" height="176" fill="url(#mat-sky)" />
        <path d="M60 176 Q130 128 206 158 T320 150 V180 H60 Z" fill="#a9c9a0" />
        <rect y="172" width="320" height="48" fill="url(#mat-grass)" />
        {/* power station */}
        {[0, 1, 2].flatMap((k) => [16, 32].map((x) => { const f = (p + k / 3 + x / 90) % 1; return puff(x * 10 + k, x + 3 + 14 * f, 80 - 42 * f, 9, f, 0.9); }))}
        {[13, 29].map((x) => <g key={x}><Lit d={`M${x} 122 L${x + 1.5} 80 H${x + 6.5} L${x + 8} 122 Z`} color="#d5dbe3" lit="rod" /><rect x={x + 1.4} y="86" width="5.4" height="4" fill="#dc2645" /></g>)}
        <Box3 x={5} y={120} w={46} h={54} dx={7} dy={-5} color="#b0bccb" />
        <circle cx="28" cy="148" r="13" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
        <path d="M20 148 q4 -9 8 0 t8 0" fill="none" stroke={i === 0 ? "#d97706" : "#334155"} strokeWidth="2.2" />
        <Wire d="M52 156 H70" w={2.5} />
        {[120, 172, 224].map((x) => (
          <g key={x} fill="none" stroke="#56657a" strokeLinecap="round">
            <path d={`M${x - 10} 176 L${x - 3} 78 L${x} 64 L${x + 3} 78 L${x + 10} 176`} strokeWidth="1.7" />
            <path d={`M${x - 14} 76 H${x + 14} M${x - 14} 76 L${x} 69 L${x + 14} 76 M${x - 8.5} 156 L${x + 6.5} 128 L${x - 5.2} 108 L${x + 3.8} 90 M${x + 8.5} 156 L${x - 6.5} 128 L${x + 5.2} 108 L${x - 3.8} 90 M${x - 8.5} 156 H${x + 8.5} M${x - 5.2} 108 H${x + 5.2}`} strokeWidth="0.9" />
            {[-8, 8].map((d) => <path key={d} d={`M${x + d} 76 v8`} stroke="#7c3f12" strokeWidth="2.4" />)}
          </g>
        ))}
        {wires.map((w, k) => <polyline key={k} points={w.map((q) => q.join(",")).join(" ")} fill="none" stroke="#1e293b" strokeWidth="1.2" />)}
        <Wire d="M259 156 H280" w={2} />
        {/* the energy on its way */}
        {i === 0 ? <Flow pts={[[52, 156], [70, 156]]} n={3} shift={3 * p} color="#f59e0b" r={3} /> : wires.map((w, k) => <Flow key={k} pts={w} n={9} shift={9 * p} color="#f59e0b" r={2.4} />)}
        {i === 3 ? <Flow pts={[[259, 156], [280, 156]]} n={3} shift={3 * p} color="#f59e0b" r={3} /> : null}
        {i === 2 ? [140, 192].flatMap((x) => [0, 1].map((k) => { const f = (p + k / 2) % 1; return <path key={x + k} d={`M${x + k * 12} ${84 - 18 * f} q3 -4 0 -7 t0 -7`} fill="none" stroke="#dc2626" strokeWidth="1.4" opacity={0.8 * Math.sin(Math.PI * f)} />; })) : null}
        {trafo(82, i === 1)}
        {trafo(246, i === 3)}
        <Block x={280} y={142} w={34} h={33} color="#f0d9a8" />
        <Lit d="M275 143 L297 122 L319 143 Z" color="#b4482f" />
        <rect x="285" y="150" width="10" height="10" fill={i === 3 ? "#fde047" : "#64748b"} stroke="#fff" /><rect x="301" y="154" width="8" height="21" fill="#7c4a21" />
        {i === 3 ? <Glow x={290} y={155} r={15} /> : null}
        <Tag x={160} y={30} color="#4338ca">U = {V.replace(" V", ` ${L(t("V", "Վ", "В"), lang)}`)}</Tag>
        <Tag x={82} y={192}>{L(t("step up", "բարձրացնող", "повыш."), lang)}</Tag>
        <Tag x={246} y={192}>{L(t("step down", "իջեցնող", "пониж."), lang)}</Tag>
      </g>
    );
  },
};

/* ---------------- hydro, wind, solar ---------------- */

const hydro: Mech = {
  title: t("How a hydroelectric station works", "Ինչպես է աշխատում հիդրոէլեկտրակայանը", "Как работает ГЭС"),
  caps: [
    t("A dam holds water high up: the water has potential energy.", "Ամբարտակը ջուրը պահում է բարձրում․ ջուրն ունի պոտենցիալ էներգիա։", "Плотина удерживает воду на высоте: у воды есть потенциальная энергия."),
    t("Water rushes down a pipe; its potential energy turns into kinetic energy.", "Ջուրը խողովակով սլանում է ներքև․ պոտենցիալ էներգիան դառնում է կինետիկ։", "Вода устремляется вниз по трубе; потенциальная энергия переходит в кинетическую."),
    t("The fast water spins the blades of a turbine.", "Արագ ջուրը պտտում է տուրբինի թիակները։", "Быстрая вода вращает лопатки турбины."),
    t("The turbine turns a generator, which makes electricity. In Armenia the Sevan–Hrazdan cascade of stations works this way.", "Տուրբինը պտտում է գեներատորը, որն արտադրում է էլեկտրաէներգիա։ Հայաստանում այսպես է աշխատում Սևան–Հրազդան կասկադը։", "Турбина вращает генератор, который вырабатывает электричество. Так работает Севано-Разданский каскад ГЭС в Армении."),
  ],
  draw: (i, p, lang) => {
    const pipe: Pt[] = [[100, 122], [126, 122], [176, 178], [200, 178]];
    const runs = i >= 1, out: Pt[] = [[210, 190], [210, 203], [246, 203], [278, 196], [326, 196]];
    return (
      <g>
        <rect width="320" height="200" fill="url(#mat-sky)" />
        <path d="M150 150 L196 84 L232 122 L268 74 L320 136 V200 H150 Z" fill="#a8bfa3" /><path d="M150 150 L196 84 L232 122 L268 74 L320 136 V200 H150 Z" fill="url(#lit-face)" />
        <path d={ripple(0, 116, 54, 205, p, 1, 3)} fill="#5bb1e0" />
        <rect y="56" width="116" height="150" fill="url(#mat-water)" />
        <path d="M0 200 Q50 186 100 202 L178 202 H238 V210 H254 L262 204 H320 V220 H0 Z" fill="#7d6245" />
        <path d={ripple(236, 84, 192, 206, runs ? p : 0, runs ? 1.4 : 0.4, 3)} fill="#5bb1e0" />
        <Lit d="M106 36 H126 L130 70 L172 204 H100 V60 Z" color="#b9b4ac" stroke="#8b857b" />
        {[78, 104, 130, 156, 182].map((y) => <path key={y} d={`M101 ${y} H${132 + (y - 74) * 0.3}`} stroke="#8b857b" strokeWidth="0.8" opacity="0.6" />)}
        {/* powerhouse, cut open */}
        <rect x="180" y="96" width="60" height="108" fill="#eef2f6" stroke="#8b98a9" strokeWidth="3" />
        <Block x={174} y={90} w={72} h={8} color="#64748b" lit="bar" />
        <rect x="181" y="150" width="58" height="8" fill="#a8b3c1" />
        <path d={line(pipe)} fill="none" stroke="#56657a" strokeWidth="17" strokeLinejoin="round" />
        <path d={line(pipe)} fill="none" stroke="#6fc0ea" strokeWidth="12" strokeLinejoin="round" />
        <path d={line(out.slice(0, 3))} fill="none" stroke="#56657a" strokeWidth="15" /><path d={line(out.slice(0, 3))} fill="none" stroke="#6fc0ea" strokeWidth="10" />
        {runs ? <><Flow pts={pipe} n={8} shift={8 * p} color="#0b5c93" r={2.4} /><Flow pts={out} n={8} shift={4 * p} color="#0b5c93" r={2.4} /></> : null}
        {/* standing shaft: turbine below, generator above */}
        <Lit d="M190 168 H230 L226 190 H194 Z" color="#8a99ad" stroke="#475569" />
        <Drum x={210} y={178} r={15} w={16} n={12} turn={i >= 2 ? p : 0} color="#2d7fb8" up />
        <Drum x={210} y={150} r={3.5} w={36} n={2} turn={i >= 2 ? p : 0} color="#cbd5e1" up />
        {i >= 3 ? <Glow x={210} y={123} r={34} opacity={0.9} /> : null}
        <Block x={190} y={110} w={40} h={26} rx={3} color={i >= 3 ? "#e8a92e" : "#94a3b8"} lit="rod" stroke="#475569" />
        {[196, 202, 218, 224].map((x) => <rect key={x} x={x} y="113" width="2" height="20" fill="#7c3f12" opacity="0.7" />)}
        <text x="210" y="128" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e1b4b">G</text>
        <g fill="none" stroke="#56657a"><path d="M284 190 L291 66 L298 190 M280 76 H302 M286 150 L296 118 M296 150 L286 118" strokeWidth="1.8" /></g>
        <Wire d="M230 116 Q262 106 282 78" color="#334155" w={2} />
        {i >= 3 ? <Flow pts={[[230, 116], [244, 111], [262, 100], [282, 78]]} n={5} shift={5 * p} color="#f59e0b" r={2.6} /> : null}
        <Tag x={50} y={42} color="#075985">{L(t("reservoir", "ջրամբար", "водохранилище"), lang)}</Tag>
        <Tag x={210} y={217}>{L(t("turbine", "տուրբին", "турбина"), lang)}</Tag>
        <Tag x={210} y={84}>{L(t("generator", "գեներատոր", "генератор"), lang)}</Tag>
      </g>
    );
  },
};

const wind: Mech = {
  title: t("How a wind turbine works", "Ինչպես է աշխատում հողմային էլեկտրակայանը", "Как работает ветряк"),
  caps: [
    t("Wind is moving air with kinetic energy. It pushes on the blades and makes them turn.", "Քամին շարժվող օդ է, որն ունի կինետիկ էներգիա։ Այն ճնշում է թիակներին և պտտում դրանք։", "Ветер — движущийся воздух с кинетической энергией. Он давит на лопасти и вращает их."),
    t("The blades turn slowly, so a gearbox makes the shaft spin much faster.", "Թիակները պտտվում են դանդաղ, ուստի ատամնանիվային փոխանցումը լիսեռը շատ ավելի արագ է պտտում։", "Лопасти вращаются медленно, поэтому редуктор раскручивает вал гораздо быстрее."),
    t("The fast shaft turns a generator: electricity goes down the tower to the grid. A good place needs strong, steady wind, like the Pushkin Pass in Lori.", "Արագ լիսեռը պտտում է գեներատորը․ էլեկտրաէներգիան աշտարակով իջնում է ցանց։ Լավ վայրին պետք է ուժեղ և կայուն քամի, ինչպես Լոռու Պուշկինի լեռնանցքում։", "Быстрый вал вращает генератор: ток идёт по башне вниз в сеть. Нужен сильный и постоянный ветер, как на Пушкинском перевале в Лори."),
  ],
  draw: (i, p, lang) => {
    // a third of a turn is a whole period for three blades; the gears turn three times faster
    const turn = (2 / 3) * p;
    return (
      <g>
        <rect width="320" height="200" fill="url(#mat-sky)" />
        <path d="M0 184 Q70 150 150 172 T320 164 V220 H0 Z" fill="#a9c9a0" />
        <path d="M0 200 Q80 172 170 192 T320 190 V220 H0 Z" fill="url(#mat-grass)" />
        {gusts(-50, 80, [36, 60, 106, 130], p)}
        <Arrow x1={10} y1={82} x2={48} y2={82} color="#4b6b8a" width={2.5} />
        <Lit d="M88 82 H94 L98 192 H84 Z" color="#eef2f6" lit="rod" stroke="#a3b0c2" />
        <Lit d="M80 72 H116 Q121 78 116 84 H80 Z" color="#eef2f6" stroke="#8b98a9" />
        <g transform="translate(76 78) scale(0.42 1)">
          <g transform={`rotate(${360 * turn})`}>
            {[0, 120, 240].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M-3 0 Q-9 -14 -7 -24 L-1 -68 Q1 -70 2 -66 L4 0 Z" fill="#f8fafc" stroke="#8b98a9" /><path d="M0 -4 L0.5 -66 L2 -66 L4 0 Z" fill="#94a3b8" opacity="0.6" /></g>)}
          </g>
        </g>
        <Ball x={74} y={78} r={6} color="#dbe3ec" />
        {i >= 1 ? (
          <g>
            {/* the nacelle, enlarged and cut open */}
            <path d="M118 74 L146 66 M112 84 L146 140" stroke="#64748b" strokeWidth="0.8" />
            <path d="M144 66 q0 -8 8 -8 H292 q18 8 18 45 t-18 45 H152 q-8 0 -8 -8 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="2.5" />
            <path d="M150 140 H298" stroke="#94a3b8" strokeWidth="5" />
            <Drum x={168} y={98} r={6} w={48} n={3} turn={turn} color="#a3b0c2" />
            <Block x={158} y={106} w={8} h={33} color="#64748b" />
            <Drum x={196} y={98} r={27} w={12} n={24} turn={turn} color="#b98a3a" />
            <Drum x={196} y={134 - 0.5} r={8.5} w={14} n={8} turn={-3 * turn} color="#d9a94e" />
            <Drum x={226} y={133.5} r={3} w={46} n={2} turn={-3 * turn} color="#cbd5e1" />
            {i >= 2 ? <Glow x={266} y={122} r={36} /> : null}
            <Block x={246} y={106} w={42} h={33} rx={4} color={i >= 2 ? "#e8a92e" : "#94a3b8"} lit="bar" stroke="#475569" />
            {[252, 258, 276, 282].map((x) => <rect key={x} x={x} y="108" width="2" height="29" fill="#7c3f12" opacity="0.6" />)}
            <text x="267" y="128" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e1b4b">G</text>
            <Tag x={254} y={92}>{L(t("generator", "գեներատոր", "генератор"), lang)}</Tag>
          </g>
        ) : null}
        {i >= 2 ? <><Wire d="M91 88 V194 Q180 206 320 200" color="#475569" w={2} /><Flow pts={[[91, 88], [91, 194], [150, 200], [220, 202], [320, 200]]} n={12} shift={6 * p} color="#f59e0b" r={2.6} /></> : null}
        <Tag x={28} y={24} color="#4b6b8a">{L(t("wind", "քամի", "ветер"), lang)}</Tag>
      </g>
    );
  },
};

const solar: Mech = {
  title: t("How a solar panel makes electricity", "Ինչպես է արևային մարտկոցն արտադրում էլեկտրաէներգիա", "Как солнечная панель даёт ток"),
  caps: [
    t("Sunlight is a stream of photons. They fall on a thin plate of silicon made of two layers, n and p.", "Արևի լույսը ֆոտոնների հոսք է։ Նրանք ընկնում են սիլիցիումի բարակ թիթեղի վրա, որը բաղկացած է երկու շերտից՝ n և p։", "Солнечный свет — поток фотонов. Они падают на тонкую пластину кремния из двух слоёв, n и p."),
    t("A photon gives its energy to an electron and sets it free; a hole is left behind.", "Ֆոտոնն իր էներգիան տալիս է էլեկտրոնին և ազատում այն․ հետևում մնում է խոռոչ։", "Фотон отдаёт энергию электрону и освобождает его; остаётся дырка."),
    t("The field at the p–n junction pushes electrons to one side and holes to the other: the panel becomes a source of current.", "p–n անցման դաշտը էլեկտրոնները հրում է մի կողմ, իսկ խոռոչները՝ մյուս․ մարտկոցը դառնում է հոսանքի աղբյուր։", "Поле p–n-перехода гонит электроны в одну сторону, дырки — в другую: панель становится источником тока."),
    t("Connect a lamp and current flows. Armenia gets about 2500 hours of sunshine a year, so solar power suits it well.", "Միացրո՛ւ լամպը, և հոսանք կանցնի։ Հայաստանում տարեկան մոտ 2500 արևային ժամ է լինում, ուստի արևային էներգետիկան նրան շատ է համապատասխանում։", "Подключи лампу — пойдёт ток. В Армении около 2500 солнечных часов в году, поэтому солнечная энергетика ей хорошо подходит."),
  ],
  draw: (i, p, lang) => {
    const pairs = [104, 152, 200];
    const outer: Pt[] = [[238, 108], [288, 108], [288, 192], [238, 192]];
    return (
      <g>
        <Glow x={30} y={30} r={52} />
        <Ball x={30} y={30} r={19} color="#fbbf24" />
        {/* the cell, cut across: glass, metal fingers, n, p, back contact */}
        <Box3 x={62} y={116} w={170} h={27} dx={18} dy={-12} color="#5b8fd9" />
        <Box3 x={62} y={143} w={170} h={41} dx={18} dy={-12} color="#d98a92" />
        <Box3 x={62} y={184} w={170} h={7} dx={18} dy={-12} color="#a3b0c2" />
        {[74, 124, 174, 222].map((x) => <Box3 key={x} x={x} y={112} w={6} h={4} dx={18} dy={-12} color="#e2e8f0" />)}
        <rect x="62" y="136" width="170" height="14" fill="#fff" opacity="0.450" />
        {[70, 86, 122, 138, 170, 186, 218].map((x) => <g key={x} fontSize="9" fontWeight="900" textAnchor="middle"><text x={x} y="143" fill="#be123c">+</text><text x={x} y="150" fill="#1d4ed8">−</text></g>)}
        {pairs.map((x, k) => {
          const f = (p + k / 3) % 1, hit = 0.42;
          if (f < hit) {
            const q = f / hit, X = lerp(52 + k * 22, x, q), Y = lerp(44 - k * 8, 138, q), dx = x - 52 - k * 22, dy = 94 + k * 8, l = Math.hypot(dx, dy);
            return <Photon key={k} x1={X - (dx / l) * 24} y1={Y - (dy / l) * 24} x2={X} y2={Y} color="#ea9a0b" waves={3} />;
          }
          if (i === 0) return null;
          const s = (f - hit) / (1 - hit), go = i >= 2 ? s * s : 0.25 * Math.sin(Math.PI * s);
          return (
            <g key={k} opacity={Math.min(1, (1 - s) * 5)}>
              {s < 0.2 ? <Glow x={x} y={143} r={14 * (1 - s * 4)} /> : null}
              {electron(x + 5 + 4 * s, 138 - go * 16, 4.5)}
              <circle cx={x - 5 - 4 * s} cy={148 + go * 30} r="4" fill="#fff" stroke="#be123c" strokeWidth="2" />
            </g>
          );
        })}
        {i >= 2 ? <Arrow x1={26} y1={128} x2={26} y2={158} color="#d97706" width={2} label="E" /> : null}
        {i === 3 ? <><Wire d={line(outer)} w={2.5} /><Flow pts={outer} n={8} shift={8 * p} minus r={3.6} /><Lamp x={288} y={144} b={1} r={13} /></> : null}
        <Tag x={54} y={132} anchor="end">n</Tag>
        <Tag x={54} y={168} anchor="end">p</Tag>
        <Tag x={147} y={208}>{L(t("silicon", "սիլիցիում", "кремний"), lang)}</Tag>
      </g>
    );
  },
};

export const PHYS_A: Record<string, Mech> = { engine4, motor, electrisation, electroscope, thermometer, evaporation, boiling, eclipse, echo, conductor, oildrop, lc, selfinduction, powerline, hydro, wind, solar };
