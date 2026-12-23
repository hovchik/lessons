"use client";

import type { ReactNode } from "react";
import { t } from "../labels";
import { Ball, Block, ease, Shadow, Tag } from "./draw";
import { along, curve, dOf, lerp, Lit, seg, T } from "./shape";
import type { Mech } from "./types";

/* Step-by-step informatics: loading a website, packets, the processor's cycle, HTTPS, a stack and a queue. */

const MONO = { fontFamily: "monospace", fontWeight: 700, textAnchor: "middle" } as const;

/** Dropping under gravity onto something hard: 0 at the top, 1 on the ground, with one small bounce. */
const drop = (s: number) => {
  if (s < 0.6) return (Math.max(0, s) / 0.6) ** 2;
  const u = Math.min(1, (s - 0.6) / 0.4);
  return 1 - 0.32 * u * (1 - u);
};

/** A small envelope (a message on its way) centred at x, y. */
function Env({ x, y, color = "#f59e0b", label }: { x: number; y: number; color?: string; label?: string }) {
  return (
    <g>
      <rect x={x - 12} y={y - 6} width="26" height="18" rx="2" fill="#0f172a" opacity="0.15" />
      <rect x={x - 13} y={y - 9} width="26" height="18" rx="2" fill="#fff" /><rect x={x - 13} y={y - 9} width="26" height="18" rx="2" fill="url(#lit-face)" stroke={color} strokeWidth="1.6" />
      <path d={`M${x - 13},${y - 9} L${x},${y + 2} L${x + 13},${y - 9} M${x - 13},${y + 9} L${x - 4},${y - 1} M${x + 13},${y + 9} L${x + 4},${y - 1}`} fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      {label ? <Tag x={x} y={y + 22} color={color}>{label}</Tag> : null}
    </g>
  );
}

/** A cable: dark sleeve with a light line along it. */
const Cable = ({ d, on }: { d: string; on?: string }) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#64748b" strokeWidth="4.4" /><path d={d} stroke={on ?? "#cbd5e1"} strokeWidth="1.8" /></g>;

/** A cabinet of servers with blinking lights. */
function Rack({ x, y, w, n, p, on, color }: { x: number; y: number; w: number; n: number; p: number; on: boolean; color: string }) {
  return (
    <g>
      <Shadow x={x} y={y + n * 15 + 7} r={w * 0.52} />
      <Block x={x - w / 2} y={y} w={w} h={n * 15 + 7} color="#27324a" lit="rod" rx={3} stroke={on ? color : "#0f172a"} />
      {Array.from({ length: n }, (_, j) => (
        <g key={j}>
          <Block x={x - w / 2 + 5} y={y + 4 + j * 15} w={w - 10} h={12} color="#55657f" rx={1.5} />
          <path d={Array.from({ length: 6 }, (_, m) => `M${x + 2 + m * (w / 2 - 14) / 6},${y + 7.5 + j * 15} v5`).join("")} stroke="#1e293b" strokeWidth="1.6" />
          {[0, 1].map((m) => <circle key={m} cx={x - w / 2 + 12 + m * 7} cy={y + 10 + j * 15} r="2" fill={on && Math.floor(p * 12 + j * 1.7 + m) % 2 ? "#4ade80" : m ? "#b45309" : "#15803d"} />)}
        </g>
      ))}
    </g>
  );
}

/* ---------------- how a website loads ---------------- */

const BR = { x: 14, y: 40, w: 128, h: 100 };
const TO_DNS = curve([[150, 150], [172, 138], [168, 92], [184, 62], [208, 56]]);
const TO_SRV = curve([[150, 156], [176, 172], [196, 158], [218, 160]]);

