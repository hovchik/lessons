"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Choice, Controls, fmt, Graph, Note, PlayBar, Readouts, reducedMotion, Slider, Stage, useClock, useFrames } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, Glow } from "../mech/draw";

const W = {
  photo: t("Experiment: the photoelectric effect", "Փորձ․ ֆոտոէֆեկտ", "Опыт: фотоэффект"),
  photoHint: t(
    "Shine light on a metal plate. Brighter red light still knocks out no electrons; only light with a high enough frequency does, because each electron takes the energy of one photon: hν = A + Eₖ.",
    "Լույս ուղղի՛ր մետաղե թիթեղին։ Նույնիսկ պայծառ կարմիր լույսը էլեկտրոններ դուրս չի մղում․ դա անում է միայն բավականաչափ բարձր հաճախությամբ լույսը, որովհետև ամեն էլեկտրոն ստանում է մեկ ֆոտոնի էներգիան՝ hν = A + Eₖ։",
    "Посвети на металлическую пластину. Даже яркий красный свет не выбивает электронов; это делает только свет достаточно высокой частоты, ведь каждый электрон получает энергию одного фотона: hν = A + Eₖ.",
  ),
  spectrum: t("The electromagnetic spectrum", "Էլեկտրամագնիսական սպեկտրը", "Шкала электромагнитных волн"),
  spectrumHint: t(
    "Drag along the scale. All these are the same kind of wave travelling at the speed of light; only the wavelength and the frequency change: c = λν.",
    "Շարժի՛ր սանդղակի երկայնքով։ Սրանք բոլորը նույն տեսակի ալիքներ են, որոնք տարածվում են լույսի արագությամբ․ փոխվում են միայն ալիքի երկարությունը և հաճախությունը՝ c = λν։",
    "Веди по шкале. Всё это волны одной природы, бегущие со скоростью света; меняются только длина волны и частота: c = λν.",
  ),
  lines: t("Experiment: spectra of gases", "Փորձ․ գազերի սպեկտրները", "Опыт: спектры газов"),
  linesHint: t(
    "Light from a hot solid gives a continuous rainbow. A glowing gas gives only a few bright lines, and each element has its own set, like a fingerprint.",
    "Տաք պինդ մարմնի լույսը տալիս է անընդհատ ծիածան։ Լուսարձակող գազը տալիս է միայն մի քանի պայծառ գծեր, և ամեն տարր ունի իր գծերը, ինչպես մատնահետքը։",
    "Свет раскалённого твёрдого тела даёт сплошную радугу. Светящийся газ даёт лишь несколько ярких линий, и у каждого элемента свой набор, как отпечаток пальца.",
  ),
  clock: t("Experiment: a light clock on a rocket", "Փորձ․ լուսային ժամացույց հրթիռում", "Опыт: световые часы на ракете"),
  clockHint: t(
    "A light clock ticks each time light goes up and down between two mirrors. Seen from the ground, the moving clock's light runs a longer slanted path, so the moving clock ticks slower: Δt = γ·Δt₀.",
    "Լուսային ժամացույցը «տկտկում» է ամեն անգամ, երբ լույսը գնում-գալիս է երկու հայելիների միջև։ Երկրից նայելիս շարժվող ժամացույցի լույսն անցնում է ավելի երկար թեք ճանապարհ, ուստի շարժվող ժամացույցն ավելի դանդաղ է աշխատում՝ Δt = γ·Δt₀։",
    "Световые часы «тикают» каждый раз, когда свет проходит туда и обратно между двумя зеркалами. С Земли свет в движущихся часах идёт по более длинному косому пути, поэтому движущиеся часы идут медленнее: Δt = γ·Δt₀.",
  ),
  wl: t("Wavelength λ", "Ալիքի երկարություն λ", "Длина волны λ"),
  bright: t("Brightness", "Պայծառություն", "Яркость"),
  metal: t("Metal", "Մետաղ", "Металл"),
  photonE: t("Photon energy hν", "Ֆոտոնի էներգիա hν", "Энергия фотона hν"),
  work: t("Work function A", "Ելքի աշխատանք A", "Работа выхода A"),
  ek: t("Electron energy Eₖ", "Էլեկտրոնի էներգիա Eₖ", "Энергия электрона Eₖ"),
  none: t("No electrons: the photons are too weak, however bright the light is.", "Էլեկտրոններ չկան․ ֆոտոնները շատ թույլ են, որքան էլ պայծառ լինի լույսը։", "Электронов нет: фотоны слишком слабые, как ни увеличивай яркость."),
  some: t("Electrons fly out. Brighter light gives more electrons, not faster ones.", "Էլեկտրոնները դուրս են թռչում։ Ավելի պայծառ լույսը տալիս է ավելի շատ էլեկտրոններ, ոչ թե ավելի արագ։", "Электроны вылетают. Более яркий свет даёт больше электронов, а не более быстрые."),
  graph: t("Eₖ against frequency", "Eₖ-ն ըստ հաճախության", "Eₖ от частоты"),
  f: t("Frequency ν", "Հաճախություն ν", "Частота ν"),
  use: t("Used for", "Կիրառություն", "Применение"),
  source: t("Light source", "Լույսի աղբյուր", "Источник света"),
  lamp: t("Hot lamp filament", "Լամպի տաք թել", "Нить лампы"),
  v: t("Rocket speed v", "Հրթիռի արագություն v", "Скорость ракеты v"),
  ground: t("Ground clock", "Երկրի ժամացույց", "Часы на Земле"),
  moving: t("Rocket clock", "Հրթիռի ժամացույց", "Часы на ракете"),
  ticks: t("ticks", "տիկ", "тиков"),
  gamma: t("γ = 1/√(1 − v²/c²)", "γ = 1/√(1 − v²/c²)", "γ = 1/√(1 − v²/c²)"),
};

