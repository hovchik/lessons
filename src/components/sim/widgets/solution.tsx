"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import { cn } from "@/lib/utils";
import type { SimProps } from "../sim-block";
import { chemText } from "../chem-draw";
import { Choice, Note, Readouts, Slider, Stage, fmt, useLoop, useSimReport } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, Shadow } from "../mech/draw";
import { Beaker, Bench, Glass, Surface, TAU } from "./flame";
import { mr } from "./mole";

const W = {
  title: t("Experiment: make a solution", "Փորձ․ պատրաստի՛ր լուծույթ", "Опыт: приготовь раствор"),
  fraction: t("Mass fraction", "Զանգվածային բաժին", "Массовая доля"),
  dilute: t("Add water", "Ավելացնել ջուր", "Разбавить"),
  mix: t("Mix two", "Խառնել երկուսը", "Смешать два"),
  molar: t("Molar concentration", "Մոլային կոնցենտրացիա", "Молярная концентрация"),
  hintFraction: t(
    "Dissolve salt in water. The mass fraction of the solute is w = m(solute) / m(solution), where the solution is salt plus water.",
    "Լուծի՛ր աղը ջրում։ Լուծված նյութի զանգվածային բաժինը w = m(նյութ) / m(լուծույթ) է, որտեղ լուծույթը աղ + ջուր է։",
    "Растворяй соль в воде. Массовая доля растворённого вещества w = m(вещества) / m(раствора), а раствор — это соль плюс вода.",
  ),
  hintDilute: t(
    "We start with 100 g of a 20% salt solution. Adding water changes the mass of the solution but not the mass of the salt in it.",
    "Ունենք աղի 20%-անոց լուծույթի 100 գ։ Ջուր ավելացնելիս փոխվում է լուծույթի զանգվածը, բայց ոչ նրանում եղած աղի զանգվածը։",
    "Есть 100 г 20%-го раствора соли. При добавлении воды меняется масса раствора, но не масса соли в нём.",
  ),
  hintMix: t(
    "Pour two solutions of the same salt together. The salt masses add up and the solution masses add up: w = (m₁w₁ + m₂w₂) / (m₁ + m₂).",
    "Միացրո՛ւ նույն աղի երկու լուծույթ։ Աղի զանգվածները գումարվում են, լուծույթների զանգվածները նույնպես․ w = (m₁w₁ + m₂w₂) / (m₁ + m₂)։",
    "Слей два раствора одной соли. Массы соли складываются, массы растворов тоже: w = (m₁w₁ + m₂w₂) / (m₁ + m₂).",
  ),
  hintMolar: t(
    "Molar concentration tells how many moles of the solute are in one litre of solution: c = n / V, where n = m / M.",
    "Մոլային կոնցենտրացիան ցույց է տալիս, թե լուծված նյութի քանի մոլ կա մեկ լիտր լուծույթում․ c = n / V, որտեղ n = m / M։",
    "Молярная концентрация показывает, сколько молей вещества в одном литре раствора: c = n / V, где n = m / M.",
  ),
  salt: t("Salt", "Աղ", "Соль"),
  water: t("Water", "Ջուր", "Вода"),
  solMass: t("Solution", "Լուծույթ", "Раствор"),
  added: t("Water added", "Ավելացված ջուր", "Добавлено воды"),
  same: t("The salt is still 20 g: only the water changed.", "Աղը դեռ 20 գ է․ փոխվել է միայն ջուրը։", "Соли по-прежнему 20 г: изменилась только вода."),
  first: t("First", "Առաջին", "Первый"),
  second: t("Second", "Երկրորդ", "Второй"),
  mass: t("mass", "զանգված", "масса"),
  between: t("The mixture is always between the two: closer to the one you poured more of.", "Խառնուրդը միշտ երկուսի միջև է՝ ավելի մոտ նրան, որից շատ ես լցրել։", "Смесь всегда между двумя: ближе к тому, которого налили больше."),
  vol: t("Volume of solution", "Լուծույթի ծավալ", "Объём раствора"),
  conc: t("Concentration c", "Կոնցենտրացիա c", "Концентрация c"),
  full: t("The solution is saturated: the water cannot dissolve any more. The rest lies on the bottom and does not count as dissolved.", "Լուծույթը հագեցած է․ ջուրն այլևս չի կարող լուծել։ Մնացածը հատակին է և լուծված նյութի մեջ չի հաշվվում։", "Раствор насыщен: вода больше не может растворить. Остаток лежит на дне и в растворённое вещество не входит."),
  amount: t("Amount n", "Քանակ n", "Количество n"),
};

