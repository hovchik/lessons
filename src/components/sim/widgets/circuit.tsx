"use client";

import { useEffect, useRef, useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Controls, fmt, Graph, Note, Readouts, Slider, Stage, Toggle, reducedMotion, useFrames, useLoop, useSimReport } from "../kit";
import { L, t } from "../labels";
import { Ball, Block, Glow } from "../mech/draw";

const W = {
  ohm: t("Experiment: Ohm's law", "Փորձ․ Օհմի օրենքը", "Опыт: закон Ома"),
  ohmHint: t(
    "Change the voltage and the resistance. Watch the electrons, the ammeter and the dot on the I–U graph.",
    "Փոխի՛ր լարումը և դիմադրությունը։ Հետևի՛ր էլեկտրոններին, ամպերաչափին և I–U գրաֆիկի կետին։",
    "Меняй напряжение и сопротивление. Следи за электронами, амперметром и точкой на графике I–U.",
  ),
  series: t("Experiment: bulbs in series", "Փորձ․ հաջորդաբար միացված լամպեր", "Опыт: последовательное соединение"),
  seriesHint: t(
    "Tap a bulb to unscrew it. In series one path carries the whole current, so one broken bulb stops them all.",
    "Սեղմի՛ր լամպին՝ այն հանելու համար։ Հաջորդական միացման դեպքում հոսանքն ունի մեկ ճանապարհ, ուստի մեկ լամպը հանելիս բոլորը հանգչում են։",
    "Нажми на лампу, чтобы выкрутить её. При последовательном соединении у тока один путь: выкрутишь одну лампу, погаснут все.",
  ),
  parallel: t("Experiment: bulbs in parallel", "Փորձ․ զուգահեռ միացված լամպեր", "Опыт: параллельное соединение"),
  parallelHint: t(
    "Tap a bulb to unscrew it. In parallel each bulb has its own path and the same voltage, so the other one keeps shining.",
    "Սեղմի՛ր լամպին՝ այն հանելու համար։ Զուգահեռ միացման դեպքում ամեն լամպ ունի իր ճանապարհը և նույն լարումը, ուստի մյուսը շարունակում է լուսավորել։",
    "Нажми на лампу, чтобы выкрутить её. При параллельном соединении у каждой лампы свой путь и то же напряжение, поэтому другая продолжает гореть.",
  ),
  rheostat: t("Experiment: the rheostat", "Փորձ․ ռեոստատ", "Опыт: реостат"),
  rheostatHint: t(
    "Move the slider of the rheostat. A longer piece of wire in the circuit means more resistance, less current and a dimmer bulb.",
    "Շարժի՛ր ռեոստատի սահնակը։ Շղթայում լարի ավելի երկար կտորը նշանակում է ավելի մեծ դիմադրություն, փոքր հոսանք և աղոտ լամպ։",
    "Двигай ползунок реостата. Чем длиннее кусок провода в цепи, тем больше сопротивление, меньше ток и тусклее лампа.",
  ),
  fuse: t("Experiment: overload and the fuse", "Փորձ․ գերբեռնվածություն և ապահովիչ", "Опыт: перегрузка и предохранитель"),
  fuseHint: t(
    "Switch on appliances one after another. Every appliance adds current. Above 10 A the fuse melts and saves the wiring.",
    "Միացրո՛ւ սարքերը մեկը մյուսի հետևից։ Ամեն սարք ավելացնում է հոսանքը։ 10 Ա-ից ավելի դեպքում ապահովիչը հալվում է և պաշտպանում հաղորդալարերը։",
    "Включай приборы один за другим. Каждый прибор добавляет ток. Больше 10 А предохранитель плавится и спасает проводку.",
  ),
  emf: t("Experiment: EMF and internal resistance", "Փորձ․ ԷլՇՈւ և ներքին դիմադրություն", "Опыт: ЭДС и внутреннее сопротивление"),
  emfHint: t(
    "Make the outer resistance small. The current grows, but the voltage at the terminals falls: part of the EMF is used inside the battery.",
    "Փոքրացրո՛ւ արտաքին դիմադրությունը։ Հոսանքը մեծանում է, բայց սեղմակների լարումը փոքրանում է․ ԷլՇՈւ-ի մի մասը ծախսվում է մարտկոցի ներսում։",
    "Уменьши внешнее сопротивление. Ток растёт, а напряжение на клеммах падает: часть ЭДС тратится внутри источника.",
  ),
  voltage: t("Voltage U", "Լարում U", "Напряжение U"),
  resistance: t("Resistance R", "Դիմադրություն R", "Сопротивление R"),
  current: t("Current I", "Հոսանքի ուժ I", "Сила тока I"),
  power: t("Power P", "Հզորություն P", "Мощность P"),
  total: t("Total resistance", "Ընդհանուր դիմադրություն", "Общее сопротивление"),
  bulb: t("Bulb", "Լամպ", "Лампа"),
  slider: t("Rheostat slider", "Ռեոստատի սահնակ", "Ползунок реостата"),
  short: t("Short circuit!", "Կարճ միացում։", "Короткое замыкание!"),
  blown: t("The fuse has melted: the circuit is open. Switch something off and replace the fuse.", "Ապահովիչը հալվեց․ շղթան բաց է։ Անջատի՛ր որևէ սարք և փոխի՛ր ապահովիչը։", "Предохранитель расплавился: цепь разомкнута. Выключи что-нибудь и замени предохранитель."),
  replace: t("New fuse", "Նոր ապահովիչ", "Новый предохранитель"),
  shortBlown: t("Short circuit: the resistance is almost zero, the current is huge. The fuse melted at once.", "Կարճ միացում․ դիմադրությունը համարյա զրո է, հոսանքը՝ հսկայական։ Ապահովիչն անմիջապես հալվեց։", "Короткое замыкание: сопротивление почти ноль, ток огромный. Предохранитель сразу расплавился."),
  emfL: t("EMF ε", "ԷլՇՈւ ε", "ЭДС ε"),
  inner: t("Internal resistance r", "Ներքին դիմադրություն r", "Внутреннее сопротивление r"),
  outer: t("Outer resistance R", "Արտաքին դիմադրություն R", "Внешнее сопротивление R"),
  terminal: t("Terminal voltage U", "Սեղմակների լարում U", "Напряжение на клеммах U"),
  scI: t("Short-circuit current", "Կարճ միացման հոսանք", "Ток короткого замыкания"),
  lamp: t("Lamp 100 W", "Լամպ 100 Վտ", "Лампа 100 Вт"),
  tv: t("TV 150 W", "Հեռուստացույց 150 Վտ", "Телевизор 150 Вт"),
  iron: t("Iron 1000 W", "Արդուկ 1000 Վտ", "Утюг 1000 Вт"),
  heater: t("Heater 1500 W", "Ջեռուցիչ 1500 Վտ", "Обогреватель 1500 Вт"),
  kettle: t("Kettle 2000 W", "Թեյնիկ 2000 Վտ", "Чайник 2000 Вт"),
};
const U = {
  V: t("V", "Վ", "В"),
  A: t("A", "Ա", "А"),
  Ohm: t("Ω", "Օմ", "Ом"),
  W: t("W", "Վտ", "Вт"),
};

