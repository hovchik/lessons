"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Controls, fmt, Note, PlayBar, Readouts, Slider, Stage, Toggle, useClock, useStepper, useSimReport } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, Shadow } from "../mech/draw";
import { bounce, Outdoors, Rope, SpinBall, Tyre } from "../physics-kit";

const W = {
  throw: t("Experiment: a body thrown at an angle", "Փորձ․ անկյան տակ նետված մարմին", "Опыт: тело, брошенное под углом"),
  throwHint: t(
    "Choose the speed and the angle and throw. Sideways the ball moves evenly, up and down it falls with g. Which angle sends it the farthest?",
    "Ընտրի՛ր արագությունը և անկյունը և նետի՛ր։ Հորիզոնական ուղղությամբ գնդակը շարժվում է հավասարաչափ, իսկ ուղղաձիգ ուղղությամբ ընկնում է g արագացմամբ։ Ո՞ր անկյան դեպքում այն կթռչի ամենահեռու։",
    "Выбери скорость и угол и брось. По горизонтали мяч движется равномерно, по вертикали падает с ускорением g. Под каким углом он улетит дальше всего?",
  ),
  circle: t("Experiment: motion in a circle", "Փորձ․ շրջանագծով շարժում", "Опыт: движение по окружности"),
  circleHint: t(
    "The speed stays the same but its direction keeps turning, so there is an acceleration towards the centre: a = v²/r. Cut the string and the ball flies off along the tangent.",
    "Արագության մեծությունը չի փոխվում, բայց ուղղությունն անընդհատ պտտվում է, ուստի կա դեպի կենտրոն ուղղված արագացում՝ a = v²/r։ Կտրի՛ր թելը, և գնդակը կթռչի շոշափողով։",
    "Модуль скорости не меняется, но её направление всё время поворачивается, поэтому есть ускорение к центру: a = v²/r. Перережь нить, и мяч полетит по касательной.",
  ),
  speed: t("Speed v₀", "Արագություն v₀", "Скорость v₀"),
  angle: t("Angle α", "Անկյուն α", "Угол α"),
  vectors: t("Show velocity parts", "Ցույց տալ արագության բաղադրիչները", "Показать составляющие скорости"),
  range: t("Range", "Թռիչքի հեռավորություն", "Дальность"),
  top: t("Highest point", "Ամենաբարձր կետ", "Наибольшая высота"),
  flight: t("Flight time", "Թռիչքի ժամանակ", "Время полёта"),
  best: t("45° gives the longest throw (without air).", "45°-ը տալիս է ամենահեռու նետումը (առանց օդի)։", "Под 45° бросок самый дальний (без воздуха)."),
  pair: t("Angles that add up to 90° (like 30° and 60°) give the same range.", "90° գումար ունեցող անկյունները (օրինակ՝ 30° և 60°) տալիս են նույն հեռավորությունը։", "Углы, дающие в сумме 90° (например, 30° и 60°), дают одинаковую дальность."),
  r: t("Radius r", "Շառավիղ r", "Радиус r"),
  v: t("Speed v", "Արագություն v", "Скорость v"),
  period: t("Period T", "Պարբերություն T", "Период T"),
  freq: t("Frequency ν", "Հաճախություն ν", "Частота ν"),
  acc: t("Centripetal a", "Կենտրոնաձիգ a", "Центростремительное a"),
  cut: t("Cut the string", "Կտրել թելը", "Перерезать нить"),
  tie: t("Tie it again", "Նորից կապել", "Привязать снова"),
};

const g = 9.8;

export default function Projectile({ spec, lang }: SimProps) {
  if (spec.opts.mode === "circle") return <Circle spec={spec} lang={lang} />;
  return <Throw spec={spec} lang={lang} />;
}

