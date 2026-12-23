"use client";

import { t } from "../labels";
import type { Mech } from "./types";
import { Ball, Block, Shadow } from "./draw";
import { Adult, Arrow, Bubbles, Desk, Dial, Drop, FlatHand, Flame, GREEN, Glass, Grip, Ground, Hand, INK, K, Kid, Lit, Mark, Mobile, Pill, Pour, RED, Ropes, SKIN, SKIN_D, Side, Sky, Steam, Stones, Stream, Sun, Teepee, Tinder, Tree, Tx, Walk, bone, cyc, faceAt, lerp, part, turn, wob, type Pt } from "./howto-draw";

/* How-to step players, grades 1–4. */


/* ---------------- grade 1: washing hands ---------------- */

const Basin = ({ front }: { front?: boolean }) => front ? (
  <Lit d="M22,186 C60,212 260,212 298,186 L286,222 H34 Z" c="#eef2f6" />
) : (
  <g>
    <rect width={320} height={220} fill="#dbeaf0" />
    <path d="M0,36 H320 M0,80 H320 M0,124 H320 M40,0 V160 M96,0 V160 M152,0 V160 M208,0 V160 M264,0 V160" stroke="#fff" strokeWidth="2" opacity="0.8" />
    <ellipse cx={160} cy={184} rx={140} ry={30} fill="#f8fafc" /><ellipse cx={160} cy={184} rx={140} ry={30} fill="url(#lit-face)" />
    <ellipse cx={160} cy={186} rx={124} ry={23} fill="#c3ced9" />
    <ellipse cx={160} cy={194} rx={90} ry={14} fill="#dfe6ed" />
    <ellipse cx={160} cy={196} rx={9} ry={3} fill="#64748b" />
  </g>
);

const Tap = ({ on, p }: { on: number; p: number }) => (
  <g>
    {on > 0 ? <Stream x={160} y={lerp(190, 52, on)} h={lerp(0, 138, on)} w={10} p={p} /> : null}
    <g fill="none" strokeLinecap="round">
      <path d="M218,30 H178 Q160,30 160,46" stroke="#7b8a9b" strokeWidth="13" />
      <path d="M218,27 H177 Q158,28 157,44" stroke="#fff" strokeWidth="3.5" opacity="0.7" />
    </g>
    <rect x={152.5} y={44} width={15} height={8} rx={2} fill="url(#mat-metal)" />
    <rect x={214} y={14} width={12} height={32} rx={5} fill="url(#mat-metal)" />
    <g transform={`rotate(${on > 0 ? -28 : 0} 196 24)`}><rect x={192} y={4} width={8} height={20} rx={4} fill="url(#mat-metal)" stroke="#64748b" strokeWidth="0.6" /></g>
  </g>
);

/** Drops that jump off a wet surface and fall back. */
const Splash = ({ x, y, p, n = 8 }: { x: number; y: number; p: number; n?: number }) => (
  <g>{Array.from({ length: n }, (_, j) => {
    const f = cyc(p * 4, j / n), v = (j % 2 ? 1 : -1) * (12 + ((j * 7) % 22));
    return <circle key={j} cx={x + v * f} cy={y - 34 * f + 78 * f * f} r={1.7} fill="#8fd0f2" />;
  })}</g>
);

const Timer = ({ secs, lang }: { secs: number; lang: "en" | "hy" | "ru" }) => {
  const a = Math.min(0.9999, secs / 20) * Math.PI * 2;
  return (
    <g>
      <circle cx={284} cy={34} r={20} fill="#fff" stroke="#cbd5e1" strokeWidth="5" />
      <path d={`M284,14 A20,20 0 ${a > Math.PI ? 1 : 0} 1 ${284 + Math.sin(a) * 20},${34 - Math.cos(a) * 20}`} fill="none" stroke={GREEN} strokeWidth="5" strokeLinecap="round" />
      <text x={284} y={38.5} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>{Math.floor(secs)}</text>
      <Tx x={284} y={68} s={t("seconds", "վայրկյան", "секунд")} lang={lang} size={8.5} fill="#475569" />
    </g>
  );
};

const handwash: Mech = {
  title: t("Washing hands, step by step", "Ձեռքերը լվանալը՝ քայլ առ քայլ", "Моем руки шаг за шагом"),
  hint: t("Do each step along with the picture. Steps 3 to 6 together take about 20 seconds.", "Յուրաքանչյուր քայլն արա՛ նկարի հետ միասին։ 3-6-րդ քայլերը միասին տևում են մոտ 20 վայրկյան։", "Делай каждый шаг вместе с картинкой. Шаги 3–6 вместе занимают около 20 секунд."),
  caps: [
    t("Wet your hands under the tap.", "Ծորակի տակ թրջի՛ր ձեռքերդ։", "Намочи руки под краном."),
    t("Put on some soap, then turn off the tap so you don't waste water.", "Օճառ վերցրու և փակի՛ր ծորակը, որպեսզի ջուրն իզուր չհոսի։", "Возьми мыло и закрой кран, чтобы вода не текла зря."),
    t("Rub your palms together until you get lots of foam.", "Ափերդ իրար շփի՛ր, մինչև շատ փրփուր գոյանա։", "Потри ладони друг о друга, пока не появится много пены."),
    t("Rub the back of each hand with the other palm.", "Մի ափով շփի՛ր մյուս ձեռքի հետնամասը, հետո՝ հակառակը։", "Потри ладонью тыльную сторону другой руки, потом наоборот."),
    t("Lace your fingers together and rub between them.", "Մատներդ միահյուսի՛ր և շփի՛ր դրանց արանքները։", "Сцепи пальцы и потри между ними."),
    t("Hold each thumb in the other hand and twist. Then rub your fingertips in your palm to clean under the nails.", "Բութ մատը բռնի՛ր մյուս ձեռքով և պտտի՛ր։ Հետո մատների ծայրերը շփի՛ր ափիդ՝ եղունգների տակը մաքրելու համար։", "Обхвати каждый большой палец другой рукой и покрути. Потом потри кончики пальцев о ладонь, чтобы очистить под ногтями."),
    t("Turn on the tap and rinse off all the foam.", "Բացի՛ր ծորակը և լվա՛ ամբողջ փրփուրը։", "Открой кран и смой всю пену."),
    t("Dry your hands with a clean towel. Done!", "Չորացրո՛ւ ձեռքերդ մաքուր սրբիչով։ Պատրաստ է։", "Вытри руки чистым полотенцем. Готово!"),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const w = wob(p, 3) * 9;
    const secs = i < 2 ? 0 : i > 5 ? 20 : (i - 2) * 5 + p * 5;
    if (i === 0) return (
      <g><Basin /><Tap on={1} p={p} />
        <Hand x={136} y={lerp(166, 142, k)} rot={48} s={1.15} arm={90} /><Hand x={184} y={lerp(166, 142, k)} rot={-48} s={1.15} flip arm={90} />
        <Splash x={160} y={lerp(140, 118, k)} p={p} /><Basin front />
      </g>
    );
    if (i === 1) {
      const push = Math.sin(part(p, 0.12, 0.36) * Math.PI) * 6, fall = part(p, 0.24, 0.42), off = 1 - part(p, 0.62, 0.72);
      return (
        <g><Basin /><Tap on={off} p={p} />
          <Hand x={222} y={142} rot={-12} s={1.2} arm={80} />
          <g>
            <Lit d="M262,120 Q262,108 274,108 H296 Q308,108 308,120 V182 Q308,188 302,188 H268 Q262,188 262,182 Z" c="#8b7bd8" lit="rod" />
            <rect x={268} y={132} width={34} height={26} rx={4} fill="#fff" opacity="0.8" />
            <Drop x={285} y={145} s={7} fill="#8b7bd8" />
            <rect x={279} y={98} width={12} height={12} rx={2} fill="url(#mat-metal)" />
            <g transform={`translate(0,${push})`}><rect x={283} y={86} width={4} height={14} fill="#94a3b8" /><path d="M292,84 H262 Q246,84 246,92" stroke="#5b4bb0" strokeWidth="7" fill="none" strokeLinecap="round" /></g>
          </g>
          {fall > 0 ? <ellipse cx={lerp(246, 226, fall)} cy={lerp(98, 138, fall * fall)} rx={fall < 1 ? 4 : 9} ry={fall < 1 ? 5 : 6} fill="#c9bff5" stroke="#8b7bd8" strokeWidth="0.8" /> : null}
          <Basin front />
        </g>
      );
    }
    if (i === 6) return (
      <g><Basin /><Tap on={part(p, 0, 0.05)} p={p} />
        <Hand x={134 + w * 0.4} y={140} rot={46} s={1.15} arm={90} /><Hand x={186 - w * 0.4} y={140} rot={-46} s={1.15} flip arm={90} back />
        <g opacity={1 - part(p, 0.35, 0.75)}><Bubbles x={160} y={132 + p * 20} w={90} h={34} n={12} p={p} /></g>
        <Splash x={160} y={116} p={p} />
        {[0, 1, 2, 3].map((j) => { const f = cyc(p * 3, j / 4); return <circle key={j} cx={146 + j * 9} cy={156 + f * f * 34} r={2.2} fill="#e0f2fe" stroke="#8fd0f2" strokeWidth="0.6" />; })}
        <Basin front />
      </g>
    );
    if (i === 7) return (
      <g><Basin /><Basin front />
        <Hand x={126 + w * 0.5} y={122} rot={38} s={1.15} arm={90} back />
        <g transform={`translate(${w * 0.4},0)`}>
          <Lit d="M112,70 Q160,60 210,72 L216,150 Q206,158 196,150 Q186,160 174,152 Q160,162 148,152 Q136,160 124,152 Q114,158 106,148 Z" c="#f3a6b4" />
          <path d="M126,74 Q122,112 126,150 M150,70 Q146,112 150,150 M176,70 Q180,112 175,150 M198,74 Q202,112 197,150" stroke="#c96a7e" strokeWidth="1.4" fill="none" opacity="0.6" />
          <path d="M110,134 Q160,144 214,134" stroke="#fff" strokeWidth="4" fill="none" opacity="0.7" />
        </g>
        <Hand x={194 - w} y={122} rot={-42} s={1.15} flip arm={90} back />
        <Mark x={160} y={34} ok r={13} />
      </g>
    );
    const under = (
      <g><Basin /><Tap on={0} p={p} /><Timer secs={secs} lang={lang} /></g>
    );
    if (i === 2) return (
      <g>{under}
        <Hand x={146 - w * 0.6} y={136 + w * 0.7} rot={34} s={1.25} arm={90} />
        <Hand x={170 + w * 0.6} y={136 - w * 0.7} rot={-34} s={1.25} flip arm={90} back />
        <Bubbles x={150} y={118} w={96} h={56} n={Math.round(4 + 12 * p)} p={p} /><Basin front />
      </g>
    );
    if (i === 3) {
      const first = p < 0.5, top = first ? 1 : -1;
      return (
        <g>{under}
          <g transform={first ? undefined : "translate(320,0) scale(-1,1)"}>
            <Hand x={140} y={146} rot={62} s={1.25} arm={90} flip back />
            <Hand x={168 + w * 0.9} y={128 + w * 0.5} rot={-58} s={1.25} arm={90} back />
          </g>
          <Bubbles x={160 + top * 12} y={128} w={90} h={44} n={12} p={p} /><Basin front />
        </g>
      );
    }
    if (i === 4) return (
      <g>{under}
        <Hand x={184 - w * 0.4} y={144 + w * 0.4} rot={-40} s={1.25} flip arm={90} />
        <Hand x={136 + w * 0.4} y={144 + w * 0.4} rot={40} s={1.25} arm={90} flip back />
        {[0, 1, 2].map((j) => <Lit key={j} d={bone([172 - j * 10 - w * 0.4, 122 - j * 5 + w * 0.4], [150 - j * 9 - w * 0.4, 101 - j * 3 + w * 0.4], 4, 3.4)} c={SKIN} stroke={SKIN_D} sw={0.9} />)}
        <Bubbles x={160} y={116} w={92} h={50} n={11} p={p} /><Basin front />
      </g>
    );
    const thumbs = p < 0.5;
    return (
      <g>{under}
        {thumbs ? (
          <g>
            <Hand x={132} y={140} rot={4} s={1.3} arm={80} />
            <g transform={`rotate(${wob(p, 4) * 16} 165 122)`}><Grip x={167} y={124} rot={-62} s={1.1} arm={90} flip /></g>
            <Tx x={118} y={78} s={t("thumbs", "բութ մատներ", "большие пальцы")} lang={lang} size={11} />
          </g>
        ) : (
          <g>
            <Hand x={134} y={144} rot={-14} s={1.3} arm={80} />
            <Hand x={174 + wob(p, 4) * 6} y={122 + Math.cos(p * 8 * Math.PI) * 4} rot={-128} s={1.15} arm={50} back />
            <Tx x={118} y={78} s={t("under the nails", "եղունգների տակ", "под ногтями")} lang={lang} size={11} />
          </g>
        )}
        <Bubbles x={150} y={134} w={80} h={40} n={9} p={p} /><Basin front />
      </g>
    );
  },
};

/* ---------------- grade 1: calling for help ---------------- */

const Bubble = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: React.ReactNode }) => (
  <g>
    <path d={`M${x + 10},${y} H${x + w - 10} Q${x + w},${y} ${x + w},${y + 10} V${y + h - 10} Q${x + w},${y + h} ${x + w - 10},${y + h} H${x + 24} L${x + 2},${y + h + 14} L${x + 11},${y + h} Q${x},${y + h} ${x},${y + h - 10} V${y + 10} Q${x},${y} ${x + 10},${y} Z`} fill="#fff" stroke="#6366f1" strokeWidth="1.5" strokeLinejoin="round" />
    {children}
  </g>
);

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
/** When 1, 1 and 2 are pressed. */
const PRESS = [0.12, 0.32, 0.52];

const Ambulance = ({ x, y, p }: { x: number; y: number; p: number }) => {
  const wheel = (wx: number) => (
    <g>
      <Ball x={wx} y={y - 11} r={11} color="#1f2937" />
      <circle cx={wx} cy={y - 11} r={6} fill="#cbd5e1" />
      <path d="M0,-5 V5 M-5,0 H5" stroke="#64748b" strokeWidth="1.6" transform={`translate(${wx},${y - 11}) rotate(${((x / 11) * 180) / Math.PI})`} />
    </g>
  );
  return (
    <g>
      <Shadow x={x + 74} y={y} r={72} />
      <Lit d={`M${x},${y - 12} V${y - 66} Q${x},${y - 72} ${x + 6},${y - 72} H${x + 100} L${x + 126},${y - 44} L${x + 146},${y - 36} Q${x + 150},${y - 34} ${x + 150},${y - 28} V${y - 12} Z`} c="#f8fafc" stroke="#94a3b8" />
      <path d={`M${x + 1},${y - 34} H${x + 149} V${y - 26} H${x + 1} Z`} fill={RED} />
      <path d={`M${x + 100},${y - 66} L${x + 120},${y - 44} H${x + 94} V${y - 66} Z`} fill="#93c5fd" stroke="#64748b" strokeWidth="1" />
      <rect x={x + 60} y={y - 64} width={24} height={18} rx={2} fill="#93c5fd" stroke="#64748b" strokeWidth="1" />
      <text x={x + 28} y={y - 46} textAnchor="middle" fontSize="16" fontWeight="900" fill={RED}>112</text>
      <path d={`M${x + 90},${y - 70} V${y - 14} M${x + 124},${y - 42} V${y - 14}`} stroke="#cbd5e1" strokeWidth="1" />
      <rect x={x + 58} y={y - 80} width={26} height={8} rx={3} fill="#1d4ed8" />
      <circle cx={x + (p * 4 % 1 < 0.5 ? 64 : 78)} cy={y - 76} r={13} fill="url(#mat-glow-cool)" />
      <ellipse cx={x + 147} cy={y - 22} rx={3} ry={5} fill="#fde68a" />
      {wheel(x + 28)}{wheel(x + 122)}
    </g>
  );
};

