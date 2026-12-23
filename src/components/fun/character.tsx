import { partOf, type Look } from "@/content/character";

const INK = "#2a2140";

/** Clothes over the shoulders; `c` is the pupil's colour. */
function Outfit({ id, c, skin }: { id: string; c: string; skin: string }) {
  const body = "M30 222 C30 176 52 160 82 156 L118 156 C148 160 170 176 170 222 Z";
  const neck = <path d="M82 154 Q100 174 118 154 L118 160 Q100 182 82 160 Z" fill={skin} />;
  switch (id) {
    case "hoodie":
      return <g><path d={body} fill={c} /><path d="M70 158 Q100 196 130 158 Q136 172 122 182 Q100 196 78 182 Q64 172 70 158 Z" fill="#000" opacity="0.18" /><path d="M90 184 v20 M110 184 v20" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g>;
    case "stripes":
      return <g><path d={body} fill={c} /><path d="M46 178 H154 M35 196 H165 M31 214 H169" stroke="#fff" strokeWidth="8" opacity="0.85" />{neck}</g>;
    case "jacket":
      return <g><path d={body} fill="#27325c" /><path d="M80 156 L100 206 L120 156 Z" fill="#fff" /><path d="M95 168 h10 l3 26 -8 10 -8 -10 Z" fill={c} /><path d="M80 156 L66 172 L98 214 M120 156 L134 172 L102 214" fill="none" stroke="#1a2344" strokeWidth="4" strokeLinejoin="round" /></g>;
    case "lab":
      return <g><path d={body} fill="#fdfdff" stroke="#cfd6e6" strokeWidth="2" /><path d="M82 156 L100 200 L118 156 Z" fill={c} /><path d="M82 156 L70 176 L98 206 V222 M118 156 L130 176 L102 206" fill="none" stroke="#b9c3d8" strokeWidth="3" /><rect x="124" y="194" width="20" height="16" rx="3" fill="none" stroke="#b9c3d8" strokeWidth="2.5" /><path d="M130 190 v10" stroke={c} strokeWidth="4" strokeLinecap="round" /></g>;
    case "taraz":
      return <g><path d={body} fill={c} /><path d="M84 156 L78 222 H122 L116 156 Q100 176 84 156 Z" fill="#f7ecd2" /><path d="M84 160 L78 222 M116 160 L122 222" stroke="#e0b13a" strokeWidth="5" /><path d="M88 186 l6 -6 6 6 6 -6 6 6 M86 202 l7 -6 7 6 7 -6 7 6" fill="none" stroke="#9e1b24" strokeWidth="3" /><path d="M74 214 H126" stroke="#e0b13a" strokeWidth="7" />{[82, 92, 100, 108, 118].map((x) => <circle key={x} cx={x} cy="214" r="2.4" fill="#fff3c4" />)}</g>;
    case "armour":
      return <g><path d={body} fill="#aab4c4" /><path d="M100 164 V222 M60 186 Q100 204 140 186" stroke="#7a8598" strokeWidth="3" fill="none" /><ellipse cx="46" cy="184" rx="20" ry="16" fill="#c8d0dc" stroke="#7a8598" strokeWidth="2.5" /><ellipse cx="154" cy="184" rx="20" ry="16" fill="#c8d0dc" stroke="#7a8598" strokeWidth="2.5" /><rect x="78" y="150" width="44" height="14" rx="7" fill="#c8d0dc" stroke="#7a8598" strokeWidth="2.5" /><path d="M92 196 h16 v10 l-8 8 -8 -8 Z" fill={c} /></g>;
    case "space":
      return <g><path d={body} fill="#f4f6fb" stroke="#c3cbdc" strokeWidth="2" /><rect x="70" y="148" width="60" height="18" rx="9" fill="#c3cbdc" /><rect x="78" y="182" width="44" height="28" rx="6" fill="#dfe5f0" stroke="#aeb8cc" strokeWidth="2" /><circle cx="89" cy="196" r="4.5" fill="#e5484d" /><circle cx="101" cy="196" r="4.5" fill="#f5c542" /><rect x="109" y="191" width="8" height="10" rx="2" fill={c} /><path d="M38 196 l18 6 M162 196 l-18 6" stroke={c} strokeWidth="6" strokeLinecap="round" /></g>;
    default:
      return <g><path d={body} fill={c} />{neck}</g>;
  }
}

