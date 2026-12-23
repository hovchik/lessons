"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Choice, Controls, deg, fmt, Graph, PlayBar, rad, Readouts, Slider, Stage, Toggle, useClock, useStepper, useSimReport } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, Shadow } from "../mech/draw";
import { Outdoors } from "../physics-kit";

const W = {
  title: t("Experiment: the pendulum", "Փորձ․ ճոճանակ", "Опыт: маятник"),
  hint: t(
    "Change the length, the swing and the planet. Which of them changes the period? T = 2π√(l/g) does not depend on the mass or a small swing.",
    "Փոխի՛ր երկարությունը, շեղումը և մոլորակը։ Դրանցից ո՞րն է փոխում պարբերությունը։ T = 2π√(l/g) կախված չէ զանգվածից և փոքր շեղումից։",
    "Меняй длину, размах и планету. Что из этого меняет период? T = 2π√(l/g) не зависит от массы и малого размаха.",
  ),
  res: t("Experiment: resonance", "Փորձ․ ռեզոնանս", "Опыт: резонанс"),
  resHint: t(
    "Push the swing in time with the slider. When your pushing frequency matches its own frequency, the swing grows the most: resonance.",
    "Ճոճիր ճոճանակը սահիչով ընտրված հաճախությամբ։ Երբ քո հրումների հաճախությունը համընկնում է սեփականի հետ, տատանումը ամենամեծն է․ ռեզոնանս։",
    "Подталкивай качели с частотой, заданной ползунком. Когда частота толчков совпадает с собственной, размах растёт сильнее всего: резонанс.",
  ),
  length: t("Length l", "Երկարություն l", "Длина l"),
  swing: t("Swing", "Շեղում", "Отклонение"),
  period: t("Period T", "Պարբերություն T", "Период T"),
  earth: t("Earth", "Երկիր", "Земля"),
  moon: t("Moon", "Լուսին", "Луна"),
  jupiter: t("Jupiter", "Յուպիտեր", "Юпитер"),
  damp: t("Air friction", "Օդի շփում", "Трение о воздух"),
  drive: t("Pushing frequency", "Հրումների հաճախություն", "Частота толчков"),
  own: t("Own frequency", "Սեփական հաճախություն", "Собственная частота"),
  amp: t("Amplitude", "Ամպլիտուդ", "Амплитуда"),
  swings: t("Swings counted", "Հաշված տատանումներ", "Насчитано колебаний"),
};
const G = { earth: 9.8, moon: 1.6, jupiter: 24.8 } as const;
const U = { m: t("m", "մ", "м"), s: t("s", "վ", "с"), Hz: t("Hz", "Հց", "Гц"), cm: t("cm", "սմ", "см") };

export default function Pendulum({ spec, lang }: SimProps) {
  return spec.opts.mode === "resonance" ? <Resonance spec={spec} lang={lang} /> : <Free spec={spec} lang={lang} />;
}

const AX = 160, AY = 16; // the pivot, px
type Swing = { a: number; v: number; t: number; T: number; n: number; from: number; trace: Array<[number, number]> };