const callhelp: Mech = {
  title: t("Calling for help", "Ինչպես օգնություն կանչել", "Как вызвать помощь"),
  hint: t("112 works in Armenia, in Russia and in many other countries, even from a phone with no money on it.", "112 համարն աշխատում է Հայաստանում, Ռուսաստանում և շատ այլ երկրներում, նույնիսկ եթե հեռախոսում գումար չկա։", "Номер 112 работает в Армении, в России и во многих других странах, даже если на телефоне нет денег."),
  caps: [
    t("Something bad has happened: a fire, someone is badly hurt or lies very still. First move away from the danger.", "Ինչ-որ վատ բան է պատահել․ հրդեհ է, մեկը ծանր վնասվել է կամ պառկած է ու չի շարժվում։ Նախ հեռացի՛ր վտանգից։", "Случилось что-то плохое: пожар, кто-то сильно поранился или лежит и не двигается. Сначала отойди от опасности."),
    t("Call a grown-up you know. If nobody is near, dial 1, 1, 2 on any phone.", "Կանչի՛ր ծանոթ մեծահասակի։ Եթե մոտակայքում ոչ ոք չկա, ցանկացած հեռախոսով հավաքի՛ր 1, 1, 2։", "Позови знакомого взрослого. Если рядом никого нет, набери 1, 1, 2 на любом телефоне."),
    t("Say what has happened: \"My grandma fell and doesn't wake up.\"", "Ասա՛, թե ինչ է պատահել․ «Տատիկս ընկել է և չի արթնանում»։", "Скажи, что случилось: «Бабушка упала и не просыпается»."),
    t("Say where you are: the town, the street, the house and the flat number.", "Ասա՛, թե որտեղ ես․ քաղաքը, փողոցը, տան և բնակարանի համարը։", "Скажи, где ты: город, улицу, номер дома и квартиры."),
    t("Say your name and answer the questions. Speak slowly and clearly.", "Ասա՛ անունդ և պատասխանի՛ր հարցերին։ Խոսի՛ր դանդաղ և պարզ։", "Назови своё имя и отвечай на вопросы. Говори медленно и чётко."),
    t("Don't hang up until they tell you to. Help is on the way!", "Մի՛ անջատիր, մինչև քեզ չասեն։ Օգնությունն արդեն ճանապարհին է։", "Не клади трубку, пока тебе не скажут. Помощь уже едет!"),
  ],
  draw: (i, p, lang) => {
    if (i === 0) return (
      <g>
        <Sky /><Ground y={184} />
        <Block x={196} y={92} w={92} h={98} color="#f1dcae" stroke="#a8804d" />
        <Lit d="M184,94 L242,46 L300,94 Z" c="#a83232" />
        <rect x={210} y={114} width={26} height={28} fill="#3f1d12" stroke="#7a5230" strokeWidth="2.5" />
        <Block x={250} y={136} w={24} h={54} color="#7a5230" /><circle cx={270} cy={164} r={1.6} fill="#fde68a" />
        <Steam x={232} y={104} p={p} n={7} h={96} w={20} c="#475569" />
        <Flame x={223} y={142} s={44} p={p} /><Flame x={252} y={86} s={26} p={p + 0.3} />
        <Walk x={lerp(176, 60, p)} y={196} h={66} far={p * 116} dir={-1} kid lean={9} nod={-4} shirt="#4f8fe0" />
        <Arrow d="M150,112 H70" c={RED} />
      </g>
    );
    const wall = <Desk y={196} wall="#eaf1f7" top="#c9a77a" />;
    if (i === 1) {
      const n = PRESS.filter((q) => p >= q).length;
      const hot = PRESS.findIndex((q) => p >= q && p < q + 0.12);
      return (
        <g>{wall}
          <Kid x={76} y={228} s={3.2} hands={[null, [92, 142]]} mood="calm" shirt="#4f8fe0" />
          <Mobile x={98} y={132} w={13} screen="#bae6fd" />
          <Mobile x={236} y={108} w={102}>
            <Tx x={0} y={-66} s={t("Emergency", "Արտակարգ կանչ", "Экстренный вызов")} lang={lang} size={9} fill={RED} />
            <text x={0} y={-42} textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>{"112".slice(0, n)}</text>
            {KEYS.map((ch, j) => {
              const on = hot >= 0 && "112"[hot] === ch, x = ((j % 3) - 1) * 29, y = -18 + Math.floor(j / 3) * 28;
              return (
                <g key={ch}>
                  <circle cx={x} cy={y} r={on ? 12.5 : 11.5} fill={on ? GREEN : "#e2e8f0"} />
                  <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={on ? "#fff" : INK}>{ch}</text>
                </g>
              );
            })}
          </Mobile>
        </g>
      );
    }
    const say = [
      { e: t("WHAT?", "Ի՞ՆՉ", "ЧТО?"), s: t("Grandma fell|and doesn't|wake up", "Տատիկն ընկել է|և չի|արթնանում", "Бабушка упала|и не|просыпается") },
      { e: t("WHERE?", "ՈՐՏԵ՞Ղ", "ГДЕ?"), s: t("Yerevan,|12 Abovyan St,|flat 5", "Երևան,|Աբովյան 12,|բն․ 5", "Ереван,|ул. Абовяна, 12,|кв. 5") },
      { e: t("WHO?", "Ո՞Վ", "КТО?"), s: t("My name|is Ani,|I am 7", "Անունս|Անի է,|7 տարեկան եմ", "Меня зовут|Ани,|мне 7 лет") },
    ];
    if (i >= 2 && i <= 4) {
      const b = say[i - 2], secs = 34 + (i - 2) * 12 + Math.floor(p * 10);
      return (
        <g>{wall}
          <Kid x={62} y={228} s={3.2} hands={[null, [78, 74]]} mood={cyc(p * 7) < 0.55 ? "talk" : "calm"} shirt="#4f8fe0" />
          <g transform="rotate(12 80 74)"><Mobile x={80} y={74} w={10} /></g>
          <Bubble x={104} y={14} w={104} h={64}>
            <Tx x={156} y={31} s={b.e} lang={lang} size={12} fill={RED} w={900} />
            <Tx x={156} y={46} s={b.s} lang={lang} size={9} />
          </Bubble>
          <Mobile x={262} y={112} w={92}>
            {[0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <circle key={j} r={20 + f * 18} cy={-22} fill="none" stroke={GREEN} strokeWidth="1.5" opacity={1 - f} />; })}
            <Ball x={0} y={-22} r={20} color="#22a355" />
            <path d="M-9,-30 q3,-4 6,-1 l2,5 l-3,3 q3,6 8,8 l3,-3 l5,3 q2,3 -2,6 q-6,3 -14,-5 q-8,-8 -5,-16 Z" fill="#fff" />
            <Tx x={0} y={32} s={t("112|is listening", "112-ը|լսում է", "112|слушает")} lang={lang} size={9.5} />
            <text x={0} y={64} textAnchor="middle" fontSize="13" fontWeight="800" fill="#15803d">{`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`}</text>
          </Mobile>
        </g>
      );
    }
    const come = 1 - (1 - Math.min(1, p / 0.7)) ** 2;
    return (
      <g>
        <Sky /><Tree x={284} y={164} s={1.7} /><Tree x={30} y={162} s={1.3} /><Ground y={160} /><rect y={172} width={320} height={48} fill="#6b7280" /><rect y={172} width={320} height={4} fill="#d6d3d1" />
        <Ambulance x={lerp(-170, 24, come)} y={204} p={p} />
        <Adult x={274} y={200} s={1.25} arms={[14, 14]} /><Kid x={240} y={202} s={1.2} arms={[120 + wob(p, 4) * 14, 14]} shirt="#4f8fe0" />
        <Mark x={258} y={36} ok r={13} />
      </g>
    );
  },
};

/* ---------------- grade 1: a bean in a jar ---------------- */

