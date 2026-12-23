"use client";

import { useState } from "react";
import { clamp, reducedMotion, useFrames } from "./kit";
import { scatter } from "./mech/draw";

/** Drawing and motion pieces shared by the mechanics experiments. */

const q = (v: number) => Math.round(v * 100) / 100;

/** Follows `target` like a mass on a spring: `w` is its own frequency (rad/s), `z` the damping ratio (1 = no overshoot). */
export function useSettle(target: number, w = 9, z = 1) {
  const [s, set] = useState({ x: target, v: 0 });
  const still = reducedMotion();
  useFrames(!still && (s.x !== target || s.v !== 0), (dt) => set(({ x, v }) => {
    for (let k = 0; k < 10; k++) {
      v += (w * w * (target - x) - 2 * z * w * v) * (dt / 10);
      x += v * (dt / 10);
    }
    return Math.abs(target - x) < 0.02 && Math.abs(v) < 0.02 * w ? { x: target, v: 0 } : { x, v };
  }));
  return still ? target : s.x;
}

/**
 * A ball that has just hit the ground with (vx, vy): small bounces, then it rolls to rest.
 * `t` = time since the first contact, `end` = when it lies still; `sq` = how much it is squashed.
 */
export function bounce(t: number, vx: number, vy: number, g: number, e = 0.35) {
  let x = 0, end = 0, hit = vy, out: { x: number; y: number; sq: number } | null = null;
  const sq = (s: number) => Math.min(0.35, hit / 50) * Math.exp(-s / 0.05);
  for (;;) {
    vx *= 0.6;
    const up = hit * e, d = (2 * up) / g;
    if (up < 0.6) break;
    if (!out && t < end + d) { const s = t - end; out = { x: x + vx * s, y: up * s - (g * s * s) / 2, sq: sq(s) }; }
    x += vx * d;
    end += d;
    hit = up;
  }
  const roll = vx / 4; // rolling friction slows it by 4 m/s²
  const s = clamp(t - end, 0, roll);
  return { ...(out ?? { x: x + vx * s - 2 * s * s, y: 0, sq: sq(t - end) }), end: end + Math.max(roll, 0.25) };
}

/** A coil spring standing on the line x between y1 and y2: the back wires lie behind the front ones. */
export function Coil({ x, y1, y2, turns = 12, r = 8, wire = 2.4, color = "#64748b" }: { x: number; y1: number; y2: number; turns?: number; r?: number; wire?: number; color?: string }) {
  const lead = Math.min(6, (y2 - y1) * 0.1);
  const pitch = (y2 - y1 - 2 * lead) / turns;
  const at = (th: number) => `${q(x + r * Math.cos(th))} ${q(y1 + lead + (pitch * th) / (2 * Math.PI) + Math.sin(th) * r * 0.2)}`;
  const half = (from: number) => Array.from({ length: turns }, (_, k) => Array.from({ length: 7 }, (_, j) => `${j ? "L" : "M"}${at((2 * k + from + j / 6) * Math.PI)}`).join("")).join("");
  const front = half(0);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`${half(1)}M${q(x)} ${q(y1)}L${at(0)}M${at(2 * Math.PI * turns)}L${q(x)} ${q(y2)}`} stroke="#334155" strokeWidth={wire * 0.85} />
      <path d={front} stroke={color} strokeWidth={wire} />
      <path d={front} stroke="#f1f5f9" strokeWidth={wire * 0.35} />
    </g>
  );
}

/** A rubber wheel with a spoked rim, turned by `a` radians. */
export function Tyre({ x, y, r, a }: { x: number; y: number; r: number; a: number }) {
  return (
    <g transform={`translate(${q(x)} ${q(y)})`}>
      <circle r={r} fill="#1f2430" />
      <circle r={r * 0.66} fill="#cbd5e1" />
      <path d={[0, 1, 2, 3, 4].map((k) => { const b = a + k * 1.2566; return `M0 0L${q(Math.cos(b) * r * 0.62)} ${q(Math.sin(b) * r * 0.62)}`; }).join("")} stroke="#475569" strokeWidth={r * 0.17} />
      <circle r={r * 0.18} fill="#475569" />
      <circle r={r} fill="url(#lit-ball)" opacity="0.5" />
    </g>
  );
}

