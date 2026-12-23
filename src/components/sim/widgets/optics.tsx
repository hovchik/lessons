"use client";

import { useState, type ReactElement } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Choice, Controls, deg, fmt, Note, rad, Readouts, Slider, Stage, useDrag, useLoop, useSimReport } from "../kit";
import { L, t, UI, un } from "../labels";
import { Ball, Block } from "../mech/draw";

const W = {
  reflection: t("Experiment: reflection", "Փորձ․ անդրադարձում", "Опыт: отражение"),
  reflectionHint: t(
    "Turn the laser. The angle of reflection always equals the angle of incidence; both are measured from the normal (the dashed line).",
    "Պտտի՛ր լազերը։ Անդրադարձման անկյունը միշտ հավասար է անկման անկյանը․ երկուսն էլ չափվում են ուղղահայացից (կետագծից)։",
    "Поворачивай лазер. Угол отражения всегда равен углу падения; оба отсчитываются от перпендикуляра (пунктир).",
  ),
  mirror: t("Experiment: the image in a plane mirror", "Փորձ․ պատկերը հարթ հայելում", "Опыт: изображение в плоском зеркале"),
  mirrorHint: t(
    "Drag the candle and the eye. The image is as far behind the mirror as the candle is in front of it. The rays only seem to come from there.",
    "Քաշի՛ր մոմը և աչքը։ Պատկերը հայելու հետևում է այնքան հեռու, որքան մոմը՝ առջևում։ Ճառագայթները միայն թվում է, թե գալիս են այնտեղից։",
    "Перемещай свечу и глаз. Изображение находится за зеркалом так же далеко, как свеча перед ним. Лучи лишь кажутся идущими оттуда.",
  ),
  refraction: t("Experiment: refraction", "Փորձ․ բեկում", "Опыт: преломление"),
  refractionHint: t(
    "Light bends at the border of two media: n₁·sin α = n₂·sin β. Send the ray from glass into air at a steep angle to see total internal reflection.",
    "Լույսը բեկվում է երկու միջավայրերի սահմանին․ n₁·sin α = n₂·sin β։ Ապակուց օդ ուղարկի՛ր ճառագայթը մեծ անկյան տակ՝ տեսնելու լրիվ ներքին անդրադարձումը։",
    "Свет преломляется на границе двух сред: n₁·sin α = n₂·sin β. Направь луч из стекла в воздух под большим углом, чтобы увидеть полное внутреннее отражение.",
  ),
  lens: t("Experiment: images formed by a lens", "Փորձ․ ոսպնյակի տված պատկերները", "Опыт: изображения в линзе"),
  lensHint: t(
    "Drag the candle along the axis. Follow the three special rays and see where the image appears: real or virtual, larger or smaller, upright or upside down.",
    "Քաշի՛ր մոմը առանցքի երկայնքով։ Հետևի՛ր երեք հատուկ ճառագայթներին և տե՛ս, թե որտեղ է պատկերը․ իրական, թե կեղծ, մեծ, թե փոքր, ուղիղ, թե շրջված։",
    "Двигай свечу вдоль оси. Следи за тремя особыми лучами и смотри, где получается изображение: действительное или мнимое, больше или меньше, прямое или перевёрнутое.",
  ),
  prism: t("Experiment: a prism splits white light", "Փորձ․ պրիզման բաժանում է սպիտակ լույսը", "Опыт: призма разлагает белый свет"),
  prismHint: t(
    "White light is a mix of colours. Glass bends violet a little more than red, so the colours fan out into a spectrum (Newton's experiment).",
    "Սպիտակ լույսը գույների խառնուրդ է։ Ապակին մանուշակագույնը բեկում է մի փոքր ավելի, քան կարմիրը, ուստի գույները բացվում են սպեկտրի (Նյուտոնի փորձը)։",
    "Белый свет — смесь цветов. Стекло преломляет фиолетовый чуть сильнее красного, поэтому цвета расходятся веером в спектр (опыт Ньютона).",
  ),
  shadow: t("Experiment: shadow and half-shadow", "Փորձ․ ստվեր և կիսաստվեր", "Опыт: тень и полутень"),
  shadowHint: t(
    "Light travels in straight lines. A tiny lamp gives a sharp shadow; a big lamp gives a dark umbra with a lighter penumbra around it, like in a solar eclipse.",
    "Լույսը տարածվում է ուղիղ գծերով։ Փոքրիկ լամպը տալիս է հստակ ստվեր, մեծ լամպը՝ մութ ստվեր և դրա շուրջը ավելի բաց կիսաստվեր, ինչպես Արեգակի խավարման ժամանակ։",
    "Свет распространяется прямолинейно. Маленькая лампа даёт резкую тень, большая — тёмную тень и светлую полутень вокруг, как при солнечном затмении.",
  ),
  eye: t("Experiment: the eye and glasses", "Փորձ․ աչքը և ակնոցները", "Опыт: глаз и очки"),
  eyeHint: t(
    "A sharp picture needs the rays to meet on the retina. In short sight they meet in front of it, in long sight behind it. Put on the right glasses.",
    "Հստակ պատկերի համար ճառագայթները պետք է հատվեն ցանցաթաղանթի վրա։ Կարճատեսության դեպքում դրանք հատվում են դրա առջևում, հեռատեսության դեպքում՝ հետևում։ Դի՛ր ճիշտ ակնոցները։",
    "Для резкого изображения лучи должны сходиться на сетчатке. При близорукости они сходятся перед ней, при дальнозоркости — за ней. Надень правильные очки.",
  ),
  angle: t("Angle of incidence α", "Անկման անկյուն α", "Угол падения α"),
  top: t("Upper medium", "Վերին միջավայր", "Верхняя среда"),
  bottom: t("Lower medium", "Ստորին միջավայր", "Нижняя среда"),
  air: t("air", "օդ", "воздух"),
  water: t("water", "ջուր", "вода"),
  glass: t("glass", "ապակի", "стекло"),
  diamond: t("diamond", "ադամանդ", "алмаз"),
  tir: t("Total internal reflection: no light leaves the denser medium.", "Լրիվ ներքին անդրադարձում․ լույսը դուրս չի գալիս ավելի խիտ միջավայրից։", "Полное внутреннее отражение: свет не выходит из оптически более плотной среды."),
  critical: t("Critical angle", "Սահմանային անկյուն", "Предельный угол"),
  refr: t("Angle of refraction β", "Բեկման անկյուն β", "Угол преломления β"),
  converging: t("Converging lens", "Հավաքող ոսպնյակ", "Собирающая линза"),
  diverging: t("Diverging lens", "Ցրող ոսպնյակ", "Рассеивающая линза"),
  focal: t("Focal length F", "Կիզակետային հեռավորություն F", "Фокусное расстояние F"),
  d: t("Object distance d", "Առարկայի հեռավորություն d", "Расстояние до предмета d"),
  f: t("Image distance f", "Պատկերի հեռավորություն f", "Расстояние до изображения f"),
  k: t("Magnification Γ", "Խոշորացում Γ", "Увеличение Γ"),
  power: t("Optical power D", "Օպտիկական ուժ D", "Оптическая сила D"),
  real: t("real, upside down", "իրական, շրջված", "действительное, перевёрнутое"),
  virtual: t("virtual, upright", "կեղծ, ուղիղ", "мнимое, прямое"),
  none: t("no image: the rays leave parallel", "պատկեր չկա․ ճառագայթները դուրս են գալիս զուգահեռ", "изображения нет: лучи выходят параллельно"),
  bigger: t("larger", "մեծացված", "увеличенное"),
  smaller: t("smaller", "փոքրացված", "уменьшенное"),
  apex: t("Prism angle", "Պրիզմայի անկյուն", "Угол призмы"),
  lampSize: t("Lamp size", "Լամպի չափ", "Размер лампы"),
  umbra: t("umbra", "ստվեր", "тень"),
  penumbra: t("penumbra", "կիսաստվեր", "полутень"),
  normal: t("normal", "նորմալ", "нормальное"),
  myopia: t("short sight", "կարճատեսություն", "близорукость"),
  hyperopia: t("long sight", "հեռատեսություն", "дальнозоркость"),
  glasses: t("Glasses", "Ակնոցներ", "Очки"),
  noGlasses: t("none", "առանց", "без очков"),
  minus: t("diverging (−)", "ցրող (−)", "рассеивающие (−)"),
  plus: t("converging (+)", "հավաքող (+)", "собирающие (+)"),
  sharp: t("Sharp: the rays meet on the retina.", "Հստակ է․ ճառագայթները հատվում են ցանցաթաղանթի վրա։", "Резко: лучи сходятся на сетчатке."),
  front: t("Blurred: the rays meet in front of the retina.", "Աղոտ է․ ճառագայթները հատվում են ցանցաթաղանթի առջևում։", "Размыто: лучи сходятся перед сетчаткой."),
  behind: t("Blurred: the rays would meet behind the retina.", "Աղոտ է․ ճառագայթները կհատվեին ցանցաթաղանթի հետևում։", "Размыто: лучи сошлись бы за сетчаткой."),
};
const N = { air: 1, water: 1.33, glass: 1.5, diamond: 2.42 } as const;
type Med = keyof typeof N;
const MED_COLOR: Record<Med, string> = { air: "#f8fafc", water: "#bae6fd", glass: "#cffafe", diamond: "#e0e7ff" };

