"use client";

import { useMemo, useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Choice, Graph, Note, PlayBar, Readouts, reducedMotion, Stage, Toggle, useClock, useFrames, useLoop, fmt } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, Glow, Shadow } from "../mech/draw";

const W = {
  half: t("Experiment: half-life", "Փորձ․ կիսատրոհման պարբերություն", "Опыт: период полураспада"),
  halfHint: t(
    "Each ball is a radioactive nucleus. Nobody can tell when one nucleus decays, but after every half-life about half of those left have decayed.",
    "Ամեն գնդիկ ռադիոակտիվ միջուկ է։ Ոչ ոք չի կարող ասել, թե երբ կտրոհվի առանձին միջուկը, բայց ամեն կիսատրոհման պարբերությունից հետո մնացածների մոտ կեսը տրոհվում է։",
    "Каждый шарик — радиоактивное ядро. Никто не знает, когда распадётся отдельное ядро, но за каждый период полураспада распадается примерно половина оставшихся.",
  ),
  absorb: t("Experiment: what stops radiation?", "Փորձ․ ի՞նչն է կանգնեցնում ճառագայթումը", "Опыт: что задерживает излучение?"),
  absorbHint: t(
    "Pick a kind of radiation and put a barrier in its way. Alpha is stopped by paper, beta by a few millimetres of aluminium, gamma only weakens in thick lead. A magnet bends α and β in opposite directions.",
    "Ընտրի՛ր ճառագայթման տեսակը և դի՛ր արգելք դրա ճանապարհին։ Ալֆան կանգնում է թղթից, բետան՝ մի քանի միլիմետր ալյումինից, իսկ գամման միայն թուլանում է հաստ կապարում։ Մագնիսը α-ն և β-ն շեղում է հակառակ կողմեր։",
    "Выбери вид излучения и поставь преграду. Альфа задерживается бумагой, бета — несколькими миллиметрами алюминия, гамма лишь ослабевает в толстом свинце. Магнит отклоняет α и β в разные стороны.",
  ),
  chain: t("Experiment: a chain reaction", "Փորձ․ շղթայական ռեակցիա", "Опыт: цепная реакция"),
  chainHint: t(
    "A neutron splits a uranium-235 nucleus; the fission releases 2–3 new neutrons, which split more nuclei. Control rods absorb some neutrons and keep the reaction steady.",
    "Նեյտրոնը տրոհում է ուրան-235-ի միջուկը, տրոհումից դուրս են գալիս 2–3 նոր նեյտրոններ, որոնք տրոհում են նոր միջուկներ։ Կառավարող ձողերը կլանում են նեյտրոնների մի մասը և ռեակցիան պահում են կայուն։",
    "Нейтрон делит ядро урана-235; при делении вылетают 2–3 новых нейтрона, которые делят новые ядра. Регулирующие стержни поглощают часть нейтронов и удерживают реакцию на постоянном уровне.",
  ),
  left: t("Nuclei left", "Մնացած միջուկներ", "Осталось ядер"),
  isotope: t("Isotope", "Իզոտոպ", "Изотоп"),
  theory: t("N = N₀·2^(−t/T)", "N = N₀·2^(−t/T)", "N = N₀·2^(−t/T)"),
  none: t("No barrier", "Առանց արգելքի", "Без преграды"),
  paper: t("Paper", "Թուղթ", "Бумага"),
  alu: t("Aluminium 5 mm", "Ալյումին 5 մմ", "Алюминий 5 мм"),
  lead: t("Lead 5 cm", "Կապար 5 սմ", "Свинец 5 см"),
  magnet: t("Magnetic field", "Մագնիսական դաշտ", "Магнитное поле"),
  stopped: t("Stopped", "Կանգնեց", "Задержано"),
  weaker: t("Weakened, but some still gets through", "Թուլացավ, բայց մի մասը դեռ անցնում է", "Ослабло, но часть проходит"),
  through: t("Goes through", "Անցնում է", "Проходит"),
  rods: t("Control rods", "Կառավարող ձողեր", "Регулирующие стержни"),
  out: t("Rods out", "Ձողերը դուրս", "Стержни выведены"),
  half_: t("Half in", "Կիսով չափ", "Наполовину"),
  in: t("Rods in", "Ձողերը ներս", "Стержни введены"),
  gen: t("Generation", "Սերունդ", "Поколение"),
  neutrons: t("Neutrons", "Նեյտրոններ", "Нейтроны"),
  next: t("Next generation", "Հաջորդ սերունդը", "Следующее поколение"),
  restart: t("Start again", "Սկսել նորից", "Начать заново"),
  super: t("Supercritical: the number of neutrons grows, as in a bomb.", "Գերկրիտիկական․ նեյտրոնների թիվն աճում է, ինչպես ռումբում։", "Надкритично: число нейтронов растёт, как в бомбе."),
  crit: t("Critical: each fission causes one new fission on average, as in a working reactor.", "Կրիտիկական․ միջինում ամեն տրոհում առաջացնում է մեկ նոր տրոհում, ինչպես աշխատող ռեակտորում։", "Критично: в среднем каждое деление вызывает одно новое, как в работающем реакторе."),
  sub: t("Subcritical: the reaction dies out.", "Ենթակրիտիկական․ ռեակցիան մարում է։", "Подкритично: реакция затухает."),
};