/** A ball with a seam, so its spin can be seen; `sq` squashes it against the ground below. */
export function SpinBall({ x, y, r, spin = 0, sq = 0, color = "#f97316" }: { x: number; y: number; r: number; spin?: number; sq?: number; color?: string }) {
  return (
    <g transform={`translate(${q(x)} ${q(y + r * sq)}) scale(${q(1 + sq * 0.5)} ${q(1 - sq)})`}>
      <circle r={r} fill={color} />
      <path d={`M0 ${-r}V${r}M${-r * 0.71} ${-r * 0.71}Q0 0 ${-r * 0.71} ${r * 0.71}M${r * 0.71} ${-r * 0.71}Q0 0 ${r * 0.71} ${r * 0.71}`} transform={`rotate(${q((spin * 180) / Math.PI)})`} fill="none" stroke="#7c2d12" strokeWidth={r * 0.13} />
      <circle r={r} fill="url(#lit-ball)" />
    </g>
  );
}

/** A twisted rope; `off` = how far it has run towards its second end, px. */
export function Rope({ x1, y1, x2, y2, off = 0, w = 2.6 }: { x1: number; y1: number; x2: number; y2: number; off?: number; w?: number }) {
  const line = { x1: q(x1), y1: q(y1), x2: q(x2), y2: q(y2) };
  return (
    <g>
      <line {...line} stroke="#7c5a2e" strokeWidth={w} strokeLinecap="round" />
      <line {...line} stroke="#e7c98f" strokeWidth={w * 0.55} strokeDasharray="4 3" strokeDashoffset={q(-off)} />
    </g>
  );
}

export type World = "earth" | "moon" | "mars" | "jupiter";
const GROUND = { earth: "url(#mat-grass)", moon: "#8d939e", mars: "#b4552b", jupiter: "#b9814a" };

/** Sky and ground (its top at y) of a world. */
export function Outdoors({ w, h, y, world = "earth" }: { w: number; h: number; y: number; world?: World }) {
  return (
    <g>
      <rect width={w} height={h} fill={{ earth: "url(#mat-sky)", moon: "#0b1020", mars: "#e8b48f", jupiter: "#e9c79c" }[world]} />
      {world === "earth" ? <path d={`M0 ${y}V${y - 14}Q${w * 0.16} ${y - 32} ${w * 0.36} ${y - 11}Q${w * 0.62} ${y - 34} ${w * 0.8} ${y - 12}Q${w * 0.92} ${y - 22} ${w} ${y - 16}V${y}Z`} fill="#a9cfae" opacity="0.75" /> : null}
      {world === "moon" ? scatter(30, 0, 0, w, y - 8, 3).map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={k % 5 ? 0.6 : 1.1} fill="#e2e8f0" />) : null}
      {world === "mars" ? <path d={`M0 ${y}V${y - 10}L${w * 0.2} ${y - 26}H${w * 0.34}L${w * 0.42} ${y - 6}L${w * 0.7} ${y - 16}L${w} ${y - 8}V${y}Z`} fill="#c9784c" opacity="0.7" /> : null}
      {world === "jupiter" ? [0.08, 0.3, 0.52, 0.72].map((k, i) => <path key={k} d={`M0 ${y * k}q${w / 4} ${i % 2 ? 9 : -9} ${w / 2} 0t${w / 2} 0v${y * 0.09}q${-w / 4} ${i % 2 ? -9 : 9} ${-w / 2} 0t${-w / 2} 0Z`} fill={i % 2 ? "#fbe9cd" : "#c98b55"} opacity="0.55" />) : null}
      <rect y={y} width={w} height={h - y} fill={GROUND[world]} />
      <rect y={y} width={w} height={h - y} fill="url(#lit-face)" opacity="0.6" />
      {world === "moon" || world === "mars" ? [0.14, 0.47, 0.83].map((k) => <ellipse key={k} cx={w * k} cy={y + (h - y) * 0.6} rx={w * 0.05} ry={Math.max(1, (h - y) * 0.16)} fill="#000" opacity="0.18" />) : null}
    </g>
  );
}