export default function Optics({ spec, lang }: SimProps) {
  const m = spec.opts.mode ?? "lens";
  if (m === "reflection") return <Reflection spec={spec} lang={lang} />;
  if (m === "mirror") return <Mirror spec={spec} lang={lang} />;
  if (m === "refraction") return <Refraction spec={spec} lang={lang} />;
  if (m === "prism") return <Prism spec={spec} lang={lang} />;
  if (m === "shadow") return <Shadow spec={spec} lang={lang} />;
  if (m === "eye") return <Eye spec={spec} lang={lang} />;
  return <Lens spec={spec} lang={lang} />;
}

const RAY = "#ef4444";

/** A beam of light: a soft glow round a bright core. */
function Beam({ pts, color = RAY, w = 2, dash, opacity }: { pts: P[]; color?: string; w?: number; dash?: string; opacity?: number }) {
  const line = { points: pts.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" "), fill: "none", stroke: color, strokeLinejoin: "round" as const };
  return (
    <g opacity={opacity}>
      {dash ? null : <polyline {...line} strokeWidth={w * 2.6} opacity="0.18" />}
      <polyline {...line} strokeWidth={w} strokeDasharray={dash} />
    </g>
  );
}

/** Crests running along a ray; `lam` is the drawn wavelength, `from` the phase at the start of the ray (in periods). */
function Crests({ a, b, lam, from, p, opacity }: { a: P; b: P; lam: number; from: number; p: number; opacity?: number }) {
  return <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fff" strokeWidth="1.6" strokeDasharray={`${lam * 0.3} ${lam * 0.7}`} strokeDashoffset={(from - p) * lam} opacity={opacity} />;
}

