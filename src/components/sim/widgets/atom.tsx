"use client";

import { useRef, useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import { configuration, ELEMENTS, shells } from "@/lib/sim/elements";
import type { SimProps } from "../sim-block";
import { Arrow, Controls, fmt, Note, Readouts, reducedMotion, Slider, Stage, Toggle, useFrames, useLoop } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, Glow } from "../mech/draw";
import { wlColor } from "./quantum";

const W = {
  build: t("Experiment: build an atom", "Փորձ․ կառուցի՛ր ատոմ", "Опыт: собери атом"),
  buildHint: t(
    "Add protons, neutrons and electrons. The number of protons decides the element; neutrons change the isotope; extra or missing electrons make an ion.",
    "Ավելացրո՛ւ պրոտոններ, նեյտրոններ և էլեկտրոններ։ Պրոտոնների թիվը որոշում է տարրը, նեյտրոնները՝ իզոտոպը, ավելորդ կամ պակաս էլեկտրոնները դարձնում են այն իոն։",
    "Добавляй протоны, нейтроны и электроны. Число протонов определяет элемент, нейтроны — изотоп, лишние или недостающие электроны делают атом ионом.",
  ),
  shells: t("Electron shells of an atom", "Ատոմի էլեկտրոնային շերտերը", "Электронные слои атома"),
  shellsHint: t(
    "Pick an element. Electrons fill the shells from the inside out; the outer electrons decide how the element reacts.",
    "Ընտրի՛ր տարրը։ Էլեկտրոնները լցնում են շերտերը ներսից դեպի դուրս․ արտաքին էլեկտրոններն են որոշում, թե ինչպես է տարրը փոխազդում։",
    "Выбери элемент. Электроны заполняют слои изнутри наружу; внешние электроны определяют, как элемент реагирует.",
  ),
  config: t("Filling the orbitals", "Օրբիտալների լրացումը", "Заполнение орбиталей"),
  configHint: t(
    "Each box is an orbital with room for two electrons with opposite spins. Electrons go into the lowest energy level first (1s, 2s, 2p, 3s, 3p, 4s, 3d…).",
    "Ամեն վանդակ օրբիտալ է՝ հակադիր սպիններով երկու էլեկտրոնի համար։ Էլեկտրոնները նախ զբաղեցնում են ամենացածր էներգիայի մակարդակը (1s, 2s, 2p, 3s, 3p, 4s, 3d…)։",
    "Каждая клетка — орбиталь на два электрона с противоположными спинами. Электроны сначала занимают самый низкий уровень (1s, 2s, 2p, 3s, 3p, 4s, 3d…).",
  ),
  rutherford: t("Experiment: Rutherford's gold foil", "Փորձ․ Ռեզերֆորդի ոսկե թիթեղը", "Опыт: золотая фольга Резерфорда"),
  rutherfordHint: t(
    "Alpha particles fly at a thin gold foil. Almost all go straight through, a few bounce back. So the atom is mostly empty, with a tiny heavy positive nucleus.",
    "Ալֆա մասնիկները թռչում են դեպի բարակ ոսկե թիթեղը։ Համարյա բոլորն անցնում են ուղիղ, մի քանիսը հետ են թռչում։ Ուրեմն ատոմը հիմնականում դատարկ է, իսկ միջուկը՝ փոքրիկ, ծանր և դրական։",
    "Альфа-частицы летят в тонкую золотую фольгу. Почти все пролетают насквозь, немногие отскакивают назад. Значит, атом почти пустой, а ядро крошечное, тяжёлое и положительное.",
  ),
  bohr: t("Experiment: light from a hydrogen atom", "Փորձ․ ջրածնի ատոմի լույսը", "Опыт: свет атома водорода"),
  bohrHint: t(
    "Tap a higher level to excite the electron, then let it jump down. Each jump gives a photon of one exact colour: that is why atoms have line spectra.",
    "Սեղմի՛ր ավելի բարձր մակարդակի վրա՝ էլեկտրոնը գրգռելու համար, հետո թող այն ցատկի ներքև։ Ամեն ցատկը տալիս է մեկ որոշակի գույնի ֆոտոն․ այդ պատճառով ատոմներն ունեն գծային սպեկտրներ։",
    "Нажми на верхний уровень, чтобы возбудить электрон, затем дай ему перейти вниз. Каждый переход даёт фотон одного точного цвета: поэтому у атомов линейчатые спектры.",
  ),
  protons: t("Protons", "Պրոտոններ", "Протоны"),
  neutrons: t("Neutrons", "Նեյտրոններ", "Нейтроны"),
  electrons: t("Electrons", "Էլեկտրոններ", "Электроны"),
  element: t("Element", "Տարր", "Элемент"),
  massNum: t("Mass number A", "Զանգվածային թիվ A", "Массовое число A"),
  charge: t("Charge", "Լիցք", "Заряд"),
  neutral: t("neutral atom", "չեզոք ատոմ", "нейтральный атом"),
  ion: t("ion", "իոն", "ион"),
  stable: t("stable isotope", "կայուն իզոտոպ", "стабильный изотоп"),
  radio: t("radioactive isotope", "ռադիոակտիվ իզոտոպ", "радиоактивный изотоп"),
  none: t("such a nucleus falls apart at once", "այդպիսի միջուկը անմիջապես քայքայվում է", "такое ядро сразу распадается"),
  noElement: t("No protons: no element", "Պրոտոններ չկան․ տարր չկա", "Нет протонов — нет элемента"),
  z: t("Atomic number Z", "Կարգաթիվ Z", "Порядковый номер Z"),
  valence: t("Outer electrons", "Արտաքին էլեկտրոններ", "Внешних электронов"),
  fire: t("Fire alpha particles", "Արձակել ալֆա մասնիկներ", "Пустить альфа-частицы"),
  through: t("went straight through", "անցան ուղիղ", "прошли насквозь"),
  bounced: t("were deflected strongly", "ուժեղ շեղվեցին", "сильно отклонились"),
  zoom: t("Show the nuclei", "Ցույց տալ միջուկները", "Показать ядра"),
  level: t("Level", "Մակարդակ", "Уровень"),
  photon: t("Photon", "Ֆոտոն", "Фотон"),
  uv: t("ultraviolet (invisible)", "ուլտրամանուշակագույն (անտեսանելի)", "ультрафиолет (невидимый)"),
  ir: t("infrared (invisible)", "ինֆրակարմիր (անտեսանելի)", "инфракрасный (невидимый)"),
  visible: t("visible", "տեսանելի", "видимый"),
  jump: t("Jump down", "Ցատկել ներքև", "Перейти вниз"),
};

