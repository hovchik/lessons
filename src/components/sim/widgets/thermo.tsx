"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Choice, Controls, fmt, Graph, Note, PlayBar, Readouts, Slider, Stage, reducedMotion, useClock, useFrames, useLoop, useStepper } from "../kit";
import { L, t, un } from "../labels";
import { gauss, stepGas, type Mol } from "../molecules";
import { Ball, Block, Glow, Shadow } from "../mech/draw";

const W = {
  heating: t("Experiment: heating ice into steam", "Փորձ․ սառույցից մինչև գոլորշի", "Опыт: от льда до пара"),
  heatingHint: t(
    "Switch on the burner and watch the thermometer. While ice melts and while water boils the temperature stands still: all the heat goes into changing the state.",
    "Միացրո՛ւ այրիչը և հետևի՛ր ջերմաչափին։ Սառույցը հալվելիս և ջուրը եռալիս ջերմաստիճանը չի փոխվում․ ամբողջ ջերմությունը ծախսվում է վիճակի փոփոխության վրա։",
    "Включи горелку и смотри на термометр. Пока лёд тает и пока вода кипит, температура стоит на месте: вся теплота идёт на смену состояния.",
  ),
  mix: t("Experiment: mixing hot and cold water", "Փորձ․ տաք և սառը ջրի խառնում", "Опыт: смешиваем горячую и холодную воду"),
  mixHint: t(
    "The hot water gives away exactly as much heat as the cold water takes: c·m₁·(t₁ − t) = c·m₂·(t − t₂).",
    "Տաք ջուրը տալիս է ճիշտ այնքան ջերմություն, որքան ստանում է սառը ջուրը․ c·m₁·(t₁ − t) = c·m₂·(t − t₂)։",
    "Горячая вода отдаёт ровно столько теплоты, сколько получает холодная: c·m₁·(t₁ − t) = c·m₂·(t − t₂).",
  ),
  pv: t("Experiment: gas processes", "Փորձ․ գազային պրոցեսներ", "Опыт: газовые процессы"),
  pvHint: t(
    "Choose a process and move the slider. The cylinder and the p–V diagram change together. The shaded area under the line is the work of the gas.",
    "Ընտրի՛ր պրոցեսը և շարժի՛ր սահիչը։ Գլանը և p–V դիագրամը փոխվում են միասին։ Գծի տակի ներկված մակերեսը գազի աշխատանքն է։",
    "Выбери процесс и двигай ползунок. Цилиндр и диаграмма p–V меняются вместе. Закрашенная площадь под линией — работа газа.",
  ),
  cycle: t("Experiment: a heat engine cycle", "Փորձ․ ջերմային շարժիչի ցիկլ", "Опыт: цикл теплового двигателя"),
  cycleHint: t(
    "The gas takes heat from the hot body, does work, and gives the rest to the cold body. Raise the heater temperature and watch the best possible efficiency (Carnot).",
    "Գազը ջերմություն է ստանում տաքացուցիչից, աշխատանք կատարում և մնացածը տալիս սառնարանին։ Բարձրացրո՛ւ տաքացուցիչի ջերմաստիճանը և հետևի՛ր հնարավոր առավելագույն ՕԳԳ-ին (Կառնո)։",
    "Газ берёт теплоту у нагревателя, совершает работу и отдаёт остаток холодильнику. Подними температуру нагревателя и следи за наибольшим возможным КПД (Карно).",
  ),
  transfer: t("Three ways heat travels", "Ջերմության փոխանցման երեք եղանակ", "Три способа передачи тепла"),
  transferHint: t(
    "Switch between conduction, convection and radiation and compare what carries the heat each time.",
    "Անցի՛ր ջերմահաղորդականությունից կոնվեկցիային և ճառագայթմանը և համեմատի՛ր, թե ամեն անգամ ինչն է տեղափոխում ջերմությունը։",
    "Переключай теплопроводность, конвекцию и излучение и сравни, что каждый раз переносит тепло.",
  ),
  power: t("Burner power", "Այրիչի հզորություն", "Мощность горелки"),
  ice: t("ice warms up", "սառույցը տաքանում է", "лёд нагревается"),
  melting: t("melting at 0 °C", "հալվում է 0 °C-ում", "плавится при 0 °C"),
  water: t("water warms up", "ջուրը տաքանում է", "вода нагревается"),
  boiling: t("boiling at 100 °C", "եռում է 100 °C-ում", "кипит при 100 °C"),
  steam: t("steam", "գոլորշի", "пар"),
  heat: t("Heat given", "Տրված ջերմություն", "Подведено теплоты"),
  m1: t("Hot water", "Տաք ջուր", "Горячая вода"),
  m2: t("Cold water", "Սառը ջուր", "Холодная вода"),
  final: t("Final temperature", "Վերջնական ջերմաստիճան", "Конечная температура"),
  given: t("given away", "տրված", "отдано"),
  taken: t("taken in", "ստացված", "получено"),
  isothermal: t("isothermal (T const)", "իզոթերմ (T = const)", "изотермический (T = const)"),
  isobaric: t("isobaric (p const)", "իզոբար (p = const)", "изобарный (p = const)"),
  isochoric: t("isochoric (V const)", "իզոխոր (V = const)", "изохорный (V = const)"),
  adiabatic: t("adiabatic (Q = 0)", "ադիաբատ (Q = 0)", "адиабатный (Q = 0)"),
  state: t("Change", "Փոփոխություն", "Изменение"),
  work: t("Work of the gas A", "Գազի աշխատանք A", "Работа газа A"),
  th: t("Heater T₁", "Տաքացուցիչ T₁", "Нагреватель T₁"),
  tc: t("Cooler T₂", "Սառնարան T₂", "Холодильник T₂"),
  carnot: t("Carnot efficiency", "Կառնոյի ՕԳԳ", "КПД Карно"),
  conduction: t("Conduction", "Ջերմահաղորդականություն", "Теплопроводность"),
  convection: t("Convection", "Կոնվեկցիա", "Конвекция"),
  radiation: t("Radiation", "Ճառագայթում", "Излучение"),
  condNote: t("Particles pass the shaking on to their neighbours. Metal does it fast, wood and air slowly: the nails stuck on with wax fall one by one.", "Մասնիկները տատանումը փոխանցում են հարևաններին։ Մետաղը դա անում է արագ, փայտն ու օդը՝ դանդաղ․ մոմով ամրացված մեխերն ընկնում են մեկը մյուսի հետևից։", "Частицы передают колебания соседям. Металл делает это быстро, дерево и воздух — медленно: гвоздики, приклеенные воском, падают по очереди."),
  convNote: t("Warm water is lighter and rises, cold water sinks: the liquid itself carries the heat round in a loop.", "Տաք ջուրն ավելի թեթև է և բարձրանում է, սառը ջուրն իջնում է․ հեղուկն ինքն է շրջանաձև տեղափոխում ջերմությունը։", "Тёплая вода легче и поднимается, холодная опускается: сама жидкость переносит тепло по кругу."),
  radNote: t("Rays carry energy even through empty space. A dark surface absorbs them and warms faster than a shiny white one.", "Ճառագայթները էներգիա են տեղափոխում նույնիսկ դատարկ տարածությամբ։ Մուգ մակերևույթը կլանում է դրանք և ավելի արագ է տաքանում, քան փայլուն սպիտակը։", "Лучи переносят энергию даже через пустоту. Тёмная поверхность поглощает их и нагревается быстрее, чем блестящая белая."),
  copper: t("copper", "պղինձ", "медь"),
  steel: t("steel", "պողպատ", "сталь"),
  glass: t("glass", "ապակի", "стекло"),
  wood: t("wood", "փայտ", "дерево"),
};
const U = { kJ: t("kJ", "կՋ", "кДж"), kg: t("kg", "կգ", "кг"), kW: t("kW", "կՎտ", "кВт") };