/** The hair behind the head and in front of it. */
function hairOf(id: string, c: string) {
  const top = <path d="M55 90 C50 44 78 34 100 34 C122 34 150 44 145 90 C140 72 126 64 100 64 C74 64 60 72 55 90 Z" fill={c} />;
  switch (id) {
    case "curly":
      return { back: null, front: <g fill={c}>{[[60, 78, 13], [64, 58, 15], [80, 44, 16], [100, 39, 17], [120, 44, 16], [136, 58, 15], [140, 78, 13], [90, 56, 12], [110, 56, 12]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}</g> };
    case "bob":
      return { back: <path d="M50 92 C44 38 78 32 100 32 C122 32 156 38 150 92 L150 128 Q138 138 128 130 H72 Q62 138 50 128 Z" fill={c} />, front: <path d="M54 90 C52 50 76 38 100 38 C124 38 148 50 146 90 Q122 70 100 70 Q78 70 54 90 Z" fill={c} /> };
    case "long":
      return { back: <path d="M48 92 C42 36 78 30 100 30 C122 30 158 36 152 92 L160 184 Q142 192 132 180 H68 Q58 192 40 184 Z" fill={c} />, front: <path d="M53 94 C50 48 78 36 104 38 C98 62 76 76 53 94 Z M147 94 C150 52 128 36 98 38 C106 64 126 78 147 94 Z" fill={c} /> };
    case "braids":
      return { back: <g fill={c}>{[116, 132, 148, 164].map((y, i) => <g key={y}><ellipse cx={52 - i} cy={y} rx={10 - i} ry="10" /><ellipse cx={148 + i} cy={y} rx={10 - i} ry="10" /></g>)}<circle cx="48" cy="176" r="5" fill="#e5484d" /><circle cx="152" cy="176" r="5" fill="#e5484d" /></g>, front: top };
    case "bun":
      return { back: <circle cx="100" cy="28" r="17" fill={c} />, front: top };
    case "bald":
      return { back: null, front: null };
    case "mohawk":
      return { back: null, front: <path d="M88 60 L84 26 L94 34 L98 14 L104 30 L114 20 L112 60 Q100 54 88 60 Z" fill={c} /> };
    default:
      return { back: null, front: top };
  }
}

function Hat({ id, c }: { id: string; c: string }) {
  switch (id) {
    case "cap":
      return <g><path d="M54 68 C54 36 78 28 100 28 C122 28 146 36 146 68 Z" fill={c} /><path d="M52 66 H148 Q172 68 172 76 Q140 72 100 74 Q70 74 52 70 Z" fill={c} /><path d="M52 66 H148 Q172 68 172 76 Q140 72 100 74 Q70 74 52 70 Z" fill="#000" opacity="0.2" /><circle cx="100" cy="28" r="4" fill="#fff" /></g>;
    case "beanie":
      return <g><path d="M54 66 C54 32 78 22 100 22 C122 22 146 32 146 66 Z" fill={c} /><rect x="50" y="58" width="100" height="16" rx="8" fill="#fff" opacity="0.9" /><circle cx="100" cy="18" r="10" fill="#fff" /></g>;
    case "headphones":
      return <g><path d="M54 92 C50 30 150 30 146 92" fill="none" stroke={INK} strokeWidth="7" /><rect x="44" y="82" width="16" height="30" rx="8" fill={c} /><rect x="140" y="82" width="16" height="30" rx="8" fill={c} /></g>;
    case "graduate":
      return <g><path d="M64 48 V68 Q100 80 136 68 V48 Z" fill="#1d2440" /><path d="M100 22 L164 44 L100 66 L36 44 Z" fill="#2b3560" /><path d="M100 44 L148 52 V74" fill="none" stroke="#e8b93b" strokeWidth="3" /><circle cx="148" cy="78" r="5" fill="#e8b93b" /></g>;
    case "crown":
      return <g><path d="M62 62 L56 26 L78 42 L100 18 L122 42 L144 26 L138 62 Q100 72 62 62 Z" fill="#f2c230" stroke="#c9961a" strokeWidth="2.5" strokeLinejoin="round" /><circle cx="100" cy="50" r="5" fill="#d43c3c" /><circle cx="78" cy="52" r="4" fill="#2f7fe0" /><circle cx="122" cy="52" r="4" fill="#2f7fe0" /></g>;
    default:
      return null;
  }
}

function Scene({ id }: { id: string }) {
  switch (id) {
    case "board":
      return <g><rect width="200" height="222" fill="#c99a63" /><rect x="10" y="12" width="180" height="150" rx="6" fill="#23533f" /><g fill="none" stroke="#e9f3ec" strokeWidth="2.5" opacity="0.8"><path d="M22 34 h20 M32 24 v20 M22 120 l14 -26 14 26 Z" /><circle cx="170" cy="40" r="10" /><path d="M156 112 q8 -16 14 0 t14 0" /></g></g>;
    case "ararat":
      return <g><rect width="200" height="222" fill="#ffd9b0" /><circle cx="168" cy="38" r="16" fill="#fff2c9" /><path d="M-40 170 L34 46 L112 160 L168 88 L225 170 Z" fill="#7d86b8" /><path d="M34 46 L14 79 L26 75 L34 86 L44 75 L56 78 Z M168 88 L156 104 L167 101 L179 104 Z" fill="#fff" /><rect y="158" width="200" height="64" fill="#8dbb62" /></g>;
    case "sevan":
      return <g><rect width="200" height="222" fill="#bfe3fb" /><path d="M-10 104 L40 74 L90 100 L140 70 L210 104 Z" fill="#8a9a7a" /><rect y="102" width="200" height="120" fill="#2c86c4" /><path d="M10 126 q12 -7 24 0 t24 0 M140 118 q12 -7 24 0 t24 0 M8 156 q12 -7 24 0" fill="none" stroke="#d6eefb" strokeWidth="3" strokeLinecap="round" /></g>;
    case "space":
      return <g><rect width="200" height="222" fill="#141033" />{[[20, 30], [48, 14], [84, 20], [132, 12], [182, 30], [14, 92], [188, 96], [26, 146], [176, 150], [168, 10]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 3 ? 1.8 : 2.8} fill="#fff" />)}<circle cx="166" cy="58" r="16" fill="#e39a55" /><ellipse cx="166" cy="58" rx="27" ry="6" fill="none" stroke="#f4d3a4" strokeWidth="3.5" transform="rotate(-18 166 58)" /></g>;
    default:
      return <g><rect width="200" height="222" fill="#d7e9ff" /><g fill="#fff"><circle cx="34" cy="44" r="13" /><circle cx="50" cy="40" r="16" /><circle cx="66" cy="46" r="11" /><circle cx="156" cy="70" r="11" /><circle cx="170" cy="66" r="14" /></g></g>;
  }
}

