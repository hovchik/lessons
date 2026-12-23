"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, clamp, Controls, EnergyBars, fmt, Note, PlayBar, Readouts, Slider, Stage, Toggle, useClock, useDrag, useStepper } from "../kit";
import { L, t, un, UI } from "../labels";
import { Ball, Block, Shadow } from "../mech/draw";
import { Hook, Outdoors } from "../physics-kit";

const W = {
  track: t("Experiment: energy on a skate ramp", "Փորձ․ էներգիան սահնակի թեքահարթակում", "Опыт: энергия на рампе"),
  trackHint: t(
    "Drag the skater up the ramp and press Play. Watch the bars: potential energy turns into kinetic energy and back, and the total stays the same until friction turns some of it into heat.",
    "Քաշի՛ր սահորդին թեքահարթակի վրա և սեղմի՛ր «Սկսել»։ Հետևի՛ր սյունակներին․ պոտենցիալ էներգիան դառնում է կինետիկ և հակառակը, իսկ լրիվ էներգիան չի փոխվում, մինչև շփումը դրա մի մասը ջերմության չվերածի։",
    "Перетащи скейтера вверх по рампе и нажми «Пуск». Следи за столбиками: потенциальная энергия переходит в кинетическую и обратно, а полная не меняется, пока трение не превратит часть её в тепло.",
  ),
  work: t("Experiment: work and power of a crane", "Փորձ․ կռունկի աշխատանքը և հզորությունը", "Опыт: работа и мощность крана"),
  workHint: t(
    "Choose the load, the height and the time, then lift. Work depends on the force and the distance; power tells how fast the work is done.",
    "Ընտրի՛ր բեռը, բարձրությունը և ժամանակը, հետո բարձրացրո՛ւ։ Աշխատանքը կախված է ուժից և ճանապարհից, իսկ հզորությունը ցույց է տալիս, թե որքան արագ է կատարվում աշխատանքը։",
    "Выбери груз, высоту и время, затем подними. Работа зависит от силы и пути, а мощность показывает, как быстро совершается работа.",
  ),
  mass: t("Mass", "Զանգված", "Масса"),
  friction: t("Friction", "Շփում", "Трение"),
  ke: t("Kinetic", "Կինետիկ", "Кинетическая"),
  pe: t("Potential", "Պոտենցիալ", "Потенциальная"),
  heat: t("Heat", "Ջերմություն", "Тепло"),
  total: t("Total", "Լրիվ", "Полная"),
  h: t("height h", "բարձրություն h", "высота h"),
  v: t("speed v", "արագություն v", "скорость v"),
  load: t("Load", "Բեռ", "Груз"),
  lift: t("Height", "Բարձրություն", "Высота"),
  time: t("Time", "Ժամանակ", "Время"),
  force: t("Force F = mg", "Ուժ F = mg", "Сила F = mg"),
  workA: t("Work A = F·h", "Աշխատանք A = F·h", "Работа A = F·h"),
  powerP: t("Power N = A/t", "Հզորություն N = A/t", "Мощность N = A/t"),
  conserved: t("No friction: the total energy stays the same.", "Շփում չկա․ լրիվ էներգիան մնում է նույնը։", "Трения нет: полная энергия не меняется."),
  lost: t("Friction turns mechanical energy into heat: the skater never gets back to the start height.", "Շփումը մեխանիկական էներգիան դարձնում է ջերմություն․ սահորդն այլևս չի հասնում սկզբնական բարձրությանը։", "Трение превращает механическую энергию в тепло: скейтер уже не поднимается на начальную высоту."),
  energyJ: t("Energy", "Էներգիա", "Энергия"),
};

const g = 9.8;
const yOf = (x: number) => 0.16 * x * x;
const slope = (x: number) => 0.32 * x;

export default function Energy({ spec, lang }: SimProps) {
  if (spec.opts.mode === "work" || spec.opts.mode === "power") return <Crane spec={spec} lang={lang} />;
  return <Track spec={spec} lang={lang} />;
}

