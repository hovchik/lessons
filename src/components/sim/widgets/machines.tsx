"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Choice, clamp, Controls, fmt, Note, rad, Readouts, Slider, Stage, Toggle, useSimReport } from "../kit";
import { L, t, UI } from "../labels";
import { Ball, Block, Shadow } from "../mech/draw";
import { Hook, Rope, useSettle } from "../physics-kit";

const W = {
  lever: t("Experiment: balance the lever", "Փորձ․ հավասարակշռի՛ր լծակը", "Опыт: уравновесь рычаг"),
  leverHint: t(
    "Hang weights on both sides. The lever balances when the moments are equal: F₁·l₁ = F₂·l₂. A small weight far away can hold a big weight close in.",
    "Կախի՛ր բեռներ երկու կողմից։ Լծակը հավասարակշռված է, երբ մոմենտները հավասար են․ F₁·l₁ = F₂·l₂։ Հեռու կախված փոքր բեռը կարող է պահել մոտիկ մեծ բեռը։",
    "Подвесь грузы с двух сторон. Рычаг в равновесии, когда моменты равны: F₁·l₁ = F₂·l₂. Маленький груз далеко удержит большой груз близко.",
  ),
  pulley: t("Experiment: pulleys", "Փորձ․ ճախարակներ", "Опыт: блоки"),
  pulleyHint: t(
    "Lift the same load with a fixed pulley, a movable pulley and a block and tackle. You win in force but lose in distance: the work stays the same.",
    "Բարձրացրո՛ւ նույն բեռը անշարժ ճախարակով, շարժական ճախարակով և ճախարակների համակարգով։ Ուժում շահում ես, բայց ճանապարհում՝ տանուլ տալիս․ աշխատանքը նույնն է։",
    "Подними один и тот же груз неподвижным блоком, подвижным блоком и полиспастом. Выигрываешь в силе, проигрываешь в расстоянии: работа та же.",
  ),
  left: t("Left side", "Ձախ կողմ", "Слева"),
  right: t("Right side", "Աջ կողմ", "Справа"),
  count: t("weights", "բեռ", "грузов"),
  pos: t("arm", "բազուկ", "плечо"),
  tilt: t("The heavier moment wins: the lever turns.", "Մեծ մոմենտը հաղթում է․ լծակը պտտվում է։", "Больший момент побеждает: рычаг поворачивается."),
  fixed: t("Fixed pulley", "Անշարժ ճախարակ", "Неподвижный блок"),
  movable: t("Movable pulley", "Շարժական ճախարակ", "Подвижный блок"),
  tackle: t("Block and tackle", "Ճախարակների համակարգ", "Полиспаст"),
  load: t("Load P", "Բեռ P", "Груз P"),
  lift: t("Lift the load by", "Բարձրացրո՛ւ բեռը", "Подними груз на"),
  rope: t("Rope pulled", "Քաշված պարան", "Вытянуто верёвки"),
  force: t("Your force F", "Քո ուժը F", "Твоя сила F"),
  work: t("Your work F·s", "Քո աշխատանքը F·s", "Твоя работа F·s"),
  useful: t("Useful work P·h", "Օգտակար աշխատանք P·h", "Полезная работа P·h"),
  real: t("Real pulleys (weight and friction)", "Իրական ճախարակներ (կշիռ և շփում)", "Реальные блоки (вес и трение)"),
  eff: t("Efficiency η", "ՕԳԳ η", "КПД η"),
};
const U = { N: t("N", "Ն", "Н"), cm: t("cm", "սմ", "см"), J: t("J", "Ջ", "Дж") };

export default function Machines({ spec, lang }: SimProps) {
  return spec.opts.mode === "pulley" ? <Pulleys spec={spec} lang={lang} /> : <Lever spec={spec} lang={lang} />;
}

