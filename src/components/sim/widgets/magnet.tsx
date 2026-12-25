"use client";

import { useState, type ReactNode } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Choice, Controls, fmt, Note, PlayBar, Readouts, Slider, Stage, Toggle, reducedMotion, useClock, useDrag, useFrames, useSimReport } from "../kit";
import { L, t, UI, un } from "../labels";
import { Ball, Block, scatter, Shadow } from "../mech/draw";

const W = {
  bar: t("Experiment: the field of a magnet", "Փորձ․ մագնիսի դաշտը", "Опыт: поле магнита"),
  barHint: t(
    "Drag the magnet and watch the compass needles. Field lines leave the north pole and enter the south pole.",
    "Քաշի՛ր մագնիսը և հետևի՛ր կողմնացույցի սլաքներին։ Ուժագծերը դուրս են գալիս հյուսիսային բևեռից և մտնում հարավային բևեռ։",
    "Двигай магнит и следи за стрелками компасов. Линии поля выходят из северного полюса и входят в южный.",
  ),
  earth: t("The Earth is a giant magnet", "Երկիրը հսկա մագնիս է", "Земля — огромный магнит"),
  earthHint: t(
    "The compass points north because the Earth's magnetic south pole is near the geographic North Pole. Drag the compass around the planet.",
    "Կողմնացույցը ցույց է տալիս հյուսիս, որովհետև Երկրի մագնիսական հարավային բևեռը գտնվում է աշխարհագրական Հյուսիսային բևեռի մոտ։ Քաշի՛ր կողմնացույցը մոլորակի շուրջ։",
    "Компас показывает на север, потому что южный магнитный полюс Земли находится у географического Северного полюса. Перемещай компас вокруг планеты.",
  ),
  wire: t("Experiment: Oersted's discovery", "Փորձ․ Էրստեդի բացահայտումը", "Опыт: открытие Эрстеда"),
  wireHint: t(
    "A current makes a magnetic field in circles round the wire. Switch the current on and reverse it: the compass needles turn. Right-hand rule: thumb along the current, fingers curl along the field.",
    "Հոսանքը հաղորդալարի շուրջ ստեղծում է օղակաձև մագնիսական դաշտ։ Միացրո՛ւ հոսանքը և փոխի՛ր ուղղությունը․ կողմնացույցի սլաքները պտտվում են։ Աջ ձեռքի կանոն․ բութը՝ հոսանքի ուղղությամբ, մատները՝ դաշտի ուղղությամբ։",
    "Ток создаёт вокруг провода магнитное поле в виде колец. Включи ток и поменяй направление: стрелки компасов поворачиваются. Правило правой руки: большой палец по току, согнутые пальцы по полю.",
  ),
  coil: t("Experiment: build an electromagnet", "Փորձ․ պատրաստի՛ր էլեկտրամագնիս", "Опыт: собери электромагнит"),
  coilHint: t(
    "More turns, more current and an iron core make the electromagnet stronger. Count the paper clips it can lift.",
    "Ավելի շատ գալարներ, ավելի մեծ հոսանք և երկաթե միջուկ․ էլեկտրամագնիսն ուժեղանում է։ Հաշվի՛ր, քանի ամրակ է այն բարձրացնում։",
    "Больше витков, больше ток и железный сердечник — электромагнит сильнее. Считай, сколько скрепок он поднимает.",
  ),
  force: t("Experiment: the force on a current", "Փորձ․ ուժ հոսանքակիր հաղորդչի վրա", "Опыт: сила, действующая на ток"),
  forceHint: t(
    "A wire with current between the poles of a magnet is pushed sideways: F = B·I·l. Reverse the current and the force reverses too (left-hand rule).",
    "Մագնիսի բևեռների միջև հոսանքակիր հաղորդալարը հրվում է կողք․ F = B·I·l։ Փոխի՛ր հոսանքի ուղղությունը, և ուժն էլ կփոխի ուղղությունը (ձախ ձեռքի կանոն)։",
    "Провод с током между полюсами магнита отклоняется вбок: F = B·I·l. Поменяй направление тока — сила тоже поменяется (правило левой руки).",
  ),
  particle: t("Experiment: a charge in a magnetic field", "Փորձ․ լիցքը մագնիսական դաշտում", "Опыт: заряд в магнитном поле"),
  particleHint: t(
    "The Lorentz force is always at right angles to the motion, so the particle moves in a circle: r = m·v / (q·B).",
    "Լորենցի ուժը միշտ ուղղահայաց է շարժմանը, ուստի մասնիկը շարժվում է շրջանագծով․ r = m·v / (q·B)։",
    "Сила Лоренца всегда перпендикулярна движению, поэтому частица движется по окружности: r = m·v / (q·B).",
  ),
  flip: t("Turn the magnet over", "Շրջել մագնիսը", "Перевернуть магнит"),
  lines: t("Field lines", "Ուժագծեր", "Линии поля"),
  current: t("Current I", "Հոսանք I", "Ток I"),
  on: t("Current on", "Հոսանքը միացված է", "Ток включён"),
  reverse: t("Reverse the current", "Փոխել հոսանքի ուղղությունը", "Поменять направление тока"),
  turns: t("Turns", "Գալարներ", "Витков"),
  core: t("Iron core", "Երկաթե միջուկ", "Железный сердечник"),
  clips: t("Paper clips lifted", "Բարձրացված ամրակներ", "Поднято скрепок"),
  field: t("Magnetic induction B", "Մագնիսական ինդուկցիա B", "Магнитная индукция B"),
  speed: t("Speed v", "Արագություն v", "Скорость v"),
  sign: t("Charge", "Լիցք", "Заряд"),
  proton: t("proton (+)", "պրոտոն (+)", "протон (+)"),
  electron: t("electron (−)", "էլեկտրոն (−)", "электрон (−)"),
  radius: t("Radius r", "Շառավիղ r", "Радиус r"),
  geoN: t("Geographic North", "Աշխարհագրական հյուսիս", "Географический север"),
};

