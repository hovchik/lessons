"use client";

import type { ReactNode } from "react";
import { t } from "../labels";
import type { Mech } from "./types";
import { Ball, Block, Shadow } from "./draw";
import { Arrow, Desk, Dial, Drop, FlatHand, Forearm, Front, GREEN, Glass, Grip, Ground, Hand, INK, K, Kid, Lit, Mark, Mobile, Pill, Pour, RED, SKIN, SKIN_D, Side, Sky, Steam, Tx, Walk, bone, cyc, lerp, part, wob, type Pt } from "./howto-draw";

/* How-to step players, grades 9–12. */

/* ---------------- grade 9: fixing a bike puncture ---------------- */

/** A bicycle wheel; `open` 0…1 is how far one edge of the tyre has come off the rim at the top. */
const Wheel = ({ x, y, r = 74, open = 0, tube = true }: { x: number; y: number; r?: number; open?: number; tube?: boolean }) => {
  const arc = (q: number, a: number) => `M${x - Math.sin(a) * q},${y - Math.cos(a) * q} A${q},${q} 0 0 1 ${x + Math.sin(a) * q},${y - Math.cos(a) * q}`, a = 1.15 * open;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#1b1f27" strokeWidth="15" /><circle cx={x} cy={y} r={r + 3} fill="none" stroke="#4b5563" strokeWidth="2.4" opacity="0.8" /><circle cx={x} cy={y} r={r + 6.4} fill="none" stroke="#0b0d12" strokeWidth="2.6" strokeDasharray="4 3" />
      {Array.from({ length: 24 }, (_, k) => { const b = (k / 24) * Math.PI * 2, c = b + (k % 2 ? 0.5 : -0.5); return <line key={k} x1={x + Math.cos(c) * 7} y1={y + Math.sin(c) * 7} x2={x + Math.cos(b) * (r - 11)} y2={y + Math.sin(b) * (r - 11)} stroke="#94a3b8" strokeWidth="1" />; })}
      <circle cx={x} cy={y} r={r - 10} fill="none" stroke="#7b8a9b" strokeWidth="7" /><circle cx={x} cy={y} r={r - 9} fill="none" stroke="#e8eef4" strokeWidth="2.4" />
      <Ball x={x} y={y} r={9} color="#94a3b8" /><circle cx={x} cy={y} r={3.4} fill="#334155" />
      {open > 0 ? <g fill="none"><path d={arc(r - 3, a)} stroke={tube ? "#6b5560" : "#0b0d12"} strokeWidth="8" />{tube ? <path d={arc(r - 1, a * 0.96)} stroke="#a58d98" strokeWidth="2" /> : null}<path d={arc(r + 4, a)} stroke="#30353f" strokeWidth="5" /></g> : null}
    </g>
  );
};
const Tube = ({ x, y, r = 64 }: { x: number; y: number; r?: number }) => <g><ellipse cx={x} cy={y} rx={r} ry={r * 0.94} fill="none" stroke="#3d2f36" strokeWidth="11" /><ellipse cx={x} cy={y} rx={r} ry={r * 0.94} fill="none" stroke="#a58d98" strokeWidth="2.4" opacity="0.6" transform="translate(-1.4,-1.6)" /><Block x={x - 2.4} y={y - r * 0.94 + 3} w={4.8} h={20} color="#cfa94a" lit="rod" /></g>;
const Lever = ({ x, y, a }: { x: number; y: number; a: number }) => <g transform={`rotate(${a} ${x} ${y})`}><Lit d={`M${x - 3},${y + 9} Q${x - 6},${y + 4} ${x - 3},${y} L${x - 4.5},${y - 38} Q${x},${y - 44} ${x + 4.5},${y - 38} L${x + 3},${y + 7} Z`} c="#2f6fd0" lit="rod" /></g>;

const puncture: Mech = {
  title: t("Patching an inner tube", "Ինչպես կարկատել անվադողի խցիկը", "Как заклеить камеру"),
  hint: t("A puncture repair kit has tyre levers, sandpaper, glue (or self-adhesive patches) and patches. It fits in a pocket.", "Կարկատելու հավաքածուն ունի անվադողի լծակներ, հղկաթուղթ, սոսինձ (կամ ինքնակպչուն կարկատաններ) և կարկատաններ։ Այն տեղավորվում է գրպանում։", "В ремнабор входят монтажки, наждачка, клей (или самоклеящиеся заплатки) и заплатки. Он помещается в карман."),
  caps: [
    t("Let out any air left. Hook two tyre levers under the edge of the tyre and pop one side off the rim.", "Բաց թող մնացած օդը։ Երկու լծակ մտցրու անվադողի եզրի տակ և մի կողմը դուրս հանի՛ր անվահեցից։", "Выпусти остатки воздуха. Подцепи край покрышки двумя монтажками и сними одну её сторону с обода."),
    t("Push the valve up through the rim and pull the inner tube out.", "Փականը հրի՛ր անվահեցի միջով վեր և դուրս քաշի՛ր խցիկը։", "Протолкни ниппель через обод и вытащи камеру."),
    t("Pump in a little air. Listen for a hiss, or dip the tube in water: the bubbles show the hole. Mark it.", "Մի քիչ օդ լցրու։ Ականջ դիր՝ արդյոք ֆշշում է, կամ խցիկն ընկղմի՛ր ջրի մեջ․ պղպջակները ցույց կտան անցքը։ Նշի՛ր այն։", "Накачай немного воздуха. Прислушайся к шипению или опусти камеру в воду: пузырьки покажут дырку. Отметь её."),
    t("Dry the tube, rough the area with sandpaper, spread a thin layer of glue and wait until it is no longer shiny.", "Չորացրո՛ւ խցիկը, տեղը հղկաթղթով կոպտացրու, քսի՛ր սոսնձի բարակ շերտ և սպասի՛ր, մինչև այլևս չփայլի։", "Высуши камеру, зашкурь место, нанеси тонкий слой клея и подожди, пока он перестанет блестеть."),
    t("Press the patch on hard for a minute. Feel inside the tyre for the thorn or glass that caused it, and remove it!", "Կարկատանն ուժեղ սեղմի՛ր մեկ րոպե։ Ձեռքով զննի՛ր անվադողի ներսը և գտի՛ր պատճառը՝ փուշ կամ ապակի, և հանի՛ր այն։", "Плотно прижми заплатку на минуту. Прощупай покрышку изнутри, найди шип или стекло, из-за которого всё случилось, и убери его!"),
    t("Put the tube back, push the tyre onto the rim with your thumbs and pump to the pressure written on the tyre.", "Խցիկը նորից տեղադրի՛ր, անվադողը բթամատներով հրի՛ր անվահեցի վրա և լցրու օդ մինչև անվադողի վրա գրված ճնշումը։", "Вставь камеру обратно, большими пальцами заправь покрышку на обод и накачай до давления, написанного на покрышке."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    if (i === 0) return (
      <g><Desk y={196} wall="#eaf0f4" top="#8b98a6" /><Shadow x={150} y={200} r={70} />
        <Wheel x={150} y={116} open={k} />
        <Lever x={126} y={55} a={lerp(-10, -52, k)} /><Lever x={174} y={55} a={lerp(10, 52, k)} />
        <Pill x={264} y={34} s={t("tyre levers", "լծակներ", "монтажки")} lang={lang} w={80} size={11} /><Arrow d="M242,50 C226,60 206,48 190,34" />
      </g>
    );
    if (i === 1) return (
      <g><Desk y={196} wall="#eaf0f4" top="#8b98a6" /><Shadow x={98} y={200} r={70} />
        <Wheel x={98} y={116} open={1} tube={false} />
        <Tube x={lerp(98, 238, k)} y={116 - Math.sin(k * Math.PI) * 26} r={64} />
        <Grip x={lerp(162, 302, k)} y={116 - Math.sin(k * Math.PI) * 26} rot={-90} s={0.9} arm={60} flip />
        {k > 0.9 ? <Tx x={238} y={98} s={t("valve", "փական", "ниппель")} lang={lang} size={11.5} /> : null}
      </g>
    );
    if (i === 2) {
      const dip = (1 - k) * 44, wet = k > 0.9;
      return (
        <g><Desk y={190} />
          <Shadow x={160} y={206} r={130} />
          <path d={`M56,${60 - dip} C64,${168 - dip} 256,${168 - dip} 264,${60 - dip}`} fill="none" stroke="#3d2f36" strokeWidth="19" /><path d={`M53,${60 - dip} C61,${162 - dip} 259,${162 - dip} 267,${60 - dip}`} fill="none" stroke="#a58d98" strokeWidth="3" opacity="0.6" />
          <g opacity="0.62"><Glass x={160} y={204} w={262} h={106} rx={12} fill={0.82} c="#8fd0f2" /></g>
          {wet ? Array.from({ length: 9 }, (_, j) => { const f = cyc(p * 4, (j * 0.38) % 1); return <circle key={j} cx={182 + Math.sin(f * 8 + j) * 5} cy={134 - f * 17} r={1.6 + f * 3} fill="#fff" fillOpacity="0.6" stroke="#fff" />; }) : null}
          {wet ? <circle cx={182} cy={138} r={15} fill="none" stroke={RED} strokeWidth="2.6" strokeDasharray="5 4" /> : null}
          <Grip x={56} y={56 - dip} rot={150} s={0.9} arm={70} /><Grip x={264} y={56 - dip} rot={-150} s={0.9} arm={70} flip />
          <Tx x={160} y={40} s={t("bubbles = hole", "պղպջակներ = անցք", "пузырьки = дырка")} lang={lang} size={14} fill="#075985" w={900} />
        </g>
      );
    }
    const band = <g><Desk y={0} /><Shadow x={160} y={146} r={170} /><Lit d="M-10,88 Q160,76 330,88 V144 Q160,132 -10,144 Z" c="#40343b" lit="bar" stroke="#1f181c" /><path d="M-10,98 Q160,86 330,98" stroke="#a58d98" strokeWidth="2.4" fill="none" opacity="0.5" /></g>;
    if (i === 3) {
      const rub = part(p, 0, 0.42), spread = part(p, 0.5, 0.74), dry = part(p, 0.78, 0.96), sand = 160 + Math.sin(rub * Math.PI * 6) * 26;
      return (
        <g>{band}
          <ellipse cx={160} cy={110} rx={40 * Math.min(1, rub * 1.6)} ry={19 * Math.min(1, rub * 1.6)} fill="#7a6b72" />{rub > 0.3 ? [0, 1, 2, 3, 4, 5].map((j) => <path key={j} d={`M${134 + j * 9},${100 + (j % 3) * 6} l12,-3`} stroke="#a89aa1" strokeWidth="1" />) : null}
          <circle cx={160} cy={110} r={2.2} fill="#0b0d12" />
          {spread > 0 ? <g><ellipse cx={160} cy={110} rx={34 * spread} ry={16 * spread} fill="#f0dfa6" opacity={0.75 - dry * 0.3} /><ellipse cx={150} cy={104} rx={14 * spread} ry={4 * spread} fill="#fff" opacity={0.85 * (1 - dry)} /></g> : null}
          {rub < 1 ? <g><Block x={sand - 26} y={100} w={52} h={9} rx={2} color="#c98f3e" lit="bar" /><FlatHand x={sand - 6} y={92} s={1.15} rot={8} arm={110} /></g> : null}
          {p > 0.46 && p < 0.77 ? <g transform={`translate(${160 + Math.cos(spread * 12) * 22 * spread},${106 + Math.sin(spread * 12) * 9 * spread}) rotate(38)`}><path d="M-2,0 L-4,-14 H4 L2,0 Z" fill="#475569" /><Lit d="M-9,-14 H9 L12,-60 H-12 Z" c="#d9a520" lit="rod" /><Grip x={0} y={-42} rot={-84} s={0.85} arm={100} flip /></g> : null}
          <Pill x={236} y={190} s={t("thin glue, wait", "բարակ սոսինձ, սպասի՛ր", "тонкий клей, ждать")} lang={lang} size={11} />
          {dry > 0 ? <Tx x={160} y={64} s={t("no longer shiny", "այլևս չի փայլում", "уже не блестит")} lang={lang} size={12} fill="#fff" /> : null}
        </g>
      );
    }
    if (i === 4) {
      const pull = part(p, 0.55, 0.85);
      return (
        <g>{band}
          <ellipse cx={104} cy={110} rx={34} ry={16} fill="#e6d5a0" opacity="0.6" />
          <g transform={`translate(0,${(1 - k) * -40})`}><rect x={76} y={95} width={56} height={30} rx={11} fill="#d9622b" stroke="#8f3b14" /><rect x={81} y={98} width={46} height={7} rx={3.5} fill="#fff" opacity="0.25" /><Hand x={100} y={66} rot={180} s={1.05} back arm={90} /></g>
          <circle cx={238} cy={106} r={58} fill="#fff" stroke="#fff" strokeWidth="5" /><circle cx={238} cy={106} r={56} fill="#dfe6ec" /><path d="M184,92 Q238,150 292,92 L290,118 Q238,184 188,122 Z" fill="#1b1f27" /><path d="M190,98 Q238,146 286,98" stroke="#5b6675" strokeWidth="2.4" fill="none" />
          <g transform={`translate(${pull * 12},${pull * -34})`}><path d="M232,142 L236,104 L246,118 L243,144 Z" fill="#8fd3bd" stroke="#2f7a62" strokeWidth="1.2" /><Lit d={bone([222, 84], [233, 108], 6, 5)} c={SKIN} stroke={SKIN_D} /><Lit d={bone([262, 84], [247, 110], 6, 5)} c={SKIN} stroke={SKIN_D} /></g>
          <Pill x={160} y={200} s={t("check the tyre for thorns", "փշեր փնտրի՛ր անվադողում", "ищи шипы в покрышке")} lang={lang} w={170} size={11} fill="#fee2e2" stroke={RED} color={RED} />
        </g>
      );
    }
    const hy = 74 + ((1 - Math.cos(p * Math.PI * 6)) / 2) * 34;
    return (
      <g><Desk y={196} wall="#eaf0f4" top="#8b98a6" /><Shadow x={112} y={200} r={70} />
        <Wheel x={112} y={116} /><Block x={109.6} y={52} w={4.8} h={15} color="#cfa94a" lit="rod" />
        <path d="M112,68 C126,96 210,60 216,130 T250,184" stroke="#1f2937" strokeWidth="4" fill="none" />
        <Shadow x={256} y={204} r={30} /><Block x={253.6} y={hy} w={5} h={70} color="#cbd5e1" lit="rod" /><Block x={248} y={118} w={16} h={76} rx={3} color="#c2453f" lit="rod" /><Block x={232} y={194} w={48} h={7} rx={3} color="#334155" />
        <Block x={226} y={hy - 7} w={60} h={9} rx={4} color="#1f2937" lit="bar" /><Grip x={234} y={hy - 3} rot={180} s={0.7} arm={90} /><Grip x={278} y={hy - 3} rot={180} s={0.7} arm={90} flip />
        <Dial x={256} y={170} r={14} f={0.35 + p * 0.3} c="#fff" />
        <Pill x={112} y={208} s={t("pressure is on the tyre side", "ճնշումը գրված է կողքին", "давление указано на боковине")} lang={lang} size={9.5} />
      </g>
    );
  },
};

/* ---------------- grade 9: checking a story before you share it ---------------- */

/** The photo in the story: a boarded-up school. */
const Photo = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <g transform={`translate(${x},${y}) scale(${w / 90})`}>
    <rect x={-45} y={-33} width={90} height={66} fill="#a9c4d8" /><path d="M-45,14 H45 V33 H-45 Z" fill="#8a9a7a" />
    <Block x={-32} y={-16} w={64} h={36} color="#c4a284" /><path d="M-37,-15 L0,-30 L37,-15 Z" fill="#8a5148" />
    {[-22, 0, 22].map((a) => <g key={a}><rect x={a - 6} y={-8} width={12} height={12} fill="#4b5f73" /><path d={`M${a - 8},-9 l16,14 M${a + 8},-9 l-16,14`} stroke="#8a5a2b" strokeWidth="3" /></g>)}
    <rect x={-6} y={8} width={12} height={12} fill="#5b3a1c" /><rect x={-45} y={-33} width={90} height={66} fill="none" stroke="#fff" strokeWidth="2" />
  </g>
);
/** The post on a phone, drawn from the middle of the screen. */
const Post = ({ lang }: { lang: "en" | "hy" | "ru" }) => (
  <g>
    <circle cx={-33} cy={-70} r={7} fill="#94a3b8" /><rect x={-22} y={-75} width={40} height={4} rx={2} fill="#94a3b8" /><rect x={-22} y={-68} width={26} height={3} rx={1.5} fill="#cbd5e1" />
    <Tx x={0} y={-48} s={t("SCHOOLS|CLOSED FOREVER!!!", "ԴՊՐՈՑՆԵՐԸ|ՓԱԿՎՈՒՄ ԵՆ!!!", "ШКОЛЫ|ЗАКРЫВАЮТ!!!")} lang={lang} size={8.4} fill={RED} w={900} />
    <Photo x={0} y={6} w={86} />
    <Block x={-42} y={52} w={84} h={22} rx={11} color={RED} /><Tx x={0} y={66.5} s={t("SHARE NOW!", "ԿԻՍՎԻ՛Ր", "ПОДЕЛИСЬ!")} lang={lang} size={9} fill="#fff" w={900} />
  </g>
);
const Lens = ({ x, y, r = 24, children }: { x: number; y: number; r?: number; children?: ReactNode }) => <g transform={`translate(${x},${y})`}><Lit d={bone([r * 0.75, r * 0.75], [r * 1.9, r * 1.9], 4, 5.5)} c="#334155" /><circle r={r} fill="#fff" fillOpacity={children ? 1 : 0.3} />{children}<circle r={r} fill="url(#mat-glass)" stroke="#475569" strokeWidth="4" /></g>;
const Page = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => <g transform={`translate(${x},${y})`}><rect x={3} y={4} width={w} height={h} rx={7} fill="#0f172a" opacity="0.14" /><rect width={w} height={h} rx={7} fill="#fff" stroke="#b6c2d0" /><path d={`M0,18 V7 Q0,0 7,0 H${w - 7} Q${w},0 ${w},7 V18 Z`} fill="#dfe5ec" />{["#ef6a5e", "#f4bf4f", "#61c554"].map((c, j) => <circle key={c} cx={10 + j * 9} cy={9} r={2.8} fill={c} />)}{children}</g>;

