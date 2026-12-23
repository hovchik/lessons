"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Controls, fmt, Graph, PlayBar, Readouts, Slider, Stage, Toggle, useClock } from "../kit";
import { L, t } from "../labels";
import { Block, Shadow } from "../mech/draw";
import { Coil, Hook, useSettle } from "../physics-kit";

const W = {
  hooke: t("Experiment: stretching a spring", "Փորձ․ զսպանակի ձգումը", "Опыт: растяжение пружины"),
  hookeHint: t(
    "Hang weights on the spring. Twice the weight gives twice the stretch: the points on the graph lie on a straight line, F = k·x.",
    "Կախի՛ր բեռներ զսպանակից։ Կրկնակի բեռը տալիս է կրկնակի երկարացում․ գրաֆիկի կետերը գտնվում են ուղղի վրա, F = k·x։",
    "Подвешивай грузы на пружину. Вдвое больший груз — вдвое большее удлинение: точки на графике лежат на прямой, F = k·x.",
  ),
  osc: t("Experiment: a mass on a spring", "Փորձ․ բեռը զսպանակի վրա", "Опыт: груз на пружине"),
  oscHint: t(
    "Pull the weight down and let go. Change the mass and the stiffness and compare the periods: T = 2π√(m/k).",
    "Ներքև քաշի՛ր բեռը և բա՛ց թող։ Փոխի՛ր զանգվածը և կոշտությունը և համեմատի՛ր պարբերությունները․ T = 2π√(m/k)։",
    "Оттяни груз вниз и отпусти. Меняй массу и жёсткость и сравнивай периоды: T = 2π√(m/k).",
  ),
  weights: t("Weights (100 g each)", "Բեռներ (յուրաքանչյուրը 100 գ)", "Грузы (по 100 г)"),
  k: t("Stiffness k", "Կոշտություն k", "Жёсткость k"),
  mass: t("Mass m", "Զանգված m", "Масса m"),
  amp: t("Amplitude", "Ամպլիտուդ", "Амплитуда"),
  stretch: t("Stretch x", "Երկարացում x", "Удлинение x"),
  force: t("Force F", "Ուժ F", "Сила F"),
  period: t("Period T", "Պարբերություն T", "Период T"),
  freq: t("Frequency ν", "Հաճախություն ν", "Частота ν"),
  energy: t("Energy", "Էներգիա", "Энергия"),
  ek: t("kinetic", "կինետիկ", "кинетическая"),
  ep: t("potential", "պոտենցիալ", "потенциальная"),
  damp: t("Friction (damping)", "Շփում (մարում)", "Трение (затухание)"),
};
const U = { g: t("g", "գ", "г"), N: t("N", "Ն", "Н"), cm: t("cm", "սմ", "см"), s: t("s", "վ", "с"), kg: t("kg", "կգ", "кг"), Nm: t("N/m", "Ն/մ", "Н/м"), Hz: t("Hz", "Հց", "Гц") };

export default function Spring({ spec, lang }: SimProps) {
  return (spec.opts.mode ?? "hooke") === "oscillate" ? <Osc spec={spec} lang={lang} /> : <Hooke spec={spec} lang={lang} />;
}

/** The wooden arm the spring hangs from. */
const Arm = () => (
  <g>
    <Block x={30} y={6} w={140} h={11} rx={2} color="#8a5a2b" />
    <Block x={95} y={16} w={10} h={5} rx={1} color="#94a3b8" />
  </g>
);