type P = [number, number];
function along(poly: P[], s: number): P {
  let rest = s;
  for (let i = 0; i < poly.length - 1; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (rest <= len) return [x1 + ((x2 - x1) * rest) / len, y1 + ((y2 - y1) * rest) / len];
    rest -= len;
  }
  return poly[poly.length - 1];
}
const lengthOf = (poly: P[]) => poly.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - poly[i][0], p[1] - poly[i][1]), 0);

/** Distance travelled by the electrons on each path, accumulated frame by frame at the current speeds. */
function useFlow(speeds: number[]) {
  const sp = useRef(speeds);
  sp.current = speeds;
  const [off, setOff] = useState<number[]>(() => speeds.map(() => 0));
  useFrames(!reducedMotion(), (dt) => setOff((o) => sp.current.map((v, i) => ((o[i] ?? 0) + v * dt) % 1000)));
  return off;
}

/** Conduction electrons, evenly spaced along a wire, moved on by `offset`. */
function Electrons({ poly, offset, gap = 18 }: { poly: P[]; offset: number; gap?: number }) {
  const len = lengthOf(poly);
  let d = "", shine = "";
  for (let s = ((offset % gap) + gap) % gap; s < len; s += gap) {
    const [x, y] = along(poly, s);
    d += `M${x.toFixed(1)},${y.toFixed(1)}h0`;
    shine += `M${(x - 0.8).toFixed(1)},${(y - 0.8).toFixed(1)}h0`;
  }
  return (
    <g strokeLinecap="round">
      <path d={d} stroke="#1e3a8a" strokeWidth="6" />
      <path d={d} stroke="#3b82f6" strokeWidth="5" />
      <path d={shine} stroke="#dbeafe" strokeWidth="1.8" />
    </g>
  );
}