const METALS: Record<string, { name: ReturnType<typeof t>; A: number; color: string }> = {
  cs: { name: t("Caesium", "Ցեզիում", "Цезий"), A: 1.9, color: "#d9bf6b" },
  na: { name: t("Sodium", "Նատրիում", "Натрий"), A: 2.3, color: "#cfd6de" },
  zn: { name: t("Zinc", "Ցինկ", "Цинк"), A: 4.3, color: "#94a7ba" },
  cu: { name: t("Copper", "Պղինձ", "Медь"), A: 4.7, color: "#c9743c" },
};

export function wlColor(nm: number) {
  if (nm < 380) return "#a78bfa";
  if (nm > 750) return "#7f1d1d";
  const h = nm < 440 ? 270 - ((nm - 380) / 60) * 30 : nm < 490 ? 240 - ((nm - 440) / 50) * 60 : nm < 580 ? 180 - ((nm - 490) / 90) * 120 : Math.max(0, 60 - ((nm - 580) / 60) * 60);
  return `hsl(${h.toFixed(0)} 90% ${nm > 680 ? 55 - (nm - 680) / 4 : 55}%)`;
}

export default function Quantum({ spec, lang }: SimProps) {
  const m = spec.opts.mode ?? "photo";
  if (m === "spectrum") return <Spectrum spec={spec} lang={lang} />;
  if (m === "lines") return <Lines spec={spec} lang={lang} />;
  if (m === "clock") return <LightClock spec={spec} lang={lang} />;
  return <Photo spec={spec} lang={lang} />;
}

