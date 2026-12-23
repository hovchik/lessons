"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Choice, Controls, fmt, Graph, Note, Readouts, Slider, Stage, Toggle, reducedMotion, useFrames } from "../kit";
import { L, t, un } from "../labels";
import { Ball, Block, scatter, Shadow } from "../mech/draw";

const W = {
  transverse: t("Experiment: a wave on a rope", "Փորձ․ ալիքը պարանի վրա", "Опыт: волна на верёвке"),
  transverseHint: t(
    "Each point of the rope only moves up and down; the wave runs along. Watch the red point. One wavelength λ passes in one period T: v = λ/T = λ·ν.",
    "Պարանի ամեն կետ միայն վեր ու վար է շարժվում, իսկ ալիքը վազում է առաջ։ Հետևի՛ր կարմիր կետին։ Մեկ պարբերությունում անցնում է մեկ ալիքի երկարություն λ․ v = λ/T = λ·ν։",
    "Каждая точка верёвки только движется вверх-вниз, а волна бежит вперёд. Следи за красной точкой. За один период T волна проходит одну длину λ: v = λ/T = λ·ν.",
  ),
  longitudinal: t("Experiment: a sound wave in air", "Փորձ․ ձայնային ալիքը օդում", "Опыт: звуковая волна в воздухе"),
  longitudinalHint: t(
    "In a longitudinal wave the particles swing back and forth along the direction of the wave, making squeezes and stretches.",
    "Երկայնական ալիքում մասնիկները տատանվում են ալիքի ուղղությամբ՝ առաջ ու հետ, առաջացնելով խտացումներ և նոսրացումներ։",
    "В продольной волне частицы колеблются вдоль направления волны, образуя сгущения и разрежения.",
  ),
  sound: t("Experiment: pitch and loudness", "Փորձ․ ձայնի բարձրություն և ուժգնություն", "Опыт: высота и громкость звука"),
  soundHint: t(
    "Higher frequency means a higher note; bigger amplitude means a louder sound. Switch the sound on and listen.",
    "Ավելի մեծ հաճախություն՝ ավելի բարձր տոն, ավելի մեծ ամպլիտուդ՝ ավելի ուժեղ ձայն։ Միացրո՛ւ ձայնը և լսի՛ր։",
    "Больше частота — выше звук, больше амплитуда — громче. Включи звук и послушай.",
  ),
  interference: t("Experiment: two sources interfere", "Փորձ․ երկու աղբյուրի ինտերֆերենցը", "Опыт: интерференция двух источников"),
  interferenceHint: t(
    "Where crest meets crest the waves add up (bright); where crest meets trough they cancel (dark lines). Move the sources apart or change the wavelength.",
    "Որտեղ կատարը հանդիպում է կատարին, ալիքները գումարվում են (պայծառ), որտեղ կատարը հանդիպում է փոսին, մարում են (մութ գծեր)։ Հեռացրո՛ւ աղբյուրները կամ փոխի՛ր ալիքի երկարությունը։",
    "Где гребень встречает гребень, волны складываются (светло); где гребень встречает впадину — гасят друг друга (тёмные линии). Раздвинь источники или поменяй длину волны.",
  ),
  slits: t("Experiment: Young's double slit", "Փորձ․ Յունգի երկու ճեղքը", "Опыт: две щели Юнга"),
  slitsHint: t(
    "Light through two narrow slits gives stripes on the screen. Red light (longer waves) makes wider stripes than blue: Δx = λ·L/d.",
    "Երկու նեղ ճեղքերով անցած լույսը էկրանին տալիս է շերտեր։ Կարմիր լույսը (երկար ալիքներ) տալիս է ավելի լայն շերտեր, քան կապույտը․ Δx = λ·L/d։",
    "Свет через две узкие щели даёт на экране полосы. Красный свет (длинные волны) даёт более широкие полосы, чем синий: Δx = λ·L/d.",
  ),
  am: t("Experiment: carrying a voice on a radio wave", "Փորձ․ ձայնը ռադիոալիքի վրա", "Опыт: голос на радиоволне"),
  amHint: t(
    "A fast carrier wave is shaped by the slow sound signal. In AM the height of the carrier changes, in FM its frequency changes.",
    "Արագ կրող ալիքը ձևավորվում է դանդաղ ձայնային ազդանշանով։ AM-ում փոխվում է կրողի բարձրությունը, FM-ում՝ հաճախությունը։",
    "Быструю несущую волну «лепит» медленный звуковой сигнал. При АМ меняется высота несущей, при ЧМ — её частота.",
  ),
  amp: t("Amplitude", "Ամպլիտուդ", "Амплитуда"),
  freq: t("Frequency ν", "Հաճախություն ν", "Частота ν"),
  lambda: t("Wavelength λ", "Ալիքի երկարություն λ", "Длина волны λ"),
  speed: t("Speed v", "Արագություն v", "Скорость v"),
  period: t("Period T", "Պարբերություն T", "Период T"),
  listen: t("Listen", "Լսել", "Слушать"),
  mute: t("Mute", "Անջատել ձայնը", "Выключить звук"),
  sep: t("Distance between the sources", "Աղբյուրների միջև հեռավորությունը", "Расстояние между источниками"),
  slitSep: t("Slit separation d", "Ճեղքերի հեռավորություն d", "Расстояние между щелями d"),
  colour: t("Colour of the light", "Լույսի գույնը", "Цвет света"),
  fringe: t("Stripe spacing Δx", "Շերտերի միջև հեռավորություն Δx", "Расстояние между полосами Δx"),
  signal: t("sound signal", "ձայնային ազդանշան", "звуковой сигнал"),
  carrier: t("carrier", "կրող ալիք", "несущая"),
  hear: t("Human hearing: about 20 Hz to 20 000 Hz.", "Մարդու լսողությունը․ մոտ 20 Հց-ից 20 000 Հց։", "Человек слышит примерно от 20 Гц до 20 000 Гц."),
};

