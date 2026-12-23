"use client";

import { useRef, useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Controls, fmt, Graph, Note, Readouts, reducedMotion, Slider, Stage, useDrag, useFrames, useLoop } from "../kit";
import { Ball, Block, Glow, Shadow } from "../mech/draw";
import { BarMagnet, dotsAlong, Winding } from "./magnet";
import { L, t, UI, un } from "../labels";

const W = {
  coil: t("Experiment: Faraday's induction", "Փորձ․ Ֆարադեյի ինդուկցիա", "Опыт: индукция Фарадея"),
  coilHint: t(
    "Push the magnet into the coil and pull it out. The needle moves only while the magnetic flux changes, and faster motion gives a bigger current. In and out give opposite currents (Lenz's rule).",
    "Մտցրո՛ւ մագնիսը կոճի մեջ և հանի՛ր։ Սլաքը շարժվում է միայն այն ժամանակ, երբ մագնիսական հոսքը փոխվում է, և արագ շարժումը տալիս է մեծ հոսանք։ Մտցնելիս և հանելիս հոսանքները հակադիր են (Լենցի կանոն)։",
    "Вдвигай магнит в катушку и выдвигай. Стрелка движется, только пока меняется магнитный поток, и чем быстрее движение, тем больше ток. Внутрь и наружу — токи противоположны (правило Ленца).",
  ),
  gen: t("Experiment: the generator", "Փորձ․ գեներատոր", "Опыт: генератор"),
  genHint: t(
    "A coil turning in a magnetic field gives an alternating voltage. Turn it faster: the voltage and the frequency both grow.",
    "Մագնիսական դաշտում պտտվող կոճը տալիս է փոփոխական լարում։ Պտտի՛ր ավելի արագ․ մեծանում են և՛ լարումը, և՛ հաճախությունը։",
    "Катушка, вращающаяся в магнитном поле, даёт переменное напряжение. Крути быстрее: растут и напряжение, и частота.",
  ),
  tr: t("Experiment: the transformer", "Փորձ․ տրանսֆորմատոր", "Опыт: трансформатор"),
  trHint: t(
    "Alternating current in the first coil makes a changing flux in the iron core, and it induces a voltage in the second coil: U₂/U₁ = N₂/N₁.",
    "Առաջին կոճի փոփոխական հոսանքը երկաթե միջուկում ստեղծում է փոփոխվող հոսք, որը երկրորդ կոճում լարում է մակածում․ U₂/U₁ = N₂/N₁։",
    "Переменный ток в первичной обмотке создаёт в железном сердечнике меняющийся поток, а он наводит напряжение во вторичной обмотке: U₂/U₁ = N₂/N₁.",
  ),
  speed: t("Turns per second", "Պտույտ վայրկյանում", "Оборотов в секунду"),
  emf: t("Peak voltage", "Լարման առավելագույն արժեք", "Амплитуда напряжения"),
  freq: t("Frequency", "Հաճախություն", "Частота"),
  n1: t("Turns N₁", "Գալարներ N₁", "Витков N₁"),
  n2: t("Turns N₂", "Գալարներ N₂", "Витков N₂"),
  u1: t("Input voltage U₁", "Մուտքի լարում U₁", "Входное напряжение U₁"),
  up: t("Step-up transformer: more voltage, less current.", "Բարձրացնող տրանսֆորմատոր․ ավելի մեծ լարում, ավելի փոքր հոսանք։", "Повышающий трансформатор: больше напряжение, меньше ток."),
  down: t("Step-down transformer: less voltage, more current.", "Իջեցնող տրանսֆորմատոր․ ավելի փոքր լարում, ավելի մեծ հոսանք։", "Понижающий трансформатор: меньше напряжение, больше ток."),
  same: t("Equal turns: the voltage does not change.", "Հավասար գալարներ․ լարումը չի փոխվում։", "Витков поровну: напряжение не меняется."),
  shake: t("Move it in and out", "Մտցնել-հանել", "Вдвинуть и выдвинуть"),
};

export default function Induction({ spec, lang }: SimProps) {
  const m = spec.opts.mode ?? "coil";
  if (m === "generator") return <Generator spec={spec} lang={lang} />;
  if (m === "transformer") return <Transformer spec={spec} lang={lang} />;
  return <CoilMagnet spec={spec} lang={lang} />;
}