function Photo({ spec, lang }: SimProps) {
  const [nm, setNm] = useState(Number(spec.opts.nm ?? 600));
  const [b, setB] = useState(60);
  const [metal, setMetal] = useState(spec.opts.metal && METALS[spec.opts.metal] ? spec.opts.metal : "na");
  const [s, setS] = useState({ light: 0, el: 0 });
  const E = 1240 / nm;
  const A = METALS[metal].A;
  const ek = Math.max(0, E - A);
  const n = ek > 0 ? Math.round(b / 12) : 0;
  const col = wlColor(nm);
  const speed = 26 + 60 * Math.sqrt(ek); // Eₖ = mv²/2, so the speed grows as its root
  useFrames(!reducedMotion(), (dt) => setS((o) => ({ light: o.light + dt * 90, el: o.el + dt * speed })));
  const rays = Math.max(1, Math.round(b / 12)), wave = nm / 55;
  const fx = (ev: number) => ev / 4.136; // ×10¹⁵ Hz
  const line = [[fx(A), 0], [fx(6.2), 6.2 - A]] as Array<[number, number]>;
  return (
    <ArtFrame kind="experiment" title={L(W.photo, lang)} body={spec.body || L(W.photoHint, lang)}>
      <div className="sim-layout is-split">
        <Stage w={320} h={180} label={L(W.photo, lang)} bg="#0f172a">
          <ellipse cx="190" cy="90" rx="124" ry="80" fill="#1e3a5f" opacity="0.35" stroke="#93c5fd" strokeOpacity="0.5" />
          <path d="M96,54Q120,22 170,16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.18" />
          <polygon points="44,36 150,122 214,122 60,26" fill={col} opacity={0.06 + (b / 100) * 0.3} />
          <Glow x={52} y={31} r={14 + b * 0.16} opacity={0.5} />
          <g transform="translate(36 22) rotate(37)">
            <Block x={-28} y={-9} w={30} h={18} color="#475569" lit="bar" rx={3} />
            <path d="M2,-9L16,-15V15L2,9Z" fill="#64748b" /><path d="M2,-9L16,-15V15L2,9Z" fill="url(#lit-bar)" />
            <ellipse cx="16" cy="0" rx="4" ry="15" fill={col} /><ellipse cx="16" cy="0" rx="2" ry="9" fill="#fff" opacity="0.7" />
          </g>
          {Array.from({ length: rays }, (_, k) => {
            const lane = ((k * 0.618) % 1) - 0.5, d = (s.light + (k * 150) / rays) % 150;
            // each photon is a short packet of waves on its way from the lamp to the metal
            const pts = Array.from({ length: 25 }, (_, i) => `${(i - 12).toFixed(1)},${(3.5 * Math.cos(((i - 12) / 12) * (Math.PI / 2)) * Math.sin((i * 2 * Math.PI) / wave)).toFixed(1)}`).join(" ");
            const x0 = 52 - lane * 14, y0 = 32 + lane * 18, x1 = 182 - lane * 50, y1 = 121;
            return <polyline key={k} points={pts} transform={`translate(${x0 + ((x1 - x0) * d) / 150} ${y0 + ((y1 - y0) * d) / 150}) rotate(${(Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI})`} fill="none" stroke={col} strokeWidth="1.8" strokeLinejoin="round" opacity={d > 138 ? (150 - d) / 12 : 1} />;
          })}
          <path d="M138,122l8,-7h76l-8,7z" fill={METALS[metal].color} /><path d="M138,122l8,-7h76l-8,7z" fill="#fff" opacity="0.35" />
          <Block x={138} y={122} w={76} h={12} color={METALS[metal].color} lit="bar" />
          <Block x={172} y={134} w={8} h={38} color="#64748b" lit="rod" />
          <text x="186" y="149" className="sim-tag" fill="#e2e8f0">{L(METALS[metal].name, lang)}</text>
          {Array.from({ length: n }, (_, k) => {
            const ang = -1.25 + (k % 5) * 0.27, d = (s.el + (k * 120) / n) % 120;
            return <Ball key={k} x={176 + ((k * 3) % 5 - 2) * 12 + Math.cos(ang) * d} y={117 + Math.sin(ang) * d} r={3.6} color="#38bdf8" opacity={d > 105 ? (120 - d) / 15 : 1} />;
          })}
        </Stage>
        <Graph x={[0, 1.5]} y={[0, 5]} series={[{ pts: line, color: "#38bdf8" }]} dots={[[fx(E), ek, col]]} xLabel={`ν, 10¹⁵ ${un("Hz", lang)}`} yLabel={`Eₖ, ${un("eV", lang)}`} />
      </div>
      <Readouts
        items={[
          [L(W.photonE, lang), `${fmt(E, 2, lang)} ${un("eV", lang)}`, col],
          [L(W.work, lang), `${fmt(A, 1, lang)} ${un("eV", lang)}`],
          [L(W.ek, lang), `${fmt(ek, 2, lang)} ${un("eV", lang)}`, "#38bdf8"],
        ]}
      />
      <Note tone={ek > 0 ? "good" : "bad"}>{L(ek > 0 ? W.some : W.none, lang)}</Note>
      <Controls>
        <Slider label={L(W.wl, lang)} value={nm} min={200} max={750} step={10} digits={0} unit={un("nm", lang)} lang={lang} onChange={setNm} />
        <Slider label={L(W.bright, lang)} value={b} min={10} max={100} step={10} digits={0} unit="%" lang={lang} onChange={setB} />
      </Controls>
      <Choice value={metal} options={Object.entries(METALS).map(([k, v]) => [k, `${L(v.name, lang)} · ${fmt(v.A, 1, lang)} ${un("eV", lang)}`])} onChange={setMetal} />
    </ArtFrame>
  );
}

