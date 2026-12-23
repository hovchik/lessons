"use client";

import { t } from "../labels";
import type { Mech } from "./types";
import type { ReactNode } from "react";
import { Ball, Block, Glow, Shadow } from "./draw";
import { Adult, Arrow, Desk, Dial, Drop, FlatHand, Flame, Forearm, Front, GREEN, Glass, Grip, Ground, HeadSide, K, Kid, Lit, Mark, Mobile, Pill, Pour, RED, SKIN, SKIN_D, Side, Sky, Steam, Stones, Stream, Sun, Teepee, Tinder, Tree, Tx, Walk, bone, cyc, lerp, part, turn, wob, type Pt } from "./howto-draw";

/* How-to step players, grades 5–8. */

/* ---------------- grade 5: drinking water from a river ---------------- */

/** A glass cooking pot, so that what happens to the water can be seen. */
const Pot = ({ x, y, w = 110, h = 66, fill = 0, tilt = 0, pivot, lid, children }: { x: number; y: number; w?: number; h?: number; fill?: number; tilt?: number; pivot?: Pt; lid?: boolean; children?: ReactNode }) => (
  <g>
    <Glass x={x} y={y} w={w} h={h} rx={9} fill={fill} tilt={tilt} pivot={pivot} c="#a9dcf5">
      {[-1, 1].map((s) => <path key={s} d={`M${x + s * (w / 2)},${y - h + 12} h${s * 11} v9 h${-s * 11}`} stroke="#475569" strokeWidth="5" fill="none" strokeLinejoin="round" />)}
      <Block x={x - w / 2 - 2} y={y - h - 2} w={w + 4} h={5} rx={2} color="#94a3b8" lit="bar" />
      {children}
    </Glass>
    {lid ? <g><Lit d={`M${x - w / 2 - 3},${y - h - 1} Q${x},${y - h - 20} ${x + w / 2 + 3},${y - h - 1} Z`} c="#b6c2cf" lit="bar" stroke="#64748b" /><Ball x={x} y={y - h - 14} r={5} color="#1f2937" /></g> : null}
  </g>
);

/** Muddy water: the big grains sink first (Stokes), then the fine ones, and leave a layer on the bottom. */
const Mud = ({ x, y, t: time }: { x: number; y: number; t: number }) => (
  <g>
    <rect x={x - 34} y={y - 100} width={68} height={98} rx={9} fill="#9a6b3a" opacity={0.62 * (1 - time * 0.88)} />
    <path d={`M${x - 34},${y - 1} V${y - 13 * time} Q${x - 10},${y - 17 * time} ${x + 6},${y - 13 * time} T${x + 34},${y - 14 * time} V${y - 1} Z`} fill="#7a4f24" />
    {Array.from({ length: 34 }, (_, k) => {
      const r = 0.9 + (k % 4) * 0.55, y0 = y - 96 + ((k * 53) % 84);
      return <circle key={k} cx={x - 30 + ((k * 37) % 60)} cy={Math.min(y - 5 - (k % 3) * 3, y0 + time * r * r * 62)} r={r} fill="#5f3b17" />;
    })}
  </g>
);

const Bottle = ({ x, y, a = 0, level = 1 }: { x: number; y: number; a?: number; level?: number }) => {
  const d = "M-46,-15 Q-50,-15 -50,-10 V10 Q-50,15 -46,15 H18 C30,15 32,6 42,5.5 V-5.5 C32,-6 30,-15 18,-15 Z";
  return (
    <g transform={`translate(${x},${y}) rotate(${a})`}>
      <path d={d} fill="#dff1fb" opacity="0.8" /><path d={`M-49,-13 Q-50,0 -49,13 H${lerp(-49, 20, level)} C${lerp(-49, 29, level)},13 ${lerp(-49, 32, level)},5 ${lerp(-49, 38, level)},4 V-4 C${lerp(-49, 32, level)},-5 ${lerp(-49, 29, level)},-13 ${lerp(-49, 20, level)},-13 Z`} fill="#8ed3f5" opacity="0.75" />
      <path d={d} fill="url(#lit-bar)" stroke="#7fb4d0" strokeWidth="1.4" /><path d="M-34,-15 V15 M-22,-15 V15 M-10,-15 V15" stroke="#fff" strokeWidth="1.6" opacity="0.7" />
      <Block x={41} y={-7} w={10} h={14} rx={2} color="#2f6fd0" lit="bar" />
    </g>
  );
};

const Sheep = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Shadow x={0} y={0} r={20} />
    {[-11, -6, 7, 12].map((a) => <path key={a} d={`M${a},-10 V0`} stroke="#3f3a36" strokeWidth="2.8" strokeLinecap="round" />)}
    <Lit d="M-17,-12 a7,7 0 0 1 1,-11 a8,7 0 0 1 11,-6 a8,7 0 0 1 12,0 a8,7 0 0 1 10,8 a7,7 0 0 1 -3,11 a8,6 0 0 1 -10,2 a9,6 0 0 1 -12,0 a7,5 0 0 1 -9,-4 Z" c="#f6f3ec" />
    <Lit d="M-14,-24 C-20,-27 -27,-20 -29,-13 Q-28,-9 -24,-10 C-20,-12 -15,-14 -14,-24 Z" c="#4a443f" /><path d="M-17,-24 l5,-3 l0,5 Z" fill="#4a443f" /><circle cx={-22} cy={-18} r={0.9} fill="#fff" />
  </g>
);