const factcheck: Mech = {
  title: t("Check before you share: SIFT", "Ստուգի՛ր, նախքան կիսվելը", "Проверь, прежде чем делиться"),
  hint: t("Fact-checkers don't read a page longer; they leave it and see what others say about it.", "Փաստերը ստուգողներն երկար չեն կարդում էջը․ նրանք դուրս են գալիս դրանից և նայում, թե ինչ են ասում դրա մասին ուրիշները։", "Фактчекеры не вчитываются дольше в страницу, а уходят с неё и смотрят, что о ней пишут другие."),
  caps: [
    t("A post appears: a shocking headline, lots of capitals and \"Share before they delete it!\"", "Գրառում է հայտնվում՝ ցնցող վերնագիր, շատ մեծատառեր և «Կիսվի՛ր, մինչև ջնջեն»։", "Появляется пост: шокирующий заголовок, много заглавных букв и «Распространи, пока не удалили!»"),
    t("Stop. Notice how you feel. Anger, fear or excitement are exactly what fake stories aim for.", "Կանգ առ։ Նկատի՛ր, թե ինչ ես զգում։ Զայրույթը, վախը կամ հուզմունքը հենց այն են, ինչին ձգտում են կեղծ լուրերը։", "Остановись. Заметь, что чувствуешь. Злость, страх или восторг — именно то, на что рассчитаны фейки."),
    t("Investigate the source: who published it? Look closely at the address: \"news-am.info.xyz\" is not a real news site.", "Ուսումնասիրի՛ր աղբյուրը․ ո՞վ է հրապարակել։ Ուշադիր նայի՛ր հասցեին․ «news-am.info.xyz»-ն իրական լրատվական կայք չէ։", "Изучи источник: кто это опубликовал? Внимательно посмотри на адрес: «news-am.info.xyz» — не настоящий новостной сайт."),
    t("Find better coverage: open new tabs and search. Do trusted news sites report the same thing?", "Գտի՛ր ավելի լավ աղբյուրներ․ բացի՛ր նոր ներդիրներ և որոնի՛ր։ Վստահելի լրատվական կայքերը նույնն են հաղորդու՞մ։", "Найди другие источники: открой новые вкладки и поищи. Сообщают ли о том же надёжные новостные сайты?"),
    t("Trace the photo to where it first appeared: a reverse image search shows it's from another country, years ago.", "Գտի՛ր, թե լուսանկարն առաջին անգամ որտեղ է հայտնվել․ հակառակ որոնումը ցույց է տալիս, որ այն այլ երկրից է և տարիներ առաջվա։", "Найди, где фото появилось впервые: обратный поиск по картинке показывает, что оно из другой страны и сделано годы назад."),
    t("Verdict: fake. Don't share it. If a friend sent it, kindly tell them what you found.", "Եզրակացություն՝ կեղծ է։ Մի՛ կիսվիր։ Եթե ընկերդ է ուղարկել, բարեհամբույր պատմի՛ր, թե ինչ գտար։", "Вердикт: фейк. Не распространяй. Если это прислал друг, по-доброму расскажи, что ты выяснил."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const bg = <g><rect width={320} height={220} fill="#ece9f7" /><rect width={320} height={220} fill="url(#lit-face)" opacity="0.5" /></g>;
    const badge = <g>{["S", "I", "F", "T"].map((l, j) => <g key={l}><circle cx={196 + j * 32} cy={26} r={j === i - 1 ? 15 : 12} fill={j === i - 1 ? "#7c3aed" : "#fff"} stroke="#7c3aed" strokeWidth="2" /><text x={196 + j * 32} y={31} textAnchor="middle" fontSize="14" fontWeight="900" fill={j === i - 1 ? "#fff" : "#7c3aed"}>{l}</text></g>)}</g>;
    const phone = (x: number) => <g><Shadow x={x} y={210} r={56} /><Mobile x={x} y={111} w={102}><Post lang={lang} /></Mobile></g>;
    if (i === 0) return <g>{bg}<g transform={`translate(${wob(p, 8) * 2 * Math.max(0, 1 - p * 3)},0)`}>{phone(160)}</g>{[0, 1].map((j) => <Tx key={j} x={62 + j * 196} y={112} s={t("!!!", "!!!", "!!!")} lang={lang} size={34 + wob(p, 2) * 5} fill={RED} w={900} />)}</g>;
    if (i === 1) return (
      <g>{bg}{badge}{phone(70)}
        <Front x={222} y={330} h={250} kid mood={k > 0.8 ? "calm" : "worry"} shirt="#4c9a6a" legs={false} />
        <Tx x={222} y={62} s={t("how do I feel?", "ի՞նչ եմ զգում", "что я чувствую?")} lang={lang} size={12.5} />
      </g>
    );
    if (i === 2) {
      const x = lerp(86, 206, k);
      return (
        <g>{bg}{badge}
          <Page x={16} y={52} w={288} h={148}><rect x={12} y={26} width={264} height={24} rx={12} fill="#eef2f6" stroke="#b6c2d0" /><path d="M24,36 v-3 a4,4 0 0 1 8,0 v3 M22,36 h12 v8 h-12 Z" fill="none" stroke="#64748b" strokeWidth="1.6" /><text x={42} y={43} fontSize="13" fontWeight="700" fill="#334155">news-am<tspan fill={RED} fontWeight="900">.info.xyz</tspan></text>
            <Tx x={72} y={86} s={t("lookalike address|no author|no date", "կեղծ նման հասցե|հեղինակ չկա|ամսաթիվ չկա", "поддельный адрес|нет автора|нет даты")} lang={lang} size={11.5} fill={RED} />
          </Page>
          <Lens x={x} y={118} r={31}><text x={(206 - x) * 0.4} y={6} textAnchor="middle" fontSize="19" fontWeight="900" fill={RED} opacity={part(k, 0.75, 1)}>.xyz</text></Lens>
          <Grip x={x + 54} y={176} rot={-44} s={0.8} arm={70} />
        </g>
      );
    }
    if (i === 3) return (
      <g>{bg}{badge}
        {[0, 1, 2].map((j) => { const f = part(k, j * 0.3, j * 0.3 + 0.35); return f > 0 ? <g key={j} opacity={f}><Page x={16 + j * 78} y={56 + j * 22 + (1 - f) * 16} w={132} h={104}><Block x={10} y={27} w={26} h={12} rx={2} color={["#2f6fd0", "#2f9e52", "#334155"][j]} /><rect x={42} y={29} width={72} height={7} rx={3} fill="#94a3b8" />{[46, 55, 64].map((y) => <rect key={y} x={10} y={y} width={110 - (y % 3) * 14} height={4} rx={2} fill="#dbe2ea" />)}<Tx x={66} y={90} s={t("no such news", "նման լուր չկա", "такой новости нет")} lang={lang} size={11} fill="#475569" /></Page></g> : null; })}
      </g>
    );
    if (i === 4) return (
      <g>{bg}{badge}
        <Photo x={74} y={118} w={112} /><Lens x={lerp(50, 92, k)} y={lerp(100, 130, k)} r={24} />
        <Arrow d="M140,118 H172" w={3.4} dash={false} />
        <Page x={184} y={62} w={122} h={128}><g opacity={k}><Photo x={61} y={56} w={82} /><Tx x={61} y={101} s={t("2015|another country", "2015|այլ երկիր", "2015|другая страна")} lang={lang} size={11} fill="#6d28d9" /></g></Page>
      </g>
    );
    return (
      <g>{bg}{phone(88)}
        <g transform={`translate(88,112) rotate(-14) scale(${lerp(2.2, 1, part(p, 0, 0.18))})`} opacity={part(p, 0, 0.12)}><rect x={-64} y={-23} width={128} height={46} rx={7} fill="#fff" fillOpacity="0.85" stroke={RED} strokeWidth="5" /><Tx x={0} y={10} s={t("FAKE", "ԿԵՂԾ", "ФЕЙК")} lang={lang} size={28} fill={RED} w={900} /></g>
        <Mark x={236} y={78} ok={false} r={26} /><Tx x={236} y={130} s={t("don't share", "մի՛ կիսվիր", "не делись")} lang={lang} size={14} fill={RED} />
        <g transform={`translate(236,168) scale(${part(p, 0.4, 0.55)})`}><rect x={-66} y={-16} width={132} height={32} rx={14} fill="#dcf5e3" stroke="#2f9e52" /><path d="M-40,14 l-8,12 l20,-12 Z" fill="#dcf5e3" /><Tx x={0} y={4} s={t("I checked: it's fake", "Ստուգեցի․ կեղծ է", "Проверено: это фейк")} lang={lang} size={10.5} fill="#166534" /></g>
      </g>
    );
  },
};

/* ---------------- grade 9: baking bread ---------------- */

const DOUGH = "#f3e0b8";
const Bowl = ({ x, y, children }: { x: number; y: number; children?: ReactNode }) => (
  <g><Shadow x={x} y={y + 2} r={70} />
    <ellipse cx={x} cy={y - 62} rx={76} ry={15} fill="#dfe7ee" stroke="#8fa3b5" />{children}
    <Lit d={`M${x - 76},${y - 62} C${x - 74},${y - 20} ${x - 44},${y} ${x},${y} C${x + 44},${y} ${x + 74},${y - 20} ${x + 76},${y - 62} A76,15 0 0 1 ${x - 76},${y - 62} Z`} c="#6f9fcb" lit="rod" stroke="#3f6b94" /><path d={`M${x - 72},${y - 42} Q${x},${y - 20} ${x + 72},${y - 42}`} stroke="#fff" strokeWidth="3" fill="none" opacity="0.5" />
  </g>
);
/** A round loaf standing on (x, y); `bake` turns dough into crust. */
const Loaf = ({ x, y, w = 62, h = 44, bake = 0 }: { x: number; y: number; w?: number; h?: number; bake?: number }) => {
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, j) => Math.round(lerp(v, b[j], bake))).join(",")})`;
  return <g><Lit d={`M${x - w * 0.82},${y} C${x - w * 1.1},${y - h * 0.5} ${x - w * 0.7},${y - h} ${x},${y - h} C${x + w * 0.7},${y - h} ${x + w * 1.1},${y - h * 0.5} ${x + w * 0.82},${y} Q${x},${y + 5} ${x - w * 0.82},${y} Z`} c={mix([243, 224, 184], [190, 116, 48])} lit="ball" stroke={mix([205, 176, 122], [122, 66, 22])} />{[-0.42, 0, 0.42].map((u) => <path key={u} d={`M${x + (u - 0.12) * w},${y - h * 0.86 + Math.abs(u) * h * 0.24} q${w * 0.2},${h * 0.2} ${w * 0.18},${h * 0.44}`} stroke={mix([226, 203, 156], [240, 205, 140])} strokeWidth={3 + bake * 2} fill="none" strokeLinecap="round" />)}</g>;
};

const bread: Mech = {
  title: t("A simple loaf, step by step", "Պարզ հաց՝ քայլ առ քայլ", "Простой хлеб шаг за шагом"),
  hint: t("500 g flour, 300 ml warm water, 7 g dried yeast, 10 g salt. That's all!", "500 գ ալյուր, 300 մլ գոլ ջուր, 7 գ չոր խմորիչ, 10 գ աղ։ Վե՛րջ։", "500 г муки, 300 мл тёплой воды, 7 г сухих дрожжей, 10 г соли. И всё!"),
  caps: [
    t("Mix the flour, yeast and salt in a bowl, then pour in the warm water and stir into a shaggy dough.", "Ամանում խառնի՛ր ալյուրը, խմորիչը և աղը, հետո լցրու գոլ ջուրը և խառնի՛ր մինչև խառնիխուռն խմոր։", "Смешай в миске муку, дрожжи и соль, влей тёплую воду и перемешай в лохматое тесто."),
    t("Knead it on the table for 10 minutes: push, fold, turn. It turns smooth and stretchy as gluten forms.", "Սեղանին 10 րոպե հունցի՛ր՝ հրի՛ր, ծալի՛ր, պտտի՛ր։ Այն դառնում է հարթ և առաձգական, քանի որ սնձան է ձևավորվում։", "Меси на столе 10 минут: толкай, складывай, поворачивай. Тесто становится гладким и тянущимся — образуется клейковина."),
    t("Cover it and leave it somewhere warm for 1–2 hours, until it doubles in size. The yeast is making gas bubbles.", "Ծածկի՛ր և թող տաք տեղում 1–2 ժամ, մինչև ծավալը կրկնապատկվի։ Խմորիչը գազի պղպջակներ է արտադրում։", "Накрой и оставь в тёплом месте на 1–2 часа, пока оно не увеличится вдвое. Дрожжи выделяют пузырьки газа."),
    t("Press the air out gently, shape a ball, put it on a tray and let it rise again for 30 minutes.", "Թեթևակի դուրս հանի՛ր օդը, գնդաձև տուր, դի՛ր թիթեղի վրա և թող նորից 30 րոպե բարձրանա։", "Аккуратно выпусти воздух, сформуй шар, положи на противень и дай подняться ещё 30 минут."),
    t("With an adult, bake it at 220 °C for about 30 minutes, until golden brown.", "Մեծահասակի հետ թխի՛ր 220 °C-ում մոտ 30 րոպե, մինչև ոսկեգույն դառնա։", "Со взрослым выпекай при 220 °C около 30 минут до золотистой корочки."),
    t("Tap the bottom: a hollow sound means it's done. Let it cool for 30 minutes before cutting.", "Թխթխացրու հատակին․ խուլ, դատարկ ձայնը նշանակում է, որ պատրաստ է։ Կտրելուց առաջ թող 30 րոպե սառչի։", "Постучи по донышку: глухой «пустой» звук значит, что хлеб готов. Дай ему остыть 30 минут, прежде чем резать."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const table = <Desk y={150} wall="#f7efe2" />;
    if (i === 0) {
      const pour = part(p, 0.14, 0.26) * (1 - part(p, 0.62, 0.72)), mix = part(p, 0.2, 0.9);
      const things = [{ x: 34, s: t("500 g|flour", "500 գ|ալյուր", "500 г|муки") }, { x: 92, s: t("7 g|yeast", "7 գ|խմորիչ", "7 г|дрожжей") }, { x: 144, s: t("10 g|salt", "10 գ|աղ", "10 г|соли") }, { x: 270, s: t("300 ml|warm water", "300 մլ|գոլ ջուր", "300 мл|тёплой воды") }];
      return (
        <g>{table}
          <Block x={14} y={30} w={40} h={52} rx={3} color="#efe3cc" stroke="#b79f74" /><path d="M34,42 v26 M34,50 l-7,-6 M34,50 l7,-6 M34,58 l-7,-6 M34,58 l7,-6 M34,66 l-7,-6 M34,66 l7,-6" stroke="#b9852f" strokeWidth="2" />
          <Block x={78} y={50} w={28} h={32} rx={2} color="#e0a448" stroke="#a8712a" /><Lit d="M134,82 V58 Q134,50 144,50 Q154,50 154,58 V82 Z" c="#f8fafc" lit="rod" stroke="#94a3b8" /><Block x={135} y={48} w={18} h={9} rx={3} color="#94a3b8" />
          {things.map((q) => <Tx key={q.x} x={q.x} y={q.x > 200 ? 114 : 96} s={q.s} lang={lang} size={10} />)}
          <Bowl x={186} y={204}><ellipse cx={186} cy={146} rx={60} ry={10} fill={DOUGH} />{Array.from({ length: 9 }, (_, j) => <ellipse key={j} cx={186 + Math.cos(j * 2.4 + mix * 9) * (18 + (j % 3) * 14)} cy={144 + Math.sin(j * 2.4 + mix * 9) * 6 - mix * 5} rx={9 + (j % 3) * 4} ry={5 + mix * 4} fill={["#ead3a2", "#f7e9c9", "#e2c78f"][j % 3]} />)}
            <g transform={`translate(${Math.cos(p * Math.PI * 8) * 26},${Math.sin(p * Math.PI * 8) * 5})`}><Lit d={bone([176, 148], [118, 122], 5, 3.4)} c="#b98246" /></g></Bowl>
          <g transform={`rotate(${-pour * 62} 246 44)`}><Lit d="M246,40 H290 V88 Q290,92 286,92 H250 Q246,92 246,88 Z" c="#d6effb" stroke="#7fa9c4" /><path d="M290,52 q14,2 12,16 q-2,12 -12,12" fill="none" stroke="#7fa9c4" strokeWidth="4" /></g>
          {pour > 0.95 ? <Pour from={[247, 42]} to={[208, 142]} p={p} w={7} /> : null}
        </g>
      );
    }
    if (i === 1) {
      // push away, fold back: three times in a loop
      const f = (1 - Math.cos(p * Math.PI * 6)) / 2, hx = 140 + f * 44;
      return (
        <g>{table}
          <ellipse cx={160} cy={186} rx={118} ry={16} fill="#fff" opacity="0.35" /><Shadow x={164} y={188} r={84} />
          <Lit d={`M${96 - f * 4},184 C${88 - f * 4},${152 + f * 10} ${124},${138 + f * 14} ${150 + f * 10},${142 + f * 12} C${190 + f * 20},${134 + f * 14} ${226 + f * 34},${150 + f * 6} ${222 + f * 34},184 Q160,194 ${96 - f * 4},184 Z`} c={DOUGH} lit="ball" stroke="#cdb07a" />
          <path d={`M${118},${166 + f * 6} q${30 + f * 14},-12 ${70 + f * 20},-2`} stroke="#dcc28c" strokeWidth="2.6" fill="none" />
          <FlatHand x={hx - 4} y={136 + f * 12} rot={26} s={1.3} arm={110} /><FlatHand x={hx + 14} y={144 + f * 12} rot={22} s={1.35} arm={130} />
          <Tx x={160} y={30} s={t("10 min: push · fold · turn", "10 րոպե՝ հրի՛ր · ծալի՛ր · պտտի՛ր", "10 мин: толкай · складывай · поворачивай")} lang={lang} size={12} />
        </g>
      );
    }
    if (i === 2) {
      const top = lerp(150, 108, k);
      return (
        <g>{table}
          <Shadow x={150} y={202} r={84} />
          <Lit d={`M88,196 Q80,${top + 14} 104,${top + 3} Q150,${top - 9} 196,${top + 3} Q220,${top + 14} 212,196 Z`} c={DOUGH} lit="ball" />
          {Array.from({ length: 22 }, (_, j) => <circle key={j} cx={98 + ((j * 41) % 104)} cy={188 - (((j * 29) % 38) / 38) * (188 - top - 12)} r={(1.2 + (j % 3) * 0.7) * (1 + k)} fill="#fffaf0" stroke="#d8bd86" strokeWidth="0.8" />)}
          <path d="M78,96 V190 Q78,202 90,202 H210 Q222,202 222,190 V96 Z" fill="url(#mat-glass)" stroke="#94a3b8" strokeWidth="2" />
          <path d="M72,96 Q150,76 228,96 L234,116 Q222,110 214,118 Q200,104 186,112 Q150,96 114,112 Q100,104 88,118 Q80,110 66,116 Z" fill="#e8eef5" stroke="#a9b8c8" opacity="0.92" /><path d="M96,96 L92,112 M150,88 V102 M204,96 L208,112" stroke="#c2453f" strokeWidth="2.4" opacity="0.7" />
          <path d="M226,150 H246" stroke="#7c3aed" strokeWidth="2" strokeDasharray="4 3" /><Arrow d={`M254,150 V${lerp(144, 112, k)}`} w={3.4} dash={false} />
          <Tx x={150} y={34} s={t("× 2 in 1–2 hours", "× 2 1–2 ժամում", "× 2 за 1–2 часа")} lang={lang} size={15} w={900} /><Dial x={286} y={64} r={24} f={p} />
        </g>
      );
    }
    if (i === 3) {
      const flat = Math.sin(part(p, 0, 0.36) * Math.PI), grow = part(p, 0.4, 0.95);
      return (
        <g>{table}
          <Shadow x={160} y={194} r={110} /><Lit d="M56,178 H264 L272,190 H48 Z" c="#475569" lit="bar" />
          <Loaf x={160} y={180} w={56 + flat * 12 + grow * 9} h={44 - flat * 16 + grow * 12} />
          {p < 0.36 ? <FlatHand x={152} y={122 + flat * 18} rot={6} s={1.3} arm={120} /> : null}
          <Tx x={150} y={34} s={t("shape · rise 30 min", "ձևավորի՛ր · 30 րոպե", "сформуй · 30 мин")} lang={lang} size={13} /><Dial x={284} y={74} r={24} f={grow / 2} />
        </g>
      );
    }
    if (i === 4) return (
      <g><rect width={320} height={220} fill="#e9e2d6" />
        <Block x={42} y={8} w={236} h={208} rx={10} color="#3b434f" /><Block x={42} y={8} w={236} h={34} rx={10} color="#56606e" />{[74, 102, 246].map((x) => <g key={x}><Ball x={x} y={25} r={9} color="#cbd5e1" /><path d={`M${x},25 v-7`} stroke="#334155" strokeWidth="2" /></g>)}
        <Tx x={174} y={30} s={t("220 °C · ~30 min", "220 °C · ~30 րոպե", "220 °C · ~30 мин")} lang={lang} size={12} fill="#fde68a" w={900} />
        <Block x={72} y={50} w={176} h={9} rx={4} color="#cbd5e1" lit="bar" />
        <rect x={62} y={68} width={196} height={134} rx={6} fill="#5a2c10" /><rect x={62} y={68} width={196} height={134} rx={6} fill="url(#mat-glow-warm)" opacity={0.7 + 0.08 * wob(p, 2)} />
        <path d="M74,80 H246 M74,192 H246" stroke="#ff8a3d" strokeWidth="4" strokeLinecap="round" /><path d="M62,166 H258 M62,172 H258" stroke="#a8b4c2" strokeWidth="2" /><Lit d="M88,160 H232 L236,167 H84 Z" c="#334155" lit="bar" />
        <Loaf x={160} y={161} w={65} h={56 + k * 6} bake={k} />
        <rect x={62} y={68} width={196} height={134} rx={6} fill="url(#mat-glass)" stroke="#1f2937" strokeWidth="4" />
      </g>
    );
    const tap = Math.max(0, wob(p, 4)), on = p > 0.38;
    return (
      <g>{table}
        <Shadow x={134} y={198} r={90} /><path d="M46,188 H222 M58,188 v10 M210,188 v10" stroke="#8795a5" strokeWidth="4" />{Array.from({ length: 12 }, (_, j) => <path key={j} d={`M${54 + j * 14.6},184 v8`} stroke="#8795a5" strokeWidth="1.8" />)}
        <g transform={`rotate(${lerp(0, 180, part(p, 0, 0.3))} 134 154)`}><Loaf x={134} y={184} w={66} h={60} bake={1} /><ellipse cx={134} cy={184} rx={50} ry={5} fill="#d79a55" /></g>
        {on ? <g><Grip x={142} y={102 - tap * 14} rot={196} s={1.05} arm={90} />{[0, 1].map((j) => { const f = cyc(p * 4, 0.5 + j / 3); return <path key={j} d={`M${184 + f * 18},${116 - f * 10} q${7 + f * 6},${8 + f * 8} 0,${16 + f * 20}`} stroke="#7a4a1c" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity={1 - f} />; })}</g> : null}
        <Tx x={254} y={50} s={t("knock knock:|hollow = done", "թխկ-թխկ․|դատարկ ձայն =|պատրաստ է", "тук-тук:|пустой звук =|готово")} lang={lang} size={12} fill="#15803d" />
      </g>
    );
  },
};

/* ---------------- grade 10: how water is cleaned ---------------- */

/** A square concrete tank cut open in front. */
const Basin = ({ x, y, w, h, water, children }: { x: number; y: number; w: number; h: number; water: string; children?: ReactNode }) => (
  <g><Shadow x={x + w / 2} y={y + h + 8} r={w * 0.6} />
    <Block x={x - 9} y={y - 12} w={w + 18} h={h + 21} rx={3} color="#9aa6b2" stroke="#64748b" /><rect x={x} y={y - 12} width={w} height={h + 12} fill="#dbe3ea" />
    <rect x={x} y={y} width={w} height={h} fill={water} />{children}<rect x={x} y={y} width={w} height={h} fill="url(#lit-face)" opacity="0.5" /><path d={`M${x},${y} h${w}`} stroke="#fff" strokeWidth="2" opacity="0.8" />
  </g>
);
const Floc = ({ x, y, s = 1, n = 0 }: { x: number; y: number; s?: number; n?: number }) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${n * 47})`}>{[[0, 0, 4], [5, 2, 3], [-4, 3, 3.2], [1, -5, 2.8], [-5, -3, 2.4]].map(([a, b, r], j) => <circle key={j} cx={a} cy={b} r={r} fill={j % 2 ? "#8a5a2b" : "#a5743d"} stroke="#6b4320" strokeWidth="0.5" />)}</g>;