const ISOTOPES: Record<string, { name: string; half: string }> = {
  i131: { name: "¹³¹I", half: "8" },
  rn222: { name: "²²²Rn", half: "3.8" },
  c14: { name: "¹⁴C", half: "5730" },
  co60: { name: "⁶⁰Co", half: "5.3" },
};
const halfUnit = (k: string) => (k === "c14" || k === "co60" ? "years" : "days") as "years" | "days";

function seeded(n: number, seed: number) {
  let s = seed;
  return Array.from({ length: n }, () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  });
}

export default function Decay({ spec, lang }: SimProps) {
  if (spec.opts.mode === "absorb") return <Absorb spec={spec} lang={lang} />;
  if (spec.opts.mode === "chain") return <Chain spec={spec} lang={lang} />;
  return <Half spec={spec} lang={lang} />;
}

function Half({ spec, lang }: SimProps) {
  const [iso, setIso] = useState(spec.opts.isotope && ISOTOPES[spec.opts.isotope] ? spec.opts.isotope : "i131");
  const [seed, setSeed] = useState(7);
  const N0 = 100;
  const span = 5; // half-lives shown
  const clock = useClock({ until: span * 2 });
  // one half-life = 2 s of animation; each nucleus has its own random lifetime
  const life = useMemo(() => seeded(N0, seed).map((r) => (-Math.log(1 - r) / Math.LN2) * 2), [seed]);
  const s = clock.t;
  const alive = life.filter((l) => l > s).length;
  const T = Number(ISOTOPES[iso].half);
  const theory = Array.from({ length: 51 }, (_, k) => [(k * span) / 50, N0 * 2 ** (-(k * span) / 50)] as [number, number]);
  const real = Array.from({ length: 51 }, (_, k) => (k * span) / 50).filter((h) => h * 2 <= s).map((h) => [h, life.filter((l) => l > h * 2).length] as [number, number]);
  return (
    <ArtFrame kind="experiment" title={L(W.half, lang)} body={spec.body || L(W.halfHint, lang)}>
      <div className="sim-layout is-even">
        <Stage w={200} h={200} label={L(W.half, lang)}>
          {life.map((l, k) => (
            <Ball key={k} x={14 + (k % 10) * 19} y={14 + Math.floor(k / 10) * 19} r={l > s ? 8 : 7} color={l > s ? "#7c3aed" : "#cbd5e1"} />
          ))}
          {life.map((l, k) => {
            const d = s - l; // a decaying nucleus throws out a particle
            if (d < 0 || d > 0.6) return null;
            const x = 14 + (k % 10) * 19, y = 14 + Math.floor(k / 10) * 19, a = k * 2.4;
            return (
              <g key={k} opacity={1 - d / 0.6}>
                <Glow x={x} y={y} r={9 + d * 12} />
                <Ball x={x + Math.cos(a) * (8 + d * 110)} y={y + Math.sin(a) * (8 + d * 110)} r={iso === "rn222" ? 3.6 : 2.4} color={iso === "rn222" ? "#e11d48" : "#2563eb"} />
              </g>
            );
          })}
        </Stage>
        <Graph x={[0, span]} y={[0, N0]} series={[{ pts: theory, color: "#94a3b8", dash: "4 3" }, { pts: real, color: "#7c3aed" }]} xLabel={`t / T`} yLabel="N" cursor={s / 2} />
      </div>
      <Readouts
        items={[
          [L(W.left, lang), String(alive), "#7c3aed"],
          ["t / T", fmt(s / 2, 1, lang)],
          ["t", `${fmt((s / 2) * T, T >= 100 ? 0 : 1, lang)} ${un(halfUnit(iso), lang)}`],
        ]}
      />
      <div className="art-chips">
        {Object.entries(ISOTOPES).map(([k, v]) => (
          <button key={k} type="button" className={`art-chip${k === iso ? " is-active" : ""}`} onClick={() => { setIso(k); clock.reset(); }}>
            {v.name} · T = {fmt(Number(v.half), 1, lang)} {un(halfUnit(k), lang)}
          </button>
        ))}
      </div>
      <PlayBar clock={clock} lang={lang} onReset={() => setSeed((n) => n + 1)} />
    </ArtFrame>
  );
}