/** A laser pointer with its mouth at (x,y); `a` is the angle of its beam from the vertical. */
function Laser({ x, y, a, len }: { x: number; y: number; a: number; len: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${-90 - a})`}>
      <Block x={0} y={-6} w={len} h={12} color="#334155" lit="bar" rx={3} />
      <Block x={-3} y={-4} w={6} h={8} color="#cbd5e1" lit="bar" rx={1} />
      <circle cx={len * 0.55} cy="-2" r="2" fill="#ef4444" />
    </g>
  );
}

/** A burning candle 34 px tall standing at (x,y); a negative size turns it upside down. */
function Candle({ x, y, size = 1, opacity }: { x: number; y: number; size?: number; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.abs(size)} ${size})`} opacity={opacity}>
      <circle cy="-27" r="13" fill="url(#mat-glow-warm)" opacity="0.8" />
      <Block x={-4} y={-20} w={8} h={18} color="#fde9b8" lit="rod" rx={1.5} />
      <path d="M-4,-18 q1.5,5 2.5,0.5 z" fill="#fff7e0" />
      <Block x={-8} y={-3} w={16} h={3} color="#b45309" lit="bar" rx={1.5} />
      <path d="M0,-20 v-3" stroke="#44403c" strokeWidth="1" />
      <path d="M0,-34 C2.5,-29 3.6,-27 3.2,-24.5 C2.8,-21 -2.8,-21 -3.2,-24.5 C-3.6,-27 -1.5,-29 0,-34 Z" fill="#f97316" />
      <path d="M0,-30 C1.6,-27 2,-25.5 1.8,-24 C1.4,-22 -1.4,-22 -1.8,-24 C-2,-25.5 -1,-27 0,-30 Z" fill="#fef3c7" />
    </g>
  );
}

/** Where to write an angle so that it stays clear of the normal and the ray: inside a wide angle, beside a narrow one. */
const angleTag = (a: number) => (a >= 40 ? { dx: Math.sin(rad(a / 2)) * 62, dy: Math.cos(rad(a / 2)) * 62, inside: true } : { dx: Math.tan(rad(a)) * 50 + 13, dy: 50, inside: false });

function Reflection({ spec, lang }: SimProps) {
  const [a, setA] = useState(40);
  const p = useLoop(0.5);
  const o = { x: 160, y: 158 };
  const r = 118;
  const src = { x: o.x - Math.sin(rad(a)) * r, y: o.y - Math.cos(rad(a)) * r };
  const out = { x: o.x + Math.sin(rad(a)) * r, y: o.y - Math.cos(rad(a)) * r };
  const tag = angleTag(a);
  const arc = (from: number, to: number, rr: number) => `M ${o.x + Math.sin(rad(from)) * rr} ${o.y - Math.cos(rad(from)) * rr} A ${rr} ${rr} 0 0 ${to > from ? 1 : 0} ${o.x + Math.sin(rad(to)) * rr} ${o.y - Math.cos(rad(to)) * rr}`;
  return (
    <ArtFrame kind="experiment" title={L(W.reflection, lang)} body={spec.body || L(W.reflectionHint, lang)}>
      <Stage w={320} h={190} label={L(W.reflection, lang)}>
        <Block x={24} y={164} w={272} h={12} color="#a16207" lit="bar" rx={3} />
        <rect x="30" y="158" width="260" height="7" fill="url(#mat-metal)" />
        <rect x="30" y="158" width="260" height="3" fill="#e0f2fe" opacity="0.9" />
        <line x1={o.x} y1={o.y} x2={o.x} y2="20" stroke="#64748b" strokeDasharray="4 3" />
        <path d={arc(-a, 0, 30)} fill="none" stroke="#2563eb" strokeWidth="2" />
        <path d={arc(0, a, 38)} fill="none" stroke="#059669" strokeWidth="2" />
        <Beam pts={[src, o]} />
        <Arrow x1={o.x} y1={o.y} x2={out.x} y2={out.y} color={RAY} width={2} />
        <Beam pts={[o, out]} opacity={0.5} />
        <Crests a={src} b={o} lam={16} from={0} p={p} />
        <Crests a={o} b={{ x: o.x + (out.x - o.x) * 0.92, y: o.y + (out.y - o.y) * 0.92 }} lam={16} from={r / 16} p={p} />
        <circle cx={o.x} cy={o.y} r="4" fill={RAY} opacity="0.5" />
        <Laser x={src.x} y={src.y} a={a} len={30} />
        <text x={o.x - tag.dx} y={o.y - tag.dy + 3} textAnchor={tag.inside ? "middle" : "end"} className="sim-tag" fill="#2563eb">α = {a}°</text>
        <text x={o.x + tag.dx} y={o.y - tag.dy + 3} textAnchor={tag.inside ? "middle" : "start"} className="sim-tag" fill="#059669">β = {a}°</text>
      </Stage>
      <Controls>
        <Slider label={L(W.angle, lang)} value={a} min={0} max={85} step={5} unit="°" digits={0} lang={lang} onChange={setA} />
      </Controls>
    </ArtFrame>
  );
}

