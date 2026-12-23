"use client";

import type { ReactNode } from "react";
import { L, t } from "../labels";
import { Ball, ease, Tag } from "./draw";
import { lerp, seg } from "./shape";
import type { Mech } from "./types";

/* ---------------- drawing helpers ---------------- */

type Pt = { x: number; y: number };
const INK = "#1e1b4b", ARC = "#4f46e5", NEW = "#e11d48", SOFT = "#94a3b8";

const polar = (c: Pt, r: number, a: number): Pt => ({ x: c.x + r * Math.cos((a * Math.PI) / 180), y: c.y + r * Math.sin((a * Math.PI) / 180) });
const mix = (a: Pt, b: Pt, k: number): Pt => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) });

/** Part of a circle from angle a0 to a1 (degrees, screen orientation), drawn up to fraction k. */
function Arc({ c, r, a0, a1, k = 1, color = ARC }: { c: Pt; r: number; a0: number; a1: number; k?: number; color?: string }) {
  const e = a0 + (a1 - a0) * k;
  const s = polar(c, r, a0), f = polar(c, r, e);
  if (k <= 0.001) return null;
  return <path d={`M${s.x},${s.y} A${r},${r} 0 ${Math.abs(e - a0) > 180 ? 1 : 0} ${e > a0 ? 1 : 0} ${f.x},${f.y}`} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />;
}

function Ln({ a, b, k = 1, color = INK, w = 2, dash }: { a: Pt; b: Pt; k?: number; color?: string; w?: number; dash?: string }) {
  if (k <= 0.001) return null;
  return <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * k} y2={a.y + (b.y - a.y) * k} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />;
}

const Dot = ({ p, color = INK, o }: { p: Pt; color?: string; o?: number }) => <g opacity={o}><Ball x={p.x} y={p.y} r={3.4} color={color} /></g>;

/** Squared paper under every construction. */
const Paper = ({ children }: { children: ReactNode }) => (
  <g>
    <rect width="320" height="220" fill="#fffdf6" />
    <path d={`${Array.from({ length: 19 }, (_, j) => `M${j * 17 + 7},0 V220`).join("")}${Array.from({ length: 13 }, (_, j) => `M0,${j * 17 + 8} H320`).join("")}`} stroke="#d9e6f2" strokeWidth="0.6" />
    {children}
  </g>
);

const LEG = 96;

/** A pair of compasses standing on the paper: needle at c, lead at angle a and distance r, hinge above. */
function Compass({ c, r, a, o = 1 }: { c: Pt; r: number; a: number; o?: number }) {
  const tip = polar(c, r, a);
  const top = { x: (c.x + tip.x) / 2 + 6, y: Math.max(18, (c.y + tip.y) / 2 - 0.78 * Math.sqrt(Math.max(400, LEG * LEG - (r * r) / 4))) };
  const leg = (e: Pt, w0: number, w1: number, f: number) => {
    const n = Math.hypot(e.x - top.x, e.y - top.y), nx = -(e.y - top.y) / n, ny = (e.x - top.x) / n, m = mix(top, e, f);
    return `M${top.x + nx * w0},${top.y + ny * w0} L${m.x + nx * w1},${m.y + ny * w1} L${m.x - nx * w1},${m.y - ny * w1} L${top.x - nx * w0},${top.y - ny * w0} Z`;
  };
  const foot = { x: top.x + 34, y: (c.y + tip.y) / 2 + 12 };
  return (
    <g opacity={o} strokeLinejoin="round">
      <path d={`M${c.x},${c.y} L${foot.x},${foot.y} L${tip.x},${tip.y}`} fill="none" stroke="#0f172a" strokeOpacity="0.09" strokeWidth="6" />
      <Ln a={mix(top, c, 0.8)} b={c} color="#475569" w={1.6} />
      <path d={leg(tip, 3.4, 2.2, 0.86)} fill="#aab7c6" stroke="#475569" strokeWidth="0.8" />
      <path d={leg(c, 3.4, 2, 0.86)} fill="url(#mat-metal)" stroke="#475569" strokeWidth="0.8" />
      {/* the lead in its holder */}
      <Ln a={mix(top, tip, 0.8)} b={mix(top, tip, 0.94)} color="#f59e0b" w={5.4} /><Ln a={mix(top, tip, 0.94)} b={tip} color="#334155" w={2} />
      <rect x={top.x - 2.4} y={top.y - 17} width="4.8" height="13" rx="1.6" fill="#94a3b8" stroke="#475569" strokeWidth="0.8" />
      <Ball x={top.x} y={top.y} r={6.4} color="#64748b" /><circle cx={top.x} cy={top.y} r="1.8" fill="#e2e8f0" />
    </g>
  );
}

/** A see-through ruler lying along a → b, on the side below the line (or above it with side = -1). */
function Ruler({ a, b, side = 1, o = 1 }: { a: Pt; b: Pt; side?: number; o?: number }) {
  const n = Math.hypot(b.x - a.x, b.y - a.y) + 32;
  return (
    <g opacity={o} transform={`translate(${a.x},${a.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI}) translate(-16,0) scale(1,${side})`}>
      <rect x="2" y="3" width={n} height="25" rx="2" fill="#0f172a" opacity="0.1" />
      <rect y="1.2" width={n} height="24" rx="2" fill="#fcd873" fillOpacity="0.72" stroke="#b98a24" strokeWidth="0.9" /><rect y="1.2" width={n} height="7" fill="#fff" opacity="0.35" />
      <path d={Array.from({ length: Math.floor((n - 8) / 4) }, (_, j) => `M${6 + j * 4},1.4 v${j % 5 ? 4 : 8}`).join("")} stroke="#7a5a12" strokeWidth="0.7" />
    </g>
  );
}