/** Phase in radians, added up frame by frame so that a new frequency carries on without a jump. */
function usePhase(nu: number) {
  const [ph, setPh] = useState(0);
  useFrames(!reducedMotion(), (dt) => setPh((v) => v + 2 * Math.PI * nu * dt));
  return ph;
}

/** A stage whose background is painted pixel by pixel on a canvas lying under the svg. */
function PixelStage({ w, h, res, label, paint, children }: { w: number; h: number; res: number; label: string; paint: (px: Uint8ClampedArray) => void; children: ReactNode }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const img = useRef<ImageData | null>(null);
  useEffect(() => {
    const c = ref.current?.getContext("2d");
    if (!c) return;
    img.current ??= c.createImageData(w * res, h * res);
    paint(img.current.data);
    c.putImageData(img.current, 0, 0);
  });
  return (
    <div style={{ display: "grid" }}>
      <canvas ref={ref} width={w * res} height={h * res} aria-hidden="true" style={{ gridArea: "1/1", width: "100%", height: "100%", maxWidth: `${((w / h) * 20).toFixed(2)}rem`, marginInline: "auto", borderRadius: "var(--radius)" }} />
      <div style={{ gridArea: "1/1", minWidth: 0 }}>
        <Stage w={w} h={h} label={label} bg="#0000">{children}</Stage>
      </div>
    </div>
  );
}

export default function Wave({ spec, lang }: SimProps) {
  const m = spec.opts.mode ?? "transverse";
  if (m === "longitudinal") return <Longitudinal spec={spec} lang={lang} />;
  if (m === "sound") return <Sound spec={spec} lang={lang} />;
  if (m === "interference") return <Interference spec={spec} lang={lang} />;
  if (m === "slits") return <Slits spec={spec} lang={lang} />;
  if (m === "am") return <Modulation spec={spec} lang={lang} />;
  return <Transverse spec={spec} lang={lang} />;
}

