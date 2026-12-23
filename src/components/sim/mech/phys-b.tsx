"use client";

import { Arrow, clamp, deg, fmt } from "../kit";
import { L, t } from "../labels";
import { Ball, Block, ease, electron, Glow, neutron, Nucleus, Photon, proton, scatter, Shadow, Tag } from "./draw";
import { along, Battery, Box3, Drum, Flow, gas, Lamp, line, Lit, mix, night, puff, TAU, Wire, type Pt } from "./phys-a";
import type { Mech } from "./types";

const lerp = (a: number, b: number, f: number) => a + (b - a) * f;

/* The 47 balls of ²³⁶U in a round drop, sorted from left to right: 27 of them become barium, 17 krypton, 3 fly off as neutrons. */
const sunflower = (n: number, r: number): Pt[] => Array.from({ length: n }, (_, k) => { const d = r * Math.sqrt((k + 0.5) * 1.05); return [d * Math.cos(k * 2.399963), d * Math.sin(k * 2.399963)]; });
const URANIUM = sunflower(47, 5).sort((a, b) => a[0] - b[0]);
const BARIUM = sunflower(27, 5).sort((a, b) => a[0] - b[0]), KRYPTON = sunflower(17, 5).sort((a, b) => a[0] - b[0]);
const FREE = [27, 28, 29];
/** Stretches the drop by s and pinches its neck, keeping the volume. */
const stretched = ([x, y]: Pt, s: number): Pt => [x * (1 + s), (y / (1 + s)) * (1 - 0.6 * Math.max(0, s) * Math.exp(-(((x - 6) / 11) ** 2)))];
const nucleon = (k: number, x: number, y: number, r = 5) => <Ball key={k} x={x} y={y} r={r} color={k % 5 < 2 ? "#e11d48" : "#64748b"} />;

/* ---------------- nuclear fission ---------------- */

const fission: Mech = {
  title: t("Fission of a uranium nucleus", "Ուրանի միջուկի տրոհումը", "Деление ядра урана"),
  caps: [
    t("A slow neutron flies towards a uranium-235 nucleus. It has no charge, so the nucleus does not push it away.", "Դանդաղ նեյտրոնը թռչում է դեպի ուրան-235-ի միջուկը։ Այն լիցք չունի, ուստի միջուկը չի վանում այն։", "Медленный нейтрон летит к ядру урана-235. У него нет заряда, поэтому ядро его не отталкивает."),
    t("The nucleus absorbs the neutron, becomes uranium-236 and starts to wobble and stretch like a drop of liquid.", "Միջուկը կլանում է նեյտրոնը, դառնում ուրան-236 և սկսում է տատանվել ու ձգվել հեղուկի կաթիլի պես։", "Ядро поглощает нейтрон, становится ураном-236 и начинает колебаться и вытягиваться, как капля жидкости."),
    t("The electric repulsion of the protons tears it into two smaller nuclei, for example barium and krypton, and 2–3 new neutrons fly out.", "Պրոտոնների էլեկտրական վանումը այն պատռում է երկու ավելի փոքր միջուկների, օրինակ՝ բարիումի և կրիպտոնի, և դուրս են թռչում 2–3 նոր նեյտրոններ։", "Электрическое отталкивание протонов разрывает его на два ядра поменьше, например барий и криптон, и вылетают 2–3 новых нейтрона."),
    t("The pieces fly apart very fast: about 200 MeV of energy is released, which becomes heat. The new neutrons can split more nuclei: a chain reaction.", "Բեկորները շատ արագ հեռանում են իրարից․ անջատվում է մոտ 200 ՄէՎ էներգիա, որը դառնում է ջերմություն։ Նոր նեյտրոնները կարող են տրոհել այլ միջուկներ․ շղթայական ռեակցիա։", "Осколки разлетаются с огромной скоростью: выделяется около 200 МэВ энергии, которая переходит в тепло. Новые нейтроны могут разделить другие ядра: цепная реакция."),
  ],
  draw: (i, p, lang) => {
    const cx = 150, cy = 112;
    const label = (x: number, y: number, s: string) => <Tag x={x} y={y}>{s}</Tag>;
    if (i === 0) {
      const x = lerp(14, cx - 36, clamp(p / 0.85, 0, 1));
      return (
        <g>
          {URANIUM.slice(0, 46).map(([a, b], k) => nucleon(k, cx + a, cy + b))}
          <line x1={Math.max(8, x - 34)} x2={x - 7} y1={cy} y2={cy} stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 4" />
          {neutron(x, cy, 5)}
          {label(x, cy - 13, "n")}
          {label(cx, cy + 54, "²³⁵U")}
        </g>
      );
    }
    if (i === 1) {
      // the swings grow until the neck appears
      const s = 0.62 * p ** 3 + 0.2 * Math.sin(TAU * 2 * p);
      return (
        <g>
          <Glow x={cx} y={cy} r={62} opacity={0.6 * (1 - p) ** 2} />
          {URANIUM.map((q, k) => { const [a, b] = stretched(q, s); return nucleon(k, cx + a, cy + b); })}
          {label(cx, cy + 58, "²³⁶U")}
        </g>
      );
    }
    // the repulsion speeds the pieces up, then they coast; the lighter one is faster (momentum is conserved)
    const time = i === 2 ? p : 1 + p, go = 42 * (Math.sqrt(1 + (2.2 * time) ** 2) - 1), round = clamp(time * 2, 0, 1);
    const A: Pt = [cx - 24 - go * 0.6, cy - go * 0.12], B: Pt = [cx + 30 + go * 0.92, cy + go * 0.18];
    const dirs: Pt[] = [[-0.3, -1.2], [-0.1, 1.25]];
    const flash = i === 2 ? Math.sin(Math.PI * clamp(p * 1.6, 0, 1)) : 0;
    const target: Pt = [262, 34], hitAt = 0.55, n2: Pt = [cx + 6 + go * 0.93, cy - go * 0.66];
    const hit = i === 3 && p > hitAt;
    return (
      <g>
        {flash > 0 ? <Glow x={cx + 6} y={cy} r={40 + 60 * p} opacity={flash} /> : null}
        {URANIUM.map((q, k) => {
          const f = FREE.indexOf(k), [a, b] = stretched(q, 0.62);
          if (f >= 0) {
            const e: Pt = f === 2 ? n2 : [cx + 6 + dirs[f][0] * go, cy + dirs[f][1] * go];
            return f === 2 && hit ? null : <g key={k}>{neutron(lerp(cx + a, e[0], round), lerp(cy + b, e[1], round), 5)}</g>;
          }
          const [hx, hy] = k < 27 ? BARIUM[k] : KRYPTON[k - 30], [ox, oy] = k < 27 ? A : B;
          return nucleon(k, lerp(cx + a, ox + hx, round), lerp(cy + b, oy + hy, round));
        })}
        {i === 3 ? (
          <g opacity={clamp(p * 6, 0, 1)}>
            {hit ? <Glow x={target[0]} y={target[1]} r={34} opacity={0.9} /> : null}
            {sunflower(24, 3.6).map((q, k) => { const [a, b] = stretched(q, hit ? 0.5 * ((p - hitAt) / (1 - hitAt)) : 0); return nucleon(k, target[0] + a, target[1] + b, 3.6); })}
            {label(target[0] + 34, target[1] + 26, hit ? "²³⁶U" : "²³⁵U")}
          </g>
        ) : null}
        {label(Math.max(20, A[0]), A[1] - 36, "¹⁴¹Ba")}
        {label(B[0], B[1] + 36, "⁹²Kr")}
        {i === 3 ? <Tag x={110} y={24} color="#e11d48">+ 200 {L(t("MeV", "ՄէՎ", "МэВ"), lang)}</Tag> : null}
      </g>
    );
  },
};

/* ---------------- fusion ---------------- */

