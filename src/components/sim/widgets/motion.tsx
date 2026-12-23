"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Choice, clamp, Controls, fmt, Graph, PlayBar, Readouts, Slider, Stage, useClock } from "../kit";
import { L, t } from "../labels";
import { Ball, Block, Glow, Shadow } from "../mech/draw";
import { bounce, Outdoors, SpinBall, Tyre } from "../physics-kit";

const W = {
  title: t("Experiment: motion and its graphs", "Փորձ․ շարժումը և դրա գրաֆիկները", "Опыт: движение и его графики"),
  fallTitle: t("Experiment: free fall", "Փորձ․ ազատ անկում", "Опыт: свободное падение"),
  twoTitle: t("Experiment: who is moving?", "Փորձ․ ո՞վ է շարժվում", "Опыт: кто движется?"),
  hint: t(
    "Set the speed and the acceleration, press Play and watch the dots: one dot every second. Compare the car with both graphs.",
    "Ընտրի՛ր արագությունը և արագացումը, սեղմի՛ր «Սկսել» և հետևի՛ր կետերին․ ամեն վայրկյան մեկ կետ։ Համեմատի՛ր մեքենան երկու գրաֆիկների հետ։",
    "Задай скорость и ускорение, нажми «Пуск» и смотри на точки: одна точка каждую секунду. Сравни машину с обоими графиками.",
  ),
  uniformHint: t(
    "Set the speed and press Play. Equal distances in equal times: the dots are evenly spaced and the x–t graph is a straight line.",
    "Ընտրի՛ր արագությունը և սեղմի՛ր «Սկսել»։ Հավասար ժամանակում՝ հավասար ճանապարհ․ կետերը հավասարաչափ են, իսկ x–t գրաֆիկը ուղիղ է։",
    "Задай скорость и нажми «Пуск». За равные промежутки времени равные пути: точки стоят равномерно, график x–t прямой.",
  ),
  fallHint: t(
    "Drop the ball and look at the flashes taken every 0.2 s: the gaps grow, because the speed grows by 10 m/s every second.",
    "Բա՛ց թող գնդակը և նայի՛ր 0,2 վ-ը մեկ արված լուսանկարներին․ միջակայքերը մեծանում են, որովհետև արագությունն ամեն վայրկյան աճում է 10 մ/վ-ով։",
    "Отпусти мяч и посмотри на вспышки через каждые 0,2 с: промежутки растут, потому что скорость каждую секунду растёт на 10 м/с.",
  ),
  twoHint: t(
    "Two cars on one road. Switch the frame of reference: from the roadside, and from car A. The same motion looks different.",
    "Երկու մեքենա մեկ ճանապարհին։ Փոխի՛ր հաշվարկման համակարգը․ ճանապարհի եզրից և A մեքենայից։ Նույն շարժումը այլ տեսք ունի։",
    "Две машины на одной дороге. Переключи систему отсчёта: с обочины и из машины A. Одно и то же движение выглядит по-разному.",
  ),
  speed: t("Starting speed v₀", "Սկզբնական արագություն v₀", "Начальная скорость v₀"),
  v: t("Speed v", "Արագություն v", "Скорость v"),
  acc: t("Acceleration a", "Արագացում a", "Ускорение a"),
  height: t("Height", "Բարձրություն", "Высота"),
  air: t("Air resistance", "Օդի դիմադրություն", "Сопротивление воздуха"),
  noAir: t("Vacuum", "Վակուում", "Вакуум"),
  frame: t("Frame of reference", "Հաշվարկման համակարգ", "Система отсчёта"),
  ground: t("Roadside", "Ճանապարհի եզր", "Обочина"),
  fromA: t("Car A", "A մեքենա", "Машина A"),
  vA: t("Speed of A", "A-ի արագությունը", "Скорость A"),
  vB: t("Speed of B", "B-ի արագությունը", "Скорость B"),
  relB: t("B relative to A", "B-ն A-ի նկատմամբ", "B относительно A"),
  landed: t("Landed after", "Ընկավ", "Упал через"),
};
const U = {
  m: t("m", "մ", "м"),
  s: t("s", "վ", "с"),
  ms: t("m/s", "մ/վ", "м/с"),
  ms2: t("m/s²", "մ/վ²", "м/с²"),
};