const Pencil = ({ p, o = 1 }: { p: Pt; o?: number }) => (
  <g opacity={o} transform={`translate(${p.x},${p.y}) rotate(38)`}>
    <path d="M0,0 L-3.6,-12 H3.6 Z" fill="#eccb96" /><path d="M0,0 L-1.2,-4 H1.2 Z" fill="#1e293b" />
    <rect x="-3.6" y="-50" width="7.2" height="38" fill="#3b82f6" /><rect x="-3.6" y="-50" width="7.2" height="38" fill="url(#lit-rod)" />
    <rect x="-3.6" y="-54" width="7.2" height="4.6" fill="#cbd5e1" /><rect x="-3.6" y="-60" width="7.2" height="6.4" rx="2" fill="#f28ba0" />
  </g>
);

/** The share of the time slot from a to b that has passed. */
const slot = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
const shown = (s: number) => seg(s, 0, 0.12) * (1 - seg(s, 0.86, 1));

/** Ruling a line: the ruler is laid down, the pencil runs along it, both are taken away. s = 0→1. */
function Rule({ a, b, s = 1, color = INK, w = 2.2, side, dash }: { a: Pt; b: Pt; s?: number; color?: string; w?: number; side?: number; dash?: string }) {
  const k = seg(s, 0.16, 0.84), busy = s > 0 && s < 1;
  return (
    <g>
      {busy ? <Ruler a={a} b={b} side={side} o={shown(s)} /> : null}
      <Ln a={a} b={b} k={k} color={color} w={w} dash={dash} />
      {busy ? <Pencil p={mix(a, b, k)} o={shown(s)} /> : null}
    </g>
  );
}

/** Swinging an arc with the compasses. s = 0→1. */
function Swing({ c, r, a0, a1, s = 1, color }: { c: Pt; r: number; a0: number; a1: number; s?: number; color?: string }) {
  const k = seg(s, 0.16, 0.84);
  return (
    <g>
      <Arc c={c} r={r} a0={a0} a1={a1} k={k} color={color} />
      {s > 0 && s < 1 ? <Compass c={c} r={r} a={lerp(a0, a1, k)} o={shown(s)} /> : null}
    </g>
  );
}

/** Setting the compasses to the distance between two points. s = 0→1. */
const Measure = ({ a, b, s }: { a: Pt; b: Pt; s: number }) => {
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  return s > 0 && s < 1 ? <Compass c={a} r={lerp(d * 0.35, d, seg(s, 0.15, 0.65))} a={ang(a, b)} o={shown(s)} /> : null;
};

const Square = ({ p, a = 0, o = 1, color = NEW }: { p: Pt; a?: number; o?: number; color?: string }) => <path transform={`translate(${p.x},${p.y}) rotate(${a})`} d="M0,-10 H10 V0" fill="none" stroke={color} strokeWidth="1.6" opacity={o} />;

const ang = (c: Pt, p: Pt) => (Math.atan2(p.y - c.y, p.x - c.x) * 180) / Math.PI;
const circleMeet = (c1: Pt, c2: Pt, r1: number, r2: number) => {
  const d = Math.hypot(c2.x - c1.x, c2.y - c1.y), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const m = { x: c1.x + (a * (c2.x - c1.x)) / d, y: c1.y + (a * (c2.y - c1.y)) / d };
  return [{ x: m.x + (h * (c2.y - c1.y)) / d, y: m.y - (h * (c2.x - c1.x)) / d }, { x: m.x - (h * (c2.y - c1.y)) / d, y: m.y + (h * (c2.x - c1.x)) / d }];
};

/* ---------------- midpoint / perpendicular bisector ---------------- */

const midpoint: Mech = {
  title: t("Construct the midpoint of a segment", "Կառուցի՛ր հատվածի միջնակետը", "Построй середину отрезка"),
  caps: [
    t("We have a segment AB. Open the compass wider than half of AB.", "Ունենք AB հատված։ Կարկինը բացի՛ր AB-ի կեսից ավելի։", "Дан отрезок AB. Раствори циркуль больше половины AB."),
    t("With the needle at A, draw an arc above and below the segment.", "Ասեղը դնելով A-ում՝ տա՛ր աղեղ հատվածից վեր և վար։", "Поставив иглу в A, проведи дугу выше и ниже отрезка."),
    t("Without changing the opening, draw the same arc from B. The arcs cross at P and Q.", "Չփոխելով բացվածքը՝ նույն աղեղը տա՛ր B-ից։ Աղեղները հատվում են P և Q կետերում։", "Не меняя раствора, проведи такую же дугу из B. Дуги пересекутся в точках P и Q."),
    t("The line PQ is the perpendicular bisector: it meets AB at its midpoint M at a right angle.", "PQ ուղիղը միջնուղղահայացն է․ այն AB-ն հատում է նրա M միջնակետում՝ ուղիղ անկյան տակ։", "Прямая PQ — серединный перпендикуляр: она пересекает AB в его середине M под прямым углом."),
  ],
  draw: (i, p) => {
    const A = { x: 80, y: 116 }, B = { x: 240, y: 116 }, r = 106, M = { x: 160, y: 116 };
    const [P, Q] = circleMeet(A, B, r, r);
    const s = slot(p, 0, 0.85), met = i > 2 ? 1 : i === 2 ? seg(s, 0.7, 0.9) : 0;
    return (
      <Paper>
        <Ln a={A} b={B} w={2.6} />
        <Dot p={A} /><Dot p={B} />
        <Tag x={A.x - 11} y={A.y + 4}>A</Tag><Tag x={B.x + 11} y={B.y + 4}>B</Tag>
        {i >= 1 ? <Swing c={A} r={r} a0={-56} a1={56} s={i === 1 ? s : 1} /> : null}
        {i >= 2 ? <Swing c={B} r={r} a0={236} a1={124} s={i === 2 ? s : 1} /> : null}
        {i === 0 ? <Compass c={A} r={lerp(46, r, seg(p, 0.1, 0.65))} a={0} /> : null}
        {met > 0 ? <g opacity={met}><Dot p={P} color={NEW} /><Dot p={Q} color={NEW} /><Tag x={P.x + 13} y={P.y + 3} color={NEW}>P</Tag><Tag x={Q.x + 13} y={Q.y + 5} color={NEW}>Q</Tag></g> : null}
        {i === 3 ? (
          <g>
            <Rule a={{ x: 160, y: 24 }} b={{ x: 160, y: 208 }} color={NEW} s={s} />
            <g opacity={seg(s, 0.6, 0.8)}><Dot p={M} color={NEW} /><Tag x={M.x + 11} y={M.y + 16} color={NEW}>M</Tag><Square p={M} /><path d="M118,111 v10 M122,111 v10 M198,111 v10 M202,111 v10" stroke={NEW} strokeWidth="1.6" /></g>
          </g>
        ) : null}
      </Paper>
    );
  },
};