const BANDS: Array<{ from: number; to: number; name: ReturnType<typeof t>; use: ReturnType<typeof t>; color: string }> = [
  { from: 3, to: 0, name: t("Radio waves", "Ռադիոալիքներ", "Радиоволны"), use: t("radio, TV, mobile phones", "ռադիո, հեռուստատեսություն, բջջային հեռախոս", "радио, ТВ, мобильная связь"), color: "#94a3b8" },
  { from: 0, to: -3, name: t("Microwaves", "Միկրոալիքներ", "Микроволны"), use: t("microwave ovens, Wi-Fi, radar", "միկրոալիքային վառարան, Wi-Fi, ռադար", "СВЧ-печи, Wi-Fi, радар"), color: "#64748b" },
  { from: -3, to: -6.12, name: t("Infrared", "Ինֆրակարմիր", "Инфракрасное"), use: t("heat, remote controls, night cameras", "ջերմություն, հեռակառավարման վահանակ, գիշերային տեսախցիկ", "тепло, пульты, тепловизоры"), color: "#b91c1c" },
  { from: -6.12, to: -6.42, name: t("Visible light", "Տեսանելի լույս", "Видимый свет"), use: t("our eyes, photosynthesis", "մեր աչքերը, ֆոտոսինթեզ", "наше зрение, фотосинтез"), color: "#22c55e" },
  { from: -6.42, to: -8, name: t("Ultraviolet", "Ուլտրամանուշակագույն", "Ультрафиолет"), use: t("tanning, killing germs, vitamin D", "արևայրուկ, մանրէների ոչնչացում, վիտամին D", "загар, обеззараживание, витамин D"), color: "#7c3aed" },
  { from: -8, to: -11, name: t("X-rays", "Ռենտգենյան ճառագայթներ", "Рентгеновское"), use: t("medical images, airport scanners", "բժշկական նկարներ, օդանավակայանի սկաներ", "снимки в медицине, досмотр в аэропорту"), color: "#0ea5e9" },
  { from: -11, to: -14, name: t("Gamma rays", "Գամմա ճառագայթներ", "Гамма-излучение"), use: t("cancer treatment, nuclear decay", "քաղցկեղի բուժում, միջուկային տրոհում", "лечение рака, ядерный распад"), color: "#16a34a" },
];

