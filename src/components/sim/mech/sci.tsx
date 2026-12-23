"use client";

import { t } from "../labels";
import { Ball, ease, Glow, scatter, Tag } from "./draw";
import { lerp, T } from "./shape";
import type { Mech } from "./types";

/* Step-by-step primary science: the phases of the Moon. */

const rad = (d: number) => (d * Math.PI) / 180;

/* ---------------- moon phases ---------------- */

/** Where the Moon is, as an angle round the Earth (0 = away from the Sun, anticlockwise as seen from the north). */
const MOON_AT = [180, 225, 270, 360, 450];
const DAY = [0, 4, 7, 15, 22];
const EX = 116, EY = 108, R = 62;

/** The dark seas and bright craters of the near side, for a disc of radius 1. */
const SEAS = [[-0.36, -0.4, 0.27], [0.12, -0.42, 0.2], [0.34, -0.2, 0.2], [0.5, 0.04, 0.17], [-0.5, 0.02, 0.27], [-0.22, 0.3, 0.17], [0.68, -0.3, 0.11], [0.04, -0.12, 0.12]];
const CRATERS = [[-0.12, 0.72, 0.09], [-0.28, -0.06, 0.06], [0.3, 0.5, 0.07], [0.1, 0.42, 0.05], [0.5, 0.5, 0.06], [-0.4, 0.6, 0.05], [-0.62, -0.18, 0.04]];

/** The Moon as seen from the Earth (northern hemisphere): e is the angle from the Sun, 0 = new, 180 = full. */
function Phase({ x, y, r, e }: { x: number; y: number; r: number; e: number }) {
  const ee = ((e % 360) + 360) % 360;
  const waxing = ee <= 180;
  const c = Math.cos(rad(ee));
  // the unlit part: one limb, then back along the edge of the shadow
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r} fill="#ece7d3" />
      {SEAS.map(([u, v, s], j) => <circle key={j} cx={u * r} cy={v * r} r={s * r} fill="#a9a595" opacity="0.75" />)}
      {CRATERS.map(([u, v, s], j) => <g key={j}><circle cx={u * r} cy={v * r} r={s * r} fill="#fffdf2" /><circle cx={u * r + 0.4} cy={v * r + 0.4} r={s * r * 0.6} fill="#c9c4b0" /></g>)}
      <path d={`M0,${-r} A${r},${r} 0 0 ${waxing ? 0 : 1} 0,${r} A${Math.max(0.01, r * Math.abs(c))},${r} 0 0 ${(waxing ? c < 0 : c > 0) ? 1 : 0} 0,${-r} Z`} fill="#0b1222" opacity="0.88" />
      <circle r={r} fill="none" stroke="#475569" strokeWidth="0.8" />
    </g>
  );
}

