"use client";

import { useState } from "react";
import { ArtFrame } from "@/components/art/frame";
import type { SimProps } from "../sim-block";
import { Arrow, Choice, clamp, Controls, fmt, Note, Readouts, reducedMotion, Slider, Stage, useFrames, useSimReport } from "../kit";
import { L, t } from "../labels";
import { Ball, Block } from "../mech/draw";
import { useSettle } from "../physics-kit";

const W = {
  buoy: t("Experiment: sink or float?", "Փորձ․ կսուզվի՞, թե՞ կլողա", "Опыт: утонет или всплывёт?"),
  buoyHint: t(
    "Pick a material and a liquid and drop the block in. The liquid pushes up with the weight of the liquid the block pushes aside (Archimedes). If that is enough, the block floats.",
    "Ընտրի՛ր նյութը և հեղուկը և գցի՛ր չորսուն։ Հեղուկը վեր է հրում չորսուի դուրս մղած հեղուկի կշռով (Արքիմեդ)։ Եթե դա բավական է, չորսուն լողում է։",
    "Выбери материал и жидкость и опусти брусок. Жидкость выталкивает его с силой, равной весу вытесненной жидкости (Архимед). Если этого хватает, брусок плавает.",
  ),
  depth: t("Experiment: pressure grows with depth", "Փորձ․ ճնշումը աճում է խորության հետ", "Опыт: давление растёт с глубиной"),
  depthHint: t(
    "Lower the probe. The manometer shows p = ρ·g·h. Water jets from deeper holes shoot further.",
    "Իջեցրո՛ւ զոնդը։ Մանոմետրը ցույց է տալիս p = ρ·g·h։ Ավելի խորը անցքերից ջրի շիթերն ավելի հեռու են թռչում։",
    "Опускай датчик. Манометр показывает p = ρ·g·h. Из более глубоких отверстий струи бьют дальше.",
  ),
  vessels: t("Experiment: communicating vessels", "Փորձ․ հաղորդակից անոթներ", "Опыт: сообщающиеся сосуды"),
  vesselsHint: t(
    "Pour water into one tube: the level is the same in every vessel whatever its shape. Add oil on one side and compare the heights.",
    "Ջուր լցրո՛ւ մի խողովակի մեջ․ մակարդակը նույնն է բոլոր անոթներում՝ անկախ ձևից։ Մի կողմում յուղ ավելացրո՛ւ և համեմատի՛ր բարձրությունները։",
    "Налей воду в одну трубку: уровень одинаков во всех сосудах, какой бы ни была их форма. Добавь масло с одной стороны и сравни высоты.",
  ),
  press: t("Experiment: the hydraulic press", "Փորձ․ հիդրավլիկ մամլիչ", "Опыт: гидравлический пресс"),
  pressHint: t(
    "Push the small piston. The pressure is the same everywhere in the liquid (Pascal), so the big piston pushes with a force as many times bigger as its area.",
    "Սեղմի՛ր փոքր մխոցը։ Ճնշումը հեղուկի ամեն տեղում նույնն է (Պասկալ), ուստի մեծ մխոցը սեղմում է այնքան անգամ մեծ ուժով, որքան անգամ մեծ է նրա մակերեսը։",
    "Надави на малый поршень. Давление в жидкости везде одинаково (Паскаль), поэтому большой поршень давит с силой во столько раз больше, во сколько больше его площадь.",
  ),
  solid: t("Experiment: the same brick, different pressure", "Փորձ․ նույն աղյուսը, տարբեր ճնշում", "Опыт: один кирпич — разное давление"),
  solidHint: t(
    "Put the brick on different faces. Its weight does not change, but a smaller area means more pressure and a deeper dent in the sand.",
    "Դի՛ր աղյուսը տարբեր նիստերի վրա։ Կշիռը չի փոխվում, բայց փոքր մակերեսը նշանակում է ավելի մեծ ճնշում և ավելի խոր հետք ավազում։",
    "Ставь кирпич на разные грани. Вес не меняется, но меньшая площадь — больше давление и глубже вмятина в песке.",
  ),
  atm: t("Experiment: Torricelli's tube", "Փորձ․ Տորիչելիի խողովակը", "Опыт: трубка Торричелли"),
  atmHint: t(
    "Air presses on the mercury in the dish and holds up a column about 760 mm high. Climb a mountain: less air above you, a shorter column.",
    "Օդը ճնշում է թասի սնդիկին և պահում մոտ 760 մմ բարձրությամբ սյուն։ Բարձրացի՛ր լեռը․ վերևում ավելի քիչ օդ, ավելի կարճ սյուն։",
    "Воздух давит на ртуть в чашке и держит столб высотой около 760 мм. Поднимись в горы: воздуха над тобой меньше, столб короче.",
  ),
  material: t("Material", "Նյութ", "Материал"),
  liquid: t("Liquid", "Հեղուկ", "Жидкость"),
  volume: t("Volume", "Ծավալ", "Объём"),
  weight: t("Weight", "Կշիռ", "Вес"),
  archimedes: t("Archimedes force", "Արքիմեդի ուժ", "Архимедова сила"),
  floats: t("It floats. Part under the liquid:", "Լողում է։ Հեղուկում գտնվող մասը․", "Плавает. Под жидкостью:"),
  sinks: t("It sinks: the weight is bigger than the greatest Archimedes force.", "Սուզվում է․ կշիռը մեծ է Արքիմեդի ամենամեծ ուժից։", "Тонет: вес больше наибольшей архимедовой силы."),
  depthL: t("Depth h", "Խորություն h", "Глубина h"),
  pressure: t("Pressure", "Ճնշում", "Давление"),
  water: t("water", "ջուր", "вода"),
  salt: t("salt water", "աղաջուր", "солёная вода"),
  oil: t("oil", "յուղ", "масло"),
  mercury: t("mercury", "սնդիկ", "ртуть"),
  cork: t("cork", "խցան", "пробка"),
  wood: t("pine", "սոճի", "сосна"),
  ice: t("ice", "սառույց", "лёд"),
  plastic: t("plastic", "պլաստիկ", "пластик"),
  alu: t("aluminium", "ալյումին", "алюминий"),
  iron: t("iron", "երկաթ", "железо"),
  gold: t("gold", "ոսկի", "золото"),
  water2: t("Water poured", "Լցված ջուր", "Налито воды"),
  addOil: t("Oil on the right", "Յուղ աջ կողմում", "Масло справа"),
  a1: t("Small piston area", "Փոքր մխոցի մակերես", "Площадь малого поршня"),
  a2: t("Big piston area", "Մեծ մխոցի մակերես", "Площадь большого поршня"),
  f1: t("Force on the small piston", "Ուժը փոքր մխոցի վրա", "Сила на малый поршень"),
  f2: t("Force of the big piston", "Մեծ մխոցի ուժը", "Сила большого поршня"),
  gain: t("Gain in force", "Ուժի շահում", "Выигрыш в силе"),
  face: t("Face", "Նիստ", "Грань"),
  flat: t("lying flat", "պառկած", "плашмя"),
  edge: t("on its side", "կողքի վրա", "на ребре"),
  end: t("standing", "կանգնած", "стоя"),
  area: t("Area", "Մակերես", "Площадь"),
  height: t("Altitude", "Բարձրություն ծովի մակերևույթից", "Высота над уровнем моря"),
  column: t("Mercury column", "Սնդիկի սյուն", "Столб ртути"),
  boil: t("Water boils at", "Ջուրը եռում է", "Вода кипит при"),
  aragats: t("Aragats summit", "Արագածի գագաթ", "Вершина Арагаца"),
  yerevan: t("Yerevan", "Երևան", "Ереван"),
  sea: t("sea level", "ծովի մակարդակ", "уровень моря"),
  everest: t("Everest", "Էվերեստ", "Эверест"),
};
const U = { N: t("N", "Ն", "Н"), kPa: t("kPa", "կՊա", "кПа"), cm: t("cm", "սմ", "см"), cm3: t("cm³", "սմ³", "см³"), cm2: t("cm²", "սմ²", "см²"), m: t("m", "մ", "м"), mm: t("mm", "մմ", "мм"), Pa: t("Pa", "Պա", "Па"), kgm3: t("kg/m³", "կգ/մ³", "кг/м³") };