/* ---------------- angle bisector ---------------- */

const bisectAngle: Mech = {
  title: t("Construct the bisector of an angle", "Կառուցի՛ր անկյան կիսորդը", "Построй биссектрису угла"),
  caps: [
    t("We have an angle with vertex O. Draw an arc centred at O that crosses both sides, at A and B.", "Ունենք O գագաթով անկյուն։ O կենտրոնով տա՛ր աղեղ, որը հատում է երկու կողմերը A և B կետերում։", "Дан угол с вершиной O. Проведи дугу с центром в O, пересекающую обе стороны в точках A и B."),
    t("From A draw an arc inside the angle.", "A-ից տա՛ր աղեղ անկյան ներսում։", "Из A проведи дугу внутри угла."),
    t("From B draw an arc of the same radius. It crosses the first one at C.", "B-ից տա՛ր նույն շառավղով աղեղ։ Այն հատում է առաջինը C կետում։", "Из B проведи дугу того же радиуса. Она пересечёт первую в точке C."),
    t("The ray OC is the bisector: triangles OAC and OBC are equal (three equal sides), so ∠AOC = ∠BOC.", "OC ճառագայթը կիսորդն է․ OAC և OBC եռանկյունները հավասար են (երեք հավասար կողմեր), ուստի ∠AOC = ∠BOC։", "Луч OC — биссектриса: треугольники OAC и OBC равны (по трём сторонам), значит ∠AOC = ∠BOC."),
  ],
  draw: (i, p) => {
    const O = { x: 50, y: 176 }, E1 = { x: 290, y: 176 }, E2 = { x: 236, y: 30 };
    const r = 92, a2 = ang(O, E2), A = { x: O.x + r, y: O.y }, B = polar(O, r, a2), r2 = 84;
    const C = circleMeet(A, B, r2, r2).reduce((u, v) => (Math.hypot(u.x - O.x, u.y - O.y) > Math.hypot(v.x - O.x, v.y - O.y) ? u : v));
    const s = slot(p, 0, 0.85), ac = ang(A, C), bc = ang(B, C), met = i ? 1 : seg(s, 0.7, 0.9);
    return (
      <Paper>
        <Ln a={O} b={E1} w={2.6} /><Ln a={O} b={E2} w={2.6} />
        <Dot p={O} /><Tag x={O.x - 10} y={O.y + 12}>O</Tag>
        <Swing c={O} r={r} a0={9} a1={a2 - 9} s={i === 0 ? s : 1} />
        <g opacity={met}><Dot p={A} color={ARC} /><Dot p={B} color={ARC} /><Tag x={A.x + 6} y={A.y + 16} color={ARC}>A</Tag><Tag x={B.x - 12} y={B.y - 4} color={ARC}>B</Tag></g>
        {i >= 1 ? <Swing c={A} r={r2} a0={ac + 24} a1={ac - 24} s={i === 1 ? s : 1} /> : null}
        {i >= 2 ? <Swing c={B} r={r2} a0={bc - 24} a1={bc + 24} s={i === 2 ? s : 1} /> : null}
        {i === 3 ? <g opacity={seg(p, 0.75, 0.9)}><Ln a={A} b={C} color={SOFT} dash="4 3" w={1.6} /><Ln a={B} b={C} color={SOFT} dash="4 3" w={1.6} /><Arc c={O} r={34} a0={0} a1={a2 / 2} color={NEW} /><Arc c={O} r={39} a0={a2 / 2} a1={a2} color={NEW} /></g> : null}
        {i === 3 ? <Rule a={O} b={mix(O, C, 1.45)} color={NEW} s={s} /> : null}
        {i >= 2 ? <g opacity={i === 2 ? seg(s, 0.6, 0.8) : 1}><Dot p={C} color={NEW} /><Tag x={C.x + 5} y={C.y + 17} color={NEW}>C</Tag></g> : null}
      </Paper>
    );
  },
};

/* ---------------- perpendicular from a point ---------------- */

