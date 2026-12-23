"use client";

import type { ReactNode } from "react";
import { t } from "../labels";
import { Ball, ease, Glow, Photon, scatter, Tag } from "./draw";
import { along, curve, dOf, lerp, Lit, seg, T } from "./shape";
import type { Mech } from "./types";

/* ---------------- cells and chromosomes ---------------- */

const RED = "#dc2626", PINK = "#f49ac8", BLUE = "#2563eb", SKY = "#6cc5f0";
const SET = [{ c: RED, len: 30 }, { c: PINK, len: 30 }, { c: BLUE, len: 21 }, { c: SKY, len: 21 }];
const INK = "#1e1b4b";

/** One chromatid held at its centromere (x, y); a positive bend lets both arms trail to the right. */
function Chromatid({ x, y, len, c, tip, bend = 0 }: { x: number; y: number; len: number; c: string; tip?: string; bend?: number }) {
  const at = (s: number) => [x + bend * len * 0.45 * Math.abs(s) ** 1.4, y + (s * len * (1 - 0.35 * Math.abs(bend))) / 2];
  const d = dOf([-1, -0.7, -0.35, 0, 0.35, 0.7, 1].map(at));
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeOpacity="0.45" strokeWidth="7.4" />
      <path d={d} stroke={c} strokeWidth="5.8" />
      {tip ? <path d={dOf([0.45, 0.7, 1].map(at))} stroke={tip} strokeWidth="5.8" /> : null}
      <path d={d} stroke="#fff" strokeOpacity="0.4" strokeWidth="1.6" transform="translate(-1.1,-0.5)" />
    </g>
  );
}

type Strand = [c: string, tip?: string];

/** A chromosome of one or two sister chromatids. */
function Chromo({ x, y, len, s, bend = 0 }: { x: number; y: number; len: number; s: Strand[]; bend?: number }) {
  return (
    <g>
      {s.map(([c, tip], j) => <Chromatid key={j} x={x + (s.length > 1 ? (j ? 3.4 : -3.4) : 0)} y={y} len={len} c={c} tip={tip} bend={bend + (s.length > 1 ? (j ? 0.18 : -0.18) : 0)} />)}
      <circle cx={x} cy={y} r="2.4" fill={INK} />
    </g>
  );
}

/** Outline of a cell a × b around 0,0; m = 0 an ellipse, m = 1 pinched into two round cells. */
const cellPath = (a: number, b: number, m: number, gap: number) => {
  const half = (g: number) => {
    const up = Array.from({ length: 19 }, (_, j) => {
      const x = (a * (1 - Math.cos((j / 18) * Math.PI))) / 2;
      const h = lerp(b * Math.sqrt(Math.max(0, 1 - (x / a) ** 2)), Math.sqrt(Math.max(0, x * (a - x))), m);
      return [g * (x + gap), h];
    });
    return [...up.map(([x, h]) => [x, -h]), ...up.reverse()];
  };
  return gap > 0 ? `${dOf(half(-1))}Z${dOf(half(1))}Z` : `${dOf([...half(1), ...half(-1).reverse()])}Z`;
};

const Mito = ({ x, y, a }: { x: number; y: number; a: number }) => (
  <g transform={`translate(${x},${y}) rotate(${a})`}>
    <ellipse rx="8" ry="4" fill="#f0a868" stroke="#c2703a" strokeWidth="0.8" />
    <path d="M-5,1.5 l2,-3.5 l2,3.5 l2,-3.5 l2,3.5 l2,-3.5" fill="none" stroke="#b45f2a" strokeWidth="0.8" />
  </g>
);
const MITO = [[-0.34, -0.62, 30], [0.36, 0.62, 20], [-0.3, 0.66, -35], [0.33, -0.66, -30]];

function Cell({ d, r, stretch = 1, flat = 1, children }: { d: string; r: number; stretch?: number; flat?: number; children?: ReactNode }) {
  return (
    <g>
      <path d={d} fill="#cdeee0" />
      <path d={d} fill="url(#lit-ball)" opacity="0.4" />
      <path d={d} fill="none" stroke="#3f9f7d" strokeWidth="3.4" />
      <path d={d} fill="none" stroke="#e3f8ee" strokeWidth="1" />
      {MITO.map(([x, y, a], j) => <Mito key={j} x={x * r * stretch} y={y * r * flat} a={a} />)}
      {children}
    </g>
  );
}

function Nucleus({ x = 0, y = 0, r, o = 1, broken }: { x?: number; y?: number; r: number; o?: number; broken?: boolean }) {
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill="#ebe5fd" />
      <circle cx={x} cy={y} r={r} fill="url(#lit-ball)" opacity="0.25" />
      <circle cx={x} cy={y} r={r} fill="none" stroke="#9a86d8" strokeWidth="2.4" strokeDasharray={broken ? "7 6" : "12 1.5"} />
    </g>
  );
}

/** A centrosome: two centrioles at right angles in a star of short fibres. */
function Centrosome({ x, y, o = 1 }: { x: number; y: number; o?: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <path opacity={o} d={Array.from({ length: 9 }, (_, j) => `M0,0 L${(11 * Math.cos(j * 0.698)).toFixed(1)},${(11 * Math.sin(j * 0.698)).toFixed(1)}`).join("")} stroke="#6b8f80" strokeWidth="0.7" />
      <rect x="-4" y="-3.4" width="8" height="3.2" rx="1" fill="#f59e0b" stroke="#92400e" strokeWidth="0.6" />
      <rect x="-1.6" y="0.4" width="3.2" height="5" rx="1" fill="#f59e0b" stroke="#92400e" strokeWidth="0.6" />
    </g>
  );
}

type Pair = { y: number; len: number; l: Strand[]; r: Strand[]; from: number[] };

/**
 * A cell dividing left and right around 0,0. `come` 0→1: the chromosomes travel to the equator;
 * k 0→0.5: they are pulled apart and the cell stretches; 0.5→1: nuclei form and the cell pinches in two.
 */
function Dividing({ R, come, k, pairs }: { R: number; come: number; k: number; pairs: Pair[] }) {
  const e = seg(k, 0, 0.5), m = seg(k, 0.45, 0.92), gap = seg(k, 0.88, 1) * R * 0.05;
  const a = R * (1 + 0.6 * e), b = R * (1 - 0.16 * e), pole = R * lerp(0.78, 1.24, e), home = 0.8 * R + gap;
  const fibres = come * (1 - seg(k, 0.5, 0.75)), bend = 0.9 * seg(k, 0, 0.12) * (1 - m);
  const put = (q: Pair, j: number, g: number) => {
    const half = q.l.length > 1 ? 9 : 3.4;
    const out = lerp(half, R * 0.92, e);
    return { x: lerp(lerp(q.from[0] + g * half, g * out, come), g * home + (j - (pairs.length - 1) / 2) * 10.5, m), y: lerp(lerp(q.from[1], q.y * (1 - 0.25 * e), come), 0, m) };
  };
  return (
    <Cell d={cellPath(a, b, m, gap)} r={R} stretch={1 + 0.6 * e} flat={1 - 0.16 * e}>
      {m > 0 ? [-1, 1].map((g) => <Nucleus key={g} x={g * home} r={R * 0.38} o={m} />) : null}
      <g opacity={fibres} fill="none" stroke="#6b8f80" strokeWidth="0.9">
        {[-0.62, -0.3, 0.3, 0.62].map((y) => <path key={y} d={`M${-pole},0 Q0,${2 * y * R} ${pole},0`} strokeOpacity="0.5" />)}
        {pairs.map((q, j) => [-1, 1].map((g) => { const c = put(q, j, g); return <path key={`${j}${g}`} d={`M${g * pole},0 L${c.x},${c.y}`} stroke="#3f6b5a" />; }))}
      </g>
      {[-1, 1].map((g) => <Centrosome key={g} x={g * lerp(pole, home + R * 0.52, m)} y={0} o={1 - m} />)}
      {pairs.map((q, j) => [-1, 1].map((g) => <Chromo key={`${j}${g}`} {...put(q, j, g)} len={q.len} s={g < 0 ? q.l : q.r} bend={-g * bend} />))}
      {k === 0 ? pairs.map((q, j) => q.l.length < 2 ? <circle key={j} cx={put(q, j, 0).x} cy={put(q, j, 0).y} r="2.8" fill={INK} /> : null) : null}
    </Cell>
  );
}