/** A planet lit by a sun that is seen from it in the direction `sun` (radians, clockwise from the right). */
export function Globe({ x, y, r, world, color, sun = -2.4 }: { x: number; y: number; r: number; world?: World; color?: string; sun?: number }) {
  const band = (a: number, b: number) => { const xa = Math.sqrt(1 - a * a), xb = Math.sqrt(1 - b * b); return `M${-xa} ${a}A1 1 0 0 0 ${-xb} ${b}L${xb} ${b}A1 1 0 0 0 ${xa} ${a}Z`; };
  return (
    <g transform={`translate(${q(x)} ${q(y)}) scale(${r})`}>
      {world === "earth" ? <circle r="1.07" fill="#93c5fd" opacity="0.35" /> : null}
      <circle r="1" fill={color ?? { earth: "#2f7fd6", moon: "#aab0ba", mars: "#c65d2e", jupiter: "#e2b27c" }[world ?? "moon"]} />
      {world === "earth" ? (
        <>
          <path d="M-.8 -.5L-.6 -.72L-.3 -.8L-.06 -.7L-.2 -.56L-.1 -.44L-.3 -.36L-.36 -.2L-.5 -.18L-.42 -.06L-.28 0L-.06 .1L-.02 .24L-.14 .4L-.2 .6L-.28 .82L-.34 .6L-.38 .3L-.48 .12L-.46 0L-.62 -.16L-.68 -.36ZM.2 -.68L.42 -.74L.6 -.68L.74 -.5L.6 -.42L.44 -.44L.3 -.36L.22 -.5ZM.28 -.24L.5 -.3L.72 -.2L.88 -.04L.74 .06L.76 .22L.62 .5L.5 .54L.46 .24L.32 .1L.22 -.08Z" fill="#4c9a4a" stroke="#4c9a4a" strokeWidth=".04" strokeLinejoin="round" />
          <path d={band(-1, -0.94) + band(0.92, 1)} fill="#f8fafc" />
          <path d="M-.85 .1Q-.5 -.02 -.2 .12T.3 .02M-.1 -.36Q.25 -.5 .6 -.12M-.3 .62Q.1 .5 .5 .7" fill="none" stroke="#fff" strokeWidth=".07" strokeLinecap="round" opacity=".7" />
        </>
      ) : null}
      {world === "moon" ? [[-0.35, -0.3, 0.26], [0.25, -0.45, 0.16], [0.35, 0.2, 0.22], [-0.3, 0.4, 0.15], [0.02, 0.05, 0.1], [0.1, 0.68, 0.12]].map(([a, b, c]) => <circle key={a} cx={a} cy={b} r={c} fill="#7f8794" opacity=".6" />) : null}
      {world === "mars" ? <><path d={band(-1, -0.92)} fill="#fff" /><path d="M-.7 .1Q-.3 -.12 .1 .08T.75 .02Q.5 .32 .1 .26T-.7 .1ZM-.2 -.55Q.2 -.65 .5 -.45Q.2 -.35 -.2 -.55Z" fill="#8f3f1f" opacity=".6" /></> : null}
      {world === "jupiter" ? <><path d={band(-0.62, -0.44) + band(-0.24, -0.04) + band(0.2, 0.36) + band(0.58, 0.7)} fill="#b26f3d" opacity=".75" /><ellipse cx=".3" cy=".28" rx=".2" ry=".11" fill="#c2410c" opacity=".85" /></> : null}
      <circle r="1" fill="url(#lit-ball)" opacity=".45" />
      <g transform={`rotate(${q((sun * 180) / Math.PI + 180)})`} fill="#020617" opacity=".27">
        {[0.7, 0.5, 0.3, 0.1].map((k) => <path key={k} d={`M0 -1A1 1 0 0 1 0 1A${k} 1 0 0 0 0 -1Z`} />)}
      </g>
    </g>
  );
}

/** A small steel hook with its eye at (x, y). */
export function Hook({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path transform={`translate(${q(x)} ${q(y)}) scale(${s})`} d="M0 0V4M0 4a3 3 0 1 1 -3 3" fill="none" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />;
}

