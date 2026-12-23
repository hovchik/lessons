import type { ArtLang } from "@/lib/art/spec";
import { L, t } from "../labels";

/** Curves, timing and shading shared by the biology, geography, geometry and informatics mechanisms. */

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const T = (lang: ArtLang, en: string, hy: string, ru: string) => L(t(en, hy, ru), lang);

/** 0→1 between a and b, smooth at both ends. */
export const seg = (k: number, a: number, b: number) => {
  const s = Math.min(1, Math.max(0, (k - a) / (b - a)));
  return s * s * (3 - 2 * s);
};

/** A smooth curve through the points, as many short pieces. */
export const curve = (pts: number[][], n = 8): number[][] => {
  const at = (j: number) => pts[Math.min(pts.length - 1, Math.max(0, j))];
  const out: number[][] = [];
  for (let j = 0; j < pts.length - 1; j++) for (let m = 0; m < n; m++) {
    const s = m / n;
    out.push([0, 1].map((c) => {
      const [a, b, d, e] = [at(j - 1)[c], at(j)[c], at(j + 1)[c], at(j + 2)[c]];
      return 0.5 * (2 * b + (d - a) * s + (2 * a - 5 * b + 4 * d - e) * s * s + (3 * b - a - 3 * d + e) * s ** 3);
    }));
  }
  return [...out, pts[pts.length - 1]];
};
export const dOf = (pts: number[][]) => `M${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join("L")}`;

/** The point at share s of a curve's length, and its direction in degrees. */
export const along = (pts: number[][], s: number) => {
  const len = pts.slice(1).map((q, j) => Math.hypot(q[0] - pts[j][0], q[1] - pts[j][1]));
  let left = Math.min(1, Math.max(0, s)) * len.reduce((a, b) => a + b, 0), j = 0;
  while (j < len.length - 1 && left > len[j]) left -= len[j++];
  const a = pts[j], b = pts[j + 1], f = len[j] ? Math.min(1, left / len[j]) : 0;
  return { x: lerp(a[0], b[0], f), y: lerp(a[1], b[1], f), a: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI };
};

/** Any outline in its colour with the light laid over it. */
export function Lit({ d, c, lit = "face", stroke, w = 1, o }: { d: string; c: string; lit?: "face" | "ball" | "rod" | "bar"; stroke?: string; w?: number; o?: number }) {
  return (
    <g opacity={o}>
      <path d={d} fill={c} />
      <path d={d} fill={`url(#lit-${lit})`} stroke={stroke} strokeWidth={w} strokeLinejoin="round" />
    </g>
  );
}