/* ---------------- mitosis ---------------- */

/** Where the chromosomes appear in prophase, and their rows on the equator. */
const EARLY = [[-20, -19], [18, -17], [-15, 20], [19, 17]];
const ROWS = [-43, -10, 19, 43];
const SISTERS: Pair[] = SET.map(({ c, len }, j) => ({ y: ROWS[j], len, l: [[c]], r: [[c]], from: EARLY[j] }));

/** A long DNA thread of the resting nucleus that coils up into a chromatid as k goes 0→1. */
function Thread({ j, k, side, grow = 1 }: { j: number; k: number; side: number; grow?: number }) {
  const { c, len } = SET[j];
  const pts = Array.from({ length: 13 }, (_, n) => {
    const s = n / 6 - 1, a = n * (2.1 + j * 0.13) + j * 1.7, r = 8 + 23 * Math.abs(Math.sin(n * 1.9 + j * 1.3));
    return [lerp(r * Math.cos(a) + side * 1.4, EARLY[j][0] + side * (3.4 + 1.6 * Math.abs(s) ** 1.4), k), lerp(r * Math.sin(a) + side * 1.2, EARLY[j][1] + (s * len) / 2, k)];
  });
  return <path d={dOf(curve(pts, 5))} pathLength={1} strokeDasharray={grow < 1 ? `${grow} 1` : undefined} fill="none" stroke={c} strokeWidth={lerp(1.5, 5.8, k ** 2)} strokeLinecap="round" strokeLinejoin="round" />;
}