const riverwater: Mech = {
  title: t("Making river water safe to drink", "Ինչպես գետի ջուրը դարձնել խմելու համար անվտանգ", "Как сделать речную воду безопасной для питья"),
  hint: t("Clean-looking water can still carry germs. Only boiling or proper treatment kills them.", "Մաքուր տեսք ունեցող ջուրն էլ կարող է մանրէներ պարունակել։ Դրանք սպանում է միայն եռացնելը կամ հատուկ մշակումը։", "Даже прозрачная вода может нести микробы. Их убивает только кипячение или правильная обработка."),
  caps: [
    t("Take water from a flowing stream, upstream from animals, villages and roads. Never from a still, green pond.", "Ջուր վերցրու հոսող առվից՝ կենդանիներից, գյուղերից և ճանապարհներից վերև։ Երբեք՝ կանգնած, կանաչած լճակից։", "Набирай воду из проточного ручья, выше по течению от животных, деревень и дорог. Никогда из стоячего зелёного пруда."),
    t("Let it stand for half an hour. Sand and mud sink to the bottom.", "Թող կես ժամ կանգնի։ Ավազն ու ցեխը նստում են հատակին։", "Дай ей постоять полчаса. Песок и муть осядут на дно."),
    t("Pour the clearer top part through a clean cloth folded several times. The cloth catches dirt, but not germs!", "Վերևի ավելի մաքուր մասը լցրու մի քանի անգամ ծալված մաքուր կտորի միջով։ Կտորը բռնում է կեղտը, բայց ոչ մանրէները։", "Перелей верхнюю, более чистую часть через сложенную в несколько слоёв чистую ткань. Ткань задержит грязь, но не микробов!"),
    t("Boil it hard, with big bubbles, for 1 minute. High in the mountains, above 2000 m, boil for 3 minutes.", "Եռացրու ուժեղ՝ մեծ պղպջակներով, 1 րոպե։ Բարձր լեռներում՝ 2000 մ-ից բարձր, եռացրու 3 րոպե։", "Кипяти сильно, с крупными пузырями, 1 минуту. Высоко в горах, выше 2000 м, — 3 минуты."),
    t("Let it cool under a lid and pour it into a clean bottle. Now it is safe to drink.", "Թող սառչի կափարիչի տակ և լցրու մաքուր շշի մեջ։ Հիմա այն անվտանգ է խմելու համար։", "Дай остыть под крышкой и перелей в чистую бутылку. Теперь её можно пить."),
    t("No fire? Fill a clear plastic bottle with clear water and lay it in full sun for 6 hours (2 days if it is cloudy).", "Կրակ չկա՞։ Թափանցիկ պլաստիկ շիշը լցրու պարզ ջրով և դիր արևի տակ 6 ժամով (ամպամած օրերին՝ 2 օր)։", "Нет огня? Налей прозрачную воду в прозрачную пластиковую бутылку и положи на яркое солнце на 6 часов (в пасмурную погоду — на 2 дня)."),
  ],
  draw: (i, p, lang) => {
    if (i === 0) {
      const dip = Math.sin(part(p, 0, 0.8) * Math.PI) * 8;
      return (
        <g>
          <Sky /><path d="M0,58 L50,22 L92,50 L140,14 L200,56 L250,30 L320,60 V80 H0 Z" fill="#8ea3b8" /><path d="M126,24 L140,14 L156,25 L148,29 L140,24 L133,30 Z M42,28 L50,22 L60,29 L52,31 Z" fill="#fff" /><Ground y={60} />
          <path d="M0,112 C80,100 180,126 320,108 V160 C200,176 90,152 0,166 Z" fill="#2f86c9" /><path d="M0,112 C80,100 180,126 320,108 V160 C200,176 90,152 0,166 Z" fill="url(#mat-water)" />
          {Array.from({ length: 9 }, (_, j) => { const x = cyc(p, j / 9) * 360 - 20, v = 122 + (j % 4) * 11; return <path key={j} d={`M${x},${v + Math.sin(x / 60) * 4} q8,-4 16,0 t16,0`} stroke="#fff" strokeWidth="1.8" fill="none" opacity="0.75" />; })}
          <Tree x={24} y={84} s={1.1} /><Sheep x={262} y={98} /><Sheep x={300} y={92} s={0.8} />
          <Side hip={[78, 88]} u={0.86} kid lean={52} nod={4} feet={[[74, 110], [64, 108]]} hands={[[112, 108 + dip], [110, 106 + dip]]} shirt="#e0662f" />
          <g transform={`translate(122,${128 + dip}) scale(0.34)`}><Pot x={0} y={0} fill={0.8} /></g>
          <Mark x={132} y={74} ok r={11} />
          <Arrow d="M126,146 H196" c="#0c4a6e" w={3} /><Tx x={160} y={140} s={t("flow", "հոսք", "течение")} lang={lang} fill="#0c3a5e" size={11} />
          <Tx x={244} y={44} s={t("animals: go upstream", "կենդանիներ․|գնա՛ հոսանքն ի վեր", "животные: иди|выше по течению")} lang={lang} size={10} />
          <ellipse cx={226} cy={197} rx={66} ry={18} fill="#3f5f24" /><ellipse cx={226} cy={196} rx={62} ry={15} fill="#7f9a3a" />{[[186, 194], [206, 203], [250, 202], [266, 194]].map(([a, b]) => <ellipse key={a} cx={a} cy={b} rx={8} ry={3} fill="#4d7a2a" />)}
          <Tx x={222} y={199} s={t("still pond", "կանգնած լճակ", "стоячий пруд")} lang={lang} size={10} fill="#fff" /><Mark x={292} y={186} ok={false} r={11} />
        </g>
      );
    }
    if (i === 1) return (
      <g><Desk y={186} />
        <Shadow x={136} y={204} r={44} />
        <Glass x={136} y={202} w={72} h={134} fill={0.76} c="#b9dff0"><Mud x={136} y={201} t={p} /></Glass>
        <Dial x={254} y={72} r={34} f={p / 2} /><Tx x={254} y={128} s={t("30 min", "30 րոպե", "30 мин")} lang={lang} size={15} w={900} />
        <Tx x={248} y={176} s={t("mud sinks", "ցեխը նստում է", "муть оседает")} lang={lang} size={11} fill="#7a4a12" /><Arrow d="M206,172 C194,178 186,186 176,192" c="#a16207" />
      </g>
    );
    if (i === 2) {
      const tilt = lerp(0, 52, part(p, 0, 0.45)), pivot: Pt = [112, 82], lip = turn([128, 22], pivot, tilt), run = p > 0.3 && p < 0.86;
      return (
        <g><Desk y={196} />
          <Glass x={92} y={126} w={72} h={104} tilt={tilt} pivot={pivot} fill={0.72 * (1 - part(p, 0.3, 0.86) * 0.6)} c="#b9dff0"><path d="M57,125 V114 Q80,108 94,114 T127,112 V125 Z" fill="#7a4f24" /></Glass>
          {run ? <Pour from={lip} to={[206, 142]} p={p} w={7} /> : null}
          <Pot x={206} y={212} w={104} h={66} fill={0.62 * part(p, 0.38, 0.95)} />
          <Lit d="M140,146 Q148,138 160,140 Q206,176 252,140 Q264,138 272,146 L268,166 Q258,158 250,150 Q206,190 162,150 Q154,158 144,166 Z" c="#f7f1e1" stroke="#c9b98f" /><path d="M170,150 Q206,172 242,150 M176,146 Q206,162 236,146" stroke="#cdbf98" strokeWidth="1.2" fill="none" />
          <ellipse cx={206} cy={152} rx={22 * part(p, 0.36, 0.7)} ry={5 * part(p, 0.36, 0.7)} fill="#8a5a2b" opacity="0.5" />
          {p > 0.38 ? [0, 1, 2, 3].map((j) => { const f = cyc(p * 4, j / 4); return <Drop key={j} x={190 + j * 11} y={168 + f * f * 32} s={3} />; }) : null}
          <Pill x={264} y={112} s={t("clean cloth", "մաքուր կտոր", "чистая ткань")} lang={lang} w={80} size={10} />
        </g>
      );
    }
    if (i === 3) return (
      <g><Desk y={196} wall="#eaf0f4" top="#94a3b8" />
        <Block x={50} y={182} w={180} h={26} rx={5} color="#334155" />
        {[96, 118, 140, 162, 184].map((x, j) => <path key={x} d={`M${x - 5},182 Q${x - 6},${170 + Math.sin(p * 31.4 + j * 2) * 1.5} ${x},${160 + Math.sin(p * 37.7 + j) * 2} Q${x + 6},${170 + Math.sin(p * 31.4 + j * 2) * 1.5} ${x + 5},182 Z`} fill="#3b82f6" stroke="#93c5fd" strokeWidth="1" />)}
        <path d="M74,160 H206 M88,160 V182 M192,160 V182" stroke="#1f2937" strokeWidth="4" />
        <Pot x={140} y={158} w={124} h={82} fill={0.72} />
        <path d={`M80,99 ${Array.from({ length: 12 }, (_, j) => `Q${85 + j * 10},${99 - 6 * Math.abs(Math.sin(p * Math.PI * 6 + j * 1.7))} ${90 + j * 10},99`).join(" ")} V106 H80 Z`} fill="#d3eefb" />
        {Array.from({ length: 16 }, (_, j) => { const f = cyc(p * 3, (j * 0.37) % 1); return <circle key={j} cx={88 + ((j * 31) % 104) + Math.sin(f * 9 + j) * 3} cy={152 - f * f * 52} r={1.8 + f * (3.2 + (j % 3))} fill="#fff" fillOpacity="0.55" stroke="#fff" />; })}
        <Steam x={140} y={74} p={p} n={7} h={66} w={24} c="#b8c6d4" />
        <Pill x={272} y={64} s={t("1 min", "1 րոպե", "1 мин")} lang={lang} w={70} size={13} fill="#fee2e2" stroke={RED} color={RED} />
        <path d="M244,130 L262,102 L272,114 L284,96 L306,130 Z" fill="#8ea3b8" /><path d="M277,107 L284,96 L291,107 L285,105 Z" fill="#fff" />
        <Tx x={274} y={145} s={t("mountains:|3 min", "լեռներում՝|3 րոպե", "в горах:|3 мин")} lang={lang} size={10.5} />
      </g>
    );
    if (i === 4) {
      const cool = p < 0.42, tilt = lerp(0, 38, part(p, 0.44, 0.6)), pivot: Pt = [128, 86], lip = turn([146, 54], pivot, tilt), got = part(p, 0.6, 0.92);
      return (
        <g><Desk y={190} />
          {cool ? <g><Shadow x={92} y={202} r={56} /><Pot x={92} y={200} w={108} h={66} fill={0.7} lid /><g opacity={1 - p / 0.42}><Steam x={92} y={126} p={p} h={40} /></g><Tx x={92} y={84} s={t("cool down", "սառչում է", "остывает")} lang={lang} size={12} /></g>
            : <Pot x={92} y={120} w={108} h={66} fill={0.7 * (1 - got * 0.55)} tilt={tilt} pivot={pivot} />}
          {p > 0.58 && got < 1 ? <Pour from={lip} to={[212, 98]} p={p} w={6} /> : null}
          <Shadow x={212} y={206} r={24} />
          <Lit d="M196,88 H228 L216,108 V116 H208 V108 Z" c="#e0662f" />
          <Glass x={212} y={204} w={42} h={84} rx={9} fill={0.86 * got} c="#8ed3f5" />
          <path d="M191,124 Q194,116 205,114 H219 Q230,116 233,124" fill="#dff1fb" stroke="#94a3b8" strokeWidth="1.6" />
          <Mark x={276} y={74} ok r={15} />
        </g>
      );
    }
    return (
      <g>
        <Sky /><Sun x={56} y={42} r={19} p={p} /><Ground y={118} fill="#b9a27a" />
        <Shadow x={196} y={186} r={96} /><path d="M70,176 L128,134 H300 L286,186 H86 Z" fill="#475569" /><path d="M70,176 L128,134 H300 L286,186 H86 Z" fill="url(#lit-face)" />
        {[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${92 + j * 26},${48 + j * 2} L${142 + j * 26},${146 - j * 1}`} stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="10 8" strokeDashoffset={-p * 72} opacity="0.75" />)}
        <g transform="translate(198,158) scale(1.25)"><ellipse cx={0} cy={15} rx={52} ry={6} fill="url(#lit-shadow)" /><Bottle x={0} y={0} a={-4} /></g>
        <Pill x={236} y={26} s={t("6 hours in full sun", "6 ժամ արևի տակ", "6 часов на солнце")} lang={lang} w={120} size={10.5} fill="#fff7ed" stroke="#f59e0b" color="#9a3412" />
        <Pill x={236} y={58} s={t("cloudy: 2 days", "ամպամած՝ 2 օր", "пасмурно: 2 дня")} lang={lang} w={100} size={10} />
      </g>
    );
  },
};

/* ---------------- grade 5: reading a map with a compass ---------------- */

const Hut = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-6} y={-5} width={12} height={11} fill="#475569" /><path d="M-9,-4 L0,-13 L9,-4 Z" fill="#8a2f2f" /></g>;

/** The map sheet, 156 × 136, drawn round its middle. */
const MapSheet = ({ a, lang }: { a: number; lang: "en" | "hy" | "ru" }) => (
  <g transform={`translate(122,112) rotate(${a})`}>
    <rect x={-75} y={-64} width={156} height={136} rx={3} fill="#0f172a" opacity="0.18" />
    <rect x={-78} y={-68} width={156} height={136} rx={3} fill="#fbf7e6" stroke="#b8ae8e" strokeWidth="1.2" />
    <path d="M-39,-68 V68 M0,-68 V68 M39,-68 V68 M-78,-34 H78 M-78,0 H78 M-78,34 H78" stroke="#b9cfe0" strokeWidth="0.8" />
    <path d="M-62,-42 C-50,-56 -24,-52 -18,-40 C-14,-28 -30,-20 -44,-22 C-58,-22 -70,-30 -62,-42 Z" fill="#86cbee" stroke="#3b8fc0" strokeWidth="1" /><path d="M-24,-30 C-8,-18 -2,4 10,14 C20,24 44,52 46,68" stroke="#3b8fc0" strokeWidth="1.8" fill="none" />
    <path d="M-72,14 C-58,4 -36,8 -32,20 C-28,34 -50,42 -64,36 C-74,32 -78,22 -72,14 Z" fill="#bfe3ad" />{[[-62, 20], [-50, 17], [-42, 26], [-56, 29], [-66, 29]].map(([x, y]) => <path key={x} d={`M${x},${y + 4} l-4,0 l4,-9 l4,9 Z`} fill="#3f9142" />)}
    {[0, 1, 2, 3].map((j) => <ellipse key={j} cx={44 + j} cy={12 - j} rx={28 - j * 7.4} ry={19 - j * 5} fill="none" stroke="#a5692a" strokeWidth="1.1" transform="rotate(-14 44 12)" />)}
    <path d="M-60,58 C-34,34 -20,40 -8,14 C4,-14 18,-26 42,-46" stroke="#d62f2f" strokeWidth="2.2" strokeDasharray="6 4" fill="none" />
    <Hut x={46} y={-46} />
    <path d="M66,-34 V-52 M66,-60 l5,12 h-10 Z" stroke="#b91c1c" strokeWidth="1.5" fill="#b91c1c" /><Tx x={66} y={-24} s={t("N", "Հս", "С")} lang={lang} size={9.5} fill="#b91c1c" w={900} />
  </g>
);

const Compass = ({ x, y, r = 24, needle, plate = 0 }: { x: number; y: number; r?: number; needle: number; plate?: number }) => (
  <g>
    <g transform={`rotate(${plate} ${x} ${y})`}>
      <rect x={x - r * 1.15} y={y - r * 1.8} width={r * 2.3} height={r * 3.2} rx={6} fill="#e6f3fa" opacity="0.72" stroke="#64748b" strokeWidth="1.3" /><path d={`M${x},${y - r * 1.66} l4,8 h-8 Z`} fill="#b91c1c" />
      <circle cx={x} cy={y} r={r * 1.06} fill="#1f2937" /><circle cx={x} cy={y} r={r * 0.92} fill="#fdfdfb" />
      {Array.from({ length: 24 }, (_, j) => <line key={j} x1={x} y1={y - r * 0.9} x2={x} y2={y - r * (j % 6 ? 0.8 : 0.66)} stroke="#1f2937" strokeWidth={j % 6 ? 0.7 : 1.6} transform={`rotate(${j * 15} ${x} ${y})`} />)}
    </g>
    <g transform={`rotate(${needle} ${x} ${y})`}>
      <path d={`M${x},${y - r * 0.82} L${x + 4},${y} H${x - 4} Z`} fill="#dc2626" /><path d={`M${x},${y - r * 0.82} L${x + 4},${y} H${x} Z`} fill="#991b1b" />
      <path d={`M${x},${y + r * 0.82} L${x + 4},${y} H${x - 4} Z`} fill="#f1f5f9" stroke="#64748b" strokeWidth="0.6" />
    </g>
    <Ball x={x} y={y} r={2.8} color="#c9a227" />
    <circle cx={x} cy={y} r={r * 0.92} fill="url(#mat-glass)" />
  </g>
);

const orientmap: Mech = {
  title: t("Map and compass", "Քարտեզ և կողմնացույց", "Карта и компас"),
  hint: t("On almost every map, the top edge is north.", "Գրեթե ամեն քարտեզի վրա վերևի եզրը հյուսիսն է։", "Почти на любой карте верхний край — это север."),
  caps: [
    t("A map shows the land from above. The top of the map is north.", "Քարտեզը ցույց է տալիս տեղանքը վերևից։ Քարտեզի վերևը հյուսիսն է։", "Карта показывает местность сверху. Верх карты — это север."),
    t("The key explains the signs: blue is water, green is forest, the red dashes are a path, and the brown rings show a hill.", "Պայմանական նշանները բացատրում են նշանները․ կապույտը ջուր է, կանաչը՝ անտառ, կարմիր գծիկները՝ արահետ, շագանակագույն օղակները՝ բլուր։", "Условные знаки объясняют значки: синее — вода, зелёное — лес, красный пунктир — тропа, коричневые кольца — холм."),
    t("The scale tells you the real distance. At 1 : 25 000, 1 cm on the map is 250 m on the ground.", "Մասշտաբը ցույց է տալիս իրական հեռավորությունը։ 1 ։ 25 000 մասշտաբում քարտեզի 1 սմ-ը գետնի վրա 250 մ է։", "Масштаб показывает настоящее расстояние. При масштабе 1 : 25 000 1 см на карте — это 250 м на местности."),
    t("Lay the compass flat on the map and wait for the needle to settle. Its red end points north.", "Կողմնացույցը հարթ դիր քարտեզի վրա և սպասի՛ր, որ սլաքը կանգնի։ Կարմիր ծայրը ցույց է տալիս հյուսիսը։", "Положи компас на карту и подожди, пока стрелка успокоится. Красный конец показывает на север."),
    t("Turn the map, with the compass on it, until the red needle points to the top of the map.", "Պտտի՛ր քարտեզը կողմնացույցի հետ միասին, մինչև կարմիր սլաքը ցույց տա քարտեզի վերևը։", "Поворачивай карту вместе с компасом, пока красная стрелка не покажет на верх карты."),
    t("Now the map is turned like the land: the lake on the map lies in the same direction as the real lake.", "Հիմա քարտեզը դասավորված է տեղանքի պես․ քարտեզի լիճը նույն ուղղությամբ է, ինչ իրական լիճը։", "Теперь карта повёрнута как местность: озеро на карте лежит в той же стороне, что и настоящее озеро."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const mapA = i === 3 ? 58 : i === 4 ? lerp(58, 0, k) : 0;
    const needle = i === 3 ? 70 * Math.exp(-4 * p) * Math.cos(p * 13) : 0;
    const row = (y: number, mark: ReactNode, s: ReturnType<typeof t>) => <g>{mark}<Tx x={252} y={y + 3.5} s={s} lang={lang} size={10} anchor="start" /></g>;
    return (
      <g>
        {i === 5 ? (
          <g>
            <rect width={320} height={220} fill="#9ccb80" /><rect width={320} height={220} fill="url(#lit-face)" opacity="0.6" />
            <path d="M-20,34 C0,-6 60,-10 74,14 C82,34 46,52 16,50 C0,50 -26,50 -20,34 Z" fill="#4ea3d6" /><path d="M2,26 q10,-5 20,0 t20,0 M14,38 q8,-4 16,0" stroke="#fff" strokeWidth="1.6" fill="none" opacity="0.7" />
            {[[16, 150], [30, 168], [12, 184], [40, 196], [24, 208]].map(([x, y]) => <Ball key={y} x={x} y={y} r={11} color="#3f9142" />)}
          </g>
        ) : <Desk y={0} />}
        <MapSheet a={mapA} lang={lang} />
        {i === 0 ? <g><path d={`M244,${lerp(178, 60, k)} V180`} stroke="#fff" strokeWidth="0" /><Arrow d={`M250,170 V${lerp(150, 62, k)}`} c="#fff" w={4} dash={false} /><Tx x={274} y={52} s={t("north", "հյուսիս", "север")} lang={lang} size={13} fill="#fff" w={900} /></g> : null}
        {i === 1 ? (
          <g>
            <rect x={226} y={42} width={90} height={128} rx={5} fill="#fffdf4" stroke="#b8ae8e" />
            {row(62, <ellipse cx={240} cy={62} rx={8} ry={5} fill="#86cbee" stroke="#3b8fc0" />, t("water", "ջուր", "вода"))}
            {row(92, <path d="M240,85 l6,13 h-12 Z" fill="#3f9142" />, t("forest", "անտառ", "лес"))}
            {row(122, <path d="M231,122 h18" stroke="#d62f2f" strokeWidth="2.5" strokeDasharray="5 3" />, t("path", "արահետ", "тропа"))}
            {row(152, <g fill="none" stroke="#a5692a"><ellipse cx={240} cy={152} rx={9} ry={6.5} /><ellipse cx={240} cy={152} rx={4.5} ry={3} /></g>, t("hill", "բլուր", "холм"))}
          </g>
        ) : null}
        {i === 2 ? (
          <g>
            <path d={`M44,146 H${lerp(44, 200, k)}`} stroke="#1e1b4b" strokeWidth="2.5" />
            <g transform="translate(44,150)"><Block x={0} y={0} w={156} h={18} color="#f3d27a" rx={2} />{Array.from({ length: 17 }, (_, j) => <path key={j} d={`M${j * 9.6 + 1},0 v${j % 4 ? 5 : 10}`} stroke="#5b4210" strokeWidth="1" />)}</g>
            <Tx x={266} y={86} s={t("1 : 25 000", "1 ։ 25 000", "1 : 25 000")} lang={lang} size={15} w={900} fill="#fff" />
            <Tx x={266} y={112} s={t("1 cm = 250 m", "1 սմ = 250 մ", "1 см = 250 м")} lang={lang} size={12} fill="#fff" />
          </g>
        ) : null}
        {i >= 3 ? <Compass x={122} y={112} needle={needle} plate={mapA} /> : null}
        {i === 3 ? <g><Arrow d="M258,152 V72" c="#fff" w={3.5} /><Tx x={258} y={62} s={t("north", "հյուսիս", "север")} lang={lang} size={13} fill="#fff" w={900} /></g> : null}
        {i === 4 ? <Arrow d="M284,166 C306,130 304,86 276,54" c="#fff" w={3.5} /> : null}
        {i === 5 ? <g><Arrow d="M84,76 L52,40" c="#0c4a6e" w={3} /><Hut x={294} y={30} s={1.7} /><Arrow d="M178,62 L272,34" c="#1f2937" w={3} /><Mark x={286} y={190} ok r={15} /></g> : null}
      </g>
    );
  },
};

/* ---------------- grade 5: lost in the woods ---------------- */

const Whistle = ({ x, y }: { x: number; y: number }) => <g><Lit d={`M${x - 12},${y - 3.4} H${x + 4} A6,6 0 1 1 ${x - 1},${y + 4} L${x - 12},${y + 1.6} Z`} c="#f97316" /><rect x={x - 5} y={y - 3.4} width={3.6} height={2.4} fill="#7c2d12" /></g>;

const lost: Mech = {
  title: t("If you get lost: S.T.O.P.", "Եթե մոլորվել ես․ Կ․Մ․Ն․Պ․", "Если ты потерялся: С.Т.О.П."),
  hint: t("Before every hike: tell an adult where you are going, carry a whistle and wear something bright.", "Ամեն արշավից առաջ ասա՛ մեծահասակին, թե ուր ես գնում, վերցրու սուլիչ և հագի՛ր վառ գույնի բան։", "Перед каждым походом скажи взрослому, куда идёшь, возьми свисток и надень что-нибудь яркое."),
  caps: [
    t("S is for Stop. The moment you can't see your group or the path, stop walking. Walking on usually takes you further away.", "Կ՝ կանգնի՛ր։ Հենց որ չես տեսնում խումբդ կամ արահետը, կանգնի՛ր։ Քայլելը սովորաբար ավելի է հեռացնում։", "С — стой. Как только ты не видишь свою группу или тропу, остановись. Если идти дальше, обычно уходишь ещё дальше."),
    t("T is for Think. Breathe slowly and calm down. Fear is normal. People will look for you.", "Մ՝ մտածի՛ր։ Դանդաղ շնչի՛ր և հանգստացի՛ր։ Վախենալը նորմալ է։ Քեզ կփնտրեն։", "Т — тихо подумай. Дыши медленно и успокойся. Бояться нормально. Тебя будут искать."),
    t("O is for Observe. Look and listen: can you hear voices, a road, a river? Is there a clear, open spot close by?", "Ն՝ նայի՛ր։ Նայի՛ր և լսի՛ր․ ձայներ, ճանապարհ, գետ լսվու՞մ են։ Մոտակայքում բաց, լավ երևացող տեղ կա՞։", "О — оглядись. Смотри и слушай: слышны голоса, дорога, река? Есть ли рядом открытое место?"),
    t("P is for Plan, and the best plan is to stay put. \"Hug a tree\": choose one tree near an open spot and stay with it.", "Պ՝ պլանավորի՛ր, և լավագույն պլանը տեղում մնալն է։ «Գրկի՛ր ծառը»․ ընտրի՛ր մի ծառ բաց տեղի մոտ և մնա՛ նրա կողքին։", "П — план, и лучший план — оставаться на месте. «Обними дерево»: выбери одно дерево у открытого места и оставайся рядом с ним."),
    t("Be heard: blow your whistle three times, then wait and listen. Three of anything means \"Help!\". A whistle carries much further than a shout.", "Թող քեզ լսեն․ սուլիչով երեք անգամ սուլի՛ր, հետո սպասի՛ր և լսի՛ր։ Ցանկացած բան երեք անգամ նշանակում է «Օգնեցե՛ք»։ Սուլիչը շատ ավելի հեռու է լսվում, քան գոռալը։", "Пусть тебя услышат: свистни три раза, потом подожди и послушай. Три любых сигнала значат «Помогите!». Свисток слышно гораздо дальше, чем крик."),
    t("Be seen: put something bright where it shows from above. Keep warm and dry. When you hear searchers, shout and whistle back!", "Թող քեզ տեսնեն․ վառ գույնի ինչ-որ բան դիր այնտեղ, որտեղ վերևից երևում է։ Մնա՛ տաք և չոր։ Երբ լսես փնտրողներին, գոռա՛ և սուլի՛ր։", "Пусть тебя увидят: положи что-нибудь яркое там, где видно сверху. Сохраняй тепло и сухость. Услышишь спасателей — кричи и свисти в ответ!"),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const letters = [t("S", "Կ", "С"), t("T", "Մ", "Т"), t("O", "Ն", "О"), t("P", "Պ", "П")];
    const forest = (
      <g>
        <Sky fill="#cfe5d3" />
        {[10, 44, 76, 112, 150, 188, 222, 258, 296].map((x, j) => <g key={x} opacity="0.45"><Tree x={x} y={128 + (j % 3) * 3} s={1.7} fill="#5d9a6b" /></g>)}
        <Ground y={128} />
        <path d="M150,130 C170,150 120,176 96,220 H168 C176,182 196,152 166,130 Z" fill="#c9ae7c" opacity={i === 0 ? 0.75 : 0} />
        {[[22, 168, 2.5], [300, 164, 2.4], [66, 150, 1.9], [258, 148, 1.8]].map(([x, y, s], j) => <Tree key={x} x={x} y={y} s={s} fill={j % 2 ? "#3f9142" : "#357d3c"} />)}
      </g>
    );
    const badge = i < 4 ? (
      <g>
        {letters.map((l, j) => (
          <g key={j}>
            <circle cx={109 + j * 34} cy={22} r={j === i ? 15 : 12} fill={j === i ? RED : "#fff"} stroke={j <= i ? RED : "#cbd5e1"} strokeWidth="2" />
            <Tx x={109 + j * 34} y={27} s={l} lang={lang} size={14} fill={j === i ? "#fff" : j < i ? RED : "#94a3b8"} w={900} />
          </g>
        ))}
      </g>
    ) : null;
    if (i === 0) return (
      <g>{forest}{badge}
        {p < 0.42 ? <Walk x={lerp(110, 160, p / 0.42)} y={204} h={118} far={(p / 0.42) * 50} kid shirt="#e0662f" /> : <g><Kid x={160} y={204} s={2.27} shirt="#e0662f" mood="worry" /><g transform={`translate(232,104) scale(${part(p, 0.42, 0.55)})`}><path d="M-10,-24 H10 L24,-10 V10 L10,24 H-10 L-24,10 V-10 Z" fill={RED} stroke="#fff" strokeWidth="3" /><Tx x={0} y={4} s={t("STOP", "ԿԱՆԳ", "СТОП")} lang={lang} size={12} fill="#fff" w={900} /></g></g>}
      </g>
    );
    if (i === 1) {
      const air = (1 - Math.cos(p * Math.PI * 2)) / 2;
      return (
        <g>{forest}{badge}
          <circle cx={160} cy={126} r={26 + air * 26} fill="#bfdbfe" opacity="0.5" /><circle cx={160} cy={126} r={26 + air * 26} fill="none" stroke="#3b82f6" strokeWidth="2" />
          <g transform={`translate(0,${-air * 2})`}><Kid x={160} y={204} s={2.27} shirt="#e0662f" mood={p < 0.5 ? "calm" : "shut"} /></g>
          <Pill x={262} y={76} s={p < 0.5 ? t("breathe in…", "ներշունչ…", "вдох…") : t("breathe out…", "արտաշունչ…", "выдох…")} lang={lang} w={90} size={11} />
        </g>
      );
    }
    if (i === 2) return (
      <g>{forest}{badge}
        <ellipse cx={160} cy={204} rx={92} ry={14} fill="#e9f0a2" opacity="0.75" />
        <g transform={`translate(${wob(p, 1) * 2},0)`}><Kid x={160} y={204} s={2.27} shirt="#e0662f" tilt={wob(p, 1) * 14} hands={[null, [176, 124]]} mood="calm" /></g>
        {[0, 1, 2].map((j) => { const f = cyc(p * 2, -j / 3); return <path key={j} d={`M${186 + (1 - f) * 32},${106 - 6 * (1 - f)} q${8 + 4 * (1 - f)},${10 + 6 * (1 - f)} 0,${20 + 12 * (1 - f)}`} stroke="#1e40af" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity={Math.sin(f * Math.PI)} />; })}
        <Tx x={256} y={68} s={t("voices? a road?|a river?", "ձայնե՞ր,|ճանապա՞րհ,|գե՞տ", "голоса? дорога?|река?")} lang={lang} size={11} />
        <Tx x={160} y={217} s={t("open spot", "բաց տեղ", "открытое место")} lang={lang} size={10} />
      </g>
    );
    if (i === 3) return (
      <g>{forest}{badge}
        <Tree x={150} y={202} s={3.4} fill="#357d3c" />
        {k < 1 ? <Walk x={lerp(262, 178, k)} y={206} h={100} far={k * 84} kid dir={-1} shirt="#e0662f" /> : <Side hip={[178, 184]} u={1} kid dir={-1} lean={-4} feet={[[152, 204], [158, 206]]} hands={[[160, 182], [158, 186]]} shirt="#e0662f" />}
        <Pill x={160} y={56} s={t("stay with your tree", "մնա՛ քո ծառի մոտ", "оставайся у своего дерева")} lang={lang} size={11} />
      </g>
    );
    if (i === 4) {
      // three blasts, then silence to listen
      return (
        <g>{forest}
          <Kid x={104} y={226} s={3.3} shirt="#e0662f" hands={[null, [118, 90]]} mood="none" />
          <Whistle x={119} y={74} />
          {[0, 1, 2].flatMap((j) => [0, 1].map((r) => { const f = part(p, j * 0.2 + r * 0.06, j * 0.2 + r * 0.06 + 0.34); return f > 0 && f < 1 ? <path key={`${j}${r}`} d={`M${134 + f * 150},${74 - 8 - f * 40} q${8 + f * 20},${8 + f * 40} 0,${16 + f * 80}`} stroke="#ea580c" strokeWidth={4 - f * 2} fill="none" strokeLinecap="round" opacity={1 - f} /> : null; }))}
          {[0, 1, 2].map((j) => <circle key={j} cx={196 + j * 26} cy={172} r={9} fill={p > j * 0.2 ? "#ea580c" : "#fff"} stroke="#ea580c" strokeWidth="2.5" />)}
          <Pill x={222} y={34} s={t("× 3 = HELP", "× 3 = ՕԳՆԵՑԵ՛Ք", "× 3 = ПОМОГИТЕ")} lang={lang} w={110} size={13} fill="#fff7ed" stroke="#f97316" color="#9a3412" />
        </g>
      );
    }
    return (
      <g>{forest}
        <Lit d="M128,196 L142,186 L156,190 H176 L190,186 L206,196 L198,204 L190,200 L194,214 H138 L142,200 L134,204 Z" c="#f97316" stroke="#c2410c" /><path d="M166,190 V214" stroke="#c2410c" strokeWidth="1.4" />
        <Kid x={98} y={204} s={2.1} arms={[14, 142 + wob(p, 4) * 14]} shirt="#facc15" mood="talk" />
        <Walk x={lerp(316, 246, k)} y={204} h={128} far={k * 70} dir={-1} shirt="#dc2626" long hair="#3b3330" hands={k < 1 ? undefined : [[208, 112 + wob(p, 4) * 5], null]} />
        <Tx x={150} y={54} s={t("Here!", "Այստե՜ղ", "Я здесь!")} lang={lang} size={18} fill={RED} w={900} />
      </g>
    );
  },
};

/* ---------------- grade 6: earthquake ---------------- */

type Pose = { hip: Pt; lean: number; nod: number; hands: [Pt, Pt]; feet: [Pt, Pt]; toes: number };
const mixPt = (a: Pt, b: Pt, k: number): Pt => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
/** The child of this story, 104 px tall when standing; poses are relative to x on the floor. */
const STAND: Pose = { hip: [0, -51], lean: 2, nod: 0, hands: [[6, -52], [8, -52]], feet: [[-2, -4], [4, -4]], toes: 0 };
const FOURS: Pose = { hip: [-12, -28], lean: 78, nod: -22, hands: [[22, -5], [28, -5]], feet: [[-34, -6], [-30, -6]], toes: 62 };
const Child = ({ x, y = 190, a = FOURS, b = FOURS, k = 0, near, far }: { x: number; y?: number; a?: Pose; b?: Pose; k?: number; near?: Pt; far?: Pt }) => {
  const at = (q: Pt, r: Pt): Pt => { const m = mixPt(q, r, k); return [x + m[0], y + m[1]]; };
  return <Side u={1.04} kid shirt="#4f8fe0" hip={at(a.hip, b.hip)} lean={lerp(a.lean, b.lean, k)} nod={lerp(a.nod, b.nod, k)} toes={lerp(a.toes, b.toes, k)} feet={[at(a.feet[0], b.feet[0]), at(a.feet[1], b.feet[1])]} hands={[near ?? at(a.hands[0], b.hands[0]), far ?? at(a.hands[1], b.hands[1])]} />;
};

/** The shaking floor; whole numbers of cycles, so the loop has no jump. */
const quake = (p: number) => Math.sin(p * Math.PI * 14) * 2.6 + Math.sin(p * Math.PI * 22 + 1) * 1.7;

const Room = ({ shake, p, fallen, children }: { shake: number; p: number; fallen?: boolean; children?: ReactNode }) => {
  const swing = wob(p, 3) * 24 * shake;
  return (
    <g transform={`translate(${quake(p) * shake},${Math.sin(p * Math.PI * 18) * 1.1 * shake})`}>
      <rect x={-10} y={-10} width={340} height={200} fill="#f3ecdc" /><rect x={-10} y={-10} width={340} height={200} fill="url(#lit-face)" opacity="0.4" />
      <rect x={-10} y={186} width={340} height={50} fill="url(#mat-wood)" /><rect x={-10} y={182} width={340} height={5} fill="#fff" opacity="0.8" />
      <rect x={232} y={36} width={74} height={74} fill="#b9ddf5" stroke="#fff" strokeWidth="6" /><path d="M269,36 V110 M232,72 H306" stroke="#fff" strokeWidth="4" />
      <g transform={`rotate(${wob(p, 4) * 7 * shake} 46 40)`}><Block x={24} y={46} w={44} h={34} color="#8a5a2b" /><rect x={28} y={50} width={36} height={26} fill="#cfe5f5" /><path d="M28,76 L40,60 L48,68 L54,62 L64,76 Z" fill="#6fa86f" /><path d="M28,46 L46,38 L64,46" stroke="#64748b" fill="none" /></g>
      <g transform={`rotate(${swing} 160 -10)`}><path d="M160,-10 V34" stroke="#475569" strokeWidth="2" />{shake ? null : <Glow x={160} y={50} r={30} opacity={0.6} />}<Lit d="M142,54 Q144,34 160,34 Q176,34 178,54 Z" c="#e8b04b" /><ellipse cx={160} cy={54} rx={18} ry={3} fill="#fff6d0" /></g>
      <Block x={-10} y={112} w={62} h={5} color="#8a5a2b" />
      {[["#4f8fe0", 0], ["#d64545", 10], ["#4c9a6a", 20], ["#e8b04b", 30]].map(([c, x], j) => (fallen && j > 1 ? null : <Block key={j} x={2 + +x} y={90 + (j % 2) * 3} w={9} h={22 - (j % 2) * 3} color={`${c}`} />))}
      {fallen ? <g><g transform="rotate(84 66 184)"><Block x={60} y={164} w={9} h={22} color="#4c9a6a" /></g><g transform="rotate(-70 90 186)"><Block x={86} y={168} w={9} h={22} color="#e8b04b" /></g></g> : null}
      {children}
    </g>
  );
};

const Table = ({ x = 118, back }: { x?: number; back?: boolean }) => back ? (
  <g><Block x={x + 20} y={126} w={6} h={58} color="#6b4526" lit="rod" /><Block x={x + 128} y={126} w={6} h={58} color="#6b4526" lit="rod" /></g>
) : (
  <g>
    <Block x={x + 6} y={126} w={8} h={66} color="#9a6636" lit="rod" /><Block x={x + 140} y={126} w={8} h={66} color="#9a6636" lit="rod" />
    <Block x={x} y={116} w={154} h={11} rx={2} color="#a9743d" lit="bar" />
  </g>
);

const earthquake: Mech = {
  title: t("When the ground shakes: drop, cover, hold on", "Երբ գետինը ցնցվում է․ պառկի՛ր, ծածկվի՛ր, բռնվի՛ր", "Когда трясётся земля: пригнись, укройся, держись"),
  hint: t("Most injuries in earthquakes come from things falling and from people running. Stay where you are and protect your head.", "Երկրաշարժի ժամանակ վնասվածքների մեծ մասն ընկնող առարկաներից և վազող մարդկանցից է։ Մնա՛ տեղում և պաշտպանի՛ր գլուխդ։", "Большинство травм при землетрясении — от падающих предметов и от бегущих людей. Оставайся на месте и защищай голову."),
  caps: [
    t("The floor starts to shake. DROP onto your hands and knees right away, before the shaking knocks you over.", "Հատակը սկսում է ցնցվել։ Անմիջապես ՊԱՌԿԻ՛Ր ձեռքերիդ և ծնկներիդ վրա, մինչև ցնցումը քեզ վայր գցի։", "Пол начинает трястись. Сразу ПРИГНИСЬ, встань на руки и колени, пока толчок не сбил тебя с ног."),
    t("COVER: crawl under a strong table or desk. If there isn't one, crouch by an inside wall and cover your head and neck with your arms.", "ԾԱԾԿՎԻ՛Ր․ սողա՛ ամուր սեղանի կամ գրասեղանի տակ։ Եթե չկա, կծկվի՛ր ներքին պատի մոտ և ձեռքերով ծածկի՛ր գլուխդ ու պարանոցդ։", "УКРОЙСЯ: заползи под прочный стол или парту. Если его нет, присядь у внутренней стены и закрой руками голову и шею."),
    t("HOLD ON to a table leg and move with it if it slides. Stay away from windows, shelves and hanging lamps.", "ԲՌՆՎԻ՛Ր սեղանի ոտքից և շարժվի՛ր նրա հետ, եթե այն սահի։ Հեռու մնա պատուհաններից, դարակներից և կախովի լամպերից։", "ДЕРЖИСЬ за ножку стола и двигайся вместе с ним, если он поедет. Держись подальше от окон, полок и висящих ламп."),
    t("Don't run outside while it shakes. Stay put until it stops, then count slowly to 60: an aftershock may come.", "Ցնցման ժամանակ դուրս մի՛ վազիր։ Մնա՛ տեղում, մինչև դադարի, հետո դանդաղ հաշվի՛ր մինչև 60․ կարող է հետցնցում լինել։", "Не выбегай наружу, пока трясёт. Оставайся на месте, пока не стихнет, потом медленно сосчитай до 60: может быть повторный толчок."),
    t("Then leave calmly by the stairs, never the lift. Put on shoes: there may be broken glass. Smell gas? Tell an adult and get out.", "Հետո հանգիստ դուրս եկի՛ր աստիճաններով, երբեք վերելակով։ Կոշիկ հագի՛ր․ կարող է կոտրված ապակի լինել։ Գազի հոտ ես զգու՞մ։ Ասա՛ մեծահասակին և դուրս եկի՛ր։", "Потом спокойно выходи по лестнице, никогда не на лифте. Надень обувь: может быть битое стекло. Пахнет газом? Скажи взрослому и выходи."),
    t("Go to an open place away from buildings, trees and power lines, take your go-bag and wait there with your family.", "Գնա՛ բաց տարածք՝ շենքերից, ծառերից և էլեկտրալարերից հեռու, վերցրու արտակարգ պայուսակդ և ընտանիքիդ հետ սպասի՛ր այնտեղ։", "Иди на открытое место подальше от зданий, деревьев и проводов, возьми тревожный рюкзак и жди там вместе с семьёй."),
  ],
  draw: (i, p, lang) => {
    const word = (s: ReturnType<typeof t>) => <Pill x={160} y={20} s={s} lang={lang} w={130} size={13} fill="#fff" stroke={RED} color={RED} />;
    if (i === 0) return (
      <Room shake={1} p={p}>
        <Table back /><Table /><Child x={74} a={STAND} b={FOURS} k={K(Math.min(1, p * 1.2))} />
        {word(t("DROP!", "ՊԱՌԿԻ՛Ր", "ПРИГНИСЬ!"))}
      </Room>
    );
    if (i === 1) {
      const go = part(p, 0, 0.72), x = lerp(74, 192, go), st = go < 1 ? Math.sin(go * Math.PI * 6) * 9 : 0, up = (s: number) => (go < 1 ? Math.max(0, Math.cos(go * Math.PI * 6) * s) * 5 : 0);
      const arms: Pt[] = go < 1 ? [[x + 22 + st, 185 - up(1)], [x + 28 - st, 185 - up(-1)]] : [[x + 22, 185], [x + 14, 148]];
      return (
        <Room shake={1} p={p}>
          <Table back />
          <Child x={x} near={arms[0]} far={arms[1]} a={{ ...FOURS, feet: [[-34 - st, -6], [-30 + st, -6]] }} />
          <Table />{word(t("COVER!", "ԾԱԾԿՎԻ՛Ր", "УКРОЙСЯ!"))}
        </Room>
      );
    }
    const low: Pose = { ...FOURS, hip: [-14, -23], lean: 66, nod: 22, feet: [[-34, -6], [-28, -6]] };
    if (i === 2) {
      const drop = (from: number, x: number, s: number, c: string) => { const f = cyc(p, s), q = Math.min(1, f / 0.4); return <g transform={`translate(${x},${lerp(from, 180, q * q)}) rotate(${q * 250})`} opacity={f > 0.9 ? (1 - f) * 10 : 1}><Block x={-9} y={-6} w={18} h={12} color={c} /></g>; };
      return (
        <Room shake={1} p={p}>
          <Table back /><Child x={222} a={low} near={[262, 158]} far={[238, 146]} /><Table />
          {drop(96, 58, 0, "#e8b04b")}{drop(100, 80, 0.45, "#4c9a6a")}
          {[0, 1, 2, 3].map((j) => { const f = cyc(p * 2, j / 4); return <circle key={j} cx={122 + j * 40} cy={f * f * 112} r={1.8} fill="#a8a29a" />; })}
          <Lit d={bone([258, 158], [266, 158], 4, 3.4)} c={SKIN} stroke={SKIN_D} sw={0.7} />
          {word(t("HOLD ON!", "ԲՌՆՎԻ՛Ր", "ДЕРЖИСЬ!"))}
        </Room>
      );
    }
    if (i === 3) return (
      <Room shake={0} p={p} fallen>
        <Table back /><Child x={222} a={low} near={[262, 158]} far={[238, 146]} /><Table />
        <Lit d={bone([258, 158], [266, 158], 4, 3.4)} c={SKIN} stroke={SKIN_D} sw={0.7} />
        <Pill x={160} y={20} s={t("it stopped: count", "դադարեց․ հաշվի՛ր", "стихло: считай")} lang={lang} size={11} />
        <circle cx={100} cy={82} r={24} fill="#fff" stroke="#64748b" strokeWidth="3" /><text x={100} y={91} textAnchor="middle" fontSize="24" fontWeight="900" fill="#334155">{Math.min(60, Math.floor(p * 66))}</text>
      </Room>
    );
    if (i === 4) {
      // down the stairs: each foot stands still while the other one goes two steps on
      const n = 5, s = part(p, 0, 0.86) * n, m = Math.min(n - 1, Math.floor(s)), f = s - m;
      const step = (j: number): Pt => [50 + Math.max(0, j) * 26, 88 + Math.max(0, j) * 20];
      const still = step(m), from = step(m - 1), to = step(Math.min(n, m + 1)), air = mixPt(from, to, f), moving: Pt = [air[0], air[1] - Math.sin(f * Math.PI) * 9];
      const feet: [Pt, Pt] = m % 2 ? [still, moving] : [moving, still], u = 0.88, hx = (still[0] + air[0]) / 2 + 2, hy = Math.max(still[1], air[1]) - 43 * u - Math.sin(f * Math.PI) * 2 - 1;
      return (
        <g>
          <rect width={320} height={220} fill="#e9edf2" /><rect width={320} height={220} fill="url(#lit-face)" opacity="0.4" />
          {Array.from({ length: 7 }, (_, j) => <g key={j}><rect x={j ? 34 + j * 26 : 0} y={92 + j * 20} width={j ? 27 : 60} height={128} fill={j % 2 ? "#b4bdc8" : "#bfc8d2"} /><rect x={j ? 34 + j * 26 : 0} y={92 + j * 20} width={j ? 27 : 60} height={3} fill="#f8fafc" /></g>)}
          <Side hip={[hx, hy]} u={u} kid shirt="#4f8fe0" lean={6} nod={6} feet={feet} hands={[[hx + 20, hy - 6], [hx - 2, hy + 2]]} />
          <path d="M20,40 L226,198 M226,198 V214" stroke="#64748b" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.8" /><path d="M20,40 V92 M98,100 V146 M176,160 V206" stroke="#64748b" strokeWidth="3" opacity="0.8" />
          <Block x={240} y={46} w={70} h={154} color="#a8b4c2" stroke="#64748b" /><Block x={248} y={56} w={27} h={144} color="#dbe3ea" stroke="#64748b" /><Block x={275} y={56} w={27} h={144} color="#dbe3ea" stroke="#64748b" />
          <Tx x={275} y={38} s={t("lift", "վերելակ", "лифт")} lang={lang} size={12} /><Mark x={275} y={116} ok={false} r={20} />
          <Mark x={186} y={38} ok r={14} /><Tx x={186} y={68} s={t("stairs", "աստիճաններ", "лестница")} lang={lang} size={12} />
        </g>
      );
    }
    return (
      <g>
        <Sky /><Ground y={150} />
        <Block x={0} y={40} w={52} h={114} color="#c9b8a0" />{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={8 + (j % 2) * 22} y={50 + Math.floor(j / 2) * 30} width={13} height={17} fill="#7fb4d8" />)}<path d="M52,70 l-10,14 l7,10 l-12,18" stroke="#5b4a36" strokeWidth="1.6" fill="none" />
        <Block x={297} y={46} w={5} h={108} color="#7a5230" lit="rod" /><path d="M284,54 H316" stroke="#7a5230" strokeWidth="4" /><path d="M286,54 Q180,82 50,58 M314,54 Q318,54 330,50" stroke="#1f2937" strokeWidth="1.2" fill="none" />
        <path d="M66,176 H286 M66,172 v8 M286,172 v8" stroke="#14532d" strokeWidth="1.6" strokeDasharray="5 4" />
        <Adult x={138} y={196} s={1.5} arms={[14, 14]} /><Adult x={212} y={196} s={1.42} shirt="#8a4a6b" /><Kid x={176} y={202} s={1.5} shirt="#4f8fe0" arms={[26, 26]} mood="calm" />
        <Lit d="M232,172 Q232,164 241,164 Q250,164 250,172 V194 Q250,198 246,198 H236 Q232,198 232,194 Z" c="#d64545" /><path d="M236,166 q5,-10 10,0 M235,182 H247" stroke="#7f1d1d" strokeWidth="1.8" fill="none" />
        <Tx x={241} y={213} s={t("go-bag", "պայուսակ", "рюкзак")} lang={lang} size={11} />
        <Mark x={176} y={36} ok r={15} />
      </g>
    );
  },
};

/* ---------------- grade 6: first aid for a burn ---------------- */

/** A bare forearm close up, hand to the left; (x, y) is the wrist. */
const Arm = ({ x, y, burn = 0, watch, children }: { x: number; y: number; burn?: number; watch?: boolean; children?: ReactNode }) => (
  <g transform={`translate(${x},${y})`}>
    <Forearm />
    {burn ? <g opacity={burn}><ellipse cx={72} cy={-3} rx={24} ry={11} fill="#f08a7a" opacity="0.6" /><ellipse cx={72} cy={-3} rx={17} ry={7.5} fill="#d94a3d" opacity="0.8" /><ellipse cx={66} cy={-5} rx={4} ry={2.6} fill="#f7b5a8" /><ellipse cx={77} cy={-2} rx={3} ry={2} fill="#f7b5a8" /></g> : null}
    {watch ? <Watch /> : null}
    {children}
  </g>
);
const Watch = () => <g><Block x={9} y={-14} w={13} h={28} rx={3} color="#1f2937" lit="bar" /><Ball x={15.5} y={0} r={9.5} color="#94a3b8" /><circle cx={15.5} cy={0} r={7} fill="#fff" /><path d="M15.5,0 V-4.6 M15.5,0 h3.4" stroke="#1f2937" strokeWidth="1.2" /></g>;
const Sink = ({ p, x = 172 }: { p: number; x?: number }) => (
  <g>
    <Desk y={150} wall="#e6f1f6" top="#cbd5e1" />
    <path d="M0,38 H320 M0,76 H320 M0,114 H320 M54,0 V150 M108,0 V150 M162,0 V150 M216,0 V150 M270,0 V150" stroke="#fff" strokeWidth="1.6" />
    <Lit d="M24,158 H296 L276,214 H44 Z" c="#f1f5f9" stroke="#94a3b8" /><ellipse cx={160} cy={158} rx={136} ry={13} fill="#d3dee8" stroke="#94a3b8" />
    <path d={`M${x + 60},150 V34 Q${x + 60},16 ${x + 36},16 H${x + 20} Q${x},16 ${x},36`} fill="none" stroke="#7b8a9b" strokeWidth="14" /><path d={`M${x + 60},150 V34 Q${x + 60},16 ${x + 36},16 H${x + 20} Q${x},16 ${x},36`} fill="none" stroke="#dfe7ee" strokeWidth="5" />
    <Stream x={x} y={36} h={62} w={11} p={p} />
  </g>
);
/** Water that spreads over the arm and runs off below it. */
const RunOff = ({ p, x = 172, y }: { p: number; x?: number; y: number }) => <g><path d={`M${x - 6},${y - 20} C${x - 30},${y - 14} ${x - 28},${y + 12} ${x - 16},${y + 20} H${x + 16} C${x + 28},${y + 12} ${x + 30},${y - 14} ${x + 6},${y - 20} Z`} fill="#bfe6fa" opacity="0.6" /><Stream x={x - 9} y={y + 18} h={158 - y - 16} w={7} p={p} /><Stream x={x + 10} y={y + 18} h={158 - y - 16} w={6} p={p} /></g>;

const burn: Mech = {
  title: t("Cooling a burn", "Ինչպես սառեցնել այրվածքը", "Как охладить ожог"),
  hint: t("Cool water for 20 minutes is the best medicine for a small burn. It keeps working on the skin even after the pain stops.", "20 րոպե սառը ջուրը փոքր այրվածքի լավագույն դեղն է։ Այն օգնում է մաշկին նույնիսկ ցավն անցնելուց հետո։", "20 минут прохладной воды — лучшее лекарство от небольшого ожога. Она помогает коже, даже когда боль уже прошла."),
  caps: [
    t("Ouch! A hot pan touched your arm. First move away from the heat and tell an adult.", "Վա՜յ։ Տաք թավան դիպավ ձեռքիդ։ Նախ հեռացի՛ր տաքից և ասա՛ մեծահասակին։", "Ай! Горячая сковородка коснулась руки. Сначала отойди от жара и скажи взрослому."),
    t("Hold the burn under cool, gently running tap water. Not ice-cold: just cool.", "Այրված տեղը պահի՛ր ծորակի սառը, թույլ հոսող ջրի տակ։ Ոչ թե սառցե, այլ պարզապես զով։", "Подставь ожог под прохладную, слабо текущую воду из крана. Не ледяную — просто прохладную."),
    t("Keep it there for a full 20 minutes. Use a timer: it feels long, but it really helps.", "Պահի՛ր այնտեղ ամբողջ 20 րոպե։ Ժամաչափ միացրու․ երկար է թվում, բայց իսկապես օգնում է։", "Держи так целых 20 минут. Поставь таймер: кажется долго, но это правда помогает."),
    t("While it cools, take off rings, bracelets or a watch near the burn: the skin may swell.", "Մինչ սառչում է, հանի՛ր այրվածքի մոտ եղած մատանիները, ապարանջանները կամ ժամացույցը․ մաշկը կարող է ուռչել։", "Пока охлаждаешь, сними кольца, браслеты или часы рядом с ожогом: кожа может отечь."),
    t("Cover it loosely with cling film or a clean, smooth cloth. Don't wrap it tight and don't pop blisters.", "Թեթևակի ծածկի՛ր սննդային թաղանթով կամ մաքուր, հարթ կտորով։ Ամուր մի՛ փաթաթիր և մի՛ պայթեցրու բշտիկները։", "Неплотно накрой пищевой плёнкой или чистой гладкой тканью. Не заматывай туго и не прокалывай пузыри."),
    t("Never put ice, butter, oil or toothpaste on a burn. They trap the heat or bring germs.", "Երբեք այրվածքի վրա մի՛ դիր սառույց, կարագ, յուղ կամ ատամի մածուկ։ Դրանք պահում են տաքությունը կամ մանրէներ են բերում։", "Никогда не клади на ожог лёд, масло или зубную пасту. Они удерживают жар или заносят микробов."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    if (i === 0) return (
      <g><Desk y={150} wall="#f7efe4" top="#64748b" />
        <ellipse cx={92} cy={160} rx={66} ry={9} fill="#1f2937" /><ellipse cx={92} cy={159} rx={54} ry={6} fill="#ef4444" opacity="0.6" />
        <Lit d="M30,128 H154 L146,156 Q92,164 38,156 Z" c="#334155" lit="bar" stroke="#0f172a" /><ellipse cx={92} cy={128} rx={62} ry={9} fill="#475569" stroke="#0f172a" /><Block x={-20} y={128} w={52} h={9} rx={4} color="#1f2937" />
        <Steam x={92} y={122} p={p} h={60} w={14} c="#cbd5e1" />
        <Arm x={lerp(74, 128, part(p, 0.04, 0.2))} y={lerp(106, 88, part(p, 0.04, 0.2))} burn={part(p, 0, 0.12)} watch />
        <Tx x={250} y={40} s={t("Ouch!", "Վա՜յ", "Ай!")} lang={lang} size={20} fill={RED} w={900} />
      </g>
    );
    if (i <= 3) {
      const off = i === 3 ? part(p, 0.05, 0.6) : 0;
      return (
        <g><Sink p={p} />
          <Arm x={100} y={116} burn={i === 1 ? 1 : lerp(1, 0.6, i === 2 ? p : 1)} watch={i < 3} />
          <RunOff p={p} y={114} />
          {i === 1 ? <Pill x={76} y={40} s={t("cool, not icy", "զով, ոչ սառցե", "прохладная, не ледяная")} lang={lang} size={10} fill="#e0f2fe" stroke="#0284c7" color="#075985" /> : null}
          {i === 2 ? <g><Dial x={64} y={36} r={28} f={p / 3} /><Tx x={64} y={80} s={t(`${Math.floor(p * 20)} of 20 min`, `${Math.floor(p * 20)}՝ 20 րոպեից`, `${Math.floor(p * 20)} из 20 мин`)} lang={lang} size={12} w={900} /></g> : null}
          {i === 3 ? (
            <g>
              <g transform={`translate(${100 - off * 104},116)`}><Watch /><Grip x={15} y={18} s={0.8} rot={24} arm={100} /></g>
              <Tx x={76} y={38} s={t("off before|it swells", "հանի՛ր մինչև|ուռչելը", "сними, пока|не отекло")} lang={lang} size={12} />
            </g>
          ) : null}
        </g>
      );
    }
    if (i === 4) return (
      <g><Desk y={150} wall="#eef4f8" />
        <Shadow x={190} y={150} r={120} />
        <Arm x={100} y={118} burn={0.6} />
        <g transform={`translate(0,${(1 - k) * -60})`}>
          <path d="M136,92 Q150,86 166,91 T200,88 T218,93 Q223,116 217,146 Q202,152 186,147 T152,148 T137,144 Q131,118 136,92 Z" fill="#e8f6fd" opacity="0.62" stroke="#8fb8cf" strokeWidth="1.4" />
          <path d="M146,96 L156,140 M168,94 L176,142 M206,96 L196,142" stroke="#fff" strokeWidth="2.4" opacity="0.9" />
          {k < 1 ? <g><Grip x={128} y={100} rot={96} s={0.75} arm={60} /><Grip x={226} y={100} rot={-96} s={0.75} arm={80} flip /></g> : null}
        </g>
        <Pill x={160} y={24} s={t("loose cling film", "թուլ թաղանթ", "плёнка, неплотно")} lang={lang} w={120} size={11} />
        <Pill x={160} y={194} s={t("don't pop blisters", "բշտիկները մի՛ պայթեցրու", "пузыри не трогать")} lang={lang} w={150} size={11} fill="#fee2e2" stroke={RED} color={RED} />
      </g>
    );
    const no = [
      { s: t("ice", "սառույց", "лёд"), d: <g>{[[-12, 8], [12, 9], [0, -9]].map(([a, b]) => <g key={a} transform={`rotate(${a} ${a} ${b})`}><Block x={a - 11} y={b - 10} w={22} h={20} rx={4} color="#bfe3f5" stroke="#7fb4d0" /></g>)}</g> },
      { s: t("butter", "կարագ", "масло"), d: <g><ellipse cx={0} cy={16} rx={30} ry={7} fill="#e2e8f0" stroke="#94a3b8" /><path d="M-20,-4 L-8,-12 H22 V6 L12,14 H-20 Z" fill="#f2cf58" /><path d="M-20,-4 H12 L22,-12 H-8 Z" fill="#fbe48e" /><path d="M12,-4 V14 L22,6 V-12 Z" fill="#d9b03a" /></g> },
      { s: t("oil", "յուղ", "растительное|масло"), d: <g><Lit d="M-11,22 V-4 Q-11,-10 -5,-15 V-24 H5 V-15 Q11,-10 11,-4 V22 Q0,25 -11,22 Z" c="#e5b93a" lit="rod" /><Block x={-6} y={-29} w={12} h={7} rx={2} color="#4c9a3a" /><rect x={-11} y={2} width={22} height={12} fill="#fff8dc" /></g> },
      { s: t("toothpaste", "ատամի|մածուկ", "зубная|паста"), d: <g transform="rotate(-24)"><Lit d="M-28,-10 L14,-7 L18,-4 V4 L14,7 L-28,10 Z" c="#f8fafc" lit="bar" stroke="#94a3b8" /><path d="M-22,-9.4 L-6,-8.4 V8.4 L-22,9.4 Z" fill="#d64545" /><Block x={18} y={-5} w={9} h={10} rx={2} color="#2f6fd0" lit="bar" /></g> },
    ];
    return (
      <g><Desk y={0} wall="#fff" top="#fdecec" />
        <Tx x={160} y={32} s={t("never on a burn", "երբեք այրվածքի վրա", "никогда на ожог")} lang={lang} size={15} fill={RED} w={900} />
        {no.map((n, j) => (
          <g key={j} transform={`translate(${44 + j * 77.5},106)`}>
            <rect x={-35} y={-40} width={70} height={76} rx={12} fill="#fff" stroke="#f3c6c6" strokeWidth="1.5" /><Shadow x={0} y={25} r={26} />{n.d}
            <g transform={`translate(26,-32) scale(${part(p, j * 0.12, j * 0.12 + 0.12)})`}><Mark x={0} y={0} ok={false} r={13} /></g>
            <Tx x={0} y={56} s={n.s} lang={lang} size={11} />
          </g>
        ))}
      </g>
    );
  },
};

/* ---------------- grade 6: a lean-to shelter ---------------- */

/** A point of the lean-to roof: u along the ridge from the near tree, v from the ridge (0) down to the ground (1). */
const roofAt = (u: number, v: number): Pt => [lerp(lerp(182, 278, u), lerp(78, 190, u), v), lerp(lerp(104, 90, u), lerp(204, 170, u), v)];
const Trunk = ({ x, y, w }: { x: number; y: number; w: number }) => <g><Shadow x={x} y={y} r={w * 1.6} /><Lit d={`M${x - w},${y + 2} Q${x - w * 0.55},${y - 16} ${x - w * 0.5},${y - 60} V-10 H${x + w * 0.5} V${y - 60} Q${x + w * 0.55},${y - 16} ${x + w},${y + 2} Z`} c="#7a5230" lit="rod" /><path d={`M${x - w * 0.2},${y - 20} V20 M${x + w * 0.2},${y - 10} V40`} stroke="#4a2f1b" strokeWidth="1" opacity="0.5" /></g>;
const LEAF = ["#5c8f3a", "#77a743", "#9a8f3e", "#4c7d35"];

const leanto: Mech = {
  title: t("Building a lean-to shelter", "Ինչպես սարքել թեք ապաստարան", "Как построить шалаш-навес"),
  hint: t("Use only fallen sticks and leaves. Practise in daylight near home or a camp, with an adult close by.", "Օգտագործի՛ր միայն ընկած ճյուղեր և տերևներ։ Վարժվի՛ր ցերեկը՝ տան կամ ճամբարի մոտ, մեծահասակի ներկայությամբ։", "Используй только упавшие ветки и листья. Тренируйся днём рядом с домом или лагерем, со взрослым поблизости."),
  caps: [
    t("Choose a flat, dry spot. Not in a dry stream bed, and never under dead branches that could fall.", "Ընտրի՛ր հարթ, չոր տեղ։ Ոչ չորացած առվի հունում և երբեք չոր ճյուղերի տակ, որոնք կարող են ընկնել։", "Выбери ровное сухое место. Не в русле пересохшего ручья и никогда не под сухими ветками, которые могут упасть."),
    t("Rest a long, strong pole between two trees, about as high as your chest. This is the ridgepole.", "Երկար, ամուր ձող դիր երկու ծառի միջև՝ մոտավորապես կրծքիդ բարձրությամբ։ Սա կմախքի հիմնական ձողն է։", "Положи длинную крепкую жердь между двумя деревьями примерно на высоте груди. Это конёк."),
    t("Lean many sticks against it on the side the wind comes from, close together, at a steep angle.", "Նրան հենի՛ր բազմաթիվ ճյուղեր այն կողմից, որտեղից քամին է փչում՝ իրար մոտ և թեք անկյան տակ։", "Прислони к ней много палок с той стороны, откуда дует ветер, плотно друг к другу и круто."),
    t("Cover the sticks with leafy branches and leaves, starting at the bottom, like roof tiles, so rain runs off.", "Ճյուղերը ծածկի՛ր տերևավոր ճյուղերով և տերևներով՝ սկսելով ներքևից, տանիքի կղմինդրների պես, որ անձրևը հոսի։", "Укрой палки ветками с листьями и листвой, начиная снизу, как черепицу на крыше, чтобы стекал дождь."),
    t("Pile a thick bed of dry leaves inside. The cold ground steals more warmth than the air does.", "Ներսում փռի՛ր չոր տերևների հաստ անկողին։ Սառը գետինն ավելի շատ ջերմություն է խլում, քան օդը։", "Насыпь внутри толстую подстилку из сухих листьев. Холодная земля отнимает тепло сильнее, чем воздух."),
    t("Crawl in. The wind and rain hit the roof, not you. A small shelter keeps warm better than a big one.", "Մտի՛ր ներս։ Քամին ու անձրևը խփում են տանիքին, ոչ թե քեզ։ Փոքր ապաստարանն ավելի լավ է ջերմությունը պահում, քան մեծը։", "Залезай внутрь. Ветер и дождь бьют в крышу, а не в тебя. Маленькое укрытие держит тепло лучше большого."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const roof = i === 3 ? k : i > 3 ? 1 : 0, sticks = i === 2 ? Math.round(13 * k) : i > 2 ? 13 : 0, wet = i === 5;
    return (
      <g>
        <Sky />{wet ? <rect width={320} height={220} fill="#475569" opacity="0.6" /> : null}
        <path d="M0,130 Q60,96 130,118 T250,108 T320,122 V160 H0 Z" fill="#7fa37c" /><Ground y={138} />{wet ? <rect y={138} width={320} height={82} fill="#1e293b" opacity="0.25" /> : null}
        {[22, 118, 226].map((x) => <Tree key={x} x={x} y={146} s={1.1} fill="#5d9a6b" />)}
        <path d="M200,-10 Q214,34 250,28 Q276,44 300,28 Q322,34 330,-10 Z" fill="#357d3c" /><Trunk x={284} y={172} w={11} />
        {wet ? Array.from({ length: 34 }, (_, j) => { const f = cyc(p * 4, (j * 0.37) % 1); const x = ((j * 47) % 330) - 40 + f * 60; return <path key={j} d={`M${x},${f * 170 - 10} l6,17`} stroke="#c7e3f5" strokeWidth="1.3" opacity="0.7" />; }) : null}
        {i >= 4 ? (
          <g>
            <path d="M86,204 L190,172 L276,174 L196,208 Z" fill="#8a5a2b" />
            {Array.from({ length: 48 }, (_, j) => { const u = ((j * 37) % 48) / 48, v = ((j * 11) % 24) / 24, x = lerp(lerp(104, 188, u), lerp(196, 268, u), v), y = lerp(203, 174, u) - 3 - (j % 4) * 2.4, q = i === 4 ? part(p, (j / 48) * 0.5, (j / 48) * 0.5 + 0.18) : 1; return q > 0 ? <ellipse key={j} cx={x + (1 - q) * 14} cy={y - (1 - q) * 60} rx={6.5} ry={2.8} fill={["#c9812f", "#a8602a", "#e0a448", "#8f5324"][j % 4]} transform={`rotate(${(j * 43) % 70 - 35 + (1 - q) * 120} ${x} ${y})`} /> : null; })}
          </g>
        ) : null}
        {wet ? <Side hip={[214, 184]} u={0.72} kid lean={-6} feet={[[241, 189], [246, 187]]} hands={[[232, 176], [236, 175]]} shirt="#6366f1" long /> : null}
        {i >= 1 ? <Lit d={bone([lerp(330, 174, i === 1 ? k : 1), lerp(66, 105, i === 1 ? k : 1)], [lerp(436, 290, i === 1 ? k : 1), lerp(52, 88, i === 1 ? k : 1)], 5, 3.6)} c="#94683c" lit="bar" stroke="#5b3a1c" /> : null}
        {Array.from({ length: sticks }, (_, j) => { const u = j / 12; return <Lit key={j} d={bone(roofAt(u + (j % 3) * 0.012, 1), roofAt(u, -0.09 - (j % 2) * 0.04), 3.1, 2)} c={["#8a5f38", "#74502f", "#9a6e42"][j % 3]} />; })}
        {roof ? Array.from({ length: 98 }, (_, j) => {
          const row = Math.floor(j / 14), v = 1.02 - row * 0.158, u = (j % 14) / 13 + (row % 2 ? 0.03 : -0.01), q = part(roof * 7.4, row, row + 1);
          const [x, y] = roofAt(u, v);
          return q > 0 ? <path key={j} d="M0,-13 C8,-8 9,4 -3,14 C-11,8 -10,-5 0,-13 Z" fill={LEAF[(j * 5 + row) % 4]} stroke="#33561f" strokeWidth="0.6" transform={`translate(${x},${y - (1 - q) * 20}) rotate(${26 + ((j * 29) % 30)}) scale(${lerp(1.05, 0.8, u)})`} /> : null;
        }) : null}
        {wet ? Array.from({ length: 12 }, (_, j) => { const f = cyc(p * 2, (j * 0.41) % 1), [x, y] = roofAt((j + 0.5) / 12, f); return <Drop key={j} x={x - 3} y={y - 5} s={2.8} fill="#bfe3f7" />; }) : null}
        <path d="M130,-10 Q140,40 172,30 Q198,44 226,22 Q240,8 236,-10 Z" fill="#3f9142" /><Trunk x={184} y={206} w={14} />
        {i === 0 ? (
          <g>
            <Lit d="M36,204 Q44,180 43,120 L24,84 L28,81 L45,108 L50,62 H55 L54,112 L76,90 L79,94 L56,130 Q55,184 64,204 Z" c="#a8a29a" lit="rod" />
            <Mark x={50} y={44} ok={false} r={14} /><Tx x={70} y={26} s={t("dead tree", "չոր ծառ", "сухое дерево")} lang={lang} size={11} />
            <ellipse cx={128} cy={190} rx={46} ry={13} fill="#eef0a0" opacity={0.3 + k * 0.5} /><Mark x={128} y={160} ok r={14} />
            <Tx x={128} y={194} s={t("flat and dry", "հարթ և չոր", "ровно и сухо")} lang={lang} size={11} />
          </g>
        ) : null}
        {i === 1 ? <g><path d="M206,110 V200 M201,110 h10 M201,200 h10" stroke="#fff" strokeWidth="2" /><Tx x={76} y={84} s={t("ridgepole|(chest high)", "հիմնական ձող|(կրծքի|բարձրությամբ)", "конёк|(на высоте груди)")} lang={lang} size={11.5} /><Arrow d="M118,92 C136,92 152,96 168,102" /></g> : null}
        {i === 2 ? <g>{[0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <path key={j} d={`M${f * 60 - 6},${120 + j * 14} q10,-5 20,0 t20,0`} stroke="#0369a1" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity={Math.sin(f * Math.PI)} />; })}<Tx x={40} y={104} s={t("wind", "քամի", "ветер")} lang={lang} fill="#075985" size={13} /></g> : null}
        {i === 3 ? <g><Arrow d="M44,196 C44,150 92,106 134,92" w={3} /><Tx x={62} y={104} s={t("bottom first", "սկսի՛ր ներքևից", "начинай снизу")} lang={lang} size={11.5} /></g> : null}
        {i === 4 ? <Pill x={254} y={206} s={t("dry leaves", "չոր տերևներ", "сухие листья")} lang={lang} size={11} /> : null}
        {wet ? <Pill x={62} y={24} s={t("wind and rain", "քամի և անձրև", "ветер и дождь")} lang={lang} size={11} /> : null}
      </g>
    );
  },
};

/* ---------------- grade 7: fire with a ferro rod ---------------- */

/** The rod lies along its own axis: 0 is the tip, 122 the end of the handle. */
const Rod = ({ x, y, a, pull = 0 }: { x: number; y: number; a: number; pull?: number }) => (
  <g transform={`translate(${x},${y}) rotate(${a}) translate(${pull},0)`}>
    <Block x={0} y={-5} w={88} h={10} rx={3} color="#4b5563" lit="bar" />{[14, 22, 30, 38, 46].map((q) => <path key={q} d={`M${q},-4 l5,8`} stroke="#cbd5e1" strokeWidth="0.8" opacity="0.6" />)}
    <Block x={80} y={-9} w={46} h={18} rx={7} color="#d9742b" lit="bar" />
    <Grip x={102} y={2} s={0.95} rot={8} arm={90} />
  </g>
);

const firesteel: Mech = {
  title: t("Lighting tinder with a ferro rod", "Ինչպես վառել կրակավառելիքը ֆեռո ձողով", "Как разжечь растопку огнивом"),
  hint: t("A ferro rod works wet, in wind and at any height, and lasts for thousands of strikes.", "Ֆեռո ձողն աշխատում է թաց վիճակում, քամուն և ցանկացած բարձրության վրա և դիմանում է հազարավոր հարվածների։", "Огниво работает мокрым, на ветру и на любой высоте и выдерживает тысячи ударов."),
  caps: [
    t("Make a nest of very fine, dry tinder: dry grass, birch bark shavings, a pinch of cotton wool in the middle.", "Շատ բարակ, չոր կրակավառելիքից բույն սարքի՛ր․ չոր խոտ, կեչու կեղևի տաշեղ, մեջտեղում մի պտղունց բամբակ։", "Сделай гнездо из очень тонкой сухой растопки: сухая трава, стружка бересты, щепотка ваты в середине."),
    t("Rest the tip of the rod in the tinder. Hold the striker on the rod with its sharp edge at a steep angle.", "Ձողի ծայրը դի՛ր կրակավառելիքի մեջ։ Հարվածիչը սուր եզրով պահի՛ր ձողի վրա՝ մեծ անկյան տակ։", "Упри конец стержня в растопку. Прижми кресало острым краем к стержню под крутым углом."),
    t("Hold the striker still and pull the rod back, firmly and fast. That way you don't knock the nest apart.", "Հարվածիչն անշարժ պահի՛ր և ձողն ուժգին ու արագ ետ քաշի՛ր։ Այդպես բույնը չես քանդի։", "Держи кресало неподвижно и резко, с нажимом, тяни стержень назад. Так ты не разобьёшь гнездо."),
    t("Hot sparks shower into the tinder. Repeat until a spark catches and you see smoke.", "Տաք կայծերը թափվում են կրակավառելիքի մեջ։ Կրկնի՛ր, մինչև կայծը բռնկվի, և ծուխ տեսնես։", "Горячие искры сыплются в растопку. Повторяй, пока искра не займётся и не пойдёт дым."),
    t("Lift the nest and blow very gently from below. The glow grows into a flame.", "Բարձրացրու բույնը և ներքևից շատ թեթև փչի՛ր։ Շիկացումը վերածվում է բոցի։", "Подними гнездо и очень мягко подуй снизу. Тление разгорается в пламя."),
    t("Put the burning nest into your fire pit and add kindling at once, just like in the campfire lesson.", "Վառվող բույնը դի՛ր խարույկի տեղում և անմիջապես մանրափայտ ավելացրու, ինչպես խարույկի դասում։", "Положи горящее гнездо в кострище и сразу добавь хворост, как в уроке про костёр."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const bg = <g><Sky /><path d="M0,96 Q60,66 130,86 T320,78 V120 H0 Z" fill="#7fa37c" /><Ground y={112} fill="#a98a62" /></g>;
    const nest = (glow = 0) => <g><Shadow x={120} y={196} r={66} /><g transform="translate(-136,-92) scale(1.6,1.72)"><Tinder /></g><ellipse cx={120} cy={184} rx={22} ry={8} fill="#fbfaf5" />{[-12, -4, 5, 13].map((a) => <circle key={a} cx={120 + a} cy={181 - (a % 3)} r={7} fill="#fff" stroke="#e5e2d8" strokeWidth="0.6" />)}{glow ? <g><ellipse cx={120} cy={181} rx={18 * glow} ry={7 * glow} fill="#f97316" opacity="0.85" /><ellipse cx={120} cy={181} rx={10 * glow} ry={4 * glow} fill="#fde047" /></g> : null}</g>;
    if (i === 0) return (
      <g>{bg}<g transform={`translate(0,${(1 - k) * -30})`} opacity={Math.min(1, k * 3)}>{nest()}</g>
        <Pill x={62} y={40} s={t("dry grass", "չոր խոտ", "сухая трава")} lang={lang} size={12} /><Arrow d="M56,60 C56,100 66,140 82,164" c="#7c4a12" />
        <Pill x={226} y={40} s={t("cotton wool", "բամբակ", "вата")} lang={lang} size={12} /><Arrow d="M216,60 C206,110 170,150 140,172" c="#334155" />
      </g>
    );
    if (i <= 3) {
      // the striker stays above the nest; only the rod is pulled back, fast, and then set down again
      const f = i === 1 ? 0 : cyc(p * 2), pull = f < 0.16 ? (f / 0.16) * 62 : f < 0.4 ? 62 : 62 * (1 - part(f, 0.4, 0.9));
      const age = part(f, 0.04, 0.55), hx = 156, hy = 142;
      return (
        <g>{bg}{nest(i === 3 ? k : 0)}
          <Rod x={lerp(150, 124, i === 1 ? k : 1)} y={lerp(140, 172, i === 1 ? k : 1)} a={-43} pull={pull} />
          <g transform={`translate(${hx + (i === 1 ? (1 - k) * -30 : 0)},${hy - (i === 1 ? (1 - k) * 20 : 0)}) rotate(38)`}><Block x={-5} y={-50} w={10} h={56} rx={1.5} color="#c3ccd6" stroke="#64748b" lit="rod" /><Grip x={0} y={-40} rot={78} s={0.9} arm={90} /></g>
          {i > 1 && age > 0 && age < 1 ? Array.from({ length: 18 }, (_, j) => { const a = part(age, (j % 6) * 0.05, 0.72 + (j % 6) * 0.05); return a > 0 && a < 1 ? <circle key={j} cx={hx - a * (14 + ((j * 13) % 44))} cy={hy - a * ((j * 7) % 16) + a * a * (40 + ((j * 7) % 16))} r={2.6 - a * 1.4} fill={["#fff7c2", "#fde047", "#fb923c"][j % 3]} /> : null; }) : null}
          {i === 1 ? <g><Pill x={62} y={34} s={t("striker", "հարվածիչ", "кресало")} lang={lang} size={11} /><Pill x={270} y={194} s={t("ferro rod", "ֆեռո ձող", "огниво")} lang={lang} size={11} /></g> : null}
          {i === 2 ? <Arrow d="M204,58 L240,24" w={3.4} dash={false} /> : null}
          {i === 3 ? <g opacity={k}><Steam x={112} y={172} p={p} n={6} h={130} w={18} c="#78716c" /></g> : null}
        </g>
      );
    }
    if (i === 4) return (
      <g>{bg}
        <Lit d="M-10,230 V196 Q16,172 52,186 L70,230 Z" c="#4c9a6a" /><Lit d={bone([30, 196], [44, 160], 17, 15)} c={SKIN} />
        <HeadSide x={48} y={130} u={5.2} rot={-14} />
        {[0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <path key={j} d={`M${92 + f * 74},${136 - f * 16 + (j - 1) * 5} l18,-4`} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity={Math.sin(f * Math.PI) * 0.9} />; })}
        <Steam x={214} y={90} p={p} n={5} h={84} w={16} c="#78716c" />
        <Flame x={212} y={112} s={lerp(8, 52, k)} p={p} />
        <g transform="translate(20,-62)"><g transform="translate(40,20) scale(0.95)"><Tinder /></g></g>
        <g transform="translate(212,128) scale(1,-1)"><FlatHand x={4} y={0} flip s={1.45} arm={80} /></g>
      </g>
    );
    return (
      <g>{bg}
        <ellipse cx={160} cy={166} rx={90} ry={34} fill="#7d6547" /><Stones />
        <Tinder burnt={1} /><Flame x={148} y={172} s={34 + 14 * k} p={p + 0.4} /><Teepee n={Math.round(9 * k)} /><Flame x={164} y={176} s={38 + 26 * k} p={p} /><Stones front />
        <Steam x={160} y={96} p={p} h={70} w={16} c="#94a3b8" />
        {k < 1 ? <Grip x={lerp(226, 214, k)} y={lerp(70, 116, k)} rot={-70} s={0.85} arm={110} flip /> : null}
        <Pill x={160} y={24} s={t("add kindling at once", "անմիջապես մանրափայտ դիր", "сразу добавь хворост")} lang={lang} size={11} />
      </g>
    );
  },
};

/* ---------------- grade 7: using a pocket knife ---------------- */

/** A folding knife, pivot at (x, y). The blade swings into the slot on its sharp side: fold 0 = open, 180 = closed. */
const Knife = ({ x, y, a = 0, fold = 0, s = 1 }: { x: number; y: number; a?: number; fold?: number; s?: number }) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`}>
    <g transform={`rotate(${fold})`}>
      <path d="M-4,-6 H46 Q58,-5 66,4 Q58,7 48,7 H6 L-4,5 Z" fill="url(#mat-metal)" stroke="#64748b" strokeWidth="0.9" />
      <path d="M8,4.4 H48 Q56,4.6 63,3.8 Q58,7 48,7 H6 Z" fill="#f8fafc" /><path d="M12,-3 h18" stroke="#475569" strokeWidth="1.3" strokeLinecap="round" />
    </g>
    <Block x={-74} y={-9} w={80} h={17} rx={8} color="#c8322b" lit="bar" stroke="#7f1d1d" />
    <Block x={-6} y={-9} w={12} h={17} rx={4} color="#cbd5e1" lit="bar" />{[0, -26, -60].map((q) => <circle key={q} cx={q} cy={0} r={2.1} fill="#e8d9a0" stroke="#7c6a2c" strokeWidth="0.6" />)}
  </g>
);

const knife: Mech = {
  title: t("Pocket knife rules", "Գրպանի դանակի կանոններ", "Правила обращения с перочинным ножом"),
  hint: t("A sharp knife is safer than a blunt one: it cuts where you want with less force, so it slips less.", "Սուր դանակն ավելի անվտանգ է, քան բութը․ այն կտրում է այնտեղ, որտեղ ուզում ես, քիչ ուժով, ուստի ավելի քիչ է սահում։", "Острый нож безопаснее тупого: он режет куда нужно и с меньшим усилием, поэтому реже соскальзывает."),
  caps: [
    t("Before you open the knife, check your \"blood circle\": stretch out your arm and turn round. Nobody may be inside it.", "Դանակը բացելուց առաջ ստուգի՛ր քո «անվտանգության շրջանը»․ ձեռքդ մեկնի՛ր և պտտվի՛ր։ Ոչ ոք չպետք է լինի այդ շրջանի ներսում։", "Перед тем как открыть нож, проверь свой «круг безопасности»: вытяни руку и повернись. Внутри не должно быть никого."),
    t("Open the blade with your fingers on the back of it, away from the sharp edge, until it clicks.", "Բացի՛ր շեղբը՝ մատներդ պահելով նրա մեջքին, սուր եզրից հեռու, մինչև չխկա։", "Открывай лезвие, держа пальцы на его обухе, подальше от острого края, пока не щёлкнет."),
    t("Always cut away from your body, your hand and your legs. Never towards yourself.", "Միշտ կտրի՛ր դեպի դուրս՝ մարմնիցդ, ձեռքիցդ և ոտքերիցդ հեռու։ Երբեք դեպի քեզ։", "Всегда режь от себя: от тела, от руки и от ног. Никогда к себе."),
    t("Keep the work steady on a log or a table, not on your lap. Take small, slow cuts.", "Աշխատանքն ամուր պահի՛ր կոճղի կամ սեղանի վրա, ոչ թե ծնկներիդ։ Կտրի՛ր փոքր և դանդաղ շարժումներով։", "Держи заготовку на чурбаке или столе, а не на коленях. Режь маленькими, медленными движениями."),
    t("Close it with your palm flat on the handle side, fingers out of the blade's path.", "Փակի՛ր այն ափով՝ բռնակի կողմից, մատները շեղբի ճանապարհից հեռու։", "Закрывай ладонью со стороны рукоятки, пальцы — вне пути лезвия."),
    t("Never walk with an open knife. To hand it over, close it first, or offer the handle and say \"Thank you\" when it is taken.", "Երբեք մի՛ քայլիր բաց դանակով։ Ուրիշին տալիս նախ փակի՛ր այն կամ մեկնի՛ր բռնակով, և երբ վերցնում են, ասա՛ «Շնորհակալություն»։", "Никогда не ходи с открытым ножом. Чтобы передать, сначала закрой его или протяни рукояткой вперёд и скажи «Спасибо», когда его взяли."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    if (i === 0) {
      const a = p * Math.PI * 2, ex = 146 + Math.cos(a) * 96, ey = 178 + Math.sin(a) * 28;
      return (
        <g><Sky /><path d="M0,104 Q80,76 160,96 T320,88 V130 H0 Z" fill="#7fa37c" /><Ground y={112} />
          <ellipse cx={146} cy={178} rx={96} ry={28} fill="#fde68a" opacity="0.4" stroke={RED} strokeWidth="2.6" strokeDasharray="8 6" />
          <path d={`M146,178 L${ex},${ey}`} stroke={RED} strokeWidth="2.4" /><circle cx={ex} cy={ey} r={4} fill={RED} />
          <Kid x={146} y={184} s={2.3} arms={[90, 90]} mood="calm" />
          <Kid x={288} y={176} s={1.9} shirt="#e8923a" arms={[12, 12]} />
          <Tx x={146} y={26} s={t("nobody inside the circle", "շրջանի ներսում ոչ ոք", "в круге никого")} lang={lang} size={12.5} /><Mark x={290} y={48} ok r={13} />
        </g>
      );
    }
    const kn: Pt = [156, 104], S = 1.65;
    if (i === 1) {
      const fold = 180 * (1 - k), [fx, fy] = turn([kn[0] + 40 * S, kn[1] - 6 * S], kn, fold), r = ((fold + 90) * Math.PI) / 180;
      return (
        <g><Desk y={186} wall="#eef3f1" />
          <Knife x={kn[0]} y={kn[1]} fold={fold} s={S} />
          <Grip x={70} y={98} s={1.25} rot={24} arm={100} />
          {k < 1 ? <FlatHand x={fx - Math.cos(r) * 27} y={fy - Math.sin(r) * 27} rot={fold + 90} s={0.95} arm={80} /> : null}
          {k === 1 ? <Tx x={236} y={66} s={t("click!", "չըխկ", "щёлк!")} lang={lang} size={18} fill={GREEN} w={900} /> : null}
          <Pill x={234} y={204} s={t("fingers on the back", "մատները մեջքին", "пальцы на обухе")} lang={lang} size={11} />
        </g>
      );
    }
    if (i === 2 || i === 3) {
      const n = i === 2 ? 2 : 1, f = cyc(p * n), cut = f < 0.6 ? f / 0.6 : 1 - part(f, 0.68, 1), lift = f > 0.6 ? Math.sin(part(f, 0.6, 1) * Math.PI) * 16 : 0, len = i === 2 ? 78 : 44;
      const kx = (i === 2 ? 140 : 166) + cut * len;
      return (
        <g><Desk y={i === 3 ? 178 : 196} wall="#e9f1e6" top="#8fb06f" />
          {i === 3 ? <g><Shadow x={236} y={204} r={64} /><Lit d="M180,132 V200 Q236,214 292,200 V132 Z" c="#8a5f38" lit="rod" /><ellipse cx={236} cy={132} rx={56} ry={13} fill="#dcb37c" stroke="#7a5230" /><ellipse cx={236} cy={132} rx={36} ry={8} fill="none" stroke="#a97b45" /><ellipse cx={236} cy={132} rx={17} ry={4} fill="none" stroke="#a97b45" /></g> : null}
          <Lit d={bone([28, 116], [272, 118], 8.5, 7.5)} c="#7a5230" lit="bar" stroke="#4a2f1b" />
          <path d={`M${i === 2 ? 142 : 168},109.6 H${i === 2 ? 262 : 262} Q275,111 279,118 Q268,115 ${i === 2 ? 142 : 168},114.6 Z`} fill="#f0d5a2" />
          <Knife x={kx - 26} y={148 - lift} a={-52} s={1.15} />
          {f < 0.62 ? <path d={`M${kx + 6},108 q${8 + cut * 6},${-4 - cut * 8} ${4 + cut * 8},${-10 - cut * 8} q-10,-2 -8,7`} stroke="#f0d5a2" strokeWidth="4" fill="none" strokeLinecap="round" /> : <path d={`M${kx + 30 + part(f, 0.6, 1) * 20},${96 + part(f, 0.6, 1) ** 2 * 96} q12,-6 10,-14 q-10,0 -6,8`} stroke="#f0d5a2" strokeWidth="4" fill="none" strokeLinecap="round" />}
          <Grip x={kx - 52} y={182 - lift} rot={-46} s={1.05} arm={90} />
          <Grip x={58} y={114} rot={14} s={1.1} arm={120} />
          <Arrow d={i === 2 ? "M150,72 H262" : "M150,72 H232"} c="#15803d" w={3.6} dash={false} />
          <Tx x={200} y={60} s={t("away from you", "քեզնից հեռու", "от себя")} lang={lang} fill="#15803d" size={13} />
          {i === 2 ? <g><Arrow d="M88,34 H40" c={RED} w={3} dash={false} /><Mark x={108} y={34} ok={false} r={11} /><Tx x={70} y={22} s={t("towards you", "դեպի քեզ", "к себе")} lang={lang} fill={RED} size={11} /></g> : <Pill x={236} y={172} s={t("steady on a log", "ամուր կոճղի վրա", "на чурбаке")} lang={lang} size={10} />}
        </g>
      );
    }
    if (i === 4) {
      const fold = 180 * k, [cx, cy] = turn([kn[0] + 46 * S, kn[1] - 17 * S], kn, fold);
      return (
        <g><Desk y={196} wall="#eef3f1" />
          <Knife x={kn[0]} y={kn[1]} fold={fold} s={S} />
          <Grip x={62} y={k > 0.5 ? 96 : 98} s={1.25} rot={180} arm={80} />
          <FlatHand x={cx} y={cy} rot={fold} s={1.05} arm={90} flip />
          <Pill x={218} y={24} s={t("palm, not fingertips", "ափով, ոչ մատների ծայրերով", "ладонью, не кончиками пальцев")} lang={lang} size={10.5} />
        </g>
      );
    }
    const give = part(k, 0, 0.8), hx = lerp(142, 160, give);
    return (
      <g><Sky /><Ground y={150} />
        <Shadow x={92} y={204} r={20} /><Shadow x={228} y={204} r={20} />
        <Side hip={[92, 133]} u={1.42} kid feet={[[86, 199], [98, 199]]} hands={[[hx - 12, 106], null]} lean={3} shirt="#4f8fe0" />
        <Side hip={[228, 133]} u={1.42} kid dir={-1} feet={[[234, 199], [222, 199]]} hands={[[lerp(196, 180, give), 107], null]} lean={3} shirt="#e8923a" hair="#2b211c" />
        <Knife x={hx - 8} y={103} a={180} s={0.52} fold={180} />
        <Tx x={160} y={24} s={t("closed, handle first", "փակ, բռնակով", "закрытым, рукояткой")} lang={lang} size={12.5} />
        {p > 0.5 ? <Pill x={92} y={48} s={t("\"Thank you!\"", "«Շնորհակալությո՛ւն»", "«Спасибо!»")} lang={lang} size={11} /> : null}
        <Mark x={160} y={138} ok r={12} />
      </g>
    );
  },
};

/* ---------------- grade 7: a pizza-box solar oven ---------------- */

const solaroven: Mech = {
  title: t("A solar oven from a pizza box", "Արևային վառարան պիցցայի տուփից", "Солнечная печь из коробки от пиццы"),
  hint: t("Works best on a clear, sunny day between 11:00 and 15:00.", "Լավագույնս աշխատում է պարզ, արևոտ օրը՝ ժամը 11:00-ից 15:00-ն։", "Лучше всего работает в ясный солнечный день с 11:00 до 15:00."),
  caps: [
    t("Draw a square on the lid, 3 cm from the edges. With an adult, cut three sides and fold the flap up.", "Կափարիչի վրա նկարի՛ր քառակուսի՝ եզրերից 3 սմ հեռու։ Մեծահասակի հետ կտրի՛ր երեք կողմը և ծալի՛ր փեղկը վեր։", "Начерти на крышке квадрат в 3 см от краёв. Со взрослым прорежь три стороны и отогни створку вверх."),
    t("Cover the inside of the flap with smooth kitchen foil, shiny side out. It is a mirror for sunlight.", "Փեղկի ներսը ծածկի՛ր հարթ խոհանոցային փայլաթիթեղով՝ փայլուն կողմը դուրս։ Դա արևի լույսի հայելի է։", "Обклей внутреннюю сторону створки гладкой фольгой блестящей стороной наружу. Это зеркало для солнечного света."),
    t("Tape cling film tightly over the hole in the lid. It lets light in and keeps warm air from escaping.", "Կափարիչի անցքի վրա ամուր կպցրու սննդային թաղանթ։ Այն ներս է թողնում լույսը և դուրս չի թողնում տաք օդը։", "Плотно заклей отверстие в крышке пищевой плёнкой. Она пропускает свет и не выпускает тёплый воздух."),
    t("Line the bottom with black paper. Dark colours soak up light and turn it into heat.", "Հատակը պատի՛ր սև թղթով։ Մուգ գույները կլանում են լույսը և վերածում ջերմության։", "Выстели дно чёрной бумагой. Тёмные цвета поглощают свет и превращают его в тепло."),
    t("Face the box to the Sun and prop the flap with a stick so the foil throws light through the window.", "Տուփը շրջի՛ր դեպի Արևը և փեղկը փայտիկով հենի՛ր այնպես, որ փայլաթիթեղը լույսն ուղարկի պատուհանի միջով։", "Поверни коробку к Солнцу и подопри створку палочкой так, чтобы фольга направляла свет в окошко."),
    t("Wait 30–60 minutes. Inside it gets hot enough to melt chocolate and cheese. Use an oven glove!", "Սպասի՛ր 30–60 րոպե։ Ներսում այնքան տաք է դառնում, որ շոկոլադն ու պանիրը հալվում են։ Օգտագործի՛ր խոհանոցային ձեռնոց։", "Подожди 30–60 минут. Внутри становится так жарко, что плавятся шоколад и сыр. Бери прихватку!"),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const top = (u: number, v: number): Pt => [64 + 164 * u + 48 * v, 134 - 30 * v];
    const quad = (a: Pt[]) => `M${a.map((q) => q.join(",")).join(" L")} Z`;
    // the flap is a mirror hinged on the right of the opening; 0 = shut, 100 = just past upright
    const open = ((i === 0 ? 100 * k : 100) * Math.PI) / 180, m: Pt = [-Math.cos(open), -Math.sin(open)], len = 104;
    const h0 = top(0.88, 0.16), h1 = top(0.88, 0.84), hinge = top(0.88, 0.5);
    const flap = quad([h0, h1, [h1[0] + m[0] * len, h1[1] + m[1] * len], [h0[0] + m[0] * len, h0[1] + m[1] * len]]);
    const hole = quad([top(0.24, 0.16), top(0.88, 0.16), top(0.88, 0.84), top(0.24, 0.84)]);
    const sun: Pt = [0.5, 0.866], dot = sun[0] * m[0] + sun[1] * m[1], back: Pt = [2 * dot * m[0] - sun[0], 2 * dot * m[1] - sun[1]];
    const foil = i === 1 ? k : i > 1 ? 1 : 0, black = i === 3 ? k : i > 3 ? 1 : 0, lit = i >= 4;
    const melt = i === 5 ? p : 0;
    return (
      <g>
        {lit ? <g><Sky /><Ground y={150} /></g> : <Desk y={168} wall="#f3efe6" />}
        <Shadow x={160} y={202} r={118} />
        {lit ? <Sun x={34} y={30} r={18} p={p} /> : null}
        <path d={quad([top(1, 0), top(1, 1), [276, 170], [228, 200]])} fill="#a77b43" />
        <path d={quad([top(0, 0), top(1, 0), top(1, 1), top(0, 1)])} fill="#d8b076" stroke="#8f6530" />
        <path d={hole} fill={black > 0.5 ? "#2b2724" : "#8a6a3f"} />
        {i >= 2 ? <g opacity={i === 2 ? Math.min(1, k * 1.5) : 1} transform={i === 2 ? `translate(0,${(1 - k) * -40})` : undefined}><path d={quad([top(0.19, 0.08), top(0.86, 0.08), top(0.86, 0.92), top(0.19, 0.92)])} fill="#d6effb" opacity="0.42" stroke="#7fb4d0" /><path d={`M${top(0.3, 0.2)} L${top(0.42, 0.8)} M${top(0.4, 0.2)} L${top(0.5, 0.66)}`} stroke="#fff" strokeWidth="3" opacity="0.7" /></g> : null}
        <Lit d="M64,134 H228 V200 H64 Z" c="#c99a5b" stroke="#8f6530" />
        {i >= 3 ? (
          <g>
            <rect x={78} y={142} width={136} height={48} rx={3} fill="#8a6a3f" /><rect x={78} y={142} width={136} height={48} rx={3} fill={i === 5 ? "#f97316" : "#3b2f22"} opacity={i === 5 ? 0.3 + 0.08 * wob(p, 1) : 0.25} />
            <rect x={78} y={183} width={136 * black} height={7} fill="#161412" />
            {i === 5 ? (
              <g>
                <ellipse cx={146} cy={184} rx={36} ry={4} fill="#e2e8f0" stroke="#94a3b8" />
                <path d={`M${128 - melt * 7},183 V${lerp(172, 179, melt)} Q146,${lerp(171, 176, melt)} ${164 + melt * 7},${lerp(172, 179, melt)} V183 Z`} fill="#4a2412" /><Block x={132} y={lerp(161, 169, melt)} w={28} h={11 + melt * 2} rx={5} color="#fdf8ee" />
                {[0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <path key={j} d={`M${98 + j * 46},${180 - f * 26} q4,-4 0,-8 q-4,-4 0,-8`} stroke="#fdba74" strokeWidth="2" fill="none" opacity={Math.sin(f * Math.PI)} />; })}
              </g>
            ) : null}
          </g>
        ) : null}
        {lit ? <Lit d={bone([246, 172], [hinge[0] + m[0] * len * 0.6 + 4, hinge[1] + m[1] * len * 0.6], 2.6, 2.2)} c="#8a5f38" /> : null}
        <path d={flap} fill="#d8b076" stroke="#8f6530" />{foil ? <g opacity={foil}><path d={flap} fill="url(#mat-metal)" stroke="#94a3b8" /><path d={quad([[h0[0] + m[0] * 20 + 4, h0[1] + m[1] * 20 - 3], [h1[0] + m[0] * 40 - 4, h1[1] + m[1] * 40 + 3], [h1[0] + m[0] * 62 - 4, h1[1] + m[1] * 62 + 3], [h0[0] + m[0] * 50 + 4, h0[1] + m[1] * 50 - 3]])} fill="#fff" opacity="0.55" /></g> : null}
        {lit ? [0.36, 0.6, 0.84].map((q, j) => {
          const hit: Pt = [hinge[0] + m[0] * len * q, hinge[1] + m[1] * len * q], far = Math.min(150, (hit[1] - 8) / sun[1]), go = (hinge[1] - hit[1]) / back[1];
          const d = `M${hit[0] - sun[0] * far},${hit[1] - sun[1] * far} L${hit} L${hit[0] + back[0] * go},${hit[1] + back[1] * go}`;
          return <g key={q}><path d={d} fill="none" stroke="#fde68a" strokeWidth="5" opacity="0.5" /><path d={d} fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="12 8" strokeDashoffset={-p * 80 - j * 6} /></g>;
        }) : null}
        {i === 0 ? <g><path d={hole} fill="none" stroke={RED} strokeWidth="1.8" strokeDasharray="6 4" /><Pill x={90} y={36} s={t("3 cm border", "3 սմ եզր", "отступ 3 см")} lang={lang} size={11} /><Arrow d="M80,56 C70,80 68,104 76,124" /></g> : null}
        {i === 1 ? <Pill x={90} y={36} s={t("foil = mirror", "փայլաթիթեղ = հայելի", "фольга = зеркало")} lang={lang} size={11} /> : null}
        {i === 2 ? <Pill x={96} y={36} s={t("cling film window", "թաղանթե պատուհան", "окно из плёнки")} lang={lang} size={11} /> : null}
        {i === 3 ? <Pill x={90} y={36} s={t("black absorbs", "սևը կլանում է", "чёрное поглощает")} lang={lang} size={11} /> : null}
        {i === 5 ? <Pill x={280} y={206} s={t("60–90 °C", "60–90 °C", "60–90 °C")} lang={lang} w={70} size={11} fill="#fee2e2" stroke={RED} color={RED} /> : null}
      </g>
    );
  },
};

/* ---------------- grade 8: CPR ---------------- */

/** The patient on their back, head to the right; `back` tilts the head back, `press` (in % of body height) pushes the chest in. */
const Patient = ({ back = 0, press = 0 }: { back?: number; press?: number }) => (
  <g>
    <Shadow x={124} y={197} r={106} />
    <Side hip={[112, 184]} u={1.85} dir={-1} lean={-90} nod={-back} feet={[[28, 189], [30, 186]]} toes={-90} hands={[[106, 192], [104, 187]]} press={press} shut shirt="#4f8fe0" hair="#5b4a42" />
  </g>
);
/** The rescuer kneels behind the patient, facing us; `down` is how far the shoulders sink, in px. */
const Rescuer = ({ x, hands, down = 0, mood = "calm", tilt }: { x: number; hands: [Pt | null, Pt | null]; down?: number; mood?: "calm" | "talk"; tilt?: number }) => (
  <g>
    {[-1, 1].map((s) => <Lit key={s} d={bone([x + s * 9, 144], [x + s * 17, 186], 10, 9)} c="#3b4a63" />)}
    <Front x={x} y={238} h={185} legs={false} trunk={0.76 - down / 54.6} hands={hands} mood={mood} tilt={tilt} shirt="#c2453f" hair="#2f2520" />
  </g>
);
/** One hand on the other, seen from the fingers: the heel is on the breastbone. */
const Stacked = ({ x, y }: { x: number; y: number }) => <g>{[0, 1].map((j) => <g key={j}><Lit d={`M${x - 11 + j},${y - j * 6} q0,-7 11,-7 q11,0 11,7 q-1,4 -11,4 q-10,0 -11,-4 Z`} c={SKIN} stroke={SKIN_D} sw={0.8} />{[-5, 0, 5].map((a) => <path key={a} d={`M${x + a},${y - j * 6 - 3} v6`} stroke={SKIN_D} strokeWidth="0.8" />)}</g>)}</g>;
const AED = ({ x, y, s = 1, children }: { x: number; y: number; s?: number; children?: ReactNode }) => <g transform={`translate(${x},${y}) scale(${s})`}><Block x={-34} y={-24} w={68} h={50} rx={8} color="#2f9e52" stroke="#14532d" /><path d="M-12,-24 q0,-9 12,-9 q12,0 12,9" fill="none" stroke="#14532d" strokeWidth="4" /><path d="M0,16 C-22,2 -16,-15 -6,-14 Q0,-13 0,-7 Q0,-13 6,-14 C16,-15 22,2 0,16 Z" fill="#fff" /><path d="M3,-9 l-8,11 h5 l-3,8 l9,-11 h-5 Z" fill="#2f9e52" />{children}</g>;

const cpr: Mech = {
  title: t("Hands-only CPR", "Սրտի մերսում ձեռքերով", "Сердечно-лёгочная реанимация руками"),
  hint: t("Practise only on a training dummy or a firm cushion, never on a person who is breathing.", "Վարժվի՛ր միայն ուսումնական մանեկենի կամ ամուր բարձի վրա, երբեք շնչող մարդու վրա։", "Тренируйся только на манекене или плотной подушке, никогда на дышащем человеке."),
  caps: [
    t("Someone collapses. Check it's safe for you, then tap their shoulders and shout: \"Are you all right?\"", "Ինչ-որ մեկն ընկնում է։ Ստուգի՛ր, որ քեզ համար անվտանգ է, հետո թփթփացրու ուսերին և բարձր հարցրու․ «Լա՞վ եք»։", "Человек падает. Убедись, что тебе ничего не угрожает, потом похлопай его по плечам и громко спроси: «Вы меня слышите?»"),
    t("No answer? Tilt the head back, lift the chin, and look, listen and feel for normal breathing for up to 10 seconds.", "Պատասխան չկա՞։ Գլուխն ետ թեքի՛ր, կզակը բարձրացրու և մինչև 10 վայրկյան նայի՛ր, լսի՛ր և զգա՛, թե արդյոք նորմալ է շնչում։", "Нет ответа? Запрокинь голову, приподними подбородок и до 10 секунд смотри, слушай и чувствуй, дышит ли человек нормально."),
    t("Not breathing normally? Call 112 on speaker and send someone to bring a defibrillator (AED).", "Նորմալ չի՞ շնչում։ Զանգի՛ր 112՝ բարձրախոսով, և մեկին ուղարկի՛ր դեֆիբրիլյատոր բերելու։", "Не дышит нормально? Позвони 112 по громкой связи и отправь кого-нибудь за дефибриллятором (АНД)."),
    t("Kneel beside them. Put the heel of one hand in the centre of the chest, the other hand on top, arms straight.", "Ծնկի՛ իջիր կողքին։ Մի ձեռքի ափի հիմքը դի՛ր կրծքավանդակի կենտրոնում, մյուս ձեռքը՝ վրան, ձեռքերն ուղիղ։", "Встань на колени рядом. Положи основание ладони на центр грудной клетки, другую руку сверху, руки прямые."),
    t("Push hard and fast: 5–6 cm deep, 100–120 times a minute. Let the chest come back up each time. Don't stop.", "Սեղմի՛ր ուժեղ և արագ․ 5–6 սմ խորությամբ, րոպեում 100–120 անգամ։ Ամեն անգամ թող կրծքավանդակը վերադառնա։ Մի՛ դադարիր։", "Нажимай сильно и быстро: на 5–6 см, 100–120 раз в минуту. Каждый раз давай груди подняться. Не останавливайся."),
    t("When the AED arrives, switch it on and do exactly what its voice says. Keep pushing until help takes over.", "Երբ դեֆիբրիլյատորը գա, միացրո՛ւ այն և արա՛ ճիշտ այն, ինչ ասում է նրա ձայնը։ Շարունակի՛ր սեղմել, մինչև օգնությունը փոխարինի քեզ։", "Когда принесут АНД, включи его и делай точно то, что говорит его голос. Продолжай нажимать, пока тебя не сменят."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const floor = <Desk y={150} wall="#eef2f6" top="#c9b79c" />;
    if (i === 0) {
      const tap = Math.max(0, wob(p, 4)) * 7;
      return (
        <g>{floor}
          <Rescuer x={160} hands={[[150, 160 - tap], [172, 160 - tap]]} mood="talk" /><Patient />
          <Pill x={240} y={36} s={t("Are you all right?", "Լա՞վ եք", "Вы меня слышите?")} lang={lang} size={13} />
          <path d="M206,50 L192,66 L222,52 Z" fill="#fff" />
        </g>
      );
    }
    if (i === 1) return (
      <g>{floor}
        <Patient back={k * 26} />
        <Shadow x={272} y={198} r={36} />
        <Side hip={[258, 151]} u={1.85} dir={-1} lean={78} nod={-66} feet={[[296, 193], [300, 190]]} toes={62} hands={[[lerp(206, 203, k), 162], [181, lerp(172, 168, k)]]} shirt="#c2453f" hair="#2f2520" pants="#3b4a63" />
        <Dial x={52} y={52} r={32} f={p} c="#fde68a" /><Tx x={52} y={102} s={t("≤ 10 s", "≤ 10 վ", "≤ 10 с")} lang={lang} size={13} w={900} />
        <Tx x={200} y={36} s={t("look · listen · feel", "նայի՛ր · լսի՛ր · զգա՛", "смотри · слушай · чувствуй")} lang={lang} size={13} />
        <Arrow d="M150,132 C138,140 134,152 136,164" c="#0369a1" /><Tx x={84} y={136} s={t("chest rising?", "կուրծքը շարժվո՞ւմ է", "грудь движется?")} lang={lang} size={10} fill="#075985" />
      </g>
    );
    if (i === 2) return (
      <g>{floor}
        <Rescuer x={154} hands={[[140, 164], [lerp(178, 200, k), lerp(150, 116, k)]]} mood="talk" /><Patient back={26} />
        <Walk x={lerp(240, 290, p)} y={176} h={112} far={p * 50} shirt="#e0a030" />
        <g transform="translate(220,38)"><path d="M14,22 L34,34 L28,20 Z" fill="#fff" /><rect x={-42} y={-32} width={84} height={56} rx={12} fill="#fff" stroke="#cbd5e1" /><AED x={-14} y={-2} s={0.62} /><Tx x={24} y={2} s={t("AED", "ԴԵՖ", "АНД")} lang={lang} size={11} fill="#15803d" w={900} /></g>
        <Mobile x={50} y={70} w={56} screen="#dcfce7"><text y={-6} textAnchor="middle" fontSize="20" fontWeight="900" fill={RED}>112</text><circle cy={26} r={9} fill="#16a34a" /><path d="M-4,23 h3 l4,-3.4 v12.8 l-4,-3.4 h-3 Z" fill="#fff" /></Mobile>
        {[0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <path key={j} d={`M${84 + f * 16},${70 - 8 - f * 12} q${6 + f * 4},${8 + f * 12} 0,${16 + f * 24}`} stroke="#16a34a" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity={1 - f} />; })}
      </g>
    );
    if (i === 3 || i === 4) {
      // six pushes in 3.2 s = 112 a minute; the chest comes all the way back between them
      const d = i === 4 ? ((1 - Math.cos(p * Math.PI * 12)) / 2) * 6 : 0, y = i === 3 ? lerp(150, 172, k) : 172 + d;
      return (
        <g>{floor}
          <Rescuer x={154} down={d + (i === 3 ? (k - 1) * 14 : 0)} hands={[[151, y - 7], [157, y - 7]]} tilt={0} />
          <Patient back={8} press={d / 1.85} />
          <Stacked x={154} y={y - 1} />
          {i === 3 ? (
            <g><Tx x={252} y={52} s={t("centre of the chest|arms straight", "կրծքի կենտրոն|ձեռքերն ուղիղ", "центр груди|руки прямые")} lang={lang} size={12} /><Arrow d="M244,74 C234,120 200,156 172,168" /></g>
          ) : (
            <g><text x={258} y={74} textAnchor="middle" fontSize="42" fontWeight="900" fill={RED}>{Math.min(6, Math.floor(p * 6) + 1)}</text><Tx x={258} y={98} s={t("5–6 cm deep|100–120 a minute", "5–6 սմ խորությամբ|րոպեում 100–120", "глубина 5–6 см|100–120 в минуту")} lang={lang} size={11} /><Arrow d={`M54,${92 + d} V${134 + d}`} c={RED} w={5} dash={false} /></g>
          )}
        </g>
      );
    }
    return (
      <g><Desk y={0} wall="#fff" top="#d9c9ae" />
        <Front x={98} y={292} h={226} shirt={SKIN} legs={false} arms={[16, 16]} mood="shut" hair="#5b4a42" />
        <Lit d="M76,176 H120 L124,230 H72 Z" c="#334155" />
        <path d="M80,122 C60,150 130,214 206,150 M120,158 C150,184 180,176 206,154" stroke="#1f2937" strokeWidth="2.4" fill="none" />
        {[[80, 118, -14], [119, 154, 16]].map(([x, y, a], j) => <g key={j} transform={`translate(${x},${y}) rotate(${a}) scale(${lerp(1.5, 1, part(k, j * 0.4, 0.6 + j * 0.4))})`} opacity={part(k, j * 0.4, 0.3 + j * 0.4)}><rect x={-9} y={-12} width={18} height={24} rx={5} fill="#fff" stroke="#64748b" strokeWidth="1.4" /><path d="M2,-7 l-6,8 h4 l-2,6 l7,-8 h-4 Z" fill="#f59e0b" /></g>)}
        <AED x={236} y={146} s={1.25} /><circle cx={266} cy={168} r={4} fill="#fde047" opacity={0.6 + 0.4 * wob(p, 3)} />
        {[0, 1].map((j) => { const f = cyc(p * 2, j / 2); return <path key={j} d={`M${212 - f * 8},${98 - f * 16} Q236,${88 - f * 26} ${260 + f * 8},${98 - f * 16}`} stroke="#15803d" strokeWidth="2.4" fill="none" opacity={1 - f} />; })}
        <Pill x={220} y={44} s={t("\"Don't touch the patient…\"", "«Մի՛ դիպչեք հիվանդին…»", "«Не прикасайтесь к пациенту…»")} lang={lang} size={9.5} fill="#dcfce7" stroke={GREEN} color="#15803d" />
      </g>
    );
  },
};

/* ---------------- grade 8: choking ---------------- */

const VICTIM = { u: 1.55, shirt: "#e0a030", hair: "#5b3a1c" }, HELPER = { u: 1.55, shirt: "#3f78c9", hair: "#2f2520", pants: "#3b3f52" };
/** Back blows: the helper stands beside and a little behind, holds the chest with one hand and hits with the heel of the other; `up` 0 = hand on the back. */
const Blow = ({ up }: { up: number }) => {
  const helper = { ...HELPER, hip: [142, 125] as Pt, lean: 16, nod: 12, feet: [[128, 196], [152, 197]] as [Pt, Pt], hands: [[lerp(188, 168, up), lerp(91, 50, up)], [212, 116]] as [Pt, Pt] };
  return (
    <g><Shadow x={164} y={202} r={56} />
      <Side {...helper} show="body" />
      <Side {...VICTIM} hip={[176, 128]} lean={54} nod={-6} open feet={[[174, 197], [188, 197]]} hands={[[226, 132], [224, 128]]} />
      <Side {...helper} show="arm" />
    </g>
  );
};
/** Belly thrusts from behind; `pull` 1 = fist pulled in and up. */
const Thrust = ({ pull = 0, on = 1 }: { pull?: number; on?: number }) => {
  const fist: Pt = [lerp(120, 194 - pull * 4, on), lerp(140, 112 - pull * 7, on)];
  const helper = { ...HELPER, hip: [150, 129] as Pt, lean: 9, nod: 4, feet: [[132, 197], [164, 197]] as [Pt, Pt], hands: [[fist[0] - 5, fist[1]], fist] as [Pt, Pt] };
  return (
    <g><Shadow x={164} y={202} r={50} />
      <Side {...helper} show="body" />
      <Side {...VICTIM} hip={[176, 127 - pull * 2]} lean={16} nod={-4} open feet={[[172, 197], [188, 197]]} hands={[[202, 134], [206, 132]]} />
      <Side {...helper} show="arm" />
      <Ball x={fist[0] + 1} y={fist[1]} r={5.6} color={SKIN} />
    </g>
  );
};
/** One blow of five in a loop: a fast stroke, a short rest, a slower way back. */
const beat5 = (p: number) => { const f = cyc(p * 5); return f < 0.2 ? 1 - (f / 0.2) ** 2 : f < 0.35 ? 0 : (1 - Math.cos(part(f, 0.35, 1) * Math.PI)) / 2; };

const choking: Mech = {
  title: t("Helping someone who is choking", "Ինչպես օգնել շնչահեղձ եղող մարդուն", "Как помочь подавившемуся человеку"),
  hint: t("Practise only the hand positions with a friend. Never really hit or squeeze someone who is not choking.", "Ընկերոջ հետ վարժվի՛ր միայն ձեռքերի դիրքերը։ Երբեք իսկապես մի՛ հարվածիր և մի՛ սեղմիր չշնչահեղձվողին։", "С другом тренируй только положение рук. Никогда по-настоящему не бей и не сжимай того, кто не подавился."),
  caps: [
    t("Someone suddenly can't speak or breathe and grabs their throat. This is the sign for choking.", "Ինչ-որ մեկը հանկարծ չի կարողանում խոսել կամ շնչել և բռնում է կոկորդը։ Սա շնչահեղձ լինելու նշանն է։", "Человек вдруг не может говорить или дышать и хватается за горло. Это знак удушья."),
    t("Ask: \"Are you choking?\" If they can cough, tell them to keep coughing hard. Coughing is the best way out.", "Հարցրու․ «Շնչահեղձ ե՞ք լինում»։ Եթե կարող է հազալ, ասա՛, որ ուժեղ հազա։ Հազը լավագույն ելքն է։", "Спроси: «Вы подавились?» Если человек может кашлять, скажи ему сильно кашлять. Кашель — лучший выход."),
    t("If they can't cough: lean them forward and give up to 5 sharp blows between the shoulder blades with the heel of your hand.", "Եթե չի կարողանում հազալ, թեքի՛ր նրան առաջ և ափի հիմքով թիակների միջև տուր մինչև 5 ուժեղ հարված։", "Если не может кашлять: наклони его вперёд и нанеси до 5 резких ударов основанием ладони между лопатками."),
    t("Still stuck? Stand behind them, put your fist just above the belly button, and hold it with your other hand.", "Դեռ խցանված է՞։ Կանգնի՛ր նրա ետևում, բռունցքդ դի՛ր պորտից քիչ վերև և մյուս ձեռքով բռնի՛ր այն։", "Всё ещё застряло? Встань сзади, положи кулак чуть выше пупка и обхвати его другой рукой."),
    t("Pull sharply inwards and upwards, up to 5 times. Each thrust pushes air up to pop the object out.", "Կտրուկ քաշի՛ր դեպի ներս և վեր՝ մինչև 5 անգամ։ Ամեն հրում օդը վեր է մղում, որ առարկան դուրս թռչի։", "Резко тяни внутрь и вверх, до 5 раз. Каждый толчок выталкивает воздух вверх, чтобы предмет вылетел."),
    t("Keep switching 5 back blows and 5 thrusts, and call 112. If they collapse, start CPR.", "Շարունակի՛ր հերթափոխել 5 հարված մեջքին և 5 հրում, և զանգի՛ր 112։ Եթե ուշագնաց լինի, սկսի՛ր սրտի մերսումը։", "Чередуй 5 ударов по спине и 5 толчков и звони 112. Если человек потеряет сознание, начинай СЛР."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const bg = <Desk y={178} wall="#f6efe6" top="#cdb594" />;
    if (i === 0) return (
      <g>{bg}
        <Front x={112} y={212} h={176} hands={[[lerp(88, 104, k), lerp(120, 78, k)], [lerp(136, 120, k), lerp(120, 78, k)]]} mood="worry" shirt={VICTIM.shirt} hair={VICTIM.hair} tilt={wob(p, 2) * 2} />
        <Tx x={236} y={72} s={t("can't speak|can't breathe", "չի կարողանում|խոսել, շնչել", "не может говорить|и дышать")} lang={lang} size={13} fill={RED} />
      </g>
    );
    if (i === 1) {
      const cough = Math.max(0, wob(p, 4));
      return (
        <g>{bg}<Shadow x={82} y={204} r={22} /><Shadow x={226} y={204} r={22} />
          <Side {...HELPER} hip={[82, 128]} lean={5} feet={[[74, 197], [90, 197]]} hands={[[126, 104], null]} open={p < 0.4} />
          <Side {...VICTIM} hip={[226, 128]} dir={-1} lean={16 + cough * 8} open feet={[[232, 197], [218, 197]]} hands={[[196, 78 + cough * 3], [212, 130]]} />
          {[0, 1, 2].map((j) => { const f = cyc(p * 4, 0.75); return <path key={j} d={`M${188 - f * 16},${66 + j * 6 + f * (j - 1) * 5} h-8`} stroke="#0369a1" strokeWidth="2.2" strokeLinecap="round" opacity={(1 - f) * 0.9} />; })}
          <Pill x={84} y={28} s={t("Are you choking?", "Շնչահեղձ ե՞ք լինում", "Вы подавились?")} lang={lang} size={11} /><Tx x={252} y={32} s={t("cough! cough!", "հա՛զ, հա՛զ", "кхе! кхе!")} lang={lang} size={14} fill="#0369a1" />
        </g>
      );
    }
    if (i === 2) {
      const up = beat5(p);
      return (
        <g>{bg}<Blow up={up} />
          {up < 0.3 ? <path d="M186,68 l-3,-10 M198,72 l5,-9 M206,82 l9,-4" stroke={RED} strokeWidth="2.6" strokeLinecap="round" /> : null}
          <text x={52} y={62} textAnchor="middle" fontSize="28" fontWeight="900" fill={RED}>× 5</text><Tx x={260} y={36} s={t("between the|shoulder blades", "թիակների|միջև", "между|лопатками")} lang={lang} size={12} /><Arrow d="M242,58 C234,72 218,82 202,88" />
        </g>
      );
    }
    if (i === 3 || i === 4) {
      const pull = i === 4 ? 1 - beat5(p) : 0, out = i === 4 ? part(p, 0.83, 1) : 0;
      return (
        <g>{bg}<Thrust pull={pull} on={i === 3 ? k : 1} />
          {out ? <Ball x={206 + out * 80} y={66 - out * 16 + out * out * 72} r={4.5} color="#a8602a" /> : null}
          {i === 4 ? <g><path d="M226,122 Q212,122 211,96" fill="none" /><Arrow d="M244,122 C224,122 214,112 210,92" c={RED} w={3.6} dash={false} /><text x={270} y={62} textAnchor="middle" fontSize="28" fontWeight="900" fill={RED}>× 5</text></g>
            : <g><Tx x={266} y={84} s={t("fist above|the belly button", "բռունցքը|պորտից վերև", "кулак выше|пупка")} lang={lang} size={12} /><Arrow d="M250,102 C236,112 220,114 206,113" /></g>}
        </g>
      );
    }
    const second = p >= 0.5, q = cyc(p * 2);
    return (
      <g>{bg}
        <g opacity={second ? 0.4 : 1} transform="translate(-44,34) scale(0.76)"><Blow up={second ? 1 : beat5(q)} /></g><g opacity={second ? 1 : 0.4} transform="translate(112,34) scale(0.76)"><Thrust pull={second ? 1 - beat5(q) : 0} /></g>
        <Arrow d="M112,60 C136,44 176,44 200,60" w={3} /><Arrow d="M196,204 C172,214 144,214 120,204" w={3} />
        <Tx x={66} y={52} s={t("5 back|blows", "5 հարված|մեջքին", "5 ударов|по спине")} lang={lang} size={11.5} /><Tx x={254} y={52} s={t("5|thrusts", "5|հրում", "5|толчков")} lang={lang} size={11.5} />
        <Pill x={160} y={22} s={t("call 112", "զանգի՛ր 112", "звони 112")} lang={lang} w={100} size={13} fill="#fee2e2" stroke={RED} color={RED} />
      </g>
    );
  },
};

/* ---------------- grade 8: thunder and lightning ---------------- */

const Bolt = ({ x, y, h, o = 1 }: { x: number; y: number; h: number; o?: number }) => {
  const d = `M${x},${y} l-7,${h * 0.2} l9,${h * 0.08} l-13,${h * 0.24} l8,${h * 0.07} l-10,${h * 0.41}`, side = `M${x + 2},${y + h * 0.28} l14,${h * 0.14} l-3,${h * 0.1} l10,${h * 0.14} M${x - 11},${y + h * 0.52} l-14,${h * 0.12} l3,${h * 0.09}`;
  return o > 0 ? <g opacity={o} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={`${d} ${side}`} stroke="#a5b4fc" strokeWidth="7" opacity="0.35" /><path d={d} stroke="#fff" strokeWidth="3" /><path d={side} stroke="#e0e7ff" strokeWidth="1.4" /></g> : null;
};
const Storm = ({ flash = 0, calm }: { flash?: number; calm?: boolean }) => (
  <g>
    <rect width={320} height={220} fill={calm ? "#5b7c9c" : "#25324a"} /><rect y={90} width={320} height={70} fill="#7c8ea8" opacity="0.35" />
    {[[30, 20, 60], [104, 30, 56], [176, 18, 64], [250, 28, 60], [310, 16, 50], [66, 42, 42], [214, 44, 44]].map(([x, y, r], j) => <ellipse key={j} cx={x} cy={y} rx={r} ry={r * 0.42} fill={calm ? ["#9fb3c6", "#b7c7d6"][j % 2] : ["#3b475c", "#4a5870"][j % 2]} />)}
    <path d="M0,162 Q50,142 110,156 T230,150 T320,160 V190 H0 Z" fill="#1d3b30" /><Ground y={172} fill="#2f5d3a" />
    {flash ? <rect width={320} height={220} fill="#dbe4ff" opacity={flash * 0.55} /> : null}
  </g>
);
const Shelter = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x},${y})`}><Shadow x={0} y={0} r={62} /><Block x={-48} y={-62} w={96} h={62} color="#d9c3a0" /><Lit d="M-60,-58 L0,-100 L60,-58 Z" c="#a5423a" stroke="#6b2320" /><rect x={-38} y={-46} width={24} height={22} fill="#ffe9a3" stroke="#6b4526" strokeWidth="2.4" /><path d="M-26,-46 v22" stroke="#6b4526" strokeWidth="1.6" /></g>;

const thunder: Mech = {
  title: t("How far is the storm?", "Որքա՞ն հեռու է ամպրոպը", "Далеко ли гроза?"),
  hint: t("Sound travels about 1 km in 3 seconds; light arrives almost instantly.", "Ձայնը 3 վայրկյանում անցնում է մոտ 1 կմ, իսկ լույսը հասնում է գրեթե ակնթարթորեն։", "Звук проходит около 1 км за 3 секунды, а свет приходит почти мгновенно."),
  caps: [
    t("You see a flash of lightning. Start counting the seconds: one, two, three...", "Տեսնում ես կայծակի փայլատակում։ Սկսի՛ր հաշվել վայրկյանները՝ մեկ, երկու, երեք…", "Ты видишь вспышку молнии. Начинай считать секунды: раз, два, три…"),
    t("Stop when you hear the thunder. Here it took 9 seconds.", "Կանգ առ, երբ լսես որոտը։ Այստեղ անցավ 9 վայրկյան։", "Остановись, когда услышишь гром. Здесь прошло 9 секунд."),
    t("Divide by 3: 9 ÷ 3 = 3. The lightning struck about 3 km away.", "Բաժանի՛ր 3-ի․ 9 ÷ 3 = 3։ Կայծակը խփել է մոտ 3 կմ հեռու։", "Раздели на 3: 9 ÷ 3 = 3. Молния ударила примерно в 3 км."),
    t("If you can hear thunder at all, you are close enough to be struck. Go inside a building or a car with a metal roof.", "Եթե ընդհանրապես որոտ ես լսում, բավական մոտ ես, որ կայծակը քեզ խփի։ Մտի՛ր շենք կամ մետաղե տանիքով մեքենա։", "Если ты вообще слышишь гром, ты достаточно близко, чтобы в тебя ударила молния. Зайди в здание или в машину с металлической крышей."),
    t("Never shelter under a lone tree, on a hilltop, in an open field or in water. Lightning hits the tallest point.", "Երբեք մի՛ թաքնվիր միայնակ ծառի տակ, բլրի գագաթին, բաց դաշտում կամ ջրում։ Կայծակը խփում է ամենաբարձր կետին։", "Никогда не прячься под одиноким деревом, на вершине холма, в открытом поле или в воде. Молния бьёт в самую высокую точку."),
    t("Wait 30 minutes after the last thunder before you go back outside.", "Վերջին որոտից հետո սպասի՛ր 30 րոպե, նոր դուրս արի։", "После последнего раската грома подожди 30 минут, прежде чем выходить."),
  ],
  dark: true,
  draw: (i, p, lang) => {
    const k = K(p);
    if (i === 0 || i === 1) {
      const n = i === 0 ? Math.min(9, Math.floor(p * 9) + 1) : 9, fade = i === 0 ? Math.max(0, 1 - p * 5) : 0;
      return (
        <g><Storm flash={fade} /><Bolt x={62} y={46} h={116} o={fade > 0 ? Math.min(1, fade * 2) : 0} />
          {i === 1 ? [0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3), r = 30 + f * 150; return <path key={j} d={`M${48 + r * 0.87},${140 - r * 0.42} A${r},${r} 0 0 1 ${48 + r * 0.97},${140 + r * 0.12}`} stroke="#e2e8f0" strokeWidth="4" fill="none" strokeLinecap="round" opacity={Math.sin(f * Math.PI) * 0.9} />; }) : null}
          <Kid x={250} y={208} s={2.1} arms={[14, 14]} mood={i === 0 ? "talk" : "worry"} hands={i === 1 ? [[238, 108], [262, 108]] : undefined} />
          <text x={170} y={104} textAnchor="middle" fontSize="54" fontWeight="900" fill="#fff">{n}</text><Tx x={170} y={126} s={t("seconds", "վայրկյան", "секунд")} lang={lang} size={12} fill="#e2e8f0" />
          {i === 1 ? <Tx x={104} y={204} s={t("BOOM!", "ԳՌՌ…", "БАХ!")} lang={lang} size={22} fill="#fde047" w={900} /> : null}
        </g>
      );
    }
    if (i === 2) return (
      <g><Storm /><Bolt x={52} y={46} h={118} o={0.7} />
        <path d={`M40,186 H${lerp(40, 250, k)}`} stroke="#fde047" strokeWidth="3" />{[0, 1, 2, 3].map((j) => <g key={j} opacity={k >= j / 3 - 0.01 ? 1 : 0}><path d={`M${40 + j * 70},179 v14`} stroke="#fde047" strokeWidth="3" /><Tx x={40 + j * 70} y={208} s={t(`${j} km`, `${j} կմ`, `${j} км`)} lang={lang} size={12} fill="#fde047" /></g>)}
        <Kid x={286} y={206} s={1.7} />
        <text x={170} y={112} textAnchor="middle" fontSize="32" fontWeight="900" fill="#fff">9 ÷ 3 = 3</text>
      </g>
    );
    if (i === 3) {
      const go = part(p, 0, 0.6), x = lerp(14, 128, go);
      return (
        <g><Storm flash={Math.max(0, 1 - Math.abs(p - 0.3) * 20)} /><Bolt x={28} y={46} h={112} o={Math.max(0, 1 - Math.abs(p - 0.3) * 12)} />
          <Shelter x={148} y={196} /><rect x={138} y={156} width={24} height={40} fill="#ffe9a3" stroke="#6b4526" strokeWidth="2.4" />
          {go < 1 ? <Walk x={x} y={202} h={70} far={go * 114} kid lean={9} /> : <Kid x={150} y={196} s={0.7} />}
          <Shadow x={262} y={204} r={48} /><Lit d="M214,196 V180 Q216,172 232,170 L244,152 Q246,149 252,149 H280 Q285,149 288,153 L298,170 Q312,172 312,182 V196 Z" c="#4f8fe0" stroke="#1e3a5f" /><path d="M240,169 L250,154 H264 V169 Z M268,154 H280 L290,169 H268 Z" fill="#cfe5f5" /><Ball x={234} y={196} r={9} color="#1f2937" /><Ball x={294} y={196} r={9} color="#1f2937" /><circle cx={234} cy={196} r={4} fill="#cbd5e1" /><circle cx={294} cy={196} r={4} fill="#cbd5e1" />
          <Mark x={148} y={78} ok r={14} /><Mark x={264} y={128} ok r={14} />
        </g>
      );
    }
    if (i === 4) {
      const f = Math.max(0, 1 - cyc(p * 2) * 4);
      return (
        <g><Storm flash={f * 0.5} />
          <Tree x={58} y={198} s={2.5} fill="#2f6b3a" /><Bolt x={62} y={30} h={76} o={f} /><Kid x={82} y={204} s={0.95} mood="worry" />
          <Lit d="M112,204 Q168,92 226,204 Z" c="#3b7046" /><Kid x={168} y={152} s={0.95} mood="worry" shirt="#e8923a" />
          <Lit d="M232,192 Q276,180 330,190 V214 Q276,220 232,192 Z" c="#4a9fd4" /><path d="M250,200 q8,-4 16,0 t16,0 t16,0" stroke="#fff" strokeWidth="1.6" fill="none" opacity="0.6" /><g transform="translate(280,192)"><path d="M-9,4 Q0,-6 9,4 Z" fill="#d64545" /><Ball x={0} y={-8} r={8} color={SKIN} /><path d="M-8,-9 a8,8 0 0 1 16,0 q-8,-4 -16,0 Z" fill="#4a2f1b" /></g>
          <Mark x={24} y={76} ok={false} r={14} /><Mark x={168} y={78} ok={false} r={14} /><Mark x={280} y={156} ok={false} r={14} />
        </g>
      );
    }
    return (
      <g>
        <rect width={320} height={220} fill="#6b5a48" /><rect width={320} height={220} fill="url(#lit-face)" opacity="0.4" />
        <clipPath id="howto-window"><rect x={26} y={30} width={134} height={141} /></clipPath><g clipPath="url(#howto-window)"><g transform="translate(26,30) scale(0.42,0.64)"><Storm calm /></g></g><path d="M26,30 H160 V171 H26 Z M93,30 V171 M26,96 H160" fill="none" stroke="#f1e6d2" strokeWidth="7" /><Block x={16} y={172} w={154} h={9} color="#f1e6d2" />
        <Front x={96} y={300} h={190} kid mood="none" shirt="#4f8fe0" />
        <Dial x={244} y={88} r={48} f={p / 2} /><Tx x={244} y={166} s={t("30 min", "30 րոպե", "30 мин")} lang={lang} size={20} fill="#fff" w={900} />
      </g>
    );
  },
};

export const MECHS: Record<string, Mech> = { riverwater, orientmap, lost, earthquake, burn, leanto, firesteel, knife, solaroven, cpr, choking, thunder };