const website: Mech = {
  title: t("What happens when you open a website", "Ինչ է կատարվում, երբ բացում ես կայքը", "Что происходит, когда ты открываешь сайт"),
  caps: [
    t("You type example.com in the browser's address bar and press Enter. The browser knows the name, but to reach a computer on the internet it needs a number: an IP address.", "Դիտարկիչի հասցեի տողում գրում ես example.com և սեղմում Enter։ Դիտարկիչը գիտի անունը, բայց ինտերնետում համակարգչին հասնելու համար նրան պետք է թիվ՝ IP հասցե։", "Ты набираешь example.com в адресной строке браузера и нажимаешь Enter. Браузер знает имя, но, чтобы добраться до компьютера в интернете, ему нужно число — IP-адрес."),
    t("DNS: the browser asks a DNS server, the internet's phone book, \"Where is example.com?\" The answer comes back: 203.0.113.5.", "DNS․ դիտարկիչը հարցնում է DNS սերվերին՝ ինտերնետի հեռախոսագրքին. «Որտե՞ղ է example.com-ը»։ Պատասխանը գալիս է՝ 203.0.113.5։", "DNS: браузер спрашивает DNS-сервер, телефонную книгу интернета: «Где находится example.com?» Приходит ответ: 203.0.113.5."),
    t("Request: the browser, the client, sends an HTTP request to that address: GET /, which means \"please give me the main page\". With HTTPS it travels encrypted.", "Հարցում․ դիտարկիչը՝ կլիենտը, այդ հասցեին ուղարկում է HTTP հարցում՝ GET /, որը նշանակում է «խնդրում եմ, տուր ինձ գլխավոր էջը»։ HTTPS-ի դեպքում այն գնում է ծածկագրված։", "Запрос: браузер, то есть клиент, отправляет на этот адрес HTTP-запрос GET /, что значит «пожалуйста, дай мне главную страницу». С HTTPS он идёт в зашифрованном виде."),
    t("Response: the server answers with the status code 200 OK and the page's HTML, split into many small packets. If the page did not exist, the code would be 404 Not Found.", "Պատասխան․ սերվերը պատասխանում է 200 OK կարգավիճակի կոդով և էջի HTML-ով՝ բաժանված բազմաթիվ փոքր փաթեթների։ Եթե էջը գոյություն չունենար, կոդը կլիներ 404 Not Found։", "Ответ: сервер отвечает кодом состояния 200 OK и HTML-кодом страницы, разбитым на много маленьких пакетов. Если бы страницы не было, код был бы 404 Not Found."),
    t("The browser reads the HTML, asks for the pictures and styles it mentions with more requests, and draws the page. All of this usually takes less than a second.", "Դիտարկիչը կարդում է HTML-ը, լրացուցիչ հարցումներով խնդրում է դրանում նշված նկարներն ու ոճերը և գծում էջը։ Այս ամենը սովորաբար տևում է վայրկյանից պակաս։", "Браузер читает HTML, дополнительными запросами просит упомянутые в нём картинки и стили и рисует страницу. Обычно всё это занимает меньше секунды."),
  ],
  draw: (i, p, lang) => {
    const k = ease(p), get = seg(p, 0.3, 0.85);
    const go = seg(p, 0.02, 0.4), back = seg(p, 0.48, 0.88);
    const ask = along(i === 1 ? TO_DNS : TO_SRV, i === 1 ? (back > 0 ? 1 - back : go) : seg(p, 0.02, 0.8));
    const typed = "example.com".slice(0, Math.min(11, Math.floor(p * 18)));
    return (
      <g>
        <rect width="320" height="220" fill="#eef4fb" /><rect y="176" width="320" height="44" fill="#dbe4ef" />
        <Cable d={dOf(TO_DNS)} on={i === 1 ? "#a78bfa" : undefined} /><Cable d={dOf(TO_SRV)} on={i > 1 ? "#fbbf24" : undefined} />
        {/* laptop with the browser on its screen */}
        <Shadow x={78} y={166} r={76} />
        <Block x={BR.x - 6} y={BR.y - 6} w={BR.w + 12} h={BR.h + 12} color="#2b3547" rx={6} stroke="#0f172a" />
        <rect x={BR.x} y={BR.y} width={BR.w} height={BR.h} fill="#fff" />
        <Lit d={`M${BR.x - 6},${BR.y + BR.h + 6} H${BR.x + BR.w + 6} L${BR.x + BR.w + 16},${BR.y + BR.h + 20} H${BR.x - 14} Z`} c="#b8c3d1" stroke="#64748b" /><path d={`M${BR.x + 6},${BR.y + BR.h + 10} H${BR.x + BR.w - 6} M${BR.x + 3},${BR.y + BR.h + 13.5} H${BR.x + BR.w - 3}`} stroke="#475569" strokeWidth="2" strokeDasharray="5 1.6" />
        <rect x={BR.x - 14} y={BR.y + BR.h + 20} width={BR.w + 30} height="4" rx="2" fill="#7b8aa0" />
        <rect x={BR.x} y={BR.y} width={BR.w} height="22" fill="#e2e8f0" />
        {["#ef4444", "#f59e0b", "#22c55e"].map((c, j) => <circle key={c} cx={BR.x + 7 + j * 7} cy={BR.y + 11} r="2.4" fill={c} />)}
        <rect x={BR.x + 26} y={BR.y + 4} width={BR.w - 31} height="14" rx="7" fill="#fff" stroke={i === 0 ? "#4f46e5" : "#cbd5e1"} strokeWidth={i === 0 ? 2 : 1} />
        <text x={BR.x + 32} y={BR.y + 14} fontSize="7.6" fontFamily="monospace" fill="#334155">{i === 0 ? typed + (p % 0.25 < 0.125 ? "|" : "") : "https://example.com"}</text>
        {i === 4 ? (
          <g>
            <Block x={BR.x + 6} y={BR.y + 28} w={BR.w - 12} h={14} color="#4f46e5" rx={2} />
            {[0, 1, 2].map((j) => <rect key={j} x={BR.x + 12 + j * 22} y={BR.y + 33} width="16" height="4" rx="2" fill="#fff" opacity="0.8" />)}
            <rect x={BR.x + 6} y={BR.y + 48} width="54" height="44" rx="3" fill="#e2e8f0" />
            <svg x={BR.x + 6} y={BR.y + 48} width="54" height={44 * get} viewBox={`0 0 54 ${44 * get || 1}`}><rect width="54" height="44" fill="url(#mat-sky)" /><circle cx="42" cy="10" r="5" fill="#fbbf24" /><path d="M0,38 L16,16 L27,30 L36,20 L54,38 V44 H0 Z" fill="#6a8f8a" /><path d="M12,22 L16,16 L20.5,22 Z" fill="#fff" /><rect y="36" width="54" height="8" fill="#5da84f" /></svg>
            {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={BR.x + 66} y={BR.y + 50 + j * 9} width={(56 - (j % 3) * 9) * seg(p, 0.05 + j * 0.05, 0.25 + j * 0.05)} height="5" rx="2" fill="#a9b6c8" />)}
          </g>
        ) : i === 3 ? (
          <g>{["<html>", "<h1>Hi</h1>", "<img …>", "</html>"].map((s, j) => <text key={s} x={BR.x + 12 + (j % 3 ? 8 : 0)} y={BR.y + 38 + j * 15} fontSize="9" fontFamily="monospace" fontWeight="700" fill="#4f46e5" opacity={seg(p, 0.42 + j * 0.12, 0.47 + j * 0.12)}>{s}</text>)}</g>
        ) : (
          <g>
            <Tag x={BR.x + BR.w / 2} y={BR.y + 82} color="#64748b" plain>{i === 0 ? T(lang, "press Enter", "սեղմիր Enter", "нажми Enter") : T(lang, "loading…", "բեռնվում է…", "загрузка…")}</Tag>
            {i === 0 ? <g transform={`translate(${BR.x + BR.w / 2},${BR.y + 50 + 3 * Math.sin(Math.PI * seg(p, 0.72, 0.92))})`}><Block x={-17} y={-11} w={34} h={23} color="#cbd5e1" rx={4} stroke="#64748b" /><path d="M8,-6 V2 H-8 m4,-4 l-4,4 l4,4" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g>
              : <g transform={`translate(${BR.x + BR.w / 2},${BR.y + 50}) rotate(${360 * p})`}><circle r="11" fill="none" stroke="#dbe4ef" strokeWidth="4" /><path d="M0,-11 A11,11 0 0 1 11,0" fill="none" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" /></g>}
          </g>
        )}
        <Tag x={78} y={186} color="#334155">{T(lang, "Your browser (client)", "Քո դիտարկիչը (կլիենտ)", "Твой браузер (клиент)")}</Tag>
        <Rack x={256} y={36} w={92} n={2} p={p} on={i === 1} color="#7c3aed" />
        <Tag x={256} y={28} color="#5b21b6">DNS</Tag>
        <text x="250" y="90" fontSize="7.6" fill="#5b21b6" {...MONO}>example.com → 203.0.113.5</text>
        <Rack x={262} y={122} w={88} n={4} p={p} on={i > 1} color="#f59e0b" />
        <Tag x={258} y={208} color="#334155">{T(lang, "server", "սերվեր", "сервер")} 203.0.113.5</Tag>
        {i === 1 && p < 0.93 ? <Env x={ask.x} y={ask.y} color="#6d28d9" label={back > 0 ? "203.0.113.5" : "example.com?"} /> : null}
        {i === 2 && p < 0.86 ? <Env x={ask.x} y={ask.y} color="#e11d48" label="GET /" /> : null}
        {i === 3 ? [3, 2, 1, 0].map((j) => { const s = seg(p, 0.02 + j * 0.12, 0.44 + j * 0.12), q = along(TO_SRV, 1 - s); return s > 0 && s < 1 ? <Env key={j} x={q.x} y={q.y} color="#15803d" label={j === 0 ? "200 OK" : undefined} /> : null; }) : null}
        {i === 4 ? <g>{[0, 1].map((j) => { const s = seg(p, 0.02 + j * 0.16, 0.36 + j * 0.16), q = along(TO_SRV, 1 - s); return s > 0 && s < 1 ? <Env key={j} x={q.x} y={q.y} color="#15803d" /> : null; })}<g opacity={k}><Tag x={226} y={108} color="#15803d">{T(lang, "less than a second", "վայրկյանից պակաս", "меньше секунды")}</Tag></g></g> : null}
      </g>
    );
  },
};