// stable mass numbers for Z = 1…20, then radioactive ones that are well known
const STABLE: Record<number, number[]> = { 1: [1, 2], 2: [3, 4], 3: [6, 7], 4: [9], 5: [10, 11], 6: [12, 13], 7: [14, 15], 8: [16, 17, 18], 9: [19], 10: [20, 21, 22], 11: [23], 12: [24, 25, 26], 13: [27], 14: [28, 29, 30], 15: [31], 16: [32, 33, 34, 36], 17: [35, 37], 18: [36, 38, 40], 19: [39, 41], 20: [40, 42, 43, 44, 46, 48] };

export default function Atom({ spec, lang }: SimProps) {
  const m = spec.opts.mode ?? "build";
  if (m === "shells") return <Shells spec={spec} lang={lang} />;
  if (m === "config") return <Config spec={spec} lang={lang} />;
  if (m === "rutherford") return <Rutherford spec={spec} lang={lang} />;
  if (m === "bohr") return <Bohr spec={spec} lang={lang} />;
  return <Build spec={spec} lang={lang} />;
}

function Counter({ label, value, set, min = 0, max, color }: { label: string; value: number; set: (n: number) => void; min?: number; max: number; color: string }) {
  return (
    <div style={{ display: "grid", gap: "0.2rem", justifyItems: "center" }}>
      <span style={{ fontSize: "0.8rem", fontWeight: 800, color }}>{label}</span>
      <span className="sim-counter">
        <button type="button" onClick={() => set(Math.max(min, value - 1))} aria-label={`${label} −`}>−</button>
        <b>{value}</b>
        <button type="button" onClick={() => set(Math.min(max, value + 1))} aria-label={`${label} +`}>+</button>
      </span>
    </div>
  );
}