/** The pupil's character as a drawing; `label` names it, or it is decoration. */
export function Character({ look, label, className }: { look: Look; label?: string; className?: string }) {
  const value = (slot: "skin" | "hairColor" | "color" | "extra") => partOf(slot, look[slot])?.value;
  const skin = value("skin") ?? "#f2c7a5", c = value("color") ?? "#4f46e5";
  const hair = hairOf(look.hair, value("hairColor") ?? "#231c1a");
  return (
    <svg viewBox="0 0 200 222" className={className} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <Scene id={look.scene} />
      {hair.back}
      <rect x="86" y="132" width="28" height="36" fill={skin} />
      <rect x="86" y="132" width="28" height="14" fill="#000" opacity="0.1" />
      <Outfit id={look.outfit} c={c} skin={skin} />
      <circle cx="56" cy="98" r="9" fill={skin} /><circle cx="144" cy="98" r="9" fill={skin} />
      <path d="M56 88 C56 54 78 44 100 44 C122 44 144 54 144 88 C144 126 122 144 100 144 C78 144 56 126 56 88 Z" fill={skin} />
      <ellipse cx="82" cy="97" rx="5" ry="6.5" fill={INK} /><ellipse cx="118" cy="97" rx="5" ry="6.5" fill={INK} />
      <circle cx="84" cy="94.5" r="1.8" fill="#fff" /><circle cx="120" cy="94.5" r="1.8" fill="#fff" />
      <path d="M74 84 q8 -5 15 -1 M111 83 q7 -4 15 1" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="72" cy="112" r="7" fill="#e5484d" opacity="0.18" /><circle cx="128" cy="112" r="7" fill="#e5484d" opacity="0.18" />
      <path d="M86 118 Q100 132 114 118" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      {hair.front}
      {look.extra === "glasses" && <g fill="#fff" fillOpacity="0.25" stroke={INK} strokeWidth="3"><circle cx="82" cy="97" r="13" /><circle cx="118" cy="97" r="13" /><path d="M95 96 q5 -4 10 0" fill="none" /></g>}
      <Hat id={look.hat} c={c} />
      {value("extra") && <text x="160" y="212" fontSize="46" textAnchor="middle">{value("extra")}</text>}
    </svg>
  );
}