/* ---------------- packets ---------------- */

const NODES: Array<[number, number]> = [[34, 104], [100, 52], [100, 150], [172, 92], [188, 160], [230, 44], [284, 104]];
const LINKS = [[0, 1], [0, 2], [1, 3], [1, 5], [2, 3], [2, 4], [3, 6], [4, 6], [5, 6], [3, 5]];
const ROUTES = [[0, 1, 5, 6], [0, 2, 4, 6], [0, 1, 3, 6], [0, 2, 3, 6]];
const PCOL = ["#4f46e5", "#e11d48", "#0f9f6e", "#d97706"];
const WORD = ["HEL", "LO ", "ARM", "ENIA"];
/** The packets in the order in which they arrive. */
const ARRIVE = [2, 0, 3, 1];
const TRAY = 200;
const slotX = (j: number) => 100 + j * 40;
const onRoute = (r: number, s: number) => along(ROUTES[r].map((n) => NODES[n]), s);

function Packet({ x, y, n, a = 0 }: { x: number; y: number; n: number; a?: number }) {
  const box = { x: -18, y: -10, width: 36, height: 20, rx: 3 };
  return (
    <g transform={`translate(${x},${y}) rotate(${a})`}>
      <rect {...box} y={-8} fill="#0f172a" opacity="0.2" /><rect {...box} fill={PCOL[n]} /><rect {...box} width="11" fill="#0f172a" opacity="0.4" /><rect {...box} fill="url(#lit-face)" stroke="#0f172a" strokeOpacity="0.4" strokeWidth="0.8" />
      <text x="-12.5" y="3.5" textAnchor="middle" fontSize="9" fontWeight="900" fill="#fff">{n + 1}</text>
      <text x="5.5" y="3.3" fontSize="9" fill="#fff" {...MONO}>{WORD[n].trim() + (n === 1 ? "␣" : "")}</text>
    </g>
  );
}

const Computer = ({ x, y }: { x: number; y: number }) => (
  <g>
    <Shadow x={x} y={y + 24} r={20} />
    <path d={`M${x - 4},${y + 12} h8 l2,10 h-12 Z`} fill="#94a3b8" /><rect x={x - 12} y={y + 21} width="24" height="3.5" rx="1.5" fill="#64748b" />
    <Block x={x - 23} y={y - 18} w={46} h={32} color="#2b3547" rx={4} stroke="#0f172a" /><rect x={x - 19.5} y={y - 14.5} width="39" height="25" fill="#bfe0fb" /><path d={`M${x - 19.5},${y - 14.5} h22 l-14,25 h-8 Z`} fill="#fff" opacity="0.4" />
  </g>
);

