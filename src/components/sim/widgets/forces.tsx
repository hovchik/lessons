"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Choice, clamp, Controls, fmt, Note, PlayBar, rad, Readouts, reducedMotion, Slider, Stage, Toggle, useClock, useFrames, useStepper, useSimReport } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, Shadow } from "../mech/draw";
import { Coil, Outdoors, Rope, Tyre, useSettle, type World } from "../physics-kit";

const W = {
  cart: t("Experiment: force, mass and acceleration", "Փորձ․ ուժ, զանգված և արագացում", "Опыт: сила, масса и ускорение"),
  cartHint: t(
    "Push the cart with a force and press Play. Then double the mass, or switch friction off and let go: without friction the cart keeps going on its own.",
    "Հրի՛ր սայլակը որոշ ուժով և սեղմի՛ր «Սկսել»։ Հետո կրկնապատկի՛ր զանգվածը կամ անջատի՛ր շփումը և բա՛ց թող․ առանց շփման սայլակը շարունակում է շարժվել ինքնուրույն։",
    "Толкни тележку силой и нажми «Пуск». Потом удвой массу или выключи трение и отпусти: без трения тележка продолжает ехать сама.",
  ),
  incline: t("Experiment: a block on a slope", "Փորձ․ չորսու թեք հարթության վրա", "Опыт: брусок на наклонной плоскости"),
  inclineHint: t(
    "Tilt the slope. Gravity splits into two parts: one presses on the slope, one pulls the block down it. When the pull beats friction, the block slides.",
    "Թեքի՛ր հարթությունը։ Ծանրության ուժը բաժանվում է երկու մասի․ մեկը սեղմում է հարթությանը, մյուսը քաշում է չորսուն ներքև։ Երբ այդ մասը գերազանցում է շփմանը, չորսուն սահում է։",
    "Наклоняй плоскость. Сила тяжести раскладывается на две части: одна прижимает брусок, другая тянет его вниз по склону. Когда она больше трения, брусок скользит.",
  ),
  resultant: t("Experiment: adding forces", "Փորձ․ ուժերի գումարում", "Опыт: сложение сил"),
  resultantHint: t(
    "Two ropes pull a ring. Change the forces and the angle between them. The resultant is the diagonal of the parallelogram.",
    "Երկու պարան քաշում են օղակը։ Փոխի՛ր ուժերը և դրանց միջև անկյունը։ Համազորը զուգահեռագծի անկյունագիծն է։",
    "Две верёвки тянут кольцо. Меняй силы и угол между ними. Равнодействующая — диагональ параллелограмма.",
  ),
  third: t("Experiment: action and reaction", "Փորձ․ ազդեցություն և հակազդեցություն", "Опыт: действие и противодействие"),
  thirdHint: t(
    "Two skaters push each other off. The forces are always equal and opposite, but the lighter skater rolls away faster.",
    "Երկու չմշկորդ հրում են իրար։ Ուժերը միշտ հավասար են և հակադիր, բայց թեթև չմշկորդը ավելի արագ է հեռանում։",
    "Два фигуриста отталкиваются друг от друга. Силы всегда равны и противоположны, но лёгкий откатывается быстрее.",
  ),
  friction: t("Experiment: friction", "Փորձ․ շփում", "Опыт: трение"),
  frictionHint: t(
    "Pull the block with the spring balance. While it stays put, friction is exactly as big as your pull. It starts sliding when you pass the maximum.",
    "Քաշի՛ր չորսուն ուժաչափով։ Քանի դեռ այն տեղում է, շփման ուժը ճիշտ հավասար է քո քաշող ուժին։ Այն սկսում է սահել, երբ անցնում ես առավելագույնը։",
    "Тяни брусок динамометром. Пока он стоит, сила трения ровно равна твоей силе. Он поедет, когда превысишь максимум.",
  ),
  gravity: t("Experiment: weight on other worlds", "Փորձ․ կշիռն այլ աշխարհներում", "Опыт: вес на других мирах"),
  gravityHint: t(
    "Your mass is the same everywhere; your weight is not. Pick a world and see the scales.",
    "Քո զանգվածն ամենուր նույնն է, իսկ կշիռը՝ ոչ։ Ընտրի՛ր աշխարհը և նայի՛ր կշեռքին։",
    "Масса везде одна и та же, а вес — нет. Выбери мир и посмотри на весы.",
  ),
  force: t("Applied force F", "Կիրառված ուժ F", "Приложенная сила F"),
  mass: t("Mass m", "Զանգված m", "Масса m"),
  frictionOn: t("Friction", "Շփում", "Трение"),
  net: t("Net force", "Համազոր ուժ", "Равнодействующая"),
  angle: t("Angle", "Անկյուն", "Угол"),
  slope: t("Slope angle", "Թեքության անկյուն", "Угол наклона"),
  mu: t("Friction coefficient μ", "Շփման գործակից μ", "Коэффициент трения μ"),
  slides: t("The block slides down.", "Չորսուն սահում է ներքև։", "Брусок соскальзывает."),
  holds: t("Friction holds the block.", "Շփումը պահում է չորսուն։", "Трение удерживает брусок."),
  m1: t("Mass of skater 1", "1-ին չմշկորդի զանգվածը", "Масса фигуриста 1"),
  m2: t("Mass of skater 2", "2-րդ չմշկորդի զանգվածը", "Масса фигуриста 2"),
  push: t("Push", "Հրել", "Оттолкнуться"),
  surface: t("Surface", "Մակերևույթ", "Поверхность"),
  ice: t("ice", "սառույց", "лёд"),
  wood: t("wood", "փայտ", "дерево"),
  rubber: t("rubber", "ռետին", "резина"),
  sand: t("sandpaper", "հղկաթուղթ", "наждак"),
  pull: t("Pull", "Քաշող ուժ", "Сила тяги"),
  frShort: t("fr", "շփ", "тр"),
  fr: t("Friction force", "Շփման ուժ", "Сила трения"),
  still: t("Static friction: the block does not move.", "Դադարի շփում․ չորսուն չի շարժվում։", "Трение покоя: брусок не движется."),
  moving: t("Sliding friction: the block moves.", "Սահքի շփում․ չորսուն շարժվում է։", "Трение скольжения: брусок движется."),
  weight: t("Weight", "Կշիռ", "Вес"),
  earth: t("Earth", "Երկիր", "Земля"),
  moon: t("Moon", "Լուսին", "Луна"),
  mars: t("Mars", "Մարս", "Марс"),
  jupiter: t("Jupiter", "Յուպիտեր", "Юпитер"),
  your: t("Your mass", "Քո զանգվածը", "Твоя масса"),
};
const U = { N: t("N", "Ն", "Н"), kg: t("kg", "կգ", "кг"), ms: t("m/s", "մ/վ", "м/с"), ms2: t("m/s²", "մ/վ²", "м/с²") };