type Mode = "fraction" | "dilute" | "mix" | "molar";
const SUBST: Record<string, string> = { NaCl: "#e0f2fe", CuSO4: "#3b82f6", KMnO4: "#9333ea", NaOH: "#e0f2fe", "K2Cr2O7": "#f97316" };

/** Grams that dissolve in 100 mL of solution at room temperature. */
const MOST: Record<string, number> = { NaCl: 31, CuSO4: 20, KMnO4: 6.2, NaOH: 75, K2Cr2O7: 11 };

/** Lighter or deeper tint of a colour by concentration (0..1). */
const deepen = (c: string, k: number) => `color-mix(in srgb, ${c} ${Math.round(12 + k * 88)}%, #e0f2fe)`;

/** A heap of a powder on the table, as wide as its volume asks for. */
function Heap({ x, y, g, color = "#f1f5f9", k = 6 }: { x: number; y: number; g: number; color?: string; k?: number }) {
  const r = k * Math.cbrt(g), h = r * 0.7;
  if (g <= 0) return null;
  const d = `M${x - r},${y} Q${x - r * 0.5},${y - h * 0.45} ${x - r * 0.18},${y - h * 0.94} Q${x},${y - h * 1.06} ${x + r * 0.18},${y - h * 0.94} Q${x + r * 0.5},${y - h * 0.45} ${x + r},${y} Z`;
  return (
    <g>
      <path d={d} fill={color} /><path d={d} fill="url(#lit-face)" stroke="#94a3b8" strokeWidth="0.6" />
      {Array.from({ length: 18 }, (_, i) => { const u = ((i * 0.618) % 1) * 2 - 1, v = ((i * 0.38) % 1) * (1 - Math.abs(u)); return <rect key={i} x={x + u * r * 0.85 - 1} y={y - 2 - v * h * 0.85} width="2" height="2" fill="#fff" stroke="#94a3b8" strokeWidth="0.3" />; })}
    </g>
  );
}

/** A measuring cylinder standing at height y; `k` is how full it is. */
function Cylinder({ x, y, h, k }: { x: number; y: number; h: number; k: number }) {
  const top = y - 4 - (h - 8) * k;
  return (
    <g>
      <Shadow x={x} y={y} r={18} />
      {k > 0 ? <g opacity="0.8"><rect x={x - 11} y={top} width="22" height={y - 4 - top} fill="#bfe3f7" /><Surface x={x} y={top} r={11} color="#bfe3f7" /></g> : null}
      <Glass d={`M${x - 14},${y - h} L${x - 11},${y - h + 4} V${y - 4} H${x + 11} V${y - h + 4}`} />
      <Block x={x - 17} y={y - 4} w={34} h={4} color="#cbd8e6" lit="bar" rx={1.5} stroke="#8294ab" />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={x + 11} x2={x + (i % 5 ? 6 : 2)} y1={y - 4 - ((h - 8) * (i + 1)) / 10} y2={y - 4 - ((h - 8) * (i + 1)) / 10} stroke="#64748b" strokeWidth="0.8" />)}
    </g>
  );
}

/** Solid that did not dissolve, lying on the bottom of the beaker. */
const Rest = ({ x, y, w, g, color = "#fff" }: { x: number; y: number; w: number; g: number; color?: string }) => (
  <g>{Array.from({ length: Math.min(70, Math.ceil(g * 2)) }, (_, i) => { const row = Math.floor(i / 24); return <Block key={i} x={x + 6 + (((i * 0.618) % 1) * (w - 18))} y={y - 5 - row * 3 - (i % 3) * 0.7} w={4} h={4} color={color} stroke="#94a3b8" />; })}</g>
);

export default function Solution({ spec, lang }: SimProps) {
  const init = (["fraction", "dilute", "mix", "molar"] as Mode[]).find((m) => m === spec.opts.mode) ?? "fraction";
  const [mode, setMode] = useState<Mode>(init);
  const hint = { fraction: W.hintFraction, dilute: W.hintDilute, mix: W.hintMix, molar: W.hintMolar }[mode];
  const modes: Mode[] = spec.opts.only === "on" ? [init] : ["fraction", "dilute", "mix", "molar"];
  return (
    <ArtFrame kind="experiment" title={L(W.title, lang)} body={spec.body && mode === init ? spec.body : L(hint, lang)}>
      {mode === "fraction" ? <Fraction lang={lang} /> : mode === "dilute" ? <Dilute lang={lang} /> : mode === "mix" ? <Mix lang={lang} /> : <Molar lang={lang} />}
      {modes.length > 1 ? <Choice value={mode} options={modes.map((m) => [m, L(W[m], lang)])} onChange={setMode} /> : null}
    </ArtFrame>
  );
}