function Spectrum({ spec, lang }: SimProps) {
  const [lg, setLg] = useState(Number(spec.opts.log ?? -6.5));
  const X = (v: number) => 10 + ((3 - v) / 17) * 300;
  const band = BANDS.find((b) => lg <= b.from && lg >= b.to) ?? BANDS[BANDS.length - 1];
  const lambda = 10 ** lg;
  const f = 3e8 / lambda;
  const exp = (v: number) => { const e = Math.floor(Math.log10(v)); return `${fmt(v / 10 ** e, 1, lang)}·10${String(e).replace("-", "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)])}`; };
  const waveLen = Math.max(4, Math.min(120, (lg + 14) * 7));
  const [run, setRun] = useState(0); // every wave runs at the same speed, c
  useFrames(!reducedMotion(), (dt) => setRun((v) => v + 36 * dt));
  const wave = Array.from({ length: 401 }, (_, k) => `${10 + k * 0.75},${(56 + Math.sin(((k * 0.75 - run) * 2 * Math.PI) / waveLen) * 20).toFixed(1)}`).join(" ");
  const waveCol = band.color === "#22c55e" ? wlColor(lambda * 1e9) : band.color;
  return (
    <ArtFrame kind="look" title={L(W.spectrum, lang)} body={spec.body || L(W.spectrumHint, lang)}>
      <Stage w={320} h={150} label={L(W.spectrum, lang)}>
        <line x1="10" x2="310" y1="56" y2="56" stroke="#cbd5e1" strokeDasharray="4 3" />
        <polyline points={wave} fill="none" stroke={waveCol} strokeWidth="6" opacity={waveLen > 14 ? 0.18 : 0} strokeLinejoin="round" />
        <polyline points={wave} fill="none" stroke={waveCol} strokeWidth={waveLen > 14 ? 2.4 : 1.2} strokeLinejoin="round" />
        {BANDS.map((b, k) => (
          <rect key={k} x={X(b.from)} y="96" width={X(b.to) - X(b.from)} height="22" fill={b.color} opacity={b === band ? 1 : 0.45} />
        ))}
        <defs>
          <linearGradient id="vis-grad" x1="0" x2="1">
            {[750, 650, 590, 550, 490, 450, 400].map((w, k) => <stop key={w} offset={k / 6} stopColor={wlColor(w)} />)}
          </linearGradient>
        </defs>
        <rect x={X(-6.12)} y="96" width={X(-6.42) - X(-6.12)} height="22" fill="url(#vis-grad)" />
        <rect x="10" y="96" width="300" height="22" fill="url(#lit-bar)" opacity="0.6" />
        <path d={`M${X(lg)},95l-5,-8h10zM${X(lg)},119l-5,8h10z`} fill="#1e1b4b" />
        <line x1={X(lg)} x2={X(lg)} y1="92" y2="122" stroke="#1e1b4b" strokeWidth="1.6" />
        <text x="10" y="138" className="sim-axis">1 {un("km", lang)}</text>
        <text x="310" y="138" textAnchor="end" className="sim-axis">10⁻¹⁴ {un("m", lang)}</text>
        <text x="160" y="16" textAnchor="middle" className="sim-tag" fill="#1e1b4b">{L(band.name, lang)}</text>
      </Stage>
      <Readouts items={[["λ", `${exp(lambda)} ${un("m", lang)}`], ["ν", `${exp(f)} ${un("Hz", lang)}`], [L(W.use, lang), L(band.use, lang)]]} />
      <Controls>
        <Slider label={L(W.wl, lang)} value={-lg} min={-3} max={14} step={0.1} display={`${exp(lambda)} ${un("m", lang)}`} lang={lang} onChange={(v) => setLg(-v)} />
      </Controls>
      <div className="art-chips">
        {BANDS.map((b) => <button key={b.from} type="button" className={`art-chip${b === band ? " is-active" : ""}`} onClick={() => setLg((b.from + b.to) / 2)}>{L(b.name, lang)}</button>)}
      </div>
    </ArtFrame>
  );
}

const GAS_LINES: Record<string, { name: ReturnType<typeof t>; nm: number[]; glow: string }> = {
  lamp: { name: W.lamp, nm: [], glow: "#ffe2a8" },
  h: { name: t("Hydrogen", "Ջրածին", "Водород"), nm: [410, 434, 486, 656], glow: "#ff7fb0" },
  he: { name: t("Helium", "Հելիում", "Гелий"), nm: [447, 471, 492, 502, 588, 668, 707], glow: "#ffc49a" },
  na: { name: t("Sodium", "Նատրիում", "Натрий"), nm: [589, 590], glow: "#ffae1f" },
  hg: { name: t("Mercury", "Սնդիկ", "Ртуть"), nm: [405, 436, 546, 577, 579], glow: "#a9d4ff" },
  ne: { name: t("Neon", "Նեոն", "Неон"), nm: [585, 603, 607, 614, 616, 621, 626, 633, 638, 640, 650, 660, 693, 703], glow: "#ff5327" },
};