function Mirror({ spec, lang }: SimProps) {
  const [obj, setObj] = useState({ x: 90, y: 110 });
  const [eye, setEye] = useState({ x: 70, y: 40 });
  const mx = 180;
  const drag = useDrag<"o" | "e">(
    (p) => (Math.hypot(p.x - obj.x, p.y - obj.y) < 22 ? "o" : Math.hypot(p.x - eye.x, p.y - eye.y) < 22 ? "e" : null),
    (k, p) => {
      const q = { x: Math.min(mx - 15, Math.max(15, p.x)), y: Math.min(158, Math.max(20, p.y)) };
      if (k === "o") setObj(q); else setEye(q);
    },
  );
  const img = { x: 2 * mx - obj.x, y: obj.y };
  // where the ray from the image to the eye crosses the mirror
  const k = (mx - img.x) / (eye.x - img.x);
  const hit = { x: mx, y: img.y + (eye.y - img.y) * k };
  const look = deg(Math.atan2(hit.y - eye.y, hit.x - eye.x));
  return (
    <ArtFrame kind="experiment" title={L(W.mirror, lang)} body={spec.body || L(W.mirrorHint, lang)}>
      <Stage w={320} h={200} label={L(W.mirror, lang)} svgRef={drag.ref} onPointerDown={drag.onPointerDown}>
        <rect x={mx + 8} width={320 - mx - 8} height="200" fill="#e8eef7" />
        <Block x={mx + 3} y={8} w={6} h={176} color="#8a5a2b" lit="rod" rx={2} />
        <Block x={mx} y={8} w={4} h={176} color="#bae6fd" lit="rod" />
        <line x1={obj.x} y1={obj.y + 27} x2={img.x} y2={img.y + 27} stroke="#94a3b8" strokeDasharray="3 3" />
        <g className="sim-handle"><Candle x={obj.x} y={obj.y + 27} /></g>
        <Candle x={img.x} y={img.y + 27} opacity={0.5} />
        <Beam pts={[hit, img]} dash="4 3" w={1.6} opacity={0.65} />
        <Beam pts={[obj, hit, eye]} />
        <Arrow x1={(obj.x + hit.x) / 2 - (hit.x - obj.x) * 0.12} y1={(obj.y + hit.y) / 2 - (hit.y - obj.y) * 0.12} x2={(obj.x + hit.x) / 2} y2={(obj.y + hit.y) / 2} color={RAY} width={2} head={9} />
        <Arrow x1={hit.x + (eye.x - hit.x) * 0.38} y1={hit.y + (eye.y - hit.y) * 0.38} x2={hit.x + (eye.x - hit.x) * 0.5} y2={hit.y + (eye.y - hit.y) * 0.5} color={RAY} width={2} head={9} />
        <g className="sim-handle" transform={`translate(${eye.x} ${eye.y}) rotate(${look})`}>
          <path d="M-20,3 Q-14,1 -10,0" stroke="#e8a3a3" strokeWidth="4" fill="none" />
          <Ball x={-2} y={0} r={11} color="#f8fafc" />
          <path d="M7,-6.5 Q14,0 7,6.5 Q4,0 7,-6.5" fill="#dbeafe" stroke="#94a3b8" strokeWidth="0.8" />
          <ellipse cx="6.8" cy="0" rx="1.8" ry="5.5" fill="#2f7a4d" />
          <ellipse cx="7.4" cy="0" rx="1.1" ry="2.4" fill="#0f172a" />
        </g>
        <text x={mx - 6} y="196" textAnchor="end" className="sim-small">{fmt((mx - obj.x) / 10, 1, lang)} {un("cm", lang)}</text>
        <text x={mx + 14} y="196" className="sim-small">{fmt((img.x - mx) / 10, 1, lang)} {un("cm", lang)}</text>
      </Stage>
      <p className="art-note">{L(UI.drag, lang)}</p>
    </ArtFrame>
  );
}

function Refraction({ spec, lang }: SimProps) {
  const [a, setA] = useState(40);
  const p = useLoop(0.8);
  const [m1, setM1] = useState<Med>((spec.opts.from as Med) ?? "air");
  const [m2, setM2] = useState<Med>((spec.opts.to as Med) ?? "water");
  const n1 = N[m1], n2 = N[m2];
  const s = (n1 * Math.sin(rad(a))) / n2;
  const tir = s > 1;
  const b = tir ? 0 : deg(Math.asin(s));
  useSimReport({ tir, from: m1, to: m2, angle: a });
  const o = { x: 160, y: 100 };
  const r = 78;
  // Fresnel: how much of the light is reflected
  const ca = Math.cos(rad(a)), cb = Math.cos(rad(b));
  const R = tir ? 1 : (((n1 * ca - n2 * cb) / (n1 * ca + n2 * cb)) ** 2 + ((n1 * cb - n2 * ca) / (n1 * cb + n2 * ca)) ** 2) / 2;
  const tagA = angleTag(a), tagB = angleTag(b);
  const l1 = 20 / n1, l2 = 20 / n2;
  const src = { x: o.x - Math.sin(rad(a)) * r, y: o.y - Math.cos(rad(a)) * r };
  const refl = { x: o.x + Math.sin(rad(a)) * r, y: o.y - Math.cos(rad(a)) * r };
  const out = { x: o.x + Math.sin(rad(b)) * r, y: o.y + Math.cos(rad(b)) * r };
  const crit = n1 > n2 ? deg(Math.asin(n2 / n1)) : null;
  const opts = (Object.keys(N) as Med[]).map((k) => [k, `${L(W[k], lang)} ${String(N[k]).replace(".", lang === "en" ? "." : ",")}`] as [Med, string]);
  return (
    <ArtFrame kind="experiment" title={L(W.refraction, lang)} body={spec.body || L(W.refractionHint, lang)}>
      <Stage w={320} h={200} label={L(W.refraction, lang)}>
        <rect width="320" height="100" fill={MED_COLOR[m1]} />
        <rect y="100" width="320" height="100" fill={MED_COLOR[m2]} />
        {[m1, m2].map((m, i) => (m === "air" ? null : <rect key={i} y={i * 100} width="320" height="100" fill={m === "water" ? "url(#mat-water)" : "url(#lit-face)"} opacity={m === "water" ? 0.45 : 0.8} />))}
        <line x1="0" x2="320" y1="100" y2="100" stroke="#475569" />
        <line x1="0" x2="320" y1="101.5" y2="101.5" stroke="#fff" strokeWidth="1.5" opacity="0.7" />
        <line x1={o.x} y1="5" x2={o.x} y2="195" stroke="#64748b" strokeDasharray="4 3" />
        <Beam pts={[src, o]} />
        <Crests a={src} b={o} lam={l1} from={0} p={p} />
        {R > 0 ? <Beam pts={[o, refl]} opacity={Math.max(0.2, Math.sqrt(R))} /> : null}
        {R > 0 ? <Crests a={o} b={refl} lam={l1} from={r / l1} p={p} opacity={Math.sqrt(R)} /> : null}
        {!tir ? (
          <g opacity={Math.sqrt(1 - R)}>
            <Beam pts={[o, out]} />
            <Arrow x1={o.x} y1={o.y} x2={o.x + Math.sin(rad(b)) * 92} y2={o.y + Math.cos(rad(b)) * 92} color={RAY} width={2} />
            <Crests a={o} b={out} lam={l2} from={r / l1} p={p} />
          </g>
        ) : null}
        <Laser x={src.x} y={src.y} a={a} len={20} />
        <text x="8" y="16" className="sim-tag" fill="#1e1b4b">n₁ = {fmt(n1, 2, lang)}</text>
        <text x="8" y="192" className="sim-tag" fill="#1e1b4b">n₂ = {fmt(n2, 2, lang)}</text>
        <text x={o.x - tagA.dx} y={o.y - tagA.dy + 3} textAnchor={tagA.inside ? "middle" : "end"} className="sim-tag" fill="#2563eb">α = {a}°</text>
        {!tir ? <text x={o.x + tagB.dx} y={o.y + tagB.dy + 3} textAnchor={tagB.inside ? "middle" : "start"} className="sim-tag" fill="#059669">β = {fmt(b, 1, lang)}°</text> : null}
      </Stage>
      {tir ? <Note tone="bad">{L(W.tir, lang)}</Note> : null}
      <Readouts items={[[L(W.refr, lang), tir ? "—" : `${fmt(b, 1, lang)}°`, "#059669"], ...(crit ? [[L(W.critical, lang), `${fmt(crit, 1, lang)}°`, "#e11d48"] as [string, string, string]] : [])]} />
      <Controls>
        <Slider label={L(W.angle, lang)} value={a} min={0} max={85} step={1} unit="°" digits={0} lang={lang} onChange={setA} />
        <p className="art-ctrl-label">{L(W.top, lang)}</p>
        <Choice value={m1} options={opts} onChange={setM1} />
        <p className="art-ctrl-label">{L(W.bottom, lang)}</p>
        <Choice value={m2} options={opts} onChange={setM2} />
      </Controls>
    </ArtFrame>
  );
}