type P = { lang: SimProps["lang"] };

function Fraction({ lang }: P) {
  const [salt, setSalt] = useState(20);
  const [water, setWater] = useState(80);
  const solved = Math.min(salt, water * 0.36), rest = salt - solved; // 100 g of water dissolves 36 g of NaCl
  const w = solved / (solved + water);
  useSimReport({ mass: solved + water, share: w });
  return (
    <>
      <Stage w={320} h={166} label={L(W.fraction, lang)}>
        <Bench y={136} h={30} />
        <Beaker x={110} y={22} w={100} h={116} level={0.14 + ((salt + water) / 250) * 0.72} color={deepen("#22d3ee", w / 0.3)}>
          <Rest x={110} y={138} w={100} g={rest} />
        </Beaker>
        <text x={160} y={13} textAnchor="middle" className="sim-tag">w = {fmt(w * 100, 1, lang)}%</text>
        <Shadow x={50} y={139} r={32} /><Heap x={50} y={139} g={salt} />
        <Cylinder x={270} y={139} h={100} k={water / 200} />
        <text x={50} y={155} textAnchor="middle" className="sim-tag">{L(W.salt, lang)}: {fmt(salt, 0, lang)} {un("g", lang)}</text>
        <text x={270} y={155} textAnchor="middle" className="sim-tag">{L(W.water, lang)}: {fmt(water, 0, lang)} {un("g", lang)}</text>
      </Stage>
      <Slider label={L(W.salt, lang)} value={salt} min={0} max={60} step={1} unit={un("g", lang)} lang={lang} onChange={setSalt} />
      <Slider label={L(W.water, lang)} value={water} min={20} max={190} step={1} unit={un("g", lang)} lang={lang} onChange={setWater} />
      <Readouts items={[[L(W.solMass, lang), `${fmt(solved + water, 1, lang)} ${un("g", lang)}`], ["w", `${fmt(solved, 1, lang)} / ${fmt(solved + water, 1, lang)} = ${fmt(w * 100, 1, lang)}%`, "#0891b2"]]} />
      {rest > 0 ? <Note>{L(W.full, lang)}</Note> : null}
    </>
  );
}

function Dilute({ lang }: P) {
  const [add, setAdd] = useState(0);
  const total = 100 + add;
  const w = 20 / total, level = 0.25 + (add / 300) * 0.62;
  const p = useLoop(5);
  return (
    <>
      <Stage w={320} h={160} label={L(W.dilute, lang)}>
        <Bench y={130} h={30} />
        <Beaker x={110} y={16} w={100} h={116} level={level} color={deepen("#22d3ee", w / 0.3)}>
          {Array.from({ length: 20 }, (_, i) => <Ball key={i} x={118 + ((i * 0.618) % 1) * 84 + 2 * Math.sin(TAU * p + i * 2)} y={126 - ((i + 0.5) / 20) * (114 * level - 14) + 2 * Math.cos(TAU * p + i * 3)} r={2.8} color="#0e7490" />)}
        </Beaker>
        <Cylinder x={50} y={133} h={100} k={add / 310} />
        <text x={50} y={149} textAnchor="middle" className="sim-tag">{L(W.water, lang)}: + {fmt(add, 0, lang)} {un("g", lang)}</text>
        <Shadow x={270} y={133} r={22} /><Heap x={270} y={133} g={20} />
        <text x={270} y={149} textAnchor="middle" className="sim-tag">{L(W.salt, lang)}: 20 {un("g", lang)}</text>
      </Stage>
      <Slider label={L(W.added, lang)} value={add} min={0} max={300} step={10} unit={un("g", lang)} lang={lang} onChange={setAdd} />
      <Readouts items={[[L(W.solMass, lang), `${fmt(total, 0, lang)} ${un("g", lang)}`], ["w", `20 / ${fmt(total, 0, lang)} = ${fmt(w * 100, 1, lang)}%`, "#0891b2"]]} />
      {add > 0 ? <Note>{L(W.same, lang)}</Note> : null}
    </>
  );
}

