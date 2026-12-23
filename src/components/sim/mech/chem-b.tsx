"use client";

import { CPK } from "@/lib/sim/molecule";
import { Arrow } from "../kit";
import { L, t, un } from "../labels";
import { Atom, Beaker, blob, Bond, Bubbles, Burner, Fire, Molec, Surface, TAU } from "../widgets/flame";
import { blend, jig, lerp, seg, spread, Steam } from "./chem-a";
import { Ball, Block, ease, electron, Glow, scatter, Shadow, Tag } from "./draw";
import type { Mech } from "./types";

const H = "#e2e8f0", C = CPK.C, O = CPK.O;
const el = (n: number) => Array.from({ length: n }, (_, k) => k);
type Pt = readonly [number, number];

/** A pipe: the wall, the light on it and what flows inside as dashes, forward with p. */
function Pipe({ d, w = 9, color = "#e2e8f0", flow, p = 0 }: { d: string; w?: number; color?: string; flow?: string; p?: number }) {
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={d} stroke="#64748b" strokeWidth={w + 2} /><path d={d} stroke={color} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.35} opacity="0.4" />
      {flow ? <path d={d} stroke={flow} strokeWidth={w * 0.36} strokeDasharray="5 9" strokeDashoffset={-42 * p} strokeLinecap="round" /> : null}
    </g>
  );
}

/** A steel tank with domed ends; `cut` shows what is inside. */
function Tank({ x, y, w, h, color = "#cbd5e1", cut }: { x: number; y: number; w: number; h: number; color?: string; cut?: string }) {
  return (
    <g>
      <Block x={x} y={y} w={w} h={h} rx={w * 0.3} color={color} lit="rod" stroke="#64748b" />
      {cut ? <rect x={x + 6} y={y + 7} width={w - 12} height={h - 14} rx={w * 0.22} fill={cut} stroke="#64748b" strokeWidth="0.8" /> : null}
    </g>
  );
}

/* ---------------- polymerisation ---------------- */

const polymer: Mech = {
  title: t("Polymerisation of ethylene", "Էթիլենի պոլիմերացում", "Полимеризация этилена"),
  caps: [
    t("Many small ethylene molecules CH₂=CH₂, each with a double bond. They are the monomers.", "Էթիլենի շատ փոքր մոլեկուլներ CH₂=CH₂, յուրաքանչյուրը կրկնակի կապով։ Դրանք մոնոմերներն են։", "Много маленьких молекул этилена CH₂=CH₂, у каждой двойная связь. Это мономеры."),
    t("Heat, pressure and a catalyst open one half of each double bond. Every carbon gets a free hand.", "Ջերմությունը, ճնշումը և կատալիզատորը բացում են յուրաքանչյուր կրկնակի կապի կեսը։ Յուրաքանչյուր ածխածին ստանում է ազատ «ձեռք»։", "Нагрев, давление и катализатор раскрывают половину каждой двойной связи. У каждого углерода появляется свободная «рука»."),
    t("The opened units join hand to hand into one very long chain: polyethylene (−CH₂−CH₂−)ₙ.", "Բացված միավորները միանում են իրար և կազմում մեկ շատ երկար շղթա․ պոլիէթիլեն (−CH₂−CH₂−)ₙ։", "Раскрытые звенья соединяются друг с другом в одну очень длинную цепь: полиэтилен (−CH₂−CH₂−)ₙ."),
  ],
  draw: (i, p, lang) => {
    const k = i === 2 ? ease(p) : 0, open = i === 0 ? 0 : i === 1 ? ease(p) : 1;
    // carbon atoms: five flat C₂H₄ molecules that become one zigzag chain
    const atoms = el(10).map((n) => {
      const m = Math.floor(n / 2), q = n % 2, c = jig(p, m, i === 1 ? 2.4 : 2), turn = [0.2, -0.35, 0.1, 0.4, -0.2][m];
      const mx = 48 + m * 56, my = m % 2 ? 142 : 70, s = q ? 1 : -1;
      const x = lerp(mx + c.x * (1 - k) + s * 13 * Math.cos(turn), 34 + n * 28, k), y = lerp(my + c.y * (1 - k) + s * 13 * Math.sin(turn), 106 + (q ? 9 : -9), k);
      const dir = q ? turn : turn + Math.PI, chain = q ? Math.PI / 2 : -Math.PI / 2; // hydrogens: 120° apart at C=C, then to one side of the zigzag
      const at = (o: number): Pt => { const a = lerp(dir + o * 1.05, q ? chain + o * 0.6 : chain + TAU + o * 0.6, k); return [x + Math.cos(a) * 17, y + Math.sin(a) * 17]; };
      return { x, y, dir, h: [at(-1), at(1)] };
    });
    return (
      <g>
        {k > 0 ? <g opacity={k}><Bond a={[8, 115]} b={[atoms[0].x, atoms[0].y]} /><Bond a={[312, 97]} b={[atoms[9].x, atoms[9].y]} /></g> : null}
        {atoms.map((a, n) => (
          <g key={`b${n}`}>
            {a.h.map((h, j) => <Bond key={j} a={[a.x, a.y]} b={h} w={3.4} />)}
            {n % 2 === 0 ? <g><Bond a={[a.x, a.y]} b={[atoms[n + 1].x, atoms[n + 1].y]} order={2} opacity={1 - open} />{open ? <Bond a={[a.x, a.y]} b={[atoms[n + 1].x, atoms[n + 1].y]} opacity={open} /> : null}</g>
              : n < 9 && k > 0.6 ? <Bond a={[a.x, a.y]} b={[atoms[n + 1].x, atoms[n + 1].y]} opacity={(k - 0.6) / 0.4} /> : null}
          </g>
        ))}
        {atoms.map((a, n) => (
          <g key={n}>
            {a.h.map((h, j) => <Ball key={j} x={h[0]} y={h[1]} r={5} color={H} />)}
            <Atom x={a.x} y={a.y} r={9} c={C} label="C" />
            {open > 0 && k < 0.8 ? <g opacity={open}>{electron(a.x + Math.cos(a.dir) * lerp(3, 13, open), a.y + Math.sin(a.dir) * lerp(3, 13, open), 3)}</g> : null}
          </g>
        ))}
        <Tag x={160} y={204} color="#4f46e5">{i === 0 ? "n CH₂=CH₂" : i === 1 ? "n ·CH₂−CH₂·" : "n CH₂=CH₂ → (−CH₂−CH₂−)ₙ"}</Tag>
        {i === 2 ? <Tag x={160} y={34}>{L(t("polyethylene", "պոլիէթիլեն", "полиэтилен"), lang)}</Tag> : null}
      </g>
    );
  },
};

/* ---------------- rusting ---------------- */