type V = { x: number; y: number };

/** Things with inertia on a damped spring: compass needles (`turn`: angles, pulled by the sine as in a real field) or a wire on springs. */
export function useSettle(targets: number[], turn = true, k = 70, c = 5) {
  const [now, setNow] = useState(() => targets.map((a) => ({ a, w: 0 })));
  const off = (a: number, i: number) => (turn ? Math.sin(targets[i] - a) + (Math.cos(targets[i] - a) < -0.98 ? 0.2 : 0) : targets[i] - a);
  const moving = now.some((n, i) => Math.abs(off(n.a, i)) > 0.003 || Math.abs(n.w) > 0.01);
  useFrames(moving && !reducedMotion(), (dt) => setNow((v) => v.map(({ a, w }, i) => {
    for (let s = 0; s < 4; s++) { w += ((k * off(a, i) - c * w) * dt) / 4; a += (w * dt) / 4; }
    return { a, w };
  })));
  return reducedMotion() ? targets : now.map((n) => n.a);
}

/** Dots spaced along a line and moved on by `shift`, as one path to stroke with round caps. */
export function dotsAlong(pts: V[], gap: number, shift: number) {
  let left = ((shift % gap) + gap) % gap, d = "";
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], len = Math.hypot(b.x - a.x, b.y - a.y);
    for (; left < len; left += gap) d += `M${(a.x + ((b.x - a.x) * left) / len).toFixed(1)},${(a.y + ((b.y - a.y) * left) / len).toFixed(1)}h0`;
    left -= len;
  }
  return d;
}

/** Distance run at a changing speed. */
export function useRun(speed: number) {
  const [s, setS] = useState(0);
  useFrames(speed !== 0 && !reducedMotion(), (dt) => setS((v) => v + speed * dt));
  return s;
}

/** A bar magnet from x (left end), lit from above. `n` tells which half is north. */
export function BarMagnet({ x, y, w = 88, h = 26, n }: { x: number; y: number; w?: number; h?: number; n: "left" | "right" }) {
  return (
    <g>
      <Shadow x={x + w / 2} y={y + h / 2 + 3} r={w * 0.46} />
      {[0, 1].map((i) => {
        const north = (n === "left") === !i;
        return (
          <g key={i}>
            <Block x={x + (i * w) / 2} y={y - h / 2} w={w / 2} h={h} color={north ? "#dc2626" : "#2563eb"} lit="bar" />
            <text x={x + w * (0.25 + i / 2)} y={y + 4} textAnchor="middle" className="sim-tag is-plain" fill="#fff" style={{ fontSize: 12 }}>{north ? "N" : "S"}</text>
          </g>
        );
      })}
      <rect x={x} y={y - h / 2} width={w} height={h} rx="1.5" fill="none" stroke="#1e1b4b" strokeOpacity="0.35" />
    </g>
  );
}