const moonphases: Mech = {
  title: t("Why the Moon changes its shape", "Ինչու է Լուսինը փոխում իր տեսքը", "Почему Луна меняет свой вид"),
  hint: t("Left: the view from far above the North Pole. Right: what we see from the Earth.", "Ձախում՝ տեսքը Հյուսիսային բևեռից շատ վերևից։ Աջում՝ այն, ինչ տեսնում ենք Երկրից։", "Слева — вид издалека над Северным полюсом. Справа — что мы видим с Земли."),
  caps: [
    t("New moon: the Moon is between the Earth and the Sun. Its lit half faces away from us, so we cannot see it.", "Նոր լուսին․ Լուսինը Երկրի և Արեգակի միջև է։ Նրա լուսավորված կեսը նայում է մեզանից հակառակ կողմ, և մենք այն չենք տեսնում։", "Новолуние: Луна между Землёй и Солнцем. Её освещённая половина обращена от нас, и мы её не видим."),
    t("A few days later the Moon has moved along its path. We see a thin edge of the lit half: a waxing crescent in the evening sky.", "Մի քանի օր անց Լուսինը առաջ է շարժվել իր ուղեծրով։ Մենք տեսնում ենք լուսավորված կեսի բարակ եզրը՝ աճող մահիկ երեկոյան երկնքում։", "Через несколько дней Луна продвинулась по своему пути. Мы видим тонкий край освещённой половины — растущий месяц на вечернем небе."),
    t("About a week after the new moon we look at the Moon from the side: half of the lit half faces us. That is the half moon.", "Նոր լուսնից մոտ մեկ շաբաթ անց մենք Լուսնին նայում ենք կողքից․ լուսավորված կեսի կեսն է նայում մեզ։ Սա կիսալուսինն է։", "Примерно через неделю после новолуния мы смотрим на Луну сбоку: к нам обращена половина освещённой половины. Это половина Луны."),
    t("About two weeks after the new moon the Earth is between the Sun and the Moon. The whole lit half faces us: a full moon, rising at sunset.", "Նոր լուսնից մոտ երկու շաբաթ անց Երկիրն Արեգակի և Լուսնի միջև է։ Ամբողջ լուսավորված կեսը նայում է մեզ․ լիալուսին, որը ծագում է մայրամուտին։", "Примерно через две недели после новолуния Земля между Солнцем и Луной. К нам обращена вся освещённая половина — полнолуние, Луна восходит на закате."),
    t("Then the lit part shrinks from the other side: a waning moon, seen in the morning. About 29 and a half days after one new moon comes the next.", "Հետո լուսավորված մասը փոքրանում է մյուս կողմից․ նվազող լուսին, որը երևում է առավոտյան։ Մի նոր լուսնից մոտ 29 ու կես օր անց գալիս է հաջորդը։", "Потом освещённая часть уменьшается с другой стороны — убывающая Луна, её видно утром. Примерно через 29 с половиной дней после одного новолуния наступает следующее."),
  ],
  draw: (i, p, lang) => {
    const k = ease(Math.min(1, p * 1.6));
    const a = lerp(i === 0 ? 135 : MOON_AT[i - 1], MOON_AT[i], k);
    const mx = EX + R * Math.cos(rad(a)), my = EY - R * Math.sin(rad(a));
    const day = Math.round(lerp(i === 0 ? -4 : DAY[i - 1], DAY[i], k));
    const label = [
      T(lang, "New moon", "Նոր լուսին", "Новолуние"),
      T(lang, "Waxing crescent", "Աճող մահիկ", "Растущий месяц"),
      T(lang, "Half moon", "Կիսալուսին", "Половина Луны"),
      T(lang, "Full moon", "Լիալուսին", "Полнолуние"),
      T(lang, "Waning moon", "Նվազող լուսին", "Убывающая Луна"),
    ][i];
    return (
      <g>
        <rect width="320" height="220" fill="#0b1222" />
        {scatter(46, 0, 0, 320, 220, 5).map((q, j) => <circle key={j} cx={q.x} cy={q.y} r={0.4 + (j % 3) * 0.35} fill="#e2e8f0" opacity="0.6" />)}
        <Glow x={-26} y={108} r={86} /><Ball x={-26} y={108} r={44} color="#fbbf24" />
        {[48, 78, 108, 138, 168].map((y, j) => { const x = 26 + ((p * 24 + j * 5) % 12); return <path key={j} d={`M${x},${y} h13 m-4,-3 l4,3 l-4,3`} fill="none" stroke="#fde047" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />; })}
        <Tag x={8} y={18} color="#fde68a" anchor="start" plain>{T(lang, "Sunlight", "Արևի լույս", "Свет Солнца")}</Tag>
        <circle cx={EX} cy={EY} r={R} fill="none" stroke="#64748b" strokeDasharray="3 4" />
        {/* the Earth from above the North Pole: it turns, the day side stays on the left */}
        <g transform={`translate(${EX},${EY})`}>
          <circle r="17" fill="#2f7fd1" />
          <g transform={`rotate(${-360 * p})`}>
            <path d="M3,-3 C9,-7 13,-3 15,3 C11,9 6,12 1,10 C3,6 -1,1 3,-3 Z M-4,-4 C-6,-10 -13,-10 -14,-4 C-13,1 -8,4 -5,2 Z M-6,8 l5,3 l-5,3 Z" fill="#5da84f" /><circle r="3.6" fill="#f1f7fb" />
          </g>
          <path d="M0,-17 A17,17 0 0 1 0,17 Z" fill="#060b18" opacity="0.72" /><circle r="17" fill="none" stroke="#8ec7f5" strokeOpacity="0.6" strokeWidth="1.4" />
        </g>
        <Tag x={EX} y={EY + 31} color="#bfdbfe" plain>{T(lang, "Earth", "Երկիր", "Земля")}</Tag>
        {/* what a person on the Earth can see of the Moon */}
        <path d={`M${EX},${EY} L${mx + 9 * Math.sin(rad(a))},${my + 9 * Math.cos(rad(a))} L${mx - 9 * Math.sin(rad(a))},${my - 9 * Math.cos(rad(a))} Z`} fill="#cbd5e1" opacity="0.16" />
        <circle cx={mx} cy={my} r="9" fill="#e6e1cc" /><circle cx={mx - 3} cy={my - 3} r="2" fill="#bdb8a4" /><circle cx={mx - 4} cy={my + 3} r="1.4" fill="#bdb8a4" /><circle cx={mx + 3} cy={my + 2} r="2.2" fill="#bdb8a4" />
        <path d={`M${mx},${my - 9} A9,9 0 0 1 ${mx},${my + 9} Z`} fill="#060b18" opacity="0.82" /><circle cx={mx} cy={my} r="9" fill="none" stroke="#64748b" strokeWidth="0.7" />
        <rect x="200" y="32" width="112" height="148" rx="10" fill="#141d33" stroke="#334155" />
        <Tag x={256} y={50} color="#cbd5e1" plain>{T(lang, "From the Earth", "Երկրից", "С Земли")}</Tag>
        <Glow x={256} y={106} r={62} cool opacity={0.35 * (1 - Math.cos(rad(a - 180))) / 2} />
        <Phase x={256} y={106} r={39} e={a - 180} />
        <Tag x={256} y={168} color="#fef08a" plain>{label}</Tag>
        <Tag x={160} y={210} color="#cbd5e1" plain>{T(lang, `day ${(day + 30) % 30} of 29.5`, `օր ${(day + 30) % 30}՝ 29,5-ից`, `день ${(day + 30) % 30} из 29,5`)}</Tag>
      </g>
    );
  },
  dark: true,
};

export const MECHS: Record<string, Mech> = { moonphases };