function Transverse({ spec, lang }: SimProps) {
  const [A, setA] = useState(25);
  const [nu, setNu] = useState(0.5);
  const v = 60; // px per second, shown as 0.6 m/s
  const ph = usePhase(nu);
  const lam = v / nu;
  const y = (x: number) => 95 - A * Math.sin(ph - (2 * Math.PI * (x - 30)) / lam);
  const rope = Array.from({ length: 146 }, (_, i) => `${30 + i * 2},${y(30 + i * 2).toFixed(1)}`).join(" ");
  const red = 160;
  return (
    <ArtFrame kind="experiment" title={L(W.transverse, lang)} body={spec.body || L(W.transverseHint, lang)}>
      <Stage w={320} h={200} label={L(W.transverse, lang)}>
        <line x1="30" x2="320" y1="95" y2="95" stroke="#cbd5e1" strokeDasharray="4 3" />
        <line x1={red} x2={red} y1={95 - A} y2={95 + A} stroke="#fecaca" strokeWidth="6" strokeLinecap="round" />
        <Shadow x={30} y={158} r={20} />
        <Block x={27} y={38} w={6} h={114} color="#94a3b8" lit="rod" rx={2} />
        <Block x={14} y={150} w={32} h={9} color="#475569" rx={3} />
        <polyline points={rope} fill="none" stroke="#7a4a1c" strokeWidth="6" strokeLinejoin="round" />
        <polyline points={rope} fill="none" stroke="#c98d4b" strokeWidth="4.4" strokeLinejoin="round" />
        <polyline points={rope} fill="none" stroke="#8a5a2b" strokeWidth="4.4" strokeDasharray="1.2 3.6" />
        <polyline points={rope} fill="none" stroke="#fff" strokeWidth="1" opacity="0.45" transform="translate(0 -1.2)" />
        <Block x={21} y={y(30) - 7} w={18} h={14} color="#7c3aed" lit="bar" rx={3} />
        <Ball x={red} y={y(red)} r={6.5} color="#e11d48" />
        {lam < 260 ? (
          <g>
            <path d={`M56,174 v12 M${56 + lam},174 v12 M56,180 h${lam}`} stroke="#059669" strokeWidth="2" />
            <text x={56 + lam / 2} y={195} textAnchor="middle" className="sim-tag" fill="#059669">λ</text>
          </g>
        ) : null}
      </Stage>
      <Readouts items={[[L(W.lambda, lang), `${fmt(lam / 100, 2, lang)} ${un("m", lang)}`, "#059669"], [L(W.period, lang), `${fmt(1 / nu, 2, lang)} ${un("s", lang)}`], [L(W.speed, lang), `${fmt(v / 100, 2, lang)} ${un("ms", lang)}`]]} />
      <Controls>
        <Slider label={L(W.amp, lang)} value={A} min={5} max={45} step={5} digits={0} lang={lang} onChange={setA} />
        <Slider label={L(W.freq, lang)} value={nu} min={0.25} max={1.5} step={0.25} unit={un("Hz", lang)} digits={2} lang={lang} onChange={setNu} />
      </Controls>
    </ArtFrame>
  );
}

const AIR = scatter(620, 46, 24, 286, 82);

function Longitudinal({ spec, lang }: SimProps) {
  const [nu, setNu] = useState(0.6);
  const ph = usePhase(nu);
  const lam = 48 / nu; // the speed of sound does not depend on the frequency
  const at = (x0: number) => 6 * Math.sin(ph - (2 * Math.PI * (x0 - 40)) / lam);
  const cone = 40 + at(40);
  return (
    <ArtFrame kind="experiment" title={L(W.longitudinal, lang)} body={spec.body || L(W.longitudinalHint, lang)}>
      <Stage w={320} h={150} label={L(W.longitudinal, lang)}>
        <rect x="42" y="20" width="286" height="90" fill="#e0f2fe" />
        <path d={AIR.map((p) => `M${(p.x + at(p.x)).toFixed(1)},${p.y.toFixed(1)}h0`).join("")} stroke="#2563eb" strokeWidth="3.2" strokeLinecap="round" />
        <Ball x={180 + at(180)} y={65} r={5} color="#e11d48" />
        <path d="M168,122 h24 M172,119 l-4,3 4,3 M188,119 l4,3 -4,3" fill="none" stroke="#e11d48" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="42" y="14" width="286" height="6" fill="url(#mat-metal)" />
        <rect x="42" y="110" width="286" height="6" fill="url(#mat-metal)" />
        <Block x={2} y={12} w={18} h={106} color="#334155" lit="bar" rx={4} />
        <Block x={18} y={48} w={10} h={34} color="#64748b" lit="bar" />
        <path d={`M26,52 L${cone},20 V110 L26,78 Z`} fill="#475569" />
        <path d={`M26,52 L${cone},20 V110 L26,78 Z`} fill="url(#lit-bar)" />
        <ellipse cx={cone} cy="65" rx="4" ry="45" fill="#1e293b" />
        <ellipse cx={cone - 1} cy="65" rx="3" ry="15" fill="#94a3b8" />
        <text x="8" y="141" className="sim-small">λ = v / ν = 340 / {fmt(nu, 1, lang)} = {fmt(340 / nu, 0, lang)} {un("m", lang)}</text>
      </Stage>
      <Controls>
        <Slider label={L(W.freq, lang)} value={nu} min={0.2} max={1.2} step={0.1} unit={un("Hz", lang)} lang={lang} onChange={setNu} />
      </Controls>
    </ArtFrame>
  );
}