const perpendicular: Mech = {
  title: t("Drop a perpendicular from a point to a line", "Կետից տա՛ր ուղղահայաց ուղղին", "Опусти перпендикуляр из точки на прямую"),
  caps: [
    t("We have a line a and a point M not on it.", "Ունենք a ուղիղ և նրա վրա չգտնվող M կետ։", "Даны прямая a и точка M вне её."),
    t("Draw an arc centred at M that cuts the line at two points A and B.", "M կենտրոնով տա՛ր աղեղ, որը ուղիղը հատում է երկու կետում՝ A և B։", "Проведи дугу с центром M, пересекающую прямую в двух точках A и B."),
    t("From A and B draw equal arcs below the line; they meet at N.", "A-ից և B-ից տա՛ր հավասար աղեղներ ուղղից ներքև․ դրանք հատվում են N կետում։", "Из A и B проведи равные дуги под прямой; они пересекутся в точке N."),
    t("The line MN is perpendicular to a. Its piece MH is the distance from M to the line.", "MN ուղիղն ուղղահայաց է a-ին։ Նրա MH հատվածը M-ի հեռավորությունն է ուղղից։", "Прямая MN перпендикулярна a. Её отрезок MH — расстояние от M до прямой."),
  ],
  draw: (i, p) => {
    const M = { x: 160, y: 40 }, H = { x: 160, y: 120 }, r = 100, dx = Math.sqrt(r * r - 80 * 80);
    const A = { x: 160 - dx, y: 120 }, B = { x: 160 + dx, y: 120 }, N = { x: 160, y: 120 + Math.sqrt(90 * 90 - dx * dx) };
    const s = slot(p, 0, 0.85), an = ang(A, N), bn = ang(B, N);
    return (
      <Paper>
        <Ln a={{ x: 16, y: 120 }} b={{ x: 304, y: 120 }} w={2.6} />
        <Tag x={298} y={112}>a</Tag>
        <Dot p={M} /><Tag x={M.x + 13} y={M.y + 1}>M</Tag>
        {i >= 1 ? <Swing c={M} r={r} a0={134} a1={46} s={i === 1 ? s : 1} /> : null}
        {i >= 1 ? <g opacity={i === 1 ? seg(s, 0.7, 0.9) : 1}><Dot p={A} color={ARC} /><Dot p={B} color={ARC} /><Tag x={A.x - 8} y={A.y - 8} color={ARC}>A</Tag><Tag x={B.x + 8} y={B.y - 8} color={ARC}>B</Tag></g> : null}
        {i >= 2 ? <g><Swing c={A} r={90} a0={an - 20} a1={an + 20} s={i === 2 ? slot(s, 0, 0.48) : 1} /><Swing c={B} r={90} a0={bn + 20} a1={bn - 20} s={i === 2 ? slot(s, 0.52, 1) : 1} /></g> : null}
        {i === 3 ? <g><Rule a={{ x: 160, y: 26 }} b={{ x: 160, y: 206 }} color={NEW} s={s} /><g opacity={seg(s, 0.6, 0.85)}><Ln a={M} b={H} color={NEW} w={3.4} /><Square p={H} /><Dot p={H} color={NEW} /><Tag x={148} y={135} color={NEW}>H</Tag></g></g> : null}
        {i >= 2 ? <g opacity={i === 2 ? seg(s, 0.85, 1) : 1}><Dot p={N} color={NEW} /><Tag x={N.x + 14} y={N.y + 14} color={NEW}>N</Tag></g> : null}
      </Paper>
    );
  },
};

/* ---------------- copy an angle ---------------- */

const copyAngle: Mech = {
  title: t("Copy an angle", "Կառուցի՛ր տրվածին հավասար անկյուն", "Отложи угол, равный данному"),
  caps: [
    t("Given the angle A on the left and a ray O on the right.", "Տրված է A անկյունը ձախում և O ճառագայթը աջում։", "Дан угол A слева и луч с началом O справа."),
    t("Draw arcs with the same radius from A and from O. The first one cuts the sides of the angle at B and C.", "Նույն շառավղով աղեղներ տա՛ր A-ից և O-ից։ Առաջինը անկյան կողմերը հատում է B և C կետերում։", "Проведи дуги одного радиуса из A и из O. Первая пересечёт стороны угла в точках B и C."),
    t("Measure BC with the compass and mark it from D on the second arc: you get E.", "Կարկինով չափի՛ր BC-ն և այն տեղադրի՛ր D-ից երկրորդ աղեղի վրա․ ստացվում է E։", "Измерь циркулем BC и отложи от D на второй дуге: получится E."),
    t("Draw the ray OE. ∠DOE = ∠BAC, because triangles ABC and ODE are equal by three sides.", "Տա՛ր OE ճառագայթը։ ∠DOE = ∠BAC, քանի որ ABC և ODE եռանկյունները հավասար են երեք կողմերով։", "Проведи луч OE. ∠DOE = ∠BAC, так как треугольники ABC и ODE равны по трём сторонам."),
  ],
  draw: (i, p) => {
    const A = { x: 26, y: 170 }, O = { x: 178, y: 170 }, r = 74, th = -40;
    const B = { x: A.x + r, y: A.y }, C = polar(A, r, th), D = { x: O.x + r, y: O.y }, E = polar(O, r, th);
    const bc = Math.hypot(B.x - C.x, B.y - C.y), de = ang(D, E), s = slot(p, 0, 0.88);
    return (
      <Paper>
        <Ln a={A} b={{ x: 150, y: 170 }} w={2.6} /><Ln a={A} b={polar(A, 126, th)} w={2.6} />
        <Ln a={O} b={{ x: 308, y: 170 }} w={2.6} />
        <Dot p={A} /><Dot p={O} /><Tag x={A.x - 6} y={A.y + 16}>A</Tag><Tag x={O.x - 6} y={O.y + 16}>O</Tag>
        {i >= 1 ? <g><Swing c={A} r={r} a0={10} a1={th - 12} s={i === 1 ? slot(s, 0, 0.48) : 1} /><Swing c={O} r={r} a0={10} a1={th - 12} s={i === 1 ? slot(s, 0.52, 1) : 1} /></g> : null}
        {i >= 1 ? <g opacity={i === 1 ? seg(s, 0.36, 0.46) : 1}><Dot p={B} color={ARC} /><Dot p={C} color={ARC} /><Tag x={B.x + 6} y={B.y + 16} color={ARC}>B</Tag><Tag x={C.x - 2} y={C.y - 9} color={ARC}>C</Tag></g> : null}
        {i >= 1 ? <g opacity={i === 1 ? seg(s, 0.88, 1) : 1}><Dot p={D} color={ARC} /><Tag x={D.x + 6} y={D.y + 16} color={ARC}>D</Tag></g> : null}
        {i >= 2 ? <g><g opacity={i === 2 ? seg(s, 0.2, 0.35) : 1}><Ln a={B} b={C} color={SOFT} dash="4 3" /></g><Swing c={D} r={bc} a0={de + 24} a1={de - 24} s={i === 2 ? slot(s, 0.5, 1) : 1} color={NEW} /></g> : null}
        {i === 2 ? <Measure a={B} b={C} s={slot(s, 0, 0.48)} /> : null}
        {i === 3 ? <g><g opacity={seg(p, 0.8, 0.92)}><Ln a={D} b={E} color={SOFT} dash="4 3" /><Arc c={A} r={26} a0={0} a1={th} color={NEW} /><Arc c={O} r={26} a0={0} a1={th} color={NEW} /></g><Rule a={O} b={polar(O, 134, th)} color={NEW} w={2.6} s={s} side={-1} /></g> : null}
        {i >= 2 ? <g opacity={i === 2 ? seg(s, 0.82, 0.95) : 1}><Dot p={E} color={NEW} /><Tag x={E.x + 12} y={E.y + 10} color={NEW}>E</Tag></g> : null}
      </Paper>
    );
  },
};