const fusion: Mech = {
  title: t("Fusion of light nuclei", "Թեթև միջուկների սինթեզը", "Синтез лёгких ядер"),
  caps: [
    t("Deuterium (one proton and one neutron) and tritium (one proton and two neutrons) are both positive, so they push each other away.", "Դեյտերիումը (մեկ պրոտոն և մեկ նեյտրոն) և տրիտիումը (մեկ պրոտոն և երկու նեյտրոն) երկուսն էլ դրական են, ուստի վանում են իրար։", "Дейтерий (протон и нейтрон) и тритий (протон и два нейтрона) оба положительны, поэтому отталкиваются."),
    t("At about a hundred million degrees they move so fast that they come close enough for the strong nuclear force to act.", "Մոտ հարյուր միլիոն աստիճանում նրանք այնքան արագ են շարժվում, որ մոտենում են այնքան, որ սկսում է գործել միջուկային ուժը։", "При температуре около ста миллионов градусов они движутся так быстро, что сближаются настолько, что начинает действовать ядерная сила."),
    t("They fuse into helium-4, a neutron flies out, and 17.6 MeV of energy is released.", "Նրանք միաձուլվում են հելիում-4-ի, դուրս է թռչում նեյտրոն, և անջատվում է 17,6 ՄէՎ էներգիա։", "Они сливаются в гелий-4, вылетает нейтрон и выделяется 17,6 МэВ энергии."),
    t("This is how the Sun and the stars shine. On Earth scientists are building the ITER reactor to get energy from fusion.", "Այսպես են փայլում Արեգակը և աստղերը։ Երկրի վրա գիտնականները կառուցում են ITER ռեակտորը՝ սինթեզից էներգիա ստանալու համար։", "Так светят Солнце и звёзды. На Земле учёные строят реактор ITER, чтобы получать энергию синтеза."),
  ],
  draw: (i, p, lang) => {
    const cy = 108;
    const D = (x: number) => <g>{neutron(x - 6, cy + 4, 9)}{proton(x + 6, cy - 3, 9)}</g>;
    const T = (x: number) => <g>{neutron(x + 8, cy - 7, 9)}{neutron(x + 7, cy + 8, 9)}{proton(x - 5, cy, 9)}</g>;
    if (i <= 1) {
      // slow nuclei turn back before they touch; fast ones get through
      const u = 2 * p - 1, gap = i === 0 ? Math.sqrt(44 * 44 + (96 * u) ** 2) : lerp(106, 15, clamp(p / 0.8, 0, 1) ** 0.8);
      const push = i === 0 ? 1500 / gap : 0;
      return (
        <g>
          {i === 1 ? <>{p > 0.8 ? <Glow x={160} y={cy} r={300 * (p - 0.8)} /> : null}{[-10, 0, 10].map((d) => <g key={d} stroke="#f97316" strokeWidth="2" strokeLinecap="round" opacity={p < 0.8 ? 0.6 : 0}><line x1={Math.max(4, 160 - gap - 54 + Math.abs(d))} x2={160 - gap - 20} y1={cy + d} y2={cy + d} /><line x1={Math.min(316, 160 + gap + 54 - Math.abs(d))} x2={160 + gap + 20} y1={cy + d} y2={cy + d} /></g>)}</> : null}
          {D(160 - gap)}{T(160 + gap)}
          {i === 0 ? <><Arrow x1={160 - gap - 20} y1={cy - 26} x2={160 - gap - 20 - push} y2={cy - 26} color="#e11d48" /><Arrow x1={160 + gap + 20} y1={cy - 26} x2={160 + gap + 20 + push} y2={cy - 26} color="#e11d48" /></> : <Tag x={160} y={36} color="#c2410c">T ≈ 10⁸ K</Tag>}
          <Tag x={160 - Math.max(gap, 22)} y={cy + 36}>²H</Tag>
          <Tag x={160 + Math.max(gap, 22)} y={cy + 36}>³H</Tag>
        </g>
      );
    }
    const energy = (x: number) => <Tag x={x} y={26} color="#e11d48">+ {fmt(17.6, 1, lang)} {L(t("MeV", "ՄէՎ", "МэВ"), lang)}</Tag>;
    if (i === 2) {
      // equal momenta: the neutron is four times lighter, so it is four times faster
      const d = 130 * p, he = 150 - d / 4;
      return (
        <g>
          <Glow x={160} y={cy} r={34 + 90 * p} opacity={(1 - p) ** 1.3} />
          {proton(he - 7, cy - 6, 9)}{neutron(he + 7, cy - 7, 9)}{neutron(he - 6, cy + 8, 9)}{proton(he + 7, cy + 6, 9)}
          {neutron(172 + d, cy, 9)}
          <Arrow x1={he - 20} y1={cy} x2={he - 33} y2={cy} color="#64748b" /><Arrow x1={172 + d - 48} y1={cy + 18} x2={172 + d + 4} y2={cy + 18} color="#64748b" />
          <Tag x={he} y={cy + 36}>⁴He</Tag>
          <Tag x={172 + d} y={cy - 16}>n</Tag>
          {energy(160)}
        </g>
      );
    }
    return (
      <g>
        <rect width="160" height="220" fill="#0f172a" />
        <Glow x={74} y={118} r={92 + 3 * Math.sin(TAU * p)} />
        <Ball x={74} y={118} r={50} color="#fbbf24" />
        {scatter(12, 40, 84, 66, 66, 5).map((q, k) => <ellipse key={k} cx={q.x} cy={q.y} rx="7" ry="4.5" fill="#fff3b0" opacity={0.3 + 0.2 * Math.sin(TAU * p + k * 2)} />)}
        {/* a tokamak: hot plasma in a ring held by coils */}
        <Shadow x={240} y={178} r={68} />
        <ellipse cx="238" cy="124" rx="60" ry="29" fill="none" stroke="#64748b" strokeWidth="34" />
        <ellipse cx="238" cy="120" rx="60" ry="29" fill="none" stroke="#cbd5e1" strokeWidth="26" />
        <ellipse cx="238" cy="121" rx="60" ry="29" fill="none" stroke="#7e22ce" strokeWidth="17" />
        <ellipse cx="238" cy="121" rx="60" ry="29" fill="none" stroke="#f472b6" strokeWidth="10" />
        <ellipse cx="238" cy="121" rx="60" ry="29" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="18 12.1" pathLength="301" strokeDashoffset={-60.2 * p} />
        {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * TAU, c = Math.cos(a), s = Math.sin(a); return <Wire key={k} d={`M${238 + 46 * c} ${121 + 17 * s} Q${238 + 60 * c} ${106 + 29 * s} ${238 + 75 * c} ${121 + 42 * s}`} color="#c2691f" w={4} />; })}
        <Tag x={240} y={198}>ITER</Tag>
        {energy(240)}
      </g>
    );
  },
};

/* ---------------- nuclear power plant ---------------- */

const reactor: Mech = {
  title: t("How a nuclear power plant works", "Ինչպես է աշխատում ատոմային էլեկտրակայանը", "Как работает АЭС"),
  h: 232,
  caps: [
    t("In the reactor core, uranium fuel rods split by fission and get very hot. Control rods absorb neutrons to keep the reaction steady.", "Ռեակտորի ակտիվ գոտում ուրանային վառելիքային ձողերը տրոհվում են և շատ տաքանում։ Կառավարող ձողերը կլանում են նեյտրոնները և ռեակցիան պահում կայուն։", "В активной зоне реактора урановые твэлы делятся и сильно нагреваются. Регулирующие стержни поглощают нейтроны и держат реакцию на постоянном уровне."),
    t("Water under high pressure carries the heat from the core in the first loop. It does not boil.", "Բարձր ճնշման տակ գտնվող ջուրը առաջին կոնտուրում ջերմությունը տանում է ակտիվ գոտուց։ Այն չի եռում։", "Вода под высоким давлением уносит тепло из активной зоны по первому контуру. Она не кипит."),
    t("In the steam generator this heat boils the water of the second loop. The steam spins a turbine.", "Գոլորշարտադրիչում այդ ջերմությունը եռացնում է երկրորդ կոնտուրի ջուրը։ Գոլորշին պտտում է տուրբինը։", "В парогенераторе это тепло кипятит воду второго контура. Пар вращает турбину."),
    t("The turbine turns the generator. The steam is cooled back into water by cooling towers. The Armenian NPP at Metsamor works this way and gives about a third of the country's electricity.", "Տուրբինը պտտում է գեներատորը։ Գոլորշին հովացման աշտարակներով նորից ջուր է դառնում։ Այսպես է աշխատում Մեծամորի Հայկական ԱԷԿ-ը, որը տալիս է երկրի էլեկտրաէներգիայի մոտ մեկ երրորդը։", "Турбина вращает генератор. Пар охлаждается в градирнях и снова становится водой. Так работает Армянская АЭС в Мецаморе, дающая около трети электроэнергии страны."),
  ],
  draw: (i, p, lang) => {
    const hot: Pt[] = [[70, 100], [88, 100], [88, 184], [113, 184], [113, 96], [115, 91], [120, 89], [125, 91], [127, 96], [127, 194], [46, 194], [46, 162]];
    const steam: Pt[] = [[120, 60], [120, 42], [176, 42], [176, 58]], water: Pt[] = [[182, 138], [160, 138], [160, 150], [138, 150]];
    const toTower: Pt[] = [[222, 126], [240, 126], [240, 168], [262, 168]], fromTower: Pt[] = [[262, 192], [230, 192], [230, 136], [222, 136]];
    const spin = i >= 2 ? 2 * p : 0;
    const rodY = i === 0 ? 5 * Math.sin(TAU * p) : 0;
    return (
      <g>
        <rect y="202" width="320" height="30" fill="url(#mat-grass)" />
        {/* containment building */}
        <Lit d="M4 204 V76 Q4 24 76 24 Q148 24 148 76 V204 Z" color="#c3cbd6" stroke="#8b98a9" />
        <path d="M11 198 V78 Q11 31 76 31 Q141 31 141 78 V198 Z" fill="#f4f7fa" />
        {/* reactor vessel: fuel rods glow, control rods hang between them */}
        <Lit d="M20 88 Q20 70 46 70 Q72 70 72 88 V146 Q72 166 46 166 Q20 166 20 146 Z" color="#8fa0b5" lit="rod" stroke="#475569" />
        <path d="M26 90 Q26 77 46 77 Q66 77 66 90 V145 Q66 159 46 159 Q26 159 26 145 Z" fill="#a5dcf6" />
        <Glow x={46} y={124} r={34} cool opacity={0.75} />
        {[30, 38, 46, 54, 62].map((x) => <Block key={x} x={x - 2} y={98} w={4.4} h={50} color="#f97316" lit="rod" />)}
        {[34, 42, 50, 58].map((x) => <Block key={x} x={x - 1.3} y={52 + rodY} w={2.6} h={66} color="#1e293b" lit="rod" />)}
        <Block x={29} y={48 + rodY} w={34} h={5} color="#475569" lit="bar" />
        {/* first loop, steam generator, second loop */}
        <Lit d="M100 78 Q100 58 120 58 Q140 58 140 78 V166 Q140 174 132 174 H108 Q100 174 100 166 Z" color="#8fa0b5" lit="rod" stroke="#475569" />
        <path d="M104 80 Q104 63 120 63 Q136 63 136 80 V165 Q136 170 131 170 H109 Q104 170 104 165 Z" fill="#eef7fc" />
        <path d="M104 92 H136 V165 Q136 170 131 170 H109 Q104 170 104 165 Z" fill="#7cc9f2" />
        {i >= 2 ? Array.from({ length: 9 }, (_, k) => { const f = (p * 2 + k / 9) % 1; return <circle key={k} cx={108 + ((k * 17) % 26)} cy={166 - 74 * f} r={1 + 1.6 * f} fill="#fff" stroke="#38a3d8" strokeWidth="0.6" />; }) : null}
        <Wire d={line(hot.slice(0, 7))} color={i >= 1 ? "#dc2626" : "#94a3b8"} w={6} />
        <Wire d={line(hot.slice(6))} color={i >= 1 ? "#2563eb" : "#94a3b8"} w={6} />
        {i >= 1 ? <Flow pts={hot} n={14} shift={7 * p} color="#fff" r={1.8} /> : null}
        <Wire d={line(steam)} color={i >= 2 ? "#9fb6c9" : "#b6c0cc"} w={7} />
        <Wire d={line(water)} color={i >= 2 ? "#2b8ed0" : "#b6c0cc"} w={5} />
        {i >= 2 ? <><Flow pts={steam} n={6} shift={6 * p} color="#fff" r={2} /><Flow pts={water} n={4} shift={3 * p} color="#fff" r={1.7} /></> : null}
        {/* turbine, generator, condenser */}
        <Lit d="M170 60 L222 46 V96 L170 82 Z" color="#dbe3ec" stroke="#475569" />
        <Drum x={202} y={71} r={4} w={76} n={2} turn={spin} color="#94a3b8" />
        {[177, 187, 197, 207, 217].map((x, k) => <Drum key={x} x={x} y={71} r={9 + k * 2.8} w={5} n={10} turn={spin} color="#4d9cc9" />)}
        <Lit d="M180 94 H222 V118 H180 Z" color="#c6d2de" stroke="#64748b" />
        <Lit d="M176 116 H226 V144 H176 Z" color="#a9b8c8" stroke="#475569" />
        <rect x="180" y="132" width="42" height="9" fill="#5bb1e0" />
        {i >= 3 ? <Glow x={262} y={71} r={32} /> : null}
        <Block x={240} y={56} w={44} h={30} rx={4} color={i >= 3 ? "#e8a92e" : "#94a3b8"} lit="bar" stroke="#475569" />
        <text x="262" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1e1b4b">G</text>
        {i >= 3 ? <><Wire d="M284 64 L320 50" w={2} /><Flow pts={[[284, 64], [320, 50]]} n={3} shift={3 * p} color="#f59e0b" r={2.4} /></> : null}
        {/* cooling water and the tower */}
        <Lit d="M250 204 Q264 160 258 116 H304 Q298 160 312 204 Z" color="#d5dbe3" lit="rod" stroke="#94a3b8" />
        <ellipse cx="281" cy="116" rx="23" ry="4" fill="#94a3b8" />
        <Wire d={line(toTower)} color={i >= 3 ? "#e08a5a" : "#b6c0cc"} w={5} /><Wire d={line(fromTower)} color={i >= 3 ? "#2b8ed0" : "#b6c0cc"} w={5} />
        {i >= 3 ? <><Flow pts={toTower} n={5} shift={4 * p} color="#fff" r={1.7} /><Flow pts={fromTower} n={5} shift={4 * p} color="#fff" r={1.7} />{Array.from({ length: 7 }, (_, k) => { const f = (p + k / 7) % 1; return puff(k, 274 + ((k * 5) % 14) + 16 * f, 113 - 40 * f, 14, f, 0.35); })}</> : null}
        <Tag x={38} y={217}>{L(t("reactor", "ռեակտոր", "реактор"), lang)}</Tag>
        <Tag x={122} y={217}>{L(t("steam generator", "գոլորշարտադրիչ", "парогенератор"), lang)}</Tag>
        <Tag x={204} y={36}>{L(t("turbine", "տուրբին", "турбина"), lang)}</Tag>
        <Tag x={309} y={218} anchor="end">{L(t("cooling tower", "հովացման աշտարակ", "градирня"), lang)}</Tag>
      </g>
    );
  },
};