function Lines({ spec, lang }: SimProps) {
  const [g, setG] = useState(spec.opts.gas && GAS_LINES[spec.opts.gas] ? spec.opts.gas : "h");
  const X = (nm: number) => 10 + ((nm - 380) / 370) * 300;
  const gas = GAS_LINES[g];
  // Light from the tube goes through a slit and a prism; every wavelength lands on its own place of the scale.
  const rays = g === "lamp" ? Array.from({ length: 22 }, (_, i) => 385 + i * 17) : gas.nm;
  const TOP = 88;
  return (
    <ArtFrame kind="experiment" title={L(W.lines, lang)} body={spec.body || L(W.linesHint, lang)}>
      <Stage w={320} h={184} label={L(W.lines, lang)} bg="#111a2e">
        <defs>
          <linearGradient id="cont-grad" x1="0" x2="1">
            {Array.from({ length: 12 }, (_, k) => <stop key={k} offset={k / 11} stopColor={wlColor(380 + (k / 11) * 370)} />)}
          </linearGradient>
        </defs>
        <Glow x={48} y={32} r={42} opacity={0.35} />
        {g === "lamp" ? (
          <g>
            <circle cx="48" cy="30" r="17" fill="#fff3cf" opacity="0.85" />
            <path d="M40,36V28l4,-6 4,6 4,-6 4,6V36" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
            <Block x={40} y={45} w={16} h={12} color="#94a3b8" lit="rod" rx={2} />
          </g>
        ) : (
          <g>
            <rect x="14" y="20" width="68" height="24" rx="12" fill={gas.glow} opacity="0.35" />
            <rect x="20" y="26" width="56" height="12" rx="6" fill={gas.glow} />
            <rect x="24" y="29" width="48" height="4" rx="2" fill="#fff" opacity="0.7" />
            <Block x={8} y={24} w={13} h={16} color="#94a3b8" lit="bar" rx={3} />
            <Block x={75} y={24} w={13} h={16} color="#94a3b8" lit="bar" rx={3} />
          </g>
        )}
        <line x1="104" x2="160" y1="32" y2="32" stroke={gas.glow} strokeWidth="3" />
        <Block x={100} y={8} w={6} h={22} color="#64748b" lit="rod" />
        <Block x={100} y={34} w={6} h={22} color="#64748b" lit="rod" />
        {rays.map((nm) => <path key={nm} d={`M156,32L166,34L${X(nm)},${TOP}`} fill="none" stroke={wlColor(nm)} strokeWidth={g === "lamp" ? 7 : 1.6} opacity={g === "lamp" ? 0.16 : 0.75} />)}
        <path d="M161,10L180,48H142Z" fill="#bae6fd" opacity="0.4" /><path d="M161,10L180,48H142Z" fill="url(#lit-face)" stroke="#e0f2fe" strokeLinejoin="round" opacity="0.8" />
        <rect x="8" y={TOP - 2} width="304" height="64" rx="5" fill="#475569" />
        <rect x="10" y={TOP} width="300" height="60" rx="3" fill={g === "lamp" ? "url(#cont-grad)" : "#05070f"} />
        {gas.nm.map((nm) => <g key={nm}><rect x={X(nm) - 4} y={TOP} width="8" height="60" fill={wlColor(nm)} opacity="0.22" /><rect x={X(nm) - 1.3} y={TOP} width="2.6" height="60" fill={wlColor(nm)} /></g>)}
        {[400, 500, 600, 700].map((nm) => <text key={nm} x={X(nm)} y="164" textAnchor="middle" className="sim-axis">{nm}</text>)}
        <text x="310" y="177" textAnchor="end" className="sim-axis">λ, {un("nm", lang)}</text>
      </Stage>
      <Choice value={g} options={Object.entries(GAS_LINES).map(([k, v]) => [k, L(v.name, lang)])} onChange={setG} />
    </ArtFrame>
  );
}

