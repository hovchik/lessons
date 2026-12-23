"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Choice, Controls, fmt, Graph, Note, PlayBar, Readouts, Slider, Stage, useClock, useSimReport } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, Shadow } from "../mech/draw";
import { Coil, Tyre } from "../physics-kit";

const W = {
  carts: t("Experiment: collisions of two carts", "Փորձ․ երկու սայլակի բախումը", "Опыт: столкновение двух тележек"),
  cartsHint: t(
    "Set the masses and speeds and let the carts collide. The momentum of each cart changes, but the total momentum p₁ + p₂ stays the same.",
    "Ընտրի՛ր զանգվածները և արագությունները և թող սայլակները բախվեն։ Ամեն սայլակի իմպուլսը փոխվում է, բայց լրիվ իմպուլսը՝ p₁ + p₂, մնում է նույնը։",
    "Задай массы и скорости и дай тележкам столкнуться. Импульс каждой тележки меняется, но суммарный импульс p₁ + p₂ остаётся прежним.",
  ),
  rocket: t("Experiment: how a rocket speeds up", "Փորձ․ ինչպես է հրթիռն արագանում", "Опыт: как разгоняется ракета"),
  rocketHint: t(
    "The rocket throws hot gas backwards; by the law of conservation of momentum the rocket moves forwards. Faster gas and more fuel give a higher final speed.",
    "Հրթիռը տաք գազը նետում է ետ․ իմպուլսի պահպանման օրենքի համաձայն՝ հրթիռը շարժվում է առաջ։ Ավելի արագ գազը և ավելի շատ վառելիքը տալիս են ավելի մեծ վերջնական արագություն։",
    "Ракета отбрасывает горячий газ назад; по закону сохранения импульса ракета движется вперёд. Чем быстрее газ и больше топлива, тем выше конечная скорость.",
  ),
  elastic: t("Springy bumpers", "Զսպանակավոր բամպերներ", "Пружинные бамперы"),
  sticky: t("Sticky (they join)", "Կպչուն (միանում են)", "Липкие (сцепляются)"),
  m1: t("Mass of cart 1", "1-ին սայլակի զանգվածը", "Масса тележки 1"),
  m2: t("Mass of cart 2", "2-րդ սայլակի զանգվածը", "Масса тележки 2"),
  v1: t("Speed of cart 1", "1-ին սայլակի արագությունը", "Скорость тележки 1"),
  v2: t("Speed of cart 2", "2-րդ սայլակի արագությունը", "Скорость тележки 2"),
  total: t("Total p", "Լրիվ p", "Суммарный p"),
  before: t("before", "առաջ", "до"),
  after: t("after", "հետո", "после"),
  keLost: t("Part of the kinetic energy turned into heat and the dent in the bumpers, but the momentum is conserved.", "Կինետիկ էներգիայի մի մասը դարձավ ջերմություն և բամպերների ճմռթվածք, բայց իմպուլսը պահպանվեց։", "Часть кинетической энергии ушла в тепло и вмятину на бамперах, а импульс сохранился."),
  keKept: t("With springy bumpers both momentum and kinetic energy are conserved.", "Զսպանակավոր բամպերների դեպքում պահպանվում են և՛ իմպուլսը, և՛ կինետիկ էներգիան։", "С пружинными бамперами сохраняются и импульс, и кинетическая энергия."),
  u: t("Gas speed", "Գազի արագություն", "Скорость газа"),
  fuel: t("Fuel share of the start mass", "Վառելիքի բաժինը սկզբնական զանգվածում", "Доля топлива в стартовой массе"),
  mass: t("Rocket mass", "Հրթիռի զանգված", "Масса ракеты"),
  speed: t("Rocket speed", "Հրթիռի արագություն", "Скорость ракеты"),
  out: t("Fuel is used up. Final speed v = u·ln(m₀/m).", "Վառելիքը վերջացավ։ Վերջնական արագություն՝ v = u·ln(m₀/m)։", "Топливо кончилось. Конечная скорость v = u·ln(m₀/m)."),
  ke: t("Kinetic energy", "Կինետիկ էներգիա", "Кинетическая энергия"),
};

export default function Collide({ spec, lang }: SimProps) {
  if (spec.opts.mode === "rocket") return <Rocket spec={spec} lang={lang} />;
  return <Carts spec={spec} lang={lang} />;
}

const WALL = 12, WID = 1.2; // length of the track and of a cart, m

