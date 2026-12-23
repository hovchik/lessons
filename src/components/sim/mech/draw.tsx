"use client";

import type { ReactNode } from "react";

/** Small drawing pieces shared by the step-by-step mechanisms. */

export function Tag({ x, y, children, color = "#1e1b4b", anchor = "middle", plain }: { x: number; y: number; children: ReactNode; color?: string; anchor?: "start" | "middle" | "end"; plain?: boolean }) {
  return <text x={x} y={y} textAnchor={anchor} className={`sim-tag${plain ? " is-plain" : ""}`} fill={color}>{children}</text>;
}

/** A lit ball: a flat colour with light from the upper left over it (the gradients live in ../defs.tsx). */
export function Ball({ x, y, r, color, opacity }: { x: number; y: number; r: number; color: string; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={r} fill={color} />
      <circle cx={x} cy={y} r={r} fill="url(#lit-ball)" />
    </g>
  );
}

/** A lit box. `lit`: "face" for a flat side, "rod" for a standing cylinder, "bar" for a lying one. */
export function Block({ x, y, w, h, color, rx = 0, lit = "face", stroke, opacity }: { x: number; y: number; w: number; h: number; color: string; rx?: number; lit?: "face" | "rod" | "bar"; stroke?: string; opacity?: number }) {
  const box = { x, y, width: Math.max(0, w), height: Math.max(0, h), rx };
  return (
    <g opacity={opacity}>
      <rect {...box} fill={color} />
      <rect {...box} fill={`url(#lit-${lit})`} stroke={stroke} />
    </g>
  );
}

/** The soft shadow of something standing or flying above the ground: wider and fainter the higher it is. */
export function Shadow({ x, y, r, height = 0 }: { x: number; y: number; r: number; height?: number }) {
  const far = Math.max(0, height) / 60;
  return <ellipse cx={x} cy={y} rx={r * (1.15 + far * 0.35)} ry={r * 0.28 * (1 + far * 0.3)} fill="url(#lit-shadow)" opacity={1 / (1 + far)} />;
}

export function Glow({ x, y, r, cool, opacity }: { x: number; y: number; r: number; cool?: boolean; opacity?: number }) {
  return <circle cx={x} cy={y} r={r} fill={`url(#mat-glow-${cool ? "cool" : "warm"})`} opacity={opacity} />;
}

export function Particle({ x, y, r = 6, color, sign }: { x: number; y: number; r?: number; color: string; sign?: "+" | "−" | "" }) {
  return (
    <g>
      <Ball x={x} y={y} r={r} color={color} />
      {sign ? <text x={x} y={y + r * 0.45} textAnchor="middle" fontSize={r * 1.3} fontWeight="900" fill="#fff">{sign}</text> : null}
    </g>
  );
}

export const proton = (x: number, y: number, r = 6) => <Particle x={x} y={y} r={r} color="#e11d48" sign="+" />;
export const neutron = (x: number, y: number, r = 6) => <Particle x={x} y={y} r={r} color="#64748b" />;
export const electron = (x: number, y: number, r = 4) => <Particle x={x} y={y} r={r} color="#2563eb" sign="−" />;

/** A clump of protons and neutrons that looks like a nucleus. */
export function Nucleus({ x, y, n = 12, r = 4.5, wobble = 0 }: { x: number; y: number; n?: number; r?: number; wobble?: number }) {
  const out: ReactNode[] = [];
  for (let k = 0; k < n; k++) {
    const a = k * 2.399963;
    const d = Math.sqrt(k / n) * r * Math.sqrt(n) * 0.95;
    const px = x + Math.cos(a) * d * (1 + wobble), py = y + Math.sin(a) * d * (1 - wobble * 0.6);
    out.push(<Ball key={k} x={px} y={py} r={r} color={k % 2 ? "#64748b" : "#e11d48"} />);
  }
  return <g>{out.reverse()}</g>;
}

/** A wavy photon with an arrow head, from (x1,y1) to (x2,y2). */
export function Photon({ x1, y1, x2, y2, color = "#f59e0b", waves = 4 }: { x1: number; y1: number; x2: number; y2: number; color?: string; waves?: number }) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const pts: string[] = [];
  for (let k = 0; k <= 40; k++) {
    const s = (k / 40) * (len - 6);
    const a = Math.sin((k / 40) * waves * 2 * Math.PI) * 4;
    pts.push(`${(x1 + ux * s - uy * a).toFixed(1)},${(y1 + uy * s + ux * a).toFixed(1)}`);
  }
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="2" />
      <polygon points={`${x2},${y2} ${x2 - ux * 7 - uy * 4},${y2 - uy * 7 + ux * 4} ${x2 - ux * 7 + uy * 4},${y2 - uy * 7 - ux * 4}`} fill={color} />
    </g>
  );
}

/** Deterministic scatter of points in a box, for gases and crowds of particles. */
export function scatter(n: number, x: number, y: number, w: number, h: number, seed = 1) {
  let s = seed * 9301 + 49297;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => ({ x: x + r() * w, y: y + r() * h }));
}

/**
 * A one-time action over the 0→1 phase: speeds up and slows down like a real push, is over at
 * three quarters of the phase and then rests, so the result can be seen before the loop starts again.
 */
export const ease = (p: number) => {
  const k = Math.min(1, Math.max(0, p / 0.75));
  return k * k * k * (10 - 15 * k + 6 * k * k);
};