type Ray = "a" | "b" | "g";
type Wall = "none" | "paper" | "alu" | "lead";
const RAY: Record<Ray, { name: string; color: string; reach: Record<Wall, number> }> = {
  a: { name: "α", color: "#e11d48", reach: { none: 1, paper: 0, alu: 0, lead: 0 } },
  b: { name: "β", color: "#2563eb", reach: { none: 1, paper: 1, alu: 0, lead: 0 } },
  g: { name: "γ", color: "#16a34a", reach: { none: 1, paper: 1, alu: 0.9, lead: 0.3 } },
};

function Absorb({ spec, lang }: SimProps) {
  const [ray, setRay] = useState<Ray>((spec.opts.ray as Ray) in RAY ? (spec.opts.ray as Ray) : "a");
  const [wall, setWall] = useState<Wall>("none");
  const [mag, setMag] = useState(false);
  const p = useLoop(1.6);
  const r = RAY[ray];
  const reach = r.reach[wall];
  const wx = 170;
  const bend = mag ? (ray === "a" ? -1 : ray === "b" ? 1.8 : 0) : 0;
  const yAt = (x: number) => 70 + bend * ((x - 40) / 260) ** 2 * 50;
  const dots = Array.from({ length: 10 }, (_, k) => ((p + k / 10) % 1) * 260 + 40);
  const caught = reach > 0 && Math.abs(yAt(290) - 70) < 22; // a bent beam misses the counter
  const verdict = reach === 0 ? W.stopped : reach < 1 ? W.weaker : W.through;
  return (
    <ArtFrame kind="experiment" title={L(W.absorb, lang)} body={spec.body || L(W.absorbHint, lang)}>
      <Stage w={320} h={140} label={L(W.absorb, lang)}>
        <rect y="122" width="320" height="18" fill="url(#mat-wood)" />
        {mag ? <path d={Array.from({ length: 40 }, (_, k) => `M${60 + (k % 10) * 23},${14 + Math.floor(k / 10) * 30}l5,5m0,-5l-5,5`).join("")} stroke="#8b5cf6" strokeWidth="1" opacity="0.6" /> : null}
        {dots.map((x, k) => {
          const blocked = wall !== "none" && x > wx && (reach === 0 || (reach < 1 && k % 10 >= reach * 10));
          if (blocked) return x < wx + 24 ? <Glow key={k} x={wx + (reach ? 9 : 1)} y={yAt(wx)} r={11 * (1 - (x - wx) / 24)} /> : null;
          if (x > 288 && caught) return null;
          const y = yAt(x);
          return ray === "g"
            ? <path key={k} d={`M${x - 9},${y}q2.25,-7 4.5,0t4.5,0t4.5,0t4.5,0`} fill="none" stroke={r.color} strokeWidth="1.8" />
            : ray === "a"
              ? <g key={k}>{[[2.4, 2, "#64748b"], [-2.4, 2, "#e11d48"], [2.4, -2, "#e11d48"], [-2.4, -2, "#64748b"]].map(([dx, dy, c], i) => <Ball key={i} x={x + Number(dx)} y={y + Number(dy)} r={2.9} color={String(c)} />)}</g>
              : <Ball key={k} x={x} y={y} r={2.8} color={r.color} />;
        })}
        <Shadow x={24} y={122} r={22} />
        <Block x={6} y={46} w={36} h={76} color="#64748b" rx={3} />
        <rect x="22" y="65" width="20" height="10" fill="#0f172a" />
        <Glow x={26} y={70} r={8} /><Ball x={26} y={70} r={3.4} color="#facc15" />
        {wall === "none" ? null : <Shadow x={wx + 8} y={122} r={18} />}
        {wall === "paper" ? <path d={`M${wx},118V22l4,-4V114Z`} fill="#fffbeb" stroke="#a8a29e" strokeWidth="0.8" /> : null}
        {wall === "alu" ? <g><path d={`M${wx},24l7,-6h8l-7,6zM${wx + 8},24l7,-6v98l-7,6z`} fill="#94a3b8" /><Block x={wx} y={24} w={8} h={98} color="#dbe3ec" /></g> : null}
        {wall === "lead" ? <g><path d={`M${wx},24l7,-6h20l-7,6zM${wx + 20},24l7,-6v98l-7,6z`} fill="#334155" /><Block x={wx} y={24} w={20} h={98} color="#5b6677" /></g> : null}
        <Shadow x={300} y={122} r={18} />
        <Block x={282} y={50} w={8} h={40} color="#cbd5e1" lit="rod" rx={2} />
        <Block x={288} y={42} w={28} h={80} color="#facc15" rx={4} />
        <rect x="291" y="47" width="22" height="20" rx="2" fill="#fffef8" stroke="#475569" strokeWidth="0.8" />
        <path d={`M302,65l${caught ? 8 * reach - 1 + Math.sin(p * 12 * Math.PI) : -8},-13`} stroke="#dc2626" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="302" cy="80" r="5" fill={caught ? "#22c55e" : "#475569"} className={caught ? "sim-pulse" : undefined} />
        <path d="M296,95h12M296,100h12M296,105h12" stroke="#a16207" strokeWidth="1.6" />
      </Stage>
      <Note tone={reach === 0 ? "bad" : reach < 1 ? undefined : "good"}>{r.name}: {L(verdict, lang)}</Note>
      <Choice value={ray} options={[["a", "α"], ["b", "β"], ["g", "γ"]]} onChange={setRay} />
      <Choice value={wall} options={[["none", L(W.none, lang)], ["paper", L(W.paper, lang)], ["alu", L(W.alu, lang)], ["lead", L(W.lead, lang)]]} onChange={setWall} />
      <div className="art-chips"><Toggle on={mag} label={L(W.magnet, lang)} onChange={setMag} /></div>
    </ArtFrame>
  );
}

