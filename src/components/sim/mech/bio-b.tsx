"use client";

import { L, t } from "../labels";
import { Ball, Block, ease, Glow, scatter, Shadow, Tag } from "./draw";
import { along, curve, dOf, lerp, Lit, seg, T } from "./shape";
import type { Mech } from "./types";

const TAU = 2 * Math.PI;

/* ---------------- reflex arc ---------------- */

const ELBOW = [164, 136];

const reflex: Mech = {
  title: t("A reflex arc: pulling the hand from something hot", "Ռեֆլեքսային աղեղ․ ձեռքը քաշել տաք առարկայից", "Рефлекторная дуга: отдёрнуть руку от горячего"),
  caps: [
    t("Receptors in the skin of the finger sense the heat and start a nerve impulse.", "Մատի մաշկի ընկալիչները զգում են տաքությունը և առաջացնում նյարդային ազդակ։", "Рецепторы кожи пальца чувствуют жар и запускают нервный импульс."),
    t("A sensory neuron carries the impulse to the spinal cord.", "Զգացող նեյրոնը ազդակը տանում է ողնուղեղ։", "Чувствительный нейрон несёт импульс в спинной мозг."),
    t("Inside the spinal cord an interneuron passes it straight to a motor neuron. The brain is not asked.", "Ողնուղեղում միջանկյալ նեյրոնը այն անմիջապես փոխանցում է շարժիչ նեյրոնին։ Գլխուղեղին չեն հարցնում։", "В спинном мозге вставочный нейрон сразу передаёт его двигательному нейрону. Головной мозг не спрашивают."),
    t("The motor neuron makes the arm muscle contract and the hand jerks away. The pain is felt a moment later, when a signal reaches the brain.", "Շարժիչ նեյրոնը ստիպում է բազկի մկանը կծկվել, և ձեռքը ցնցվելով հեռանում է։ Ցավը զգացվում է մի պահ անց, երբ ազդանշանը հասնում է գլխուղեղ։", "Двигательный нейрон заставляет мышцу руки сократиться, и рука отдёргивается. Боль чувствуется мгновением позже, когда сигнал дойдёт до головного мозга."),
  ],
  draw: (i, p, lang) => {
    const jerk = i === 3 ? seg(p, 0.3, 0.42) : 0;
    const turn = -18.4 + 34 * jerk;
    const loc = (x: number, y: number) => {
      const a = (turn * Math.PI) / 180;
      return [ELBOW[0] + x * Math.cos(a) - y * Math.sin(a), ELBOW[1] + x * Math.sin(a) + y * Math.cos(a)];
    };
    const sensory = curve([loc(-131, 1), loc(-100, 0), loc(-50, 1), loc(-10, 3), [186, 104], [208, 74], [230, 82], [258, 98]]);
    const inter = curve([[258, 98], [264, 107], [258, 118]]);
    const motor = curve([[258, 118], [238, 134], [214, 124], [196, 104], [190, 92]]);
    const paths = [null, sensory, inter, motor];
    const now = paths[i];
    const run = i === 3 ? p / 0.28 : i === 0 ? 0 : p / 0.9;
    const skin = "#f3c39c", edge = "#a8683f";
    const finger = (d: string) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={edge} strokeWidth="9.4" /><path d={d} stroke={skin} strokeWidth="7.6" /><path d={d} stroke="#fff" strokeOpacity="0.35" strokeWidth="2" transform="translate(0,-1.8)" /></g>;
    const flick = Math.sin(p * TAU * 5), tip = loc(-131, 1);
    return (
      <g>
        <rect width="320" height="220" fill="#f3f7fc" />
        {/* the trunk of the body and the cut spinal cord */}
        <path d="M186,34 C198,18 222,12 244,10 H320 V196 H226 C216,160 214,130 214,104 Z" fill="#dbe5f3" />
        <path d="M186,34 C198,18 222,12 244,10 H320 V196 H226 C216,160 214,130 214,104 Z" fill="url(#lit-face)" opacity="0.5" />
        {/* upper arm with the biceps */}
        <Lit d="M190,36 C206,24 226,32 226,54 C222,84 196,116 178,148 C168,152 152,146 150,134 C156,104 170,66 190,36 Z" c={skin} stroke={edge} />
        {/* forearm, hand */}
        <g transform={`translate(${ELBOW.join(",")}) rotate(${turn})`}>
          {finger("M-92,6 L-101,14 L-110,16")}
          <Lit d="M10,-10 C2,-18 -14,-17 -28,-15 C-52,-13 -70,-8 -84,-8 C-94,-11 -106,-9 -110,-4 C-113,4 -110,10 -102,11 C-94,13 -88,9 -80,9 C-58,11 -34,17 -10,16 C6,16 16,2 10,-10 Z" c={skin} stroke={edge} />
          {finger("M-106,6 L-117,9 L-110,13")}
          {finger("M-106,-1 L-118,-2 L-131,1")}
          <path d="M-134.6,-0.5 l4,-2" stroke="#fff3e6" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <path d={`M196,46 L${loc(-16, -7).join(",")}`} stroke="#f5e6d8" strokeWidth="4" strokeLinecap="round" />
        <g transform={`translate(${184 - 2 * jerk},${88 - 2 * jerk}) rotate(117)`}>
          <ellipse rx={lerp(31, 25, jerk)} ry={lerp(8, 12.5, jerk)} fill="#d6493f" stroke="#8f231c" /><ellipse rx={lerp(31, 25, jerk)} ry={lerp(8, 12.5, jerk)} fill="url(#lit-ball)" opacity="0.7" />
          <path d={`M-22,-3 Q0,${-7 - 3 * jerk} 22,-3 M-22,3 Q0,${7 + 3 * jerk} 22,3`} fill="none" stroke="#8f231c" strokeWidth="0.8" />
        </g>
        {/* candle */}
        <Glow x={38} y={190} r={26 + flick} />
        <path d={`M38,${178 - flick} C45,187 45,200 38,201 C31,200 31,187 38,${178 - flick} Z`} fill="#f97316" /><path d="M38,188 C42,193 41,200 38,200 C35,200 34,193 38,188 Z" fill="#fde68a" />
        <Block x={30} y={202} w={16} h={18} color="#e7e2d4" lit="rod" rx={2} />
        <circle cx="266" cy="106" r="37" fill="#fdf8ee" stroke="#9a8a6d" strokeWidth="1.5" /><circle cx="266" cy="106" r="37" fill="url(#lit-ball)" opacity="0.3" />
        <path d="M266,102 C258,100 262,78 250,76 C246,86 252,98 256,106 C246,112 244,126 252,132 C262,130 260,114 266,112 C272,114 270,130 280,132 C288,126 286,112 276,106 C280,98 286,86 282,76 C270,78 274,100 266,102 Z" fill="#c9b7c4" stroke="#8d7688" strokeWidth="0.8" />
        <circle cx="266" cy="107" r="1.8" fill="#fff" stroke="#8d7688" strokeWidth="0.8" />
        <Tag x={268} y={160} plain color="#475569">{T(lang, "spinal cord", "ողնուղեղ", "спинной мозг")}</Tag>
        {paths.slice(1).map((s, j) => s ? <g key={j} fill="none" strokeLinecap="round"><path d={dOf(s)} stroke={j + 1 === i ? "#7c3aed" : "#b9a5e6"} strokeWidth={j + 1 === i ? 3.4 : 2.4} /><path d={dOf(s)} stroke="#fff" strokeOpacity="0.55" strokeWidth="1" /></g> : null)}
        <Ball x={230} y={82} r={6} color="#a78bfa" />
        {[[258, 98], [258, 118]].map(([x, y]) => <Ball key={y} x={x} y={y} r={3.8} color="#7c3aed" />)}
        {i === 0 ? [0, 0.5].map((o) => { const s = (2 * p + o) % 1; return <circle key={o} cx={tip[0]} cy={tip[1]} r={3 + 13 * s} fill="none" stroke="#7c3aed" strokeWidth="2" opacity={1 - s} />; }) : null}
        {now && run <= 1 ? [0, 0.05, 0.1].map((o, j) => { const q = along(now, run - o * (i === 1 ? 0.5 : 1)); return run > o ? <circle key={j} cx={q.x} cy={q.y} r={5.5 - j * 1.6} fill="#facc15" stroke="#7c3aed" strokeWidth={j ? 0 : 2} opacity={1 - j * 0.3} /> : null; }) : null}
        {/* the later signal up to the brain */}
        {i === 3 && p > 0.5 ? <circle cx="280" cy={lerp(74, 4, (p - 0.5) / 0.4)} r="4" fill="#fbbf24" stroke="#7c3aed" strokeWidth="1.5" /> : null}
        <Tag x={150} y={212}>{[
          T(lang, "receptor", "ընկալիչ", "рецептор"),
          T(lang, "sensory neuron", "զգացող նեյրոն", "чувствительный нейрон"),
          T(lang, "interneuron", "միջանկյալ նեյրոն", "вставочный нейрон"),
          T(lang, "motor neuron → muscle", "շարժիչ նեյրոն → մկան", "двигательный нейрон → мышца"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- frog metamorphosis ---------------- */

/** A tadpole facing right, its tail beating in a wave that runs backwards. */
function Tadpole({ x, y, a = 0, p, gills = 0, hind = 0, front = 0 }: { x: number; y: number; a?: number; p: number; gills?: number; hind?: number; front?: number }) {
  const mid = Array.from({ length: 12 }, (_, j) => [-14 - j * 6.4, (0.8 + j * 0.9) * Math.sin(TAU * 4 * p - j * 0.55)]);
  const band = (w: (j: number) => number) => `${dOf([...mid.map(([u, v], j) => [u, v - w(j)]), ...mid.map(([u, v], j) => [u, v + w(j)]).reverse()])}Z`;
  const C = "#5b5138";
  return (
    <g transform={`translate(${x},${y}) rotate(${a})`}>
      <path d={band((j) => 3 + 9 * Math.sin((Math.PI * (j + 0.6)) / 12))} fill="#9c906c" opacity="0.55" />
      <path d={band((j) => 6.5 * (1 - j / 11.5))} fill={C} />
      <g fill="none" stroke="#4a422d" strokeLinecap="round" strokeLinejoin="round">
        {hind > 0 ? <g transform={`translate(-14,9) scale(${hind})`}><path d="M0,0 L-13,12 L2,21" strokeWidth="6" /><path d="M2,21 L-9,26 M2,21 L-4,29 M2,21 L3,29" strokeWidth="2.4" /></g> : null}
        {front > 0 ? <g transform={`translate(12,12) scale(${front})`}><path d="M0,0 L-5,10 L5,15" strokeWidth="4.2" /><path d="M5,15 L8,19 M5,15 L11,16 M5,15 L3,20" strokeWidth="1.8" /></g> : null}
      </g>
      <Lit d="M-20,0 C-18,-15 4,-20 18,-15 C30,-10 32,8 20,14 C4,20 -16,14 -20,0 Z" c={C} lit="ball" />
      <path d="M-10,10 C2,18 16,16 24,9 C16,12 0,12 -10,10 Z" fill="#c8bd97" opacity="0.8" />
      {gills > 0 ? <g opacity={gills} fill="none" stroke="#e0566f" strokeWidth="1.8" strokeLinecap="round">{[0, 1, 2].map((j) => <path key={j} d={`M${3 - j * 4},${-6 + j * 4} q-7,${-8 + 5 * j + Math.sin(TAU * 2 * p + j)} -13,${-5 + 5 * j} m4,-1 l-3,${j > 1 ? 4 : -4} m6,2 l-3,${j > 1 ? 4 : -4}`} />)}</g> : null}
      <Ball x={17} y={-5} r={4.2} color="#d9b23a" /><circle cx="18" cy="-5" r="2.2" fill="#111" />
      <path d="M29,2 q-3,3 -6,2" fill="none" stroke="#2b2618" strokeWidth="1.2" />
    </g>
  );
}

function Frog({ x, y, a = 0, leap = 0, stub = 0, breath = 0 }: { x: number; y: number; a?: number; leap?: number; stub?: number; breath?: number }) {
  const G = "#5fae3d", D = "#2f6b1e";
  return (
    <g transform={`translate(${x},${y}) rotate(${a})`} strokeLinejoin="round" strokeLinecap="round">
      {stub > 0 ? <path d={`M-30,-8 q${-14 * stub},-2 ${-26 * stub},6 q${12 * stub},4 ${28 * stub},2 Z`} fill="#6d7f3f" /> : null}
      <Lit d={`M-36,-4 C-36,-18 -14,-34 6,-37 C10,-46 24,-46 27,-37 C38,-34 44,-28 42,-21 C38,-14 ${31 + 2 * breath},${-9 + breath} 22,-6 C6,2 -26,4 -36,-4 Z`} c={G} stroke={D} />
      <path d={`M41,-20 C36,-14 ${31 + 2 * breath},${-9 + breath} 21,-7 C10,-2 -4,0 -14,-1 C2,-6 14,-16 41,-20 Z`} fill="#e9efc4" />
      <path d="M42,-22 Q30,-17 20,-20" fill="none" stroke={D} strokeWidth="1.4" />
      {[[-12, -24, 4], [0, -29, 3], [-22, -15, 3.4], [-2, -18, 3]].map(([u, v, r], j) => <ellipse key={j} cx={u} cy={v} rx={r * 1.3} ry={r} fill="#3d8226" opacity="0.8" />)}
      <Ball x={18} y={-38} r={6} color="#e5b833" /><ellipse cx="19" cy="-38" rx="3.6" ry="2" fill="#111" />
      <circle cx="9" cy="-27" r="3" fill="#8f9a4a" stroke={D} strokeWidth="0.8" />
      {/* hind leg: folded while sitting, straight in the jump */}
      <g fill="none">
        {[[D, 2], [G, 0]].map(([c, w]) => <path key={c} d={`M-22,-9 L${lerp(2, -40, leap)},${lerp(-3, 0, leap)} L${lerp(-28, -60, leap)},${lerp(3, 10, leap)}`} stroke={String(c)} strokeWidth={9 + +w} />)}
        {[[D, 5.4], [G, 3.6]].map(([c, w]) => <path key={c} d={`M${lerp(-28, -60, leap)},${lerp(3, 10, leap)} L${lerp(-4, -78, leap)},${lerp(5, 16, leap)} m-8,-2 l${lerp(8, -10, leap)},5`} stroke={String(c)} strokeWidth={w} />)}
        {[[D, 6.4], [G, 4.6]].map(([c, w]) => <path key={c} d={`M20,-10 L${lerp(16, 30, leap)},-1 L${lerp(24, 42, leap)},${lerp(5, 2, leap)}`} stroke={String(c)} strokeWidth={w} />)}
      </g>
    </g>
  );
}

const SPAWN = Array.from({ length: 24 }, (_, j) => { const a = j * 2.39996, r = 11.5 * Math.sqrt(j); return [150 + r * 1.35 * Math.cos(a), 128 + r * 0.85 * Math.sin(a)]; });

const frog: Mech = {
  title: t("From egg to frog", "Ձվից մինչև գորտ", "Из икринки в лягушку"),
  caps: [
    t("A frog lays hundreds of eggs in water. Each black dot is an embryo inside a ball of jelly.", "Գորտը ջրում դնում է հարյուրավոր ձվեր։ Յուրաքանչյուր սև կետ դոնդողի գնդի մեջ գտնվող սաղմ է։", "Лягушка откладывает в воду сотни икринок. Каждая чёрная точка — зародыш в шарике студня."),
    t("A tadpole hatches. It lives in water like a fish: it swims with its tail and breathes with gills.", "Դուրս է գալիս շերեփուկ։ Այն ապրում է ջրում ձկան պես․ լողում է պոչով և շնչում խռիկներով։", "Вылупляется головастик. Он живёт в воде как рыба: плавает хвостом и дышит жабрами."),
    t("Hind legs grow first, then front legs. Lungs develop and the tadpole comes up to gulp air.", "Սկզբում աճում են հետին, ապա առջևի ոտքերը։ Զարգանում են թոքերը, և շերեփուկը բարձրանում է օդ կուլ տալու։", "Сначала растут задние ноги, затем передние. Развиваются лёгкие, и головастик поднимается глотнуть воздуха."),
    t("The tail is absorbed and a young frog climbs onto land. It breathes with lungs and through its moist skin.", "Պոչը ներծծվում է, և երիտասարդ գորտը դուրս է գալիս ցամաք։ Այն շնչում է թոքերով և խոնավ մաշկով։", "Хвост рассасывается, и молодая лягушка выходит на сушу. Она дышит лёгкими и влажной кожей."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const hop = i === 3 ? seg(p, 0.3, 0.6) : 0, air = Math.sin(hop * Math.PI);
    const ring = i === 2 ? seg(p, 0.7, 1) : 0;
    const wave = Array.from({ length: 21 }, (_, j) => [j * 16, 60 + 1.6 * Math.sin(j * 0.9 + p * TAU)]);
    return (
      <g>
        <rect width="320" height="220" fill="url(#mat-sky)" />
        <path d={`${dOf(curve(wave, 3))} L320,220 L0,220 Z`} fill="#8fd0ee" /><path d={`${dOf(curve(wave, 3))} L320,220 L0,220 Z`} fill="url(#mat-water)" opacity="0.6" />
        <path d="M0,204 Q80,188 170,200 T320,192 V220 H0 Z" fill="#8a7445" />
        <path d="M236,220 C222,170 226,120 238,82 C246,60 268,54 320,52 V220 Z" fill="#8f6f3f" /><path d="M236,220 C222,170 226,120 238,82 C246,60 268,54 320,52 V220 Z" fill="url(#lit-face)" />
        <path d="M234,92 C240,62 262,54 320,50 V62 C272,64 250,72 234,92 Z" fill="url(#mat-grass)" />
        {[20, 30, 42].map((x, j) => { const s = 3 * Math.sin(p * TAU + j); return <g key={x} fill="none" stroke="#4d8a3a" strokeWidth="3" strokeLinecap="round"><path d={`M${x},206 Q${x - 4},120 ${x + s + j * 4},${16 + j * 10}`} />{j < 2 ? <path d={`M${x + s + j * 4},${16 + j * 10} v18`} stroke="#6b4423" strokeWidth="6" /> : null}</g>; })}
        {i === 0 ? SPAWN.map(([x, y], j) => (
          <g key={j} transform={`translate(${x + Math.sin(p * TAU + j)},${y + Math.cos(p * TAU + j * 2)})`}>
            <circle r="10" fill="#e8f6fb" fillOpacity="0.55" stroke="#fff" strokeOpacity="0.8" /><circle r="10" fill="url(#lit-ball)" opacity="0.35" />
            <ellipse rx={3.4 + 1.4 * k} ry={3.4 - 0.4 * k} fill="#241d12" transform={`rotate(${j * 50})`} />
          </g>
        )) : null}
        {i === 1 ? <Tadpole x={lerp(110, 168, k)} y={132 + 3 * Math.sin(p * TAU)} p={p} gills={1} /> : null}
        {i === 2 ? <Tadpole x={lerp(168, 178, k)} y={lerp(132, 79, seg(p, 0.45, 0.85))} a={-32 * seg(p, 0.45, 0.7)} p={p} gills={1 - seg(p, 0, 0.25)} hind={seg(p, 0.05, 0.35)} front={seg(p, 0.35, 0.6)} /> : null}
        {ring > 0 ? <ellipse cx="206" cy="60" rx={6 + 20 * ring} ry={2 + 3 * ring} fill="none" stroke="#fff" strokeWidth="1.5" opacity={1 - ring} /> : null}
        {i === 3 ? (
          <g>
            <Shadow x={274} y={58} r={34 * hop} height={air * 40} />
            <Frog x={lerp(176, 272, hop)} y={lerp(84, 53, hop) - 13 * air} a={-26 * air * (1 - hop) * 2 + 8 * air * hop} leap={air} stub={1 - seg(p, 0, 0.95)} breath={Math.sin(p * TAU * 5)} />
            {hop > 0 && hop < 1 ? [-1, 0, 1].map((g) => <circle key={g} cx={182 + g * 14 * hop} cy={62 - 40 * hop + 70 * hop * hop} r="2.4" fill="#dff3fc" />) : null}
          </g>
        ) : null}
        <Tag x={160} y={213}>{[
          T(lang, "Eggs (spawn)", "Ձկնկիթ", "Икра"),
          T(lang, "Tadpole with gills", "Խռիկներով շերեփուկ", "Головастик с жабрами"),
          T(lang, "Tadpole with legs", "Ոտքերով շերեփուկ", "Головастик с ногами"),
          T(lang, "Frog", "Գորտ", "Лягушка"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- butterfly metamorphosis ---------------- */

/** Right pair of wings of a monarch, its body at 0,0. */
const Wings = () => (
  <g strokeLinejoin="round">
    <Lit d="M2,2 C20,-2 46,6 47,22 C46,42 26,50 15,38 C7,28 3,16 1,8 Z" c="#ee8a2a" stroke="#1c1410" w={4} />
    <Lit d="M1,-9 C14,-42 50,-58 68,-50 C68,-32 52,-8 28,0 C14,4 4,4 1,-1 Z" c="#f2801e" stroke="#1c1410" w={4} />
    <path d="M2,-6 C20,-22 40,-38 60,-46 M2,-4 C22,-14 42,-18 58,-26 M2,4 C18,8 32,14 42,24 M2,8 C12,18 20,28 24,42" fill="none" stroke="#1c1410" strokeWidth="1.6" />
    {[[66, -46], [64, -37], [58, -27], [50, -17], [46, 17], [45, 27], [38, 37], [27, 43]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r="1.5" fill="#fff" />)}
  </g>
);

const LEAF = "M36,52 C84,18 226,20 290,76 C224,142 84,134 36,52 Z";

const butterfly: Mech = {
  title: t("Complete metamorphosis of a butterfly", "Թիթեռի լրիվ կերպարանափոխություն", "Полное превращение бабочки"),
  caps: [
    t("The butterfly lays tiny eggs on the leaf its caterpillars will eat.", "Թիթեռը մանր ձվեր է դնում այն տերևի վրա, որով սնվելու են թրթուրները։", "Бабочка откладывает крошечные яйца на лист, которым будут питаться гусеницы."),
    t("The larva, a caterpillar, hatches and does little but eat and grow, shedding its skin several times.", "Դուրս է գալիս թրթուրը, որը գրեթե միայն ուտում և աճում է՝ մի քանի անգամ մաշկափոխվելով։", "Вылупляется личинка, гусеница, которая почти только ест и растёт, несколько раз сбрасывая кожу."),
    t("The caterpillar turns into a pupa (chrysalis). Inside, its body is broken down and rebuilt.", "Թրթուրը վերածվում է հարսնյակի (քրիզալիդ)։ Ներսում նրա մարմինը քայքայվում և նորից կառուցվում է։", "Гусеница превращается в куколку. Внутри её тело разбирается и строится заново."),
    t("An adult butterfly comes out, pumps up its wings and flies off to find a mate. Egg, larva, pupa, adult: four stages.", "Դուրս է գալիս հասուն թիթեռը, ուղղում թևերը և թռչում զույգ գտնելու։ Ձու, թրթուր, հարսնյակ, հասուն միջատ․ չորս փուլ։", "Выходит взрослая бабочка, расправляет крылья и улетает искать пару. Яйцо, личинка, куколка, имаго: четыре стадии."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const sway = Math.sin(p * TAU);
    const rib = (x: number) => 52 + (x - 36) * 0.18 + 22 * Math.sin(((x - 36) / 254) * Math.PI);
    const size = 0.62 + 0.5 * k, headX = lerp(130, 226, k);
    const pump = seg(p, 0, 0.35), fly = seg(p, 0.45, 1);
    const flap = p < 0.45 ? 1 - 0.25 * Math.sin(seg(p, 0.3, 0.45) * Math.PI) : 0.2 + 0.8 * Math.abs(Math.cos(((p - 0.45) / 0.55) * Math.PI * 7));
    return (
      <g>
        <rect width="320" height="220" fill="#eef8ea" />
        {i > 1 ? <Glow x={300} y={10} r={60} opacity={0.5} /> : null}
        <Block x={-4} y={22} w={328} h={11} color="#8a5a2f" lit="bar" rx={5} />
        {[40, 110, 236].map((x) => <path key={x} d={`M${x},27 q12,-3 24,1`} fill="none" stroke="#5e3a1a" strokeWidth="1" />)}
        {i < 2 ? (
          <g transform={`rotate(${sway} 36 30)`}>
            <path d="M34,30 Q30,42 38,53" fill="none" stroke="#4d7c2a" strokeWidth="4" strokeLinecap="round" />
            <Lit d={LEAF} c="#6fbf4f" stroke="#3a7a26" w={1.4} />
            <path d={dOf(Array.from({ length: i ? 11 : 12 }, (_, j) => [38 + j * 22.6, rib(38 + j * 22.6)]))} fill="none" stroke="#d3eebb" strokeWidth="2.6" />
            {[1, 2, 3, 4, 5].map((j) => { const x = 48 + j * 36, y = rib(x); return <path key={j} d={`M${x},${y} q14,-14 ${j > 4 ? 16 : 30},-${j > 4 ? 14 : 24} M${x},${y} q14,12 ${j > 4 ? 14 : 28},${j > 4 ? 18 : 28}`} fill="none" stroke="#d3eebb" strokeWidth="1" opacity="0.8" />; })}
            {i === 1 ? [[272, 62, 13], [284, 78, 17], [262, 98, 13], [262, 74, 12]].map(([x, y, r], j) => <circle key={j} cx={x} cy={y} r={r * seg(k, j * 0.2, j * 0.2 + 0.35)} fill="#eef8ea" />) : null}
            {i === 0 ? [[104, 66], [128, 54], [150, 76], [176, 56], [200, 78]].map(([x, y], j) => (
              <g key={j} transform={`translate(${x},${y})`}>
                <ellipse cy="8" rx="8" ry="2.5" fill="#14532d" opacity="0.3" />
                <Lit d="M0,-10 C6,-8 8,2 6,8 H-6 C-8,2 -6,-8 0,-10 Z" c="#fbf3c8" lit="ball" stroke="#c9a94a" w={0.8} />
                <path d="M-3.4,7 C-4,0 -3,-6 0,-9 C3,-6 4,0 3.4,7 M0,-9 V8" fill="none" stroke="#d6bb66" strokeWidth="0.7" />
              </g>
            )) : null}
            {i === 1 ? (
              <g>
                {Array.from({ length: 12 }, (_, j) => {
                  // the last segment first; each one steps a little later than the one behind it
                  const step = Math.max(0, Math.sin(k * TAU * 5 - (11 - j) * 0.75)), x = headX - (11 - j) * 9.6 * size, y = rib(x) - (8 + 3.4 * step) * size;
                  return (
                    <g key={j} transform={`translate(${x},${y}) scale(${size})`}>
                      {[0, 1, 2, 5, 6, 7, 8].includes(11 - j) || j === 0 ? <path d={`M0,4 l${j > 8 ? 2 : -1},${7 + 3 * step}`} stroke="#1f1b16" strokeWidth={j > 8 ? 2 : 4} strokeLinecap="round" /> : null}
                      <ellipse rx="6.6" ry={j < 11 ? 8 : 7} fill="#f7e14b" /><path d="M-2.8,-7 Q-4.6,0 -2.8,7" stroke="#1f1b16" strokeWidth="2.4" fill="none" /><path d="M1.4,-7.6 Q-0.2,0 1.4,7.6" stroke="#fff" strokeWidth="2" fill="none" />
                      <ellipse rx="6.6" ry="8" fill="url(#lit-ball)" opacity="0.7" />
                    </g>
                  );
                })}
                <g transform={`translate(${headX + 6 * size},${rib(headX) - 9 * size}) scale(${size})`}>
                  <Ball x={0} y={0} r={6.4} color="#2a241c" /><path d="M-2,-6 q3,-9 9,-10 M0,-6 q6,-6 11,-5" fill="none" stroke="#1f1b16" strokeWidth="1.8" strokeLinecap="round" /><circle cx="3" cy="-1" r="1.4" fill="#fff" />
                </g>
              </g>
            ) : null}
          </g>
        ) : null}
        {i === 2 ? (
          <g transform={`rotate(${3 * sway} 160 32)`}>
            <path d="M160,32 V46" stroke="#1f1b16" strokeWidth="3" />
            <Lit d="M160,44 C178,46 190,58 190,78 C190,86 187,90 186,96 C186,122 172,146 160,150 C148,146 134,122 134,96 C133,90 130,86 130,78 C130,58 142,46 160,44 Z" c="#8fcf78" lit="ball" stroke="#4f8f3d" />
            <g opacity={seg(p, 0.45, 0.95) * 0.75}>
              <path d="M136,92 C140,124 152,142 160,147 C158,122 152,104 140,90 Z M184,92 C180,124 168,142 160,147 C162,122 168,104 180,90 Z" fill="#c9621a" stroke="#1c1410" strokeWidth="2" /><ellipse cx="160" cy="98" rx="7" ry="26" fill="#1c1410" />
            </g>
            <path d="M131,80 Q160,90 189,80" fill="none" stroke="#1f1b16" strokeWidth="2.4" /><path d="M131,82 Q160,92 189,82" fill="none" stroke="#f3c93f" strokeWidth="1.6" strokeDasharray="2.6 3" />
            {[[142, 130], [178, 130], [150, 62], [170, 62]].map(([x, y], j) => <Ball key={j} x={x} y={y} r={1.8} color="#f3c93f" />)}
            <path d="M135,98 Q160,108 185,98 M138,110 Q160,120 182,110" fill="none" stroke="#4f8f3d" strokeWidth="0.9" opacity="0.7" />
          </g>
        ) : null}
        {i === 3 ? (
          <g>
            <path d="M80,32 V44 C92,46 100,56 100,74 C98,102 90,122 80,128 C70,122 62,102 60,74 C60,56 68,46 80,44 Z" fill="#dfe8cf" fillOpacity="0.8" stroke="#a9b894" /><path d="M72,84 L80,128 L90,86" fill="#eef8ea" stroke="#a9b894" />
            <g transform={`translate(${lerp(112, 206, fly)},${lerp(114, 104, fly) - 5 * Math.sin(fly * Math.PI * 2) + (fly > 0 ? 5 * (1 - flap) : 0)}) rotate(${12 * fly})`}>
              {[-1, 1].map((g) => <g key={g} transform={`scale(${g * flap * lerp(0.35, 1.05, pump)},${lerp(0.55, 1.05, pump)})`}><Wings /></g>)}
              <path d="M-2,-17 q-6,-13 -14,-17 M2,-17 q6,-13 14,-17" fill="none" stroke="#1c1410" strokeWidth="1.4" /><circle cx="-16" cy="-34" r="1.8" /><circle cx="16" cy="-34" r="1.8" />
              <Lit d="M0,-20 C5,-19 5,-13 4,-10 C6,-4 5,4 3.4,8 C3,20 2,28 0,31 C-2,28 -3,20 -3.4,8 C-5,4 -6,-4 -4,-10 C-5,-13 -5,-19 0,-20 Z" c="#2a2019" lit="rod" />
            </g>
          </g>
        ) : null}
        <Tag x={160} y={205}>{[
          T(lang, "1. Egg", "1. Ձու", "1. Яйцо"),
          T(lang, "2. Larva (caterpillar)", "2. Թրթուր", "2. Личинка (гусеница)"),
          T(lang, "3. Pupa", "3. Հարսնյակ", "3. Куколка"),
          T(lang, "4. Adult", "4. Հասուն միջատ", "4. Имаго"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- seed germination ---------------- */

const BEAN = "M-19,2 C-21,-13 -7,-16 0,-12 C8,-16 21,-11 19,3 C17,14 6,11 0,7 C-6,12 -17,14 -19,2 Z";
const PEBBLES = scatter(30, 4, 116, 312, 96, 3);

const germinate: Mech = {
  title: t("How a bean seed germinates", "Ինչպես է ծլում լոբու սերմը", "Как прорастает семя фасоли"),
  caps: [
    t("The dry seed soaks up water and swells. Water wakes the embryo, and enzymes start to break down the stored food in the cotyledons.", "Չոր սերմը ներծծում է ջուր և ուռչում։ Ջուրն արթնացնում է սաղմը, և ֆերմենտները սկսում են քայքայել շաքիլներում պահեստավորված սնունդը։", "Сухое семя впитывает воду и набухает. Вода пробуждает зародыш, и ферменты начинают расщеплять запас питательных веществ в семядолях."),
    t("The radicle, the embryo's root, breaks out first and grows down, so the seedling is anchored and can drink.", "Առաջինը դուրս է գալիս սաղմնային արմատիկը և աճում դեպի ներքև, որ ծիլը ամրանա և կարողանա ջուր խմել։", "Первым выходит зародышевый корешок и растёт вниз, чтобы проросток закрепился и мог пить."),
    t("The shoot grows up in a hook, pulling the cotyledons out of the soil.", "Ցողունիկը աճում է դեպի վեր կեռի ձևով և հողից դուրս է քաշում շաքիլները։", "Стебелёк растёт вверх петлёй и вытягивает семядоли из почвы."),
    t("In the light the first true leaves open and turn green. Now the plant makes its own food by photosynthesis.", "Լույսի տակ բացվում և կանաչում են առաջին իսկական տերևները։ Այժմ բույսն ինքն է սնունդ պատրաստում ֆոտոսինթեզով։", "На свету раскрываются и зеленеют первые настоящие листья. Теперь растение само делает себе пищу фотосинтезом."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const root = i === 0 ? 0 : i === 1 ? k : 1, up = i < 2 ? 0 : i === 2 ? k : 1;
    const open = i === 3 ? k : 0, bent = Math.min(1, up * 5) * (1 - seg(up, 0.72, 1));
    const top = 148 - 82 * up, cx = 160 + 20 * bent, cy = top + 20 * bent;
    const stem = curve([[160, 156], [159, lerp(156, top, 0.5)], [160 + 5 * bent, top - 4 * bent], [cx, cy]]);
    const mix = seg(up, 0.6, 1);
    const main = curve([[160, 152], [161, 152 + 18 * root], [158, 152 + 36 * root], [160, 152 + 52 * root]]);
    const leaf = "M0,0 C-10,-14 -34,-20 -46,-4 C-34,8 -12,10 0,0 Z";
    return (
      <g>
        <rect width="320" height="110" fill="url(#mat-sky)" />
        {i >= 2 ? <g><Glow x={286} y={24} r={40} /><Ball x={286} y={24} r={14} color="#fbbf24" /></g> : null}
        <rect y="104" width="320" height="116" fill="#7b5330" /><rect y="104" width="320" height="116" fill="url(#lit-face)" />
        <path d="M0,108 Q40,100 80,105 T160,104 T240,106 T320,103 V112 H0 Z" fill="#5f3e21" />
        {PEBBLES.map((q, j) => <ellipse key={j} cx={q.x} cy={q.y} rx={1.6 + (j % 4)} ry={1.2 + (j % 3)} fill={j % 3 ? "#4f3319" : "#a98a63"} />)}
        {i === 0 ? Array.from({ length: 8 }, (_, j) => {
          const s = (p * 2 + j / 8) % 1, a = (j / 8) * TAU + 0.3;
          return <circle key={j} cx={160 + Math.cos(a) * lerp(52, 17, s)} cy={148 + Math.sin(a) * lerp(34, 11, s)} r="2.8" fill="#7cc9f2" opacity={Math.sin(s * Math.PI)} />;
        }) : null}
        {root > 0.02 ? (
          <g fill="none" strokeLinecap="round" stroke="#f4e6c6">
            {[[0.35, -1, 22], [0.5, 1, 24], [0.68, -1, 16], [0.8, 1, 13]].map(([s, g, l], j) => {
              const n = seg(root, s, s + 0.2) * (1 + 0.3 * up), q = along(main, s);
              return n > 0 ? <path key={j} d={`M${q.x},${q.y} q${g * l * 0.5 * n},${3 * n} ${g * l * n},${11 * n}`} strokeWidth="2.2" /> : null;
            })}
            <path d={dOf(main)} stroke="#b89a68" strokeWidth="6.4" /><path d={dOf(main)} strokeWidth="4.8" />
            {root > 0.6 ? <path d={`M${main.slice(8).map((q) => `${q[0]},${q[1]} h5 m-10,0 h5`).join("M")}`} strokeWidth="0.7" /> : null}
          </g>
        ) : null}
        {up > 0.02 ? <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={dOf(stem)} stroke="#6b9638" strokeWidth="7.4" /><path d={dOf(stem)} stroke="#a9cf6b" strokeWidth="5.4" /><path d={dOf(stem)} stroke="#e6f5c8" strokeWidth="1.4" transform="translate(-1.2,0)" /></g> : null}
        {/* the first true leaves on their own short stem */}
        {open > 0 ? (
          <g>
            <path d={`M160,${top} V${top - 24 * open}`} stroke="#8fbf55" strokeWidth="4" strokeLinecap="round" />
            {[1, -1].map((g) => <g key={g} transform={`translate(160,${top - 24 * open}) scale(${g * lerp(0.15, 1.05, open)},${lerp(0.15, 1.05, open)}) rotate(${lerp(70, 6, open)})`}><Lit d={leaf} c="#4fa83d" stroke="#2f7a22" /><path d="M0,0 Q-22,-8 -42,-4 M-14,-4 l-7,-7 M-14,-4 l-8,5 M-26,-6 l-6,-5 M-26,-6 l-7,5" fill="none" stroke="#c4e8a6" strokeWidth="1" /></g>)}
          </g>
        ) : null}
        {/* the seed: whole, then its two cotyledons */}
        {[1, -1].map((g) => (
          <g key={g} transform={`translate(${cx},${cy}) scale(${i ? 1 : lerp(0.74, 1, k)}) rotate(${lerp(0, g > 0 ? 100 : -100, up ? bent * 0.9 + mix * 0.45 : 0)}) translate(${mix * 13 * (g > 0 ? 1 : -1)},0) rotate(${open * g * 30})`} opacity={1}>
            {g < 0 && up < 0.05 ? null : <Lit d={BEAN} c="#e3c99a" lit="ball" stroke="#8c6a35" />}
            <path d={BEAN} fill="#8fc45a" opacity={mix * 0.9} />
          </g>
        ))}
        {i === 0 ? <path d={`M${160 - 11 * (1 - k)},142 q4,4 9,1 M165,140 q4,3 8,1`} stroke="#8c6a35" fill="none" opacity={1 - k} /> : null}
        <Tag x={160} y={215}>{[
          T(lang, "Swelling", "Ուռչում", "Набухание"),
          T(lang, "The root comes first", "Առաջինը արմատն է", "Первым идёт корешок"),
          T(lang, "The shoot rises", "Ցողունիկը բարձրանում է", "Стебелёк поднимается"),
          T(lang, "First true leaves", "Առաջին իսկական տերևները", "Первые настоящие листья"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- breathing ---------------- */

const breathing: Mech = {
  title: t("How we breathe in and out", "Ինչպես ենք ներշնչում և արտաշնչում", "Как мы делаем вдох и выдох"),
  caps: [
    t("Breathing in: the diaphragm contracts and flattens, the rib muscles lift the ribs. The chest gets bigger, the pressure in the lungs falls and air rushes in.", "Ներշնչում․ ստոծանին կծկվում և հարթվում է, միջկողային մկանները բարձրացնում են կողերը։ Կրծքավանդակը մեծանում է, թոքերում ճնշումն ընկնում է, և օդը ներս է հոսում։", "Вдох: диафрагма сокращается и уплощается, межрёберные мышцы поднимают рёбра. Грудная клетка увеличивается, давление в лёгких падает, и воздух входит."),
    t("Breathing out: the muscles relax, the diaphragm domes up again and the elastic lungs shrink, pushing air out.", "Արտաշնչում․ մկանները թուլանում են, ստոծանին նորից գմբեթաձև բարձրանում է, և առաձգական թոքերը փոքրանում են՝ դուրս մղելով օդը։", "Выдох: мышцы расслабляются, диафрагма снова поднимается куполом, упругие лёгкие сжимаются и выталкивают воздух."),
    t("At rest a person takes about 16–18 breaths a minute, moving roughly half a litre of air each time.", "Հանգստի վիճակում մարդը րոպեում կատարում է մոտ 16–18 շնչառություն՝ ամեն անգամ տեղաշարժելով մոտ կես լիտր օդ։", "В покое человек делает около 16–18 вдохов в минуту, каждый раз прокачивая примерно пол-литра воздуха."),
  ],
  draw: (i, p, lang) => {
    const k = i === 0 ? ease(p) : i === 1 ? 1 - ease(p) : (1 - Math.cos(p * TAU)) / 2;
    const d = lerp(46, 20, k), w = lerp(76, 83, k), lift = -7 * k;
    const dia = (x: number) => 184 - d * Math.sqrt(Math.max(0, 1 - ((x - 160) / w) ** 2));
    const half = (g: number) => {
      const out = w - 8;
      const side = curve([[-13, dia(147) - 5], [g > 0 ? -30 : -13, 128], [-15, 86], [-30, 54 + lift / 2], [-0.78 * out, 82 + lift], [-0.97 * out, 126], [-out, dia(160 - out) - 5]]);
      const base = Array.from({ length: 9 }, (_, j) => { const x = lerp(-out, -13, j / 8); return [x, dia(160 + x) - 5]; });
      return `${dOf([...side, ...base].map(([x, y]) => [160 - g * x, y]))}Z`;
    };
    // the air moves exactly as fast as the lungs fill or empty
    const air = [-1, 1].map((g) => curve([[160, -4], [160, 40], [160, 74], [160 + g * 20, 92], [160 + g * 40, 116], [160 + g * 46, 138]]));
    const rib = (y: number, g: number) => `M${160 + g * (w + 4)},${y + 20 + lift} Q${160 + g * (w - 2)},${y + 6 + lift * 1.3} ${160 + g * 46},${y + lift * 1.2}`;
    return (
      <g>
        <rect width="320" height="220" fill="#f3f7fc" />
        <path d={`M136,0 V22 C134,36 96,38 74,50 C${54 - 5 * k},62 ${56 - 7 * k},120 ${62 - 6 * k},204 H${258 + 6 * k} C${264 + 7 * k},120 ${266 + 5 * k},62 246,50 C224,38 186,36 184,22 V0 Z`} fill="#f6d5bb" stroke="#c98f66" />
        <path d={`M${160 - w - 6},196 C${160 - w - 10},130 96,60 140,48 H180 C224,60 ${160 + w + 10},130 ${160 + w + 6},196 Z`} fill="#8f4a45" opacity="0.35" />
        {[-1, 1].map((g) => <Lit key={g} d={half(g)} c="#ef9c9c" lit="ball" stroke="#b4525a" />)}
        <path d={`M${160 - w * 0.82},104 Q130,128 147,150 M${160 + w * 0.8},96 Q196,126 186,152 M${160 - w * 0.62},92 L147,104`} fill="none" stroke="#b4525a" strokeWidth="1.2" opacity="0.7" />
        <g transform={`translate(0,${dia(170) - 156})`}><Lit d="M150,112 C158,104 172,104 180,112 C194,122 190,142 178,152 C164,146 148,134 150,112 Z" c="#c2433d" lit="ball" stroke="#8b2621" /></g>
        {/* windpipe with its rings, bronchi and their branches */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[["#7b97ad", 1.6], ["#dcebf5", 0]].map(([c, x]) => (
            <g key={c} stroke={String(c)}>
              <path d="M160,-4 V76" strokeWidth={14 + +x} />
              <path d="M160,74 Q146,84 134,98 M160,74 Q174,84 186,98" strokeWidth={8 + +x} />
              <path d="M134,98 L118,108 M134,98 L128,124 M186,98 L202,108 M186,98 L194,124" strokeWidth={4 + +x} />
              <path d="M118,108 L106,106 M118,108 L108,122 M128,124 L118,138 M128,124 L134,140 M202,108 L214,106 M202,108 L212,122 M194,124 L204,138" strokeWidth={2 + +x * 0.7} />
            </g>
          ))}
          {[6, 16, 26, 36, 46, 56, 66].map((y) => <path key={y} d={`M154,${y} q6,3 12,0`} stroke="#7b97ad" strokeWidth="1.6" />)}
        </g>
        {air.map((c, g) => [0, 1, 2, 3, 4].map((j) => { const s = (k * 1.6 + j / 5 + g * 0.1) % 1, q = along(c, s); return <circle key={`${g}${j}`} cx={q.x} cy={q.y} r="2.8" fill={i === 1 || (i === 2 && p > 0.5) ? "#64748b" : "#0284c7"} opacity={Math.min(1, 6 * s, 6 * (1 - s))} />; }))}
        {[56, 78, 100, 122, 144].map((y) => [-1, 1].map((g) => <g key={`${y}${g}`} fill="none" strokeLinecap="round"><path d={rib(y, g)} stroke="#a59574" strokeWidth="7" /><path d={rib(y, g)} stroke="#f7efdc" strokeWidth="5" /></g>))}
        {[["#8b3a2b", 7], ["#d9705a", 4.6]].map(([c, s]) => <path key={c} d={dOf(Array.from({ length: 25 }, (_, j) => { const x = 160 + w * Math.sin((j / 24 - 0.5) * Math.PI); return [x, dia(x)]; }))} fill="none" stroke={String(c)} strokeWidth={s} strokeLinecap="round" />)}
        {i < 2 ? [-1, 1].map((g) => { const y = lerp(150, 172, i ? 1 - p : p), h = i ? -1 : 1; return <path key={g} d={`M${160 + g * 34},${y - 8 * h} v${12 * h} m-5,${-4 * h} l5,${7 * h} l5,${-7 * h}`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={0.9 * Math.sin(p * Math.PI)} />; }) : null}
        <Tag x={160} y={214}>{[
          T(lang, "Inhale: diaphragm down", "Ներշնչում․ ստոծանին իջնում է", "Вдох: диафрагма опускается"),
          T(lang, "Exhale: diaphragm up", "Արտաշնչում․ ստոծանին բարձրանում է", "Выдох: диафрагма поднимается"),
          T(lang, "16–18 breaths a minute", "Րոպեում 16–18 շնչառություն", "16–18 вдохов в минуту"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- natural selection: peppered moth ---------------- */

/** A resting moth with its wings spread flat on the bark. */
function Moth({ x, y, a, dark, o = 1 }: { x: number; y: number; a: number; dark: boolean; o?: number }) {
  const c = dark ? "#2b2826" : "#eef0ea", e = dark ? "#0c0a09" : "#a3a69d";
  return (
    <g opacity={o} transform={`translate(${x},${y}) rotate(${a})`}>
      <path d="M0,-3 C-8,-6 -17,-2 -19,5 C-13,6 -9,11 -4,10 L0,4 L4,10 C9,11 13,6 19,5 C17,-2 8,-6 0,-3 Z" fill={c} stroke={e} strokeWidth="0.8" />
      <path d="M-14,3 q3,-3 5,1 t5,1 M14,3 q-3,-3 -5,1 t-5,1" fill="none" stroke={dark ? "#4b4643" : "#7c7f76"} strokeWidth="0.9" />
      {[[-10, -1], [-6, 7], [10, -1], [6, 7]].map(([u, v], j) => <circle key={j} cx={u} cy={v} r="0.9" fill={dark ? "#57504c" : "#4b4e47"} />)}
      <ellipse cy="1.5" rx="1.9" ry="6" fill={dark ? "#171412" : "#cfd2c8"} />
      <path d="M-1,-4 q-3,-4 -6,-4 M1,-4 q3,-4 6,-4" fill="none" stroke={e} strokeWidth="0.8" />
    </g>
  );
}

const MOTHS = scatter(12, -6, -6, 12, 12, 7).map((q, j) => ({ x: 112 + (j % 3) * 48 + q.x + (Math.floor(j / 3) % 2 ? -5 : 5), y: 30 + Math.floor(j / 3) * 46 + q.y, a: ((j * 67) % 70) - 35 }));
/** The pale moths the birds find, in the order they fly over them. */
const EATEN = [1, 2, 5, 3, 7, 11, 10, 9];
const LICHEN = [[104, 36, 17], [186, 72, 20], [122, 118, 18], [208, 152, 19], [150, 60, 12], [100, 176, 15], [160, 180, 14], [214, 24, 13], [168, 128, 11]];

const selection: Mech = {
  title: t("Natural selection: the peppered moth", "Բնական ընտրություն․ կեչու ֆշտաթիթեռ", "Естественный отбор: берёзовая пяденица"),
  caps: [
    t("In clean English woods most peppered moths were pale and hard to see on pale, lichen-covered bark. A few dark ones were easy prey.", "Անգլիայի մաքուր անտառներում կեչու ֆշտաթիթեռների մեծ մասը բաց գույնի էր և դժվար էր տեսնել քարաքոսով պատված բաց կեղևի վրա։ Մի քանի մուգերը հեշտ զոհ էին։", "В чистых английских лесах большинство берёзовых пядениц было светлыми и незаметными на светлой коре с лишайниками. Немногие тёмные были лёгкой добычей."),
    t("In the 1800s factory soot killed the lichens and blackened the trees near cities such as Manchester.", "1800-ականներին գործարանային մուրը ոչնչացրեց քարաքոսերը և սևացրեց ծառերը Մանչեսթերի նման քաղաքների մոտ։", "В XIX веке фабричная сажа уничтожила лишайники и зачернила деревья около таких городов, как Манчестер."),
    t("Now the pale moths stood out, and birds ate more of them. The dark ones more often survived and had young.", "Այժմ բաց թիթեռներն աչքի էին ընկնում, և թռչուններն ավելի շատ էին դրանք ուտում։ Մուգերն ավելի հաճախ էին գոյատևում և սերունդ տալիս։", "Теперь светлые бабочки бросались в глаза, и птицы чаще их съедали. Тёмные чаще выживали и давали потомство."),
    t("By the end of the century most moths near Manchester were dark. When the air was cleaned in the late 1900s, the pale form came back.", "Դարի վերջում Մանչեսթերի մոտ թիթեռների մեծ մասը մուգ էր։ Երբ 1900-ականների վերջին օդը մաքրվեց, բաց ձևը վերադարձավ։", "К концу века большинство бабочек около Манчестера были тёмными. Когда в конце XX века воздух очистили, светлая форма вернулась."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const soot = i === 0 ? 0 : i === 1 ? k : 1;
    const flight = curve([[330, 20], ...EATEN.map((j) => [MOTHS[j].x + 14, MOTHS[j].y - 8]), [330, 150]], 8);
    const pos = Math.min(1, p / 0.94) * 9;
    const bird = flight[Math.min(flight.length - 1, Math.floor(pos * 8))], next = flight[Math.min(flight.length - 1, Math.floor(pos * 8) + 1)];
    const bx = lerp(bird[0], next[0], (pos * 8) % 1), by = lerp(bird[1], next[1], (pos * 8) % 1);
    const eaten = (j: number) => i === 2 && EATEN.includes(j) && pos > EATEN.indexOf(j) + 1;
    const darkAt = (j: number) => (i === 3 ? j % 6 !== 1 : j % 6 === 0);
    const left = MOTHS.filter((_, j) => !eaten(j)).length;
    const darkCount = MOTHS.filter((_, j) => darkAt(j)).length;
    const wing = Math.sin(p * TAU * 12);
    return (
      <g>
        <rect width="320" height="220" fill="#cfe8b8" /><rect width="320" height="220" fill="#8d8f8c" opacity={soot * 0.55} />
        {[[22, 40, 34], [44, 100, 40], [14, 160, 36], [288, 60, 40], [306, 130, 38], [276, 178, 30]].map(([x, y, r], j) => <circle key={j} cx={x} cy={y} r={r} fill={j % 2 ? "#7fb45f" : "#96c574"} opacity={0.7 - 0.45 * soot} />)}
        <path d="M78,0 H242 C238,70 240,140 250,198 H70 C80,140 82,70 78,0 Z" fill="#cbc8bd" />
        <path d="M78,0 H242 C238,70 240,140 250,198 H70 C80,140 82,70 78,0 Z" fill="#2d2a28" opacity={soot * 0.92} />
        <path d="M78,0 H242 C238,70 240,140 250,198 H70 C80,140 82,70 78,0 Z" fill="url(#lit-rod)" opacity="0.7" />
        {[92, 112, 131, 150, 171, 190, 210, 228].map((x, j) => <path key={x} d={`M${x},0 q${j % 2 ? 6 : -6},26 0,52 t${j % 3 ? -3 : 4},58 t${j % 2 ? 4 : -4},88`} fill="none" stroke={soot > 0.5 ? "#0c0a09" : "#8f8b7e"} strokeWidth={1.2 + (j % 3) * 0.6} strokeDasharray={`${30 + j * 5} 7`} opacity="0.7" />)}
        <g opacity={1 - soot}>
          {LICHEN.map(([x, y, r], j) => <g key={j}>{[0, 1, 2, 3, 4].map((m) => <circle key={m} cx={x + r * 0.62 * Math.cos(m * 1.257 + j)} cy={y + r * 0.5 * Math.sin(m * 1.257 + j)} r={r * 0.42} fill={m % 2 ? "#e3ead3" : "#d3dfbf"} />)}<circle cx={x} cy={y} r={r * 0.4} fill="#eef2e2" /></g>)}
        </g>
        {MOTHS.map((q, j) => eaten(j) ? null : i === 3 && darkAt(j) !== (j % 6 === 0) ? <g key={j}><Moth {...q} dark={false} o={EATEN.includes(j) ? 0 : 1 - seg(k, 0.2, 0.7)} /><Moth {...q} dark o={seg(k, 0.1 + (j % 5) * 0.08, 0.5 + (j % 5) * 0.08)} /></g> : <Moth key={j} {...q} dark={darkAt(j)} o={i === 3 && EATEN.includes(j) ? seg(k, 0.2, 0.7) : 1} />)}
        {i === 2 ? (
          <g transform={`translate(${bx},${by}) scale(${next[0] > bird[0] ? -1 : 1},1)`}>
            <path d={`M4,-2 C10,${-8 - 16 * wing} 22,${-10 - 18 * wing} 30,${-4 - 16 * wing} C22,0 12,4 4,3 Z`} fill="#6d5236" stroke="#3f2d1a" strokeWidth="0.8" />
            <Lit d="M-15,-4 C-12,-11 -2,-10 6,-6 C16,-3 24,0 34,4 L32,9 C20,8 8,11 -2,8 C-10,6 -16,1 -15,-4 Z" c="#8a6a48" stroke="#4a3620" w={0.8} />
            <path d="M-14,0 C-8,8 4,10 10,7 C2,3 -6,0 -14,0 Z" fill="#e58b4a" />
            <path d="M-14,-5 l-9,3 l9,2 Z" fill="#3b3b3b" /><circle cx="-9" cy="-5" r="1.7" fill="#111" /><circle cx="-9.5" cy="-5.5" r="0.6" fill="#fff" />
            <path d={`M2,-1 C6,${-14 - 16 * wing} 18,${-18 - 18 * wing} 28,${-10 - 18 * wing} C22,-2 12,4 2,4 Z`} fill="#7a5c3c" stroke="#4a3620" strokeWidth="0.8" />
          </g>
        ) : null}
        <Tag x={160} y={213}>{T(lang, `Dark moths: ${darkCount} of ${left}`, `Մուգ թիթեռներ․ ${darkCount}-ը ${left}-ից`, `Тёмных бабочек: ${darkCount} из ${left}`)}</Tag>
      </g>
    );
  },
};

/* ---------------- cardiac cycle ---------------- */

const AORTA = curve([[190, 132], [184, 106], [168, 74], [163, 38], [180, 14], [210, 11], [230, 26], [232, 52]]);
const PULM = curve([[146, 130], [152, 106], [166, 78], [186, 50], [214, 36], [280, 34]]);
const VEINS = [curve([[100, -4], [102, 40], [110, 84], [130, 112], [138, 146]]), curve([[78, 206], [80, 140], [96, 104], [126, 104], [136, 140]]), curve([[322, 72], [250, 74], [214, 82], [208, 112], [206, 146]]), curve([[322, 94], [250, 92], [212, 88], [208, 112], [206, 146]])];

const heartcycle: Mech = {
  title: t("One heartbeat, step by step", "Սրտի մեկ զարկը քայլ առ քայլ", "Одно сердцебиение шаг за шагом"),
  caps: [
    t("Atrial systole (about 0.1 s): the two atria contract and top up the ventricles through the open valves.", "Նախասրտերի սիստոլա (մոտ 0,1 վ)․ երկու նախասրտերը կծկվում են և բաց փականներով լրացնում փորոքները։", "Систола предсердий (около 0,1 с): оба предсердия сокращаются и дополняют желудочки через открытые клапаны."),
    t("Ventricular systole (about 0.3 s): the ventricles squeeze. The valves to the atria snap shut (the 'lub') and blood is pushed into the aorta and the pulmonary artery.", "Փորոքների սիստոլա (մոտ 0,3 վ)․ փորոքները սեղմվում են։ Նախասրտերի հետ կապող փականները փակվում են (առաջին տոնը), և արյունը մղվում է աորտա և թոքային զարկերակ։", "Систола желудочков (около 0,3 с): желудочки сжимаются. Клапаны к предсердиям захлопываются (первый тон), и кровь выталкивается в аорту и лёгочную артерию."),
    t("Diastole (about 0.4 s): the whole heart rests. The valves of the arteries close (the 'dub') and veins refill the atria. At 75 beats a minute the cycle takes 0.8 s.", "Դիաստոլա (մոտ 0,4 վ)․ ամբողջ սիրտը հանգստանում է։ Զարկերակների փականները փակվում են (երկրորդ տոնը), և երակները նորից լցնում են նախասրտերը։ Րոպեում 75 զարկի դեպքում ցիկլը տևում է 0,8 վ։", "Диастола (около 0,4 с): всё сердце отдыхает. Клапаны артерий закрываются (второй тон), вены снова наполняют предсердия. При 75 ударах в минуту цикл длится 0,8 с."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const atria = i === 0 ? lerp(1, 0.76, k) : i === 1 ? lerp(0.76, 1, k) : 1;
    const vent = i === 0 ? lerp(0.93, 1, k) : i === 1 ? lerp(1, 0.72, k) : lerp(0.72, 0.93, k);
    const av = i === 1 ? 1 - seg(p, 0, 0.1) : i === 2 ? seg(p, 0.08, 0.2) : 1;
    const out = i === 1 ? seg(p, 0.06, 0.16) : i === 2 ? 1 - seg(p, 0, 0.1) : 0;
    const about = (x: number, y: number, s: number) => `translate(${x},${y}) scale(${s}) translate(${-x},${-y})`;
    const lab = (x: number, y: number, s: string) => <text x={x} y={y} textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff" stroke="#1e1b4b" strokeWidth="2.6" paintOrder="stroke">{s}</text>;
    const tube = (pts: number[][], w: number, c: string) => <g fill="none" strokeLinejoin="round"><path d={dOf(pts)} stroke="#4c1d24" strokeOpacity="0.55" strokeWidth={w + 2.4} /><path d={dOf(pts)} stroke={c} strokeWidth={w} /><path d={dOf(pts)} stroke="#fff" strokeOpacity="0.3" strokeWidth={w * 0.3} transform={`translate(${-w * 0.16},${-w * 0.12})`} /></g>;
    const flow = (pts: number[][], a: number, b: number, c: string, go: number, n = 4) => Array.from({ length: n }, (_, j) => { const s = (go + j / n) % 1, q = along(pts, lerp(a, b, s)); return <circle key={`${pts[0]}${j}`} cx={q.x} cy={q.y} r="3.4" fill={c} stroke="#fff" strokeWidth="1" opacity={Math.min(1, 6 * s, 6 * (1 - s))} />; });
    /** Two flaps hinged at x1 and x2: they hang open or meet in the middle. */
    const valve = (x1: number, x2: number, y: number, o: number, dir: number, a = 0) => {
      const h = (x2 - x1) / 2;
      return <path transform={`rotate(${a} ${x1 + h} ${y})`} d={`M${x1},${y} L${x1 + lerp(h, 2, o)},${y + dir * lerp(4, h * 1.05, o)} M${x2},${y} L${x2 - lerp(h, 2, o)},${y + dir * lerp(4, h * 1.05, o)}`} stroke="#fff3dc" strokeWidth="3" strokeLinecap="round" fill="none" />;
    };
    const B = "#3568c9", R = "#dc3b34";
    return (
      <g>
        <rect width="320" height="220" fill="#fdf4f3" />
        {tube(VEINS[0].slice(0, 14), 17, B)}{tube(VEINS[1].slice(0, 16), 17, B)}
        {tube(VEINS[2].slice(0, 12), 11, R)}{tube(VEINS[3].slice(0, 12), 11, R)}
        <g transform={about(170, 112, 1 - (1 - vent) * 0.12)}>
          <Lit d="M82,78 C80,48 118,44 140,58 C158,50 176,52 190,58 C208,44 246,50 246,80 C246,98 240,104 242,120 C244,158 216,192 190,200 C158,206 116,178 98,142 C90,126 82,104 82,78 Z" c="#cc6257" lit="ball" stroke="#7f2a24" w={1.4} />
          <path d="M150,196 C168,180 172,150 170,112" fill="none" stroke="#a5443b" strokeWidth="1" opacity="0.6" />
        </g>
        <path d="M118,96 H144 V126 H118 Z" fill={B} opacity={av} /><path d="M194,94 H220 V124 H194 Z" fill={R} opacity={av} />
        <g transform={about(112, 82, atria)}><Lit d="M89,80 C88,60 108,54 122,60 C138,66 142,84 136,98 C130,110 104,110 96,100 C91,94 89,88 89,80 Z" c={B} lit="ball" stroke="#1f3f86" /></g>
        <g transform={about(212, 80, atria)}><Lit d="M187,82 C186,64 204,58 218,60 C234,62 240,74 238,86 C234,100 206,104 194,98 C189,94 187,88 187,82 Z" c={R} lit="ball" stroke="#8f1d1d" /></g>
        {tube(AORTA, 17, R)}{tube(PULM, 18, B)}
        <g transform={about(138, 142, vent)}><Lit d="M106,124 C116,114 142,112 157,118 C161,142 168,164 174,182 C146,178 116,152 106,124 Z" c={B} lit="ball" stroke="#1f3f86" /></g>
        <g transform={about(205, 142, vent)}><Lit d="M183,120 C198,112 220,112 228,121 C230,148 212,174 196,184 C188,166 183,142 183,120 Z" c={R} lit="ball" stroke="#8f1d1d" /></g>
        {valve(118, 144, 112, av, 1)}{valve(196, 222, 110, av, 1)}
        {valve(145, 161, 104, out, -1, 22)}{valve(175, 191, 102, out, -1, -20)}
        {i === 0 ? <g>{flow(VEINS[0], 0.55, 0.98, "#93c5fd", k * 1.5)}{flow(VEINS[2], 0.6, 0.98, "#fecaca", k * 1.5)}</g> : null}
        {i === 1 ? <g>{flow(PULM, 0.02, 1, "#93c5fd", k * 1.5, 6)}{flow(AORTA, 0.02, 1, "#fecaca", k * 1.5, 6)}</g> : null}
        {i === 2 ? <g>{VEINS.map((v, j) => <g key={j}>{flow(v, 0.02, 0.96, j < 2 ? "#93c5fd" : "#fecaca", k * 1.5, 5)}</g>)}</g> : null}
        {lab(112, 82, T(lang, "RA", "ԱՆ", "ПП"))}
        {lab(214, 82, T(lang, "LA", "ՁՆ", "ЛП"))}
        {lab(138, 148, T(lang, "RV", "ԱՓ", "ПЖ"))}
        {lab(205, 148, T(lang, "LV", "ՁՓ", "ЛЖ"))}
        <Tag x={160} y={215}>{[
          T(lang, "Atria contract · 0.1 s", "Նախասրտերը կծկվում են · 0,1 վ", "Сокращаются предсердия · 0,1 с"),
          T(lang, "Ventricles contract · 0.3 s", "Փորոքները կծկվում են · 0,3 վ", "Сокращаются желудочки · 0,3 с"),
          T(lang, "Diastole · 0.4 s", "Դիաստոլա · 0,4 վ", "Диастола · 0,4 с"),
        ][i]}</Tag>
      </g>
    );
  },
};

/* ---------------- genetic drift ---------------- */

const BEETLES = scatter(20, -9, -3, 18, 6, 11).map((q, j) => ({ x: 40 + (j % 5) * 60 + q.x, y: 30 + Math.floor(j / 5) * 45 + q.y, a: (j * 97) % 360 }));
/** Three brown and one green beetle that happen to live through the flood. */
const SURVIVORS = [2, 5, 8, 16];
const TUFTS = scatter(40, 0, 6, 320, 190, 21);

function Beetle({ x, y, a, c, p, o = 1, s = 1 }: { x: number; y: number; a: number; c: string; p: number; o?: number; s?: number }) {
  const w = 1.4 * Math.sin(p * TAU * 6 + x);
  return (
    <g opacity={o} transform={`translate(${x},${y}) rotate(${a}) scale(${s})`}>
      <path d={`M-4,-5 l${-4 + w},-6 M1,-6 l${-w},-6 M6,-5 l${4 + w},-5 M-4,5 l${-4 - w},6 M1,6 l${w},6 M6,5 l${4 - w},5 M13,-2 q4,-3 6,-6 M13,2 q4,3 6,6`} stroke="#1c1917" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <circle cx="11.5" r="4" fill="#26211c" /><ellipse cx="7" rx="4.4" ry="6" fill={c} />
      <ellipse cx="-2" rx="10" ry="7.6" fill={c} /><ellipse cx="-2" rx="10" ry="7.6" fill="url(#lit-ball)" stroke="#1c1917" strokeWidth="0.8" />
      <path d="M7,0 H-12" stroke="#1c1917" strokeWidth="0.9" />
    </g>
  );
}

const drift: Mech = {
  title: t("Genetic drift: evolution by chance", "Գենային դրեյֆ․ էվոլյուցիա պատահականությամբ", "Дрейф генов: эволюция случайностью"),
  caps: [
    t("A population of 20 beetles: 10 green and 10 brown. Colour makes no difference to survival here.", "20 բզեզից բաղկացած պոպուլյացիա․ 10 կանաչ և 10 դարչնագույն։ Այստեղ գույնը գոյատևման վրա չի ազդում։", "Популяция из 20 жуков: 10 зелёных и 10 бурых. Окраска здесь на выживание не влияет."),
    t("A flood kills most of them at random. By pure luck the four survivors are three brown and one green.", "Ջրհեղեղը պատահականորեն սպանում է նրանց մեծ մասին։ Զուտ բախտի բերմամբ փրկված չորսից երեքը դարչնագույն են, մեկը՝ կանաչ։", "Наводнение случайно губит большинство. По чистой случайности из четырёх выживших трое бурые и один зелёный."),
    t("The survivors breed. The new population is three quarters brown, although nature selected nothing.", "Փրկվածները բազմանում են։ Նոր պոպուլյացիայի երեք քառորդը դարչնագույն է, թեև բնությունը ոչինչ չի ընտրել։", "Выжившие размножаются. Новая популяция на три четверти бурая, хотя природа ничего не отбирала."),
    t("In small populations chance can even wipe out an allele. When a few settlers start a new population, this is called the founder effect.", "Փոքր պոպուլյացիաներում պատահականությունը կարող է նույնիսկ վերացնել ալելը։ Երբ մի քանի վերաբնակիչներ նոր պոպուլյացիա են սկսում, դա կոչվում է հիմնադրի էֆեկտ։", "В малых популяциях случай может даже полностью убрать аллель. Когда новую популяцию основывают несколько особей, это называют эффектом основателя."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p);
    const G = "#35b34a", B = "#a2692c";
    const greenAt = (j: number) => (i < 2 ? j % 2 === 1 : j % 4 === 1 && (i === 2 || k < 0.12 + 0.17 * Math.floor(j / 4)));
    const shown = BEETLES.map((_, j) => j).filter((j) => i !== 1 || SURVIVORS.includes(j));
    const greens = shown.filter(greenAt).length;
    // the flood crosses the meadow from left to right
    const front = lerp(-10, 720, i === 1 ? Math.min(1, p / 0.85) : 0), back = front - 380;
    const edge = (x: number, g: number) => Array.from({ length: 12 }, (_, j) => [x + g * 9 * Math.sin(j * 1.3 + p * TAU * 2), j * 20]);
    return (
      <g>
        <rect width="320" height="220" fill="#b9dc92" /><rect width="320" height="220" fill="url(#lit-face)" opacity="0.4" />
        {TUFTS.map((q, j) => <path key={j} d={`M${q.x},${q.y} q-1,-5 -4,-7 M${q.x},${q.y} v-8 M${q.x},${q.y} q1,-5 4,-7`} stroke={j % 3 ? "#7fb556" : "#94c76b"} strokeWidth="1.3" fill="none" />)}
        {BEETLES.map((q, j) => {
          const c = greenAt(j) ? G : B, saved = SURVIVORS.includes(j);
          if (i === 1 && !saved) {
            const wash = Math.max(0, front - 30 - q.x);
            return wash > 170 ? null : <Beetle key={j} x={q.x + wash * 0.7} y={q.y + 6 * Math.sin(wash / 14)} a={q.a + wash * 2} c={c} p={p} o={1 - seg(wash, 60, 170)} />;
          }
          if (i === 2 && !saved) {
            const m = BEETLES[SURVIVORS.reduce((a, b) => Math.hypot(BEETLES[a].x - q.x, BEETLES[a].y - q.y) < Math.hypot(BEETLES[b].x - q.x, BEETLES[b].y - q.y) ? a : b)];
            const s = seg(p, 0.05 + (j % 4) * 0.06, 0.55 + (j % 4) * 0.06);
            return s > 0 ? <Beetle key={j} x={lerp(m.x, q.x, s)} y={lerp(m.y, q.y, s)} a={q.a} c={c} p={p} s={0.3 + 0.7 * s} /> : null;
          }
          return <Beetle key={j} {...q} c={c} p={p} />;
        })}
        {i === 1 ? <g><path d={`${dOf(curve(edge(front, 1), 3))} L${back},220 ${dOf(curve(edge(back, 0.6), 3).reverse()).replace("M", "L")} Z`} fill="#4fa6d8" opacity="0.72" /><path d={dOf(curve(edge(front, 1), 3))} fill="none" stroke="#f3fbff" strokeWidth="5" opacity="0.9" />{[40, 95, 150, 205].map((d, j) => <path key={d} d={dOf(curve(edge(front - d, 0.8), 3))} fill="none" stroke="#dff3fc" strokeWidth="1.6" opacity="0.6" strokeDasharray={`${20 + j * 6} 16`} />)}</g> : null}
        <Tag x={160} y={213}>{T(lang, `Green: ${greens} of ${shown.length}`, `Կանաչ․ ${greens}-ը ${shown.length}-ից`, `Зелёных: ${greens} из ${shown.length}`)}</Tag>
      </g>
    );
  },
};

/* ---------------- limiting factor ---------------- */

const STAVES: Array<[ReturnType<typeof t>, number, string]> = [
  [t("light", "լույս", "свет"), 150, "#facc15"],
  [t("water", "ջուր", "вода"), 112, "#38bdf8"],
  [t("nitrogen", "ազոտ", "азот"), 80, "#a78bfa"],
  [t("warmth", "ջերմություն", "тепло"), 140, "#f97316"],
  [t("phosphorus", "ֆոսֆոր", "фосфор"), 128, "#f472b6"],
  [t("potassium", "կալիում", "калий"), 136, "#4ade80"],
];

const limiting: Mech = {
  title: t("The limiting factor: Liebig's barrel", "Սահմանափակող գործոն․ Լիբիխի տակառը", "Ограничивающий фактор: бочка Либиха"),
  caps: [
    t("Picture a barrel whose staves are the things a plant needs: light, water, nitrogen, warmth, phosphorus, potassium.", "Պատկերացրու տակառ, որի տախտակները բույսին անհրաժեշտ գործոններն են․ լույս, ջուր, ազոտ, ջերմություն, ֆոսֆոր, կալիում։", "Представь бочку, клёпки которой — то, что нужно растению: свет, вода, азот, тепло, фосфор, калий."),
    t("The barrel holds water only up to its shortest stave. Here nitrogen is shortest, so the harvest is limited by nitrogen, however good the rest is.", "Տակառը ջուր է պահում միայն մինչև ամենակարճ տախտակը։ Այստեղ ամենակարճը ազոտն է, ուստի բերքը սահմանափակված է ազոտով, որքան էլ լավ լինեն մնացածները։", "Бочка держит воду только до самой короткой клёпки. Здесь короче всех азот, поэтому урожай ограничен азотом, как бы хорошо ни было остальное."),
    t("Add nitrogen and the level rises, until the next shortest stave, water, stops it. Adding more of a factor that is not limiting changes nothing.", "Ավելացրու ազոտ, և մակարդակը կբարձրանա, մինչև որ այն կանգնեցնի հաջորդ ամենակարճ տախտակը՝ ջուրը։ Ոչ սահմանափակող գործոնի ավելացումը ոչինչ չի փոխում։", "Добавь азот — и уровень поднимется, пока его не остановит следующая короткая клёпка, вода. Добавлять то, что не ограничивает, бесполезно."),
  ],
  draw: (i, p, lang) => {
    const h = (j: number) => (j === 2 && i === 2 ? lerp(80, 146, seg(p, 0, 0.45)) : STAVES[j][1]);
    const least = Math.min(...STAVES.map((_, j) => h(j)));
    const level = i === 0 ? 0 : i === 1 ? 80 * seg(p, 0.05, 0.6) : lerp(80, 112, seg(p, 0.12, 0.7));
    const full = level > least - 1.5, low = i === 2 && p > 0.2 ? 1 : 2, base = 184;
    /** Edge e (0…6) of the staves at height y: the barrel is widest in the middle and round in front. */
    const at = (e: number, y: number) => [160 + (e - 3) * (31 - 4 * ((y - 75) / 75) ** 2), base - y + 8 * (1 - ((e - 3) / 3) ** 2)];
    const stave = (a: number, b: number, y: number) => `${dOf([0, 0.25, 0.5, 0.75, 1].map((s) => at(a, y * s)))} ${dOf([1, 0.75, 0.5, 0.25, 0].map((s) => at(b, y * s))).replace("M", "L")} Z`;
    const round = (y: number) => dOf(Array.from({ length: 13 }, (_, j) => at(j / 2, y)));
    const wide = at(6, level)[0] - 160, lip = at(low + 0.5, least);
    const drip = Array.from({ length: 5 }, (_, j) => (p * 4 + j / 5) % 1);
    return (
      <g>
        <rect width="320" height="220" fill="#eef5fb" />
        <Shadow x={160} y={200} r={104} />
        {/* the far inside wall, the water, then the staves in front of it */}
        <path d={`M${at(0, 0).join(",")} L${dOf([0.25, 0.5, 0.75, 1].map((s) => at(0, 108 * s))).slice(1)} A93,10 0 0 1 ${at(6, 108).join(",")} L${dOf([0.75, 0.5, 0.25, 0].map((s) => at(6, 108 * s))).slice(1)} Z`} fill="#5b3a1c" />
        {[1, 2, 3, 4, 5].map((e) => <path key={e} d={`M${at(e, 0)[0]},${base} L${at(e, 108)[0]},${base - 108}`} stroke="#3f2712" strokeWidth="1.2" />)}
        {i > 0 && !(i === 1 && p < 0.02) ? <g><path d={`M157,0 C159,60 158,100 157.6,${base - level} H162.4 C162,100 161,60 163,0 Z`} fill="#8fd0f2" stroke="#5aa9d6" strokeWidth="0.6" /><ellipse cx="160" cy={base - level} rx={Math.max(1, wide)} ry="9" fill="#6fc0ea" stroke="#d9f1fd" /><ellipse cx="160" cy={base - level} rx={8 + 10 * ((p * 4) % 1)} ry={2 + 2 * ((p * 4) % 1)} fill="none" stroke="#fff" opacity={1 - ((p * 4) % 1)} /></g> : null}
        {STAVES.map(([name, , c], j) => {
          const [x, y] = at(j + 0.5, h(j));
          return (
            <g key={j}>
              <path d={stave(j, j + 1, h(j))} fill="#c68f52" /><path d={stave(j, j + 1, h(j))} fill={c} opacity="0.5" /><path d={stave(j, j + 1, h(j))} fill="url(#lit-rod)" opacity="0.6" stroke="#5b3a1c" strokeWidth="1.2" />
              <text x={x} y={y + 7} transform={`rotate(-90 ${x} ${y + 7})`} dy="3.4" textAnchor="end" fontSize="10" fontWeight="900" fill="#1e1b4b" stroke="#fff" strokeOpacity="0.75" strokeWidth="2.6" paintOrder="stroke">{L(name, lang)}</text>
            </g>
          );
        })}
        {level > 1 ? <g><path d={stave(0, 6, level)} fill="#38a5e0" opacity="0.26" /><path d={round(level)} fill="none" stroke="#0e74ad" strokeWidth="1.6" strokeDasharray="5 3" /></g> : null}
        {[7, 24].map((y) => <g key={y} fill="none"><path d={round(y)} stroke="#475569" strokeWidth="8" /><path d={round(y + 1)} stroke="#cbd5e1" strokeWidth="2.4" /></g>)}
        {i > 0 && full ? (
          <g>
            <path d={`M${lip[0] - 10},${lip[1] - 1} Q${lip[0]},${lip[1] + 4} ${lip[0] + 10},${lip[1] - 1} C${lip[0] + 9},${lip[1] + 30} ${lip[0] + 5},160 ${lip[0] + 4},202 H${lip[0] - 4} C${lip[0] - 5},160 ${lip[0] - 9},${lip[1] + 30} ${lip[0] - 10},${lip[1] - 1} Z`} fill="#7ecbf3" opacity="0.88" />
            {drip.map((s, j) => <path key={j} d={`M${lip[0] + (j - 2) * 2.4 * (1 - s / 2)},${lerp(lip[1] + 4, 194, s * s)} v7`} stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />)}
            <ellipse cx={lip[0]} cy="203" rx="26" ry="4.5" fill="#7ecbf3" opacity="0.9" />
          </g>
        ) : null}
        <Tag x={160} y={217}>{[
          T(lang, "Six factors", "Վեց գործոն", "Шесть факторов"),
          T(lang, "Limiting factor: nitrogen", "Սահմանափակող գործոն՝ ազոտ", "Ограничивающий фактор: азот"),
          T(lang, "Now water limits", "Հիմա սահմանափակում է ջուրը", "Теперь ограничивает вода"),
        ][i]}</Tag>
      </g>
    );
  },
};

export const BIO_B: Record<string, Mech> = { reflex, frog, butterfly, germinate, breathing, selection, heartcycle, drift, limiting };