function Throw({ spec, lang }: SimProps) {
  const [v0, setV0] = useState(Number(spec.opts.v ?? 15));
  const [al, setAl] = useState(Number(spec.opts.angle ?? 30));
  const [vec, setVec] = useState(true);
  const [trails, setTrails] = useState<Array<{ a: number; v: number }>>([]);
  const a = (al * Math.PI) / 180;
  const vx = v0 * Math.cos(a), vy0 = v0 * Math.sin(a);
  const T = (2 * vy0) / g;
  // the flight is measured up to the first touch; then the ball bounces and rolls to rest
  const clock = useClock({ until: T + bounce(0, vx, vy0, g).end });
  const s = Math.min(clock.t, T);
  const x = vx * s, y = vy0 * s - (g * s * s) / 2;
  const vy = vy0 - g * s;
  const S = 290 / 56; // px per metre (the longest throw is 45 m, then it rolls)
  const X = (m: number) => 22 + m * S, Y = (m: number) => 180 - m * S;
  const curve = (vv: number, aa: number, till?: number) => {
    const r = (aa * Math.PI) / 180;
    const tt = till ?? (2 * vv * Math.sin(r)) / g;
    return Array.from({ length: 41 }, (_, k) => { const q = (k * tt) / 40; return `${X(vv * Math.cos(r) * q).toFixed(1)},${Y(vv * Math.sin(r) * q - (g * q * q) / 2).toFixed(1)}`; }).join(" ");
  };
  const range = vx * T, hmax = (vy0 * vy0) / (2 * g);
  const landed = s >= T && clock.t > 0;
  useSimReport({ landed, range, top: hmax });
  const after = landed ? bounce(clock.t - T, vx, vy0, g) : null;
  const bx = X(after ? range + after.x : x), by = Y(after ? after.y : y);
  const smoke = clock.t > 0 && clock.t < 0.9 ? clock.t / 0.9 : 0;
  const kick = clock.t ? 5 * Math.exp(-clock.t * 5) : 0; // the barrel recoils
  const mx = X(0) + 27 * Math.cos(a), my = Y(0) - 27 * Math.sin(a);
  return (
    <ArtFrame kind="experiment" title={L(W.throw, lang)} body={spec.body || L(W.throwHint, lang)}>
      <Stage w={320} h={208} label={L(W.throw, lang)}>
        <Outdoors w={320} h={208} y={185} />
        {[0, 10, 20, 30, 40, 50].map((m) => (
          <g key={m}>
            <line x1={X(m)} x2={X(m)} y1="185" y2="190" stroke="#14532d" />
            <text x={X(m)} y="201" textAnchor="middle" className="sim-tag" fill="#14532d">{m}</text>
          </g>
        ))}
        {trails.map((tr, k) => <polyline key={k} points={curve(tr.v, tr.a)} fill="none" stroke="#64748b" strokeDasharray="3 3" />)}
        <polyline points={curve(v0, al, s)} fill="none" stroke="#4f46e5" strokeWidth="2" />
        <Shadow x={bx} y={187} r={6} height={180 - by} />
        <SpinBall x={bx} y={by} r={5.5} spin={((bx - X(0)) / 5.5) * 0.35} sq={after?.sq} />
        <g transform={`translate(${X(0)} ${Y(0)}) rotate(${-al}) translate(${-kick} 0)`}>
          <path d="M-9 -6.5Q-12 0 -9 6.5L24 5V-5Z" fill="#475569" />
          <path d="M-9 -6.5Q-12 0 -9 6.5L24 5V-5Z" fill="url(#lit-bar)" />
          <Block x={22} y={-6.5} w={4} h={13} rx={1.5} lit="bar" color="#475569" />
        </g>
        <Tyre x={X(0) - 3} y={179} r={8} a={0.3} />
        {smoke ? [0, 1, 2, 3].map((k) => (
          <circle key={k} cx={mx + Math.cos(a + (k - 1.5) * 0.4) * smoke * 16} cy={my - Math.sin(a + (k - 1.5) * 0.4) * smoke * 16 - smoke * 5} r={2.5 + smoke * 6} fill="#fff" stroke="#cbd5e1" strokeWidth="0.5" opacity={0.75 * (1 - smoke)} />
        )) : null}
        {landed ? (
          <g>
            <line x1={X(range)} x2={X(range)} y1="187" y2="166" stroke="#475569" strokeWidth="1.5" />
            <path d={`M${X(range)} 166l10 3.5l-10 3.5z`} fill="#4f46e5" />
          </g>
        ) : null}
        {vec && !landed ? (
          <>
            <Arrow x1={bx} y1={by} x2={bx + vx * 2.2} y2={by} color="#059669" label="vₓ" />
            <Arrow x1={bx} y1={by} x2={bx} y2={by - vy * 2.2} color="#e11d48" />
            <text x={bx - 8} y={by - vy * 1.1 + 3} textAnchor="end" className="sim-tag" fill="#e11d48">vᵧ</text>
            <Arrow x1={bx} y1={by} x2={bx + vx * 2.2} y2={by - vy * 2.2} color="#4f46e5" width={2} />
          </>
        ) : null}
        <text x="314" y="201" textAnchor="end" className="sim-tag" fill="#14532d">{un("m", lang)}</text>
      </Stage>
      <Readouts
        items={[
          [L(W.range, lang), `${fmt(range, 1, lang)} ${un("m", lang)}`, "#4f46e5"],
          [L(W.top, lang), `${fmt(hmax, 1, lang)} ${un("m", lang)}`],
          [L(W.flight, lang), `${fmt(T, 2, lang)} ${un("s", lang)}`],
        ]}
      />
      {landed && trails.length > 0 ? <Note>{L(al === 45 ? W.best : W.pair, lang)}</Note> : null}
      <Controls>
        <Slider label={L(W.speed, lang)} value={v0} min={5} max={21} step={1} unit={un("ms", lang)} lang={lang} onChange={(n) => { setV0(n); clock.reset(); }} />
        <Slider label={L(W.angle, lang)} value={al} min={5} max={85} step={5} digits={0} unit="°" lang={lang} onChange={(n) => { if (clock.t > 0) setTrails((tr) => [...tr.slice(-4), { a: al, v: v0 }]); setAl(n); clock.reset(); }} />
      </Controls>
      <div className="art-chips"><Toggle on={vec} label={L(W.vectors, lang)} onChange={setVec} /></div>
      <PlayBar clock={clock} lang={lang} onReset={() => setTrails([])} />
    </ArtFrame>
  );
}