/** A car with its road under y; `roll` = turn of the wheels, `pitch` = degrees the body noses down. */
function Car({ x, y, color = "#4f46e5", roll, pitch = 0, brake }: { x: number; y: number; color?: string; roll: number; pitch?: number; brake?: boolean }) {
  const body = "M-21 -5Q-22 -11 -18 -12L-13 -13Q-8 -20 -3 -20H4Q9 -20 13 -13L19 -11Q22 -10 21 -5Z";
  return (
    <g transform={`translate(${x.toFixed(2)} ${y})`}>
      <Shadow x={0} y={0} r={21} />
      <g transform={`rotate(${pitch.toFixed(2)} 0 -5)`}>
        <path d={body} fill={color} />
        <path d="M-10 -13Q-6.5 -18 -3 -18.3H-0.6V-13ZM1 -13V-18.3H4Q7.5 -18 10.4 -13Z" fill="#dff1fd" />
        <path d={body} fill="url(#lit-face)" />
        <path d="M0.2 -13V-5.5M-20 -8.2H20.6" stroke="#0f172a" strokeWidth="0.5" opacity="0.45" />
        <path d="M18 -10.4L21 -9.6V-7.8H18.6Z" fill="#fef9c3" />
        <rect x="-21.4" y="-10.6" width="2.6" height="2.8" fill={brake ? "#ff2d2d" : "#991b1b"} />
        {brake ? <Glow x={-21} y={-9} r={6} opacity={0.8} /> : null}
      </g>
      <Tyre x={-12} y={-4.5} r={4.5} a={roll} />
      <Tyre x={12} y={-4.5} r={4.5} a={roll} />
    </g>
  );
}

/** Asphalt from y to y + h with a dashed middle line shifted by `off` px. */
const Road = ({ y, h, off = 0 }: { y: number; h: number; off?: number }) => (
  <g>
    <rect y={y} width="320" height={h} fill="#7b828e" />
    <rect y={y} width="320" height={h} fill="url(#lit-face)" opacity="0.6" />
    <line x1="0" x2="320" y1={y + 1} y2={y + 1} stroke="#f8fafc" strokeWidth="1.4" />
    <line x1="0" x2="320" y1={y + h / 2} y2={y + h / 2} stroke="#fff" strokeWidth="1.8" strokeDasharray="10 8" strokeDashoffset={off % 18} />
  </g>
);

export default function Motion({ spec, lang }: SimProps) {
  const mode = spec.opts.mode ?? "accel";
  if (mode === "fall") return <Fall spec={spec} lang={lang} />;
  if (mode === "two") return <Two spec={spec} lang={lang} />;
  return <Line spec={spec} lang={lang} uniform={mode === "uniform"} />;
}