function Nucleus({ p, n, cx, cy, scale = 1 }: { p: number; n: number; cx: number; cy: number; scale?: number }) {
  const total = p + n;
  const balls: Array<{ x: number; y: number; c: string }> = [];
  const r0 = 5 * scale;
  for (let i = 0; i < total; i++) {
    const a = i * 2.399963; // golden angle spiral keeps it round
    const rr = r0 * 0.9 * Math.sqrt(i);
    balls.push({ x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a), c: (i * p) % total < p ? "#e11d48" : "#94a3b8" });
  }
  // put the protons in evenly
  let pp = 0;
  balls.forEach((b, i) => { const want = Math.round(((i + 1) * p) / Math.max(1, total)); b.c = want > pp ? "#e11d48" : "#94a3b8"; if (want > pp) pp++; });
  return <g>{balls.reverse().map((b, i) => <Ball key={i} x={b.x} y={b.y} r={r0} color={b.c} />)}</g>;
}

/** Turns of each shell in one loop: the outer electrons are slower. */
const TURNS = [6, 4, 3, 2, 1, 1, 1];

function Orbits({ counts, cx, cy, spin, r0 = 34, step = 20 }: { counts: number[]; cx: number; cy: number; spin: number; r0?: number; step?: number }) {
  return (
    <g>
      {counts.map((n, k) => {
        const r = r0 + k * step;
        return (
          <g key={k}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e0e7ff" strokeWidth="9" opacity="0.6" />
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#a5b4fc" strokeWidth="1" />
            {Array.from({ length: n }, (_, i) => {
              const a = (i / n - spin * TURNS[k]) * 2 * Math.PI;
              return <Ball key={i} x={cx + r * Math.cos(a)} y={cy + r * Math.sin(a)} r={4.5} color="#2563eb" />;
            })}
          </g>
        );
      })}
    </g>
  );
}

