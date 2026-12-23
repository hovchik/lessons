"use client";

import { Arrow } from "../kit";
import { t } from "../labels";
import { Ball, ease, Glow, scatter, Tag } from "./draw";
import { along, curve, dOf, lerp, Lit, seg, T } from "./shape";
import type { Mech } from "./types";

/* Step-by-step geography: seasons, the water cycle, moving plates, winds, population change. */

const TAU = 2 * Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;

/* ---------------- a globe ---------------- */

type V = number[];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Coastlines as longitude, latitude. */
const AFRICA = [[-17, 15], [-16, 21], [-10, 30], [-6, 35], [3, 37], [10, 37], [11, 33], [20, 31], [25, 32], [32, 31], [35, 27], [37, 21], [43, 12], [51, 12], [48, 5], [42, -2], [39, -7], [40, -15], [35, -20], [33, -27], [27, -34], [19, -35], [15, -27], [12, -18], [13, -11], [9, -2], [9, 4], [4, 6], [-4, 5], [-8, 4], [-13, 9]];
const S_AMERICA = [[-77, 8], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-44, -3], [-35, -6], [-35, -9], [-39, -14], [-40, -21], [-48, -26], [-53, -34], [-58, -38], [-62, -39], [-65, -43], [-67, -50], [-69, -54], [-74, -51], [-74, -42], [-73, -35], [-70, -19], [-76, -14], [-81, -5], [-80, 1]];
const LANDS = [
  AFRICA, S_AMERICA,
  [[-166, 66], [-156, 71], [-128, 70], [-95, 68], [-85, 66], [-93, 59], [-82, 53], [-78, 62], [-65, 59], [-56, 52], [-65, 45], [-70, 42], [-76, 35], [-81, 25], [-84, 30], [-95, 29], [-97, 22], [-90, 21], [-83, 9], [-90, 14], [-105, 20], [-118, 34], [-124, 42], [-125, 49], [-135, 58], [-150, 60], [-160, 56]],
  [[-9, 37], [-9, 43], [-2, 44], [-4, 48], [5, 52], [9, 57], [6, 60], [12, 66], [25, 71], [45, 67], [60, 69], [75, 73], [105, 77], [140, 72], [170, 69], [180, 66], [163, 60], [156, 52], [143, 59], [135, 54], [140, 48], [128, 40], [121, 30], [110, 21], [106, 10], [103, 2], [99, 10], [95, 17], [88, 22], [80, 14], [77, 8], [73, 18], [67, 25], [57, 26], [57, 19], [44, 12], [36, 28], [35, 36], [27, 37], [19, 42], [16, 39], [10, 44], [3, 42], [-2, 37]],
  [[114, -22], [122, -18], [131, -12], [141, -12], [146, -19], [153, -27], [150, -37], [140, -38], [131, -32], [116, -34]],
  [[-55, 82], [-20, 81], [-22, 70], [-43, 60], [-53, 68]],
];

/** From longitude and latitude to the picture (x right, y up, z towards us), for a globe with its north pole along n. */
const toView = (n: V, spin: number) => {
  const m = Math.hypot(n[0], n[1]), e1 = [(-n[2] * n[0]) / m, (-n[2] * n[1]) / m, m], e2 = cross(n, e1);
  return ([lon, lat]: V) => {
    const c = Math.cos(rad(lat)), a = c * Math.cos(rad(lon) + spin), b = c * Math.sin(rad(lon) + spin), s = Math.sin(rad(lat));
    return [0, 1, 2].map((j) => a * e1[j] + b * e2[j] + s * n[j]);
  };
};

/** An outline on the globe; what is behind the edge is pushed onto the edge. */
const shore = (pts: V[], r: number) => pts.some((q) => q[2] > 0)
  ? `${dOf(pts.map(([x, y, z]) => { const s = z < 0 ? r / Math.hypot(x, y) : r; return [x * s, -y * s]; }))}Z` : "";

/** The Earth with its night side; n = north pole, sun = direction to the Sun, both as unit vectors in the picture. */
function Globe({ x, y, r, n, sun, spin, lines }: { x: number; y: number; r: number; n: V; sun: V; spin: number; lines?: boolean }) {
  const view = toView(n, spin);
  const circle = (lat: number) => {
    const pts = Array.from({ length: 49 }, (_, j) => view([j * 7.5, lat]));
    return pts.map((q, j) => (q[2] > 0 ? `${j && pts[j - 1][2] > 0 ? "L" : "M"}${(q[0] * r).toFixed(1)},${(-q[1] * r).toFixed(1)}` : "")).join("");
  };
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r} fill="#2f7fd1" />
      <path d={LANDS.map((l) => shore(l.map(view), r)).join(" ")} fill="#5da84f" />
      <path d={shore(Array.from({ length: 12 }, (_, j) => view([j * 30, -70])), r)} fill="#f1f7fb" /><path d={shore(Array.from({ length: 12 }, (_, j) => view([j * 30, 80])), r)} fill="#f1f7fb" />
      {lines ? <g fill="none" stroke="#fff" strokeWidth="0.8" opacity="0.75"><path d={circle(0)} strokeWidth="1.6" stroke="#fde68a" />{[66.5, 23.5, -23.5, -66.5].map((l) => <path key={l} d={circle(l)} strokeDasharray="3 2" />)}</g> : null}
      <path transform={`rotate(${(Math.atan2(-sun[1], sun[0]) * 180) / Math.PI + 180})`} d={`M0,${-r} A${r},${r} 0 0 1 0,${r} A${Math.max(0.01, r * Math.abs(sun[2]))},${r} 0 0 ${sun[2] > 0 ? 0 : 1} 0,${-r} Z`} fill="#060b18" opacity="0.66" />
      <circle r={r} fill="none" stroke="#8ec7f5" strokeWidth="1.2" strokeOpacity="0.7" />
      <path d={`M${n[0] * r},${-n[1] * r} L${n[0] * r * 1.35},${-n[1] * r * 1.35} M${-n[0] * r},${n[1] * r} L${-n[0] * r * 1.35},${n[1] * r * 1.35}`} stroke="#fb7185" strokeWidth={lines ? 2.6 : 2} strokeLinecap="round" />
      <text x={n[0] * r * 1.35 + (n[0] < -0.1 ? -7 : 7)} y={-n[1] * r * 1.35 + 3} textAnchor="middle" fontSize="10" fontWeight="900" fill="#fda4af">N</text>
    </g>
  );
}

/* ---------------- seasons ---------------- */

/** Orbit stations in step order: March (front), June (right), September (back), December (left). */
const STATIONS = [90, 0, -90, -180];
const TILT = rad(23.5);
/** We look at the orbit from above at this angle. */
const LOOK = Math.asin(0.55);

