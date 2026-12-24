import type { I18nText } from "./types";

/**
 * Experiment missions: a goal to reach in one of the simulations. The simulation reports its
 * exact values (useSimReport in src/components/sim/kit.tsx) and `solved` judges them, so the
 * goal is the physics and not the text on screen. It runs in the browser: a mission earns no
 * points, only a tick and a little for the class quest.
 */
export type SimValues = Record<string, number | string | boolean>;
export type Mission = {
  id: string;
  subject: "physics" | "chemistry";
  grade: number;
  emoji: string;
  /** The simulation, as in a ```sim block. */
  sim: string;
  /** Slug of the lesson that teaches it, in the same subject and grade. */
  lesson: string;
  title: I18nText;
  task: I18nText;
  hint: I18nText;
  /** Shown once it is solved: why it works. */
  why: I18nText;
  solved: (v: SimValues) => boolean;
};

const t = (en: string, hy: string, ru: string): I18nText => ({ en, hy, ru });
const near = (x: SimValues[string] | undefined, to: number, by: number) => typeof x === "number" && Math.abs(x - to) <= by;

const smallestBalance = (v: SimValues) => v.balanced === true && v.smallest === true;

export const MISSIONS: Mission[] = [
  {
    id: "lever-one-for-three", subject: "physics", grade: 7, emoji: "⚖️", sim: "machines", lesson: "levers",
    title: t("One against three", "Մեկը երեքի դեմ", "Один против трёх"),
    task: t("Balance the lever so that a single weight on one side holds up three weights on the other.", "Հավասարակշռի՛ր լծակն այնպես, որ մի կողմի մեկ բեռը պահի մյուս կողմի երեք բեռները։", "Уравновесь рычаг так, чтобы один груз с одной стороны удерживал три груза с другой."),
    hint: t("What matters is weight times distance. How much farther must the single weight hang?", "Կարևորը բեռի և հեռավորության արտադրյալն է։ Քանի՞ անգամ ավելի հեռու պետք է կախված լինի մեկ բեռը։", "Важно произведение груза на расстояние. Во сколько раз дальше должен висеть один груз?"),
    why: t("Three times lighter, three times farther: the moments are equal. That is how a small child can balance an adult on a seesaw.", "Երեք անգամ թեթև, երեք անգամ հեռու․ մոմենտները հավասար են։ Այդպես փոքր երեխան կարող է ճոճանակի վրա հավասարակշռել մեծահասակին։", "Втрое легче, втрое дальше: моменты равны. Так малыш может уравновесить взрослого на качелях."),
    solved: (v) => v.left === v.right && ((v.n1 === 1 && v.n2 === 3) || (v.n1 === 3 && v.n2 === 1)),
  },
  {
    id: "ohm-half-amp", subject: "physics", grade: 8, emoji: "🔌", sim: "circuit mode=ohm", lesson: "resistance-ohms-law",
    title: t("Half an ampere, three watts", "Կես ամպեր, երեք վատտ", "Пол-ампера, три ватта"),
    task: t("Set the circuit so that the current is exactly 0.5 A and the power is exactly 3 W.", "Կարգավորի՛ր շղթան այնպես, որ հոսանքի ուժը լինի ճիշտ 0,5 Ա, իսկ հզորությունը՝ ճիշտ 3 Վտ։", "Настрой цепь так, чтобы сила тока была ровно 0,5 А, а мощность — ровно 3 Вт."),
    hint: t("Power is voltage times current. Find the voltage first, then the resistance.", "Հզորությունը լարման և հոսանքի ուժի արտադրյալն է։ Նախ գտի՛ր լարումը, հետո՝ դիմադրությունը։", "Мощность — это напряжение, умноженное на силу тока. Сначала найди напряжение, потом сопротивление."),
    why: t("U = P / I = 6 V, and then R = U / I = 12 Ω. Two conditions leave just one answer.", "U = P / I = 6 Վ, ապա R = U / I = 12 Օմ։ Երկու պայմանը թողնում է միայն մեկ պատասխան։", "U = P / I = 6 В, а затем R = U / I = 12 Ом. Два условия оставляют один ответ."),
    solved: (v) => near(v.i, 0.5, 0.001) && near(v.p, 3, 0.01),
  },
  {
    id: "parallel-three-ohms", subject: "physics", grade: 8, emoji: "💡", sim: "circuit mode=parallel", lesson: "series-parallel",
    title: t("Two lamps, three ohms", "Երկու լամպ, երեք օմ", "Две лампы, три ома"),
    task: t("Light both lamps, give them different resistances, and make the total resistance exactly 3 Ω.", "Վառի՛ր երկու լամպը, տո՛ւր նրանց տարբեր դիմադրություններ և ընդհանուր դիմադրությունը դարձրո՛ւ ճիշտ 3 Օմ։", "Зажги обе лампы, задай им разные сопротивления и сделай общее сопротивление ровно 3 Ом."),
    hint: t("In parallel 1/R = 1/R₁ + 1/R₂. Start with R₁ = 4 Ω: what is left for R₂?", "Զուգահեռ միացման դեպքում 1/R = 1/R₁ + 1/R₂։ Սկսի՛ր R₁ = 4 Օմ-ից․ ի՞նչ է մնում R₂-ին։", "При параллельном соединении 1/R = 1/R₁ + 1/R₂. Начни с R₁ = 4 Ом: что остаётся для R₂?"),
    why: t("4 Ω and 12 Ω give 3 Ω: less than either lamp alone, because the current has two roads.", "4 Օմ-ը և 12 Օմ-ը տալիս են 3 Օմ՝ ավելի քիչ, քան լամպերից յուրաքանչյուրը, քանի որ հոսանքն ունի երկու ճանապարհ։", "4 Ом и 12 Ом дают 3 Ом: меньше, чем у любой из ламп, ведь у тока две дороги."),
    solved: (v) => v.lit === 2 && v.r1 !== v.r2 && near(v.total, 3, 0.01),
  },
  {
    id: "lens-twice", subject: "physics", grade: 8, emoji: "🕯️", sim: "optics", lesson: "lens-images",
    title: t("Twice as large", "Երկու անգամ մեծ", "Вдвое больше"),
    task: t("Get a real, upside-down image twice as large as the candle.", "Ստացի՛ր իրական, շրջված պատկեր, որը երկու անգամ մեծ է մոմից։", "Получи действительное перевёрнутое изображение вдвое больше свечи."),
    hint: t("The candle must stand between F and 2F. Drag it slowly and watch Γ.", "Մոմը պետք է կանգնի F-ի և 2F-ի միջև։ Դանդաղ տեղափոխի՛ր այն և հետևի՛ր Γ-ին։", "Свеча должна стоять между F и 2F. Двигай её медленно и следи за Γ."),
    why: t("At a distance of 1.5F the image forms at 3F, twice as far as the candle, so it is twice as large. A projector works this way.", "1,5F հեռավորության դեպքում պատկերն առաջանում է 3F-ում՝ մոմից երկու անգամ հեռու, ուստի երկու անգամ մեծ է։ Այդպես է աշխատում պրոյեկտորը։", "На расстоянии 1,5F изображение получается на 3F, вдвое дальше свечи, поэтому оно вдвое больше. Так работает проектор."),
    solved: (v) => v.real === true && near(v.k, 2, 0.08),
  },
  {
    id: "pendulum-second", subject: "physics", grade: 9, emoji: "⏱️", sim: "pendulum", lesson: "period-frequency",
    title: t("A one-second clock", "Մեկվայրկյանանոց ժամացույց", "Секундные часы"),
    task: t("On Earth, build a pendulum that makes one full swing in 1.00 s (give or take 0.02 s). Let it make 3 swings to prove it.", "Երկրի վրա ստեղծի՛ր ճոճանակ, որը մեկ լրիվ տատանումը կատարում է 1,00 վ-ում (0,02 վ ճշտությամբ)։ Ապացուցելու համար թո՛ղ կատարի 3 տատանում։", "На Земле собери маятник, который совершает одно полное колебание за 1,00 с (с точностью до 0,02 с). Для проверки дай ему сделать 3 колебания."),
    hint: t("Halving the length is not enough to halve the period: the period follows the square root of the length.", "Պարբերությունը երկու անգամ փոքրացնելու համար երկարությունը երկու անգամ կարճացնելը քիչ է․ պարբերությունը կախված է երկարության քառակուսի արմատից։", "Чтобы уменьшить период вдвое, мало укоротить нить вдвое: период зависит от корня из длины."),
    why: t("A quarter of the length gives half the period. Very wide swings are a little slower, so clocks swing gently.", "Չորս անգամ կարճ թելը տալիս է երկու անգամ փոքր պարբերություն։ Շատ լայն տատանումները մի փոքր դանդաղ են, այդ պատճառով ժամացույցները ճոճվում են մեղմ։", "Вчетверо более короткая нить даёт вдвое меньший период. Очень широкие колебания чуть медленнее, поэтому часы качаются слабо."),
    solved: (v) => v.planet === "earth" && typeof v.swings === "number" && v.swings >= 3 && near(v.period, 1, 0.02),
  },
  {
    id: "carts-stop", subject: "physics", grade: 9, emoji: "🚃", sim: "collide type=sticky", lesson: "momentum",
    title: t("Dead stop", "Լրիվ կանգ", "Полная остановка"),
    task: t("Make two moving carts crash, stick together and stop completely.", "Այնպես արա՛, որ երկու շարժվող սայլակները բախվեն, կպչեն իրար և լրիվ կանգ առնեն։", "Сделай так, чтобы две движущиеся тележки столкнулись, сцепились и полностью остановились."),
    hint: t("After the crash the momentum is zero, so it had to be zero before: m₁v₁ against m₂v₂.", "Բախումից հետո իմպուլսը զրո է, ուրեմն զրո էր նաև առաջ․ m₁v₁-ը m₂v₂-ի դեմ։", "После удара импульс равен нулю, значит, он был нулевым и раньше: m₁v₁ против m₂v₂."),
    why: t("Equal and opposite momenta cancel out. The energy is not lost: it bends metal and turns into heat.", "Հավասար և հակառակ ուղղված իմպուլսները ոչնչացնում են իրար։ Էներգիան չի կորչում․ այն ճմռում է մետաղը և վերածվում ջերմության։", "Равные и противоположные импульсы гасят друг друга. Энергия не исчезает: она мнёт металл и превращается в тепло."),
    solved: (v) => v.over === true && v.sticky === true && v.u1 !== 0 && v.u2 !== 0 && near(v.after, 0, 0.001),
  },
  {
    id: "satellite-circle", subject: "physics", grade: 9, emoji: "🛰️", sim: "orbit", lesson: "satellites",
    title: t("Launch a satellite", "Արձակի՛ր արբանյակ", "Запусти спутник"),
    task: t("Find the speed at which the cannonball flies round the Earth in a circle, and let it finish one full turn.", "Գտի՛ր այն արագությունը, որի դեպքում թնդանոթի գունդը Երկրի շուրջը պտտվում է շրջանագծով, և թո՛ղ ավարտի մեկ լրիվ պտույտ։", "Найди скорость, при которой ядро облетает Землю по окружности, и дай ему сделать один полный оборот."),
    hint: t("Too slow and it falls, too fast and the path stretches. Try just under 8 km/s.", "Դանդաղ լինի՝ կընկնի, արագ լինի՝ ուղեծիրը կձգվի։ Փորձի՛ր 8 կմ/վ-ից մի փոքր պակաս։", "Слишком медленно — упадёт, слишком быстро — орбита вытянется. Попробуй чуть меньше 8 км/с."),
    why: t("At about 7.9 km/s the ball falls exactly as fast as the round Earth curves away beneath it. This is the first cosmic speed.", "Մոտ 7,9 կմ/վ-ի դեպքում գունդն ընկնում է ճիշտ այնքան արագ, որքան կլոր Երկիրը թեքվում է նրա տակից։ Սա առաջին տիեզերական արագությունն է։", "Примерно при 7,9 км/с ядро падает ровно так же быстро, как круглая Земля уходит из-под него. Это первая космическая скорость."),
    solved: (v) => v.round === true && typeof v.v === "number" && v.v >= 7.85 && v.v < 8,
  },
  {
    id: "cannon-over-the-wall", subject: "physics", grade: 10, emoji: "🎯", sim: "projectile", lesson: "projectile-motion",
    title: t("Over the wall", "Պատի վրայով", "Через стену"),
    task: t("Land the ball 25 m away (within a metre), but send it at least 11 m high on the way.", "Գնդակը գցի՛ր 25 մ հեռավորության վրա (մեկ մետր ճշտությամբ), բայց ճանապարհին այն պետք է բարձրանա առնվազն 11 մ։", "Попади мячом на 25 м (с точностью до метра), но по пути он должен подняться не ниже 11 м."),
    hint: t("Two angles reach the same spot: a low one and a high one. You need the high one, steeper than 45°.", "Նույն կետին հասնում են երկու անկյունով՝ ցածր և բարձր։ Քեզ պետք է բարձրը՝ 45°-ից մեծ։", "В одну точку ведут два угла: малый и большой. Тебе нужен большой, круче 45°."),
    why: t("Angles that add up to 90° give the same range, but the steep one flies much higher.", "Այն անկյունները, որոնց գումարը 90° է, տալիս են նույն հեռահարությունը, բայց մեծ անկյան դեպքում գնդակը շատ ավելի բարձր է թռչում։", "Углы, дающие в сумме 90°, приводят к одной дальности, но при большом угле мяч летит гораздо выше."),
    solved: (v) => v.landed === true && near(v.range, 25, 1) && typeof v.top === "number" && v.top >= 11,
  },
  {
    id: "trap-the-light", subject: "physics", grade: 11, emoji: "💎", sim: "optics mode=refraction", lesson: "total-internal-reflection",
    title: t("Trap the light", "Բռնի՛ր լույսը", "Поймай свет"),
    task: t("Keep a beam inside water so that none of it gets out into the air. Use the smallest whole angle that works.", "Ճառագայթը պահի՛ր ջրի մեջ այնպես, որ այն բոլորովին դուրս չգա օդ։ Օգտագործի՛ր ամենափոքր ամբողջ անկյունը, որի դեպքում դա ստացվում է։", "Удержи луч в воде так, чтобы он совсем не вышел в воздух. Возьми наименьший целый угол, при котором это получается."),
    hint: t("Light has to go from the denser medium to the thinner one: put water on top and air below.", "Լույսը պետք է գնա օպտիկապես ավելի խիտ միջավայրից դեպի նոսրը․ վերևում դի՛ր ջուր, ներքևում՝ օդ։", "Свет должен идти из более плотной среды в менее плотную: сверху вода, снизу воздух."),
    why: t("The critical angle of water is about 48.8°, so from 49° all light is reflected. Optical fibres carry the internet this way.", "Ջրի սահմանային անկյունը մոտ 48,8° է, ուստի 49°-ից սկսած ամբողջ լույսն անդրադառնում է։ Այդպես օպտիկական մանրաթելերը փոխանցում են համացանցը։", "Предельный угол для воды около 48,8°, поэтому с 49° весь свет отражается. Так по оптоволокну передаётся интернет."),
    solved: (v) => v.tir === true && v.from === "water" && v.to === "air" && v.angle === 49,
  },
  {
    id: "ethane-atoms", subject: "chemistry", grade: 7, emoji: "🔥", sim: "balance set=ethane", lesson: "chemical-equations",
    title: t("Not one atom lost", "Ոչ մի կորած ատոմ", "Ни одного лишнего атома"),
    task: t("Balance the burning of ethane with the smallest whole numbers.", "Հավասարեցրո՛ւ էթանի այրման հավասարումը ամենափոքր ամբողջ թվերով։", "Уравняй горение этана наименьшими целыми числами."),
    hint: t("Leave oxygen for last. If you end up with half a molecule of O₂, double everything.", "Թթվածինը թո՛ղ վերջում։ Եթե ստացվի O₂-ի կես մոլեկուլ, կրկնապատկի՛ր ամեն ինչ։", "Кислород оставь напоследок. Если выйдет половина молекулы O₂, удвой всё."),
    why: t("2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O: 4 carbon, 12 hydrogen and 14 oxygen atoms on each side.", "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O․ յուրաքանչյուր կողմում կա 4 ածխածնի, 12 ջրածնի և 14 թթվածնի ատոմ։", "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O: с каждой стороны 4 атома углерода, 12 водорода и 14 кислорода."),
    solved: smallestBalance,
  },
  {
    id: "ten-percent", subject: "chemistry", grade: 8, emoji: "🧂", sim: "solution mode=fraction only=on", lesson: "solutions-mass-fraction",
    title: t("Order from the pharmacy", "Պատվեր դեղատնից", "Заказ из аптеки"),
    task: t("Prepare exactly 200 g of a 10% salt solution.", "Պատրաստի՛ր ճիշտ 200 գ 10%-անոց աղի լուծույթ։", "Приготовь ровно 200 г 10-процентного раствора соли."),
    hint: t("10% of the whole solution is salt. The rest of the 200 g is water.", "Ամբողջ լուծույթի 10%-ը աղ է։ 200 գրամի մնացած մասը ջուր է։", "Соль — это 10% всего раствора. Остальное из 200 г — вода."),
    why: t("20 g of salt and 180 g of water. The common mistake is to take 200 g of water: then the solution is too heavy and too weak.", "20 գ աղ և 180 գ ջուր։ Տարածված սխալ է վերցնել 200 գ ջուր․ այդ դեպքում լուծույթը շատ ծանր է և թույլ։", "20 г соли и 180 г воды. Частая ошибка — взять 200 г воды: тогда раствор слишком тяжёлый и слабый."),
    solved: (v) => near(v.mass, 200, 0.01) && near(v.share, 0.1, 0.0001),
  },
  {
    id: "neutral-point", subject: "chemistry", grade: 8, emoji: "🧪", sim: "ph mode=titration", lesson: "acids",
    title: t("Exactly neutral", "Ճիշտ չեզոք", "Ровно нейтрально"),
    task: t("Add alkali to the acid until the solution is exactly neutral, pH 7.", "Թթվին ավելացրո՛ւ ալկալի, մինչև լուծույթը դառնա ճիշտ չեզոք՝ pH 7։", "Добавляй щёлочь к кислоте, пока раствор не станет ровно нейтральным, pH 7."),
    hint: t("Near the end one drop changes a lot. Slow down where the curve becomes steep.", "Վերջում մեկ կաթիլը շատ բան է փոխում։ Դանդաղեցրո՛ւ այնտեղ, որտեղ կորը կտրուկ է դառնում։", "Ближе к концу одна капля меняет многое. Замедлись там, где кривая становится крутой."),
    why: t("Equal amounts of acid and alkali cancel out and leave salt and water. Never try this at home with real acid or alkali.", "Թթվի և ալկալու հավասար քանակները չեզոքացնում են իրար, և մնում են աղ ու ջուր։ Երբեք մի՛ փորձիր սա տանը իսկական թթվով կամ ալկալիով։", "Равные количества кислоты и щёлочи нейтрализуют друг друга, остаются соль и вода. Никогда не пробуй это дома с настоящей кислотой или щёлочью."),
    solved: (v) => near(v.ph, 7, 0.001),
  },
  {
    id: "rocket-water", subject: "chemistry", grade: 7, emoji: "🚀", sim: "balance set=water", lesson: "hydrogen-and-water",
    title: t("Rocket fuel", "Հրթիռի վառելիք", "Ракетное топливо"),
    task: t("Some rockets burn hydrogen in oxygen. Balance the equation with the smallest whole numbers.", "Որոշ հրթիռներում ջրածինն այրում են թթվածնի մեջ։ Հավասարեցրո՛ւ հավասարումն ամենափոքր ամբողջ թվերով։", "В некоторых ракетах водород сжигают в кислороде. Уравняй уравнение наименьшими целыми числами."),
    hint: t("One O₂ molecule has two oxygen atoms. How many water molecules is that enough for?", "Մեկ O₂ մոլեկուլն ունի թթվածնի երկու ատոմ։ Ջրի քանի՞ մոլեկուլի է դա հերիք։", "В одной молекуле O₂ два атома кислорода. На сколько молекул воды этого хватит?"),
    why: t("2H₂ + O₂ → 2H₂O. The only exhaust is water vapour.", "2H₂ + O₂ → 2H₂O։ Միակ արտանետումը ջրային գոլորշին է։", "2H₂ + O₂ → 2H₂O. Единственный выхлоп — водяной пар."),
    solved: smallestBalance,
  },
  {
    id: "leaf-kitchen", subject: "chemistry", grade: 7, emoji: "🌿", sim: "balance set=photosynthesis", lesson: "air-composition",
    title: t("The kitchen of a leaf", "Տերևի խոհանոցը", "Кухня листа"),
    task: t("A leaf makes glucose from carbon dioxide and water. Balance photosynthesis with the smallest whole numbers.", "Տերևն ածխաթթու գազից և ջրից գլյուկոզ է պատրաստում։ Հավասարեցրո՛ւ ֆոտոսինթեզի հավասարումն ամենափոքր ամբողջ թվերով։", "Лист делает глюкозу из углекислого газа и воды. Уравняй фотосинтез наименьшими целыми числами."),
    hint: t("Start with the 6 carbon atoms of glucose, then the hydrogen, and leave oxygen for last.", "Սկսի՛ր գլյուկոզի 6 ածխածնի ատոմից, հետո՝ ջրածինը, իսկ թթվածինը թո՛ղ վերջում։", "Начни с 6 атомов углерода в глюкозе, потом водород, а кислород оставь напоследок."),
    why: t("6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. This is where the oxygen in the air comes from.", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂։ Հենց այսպես է առաջանում օդի թթվածինը։", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Именно так появляется кислород в воздухе."),
    solved: smallestBalance,
  },
  {
    id: "clinic-saline", subject: "chemistry", grade: 8, emoji: "🏥", sim: "solution mode=fraction only=on", lesson: "solutions-mass-fraction",
    title: t("Saline for the clinic", "Ֆիզիոլոգիական լուծույթ", "Физраствор для клиники"),
    task: t("Doctors use a 0.9% salt solution. Make the solution show 0.9%.", "Բժիշկներն օգտագործում են աղի 0,9%-անոց լուծույթ։ Ստացի՛ր 0,9%։", "Врачи используют 0,9-процентный раствор соли. Получи 0,9%."),
    hint: t("It is a very weak solution. Try 1 g of salt: about how much water does it need?", "Սա շատ թույլ լուծույթ է։ Փորձի՛ր 1 գ աղ․ մոտավորապես որքա՞ն ջուր է պետք դրան։", "Это очень слабый раствор. Возьми 1 г соли: сколько примерно воды ей нужно?"),
    why: t("1 g of salt in about 110 g of water. Blood cells neither swell nor shrink in such a solution. A home-made one is not sterile and is not a medicine.", "1 գ աղ մոտ 110 գ ջրի մեջ։ Այդպիսի լուծույթում արյան բջիջները ո՛չ ուռչում են, ո՛չ կնճռոտվում։ Տանը պատրաստածը մանրէազերծ չէ և դեղ չէ։", "1 г соли примерно на 110 г воды. В таком растворе клетки крови не разбухают и не сморщиваются. Домашний раствор не стерилен и лекарством не является."),
    solved: (v) => near(v.share, 0.009, 0.0005) /* what the screen rounds to 0.9% */,
  },
  {
    id: "ten-times-weaker", subject: "chemistry", grade: 9, emoji: "📉", sim: "ph mode=titration", lesson: "electrolytic-dissociation",
    title: t("Ten times weaker", "Տասն անգամ թույլ", "В десять раз слабее"),
    task: t("The acid starts at pH 1. Add alkali until the H⁺ concentration is ten times lower: a pH between 2 and 2.1.", "Թթվի սկզբնական pH-ը 1 է։ Ավելացրո՛ւ ալկալի, մինչև H⁺ իոնների կոնցենտրացիան տասն անգամ նվազի՝ pH-ը լինի 2-ից 2,1։", "Сначала pH кислоты равен 1. Добавляй щёлочь, пока концентрация H⁺ не упадёт в десять раз: pH от 2 до 2,1."),
    hint: t("It takes more than you expect: over 20 mL.", "Սպասածից ավելի շատ է պետք՝ 20 մլ-ից ավելի։", "Нужно больше, чем кажется: свыше 20 мл."),
    why: t("One step on the pH scale is a factor of ten. About four fifths of the acid had to react to move just one step.", "pH-ի սանդղակի մեկ քայլը տասնապատիկ տարբերություն է։ Ընդամենը մեկ քայլի համար պետք է փոխազդեր թթվի մոտ չորս հինգերորդը։", "Один шаг шкалы pH — это разница в десять раз. Чтобы сдвинуться на один шаг, должно было прореагировать около четырёх пятых кислоты."),
    solved: (v) => near(v.ph, 2.05, 0.1) /* what the screen rounds to 2–2.1 */,
  },
  {
    id: "bread-from-air", subject: "chemistry", grade: 9, emoji: "🌾", sim: "balance set=ammonia", lesson: "nitrogen-ammonia",
    title: t("Bread from the air", "Հաց օդից", "Хлеб из воздуха"),
    task: t("Fertiliser begins with ammonia made from the nitrogen of the air. Balance its synthesis with the smallest whole numbers.", "Պարարտանյութը սկսվում է ամոնիակից, որն ստանում են օդի ազոտից։ Հավասարեցրո՛ւ դրա սինթեզն ամենափոքր ամբողջ թվերով։", "Удобрения начинаются с аммиака, который получают из азота воздуха. Уравняй его синтез наименьшими целыми числами."),
    hint: t("N₂ gives two nitrogen atoms, so there are two NH₃. Count the hydrogen.", "N₂-ը տալիս է ազոտի երկու ատոմ, ուրեմն ստացվում է երկու NH₃։ Հաշվի՛ր ջրածինը։", "N₂ даёт два атома азота, значит, выйдет две NH₃. Посчитай водород."),
    why: t("N₂ + 3H₂ → 2NH₃. This is the Haber process; a large part of the world's food depends on it.", "N₂ + 3H₂ → 2NH₃։ Սա Հաբերի գործընթացն է․ աշխարհի սննդի մեծ մասը կախված է դրանից։", "N₂ + 3H₂ → 2NH₃. Это процесс Габера; от него зависит большая часть мировой еды."),
    solved: smallestBalance,
  },
  {
    id: "rail-welding", subject: "chemistry", grade: 9, emoji: "🛤️", sim: "balance set=thermite", lesson: "metal-extraction",
    title: t("Welding the rails", "Ռելսերի եռակցումը", "Сварка рельсов"),
    task: t("Aluminium takes oxygen away from iron oxide, and molten iron joins the rails. Balance the equation with the smallest whole numbers.", "Ալյումինը երկաթի օքսիդից խլում է թթվածինը, և հալված երկաթը միացնում է ռելսերը։ Հավասարեցրո՛ւ հավասարումն ամենափոքր ամբողջ թվերով։", "Алюминий отнимает кислород у оксида железа, и расплавленное железо соединяет рельсы. Уравняй уравнение наименьшими целыми числами."),
    hint: t("The oxygen already matches. Look at aluminium and iron.", "Թթվածինն արդեն հավասար է։ Նայի՛ր ալյումինին և երկաթին։", "Кислород уже сходится. Посмотри на алюминий и железо."),
    why: t("2Al + Fe₂O₃ → Al₂O₃ + 2Fe. Aluminium is more active than iron. The reaction is extremely hot: only trained railway workers do it.", "2Al + Fe₂O₃ → Al₂O₃ + 2Fe։ Ալյումինն ավելի ակտիվ է, քան երկաթը։ Ռեակցիան չափազանց տաք է, և այն կատարում են միայն մասնագետները։", "2Al + Fe₂O₃ → Al₂O₃ + 2Fe. Алюминий активнее железа. Реакция чрезвычайно горячая, её проводят только обученные рабочие."),
    solved: smallestBalance,
  },
  {
    id: "blast-furnace", subject: "chemistry", grade: 9, emoji: "🏭", sim: "balance set=blast", lesson: "iron",
    title: t("Inside the blast furnace", "Դոմնային վառարանի ներսում", "Внутри доменной печи"),
    task: t("Carbon monoxide turns iron ore into iron. Balance the equation with the smallest whole numbers.", "Ածխածնի մոնօքսիդը երկաթի հանքաքարը վերածում է երկաթի։ Հավասարեցրո՛ւ հավասարումն ամենափոքր ամբողջ թվերով։", "Угарный газ превращает железную руду в железо. Уравняй уравнение наименьшими целыми числами."),
    hint: t("Each CO can take away only one oxygen atom. How many are there in Fe₂O₃?", "Ամեն CO կարող է վերցնել թթվածնի միայն մեկ ատոմ։ Քանի՞սն է Fe₂O₃-ում։", "Каждая CO может забрать только один атом кислорода. Сколько их в Fe₂O₃?"),
    why: t("Fe₂O₃ + 3CO → 2Fe + 3CO₂. Three CO molecules carry away three oxygen atoms.", "Fe₂O₃ + 3CO → 2Fe + 3CO₂։ CO-ի երեք մոլեկուլը տանում է թթվածնի երեք ատոմ։", "Fe₂O₃ + 3CO → 2Fe + 3CO₂. Три молекулы CO уносят три атома кислорода."),
    solved: smallestBalance,
  },
];

export const missionById = (id: string) => MISSIONS.find((m) => m.id === id) ?? null;