function Mix({ lang }: P) {
  const [m1, setM1] = useState(100);
  const [w1, setW1] = useState(10);
  const [m2, setM2] = useState(50);
  const [w2, setW2] = useState(40);
  const w = (m1 * w1 + m2 * w2) / (m1 + m2);
  const col = (x: number) => deepen("#22d3ee", x / 50);
  return (
    <>
      <Stage w={320} h={136} label={L(W.mix, lang)}>
        <Bench y={108} h={28} />
        <Beaker x={14} y={30} w={70} h={80} level={m1 / 220} color={col(w1)} />
        <text x={49} y={124} textAnchor="middle" className="sim-tag">{fmt(w1, 0, lang)}%</text>
        <text x={100} y={74} textAnchor="middle" className="sim-tag">+</text>
        <Beaker x={116} y={30} w={70} h={80} level={m2 / 220} color={col(w2)} />
        <text x={151} y={124} textAnchor="middle" className="sim-tag">{fmt(w2, 0, lang)}%</text>
        <text x={204} y={74} textAnchor="middle" className="sim-tag">=</text>
        <Beaker x={222} y={16} w={86} h={94} level={(m1 + m2) / 420} color={col(w)} />
        <text x={265} y={124} textAnchor="middle" className="sim-tag">{fmt(w, 1, lang)}%</text>
      </Stage>
      <div className="sim-layout is-even">
        <div>
          <Slider label={`${L(W.first, lang)}: ${L(W.mass, lang)}`} value={m1} min={10} max={200} step={10} unit={un("g", lang)} lang={lang} onChange={setM1} />
          <Slider label={`${L(W.first, lang)}: w₁`} value={w1} min={0} max={50} step={1} unit="%" lang={lang} onChange={setW1} />
        </div>
        <div>
          <Slider label={`${L(W.second, lang)}: ${L(W.mass, lang)}`} value={m2} min={10} max={200} step={10} unit={un("g", lang)} lang={lang} onChange={setM2} />
          <Slider label={`${L(W.second, lang)}: w₂`} value={w2} min={0} max={50} step={1} unit="%" lang={lang} onChange={setW2} />
        </div>
      </div>
      <Readouts items={[[L(W.salt, lang), `${fmt((m1 * w1) / 100, 1, lang)} + ${fmt((m2 * w2) / 100, 1, lang)} = ${fmt((m1 * w1 + m2 * w2) / 100, 1, lang)} ${un("g", lang)}`], [L(W.solMass, lang), `${fmt(m1 + m2, 0, lang)} ${un("g", lang)}`], ["w", `${fmt(w, 1, lang)}%`, "#0891b2"]]} />
      <Note>{L(W.between, lang)}</Note>
    </>
  );
}

function Molar({ lang }: P) {
  const [sub, setSub] = useState("CuSO4");
  const [m, setM] = useState(16);
  const [v, setV] = useState(500);
  const M = mr(sub);
  const solved = Math.min(m, (MOST[sub] * v) / 100), n = solved / M;
  const c = n / (v / 1000);
  return (
    <>
      <Stage w={320} h={150} label={L(W.molar, lang)}>
        <Bench y={128} h={22} />
        <Beaker x={110} y={16} w={100} h={114} level={v / 1100} color={deepen(SUBST[sub], Math.min(1, c))}>
          <Rest x={110} y={130} w={100} g={m - solved} color={sub === "NaCl" || sub === "NaOH" ? "#fff" : SUBST[sub]} />
        </Beaker>
        <text x={50} y={60} textAnchor="middle" className="sim-tag">{chemText(sub)}</text>
        <text x={50} y={78} textAnchor="middle" className="sim-small">M = {fmt(M, 1, lang)}</text>
        <text x={270} y={60} textAnchor="middle" className="sim-tag">{fmt(c, 2, lang)}</text>
        <text x={270} y={78} textAnchor="middle" className="sim-small">{un("mol", lang)}/{un("L", lang)}</text>
      </Stage>
      <Slider label={`m(${chemText(sub)})`} value={m} min={1} max={80} step={1} unit={un("g", lang)} lang={lang} onChange={setM} />
      <Slider label={L(W.vol, lang)} value={v} min={100} max={1000} step={50} unit={un("mL", lang)} lang={lang} onChange={setV} />
      <Readouts items={[[L(W.amount, lang), `${fmt(solved, 1, lang)} / ${fmt(M, 1, lang)} = ${fmt(n, 3, lang)} ${un("mol", lang)}`], [L(W.conc, lang), `${fmt(n, 3, lang)} / ${fmt(v / 1000, 2, lang)} = ${fmt(c, 2, lang)} ${un("mol", lang)}/${un("L", lang)}`, "#0891b2"]]} />
      {m > solved ? <Note>{L(W.full, lang)}</Note> : null}
      <div className="art-chips">
        {Object.keys(SUBST).map((s) => <button key={s} type="button" className={cn("art-chip", s === sub && "is-active")} onClick={() => setSub(s)}>{chemText(s)}</button>)}
      </div>
    </>
  );
}