export default function Forces({ spec, lang }: SimProps) {
  const mode = spec.opts.mode ?? "cart";
  if (mode === "incline") return <Incline spec={spec} lang={lang} />;
  if (mode === "resultant") return <Resultant spec={spec} lang={lang} />;
  if (mode === "third") return <Third spec={spec} lang={lang} />;
  if (mode === "friction") return <Friction spec={spec} lang={lang} />;
  if (mode === "gravity") return <Gravity spec={spec} lang={lang} />;
  return <Cart spec={spec} lang={lang} />;
}

function Cart({ spec, lang }: SimProps) {
  const [F, setF] = useState(20);
  const [m, setM] = useState(5);
  const [fric, setFric] = useState(true);
  const mu = 0.1, g = 10;
  const clock = useClock({ until: 12 });
  const ffr = (v: number) => (fric ? (v > 1e-6 ? mu * m * g : Math.min(F, mu * m * g)) : 0);
  const s = useStepper(clock.t, () => ({ x: 0, v: 0 }), (o, dt) => {
    const v = Math.max(0, o.v + ((F - ffr(o.v)) / m) * dt); // friction can stop the cart but not turn it back
    return { x: o.x + v * dt, v };
  });
  const fr = ffr(s.v);
  const net = F - fr;
  const a = net / m;
  // the camera rides with the cart: the ground runs back exactly as fast as the wheels roll
  const X = 104, S = 8, off = s.x * S;
  const N = L(U.N, lang);
  const side = 13 + m * 1.15;
  return (
    <ArtFrame kind="experiment" title={L(W.cart, lang)} body={spec.body || L(W.cartHint, lang)}>
      <Stage w={320} h={140} label={L(W.cart, lang)}>
        <rect width="320" height="100" fill="url(#mat-sky)" />
        <rect y="100" width="320" height="40" fill={fric ? "#c9a878" : "#cfe6f7"} />
        <rect y="100" width="320" height="40" fill="url(#lit-face)" />
        {Array.from({ length: 18 }, (_, k) => {
          const px = k * 20 - (off % 20) - 10;
          return <line key={k} x1={px} x2={px - 7} y1="101" y2="122" stroke={fric ? "#8a6a3c" : "#fff"} strokeWidth="1.4" />;
        })}
        {Array.from({ length: 6 }, (_, k) => {
          const at = Math.floor((off - X) / 80) + k; // a mark every 10 m
          return at < 0 ? null : (
            <g key={at}>
              <line x1={X + at * 80 - off} x2={X + at * 80 - off} y1="101" y2="126" stroke="#1e293b" strokeWidth="1.4" />
              <text x={X + at * 80 - off} y="136" textAnchor="middle" className="sim-axis" style={{ fill: "#1e293b" }}>{at * 10} {un("m", lang)}</text>
            </g>
          );
        })}
        <Shadow x={X} y={101} r={30} />
        <Block x={X - side * 0.7} y={82 - side} w={side * 1.4} h={side} rx={2} color="#b97f42" stroke="#7c4a21" />
        <path d={`M${X - side * 0.7} ${82 - side * 0.5}h${side * 1.4}M${X} ${82 - side}v${side}`} stroke="#7c4a21" strokeWidth="0.8" opacity="0.7" />
        <Block x={X - 28} y={81} w={56} h={10} rx={3} lit="bar" color="#4f46e5" />
        <text x={X} y="89.3" textAnchor="middle" className="sim-tag is-plain" style={{ fontSize: 8.5 }} fill="#fff">{m} {L(U.kg, lang)}</text>
        <Tyre x={X - 17} y={94} r={7} a={off / 7} />
        <Tyre x={X + 17} y={94} r={7} a={off / 7} />
        <Arrow x1={X + 28} y1={84} x2={X + 28 + F * 1.6} y2={84} color="#e11d48" label={`F ${F} ${N}`} />
        {fr > 0 ? <Arrow x1={X - 28} y1={98} x2={X - 28 - fr * 1.6} y2={98} color="#92400e" label={`${fmt(fr, 0, lang)} ${N}`} /> : null}
        <Arrow x1={X} y1={32} x2={X + net * 1.6} y2={32} color="#059669" />
        <text x={X} y="21" className="sim-tag" fill="#059669">{L(W.net, lang)} {fmt(net, 0, lang)} {N}</text>
      </Stage>
      <Readouts
        items={[
          ["a = F/m", `${fmt(a, 2, lang)} ${L(U.ms2, lang)}`, "#059669"],
          ["v", `${fmt(s.v, 1, lang)} ${L(U.ms, lang)}`, "#4f46e5"],
          ["t", `${fmt(clock.t, 1, lang)} ${un("s", lang)}`],
        ]}
      />
      <Controls>
        <Slider label={L(W.force, lang)} value={F} min={0} max={50} step={5} unit={N} digits={0} lang={lang} onChange={setF} />
        <Slider label={L(W.mass, lang)} value={m} min={1} max={20} unit={L(U.kg, lang)} digits={0} lang={lang} onChange={setM} />
        <div className="art-chips"><Toggle on={fric} label={`${L(W.frictionOn, lang)} μ = 0,1`.replace(",", lang === "en" ? "." : ",")} onChange={setFric} /></div>
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}

function Incline({ spec, lang }: SimProps) {
  const [ang, setAng] = useState(20);
  const [mu, setMu] = useState(0.4);
  const m = 2, g = 10;
  const a = rad(ang);
  const mg = m * g, par = mg * Math.sin(a), perp = mg * Math.cos(a), fmax = mu * perp;
  const slides = par > fmax + 1e-9;
  const acc = slides ? g * (Math.sin(a) - mu * Math.cos(a)) : 0;
  const way = 120, S = 40; // the block slides 120 px, 40 px to a metre
  const clock = useClock({ until: slides ? Math.min(12, Math.sqrt((2 * way) / S / acc)) : 3 });
  const along = Math.min(way, ((acc * clock.t * clock.t) / 2) * S);
  const cos = Math.cos(a), sin = Math.sin(a);
  const x0 = 50, y0 = 178, len = 205;
  const top = { x: x0 + len * cos, y: y0 - len * sin };
  const d = 156 - along; // distance from the bottom corner along the slope
  const bx = x0 + d * cos - sin * 14, by = y0 - d * sin - cos * 14; // block centre
  const fr = Math.min(par, fmax);
  const k = 2.2;
  const N = L(U.N, lang);
  return (
    <ArtFrame kind="experiment" title={L(W.incline, lang)} body={spec.body || L(W.inclineHint, lang)}>
      <Stage w={320} h={200} label={L(W.incline, lang)}>
        <rect width="320" height="200" fill="url(#mat-sky)" opacity="0.5" />
        <Block x={0} y={y0} w={320} h={22} color="#cbd5e1" />
        <polygon points={`${x0},${y0} ${top.x},${y0} ${top.x},${top.y}`} fill="#dcb482" />
        <polygon points={`${x0},${y0} ${top.x},${y0} ${top.x},${top.y}`} fill="url(#lit-face)" />
        <line x1={x0} y1={y0} x2={top.x} y2={top.y} stroke="#8a5a2b" strokeWidth="3" strokeLinecap="round" />
        <path d={`M ${x0 + 30} ${y0} A 30 30 0 0 0 ${x0 + 30 * cos} ${y0 - 30 * sin}`} fill="none" stroke="#b45309" strokeWidth="2" />
        <text x={x0 + 36} y={y0 + 14} className="sim-tag" fill="#b45309">{ang}°</text>
        <g transform={`translate(${bx} ${by}) rotate(${-ang})`}>
          <rect x="-17" y="12" width="34" height="4" fill="#000" opacity="0.25" />
          <Block x={-16} y={-14} w={32} h={28} rx={2} color="#4f46e5" stroke="#312e81" />
        </g>
        <Arrow x1={bx} y1={by} x2={bx} y2={by + mg * k} color="#1e1b4b" label="mg" />
        <Arrow x1={bx} y1={by} x2={bx - sin * perp * k} y2={by - cos * perp * k} color="#0284c7" label="N" />
        <Arrow x1={bx} y1={by} x2={bx - cos * par * k} y2={by + sin * par * k} color="#e11d48" dash="4 3" label="mg·sinα" />
        <Arrow x1={bx} y1={by} x2={bx + cos * fr * k} y2={by - sin * fr * k} color="#92400e" />
        {fr ? <text x={bx + cos * (fr * k + 6)} y={by - sin * (fr * k + 6) + 3.5} className="sim-tag" fill="#92400e">F<tspan dy="3" fontSize="7">{L(W.frShort, lang)}</tspan></text> : null}
      </Stage>
      <Readouts
        items={[
          ["mg·sinα", `${fmt(par, 1, lang)} ${N}`, "#e11d48"],
          ["μ·mg·cosα", `${fmt(fmax, 1, lang)} ${N}`, "#a16207"],
          ["a", `${fmt(acc, 2, lang)} ${L(U.ms2, lang)}`, "#059669"],
        ]}
      />
      <Note tone={slides ? "bad" : "good"}>{L(slides ? W.slides : W.holds, lang)}</Note>
      <Controls>
        <Slider label={L(W.slope, lang)} value={ang} min={0} max={60} unit="°" digits={0} lang={lang} onChange={(n) => { setAng(n); clock.reset(); }} />
        <Slider label={L(W.mu, lang)} value={mu} min={0} max={1} step={0.05} digits={2} lang={lang} onChange={(n) => { setMu(n); clock.reset(); }} />
      </Controls>
      {slides ? <PlayBar clock={clock} lang={lang} noSlow /> : null}
    </ArtFrame>
  );
}

function Resultant({ spec, lang }: SimProps) {
  const [f1, setF1] = useState(30);
  const [f2, setF2] = useState(40);
  const [ang, setAng] = useState(90);
  const k = 1.3;
  const o = { x: 114, y: 138 };
  const a2 = rad(ang), cos = Math.cos(a2), sin = Math.sin(a2);
  const p1 = { x: o.x + f1 * k, y: o.y };
  const p2 = { x: o.x + f2 * k * cos, y: o.y - f2 * k * sin };
  const r = { x: p1.x + p2.x - o.x, y: p1.y + p2.y - o.y };
  const R = Math.hypot(r.x - o.x, r.y - o.y) / k;
  useSimReport({ f1, f2, r: R });
  const N = L(U.N, lang);
  return (
    <ArtFrame kind="experiment" title={L(W.resultant, lang)} body={spec.body || L(W.resultantHint, lang)}>
      <Stage w={320} h={176} label={L(W.resultant, lang)}>
        <rect width="320" height="176" fill="#eef2f7" />
        <rect width="320" height="176" fill="url(#lit-face)" opacity="0.5" />
        <Rope x1={o.x + 9} y1={o.y} x2={320} y2={o.y} />
        <Rope x1={o.x + 9 * cos} y1={o.y - 9 * sin} x2={o.x + 330 * cos} y2={o.y - 330 * sin} />
        <polygon points={`${o.x},${o.y} ${p1.x},${p1.y} ${r.x},${r.y} ${p2.x},${p2.y}`} fill="#059669" opacity="0.08" />
        <line x1={p1.x} y1={p1.y} x2={r.x} y2={r.y} stroke="#64748b" strokeDasharray="4 3" />
        <line x1={p2.x} y1={p2.y} x2={r.x} y2={r.y} stroke="#64748b" strokeDasharray="4 3" />
        <ellipse cx={o.x + 2} cy={o.y + 4} rx="13" ry="11" fill="url(#lit-shadow)" />
        <circle cx={o.x} cy={o.y} r="9" fill="none" stroke="#64748b" strokeWidth="5" />
        <circle cx={o.x - 0.6} cy={o.y - 0.8} r="9" fill="none" stroke="#f1f5f9" strokeWidth="1.4" />
        <Arrow x1={o.x} y1={o.y} x2={p1.x} y2={p1.y} color="#e11d48" />
        <Arrow x1={o.x} y1={o.y} x2={p2.x} y2={p2.y} color="#0284c7" />
        <Arrow x1={o.x} y1={o.y} x2={r.x} y2={r.y} color="#059669" width={4} label={`R ${fmt(R, 1, lang)} ${N}`} />
        <text x={o.x + 12} y={o.y + 22} className="sim-tag" fill="#e11d48">F₁ {f1} {N}</text>
        <text x={clamp((o.x + p2.x) / 2 - sin * 14, 52, 320)} y={(o.y + p2.y) / 2 - cos * 14 + 3} textAnchor={ang < 20 ? "start" : ang > 160 ? "middle" : "end"} className="sim-tag" fill="#0284c7">F₂ {f2} {N}</text>
      </Stage>
      <Readouts items={[["R", `${fmt(R, 1, lang)} ${N}`, "#059669"], ["F₁ + F₂", `${f1 + f2} ${N}`], ["|F₁ − F₂|", `${Math.abs(f1 - f2)} ${N}`]]} />
      <Controls>
        <Slider label="F₁" value={f1} min={0} max={60} step={5} unit={N} digits={0} lang={lang} onChange={setF1} />
        <Slider label="F₂" value={f2} min={0} max={60} step={5} unit={N} digits={0} lang={lang} onChange={setF2} />
        <Slider label={L(W.angle, lang)} value={ang} min={0} max={180} step={5} unit="°" digits={0} lang={lang} onChange={setAng} />
      </Controls>
    </ArtFrame>
  );
}

function Third({ spec, lang }: SimProps) {
  const [m1, setM1] = useState(40);
  const [m2, setM2] = useState(80);
  const F = 400, push = 0.3; // newtons, seconds: an impulse of 120 N·s
  const v1 = (F * push) / m1, v2 = (F * push) / m2;
  const S = 12, fast = Math.max(v1, v2);
  // stops before the lighter skater leaves the picture
  const clock = useClock({ until: Math.min(4, push + (112 - fast * 8) / (fast * S)) });
  const pushing = clock.t > 0 && clock.t < push;
  const tt = Math.max(0, clock.t - push);
  const way = (m: number) => ((F / m) * Math.min(clock.t, push) ** 2) / 2 + ((F * push) / m) * tt; // speeds up while pushed, then glides
  const x1 = 144 - way(m1) * S, x2 = 176 + way(m2) * S;
  const N = L(U.N, lang);
  const size = (m: number) => Math.cbrt(m / 70);
  const ice = 126, hand = ice - 24 * (size(m1) + size(m2));
  const skater = (x: number, m: number, color: string, dir: number) => {
    const s = size(m);
    const sx = x + dir * 3 * s, sy = ice - 47 * s; // shoulder
    const hx = tt ? sx + dir * Math.min(Math.abs(160 - sx), 24 * s) : 160, hy = hand + Math.min(9, tt * 20);
    const ex = (sx + hx) / 2, ey = (sy + hy) / 2 + Math.sqrt(Math.max(0, (13 * s) ** 2 - ((hx - sx) ** 2 + (hy - sy) ** 2) / 4)); // elbow
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <Shadow x={x} y={ice + 3} r={14 * s} />
        <g transform={`translate(${x} ${ice}) scale(${dir * s} ${s})`} fill="none">
          <path d="M-2 -29L-3 -15L-10 -5" stroke="#1e293b" strokeWidth="7" />
          <path d="M-2 -29L6 -17L3 -5" stroke="#334155" strokeWidth="7.5" />
          <path d="M-12 -4H-6M1 -4H8" stroke="#f8fafc" strokeWidth="5" />
          <path d="M-14 0H-4M-1 0H11" stroke="#475569" strokeWidth="1.8" />
          <path d="M-1 -31L2 -46" stroke={color} strokeWidth="13" />
          <path d="M-4 -31L-1 -47" stroke="#fff" strokeWidth="2.5" opacity="0.35" />
          <path d="M3 -53V-56" stroke="#f2c39b" strokeWidth="5" />
          <Ball x={5} y={-61} r={7.5} color="#f2c39b" />
          <path d="M-3 -61A8 8 0 0 1 12.5 -64Z" fill={color} stroke={color} strokeWidth="1.5" />
        </g>
        <path d={`M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}`} fill="none" stroke={color} strokeWidth={5.5 * s} />
        <circle cx={hx} cy={hy} r={3 * s} fill="#f2c39b" />
        <text x={x} y="146" textAnchor="middle" className="sim-tag" fill={color}>{m} {L(U.kg, lang)}</text>
        {tt > 0 ? (
          <>
            <Arrow x1={x} y1={28} x2={x - dir * ((F * push) / m) * 8} y2={28} color="#059669" />
            <text x={x} y={20} textAnchor="middle" className="sim-tag" fill="#059669">{fmt((F * push) / m, 1, lang)} {L(U.ms, lang)}</text>
          </>
        ) : null}
      </g>
    );
  };
  return (
    <ArtFrame kind="experiment" title={L(W.third, lang)} body={spec.body || L(W.thirdHint, lang)}>
      <Stage w={320} h={152} label={L(W.third, lang)}>
        <rect width="320" height="112" fill="url(#mat-sky)" />
        <Block x={0} y={96} w={320} h={17} color="#f1f5f9" />
        <rect y="112" width="320" height="40" fill="#cfe8f8" />
        <rect y="112" width="320" height="40" fill="url(#lit-face)" opacity="0.6" />
        <path d="M20 132q60 -5 130 0t150 -2M60 142q80 4 190 -2" fill="none" stroke="#fff" strokeWidth="1.2" />
        {skater(x1, m1, "#e11d48", 1)}
        {skater(x2, m2, "#4f46e5", -1)}
        {pushing ? (
          <>
            <Arrow x1={x1} y1={36} x2={x1 - 40} y2={36} color="#e11d48" label={`${F} ${N}`} />
            <Arrow x1={x2} y1={36} x2={x2 + 40} y2={36} color="#4f46e5" label={`${F} ${N}`} />
          </>
        ) : null}
      </Stage>
      <Readouts items={[["F₁ = −F₂", `400 ${N}`], ["v₁ : v₂", `${fmt(v1 / v2, 2, lang)}`, "#059669"], ["m₂ : m₁", `${fmt(m2 / m1, 2, lang)}`]]} />
      <Controls>
        <Slider label={L(W.m1, lang)} value={m1} min={20} max={100} step={5} unit={L(U.kg, lang)} digits={0} lang={lang} onChange={(n) => { setM1(n); clock.reset(); }} />
        <Slider label={L(W.m2, lang)} value={m2} min={20} max={100} step={5} unit={L(U.kg, lang)} digits={0} lang={lang} onChange={(n) => { setM2(n); clock.reset(); }} />
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}

const SURFACES = { ice: [0.05, 0.03, "#dbeafe"], wood: [0.5, 0.3, "#d6b98c"], rubber: [0.9, 0.7, "#475569"], sand: [0.8, 0.6, "#a8a29e"] } as const;

function Friction({ spec, lang }: SimProps) {
  const [surf, setSurf] = useState<keyof typeof SURFACES>("wood");
  const [m, setM] = useState(2);
  const [pull, setPull] = useState(4);
  const [s, setS] = useState({ x: 0, v: 0 });
  const [mus, muk, color] = SURFACES[surf];
  const Nf = m * 10;
  const max = mus * Nf;
  // once it slides, only the smaller sliding friction holds it back, so a weaker pull can keep it going
  const moving = pull > max || s.v > 0;
  const fr = moving ? muk * Nf : pull;
  useFrames(moving && !reducedMotion(), (dt) => setS((o) => {
    const v = clamp(o.v + ((pull - fr) / m) * dt, 0, 6); // shortcut: the hand cannot run faster than 6 m/s
    return { x: o.x + v * dt, v };
  }));
  const N = L(U.N, lang);
  const ext = useSettle(pull * 0.85, 14, 0.5);
  // the camera moves with the block, the surface runs back under it
  const off = s.x * 30, bx = 92, k = 1.1;
  const pin = bx + 82, end = pin + 24 + ext; // the pointer on the rod and the far end of the case
  return (
    <ArtFrame kind="experiment" title={L(W.friction, lang)} body={spec.body || L(W.frictionHint, lang)}>
      <Stage w={320} h={140} label={L(W.friction, lang)}>
        <rect width="320" height="140" fill="#eef2f7" />
        <rect y="100" width="320" height="40" fill={color} />
        {surf === "sand" ? Array.from({ length: 60 }, (_, i) => <circle key={i} cx={((((i * 47) % 330) - off) % 330 + 330) % 330 - 5} cy={102 + ((i * 29) % 36)} r="0.9" fill={i % 2 ? "#57534e" : "#e7e5e4"} />)
          : Array.from({ length: 6 }, (_, i) => {
            const px = i * 66 - (off % 66);
            return surf === "wood" ? <path key={i} d={`M${px} 100V140M${px + 10} 112q20 -4 44 0M${px + 6} 126q26 5 50 0`} fill="none" stroke="#8a5a2b" strokeWidth="1.1" />
              : surf === "ice" ? <path key={i} d={`M${px} 120l22 -9M${px + 30} 130l18 -7`} stroke="#fff" strokeWidth="1.8" />
                : <path key={i} d={`M${px} 100v7M${px + 13} 100v7M${px + 26} 100v7M${px + 39} 100v7M${px + 52} 100v7`} stroke="#1e293b" strokeWidth="5" />;
          })}
        <rect y="100" width="320" height="40" fill="url(#lit-face)" opacity="0.7" />
        <Shadow x={bx} y={101} r={32} />
        <Block x={bx - 30} y={100 - 20 - m * 4} w={60} h={20 + m * 4} rx={3} color="#b97f42" stroke="#7c4a21" />
        <text x={bx} y={93 - m * 2} textAnchor="middle" className="sim-tag is-plain" fill="#fff">{m} {L(U.kg, lang)}</text>
        <circle cx={bx + 33} cy="88" r="3" fill="none" stroke="#475569" strokeWidth="1.6" />
        <Block x={end - 76} y={79} w={76} h={18} rx={4} lit="bar" color="#fef3c7" stroke="#d97706" />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={end - 24 - i * 5 * 0.85} x2={end - 24 - i * 5 * 0.85} y1="79.5" y2={i % 2 ? 82 : 84} stroke="#78350f" strokeWidth="0.8" />)}
        <line x1={bx + 36} x2={pin} y1="88" y2="88" stroke="#475569" strokeWidth="2.4" />
        <g transform={`translate(${end - 3} 88) rotate(90)`}><Coil x={0} y1={0} y2={end - 3 - pin} turns={7} r={4} wire={1.3} /></g>
        <line x1={pin} x2={pin} y1="80" y2="96" stroke="#e11d48" strokeWidth="1.8" />
        <circle cx={end + 5} cy="88" r="5" fill="none" stroke="#475569" strokeWidth="2.4" />
        <Arrow x1={end + 9} y1={88} x2={end + 9 + pull * k} y2={88} color="#d97706" />
        <text x={end - 38} y="71" textAnchor="middle" className="sim-tag" fill="#b45309">{fmt(pull, 1, lang)} {N}</text>
        <Arrow x1={bx - 30} y1={97} x2={bx - 30 - fr * k} y2={97} color="#7c2d12" />
        <text x={bx - 36} y="86" textAnchor="end" className="sim-tag" fill="#7c2d12">{fmt(fr, 1, lang)} {N}</text>
      </Stage>
      <Note tone={moving ? "bad" : "good"}>{L(moving ? W.moving : W.still, lang)}</Note>
      <Readouts items={[[L(W.pull, lang), `${fmt(pull, 1, lang)} ${N}`, "#d97706"], [L(W.fr, lang), `${fmt(fr, 1, lang)} ${N}`, "#a16207"], ["μ·N max", `${fmt(max, 1, lang)} ${N}`]]} />
      <Controls>
        <p className="art-ctrl-label">{L(W.surface, lang)}</p>
        <Choice value={surf} options={(Object.keys(SURFACES) as Array<keyof typeof SURFACES>).map((k) => [k, L(W[k], lang)])} onChange={setSurf} />
        <Slider label={L(W.mass, lang)} value={m} min={1} max={5} unit={L(U.kg, lang)} digits={0} lang={lang} onChange={setM} />
        <Slider label={L(W.pull, lang)} value={pull} min={0} max={40} step={0.5} unit={N} lang={lang} onChange={setPull} />
      </Controls>
    </ArtFrame>
  );
}