/* ---------------- p-n junction ---------------- */

const pn: Mech = {
  title: t("How a diode lets current go one way", "Ինչպես է դիոդը հոսանքը թողնում մեկ ուղղությամբ", "Как диод пропускает ток в одну сторону"),
  caps: [
    t("A diode has two layers of a semiconductor: n-type with extra free electrons, and p-type with missing electrons, called holes (○).", "Դիոդն ունի կիսահաղորդչի երկու շերտ․ n-տիպ՝ ավելորդ ազատ էլեկտրոններով, և p-տիպ՝ պակասող էլեկտրոններով, որոնք կոչվում են խոռոչներ (○)։", "Диод состоит из двух слоёв полупроводника: n-типа с лишними свободными электронами и p-типа с недостающими электронами — дырками (○)."),
    t("At the border some electrons fill holes. A thin layer with no free charges appears: a barrier.", "Սահմանի մոտ որոշ էլեկտրոններ լցնում են խոռոչները։ Առաջանում է բարակ շերտ առանց ազատ լիցքերի․ արգելապատնեշ։", "На границе часть электронов заполняет дырки. Появляется тонкий слой без свободных зарядов — запирающий слой."),
    t("Forward: plus to p, minus to n. The barrier becomes thin, electrons and holes cross it, and current flows.", "Ուղիղ միացում․ պլյուսը՝ p-ին, մինուսը՝ n-ին։ Արգելապատնեշը բարականում է, էլեկտրոններն ու խոռոչներն անցնում են այն, և հոսանք է անցնում։", "Прямое включение: плюс к p, минус к n. Запирающий слой сужается, электроны и дырки проходят через него, течёт ток."),
    t("Reverse: plus to n. Charges are pulled away from the border, the barrier grows and almost no current flows. The diode is a one-way valve.", "Հակադարձ միացում․ պլյուսը՝ n-ին։ Լիցքերը քաշվում են սահմանից, արգելապատնեշը լայնանում է, և հոսանք համարյա չի անցնում։ Դիոդը միակողմանի փական է։", "Обратное включение: плюс к n. Заряды оттягиваются от границы, запирающий слой расширяется, тока почти нет. Диод — клапан в одну сторону."),
  ],
  draw: (i, p, lang) => {
    const f = ease(p), w = [0, 24 * f, lerp(24, 6, ease(3 * p)), lerp(24, 64, ease(2 * p))][i] / 2;
    const x0 = 34, x1 = 286, mid = 160;
    const hole = (k: number, x: number, y: number, o = 1) => <circle key={k} cx={x} cy={y} r="4" fill="#fff" stroke="#e11d48" strokeWidth="2" opacity={o} />;
    const jig = (k: number, s = 1): Pt => [3 * Math.sin(TAU * (1 + (k % 2)) * p + k * s), 3 * Math.cos(TAU * (1 + (k % 3)) * p + 2 * k)];
    const ions = [70, 92, 114, 136];
    return (
      <g>
        <Box3 x={x0 - 6} y={60} w={132} h={90} dx={14} dy={-10} color="#f0a9b0" />
        <Box3 x={mid} y={60} w={132} h={90} dx={14} dy={-10} color="#9cc2f0" />
        {w > 1 ? <rect x={mid - w} y="60" width={2 * w} height="90" fill="#eef2f7" /> : null}
        <line x1={mid} x2={mid} y1="60" y2="150" stroke="#64748b" strokeDasharray="4 3" />
        {/* what stays in the layer: ions that cannot move */}
        {w > 6 ? ions.flatMap((y) => (w > 24 ? [w * 0.3, w * 0.75] : [w / 2]).flatMap((d) => [<text key={`m${y}${d}`} x={mid - d} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="900" fill="#2563eb">−</text>, <text key={`p${y}${d}`} x={mid + d} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="900" fill="#e11d48">+</text>])) : null}
        {Array.from({ length: 15 }, (_, k) => {
          const c = k % 5, y = 72 + Math.floor(k / 5) * 28 + (c % 2) * 8, [jx, jy] = jig(k);
          if (i === 2) {
            // both kinds stream to the junction and vanish there in pairs; the battery brings new ones
            const u = (k * 0.618 + p) % 1, d = 124 * (1 - u), o = clamp(d / 8, 0, 1) * clamp(u * 12, 0, 1);
            return <g key={k}>{hole(k, mid - 3 - d, y + jy * 0.5, o)}<g opacity={o}>{electron(mid + 3 + d, y + jy * 0.5, 4.5)}</g>{d < 6 ? <Glow x={mid} y={y} r={9} opacity={1 - d / 6} /> : null}</g>;
          }
          const room = mid - x0 - 6 - w, X = 8 + (c / 4) * (room - 10);
          const meet = i === 1 && c === 4 ? f : 0;
          if (i === 3 && c === 4) return null;
          return <g key={k}>{hole(k, lerp(x0 + X + jx, mid, meet), y + jy, 1 - meet)}<g opacity={1 - meet}>{electron(lerp(x1 - X - jx, mid, meet), y - jy, 4.5)}</g></g>;
        })}
        <Tag x={95} y={168}>p</Tag>
        <Tag x={225} y={168}>n</Tag>
        {i >= 2 ? <>
          <Wire d="M28 105 H12 V200 H134" /><Wire d="M292 105 H308 V200 H186" />
          <Battery x={160} y={200} flip={i === 2} />
          {i === 2 ? <><Flow pts={[[186, 200], [308, 200], [308, 105], [292, 105]]} n={9} shift={5 * p} minus r={3.6} /><Flow pts={[[28, 105], [12, 105], [12, 200], [134, 200]]} n={9} shift={5 * p} minus r={3.6} /></> : null}
          <Tag x={160} y={34} color={i === 2 ? "#047857" : "#e11d48"}>{i === 2 ? L(t("current flows", "հոսանք կա", "ток идёт"), lang) : L(t("no current", "հոսանք չկա", "тока нет"), lang)}</Tag>
        </> : null}
      </g>
    );
  },
};

