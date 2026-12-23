"use client";

import type { ReactNode } from "react";
import type { ArtLang, Tr } from "@/lib/art/spec";
import { L, t } from "../labels";
import { Ball, Block, Glow, Shadow, ease } from "./draw";
import type { Mech } from "./types";
import { hyOrdinal } from "@/lib/utils";

/* Step-by-step technology: folding, modelling, sewing and making, grades 1–7. */

const TAU = Math.PI * 2;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
type Pt = [number, number];
const mix = (a: Pt, b: Pt, k: number): Pt => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const pts = (ps: Pt[]) => ps.map((q) => q.join(",")).join(" ");
const poly = (ps: Pt[]) => `M${pts(ps)}Z`;
const line = (ps: Pt[]) => `M${pts(ps)}`;
const times = <T,>(n: number, f: (j: number) => T) => Array.from({ length: n }, (_, j) => f(j));
const frac = (x: number) => x - Math.floor(x);
/** One action inside a step: starts at phase a, takes d. */
const seg = (p: number, a: number, d: number) => ease((0.75 * (p - a)) / d);
const at = (x: number, y: number, r = 0, s = 1) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;
const cubic = (a: Pt, b: Pt, c: Pt, d: Pt, u: number): Pt => {
  const f = (i: 0 | 1) => (1 - u) ** 3 * a[i] + 3 * (1 - u) ** 2 * u * b[i] + 3 * (1 - u) * u * u * c[i] + u ** 3 * d[i];
  return [f(0), f(1)];
};
const angle = (a: Pt, b: Pt) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

const Tx = ({ x, y, s, lang, size = 10, fill = "#1e1b4b", anchor = "middle", w = 800, o = 1 }: { x: number; y: number; s: Tr; lang: ArtLang; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; w?: number; o?: number }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={w} fill={fill} opacity={o} stroke={fill === "#fff" ? "none" : "#fff"} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke">
    {L(s, lang).split("|").map((row, k) => <tspan key={k} x={x} dy={k ? size * 1.15 : 0}>{row}</tspan>)}
  </text>
);
const Done = ({ lang, o, y = 34 }: { lang: ArtLang; o: number; y?: number }) => <Tx x={160} y={y} s={t("Done!", "Պատրաստ է։", "Готово!")} lang={lang} size={13} fill="#16a34a" o={o} />;