function Sound({ spec, lang }: SimProps) {
  const [f, setF] = useState(440);
  const [A, setA] = useState(0.5);
  const [on, setOn] = useState(false);
  const ctx = useRef<{ ac: AudioContext; osc: OscillatorNode; gain: GainNode } | null>(null);
  useEffect(() => {
    if (!on) {
      ctx.current?.gain.gain.setTargetAtTime(0, ctx.current.ac.currentTime, 0.03);
      return;
    }
    if (!ctx.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ac = new AC();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      gain.gain.value = 0;
      osc.connect(gain).connect(ac.destination);
      osc.start();
      ctx.current = { ac, osc, gain };
    }
    const c = ctx.current;
    c.osc.frequency.setTargetAtTime(f, c.ac.currentTime, 0.02);
    c.gain.gain.setTargetAtTime(A * 0.15, c.ac.currentTime, 0.03);
  }, [on, f, A]);
  useEffect(() => () => { ctx.current?.ac.close(); ctx.current = null; }, []);
  const pts = Array.from({ length: 241 }, (_, i) => { const ms = (i / 240) * 10; return [ms, A * Math.sin(2 * Math.PI * f * (ms / 1000))] as [number, number]; });
  return (
    <ArtFrame kind="experiment" title={L(W.sound, lang)} body={spec.body || L(W.soundHint, lang)}>
      <Graph x={[0, 10]} y={[-1, 1]} xLabel={`t, m${un("s", lang)}`} yLabel={L(W.amp, lang)} series={[{ pts, color: "#7c3aed" }]} h={140} />
      <Readouts items={[[L(W.freq, lang), `${f} ${un("Hz", lang)}`, "#7c3aed"], [L(W.lambda, lang), `${fmt(340 / f, 2, lang)} ${un("m", lang)}`], [L(W.period, lang), `${fmt(1000 / f, 2, lang)} m${un("s", lang)}`]]} />
      <Controls>
        <Slider label={L(W.freq, lang)} value={f} min={110} max={1760} step={10} unit={un("Hz", lang)} digits={0} lang={lang} onChange={setF} />
        <Slider label={L(W.amp, lang)} value={A} min={0.1} max={1} step={0.1} lang={lang} onChange={setA} />
      </Controls>
      <Note>{L(W.hear, lang)}</Note>
      <div className="art-row" style={{ marginTop: "0.6rem" }}>
        <button type="button" className="art-btn is-primary" onClick={() => setOn(!on)}>
          {on ? <VolumeX className="size-4" aria-hidden="true" /> : <Volume2 className="size-4" aria-hidden="true" />}
          {L(on ? W.mute : W.listen, lang)}
        </button>
      </div>
    </ArtFrame>
  );
}