/* the parts of a circuit, drawn centred on (x, y) */
function Battery({ x, y, h = 48, label }: { x: number; y: number; h?: number; label?: string }) {
  return (
    <g transform={`translate(${x} ${y - h / 2})`}>
      <Block x={-4} y={-4} w={8} h={6} color="#cbd5e1" lit="rod" rx={1} />
      <Block x={-12} y={0} w={24} h={h} color="#1e293b" lit="rod" rx={3} />
      <Block x={-12} y={0} w={24} h={h * 0.36} color="#d97706" lit="rod" rx={3} />
      <text y={h * 0.18 + 5} textAnchor="middle" className="sim-tag is-plain" fill="#fff" style={{ fontSize: 13 }}>+</text>
      <text y={h - 6} textAnchor="middle" className="sim-tag is-plain" fill="#fff" style={{ fontSize: 13 }}>−</text>
      {label ? <text x="18" y={h / 2 + 4} className="sim-tag" fill="#1e1b4b">{label}</text> : null}
    </g>
  );
}
/** A ceramic rod wound with resistance wire; it glows as it takes more power (`heat` 0 to 1). */
function Resistor({ x, y, vertical = false, label, heat = 0 }: { x: number; y: number; vertical?: boolean; label?: string; heat?: number }) {
  const g = Math.min(1, heat);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={vertical ? "rotate(90)" : undefined}>
        {g > 0.05 ? <ellipse rx="34" ry="20" fill="url(#mat-glow-warm)" opacity={g} /> : null}
        <Block x={-22} y={-6} w={44} h={12} color="#e7dcc6" lit="bar" rx={3} />
        <path d={Array.from({ length: 9 }, (_, i) => `M${-17 + i * 4},6.5q-1.5,-6.5 2,-13`).join("")} fill="none" stroke={`hsl(${14 + 26 * g} ${30 + 65 * g}% ${38 + 20 * g}%)`} strokeWidth="2" strokeLinecap="round" />
        <Block x={-24} y={-7} w={5} h={14} color="#94a3b8" lit="bar" rx={1} />
        <Block x={19} y={-7} w={5} h={14} color="#94a3b8" lit="bar" rx={1} />
      </g>
      {label ? <text x={vertical ? 14 : 0} y={vertical ? 4 : -13} textAnchor={vertical ? "start" : "middle"} className="sim-tag" fill="#1e1b4b">{label}</text> : null}
    </g>
  );
}
/** A pointer instrument; `part` is the share of the full scale. */
function Meter({ x, y, letter, value, color, part }: { x: number; y: number; letter: string; value: string; color: string; part: number }) {
  const at = (k: number, r: number) => `${(Math.sin((k * 2 - 1) * 0.95) * r).toFixed(1)},${(4 - Math.cos((k * 2 - 1) * 0.95) * r).toFixed(1)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Ball x={0} y={0} r={17} color="#475569" />
      <circle r="14" fill="#fffef8" stroke="#1e293b" strokeWidth="0.8" />
      <path d={[0, 0.25, 0.5, 0.75, 1].map((k) => `M${at(k, 12)}L${at(k, 14.5)}`).join("")} stroke="#475569" strokeWidth="0.9" />
      <path d={`M0,4L${at(Math.min(1, Math.max(0, part)), 13)}`} stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" />
      <circle cy="4" r="1.8" fill="#1e293b" />
      <text y="13" textAnchor="middle" className="sim-tag is-plain" fill={color} style={{ fontSize: 9 }}>{letter}</text>
      <rect x="-24" y="18" width="48" height="14" rx="5" fill={color} />
      <text y="28.5" textAnchor="middle" className="sim-tag is-plain" fill="#fff">{value}</text>
    </g>
  );
}
/** A light bulb screwed into a holder on the wire at (x, y); `side` when the wire runs up and down there. */
function Bulb({ x, y, glow, out, onClick, label, side }: { x: number; y: number; glow: number; out?: boolean; onClick?: () => void; label?: string; side?: boolean }) {
  const g = out ? 0 : Math.max(0, Math.min(1, glow));
  const hot = `hsl(${12 + 40 * g} 100% ${45 + 45 * g}%)`; // red-hot first, then yellow, then almost white
  return (
    <g transform={`translate(${x} ${y})`} onClick={onClick} style={onClick ? { cursor: "pointer" } : undefined} role={onClick ? "button" : undefined}>
      <g transform={side ? "rotate(90)" : undefined}>
        {g > 0.01 ? <Glow x={0} y={-19} r={16 + 26 * g} opacity={0.35 + 0.65 * g} /> : null}
        <Block x={-7} y={-5} w={14} h={9} color="#334155" lit="rod" rx={2} />
        <g transform={out ? "translate(3 -11) rotate(16)" : undefined} opacity={out ? 0.7 : 1}>
          <path d="M-4,-9C-4,-13 -10,-15 -10,-21.5A10,10 0 0 1 10,-21.5C10,-15 4,-13 4,-9Z" fill={g > 0.01 ? `hsl(48 100% ${97 - 22 * g}% / ${0.5 + 0.4 * g})` : "#eef4fa"} stroke="#94a3b8" />
          <path d="M-2,-9L-4.5,-19l2.2,-3.5 1.6,3.5 1.5,-3.5 1.5,3.5 2.2,-3.5L2,-9" fill="none" stroke="#64748b" strokeWidth="0.8" />
          <path d="M-4.5,-19l2.2,-3.5 1.6,3.5 1.5,-3.5 1.5,3.5 2.2,-3.5" fill="none" stroke={g > 0.003 ? hot : "#475569"} strokeWidth={1.2 + g} strokeLinejoin="round" />
          <path d="M-6,-24Q-4,-28.5 0,-29" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />
          <Block x={-4.5} y={-10} w={9} h={6} color="#c9a24b" lit="rod" rx={1} />
          <path d="M-4.5,-8h9M-4.5,-6h9" stroke="#7c5a10" strokeWidth="0.6" />
        </g>
      </g>
      {label ? <text x={side ? -9 : 0} y={side ? 4 : 16} textAnchor={side ? "end" : "middle"} className="sim-tag" fill="#1e1b4b">{label}</text> : null}
    </g>
  );
}
/** An insulated copper wire. */
const wire = (pts: P[], key?: string) => {
  const points = pts.map((p) => p.join(",")).join(" ");
  return (
    <g key={key} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <polyline points={points} stroke="#7c2d12" strokeWidth="3.6" />
      <polyline points={points} stroke="#e08a4a" strokeWidth="2.4" />
      <polyline points={points} stroke="#ffe0c2" strokeWidth="0.7" />
    </g>
  );
};

export default function Circuit({ spec, lang }: SimProps) {
  const mode = spec.opts.mode ?? "ohm";
  if (mode === "series" || mode === "parallel") return <Bulbs spec={spec} lang={lang} parallel={mode === "parallel"} />;
  if (mode === "fuse") return <Fuse spec={spec} lang={lang} />;
  if (mode === "emf") return <Emf spec={spec} lang={lang} />;
  if (mode === "rheostat") return <Rheostat spec={spec} lang={lang} />;
  return <Ohm spec={spec} lang={lang} />;
}

// one loop: battery on the left, electrons go from − (bottom) round to + (top)
const LOOP: P[] = [[40, 108], [40, 160], [280, 160], [280, 40], [40, 40], [40, 92]];

function Ohm({ spec, lang }: SimProps) {
  const [u, setU] = useState(Number(spec.opts.u ?? 6));
  const [r, setR] = useState(Number(spec.opts.r ?? 10));
  const i = u / r;
  useSimReport({ i, p: u * i });
  const off = useFlow([i * 40]);
  const v = L(U.V, lang), a = L(U.A, lang), o = L(U.Ohm, lang);
  const line: Array<[number, number]> = [[0, 0], [12, 12 / r]];
  return (
    <ArtFrame kind="experiment" title={L(W.ohm, lang)} body={spec.body || L(W.ohmHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={320} h={200} label={L(W.ohm, lang)}>
          {wire(LOOP)}
          {wire([[122, 40], [122, 84], [150, 84]])}
          {wire([[170, 84], [198, 84], [198, 40]])}
          <Electrons poly={LOOP} offset={off[0]} />
          <Battery x={40} y={100} label={`${fmt(u, 1, lang)} ${v}`} />
          <Resistor x={160} y={40} label={`R = ${fmt(r, 0, lang)} ${o}`} heat={(u * i) / 20} />
          <Meter x={160} y={160} letter="A" value={`${fmt(i, 2, lang)} ${a}`} color="#d97706" part={i / 2.5} />
          <Meter x={160} y={84} letter="V" value={`${fmt(u, 1, lang)} ${v}`} color="#7c3aed" part={u / 12} />
        </Stage>
        <Graph x={[0, 12]} y={[0, 2.5]} series={[{ pts: line, color: "#94a3b8", dash: "4 3" }]} dots={[[u, i, "#d97706"]]} xLabel={`U, ${v}`} yLabel={`I, ${a}`} />
      </div>
      <Readouts items={[[L(W.voltage, lang), `${fmt(u, 1, lang)} ${v}`, "#7c3aed"], [L(W.current, lang), `${fmt(i, 2, lang)} ${a}`, "#d97706"], [L(W.power, lang), `${fmt(u * i, 1, lang)} ${L(U.W, lang)}`]]} />
      <Controls>
        <Slider label={L(W.voltage, lang)} value={u} min={0} max={12} step={0.5} unit={v} lang={lang} onChange={setU} />
        <Slider label={L(W.resistance, lang)} value={r} min={5} max={30} step={1} unit={o} digits={0} lang={lang} onChange={setR} />
      </Controls>
    </ArtFrame>
  );
}

function Bulbs({ spec, lang, parallel }: SimProps & { parallel: boolean }) {
  const u = 12;
  const [r1, setR1] = useState(6);
  const [r2, setR2] = useState(12);
  const [in1, setIn1] = useState(true);
  const [in2, setIn2] = useState(true);
  const v = L(U.V, lang), a = L(U.A, lang), o = L(U.Ohm, lang);
  let i1 = 0, i2 = 0, rt = Infinity;
  if (parallel) {
    i1 = in1 ? u / r1 : 0;
    i2 = in2 ? u / r2 : 0;
    rt = i1 + i2 > 0 ? u / (i1 + i2) : Infinity;
  } else if (in1 && in2) {
    rt = r1 + r2;
    i1 = i2 = u / rt;
  }
  useSimReport({ lit: Number(in1) + Number(in2), r1, r2, total: rt });
  const it = parallel ? i1 + i2 : i1;
  const off = useFlow(parallel ? [it * 40, i1 * 40, i2 * 40] : [it * 40]);
  const main: P[] = parallel ? [[40, 108], [40, 160], [250, 160]] : LOOP;
  const b1: P[] = [[160, 160], [160, 40]];
  const b2: P[] = [[250, 160], [250, 40]];
  const back: P[] = [[250, 40], [40, 40], [40, 92]];
  return (
    <ArtFrame kind="experiment" title={L(parallel ? W.parallel : W.series, lang)} body={spec.body || L(parallel ? W.parallelHint : W.seriesHint, lang)}>
      <Stage w={320} h={200} label={L(parallel ? W.parallel : W.series, lang)}>
        {parallel ? (
          <>
            {wire([[40, 108], [40, 160], [250, 160], [250, 40], [40, 40], [40, 92]])}
            {wire([[160, 160], [160, 40]])}
            <Electrons poly={[[40, 108], [40, 160], [160, 160]]} offset={off[0]} />
            <Electrons poly={b1} offset={off[1]} />
            <Electrons poly={[[160, 160], ...b2]} offset={off[2]} />
            <Electrons poly={back.slice(0, 1).concat([[160, 40]]).concat(back.slice(1))} offset={off[0]} />
            <Bulb side x={160} y={100} glow={(i1 * i1 * r1) / 24} out={!in1} onClick={() => setIn1(!in1)} label="1" />
            <Bulb side x={250} y={100} glow={(i2 * i2 * r2) / 24} out={!in2} onClick={() => setIn2(!in2)} label="2" />
            <Meter x={100} y={160} letter="A" value={`${fmt(it, 2, lang)} ${a}`} color="#d97706" part={it / (parallel ? 12 : 3)} />
          </>
        ) : (
          <>
            {wire(LOOP)}
            <Electrons poly={main} offset={off[0]} />
            <Bulb x={120} y={40} glow={(i1 * i1 * r1) / 24} out={!in1} onClick={() => setIn1(!in1)} label="1" />
            <Bulb x={210} y={40} glow={(i2 * i2 * r2) / 24} out={!in2} onClick={() => setIn2(!in2)} label="2" />
            <Meter x={160} y={160} letter="A" value={`${fmt(it, 2, lang)} ${a}`} color="#d97706" part={it / (parallel ? 12 : 3)} />
          </>
        )}
        <Battery x={40} y={100} label={`${u} ${v}`} />
      </Stage>
      <Readouts
        items={[
          [`I₁`, `${fmt(i1, 2, lang)} ${a}`, "#d97706"],
          [`I₂`, `${fmt(i2, 2, lang)} ${a}`, "#d97706"],
          [`U₁`, `${fmt(i1 * r1, 1, lang)} ${v}`, "#7c3aed"],
          [`U₂`, `${fmt(i2 * r2, 1, lang)} ${v}`, "#7c3aed"],
          [L(W.total, lang), Number.isFinite(rt) ? `${fmt(rt, 1, lang)} ${o}` : "∞"],
        ]}
      />
      <Controls>
        <Slider label={`R₁`} value={r1} min={2} max={24} unit={o} digits={0} lang={lang} onChange={setR1} />
        <Slider label={`R₂`} value={r2} min={2} max={24} unit={o} digits={0} lang={lang} onChange={setR2} />
      </Controls>
    </ArtFrame>
  );
}

function Rheostat({ spec, lang }: SimProps) {
  const u = 12, rb = 6;
  const [k, setK] = useState(0.5); // share of the rheostat wire in the circuit
  const rr = 20 * k;
  const i = u / (rb + rr);
  const off = useFlow([i * 40]);
  const v = L(U.V, lang), a = L(U.A, lang), o = L(U.Ohm, lang);
  const sx = 200 - 80 * k; // the wire from the slider to the fixed end at x = 200 carries the current
  return (
    <ArtFrame kind="experiment" title={L(W.rheostat, lang)} body={spec.body || L(W.rheostatHint, lang)}>
      <Stage w={320} h={200} label={L(W.rheostat, lang)}>
        {wire([[40, 108], [40, 160], [280, 160], [280, 40], [200, 40]])}
        {wire([[sx, 22], [sx, 16], [100, 16], [100, 40], [40, 40], [40, 92]])}
        <Block x={114} y={14} w={92} h={4} color="#94a3b8" lit="bar" rx={2} />
        <Electrons poly={[[40, 108], [40, 160], [280, 160], [280, 40], [200, 40], [sx, 40], [sx, 16], [100, 16], [100, 40], [40, 40], [40, 92]]} offset={off[0]} />
        <Block x={118} y={32} w={84} h={16} color="#efe6d5" lit="bar" rx={3} />
        {Array.from({ length: 20 }, (_, n) => {
          const x = 122 + n * 4;
          return <path key={n} d={`M${x},48.5q-1.5,-8.5 1.5,-17`} fill="none" stroke={x > sx ? "#d9722b" : "#94a3b8"} strokeWidth="2.4" strokeLinecap="round" />;
        })}
        <Block x={112} y={12} w={6} h={42} color="#334155" lit="rod" rx={1.5} />
        <Block x={202} y={12} w={6} h={42} color="#334155" lit="rod" rx={1.5} />
        <path d={`M${sx - 3},18h6l-2,13h-2z`} fill="#c9a24b" stroke="#7c5a10" strokeWidth="0.6" />
        <Block x={sx - 8} y={8} w={16} h={11} color="#dc2626" lit="bar" rx={3} />
        <text x="160" y="66" textAnchor="middle" className="sim-tag" fill="#1e1b4b">{fmt(rr, 1, lang)} {o}</text>
        <Battery x={40} y={100} label={`${u} ${v}`} />
        <Bulb side x={280} y={100} glow={(i * i * rb) / 24} />
        <Meter x={160} y={160} letter="A" value={`${fmt(i, 2, lang)} ${a}`} color="#d97706" part={i / 2.5} />
      </Stage>
      <Readouts items={[[L(W.resistance, lang), `${fmt(rb + rr, 1, lang)} ${o}`], [L(W.current, lang), `${fmt(i, 2, lang)} ${a}`, "#d97706"], [L(W.power, lang), `${fmt(i * i * rb, 1, lang)} ${L(U.W, lang)}`]]} />
      <Controls>
        <Slider label={L(W.slider, lang)} value={Math.round(k * 100)} min={0} max={100} step={5} unit="%" digits={0} lang={lang} onChange={(n) => setK(n / 100)} />
      </Controls>
    </ArtFrame>
  );
}

/** A household appliance on the wires at (x, 80), drawn as it looks when it works (`on`) or not. */
function Appliance({ k, x, on, p }: { k: string; x: number; on: boolean; p: number }) {
  if (k === "lamp") return <Bulb x={x} y={92} glow={on ? 0.7 : 0} />;
  return (
    <g transform={`translate(${x} 80)`}>
      {k === "tv" ? (
        <>
          <Block x={-17} y={-13} w={34} h={23} color="#1e293b" rx={2} />
          <rect x="-15" y="-11" width="30" height="19" fill={on ? "#38bdf8" : "#0f172a"} />
          {on ? <><path d="M-15,8V2l8,-6 6,5 7,-8 9,8V8Z" fill="#16a34a" /><circle cx="9" cy="-6" r="2.5" fill="#fde047" /></> : null}
          <path d="M-15,-11h13l-9,19h-4z" fill="#fff" opacity="0.14" />
          <path d="M-7,14h14l-3,-4h-8z" fill="#475569" />
        </>
      ) : k === "iron" ? (
        <>
          <path d="M-13,1V-4Q-13,-11 -5,-11H4Q9,-11 11,-3" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <path d="M-16,8Q-16,-2 -8,-2H4Q15,-1 18,8Z" fill="#0ea5e9" /><path d="M-16,8Q-16,-2 -8,-2H4Q15,-1 18,8Z" fill="url(#lit-face)" />
          <rect x="-17" y="8" width="36" height="4" rx="1" fill={on ? "#fb923c" : "#94a3b8"} />
          <circle cx="-9" cy="3" r="1.5" fill={on ? "#ef4444" : "#1e293b"} />
        </>
      ) : k === "heater" ? (
        <>
          {on ? <Glow x={0} y={0} r={26} opacity={0.8} /> : null}
          <Block x={-17} y={-14} w={34} h={26} color="#cbd5e1" rx={3} />
          <rect x="-14" y="-11" width="28" height="20" rx="1" fill="#334155" />
          {[-7, -1, 5].map((y) => <Block key={y} x={-12} y={y - 1.5} w={24} h={3} color={on ? "#ff7a1a" : "#94a3b8"} lit="bar" rx={1.5} />)}
          <path d="M-13,12v3M13,12v3" stroke="#334155" strokeWidth="3" />
        </>
      ) : (
        <>
          <path d="M9,-7Q19,-8 18,2T11,9" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <path d="M-10,-4L-18,-9L-10,3Z" fill="#94a3b8" />
          <path d="M-9,-10H9L12,11H-12Z" fill="#cbd5e1" /><path d="M-9,-10H9L12,11H-12Z" fill="url(#lit-rod)" />
          <path d="M-9,-10Q0,-16 9,-10Z" fill="#475569" /><Ball x={0} y={-14} r={2.2} color="#1e293b" />
          <Block x={-13} y={11} w={26} h={3} color="#334155" lit="bar" />
          {on ? [0, 0.5].map((q) => { const s = (p + q) % 1; return <circle key={q} cx={-19 - s * 3} cy={-11 - s * 18} r={2 + s * 4} fill="#cbd5e1" opacity={0.8 * (1 - s)} />; }) : null}
        </>
      )}
    </g>
  );
}

const APPLIANCES = [["lamp", 100], ["tv", 150], ["iron", 1000], ["heater", 1500], ["kettle", 2000]] as const;

function Fuse({ spec, lang }: SimProps) {
  const [on, setOn] = useState<Record<string, boolean>>({ lamp: true });
  const [blown, setBlown] = useState<"" | "over" | "short">("");
  const p = APPLIANCES.reduce((s, [k, w]) => s + (on[k] ? w : 0), 0);
  const i = blown ? 0 : p / 220;
  useEffect(() => {
    if (!blown && i > 10) setBlown("over");
  }, [i, blown]);
  // In the mains the current turns round 50 times a second (shown much slower): the electrons only swing to and fro.
  const p1 = useLoop(1.2);
  const swing = Math.sin(2 * Math.PI * p1) * Math.min(i, 12) * 1.6;
  const a = L(U.A, lang);
  const pct = Math.min(1, p / 220 / 12);
  return (
    <ArtFrame kind="experiment" title={L(W.fuse, lang)} body={spec.body || L(W.fuseHint, lang)}>
      <Stage w={320} h={150} label={L(W.fuse, lang)}>
        {wire([[8, 30], [306, 30]])}
        {wire([[8, 128], [306, 128]])}
        {APPLIANCES.map(([k], n) => wire([[110 + n * 44, 30], [110 + n * 44, 128]], k))}
        <Electrons poly={[[8, 30], [306, 30]]} offset={swing} gap={14} />
        <Electrons poly={[[8, 128], [306, 128]]} offset={-swing} gap={14} />
        <text x="8" y="84" className="sim-tag" fill="#1e1b4b">~220 {L(U.V, lang)}</text>
        <g transform="translate(60 30)">
          <Block x={-19} y={-6} w={38} h={12} color={blown ? "#a8a29e" : "#e0f2fe"} lit="bar" rx={3} />
          {blown ? <path d="M-14,0h7l2,1.5M14,0h-6l-2,-1.5" stroke="#44403c" strokeWidth="1.6" fill="none" strokeLinecap="round" /> : <line x1="-14" x2="14" y1="0" y2="0" stroke={`hsl(${30 - i * 3} ${20 + i * 8}% ${45 + i}%)`} strokeWidth="1.8" />}
          <Block x={-21} y={-7} w={8} h={14} color="#cbd5e1" lit="bar" rx={2} />
          <Block x={13} y={-7} w={8} h={14} color="#cbd5e1" lit="bar" rx={2} />
          <text y="-12" textAnchor="middle" className="sim-tag" fill="#1e1b4b">10 {a}</text>
        </g>
        {APPLIANCES.map(([k], n) => <Appliance key={k} k={k} x={110 + n * 44} on={!!on[k] && !blown} p={p1} />)}
        {blown === "short" ? (
          <g>
            <Glow x={306} y={79} r={16} opacity={0.7} />
            <path d="M306,30Q300,60 305,78M306,128Q312,100 305,78" fill="none" stroke="#7c2d12" strokeWidth="3.6" />
            <path d="M298,70l5,6-7,2 8,3-2,8 6,-6 6,4-3,-7 7,-3-7,-2 1,-7-5,4z" fill="#fde047" stroke="#ea580c" />
          </g>
        ) : null}
        <rect x="100" y="140" width="210" height="6" rx="3" fill="#e2e8f0" />
        <rect x="100" y="140" width={210 * pct} height="6" rx="3" fill={pct > 10 / 12 ? "#dc2626" : "#16a34a"} />
        <line x1={100 + 210 * (10 / 12)} x2={100 + 210 * (10 / 12)} y1="137" y2="149" stroke="#1e1b4b" strokeWidth="1.5" />
      </Stage>
      <div className="art-chips">
        {APPLIANCES.map(([k]) => (
          <Toggle key={k} on={!!on[k]} label={L(W[k], lang)} onChange={(x) => setOn({ ...on, [k]: x })} />
        ))}
      </div>
      <Readouts items={[[L(W.power, lang), `${p} ${L(U.W, lang)}`], [L(W.current, lang), `${fmt(blown ? 0 : p / 220, 1, lang)} ${a}`, p / 220 > 10 ? "#dc2626" : "#d97706"]]} />
      {blown ? (
        <Note tone="bad">{L(blown === "short" ? W.shortBlown : W.blown, lang)}</Note>
      ) : null}
      <div className="art-row" style={{ marginTop: "0.6rem" }}>
        <button type="button" className="art-btn" onClick={() => setBlown("short")} disabled={!!blown}>⚡ {L(W.short, lang)}</button>
        <button type="button" className="art-btn is-primary" onClick={() => p / 220 <= 10 && setBlown("")} disabled={!blown || p / 220 > 10}>{L(W.replace, lang)}</button>
      </div>
    </ArtFrame>
  );
}

function Emf({ spec, lang }: SimProps) {
  const [e, setE] = useState(12);
  const [r, setR] = useState(2);
  const [R, setRR] = useState(10);
  const i = e / (R + r);
  const u = i * R;
  const off = useFlow([i * 25]);
  const v = L(U.V, lang), a = L(U.A, lang), o = L(U.Ohm, lang);
  const isc = e / r;
  return (
    <ArtFrame kind="experiment" title={L(W.emf, lang)} body={spec.body || L(W.emfHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={320} h={200} label={L(W.emf, lang)}>
          {wire(LOOP)}
          {wire([[122, 40], [122, 84], [150, 84]])}
          {wire([[170, 84], [198, 84], [198, 40]])}
          <Electrons poly={LOOP} offset={off[0]} />
          <rect x="20" y="52" width="40" height="96" rx="8" fill="#f1f5f9" fillOpacity="0.6" stroke="#94a3b8" strokeDasharray="4 3" />
          <Battery x={40} y={78} h={36} />
          <Resistor x={40} y={122} vertical heat={(i * i * r) / 40} />
          <text x="64" y="82" className="sim-tag" fill="#1e1b4b">ε = {fmt(e, 1, lang)} {v}</text>
          <text x="64" y="126" className="sim-tag" fill="#1e1b4b">r = {fmt(r, 1, lang)} {o}</text>
          <Resistor x={160} y={40} label={`R = ${fmt(R, 1, lang)} ${o}`} heat={(i * i * R) / 40} />
          <Meter x={160} y={160} letter="A" value={`${fmt(i, 2, lang)} ${a}`} color="#d97706" part={i / 12} />
          <Meter x={160} y={84} letter="V" value={`${fmt(u, 1, lang)} ${v}`} color="#7c3aed" part={u / 12} />
        </Stage>
        <Graph x={[0, Math.max(6, isc)]} y={[0, 15]} series={[{ pts: [[0, e], [isc, 0]], color: "#7c3aed" }]} dots={[[i, u, "#d97706"]]} xLabel={`I, ${a}`} yLabel={`U, ${v}`} />
      </div>
      <Readouts items={[[L(W.current, lang), `${fmt(i, 2, lang)} ${a}`, "#d97706"], [L(W.terminal, lang), `${fmt(u, 2, lang)} ${v}`, "#7c3aed"], ["I·r", `${fmt(i * r, 2, lang)} ${v}`], [L(W.scI, lang), `${fmt(isc, 1, lang)} ${a}`]]} />
      <Controls>
        <Slider label={L(W.emfL, lang)} value={e} min={1.5} max={12} step={0.5} unit={v} lang={lang} onChange={setE} />
        <Slider label={L(W.inner, lang)} value={r} min={0.5} max={4} step={0.5} unit={o} lang={lang} onChange={setR} />
        <Slider label={L(W.outer, lang)} value={R} min={0.5} max={20} step={0.5} unit={o} lang={lang} onChange={setRR} />
      </Controls>
    </ArtFrame>
  );
}
