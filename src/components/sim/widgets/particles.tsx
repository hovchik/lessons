"use client";

import { useRef, useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Choice, Controls, fmt, Note, Readouts, Slider, Stage, Toggle, reducedMotion, useFrames } from "../kit";
import { Ball, Block } from "../mech/draw";
import { gauss, stepGas, stepWater, type Mol } from "../molecules";
import { L, t, un } from "../labels";

const W = {
  states: t("Experiment: solid, liquid, gas", "Փորձ․ պինդ, հեղուկ, գազ", "Опыт: твёрдое, жидкое, газ"),
  statesHint: t(
    "Heat and cool the water. The molecules are the same in ice, water and steam; only their motion and the gaps between them change.",
    "Տաքացրո՛ւ և սառեցրո՛ւ ջուրը։ Սառույցի, ջրի և գոլորշու մոլեկուլները նույնն են․ փոխվում են միայն նրանց շարժումը և միջմոլեկուլային հեռավորությունները։",
    "Нагревай и охлаждай воду. Молекулы во льду, воде и паре одни и те же: меняются только их движение и расстояния между ними.",
  ),
  diffusion: t("Experiment: diffusion", "Փորձ․ դիֆուզիա", "Опыт: диффузия"),
  diffusionHint: t(
    "Remove the wall between the two gases. Nobody stirs them, yet they mix by themselves, and faster when it is hot.",
    "Հանի՛ր երկու գազերի միջև եղած պատը։ Ոչ ոք չի խառնում, բայց նրանք ինքնուրույն խառնվում են, իսկ տաք լինելիս՝ ավելի արագ։",
    "Убери перегородку между газами. Их никто не перемешивает, а они смешиваются сами, и быстрее, когда тепло.",
  ),
  gas: t("Experiment: gas in a cylinder", "Փորձ․ գազը գլանում", "Опыт: газ в цилиндре"),
  gasHint: t(
    "Every hit of a molecule on the wall is a tiny push; millions of them make the pressure. Squeeze the gas or heat it and watch the hits and the pressure.",
    "Մոլեկուլի ամեն հարված պատին փոքր հրում է․ միլիոնավոր հարվածները ստեղծում են ճնշումը։ Սեղմի՛ր կամ տաքացրո՛ւ գազը և հետևի՛ր հարվածներին ու ճնշմանը։",
    "Каждый удар молекулы о стенку — крошечный толчок; миллионы ударов создают давление. Сожми или нагрей газ и следи за ударами и давлением.",
  ),
  brown: t("Experiment: Brownian motion", "Փորձ․ բրոունյան շարժում", "Опыт: броуновское движение"),
  brownHint: t(
    "A grain of pollen in water jumps about by itself: invisible molecules hit it from all sides, never equally. Show the molecules to see why.",
    "Ծաղկափոշու հատիկը ջրում ինքնուրույն ցատկոտում է․ անտեսանելի մոլեկուլները հարվածում են նրան բոլոր կողմերից, երբեք հավասարաչափ։ Ցույց տուր մոլեկուլները՝ տեսնելու համար, թե ինչու։",
    "Пыльца в воде сама скачет: невидимые молекулы бьют её со всех сторон, и никогда поровну. Покажи молекулы, чтобы увидеть почему.",
  ),
  temp: t("Temperature", "Ջերմաստիճան", "Температура"),
  solid: t("Solid: molecules only shake in their places.", "Պինդ․ մոլեկուլները միայն տատանվում են իրենց տեղում։", "Твёрдое: молекулы лишь колеблются на местах."),
  liquid: t("Liquid: molecules are close but slide past each other.", "Հեղուկ․ մոլեկուլները մոտ են, բայց սահում են իրար կողքով։", "Жидкость: молекулы близко, но скользят друг мимо друга."),
  vapour: t("Gas: molecules fly freely and fill the whole vessel.", "Գազ․ մոլեկուլները ազատ թռչում են և լցնում ամբողջ անոթը։", "Газ: молекулы свободно летают и заполняют весь сосуд."),
  wall: t("Wall", "Պատ", "Перегородка"),
  mixed: t("Mixed", "Խառնված", "Перемешано"),
  cold: t("cold", "սառը", "холодно"),
  hot: t("hot", "տաք", "горячо"),
  volume: t("Volume", "Ծավալ", "Объём"),
  hits: t("Hits per second", "Հարվածներ վայրկյանում", "Ударов в секунду"),
  pressure: t("Pressure", "Ճնշում", "Давление"),
  speed: t("Mean speed", "Միջին արագություն", "Средняя скорость"),
  molecules: t("Show the molecules", "Ցույց տալ մոլեկուլները", "Показать молекулы"),
};