const seasons: Mech = {
  title: t("Why the seasons change", "Ինչու են փոխվում եղանակները", "Почему меняются времена года"),
  caps: [
    t("21 March: the Earth's axis is tilted, but neither hemisphere leans towards the Sun. Day equals night everywhere: the spring equinox.", "Մարտի 21․ Երկրի առանցքը թեքված է, բայց ոչ մի կիսագունդ չի թեքվում դեպի Արեգակը։ Ամենուր ցերեկը հավասար է գիշերին․ գարնանային գիշերահավասար։", "21 марта: ось Земли наклонена, но ни одно полушарие не обращено к Солнцу. День равен ночи повсюду — весеннее равноденствие."),
    t("22 June: the Northern Hemisphere leans towards the Sun. The Sun is high, days are long: summer in the north, winter in the south.", "Հունիսի 22․ Հյուսիսային կիսագունդը թեքված է դեպի Արեգակը։ Արեգակը բարձր է, օրերը՝ երկար․ ամառ հյուսիսում, ձմեռ հարավում։", "22 июня: Северное полушарие наклонено к Солнцу. Солнце высоко, дни длинные — лето на севере, зима на юге."),
    t("23 September: again neither hemisphere leans towards the Sun. Day equals night: the autumn equinox.", "Սեպտեմբերի 23․ կրկին ոչ մի կիսագունդ չի թեքվում դեպի Արեգակը։ Ցերեկը հավասար է գիշերին․ աշնանային գիշերահավասար։", "23 сентября: снова ни одно полушарие не обращено к Солнцу. День равен ночи — осеннее равноденствие."),
    t("22 December: the axis still points the same way in space, but now the Southern Hemisphere faces the Sun. Winter in the north, summer in Australia.", "Դեկտեմբերի 22․ առանցքը տարածության մեջ դեռ նույն ուղղությունն ունի, բայց այժմ Արեգակին նայում է Հարավային կիսագունդը։ Ձմեռ հյուսիսում, ամառ Ավստրալիայում։", "22 декабря: ось смотрит в ту же сторону, но теперь к Солнцу обращено Южное полушарие. Зима на севере, лето в Австралии."),
  ],
  draw: (i, p, lang) => {
    const k = ease(Math.min(1, p * 1.6));
    const th = rad(lerp(i === 0 ? STATIONS[0] + 90 : STATIONS[i - 1], STATIONS[i], k));
    const at = (a: number) => [92 + 70 * Math.cos(a), 104 + 70 * 0.55 * Math.sin(a)];
    const [x, y] = at(th);
    const c = Math.cos(th), s = Math.sin(th), up = Math.cos(TILT), side = Math.sin(TILT);
    const label = [
      T(lang, "21 March · equinox", "Մարտի 21 · գիշերահավասար", "21 марта · равноденствие"),
      T(lang, "22 June · summer solstice", "Հունիսի 22 · ամառային արևադարձ", "22 июня · летнее солнцестояние"),
      T(lang, "23 September · equinox", "Սեպտեմբերի 23 · գիշերահավասար", "23 сентября · равноденствие"),
      T(lang, "22 December · winter solstice", "Դեկտեմբերի 22 · ձմեռային արևադարձ", "22 декабря · зимнее солнцестояние"),
    ][i];
    const earth = <Globe x={x} y={y} r={13 + 2 * s} n={[-side, up * Math.cos(LOOK), up * Math.sin(LOOK)]} sun={[-c, s * Math.sin(LOOK), -s * Math.cos(LOOK)]} spin={p * TAU} />;
    return (
      <g>
        <rect width="320" height="220" fill="#0b1222" />
        {scatter(50, 0, 0, 320, 220, 7).map((q, j) => <circle key={j} cx={q.x} cy={q.y} r={0.4 + (j % 3) * 0.35} fill="#e2e8f0" opacity="0.6" />)}
        <ellipse cx="92" cy="104" rx="70" ry="38.5" fill="none" stroke="#64748b" strokeDasharray="4 4" />
        {STATIONS.map((q, j) => (j === i ? null : <circle key={j} cx={at(rad(q))[0]} cy={at(rad(q))[1]} r="3" fill="#64748b" />))}
        {s < 0 ? earth : null}
        <Glow x={92} y={104} r={40} /><Ball x={92} y={104} r={16} color="#fbbf24" />
        {s < 0 ? null : earth}
        {/* the same Earth close up, seen from the side with the Sun on the left */}
        <rect x="186" y="26" width="128" height="156" rx="10" fill="#141d33" stroke="#334155" />
        {[56, 80, 104, 128, 152].map((v, j) => { const u = 190 + ((p * 24 + j * 5) % 6); return <path key={v} d={`M${u},${v} h11 m-4,-3 l4,3 l-4,3`} fill="none" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" />; })}
        <Globe x={258} y={104} r={46} n={[-side * c, up, side * s]} sun={[-1, 0, 0]} spin={p * TAU} lines />
        <Tag x={160} y={208} color="#fde68a" plain>{label}</Tag>
      </g>
    );
  },
  dark: true,
};

/* ---------------- shared scenery ---------------- */

/** A heap of cloud; dark 0 = white, 1 = rain cloud. */
function Cloud({ x, y, s = 1, dark = 0, o }: { x: number; y: number; s?: number; dark?: number; o?: number }) {
  const v = Math.round(lerp(252, 150, dark));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cy="9" rx="38" ry="9" fill={`rgb(${v - 22},${v - 14},${v - 4})`} />
      {[[-22, 3, 12], [22, 2, 13], [-8, -6, 15], [10, -8, 16], [0, 4, 13]].map(([a, b, r], j) => <g key={j}><circle cx={a} cy={b} r={r} fill={`rgb(${v - 4},${v},${v + 3})`} /><circle cx={a} cy={b} r={r} fill="url(#lit-ball)" opacity="0.28" /></g>)}
    </g>
  );
}

/** Rain falling straight at a steady speed, a little slanted by the wind. */
const Rain = ({ x, y, w, h, p, n = 16, snow = 0 }: { x: number; y: number; w: number; h: (x: number) => number; p: number; n?: number; snow?: number }) => (
  <g>{scatter(n, x, 0, w, 1, 3).map((q, j) => {
    const d = h(q.x) - y, s = (p * 4 + j / n + q.y) % 1, v = y + d * s, u = q.x - 0.14 * d * s;
    return q.x > snow && snow ? <circle key={j} cx={q.x + 3 * Math.sin(s * 9 + j)} cy={v} r="1.7" fill="#fff" stroke="#b6cde0" strokeWidth="0.5" /> : <path key={j} d={`M${u},${v} l-1.2,8`} stroke="#2f7fd1" strokeWidth="1.7" strokeLinecap="round" />;
  })}</g>
);

const Tree = ({ x, y, s = 1, c = "#3f8f3a" }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x="-1.5" y="-7" width="3" height="8" fill="#6b4423" /><Ball x={0} y={-13} r={8} color={c} /></g>
);

/* ---------------- water cycle ---------------- */

const RIDGE = [[132, 172], [150, 162], [172, 150], [190, 128], [206, 104], [218, 84], [230, 64], [240, 52], [250, 60], [262, 56], [274, 80], [290, 106], [306, 124], [320, 134]];
const groundAt = (x: number) => { const j = Math.max(1, RIDGE.findIndex((q) => q[0] >= x)); const [a, b] = [RIDGE[j - 1], RIDGE[j]]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); };
const RIVER = curve([[244, 72], [236, 92], [240, 108], [222, 124], [218, 138], [192, 150], [178, 160], [150, 168], [126, 174]]);
const UNDER = curve([[284, 134], [264, 158], [226, 180], [180, 192], [118, 194]]);

const watercycle: Mech = {
  title: t("The water cycle", "Ջրի շրջապտույտը", "Круговорот воды"),
  caps: [
    t("Evaporation: the Sun heats the ocean and water turns into invisible vapour that rises with warm air. The salt stays behind.", "Գոլորշիացում․ Արեգակը տաքացնում է օվկիանոսը, և ջուրը վերածվում է անտեսանելի գոլորշու, որը բարձրանում է տաք օդի հետ։ Աղը մնում է։", "Испарение: Солнце нагревает океан, и вода превращается в невидимый пар, который поднимается с тёплым воздухом. Соль остаётся."),
    t("Condensation: higher up the air is colder, so the vapour turns into tiny droplets. Billions of them make a cloud.", "Խտացում․ վերևում օդն ավելի ցուրտ է, և գոլորշին վերածվում է մանր կաթիլների։ Դրանց միլիարդները կազմում են ամպ։", "Конденсация: выше воздух холоднее, и пар превращается в крошечные капли. Миллиарды капель образуют облако."),
    t("Precipitation: the wind carries the cloud over land. Pushed up the mountain it cools further, the drops grow heavy and fall as rain or snow.", "Տեղումներ․ քամին ամպը տանում է ցամաքի վրա։ Լեռն ի վեր բարձրանալով՝ այն ավելի է սառչում, կաթիլները ծանրանում են և թափվում որպես անձրև կամ ձյուն։", "Осадки: ветер несёт облако над сушей. Поднимаясь по склону, оно ещё сильнее остывает, капли тяжелеют и выпадают дождём или снегом."),
    t("Runoff: water flows back to the ocean in rivers and underground. The same water has gone round this cycle for billions of years.", "Հոսք․ ջուրը գետերով և ստորգետնյա ճանապարհով վերադառնում է օվկիանոս։ Նույն ջուրը միլիարդավոր տարիներ պտտվում է այս շրջապտույտով։", "Сток: вода возвращается в океан по рекам и под землёй. Одна и та же вода ходит по этому кругу миллиарды лет."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const sail = i === 2 ? seg(p, 0, 0.45) : i > 2 ? 1 : 0;
    const wave = (y: number, f: number) => dOf(curve(Array.from({ length: 11 }, (_, j) => [j * 15 - 4, y + 1.7 * Math.sin(j * 1.4 + f * p * TAU)]), 3));
    const wet = i === 3 ? 1 : 0;
    return (
      <g>
        <rect width="320" height="220" fill="url(#mat-sky)" />
        <Glow x={34} y={30} r={44} /><Ball x={34} y={30} r={15} color="#fbbf24" />
        <path d="M168,150 L196,104 L214,118 L236,86 L320,120 V170 H168 Z" fill="#a9bfd0" opacity="0.8" />
        <path d={`${dOf(RIDGE)} L320,220 L110,220 Z`} fill="#84a866" /><path d={`${dOf(RIDGE)} L320,220 L110,220 Z`} fill="url(#lit-face)" />
        <path d="M206,104 L218,84 L230,64 L240,52 L250,60 L262,56 L274,80 L290,106 L276,100 L264,112 L250,98 L236,112 L222,100 Z" fill="#8d8a86" /><path d="M240,52 L250,60 L262,56 L274,80 L290,106 L276,100 L264,112 L256,84 Z" fill="#6d6a68" />
        <path d="M222,78 L230,64 L240,52 L250,60 L262,56 L270,72 L262,80 L254,72 L246,82 L238,72 L230,82 Z" fill="#fff" />
        {/* the ground cut open: soil over rock, with water between the grains */}
        <path d="M130,220 C150,204 180,190 230,186 C270,180 300,166 320,150 V220 Z" fill="#8a6844" /><path d="M128,220 C160,206 200,200 250,196 C280,192 304,182 320,172 V190 C290,204 250,210 200,212 L150,220 Z" fill="#5a8fb5" opacity="0.75" />
        <path d={dOf(RIVER)} fill="none" stroke="#5b8d4b" strokeWidth="6" strokeLinecap="round" /><path d={dOf(RIVER)} fill="none" stroke="#4a9fd8" strokeWidth={lerp(2.6, 4.6, wet)} strokeLinecap="round" />
        {wet ? <g fill="none" strokeLinecap="round"><path d={dOf(RIVER)} stroke="#e3f5ff" strokeWidth="1.6" strokeDasharray="7 9" strokeDashoffset={-64 * p} /><path d={dOf(UNDER)} stroke="#e3f5ff" strokeWidth="1.8" strokeDasharray="4 8" strokeDashoffset={-24 * p} /></g> : null}
        {[[176, 152], [186, 146], [302, 128], [312, 134], [204, 146], [292, 122]].map(([x, y], j) => <path key={j} d={`M${x},${y - 17} l6,12 h-3 l4,7 h-14 l4,-7 h-3 Z`} fill={j % 2 ? "#2f7040" : "#3a814b"} />)}
        <path d="M110,220 L122,180 L146,164 L160,168 L150,190 Z" fill="#e8d6a3" />
        <path d={`${wave(170, 1)} L146,170 C140,186 128,204 116,220 L0,220 Z`} fill="#3a9bdc" /><path d={`${wave(170, 1)} L146,170 C140,186 128,204 116,220 L0,220 Z`} fill="url(#mat-water)" opacity="0.65" />
        {[178, 188, 200].map((y, j) => <path key={y} d={wave(y, j % 2 ? -1 : 1)} fill="none" stroke="#fff" strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray={`${14 + j * 6} 20`} />)}
        {/* warm moist air going up */}
        {i < 2 ? Array.from({ length: 9 }, (_, j) => {
          const s = (p + j / 9) % 1, x = 18 + ((j * 41) % 108), y = 164 - s * (i ? 92 : 104);
          return <path key={j} d={`M${lerp(x, lerp(x, 84, 0.45), s)},${y} q${4 * Math.sin(s * 9 + j)},-7 0,-13 t0,-13`} fill="none" stroke={s > 0.6 ? "#fff" : "#fb923c"} strokeWidth="2.4" strokeLinecap="round" opacity={0.75 * Math.sin(s * Math.PI)} />;
        }) : null}
        {i ? <Cloud x={lerp(84, 236, sail)} y={lerp(50, 32, sail)} s={i === 1 ? lerp(0.35, 1.05, k) : 1.05 + 0.15 * sail} dark={i === 2 ? seg(p, 0.15, 0.5) : i > 2 ? 0.35 * (1 - k) + 0.1 : 0} o={i === 1 ? seg(k, 0, 0.7) : 1} /> : null}
        {i === 2 && p > 0.42 ? <g opacity={seg(p, 0.42, 0.55)}><Rain x={196} y={44} w={86} h={groundAt} p={p} n={20} snow={234} /></g> : null}
        {i === 2 ? <g opacity={1 - seg(p, 0.45, 0.55)}><Arrow x1={118} y1={22} x2={164} y2={22} color="#64748b" width={2.5} /></g> : null}
        <Tag x={160} y={214}>{[
          T(lang, "Evaporation", "Գոլորշիացում", "Испарение"),
          T(lang, "Condensation: a cloud forms", "Խտացում․ առաջանում է ամպ", "Конденсация: образуется облако"),
          T(lang, "Precipitation", "Տեղումներ", "Осадки"),
          T(lang, "Rivers and groundwater flow back", "Գետերն ու ստորերկրյա ջրերը հետ են հոսում", "Реки и подземные воды стекают обратно"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- continental drift ---------------- */

/** South America turns away from Africa by 57° about a point in the North Atlantic (44° N, 30.6° W). */
const FIT = 57;
const POLE = [Math.cos(rad(44)) * Math.cos(rad(-30.6)), Math.cos(rad(44)) * Math.sin(rad(-30.6)), Math.sin(rad(44))];
const turned = (deg: number) => ([lon, lat]: V) => {
  const v = [Math.cos(rad(lat)) * Math.cos(rad(lon)), Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat))];
  const c = Math.cos(rad(deg)), s = Math.sin(rad(deg)), w = cross(POLE, v), d = dot(POLE, v) * (1 - c);
  const [x, y, z] = v.map((q, j) => q * c + w[j] * s + POLE[j] * d);
  return [(Math.atan2(y, x) * 180) / Math.PI, (Math.asin(z) * 180) / Math.PI];
};
const smooth = (pts: V[]) => curve([...pts, pts[0]], 3);
const AFR = smooth(AFRICA), SAM = smooth(S_AMERICA);
/** The Atlantic coast of South America: the edge that once touched Africa. */
const COAST = curve(S_AMERICA.slice(3, 16), 3);
const BONES = [[[-51, -26]], [[20, -26]]];

const plates: Mech = {
  title: t("Continental drift: Africa and South America", "Մայրցամաքների դրեյֆը․ Աֆրիկա և Հարավային Ամերիկա", "Дрейф материков: Африка и Южная Америка"),
  caps: [
    t("About 250 million years ago the continents were joined in Pangaea. Fossils of the small reptile Mesosaurus lived across what is now both continents.", "Մոտ 250 միլիոն տարի առաջ մայրցամաքները միացած էին Պանգեայում։ Փոքրիկ սողուն մեզոզավրը ապրում էր այժմյան երկու մայրցամաքների տարածքում։", "Около 250 млн лет назад материки были соединены в Пангею. Маленький ящер мезозавр жил там, где теперь оба материка."),
    t("Hot mantle rock rose under the supercontinent and split it. A rift opened, and the sea flowed into it.", "Տաք թիկնոցային ապարը բարձրացավ գերմայրցամաքի տակ և ճեղքեց այն։ Բացվեց ռիֆտ, և ծովը լցվեց նրա մեջ։", "Горячее вещество мантии поднялось под суперматериком и раскололо его. Открылся рифт, и в него хлынуло море."),
    t("Lava keeps filling the crack along the Mid-Atlantic Ridge, so the Atlantic widens by a few centimetres a year, about as fast as fingernails grow.", "Լավան շարունակում է լցնել ճեղքը Միջինատլանտյան լեռնաշղթայի երկայնքով, ուստի Ատլանտյան օվկիանոսը տարեկան լայնանում է մի քանի սանտիմետրով՝ մոտավորապես եղունգների աճի արագությամբ։", "Лава продолжает заполнять трещину вдоль Срединно-Атлантического хребта, и Атлантика расширяется на несколько сантиметров в год — примерно как растут ногти."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const open = i === 0 ? 0 : i === 1 ? 14 * k : lerp(14, FIT, k);
    const turn = turned(FIT - open);
    const mid = lerp(2, -16, open / FIT), R = 98;
    const see = toView([0, Math.cos(rad(8)), -Math.sin(rad(8))], rad(-mid));
    const flat = (q: V) => { const [x, y] = see(q); return [160 + x * R, 104 - y * R]; };
    const land = (pts: V[]) => shore(pts.map(see), R);
    const south = COAST.map(turn).map(flat), north = COAST.map(turned(FIT)).map(flat), ridge = COAST.map(turned(FIT - open / 2)).map(flat);
    const bone = (q: V, j: number, a: number) => { const [x, y] = flat(q); return (
      <g key={j} transform={`translate(${x},${y}) rotate(${a})`} fill="none" stroke="#5b2413" strokeLinecap="round"><path d="M-9,0 q4,-3 9,0 t9,-1" strokeWidth="1.8" /><path d="M-3,-1 l-2,-4 M-3,0 l-2,4 M3,0 l2,-4 M3,1 l2,4" strokeWidth="1.1" /><path d="M-9,0 l-5,-1" strokeWidth="2.6" /></g>
    ); };
    const [sa, af] = [flat(turn([-58, -8])), flat([20, 6])];
    return (
      <g>
        <rect width="320" height="220" fill="#eef4fb" />
        <circle cx="160" cy="104" r={R + 3} fill="#bcdcf5" /><circle cx="160" cy="104" r={R} fill="#2b78bd" />
        {open > 0.5 ? (
          <g strokeLinejoin="round">
            <path d={`${dOf([...south, ...[...north].reverse()])}Z`} fill="#56b0e4" />
            {[0.25, 0.75].map((f) => <path key={f} d={dOf(COAST.map(turned(FIT - open * f)).map(flat))} fill="none" stroke="#9bd4f2" strokeWidth="1" strokeDasharray="4 3" />)}
            <path d={dOf(ridge)} fill="none" stroke="#7c2d12" strokeWidth="5" /><path d={dOf(ridge)} fill="none" stroke="#fb7a28" strokeWidth="2.8" /><path d={dOf(ridge)} fill="none" stroke="#fde68a" strokeWidth="1.2" strokeDasharray="5 7" strokeDashoffset={24 * p} />
          </g>
        ) : null}
        <g transform="translate(160,104)">
          <path d={land(AFR)} fill="#d8b25a" stroke="#8a6420" strokeWidth="1.2" /><path d={land(AFR)} fill="url(#lit-face)" />
          <path d={land(SAM.map(turn))} fill="#7fb350" stroke="#3f6b22" strokeWidth="1.2" /><path d={land(SAM.map(turn))} fill="url(#lit-face)" />
        </g>
        {BONES[0].map((q, j) => bone(turn(q), j, 40 - open))}{BONES[1].map((q, j) => bone(q, j + 2, -10))}
        {i ? [[sa, [-24, -7]], [af, [24, 0]]].map(([[x, y], [dx, dy]], j) => <Arrow key={j} x1={x + (j ? 6 : -2)} y1={y} x2={x + dx + (j ? 6 : -2)} y2={y + dy} color="#1e1b4b" width={2.6} />) : null}
        <circle cx="160" cy="104" r={R} fill="url(#lit-ball)" opacity="0.3" />
        <Tag x={6} y={18} anchor="start">{T(lang, "South America", "Հվ. Ամերիկա", "Юж. Америка")}</Tag><Tag x={314} y={18} anchor="end">{T(lang, "Africa", "Աֆրիկա", "Африка")}</Tag>
        <path d={`M40,24 L${sa[0] - 6},${sa[1] - 10} M296,24 L${af[0] + 22},${af[1] - 12}`} stroke="#1e1b4b" strokeWidth="0.9" />
        <Tag x={160} y={214}>{[
          T(lang, "250 million years ago: Pangaea", "250 միլիոն տարի առաջ․ Պանգեա", "250 млн лет назад: Пангея"),
          T(lang, "A rift splits the continent", "Ռիֆտը ճեղքում է մայրցամաքը", "Рифт раскалывает материк"),
          T(lang, "Today: the Atlantic keeps widening", "Այսօր․ Ատլանտյանը շարունակում է լայնանալ", "Сегодня: Атлантика продолжает расширяться"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- plate collision (Armenia) ---------------- */

const collision: Mech = {
  title: t("How the Armenian Highlands rose", "Ինչպես բարձրացավ Հայկական լեռնաշխարհը", "Как поднялось Армянское нагорье"),
  caps: [
    t("Tens of millions of years ago the Tethys Ocean lay between the Arabian and Eurasian plates. Marine limestones and shell fossils in Armenia come from it.", "Տասնյակ միլիոնավոր տարիներ առաջ Արաբական և Եվրասիական սալերի միջև Թետիս օվկիանոսն էր։ Հայաստանի ծովային կրաքարերն ու խեցիների բրածոները նրանից են։", "Десятки миллионов лет назад между Аравийской и Евразийской плитами лежал океан Тетис. Морские известняки и окаменелые раковины Армении — от него."),
    t("The Arabian plate moved north. The heavy ocean floor sank under Eurasia, and the ocean narrowed.", "Արաբական սալը շարժվեց դեպի հյուսիս։ Օվկիանոսի ծանր հատակը խորասուզվեց Եվրասիայի տակ, և օվկիանոսը նեղացավ։", "Аравийская плита двинулась на север. Тяжёлое океанское дно погружалось под Евразию, и океан сужался."),
    t("When the continents met, the crust between them crumpled and rose: the ranges of the Lesser Caucasus and the Highlands.", "Երբ մայրցամաքները հանդիպեցին, նրանց միջև ընկած կեղևը ճմռթվեց և բարձրացավ․ Փոքր Կովկասի լեռնաշղթաները և լեռնաշխարհը։", "Когда материки встретились, кора между ними смялась и поднялась: хребты Малого Кавказа и нагорье."),
    t("Magma rose through the cracks and built volcanoes such as Aragats and Ararat. The plates still push, which is why Armenia has earthquakes.", "Մագման բարձրացավ ճեղքերով և կառուցեց Արագածի և Արարատի նման հրաբուխներ։ Սալերը դեռ սեղմում են իրար, ահա թե ինչու Հայաստանում երկրաշարժեր են լինում։", "Магма поднялась по трещинам и построила вулканы — Арагац и Арарат. Плиты давят до сих пор, поэтому в Армении бывают землетрясения."),
  ],
  draw: (i, p, lang) => {
    const shut = i === 1 ? ease(p) : i > 1 ? 1 : 0;
    const arab = i < 2 ? lerp(236, 176, shut) : lerp(176, 142, i === 2 ? seg(p, 0, 0.3) : 1);
    const up = i === 2 ? seg(p, 0.2, 0.8) : i === 3 ? 1 : 0, vol = i === 3 ? seg(p, 0, 0.35) : 0;
    const quake = i === 3 && p > 0.6 && p < 0.85 ? Math.sin(p * 230) * 2 * Math.sin(((p - 0.6) / 0.25) * Math.PI) : 0;
    const hump = (x: number) => Math.exp(-(((x - 142) / 44) ** 2));
    const top = (x: number) => 90 - up * hump(x) * (40 + 9 * Math.sin(x * 0.33) + 4 * Math.sin(x * 0.9));
    const fold = (x: number, d: number) => 90 + d - up * hump(x) * (40 - d * 0.55) + up * hump(x) * 5 * Math.sin(x * 0.3 + d * 0.05);
    const root = (x: number) => 140 + up * hump(x) * 20;
    const range = (a: number, b: number) => Array.from({ length: 34 }, (_, j) => lerp(a, b, j / 33));
    const line = (a: number, b: number, f: (x: number) => number) => range(a, b).map((x) => [x, f(x)]);
    // open sea on either side of it; once shut, both plates share one edge
    const west = 134 + 8 * (i > 1 ? 1 : 0) * (i === 2 ? seg(p, 0, 0.3) : 1);
    const plate = (a: number, b: number, c: string, slope: number) => {
      const d = `${dOf([...line(a, b, top), ...(slope > 0 ? [[b + slope, 116]] : []), ...line(a, b, root).reverse(), ...(slope < 0 ? [[a + slope, 116]] : [])])}Z`;
      return <g><Lit d={d} c={c} stroke="#5b3a1c" /></g>;
    };
    const gap = Math.max(0, arab - west), slope = Math.min(14, gap / 2);
    const slab = curve([[arab + 14, 121], [Math.max(west + 6, 138), 121], [116, 134], [92, 160], [74, 196], [66, 224]], 8);
    const cones = [[122, 30, 17], [166, 26, 14], [182, 18, 9]];
    return (
      <g transform={`translate(${quake.toFixed(2)},0)`}>
        <rect x="-4" width="328" height="220" fill="url(#mat-sky)" />
        <rect x="-4" y="112" width="328" height="108" fill="#e8743b" /><rect x="-4" y="112" width="328" height="108" fill="url(#lit-face)" />
        {[0, 1, 2, 3].map((j) => <path key={j} d={`M${310 - j * 46},196 q-20,-9 -40,0`} fill="none" stroke="#fdba74" strokeWidth="2.4" strokeDasharray="6 6" strokeDashoffset={12 * p} opacity="0.7" />)}
        {/* the ocean floor bends down under Eurasia and slides into the mantle */}
        <g fill="none" opacity={1 - 0.55 * up} transform={`translate(${-14 * up},${26 * up})`}><path d={dOf(slab)} stroke="#33414f" strokeWidth="17" /><path d={dOf(slab)} stroke="#5e7284" strokeWidth="13.6" /><path d={dOf(slab)} stroke="#8fa3b5" strokeWidth="13.6" strokeDasharray="1.6 14" strokeDashoffset={i === 1 ? -62.4 * shut : 0} /></g>
        {gap > 1 ? <path d={`M${west - 4},95 H${arab + 4} V114 H${west - 4} Z`} fill="#2f8fd3" /> : null}
        {gap > 1 ? <path d={`M${west},95 q${gap / 8},-2.4 ${gap / 4},0 t${gap / 4},0 t${gap / 4},0 t${gap / 4},0`} fill="none" stroke="#d9f1fd" strokeWidth="1.6" /> : null}
        {gap > 30 ? [0.35, 0.6].map((s, j) => <g key={j} transform={`translate(${lerp(west, arab, s)},108)`}><path d="M0,3 L-5,-2 Q0,-7 5,-2 Z M0,3 V-5 M0,3 L-3,-4 M0,3 L3,-4" fill="#fde7c7" stroke="#a16207" strokeWidth="0.8" /></g>) : null}
        {plate(-4, west, "#a9835a", slope)}{plate(arab, 324, "#cf9d58", -slope)}
        <g fill="none" strokeWidth="1.8" opacity="0.65">
          {[12, 24, 36].map((d) => <g key={d}><path d={dOf(line(-4, west - 1, (x) => fold(x, d)))} stroke={d === 24 ? "#e8d6b0" : "#7c5a34"} strokeWidth={d === 24 ? 3.4 : 1.8} /><path d={dOf(line(arab + 1, 324, (x) => fold(x, d)))} stroke={d === 24 ? "#f3dfb4" : "#96672a"} strokeWidth={d === 24 ? 3.4 : 1.8} /></g>)}
        </g>
        <path d={dOf(line(-4, west, top))} fill="none" stroke="#6b9e45" strokeWidth="3" /><path d={dOf(line(arab, 324, top))} fill="none" stroke="#a9ad55" strokeWidth="3" />
        {up > 0.6 ? <path d={range(104, 184).filter((x) => top(x) < 52).map((x) => `M${x - 2.6},${top(x) + 3} L${x},${top(x) - 1.5} L${x + 2.6},${top(x) + 3} Z`).join("")} fill="#fff" opacity={seg(up, 0.6, 1)} /> : null}
        {/* magma chambers, vents and the cones they build */}
        {i === 3 ? (
          <g>
            {cones.slice(0, 2).map(([x], j) => <g key={j} opacity={seg(vol, 0, 0.4)}><path d={`M${x},134 V${lerp(134, top(x) - cones[j][1], vol)}`} stroke="#c2410c" strokeWidth="5" /><path d={`M${x},134 V${lerp(134, top(x) - cones[j][1], vol)}`} stroke="#fde047" strokeWidth="2" strokeDasharray="6 6" strokeDashoffset={-48 * p} /><ellipse cx={x} cy="138" rx="17" ry="8" fill="#ea580c" /><ellipse cx={x} cy="137" rx="11" ry="4.5" fill="#fcd34d" /></g>)}
            {cones.map(([x, h, w], j) => { const y = top(x) + 5, a = y - (h + 5) * vol; return <g key={j}><Lit d={`M${x - w * 1.5},${y + 6} C${x - w * 0.6},${y - 2} ${x - w * 0.4},${lerp(y, a, 0.6)} ${x - 3},${a} H${x + 3} C${x + w * 0.4},${lerp(y, a, 0.6)} ${x + w * 0.6},${y - 2} ${x + w * 1.5},${y + 6} Z`} c="#75655c" stroke="#453a34" /><path d={`M${x - 3},${a} H${x + 3} L${x + 7},${a + 9 * vol} l-4,-2 l-3,3 l-3,-3 l-4,2 Z`} fill="#fff" /></g>; })}
            {vol > 0.95 ? [0, 1, 2, 3].map((j) => { const s = (p * 3 + j / 4) % 1; return <circle key={j} cx={122 + s * 16} cy={top(122) - 32 - s * 26} r={3 + 8 * s} fill="#8d8f96" opacity={0.75 * (1 - s) * seg(p, 0.35, 0.5)} />; }) : null}
            {p > 0.58 && p < 0.92 ? [0, 1, 2].map((j) => { const s = (p - 0.58) * 3 - j * 0.16; return s > 0 && s < 1 ? <circle key={j} cx="146" cy="122" r={4 + 46 * s} fill="none" stroke="#fff" strokeWidth="2" opacity={1 - s} /> : null; }) : null}
          </g>
        ) : null}
        {i > 0 ? <Arrow x1={Math.min(300, arab + 104)} y1={164} x2={Math.min(300, arab + 104) - 46} y2={164} color="#1e1b4b" width={3} /> : null}
        <Tag x={6} y={i > 2 ? 160 : 82} anchor="start">{T(lang, "Eurasian plate", "Եվրասիական սալ", "Евразийская плита")}</Tag>
        <Tag x={314} y={i > 2 ? 150 : 82} anchor="end">{T(lang, "Arabian", "Արաբական", "Аравийская")}</Tag>
        {gap > 24 ? <Tag x={(west + arab) / 2} y={66}>{T(lang, "Tethys", "Թետիս", "Тетис")}</Tag> : null}
        <Tag x={160} y={213}>{[
          T(lang, "The Tethys Ocean", "Թետիս օվկիանոսը", "Океан Тетис"),
          T(lang, "The ocean floor sinks", "Օվկիանոսի հատակը խորասուզվում է", "Океанское дно погружается"),
          T(lang, "Collision: mountains rise", "Բախում․ լեռներ են բարձրանում", "Столкновение: поднимаются горы"),
          T(lang, "Volcanoes and earthquakes", "Հրաբուխներ և երկրաշարժեր", "Вулканы и землетрясения"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- breezes and monsoons ---------------- */

/** The loop of air over the coast, clockwise: up over the sea, along the top, down over the land, back along the ground. */
const LOOP = curve([[86, 142], [68, 124], [64, 90], [76, 64], [110, 56], [160, 54], [212, 56], [246, 64], [258, 90], [254, 124], [234, 142], [160, 146], [86, 142]], 6);

const breeze: Mech = {
  title: t("Breezes and monsoons: wind from high to low pressure", "Բրիզներ և մուսսոններ․ քամին բարձր ճնշումից դեպի ցածր", "Бризы и муссоны: ветер из высокого давления в низкое"),
  caps: [
    t("Day: land warms faster than water. Warm air rises over the land and pressure there falls, so a cool breeze blows from the sea.", "Ցերեկ․ ցամաքն ավելի արագ է տաքանում, քան ջուրը։ Տաք օդը բարձրանում է ցամաքի վրա, ճնշումն այնտեղ ընկնում է, և ծովից զով բրիզ է փչում։", "День: суша нагревается быстрее воды. Тёплый воздух поднимается над сушей, давление падает, и с моря дует прохладный бриз."),
    t("Night: land cools faster. Now the sea is warmer, air rises over it, and the breeze blows from the land to the sea.", "Գիշեր․ ցամաքն ավելի արագ է սառչում։ Այժմ ծովն է ավելի տաք, օդը բարձրանում է նրա վրա, և բրիզը փչում է ցամաքից դեպի ծով։", "Ночь: суша остывает быстрее. Теперь море теплее, воздух поднимается над ним, и бриз дует с суши на море."),
    t("A monsoon is the same idea over a whole season. In summer the hot continent draws in moist ocean air, bringing heavy rain (India).", "Մուսսոնը նույն գաղափարն է ամբողջ եղանակի ընթացքում։ Ամռանը տաք մայրցամաքը ներքաշում է օվկիանոսի խոնավ օդը՝ բերելով առատ անձրևներ (Հնդկաստան)։", "Муссон — то же самое, но на целый сезон. Летом горячий материк втягивает влажный океанский воздух и приносит ливни (Индия)."),
    t("In winter the continent is cold and pressure over it is high, so dry air flows out towards the ocean. The winter monsoon is the dry season.", "Ձմռանը մայրցամաքը ցուրտ է, ճնշումը նրա վրա բարձր է, և չոր օդը հոսում է դեպի օվկիանոս։ Ձմեռային մուսսոնը չոր եղանակն է։", "Зимой материк холодный, давление над ним высокое, и сухой воздух течёт к океану. Зимний муссон — сухой сезон."),
  ],
  draw: (i, p, lang) => {
    const night = i === 1, toLand = i % 2 === 0;
    const ink = night ? "#e2e8f0" : "#1e1b4b";
    const grass = ["#7dbb55", "#2f5a3c", "#5fae45", "#c9b06c"][i];
    const wave = (y: number, f: number) => dOf(curve(Array.from({ length: 12 }, (_, j) => [j * 15 - 4, y + 1.6 * Math.sin(j * 1.3 + f * p * TAU)]), 3));
    return (
      <g>
        <rect width="320" height="220" fill={night ? "#16213d" : "url(#mat-sky)"} />
        {night ? <g>{scatter(26, 0, 0, 320, 110, 4).map((q, j) => <circle key={j} cx={q.x} cy={q.y} r="0.8" fill="#e2e8f0" />)}<Ball x={26} y={30} r={11} color="#f3efd9" /></g> : <g><Glow x={26} y={30} r={i === 3 ? 26 : 42} /><Ball x={26} y={30} r={i === 3 ? 10 : 14} color="#fbbf24" /></g>}
        {i > 1 ? <path d="M206,154 L236,112 L250,124 L274,92 L292,116 L304,104 L320,122 V160 H206 Z" fill={i === 2 ? "#8fa9a0" : "#b9b3a4"} /> : null}
        {i > 1 ? <path d="M263,107 L274,92 L285,107 L278,104 L273,110 L269,104 Z" fill="#fff" /> : null}
        <path d="M132,220 L150,166 C176,152 204,158 236,150 C268,144 296,150 320,146 V220 Z" fill={grass} /><path d="M132,220 L150,166 C176,152 204,158 236,150 C268,144 296,150 320,146 V220 Z" fill="url(#lit-face)" />
        <path d="M124,220 L144,170 L170,158 L176,166 L158,190 L150,220 Z" fill={night ? "#7a6f58" : "#ecd9a4"} />
        <path d={`${wave(166, 1)} L152,167 C148,188 142,204 136,220 L0,220 Z`} fill={night ? "#1d4c7c" : "#3a9bdc"} /><path d={`${wave(166, 1)} L152,167 C148,188 142,204 136,220 L0,220 Z`} fill="url(#mat-water)" opacity="0.5" />
        {[174, 200].map((y, j) => <path key={y} d={wave(y, j ? -1 : 1)} fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="16 20" />)}
        {i < 2 ? (
          <g>
            <rect x="282" y="132" width="26" height="20" fill={night ? "#6b7280" : "#f3e3c8"} /><path d="M278,133 L295,119 L312,133 Z" fill={night ? "#5b2b26" : "#c2513f"} /><rect x="288" y="138" width="7" height="7" fill={night ? "#fde047" : "#7fb8e0"} /><rect x="299" y="140" width="6" height="12" fill="#7a4a24" />
            {night ? <Glow x={292} y={142} r={15} opacity={0.6} /> : null}
          </g>
        ) : null}
        {(i < 2 ? [200, 216] : [196, 214, 300]).map((x, j) => i === 3 ? <path key={x} d={`M${x},156 V142 M${x},149 l-5,-6 M${x},146 l5,-6 M${x},151 l5,-5`} stroke="#6b4423" strokeWidth="1.8" fill="none" /> : <Tree key={x} x={x} y={157 - j * 2} s={0.8 + j * 0.12} c={night ? "#1f4a30" : "#3f8f3a"} />)}
        {i === 2 ? <g><Cloud x={222} y={76} s={0.95} dark={0.9} /><Cloud x={274} y={72} s={1.05} dark={1} /><Rain x={200} y={84} w={104} h={() => 152} p={p} n={22} /></g> : null}
        <path d={dOf(LOOP)} fill="none" stroke={night ? "#64748b" : "#8aa0b8"} strokeWidth="1.4" strokeDasharray="4 4" />
        {Array.from({ length: 11 }, (_, j) => {
          const s = (toLand ? 1 - ((p + j / 11) % 1) : (p + j / 11) % 1), q = along(LOOP, s);
          // warm where it rises, cool where it sinks
          const warm = toLand ? seg(q.x, 120, 230) : 1 - seg(q.x, 90, 200), low = q.y > 118;
          const c = `rgb(${Math.round(lerp(37, 230, warm))},${Math.round(lerp(120, 74, warm))},${Math.round(lerp(225, 50, warm))})`;
          return <path key={j} transform={`translate(${q.x},${q.y}) rotate(${q.a + (toLand ? 180 : 0)}) scale(${low ? 1.15 : 0.9})`} d="M-9,-2.2 H1 V-6 L10,0 L1,6 V2.2 H-9 Z" fill={c} stroke="#fff" strokeWidth="0.9" strokeLinejoin="round" />;
        })}
        <Tag x={6} y={187} anchor="start" color="#fff" plain>{toLand ? T(lang, "H: cooler, high pressure", "Բ․ զով, բարձր ճնշում", "В: прохладно, высокое давление") : T(lang, "L: warmer, low pressure", "Ց․ տաք, ցածր ճնշում", "Н: теплее, низкое давление")}</Tag>
        <Tag x={314} y={207} anchor="end" color={night ? "#fff" : "#1e1b4b"} plain>{toLand ? T(lang, "L: warmer, low pressure", "Ց․ տաք, ցածր ճնշում", "Н: теплее, низкое давление") : T(lang, "H: cooler, high pressure", "Բ․ զով, բարձր ճնշում", "В: прохладно, высокое давление")}</Tag>
        <Tag x={176} y={22} color={ink} plain>{[
          T(lang, "Day breeze: from sea to land", "Ցերեկային բրիզ․ ծովից ցամաք", "Дневной бриз: с моря на сушу"),
          T(lang, "Night breeze: from land to sea", "Գիշերային բրիզ․ ցամաքից ծով", "Ночной бриз: с суши на море"),
          T(lang, "Summer monsoon: rain", "Ամառային մուսսոն․ անձրև", "Летний муссон: дожди"),
          T(lang, "Winter monsoon: dry", "Ձմեռային մուսսոն․ չոր", "Зимний муссон: сухо"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- demographic transition ---------------- */

/** Birth and death rates (‰) at the start and end of each stage. */
const BIRTH = [38, 38, 36, 18, 11];
const DEATH = [35, 33, 14, 10, 11];
/** Share of each age band (young → old) for the stage's population pyramid. */
const PYR = [
  [1, 0.66, 0.44, 0.29, 0.18, 0.09, 0.03],
  [1, 0.86, 0.72, 0.56, 0.4, 0.24, 0.1],
  [0.72, 0.8, 0.82, 0.72, 0.56, 0.36, 0.18],
  [0.5, 0.58, 0.68, 0.76, 0.76, 0.64, 0.46],
];
const X = (s: number) => 20 + s * 45, Y = (v: number) => 130 - v * 2.6;
const B_LINE = curve(BIRTH.map((v, s) => [X(s), Y(v)]), 10), D_LINE = curve(DEATH.map((v, s) => [X(s), Y(v)]), 10);

const transition: Mech = {
  title: t("The demographic transition", "Ժողովրդագրական անցում", "Демографический переход"),
  caps: [
    t("Stage 1: many children are born, but many die young. Births and deaths almost balance, so the population grows slowly.", "Փուլ 1․ շատ երեխաներ են ծնվում, բայց շատերը վաղ են մահանում։ Ծնունդներն ու մահերը գրեթե հավասարակշռված են, և բնակչությունը դանդաղ է աճում։", "Этап 1: рождается много детей, но многие умирают рано. Рождения и смерти почти уравновешены, население растёт медленно."),
    t("Stage 2: medicine, clean water and more food cut the death rate, while families still have many children. The population grows fast.", "Փուլ 2․ բժշկությունը, մաքուր ջուրը և ավելի շատ սնունդը նվազեցնում են մահացությունը, իսկ ընտանիքները դեռ շատ երեխաներ ունեն։ Բնակչությունն արագ է աճում։", "Этап 2: медицина, чистая вода и больше еды снижают смертность, а детей в семьях по-прежнему много. Население быстро растёт."),
    t("Stage 3: with cities, school for girls and less need for child labour, families have fewer children. Growth slows.", "Փուլ 3․ քաղաքների, աղջիկների կրթության և մանկական աշխատանքի կարիքի նվազման հետ ընտանիքներն ավելի քիչ երեխաներ են ունենում։ Աճը դանդաղում է։", "Этап 3: с городами, учёбой девочек и меньшей нуждой в детском труде детей рождается меньше. Рост замедляется."),
    t("Stage 4: low birth and death rates. The population stops growing and ages: the pyramid narrows at the base (Europe, Japan, Armenia).", "Փուլ 4․ ցածր ծնելիություն և մահացություն։ Բնակչությունը դադարում է աճել և ծերանում է․ բուրգը նեղանում է հիմքում (Եվրոպա, Ճապոնիա, Հայաստան)։", "Этап 4: низкие рождаемость и смертность. Население перестаёт расти и стареет: пирамида сужается у основания (Европа, Япония, Армения)."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const pyr = PYR[i].map((v, j) => lerp((PYR[i - 1] ?? PYR[i])[j], v, i ? k : 1));
    const n = Math.round((i + k) * 10), b = B_LINE[n], d = D_LINE[n];
    return (
      <g>
        <rect width="320" height="220" fill="#f8fafc" />
        <rect x={X(i)} y="16" width="45" height="116" rx="4" fill="#fef0c0" />
        {[1, 2, 3].map((s) => <line key={s} x1={X(s)} x2={X(s)} y1="16" y2="132" stroke="#e2e8f0" />)}
        <path d={`${dOf([...B_LINE, ...[...D_LINE].reverse()])}Z`} fill="#86d99c" opacity="0.28" /><path d={`${dOf([...B_LINE.slice(0, n + 1), ...D_LINE.slice(0, n + 1).reverse()])}Z`} fill="#4fbf72" opacity="0.5" />
        <path d={dOf(B_LINE)} fill="none" stroke="#2563eb" strokeWidth="2.6" strokeLinejoin="round" /><path d={dOf(D_LINE)} fill="none" stroke="#e11d48" strokeWidth="2.6" strokeLinejoin="round" />
        <line x1="20" x2="200" y1="132" y2="132" stroke="#334155" />
        <path d={`M${b[0]},${b[1]} V${d[1]}`} stroke="#15803d" strokeWidth="1.6" strokeDasharray="3 2" /><Ball x={b[0]} y={b[1]} r={4.6} color="#2563eb" /><Ball x={d[0]} y={d[1]} r={4.6} color="#e11d48" />
        {[0, 1, 2, 3].map((s) => <text key={s} x={X(s) + 22} y="146" textAnchor="middle" fontSize="11" fontWeight={s === i ? 900 : 700} fill={s === i ? "#b45309" : "#64748b"}>{s + 1}</text>)}
        <Tag x={36} y={Y(38) - 6} color="#2563eb" anchor="start">{T(lang, "births", "ծնունդներ", "рождаемость")}</Tag>
        <Tag x={128} y={Y(10) + 18} color="#e11d48">{T(lang, "deaths", "մահեր", "смертность")}</Tag>
        <Tag x={94} y={Y(25)} color="#15803d">{T(lang, "growth", "աճ", "прирост")}</Tag>
        {pyr.map((v, j) => {
          const y = 134 - j * 16;
          return (
            <g key={j}>
              <rect x={262 - v * 46} y={y} width={v * 46} height="14" fill="#4f93e6" /><rect x={262 - v * 46} y={y} width={v * 46} height="14" fill="url(#lit-bar)" />
              <rect x={264} y={y} width={v * 46} height="14" fill="#ec6aa8" /><rect x={264} y={y} width={v * 46} height="14" fill="url(#lit-bar)" />
            </g>
          );
        })}
        <Tag x={263} y={164}>{T(lang, "age pyramid", "տարիքային բուրգ", "половозрастная пирамида")}</Tag>
        <Tag x={160} y={206}>{[
          T(lang, "Stage 1: slow growth", "Փուլ 1․ դանդաղ աճ", "Этап 1: медленный рост"),
          T(lang, "Stage 2: population explosion", "Փուլ 2․ բնակչության պայթյուն", "Этап 2: демографический взрыв"),
          T(lang, "Stage 3: growth slows", "Փուլ 3․ աճը դանդաղում է", "Этап 3: рост замедляется"),
          T(lang, "Stage 4: an ageing population", "Փուլ 4․ ծերացող բնակչություն", "Этап 4: стареющее население"),
        ][i]}</Tag>
      </g>
    );
  },
};

export const MECHS: Record<string, Mech> = { seasons, watercycle, plates, collision, breeze, transition };