function LightClock({ spec, lang }: SimProps) {
  const [beta, setBeta] = useState(Number(spec.opts.v ?? 0.6));
  const clock = useClock({ autoplay: true });
  const gamma = 1 / Math.sqrt(1 - beta * beta);
  const tick = 1; // proper tick time in seconds of animation
  const s = clock.t;
  const ph0 = (s / tick) % 1;
  const ph = (s / (tick * gamma)) % 1;
  const y = (q: number) => 28 + (q < 0.5 ? q * 2 : 2 - q * 2) * 60;
  // light runs at 120 px/s; in the moving clock its vertical speed is c/γ
  const c = 120;
  const half = (tick * gamma) / 2; // time from one mirror to the other, seen from the ground
  const run = (c * beta * s + 86) % 300;
  const mx = 70 + run;
  // The path of the light since the rocket came into view: a corner at every mirror.
  const since = beta ? Math.min(s, run / (c * beta)) : 0;
  const path = [`${mx},${y(ph)}`];
  for (let k = Math.floor(s / half); k >= 0 && s - k * half < since; k--) path.push(`${(mx - c * beta * (s - k * half)).toFixed(1)},${k % 2 ? 88 : 28}`);
  return (
    <ArtFrame kind="experiment" title={L(W.clock, lang)} body={spec.body || L(W.clockHint, lang)}>
      <Stage w={320} h={140} label={L(W.clock, lang)} bg="#0f172a">
        <path d="M112,14h0M150,96h0M196,10h0M238,108h0M285,20h0M306,84h0M172,50h0M262,60h0M128,66h0" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
        <Block x={0} y={112} w={106} h={28} color="#4f9a3f" />
        <Block x={16} y={20} w={5} h={92} color="#64748b" lit="rod" />
        <Block x={69} y={20} w={5} h={92} color="#64748b" lit="rod" />
        {[21, 88].map((v) => <Block key={v} x={18} y={v} w={54} h={7} color="#bfdbfe" lit="bar" rx={1.5} />)}
        <Glow x={45} y={y(ph0)} r={11} /><circle cx="45" cy={y(ph0)} r="3.5" fill="#fef9c3" />
        <text x="53" y="131" textAnchor="middle" className="sim-tag is-plain" fill="#fff">{L(W.ground, lang)}</text>
        <svg x="106" y="0" width="214" height="140" viewBox="106 0 214 140">
          <g transform={`translate(${mx} 58)`}>
            {beta > 0 ? <path d={`M-42,-13Q${-58 - 30 * beta - 4 * Math.sin(s * 40)},0 -42,13Z`} fill="#fb923c" /> : null}
            {beta > 0 ? <path d={`M-42,-7Q${-48 - 16 * beta - 3 * Math.sin(s * 40)},0 -42,7Z`} fill="#fef3c7" /> : null}
            <path d="M-30,-40L-44,-54V-30ZM-30,40L-44,54V30Z" fill="#dc2626" />
            <path d="M-42,-42H22Q50,-24 60,0Q50,24 22,42H-42Z" fill="#cbd5e1" /><path d="M-42,-42H22Q50,-24 60,0Q50,24 22,42H-42Z" fill="url(#lit-bar)" opacity="0.8" />
            <path d="M34,-34Q52,-20 60,0Q52,20 34,34Z" fill="#dc2626" />
            <rect x="-30" y="-38" width="60" height="76" rx="4" fill="#0f172a" stroke="#64748b" />
            {[-37, 30].map((v) => <Block key={v} x={-27} y={v} w={54} h={7} color="#a5b4fc" lit="bar" rx={1.5} />)}
          </g>
          <polyline points={path.join(" ")} fill="none" stroke="#fde047" strokeWidth="1.6" strokeDasharray="3 3" />
          <Glow x={mx} y={y(ph)} r={11} /><circle cx={mx} cy={y(ph)} r="3.5" fill="#fef9c3" />
        </svg>
        <text x="213" y="131" textAnchor="middle" className="sim-tag is-plain" fill="#c7d2fe">{L(W.moving, lang)}</text>
      </Stage>
      <Readouts
        items={[
          ["γ", fmt(gamma, 2, lang), "#4f46e5"],
          [L(W.ground, lang), `${Math.floor(s / tick)} ${L(W.ticks, lang)}`],
          [L(W.moving, lang), `${Math.floor(s / (tick * gamma))} ${L(W.ticks, lang)}`, "#4f46e5"],
        ]}
      />
      <Controls>
        <Slider label={L(W.v, lang)} value={beta} min={0} max={0.99} step={0.01} display={`${fmt(beta, 2, lang)}c`} lang={lang} onChange={(v) => { setBeta(v); clock.reset(); clock.setPlaying(true); }} />
      </Controls>
      <PlayBar clock={clock} lang={lang} />
    </ArtFrame>
  );
}