function rnd(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

const mol = (r: () => number, x: number, y: number, v: number, size: number, c = 0): Mol => ({
  x, y, vx: (gauss(r) * v) / Math.SQRT2, vy: (gauss(r) * v) / Math.SQRT2, r: size, m: 1, c, a: r() * 6.28, w: (r() - 0.5) * 5,
});

/** Runs the particle box; `step` moves the particles by dt and returns the number of wall hits. */
function useBox(init: () => Mol[], step: (ps: Mol[], dt: number) => number) {
  const [ps] = useState(init);
  const [, setTick] = useState(0);
  const hits = useRef({ rate: 0 });
  const slow = reducedMotion() ? 0.3 : 1;
  useFrames(true, (dt) => {
    const h = step(ps, dt * slow);
    // hits per second, averaged over about the last second and a half
    if (dt > 0) hits.current.rate += (h / dt - hits.current.rate) * Math.min(1, dt / 1.5);
    setTick((n) => (n + 1) % 1e6);
  });
  return { ps, rate: hits.current.rate };
}

/** H₂O: a big oxygen atom and two small hydrogens at 104.5° to each other. */
function Water({ p }: { p: Mol }) {
  return (
    <g>
      {[p.a - 0.912, p.a + 0.912].map((a, i) => <Ball key={i} x={p.x + Math.cos(a) * 5.6} y={p.y + Math.sin(a) * 5.6} r={3.4} color="#e2e8f0" />)}
      <Ball x={p.x} y={p.y} r={5.4} color="#ef4444" />
    </g>
  );
}

export default function Particles({ spec, lang }: SimProps) {
  const m = spec.opts.mode ?? "states";
  if (m === "diffusion") return <Diffusion spec={spec} lang={lang} />;
  if (m === "gas") return <Gas spec={spec} lang={lang} />;
  if (m === "brownian") return <Brownian spec={spec} lang={lang} />;
  return <States spec={spec} lang={lang} />;
}

function States({ spec, lang }: SimProps) {
  const [T, setT] = useState(20);
  const phase = T < 0 ? "solid" : T < 100 ? "liquid" : "vapour";
  const r = rnd(7);
  const box = { x0: 60, x1: 260, y0: 20, y1: 190 };
  const cols = 7, rows = 5, gap = 14.5;
  const { ps } = useBox(
    () => Array.from({ length: cols * rows }, (_, i) => {
      const row = Math.floor(i / cols);
      const hx = 160 - ((cols - 0.5) * gap) / 2 + (i % cols) * gap + (row % 2) * (gap / 2);
      const hy = box.y1 - 9 - row * gap * 0.87;
      return { ...mol(r, hx, hy, 20, 6), hx, hy };
    }),
    (pts, dt) => {
      stepWater(pts, dt, phase, phase === "solid" ? 60 + (T + 40) * 6 : phase === "liquid" ? 900 + T * 8 : 6000 + (T - 100) * 60, box);
      return 0;
    },
  );
  return (
    <ArtFrame kind="experiment" title={L(W.states, lang)} body={spec.body || L(W.statesHint, lang)}>
      <Stage w={320} h={200} label={L(W.states, lang)}>
        <rect x={box.x0} y={box.y0} width={box.x1 - box.x0} height={box.y1 - box.y0} fill={phase === "solid" ? "#e0f2fe" : phase === "liquid" ? "#f0f9ff" : "#f8fafc"} stroke="#94a3b8" strokeWidth="3" rx="6" />
        {ps.map((p, i) => <Water key={i} p={p} />)}
        <g transform="translate(290 30)">
          <rect x="-5" y="0" width="10" height="140" rx="5" fill="#fff" stroke="#475569" />
          <rect x="-3" y={140 - ((T + 40) / 180) * 140} width="6" height={((T + 40) / 180) * 140} rx="3" fill="#e11d48" />
          <circle cy="146" r="8" fill="#e11d48" />
        </g>
        <text x="20" y="196" className="sim-tag" fill="#e11d48">{fmt(T, 0, lang)} °C</text>
      </Stage>
      <Note>{L(W[phase], lang)}</Note>
      <Controls>
        <Slider label={L(W.temp, lang)} value={T} min={-40} max={140} step={5} unit="°C" digits={0} lang={lang} onChange={setT} />
      </Controls>
    </ArtFrame>
  );
}

function Diffusion({ spec, lang }: SimProps) {
  const [wall, setWall] = useState(true);
  const [hot, setHot] = useState(false);
  const r = rnd(11);
  const box = { x0: 20, x1: 300, y0: 20, y1: 170 };
  const speed = hot ? 130 : 55;
  const { ps } = useBox(
    () => Array.from({ length: 60 }, (_, i) => mol(r, (i < 30 ? 30 : 172) + r() * 118, 28 + r() * 134, speed, 5, i < 30 ? 0 : 1)),
    (pts, dt) => stepGas(pts, dt, speed, (p) => (!wall ? box : p.x < 160 ? { ...box, x1: 158 } : { ...box, x0: 162 })),
  );
  const leftMix = ps.filter((p) => p.c === 1 && p.x < 160).length + ps.filter((p) => p.c === 0 && p.x > 160).length;
  const mixed = Math.min(100, Math.round((leftMix / 30) * 100));
  return (
    <ArtFrame kind="experiment" title={L(W.diffusion, lang)} body={spec.body || L(W.diffusionHint, lang)}>
      <Stage w={320} h={190} label={L(W.diffusion, lang)}>
        <rect x={box.x0} y={box.y0} width={box.x1 - box.x0} height={box.y1 - box.y0} fill="#f8fafc" stroke="#475569" strokeWidth="3" rx="4" />
        {wall ? <rect x="158" y={box.y0} width="4" height={box.y1 - box.y0} fill="#475569" /> : null}
        {ps.map((p, i) => <Ball key={i} x={p.x} y={p.y} r={5} color={p.c ? "#f59e0b" : "#7c3aed"} />)}
        <text x="20" y="186" className="sim-tag" fill="#1e1b4b">{L(W.mixed, lang)}: {mixed}%</text>
      </Stage>
      <div className="art-chips">
        <Toggle on={wall} label={L(W.wall, lang)} onChange={setWall} />
        <Choice value={hot ? "hot" : "cold"} options={[["cold", `❄ ${L(W.cold, lang)}`], ["hot", `🔥 ${L(W.hot, lang)}`]]} onChange={(v) => setHot(v === "hot")} />
      </div>
    </ArtFrame>
  );
}

function Gas({ spec, lang }: SimProps) {
  const [vol, setVol] = useState(100); // % of the cylinder
  const [T, setT] = useState(300); // K
  const r = rnd(5);
  const y0 = 20, y1 = 180;
  const x0 = 40;
  const x1 = x0 + 2.4 * vol;
  const speed = 110 * Math.sqrt(T / 300);
  const { ps, rate } = useBox(
    () => Array.from({ length: 40 }, () => mol(r, 50 + r() * 220, 30 + r() * 140, speed, 4)),
    (pts, dt) => stepGas(pts, dt, speed, () => ({ x0, x1, y0, y1 })),
  );
  const p = (100 / vol) * (T / 300) * 100; // kPa, ideal
  return (
    <ArtFrame kind="experiment" title={L(W.gas, lang)} body={spec.body || L(W.gasHint, lang)}>
      <Stage w={320} h={200} label={L(W.gas, lang)}>
        <path d={`M ${x0 + 240} ${y0 - 4} L ${x0 - 4} ${y0 - 4} L ${x0 - 4} ${y1 + 4} L ${x0 + 240} ${y1 + 4}`} fill="none" stroke="#475569" strokeWidth="4" />
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`hsl(${220 - (T - 200) / 2.5} 80% 96%)`} />
        <Block x={x1 + 10} y={(y0 + y1) / 2 - 5} w={300 - x1} h={10} color="#cbd5e1" lit="bar" />
        <Block x={x1} y={y0 - 2} w={12} h={y1 - y0 + 4} color="#94a3b8" rx={2} lit="bar" />
        {ps.map((q, i) => <Ball key={i} x={q.x} y={q.y} r={4} color={`hsl(${Math.max(0, 240 - Math.hypot(q.vx, q.vy))} 80% 55%)`} />)}
        <text x="44" y="196" className="sim-tag" fill="#e11d48">T = {T} {un("K", lang)}</text>
      </Stage>
      <Readouts items={[[L(W.hits, lang), fmt(rate, 0, lang), "#4f46e5"], [L(W.pressure, lang), `${fmt(p, 0, lang)} ${un("kPa", lang)}`, "#e11d48"], [L(W.speed, lang), `${fmt(480 * Math.sqrt(T / 300), 0, lang)} ${un("ms", lang)}`]]} />
      <Controls>
        <Slider label={L(W.volume, lang)} value={vol} min={30} max={100} step={5} unit="%" digits={0} lang={lang} onChange={setVol} />
        <Slider label={L(W.temp, lang)} value={T} min={150} max={600} step={25} unit={un("K", lang)} digits={0} lang={lang} onChange={setT} />
      </Controls>
    </ArtFrame>
  );
}