/* ---------------- triangle from three sides ---------------- */

const sss: Mech = {
  title: t("Construct a triangle from three sides", "Կառուցի՛ր եռանկյուն երեք կողմերով", "Построй треугольник по трём сторонам"),
  caps: [
    t("Given three segments a, b and c. Draw a line and mark AB = c on it.", "Տրված են a, b և c հատվածները։ Տա՛ր ուղիղ և դրա վրա նշի՛ր AB = c։", "Даны отрезки a, b и c. Проведи прямую и отложи на ней AB = c."),
    t("Draw an arc of radius b centred at A.", "Տա՛ր b շառավղով աղեղ A կենտրոնով։", "Проведи дугу радиусом b с центром A."),
    t("Draw an arc of radius a centred at B. The arcs cross at C.", "Տա՛ր a շառավղով աղեղ B կենտրոնով։ Աղեղները հատվում են C կետում։", "Проведи дугу радиусом a с центром B. Дуги пересекутся в точке C."),
    t("Join C to A and B: triangle ABC has the given sides. It works only if each side is shorter than the sum of the other two.", "Միացրո՛ւ C-ն A-ին և B-ին․ ABC եռանկյունն ունի տրված կողմերը։ Դա հնարավոր է միայն եթե յուրաքանչյուր կողմ փոքր է մյուս երկուսի գումարից։", "Соедини C с A и B: у треугольника ABC заданные стороны. Это возможно, только если каждая сторона меньше суммы двух других."),
  ],
  draw: (i, p, lang) => {
    const a = 110, b = 90, c = 160;
    const A = { x: 70, y: 186 }, B = { x: 230, y: 186 };
    const [C] = circleMeet(A, B, b, a), ac = ang(A, C), bc = ang(B, C), s = slot(p, 0, 0.88);
    return (
      <Paper>
        <g transform="translate(14 16)">
          {([[a, "#0891b2", "a"], [b, "#16a34a", "b"], [c, "#d97706", "c"]] as const).map(([l, col, n], j) => <g key={n}><Ln a={{ x: 0, y: j * 14 }} b={{ x: l * 0.6, y: j * 14 }} color={col} w={3} /><path d={`M0,${j * 14 - 4} v8 M${l * 0.6},${j * 14 - 4} v8`} stroke={col} strokeWidth="1.6" /><Tag x={l * 0.6 + 11} y={j * 14 + 4}>{n}</Tag></g>)}
          <text x="0" y="47" className="sim-small">{L(t("(drawn smaller)", "(փոքրացված)", "(в уменьшенном виде)"), lang)}</text>
        </g>
        <Ln a={{ x: 26, y: 186 }} b={{ x: 304, y: 186 }} color={SOFT} w={1.2} />
        <Rule a={A} b={B} color="#d97706" w={3} s={i === 0 ? s : 1} />
        <Dot p={A} /><g opacity={i ? 1 : seg(s, 0.7, 0.85)}><Dot p={B} /><Tag x={B.x + 4} y={B.y + 16}>B</Tag></g><Tag x={A.x - 4} y={A.y + 16}>A</Tag>
        {i >= 1 ? <Swing c={A} r={b} a0={ac - 34} a1={ac + 34} s={i === 1 ? s : 1} color="#16a34a" /> : null}
        {i >= 2 ? <Swing c={B} r={a} a0={bc - 30} a1={bc + 30} s={i === 2 ? s : 1} color="#0891b2" /> : null}
        {i === 3 ? <g><path d={`M${A.x},${A.y} L${B.x},${B.y} L${C.x},${C.y} Z`} fill="#fde68a" opacity={0.45 * seg(p, 0.85, 0.97)} /><Rule a={A} b={C} color="#16a34a" w={3} s={slot(s, 0, 0.48)} side={-1} /><Rule a={C} b={B} color="#0891b2" w={3} s={slot(s, 0.52, 1)} side={-1} /></g> : null}
        {i >= 2 ? <g opacity={i === 2 ? seg(s, 0.65, 0.85) : 1}><Dot p={C} color={NEW} /><Tag x={C.x + 1} y={C.y - 12} color={NEW}>C</Tag></g> : null}
      </Paper>
    );
  },
};

/* ---------------- parallel through a point ---------------- */