export default function Thermo({ spec, lang }: SimProps) {
  const m = spec.opts.mode ?? "heating";
  if (m === "mix") return <Mix spec={spec} lang={lang} />;
  if (m === "pv") return <PV spec={spec} lang={lang} />;
  if (m === "cycle") return <Cycle spec={spec} lang={lang} />;
  if (m === "transfer") return <Transfer spec={spec} lang={lang} />;
  return <Heating spec={spec} lang={lang} />;
}

/** Burner flames `w` wide standing at (x, y): `k` is their size, `p` a loop from 0 to 1 that makes them flicker. */
function Flames({ x, y, w, k, p }: { x: number; y: number; w: number; k: number; p: number }) {
  const n = Math.max(2, Math.round(w / 14));
  return (
    <g>
      <ellipse cx={x} cy={y - 8 * k} rx={w * 0.75} ry={20 * k} fill="url(#mat-glow-warm)" opacity="0.6" />
      {Array.from({ length: n }, (_, i) => {
        const fx = x - w / 2 + ((i + 0.5) * w) / n, a = 2 * Math.PI * (2 * p + i * 0.37);
        const h = (17 + 3 * Math.sin(a)) * k, lean = 2 * Math.cos(a);
        const f = (s: number) => `M${fx - 5.5 * s},${y}C${fx - 7 * s},${y - h * 0.45 * s} ${fx - 1 + lean * s},${y - h * 0.6 * s} ${fx + lean * s},${y - h * s}C${fx + 2 + lean * s},${y - h * 0.6 * s} ${fx + 7 * s},${y - h * 0.45 * s} ${fx + 5.5 * s},${y}Z`;
        return <g key={i}><path d={f(1)} fill="#3b82f6" opacity="0.75" /><path d={f(0.78)} fill="#fb923c" opacity="0.9" /><path d={f(0.45)} fill="#fef3c7" /></g>;
      })}
    </g>
  );
}

/** A glass thermometer: bulb at (x, y + h), column filled to `part` of its height. */
function Thermometer({ x, y, h, part }: { x: number; y: number; h: number; part: number }) {
  const len = 3 + Math.max(0, Math.min(1, part)) * (h - 9);
  return (
    <g>
      <rect x={x - 3.5} y={y} width="7" height={h} rx="3.5" fill="#f8fafc" stroke="#94a3b8" />
      <rect x={x - 1.3} y={y + h - len} width="2.6" height={len} fill="#e11d48" />
      <path d={Array.from({ length: 5 }, (_, i) => `M${x + 1},${y + 6 + (i * (h - 9)) / 4.6}h2.5`).join("")} stroke="#64748b" strokeWidth="0.7" />
      <Ball x={x} y={y + h} r={4.5} color="#e11d48" />
    </g>
  );
}