function Lens({ spec, lang }: SimProps) {
  const [kind, setKind] = useState<"conv" | "div">(spec.opts.kind === "diverging" ? "div" : "conv");
  const [F, setF] = useState(50); // px; 10 px = 2 cm
  const [d, setD] = useState(130);
  const cx = 170, cy = 105, h = 34;
  const f = kind === "conv" ? F : -F;
  const drag = useDrag<"o">((p) => (Math.abs(p.x - (cx - d)) < 20 && p.y > cy - h - 20 && p.y < cy + 10 ? "o" : null), (_, p) => setD(Math.round(Math.min(160, Math.max(12, cx - p.x)))));
  const atF = Math.abs(d - f) < 1;
  const v = atF ? Infinity : (d * f) / (d - f); // image distance (positive: right side, real)
  const hi = Number.isFinite(v) ? (-h * v) / d : 0;
  const ox = cx - d, top = { x: ox, y: cy - h };
  const ix = cx + v, iy = cy - hi;
  const far = (x: number, y: number, x2: number, y2: number) => {
    // extend the ray from (x,y) through (x2,y2) to the frame edge
    const k = (330 - x) / (x2 - x || 1e-6);
    return { x: x + (x2 - x) * k, y: y + (y2 - y) * k };
  };
  const glass = kind === "conv"
    ? `M ${cx} ${cy - 80} Q ${cx + 22} ${cy} ${cx} ${cy + 80} Q ${cx - 22} ${cy} ${cx} ${cy - 80}`
    : `M ${cx - 11} ${cy - 80} L ${cx + 11} ${cy - 80} Q ${cx - 5} ${cy} ${cx + 11} ${cy + 80} L ${cx - 11} ${cy + 80} Q ${cx + 5} ${cy} ${cx - 11} ${cy - 80}`;
  const cm = (px: number) => px / 5;
  const rays: ReactElement[] = [];
  // 1) parallel to the axis, then through F' (or away from F for a diverging lens)
  const fp = { x: cx + f, y: cy };
  const r1 = kind === "conv" ? far(cx, top.y, fp.x, fp.y) : far(cx - F, cy, cx, top.y); // from a diverging lens it seems to come from the front focus
  rays.push(<Beam key="p" pts={[top, { x: cx, y: top.y }, r1]} w={1.6} />);
  // 2) through the centre, straight
  rays.push(<Beam key="c" pts={[top, far(top.x, top.y, cx, cy)]} color="#f59e0b" w={1.6} />);
  // 3) along the line through the other focus, then parallel to the axis (if it meets the lens at all)
  const third = Math.abs(hi) < 78 && Number.isFinite(v);
  if (third) rays.push(<Beam key="f" pts={[top, { x: cx, y: iy }, { x: 330, y: iy }]} color="#8b5cf6" w={1.6} />);
  // virtual image: dashed extensions back
  const virtual = Number.isFinite(v) && v < 0;
  if (virtual) {
    const back = [[{ x: cx, y: top.y }, RAY], [top, "#f59e0b"], ...(third ? [[{ x: cx, y: iy }, "#8b5cf6"]] : [])] as Array<[P, string]>;
    for (const [from, color] of back) rays.push(<Beam key={color} pts={[from, { x: ix, y: iy }]} color={color} w={1.2} dash="4 3" opacity={0.7} />);
  }
  if (kind === "div") rays.push(<Beam key="b" pts={[{ x: cx - F, y: cy }, { x: cx, y: top.y }]} w={1.2} dash="4 3" opacity={0.7} />);
  const k = Number.isFinite(v) ? Math.abs(v / d) : Infinity;
  useSimReport({ real: Number.isFinite(v) && !virtual, k });
  const kindText = !Number.isFinite(v) ? L(W.none, lang) : `${L(virtual ? W.virtual : W.real, lang)}, ${L(k > 1 ? W.bigger : W.smaller, lang)}`;
  return (
    <ArtFrame kind="experiment" title={L(W.lens, lang)} body={spec.body || L(W.lensHint, lang)}>
      <Stage w={330} h={210} label={L(W.lens, lang)} svgRef={drag.ref} onPointerDown={drag.onPointerDown}>
        <line x1="0" x2="330" y1={cy} y2={cy} stroke="#94a3b8" />
        <Block x={cx - 3} y={cy + 78} w={6} h={14} color="#475569" lit="rod" />
        <Block x={cx - 16} y={cy + 91} w={32} h={5} color="#334155" rx={2} />
        {["#a5dcf7", "url(#mat-glass)"].map((fill) => <path key={fill} d={glass} fill={fill} stroke="#0284c7" strokeWidth="1.2" opacity="0.75" />)}
        <path d={`M ${cx - 3} ${cy - 62} Q ${cx - (kind === "conv" ? 8 : 0)} ${cy - 20} ${cx - (kind === "conv" ? 6 : 1)} ${cy - 4}`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        {Number.isFinite(v) && Math.abs(ix) < 2000 ? <Candle x={ix} y={cy} size={hi / h} opacity={virtual ? 0.5 : 0.9} /> : null}
        {rays}
        {[-2, -1, 1, 2].map((m) => (
          <g key={m}>
            <circle cx={cx + m * F} cy={cy} r="3" fill="#1e1b4b" />
            <text x={cx + m * F} y={cy + 14} textAnchor="middle" className="sim-tag" fill="#1e1b4b">{Math.abs(m) === 2 ? "2F" : "F"}</text>
          </g>
        ))}
        <g className="sim-handle"><Candle x={ox} y={cy} /></g>
        {([[ox, "#4f46e5", "d"], [ix, "#059669", "f"]] as const).map(([x, color, name], i) => {
          const end = Math.min(326, Math.max(4, x));
          return Number.isFinite(v) || !i ? (
            <g key={name}>
              <path d={`M${end},${cy + 100 - i * 14} H${cx}`} stroke={color} strokeWidth="2" />
              <path d={`M${end},${cy + 96 - i * 14} v8`} stroke={color} strokeWidth="2" />
              <text x={(end + cx) / 2} y={cy + 97 - i * 14} textAnchor="middle" className="sim-tag" fill={color}>{name}</text>
            </g>
          ) : null;
        })}
      </Stage>
      <p className="art-note">{L(UI.drag, lang)} · {kindText}</p>
      <Readouts
        items={[
          [L(W.d, lang), `${fmt(cm(d), 1, lang)} ${un("cm", lang)}`, "#4f46e5"],
          [L(W.f, lang), Number.isFinite(v) ? `${fmt(cm(v), 1, lang)} ${un("cm", lang)}` : "∞", "#059669"],
          [L(W.k, lang), Number.isFinite(k) ? fmt(k, 2, lang) : "∞"],
          [L(W.power, lang), `${fmt(100 / cm(f), 1, lang)} ${un("D", lang)}`],
        ]}
      />
      <Controls>
        <Choice value={kind} options={[["conv", L(W.converging, lang)], ["div", L(W.diverging, lang)]]} onChange={setKind} />
        <Slider label={L(W.d, lang)} value={d} min={12} max={160} display={`${fmt(cm(d), 1, lang)} ${un("cm", lang)}`} lang={lang} onChange={setD} />
        <Slider label={L(W.focal, lang)} value={F} min={30} max={70} step={5} unit="" digits={0} lang={lang} onChange={setF} />
      </Controls>
    </ArtFrame>
  );
}

type P = { x: number; y: number };
function refract(dir: P, nrm: P, n1: number, n2: number): P | null {
  if (dir.x * nrm.x + dir.y * nrm.y > 0) nrm = { x: -nrm.x, y: -nrm.y }; // it must point against the ray
  const cos1 = -(dir.x * nrm.x + dir.y * nrm.y);
  const r = n1 / n2;
  const k = 1 - r * r * (1 - cos1 * cos1);
  if (k < 0) return null;
  const c2 = Math.sqrt(k);
  return { x: r * dir.x + (r * cos1 - c2) * nrm.x, y: r * dir.y + (r * cos1 - c2) * nrm.y };
}
function hitLine(p: P, d: P, a: P, b: P) {
  const ex = b.x - a.x, ey = b.y - a.y;
  const den = d.x * ey - d.y * ex;
  if (Math.abs(den) < 1e-9) return null;
  const tt = ((a.x - p.x) * ey - (a.y - p.y) * ex) / den;
  const u = ((a.x - p.x) * d.y - (a.y - p.y) * d.x) / den;
  return tt > 0 && u >= 0 && u <= 1 ? { x: p.x + d.x * tt, y: p.y + d.y * tt } : null;
}
function Prism({ spec, lang }: SimProps) {
  const [apex, setApex] = useState(60);
  const c = { x: 160, y: 120 }, side = 120;
  const half = rad(apex / 2);
  const height = side * Math.cos(half);
  const A = { x: c.x, y: c.y - height * 0.66 };
  const B = { x: c.x - side * Math.sin(half), y: A.y + height };
  const Cc = { x: c.x + side * Math.sin(half), y: A.y + height };
  const d0 = { x: Math.cos(rad(20)), y: -Math.sin(rad(20)) };
  const p1 = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
  const norm = (a: P, b: P) => { const l = Math.hypot(b.x - a.x, b.y - a.y); return { x: (b.y - a.y) / l, y: -(b.x - a.x) / l }; };
  const wall = 306;
  // Red to violet. Real dispersion is small (n from 1.51 to 1.535); it is made 3.5 times bigger to see the fan.
  const fan = Array.from({ length: 29 }, (_, i) => {
    const n = 1.5 + (i / 28) * 0.0875;
    const d1 = refract(d0, norm(A, B), 1, n);
    const p2 = d1 && hitLine({ x: p1.x + d1.x * 0.1, y: p1.y + d1.y * 0.1 }, d1, A, Cc);
    const d2 = p2 && refract(d1, norm(A, Cc), n, 1);
    return p2 && d2 ? { p2, end: { x: wall, y: p2.y + (d2.y / d2.x) * (wall - p2.x) } } : null;
  });
  const tri = `${A.x},${A.y} ${B.x},${B.y} ${Cc.x},${Cc.y}`;
  const q = (v: P) => `${v.x.toFixed(2)},${v.y.toFixed(2)}`;
  return (
    <ArtFrame kind="experiment" title={L(W.prism, lang)} body={spec.body || L(W.prismHint, lang)}>
      <Stage w={320} h={200} label={L(W.prism, lang)} bg="#0f172a">
        <Block x={wall} y={6} w={7} h={188} color="#e2e8f0" lit="rod" rx={2} />
        <Beam pts={[{ x: p1.x - d0.x * 200, y: p1.y - d0.y * 200 }, p1]} color="#fff" w={3} />
        <polygon points={tri} fill="#7dd3fc" opacity="0.28" />
        {fan.map((a, i) => {
          const b = fan[i + 1];
          if (!a || !b) return null;
          const hue = `hsl(${(i / 27) * 275} 95% 58%)`;
          return (
            <g key={i}>
              <polygon points={`${q(p1)} ${q(a.p2)} ${q(b.p2)}`} fill={hue} stroke={hue} strokeWidth="0.8" opacity="0.55" />
              <polygon points={`${q(a.p2)} ${q(a.end)} ${q(b.end)} ${q(b.p2)}`} fill={hue} stroke={hue} strokeWidth="1" opacity="0.9" />
              {a.end.y < 192 ? <line x1={wall + 2} x2={wall + 2} y1={a.end.y} y2={Math.min(194, b.end.y)} stroke={hue} strokeWidth="5" /> : null}
            </g>
          );
        })}
        <polygon points={tri} fill="url(#lit-face)" stroke="#e0f2fe" strokeWidth="1.5" strokeLinejoin="round" opacity="0.7" />
        <line x1={A.x - 5} y1={A.y + 16} x2={B.x + 12} y2={B.y - 10} stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      </Stage>
      <Controls>
        <Slider label={L(W.apex, lang)} value={apex} min={30} max={70} step={5} unit="°" digits={0} lang={lang} onChange={setApex} />
      </Controls>
    </ArtFrame>
  );
}

function Shadow({ spec, lang }: SimProps) {
  const [size, setSize] = useState(20);
  const L0 = { x: 40, y: 100 }, ob = { x: 160, y: 100, r: 22 }, sx = 300;
  /** The ray from height y of the lamp that just touches the ball above (side = -1) or below (1). */
  const edge = (y: number, side: 1 | -1) => {
    const dx = ob.x - L0.x, dy = ob.y - y, dist = Math.hypot(dx, dy);
    const dir = Math.atan2(dy, dx) + side * Math.asin(ob.r / dist);
    const len = Math.sqrt(dist * dist - ob.r * ob.r);
    return { from: { x: L0.x, y }, touch: { x: L0.x + Math.cos(dir) * len, y: y + Math.sin(dir) * len }, end: { x: sx, y: y + Math.tan(dir) * (sx - L0.x) } };
  };
  const y1 = L0.y - size / 2, y2 = L0.y + size / 2;
  // umbra: no part of the lamp is seen; penumbra: only a part of it
  const uTop = edge(y1, -1), uBot = edge(y2, 1), pTop = edge(y2, -1), pBot = edge(y1, 1);
  const umbra = uTop.end.y < uBot.end.y;
  // The lamp as many small lamps, each with its own sharp shadow: together they make the soft one.
  const lamps = Array.from({ length: 16 }, (_, i) => y1 + (size * (i + 0.5)) / 16).map((y) => ({ y, a: edge(y, -1), b: edge(y, 1) }));
  return (
    <ArtFrame kind="experiment" title={L(W.shadow, lang)} body={spec.body || L(W.shadowHint, lang)}>
      <Stage w={320} h={200} label={L(W.shadow, lang)} bg="#1e293b">
        <polygon points={`${L0.x},${y1} ${sx},6 ${sx},194 ${L0.x},${y2}`} fill="#fde68a" opacity="0.3" />
        {lamps.map(({ a, b }, i) => <polygon key={i} points={[a.touch, a.end, b.end, b.touch].map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(" ")} fill="#0b1220" opacity="0.17" />)}
        <Beam pts={[pTop.from, pTop.end]} color="#fde68a" w={1} dash="1 0" opacity={0.7} />
        <Beam pts={[pBot.from, pBot.end]} color="#fde68a" w={1} dash="1 0" opacity={0.7} />
        <Beam pts={[uTop.from, uTop.end]} color="#fde68a" w={1} dash="3 3" />
        <Beam pts={[uBot.from, uBot.end]} color="#fde68a" w={1} dash="3 3" />
        <circle cx={L0.x} cy={L0.y} r={26 + size / 2} fill="url(#mat-glow-warm)" opacity="0.8" />
        <rect x={L0.x - 5} y={y1 - 1} width="10" height={size + 2} rx="5" fill="#fffbeb" stroke="#facc15" />
        <Block x={L0.x - 5} y={y2 + 3} w={10} h={9} color="#94a3b8" lit="rod" rx={2} />
        <defs>
          <radialGradient id="optics-side" cx="0" cy="0.5" r="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="0.62" stopColor="#000" stopOpacity="0.55" /><stop offset="1" stopColor="#000" stopOpacity="0.8" />
          </radialGradient>
        </defs>
        <circle cx={ob.x} cy={ob.y} r={ob.r} fill="#3b82f6" />
        <circle cx={ob.x} cy={ob.y} r={ob.r} fill="url(#optics-side)" />
        {Array.from({ length: 94 }, (_, i) => {
          const y = 6 + i * 2;
          const seen = lamps.filter((l) => y + 1 < l.a.end.y || y + 1 > l.b.end.y).length / lamps.length;
          return <rect key={i} x={sx} y={y} width="8" height="2.3" fill={`hsl(48 90% ${8 + seen * 80}%)`} />;
        })}
        <text x={sx - 5} y={L0.y + 4} textAnchor="end" className="sim-tag" fill="#e2e8f0">{umbra ? L(W.umbra, lang) : ""}</text>
        {size > 2 ? <text x={sx - 5} y={Math.max(14, pTop.end.y - 5)} textAnchor="end" className="sim-tag" fill="#e2e8f0">{L(W.penumbra, lang)}</text> : null}
      </Stage>
      <Controls>
        <Slider label={L(W.lampSize, lang)} value={size} min={0} max={80} step={5} digits={0} lang={lang} onChange={setSize} />
      </Controls>
    </ArtFrame>
  );
}

function Eye({ spec, lang }: SimProps) {
  const [eye, setEye] = useState<"normal" | "myopia" | "hyperopia">("myopia");
  const [gl, setGl] = useState<"none" | "minus" | "plus">("none");
  // Short sight: the eyeball is too long; long sight: too short (drawn stronger than in life).
  const retina = eye === "normal" ? 250 : eye === "myopia" ? 274 : 226;
  const bend = gl === "minus" ? 0.12 : gl === "plus" ? -0.12 : 0;
  const focus = 250 + bend * 200; // where the light meets behind the lens
  const sharp = Math.abs(focus - retina) < 6;
  const glassX = 82, lensX = 170, ys = [-18, -9, 9, 18];
  const mid = (150 + retina + 3) / 2, rx = mid - 150;
  const paths = ys.map((y) => {
    const y1 = y * (1 + bend);
    const x1 = 136 + 22 * (y1 / 32) ** 2;
    const y2 = y1 * (1 - (lensX - x1) / (1.5 * (focus - x1))); // most of the bending is done by the cornea, the lens finishes it
    const y3 = y2 * (1 - (retina - lensX) / (focus - lensX));
    return [{ x: 8, y: 90 + y }, { x: glassX, y: 90 + y }, { x: x1, y: 90 + y1 }, { x: lensX, y: 90 + y2 }, { x: retina, y: 90 + y3 }];
  });
  const spot = Math.abs(paths[3][4].y - 90);
  return (
    <ArtFrame kind="experiment" title={L(W.eye, lang)} body={spec.body || L(W.eyeHint, lang)}>
      <Stage w={320} h={180} label={L(W.eye, lang)}>
        <path d={`M${retina - 6},104 Q${retina + 18},112 ${retina + 40},128`} stroke="#d99a6c" strokeWidth="15" fill="none" />
        <path d={`M${retina - 6},104 Q${retina + 18},112 ${retina + 40},128`} stroke="#f6d28b" strokeWidth="9" fill="none" />
        <ellipse cx={mid} cy="90" rx={rx + 4} ry="60" fill="#f1f5f9" stroke="#94a3b8" />
        <ellipse cx={mid} cy="90" rx={rx + 1} ry="57" fill="#b4483c" />
        <ellipse cx={mid} cy="90" rx={rx - 2} ry="54" fill="#fdf1e3" />
        <ellipse cx={mid} cy="90" rx={rx - 2} ry="54" fill="url(#lit-ball)" opacity="0.35" />
        <path d="M160,56 Q113,90 160,124 Z" fill="#dff1fc" stroke="#7fb4d6" strokeWidth="2.5" />
        <path d="M160,53 Q168,64 163,73 L158,73 Z M160,127 Q168,116 163,107 L158,107 Z" fill="#2f7a4d" stroke="#1c4d30" />
        <path d={`M170,66 L172,44 M170,114 L172,136`} stroke="#c98b7a" strokeWidth="1.5" />
        <ellipse cx={lensX} cy="90" rx="9" ry="25" fill="#cbe9fb" stroke="#4d9ac7" />
        <ellipse cx={lensX} cy="90" rx="9" ry="25" fill="url(#mat-glass)" />
        {gl === "none" ? null : (
          <g>
            <path d={gl === "plus" ? `M${glassX},56 Q${glassX + 13},90 ${glassX},124 Q${glassX - 13},90 ${glassX},56` : `M${glassX - 6},56 H${glassX + 6} Q${glassX - 3},90 ${glassX + 6},124 H${glassX - 6} Q${glassX + 3},90 ${glassX - 6},56`} fill="#bfe3f7" stroke="#0284c7" opacity="0.8" />
            <Block x={glassX - 7} y={51} w={14} h={6} color="#334155" rx={2} />
            <Block x={glassX - 7} y={123} w={14} h={6} color="#334155" rx={2} />
          </g>
        )}
        {paths.map((pts, i) => <Beam key={i} pts={pts} w={1.4} />)}
        <line x1={retina} x2={retina} y1={90 - spot - 1.5} y2={90 + spot + 1.5} stroke={sharp ? "#059669" : "#f97316"} strokeWidth="5" strokeLinecap="round" opacity="0.8" />
      </Stage>
      <Note tone={sharp ? "good" : "bad"}>{L(sharp ? W.sharp : focus < retina ? W.front : W.behind, lang)}</Note>
      <Controls>
        <Choice value={eye} options={[["normal", L(W.normal, lang)], ["myopia", L(W.myopia, lang)], ["hyperopia", L(W.hyperopia, lang)]]} onChange={setEye} />
        <p className="art-ctrl-label">{L(W.glasses, lang)}</p>
        <Choice value={gl} options={[["none", L(W.noGlasses, lang)], ["minus", L(W.minus, lang)], ["plus", L(W.plus, lang)]]} onChange={setGl} />
      </Controls>
    </ArtFrame>
  );
}