function Interference({ spec, lang }: SimProps) {
  const [sep, setSep] = useState(60);
  const [lam, setLam] = useState(24);
  const ph = usePhase(0.8);
  const ys = [100 - sep / 2, 100 + sep / 2];
  // The wave at every pixel is re·cos(ωt) + im·sin(ωt); circular waves weaken as 1/√r.
  const field = useMemo(() => {
    const f = new Float32Array(320 * 200 * 2);
    for (let i = 0; i < 320 * 200; i++) {
      for (const y of [100 - sep / 2, 100 + sep / 2]) {
        const r = Math.hypot((i % 320) - 20, Math.floor(i / 320) - y);
        const a = Math.sqrt(40 / (r + 40));
        f[2 * i] += a * Math.sin((2 * Math.PI * r) / lam);
        f[2 * i + 1] -= a * Math.cos((2 * Math.PI * r) / lam);
      }
    }
    return f;
  }, [sep, lam]);
  const paint = (px: Uint8ClampedArray) => {
    const c = Math.cos(ph), q = Math.sin(ph);
    for (let i = 0; i < 320 * 200; i++) {
      const v = field[2 * i] * c + field[2 * i + 1] * q;
      const k = Math.min(1, Math.abs(v) / 1.25);
      const [r, g, b] = v > 0 ? [230, 247, 255] : [6, 105, 176];
      px[4 * i] = 5 + (r - 5) * k; px[4 * i + 1] = 38 + (g - 38) * k; px[4 * i + 2] = 66 + (b - 66) * k; px[4 * i + 3] = 255;
    }
  };
  return (
    <ArtFrame kind="experiment" title={L(W.interference, lang)} body={spec.body || L(W.interferenceHint, lang)}>
      <PixelStage w={320} h={200} res={1} label={L(W.interference, lang)} paint={paint}>
        {ys.map((y) => (
          <g key={y}>
            <ellipse cx="20" cy={y + 5} rx="8" ry="3" fill="#0f172a" opacity="0.35" />
            <Ball x={20} y={y - 2 * Math.sin(ph)} r={6} color="#facc15" />
          </g>
        ))}
      </PixelStage>
      <Controls>
        <Slider label={L(W.sep, lang)} value={sep} min={20} max={120} step={10} digits={0} lang={lang} onChange={setSep} />
        <Slider label={L(W.lambda, lang)} value={lam} min={12} max={40} step={2} digits={0} lang={lang} onChange={setLam} />
      </Controls>
    </ArtFrame>
  );
}

const COLOURS = { red: [650, "#ef4444"], green: [530, "#22c55e"], blue: [450, "#3b82f6"] } as const;
const CN = { red: t("red", "կարմիր", "красный"), green: t("green", "կանաչ", "зелёный"), blue: t("blue", "կապույտ", "синий") };