/** Water from cold blue to hot red. */
const waterColor = (temp: number) => {
  const k = Math.max(0, Math.min(1, temp / 100));
  return `rgb(${[[59, 235], [140, 90], [240, 80]].map(([a, b]) => Math.round(a + (b - a) * k)).join(" ")})`;
};

/** Gas molecules bouncing in a cylinder whose right wall is at `x1`; `speed` in pixels per second grows as √T. */
function useGas(n: number, box: { x0: number; x1: number; y0: number; y1: number }, speed: number) {
  const [ps, setPs] = useState<Mol[]>(() => Array.from({ length: n }, (_, i) => ({ x: box.x0 + ((i * 0.618) % 1) * (box.x1 - box.x0), y: box.y0 + ((i + 0.5) / n) * (box.y1 - box.y0), vx: speed * gauss() * 0.7, vy: speed * gauss() * 0.7, r: 3.2, m: 1, c: 0, a: 0, w: 0 })));
  useFrames(!reducedMotion(), (dt) => setPs((o) => { const next = o.map((p) => ({ ...p })); stepGas(next, dt, speed, () => box); return next; }));
  return ps.map((p, i) => <Ball key={i} x={Math.min(p.x, box.x1 - p.r)} y={p.y} r={p.r} color="#2563eb" />);
}

// 1 kg of ice from −20 °C: c_ice 2.1, λ 330, c_water 4.2, L 2300 kJ
const STAGES = [
  { q: 42, from: -20, to: 0 },
  { q: 330, from: 0, to: 0 },
  { q: 420, from: 0, to: 100 },
  { q: 2300, from: 100, to: 100 },
  { q: 40, from: 100, to: 120 },
];
const QTOT = STAGES.reduce((s, x) => s + x.q, 0);
function tempAt(q: number) {
  let rest = q;
  for (let i = 0; i < STAGES.length; i++) {
    const s = STAGES[i];
    if (rest <= s.q) return { T: s.from + ((s.to - s.from) * rest) / s.q, stage: i, part: rest / s.q };
    rest -= s.q;
  }
  return { T: 120, stage: 4, part: 1 };
}