function Free({ spec, lang }: SimProps) {
  const [l, setL] = useState(1);
  const [a0, setA0] = useState(15);
  const [planet, setPlanet] = useState<keyof typeof G>("earth");
  const [damp, setDamp] = useState(false);
  const clock = useClock();
  const g = G[planet], b = damp ? 0.15 : 0;
  const s = useStepper<Swing>(
    clock.t,
    () => {
      // exact period of a pendulum: the arithmetic-geometric mean takes care of the size of the swing
      let p = 1, q = Math.cos(rad(a0) / 2);
      for (let k = 0; k < 5; k++) [p, q] = [(p + q) / 2, Math.sqrt(p * q)];
      return { a: rad(a0), v: 0, t: 0, T: (2 * Math.PI) / Math.sqrt((g / l) * p * p - b * b), n: 0, from: 0, trace: [[0, a0]] };
    },
    (o, dt) => {
      const acc = (a: number, v: number) => (-g / l) * Math.sin(a) - 2 * b * v;
      const vm = o.v + (acc(o.a, o.v) * dt) / 2;
      const a = o.a + vm * dt, v = vm + (acc(a, vm) * dt) / 2, t = o.t + dt;
      const last = o.trace[o.trace.length - 1][0];
      const trace = t - last < 0.04 ? o.trace : [...o.trace.filter(([k]) => k > t - 8), [t, deg(a)] as [number, number]];
      // a whole swing is over when the bob stops at the side it started from: measure it
      const back = o.v > 0 && v <= 0 ? o.t + (dt * o.v) / (o.v - v) : 0;
      return back ? { a, v, t, T: back - o.from, n: o.n + 1, from: back, trace } : { ...o, a, v, t, trace };
    },
  );
  useSimReport({ planet, swings: s.n, period: s.T });
  const from = Math.max(0, s.t - 8);
  const len = l * 108;
  const at = (a: number, d = len) => `${(AX + Math.sin(a) * d).toFixed(1)} ${(AY + Math.cos(a) * d).toFixed(1)}`;
  const [x, y] = at(s.a).split(" ").map(Number);
  return (
    <ArtFrame kind="experiment" title={L(W.title, lang)} body={spec.body || L(W.hint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={320} h={210} label={L(W.title, lang)}>
          <Outdoors w={320} h={210} y={194} world={planet} />
          <path d={`M${at(-rad(a0))}A${len} ${len} 0 0 0 ${at(rad(a0))}`} fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={AX} y1={AY} x2={AX} y2={AY + len} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
          <Block x={100} y={3} w={120} h={9} rx={2} color="#8a5a2b" />
          <Shadow x={x} y={201} r={11} height={190 - y} />
          <line x1={AX} y1={AY} x2={x} y2={y} stroke="#475569" strokeWidth="1.6" />
          <Block x={AX - 5} y={11} w={10} h={7} rx={2} color="#94a3b8" />
          <Ball x={x} y={y} r={11} color="#e11d48" />
        </Stage>
        <div>
          <Graph x={[from, from + 8]} y={[-40, 40]} xLabel={`t, ${L(U.s, lang)}`} yLabel="α, °" series={[{ pts: s.trace, color: "#e11d48" }]} />
          <Readouts items={[[L(W.period, lang), `${fmt(s.T, 2, lang)} ${L(U.s, lang)}`, "#e11d48"], ["g", `${fmt(g, 1, lang)} ${un("ms2", lang)}`], [L(W.swings, lang), `${s.n}`]]} />
        </div>
      </div>
      <Controls>
        <Choice value={planet} options={(Object.keys(G) as Array<keyof typeof G>).map((k) => [k, L(W[k], lang)])} onChange={(p) => { setPlanet(p); clock.reset(); }} />
        <Slider label={L(W.length, lang)} value={l} min={0.25} max={1.5} step={0.25} unit={L(U.m, lang)} digits={2} lang={lang} onChange={(n) => { setL(n); clock.reset(); }} />
        <Slider label={L(W.swing, lang)} value={a0} min={5} max={35} step={5} unit="°" digits={0} lang={lang} onChange={(n) => { setA0(n); clock.reset(); }} />
        <div className="art-chips"><Toggle on={damp} label={L(W.damp, lang)} onChange={(d) => { setDamp(d); clock.reset(); }} /></div>
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}

function Resonance({ spec, lang }: SimProps) {
  const f0 = 0.5; // Hz, own frequency
  const [f, setF] = useState(0.3);
  const clock = useClock();
  const w0 = 2 * Math.PI * f0, wd = 2 * Math.PI * f, b = 0.35;
  const ampOf = (fr: number) => {
    const w = 2 * Math.PI * fr;
    return 1 / Math.sqrt((w0 * w0 - w * w) ** 2 + (2 * b * w) ** 2);
  };
  const Amax = ampOf(f0);
  const push = rad(30) / Amax; // angular acceleration of the pushes: 30° at resonance
  const s = useStepper(
    clock.t,
    () => ({ a: 0, v: 0, t: 0 }),
    (o, dt) => {
      const v = o.v + (push * Math.sin(wd * o.t) - w0 * w0 * o.a - 2 * b * o.v) * dt;
      return { a: o.a + v * dt, v, t: o.t + dt };
    },
  );
  const force = clock.t ? Math.sin(wd * s.t) : 0;
  const curve = Array.from({ length: 81 }, (_, i) => [0.1 + i * 0.0125, ampOf(0.1 + i * 0.0125) / Amax] as [number, number]);
  const len = 142; // px, the ropes
  const bx = AX + Math.sin(s.a) * (len - 18), by = AY + Math.cos(s.a) * (len - 18);
  const knee = -s.v * 14; // the shins lag behind the swing
  return (
    <ArtFrame kind="experiment" title={L(W.res, lang)} body={spec.body || L(W.resHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={320} h={200} label={L(W.res, lang)}>
          <Outdoors w={320} h={200} y={178} />
          {[[96, 184], [224, 184]].map(([px, py]) => (
            <g key={px} strokeLinecap="round">
              <line x1={AX} y1={12} x2={px} y2={py} stroke="#b45309" strokeWidth="6" />
              <line x1={AX - 1} y1={12} x2={px - 1} y2={py} stroke="#f0b36a" strokeWidth="1.6" />
            </g>
          ))}
          <Shadow x={bx} y={188} r={17} height={12} />
          <g transform={`translate(${AX} ${AY}) rotate(${(-deg(s.a)).toFixed(2)})`} strokeLinecap="round" strokeLinejoin="round">
            <line y2={len} stroke="#64748b" strokeWidth="1.8" />
            <path d={`M3 ${len - 3}H17`} stroke="#1e3a8a" strokeWidth="7" />
            <g transform={`rotate(${knee.toFixed(1)} 17 ${len - 3})`}>
              <path d={`M17 ${len - 3}V${len + 10}`} stroke="#1e3a8a" strokeWidth="6" />
              <path d={`M16 ${len + 13}h6`} stroke="#e11d48" strokeWidth="5" />
            </g>
            <path d={`M3 ${len - 5}L1 ${len - 24}`} stroke="#4f46e5" strokeWidth="11" />
            <path d={`M2 ${len - 25}L9 ${len - 21}L1 ${len - 34}`} fill="none" stroke="#818cf8" strokeWidth="4" />
            <circle cx="1" cy={len - 34} r="2.4" fill="#f2c39b" />
            <Ball x={3} y={len - 39} r={7.5} color="#f2c39b" />
            <path d={`M${-4.5} ${len - 38}a7.8 7.8 0 0 1 14 -5q-7 1 -9 4q-1 5 -3 6z`} fill="#5b3a1e" />
            <Block x={-8} y={len - 1} w={18} h={4} rx={1.5} color="#92400e" />
          </g>
          <Block x={AX - 12} y={6} w={24} h={9} rx={3} color="#92400e" />
          <Arrow x1={bx} y1={by} x2={bx + force * 44} y2={by} color="#d97706" width={4} />
          <text x="8" y="195" className="sim-tag" fill="#d97706">👋 {fmt(f, 2, lang)} {L(U.Hz, lang)}</text>
        </Stage>
        <div>
          <Graph x={[0.1, 1.1]} y={[0, 1.1]} xLabel={`ν, ${L(U.Hz, lang)}`} yLabel={L(W.amp, lang)} series={[{ pts: curve, color: "#7c3aed" }]} dots={[[f, ampOf(f) / Amax, "#e11d48"]]} cursor={f0} />
          <Readouts items={[[L(W.own, lang), `${fmt(f0, 1, lang)} ${L(U.Hz, lang)}`, "#7c3aed"], [L(W.drive, lang), `${fmt(f, 2, lang)} ${L(U.Hz, lang)}`, "#e11d48"]]} />
        </div>
      </div>
      <Controls>
        <Slider label={L(W.drive, lang)} value={f} min={0.1} max={1.1} step={0.05} unit={L(U.Hz, lang)} digits={2} lang={lang} onChange={(n) => { setF(n); clock.reset(); clock.setPlaying(true); }} />
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}