/** A drop of water lying on metal, with a bright spot from the window. */
const Drop = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => {
  const d = `M${x - w},${y} C${x - w * 1.06},${y - h * 0.7} ${x - w * 0.55},${y - h} ${x},${y - h} C${x + w * 0.55},${y - h} ${x + w * 1.06},${y - h * 0.7} ${x + w},${y} Z`;
  return <g><path d={d} fill="url(#mat-water)" opacity="0.7" /><path d={d} fill="url(#mat-glass)" stroke="#5b9fce" /><path d={`M${x - w * 0.72},${y - h * 0.55} Q${x - w * 0.5},${y - h * 0.86} ${x - w * 0.12},${y - h * 0.88}`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.85" /></g>;
};

const corrosion: Mech = {
  title: t("How iron rusts", "Ինչպես է երկաթը ժանգոտում", "Как ржавеет железо"),
  caps: [
    t("Iron in contact with water and oxygen from the air. Without either of them, iron does not rust.", "Երկաթը շփվում է ջրի և օդի թթվածնի հետ։ Դրանցից որևէ մեկի բացակայության դեպքում երկաթը չի ժանգոտում։", "Железо соприкасается с водой и кислородом воздуха. Без любого из них железо не ржавеет."),
    t("Under the drop iron atoms lose electrons: Fe → Fe²⁺ + 2e⁻. The electrons travel through the metal to the edge of the drop.", "Կաթիլի տակ երկաթի ատոմները կորցնում են էլեկտրոններ․ Fe → Fe²⁺ + 2e⁻։ Էլեկտրոնները մետաղի միջով շարժվում են դեպի կաթիլի եզրը։", "Под каплей атомы железа теряют электроны: Fe → Fe²⁺ + 2e⁻. Электроны идут по металлу к краю капли."),
    t("At the edge oxygen and water take the electrons and form OH⁻. Fe²⁺ and OH⁻ meet and, with more oxygen, become rust Fe₂O₃·nH₂O.", "Եզրում թթվածինը և ջուրը վերցնում են էլեկտրոնները և առաջացնում OH⁻։ Fe²⁺-ը և OH⁻-ը հանդիպում են և թթվածնի հետ վերածվում ժանգի՝ Fe₂O₃·nH₂O։", "На краю кислород и вода забирают электроны и образуют OH⁻. Fe²⁺ и OH⁻ встречаются и с кислородом превращаются в ржавчину Fe₂O₃·nH₂O."),
    t("Protection: paint or oil keeps water and air away; a coat of zinc corrodes first and saves the iron.", "Պաշտպանություն․ ներկը կամ յուղը կտրում են ջուրը և օդը, իսկ ցինկի շերտը քայքայվում է առաջինը և փրկում երկաթը։", "Защита: краска или масло не пускают воду и воздух; слой цинка разрушается первым и спасает железо."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p), pit = i === 0 ? 0 : i === 1 ? 5 * k : i === 2 ? 5 + 3 * k : 0;
    const metal = `M0,140 L${160 - pit * 5},140 Q160,${140 + pit * 2} ${160 + pit * 5},140 L320,140 L320,196 L0,196 Z`;
    const rust = i === 2 ? el(30).map((n) => { const s = n % 2 ? 1 : -1, d = 34 + ((n * 17) % 30); return { x: 160 + s * d, y: 138 - ((n * 7) % 9) * (1 - Math.abs(d - 48) / 30), r: 2.6 + (n % 3), at: 0.35 + n * 0.012 }; }) : [];
    const o2 = (x: number, y: number, n: number) => { const m = jig(p, n, 5); return <Molec key={n} f="O2" x={x + m.x} y={y + m.y} a={n + Math.sin(TAU * p + n)} k={1.2} />; };
    if (i === 3) {
      return (
        <g>
          <Block x={0} y={140} w={320} h={56} color="#8a94a3" />
          <text x="160" y="176" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">Fe</text>
          <Block x={0} y={129} w={154} h={11} color="#2f7dd1" lit="bar" /><Block x={166} y={129} w={154} h={11} color="#d3dbe5" lit="bar" stroke="#94a3b8" />
          <path d="M166,140 L154,140 L154,129 M166,129 L166,140" fill="none" stroke="#475569" />
          <Drop x={78} y={129} w={46} h={36} /><Drop x={244} y={129} w={50} h={44} />
          {[0, 1].map((n) => { const q = (p + n / 2) % 1; return <Atom key={n} x={232 + n * 26} y={lerp(130, 98, q)} r={9} c="#8b98a9" label="Zn²⁺" opacity={Math.min(1, q * 6, (1 - q) * 5)} />; })}
          {[0, 1, 2].map((n) => { const q = (p + n / 3) % 1; return <g key={n} opacity={Math.min(1, q * 5, (1 - q) * 5)}>{electron(lerp(236, 184, q), 134.5 + 14 * Math.sin(q * 3.1), 3.4)}</g>; })}
          {o2(40, 52, 1)}{o2(110, 40, 2)}{o2(206, 44, 3)}{o2(290, 56, 4)}
          <Tag x={78} y={212}>{L(t("paint", "ներկ", "краска"), lang)}</Tag>
          <Tag x={244} y={212}>{L(t("zinc coating", "ցինկապատում", "оцинковка"), lang)}</Tag>
        </g>
      );
    }
    return (
      <g>
        <path d={metal} fill="#8a94a3" /><path d={metal} fill="url(#lit-face)" />
        <text x="30" y="184" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">Fe</text>
        <Drop x={160} y={140} w={92} h={66} />
        {pit ? <path d={`M${160 - pit * 5},140 Q160,${140 + pit * 2} ${160 + pit * 5},140 Z`} fill="#4d9fd6" /> : null}
        {o2(48, 46, 1)}{o2(272, 40, 2)}{o2(168, 34, 5)}
        {i === 2 ? null : <g>{o2(76, 96, 3)}{o2(250, 92, 4)}</g>}
        {[0, 1, 2, 3].map((n) => { const m = jig(p, n + 9, 3); return i === 0 ? <Molec key={n} f="H2O" x={118 + n * 30 + m.x} y={108 + (n % 2) * 14 + m.y} a={n * 2} k={1.1} /> : null; })}
        {i >= 1 ? [0, 1, 2].map((n) => { const s = i === 1 ? seg(p, n * 0.12, 0.5 + n * 0.12) : 1 - 0.75 * seg(p, 0.1 + n * 0.08, 0.6 + n * 0.08), m = jig(p, n, 1.5), out = n === 1 ? 0 : n - 1; return <Atom key={n} x={160 + out * (i === 1 ? 32 * s : lerp(54, 32, s)) + m.x} y={(i === 1 ? lerp(144, n === 1 ? 92 : 104, s) : lerp(n === 1 ? 122 : 130, n === 1 ? 92 : 104, s)) + m.y} r={i === 1 ? lerp(5, 11, s) : 11} c={CPK.Fe} label="Fe²⁺" opacity={i === 2 ? Math.min(1, s * 2) : 1} />; }) : null}
        {i >= 1 ? el(6).map((n) => { const s = n % 2 ? 1 : -1, q = (p + n / 6) % 1; return <g key={n} opacity={Math.min(1, q * 8, (1 - q) * 8)}>{electron(160 + s * lerp(8, 84, q), 146 + 17 * Math.sin(q * Math.PI), 3.6)}</g>; }) : null}
        {i === 2 ? [-1, 1].map((s) => {
          const inn = seg(p, 0, 0.35), go = seg(p, 0.35, 0.7);
          return (
            <g key={s}>
              {inn < 1 ? <Molec f="O2" x={160 + s * lerp(100, 78, inn)} y={lerp(86, 126, inn)} a={s} k={1.2} /> : <g opacity={1 - seg(p, 0.62, 0.8)}><Atom x={160 + s * lerp(80, 60, go)} y={lerp(128, 120, go)} r={9} c={O} label="OH⁻" /><Atom x={160 + s * lerp(66, 44, go)} y={lerp(112, 124, go)} r={9} c={O} label="OH⁻" /></g>}
            </g>
          );
        }) : null}
        {rust.map((r, n) => { const s = seg(p, r.at, r.at + 0.3); return s > 0 ? <Ball key={n} x={r.x} y={r.y} r={r.r * s} color={["#b45309", "#9a3412", "#c2611a"][n % 3]} /> : null; })}
        <Tag x={160} y={212}>{i === 1 ? "Fe → Fe²⁺ + 2e⁻" : i === 2 ? "O₂ + 2H₂O + 4e⁻ → 4OH⁻" : L(t("iron + water + oxygen", "երկաթ + ջուր + թթվածին", "железо + вода + кислород"), lang)}</Tag>
      </g>
    );
  },
  h: 220,
};

/* ---------------- blast furnace ---------------- */

/** Half the width of the shaft at height y: narrow throat, wide belly, narrower hearth. */
const shaft = (y: number) => (y < 142 ? lerp(27, 50, (y - 30) / 112) : y < 168 ? lerp(50, 38, (y - 142) / 26) : 38);
const wall = (o: number) => { const ys = [28, 142, 168, 206]; return `${ys.map((y, n) => `${n ? "L" : "M"}${160 - shaft(y) - o},${y}`).join(" ")} ${ys.reverse().map((y) => `L${160 + shaft(y) + o},${y}`).join(" ")} Z`; };

const blastfurnace: Mech = {
  title: t("Making iron in a blast furnace", "Չուգունի ստացումը դոմնային վառարանում", "Получение чугуна в доменной печи"),
  caps: [
    t("Iron ore (Fe₂O₃), coke (C) and limestone are loaded at the top; hot air is blown in at the bottom.", "Վերևից լցվում են երկաթի հանքաքար (Fe₂O₃), կոքս (C) և կրաքար, ներքևից փչվում է տաք օդ։", "Сверху загружают железную руду (Fe₂O₃), кокс (C) и известняк; снизу вдувают горячий воздух."),
    t("Coke burns in the hot air: C + O₂ → CO₂. This heats the furnace to about 1500 °C.", "Կոքսն այրվում է տաք օդում․ C + O₂ → CO₂։ Սա վառարանը տաքացնում է մինչև մոտ 1500 °C։", "Кокс горит в горячем воздухе: C + O₂ → CO₂. Это разогревает печь примерно до 1500 °C."),
    t("Higher up CO₂ meets more coke and becomes carbon monoxide: CO₂ + C → 2CO.", "Ավելի վերևում CO₂-ը հանդիպում է կոքսին և վերածվում ածխածնի մոնօքսիդի․ CO₂ + C → 2CO։", "Выше CO₂ встречается с коксом и превращается в угарный газ: CO₂ + C → 2CO."),
    t("CO takes oxygen from the ore: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Molten iron and slag flow to the bottom.", "CO-ն հանքաքարից խլում է թթվածինը․ Fe₂O₃ + 3CO → 2Fe + 3CO₂։ Հալված երկաթը և խարամը հոսում են ներքև։", "CO отнимает кислород у руды: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Расплавленное железо и шлак стекают вниз."),
  ],
  draw: (i, p, lang) => {
    const zone = [0, 158, 124, 74][i], step = 15;
    const gas = i === 0 ? null : i === 1 ? ["O2", "CO2"] : i === 2 ? ["CO2", "CO"] : ["CO", "CO2"];
    const span = i === 1 ? [160, 134] : i === 2 ? [142, 104] : [98, 46];
    return (
      <g>
        <Block x={0} y={206} w={320} h={26} color="#a89c8c" />
        <path d={wall(11)} fill="#a5492f" stroke="#6b2a18" /><path d={wall(11)} fill="url(#lit-rod)" opacity="0.7" />
        {el(11).map((n) => { const y = 36 + n * 16; return <path key={n} d={`M${160 - shaft(y) - 11},${y} h11 M${160 + shaft(y)},${y} h11`} stroke="#6b2a18" strokeWidth="0.8" />; })}
        <path d={wall(0)} fill="#4a2417" />
        {/* the charge sinks by one pair of layers per loop: coke, then ore with limestone */}
        {el(17).map((n) => {
          const y = 30 + ((n + (p * 2) % 2) * step) / 2, hot = Math.max(0, Math.min(1, (y - 60) / 90)), ore = (n % 4) < 2;
          if (y > 162) return null;
          const w = shaft(y) - 4, pcs = Math.round(w / 4.2);
          return <g key={n}>{el(pcs).map((c) => <circle key={c} cx={160 - w + (c + 0.5 + (n % 2) * 0.3) * ((2 * w) / pcs)} cy={y + ((c * 5) % 3) - 1} r={3.7 + ((c + n) % 3) * 0.4} fill={blend(ore ? ((c * 7 + n) % 5 === 0 ? "#d6d3d1" : "#8f3a24") : "#2b2f36", "#ff8a1f", hot * 0.75)} />)}</g>;
        })}
        <rect x="122" y="164" width="76" height="20" fill="#fdba74" /><Glow x={160} y={160} r={56 + 3 * Math.sin(TAU * 3 * p)} opacity={0.9} />
        <Block x={122} y={180} w={76} h={8} color="#b9aea2" /><rect x="122" y="187" width="76" height="19" fill="#ff7a1a" /><rect x="122" y="187" width="76" height="3" fill="#ffd27a" />
        {el(5).map((n) => { const q = (p + n / 5) % 1; return <circle key={n} cx={134 + n * 13} cy={lerp(160, 187, q * q)} r="1.8" fill="#ffe08a" />; })}
        {zone ? <ellipse cx="160" cy={zone} rx={shaft(zone) + 2} ry="20" fill="#fef08a" opacity={0.28 + 0.14 * Math.sin(TAU * p)} /> : null}
        {gas ? el(4).map((n) => {
          const q = (p + n / 4) % 1, y = lerp(span[0], span[1], q), x = 160 + [-26, 12, -8, 28][n] * (shaft(y) / 50) * (i === 1 ? lerp(1.5, 0.8, q) : 1) + Math.sin(q * 6 + n) * 3, late = seg(q, 0.35, 0.6);
          return <g key={n} opacity={Math.min(1, q * 7, (1 - q) * 7)}><circle cx={x} cy={y} r="13" fill="#fff" opacity="0.7" />{late < 1 ? <Molec f={gas[0]} x={x} y={y} a={q * 2 + n} opacity={1 - late} /> : null}{late > 0 ? <Molec f={gas[1]} x={x} y={y} a={q * 2 + n} opacity={late} /> : null}</g>;
        }) : null}
        <Pipe d="M8,166 L118,166" color="#cbd5e1" flow="#e11d48" p={p} /><Pipe d="M312,166 L202,166" color="#cbd5e1" flow="#e11d48" p={p} />
        <Pipe d="M208,202 L246,204" w={6} color="#ff7a1a" /><Pipe d="M208,185 L246,187" w={5} color="#b9aea2" />
        <path d="M118,28 L136,12 L184,12 L202,28 Z" fill="#64748b" /><path d="M118,28 L136,12 L184,12 L202,28 Z" fill="url(#lit-rod)" />
        <Tag x={6} y={154} color="#be123c" anchor="start">{L(t("hot air", "տաք օդ", "горячий воздух"), lang)}</Tag>
        <Tag x={196} y={14} anchor="start">Fe₂O₃ + C + CaCO₃</Tag>
        <Tag x={252} y={208} anchor="start" color="#c2410c">Fe</Tag>
        <Tag x={252} y={191} anchor="start" color="#57534e">{L(t("slag", "խարամ", "шлак"), lang)}</Tag>
        {zone ? <Tag x={160} y={225} color="#4f46e5">{["", "C + O₂ → CO₂", "CO₂ + C → 2CO", "Fe₂O₃ + 3CO → 2Fe + 3CO₂"][i]}</Tag> : null}
      </g>
    );
  },
  h: 232,
};

/* ---------------- Haber process ---------------- */

/** Molecules riding along a broken line, `n` at a time. */
function Ride({ way, f, p, k = 1 }: { way: Pt[]; f: string[]; p: number; k?: number }) {
  const len = way.slice(1).map((b, n) => Math.hypot(b[0] - way[n][0], b[1] - way[n][1])), all = len.reduce((a, b) => a + b, 0);
  return (
    <g>
      {f.map((m, j) => {
        const q = (p + j / f.length) % 1;
        let d = q * all, n = 0;
        while (n < len.length - 1 && d > len[n]) d -= len[n++];
        const s = d / len[n];
        return <Molec key={j} f={m} k={k} x={lerp(way[n][0], way[n + 1][0], s)} y={lerp(way[n][1], way[n + 1][1], s)} a={j * 2 + Math.sin(TAU * p + j) * 0.6} opacity={Math.min(1, q * 9, (1 - q) * 9)} />;
      })}
    </g>
  );
}

const haber: Mech = {
  title: t("Making ammonia: the Haber process", "Ամոնիակի ստացում․ Հաբերի եղանակ", "Синтез аммиака: процесс Габера"),
  caps: [
    t("Nitrogen from the air and hydrogen from natural gas are mixed 1 : 3.", "Օդի ազոտը և բնական գազից ստացված ջրածինը խառնվում են 1 ։ 3 հարաբերությամբ։", "Азот из воздуха и водород из природного газа смешивают в отношении 1 : 3."),
    t("In the reactor (about 450 °C, 200 atm, iron catalyst) part of the gases react: N₂ + 3H₂ ⇌ 2NH₃.", "Ռեակտորում (մոտ 450 °C, 200 մթն, երկաթե կատալիզատոր) գազերի մի մասը փոխազդում է․ N₂ + 3H₂ ⇌ 2NH₃։", "В реакторе (около 450 °C, 200 атм, железный катализатор) часть газов реагирует: N₂ + 3H₂ ⇌ 2NH₃."),
    t("The mixture is cooled: ammonia turns liquid and is drained off. Unreacted N₂ and H₂ go back into the reactor.", "Խառնուրդը սառեցվում է․ ամոնիակը հեղուկանում և հեռացվում է։ Չփոխազդած N₂-ը և H₂-ը վերադառնում են ռեակտոր։", "Смесь охлаждают: аммиак сжижается и отводится. Непрореагировавшие N₂ и H₂ возвращаются в реактор."),
  ],
  draw: (i, p, lang) => {
    const on = i === 2;
    return (
      <g>
        <Pipe d="M0,80 L34,80 L34,110 L112,110" w={14} color="#8ea2bd" /><Pipe d="M0,146 L34,146 L34,110" w={14} color="#8ea2bd" />
        <Pipe d="M176,80 L222,80" w={14} color="#8ea2bd" /><Pipe d="M256,152 L256,198" w={12} color="#8ea2bd" />
        {on ? <Pipe d="M234,62 L234,26 L84,26 L84,104" w={9} color="#eef2f7" flow="#2563eb" p={p} /> : null}
        <Tank x={108} y={48} w={70} h={122} color="#d8a08f" cut="#e8c0ae" />
        {[74, 104, 134].map((y) => <g key={y}>{el(9).map((n) => <Ball key={n} x={119 + n * 6} y={y + (n % 2) * 3} r={3.6} color="#6b7280" />)}</g>)}
        <Glow x={143} y={108} r={52} opacity={i ? 0.28 + 0.06 * Math.sin(TAU * p) : 0.12} />
        <Tank x={220} y={54} w={72} h={102} color="#a9c8ea" cut="#c3d9f2" />
        <path d="M226,70 H284 V80 H232 V90 H284 V100 H226" fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinejoin="round" /><path d="M226,70 H284 V80 H232 V90 H284 V100 H226" fill="none" stroke="#dbeafe" strokeWidth="1.4" strokeDasharray="5 5" strokeDashoffset={-30 * p} />
        {i === 0 ? <g><Ride way={[[4, 80], [34, 80], [34, 110], [108, 110]]} f={["N2"]} p={p} /><Ride way={[[4, 146], [34, 146], [34, 110], [108, 110]]} f={["H2", "H2", "H2"]} p={p + 0.15} /></g> : null}
        {i >= 1 ? <Ride way={[[40, 110], [108, 110]]} f={["N2", "H2", "H2", "H2"]} p={p} /> : null}
        {i >= 1 ? (() => {
          // N₂ + 3H₂ meet on the grains of the catalyst and leave as 2NH₃
          const s = i === 1 ? seg(p, 0.25, 0.5) : 0, go = i === 1 ? seg(p, 0.55, 0.95) : 0;
          return i === 1 ? (
            <g>
              {s < 1 ? <g opacity={1 - seg(p, 0.42, 0.52)}><Molec f="N2" x={143} y={lerp(112, 121, s)} />{[-22, 0, 22].map((d, n) => <Molec key={d} f="H2" x={143 + d * (1 - 0.35 * s)} y={lerp(92 + n * 4, 126 + (d ? -2 : 4), s)} a={n} />)}</g> : null}
              {s > 0.7 ? <g opacity={seg(p, 0.45, 0.55)}><Molec f="NH3" x={lerp(134, 126, go)} y={lerp(122, 90, go)} k={1.1} /><Molec f="NH3" x={lerp(152, 160, go)} y={lerp(122, 90, go)} k={1.1} /></g> : null}
              <Molec f="N2" x={126 + jig(p, 3).x} y={62 + jig(p, 3).y} /><Molec f="H2" x={160 + jig(p, 5).x} y={64 + jig(p, 5).y} /><Molec f="H2" x={128 + jig(p, 7).x} y={150 + jig(p, 7).y} /><Molec f="NH3" x={158 + jig(p, 8).x} y={152 + jig(p, 8).y} />
            </g>
          ) : el(6).map((n) => { const d = spread(6, 118, 58, 50, 98, 2)[n], m = jig(p, n); return <Molec key={n} f={["N2", "H2", "NH3", "H2", "H2", "NH3"][n]} x={d.x + m.x} y={d.y + m.y} a={n + Math.sin(TAU * p)} />; });
        })() : null}
        {on ? (
          <g>
            <Ride way={[[180, 80], [222, 80]]} f={["NH3", "H2", "N2"]} p={p} k={0.9} />
            {el(5).map((n) => { const q = (p + n / 5) % 1; return <circle key={n} cx={236 + n * 10} cy={lerp(103, 133, q * q)} r={1.2 + 1.2 * Math.min(1, q * 3)} fill="#6d8cf0" />; })}
            <path d="M226,132 H286 V134 Q286,149 270,149 H242 Q226,149 226,134 Z" fill="#93b4f8" /><Surface x={256} y={132} r={30} color="#93b4f8" />
            <Ride way={[[256, 150], [256, 200]]} f={["NH3", "NH3", "NH3"]} p={p} k={0.95} />
            <Tag x={170} y={16}>{L(t("recycled N₂ + H₂", "N₂ + H₂ վերադարձ", "возврат N₂ + H₂"), lang)}</Tag>
            <Tag x={256} y={214}>{L(t("liquid ammonia", "հեղուկ ամոնիակ", "жидкий аммиак"), lang)}</Tag>
          </g>
        ) : null}
        <Tag x={14} y={66}>N₂</Tag><Tag x={14} y={166}>H₂</Tag>
        <Tag x={143} y={43}>{L(t("reactor", "ռեակտոր", "реактор"), lang)}</Tag>
        <Tag x={on ? 316 : 256} y={47} anchor={on ? "end" : "middle"}>{L(t("cooler", "սառնարան", "холодильник"), lang)}</Tag>
        <text x="143" y="184" textAnchor="middle" className="sim-small">450 °C · 200 {un("atm", lang)} · Fe</text>
        {i === 1 ? <Tag x={143} y={206} color="#4f46e5">N₂ + 3H₂ ⇌ 2NH₃ + Q</Tag> : null}
      </g>
    );
  },
};

/* ---------------- contact process ---------------- */

const contact: Mech = {
  title: t("Making sulfuric acid: the contact process", "Ծծմբական թթվի ստացում․ կոնտակտային եղանակ", "Получение серной кислоты: контактный способ"),
  caps: [
    t("Sulfur (or pyrite) is burned in air: S + O₂ → SO₂.", "Ծծումբը (կամ պիրիտը) այրվում է օդում․ S + O₂ → SO₂։", "Серу (или пирит) сжигают на воздухе: S + O₂ → SO₂."),
    t("In the contact apparatus SO₂ meets more oxygen on a V₂O₅ catalyst at about 450 °C: 2SO₂ + O₂ ⇌ 2SO₃.", "Կոնտակտային ապարատում SO₂-ը V₂O₅ կատալիզատորի վրա մոտ 450 °C-ում փոխազդում է թթվածնի հետ․ 2SO₂ + O₂ ⇌ 2SO₃։", "В контактном аппарате SO₂ на катализаторе V₂O₅ при 450 °C реагирует с кислородом: 2SO₂ + O₂ ⇌ 2SO₃."),
    t("SO₃ is absorbed in concentrated sulfuric acid, giving oleum, which is then diluted with water: SO₃ + H₂O → H₂SO₄.", "SO₃-ը կլանվում է խիտ ծծմբական թթվով՝ առաջացնելով օլեում, որը հետո նոսրացվում է ջրով․ SO₃ + H₂O → H₂SO₄։", "SO₃ поглощают концентрированной серной кислотой, получая олеум, который затем разбавляют водой: SO₃ + H₂O → H₂SO₄."),
  ],
  draw: (i, p, lang) => (
    <g>
      <Pipe d="M82,86 L122,86" w={14} /><Pipe d="M198,150 L212,150 L212,166 L232,166" w={12} />
      <Pipe d="M0,146 L18,146" w={10} flow={i ? undefined : "#38bdf8"} p={p} /><Pipe d="M268,184 L268,204 L320,204" w={9} flow={i === 2 ? "#eab308" : undefined} p={p} />
      <g>
        <Block x={14} y={62} w={70} h={116} rx={8} color="#a5593f" stroke="#6b2a18" />
        {el(7).map((r) => <path key={r} d={`M14,${76 + r * 15} H84 M${r % 2 ? 34 : 48},${62 + r * 15} v14`} stroke="#7c3b25" strokeWidth="0.8" />)}
        <path d="M22,168 V104 Q22,76 49,76 Q76,76 76,104 V168 Z" fill="#2a1712" />
        <path d="M24,166 Q30,155 40,157 Q50,150 59,157 Q70,155 74,166 Z" fill="#eab308" /><path d="M24,166 Q30,155 40,157 Q50,150 59,157 Q70,155 74,166 Z" fill="url(#lit-face)" />
        {[36, 49, 62].map((x, n) => <Fire key={x} x={x} y={160} w={14} h={i ? 22 : 34 + (n % 2) * 8} s={TAU * p + n * 2} gas />)}
        <Tank x={120} y={52} w={80} h={124} color="#cdbfe0" cut="#fdf6ec" />
        {[84, 112, 140].map((y) => <g key={y}><Block x={127} y={y} w={66} h={5} color="#64748b" />{el(8).map((n) => <Ball key={n} x={132 + n * 8} y={y - 3} r={3.8} color="#d9862b" />)}</g>)}
        <Tank x={230} y={52} w={74} h={136} color="#a9c8ea" cut="#eef7ff" />
        <path d="M240,72 H294" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        {el(5).map((n) => <circle key={n} cx={245 + n * 11} cy="76" r="1.6" fill="#64748b" />)}
        <path d="M236,158 H298 V166 Q298,181 282,181 H252 Q236,181 236,166 Z" fill="#e8d98a" /><Surface x={267} y={158} r={31} color="#e8d98a" />
      </g>
      {i === 0 ? el(3).map((n) => {
        const q = (p + n / 3) % 1, a = jig(p, n, 2), s = seg(q, 0.25, 0.5);
        return <g key={n} opacity={Math.min(1, q * 8, (1 - q) * 8)}>{s < 1 ? <Molec f="O2" x={lerp(26, 44 + n * 5, s)} y={lerp(146, 134, s) + a.y} a={n} opacity={1 - s} /> : null}{s > 0 ? <Molec f="SO2" x={lerp(46, 104, seg(q, 0.55, 1))} y={lerp(128, 86, seg(q, 0.4, 0.75))} a={n + q * 3} opacity={s} /> : null}</g>;
      }) : <Ride way={[[84, 86], [120, 86]]} f={["SO2", "O2", "SO2"]} p={p} k={0.85} />}
      {i >= 1 ? el(4).map((n) => {
        // the gas winds down through the layers of catalyst; more and more of it becomes SO₃
        const q = (p + n / 4) % 1, y = lerp(66, 158, q), x = 160 + Math.sin(q * 9 + n * 1.6) * 20, s = seg(q, 0.3 + (n % 2) * 0.25, 0.45 + (n % 2) * 0.25);
        return <g key={n} opacity={Math.min(1, q * 9, (1 - q) * 9)}>{s < 1 ? <Molec f="SO2" x={x} y={y} a={q * 4} opacity={1 - s} /> : null}{s > 0 ? <Molec f="SO3" x={x} y={y} a={q * 4} opacity={s} /> : null}</g>;
      }) : null}
      {i === 2 ? (
        <g>
          <Ride way={[[200, 150], [212, 150], [212, 166], [230, 166]]} f={["SO3", "SO3"]} p={p} k={0.8} />
          {el(18).map((n) => { const q = (p * 2 + ((n * 7) % 18) / 18) % 1; return <ellipse key={n} cx={245 + (n % 5) * 11} cy={78 + 78 * q ** 1.6} rx="1.4" ry="2.6" fill="#cdb84a" />; })}
          {el(3).map((n) => { const q = (p + n / 3) % 1; return <Molec key={n} f="SO3" x={252 + n * 15 + Math.sin(q * 6) * 3} y={lerp(152, 96, q)} a={q * 3 + n} opacity={Math.min(1, q * 8, (1 - q) * 2)} />; })}
        </g>
      ) : null}
      {[t("furnace", "վառարան", "печь"), t("contact apparatus", "կոնտակտային ապարատ", "контактный аппарат"), t("absorber", "կլանիչ", "поглотитель")].map((n, k) => <Tag key={k} x={[49, 160, 267][k]} y={k === 1 ? 30 : 46} color={k === i ? "#4f46e5" : "#64748b"}>{L(n, lang)}</Tag>)}
      <Tag x={140} y={206} color="#4f46e5">{["S + O₂ → SO₂", "2SO₂ + O₂ ⇌ 2SO₃ (V₂O₅)", "SO₃ + H₂O → H₂SO₄"][i]}</Tag>
    </g>
  ),
};

/* ---------------- soap ---------------- */

/** A soap ion: the head at (x, y), the zigzag tail of carbon atoms towards the angle `a`. */
function Soap({ x, y, a, k = 1, sway = 0 }: { x: number; y: number; a: number; k?: number; sway?: number }) {
  const pts = el(9).map((n) => `${7 + n * 3.6},${(n % 2 ? 2 : -2) + sway * (n / 8) ** 2}`).join(" ");
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((a * 180) / Math.PI).toFixed(1)}) scale(${k})`}>
      <polyline points={pts} fill="none" stroke="#1e293b" strokeWidth="4.4" strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={pts} fill="none" stroke="#7b8aa0" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <Ball x={0} y={0} r={6} color={O} />
      <path d="M-2.6,0 h5.2" stroke="#fff" strokeWidth="1.5" />
    </g>
  );
}

const soap: Mech = {
  title: t("How soap washes away grease", "Ինչպես է օճառը լվանում ճարպը", "Как мыло смывает жир"),
  caps: [
    t("A soap particle has a head that loves water and a long tail that hates water but likes fat.", "Օճառի մասնիկն ունի ջուր «սիրող» գլխիկ և երկար պոչ, որը ջուր «չի սիրում», բայց սիրում է ճարպ։", "У частицы мыла есть «любящая воду» головка и длинный хвост, который воду «не любит», зато любит жир."),
    t("The tails dig into a drop of grease; the heads stay outside in the water.", "Պոչերը մխրճվում են ճարպի կաթիլի մեջ, իսկ գլխիկները մնում են դրսում՝ ջրում։", "Хвосты погружаются в каплю жира, а головки остаются снаружи, в воде."),
    t("The grease is lifted off as a tiny ball covered with heads (a micelle) and is rinsed away with the water.", "Ճարպը պոկվում է որպես գլխիկներով պատված փոքրիկ գնդիկ (միցել) և լվացվում ջրով։", "Жир отрывается в виде маленького шарика, покрытого головками (мицелла), и смывается водой."),
  ],
  draw: (i, p, lang) => {
    if (i === 0) {
      const zig = el(17).map((n) => [104 + n * 10.6, 110 + (n % 2 ? 7 : -7) + Math.sin(TAU * p + n * 0.4) * 1.6 * (n / 17)] as const);
      return (
        <g>
          {zig.slice(1).map((b, n) => <Bond key={n} a={zig[n]} b={b} w={4} />)}
          <Bond a={[84, 110]} b={zig[0]} w={4} /><Bond a={[84, 110]} b={[72, 92]} w={4} order={2} /><Bond a={[84, 110]} b={[70, 126]} w={4} />
          {zig.map((c, n) => <g key={n}><Ball x={c[0]} y={c[1] + (n % 2 ? 8 : -8)} r={4} color={H} /><Ball x={c[0]} y={c[1]} r={6.4} color={C} /></g>)}
          <Ball x={84} y={110} r={6.4} color={C} /><Ball x={71} y={91} r={8} color={O} /><Atom x={69} y={128} r={8.5} c={O} label="O⁻" />
          <Atom x={38 + Math.sin(TAU * p) * 3} y={122 + Math.cos(TAU * p) * 2} r={10} c={CPK.Na} label="Na⁺" />
          <Tag x={76} y={66} color="#b91c1c">{L(t("head: likes water", "գլխիկ՝ սիրում է ջուր", "головка: любит воду"), lang)}</Tag>
          <Tag x={196} y={150} color="#334155">{L(t("tail: likes fat", "պոչ՝ սիրում է ճարպ", "хвост: любит жир"), lang)}</Tag>
          <text x="160" y="196" textAnchor="middle" className="sim-small">C₁₇H₃₅COO⁻ Na⁺</text>
        </g>
      );
    }
    const k = ease(p), n = 13, lift = i === 2 ? k : 0, cx = 160 + 26 * lift, cy = lerp(172, 92, lift);
    // the drop: a flat cap on the cloth that rounds up into a ball as the soap pulls it off
    const round = seg(lift, 0, 0.5) * 0.75, rx = lerp(54, 27, round), up = lerp(26, 27, round), dn = lerp(3, 27, round);
    const edge = (a: number): Pt => [cx + Math.cos(a) * rx, cy + Math.sin(a) * (Math.sin(a) < 0 ? up : dn) * (1 + 0.03 * Math.sin(TAU * p + a * 3))];
    return (
      <g>
        <rect width="320" height="220" fill="#cfe9f7" />
        <Block x={0} y={174} w={320} h={46} color="#dcd3e8" />
        {el(33).map((c) => <path key={c} d={`M${c * 10},174 q5,-5 10,0 v46`} fill="none" stroke="#b6a7cc" strokeWidth="1.4" />)}
        {el(4).map((r) => <path key={r} d={`M0,${184 + r * 10} H320`} stroke="#b6a7cc" strokeWidth="1.2" />)}
        {i === 2 ? el(5).map((c) => <g key={c}><circle cx={26 + c * 66 + jig(p, c, 4).x} cy={44 + ((c * 37) % 60) + jig(p, c, 4).y} r={5 + (c % 3) * 2} fill="#fff" fillOpacity="0.45" stroke="#8fbfdc" /></g>) : null}
        <path d={blob(el(24).map((c) => edge((c / 24) * TAU)))} fill="#f2c744" /><path d={blob(el(24).map((c) => edge((c / 24) * TAU)))} fill="url(#lit-ball)" opacity="0.8" />
        {el(n).map((c) => {
          const flat = Math.PI + ((c + 0.5) / n) * Math.PI, full = Math.PI / 2 + ((c + 0.5) / n) * TAU, a = lerp(flat, full, i === 2 ? round : 0);
          const e = edge(a), far: Pt = [24 + ((c * 83) % 272), 30 + ((c * 47) % 70)], s = i === 1 ? seg(p, (c % 5) * 0.06, 0.6 + (c % 5) * 0.06) : 1, m = jig(p, c, 3);
          const x = lerp(far[0], e[0] + Math.cos(a) * 11, s) + m.x * (1 - s), y = lerp(far[1], e[1] + Math.sin(a) * 11, s) + m.y * (1 - s);
          return <Soap key={c} x={x} y={y} a={lerp(c * 2.3, a + Math.PI, s)} k={0.74} sway={3 * Math.sin(TAU * p + c)} />;
        })}
        <Tag x={i === 2 ? 186 : 160} y={i === 2 ? 26 : 208}>{i === 2 ? L(t("micelle", "միցել", "мицелла"), lang) : L(t("grease", "ճարպ", "жир"), lang)}</Tag>
      </g>
    );
  },
};

/* ---------------- greenhouse effect ---------------- */

/** A short packet of waves running along a line; `q` is how far it got. Infrared waves are longer than those of light. */
function Ray({ a, b, q, color, wave = 7, amp = 3.4 }: { a: Pt; b: Pt; q: number; color: string; wave?: number; amp?: number }) {
  if (q <= 0 || q >= 1) return null;
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, long = 40, head = q * (l + long);
  const pts = el(29).flatMap((n) => {
    const s = head - long + (n / 28) * long;
    if (s < 0 || s > l) return [];
    const w = Math.sin(((s - head) / wave) * TAU) * amp * Math.sin((n / 28) * Math.PI);
    return [`${(a[0] + ux * s - uy * w).toFixed(1)},${(a[1] + uy * s + ux * w).toFixed(1)}`];
  });
  const tip = Math.min(l, head), x = a[0] + ux * tip, y = a[1] + uy * tip;
  return <g><polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" /><polygon points={`${x + ux * 6},${y + uy * 6} ${x - uy * 3.6},${y + ux * 3.6} ${x + uy * 3.6},${y - ux * 3.6}`} fill={color} /></g>;
}

const AIR = spread(12, 16, 72, 290, 66, 6);

const greenhouse: Mech = {
  title: t("The greenhouse effect", "Ջերմոցային էֆեկտ", "Парниковый эффект"),
  dark: true,
  caps: [
    t("Sunlight passes through the air and warms the ground.", "Արևի լույսն անցնում է օդով և տաքացնում գետինը։", "Солнечный свет проходит сквозь воздух и нагревает землю."),
    t("The warm ground gives off invisible infrared rays back towards space.", "Տաք գետինը տիեզերք է ճառագում անտեսանելի ինֆրակարմիր ճառագայթներ։", "Тёплая земля испускает в сторону космоса невидимые инфракрасные лучи."),
    t("CO₂, water vapour and methane absorb the infrared and send part of it back down: the air stays warmer.", "CO₂-ը, ջրային գոլորշին և մեթանը կլանում են ինֆրակարմիրը և դրա մի մասը հետ ուղարկում ներքև․ օդը մնում է ավելի տաք։", "CO₂, водяной пар и метан поглощают инфракрасные лучи и часть возвращают вниз: воздух остаётся теплее."),
    t("Burning fuel adds more CO₂, so more heat is held back and the climate warms.", "Վառելիքի այրումն ավելացնում է CO₂, ուստի ավելի շատ ջերմություն է պահվում, և կլիման տաքանում է։", "Сжигание топлива добавляет CO₂, поэтому удерживается больше тепла и климат теплеет."),
  ],
  draw: (i, p, lang) => {
    const n = i === 3 ? 12 : 6, IR = "#fb7185", SUN = "#fde047";
    const go = (at: number, d = 0.5) => (((p - at) % 1) + 1) % 1 / d;
    // which molecules catch a ray, where it starts on the ground and where it is sent back to
    const caught = i === 2 ? [[4, 146, 96]] : i === 3 ? [[4, 146, 96], [7, 88, 52], [10, 250, 206]] : [];
    const hit = (m: number) => { const c = caught.findIndex((x) => x[0] === m); return c < 0 ? 0 : Math.max(0, 1 - Math.abs(go(c * 0.3 + 0.3, 1) - 0.08) * 7); };
    return (
      <g>
        <defs><linearGradient id="chem-air" x1="0" x2="0" y1="0" y2="1"><stop offset="0.1" stopColor="#3b82c4" stopOpacity="0" /><stop offset="1" stopColor="#8cc8ef" /></linearGradient><linearGradient id="chem-heat" x1="0" x2="0" y1="0" y2="1"><stop offset="0.25" stopColor="#f97316" stopOpacity="0" /><stop offset="1" stopColor="#f97316" stopOpacity="0.4" /></linearGradient></defs>
        <rect width="320" height="190" fill="url(#chem-air)" opacity="0.8" />
        {i === 3 ? <rect width="320" height="190" fill="url(#chem-heat)" /> : null}
        {scatter(16, 60, 4, 256, 48, 3).map((s, k) => <circle key={k} cx={s.x} cy={s.y} r="0.8" fill="#fff" opacity="0.8" />)}
        <Glow x={34} y={26} r={50} /><Ball x={34} y={26} r={18} color="#fbbf24" />
        <path d="M0,182 Q60,164 130,176 T320,170 V220 H0 Z" fill="url(#mat-grass)" /><path d="M0,182 Q60,164 130,176 T320,170 V220 H0 Z" fill="#7c2d12" opacity={i === 3 ? 0.22 : 0} />
        {i >= 1 ? <ellipse cx="160" cy="182" rx="130" ry="9" fill="#fb923c" opacity={0.28 + 0.08 * Math.sin(TAU * p)} /> : null}
        {i === 3 ? <g><Block x={274} y={146} w={34} h={28} color="#7f8ea3" /><Block x={280} y={118} w={8} h={30} color="#a5492f" lit="rod" /><Steam x={284} y={116} w={8} h={44} p={p} n={5} /></g> : null}
        {AIR.slice(0, n).map((d, k) => {
          const id = i === 3 ? k : k * 2, s = AIR[id], m = jig(p, id, 2), shake = hit(id) * Math.sin(TAU * 14 * p) * 3;
          return <g key={id}>{hit(id) ? <circle cx={s.x + m.x} cy={s.y + m.y} r="15" fill={IR} opacity={0.4 * hit(id)} /> : null}<Molec f={id % 6 === 2 ? "H2O" : "CO2"} x={s.x + m.x + shake} y={s.y + m.y} a={id + Math.sin(TAU * p + id) * 0.4} k={0.95} /></g>;
        })}
        {[0, 0.5].map((o, k) => <Ray key={o} a={[54, 38]} b={k ? [196, 174] : [112, 172]} q={go(o)} color={SUN} wave={6} />)}
        {i >= 1 ? <Ray a={[222, 170]} b={[262, 2]} q={go(0.1, 0.6)} color={IR} wave={12} amp={4.4} /> : null}
        {i === 1 ? <Ray a={[146, 174]} b={[158, 2]} q={go(0.5, 0.6)} color={IR} wave={12} amp={4.4} /> : null}
        {caught.map(([m, from, back], c) => {
          const s = AIR[m], q = go(c * 0.3, 1);
          return <g key={m}><Ray a={[from, 173]} b={[s.x, s.y + 8]} q={q / 0.32} color={IR} wave={12} amp={4.4} /><Ray a={[s.x, s.y + 8]} b={[back, 172]} q={(q - 0.42) / 0.36} color={IR} wave={12} amp={4.4} /></g>;
        })}
        <Tag x={160} y={210} color="#fff">{L(t("ground", "գետին", "земля"), lang)}</Tag>
        <Tag x={12} y={66} color="#dbeafe" anchor="start">CO₂, H₂O</Tag>
        {i >= 1 ? <Tag x={284} y={24} color={IR}>IR</Tag> : null}
      </g>
    );
  },
};

/* ---------------- water hardness ---------------- */

const HARD = spread(9, 98, 82, 122, 96, 4);

const hardness: Mech = {
  title: t("Hard water and how to soften it", "Կոշտ ջուր և դրա փափկեցումը", "Жёсткая вода и её умягчение"),
  caps: [
    t("Water flowing through limestone picks up Ca²⁺ and Mg²⁺ ions. Such water is hard: soap lathers poorly and scale forms.", "Կրաքարի միջով հոսող ջուրը վերցնում է Ca²⁺ և Mg²⁺ իոններ։ Այդպիսի ջուրը կոշտ է․ օճառը վատ է փրփրում և առաջանում է նստվածք։", "Вода, текущая через известняк, набирает ионы Ca²⁺ и Mg²⁺. Такая вода жёсткая: мыло плохо мылится, образуется накипь."),
    t("Boiling removes temporary hardness: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. The CaCO₃ is the scale in a kettle.", "Եռացումը վերացնում է ժամանակավոր կոշտությունը․ Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O։ CaCO₃-ը թեյնիկի նստվածքն է։", "Кипячение устраняет временную жёсткость: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. CaCO₃ — это накипь в чайнике."),
    t("Washing soda removes permanent hardness too: Ca²⁺ + CO₃²⁻ → CaCO₃↓. The water becomes soft.", "Լվացքի սոդան վերացնում է նաև մշտական կոշտությունը․ Ca²⁺ + CO₃²⁻ → CaCO₃↓։ Ջուրը դառնում է փափուկ։", "Сода устраняет и постоянную жёсткость: Ca²⁺ + CO₃²⁻ → CaCO₃↓. Вода становится мягкой."),
  ],
  draw: (i, p, lang) => {
    const ION: Record<string, string> = { "Ca²⁺": "#65a30d", "Mg²⁺": "#0f766e", "HCO₃⁻": "#94664a", "CO₃²⁻": "#475569" };
    // boiling takes out calcium with its hydrogen carbonate; the magnesium and the rest of the calcium stay until the soda comes
    const kinds = ["Ca²⁺", "HCO₃⁻", "Mg²⁺", "HCO₃⁻", "Ca²⁺", "Ca²⁺", "Ca²⁺", "Mg²⁺", "HCO₃⁻"], left = [2, 5, 6, 7];
    const chalk = (from: (n: number) => number, count: number, at: number) => el(count).map((n) => {
      const s = from(n), x = 90 + ((n * 0.618) % 1) * 140, row = Math.floor(n / 14);
      if (s <= 0) return null;
      const f = Math.min(1, s * 1.4);
      return <Ball key={`${at}${n}`} x={x + Math.sin(f * 7 + n) * 4 * (1 - f)} y={lerp(104 + ((n * 31) % 60), at - row * 3.4 - ((n * 7) % 3), f)} r={2 + (n % 3) * 0.7} color="#f5f5f4" />;
    });
    return (
      <g>
        <Block x={0} y={222} w={320} h={8} color="#dfcdb2" />
        <path d="M84,197 L76,223 M236,197 L244,223" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" /><Block x={74} y={195} w={172} h={3} color="#64748b" lit="bar" />
        {i === 1 ? <Burner x={160} y={224} h={18} fire={13} s={TAU * p} /> : null}
        <Beaker x={82} y={54} w={156} h={141} level={0.84} color="#a5dcf5">
          {i === 1 ? <Bubbles x={96} y={80} w={128} h={108} n={12} p={(p * 2) % 1} r={3.4} /> : null}
          {HARD.map((d, n) => {
            const m = jig(p, n, i === 1 ? 5 : 3), stay = left.includes(n);
            if (i === 2 && !stay) return null;
            const gone = i === 1 && !stay ? seg(p, 0.15 + (n % 3) * 0.08, 0.45 + (n % 3) * 0.08) : i === 2 ? seg(p, 0.3 + (n % 4) * 0.05, 0.6 + (n % 4) * 0.05) : 0;
            const come = seg(p, 0, 0.4 + (n % 4) * 0.05);
            return (
              <g key={n} opacity={1 - gone}>
                <Atom x={d.x + m.x} y={d.y + m.y} r={11} c={ION[kinds[n]]} label={kinds[n]} />
                {i === 2 ? <Atom x={lerp(130 + n * 8, d.x + 17 + m.x, come)} y={lerp(70, d.y + 8 + m.y, come)} r={11} c={ION["CO₃²⁻"]} label="CO₃²⁻" opacity={Math.min(1, come * 5)} /> : null}
              </g>
            );
          })}
          {i >= 1 ? chalk((n) => (i === 2 ? 1 : seg(p, 0.35 + n * 0.01, 0.9)), 26, 190) : null}
          {i === 2 ? chalk((n) => seg(p, 0.5 + n * 0.01, 0.97), 24, 183) : null}
        </Beaker>
        {i === 1 ? <Steam x={160} y={50} w={110} h={36} p={p} n={7} /> : null}
        {i === 2 ? el(8).map((n) => { const q = p / 0.35 - n * 0.09; return q > 0 && q < 1 ? <Block key={n} x={146 + n * 4} y={16 + 50 * q * q} w={3} h={3} color="#fff" stroke="#94a3b8" /> : null; }) : null}
        <Tag x={i === 2 ? 210 : 160} y={i === 2 ? 28 : 34}>{i === 0 ? L(t("hard water", "կոշտ ջուր", "жёсткая вода"), lang) : i === 1 ? L(t("boiling", "եռացում", "кипячение"), lang) : "+ Na₂CO₃"}</Tag>
        {i >= 1 ? <g><Arrow x1={256} y1={176} x2={238} y2={187} color="#57534e" width={1.8} head={6} /><Tag x={258} y={174} anchor="start" color="#57534e">CaCO₃</Tag>{i === 2 ? <Tag x={258} y={188} anchor="start" color="#57534e">MgCO₃</Tag> : null}</g> : null}
      </g>
    );
  },
  h: 230,
};

/* ---------------- esterification ---------------- */

type EA = { c: string; l?: string; r: number; a: Pt; g: "acid" | "oh" | "h" | "alc" };
const A = (c: string, l: string | undefined, r: number, x: number, y: number, g: EA["g"]): EA => ({ c, l, r, a: [x, y], g });
const ESTER: EA[] = [
  A(C, "C", 10, 40, 96, "acid"), A(C, "C", 10, 72, 78, "acid"), A(O, "O", 9.5, 72, 46, "acid"), A(H, undefined, 6, 22, 82, "acid"), A(H, undefined, 6, 30, 116, "acid"), A(H, undefined, 6, 52, 114, "acid"),
  A(O, "O", 9.5, 102, 95, "oh"), A(H, "H", 6.5, 120, 82, "oh"),
  A(H, "H", 6.5, 166, 82, "h"),
  A(O, "O", 9.5, 184, 95, "alc"), A(C, "C", 10, 214, 78, "alc"), A(C, "C", 10, 246, 96, "alc"), A(H, undefined, 6, 206, 59, "alc"), A(H, undefined, 6, 226, 60, "alc"), A(H, undefined, 6, 266, 84, "alc"), A(H, undefined, 6, 238, 115, "alc"), A(H, undefined, 6, 258, 114, "alc"),
];
const EB: Array<[number, number, number?]> = [[0, 1], [1, 2, 2], [0, 3], [0, 4], [0, 5], [6, 7], [9, 10], [10, 11], [10, 12], [10, 13], [11, 14], [11, 15], [11, 16]];

const ester: Mech = {
  title: t("Making an ester", "Էսթերի ստացում", "Получение сложного эфира"),
  caps: [
    t("Acetic acid and ethanol are warmed with a little concentrated sulfuric acid as catalyst.", "Քացախաթթուն և էթանոլը տաքացվում են մի քիչ խիտ ծծմբական թթվի (կատալիզատոր) հետ։", "Уксусную кислоту и этанол нагревают с небольшим количеством концентрированной серной кислоты (катализатор)."),
    t("The OH group leaves the acid and the H leaves the alcohol: together they form a water molecule.", "OH խումբը պոկվում է թթվից, H-ը՝ սպիրտից․ միասին նրանք առաջացնում են ջրի մոլեկուլ։", "Группа OH уходит от кислоты, а H — от спирта: вместе они образуют молекулу воды."),
    t("The two remaining parts join through oxygen: ethyl acetate, an ester with a fruity smell. The reaction is reversible.", "Մնացած երկու մասերը միանում են թթվածնի միջոցով․ էթիլացետատ՝ մրգային հոտով էսթեր։ Ռեակցիան դարձելի է։", "Оставшиеся части соединяются через кислород: этилацетат — сложный эфир с фруктовым запахом. Реакция обратима."),
  ],
  draw: (i, p) => {
    const k = ease(p), w = i === 0 ? 0 : i === 1 ? k : 1, j = i === 2 ? k : 0;
    const P = ESTER.map(({ a: [x, y], g }, n) => {
      const m = jig(p, g === "alc" || g === "h" ? 4 : 1, 1.2);
      if (g === "oh") return n === 6 ? [lerp(x, 143, w), lerp(y, 146, w)] : [lerp(x, 128, w), lerp(y, 158, w)];
      if (g === "h") return [lerp(x, 158, w), lerp(y, 158, w)];
      const dx = g === "acid" ? 38 * j : -44 * j;
      return [x + dx + m.x * (1 - j), y + m.y * (1 - j)];
    }) as Pt[];
    const cut = i === 0 ? 1 : i === 1 ? 1 - seg(p, 0, 0.25) : 0, water = i === 0 ? 0 : i === 1 ? seg(p, 0.5, 0.72) : 1, made = seg(j, 0.7, 1);
    return (
      <g>
        {EB.map(([a, b, o]) => <Bond key={`${a}-${b}`} a={P[a]} b={P[b]} order={o} w={4.6} />)}
        {cut ? <g><Bond a={P[1]} b={P[6]} opacity={cut} /><Bond a={P[8]} b={P[9]} opacity={cut} /></g> : null}
        {water ? <Bond a={P[6]} b={P[8]} opacity={water} /> : null}
        {made ? <Bond a={P[1]} b={P[9]} opacity={made} /> : null}
        {i < 2 ? <ellipse cx={(P[6][0] + P[7][0] + P[8][0]) / 3} cy={(P[6][1] + P[8][1]) / 2 + 1} rx={lerp(42, 28, w)} ry="20" fill="#fbbf24" opacity="0.22" stroke="#d97706" strokeDasharray="4 3" /> : null}
        {ESTER.map((e, n) => <Atom key={n} x={P[n][0]} y={P[n][1]} r={e.r} c={e.c} label={e.l} dark={e.c === H} />)}
        {cut > 0.5 ? <g><Tag x={66} y={140}>CH₃COOH</Tag><Tag x={228} y={140}>C₂H₅OH</Tag></g> : null}
        {made ? <Tag x={160} y={34} color="#15803d">CH₃COOC₂H₅</Tag> : null}
        {water > 0.5 ? <Tag x={184} y={154} color="#0369a1">H₂O</Tag> : null}
        <Tag x={160} y={202} color="#4f46e5">CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</Tag>
        <text x="160" y="18" textAnchor="middle" className="sim-small">H₂SO₄, t°</text>
      </g>
    );
  },
};

/* ---------------- DNA copying ---------------- */

const dna: Mech = {
  title: t("How DNA copies itself", "Ինչպես է ԴՆԹ-ն կրկնապատկվում", "Как копируется ДНК"),
  caps: [
    t("DNA is two strands joined by base pairs: A always with T, G always with C.", "ԴՆԹ-ն երկու շղթա է, որոնք միացած են հիմքերի զույգերով․ A-ն միշտ T-ի հետ, G-ն միշտ C-ի հետ։", "ДНК — две цепи, соединённые парами оснований: A всегда с T, G всегда с C."),
    t("The double helix unzips: the weak hydrogen bonds between the bases break.", "Կրկնակի պարույրը բացվում է․ հիմքերի միջև թույլ ջրածնային կապերը քանդվում են։", "Двойная спираль расплетается: слабые водородные связи между основаниями рвутся."),
    t("New bases pair up with each open strand by the same rule. Two identical DNA molecules appear, each with one old strand.", "Նույն կանոնով նոր հիմքերը զույգվում են յուրաքանչյուր բաց շղթայի հետ։ Առաջանում են ԴՆԹ-ի երկու նույնական մոլեկուլներ, յուրաքանչյուրում մեկ հին շղթա։", "К каждой открытой цепи по тому же правилу пристраиваются новые основания. Получаются две одинаковые молекулы ДНК, в каждой одна старая цепь."),
  ],
  draw: (i, p) => {
    const seq = "ATGCCAGT".split(""), pair: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
    const col: Record<string, string> = { A: "#ef4444", T: "#f59e0b", G: "#22c55e", C: "#3b82f6" };
    const N = seq.length, yOf = (r: number) => 24 + r * 24.5;
    // the fork runs up from the bottom: below it the strands are straight and far apart, above it still a helix
    const fork = i === 0 ? 0 : i === 1 ? ease(p) : 1;
    const openAt = (r: number) => seg(fork * (N + 5) - (N - 1 - r), 0, 5);
    const place = (r: number, side: number) => {
      const o = openAt(r), th = r * 0.6 + (i === 0 ? TAU * p : 0), x = Math.cos(th) * 46 * side;
      return { x: 160 + lerp(x, side * 78, o), y: yOf(r), z: Math.sin(th) * side * (1 - o), o };
    };
    const strand = (side: number, x?: (r: number) => number, upto = N, color = "#64748b") => el(N * 2 + 1).flatMap((h) => {
      const r0 = h / 2 - 0.75, r1 = r0 + 0.5;
      if (r1 > upto - 0.25) return [];
      const a = place(r0, side), b = place(r1, side);
      if (x) { a.x = x(r0); b.x = x(r1); }
      return [{ z: x ? 0 : (a.z + b.z) / 2, el: <g key={`${side}${h}${color}`} strokeLinecap="round"><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth="8" /><line x1={a.x - 1} y1={a.y} x2={b.x - 1} y2={b.y} stroke="#fff" strokeWidth="2.4" opacity="0.6" /></g> }];
    });
    const base = (b: string, x0: number, x1: number, y: number, key: string, o = 1) => {
      const w = Math.abs(x1 - x0);
      return <g key={key} opacity={o}><Block x={Math.min(x0, x1)} y={y - 6} w={w} h={12} rx={2.5} color={col[b]} lit="bar" />{w > 13 ? <text x={(x0 + x1) / 2} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">{b}</text> : null}</g>;
    };
    const items = [...strand(1), ...strand(-1)];
    seq.forEach((b, r) => {
      const l = place(r, -1), q = place(r, 1), o = l.o, y = yOf(r);
      const mid = 160, gl = lerp(mid + (l.x < mid ? -1.5 : 1.5), l.x + 25, o), gr = lerp(mid + (q.x < mid ? -1.5 : 1.5), q.x - 25, o);
      items.push({ z: l.z * 0.5, el: <g key={`l${r}`}>{base(b, l.x, gl, y, "l")}</g> }, { z: q.z * 0.5, el: <g key={`r${r}`}>{base(pair[b], q.x, gr, y, "r")}</g> });
      if (i === 2) {
        const s = seg(p, 0.06 * r, 0.28 + 0.06 * r);
        // free nucleotides float in from the middle and from the sides and click into place
        const n1 = lerp(150 - (r % 3) * 8, l.x + 27, s), n2 = lerp(170 + (r % 3) * 8, q.x - 27, s), dy = (1 - s) * (r % 2 ? 9 : -9);
        if (s > 0) items.push({ z: 1, el: <g key={`n${r}`} opacity={Math.min(1, s * 4)}>{base(pair[b], n1, n1 + 25, y + dy, "a")}{base(b, n2 - 25, n2, y + dy, "b")}</g> });
      }
    });
    if (i === 2) {
      const upto = Math.max(0, (p - 0.2) / 0.06);
      items.push(...strand(-1, () => 82 + 52, Math.min(N + 1, upto), "#a78bfa").map((e) => ({ ...e, z: 2 })), ...strand(1, () => 238 - 52, Math.min(N + 1, upto), "#a78bfa").map((e) => ({ ...e, z: 2 })));
    }
    return <g>{items.sort((a, b) => a.z - b.z).map((e) => e.el)}</g>;
  },
};

/* ---------------- acid rain ---------------- */

const CLOUD: Array<[number, number, number, number]> = [[150, 48, 24, 15], [176, 38, 28, 20], [208, 34, 32, 23], [240, 42, 28, 19], [266, 50, 22, 13], [206, 54, 60, 13]];

const acidrain: Mech = {
  title: t("How acid rain forms", "Ինչպես են առաջանում թթվային անձրևները", "Как образуются кислотные дожди"),
  caps: [
    t("Power stations and cars burn fuel that contains sulfur and release SO₂ and nitrogen oxides.", "Էլեկտրակայանները և մեքենաներն այրում են ծծումբ պարունակող վառելիք և արտանետում SO₂ և ազոտի օքսիդներ։", "Электростанции и машины сжигают топливо с серой и выбрасывают SO₂ и оксиды азота."),
    t("In the clouds these oxides react with oxygen and water and form sulfuric and nitric acids.", "Ամպերում այդ օքսիդները փոխազդում են թթվածնի և ջրի հետ և առաջացնում ծծմբական և ազոտական թթուներ։", "В облаках эти оксиды реагируют с кислородом и водой и образуют серную и азотную кислоты."),
    t("The rain becomes acidic (pH below 5.6): it harms forests, fish in lakes and stone buildings.", "Անձրևը դառնում է թթվային (pH 5,6-ից ցածր)․ այն վնասում է անտառներին, լճերի ձկներին և քարե շենքերին։", "Дождь становится кислым (pH ниже 5,6): он вредит лесам, рыбе в озёрах и каменным зданиям."),
  ],
  draw: (i, p, lang) => {
    const wet = i === 2, dry = wet ? 0.35 + 0.5 * ease(p) : 0;
    const tree = (x: number, y: number, s: number) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
        <Shadow x={0} y={0} r={14} /><Block x={-2.5} y={-14} w={5} h={15} color="#7c4a21" lit="rod" />
        {[0, 1, 2].map((n) => { const w = 17 - n * 4, y0 = -10 - n * 13, d = `M${-w},${y0} L0,${y0 - 21} L${w},${y0} Q0,${y0 + 4} ${-w},${y0} Z`; return <g key={n}><path d={d} fill={blend("#2f7d43", "#a3702c", dry)} opacity={1 - dry * 0.3} /><path d={d} fill="url(#lit-rod)" opacity="0.6" /></g>; })}
      </g>
    );
    return (
      <g>
        <rect width="320" height="220" fill="url(#mat-sky)" />{i ? <rect width="320" height="220" fill="#64748b" opacity={i === 2 ? 0.28 : 0.12} /> : null}
        <path d="M0,176 Q80,160 170,172 T320,164 V220 H0 Z" fill="url(#mat-grass)" />
        <Block x={8} y={142} w={58} h={38} color="#8d9aab" /><Block x={8} y={137} w={58} h={6} color="#5b6778" />
        {[0, 1, 2, 3].map((n) => <rect key={n} x={14 + n * 13} y="152" width="8" height="9" fill="#fde68a" stroke="#5b6778" strokeWidth="0.8" />)}
        {[22, 46].map((x) => <g key={x}><path d={`M${x - 6},138 L${x - 4},94 L${x + 4},94 L${x + 6},138 Z`} fill="#c8785a" /><path d={`M${x - 6},138 L${x - 4},94 L${x + 4},94 L${x + 6},138 Z`} fill="url(#lit-rod)" /><path d={`M${x - 4.3},100 h8.6 M${x - 4.6},108 h9.2`} stroke="#fff" strokeWidth="2.6" /></g>)}
        {el(12).map((n) => { const q = (p + n / 12) % 1, x0 = n % 2 ? 46 : 22; return <circle key={n} cx={lerp(x0, x0 + 110, q ** 1.5) + Math.sin(q * 7 + n) * 3} cy={94 - 50 * q ** 0.7} r={4 + 12 * q} fill="#6b7280" opacity={0.45 * (1 - q) * Math.min(1, q * 8)} />; })}
        {CLOUD.map(([x, y, rx, ry], n) => <g key={n}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={["#eef3f8", "#dbe3ec", "#a9b4c2"][i]} /></g>)}
        <ellipse cx="206" cy="56" rx="72" ry="12" fill="#475569" opacity={0.12 + 0.12 * i} />
        {el(4).map((n) => {
          const q = (p + n / 4) % 1, x0 = n % 2 ? 46 : 22, x = lerp(x0, 160 + n * 12, q ** 1.3), y = lerp(92, 50, q ** 0.7);
          return <Molec key={n} f={n % 2 ? "NO2" : "SO2"} x={x} y={y} a={n + q * 4} k={0.95} opacity={Math.min(1, q * 8, (1 - q) * 6)} />;
        })}
        {i === 0 ? <g><Tag x={84} y={104} anchor="start">SO₂, NO₂</Tag></g> : <text x="208" y="44" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1e1b4b">H₂SO₄ · HNO₃</text>}
        {i === 1 ? el(3).map((n) => { const m = jig(p, n, 2.5); return <g key={n}><Molec f="H2O" x={160 + n * 44 + m.x} y={62 + (n % 2) * 4 + m.y} a={n + Math.sin(TAU * p)} k={0.9} /><Molec f="O2" x={182 + n * 40 - m.y} y={24 + (n % 2) * 6 + m.x} a={n * 2} k={0.8} /></g>; }) : null}
        <ellipse cx="146" cy="196" rx="46" ry="11" fill="url(#mat-water)" />
        {wet ? <g>{el(4).map((n) => { const q = (p * 2 + n / 4) % 1; return <ellipse key={n} cx={116 + n * 20} cy={194 + (n % 2) * 5} rx={9 * q} ry={2.6 * q} fill="none" stroke="#fff" opacity={1 - q} />; })}<path d={`M${140 + Math.sin(TAU * p) * 2},201 q8,-6 16,0 l5,-4 v8 l-5,-4 q-8,6 -16,0 Z`} fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" /></g> : null}
        {tree(222, 188, 0.95)}{tree(256, 184, 1.15)}{tree(292, 192, 1.05)}
        {wet ? el(34).map((n) => {
          const q = (p * 3 + ((n * 13) % 34) / 34) % 1, x = 140 + ((n * 29) % 34) * 4.4, y = 64 + 128 * q;
          return <line key={n} x1={x - q * 8} y1={y} x2={x - q * 8 - 0.7} y2={y + 9} stroke="#3f7fb0" strokeWidth="1.3" strokeLinecap="round" opacity="0.75" />;
        }) : null}
        <Tag x={i === 1 ? 236 : 250} y={214} color="#1e1b4b">{["S + O₂ → SO₂", "2SO₂ + O₂ + 2H₂O → 2H₂SO₄", lang === "en" ? "pH < 5.6" : "pH < 5,6"][i]}</Tag>
      </g>
    );
  },
  h: 220,
};

export const CHEM_B: Record<string, Mech> = { polymer, corrosion, blastfurnace, haber, contact, soap, greenhouse, hardness, ester, dna, acidrain };
