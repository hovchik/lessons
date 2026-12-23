import { tip, type TipSeed } from "./types";

/** Chemistry, grades 7–8: formulas, balancing and mole calculations made lighter. */
export const chemistryTips: TipSeed[] = [
  // ---------- Grade 7 ----------
  tip("chemistry", 7, "swap-the-valencies", "memory", ["Swap the valencies and the formula is ready", "Փոխանակիր վալենտականությունները, և բանաձևը պատրաստ է", "Поменяй валентности местами, и формула готова"], {
    en: `Write the two symbols with their valencies: Al(III) and O(II). Now let each number cross over to the **other** atom: aluminium gets 2, oxygen gets 3. The formula is **Al₂O₃**.

If both numbers share a divisor, shorten them: C(IV) and O(II) give C₂O₄, which becomes **CO₂**; Ca(II) and O(II) give Ca₂O₂, which becomes **CaO**.

Quick check: valency times number of atoms must match on both sides. For Al₂O₃, $3 \\cdot 2 = 2 \\cdot 3$.`,
    hy: `Գրիր երկու տարրի նշանները վալենտականություններով՝ Al(III) և O(II)։ Հիմա ամեն թիվը թող անցնի **մյուս** ատոմին․ ալյումինը ստանում է 2, թթվածինը՝ 3։ Բանաձևը **Al₂O₃** է։

Եթե երկու թիվն ունեն ընդհանուր բաժանարար, կրճատիր․ C(IV) և O(II) տալիս են C₂O₄, այսինքն՝ **CO₂**, իսկ Ca(II) և O(II)՝ Ca₂O₂, այսինքն՝ **CaO**։

Արագ ստուգում․ վալենտականության և ատոմների թվի արտադրյալը երկու տարրի համար պետք է նույնը լինի։ Al₂O₃-ի համար $3 \\cdot 2 = 2 \\cdot 3$։`,
    ru: `Запиши символы с валентностями: Al(III) и O(II). Теперь пусть каждое число перейдёт к **другому** атому: алюминий получает 2, кислород получает 3. Формула **Al₂O₃**.

Если у чисел есть общий делитель, сократи: C(IV) и O(II) дают C₂O₄, то есть **CO₂**; Ca(II) и O(II) дают Ca₂O₂, то есть **CaO**.

Быстрая проверка: произведение валентности на число атомов у обоих элементов одинаково. Для Al₂O₃ это $3 \\cdot 2 = 2 \\cdot 3$.`,
  }),
  tip("chemistry", 7, "simple-substance-last", "problemSolving", ["Balance the simple substance last", "Պարզ նյութը հավասարեցրու վերջում", "Простое вещество уравнивай последним"], {
    en: `When you balance CH₄ + O₂ → CO₂ + H₂O, do not start with O₂. Start with the elements that sit in only one substance on each side:

1. Carbon: 1 and 1, fine.
2. Hydrogen: 4 on the left, so 2H₂O.
3. Oxygen last: on the right $2 + 2 = 4$ atoms, so 2O₂.

**CH₄ + 2O₂ → CO₂ + 2H₂O.** Why it works: a coefficient in front of O₂ changes only oxygen, so it cannot spoil what you have already balanced.`,
    hy: `CH₄ + O₂ → CO₂ + H₂O հավասարումը հավասարեցնելիս մի՛ սկսիր O₂-ից։ Սկսիր այն տարրերից, որոնք ամեն կողմում միայն մեկ նյութի մեջ են․

1. Ածխածին՝ 1 և 1, ամեն ինչ կարգին է։
2. Ջրածին՝ ձախում 4, ուրեմն՝ 2H₂O։
3. Թթվածինը՝ վերջում․ աջում $2 + 2 = 4$ ատոմ է, ուրեմն՝ 2O₂։

**CH₄ + 2O₂ → CO₂ + 2H₂O։** Ինչո՞ւ է սա աշխատում․ O₂-ի գործակիցը փոխում է միայն թթվածնի թիվը և չի կարող փչացնել այն, ինչ արդեն հավասարեցրել ես։`,
    ru: `Уравнивая CH₄ + O₂ → CO₂ + H₂O, не начинай с O₂. Начни с элементов, которые с каждой стороны входят только в одно вещество:

1. Углерод: 1 и 1, всё в порядке.
2. Водород: слева 4, значит 2H₂O.
3. Кислород последним: справа $2 + 2 = 4$ атома, значит 2O₂.

**CH₄ + 2O₂ → CO₂ + 2H₂O.** Почему это работает: коэффициент перед O₂ меняет только кислород и не испортит то, что ты уже уравнял.`,
  }),
  tip("chemistry", 7, "nine-grams-of-water", "mentalMath", ["Water is almost all oxygen, by mass", "Ըստ զանգվածի ջուրը գրեթե ամբողջությամբ թթվածին է", "По массе вода почти целиком кислород"], {
    en: `In H₂O two atoms out of three are hydrogen, so water seems to be "mostly hydrogen". Now weigh it: hydrogen gives 2 units of mass, oxygen gives 16, together 18. That is $1 : 8$.

So in every **9 g** of water there is 1 g of hydrogen and 8 g of oxygen. A 900 g jug of water holds 800 g of oxygen!

Remember the picture of nine grams, and you can find the hydrogen or oxygen in any amount of water in your head: just divide by 9.`,
    hy: `H₂O-ում երեք ատոմից երկուսը ջրածին են, և թվում է, թե ջուրը «հիմնականում ջրածին» է։ Հիմա կշռենք․ ջրածինը տալիս է 2 միավոր զանգված, թթվածինը՝ 16, միասին՝ 18։ Հարաբերությունը $1 : 8$ է։

Ուրեմն ամեն **9 գ** ջրի մեջ կա 1 գ ջրածին և 8 գ թթվածին։ 900 գ ջրով սափորի մեջ 800 գ թթվածին կա։

Հիշիր այս ինը գրամը, և ցանկացած քանակի ջրի մեջ ջրածնի ու թթվածնի զանգվածը մտքում կգտնես․ պարզապես բաժանիր 9-ի։`,
    ru: `В H₂O два атома из трёх водород, и кажется, что вода «в основном водород». А теперь взвесим: водород даёт 2 единицы массы, кислород 16, вместе 18. Это $1 : 8$.

Значит, в каждых **9 г** воды 1 г водорода и 8 г кислорода. В кувшине с 900 г воды 800 г кислорода!

Запомни эти девять граммов, и массу водорода или кислорода в любом количестве воды найдёшь в уме: просто раздели на 9.`,
  }),

  // ---------- Grade 8 ----------
  tip("chemistry", 8, "table-is-an-address", "memory", ["The periodic table is an address book", "Պարբերական աղյուսակը հասցեների գիրք է", "Таблица Менделеева это адресная книга"], {
    en: `Two numbers of an element's "address" draw its atom for you:

- **period** = how many electron shells,
- **group** (main subgroups) = how many outer electrons.

Chlorine lives in period 3, group VII: three shells, 7 electrons outside. Fill the inner ones, and you get 2, 8, 7. Check: $2 + 8 + 7 = 17$, exactly its atomic number.

It works backwards too: 2, 8, 8, 2 means period 4, group II. That is calcium, number 20.`,
    hy: `Տարրի «հասցեի» երկու թիվը քեզ համար նկարում է նրա ատոմը․

- **պարբերությունը**՝ քանի էլեկտրոնային շերտ կա,
- **խումբը** (գլխավոր ենթախմբերում)՝ քանի էլեկտրոն կա արտաքին շերտում։

Քլորն «ապրում է» 3-րդ պարբերության VII խմբում․ երեք շերտ, արտաքինում՝ 7 էլեկտրոն։ Լրացրու ներքին շերտերը, և կստանաս 2, 8, 7։ Ստուգում․ $2 + 8 + 7 = 17$, ճիշտ նրա կարգաթիվը։

Գործում է նաև հակառակ ուղղությամբ․ 2, 8, 8, 2 նշանակում է 4-րդ պարբերություն, II խումբ։ Դա կալցիումն է՝ 20-րդ տարրը։`,
    ru: `Два числа из «адреса» элемента рисуют его атом:

- **период** показывает, сколько электронных слоёв,
- **группа** (в главных подгруппах) показывает, сколько внешних электронов.

Хлор живёт в 3-м периоде, в VII группе: три слоя, снаружи 7 электронов. Заполни внутренние слои и получишь 2, 8, 7. Проверка: $2 + 8 + 7 = 17$, ровно его порядковый номер.

Работает и наоборот: 2, 8, 8, 2 это 4-й период, II группа, то есть кальций, номер 20.`,
  }),
  tip("chemistry", 8, "cross-the-mole-bridge", "problemSolving", ["Grams never meet grams: cross the mole bridge", "Գրամից գրամ՝ միայն մոլերի կամրջով", "Из граммов в граммы только через мост молей"], {
    en: `Every equation problem has the same route: **grams → moles → moles → grams**. How much magnesium oxide do you get by burning 12 g of magnesium?

2Mg + O₂ → 2MgO

1. $12 : 24 = 0{.}5$ mol Mg.
2. Coefficients 2 : 2, so 0.5 mol MgO.
3. $0{.}5 \\cdot 40 = 20$ g.

Now check with the law of conservation of mass: oxygen is 0.25 mol, that is 8 g, and $12 + 8 = 20$ g. If the masses do not add up, look for the slip on the bridge.`,
    hy: `Հավասարմամբ լուծվող բոլոր խնդիրներն ունեն նույն ճանապարհը․ **գրամ → մոլ → մոլ → գրամ**։ Որքա՞ն մագնեզիումի օքսիդ կստացվի 12 գ մագնեզիումի այրումից։

2Mg + O₂ → 2MgO

1. $12 : 24 = 0{,}5$ մոլ Mg։
2. Գործակիցները 2 և 2 են, ուրեմն՝ 0,5 մոլ MgO։
3. $0{,}5 \\cdot 40 = 20$ գ։

Հիմա ստուգիր զանգվածի պահպանման օրենքով․ թթվածինը 0,25 մոլ է, այսինքն՝ 8 գ, և $12 + 8 = 20$ գ։ Եթե զանգվածները չեն համընկնում, սխալը փնտրիր կամրջի վրա։`,
    ru: `У всех задач по уравнению один маршрут: **граммы → моли → моли → граммы**. Сколько оксида магния получится при сгорании 12 г магния?

2Mg + O₂ → 2MgO

1. $12 : 24 = 0{,}5$ моль Mg.
2. Коэффициенты 2 и 2, значит 0,5 моль MgO.
3. $0{,}5 \\cdot 40 = 20$ г.

Проверь законом сохранения массы: кислорода 0,25 моль, то есть 8 г, и $12 + 8 = 20$ г. Если массы не сходятся, ищи ошибку на мосту.`,
  }),
  tip("chemistry", 8, "compare-gas-with-29", "mentalMath", ["Will the gas rise or sink? Compare with 29", "Գազը կբարձրանա՞, թե՞ կիջնի․ համեմատիր 29-ի հետ", "Газ поднимется или опустится? Сравни с 29"], {
    en: `One mole of any gas takes the same 22.4 L at standard conditions, so the heavier mole is the denser gas. The average molar mass of air is about **29 g/mol**. Just compare:

- H₂: 2, CH₄: 16. Lighter, they rise.
- CO₂: 44. Heavier, it sinks and flows along the floor.

One number explains a lot of life: why hydrogen is collected in a tube held upside down, why natural gas gathers under the ceiling, and why carbon dioxide is dangerous in cellars and wells.`,
    hy: `Նորմալ պայմաններում ցանկացած գազի մեկ մոլը զբաղեցնում է նույն 22,4 լ-ը, ուրեմն ում մոլն ավելի ծանր է, այդ գազն էլ ավելի խիտ է։ Օդի միջին մոլային զանգվածը մոտ **29 գ/մոլ** է։ Մնում է համեմատել․

- H₂՝ 2, CH₄՝ 16։ Ավելի թեթև են, բարձրանում են։
- CO₂՝ 44։ Ավելի ծանր է, իջնում է և տարածվում հատակով։

Մեկ թիվը շատ բան է բացատրում․ ինչու են ջրածինը հավաքում բերանը ներքև շրջած փորձանոթում, ինչու է բնական գազը կուտակվում առաստաղի տակ և ինչու է ածխաթթու գազը վտանգավոր նկուղներում ու ջրհորներում։`,
    ru: `Моль любого газа при нормальных условиях занимает одни и те же 22,4 л, поэтому чей моль тяжелее, тот газ и плотнее. Средняя молярная масса воздуха около **29 г/моль**. Осталось сравнить:

- H₂: 2, CH₄: 16. Легче, поднимаются вверх.
- CO₂: 44. Тяжелее, опускается и стелется по полу.

Одно число объясняет многое: почему водород собирают в пробирку, перевёрнутую вверх дном, почему природный газ скапливается под потолком и чем опасен углекислый газ в погребах и колодцах.`,
  }),
];