const packets: Mech = {
  title: t("How data travels in packets", "Ինչպես են տվյալները ճամփորդում փաթեթներով", "Как данные путешествуют пакетами"),
  caps: [
    t("A message, a photo or a page is never sent in one piece. It is cut into small packets, and each gets a label: who sends it, where it goes and its number.", "Հաղորդագրությունը, լուսանկարը կամ էջը երբեք մեկ կտորով չի ուղարկվում։ Այն կտրատվում է փոքր փաթեթների, և յուրաքանչյուրը ստանում է պիտակ՝ ով է ուղարկում, ուր է գնում և դրա համարը։", "Сообщение, фото или страница никогда не отправляются одним куском. Их режут на маленькие пакеты, и у каждого есть ярлык: кто отправил, куда идёт и его номер."),
    t("Routers pass each packet on along whatever path is free at that moment, so packets of the same message can take different routes.", "Երթուղիչները յուրաքանչյուր փաթեթ փոխանցում են այն ճանապարհով, որն այդ պահին ազատ է, ուստի միևնույն հաղորդագրության փաթեթները կարող են գնալ տարբեր ճանապարհներով։", "Маршрутизаторы передают каждый пакет по тому пути, который в этот момент свободен, поэтому пакеты одного сообщения могут идти разными дорогами."),
    t("Because the routes differ, packets can arrive in the wrong order: here 3 came first. The numbers on the labels tell the receiver the right order.", "Քանի որ ճանապարհները տարբեր են, փաթեթները կարող են հասնել սխալ հերթականությամբ․ այստեղ առաջինը հասավ 3-րդը։ Պիտակների համարները ստացողին ասում են ճիշտ հերթականությունը։", "Так как маршруты разные, пакеты могут прийти не по порядку: здесь первым пришёл третий. Номера на ярлыках подсказывают получателю правильный порядок."),
    t("If a packet is lost or damaged on the way, the receiver notices a missing number and asks for that one again. Only the missing piece is sent twice.", "Եթե փաթեթը ճանապարհին կորչում կամ վնասվում է, ստացողը նկատում է բացակայող համարը և նորից խնդրում հենց այն։ Կրկին ուղարկվում է միայն բացակայող կտորը։", "Если пакет потерялся или повредился в пути, получатель замечает пропущенный номер и просит прислать именно его. Повторно отправляется только недостающий кусочек."),
    t("When all the numbers are there, the packets are put back together and the message is whole again. If one route breaks, the others keep working: the internet was designed this way.", "Երբ բոլոր համարները տեղում են, փաթեթները նորից միացվում են, և հաղորդագրությունը կրկին ամբողջական է։ Եթե մի ճանապարհը խափանվում է, մյուսները շարունակում են աշխատել․ ինտերնետը հենց այդպես է նախագծված։", "Когда все номера на месте, пакеты снова собираются, и сообщение становится целым. Если один маршрут сломается, другие продолжат работать: интернет так и задуман."),
  ],
  draw: (i, p, lang) => {
    const at = (j: number): { x: number; y: number } | null => {
      const slot = ARRIVE.indexOf(j);
      if (i === 1) {
        const lift = seg(p, 0.02 + j * 0.05, 0.22 + j * 0.05), run = seg(p, 0.24 + j * 0.05, 0.8 + j * 0.05) * 0.6, q = onRoute(j, run);
        return run > 0 ? q : { x: lerp(slotX(j), NODES[0][0], lift), y: lerp(TRAY, NODES[0][1], lift) };
      }
      if (i === 2) {
        const t0 = slot * 0.13, run = lerp(0.6, 1, seg(p, t0, t0 + 0.28)), fall = seg(p, t0 + 0.28, t0 + 0.45), q = onRoute(j, run);
        return fall > 0 ? { x: lerp(q.x, slotX(slot), fall), y: lerp(q.y, TRAY, fall * fall) } : q;
      }
      if (i === 3 && j === 3) {
        const run = seg(p, 0.3, 0.72), fall = seg(p, 0.74, 0.92), q = onRoute(1, run);
        return run > 0 ? { x: lerp(q.x, slotX(slot), fall), y: lerp(q.y, TRAY, fall * fall) } : null;
      }
      if (i === 4) { const s = seg(p, 0.04, 0.5); return { x: lerp(slotX(slot), slotX(j), s), y: TRAY - Math.abs(j - slot) * 11 * Math.sin(s * Math.PI) }; }
      return { x: slotX(slot), y: TRAY };
    };
    const strip = (c: string, e: string, s: string) => <g><rect x="66" y="6" width="188" height="24" rx="4" fill={c} /><rect x="66" y="6" width="188" height="24" rx="4" fill="url(#lit-face)" stroke={e} /><text x="160" y="22" fontSize="12" fill="#1e1b4b" {...MONO}>{s}</text></g>;
    // the request for the lost packet runs back to the sender first
    const plea = i === 3 ? onRoute(1, 1 - seg(p, 0.05, 0.3)) : null;
    return (
      <g>
        <rect width="320" height="220" fill="#f1f6fc" />
        {LINKS.map(([a, b], j) => <Cable key={j} d={dOf([NODES[a], NODES[b]])} />)}
        {i === 1 || i === 2 ? ROUTES.map((r, j) => <path key={j} d={dOf(r.map((n) => [NODES[n][0], NODES[n][1] + (j - 1.5) * 1.6]))} fill="none" stroke={PCOL[j]} strokeWidth="1.6" strokeDasharray="4 3" />) : null}
        {NODES.slice(1, -1).map(([x, y], j) => (
          <g key={j}>
            <Shadow x={x} y={y + 9} r={17} />
            <path d={`M${x - 10},${y - 4} V${y - 19} M${x + 10},${y - 4} V${y - 19}`} stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
            <Block x={x - 17} y={y - 7} w={34} h={15} color="#5b6b86" rx={3} stroke="#27324a" />
            {[0, 1, 2].map((m) => <circle key={m} cx={x - 9 + m * 6} cy={y + 1} r="1.7" fill={i > 0 && i < 4 && Math.floor(p * 10 + m + j) % 3 === 0 ? "#4ade80" : "#1e293b"} />)}
          </g>
        ))}
        <Computer x={NODES[0][0]} y={NODES[0][1]} /><Computer x={NODES[6][0]} y={NODES[6][1]} />
        <Tag x={6} y={NODES[0][1] + 40} anchor="start" color="#334155">{T(lang, "sender", "ուղարկող", "отправитель")}</Tag>
        <Tag x={314} y={NODES[6][1] + 40} anchor="end" color="#334155">{T(lang, "receiver", "ստացող", "получатель")}</Tag>
        <Block x={74} y={TRAY + 11} w={172} h={6} color="#9aa8ba" lit="bar" rx={2} />
        {i === 0 ? (
          <g>
            {p < 0.25 ? strip("#fff", "#94a3b8", "HELLO ARMENIA") : null}
            {p >= 0.25 ? [0, 1, 2, 3].map((j) => { const s = Math.min(1, Math.max(0, (p - 0.36 - j * 0.07) / 0.32)); return <Packet key={j} n={j} x={lerp(89 + j * 47, slotX(j), Math.min(1, s * 1.6))} y={lerp(18, TRAY, drop(s))} />; }) : null}
            {p > 0.08 && p < 0.25 ? <path d="M113,2 V34 M160,2 V34 M207,2 V34" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="3 2" /> : null}
          </g>
        ) : null}
        {i === 3 && p < 0.92 ? <rect x={slotX(2) - 18} y={TRAY - 10} width="36" height="20" rx="3" fill="#fff" stroke="#e11d48" strokeWidth="1.6" strokeDasharray="3 2" /> : null}
        {i > 0 ? [0, 1, 2, 3].map((j) => { const q = at(j); return q ? <Packet key={j} n={j} x={q.x} y={q.y} /> : null; }) : null}
        {plea && p < 0.3 ? <g><Ball x={plea.x} y={plea.y} r={9} color="#e11d48" /><text x={plea.x} y={plea.y + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">4?</text></g> : null}
        {i === 3 ? <Tag x={160} y={16} color="#e11d48">{T(lang, "Number 4 is missing: send it again!", "4-րդը բացակայում է․ ուղարկի՛ր նորից։", "Нет четвёртого: пришли его снова!")}</Tag> : null}
        {i === 4 ? <g opacity={seg(p, 0.5, 0.7)}>{strip("#bbf7d0", "#16a34a", "HELLO ARMENIA ✓")}</g> : null}
      </g>
    );
  },
};

/* ---------------- the instruction cycle ---------------- */

const PROGRAM = ["LOAD [6]", "ADD [7]", "STORE [8]", "HALT", "", "", "20", "22"];
/** Registers before each step: PC, IR, ACC and memory cell 8. */
const BEFORE = [["0", "", "0", "0"], ["0", "LOAD [6]", "0", "0"], ["0", "LOAD [6]", "0", "0"], ["1", "LOAD [6]", "20", "0"], ["2", "ADD [7]", "42", "0"], ["3", "STORE [8]", "42", "42"]];
const cellY = (n: number) => 22 + n * 22;
/** What travels over the bus: from a, to b, over the time window. */
type Trip = { v: string; from: number[]; to: number[]; a: number; b: number };
const REG = { ir: [106, 88], acc: [106, 118] };
const cell = (n: number) => [280, cellY(n)];
const TRIPS: Trip[][] = [
  [{ v: "LOAD [6]", from: cell(0), to: REG.ir, a: 0.15, b: 0.7 }],
  [],
  [{ v: "20", from: cell(6), to: REG.acc, a: 0.1, b: 0.65 }],
  [{ v: "ADD [7]", from: cell(1), to: REG.ir, a: 0.03, b: 0.3 }, { v: "22", from: cell(7), to: [130, 160], a: 0.45, b: 0.72 }],
  [{ v: "STORE [8]", from: cell(2), to: REG.ir, a: 0.03, b: 0.3 }, { v: "42", from: REG.acc, to: cell(8), a: 0.45, b: 0.75 }],
  [{ v: "HALT", from: cell(3), to: REG.ir, a: 0.1, b: 0.5 }],
];

const fetchcycle: Mech = {
  title: t("Fetch, decode, execute", "Բերել, վերծանել, կատարել", "Выбрать, декодировать, выполнить"),
  hint: t("A tiny processor runs a program that adds 20 and 22. The program and the numbers sit in the same memory.", "Փոքրիկ պրոցեսորը կատարում է ծրագիր, որը գումարում է 20-ը և 22-ը։ Ծրագիրը և թվերը գտնվում են նույն հիշողության մեջ։", "Крошечный процессор выполняет программу, которая складывает 20 и 22. Программа и числа лежат в одной и той же памяти."),
  caps: [
    t("Fetch: the program counter PC says 0, so the control unit copies the instruction in memory cell 0, LOAD [6], into the instruction register IR.", "Բերում․ ծրագրի հաշվիչ PC-ն ցույց է տալիս 0, ուստի կառավարման սարքը հիշողության 0 բջջի հրահանգը՝ LOAD [6], պատճենում է հրահանգների IR ռեգիստրի մեջ։", "Выборка: счётчик команд PC показывает 0, поэтому устройство управления копирует команду из ячейки памяти 0, LOAD [6], в регистр команд IR."),
    t("Decode: the control unit works out what the code means: \"copy the number from cell 6 into the accumulator\".", "Վերծանում․ կառավարման սարքը պարզում է, թե ինչ է նշանակում կոդը. «պատճենիր 6 բջջի թիվը կուտակիչի մեջ»։", "Декодирование: устройство управления выясняет смысл кода: «скопируй число из ячейки 6 в аккумулятор»."),
    t("Execute: 20 travels along the bus into the accumulator ACC. The PC goes up by one, so the next fetch takes cell 1.", "Կատարում․ 20-ը դողով անցնում է ACC կուտակիչի մեջ։ PC-ն մեկով մեծանում է, ուստի հաջորդ բերումը վերցնում է 1 բջիջը։", "Выполнение: число 20 по шине попадает в аккумулятор ACC. PC увеличивается на единицу, и следующая выборка возьмёт ячейку 1."),
    t("A whole new cycle for ADD [7]: fetch, decode, and the ALU adds 22 to the accumulator: 20 + 22 = 42.", "Նոր ամբողջական ցիկլ ADD [7]-ի համար՝ բերում, վերծանում, և ԹՏՍ-ն 22-ը գումարում է կուտակիչին․ 20 + 22 = 42։", "Новый полный цикл для ADD [7]: выборка, декодирование, и АЛУ прибавляет 22 к аккумулятору: 20 + 22 = 42."),
    t("STORE [8] writes the answer back into memory cell 8, where other programs can read it.", "STORE [8]-ը պատասխանը հետ է գրում հիշողության 8 բջջի մեջ, որտեղից այլ ծրագրեր կարող են կարդալ այն։", "STORE [8] записывает ответ обратно в ячейку памяти 8, откуда его смогут прочитать другие программы."),
    t("HALT stops the program. A real 3 GHz processor repeats this cycle billions of times a second, on several cores at once.", "HALT-ը կանգնեցնում է ծրագիրը։ Իրական 3 ԳՀց պրոցեսորը կրկնում է այս ցիկլը վայրկյանում միլիարդավոր անգամներ՝ միաժամանակ մի քանի միջուկների վրա։", "HALT останавливает программу. Настоящий процессор на 3 ГГц повторяет этот цикл миллиарды раз в секунду, сразу на нескольких ядрах."),
  ],
  draw: (i, p, lang) => {
    const trips = TRIPS[i], full = i === 3 || i === 4;
    const phase = full ? (p < 0.32 ? 0 : p < 0.44 ? 1 : 2) : i === 0 || i === 5 ? 0 : i;
    const done = (n: number) => trips[n] && p >= trips[n].b;
    let [pc, ir, acc, mem8] = BEFORE[i];
    if (i !== 2 && done(0)) ir = trips[0].v;
    if (i === 2 && done(0)) acc = "20";
    if (i === 3 && p > 0.8) acc = "42";
    if (i === 4 && done(1)) mem8 = "42";
    if (i > 1 && i < 5 && p > 0.82) pc = String(Number(pc) + 1);
    const name = [T(lang, "fetch", "բերել", "выборка"), T(lang, "decode", "վերծանել", "декодирование"), T(lang, "execute", "կատարել", "выполнение")];
    const hot = (r: string) => (r === "PC" && (i === 0 && p < 0.15 || i > 1 && i < 5 && p > 0.82)) || (r === "IR" && (i === 1 || (i !== 2 && done(0) && phase < 2))) || (r === "ACC" && ((i === 2 && done(0)) || (i === 3 && p > 0.8) || (i === 4 && p > 0.4)));
    const pins = Array.from({ length: 14 }, (_, j) => j);
    return (
      <g>
        <rect width="320" height="220" fill="#1f6b4f" /><rect width="320" height="220" fill="url(#lit-face)" opacity="0.5" />
        <path d="M0,60 H8 M176,40 H204 V14 H232 M176,180 H210 V204 H232 M60,214 V220 M120,214 V220" fill="none" stroke="#7fd1a8" strokeWidth="1.4" opacity="0.7" />
        {/* the processor on its pins */}
        {pins.map((j) => <g key={j} fill="#d9c27a"><rect x="3" y={18 + j * 14} width="6" height="5" /><rect x="175" y={18 + j * 14} width="6" height="5" /></g>)}
        <Block x={8} y={8} w={168} h={204} color="#dfe5f0" rx={6} stroke="#0f172a" />
        <Tag x={92} y={26} color="#3730a3" plain>{T(lang, "Processor", "Պրոցեսոր", "Процессор")}</Tag>
        {([["PC", pc, 48], ["IR", ir, 78], ["ACC", acc, 108]] as const).map(([r, v, y]) => (
          <g key={r}>
            <text x="16" y={y + 14} fontSize="10" fontWeight="900" fill="#334155">{r}</text>
            <rect x="48" y={y} width="116" height="21" rx="3" fill={hot(r) ? "#fef3c7" : "#fff"} stroke={hot(r) ? "#f59e0b" : "#8f9dc0"} strokeWidth="2" />
            <text x="106" y={y + 14.5} fontSize="11.5" fill="#1e1b4b" {...MONO}>{v}</text>
          </g>
        ))}
        <Block x={16} y={142} w={72} h={34} color={phase < 2 ? "#fbd35e" : "#b9c5e8"} rx={4} stroke="#64748b" />
        <text x="52" y="162.5" textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#312e81">{T(lang, "control", "կառավարում", "управление")}</text>
        <Lit d="M96,142 H122 L130,150 L138,142 H164 L156,176 H104 Z" c={full && phase === 2 && i === 3 ? "#fbd35e" : "#b9c5e8"} stroke="#64748b" />
        <Tag x={130} y={171} color="#312e81" plain>{T(lang, "ALU", "ԹՏՍ", "АЛУ")}</Tag>
        {i === 3 && p > 0.72 ? <Tag x={130} y={138} color="#b45309">20 + 22 = 42</Tag> : null}
        {i === 1 ? <Tag x={92} y={138} color="#b45309">[6] → ACC</Tag> : null}
        {name.map((s, j) => <g key={j}><rect x={13 + j * 54} y="185" width="50" height="19" rx="9.5" fill={phase === j ? "#4f46e5" : "#fff"} stroke="#4f46e5" /><text x={38 + j * 54} y="197.8" textAnchor="middle" fontSize="8" fontWeight="900" fill={phase === j ? "#fff" : "#4f46e5"}>{s}</text></g>)}
        {/* the bus: a bundle of copper tracks */}
        {[0, 1, 2, 3].map((j) => <rect key={j} x="181" y={100 + j * 5} width="49" height="2.8" fill="#e8b04a" />)}
        <text x="205" y="94" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">{T(lang, "bus", "դող", "шина")}</text>
        <Block x={230} y={6} w={86} h={208} color="#2b3a55" rx={4} stroke="#0f172a" />
        {PROGRAM.concat("").map((v, n) => {
          const from = trips.some((q) => q.from[0] === 280 && q.from[1] === cellY(n) && p < q.b), lit = from || (n === 8 && i === 4 && done(1));
          return (
            <g key={n}>
              <text x="240" y={cellY(n) + 4} textAnchor="middle" fontSize="9" fontWeight="900" fill="#cbd5e1">{n}</text>
              <rect x="248" y={cellY(n) - 9} width="64" height="18" rx="2" fill={lit ? "#fef3c7" : n >= 6 ? "#dcfce7" : "#fff"} stroke={lit ? "#f59e0b" : "#94a3b8"} strokeWidth={lit ? 2 : 1} />
              <text x="280" y={cellY(n) + 3.5} fontSize="10" fill="#1e1b4b" {...MONO}>{n === 8 ? mem8 : v}</text>
            </g>
          );
        })}
        {trips.map((q, n) => {
          if (p <= q.a || p >= q.b) return null;
          const at = along(q.from[0] > q.to[0] ? [q.from, [240, q.from[1]], [228, 108], [184, 108], q.to] : [q.from, [184, 108], [228, 108], [240, q.to[1]], q.to], seg(p, q.a, q.b));
          return <g key={n} transform={`translate(${at.x},${at.y})`}><rect x="-32" y="-8" width="64" height="18" rx="3" fill="#0f172a" opacity="0.25" /><Block x={-32} y={-10} w={64} h={18} color="#fcd34d" rx={3} stroke="#92400e" /><text y="3" fontSize="10" fill="#78350f" {...MONO}>{q.v}</text></g>;
        })}
      </g>
    );
  },
};

/* ---------------- HTTPS with padlocks ---------------- */

/** A brass padlock; open 0 = snapped shut, 1 = open. */
function Lock({ x, y, open = 0, s = 1 }: { x: number; y: number; open?: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`translate(0,${-5 * open}) rotate(${22 * open} 6 -2)`} fill="none"><path d="M-6,0 V-7 A6,6 0 0 1 6,-7 V0" stroke="#475569" strokeWidth="4" /><path d="M-6,0 V-7 A6,6 0 0 1 6,-7 V0" stroke="#dbe3ec" strokeWidth="2" /></g>
      <Block x={-10} y={-2} w={20} h={16} color="#33a457" rx={3} stroke="#14532d" /><circle cy="4.5" r="2.2" fill="#0f2f1c" /><path d="M0,5 V9.5" stroke="#0f2f1c" strokeWidth="2" />
    </g>
  );
}

const Key = ({ x, y, c, e, a = 0, o }: { x: number; y: number; c: string; e: string; a?: number; o?: number }) => (
  <g opacity={o} transform={`translate(${x},${y}) rotate(${a})`} fill="none" strokeLinejoin="round">
    {[[e, 6], [c, 3.4]].map(([k, w]) => <g key={k} stroke={String(k)} strokeWidth={w}><circle cx="-7" r="5.5" /><path d="M-1.5,0 H15 M9,0 V5 M14,0 V5" /></g>)}
  </g>
);

/** Head and shoulders of a person; `hood` for the one who listens in. */
function Person({ x, y, shirt, hood }: { x: number; y: number; shirt: string; hood?: boolean }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <Lit d="M-22,24 C-22,6 -12,2 0,2 C12,2 22,6 22,24 Z" c={shirt} stroke="#1e293b" w={0.8} />
      {hood ? <Lit d="M-15,4 C-19,-20 -10,-31 0,-31 C10,-31 19,-20 15,4 C8,10 -8,10 -15,4 Z" c={shirt} stroke="#1e293b" w={0.8} /> : <rect x="-4" y="-4" width="8" height="9" fill="#d9a27a" />}
      <Ball x={0} y={-13} r={10.5} color="#f0c09a" />
      {hood ? <path d="M-10,-16 C-8,-25 8,-25 10,-16 C5,-20 -5,-20 -10,-16 Z" fill="#334155" /> : <path d="M-11,-13 C-13,-28 13,-28 11,-13 C8,-18 0,-20 -4,-19 C-8,-18 -9,-16 -11,-13 Z" fill="#4a2f1d" />}
      {[-4, 4].map((e) => <circle key={e} cx={e} cy="-13" r="1.4" fill="#1e293b" />)}
      <path d={hood ? "M-3,-7.5 h6" : "M-4,-8.5 q4,3.5 8,0"} fill="none" stroke="#7c2d12" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  );
}