const purify: Mech = {
  title: t("From river to tap: the water plant", "Գետից ծորակ․ ջրամաքրման կայան", "От реки до крана: водоочистная станция"),
  hint: t("Every barrier removes something different. Together they make water safe, even if one of them misses a little.", "Ամեն արգելք հեռացնում է այլ բան։ Միասին նրանք ջուրն անվտանգ են դարձնում, նույնիսկ եթե դրանցից մեկը մի քիչ բաց է թողնում։", "Каждый барьер убирает своё. Вместе они делают воду безопасной, даже если один что-то пропустит."),
  caps: [
    t("Size matters: sand grains are about 1 mm, protozoa about 0.01 mm, bacteria 0.001 mm, and viruses are 30 times smaller still.", "Չափը կարևոր է․ ավազահատիկը մոտ 1 մմ է, նախակենդանիները՝ մոտ 0,01 մմ, բակտերիաները՝ 0,001 մմ, իսկ վիրուսները դրանից էլ 30 անգամ փոքր են։", "Размер важен: песчинка около 1 мм, простейшие около 0,01 мм, бактерии 0,001 мм, а вирусы ещё в 30 раз меньше."),
    t("Coagulation: a chemical such as alum is stirred in. Tiny dirt particles stick together into bigger clumps called flocs.", "Մակարդում․ ջրին խառնում են քիմիական նյութ, օրինակ՝ շիբ։ Կեղտի մանր մասնիկները կպչում են իրար և դառնում ավելի մեծ փաթիլներ։", "Коагуляция: в воду добавляют реагент, например квасцы. Мелкие частицы грязи слипаются в крупные хлопья."),
    t("Settling: the water moves slowly through a big tank, and the heavy flocs sink to the bottom.", "Նստեցում․ ջուրը դանդաղ անցնում է մեծ ավազանով, և ծանր փաթիլները նստում են հատակին։", "Отстаивание: вода медленно идёт через большой бак, и тяжёлые хлопья оседают на дно."),
    t("Filtering: the water trickles down through layers of sand and gravel, which catch the smaller bits and many germs.", "Զտում․ ջուրը կաթիլ-կաթիլ իջնում է ավազի և մանրախճի շերտերով, որոնք բռնում են մանր մասնիկներն ու շատ մանրէներ։", "Фильтрация: вода просачивается через слои песка и гравия, которые задерживают мелкие частицы и многих микробов."),
    t("Disinfection: a small dose of chlorine (or UV light) kills the germs that got through, including viruses.", "Վարակազերծում․ քլորի փոքր չափաբաժինը (կամ ՈՒՄ լույսը) սպանում է անցած մանրէներին, այդ թվում՝ վիրուսներին։", "Обеззараживание: небольшая доза хлора (или УФ-свет) убивает прорвавшихся микробов, включая вирусы."),
    t("A little chlorine stays in the pipes all the way to your tap, so the water stays safe on its journey.", "Քլորի մի փոքր մասը մնում է խողովակներում մինչև քո ծորակը, որպեսզի ջուրն անվտանգ մնա ամբողջ ճանապարհին։", "Немного хлора остаётся в трубах до самого крана, чтобы вода оставалась безопасной всю дорогу."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const bg = <g><rect width={320} height={220} fill="#e8f1f6" /><rect y={178} width={320} height={42} fill="#c3cdd6" /></g>;
    if (i === 0) {
      const names = [t("sand grain|1 mm", "ավազահատիկ|1 մմ", "песчинка|1 мм"), t("protozoa|0.01 mm", "նախակենդանի|0,01 մմ", "простейшее|0,01 мм"), t("bacterium|0.001 mm", "բակտերիա|0,001 մմ", "бактерия|0,001 мм"), t("virus|0.00003 mm", "վիրուս|0,00003 մմ", "вирус|0,00003 мм")];
      return (
        <g><rect width={320} height={220} fill="#e8f1f6" /><rect width={320} height={220} fill="url(#lit-face)" opacity="0.4" />
          <Lit d="M10,110 C6,82 28,64 52,68 C76,70 86,92 80,114 C76,138 52,148 34,142 C18,138 12,126 10,110 Z" c="#dcb877" lit="ball" stroke="#a8854a" /><path d="M24,92 l16,8 l14,-12 M36,126 l18,-8 l12,6" stroke="#b9945a" strokeWidth="1.6" fill="none" />
          <g transform={`translate(134,108) rotate(${wob(p, 1) * 8})`}><Lit d="M-24,2 C-26,-14 -10,-20 6,-17 C22,-14 28,0 22,11 C14,20 -20,18 -24,2 Z" c="#93cfa0" lit="ball" stroke="#4c9a6a" /><Ball x={2} y={0} r={7} color="#4c8f62" /><circle cx={-12} cy={2} r={3} fill="#d6f0db" /><path d={`M22,8 q10,${6 * wob(p, 3)} 20,2`} stroke="#4c9a6a" strokeWidth="2" fill="none" /></g>
          <g transform={`translate(${210 + wob(p, 2) * 2},108) rotate(-24)`}><Lit d="M-9,-5.4 H9 A5.4,5.4 0 0 1 9,5.4 H-9 A5.4,5.4 0 0 1 -9,-5.4 Z" c="#e0827a" lit="bar" stroke="#a8463e" /><path d={`M-14,0 q-6,${4 * wob(p, 4)} -12,0 t-10,0`} stroke="#a8463e" strokeWidth="1.2" fill="none" /></g>
          <g transform="translate(280,108)">{Array.from({ length: 8 }, (_, j) => <path key={j} d="M0,-3.4 V-6.6" stroke="#6d28d9" strokeWidth="1.2" transform={`rotate(${j * 45})`} />)}<Ball x={0} y={0} r={3.8} color="#8b5cf6" /></g>
          {names.map((s, j) => <Tx key={j} x={[45, 134, 210, 280][j]} y={164} s={s} lang={lang} size={9.5} />)}
          <Tx x={160} y={34} s={t("not to scale: real sizes|differ much more!", "իրական չափերն|էլ ավելի տարբեր են", "не в масштабе: на самом деле|разница ещё больше!")} lang={lang} size={11} fill="#475569" />
        </g>
      );
    }
    if (i === 1) {
      const turnA = p * Math.PI * 4;
      return (
        <g>{bg}
          <Basin x={84} y={58} w={152} h={118} water="#c9b98f">
            {Array.from({ length: 40 }, (_, j) => { const g = j % 8, a = j * 2.4 + turnA, r = 14 + ((j * 13) % 50), gx = 160 + Math.cos(a) * r, gy = 118 + Math.sin(j * 1.7) * 48, ga = g * 0.8 + turnA, tx = 160 + Math.cos(ga) * (24 + g * 4) + ((j % 5) - 2) * 3.4, ty = 74 + g * 12.5 + ((j % 3) - 1) * 3.6; return <circle key={j} cx={lerp(gx, tx, k)} cy={lerp(gy, ty, k)} r={lerp(1.5, 2.8, k)} fill={j % 2 ? "#8a5a2b" : "#a5743d"} />; })}
          </Basin>
          <Block x={148} y={20} w={24} h={20} rx={3} color="#475569" /><Block x={158} y={38} w={4} h={122} color="#94a3b8" lit="rod" />
          {[104, 152].map((y, j) => { const w = Math.cos(turnA / 2 + j * 1.2) * 34; return <path key={y} d={`M${160 - w},${y - 5} L${160 + w},${y - 5} V${y + 5} H${160 - w} Z`} fill="#64748b" stroke="#334155" />; })}
          <Block x={42} y={32} w={62} h={9} rx={3} color="#d9e2ea" lit="bar" stroke="#94a3b8" />{[0, 1, 2].map((j) => { const f = cyc(p * 3, j / 3); return <Drop key={j} x={107} y={40 + f * f * 18} s={3.4} fill="#7c8fd6" />; })}
          <Pill x={44} y={16} s={t("+ alum", "+ շիբ", "+ квасцы")} lang={lang} w={60} size={10} />
          <Tx x={160} y={208} s={t("small specks → big flocs", "մանր մասնիկներ → մեծ փաթիլներ", "мелкие частицы → крупные хлопья")} lang={lang} size={11.5} />
        </g>
      );
    }
    if (i === 2) return (
      <g>{bg}
        <defs><linearGradient id="howto-settle"><stop offset="0" stopColor="#c6b78f" /><stop offset="0.6" stopColor="#bfd4d6" /><stop offset="1" stopColor="#a9dcf0" /></linearGradient></defs>
        <Block x={0} y={70} w={40} h={16} color="#7b8a9b" lit="bar" /><Block x={280} y={64} w={40} h={16} color="#7b8a9b" lit="bar" />
        <Basin x={34} y={62} w={252} h={112} water="url(#howto-settle)">
          <path d="M34,174 V160 Q90,150 150,160 T286,170 V174 Z" fill="#7a4f24" />
          {Array.from({ length: 16 }, (_, j) => { const f = cyc(p, (j * 0.31) % 1), y0 = 68 + ((j * 23) % 34), run = 50 + ((j * 67) % 150); return <g key={j} opacity={Math.min(1, f * 8, (1 - f) * 8)}><Floc x={42 + f * run} y={lerp(y0, 160, f * f * 0.4 + f * 0.6)} s={0.9 + (j % 3) * 0.2} n={j} /></g>; })}
        </Basin>
        {[0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <path key={j} d={`M${150 + f * 110},${74 + j * 9} h14 l-4,-3 m4,3 l-4,3`} stroke="#0369a1" strokeWidth="2" fill="none" opacity={Math.sin(f * Math.PI)} />; })}
        <Tx x={160} y={24} s={t("flocs sink,|clearer water flows on", "փաթիլները նստում են,|պարզ ջուրը շարունակում է", "хлопья оседают,|чистая вода идёт дальше")} lang={lang} size={11.5} />
      </g>
    );
    if (i === 3) {
      const bed = [{ c: "#ecd08c", r: 1.3, n: 60, s: t("fine sand", "մանր ավազ", "мелкий песок") }, { c: "#cfa765", r: 2.4, n: 36, s: t("coarse sand", "խոշոր ավազ", "крупный песок") }, { c: "#9b958c", r: 6, n: 26, s: t("gravel", "մանրախիճ", "гравий") }];
      return (
        <g>{bg}
          <Shadow x={118} y={206} r={90} /><Block x={40} y={14} w={156} h={184} rx={4} color="#9aa6b2" stroke="#64748b" /><rect x={48} y={14} width={140} height={176} fill="#dbe3ea" />
          <rect x={48} y={26} width={140} height={34} fill="#b9c9b4" />{Array.from({ length: 14 }, (_, j) => { const f = cyc(p, (j * 0.29) % 1); return <circle key={j} cx={56 + ((j * 59) % 126)} cy={30 + f * 31} r={1.8} fill="#7a4f24" opacity={Math.min(1, f * 6)} />; })}
          {bed.map((b, j) => <g key={j}><rect x={48} y={60 + j * 38} width={140} height={38} fill={b.c} />{Array.from({ length: b.n }, (_, n) => <circle key={n} cx={56 + ((n * 47) % 124)} cy={66 + j * 38 + ((n * 17) % 26)} r={b.r * (0.8 + (n % 3) * 0.2)} fill={n % 2 ? "#fff" : "#6b5a44"} opacity="0.35" />)}<Tx x={206} y={83 + j * 38} s={b.s} lang={lang} size={12} anchor="start" /></g>)}
          {Array.from({ length: 16 }, (_, j) => <circle key={j} cx={54 + ((j * 29) % 130)} cy={62 + (j % 4) * 3} r={1.9} fill="#7a4f24" />)}
          {Array.from({ length: 10 }, (_, j) => { const f = cyc(p, j / 10), x = 60 + ((j * 53) % 118); return <Drop key={j} x={x + Math.sin(f * 14 + j) * 4} y={64 + f * 112} s={3} fill="#3ba4dd" />; })}
          <rect x={48} y={174} width={140} height={16} fill="#8fd0f2" /><Block x={186} y={176} w={46} h={12} color="#7b8a9b" lit="bar" />{[0, 1, 2].map((j) => { const f = cyc(p * 3, j / 3); return <Drop key={j} x={232 + f * 5} y={190 + f * f * 26} s={4} />; })}
        </g>
      );
    }
    if (i === 4) return (
      <g>{bg}
        <Basin x={50} y={66} w={220} h={108} water="#b9e2f4">
          {Array.from({ length: 12 }, (_, j) => { const dead = k > (j + 1) / 13, x = 72 + (j % 6) * 36 + (dead ? 0 : wob(p + j * 0.13, 2) * 3), y = 98 + Math.floor(j / 6) * 40 + (j % 2) * 9; return <g key={j} transform={`translate(${x},${y}) rotate(${j * 37})`}>{j % 3 === 2 ? <Ball x={0} y={0} r={4} color={dead ? "#a8b4c2" : "#8b5cf6"} /> : <Lit d="M-7,-4.4 H7 A4.4,4.4 0 0 1 7,4.4 H-7 A4.4,4.4 0 0 1 -7,-4.4 Z" c={dead ? "#a8b4c2" : "#e0695e"} lit="bar" />}{dead ? <path d="M-6,-6 l12,12 M6,-6 l-12,12" stroke="#334155" strokeWidth="1.8" /> : null}</g>; })}
          {Array.from({ length: 16 }, (_, j) => { const f = cyc(p, j / 16); return <circle key={j} cx={160 + (((j * 53) % 180) - 90) * f} cy={68 + f * 98} r={2} fill="#3f9142" opacity={Math.sin(f * Math.PI)} />; })}
        </Basin>
        <Lit d="M134,8 H186 V34 Q186,40 180,40 H166 V50 H154 V40 H140 Q134,40 134,34 Z" c="#4ca552" lit="rod" stroke="#2f6b33" /><text x={160} y={29} textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff">Cl₂</text>
        {[0, 1].map((j) => { const f = cyc(p * 4, j / 2); return <Drop key={j} x={160} y={52 + f * f * 14} s={3} fill="#4ca552" />; })}
        <Tx x={160} y={206} s={t("germs are killed", "մանրէները ոչնչանում են", "микробы погибают")} lang={lang} size={12.5} />
      </g>
    );
    const along = (f: number): Pt => { const s = f * 370; return s < 120 ? [s, 90] : s < 180 ? [120, s - 30] : s < 322 ? [s - 60, 150] : [262, 150 - (s - 322)]; };
    return (
      <g><rect width={320} height={220} fill="#9a7650" /><rect width={320} height={52} fill="url(#mat-sky)" /><rect y={48} width={320} height={9} fill="url(#mat-grass)" />{Array.from({ length: 26 }, (_, j) => <ellipse key={j} cx={(j * 71) % 320} cy={66 + ((j * 43) % 146)} rx={3 + (j % 3)} ry={2} fill="#7d5c3a" />)}
        <Block x={214} y={6} w={106} h={214} color="#eef2f5" stroke="#b6c2d0" />
        <g fill="none" strokeLinejoin="round"><path d="M-10,90 H120 V150 H262 V96" stroke="#5b6b7c" strokeWidth="22" /><path d="M-10,90 H120 V150 H262 V96" stroke="#8fd0f2" strokeWidth="14" /></g>
        {Array.from({ length: 14 }, (_, j) => { const [x, y] = along(cyc(p, j / 14)); return <circle key={j} cx={x} cy={y} r={2.4} fill="#3f9142" />; })}
        <Lit d="M250,100 V82 Q250,70 264,70 H290 Q302,70 302,82 V94 H290 V84 H274 V100 Z" c="#c3ccd6" lit="bar" stroke="#64748b" /><Block x={266} y={58} w={18} h={7} rx={3} color="#64748b" /><Block x={273} y={62} w={4} h={10} color="#64748b" />
        <path d="M296,94 V190" stroke="#8fd0f2" strokeWidth="7" /><path d="M295,94 V190" stroke="#fff" strokeWidth="2" strokeDasharray="10 8" strokeDashoffset={-p * 90} />
        <Glass x={296} y={204} w={34} h={48} rx={4} fill={0.3 + 0.55 * p} /><Mark x={234} y={36} ok r={13} />
        <Tx x={106} y={190} s={t("a little chlorine|all the way", "քիչ քլոր՝|ողջ ճանապարհին", "немного хлора|на всём пути")} lang={lang} size={12} fill="#fff" />
      </g>
    );
  },
};

/* ---------------- grade 10: giving a speech ---------------- */

/** The hall seen from the back row: stage, curtain, and the backs of the listeners' heads; `clap` lifts their hands. */
const Hall = ({ p, clap, look, children }: { p: number; clap?: boolean; look?: number; children?: ReactNode }) => (
  <g>
    <rect width={320} height={220} fill="#5d2a4b" />{Array.from({ length: 16 }, (_, j) => <rect key={j} x={j * 20} width={10} height={150} fill="#000" opacity="0.14" />)}
    <path d="M118,-6 H202 L238,150 H82 Z" fill="#fff3cf" opacity="0.2" /><Block x={0} y={138} w={320} h={34} color="#a9743d" /><ellipse cx={160} cy={150} rx={78} ry={9} fill="#ffe9b0" opacity="0.5" />
    {children}
    {[0, 1].flatMap((r) => Array.from({ length: 7 }, (_, j) => {
      const x = 16 + j * 48 + r * 24 - 12, y = 184 + r * 22, c = ["#4a2f1b", "#2f2520", "#8a5a34", "#3b3330", "#c49a5a"][(j * 2 + r) % 5], up = clap ? Math.abs(Math.sin((p * 8 + j * 0.23 + r * 0.4) * Math.PI)) : 0;
      return (
        <g key={`${r}${j}`}>
          {clap ? <g>{[-1, 1].map((s) => <Lit key={s} d={bone([x + s * 15, y + 14], [x + s * (3 + up * 6), y - 22], 3.6, 3.2)} c={SKIN} stroke={SKIN_D} sw={0.6} />)}</g> : null}
          <Lit d={`M${x - 22},${y + 40} Q${x - 22},${y + 13} ${x},${y + 11} Q${x + 22},${y + 13} ${x + 22},${y + 40} Z`} c={["#3f78c9", "#4c9a6a", "#c2703a", "#7a5aa8"][(j + r) % 4]} /><Ball x={x} y={y} r={12} color={c} />
          {look === j && r === 0 ? <circle cx={x} cy={y} r={16} fill="none" stroke="#fde047" strokeWidth="3" /> : null}
        </g>
      );
    }))}
  </g>
);