/** A galvanometer; `angle` of the needle in degrees from the middle. */
function Galvanometer({ x, y, angle }: { x: number; y: number; angle: number }) {
  const arc = (d: number, r: number) => `${(Math.sin((d * Math.PI) / 180) * r).toFixed(1)},${(-Math.cos((d * Math.PI) / 180) * r).toFixed(1)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Shadow x={0} y={19} r={44} />
      <Block x={-42} y={-42} w={84} h={60} color="#334155" rx={7} />
      <path d="M-35,3V-20Q-35,-36 -19,-36H19Q35,-36 35,-20V3Z" fill="#fffdf5" />
      <path d={`M${arc(-60, 30)}A30,30 0 0 1 ${arc(60, 30)}`} fill="none" stroke="#1e1b4b" strokeWidth="0.8" />
      {[-60, -40, -20, 0, 20, 40, 60].map((d) => <path key={d} d={`M${arc(d, 30)}L${arc(d, d % 60 ? 27 : 25)}`} stroke="#1e1b4b" strokeWidth={d % 60 ? 0.8 : 1.4} />)}
      <text y="-9" textAnchor="middle" className="sim-tag is-plain" fill="#1e1b4b">G</text>
      <path d={`M1.5,4L${arc(angle, 29)}L-1.5,4Z`} fill="#e11d48" />
      <Ball x={0} y={5} r={5} color="#94a3b8" />
      <path d="M-35,3V-20Q-35,-36 -19,-36H19Q35,-36 35,-20V3Z" fill="url(#mat-glass)" opacity="0.7" />
      <Ball x={-34} y={12} r={3.2} color="#d97706" />
      <Ball x={34} y={12} r={3.2} color="#d97706" />
    </g>
  );
}

/** Flux of the magnet (an 80 px bar, north end at `n`) through all turns of the coil, from the field of its two poles. */
function flux(n: number) {
  const step = (u: number) => u / Math.hypot(u, 26);
  let sum = 0;
  for (let i = 0; i < 10; i++) { const x = 156 + i * 12; sum += (step(x - n + 80) - step(x - n)) / 2; }
  return sum;
}

function CoilMagnet({ spec, lang }: SimProps) {
  const [s, setS] = useState({ mx: 40, angle: 0, w: 0, ran: 0 }); // magnet's right end, needle and its speed, electrons
  const want = useRef(40);
  const auto = useRef<number | null>(null);
  useFrames(true, (dt) => {
    if (!dt) return;
    if (auto.current != null) {
      auto.current += dt / 3.2;
      want.current = 40 + 95 * (1 - Math.cos(2 * Math.PI * Math.min(1, auto.current)));
      if (auto.current >= 1) auto.current = null;
    }
    setS((o) => {
      const mx = want.current;
      if (mx === o.mx && Math.abs(o.angle) < 0.05 && Math.abs(o.w) < 0.5) return o.angle || o.w ? { ...o, angle: 0, w: 0 } : o;
      const emf = -(flux(mx) - flux(o.mx)) / dt;
      const push = 62 * Math.tanh(emf / 14); // the scale ends at 62°
      let { angle, w } = o;
      for (let i = 0; i < 4; i++) { w += ((140 * (push - angle) - 14 * w) * dt) / 4; angle += (w * dt) / 4; }
      return { mx, angle, w, ran: o.ran + angle * dt };
    });
  });
  const { mx } = s;
  const drag = useDrag<"m">((p) => (p.x > mx - 90 && p.x < mx + 10 && Math.abs(p.y - 58) < 22 ? "m" : null), (_, p) => { auto.current = null; want.current = Math.min(260, Math.max(40, p.x + 40)); });
  const shake = () => { auto.current ??= 0; };
  return (
    <ArtFrame kind="experiment" title={L(W.coil, lang)} body={spec.body || L(W.coilHint, lang)}>
      <Stage w={320} h={190} label={L(W.coil, lang)} svgRef={drag.ref} onPointerDown={drag.onPointerDown}>
        {([["#334155", 3.6], ["#e08a4a", 1.6]] as const).map(([c, w]) => <path key={c} d="M150,84V157H176M270,84V157H234" fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" />)}
        <path d={dotsAlong([{ x: 150, y: 84 }, { x: 150, y: 157 }, { x: 176, y: 157 }], 15, s.ran) + dotsAlong([{ x: 244, y: 157 }, { x: 270, y: 157 }, { x: 270, y: 84 }], 15, s.ran)} stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
        <Winding x={150} y={58} w={120} n={10} ry={26} dots={s.ran}>
          <g className="sim-handle"><BarMagnet x={mx - 80} y={58} w={80} h={24} n="right" /></g>
        </Winding>
        <Galvanometer x={210} y={145} angle={s.angle} />
      </Stage>
      <p className="art-note">{L(UI.drag, lang)}</p>
      <div className="art-row"><button type="button" className="art-btn is-primary" onClick={shake}>{L(W.shake, lang)}</button></div>
    </ArtFrame>
  );
}

const SLOW = 0.25; // the generator is shown four times slower than it turns

function Generator({ spec, lang }: SimProps) {
  const [rps, setRps] = useState(2);
  const peak = rps * 6;
  const [s, setS] = useState({ a: 0, t: 0, pts: [] as Array<[number, number]> });
  useFrames(!reducedMotion(), (dt) => setS((o) => {
    const a = o.a + 2 * Math.PI * rps * dt * SLOW, tt = o.t + dt * SLOW;
    return { a, t: tt, pts: [...o.pts.filter((p) => p[0] > tt - 1), [tt, peak * Math.cos(a)]] };
  }));
  // The voltage is greatest when the plane of the coil lies along the field: then its sides cut the field lines straight across.
  const u = peak * Math.cos(s.a);
  /** The coil turns about a standing axis; we look a little from above. */
  const at = (x: number, y: number) => ({ x: 130 + x * 48 * Math.cos(s.a) * (1 + 0.12 * x * Math.sin(s.a)), y: y + x * 13 * Math.sin(s.a) });
  const q = (p: { x: number; y: number }) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  const side = (x: 1 | -1) => {
    const d = `M${q(at(x * 0.08, 108))}L${q(at(x, 104))}L${q(at(x, 34))}L${q(at(0, 34))}`;
    return (
      <g key={x} fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={d} stroke="#5b2310" strokeWidth="6.5" />
        <path d={d} stroke={x > 0 ? "#f0a35c" : "#c2601f"} strokeWidth="4.5" />
        <path d={d} stroke="#fff" strokeWidth="1" opacity="0.5" transform="translate(-1 -1)" />
      </g>
    );
  };
  const near = Math.sin(s.a) > 0 ? 1 : -1;
  return (
    <ArtFrame kind="experiment" title={L(W.gen, lang)} body={spec.body || L(W.genHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={260} h={170} label={L(W.gen, lang)}>
          <Shadow x={34} y={124} r={34} />
          <Shadow x={226} y={124} r={34} />
          {[[6, "#dc2626", "N"], [198, "#2563eb", "S"]].map(([x, c, name]) => (
            <g key={name}>
              <path d={`M${x},36l10,-10h46l-6,10z`} fill={String(c)} /><path d={`M${x},36l10,-10h46l-6,10z`} fill="#fff" opacity="0.4" />
              <Block x={+x} y={36} w={50} h={86} color={String(c)} />
              <text x={+x + 25} y="86" textAnchor="middle" className="sim-tag is-plain" fill="#fff" style={{ fontSize: 18 }}>{name}</text>
            </g>
          ))}
          {[52, 70, 88].map((y) => <Arrow key={y} x1={62} y1={y} x2={196} y2={y} color="#c4b5fd" width={1.2} head={5} />)}
          <path d="M146,131H172V161H198M146,143H160V167H203V164" fill="none" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
          {side(near === 1 ? -1 : 1)}
          <Block x={127.5} y={20} w={5} h={136} color="#94a3b8" lit="rod" />
          {side(near)}
          <Block x={121} y={127} w={18} h={7} color="#d97706" lit="rod" rx={2} />
          <Block x={121} y={139} w={18} h={7} color="#d97706" lit="rod" rx={2} />
          <Block x={139} y={128} w={9} h={5} color="#1e293b" />
          <Block x={139} y={140} w={9} h={5} color="#1e293b" />
          <Ball x={130} y={158} r={5} color="#64748b" />
          <Glow x={203} y={150} r={8 + Math.min(22, (u * u) / 45)} opacity={Math.min(1, (u * u) / 200)} />
          <circle cx="203" cy="150" r="9" fill={`hsl(45 95% ${97 - Math.min(35, (u * u) / 12)}%)`} stroke="#94a3b8" />
          <path d="M198,156V151l2,-4 2,4 2,-4 2,4 2,-4V156" fill="none" stroke="#b45309" strokeWidth="1" />
          <Block x={197} y={157} w={12} h={8} color="#94a3b8" lit="rod" rx={1.5} />
        </Stage>
        <Graph x={[Math.max(0, s.t - 1), Math.max(1, s.t)]} y={[-50, 50]} xLabel={`t, ${un("s", lang)}`} yLabel={`U, ${un("V", lang)}`} series={[{ pts: s.pts, color: "#7c3aed" }]} />
      </div>
      <Readouts items={[[L(W.emf, lang), `${fmt(peak, 0, lang)} ${un("V", lang)}`, "#7c3aed"], [L(W.freq, lang), `${fmt(rps, 1, lang)} ${un("Hz", lang)}`]]} />
      <Controls>
        <Slider label={L(W.speed, lang)} value={rps} min={0} max={6} step={0.5} lang={lang} onChange={setRps} />
      </Controls>
    </ArtFrame>
  );
}

const CORE = "M90,30H230V150H90ZM112,52V128H208V52Z";

function Transformer({ spec, lang }: SimProps) {
  const [n1, setN1] = useState(100);
  const [n2, setN2] = useState(400);
  const [u1, setU1] = useState(220);
  const u2 = (u1 * n2) / n1;
  const p = useLoop(2);
  const swing = Math.sin(2 * Math.PI * p);
  /** The visible front of a winding: one strand for every 25 turns. */
  const winding = (x: number, n: number, color: string) => Array.from({ length: n / 25 }, (_, i) => {
    const pitch = 88 / (n / 25), h = Math.min(6, pitch * 0.85);
    return <Block key={i} x={x} y={46 + (i + 0.5) * pitch - h / 2} w={40} h={h} color={color} lit="bar" rx={h / 2} />;
  });
  return (
    <ArtFrame kind="experiment" title={L(W.tr, lang)} body={spec.body || L(W.trHint, lang)}>
      <Stage w={320} h={180} label={L(W.tr, lang)}>
        <Shadow x={160} y={150} r={74} />
        <path d="M90,30l9,-9H239V141l-9,9V30Z" fill="#64748b" />
        <path d="M112,128l9,-9V52h-9ZM112,128l9,-9h87v9Z" fill="#475569" />
        <path d={CORE} fill="#94a3b8" fillRule="evenodd" />
        <path d={CORE} fill="url(#lit-face)" fillRule="evenodd" />
        {[3.5, 7, 10.5, 14, 17.5].map((k) => <path key={k} d={`M${90 + k},${30 + k}H${230 - k}V${150 - k}H${90 + k}Z`} fill="none" stroke="#475569" strokeWidth="0.5" opacity="0.6" />)}
        <path d="M101,41H219V139H101Z" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="7 6" strokeDashoffset={-26 * (1 - Math.cos(2 * Math.PI * p))} opacity={0.25 + 0.75 * Math.abs(swing)} />
        {([[160, 41, 0], [160, 139, 180]] as const).map(([x, y, a]) => <path key={y} d="M-7,-6L7,0L-7,6Z" fill="#7c3aed" transform={`translate(${x} ${y}) rotate(${a}) scale(${swing} ${Math.abs(swing)})`} />)}
        <path d="M82,50H30M82,130H30" stroke="#b45309" strokeWidth="2.5" />
        <path d="M238,50H290M238,130H290" stroke="#2563eb" strokeWidth="2.5" />
        {[[30, 50], [30, 130], [290, 50], [290, 130]].map(([x, y]) => <Ball key={`${x}${y}`} x={x} y={y} r={4} color="#cbd5e1" />)}
        {winding(81, n1, "#d9722b")}
        {winding(199, n2, "#3b82f6")}
        <text x="44" y="94" textAnchor="middle" className="sim-tag" fill="#b45309">~{u1} {un("V", lang)}</text>
        <text x="277" y="94" textAnchor="middle" className="sim-tag" fill="#2563eb">~{fmt(u2, 0, lang)} {un("V", lang)}</text>
        <text x="100" y="170" textAnchor="middle" className="sim-small">N₁ = {n1}</text>
        <text x="220" y="170" textAnchor="middle" className="sim-small">N₂ = {n2}</text>
      </Stage>
      <Note>{L(n2 > n1 ? W.up : n2 < n1 ? W.down : W.same, lang)}</Note>
      <Readouts items={[["U₂", `${fmt(u2, 0, lang)} ${un("V", lang)}`, "#2563eb"], ["k = N₁/N₂", fmt(n1 / n2, 2, lang)]]} />
      <Controls>
        <Slider label={L(W.n1, lang)} value={n1} min={50} max={600} step={50} digits={0} lang={lang} onChange={setN1} />
        <Slider label={L(W.n2, lang)} value={n2} min={50} max={600} step={50} digits={0} lang={lang} onChange={setN2} />
        <Slider label={L(W.u1, lang)} value={u1} min={10} max={380} step={10} unit={un("V", lang)} digits={0} lang={lang} onChange={setU1} />
      </Controls>
    </ArtFrame>
  );
}