/** Speeds and places of the carts at time s; the bumpers push for a short but finite time. */
function crash(m1: number, m2: number, u1: number, u2: number, sticky: boolean) {
  const a0 = 1.5, b0 = u2 >= 0 ? 4.2 : 7; // a cart that drives away starts closer, so that it can be caught
  const pad = sticky ? 0.3 : 0.6; // length of the free bumper
  const rel = u1 - u2, M = m1 + m2, V = (m1 * u1 + m2 * u2) / M;
  const tc = rel > 0 ? (b0 - a0 - WID - pad) / rel : Infinity;
  // the spring is chosen soft enough for the squeeze to be seen
  const deep = sticky ? 0.15 : 0.6 * (0.3 + rel * 0.06);
  const w = rel / deep; // own frequency of the spring with both carts
  const long = rel > 0 ? (sticky ? (2 * deep) / rel : Math.PI / w) : 0;
  const at = (s: number) => {
    const q = s - tc;
    if (!(q > 0)) return { xa: a0 + u1 * s, xb: b0 + u2 * s, v1: u1, v2: u2, squeeze: 0, touch: false, over: false };
    const k = Math.min(q, long);
    // the common centre of mass moves on evenly, the carts swing about it
    const r = sticky ? rel * (1 - k / long) : rel * Math.cos(w * k);
    const squeeze = sticky ? rel * k - (rel * k * k) / (2 * long) : deep * Math.sin(w * k);
    const gap = WID + pad - squeeze - r * (q - k);
    const xc = (m1 * (a0 + u1 * tc) + m2 * (b0 + u2 * tc)) / M + V * q;
    return { xa: xc - (m2 / M) * gap, xb: xc + (m1 / M) * gap, v1: V + (m2 / M) * r, v2: V - (m1 / M) * r, squeeze, touch: q < long || sticky, over: q >= long };
  };
  let until = 0;
  while (until < 14 && at(until).xa >= 0 && at(until).xb <= WALL - WID) until += 0.02;
  return { at, until, pad };
}