const parallelLine: Mech = {
  title: t("Draw a parallel line through a point", "Կետով տա՛ր զուգահեռ ուղիղ", "Проведи параллельную прямую через точку"),
  caps: [
    t("Given a line a and a point M outside it.", "Տրված են a ուղիղը և դրանից դուրս M կետը։", "Даны прямая a и точка M вне её."),
    t("Draw any line through M that crosses a at O. It makes an angle α with a.", "M-ով տա՛ր ցանկացած ուղիղ, որը a-ն հատում է O կետում։ Այն a-ի հետ կազմում է α անկյուն։", "Проведи через M любую прямую, пересекающую a в точке O. Она образует с a угол α."),
    t("At M copy the angle α so that it lies in the corresponding position.", "M-ում կառուցի՛ր α-ին հավասար անկյուն համապատասխան դիրքում։", "В точке M отложи угол, равный α, в соответственном положении."),
    t("The new side through M is parallel to a: equal corresponding angles mean parallel lines.", "M-ով անցնող նոր կողմը զուգահեռ է a-ին․ հավասար համապատասխան անկյունները նշանակում են զուգահեռ ուղիղներ։", "Новая сторона через M параллельна a: равные соответственные углы означают параллельность."),
  ],
  draw: (i, p) => {
    const O = { x: 110, y: 172 }, M = { x: 170, y: 76 }, r = 46, th = ang(O, M);
    const X1 = { x: O.x + r, y: O.y }, Y1 = polar(O, r, th), X2 = { x: M.x + r, y: M.y }, Y2 = polar(M, r, th);
    const d = Math.hypot(X1.x - Y1.x, X1.y - Y1.y), mark = ang(Y2, X2), s = slot(p, 0, 0.88), q = (a: number, b: number) => (i === 2 ? slot(p, a, b) : 1);
    return (
      <Paper>
        <Ln a={{ x: 16, y: 172 }} b={{ x: 304, y: 172 }} w={2.6} /><Tag x={298} y={164}>a</Tag>
        <Dot p={M} /><Tag x={M.x - 15} y={M.y - 2}>M</Tag>
        {i >= 1 ? <g><Rule a={mix(O, M, -0.28)} b={mix(O, M, 1.6)} color="#64748b" s={i === 1 ? s : 1} /><g opacity={i === 1 ? seg(s, 0.4, 0.6) : 1}><Dot p={O} /><Tag x={O.x - 13} y={O.y + 16}>O</Tag><Arc c={O} r={20} a0={th} a1={0} /><Tag x={O.x + 29} y={O.y - 8} color={ARC}>α</Tag></g></g> : null}
        {i >= 2 ? (
          <g>
            <Swing c={O} r={r} a0={th - 9} a1={9} s={q(0, 0.23)} /><Swing c={M} r={r} a0={th - 9} a1={9} s={q(0.23, 0.46)} />
            {i === 2 ? <Measure a={Y1} b={X1} s={q(0.46, 0.68)} /> : null}
            <Swing c={Y2} r={d} a0={mark - 20} a1={mark + 20} s={q(0.68, 0.92)} color={NEW} />
            <g opacity={i === 2 ? seg(p, 0.85, 0.95) : 1}><Dot p={X2} color={NEW} /><Tag x={M.x + 29} y={M.y - 8} color={NEW}>α</Tag></g>
          </g>
        ) : null}
        {i === 3 ? <Rule a={{ x: 16, y: 76 }} b={{ x: 304, y: 76 }} color={NEW} w={2.6} s={s} /> : null}
        {i === 3 ? <Arc c={M} r={20} a0={th} a1={0} color={NEW} /> : null}
      </Paper>
    );
  },
};

/* ---------------- angle sum of a triangle ---------------- */

/** A paper corner cut out of the triangle: the sector at c between two directions. */
const Corner = ({ c, r, a0, a1, color, name, o = 1, at = 0.64, turn }: { c: Pt; r: number; a0: number; a1: number; color: string; name: string; o?: number; at?: number; turn?: { m: Pt; k: number } }) => {
  const s = polar(c, r, a0), e = polar(c, r, a1), m = polar(c, r * at, (a0 + a1) / 2);
  const w = turn ? 180 * turn.k : 0, cos = Math.cos((w * Math.PI) / 180), sin = Math.sin((w * Math.PI) / 180);
  const spot = turn ? { x: turn.m.x + (m.x - turn.m.x) * cos - (m.y - turn.m.y) * sin, y: turn.m.y + (m.x - turn.m.x) * sin + (m.y - turn.m.y) * cos } : m;
  const d = `M${c.x},${c.y} L${s.x},${s.y} A${r},${r} 0 0 ${a1 > a0 ? 1 : 0} ${e.x},${e.y} Z`;
  return (
    <g opacity={o}>
      <g transform={turn ? `rotate(${w} ${turn.m.x} ${turn.m.y})` : undefined}><path d={d} fill={color} fillOpacity="0.55" /><path d={d} fill="url(#lit-face)" stroke={color} strokeWidth="1.6" strokeLinejoin="round" /></g>
      <Tag x={spot.x} y={spot.y + 4} color={color}>{name}</Tag>
    </g>
  );
};

const angleSum: Mech = {
  title: t("Why the angles of a triangle add up to 180°", "Ինչու է եռանկյան անկյունների գումարը 180°", "Почему сумма углов треугольника 180°"),
  caps: [
    t("Take any triangle ABC with angles α, β and γ.", "Վերցրո՛ւ ցանկացած ABC եռանկյուն α, β և γ անկյուններով։", "Возьми любой треугольник ABC с углами α, β и γ."),
    t("Through C draw the line parallel to AB.", "C-ով տա՛ր AB-ին զուգահեռ ուղիղ։", "Через C проведи прямую, параллельную AB."),
    t("Next to C there are angles equal to α and β: they are alternate angles with the parallel lines.", "C-ի մոտ առաջանում են α-ին և β-ին հավասար անկյուններ․ դրանք խաչադիր անկյուններ են զուգահեռ ուղիղների դեպքում։", "У вершины C появляются углы, равные α и β: это накрест лежащие углы при параллельных прямых."),
    t("Together α, γ and β make a straight angle at C, so α + β + γ = 180°.", "α, γ և β միասին C-ում կազմում են փռված անկյուն, ուստի α + β + γ = 180°։", "Вместе α, γ и β образуют у C развёрнутый угол, поэтому α + β + γ = 180°."),
  ],
  draw: (i, p) => {
    const A = { x: 46, y: 186 }, B = { x: 274, y: 186 }, C = { x: 134, y: 64 };
    const aA = ang(A, C), aB = ang(B, C) + 360, s = slot(p, 0, 0.85);
    const first = i === 2 ? seg(p, 0.02, 0.42) : 1, second = i === 2 ? seg(p, 0.42, 0.82) : 1;
    return (
      <Paper>
        <path d={`M${A.x},${A.y} L${B.x},${B.y} L${C.x},${C.y} Z`} fill="#e4e9ff" /><path d={`M${A.x},${A.y} L${B.x},${B.y} L${C.x},${C.y} Z`} fill="url(#lit-face)" opacity="0.5" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <Corner c={A} r={38} a0={aA} a1={0} color="#4f46e5" name="α" /><Corner c={B} r={38} a0={180} a1={aB} color="#e11d48" name="β" at={0.72} /><Corner c={C} r={38} a0={ang(C, A)} a1={ang(C, B)} color="#15803d" name="γ" />
        <Tag x={A.x - 10} y={A.y + 13}>A</Tag><Tag x={B.x + 10} y={B.y + 13}>B</Tag>
        {i >= 1 ? <Rule a={{ x: 16, y: C.y }} b={{ x: 304, y: C.y }} color="#64748b" s={i === 1 ? s : 1} side={-1} /> : null}
        {i >= 2 ? <g><Corner c={A} r={38} a0={aA} a1={0} color="#4f46e5" name="α" turn={{ m: mix(A, C, 0.5), k: first }} /><Corner c={B} r={38} a0={180} a1={aB} color="#e11d48" name="β" at={0.72} turn={{ m: mix(B, C, 0.5), k: second }} /></g> : null}
        <Dot p={C} /><Tag x={C.x} y={C.y - 11}>C</Tag>
        {i === 3 ? <g><Arc c={C} r={46} a0={180} a1={0} k={seg(p, 0.05, 0.6)} color="#b45309" /><g opacity={seg(p, 0.45, 0.65)}><Tag x={232} y={34} color="#4f46e5">α + γ + β = 180°</Tag></g></g> : null}
      </Paper>
    );
  },
};