const LIQUIDS = { water: [1000, "#7dd3fc"], salt: [1030, "#5eead4"], oil: [900, "#fde047"], mercury: [13600, "#cbd5e1"] } as const;
const SOLIDS = { cork: [240, "#d6a46b"], wood: [520, "#e3b875"], ice: [900, "#e0f2fe"], plastic: [1100, "#f472b6"], alu: [2700, "#cbd5e1"], iron: [7800, "#64748b"], gold: [19300, "#facc15"] } as const;

export default function Fluids({ spec, lang }: SimProps) {
  const m = spec.opts.mode ?? "buoyancy";
  if (m === "depth") return <Depth spec={spec} lang={lang} />;
  if (m === "vessels") return <Vessels spec={spec} lang={lang} />;
  if (m === "press") return <Press spec={spec} lang={lang} />;
  if (m === "solid") return <SolidP spec={spec} lang={lang} />;
  if (m === "atm") return <Atm spec={spec} lang={lang} />;
  return <Buoyancy spec={spec} lang={lang} />;
}

/** Paint of a solid block by its material. */
const LOOK: Record<string, "face" | "bar"> = { alu: "bar", iron: "bar", gold: "bar" };

function Buoyancy({ spec, lang }: SimProps) {
  const [mat, setMat] = useState<keyof typeof SOLIDS>((spec.opts.material as keyof typeof SOLIDS) ?? "wood");
  const [liq, setLiq] = useState<keyof typeof LIQUIDS>("water");
  const [vol, setVol] = useState(500); // cm³
  const [rb, cb] = SOLIDS[mat];
  const [rl, cl] = LIQUIDS[liq];
  const g = 10;
  const V = vol / 1e6;
  const P = rb * V * g;
  const floats = rb < rl;
  useSimReport({ material: mat, floats });
  const frac = floats ? rb / rl : 1;
  const side = Math.cbrt(vol) * 4; // px, 4 px to a cm
  const bottom = 176, wide = 220, rest = 84; // the tank and the level without the block
  // the block pushes the level up by what it has under water: level = rest − sub·side²/wide
  const topAt = (sub: number) => rest - (sub * side * side) / wide - side * (1 - sub);
  const aim = floats ? topAt(frac) : bottom - side;
  const [s, setS] = useState({ y: aim, v: 0 });
  const still = reducedMotion();
  useFrames(!still && (s.y !== aim || s.v !== 0), (dt) => setS(({ y, v }) => {
    for (let k = 0; k < 8; k++) {
      const sub = clamp((y + side - rest) / (side - (side * side) / wide), 0, 1);
      // weight, Archimedes force and drag; the block also drags some liquid along with it
      const heavy = rb + 0.5 * rl * sub;
      v += ((700 * (rb - rl * sub)) / heavy - (4 * rl * sub * v) / heavy) * (dt / 8);
      y += v * (dt / 8);
      if (y > bottom - side) { y = bottom - side; v = 0; }
    }
    return Math.abs(y - aim) < 0.1 && Math.abs(v) < 1 ? { y: aim, v: 0 } : { y, v };
  }));
  const top = still ? aim : s.y;
  const sub = clamp((top + side - rest) / (side - (side * side) / wide), 0, 1);
  const level = rest - (sub * side * side) / wide;
  const FA = rl * V * g * sub;
  const k = Math.min(5, 44 / Math.max(P, rl * V * g * frac)); // px per newton, the same for both arrows
  const mid = top + side / 2;
  const N = L(U.N, lang);
  return (
    <ArtFrame kind="experiment" title={L(W.buoy, lang)} body={spec.body || L(W.buoyHint, lang)}>
      <Stage w={320} h={216} label={L(W.buoy, lang)}>
        <Block x={0} y={182} w={320} h={34} color="#d9b98a" />
        <rect x="42" y="182" width="236" height="10" fill="url(#lit-shadow)" />
        <rect x="50" y="30" width="220" height="148" fill="#eff6ff" />
        <Block x={160 - side / 2} y={top} w={side} h={side} rx={2} lit={LOOK[mat] ?? "face"} color={cb} stroke="#1e1b4b" />
        {mat === "wood" ? [0.25, 0.5, 0.75].map((q) => <path key={q} d={`M${160 - side / 2} ${top + side * q}q${side / 4} -3 ${side / 2} 0t${side / 2} 0`} fill="none" stroke="#a8743a" strokeWidth="1" />) : null}
        {mat === "cork" ? [0, 1, 2, 3, 4, 5].map((q) => <circle key={q} cx={160 + side * (((q * 37) % 80) / 100 - 0.4)} cy={top + side * (0.12 + ((q * 53) % 78) / 100)} r="1.2" fill="#8a5a2b" />) : null}
        <rect x="50" y={level} width="220" height={178 - level} fill={cl} opacity="0.5" />
        <rect x="50" y={level} width="220" height={178 - level} fill="url(#lit-face)" opacity="0.5" />
        <line x1="50" x2="270" y1={level} y2={level} stroke="#fff" strokeWidth="1.6" opacity="0.85" />
        <rect x="50" y="30" width="220" height="148" fill="url(#mat-glass)" />
        <path d="M48.5 28V180H271.5V28" fill="none" stroke="#64748b" strokeWidth="3" strokeLinejoin="round" />
        <Arrow x1={160 - side / 2 - 12} y1={mid} x2={160 - side / 2 - 12} y2={mid + P * k} color="#1e1b4b" />
        <text x={160 - side / 2 - 20} y={mid + (P * k) / 2 + 3} textAnchor="end" className="sim-tag" fill="#1e1b4b">P {fmt(P, 1, lang)} {N}</text>
        <Arrow x1={160 + side / 2 + 12} y1={mid} x2={160 + side / 2 + 12} y2={mid - FA * k} color="#0369a1" />
        <text x={160 + side / 2 + 20} y={mid - (FA * k) / 2 + 3} className="sim-tag" fill="#0369a1">F<tspan dy="3" fontSize="7">A</tspan><tspan dy="-3"> {fmt(FA, 1, lang)} {N}</tspan></text>
      </Stage>
      <Note tone={floats ? "good" : "bad"}>{floats ? `${L(W.floats, lang)} ${fmt(frac * 100, 0, lang)} %` : L(W.sinks, lang)}</Note>
      <Readouts
        items={[
          [`ρ ${L(W[mat], lang)}`, `${rb} ${L(U.kgm3, lang)}`],
          [`ρ ${L(W[liq], lang)}`, `${rl} ${L(U.kgm3, lang)}`, "#0284c7"],
          [L(W.weight, lang), `${fmt(P, 2, lang)} ${N}`],
          [L(W.archimedes, lang), `${fmt(FA, 2, lang)} ${N}`, "#0284c7"],
        ]}
      />
      <Controls>
        <p className="art-ctrl-label">{L(W.material, lang)}</p>
        <Choice value={mat} options={(Object.keys(SOLIDS) as Array<keyof typeof SOLIDS>).map((k) => [k, L(W[k], lang)])} onChange={(k) => { setMat(k); setS({ y: 34 - side / 2, v: 0 }); }} />
        <p className="art-ctrl-label">{L(W.liquid, lang)}</p>
        <Choice value={liq} options={(Object.keys(LIQUIDS) as Array<keyof typeof LIQUIDS>).map((k) => [k, L(W[k], lang)])} onChange={setLiq} />
        <Slider label={L(W.volume, lang)} value={vol} min={100} max={1000} step={100} unit={L(U.cm3, lang)} digits={0} lang={lang} onChange={setVol} />
      </Controls>
    </ArtFrame>
  );
}