type Rods = "out" | "half" | "in";
const K: Record<Rods, number> = { out: 2.5, half: 1, in: 0.5 };

const RODS_X = [90, 230];

function Chain({ spec, lang }: SimProps) {
  const [rods, setRods] = useState<Rods>((spec.opts.rods as Rods) in K ? (spec.opts.rods as Rods) : "out");
  const [gen, setGen] = useState(0);
  const [fly, setFly] = useState(1); // the newest neutrons on their way, 0 to 1
  useFrames(fly < 1, (dt) => setFly((v) => Math.min(1, v + dt / 0.9)));
  const go = (n: number) => { setGen(n); setFly(n && !reducedMotion() ? 0 : 1); };
  const rnd = useMemo(() => seeded(400, 11), []);
  // build generations: each fission gives 2 or 3 neutrons, rods absorb some of them
  const gens = useMemo(() => {
    const out: Array<Array<{ x: number; y: number; from: number; dead: boolean }>> = [[{ x: 160, y: 18, from: -1, dead: false }]];
    let r = 0;
    for (let g = 1; g <= 5; g++) {
      const prev = out[g - 1].filter((n) => !n.dead);
      const next: Array<{ x: number; y: number; from: number; dead: boolean }> = [];
      const cap = 30;
      prev.forEach((n) => {
        const kids = rnd[r++ % 400] < 0.5 ? 2 : 3;
        for (let c = 0; c < kids && next.length < cap; c++) {
          // rods out: every neutron splits a nucleus; half in: one per fission; in: one every other fission
          const dead = rods === "out" ? false : rods === "half" ? c > 0 : c > 0 || rnd[r++ % 400] < 0.5;
          next.push({ x: 0, y: 18 + g * 34, from: out[g - 1].indexOf(n), dead });
        }
      });
      const live = next.filter((n) => !n.dead);
      live.forEach((n, i) => (n.x = live.length > 1 ? ((i + 0.5) / live.length) * 300 + 10 : g % 2 ? 184 : 136));
      // an absorbed neutron ends in the nearest control rod
      next.filter((n) => n.dead).forEach((n, i) => { n.x = i % 2 ? RODS_X[0] : RODS_X[1]; n.y = Math.min(n.y - 8 + i * 5, rods === "half" ? 82 + g * 3 : 190); });
      out.push(next);
      if (!next.some((n) => !n.dead)) break;
    }
    return out;
  }, [rods, rnd]);
  const shown = gens.slice(0, gen + 1);
  const live = shown[shown.length - 1].filter((n) => !n.dead).length;
  const verdict = rods === "out" ? W.super : rods === "half" ? W.crit : W.sub;
  return (
    <ArtFrame kind="experiment" title={L(W.chain, lang)} body={spec.body || L(W.chainHint, lang)}>
      <Stage w={320} h={200} label={L(W.chain, lang)}>
        <rect width="320" height="200" fill="#dbeefb" />
        <rect width="320" height="200" fill="url(#mat-glass)" />
        {rods !== "out" ? RODS_X.map((x) => <g key={x}><Block x={x - 6} y={-2} w={12} h={rods === "in" ? 202 : 104} color="#475569" lit="rod" rx={2} /></g>) : null}
        {shown.map((g, gi) => g.map((n, k) => {
          const parent = gi > 0 ? shown[gi - 1][n.from] : null;
          const last = gi === gen, q = last ? fly : 1;
          const r = Math.min(8, 120 / g.filter((m) => !m.dead).length);
          const from = parent ?? { x: n.x, y: -4 };
          const hit = n.dead ? n : { x: n.x, y: n.y - r - 2 };
          const at = { x: from.x + (hit.x - from.x) * q, y: from.y + (hit.y - from.y) * q };
          const fresh = gi === gen - 1; // has just split
          return (
            <g key={`${gi}-${k}`}>
              {parent ? <line x1={parent.x} y1={parent.y} x2={at.x} y2={at.y} stroke={n.dead ? "#94a3b8" : "#2563eb"} strokeWidth="1.1" strokeDasharray={n.dead ? "2 2" : undefined} opacity="0.55" /> : null}
              {n.dead ? null : last ? <Ball x={n.x} y={n.y} r={r} color="#f59e0b" /> : (
                <>
                  {fresh && fly < 1 ? <Glow x={n.x} y={n.y} r={r + 18 * fly} opacity={1 - fly} /> : null}
                  <Ball x={n.x - r * (fresh ? 0.3 + 0.6 * fly : 0.9)} y={n.y + 1} r={r * 0.72} color="#fb923c" />
                  <Ball x={n.x + r * (fresh ? 0.3 + 0.6 * fly : 0.9)} y={n.y - 1} r={r * 0.8} color="#eab308" />
                </>
              )}
              {last || n.dead ? <Ball x={at.x} y={at.y} r={2.6} color={n.dead && q === 1 ? "#94a3b8" : "#2563eb"} /> : null}
            </g>
          );
        }))}
      </Stage>
      <Readouts items={[[L(W.gen, lang), String(shown.length - 1)], [L(W.neutrons, lang), String(live), "#2563eb"], ["k", fmt(K[rods], 1, lang)]]} />
      {gen > 1 ? <Note tone={rods === "half" ? "good" : rods === "out" ? "bad" : undefined}>{L(verdict, lang)}</Note> : null}
      <Choice value={rods} options={[["out", L(W.out, lang)], ["half", L(W.half_, lang)], ["in", L(W.in, lang)]]} onChange={(v) => { setRods(v); go(0); }} />
      <div className="art-row">
        <button type="button" className="art-btn is-primary" disabled={gen >= gens.length - 1} onClick={() => go(gen + 1)}>{L(W.next, lang)}</button>
        <button type="button" className="art-btn" onClick={() => go(0)}>{L(W.restart, lang)}</button>
      </div>
    </ArtFrame>
  );
}