/* ---------------- transistor as a switch ---------------- */

const transistor: Mech = {
  title: t("A transistor as a switch and an amplifier", "Տրանզիստորը որպես անջատիչ և ուժեղարար", "Транзистор как ключ и усилитель"),
  caps: [
    t("A transistor has three parts: emitter, base and collector. A lamp is in the collector circuit.", "Տրանզիստորն ունի երեք մաս՝ էմիտեր, բազա և կոլեկտոր։ Կոլեկտորի շղթայում լամպ կա։", "У транзистора три части: эмиттер, база и коллектор. В цепи коллектора стоит лампа."),
    t("With no current into the base, the transistor is closed: no current in the lamp. This is the digit 0.", "Եթե բազայում հոսանք չկա, տրանզիստորը փակ է․ լամպով հոսանք չի անցնում։ Սա 0 թվանշանն է։", "Если тока в базе нет, транзистор закрыт: ток через лампу не идёт. Это цифра 0."),
    t("A small current into the base opens it: a large current flows through the lamp. This is the digit 1, and also how a weak signal is amplified.", "Բազայի փոքր հոսանքը բացում է այն․ լամպով մեծ հոսանք է անցնում։ Սա 1 թվանշանն է, և այսպես է ուժեղացվում թույլ ազդանշանը։", "Небольшой ток в базе открывает его: через лампу идёт большой ток. Это цифра 1 — и так же усиливается слабый сигнал."),
    t("A modern chip holds billions of tiny transistors switching on and off billions of times a second.", "Ժամանակակից միկրոսխեման պարունակում է միլիարդավոր փոքրիկ տրանզիստորներ, որոնք վայրկյանում միլիարդավոր անգամ միանում և անջատվում են։", "Современный чип содержит миллиарды крошечных транзисторов, которые включаются и выключаются миллиарды раз в секунду."),
  ],
  draw: (i, p, lang) => {
    if (i === 3) return (
      <g>
        <rect width="320" height="220" fill="#1f6b4a" />
        <path d="M0 40 H70 L90 60 M0 70 H60 L90 90 M0 160 H60 L90 140 M320 50 H250 L230 70 M320 100 H230 M320 180 H260 L230 150 M120 220 V190 M200 220 V200 L190 190 M130 0 V30 M190 0 V30" fill="none" stroke="#3f9a72" strokeWidth="4" />
        {Array.from({ length: 11 }, (_, k) => <g key={k}><Block x={94 + k * 12.6} y={24} w={6} h={16} color="#dbe3ec" /><Block x={94 + k * 12.6} y={180} w={6} h={16} color="#dbe3ec" /><Block x={72} y={44 + k * 12.6} w={16} h={6} color="#dbe3ec" /><Block x={232} y={44 + k * 12.6} w={16} h={6} color="#dbe3ec" /></g>)}
        <Box3 x={86} y={38} w={148} h={144} dx={5} dy={-4} color="#27303d" />
        <rect x="102" y="54" width="116" height="112" fill="#0b1220" stroke="#d4a72c" strokeWidth="1.5" />
        {Array.from({ length: 100 }, (_, k) => { const c = k % 10, r = Math.floor(k / 10), on = (k * 37 + ((k * 13) % 7) * Math.floor(p * 12)) % 5 < 2; return <rect key={k} x={107 + c * 11} y={59 + r * 10.6} width={c % 4 === 3 ? 6 : 8} height="7" fill={on ? "#4ade80" : c < 4 && r < 5 ? "#31507a" : "#3a4a5e"} />; })}
      </g>
    );
    const on = i === 2, wire = "#475569";
    // electrons: battery minus → emitter → thin base → collector → lamp → battery plus
    const main: Pt[] = [[268, 134], [268, 206], [150, 206], [150, 60], [150, 34], [268, 34], [268, 84]];
    const small: Pt[] = [[52, 158], [52, 206], [132, 206], [132, 116], [52, 116], [52, 134]];
    return (
      <g>
        <Wire d="M150 58 V34 H268 V84 M150 176 V206 H268 V134" color={wire} />
        <Wire d={`M118 116 H52 V132 M52 160 V206 H150`} color={wire} w={2.5} />
        {/* the crystal: two n layers with a very thin p layer between them */}
        <Box3 x={118} y={58} w={64} h={50} color="#7fb0ec" />
        <Box3 x={118} y={124} w={64} h={52} color="#7fb0ec" />
        <Box3 x={118} y={108} w={64} h={16} color="#f0a0aa" />
        {gas(16, 3, p).map((q, k) => <g key={k}>{electron(124 + q.x * 52, (k % 2 ? 64 : 130) + q.y * (k % 2 ? 36 : 38), 3.4)}</g>)}
        {on ? null : [128, 144, 160, 174].map((x) => <circle key={x} cx={x} cy="116" r="3.2" fill="#fff" stroke="#e11d48" strokeWidth="1.6" />)}
        {on ? <><Flow pts={main} n={30} shift={10 * p} minus r={3.6} /><Flow pts={small} n={5} shift={p} minus r={3.6} /></> : null}
        <Lamp x={210} y={26} b={on ? 1 : 0} r={14} />
        <g transform="rotate(-90 268 109)"><Battery x={268} y={109} /></g>
        <g transform="rotate(-90 52 146)"><Battery x={52} y={146} w={28} /></g>
        {/* the switch in the base circuit */}
        <rect x="76" y="110" width="24" height="12" fill="#fbfcff" /><circle cx="76" cy="116" r="3" fill="#d4a72c" /><circle cx="100" cy="116" r="3" fill="#d4a72c" />
        <Wire d={on ? "M76 116 H100" : "M76 116 L97 102"} color="#b45309" w={3.5} />
        <Tag x={112} y={96} anchor="end">{L(t("base", "բազա", "база"), lang)}</Tag>
        <Tag x={200} y={86} anchor="start">{L(t("collector", "կոլեկտոր", "коллектор"), lang)}</Tag>
        <Tag x={200} y={156} anchor="start">{L(t("emitter", "էմիտեր", "эмиттер"), lang)}</Tag>
        <g fill="#1e1b4b" fontSize="11" fontWeight="900"><text x="124" y="72">n</text><text x="172" y="120" fill="#9f1239">p</text><text x="124" y="172">n</text></g>
        {/* the sign used in circuit diagrams */}
        <g fill="none" stroke="#1e1b4b" strokeWidth="1.6"><circle cx="46" cy="44" r="21" fill="#fff" /><path d="M14 44 H39 M39 32 V56 M39 39 L54 29 V14 M39 49 L54 59 V74" /><path d="M54 59 l-7 -1 l3.6 -5 Z" fill="#1e1b4b" stroke="none" /></g>
        {i >= 1 ? <text x="296" y="42" textAnchor="middle" fontSize="26" fontWeight="900" fill={on ? "#059669" : "#64748b"}>{on ? "1" : "0"}</text> : null}
      </g>
    );
  },
};

/* ---------------- life of stars ---------------- */