function Circle({ spec, lang }: SimProps) {
  const [r, setR] = useState(Number(spec.opts.r ?? 1));
  const [v, setV] = useState(Number(spec.opts.v ?? 2));
  const [cut, setCut] = useState<null | { t: number; ang: number }>(null);
  const clock = useClock({ autoplay: true });
  const S = 50; // px per metre
  const R = r * S;
  const s = clock.t;
  // the angle is summed up, so the ball does not jump when the speed is changed on the way
  const turned = useStepper(s, () => 0, (p, dt) => p + (v / r) * dt);
  const ang = cut ? cut.ang : turned;
  const cx = 160, cy = 122;
  const tx = -Math.sin(ang), ty = -Math.cos(ang);
  const d = cut ? (s - cut.t) * v * S : 0;
  const bx = cx + R * Math.cos(ang) + tx * d, by = cy - R * Math.sin(ang) + ty * d;
  const acc = (v * v) / r;
  const pull = Math.min(96, acc * 4);
  return (
    <ArtFrame kind="experiment" title={L(W.circle, lang)} body={spec.body || L(W.circleHint, lang)}>
      <Stage w={320} h={244} label={L(W.circle, lang)}>
        <rect width="320" height="244" fill="#dfe7ef" />
        <rect width="320" height="244" fill="url(#lit-face)" />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#64748b" strokeDasharray="4 4" />
        {cut ? (
          <>
            <line x1={cx + R * Math.cos(ang)} y1={cy - R * Math.sin(ang)} x2={bx} y2={by} stroke="#059669" strokeDasharray="2 4" />
            <path d={`M${cx} ${cy}q${R * 0.2} -9 ${R * 0.35} 0t${R * 0.35} 3`} fill="none" stroke="#7c5a2e" strokeWidth="1.8" />
          </>
        ) : <Rope x1={cx} y1={cy} x2={bx} y2={by} w={2} />}
        <Shadow x={cx + 2} y={cy + 4} r={7} />
        <Ball x={cx} y={cy} r={5} color="#64748b" />
        <ellipse cx={bx + 3} cy={by + 5} rx="11" ry="9" fill="url(#lit-shadow)" />
        <SpinBall x={bx} y={by} r={9} spin={-ang} />
        <Arrow x1={bx} y1={by} x2={bx + tx * v * 13} y2={by + ty * v * 13} color="#059669" label="v" />
        {cut ? null : <Arrow x1={bx} y1={by} x2={bx - Math.cos(ang) * pull} y2={by + Math.sin(ang) * pull} color="#e11d48" label="a" />}
      </Stage>
      <Readouts
        items={[
          [L(W.period, lang), `${fmt((2 * Math.PI * r) / v, 2, lang)} ${un("s", lang)}`],
          [L(W.freq, lang), `${fmt(v / (2 * Math.PI * r), 2, lang)} ${un("Hz", lang)}`],
          [L(W.acc, lang), `${fmt(acc, 1, lang)} ${un("ms2", lang)}`, "#e11d48"],
        ]}
      />
      <Controls>
        <Slider label={L(W.r, lang)} value={r} min={0.5} max={2} step={0.25} digits={2} unit={un("m", lang)} lang={lang} onChange={(n) => { setR(n); setCut(null); }} />
        <Slider label={L(W.v, lang)} value={v} min={0.5} max={4} step={0.5} unit={un("ms", lang)} lang={lang} onChange={(n) => { setV(n); setCut(null); }} />
      </Controls>
      <div className="art-row">
        <button type="button" className="art-btn is-primary" onClick={() => (cut ? setCut(null) : setCut({ t: s, ang: turned }))}>{L(cut ? W.tie : W.cut, lang)}</button>
      </div>
      <PlayBar clock={clock} lang={lang} onReset={() => setCut(null)} noSlow />
    </ArtFrame>
  );
}