function Depth({ spec, lang }: SimProps) {
  const [h, setH] = useState(0.5);
  const [liq, setLiq] = useState<keyof typeof LIQUIDS>("water");
  const [rl, cl] = LIQUIDS[liq];
  const p = rl * 10 * h;
  const S = 100, top = 30, bottom = top + S, ground = 216; // the tank is 1 m deep and stands on a table
  const dive = useSettle(h, 8);
  const y = top + dive * S;
  const dh = (rl / 1000) * dive * S; // the manometer is filled with water, same scale
  return (
    <ArtFrame kind="experiment" title={L(W.depth, lang)} body={spec.body || L(W.depthHint, lang)}>
      <Stage w={320} h={232} label={L(W.depth, lang)}>
        <Block x={0} y={ground} w={320} h={16} color="#cbd5e1" />
        <Block x={14} y={bottom + 2} w={92} h={8} rx={1} color="#b97f42" />
        <Block x={20} y={bottom + 10} w={8} h={ground - bottom - 10} lit="rod" color="#a56f38" />
        <Block x={92} y={bottom + 10} w={8} h={ground - bottom - 10} lit="rod" color="#a56f38" />
        {[0.3, 0.6, 0.9].map((d) => {
          // Torricelli: v = √(2gd), then the jet is a thrown body: x = 2√(d·y)
          const drop = (ground - top) / S - d;
          const pts = Array.from({ length: 15 }, (_, k) => { const f = (drop * k * k) / 196; return `${(102 + 2 * Math.sqrt(d * f) * S).toFixed(1)},${(top + (d + f) * S).toFixed(1)}`; }).join(" ");
          return (
            <g key={d} fill="none" strokeLinecap="round">
              <ellipse cx={102 + 2 * Math.sqrt(d * drop) * S} cy={ground + 3} rx="11" ry="2.8" fill={cl} stroke="#fff" strokeWidth="0.6" />
              <polyline points={pts} stroke={cl} strokeWidth="3.6" />
              <polyline points={pts} stroke="#fff" strokeWidth="1.2" strokeDasharray="6 4" className="sim-flow" opacity="0.8" />
            </g>
          );
        })}
        <rect x="20" y={top} width="80" height={S} fill={cl} opacity="0.75" />
        <rect x="20" y={top} width="80" height={S} fill="url(#lit-face)" opacity="0.6" />
        <rect x="20" y="16" width="80" height={bottom - 16} fill="url(#mat-glass)" />
        <path d={`M18.5 16V${bottom + 1.5}H101.5V16`} fill="none" stroke="#64748b" strokeWidth="3" />
        {[0.3, 0.6, 0.9].map((d) => <rect key={d} x="99" y={top + d * S - 2} width="5" height="4" fill={cl} />)}
        <path d={`M60 ${y - 4}V8H236V24`} fill="none" stroke="#475569" strokeWidth="3" strokeLinejoin="round" />
        <path d={`M60 ${y - 4}V8H236V24`} fill="none" stroke="#cbd5e1" strokeWidth="1.2" strokeLinejoin="round" />
        <Block x={48} y={y - 5} w={24} h={6} rx={2} lit="bar" color="#e11d48" />
        <line x1="20" x2="100" y1={y} y2={y} stroke="#e11d48" strokeDasharray="3 3" />
        <text x="106" y="26" className="sim-tag" fill="#e11d48">h = {fmt(h, 2, lang)} {L(U.m, lang)}</text>
        <Block x={222} y={18} w={76} h={134} rx={5} color="#f8fafc" stroke="#94a3b8" />
        <path d="M236 24V130A11 11 0 0 0 258 130V24" fill="none" stroke="#64748b" strokeWidth="9" />
        <path d="M236 24V130A11 11 0 0 0 258 130V24" fill="none" stroke="#fff" strokeWidth="6.5" />
        <path d={`M236 ${78 + dh / 2}V130A11 11 0 0 0 258 130V${78 - dh / 2}`} fill="none" stroke="#e11d48" strokeWidth="6.5" />
        <path d={`M242 ${78 + dh / 2}H276M264 ${78 - dh / 2}H276`} stroke="#9f1239" strokeWidth="0.8" strokeDasharray="2 2" />
        <Arrow x1={272} y1={78 + dh / 2} x2={272} y2={78 - dh / 2} color="#9f1239" width={1.6} head={5} />
        <text x="278" y="81" className="sim-tag" fill="#e11d48">Δh</text>
      </Stage>
      <Readouts items={[[L(W.pressure, lang), `${fmt(p / 1000, 2, lang)} ${L(U.kPa, lang)}`, "#e11d48"], ["ρ", `${rl} ${L(U.kgm3, lang)}`]]} />
      <Controls>
        <Choice value={liq} options={(["water", "oil", "salt"] as const).map((k) => [k, L(W[k], lang)])} onChange={setLiq} />
        <Slider label={L(W.depthL, lang)} value={h} min={0} max={1} step={0.05} unit={L(U.m, lang)} digits={2} lang={lang} onChange={setH} />
      </Controls>
    </ArtFrame>
  );
}