const Bean = ({ x, y, swell = 0, rot = 0 }: { x: number; y: number; swell?: number; rot?: number }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${1 + swell * 0.28})`}>
    <Lit d="M-11,0 C-11,-8 -3,-8.6 2,-7.6 C8,-7 11,-3 10.6,1.6 C10,6.6 4,7.6 2,4.6 C0,2.4 -2,2.6 -3.6,5 C-6,8 -11,5.6 -11,0 Z" c="#a8452c" lit="ball" />
    <path d="M-2.6,4.4 q2,-2.6 4,-0.4" stroke="#fdf3e0" strokeWidth="1.4" fill="none" strokeLinecap="round" />
  </g>
);

/** A bean plant: root and shoot in px, leaf 0…1. */
const Sprout = ({ x, y, swell, root, shoot, leaf, p }: { x: number; y: number; swell: number; root: number; shoot: number; leaf: number; p: number }) => {
  const hook = Math.max(0, 1 - shoot / 60), sway = wob(p, 1) * leaf * 1.5, top: Pt = [x + 3 + sway, y - 6 - shoot];
  const blade = (side: -1 | 1) => <g transform={`translate(${top[0]},${top[1] + 2}) rotate(${side * lerp(8, 62, leaf)}) scale(${0.3 + leaf * 0.7})`}><Lit d="M0,0 C-13,-6 -13,-20 0,-34 C13,-20 13,-6 0,0 Z" c="#4aa84a" /><path d="M0,0 V-30 M0,-8 l-7,-7 M0,-8 l7,-7 M0,-16 l-6,-6 M0,-16 l6,-6" stroke="#cdeec2" strokeWidth="0.8" fill="none" /></g>;
  return (
    <g strokeLinecap="round" fill="none">
      {root > 1 ? <path d={`M${x + 1},${y + 4} q${-5},${root * 0.45} 1,${root}`} stroke="#efe3c4" strokeWidth="4" /> : null}
      {root > 1 ? <path d={`M${x + 1},${y + 4} q${-5},${root * 0.45} 1,${root}`} stroke="#c9b27e" strokeWidth="1" /> : null}
      {[0.35, 0.5, 0.65, 0.8].map((f, j) => { const l = Math.max(0, root - 22 - j * 5) * 0.55; return l > 0 ? <path key={f} d={`M${x - 1},${y + 4 + root * f} q${(j % 2 ? 1 : -1) * l * 0.6},${l * 0.15} ${(j % 2 ? 1 : -1) * l},${l * 0.5}`} stroke="#e4d4a8" strokeWidth="1.8" /> : null; })}
      {shoot > 1 ? <path d={`M${x + 2},${y - 4} C${x - 3},${y - shoot * 0.5} ${top[0] - 2},${top[1] + 18} ${top[0]},${top[1]} q${3 * hook},${-7 * hook} ${9 * hook},${2 * hook}`} stroke="#8cc870" strokeWidth="4.6" /> : null}
      {shoot > 1 ? <path d={`M${x + 1},${y - 4} C${x - 4},${y - shoot * 0.5} ${top[0] - 3},${top[1] + 18} ${top[0] - 1},${top[1]}`} stroke="#fff" strokeWidth="1" opacity="0.5" /> : null}
      {leaf > 0 ? <g>{blade(-1)}{blade(1)}</g> : null}
      <Bean x={x} y={y} swell={swell} rot={-8} />
      {root > 1 ? <path d={`M${x - 4},${y + 8} L${x},${y + 4} L${x + 3},${y + 9}`} stroke="#6b2413" strokeWidth="1.4" /> : null}
    </g>
  );
};

const beanjar: Mech = {
  title: t("Watch a bean grow", "Հետևի՛ր, թե ինչպես է լոբին աճում", "Смотрим, как растёт фасоль"),
  hint: t("You need a glass jar, kitchen paper, water and two or three dry beans.", "Քեզ պետք է ապակե տարա, խոհանոցային թուղթ, ջուր և երկու-երեք չոր լոբի։", "Нужны стеклянная банка, бумажное полотенце, вода и две-три сухие фасолины."),
  caps: [
    t("Line the jar with folded kitchen paper and pour a little water in the bottom.", "Տարայի ներսը շարի՛ր ծալված խոհանոցային թղթով և հատակին մի քիչ ջուր լցրու։", "Выстели банку сложенным бумажным полотенцем и налей на дно немного воды."),
    t("Push the beans between the glass and the paper, halfway up, so you can see them.", "Լոբիները խոթի՛ր ապակու և թղթի արանքը՝ մինչև կեսը, որ տեսնես դրանք։", "Засунь фасолины между стеклом и бумагой, на середину высоты, чтобы их было видно."),
    t("Day 2: the bean drinks water and swells. Keep the paper wet, but don't drown the bean.", "2-րդ օր․ լոբին ջուր է խմում և ուռչում։ Թուղթը թաց պահի՛ր, բայց լոբին ջրի մեջ մի՛ թաղիր։", "День 2: фасолина пьёт воду и набухает. Держи бумагу влажной, но не топи фасолину."),
    t("Day 3–4: the skin splits and a little root grows down. Roots always grow down!", "3-4-րդ օր․ կեղևը ճաքում է, և փոքրիկ արմատն աճում է դեպի ներքև։ Արմատները միշտ ներքև են աճում։", "День 3–4: кожура лопается, и маленький корешок растёт вниз. Корни всегда растут вниз!"),
    t("Day 5–7: a green shoot grows up towards the light.", "5-7-րդ օր․ կանաչ ցողունն աճում է դեպի վեր՝ լույսի կողմը։", "День 5–7: зелёный росток тянется вверх, к свету."),
    t("Day 8–10: the first leaves open. Now plant your bean in a pot of soil.", "8-10-րդ օր․ բացվում են առաջին տերևները։ Հիմա լոբին տնկի՛ր հողով ամանի մեջ։", "День 8–10: раскрываются первые листья. Теперь посади фасоль в горшок с землёй."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const pour = i === 0 ? part(p, 0.15, 0.7) : 1;
    const wet = i === 0 ? 59 * part(p, 0.3, 1) : i === 1 ? 59 + 59 * p : 118;
    const paper = (
      <g>
        <path d="M112,62 H208 V198 H112 Z" fill="#fbfaf5" /><path d="M126,62 V198 M144,62 V198 M162,62 V198 M180,62 V198 M197,62 V198" stroke="#ddd9cc" strokeWidth="1.4" />
        <rect x={112} y={198 - wet} width={96} height={wet} fill="#9ccfe8" opacity="0.28" />
      </g>
    );
    const jar = <Glass x={160} y={200} w={104} h={148} fill={0.1 * pour} c="rgba(125,200,240,0.65)">{paper}</Glass>;
    const rim = <ellipse cx={160} cy={53} rx={52} ry={6} fill="none" stroke="#94a3b8" strokeWidth="2.5" />;
    const room = (
      <g>
        <Desk y={184} wall="#eaf3f8" />
        <rect x={228} y={12} width={82} height={96} fill="#bfe0f7" stroke="#fff" strokeWidth="6" />
        <Sun x={272} y={46} r={13} p={p} />
        <path d="M269,12 V108" stroke="#fff" strokeWidth="4" /><rect x={222} y={106} width={94} height={8} rx={2} fill="#fff" />
        <Shadow x={160} y={202} r={56} />
      </g>
    );
    if (i === 0) return (
      <g>{room}{jar}
        {p > 0.12 && p < 0.72 ? <Pour from={[204, 46]} to={[178, lerp(196, 186, pour)]} p={p} w={5} /> : null}
        <g transform={`rotate(${-58 * Math.sin(part(p, 0, 0.84) * Math.PI) ** 0.5} 214 40)`}><Lit d="M212,34 L218,86 H250 L256,34 Z" c="#cfe6f5" stroke="#7fa8c4" opacity={0.95} /><path d="M255,44 q16,4 12,22 q-3,10 -14,10" stroke="#7fa8c4" strokeWidth="4" fill="none" /></g>
        {rim}
        <Tx x={100} y={26} s={t("kitchen paper inside", "ներսում՝ խոհանոցային թուղթ", "внутри — бумажное полотенце")} lang={lang} size={9.5} />
        <Arrow d="M88,32 C84,54 92,76 108,90" c="#64748b" />
      </g>
    );
    if (i === 1) {
      const by = lerp(24, 126, k);
      return (
        <g>{room}{jar}
          <Bean x={186} y={128} rot={14} />
          <Bean x={134} y={by} rot={-8} />
          <FlatHand x={118} y={by - 30} rot={62} s={0.95} arm={60} />
          {rim}
        </g>
      );
    }
    const swell = i === 2 ? k : 1;
    const root = i < 3 ? 0 : i === 3 ? k * 46 : i === 4 ? 46 + k * 10 : 56;
    const shoot = i < 4 ? 0 : i === 4 ? k * 60 : 60 + k * 32;
    const leaf = i < 5 ? 0 : k;
    return (
      <g>{room}
        <Glass x={160} y={200} w={104} h={148} fill={0.1} c="rgba(125,200,240,0.65)">{paper}</Glass>
        <Sprout x={134} y={126} swell={swell} root={root} shoot={shoot} leaf={leaf} p={p} />
        <Sprout x={186} y={128} swell={swell * 0.9} root={root * 0.8} shoot={shoot * 0.72} leaf={leaf * 0.7} p={p + 0.4} />
        {rim}
        {i === 2 ? <g>{[0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <g key={j} opacity={Math.sin(f * Math.PI)}><Drop x={lerp(160, 146, f)} y={120 + j * 8} s={3} /></g>; })}</g> : null}
        {i === 3 ? <g><Tx x={262} y={156} s={t("root:|down", "արմատ՝|ներքև", "корень:|вниз")} lang={lang} fill="#7a4a12" size={11} /><Arrow d="M228,140 V172" c="#a16207" /></g> : null}
        {i === 4 ? <g><Tx x={262} y={140} s={t("shoot:|up", "ցողուն՝|վեր", "росток:|вверх")} lang={lang} fill="#15803d" size={11} /><Arrow d="M228,156 V122" c={GREEN} /></g> : null}
        {i === 5 ? <Pill x={268} y={150} s={t("plant it!", "տնկի՛ր", "сажай!")} lang={lang} w={70} size={10} fill="#dcfce7" stroke={GREEN} color="#15803d" /> : null}
      </g>
    );
  },
};
/* ---------------- grade 2: tying shoelaces ---------------- */

type Knot = { x: number; y: number; t: number; s?: number };
/**
 * One rope of a half knot, cut where it changes from under to over. `m` = 1 comes from the left, -1 from the right;
 * `v` = 1 when the rope comes in below the knot, -1 above. Two halves (v = 1 and -1) make a reef knot.
 */
const strand = ({ x, y, t: tight, s = 1 }: Knot, m: 1 | -1, v: 1 | -1, from?: Pt) => {
  const [a, o, e, b] = [[14, 6], [34, 17], [44, 22], [24, 14]].map(([loose, fast]) => lerp(loose, fast, tight) * s);
  const at = (q: number, r: number) => `${(x + m * q).toFixed(1)},${(y + v * r).toFixed(1)}`;
  const S = (u: number) => at(e * (u ** 3 - (1 - u) ** 3), a * (1 - u) ** 2 * (1 + 2 * u) + o * u * u * (3 - 2 * u));
  const run = (f: number, g: number) => Array.from({ length: 7 }, (_, j) => S(lerp(f, g, j / 6))).join(" L");
  const start = from ? `M${from[0]},${from[1]} Q${at(-e * 1.6, a)} ${at(-e, a)}` : `M${at(-150, a)} L${at(-e, a)}`;
  return {
    lead: `${start} L${run(0, 0.32)}`,
    mid: `M${run(0.32, 0.68)}`,
    end: `M${run(0.68, 1)} C${at(e + b / 2, o)} ${at(e + b * 0.75, o / 2)} ${at(e + b * 0.75, 0)}`,
    /** the free end after the knot, bending away from it */
    out: (to: Pt) => `M${at(e + b * 0.75, 0)} C${at(e + b * 0.75, -o)} ${to[0]},${to[1] + v * 34 * s} ${to[0]},${to[1]}`,
  };
};

const LACE_A = "#d62f4b", LACE_B = "#2f62d6";
const Shoe = () => (
  <g>
    <rect width={320} height={220} fill="#d8c3a0" /><path d="M0,44 H320 M0,110 H320 M0,176 H320" stroke="#b99b6d" strokeWidth="1.2" />
    <ellipse cx={164} cy={120} rx={104} ry={124} fill="url(#lit-shadow)" />
    <Lit d="M160,-40 C222,-40 246,20 244,96 C243,160 234,210 226,240 H94 C86,210 77,160 76,96 C74,20 98,-40 160,-40 Z" c="#f3f4f6" />
    <Lit d="M160,-34 C216,-34 238,22 236,96 C235,160 226,210 218,240 H102 C94,210 85,160 84,96 C82,22 104,-34 160,-34 Z" c="#4b8f8c" />
    <path d="M122,150 L118,20 Q160,0 202,20 L198,150 Q196,200 190,240 H130 Q124,200 122,150 Z" fill="#2f6b69" />
    <Lit d="M130,8 Q160,-4 190,8 L192,150 Q160,166 128,150 Z" c="#e8eef0" />
    <Lit d="M132,166 Q160,176 188,166 L192,240 H128 Z" c="#f3e3d0" lit="rod" />
    {[18, 44, 70, 96].map((y, r) => (
      <g key={y}>
        {r < 3 ? <g strokeWidth="6" strokeLinecap="round"><path d={`M196,${y} L126,${y + 26}`} stroke={LACE_B} /><path d={`M124,${y} L194,${y + 26}`} stroke="#0f172a" strokeWidth="7.5" opacity="0.2" /><path d={`M124,${y} L194,${y + 26}`} stroke={LACE_A} /></g> : null}
        {[124, 196].map((x) => <circle key={x} cx={x} cy={y} r={4.4} fill="none" stroke="#d1d5db" strokeWidth="2.2" />)}
      </g>
    ))}
  </g>
);

const shoelaces: Mech = {
  title: t("Tying a bow", "Կոշիկի կապերը կապելը", "Завязываем бантик"),
  hint: t("One lace is red and one is blue, so you can see which one moves.", "Մի կապը կարմիր է, մյուսը՝ կապույտ, որ տեսնես, թե որն է շարժվում։", "Один шнурок красный, другой синий, чтобы было видно, какой двигается."),
  caps: [
    t("Hold one lace in each hand and cross them to make an X.", "Ամեն ձեռքում մեկական կապ բռնի՛ր և խաչի՛ր դրանք՝ X տառի պես։", "Возьми по шнурку в каждую руку и скрести их буквой X."),
    t("Tuck the top lace under the other one and through the hole. Pull both ends tight.", "Վերևի կապը մտցրո՛ւ մյուսի տակով անցքի միջով։ Երկու ծայրերն էլ ամուր քաշի՛ր։", "Просунь верхний шнурок под другой, в дырочку. Затяни оба конца."),
    t("Make a loop with the red lace, like a bunny ear. Hold it with your fingers.", "Կարմիր կապով օղակ սարքի՛ր՝ նապաստակի ականջի պես։ Մատներով պահի՛ր այն։", "Сделай из красного шнурка петлю, как ушко зайчика. Придержи её пальцами."),
    t("Wrap the blue lace once around the bunny ear.", "Կապույտ կապը մեկ անգամ փաթաթի՛ր նապաստակի ականջի շուրջը։", "Оберни синий шнурок один раз вокруг ушка."),
    t("Push the blue lace through the little hole to make a second ear.", "Կապույտ կապը հրի՛ր փոքրիկ անցքի միջով, որ երկրորդ ականջը ստացվի։", "Протолкни синий шнурок в маленькую дырочку, чтобы получилось второе ушко."),
    t("Hold both ears and pull them apart. A bow!", "Բռնի՛ր երկու ականջներն էլ և քաշի՛ր դեպի կողքեր։ Ահա և հանգույցը։", "Возьмись за оба ушка и потяни в стороны. Бантик готов!"),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const A: Pt = [124, 98], B: Pt = [196, 98], c: Pt = [160, 134];
    /** one bow loop; size grows from the knot */
    const ear = (side: -1 | 1, size: number) => `M${c[0]},${c[1]} C${c[0] + side * 34 * size},${c[1] - 48 * size} ${c[0] + side * 112 * size},${c[1] - 40 * size} ${c[0] + side * 100 * size},${c[1] - 2 * size} C${c[0] + side * 92 * size},${c[1] + 28 * size} ${c[0] + side * 36 * size},${c[1] + 14 * size} ${c[0]},${c[1]}`;
    const tail = (side: -1 | 1) => `M${c[0]},${c[1]} C${c[0] + side * 12},${c[1] + 24} ${c[0] + side * 34},${c[1] + 40} ${c[0] + side * 40},${c[1] + 78}`;
    const tie = (tight: number, free: number) => {
      const q: Knot = { x: c[0], y: c[1] - 8, t: tight, s: 0.8 }, a = strand(q, 1, -1, A), b = strand(q, -1, -1, B);
      return [
        { c: LACE_A, parts: [{ d: a.lead, z: 1 }, { d: a.mid, z: 1, k: part(free, 0, 0.4) }, { d: a.end, z: 1, k: part(free, 0.4, 0.7) }, { d: a.out([lerp(216, 236, tight), 204]), z: 1, k: part(free, 0.7, 1) }] },
        { c: LACE_B, parts: [{ d: b.lead, z: 0 }, { d: b.mid, z: 2 }, { d: b.end, z: 0 }, { d: b.out([lerp(104, 84, tight), 204]), z: 0 }] },
      ];
    };
    const base = [{ c: LACE_A, parts: [{ d: `M${A} Q140,122 ${c}`, z: 0 }] }, { c: LACE_B, parts: [{ d: `M${B} Q180,122 ${c}`, z: 0 }] }];
    const band = <g transform={`translate(${c[0]},${c[1]}) rotate(12)`}><Lit d="M-9,-8 H9 Q12,0 9,8 H-9 Q-12,0 -9,-8 Z" c={LACE_B} lit="bar" stroke="#1e3a8a" /><path d="M-3,-8 q2,8 0,16 M4,-8 q2,8 0,16" stroke="#1e3a8a" strokeWidth="0.9" fill="none" opacity="0.6" /></g>;
    if (i === 0) {
      const ax = lerp(104, 226, k), bx = lerp(216, 94, k);
      return (
        <g><Shoe />
          <Ropes w={6} list={[{ c: LACE_B, parts: [{ d: `M${B} C${lerp(204, 180, k)},126 ${lerp(214, 130, k)},140 ${bx},186`, z: 0 }] }, { c: LACE_A, parts: [{ d: `M${A} C${lerp(116, 140, k)},126 ${lerp(106, 190, k)},140 ${ax},186`, z: 1 }] }]} />
          <Grip x={ax} y={190} rot={32} s={0.72} arm={60} /><Grip x={bx} y={190} rot={-32} s={0.72} flip arm={60} />
        </g>
      );
    }
    if (i === 1) {
      const pull = part(k, 0.6, 1);
      return (
        <g><Shoe /><Ropes w={6} list={tie(pull, part(k, 0, 0.6))} />
          {pull > 0 ? <g><Arrow d="M244,196 l26,14" c={LACE_A} w={3} dash={false} /><Arrow d="M76,196 l-26,14" c={LACE_B} w={3} dash={false} /></g> : <Arrow d="M196,150 C184,170 164,166 162,146" c={LACE_A} />}
        </g>
      );
    }
    const over = `M${c[0] - 4},${c[1] - 4} C${c[0]},${c[1] - 56} ${c[0] + 38},${c[1] - 62} ${c[0] + 38},${c[1] - 20} C${c[0] + 38},${c[1]} ${c[0] + 38},${c[1] + 10} ${c[0] + 34},${c[1] + 24}`;
    const under = `M${c[0] + 34},${c[1] + 24} C${c[0] + 26},${c[1] + 44} ${c[0] - 4},${c[1] + 24} ${c[0] - 40},${c[1] + 66}`;
    if (i === 2) return (
      <g><Shoe />
        <Ropes w={6} list={[...base, { c: LACE_B, parts: [{ d: tail(-1), z: 0 }] }, { c: LACE_A, parts: [{ d: ear(1, Math.max(0.05, k)), z: 1 }, { d: tail(1), z: 0 }] }]} />{band}
        <Grip x={lerp(170, 206, k)} y={lerp(140, 128, k)} rot={-74} s={0.6} arm={60} flip />
        <Pill x={256} y={52} s={t("bunny ear", "նապաստակի ականջ", "ушко зайчика")} lang={lang} size={9.5} fill="#fff1f2" stroke={LACE_A} color="#9f1239" />
      </g>
    );
    if (i === 3) return (
      <g><Shoe />
        <Ropes w={6} list={[...base, { c: LACE_A, parts: [{ d: ear(1, 1), z: 1 }, { d: tail(1), z: 0 }] }, { c: LACE_B, parts: [{ d: over, z: 2, k: part(k, 0, 0.6) }, { d: under, z: 0, k: part(k, 0.6, 1) }] }]} />{band}
        <Arrow d="M136,112 C142,66 190,56 212,86" c={LACE_B} />
      </g>
    );
    const pull = i === 5 ? k : 0, size = lerp(1, 1.12, pull);
    return (
      <g><Shoe />
        <Ropes w={6} list={[...base, { c: LACE_A, parts: [{ d: ear(1, size), z: 1 }, { d: tail(1), z: 0 }] }, { c: LACE_B, parts: [{ d: ear(-1, i === 4 ? Math.max(0.05, k) : size), z: 1 }, { d: tail(-1), z: 0 }] }]} />
        <g transform={`translate(${c[0]},${c[1]}) scale(${lerp(1.3, 1, i === 5 ? k : 0)}) translate(${-c[0]},${-c[1]})`}>{band}</g>
        {i === 4 ? <circle cx={c[0]} cy={c[1]} r={17} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 4" /> : (
          <g>
            <Grip x={c[0] + 78 * size} y={c[1] - 6} rot={-80} s={0.6} arm={60} flip /><Grip x={c[0] - 78 * size} y={c[1] - 6} rot={80} s={0.6} arm={60} />
            <Mark x={160} y={36} ok r={13} />
          </g>
        )}
      </g>
    );
  },
};

/* ---------------- grade 2: crossing the road ---------------- */

const Road = ({ lang, man }: { lang: "en" | "hy" | "ru"; man?: "green" | "red" }) => (
  <g>
    <rect width={320} height={220} fill="#575e68" />
    {[0, 172].map((y) => (
      <g key={y}>
        <rect y={y} width={320} height={48} fill="#d9d4cb" />
        <path d={`M0,${y + 16} H320 M0,${y + 32} H320 ${Array.from({ length: 10 }, (_, j) => `M${j * 34 + 8},${y} V${y + 48}`).join(" ")}`} stroke="#bdb6a8" strokeWidth="0.9" />
        <rect y={y ? 170 : 46} width={320} height={4} fill="#a8a29a" />
      </g>
    ))}
    <path d="M0,110 H126 M194,110 H320" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="16 10" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={134} y={55 + k * 19.4} width={52} height={10} fill="#f4f6f8" />)}
    <path d="M124,113 V168 M196,52 V107" stroke="#f8fafc" strokeWidth="3.5" />
    {man ? (
      <g transform="translate(206,4)">
        <Block x={0} y={0} w={19} h={38} color="#1f2937" rx={4} />
        <circle cx={9.5} cy={10} r={7} fill={man === "red" ? "#ef4444" : "#3b1414"} /><circle cx={9.5} cy={28} r={7} fill={man === "green" ? "#22c55e" : "#0f2f1b"} />
        <path d="M9.5,6 v5 M9.5,11 l-1.6,4 M9.5,11 l1.6,4 M7.4,8 h4.2" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity={man === "red" ? 1 : 0.15} />
        <path d="M9.5,24 v5 M9.5,29 l-3,4 M9.5,29 l3,4 M6.6,27.6 l5.8,-2" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity={man === "green" ? 1 : 0.15} />
      </g>
    ) : null}
    <Tx x={34} y={27} s={t("pavement", "մայթ", "тротуар")} lang={lang} size={9} fill="#57534e" />
  </g>
);

/** A car seen from above, moving along x (dir 1 = to the right). */
const Car = ({ x, y, dir, color, brake }: { x: number; y: number; dir: 1 | -1; color: string; brake?: boolean }) => (
  <g transform={`translate(${x},${y}) scale(${dir * 1.15},1.15)`}>
    <ellipse cx={2} cy={4} rx={36} ry={17} fill="url(#lit-shadow)" />
    {[-18, 17].map((wx) => [-14.5, 12.5].map((wy) => <rect key={`${wx}${wy}`} x={wx - 4} y={wy} width={8} height={3} rx={1} fill="#111827" />))}
    <Lit d="M-29,-9 Q-29,-14 -22,-14 H18 Q29,-13 30,-6 V6 Q29,13 18,14 H-22 Q-29,14 -29,9 Z" c={color} />
    <path d="M10,-11 Q15,0 10,11 L3,8.6 Q6,0 3,-8.6 Z M-21,-10 Q-24,0 -21,10 L-15,8 Q-17,0 -15,-8 Z" fill="#1e293b" opacity="0.85" />
    <path d="M1,-12.4 H-13 L-11,-10 H0 Z M1,12.4 H-13 L-11,10 H0 Z" fill="#1e293b" opacity="0.75" />
    <path d="M28,-10 l2,4 M28,10 l2,-4" stroke="#fef9c3" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M-28.6,-10 v5 M-28.6,10 v-5" stroke={brake ? "#ff3b3b" : "#7f1d1d"} strokeWidth="2.6" strokeLinecap="round" />
  </g>
);

/** The child from above with a school bag; `look` turns the head and shows what is in view, `walk` moves the feet. */
const KidTop = ({ x, y, look, walk }: { x: number; y: number; look?: "left" | "right"; walk?: number }) => {
  const side = look === "left" ? -1 : 1, st = walk === undefined ? 0 : Math.sin(walk / 5) * 6;
  return (
    <g>
      {look ? <path d={`M${x},${y} L${x + side * 150},${y - 104} L${x + side * 150},${y - 6} Z`} fill="#fde047" opacity="0.32" /> : null}
      <ellipse cx={x + 2} cy={y + 4} rx={17} ry={12} fill="url(#lit-shadow)" />
      <ellipse cx={x - 5} cy={y - st} rx={3.2} ry={6} fill="#1f2937" /><ellipse cx={x + 5} cy={y + st} rx={3.2} ry={6} fill="#1f2937" />
      <Lit d={`${bone([x - 12, y], [x - 13, y + st - 3], 3.6, 2.6)} ${bone([x + 12, y], [x + 13, y - st - 3], 3.6, 2.6)}`} c="#4f8fe0" />
      <Lit d={`M${x - 13},${y - 5} Q${x},${y - 9} ${x + 13},${y - 5} Q${x + 17},${y} ${x + 13},${y + 5} Q${x},${y + 8} ${x - 13},${y + 5} Q${x - 17},${y} ${x - 13},${y - 5} Z`} c="#4f8fe0" />
      <Block x={x - 9} y={y + 3} w={18} h={9} rx={3} color="#e0662f" />
      <g transform={`rotate(${look ? side * 70 : 0} ${x} ${y})`}><path d={`M${x - 1.8},${y - 7} l1.8,-2.6 l1.8,2.6 Z`} fill={SKIN_D} /><Ball x={x} y={y} r={7.4} color="#5b3a21" /></g>
    </g>
  );
};

const crossroad: Mech = {
  title: t("Crossing the road", "Ճանապարհն անցնելը", "Переходим дорогу"),
  hint: t("A view from above. In Armenia and Russia cars drive on the right, so the nearest cars come from your left.", "Տեսքը վերևից։ Հայաստանում և Ռուսաստանում մեքենաներն երթևեկում են աջ կողմով, այնպես որ ամենամոտ մեքենաները գալիս են քո ձախից։", "Вид сверху. В Армении и России машины ездят по правой стороне, поэтому ближние машины едут слева от тебя."),
  caps: [
    t("Find a safe place to cross: a zebra crossing or a crossing with lights.", "Գտի՛ր անցնելու ապահով տեղ՝ «զեբր» կամ լուսացույցով անցում։", "Найди безопасное место для перехода: «зебру» или переход со светофором."),
    t("Stop at the edge of the pavement. Don't step onto the road yet.", "Կանգնի՛ր մայթի եզրին։ Դեռ մի՛ իջիր ճանապարհին։", "Остановись у края тротуара. На дорогу пока не выходи."),
    t("Look left: the nearest cars come from there. Wait until they stop or the road is clear.", "Նայի՛ր ձախ․ ամենամոտ մեքենաները գալիս են այնտեղից։ Սպասի՛ր, մինչև կանգնեն կամ ճանապարհն ազատվի։", "Посмотри налево: ближние машины едут оттуда. Подожди, пока они остановятся или дорога освободится."),
    t("Look right. Are the cars on the far side stopping too?", "Նայի՛ր աջ։ Հեռու կողմի մեքենաները նույնպե՞ս կանգնում են։", "Посмотри направо. Машины на дальней стороне тоже останавливаются?"),
    t("Look left again and listen. Only when nothing is coming, or every car has stopped, start to cross.", "Նորից նայի՛ր ձախ և ականջ դի՛ր։ Միայն երբ ոչինչ չի գալիս, կամ բոլոր մեքենաները կանգնել են, սկսի՛ր անցնել։", "Ещё раз посмотри налево и прислушайся. Только когда никто не едет или все машины остановились, начинай переходить."),
    t("Walk straight across, don't run, and keep looking both ways.", "Անցի՛ր ուղիղ, մի՛ վազիր և շարունակի՛ր նայել երկու կողմերը։", "Иди прямо, не беги и продолжай смотреть по сторонам."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const stop = (q: number) => 1 - (1 - Math.min(1, q / 0.6)) ** 2;
    const near = <Car x={86} y={140} dir={1} color="#e2762d" brake />, away = <Car x={236} y={80} dir={-1} color="#7a5fc9" brake />;
    if (i === 0) return (
      <g>
        <Road lang={lang} man="red" />
        <rect x={128} y={50} width={64} height={120} rx={3} fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="8 5" strokeDashoffset={-p * 26} />
        <g transform={`rotate(90 ${lerp(30, 160, k)} 200)`}><KidTop x={lerp(30, 160, k)} y={200} walk={k < 1 ? k * 130 : undefined} /></g>
        <Pill x={62} y={142} s={t("zebra crossing", "«զեբր»", "«зебра»")} lang={lang} w={90} size={9.5} fill="#dcfce7" stroke={GREEN} color="#15803d" />
      </g>
    );
    if (i === 1) return (
      <g>
        <Road lang={lang} man="red" />
        <Car x={lerp(-60, 390, p)} y={140} dir={1} color="#e2762d" /><Car x={lerp(400, -60, cyc(p, 0.4))} y={80} dir={-1} color="#4c9a6a" />
        <KidTop x={160} y={lerp(206, 190, k)} walk={k < 1 ? k * 16 : undefined} />
        <Pill x={250} y={200} s={t("STOP", "ԿԱՆԳ", "СТОП")} lang={lang} w={64} fill="#fee2e2" stroke={RED} color={RED} size={11} />
      </g>
    );
    if (i === 2) return (
      <g>
        <Road lang={lang} man="green" /><Car x={lerp(-50, 86, stop(p))} y={140} dir={1} color="#e2762d" brake />
        <KidTop x={160} y={190} look="left" />
        <Tx x={62} y={202} s={t("look LEFT", "նայի՛ր ՁԱԽ", "смотри НАЛЕВО")} lang={lang} size={12} fill="#854d0e" />
      </g>
    );
    if (i === 3) return (
      <g>
        <Road lang={lang} man="green" />{near}<Car x={lerp(370, 236, stop(p))} y={80} dir={-1} color="#7a5fc9" brake />
        <KidTop x={160} y={190} look="right" />
        <Tx x={256} y={202} s={t("look RIGHT", "նայի՛ր ԱՋ", "смотри НАПРАВО")} lang={lang} size={12} fill="#854d0e" />
      </g>
    );
    if (i === 4) return (
      <g>
        <Road lang={lang} man="green" />{near}{away}
        <KidTop x={160} y={190} look="left" />
        {[0, 1, 2].map((r) => { const f = cyc(p * 2, -r / 3); return <path key={r} d={`M${180 + (1 - f) * 22},${180} a14,14 0 0 1 0,20`} stroke="#0284c7" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity={Math.sin(f * Math.PI)} />; })}
        <Tx x={62} y={196} s={t("left again,|listen", "նորից ձախ,|ականջ դի՛ր", "снова налево,|слушай")} lang={lang} size={11} fill="#854d0e" />
      </g>
    );
    const go = Math.min(1, p / 0.88);
    return (
      <g>
        <Road lang={lang} man="green" />{near}{away}
        <KidTop x={160} y={lerp(190, 26, go)} walk={go < 1 ? go * 164 : undefined} look={cyc(p * 2) < 0.5 ? "left" : "right"} />
        <Arrow d="M204,166 V60" c="#22c55e" w={3} />
      </g>
    );
  },
};

/* ---------------- grade 2: butter in a jar ---------------- */

const Lid = ({ x = 160, y = 62, w = 92 }: { x?: number; y?: number; w?: number }) => <g><Block x={x - w / 2} y={y - 6} w={w} h={16} rx={3} color="#d64545" lit="bar" /><path d={Array.from({ length: 12 }, (_, j) => `M${x - w / 2 + 5 + (j * (w - 10)) / 11},${y - 3} v10`).join(" ")} stroke="#7f1d1d" strokeWidth="1" opacity="0.5" /></g>;
const Butter = ({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><Lit d="M-26,2 C-28,-8 -18,-16 -8,-14 C0,-20 14,-17 18,-11 C28,-9 29,5 21,10 C12,17 -2,15 -10,14 C-20,16 -26,10 -26,2 Z" c="#f7d95c" lit="ball" /></g>;

const butterjar: Mech = {
  title: t("Making butter in a jar", "Կարագ տարայի մեջ", "Масло в банке"),
  hint: t("Use cream with at least 30% fat, cold from the fridge. A plastic jar with a tight lid is safest.", "Վերցրու առնվազն 30% յուղայնությամբ սերուցք՝ սառնարանից հենց նոր հանած։ Ամուր կափարիչով պլաստիկ տարան ամենաապահովն է։", "Возьми сливки жирностью не меньше 30%, холодные, из холодильника. Безопаснее всего пластиковая банка с плотной крышкой."),
  caps: [
    t("Pour cold cream into the jar until it is half full. Leave room for shaking!", "Սառը սերուցքը լցրու տարայի մեջ մինչև կեսը։ Թափահարելու համար տեղ թող։", "Налей холодные сливки в банку до половины. Оставь место, чтобы трясти!"),
    t("Close the lid tightly and shake, shake, shake. Take turns with a friend.", "Ամուր փակի՛ր կափարիչը և թափահարի՛ր, թափահարի՛ր։ Ընկերոջդ հետ հերթով արեք։", "Плотно закрой крышку и тряси, тряси, тряси. Можно по очереди с другом."),
    t("After about 5 minutes the sloshing stops: you have whipped cream.", "Մոտ 5 րոպե հետո շլշոցը դադարում է․ ստացվել է հարած սերուցք։", "Минут через 5 бульканье прекращается: получились взбитые сливки."),
    t("Keep shaking! Suddenly it sloshes again: a yellow lump of butter swims in a thin liquid called buttermilk.", "Շարունակի՛ր թափահարել։ Հանկարծ նորից շլշոց է լսվում․ դեղին կարագի կտորը լողում է բարակ հեղուկի՝ թանի մեջ։", "Тряси дальше! Вдруг снова булькает: жёлтый комок масла плавает в жидкости, которая называется пахтой."),
    t("Pour off the buttermilk (you can drink it!) and rinse the butter in very cold water.", "Թանը թափի՛ր մի բաժակի մեջ (այն կարելի է խմել) և կարագը լվա՛ սառը ջրով։", "Слей пахту (её можно выпить!) и промой масло в очень холодной воде."),
    t("Squeeze out the water, add a pinch of salt if you like, and spread it on bread.", "Կարագից քամի՛ր ջուրը, ցանկության դեպքում մի պտղունց աղ ավելացրու և քսի՛ր հացին։", "Отожми воду, по желанию добавь щепотку соли и намажь на хлеб."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const CREAM = "#fdf6e3", WHEY = "#f3efda";
    const desk = <g><Desk y={176} wall="#f4efe6" /><Shadow x={160} y={194} r={46} /></g>;
    if (i === 0) {
      const f = part(p, 0.12, 0.7), tilt = -100 * Math.sin(part(p, 0, 0.82) * Math.PI) ** 0.4;
      return (
        <g>{desk}
          <Glass x={160} y={192} w={86} h={124} fill={0.5 * f} c={CREAM} />
          {p > 0.1 && p < 0.74 ? <Pour from={[204, 42]} to={[168, 192 - 62 * f]} p={p} c={CREAM} w={7} /> : null}
          <g transform={`rotate(${tilt} 206 40)`}>
            <Lit d="M206,40 L212,28 H248 L254,40 V104 H206 Z" c="#f8fafc" stroke="#94a3b8" /><path d="M206,58 H254 V88 H206 Z" fill="#3b82d6" />
            <Tx x={230} y={77} s={t("cream", "սերուցք", "сливки")} lang={lang} size={9.5} fill="#fff" />
          </g>
          <path d="M112,130 H120 M112,130 H104" stroke={RED} strokeWidth="2" /><Tx x={62} y={133} s={t("half full", "մինչև կեսը", "до половины")} lang={lang} size={10} fill="#475569" />
          <g transform="translate(-86,122)"><Lid /></g>
        </g>
      );
    }
    if (i === 1 || i === 2 || i === 3) {
      const T = Math.PI * 2, a = p * T * 6, up = Math.sin(a) * (i === 2 ? 5 : 11), slosh = i === 2 ? 0 : Math.sin(a - 0.8);
      return (
        <g>{desk}
          <g transform={`translate(0,${up - 10})`}>
            <Glass x={160} y={186} w={86} h={124} fill={i === 1 ? 0.5 : i === 3 ? 0.36 : 0} c={i === 3 ? WHEY : CREAM} slope={i === 2 ? 0 : slosh * 9}>
              {i === 2 ? <Lit d="M117,92 Q124,78 134,86 Q144,74 154,86 Q166,76 176,87 Q190,76 203,94 V176 Q203,186 193,186 H127 Q117,186 117,176 Z" c="#fffaf0" stroke="#e8dcc0" /> : null}
              {i === 3 ? <Butter x={160 + Math.sin(a - 1.4) * 10} y={150 - Math.sin(a - 0.6) * 7} rot={slosh * 14} /> : null}
              {i === 1 ? [0, 1, 2, 3, 4].map((j) => <circle key={j} cx={128 + j * 15} cy={120 - Math.max(0, Math.sin(a - 0.8 + j)) * 20} r={2.4} fill={CREAM} stroke="#e8dcc0" strokeWidth="0.5" />) : null}
            </Glass>
            <Lid y={64} />
            <Grip x={112} y={140} rot={62} s={1.15} arm={80} /><Grip x={208} y={140} rot={-62} s={1.15} arm={80} flip />
          </g>
          {i === 1 ? <Tx x={160} y={24} s={t("shake!", "թափահարի՛ր", "тряси!")} lang={lang} size={15} fill="#6d28d9" w={900} /> : null}
          {i === 2 ? <g><Tx x={160} y={24} s={t("whipped cream", "հարած սերուցք", "взбитые сливки")} lang={lang} size={13} /><Dial x={282} y={50} r={24} f={5 / 60} c="#f59e0b" /><Tx x={282} y={88} s={t("5 min", "5 րոպե", "5 мин")} lang={lang} size={10} /></g> : null}
          {i === 3 ? <g><Pill x={272} y={48} s={t("butter", "կարագ", "масло")} lang={lang} w={60} size={10} fill="#fef3b0" stroke="#ca8a04" /><Pill x={272} y={78} s={t("buttermilk", "թան", "пахта")} lang={lang} w={70} size={10} fill="#fffef6" stroke="#94a3b8" /></g> : null}
        </g>
      );
    }
    if (i === 4) {
      const tilt = lerp(0, 66, part(p, 0, 0.6)), pivot: Pt = [172, 122], lip = turn([173, 66], pivot, tilt), left = Math.min(0.36, 1 - (43 / 124) * Math.tan((tilt * Math.PI) / 180));
      const got = part(p, 0.42, 0.68);
      return (
        <g>{desk}
          <Glass x={130} y={186} w={86} h={120} tilt={tilt} pivot={pivot} fill={0.36 * (1 - got * 0.9)} c={WHEY}><Butter x={134} y={166} rot={-10} /></Glass>
          <Glass x={258} y={206} w={52} h={70} rx={6} fill={0.62 * got} c={WHEY} />
          {left < 0.36 && got < 1 ? <Pour from={lip} to={[256, 200 - 44 * got]} p={p} c={WHEY} w={6} /> : null}
          <Tx x={270} y={128} s={t("buttermilk", "թան", "пахта")} lang={lang} size={10.5} />
        </g>
      );
    }
    const x = lerp(104, 214, k);
    return (
      <g><Desk y={96} wall="#f4efe6" />
        <ellipse cx={160} cy={162} rx={130} ry={46} fill="#f8fafc" /><ellipse cx={160} cy={162} rx={130} ry={46} fill="url(#lit-face)" /><ellipse cx={160} cy={160} rx={106} ry={35} fill="#e8edf2" />
        <Lit d="M78,158 C70,138 92,124 112,130 C140,120 184,120 210,130 C234,124 252,140 242,160 C240,180 226,188 206,184 C180,192 136,192 112,184 C92,188 80,176 78,158 Z" c="#a8642c" />
        <Lit d="M84,154 C78,140 96,130 114,136 C142,126 182,126 208,136 C228,130 244,142 236,156 C234,172 222,178 204,174 C180,182 138,182 114,174 C96,178 86,168 84,154 Z" c="#f3d9a8" />
        {[[120, 150], [150, 164], [186, 146], [212, 160], [140, 142], [176, 168], [100, 156]].map(([a, b]) => <ellipse key={a} cx={a} cy={b} rx={3} ry={1.8} fill="#d9b679" />)}
        <path d={`M104,154 Q${lerp(104, 130, k)},142 ${lerp(104, 160, k)},154 T${x},152`} stroke="#fbe27a" strokeWidth="24" strokeLinecap="round" fill="none" /><path d={`M106,148 Q${lerp(106, 130, k)},138 ${lerp(106, 160, k)},149 T${x},147`} stroke="#fff6c4" strokeWidth="4" strokeLinecap="round" fill="none" />
        <g transform={`translate(${x},150) rotate(-28)`}><Lit d="M-4,-7 H64 V6 H4 Q-8,4 -4,-7 Z" c="#cbd5e1" stroke="#7b8a9b" /><Block x={62} y={-6} w={64} h={12} rx={5} color="#3b3330" lit="bar" /><Grip x={92} y={4} rot={10} s={0.95} arm={70} /></g>
        <Mark x={46} y={48} ok r={13} />
      </g>
    );
  },
};

/* ---------------- grade 3: finding north with a shadow stick ---------------- */

const shadowstick: Mech = {
  title: t("The shadow stick", "Ստվերի ձող", "Палка и тень"),
  hint: t("On a sunny day, with a stick about as long as your arm. In Armenia and Russia this shows north.", "Արևոտ օրով, մոտավորապես ձեռքիդ երկարությամբ ձողով։ Հայաստանում և Ռուսաստանում այսպես գտնում ենք հյուսիսը։", "В солнечный день, с палкой длиной примерно с твою руку. В Армении и России так находят север."),
  w: 320,
  h: 220,
  caps: [
    t("Push a straight stick into flat, sunny ground so it stands upright.", "Ուղիղ ձողը խրի՛ր հարթ, արևոտ գետնի մեջ, որ ուղղաձիգ կանգնի։", "Воткни прямую палку в ровную солнечную землю, чтобы она стояла вертикально."),
    t("Put a small stone on the tip of the shadow. This first mark is West.", "Ստվերի ծայրին փոքր քար դի՛ր։ Այս առաջին նշանն Արևմուտքն է։", "Положи камешек на кончик тени. Эта первая метка — запад."),
    t("Wait 15–20 minutes. The Sun moves across the sky and the shadow turns.", "Սպասի՛ր 15–20 րոպե։ Արևը շարժվում է երկնքով, և ստվերը պտտվում է։", "Подожди 15–20 минут. Солнце движется по небу, и тень поворачивается."),
    t("Put a second stone on the new tip of the shadow. This is East.", "Երկրորդ քարը դի՛ր ստվերի նոր ծայրին։ Սա Արևելքն է։", "Положи второй камешек на новый кончик тени. Это восток."),
    t("Draw a line from the first stone to the second: it runs from West to East.", "Գիծ քաշի՛ր առաջին քարից դեպի երկրորդը․ այն գնում է Արևմուտքից Արևելք։", "Проведи линию от первого камня ко второму: она идёт с запада на восток."),
    t("Stand with the first stone on your left and the second on your right. You are facing North!", "Կանգնի՛ր այնպես, որ առաջին քարը ձախդ լինի, իսկ երկրորդը՝ աջդ։ Դու նայում ես դեպի Հյուսիս։", "Встань так, чтобы первый камень был слева, а второй справа. Ты смотришь на север!"),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    // The picture looks south, so the Sun is in it: east is on the left and the shadow points north, towards us.
    const base: Pt = [166, 128], go = i < 2 ? 0 : i === 2 ? p : 1;
    const sun: Pt = [lerp(56, 128, go), lerp(40, 28, go)], tip: Pt = [lerp(252, 172, go), 186];
    const stone = (x: number, label: string, drop = 1) => (
      <g>
        <Shadow x={x} y={189} r={10 * drop} />
        <Lit d={`M${x - 10},${186 - (1 - drop * drop) * 60} q2,-9 11,-8 q10,0 9,8 q-1,6 -10,5 q-10,1 -10,-5 Z`} c="#8d8680" lit="ball" />
        <text x={x} y={208} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff" stroke="#14532d" strokeWidth="3" paintOrder="stroke">{label}</text>
      </g>
    );
    const W = lang === "hy" ? "Արմ" : lang === "ru" ? "З" : "W";
    const E = lang === "hy" ? "Արլ" : lang === "ru" ? "В" : "E";
    const drive = i === 0 ? lerp(-34, 0, k) : 0;
    return (
      <g>
        <Sky /><Sun x={sun[0]} y={sun[1]} p={p} />
        <path d="M0,86 Q60,60 130,80 T260,74 T330,84 V100 H0 Z" fill="#8fae8f" opacity="0.8" />
        <Ground y={84} />
        <Tx x={270} y={100} s={t("south", "հարավ", "юг")} lang={lang} size={9} fill="#14532d" />
        {i ? <path d={`M${base[0] - 3},${base[1]} L${tip[0] - 1.5},${tip[1]} L${tip[0] + 1.5},${tip[1]} L${base[0] + 3},${base[1]} Z`} fill="#0f2a14" opacity="0.5" /> : null}
        {i >= 4 ? <line x1={252} y1={187} x2={lerp(252, 60, i === 4 ? k : 1)} y2={187} stroke="#fde68a" strokeWidth="3.5" strokeDasharray="8 5" /> : null}
        {i >= 1 ? stone(252, W, i === 1 ? Math.min(1, p * 2.5) : 1) : null}
        {i >= 3 ? stone(172, E, i === 3 ? Math.min(1, p * 2.5) : 1) : null}
        <g transform={`translate(0,${drive})`}><Lit d={`M${base[0] - 3.4},${54} L${base[0] + 2.6},53 L${base[0] + 3.4},${base[1] - drive} H${base[0] - 3.4} Z`} c="#8a5a2b" lit="rod" /><path d={`M${base[0]},76 l7,-6`} stroke="#6b4526" strokeWidth="2.5" strokeLinecap="round" />{i === 0 ? <Grip x={base[0]} y={74} rot={-90} s={0.8} arm={120} flip /> : null}</g>
        <ellipse cx={base[0]} cy={base[1]} rx={9} ry={3} fill="#7a5a34" />
        {i === 2 ? <g><Dial x={36} y={160} r={26} f={p / 3} c="#fbbf24" /><Tx x={100} y={164} s={t(`${Math.round(p * 20)} min`, `${Math.round(p * 20)} րոպե`, `${Math.round(p * 20)} мин`)} lang={lang} size={14} fill="#fff" w={900} /></g> : null}
        {i === 5 ? (
          <g>
            <Kid x={212} y={194} s={1.5} arms={[56, 56]} />
            <Arrow d={`M212,198 V${lerp(200, 217, k)}`} c="#dc2626" w={4} dash={false} />
            <Pill x={110} y={210} s={t("North: towards us", "Հյուսիսը՝ դեպի մեզ", "Север — к нам")} lang={lang} w={70} size={9.5} fill="#fee2e2" stroke={RED} color={RED} />
          </g>
        ) : null}
      </g>
    );
  },
};

/* ---------------- grade 3: stopping a nosebleed ---------------- */

/** The seated patient, large; `pinch` closes the nose with thumb and finger. */
const Patient = ({ lean, pinch = 0, blood = 0, p, ghost, open }: { lean: number; pinch?: number; blood?: number; p: number; ghost?: boolean; open?: boolean }) => {
  const pose = { hip: [104, 196] as Pt, u: 2.35, kid: true, lean, nod: lean * 0.4 }, nose = faceAt(pose, [6.4, 1.7]);
  const hand: Pt = [lerp(150, nose[0] - 2, pinch), lerp(176, nose[1] + 23, pinch)];
  return (
    <g opacity={ghost ? 0.4 : 1}>
      <Side {...pose} feet={[[158, 246], [150, 246]]} hands={[hand, [150, 180]]} shirt="#4c9a6a" pants="#3b4a63" open={open} />
      {pinch > 0.9 ? <g><Lit d={bone([hand[0] + 1, hand[1] - 9], [nose[0] + 2.5, nose[1]], 2.6, 2.1)} c={SKIN} stroke={SKIN_D} sw={0.7} /><Lit d={bone([hand[0] + 3, hand[1] - 5], [nose[0] + 5, nose[1] + 3], 2.5, 2)} c={SKIN} stroke={SKIN_D} sw={0.7} /></g> : null}
      {blood > 0 ? (
        <g>
          <path d={`M${nose[0]},${nose[1] + 1.5} l0.6,4`} stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" />
          {ghost ? null : [0, 0.5].map((q) => { const f = cyc(p * 2, q); return <Drop key={q} x={nose[0] + 0.6} y={nose[1] + 7 + f * f * (182 - nose[1])} s={2.6} fill="#b91c1c" />; })}
        </g>
      ) : null}
    </g>
  );
};

const nosebleed: Mech = {
  title: t("Stopping a nosebleed", "Քթից արյունահոսությունը կանգնեցնելը", "Как остановить кровь из носа"),
  hint: t("Most nosebleeds are harmless and stop in 10 minutes if you do this.", "Քթից արյունահոսությունների մեծ մասն անվտանգ է և կանգնում է 10 րոպեում, եթե այսպես անես։", "Большинство носовых кровотечений неопасны и останавливаются за 10 минут, если сделать так."),
  caps: [
    t("Stay calm and sit down. Tell a grown-up.", "Հանգի՛ստ մնա և նստի՛ր։ Ասա՛ մեծահասակին։", "Не волнуйся и сядь. Скажи взрослому."),
    t("Lean forward, not back! Then the blood runs out, not down your throat.", "Թեքվի՛ր առաջ, ոչ թե հետ։ Այդպես արյունը դուրս է հոսում, ոչ թե կոկորդդ։", "Наклонись вперёд, а не назад! Тогда кровь вытекает наружу, а не в горло."),
    t("Pinch the soft part of your nose, just below the bony bump. Breathe through your mouth.", "Սեղմի՛ր քթիդ փափուկ մասը՝ ոսկրային մասից անմիջապես ներքև։ Շնչի՛ր բերանով։", "Зажми мягкую часть носа, чуть ниже косточки. Дыши ртом."),
    t("Keep pinching for 10 whole minutes. Don't peek!", "Սեղմած պահի՛ր ամբողջ 10 րոպե։ Մի՛ ստուգիր ընթացքում։", "Держи зажатым целых 10 минут. Не подглядывай!"),
    t("Let go slowly. Still bleeding? Pinch for 10 more minutes. After 20 minutes, get help.", "Դանդաղ բա՛ց թող։ Դեռ արյո՞ւն է գալիս։ Սեղմի՛ր ևս 10 րոպե։ 20 րոպեից հետո օգնություն կանչի՛ր։", "Отпусти медленно. Кровь ещё идёт? Зажми ещё на 10 минут. Через 20 минут зови на помощь."),
    t("Rest. Don't blow your nose or pick it for the rest of the day.", "Հանգստացի՛ր։ Այդ օրը մի՛ փչիր և մի՛ քչփորիր քիթդ։", "Отдохни. До конца дня не сморкайся и не ковыряй в носу."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const room = (
      <g>
        <Desk y={204} wall="#edf4f1" top="#cbb28d" />
        <Block x={56} y={82} w={12} h={138} color="#8a5a2b" rx={4} lit="rod" /><Block x={58} y={200} w={96} h={12} color="#8a5a2b" rx={4} />
      </g>
    );
    const bowl = <g><Shadow x={196} y={214} r={30} /><Lit d="M166,192 H228 Q226,214 210,216 H184 Q168,214 166,192 Z" c="#e2e8f0" stroke="#94a3b8" /></g>;
    if (i === 0) return (
      <g>{room}<Adult x={262} y={214} s={2.3} hands={[[lerp(238, 214, k), lerp(150, 118, k)], null]} mood="talk" /><Patient lean={lerp(-2, 4, k)} blood={1} p={p} /></g>
    );
    if (i === 1) return (
      <g>{room}{bowl}
        <Patient lean={-24} p={p} blood={1} ghost />
        <Patient lean={lerp(4, 24, k)} blood={1} p={p} />
        <Mark x={256} y={62} ok r={14} /><Tx x={256} y={94} s={t("forward", "առաջ", "вперёд")} lang={lang} fill={GREEN} size={12} />
        <Mark x={30} y={26} ok={false} r={12} /><Tx x={48} y={30} s={t("not back", "ոչ թե հետ", "не назад")} lang={lang} fill={RED} size={11} anchor="start" />
      </g>
    );
    if (i === 2) return (
      <g>{room}{bowl}<Patient lean={24} pinch={k} p={p} open />
        <Tx x={262} y={40} s={t("soft part|of the nose", "քթի|փափուկ մասը", "мягкая часть|носа")} lang={lang} size={11.5} />
        <Arrow d="M256,62 C246,88 216,106 182,116" c="#7c3aed" />
        {k > 0.95 ? [0, 0.5].map((q) => { const f = cyc(p * 2, q); return <path key={q} d={`M${180 + f * 24},${140 + f * 8} q6,3 12,1`} stroke="#60a5fa" strokeWidth="2" fill="none" strokeLinecap="round" opacity={1 - f} />; }) : null}
      </g>
    );
    if (i === 3) return (
      <g>{room}{bowl}<Patient lean={24} pinch={1} p={p} open />
        <Dial x={272} y={62} r={36} f={p / 6} c="#86efac" />
        <Tx x={272} y={118} s={t(`${Math.floor(p * 10)} of 10 min`, `${Math.floor(p * 10)}՝ 10 րոպեից`, `${Math.floor(p * 10)} из 10 мин`)} lang={lang} size={12} w={900} />
      </g>
    );
    if (i === 4) return (
      <g>{room}{bowl}<Patient lean={lerp(24, 14, k)} pinch={1 - k} p={p} />
        <Tx x={262} y={52} s={t("stopped?", "կանգնե՞լ է", "остановилась?")} lang={lang} size={13} w={900} />
        <Mark x={262} y={78} ok r={13} />
        <Pill x={258} y={122} s={t("no: 10 min more", "ոչ՝ ևս 10 րոպե", "нет: ещё 10 мин")} lang={lang} w={90} size={9.5} fill="#fff7ed" stroke="#f97316" color="#9a3412" />
      </g>
    );
    return (
      <g>{room}<Patient lean={2 + wob(p, 1)} p={p} />
        <g transform="translate(250,64)">
          <Lit d="M-22,16 L-16,-14 Q-8,-22 0,-13 Q9,-24 16,-12 L22,16 Q0,8 -22,16 Z" c="#f8fafc" stroke="#94a3b8" /><path d="M-8,-10 L-10,10 M4,-12 L6,10" stroke="#cbd5e1" strokeWidth="1.4" />
          <circle r={31} fill="none" stroke={RED} strokeWidth="5" /><path d="M-22,-22 L22,22" stroke={RED} strokeWidth="5" />
        </g>
        <Tx x={250} y={116} s={t("no nose|blowing today", "այսօր քիթդ|մի՛ փչիր", "сегодня|не сморкаться")} lang={lang} size={11} fill={RED} />
      </g>
    );
  },
};

/* ---------------- grade 3: a pine cone bird feeder ---------------- */

/** An open cone hanging by its stem: rows of woody scales, each ending in a small point. */
const Cone = ({ x, y, fat = 0, seeds = 0, s = 1 }: { x: number; y: number; fat?: number; seeds?: number; s?: number }) => {
  const rows = [[3, 13], [4, 21], [5, 27], [4, 27], [5, 25], [4, 20], [3, 14], [2, 7]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0,-6 C22,-2 30,24 26,44 C22,66 8,78 0,82 C-8,78 -22,66 -26,44 C-30,24 -22,-2 0,-6 Z" fill="#3f230f" />
      {rows.flatMap(([n, half], r) => Array.from({ length: n }, (_, c) => {
        const u = n > 1 ? (c / (n - 1)) * 2 - 1 : 0, sx = u * half, sy = r * 9.6 + 2 - Math.abs(u) * 3, on = seeds * 28 > (r * 5 + c * 3) % 28;
        return (
          <g key={`${r}${c}`} transform={`translate(${sx.toFixed(1)},${sy.toFixed(1)}) rotate(${(-u * 42).toFixed(1)})`}>
            <path d="M-6.6,0 C-6.6,8 -2.4,11 0,13 C2.4,11 6.6,8 6.6,0 Q0,-4.4 -6.6,0 Z" fill={(r + c) % 2 ? "#a5673a" : "#94582e"} stroke="#4a2912" strokeWidth="0.8" />
            <path d="M-4,3.4 Q0,0.8 4,3.4" stroke="#d6a271" strokeWidth="1.3" fill="none" />
            {fat ? <path d="M-6,8 Q-3,13.5 0,12.6 Q3,13.5 6,8 Q0,11.6 -6,8 Z" fill="#fdf6dc" opacity={fat} /> : null}
            {on ? <ellipse cx={(c % 2) * 3 - 1.5} cy={8.6} rx={1.5} ry={2.6} fill={(r + c) % 3 ? "#2b2320" : "#e0a83a"} transform={`rotate(${c * 40})`} /> : null}
          </g>
        );
      }))}
      <Block x={-2.4} y={-13} w={4.8} h={10} color="#6b4526" lit="rod" />
    </g>
  );
};
const Cord = ({ x, y1, y2 }: { x: number; y1: number; y2: number }) => <g fill="none"><path d={`M${x - 3.4},${y1} h6.8`} stroke="#c0392b" strokeWidth="4" strokeLinecap="round" /><path d={`M${x},${y1} V${y2}`} stroke="#c0392b" strokeWidth="2.4" /></g>;

/** A great tit; `flap` 0…1 is one beat of the wings, or none when it sits. */
const Bird = ({ x, y, rot = 0, flap, dir = 1 }: { x: number; y: number; rot?: number; flap?: number; dir?: 1 | -1 }) => (
  <g transform={`translate(${x},${y}) scale(${dir},1) rotate(${rot})`}>
    <path d="M-12,1 L-29,6 L-28,10 L-11,6 Z" fill="#4b5a6b" />
    <Lit d="M-14,3 C-12,-6 -2,-10 6,-9 C13,-8 15,0 11,6 C6,13 -8,12 -14,3 Z" c="#f1cf45" lit="ball" />
    <path d="M9,2 C6,7 2,10 -3,11" stroke="#1f2937" strokeWidth="2.4" fill="none" />
    <path d="M-13,1 C-10,-7 0,-11 6,-9 C2,-5 -6,-1 -13,1 Z" fill="#7d8f55" />
    <Ball x={10} y={-8} r={7} color="#1d2430" /><ellipse cx={11} cy={-5.6} rx={3.8} ry={2.7} fill="#f8fafc" /><circle cx={12.6} cy={-9.6} r={1.1} fill="#fff" />
    <path d="M16.4,-9 L22,-7.4 L16.4,-6 Z" fill="#374151" />
    {flap === undefined ? <path d="M4,-6 C-4,-8 -12,-3 -19,5 C-10,5 -1,4 4,-6 Z" fill="#5f7690" stroke="#e5edf5" strokeWidth="0.8" /> : <path d={`M4,-6 C0,${-6 - 24 * flap} -10,${-8 - 26 * flap} -18,${2 - 34 * flap} C-12,${2 - 10 * flap} -4,2 4,-6 Z`} fill="#5f7690" stroke="#e5edf5" strokeWidth="0.8" />}
    {flap === undefined ? <path d="M0,10 v6 M4,9 v6" stroke="#6b7280" strokeWidth="1.4" /> : null}
  </g>
);

const pinecone: Mech = {
  title: t("A pine cone feeder", "Կոնից կերակրատաշտ", "Кормушка из шишки"),
  hint: t("A big, open pine cone, string, soft fat (lard or suet, unsalted) and bird seed.", "Մեծ, բացված սոճու կոն, թել, փափուկ ճարպ (առանց աղի) և թռչնի կեր։", "Большая раскрытая сосновая шишка, верёвочка, мягкий несолёный жир (смалец или нутряной) и корм для птиц."),
  caps: [
    t("Tie a string tightly round the top of the cone, with a loop for hanging.", "Թելն ամուր կապի՛ր կոնի վերին մասին և օղակ թող՝ կախելու համար։", "Крепко привяжи верёвочку к верхушке шишки и оставь петлю, чтобы повесить."),
    t("With a spoon or a blunt knife, push soft fat into the gaps between the scales.", "Գդալով կամ բութ դանակով փափուկ ճարպը լցրու թեփուկների արանքները։", "Ложкой или тупым ножом вмажь мягкий жир в щели между чешуйками."),
    t("Roll the cone in a tray of seeds and press them in.", "Կոնը գլորի՛ր կերով ափսեի մեջ և սեղմի՛ր սերմերը։", "Обваляй шишку в тарелке с кормом и вдави семечки."),
    t("Put it in the fridge for an hour so the fat sets hard.", "Մեկ ժամով դի՛ր սառնարան, որ ճարպը պնդանա։", "Положи на час в холодильник, чтобы жир застыл."),
    t("Hang it on a branch about 2 metres up, near a bush, where cats can't reach.", "Կախի՛ր մոտ 2 մետր բարձրությամբ ճյուղից, թփի մոտ, որտեղ կատուները չեն հասնի։", "Повесь на ветку примерно на высоте 2 метров, рядом с кустом, где не достанут кошки."),
    t("Watch from the window. Who comes to eat?", "Հետևի՛ր պատուհանից։ Ո՞վ է գալիս ուտելու։", "Наблюдай из окна. Кто прилетает поесть?"),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    if (i === 0) return (
      <g><Desk y={190} />
        <Cone x={160} y={104} />
        <path d="M156,96 h8" stroke="#c0392b" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M166,97 C190,92 178,82 162,94 C150,80 146,48 160,34 C176,48 170,80 160,94" pathLength={1} strokeDasharray={`${Math.max(0.02, k)} 2`} stroke="#c0392b" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <Grip x={122} y={96} rot={64} s={0.9} arm={90} />{k > 0.95 ? null : <Grip x={lerp(206, 176, k)} y={lerp(96, 40, k)} rot={-70} s={0.9} arm={120} flip />}
      </g>
    );
    if (i === 1) {
      const row = cyc(p * 4), y = 78 + p * 66;
      return (
        <g><Desk y={186} />
          <Cord x={136} y1={66} y2={0} /><Cone x={136} y={76} fat={k} s={1.15} />
          <Lit d="M10,160 H84 L76,204 H18 Z" c="#4f88aa" /><ellipse cx={47} cy={160} rx={37} ry={9} fill="#fdf6dc" stroke="#4f88aa" strokeWidth="2.5" />
          <Tx x={47} y={186} s={t("soft fat", "փափուկ ճարպ", "мягкий жир")} lang={lang} size={9.5} fill="#fff" />
          <g transform={`translate(${184 - Math.sin(row * Math.PI) * 14},${y}) rotate(-14)`}>
            <Lit d="M-24,-5 H40 V5 H-20 Q-28,2 -24,-5 Z" c="#cbd5e1" stroke="#7b8a9b" /><ellipse cx={-16} cy={-4} rx={9} ry={4} fill="#fdf6dc" /><Block x={38} y={-6} w={60} h={12} rx={5} color="#8a5a2b" lit="bar" />
            <Grip x={62} y={3} rot={-8} s={0.95} arm={80} flip />
          </g>
        </g>
      );
    }
    if (i === 2) {
      const roll = wob(p, 2);
      return (
        <g><Desk y={96} />
          <Shadow x={160} y={186} r={128} />
          <Lit d="M34,142 H286 L270,196 H50 Z" c="#c9d3dd" /><ellipse cx={160} cy={142} rx={126} ry={26} fill="#dfe6ec" stroke="#94a3b8" strokeWidth="1.5" />
          {Array.from({ length: 70 }, (_, j) => { const a = j * 2.4, d = Math.sqrt((j + 0.5) / 70); return <ellipse key={j} cx={160 + Math.cos(a) * d * 114} cy={143 + Math.sin(a) * d * 20} rx={3} ry={1.7} fill={["#2b2320", "#e0a83a", "#a47148"][j % 3]} transform={`rotate(${(j * 47) % 180} ${160 + Math.cos(a) * d * 114} ${143 + Math.sin(a) * d * 20})`} />; })}
          <ellipse cx={160 + roll * 16} cy={148} rx={50} ry={9} fill="url(#lit-shadow)" />
          <g transform={`translate(${200 + roll * 16},120) rotate(90)`}><Cone x={0} y={0} fat={1} seeds={k} /></g>
          <FlatHand x={136 + roll * 16} y={88} rot={24} s={1.25} arm={90} />
        </g>
      );
    }
    if (i === 3) return (
      <g><Desk y={208} wall="#eef2ee" top="#b9a58a" />
        <Block x={78} y={10} w={150} h={204} rx={10} color="#f3f6f8" stroke="#94a3b8" /><Block x={90} y={22} w={126} h={180} rx={5} color="#dcebf4" />
        <circle cx={153} cy={30} r={34} fill="url(#mat-glow-cool)" />
        {[78, 184].map((y) => <Block key={y} x={90} y={y} w={126} h={4} color="#a9c5d6" />)}
        <Block x={98} y={52} w={20} h={26} color="#7cb27a" rx={3} /><Block x={122} y={44} w={16} h={34} color="#f8fafc" rx={3} /><Block x={176} y={56} w={32} h={22} color="#e8b04b" rx={3} />
        <ellipse cx={153} cy={184} rx={46} ry={5} fill="#f8fafc" stroke="#94a3b8" />
        <Cone x={153} y={106} fat={1} seeds={1} s={0.9} />
        {[0, 1, 2, 3].map((j) => { const f = cyc(p, j / 4); return <path key={j} d={`M${104 + j * 30},${88 + f * 80} q6,5 0,10 q-6,5 0,10`} stroke="#7dbfe3" strokeWidth="1.8" fill="none" opacity={Math.sin(f * Math.PI) * 0.8} />; })}
        <Dial x={276} y={84} r={28} f={p} /><Tx x={276} y={132} s={t("1 hour", "1 ժամ", "1 час")} lang={lang} size={13} w={900} />
      </g>
    );
    const swing = i === 4 ? wob(p, 2) * 5 * (1 - p) : wob(p, 1) * 1.5, land = part(p, 0, 0.45), fly = land < 1;
    return (
      <g>
        <Sky /><Ground y={188} />
        <Tree x={52} y={196} s={1.35} /><Tree x={16} y={204} s={1.1} fill="#2f7d3a" />
        <Lit d="M320,14 C250,22 200,20 120,34 L118,40 C200,32 256,36 320,32 Z" c="#6b4526" lit="bar" /><path d="M196,27 q-16,14 -34,18 M260,24 q10,-14 26,-18" stroke="#6b4526" strokeWidth="4" fill="none" strokeLinecap="round" />
        {[[160, 48], [150, 36], [122, 34], [284, 6], [272, 14], [228, 20], [140, 30]].map(([a, b]) => <ellipse key={a} cx={a} cy={b} rx={9} ry={4.4} fill="#4f9a3f" transform={`rotate(${a % 60 - 30} ${a} ${b})`} />)}
        <g transform={`rotate(${swing} 204 30)`}>
          <Cord x={204} y1={62} y2={30} /><Cone x={204} y={70} fat={1} seeds={1} s={0.82} />
          {i === 5 ? <g transform={`rotate(${Math.max(0, wob(p, 5)) * 10} 176 100)`}><Bird x={170} y={98} rot={-34} /></g> : null}
          {i === 5 && !fly ? <g transform={`rotate(${-Math.max(0, wob(p, 4)) * 10} 236 114)`}><Bird x={238} y={114} rot={-30} dir={-1} /></g> : null}
        </g>
        {i === 4 ? <g><path d="M286,38 V190 M280,38 h12 M280,190 h12" stroke="#334155" strokeWidth="2" /><Tx x={278} y={122} s={t("2 m", "2 մ", "2 м")} lang={lang} size={14} anchor="end" w={900} /></g> : null}
        {i === 5 && fly ? <Bird x={lerp(330, 238, land)} y={lerp(40, 114, land) - Math.sin(land * Math.PI) * 18} dir={-1} rot={-10} flap={(1 + Math.sin(p * 90)) / 2} /> : null}
      </g>
    );
  },
};

/* ---------------- grade 4: building and putting out a campfire ---------------- */

const Bucket = ({ x, y, tilt = 0, full = 1 }: { x: number; y: number; tilt?: number; full?: number }) => (
  <g transform={`rotate(${tilt} ${x} ${y - 20})`}>
    <path d={`M${x - 20},${y - 38} Q${x},${y - 64} ${x + 20},${y - 38}`} fill="none" stroke="#64748b" strokeWidth="2.4" />
    <Lit d={`M${x - 21},${y - 38} H${x + 21} L${x + 16},${y} Q${x},${y + 5} ${x - 16},${y} Z`} c="#5b8fc7" lit="rod" />
    <ellipse cx={x} cy={y - 38} rx={21} ry={6} fill="#2f5f93" />{full ? <ellipse cx={x} cy={y - 36.5} rx={19} ry={4.6} fill="#a5dcf7" /> : null}
    <path d={`M${x - 20},${y - 28} Q${x},${y - 22} ${x + 20},${y - 28}`} stroke="#fff" strokeWidth="1.2" fill="none" opacity="0.5" />
  </g>
);
const Embers = ({ hot = 0 }: { hot?: number }) => <g><ellipse cx={160} cy={168} rx={50} ry={16} fill="#57534e" /><ellipse cx={156} cy={165} rx={36} ry={10} fill="#8b8680" />{[[132, 168], [150, 162], [172, 170], [186, 164], [160, 172]].map(([a, b]) => <g key={a}><Lit d={bone([a - 9, b], [a + 9, b - 4], 3.6, 3)} c="#292524" lit="bar" />{hot ? <circle cx={a} cy={b} r={3} fill="#f97316" opacity={hot} /> : null}</g>)}</g>;

const campfire: Mech = {
  title: t("A campfire, from start to finish", "Խարույկ՝ սկզբից մինչև վերջ", "Костёр от начала до конца"),
  hint: t("Only where fires are allowed, only with an adult, and always with water ready.", "Միայն այնտեղ, որտեղ թույլատրված է, միայն մեծահասակի հետ և միշտ ջուրը պատրաստ։", "Только там, где разрешено, только со взрослым и всегда с водой наготове."),
  caps: [
    t("Choose a fire pit or bare ground, far from trees, tents and dry grass. Clear a circle and ring it with dry stones.", "Ընտրի՛ր խարույկի տեղ կամ մերկ հող՝ ծառերից, վրաններից և չոր խոտից հեռու։ Մաքրի՛ր շրջանը և շրջապատի՛ր չոր քարերով։", "Выбери кострище или голую землю, подальше от деревьев, палаток и сухой травы. Расчисти круг и обложи его сухими камнями."),
    t("Put a bucket of water and a spade next to the fire before you start.", "Սկսելուց առաջ խարույկի կողքին դի՛ր մի դույլ ջուր և բահ։", "До начала поставь рядом ведро воды и положи лопату."),
    t("Put a loose ball of tinder in the middle: dry grass, birch bark, wood shavings.", "Մեջտեղում դի՛ր փխրուն կրակավառելիքի կծիկ՝ չոր խոտ, կեչու կեղև, տաշեղ։", "Положи в середину рыхлый комок растопки: сухую траву, бересту, стружку."),
    t("Lean pencil-thick twigs (kindling) over it like a little tent. Leave gaps for air!", "Վրան հենի՛ր մատիտի հաստությամբ ճյուղիկներ փոքրիկ վրանի պես։ Օդի համար արանքներ թող։", "Поставь над ним шалашиком прутики толщиной с карандаш. Оставь щели для воздуха!"),
    t("The adult lights the tinder low down, on the side the wind comes from. Blow gently at the bottom.", "Մեծահասակը վառում է կրակավառելիքը ներքևից՝ այն կողմից, որտեղից քամին է փչում։ Ներքևից թեթև փչի՛ր։", "Взрослый поджигает растопку снизу, с той стороны, откуда дует ветер. Тихонько подуй снизу."),
    t("When the twigs burn well, add thicker sticks and then logs, one by one.", "Երբ ճյուղիկները լավ վառվեն, մեկ առ մեկ ավելացրո՛ւ ավելի հաստ փայտեր, հետո՝ կոճղեր։", "Когда прутики хорошо разгорятся, по одной добавляй палки потолще, а потом поленья."),
    t("To put it out: pour water on the fire and stir the ashes with a stick. Pour again.", "Հանգցնելու համար՝ ջուր լցրու կրակի վրա և փայտով խառնի՛ր մոխիրը։ Նորից լցրու։", "Чтобы потушить: залей костёр водой и перемешай золу палкой. Залей ещё раз."),
    t("Hold the back of your hand above the ashes. If you feel any heat, add more water. Cold means out.", "Ձեռքիդ մեջքը պահի՛ր մոխրի վերևում։ Եթե տաքություն ես զգում, էլի ջուր լցրու։ Սառն է՝ ուրեմն հանգած է։", "Подержи тыльную сторону ладони над золой. Если чувствуешь тепло, лей ещё воду. Холодно — значит потушен."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const ground = <g><Sky /><path d="M0,92 Q50,62 110,82 T230,76 T320,84 V110 H0 Z" fill="#7fa37c" /><Tree x={24} y={104} s={1.2} /><Tree x={298} y={102} s={1.3} fill="#2f7d3a" /><Tree x={262} y={98} s={0.9} /><Ground y={96} /></g>;
    const clear = i === 0 ? k : 1;
    const pit = <g><ellipse cx={160} cy={166} rx={90 * clear} ry={34 * clear} fill="#a98a62" /><ellipse cx={160} cy={165} rx={66 * clear} ry={23 * clear} fill="#7d6547" /><Stones o={i === 0 ? part(p, 0.4, 0.6) : 1} /></g>;
    const front = <Stones front o={i === 0 ? part(p, 0.4, 0.6) : 1} />;
    const bucket = <g><Shadow x={284} y={196} r={20} /><Bucket x={284} y={194} /></g>;
    const grown = (lean: number, near: Pt, hip: Pt = [54, 160]) => <Side hip={hip} u={1.15} lean={lean} nod={8} feet={[[hip[0] - 22, 194], [hip[0] + 12, 192]]} toes={0} hands={[near, [hip[0] + 40, 156]]} shirt="#0f766e" long pants="#3b4a63" hair="#3b3330" />;
    if (i === 0) return (
      <g>{ground}{pit}{front}
        <path d="M250,158 H298 M250,153 v10 M298,153 v10" stroke="#1e1b4b" strokeWidth="1.8" /><Pill x={160} y={24} s={t("3 m from anything that can burn", "3 մ այն ամենից, ինչ կարող է այրվել", "3 м от всего, что может гореть")} lang={lang} size={9} />
      </g>
    );
    if (i === 1) {
      const x = lerp(236, 284, k);
      return (
        <g>{ground}{pit}{front}
          <Walk x={x - 22} y={190} h={104} far={k * 48} hands={[[x, lerp(138, 150, k)], null]} shirt="#0f766e" long hair="#3b3330" lean={lerp(3, 12, k)} />
          <Bucket x={x + 2} y={lerp(178, 194, k)} />
          <g transform="rotate(64 60 184)"><Block x={57} y={130} w={6} h={56} color="#a9743d" lit="rod" /><Block x={49} y={126} w={22} h={6} rx={3} color="#8a5a2b" /><Lit d="M47,184 H73 V200 Q72,212 60,218 Q48,212 47,200 Z" c="#94a3b8" /></g>
        </g>
      );
    }
    if (i === 2 || i === 3) return (
      <g>{ground}{pit}{bucket}
        <g transform={i === 2 ? `translate(0,${(1 - k) * -34})` : undefined}><Tinder o={i === 2 ? Math.min(1, k * 3) : 1} /></g>
        {i === 3 ? <Teepee n={Math.round(9 * k)} /> : null}{front}
        {i === 2 && k < 1 ? <Grip x={160} y={lerp(100, 134, k)} rot={180} s={0.9} arm={110} /> : null}
        {i === 2 ? <Pill x={160} y={24} s={t("tinder", "կրակավառելիք", "растопка")} lang={lang} w={90} size={11} /> : <Pill x={160} y={24} s={t("kindling", "մանրափայտ", "хворост")} lang={lang} w={90} size={11} />}
      </g>
    );
    if (i === 4) {
      const lit = part(k, 0.3, 1);
      return (
        <g>{ground}{pit}{bucket}
          <Tinder burnt={lit * 0.8} /><Teepee n={9} />
          {lit > 0 ? <g><Flame x={148} y={172} s={lerp(5, 34, lit)} p={p} /><Steam x={160} y={104} p={p} h={60} c="#94a3b8" /></g> : null}
          {front}
          {grown(48, [lerp(104, 98, lit), 160])}
          {lit < 0.3 ? <g><path d="M112,161 L138,166" stroke="#d9a566" strokeWidth="2.6" strokeLinecap="round" /><Flame x={139} y={168} s={11} p={p} /></g> : null}
          {[0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <path key={j} d={`M${f * 90 - 10},${50 + j * 13} q10,-5 20,0 t20,0`} stroke="#0284c7" strokeWidth="2" fill="none" strokeLinecap="round" opacity={Math.sin(f * Math.PI)} />; })}
          <Tx x={96} y={42} s={t("wind", "քամի", "ветер")} lang={lang} fill="#075985" size={12} />
        </g>
      );
    }
    if (i === 5) return (
      <g>{ground}{pit}{bucket}
        <Steam x={160} y={96} p={p} n={5} h={80} w={16} c="#94a3b8" />
        <Embers hot={0.9} /><Flame x={142} y={174} s={48} p={p + 0.3} /><Flame x={180} y={174} s={44} p={p + 0.6} /><Teepee n={7} big={k} burnt /><Flame x={160} y={178} s={66 + 14 * k} p={p} />{front}
      </g>
    );
    if (i === 6) {
      const on = part(p, 0.08, 0.4), stir = p > 0.52;
      return (
        <g>{ground}{pit}<Embers hot={0.9 * (1 - on)} />
          {on < 1 ? <g opacity={1 - on * 0.5}><Flame x={150} y={172} s={34 * (1 - on)} p={p} /><Flame x={174} y={172} s={28 * (1 - on)} p={p + 0.4} /></g> : null}
          {on > 0 ? <ellipse cx={160} cy={168} rx={50 * on} ry={16 * on} fill="#38bdf8" opacity="0.28" /> : null}
          <Steam x={160} y={160} p={p} n={7} h={110} w={26} c="#f1f5f9" />{front}
          {stir ? <g transform={`rotate(${wob(p, 4) * 9} 236 40)`}><Lit d={bone([238, 44], [164, 168], 3.6, 2.6)} c="#8a5f38" /><Grip x={226} y={64} rot={-48} s={0.85} arm={100} flip /></g> : (
            <g>{p > 0.08 && p < 0.48 ? <Pour from={[210, 70]} to={[160, 166]} p={p} w={11} /> : null}<Bucket x={238} y={98} tilt={-lerp(10, 82, part(p, 0, 0.12))} full={0} /></g>
          )}
        </g>
      );
    }
    return (
      <g>{ground}{pit}<Embers /><ellipse cx={160} cy={168} rx={50} ry={16} fill="#1e3a5f" opacity="0.2" />{front}
        <FlatHand x={176} y={lerp(70, 126, k)} s={1.35} rot={172} flip={false} arm={110} />
        <Pill x={160} y={24} s={t("cold = out", "սառն է = հանգած", "холодно = потушен")} lang={lang} w={110} size={11} fill="#dcfce7" stroke={GREEN} color="#15803d" />
      </g>
    );
  },
};

/* ---------------- grade 4: the reef knot ---------------- */

const reefknot: Mech = {
  title: t("The reef knot: right over left, left over right", "Ծովային հանգույց՝ աջը ձախի վրայով, ձախն աջի վրայով", "Прямой узел: правый на левый, левый на правый"),
  hint: t("Practise with two ropes of different colours, or a red and a blue shoelace.", "Վարժվի՛ր տարբեր գույնի երկու պարանով կամ կարմիր և կապույտ կոշիկի կապերով։", "Тренируйся на двух верёвках разного цвета или на красном и синем шнурке."),
  caps: [
    t("Hold the red end in your right hand and the blue end in your left.", "Կարմիր ծայրը բռնի՛ր աջ ձեռքում, կապույտը՝ ձախում։", "Возьми красный конец в правую руку, а синий — в левую."),
    t("Right over left: lay red over blue, then tuck it under and up.", "Աջը ձախի վրայով․ կարմիրը դի՛ր կապույտի վրա, հետո անցկացրո՛ւ տակով և վեր։", "Правый на левый: положи красный поверх синего, потом проведи под ним и вверх."),
    t("Pull a little. This first twist is a half knot. Now red is on the left.", "Մի քիչ քաշի՛ր։ Այս առաջին ոլորքը կիսահանգույց է։ Հիմա կարմիրը ձախ կողմում է։", "Немного затяни. Этот первый перехлёст — полуузел. Теперь красный слева."),
    t("Left over right: lay red (now on the left) over blue, tuck it under and through.", "Ձախն աջի վրայով․ կարմիրը (հիմա ձախում է) դի՛ր կապույտի վրա, անցկացրո՛ւ տակով և միջով։", "Левый на правый: положи красный (теперь он слева) поверх синего, проведи под ним и сквозь петлю."),
    t("Pull both sides tight. The knot is flat and neat.", "Ամուր քաշի՛ր երկու կողմերը։ Հանգույցը հարթ է և կոկիկ։", "Затяни обе стороны. Узел плоский и аккуратный."),
    t("Check: each colour comes out on the same side as it went in, both ends lying side by side. If not, it's a granny knot: retie it.", "Ստուգի՛ր․ ամեն գույն դուրս է գալիս նույն կողմից, որտեղից մտել է, և ծայրերը կողք կողքի են։ Եթե ոչ, դա սխալ հանգույց է․ նորից կապի՛ր։", "Проверь: каждый цвет выходит с той же стороны, где вошёл, и концы лежат рядом. Если нет — это бабий узел: перевяжи."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const R = "#d62f4b", B = "#2f62d6";
    const bg = <g><rect width={320} height={220} fill="#efe6d6" /><rect width={320} height={220} fill="url(#lit-face)" opacity="0.5" /></g>;
    if (i === 0) return (
      <g>{bg}
        <Ropes w={11} list={[{ c: B, parts: [{ d: `M-10,120 C40,132 70,112 ${lerp(120, 142, k)},108`, z: 0 }] }, { c: R, parts: [{ d: `M330,120 C280,132 250,112 ${lerp(200, 178, k)},108`, z: 0 }] }]} />
        <Grip x={lerp(84, 106, k)} y={114} rot={8} s={1.15} arm={90} /><Grip x={lerp(236, 214, k)} y={114} rot={-8} s={1.15} arm={90} flip />
        <Tx x={70} y={60} s={t("left hand", "ձախ ձեռք", "левая рука")} lang={lang} fill={B} size={13} /><Tx x={250} y={60} s={t("right hand", "աջ ձեռք", "правая рука")} lang={lang} fill={R} size={13} />
      </g>
    );
    // the first half sits below, the second above; red changes sides after each
    const first: Knot = { x: 160, y: 118, t: i === 1 ? 0 : i === 2 ? k * 0.5 : i === 3 ? 0.35 : i === 4 ? lerp(0.35, 1, k) : 1, s: 1.15 };
    const red1 = strand(first, -1, 1), blue1 = strand(first, 1, 1);
    const go = (a: number, b: number) => (i === 1 ? part(p, a, b) : 1);
    if (i === 1 || i === 2) {
      const up: Pt = [lerp(74, 52, i === 2 ? k : 0), 34];
      return (
        <g>{bg}
          <Ropes w={11} list={[
            { c: B, parts: [{ d: blue1.lead, z: 0 }, { d: blue1.mid, z: 2 }, { d: blue1.end, z: 0 }, { d: blue1.out([320 - up[0], up[1]]), z: 0 }] },
            { c: R, parts: [{ d: red1.lead, z: 1, k: go(0, 0.25) }, { d: red1.mid, z: 1, k: go(0.25, 0.4) }, { d: red1.end, z: 1, k: go(0.4, 0.55) }, { d: red1.out(up), z: 1, k: go(0.55, 0.8) }] },
          ]} />
          {i === 1 ? <Pill x={160} y={200} s={t("right over left", "աջը՝ ձախի վրայով", "правый на левый")} lang={lang} size={11} fill="#ffe4e6" stroke={R} color="#9f1239" /> : (
            <g><Tx x={160} y={202} s={t("half knot", "կիսահանգույց", "полуузел")} lang={lang} size={14} /><Arrow d="M40,176 H14" w={3} /><Arrow d="M280,176 H306" w={3} /></g>
          )}
        </g>
      );
    }
    const red2 = strand(first, -1, -1), blue2 = strand(first, 1, -1);
    // drawn from the outer end inwards, so the red end is laid backwards: its pieces are uncovered one by one
    const show = (a: number) => i !== 3 || p >= a;
    return (
      <g>{bg}
        <Ropes w={11} list={[
          { c: B, parts: [{ d: blue1.lead, z: 0 }, { d: blue1.mid, z: 2 }, { d: blue1.end, z: 0 }, { d: blue2.end, z: 0 }, { d: blue2.mid, z: 2 }, { d: blue2.lead, z: 0 }] },
          { c: R, parts: [{ d: red1.lead, z: 1 }, { d: red1.mid, z: 1 }, { d: red1.end, z: 1 }, ...(show(0.12) ? [{ d: red2.end, z: 1 }] : [{ d: red1.out([74, 34]), z: 1 }]), ...(show(0.3) ? [{ d: red2.mid, z: 1 }] : []), ...(show(0.48) ? [{ d: red2.lead, z: 1 }] : [])] },
        ]} />
        {i === 3 ? <g><Arrow d="M96,56 C140,34 190,40 226,66" c={R} w={3} /><Pill x={160} y={204} s={t("left over right", "ձախը՝ աջի վրայով", "левый на правый")} lang={lang} size={11} fill="#ffe4e6" stroke={R} color="#9f1239" /></g> : null}
        {i === 4 ? <g><Arrow d="M70,60 H22" w={3.5} dash={false} /><Arrow d="M250,60 H298" w={3.5} dash={false} /></g> : null}
        {i === 5 ? (
          <g>
            <Mark x={160} y={44} ok r={15} />
            <Tx x={76} y={186} s={t("both blue ends|on one side", "կապույտ ծայրերը|մի կողմում", "оба синих конца|с одной стороны")} lang={lang} size={11} fill={B} />
            <Tx x={244} y={186} s={t("both red ends|on one side", "կարմիր ծայրերը|մի կողմում", "оба красных конца|с одной стороны")} lang={lang} size={11} fill={R} />
          </g>
        ) : null}
      </g>
    );
  },
};

/* ---------------- grade 4: a needle compass ---------------- */

const Needle = ({ x, y, a, magnet, s = 1 }: { x: number; y: number; a: number; magnet?: number; s?: number }) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`}>
    <path d="M-46,-1.8 Q-50,0 -46,1.8 H26 L48,0 L26,-1.8 Z" fill="#94a3b8" /><path d="M-44,-0.8 H28 L46,0" stroke="#f8fafc" strokeWidth="1" fill="none" />
    <ellipse cx={-42} cy={0} rx={3} ry={0.7} fill="#475569" />
    {magnet ? <path d="M8,-1.8 H26 L48,0 L26,1.8 H8 Z" fill={RED} opacity={magnet} /> : null}
  </g>
);
const Cork = ({ x, y }: { x: number; y: number }) => <g><path d={`M${x - 32},${y} V${y + 9} A32,15 0 0 0 ${x + 32},${y + 9} V${y} Z`} fill="#a9743d" /><path d={`M${x - 32},${y} V${y + 9} A32,15 0 0 0 ${x + 32},${y + 9} V${y} Z`} fill="url(#lit-rod)" /><ellipse cx={x} cy={y} rx={32} ry={15} fill="#d9ab72" />{[[-14, 4], [8, -6], [18, 3], [-4, 7], [-20, -4]].map(([a, b]) => <ellipse key={a} cx={x + a} cy={y + b} rx={2.4} ry={1.1} fill="#8a5a2b" opacity="0.6" />)}</g>;