function Heating({ spec, lang }: SimProps) {
  const [P, setP] = useState(2); // kW
  const clock = useClock();
  // Heat supplied so far at earlier power settings, so changing the burner never takes heat back.
  const [base, setBase] = useState({ q: 0, t: 0 });
  if (clock.t < base.t) setBase({ q: 0, t: 0 }); // the clock was reset
  const q = Math.min(QTOT, base.q + Math.max(0, clock.t - base.t) * P * 40); // kJ, fast-forwarded
  const { T, stage, part } = tempAt(q);
  const names = [W.ice, W.melting, W.water, W.boiling, W.steam];
  const pts: Array<[number, number]> = [];
  for (let k = 0; k <= 120; k++) {
    const qq = (k / 120) * q;
    pts.push([qq, tempAt(qq).T]);
  }
  const iceLeft = stage === 0 ? 1 : stage === 1 ? 1 - part : 0;
  const water = stage === 0 ? 0 : stage === 1 ? part : stage === 2 ? 1 : stage === 3 ? 1 - part : 0;
  const bub = useLoop(1.6);
  // Between the cubes the first meltwater rises quickly; then they float, and floating ice does not change the level.
  const side = 25 * Math.cbrt(iceLeft);
  const level = stage === 1 ? Math.min(70, 210 * part) : 70 * water;
  const lift = iceLeft ? Math.max(0, level - 1.84 * side) : 0;
  const n = stage === 3 ? 12 : stage === 2 && T > 60 ? 6 : 0;
  return (
    <ArtFrame kind="experiment" title={L(W.heating, lang)} body={spec.body || L(W.heatingHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={200} h={200} label={L(W.heating, lang)}>
          <Shadow x={100} y={194} r={62} />
          <Block x={62} y={185} w={76} h={8} color="#475569" lit="bar" rx={3} />
          {clock.playing && q < QTOT ? <Flames x={100} y={185} w={62} k={0.65 + P * 0.09} p={bub} /> : null}
          <path d="M34,164H166M44,164V194M156,164V194" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          {level > 0 ? (
            <g>
              <path d={`M42,${158 - level}V152Q42,160 50,160H150Q158,160 158,152V${158 - level}Z`} fill={waterColor(T * 0.6)} opacity="0.55" />
              <ellipse cx="100" cy={158 - level} rx="58" ry="3.5" fill="#e0f2fe" stroke="#7dd3fc" />
            </g>
          ) : null}
          {iceLeft > 0.004 ? Array.from({ length: 6 }, (_, i) => {
            const x = 72 + (i % 3) * 28 - side / 2 + (lift ? Math.sin(2 * Math.PI * (bub + i / 6)) * 1.2 : 0), y = 158 - lift - side * (Math.floor(i / 3) + 1) - Math.floor(i / 3);
            return (
              <g key={i} transform={`rotate(${((i * 5) % 7) - 3} ${x + side / 2} ${y + side / 2})`}>
                <rect x={x} y={y} width={side} height={side} rx={2 + (1 - iceLeft) * side * 0.3} fill="#d6eefc" fillOpacity="0.85" stroke="#93c5fd" />
                <path d={`M${x + side * 0.15},${y + side * 0.6}V${y + side * 0.18}H${x + side * 0.55}M${x + side * 0.5},${y + side * 0.8}l${side * 0.3},${-side * 0.35}`} stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              </g>
            );
          }) : null}
          {Array.from({ length: n }, (_, i) => {
            const s = (bub + i * 0.618) % 1, top = level - 4;
            return <circle key={i} cx={52 + ((i * 37) % 96) + Math.sin(s * 9 + i) * 2} cy={155 - s * s * top} r={(stage === 3 ? 2 + 3 * s : 1 + s) * (top > 8 ? 1 : 0)} fill="#fff" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="0.7" />;
          })}
          {stage >= 3 ? Array.from({ length: 9 }, (_, i) => {
            const s = (bub + i / 9) % 1;
            return <circle key={i} cx={66 + ((i * 31) % 62) + Math.sin(s * 5 + i) * 5} cy={(stage === 3 ? 148 - level : 140) - s * (stage === 3 ? 148 - level : 130)} r={5 + s * 9} fill="#cbd5e1" opacity={0.5 * Math.sin(Math.PI * s)} />;
          }) : null}
          <Thermometer x={146} y={34} h={112} part={(T + 20) / 140} />
          <path d="M36,40Q40,40 40,46V150Q40,162 50,162H150Q160,162 160,150V46Q160,40 164,40" fill="none" stroke="#64748b" strokeWidth="2.5" />
          <rect x="42" y="42" width="116" height="118" fill="url(#mat-glass)" />
          <rect x="47" y="50" width="4" height="96" rx="2" fill="#fff" opacity="0.6" />
          <text x="100" y="24" textAnchor="middle" className="sim-tag" fill="#e11d48" style={{ fontSize: 14 }}>{fmt(T, 0, lang)} °C</text>
        </Stage>
        <div>
          <Graph x={[0, QTOT]} y={[-20, 120]} xLabel={`Q, ${L(U.kJ, lang)}`} yLabel="t, °C" series={[{ pts, color: "#e11d48" }]} />
          <Note>{L(names[stage], lang)}</Note>
          <Readouts items={[[L(W.heat, lang), `${fmt(q, 0, lang)} ${L(U.kJ, lang)}`]]} />
        </div>
      </div>
      <Controls>
        <Slider label={L(W.power, lang)} value={P} min={1} max={5} unit={L(U.kW, lang)} digits={0} lang={lang} onChange={(v) => { setBase({ q, t: clock.t }); setP(v); }} />
      </Controls>
      <PlayBar clock={clock} lang={lang} noSlow />
    </ArtFrame>
  );
}

function Mix({ spec, lang }: SimProps) {
  const [m1, setM1] = useState(1);
  const [t1, setT1] = useState(80);
  const [m2, setM2] = useState(2);
  const [t2, setT2] = useState(20);
  const tf = (m1 * t1 + m2 * t2) / (m1 + m2);
  const q = 4.2 * m1 * (t1 - tf);
  const p = useLoop(3);
  /** A glass beaker, `w` wide inside; 1 kg of water takes the same area in each. */
  const glass = (x: number, w: number, m: number, temp: number, text: string, label?: string) => {
    const top = 150 - (m * 1584) / w;
    return (
      <g key={x}>
        <Shadow x={x + w / 2} y={153} r={w * 0.55} />
        <path d={`M${x},${top}V144Q${x},150 ${x + 6},150H${x + w - 6}Q${x + w},150 ${x + w},144V${top}Z`} fill={waterColor(temp)} opacity="0.75" />
        <ellipse cx={x + w / 2} cy={top} rx={w / 2} ry="3.5" fill="#fff" fillOpacity="0.55" stroke={waterColor(temp)} />
        {temp >= 50 ? [0, 0.33, 0.66].map((k) => {
          const s = (p + k) % 1;
          return <circle key={k} cx={x + w * (0.25 + k * 0.7) + Math.sin(s * 6) * 3} cy={top - 6 - s * 22} r={2.5 + s * 5} fill="#94a3b8" opacity={((temp - 40) / 60) * 0.6 * Math.sin(Math.PI * s)} />;
        }) : null}
        <Thermometer x={x + w * 0.78} y={56} h={82} part={temp / 100} />
        <rect x={x} y="44" width={w} height="106" fill="url(#mat-glass)" />
        <path d={`M${x - 4},42Q${x - 1},43 ${x - 1},48V144Q${x - 1},151 ${x + 6},151H${x + w - 6}Q${x + w + 1},151 ${x + w + 1},144V48Q${x + w + 1},43 ${x + w + 4},42`} fill="none" stroke="#64748b" strokeWidth="2" />
        {label ? <text x={x + w / 2} y="170" textAnchor="middle" className="sim-tag" fill="#1e1b4b">{label}</text> : null}
        <text x={x + w / 2} y="32" textAnchor="middle" className="sim-tag" fill="#e11d48" style={{ fontSize: 12 }}>{text}</text>
      </g>
    );
  };
  return (
    <ArtFrame kind="experiment" title={L(W.mix, lang)} body={spec.body || L(W.mixHint, lang)}>
      <Stage w={320} h={180} label={L(W.mix, lang)}>
        {glass(18, 48, m1, t1, `${fmt(t1, 0, lang)} °C`, `${fmt(m1, 1, lang)} ${L(U.kg, lang)}`)}
        <text x="91" y="104" textAnchor="middle" className="sim-tag" fill="#1e1b4b" style={{ fontSize: 16 }}>+</text>
        {glass(116, 48, m2, t2, `${fmt(t2, 0, lang)} °C`, `${fmt(m2, 1, lang)} ${L(U.kg, lang)}`)}
        <text x="194" y="104" textAnchor="middle" className="sim-tag" fill="#1e1b4b" style={{ fontSize: 16 }}>=</text>
        {glass(220, 88, m1 + m2, tf, `${fmt(tf, 1, lang)} °C`, `${fmt(m1 + m2, 1, lang)} ${L(U.kg, lang)}`)}
      </Stage>
      <Readouts items={[[L(W.final, lang), `${fmt(tf, 1, lang)} °C`, "#e11d48"], [`Q ${L(W.given, lang)}`, `${fmt(q, 0, lang)} ${L(U.kJ, lang)}`, "#dc2626"], [`Q ${L(W.taken, lang)}`, `${fmt(4.2 * m2 * (tf - t2), 0, lang)} ${L(U.kJ, lang)}`, "#2563eb"]]} />
      <div className="sim-layout is-even">
        <Controls>
          <p className="art-ctrl-label" style={{ color: "#dc2626" }}>{L(W.m1, lang)}</p>
          <Slider label="m₁" value={m1} min={0.5} max={3} step={0.5} unit={L(U.kg, lang)} lang={lang} onChange={setM1} />
          <Slider label="t₁" value={t1} min={40} max={100} step={5} unit="°C" digits={0} lang={lang} onChange={setT1} />
        </Controls>
        <Controls>
          <p className="art-ctrl-label" style={{ color: "#2563eb" }}>{L(W.m2, lang)}</p>
          <Slider label="m₂" value={m2} min={0.5} max={3} step={0.5} unit={L(U.kg, lang)} lang={lang} onChange={setM2} />
          <Slider label="t₂" value={t2} min={0} max={40} step={5} unit="°C" digits={0} lang={lang} onChange={setT2} />
        </Controls>
      </div>
    </ArtFrame>
  );
}

type Proc = "isothermal" | "isobaric" | "isochoric" | "adiabatic";
function PV({ spec, lang }: SimProps) {
  const [proc, setProc] = useState<Proc>((spec.opts.process as Proc) ?? "isothermal");
  const [s, setS] = useState(50); // 0..100
  const p0 = 2, V0 = 2, T0 = 300; // p in 100 kPa, V in litres
  const k = s / 100;
  const state = (kk: number) => {
    let V = V0 + kk * 4, p = p0;
    if (proc === "isothermal") p = (p0 * V0) / V;
    else if (proc === "isochoric") { V = V0 + 1; p = 1 + kk * 3; }
    else if (proc === "adiabatic") p = p0 * (V0 / V) ** 1.4;
    return { V, p, T: (T0 * p * V) / (p0 * V0) };
  };
  const cur = state(k);
  const curve = Array.from({ length: 41 }, (_, i) => { const st = state(i / 40); return [st.V, st.p] as [number, number]; });
  const upto = curve.filter((_, i) => i / 40 <= k + 1e-9);
  let A = 0;
  for (let i = 1; i < upto.length; i++) A += ((upto[i][1] + upto[i - 1][1]) / 2) * (upto[i][0] - upto[i - 1][0]);
  const pistonX = 40 + cur.V * 32;
  const hot = Math.min(1, Math.max(0, (cur.T - 150) / 600));
  const gas = useGas(26, { x0: 38, x1: pistonX, y0: 32, y1: 128 }, 75 * Math.sqrt(cur.T / 300));
  return (
    <ArtFrame kind="experiment" title={L(W.pv, lang)} body={spec.body || L(W.pvHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={300} h={160} label={L(W.pv, lang)}>
          <rect x="38" y="32" width={pistonX - 38} height="96" fill={`hsl(${220 - hot * 220} 85% ${92 - hot * 14}%)`} />
          {gas}
          <Block x={pistonX + 12} y={74} w={290 - pistonX} h={12} color="#cbd5e1" lit="bar" />
          <Block x={pistonX} y={32} w={14} h={96} color="#94a3b8" lit="bar" rx={1} />
          <path d={`M${pistonX + 4},32v96M${pistonX + 10},32v96`} stroke="#1e293b" strokeWidth="1.8" />
          <rect x="38" y="32" width="226" height="96" fill="url(#mat-glass)" opacity="0.5" />
          <Block x={28} y={24} w={236} h={8} color="#64748b" lit="bar" rx={2} />
          <Block x={28} y={128} w={236} h={8} color="#64748b" lit="bar" rx={2} />
          <Block x={28} y={24} w={10} h={112} color="#64748b" lit="rod" rx={2} />
          <text x="150" y="152" textAnchor="middle" className="sim-tag" fill="#1e1b4b">p = {fmt(cur.p * 100, 0, lang)} {un("kPa", lang)} · V = {fmt(cur.V, 1, lang)} {un("L", lang)} · T = {fmt(cur.T, 0, lang)} {un("K", lang)}</text>
        </Stage>
        <Graph x={[0, 7]} y={[0, 4.5]} xLabel="V, L" yLabel="p, 100 kPa" series={[{ pts: curve, color: "#94a3b8", dash: "4 3" }, { pts: upto, color: "#e11d48" }, ...(proc !== "isochoric" ? [{ pts: [[upto[0][0], 0], ...upto, [upto[upto.length - 1][0], 0]] as Array<[number, number]>, color: "#fda4af" }] : [])]} dots={[[cur.V, cur.p, "#e11d48"]]} />
      </div>
      <Readouts items={[[L(W.work, lang), `${fmt(A * 100, 0, lang)} ${un("J", lang)}`, "#e11d48"]]} />
      <Controls>
        <Choice value={proc} options={(["isothermal", "isobaric", "isochoric", "adiabatic"] as Proc[]).map((p) => [p, L(W[p], lang)])} onChange={(p) => { setProc(p); setS(0); }} />
        <Slider label={L(W.state, lang)} value={s} min={0} max={100} step={5} unit="%" digits={0} lang={lang} onChange={setS} />
      </Controls>
    </ArtFrame>
  );
}

function Cycle({ spec, lang }: SimProps) {
  const [th, setTh] = useState(600);
  const [tc, setTc] = useState(300);
  const eta = 1 - tc / th;
  const p = useLoop(4);
  // The crank turns the piston: from its angle come the volume and, on a rounded clockwise loop (an engine gives work), the pressure.
  const R = 28, rod = 114, cx = 190, cy = 95;
  const pistonAt = (th2: number) => cx + R * Math.cos(th2) - Math.sqrt(rod ** 2 - (R * Math.sin(th2)) ** 2) - 10;
  const point = (th2: number): [number, number] => [3.5 + (2.2 * (pistonAt(th2) - 66)) / R, 2.2 - (1 + eta) * Math.sin(th2)];
  const loop = Array.from({ length: 81 }, (_, i) => point((i / 80) * 2 * Math.PI));
  const turn = 2 * Math.PI * p;
  const cur = point(turn), px = pistonAt(turn);
  const pin = { x: cx + R * Math.cos(turn), y: cy + R * Math.sin(turn) };
  // While the gas expands it takes heat from the hot body, while it is squeezed it gives heat to the cold one.
  const grow = -Math.sin(turn);
  const heat = Math.max(0, Math.min(1, (cur[1] - 2.2 + 1 + eta) / (2 + 2 * eta)));
  const gas = useGas(14, { x0: 22, x1: px, y0: 73, y1: 117 }, 60 + 50 * heat);
  const q1 = 1000, a = q1 * eta;
  return (
    <ArtFrame kind="experiment" title={L(W.cycle, lang)} body={spec.body || L(W.cycleHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={300} h={190} label={L(W.cycle, lang)}>
          <Glow x={62} y={34} r={58} opacity={Math.min(0.9, (th - 300) / 900 + 0.2)} />
          <Block x={14} y={12} w={96} h={34} color={`hsl(${8 + (th - 350) / 40} 85% ${46 + (th - 350) / 60}%)`} rx={6} />
          <text x="62" y="34" textAnchor="middle" className="sim-tag is-plain" fill="#fff" style={{ fontSize: 13 }}>{th} {un("K", lang)}</text>
          <Block x={14} y={144} w={96} h={34} color="#3b82f6" rx={6} />
          <text x="62" y="166" textAnchor="middle" className="sim-tag is-plain" fill="#fff" style={{ fontSize: 13 }}>{tc} {un("K", lang)}</text>
          <rect x="22" y="73" width={px - 22} height="44" fill={`hsl(${220 - heat * 215} 85% 86%)`} />
          {gas}
          <Block x={px} y={73} w={14} h={44} color="#cbd5e1" lit="bar" rx={1} />
          <path d={`M${px + 4},73v44`} stroke="#1e293b" strokeWidth="1.6" />
          <Block x={14} y={66} w={104} h={7} color="#64748b" lit="bar" rx={2} />
          <Block x={14} y={117} w={104} h={7} color="#64748b" lit="bar" rx={2} />
          <Block x={14} y={66} w={8} h={58} color="#64748b" lit="rod" rx={2} />
          <circle cx={cx} cy={cy} r="40" fill="none" stroke="#475569" strokeWidth="9" />
          <circle cx={cx} cy={cy} r="42" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
          {[0, 1, 2].map((k) => <line key={k} x1={cx - 37 * Math.cos(turn + (k * Math.PI) / 3)} y1={cy - 37 * Math.sin(turn + (k * Math.PI) / 3)} x2={cx + 37 * Math.cos(turn + (k * Math.PI) / 3)} y2={cy + 37 * Math.sin(turn + (k * Math.PI) / 3)} stroke="#64748b" strokeWidth="4" />)}
          <line x1={px + 9} y1={cy} x2={pin.x} y2={pin.y} stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <line x1={px + 9} y1={cy} x2={pin.x} y2={pin.y} stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <Ball x={cx} y={cy} r={6} color="#334155" />
          <Ball x={pin.x} y={pin.y} r={4.5} color="#d97706" />
          <g opacity={0.25 + 0.75 * Math.max(0, grow)}><Arrow x1={62} y1={47} x2={62} y2={70} color="#dc2626" width={7} head={11} /></g>
          <g opacity={0.25 + 0.75 * Math.max(0, -grow)}><Arrow x1={62} y1={120} x2={62} y2={143} color="#2563eb" width={2 + 5 * (1 - eta)} head={11} /></g>
          <Arrow x1={237} y1={95} x2={262 + 32 * eta} y2={95} color="#059669" width={2 + 6 * eta} head={11} />
          <text x="296" y="78" textAnchor="end" className="sim-tag" fill="#059669">A = {fmt(a, 0, lang)} {un("J", lang)}</text>
          <text x="118" y="33" className="sim-tag" fill="#dc2626">Q₁ = {q1} {un("J", lang)}</text>
          <text x="118" y="165" className="sim-tag" fill="#2563eb">Q₂ = {fmt(q1 - a, 0, lang)} {un("J", lang)}</text>
        </Stage>
        <Graph x={[0, 7]} y={[0, 5]} xLabel="V" yLabel="p" series={[{ pts: loop, color: "#7c3aed" }]} dots={[[cur[0], cur[1], "#e11d48"]]} />
      </div>
      <Readouts items={[[L(W.carnot, lang), `${fmt(eta * 100, 0, lang)} %`, "#059669"], ["1 − T₂/T₁", `1 − ${tc}/${th}`]]} />
      <Controls>
        <Slider label={L(W.th, lang)} value={th} min={350} max={1200} step={50} unit={un("K", lang)} digits={0} lang={lang} onChange={(v) => setTh(Math.max(v, tc + 50))} />
        <Slider label={L(W.tc, lang)} value={tc} min={250} max={400} step={10} unit={un("K", lang)} digits={0} lang={lang} onChange={(v) => setTc(Math.min(v, th - 50))} />
      </Controls>
    </ArtFrame>
  );
}

/** How fast heat spreads along the rod, compared with copper (rod lengths squared per second), and its colour. */
const RODS = { copper: [0.047, "#c87941"], steel: [0.0061, "#aab4c0"], glass: [0.0006, "#cfe6ef"], wood: [0.0002, "#b98a52"] } as const;
const CELLS = 36, PINS = [1, 2, 3, 4, 5, 6];

/** A rounded rectangle, the path of the circulating water. */
const round = (a: number, rx: number, ry: number) => {
  const c = Math.cos(a), s = Math.sin(a), k = (Math.abs(c) ** 3 + Math.abs(s) ** 3) ** (-1 / 3);
  return { x: c * k * rx, y: s * k * ry };
};
function Transfer({ spec, lang }: SimProps) {
  const [way, setWay] = useState<"conduction" | "convection" | "radiation">((spec.opts.way as "conduction") ?? "conduction");
  const [rod, setRod] = useState<keyof typeof RODS>("copper");
  const clock = useClock({ autoplay: true });
  const loop = useLoop(3);
  const [spread, rodColor] = RODS[rod];
  // The heat equation along the rod, its left end kept hot; a pin falls when the wax under it has melted.
  const bar = useStepper(way === "conduction" ? clock.t : 0, () => ({ T: Array.from({ length: CELLS }, () => 0), fall: PINS.map(() => 0) }), ({ T, fall }, dt) => {
    const k = spread * CELLS * CELLS * dt;
    const next = T.map((v, i) => (i < 2 ? 1 : v + k * (T[i - 1] - 2 * v + (T[i + 1] ?? v))));
    return { T: next, fall: fall.map((f, i) => (f || next[Math.round((PINS[i] / 7) * CELLS)] > 0.35 ? f + dt : 0)) };
  });
  return (
    <ArtFrame kind="experiment" title={L(W.transfer, lang)} body={spec.body || L(W.transferHint, lang)}>
      <Choice value={way} options={[["conduction", L(W.conduction, lang)], ["convection", L(W.convection, lang)], ["radiation", L(W.radiation, lang)]]} onChange={(w) => { setWay(w); clock.reset(); clock.setPlaying(true); }} />
      <div style={{ marginTop: "0.6rem" }}>
        {way === "conduction" ? (
          <Stage w={320} h={150} label={L(W.conduction, lang)}>
            <defs>
              <linearGradient id="rodheat" x1="0" x2="1">
                {bar.T.filter((_, i) => i % 3 === 0).map((v, i) => <stop key={i} offset={i / 11} stopColor={`hsl(${10 + v * 20} 95% ${45 + v * 12}%)`} stopOpacity={Math.min(0.95, v)} />)}
              </linearGradient>
            </defs>
            <Shadow x={56} y={139} r={26} />
            <Shadow x={296} y={139} r={14} />
            <Block x={292} y={42} w={8} h={94} color="#64748b" lit="rod" rx={2} />
            <Block x={282} y={134} w={28} h={5} color="#334155" lit="bar" rx={2} />
            <Block x={284} y={46} w={24} h={22} color="#334155" lit="bar" rx={3} />
            <Block x={40} y={50} w={250} h={14} color={rodColor} lit="bar" rx={4} />
            <rect x="40" y="50" width="250" height="14" rx="4" fill="url(#rodheat)" />
            <rect x="44" y="52" width="240" height="3" rx="1.5" fill="#fff" opacity="0.35" />
            <Block x={48} y={98} w={12} h={34} color="#94a3b8" lit="rod" rx={1} />
            <Block x={38} y={130} w={32} h={8} color="#475569" lit="bar" rx={3} />
            <Flames x={54} y={98} w={20} k={1.5} p={loop} />
            {PINS.map((n, i) => {
              const x = 40 + (n / 7) * 250, drop = Math.min(70, 200 * bar.fall[i] ** 2);
              return (
                <g key={n}>
                  <ellipse cx={x} cy="65" rx="4" ry={bar.fall[i] ? 1.2 : 2.5} fill="#fde68a" stroke="#ca8a04" strokeWidth="0.5" />
                  <g transform={`translate(${x} ${66 + drop}) rotate(${drop >= 70 ? 88 : 0})`}><path d="M-3.5,1h7M0,1V20" stroke="#475569" strokeWidth="2" strokeLinecap="round" /></g>
                </g>
              );
            })}
            <line x1="0" x2="320" y1="139" y2="139" stroke="#94a3b8" />
          </Stage>
        ) : way === "convection" ? (
          <Stage w={320} h={170} label={L(W.convection, lang)}>
            <Shadow x={160} y={164} r={90} />
            <rect x="92" y="30" width="136" height="106" rx="4" fill="url(#mat-water)" opacity="0.55" />
            <ellipse cx="128" cy="126" rx="34" ry="16" fill="#fb7185" opacity="0.45" />
            {([[56, 42, 15], [30, 21, 9]] as const).flatMap(([rx, ry, count]) => Array.from({ length: count }, (_, i) => {
              const a = (loop + i / count) * 2 * Math.PI; // clockwise: up on the left, over the flame
              const { x, y } = round(a, rx, ry), hot = 0.5 - 0.5 * Math.cos(a - 0.5);
              return <Ball key={`${rx}${i}`} x={160 + x} y={83 + y} r={4.5} color={`rgb(${Math.round(37 + 200 * hot)} ${Math.round(99 - 30 * hot)} ${Math.round(235 - 165 * hot)})`} />;
            }))}
            <Arrow x1={116} y1={96} x2={116} y2={68} color="#dc2626" width={2.5} head={8} />
            <Arrow x1={204} y1={68} x2={204} y2={96} color="#2563eb" width={2.5} head={8} />
            <path d="M88,18Q91,20 91,26V132Q91,138 97,138H223Q229,138 229,132V26Q229,20 232,18" fill="none" stroke="#64748b" strokeWidth="2.5" />
            <rect x="92" y="22" width="136" height="115" fill="url(#mat-glass)" />
            <Block x={116} y={158} w={26} h={7} color="#475569" lit="bar" rx={2} />
            <Flames x={129} y={158} w={26} k={0.95} p={loop} />
            <path d="M84,140H236M92,140V165M228,140V165" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          </Stage>
        ) : (
          <Stage w={320} h={170} label={L(W.radiation, lang)} bg="#0f172a">
            <Glow x={46} y={85} r={62} />
            <Ball x={46} y={85} r={24} color="#fbbf24" />
            {[45, 65, 105, 125].map((y) => {
              const back = y > 90; // the white plate throws most of the light back, the black one swallows it
              const ray = (x0: number, x1: number, yy: number, dir: number) => <polyline points={Array.from({ length: 121 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 120; return `${x.toFixed(1)},${(yy + 3 * Math.sin((x / 13 - dir * loop * 6) * 2 * Math.PI)).toFixed(1)}`; }).join(" ")} fill="none" stroke="#fb923c" strokeWidth="1.8" opacity={dir > 0 ? 0.95 : 0.55} />;
              return <g key={y}>{ray(78, 232, y, 1)}{back ? ray(232, 150, y + 9, -1) : null}</g>;
            })}
            <Block x={234} y={36} w={14} h={44} color="#111827" rx={1} stroke="#64748b" />
            <Block x={234} y={96} w={14} h={44} color="#f8fafc" rx={1} />
            <path d="M241,80v8M241,140v8M241,148H262M241,88H262" stroke="#64748b" strokeWidth="2.5" />
            <Thermometer x={276} y={30} h={52} part={0.15 + 0.75 * (1 - Math.exp(-clock.t / 6))} />
            <Thermometer x={276} y={92} h={52} part={0.15 + 0.2 * (1 - Math.exp(-clock.t / 6))} />
            <path d="M262,88Q276,92 276,84M262,148Q276,152 276,146" stroke="#64748b" strokeWidth="1.5" fill="none" />
          </Stage>
        )}
      </div>
      <Note>{L(way === "conduction" ? W.condNote : way === "convection" ? W.convNote : W.radNote, lang)}</Note>
      {way === "conduction" ? <Choice value={rod} options={(Object.keys(RODS) as Array<keyof typeof RODS>).map((k) => [k, L(W[k], lang)])} onChange={(r) => { setRod(r); clock.reset(); clock.setPlaying(true); }} /> : null}
    </ArtFrame>
  );
}