function Vessels({ spec, lang }: SimProps) {
  const [w, setW] = useState(60);
  const [oil, setOil] = useState(false);
  const base = useSettle(170 - w * 1.4, 6, 0.35); // level without oil
  const oilH = Math.max(0, useSettle(oil ? 24 : 0, 5, 0.35));
  // ρ(oil)·h(oil) = ρ(water)·h(water); what leaves the right arm (20 of about 142 px of width) raises the others
  const diff = oilH * 0.9;
  const lw = base - (diff * 20) / 142, rw = lw + diff;
  // four vessels of different shapes and the narrow arm on the right, one body of water
  const glass = "M30 18V172Q30 180 38 180H282Q290 180 290 172V18M46 18V160H60V18M96 18V160H124L140 18M180 18L196 160H222V18M236 18V160H270V18";
  const inside = "M30 18V172Q30 180 38 180H282Q290 180 290 172V18H270V160H236V18H222V160H196L180 18H140L124 160H96V18H60V160H46V18Z";
  return (
    <ArtFrame kind="experiment" title={L(W.vessels, lang)} body={spec.body || L(W.vesselsHint, lang)}>
      <Stage w={320} h={200} label={L(W.vessels, lang)}>
        <defs><clipPath id="vessels-clip"><path d={inside} /></clipPath></defs>
        <Block x={0} y={184} w={320} h={16} color="#d9b98a" />
        <path d={inside} fill="#f1f7fd" />
        <g clipPath="url(#vessels-clip)">
          <rect x="0" y={lw} width="251" height="200" fill="#5bb5ee" />
          <rect x="250" y={rw} width="70" height="200" fill="#5bb5ee" />
          <rect x="250" y={rw - oilH} width="70" height={oilH} fill="#facc15" />
          <rect x="0" y={Math.min(lw, rw - oilH)} width="320" height="200" fill="url(#lit-face)" opacity="0.6" />
          <path d={`M0 ${lw}H250M250 ${rw - oilH}H320`} stroke="#fff" strokeWidth="2.4" opacity="0.8" />
        </g>
        {[[30, 16], [60, 36], [222, 14], [270, 20]].map(([x, wd]) => <rect key={x} x={x} y="18" width={wd} height="154" fill="url(#mat-glass)" />)}
        <path d="M124 160L140 18H180L196 160Z" fill="url(#mat-glass)" />
        <path d={glass} fill="none" stroke="#64748b" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="14" x2="306" y1={lw} y2={lw} stroke="#0369a1" strokeWidth="1.2" strokeDasharray="4 3" />
        {oil ? <line x1="250" x2="306" y1={rw} y2={rw} stroke="#a16207" strokeWidth="1.2" strokeDasharray="4 3" /> : null}
      </Stage>
      {oil ? <Note>h({L(W.oil, lang)}) · 900 = h({L(W.water, lang)}) · 1000</Note> : null}
      <Controls>
        <Slider label={L(W.water2, lang)} value={w} min={20} max={90} step={5} unit="%" digits={0} lang={lang} onChange={setW} />
        <div className="art-chips"><button type="button" className={`art-chip${oil ? " is-active" : ""}`} onClick={() => setOil(!oil)}>{L(W.addOil, lang)}</button></div>
      </Controls>
    </ArtFrame>
  );
}