const https: Mech = {
  title: t("How HTTPS keeps a secret", "Ինչպես է HTTPS-ը պահում գաղտնիքը", "Как HTTPS хранит секрет"),
  hint: t("A padlock story: the browser and the bank have never met, and someone is listening on the café Wi-Fi.", "Պատմություն կողպեքով․ դիտարկիչը և բանկը երբեք չեն հանդիպել, իսկ սրճարանի Wi-Fi-ում ինչ-որ մեկը գաղտնալսում է։", "История с замком: браузер и банк никогда не встречались, а в Wi-Fi кафе кто-то подслушивает."),
  caps: [
    t("Without encryption, everything you send can be read by anyone on the same network, including a password.", "Առանց ծածկագրման այն ամենը, ինչ ուղարկում ես, կարող է կարդալ նույն ցանցի ցանկացած մարդ, այդ թվում՝ գաղտնաբառը։", "Без шифрования всё, что ты отправляешь, может прочитать любой в той же сети, включая пароль."),
    t("The bank sends an open padlock that anyone may snap shut: its public key. Only the bank holds the key that opens it, the private key. A certificate proves the padlock really belongs to the bank.", "Բանկն ուղարկում է բաց կողպեք, որը ցանկացածը կարող է փակել․ դա նրա հանրային բանալին է։ Այն բացող բանալին՝ գաղտնի բանալին, միայն բանկի մոտ է։ Վկայականը ապացուցում է, որ կողպեքն իսկապես բանկինն է։", "Банк присылает открытый замок, который любой может защёлкнуть: это его открытый ключ. Ключ, который его открывает, — закрытый ключ, есть только у банка. Сертификат доказывает, что замок действительно банковский."),
    t("The browser makes up a fresh secret key, puts it in a box and snaps the bank's padlock shut. The listener sees the box but cannot open it.", "Դիտարկիչը ստեղծում է նոր գաղտնի բանալի, դնում այն տուփի մեջ և փակում բանկի կողպեքով։ Գաղտնալսողը տեսնում է տուփը, բայց չի կարող բացել։", "Браузер придумывает новый секретный ключ, кладёт его в коробку и защёлкивает банковский замок. Подслушивающий видит коробку, но открыть не может."),
    t("Only the bank can open the box with its private key. Now both sides share the same secret key, and nobody else has it.", "Միայն բանկը կարող է բացել տուփը իր գաղտնի բանալիով։ Այժմ երկու կողմերն ունեն նույն գաղտնի բանալին, և ուրիշ ոչ ոք այն չունի։", "Открыть коробку может только банк своим закрытым ключом. Теперь у обеих сторон один и тот же секретный ключ, и больше ни у кого его нет."),
    t("From now on every message is scrambled with the shared key. The listener sees only nonsense, and the browser shows a padlock next to the address.", "Այսուհետ յուրաքանչյուր հաղորդագրություն խառնվում է ընդհանուր բանալիով։ Գաղտնալսողը տեսնում է միայն անիմաստ նշաններ, իսկ դիտարկիչը հասցեի կողքին ցույց է տալիս կողպեք։", "С этого момента каждое сообщение перемешивается общим ключом. Подслушивающий видит лишь бессмыслицу, а браузер показывает замок рядом с адресом."),
  ],
  draw: (i, p, lang) => {
    const go = seg(p, 0.12, 0.72), shut = i === 2 ? seg(p, 0.02, 0.12) : 1;
    const x = i === 1 ? lerp(246, 74, go) : lerp(74, 246, go), y = 88, near = Math.exp(-(((x - 160) / 46) ** 2));
    const note = (s: string, c: string) => <g><rect x={x - 41} y={y - 9} width="84" height="22" rx="3" fill="#0f172a" opacity="0.15" /><rect x={x - 43} y={y - 12} width="86" height="22" rx="3" fill="#fff" /><rect x={x - 43} y={y - 12} width="86" height="22" rx="3" fill="url(#lit-face)" stroke={c} strokeWidth="1.4" /><text x={x} y={y + 2} fontSize="8.6" fill={c} {...MONO}>{s}</text></g>;
    const box = (bx: number, by: number, lock: ReactNode, lid = 0) => <g><Shadow x={bx} y={by + 14} r={20} /><Block x={bx - 18} y={by - 9} w={36} h={22} color="#b97f42" rx={2} stroke="#5e3a1a" /><g transform={`rotate(${-50 * lid} ${bx - 18} ${by - 8})`}><Block x={bx - 19} y={by - 14} w={38} h={8} color="#c99255" rx={2} stroke="#5e3a1a" /></g>{lock}</g>;
    const open = i === 3 ? seg(p, 0.2, 0.32) : 0, out = i === 3 ? seg(p, 0.4, 0.65) : i > 3 ? 1 : 0;
    const seen = i !== 3 && near > 0.35;
    const sees = i === 0 ? "password=ararat" : i === 1 ? T(lang, "a padlock", "կողպեք", "замок") : i === 2 ? T(lang, "a locked box", "փակ տուփ", "закрытая коробка") : i === 3 ? "…" : "x7#Qa9!kP0$w";
    return (
      <g>
        <rect width="320" height="220" fill="#f3efe8" /><rect y="150" width="320" height="70" fill="#dfd2bf" />
        {/* the browser's owner and the bank */}
        <Person x={36} y={94} shirt="#4f6bd8" />
        <Block x={12} y={108} w={48} h={3.5} color="#94a3b8" /><Lit d="M16,108 L20,88 H52 L56,108 Z" c="#475569" stroke="#1e293b" w={0.8} /><circle cx="36" cy="98" r="2.5" fill="#cbd5e1" />
        <Tag x={6} y={128} anchor="start" color="#334155">{T(lang, "your browser", "քո դիտարկիչը", "твой браузер")}</Tag>
        <Shadow x={280} y={114} r={34} />
        <Block x={250} y={64} w={60} h={46} color="#e8e1d2" stroke="#7d725c" /><Lit d="M244,65 L280,42 L316,65 Z" c="#d8cfbb" stroke="#7d725c" /><Block x={246} y={108} w={68} h={5} color="#c9bfa8" stroke="#7d725c" />
        {[0, 1, 2, 3].map((j) => <Block key={j} x={254 + j * 14.5} y={68} w={8} h={39} color="#f7f2e6" lit="rod" />)}
        <Tag x={314} y={128} anchor="end" color="#334155">{T(lang, "the bank", "բանկը", "банк")}</Tag>
        <path d={`M66,${y + 16} H248`} stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="5 4" />
        {/* the listener with an aerial */}
        <path d="M108,166 V136 M100,132 L108,140 L116,132" fill="none" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
        {seen ? [0, 1, 2].map((j) => { const s = (p * 5 + j / 3) % 1; return <path key={j} d={`M${108 - 8 - 14 * s},${126 - 14 * s} Q108,${114 - 20 * s} ${108 + 8 + 14 * s},${126 - 14 * s}`} fill="none" stroke="#e11d48" strokeWidth="1.8" opacity={1 - s} />; }) : null}
        <Person x={136} y={182} shirt="#64748b" hood />
        <rect x="170" y="152" width="144" height="42" rx="7" fill={i === 0 ? "#fee2e2" : "#fff"} stroke={i === 0 ? "#e11d48" : "#94a3b8"} /><path d="M171,172 L160,176 L171,180 Z" fill={i === 0 ? "#fee2e2" : "#fff"} />
        <text x="242" y="168" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#475569">{T(lang, "the listener sees:", "գաղտնալսողը տեսնում է․", "подслушивающий видит:")}</text>
        <text x="242" y="184" fontSize="9.5" fill={i === 0 ? "#e11d48" : "#334155"} {...MONO} opacity={i === 3 || seen || p > 0.45 ? 1 : 0.25}>{sees}</text>
        {i === 0 ? note("password=ararat", "#e11d48") : null}
        {i === 1 ? <Lock x={x} y={y} open={1} s={1.15} /> : null}
        {i === 2 ? <g>{p < 0.1 ? <Key x={x} y={y - 26 + 24 * seg(p, 0, 0.08)} c="#fde047" e="#a16207" /> : null}{box(x, y, <Lock x={x} y={y - 1} open={1 - shut} s={0.8} />, 1 - shut)}</g> : null}
        {i === 3 ? (
          <g>
            {box(246, y, open < 1 ? <Lock x={246} y={y - 1} open={open} s={0.8} /> : null, seg(p, 0.32, 0.45))}
            {p < 0.36 ? <Key x={lerp(296, 252, seg(p, 0.02, 0.18))} y={lerp(46, y + 4, seg(p, 0.02, 0.18))} a={180} c="#fb7185" e="#9f1239" /> : null}
            <Key x={lerp(246, 272, out)} y={lerp(y, 34, out)} c="#fde047" e="#a16207" o={seg(p, 0.36, 0.44)} />
          </g>
        ) : null}
        {i === 4 ? note(go < 0.04 ? "password=…" : go > 0.96 ? "password=…" : "x7#Qa9!kP0$w", "#4f46e5") : null}
        {i > 2 ? <g><Key x={36} y={48} c="#fde047" e="#a16207" /><Tag x={150} y={i > 3 ? 64 : 18} color="#92400e">{T(lang, "the same secret key on both sides", "նույն գաղտնի բանալին երկու կողմում", "один и тот же секретный ключ у обоих")}</Tag></g> : null}
        {i > 3 ? <Key x={272} y={34} c="#fde047" e="#a16207" /> : null}
        {i === 1 || i === 2 ? <g><Key x={296} y={34} a={180} c="#fb7185" e="#9f1239" /><Tag x={278} y={38} anchor="end" color="#be123c">{T(lang, "private", "գաղտնի", "закрытый")}</Tag></g> : null}
        {i === 4 ? <g><rect x="8" y="5" width="156" height="20" rx="10" fill="#fff" stroke="#94a3b8" /><Lock x={21} y={13} s={0.55} /><text x="32" y="18.5" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#334155">https://bank.example</text></g> : null}
      </g>
    );
  },
};

/* ---------------- a stack and a queue ---------------- */

const SQ = [["A"], ["A", "B"], ["A", "B", "C"], ["A", "B"], ["A", "B", "D"]];
const QQ = [["A"], ["A", "B"], ["A", "B", "C"], ["B", "C"], ["B", "C", "D"]];
const BOXC: Record<string, string> = { A: "#4f6bd8", B: "#dc4a63", C: "#22a06b", D: "#e39a26" };

const Crate = ({ x, y, w, s, o }: { x: number; y: number; w: number; s: string; o?: number }) => (
  <g opacity={o}>
    <Block x={x} y={y} w={w} h={28} color={BOXC[s]} rx={3} stroke="#1e293b" />
    <text x={x + w / 2} y={y + 19} textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff" stroke="#1e293b" strokeWidth="2" paintOrder="stroke">{s}</text>
  </g>
);

const stackqueue: Mech = {
  title: t("A stack and a queue", "Ստեկ և հերթ", "Стек и очередь"),
  caps: [
    t("Put A into both. The stack is like a pile of plates; the queue is like a line at the bus stop.", "Դնենք A-ն երկուսի մեջ էլ։ Ստեկը նման է ափսեների կույտի, իսկ հերթը՝ ավտոբուսի կանգառի հերթի։", "Положим A в обе структуры. Стек похож на стопку тарелок, а очередь — на очередь на остановке."),
    t("Add B. On the stack it goes on top (append); in the queue it joins at the back.", "Ավելացնենք B-ն։ Ստեկում այն դրվում է վերևում (append), իսկ հերթում կանգնում է վերջում։", "Добавим B. В стеке он ложится сверху (append), а в очереди встаёт в конец."),
    t("Add C. Both now hold A, B and C, but they will give them back in opposite orders.", "Ավելացնենք C-ն։ Այժմ երկուսն էլ պահում են A, B և C, բայց դրանք կվերադարձնեն հակառակ հերթականությամբ։", "Добавим C. Теперь в обеих A, B и C, но отдавать они их будут в противоположном порядке."),
    t("Take one out. The stack gives C, the last one in (LIFO, pop()). The queue gives A, the first one in (FIFO, popleft()).", "Հանենք մեկը։ Ստեկը տալիս է C-ն՝ վերջինը մտածը (LIFO, pop())։ Հերթը տալիս է A-ն՝ առաջինը մտածը (FIFO, popleft())։", "Достанем один элемент. Стек отдаёт C — последний вошедший (LIFO, pop()). Очередь отдаёт A — первый вошедший (FIFO, popleft())."),
    t("Add D. Undo in an editor and the browser's Back button are stacks; printing jobs and messages waiting for a server are queues.", "Ավելացնենք D-ն։ Խմբագրի «Չեղարկել» գործողությունը և դիտարկիչի «Հետ» կոճակը ստեկներ են, իսկ տպման առաջադրանքները և սերվերին սպասող հաղորդագրությունները՝ հերթեր։", "Добавим D. Отмена действия в редакторе и кнопка «Назад» в браузере — это стеки, а задания на печать и сообщения, ждущие сервер, — очереди."),
  ],
  draw: (i, p, lang) => {
    const out = i === 3, s = Math.min(1, p / 0.6), up = seg(p, 0.05, 0.6);
    // the row rolls one place forward after the first one has left
    const move = out ? seg(p, 0.35, 0.75) : 0, ride = seg(p, 0.05, 0.65), roll = out ? -36 * move : -52 * ride;
    return (
      <g>
        <rect width="320" height="220" fill="#f3f6fb" /><rect y="190" width="320" height="30" fill="#dfe6ef" />
        <Tag x={76} y={18} color="#3730a3">{T(lang, "Stack", "Ստեկ", "Стек")}</Tag>
        <Tag x={232} y={18} color="#9f1239">{T(lang, "Queue", "Հերթ", "Очередь")}</Tag>
        {/* the stack: a box open at the top */}
        <Shadow x={76} y={191} r={52} />
        <rect x="36" y="70" width="80" height="116" fill="#cfd8e4" /><rect x="36" y="70" width="80" height="116" fill="url(#lit-rod)" opacity="0.6" />
        {SQ[i].map((c, j) => { const y = 154 - j * 29, fresh = !out && j === SQ[i].length - 1; return <Crate key={c} s={c} x={42} w={68} y={fresh ? lerp(26, y, drop(s)) : y} />; })}
        {out ? <Crate s="C" x={42} w={68} y={lerp(96, 30, up)} /> : null}
        <rect x="36" y="70" width="80" height="116" fill="url(#mat-glass)" />
        <path d="M36,66 V186 H116 V66" fill="none" stroke="#475569" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" /><path d="M35,66 V185" stroke="#cbd5e1" strokeWidth="1.4" />
        {/* the queue: rollers that turn only under a moving box */}
        <Shadow x={236} y={191} r={78} />
        <path d="M178,160 V188 M294,160 V188" stroke="#64748b" strokeWidth="5" />
        <Block x={160} y={148} w={154} h={14} color="#475569" lit="bar" rx={3} />
        {[171, 193, 215, 237, 259, 281, 303].map((x) => <g key={x}><Ball x={x} y={152} r={8.5} color="#b6c2d1" /><path transform={`rotate(${out || x > 166 + QQ[i].length * 36 - 36 ? (roll / 8.5) * 57.3 : 0} ${x} 152)`} d={`M${x - 6},152 h12`} stroke="#334155" strokeWidth="1.4" /></g>)}
        <Tag x={176} y={180} color="#475569">{T(lang, "front", "առաջ", "начало")}</Tag>
        <Tag x={300} y={180} color="#475569">{T(lang, "back", "վերջ", "конец")}</Tag>
        {QQ[i].map((c, j) => { const x = 166 + j * 36, fresh = !out && j === QQ[i].length - 1; return <Crate key={c} s={c} x={x + (fresh ? (290 - x) * (1 - ride) : out ? 36 * (1 - move) : 0)} w={32} y={fresh ? lerp(60, 114, drop(s * 1.6)) : 114} />; })}
        {out ? <Crate s="A" x={lerp(166, 134, up)} w={32} y={114 - 62 * up} /> : null}
        <text x="78" y="209" fontSize="9.5" fill="#3730a3" {...MONO}>{out ? "s.pop() → 'C'" : `s.append('${SQ[i][SQ[i].length - 1]}')`}</text>
        <text x="236" y="209" fontSize="9.5" fill="#9f1239" {...MONO}>{out ? "q.popleft() → 'A'" : `q.append('${QQ[i][QQ[i].length - 1]}')`}</text>
      </g>
    );
  },
};

export const MECHS: Record<string, Mech> = { website, packets, fetchcycle, https, stackqueue };