const stars: Mech = {
  title: t("The life of a star", "Աստղի կյանքը", "Жизнь звезды"),
  dark: true,
  caps: [
    t("A star is born in a cold cloud of gas and dust, a nebula.", "Աստղը ծնվում է գազի և փոշու սառը ամպում՝ միգամածությունում։", "Звезда рождается в холодном облаке газа и пыли — туманности."),
    t("Gravity pulls the cloud together. It gets denser and hotter: a protostar.", "Ձգողությունը սեղմում է ամպը։ Այն խտանում և տաքանում է․ նախաստղ։", "Гравитация сжимает облако. Оно уплотняется и нагревается: протозвезда."),
    t("When the centre reaches about 10 million degrees, hydrogen starts to fuse into helium. The star shines steadily for billions of years, like the Sun.", "Երբ կենտրոնում ջերմաստիճանը հասնում է մոտ 10 միլիոն աստիճանի, ջրածինը սկսում է սինթեզվել հելիումի։ Աստղը միլիարդավոր տարիներ հավասարաչափ փայլում է, ինչպես Արեգակը։", "Когда в центре становится около 10 миллионов градусов, водород начинает превращаться в гелий. Звезда миллиарды лет светит ровно, как Солнце."),
    t("When the hydrogen in the core runs out, the star swells into a red giant.", "Երբ միջուկում ջրածինը վերջանում է, աստղն ուռչում և դառնում է կարմիր հսկա։", "Когда водород в ядре кончается, звезда раздувается в красный гигант."),
    t("A star like the Sun throws off its outer layers and leaves a small hot white dwarf.", "Արեգակի նման աստղը դեն է նետում արտաքին շերտերը և թողնում փոքր տաք սպիտակ թզուկ։", "Звезда вроде Солнца сбрасывает внешние оболочки и оставляет маленький горячий белый карлик."),
    t("A very massive star explodes as a supernova and leaves a neutron star or a black hole.", "Շատ զանգվածեղ աստղը պայթում է որպես գերնոր և թողնում նեյտրոնային աստղ կամ սև խոռոչ։", "Очень массивная звезда взрывается сверхновой и оставляет нейтронную звезду или чёрную дыру."),
  ],
  draw: (i, p) => {
    const cx = 160, cy = 110;
    const sky = night(60, 11);
    const corona = (r: number, color: string, glow = 2.1, cool = false) => (
      <g>
        <Glow x={cx} y={cy} r={r * (glow + 0.06 * Math.sin(TAU * p))} cool={cool} />
        <Ball x={cx} y={cy} r={r} color={color} />
        {scatter(14, -0.62, -0.62, 1.24, 1.24, 4).map((q, k) => <ellipse key={k} cx={cx + q.x * r} cy={cy + q.y * r} rx={r * 0.13} ry={r * 0.08} fill="#fff" opacity={0.09 + 0.06 * Math.sin(TAU * p + k * 1.7)} />)}
      </g>
    );
    if (i <= 1) {
      // free fall: slow at first, then faster; the cloud spins up as it shrinks
      const g = i === 0 ? 0 : clamp(p / 0.85, 0, 1) ** 2, f = 1 - 0.8 * g, spin = 2.2 * g * g;
      return (
        <g>
          <defs>{[["a", "#a855f7"], ["b", "#ec4899"], ["c", "#38bdf8"]].map(([n, c]) => <radialGradient key={n} id={`phys-cloud-${n}`}><stop offset="0" stopColor={c} stopOpacity="0.5" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}</defs>
          {sky}
          {scatter(26, -118, -72, 236, 144, 3).map((q, k) => {
            const c = Math.cos(spin), s = Math.sin(spin), x = q.x * f, y = q.y * f * (1 - 0.45 * g), sway = 4 * (1 - g) * Math.sin(TAU * p + k);
            return <circle key={k} cx={cx + x * c - y * s + sway} cy={cy + x * s * (1 - 0.5 * g) + y * c} r={(30 + (k % 4) * 9) * f} fill={`url(#phys-cloud-${"abc"[k % 3]})`} />;
          })}
          {scatter(40, -120, -74, 240, 148, 8).map((q, k) => { const c = Math.cos(spin), s = Math.sin(spin); return <circle key={k} cx={cx + (q.x * c - q.y * s) * f} cy={cy + (q.x * s + q.y * c) * f * (1 - 0.4 * g)} r="1" fill="#fbcfe8" opacity="0.8" />; })}
          {g > 0 ? <><Glow x={cx} y={cy} r={50 * g} opacity={g} /><Ball x={cx} y={cy} r={18 * g} color="#f97316" /></> : null}
        </g>
      );
    }
    if (i === 2) return <g>{sky}{corona(34, "#fbbf24")}</g>;
    if (i === 3) { const f = ease(p); return <g>{sky}{corona(lerp(34, 80, f), mix("#fbbf24", "#dc3a1e", f), 1.5)}</g>; }
    if (i === 4) {
      // the envelope coasts away at a steady speed and thins out; the hot core stays
      return (
        <g>
          <defs><radialGradient id="phys-shell"><stop offset="0.35" stopColor="#38bdf8" stopOpacity="0.12" /><stop offset="0.7" stopColor="#2dd4bf" stopOpacity="0.55" /><stop offset="0.88" stopColor="#fb7185" stopOpacity="0.6" /><stop offset="1" stopColor="#fb7185" stopOpacity="0" /></radialGradient></defs>
          {sky}
          <circle cx={cx} cy={cy} r={80 * (1 - ease(p * 2.5) * 0.92)} fill="#dc3a1e" opacity={1 - ease(p * 2.5)} />
          <ellipse cx={cx} cy={cy} rx={78 + 40 * p} ry={74 + 26 * p} fill="url(#phys-shell)" opacity={1 - 0.45 * p} />
          <ellipse cx={cx} cy={cy} rx={50 + 34 * p} ry={44 + 24 * p} fill="url(#phys-shell)" opacity={0.8 - 0.4 * p} />
          <Glow x={cx} y={cy} r={22} cool />
          <Ball x={cx} y={cy} r={5} color="#e0f2fe" />
        </g>
      );
    }
    // the core falls in, the shock wave throws the star apart
    const fall = clamp(p / 0.18, 0, 1), s = clamp((p - 0.18) / 0.82, 0, 1), d = 115 * (1 - (1 - s) ** 2);
    return (
      <g>
        {sky}
        {s === 0 ? corona(46 * (1 - 0.35 * fall ** 3), "#7ba7f7", 2.1, true) : (
          <g>
            <defs><radialGradient id="phys-nova"><stop offset="0" stopColor="#fff7d6" stopOpacity="0.5" /><stop offset="0.5" stopColor="#7c3aed" stopOpacity="0.28" /><stop offset="0.78" stopColor="#f97316" stopOpacity="0.75" /><stop offset="0.9" stopColor="#38bdf8" stopOpacity="0.55" /><stop offset="1" stopColor="#38bdf8" stopOpacity="0" /></radialGradient></defs>
            <circle cx={cx} cy={cy} r={d + 14} fill="url(#phys-nova)" opacity={1 - 0.45 * s} />
            <Glow x={cx} y={cy} r={d + 40} opacity={(1 - s) ** 2} />
            {scatter(44, 0, 0, 1, 1, 7).map((q, k) => {
              const a = (k / 44) * TAU + q.x * 0.14, r = d * (0.62 + 0.38 * q.y);
              return <line key={k} x1={cx + Math.cos(a) * r * 0.86} y1={cy + Math.sin(a) * r * 0.86} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke={["#fde047", "#fb923c", "#f472b6", "#7dd3fc"][k % 4]} strokeWidth={1 + q.x * 1.6} strokeLinecap="round" opacity={0.75 - 0.4 * s} />;
            })}
            <circle cx={cx} cy={cy} r={90 * s + 10} fill="#fff" opacity={(1 - s) ** 6} />
            <ellipse cx={cx} cy={cy} rx="17" ry="5" fill="none" stroke="#fbbf24" strokeWidth="3" opacity={s} />
            <circle cx={cx} cy={cy} r="8" fill="#000" stroke="#fde68a" strokeWidth="1.5" />
            <path d={`M${cx - 17} ${cy} A17 5 0 0 0 ${cx + 17} ${cy}`} fill="none" stroke="#fde68a" strokeWidth="3" opacity={s} />
          </g>
        )}
      </g>
    );
  },
};

/* ---------------- expanding universe ---------------- */

const expansion: Mech = {
  title: t("The expanding Universe", "Ընդարձակվող Տիեզերքը", "Расширяющаяся Вселенная"),
  dark: true,
  caps: [
    t("Picture galaxies as dots on a balloon. We sit in one of them (yellow).", "Պատկերացրո՛ւ գալակտիկաները որպես կետեր փուչիկի վրա։ Մենք նրանցից մեկում ենք (դեղին)։", "Представь галактики точками на воздушном шаре. Мы в одной из них (жёлтая)."),
    t("The balloon inflates: every distance grows, and every galaxy sees the others moving away. There is no centre.", "Փուչիկն ուռչում է․ բոլոր հեռավորություններն աճում են, և յուրաքանչյուր գալակտիկա տեսնում է, որ մյուսները հեռանում են։ Կենտրոն չկա։", "Шар надувается: все расстояния растут, и каждая галактика видит, что остальные удаляются. Центра нет."),
    t("Galaxies twice as far away move away twice as fast: v = H·r. This is Hubble's law.", "Երկու անգամ ավելի հեռու գալակտիկաները հեռանում են երկու անգամ ավելի արագ․ v = H·r։ Սա Հաբլի օրենքն է։", "Галактики вдвое дальше удаляются вдвое быстрее: v = H·r. Это закон Хаббла."),
    t("Run the film backwards: about 13.8 billion years ago everything was squeezed together, hot and dense. This was the Big Bang.", "Ֆիլմը հետ պտտի՛ր․ մոտ 13,8 միլիարդ տարի առաջ ամեն ինչ սեղմված էր իրար, տաք և խիտ։ Դա Մեծ պայթյունն էր։", "Прокрути фильм назад: около 13,8 миллиарда лет назад всё было сжато, горячо и плотно. Это был Большой взрыв."),
  ],
  draw: (i, p) => {
    const cx = 160, cy = 104, f = ease(p);
    const s = i === 0 ? 0.5 : i === 1 ? lerp(0.5, 0.92, f) : i === 2 ? lerp(0.92, 1, f) : lerp(1, 0.04, clamp(p / 0.9, 0, 1) ** 1.6);
    const me = { x: 0.15, y: -0.1 }, R = 92 * s, hot = i === 3 ? clamp((0.45 - s) / 0.4, 0, 1) : 0;
    return (
      <g>
        {hot > 0 ? <Glow x={cx} y={cy} r={30 + 70 * hot} opacity={hot} /> : null}
        <g opacity={1 - hot}>
          <path d={`M${cx} ${cy + R} q-7 8 -5 9 h10 q2 -1 -5 -9 Z`} fill="#3b5bb5" />
          <path d={`M${cx} ${cy + R + 9} q9 10 0 20 t0 20`} fill="none" stroke="#94a3b8" />
          <Ball x={cx} y={cy} r={R} color="#2f4fb0" opacity={0.8} />
        </g>
        {scatter(26, -1, -1, 2, 2, 4).map((d, k) => {
          if (d.x * d.x + d.y * d.y > 0.8 || Math.hypot(d.x - me.x, d.y - me.y) < 0.16) return null;
          const x = cx + d.x * R, y = cy + d.y * R;
          return (
            <g key={k}>
              {/* the galaxies themselves do not grow, only the distances do */}
              <g transform={`translate(${x} ${y}) rotate(${k * 47})`}>
                <ellipse rx="6" ry="2.6" fill={["#bfdbfe", "#fbcfe8", "#ddd6fe"][k % 3]} opacity="0.75" />
                <path d="M-6 0.5 Q-3 -3.4 0 0 Q3 3.4 6 -0.5" fill="none" stroke="#fff" strokeWidth="0.9" />
                <circle r="1.5" fill="#fff" />
              </g>
              {i === 2 ? <Arrow x1={x} y1={y} x2={x + (d.x - me.x) * 34} y2={y + (d.y - me.y) * 34} color="#f472b6" width={1.6} head={5} /> : null}
            </g>
          );
        })}
        <Ball x={cx + me.x * R} y={cy + me.y * R} r={5} color="#facc15" />
        {hot > 0.6 ? <circle cx={cx} cy={cy} r={12} fill="#fff" opacity={(hot - 0.6) * 2.5} /> : null}
      </g>
    );
  },
};

/* ---------------- radio ---------------- */

const radio: Mech = {
  title: t("How radio carries sound", "Ինչպես է ռադիոն հաղորդում ձայնը", "Как радио передаёт звук"),
  caps: [
    t("A microphone turns sound into a weak electric signal of low frequency.", "Խոսափողը ձայնը դարձնում է ցածր հաճախության թույլ էլեկտրական ազդանշան։", "Микрофон превращает звук в слабый электрический сигнал низкой частоты."),
    t("The transmitter makes a fast carrier wave and changes its height to follow the sound: amplitude modulation.", "Հաղորդիչը ստեղծում է արագ կրող ալիք և փոխում նրա բարձրությունը ձայնին համապատասխան․ ամպլիտուդային մոդուլացիա։", "Передатчик создаёт быструю несущую волну и меняет её размах вслед за звуком: амплитудная модуляция."),
    t("The antenna sends out electromagnetic waves that travel at the speed of light.", "Ալեհավաքը ճառագայթում է էլեկտրամագնիսական ալիքներ, որոնք տարածվում են լույսի արագությամբ։", "Антенна излучает электромагнитные волны, которые распространяются со скоростью света."),
    t("The receiver's tuned circuit picks one station by resonance; a detector takes out the sound signal and the loudspeaker plays it.", "Ընդունիչի տատանողական կոնտուրը ռեզոնանսով ընտրում է մեկ կայան, դետեկտորն առանձնացնում է ձայնային ազդանշանը, և բարձրախոսը վերարտադրում է այն։", "Колебательный контур приёмника выделяет одну станцию по резонансу; детектор выделяет звуковой сигнал, и громкоговоритель его воспроизводит."),
  ],
  draw: (i, p, lang) => {
    const sound = (x: number) => Math.sin(TAU * (x * 2 - p));
    const plot = (x0: number, w: number, y0: number, f: (x: number) => number, c: string, name: string) => (
      <g>
        <Block x={x0 - 4} y={y0 - 28} w={w + 8} h={56} rx={6} color="#17233a" stroke="#64748b" />
        <path d={`M${x0} ${y0} h${w} M${x0 + w / 4} ${y0 - 24} v48 M${x0 + w / 2} ${y0 - 24} v48 M${x0 + (3 * w) / 4} ${y0 - 24} v48`} stroke="#3b4d6b" strokeWidth="0.7" />
        <polyline points={Array.from({ length: 181 }, (_, k) => `${(x0 + (k / 180) * w).toFixed(2)},${(y0 + f(k / 180)).toFixed(2)}`).join(" ")} fill="none" stroke={c} strokeWidth="1.8" />
        <Tag x={x0 + w / 2} y={y0 - 34}>{name}</Tag>
      </g>
    );
    return (
      <g>
        <rect y="186" width="320" height="34" fill="url(#mat-grass)" />
        {/* microphone on its stand, the sound comes from the left */}
        {[0, 1, 2].map((k) => { const f = (p + k / 3) % 1, x = 2 + 14 * f; return <path key={k} d={`M${x} ${92 - 6 * f} q5 ${14 + 6 * f} 0 ${28 + 12 * f}`} fill="none" stroke="#6366f1" strokeWidth="2" opacity={Math.sin(Math.PI * f)} />; })}
        <Shadow x={32} y={190} r={18} />
        <Block x={30} y={118} w={4} h={70} color="#64748b" lit="rod" /><Block x={18} y={184} w={28} h={5} rx={2} color="#334155" lit="bar" />
        <Block x={24} y={88} w={16} h={32} rx={8} color="#94a3b8" lit="rod" stroke="#475569" />
        {[94, 99, 104, 109].map((y) => <path key={y} d={`M25 ${y} h14`} stroke="#475569" strokeWidth="1.2" />)}
        <Wire d="M34 140 Q48 160 54 134" color="#1f2937" w={2} />
        {plot(56, 64, 104, (x) => sound(x) * 13, "#818cf8", L(t("sound", "ձայն", "звук"), lang))}
        {i >= 1 ? <><Wire d="M124 104 H132" color="#1f2937" w={2} />{plot(136, 76, 104, (x) => Math.sin(TAU * (16 * x - 8 * p)) * (13 + sound(x) * 9), "#fb7185", L(t("modulated wave", "մոդուլացված ալիք", "модулир. волна"), lang))}</> : null}
        {i >= 2 ? <>
          <Wire d="M216 104 Q224 130 232 178" color="#1f2937" w={2} />
          <path d="M226 188 L235 62 L244 188 M227.5 168 L241.5 146 L230 128 L239 108 L233 90 M242.5 168 L228.5 146 L240 128 L231 108 L237 90 M235 62 V48" fill="none" stroke="#56657a" strokeWidth="1.8" />
          <Ball x={235} y={46} r={3.5} color="#dc2626" />
          {[0, 1, 2, 3].map((k) => { const f = (p + k / 4) % 1, r = 6 + 62 * f; return <path key={k} d={`M${235 + r * 0.72} ${46 - r * 0.6} A${r} ${r} 0 0 1 ${235 + r * 0.72} ${46 + r * 0.6}`} fill="none" stroke="#ea9a0b" strokeWidth="2.2" opacity={(1 - f) * 0.95} />; })}
        </> : null}
        {i >= 3 ? <>
          <Wire d="M300 144 L312 74" color="#94a3b8" w={2} />
          <Shadow x={286} y={190} r={30} />
          <Block x={258} y={144} w={56} h={44} rx={6} color="#b4632f" stroke="#7c3f12" />
          <circle cx="277" cy="166" r="15" fill="#3f2a1d" /><circle cx="277" cy="166" r={7 + 1.2 * Math.sin(TAU * 2 * p)} fill="#6b4a35" />
          <rect x="296" y="151" width="14" height="8" rx="1" fill="#fde68a" /><circle cx="303" cy="173" r="5" fill="#f1f5f9" stroke="#7c3f12" />
          {[0, 1].map((k) => { const f = (p * 2 + k / 2) % 1; return <path key={k} d={`M${254 - 8 * f} ${158 - 3 * f} q-5 ${8 + 3 * f} 0 ${16 + 6 * f}`} fill="none" stroke="#6366f1" strokeWidth="2" opacity={Math.sin(Math.PI * f)} />; })}
        </> : null}
        <Tag x={6} y={207} anchor="start">{L(t("microphone", "խոսափող", "микрофон"), lang)}</Tag>
        {i >= 3 ? <Tag x={286} y={207}>{L(t("receiver", "ընդունիչ", "приёмник"), lang)}</Tag> : null}
      </g>
    );
  },
};

/* ---------------- laser ---------------- */

const laser: Mech = {
  title: t("How a laser works", "Ինչպես է աշխատում լազերը", "Как работает лазер"),
  caps: [
    t("Most atoms are in the lowest energy state (grey).", "Ատոմների մեծ մասը գտնվում է ամենացածր էներգիայի վիճակում (մոխրագույն)։", "Большинство атомов в низшем энергетическом состоянии (серые)."),
    t("A flash of light or a current 'pumps' energy in: most atoms become excited (orange). This is called population inversion.", "Լույսի բռնկումը կամ հոսանքը «մղում» է էներգիա․ ատոմների մեծ մասը գրգռվում է (նարնջագույն)։ Սա կոչվում է բնակեցվածության շրջում։", "Вспышка света или ток «накачивают» энергию: большинство атомов возбуждается (оранжевые). Это инверсная населённость."),
    t("A passing photon makes an excited atom emit an identical photon: same colour, same direction, in step. This is stimulated emission.", "Անցնող ֆոտոնը ստիպում է գրգռված ատոմին ճառագայթել նույնական ֆոտոն․ նույն գույնի, նույն ուղղության, համաքայլ։ Սա հարկադրական ճառագայթումն է։", "Пролетающий фотон заставляет возбуждённый атом испустить точно такой же фотон: того же цвета, в том же направлении и в такт. Это вынужденное излучение."),
    t("Mirrors at both ends send the photons back and forth, so their number grows like an avalanche. One mirror lets a little light out: a narrow, bright beam of one colour.", "Երկու ծայրերի հայելիները ֆոտոնները ետ ու առաջ են ուղարկում, և նրանց թիվն աճում է հեղեղի պես։ Հայելիներից մեկը մի քիչ լույս է բաց թողնում․ նեղ, պայծառ, միագույն փունջ։", "Зеркала на концах гоняют фотоны туда-обратно, и их число растёт лавиной. Одно зеркало выпускает часть света: узкий яркий луч одного цвета."),
  ],
  draw: (i, p) => {
    const red = "#dc2626";
    // three rows of atoms; a photon runs along the middle one
    const atoms = Array.from({ length: 18 }, (_, k) => ({ x: 70 + (k % 6) * 34 + (Math.floor(k / 6) % 2) * 10, y: 82 + Math.floor(k / 6) * 26 }));
    const run = 84 + p * 190;
    const excited = (k: number) => {
      const few = k === 2 || k === 15;
      if (i === 0) return few;
      if (i === 1) return few || (k * 7) % 18 < ease(p) * 16;
      if (i === 2) return k % 9 !== 4 && !(k === 8 && run > atoms[8].x);
      return Math.sin(TAU * p + k * 2.4) > -0.45;
    };
    const flash = i === 1 ? Math.max(0, Math.sin(TAU * 3 * p)) ** 2 : i === 3 ? 0.5 : 0;
    const beam = Array.from({ length: 49 }, (_, k): Pt => [54 + k * 4.4, 108 + 5 * Math.sin(TAU * (k / 6 - 4 * p))]);
    return (
      <g>
        <Block x={30} y={166} w={258} h={10} rx={3} color="#64748b" lit="bar" />
        {[70, 236].map((x) => <Block key={x} x={x} y={146} w={14} h={21} color="#475569" lit="rod" />)}
        {/* pump lamp above the tube */}
        {flash > 0.02 ? [90, 160, 230].map((x) => <Glow key={x} x={x} y={46} r={52} opacity={flash} />) : null}
        <Block x={50} y={39} w={220} h={13} rx={6.5} color={mix("#cbd5e1", "#fff3a3", flash)} lit="bar" stroke="#64748b" />
        <Block x={42} y={40} w={12} h={11} color="#475569" lit="bar" /><Block x={266} y={40} w={12} h={11} color="#475569" lit="bar" />
        <Block x={48} y={66} w={224} h={84} rx={10} color="#fbdfe2" lit="bar" stroke="#c98a94" />
        {i === 3 ? <><rect x="48" y="102" width="272" height="12" fill={red} opacity="0.25" /><rect x="286" y="104" width="34" height="8" fill={red} opacity="0.9" /><rect x="286" y="106.5" width="34" height="3" fill="#fff" opacity="0.8" /></> : null}
        {atoms.map((a, k) => { const on = excited(k); return <g key={k}>{on ? <Glow x={a.x} y={a.y} r={14} opacity={0.75} /> : null}<Ball x={a.x} y={a.y} r={7} color={on ? "#f97316" : "#94a3b8"} /></g>; })}
        {i === 2 ? <><Photon x1={run - 34} y1={102} x2={run} y2={102} color={red} waves={3} />{run > atoms[8].x + 6 ? <Photon x1={Math.max(atoms[8].x, run - 34)} y1={115} x2={run} y2={115} color={red} waves={Math.min(3, ((run - atoms[8].x) / 34) * 3)} /> : null}</> : null}
        {i === 3 ? Array.from({ length: 8 }, (_, k) => {
          // back and forth between the mirrors, half of them each way
          const u = (p * 2 + k / 4) % 2, right = u < 1, x = right ? lerp(54, 268, u) : lerp(268, 54, u - 1), y = [78, 95, 121, 138][k % 4] + (k > 3 ? 5 : 0);
          return <Photon key={k} x1={right ? Math.max(50, x - 26) : Math.min(270, x + 26)} y1={y} x2={x} y2={y} color={red} waves={2} />;
        }) : null}
        {i === 3 ? <polyline points={beam.map((q) => q.join(",")).join(" ")} fill="none" stroke={red} strokeWidth="1.8" opacity="0.45" /> : null}
        <Block x={34} y={60} w={10} h={96} rx={2} color="#dbe3ec" lit="rod" stroke="#475569" />
        <Block x={276} y={60} w={10} h={96} rx={2} color="#c7e6f7" lit="rod" stroke="#5b8aa8" opacity={0.75} />
      </g>
    );
  },
};

/* ---------------- GPS ---------------- */

const gps: Mech = {
  title: t("How GPS finds where you are", "Ինչպես է GPS-ը գտնում քո տեղը", "Как GPS определяет местоположение"),
  dark: true,
  caps: [
    t("Satellites high above the Earth keep sending radio signals with the exact time they were sent.", "Երկրից բարձր գտնվող արբանյակներն անընդհատ ռադիոազդանշաններ են ուղարկում, որոնցում նշված է ուղարկելու ճշգրիտ ժամանակը։", "Спутники высоко над Землёй постоянно посылают радиосигналы с точным временем отправки."),
    t("Your phone measures how late each signal arrives. Distance = speed of light × delay, so you are somewhere on a circle around that satellite.", "Հեռախոսը չափում է, թե որքան է ուշանում յուրաքանչյուր ազդանշան։ Հեռավորությունը = լույսի արագություն × ուշացում, ուստի դու գտնվում ես այդ արբանյակի շուրջ ինչ-որ շրջանագծի վրա։", "Телефон измеряет, насколько запаздывает каждый сигнал. Расстояние = скорость света × задержка, значит, ты где-то на окружности вокруг спутника."),
    t("With three satellites the circles cross at only one point: that is where you are.", "Երեք արբանյակի դեպքում շրջանագծերը հատվում են միայն մեկ կետում․ այնտեղ ես դու։", "С тремя спутниками окружности пересекаются в одной точке: там ты и находишься."),
    t("A timing error of one millionth of a second gives an error of 300 m, so the satellites carry atomic clocks and even correct them for relativity.", "Ժամանակի վայրկյանի մեկ միլիոներորդական սխալը տալիս է 300 մ սխալ, ուստի արբանյակներում ատոմային ժամացույցներ են, որոնք ճշգրտվում են նույնիսկ հարաբերականության տեսությամբ։", "Ошибка во времени на миллионную долю секунды даёт ошибку 300 м, поэтому на спутниках атомные часы, и их поправляют даже на теорию относительности."),
  ],
  draw: (i, p) => {
    const me = { x: 172, y: 163 };
    const sats = [{ x: 46, y: 62 }, { x: 282, y: 70 }, { x: 150, y: 24 }], colors = ["#fb7185", "#60a5fa", "#4ade80"];
    return (
      <g>
        {night(50, 9)}
        <circle cx="160" cy="620" r="466" fill="#38bdf8" opacity="0.2" /><circle cx="160" cy="620" r="460" fill="#7dd3fc" opacity="0.35" />
        <circle cx="160" cy="620" r="452" fill="#3f9152" />
        <path d="M0 200 Q50 182 96 186 Q80 206 20 220 H0 Z M206 172 Q262 172 320 200 V220 H258 Q214 200 206 172 Z" fill="#2f7fd6" />
        {/* on each circle the distance to the satellite is the same */}
        {i >= 1 ? sats.slice(0, i === 1 ? 1 : 3).map((s, k) => {
          const d = Math.hypot(me.x - s.x, me.y - s.y), r = i === 1 ? d * clamp(p / 0.7, 0, 1) : d;
          return <g key={k} fill="none">{i === 3 ? <circle cx={s.x} cy={s.y} r={r} stroke={colors[k]} strokeWidth={4 + 5 * (0.5 - 0.5 * Math.cos(TAU * p))} opacity="0.3" /> : null}<circle cx={s.x} cy={s.y} r={r} stroke={colors[k]} strokeWidth="2" strokeDasharray={i === 1 ? "5 3" : undefined} /></g>;
        }) : null}
        {i === 1 ? <line x1={sats[0].x} y1={sats[0].y} x2={lerp(sats[0].x, me.x, clamp(p / 0.7, 0, 1))} y2={lerp(sats[0].y, me.y, clamp(p / 0.7, 0, 1))} stroke="#fde047" strokeWidth="1.5" /> : null}
        {sats.map((s, k) => (
          <g key={k}>
            {i === 0 ? [0, 1, 2].map((j) => { const f = (p + j / 3) % 1; return <circle key={j} cx={s.x} cy={s.y} r={8 + 110 * f} fill="none" stroke="#fbbf24" strokeWidth="1.5" opacity={0.8 * (1 - f)} />; }) : null}
            <g transform={`translate(${s.x} ${s.y}) rotate(${deg(Math.atan2(me.x - s.x, me.y - s.y)) * -0.35})`}>
              <path d="M-9 0 H9" stroke="#cbd5e1" strokeWidth="2" />
              {[-27, 9].map((x) => <g key={x}><Block x={x} y={-5} w={18} h={10} color="#2b5fc0" stroke="#93c5fd" /><path d={`M${x + 6} -5 v10 M${x + 12} -5 v10 M${x} 0 h18`} stroke="#93c5fd" strokeWidth="0.6" /></g>)}
              <Block x={-6} y={-8} w={12} h={15} rx={1.5} color="#d4a72c" stroke="#8a6a1a" />
              <path d="M-4 7 H4 L2 11 H-2 Z" fill="#e2e8f0" />
              {i === 3 ? <g><circle r="7.5" fill="#fff" stroke="#1e1b4b" strokeWidth="1.5" /><path d={`M0 0 V-5 M0 0 L${4 * Math.sin(TAU * p)} ${-4 * Math.cos(TAU * p)}`} stroke="#1e1b4b" strokeWidth="1.3" strokeLinecap="round" /></g> : null}
            </g>
          </g>
        ))}
        {/* the phone */}
        {i >= 2 ? <Glow x={me.x} y={me.y} r={15} /> : null}
        <Block x={me.x - 5} y={me.y - 9} w={10} h={18} rx={2} color="#111827" stroke="#e2e8f0" />
        <rect x={me.x - 3.5} y={me.y - 6.5} width="7" height="12" fill={i >= 2 ? "#facc15" : "#7dd3fc"} />
      </g>
    );
  },
};

/* ---------------- electromagnetic wave ---------------- */

const emwave: Mech = {
  title: t("How an electromagnetic wave is made", "Ինչպես է առաջանում էլեկտրամագնիսական ալիքը", "Как возникает электромагнитная волна"),
  caps: [
    t("Charges run up and down an antenna: the current changes all the time.", "Լիցքերը ալեհավաքով վեր ու վար են վազում․ հոսանքն անընդհատ փոխվում է։", "Заряды бегают вверх-вниз по антенне: ток всё время меняется."),
    t("A changing electric field creates a magnetic field around it.", "Փոփոխվող էլեկտրական դաշտը իր շուրջը ստեղծում է մագնիսական դաշտ։", "Переменное электрическое поле создаёт вокруг себя магнитное поле."),
    t("A changing magnetic field in its turn creates an electric field, and so on: the fields support each other and leave the antenna.", "Փոփոխվող մագնիսական դաշտն էլ իր հերթին ստեղծում է էլեկտրական դաշտ և այսպես շարունակ․ դաշտերը պահում են իրար և հեռանում ալեհավաքից։", "Переменное магнитное поле, в свою очередь, создаёт электрическое и так далее: поля поддерживают друг друга и уходят от антенны."),
    t("The wave travels at c = 3·10⁸ m/s. E and B are perpendicular to each other and to the direction of travel. Maxwell predicted it, Hertz proved it in 1888.", "Ալիքը տարածվում է c = 3·10⁸ մ/վ արագությամբ։ E-ն և B-ն ուղղահայաց են իրար և տարածման ուղղությանը։ Մաքսվելը կանխատեսեց այն, Հերցը ապացուցեց 1888 թվականին։", "Волна бежит со скоростью c = 3·10⁸ м/с. E и B перпендикулярны друг другу и направлению распространения. Максвелл предсказал её, Герц доказал в 1888 году."),
  ],
  draw: (i, p) => {
    // E is vertical, B points out of the plane: E × B looks along the way the wave runs
    const ph = TAU * p, x0 = 44, y0 = 108, end = [0, 70, 140, 262][i];
    const wave = (x: number) => -Math.sin(ph - (TAU * (x - x0)) / 104) * (i === 3 ? 1 : clamp((x0 + end - x) / 34, 0, 1));
    const E = (x: number): Pt => [x, y0 - 50 * wave(x)], B = (x: number): Pt => [x - 20 * wave(x), y0 + 26 * wave(x)];
    const xs = Array.from({ length: Math.floor(end / 4) + 1 }, (_, k) => x0 + k * 4);
    const field = (f: (x: number) => Pt, c: string) => (
      <g>
        <path d={`${line([[x0, y0], ...xs.map(f)])} L${x0 + end} ${y0} Z`} fill={c} opacity="0.13" />
        {xs.filter((_, k) => k % 3 === 1).map((x) => { const [a, b] = f(x); return <Arrow key={x} x1={x} y1={y0} x2={a} y2={b} color={c} width={1.3} head={5} />; })}
        <path d={line(xs.map(f))} fill="none" stroke={c} strokeWidth="2.4" />
      </g>
    );
    const swing = Math.sin(ph), current = Math.cos(ph);
    return (
      <g>
        <Shadow x={28} y={196} r={22} />
        <Block x={14} y={184} w={28} h={10} rx={2} color="#475569" lit="bar" />
        <Block x={25} y={42} w={6} h={60} rx={3} color="#c98a4b" lit="rod" /><Block x={25} y={114} w={6} h={72} rx={3} color="#c98a4b" lit="rod" />
        <Block x={22} y={101} w={12} h={14} rx={2} color="#334155" />
        <line x1={x0} x2="312" y1={y0} y2={y0} stroke="#94a3b8" strokeDasharray="4 3" />
        {/* charge sloshes between the two halves of the antenna */}
        {[0, 1, 2].map((k) => { const a = Math.abs(swing), up = swing > 0 ? "#e11d48" : "#2563eb", down = swing > 0 ? "#2563eb" : "#e11d48", s = swing > 0; return <g key={k} opacity={clamp(a * 3.4 - k * 0.8, 0, 1)}>{[[52 + k * 15, up, s], [174 - k * 15, down, !s]].map(([y, c, plus]) => <g key={`${y}`}><Ball x={28} y={y as number} r={5.5} color={c as string} /><text x="28" y={(y as number) + 3.6} textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">{plus ? "+" : "−"}</text></g>)}</g>; })}
        {Math.abs(current) > 0.15 ? <Arrow x1={10} y1={108 + 24 * current} x2={10} y2={108 - 24 * current} color="#059669" width={2.4} label="I" /> : null}
        {i === 1 ? <><ellipse cx={x0 + 26} cy={y0} rx="30" ry="10" fill="none" stroke="#2563eb" strokeWidth={0.5 + 2 * Math.abs(current)} opacity={0.25 + 0.75 * Math.abs(current)} /><Tag x={x0 + 70} y={y0 + 18} color="#2563eb">B</Tag></> : null}
        {i >= 2 ? field(B, "#2563eb") : null}
        {i >= 1 ? field(E, "#e11d48") : null}
        {i >= 1 ? <Tag x={x0 + 26} y={46} color="#e11d48">E</Tag> : null}
        {i >= 2 ? <Tag x={x0 + 26} y={154} color="#2563eb">B</Tag> : null}
        {i === 3 ? <Arrow x1={230} y1={186} x2={290} y2={186} color="#059669" label="c" /> : null}
      </g>
    );
  },
};

/* ---------------- inside a proton ---------------- */

const proton_: Mech = {
  title: t("Zooming into matter", "Մոտեցում նյութի խորքը", "Вглубь вещества"),
  caps: [
    t("An atom is about 10⁻¹⁰ m across: a tiny nucleus with electrons around it.", "Ատոմի չափը մոտ 10⁻¹⁰ մ է․ փոքրիկ միջուկ և նրա շուրջ էլեկտրոններ։", "Размер атома около 10⁻¹⁰ м: крошечное ядро и электроны вокруг."),
    t("The nucleus is 10 000 times smaller, about 10⁻¹⁴ m, and is made of protons and neutrons.", "Միջուկը 10 000 անգամ փոքր է, մոտ 10⁻¹⁴ մ, և կազմված է պրոտոններից ու նեյտրոններից։", "Ядро в 10 000 раз меньше, около 10⁻¹⁴ м, и состоит из протонов и нейтронов."),
    t("A proton is made of three quarks: two up quarks (+2/3) and one down quark (−1/3). Total charge +1.", "Պրոտոնը կազմված է երեք քվարկից․ երկու u քվարկ (+2/3) և մեկ d քվարկ (−1/3)։ Ընդհանուր լիցքը +1 է։", "Протон состоит из трёх кварков: двух u-кварков (+2/3) и одного d-кварка (−1/3). Суммарный заряд +1."),
    t("A neutron is one up and two down quarks: 2/3 − 1/3 − 1/3 = 0. Gluons hold the quarks together with the strong interaction.", "Նեյտրոնը մեկ u և երկու d քվարկ է․ 2/3 − 1/3 − 1/3 = 0։ Գլյուոնները քվարկները պահում են իրար ուժեղ փոխազդեցությամբ։", "Нейтрон — один u- и два d-кварка: 2/3 − 1/3 − 1/3 = 0. Глюоны удерживают кварки сильным взаимодействием."),
  ],
  draw: (i, p, lang) => {
    const m = L(t("m", "մ", "м"), lang), cx = 160, cy = 102;
    // each step flies in from the scale of the one before
    const near = i ? lerp(0.25, 1, ease(p * 2.5)) : 1;
    if (i === 0) return (
      <g>
        <Glow x={cx} y={cy} r={96} cool opacity={0.55} />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={cx} cy={cy} rx={k ? 84 : 40} ry={k ? 34 : 17} fill="none" stroke="#7aa2d6" strokeWidth="1.2" transform={`rotate(${k ? (k === 1 ? 32 : -32) : 90} ${cx} ${cy})`} />)}
        {Array.from({ length: 6 }, (_, k) => {
          const o = k < 2 ? 0 : k < 4 ? 1 : 2, tilt = ((o ? (o === 1 ? 32 : -32) : 90) * Math.PI) / 180, a = TAU * ((o ? 1 : 2) * p * (o === 2 ? -1 : 1) + (k % 2) / 2) + o;
          const x = (o ? 84 : 40) * Math.cos(a), y = (o ? 34 : 17) * Math.sin(a);
          return <g key={k}>{electron(cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt), 5)}</g>;
        })}
        <Nucleus x={cx} y={cy} n={12} r={2} />
        <Tag x={cx} y={212}>10⁻¹⁰ {m}</Tag>
      </g>
    );
    if (i === 1) return (
      <g>
        <g transform={`translate(${cx} ${cy}) scale(${near}) rotate(${4 * Math.sin(TAU * p)})`}><Nucleus x={0} y={0} n={12} r={19} /></g>
        <Tag x={cx} y={212}>10⁻¹⁴ {m}</Tag>
      </g>
    );
    const qs = i === 2 ? ["u", "u", "d"] : ["u", "d", "d"];
    const at = qs.map((_, k): Pt => { const a = (k / 3) * TAU - Math.PI / 2; return [40 * Math.cos(a) + 5 * Math.sin(TAU * p + k * 2), 40 * Math.sin(a) + 5 * Math.cos(TAU * 2 * p + k)]; });
    return (
      <g>
        <g transform={`translate(${cx} ${cy}) scale(${near})`}>
          <Shadow x={0} y={88} r={60} />
          <Ball x={0} y={0} r={82} color={i === 2 ? "#f7a8b4" : "#b3bfce"} opacity={0.75} />
          {/* gluons: springs that hold the quarks */}
          {at.map((a, k) => {
            const b = at[(k + 1) % 3], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
            return <path key={k} d={line(Array.from({ length: 41 }, (_, j): Pt => { const f = j / 40, [x, y] = along([a, b], f), w = 5 * Math.sin(TAU * (6 * f - 2 * p)) * Math.sin(Math.PI * f); return [x + nx * w, y + ny * w]; }))} fill="none" stroke="#4d7c0f" strokeWidth="2.2" />;
          })}
          {qs.map((q, k) => <g key={k}><Ball x={at[k][0]} y={at[k][1]} r={18} color={q === "u" ? "#f97316" : "#3b82f6"} /><text x={at[k][0]} y={at[k][1] + 1} textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff">{q}</text><text x={at[k][0]} y={at[k][1] + 11} textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#fff">{q === "u" ? "+2/3" : "−1/3"}</text></g>)}
        </g>
        <Tag x={cx} y={212}>{i === 2 ? "p = uud: +2/3 +2/3 −1/3 = +1" : "n = udd: +2/3 −1/3 −1/3 = 0"}</Tag>
      </g>
    );
  },
};

export const PHYS_B: Record<string, Mech> = { fission, fusion, reactor, pn, transistor, stars, expansion, radio, laser, gps, emwave, proton: proton_ };