/* ---------------- theorem of three perpendiculars ---------------- */

const threePerp: Mech = {
  title: t("The theorem of three perpendiculars", "Երեք ուղղահայացների թեորեմը", "Теорема о трёх перпендикулярах"),
  caps: [
    t("A plane α, a line a in it and a point M above the plane.", "α հարթություն, նրանում a ուղիղ և հարթությունից վեր M կետ։", "Плоскость α, прямая a в ней и точка M над плоскостью."),
    t("MO is perpendicular to the plane, and MA is an oblique line. OA is the projection of MA onto the plane.", "MO-ն ուղղահայաց է հարթությանը, MA-ն թեք է։ OA-ն MA-ի պրոյեկցիան է հարթության վրա։", "MO — перпендикуляр к плоскости, MA — наклонная. OA — проекция MA на плоскость."),
    t("If the projection OA is perpendicular to the line a…", "Եթե OA պրոյեկցիան ուղղահայաց է a ուղղին…", "Если проекция OA перпендикулярна прямой a…"),
    t("…then the oblique MA is perpendicular to a as well. And the converse is also true.", "…ապա MA թեքը նույնպես ուղղահայաց է a-ին։ Ճիշտ է նաև հակադարձը։", "…то и наклонная MA перпендикулярна a. Верно и обратное."),
  ],
  draw: (i, p, lang) => {
    // space seen from the side and a little above; it sways so that the depth can be felt
    const w = 0.12 * Math.sin(2 * Math.PI * p), cos = Math.cos(w), sin = Math.sin(w);
    const at = (u: number, v: number, h = 0): Pt => { const a = u * cos - v * sin, b = u * sin + v * cos; return { x: 116 + a * 0.98 + b * 0.5, y: 158 + a * 0.12 - b * 0.42 - h }; };
    const O = at(0, 0), M = at(0, 0, 118), A = at(96, 0), k = i === 1 ? ease(p) : 1;
    const plane = [at(-72, -62), at(158, -62), at(158, 74), at(-72, 74)];
    const poly = (pts: Pt[]) => pts.map((q) => `${q.x},${q.y}`).join(" ");
    // a right angle at A between a (along v) and the oblique, 11 units each way
    const f = 11 / Math.hypot(96, 118), up = [96 - 96 * f, 118 * f];
    return (
      <g>
        <rect width="320" height="220" fill="#f7faff" />
        <polygon points={poly(plane.map((q) => ({ x: q.x + 3, y: q.y + 6 })))} fill="#0f172a" opacity="0.1" />
        <polygon points={poly(plane)} fill="#c7d2fe" /><polygon points={poly(plane)} fill="url(#lit-face)" stroke="#8193d8" strokeWidth="1.2" strokeLinejoin="round" />
        <Tag x={at(-56, -48).x} y={at(-56, -48).y}>α</Tag>
        {i >= 1 ? <g opacity={0.5 * k}><polygon points={poly([O, A, M])} fill="#fde68a" opacity="0.7" /></g> : null}
        <Ln a={at(96, -58)} b={at(96, 70)} w={2.8} /><Tag x={at(96, 70).x + 9} y={at(96, 70).y + 2}>a</Tag>
        {i >= 1 ? (
          <g>
            <Ln a={O} b={A} color="#d97706" k={k} w={2.6} dash="6 4" /><Ln a={M} b={A} color={ARC} k={k} w={2.6} /><Ln a={M} b={O} color="#16a34a" k={k} w={2.8} />
            <g opacity={i === 1 ? seg(p, 0.55, 0.75) : 1}><polyline points={poly([at(0, 0, 10), at(10, 0, 10), at(10, 0)])} fill="none" stroke="#16a34a" strokeWidth="1.6" /><Dot p={O} color="#16a34a" /><Tag x={O.x - 13} y={O.y + 5} color="#16a34a">O</Tag><Dot p={A} /><Tag x={A.x + 13} y={A.y + 9}>A</Tag></g>
          </g>
        ) : null}
        {i >= 2 ? <polygon points={poly([A, at(96, -12), at(84, -12), at(84, 0)])} fill="#f59e0b" fillOpacity="0.5" stroke="#b45309" strokeWidth="1.6" opacity={i === 2 ? seg(p, 0.05, 0.4) : 1} /> : null}
        {i >= 3 ? <polygon points={poly([A, at(96, 13), at(up[0], 13, up[1]), at(up[0], 0, up[1])])} fill={NEW} fillOpacity="0.4" stroke={NEW} strokeWidth="1.8" opacity={seg(p, 0.05, 0.4)} /> : null}
        <Dot p={M} /><Tag x={M.x - 13} y={M.y + 3}>M</Tag>
        {i === 3 ? <Tag x={210} y={24} color={NEW}>OA ⊥ a ⇒ MA ⊥ a</Tag> : null}
        {i === 1 ? <text x="190" y="26" className="sim-small">{L(t("MO ⊥ α", "MO ⊥ α", "MO ⊥ α"), lang)}</text> : null}
      </g>
    );
  },
};