function Brownian({ spec, lang }: SimProps) {
  const [show, setShow] = useState(false);
  const r = rnd(3);
  const trail = useRef<Array<[number, number]>>([[160, 100]]);
  const { ps } = useBox(
    // the grain is 60 times heavier than a molecule, so each hit moves it only a little
    () => [{ ...mol(r, 160, 100, 0, 11), m: 60 }, ...Array.from({ length: 90 }, () => mol(r, 15 + r() * 290, 15 + r() * 170, 170, 2.4))],
    (pts, dt) => {
      const h = stepGas(pts, dt, 95, () => ({ x0: 6, x1: 314, y0: 6, y1: 194 }));
      const last = trail.current[trail.current.length - 1];
      if (Math.hypot(last[0] - pts[0].x, last[1] - pts[0].y) > 1.5) {
        trail.current.push([pts[0].x, pts[0].y]);
        if (trail.current.length > 500) trail.current.shift();
      }
      return h;
    },
  );
  return (
    <ArtFrame kind="experiment" title={L(W.brown, lang)} body={spec.body || L(W.brownHint, lang)}>
      <Stage w={320} h={200} label={L(W.brown, lang)} bg="#ecfeff">
        <polyline points={trail.current.map((p) => p.join(",")).join(" ")} fill="none" stroke="#f59e0b" strokeWidth="1.5" opacity="0.7" />
        {show ? ps.slice(1).map((p, i) => <Ball key={i} x={p.x} y={p.y} r={2.4} color="#0284c7" />) : null}
        <Ball x={ps[0].x} y={ps[0].y} r={11} color="#eab308" />
      </Stage>
      <div className="art-chips"><Toggle on={show} label={L(W.molecules, lang)} onChange={setShow} /></div>
    </ArtFrame>
  );
}