function Track({ spec, lang }: SimProps) {
  const [m, setM] = useState(Number(spec.opts.m ?? 50));
  const [x0, setX0] = useState(-4.5);
  const [fr, setFr] = useState(spec.opts.friction === "on");
  const clock = useClock();
  const mu = fr ? 0.06 : 0;
  const s = useStepper(
    clock.t,
    () => ({ x: x0, v: 0, q: 0 }),
    (p, dt) => {
      // the curve presses the skater harder than the weight alone: N = m(g·cosθ + v²/R)
      const rub = (c: number, v: number) => mu * (g * c + 0.32 * c ** 3 * v * v);
      const th = Math.atan(slope(p.x)), c = Math.cos(th), pull = -g * Math.sin(th);
      if (Math.abs(p.v) < 0.02 && Math.abs(pull) <= rub(c, p.v)) return { ...p, v: 0 };
      const vm = p.v + ((pull - Math.sign(p.v || pull) * rub(c, p.v)) * dt) / 2;
      const x = clamp(p.x + vm * dt * Math.cos(Math.atan(slope(p.x + (vm * dt * c) / 2))), -5, 5);
      const te = Math.atan(slope(x)), fn = rub(Math.cos(te), vm);
      const v = vm + ((-g * Math.sin(te) - Math.sign(vm) * fn) * dt) / 2;
      return { x, v, q: p.q + m * fn * Math.abs(vm * dt) };
    },
  );
  const X = (x: number) => 160 + x * 28;
  const Y = (y: number) => 184 - y * 32;
  const drag = useDrag<"s">(
    (p) => (!clock.playing && Math.hypot(p.x - X(s.x), p.y - (Y(yOf(s.x)) - 18)) < 28 ? "s" : null),
    (_, p) => { clock.reset(); setX0(clamp(Math.round(((p.x - 160) / 28) * 10) / 10, -5, 5)); },
  );
  const y = yOf(s.x);
  const ke = (m * s.v * s.v) / 2;
  const pe = m * g * y;
  const total = m * g * yOf(x0);
  const tilt = Math.atan((slope(s.x) * 32) / 28); // the slope as drawn: heights are stretched a little
  const path = Array.from({ length: 51 }, (_, k) => { const x = -5 + k * 0.2; return `${X(x).toFixed(1)},${Y(yOf(x)).toFixed(1)}`; }).join(" ");
  const cx = X(s.x), cy = Y(y);
  return (
    <ArtFrame kind="experiment" title={L(W.track, lang)} body={spec.body || L(W.trackHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={320} h={204} label={L(W.track, lang)} svgRef={drag.ref} onPointerDown={drag.onPointerDown}>
          <Outdoors w={320} h={204} y={186} />
          <polygon points={`${path} ${X(5)},192 ${X(-5)},192`} fill="#d3a66c" />
          <polygon points={`${path} ${X(5)},192 ${X(-5)},192`} fill="url(#lit-face)" />
          {[-4, -3, -2, 2, 3, 4].map((x) => <line key={x} x1={X(x)} x2={X(x)} y1={Y(yOf(x)) + 3} y2="192" stroke="#8a5a2b" strokeWidth="1.2" opacity="0.55" />)}
          <polyline points={path} fill="none" stroke="#6b4423" strokeWidth="5" strokeLinecap="round" />
          <polyline points={path} fill="none" stroke="#e8c793" strokeWidth="1.6" strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((k) => (
            <g key={k}>
              <line x1="16" x2="304" y1={Y(k)} y2={Y(k)} stroke="#475569" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.6" />
              <text x="12" y={Y(k) + 3} textAnchor="end" className="sim-axis" style={{ fill: "#1e293b" }}>{k}</text>
            </g>
          ))}
          <line x1={X(x0) - 13} x2={X(x0) + 13} y1={Y(yOf(x0))} y2={Y(yOf(x0))} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="3 3" />
          <g transform={`translate(${cx} ${cy - 2.5}) rotate(${(-tilt * 180) / Math.PI}) scale(${s.v < 0 ? -1 : 1} 1)`} strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M-9 -29Q-4 -26 -1 -22M-1 -22Q6 -21 11 -25" stroke="#fb923c" strokeWidth="3.6" />
            <path d="M-3 -14L-7 -9L-7 -5" stroke="#1e3a8a" strokeWidth="5" />
            <path d="M-3 -14L5 -11L6 -5" stroke="#2549a8" strokeWidth="5" />
            <path d="M-8 -4H-4M5 -4H9" stroke="#e11d48" strokeWidth="3.4" />
            <path d="M-3 -15L0 -24" stroke="#f97316" strokeWidth="7.5" />
            <circle cx="-9" cy="-29" r="1.8" fill="#f2c39b" /><circle cx="11.5" cy="-25.5" r="1.8" fill="#f2c39b" />
            <Ball x={2} y={-32} r={5.2} color="#f2c39b" />
            <path d="M-3.8 -32A5.8 5.8 0 0 1 7.6 -33.5Z" fill="#e11d48" stroke="#e11d48" />
            <path d="M-14 -4.5L-11 -2H11L14 -4.5" stroke="#1e1b4b" strokeWidth="2.4" />
            <circle cx="-8" cy="0.4" r="2.1" fill="#facc15" /><circle cx="8" cy="0.4" r="2.1" fill="#facc15" />
          </g>
          {Math.abs(s.v) > 0.1 ? (
            <Arrow x1={cx} y1={cy - 46} x2={cx + s.v * 6 * Math.cos(tilt)} y2={cy - 46 - s.v * 6 * Math.sin(tilt)} color="#059669" label="v" />
          ) : null}
          <text x={6} y={12} className="sim-axis is-name">h, {un("m", lang)}</text>
        </Stage>
        <div>
          <EnergyBars
            lang={lang}
            max={Math.max(total, 1)}
            items={[
              [L(W.ke, lang), ke, "#059669"],
              [L(W.pe, lang), pe, "#4f46e5"],
              [L(W.heat, lang), s.q, "#e11d48"],
              [L(W.total, lang), ke + pe + s.q, "#334155"],
            ]}
          />
          <p className="sim-small" style={{ marginTop: "0.3rem" }}>{L(W.energyJ, lang)}, {un("J", lang)}</p>
          <Readouts
            items={[
              [L(W.h, lang), `${fmt(y, 2, lang)} ${un("m", lang)}`, "#4f46e5"],
              [L(W.v, lang), `${fmt(Math.abs(s.v), 1, lang)} ${un("ms", lang)}`, "#059669"],
            ]}
          />
        </div>
      </div>
      <Controls>
        <Slider label={L(W.mass, lang)} value={m} min={20} max={100} step={5} unit={un("kg", lang)} lang={lang} onChange={(n) => { setM(n); clock.reset(); }} />
      </Controls>
      <div className="art-chips">
        <Toggle on={fr} label={L(W.friction, lang)} onChange={(v) => { setFr(v); clock.reset(); }} />
      </div>
      <Note>{L(fr ? W.lost : W.conserved, lang)} {clock.t === 0 ? L(UI.drag, lang) : ""}</Note>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}

function Crane({ spec, lang }: SimProps) {
  const [m, setM] = useState(Number(spec.opts.m ?? 100));
  const [h, setH] = useState(Number(spec.opts.h ?? 10));
  const [T, setT] = useState(Number(spec.opts.t ?? 10));
  const clock = useClock({ until: T });
  const done = clock.t / T;
  const F = m * g;
  const A = F * h * done;
  const Y = (v: number) => 186 - v * 6.4; // 20 m of height
  const yb = Y(h * done);
  const lattice = (n: number, step: number, wd: number) => Array.from({ length: n }, (_, k) => `M${k * step} 0L${(k + 1) * step} ${wd}M${k * step} ${wd}L${(k + 1) * step} 0`).join("") + `M0 0H${n * step}M0 ${wd}H${n * step}`;
  return (
    <ArtFrame kind="experiment" title={L(W.work, lang)} body={spec.body || L(W.workHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={320} h={204} label={L(W.work, lang)}>
          <Outdoors w={320} h={204} y={186} />
          <Block x={36} y={180} w={40} h={9} color="#94a3b8" />
          <g fill="none" stroke="#b45309" strokeWidth="1.8" strokeLinejoin="round">
            <path d={lattice(16, 9.6, 11)} transform="translate(61.5 27) rotate(90)" />
            <path d={lattice(21, 9, 8)} transform="translate(61 18)" />
            <path d={lattice(5, 9, 8)} transform="translate(5 18)" />
            <path d="M56 18L56 4L240 18M56 4L10 18" strokeWidth="1.2" stroke="#475569" />
          </g>
          <Block x={6} y={26} w={24} h={16} rx={1} color="#64748b" />
          <Block x={64} y={27} w={15} h={14} rx={2} color="#f59e0b" stroke="#b45309" />
          <rect x="68" y="29" width="9" height="6" rx="1" fill="#bfe3fa" />
          <Block x={190} y={25} w={20} h={5} rx={1.5} lit="bar" color="#475569" />
          <path d={`M197 30V${yb - 27}M203 30V${yb - 27}`} stroke="#334155" strokeWidth="1" />
          <Hook x={200} y={yb - 27} s={0.6} />
          <path d={`M200 ${yb - 24}L184 ${yb - 17}M200 ${yb - 24}L216 ${yb - 17}`} stroke="#334155" strokeWidth="1.2" />
          <Shadow x={200} y={190} r={17} height={186 - yb} />
          <Block x={183} y={yb - 18} w={34} h={18} color="#b97f42" stroke="#713f12" />
          <path d={`M183 ${yb - 13.5}h34M183 ${yb - 4.5}h34`} stroke="#713f12" strokeWidth="0.7" opacity="0.6" />
          <text x="200" y={yb - 6} textAnchor="middle" className="sim-tag is-plain" fill="#fff">{m}</text>
          <line x1="262" x2="262" y1={Y(0)} y2={Y(h)} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d={`M257 ${Y(h)}h10M257 ${Y(0)}h10`} stroke="#e11d48" strokeWidth="1.5" />
          <text x="268" y={Y(h / 2) + 3} className="sim-tag" fill="#e11d48">h</text>
          <Arrow x1={230} y1={yb - 4} x2={230} y2={yb - 4 - F / 85} color="#059669" label="F" />
          {[0, 5, 10, 15, 20].map((v) => <text key={v} x="308" y={Y(v) + 3} textAnchor="end" className="sim-axis" style={{ fill: "#1e293b" }}>{v}</text>)}
        </Stage>
        <Readouts
          items={[
            [L(W.force, lang), `${fmt(F, 0, lang)} ${un("N", lang)}`, "#059669"],
            [L(W.workA, lang), `${fmt(A / 1000, 1, lang)} ${un("kJ", lang)}`, "#4f46e5"],
            [L(W.powerP, lang), `${fmt((F * h) / T, 0, lang)} ${un("W", lang)}`, "#e11d48"],
          ]}
        />
      </div>
      <Controls>
        <Slider label={L(W.load, lang)} value={m} min={20} max={300} step={10} unit={un("kg", lang)} lang={lang} onChange={(n) => { setM(n); clock.reset(); }} />
        <Slider label={L(W.lift, lang)} value={h} min={2} max={20} step={1} unit={un("m", lang)} lang={lang} onChange={(n) => { setH(n); clock.reset(); }} />
        <Slider label={L(W.time, lang)} value={T} min={2} max={30} step={1} unit={un("s", lang)} lang={lang} onChange={(n) => { setT(n); clock.reset(); }} />
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}