function Build({ spec, lang }: SimProps) {
  const [p, setP] = useState(Number(spec.opts.p ?? 6));
  const [n, setN] = useState(Number(spec.opts.n ?? 6));
  const [e, setE] = useState(Number(spec.opts.e ?? 6));
  const spin = useLoop(36);
  const el = ELEMENTS[p - 1];
  const A = p + n;
  const q = p - e;
  const known = STABLE[p];
  const status = !p ? null : known?.includes(A) ? "stable" : known && Math.min(...known.map((a) => Math.abs(a - A))) <= 3 ? "radio" : "none";
  // electrons by shell 2, 8, 8 for the first 20
  const sh: number[] = [];
  let left = e;
  for (const cap of [2, 8, 8, 18]) { if (left <= 0) break; sh.push(Math.min(cap, left)); left -= cap; }
  return (
    <ArtFrame kind="experiment" title={L(W.build, lang)} body={spec.body || L(W.buildHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={240} h={240} label={L(W.build, lang)}>
          <Orbits counts={sh} cx={120} cy={120} spin={spin} r0={40} step={24} />
          <Nucleus p={p} n={n} cx={120} cy={120} scale={p + n > 24 ? 0.75 : 1} />
        </Stage>
        <div>
          {el ? (
            <div className="sim-el-card" style={{ marginTop: 0 }}>
              <div className="sim-el-big" style={{ background: "#e0e7ff" }}>
                <small>{p}</small>
                {el.sym}
                <i>{A}</i>
              </div>
              <div>
                <b style={{ fontSize: "1.1rem" }}>{el.name[lang]}{q ? <sup>{Math.abs(q) > 1 ? Math.abs(q) : ""}{q > 0 ? "+" : "−"}</sup> : null}</b>
                <p className="sim-small" style={{ fontSize: "0.85rem" }}>{el.name[lang]}-{A} · {q ? L(W.ion, lang) : L(W.neutral, lang)}</p>
              </div>
            </div>
          ) : <Note>{L(W.noElement, lang)}</Note>}
          {status ? <Note tone={status === "stable" ? "good" : "bad"}>{L(status === "stable" ? W.stable : status === "radio" ? W.radio : W.none, lang)}</Note> : null}
          <Readouts items={[[L(W.massNum, lang), String(A)], [L(W.charge, lang), q === 0 ? "0" : `${q > 0 ? "+" : "−"}${Math.abs(q)}`, q ? "#e11d48" : undefined] as [string, string, string?]].map((x) => x as [string, string, string])} />
        </div>
      </div>
      <div className="art-row" style={{ marginTop: "0.7rem", justifyContent: "space-around" }}>
        <Counter label={L(W.protons, lang)} value={p} set={setP} max={20} color="#e11d48" />
        <Counter label={L(W.neutrons, lang)} value={n} set={setN} max={30} color="#64748b" />
        <Counter label={L(W.electrons, lang)} value={e} set={setE} max={22} color="#2563eb" />
      </div>
    </ArtFrame>
  );
}

function Shells({ spec, lang }: SimProps) {
  const [z, setZ] = useState(Number(spec.opts.z ?? 11));
  const spin = useLoop(42);
  const el = ELEMENTS[z - 1];
  const sh = shells(z);
  const big = sh.length > 4;
  return (
    <ArtFrame kind="look" title={L(W.shells, lang)} body={spec.body || L(W.shellsHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={260} h={260} label={L(W.shells, lang)}>
          <Orbits counts={sh} cx={130} cy={130} spin={spin} r0={big ? 26 : 34} step={big ? 16 : 22} />
          <Ball x={130} y={130} r={14} color="#e11d48" />
          <text x="130" y="134" textAnchor="middle" className="sim-tag is-plain" fill="#fff">+{z}</text>
        </Stage>
        <div>
          <div className="sim-el-card" style={{ marginTop: 0 }}>
            <div className="sim-el-big" style={{ background: "#e0e7ff" }}><small>{z}</small>{el.sym}</div>
            <div>
              <b style={{ fontSize: "1.1rem" }}>{el.name[lang]}</b>
              <p style={{ fontSize: "0.85rem", fontWeight: 700 }}>{sh.join(", ")}</p>
            </div>
          </div>
          <Readouts items={[[L(W.valence, lang), String(sh[sh.length - 1]), "#2563eb"], [L(W.z, lang), String(z), "#e11d48"]]} />
        </div>
      </div>
      <Controls>
        <Slider label={L(W.element, lang)} value={z} min={1} max={36} digits={0} lang={lang} onChange={setZ} />
      </Controls>
    </ArtFrame>
  );
}

function Config({ spec, lang }: SimProps) {
  const [z, setZ] = useState(Number(spec.opts.z ?? 8));
  const el = ELEMENTS[z - 1];
  const conf = configuration(z);
  const boxes = (s: string) => ({ s: 1, p: 3, d: 5, f: 7 })[s[1] as "s"] ?? 1;
  return (
    <ArtFrame kind="look" title={L(W.config, lang)} body={spec.body || L(W.configHint, lang)}>
      <p style={{ fontWeight: 900, fontSize: "1.05rem" }}>
        {el.name[lang]} ({el.sym}): {conf.map(([s, n]) => <span key={s} style={{ marginRight: "0.35rem" }}>{s}<sup>{n}</sup></span>)}
      </p>
      <div style={{ display: "grid", gap: "0.45rem", marginTop: "0.6rem" }}>
        {conf.map(([s, n]) => {
          const k = boxes(s);
          // Hund's rule: one electron in each box first, then pair up
          const ups = Math.min(n, k), downs = Math.max(0, n - k);
          return (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <b style={{ width: "2.2rem", color: "#4f46e5" }}>{s}</b>
              <div style={{ display: "flex", gap: "2px" }}>
                {Array.from({ length: k }, (_, i) => (
                  <span key={i} style={{ width: "2rem", height: "2rem", border: "2px solid #c7d2fe", borderRadius: 6, display: "grid", placeItems: "center", fontWeight: 900, background: "#fff", color: "#2563eb" }}>
                    {i < ups ? "↑" : ""}{i < downs ? "↓" : ""}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <Controls>
        <Slider label={L(W.element, lang)} value={z} min={1} max={36} digits={0} lang={lang} onChange={setZ} />
      </Controls>
    </ArtFrame>
  );
}

type Alpha = { y: number; x: number; vx: number; vy: number; hit: boolean; trail: string[] };
const GOLD = [20, 60, 100, 140, 180];
function Rutherford({ spec, lang }: SimProps) {
  const [zoom, setZoom] = useState(false);
  const [stats, setStats] = useState({ through: 0, bounced: 0 });
  const alphas = useRef<Alpha[]>([]);
  const [, setTick] = useState(0);
  useFrames(true, (dt) => {
      if (!alphas.current.length) return;
      for (const a of alphas.current) {
        const near = Math.abs(a.x - 200) < 30, n = near ? 60 : 1, h = dt / n;
        for (let i = 0; i < n; i++) {
          const ny = GOLD[Math.min(4, Math.max(0, Math.round((a.y - 20) / 40)))];
          const dx = a.x - 200, dy = a.y - ny, d = Math.max(0.4, Math.hypot(dx, dy));
          // Coulomb repulsion from the nucleus; outside the atom its electrons hide the charge
          const f = d < 18 ? 5000 / d ** 3 : 0; // about 1 in 20 turns sharply, 1 in 100 comes back
          a.vx += f * dx * h;
          a.vy += f * dy * h;
          if (d > 12) { const v = Math.hypot(a.vx, a.vy) / 160; a.vx /= v; a.vy /= v; } // elastic: the speed far away is the old one
          a.x += a.vx * h;
          a.y += a.vy * h;
        }
        a.hit = !(a.vx > 0 && Math.abs(a.vy) < a.vx * 0.5);
        a.trail = [...a.trail.slice(-24), `${a.x.toFixed(1)},${a.y.toFixed(1)}`];
      }
      const gone = alphas.current.filter((a) => a.x > 330 || a.x < -10 || a.y < -10 || a.y > 210);
      if (gone.length) {
        setStats((s) => ({ through: s.through + gone.filter((a) => a.vx > 0 && Math.abs(a.vy) < a.vx * 0.5).length, bounced: s.bounced + gone.filter((a) => !(a.vx > 0 && Math.abs(a.vy) < a.vx * 0.5)).length }));
        alphas.current = alphas.current.filter((a) => !gone.includes(a));
      }
      setTick((n) => (n + 1) % 1e6);
  });
  const fire = () => {
    for (let i = 0; i < 24; i++) alphas.current.push({ x: -5 - Math.random() * 60, y: 10 + Math.random() * 180, vx: 160, vy: 0, hit: false, trail: [] });
  };
  return (
    <ArtFrame kind="experiment" title={L(W.rutherford, lang)} body={spec.body || L(W.rutherfordHint, lang)}>
      <Stage w={320} h={200} label={L(W.rutherford, lang)} bg="#0f172a">
        <Block x={194} y={0} w={12} h={200} color="#eab308" lit="rod" opacity={zoom ? 0.22 : 0.75} />
        {zoom ? GOLD.map((y) => (
          <g key={y}>
            <circle cx="200" cy={y} r="18" fill="#fde047" opacity="0.1" />
            <circle cx="200" cy={y} r="18" fill="none" stroke="#facc15" strokeDasharray="2 3" opacity="0.6" />
            <Glow x={200} y={y} r={8} />
            <Ball x={200} y={y} r={2.6} color="#f59e0b" />
          </g>
        )) : null}
        {alphas.current.map((a, i) => (
          <g key={i}>
            <polyline points={a.trail.join(" ")} fill="none" stroke={a.hit ? "#f43f5e" : "#38bdf8"} strokeWidth="1.2" opacity="0.5" />
            <Ball x={a.x} y={a.y} r={2.8} color={a.hit ? "#f43f5e" : "#38bdf8"} />
          </g>
        ))}
        <Block x={0} y={4} w={16} h={192} color="#64748b" lit="rod" rx={2} />
        <path d={GOLD.flatMap((y) => [y - 10, y, y + 10]).map((y) => `M4,${y}h12`).join("")} stroke="#0f172a" strokeWidth="3" />
      </Stage>
      <Readouts items={[[L(W.through, lang), String(stats.through), "#38bdf8"], [L(W.bounced, lang), String(stats.bounced), "#f43f5e"]]} />
      <div className="art-row" style={{ marginTop: "0.6rem" }}>
        <button type="button" className="art-btn is-primary" onClick={fire}>{L(W.fire, lang)}</button>
        <Toggle on={zoom} label={L(W.zoom, lang)} onChange={setZoom} />
      </div>
    </ArtFrame>
  );
}

const LEVELS = [1, 2, 3, 4, 5, 6];
const E = (n: number) => -13.6 / (n * n);
const orbit = (n: number) => 12 + (n - 1) * 15; // really n² times wider; drawn closer together to fit
const ARRIVE = 0.7; // seconds a photon needs to reach the atom

function Bohr({ spec, lang }: SimProps) {
  const [cur, setCur] = useState(1);
  const [lines, setLines] = useState<number[]>([]);
  const [flash, setFlash] = useState<{ nm: number; from: number; to: number } | null>(null);
  // The electron (angle, distance from the nucleus) and the photon (its angle, the time since the jump was asked for).
  const [s, setS] = useState({ ang: 0.6, r: orbit(1), n: 1, ph: null as { a: number; t: number; r: number; nm: number; out: boolean } | null });
  useFrames(!reducedMotion(), (dt) => setS((o) => {
    const ph = o.ph && o.ph.t < 2 ? { ...o.ph, t: o.ph.t + dt } : null;
    const n = ph && !ph.out && ph.t < ARRIVE ? o.n : cur;
    return { n, ph, ang: o.ang + (7 * dt) / n ** 1.5, r: o.r + (orbit(n) - o.r) * Math.min(1, dt * 22) };
  }));
  const y = (n: number) => 14.5 - (E(n) / 13.6) * 186;
  const label = (n: number) => (n > 2 ? 14 + (6 - n) * 12 : y(n));
  const jump = (to: number) => {
    if (to === cur) return;
    const nm = 1240 / Math.abs(E(cur) - E(to)), out = to < cur;
    if (out) {
      setLines((l) => (l.includes(Math.round(nm)) ? l : [...l, Math.round(nm)]));
      setFlash({ nm, from: cur, to });
    } else setFlash(null);
    setS((o) => ({ ...o, ph: { a: o.ang + (out ? 0 : (7 * ARRIVE) / o.n ** 1.5), t: 0, r: o.r, nm, out } }));
    setCur(to);
  };
  const vis = (nm: number) => (nm < 380 ? W.uv : nm > 750 ? W.ir : W.visible);
  const c = { x: 96, y: 104 };
  const ph = s.ph && (s.ph.out || s.ph.t < ARRIVE) ? s.ph : null;
  // A wave packet running away from the atom (or towards it); a longer wave is drawn longer.
  const packet = ph ? Array.from({ length: 49 }, (_, i) => {
    const u = i - 24, d = ph.r + 180 * (ph.out ? ph.t : ARRIVE - ph.t) + u;
    const v = 6 * Math.exp(-((u / 13) ** 2)) * Math.sin((2 * Math.PI * u) / Math.min(20, Math.max(4, ph.nm / 60)));
    return `${(c.x + Math.cos(ph.a) * d - Math.sin(ph.a) * v).toFixed(1)},${(c.y + Math.sin(ph.a) * d + Math.cos(ph.a) * v).toFixed(1)}`;
  }).join(" ") : "";
  const r = reducedMotion() ? orbit(cur) : s.r;
  return (
    <ArtFrame kind="experiment" title={L(W.bohr, lang)} body={spec.body || L(W.bohrHint, lang)}>
      <Stage w={320} h={240} label={L(W.bohr, lang)}>
        {LEVELS.map((n) => (
          <g key={n} onClick={() => jump(n)} style={{ cursor: "pointer" }}>
            <circle cx={c.x} cy={c.y} r={orbit(n)} fill="none" stroke="transparent" strokeWidth="14" />
            <circle cx={c.x} cy={c.y} r={orbit(n)} fill="none" stroke={n === cur ? "#4f46e5" : "#cbd5e1"} strokeWidth={n === cur ? 1.8 : 1} strokeDasharray={n === cur ? undefined : "3 3"} />
            <rect x="188" y={label(n) - 6} width="130" height="12" fill="transparent" />
            <path d={`M192,${y(n)}H228L240,${label(n)}`} fill="none" stroke={n === cur ? "#4f46e5" : "#94a3b8"} strokeWidth={n === cur ? 2.4 : 1.2} />
            <text x="243" y={label(n) + 3} className="sim-small" style={n === cur ? { fill: "#4f46e5" } : undefined}>n = {n} · {fmt(E(n), 2, lang)} {un("eV", lang)}</text>
          </g>
        ))}
        {flash ? <Arrow x1={218} y1={y(flash.from)} x2={218} y2={y(flash.to) - 1} color={wlColor(flash.nm)} width={2.2} head={7} /> : null}
        <g style={{ transition: "transform 250ms ease-in", transform: `translate(203px, ${y(s.n)}px)` }}><Ball x={0} y={0} r={5} color="#2563eb" /></g>
        <Glow x={c.x} y={c.y} r={11} opacity={0.7} />
        <Ball x={c.x} y={c.y} r={5} color="#e11d48" />
        {ph ? <polyline points={packet} fill="none" stroke={wlColor(ph.nm)} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /> : null}
        <Ball x={c.x + r * Math.cos(s.ang)} y={c.y + r * Math.sin(s.ang)} r={5} color="#2563eb" />
        <rect x="20" y="214" width="280" height="18" fill="#0f172a" rx="4" />
        {lines.map((nm) => nm >= 380 && nm <= 750 ? <g key={nm}><rect x={17 + ((nm - 380) / 370) * 280} y="214" width="9" height="18" fill={wlColor(nm)} opacity="0.3" /><rect x={20 + ((nm - 380) / 370) * 280} y="214" width="3" height="18" fill={wlColor(nm)} /></g> : null)}
      </Stage>
      {flash ? <Note>{L(W.photon, lang)}: λ = {fmt(flash.nm, 0, lang)} {un("nm", lang)} · {L(vis(flash.nm), lang)}</Note> : null}
      <div className="art-chips">
        {LEVELS.filter((n) => n < cur).map((n) => <button key={n} type="button" className="art-chip" onClick={() => jump(n)}>{L(W.jump, lang)} → n = {n}</button>)}
      </div>
    </ArtFrame>
  );
}