/** A coil of `n` turns round a lying axis; `children` lie inside it, behind the front strands. */
export function Winding({ x, y, w, n, ry, children, dots }: { x: number; y: number; w: number; n: number; ry: number; children?: ReactNode; dots?: number }) {
  // Each turn goes up at the back and comes down in front while moving one pitch to the right.
  const pitch = w / n, thick = Math.min(4.5, pitch * 0.6);
  const strand = (front: boolean) => Array.from({ length: n }, (_, i) => Array.from({ length: 13 }, (_, j) => {
    const u = i + (front ? 0.5 : 0) + j / 24;
    return { x: x + u * pitch + Math.sin(2 * Math.PI * u) * -4, y: y + ry * Math.cos(2 * Math.PI * u) };
  }));
  const draw = (front: boolean) => {
    const turns = strand(front), d = turns.map((p) => `M${p.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join("L")}`).join("");
    return (
      <>
        <path d={d} fill="none" stroke={front ? "#7c2d12" : "#5b2310"} strokeWidth={thick} strokeLinecap="round" />
        <path d={d} fill="none" stroke={front ? "#d9722b" : "#8f4318"} strokeWidth={thick * 0.68} strokeLinecap="round" />
        {front ? <path d={d} fill="none" stroke="#ffd9b0" strokeWidth={thick * 0.2} strokeLinecap="round" opacity="0.8" transform="translate(-0.6 0)" /> : null}
        {front && dots != null ? <path d={turns.map((p) => dotsAlong(p, ry * 1.4, dots)).join("")} stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" /> : null}
      </>
    );
  };
  return <g>{draw(false)}{children}{draw(true)}</g>;
}

/** The end of a cut wire: insulation, copper and the sign of the current (dir > 0: towards us). */
function WireEnd({ x, y, r, dir }: { x: number; y: number; r: number; dir: number }) {
  return (
    <g>
      <Ball x={x} y={y} r={r} color="#334155" />
      <circle cx={x} cy={y} r={r * 0.72} fill="#e08a4a" stroke="#7c2d12" strokeWidth="0.8" />
      <circle cx={x} cy={y} r={r * 0.72} fill="url(#lit-face)" />
      {dir > 0 ? <circle cx={x} cy={y} r={r * 0.24} fill="#1e1b4b" /> : dir < 0 ? <path d={`M${x - r * 0.4},${y - r * 0.4}l${r * 0.8},${r * 0.8}m0,${-r * 0.8}l${-r * 0.8},${r * 0.8}`} stroke="#1e1b4b" strokeWidth={r * 0.2} /> : null}
    </g>
  );
}

/** Field of a dipole made of two "poles" at n and s. */
function dipole(p: V, n: V, s: V) {
  let bx = 0, by = 0;
  for (const [c, q] of [[n, 1], [s, -1]] as Array<[V, number]>) {
    const dx = p.x - c.x, dy = p.y - c.y, d = Math.max(8, Math.hypot(dx, dy));
    bx += (q * dx) / d ** 3;
    by += (q * dy) / d ** 3;
  }
  return { bx, by };
}

function fieldLines(n: V, s: V, count = 12, bounds = { w: 320, h: 200 }) {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = ((i + 0.5) / count) * 2 * Math.PI;
    let x = n.x + Math.cos(a) * 6, y = n.y + Math.sin(a) * 6;
    let d = `M ${x.toFixed(1)} ${y.toFixed(1)}`;
    for (let k = 0; k < 400; k++) {
      const { bx, by } = dipole({ x, y }, n, s);
      const m = Math.hypot(bx, by) || 1, ux = bx / m, uy = by / m;
      x += ux * 3;
      y += uy * 3;
      d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
      if (k % 45 === 22) d += ` l ${(-ux * 5 - uy * 3).toFixed(1)} ${(-uy * 5 + ux * 3).toFixed(1)} M ${x.toFixed(1)} ${y.toFixed(1)} l ${(-ux * 5 + uy * 3).toFixed(1)} ${(-uy * 5 - ux * 3).toFixed(1)} M ${x.toFixed(1)} ${y.toFixed(1)}`;
      if (Math.hypot(x - s.x, y - s.y) < 5 || x < -40 || x > bounds.w + 40 || y < -40 || y > bounds.h + 40) break;
    }
    out.push(d);
  }
  return out;
}

/** A compass: brass case, dial and a needle on a pin. */
function Needle({ x, y, ang, size = 9 }: { x: number; y: number; ang: number; size?: number }) {
  const w = size * 0.27;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <circle r={size + 2.5} fill="#c9a24b" stroke="#8a6a1f" strokeWidth="0.6" />
      <circle r={size + 1} fill="#fdfdf8" stroke="#d6c08a" strokeWidth="0.5" />
      <g transform={`rotate(${((ang * 180) / Math.PI).toFixed(1)})`}>
        <path d={`M${size},0L0,${w}V${-w}Z`} fill="#dc2626" />
        <path d={`M${-size},0L0,${w}V${-w}Z`} fill="#64748b" />
        <path d={`M${size},0L0,${w}H0L${-size},0Z`} fill="#000" opacity="0.2" />
      </g>
      <circle r={size * 0.13} fill="#fcd34d" />
    </g>
  );
}