const Arrow = ({ d, c = "#7c3aed", o = 1 }: { d: string; c?: string; o?: number }) => (
  <g opacity={o}>
    <defs>
      <marker id={`tech-arr-${c.slice(1)}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 Z" fill={c} />
      </marker>
    </defs>
    <path d={d} fill="none" stroke={c} strokeWidth="2" strokeDasharray="4 3" markerEnd={`url(#tech-arr-${c.slice(1)})`} />
  </g>
);

/** Any shape in a colour, with light over it. */
const Lit = ({ d, fill, lit = "face", stroke = "none", sw = 1, o }: { d: string; fill: string; lit?: "face" | "rod" | "bar" | "ball"; stroke?: string; sw?: number; o?: number }) => (
  <g opacity={o} strokeLinejoin="round" fillRule="evenodd">
    <path d={d} fill={fill} />
    <path d={d} fill={`url(#lit-${lit})`} stroke={stroke} strokeWidth={sw} />
  </g>
);

/** Paper or cloth lying flat, with a thin shadow under its edge. */
const Sheet = ({ ps, fill, stroke, flat }: { ps: Pt[]; fill: string; stroke: string; flat?: boolean }) => (
  <g>
    {flat ? null : <path d={poly(ps)} transform="translate(2 3)" fill="#0f172a" opacity="0.16" />}
    <Lit d={poly(ps)} fill={fill} stroke={stroke} />
  </g>
);

/** Turns a point of the sheet round the crease a–b by half a turn × k; what rises off the table is drawn higher. */
const foldPt = (q: Pt, a: Pt, b: Pt, k: number, up = 1): Pt => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
  const s = (q[0] - a[0]) * ux + (q[1] - a[1]) * uy, fx = a[0] + ux * s, fy = a[1] + uy * s;
  const dx = q[0] - fx, dy = q[1] - fy, c = Math.cos(Math.PI * k);
  return [fx + dx * c, fy + dy * c - up * 0.42 * Math.hypot(dx, dy) * Math.sin(Math.PI * k)];
};
const Flap = ({ ps, a, b, k, front, back = front, stroke, up = 1 }: { ps: Pt[]; a: Pt; b: Pt; k: number; front: string; back?: string; stroke: string; up?: number }) => {
  const s = Math.sin(Math.PI * k), d = poly(ps.map((q) => foldPt(q, a, b, k, up)));
  return (
    <g strokeLinejoin="round">
      {up > 0 && s > 0.02 ? <path d={poly(ps.map((q) => foldPt(q, a, b, k, 0)))} transform={`translate(${2 + 5 * s} ${3 + 5 * s})`} fill="#0f172a" opacity={0.2 - 0.08 * s} /> : null}
      <Lit d={d} fill={k > 0.5 ? back : front} stroke={stroke} />
      <path d={d} fill="#0f172a" opacity={0.2 * s + (k > 0.5 ? 0.05 : 0)} />
    </g>
  );
};
/** The same turn for a whole drawing round the upright line x (side 1: the part to its right). */
const turn = (x: number, k: number, side = 1) => {
  const c = Math.cos(Math.PI * k), s = -0.3 * side * Math.sin(Math.PI * k);
  return `matrix(${c} ${s} 0 1 ${x * (1 - c)} ${-s * x})`;
};

const THREAD = "#dc2626";
/** Twisted thread; k draws only its first part. */
const Thread = ({ d, c = THREAD, w = 3, k = 1 }: { d: string; c?: string; w?: number; k?: number }) => (k <= 0.001 ? null : (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke="#1e1b4b" strokeOpacity="0.45" strokeWidth={w + 1.3} pathLength={k < 1 ? 1 : undefined} strokeDasharray={k < 1 ? `${k} 1` : undefined} />
    <path d={d} stroke={c} strokeWidth={w} pathLength={k < 1 ? 1 : undefined} strokeDasharray={k < 1 ? `${k} 1` : undefined} />
    {k < 1 ? null : <path d={d} stroke="#fff" strokeOpacity="0.45" strokeWidth={w * 0.35} strokeDasharray={`${w * 0.5} ${w * 0.9}`} />}
  </g>
));

const CLOTH = "#cfe6f7";
/** Woven cloth seen from above. */
const Cloth = ({ x, y, w, h, c = CLOTH, rx = 3 }: { x: number; y: number; w: number; h: number; c?: string; rx?: number }) => (
  <g>
    <defs>
      <pattern id="tech-weave" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M0,1.2 h2.5 M2.5,3.7 h2.5" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.5" />
        <path d="M1.2,2.5 v2.5 M3.7,0 v2.5" stroke="#1e3a5f" strokeOpacity="0.13" strokeWidth="1.5" />
      </pattern>
    </defs>
    <rect x={x + 2} y={y + 3} width={w} height={h} rx={rx} fill="#0f172a" opacity="0.14" />
    <rect x={x} y={y} width={w} height={h} rx={rx} fill={c} />
    <rect x={x} y={y} width={w} height={h} rx={rx} fill="url(#tech-weave)" stroke="#1e3a5f" strokeOpacity="0.25" />
  </g>
);
/** The same cloth cut across: the cut ends of its threads show. */
const ClothCut = ({ x, y, w, h, c = CLOTH }: { x: number; y: number; w: number; h: number; c?: string }) => (
  <g>
    <Block x={x} y={y} w={w} h={h} color={c} lit="bar" stroke="#1e3a5f66" />
    <line x1={x + h / 2} x2={x + w - 2} y1={y + h / 2} y2={y + h / 2} stroke="#1e3a5f" strokeOpacity="0.28" strokeWidth={h * 0.5} strokeLinecap="round" strokeDasharray={`0 ${h * 0.8}`} />
  </g>
);

/** The thin shadow under something wide that stands on the ground. */
const Ground = ({ x, y, r }: { x: number; y: number; r: number }) => <ellipse cx={x} cy={y} rx={r * 1.15} ry={Math.min(9, r * 0.28)} fill="url(#lit-shadow)" />;

/** A wooden table top seen from the front edge. */
const Table = ({ y, h = 12 }: { y: number; h?: number }) => (
  <g>
    <rect x="0" y={y} width="320" height={h} fill="url(#mat-wood)" />
    <path d={`M0,${y + h * 0.4} H120 M150,${y + h * 0.6} H320`} stroke="#6b4423" strokeOpacity="0.4" strokeWidth="0.8" />
    <rect x="0" y={y + h} width="320" height="6" fill="#0f172a" opacity="0.1" />
  </g>
);

const SKIN = "#f3c6a1", SKIN_D = "#b77549";
const Limb = ({ d, w, c = SKIN, line = SKIN_D }: { d: string; w: number; c?: string; line?: string }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={line} strokeWidth={w + 1.6} /><path d={d} stroke={c} strokeWidth={w} /></g>
);
const FINGERS: Array<[string, number]> = [["M-11,-6 L-15,-33", 8.5], ["M-3.5,-8 L-4,-40", 9], ["M4.5,-8 L7,-36", 8.5], ["M11.5,-4 L17,-26", 7.5], ["M-9,12 C-19,6 -24,-2 -27,-12", 9.5]];
const PALM = "M-15.5,-8 C-17,6 -14,18 -10,25 L-10,42 H11 L11,25 C15,16 17,4 15.5,-5 C8,-10 -8,-11 -15.5,-8 Z";
/** An open hand, back up, fingers pointing up; (x, y) is the middle of the palm. */
const Hand = ({ x, y, r = 0, s = 1, flip, c = "#3b82f6" }: { x: number; y: number; r?: number; s?: number; flip?: boolean; c?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} fill="none" strokeLinecap="round">
    {FINGERS.map(([d, w], j) => <path key={j} d={d} stroke={SKIN_D} strokeWidth={w + 1.8} />)}
    <path d={PALM} fill={SKIN} stroke={SKIN_D} strokeWidth="1" />
    {FINGERS.map(([d, w], j) => <path key={j} d={d} stroke={SKIN} strokeWidth={w} />)}
    <path d="M-15,-34 v-1 M-4,-41 v-1 M7.1,-37 v-1 M17.2,-27 v-1" stroke="#fde3d2" strokeWidth="4.6" />
    <path d="M-13,-9 q2,-2 4,0 M-5.5,-11 q2,-2 4,0 M3,-10 q2,-2 4,0" stroke={SKIN_D} strokeWidth="0.8" />
    <Lit d="M-13,38 Q0,42 14,38 L17,72 H-16 Z" fill={c} lit="rod" stroke="#1e293b55" />
  </g>
);
/** Finger and thumb holding something at (x, y); the arm goes off to the right. */
const Pinch = ({ x, y, r = 0, s = 1, c = "#3b82f6" }: { x: number; y: number; r?: number; s?: number; c?: string }) => (
  <g transform={at(x, y, r, s)}>
    <Limb d="M22,20 C14,24 18,30 30,26" w={7.5} />
    <Limb d="M18,12 C9,17 13,24 28,20" w={8} />
    <path d="M26,-17 C42,-18 52,-10 64,-9 L64,13 C52,20 40,30 28,29 C22,18 20,0 26,-17 Z" fill={SKIN} stroke={SKIN_D} strokeWidth="1" />
    <Limb d="M1,-4 C10,-15 20,-17 33,-10" w={8} />
    <Limb d="M1,4 C9,9 20,9 34,4" w={9} />
    <path d="M27,-11 q9,2 9,8 q0,5 -6,4 Z" fill={SKIN} />
    <Lit d="M58,-13 L96,-18 V24 L58,17 Z" fill={c} lit="bar" stroke="#1e293b55" />
  </g>
);
/** A flat hand seen from the side: fingertips at (x, y), the arm to the right. */
const FlatHand = ({ x, y, r = 0, flip = 1, c = "#3b82f6" }: { x: number; y: number; r?: number; flip?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip} 1)`}>
    <path d="M0,1 C0,-5 14,-7 30,-9 C44,-12 56,-13 72,-9 L86,-8 V9 L70,10 C56,13 46,10 32,7 C18,7 0,7 0,1 Z" fill={SKIN} stroke={SKIN_D} strokeWidth="1" />
    <Limb d="M60,3 C48,2 40,8 30,13" w={7.5} />
    <path d="M57,-1 q10,-1 9,6 q-4,4 -8,2 Z" fill={SKIN} />
    <path d="M3,-2.5 q4,-2.4 8,-2.4" stroke="#fde3d2" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    <Lit d="M82,-11 L122,-15 V17 L82,12 Z" fill={c} lit="bar" stroke="#1e293b55" />
  </g>
);

/** Scissors pointing right; the blades cross at (x, y). */
const Scissors = ({ x, y, r = 0, open = 0.5, s = 1 }: { x: number; y: number; r?: number; open?: number; s?: number }) => (
  <g transform={at(x, y, r, s)}>
    {[1, -1].map((d) => (
      <g key={d} transform={`rotate(${d * (3 + 15 * open)})`}>
        <path d={`M-10,${-d * 2} L4,${-d * 3.5} L38,${d * 0.6} L4,${d * 2.6} L-10,${d * 2} Z`} fill="url(#mat-metal)" stroke="#475569" strokeWidth="0.8" strokeLinejoin="round" />
        <ellipse cx="-22" cy={-d * 6} rx="11" ry="7.5" transform={`rotate(${d * 14} -22 ${-d * 6})`} fill="none" stroke="#b91c1c" strokeWidth="5.5" />
        <ellipse cx="-22" cy={-d * 6} rx="11" ry="7.5" transform={`rotate(${d * 14} -22 ${-d * 6})`} fill="none" stroke="#f87171" strokeWidth="2" />
      </g>
    ))}
    <Ball x={0} y={0} r={2.4} color="#94a3b8" />
  </g>
);
/** A pencil whose point is at (x, y); it lies along +x before turning. */
const Pencil = ({ x, y, r = -50, o }: { x: number; y: number; r?: number; o?: number }) => (
  <g transform={at(x, y, r)} opacity={o}>
    <path d="M0,0 L11,-4.5 V4.5 Z" fill="#f0c996" stroke="#a16207" strokeWidth="0.6" />
    <path d="M0,0 L4,-1.7 V1.7 Z" fill="#1f2937" />
    <Block x={11} y={-4.5} w={46} h={9} color="#facc15" lit="bar" stroke="#a16207" />
    <Block x={57} y={-4.5} w={5} h={9} color="#cbd5e1" lit="bar" />
    <Block x={62} y={-4.5} w={7} h={9} rx={2.5} color="#fb7185" lit="bar" />
  </g>
);
/** A needle with its point at (x, y), lying towards the eye along −x. */
const Needle = ({ x, y, r, len = 34, s = 1 }: { x: number; y: number; r: number; len?: number; s?: number }) => (
  <g transform={at(x, y, r, s)}>
    <path d={`M0,0 L-9,-1.7 L${-len + 6},-2.1 Q${-len - 1},-2 ${-len - 1},0 Q${-len - 1},2 ${-len + 6},2.1 L-9,1.7 Z`} fill="url(#mat-metal)" stroke="#475569" strokeWidth="0.7" />
    <ellipse cx={-len + 4} cy="0" rx="3" ry="0.9" fill="#334155" />
  </g>
);

/* ---------------- grade 1: folding a paper cup ---------------- */

/* Worked out on a triangle A(−70,0) B(70,0) C(0,70): the right corner B lands on the left side at P, with its top edge level. */
const C = ([x, y]: Pt): Pt => [160 + x * 1.45, 192 - y * 1.45];
const A = C([-70, 0]), B = C([70, 0]), TOP = C([0, 70]);
const R = C([12, 0]), Q = C([29, 41]), P = C([-29, 41]), R2 = C([-12, 0]), LOW_TOP = C([0, 12]);
const PAPER = "#f98f8f", INNER = "#fde2e0", LINE = "#b4403d";

const cup: Mech = {
  title: t("Folding a paper cup", "Թղթե բաժակի ծալում", "Складываем бумажный стаканчик"),
  hint: t("Fold along with the pictures, using a square sheet.", "Ծալի՛ր նկարների հետ միասին՝ քառակուսի թերթով։", "Складывай вместе с картинками из квадратного листа."),
  caps: [
    t("Take a square sheet and fold it along the diagonal, corner to corner.", "Վերցրու քառակուսի թերթ և ծալի՛ր անկյունագծով՝ անկյունն անկյանը։", "Возьми квадратный лист и сложи его по диагонали, уголок к уголку."),
    t("You get a triangle. Turn it so that the fold is at the bottom and the open corners point up.", "Ստացվում է եռանկյունի։ Շրջի՛ր այնպես, որ ծալքը ներքևում լինի, իսկ բաց անկյունները՝ վերևում։", "Получился треугольник. Поверни его так, чтобы сгиб был внизу, а открытые уголки смотрели вверх."),
    t("Fold the right corner to the left side, so that the top edge of the flap lies straight across.", "Աջ անկյունը ծալի՛ր դեպի ձախ կողմը, այնպես, որ ծալված մասի վերին եզրն ուղիղ, հորիզոնական լինի։", "Загни правый уголок к левой стороне так, чтобы верхний край клапана лёг ровно поперёк."),
    t("Fold the left corner across to the right side in the same way.", "Նույն կերպ ձախ անկյունը ծալի՛ր դեպի աջ կողմը։", "Так же загни левый уголок к правой стороне."),
    t("Two pointed corners are left at the top. Fold one down at the front and the other down at the back.", "Վերևում մնացել է երկու սուր անկյուն։ Մեկը ծալի՛ր առջևից ներքև, մյուսը՝ հետևից։", "Сверху осталось два острых уголка. Один загни вниз спереди, другой — сзади."),
    t("Open the cup out with your fingers. It is ready, and it can even hold water for a little while!", "Մատներով բացի՛ր բաժակը։ Պատրաստ է, և այն նույնիսկ կարող է մի քիչ ժամանակ ջուր պահել։", "Раскрой стаканчик пальцами. Готово, и он даже может недолго держать воду!"),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    if (i === 0) {
      const a: Pt = [88, 40], b: Pt = [232, 184];
      return (
        <g>
          <Sheet ps={[a, b, [88, 184]]} fill={INNER} stroke={LINE} />
          <path d={line([a, b])} stroke={LINE} strokeDasharray="5 4" />
          <Flap ps={[a, [232, 40], b]} a={a} b={b} k={k} front={INNER} back={PAPER} stroke={LINE} />
          <Arrow d="M244,56 C262,150 214,204 116,200" o={1 - k} />
          <Tx x={160} y={24} s={t("fold along the diagonal", "ծալել անկյունագծով", "сгиб по диагонали")} lang={lang} fill="#b91c1c" />
        </g>
      );
    }
    if (i === 1) return (
      <g>
        <Sheet ps={[225, 45, 135].map((a): Pt => { const r = ((a + 135 * seg(p, 0, 0.5)) * Math.PI) / 180; return [160 + 101.7 * Math.cos(r), lerp(112, 192, seg(p, 0.35, 0.4)) + 101.7 * Math.sin(r)]; })} fill={PAPER} stroke={LINE} />
        <Tx x={160} y={209} s={t("the fold", "ծալքը", "сгиб")} lang={lang} fill="#b91c1c" o={seg(p, 0.6, 0.15)} />
        <Tx x={160} y={78} s={t("open corners", "բաց անկյուններ", "открытые уголки")} lang={lang} fill="#b91c1c" o={seg(p, 0.6, 0.15)} />
      </g>
    );
    if (i === 2) return (
      <g>
        <Sheet ps={[A, R, Q, TOP]} fill={PAPER} stroke={LINE} />
        <Flap ps={[R, B, Q]} a={R} b={Q} k={k} front={PAPER} stroke={LINE} />
        <Arrow d="M262,160 C240,76 130,70 112,118" o={1 - k} />
      </g>
    );
    if (i === 3) return (
      <g>
        <Sheet ps={[R2, R, Q, TOP, P]} fill={PAPER} stroke={LINE} />
        <Sheet ps={[R, P, Q]} fill={PAPER} stroke={LINE} flat />
        <Flap ps={[R2, A, P]} a={R2} b={P} k={k} front={PAPER} stroke={LINE} />
        <Arrow d="M58,160 C80,76 190,70 208,118" o={1 - k} />
      </g>
    );
    const front = seg(p, 0, 0.36), back = seg(p, 0.4, 0.36);
    if (i === 4) return (
      <g>
        {back < 0.5 ? <Flap ps={[P, Q, TOP]} a={P} b={Q} k={back} front={PAPER} stroke={LINE} up={-1} /> : null}
        <Sheet ps={[R2, R, Q, P]} fill={PAPER} stroke={LINE} />
        <Sheet ps={[R, P, Q]} fill={PAPER} stroke={LINE} flat />
        <Sheet ps={[R2, Q, P]} fill={PAPER} stroke={LINE} flat />
        <Flap ps={[P, Q, TOP]} a={P} b={Q} k={front} front={PAPER} stroke={LINE} />
        <Tx x={160} y={34} s={t("one corner to the front,|the other to the back", "մի անկյունը՝ առջևից,|մյուսը՝ հետևից", "один уголок вперёд,|другой — назад")} lang={lang} fill="#b91c1c" />
      </g>
    );
    const w = seg(p, 0, 0.35), fill = seg(p, 0.42, 0.34), ry = 0.5 + 10 * w, y = P[1];
    const rim = `M${P} A42,${ry} 0 0 0 ${Q}`;
    return (
      <g>
        <Shadow x={160} y={195} r={36 + 14 * w} />
        <g transform={`translate(160 192) scale(${1 + 0.45 * w}) translate(-160 -192)`}>
          <ellipse cx="160" cy={y} rx="42" ry={ry} fill="#c96a66" stroke={LINE} />
          <ellipse cx="160" cy={y + ry * 0.3} rx={32 + 6 * fill} ry={ry * 0.62} fill="url(#mat-water)" opacity={fill} />
          {p > 0.42 && p < 0.72 ? <path d={`M160,60 V${y + ry * 0.3}`} stroke="#7cc9f2" strokeWidth="4" strokeLinecap="round" opacity="0.8" /> : null}
          <Lit d={`${rim} L${R} Q160,${192 + 5 * w} ${R2} Z`} fill={PAPER} stroke={LINE} />
          <Lit d={`${rim} L${R2} Z`} fill={PAPER} stroke={LINE} />
          <Lit d={`${rim} L${LOW_TOP} Z`} fill={PAPER} stroke={LINE} />
          <path d={`${rim} L${R} Q160,${192 + 5 * w} ${R2} Z`} fill="url(#lit-rod)" opacity={0.7 * w} />
        </g>
        <Done lang={lang} o={seg(p, 0.7, 0.1)} />
      </g>
    );
  },
};

/* ---------------- grade 1: a plasticine hedgehog ---------------- */

const CLAY_B = "#b5742f";
/* a ball of plasticine and the same lump with a snout pulled out of it: top, right, bottom, left with their handles */
const LUMP: Pt[] = [[150, 100], [171, 100], [188, 117], [188, 138], [188, 159], [171, 176], [150, 176], [129, 176], [112, 159], [112, 138], [112, 117], [129, 100], [150, 100]];
const SNOUT: Pt[] = [[148, 100], [186, 100], [206, 136], [238, 145], [226, 164], [190, 176], [150, 176], [118, 176], [104, 168], [104, 144], [104, 114], [124, 100], [148, 100]];
const hog = (k: number) => {
  const q = LUMP.map((a, j) => mix(a, SNOUT[j], k).map((v) => v.toFixed(1)).join(","));
  return `M${q[0]} C${q.slice(1, 4).join(" ")} C${q.slice(4, 7).join(" ")} C${q.slice(7, 10).join(" ")} C${q.slice(10).join(" ")} Z`;
};

const hedgehog: Mech = {
  title: t("Modelling a hedgehog", "Ոզնու ձևավորում", "Лепим ёжика"),
  caps: [
    t("Warm the plasticine in your hands: knead it until it is soft.", "Պլաստիլինը տաքացրու ձեռքերումդ՝ ճմլի՛ր, մինչև փափկի։", "Согрей пластилин в руках: разминай его, пока он не станет мягким."),
    t("Roll it round and round between your palms to make a big ball for the body.", "Ափերիդ միջև շրջանաձև գլորի՛ր՝ մարմնի համար մեծ գունդ ստանալու համար։", "Катай его по кругу между ладонями, чтобы получился большой шар для тела."),
    t("Pull out one side and make it pointed: that is the snout.", "Մի կողմը քաշի՛ր դուրս և սրացրու․ դա դնչիկն է։", "Вытяни одну сторону и заостри её — это мордочка."),
    t("Roll a small black ball for the nose and two tiny ones for the eyes, and press them on.", "Գլորի՛ր փոքրիկ սև գնդիկ քթի համար և երկու ավելի փոքր՝ աչքերի համար, ու սեղմի՛ր տեղերում։", "Скатай маленький чёрный шарик для носа и два крошечных для глаз и прижми их."),
    t("Stick seeds or matches into its back for the spines. Your hedgehog is ready!", "Մեջքին խրի՛ր սերմեր կամ լուցկիներ՝ որպես փշեր։ Ոզնին պատրաստ է։", "Воткни в спинку семечки или спички — это иголки. Ёжик готов!"),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    if (i === 0) {
      const sq = 1 + 0.16 * Math.sin(p * TAU * 2);
      return (
        <g>
          <Shadow x={160} y={148} r={52} />
          <Hand x={92} y={132} r={62} c="#22c55e" />
          <Hand x={228} y={132} r={-62} flip c="#22c55e" />
          <ellipse cx="160" cy="112" rx={38 / sq} ry={27 * sq} fill={CLAY_B} />
          <ellipse cx="160" cy="112" rx={38 / sq} ry={27 * sq} fill="url(#lit-ball)" />
          <path d={`M${160 - 20 / sq},104 q6,8 0,16 M${160 + 20 / sq},104 q-6,8 0,16`} stroke="#7c4a14" strokeOpacity="0.6" strokeWidth="2" fill="none" strokeLinecap="round" />
          <Limb d={`M${118 + 12 / sq},120 q-14,4 -28,14`} w={9.5} />
          <Limb d={`M${202 - 12 / sq},120 q14,4 28,14`} w={9.5} />
          <Tx x={160} y={44} s={t("warm and soft", "տաք և փափուկ", "тёплый и мягкий")} lang={lang} fill="#92400e" size={11} />
        </g>
      );
    }
    if (i === 1) {
      /* the palms slide opposite ways, so the ball turns on the spot */
      const s = 16 * Math.sin(p * TAU * 2), a = s / 38;
      const rx = lerp(43, 38, k), ry = lerp(33.5, 38, k);
      return (
        <g>
          <FlatHand x={92 - s} y={112 + ry + 8} c="#22c55e" />
          <ellipse cx="160" cy="112" rx={rx} ry={ry} fill={CLAY_B} />
          <path d={times(3, (j) => { const b = a + j * 2.1; return `M${160 + 22 * Math.cos(b)},${112 + 22 * Math.sin(b)} A22,22 0 0 1 ${160 + 22 * Math.cos(b + 0.8)},${112 + 22 * Math.sin(b + 0.8)}`; }).join(" ")} stroke="#7c4a14" strokeOpacity="0.5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <ellipse cx="160" cy="112" rx={rx} ry={ry} fill="url(#lit-ball)" />
          <FlatHand x={228 + s} y={112 - ry - 7} flip={-1} c="#22c55e" />
          <Arrow d="M130,34 H190" /><Arrow d="M190,190 H130" />
        </g>
      );
    }
    const stage = i === 2 ? k : 1;
    const eyes = i === 3 ? [0, 1, 2].map((j) => seg(p, j * 0.22, 0.28)) : [1, 1, 1];
    return (
      <g>
        <Table y={176} />
        <ellipse cx="164" cy="178" rx="78" ry="5" fill="#0f172a" opacity="0.2" />
        <Lit d={hog(stage)} fill={CLAY_B} lit="ball" />
        {i >= 3 ? ([[238, 144, 6.5, 280, 40], [206, 128, 4, 250, 30], [217, 127, 3.4, 300, 70]] as const).map(([x, y, r, x0, y0], j) => (eyes[j] > 0 ? (
          <Ball key={j} x={lerp(x0, x, eyes[j])} y={lerp(y0, y, eyes[j])} r={r} color="#1f2937" />
        ) : null)) : null}
        {i === 2 ? <Pinch x={lerp(190, 240, k)} y={lerp(138, 145, k)} r={-14} s={0.8} c="#22c55e" /> : null}
        {i === 4 ? times(27, (j) => {
          const u = seg(p, j * 0.02, 0.22), row = Math.floor(j / 9), f = [1, 0.76, 0.5][row], a = Math.PI * (1.05 - ((j % 9) + row * 0.45) * 0.082);
          const x = 156 + 50 * f * Math.cos(a), y = 141 - 39 * f * Math.sin(a), d = 22 * (1 - u);
          return u > 0 ? (
            <g key={j} opacity={Math.min(1, u * 3)} transform={`translate(${x + d * Math.cos(a)} ${y - d * Math.sin(a)}) rotate(${(-a * 180) / Math.PI}) scale(${[1, 0.9, 0.72][row]} 1)`}>
              <path d="M-5,0 C0,-4.5 9,-4 19,0 C9,4 0,4.5 -5,0 Z" fill="#33302e" />
              <path d="M-2,-0.6 Q7,-2 16,-0.2" stroke="#f5f5f4" strokeWidth="1" fill="none" />
            </g>
          ) : null;
        }) : null}
        {i === 4 ? <Done lang={lang} o={seg(p, 0.72, 0.1)} /> : null}
      </g>
    );
  },
};

/* ---------------- grade 1: folding a T-shirt ---------------- */

const SHIRT = "#38a9e8", SHIRT_D = "#0b5f97";
const LEFT: Pt[] = [[132, 47], [114, 54], [80, 94], [97, 109], [108, 97], [108, 194], [132, 194]];
const RIGHT = LEFT.map(([x, y]): Pt => [320 - x, y]);

const tshirt: Mech = {
  title: t("Folding a T-shirt", "Շապիկի ծալում", "Складываем футболку"),
  caps: [
    t("Lay the T-shirt flat on the table, face down, and smooth out the creases.", "Շապիկը հարթ փռի՛ր սեղանին՝ երեսը դեպի ներքև, և ձեռքով հարթեցրու ծալքերը։", "Разложи футболку на столе лицом вниз и разгладь складки."),
    t("Fold one sleeve and side into the middle.", "Մի թևքն ու կողքը ծալի՛ր դեպի մեջտեղ։", "Загни один рукав и бок к середине."),
    t("Fold the other sleeve and side into the middle too.", "Մյուս թևքն ու կողքը նույնպես ծալի՛ր դեպի մեջտեղ։", "Загни к середине и второй рукав с боком."),
    t("Fold it in half from the bottom up.", "Ծալի՛ր կիսով չափ՝ ներքևից վերև։", "Сложи пополам снизу вверх."),
    t("Turn it over: a neat, flat shirt that fits on a shelf and does not crease.", "Շրջի՛ր․ կոկիկ, հարթ շապիկ, որը տեղավորվում է դարակում և չի ճմրթվում։", "Переверни: аккуратная плоская футболка, которая помещается на полке и не мнётся."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const kl = i === 1 ? k : i > 1 ? 1 : 0, kr = i === 2 ? k : i > 2 ? 1 : 0;
    const seam = { stroke: SHIRT_D, strokeWidth: 1, strokeDasharray: "2.5 2", fill: "none" };
    if (i === 0) return (
      <g>
        <rect x="24" y="24" width="272" height="188" rx="8" fill="#f1e4d3" />
        <Sheet ps={[...LEFT.slice(0, 6), ...RIGHT.slice(0, 6).reverse(), [178, 45], [160, 50], [142, 45]]} fill={SHIRT} stroke={SHIRT_D} />
        <path d="M142,45 Q160,55 178,45" fill="none" stroke={SHIRT_D} strokeWidth="4" strokeOpacity="0.5" />
        <path d="M84,97.500 L98.500,110.500 M236,97.500 L221.500,110.500 M109,190 H211 M108,97 Q113,76 114,54 M212,97 Q207,76 206,54" {...seam} />
        <path d="M118,84 q22,8 38,-4 M170,104 q16,10 34,2 M122,132 q24,-9 42,3 M160,160 q20,8 40,-2 M116,172 q16,6 26,-2" stroke={SHIRT_D} strokeWidth="2.5" strokeOpacity={0.45 * (1 - k)} fill="none" strokeLinecap="round" />
        <path d="M132,50 V194 M188,50 V194" stroke="#fff" strokeDasharray="5 4" opacity={0.8 * k} />
        <Hand x={lerp(112, 206, k)} y={138 + 8 * Math.sin(k * TAU)} r={14} c="#f59e0b" />
        <Tx x={160} y={40} s={t("face down", "երեսը ներքև", "лицом вниз")} lang={lang} fill={SHIRT_D} />
      </g>
    );
    const half: Pt[] = [[132, 120.5], [188, 120.5], [188, 194], [132, 194]];
    if (i < 4) {
      const kb = i === 3 ? k : 0;
      return (
        <g>
          <rect x="24" y="24" width="272" height="188" rx="8" fill="#f1e4d3" />
          <Sheet ps={i === 3 ? [[132, 47], [188, 47], [188, 120.5], [132, 120.5]] : [[132, 47], [142, 45], [160, 50], [178, 45], [188, 47], [188, 194], [132, 194]]} fill={SHIRT} stroke={SHIRT_D} />
          <path d="M142,45 Q160,55 178,45" fill="none" stroke={SHIRT_D} strokeWidth="4" strokeOpacity="0.5" />
          {i < 3 ? <Flap ps={LEFT} a={[132, 0]} b={[132, 200]} k={kl} front={SHIRT} stroke={SHIRT_D} /> : null}
          {i < 3 ? <Flap ps={RIGHT} a={[188, 0]} b={[188, 200]} k={kr} front={SHIRT} stroke={SHIRT_D} /> : null}
          {i === 3 ? (
            <g>
              <path d="M150,49 L184,94 M170,49 L136,94" stroke={SHIRT_D} strokeOpacity="0.6" />
              <Flap ps={half} a={[132, 120.5]} b={[188, 120.5]} k={kb} front={SHIRT} stroke={SHIRT_D} />
              <Arrow d="M214,186 C240,150 240,90 212,66" o={1 - k} />
            </g>
          ) : null}
          {i === 1 ? <Arrow d="M74,76 C90,26 140,20 164,40" o={1 - k} /> : i === 2 ? <Arrow d="M246,76 C230,26 180,20 156,40" o={1 - k} /> : null}
        </g>
      );
    }
    const c = Math.cos(Math.PI * k), s = 1 + 0.45 * k;
    return (
      <g>
        <rect x="24" y="24" width="272" height="188" rx="8" fill="#f1e4d3" />
        <g transform={`translate(160 ${lerp(84, 100, k) - 24 * Math.sin(Math.PI * k)}) scale(${Math.max(0.03, Math.abs(c)) * s} ${s}) translate(-160 -84)`}>
          <rect x="134" y="50" width="56" height="76" fill="#0f172a" opacity="0.18" />
          <Lit d="M132,47 H188 V120.500 Q160,123 132,120.500 Z" fill={SHIRT} stroke={SHIRT_D} />
          {c < 0 ? (
            <g>
              <path d="M144,47 Q160,66 176,47 Q160,55 144,47 Z" fill="#0b5f97" />
              <path d="M143,47 Q160,69 177,47" fill="none" stroke="#7cc9f2" strokeWidth="3" />
              <Lit d={heart(160, 94, 0.8)} fill="#f472b6" lit="ball" />
              <path d="M133,117.500 Q160,120 187,117.500" {...seam} />
            </g>
          ) : <path d="M132,84 H188" stroke={SHIRT_D} strokeOpacity="0.3" />}
        </g>
        <Tx x={160} y={196} s={t("neat and flat!", "կոկիկ և հարթ", "аккуратно и ровно!")} lang={lang} fill="#16a34a" size={12} o={seg(p, 0.65, 0.12)} />
      </g>
    );
  },
};

/* ---------------- grade 1: making a greeting card ---------------- */

const CARD = "#fdf1cf", CARD_L = "#c58a2a", ROSE = "#e11d48";
const heart = (x: number, y: number, s: number) => `M${x},${y + 10 * s} C${x - 22 * s},${y - 4 * s} ${x - 10 * s},${y - 20 * s} ${x},${y - 8 * s} C${x + 10 * s},${y - 20 * s} ${x + 22 * s},${y - 4 * s} ${x},${y + 10 * s} Z`;
const heartPt = (x: number, y: number, s: number, u: number): Pt => {
  const m = ([a, b]: Pt): Pt => [x + a * s, y + b * s];
  return u < 0.5 ? cubic(m([0, 10]), m([-22, -4]), m([-10, -20]), m([0, -8]), u * 2) : cubic(m([0, -8]), m([10, -20]), m([22, -4]), m([0, 10]), u * 2 - 1);
};
/** A cut-out piece; h is how high it is held above the card. */
const Piece = ({ d, fill, h = 0 }: { d: string; fill: string; h?: number }) => (
  <g>
    <path d={d} fill="#0f172a" opacity="0.2" transform={`translate(${1 + 5 * h} ${1.5 + 7 * h})`} />
    <Lit d={d} fill={fill} />
  </g>
);
const LEAF = "M-15,0 C-8,-9 7,-9 15,0 C7,9 -8,9 -15,0 Z";
const Leaf = ({ x, y, r, h }: { x: number; y: number; r: number; h?: number }) => (
  <g transform={at(x, y, r)}><Piece d={LEAF} fill="#22a04b" h={h} /><path d="M-13,0 H12" stroke="#14532d" strokeOpacity="0.6" /></g>
);
const Button = ({ x, y, r, c, holes = 2 }: { x: number; y: number; r: number; c: string; holes?: number }) => (
  <g>
    <ellipse cx={x + r * 0.08} cy={y + r * 0.14} rx={r * 1.02} ry={r * 1.02} fill="#0f172a" opacity="0.25" />
    <Lit d={`M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`} fill={c} stroke="#0f172a55" />
    <circle cx={x} cy={y} r={r * 0.74} fill="#0f172a" fillOpacity="0.1" stroke="#fff" strokeOpacity="0.5" strokeWidth={r * 0.05} />
    {times(holes, (j) => <circle key={j} cx={x + (j % 2 ? 1 : -1) * r * (holes > 2 ? 0.26 : 0.36)} cy={y + (holes > 2 ? (j < 2 ? -1 : 1) * r * 0.26 : 0)} r={r * 0.14} fill="#1f2937" />)}
  </g>
);

const card: Mech = {
  title: t("Making a greeting card", "Բացիկի պատրաստում", "Делаем открытку"),
  caps: [
    t("Fold the card in half and run your fingernail along the fold.", "Ստվարաթուղթը ծալի՛ր կիսով չափ և եղունգով անցիր ծալքի երկայնքով։", "Сложи картон пополам и проведи ногтем по сгибу."),
    t("Draw round a template on coloured paper and cut out the pieces of the picture.", "Գունավոր թղթի վրա շրջագծի՛ր կաղապարը և կտրի՛ր նկարի մասերը։", "Обведи шаблон на цветной бумаге и вырежи детали картинки."),
    t("Lay the pieces out on the front of the card and move them until you like the picture.", "Մասերը դասավորի՛ր բացիկի դիմերեսին և տեղաշարժի՛ր, մինչև նկարը դուր գա։", "Разложи детали на лицевой стороне открытки и двигай, пока картинка не понравится."),
    t("Glue them down one at a time, with a thin layer of glue.", "Սոսնձի՛ր դրանք մեկ առ մեկ՝ սոսնձի բարակ շերտով։", "Приклей их по одной тонким слоем клея."),
    t("Add decorations: buttons, a ribbon, shiny paper.", "Ավելացրու զարդեր՝ կոճակներ, ժապավեն, փայլուն թուղթ։", "Добавь украшения: пуговицы, ленточку, блестящую бумагу."),
    t("Open the card and write a short, sincere greeting. Do not forget your name!", "Բացի՛ր բացիկը և գրի՛ր կարճ, անկեղծ շնորհավորանք։ Մի՛ մոռացիր անունդ։", "Открой открытку и напиши короткое искреннее поздравление. Не забудь подписаться!"),
  ],
  draw: (i, p, lang) => {
    const front = <Sheet ps={[[110, 34], [210, 34], [210, 190], [110, 190]]} fill={CARD} stroke={CARD_L} />;
    const picture = (
      <g>
        <path d="M160,150 V122" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
        <Leaf x={145} y={143} r={28} /><Leaf x={175} y={143} r={-28} />
        <Piece d={heart(160, 100, 2)} fill={ROSE} />
      </g>
    );
    const extras = (o: (j: number) => number) => (
      <g>
        <g opacity={o(0)}>
          <Block x={110} y={168} w={100} h={8} color="#a855f7" lit="bar" />
          <Lit d="M160,172 C146,156 136,162 138,172 C136,182 146,188 160,172 C174,156 184,162 182,172 C184,182 174,188 160,172 Z" fill="#c084fc" stroke="#6b21a8" sw={0.7} />
          <Ball x={160} y={172} r={4} color="#a855f7" />
        </g>
        {([[126, 52], [194, 52], [160, 58]] as Pt[]).map(([x, y], j) => (o(j + 1) > 0 ? <g key={j} transform={at(x, y, 0, 1.6 - 0.6 * o(j + 1))} opacity={o(j + 1)}><Button x={0} y={0} r={8} holes={4} c={["#facc15", "#38bdf8", "#facc15"][j]} /></g> : null))}
        {([[196, 124], [124, 124], [196, 74], [124, 74]] as Pt[]).map(([x, y], j) => <path key={j} transform={at(x, y, 0, o(4 + (j % 2)))} d="M0,-7 L1.800,-1.800 L7,0 L1.800,1.800 L0,7 L-1.800,1.800 L-7,0 L-1.800,-1.800 Z" fill="#f5b301" stroke="#fff7d6" strokeWidth="0.8" />)}
      </g>
    );
    if (i === 0) {
      const f = seg(p, 0, 0.45), run = seg(p, 0.5, 0.35);
      return (
        <g transform={`translate(${50 * (1 - f)} 0)`}>
          {front}
          <Flap ps={[[110, 34], [10, 34], [10, 190], [110, 190]]} a={[110, 34]} b={[110, 190]} k={f} front={CARD} back="#fbe3a4" stroke={CARD_L} />
          {f < 0.5 ? <path d="M110,34 V190" stroke={CARD_L} strokeDasharray="5 4" /> : null}
          {p > 0.47 ? <Hand x={104} y={lerp(82, 218, run)} r={8} c="#f59e0b" /> : null}
        </g>
      );
    }
    if (i === 1) {
      const u = Math.max(0.0001, seg(p, 0, 0.7)), q = heartPt(95, 116, 2.6, u), q2 = heartPt(95, 116, 2.6, u - 0.02), out = seg(p, 0.72, 0.12);
      return (
        <g>
          <Sheet ps={[[24, 42], [166, 42], [166, 188], [24, 188]]} fill="#ef4468" stroke="#9f1239" />
          <path d={heart(95, 116, 2.6)} fill={out > 0 ? "#fbfcff" : "none"} stroke="#fff" strokeWidth="1.3" strokeDasharray="4 3" />
          <path d={heart(95, 116, 2.6)} fill="none" stroke="#4c0519" strokeWidth="1.8" pathLength={1} strokeDasharray={`${u} 1`} />
          {out > 0 ? <g transform={`translate(${10 * out} ${-8 * out})`}><Piece d={heart(95, 116, 2.6)} fill="#ef4468" h={out} /></g> : null}
          <Scissors x={q[0]} y={q[1]} r={angle(q2, q)} open={0.5 + 0.5 * Math.cos(u * TAU * 7)} s={0.9} />
          <Piece d={heart(246, 82, 2.6)} fill="#d6c3a5" />
          <Tx x={246} y={134} s={t("template", "կաղապար", "шаблон")} lang={lang} fill="#57534e" />
          <Leaf x={222} y={166} r={-24} /><Leaf x={270} y={166} r={24} />
        </g>
      );
    }
    if (i === 2) {
      const go = (j: number) => seg(p, j * 0.16, 0.4), h = (j: number) => Math.sin(Math.PI * go(j));
      return (
        <g>
          {front}
          <path d="M160,150 V122" stroke="#15803d" strokeWidth="3" strokeLinecap="round" opacity={go(2)} />
          <Leaf x={lerp(246, 145, go(1))} y={lerp(170, 143, go(1))} r={28} h={h(1)} />
          <Leaf x={lerp(290, 175, go(2))} y={lerp(170, 143, go(2))} r={-28} h={h(2)} />
          <g transform={`translate(${lerp(104, 0, go(0)) + 9 * Math.sin(go(0) * Math.PI * 3)} ${lerp(-10, 0, go(0))})`}><Piece d={heart(160, 100, 2)} fill={ROSE} h={h(0)} /></g>
        </g>
      );
    }
    if (i === 3) {
      const u = [0, 1, 2].map((j) => seg(p, j * 0.25, 0.25)), off = u.map((v) => 66 * Math.sin(Math.PI * v)), now = p < 0.25 ? 0 : p < 0.5 ? 1 : 2;
      const spots: Pt[] = [[160, 100], [145, 143], [175, 143]], wig = Math.sin(frac(p * 4) * TAU * 2);
      return (
        <g>
          {front}
          <path d="M160,150 V122" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
          {off.map((o, j) => (o > 14 ? <path key={j} d={j ? `M${spots[j][0] - 8},143 q4,-7 8,0 t8,0` : "M144,92 q8,-10 16,2 t16,-2 M150,106 q8,-8 18,0"} stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" /> : null))}
          <Leaf x={145 - off[1]} y={143} r={28} h={off[1] / 66} />
          <Leaf x={175 + off[2]} y={143} r={-28} h={off[2] / 66} />
          <g transform={`translate(${off[0]} 0)`}><Piece d={heart(160, 100, 2)} fill={ROSE} h={off[0] / 66} /></g>
          {off[now] > 10 ? (
            <g transform={at(spots[now][0] + 9 * wig, spots[now][1] + 2, 28)}>
              <Block x={-7} y={-12} w={14} h={12} rx={2} color="#f5f5f4" lit="rod" /><Block x={-9} y={-50} w={18} h={40} rx={2} color="#7c3aed" lit="rod" stroke="#4c1d95" /><Block x={-9} y={-34} w={18} h={12} color="#fde047" lit="rod" />
            </g>
          ) : null}
        </g>
      );
    }
    if (i === 4) return <g>{front}{picture}{extras((j) => seg(p, j * 0.11, 0.2))}</g>;
    const open = seg(p, 0, 0.45), written = seg(p, 0.45, 0.35);
    return (
      <g transform={`translate(${50 * open} 0)`}>
        {front}
        <g opacity={written}>
          <Tx x={160} y={74} s={t("Dear Mum,|happy|holiday!|You are|the best.", "Սիրելի՛ մայրիկ,|շնորհավոր|տոնդ։|Դու|լավագույնն ես։", "Дорогая мама,|с праздником!|Ты самая|лучшая.")} lang={lang} size={11} fill="#7c2d12" w={700} />
          <Tx x={196} y={168} s={t("Ani", "Անի", "Ани")} lang={lang} size={12} fill="#2563eb" anchor="end" />
        </g>
        {written > 0 && written < 1 ? <Pencil x={lerp(126, 196, frac(written * 5))} y={70 + Math.floor(written * 5) * 13} /> : null}
        <g transform={turn(110, open)}>
          {open < 0.5 ? <g>{front}{picture}{extras(() => 1)}</g> : <Lit d="M110,34 H210 V190 H110 Z" fill="#fbe3a4" stroke={CARD_L} />}
          <path d="M110,34 H210 V190 H110 Z" fill="#0f172a" opacity={0.2 * Math.sin(Math.PI * open)} />
        </g>
      </g>
    );
  },
};

/* ---------------- grade 2: how paper is made ---------------- */

const PULP = "#ece7dc";

const papermaking: Mech = {
  title: t("How paper is made", "Ինչպես է պատրաստվում թուղթը", "Как делают бумагу"),
  caps: [
    t("Wood from trees is chopped into small chips.", "Ծառերի փայտը մանրացնում են փոքր տաշեղների։", "Древесину деревьев измельчают в мелкую щепу."),
    t("The chips are mashed with lots of water into a runny porridge of tiny fibres: the pulp.", "Տաշեղները շատ ջրի հետ տրորում են՝ ստանալով մանր թելիկների հեղուկ շիլա՝ թղթազանգված։", "Щепу перемалывают с большим количеством воды в жидкую кашицу из крошечных волокон — бумажную массу."),
    t("A mesh screen is dipped in and lifted out. The water drains through the holes and a thin layer of fibres stays on top.", "Մաղն ընկղմում են և դուրս հանում։ Ջուրը հոսում է անցքերով, իսկ թելիկների բարակ շերտը մնում է վրան։", "Сетку окунают и поднимают. Вода стекает сквозь дырочки, а тонкий слой волокон остаётся сверху."),
    t("The wet layer is pressed between felt sheets to squeeze out more water.", "Թաց շերտը սեղմում են թաղիքե թերթերի միջև՝ ավելի շատ ջուր քամելու համար։", "Мокрый слой прессуют между листами войлока, чтобы выжать ещё воду."),
    t("Then it is dried and rolled up: paper! Used paper can be mashed into pulp again: that is recycling.", "Հետո այն չորացնում են և փաթաթում՝ թուղթ։ Օգտագործված թուղթը կարելի է նորից տրորել զանգվածի․ դա վերամշակումն է։", "Потом её сушат и сматывают в рулон — бумага! Использованную бумагу можно снова превратить в массу: это переработка."),
  ],
  draw: (i, p, lang) => {
    if (i === 0) return (
      <g>
        <Ground x={196} y={198} r={62} />
        {/* the log rolls in on a belt; its knots move, its cut end is already inside */}
        <Block x={0} y={118} w={134} h={8} rx={4} color="#475569" lit="bar" />
        {[14, 54, 94].map((x) => <Ball key={x} x={x} y={122} r={6} color="#94a3b8" />)}
        <Block x={-4} y={70} w={148} h={46} color="#8a5a33" lit="bar" />
        <path d={times(5, (j) => { const x = j * 40 - 40 + p * 40; return `M${x},78 q14,-3 26,1 M${x + 12},90 q12,4 24,0 M${x - 6},101 q18,-4 30,2 M${x + 26},84 q4,3 0,8 q-5,-3 0,-8`; }).join(" ")} stroke="#4a2c14" strokeOpacity="0.7" strokeWidth="1.6" fill="none" />
        {/* chipper: a disc with three knives behind the opened cover */}
        <Lit d="M130,48 H222 V132 L206,150 H130 Z" fill="#e2703a" stroke="#7c2d12" />
        <circle cx="174" cy="96" r="34" fill="#334155" />
        <g transform={`rotate(${p * 720} 174 96)`}>
          <circle cx="174" cy="96" r="30" fill="#94a3b8" />
          {[0, 120, 240].map((a) => <path key={a} d="M178,92 L201,86 L203,94 L180,99 Z" transform={`rotate(${a} 174 96)`} fill="#f1f5f9" stroke="#334155" strokeWidth="0.8" />)}
        </g>
        <circle cx="174" cy="96" r="30" fill="url(#lit-face)" /><Ball x={174} y={96} r={7} color="#475569" />
        <Block x={136} y={150} w={10} h={46} color="#475569" lit="rod" /><Block x={194} y={150} w={10} h={46} color="#475569" lit="rod" />
        <Lit d="M214,62 L240,54 L246,70 L222,82 Z" fill="#c2552a" stroke="#7c2d12" />
        <Lit d="M222,198 Q240,164 272,156 Q300,166 314,198 Z" fill="#dcae6c" />
        {times(34, (j) => {
          const x = 228 + ((j * 37) % 80), top = 158 + Math.abs(x - 270) * 0.75, y = top + ((j * 13) % 10) / 10 * (194 - top);
          return <rect key={j} x={x - 6} y={y - 2.5} width="12" height="5" rx="1" fill={j % 3 ? "#f0cd92" : "#d29a52"} stroke="#8a5a2b" strokeWidth="0.5" transform={`rotate(${(j * 53) % 70 - 35} ${x} ${y})`} />;
        })}
        {times(12, (j) => {
          const u = frac(p * 3 + j / 12), v = 34 + (j % 4) * 7, x = 240 + v * u, y = 64 - 34 * u + 128 * u * u;
          return <rect key={j} x={x - 6} y={y - 2.5} width="12" height="5" rx="1" fill="#f0cd92" stroke="#8a5a2b" strokeWidth="0.5" transform={`rotate(${j * 40 + 360 * u} ${x} ${y})`} />;
        })}
      </g>
    );
    if (i === 1) return (
      <g>
        <Ground x={160} y={202} r={96} />
        <path d="M66,78 H254 L244,186 Q160,200 76,186 Z" fill="#8fa3b5" stroke="#475569" />
        <path d="M74,92 H246 L238,180 Q160,192 82,180 Z" fill="#d5e6ea" />
        <ellipse cx="160" cy="92" rx="86" ry="8" fill="#eef6f6" stroke="#9fb7c0" />
        {/* two whirls: down the walls, in along the bottom, up in the middle */}
        <g fill="none" strokeLinecap="round" strokeWidth="1.7">
          {times(46, (j) => {
            const side = j % 2 ? 1 : -1, m = Math.floor(j / 2), f = 0.25 + 0.75 * Math.sqrt((m + 0.5) / 23), a = side * (p * TAU * (f > 0.65 ? 1 : 2) + m * 2.4), da = 0.16 * side;
            const q = (b: number) => `${(160 + side * 41 + 33 * f * Math.cos(b)).toFixed(1)},${(139 + 34 * f * Math.sin(b)).toFixed(1)}`;
            return <path key={j} d={`M${q(a)} Q${q(a + da * 1.6)} ${q(a + da * 2.4)}`} stroke={["#b8935a", "#fffaf0", "#cdb489"][j % 3]} />;
          })}
        </g>
        <Block x={156} y={30} w={8} h={138} color="#94a3b8" lit="rod" />
        <Block x={138} y={20} w={44} h={16} rx={4} color="#475569" lit="bar" />
        <g transform={`translate(160 170) scale(${Math.cos(p * TAU * 3)} 1)`}><Lit d="M-26,-6 L0,-3 L26,3 V7 L0,4 L-26,0 Z" fill="#64748b" stroke="#334155" /></g>
        <Ball x={160} y={171} r={6} color="#94a3b8" />
        <Tx x={160} y={214} s={t("pulp = fibres + water", "զանգված = թելիկներ + ջուր", "масса = волокна + вода")} lang={lang} fill="#0369a1" />
      </g>
    );
    if (i === 2) {
      const y = lerp(164, 72, seg(p, 0, 0.45)), wet = 1 - seg(p, 0.5, 0.4), out = y < 122;
      return (
        <g>
          <Ground x={160} y={206} r={100} />
          <path d="M62,122 H258 L250,196 H70 Z" fill="#a9bac6" />
          {/* the mesh in its frame, with the layer of fibres on it */}
          <Lit d={`M80,${y} L102,${y - 20} H240 L218,${y} Z`} fill="#b98a55" stroke="#6b4423" />
          <Lit d={`M90,${y - 4} L106,${y - 17} H229 L212,${y - 4} Z`} fill={PULP} />
          <path d={times(16, (j) => `M${98 + ((j * 47) % 112)},${y - 7 - ((j * 5) % 9)} q4,-2 8,1`).join(" ")} stroke="#b9a888" strokeWidth="1" fill="none" />
          <Block x={80} y={y} w={138} h={9} color="#c4955c" lit="bar" stroke="#6b4423" />
          {out ? times(24, (j) => {
            const u = frac(p * 6 + j * 0.37), d = (124 - y) * u * u;
            return j / 24 < wet ? <path key={j} d={`M${88 + ((j * 53) % 124)},${y + 10 + d} v${2 + 6 * u}`} stroke="#5bb3e6" strokeWidth="2.2" strokeLinecap="round" /> : null;
          }) : null}
          <path d="M65,142 H255 L249,194 H71 Z" fill={PULP} opacity="0.85" />
          <path d="M65,142 H255 L249,194 H71 Z" fill="url(#mat-water)" opacity="0.35" />
          <path d={`M65,142 ${times(20, (j) => `q4.750,${(j % 2 ? 1 : -1) * 2.5 * (0.35 + wet)} 9.500,0`).join(" ")}`} stroke="#fff" strokeWidth="1.5" fill="none" />
          <Lit d="M62,122 H70 L78,188 H242 L250,122 H258 L250,196 H70 Z" fill="#8fa3b5" stroke="#475569" />
          <Tx x={160} y={30} s={t("water drains through the mesh", "ջուրը հոսում է մաղի միջով", "вода стекает сквозь сетку")} lang={lang} fill="#0369a1" />
        </g>
      );
    }
    if (i === 3) {
      const down = lerp(52, 95, seg(p, 0, 0.35)), sq = seg(p, 0.35, 0.4), y = down + 9 * sq, felt = 17 - 5 * sq;
      const low = 152 - felt;
      return (
        <g>
          <Ground x={160} y={182} r={110} />
          <Block x={62} y={16} w={10} h={150} color="#64748b" lit="rod" /><Block x={248} y={16} w={10} h={150} color="#64748b" lit="rod" />
          <Block x={54} y={12} w={212} h={13} rx={3} color="#475569" lit="bar" />
          <Block x={152} y={0} w={16} h={y} color="#cbd5e1" lit="rod" />
          <path d={times(14, (j) => `M152,${y - 4 - j * 8} l16,-4`).join(" ")} stroke="#64748b" strokeWidth="1.4" />
          <Block x={54} y={152} w={212} h={20} rx={3} color="#64748b" lit="bar" />
          <Block x={82} y={low} w={156} h={felt} rx={2} color="#8d8a86" lit="bar" />
          <Block x={86} y={low - 6 + sq} w={148} h={6 - sq} color="#fbf6ea" stroke="#c9bfa8" />
          <Block x={82} y={y + 18} w={156} h={felt} rx={2} color="#8d8a86" lit="bar" />
          <Block x={62} y={y} w={196} h={18} rx={3} color="#64748b" lit="bar" stroke="#334155" />
          {sq > 0 ? times(16, (j) => {
            const u = frac(p * 5 + j * 0.31), s = j % 2 ? 1 : -1;
            return j / 16 < 1.15 - seg(p, 0.6, 0.38) ? <circle key={j} cx={160 + s * (79 + 12 * u)} cy={low + 34 * u * u} r="2.3" fill="#4aa8e0" /> : null;
          }) : null}
          <Tx x={160} y={204} s={t("felt + wet paper + felt", "թաղիք + թաց թուղթ + թաղիք", "войлок + мокрая бумага + войлок")} lang={lang} fill="#334155" />
        </g>
      );
    }
    /* one turn of a drum lets 2πr of paper by; the bigger roll turns through 240° in that time */
    const drums: Array<[number, number, number]> = [[44, 98, 1], [92, 62, -1], [140, 98, 1], [188, 62, -1]];
    return (
      <g>
        <Shadow x={262} y={136} r={36} />
        <path d="M0,118 H44" stroke="#fffdf6" strokeWidth="3" />
        <path d="M0,120 H44 A22,22 0 0 0 65,92 L71,68 A22,22 0 0 1 113,68 L119,92 A22,22 0 0 0 161,92 L167,68 A22,22 0 0 1 188,40 H262" fill="none" stroke="#a8a29e" strokeWidth="4.5" />
        <path d="M0,120 H44 A22,22 0 0 0 65,92 L71,68 A22,22 0 0 1 113,68 L119,92 A22,22 0 0 0 161,92 L167,68 A22,22 0 0 1 188,40 H262" fill="none" stroke="#fffaf0" strokeWidth="3" />
        {drums.map(([x, y, s]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="20" fill="#e08a5b" />
            <g transform={`rotate(${-s * p * 360} ${x} ${y})`}><path d={`M${x - 15},${y} H${x + 15} M${x - 7.5},${y - 13} L${x + 7.5},${y + 13} M${x + 7.5},${y - 13} L${x - 7.5},${y + 13}`} stroke="#8a3f1d" strokeWidth="2" /></g>
            <circle cx={x} cy={y} r="20" fill="url(#lit-face)" stroke="#8a3f1d" /><Ball x={x} y={y} r={4} color="#64748b" />
          </g>
        ))}
        {drums.map(([x, y], j) => <path key={x} d={`M${x},${y - 27 - 10 * frac(p * 2 + j * 0.3)} q-4,-5 0,-9 q4,-4 0,-9`} stroke="#94a3b8" strokeWidth="2" fill="none" strokeLinecap="round" opacity={0.7 * (1 - frac(p * 2 + j * 0.3))} />)}
        <Lit d="M262,40 a33,33 0 1 1 -0.100,0 Z" fill="#fffaf0" stroke="#a8a29e" />
        {[27, 22, 17, 12].map((r) => <circle key={r} cx="262" cy="73" r={r} fill="none" stroke="#d6cfc0" />)}
        <g transform={`rotate(${p * 240} 262 73)`}><circle cx="262" cy="73" r="8" fill="#a97142" /><path d="M262,73 v-7 M262,73 l6,3.500 M262,73 l-6,3.500" stroke="#5b3716" strokeWidth="2" /></g>
        <Tx x={262} y={122} s={t("paper", "թուղթ", "бумага")} lang={lang} fill="#57534e" size={11} />
        {/* old newspapers go back to the pulp tub */}
        <g transform="translate(212 178)">
          {[8, 4, 0].map((y) => <Lit key={y} d={`M-30,${y} L-16,${y - 16} H34 L20,${y} V${y + 5} H-30 Z`} fill="#e7e5e4" stroke="#78716c" sw={0.7} />)}
          <path d="M-20,-4 H14 M-16,-8 H2 M-12,-12 H22" stroke="#78716c" strokeWidth="1.3" />
        </g>
        <g transform="translate(50 176)"><Lit d="M-28,-10 H28 L23,16 H-23 Z" fill="#8fa3b5" stroke="#475569" /><ellipse cx="0" cy="-10" rx="28" ry="5" fill={PULP} stroke="#475569" /></g>
        <path d="M176,176 H92" stroke="#16a34a" strokeWidth="3" strokeDasharray="7 5" strokeDashoffset={-p * 48} />
        <path d="M94,169 L82,176 L94,183 Z" fill="#16a34a" />
        <Tx x={132} y={160} s={t("recycling", "վերամշակում", "переработка")} lang={lang} fill="#15803d" size={11} />
      </g>
    );
  },
};

/* ---------------- grade 2: cutting a symmetrical shape ---------------- */

const PINK = "#f472b6", PINK_L = "#fbc6e0", PINK_D = "#a8326f";
const halfHeart = (f: number) => `M${f},74 C${f + 14},42 ${f + 70},46 ${f + 66},94 C${f + 62},130 ${f + 20},148 ${f},176`;
const halfPt = (f: number, u: number): Pt => (u < 0.5 ? cubic([f, 74], [f + 14, 42], [f + 70, 46], [f + 66, 94], u * 2) : cubic([f + 66, 94], [f + 62, 130], [f + 20, 148], [f, 176], u * 2 - 1));

const symmetry: Mech = {
  title: t("Cutting out a symmetrical heart", "Համաչափ սրտիկի կտրում", "Вырезаем симметричное сердечко"),
  caps: [
    t("Fold the paper in half.", "Թուղթը ծալի՛ր կիսով չափ։", "Сложи бумагу пополам."),
    t("Draw half of the heart against the fold.", "Ծալքի մոտ նկարի՛ր սրտիկի կեսը։", "Нарисуй половинку сердечка у сгиба."),
    t("Cut along the line through both layers. Do not cut along the fold!", "Կտրի՛ր գծով՝ երկու շերտը միասին։ Ծալքով մի՛ կտրիր։", "Вырежи по линии сразу оба слоя. По сгибу не режь!"),
    t("Open it out: both halves are exactly the same. The fold is the line of symmetry.", "Բացի՛ր․ երկու կեսերը ճիշտ նույնն են։ Ծալքը համաչափության առանցքն է։", "Разверни: обе половинки совершенно одинаковые. Сгиб — это ось симметрии."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const F = 116;
    const sheet: Pt[] = [[F, 32], [F + 92, 32], [F + 92, 190], [F, 190]];
    const fold = <Tx x={F - 8} y={114} s={t("fold", "ծալք", "сгиб")} lang={lang} fill={PINK_D} anchor="end" size={11} />;
    if (i === 0) return (
      <g>
        <Sheet ps={sheet} fill={PINK_L} stroke={PINK_D} />
        <Flap ps={[[F, 32], [F - 92, 32], [F - 92, 190], [F, 190]]} a={[F, 32]} b={[F, 190]} k={k} front={PINK_L} back={PINK} stroke={PINK_D} />
        {k < 0.5 ? <path d={`M${F},32 V190`} stroke={PINK_D} strokeDasharray="5 4" /> : null}
      </g>
    );
    if (i === 1) {
      const u = seg(p, 0, 0.75), q = halfPt(F, u);
      return (
        <g>
          <Sheet ps={sheet} fill={PINK} stroke={PINK_D} />
          <path d={`M${F},32 V190`} stroke={PINK_D} strokeWidth="3" />
          <path d={halfHeart(F)} fill="none" stroke="#3b0f27" strokeWidth="1.8" pathLength={1} strokeDasharray={`${u} 1`} />
          <Pencil x={q[0]} y={q[1]} />{fold}
        </g>
      );
    }
    if (i === 2) {
      const u = Math.max(0.001, seg(p, 0, 0.6)), q = halfPt(F, u), q0 = halfPt(F, u - 0.02), off = seg(p, 0.6, 0.18);
      return (
        <g>
          <g transform={`translate(${46 * off} ${10 * off}) rotate(${7 * off} 200 110)`} opacity={1 - 0.45 * off}>
            <Lit d={`${halfHeart(F)} V190 H${F + 92} V32 H${F} Z`} fill={PINK} stroke={PINK_D} />
          </g>
          <Piece d={`${halfHeart(F)} Z`} fill={PINK} />
          <path d={`M${F},74 V176`} stroke={PINK_D} strokeWidth="3" />
          {off < 1 ? <path d={halfHeart(F)} fill="none" stroke="#3b0f27" strokeWidth="1" strokeDasharray="4 3" /> : null}
          <path d={halfHeart(F)} fill="none" stroke="#fff" strokeWidth="2" pathLength={1} strokeDasharray={`${u} 1`} />
          {off < 1 ? <g opacity={1 - off}><Scissors x={q[0]} y={q[1]} r={angle(q0, q)} open={0.5 + 0.5 * Math.cos(u * TAU * 6)} /></g> : null}
          {fold}
        </g>
      );
    }
    return (
      <g>
        <g transform={`translate(${lerp(F, 160, k)} 0)`}>
          <Piece d={`${halfHeart(0)} Z`} fill={PINK_L} />
          <g transform={turn(0, k)}><Lit d={`${halfHeart(0)} Z`} fill={k > 0.5 ? PINK_L : PINK} stroke={PINK_D} /><path d={`${halfHeart(0)} Z`} fill="#0f172a" opacity={0.2 * Math.sin(Math.PI * k)} /></g>
          <path d={`${halfHeart(0)} Z`} fill="none" stroke={PINK_D} />
          <path d="M0,48 V194" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="6 4" />
        </g>
        <Tx x={160} y={211} s={t("line of symmetry", "համաչափության առանցք", "ось симметрии")} lang={lang} fill="#1e293b" size={11} />
      </g>
    );
  },
};

/* ---------------- grade 2: an origami fox ---------------- */

const FOX = "#f58a3c", FOX_IN = "#ffe9d3", FOX_D = "#a8480f";
const L0: Pt = [60, 60], R0: Pt = [260, 60], BOT: Pt = [160, 160];
const LH: Pt = [100, 60], RH: Pt = [220, 60], LT: Pt = [118.8, 24.7], RT: Pt = [201.2, 24.7];

const fox: Mech = {
  title: t("Folding a fox's face", "Աղվեսի դնչիկի ծալում", "Складываем мордочку лисы"),
  caps: [
    t("Fold an orange square along the diagonal and turn the triangle so that its point is down.", "Նարնջագույն քառակուսին ծալի՛ր անկյունագծով և եռանկյունին շրջի՛ր գագաթը դեպի ներքև։", "Сложи оранжевый квадрат по диагонали и поверни треугольник вершиной вниз."),
    t("Fold it in half and open it again: a line down the middle.", "Ծալի՛ր կիսով չափ և նորից բացի՛ր․ մեջտեղում գիծ է մնում։", "Сложи пополам и снова разверни: посередине останется линия."),
    t("Fold the left and right corners up so that they stick out above the top edge: these are the ears.", "Ձախ և աջ անկյունները ծալի՛ր դեպի վեր, որ դուրս ցցվեն վերին եզրից․ դրանք ականջներն են։", "Загни левый и правый уголки вверх, чтобы они торчали над верхним краем, — это уши."),
    t("Turn the paper over.", "Թուղթը շրջի՛ր։", "Переверни бумагу."),
    t("Fold the top edge down a little: the forehead.", "Վերին եզրը մի փոքր ծալի՛ր դեպի ներքև․ ճակատն է։", "Немного загни верхний край вниз — это лоб."),
    t("Draw the eyes and, in the bottom corner, the nose. Your fox is ready!", "Նկարի՛ր աչքերը, իսկ ներքևի անկյունում՝ քիթը։ Աղվեսը պատրաստ է։", "Нарисуй глаза, а в нижнем уголке — нос. Лиса готова!"),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    if (i === 0) {
      const f = seg(p, 0, 0.5), up = seg(p, 0.55, 0.2);
      return (
        <g>
          <g transform={`translate(0 ${lerp(50, 0, up)})`}>
            <Sheet ps={[L0, R0, BOT]} fill={FOX_IN} stroke={FOX_D} />
            <Flap ps={[L0, [160, -40], R0]} a={L0} b={R0} k={f} front={FOX_IN} back={FOX} stroke={FOX_D} />
          </g>
          <Tx x={160} y={186} s={t("point down", "գագաթը ներքև", "вершиной вниз")} lang={lang} fill={FOX_D} size={11} o={up} />
        </g>
      );
    }
    if (i === 1) return (
      <g>
        <Sheet ps={[L0, [160, 60], BOT]} fill={FOX} stroke={FOX_D} />
        <Flap ps={[[160, 60], R0, BOT]} a={[160, 60]} b={BOT} k={seg(p, 0, 0.36) - seg(p, 0.42, 0.36)} front={FOX} stroke={FOX_D} />
        <path d="M160,60 V160" stroke={FOX_D} strokeWidth="1.3" strokeDasharray="4 3" />
      </g>
    );
    if (i === 2) return (
      <g>
        <Sheet ps={[LH, RH, BOT]} fill={FOX} stroke={FOX_D} />
        <path d="M160,60 V160" stroke={FOX_D} strokeOpacity="0.5" strokeDasharray="4 3" />
        <Flap ps={[LH, BOT, L0]} a={LH} b={BOT} k={seg(p, 0, 0.42)} front={FOX} stroke={FOX_D} />
        <Flap ps={[RH, BOT, R0]} a={RH} b={BOT} k={seg(p, 0.36, 0.42)} front={FOX} stroke={FOX_D} />
      </g>
    );
    const ears = <g><Sheet ps={[LH, LT, BOT]} fill={FOX} stroke={FOX_D} /><Sheet ps={[RH, RT, BOT]} fill={FOX} stroke={FOX_D} /></g>;
    if (i === 3) {
      const c = Math.cos(k * Math.PI);
      return (
        <g transform={`translate(160 ${-14 * Math.sin(k * Math.PI)}) scale(${Math.max(0.02, Math.abs(c))} 1) translate(-160 0)`}>
          {c > 0 ? <g><Sheet ps={[LH, RH, BOT]} fill={FOX} stroke={FOX_D} />{ears}</g> : <g>{ears}<Sheet ps={[LH, RH, BOT]} fill={FOX} stroke={FOX_D} /></g>}
        </g>
      );
    }
    const f = i === 4 ? k : 1, z = i === 4 ? seg(p, 0, 0.2) : 1, on = (j: number) => (i === 5 ? seg(p, j * 0.16, 0.24) : 0);
    return (
      <g transform={`translate(160 ${lerp(0, 30, z)}) scale(${1 + 0.2 * z}) translate(-160 ${-lerp(0, 30, z)})`}>
        <g>
          {ears}
          <path d="M107,55 L118,34 L124,55 Z M213,55 L202,34 L196,55 Z" fill="#5b2508" opacity={0.75 * on(0)} />
          <Sheet ps={[[107.2, 72], [212.8, 72], BOT]} fill={FOX} stroke={FOX_D} />
          <Flap ps={[LH, RH, [212.8, 72], [107.2, 72]]} a={[107.2, 72]} b={[212.8, 72]} k={f} front={FOX} stroke={FOX_D} />
        </g>
        {on(0) > 0 ? (
          <g>
            {[140, 180].map((x, j) => <g key={x} transform={at(x, 104, 0, on(j + 0.5))}><path d="M-9,1 Q0,-11 9,1 Q0,7 -9,1 Z" fill="#fff" stroke="#3b1505" strokeWidth="1.4" /><circle cy="-0.500" r="4" fill="#1f2937" /><circle cx="-1.300" cy="-2" r="1.200" fill="#fff" /></g>)}
            <g transform={at(160, 150, 0, on(2))}><Lit d="M-10,-1 Q0,-7 10,-1 L0,10 Z" fill="#1f2937" lit="ball" /></g>
            <path d="M147,138 L112,130 M147,142 L110,142 M173,138 L208,130 M173,142 L210,142" stroke="#5b2508" strokeWidth="1.2" strokeLinecap="round" opacity={on(3)} />
          </g>
        ) : null}
      </g>
    );
  },
};

/* ---------------- grade 2: running stitch ---------------- */

/** Where the point of the needle has been: one unit of u per hole-to-hole move, above the cloth (h > 0) or under it. */
type Seam = { x: (u: number) => number; over: (n: number) => boolean; from: number };
const seamPt = (s: Seam, u: number, y: number, h: number): Pt => {
  const n = Math.floor(u);
  return [s.x(u), y - (s.over(n) ? 1 : -1) * h * Math.sin(Math.PI * (u - n))];
};
/** The same sewing twice: the right side seen from above, and a cut through the cloth. u is how far the needle has come. */
function Sewing({ s, u, c, lang }: { s: Seam; u: number; c: string; lang: ArtLang }) {
  const Y = 66, CUT = 158, eyeU = Math.max(s.from, u - 1), H = 13;
  const tip = seamPt(s, u, CUT, H), back = seamPt(s, u - 1, CUT, H), r = u < 0.5 ? angle(seamPt(s, -0.5, CUT, H), seamPt(s, 0.5, CUT, H)) : angle(back, tip);
  const eye: Pt = [tip[0] - 31 * Math.cos((r * Math.PI) / 180), tip[1] - 31 * Math.sin((r * Math.PI) / 180)];
  const path = times(Math.ceil((eyeU - s.from) * 8) + 1, (j) => seamPt(s, Math.min(eyeU, s.from + j / 8), CUT, H * 0.62));
  const over = times(Math.max(0, Math.floor(u)) + 1, (n) => n).filter((n) => s.over(n));
  const part = (n: number, a: number, b: number) => [s.x(n + 0.0001 + Math.max(0, a - n)), s.x(n + 0.9999 - Math.max(0, n + 1 - b))];
  return (
    <g>
      <Cloth x={16} y={22} w={288} h={88} />
      <path d={`M24,${Y} H296`} stroke="#64748b" strokeOpacity="0.55" strokeDasharray="2 3" />
      {over.map((n) => {
        const [a, b] = part(n, n, eyeU), [e, f] = part(n, u - 1, u);
        return (
          <g key={n}>
            <ellipse cx={s.x(n + 0.0001)} cy={Y} rx="2.4" ry="2" fill="#1e3a5f" opacity="0.6" />
            {eyeU > n + 0.05 ? <Thread d={`M${a},${Y} Q${(a + b) / 2},${Y - 1.500} ${b},${Y}`} c={c} w={5} /> : null}
            {u > n && u - 1 < n + 1 ? (
              <g strokeLinecap="butt"><path d={`M${e},${Y + 3} H${f}`} stroke="#0f172a" strokeOpacity="0.2" strokeWidth="3" /><path d={`M${e},${Y} H${f}`} stroke="#64748b" strokeWidth="4" /><path d={`M${e},${Y - 0.6} H${f}`} stroke="#e2e8f0" strokeWidth="1.8" />
                {u < n + 1 ? <path d={`M${f},${Y - 2} l${Math.sign(f - e) * 7},2 l${-Math.sign(f - e) * 7},2 Z`} fill="#64748b" /> : null}</g>
            ) : null}
          </g>
        );
      })}
      <ClothCut x={16} y={CUT - 5} w={288} h={10} />
      <Thread d={line([...path, eye])} c={c} w={2.6} />
      <Needle x={tip[0]} y={tip[1]} r={r} />
      <Ball x={path[0][0]} y={path[0][1]} r={3.8} color={c} />
      <Tx x={304} y={134} s={t("right side", "երես", "лицо")} lang={lang} fill="#0369a1" anchor="end" />
      <Tx x={304} y={192} s={t("wrong side", "ներսի կողմ", "изнанка")} lang={lang} fill="#0369a1" anchor="end" />
      <Tx x={path[0][0]} y={path[0][1] + 20} s={t("knot", "հանգույց", "узелок")} lang={lang} fill={c} o={Math.min(1, Math.max(0, u * 4))} />
    </g>
  );
}

const running: Mech = {
  title: t("Sewing a running stitch", "Առաջ ասեղով կար", "Шов «вперёд иголку»"),
  hint: t("Top: the right side of the fabric. Bottom: a cut through it, showing where the thread goes.", "Վերևում՝ գործվածքի երեսը։ Ներքևում՝ կտրվածք, որտեղ երևում է թելի ճանապարհը։", "Сверху — лицевая сторона ткани. Снизу — разрез: видно, куда идёт нитка."),
  caps: [
    t("Push the needle up from the wrong side to the right side, at the start of the pencil line.", "Ասեղը ներսի կողմից դուրս հանի՛ր երեսի կողմ՝ մատիտի գծի սկզբում։", "Выведи иголку с изнанки на лицевую сторону в начале карандашной линии."),
    t("About half a centimetre along, push the needle down through the fabric.", "Մոտ կես սանտիմետր հեռու ասեղը ներս խրի՛ր գործվածքի միջով։", "Примерно через полсантиметра проткни иголку вниз сквозь ткань."),
    t("The same distance along, bring it up again.", "Նույն հեռավորության վրա նորից դուրս հանի՛ր։", "Через такое же расстояние снова выведи её наверх."),
    t("Repeat, keeping the stitches the same length and the line straight: a neat dashed line.", "Կրկնի՛ր՝ կարերը պահելով նույն երկարության, իսկ գիծը՝ ուղիղ․ կոկիկ ընդհատ գիծ։", "Повторяй, делая стежки одной длины, а линию прямой: получится аккуратный пунктир."),
  ],
  draw: (i, p, lang) => (
    <Sewing lang={lang} c={THREAD} s={{ x: (u) => 62 + 26 * u, over: (n) => n % 2 === 0, from: -0.5 }} u={lerp([-0.6, 0.6, 1.6, 2.6][i], [0.6, 1.6, 2.6, 8.6][i], i < 3 ? ease(p) : Math.min(1, p / 0.85))} />
  ),
};

/* ---------------- grade 2: sewing on a button ---------------- */

const BTN = "#9b7bf0";
/* the needle's round trip: up through hole 1, over, down through hole 2, back under the cloth */
const BL = 204;
const trip = (d0: number): Pt => {
  const d = ((d0 % BL) + BL) % BL;
  if (d < 58) return [146, 190 - d];
  if (d < 102) { const a = ((d - 58) / 44) * Math.PI; return [160 - 14 * Math.cos(a), 132 - 14 * Math.sin(a)]; }
  if (d < 160) return [174, 132 + d - 102];
  const a = ((d - 160) / 44) * Math.PI;
  return [160 + 14 * Math.cos(a), 190 + 14 * Math.sin(a)];
};

const button: Mech = {
  title: t("Sewing on a two-hole button", "Երկու անցքով կոճակի կարում", "Пришиваем пуговицу с двумя дырочками"),
  caps: [
    t("Thread the needle with a double thread and tie the ends together in a knot.", "Ասեղն անցկացրու կրկնակի թել և ծայրերը միասին հանգույց կապի՛ր։", "Вдень в иголку двойную нитку и завяжи концы узелком."),
    t("Push the needle up from the wrong side where the button goes, and through the first hole.", "Ասեղը ներսի կողմից դուրս հանի՛ր կոճակի տեղում և անցկացրու առաջին անցքով։", "Выведи иголку с изнанки в месте пуговицы и проведи через первую дырочку."),
    t("Go down through the second hole and back through the fabric.", "Իջի՛ր երկրորդ անցքով և նորից անցի՛ր գործվածքի միջով։", "Опусти иголку во вторую дырочку и проведи обратно сквозь ткань."),
    t("Repeat four or five times, so the button holds firmly.", "Կրկնի՛ր չորս-հինգ անգամ, որ կոճակն ամուր պահվի։", "Повтори четыре-пять раз, чтобы пуговица держалась крепко."),
    t("Bring the needle out under the button and wind the thread round two or three times: a little stalk.", "Ասեղը դուրս հանի՛ր կոճակի տակից և թելն երկու-երեք անգամ փաթաթի՛ր․ փոքրիկ ոտիկ։", "Выведи иголку под пуговицей и обмотай нитку два-три раза: получится ножка."),
    t("Take the thread through to the wrong side and finish it off with two knots.", "Թելը տար ներսի կողմ և ամրացրու երկու հանգույցով։", "Выведи нитку на изнанку и закрепи двумя узелками."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    if (i === 0) {
      const tie = seg(p, 0, 0.75), x = 62;
      return (
        <g>
          <Ground x={190} y={128} r={70} />
          <Thread d={`M186,100 C150,84 110,${lerp(74, 98, tie)} ${x},${lerp(112, 119, tie)}`} />
          <g transform="translate(300 100)"><path d="M0,0 L-30,-3.500 L-108,-5.500 Q-120,-5 -120,0 Q-120,5 -108,5.500 L-30,3.500 Z" fill="url(#mat-metal)" stroke="#475569" /><path d="M-114,0 a10,2.400 0 1 0 20,0 a10,2.400 0 1 0 -20,0" fill="#fbfcff" stroke="#475569" strokeWidth="0.8" /></g>
          <Thread d={`M186,100 C194,106 196,110 184,110 C150,116 110,${lerp(140, 122, tie)} ${x},${lerp(126, 121, tie)}`} />
          {/* the loop closes into a knot */}
          <Thread d={`M${x},120 C${x - 34 * (1 - tie) - 4},${120 - 34 * (1 - tie)} ${x - 44 * (1 - tie) - 5},${120 + 30 * (1 - tie)} ${x},${121 + 3 * (1 - tie)} L${x - 26},134 M${x},119 L${x - 28},126`} />
          {tie > 0.8 ? <Ball x={x} y={120} r={6.5 * seg(tie, 0.8, 0.2)} color={THREAD} /> : null}
          <Tx x={x} y={158} s={t("knot", "հանգույց", "узелок")} lang={lang} size={11} fill={THREAD} />
          <Tx x={186} y={62} s={t("two threads together", "երկու թել միասին", "две нитки вместе")} lang={lang} size={11} fill="#475569" />
        </g>
      );
    }
    if (i < 4) {
      /* i 1: up through hole 1; i 2: down through hole 2; i 3: four more round trips */
      const d = i === 1 ? lerp(6, 88, k) : i === 2 ? lerp(88, 192, k) : lerp(192, 192 + 4 * BL, Math.min(1, p / 0.85));
      const tip = trip(d), before = trip(d < 36 ? d - 1 : d - 30), r = angle(before, tip), rr = (r * Math.PI) / 180;
      const eye: Pt = [tip[0] - 34 * Math.cos(rr), tip[1] - 34 * Math.sin(rr)];
      const n = Math.max(0, (d - 34 - 118) / BL), full = Math.min(5, Math.floor(n + 0.999)), above = eye[1] < 149;
      const e = (((d - 34) % BL) + BL) % BL, rising = e < 80 || d < 34;
      const last: Pt[] = above ? [[146, 148]] : rising && d < 100 ? [[146, 178]] : eye[1] > 176 ? [[174, 174]] : rising ? [[174, 176], [146, 176]] : [[146, 148], [174, 148]];
      const top = ([x, y]: Pt): Pt => [160 + (x - 160) * 1.05 + (149 - y) * 0.75, 57 - (149 - y) * 0.55];
      const vis = (q: Pt): Pt => (q[1] < 149 ? q : [q[0], 149]);
      return (
        <g>
          <Cloth x={16} y={10} w={288} h={94} />
          <Button x={160} y={57} r={39} c={BTN} />
          {full > 0 ? times(full, (j) => <Thread key={j} d={`M145,${57 + (j - (full - 1) / 2) * 1.900} H175`} w={3} />) : null}
          {above ? <Thread d={line([top([146, 149]), top(eye)])} w={2.6} /> : null}
          {tip[1] < 149 || eye[1] < 149 ? <g strokeLinecap="round"><path d={line([top(vis(eye)), top(vis(tip))])} stroke="#475569" strokeWidth="4" /><path d={line([top(vis(eye)), top(vis(tip))])} stroke="#e2e8f0" strokeWidth="2" /></g> : null}
          {/* the same, cut through */}
          <ClothCut x={16} y={166} w={288} h={8} />
          {full > 0 ? <Thread d={`M146,${148 - full * 0.500} H174`} w={2 + full * 0.8} /> : null}
          {full > 0 ? <Thread d="M146,148 V174 M174,148 V174" w={2 + full * 0.5} /> : null}
          {full > 1 ? <Thread d="M146,176 H174" w={1.5 + full * 0.7} /> : null}
          {[[119, 24], [149, 22], [177, 24]].map(([x, w]) => <Block key={x} x={x} y={150} w={w} h={11} rx={3} color={BTN} lit="bar" stroke="#4c1d9566" />)}
          {d > 76 ? <Thread d="M146,178 V148" w={2.4} /> : null}
          <Thread d={line([...last, eye])} w={2.4} />
          <Needle x={tip[0]} y={tip[1]} r={r} />
          <Ball x={145} y={179} r={3.6} color={THREAD} />
          {i === 3 ? <Tx x={296} y={138} s={((q) => t(`stitch ${q} of 5`, `${hyOrdinal(q)} կարը 5-ից`, `стежок ${q} из 5`))(Math.min(5, Math.max(1, full)))} lang={lang} fill="#334155" anchor="end" size={11} /> : null}
        </g>
      );
    }
    if (i === 4) {
      const turns = 3 * Math.min(1, p / 0.8), a = turns * TAU, y = 128 + turns * 6.5;
      const nx = 160 + 40 * Math.sin(a), behind = Math.cos(a) < 0;
      const needle = <g><Thread d={`M${160 + 13 * Math.sign(Math.sin(a) || 1) * Math.min(1, Math.abs(Math.sin(a)) + 0.3)},${y} L${nx},${y}`} w={2.6} /><Needle x={nx + 34 * Math.cos(a)} y={y + 3} r={Math.cos(a) < 0 ? 180 : 0} len={34 * Math.max(0.35, Math.abs(Math.cos(a)))} /></g>;
      return (
        <g>
          <ClothCut x={16} y={158} w={288} h={14} />
          {behind ? needle : null}
          <Thread d="M148,110 L152,160 M153,110 L155,160 M167,110 L165,160 M172,110 L168,160" w={3.4} />
          {times(3, (j) => (
            <g key={j}>
              <Thread d={`M146,${129 + j * 6.500} Q160,${137 + j * 6.500} 174,${132 + j * 6.500}`} w={4.4} k={Math.min(1, Math.max(0, (turns - j + 0.25) * 2))} />
            </g>
          ))}
          {behind ? null : needle}
          {[[100, 42], [152, 16], [178, 42]].map(([x, w]) => <Block key={x} x={x} y={92} w={w} h={18} rx={5} color={BTN} lit="bar" stroke="#4c1d9566" />)}
          <Thread d="M147,108 V94 Q147,87 154,87 H166 Q173,87 173,94 V108" w={5} />
          <Tx x={160} y={48} s={t("side view", "կողքից", "вид сбоку")} lang={lang} size={11} fill="#475569" />
          <Tx x={264} y={146} s={t("the stalk", "ոտիկը", "ножка")} lang={lang} size={11} fill={THREAD} anchor="middle" />
          <path d="M236,142 H184" stroke={THREAD} />
        </g>
      );
    }
    const k1 = seg(p, 0, 0.35), k2 = seg(p, 0.35, 0.35), cut = seg(p, 0.72, 0.14);
    const loop = (u: number) => `M176,108 C${lerp(236, 178, u)},${lerp(60, 104, u)} ${lerp(250, 184, u)},${lerp(140, 112, u)} ${lerp(196, 178, u)},${lerp(134, 112, u)} C${lerp(170, 174, u)},${lerp(130, 112, u)} ${lerp(180, 172, u)},${lerp(90, 106, u)} 178,108`;
    return (
      <g>
        <Cloth x={16} y={16} w={288} h={188} c="#b9d8ee" />
        <Tx x={160} y={42} s={t("wrong side", "ներսի կողմ", "изнанка")} lang={lang} size={12} fill="#0369a1" />
        {times(5, (j) => <Thread key={j} d={`M144,${104 + j * 2.200} H176`} w={3} />)}
        <Ball x={143} y={109} r={4.5} color={THREAD} />
        <Thread d={loop(k1)} w={3} />
        {k2 > 0 ? <Thread d={loop(k2)} w={3} /> : null}
        {k1 > 0.9 ? <Ball x={178} y={108} r={5 + 2 * k2} color={THREAD} /> : null}
        <Thread d={`M180,110 C196,126 212,${132 + 6 * cut} ${lerp(238, 200, cut)},${lerp(140, 128, cut)}`} w={3} />
        {cut > 0 ? <Thread d={`M${214 + 14 * cut},${134 + 14 * cut} q14,2 26,12`} w={3} /> : null}
        {p > 0.7 ? <Scissors x={218} y={150} r={-108} open={1 - cut} s={0.8} /> : null}
      </g>
    );
  },
};

/* ---------------- grade 3: a pop-up card ---------------- */

/** An oblique view: x runs out along the base, y up, z across the card. */
const V3 = (x: number, y: number, z: number): Pt => [52 + x + z * 0.6, 196 - y - z * 0.34];
const SKY = "#8fc1f5", SKY_IN = "#dcecff", SKY_D = "#2456a6", STEP = "#fbbf24", STEP_D = "#a16207";
const PD = 38, Z1 = 56, Z2 = 98;

/** The card opened to the angle deg; m = 0: the strip lies along the fold, 1: it is pushed through and stands as a step. */
function PopCard({ deg, m, children }: { deg: number; m: number; children?: ReactNode }) {
  const th = (deg * Math.PI) / 180, bx = Math.cos(th), by = Math.sin(th);
  const a: Pt = [PD * bx, PD * by], b: Pt = [PD, 0], c: Pt = [m * (a[0] + b[0]), m * (a[1] + b[1])];
  /* half-way through, the strip is too long for the gap and has to buckle */
  const strip = (from: Pt, out: Pt, fill: string) => {
    const len = Math.hypot(c[0] - from[0], c[1] - from[1]), bow = 2 * Math.sqrt(Math.max(0, 0.375 * PD * (PD - len)));
    const q: Pt = [(from[0] + c[0]) / 2 + out[0] * bow, (from[1] + c[1]) / 2 + out[1] * bow];
    const side = (z: number, back: boolean) => { const [f, h, g] = [from, q, c].map((v) => V3(v[0], v[1], z).join(",")); return back ? `L${g} Q${h} ${f}` : `M${f} Q${h} ${g}`; };
    return <Lit d={`${side(Z1, false)} ${side(Z2, true)} Z`} fill={fill} stroke={STEP_D} />;
  };
  const face = (ux: number, uy: number, r0: number, r1: number, z0: number, z1: number) => poly([V3(ux * r0, uy * r0, z0), V3(ux * r1, uy * r1, z0), V3(ux * r1, uy * r1, z1), V3(ux * r0, uy * r0, z1)]);
  const inside = by * 0.6 > bx * 0.34;
  const back = <g><Lit d={face(bx, by, 0, 112, 0, 150)} fill={inside ? SKY_IN : SKY} stroke={SKY_D} />{inside && m > 0.02 ? <path d={face(bx, by, 0, PD, Z1, Z2)} fill="#24406e" opacity={0.75 * m} /> : null}</g>;
  return (
    <g>
      <path d={face(1, 0, 0, 112, 0, 150)} transform="translate(3 6)" fill="#0f172a" opacity="0.18" />
      <Lit d={face(1, 0, 0, 112, 0, 150)} fill={SKY_IN} stroke={SKY_D} />
      {m > 0.02 ? <path d={face(1, 0, 0, PD, Z1, Z2)} fill="#24406e" opacity={0.75 * m} /> : null}
      {inside ? back : null}
      {strip(a, [-by, bx], STEP)}
      {strip(b, [bx > 0.9 ? 0 : 0.7, -0.5], "#f59e0b")}
      {children ? <g transform={`matrix(0.6 -0.34 ${bx} ${-by} ${V3(PD, 0, (Z1 + Z2) / 2).join(" ")})`}>{children}</g> : null}
      {inside ? null : back}
    </g>
  );
}

const popup: Mech = {
  title: t("How a pop-up step works", "Ինչպես է աշխատում ցատկող աստիճանը", "Как работает выдвижная ступенька"),
  caps: [
    t("Fold a rectangle of paper in half to make a fold line.", "Թղթի ուղղանկյունը ծալի՛ր կիսով չափ, որ ծալքի գիծ ստացվի։", "Сложи прямоугольник бумаги пополам, чтобы получилась линия сгиба."),
    t("From the fold, cut two parallel lines 3 cm long and 3 cm apart. Cut only along them!", "Ծալքից կտրի՛ր երկու զուգահեռ գիծ՝ 3 սմ երկարությամբ և 3 սմ հեռավորությամբ։ Կտրի՛ր միայն դրանցով։", "От сгиба надрежь две параллельные линии длиной 3 см на расстоянии 3 см. Режь только по ним!"),
    t("Fold the cut strip forwards and back again, so the crease is sharp.", "Կտրված շերտը ծալի՛ր առաջ և նորից ետ, որ ծալքը հստակ լինի։", "Отогни надрезанную полоску вперёд и обратно, чтобы сгиб был чётким."),
    t("Open the card halfway and push the strip inwards. Close it and press.", "Բացիկը կիսով չափ բացի՛ր և շերտը հրի՛ր ներս։ Փակի՛ր և սեղմի՛ր։", "Открой открытку наполовину и вдави полоску внутрь. Закрой и прижми."),
    t("Now every time you open the card the strip stands up as a step. Glue the picture to its front.", "Հիմա ամեն անգամ բացիկը բացելիս շերտը կանգնում է աստիճանի պես։ Նկարը սոսնձի՛ր նրա առջևի մասին։", "Теперь каждый раз, когда открываешь открытку, полоска встаёт ступенькой. Приклей картинку к её передней стороне."),
  ],
  draw: (i, p, lang) => {
    const F = 110;
    const cutSheet = `M${F},36 H${F + 100} V184 H${F} V130 H${F + 36} V94 H${F} Z`;
    if (i === 0) {
      const f = ease(p);
      return (
        <g transform={`translate(${50 * (1 - f)} 0)`}>
          <Sheet ps={[[F, 36], [F + 100, 36], [F + 100, 184], [F, 184]]} fill={SKY_IN} stroke={SKY_D} />
          <Flap ps={[[F, 36], [F - 100, 36], [F - 100, 184], [F, 184]]} a={[F, 36]} b={[F, 184]} k={f} front={SKY_IN} back={SKY} stroke={SKY_D} />
          {f < 0.5 ? <path d={`M${F},36 V184`} stroke={SKY_D} strokeDasharray="5 4" /> : null}
        </g>
      );
    }
    if (i === 1) {
      const u = [seg(p, 0, 0.34), seg(p, 0.42, 0.34)], now = p < 0.42 ? 0 : 1;
      return (
        <g>
          <Sheet ps={[[F, 36], [F + 100, 36], [F + 100, 184], [F, 184]]} fill={SKY} stroke={SKY_D} />
          <path d={`M${F},36 V184`} stroke={SKY_D} strokeWidth="3" />
          <path d={`M${F},94 h36 M${F},130 h36`} stroke="#fff" strokeWidth="1.3" strokeDasharray="4 3" />
          {[94, 130].map((y, j) => (u[j] > 0 ? <path key={y} d={`M${F},${y} h${36 * u[j]}`} stroke="#b91c1c" strokeWidth="2.6" /> : null))}
          <Tx x={F - 8} y={54} s={t("fold", "ծալք", "сгиб")} lang={lang} size={11} fill={SKY_D} anchor="end" />
          <path d={`M${F + 46},94 V130 M${F + 42},94 h8 M${F + 42},130 h8 M${F},142 h36 M${F},138 v8 M${F + 36},138 v8`} stroke="#b91c1c" />
          <Tx x={F + 52} y={116} s={t("3 cm", "3 սմ", "3 см")} lang={lang} size={11} fill="#b91c1c" anchor="start" />
          <Tx x={F + 18} y={157} s={t("3 cm", "3 սմ", "3 см")} lang={lang} size={11} fill="#b91c1c" />
          <g opacity={1 - seg(p, 0.76, 0.08)}><Scissors x={F - 6 + 36 * u[now]} y={now ? 130 : 94} open={0.5 + 0.5 * Math.cos(u[now] * TAU * 3)} /></g>
        </g>
      );
    }
    if (i === 2) return (
      <g>
        <path d={cutSheet} transform="translate(2 3)" fill="#0f172a" opacity="0.16" />
        <Lit d={cutSheet} fill={SKY} stroke={SKY_D} />
        <Flap ps={[[F, 94], [F + 36, 94], [F + 36, 130], [F, 130]]} a={[F + 36, 94]} b={[F + 36, 130]} k={seg(p, 0, 0.36) - seg(p, 0.44, 0.34)} front={SKY} back={SKY_IN} stroke={SKY_D} />
        <path d={`M${F + 36},94 V130`} stroke="#b91c1c" strokeDasharray="4 3" />
        <Arrow d={`M${F - 6},82 C${F + 10},54 ${F + 64},54 ${F + 76},84`} o={1 - seg(p, 0.36, 0.1)} />
      </g>
    );
    if (i === 3) {
      const m = seg(p, 0.24, 0.26), deg = lerp(8, 90, seg(p, 0, 0.2) - seg(p, 0.58, 0.24));
      const hand = seg(p, 0.12, 0.12) * (1 - seg(p, 0.5, 0.06)), q = V3(lerp(6, PD + 4, m), lerp(6, PD + 4, m), 77);
      return (
        <g>
          <PopCard deg={deg} m={m} />
          {/* the finger comes from behind the fold and pushes the strip in */}
          {hand > 0 ? <Arrow d={`M${q[0] - 46},${q[1] + 34} L${q[0] - 4},${q[1] + 3}`} c="#b91c1c" o={hand} /> : null}
          <Tx x={264} y={60} s={t("push in", "հրի՛ր ներս", "вдави")} lang={lang} size={12} fill="#b91c1c" o={hand} />
        </g>
      );
    }
    const deg = lerp(8, 90, seg(p, 0, 0.7));
    return (
      <g>
        <PopCard deg={deg} m={1}>
          <Lit d="M-4,2 L-3,40 H3 L4,2 Z" fill="#8a5a2b" lit="rod" />
          <Lit d="M0,98 C-12,100 -20,90 -18,82 C-32,78 -32,58 -20,54 C-22,40 -6,34 0,42 C6,34 22,40 20,54 C32,58 32,78 18,82 C20,90 12,100 0,98 Z" fill="#2f9e4f" stroke="#14532d" />
          {[[-12, 62], [10, 56], [2, 80], [16, 70], [-4, 48]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="0.6" />)}
        </PopCard>
        <Tx x={276} y={176} s={t("the step", "աստիճանը", "ступенька")} lang={lang} size={12} fill={STEP_D} o={seg(p, 0.6, 0.12)} />
        <path d="M242,171 L147,158" stroke={STEP_D} opacity={seg(p, 0.6, 0.12)} />
      </g>
    );
  },
};

/* ---------------- grade 3: a paper mosaic ---------------- */

const MC = 12, MX = 28, MY = 28, MCOLS = 22, MROWS = 13;
const inFish = (x: number, y: number) => ((x - 142) / 78) ** 2 + ((y - 106) / 46) ** 2 <= 1 || (x > 206 && x < 264 && Math.abs(y - 106) < 6 + (x - 206) * 0.72 && Math.abs(y - 106) > (x - 240) * 0.9);
/* 0 eye, 1 edge, 2 middle, 3 background; ord: when the piece is laid within its step */
const CELLS = times(MCOLS * MROWS, (n) => {
  const x = MX + (n % MCOLS) * MC + MC / 2, y = MY + Math.floor(n / MCOLS) * MC + MC / 2;
  const inside = inFish(x, y), eye = Math.hypot(x - 94, y - 94) < 7;
  const edge = [[MC, 0], [-MC, 0], [0, MC], [0, -MC]].some(([dx, dy]) => !inFish(x + dx, y + dy));
  const kind = !inside ? 3 : eye ? 0 : edge ? 1 : 2;
  const ord = kind < 2 ? frac(Math.atan2(y - 106, x - 160) / TAU + 0.5) : (n % MCOLS) / MCOLS * 0.94 + (kind === 2 ? y / 4000 : Math.floor(n / MCOLS) / MROWS * 0.06);
  const j = (a: number) => (((n * a) % 11) / 11 - 0.5) * 1.6;
  return { x, y, kind, ord, tone: (n * 7) % 3, d: `M${(x - 5 + j(3)).toFixed(1)},${(y - 5 + j(5)).toFixed(1)} L${(x + 5 + j(7)).toFixed(1)},${(y - 5 + j(2)).toFixed(1)} L${(x + 5 + j(4)).toFixed(1)},${(y + 5 + j(9)).toFixed(1)} L${(x - 5 + j(6)).toFixed(1)},${(y + 5 + j(8)).toFixed(1)}Z` };
});
const TILES = [["#111827", "#1f2937", "#111827"], ["#ea580c", "#f2701d", "#d14a06"], ["#facc15", "#fbd84a", "#eeb90a"], ["#0ea5e9", "#38b6ee", "#0b8fcc"]];

const mosaic: Mech = {
  title: t("Making a paper mosaic", "Թղթե խճանկարի պատրաստում", "Делаем бумажную мозаику"),
  caps: [
    t("Draw a simple outline on the card base in pencil: a fish.", "Ստվարաթղթե հիմքի վրա մատիտով նկարի՛ր պարզ ուրվագիծ՝ ձուկ։", "Нарисуй на картонной основе карандашом простой контур — рыбку."),
    t("Cut coloured paper into squares of about 1 cm and sort them by colour into boxes.", "Գունավոր թուղթը կտրի՛ր մոտ 1 սմ քառակուսիների և դասավորի՛ր տուփերում՝ ըստ գույնի։", "Нарежь цветную бумагу на квадратики около 1 см и разложи их по коробочкам по цветам."),
    t("Glue a small part at a time and lay the pieces along the edges first, leaving thin gaps.", "Ամեն անգամ սոսինձ քսի՛ր փոքր մասի վրա և նախ կտորները շարի՛ր եզրերով՝ բարակ արանքներ թողնելով։", "Мажь клеем небольшой участок и сначала выкладывай кусочки по краям, оставляя тонкие щели."),
    t("Then fill in the middle.", "Հետո լցրու մեջտեղը։", "Потом заполни середину."),
    t("Finally fill in the background in a contrasting colour. Step back: the squares become one picture!", "Վերջում ֆոնը լցրու հակադիր գույնով։ Մի քայլ ետ գնա․ քառակուսիները մեկ նկար են դառնում։", "В конце заполни фон контрастным цветом. Отойди на шаг: квадратики превращаются в одну картинку!"),
  ],
  draw: (i, p) => {
    const k = ease(p);
    if (i === 1) return (
      <g>
        {(["#ea580c", "#facc15", "#0ea5e9"]).map((c, j) => {
          const x = 18 + j * 100, u = Math.min(1, Math.max(0, (p - j * 0.24) / 0.24)), n = Math.floor(u * 6), now = u > 0 && u < 1;
          const cx = x + 84 - n * 14;
          return (
            <g key={c}>
              <Shadow x={x + 42} y={200} r={44} />
              <Lit d={`M${x},142 H${x + 84} L${x + 78},154 H${x + 6} Z`} fill="#8d6a45" />
              {/* the pieces that have already dropped in, then the front of the box */}
              {times(18, (q) => {
                const on = u >= 1 || q < n * 3, fall = q >= (n - 1) * 3 && now ? frac(u * 6) : 1;
                const px = x + 16 + ((q * 23) % 54), py = 152 - Math.floor(q / 6) * 5;
                return on ? <rect key={q} x={-5} y={-5} width="10" height="10" fill={TILES[j + 1][q % 3]} stroke="#0f172a33" strokeWidth="0.6" transform={at(px, lerp(66, py, fall * fall), (q * 47) % 90)} /> : null;
              })}
              <Block x={x} y={154} w={84} h={44} color="#c79a66" rx={2} stroke="#7a5630" />
              <rect x={x + 24} y={166} width="36" height="18" rx="2" fill="#fff" stroke="#7a5630" strokeWidth="0.6" /><rect x={x + 36} y={169} width="12" height="12" fill={c} />
              {n < 6 ? <g><Lit d={`M${x},38 H${cx} V66 H${x} Z`} fill={c} stroke="#0f172a44" /><path d={`M${x},52 H${cx} ${times(6 - n, (q) => `M${x + 14 * q},38 V66`).join(" ")}`} stroke="#fff" strokeOpacity="0.8" strokeDasharray="2 2" /></g> : null}
              {now ? <Scissors x={cx - 14} y={72 - 20 * frac(u * 6)} r={-90} open={1 - frac(u * 6)} s={0.8} /> : null}
            </g>
          );
        })}
      </g>
    );
    const show = (kind: number) => (kind < 2 ? (i === 2 ? k : i > 2 ? 1 : 0) : kind === 2 ? (i === 3 ? k : i > 3 ? 1 : 0) : i === 4 ? k : 0);
    const laid = CELLS.filter((c) => show(c.kind) > c.ord || show(c.kind) === 1);
    const active = (c: { kind: number }) => (i === 2 ? c.kind < 2 : c.kind === i - 1);
    const last = laid.filter(active).reduce<(typeof CELLS)[number] | null>((m, c) => (!m || c.ord > m.ord ? c : m), null);
    return (
      <g>
        <Sheet ps={[[MX - 6, MY - 6], [MX + MCOLS * MC + 6, MY - 6], [MX + MCOLS * MC + 6, MY + MROWS * MC + 6], [MX - 6, MY + MROWS * MC + 6]]} fill="#f4efe4" stroke="#b8a98c" />
        <g fill="none" stroke="#6b7280" strokeWidth="1.3">
          <path d="M214,94 C190,62 164,60 142,60 C98,60 64,86 64,106 C64,128 98,152 142,152 C164,152 190,150 214,118 L262,150 L240,106 L262,62 Z" pathLength={1} strokeDasharray={i ? undefined : `${k} 1`} />
          <circle cx="94" cy="94" r="6" opacity={i ? 1 : seg(p, 0.6, 0.12)} />
          <path d="M78,114 Q88,122 100,117 M124,74 Q136,106 124,138" opacity={i ? 1 : seg(p, 0.6, 0.12)} />
        </g>
        {i === 0 && k < 1 ? <Pencil x={142 + 92 * Math.cos(k * TAU)} y={106 - 44 * Math.sin(k * TAU)} /> : null}
        {laid.length ? <path d={laid.map((c) => c.d).join("")} transform="translate(0.800 1.200)" fill="#0f172a" opacity="0.3" /> : null}
        {TILES.map((tones, kind) => tones.map((c, tone) => {
          const d = laid.filter((q) => q.kind === kind && q.tone === tone).map((q) => q.d).join("");
          return d ? <path key={`${kind}${tone}`} d={d} fill={c} /> : null;
        }))}
        {i > 1 && last && k < 0.999 ? <Pinch x={last.x} y={last.y} r={35} s={0.75} c="#a855f7" /> : null}
      </g>
    );
  },
};

/* ---------------- grade 3: from dragging to the wheel ---------------- */

const ROCK = "#a39a90";
const GY = 184;

/** Walks to the left: the standing foot stays on the ground, which slides by 2·L in one cycle ph. */
function Walker({ x, y = GY, ph, L = 28, lean = 0.12, c, prop }: { x: number; y?: number; ph: number; L?: number; lean?: number; c: string; prop: "rope" | "log" }) {
  const hip: Pt = [0, -35], sh: Pt = [27 * Math.sin(lean), -35 - 27 * Math.cos(lean)];
  const leg = (f0: number) => {
    const f = frac(f0), fx = f < 0.5 ? L / 2 - 2 * L * f : -L / 2 + L * ease((f - 0.5) * 1.5), fy = -3 - (f < 0.5 ? 0 : 7 * Math.sin((f - 0.5) * TAU));
    const dx = fx - hip[0], dy = fy - hip[1], d = Math.hypot(dx, dy), b = Math.sqrt(Math.max(0, 18 * 18 - (d * d) / 4));
    return `M${hip} L${(hip[0] + dx / 2 + (-dy / d) * -b * -1).toFixed(1)},${(hip[1] + dy / 2 + (-dx / d) * b).toFixed(1)} L${fx.toFixed(1)},${fy.toFixed(1)} l6,1.500`;
  };
  const hand: Pt = prop === "rope" ? [sh[0] + 9, sh[1] + 15] : [sh[0] + 13, sh[1] - 8];
  return (
    <g transform={`translate(${x} ${y}) scale(-1 1)`}>
      <Shadow x={0} y={0} r={16} />
      <Limb d={leg(ph + 0.5)} w={6} c="#d9a277" />
      {prop === "log" ? <Limb d={`M${sh} L${sh[0] + 14},${sh[1] + 5} L${sh[0] + 18},${sh[1] - 9}`} w={5} c="#d9a277" /> : null}
      <Lit d={`M${sh[0] - 7},${sh[1] - 2} Q${sh[0]},${sh[1] - 6} ${sh[0] + 7},${sh[1]} L9,-26 L8,-20 H-9 L-8,-34 Z`} fill={c} lit="rod" stroke="#3f2a14" />
      <Limb d={leg(ph)} w={6} />
      <path d={`M-8,-33 L9,-30`} stroke="#3f2a14" strokeWidth="2.5" />
      <Ball x={sh[0] + 5} y={sh[1] - 11} r={8} color={SKIN} />
      <path d={`M${sh[0] + 11},${sh[1] - 17} a8.500,8.500 0 0 0 -14,9 q4,1 6,-4 z`} fill="#4a2c14" />
      {prop === "log" ? <g><Block x={sh[0] - 9} y={sh[1] - 14} w={42} h={11} rx={5} color="#a9713a" lit="bar" stroke="#5b3716" /></g> : null}
      <Limb d={`M${sh[0]},${sh[1] + 2} L${sh[0] + (prop === "rope" ? -1 : 9)},${sh[1] + 13} L${hand}`} w={5.5} />
    </g>
  );
}
/** A solid wheel made of three joined planks: the oldest kind. */
const PlankWheel = ({ x, y, r, a }: { x: number; y: number; r: number; a: number }) => (
  <g>
    <g transform={at(x, y, a)}>
      <circle r={r} fill="#b07a42" stroke="#4a2c14" strokeWidth="2" />
      <path d={`M${-r * 0.36},${-r * 0.92} V${r * 0.92} M${r * 0.36},${-r * 0.92} V${r * 0.92}`} stroke="#4a2c14" strokeWidth="1.6" />
      {[-0.55, 0.55].map((f) => <rect key={f} x={-r * 0.72} y={f * r - r * 0.08} width={r * 1.44} height={r * 0.16} rx="1.5" fill="#7c4f24" stroke="#4a2c14" strokeWidth="0.8" />)}
      <path d={`M${-r * 0.15},${-r * 0.8} V${-r * 0.3} M${r * 0.12},${r * 0.3} V${r * 0.85} M${r * 0.6},${-r * 0.3} V${r * 0.3} M${-r * 0.62},${-r * 0.35} V${r * 0.3}`} stroke="#4a2c14" strokeOpacity="0.45" />
    </g>
    <circle cx={x} cy={y} r={r} fill="url(#lit-face)" />
    <Ball x={x} y={y} r={r * 0.17} color="#5b3716" />
  </g>
);
const Boulder = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => {
  const d = `M${x},${y + h} L${x + w * 0.02},${y + h * 0.35} L${x + w * 0.14},${y + h * 0.06} L${x + w * 0.5},${y} L${x + w * 0.86},${y + h * 0.05} L${x + w * 0.99},${y + h * 0.4} L${x + w},${y + h} Z`;
  return <g><Lit d={d} fill={ROCK} stroke="#57504a" /><path d={`M${x + w * 0.14},${y + h * 0.06} L${x + w * 0.3},${y + h * 0.35} L${x + w * 0.26},${y + h} M${x + w * 0.3},${y + h * 0.35} L${x + w * 0.99},${y + h * 0.4} M${x + w * 0.55},${y + h * 0.6} l14,8 M${x + w * 0.7},${y + h * 0.18} l10,3`} stroke="#57504a" strokeOpacity="0.55" fill="none" /></g>;
};

const wheel: Mech = {
  title: t("From dragging to the wheel", "Քարշ տալուց մինչև անիվ", "От волока к колесу"),
  caps: [
    t("Long ago people dragged heavy loads along the ground. The rubbing, called friction, made it very hard work.", "Վաղուց մարդիկ ծանր բեռները քարշ էին տալիս գետնով։ Շփումն աշխատանքը շատ դժվարացնում էր։", "Давным-давно люди волокли тяжёлые грузы по земле. Трение делало эту работу очень тяжёлой."),
    t("Then they rolled loads on logs. Rolling rubs far less than sliding, but the logs left behind had to be carried to the front again and again.", "Հետո սկսեցին բեռները գլորել գերանների վրայով։ Գլորվելիս շփումը շատ ավելի փոքր է, քան սահելիս, բայց հետևում մնացած գերաններն անընդհատ պետք էր առաջ տանել։", "Потом грузы стали катить на брёвнах. При качении трение намного меньше, чем при скольжении, но оставшиеся сзади брёвна приходилось снова и снова переносить вперёд."),
    t("About 5,000 to 6,000 years ago came the wheel and axle: the wheels roll along with the cart and never need carrying.", "Մոտ 5000–6000 տարի առաջ հայտնվեցին անիվն ու առանցքը․ անիվները գլորվում են սայլի հետ և երբեք տանելու կարիք չունեն։", "Около 5000–6000 лет назад появились колесо и ось: колёса катятся вместе с телегой, и их не нужно переносить."),
    t("The axle passes through the centre of each wheel. The hole must be round and a little wider than the axle, so the wheel turns freely with little friction.", "Առանցքն անցնում է յուրաքանչյուր անիվի կենտրոնով։ Անցքը պետք է կլոր լինի և առանցքից մի փոքր լայն, որ անիվն ազատ պտտվի՝ քիչ շփումով։", "Ось проходит через центр каждого колеса. Отверстие должно быть круглым и чуть шире оси, чтобы колесо свободно вращалось с малым трением."),
  ],
  draw: (i, p, lang) => {
    /** The camera travels with the load, so the ground slides back by `by` in one loop (a whole number of steps of the pattern). */
    const land = (by: number, gap: number) => (
      <g>
        <rect width="320" height={GY} fill="url(#mat-sky)" />
        <path d="M0,150 Q60,116 130,144 T260,136 T330,146 V190 H0 Z" fill="#b7cfa0" />
        <rect y={GY - 8} width="320" height="44" fill="#c9ab7c" /><rect y={GY - 8} width="320" height="44" fill="url(#lit-face)" />
        {times(Math.ceil(320 / gap) + 2, (j) => {
          const x = (j - 1) * gap + p * by - Math.floor((p * by) / gap) * gap;
          return <path key={j} d={`M${x},200 q5,-5 11,0 Z M${x + gap * 0.5},211 h9 M${x + gap * 0.7},193 l2,-5 l1,5 l3,-4 l-1,4`} fill="#927650" stroke="#7d6340" strokeWidth="1" />;
        })}
      </g>
    );
    if (i === 0) return (
      <g>
        {land(44, 44)}
        {/* the scraped track */}
        <path d={`M246,${GY + 2} H320`} stroke="#8f7348" strokeWidth="7" opacity="0.7" />
        <Walker x={70} ph={p} L={22} lean={0.62} c="#a85c32" prop="rope" />
        <path d={`M48,124 Q58,122 62,133 L164,158`} stroke="#6b4423" strokeWidth="3" fill="none" /><path d="M48,124 Q58,122 62,133 L164,158" stroke="#d8b67a" strokeWidth="1.2" strokeDasharray="3 2" fill="none" />
        <Ground x={206} y={GY + 1} r={50} />
        <Boulder x={160} y={128} w={92} h={56} />
        <Lit d={`M148,${GY + 2} q6,-9 16,-6 l4,6 Z`} fill="#b8996a" />
        {times(7, (j) => { const u = frac(p * 2 + j / 7); return <circle key={j} cx={236 + 34 * u + (j % 3) * 5} cy={GY - 2 - 16 * u * (0.5 + (j % 3) / 3)} r={2 + 6 * u} fill="#c2a577" opacity={0.6 * (1 - u)} />; })}
        <Arrow d="M180,197 H246" c="#dc2626" />
        <Tx x={160} y={32} s={t("sliding: lots of friction", "սահում․ շատ շփում", "скольжение: много трения")} lang={lang} size={12} fill="#b91c1c" />
      </g>
    );
    if (i === 1) return (
      /* a log of radius 7 rolls 2πr = 44 along the ground while the load moves 88: twice as far */
      <g>
        {land(88, 44)}
        {[0, 1].map((j) => <Walker key={j} x={410 - 200 * (j + p)} y={GY - 6} ph={p * 4 + j * 0.3} L={36} lean={0.16} c="#5b7c99" prop="log" />)}
        <Walker x={42} ph={p * 2} L={22} lean={0.26} c="#a85c32" prop="rope" />
        <path d="M32,124 Q44,122 46,134 L122,150" stroke="#6b4423" strokeWidth="3" fill="none" />
        <Ground x={196} y={GY + 2} r={88} />
        <Block x={116} y={162} w={148} h={8} rx={2} color="#a9713a" lit="bar" stroke="#5b3716" />
        <Boulder x={138} y={110} w={104} h={52} />
        {times(5, (j) => {
          const x = 86 + 44 * (j + p), a = -360 * p;
          return <g key={j}><circle cx={x} cy={GY - 7} r="7" fill="#d9a566" stroke="#5b3716" strokeWidth="1.5" /><g transform={at(x, GY - 7, a)}><circle r="3.6" fill="none" stroke="#8a5a2b" /><path d="M0,0 L6,-1" stroke="#5b3716" strokeWidth="1.2" /></g><circle cx={x} cy={GY - 7} r="7" fill="url(#lit-ball)" opacity="0.6" /></g>;
        })}
        <Tx x={160} y={32} s={t("rolling: much less friction", "գլորում․ շատ ավելի քիչ շփում", "качение: трения гораздо меньше")} lang={lang} size={12} fill="#15803d" />
      </g>
    );
    if (i === 2) return (
      /* one turn of the wheel = 2πr = 144 of road = two double steps */
      <g>
        {land(144, 48)}
        <Walker x={48} ph={p * 2} L={36} lean={0.08} c="#a85c32" prop="rope" />
        <Ground x={196} y={GY + 2} r={86} />
        <path d="M44,136 L132,148" stroke="#5b3716" strokeWidth="5" strokeLinecap="round" />
        <Boulder x={158} y={100} w={78} h={42} />
        <Block x={126} y={141} w={150} h={12} rx={2} color="#b97f42" lit="bar" stroke="#5b3716" />
        <Block x={128} y={118} w={6} h={24} color="#a9713a" lit="rod" stroke="#5b3716" /><Block x={266} y={118} w={6} h={24} color="#a9713a" lit="rod" stroke="#5b3716" />
        <Block x={126} y={116} w={148} h={5} rx={2} color="#b97f42" lit="bar" stroke="#5b3716" />
        <PlankWheel x={160} y={GY - 22.9} r={22.9} a={-360 * p} /><PlankWheel x={242} y={GY - 22.9} r={22.9} a={-360 * p} />
        <Tx x={160} y={32} s={t("wheel and axle", "անիվ և առանցք", "колесо и ось")} lang={lang} size={12} fill="#7c2d12" />
      </g>
    );
    const wheelSide = (x: number) => <g key={x}><Block x={x - 9} y={34} w={18} h={86} rx={7} color="#b07a42" lit="bar" stroke="#4a2c14" /><path d={`M${x - 3},36 V118 M${x + 4},36 V118`} stroke="#4a2c14" strokeOpacity="0.35" /></g>;
    return (
      <g>
        <path d="M0,121 H320" stroke="#a78b5f" strokeWidth="2" />
        <Block x={66} y={30} w={188} h={22} rx={3} color="#c98f4e" lit="bar" stroke="#5b3716" />
        <Block x={84} y={52} w={14} h={18} color="#8a5a2b" lit="rod" stroke="#4a2c14" /><Block x={222} y={52} w={14} h={18} color="#8a5a2b" lit="rod" stroke="#4a2c14" />
        <Block x={18} y={70} w={284} h={13} rx={4} color="#7f8fa3" lit="bar" stroke="#334155" />
        {[46, 274].map(wheelSide)}
        {[27, 293].map((x) => <Block key={x} x={x - 2.5} y={64} w={5} h={25} rx={2} color="#5b3716" lit="rod" />)}
        <Tx x={160} y={98} s={t("axle", "առանցք", "ось")} lang={lang} size={12} fill="#334155" />
        <Tx x={160} y={45} s={t("body", "թափք", "кузов")} lang={lang} size={12} fill="#5b3716" />
        <Tx x={46} y={25} s={t("wheel", "անիվ", "колесо")} lang={lang} size={12} fill="#7c2d12" />
        {/* close-up of the hole; the load presses the axle to its lower side */}
        <defs><clipPath id="tech-hub"><circle cx="86" cy="170" r="44" /></clipPath></defs>
        <path d="M54,84 L58,136 M58,82 L112,134" stroke="#94a3b8" strokeDasharray="3 3" />
        <g clipPath="url(#tech-hub)">
          <rect x="40" y="124" width="92" height="92" fill="#c98f4e" />
          <g transform={at(86, 170, p * 360)}><path d="M-24,-60 V60 M26,-60 V60 M-50,-14 Q-34,-6 -30,18 M38,-40 Q32,0 42,40 M-8,-60 Q-14,-36 -6,-24 M8,60 Q14,40 4,26" stroke="#6b4423" strokeWidth="1.6" fill="none" /></g>
          <circle cx="86" cy="170" r="19" fill="#3b2410" />
          <circle cx="86" cy="173.500" r="15.500" fill="#8f9fb3" /><circle cx="86" cy="173.500" r="15.500" fill="url(#lit-ball)" />
        </g>
        <circle cx="86" cy="170" r="44" fill="none" stroke="#475569" strokeWidth="3" />
        <path d="M106,158 L142,158" stroke="#475569" />
        <Tx x={146} y={162} s={t("the hole is a little|wider than the axle", "անցքը մի փոքր|լայն է առանցքից", "отверстие|чуть шире оси")} lang={lang} size={12} fill="#334155" anchor="start" />
      </g>
    );
  },
};

/* ---------------- grade 3: backstitch and cross stitch ---------------- */

const FLOSS = "#7c3aed";
const AX = 88, AS = 26;

const backstitch: Mech = {
  title: t("Backstitch and cross stitch", "Ետ ասեղով կար և խաչաձև կար", "Шов «назад иголку» и крестик"),
  hint: t("Top: the right side. Below: a cut through the fabric.", "Վերևում՝ երեսը։ Ներքևում՝ գործվածքի կտրվածքը։", "Сверху — лицевая сторона. Снизу — разрез ткани."),
  caps: [
    t("Backstitch: bring the needle up to the right side at the point A.", "Ետ ասեղով կար․ ասեղը դուրս բե՛ր երեսի կողմ A կետում։", "Шов «назад иголку»: выведи иголку на лицевую сторону в точке A."),
    t("Push it down back, half a centimetre behind.", "Խրի՛ր ետ՝ կես սանտիմետր հետևում։", "Воткни её назад, на полсантиметра позади."),
    t("Bring it up forwards, half a centimetre ahead of the first hole.", "Դուրս բե՛ր առաջ՝ առաջին անցքից կես սանտիմետր առաջ։", "Выведи её вперёд, на полсантиметра впереди первого прокола."),
    t("Push it down back into the first hole. Repeat: the stitches join into a line with no gaps, perfect for outlines.", "Խրի՛ր ետ՝ առաջին անցքի մեջ։ Կրկնի՛ր․ կարերը միանում են անընդհատ գծի, որը հիանալի է ուրվագծերի համար։", "Воткни её назад, в первый прокол. Повторяй: стежки сливаются в линию без промежутков, идеально для контуров."),
    t("Cross stitch: sew a row of slanting stitches, then come back with stitches slanting the other way, so each pair makes a cross.", "Խաչաձև կար․ կարի՛ր թեք կարերի շարք, հետո վերադարձի՛ր հակառակ թեքությամբ կարերով, որ ամեն զույգ խաչ կազմի։", "Крестик: прошей ряд косых стежков, потом вернись стежками с обратным наклоном, чтобы каждая пара образовала крестик."),
  ],
  draw: (i, p, lang) => {
    if (i < 4) {
      /* n even: over the cloth, back from A + jS to A + (j−1)S; n odd: under it, forward two stitches */
      const s: Seam = { from: -0.45, over: (n) => n % 2 === 0, x: (u) => { const n = Math.floor(u), j = Math.floor(n / 2), f = u - n; return AX + AS * (n % 2 === 0 ? j - f : j - 1 + 2 * f); } };
      return (
        <g>
          <Sewing lang={lang} c={FLOSS} s={s} u={lerp([-0.4, 0.5, 1.5, 2.5][i], [0.5, 1.5, 2.5, 13.5][i], i < 3 ? ease(p) : Math.min(1, p / 0.88))} />
          <Tx x={AX} y={90} s={t("A", "A", "A")} lang={lang} size={12} fill={FLOSS} />
        </g>
      );
    }
    const n = 7, G = 26, w = Math.min(1, p / 0.85) * 2 * n;
    const cross = (j: number, back: boolean, u: number) => {
      const x = 69 + j * G, a: Pt = back ? [x + G, 132] : [x, 132], b: Pt = back ? [x, 132 - G] : [x + G, 132 - G];
      return u > 0 ? <Thread key={`${j}${back}`} d={line([a, mix(a, b, Math.min(1, u))])} c={back ? "#a464f5" : FLOSS} w={5} /> : null;
    };
    const j = Math.min(n - 1, Math.floor(w < n ? w : 2 * n - w - 0.0001)), u = w < n ? w - j : w - (2 * n - 1 - j), tip: Pt = w < n ? [69 + (j + u) * G, 132 - u * G] : [69 + (j + 1 - u) * G, 132 - u * G];
    return (
      <g>
        <Cloth x={30} y={52} w={260} h={136} c="#f3ecdc" rx={2} />
        {/* the even-weave canvas has a hole at every corner */}
        {times(4, (r) => <path key={r} d={`M43,${80 + r * G} H290`} stroke="#8b7a58" strokeWidth="4.500" strokeLinecap="round" strokeDasharray={`0 ${G}`} />)}
        {times(n, (q) => cross(q, false, w - q))}
        {times(n, (q) => cross(q, true, w - (2 * n - 1 - q)))}
        {w < 2 * n ? <Needle x={tip[0]} y={tip[1]} r={w < n ? -45 : -135} len={30} /> : null}
        <Tx x={160} y={36} s={t("/ / / then \\ \\ \\", "/ / / հետո \\ \\ \\", "/ / / потом \\ \\ \\")} lang={lang} size={14} fill={FLOSS} />
      </g>
    );
  },
};

/* ---------------- grade 3: sprouting a bean in a glass ---------------- */

const ROOT = "M150,150 C147,160 154,168 151,178 C149,186 153,189 152,194";
const BEAN_LEAF = "M0,0 C-7,-9 -4,-22 12,-25 C30,-27 42,-12 52,-4 C40,6 26,16 12,14 C0,12 -3,6 0,0 Z";

const bean: Mech = {
  title: t("Sprouting a bean in a glass", "Լոբու ծլեցում բաժակում", "Проращиваем фасоль в стакане"),
  caps: [
    t("Put damp cotton wool in a glass and press a bean against the side, so you can watch it.", "Բաժակի մեջ դի՛ր խոնավ բամբակ և լոբին սեղմի՛ր պատին, որ կարողանաս հետևել։", "Положи в стакан влажную вату и прижми фасолину к стенке, чтобы было видно."),
    t("Stand the glass in a warm, light place and keep the cotton wool damp. The bean drinks and swells.", "Բաժակը դի՛ր տաք, լուսավոր տեղում և բամբակը պահի՛ր խոնավ։ Լոբին ջուր է խմում և ուռչում։", "Поставь стакан в тёплое светлое место и следи, чтобы вата была влажной. Фасолина пьёт и набухает."),
    t("After a few days the root comes out and grows down.", "Մի քանի օր անց արմատը դուրս է գալիս և աճում դեպի ներքև։", "Через несколько дней появляется корешок и растёт вниз."),
    t("Then the stem pushes up, bent like a hook, and thin root hairs grow.", "Հետո ցողունը դուրս է գալիս դեպի վեր՝ կեռիկի պես ծռված, և աճում են բարակ արմատամազիկներ։", "Потом вверх пробивается стебелёк, согнутый крючком, и вырастают тонкие корневые волоски."),
    t("The stem straightens and the first leaves open. Write what you see each day in your diary.", "Ցողունն ուղղվում է, և բացվում են առաջին տերևները։ Ամեն օր տեսածդ գրի՛ր օրագրում։", "Стебель выпрямляется, и раскрываются первые листья. Записывай каждый день в дневник, что видишь."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const sw = i === 0 ? 1 : i === 1 ? 1 + 0.25 * k : 1.25;
    const root = i < 2 ? 0 : i === 2 ? k : 1, h = i < 3 ? 0 : i === 3 ? k : 1, s = i < 4 ? 0 : k;
    const top = lerp(140, 88, h);
    /* the hook straightens: every point of the bent stem moves to its place on the straight one */
    const q = (a: Pt, b: Pt) => mix(a, b, s).join(",");
    const stem = `M150,152 C${q([150, top + 14], [150, 134])} ${q([150 + 4 * h, top], [151, 116])} ${q([150 + 13 * h, top], [151.5, 100])} S${q([150 + 27 * h, top + 4], [152, 90])} ${q([150 + 26 * h, top + 16 * h], [152, 84])}`;
    const [ex, ey] = mix([150 + 26 * h, top + 16 * h], [152, 84], s);
    const bean = mix(mix([150, 142], [178, 111], h), [152, 84], s), turnBy = 62 * h;
    return (
      <g>
        <Table y={200} />
        {i >= 1 ? <g><Glow x={282} y={34} r={44} opacity={0.8} /><Ball x={282} y={34} r={15} color="#fbbf24" /></g> : null}
        <ellipse cx="160" cy="202" rx="58" ry="5" fill="#0f172a" opacity="0.25" />
        <ellipse cx="160" cy="62" rx="60" ry="8" fill="#e6f1fa" stroke="#94a3b8" />
        <path d="M100,62 L112,196 Q160,206 208,196 L220,62 Q160,78 100,62 Z" fill="#eef7fd" opacity="0.7" />
        {/* damp cotton wool */}
        <path d="M107,140 q8,-12 22,-5 q8,-10 22,-2 q12,-9 24,0 q12,-8 22,1 q12,-5 16,6 L207,194 Q160,203 113,194 Z" fill="#fbfbf8" stroke="#d5d9dc" />
        <path d="M112,178 H209 L207,194 Q160,203 113,194 Z" fill="#a8d5f0" opacity="0.6" />
        <path d="M118,150 q8,-6 14,2 M176,146 q10,-5 16,4 M122,170 q10,-6 18,3 M172,170 q12,-6 20,3 M186,158 q6,-4 12,2 M128,186 q12,-5 18,2 M176,186 q10,-5 20,1" stroke="#c9d3da" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        {i >= 3 ? (
          <g fill="none" strokeLinecap="round" stroke="#efe6c4">
            {[[151, 166, -26, 12], [152, 172, 24, 12], [150, 180, -20, 10], [151, 186, 22, 7]].map(([x, y, dx, dy]) => <path key={y} d={`M${x},${y} q${dx * 0.5 * h},${dy * 0.3 * h} ${dx * h},${dy * h}`} strokeWidth="2" />)}
            <path d={times(16, (j) => { const y = 160 + j * 2, d = j % 2 ? 1 : -1; return `M${150.5 + d * 1.5},${y} l${d * 7 * h},${2.5 * h}`; }).join(" ")} stroke="#b9a978" strokeWidth="0.7" />
          </g>
        ) : null}
        {root > 0 ? <g fill="none" strokeLinecap="round"><path d={ROOT} stroke="#a89768" strokeWidth="6.500" pathLength={1} strokeDasharray={`${root} 1`} /><path d={ROOT} stroke="#fbf5da" strokeWidth="5" pathLength={1} strokeDasharray={`${root} 1`} /></g> : null}
        {h > 0 ? <Limb d={stem} w={5.5} c="#a9cf62" line="#5c7f22" /> : null}
        {s > 0 ? (
          <g>
            <Limb d={`M${ex},${ey} q1,${-20 * s} 0,${-42 * s}`} w={4} c="#8fc24a" line="#4d7a1d" />
            {[-1, 1].map((d) => (
              <g key={d} transform={`translate(${ex} ${ey - 40 * s}) scale(${d * s} ${s}) rotate(${lerp(-60, -8, s)})`}>
                <Lit d={BEAN_LEAF} fill="#3fa14a" stroke="#1d5b28" /><path d="M0,-2 Q24,-8 50,-4 M12,-5 L18,-19 M14,-5 L20,9 M26,-7 L34,-15 M27,-6 L34,3" stroke="#bfe3a8" strokeWidth="0.9" fill="none" />
              </g>
            ))}
            {[-1, 1].map((d) => <g key={d} transform={`translate(${ex} ${ey + 2}) scale(${d} 1) rotate(${lerp(-70, -18, s)})`}><Lit d="M0,0 C4,-9 20,-9 23,-2 C22,7 6,8 0,0 Z" fill="#d9d37a" stroke="#8a8434" /></g>)}
          </g>
        ) : null}
        <g transform={`translate(${bean[0]} ${bean[1] + 34 * s * s}) rotate(${turnBy}) scale(${sw})`} opacity={1 - seg(p, 0.35, 0.2) * (i === 4 ? 1 : 0)}>
          <path d="M-15,1 C-16,-9 -6,-12 0,-10 C7,-12 17,-8 15,2 C13,10 5,9 0,6 C-5,9 -13,10 -15,1 Z" transform="translate(1.500 2)" fill="#0f172a" opacity="0.2" />
          <Lit d="M-15,1 C-16,-9 -6,-12 0,-10 C7,-12 17,-8 15,2 C13,10 5,9 0,6 C-5,9 -13,10 -15,1 Z" fill="#a32626" lit="ball" stroke="#5f1212" sw={0.8} />
          <ellipse cx="0" cy="5" rx="3.500" ry="1.300" fill="#fbe9dc" />
          <path d="M-8,-4 q3,-3 7,-2 M5,-3 l4,2" stroke="#f3b1a4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
        {/* the glass in front */}
        <path d="M100,62 L112,196 Q160,206 208,196 L220,62" fill="url(#mat-glass)" stroke="#8aa0b4" strokeWidth="1.5" />
        <path d="M100,62 Q160,79 220,62" fill="none" stroke="#fff" strokeWidth="2" /><path d="M110,82 L119,180" stroke="#fff" strokeWidth="4" strokeOpacity="0.7" strokeLinecap="round" />
        {i === 4 ? (
          <g opacity={seg(p, 0.5, 0.2)}>
            <g transform="rotate(-4 48 120)"><Sheet ps={[[12, 76], [84, 76], [84, 166], [12, 166]]} fill="#fffdf5" stroke="#94a3b8" />
              <path d="M18,76 V166" stroke="#f87171" /><path d="M24,106 h50 M24,118 h42 M24,130 h50 M24,142 h34 M24,154 h46" stroke="#93b4d8" strokeWidth="2" />
              <Tx x={50} y={94} s={t("Day 7", "Օր 7", "День 7")} lang={lang} size={12} fill="#2563eb" /></g>
          </g>
        ) : null}
      </g>
    );
  },
};

/* ---------------- grade 4: a coil pot ---------------- */

const CLAY = "#c99a72", CLAY_D = "#7d5233", FIRED = "#c8592b";
const COILS = [40, 45, 49, 51, 51, 48, 43];
const coilY = (j: number) => 170 - j * 12;

const coilpot: Mech = {
  title: t("Building a coil pot", "Կավե աման օղակներով", "Горшок из жгутов"),
  caps: [
    t("Roll out a flat circle of clay for the base.", "Կավից գլորի՛ր հարթ շրջան՝ հատակի համար։", "Раскатай из глины плоский круг для дна."),
    t("Roll long sausages, the coils, between your palms and the table.", "Ափերիդ և սեղանի միջև գլորի՛ր երկար երշիկներ՝ օղակներ։", "Раскатай ладонями по столу длинные колбаски — жгуты."),
    t("Lay the coils round the edge of the base, ring by ring. Make the rings a little wider to give the pot a belly.", "Օղակները դասավորի՛ր հատակի եզրով՝ օղակ առ օղակ։ Օղակները մի փոքր լայնացրու, որ ամանը փորիկ ունենա։", "Укладывай жгуты по краю дна кольцо за кольцом. Делай кольца чуть шире, чтобы у горшка появилось брюшко."),
    t("Smooth the joins on the inside with a finger, so the rings hold together and no water leaks out.", "Մատով հարթեցրու ներսի միացումները, որ օղակներն իրար պահեն, և ջուրը դուրս չհոսի։", "Загладь пальцем стыки изнутри, чтобы кольца держались вместе и вода не протекала."),
    t("Let it dry slowly, then fire it in a kiln at about 900 °C. The clay changes for ever and becomes hard as stone.", "Թո՛ղ դանդաղ չորանա, հետո թրծի՛ր հնոցում մոտ 900 °C ջերմաստիճանում։ Կավն ընդմիշտ փոխվում է և քարի պես պինդ դառնում։", "Дай ему медленно высохнуть, потом обожги в печи при температуре около 900 °C. Глина меняется навсегда и становится твёрдой, как камень."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    if (i === 0) {
      /* the same lump of clay: twice as wide means four times as thin */
      const rx = lerp(34, 68, k), h = 26 * (34 / rx) ** 2, x = 160 + (rx - 20) * Math.sin(p * TAU * 2);
      return (
        <g>
          <rect x="16" y="96" width="288" height="104" rx="8" fill="url(#mat-wood)" opacity="0.75" />
          <Ground x={160} y={158} r={rx} />
          <Lit d={`M${160 - rx},${152 - h} V152 A${rx},${rx * 0.32} 0 0 0 ${160 + rx},152 V${152 - h} Z`} fill={CLAY} lit="rod" stroke={CLAY_D} />
          <ellipse cx="160" cy={152 - h} rx={rx} ry={rx * 0.32} fill={CLAY} stroke={CLAY_D} /><ellipse cx="160" cy={152 - h} rx={rx} ry={rx * 0.32} fill="url(#lit-face)" />
          <g transform={`translate(${x} ${140 - h - 6}) rotate(8)`}>
            <Block x={-5} y={-82} w={10} h={146} rx={4} color="#7c4f24" lit="rod" /><Block x={-12} y={-58} w={24} h={98} rx={6} color="#dcae6c" lit="rod" stroke="#7a5630" />
          </g>
        </g>
      );
    }
    if (i === 1) {
      const len = lerp(56, 208, k), r = 14 * Math.sqrt(56 / len), s = 14 * Math.sin(p * TAU * 2);
      return (
        <g>
          <rect x="10" y="66" width="300" height="136" rx="8" fill="url(#mat-wood)" opacity="0.75" />
          {[0, 1].map((j) => <g key={j}><Ground x={160} y={176 + j * 16} r={90} /><Block x={56} y={166 + j * 16} w={208} h={13} rx={6.5} color={CLAY} lit="bar" stroke={CLAY_D} /></g>)}
          <g transform={`translate(0 ${s})`}>
            <ellipse cx="162" cy={118 + r} rx={len / 2} ry="4" fill="#0f172a" opacity="0.25" />
            <Block x={160 - len / 2} y={112 - r} w={len} h={2 * r} rx={r} color={CLAY} lit="bar" stroke={CLAY_D} />
            <path d={`M${168 - len / 2},${112 + r * Math.sin(p * TAU * 4) * 0.6} H${152 + len / 2}`} stroke={CLAY_D} strokeOpacity="0.4" strokeDasharray="9 14" />
          </g>
          <Hand x={160 - len * 0.22 - 14} y={124 + s} r={-6} s={0.95} flip c="#22c55e" /><Hand x={160 + len * 0.22 + 14} y={124 + s} r={6} s={0.95} c="#22c55e" />
        </g>
      );
    }
    const laid = i === 2 ? Math.min(1, p / 0.8) * COILS.length : COILS.length;
    const open = i === 3 ? seg(p, 0, 0.14) - seg(p, 0.8, 0.12) : 0, rub = i === 3 ? seg(p, 0.12, 0.62) : i > 3 ? 1 : 0;
    const heat = i === 4 ? seg(p, 0, 0.4) : 0, cool = i === 4 ? seg(p, 0.5, 0.28) : 0, col = heat > 0.5 ? FIRED : CLAY;
    const ring = (j: number, u: number) => {
      const w = COILS[j] - 6, y = coilY(j), d = `M160,${y - w * 0.2} A${w},${w * 0.2} 0 1 1 159.900,${y - w * 0.2}`;
      return (
        <g key={j} fill="none" strokeLinecap="round">
          <path d={d} stroke={CLAY_D} strokeWidth="14.500" pathLength={1} strokeDasharray={`${u} 1`} /><path d={d} stroke={col} strokeWidth="12.500" pathLength={1} strokeDasharray={`${u} 1`} />
          <path d={d} stroke="#fff" strokeOpacity="0.28" strokeWidth="3.500" transform="translate(-1 -3.500)" pathLength={1} strokeDasharray={`${Math.max(0, u - 0.01)} 1`} />
        </g>
      );
    };
    const tint = <path d={`M${COILS.map((w, j) => `${160 - w - 1},${coilY(j)}`).join(" L")} L${[...COILS].reverse().map((w, j) => `${160 + w + 1},${coilY(COILS.length - 1 - j)}`).join(" L")} L194,182 H126 Z`} fill="url(#lit-rod)" opacity={0.55 * Math.max(0, laid - COILS.length + 1)} />;
    const pot = (
      <g>
        <Lit d="M120,172 V178 A40,9 0 0 0 200,178 V172 Z" fill={col} lit="rod" stroke={CLAY_D} /><ellipse cx="160" cy="172" rx="40" ry="9" fill={col} stroke={CLAY_D} />
        {COILS.map((_, j) => (laid > j ? ring(j, Math.min(1, laid - j)) : null))}
        {tint}
      </g>
    );
    if (i === 2) {
      const j = Math.min(6, Math.floor(laid)), a = (laid - j) * TAU - Math.PI / 2, w = COILS[j] - 6;
      return <g><Table y={186} /><Ground x={160} y={188} r={54} />{pot}{laid < 7 ? <Pinch x={160 + w * Math.cos(a)} y={coilY(j) + w * 0.2 * Math.sin(a) - 4} r={-32} s={0.85} c="#22c55e" /> : null}</g>;
    }
    if (i === 3) {
      const edge = (s: number) => `M${160 + s * 30},178 L${COILS.map((w, j) => `${160 + s * (w - 12)},${coilY(j)}`).join(" L")}`;
      const y = lerp(168, 98, rub);
      return (
        <g>
          <Table y={186} /><Ground x={160} y={188} r={54} />
          {open < 1 ? pot : null}
          {/* the front half taken away: joins between the rings, smoothed from the bottom up */}
          <g opacity={open}>
            <Lit d={`${edge(-1)} L${COILS.map((_, j) => `${160 + COILS[6 - j] - 12},${coilY(6 - j)}`).join(" L")} L190,178 Z`} fill="#a87850" lit="rod" />
            {COILS.map((w, j) => (j ? <path key={j} d={`M${160 - w + 10},${coilY(j) + 6} Q160,${coilY(j) + 15} ${160 + w - 10},${coilY(j) + 6}`} fill="none" stroke="#5b3a22" strokeWidth="2.200" opacity={y < coilY(j) + 6 ? 0.08 : 0.85} /> : null))}
            <Block x={118} y={174} w={84} h={11} rx={4} color={CLAY} lit="bar" stroke={CLAY_D} />
            {[-1, 1].map((s) => <g key={s}>{COILS.map((w, j) => <Ball key={j} x={160 + s * (w - 6)} y={coilY(j)} r={7} color={CLAY} />)}<path d={edge(s)} stroke={CLAY} strokeWidth="6" fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray={`${rub} 1`} /></g>)}
            <Hand x={172 + 16 * Math.sin(p * TAU * 4)} y={y - 34} r={192} s={0.8} c="#22c55e" />
          </g>
        </g>
      );
    }
    const glow = heat * (1 - cool);
    return (
      <g>
        <Ground x={160} y={210} r={126} />
        <Lit d="M46,210 V70 Q46,28 160,28 Q274,28 274,70 V210 Z" fill="#a2543a" stroke="#4a2015" />
        <path d={times(9, (r) => `M48,${62 + r * 16} H272 ${times(7, (c) => `M${60 + c * 30 + (r % 2) * 15},${62 + r * 16} v16`).join(" ")}`).join(" ")} stroke="#6b3020" strokeOpacity="0.7" strokeWidth="1.2" />
        <path d="M88,206 V96 Q88,62 160,62 Q232,62 232,96 V206 Z" fill="#2a1712" stroke="#e0a184" strokeWidth="5" />
        <path d="M90,204 V96 Q90,64 160,64 Q230,64 230,96 V204 Z" fill="#ff7a1a" opacity={0.75 * glow} />
        {times(9, (j) => { const f = (0.45 + 0.55 * heat) * (1 - 0.92 * cool), h = (26 + 8 * Math.sin(p * TAU * (3 + (j % 3)) + j * 2) + (j % 2) * 8) * f, x = 98 + j * 15.5; return <g key={j}><path d={`M${x - 8},204 C${x - 9},${204 - h * 0.5} ${x - 2},${204 - h * 0.6} ${x + 2 * Math.sin(p * TAU * 4 + j)},${204 - h} C${x + 3},${204 - h * 0.5} ${x + 9},${204 - h * 0.4} ${x + 8},204 Z`} fill="#f97316" opacity="0.9" /><path d={`M${x - 4},204 Q${x - 3},${204 - h * 0.4} ${x},${204 - h * 0.55} Q${x + 4},${204 - h * 0.3} ${x + 4},204 Z`} fill="#fde047" /></g>; })}
        <Block x={94} y={190} w={132} h={7} color="#6b7280" lit="bar" />
        <g transform="translate(16 26) scale(0.9)">{pot}<path d={`M${COILS.map((w, j) => `${160 - w},${coilY(j)}`).join(" L")} L${[...COILS].reverse().map((w, j) => `${160 + w},${coilY(6 - j)}`).join(" L")} L200,182 H120 Z`} fill="#ff8a1f" opacity={0.6 * glow} /></g>
        <Tx x={160} y={20} s={t("kiln: about 900 °C", "հնոց՝ մոտ 900 °C", "печь: около 900 °C")} lang={lang} size={12} fill="#c2410c" />
      </g>
    );
  },
};

/* ---------------- grade 4: a pompom ---------------- */

const YARN = ["#ec4899", "#f472b6", "#cf2f7f"];
/** Many strands at once: one path for each of the three shades. */
const Strands = ({ n, at: f, w = 3.5 }: { n: number; at: (j: number) => string; w?: number }) => {
  const all = times(n, f);
  return (
    <g fill="none" strokeLinecap="round">
      <path d={all.join("")} stroke="#8f1750" strokeWidth={w + 1.4} />
      {YARN.map((c, q) => <path key={c} d={all.filter((_, j) => j % 3 === q).join("")} stroke={c} strokeWidth={w} />)}
    </g>
  );
};

const pompom: Mech = {
  title: t("Making a pompom", "Փոմփոնի պատրաստում", "Делаем помпон"),
  caps: [
    t("Cut two identical card rings: 6 cm across the outside, with a 2 cm hole.", "Ստվարաթղթից կտրի՛ր երկու միանման օղակ՝ դրսից 6 սմ, 2 սմ անցքով։", "Вырежи из картона два одинаковых кольца: снаружи 6 см, с отверстием 2 см."),
    t("Put the rings together and wind yarn round them, through the middle hole.", "Օղակները միացրու և դրանց շուրջը մանվածք փաթաթի՛ր՝ մեջտեղի անցքի միջով։", "Сложи кольца вместе и обматывай их пряжей через среднее отверстие."),
    t("Keep winding until the hole is full.", "Փաթաթի՛ր, մինչև անցքը լցվի։", "Обматывай, пока отверстие не заполнится."),
    t("Slide the scissors between the two rings and cut the yarn all round the outer edge.", "Մկրատը մտցրու երկու օղակի միջև և կտրի՛ր մանվածքն ամբողջ արտաքին եզրով։", "Просунь ножницы между двумя кольцами и разрежь пряжу по всему внешнему краю."),
    t("Tie a piece of yarn very tightly between the rings.", "Օղակների միջև մանվածքի կտորը շատ ամուր կապի՛ր։", "Очень туго завяжи кусок пряжи между кольцами."),
    t("Remove the card and fluff up the pompom. Done!", "Հանի՛ր ստվարաթուղթը և փափկեցրու փոմփոնը։ Պատրաստ է։", "Сними картон и распуши помпон. Готово!"),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const cx = 160, cy = 106;
    const polar = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    const ring = (dx: number, dy = 0) => <g transform={`translate(${dx} ${dy})`}><Lit d={`M${cx - 66},${cy} a66,66 0 1 0 132,0 a66,66 0 1 0 -132,0 Z M${cx - 22},${cy} a22,22 0 1 1 44,0 a22,22 0 1 1 -44,0 Z`} fill="#d3b48a" stroke="#7a5630" /></g>;
    if (i === 0) return (
      <g>
        <g transform={`translate(${-76 * (1 - k)} 0)`}><Ground x={162} y={176} r={52} />{ring(3, 3)}</g><g transform={`translate(${76 * (1 - k)} 0)`}>{ring(0)}</g>
        <path d={`M94,28 H226 M94,23 v10 M226,23 v10 M138,${cy} H182 M138,${cy - 4} v8 M182,${cy - 4} v8`} stroke="#334155" strokeWidth="1.5" opacity={k} />
        <Tx x={160} y={204} s={t("6 cm outside, 2 cm hole", "դրսից 6 սմ, անցքը՝ 2 սմ", "снаружи 6 см, отверстие 2 см")} lang={lang} size={12} fill="#57534e" />
      </g>
    );
    if (i < 3) {
      const all = 44, m = i === 1 ? Math.min(1, p / 0.85) * all : all + Math.min(1, p / 0.85) * all * 3, layer = Math.floor(m / all - 0.0001), a = -Math.PI / 2 + (m / all) * TAU;
      const inner = (l: number) => 21 - l * 6.5, outer = (l: number) => 67 + l * 2.5;
      return (
        <g>
          {ring(3, 3)}{ring(0)}
          {times(Math.max(0, layer + 1), (l) => <Strands key={l} n={Math.max(0, Math.min(all, Math.floor(m - l * all)))} w={8.5 - l * 0.4} at={(j) => { const b = -Math.PI / 2 + ((j + l * 0.5) / all) * TAU; return `M${polar(Math.max(2, inner(l)), b)} L${polar(outer(l), b + 0.1)}`; }} />)}
          {k < 0.999 ? <g><Thread d={`M${polar(Math.max(3, inner(layer)), a)} L${polar(78, a + 0.1)} Q${polar(98, a + 0.15)} ${polar(100, a + 0.32)}`} c={YARN[0]} w={4.5} /></g> : null}
          {i === 1 ? <g><Shadow x={282} y={202} r={22} /><Thread d="M282,184 C262,214 240,202 226,206" c={YARN[0]} w={4} /><Ball x={282} y={182} r={22} color={YARN[0]} /><path d="M264,174 q18,-16 34,2 M262,182 q20,-14 40,4 M266,194 q16,-14 34,-2 M272,166 q-8,16 0,34 M284,161 q-10,20 2,42" stroke="#8f1750" strokeOpacity="0.55" strokeWidth="1.500" fill="none" /></g> : null}
        </g>
      );
    }
    if (i === 3) {
      const u = Math.min(1, p / 0.82), a = -Math.PI / 2 + u * TAU, cut = (j: number, n: number) => j / n < u;
      return (
        <g>
          <circle cx={cx} cy={cy} r="66" fill="#d3b48a" />
          <Strands n={110} w={5} at={(j) => { const b = -Math.PI / 2 + (j / 110) * TAU, c = cut(j, 110); return c ? `M${polar(4, b)} Q${polar(48, b)} ${polar(74 + (j * 7) % 9, b + (j % 2 ? 0.07 : -0.07))}` : `M${polar(4, b)} L${polar(74, b)}`; }} />
          <circle cx={cx} cy={cy} r="75" fill="url(#lit-ball)" opacity="0.35" />
          {p < 0.9 ? <Scissors x={cx + 80 * Math.cos(a)} y={cy + 80 * Math.sin(a)} r={(a * 180) / Math.PI + 98} open={0.5 + 0.5 * Math.cos(u * TAU * 12)} s={0.9} /> : null}
        </g>
      );
    }
    if (i === 4) {
      const c = lerp(20, 5, k);
      /* a cut through the middle: every strand runs from the outer gap round a ring and through the hole */
      const strand = (s: number, v: number, q: number) => { const f = (q + 0.5) / 9, out = 16 + 34 * f; return `M${cx + s * 4},${cy - v * (68 + 4 * f)} C${cx + s * out},${cy - v * 74} ${cx + s * (out + 8)},${cy - v * 30} ${cx + s * (14 + 12 * f)},${cy - v * lerp(17, 8, k) * (1 - f * 0.4)} Q${cx + s * 7},${cy - v * c * (1 - f) * 0.9} ${cx},${cy - v * c * (1 - f)}`; };
      return (
        <g>
          <Ground x={160} y={188} r={52} />
          <Strands n={36} w={4.5} at={(j) => strand(j % 2 ? 1 : -1, j % 4 < 2 ? 1 : -1, Math.floor(j / 4))} />
          {[-1, 1].map((s) => [cy - 68, cy + 21].map((y) => <Block key={`${s}${y}`} x={cx + s * 8 - 3.5} y={y} w={7} h={47} rx={1.5} color="#d3b48a" lit="rod" stroke="#7a5630" />))}
          <Thread d={`M${cx - 3},${cy - c - 3} V${cy + c + 3} M${cx + 3},${cy - c - 3} V${cy + c + 3} M${cx},${cy - c - 4} L${lerp(154, 146, k)},14 M${cx},${cy - c - 4} L${lerp(166, 176, k)},12`} c="#7c3aed" w={3.5} />
          <Ball x={cx} y={cy - c - 3} r={4.5} color="#7c3aed" />
          <Tx x={258} y={46} s={t("side view", "կողքից", "вид сбоку")} lang={lang} size={11} fill="#57534e" />
          <Tx x={266} y={110} s={t("tie|tightly!", "կապի՛ր|ամուր", "завяжи|туго!")} lang={lang} size={12} fill="#7c3aed" /><path d="M232,108 H168" stroke="#7c3aed" />
        </g>
      );
    }
    const off = seg(p, 0, 0.25), r = lerp(58, 78, seg(p, 0.2, 0.5));
    return (
      <g>
        <Ground x={160} y={186} r={60} />
        <circle cx={cx} cy={cy} r={r * 0.8} fill="#a81d62" />
        <Strands n={300} w={3.8} at={(j) => { const b = j * 2.399963, d = Math.sqrt((300 - j) / 300), r1 = r * d * (0.95 + ((j * 31) % 17) / 170), wig = ((j * 7) % 5 - 2) * 0.05; return `M${polar(r1 * 0.78, b)} L${polar(r1, b + wig)}`; }} />
        <circle cx={cx} cy={cy} r={r * 0.86} fill="url(#lit-ball)" opacity="0.55" />
        {off < 1 ? <g opacity={1 - off}>{[-1, 1].map((s) => <Block key={s} x={cx + s * (10 + 120 * off) - 4} y={40} w={8} h={132} rx={2} color="#d3b48a" lit="rod" stroke="#7a5630" />)}</g> : null}
        <Done lang={lang} o={seg(p, 0.7, 0.1)} y={212} />
      </g>
    );
  },
};

/* ---------------- grade 5: making a cutting board ---------------- */

const PLANK = "#e6bd86", PLANK_L = "#a8703a";
const boardPath = (r: number, dy = 0) => `M${60 + r},${50 + dy} H${260 - r} Q260,${50 + dy} 260,${50 + r + dy} V${160 - r + dy} Q260,${160 + dy} ${260 - r},${160 + dy} H${60 + r} Q60,${160 + dy} 60,${160 - r + dy} V${50 + r + dy} Q60,${50 + dy} ${60 + r},${50 + dy} Z`;

const board: Mech = {
  title: t("Making a cutting board", "Կտրատելու տախտակի պատրաստում", "Делаем разделочную доску"),
  caps: [
    t("Check the board for cracks, then mark out the outline, the rounded corners and the hole with a ruler, set square and template.", "Ստուգի՛ր տախտակը ճաքերի համար, հետո քանոնով, անկյունակով և կաղապարով գծանշի՛ր ուրվագիծը, կլորացված անկյունները և անցքը։", "Проверь доску на трещины, потом линейкой, угольником и шаблоном разметь контур, скруглённые углы и отверстие."),
    t("Fix the board in the vice and saw along the outline.", "Տախտակն ամրացրու մամլակում և սղոցի՛ր ուրվագծով։", "Зажми доску в тисках и выпили по контуру."),
    t("Mark the centre of the hole and drill it, wearing safety glasses.", "Նշի՛ր անցքի կենտրոնը և ծակի՛ր այն՝ պաշտպանիչ ակնոցով։", "Отметь центр отверстия и просверли его в защитных очках."),
    t("Smooth the edges with a file, working towards the corners.", "Եզրերը հարթեցրու խարտոցով՝ շարժվելով դեպի անկյունները։", "Обработай края напильником, двигаясь к углам."),
    t("Sand along the grain, first with coarse sandpaper, then with fine. Brush the dust away.", "Հղկի՛ր շերտերի ուղղությամբ՝ սկզբում խոշորահատիկ, հետո մանրահատիկ հղկաթղթով։ Փոշին մաքրի՛ր խոզանակով։", "Шлифуй вдоль волокон сначала крупной шкуркой, потом мелкой. Смети пыль щёткой."),
    t("Rub in a thin layer of food-safe oil, wait a few hours and wipe off the rest. No varnish or paint on a board that touches food!", "Քսի՛ր սննդի համար անվտանգ յուղի բարակ շերտ, մի քանի ժամ սպասի՛ր և սրբի՛ր մնացածը։ Սննդի հետ շփվող տախտակին՝ ոչ լաք, ոչ ներկ։", "Вотри тонкий слой пищевого масла, подожди несколько часов и вытри остаток. Никакого лака и краски на доске для еды!"),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const r = i < 3 ? 3 : i === 3 ? lerp(3, 16, k) : 16, sawn = i === 1 ? seg(p, 0, 0.62) : i > 1 ? 1 : 0, off = i === 1 ? seg(p, 0.64, 0.14) : 0;
    const oil = i === 5 ? seg(p, 0, 0.7) : 0, rough = i < 4 ? 1 : i === 4 ? 1 - seg(p, 0.05, 0.6) : 0;
    const hole = i > 2 || (i === 2 && p > 0.6);
    const hp = "M247,105 a7,7 0 1 0 -14,0 a7,7 0 1 0 14,0 Z";
    const shape = boardPath(r) + (hole ? hp : "");
    const plank = "M36,36 H284 V174 H36 Z", x = 284 - 24;
    const grain = (
      <g fill="none" stroke={PLANK_L} strokeWidth="1">
        {times(9, (j) => <path key={j} d={`M30,${42 + j * 15.500} C100,${36 + j * 15.500 - (4 - j)} 190,${50 + j * 15.500 + (4 - j) * 2} 292,${42 + j * 15.500}`} strokeOpacity="0.6" />)}
        <path d="M96,104 q22,-11 44,0 q-22,11 -44,0 M86,104 q32,-19 66,0 q-34,19 -66,0" strokeOpacity="0.7" /><ellipse cx="118" cy="104" rx="8" ry="3.500" fill="#8a5a2b" />
      </g>
    );
    return (
      <g>
        <rect width="320" height="220" fill="#d5dbe1" /><rect width="320" height="220" fill="url(#lit-face)" opacity="0.4" />
        <defs><clipPath id={`tech-plank${i}`}><path d={i === 0 || (i === 1 && !off) ? plank : shape} clipRule="evenodd" /></clipPath><clipPath id={`tech-oil${i}`}><rect x="50" y="40" width={210 * oil} height="130" /></clipPath></defs>
        {i < 2 ? (
          <g>
            <path d={off ? boardPath(3) : plank} transform="translate(3 7)" fill="#0f172a" opacity="0.25" />
            <Lit d={off ? boardPath(3) : plank} fill={PLANK} stroke={PLANK_L} />
          </g>
        ) : <g><path d={boardPath(r, 8)} transform="translate(3 3)" fill="#0f172a" opacity="0.25" /><Lit d={boardPath(r, 7)} fill="#a8703a" stroke="#6b4423" /><Lit d={shape} fill={PLANK} stroke={PLANK_L} /></g>}
        <g clipPath={`url(#tech-plank${i})`}>
          {grain}
          <path d={times(26, (j) => `M${50 + (j * 47) % 210},${52 + (j * 29) % 108} l${5 + (j % 3) * 3},${(j % 5) - 2}`).join(" ")} stroke="#7a4d22" strokeWidth="1.1" opacity={0.6 * rough} />
          {oil > 0 ? <path d={shape} fill="#8a4a14" fillRule="evenodd" opacity="0.42" clipPath={`url(#tech-oil${i})`} /> : null}
        </g>
        {off ? <g opacity={1 - off * 0.9}><path d={`${plank} ${boardPath(3)}`} fillRule="evenodd" fill={PLANK} stroke={PLANK_L} transform={`translate(0 ${26 * off})`} /></g> : null}
        {i < 3 ? <g opacity={i === 0 ? seg(p, 0.62, 0.12) : hole ? 0 : 1} stroke="#1f2937" strokeWidth="1.2"><path d="M232,105 H248 M240,97 V113" /><circle cx="240" cy="105" r="7" fill="none" strokeDasharray="3 2" /></g> : null}
        {i === 0 ? (
          <g>
            <path d={boardPath(16)} fill="none" stroke="#1f2937" strokeWidth="1.8" pathLength={1} strokeDasharray={`${seg(p, 0, 0.62)} 1`} />
            <g opacity="0.92"><Lit d="M42,178 H286 V198 H42 Z" fill="#fde68a" stroke="#a16207" /><path d={times(41, (j) => `M${46 + j * 5.8},178 v${j % 5 ? 5 : 9}`).join(" ")} stroke="#713f12" strokeWidth="0.8" /></g>
            <Lit d="M8,196 V60 L48,60 L48,72 H22 V196 Z" fill="#94a3b8" stroke="#475569" />
            {(() => { const u = seg(p, 0, 0.62), q: Pt = u < 0.37 ? [lerp(76, 260, u / 0.37), 50] : u < 0.5 ? [260, lerp(50, 160, (u - 0.37) / 0.13)] : u < 0.85 ? [lerp(260, 60, (u - 0.5) / 0.35), 160] : [60, lerp(160, 50, (u - 0.85) / 0.15)]; return <Pencil x={q[0]} y={q[1]} r={-38} />; })()}
          </g>
        ) : null}
        {i === 1 ? (
          <g>
            <path d={boardPath(3)} fill="none" stroke="#1f2937" strokeDasharray="5 3" opacity={1 - off} />
            <path d={`M${x},36 V${36 + 138 * sawn}`} stroke="#3b2410" strokeWidth="2.6" opacity={1 - off} />
            {times(10, (j) => <circle key={j} cx={x - 8 + (j * 13) % 18} cy={36 + 138 * sawn * ((j + 1) / 11)} r="1.3" fill="#f7deb4" opacity={1 - off} />)}
            {[70, 120].map((y) => <g key={y}><Block x={10} y={y - 9} w={36} h={26} rx={3} color="#2563a8" lit="bar" stroke="#1e3a5f" /><Block x={0} y={y} w={12} h={8} color="#cbd5e1" lit="bar" /></g>)}
            {off < 1 ? (
              /* 5 strokes to and fro along the cut */
              <g transform={`translate(${x} ${36 + 138 * sawn + 14 * Math.sin(sawn * TAU * 5)})`} opacity={1 - off}>
                <Lit d="M0,-66 L0,34 L26,40 L10,-66 Z" fill="#cbd5e1" stroke="#475569" /><path d={`M0,-66 ${times(20, (j) => `L-3,${-63.500 + j * 5} L0,${-61 + j * 5}`).join(" ")}`} fill="#94a3b8" stroke="#475569" strokeWidth="0.7" />
                <Lit d="M-3,34 L28,38 L30,72 Q14,80 0,70 Z M6,46 L10,62 Q16,66 21,62 L20,47 Z" fill="#a9561f" stroke="#5b2508" />
              </g>
            ) : null}
          </g>
        ) : null}
        {i === 2 ? (() => {
          const near = seg(p, 0, 0.2), away = seg(p, 0.7, 0.14), on = p > 0.18 && p < 0.7;
          return (
            <g>
              {on ? times(9, (j) => { const u = frac(p * 6 + j / 9), a = j * 2.4; return <path key={j} d={`M${240 + Math.cos(a) * (9 + 18 * u)},${105 + Math.sin(a) * (7 + 14 * u)} q3,-4 5,0 t4,1`} stroke="#f3d3a0" strokeWidth="2" fill="none" opacity={1 - u * 0.7} />; }) : null}
              {/* the drill leans over the hole: bit, chuck, body, handle */}
              <g transform={`translate(${240 - 46 * (1 - near + away)} ${105 - 40 * (1 - near + away)}) rotate(38)`}>
                <Block x={-3.5} y={-34} w={7} h={34} color="#94a3b8" lit="rod" /><path d="M-3.500,0 L0,5 L3.500,0 Z" fill="#475569" />
                <path d={times(5, (j) => { const y = -6 - 7 * j; return `M-3.5,${y} l7,${-5 + 3 * Math.sin((on ? p : 0) * TAU * 12 + j)}`; }).join(" ")} stroke="#334155" strokeWidth="1.5" />
                <Lit d="M-7,-34 L-10,-50 H10 L7,-34 Z" fill="#334155" lit="rod" /><Lit d="M-15,-50 Q-17,-108 -10,-114 H12 Q18,-104 15,-50 Z" fill="#16a34a" lit="rod" stroke="#14532d" />
                <Lit d="M13,-90 L56,-96 Q62,-86 58,-76 L14,-70 Z" fill="#1f2937" lit="bar" /><Lit d="M52,-102 H76 V-68 H54 Z" fill="#16a34a" stroke="#14532d" />
              </g>
            </g>
          );
        })() : null}
        {i === 3 ? (() => {
          const u = Math.min(1, p / 0.75), s = 16 * Math.sin(u * TAU * 5), fx = lerp(90, 236, u);
          return (
            <g transform={`translate(${fx + s} 164) rotate(${lerp(0, -26, seg(u, 0.7, 0.3))})`}>
              <Block x={-58} y={-3} w={96} h={12} rx={1} color="#8995a5" lit="bar" stroke="#334155" /><path d={times(18, (j) => `M${-56 + j * 5},-3 l5,12 M${-51 + j * 5},-3 l-5,12`).join(" ")} stroke="#334155" strokeOpacity="0.5" strokeWidth="0.8" />
              <Block x={-108} y={-5} w={48} h={16} rx={7} color="#b45f22" lit="bar" stroke="#5b2508" /><Block x={-64} y={-4} w={6} h={14} color="#cbd5e1" lit="bar" />
            </g>
          );
        })() : null}
        {i === 4 ? (() => {
          const second = p >= 0.36, x0 = 160 + 66 * Math.sin((p / 0.72) * TAU * 3), brush = seg(p, 0.74, 0.2);
          return (
            <g>
              {times(22, (j) => { const dx = 66 + (j * 43) % 184; return <circle key={j} cx={dx + (brush * 250 > dx - 50 ? 260 : 0)} cy={56 + (j * 31) % 98} r={1.2 + (j % 3) * 0.5} fill="#fbeacb" opacity={Math.min(1, p * 4)} />; })}
              {p < 0.74 ? (
                <g transform={`translate(${x0} 104)`}>
                  <rect x="-33" y="-19" width="72" height="46" rx="3" fill="#0f172a" opacity="0.25" />
                  <Block x={-36} y={-22} w={72} h={44} rx={3} color={second ? "#ead9b5" : "#a86f3d"} stroke="#5b3716" /><path d={times(second ? 60 : 34, (j) => `M${-32 + (j * 23) % 64},${-18 + (j * 13) % 37} h0`).join(" ")} stroke="#3b2410" strokeOpacity="0.45" strokeWidth={second ? 1 : 2.2} strokeLinecap="round" />
                  <Tx x={0} y={4} s={second ? t("fine", "մանր", "мелкая") : t("coarse", "խոշոր", "крупная")} lang={lang} size={12} fill="#292524" />
                </g>
              ) : <g transform={`translate(${lerp(50, 292, brush)} 104) rotate(10)`}><Block x={-7} y={-52} w={14} h={104} rx={4} color="#b45f22" lit="rod" stroke="#5b2508" /><path d={times(18, (j) => `M7,${-49 + j * 5.8} l12,${(j % 3) - 1}`).join(" ")} stroke="#3b2410" strokeWidth="2" /></g>}
            </g>
          );
        })() : null}
        {i === 5 ? (
          <g>
            {oil < 1 ? (
              <g transform={`translate(${50 + 210 * oil} ${105 + 38 * Math.sin(oil * TAU * 3)})`}>
                <Lit d="M-26,-16 Q-10,-26 6,-20 Q24,-24 28,-6 Q32,14 16,20 Q-4,26 -20,20 Q-34,6 -26,-16 Z" fill="#f4ecd8" stroke="#a08c62" /><path d="M-18,-10 q14,8 34,-2 M-20,6 q16,8 36,0" stroke="#a08c62" fill="none" />
                <Hand x={4} y={20} r={12} s={0.9} c="#2563eb" />
              </g>
            ) : <path d="M80,64 L112,150 M92,62 L120,136" stroke="#fff" strokeWidth="4" strokeOpacity="0.3" strokeLinecap="round" />}
            <Done lang={lang} o={seg(p, 0.72, 0.1)} />
          </g>
        ) : null}
      </g>
    );
  },
};