const mitosis: Mech = {
  title: t("Mitosis: one cell becomes two", "Միտոզ․ մեկ բջջից՝ երկու", "Митоз: из одной клетки две"),
  caps: [
    t("Interphase: the cell grows and copies every DNA molecule. The chromosomes are still long thin threads.", "Ինտերֆազ․ բջիջն աճում է և կրկնապատկում ԴՆԹ-ի յուրաքանչյուր մոլեկուլ։ Քրոմոսոմները դեռ երկար բարակ թելեր են։", "Интерфаза: клетка растёт и удваивает каждую молекулу ДНК. Хромосомы пока длинные тонкие нити."),
    t("Prophase: the chromosomes coil up and become visible, each made of two sister chromatids. The nuclear envelope breaks down.", "Պրոֆազ․ քրոմոսոմները պարուրվում և տեսանելի են դառնում, յուրաքանչյուրը երկու քույր քրոմատիդից։ Կորիզաթաղանթը քայքայվում է։", "Профаза: хромосомы спирализуются и становятся видны, каждая из двух сестринских хроматид. Ядерная оболочка распадается."),
    t("Metaphase: spindle fibres from the two poles line the chromosomes up on the equator of the cell.", "Մետաֆազ․ երկու բևեռներից եկող իլիկի թելերը քրոմոսոմները շարում են բջջի հասարակածում։", "Метафаза: нити веретена от двух полюсов выстраивают хромосомы по экватору клетки."),
    t("Anaphase: the sister chromatids split and are pulled to opposite poles. Each pole gets one copy of every chromosome.", "Անաֆազ․ քույր քրոմատիդները բաժանվում են և քաշվում հակառակ բևեռներ։ Յուրաքանչյուր բևեռ ստանում է ամեն քրոմոսոմի մեկ օրինակ։", "Анафаза: сестринские хроматиды расходятся к противоположным полюсам. Каждый полюс получает по копии каждой хромосомы."),
    t("Telophase: two new nuclei form and the cytoplasm divides. Two daughter cells, each with the same 2n set as the mother cell.", "Թելոֆազ․ ձևավորվում են երկու նոր կորիզներ, և ցիտոպլազման բաժանվում է։ Երկու դուստր բջիջ, յուրաքանչյուրը մայրական բջջի նույն 2n հավաքակազմով։", "Телофаза: образуются два новых ядра, и цитоплазма делится. Две дочерние клетки с тем же набором 2n, что у материнской."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const name = [
      T(lang, "Interphase", "Ինտերֆազ", "Интерфаза"),
      T(lang, "Prophase", "Պրոֆազ", "Профаза"),
      T(lang, "Metaphase", "Մետաֆազ", "Метафаза"),
      T(lang, "Anaphase", "Անաֆազ", "Анафаза"),
      T(lang, "Telophase: 2 cells, 2n = 4", "Թելոֆազ․ 2 բջիջ, 2n = 4", "Телофаза: 2 клетки, 2n = 4"),
    ][i];
    const R = i ? 82 : lerp(72, 82, k);
    const th = lerp(0.1, Math.PI / 2, i ? k : 0), far = lerp(50, 64, i ? k : 0);
    return (
      <g>
        <g transform="translate(160,104)">
          {i < 2 ? (
            <Cell d={cellPath(R, R, 0, 0)} r={R}>
              <Nucleus r={i ? 41 : lerp(37, 41, k)} o={i ? 1 - 0.85 * seg(k, 0.55, 1) : 1} broken={i === 1 && k > 0.5} />
              {i === 0 ? <circle cx="12" cy="10" r="8" fill="#b9a7ea" /> : null}
              {SET.map((_, j) => <g key={j}><Thread j={j} k={i ? k : 0} side={-1} /><Thread j={j} k={i ? k : 0} side={1} grow={i ? 1 : k} /></g>)}
              {i ? EARLY.map(([x, y], j) => <circle key={j} cx={x} cy={y} r="2.8" fill={INK} opacity={seg(k, 0.7, 1)} />) : null}
              {[-1, 1].map((g) => <Centrosome key={g} x={g * far * Math.sin(th)} y={-far * Math.cos(th)} o={i ? k : 0} />)}
            </Cell>
          ) : <Dividing R={82} come={i === 2 ? k : 1} k={i === 2 ? 0 : i === 3 ? k / 2 : 0.5 + k / 2} pairs={SISTERS} />}
          {i === 2 ? <line y1="-78" y2="78" stroke="#64748b" strokeDasharray="4 4" opacity={0.6 * k} /> : null}
        </g>
        {i === 0 ? <Tag x={160} y={171} plain color="#5b4b9a">{T(lang, "DNA", "ԴՆԹ", "ДНК") + (k > 0.95 ? " × 2" : "")}</Tag> : null}
        <Tag x={160} y={211}>{name}</Tag>
      </g>
    );
  },
};

/* ---------------- meiosis ---------------- */

const START = [[-26, -20], [24, -22], [-22, 22], [26, 18]];
const HOMOLOGS: Pair[] = [
  { y: -22, len: 30, l: [[RED], [RED, PINK]], r: [[PINK, RED], [PINK]], from: [0, -22] },
  { y: 22, len: 21, l: [[BLUE], [BLUE]], r: [[SKY], [SKY]], from: [0, 22] },
];

const meiosis: Mech = {
  title: t("Meiosis: four different sex cells", "Մեյոզ․ չորս տարբեր սեռական բջիջ", "Мейоз: четыре разные половые клетки"),
  caps: [
    t("A diploid cell (2n = 4 here): two pairs of homologous chromosomes, one of each pair from the mother (red, blue) and one from the father (pink, light blue). The DNA is already copied.", "Դիպլոիդ բջիջ (այստեղ 2n = 4)․ հոմոլոգ քրոմոսոմների երկու զույգ, յուրաքանչյուր զույգից մեկը մորից է (կարմիր, կապույտ), մյուսը՝ հորից (վարդագույն, երկնագույն)։ ԴՆԹ-ն արդեն կրկնապատկված է։", "Диплоидная клетка (здесь 2n = 4): две пары гомологичных хромосом, одна из каждой пары от матери (красная, синяя), другая от отца (розовая, голубая). ДНК уже удвоена."),
    t("Prophase I: homologous chromosomes pair up and swap pieces. This crossing over mixes the mother's and father's genes.", "Պրոֆազ I․ հոմոլոգ քրոմոսոմները զույգվում են և փոխանակում հատվածներ։ Այս տրամախաչումը խառնում է մոր և հոր գեները։", "Профаза I: гомологичные хромосомы объединяются в пары и обмениваются участками. Этот кроссинговер перемешивает гены матери и отца."),
    t("Meiosis I: the homologous chromosomes of each pair go to different cells. Each cell is now haploid (n = 2), but each chromosome still has two chromatids.", "Մեյոզ I․ յուրաքանչյուր զույգի հոմոլոգ քրոմոսոմները գնում են տարբեր բջիջներ։ Յուրաքանչյուր բջիջ այժմ հապլոիդ է (n = 2), բայց ամեն քրոմոսոմ դեռ երկու քրոմատիդ ունի։", "Мейоз I: гомологичные хромосомы каждой пары расходятся в разные клетки. Каждая клетка теперь гаплоидна (n = 2), но в каждой хромосоме ещё две хроматиды."),
    t("Meiosis II works like mitosis: the chromatids separate. The result is four haploid cells, and no two of them carry the same mix of genes.", "Մեյոզ II-ն ընթանում է միտոզի պես․ քրոմատիդները բաժանվում են։ Արդյունքում ստացվում է չորս հապլոիդ բջիջ, և դրանցից ոչ մի երկուսը գեների նույն խառնուրդը չունեն։", "Мейоз II идёт как митоз: хроматиды расходятся. В итоге четыре гаплоидные клетки, и никакие две не несут одинаковый набор генов."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const near = i ? seg(k, 0, 0.55) : 0, swap = seg(k, 0.6, 1);
    const at = (j: number) => ({ x: lerp(START[j][0], j % 2 ? 9 : -9, near), y: lerp(START[j][1], j < 2 ? -22 : 22, near) });
    const turn = seg(p, 0, 0.18), split = seg(p, 0.2, 0.8);
    return (
      <g>
        {i < 2 ? (
          <g transform="translate(160,104)">
            <Cell d={cellPath(82, 82, 0, 0)} r={82}>
              <Nucleus r={48} />
              {SET.map(({ c, len }, j) => <Chromo key={j} {...at(j)} len={len} s={[[c], [c]]} />)}
              {i && swap > 0 ? [[RED, -5.6, 5.6], [PINK, 5.6, -5.6]].map(([c, a, b]) => {
                const x = lerp(+a, +b, swap), y = -22 + 5 * Math.sin(swap * Math.PI) * (c === RED ? 1 : -1);
                return <path key={c} d={`M${x},${y + 7} L${x + (x < 0 ? 0.9 : -0.9)},${y + 15}`} stroke={String(c)} strokeWidth="5.8" strokeLinecap="round" />;
              }) : null}
            </Cell>
          </g>
        ) : i === 2 ? (
          <g transform="translate(160,104)"><Dividing R={82} come={1} k={k} pairs={HOMOLOGS} /></g>
        ) : (["l", "r"] as const).map((side, n) => (
          <g key={side} transform={`translate(${n ? 229.7 : 90.3},104) rotate(${90 * turn})`}>
            <Dividing R={lerp(65.6, 57, split)} come={turn} k={split} pairs={HOMOLOGS.map((h, j) => ({ y: j ? 20 : -20, len: h.len, l: [h[side][0]], r: [h[side][1]], from: [j ? 5.2 : -5.2, 0] }))} />
          </g>
        ))}
        <Tag x={160} y={216}>{[
          "2n = 4",
          T(lang, "Crossing over", "Տրամախաչում", "Кроссинговер"),
          T(lang, "Meiosis I: 2 cells, n = 2", "Մեյոզ I․ 2 բջիջ, n = 2", "Мейоз I: 2 клетки, n = 2"),
          T(lang, "4 cells, n = 2, all different", "4 բջիջ, n = 2, բոլորը տարբեր", "4 клетки, n = 2, все разные"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- protein synthesis ---------------- */

const BASE: Record<string, string> = { A: "#ef4444", T: "#f59e0b", U: "#8b5cf6", G: "#16a34a", C: "#3b82f6" };
const PAIR: Record<string, string> = { T: "A", A: "U", C: "G", G: "C", U: "A" };
const TEMPLATE = "TACCGTAAACCG";
const MRNA = [...TEMPLATE].map((b) => PAIR[b]).join("");
const AMINO = ["Met", "Ala", "Phe", "Gly"];
const AMINO_C = ["#f97316", "#14b8a6", "#e11d48", "#6366f1"];
const X0 = 47, STEP = 18.5;
const codonX = (c: number) => X0 + c * STEP * 3 + STEP * 1.5;

/** One strand: a sugar–phosphate backbone with its bases on one side of it. */
function StrandOf({ seq, at, c, back }: { seq: string; at: (j: number) => number[]; c: string; back: number }) {
  const pts = [...seq].map((_, j) => at(j));
  return (
    <g>
      {pts.length > 1 ? <path d={dOf(curve(pts.map(([x, y]) => [x, y + back]), 4))} fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" /> : null}
      {pts.map(([x, y], j) => (
        <g key={j}>
          <rect x={x - 8} y={y - 7} width="16" height="14" rx="3" fill={BASE[seq[j]]} />
          <text x={x} y={y + 3.7} textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">{seq[j]}</text>
        </g>
      ))}
    </g>
  );
}

function Trna({ c, x, y, o = 1 }: { c: number; x: number; y: number; o?: number }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <path d="M0,-3 V-20 M0,-20 C-15,-14 -17,-28 -5,-27 M0,-20 C15,-14 17,-28 5,-27 M0,-20 V-33" fill="none" stroke="#7c5a1e" strokeWidth="5.4" strokeLinecap="round" />
      <path d="M0,-3 V-20 M0,-20 C-15,-14 -17,-28 -5,-27 M0,-20 C15,-14 17,-28 5,-27 M0,-20 V-33" fill="none" stroke="#e3b04b" strokeWidth="3.6" strokeLinecap="round" />
      {[...MRNA.slice(c * 3, c * 3 + 3)].map((b, j) => (
        <g key={j}>
          <rect x={(j - 1) * STEP - 8} y="-6" width="16" height="12" rx="3" fill={BASE[PAIR[b]]} />
          <text x={(j - 1) * STEP} y="3.4" textAnchor="middle" fontSize="9" fontWeight="900" fill="#fff">{PAIR[b]}</text>
        </g>
      ))}
    </g>
  );
}

const Amino = ({ j, x, y, r = 10.5 }: { j: number; x: number; y: number; r?: number }) => (
  <g>
    <Ball x={x} y={y} r={r} color={AMINO_C[j % 4]} />
    {j < 4 ? <text x={x} y={y + 3} textAnchor="middle" fontSize="8" fontWeight="900" fill="#fff" stroke={INK} strokeWidth="1.6" paintOrder="stroke">{AMINO[j]}</text> : null}
  </g>
);

const protein: Mech = {
  title: t("From gene to protein", "Գենից մինչև սպիտակուց", "От гена к белку"),
  caps: [
    t("Transcription: in the nucleus a gene unwinds and an mRNA copy is built on one DNA strand. RNA uses U instead of T.", "Տրանսկրիպցիա․ կորիզում գենը բացվում է, և ԴՆԹ-ի մի շղթայի վրա կառուցվում է իՌՆԹ-ի պատճենը։ ՌՆԹ-ում T-ի փոխարեն U է։", "Транскрипция: в ядре ген расплетается, и на одной цепи ДНК строится копия — иРНК. В РНК вместо T стоит U."),
    t("The mRNA leaves the nucleus through a nuclear pore and goes to a ribosome in the cytoplasm.", "իՌՆԹ-ն կորիզաթաղանթի ծակոտիով դուրս է գալիս կորիզից և գնում ցիտոպլազմայի ռիբոսոմ։", "иРНК выходит из ядра через ядерную пору и попадает к рибосоме в цитоплазме."),
    t("Translation: the ribosome reads the mRNA three bases at a time. For each codon a tRNA brings its amino acid: AUG is Met, GCA Ala, UUU Phe, GGC Gly.", "Տրանսլյացիա․ ռիբոսոմը կարդում է իՌՆԹ-ն երեքական հիմքով։ Յուրաքանչյուր կոդոնի համար տՌՆԹ-ն բերում է իր ամինաթթուն․ AUG-ն Met է, GCA-ն՝ Ala, UUU-ն՝ Phe, GGC-ն՝ Gly։", "Трансляция: рибосома читает иРНК по три основания. К каждому кодону тРНК приносит свою аминокислоту: AUG — Met, GCA — Ala, UUU — Phe, GGC — Gly."),
    t("The amino acids are joined by peptide bonds into a chain, which folds into a working protein.", "Ամինաթթուները միանում են պեպտիդային կապերով շղթայի մեջ, որը ծալվում է և դառնում աշխատող սպիտակուց։", "Аминокислоты соединяются пептидными связями в цепь, которая сворачивается в работающий белок."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    // transcription: how many bases the polymerase has passed
    const pos = i === 0 ? 17 * Math.min(1, p / 0.85) : 99;
    const baseX = (j: number) => X0 + (j + 0.5) * STEP;
    const rna = (j: number) => {
      if (i === 0) return [baseX(j), lerp(37, 80, seg(pos - j, 1.5, 4))];
      if (i > 1) return [baseX(j), 181];
      const f = seg(p * 1.75 - j * 0.045, 0, 0.8);
      return [f < 0.5 ? lerp(baseX(j), 160, seg(f, 0, 0.4)) : lerp(160, baseX(j), seg(f, 0.55, 1)), lerp(80, 181, seg(f, 0.25, 0.95))];
    };
    const u = Math.min(3.999, (p / 0.92) * 4), c = Math.floor(u), f = u - c;
    const head = c - 1 + (c ? seg(f, 0.6, 0.85) : 1);
    const middle = (n: number) => codonX(Math.max(0.5, n - 0.5));
    const ribX = lerp(middle(c - 1), middle(c), seg(f, 0, 0.3));
    const comeIn = seg(f, 0.15, 0.55);
    const folded = Array.from({ length: 24 }, (_, j) => {
      const a = 0.95 * Math.sqrt(j * 9 + 4), r = 2.6 * a;
      return [lerp(j < 4 ? 24 + j * 19 : 60 + j * 10.5, 160 + r * Math.cos(a) * 1.1, k), lerp(156 + 9 * Math.sin(j * 1.15), 157 + r * Math.sin(a) * 0.95, k)];
    });
    return (
      <g>
        <rect width="320" height="220" fill="#fdf6ea" />
        <path d="M0,0 H320 V98 Q160,108 0,98 Z" fill="#ebe5fd" />
        {["M0,98 Q72,103 144,103", "M176,103 Q248,103 320,98"].map((d) => <g key={d} fill="none"><path d={d} stroke="#9a86d8" strokeWidth="7" /><path d={d} stroke="#ebe5fd" strokeWidth="2" /></g>)}
        {[142, 178].map((x) => <Ball key={x} x={x} y={103} r={6.5} color="#7c6bc4" />)}
        <Tag x={8} y={92} anchor="start" color="#6d4fc0" plain>{T(lang, "nucleus", "կորիզ", "ядро")}</Tag>
        <Tag x={8} y={120} anchor="start" color="#047857" plain>{T(lang, "cytoplasm", "ցիտոպլազմա", "цитоплазма")}</Tag>
        {i === 0 ? <g opacity="0.9"><ellipse cx={baseX(pos - 1)} cy="47" rx="37" ry="33" fill="#bfe3c8" /><ellipse cx={baseX(pos - 1)} cy="47" rx="37" ry="33" fill="url(#lit-ball)" opacity="0.5" /></g> : null}
        <StrandOf seq={TEMPLATE} at={(j) => [baseX(j), 21]} c="#475569" back={-9} />
        <StrandOf seq={[...TEMPLATE].map((b) => (b === "A" ? "T" : PAIR[b])).join("")} at={(j) => [baseX(j), 37 + 25 * seg(pos - j, -1.2, 0) * (1 - seg(pos - j, 2.5, 4.5))]} c="#475569" back={9} />
        <Tag x={274} y={33} anchor="start" color="#334155" plain>{T(lang, "DNA", "ԴՆԹ", "ДНК")}</Tag>
        {i === 2 ? (
          <g>
            <ellipse cx={ribX} cy="191" rx="50" ry="13" fill="#d8b48a" /><ellipse cx={ribX} cy="191" rx="50" ry="13" fill="url(#lit-ball)" opacity="0.6" />
            <path d={`M${ribX - 58},172 C${ribX - 66},138 ${ribX - 34},122 ${ribX},124 C${ribX + 34},122 ${ribX + 66},138 ${ribX + 58},172 Z`} fill="#e8c9a0" />
            <path d={`M${ribX - 58},172 C${ribX - 66},138 ${ribX - 34},122 ${ribX},124 C${ribX + 34},122 ${ribX + 66},138 ${ribX + 58},172 Z`} fill="url(#lit-ball)" opacity="0.55" />
          </g>
        ) : null}
        {i < 3 ? <StrandOf seq={i ? MRNA : MRNA.slice(0, Math.max(0, Math.min(12, Math.floor(pos))))} at={rna} c="#c2410c" back={9} /> : null}
        {i < 3 && (i || pos > 13) ? <Tag x={274} y={i === 0 ? 84 : i === 1 ? lerp(84, 185, seg(p, 0.3, 0.8)) : 185} anchor="start" color="#c2410c" plain>{T(lang, "mRNA", "իՌՆԹ", "иРНК")}</Tag> : null}
        {i === 2 ? (
          <g>
            {c > 1 ? <Trna c={c - 2} x={codonX(c - 2) - 30 * f} y={167 - 26 * f} o={1 - seg(f, 0.05, 0.4)} /> : null}
            {c > 0 ? <Trna c={c - 1} x={codonX(c - 1)} y={167} /> : null}
            <Trna c={c} x={lerp(codonX(c) + 70, codonX(c), comeIn)} y={lerp(158, 167, comeIn)} o={seg(f, 0.1, 0.25)} />
            {head > 0.05 ? <path d={dOf(Array.from({ length: c + 1 }, (_, j) => [j === c && f < 0.6 ? codonX(c - 1) : codonX(head) - (head - j) * 23, 124]))} stroke="#475569" strokeWidth="3" /> : null}
            {Array.from({ length: c + 1 }, (_, j) => (
              <g key={j} opacity={j === c ? seg(f, 0.1, 0.25) : 1}>
                {j === c ? <Amino j={j} x={lerp(codonX(c) + 70, codonX(c), comeIn)} y={lerp(115, 124, comeIn)} /> : <Amino j={j} x={codonX(head) - (head - j) * 23} y={124} />}
              </g>
            ))}
          </g>
        ) : null}
        {i === 3 ? (
          <g>
            <path d={dOf(folded)} fill="none" stroke="#475569" strokeWidth="3" />
            {folded.map((_, n) => { const j = 23 - n; return <Amino key={j} j={j} x={folded[j][0]} y={folded[j][1]} r={j < 4 ? 9.5 : 7.5} />; })}
          </g>
        ) : null}
        <Tag x={160} y={214}>{[
          T(lang, "Transcription: DNA → mRNA", "Տրանսկրիպցիա․ ԴՆԹ → իՌՆԹ", "Транскрипция: ДНК → иРНК"),
          T(lang, "mRNA leaves the nucleus", "իՌՆԹ-ն դուրս է գալիս կորիզից", "иРНК выходит из ядра"),
          T(lang, "Translation: codon → amino acid", "Տրանսլյացիա․ կոդոն → ամինաթթու", "Трансляция: кодон → аминокислота"),
          T(lang, "Protein: Met–Ala–Phe–Gly…", "Սպիտակուց․ Met–Ala–Phe–Gly…", "Белок: Met–Ala–Phe–Gly…"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- photosynthesis ---------------- */

const ATOMS: Record<string, Array<[number, number, number, string]>> = {
  "H₂O": [[-4.5, 3.5, 3, "#f8fafc"], [4.5, 3.5, 3, "#f8fafc"], [0, 0, 4.6, "#ef4444"]],
  "O₂": [[-3.4, 0, 4.6, "#ef4444"], [3.4, 0, 4.6, "#ef4444"]],
  "CO₂": [[-6.4, 0, 4.4, "#ef4444"], [6.4, 0, 4.4, "#ef4444"], [0, 0, 4.4, "#475569"]],
};

function Mol({ x, y, f, o = 1 }: { x: number; y: number; f: string; o?: number }) {
  return (
    <g opacity={o}>
      {ATOMS[f].map(([dx, dy, r, c], j) => <Ball key={j} x={x + dx} y={y + dy} r={r} color={c} />)}
      <text x={x} y={y - 7} textAnchor="middle" fontSize="8" fontWeight="900" fill={INK} stroke="#fff" strokeWidth="2.4" paintOrder="stroke">{f}</text>
    </g>
  );
}

/** Molecules following each other along a path without a visible jump. */
const Stream = ({ path, f, p, n = 3 }: { path: number[][]; f: string; p: number; n?: number }) => (
  <g>{Array.from({ length: n }, (_, j) => { const s = (p + j / n) % 1, q = along(path, s); return <Mol key={j} x={q.x} y={q.y} f={f} o={Math.min(1, 8 * s, 8 * (1 - s))} />; })}</g>
);

const WATER_IN = curve([[60, 130], [82, 112], [94, 98], [98, 76]]);
const O2_OUT = curve([[142, 84], [166, 112], [204, 132], [222, 164], [206, 196]]);
const CO2_IN = curve([[292, 194], [240, 178], [228, 160], [218, 124], [196, 84]]);
const SPONGE = [[112, 124, 15], [140, 146, 14], [168, 128, 15], [174, 153, 9], [262, 126, 16], [290, 146, 15], [262, 154, 9], [300, 116, 11], [106, 151, 11]];

const Chloroplast = ({ x, y, a = 90, on }: { x: number; y: number; a?: number; on?: boolean }) => (
  <g transform={`translate(${x},${y}) rotate(${a})`}>
    <ellipse rx="6" ry="3.4" fill={on ? "#22a045" : "#2f8f3f"} /><path d="M-3.5,0 h7" stroke="#14532d" strokeWidth="1.6" strokeDasharray="1.6 1" />
  </g>
);

const photosynth: Mech = {
  title: t("Photosynthesis in a leaf", "Ֆոտոսինթեզ տերևում", "Фотосинтез в листе"),
  caps: [
    t("Chlorophyll in the chloroplasts absorbs red and blue light. Green light is mostly reflected, which is why leaves look green.", "Քլորոպլաստների քլորոֆիլը կլանում է կարմիր և կապույտ լույսը։ Կանաչ լույսը հիմնականում անդրադառնում է, ուստի տերևները կանաչ են երևում։", "Хлорофилл в хлоропластах поглощает красный и синий свет. Зелёный в основном отражается, поэтому листья кажутся зелёными."),
    t("Water comes up from the roots. Light energy splits it, and the oxygen leaves the leaf through the stomata.", "Ջուրը բարձրանում է արմատներից։ Լույսի էներգիան ճեղքում է այն, և թթվածինը հեռանում է տերևից հերձանցքներով։", "Вода поднимается от корней. Энергия света расщепляет её, и кислород выходит из листа через устьица."),
    t("Carbon dioxide from the air enters through the same stomata.", "Օդի ածխաթթու գազը ներս է մտնում նույն հերձանցքներով։", "Углекислый газ из воздуха входит через те же устьица."),
    t("Using the stored light energy, the chloroplast builds glucose from CO₂ and the hydrogen of water: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.", "Պահեստավորված լույսի էներգիայով քլորոպլաստը CO₂-ից և ջրի ջրածնից կառուցում է գլյուկոզ․ 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂։", "С помощью запасённой энергии света хлоропласт строит глюкозу из CO₂ и водорода воды: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const lit = Math.max(0, Math.sin(p * Math.PI * 6)) * 0.5 + 0.3;
    const sugar = along([[146, 86], [128, 110], [84, 128], [70, 140]], seg(p, 0.45, 0.8));
    return (
      <g>
        <rect width="320" height="220" fill="url(#mat-sky)" />
        <Glow x={26} y={16} r={34} /><Ball x={26} y={16} r={12} color="#fbbf24" />
        {/* a leaf cut across: waxy skin, palisade cells, spongy cells with air between them */}
        <rect y="48" width="320" height="126" fill="#eaf7d5" />
        <rect y="46" width="320" height="3" fill="#a8cf6a" />
        {Array.from({ length: 9 }, (_, j) => <rect key={j} x={j * 36 - 2} y="49" width="35" height="10" rx="4" fill="#d5efb0" stroke="#8fbf57" strokeWidth="0.8" />)}
        {Array.from({ length: 11 }, (_, j) => (
          <g key={j}>
            <rect x={j * 29 + 2} y="60" width="27" height="44" rx="8" fill="#b7e08a" stroke="#6aa53c" strokeWidth="1" />
            {[[7, 72], [7, 90], [21, 78], [21, 95]].map(([x, y], m) => <Chloroplast key={m} x={j * 29 + x} y={y} on />)}
          </g>
        ))}
        {SPONGE.map(([x, y, r], j) => (
          <g key={j}>
            <circle cx={x} cy={y} r={r} fill="#c3e79b" stroke="#6aa53c" />
            <Chloroplast x={x - r * 0.55} y={y - 2} a={70} /><Chloroplast x={x + r * 0.4} y={y + r * 0.5} a={-40} />
          </g>
        ))}
        <ellipse cx="54" cy="134" rx="32" ry="24" fill="#d5efb0" stroke="#6aa53c" />
        {[[42, 124], [56, 121], [69, 127], [49, 133]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r="6" fill="#8ed0f4" stroke="#2b7cb3" strokeWidth="1.8" />)}
        {[[42, 146], [55, 148], [67, 143]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r="4.6" fill="#f7c98b" stroke="#b7792f" strokeWidth="1.2" />)}
        {[0, 34, 68, 102, 136, 170, 250, 284].map((x) => <rect key={x} x={x} y="164" width="33" height="10" rx="4" fill="#d5efb0" stroke="#8fbf57" strokeWidth="0.8" />)}
        {/* the stoma between its two guard cells */}
        <path d="M205,161 Q222,163 221,178 Q206,182 203,172 Z M249,161 Q232,163 233,178 Q248,182 251,172 Z" fill="#7cc24e" stroke="#3f7d22" />
        {[[70, 74, "#ef4444"], [128, 72, "#3b82f6"], [186, 78, "#ef4444"]].map(([x, y, c], j) => <g key={j}><Glow x={+x} y={+y + 6} r={13} opacity={lit} /><Photon x1={34 + j * 8} y1={26 - j * 3} x2={+x} y2={+y} color={String(c)} waves={4 + j * 2} /></g>)}
        <Photon x1={48} y1={13} x2={236} y2={58} color="#22c55e" waves={9} />
        <Photon x1={236} y1={56} x2={296} y2={14} color="#22c55e" waves={4} />
        {i >= 1 ? <Stream path={WATER_IN} f="H₂O" p={p} n={2} /> : null}
        {i >= 1 ? <Stream path={O2_OUT} f="O₂" p={p} /> : null}
        {i >= 2 ? <Stream path={CO2_IN} f="CO₂" p={p} /> : null}
        {i === 3 ? (
          <g transform={`translate(${sugar.x},${sugar.y}) scale(${0.4 + 0.6 * seg(k, 0, 0.5)})`} opacity={seg(p, 0.02, 0.2)}>
            <polygon points="-13,0 -7,-10 7,-10 13,0 7,10 -7,10" fill="#fde047" stroke="#a16207" strokeWidth="2" /><circle cx="7" cy="-10" r="3" fill="#ef4444" />
            <text y="20" textAnchor="middle" fontSize="9" fontWeight="900" fill="#713f12" stroke="#fff" strokeWidth="2.6" paintOrder="stroke">C₆H₁₂O₆</text>
          </g>
        ) : null}
        <Tag x={160} y={213}>{[
          T(lang, "Light is absorbed", "Լույսը կլանվում է", "Свет поглощается"),
          T(lang, "Water in, oxygen out", "Ջուրը ներս, թթվածինը դուրս", "Вода внутрь, кислород наружу"),
          T(lang, "Carbon dioxide in", "Ածխաթթու գազը ներս", "Углекислый газ внутрь"),
          "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- enzyme ---------------- */

const HALF = ["M160,82 C150,78 139,83 138,97 C140,117 147,132 160,135 Z", "M160,82 C170,78 181,83 182,97 C180,117 173,132 160,135 Z"];

/** The substrate, shifted by x, y; `split` moves its two halves apart. */
function Substrate({ x = 0, y = 0, split = 0, lift = 0, a = 0, o }: { x?: number; y?: number; split?: number; lift?: number; a?: number; o?: number }) {
  return (
    <g opacity={o} transform={`translate(${x},${y}) rotate(${a} 160 108)`}>
      {HALF.map((d, j) => (
        <g key={j} transform={`translate(${(j ? 1 : -1) * split},${-lift}) rotate(${(j ? 1 : -1) * split * 0.5} 160 108)`}>
          <Lit d={d} c={j ? "#38a3e0" : "#f58b3c"} lit="ball" stroke={j ? "#1a6fa3" : "#b9581a"} />
        </g>
      ))}
    </g>
  );
}

const enzyme: Mech = {
  title: t("How an enzyme works", "Ինչպես է աշխատում ֆերմենտը", "Как работает фермент"),
  caps: [
    t("An enzyme is a protein with an active site: a pocket shaped to fit one kind of molecule, its substrate.", "Ֆերմենտը սպիտակուց է ակտիվ կենտրոնով․ դա մի փոսիկ է, որի ձևը համապատասխանում է մեկ տեսակի մոլեկուլի՝ սուբստրատին։", "Фермент — это белок с активным центром: углублением, по форме подходящим к одному виду молекул, субстрату."),
    t("The substrate fits into the active site like a key into a lock, and the enzyme hugs it slightly tighter.", "Սուբստրատը տեղավորվում է ակտիվ կենտրոնում, ինչպես բանալին՝ կողպեքում, և ֆերմենտը մի փոքր ավելի ամուր է գրկում այն։", "Субстрат входит в активный центр, как ключ в замок, и фермент чуть плотнее его обхватывает."),
    t("While it is held, a bond in the substrate breaks much faster than it would on its own. Two products come out.", "Քանի դեռ այն պահված է, սուբստրատի կապը քանդվում է շատ ավելի արագ, քան ինքնուրույն։ Դուրս են գալիս երկու արգասիք։", "Пока субстрат удерживается, связь в нём рвётся гораздо быстрее, чем сама по себе. Выходят два продукта."),
    t("The enzyme is not used up: it is ready for the next molecule. Heat or the wrong pH can bend its shape and stop it working.", "Ֆերմենտը չի ծախսվում և պատրաստ է հաջորդ մոլեկուլին։ Տաքությունը կամ ոչ ճիշտ pH-ը կարող են աղավաղել նրա ձևը և դադարեցնել աշխատանքը։", "Фермент не расходуется и готов к следующей молекуле. Нагрев или неподходящий pH могут исказить его форму и остановить работу."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const hug = i === 1 ? seg(p, 0.45, 0.7) : i === 2 ? 1 - seg(p, 0.25, 0.5) : 0;
    const l = 132 + 5 * hug, r = 188 - 5 * hug;
    const body = `M${l},94 C${l + 1},116 144,138 160,139 C176,138 ${r - 1},116 ${r},94 C212,82 250,100 247,138 C250,176 204,195 160,193 C116,196 72,178 74,140 C70,102 106,82 ${l},94 Z`;
    const sway = Math.sin(p * Math.PI * 2) * 2;
    return (
      <g>
        <rect width="320" height="220" fill="#eef6fd" />
        {scatter(26, 6, 6, 308, 190, 9).map((q, j) => <circle key={j} cx={q.x + 3 * Math.sin(p * 6.283 + j)} cy={q.y + 3 * Math.cos(p * 6.283 + 2 * j)} r="2.2" fill="#b9dcf5" opacity="0.7" />)}
        <Lit d={body} c="#9b87e8" lit="ball" stroke="#5b46b8" w={1.4} />
        <g opacity="0.22">{[[98, 122, 15], [100, 156, 16], [130, 172, 15], [164, 164, 14], [196, 172, 15], [222, 152, 16], [222, 118, 15]].map(([x, y, s], j) => <circle key={j} cx={x} cy={y} r={s} fill="url(#lit-ball)" />)}</g>
        <Tag x={160} y={168} plain color="#fff">{T(lang, "enzyme", "ֆերմենտ", "фермент")}</Tag>
        {i === 0 ? <Substrate x={lerp(112, 0, k)} y={lerp(-52, -36, k) + sway} a={lerp(70, 0, k)} /> : null}
        {i === 1 ? <Substrate y={lerp(-36, 0, seg(p, 0, 0.5))} /> : null}
        {i === 2 ? <Substrate split={2.5 * seg(p, 0.1, 0.25) + 52 * seg(p, 0.35, 0.8)} lift={38 * seg(p, 0.35, 0.75)} /> : null}
        {i === 2 && p < 0.4 ? <path d="M160,84 L156,97 L164,107 L157,119 L160,133" fill="none" stroke="#fde047" strokeWidth="2.4" opacity={seg(p, 0.05, 0.15) * (1 - seg(p, 0.28, 0.4))} /> : null}
        {i === 3 ? <g><Substrate split={lerp(54.5, 104, k)} lift={lerp(38, 46, k)} o={1 - 0.45 * k} /><Substrate x={lerp(40, 0, k)} y={lerp(-130, -36, k)} a={lerp(-50, 0, k)} /></g> : null}
        <Tag x={160} y={211}>{[
          T(lang, "Substrate and active site", "Սուբստրատ և ակտիվ կենտրոն", "Субстрат и активный центр"),
          T(lang, "Enzyme–substrate complex", "Ֆերմենտ–սուբստրատ համալիր", "Фермент-субстратный комплекс"),
          T(lang, "Products released", "Արգասիքներն ազատվում են", "Продукты высвобождаются"),
          T(lang, "Enzyme unchanged", "Ֆերմենտն անփոփոխ է", "Фермент не изменился"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- fertilisation and cleavage ---------------- */

/** A sperm cell with its head at x, y, swimming towards angle a; its tail beats eight times per phase. */
function Sperm({ x, y, a, p, tail = 1 }: { x: number; y: number; a: number; p: number; tail?: number }) {
  const pts = Array.from({ length: 13 }, (_, j) => [-6 - j * 3 * tail, Math.sin(j * 0.75 - p * Math.PI * 16) * (0.6 + j * 0.32)]);
  return (
    <g transform={`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${a})`}>
      {tail > 0.05 ? <path d={dOf(pts)} fill="none" stroke="#51708f" strokeWidth="1.3" strokeLinecap="round" /> : null}
      {tail > 0.05 ? <path d="M-10,0 H-4" stroke="#3b5a7a" strokeWidth="3" strokeLinecap="round" /> : null}
      <ellipse rx="6" ry="3.8" fill="#7fa8d6" /><ellipse rx="6" ry="3.8" fill="url(#lit-ball)" /><ellipse cx="-0.6" rx="3.6" ry="2.4" fill="#1d4ed8" />
    </g>
  );
}

/** Centres of 2, 4 and 8 cells inside the same coat, daughters next to their mother in the list. */
const CLEAVE = [
  [[0, 0]],
  [[-25, 0], [25, 0]],
  [[-22, -23], [-22, 23], [22, -23], [22, 23]],
  [[-23, -23], [0, -26], [-23, 23], [-26, 0], [23, -23], [26, 0], [23, 23], [0, 26]],
];
const CLEAVE_R = [57, 36, 30, 24];

const fertilize: Mech = {
  title: t("Fertilisation and the first divisions", "Բեղմնավորում և առաջին բաժանումները", "Оплодотворение и первые деления"),
  caps: [
    t("Many sperm cells reach the egg. Each carries a haploid set (n) of chromosomes, and so does the egg.", "Շատ սպերմատոզոիդներ հասնում են ձվաբջջին։ Յուրաքանչյուրը կրում է քրոմոսոմների հապլոիդ (n) հավաքակազմ, ինչպես և ձվաբջիջը։", "К яйцеклетке подплывает много сперматозоидов. Каждый несёт гаплоидный (n) набор хромосом, как и яйцеклетка."),
    t("Only one sperm gets in. At once the egg's coat changes so that no other sperm can enter.", "Ներս է մտնում միայն մեկ սպերմատոզոիդ։ Անմիջապես ձվաբջջի թաղանթը փոխվում է, որ ուրիշ սպերմատոզոիդ չկարողանա ներթափանցել։", "Внутрь проникает только один сперматозоид. Сразу оболочка яйцеклетки меняется, и другие уже не могут войти."),
    t("The two nuclei fuse: the zygote has a full diploid set (2n), half from each parent.", "Երկու կորիզները միաձուլվում են․ զիգոտն ունի լրիվ դիպլոիդ հավաքակազմ (2n), կեսը՝ յուրաքանչյուր ծնողից։", "Два ядра сливаются: у зиготы полный диплоидный набор (2n), половина от каждого родителя."),
    t("Cleavage: the zygote divides by mitosis into 2, 4, 8 and more cells without growing, the start of the embryo.", "Ճեղքավորում․ զիգոտը միտոզով բաժանվում է 2, 4, 8 և ավելի բջիջների՝ առանց աճելու։ Սա սաղմի սկիզբն է։", "Дробление: зигота делится митозом на 2, 4, 8 и больше клеток, не увеличиваясь в размере. Так начинается зародыш."),
  ],
  draw: (i, p, lang) => {
    const angles = [200, 160, 238, 122, 298, 62, 20];
    const g = Math.min(2.999, (p / 0.9) * 3), now = Math.floor(g), part = seg(g - now, 0.25, 0.85);
    const cells = 2 ** (part > 0.5 ? now + 1 : now);
    const inn = i === 1 ? seg(p, 0.05, 0.55) : 1, block = i === 0 ? 0 : i === 1 ? seg(p, 0.3, 0.8) : 1;
    const pro = (x: number, y: number, r: number, c: string, s: string) => <g><Ball x={x} y={y} r={r} color={c} /><text x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff" stroke={INK} strokeWidth="2" paintOrder="stroke">{s}</text></g>;
    const meet = i === 2 ? seg(p, 0.05, 0.5) : 0, fuse = i === 2 ? seg(p, 0.5, 0.75) : 0;
    const zona = 2 * Math.PI * 67;
    return (
      <g>
        <rect width="320" height="220" fill="#fdeef0" />
        <circle cx="160" cy="102" r="67" fill="#f8e3b8" fillOpacity="0.6" stroke="#dba75a" strokeWidth="1.2" />
        {/* the coat hardens starting from the place where the sperm went in */}
        {block > 0 ? [1, -1].map((s) => <circle key={s} cx="160" cy="102" r="65" fill="none" stroke="#b9722c" strokeWidth="6" strokeDasharray={`${(zona * block) / 2} ${zona}`} transform={`rotate(20 160 102) scale(1 ${s}) ${s < 0 ? "translate(0 -204)" : ""}`} />) : null}
        {i < 3 ? (
          <g>
            <Ball x={160} y={102} r={57} color="#fbd38d" />
            {scatter(24, 118, 62, 84, 80, 6).map((q, j) => <circle key={j} cx={q.x} cy={q.y} r="1.6" fill="#d9954a" opacity="0.5" />)}
          </g>
        ) : null}
        {i < 3 ? angles.map((a, j) => {
          if (i >= 1 && j === 6) return null;
          const r = (a * Math.PI) / 180, dist = i === 0 ? lerp(150 + (j % 3) * 12, 75, Math.min(1, p / (0.7 + (j % 4) * 0.08))) : 75;
          const o = i === 2 ? 1 - seg(p, 0.1, 0.6) : 1;
          return <g key={j} opacity={o}><Sperm x={160 + Math.cos(r) * dist} y={102 + Math.sin(r) * dist} a={a + 180 + 5 * Math.sin(p * 12.566 + j)} p={p + j / 24} /></g>;
        }) : null}
        {i < 2 ? pro(142, 96, 14, "#e58a8a", i ? "n" : "") : null}
        {i === 1 ? <g><g opacity={1 - seg(p, 0.6, 0.8)}><Sperm x={160 + Math.cos(0.349) * lerp(75, 36, inn)} y={102 + Math.sin(0.349) * lerp(75, 36, inn)} a={200} p={p} tail={1 - seg(p, 0.3, 0.6)} /></g><g opacity={seg(p, 0.6, 0.8)}>{pro(193.8, 114.3, 12, "#6b9be0", "n")}</g></g> : null}
        {i === 2 ? (
          <g>
            <g opacity={1 - fuse}>{pro(lerp(142, 151, meet), lerp(96, 101, meet), 14, "#e58a8a", "n")}{pro(lerp(193.8, 171, meet), lerp(114.3, 104, meet), 12, "#6b9be0", "n")}</g>
            <g opacity={fuse}>{pro(160, 102, 18, "#a78bda", "2n")}</g>
          </g>
        ) : null}
        {i === 3 ? CLEAVE[now + 1].map((_, n, all) => {
          // the back layer first, then the front one
          const j = (n * 2) % all.length + (n * 2 >= all.length ? 1 : 0), q = all[j];
          const m = CLEAVE[now][Math.floor(j / 2)], r = lerp(CLEAVE_R[now], CLEAVE_R[now + 1], part);
          const x = 160 + lerp(m[0], q[0], part), y = 102 + lerp(m[1], q[1], part);
          return <g key={j}><circle cx={x} cy={y} r={r + 0.7} fill="#b9722c" opacity={part ? 1 : 0} /><Ball x={x} y={y} r={r} color="#fbd38d" /><circle cx={x} cy={y} r={r * 0.3} fill="#a78bda" opacity="0.75" /></g>;
        }) : null}
        <Tag x={160} y={210}>{[
          T(lang, "Sperm (n) and egg (n)", "Սպերմատոզոիդ (n) և ձվաբջիջ (n)", "Сперматозоид (n) и яйцеклетка (n)"),
          T(lang, "One sperm enters", "Ներս է մտնում մեկ սպերմատոզոիդ", "Входит один сперматозоид"),
          T(lang, "Zygote: 2n", "Զիգոտ․ 2n", "Зигота: 2n"),
          cells === 1 ? T(lang, "Zygote: 2n", "Զիգոտ․ 2n", "Зигота: 2n") : T(lang, `Cleavage: ${cells} cells`, `Ճեղքավորում․ ${cells} բջիջ`, `Дробление: ${cells} клет${cells < 5 ? "ки" : "ок"}`),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- immune response ---------------- */

/** A rod-shaped bacterium with waving flagella. */
function Microbe({ x, y, p, a = 0, o = 1, s = 1 }: { x: number; y: number; p: number; a?: number; o?: number; s?: number }) {
  const w = Math.sin(p * Math.PI * 8 + x) * 2.5;
  return (
    <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
      <path d={`M-9,-1 q-5,${-3 - w} -9,0 t-8,${w} M-9,2 q-5,${3 + w} -9,1 t-7,${-w}`} fill="none" stroke="#3f8f4d" strokeWidth="1" />
      <rect x="-10" y="-5" width="20" height="10" rx="5" fill="#35a54a" /><rect x="-10" y="-5" width="20" height="10" rx="5" fill="url(#lit-bar)" stroke="#1c6b2c" strokeWidth="0.8" />
      <path d="M-5,0 q2.5,-2.5 5,0 t5,0" fill="none" stroke="#14532d" strokeWidth="1" />
    </g>
  );
}

function Antibody({ x, y, a = 0 }: { x: number; y: number; a?: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${a})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0,10 V1 L-5.5,-6 M0,1 L5.5,-6" stroke="#4c1d95" strokeWidth="3.6" /><path d="M0,10 V1 L-5.5,-6 M0,1 L5.5,-6" stroke="#a78bfa" strokeWidth="1.8" />
    </g>
  );
}

/** A white cell with a big round nucleus. */
const Lymph = ({ x, y, r, s }: { x: number; y: number; r: number; s?: string }) => (
  <g>
    <Ball x={x} y={y} r={r} color="#cfc3f5" /><Ball x={x + 1} y={y + 1} r={r * 0.68} color="#7c55d0" />
    {s ? <text x={x + 1} y={y + 5} textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">{s}</text> : null}
  </g>
);

const GERMS = [[104, 100], [136, 124], [166, 98], [122, 158], [188, 134], [160, 164]];

const immune: Mech = {
  title: t("How the body fights an infection", "Ինչպես է օրգանիզմը պայքարում վարակի դեմ", "Как организм борется с инфекцией"),
  caps: [
    t("Bacteria get in through a cut in the skin and start to multiply.", "Մանրէները ներթափանցում են մաշկի վերքի միջով և սկսում բազմանալ։", "Бактерии попадают через порез на коже и начинают размножаться."),
    t("Phagocytes, white blood cells, crawl to the spot and swallow the bacteria. Mechnikov discovered this in 1882.", "Ֆագոցիտները՝ արյան սպիտակ բջիջները, սողում են այդ տեղը և կուլ տալիս մանրէներին։ Սա 1882 թվականին հայտնաբերել է Մեչնիկովը։", "Фагоциты, белые клетки крови, подползают к месту и поглощают бактерии. Это открыл Мечников в 1882 году."),
    t("Lymphocytes recognise the bacteria's antigens and make antibodies: Y-shaped proteins that stick to that one antigen and clump the bacteria together.", "Լիմֆոցիտները ճանաչում են մանրէների անտիգենները և արտադրում հակամարմիններ՝ Y-աձև սպիտակուցներ, որոնք կպչում են հենց այդ անտիգենին և կպցնում մանրէներն իրար։", "Лимфоциты узнают антигены бактерий и вырабатывают антитела: белки в форме буквы Y, которые прилипают именно к этому антигену и склеивают бактерии."),
    t("Memory cells stay in the blood for years. Next time the same germ is beaten before you feel ill. A vaccine trains this memory safely.", "Հիշողության բջիջները արյան մեջ մնում են տարիներ։ Հաջորդ անգամ նույն մանրէն հաղթահարվում է, մինչև հիվանդ զգաս։ Պատվաստանյութն այդ հիշողությունը մարզում է անվտանգ կերպով։", "Клетки памяти остаются в крови годами. В следующий раз тот же микроб побеждён раньше, чем ты почувствуешь болезнь. Вакцина безопасно тренирует эту память."),
  ],
  draw: (i, p, lang) => {
    // the phagocyte crawls over the first three bacteria, one after another
    const px = i === 1 ? lerp(18, 158, seg(p, 0, 0.8)) : 158, py = 108 + 6 * Math.sin((px - 18) / 22);
    const wob = (j: number) => 4 * Math.sin(p * Math.PI * 4 + j * 2.1);
    const skin = Array.from({ length: 12 }, (_, j) => {
      const a = (j / 12) * 2 * Math.PI, r = 33 + (j % 3 === 0 ? 7 : -2) + wob(j);
      return [px + r * Math.cos(a) * 1.12, py + r * Math.sin(a) * 0.95];
    });
    const heal = i === 3 ? 1 : 0;
    return (
      <g>
        <rect width="320" height="220" fill="#fbdcd6" />
        {scatter(46, 0, 56, 320, 140, 12).map((q, j) => <ellipse key={j} cx={q.x} cy={q.y} rx="9" ry="3" fill="#f5c3bb" transform={`rotate(${(j * 37) % 60 - 30} ${q.x} ${q.y})`} />)}
        {/* skin: dead flat cells on top, living ones below */}
        <path d={heal ? "M0,0 H320 V46 H0 Z" : "M0,0 H136 L150,50 L164,0 H320 V46 Q240,52 158,46 L150,52 L142,46 Q80,52 0,46 Z"} fill="#eeb78e" />
        {[0, 1, 2].map((r) => Array.from({ length: 12 }, (_, j) => { const x = j * 28 - (r % 2) * 14; return !heal && x > 114 + r * 6 && x < 160 - r * 6 ? null : <ellipse key={`${r}${j}`} cx={x + 14} cy={8 + r * 15} rx="12.5" ry={4 + r * 1.4} fill="#f8d2b0" stroke="#d99a6c" strokeWidth="0.7" />; }))}
        {i < 3 ? <path d="M136,0 L150,52 L164,0 Z" fill="#fbfcff" /> : null}
        {i < 3 ? <path d="M136,0 L150,52 L164,0" fill="none" stroke="#d0443e" strokeWidth="2.5" /> : null}
        {i === 0 ? GERMS.map(([x, y], j) => {
          // three get in, then each divides in two
          const s = seg(p, (j % 3) * 0.08, 0.45 + (j % 3) * 0.08), d = seg(p, 0.6, 0.85), m = GERMS[j % 3];
          return <Microbe key={j} p={p} a={j * 40 - 60} x={lerp(lerp(150, m[0], seg(s, 0.4, 1)), x, d)} y={lerp(lerp(-14, m[1], s), y, d)} />;
        }) : null}
        {i === 1 ? (
          <g>
            <Lit d={`${dOf(curve([...skin, skin[0]], 5))}Z`} c="#c8d3f7" lit="ball" stroke="#5a6fc4" w={1.5} o={0.92} />
            {[[-12, -8, 9], [0, 4, 9], [13, -4, 9]].map(([x, y, r], j) => <Ball key={j} x={px + x - 6} y={py + y - 6} r={r} color="#5566c9" />)}
            {GERMS.map(([x, y], j) => {
              const eaten = j < 3 ? seg(px, [82, 112, 142][j], [98, 128, 156][j]) : 0;
              const vx = px + [-14, 6, 22][j % 3], vy = py + [17, 20, 12][j % 3];
              return (
                <g key={j}>
                  {eaten > 0 ? <circle cx={lerp(x, vx, eaten)} cy={lerp(y, vy, eaten)} r={10 * eaten} fill="#fdf2c4" stroke="#8a93cf" /> : null}
                  <Microbe p={p} a={j * 40 - 60} x={lerp(x, vx, eaten)} y={lerp(y, vy, eaten)} s={1 - 0.45 * eaten} o={1 - 0.5 * eaten * seg(p, 0.6, 0.95)} />
                </g>
              );
            })}
          </g>
        ) : null}
        {i === 2 ? (
          <g>
            <Lymph x={278} y={84} r={23} />
            {GERMS.slice(3).map(([x, y], j) => {
              const c = seg(p, 0.5, 0.85), cx = lerp(x, [152, 176, 162][j], c), cy = lerp(y, [134, 142, 158][j], c), a = lerp(j * 40 + 60, [10, 80, 150][j], c);
              return (
                <g key={j}>
                  <Microbe p={p} a={a} x={cx} y={cy} />
                  {[[-9, -12, 180 - 25], [10, 11, -25]].map(([dx, dy, b], m) => { const f = seg(p, 0.05 + j * 0.05 + m * 0.08, 0.5); return <Antibody key={m} x={lerp(262, cx + dx, f)} y={lerp(94, cy + dy, f)} a={lerp(b + 160, b, f)} />; })}
                </g>
              );
            })}
          </g>
        ) : null}
        {i === 3 ? (
          <g>
            <rect y="66" width="320" height="104" fill="#e8908c" /><rect y="66" width="320" height="104" fill="url(#lit-bar)" opacity="0.5" />
            <path d="M0,66 H320 M0,170 H320" stroke="#b8453f" strokeWidth="5" />
            {Array.from({ length: 9 }, (_, j) => { const x = ((j * 40 + p * 40) % 360) - 20, y = [84, 150, 118][j % 3]; return <g key={j}><ellipse cx={x} cy={y} rx="11" ry="7" fill="#c9302c" /><ellipse cx={x} cy={y} rx="5.5" ry="3" fill="#a32420" /></g>; })}
            {[[62, 100], [262, 142]].map(([x, y], j) => <Lymph key={j} x={x} y={y + 2 * Math.sin(p * 6.283 + j)} r={18} s="M" />)}
            {(() => {
              const come = seg(p, 0, 0.4), x = lerp(330, 164, come), y = 112;
              return <g><Microbe p={p} x={x} y={y} a={180} o={1 - 0.6 * seg(p, 0.75, 0.95)} />{[[-6, -13, 180], [7, -13, 180], [-6, 13, 0], [8, 13, 0]].map(([dx, dy, a], j) => { const f = seg(p, 0.25 + j * 0.04, 0.6); return <Antibody key={j} x={lerp(j % 2 ? 250 : 74, x + dx, f)} y={lerp(j % 2 ? 132 : 104, y + dy, f)} a={a} />; })}</g>;
            })()}
          </g>
        ) : null}
        <Tag x={160} y={212}>{[
          T(lang, "Bacteria enter", "Մանրէները ներթափանցում են", "Бактерии проникают"),
          T(lang, "Phagocytosis", "Ֆագոցիտոզ", "Фагоцитоз"),
          T(lang, "Antibodies bind the antigens", "Հակամարմինները կապվում են անտիգեններին", "Антитела связывают антигены"),
          T(lang, "Memory cells: immunity", "Հիշողության բջիջներ․ անձեռնմխելիություն", "Клетки памяти: иммунитет"),
        ][i]}</Tag>
      </g>
    );
  },
};

export const BIO_A: Record<string, Mech> = { mitosis, meiosis, protein, photosynth, enzyme, fertilize, immune };