const speech: Mech = {
  title: t("From idea to applause", "Գաղափարից մինչև ծափահարություններ", "От идеи до аплодисментов"),
  hint: t("Nervousness is normal: even famous speakers feel it. It is energy you can use.", "Հուզվելը նորմալ է․ նույնիսկ հայտնի հռետորներն են այն զգում։ Դա էներգիա է, որը կարող ես օգտագործել։", "Волнение — это нормально: его чувствуют даже известные ораторы. Это энергия, которую можно использовать."),
  caps: [
    t("Write your main message in one sentence. If you can't, the audience won't get it either.", "Գրի՛ր հիմնական միտքդ մեկ նախադասությամբ։ Եթե չես կարողանում, լսարանն էլ չի հասկանա։", "Запиши главную мысль одним предложением. Если не получается, слушатели её тоже не поймут."),
    t("Build it in three parts: a hook that grabs attention, three points, and an ending that returns to the hook.", "Կառուցի՛ր երեք մասից․ ուշադրություն գրավող սկիզբ, երեք կետ և ավարտ, որը վերադառնում է սկզբին։", "Построй из трёх частей: цепляющее начало, три пункта и концовка, которая возвращается к началу."),
    t("Practise out loud at least three times, with a timer. Use short notes with key words, not a full text.", "Առնվազն երեք անգամ բարձրաձայն վարժվի՛ր՝ ժամաչափով։ Օգտագործի՛ր կարճ նշումներ բանալի բառերով, ոչ թե ամբողջական տեքստ։", "Прорепетируй вслух хотя бы три раза с таймером. Пользуйся короткими заметками с ключевыми словами, а не полным текстом."),
    t("Before you start: breathe in for 4, hold for 4, out for 4. Stand tall, feet apart, and smile.", "Սկսելուց առաջ․ ներշնչի՛ր 4 վայրկյան, պահի՛ր 4, արտաշնչի՛ր 4։ Կանգնի՛ր ուղիղ, ոտքերը մի քիչ բաց, և ժպտա՛։", "Перед началом: вдох на 4, задержка на 4, выдох на 4. Встань прямо, ноги чуть врозь, улыбнись."),
    t("While you speak, look at a few friendly faces in different parts of the room. Slow down and pause after key points.", "Խոսելիս նայի՛ր սենյակի տարբեր մասերում նստած մի քանի բարյացակամ դեմքի։ Դանդաղի՛ր և կարևոր մտքերից հետո դադար տուր։", "Во время речи смотри на несколько доброжелательных лиц в разных частях зала. Говори медленнее и делай паузы после главного."),
    t("End clearly with \"Thank you\", then wait for the applause. Answer questions calmly; it's fine to say \"I'll find out\".", "Ավարտի՛ր հստակ՝ «Շնորհակալություն», և սպասի՛ր ծափահարություններին։ Հանգիստ պատասխանի՛ր հարցերին․ կարելի է ասել՝ «Կճշտեմ»։", "Чётко закончи словами «Спасибо» и подожди аплодисментов. Спокойно отвечай на вопросы; можно сказать «Я уточню»."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const room = <Desk y={196} wall="#f0eaf6" top="#b9a58a" />;
    if (i === 0) {
      const x = lerp(76, 246, k), wave = (q: number) => 104 + Math.sin(q * 0.42) * 5 * (0.6 + 0.4 * Math.sin(q * 0.13));
      return (
        <g><Desk y={0} />
          <g transform="rotate(-3 160 118)"><rect x={48} y={42} width={228} height={150} rx={3} fill="#0f172a" opacity="0.2" /><rect x={44} y={36} width={228} height={150} rx={3} fill="#fffdf5" />{[80, 108, 136, 164].map((y) => <path key={y} d={`M56,${y} H260`} stroke="#cfdcec" />)}<path d="M66,36 V186" stroke="#f0a8a8" />
            <path d={`M76,104 ${Array.from({ length: Math.max(1, Math.round((x - 76) / 3)) }, (_, j) => `L${76 + j * 3},${wave(76 + j * 3)}`).join(" ")}`} stroke="#4c1d95" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Tx x={164} y={66} s={t("one sentence", "մեկ նախադասություն", "одно предложение")} lang={lang} size={13} fill="#6d28d9" w={900} />
            <g transform={`translate(${x},${wave(x)}) rotate(34)`}><path d="M0,0 L-4,-11 H4 Z" fill="#e8c9a0" /><path d="M0,0 L-1.4,-4 H1.4 Z" fill="#1f2937" /><Block x={-4} y={-74} w={8} h={64} color="#f2b63c" lit="rod" /><Grip x={2} y={-30} rot={-72} s={0.95} arm={110} flip /></g>
          </g>
        </g>
      );
    }
    if (i === 1) {
      const parts = [{ s: t("hook", "սկիզբ", "зацепка"), c: "#d64f86" }, { s: t("1", "1", "1"), c: "#7c5cc4" }, { s: t("2", "2", "2"), c: "#7c5cc4" }, { s: t("3", "3", "3"), c: "#7c5cc4" }, { s: t("ending", "ավարտ", "концовка"), c: "#d64f86" }];
      return (
        <g><Desk y={128} wall="#f0eaf6" />
          {parts.map((q, j) => { const f = part(p, j * 0.12, j * 0.12 + 0.16), x = [8, 86, 136, 186, 236][j], w = j % 4 ? 46 : 74; return f > 0 ? <g key={j} transform={`translate(0,${-(1 - f * f) * 30})`} opacity={f}><Shadow x={x + w / 2} y={138} r={w * 0.6} /><Block x={x} y={88} w={w} h={50} rx={6} color={q.c} /><Tx x={x + w / 2} y={118} s={q.s} lang={lang} size={j % 4 ? 18 : 12.5} fill="#fff" w={900} /></g> : null; })}
          {p > 0.72 ? <Arrow d="M272,150 C230,204 92,204 48,152" c="#fff" w={3.4} /> : null}
          <Tx x={160} y={42} s={t("start → three points → back to the start", "սկիզբ → երեք կետ → կրկին սկիզբ", "начало → три пункта → снова к началу")} lang={lang} size={11.5} />
        </g>
      );
    }
    if (i === 2) return (
      <g>{room}
        <Lit d="M28,40 H112 V204 H28 Z" c="#8a5f38" /><rect x={36} y={48} width={68} height={148} fill="#dcebf4" /><rect x={36} y={48} width={68} height={148} fill="url(#mat-glass)" /><Shadow x={176} y={208} r={24} />
        <Side hip={[176, 134]} u={1.44} kid dir={-1} feet={[[182, 202], [170, 202]]} hands={[[146, 104], [138, 92 + wob(p, 2) * 7]]} open={wob(p, 7) > 0} shirt="#7c5cc4" />
        <g transform="translate(139,98) rotate(-14)"><rect x={-13} y={-10} width={26} height={18} rx={2} fill="#fff" stroke="#94a3b8" /><path d="M-9,-5 h14 M-9,0 h18 M-9,4 h10" stroke="#7c5cc4" strokeWidth="1.6" /></g>
        <Dial x={262} y={82} r={34} f={p} c="#d6c8f5" /><Tx x={262} y={140} s={t("× 3|out loud", "× 3|բարձրաձայն", "× 3|вслух")} lang={lang} size={14} w={900} />
      </g>
    );
    if (i === 3) {
      const ph = Math.min(2, Math.floor(p * 3)), f = p * 3 - ph, air = ph === 0 ? (1 - Math.cos(f * Math.PI)) / 2 : ph === 1 ? 1 : (1 + Math.cos(f * Math.PI)) / 2;
      return (
        <g>{room}
          <g transform={`translate(0,${-air * 2})`}><Kid x={96} y={206} s={3} shirt="#7c5cc4" mood={ph === 2 ? "smile" : "shut"} arms={[13, 13]} /></g>
          <circle cx={226} cy={104} r={32 + air * 30} fill="#c9b8f0" opacity="0.65" /><circle cx={226} cy={104} r={32 + air * 30} fill="none" stroke="#7c5cc4" strokeWidth="3" />
          <Tx x={226} y={100} s={[t("in", "ներշունչ", "вдох"), t("hold", "պահի՛ր", "задержка"), t("out", "արտաշունչ", "выдох")][ph]} lang={lang} size={11.5} w={900} /><text x={226} y={122} textAnchor="middle" fontSize="20" fontWeight="900" fill={INK}>{Math.min(4, Math.floor(f * 4) + 1)}</text>
        </g>
      );
    }
    if (i === 4) {
      const look = Math.min(2, Math.floor(p * 3)), j = [1, 3, 5][look];
      return (
        <Hall p={p} look={j}>
          <path d={`M160,48 L${4 + j * 48 - 14},176 H${4 + j * 48 + 14} Z`} fill="#fde047" opacity="0.22" />
          <Kid x={160} y={152} s={2.4} shirt="#7c5cc4" mood={p % 0.333 < 0.24 ? "talk" : "calm"} tilt={[9, 0, -9][look]} arms={[14, 48 + wob(p, 1) * 10]} />
          {p % 0.333 > 0.2 ? <Pill x={252} y={36} s={t("pause…", "դադար…", "пауза…")} lang={lang} w={76} size={13} /> : null}
        </Hall>
      );
    }
    return (
      <Hall p={p} clap>
        <Kid x={160} y={152} s={2} shirt="#7c5cc4" arms={[30 + wob(p, 1) * 4, 30 + wob(p, 1) * 4]} />
        <Pill x={160} y={18} s={t("Thank you!", "Շնորհակալություն", "Спасибо!")} lang={lang} size={14} color="#6d28d9" stroke="#7c5cc4" />
      </Hall>
    );
  },
};

/* ---------------- grade 10: a monthly budget ---------------- */

const Coin = ({ x, y, r = 10 }: { x: number; y: number; r?: number }) => <g><circle cx={x} cy={y + 1.6} r={r} fill="#a86a12" /><Ball x={x} y={y} r={r} color="#eab13a" /><circle cx={x} cy={y} r={r * 0.78} fill="none" stroke="#a86a12" strokeWidth="1.1" /><text x={x} y={y + r * 0.36} textAnchor="middle" fontSize={r * 1.05} fontWeight="900" fill="#7a4a0a">֏</text></g>;
/** A pile of n coins lying flat, seen from the side; (x, y) is the middle of its bottom. */
const Pile = ({ x, y, n, w = 17 }: { x: number; y: number; n: number; w?: number }) => <g><Shadow x={x} y={y + 1} r={w * 1.3} />{Array.from({ length: n }, (_, j) => { const cx = x + ((j * 7) % 3) - 1, cy = y - j * 6; return <g key={j}><Lit d={`M${cx - w},${cy - 6} V${cy - 1} A${w},4.6 0 0 0 ${cx + w},${cy - 1} V${cy - 6} Z`} c="#d99c2b" lit="rod" stroke="#9a620f" sw={0.7} /><ellipse cx={cx} cy={cy - 6} rx={w} ry={4.6} fill="#f6cf6a" stroke="#9a620f" strokeWidth="0.7" /></g>; })}</g>;
const Note = ({ x, y, rot = 0, v, c = "#7fb092" }: { x: number; y: number; rot?: number; v: string; c?: string }) => <g transform={`translate(${x},${y}) rotate(${rot})`}><rect x={-46} y={-23} width={94} height={49} rx={2} fill="#0f172a" opacity="0.18" /><Block x={-48} y={-25} w={94} h={49} rx={2} color={c} stroke="#3f6b52" /><rect x={-43} y={-20} width={84} height={39} fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.7" /><ellipse cx={20} cy={0} rx={12} ry={15} fill="#fff" opacity="0.35" /><text x={-14} y={6} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1f3d2c">{v}</text></g>;
const PARTS = [{ f: 0.5, c: "#4f8fe0", s: t("needs 50%", "անհրաժեշտ 50%", "нужное 50%") }, { f: 0.3, c: "#e0679f", s: t("wants 30%", "ցանկություններ 30%", "желания 30%") }, { f: 0.2, c: "#2fa35a", s: t("savings 20%", "խնայողություն 20%", "сбережения 20%") }];

const budget: Mech = {
  title: t("Planning your money", "Ինչպես պլանավորել գումարդ", "Как планировать деньги"),
  hint: t("A budget is not about saying no to everything; it's about deciding in advance what matters most to you.", "Բյուջեն ամեն ինչին «ոչ» ասելը չէ․ դա նախապես որոշելն է, թե ինչն է քեզ համար ամենակարևորը։", "Бюджет — это не «нет» всему подряд, а заранее решить, что для тебя важнее всего."),
  caps: [
    t("Write down all the money you get in a month: pocket money, gifts, a summer job. Here it's 20,000 dram.", "Գրի՛ր այն ամբողջ գումարը, որ ստանում ես ամսական․ գրպանի փող, նվերներ, ամառային աշխատանք։ Այստեղ դա 20 000 դրամ է։", "Запиши все деньги, которые получаешь за месяц: карманные, подарки, летнюю подработку. Здесь это 20 000 драмов."),
    t("Split it with the 50/30/20 rule: 50% for needs, 30% for wants, 20% for savings.", "Բաժանի՛ր 50/30/20 կանոնով․ 50%-ը՝ անհրաժեշտ բաների, 30%-ը՝ ցանկությունների, 20%-ը՝ խնայողության համար։", "Раздели по правилу 50/30/20: 50% на нужное, 30% на желания, 20% на сбережения."),
    t("Pay yourself first: move the 20% into savings on the day you get the money, before you spend anything.", "Նախ վճարի՛ր ինքդ քեզ․ 20%-ը խնայողության մեջ դիր գումարը ստանալու օրը, նախքան որևէ բան ծախսելը։", "Сначала заплати себе: отложи 20% в день получения денег, прежде чем что-то тратить."),
    t("Track every spend for a week: snacks, transport, games. Small amounts add up surprisingly fast.", "Մեկ շաբաթ գրանցի՛ր ամեն ծախս՝ նախուտեստ, տրանսպորտ, խաղեր։ Փոքր գումարները զարմանալիորեն արագ են կուտակվում։", "Неделю записывай каждую трату: перекусы, проезд, игры. Мелочи складываются удивительно быстро."),
    t("Set a goal: headphones for 32,000 dram. Saving 4,000 a month, you'll have them in 8 months.", "Նպատակ դրի՛ր․ 32 000 դրամանոց ականջակալներ։ Ամսական 4000 խնայելով՝ դրանք կունենաս 8 ամսում։", "Поставь цель: наушники за 32 000 драмов. Откладывая 4000 в месяц, купишь их через 8 месяцев."),
    t("At the end of the month, compare plan and reality, and adjust. Every month you get better at it.", "Ամսվա վերջում համեմատի՛ր պլանն ու իրականությունը և ճշգրտի՛ր։ Ամեն ամիս ավելի լավ կստացվի։", "В конце месяца сравни план с реальностью и поправь. С каждым месяцем получается лучше."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const bg = <Desk y={168} wall="#ecf5ef" />;
    if (i === 0) return (
      <g>{bg}
        {[[86, 150, -10, "10 000"], [116, 138, 8, "5 000"], [92, 122, -3, "5 000"]].map(([x, y, r, v], j) => { const f = part(p, j * 0.16, j * 0.16 + 0.24); return f > 0 ? <Note key={j} x={+x} y={+y - (1 - f) * 90} rot={+r + (1 - f) * 24} v={`${v}`} c={j ? "#8fa9cf" : "#7fb092"} /> : null; })}
        <text x={232} y={92} textAnchor="middle" fontSize="28" fontWeight="900" fill="#15803d">20 000 ֏</text>
        <Tx x={232} y={116} s={t("a month", "ամսական", "в месяц")} lang={lang} size={13} />
      </g>
    );
    if (i === 1) {
      let a0 = -Math.PI / 2;
      return (
        <g><rect width={320} height={220} fill="#ecf5ef" /><Shadow x={92} y={188} r={86} />
          {PARTS.map((q, j) => { const a1 = a0 + q.f * 2 * Math.PI * Math.max(0.001, k), m = (a0 + a1) / 2, dx = Math.cos(m) * 3, dy = Math.sin(m) * 3, d = `M${92 + dx},${108 + dy} L${92 + dx + Math.cos(a0) * 74},${108 + dy + Math.sin(a0) * 74} A74,74 0 0 1 ${92 + dx + Math.cos(a1) * 74},${108 + dy + Math.sin(a1) * 74} Z`; a0 = a1; return <g key={j}><Lit d={d} c={q.c} stroke="#fff" />{k > 0.95 ? <text x={92 + Math.cos(m) * 44} y={114 + Math.sin(m) * 44} textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff">{q.f * 100}%</text> : null}<Block x={180} y={52 + j * 46} w={16} h={16} rx={4} color={q.c} /><Tx x={202} y={61 + j * 46} s={t(q.s.en.replace(/ \d+%/, ""), q.s.hy.replace(/ \d+%/, ""), q.s.ru.replace(/ \d+%/, ""))} lang={lang} size={12} anchor="start" /><text x={202} y={77 + j * 46} fontSize="13" fontWeight="900" fill={INK}>{["10 000", "6 000", "4 000"][j]} ֏</text></g>; })}
        </g>
      );
    }
    if (i === 2) {
      const f = part(p, 0.08, 0.6), x = lerp(92, 226, f), y = lerp(110, 82, f) - Math.sin(f * Math.PI) * 60;
      return (
        <g>{bg}
          <Shadow x={82} y={180} r={62} /><Lit d="M26,96 Q26,88 34,88 H130 Q138,88 138,96 V170 Q138,178 130,178 H34 Q26,178 26,170 Z" c="#7a4a2a" stroke="#4a2a14" /><path d="M30,94 H134" stroke="#4a2a14" strokeWidth="5" /><path d="M32,102 H132 V172 H32 Z" fill="none" stroke="#c79a6a" strokeWidth="1.2" strokeDasharray="4 3" /><Block x={108} y={122} w={36} h={20} rx={8} color="#8f5a34" stroke="#4a2a14" /><Ball x={118} y={132} r={4} color="#d9b04a" />
          <Tx x={82} y={204} s={t("wallet", "դրամապանակ", "кошелёк")} lang={lang} size={12} fill="#fff" />
          {f < 1 ? <Coin x={x} y={y} r={13} /> : null}{f > 0 && f < 1 ? <text x={x} y={y - 19} textAnchor="middle" fontSize="13" fontWeight="900" fill="#15803d">4 000</text> : null}
          <Shadow x={230} y={182} r={56} />{[204, 252].map((a) => <Block key={a} x={a} y={156} w={15} h={24} rx={5} color="#d97a94" lit="rod" />)}
          <path d="M181,120 q-14,-6 -10,-14 q6,-4 6,4" stroke="#d97a94" strokeWidth="4" fill="none" strokeLinecap="round" /><Lit d="M180,128 C178,96 206,84 232,84 C262,84 280,102 280,126 C280,154 258,168 230,168 C202,168 182,154 180,128 Z" c="#f0a0b5" lit="ball" stroke="#c9647f" /><Lit d="M246,92 L252,74 L266,92 Z" c="#e58aa2" /><Lit d="M276,116 H290 Q294,116 294,122 V134 Q294,140 290,140 H274 Z" c="#e58aa2" lit="rod" stroke="#c9647f" /><circle cx={288} cy={124} r={1.8} fill="#8f3b54" /><circle cx={288} cy={132} r={1.8} fill="#8f3b54" /><circle cx={264} cy={112} r={2.8} fill={INK} /><rect x={214} y={84} width={26} height={4.4} rx={2} fill="#7a2f45" />
          <Tx x={230} y={204} s={t("savings first", "նախ՝ խնայողություն", "сначала копилка")} lang={lang} size={12} fill="#fff" />
        </g>
      );
    }
    if (i === 3) {
      const rows = [{ s: t("snack", "նախուտեստ", "перекус"), v: 500 }, { s: t("bus", "ավտոբուս", "автобус"), v: 200 }, { s: t("snack", "նախուտեստ", "перекус"), v: 500 }, { s: t("game", "խաղ", "игра"), v: 1500 }, { s: t("snack", "նախուտեստ", "перекус"), v: 500 }];
      const shown = Math.min(rows.length, Math.floor(k * rows.length) + 1), sum = rows.slice(0, shown).reduce((a, r) => a + r.v, 0);
      return (
        <g>{bg}
          <rect x={27} y={24} width={164} height={182} rx={5} fill="#0f172a" opacity="0.2" /><rect x={22} y={18} width={164} height={182} rx={5} fill="#fffdf5" />{Array.from({ length: 9 }, (_, j) => <path key={j} d={`M${36 + j * 17},12 v13`} stroke="#64748b" strokeWidth="3" strokeLinecap="round" />)}
          {rows.map((r, j) => <g key={j}><path d={`M32,${64 + j * 29} H176`} stroke="#cfdcec" />{j < shown ? <g><Tx x={34} y={58 + j * 29} s={r.s} lang={lang} size={12.5} anchor="start" /><text x={176} y={58 + j * 29} textAnchor="end" fontSize="12.5" fontWeight="800" fill={INK}>{fmt(r.v)}</text></g> : null}</g>)}
          <Pile x={248} y={166} n={Math.round(sum / 320)} w={20} />
          <text x={250} y={60} textAnchor="middle" fontSize="24" fontWeight="900" fill={RED}>{fmt(sum)} ֏</text><Tx x={250} y={80} s={t("in 5 days", "5 օրում", "за 5 дней")} lang={lang} size={12} />
        </g>
      );
    }
    if (i === 4) {
      const m = Math.min(8, Math.floor(k * 8) + 1);
      return (
        <g>{bg}
          <path d="M112,92 C108,22 208,22 204,92" stroke="#1f2937" strokeWidth="11" fill="none" /><path d="M115,88 C112,30 204,30 201,88" stroke="#64748b" strokeWidth="3" fill="none" />{[108, 208].map((x) => <g key={x}><Block x={x - 14} y={70} w={28} h={46} rx={13} color="#2f3a4d" lit="rod" /><Block x={x === 108 ? x + 8 : x - 18} y={76} w={10} h={34} rx={5} color="#7c5cc4" lit="rod" /></g>)}
          <text x={158} y={138} textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>32 000 ֏</text>{m === 8 ? <Mark x={272} y={56} ok r={16} /> : null}
          {Array.from({ length: 8 }, (_, j) => j < m ? <Pile key={j} x={34 + j * 36} y={186} n={4} w={14} /> : <ellipse key={j} cx={34 + j * 36} cy={185} rx={14} ry={4} fill="none" stroke="#fff" strokeDasharray="3 3" opacity="0.7" />)}
          <Tx x={160} y={212} s={t(`month ${m} of 8: ${fmt(m * 4000)} ֏`, `${m === 1 ? "1-ին" : `${m}-րդ`} ամիս՝ 8-ից․ ${fmt(m * 4000)} ֏`, `месяц ${m} из 8: ${fmt(m * 4000)} ֏`)} lang={lang} size={12.5} fill="#fff" w={900} />
        </g>
      );
    }
    const plan = [10000, 6000, 4000], real = [9500, 7500, 3000];
    return (
      <g><rect width={320} height={220} fill="#ecf5ef" />
        <Tx x={160} y={24} s={t("plan → check → adjust", "պլան → ստուգում → ճշգրտում", "план → проверка → поправка")} lang={lang} size={14} fill="#6d28d9" w={900} />
        <path d="M20,176 H300" stroke="#64748b" strokeWidth="2" />
        {PARTS.map((q, j) => { const x = 40 + j * 92, h = lerp(0, real[j], part(p, 0.05, 0.35)) + (plan[j] - real[j]) * part(p, 0.6, 0.85); return <g key={j}><rect x={x} y={176 - plan[j] * 0.0118} width={28} height={plan[j] * 0.0118} fill="none" stroke={q.c} strokeWidth="2.4" strokeDasharray="5 3" /><Block x={x + 32} y={176 - h * 0.0118} w={28} h={Math.max(0.1, h * 0.0118)} color={q.c} lit="rod" /><Tx x={x + 30} y={192} s={t(["needs", "wants", "savings"][j], ["անհրաժեշտ", "ցանկություն", "խնայողություն"][j], ["нужное", "желания", "сбережения"][j])} lang={lang} size={10.5} /></g>; })}
        <rect x={82} y={204} width={14} height={10} fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="4 2" /><Tx x={100} y={213} s={t("plan", "պլան", "план")} lang={lang} size={11} anchor="start" /><rect x={176} y={204} width={14} height={10} fill="#475569" /><Tx x={194} y={213} s={t("reality", "իրականություն", "на деле")} lang={lang} size={11} anchor="start" />
      </g>
    );
  },
};

/* ---------------- grade 11: spotting phishing ---------------- */

const Mail = ({ lang, from, hi }: { lang: "en" | "hy" | "ru"; from?: boolean; hi?: number }) => (
  <Page x={16} y={14} w={288} h={182}>
    <circle cx={26} cy={40} r={12} fill="#2f6fd0" /><path d="M18,39 L26,33 L34,39 Z M20,41 v5 M26,41 v5 M32,41 v5 M18,48 h16" fill="#fff" stroke="#fff" strokeWidth="2" />
    <text x={46} y={45} fontSize="13" fontWeight="700" fill="#334155">support@<tspan fill={from ? RED : "#334155"} fontWeight={from ? 900 : 700}>bank-arm.co</tspan></text><path d="M14,60 H274" stroke="#dbe2ea" />
    {hi ? <g fill="#fde68a"><rect x={12} y={66} width={264} height={33} rx={4} /><rect x={12} y={104} width={264} height={18} rx={4} /></g> : null}
    <Tx x={18} y={79} s={t("URGENT: your account will be|blocked in 1 hour!", "ՇՏԱՊ․ ձեր հաշիվը|կարգելափակվի 1 ժամից", "СРОЧНО: ваш счёт будет|заблокирован через 1 час!")} lang={lang} size={12.5} anchor="start" w={900} fill={hi ? RED : INK} />
    <Tx x={18} y={117} s={t("Confirm your card number and PIN:", "Հաստատեք քարտի համարը և PIN-ը․", "Подтвердите номер карты и PIN:")} lang={lang} size={11} anchor="start" fill={hi ? RED : INK} />
    <Block x={18} y={130} w={132} h={30} rx={15} color="#2f6fd0" /><Tx x={84} y={149} s={t("Confirm now", "Հաստատել", "Подтвердить")} lang={lang} size={12} fill="#fff" w={900} />
  </Page>
);

const phishing: Mech = {
  title: t("Is this message real?", "Այս հաղորդագրությունն իրակա՞ն է", "Это сообщение настоящее?"),
  hint: t("A real bank will never ask for your PIN, password or a code from an SMS. Never.", "Իսկական բանկն երբեք չի խնդրի PIN, գաղտնաբառ կամ SMS-ով եկած կոդ։ Երբեք։", "Настоящий банк никогда не попросит PIN, пароль или код из СМС. Никогда."),
  caps: [
    t("A message arrives. It looks like it's from a bank, an online shop or your school.", "Հաղորդագրություն է գալիս։ Թվում է, թե բանկից է, առցանց խանութից կամ դպրոցից։", "Приходит сообщение. Похоже, что от банка, интернет-магазина или школы."),
    t("Check the sender. Look letter by letter: \"bank-arm.co\" is not the bank's real address.", "Ստուգի՛ր ուղարկողին։ Նայի՛ր տառ առ տառ․ «bank-arm.co»-ն բանկի իրական հասցեն չէ։", "Проверь отправителя. Смотри буква за буквой: «bank-arm.co» — не настоящий адрес банка."),
    t("Look for pressure: \"urgent\", \"blocked\", \"you've won\", or a request for your PIN or password. These are classic tricks.", "Փնտրի՛ր ճնշում․ «շտապ», «արգելափակված», «դուք շահել եք» կամ PIN-ի, գաղտնաբառի պահանջ։ Սրանք դասական հնարքներ են։", "Ищи давление: «срочно», «заблокирован», «вы выиграли» или просьбу назвать PIN или пароль. Это классические уловки."),
    t("Hold your finger on the link (or hover the mouse) without clicking. The real address it leads to is different!", "Մատդ պահի՛ր հղման վրա (կամ մկնիկը տար վրան)՝ առանց սեղմելու։ Իրական հասցեն, ուր տանում է, այլ է։", "Подержи палец на ссылке (или наведи мышь), не нажимая. Настоящий адрес, куда она ведёт, другой!"),
    t("Don't click and don't reply. Open the official app or type the website yourself, or call the number on your card.", "Մի՛ սեղմիր և մի՛ պատասխանիր։ Բացի՛ր պաշտոնական հավելվածը կամ ինքդ գրի՛ր կայքի հասցեն, կամ զանգի՛ր քարտիդ վրա նշված համարով։", "Не нажимай и не отвечай. Открой официальное приложение или сам набери адрес сайта, либо позвони по номеру на карте."),
    t("Report it and delete it. Turn on two-step login, so a stolen password alone isn't enough.", "Հաղորդի՛ր և ջնջի՛ր։ Միացրո՛ւ երկքայլ մուտքը, որպեսզի միայն գողացված գաղտնաբառը բավարար չլինի։", "Пожалуйся и удали. Включи двухэтапный вход, чтобы одного украденного пароля было мало."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const bg = <g><rect width={320} height={220} fill="#e2ebf6" /><rect width={320} height={220} fill="url(#lit-face)" opacity="0.5" /></g>;
    if (i === 0) return <g>{bg}<g transform={`translate(0,${lerp(-60, 0, k)})`} opacity={k}><Mail lang={lang} /></g></g>;
    if (i === 1) return <g>{bg}<Mail lang={lang} from /><Lens x={lerp(80, 196, k)} y={56} r={25}><text y={7} textAnchor="middle" fontSize="21" fontWeight="900" fill={RED} opacity={part(k, 0.75, 1)}>.co</text></Lens><g transform={`scale(${part(p, 0.55, 0.65)})`} style={{ transformOrigin: "270px 54px" }}><Mark x={270} y={54} ok={false} r={14} /></g></g>;
    if (i === 2) return <g>{bg}<Mail lang={lang} hi={1} /><g transform={`rotate(-8 246 160) scale(${1 + 0.04 * wob(p, 2)})`} style={{ transformOrigin: "246px 160px" }}><Pill x={246} y={162} s={t("pressure!", "ճնշում", "давление!")} lang={lang} size={14} fill="#fee2e2" stroke={RED} color={RED} /></g></g>;
    if (i === 3) return (
      <g>{bg}<Mail lang={lang} />
        <g transform={`translate(${lerp(170, 126, k)},${lerp(250, 196, k)}) rotate(-14)`}><Lit d={bone([-4, -34], [0, 0], 5.6, 7)} c={SKIN} stroke={SKIN_D} /><Grip x={6} y={8} s={0.95} arm={60} /></g>
        {k > 0.9 ? <g><circle cx={118} cy={160} r={6 + cyc(p * 2) * 12} fill="none" stroke="#fff" strokeWidth="2" opacity={1 - cyc(p * 2)} /><path d="M176,164 l-12,-6 l12,-6 Z" fill="#111827" /><Block x={174} y={136} w={142} h={44} rx={7} color="#111827" /><text x={182} y={154} fontSize="10.5" fontWeight="700" fill="#fff">https://bnk-login</text><text x={182} y={170} fontSize="11.5" fontWeight="900" fill="#ff8b80">.top<tspan fill="#cbd5e1">/verify</tspan></text></g> : null}
      </g>
    );
    if (i === 4) return (
      <g>{bg}
        <g opacity="0.55" transform="translate(-4,40) scale(0.55)"><Mail lang={lang} /></g><Mark x={48} y={134} ok={false} r={16} />
        <Shadow x={252} y={210} r={56} /><Mobile x={252} y={112} w={98}>
          <Block x={-24} y={-62} w={48} h={48} rx={11} color="#2f9e52" /><path d="M-15,-38 L0,-50 L15,-38 Z M-11,-35 v10 M0,-35 v10 M11,-35 v10 M-15,-22 h30" fill="#fff" stroke="#fff" strokeWidth="3" />
          <Tx x={0} y={6} s={t("official|app", "պաշտոնական|հավելված", "официальное|приложение")} lang={lang} size={9.2} fill="#15803d" /><Mark x={0} y={48} ok r={15} />
        </Mobile>
        <Arrow d="M170,104 H196" w={3.6} dash={false} />
      </g>
    );
    const drop = part(p, 0.05, 0.45);
    return (
      <g>{bg}<rect y={196} width={320} height={24} fill="#b9c6d6" />
        <Shadow x={78} y={202} r={44} /><ellipse cx={78} cy={140} rx={32} ry={7} fill="#475569" />
        {drop < 1 ? <g transform={`translate(78,${lerp(56, 156, drop * drop)}) rotate(${drop * 24}) scale(${lerp(1, 0.62, drop)})`}><rect x={-42} y={-28} width={84} height={56} rx={4} fill="#fff" stroke="#94a3b8" /><path d="M-42,-28 L0,6 L42,-28" fill="none" stroke="#94a3b8" strokeWidth="2" /><Mark x={28} y={16} ok={false} r={9} /></g> : null}
        <Lit d="M46,140 A32,7 0 0 0 110,140 L104,200 Q78,208 52,200 Z" c="#8fa0b3" lit="rod" stroke="#5b6b7c" />{[62, 78, 94].map((x) => <path key={x} d={`M${x},152 L${78 + (x - 78) * 0.85},196`} stroke="#5b6b7c" strokeWidth="2.4" />)}
        <Shadow x={228} y={208} r={60} /><Mobile x={228} y={108} w={102}>
          <path d="M-9,-52 v-6 a9,9 0 0 1 18,0 v6" fill="none" stroke="#475569" strokeWidth="4" /><Block x={-15} y={-53} w={30} h={24} rx={4} color="#e8b04b" />
          <Tx x={0} y={-10} s={t("Login code", "Մուտքի կոդ", "Код входа")} lang={lang} size={11.5} /><text x={0} y={16} textAnchor="middle" fontSize="21" fontWeight="900" fill="#2563eb" opacity={part(p, 0.5, 0.6)}>482 913</text>
          <Tx x={0} y={42} s={t("2-step|login", "երկքայլ|մուտք", "двухэтапный|вход")} lang={lang} size={11} fill="#15803d" />
        </Mobile>
      </g>
    );
  },
};

/* ---------------- grade 11: CV and job interview ---------------- */

const interview: Mech = {
  title: t("From CV to handshake", "Ինքնակենսագրականից մինչև ձեռքսեղմում", "От резюме до рукопожатия"),
  hint: t("First jobs, internships, volunteering and summer camps all use the same steps.", "Առաջին աշխատանքը, պրակտիկան, կամավորությունը և ամառային ճամբարներն օգտագործում են նույն քայլերը։", "Первая работа, стажировка, волонтёрство и летние лагеря — везде одни и те же шаги."),
  caps: [
    t("Research the place: what do they do, who are their customers, what is the job really about?", "Ուսումնասիրի՛ր տեղը․ ինչո՞վ են զբաղվում, ովքե՞ր են նրանց հաճախորդները, ինչի՞ մասին է իրականում աշխատանքը։", "Изучи место: чем они занимаются, кто их клиенты, в чём на самом деле суть работы?"),
    t("Write a one-page CV: contacts, education, projects and experience (clubs and volunteering count!), skills and languages.", "Գրի՛ր մեկ էջանոց ինքնակենսագրական․ կոնտակտներ, կրթություն, նախագծեր և փորձ (խմբակներն ու կամավորությունը նույնպես հաշվվում են), հմտություններ և լեզուներ։", "Составь резюме на одну страницу: контакты, образование, проекты и опыт (кружки и волонтёрство тоже считаются!), навыки и языки."),
    t("Prepare three short stories with STAR: Situation, Task, Action, Result.", "Պատրաստի՛ր երեք կարճ պատմություն STAR եղանակով․ իրավիճակ, խնդիր, գործողություն, արդյունք։", "Подготовь три короткие истории по схеме STAR: ситуация, задача, действие, результат."),
    t("On the day: arrive 10 minutes early, dressed neatly, phone on silent. Smile and give a firm handshake.", "Այդ օրը․ եկի՛ր 10 րոպե շուտ, կոկիկ հագնված, հեռախոսն անձայն։ Ժպտա՛ և ամուր սեղմի՛ր ձեռքը։", "В тот день: приди на 10 минут раньше, опрятно одетым, телефон на беззвучном. Улыбнись и крепко пожми руку."),
    t("Answer with your STAR stories, and at the end ask one or two questions of your own about the job.", "Պատասխանի՛ր STAR պատմություններով, իսկ վերջում աշխատանքի մասին տուր մեկ-երկու սեփական հարց։", "Отвечай историями по STAR, а в конце задай один-два своих вопроса о работе."),
    t("Within a day, send a short thank-you message. Whatever the result, each interview makes the next one easier.", "Մեկ օրվա ընթացքում ուղարկի՛ր կարճ շնորհակալական հաղորդագրություն։ Ինչ էլ լինի արդյունքը, ամեն հարցազրույց հաջորդը հեշտացնում է։", "В течение дня отправь короткое письмо с благодарностью. Каким бы ни был результат, каждое собеседование облегчает следующее."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const wall = <Desk y={196} wall="#eef2f6" top="#b9a58a" />;
    if (i === 0) return (
      <g><Desk y={174} wall="#eef2f6" />
        <Shadow x={118} y={186} r={110} /><Block x={26} y={30} w={184} h={126} rx={8} color="#2b3442" /><rect x={33} y={37} width={170} height={110} rx={2} fill="#fff" /><rect x={33} y={37} width={170} height={20} fill="#2f6fd0" /><circle cx={45} cy={47} r={5.5} fill="#fff" />
        <Block x={42} y={65} w={74} h={48} color="#8fb8d8" /><path d="M50,113 V82 H76 V113 M82,113 V72 H106 V113" fill="#5b7c9c" /><g fill="#94a3b8">{[68, 78, 88, 98].map((y) => <rect key={y} x={126} y={y} width={66 - (y % 4) * 8} height={5} rx={2} />)}</g><rect x={42} y={122} width={150} height={5} rx={2} fill="#cbd5e1" /><rect x={42} y={132} width={120} height={5} rx={2} fill="#cbd5e1" />
        <Lit d="M10,156 H226 L238,172 H-2 Z" c="#a8b4c2" lit="bar" /><path d="M24,161 H212 M20,166 H216" stroke="#64748b" strokeWidth="2.4" strokeDasharray="8 3" />
        <Lens x={lerp(152, 84, k)} y={lerp(122, 88, k)} r={25} />
        <Tx x={272} y={74} s={t("what do|they do?||who are|the clients?", "ինչո՞վ են|զբաղվում||ովքե՞ր են|հաճախորդները", "чем они|занимаются?||кто|клиенты?")} lang={lang} size={9.8} />
      </g>
    );
    if (i === 1) {
      const rows = [t("Contacts", "Կոնտակտներ", "Контакты"), t("Education", "Կրթություն", "Образование"), t("Projects & experience", "Նախագծեր և փորձ", "Проекты и опыт"), t("Skills & languages", "Հմտություններ և լեզուներ", "Навыки и языки")];
      return (
        <g><Desk y={0} />
          <rect x={65} y={14} width={160} height={202} fill="#0f172a" opacity="0.22" /><rect x={60} y={8} width={160} height={202} fill="#fffefb" /><rect x={60} y={8} width={160} height={42} fill="#e4ecf6" />
          <clipPath id="howto-cv"><rect x={70} y={13} width={32} height={32} rx={3} /></clipPath><g clipPath="url(#howto-cv)"><rect x={70} y={13} width={32} height={32} fill="#a9c4d8" /><Front x={86} y={86} h={66} legs={false} shirt="#334155" mood="smile" /></g><rect x={112} y={21} width={82} height={7} rx={3} fill="#475569" /><rect x={112} y={34} width={56} height={4} rx={2} fill="#94a3b8" />
          {rows.map((r, j) => <g key={j} opacity={part(k, j * 0.24, j * 0.24 + 0.2)}><Tx x={70} y={68 + j * 36} s={r} lang={lang} size={10} anchor="start" fill="#1d4ed8" /><rect x={70} y={74 + j * 36} width={138} height={4} rx={2} fill="#cbd5e1" /><rect x={70} y={82 + j * 36} width={108 + (j % 2) * 18} height={4} rx={2} fill="#dbe2ea" /></g>)}
          <Pill x={272} y={44} s={t("1 page", "1 էջ", "1 страница")} lang={lang} w={66} size={12} />
        </g>
      );
    }
    if (i === 2) {
      const star = [{ l: "S", s: t("Situation", "Իրավիճակ", "Ситуация") }, { l: "T", s: t("Task", "Խնդիր", "Задача") }, { l: "A", s: t("Action", "Գործողություն", "Действие") }, { l: "R", s: t("Result", "Արդյունք", "Результат") }];
      const pts = Array.from({ length: 10 }, (_, j) => { const a = (j * Math.PI) / 5 - Math.PI / 2, r = j % 2 ? 17 : 35; return `${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(" L");
      return (
        <g><rect width={320} height={220} fill="#2b3a5c" /><rect width={320} height={220} fill="url(#lit-face)" opacity="0.4" /><path d="M42,112 H278" stroke="#fde68a" strokeWidth="2" strokeDasharray="5 5" opacity="0.6" />
          {star.map((q, j) => { const f = part(p, j * 0.15, j * 0.15 + 0.18); return <g key={j} opacity={f}><g transform={`translate(${42 + j * 78.6},108) scale(${0.6 + 0.4 * f})`}><Lit d={`M${pts} Z`} c="#f2b63c" stroke="#a8712a" /><text y={9} textAnchor="middle" fontSize="23" fontWeight="900" fill="#5b3208">{q.l}</text></g><Tx x={42 + j * 78.6} y={164} s={q.s} lang={lang} size={11} fill="#fff" /></g>; })}
        </g>
      );
    }
    const kid = { u: 1.42, shirt: "#e8eef5", pants: "#2b3a5c", long: true }, boss = { u: 1.52, shirt: "#3b4a63", pants: "#2b3442", hair: "#8a5a34", long: true };
    if (i === 3) {
      const go = part(p, 0, 0.5), meet = part(p, 0.42, 0.56), shake = p > 0.56 ? wob(p * 1, 6) * 3 * (1 - part(p, 0.88, 1)) : 0, x = lerp(28, 126, go);
      return (
        <g>{wall}<Block x={232} y={34} w={70} h={164} color="#9a7048" stroke="#6b4526" /><Ball x={242} y={122} r={4} color="#d9b04a" />
          <Dial x={84} y={26} r={19} f={5 / 6} c="#cfe0f5" /><Tx x={84} y={59} s={t("10 min early", "10 րոպե շուտ", "на 10 мин раньше")} lang={lang} size={12} />
          <Shadow x={204} y={206} r={24} /><Side {...boss} hip={[204, 132]} dir={-1} lean={3} feet={[[210, 200], [198, 200]]} hands={[[lerp(200, 170, meet), lerp(130, 126, meet) + shake], null]} />
          {go < 1 ? <Walk x={x} y={206} h={142} far={go * 98} {...kid} hands={meet ? [[x + lerp(6, 28, meet), lerp(134, 126, meet)], null] : undefined} /> : <g><Shadow x={126} y={206} r={24} /><Side {...kid} hip={[126, 136]} lean={3} feet={[[120, 200], [133, 200]]} hands={[[156, 126 + shake], null]} /></g>}
        </g>
      );
    }
    if (i === 4) {
      const mine = p >= 0.5;
      return (
        <g>{wall}
          {[[38, 1], [282, -1]].map(([x, d]) => <g key={x}><Block x={x - 4 - d * 16} y={106} w={8} h={98} color="#475569" lit="rod" /><Block x={x - 20} y={164} w={46} h={7} rx={3} color="#475569" /></g>)}
          <Side {...kid} hip={[46, 158]} lean={3} feet={[[84, 200], [80, 200]]} hands={[[98, 134 + wob(p, 2) * 4], [96, 142]]} open={wob(p, 7) > 0} />
          <Side {...boss} hip={[274, 157]} dir={-1} lean={4} feet={[[234, 200], [238, 200]]} hands={[[222, 142], [226, 142]]} />
          <Shadow x={160} y={206} r={80} /><Block x={104} y={148} w={8} h={56} color="#7a5230" lit="rod" /><Block x={208} y={148} w={8} h={56} color="#7a5230" lit="rod" /><Block x={88} y={142} w={144} h={9} rx={2} color="#a9743d" lit="bar" /><path d="M196,139 h28 l5,3 h-38 Z" fill="#fff" stroke="#94a3b8" />
          <Pill x={96} y={34} s={mine ? t("My question:…", "Իմ հարցը․…", "Мой вопрос:…") : t("S · T · A · R", "S · T · A · R", "S · T · A · R")} lang={lang} w={120} size={14} fill={mine ? "#dbeafe" : "#fef3c7"} stroke={mine ? "#2563eb" : "#d97706"} /><path d="M70,50 L66,64 L84,50 Z" fill={mine ? "#dbeafe" : "#fef3c7"} />
        </g>
      );
    }
    const fly = part(p, 0.45, 0.95);
    return (
      <g><Desk y={174} wall="#eef2f6" />
        <Shadow x={78} y={208} r={60} /><Mobile x={78} y={108} w={100}><rect x={-40} y={-56} width={80} height={84} rx={6} fill="#dbeafe" /><Tx x={0} y={-30} s={t("Thank you|for your|time!", "Շնորհա-|կալություն|ժամանակի|համար", "Спасибо|за уделённое|время!")} lang={lang} size={11.5} fill="#1d4ed8" /><Block x={-30} y={42} w={60} h={22} rx={11} color="#2f6fd0" /><path d="M-7,46 L10,53 L-7,60 L-4,53 Z" fill="#fff" /></Mobile>
        {fly > 0 ? <g transform={`translate(${lerp(110, 262, fly)},${lerp(140, 74, fly) - Math.sin(fly * Math.PI) * 34}) rotate(${lerp(-24, 4, fly)})`}><path d="M-26,-12 L30,0 L-26,12 L-16,0 Z" fill="#fff" stroke="#2f6fd0" strokeWidth="1.6" /><path d="M-16,0 H30" stroke="#2f6fd0" strokeWidth="1.4" /></g> : null}
        <Tx x={236} y={150} s={t("within a day", "մեկ օրվա ընթացքում", "в течение дня")} lang={lang} size={12.5} />{fly === 1 ? <Mark x={276} y={36} ok r={15} /> : null}
      </g>
    );
  },
};

/* ---------------- grade 11: dressing for the cold ---------------- */

const FIBRE = [{ c: "#8d9bab", s: t("base:|wool", "հիմնական․|բուրդ", "база:|шерсть") }, { c: "#e8893a", s: t("middle:|fleece", "միջին․|ֆլիս", "средний:|флис") }, { c: "#2f5fb8", s: t("outer:|windproof", "արտաքին․|քամակայուն", "внешний:|от ветра") }];
const Winter = ({ p }: { p: number }) => <g><rect width={320} height={220} fill="#c8dbea" /><path d="M0,132 L54,84 L98,124 L156,70 L226,128 L270,98 L320,130 V170 H0 Z" fill="#a3bccf" /><path d="M156,70 L138,87 L152,84 L160,92 L176,86 Z M54,84 L42,95 L54,93 L66,95 Z" fill="#fff" /><Ground y={166} fill="#f1f6fa" />{Array.from({ length: 26 }, (_, j) => { const f = cyc(p * (j % 2 ? 1 : 2), (j * 0.37) % 1); return <circle key={j} cx={((j * 47) % 320) + Math.sin(f * 6.28 + j) * 6} cy={f * 230 - 6} r={1.5 + (j % 3) * 0.6} fill="#fff" />; })}</g>;
/** Someone wrapped up, sitting or lying: a quilted shape over the body. */
const Quilt = ({ d, lines }: { d: string; lines: string }) => <g><Lit d={d} c="#d9822b" stroke="#96520f" /><path d={lines} stroke="#96520f" strokeWidth="1.6" fill="none" opacity="0.6" /></g>;

const layers: Mech = {
  title: t("Stay warm: layers and hypothermia", "Մնալ տաք․ շերտեր և գերսառեցում", "Как не замёрзнуть: слои и переохлаждение"),
  hint: t("Several thin layers trap more warm air than one thick coat, and you can take one off before you sweat.", "Մի քանի բարակ շերտն ավելի շատ տաք օդ է պահում, քան մեկ հաստ վերարկուն, և կարող ես մեկը հանել, նախքան քրտնելը։", "Несколько тонких слоёв удерживают больше тёплого воздуха, чем одна толстая куртка, и один можно снять, пока не вспотел."),
  caps: [
    t("Base layer, next to the skin: wool or synthetic, which move sweat away. Not cotton: wet cotton stays cold.", "Հիմնական շերտ՝ մաշկին մոտ․ բուրդ կամ սինթետիկա, որոնք քրտինքը հեռացնում են։ Ոչ բամբակ․ թաց բամբակը մնում է սառը։", "Базовый слой, к телу: шерсть или синтетика, которые отводят пот. Не хлопок: мокрый хлопок остаётся холодным."),
    t("Middle layer: a fleece or wool jumper that traps warm air.", "Միջին շերտ՝ ֆլիս կամ բրդյա սվիտեր, որը պահում է տաք օդը։", "Средний слой: флиска или шерстяной свитер, удерживающие тёплый воздух."),
    t("Outer layer: a jacket that stops wind and rain. Add a hat, gloves and warm socks: you lose a lot of heat from your head and hands.", "Արտաքին շերտ՝ քամուց և անձրևից պաշտպանող բաճկոն։ Ավելացրո՛ւ գլխարկ, ձեռնոցներ և տաք գուլպաներ․ գլխից և ձեռքերից շատ ջերմություն ես կորցնում։", "Внешний слой: куртка от ветра и дождя. Добавь шапку, перчатки и тёплые носки: через голову и руки уходит много тепла."),
    t("Watch for hypothermia: shivering, then the \"umbles\": stumbling, mumbling, fumbling and grumbling.", "Հետևի՛ր գերսառեցման նշաններին․ դող, հետո՝ սայթաքում, անհասկանալի խոսք, անճարակ ձեռքեր և դյուրագրգռություն։", "Следи за признаками переохлаждения: дрожь, потом спотыкание, невнятная речь, неловкие руки и раздражительность."),
    t("Help: get them out of the wind, swap wet clothes for dry, wrap them up, put something under them, and give a warm sweet drink if they are fully awake.", "Օգնի՛ր․ հեռացրու քամուց, թաց հագուստը փոխի՛ր չորով, փաթաթի՛ր, տակն ինչ-որ բան դիր և տաք քաղցր ըմպելիք տուր, եթե լիովին արթուն է։", "Помоги: укрой от ветра, смени мокрую одежду на сухую, укутай, подложи что-нибудь снизу и дай тёплое сладкое питьё, если человек в полном сознании."),
    t("Call 112 if they are confused, very sleepy or stop shivering while still cold. Handle them gently.", "Զանգի՛ր 112, եթե շփոթված է, շատ քնկոտ կամ դադարում է դողալ, բայց դեռ սառն է։ Զգույշ վարվի՛ր նրա հետ։", "Звони 112, если человек растерян, очень сонный или перестал дрожать, оставаясь холодным. Обращайся с ним бережно."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    if (i <= 2) {
      const who = (n: number) => <Front x={78} y={210} h={172} kid long shirt={FIBRE[n].c} arms={[13 + n * 2, 13 + n * 2]} mood="calm" />;
      const xs = [186, 226, 266];
      return (
        <g><Winter p={p} />
          {i ? who(i - 1) : null}<g opacity={i ? k : 1}>{who(i)}
            {i === 1 ? <path d="M78,76 V128" stroke="#a85a16" strokeWidth="2" /> : null}
            {i === 2 ? <g><path d="M78,76 V130 M66,112 h8 M82,112 h8" stroke="#16306b" strokeWidth="2.4" /><Lit d="M58,48 C56,20 100,20 98,48 Q78,40 58,48 Z" c="#c2453f" /><Block x={56} y={43} w={44} h={9} rx={4} color="#e58a80" /><Ball x={78} y={22} r={6} color="#f8fafc" />{[[46, 128], [110, 128]].map(([x, y]) => <Lit key={x} d={bone([x, y], [x + (x < 78 ? -1 : 1), y + 10], 6, 5.4)} c="#c2453f" />)}</g> : null}
          </g>
          <rect x={146} y={14} width={166} height={186} rx={10} fill="#fff" opacity="0.94" /><Block x={152} y={30} w={24} h={112} color={SKIN} />
          {FIBRE.slice(0, i + 1).map((q, j) => { const f = j === i ? k : 1; return <g key={j} opacity={f} transform={`translate(${(1 - f) * 20},0)`}><Block x={xs[j]} y={30} w={j === 2 ? 14 : 24} h={112} color={q.c} />{j < 2 ? Array.from({ length: 17 }, (_, m) => <path key={m} d={`M${xs[j] + 3 + ((m * 7) % 13)},${36 + m * 6} q5,${m % 2 ? -5 : 5} 9,0`} stroke="#fff" strokeWidth="1.2" fill="none" opacity="0.55" />) : null}<Tx x={xs[j] + (j === 2 ? 11 : 10)} y={j === 1 ? 182 : 157} s={q.s} lang={lang} size={9} /></g>; })}
          {Array.from({ length: 4 }, (_, j) => { const f = cyc(p, j / 4); return <Drop key={j} x={178 + f * (i === 0 ? 40 : i === 1 ? 78 : 112)} y={48 + j * 28} s={3.2} fill="#38a3dd" />; })}
          {i === 2 ? [0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <path key={j} d={`M${312 - f * 16},${52 + j * 36} h-12 l4,-4 m-4,4 l4,4`} stroke="#0369a1" strokeWidth="2.4" fill="none" opacity={Math.sin(f * Math.PI)} />; }) : null}
          {i === 0 ? <g><Pill x={270} y={70} s={t("cotton", "բամբակ", "хлопок")} lang={lang} w={66} size={11.5} /><Mark x={270} y={98} ok={false} r={12} /></g> : null}
        </g>
      );
    }
    if (i === 3) return (
      <g><Winter p={p} />
        <g transform={`rotate(${wob(p, 1) * 3} 86 208) translate(${wob(p, 16) * 1.3},0)`}><Kid x={86} y={208} s={2.9} shirt="#7b8a9b" long skin="#e6cbbb" mood="worry" hands={[[98, 126], [74, 132]]} /></g>
        <Tx x={86} y={28} s={t("35 °C or below", "35 °C և ցածր", "35 °C и ниже")} lang={lang} size={14} fill={RED} w={900} />
        {[t("stumbles", "սայթաքում է", "спотыкается"), t("mumbles", "խոսքը խառն է", "бормочет"), t("fumbles", "ձեռքերը չեն լսում", "руки не слушаются"), t("grumbles", "դյուրագրգիռ է", "ворчит")].map((s, j) => <g key={j} opacity={part(k, j * 0.24, j * 0.24 + 0.2)}><Pill x={238} y={60 + j * 38} s={s} lang={lang} w={126} size={11} fill="#e0f2fe" stroke="#0284c7" color="#075985" /></g>)}
      </g>
    );
    if (i === 4) return (
      <g><Winter p={p} /><path d="M10,204 L150,18 L310,204 Z" fill="#c2622a" /><path d="M10,204 L150,18 L310,204 Z" fill="url(#lit-face)" /><path d="M44,204 L150,54 L276,204 Z" fill="#f1d9b0" /><path d="M150,18 V54" stroke="#7a3a14" strokeWidth="2.4" />
        <Block x={128} y={196} w={118} h={9} rx={4} color="#5b8f6a" lit="bar" />
        <Side hip={[82, 170]} u={1.22} lean={14} nod={4} feet={[[60, 200], [98, 200]]} toes={0} hands={[[lerp(126, 143, k), 142], [118, 160]]} shirt="#0f766e" long hair="#3b3330" />
        <Side hip={[196, 184]} u={1.16} kid dir={-1} lean={4} feet={[[150, 191], [154, 191]]} hands={[[166, 148], [168, 152]]} shirt="#4f8fe0" long />
        <Quilt d="M186,143 C200,134 218,142 222,166 L224,196 H150 C146,184 156,172 176,170 C170,160 174,150 186,143 Z" lines="M190,146 C200,160 200,180 192,194 M206,146 C214,160 214,180 210,194 M174,172 C176,180 174,188 170,194" />
        <g transform={`translate(${lerp(134, 156, k)},140)`}><Block x={-7} y={-8} w={14} h={16} rx={3} color="#d64545" lit="rod" /><path d="M-7,-4 q-7,4 0,8" stroke="#d64545" strokeWidth="2.4" fill="none" /><Steam x={0} y={-10} p={p} n={3} h={22} w={6} c="#94a3b8" /></g>
        <Pill x={160} y={16} s={t("dry · wrapped · off the ground", "չոր · փաթաթված · գետնից բարձր", "сухо · укутан · не на земле")} lang={lang} size={10.5} />
      </g>
    );
    return (
      <g><Winter p={p} />
        <Block x={26} y={194} w={196} h={9} rx={4} color="#5b8f6a" lit="bar" />
        {[-1, 1].map((s) => <Lit key={s} d={bone([110 + s * 8, 148], [110 + s * 14, 182], 9, 8)} c="#3b4a63" />)}<Front x={110} y={236} h={168} legs={false} trunk={0.84} long shirt="#c2453f" hair="#2f2520" mood="talk" hands={[[96, 160], [124, 80]]} /><g transform="rotate(14 126 82)"><Mobile x={126} y={80} w={10} /></g>
        <Side hip={[108, 182]} u={1.6} kid dir={-1} lean={-90} feet={[[34, 187], [35, 184]]} toes={-90} hands={[[104, 188], [102, 184]]} shut skin="#dfd0c8" />
        <Quilt d="M24,194 C20,176 34,170 60,172 C90,166 126,166 152,170 C162,176 162,190 156,195 Z" lines="M56,173 V194 M84,169 V194 M112,168 V194 M138,169 V194" />
        <Mobile x={262} y={92} w={72} screen="#fee2e2"><text y={-2} textAnchor="middle" fontSize="28" fontWeight="900" fill={RED}>112</text><circle cy={36} r={12} fill="#16a34a" /></Mobile>
        <Tx x={72} y={28} s={t("confused, sleepy,|no longer shivering", "շփոթված, քնկոտ,|այլևս չի դողում", "растерян, сонный,|уже не дрожит")} lang={lang} size={12} fill={RED} />
      </g>
    );
  },
};

/* ---------------- grade 12: compound interest ---------------- */

const fmt = (n: number) => Math.round(n).toLocaleString("en").replace(/,/g, " ");
const yr = (n: number) => t(n ? `year ${n}` : "start", n ? `${n}-${n === 1 ? "ին" : "րդ"} տարի` : "սկիզբ", n ? `${n}-й год` : "старт");
/** A money bar; `top` is the freshly earned part, in gold. */
const Bar = ({ x, base, h, top = 0, c = "#2fa35a", label, val, lang }: { x: number; base: number; h: number; top?: number; c?: string; label: ReturnType<typeof t>; val?: string; lang: "en" | "hy" | "ru" }) => (
  <g><Shadow x={x} y={base + 1} r={34} />
    <Block x={x - 23} y={base - h} w={46} h={h} color={c} lit="rod" />{top > 0 ? <Block x={x - 23} y={base - h} w={46} h={top} color="#f2b63c" lit="rod" /> : null}
    {val ? <text x={x} y={base - h - 7} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>{val}</text> : null}<Tx x={x} y={base + 17} s={label} lang={lang} size={11.5} />
  </g>
);

const compound: Mech = {
  title: t("How money grows on its own", "Ինչպես է գումարն ինքն իրեն աճում", "Как деньги растут сами"),
  hint: t("Compound interest means you earn interest on your interest. Time does most of the work, so starting early matters more than starting big.", "Բարդ տոկոսը նշանակում է, որ տոկոս ես ստանում նաև տոկոսիցդ։ Աշխատանքի մեծ մասը ժամանակն է անում, ուստի շուտ սկսելն ավելի կարևոր է, քան մեծ գումարով սկսելը։", "Сложный процент — это когда проценты начисляются и на проценты. Основную работу делает время, поэтому начать рано важнее, чем начать с большой суммы."),
  caps: [
    t("You put 100,000 dram in a savings account that pays 10% a year.", "100 000 դրամ ես դնում խնայողական հաշվին, որը տարեկան 10% է վճարում։", "Ты кладёшь 100 000 драмов на сберегательный счёт под 10% годовых."),
    t("After one year the bank adds 10% of 100,000: that's 10,000 dram of interest. Now you have 110,000.", "Մեկ տարի անց բանկն ավելացնում է 100 000-ի 10%-ը՝ 10 000 դրամ տոկոս։ Հիմա ունես 110 000։", "Через год банк добавляет 10% от 100 000 — это 10 000 драмов процентов. Теперь у тебя 110 000."),
    t("In year two you earn 10% of 110,000: 11,000. The extra 1,000 is interest on your interest. That's compounding.", "Երկրորդ տարում ստանում ես 110 000-ի 10%-ը՝ 11 000։ Լրացուցիչ 1000-ը տոկոսի տոկոսն է։ Սա է բարդ տոկոսը։", "Во второй год ты получаешь 10% от 110 000 — 11 000. Дополнительная 1000 — это проценты на проценты. Это и есть сложный процент."),
    t("Over 20 years the gap becomes huge: about 300,000 with simple interest, but about 673,000 with compound interest.", "20 տարում տարբերությունը հսկայական է դառնում․ պարզ տոկոսով մոտ 300 000, իսկ բարդ տոկոսով՝ մոտ 673 000։", "За 20 лет разница становится огромной: около 300 000 при простых процентах и около 673 000 при сложных."),
    t("A quick trick, the rule of 72: divide 72 by the rate to find how many years it takes to double. 72 ÷ 10 ≈ 7 years.", "Արագ հնարք՝ 72-ի կանոնը․ 72-ը բաժանի՛ր տոկոսադրույքի վրա, և կիմանաս, թե քանի տարում գումարը կկրկնապատկվի։ 72 ÷ 10 ≈ 7 տարի։", "Быстрый приём — правило 72: раздели 72 на ставку и узнаешь, за сколько лет сумма удвоится. 72 ÷ 10 ≈ 7 лет."),
    t("It works against you too. A 100,000 credit card debt at 24% a year grows to about 191,000 in 3 years if you don't pay.", "Այն աշխատում է նաև քո դեմ։ Տարեկան 24%-ով 100 000 դրամ վարկային քարտի պարտքը 3 տարում մոտ 191 000 է դառնում, եթե չվճարես։", "Это работает и против тебя. Долг 100 000 по кредитной карте под 24% годовых через 3 года без выплат вырастает примерно до 191 000."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const bg = <g><rect width={320} height={220} fill="#e9f5ec" /><rect y={176} width={320} height={44} fill="#cfe3d4" /></g>;
    if (i === 0) return (
      <g><Desk y={160} wall="#e9f5ec" />
        <Shadow x={92} y={178} r={90} /><Block x={14} y={166} w={156} h={10} color="#8fa0b3" lit="bar" /><Block x={22} y={158} w={140} h={9} color="#a9b8c8" lit="bar" />
        <rect x={34} y={84} width={116} height={74} fill="#5b6b7c" /><Block x={77} y={106} w={30} h={52} rx={2} color="#334155" />{[32, 58, 112, 138].map((x) => <g key={x}><Block x={x} y={88} w={14} h={66} color="#e2e8f0" lit="rod" /><Block x={x - 2} y={84} w={18} h={5} color="#cbd5e1" /><Block x={x - 2} y={153} w={18} h={5} color="#cbd5e1" /></g>)}
        <Block x={22} y={72} w={140} h={12} color="#cbd5e1" lit="bar" /><Lit d="M16,72 L92,30 L168,72 Z" c="#a9b8c8" stroke="#64748b" /><Coin x={92} y={57} r={11} />
        {Array.from({ length: 5 }, (_, j) => { const f = part(p, 0.05 + j * 0.11, 0.3 + j * 0.11); return f < 1 ? <Coin key={j} x={lerp(242, 92, f)} y={lerp(152 - (4 - j) * 5, 130, f) - Math.sin(f * Math.PI) * 60} r={13} /> : null; })}
        <Pill x={160} y={202} s={t("100 000 ֏ · 10% a year", "100 000 ֏ · տարեկան 10%", "100 000 ֏ · 10% в год")} lang={lang} size={14} fill="#dcfce7" stroke={GREEN} color="#166534" />
      </g>
    );
    if (i === 1 || i === 2) {
      const vals = [100000, 110000, 121000];
      return (
        <g>{bg}
          {vals.slice(0, i + 1).map((v, j) => { const grow = j === i ? k : 1, gain = j ? (v - vals[j - 1]) * grow : 0; return <Bar key={j} x={62 + j * 98} base={180} h={((j ? vals[j - 1] : v) + gain) * 0.001} top={gain * 0.001} label={yr(j)} val={fmt((j ? vals[j - 1] : v) + gain)} lang={lang} />; })}
          <Pill x={160} y={24} s={i === 1 ? t("+10 000 interest", "+10 000 տոկոս", "+10 000 проценты") : t("+11 000: interest on interest!", "+11 000․ տոկոսի տոկոս", "+11 000: проценты на проценты!")} lang={lang} size={13} fill="#fef3c7" stroke="#d97706" color="#92400e" />
        </g>
      );
    }
    if (i === 3) {
      const X = (y: number) => 36 + y * 13, Y = (v: number) => 180 - v * 0.00022, end = Math.max(0.1, k * 20);
      const line = (f: (y: number) => number) => Array.from({ length: 41 }, (_, j) => `${X((j / 40) * end)},${Y(f((j / 40) * end))}`).join(" L");
      const comp = line((y) => 100000 * 1.1 ** y), simple = line((y) => 100000 + 10000 * y);
      return (
        <g><rect width={320} height={220} fill="#f4faf5" />
          {[1, 2, 3, 4, 5, 6, 7].map((m) => <path key={m} d={`M36,${Y(m * 1e5)} H296`} stroke="#d5e5d9" />)}<path d="M36,18 V180 H300" stroke="#64748b" strokeWidth="2" fill="none" />
          <path d={`M${X(0)},180 L${comp} L${X(end)},180 Z`} fill={GREEN} opacity="0.2" /><path d={`M${X(0)},180 L${simple} L${X(end)},180 Z`} fill="#64748b" opacity="0.25" />
          <path d={`M${simple}`} fill="none" stroke="#64748b" strokeWidth="4" strokeLinecap="round" /><path d={`M${comp}`} fill="none" stroke={GREEN} strokeWidth="5" strokeLinecap="round" /><Ball x={X(end)} y={Y(100000 * 1.1 ** end)} r={5.5} color={GREEN} /><Ball x={X(end)} y={Y(100000 + 10000 * end)} r={5} color="#64748b" />
          {k > 0.95 ? <g><Pill x={232} y={148} s={t("simple: 300 000", "պարզ՝ 300 000", "простой: 300 000")} lang={lang} size={11.5} /><Pill x={186} y={34} s={t("compound: 672 750", "բարդ՝ 672 750", "сложный: 672 750")} lang={lang} size={12.5} fill="#dcfce7" stroke={GREEN} color="#166534" /></g> : null}
          <Tx x={166} y={202} s={t("years 0 → 20", "տարիներ 0 → 20", "годы 0 → 20")} lang={lang} size={12} />
        </g>
      );
    }
    if (i === 4) return (
      <g><Desk y={170} wall="#e9f5ec" />
        <text x={160} y={46} textAnchor="middle" fontSize="33" fontWeight="900" fill="#166534">72 ÷ 10 ≈ 7</text><Tx x={160} y={68} s={t("years to double", "տարի՝ կրկնապատկվելու համար", "лет до удвоения")} lang={lang} size={13} />
        <Pile x={66} y={186} n={7} w={22} /><Arrow d="M104,150 H186" c={GREEN} w={4} dash={false} /><Dial x={144} y={114} r={20} f={p} c="#bfe8cb" />
        <Pile x={228} y={186} n={7} w={22} /><g opacity={k} transform={`translate(0,${(1 - k) * -30})`}><Pile x={276} y={186} n={7} w={22} /></g>
        <Tx x={66} y={211} s={t("100 000", "100 000", "100 000")} lang={lang} size={13} fill="#fff" /><Tx x={252} y={211} s={t("200 000", "200 000", "200 000")} lang={lang} size={13} fill="#fff" />
      </g>
    );
    return (
      <g><rect width={320} height={220} fill="#fdecec" /><rect y={176} width={320} height={44} fill="#f3d3d3" />
        {[100000, 124000, 153760, 190662].map((v, j) => { const f = j ? part(p, j * 0.2 - 0.14, j * 0.2 + 0.06) : 1, was = v / 1.24, gain = j ? (v - was) * f : 0; return f > 0 ? <Bar key={j} x={44 + j * 77} base={180} h={((j ? was : v) + gain) * 0.00064} top={gain * 0.00064} c={RED} label={yr(j)} val={fmt((j ? was : v) + gain)} lang={lang} /> : null; })}
        <Pill x={108} y={24} s={t("debt at 24% a year", "պարտք՝ տարեկան 24%", "долг под 24% годовых")} lang={lang} size={12.5} fill="#fee2e2" stroke={RED} color={RED} />
      </g>
    );
  },
};

/* ---------------- grade 12: changing a car tyre ---------------- */

/** A road wheel around 0, 0; `flat` squashes it on the ground. */
const CarWheel = ({ r = 22, flat, spare }: { r?: number; flat?: boolean; spare?: boolean }) => {
  const q = r * 0.62;
  return (
    <g>
      <Lit d={flat ? `M${-r * 0.8},${r * 0.84} C${-r * 1.25},${r * 0.5} ${-r * 1.02},${-r} 0,${-r} C${r * 1.02},${-r} ${r * 1.25},${r * 0.5} ${r * 0.8},${r * 0.84} Z` : `M${-r},0 A${r},${r} 0 1 1 ${r},0 A${r},${r} 0 1 1 ${-r},0 Z`} c="#2a2f38" stroke="#0b0d12" />
      <circle r={q + r * 0.05} fill="#0b0d12" /><circle r={q} fill={spare ? "#4b5563" : "#b9c4cf"} /><circle r={q} fill="url(#lit-face)" />
      {[0, 1, 2, 3, 4].map((j) => <ellipse key={j} cx={0} cy={-q * 0.76} rx={spare ? q * 0.1 : q * 0.24} ry={q * 0.13} fill="#1b1f27" transform={`rotate(${36 + j * 72})`} />)}
      <circle r={q * 0.2} fill={spare ? "#1f2937" : "#64748b"} /><circle r={q} fill="none" stroke="#f1f5f9" strokeWidth={r * 0.04} opacity="0.7" />
    </g>
  );
};
/** A car on the road at y = 178, facing right; `a` tips it about the front wheel: below 0 the rear sags, above 0 it is jacked up. */
const CarSide = ({ a = 0, flat, on }: { a?: number; flat?: boolean; on?: boolean }) => (
  <g transform={`rotate(${a} 240 156)`}>
    <Lit d="M24,150 C20,128 24,112 38,108 L66,104 C82,84 98,74 122,72 H176 C200,72 214,84 234,102 L280,110 C298,114 304,126 302,150 L296,158 H28 Z" c="#2f6fd0" stroke="#173c7a" />
    <path d="M80,103 C92,88 104,80 124,79 H146 V103 Z M153,79 H176 C194,80 204,88 220,103 H153 Z" fill="#1f3448" /><path d="M94,103 L112,80 H124 L104,103 Z M166,103 L182,80 L190,82 L176,103 Z" fill="#fff" opacity="0.22" />
    <path d="M149.5,78 V152 M79,106 C78,126 84,140 104,152 M224,106 C222,124 216,140 206,152" stroke="#173c7a" strokeWidth="1.4" fill="none" /><path d="M30,120 H298" stroke="#fff" strokeWidth="1.6" opacity="0.35" /><Block x={128} y={114} w={14} h={3.6} rx={1.6} color="#cbd5e1" /><Block x={200} y={114} w={14} h={3.6} rx={1.6} color="#cbd5e1" /><path d="M108,154 H216" stroke="#12305f" strokeWidth="6" />
    <Lit d="M284,116 L298,121 V131 L282,127 Z" c="#f3f7fb" stroke="#94a3b8" /><Block x={25} y={114} w={9} h={15} rx={3} color="#b3261e" />
    {[[290, 124], [30, 122]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={4.4} fill={on ? "#ff9d1c" : "#c77a2a"} />{on ? <circle cx={x} cy={y} r={17} fill="url(#mat-glow-warm)" /> : null}</g>)}
    {[86, 240].map((x) => <g key={x} transform={`translate(${x},156)`}><path d="M-28,2 A28,28 0 0 1 28,2 Z" fill="#0d1420" /><CarWheel flat={flat && x === 86} spare={!flat && x === 86} /></g>)}
  </g>
);
const nutAt = (j: number, r = 24): Pt => [Math.sin((j * 2 * Math.PI) / 5) * r, -Math.cos((j * 2 * Math.PI) / 5) * r];
const Nut = ({ x, y, a = 0 }: { x: number; y: number; a?: number }) => <g transform={`translate(${x},${y}) rotate(${a})`}><Lit d="M7,0 L3.5,6 H-3.5 L-7,0 L-3.5,-6 H3.5 Z" c="#aeb9c5" stroke="#475569" /><circle r={3} fill="#475569" /></g>;
/** The wheel arch close up, wheel centre at (122, 112); `up` is how far it hangs above the road. */
const Arch = ({ up, children }: { up: number; children?: ReactNode }) => (
  <g><rect width={320} height={220} fill="#c9d6e0" /><rect y={184} width={320} height={36} fill="#7c8791" /><path d="M0,190 H320" stroke="#fff" strokeWidth="1.5" opacity="0.25" /><Shadow x={122} y={190} r={80} />
    <g transform={`translate(0,${-up})`}><Lit d="M-6,-20 H238 V136 H212 C216,60 180,18 122,18 C64,18 28,60 32,136 H-6 Z" c="#2f6fd0" stroke="#173c7a" /><path d="M32,136 C28,60 64,18 122,18 C180,18 216,60 212,136 Z" fill="#141b26" />
      <g transform="translate(122,112)"><circle r={42} fill="#7b8794" /><circle r={42} fill="url(#mat-metal)" opacity="0.8" /><circle r={33} fill="#59636f" /><circle r={10} fill="#94a3b8" />{[0, 1, 2, 3, 4].map((j) => { const [x, y] = nutAt(j); return <circle key={j} cx={x} cy={y} r={3.4} fill="#dbe3ea" stroke="#334155" />; })}{children}</g></g>
  </g>
);
/** A wheel wrench on a nut; the arm points right at 0 degrees. */
const Wrench = ({ x, y, a, hand }: { x: number; y: number; a: number; hand?: boolean }) => <g transform={`translate(${x},${y}) rotate(${a})`}><Block x={0} y={-4.5} w={94} h={9} rx={4} color="#7b8794" lit="bar" /><Ball x={0} y={0} r={11} color="#64748b" /><circle r={5} fill="#1f2937" />{hand ? <Grip x={80} y={0} s={0.95} arm={80} /> : null}</g>;

const tyre: Mech = {
  title: t("Changing a flat tyre", "Ինչպես փոխել պայթած անվադողը", "Как заменить спущенное колесо"),
  hint: t("Everything you need is usually under the boot floor: the spare wheel, a jack and a wheel wrench. The car's manual shows where to put the jack.", "Անհրաժեշտ ամեն ինչ սովորաբար բեռնախցիկի հատակի տակ է՝ պահեստային անիվը, դոմկրատը և անիվի բանալին։ Մեքենայի ձեռնարկը ցույց է տալիս, թե որտեղ դնել դոմկրատը։", "Всё нужное обычно лежит под полом багажника: запасное колесо, домкрат и баллонный ключ. В руководстве к машине показано, куда ставить домкрат."),
  caps: [
    t("Pull over somewhere flat and safe, far from traffic. Hazard lights on, handbrake on, reflective vest on, warning triangle behind the car, passengers out and away from the road.", "Կանգնի՛ր հարթ և անվտանգ տեղում՝ երթևեկությունից հեռու։ Միացրո՛ւ վթարային լույսերը, ձգի՛ր ձեռքի արգելակը, հագի՛ր լուսանդրադարձ բաճկոնակը, վթարային եռանկյունին դիր մեքենայի ետևում, ուղևորներին դուրս բեր և հեռացրու ճանապարհից։", "Остановись на ровном и безопасном месте подальше от потока. Включи аварийку, поставь на ручник, надень светоотражающий жилет, выставь знак аварийной остановки, высади пассажиров подальше от дороги."),
    t("While the wheel is still on the ground, loosen each nut about half a turn, turning the wrench to the left.", "Քանի դեռ անիվը գետնին է, յուրաքանչյուր պտուտակ թուլացրու մոտ կես պտույտ՝ բանալին պտտելով ձախ։", "Пока колесо стоит на земле, ослабь каждую гайку примерно на пол-оборота, поворачивая ключ влево."),
    t("Place the jack under the jacking point shown in the manual and lift until the flat tyre is just off the ground. Never put any part of your body under a car on a jack.", "Դոմկրատը դիր ձեռնարկում նշված կետի տակ և բարձրացրու, մինչև պայթած անվադողը մի փոքր կտրվի գետնից։ Երբեք մարմնիդ որևէ մասը մի՛ մտցրու դոմկրատի վրա բարձրացված մեքենայի տակ։", "Поставь домкрат под точку, указанную в руководстве, и поднимай, пока спущенное колесо чуть не оторвётся от земли. Никогда не засовывай никакую часть тела под машину на домкрате."),
    t("Take the nuts off, keep them together, pull the wheel off and fit the spare onto the bolts.", "Հանի՛ր պտուտակները, պահի՛ր դրանք միասին, հանի՛ր անիվը և պահեստայինը տեղադրի՛ր հեղույսների վրա։", "Открути гайки, сложи их вместе, сними колесо и надень запаску на шпильки."),
    t("Screw the nuts on by hand, then tighten them a little in a star pattern so the wheel sits straight. Lower the car.", "Պտուտակները ձեռքով պտտի՛ր, հետո մի քիչ ձգի՛ր աստղաձև հերթականությամբ, որ անիվն ուղիղ նստի։ Իջեցրո՛ւ մեքենան։", "Наживи гайки рукой, потом слегка затяни их крест-накрест («звёздочкой»), чтобы колесо село ровно. Опусти машину."),
    t("With the wheel on the ground, tighten every nut firmly in the same star pattern. Check the spare's pressure and drive gently to a tyre shop.", "Երբ անիվը գետնին է, յուրաքանչյուր պտուտակ ամուր ձգի՛ր նույն աստղաձև հերթականությամբ։ Ստուգի՛ր պահեստայինի ճնշումը և զգույշ քշի՛ր մինչև վուլկանացման արհեստանոց։", "Когда колесо на земле, крепко затяни все гайки в том же порядке «звёздочкой». Проверь давление в запаске и аккуратно доедь до шиномонтажа."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    const road = <g><Sky /><Ground y={148} /><rect y={166} width={320} height={54} fill="#7c8791" /><path d="M0,206 H320" stroke="#fff" strokeWidth="4" strokeDasharray="34 22" /><path d="M0,169 H320" stroke="#e8edf2" strokeWidth="2" /></g>;
    const vest = (x: number, y: number, s: number, reach?: number) => <g><Kid x={x} y={y} s={s} shirt="#c8e629" long hands={reach === undefined ? undefined : [[x - 24 * reach - 8, y - 30], null]} /><path d={`M${x - 5 * s},${y - 28 * s} H${x + 5 * s}`} stroke="#f8fafc" strokeWidth={s * 1.6} /></g>;
    if (i === 0) return (
      <g>{road}
        {vest(290, 158, 1.35)}
        <g transform="translate(94,52) scale(0.7)"><Shadow x={164} y={180} r={150} /><CarSide a={-1.4} flat on={(p * 4) % 1 < 0.5} /></g>
        {vest(66, 184, 1.8, k)}<Shadow x={24} y={184} r={18} />
        <g transform={`translate(${lerp(40, 24, k)},${lerp(158, 184, k)})`}><path d="M-13,0 L0,-23 L13,0 Z" fill="#fff" stroke="#d92d20" strokeWidth="5" strokeLinejoin="round" /><path d="M-15,2 H15" stroke="#334155" strokeWidth="2.4" /></g>
        <Tx x={160} y={24} s={t("hazards · handbrake|vest · triangle", "վթարային լույսեր · արգելակ|բաճկոնակ · եռանկյունի", "аварийка · ручник|жилет · знак")} lang={lang} size={13} />
      </g>
    );
    if (i === 1) {
      const a = lerp(115, -65, k), [x, y] = nutAt(0);
      return (
        <g><Arch up={0}><CarWheel r={78} flat />{[0, 1, 2, 3, 4].map((j) => { const [u, v] = nutAt(j); return <Nut key={j} x={u} y={v} a={j ? 0 : a} />; })}</Arch>
          <Wrench x={122 + x} y={112 + y} a={a} hand />
          <Arrow d="M248,150 C268,108 254,62 222,38" c={RED} w={3.6} />
          <Pill x={248} y={204} s={t("½ turn to the left", "½ պտույտ ձախ", "½ оборота влево")} lang={lang} size={12} />
        </g>
      );
    }
    if (i === 2) {
      const a = lerp(-1.4, 3.2, k), top = 157 - Math.sin((a * Math.PI) / 180) * 122, m = (top + 180) / 2;
      return (
        <g>{road}<Shadow x={164} y={180} r={150} />
          <g stroke="#b3261e" strokeWidth="4" strokeLinecap="round"><path d={`M118,${top + 4} L104,${m} L118,176 M118,${top + 4} L132,${m} L118,176`} fill="none" /></g><path d={`M98,${m} H160`} stroke="#475569" strokeWidth="3" /><Block x={106} y={175} w={24} h={6} rx={1} color="#334155" /><Block x={110} y={top} w={16} h={5} rx={1} color="#334155" />{[104, 132].map((x) => <Ball key={x} x={x} y={m} r={3.4} color="#64748b" />)}
          <CarSide a={a} flat on={(p * 4) % 1 < 0.5} />
          <Arrow d={`M52,${lerp(172, 158, k)} V${lerp(168, 134, k)}`} c="#fff" w={4} dash={false} />
          <Pill x={78} y={54} s={t("jacking point", "դոմկրատի կետ", "точка под домкрат")} lang={lang} size={11.5} /><Arrow d={`M84,68 C96,100 110,124 117,${top - 5}`} c="#fde047" />
          <Pill x={186} y={22} s={t("never under the car", "երբեք՝ մեքենայի տակ", "никогда не лезь под машину")} lang={lang} size={12} fill="#fee2e2" stroke={RED} color={RED} />
        </g>
      );
    }
    if (i === 3) {
      const off = part(p, 0.26, 0.48), on = part(p, 0.52, 0.78);
      return (
        <g><Arch up={8}>{off < 1 ? <g transform={`translate(${-off * 230},${off * 8})`}><CarWheel r={78} flat /></g> : null}{on > 0 ? <g transform={`translate(${(on - 1) * 230},${(1 - on) * 4})`}><CarWheel r={76} spare /></g> : null}{on === 1 ? [0, 1, 2, 3, 4].map((j) => { const [x, y] = nutAt(j); return <circle key={j} cx={x} cy={y} r={3.4} fill="#dbe3ea" stroke="#334155" />; }) : null}</Arch>
          <Shadow x={272} y={192} r={44} /><Lit d="M230,176 H314 L306,192 H238 Z" c="#b3483d" lit="bar" stroke="#6b231c" />
          {[0, 1, 2, 3, 4].map((j) => { const f = part(p, j * 0.03, j * 0.03 + 0.14), [x, y] = nutAt(j); return <Nut key={j} x={lerp(122 + x, 244 + j * 14, f)} y={lerp(104 + y, 173, f) - Math.sin(f * Math.PI) * 24} a={-f * 540} />; })}
          <g opacity={on}><Pill x={272} y={40} s={t("spare on", "պահեստայինը", "запаска")} lang={lang} size={11} fill="#dcfce7" stroke={GREEN} color="#166534" /></g>
        </g>
      );
    }
    if (i === 4) {
      const star = [0, 2, 4, 1, 3], f = Math.min(1, p / 0.6) * 5, n = Math.min(5, Math.floor(f)), up = 8 * (1 - part(p, 0.64, 0.8)), cur = nutAt(star[Math.min(4, n)]);
      return (
        <g><Arch up={up}><CarWheel r={76} spare />{star.map((j, m) => { const [x, y] = nutAt(j); return <Nut key={j} x={x} y={y} a={m < n ? 60 : m === n ? (f - n) * 60 : 0} />; })}
            <polyline points={star.slice(0, n).map((j) => nutAt(j).join(",")).join(" ")} fill="none" stroke="#f97316" strokeWidth="2.4" strokeDasharray="5 3" />
            {star.slice(0, n).map((j, m) => { const [x, y] = nutAt(j); return <g key={j}><circle cx={x} cy={y} r={8.6} fill="#f97316" stroke="#fff" /><text x={x} y={y + 4.4} textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">{m + 1}</text></g>; })}
          </Arch>
          {n < 5 ? <Wrench x={122 + cur[0]} y={104 + cur[1]} a={-20 + (f - n) * 60} hand /> : <Arrow d="M226,150 V178" c={GREEN} w={4} dash={false} />}
          <Pill x={268} y={26} s={t("star pattern", "աստղաձև", "звёздочкой")} lang={lang} size={11} fill="#ffedd5" stroke="#f97316" color="#c2410c" />
        </g>
      );
    }
    return (
      <g>{road}<Shadow x={164} y={180} r={150} /><CarSide />
        <Mark x={86} y={112} ok r={12} />
        <g transform="translate(272,58)"><circle r={27} fill="url(#mat-metal)" /><circle r={27} fill="none" stroke="#475569" strokeWidth="2" /><circle r={22} fill="#fff" /><path d="M0,-17 A17,17 0 0 1 14.7,-8.5" stroke={GREEN} strokeWidth="5" fill="none" />{Array.from({ length: 7 }, (_, j) => <path key={j} d="M0,-20 V-16" stroke="#475569" strokeWidth="1.4" transform={`rotate(${-120 + j * 40})`} />)}<path d="M0,3 V-16" stroke={RED} strokeWidth="2.6" transform={`rotate(${lerp(-120, 30, k)})`} /><circle r={3.4} fill="#334155" /></g>
        <Tx x={126} y={26} s={t("tighten · check pressure|→ tyre shop", "ձգել · ստուգել ճնշումը|→ արհեստանոց", "затянуть · давление|→ шиномонтаж")} lang={lang} size={13} />
      </g>
    );
  },
};

/* ---------------- grade 12: stopping heavy bleeding ---------------- */

const GLOVE = "#6aaee0", BLOOD = "#b3161b";
const Limb = ({ wound, children }: { wound?: boolean; children?: ReactNode }) => <g><Desk y={0} /><Shadow x={190} y={140} r={170} /><g transform="translate(84,116)"><Forearm />{wound ? <g><path d="M58,-3 Q78,-13 102,-1 Q82,10 58,-3 Z" fill={BLOOD} /><path d="M64,-3 Q80,-8 96,-1 Q80,4 64,-3 Z" fill="#6f0b10" /></g> : null}{children}</g></g>;
const Pad = ({ y = 0, w = 60, soak = 0 }: { y?: number; w?: number; soak?: number }) => <g transform={`translate(80,${y})`}><Block x={-w / 2} y={-17} w={w} h={34} rx={4} color="#f8fafc" stroke="#a9b8c8" />{soak > 0 ? <ellipse rx={w * 0.42 * soak} ry={13 * soak} fill={BLOOD} opacity="0.85" /> : null}<path d={`M${-w / 2 + 5},-12 H${w / 2 - 5} M${-w / 2 + 5},12 H${w / 2 - 5}`} stroke="#cbd5e1" strokeDasharray="3 3" /></g>;
const Press = ({ y }: { y: number }) => <g transform={`translate(80,${y})`}><Hand x={-3} y={-28} rot={176} s={1.3} fill={GLOVE} back arm={90} /><Hand x={5} y={-38} rot={-172} s={1.3} flip fill={GLOVE} back arm={90} /></g>;

const bleeding: Mech = {
  title: t("Stopping heavy bleeding", "Ինչպես կանգնեցնել ուժեղ արյունահոսությունը", "Как остановить сильное кровотечение"),
  hint: t("Firm, direct pressure stops most bleeding. Press hard and don't let go to check.", "Ուղղակի ամուր ճնշումը կանգնեցնում է արյունահոսությունների մեծ մասը։ Սեղմի՛ր ուժեղ և մի՛ բաց թող՝ ստուգելու համար։", "Сильное прямое давление останавливает большинство кровотечений. Дави крепко и не отпускай, чтобы проверить."),
  caps: [
    t("Check that it's safe for you. Put on gloves if there are any, and call 112, or get someone to call. Put the phone on speaker.", "Ստուգի՛ր, որ քեզ համար անվտանգ է։ Ձեռնոցներ հագի՛ր, եթե կան, և զանգի՛ր 112 կամ խնդրի՛ր, որ մեկը զանգի։ Հեռախոսը միացրու բարձրախոսով։", "Убедись, что тебе ничего не угрожает. Надень перчатки, если есть, и позвони 112 или попроси кого-нибудь позвонить. Включи громкую связь."),
    t("Press a clean cloth or pad firmly right on the wound with both hands. Push hard: harder than feels polite.", "Մաքուր կտոր կամ բարձիկ երկու ձեռքով ամուր սեղմի՛ր հենց վերքին։ Սեղմի՛ր ուժեղ, ավելի ուժեղ, քան թվում է։", "Обеими руками крепко прижми чистую ткань или салфетку прямо к ране. Дави сильно — сильнее, чем кажется удобным."),
    t("Blood soaking through? Don't lift the first pad: put another one on top and keep pressing.", "Արյունը ներծծվու՞մ է։ Առաջին բարձիկը մի՛ վերցրու․ վրան ևս մեկը դիր և շարունակի՛ր սեղմել։", "Кровь просачивается? Не снимай первую салфетку: положи сверху ещё одну и продолжай давить."),
    t("Wrap a bandage tightly over the pad to keep up the pressure, but not so tight that the fingers go blue.", "Բարձիկի վրայից վիրակապն ամուր փաթաթի՛ր՝ ճնշումը պահելու համար, բայց ոչ այնքան, որ մատները կապտեն։", "Туго забинтуй поверх салфетки, чтобы сохранить давление, но не так туго, чтобы пальцы посинели."),
    t("Help them lie down and keep them warm. Pale, cold, sweaty skin and fast breathing are signs of shock: tell the dispatcher.", "Օգնի՛ր պառկել և տաք պահի՛ր։ Գունատ, սառը, քրտնած մաշկը և արագ շնչառությունը շոկի նշաններ են․ ասա՛ դիսպետչերին։", "Помоги лечь и укрой. Бледная, холодная, влажная кожа и частое дыхание — признаки шока: скажи диспетчеру."),
    t("Only if bleeding from an arm or leg can't be stopped: a tourniquet high on the limb, tightened until the bleeding stops, if you're trained or the dispatcher tells you. Write down the time.", "Միայն եթե ձեռքի կամ ոտքի արյունահոսությունը հնարավոր չէ կանգնեցնել՝ լարան վերջույթի վերին մասում, ձգված, մինչև արյունահոսությունը դադարի, եթե սովորել ես կամ դիսպետչերն է ասում։ Գրի՛ր ժամը։", "Только если кровотечение из руки или ноги не остановить: жгут высоко на конечности, затянутый до остановки кровотечения, если ты обучен или так говорит диспетчер. Запиши время."),
  ],
  draw: (i, p, lang) => {
    const k = K(p);
    if (i === 0) return (
      <g><Limb wound>{[0, 1, 2].map((j) => { const f = cyc(p * 2, j / 3); return <Drop key={j} x={76 + j * 5} y={8 + f * f * 60} s={4.4} fill={BLOOD} />; })}<path d="M80,4 Q82,12 80,20" stroke={BLOOD} strokeWidth="5" fill="none" /></Limb>
        <ellipse cx={164} cy={190} rx={30} ry={7} fill={BLOOD} /><g transform="translate(74,26)"><Hand x={0} y={16} rot={180} s={1.2} back arm={70} /><clipPath id="howto-glove"><rect x={-40} y={lerp(70, -8, k)} width={80} height={80} /></clipPath><g clipPath="url(#howto-glove)"><Hand x={0} y={16} rot={180} s={1.26} fill={GLOVE} back arm={18} cuff={GLOVE} /></g></g>
        <Tx x={146} y={34} s={t("gloves", "ձեռնոցներ", "перчатки")} lang={lang} size={13} fill="#fff" />
        <Mobile x={274} y={48} w={44} screen="#fee2e2"><text y={0} textAnchor="middle" fontSize="18" fontWeight="900" fill={RED}>112</text><path d="M-9,16 h5 l6,-6 v20 l-6,-6 h-5 Z" fill="#16a34a" />{[0, 1].map((j) => <path key={j} d={`M${6 + j * 5},${14 - j * 3} q${4 + j * 2},${6 + j * 3} 0,${12 + j * 6}`} stroke="#16a34a" strokeWidth="2" fill="none" opacity={wob(p, 3) > j * 0.7 - 0.6 ? 1 : 0.2} />)}</Mobile>
      </g>
    );
    if (i === 1) return <g><Limb wound><Pad y={lerp(-90, 0, k)} soak={part(p, 0.55, 0.9) * 0.5} /><Press y={lerp(-90, 0, k)} /></Limb><Pill x={160} y={196} s={t("press hard", "սեղմի՛ր ուժեղ", "дави сильно")} lang={lang} size={14} fill="#fee2e2" stroke={RED} color={RED} /></g>;
    if (i === 2) return (
      <g><Limb wound><Pad soak={lerp(0.5, 1, part(p, 0, 0.3))} />{p > 0.25 ? <Pad y={lerp(-100, -4, part(p, 0.25, 0.55))} w={68} soak={part(p, 0.8, 1) * 0.25} /> : null}<Press y={p < 0.25 ? lerp(0, -100, part(p, 0.02, 0.25)) : lerp(-104, -4, part(p, 0.25, 0.55))} /></Limb>
        <Mark x={42} y={194} ok={false} r={13} /><Tx x={64} y={199} s={t("don't lift the first pad", "առաջինը մի՛ վերցրու", "первую не снимай")} lang={lang} size={13.5} fill="#fff" anchor="start" />
      </g>
    );
    // wraps run from the wrist side towards the elbow
    const Wraps = (n: number) => Array.from({ length: 8 }, (_, j) => { const f = Math.max(0, Math.min(1, n * 8 - j)), x = 30 + j * 12, h = 15 + j * 1.05; return f > 0 ? <Lit key={j} d={`M${x},${-h} Q${x + 9},${-h - 3} ${x + 18},${-h - 1} L${lerp(x + 18, x + 26, f)},${lerp(-h, h + 1, f)} Q${lerp(x + 9, x + 17, f)},${lerp(-h, h + 3, f)} ${lerp(x, x + 8, f)},${lerp(-h, h, f)} Z`} c="#f3efe4" lit="bar" stroke="#b8ad95" sw={0.9} /> : null; });
    if (i === 3) {
      const x = 48 + k * 88, y = Math.cos(k * 16 * Math.PI) * -24;
      return (
        <g><Limb><Pad y={-4} w={68} soak={0.25} />{Wraps(k)}{k < 1 ? <g transform={`translate(${x},${y})`}><Block x={-9} y={-11} w={18} h={22} rx={3} color="#f3efe4" lit="rod" stroke="#b8ad95" /><Grip x={2} y={-4} rot={160} s={1.05} fill={GLOVE} arm={90} /></g> : <Mark x={-26} y={-44} ok r={12} />}</Limb>
          <Pill x={160} y={196} s={t("firm, fingers stay pink", "ամուր, մատները վարդագույն", "туго, пальцы розовые")} lang={lang} size={13} />
        </g>
      );
    }
    if (i === 4) {
      const f = part(p, 0, 0.45), breath = 1 + 0.045 * wob(p, 2);
      return (
        <g><Desk y={140} wall="#f2ede6" top="#c9b9a2" /><Shadow x={160} y={204} r={150} />
          <Side hip={[150, 186]} u={2} dir={-1} lean={-90} feet={[[57, 192], [58, 189]]} toes={-90} hands={[[144, 194], [142, 190]]} shut skin="#e6d8d0" shirt="#7b8a9b" />
          <g transform={`translate(${(1 - f) * -30},${200 - 200 * breath + (1 - f) * -70})`} opacity={part(p, 0, 0.12)}><Lit d={`M40,202 C36,178 54,172 90,174 C130,${168} 176,164 200,168 C212,176 212,194 206,202 Z`} c="#3f78c9" stroke="#1f4a8a" /><path d="M66,176 V202 M104,173 V202 M142,169 V202 M180,167 V202" stroke="#fff" strokeWidth="3" opacity="0.35" /></g>
          {[0, 1].map((j) => { const q = cyc(p * 2, j / 2); return <path key={j} d={`M${238 + j * 8},${160 - q * 14} q5,-5 0,-10 t0,-10`} stroke="#7b95a8" strokeWidth="2.2" fill="none" opacity={Math.sin(q * Math.PI)} />; })}
          {[[230, 172], [236, 169]].map(([x, y]) => <Drop key={x} x={x} y={y} s={2.4} />)}
          <Mobile x={286} y={92} w={46} screen="#fee2e2"><text y={5} textAnchor="middle" fontSize="18" fontWeight="900" fill={RED}>112</text></Mobile>
          <Tx x={134} y={36} s={t("pale · cold · fast breathing|= shock", "գունատ · սառը · արագ շնչառություն|= շոկ", "бледный · холодный · частое дыхание|= шок")} lang={lang} size={11.5} fill={RED} />
        </g>
      );
    }
    const tight = part(p, 0.2, 0.7), left = 1 - part(p, 0.5, 0.72);
    return (
      <g><Limb>{left > 0 ? [0, 1].map((j) => { const f = cyc(p * 2, j / 2); return <Drop key={j} x={76 + j * 10} y={18 + f * f * 56} s={4 * left} fill={BLOOD} />; }) : null}<Pad y={-4} w={68} soak={1} />
          <Block x={170} y={-31 + tight * 3} w={24} h={62 - tight * 6} rx={3} color="#1f2937" lit="bar" /><path d={`M173,${-28 + tight * 3} V${28 - tight * 3} M191,${-28 + tight * 3} V${28 - tight * 3}`} stroke="#64748b" strokeDasharray="3 2" />
          <g transform={`translate(182,0) rotate(${tight * 540})`}><Block x={-32} y={-4} w={64} h={8} rx={4} color="#f0782a" lit="bar" /></g><Ball x={182} y={0} r={5} color="#475569" /></Limb>
        <g opacity={part(p, 0.7, 0.82)}><g transform="rotate(-4 78 42)"><rect x={34} y={24} width={88} height={34} rx={3} fill="#fff" stroke="#94a3b8" /><text x={78} y={49} textAnchor="middle" fontSize="21" fontWeight="900" fill="#1d4ed8">14:35</text></g></g><Tx x={78} y={16} s={t("write the time", "գրի՛ր ժամը", "запиши время")} lang={lang} size={11.5} fill="#fff" />
        <Dial x={284} y={36} r={25} f={0} c="#fff"><path d="M284,36 L295,33.5" stroke="#334155" strokeWidth="3" strokeLinecap="round" /><path d="M284,36 L275,51.6" stroke="#334155" strokeWidth="2" strokeLinecap="round" /></Dial>
        <Tx x={160} y={196} s={t("only if trained or told by 112", "միայն եթե սովորել ես|կամ 112-ն է ասում", "только если обучен|или велит 112")} lang={lang} size={13} fill="#fff" />
      </g>
    );
  },
};

export const MECHS: Record<string, Mech> = { puncture, factcheck, bread, purify, speech, budget, phishing, interview, layers, compound, tyre, bleeding };