function Lever({ spec, lang }: SimProps) {
  const [n1, setN1] = useState(2);
  const [p1, setP1] = useState(3);
  const [n2, setN2] = useState(1);
  const [p2, setP2] = useState(4);
  const m1 = n1 * p1, m2 = n2 * p2;
  useSimReport({ n1, n2, left: m1, right: m2 });
  const tilt = useSettle(clamp((m2 - m1) * 2, -12, 12), 5, 0.25); // degrees, right side down when positive
  const N = L(U.N, lang);
  const unit = 22;
  const c = Math.cos(rad(tilt)), sn = Math.sin(rad(tilt));
  const stack = (side: -1 | 1, n: number, p: number, color: string) => {
    // the hook hangs from the turned beam, but the weights stay plumb
    const x = 160 + side * p * unit * c - 5 * sn, y = 86 + side * p * unit * sn + 5 * c;
    return (
      <g>
        <line x1={x} y1={y} x2={x} y2={y + 14} stroke="#475569" strokeWidth="1.5" />
        {Array.from({ length: n }, (_, i) => <Block key={i} x={x - 10} y={y + 13 + i * 11.4} w={20} h={11} rx={3} lit="rod" color={color} stroke="#1e1b4b" />)}
      </g>
    );
  };
  return (
    <ArtFrame kind="experiment" title={L(W.lever, lang)} body={spec.body || L(W.leverHint, lang)}>
      <Stage w={320} h={210} label={L(W.lever, lang)}>
        <Block x={0} y={198} w={320} h={12} color="#d9b98a" />
        <Shadow x={160} y={199} r={42} />
        <path d="M118 199Q118 190 134 190H186Q202 190 202 199Z" fill="#64748b" /><path d="M118 199Q118 190 134 190H186Q202 190 202 199Z" fill="url(#lit-bar)" />
        <Block x={155} y={78} w={10} h={113} rx={3} lit="rod" color="#94a3b8" />
        <g transform={`rotate(${tilt} 160 86)`}>
          <Block x={38} y={80} w={244} h={12} rx={2} color="#c08a4a" stroke="#7c4a21" />
          {Array.from({ length: 11 }, (_, i) => (
            <g key={i}>
              <circle cx={160 + (i - 5) * unit} cy="89" r="1.8" fill="#3f2a14" />
              {i !== 5 ? <text x={160 + (i - 5) * unit} y="75" textAnchor="middle" className="sim-axis">{Math.abs(i - 5)}</text> : null}
            </g>
          ))}
        </g>
        {stack(-1, n1, p1, "#4f46e5")}
        {stack(1, n2, p2, "#e11d48")}
        <Ball x={160} y={86} r={6} color="#475569" />
      </Stage>
      {m1 === m2 ? <Note tone="good">{L(UI.balanced, lang)} {n1}·{p1} = {n2}·{p2}</Note> : <Note>{L(W.tilt, lang)}</Note>}
      <Readouts items={[["M₁ = F₁·l₁", `${n1} ${N} · ${p1} = ${m1}`, "#4f46e5"], ["M₂ = F₂·l₂", `${n2} ${N} · ${p2} = ${m2}`, "#e11d48"]]} />
      <div className="sim-layout is-even">
        <Controls>
          <p className="art-ctrl-label" style={{ color: "#4f46e5" }}>{L(W.left, lang)}</p>
          <Slider label={L(W.count, lang)} value={n1} min={1} max={6} digits={0} lang={lang} onChange={setN1} />
          <Slider label={L(W.pos, lang)} value={p1} min={1} max={5} digits={0} lang={lang} onChange={setP1} />
        </Controls>
        <Controls>
          <p className="art-ctrl-label" style={{ color: "#e11d48" }}>{L(W.right, lang)}</p>
          <Slider label={L(W.count, lang)} value={n2} min={1} max={6} digits={0} lang={lang} onChange={setN2} />
          <Slider label={L(W.pos, lang)} value={p2} min={1} max={5} digits={0} lang={lang} onChange={setP2} />
        </Controls>
      </div>
    </ArtFrame>
  );
}