function Line({ spec, lang, uniform }: SimProps & { uniform: boolean }) {
  const [v0, setV0] = useState(Number(spec.opts.v ?? 10));
  const [a, setA] = useState(uniform ? 0 : Number(spec.opts.a ?? 1));
  const T = 10;
  const pos = (s: number) => v0 * s + (a * s * s) / 2;
  const tEnd = (() => {
    // stops at the end of the 100 m road
    for (let s = 0; s <= T; s += 0.01) if (pos(s) > 100 || pos(s) < 0) return s;
    return T;
  })();
  const clock = useClock({ until: tEnd });
  const tt = Math.min(clock.t, tEnd);
  const x = clamp(pos(tt), 0, 100);
  const v = v0 + a * tt;
  const S = 2.5, X = (m: number) => 24 + m * S;
  const dots = Array.from({ length: Math.floor(tt + 1e-6) + 1 }, (_, k) => pos(k));
  const pts = (f: (s: number) => number) => Array.from({ length: 41 }, (_, k) => [(k * tt) / 40, f((k * tt) / 40)] as [number, number]);
  const vmax = Math.max(20, Math.abs(v0) + Math.abs(a) * T);
  // braking presses the nose down, speeding up lifts it; the springs settle after a short swing
  const pitch = -a * 1.1 * (1 - Math.exp(-4 * tt) * Math.cos(9 * tt));
  const tip = X(x) + v * 2.2;
  const right = v >= 0 ? tip < 236 : X(x) < 236;
  return (
    <ArtFrame kind="experiment" title={L(W.title, lang)} body={spec.body || L(uniform ? W.uniformHint : W.hint, lang)}>
      <Stage w={320} h={106} label={L(W.title, lang)}>
        <Outdoors w={320} h={106} y={62} />
        <Road y={66} h={26} />
        {Array.from({ length: 11 }, (_, k) => (
          <g key={k}>
            <line x1={X(k * 10)} x2={X(k * 10)} y1="92" y2="96" stroke="#14532d" />
            <text x={X(k * 10)} y="104" textAnchor="middle" className="sim-axis" style={{ fill: "#0f2d17" }}>{k * 10}</text>
          </g>
        ))}
        <Car x={X(x)} y={76} roll={((x * S) / 4.5)} pitch={pitch} brake={clock.t > 0 && a * v < 0} />
        {dots.map((d, k) => <circle key={k} cx={X(d)} cy="85" r="2.8" fill="#e11d48" stroke="#fff" strokeWidth="0.8" />)}
        <Arrow x1={X(x)} y1={34} x2={tip} y2={34} color="#059669" />
        <text x={right ? Math.max(X(x), tip) + 6 : Math.min(X(x), tip) - 6} y={37.5} textAnchor={right ? "start" : "end"} className="sim-tag" fill="#059669">v = {fmt(v, 1, lang)} {L(U.ms, lang)}</text>
        {a !== 0 ? <Arrow x1={X(x)} y1={14} x2={X(x) + a * 9} y2={14} color="#d97706" label="a" /> : null}
      </Stage>
      <div className="sim-layout is-even" style={{ marginTop: "0.6rem" }}>
        <Graph x={[0, T]} y={[0, 100]} series={[{ pts: pts(pos), color: "#4f46e5" }]} xLabel={`t, ${L(U.s, lang)}`} yLabel={`x, ${L(U.m, lang)}`} cursor={tt} />
        <Graph x={[0, T]} y={[a < 0 ? -vmax : 0, vmax]} series={[{ pts: pts((s) => v0 + a * s), color: "#059669" }]} xLabel={`t, ${L(U.s, lang)}`} yLabel={`v, ${L(U.ms, lang)}`} cursor={tt} />
      </div>
      <Readouts
        items={[
          ["t", `${fmt(tt, 1, lang)} ${L(U.s, lang)}`],
          ["x", `${fmt(x, 1, lang)} ${L(U.m, lang)}`, "#4f46e5"],
          ["v", `${fmt(v, 1, lang)} ${L(U.ms, lang)}`, "#059669"],
        ]}
      />
      <Controls>
        <Slider label={L(uniform ? W.v : W.speed, lang)} value={v0} min={0} max={20} step={1} unit={L(U.ms, lang)} lang={lang} onChange={(n) => { setV0(n); clock.reset(); }} />
        {uniform ? null : <Slider label={L(W.acc, lang)} value={a} min={-3} max={3} step={0.5} unit={L(U.ms2, lang)} lang={lang} onChange={(n) => { setA(n); clock.reset(); }} />}
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}

function Fall({ spec, lang }: SimProps) {
  const [h, setH] = useState(Number(spec.opts.h ?? 45));
  const [air, setAir] = useState(false);
  const g = 10;
  // with air: v' = g - k v², terminal speed about 12 m/s for a light ball
  const vt = 12;
  const sim = (s: number) => {
    if (!air) return { y: (g * s * s) / 2, v: g * s };
    return { y: ((vt * vt) / g) * Math.log(Math.cosh((g * s) / vt)), v: vt * Math.tanh((g * s) / vt) };
  };
  const tLand = air ? (vt / g) * Math.acosh(Math.exp((g * h) / (vt * vt))) : Math.sqrt((2 * h) / g);
  const hit = sim(tLand).v;
  // the fall is measured up to the first touch; then the ball bounces a little
  const clock = useClock({ until: tLand + bounce(0, 0, hit, g, 0.25).end });
  const tt = Math.min(clock.t, tLand);
  const landed = clock.t >= tLand;
  const { y, v } = sim(tt);
  const top = 26, floor = 190, S = (floor - top) / h;
  const Y = (m: number) => top + m * S;
  const after = landed ? bounce(clock.t - tLand, 0, hit, g, 0.25) : null;
  const cy = after ? floor - after.y * S : Y(y); // the lowest point of the ball
  const flashes = Array.from({ length: Math.floor(tt / 0.2 + 1e-6) + 1 }, (_, i) => sim(i * 0.2).y).filter((f) => y - f > 0.2 / S);
  const series = (f: (s: number) => number) => Array.from({ length: 41 }, (_, i) => [(i * tt) / 40, f((i * tt) / 40)] as [number, number]);
  const rows = Math.max(1, Math.round(h / 5)), row = (floor - top) / rows; // floors of the house, about 5 m each
  return (
    <ArtFrame kind="experiment" title={L(W.fallTitle, lang)} body={spec.body || L(W.fallHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={200} h={206} label={L(W.fallTitle, lang)}>
          <Outdoors w={200} h={206} y={floor} />
          <Block x={12} y={top} w={64} h={floor - top} color="#d8b392" />
          <Block x={8} y={top - 5} w={80} h={6} rx={1} color="#9a6b4b" />
          {Array.from({ length: rows * 3 }, (_, i) => {
            const wh = Math.min(26, row * 0.56), ww = Math.min(13, wh * 1.1);
            return <rect key={i} x={24 + (i % 3) * 20 - ww / 2} y={top + Math.floor(i / 3) * row + (row - wh) / 2} width={ww} height={wh} rx="0.8" fill={i % 4 ? "#7fb2d9" : "#a9d0ec"} stroke="#fff" strokeWidth="1" />;
          })}
          {Array.from({ length: 6 }, (_, i) => {
            const m = (i * h) / 5;
            return (
              <g key={i}>
                <line x1="160" x2="168" y1={Y(m)} y2={Y(m)} stroke="#334155" />
                <text x="172" y={Y(m) + 3} className="sim-axis" style={{ fill: "#1e293b" }}>{fmt(h - m, 0, lang)}</text>
              </g>
            );
          })}
          <line x1="164" x2="164" y1={top} y2={floor} stroke="#334155" />
          <Shadow x={106} y={floor + 4} r={8} height={floor - cy} />
          {flashes.map((f, i) => <Ball key={i} x={106} y={Y(f) - 7} r={6.5} color="#f59e0b" opacity={0.35} />)}
          <SpinBall x={106} y={cy - 7} r={7} sq={after?.sq} color="#f59e0b" />
          {landed ? null : <Arrow x1={126} y1={cy - 7 - v * 1.1} x2={126} y2={cy - 7} color="#059669" label="v" />}
        </Stage>
        <div>
          <Graph x={[0, Math.max(tLand, 1)]} y={[0, Math.max(10, Math.sqrt(2 * g * h))]} series={[{ pts: series((s) => sim(s).v), color: "#059669" }]} xLabel={`t, ${L(U.s, lang)}`} yLabel={`v, ${L(U.ms, lang)}`} cursor={tt} />
          <Readouts
            items={[
              ["t", `${fmt(tt, 2, lang)} ${L(U.s, lang)}`],
              [L(W.height, lang), `${fmt(h - y, 1, lang)} ${L(U.m, lang)}`, "#4f46e5"],
              ["v", `${fmt(v, 1, lang)} ${L(U.ms, lang)}`, "#059669"],
            ]}
          />
        </div>
      </div>
      <Controls>
        <Slider label={L(W.height, lang)} value={h} min={5} max={80} step={5} unit={L(U.m, lang)} lang={lang} onChange={(n) => { setH(n); clock.reset(); }} />
        <Choice value={air ? "air" : "vac"} options={[["vac", L(W.noAir, lang)], ["air", L(W.air, lang)]]} onChange={(m) => { setAir(m === "air"); clock.reset(); }} />
      </Controls>
      {landed ? <p className="sim-note is-good">{L(W.landed, lang)} {fmt(tLand, 2, lang)} {L(U.s, lang)} · v = {fmt(hit, 1, lang)} {L(U.ms, lang)}</p> : null}
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}

function Two({ spec, lang }: SimProps) {
  const [vA, setVA] = useState(10);
  const [vB, setVB] = useState(15);
  const [frame, setFrame] = useState<"ground" | "a">("ground");
  const clock = useClock({ until: 8 });
  const tt = clock.t;
  const xA = 15 + vA * tt, xB = vB * tt;
  const shift = frame === "a" ? xA - 70 : 0; // in A's frame A stays put and the road runs back
  const S = 1.7, X = (m: number) => 24 + (m - shift) * S;
  const first = Math.floor((shift - 20) / 20) * 20;
  return (
    <ArtFrame kind="experiment" title={L(W.twoTitle, lang)} body={spec.body || L(W.twoHint, lang)}>
      <Stage w={320} h={128} label={L(W.twoTitle, lang)}>
        <Outdoors w={320} h={128} y={36} />
        <Road y={46} h={74} off={shift * S} />
        {Array.from({ length: 12 }, (_, k) => X(first + k * 20)).map((x, k) => (
          <g key={first + k * 20}>
            <Shadow x={x} y={43} r={8} />
            <Block x={x - 1.5} y={28} w={3} h={15} lit="rod" color="#7c4a21" />
            <Ball x={x - 4} y={24} r={6} color="#2f8f46" />
            <Ball x={x + 4} y={24} r={6} color="#2f8f46" />
            <Ball x={x} y={18} r={7} color="#3aa655" />
          </g>
        ))}
        <Car x={X(xA)} y={76} color="#4f46e5" roll={((xA * S) / 4.5)} />
        <text x={X(xA)} y={54} textAnchor="middle" className="sim-tag" fill="#4f46e5">A</text>
        <Car x={X(xB)} y={114} color="#e11d48" roll={((xB * S) / 4.5)} />
        <text x={X(xB)} y={92} textAnchor="middle" className="sim-tag" fill="#e11d48">B</text>
      </Stage>
      <Readouts
        items={[
          [`${L(W.vA, lang)} (${L(frame === "a" ? W.fromA : W.ground, lang)})`, `${fmt(frame === "a" ? 0 : vA, 0, lang)} ${L(U.ms, lang)}`, "#4f46e5"],
          [`${L(W.vB, lang)} (${L(frame === "a" ? W.fromA : W.ground, lang)})`, `${fmt(frame === "a" ? vB - vA : vB, 0, lang)} ${L(U.ms, lang)}`, "#e11d48"],
          [L(W.relB, lang), `${fmt(vB - vA, 0, lang)} ${L(U.ms, lang)}`],
        ]}
      />
      <Controls>
        <p className="art-ctrl-label">{L(W.frame, lang)}</p>
        <Choice value={frame} options={[["ground", L(W.ground, lang)], ["a", L(W.fromA, lang)]]} onChange={setFrame} />
        <Slider label={L(W.vA, lang)} value={vA} min={0} max={20} unit={L(U.ms, lang)} lang={lang} onChange={(n) => { setVA(n); clock.reset(); }} />
        <Slider label={L(W.vB, lang)} value={vB} min={0} max={20} unit={L(U.ms, lang)} lang={lang} onChange={(n) => { setVB(n); clock.reset(); }} />
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}