/* ---------------- section of a cube ---------------- */

const cubeSection: Mech = {
  title: t("Constructing a section of a cube", "Խորանարդի հատույթի կառուցում", "Построение сечения куба"),
  caps: [
    t("Points P, Q and R are on three edges of the cube. We look for the section by the plane PQR.", "P, Q և R կետերը գտնվում են խորանարդի երեք կողերի վրա։ Փնտրում ենք PQR հարթությամբ հատույթը։", "Точки P, Q и R лежат на трёх рёбрах куба. Ищем сечение плоскостью PQR."),
    t("P and Q lie in the top face, so join them. P and R lie in the front face: join them too.", "P-ն և Q-ն գտնվում են վերին նիստում, ուստի միացրո՛ւ դրանք։ P-ն և R-ը գտնվում են առջևի նիստում․ միացրո՛ւ նաև դրանք։", "P и Q лежат в верхней грани, соедини их. P и R лежат в передней грани: соедини и их."),
    t("The top and bottom faces are parallel, so the plane cuts them along parallel lines: through R draw a line parallel to PQ. It meets an edge at S.", "Վերին և ստորին նիստերը զուգահեռ են, ուստի հարթությունը դրանք հատում է զուգահեռ ուղիղներով․ R-ով տա՛ր PQ-ին զուգահեռ ուղիղ։ Այն կողը հատում է S կետում։", "Верхняя и нижняя грани параллельны, поэтому плоскость пересекает их по параллельным прямым: через R проведи прямую, параллельную PQ. Она пересечёт ребро в точке S."),
    t("S and Q lie in the right face: join them. The section PQSR is a trapezoid, because PQ ∥ RS.", "S-ը և Q-ն գտնվում են աջ նիստում․ միացրո՛ւ դրանք։ PQSR հատույթը սեղան է, քանի որ PQ ∥ RS։", "S и Q лежат в правой грани: соедини их. Сечение PQSR — трапеция, ведь PQ ∥ RS."),
  ],
  draw: (i, p) => {
    const z0 = 110, o = { x: 82, y: 190 }, dx = 58, dy = -42, s = slot(p, 0, 0.88);
    const v = (x: number, y: number, z: number) => ({ x: o.x + x * z0 + z * dx, y: o.y - y * z0 + z * dy });
    const V = [v(0, 0, 0), v(1, 0, 0), v(1, 1, 0), v(0, 1, 0), v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1)];
    const E: Array<[number, number, boolean]> = [[4, 5, false], [7, 4, false], [0, 4, false], [0, 1, true], [1, 2, true], [2, 3, true], [3, 0, true], [5, 6, true], [6, 7, true], [1, 5, true], [2, 6, true], [3, 7, true]];
    const P = v(0.3, 1, 0), Q = v(1, 1, 0.7), R = v(0.6, 0, 0), S = v(1, 0, 0.4);
    const face = (n: number[], c: string, op: number) => <polygon points={n.map((j) => `${V[j].x},${V[j].y}`).join(" ")} fill={c} opacity={op} />;
    const pts: Array<[Pt, string, number, number]> = [[P, "P", -6, -9], [Q, "Q", 14, 0], [R, "R", -4, 17], [S, "S", 13, 11]];
    return (
      <Paper>
        <ellipse cx="150" cy="190" rx="100" ry="16" fill="url(#lit-shadow)" opacity="0.7" />
        {face([4, 5, 6, 7], "#93b7ee", 0.25)}{face([0, 1, 5, 4], "#7ba3e0", 0.35)}
        {E.slice(0, 3).map(([a, b], n) => <Ln key={n} a={V[a]} b={V[b]} dash="4 3" w={1.3} color={SOFT} />)}
        {i === 3 ? <polygon points={[P, Q, S, R].map((h) => `${h.x},${h.y}`).join(" ")} fill="#f472b6" fillOpacity={0.6 * seg(p, 0.72, 0.92)} /> : null}
        {face([0, 1, 2, 3], "#a9c8f5", 0.3)}{face([1, 5, 6, 2], "#6f97d6", 0.3)}{face([3, 2, 6, 7], "#d9e8fd", 0.45)}
        {E.slice(3).map(([a, b], n) => <Ln key={n} a={V[a]} b={V[b]} w={2.2} />)}
        {i >= 1 ? <g><Rule a={P} b={Q} color={NEW} s={i === 1 ? slot(s, 0, 0.48) : 1} side={-1} /><Rule a={P} b={R} color={NEW} s={i === 1 ? slot(s, 0.52, 1) : 1} /></g> : null}
        {i >= 2 ? <g>{i === 2 ? <g opacity={seg(p, 0.05, 0.3)}><Ln a={P} b={Q} color="#f59e0b" w={3.6} /></g> : null}<Rule a={R} b={S} color={ARC} s={i === 2 ? s : 1} dash="5 4" /></g> : null}
        {i >= 3 ? <Rule a={S} b={Q} color={NEW} s={slot(p, 0, 0.7)} /> : null}
        {pts.map(([q, name, ox, oy], n) => (n < 3 || i >= 2 ? <g key={n} opacity={n === 3 && i === 2 ? seg(s, 0.7, 0.9) : 1}><Dot p={q} color={NEW} /><Tag x={q.x + ox} y={q.y + oy} color={NEW}>{name}</Tag></g> : null))}
      </Paper>
    );
  },
};

export const MECHS: Record<string, Mech> = { midpoint, bisectAngle, perpendicular, copyAngle, sss, parallelLine, angleSum, threePerp, cubeSection };