function Hooke({ spec, lang }: SimProps) {
  const [n, setN] = useState(2);
  const [k, setK] = useState(Number(spec.opts.k ?? 20));
  const F = n * 1; // 100 g → 1 N with g = 10
  const x = F / k; // metres
  // a new weight bobs with its own frequency √(k/m) before it comes to rest
  const y = 62 + useSettle(x * 300, Math.sqrt(k / (0.1 * n + 0.05)), 0.16);
  const N = L(U.N, lang), cm = L(U.cm, lang);
  return (
    <ArtFrame kind="experiment" title={L(W.hooke, lang)} body={spec.body || L(W.hookeHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={200} h={255} label={L(W.hooke, lang)}>
          <rect x="140" y="40" width="34" height="140" rx="2" fill="#000" opacity="0.12" />
          <Block x={138} y={38} w={34} h={140} rx={2} color="#ecd9a8" stroke="#b08d57" />
          {Array.from({ length: 36 }, (_, i) => (
            <g key={i}>
              <line x1="138" x2={138 + (i % 5 ? 5 : 10)} y1={62 + i * 3} y2={62 + i * 3} stroke="#57431f" strokeWidth={i % 5 ? 0.5 : 0.9} />
              {i % 5 === 0 ? <text x="151" y={65 + i * 3} className="sim-axis">{i}</text> : null}
            </g>
          ))}
          <text x="155" y="51" textAnchor="middle" className="sim-axis is-name">{cm}</text>
          <Arm />
          <Coil x={100} y1={20} y2={y} r={10} />
          <path d={`M100 ${y}H140`} stroke="#e11d48" strokeWidth="1.5" />
          <path d={`M140 ${y}l-7 -3v6z`} fill="#e11d48" />
          <Hook x={100} y={y} />
          {Array.from({ length: n }, (_, i) => (
            <g key={i}>
              <Block x={84} y={y + 10 + i * 13} w={32} h={12} rx={3} lit="rod" color="#d6a13a" stroke="#8a6116" />
              <text x="100" y={y + 18.5 + i * 13} textAnchor="middle" fontSize="7" fontWeight="800" fill="#4a3205">100 {L(U.g, lang)}</text>
            </g>
          ))}
          {n ? <Arrow x1={66} y1={y + 10} x2={66} y2={y + 10 + F * 12} color="#e11d48" label={`${F} ${N}`} /> : null}
        </Stage>
        <div>
          <Graph x={[0, 30]} y={[0, 6]} xLabel={`x, ${cm}`} yLabel={`F, ${N}`} series={[{ pts: [[0, 0], [6 / k * 100, 6]], color: "#94a3b8", dash: "4 3" }]} dots={Array.from({ length: n + 1 }, (_, i) => [(i / k) * 100, i, i === n ? "#e11d48" : "#4f46e5"] as [number, number, string])} />
          <Readouts items={[[L(W.force, lang), `${F} ${N}`, "#e11d48"], [L(W.stretch, lang), `${fmt(x * 100, 1, lang)} ${cm}`, "#4f46e5"], ["k = F/x", `${k} ${L(U.Nm, lang)}`]]} />
        </div>
      </div>
      <Controls>
        <Slider label={L(W.weights, lang)} value={n} min={0} max={6} digits={0} lang={lang} onChange={setN} />
        <Slider label={L(W.k, lang)} value={k} min={20} max={60} step={5} unit={L(U.Nm, lang)} digits={0} lang={lang} onChange={setK} />
      </Controls>
    </ArtFrame>
  );
}

function Osc({ spec, lang }: SimProps) {
  const [m, setM] = useState(0.5);
  const [k, setK] = useState(20);
  const [A, setA] = useState(4);
  const [damp, setDamp] = useState(false);
  const clock = useClock();
  const b = damp ? 0.25 : 0;
  const w0 = Math.sqrt(k / m), w = Math.sqrt(w0 * w0 - b * b);
  const T = (2 * Math.PI) / w;
  // exact solution of m·x″ = −k·x − 2mb·x′, let go at rest from x = A
  const x = (s: number) => A * Math.exp(-b * s) * (Math.cos(w * s) + (b / w) * Math.sin(w * s));
  const v = (s: number) => ((-A * w0 * w0) / w) * Math.exp(-b * s) * Math.sin(w * s);
  const tt = clock.t;
  const xs = x(tt);
  const win = 6;
  const from = Math.max(0, tt - win);
  const trace = Array.from({ length: 241 }, (_, i) => from + ((tt - from) * i) / 240).map((s) => [s, x(s)] as [number, number]);
  const ek = (m * (v(tt) / 100) ** 2) / 2, ep = (k * (xs / 100) ** 2) / 2;
  const e0 = (k * (A / 100) ** 2) / 2;
  const cm = L(U.cm, lang), s = L(U.s, lang);
  const y = 108 + xs * 6;
  const wd = 32 + m * 12, ht = 30 + m * 5;
  const bar = (bx: number, e: number, color: string, name: string) => (
    <g>
      <rect x={bx} y="40" width="13" height="80" rx="3" fill="#e2e8f0" />
      <Block x={bx} y={120 - (e / e0) * 80} w={13} h={(e / e0) * 80} rx={2} lit="rod" color={color} />
      <text x={bx + 6.5} y="131" textAnchor="middle" className="sim-axis">{name}</text>
    </g>
  );
  return (
    <ArtFrame kind="experiment" title={L(W.osc, lang)} body={spec.body || L(W.oscHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={200} h={220} label={L(W.osc, lang)}>
          <Arm />
          <line x1="16" x2="140" y1={118} y2={118} stroke="#94a3b8" strokeDasharray="4 3" />
          <path d={`M44 118V${118 + xs * 6}`} stroke="#4f46e5" strokeWidth="2.5" />
          <text x="38" y={122 + xs * 3} textAnchor="end" className="sim-tag" fill="#4f46e5">x</text>
          <Shadow x={100} y={212} r={wd / 2} height={205 - y - 10 - ht} />
          <Coil x={100} y1={20} y2={y} turns={14} r={6 + k / 16} wire={1.6 + k / 50} />
          <Hook x={100} y={y} />
          <Block x={100 - wd / 2} y={y + 10} w={wd} h={ht} rx={4} lit="rod" color="#4f46e5" stroke="#312e81" />
          <text x="100" y={y + 13.5 + ht / 2} textAnchor="middle" className="sim-tag is-plain" fill="#fff">{fmt(m, 1, lang)} {L(U.kg, lang)}</text>
          {bar(150, ep, "#d97706", "Ep")}
          {bar(172, ek, "#059669", "Ek")}
        </Stage>
        <div>
          <Graph x={[from, from + win]} y={[-10, 10]} xLabel={`t, ${s}`} yLabel={`x, ${cm}`} series={[{ pts: trace, color: "#4f46e5" }]} />
          <Readouts items={[[L(W.period, lang), `${fmt(T, 2, lang)} ${s}`, "#4f46e5"], [L(W.freq, lang), `${fmt(1 / T, 2, lang)} ${L(U.Hz, lang)}`]]} />
        </div>
      </div>
      <Controls>
        <Slider label={L(W.mass, lang)} value={m} min={0.1} max={2} step={0.1} unit={L(U.kg, lang)} lang={lang} onChange={(n) => { setM(n); clock.reset(); }} />
        <Slider label={L(W.k, lang)} value={k} min={5} max={80} step={5} unit={L(U.Nm, lang)} digits={0} lang={lang} onChange={(n) => { setK(n); clock.reset(); }} />
        <Slider label={L(W.amp, lang)} value={A} min={1} max={8} unit={cm} digits={0} lang={lang} onChange={(n) => { setA(n); clock.reset(); }} />
        <div className="art-chips"><Toggle on={damp} label={L(W.damp, lang)} onChange={(d) => { setDamp(d); clock.reset(); }} /></div>
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}