const needlecompass: Mech = {
  title: t("A compass from a needle", "Կողմնացույց ասեղից", "Компас из иголки"),
  hint: t("A sewing needle, a fridge magnet or any small magnet, a slice of cork or a leaf, a bowl of water.", "Կարի ասեղ, սառնարանի մագնիս կամ ցանկացած փոքր մագնիս, խցանի շերտ կամ տերև, ջրով աման։", "Швейная иголка, магнит с холодильника или любой маленький магнит, кружок пробки или листик, миска с водой."),
  caps: [
    t("Stroke the needle with one end of the magnet, always in the same direction, 30–50 times. Lift the magnet away between strokes.", "Ասեղը շոյի՛ր մագնիսի մի ծայրով՝ միշտ նույն ուղղությամբ, 30–50 անգամ։ Շոյելուց հետո ամեն անգամ մագնիսը վեր բարձրացրու։", "Проведи по иголке одним концом магнита, всегда в одну сторону, 30–50 раз. Между движениями поднимай магнит."),
    t("Now the needle is a tiny magnet itself.", "Հիմա ասեղն ինքն է փոքրիկ մագնիս։", "Теперь иголка сама стала маленьким магнитом."),
    t("Lay the needle on a slice of cork or a flat leaf.", "Ասեղը դի՛ր խցանի շերտի կամ հարթ տերևի վրա։", "Положи иголку на кружок пробки или плоский листик."),
    t("Float it in the middle of a bowl of still water, away from metal and phones.", "Լողացրո՛ւ այն ջրով ամանի մեջտեղում՝ մետաղից և հեռախոսներից հեռու։", "Пусти его плавать в середине миски со спокойной водой, подальше от металла и телефонов."),
    t("Wait. The needle slowly turns until it points north and south.", "Սպասի՛ր։ Ասեղը դանդաղ պտտվում է, մինչև ցույց տա հյուսիսն ու հարավը։", "Подожди. Иголка медленно поворачивается, пока не покажет на север и юг."),
    t("Which end is north? Check with the Sun: at midday it is in the south.", "Ո՞ր ծայրն է հյուսիսը։ Ստուգի՛ր Արևով․ կեսօրին այն հարավում է։", "Какой конец смотрит на север? Проверь по Солнцу: в полдень оно на юге."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    if (i === 0) {
      // one way along the needle, then back through the air; two strokes per loop
      const f = cyc(p * 2), on = f < 0.62, q = on ? f / 0.62 : 1 - (f - 0.62) / 0.38, mx = lerp(96, 230, on ? q : q * q * (3 - 2 * q)), my = 112 - (on ? 0 : Math.sin(((f - 0.62) / 0.38) * Math.PI) * 44);
      return (
        <g><Desk y={96} />
          <Shadow x={160} y={134} r={78} /><Needle x={160} y={128} a={0} s={1.7} />
          <g transform={`translate(${mx},${my})`}>
            <Block x={-13} y={-62} w={26} h={36} color="#3b6fd4" lit="rod" /><Block x={-13} y={-27} w={26} h={40} color={RED} lit="rod" />
            <text x={0} y={6} textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff">N</text>
            <Grip x={2} y={-40} rot={-90} s={0.9} arm={110} flip />
          </g>
          <Arrow d="M96,164 H228" w={3} />
          <Tx x={160} y={198} s={t("one way only × 30–50", "միայն մի ուղղությամբ × 30–50", "только в одну сторону × 30–50")} lang={lang} size={12} fill="#fff" w={900} />
        </g>
      );
    }
    if (i === 1) return (
      <g><rect width={320} height={220} fill="#f1f5f9" />
        <g opacity={k} fill="none">
          {[-1, 1].map((v) => [24, 50, 84].map((r, j) => (
            <g key={`${v}${r}`}>
              <path d={`M234,108 C${250 + r * 0.6},${108 + v * r * 1.35} ${70 - r * 0.6},${108 + v * r * 1.35} 86,108`} stroke="#8b7bd8" strokeWidth="1.8" strokeDasharray="7 5" strokeDashoffset={-p * 48} />
              <path d={`M${165},${108 + v * r * 1.01 - 4} l-8,4 l8,4`} stroke="#6d5bd0" strokeWidth="1.8" opacity={j < 3 ? 1 : 0} />
            </g>
          )))}
        </g>
        <Needle x={160} y={108} a={0} s={1.6} magnet={k} />
        <Tx x={250} y={113} s={t("N", "N", "N")} lang={lang} size={14} fill={RED} w={900} /><Tx x={70} y={113} s={t("S", "S", "S")} lang={lang} size={14} fill="#334155" w={900} />
        <Tx x={160} y={212} s={t("a tiny magnet", "փոքրիկ մագնիս", "маленький магнит")} lang={lang} size={13} />
      </g>
    );
    if (i === 2) return (
      <g><Desk y={96} />
        <Shadow x={160} y={156} r={60} /><g transform="translate(160,138) scale(1.7)"><Cork x={0} y={0} /></g>
        <Needle x={160} y={lerp(64, 134, k)} a={0} s={1.7} magnet={1} />
        {k < 1 ? <Grip x={226} y={lerp(56, 126, k)} rot={-76} s={0.8} arm={100} flip /> : null}
      </g>
    );
    const swing = i === 3 ? 52 : i === 4 ? -90 + 142 * Math.exp(-4.2 * p) * Math.cos(p * 11) : -90;
    const drop = i === 3 ? 1 - k : 0;
    return (
      <g><Desk y={60} />
        <Shadow x={160} y={190} r={122} />
        <Lit d="M40,120 C44,176 104,206 160,206 C216,206 276,176 280,120 Z" c="#e8edf2" /><ellipse cx={160} cy={120} rx={120} ry={56} fill="#f8fafc" stroke="#cbd5e1" /><ellipse cx={160} cy={124} rx={108} ry={48} fill="#8fcdee" /><ellipse cx={160} cy={124} rx={108} ry={48} fill="url(#mat-water)" opacity="0.5" />
        {[0, 0.5].map((q) => { const f = cyc(p, q); return <ellipse key={q} cx={160} cy={126} rx={36 + f * 66} ry={17 + f * 28} fill="none" stroke="#fff" strokeWidth="1.4" opacity={(1 - f) * (i === 3 ? k : 0.3)} />; })}
        {i >= 4 ? <path d="M160,78 V166" stroke="#fff" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.8" /> : null}
        <g transform={`translate(0,${drop * -50})`}><Cork x={160} y={120} /><g transform="translate(160,118) scale(1,0.5)"><Needle x={0} y={0} a={swing} magnet={1} s={1.35} /></g></g>
        {i >= 4 ? (
          <g>
            <Tx x={160} y={48} s={t("North", "Հյուսիս", "Север")} lang={lang} size={14} fill="#b91c1c" w={900} />
            <Tx x={i === 5 ? 92 : 160} y={200} s={t("South", "Հարավ", "Юг")} lang={lang} size={14} fill="#1e293b" w={900} />
          </g>
        ) : null}
        {i === 5 ? <g><Sun x={160} y={196} r={14} p={p} /><Tx x={222} y={194} s={t("Sun at|midday", "Արևը|կեսօրին", "Солнце|в полдень")} lang={lang} size={10.5} /></g> : null}
      </g>
    );
  },
};

export const MECHS: Record<string, Mech> = {
  handwash, callhelp, beanjar, shoelaces, crossroad, butterjar, shadowstick, nosebleed, pinecone, campfire, reefknot, needlecompass,
};