function Press({ spec, lang }: SimProps) {
  const [a1, setA1] = useState(2);
  const [a2, setA2] = useState(40);
  const [f1, setF1] = useState(100);
  const f2 = (f1 * a2) / a1;
  const p = f1 / (a1 / 1e4);
  const d1 = useSettle(Math.min(40, f1 / 6), 8); // small piston travel, px
  const d2 = (d1 * a1) / a2; // the same volume of oil
  const w1 = 14 * Math.sqrt(a1), w2 = 14 * Math.sqrt(a2); // round pistons: width ~ √area
  const N = L(U.N, lang);
  const l1 = 70 - w1 / 2, r1 = 70 + w1 / 2, l2 = 222 - w2 / 2, r2 = 222 + w2 / 2;
  const y1 = 84 + d1, y2 = 108 - d2; // under sides of the pistons
  const pot = `M${l1} 64V170Q${l1} 178 ${l1 + 8} 178H${r2 - 8}Q${r2} 178 ${r2} 170V74M${r1} 64V154H${l2}V74`;
  const fluid = `M${l1} ${y1}V170Q${l1} 178 ${l1 + 8} 178H${r2 - 8}Q${r2} 178 ${r2} 170V${y2}H${l2}V154H${r1}V${y1}Z`;
  return (
    <ArtFrame kind="experiment" title={L(W.press, lang)} body={spec.body || L(W.pressHint, lang)}>
      <Stage w={320} h={200} label={L(W.press, lang)}>
        <Block x={0} y={184} w={320} h={16} color="#cbd5e1" />
        <path d={fluid} fill="#f2c14e" /><path d={fluid} fill="url(#lit-face)" />
        <Block x={65} y={46 + d1} w={10} h={y1 - 52 - d1} lit="rod" color="#94a3b8" />
        <Block x={56} y={42 + d1} w={28} h={6} rx={2} lit="bar" color="#64748b" />
        <Block x={l1 + 1.5} y={y1 - 10} w={w1 - 3} h={10} rx={1.5} lit="rod" color="#64748b" />
        <Block x={l2 + 1.5} y={y2 - 12} w={w2 - 3} h={12} rx={1.5} lit="rod" color="#64748b" />
        <path d={pot} fill="none" stroke="#475569" strokeWidth="5" strokeLinejoin="round" />
        <path d={pot} fill="none" stroke="#cbd5e1" strokeWidth="1.4" strokeLinejoin="round" />
        <Arrow x1={70} y1={42 + d1 - 6 - f1 / 6.5} x2={70} y2={42 + d1} color="#e11d48" />
        <text x="82" y="32" className="sim-tag" fill="#e11d48">F₁ {f1} {N}</text>
        <Arrow x1={222} y1={y2 - 14} x2={222} y2={y2 - 14 - Math.min(66, f2 / 30)} color="#059669" />
        <text x="222" y="18" textAnchor="middle" className="sim-tag" fill="#059669">F₂ {fmt(f2, 0, lang)} {N}</text>
      </Stage>
      <Readouts items={[[L(W.pressure, lang), `${fmt(p / 1000, 0, lang)} ${L(U.kPa, lang)}`], [L(W.f2, lang), `${fmt(f2, 0, lang)} ${N}`, "#059669"], [L(W.gain, lang), `× ${fmt(a2 / a1, 1, lang)}`, "#7c3aed"]]} />
      <Controls>
        <Slider label={L(W.f1, lang)} value={f1} min={0} max={200} step={10} unit={N} digits={0} lang={lang} onChange={setF1} />
        <Slider label={L(W.a1, lang)} value={a1} min={1} max={10} unit={L(U.cm2, lang)} digits={0} lang={lang} onChange={setA1} />
        <Slider label={L(W.a2, lang)} value={a2} min={10} max={60} step={5} unit={L(U.cm2, lang)} digits={0} lang={lang} onChange={setA2} />
      </Controls>
    </ArtFrame>
  );
}