export default function Magnet({ spec, lang }: SimProps) {
  const m = spec.opts.mode ?? "bar";
  if (m === "wire") return <Wire spec={spec} lang={lang} />;
  if (m === "coil") return <Coil spec={spec} lang={lang} />;
  if (m === "force") return <Force spec={spec} lang={lang} />;
  if (m === "particle") return <Particle spec={spec} lang={lang} />;
  if (m === "earth") return <Earth spec={spec} lang={lang} />;
  return <Bar spec={spec} lang={lang} />;
}

function Bar({ spec, lang }: SimProps) {
  const [c, setC] = useState<V>({ x: 160, y: 100 });
  const [flip, setFlip] = useState(false);
  const [lines, setLines] = useState(true);
  const drag = useDrag<"m">((p) => (Math.abs(p.x - c.x) < 46 && Math.abs(p.y - c.y) < 20 ? "m" : null), (_, p) => setC({ x: Math.min(270, Math.max(50, p.x)), y: Math.min(170, Math.max(30, p.y)) }));
  const n = { x: c.x + (flip ? -30 : 30), y: c.y }, s = { x: c.x + (flip ? 30 : -30), y: c.y };
  const dial = Array.from({ length: 7 * 11 }, (_, i) => ({ x: 20 + (i % 11) * 28, y: 16 + Math.floor(i / 11) * 28 }));
  const angs = useSettle(dial.map((p) => { const { bx, by } = dipole(p, n, s); return Math.atan2(by, bx); }));
  return (
    <ArtFrame kind="experiment" title={L(W.bar, lang)} body={spec.body || L(W.barHint, lang)}>
      <Stage w={320} h={200} label={L(W.bar, lang)} svgRef={drag.ref} onPointerDown={drag.onPointerDown}>
        {lines ? fieldLines(n, s, 14).map((d, i) => <path key={i} d={d} fill="none" stroke="#a78bfa" strokeWidth="1.2" strokeLinejoin="round" />) : null}
        {dial.map(({ x, y }, i) => (Math.abs(x - c.x) < 54 && Math.abs(y - c.y) < 24 ? null : <Needle key={i} x={x} y={y} ang={angs[i]} size={7} />))}
        <g className="sim-handle"><BarMagnet x={c.x - 44} y={c.y} n={flip ? "left" : "right"} /></g>
      </Stage>
      <div className="art-chips">
        <button type="button" className="art-chip" onClick={() => setFlip(!flip)}>{L(W.flip, lang)}</button>
        <Toggle on={lines} label={L(W.lines, lang)} onChange={setLines} />
      </div>
    </ArtFrame>
  );
}