function Slits({ spec, lang }: SimProps) {
  const [col, setCol] = useState<keyof typeof COLOURS>("red");
  const [d, setD] = useState(0.2); // mm
  const [lnm, color] = COLOURS[col];
  const Lm = 1; // m to the screen
  const dx = ((lnm * 1e-9 * Lm) / (d * 1e-3)) * 1000; // mm
  const ph = usePhase(1);
  const gap = d * 60; // half the slit distance in the picture
  const lam = (dx * 12 * 2 * gap) / 164; // drawn wavelength, chosen so that the stripes on the screen are 12 px per mm apart
  const field = useMemo(() => {
    const f = new Float32Array(640 * 400 * 3);
    const k = (2 * Math.PI) / lam;
    for (let i = 0; i < 640 * 400; i++) {
      const x = (i % 640) / 2, y = Math.floor(i / 640) / 2 - 100;
      if (Math.abs(y) > 90) continue;
      if (x > 56 && x < 110 && Math.abs(y) < gap + 8) {
        f[3 * i] = Math.sin(k * x) * 0.75; f[3 * i + 1] = -Math.cos(k * x) * 0.75;
      } else if (x > 116 && x < 304) {
        // On the screen only the mean brightness is seen, not the crests.
        const X = Math.min(x, 280) - 116;
        const r1 = Math.hypot(X, y - gap), r2 = Math.hypot(X, y + gap);
        const a = Math.exp(-((y / (X * 0.7 + 4)) ** 2)) * Math.min(1, Math.sqrt(30 / (X + 1)) + 0.25);
        if (x > 280) f[3 * i + 2] = Math.cos((k * (r1 - r2)) / 2) ** 2 * Math.exp(-((y / 118.8) ** 2));
        else { f[3 * i] = (a * (Math.sin(k * r1) + Math.sin(k * r2))) / 2; f[3 * i + 1] = (-a * (Math.cos(k * r1) + Math.cos(k * r2))) / 2; }
      }
    }
    return f;
  }, [lam, gap]);
  const paint = (px: Uint8ClampedArray) => {
    const c = Math.cos(ph), q = Math.sin(ph);
    const rgb = [1, 3, 5].map((n) => parseInt(color.slice(n, n + 2), 16));
    for (let i = 0; i < 640 * 400; i++) {
      const v = Math.max(0, field[3 * i] * c + field[3 * i + 1] * q) + field[3 * i + 2];
      const white = Math.max(0, v - 0.7) * 1.2;
      for (let n = 0; n < 3; n++) px[4 * i + n] = [2, 6, 23][n] + rgb[n] * v + 200 * white;
      px[4 * i + 3] = 255;
    }
  };
  const gaps = [[10, 90 - gap - 2], [100 - gap + 2, 2 * gap - 4], [100 + gap + 2, 88 - gap]];
  return (
    <ArtFrame kind="experiment" title={L(W.slits, lang)} body={spec.body || L(W.slitsHint, lang)}>
      <PixelStage w={320} h={200} res={2} label={L(W.slits, lang)} paint={paint}>
        <polygon points={`34,97 54,${92 - gap} 54,${108 + gap} 34,103`} fill={color} opacity="0.45" />
        <Block x={4} y={90} w={32} h={20} color="#475569" lit="bar" rx={4} />
        <Block x={34} y={94} w={4} h={12} color="#cbd5e1" lit="bar" />
        <ellipse cx="55" cy="100" rx="4" ry={gap + 12} fill="#bae6fd" opacity="0.55" stroke="#e0f2fe" />
        {gaps.map(([y, h], i) => <Block key={i} x={110} y={y} w={6} h={h} color="#94a3b8" lit="rod" />)}
        <Block x={304} y={8} w={6} h={184} color="#e2e8f0" lit="rod" rx={2} />
      </PixelStage>
      <Readouts items={[[L(W.lambda, lang), `${lnm} ${un("nm", lang)}`], [L(W.fringe, lang), `${fmt(dx, 2, lang)} ${un("mm", lang)}`, color]]} />
      <Controls>
        <p className="art-ctrl-label">{L(W.colour, lang)}</p>
        <Choice value={col} options={(Object.keys(COLOURS) as Array<keyof typeof COLOURS>).map((k) => [k, L(CN[k], lang)])} onChange={setCol} />
        <Slider label={L(W.slitSep, lang)} value={d} min={0.1} max={0.5} step={0.05} unit={un("mm", lang)} digits={2} lang={lang} onChange={setD} />
      </Controls>
    </ArtFrame>
  );
}

function Modulation({ spec, lang }: SimProps) {
  const [mode, setMode] = useState<"am" | "fm">("am");
  const [show, setShow] = useState(true);
  const sig = (x: number) => Math.sin(2 * Math.PI * x * 1.5);
  const pts = Array.from({ length: 601 }, (_, i) => {
    const x = i / 600;
    const y = mode === "am" ? (1 + 0.6 * sig(x)) * Math.sin(2 * Math.PI * 30 * x) / 1.6 : Math.sin(2 * Math.PI * 30 * x - 8 * Math.cos(2 * Math.PI * 1.5 * x));
    return [x, y] as [number, number];
  });
  const s = Array.from({ length: 121 }, (_, i) => [i / 120, mode === "am" ? (1 + 0.6 * sig(i / 120)) / 1.6 : 1.1 * sig(i / 120)] as [number, number]);
  return (
    <ArtFrame kind="experiment" title={L(W.am, lang)} body={spec.body || L(W.amHint, lang)}>
      <Graph x={[0, 1]} y={[-1.2, 1.2]} xLabel="t" yLabel="E" series={[{ pts, color: "#7c3aed" }, ...(show ? [{ pts: s, color: "#e11d48", dash: "4 3" }] : [])]} h={160} />
      <div className="art-chips">
        <Choice value={mode} options={[["am", "AM"], ["fm", "FM"]]} onChange={setMode} />
        <Toggle on={show} label={L(W.signal, lang)} onChange={setShow} />
      </div>
    </ArtFrame>
  );
}