function SolidP({ spec, lang }: SimProps) {
  const [face, setFace] = useState<"flat" | "edge" | "end">("flat");
  const dims = { flat: [25, 12, 6.5], edge: [25, 6.5, 12], end: [12, 6.5, 25] } as const; // width, depth, height in cm
  const [w, d, h] = dims[face];
  const P = 35; // N, a brick of 3.5 kg
  const area = w * d;
  const p = P / (area / 1e4);
  const dent = Math.min(26, p / 400);
  const S = 4.4; // px per cm
  // the brick is put down from a little height, then the sand stops it exactly at its dent
  const [z, setZ] = useState({ y: dent, v: 0 });
  useFrames(z.y < dent && !reducedMotion(), (dt) => setZ(({ y, v }) => {
    for (let k = 0; k < 8 && y < dent; k++) {
      v += (y < 0 ? 900 : -(900 * 24) / dent) * (dt / 8);
      y += Math.max(20, v) * (dt / 8);
    }
    return { y: Math.min(y, dent), v };
  }));
  const y = reducedMotion() ? dent : z.y;
  const fw = w * S, fh = h * S, dx = d * S * 0.42, dy = d * S * 0.26;
  const x = 160 - (fw + dx) / 2, base = 140 + y, sink = Math.max(0, y);
  return (
    <ArtFrame kind="experiment" title={L(W.solid, lang)} body={spec.body || L(W.solidHint, lang)}>
      <Stage w={320} h={190} label={L(W.solid, lang)}>
        <rect width="320" height="120" fill="url(#mat-sky)" />
        <rect y="112" width="320" height="78" fill="#e7cf9b" />
        <rect y="112" width="320" height="78" fill="url(#lit-face)" opacity="0.7" />
        {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={(i * 47) % 320} cy={116 + ((i * 29) % 72)} r="0.8" fill={i % 2 ? "#b08d4f" : "#fff7e0"} />)}
        <path d={`M${x - 14} 142L${x + fw + 12} 142L${x + fw + dx + 30} ${138 - dy}L${x + dx} ${138 - dy}Z`} fill="#7c5a1e" opacity={0.28 / (1 + Math.max(0, -y) / 20)} />
        <g stroke="#7c2d12" strokeWidth="0.8" strokeLinejoin="round">
          <path d={`M${x + fw} ${base - fh}l${dx} ${-dy}v${fh}l${-dx} ${dy}z`} fill="#8f2f0c" />
          <path d={`M${x} ${base - fh}l${dx} ${-dy}h${fw}l${-dx} ${dy}z`} fill="#e0713f" />
        </g>
        <Block x={x} y={base - fh} w={fw} h={fh} rx={1} color="#c2501f" stroke="#7c2d12" />
        {[0.2, 0.45, 0.7, 0.88].map((q, i) => <ellipse key={q} cx={x + fw * q} cy={base - fh * (0.3 + 0.17 * ((i * 2) % 3))} rx="2.4" ry="1.2" fill="#7c2d12" opacity="0.35" />)}
        {sink ? (
          <>
            <path d={`M${x - 5} 140Q${x} ${140 - sink * 0.35} ${x + 4} 140H${x + fw}l${dx} ${-dy}q6 ${-sink * 0.3} 9 ${2}l${-dx + 2} ${dy + 6}V${142 + sink}H${x - 8}Z`} fill="#e3c88e" />
            <path d={`M${x - 5} 140Q${x} ${140 - sink * 0.35} ${x + 4} 140H${x + fw}l${dx} ${-dy}`} fill="none" stroke="#a16207" strokeWidth="1.4" />
          </>
        ) : null}
      </Stage>
      <Readouts items={[[L(W.weight, lang), `${P} ${L(U.N, lang)}`], [L(W.area, lang), `${fmt(area, 0, lang)} ${L(U.cm2, lang)}`], [L(W.pressure, lang), `${fmt(p, 0, lang)} ${L(U.Pa, lang)}`, "#e11d48"]]} />
      <Controls>
        <Choice value={face} options={[["flat", L(W.flat, lang)], ["edge", L(W.edge, lang)], ["end", L(W.end, lang)]]} onChange={(f) => { setFace(f); setZ({ y: -24, v: 0 }); }} />
      </Controls>
    </ArtFrame>
  );
}