/* ---------------- grade 5: how a sewing machine makes a lockstitch ---------------- */

const UP = "#dc2626", LOW = "#2563eb";

const lockstitch: Mech = {
  title: t("How a sewing machine locks a stitch", "Ինչպես է կարի մեքենան կապում կարը", "Как швейная машина делает челночный стежок"),
  hint: t("A cut through the fabric: the red upper thread comes from the spool, the blue lower thread from the bobbin.", "Կտրվածք գործվածքի միջով․ կարմիր վերին թելը գալիս է կոճից, կապույտ ստորինը՝ մասրայից։", "Разрез через ткань: красная верхняя нить идёт с катушки, синяя нижняя — со шпульки."),
  caps: [
    t("The needle goes down through the fabric, carrying the upper thread.", "Ասեղն իջնում է գործվածքի միջով՝ իր հետ տանելով վերին թելը։", "Игла опускается сквозь ткань и несёт верхнюю нить."),
    t("As the needle starts to rise, the thread makes a little loop under the fabric, and the turning hook catches it.", "Երբ ասեղը սկսում է բարձրանալ, թելը գործվածքի տակ փոքրիկ օղակ է կազմում, և պտտվող կեռիկը բռնում է այն։", "Когда игла начинает подниматься, нить образует под тканью маленькую петлю, и вращающийся крючок подхватывает её."),
    t("The hook carries the loop right round the bobbin, so the loop wraps the lower thread.", "Կեռիկն օղակը տանում է մասրայի շուրջը, և օղակը փաթաթվում է ստորին թելին։", "Крючок обводит петлю вокруг шпульки, и петля охватывает нижнюю нить."),
    t("The upper thread is pulled tight. The two threads lock together in the middle of the fabric.", "Վերին թելը ձգվում է։ Երկու թելերը կապվում են իրար գործվածքի մեջտեղում։", "Верхнюю нить затягивают. Две нити переплетаются в середине ткани."),
    t("The feed dogs move the fabric on by one stitch, and it all happens again, hundreds of times a minute.", "Տեղափոխիչը գործվածքն առաջ է տանում մեկ կարի չափով, և ամեն ինչ կրկնվում է՝ րոպեում հարյուրավոր անգամներ։", "Зубчатая рейка продвигает ткань на один стежок, и всё повторяется сотни раз в минуту."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const BX = 160, BY = 164, HR = 27;
    const tipY = [lerp(44, 148, k), lerp(148, 138, seg(p, 0, 0.4)), lerp(138, 44, k), 44, 44][i], ey = tipY - 9;
    const hook = [-200, lerp(-200, -90, seg(p, 0.15, 0.6)), lerp(-90, 250, k), lerp(250, 470, k), lerp(110, 160, k)][i]; 
    const move = i === 4 ? seg(p, 0.15, 0.42) : 0;
    const dogUp = i === 4 ? seg(p, 0, 0.14) - seg(p, 0.6, 0.12) : 0, dogX = i === 4 ? -40 * (move - seg(p, 0.74, 0.22)) : 0;
    const polar = (r: number, a: number): Pt => [BX + r * Math.cos((a * Math.PI) / 180), BY + r * Math.sin((a * Math.PI) / 180)];
    const H = polar(HR - 1, hook), last = i < 4 ? 120 : 160;
    const holes = times(6, (j) => last - 200 + j * 40);
    /* both threads dive into each hole and hook round one another half-way through the cloth */
    const seam = (y: number, m: number) => `M-60,${y} ${holes.map((x) => `H${x - 5} Q${x - 0.5},${y} ${x - 0.5},${m} Q${x + 0.5},${y} ${x + 5},${y}`).join(" ")}`;
    const tight = seg(p, 0, 0.7), yb = i === 3 ? lerp(136, 98, tight) : 98;
    return (
      <g>
        <rect width="320" height="220" fill="#eef1f5" />
        {/* presser foot behind the needle, needle plate and feed dogs under the cloth */}
        <Block x={183} y={0} w={10} h={76} color="#94a3b8" lit="rod" /><Lit d="M122,85 L112,76 H140 L152,70 H194 V85 Z" fill="#b8c4d2" stroke="#475569" />
        {[[0, 48], [112, 38], [170, 36], [270, 50]].map(([x, w]) => <Block key={x} x={x} y={111} w={w} h={7} color="#94a3b8" lit="bar" />)}
        {/* the teeth carry the cloth exactly one stitch, drop and come back */}
        {[100, 258].map((x) => <g key={x} transform={`translate(${x + dogX} ${113 - 6 * dogUp})`}><Lit d={`M-10,14 V0 ${times(5, (j) => `L${-8 + j * 4},-1 L${-6 + j * 4},4`).join(" ")} L10,14 Z`} fill="#64748b" stroke="#334155" /></g>)}
        <g transform={`translate(${-40 * move} 0)`}>
          <ClothCut x={-20} y={88} w={400} h={9} c="#f5d58c" /><ClothCut x={-20} y={97} w={400} h={9} c="#a9d6b2" />
          <Thread d={seam(86.5, 99)} c={UP} w={2.8} /><Thread d={seam(107.5, 95)} c={LOW} w={2.8} />
        </g>
        {/* the far strand of the loop goes behind the bobbin */}
        {i === 2 ? <Thread d={`M156,86 V108 L${H}`} c={UP} w={2.6} /> : null}
        <circle cx={BX} cy={BY} r="17" fill="#cbd5e1" /><circle cx={BX} cy={BY} r="17" fill="url(#lit-face)" stroke="#475569" />
        <circle cx={BX} cy={BY} r="13" fill={LOW} /><path d={times(4, (j) => `M${BX + 5 + j * 2.4},${BY} a${5 + j * 2.4},${5 + j * 2.4} 0 1 1 -0.100,-0.500`).join(" ")} stroke="#93c5fd" strokeWidth="0.9" fill="none" /><Ball x={BX} y={BY} r={4} color="#94a3b8" />
        {/* the rotary hook */}
        <path d={`M${polar(HR + 1, hook - 225)} A${HR + 1},${HR + 1} 0 1 1 ${polar(HR + 1, hook - 14)}`} fill="none" stroke="#334155" strokeWidth="6.500" /><path d={`M${polar(HR + 1.5, hook - 225)} A${HR + 1.5},${HR + 1.5} 0 1 1 ${polar(HR + 1.5, hook - 14)}`} fill="none" stroke="#a5b2c2" strokeWidth="2.500" />
        <path d={`M${polar(HR + 4.3, hook - 16)} Q${polar(HR + 5, hook - 5)} ${polar(HR - 1, hook + 8)} Q${polar(HR - 1.5, hook - 4)} ${polar(HR - 2.3, hook - 16)} Z`} fill="#334155" stroke="#1e293b" />
        {/* the lower thread */}
        <Thread d={i === 3 ? `M125,107.500 H${lerp(130, 155, tight)} Q160,${107.5 - 10 * tight} 160,${lerp(112, 97, tight)} Q161,108 164,116 Q168,132 ${BX + 6},${BY - 12}` : `M${last - 40 * move + 5},107.500 H${lerp(134, 126, move)} Q150,110 ${BX + 6},${BY - 12}`} c={LOW} w={2.6} />
        {/* the upper thread */}
        {i === 0 ? <Thread d={ey > 86 ? `M125,86.500 H156 V${ey} H164 V-6` : `M125,86.500 L160,${ey} L164,${ey - 10} V-6`} c={UP} w={2.6} /> : null}
        {i === 1 ? <Thread d={`M125,86.500 H156 V108 C${156 - 1},${ey - 14} ${156 - 14 * seg(p, 0, 0.4)},${ey - 8} 158,${ey + 3} Q162,${ey + 4} 164,${ey - 4} V-6`} c={UP} w={2.6} /> : null}
        {i === 2 ? <g><Thread d={`M${H} L163,108 V86 L161,${Math.min(86, ey)} L164,${Math.min(80, ey - 10)} V-6`} c={UP} w={2.6} /><Thread d="M125,86.500 H152 Q156,86.500 156,92 V108" c={UP} w={2.6} /></g> : null}
        {i === 3 ? <Thread d={`M125,86.500 H151 Q157,86.500 ${157},94 C${157 - 12 * (1 - tight)},${yb} 158,${yb + 1} 160,${yb + 1} C162,${yb + 1} ${163 + 12 * (1 - tight)},${yb} 163,94 Q163,86 162,80 L160,${ey} L164,${ey - 10} V-6`} c={UP} w={2.6} /> : null}
        {i === 4 ? <Thread d={`M${165 - 40 * move},86.500 L160,${ey} L164,${ey - 10} V-6`} c={UP} w={2.6} /> : null}
        <g>
          <Lit d={`M156.500,-60 H163.500 V${tipY - 10} L160,${tipY} L156.500,${tipY - 10} Z`} fill="#b9c5d3" lit="rod" stroke="#475569" sw={0.8} />
          <ellipse cx="160" cy={ey - 3} rx="1.500" ry="3.500" fill="#1e293b" />
          {ey - 3 < 86 || i < 2 ? <path d={`M160,${ey - 3} L164,${ey - 8}`} stroke={UP} strokeWidth="2.4" strokeLinecap="round" /> : null}
        </g>
        {i === 3 ? <Arrow d={`M204,${lerp(62, 44, tight)} V${lerp(34, 14, tight)}`} c="#b91c1c" /> : null}
        {i === 4 ? <Arrow d="M126,136 H60" c="#475569" /> : null}
        <Tx x={312} y={80} s={t("fabric", "գործվածք", "ткань")} lang={lang} size={11} fill="#a16207" anchor="end" />
        <Tx x={200} y={206} s={t("bobbin", "մասրա", "шпулька")} lang={lang} size={11} fill={LOW} anchor="start" /><path d="M197,202 L174,176" stroke={LOW} />
      </g>
    );
  },
};

/* ---------------- grade 6: hanging a picture with a wall plug ---------------- */

const PLUG = "#f2b90c", HY = 108;

const wallplug: Mech = {
  title: t("Hanging a picture with a wall plug", "Նկարի կախում դյուբելով", "Вешаем картину на дюбель"),
  hint: t("A cut through the wall, seen from the side.", "Պատի կտրվածք՝ կողքից տեսքով։", "Разрез стены, вид сбоку."),
  caps: [
    t("Before drilling, run a detector over the wall: hidden pipes and electric cables must not be hit. Then mark the spot with a pencil.", "Ծակելուց առաջ դետեկտորն անցկացրու պատի վրայով․ չի կարելի դիպչել թաքնված խողովակներին և էլեկտրական մալուխներին։ Հետո տեղը նշի՛ր մատիտով։", "Перед сверлением проведи детектором по стене: нельзя попасть в скрытые трубы и электрические кабели. Потом отметь место карандашом."),
    t("With an adult, drill a hole as wide as the plug and a little deeper than it, wearing safety glasses.", "Մեծահասակի հետ պաշտպանիչ ակնոցով ծակի՛ր դյուբելի լայնությամբ և դրանից մի փոքր ավելի խորն անցք։", "Вместе со взрослым, в защитных очках, просверли отверстие шириной с дюбель и чуть глубже его."),
    t("Blow out the dust and push the plastic plug in until it is level with the wall. Tap it gently with a hammer if needed.", "Մաքրի՛ր փոշին և պլաստմասե դյուբելը մտցրու այնքան, որ պատի հետ հավասարվի։ Անհրաժեշտության դեպքում մուրճով թեթև խփի՛ր։", "Выдуй пыль и вставь пластиковый дюбель вровень со стеной. Если нужно, слегка постучи молотком."),
    t("Turn the screw in. As it goes deeper it pushes the plug apart, and the plug presses hard against the wall of the hole.", "Պտուտակը պտտելով մտցրու։ Որքան խորն է մտնում, այնքան լայնացնում է դյուբելը, և դյուբելն ուժեղ սեղմվում է անցքի պատերին։", "Вкручивай шуруп. Чем глубже он входит, тем сильнее распирает дюбель, и тот плотно прижимается к стенкам отверстия."),
    t("Leave the head sticking out a few millimetres and hang the picture. Check it with a spirit level.", "Գլխիկը թող մի քանի միլիմետր դուրս մնա և կախի՛ր նկարը։ Ստուգի՛ր հարթաչափով։", "Оставь шляпку выступать на несколько миллиметров и повесь картину. Проверь уровнем."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    if (i === 4) {
      const down = seg(p, 0, 0.3), s = Math.max(0, p - 0.25), tilt = p < 0.25 ? 9 : 9 * Math.exp(-7 * s) * Math.cos(s * 34);
      return (
        <g>
          <rect width="320" height="220" fill="#efe6d8" /><path d={times(14, (j) => `M${12 + j * 24},0 V220`).join(" ")} stroke="#e2d5c0" strokeWidth="8" />
          <g transform={`translate(${26 * (1 - down)} ${40 * (1 - down)}) rotate(${tilt} 160 40)`}>
            <path d="M92,92 H232 V200 H92 Z" transform="translate(5 7)" fill="#0f172a" opacity="0.2" />
            <path d="M112,92 L160,38 L208,92" fill="none" stroke="#475569" strokeWidth="1.8" />
            <Lit d="M88,90 H232 V200 H88 Z M100,102 V188 H220 V102 Z" fill="#8a5a2b" stroke="#4a2c14" /><path d="M88,90 L100,102 M232,90 L220,102 M88,200 L100,188 M232,200 L220,188" stroke="#4a2c14" />
            <rect x="100" y="102" width="120" height="86" fill="url(#mat-sky)" /><Ball x={198} y={120} r={7} color="#fbbf24" />
            <path d="M100,164 L134,122 L148,140 L166,114 L220,166 V188 H100 Z" fill="#7189a8" /><path d="M134,122 L125,134 L133,131 L140,137 L143,134 Z M166,114 L155,129 L164,126 L173,132 L182,129 Z" fill="#fff" /><path d="M100,170 Q150,152 220,170 V188 H100 Z" fill="#5fa04e" />
            <Block x={128} y={77} w={64} h={13} rx={3} color="#f2b90c" lit="bar" stroke="#a16207" /><rect x="146" y="79.500" width="28" height="8" rx="4" fill="#c6f29a" stroke="#4d7c0f" strokeWidth="0.8" /><path d="M154.500,79.500 v8 M165.500,79.500 v8" stroke="#1f2937" />
            {/* the bubble runs to the higher end */}
            <ellipse cx={160 - Math.max(-9, Math.min(9, tilt * 2))} cy="83" rx="4" ry="2.600" fill="#f7ffe9" stroke="#4d7c0f" strokeWidth="0.8" />
          </g>
          <ellipse cx="163" cy="42" rx="8" ry="7" fill="#0f172a" opacity="0.2" /><Ball x={160} y={37} r={7} color="#94a3b8" /><path d="M156,37 h8 M160,33 v8" stroke="#334155" strokeWidth="1.8" />
        </g>
      );
    }
    const depth = i === 0 ? 0 : i === 1 ? 72 * seg(p, 0.08, 0.5) : 72;
    const tip = i === 3 ? lerp(142, 86, k) : 200, grip = i === 3 ? Math.min(1, Math.max(0, (126 - tip) / 34)) : 0;
    const dy = lerp(28, 190, seg(p, 0, 0.55)), away = i === 0 ? seg(p, 0.56, 0.14) : 0, danger = away === 0 && (Math.abs(dy - 44) < 22 || Math.abs(dy - 176) < 24);
    const taps = seg(p, 0.5, 0.05) + seg(p, 0.64, 0.05), plugX = i === 2 ? 78 + lerp(130, 12, seg(p, 0.2, 0.24)) - 6 * taps : 78;
    const swing = p > 0.42 && i === 2 ? 26 * (1 - seg(p, 0.45, 0.05) + seg(p, 0.55, 0.05) - seg(p, 0.6, 0.05) + seg(p, 0.7, 0.08)) : 0;
    return (
      <g>
        <rect width="320" height="220" fill="#f7f3ea" /><rect x="140" y="204" width="180" height="16" fill="url(#mat-wood)" />
        <defs><clipPath id="tech-wall"><rect width="130" height="220" /></clipPath></defs>
        <rect width="130" height="220" fill="#cfc8bd" />
        <g clipPath="url(#tech-wall)">
          {times(7, (r) => times(3, (c) => { const x = -44 + c * 66 + (r % 2) * 33, y = -5 + r * 33; return <g key={`${r}${c}`}><Block x={x} y={y} w={62} h={28} rx={1} color={(r * 2 + c) % 3 ? "#b9603f" : "#a9522f"} /><path d={`M${x + 8},${y + 8} h3 M${x + 26},${y + 19} h4 M${x + 44},${y + 10} h3 M${x + 52},${y + 22} h2`} stroke="#6f2f1a" strokeWidth="1.6" strokeLinecap="round" /></g>; }))}
        </g>
        <Block x={130} y={0} w={10} h={220} color="#ece7dc" lit="rod" stroke="#b9b0a0" />
        <circle cx="104" cy="44" r="11" fill="#cfc8bd" /><Ball x={104} y={44} r={8} color="#e5e7eb" /><Ball x={101} y={42} r={2.6} color="#b45309" /><Ball x={107} y={42} r={2.6} color="#1d4ed8" /><Ball x={104} y={47} r={2.6} color="#ca8a04" />
        <circle cx="98" cy="176" r="15" fill="#cfc8bd" /><circle cx="98" cy="176" r="12" fill="#b87333" stroke="#6b3d14" /><circle cx="98" cy="176" r="8.500" fill="url(#mat-water)" />
        {depth > 0 ? <g><rect x={141 - depth} y={HY - 7} width={depth} height="14" fill="#3f2a20" /><path d={`M${141 - depth},${HY - 7} l-5,7 l5,7 Z`} fill="#3f2a20" /></g> : null}
        {i === 0 ? (
          <g>
            <g transform={`translate(${190 * away} ${dy})`}>
              <Block x={143} y={-26} w={24} h={52} rx={6} color="#334155" lit="bar" stroke="#0f172a" /><rect x="149" y="-20" width="12" height="16" rx="2" fill={danger ? "#fecaca" : "#bbf7d0"} /><Ball x={155} y={8} r={5} color={danger ? "#ef4444" : "#22c55e"} />
              {danger ? <g><Glow x={155} y={8} r={14} /><path d="M172,-12 q8,12 0,24 M180,-17 q11,17 0,34" stroke="#ef4444" strokeWidth="2.5" fill="none" strokeLinecap="round" /></g> : null}
              <Limb d="M176,26 C190,20 214,30 330,64" w={22} /><Limb d="M184,22 C174,16 170,10 165,12" w={8} /><Limb d="M184,30 C174,30 170,26 165,26" w={8} />
            </g>
            {p > 0.66 ? <Pencil x={lerp(200, 141, seg(p, 0.66, 0.1))} y={HY} r={-14} /> : null}
            {p > 0.76 ? <path d={`M134,${HY - 6} l12,12 M146,${HY - 6} l-12,12`} stroke="#1f2937" strokeWidth="2.4" /> : null}
          </g>
        ) : null}
        {i === 1 ? (
          <g transform={`translate(${140 - depth + 96 * seg(p, 0.64, 0.14)} ${HY})`}>
            <path d="M0,0 L6,-6.500 H92 V6.500 H6 Z" fill="url(#mat-metal)" stroke="#475569" />
            {/* the twist runs back along the bit and carries the dust out */}
            {times(8, (j) => { const x = 8 + ((j + (p < 0.62 ? frac(p * 24) : 0)) % 8) * 10; return <path key={j} d={`M${x},-6.500 q7,4 7,13`} stroke="#475569" strokeWidth="2.6" fill="none" />; })}
            <Lit d="M88,-8 L104,-12 V12 L88,8 Z" fill="#334155" lit="bar" /><Lit d="M104,-17 H168 Q180,-14 180,0 V17 H104 Z" fill="#15803d" lit="bar" stroke="#14532d" />
            <Lit d="M146,14 L176,14 L186,66 H158 Z" fill="#1f2937" lit="rod" /><Lit d="M142,18 q-8,8 4,18 l5,-3 Z" fill="#f97316" />
          </g>
        ) : null}
        {i === 1 && p > 0.1 && p < 0.62 ? times(9, (j) => { const u = frac(p * 5 + j / 9); return <circle key={j} cx={141 + (6 + (j % 4) * 5) * u} cy={HY + 8 + 90 * u * u} r={1.3 + (j % 3) * 0.6} fill="#b9603f" />; }) : null}
        {i === 1 ? <ellipse cx="154" cy="206" rx={16 * seg(p, 0.15, 0.5)} ry={4 * seg(p, 0.15, 0.5)} fill="#b9603f" /> : i > 1 ? <ellipse cx="154" cy="206" rx="16" ry="4" fill="#b9603f" /> : null}
        {i === 2 && p < 0.2 ? times(8, (j) => { const u = p / 0.2; return <circle key={j} cx={130 + (30 + j * 7) * u} cy={HY + ((j * 7) % 9 - 4) * (1 + 3 * u)} r={1.5 + 3 * u} fill="#c9a08c" opacity={0.7 * (1 - u)} />; }) : null}
        {i > 1 ? (
          <g transform={`translate(${plugX} ${HY})`}>
            {/* two halves joined at the collar; the screw drives them apart */}
            {[-1, 1].map((s) => <Lit key={s} d={`M62,${s * 1} H0 L${-1 + 0},${s * (1 + 2 * grip)} L0,${s * (5 + 2.4 * grip)} ${times(5, (j) => `L${6 + j * 9},${s * (5.4 + 2.2 * grip * (1 - j / 6))} L${9 + j * 9},${s * (6.6 + 1.6 * grip * (1 - j / 6))} L${11 + j * 9},${s * (5 + 2 * grip * (1 - j / 6))}`).join(" ")} L58,${s * 6} V${s * 8.5} H62 Z`} fill={PLUG} stroke="#8a5a00" sw={0.8} />)}
          </g>
        ) : null}
        {i === 2 && p > 0.4 ? (
          <g transform={`translate(${140 + 14 - 6 * taps + 3} ${HY}) rotate(${swing} 40 90)`}><Block x={0} y={-11} w={34} h={22} rx={3} color="#64748b" lit="bar" stroke="#1e293b" /><Lit d="M34,-8 L56,-3 V3 L34,8 Z" fill="#64748b" lit="bar" /><Block x={12} y={10} w={11} h={92} rx={4} color="#b45f22" lit="rod" stroke="#5b2508" /></g>
        ) : null}
        {i === 3 ? (
          <g>
            <Lit d={`M${tip},${HY} L${tip + 9},${HY - 3} H${tip + 60} V${HY + 3} H${tip + 9} Z`} fill="#b9c5d3" lit="bar" stroke="#475569" sw={0.7} />
            {/* a screw moves on by one thread in each turn, so its ridges keep their places in the plug */}
            {times(40, (j) => j * 5).filter((x) => x > tip + 5 && x < tip + 54).map((x) => <path key={x} d={`M${x - 1.5},${HY + 5} L${x + 1.5},${HY - 5}`} stroke="#475569" strokeWidth="2" strokeLinecap="round" />)}
            <Lit d={`M${tip + 58},${HY - 3} L${tip + 63},${HY - 9} H${tip + 66} V${HY + 9} H${tip + 63} L${tip + 58},${HY + 3} Z`} fill="#94a3b8" lit="bar" stroke="#334155" />
            <g transform={`translate(${tip + 66 + 60 * seg(p, 0.8, 0.12)} ${HY})`}><Block x={-2} y={-3} w={54} h={6} color="#cbd5e1" lit="bar" stroke="#475569" /><Block x={50} y={-11} w={66} h={22} rx={8} color="#dc2626" lit="bar" stroke="#7f1d1d" />
              {times(4, (j) => { const a = (tip / 5) * TAU + (j * TAU) / 4, y = 9 * Math.sin(a); return Math.cos(a) > 0 ? <path key={j} d={`M57,${y} H110`} stroke="#fecaca" strokeWidth="1.6" /> : null; })}</g>
            {grip > 0.4 ? <g opacity={grip}><Arrow d={`M92,${HY - 12} V${HY - 32}`} c="#b91c1c" /><Arrow d={`M92,${HY + 12} V${HY + 32}`} c="#b91c1c" /></g> : null}
          </g>
        ) : null}
        <Tx x={62} y={30} s={t("cable", "մալուխ", "кабель")} lang={lang} size={11} fill="#7f1d1d" />
        <Tx x={64} y={208} s={t("water pipe", "ջրատար խողովակ", "водопровод")} lang={lang} size={11} fill="#1e40af" />
        <Tx x={36} y={146} s={t("wall", "պատ", "стена")} lang={lang} size={11} fill="#57534e" />
      </g>
    );
  },
};

/* ---------------- grade 6: baking lavash in a tonir ---------------- */

const LAV = "#fbe6c2", LAV_D = "#c99a55";
/* the inner wall of the tonir, from the rim down */
const wallPt = (u: number, s = -1): Pt => { const [x, y] = cubic([44, 76], [54, 104], [70, 130], [62, 178], u); return [160 + s * x, y]; };
const WALL_LINE = (a: number, b: number, dx = 0) => line(times(9, (j) => { const q = wallPt(lerp(a, b, j / 8)); return [q[0] + dx, q[1]] as Pt; }));
const Batat = () => <g><Lit d="M-40,4 C-40,-14 40,-14 40,4 C40,18 -40,18 -40,4 Z" fill="#a4552f" stroke="#5b2508" /><path d="M-32,8 q32,10 64,0" stroke="#f0c9a8" strokeOpacity="0.6" strokeDasharray="4 3" fill="none" /></g>;

const lavash: Mech = {
  title: t("Baking lavash in a tonir", "Լավաշի թխում թոնրում", "Выпекаем лаваш в тонире"),
  caps: [
    t("Knead a stiff dough of flour, water and salt and leave it to rest. Divide it into balls.", "Ալյուրից, ջրից և աղից պինդ խմոր հունցի՛ր և թող հանգստանա։ Բաժանի՛ր գնդերի։", "Замеси крутое тесто из муки, воды и соли и дай ему отдохнуть. Раздели на шарики."),
    t("Roll each ball out with a long thin rolling pin until it is almost see-through.", "Ամեն գունդն երկար, բարակ գրտնակով բացի՛ր, մինչև գրեթե թափանցիկ դառնա։", "Раскатай каждый шарик длинной тонкой скалкой, пока он не станет почти прозрачным."),
    t("Stretch the thin sheet over an oval cushion, the batat, tossing it from hand to hand.", "Բարակ թերթը ձգի՛ր օվալաձև բարձիկի՝ բաթաթի վրա՝ ձեռքից ձեռք նետելով։", "Растяни тонкий пласт на овальной подушке — батате, перебрасывая его из руки в руку."),
    t("With one quick movement slap the sheet onto the hot clay wall of the tonir. It sticks there and bakes in less than a minute.", "Մեկ արագ շարժումով թերթը խփի՛ր թոնրի տաք կավե պատին։ Այն կպչում է այնտեղ և թխվում է մեկ րոպեից էլ քիչ ժամանակում։", "Одним быстрым движением прилепи пласт к горячей глиняной стенке тонира. Он прилипает и выпекается меньше чем за минуту."),
    t("Lift it out with a long iron hook and stack the sheets. Dried lavash keeps for months: sprinkle it with water and it turns soft again.", "Երկար երկաթե կեռով հանի՛ր և թերթերը դարսի՛ր։ Չորացրած լավաշը պահվում է ամիսներով․ ջուր ցողիր, և այն նորից կփափկի։", "Достань его длинным железным крюком и сложи листы стопкой. Сушёный лаваш хранится месяцами: сбрызни водой, и он снова станет мягким."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const flour = <path d="M60,172 q20,-4 40,0 M206,175 q26,-4 48,0 M130,178 q20,-3 40,0" stroke="#fff" strokeWidth="3" strokeOpacity="0.8" strokeLinecap="round" />;
    if (i === 0) {
      const sq = 1 + 0.16 * Math.sin(p * TAU * 3 - 1.2);
      return (
        <g>
          <rect y="150" width="320" height="70" fill="url(#mat-wood)" />{flour}
          <Ground x={160} y={166} r={60} />
          <Lit d={`M${160 - 52 * sq},166 C${160 - 60 * sq},${166 - 46 / sq} ${160 - 24 * sq},${166 - 64 / sq} 160,${166 - 58 / sq} C${160 + 24 * sq},${166 - 64 / sq} ${160 + 60 * sq},${166 - 46 / sq} ${160 + 52 * sq},166 Q160,174 ${160 - 52 * sq},166 Z`} fill={LAV} lit="ball" stroke={LAV_D} />
          <path d={`M${160 - 20 * sq},${166 - 34 / sq} q14,8 34,-2 M${160 - 34 * sq},${166 - 20 / sq} q12,8 24,2`} stroke={LAV_D} fill="none" strokeWidth="1.6" />
          <Hand x={130 - 4 * sq} y={166 - 66 / sq} r={158} s={0.95} c="#b91c1c" /><Hand x={190 + 4 * sq} y={166 - 66 / sq} r={-158} s={0.95} flip c="#b91c1c" />
          {times(6, (j) => { const u = seg(p, 0.15 + j * 0.1, 0.12); return u > 0 ? <g key={j} transform={at(j < 3 ? 34 + j * 26 : 234 + (j - 3) * 26, 194, 0, u)}><ellipse cy="10" rx="13" ry="3" fill="#0f172a" opacity="0.25" /><Ball x={0} y={0} r={12} color={LAV} /></g> : null; })}
          <Tx x={160} y={200} s={t("flour + water + salt", "ալյուր + ջուր + աղ", "мука + вода + соль")} lang={lang} size={12} fill="#7c2d12" />
        </g>
      );
    }
    if (i === 1) {
      const rx = lerp(30, 128, k), ry = lerp(20, 50, k), h = 14 * (30 * 20) / (rx * ry), y = 116 + ry * 0.72 * Math.sin(p * TAU * 3);
      return (
        <g>
          <rect y="40" width="320" height="180" fill="url(#mat-wood)" /><path d={times(8, (j) => `M0,${54 + j * 21} C90,${48 + j * 21} 200,${62 + j * 21} 320,${54 + j * 21}`).join(" ")} stroke="#6b4423" strokeOpacity="0.35" fill="none" />
          <ellipse cx="160" cy={116 + h} rx={rx} ry={ry} fill={LAV_D} opacity={1 - 0.6 * k} />
          <g opacity={lerp(1, 0.72, k)}><ellipse cx="160" cy="116" rx={rx} ry={ry} fill={LAV} stroke={LAV_D} /><ellipse cx="160" cy="116" rx={rx} ry={ry} fill="url(#lit-face)" /></g>
          <rect x="14" y={y + 3} width="292" height="9" rx="4" fill="#0f172a" opacity="0.2" />
          <Block x={10} y={y - 5} w={300} h={10} rx={5} color="#c98f4e" lit="bar" stroke="#5b3716" />
          <Hand x={52} y={y + 22} r={6} s={0.9} flip c="#b91c1c" /><Hand x={268} y={y + 22} r={-6} s={0.9} c="#b91c1c" />
        </g>
      );
    }
    if (i === 2) {
      /* two tosses from hand to hand; each one leaves the sheet wider, then it is drawn over the cushion */
      const toss = Math.min(1, p / 0.6), u = frac(toss * 2 - 0.0001), n = p === 0 ? 0 : Math.floor(toss * 2 - 0.0001), on = seg(p, 0.62, 0.2);
      const side = n % 2 ? 1 - 2 * u : -1 + 2 * u, w = lerp(56, 92, toss), x = 160 + 34 * side * (1 - on), y = lerp(92 - 46 * 4 * u * (1 - u) * (p < 0.6 ? 1 : 0), 138, on), tilt = 16 * side * (1 - on), sag = lerp(14 - 28 * u * (1 - u) * 4, -12, on);
      return (
        <g>
          <rect y="182" width="320" height="38" fill="url(#mat-wood)" /><Ground x={160} y={186} r={100} />
          <g transform="translate(160 160) scale(2.200 1.900)"><Batat /></g>
          {[-1, 1].map((s) => <Hand key={s} x={160 + s * (lerp(62, 104, on) + 10)} y={lerp(118, 158, on) - (side * s > 0 ? 8 : 0)} r={-s * 46} s={0.9} flip={s < 0} c="#b91c1c" />)}
          <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
            <Lit d={`M${-w},0 C${-w * 0.6},${sag - 14} ${w * 0.6},${sag - 14} ${w},0 C${w * 1.04},8 ${w * 0.8},${sag + 20} 0,${sag + 24} C${-w * 0.8},${sag + 20} ${-w * 1.04},8 ${-w},0 Z`} fill={LAV} stroke={LAV_D} o={0.94} />
            <path d={`M${-w * 0.6},${sag * 0.5 + 6} Q0,${sag + 10} ${w * 0.5},${sag * 0.5 + 4}`} stroke={LAV_D} strokeOpacity="0.5" fill="none" />
          </g>
          <Tx x={160} y={210} s={t("batat cushion", "բաթաթ", "подушка-батат")} lang={lang} size={12} fill="#5b2508" />
        </g>
      );
    }
    const flick = (j: number) => Math.sin(p * TAU * (3 + (j % 3)) + j * 1.7);
    const brown = i === 3 ? seg(p, 0.4, 0.5) : 1;
    const spots = (n: number, f: (j: number) => Pt, s = 1) => times(n, (j) => { const [x, y] = f(j); return <ellipse key={j} cx={x} cy={y} rx={(2.2 + (j % 3) * 0.5) * s} ry={(3 + (j % 2)) * s} fill="#8a4a1a" opacity={0.75 * brown} />; });
    const tonir = (
      <g>
        <rect width="320" height="76" fill="#f4ead9" />
        <rect y="74" width="320" height="146" fill="#8d6b48" /><rect y="74" width="320" height="146" fill="url(#lit-face)" />
        <path d={times(30, (j) => `M${(j * 67) % 320},${90 + (j * 37) % 120} h${3 + j % 4}`).join(" ")} stroke="#5f4328" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.5" />
        {/* a clay jar sunk in the floor, cut through */}
        <Lit d={`${line(times(11, (j) => { const q = wallPt(j / 10); return [q[0] - 14, q[1]] as Pt; }))} Q92,208 122,210 H198 Q228,208 236,178 ${line(times(11, (j) => { const q = wallPt(1 - j / 10, 1); return [q[0] + 14, q[1]] as Pt; })).replace("M", "L")} Z`} fill="#c06a3c" stroke="#5b2508" />
        <path d={`${line(times(11, (j) => wallPt(j / 10)))} Q104,196 124,198 H196 Q216,196 222,178 ${line(times(11, (j) => wallPt(1 - j / 10, 1))).replace("M", "L")} Z`} fill="#4a1d0c" />
        <Glow x={160} y={190} r={110} opacity={0.75 + 0.06 * flick(1)} />
        {times(9, (j) => <Ball key={j} x={116 + j * 11} y={191 + (j % 2) * 3} r={7} color={j % 3 ? "#7c2d12" : "#ea580c"} />)}
        {times(7, (j) => { const x = 124 + j * 12, h = 26 + 7 * flick(j) + (j % 2) * 9; return <path key={j} d={`M${x - 6},190 C${x - 8},${190 - h * 0.5} ${x - 1},${190 - h * 0.6} ${x + 2 * flick(j + 3)},${190 - h} C${x + 3},${190 - h * 0.5} ${x + 8},${190 - h * 0.4} ${x + 6},190 Z`} fill={j % 2 ? "#fbbf24" : "#f97316"} opacity="0.9" />; })}
        <Tx x={306} y={206} s={t("tonir", "թոնիր", "тонир")} lang={lang} size={12} fill="#fff" anchor="end" />
      </g>
    );
    const Bread = ({ a = 0.12, b = 0.72 }: { a?: number; b?: number }) => (
      <g fill="none" strokeLinecap="round"><path d={WALL_LINE(a, b, 3)} stroke={LAV_D} strokeWidth="8" /><path d={WALL_LINE(a, b, 3)} stroke={LAV} strokeWidth="6.500" /><path d={WALL_LINE(a, b, 3)} stroke="#d9913f" strokeWidth="6.500" opacity={0.45 * brown} />
        {spots(9, (j) => { const q = wallPt(a + 0.04 + ((b - a - 0.08) * j) / 8); return [q[0] + 3 + (j % 2) * 2.5 - 1, q[1]]; })}</g>
    );
    if (i === 3) {
      const inn = seg(p, 0, 0.26), back = seg(p, 0.3, 0.2), u = inn - back, q = wallPt(0.42);
      const x = lerp(170, q[0] + 16, u), y = lerp(20, q[1], u), r = lerp(0, 98, u);
      return (
        <g>
          {tonir}
          {p > 0.27 ? <Bread /> : null}
          <g>
            <Limb d={`M${x + 12},${y - 4} Q${lerp(230, 176, u)},${lerp(10, 62, u)} ${lerp(320, 226, u)},${lerp(-4, -30, u)}`} w={17} />
            <g transform={at(x, y, r, 0.82)}><Batat />{p <= 0.27 ? <Lit d="M-42,2 C-40,14 40,14 42,2 C44,16 28,22 0,22 C-28,22 -44,16 -42,2 Z" fill={LAV} stroke={LAV_D} /> : null}<Limb d="M-12,-10 Q0,-16 14,-10" w={9} /></g>
          </g>
          <Tx x={14} y={24} s={t("in about|30–60 seconds!", "մոտ 30–60|վայրկյանում", "за 30–60|секунд!")} lang={lang} size={12} fill="#b45309" anchor="start" o={seg(p, 0.5, 0.12)} />
        </g>
      );
    }
    const grab = seg(p, 0, 0.2), lift = seg(p, 0.24, 0.3), lay = seg(p, 0.52, 0.24), a = wallPt(0.12);
    const hx = lerp(lerp(lerp(190, a[0] + 6, grab), 160, lift), 268, lay), hy = lerp(lerp(lerp(10, a[1], grab), 4, lift), 34, lay);
    return (
      <g>
        {tonir}
        {lift > 0 ? null : <Bread />}
        {/* the stack on a cloth by the tonir */}
        <Block x={226} y={71} w={86} h={5} rx={2} color="#e7e5e4" lit="bar" />
        {times(6, (j) => <g key={j}><Lit d={`M${230 + (j % 2) * 3},${70 - j * 4} q38,${j % 2 ? -5 : -2} 76,0 q3,4 -1,4 q-38,2 -74,0 q-4,-1 -1,-4 Z`} fill="#eec47e" lit="bar" stroke="#a86f2c" sw={0.7} /></g>)}
        {lift > 0 && lay < 1 ? (
          <g transform={`translate(${hx - 2} ${hy}) rotate(${lerp(4, 0, lift)}) scale(1 ${1 - 0.85 * lay})`}>
            <Lit d="M-13,0 Q0,-5 13,0 Q18,34 12,76 Q0,82 -12,76 Q-18,34 -13,0 Z" fill="#eec47e" stroke="#a86f2c" />{spots(11, (j) => [-8 + (j * 7) % 17, 8 + j * 6])}
          </g>
        ) : null}
        {lay >= 1 ? <Lit d="M230,46 q38,-4 76,0 q3,4 -1,4 q-38,2 -74,0 q-4,-1 -1,-4 Z" fill="#eec47e" lit="bar" stroke="#a86f2c" sw={0.7} /> : null}
        {lay < 1 ? <g fill="none" strokeLinecap="round"><path d={`M${hx + 60},${hy - 78} L${hx + 8},${hy - 9} Q${hx + 1},${hy + 4} ${hx - 5},${hy - 3}`} stroke="#1f2937" strokeWidth="4" /><path d={`M${hx + 60},${hy - 79} L${hx + 8},${hy - 10}`} stroke="#94a3b8" strokeWidth="1.2" /></g> : null}
      </g>
    );
  },
};

/* ---------------- grade 7: from a CAD model to a 3D print ---------------- */

const PLA = "#f97316", PLA_D = "#b4430b";

/** The key tag in an oblique view: x along, y into the picture, z up, in millimetres. */
const Tag3 = ({ x0, y0, s, c, line: edge, hole, children }: { x0: number; y0: number; s: number; c: [string, string, string]; line: string; hole: boolean; children?: ReactNode }) => {
  const q = tag3(x0, y0, s);
  return (
    <g strokeLinejoin="round">
      <path d={poly([q(0, 0, 0), q(60, 0, 0), q(60, 25, 0), q(0, 25, 0)])} transform="translate(5 7)" fill="#0f172a" opacity="0.15" />
      <Lit d={poly([q(0, 0, 0), q(60, 0, 0), q(60, 0, 12), q(0, 0, 12)])} fill={c[1]} stroke={edge} /><Lit d={poly([q(60, 0, 0), q(60, 25, 0), q(60, 25, 12), q(60, 0, 12)])} fill={c[2]} stroke={edge} /><Lit d={poly([q(0, 0, 12), q(60, 0, 12), q(60, 25, 12), q(0, 25, 12)])} fill={c[0]} stroke={edge} />
      {hole ? <Lit d={poly(disc(q, 48, 12))} fill={c[2]} lit="rod" stroke={edge} /> : null}
      {children}
    </g>
  );
};
const tag3 = (x0: number, y0: number, s: number) => (x: number, y: number, z: number): Pt => [x0 + s * (x + y * 0.62), y0 - s * (z + y * 0.42)];
const disc = (q: (x: number, y: number, z: number) => Pt, x: number, z: number, r = 6) => times(24, (j) => q(x + r * Math.cos((j * TAU) / 24), 12.5 + r * Math.sin((j * TAU) / 24), z));

const printer3d: Mech = {
  title: t("From a computer model to a 3D print", "Համակարգչային մոդելից մինչև 3D տպում", "От компьютерной модели к 3D-печати"),
  caps: [
    t("In a CAD program build the model from simple shapes: a box, and a cylinder set as a \"hole\" that cuts through it.", "CAD ծրագրում մոդելը կառուցի՛ր պարզ պատկերներից՝ արկղ և գլան, որը նշված է որպես «անցք» և կտրում է այն։", "В CAD-программе собери модель из простых фигур: брусок и цилиндр, заданный как «отверстие», который его прорезает."),
    t("The slicer cuts the model into thin layers, about 0.2 mm each, and writes G-code: the commands for every movement of the nozzle.", "Սլայսերը մոդելը կտրում է բարակ շերտերի՝ ամեն մեկը մոտ 0,2 մմ, և գրում G-կոդ՝ գլխիկի յուրաքանչյուր շարժման հրամանները։", "Слайсер нарезает модель на тонкие слои, примерно по 0,2 мм, и пишет G-код — команды для каждого движения сопла."),
    t("Plastic filament melts in the hot nozzle, about 200 °C. The nozzle draws the first layer on the bed.", "Պլաստմասե թելը հալվում է տաք գլխիկում՝ մոտ 200 °C։ Գլխիկը սեղանի վրա գծում է առաջին շերտը։", "Пластиковая нить плавится в горячем сопле, около 200 °C. Сопло рисует на столе первый слой."),
    t("Layer by layer the model grows. Inside it is not solid: a light grid called infill, usually 15–20 %, saves plastic and time.", "Շերտ առ շերտ մոդելն աճում է։ Ներսում այն հոծ չէ․ թեթև ցանցը՝ լցումը, սովորաբար 15–20 %, պլաստմասա և ժամանակ է խնայում։", "Слой за слоем модель растёт. Внутри она не сплошная: лёгкая сетка — заполнение, обычно 15–20 %, — экономит пластик и время."),
    t("A part that sticks out over empty air needs supports underneath. When the print is cool, the supports are snapped off.", "Օդում կախված մասին տակից հենարաններ են պետք։ Երբ տպվածքը սառչում է, հենարանները կոտրելով հեռացնում են։", "Части, нависающей над пустотой, нужны поддержки снизу. Когда отпечаток остынет, поддержки отламывают."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    if (i === 0) {
      const q = tag3(52, 158, 2.9), hx = lerp(74, 48, seg(p, 0, 0.6)), cut = p > 0.62, z = 22, w = 6;
      return (
        <g>
          <rect width="320" height="220" fill="#eef2ff" /><path d={`${times(17, (j) => `M${j * 20},0 V220`).join(" ")} ${times(12, (j) => `M0,${j * 20} H320`).join(" ")}`} stroke="#c7d2fe" strokeWidth="0.6" />
          <Tag3 x0={52} y0={158} s={2.9} c={["#93c5fd", "#60a5fa", "#3b7fe0"]} line="#1e40af" hole={cut} />
          {cut ? null : (
            <g stroke="#475569" strokeWidth="1.4" strokeDasharray="4 3">
              <path d={`M${q(hx - w, 12.5, z)} L${q(hx - w, 12.5, -6)} M${q(hx + w, 12.5, z)} L${q(hx + w, 12.5, -6)} ${poly(disc(q, hx, -6))}`} fill="none" />
              <path d={`${poly(disc(q, hx, z))} M${q(hx - w, 12.5, z)} L${q(hx - w, 12.5, -6)} L${q(hx + w, 12.5, -6)} L${q(hx + w, 12.5, z)} Z`} fill="#94a3b8" fillOpacity="0.3" stroke="none" /><path d={poly(disc(q, hx, z))} fill="#cbd5e1" fillOpacity="0.7" />
            </g>
          )}
          <Tx x={14} y={24} s={t("box 60 × 25 × 12 mm", "արկղ 60 × 25 × 12 մմ", "брусок 60 × 25 × 12 мм")} lang={lang} size={12} fill="#1e3a8a" anchor="start" />
          <Tx x={306} y={204} s={cut ? t("grouped: a key tag", "խմբավորված՝ բանալու կախազարդ", "сгруппировано: брелок") : t("cylinder = \"hole\"", "գլան = «անցք»", "цилиндр = «отверстие»")} lang={lang} size={12} fill="#334155" anchor="end" />
        </g>
      );
    }
    if (i === 1) {
      const q = tag3(12, 146, 2.05), n = Math.floor(k * 9.99), walk = seg(p, 0.5, 0.25);
      const zig = times(12, (j) => [q(4 + 3 * j, j % 2 ? 22 : 3, 12), q(4 + 3 * (j + 1), j % 2 ? 22 : 3, 12)] as [Pt, Pt]).flat();
      return (
        <g>
          <Tag3 x0={12} y0={146} s={2.05} c={["#fdba74", "#fb923c", "#ea7a26"]} line={PLA_D} hole>
            <path d={times(n, (j) => `M${q(0, 0, 1.2 * (j + 1))} L${q(60, 0, 1.2 * (j + 1))} L${q(60, 25, 1.2 * (j + 1))}`).join(" ")} fill="none" stroke="#7c2d12" strokeWidth="1.2" />
            <path d={line(zig)} fill="none" stroke="#fff" strokeWidth="1.8" pathLength={1} strokeDasharray={`${walk} 1`} />
          </Tag3>
          <Block x={184} y={34} w={126} h={152} rx={6} color="#1e293b" stroke="#0f172a" /><rect x="184" y="34" width="126" height="16" rx="6" fill="#475569" />{["#ef4444", "#facc15", "#22c55e"].map((c, j) => <circle key={c} cx={194 + j * 10} cy="42" r="3" fill={c} />)}
          {["G28", "M104 S205", "G1 Z0.2", "G1 X40 Y20 E1.2", "G1 X160 Y20 E5.1", "G1 X160 Y90 E8.0", "G1 Z0.4", "..."].slice(0, 1 + Math.floor(k * 7.99)).map((c, j) => (
            <text key={j} x="193" y={66 + j * 15.5} fontSize="11" fontFamily="monospace" fill="#4ade80">{c}</text>
          ))}
          <Tx x={88} y={182} s={t("layers of 0.2 mm", "0,2 մմ շերտեր", "слои по 0,2 мм")} lang={lang} size={12} fill="#9a3412" />
        </g>
      );
    }
    if (i === 2) {
      const u = Math.min(1, p / 0.85), x = lerp(66, 262, u), y = 164;
      return (
        <g>
          <rect width="320" height="220" fill="#eef2f6" />
          <Block x={14} y={178} w={292} h={16} rx={2} color="#475569" lit="bar" stroke="#1e293b" /><Block x={24} y={194} w={272} h={8} color="#94a3b8" lit="bar" />
          {/* the bead: soft and glowing at the nozzle, set behind it */}
          <Lit d={`M52,178 Q46,${y + 1} 56,${y} H${x + 4} Q${x + 10},${y + 3} ${x + 9},178 Z`} fill={PLA} lit="bar" stroke={PLA_D} /><Glow x={x} y={170} r={26} opacity={0.75} />
          <g transform={`translate(${x} 0)`}>
            <Block x={-4} y={-4} w={8} h={76} color={PLA} lit="rod" stroke={PLA_D} /><path d={times(7, (j) => `M-4,${-8 + ((j + frac(p * 8)) * 10)} h8`).join(" ")} stroke={PLA_D} strokeOpacity="0.6" />
            <Block x={-22} y={22} w={44} h={46} rx={2} color="#cbd5e1" lit="rod" /><path d={times(6, (j) => `M-24,${26 + j * 8} h48`).join(" ")} stroke="#64748b" strokeWidth="3" />
            <Block x={-5} y={68} w={10} h={18} color="#94a3b8" lit="rod" /><Block x={-30} y={84} w={60} h={34} rx={3} color="#b45309" stroke="#5b2508" />
            <Lit d="M-17,118 H17 V130 L6,158 H-6 L-17,130 Z" fill="#d9a520" lit="rod" stroke="#7a5200" />
            <path d="M-4,72 V126 L-2,162 H2 L4,126 V72 Z" fill="#ffb347" stroke="#fff3" />
            <rect x="-4" y="20" width="8" height="54" fill={PLA} opacity="0.85" /><Ball x={-21} y={101} r={4} color="#e2e8f0" />
          </g>
          <Tx x={x > 160 ? x - 38 : x + 38} y={105} s={t("200 °C", "200 °C", "200 °C")} lang={lang} size={13} fill="#c2410c" anchor={x > 160 ? "end" : "start"} />
        </g>
      );
    }
    const PH = 7, BED = 190, X0 = 62, W = 112;
    const m = i === 3 ? 1 + Math.min(1, p / 0.9) * 8.999 : 10, full = Math.floor(m), f = i === 3 && p < 0.9 ? m - full : 0, layers = f ? full : 10;
    const nx = i === 4 ? 100 : f ? X0 + W * (full % 2 ? f : 1 - f) : X0 + W, top = BED - (f ? full + 1 : 10) * PH - (i === 4 ? 26 : 0);
    const fall = seg(p, 0.2, 0.06) * Math.min(1, Math.max(0, (p - 0.24) / 0.26)) ** 2, ih = Math.max(0, layers - 3) * PH;
    return (
      <g>
        <rect width="320" height="220" fill="#eef2f6" /><Ground x={160} y={210} r={130} />
        <Block x={20} y={18} w={12} h={186} color="#475569" lit="rod" /><Block x={288} y={18} w={12} h={186} color="#475569" lit="rod" /><Block x={20} y={12} w={280} h={12} rx={2} color="#475569" lit="bar" /><Block x={14} y={202} w={292} h={10} rx={2} color="#334155" lit="bar" />
        <Block x={42} y={BED} w={240} h={7} rx={1} color="#64748b" lit="bar" stroke="#1e293b" />
        <Block x={32} y={top - 30} w={256} h={6} color="#cbd5e1" lit="bar" stroke="#64748b" />
        <circle cx="258" cy="38" r="20" fill={PLA} /><circle cx="258" cy="38" r="20" fill="url(#lit-face)" stroke={PLA_D} />{[16, 12, 8].map((r) => <circle key={r} cx="258" cy="38" r={r} fill="none" stroke={PLA_D} strokeOpacity="0.5" />)}<g transform={at(258, 38, i === 3 ? -360 * p : 0)}><circle r="6" fill="#e2e8f0" stroke="#475569" /><path d="M0,0 V-5" stroke="#475569" strokeWidth="2" /></g>
        <path d={`M240,30 Q${(240 + nx) / 2},${Math.max(18, top - 74)} ${nx},${top - 38}`} fill="none" stroke={PLA} strokeWidth="2.5" />
        {times(layers, (j) => <Block key={j} x={X0} y={BED - (j + 1) * PH} w={W} h={PH} rx={2.6} color={PLA} lit="bar" />)}
        {f ? <Block x={full % 2 ? X0 : X0 + W * (1 - f)} y={BED - (full + 1) * PH} w={W * f} h={PH} rx={2.6} color={PLA} lit="bar" /> : null}
        {/* the wall is cut away to show the grid */}
        {ih > 0 ? (
          <g>
            <defs><clipPath id={`tech-infill${i}`}><rect x={X0 + 10} y={BED - 2 * PH - ih} width={W - 20} height={ih} /></clipPath></defs>
            <g clipPath={`url(#tech-infill${i})`}><rect x={X0} y="100" width={W} height="90" fill="#5b2208" /><path d={times(16, (j) => `M${X0 - 60 + j * 15},${BED - 2 * PH} l60,-60 M${X0 - 60 + j * 15},${BED - 2 * PH - 60} l60,60`).join(" ")} stroke="#fb923c" strokeWidth="2.6" /></g>
            <rect x={X0 + 10} y={BED - 2 * PH - ih} width={W - 20} height={ih} fill="none" stroke="#7c2d12" strokeDasharray="4 2" />
          </g>
        ) : null}
        {i === 4 ? (
          <g>
            {/* once it snaps, the support tips over its lower edge, faster and faster */}
            <g transform={`rotate(${90 * fall} 226 ${BED})`}><path d={`M180,${BED} ${times(6, () => `V${BED - 8 * PH + 1} h3.700 V${BED - 1} h3.700`).join(" ")}`} fill="none" stroke={PLA_D} strokeWidth="2.400" /><path d={`M180,${BED} ${times(6, () => `V${BED - 8 * PH + 1} h3.700 V${BED - 1} h3.700`).join(" ")}`} fill="none" stroke="#fdba74" strokeWidth="1.400" /></g>
            {[8, 9].map((j) => <Block key={j} x={X0 + W - 6} y={BED - (j + 1) * PH} w={60} h={PH} rx={2.6} color={PLA} lit="bar" />)}
          </g>
        ) : null}
        <g transform={`translate(${nx} ${top})`}>
          <Block x={-15} y={-42} w={30} h={26} rx={3} color="#1e293b" stroke="#0f172a" /><circle cx="0" cy="-29" r="8" fill="#475569" /><path d="M-6,-29 h12 M0,-35 v12" stroke="#94a3b8" strokeWidth="2" />
          <Block x={-9} y={-16} w={18} h={8} color="#b45309" lit="bar" /><Lit d="M-6,-8 H6 L2,0 H-2 Z" fill="#d9a520" lit="rod" />{f ? <Glow x={0} y={2} r={9} /> : null}
        </g>
        {i === 3 && ih > 0 ? <g><path d={`M196,152 L${X0 + W - 16},${BED - 2 * PH - ih / 2}`} stroke={PLA_D} /><Tx x={199} y={156} s={t("infill", "լցում", "заполнение")} lang={lang} size={12} fill="#9a3412" anchor="start" /></g> : null}
        {i === 4 ? <Tx x={233} y={106} s={p < 0.26 ? t("supports", "հենարաններ", "поддержки") : t("snapped off", "հեռացված", "отломаны")} lang={lang} size={12} fill="#9a3412" /> : null}
      </g>
    );
  },
};

/* ---------------- grade 7: a line-following robot ---------------- */

/* The middle of the wheel axle is at (0,0), the front is up. */
const SENSOR: Pt = [13, -46], BASE = 70, SLOW = 0.3;
type Pose = { x: number; y: number; a: number; l: number; r: number; sl: boolean; sr: boolean };
/** Runs the pupil's program: a sensor over black slows the wheel on its side; two wheels at different speeds turn the robot. */
const drive = (track: Pt[], s: number, half: number, start: Pt, a0: number, steps: number): Pose[] => {
  const dark = (x: number, y: number) => track.some((q, j) => {
    const b = track[Math.min(j + 1, track.length - 1)], dx = b[0] - q[0], dy = b[1] - q[1], u = Math.max(0, Math.min(1, ((x - q[0]) * dx + (y - q[1]) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(x - q[0] - dx * u, y - q[1] - dy * u) < half;
  });
  let [x, y] = start, a = a0;
  return times(steps, () => {
    const c = Math.cos(a), n = Math.sin(a), eye = (sx: number) => dark(x + s * (sx * c - SENSOR[1] * n), y + s * (sx * n + SENSOR[1] * c));
    const sl = eye(-SENSOR[0]), sr = eye(SENSOR[0]), l = sl ? SLOW : 1, r = sr ? SLOW : 1;
    const pose = { x, y, a: (a * 180) / Math.PI, l, r, sl, sr };
    a += (l - r) / (BASE * s); x += ((l + r) / 2) * Math.sin(a); y -= ((l + r) / 2) * Math.cos(a);
    return pose;
  });
};
const BEND: Pt[] = [[160, 260], ...times(24, (j): Pt => [50 + 110 * Math.cos(j * 0.075), 118 - 110 * Math.sin(j * 0.075)])];
const BEND_RUN = drive(BEND, 0.85, 5.5, [160, 176], 0, 132);
const TRACK = times(121, (j): Pt => { const f = (j * TAU) / 120; return [160 + 118 * Math.cos(f), 110 + 60 * Math.sin(f) + 19 * Math.sin(3 * f)]; });
/* the second lap, cut where the robot passes the same place again, so that it repeats without a jump */
const LAP = (() => {
  const run = drive(TRACK, 0.42, 3, TRACK[0], Math.PI, 2200), cross = run.flatMap((q, j) => (j && q.x > 160 && run[j - 1].y < 125 && q.y >= 125 ? [j] : []));
  return run.slice(cross[1] ?? 0, (cross[2] ?? run.length - 1) + 1);
})();

const Robot = ({ l, r, sl, sr, roll }: { l: number; r: number; sl: boolean; sr: boolean; roll: number }) => (
  <g>
    <path d="M-32,-40 H36 V38 H-30 Z" fill="#0f172a" opacity="0.22" />
    {([[-41, l], [29, r]] as const).map(([x, v]) => (
      <g key={x}>
        <Block x={x} y={-19} w={12} h={38} rx={3.5} color="#1f2937" lit="bar" stroke="#0b1220" />
        <path d={times(6, (j) => `M${x + 1},${-18 + ((j * 6 + roll * v * 6) % 36)} h10`).join(" ")} stroke="#64748b" strokeWidth="1.6" />
        <path d={`M${x + 6},-26 V${-32 - v * 26}`} stroke="#16a34a" strokeWidth="4.5" /><path d={`M${x - 1},${-30 - v * 26} L${x + 6},${-41 - v * 26} L${x + 13},${-30 - v * 26} Z`} fill="#16a34a" />
      </g>
    ))}
    <Lit d="M-27,-38 Q-27,-46 -18,-46 H18 Q27,-46 27,-38 V26 Q27,36 16,36 H-16 Q-27,36 -27,26 Z" fill="#7c5ce0" stroke="#3b1d8f" />
    <Block x={-19} y={6} w={38} h={24} rx={3} color="#1f2937" lit="bar" /><path d="M-19,18 H19" stroke="#475569" /><path d="M-13,12 h5 M-10.500,9.500 v5 M8,24 h5" stroke="#f87171" strokeWidth="1.8" />
    <Block x={-17} y={-30} w={34} h={28} rx={2} color="#15803d" stroke="#14532d" /><Block x={-7} y={-22} w={14} h={12} color="#111827" /><path d="M-14,-26 h6 M8,-26 h6 M-14,-8 h28 M-14,-16 h5 M9,-16 h5" stroke="#facc15" strokeWidth="1.6" strokeDasharray="1.500 1.500" />
    {([[-13, sl], [13, sr]] as const).map(([x, on]) => <g key={x}><Block x={x - 5} y={-50} w={10} h={9} rx={1.5} color="#111827" />{on ? <Glow x={x} y={-46} r={13} /> : null}<Ball x={x} y={-46} r={3.8} color={on ? "#ef4444" : "#e5e7eb"} /></g>)}
  </g>
);

const linefollower: Mech = {
  title: t("How a line-following robot steers", "Ինչպես է գծին հետևող ռոբոտը ղեկավարվում", "Как робот едет по линии"),
  hint: t("Seen from above. The red dot is a sensor that sees black; the green arrows show how fast each wheel turns.", "Վերևից տեսք։ Կարմիր կետը սև գույն տեսնող սենսորն է, իսկ կանաչ սլաքները ցույց են տալիս, թե որքան արագ է պտտվում ամեն անիվը։", "Вид сверху. Красная точка — датчик, видящий чёрное; зелёные стрелки показывают, как быстро крутится каждое колесо."),
  caps: [
    t("Both sensors see white: the line is between them. Both wheels turn at the same speed, so the robot drives straight on.", "Երկու սենսորն էլ սպիտակ են տեսնում․ գիծը նրանց միջև է։ Երկու անիվները պտտվում են նույն արագությամբ, և ռոբոտը գնում է ուղիղ։", "Оба датчика видят белое: линия между ними. Оба колеса крутятся одинаково, и робот едет прямо."),
    t("The line bends to the left, so the left sensor sees black. The program slows the left wheel and the robot turns left.", "Գիծը թեքվում է ձախ, և ձախ սենսորը սև է տեսնում։ Ծրագիրը դանդաղեցնում է ձախ անիվը, և ռոբոտը թեքվում է ձախ։", "Линия уходит влево, и левый датчик видит чёрное. Программа замедляет левое колесо, и робот поворачивает налево."),
    t("Now the right sensor sees black: the right wheel slows and the robot turns right.", "Այժմ աջ սենսորն է սև տեսնում․ աջ անիվը դանդաղում է, և ռոբոտը թեքվում է աջ։", "Теперь чёрное видит правый датчик: правое колесо замедляется, и робот поворачивает направо."),
    t("The robot checks its sensors many times a second and keeps correcting, so it can follow the whole track.", "Ռոբոտը վայրկյանում բազմաթիվ անգամ ստուգում է սենսորները և անընդհատ ուղղում ընթացքը, ուստի կարող է հետևել ամբողջ ուղուն։", "Робот проверяет датчики много раз в секунду и всё время поправляет курс, поэтому может проехать всю трассу."),
  ],
  draw: (i, p, lang) => {
    const floor = <g><rect width="320" height="220" fill="#fafaf7" /><rect width="320" height="220" fill="url(#lit-face)" opacity="0.35" /></g>;
    if (i === 3) {
      const n = LAP.length - 1, f = p * n, j = Math.min(n - 1, Math.floor(f)), a = LAP[j], b = LAP[j + 1], e = LAP[n], s = LAP[0], u = f - j;
      const turnBy = Math.round((e.a - s.a) / 360) * 360;
      const x = lerp(a.x, b.x, u) + (s.x - e.x) * p, y = lerp(a.y, b.y, u) + (s.y - e.y) * p, h = lerp(a.a, b.a, u) + (s.a + turnBy - e.a) * p;
      return <g>{floor}<path d={`${line(TRACK)}Z`} fill="none" stroke="#111827" strokeWidth="6" /><g transform={at(x, y, h, 0.42)}><Robot {...a} roll={f * 0.35} /></g></g>;
    }
    if (i === 0) return (
      <g>
        {floor}
        <path d={times(7, (j) => `M0,${j * 40 - 40 + p * 80 - (p >= 0.5 ? 40 : 0)} H320`).join(" ")} stroke="#d9d6cc" strokeWidth="1.5" />
        <path d="M160,0 V220" stroke="#111827" strokeWidth="11" />
        <g transform={at(160, 140, 0, 0.85)}><Robot l={1} r={1} sl={false} sr={false} roll={p * 16} /></g>
        <Tx x={256} y={196} s={t("straight on", "ուղիղ", "прямо")} lang={lang} size={14} fill="#6d28d9" />
      </g>
    );
    const m = i === 1 ? 1 : -1, j = Math.floor(Math.min(1, p / 0.9) * (BEND_RUN.length - 1)), q = BEND_RUN[j];
    const flags = m > 0 ? { l: q.l, r: q.r, sl: q.sl, sr: q.sr } : { l: q.r, r: q.l, sl: q.sr, sr: q.sl };
    return (
      <g>
        {floor}
        <path d={times(6, (r) => `M0,${r * 40} H320`).join(" ")} stroke="#d9d6cc" strokeWidth="1.5" />
        <path d={line(BEND.map(([x, y]): Pt => [160 + m * (x - 160), y]))} fill="none" stroke="#111827" strokeWidth="11" strokeLinejoin="round" />
        <g transform={at(160 + m * (q.x - 160), q.y, m * q.a, 0.85)}><Robot {...flags} roll={j * 0.2} /></g>
        <Tx x={160 + m * 86} y={196} s={i === 1 ? t("turn left", "թեքվել ձախ", "налево") : t("turn right", "թեքվել աջ", "направо")} lang={lang} size={14} fill="#6d28d9" />
      </g>
    );
  },
};

export const MECHS: Record<string, Mech> = { cup, hedgehog, tshirt, card, papermaking, symmetry, fox, running, button, popup, mosaic, wheel, backstitch, bean, coilpot, pompom, board, lockstitch, wallplug, lavash, printer3d, linefollower };