/** Coasts as [latitude, longitude], seen from above the equator at 80° W. */
const LAND = [
  [70, -160, 71, -140, 69, -115, 68, -95, 60, -94, 55, -82, 52, -79, 60, -77, 62, -72, 58, -63, 52, -56, 46, -60, 44, -66, 41, -71, 35, -76, 30, -81, 25, -80, 29, -84, 30, -90, 28, -97, 22, -98, 19, -95, 21, -90, 21, -87, 16, -88, 11, -84, 9, -79, 7, -80, 8, -83, 14, -92, 17, -101, 23, -107, 31, -113, 23, -110, 34, -120, 40, -124, 48, -124, 55, -131, 60, -146, 58, -157, 65, -166],
  [11, -73, 10, -62, 5, -52, 0, -50, -5, -35, -13, -39, -23, -42, -34, -54, -39, -62, -47, -66, -54, -68, -50, -75, -37, -73, -18, -70, -6, -81, 2, -79, 8, -77],
  [83, -35, 76, -20, 70, -23, 60, -43, 70, -54, 76, -68, 80, -65],
  [22, -84, 23, -80, 20, -74, 20, -77],
  [33, -8, 21, -17, 12, -17, 5, -9, 5, 5, 20, 5, 35, 5],
  [-74, -165, -72, -130, -73, -100, -70, -75, -64, -58, -74, -50, -72, -20, -71, 5, -80, 8, -88, 0, -88, -160, -80, -168],
].map((c) => {
  const pts: string[] = [];
  for (let i = 0; i < c.length; i += 2) {
    const la = (c[i] * Math.PI) / 180, lo = ((c[i + 1] + 80) * Math.PI) / 180;
    pts.push(`${(140 + 60 * Math.cos(la) * Math.sin(lo)).toFixed(1)},${(100 - 60 * Math.sin(la)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
});

function Earth({ spec, lang }: SimProps) {
  const [cp, setCp] = useState<V>({ x: 250, y: 60 });
  const tilt = (11 * Math.PI) / 180;
  const ce = { x: 140, y: 100 };
  // magnetic south pole sits near the geographic north (top)
  const sPole = { x: ce.x + Math.sin(tilt) * 26, y: ce.y - Math.cos(tilt) * 26 };
  const nPole = { x: ce.x - Math.sin(tilt) * 26, y: ce.y + Math.cos(tilt) * 26 };
  const drag = useDrag<"c">((p) => (Math.hypot(p.x - cp.x, p.y - cp.y) < 22 ? "c" : null), (_, p) => {
    const d = Math.hypot(p.x - ce.x, p.y - ce.y);
    if (d > 72) setCp({ x: Math.min(305, Math.max(15, p.x)), y: Math.min(185, Math.max(15, p.y)) });
  });
  const { bx, by } = dipole(cp, nPole, sPole);
  const [ang] = useSettle([Math.atan2(by, bx)]);
  return (
    <ArtFrame kind="look" title={L(W.earth, lang)} body={spec.body || L(W.earthHint, lang)}>
      <Stage w={320} h={200} label={L(W.earth, lang)} bg="#0f172a" svgRef={drag.ref} onPointerDown={drag.onPointerDown}>
        <path d={scatter(60, 0, 0, 320, 200, 7).map((p) => `M${p.x.toFixed(0)},${p.y.toFixed(0)}h0`).join("")} stroke="#fff" strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
        {fieldLines(nPole, sPole, 20).map((d, i) => <path key={i} d={d} fill="none" stroke="#a78bfa" strokeWidth="1.2" opacity="0.85" />)}
        <circle cx={ce.x} cy={ce.y} r="64" fill="#7dd3fc" opacity="0.18" />
        <circle cx={ce.x} cy={ce.y} r="60" fill="#1f6fc4" />
        {LAND.map((d, i) => <path key={i} d={d} fill={i === 2 || i === 5 ? "#eef5f7" : "#5d9a4c"} stroke="#e8d9a8" strokeWidth="0.5" strokeLinejoin="round" />)}
        <circle cx={ce.x} cy={ce.y} r="60" fill="url(#lit-ball)" opacity="0.75" />
        <line x1={ce.x} y1={ce.y - 70} x2={ce.x} y2={ce.y + 70} stroke="#fff" strokeDasharray="4 3" opacity="0.8" />
        <text x={ce.x} y={ce.y - 75} textAnchor="middle" className="sim-tag" fill="#f8fafc">{L(W.geoN, lang)}</text>
        <g transform={`rotate(11 ${ce.x} ${ce.y})`} opacity="0.88">
          <Block x={ce.x - 7} y={ce.y - 34} w={14} h={34} color="#2563eb" lit="rod" rx={2} />
          <Block x={ce.x - 7} y={ce.y} w={14} h={34} color="#dc2626" lit="rod" rx={2} />
          <text x={ce.x} y={ce.y - 16} textAnchor="middle" className="sim-tag is-plain" fill="#fff">S</text>
          <text x={ce.x} y={ce.y + 24} textAnchor="middle" className="sim-tag is-plain" fill="#fff">N</text>
        </g>
        <g className="sim-handle"><Needle x={cp.x} y={cp.y} ang={ang} size={14} /></g>
      </Stage>
      <p className="art-note">{L(UI.drag, lang)}</p>
    </ArtFrame>
  );
}

const FILINGS = scatter(620, 4, 4, 312, 192, 3);

function Wire({ spec, lang }: SimProps) {
  const [on, setOn] = useState(true);
  const [dir, setDir] = useState(1);
  const c = { x: 160, y: 100 };
  const ring = Array.from({ length: 8 }, (_, i) => (i / 8) * 2 * Math.PI);
  const angs = useSettle(ring.map((a) => (on ? a - (dir * Math.PI) / 2 : -Math.PI / 2)));
  // Iron filings lie anyhow until the current turns them along the circles; far away the field is too weak for that.
  const filings = FILINGS.map((p, i) => {
    const r = Math.hypot(p.x - c.x, p.y - c.y);
    const a = on ? Math.atan2(p.y - c.y, p.x - c.x) + Math.PI / 2 + Math.sin(i * 7.3) * Math.min(1.5, (r / 110) ** 3) : i * 2.4;
    const dx = Math.cos(a) * 3, dy = Math.sin(a) * 3;
    return `M${(p.x - dx).toFixed(1)},${(p.y - dy).toFixed(1)}l${(2 * dx).toFixed(1)},${(2 * dy).toFixed(1)}`;
  }).join("");
  return (
    <ArtFrame kind="experiment" title={L(W.wire, lang)} body={spec.body || L(W.wireHint, lang)}>
      <Stage w={320} h={200} label={L(W.wire, lang)}>
        <rect width="320" height="200" fill="#f6efe0" />
        <path d={filings} stroke="#57534e" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        {on ? [30, 55, 80].map((r) => (
          <g key={r}>
            <circle cx={c.x} cy={c.y} r={r} fill="none" stroke="#7c3aed" strokeWidth="1.5" />
            {r === 55 ? null : [0.6, 2.7, 4.8].map((a) => <path key={a} d="M-3,-4L4,0L-3,4Z" fill="#7c3aed" transform={`translate(${c.x + Math.cos(a) * r} ${c.y + Math.sin(a) * r}) rotate(${(a * 180) / Math.PI - 90 * dir})`} />)}
          </g>
        )) : null}
        {ring.map((a, i) => <Needle key={i} x={c.x + Math.cos(a) * 55} y={c.y + Math.sin(a) * 55} ang={angs[i]} size={10} />)}
        <WireEnd x={c.x} y={c.y} r={14} dir={on ? dir : 0} />
        <text x="10" y="190" className="sim-tag" fill="#1e1b4b">{on ? (dir > 0 ? "⊙ I" : "⊗ I") : "I = 0"}</text>
      </Stage>
      <div className="art-chips">
        <Toggle on={on} label={L(W.on, lang)} onChange={setOn} />
        <button type="button" className="art-chip" onClick={() => setDir(-dir)}>{L(W.reverse, lang)}</button>
      </div>
    </ArtFrame>
  );
}

const LEADS = "M96,87V168H122M194,168H224V87";

function Coil({ spec, lang }: SimProps) {
  const [n, setN] = useState(10);
  const [I, setI] = useState(1);
  const [core, setCore] = useState(false);
  const strength = n * I * (core ? 30 : 1);
  const clips = Math.min(12, Math.floor(strength / 25));
  useSimReport({ clips, current: I });
  const run = useRun(-14 * I); // electrons go from minus to plus, against the current
  const edge = core ? 238 : 226;
  return (
    <ArtFrame kind="experiment" title={L(W.coil, lang)} body={spec.body || L(W.coilHint, lang)}>
      <Stage w={320} h={200} label={L(W.coil, lang)}>
        {clips < 12 ? <Shadow x={272} y={190} r={40} /> : null}
        <rect x="0" y="189" width="320" height="11" fill="url(#mat-wood)" />
        <Shadow x={160} y={183} r={36} />
        <path d={LEADS} fill="none" stroke="#334155" strokeWidth="3.6" strokeLinejoin="round" />
        <path d={LEADS} fill="none" stroke="#e08a4a" strokeWidth="1.6" strokeLinejoin="round" />
        {I > 0 ? <path d={dotsAlong([{ x: 96, y: 87 }, { x: 96, y: 168 }, { x: 122, y: 168 }], 14, run) + dotsAlong([{ x: 198, y: 168 }, { x: 224, y: 168 }, { x: 224, y: 87 }], 14, run)} stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" /> : null}
        <Block x={122} y={156} w={16} h={26} color="#d97706" lit="bar" rx={2} />
        <Block x={136} y={156} w={58} h={26} color="#1e293b" lit="bar" rx={2} />
        <Block x={118} y={164} w={5} h={9} color="#cbd5e1" lit="bar" rx={1} />
        <text x="130" y="173" textAnchor="middle" className="sim-tag is-plain" fill="#fff">+</text>
        <text x="184" y="173" textAnchor="middle" className="sim-tag is-plain" fill="#fff">−</text>
        <Winding x={96} y={65} w={128} n={n} ry={22} dots={I > 0 ? run : undefined}>
          {core ? <><Block x={82} y={53} w={186} h={24} color="#8b98a9" lit="bar" rx={2} /><ellipse cx="268" cy="65" rx="4" ry="12" fill="#cbd5e1" /></> : null}
        </Winding>
        {I > 0 ? (
          <>
            <text x="74" y="70" textAnchor="end" className="sim-tag" fill="#2563eb" style={{ fontSize: 14 }}>S</text>
            <text x={core ? 278 : 240} y="70" className="sim-tag" fill="#e11d48" style={{ fontSize: 14 }}>N</text>
          </>
        ) : null}
        {Array.from({ length: 12 }, (_, i) => {
          const lifted = i < clips;
          const x = lifted ? edge + (i % 4) * 8 : 246 + ((i * 5) % 12) * 5, y = lifted ? 86 + Math.floor(i / 4) * 14 : 186 - (i % 3) * 3;
          return (
            <g key={i} style={{ transition: "transform 450ms ease-in", transform: `translate(${x}px, ${y}px) rotate(${lifted ? ((i * 7) % 5) * 3 - 6 : 80 + ((i * 37) % 40)}deg)` }}>
              <path d="M-1.4,-3.5V4a1.3,1.3 0 0 0 2.6,0V-6a2.2,2.2 0 0 0 -4.4,0V5a3,3 0 0 0 6,0V-4" fill="none" stroke="#475569" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M-1.4,-3.5V4a1.3,1.3 0 0 0 2.6,0V-6a2.2,2.2 0 0 0 -4.4,0V5a3,3 0 0 0 6,0V-4" fill="none" stroke="#e2e8f0" strokeWidth="0.4" strokeLinecap="round" />
            </g>
          );
        })}
      </Stage>
      <Readouts items={[[L(W.clips, lang), String(clips), "#e11d48"]]} />
      <Controls>
        <Slider label={L(W.turns, lang)} value={n} min={3} max={20} digits={0} lang={lang} onChange={setN} />
        <Slider label={L(W.current, lang)} value={I} min={0} max={3} step={0.5} unit={un("A", lang)} lang={lang} onChange={setI} />
        <div className="art-chips"><Toggle on={core} label={L(W.core, lang)} onChange={setCore} /></div>
      </Controls>
    </ArtFrame>
  );
}

function Force({ spec, lang }: SimProps) {
  const [I, setI] = useState(3);
  const [B, setB] = useState(0.5);
  const l = 0.1;
  const F = B * I * l;
  const [swing] = useSettle([F * 66], false, 90, 4); // px: the springs give way in proportion to the force
  const wy = 86 - swing;
  const spring = (x: number) => `M${x},14V18${Array.from({ length: 9 }, (_, i) => `L${x + (i % 2 ? 5 : -5)},${(20 + ((i + 0.5) * (wy - 34)) / 9).toFixed(1)}`).join("")}L${x},${(wy - 12).toFixed(1)}V${wy.toFixed(1)}`;
  return (
    <ArtFrame kind="experiment" title={L(W.force, lang)} body={spec.body || L(W.forceHint, lang)}>
      <Stage w={320} h={200} label={L(W.force, lang)}>
        <Shadow x={160} y={184} r={90} />
        {[["M66,36H110V128H160V184H92Q66,184 66,158Z", "#dc2626"], ["M254,36H210V128H160V184H228Q254,184 254,158Z", "#2563eb"]].map(([d, fill]) => <g key={fill}><path d={d} fill={fill} /><path d={d} fill="url(#lit-face)" /></g>)}
        <path d="M66,36H110M210,36H254" stroke="#fff" strokeWidth="2" opacity="0.5" />
        <rect x="104" y="37" width="6" height="91" fill="#000" opacity="0.16" />
        <rect x="210" y="37" width="6" height="91" fill="#fff" opacity="0.2" />
        <text x="87" y="88" textAnchor="middle" className="sim-tag is-plain" fill="#fff" style={{ fontSize: 16 }}>N</text>
        <text x="234" y="88" textAnchor="middle" className="sim-tag is-plain" fill="#fff" style={{ fontSize: 16 }}>S</text>
        <g opacity={0.35 + B * 0.6}>{Array.from({ length: 5 }, (_, i) => <Arrow key={i} x1={113} y1={48 + i * 17} x2={207} y2={48 + i * 17} color="#8b5cf6" width={0.8 + B} head={6} />)}</g>
        <Block x={112} y={6} w={96} h={8} color="#a16207" lit="bar" rx={2} />
        <path d={spring(128) + spring(192)} fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinejoin="round" />
        <Block x={124} y={wy - 2.5} w={72} h={5} color="#cbd5e1" lit="bar" rx={2} />
        <WireEnd x={160} y={wy} r={11} dir={I} />
        {I !== 0 ? <Arrow x1={160} y1={wy - 13 * Math.sign(I)} x2={160} y2={wy - 13 * Math.sign(I) - Math.sign(I) * (12 + Math.abs(F) * 50)} color="#059669" width={4} /> : null}
        {I !== 0 ? <text x={170} y={wy - Math.sign(I) * 26 + 4} className="sim-tag" fill="#059669" style={{ fontSize: 13 }}>F</text> : null}
      </Stage>
      <Readouts items={[["F = B·I·l", `${fmt(Math.abs(F), 2, lang)} ${un("N", lang)}`, "#059669"], ["l", `${fmt(0.1, 1, lang)} ${un("m", lang)}`]]} />
      <Controls>
        <Slider label={L(W.current, lang)} value={I} min={-5} max={5} step={0.5} unit={un("A", lang)} lang={lang} onChange={setI} />
        <Slider label={L(W.field, lang)} value={B} min={0.1} max={1} step={0.1} unit={un("T", lang)} lang={lang} onChange={setB} />
      </Controls>
    </ArtFrame>
  );
}

function Particle({ spec, lang }: SimProps) {
  const [v, setV] = useState(4);
  const [B, setB] = useState(2);
  const [q, setQ] = useState<"p" | "e">("p");
  const clock = useClock();
  const r = (v / B) * 10.5; // px
  // B points at us, so a positive charge is turned clockwise and a negative one anticlockwise.
  const sgn = q === "p" ? 1 : -1;
  const c = { x: 160, y: 100 };
  const a = (clock.t * v * 12) / r;
  const at = (b: number) => ({ x: c.x + r * Math.sin(b), y: c.y - sgn * r * Math.cos(b) });
  const { x, y } = at(a);
  const turn = Math.min(a, 2 * Math.PI);
  const trace = Array.from({ length: 61 }, (_, i) => at((turn * i) / 60)).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const vLen = 14 + v * 4, fLen = 10 + v * B * 0.9;
  const color = q === "p" ? "#e11d48" : "#2563eb";
  return (
    <ArtFrame kind="experiment" title={L(W.particle, lang)} body={spec.body || L(W.particleHint, lang)}>
      <Stage w={320} h={200} label={L(W.particle, lang)}>
        <rect width="320" height="200" fill="#f5f3ff" />
        <path d={Array.from({ length: 98 }, (_, i) => `M${16 + (i % 14) * 22},${16 + Math.floor(i / 14) * 28}h0`).join("")} stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <path d={Array.from({ length: 98 }, (_, i) => `M${12 + (i % 14) * 22},${16 + Math.floor(i / 14) * 28}a4,4 0 1 0 8,0a4,4 0 1 0 -8,0`).join("")} fill="none" stroke="#8b5cf6" strokeWidth="0.8" opacity="0.45" />
        <rect x="4" y="180" width="34" height="16" rx="4" fill="#f5f3ff" />
        <text x="8" y="192" className="sim-tag" fill="#6d28d9">B ⊙</text>
        <polyline points={trace} fill="none" stroke={color} strokeWidth="2" strokeDasharray="4 3" opacity="0.8" />
        <Arrow x1={x} y1={y} x2={x + (Math.cos(a) * vLen)} y2={y + sgn * Math.sin(a) * vLen} color="#7c3aed" width={2.4} label="v" />
        <Arrow x1={x} y1={y} x2={x - Math.sin(a) * fLen} y2={y + sgn * Math.cos(a) * fLen} color="#059669" width={2.4} label="F" />
        <Ball x={x} y={y} r={7} color={color} />
        <text x={x} y={y + 4} textAnchor="middle" className="sim-tag is-plain" fill="#fff" style={{ fontSize: 11 }}>{q === "p" ? "+" : "−"}</text>
      </Stage>
      <Readouts items={[[L(W.radius, lang), `${fmt(r / 10.5, 1, lang)}`, "#7c3aed"], ["r ∝ v / B", `${v} / ${B}`]]} />
      <Note>{q === "p" ? "F ⟂ v" : "F ⟂ v"} · {L(W.sign, lang)}: {L(q === "p" ? W.proton : W.electron, lang)}</Note>
      <Controls>
        <Choice value={q} options={[["p", L(W.proton, lang)], ["e", L(W.electron, lang)]]} onChange={(n) => { setQ(n); clock.reset(); }} />
        <Slider label={L(W.speed, lang)} value={v} min={1} max={8} digits={0} lang={lang} onChange={(n) => { setV(n); clock.reset(); }} />
        <Slider label={L(W.field, lang)} value={B} min={1} max={5} digits={0} lang={lang} onChange={(n) => { setB(n); clock.reset(); }} />
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}