function Atm({ spec, lang }: SimProps) {
  const [alt, setAlt] = useState(0);
  const mm = 760 * Math.exp(-alt / 8400);
  const boil = 100 - alt / 300;
  const presets: Array<[number, string]> = [[0, L(W.sea, lang)], [990, L(W.yerevan, lang)], [4090, L(W.aragats, lang)], [8849, L(W.everest, lang)]];
  const dish = 176, mmNow = useSettle(mm, 6), col = dish - mmNow * 0.19; // the column is measured from the mercury in the dish
  const Y = (m: number) => 186 - m / 60; // a mountain 9 km high
  const now = useSettle(alt, 6);
  const px = 176 + (now / 9000) * 68; // the climber goes up the left slope
  return (
    <ArtFrame kind="experiment" title={L(W.atm, lang)} body={spec.body || L(W.atmHint, lang)}>
      <Stage w={320} h={200} label={L(W.atm, lang)}>
        <rect width="320" height="200" fill="url(#mat-sky)" />
        <path d={`M160 186L176 186L189 156L206 121L221 85L233 62L246 34L256 60L268 84L276 118L292 146L304 176L320 186Z`} fill="#8b93a3" />
        <path d={`M246 34L256 60L268 84L276 118L292 146L304 176L320 186H262L250 120Z`} fill="#0f172a" opacity="0.22" />
        <path d="M246 34L233 62L237 68L242 82L248 72L255 80L262 72Z" fill="#fff" />
        {[0, 2, 4, 6, 8].map((k) => <text key={k} x="316" y={Y(k * 1000) + (k ? 3 : 0)} textAnchor="end" className="sim-axis" style={{ fill: "#334155" }}>{k ? k * 1000 : `0 ${L(U.m, lang)}`}</text>)}
        <Block x={0} y={186} w={320} h={14} color="#7fae68" />
        <line x1={px} x2="292" y1={Y(now)} y2={Y(now)} stroke="#e11d48" strokeDasharray="3 3" />
        <Ball x={px} y={Y(now)} r={4.5} color="#e11d48" />
        <path d={`M24 166V184Q24 190 30 190H118Q124 190 124 184V166`} fill="#fff" fillOpacity="0.5" stroke="#64748b" strokeWidth="2" />
        <Block x={25} y={dish} w={98} h={13} rx={3} lit="bar" color="#aab4c3" />
        <Block x={67} y={col} w={14} h={186 - col} rx={2} lit="rod" color="#aab4c3" />
        <ellipse cx="74" cy={col} rx="7" ry="1.8" fill="#e2e8f0" />
        <path d="M65 186V20Q65 12 74 12T83 20V186" fill="url(#mat-glass)" stroke="#64748b" strokeWidth="1.8" />
        <path d={`M92 ${dish}V${col}M88 ${dish}h8M88 ${col}h8`} stroke="#1e1b4b" strokeWidth="1.2" />
        <text x="97" y={(dish + col) / 2 + 3} className="sim-tag" fill="#1e1b4b">{fmt(mm, 0, lang)} {L(U.mm, lang)}</text>
        {[32, 45, 58, 104, 116].map((x) => <Arrow key={x} x1={x} y1={dish - 3 - mmNow * 0.042} x2={x} y2={dish - 2} color="#0284c7" width={2} head={6} />)}
      </Stage>
      <Readouts items={[[L(W.column, lang), `${fmt(mm, 0, lang)} ${L(U.mm, lang)}`], [L(W.pressure, lang), `${fmt((mm * 133.3) / 1000, 1, lang)} ${L(U.kPa, lang)}`, "#0284c7"], [L(W.boil, lang), `${fmt(boil, 0, lang)} °C`, "#e11d48"]]} />
      <Controls>
        <Slider label={L(W.height, lang)} value={alt} min={0} max={9000} step={100} unit={L(U.m, lang)} digits={0} lang={lang} onChange={setAlt} />
        <Choice value={String(alt)} options={presets.map(([a, n]) => [String(a), n] as [string, string])} onChange={(v) => setAlt(Number(v))} />
      </Controls>
    </ArtFrame>
  );
}