const WORLDS: Record<World, number> = { earth: 9.8, moon: 1.6, mars: 3.7, jupiter: 24.8 };

function Gravity({ spec, lang }: SimProps) {
  const [w, setW] = useState<World>("earth");
  const [m, setM] = useState(40);
  const g = WORLDS[w];
  const P = m * g;
  const N = L(U.N, lang);
  const needle = useSettle((P / 2500) * 270, 9, 0.35) - 135;
  const s = Math.cbrt(m / 70);
  return (
    <ArtFrame kind="experiment" title={L(W.gravity, lang)} body={spec.body || L(W.gravityHint, lang)}>
      <Stage w={320} h={174} label={L(W.gravity, lang)}>
        <Outdoors w={320} h={174} y={146} world={w} />
        <ellipse cx="150" cy="156" rx="118" ry="6" fill="url(#lit-shadow)" />
        <Block x={46} y={146} w={206} h={9} rx={3} lit="bar" color="#64748b" />
        <Block x={52} y={140} w={62} h={7} rx={2} lit="bar" color="#94a3b8" />
        <Block x={212} y={110} w={12} h={38} lit="rod" color="#64748b" />
        <g transform={`translate(83 140) scale(${s})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M-5 -36L-6 -5M5 -36L6 -5" stroke="#1e3a8a" strokeWidth="8" />
          <path d="M-10 -2H-5M5 -2H10" stroke="#e11d48" strokeWidth="5" />
          <path d="M-11 -61L-15 -46L-14 -34M11 -61L15 -46L14 -34" stroke="#d97706" strokeWidth="5.5" />
          <path d="M-9 -60Q0 -66 9 -60L8 -36H-8Z" fill="#f59e0b" stroke="#f59e0b" strokeWidth="4" />
          <path d="M-9 -60Q0 -66 9 -60L8 -36H-8Z" fill="url(#lit-rod)" />
          <circle cx="-14" cy="-32" r="3" fill="#f2c39b" /><circle cx="14" cy="-32" r="3" fill="#f2c39b" />
          <path d="M0 -65V-69" stroke="#e0a97e" strokeWidth="6" />
          <Ball x={0} y={-76} r={8.5} color="#f2c39b" />
          <path d="M-8.5 -76Q-9 -86 0 -86T8.5 -76Q4 -81 0 -81T-8.5 -76Z" fill="#5b3a1e" />
          <path d="M-3 -76v.1M3 -76v.1" stroke="#1e293b" strokeWidth="2" />
          <path d="M-2.5 -72Q0 -70.5 2.5 -72" stroke="#9f4a2f" strokeWidth="1" />
        </g>
        <text x="83" y="16" textAnchor="middle" className="sim-tag" fill="#1e1b4b">g = {fmt(g, 1, lang)} {L(U.ms2, lang)}</text>
        <g transform="translate(218 66)">
          <circle r="60" fill="#475569" /><circle r="60" fill="url(#lit-ball)" opacity="0.6" />
          <circle r="54" fill="#fff" />
          {Array.from({ length: 11 }, (_, i) => {
            const an = rad(-135 + i * 27 - 90);
            return (
              <g key={i}>
                <line x1={Math.cos(an) * 47} y1={Math.sin(an) * 47} x2={Math.cos(an) * 52} y2={Math.sin(an) * 52} stroke="#1e1b4b" />
                {i % 2 === 0 ? <text x={Math.cos(an) * 37} y={Math.sin(an) * 37 + 3} textAnchor="middle" className="sim-axis">{i * 250}</text> : null}
              </g>
            );
          })}
          <text y="26" textAnchor="middle" className="sim-tag" fill="#1e1b4b">{N}</text>
          <path d="M-9 0L0 -2.4L44 0L0 2.4Z" transform={`rotate(${needle - 90})`} fill="#e11d48" />
          <Ball x={0} y={0} r={4.5} color="#334155" />
        </g>
      </Stage>
      <Readouts items={[[L(W.your, lang), `${m} ${L(U.kg, lang)}`], [L(W.weight, lang), `${fmt(P, 0, lang)} ${N}`, "#e11d48"]]} />
      <Controls>
        <Choice value={w} options={(Object.keys(WORLDS) as Array<keyof typeof WORLDS>).map((k) => [k, L(W[k], lang)])} onChange={setW} />
        <Slider label={L(W.your, lang)} value={m} min={10} max={100} step={5} unit={L(U.kg, lang)} digits={0} lang={lang} onChange={setM} />
      </Controls>
    </ArtFrame>
  );
}