/** A pulley with a groove and spokes, turned by `a` radians; its yoke hangs from or holds what is `yoke` px away. */
function Wheel({ x, y, r = 14, a, yoke }: { x: number; y: number; r?: number; a: number; yoke: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#94a3b8" />
      <circle cx={x} cy={y} r={r} fill="url(#lit-ball)" opacity="0.7" />
      <circle cx={x} cy={y} r={r * 0.72} fill="#e2e8f0" stroke="#64748b" />
      <path d={[0, 1, 2].map((k) => { const b = a + (k * Math.PI) / 3, c = Math.cos(b) * r * 0.7, s = Math.sin(b) * r * 0.7; return `M${x - c} ${y - s}L${x + c} ${y + s}`; }).join("")} stroke="#64748b" strokeWidth={r * 0.13} />
      <line x1={x} y1={y} x2={x} y2={y + yoke} stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <Ball x={x} y={y} r={3} color="#334155" />
    </g>
  );
}

function Pulleys({ spec, lang }: SimProps) {
  const [kind, setKind] = useState<"fixed" | "movable" | "tackle">((spec.opts.kind as "fixed") ?? "movable");
  const [P, setP] = useState(200);
  const [h, setH] = useState(20);
  const [real, setReal] = useState(false);
  const n = kind === "fixed" ? 1 : kind === "movable" ? 2 : 4; // rope strands holding the load
  const extra = real ? (kind === "fixed" ? 0 : kind === "movable" ? 10 : 20) : 0; // weight of movable pulleys, N
  const F = ((P + extra) / n) * (real ? 1.08 : 1);
  const s = h * n;
  const eff = (P * h) / (F * s);
  useSimReport({ load: P, force: F, height: h });
  const N = L(U.N, lang), cm = L(U.cm, lang), J = L(U.J, lang);
  const floor = 196, up = useSettle(h, 7) * 1.2; // px the load has risen, 1.2 px to a cm
  const ly = floor - 26 - up; // load top
  const rope = up * n; // px of rope pulled through
  const x = kind === "fixed" ? 128 : kind === "movable" ? 134 : 130;
  const arc = (cx: number, cy: number, r: number, over: boolean) => <path d={`M${cx - r} ${cy}A${r} ${r} 0 0 ${over ? 1 : 0} ${cx + r} ${cy}`} fill="none" stroke="#a87c40" strokeWidth="2.6" />;
  const hand = (hx: number, hy: number, dir: 1 | -1) => (
    <g>
      <Arrow x1={hx} y1={hy + dir * 6} x2={hx} y2={hy + dir * (17 + F / 15)} color="#e11d48" />
      <text x={hx + 10} y={hy + dir * 14 + 3} className="sim-tag" fill="#e11d48">F {fmt(F, 0, lang)} {N}</text>
      <Block x={hx - 6} y={hy - 5} w={12} h={11} rx={4.5} color="#f2c39b" stroke="#b7794e" />
      <path d={`M${hx - 5} ${hy - 1.5}h7M${hx - 5} ${hy + 1.5}h7`} stroke="#b7794e" strokeWidth="0.8" />
    </g>
  );
  const w1 = ly - 26, l1 = ly - 22; // height of the movable wheels
  return (
    <ArtFrame kind="experiment" title={L(W.pulley, lang)} body={spec.body || L(W.pulleyHint, lang)}>
      <Stage w={320} h={210} label={L(W.pulley, lang)}>
        <Block x={0} y={floor} w={320} h={14} color="#cbd5e1" />
        <Block x={40} y={4} w={kind === "movable" ? 88 : 200} h={10} rx={2} lit="bar" color="#64748b" />
        <Shadow x={x} y={floor + 3} r={32} height={up} />
        {kind === "fixed" ? (
          <>
            <Wheel x={150} y={40} r={22} a={rope / 22} yoke={-28} />
            {arc(150, 40, 22, true)}
            <Rope x1={128} y1={ly - 8} x2={128} y2={40} off={rope} />
            <Rope x1={172} y1={40} x2={172} y2={92 + rope} off={rope} />
            {hand(172, 92 + rope, 1)}
          </>
        ) : kind === "movable" ? (
          <>
            <Rope x1={118} y1={14} x2={118} y2={w1} />
            <Wheel x={134} y={w1} r={16} a={-up / 16} yoke={20} />
            {arc(134, w1, 16, false)}
            <Rope x1={150} y1={w1} x2={150} y2={142 - rope} off={rope - up} />
            {hand(150, 142 - rope, -1)}
          </>
        ) : (
          <>
            <Rope x1={103} y1={36} x2={103} y2={l1} />
            <Rope x1={121} y1={l1} x2={121} y2={42} off={2 * up} />
            <Rope x1={139} y1={42} x2={139} y2={l1} off={2 * up} />
            <Rope x1={157} y1={l1} x2={157} y2={42} off={4 * up} />
            <Rope x1={175} y1={42} x2={175} y2={floor + 1} off={4 * up} />
            {Array.from({ length: Math.floor(rope / 36) + 1 }, (_, i) => <ellipse key={i} cx={179} cy={floor + 3 - i * 2.2} rx={11} ry={3} fill="none" stroke="#a87c40" strokeWidth="2.2" />)}
            <Block x={98} y={22} w={82} h={6} rx={2} lit="bar" color="#475569" />
            <path d="M130 14V24M103 26V37" stroke="#334155" strokeWidth="3" />
            <Wheel x={130} y={42} r={9} a={(2 * up) / 9} yoke={-16} />
            <Wheel x={166} y={42} r={9} a={(4 * up) / 9} yoke={-16} />
            {arc(130, 42, 9, true)}{arc(166, 42, 9, true)}
            <Wheel x={112} y={l1} r={9} a={-up / 9} yoke={14} />
            <Wheel x={148} y={l1} r={9} a={(-3 * up) / 9} yoke={14} />
            {arc(112, l1, 9, false)}{arc(148, l1, 9, false)}
            <Block x={106} y={l1 + 12} w={48} h={5} rx={2} lit="bar" color="#475569" />
            {hand(175, 104, 1)}
          </>
        )}
        {kind === "movable" ? null : <Hook x={x} y={ly - 9} />}
        <Block x={x - 30} y={ly} w={60} h={26} rx={3} color="#4f46e5" stroke="#312e81" />
        <text x={x} y={ly + 17} textAnchor="middle" className="sim-tag is-plain" fill="#fff">{P} {N}</text>
        <path d={`M34 ${floor}V${floor - up}M29 ${floor}h10M29 ${floor - up}h10`} stroke="#059669" strokeWidth="2.5" />
        <line x1="40" x2={x - 32} y1={floor - up} y2={floor - up} stroke="#059669" strokeWidth="0.8" strokeDasharray="3 3" />
        <text x="8" y={floor - up - 7} className="sim-tag" fill="#059669">h = {h} {cm}</text>
      </Stage>
      <Choice value={kind} options={[["fixed", L(W.fixed, lang)], ["movable", L(W.movable, lang)], ["tackle", L(W.tackle, lang)]]} onChange={setKind} />
      <Readouts
        items={[
          [L(W.force, lang), `${fmt(F, 0, lang)} ${N}`, "#e11d48"],
          [L(W.rope, lang), `${s} ${cm}`, "#059669"],
          [L(W.work, lang), `${fmt((F * s) / 100, 1, lang)} ${J}`],
          [L(W.useful, lang), `${fmt((P * h) / 100, 1, lang)} ${J}`],
          [L(W.eff, lang), `${fmt(eff * 100, 0, lang)} %`, "#7c3aed"],
        ]}
      />
      <Controls>
        <Slider label={L(W.load, lang)} value={P} min={100} max={400} step={20} unit={N} digits={0} lang={lang} onChange={setP} />
        <Slider label={L(W.lift, lang)} value={h} min={0} max={40} step={5} unit={cm} digits={0} lang={lang} onChange={setH} />
        <div className="art-chips"><Toggle on={real} label={L(W.real, lang)} onChange={setReal} /></div>
      </Controls>
    </ArtFrame>
  );
}