function Carts({ spec, lang }: SimProps) {
  const [m1, setM1] = useState(Number(spec.opts.m1 ?? 2));
  const [m2, setM2] = useState(Number(spec.opts.m2 ?? 1));
  const [u1, setU1] = useState(Number(spec.opts.v1 ?? 2));
  const [u2, setU2] = useState(Number(spec.opts.v2 ?? -1));
  const [kind, setKind] = useState<"elastic" | "sticky">(spec.opts.type === "sticky" ? "sticky" : "elastic");
  const run = crash(m1, m2, u1, u2, kind === "sticky");
  const clock = useClock({ until: run.until });
  const { xa, xb, v1, v2, squeeze, over } = run.at(clock.t);
  const hit = squeeze > 0 || over;
  useSimReport({ over, sticky: kind === "sticky", u1, u2, after: Math.max(Math.abs(v1), Math.abs(v2)) });
  const X = (m: number) => 10 + m * 25;
  const p1 = m1 * v1, p2 = m2 * v2, sum = p1 + p2;
  const ke = (m1 * v1 * v1 + m2 * v2 * v2) / 2;
  const end = run.at(20); // px per kg·m/s, the same all through one run
  const P = Math.min(12, 120 / Math.max(1, m1 * u1, m2 * Math.abs(u2), Math.abs(sum), m1 * Math.abs(end.v1), m2 * Math.abs(end.v2)));
  const bar = (y: number, p: number, c: string, label: string) => (
    <g>
      <Block x={Math.min(160, 160 + p * P)} y={y} w={Math.abs(p * P)} h={11} rx={3} lit="bar" color={c} />
      <text x="6" y={y + 9} className="sim-tag" fill={c}>{label}</text>
    </g>
  );
  const w = WID * 25;
  const cart = (x: number, m: number, c: string, n: string) => (
    <g>
      <Shadow x={X(x) + w / 2} y={73} r={17} />
      <Block x={X(x) + 2} y={57 - 9 - m * 3.4} w={w - 4} h={9 + m * 3.4} rx={2} color={c} />
      <Block x={X(x)} y={56} w={w} h={7} rx={2} lit="bar" color="#475569" />
      <Tyre x={X(x) + 7} y={67.5} r={5} a={x / 0.2} />
      <Tyre x={X(x) + w - 7} y={67.5} r={5} a={x / 0.2} />
      <text x={X(x) + w / 2} y="54" textAnchor="middle" className="sim-tag is-plain" fill="#fff">{n}</text>
    </g>
  );
  const nose = X(xa) + w, long = (run.pad - squeeze) * 25;
  return (
    <ArtFrame kind="experiment" title={L(W.carts, lang)} body={spec.body || L(W.cartsHint, lang)}>
      <Stage w={320} h={154} label={L(W.carts, lang)}>
        <rect width="320" height="80" fill="url(#mat-sky)" opacity="0.6" />
        <Block x={0} y={72.5} w={320} h={8} lit="bar" color="#94a3b8" />
        <Block x={0} y={46} w={7} h={34} lit="rod" color="#64748b" />
        <Block x={313} y={46} w={7} h={34} lit="rod" color="#64748b" />
        {kind === "sticky" ? (
          <>
            <Block x={nose} y={54} w={long / 2} h={10} rx={2} color="#a3e635" />
            <Block x={X(xb) - long / 2} y={54} w={long / 2} h={10} rx={2} color="#a3e635" />
          </>
        ) : (
          <>
            <g transform={`translate(${nose} 59) rotate(-90)`}><Coil x={0} y1={0} y2={long} turns={5} r={5} wire={1.6} /></g>
            <Block x={nose + long - 1.5} y={53} w={2} h={12} color="#334155" />
          </>
        )}
        {cart(xa, m1, "#4f46e5", "1")}
        {cart(xb, m2, "#d97706", "2")}
        <Arrow x1={X(xa) + 15} y1={24} x2={X(xa) + 15 + v1 * 14} y2={24} color="#4f46e5" />
        <text x={X(xa) + (v1 < 0 ? 20 : 10)} y="27.5" textAnchor={v1 < 0 ? "start" : "end"} className="sim-tag" fill="#4f46e5">v₁</text>
        <Arrow x1={X(xb) + 15} y1={11} x2={X(xb) + 15 + v2 * 14} y2={11} color="#d97706" />
        <text x={X(xb) + (v2 < 0 ? 20 : 10)} y="14.5" textAnchor={v2 < 0 ? "start" : "end"} className="sim-tag" fill="#d97706">v₂</text>
        <line x1="160" x2="160" y1="86" y2="150" stroke="#94a3b8" />
        {bar(89, p1, "#4f46e5", "p₁")}
        {bar(107, p2, "#d97706", "p₂")}
        {bar(131, sum, "#334155", "p₁+p₂")}
      </Stage>
      <Readouts
        items={[
          ["p₁", `${fmt(p1, 1, lang)} ${un("kgms", lang)}`, "#4f46e5"],
          ["p₂", `${fmt(p2, 1, lang)} ${un("kgms", lang)}`, "#d97706"],
          [L(W.total, lang), `${fmt(sum, 1, lang)} ${un("kgms", lang)}`, "#1e1b4b"],
          [`${L(W.ke, lang)}${hit && !over ? "" : ` (${L(over ? W.after : W.before, lang)})`}`, `${fmt(ke, 1, lang)} ${un("J", lang)}`],
        ]}
      />
      {over ? <Note tone="good">{L(kind === "sticky" ? W.keLost : W.keKept, lang)}</Note> : null}
      <Choice value={kind} options={[["elastic", L(W.elastic, lang)], ["sticky", L(W.sticky, lang)]]} onChange={(k) => { setKind(k); clock.reset(); }} />
      <Controls>
        <Slider label={L(W.m1, lang)} value={m1} min={1} max={5} step={0.5} unit={un("kg", lang)} lang={lang} onChange={(n) => { setM1(n); clock.reset(); }} />
        <Slider label={L(W.m2, lang)} value={m2} min={1} max={5} step={0.5} unit={un("kg", lang)} lang={lang} onChange={(n) => { setM2(n); clock.reset(); }} />
        <Slider label={L(W.v1, lang)} value={u1} min={0} max={4} step={0.5} unit={un("ms", lang)} lang={lang} onChange={(n) => { setU1(n); clock.reset(); }} />
        <Slider label={L(W.v2, lang)} value={u2} min={-4} max={2} step={0.5} unit={un("ms", lang)} lang={lang} onChange={(n) => { setU2(n); clock.reset(); }} />
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}

function Rocket({ spec, lang }: SimProps) {
  const [u, setU] = useState(Number(spec.opts.u ?? 2));
  const [share, setShare] = useState(Number(spec.opts.fuel ?? 80));
  const burn = 8;
  const clock = useClock({ until: burn + 2 });
  const m0 = 100;
  const mf = m0 * (1 - share / 100);
  const mAt = (s: number) => m0 - ((m0 - mf) * Math.min(s, burn)) / burn;
  const vAt = (s: number) => u * Math.log(m0 / mAt(s));
  const s = clock.t;
  const v = vAt(s);
  const firing = s > 0 && s < burn;
  const pts = Array.from({ length: 41 }, (_, k) => { const q = (k * (burn + 2)) / 40; return [q, vAt(q)] as [number, number]; }).filter(([q]) => q < s);
  pts.push([s, v]);
  // the way flown is the integral of v, so the dust outside streams past as fast as the rocket flies
  const on = Math.min(s, burn);
  const way = u * (on - (mAt(on) * Math.log(m0 / mAt(on)) * burn) / (m0 - mf)) + v * (s - on);
  const vmax = 4 * Math.log(1 / 0.1);
  const left = (mAt(s) - mf) / (m0 - mf);
  const flick = 1 + 0.08 * Math.sin(s * 47) + 0.05 * Math.sin(s * 83);
  const hull = "M0 -54C10 -42 14 -26 14 -8V24H-14V-8C-14 -26 -10 -42 0 -54Z";
  return (
    <ArtFrame kind="experiment" title={L(W.rocket, lang)} body={spec.body || L(W.rocketHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={160} h={200} label={L(W.rocket, lang)} bg="#0f172a">
          {Array.from({ length: 30 }, (_, k) => {
            const near = 1 + (k % 3), y = ((k * 37) % 200 + way * 5 * near) % 200;
            return <line key={k} x1={(k * 53) % 160} x2={(k * 53) % 160} y1={y} y2={y - 0.1 - v * near * 0.35} stroke="#e2e8f0" strokeWidth={0.6 + near * 0.3} strokeLinecap="round" opacity={0.35 + near * 0.2} />;
          })}
          <g transform="translate(80 84)">
            {firing ? (
              <g>
                <path d={`M-7 34Q-20 62 -13 ${(66 + u * 10) * flick}Q0 ${(84 + u * 10) * flick} 13 ${(66 + u * 10) * flick}Q20 62 7 34Z`} fill="#fb923c" opacity="0.6" />
                <path d={`M-6 34Q-12 52 0 ${(62 + u * 10) * flick}Q12 52 6 34Z`} fill="#fbbf24" />
                <path d={`M-4 34Q-6 44 0 ${(46 + u * 6) * flick}Q6 44 4 34Z`} fill="#fffbeb" />
                {Array.from({ length: 8 }, (_, k) => {
                  const p = (s * u * 0.5 + k / 8) % 1; // the gas leaves the rocket with the speed u
                  return <circle key={k} cx={Math.sin(k * 2.4) * (5 + p * 12)} cy={38 + p * 76} r={2 + p * 3} fill="#fdba74" opacity={0.7 * (1 - p)} />;
                })}
              </g>
            ) : null}
            <path d="M-6 23H6L9 35H-9Z" fill="#64748b" /><path d="M-6 23H6L9 35H-9Z" fill="url(#lit-rod)" />
            <path d="M-13 4L-25 28V34L-13 24ZM13 4L25 28V34L13 24Z" fill="#e11d48" /><path d="M13 4L25 28V34L13 24Z" fill="#000" opacity="0.25" />
            <path d={hull} fill="#e2e8f0" />
            <path d="M0 -54C6 -47 9.5 -40 11.7 -31H-11.7C-9.5 -40 -6 -47 0 -54Z" fill="#e11d48" />
            <path d={hull} fill="url(#lit-rod)" />
            <Ball x={0} y={-19} r={5.5} color="#38bdf8" />
            <circle cy="-19" r="6" fill="none" stroke="#475569" strokeWidth="1.8" />
            <rect x="-9" y="-9" width="18" height="29" rx="4" fill="#1e293b" stroke="#64748b" />
            <Block x={-7.5} y={18.5 - 26 * left} w={15} h={26 * left} rx={2} lit="rod" color="#f59e0b" />
          </g>
          {firing ? <Arrow x1={36} y1={122} x2={36} y2={134 + u * 10} color="#fb923c" label="u" /> : null}
          <Arrow x1={130} y1={104} x2={130} y2={104 - v * 9} color="#22c55e" label="v" />
        </Stage>
        <Graph x={[0, burn + 2]} y={[0, Math.ceil(vmax)]} series={[{ pts, color: "#22c55e" }]} xLabel={`t, ${un("s", lang)}`} yLabel={`v, ${un("kms", lang)}`} cursor={s} />
      </div>
      <Readouts
        items={[
          [L(W.mass, lang), `${fmt(mAt(s), 0, lang)} ${un("ton", lang)}`, "#f59e0b"],
          [L(W.speed, lang), `${fmt(v, 2, lang)} ${un("kms", lang)}`, "#22c55e"],
        ]}
      />
      {s >= burn ? <Note tone="good">{L(W.out, lang)}</Note> : null}
      <Controls>
        <Slider label={L(W.u, lang)} value={u} min={1} max={4} step={0.5} unit={un("kms", lang)} lang={lang} onChange={(n) => { setU(n); clock.reset(); }} />
        <Slider label={L(W.fuel, lang)} value={share} min={30} max={90} step={5} unit="%" lang={lang} onChange={(n) => { setShare(n); clock.reset(); }} />
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}
