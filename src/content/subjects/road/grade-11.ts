/**
 * Road rules, grade 11: the future driver, part II. Sources, checked 24 December 2026:
 * - Armenia, Traffic Rules, Government decision N 955-N, text in force since 1 October 2025 (arlis.am/hy/acts/212587):
 *   points 68–70 (speed), 73–77 (overtaking), stopping, lights, motorway; Law HO-166-N on road traffic safety,
 *   text in force from 1 January 2027 (arlis.am/hy/acts/235508): duties of drivers, accidents, winter tyres;
 * - Armenian theory test: drv.am/theory-test, english.hartak.am/guides/driving-license;
 * - Russia, PDD parts 2, 10–12, 16, 19 (pddmaster.ru/documents/pdd) and pddmaster.ru/ekzamen-pdd.
 * Stopping distances are computed, not quoted: 1 s reaction, deceleration 7 m/s² dry, 3.5 wet, 1 ice.
 * No blood-alcohol figure is given: the Armenian one was not confirmed in the text of the law.
 */
import { lesson, t, type CourseSeed } from "../../types";
import { ask, roadCourseBase } from "./kit";

const speed = lesson(
  "speed-and-stopping",
  ["Speed and stopping distance", "Արագություն և կանգառի ճանապարհ", "Скорость и остановочный путь"],
  {
    en: ["Name the speed limits for a car", "Calculate a stopping distance", "Keep a safe gap by counting seconds"],
    hy: ["Ասել մեքենայի արագության սահմանները", "Հաշվել կանգառի ճանապարհը", "Վայրկյաններով պահել ապահով հեռավորություն"],
    ru: ["Называть ограничения скорости для автомобиля", "Рассчитывать остановочный путь", "Держать дистанцию, считая секунды"],
  },
  {
    en: `## The limits

For a passenger car without a trailer the limits are the same in Armenia and Russia, unless a sign says otherwise:

| Place | Limit |
|---|---|
| Residential zone, yard | 20 km/h |
| Built-up area | 60 km/h |
| Outside built-up areas | 90 km/h |
| Motorway | 110 km/h |

With a trailer: 70 km/h outside built-up areas and 90 km/h on a motorway. When towing another vehicle: 50 km/h.

A limit is a **ceiling, not a target**. The rule behind every number is this: drive so that you can stop within the part of the road you can see.

## How far until the car stops?

Stopping distance = **reaction** (about one second) + **braking**. Braking grows with the **square** of the speed: twice as fast means four times as long.

$$d = v \\cdot t + \\frac{v^2}{2a}$$

An estimate for a dry road ($a = 7$ m/s²):

| Speed | Reaction | Braking | Together |
|---|---|---|---|
| 30 km/h | 8 m | 5 m | about 13 m |
| 60 km/h | 17 m | 20 m | about 37 m |
| 90 km/h | 25 m | 45 m | about 70 m |

On a wet road braking takes about twice as long, on ice many times longer.

## The gap

Choose a post by the road. When the car ahead passes it, count "one thousand and one, one thousand and two". If you reach the post earlier, you are too close. In rain count to four; on snow, more.

~~~sim
safety level=care
- Tiredness and a phone lengthen the reaction, and no brakes can win it back.
- "I am only 10 over" next to a school can be the difference between a fright and a blow.
~~~

~~~sim
sort
What does it lengthen?
# Reaction part | Braking part
- A message on the phone = 1
- Ice = 2
- Lack of sleep = 1
- Worn tyres = 2
- Talking to passengers and looking at them = 1
> The driver answers for the first part, the road and the tyres for the second. Speed lengthens both.
~~~

## Practice

Calculate the stopping distance at 50 and at 100 km/h. How many times longer did the braking part become?`,
    hy: `## Սահմանները

Առանց կցորդի մարդատար մեքենայի համար սահմանները Հայաստանում և Ռուսաստանում նույնն են, եթե նշանն այլ բան չի ասում․

| Տեղ | Սահման |
|---|---|
| Բնակելի գոտի, բակ | 20 կմ/ժ |
| Բնակավայր | 60 կմ/ժ |
| Բնակավայրից դուրս | 90 կմ/ժ |
| Ավտոմայրուղի | 110 կմ/ժ |

Կցորդով՝ բնակավայրից դուրս 70 կմ/ժ, ավտոմայրուղում 90 կմ/ժ։ Այլ մեքենա քարշակելիս՝ 50 կմ/ժ։

Սահմանը **առաստաղ է, ոչ թե նպատակ**։ Յուրաքանչյուր թվի հետևում մեկ կանոն կա․ վարի՛ր այնպես, որ կարողանաս կանգնել ճանապարհի այն հատվածում, որը տեսնում ես։

## Որքա՞ն կգնա մեքենան մինչև կանգնելը

Կանգառի ճանապարհ = **արձագանք** (մոտ մեկ վայրկյան) + **արգելակում**։ Արգելակման ճանապարհն աճում է արագության **քառակուսու** հետ․ երկու անգամ արագ նշանակում է չորս անգամ երկար։

$$d = v \\cdot t + \\frac{v^2}{2a}$$

Մոտավոր հաշվարկ չոր ճանապարհի համար ($a = 7$ մ/վ²)․

| Արագություն | Արձագանք | Արգելակում | Միասին |
|---|---|---|---|
| 30 կմ/ժ | 8 մ | 5 մ | մոտ 13 մ |
| 60 կմ/ժ | 17 մ | 20 մ | մոտ 37 մ |
| 90 կմ/ժ | 25 մ | 45 մ | մոտ 70 մ |

Թաց ճանապարհին արգելակումը մոտ երկու անգամ երկար է, սառույցի վրա՝ բազմաթիվ անգամ։

## Հեռավորությունը

Ընտրի՛ր ճանապարհի մոտի մի սյուն։ Երբ առջևի մեքենան անցնի դրա կողքով, հաշվի՛ր՝ «հազար մեկ, հազար երկու»։ Եթե սյանն ավելի շուտ հասար, շատ մոտ ես։ Անձրևին հաշվի՛ր մինչև չորսը, ձյանը՝ ավելի։

~~~sim
safety level=care
- Հոգնածությունն ու հեռախոսը երկարացնում են արձագանքը, և ոչ մի արգելակ դա հետ չի բերի։
- «Ընդամենը 10-ով եմ ավելի» դպրոցի մոտ կարող է վախի և հարվածի տարբերությունը լինել։
~~~

~~~sim
sort
Ի՞նչն է երկարացնում։
# Արձագանքը | Արգելակումը
- Հեռախոսի հաղորդագրությունը = 1
- Սառույցը = 2
- Անքնությունը = 1
- Մաշված անվադողերը = 2
- Ուղևորների հետ զրուցել՝ նայելով նրանց = 1
> Առաջին մասի համար պատասխանատու է վարորդը, երկրորդի համար՝ ճանապարհն ու անվադողերը։ Արագությունը երկարացնում է երկուսն էլ։
~~~

## Առաջադրանք

Հաշվի՛ր կանգառի ճանապարհը 50 և 100 կմ/ժ արագության դեպքում։ Քանի՞ անգամ երկարեց արգելակման մասը։`,
    ru: `## Ограничения

Для легкового автомобиля без прицепа ограничения в Армении и России одинаковы, если знак не говорит иного:

| Место | Предел |
|---|---|
| Жилая зона, двор | 20 км/ч |
| Населённый пункт | 60 км/ч |
| Вне населённых пунктов | 90 км/ч |
| Автомагистраль | 110 км/ч |

С прицепом: 70 км/ч вне населённых пунктов и 90 км/ч на автомагистрали. При буксировке другой машины: 50 км/ч.

Предел это **потолок, а не цель**. За каждым числом стоит одно правило: веди так, чтобы суметь остановиться на том участке дороги, который видишь.

## Сколько проедет машина до остановки?

Остановочный путь = **реакция** (около секунды) + **торможение**. Тормозной путь растёт с **квадратом** скорости: вдвое быстрее значит вчетверо длиннее.

$$d = v \\cdot t + \\frac{v^2}{2a}$$

Оценка для сухой дороги ($a = 7$ м/с²):

| Скорость | Реакция | Торможение | Вместе |
|---|---|---|---|
| 30 км/ч | 8 м | 5 м | около 13 м |
| 60 км/ч | 17 м | 20 м | около 37 м |
| 90 км/ч | 25 м | 45 м | около 70 м |

На мокрой дороге торможение примерно вдвое длиннее, на льду во много раз.

## Дистанция

Выбери столб у дороги. Когда машина впереди поравняется с ним, считай: «тысяча один, тысяча два». Если доехал до столба раньше, ты слишком близко. В дождь считай до четырёх, на снегу больше.

~~~sim
safety level=care
- Усталость и телефон удлиняют реакцию, и никакие тормоза этого не вернут.
- «Я превышаю всего на 10» возле школы может отделить испуг от удара.
~~~

~~~sim
sort
Что это удлиняет?
# Реакцию | Торможение
- Сообщение в телефоне = 1
- Лёд = 2
- Недосып = 1
- Изношенные шины = 2
- Говорить с пассажирами, глядя на них = 1
> За первую часть отвечает водитель, за вторую дорога и шины. Скорость удлиняет обе.
~~~

## Задание

Рассчитай остановочный путь при 50 и при 100 км/ч. Во сколько раз длиннее стало торможение?`,
  },
  [
    ask(["A driver doubles the speed from 40 to 80 km/h. How does the braking distance (without reaction) change on the same road?", "Վարորդն արագությունը 40-ից հասցնում է 80 կմ/ժ-ի։ Ինչպե՞ս է նույն ճանապարհին փոխվում արգելակման ճանապարհը (առանց արձագանքի)։", "Водитель увеличил скорость с 40 до 80 км/ч. Как изменится тормозной путь (без реакции) на той же дороге?"], [["It doubles", "Կրկնապատկվում է", "Удвоится"], ["It becomes four times longer", "Երկարում է չորս անգամ", "Станет в четыре раза длиннее"], ["It does not change", "Չի փոխվում", "Не изменится"]], 1, ["Braking distance depends on the square of the speed: 2² = 4.", "Արգելակման ճանապարհը կախված է արագության քառակուսուց՝ 2² = 4։", "Тормозной путь зависит от квадрата скорости: 2² = 4."]),
    ask(["What is the limit for a passenger car in a built-up area of Armenia if there is no other sign?", "Ո՞րն է մարդատար մեքենայի սահմանը Հայաստանի բնակավայրում, եթե այլ նշան չկա։", "Каков предел для легкового автомобиля в населённом пункте Армении, если нет других знаков?"], [["40 km/h", "40 կմ/ժ", "40 км/ч"], ["80 km/h", "80 կմ/ժ", "80 км/ч"], ["60 km/h", "60 կմ/ժ", "60 км/ч"]], 2, ["60 km/h; in yards and residential zones 20.", "60 կմ/ժ, իսկ բակերում և բնակելի գոտիներում՝ 20։", "60 км/ч, а во дворах и жилых зонах 20."]),
    ask(["You pass a post one second after the car ahead of you, at 80 km/h. What does this tell you?", "80 կմ/ժ արագությամբ սյան կողքով անցնում ես առջևի մեքենայից մեկ վայրկյան հետո։ Ի՞նչ է դա նշանակում։", "На скорости 80 км/ч ты проезжаешь столб через секунду после машины впереди. О чём это говорит?"], [["The gap is too small", "Հեռավորությունը շատ փոքր է", "Дистанция слишком мала"], ["The gap is too large", "Հեռավորությունը շատ մեծ է", "Дистанция слишком велика"], ["It is time to overtake", "Ժամանակն է վազանցելու", "Пора обгонять"]], 0, ["One second is spent on the reaction alone; keep at least two, more in rain.", "Մեկ վայրկյանը գնում է միայն արձագանքի վրա․ պահի՛ր առնվազն երկու, անձրևին՝ ավելի։", "Секунда уходит на одну реакцию; держи не меньше двух, в дождь больше."]),
    ask(["Fog: you can see 40 metres ahead. What speed is right?", "Մառախուղ է, տեսնում ես 40 մետր առաջ։ Ո՞ր արագությունն է ճիշտ։", "Туман, видно на 40 метров вперёд. Какая скорость правильная?"], [["The limit on the sign", "Նշանի սահմանը", "Предел на знаке"], ["The speed of the others", "Մյուսների արագությունը", "Скорость остальных"], ["As fast as possible, to leave the fog", "Հնարավորինս արագ, որ դուրս գաս մառախուղից", "Как можно быстрее, чтобы выехать из тумана"], ["One at which you can stop within 40 metres", "Այնպիսին, որ կարողանաս կանգնել 40 մետրի վրա", "Такая, чтобы остановиться в пределах 40 метров"]], 3, ["The road you see sets the speed, not the sign.", "Արագությունը որոշում է տեսանելի ճանապարհը, ոչ թե նշանը։", "Скорость задаёт видимая дорога, а не знак."]),
  ],
  40,
);

const overtaking = lesson(
  "overtaking",
  ["Overtaking: the art of not doing it", "Վազանց․ հրաժարվելու արվեստը", "Обгон: искусство отказаться"],
  {
    en: ["List the places where overtaking is forbidden", "Check four conditions before overtaking", "Help the one who overtakes you"],
    hy: ["Թվարկել այն տեղերը, որտեղ վազանցն արգելված է", "Վազանցից առաջ ստուգել չորս պայման", "Օգնել քեզ վազանցողին"],
    ru: ["Перечислять места, где обгон запрещён", "Проверять четыре условия перед обгоном", "Помогать тому, кто обгоняет тебя"],
  },
  {
    en: `When you overtake on a two-lane road, two cars rush towards each other in the same lane. At 90 km/h each they close **50 metres every second**. A mistake here cannot be corrected, so an experienced driver often decides: "not now".

## Four questions before you start

1. Is the **oncoming lane** free far enough ahead?
2. Has the driver **behind** already started to overtake me, or the driver **ahead** signalled left?
3. Is there a **place to return to** without cutting in?
4. Is it **permitted** here: signs, markings, place?

One "no" or "not sure" means you wait.

## Where it is forbidden in Armenia

- at **junctions** and on **pedestrian crossings**;
- on **railway crossings** and nearer than 100 metres before them;
- in tunnels, on bridges and flyovers and under them;
- at the end of a climb and wherever visibility is limited, if you must enter the oncoming lane;
- when the vehicle ahead is itself overtaking or going round an obstacle;
- when it is a vehicle with a blue beacon and a siren.

**Russia:** the list is similar, but the rule for junctions has been different: overtaking was forbidden at junctions with signals, and at those without signals if you were not on the main road. From 1 March 2027 the wording changes, so read the current text before you drive there.

## How it is done

Keep your distance (you see more from there), mirror, left indicator, a look over the shoulder, a short and decisive pass, right indicator, return when you see the overtaken car in the inside mirror. Overtake on the **left**. Only if the one ahead has signalled left and begun to turn do you pass on the right.

**Being overtaken?** You must not speed up. Ease off the accelerator and keep right.

~~~sim
safety level=care
- Never overtake a car that has slowed before a crossing: a person may be walking in front of it.
- A truck that blinks right does not give you permission. You answer for what you see yourself.
~~~

~~~sim
sort
A two-lane road in Armenia, broken centre line. May you overtake?
# May be possible | Forbidden
- A straight road, a kilometre of clear view = 1
- 50 metres before a railway crossing = 2
- Just before the top of a hill = 2
- On a pedestrian crossing = 2
- A slow tractor, the oncoming lane is clear far ahead = 1
> A broken line permits crossing it; the place may still forbid overtaking.
~~~

## Practice

A truck goes at 70 km/h, you at 90. To pass you need to gain about 60 metres on it. How many seconds does that take, and how far do you travel?`,
    hy: `Երկու գոտի ունեցող ճանապարհին վազանցելիս երկու մեքենա նույն գոտում սլանում են իրար դեմ։ Եթե երկուսն էլ գնում են 90 կմ/ժ, **ամեն վայրկյան մոտենում են 50 մետրով**։ Այստեղ սխալը հնարավոր չէ ուղղել, ուստի փորձառու վարորդը հաճախ որոշում է՝ «հիմա՝ ոչ»։

## Չորս հարց սկսելուց առաջ

1. **Հանդիպակաց գոտին** բավական հեռու ազա՞տ է։
2. **Հետևի** վարորդը չի՞ սկսել ինձ վազանցել, իսկ **առջևինը** ձախ ազդանշան չի՞ տվել։
3. **Վերադառնալու տեղ** կա՞՝ առանց որևէ մեկի ճանապարհը կտրելու։
4. Այստեղ **թույլատրվա՞ծ** է՝ նշաններ, գծանշում, տեղ։

Մեկ «ոչ» կամ «վստահ չեմ» պատասխանը նշանակում է՝ սպասում ես։

## Որտեղ է արգելված Հայաստանում

- **խաչմերուկներում** և **հետիոտնային անցումներում**,
- **երկաթուղային գծանցներում** և դրանցից առաջ 100 մետրից մոտ,
- թունելներում, կամուրջների, ուղեկամուրջների վրա և դրանց տակ,
- վերելքի վերջում և սահմանափակ տեսանելիության հատվածներում, եթե պետք է դուրս գալ հանդիպակաց գոտի,
- երբ առջևի մեքենան ինքն է վազանցում կամ արգելք շրջանցում,
- երբ դա կապույտ փարոսիկով և ձայնային ազդանշանով մեքենա է։

**Ռուսաստան․** ցանկը նման է, բայց խաչմերուկների կանոնն այլ է եղել․ վազանցն արգելված էր կարգավորվող խաչմերուկներում, իսկ չկարգավորվողներում՝ եթե գլխավոր ճանապարհին չես։ 2027 թվականի մարտի 1-ից ձևակերպումը փոխվում է, ուստի այնտեղ վարելուց առաջ կարդա՛ գործող տեքստը։

## Ինչպես է արվում

Պահի՛ր հեռավորությունը (այդպես ավելի լավ ես տեսնում), հայելի, ձախ ազդանշան, հայացք ուսի վրայով, կարճ ու վճռական վազանց, աջ ազդանշան, վերադարձ, երբ ներսի հայելում տեսնում ես վազանցված մեքենան։ Վազանցում են **ձախից**։ Միայն եթե առջևինը ձախ ազդանշան է տվել և սկսել է շրջվել, անցնում ես աջից։

**Քե՞զ են վազանցում։** Արագացնելն արգելված է։ Թուլացրո՛ւ գազը և մնա՛ աջում։

~~~sim
safety level=care
- Երբեք մի՛ վազանցիր անցումից առաջ դանդաղած մեքենային․ նրա առջևով կարող է մարդ գնալ։
- Աջ ազդանշան թարթող բեռնատարը քեզ թույլտվություն չի տալիս։ Պատասխանատու ես այն ամենի համար, ինչ ինքդ ես տեսնում։
~~~

~~~sim
sort
Երկու գոտի ունեցող ճանապարհ Հայաստանում, կենտրոնում ընդհատվող գիծ։ Կարելի՞ է վազանցել։
# Հնարավոր է | Արգելված է
- Ուղիղ ճանապարհ, մեկ կիլոմետր բաց տեսադաշտ = 1
- Երկաթուղային գծանցից 50 մետր առաջ = 2
- Բլրի գագաթից անմիջապես առաջ = 2
- Հետիոտնային անցման վրա = 2
- Դանդաղ տրակտոր, հանդիպակաց գոտին հեռու ազատ է = 1
> Ընդհատվող գիծը թույլ է տալիս հատել այն, բայց վազանցը կարող է արգելել հենց տեղը։
~~~

## Առաջադրանք

Բեռնատարը գնում է 70 կմ/ժ, դու՝ 90։ Անցնելու համար պետք է նրանից մոտ 60 մետր ավելի անցնես։ Քանի՞ վայրկյան է դա տևում և քանի՞ մետր ես անցնում դու։`,
    ru: `При обгоне на двухполосной дороге две машины мчатся навстречу друг другу по одной полосе. Если обе едут 90 км/ч, они сближаются на **50 метров каждую секунду**. Исправить ошибку здесь нельзя, поэтому опытный водитель часто решает: «не сейчас».

## Четыре вопроса перед началом

1. Свободна ли **встречная полоса** достаточно далеко?
2. Не начал ли водитель **сзади** обгонять меня, а **передний** не включил ли левый поворотник?
3. Есть ли **куда вернуться**, никого не подрезав?
4. **Разрешено** ли здесь: знаки, разметка, место?

Одно «нет» или «не уверен», и ты ждёшь.

## Где запрещено в Армении

- на **перекрёстках** и **пешеходных переходах**;
- на **железнодорожных переездах** и ближе 100 метров перед ними;
- в тоннелях, на мостах, путепроводах и под ними;
- в конце подъёма и везде, где видимость ограничена, если нужен выезд на встречную;
- когда машина впереди сама обгоняет или объезжает препятствие;
- когда это машина с синим маячком и сиреной.

**Россия:** список похож, но правило для перекрёстков было другим: обгон запрещался на регулируемых, а на нерегулируемых, если ты не на главной дороге. С 1 марта 2027 года формулировка меняется, поэтому перед поездкой читай действующий текст.

## Как это делают

Держи дистанцию (так видно больше), зеркало, левый поворотник, взгляд через плечо, короткий и решительный обгон, правый поворотник, возвращение, когда видишь обогнанную машину в салонном зеркале. Обгоняют **слева**. Только если передний включил левый поворотник и начал поворачивать, его проезжают справа.

**Обгоняют тебя?** Ускоряться запрещено. Отпусти газ и держись правее.

~~~sim
safety level=care
- Никогда не обгоняй машину, притормозившую перед переходом: перед ней может идти человек.
- Грузовик, мигнувший правым поворотником, не даёт тебе разрешения. Ты отвечаешь за то, что видишь сам.
~~~

~~~sim
sort
Двухполосная дорога в Армении, осевая прерывистая. Можно обгонять?
# Возможно | Запрещено
- Прямая дорога, километр обзора = 1
- За 50 метров до железнодорожного переезда = 2
- Перед самой вершиной холма = 2
- На пешеходном переходе = 2
- Медленный трактор, встречная далеко свободна = 1
> Прерывистая линия разрешает её пересечь, но обгон может запрещать само место.
~~~

## Задание

Грузовик едет 70 км/ч, ты 90. Чтобы обогнать, нужно выиграть у него около 60 метров. Сколько секунд это займёт и сколько проедешь ты?`,
  },
  [
    ask(["Where is overtaking forbidden in Armenia, whatever the markings?", "Որտե՞ղ է Հայաստանում վազանցն արգելված՝ անկախ գծանշումից։", "Где в Армении обгон запрещён независимо от разметки?"], [["On any straight road", "Ցանկացած ուղիղ ճանապարհի վրա", "На любой прямой дороге"], ["On every road outside a town", "Բնակավայրից դուրս բոլոր ճանապարհներին", "На любой дороге вне города"], ["On a pedestrian crossing", "Հետիոտնային անցման վրա", "На пешеходном переходе"]], 2, ["A person may be hidden by the vehicle you want to overtake.", "Մեքենան, որին ուզում ես վազանցել, կարող է թաքցնել մարդուն։", "Машина, которую ты хочешь обогнать, может закрывать человека."]),
    ask(["Another car has begun to overtake you. What must you not do?", "Մեկ այլ մեքենա սկսել է քեզ վազանցել։ Ի՞նչ չպետք է անես։", "Другая машина начала тебя обгонять. Чего делать нельзя?"], [["Speed up", "Արագացնել", "Ускоряться"], ["Keep to the right", "Մնալ աջում", "Держаться правее"], ["Ease off the accelerator", "Թուլացնել գազը", "Отпустить газ"]], 0, ["Speeding up keeps the other driver longer in the oncoming lane, which endangers both of you.", "Արագացնելով նրան ավելի երկար ես պահում հանդիպակաց գոտում՝ վտանգելով երկուսիդ։", "Ускоряясь, ты дольше держишь его на встречной и подвергаешь опасности обоих."]),
    ask(["Two cars drive towards each other at 90 km/h each. By how much does the gap shrink every second?", "Երկու մեքենա գնում են իրար ընդառաջ, յուրաքանչյուրը 90 կմ/ժ։ Որքա՞ն է վայրկյանում փոքրանում հեռավորությունը։", "Две машины едут навстречу, каждая 90 км/ч. На сколько сокращается расстояние за секунду?"], [["25 m", "25 մ", "25 м"], ["50 m", "50 մ", "50 м"], ["90 m", "90 մ", "90 м"]], 1, ["180 km/h together is 180 ÷ 3.6 = 50 m/s.", "Միասին 180 կմ/ժ է, այսինքն՝ 180 ÷ 3,6 = 50 մ/վ։", "Вместе 180 км/ч, то есть 180 ÷ 3,6 = 50 м/с."]),
    ask(["The driver ahead has signalled left and started to turn left. On which side do you pass?", "Առջևի վարորդը ձախ ազդանշան է տվել և սկսել է շրջվել ձախ։ Ո՞ր կողմից ես անցնում։", "Водитель впереди включил левый поворотник и начал поворачивать. С какой стороны его проезжать?"], [["On the left", "Ձախից", "Слева"], ["On either side", "Ցանկացած կողմից", "С любой"], ["Passing is never allowed", "Անցնել երբեք չի կարելի", "Проезжать нельзя никогда"], ["On the right", "Աջից", "Справа"]], 3, ["On the left you would drive straight into the side of the turning car.", "Ձախից կխփեիր շրջվող մեքենայի կողքին։", "Слева ты въехал бы в бок поворачивающей машины."]),
  ],
  40,
);

const parking = lesson(
  "stopping-and-parking",
  ["Stopping and parking", "Կանգառ և կայանում", "Остановка и стоянка"],
  {
    en: ["Tell a stop from parking", "Know the distances where stopping is forbidden", "Leave a parked car safely"],
    hy: ["Տարբերել կանգառը կայանումից", "Իմանալ այն հեռավորությունները, որտեղ կանգառն արգելված է", "Անվտանգ թողնել կայանված մեքենան"],
    ru: ["Отличать остановку от стоянки", "Знать расстояния, где остановка запрещена", "Безопасно оставлять машину"],
  },
  {
    en: `A badly parked car does not move, but it kills visibility. Most parking rules answer one question: **whom does this car hide or block?**

## Two words

- **Stopping** is a short, deliberate halt: up to 5 minutes, or longer if people get in or out or things are loaded.
- **Parking** is a longer halt for other reasons.

Where stopping is forbidden, parking is forbidden too. The reverse is not true.

## Do not stop

| Place | Why |
|---|---|
| on a pedestrian crossing and nearer than **5 m before** it | you hide a child from drivers |
| at a junction and nearer than **5 m** to the edge of the crossed road | nobody sees who is coming |
| nearer than **15 m** to a bus stop | the bus cannot pull in |
| where fewer than **3 m** remain between your car and a solid line | others would have to cross it |
| in tunnels, on railway crossings, on bridges | no way to go round. (Russia: on bridges with fewer than three lanes in your direction) |
| where the car hides a light or a sign, or where the road is visible for less than 100 m | surprise for everybody |
| on the pavement, unless a sign with a plate allows it | people are forced onto the road |

Parking is also forbidden nearer than **50 m** to a railway crossing and, outside built-up areas, on the carriageway of a main road.

## Leaving the car

1. Parking brake on; in a manual car engage a gear, in an automatic choose P.
2. On a slope turn the wheels so that the car would roll to the kerb.
3. Mirror, then a glance over the shoulder, and only then the door. Open it with the hand that is **farther** from it: your body turns, and you see the cyclist.
4. Children get out on the pavement side.
5. Never leave a child or an animal in a closed car: in the sun it becomes dangerously hot within minutes.

~~~sim
safety level=care
- "For one minute with hazard lights on" does not make a forbidden place permitted.
- A place for people with disabilities is not a spare place. Someone may not manage without it.
~~~

~~~sim
sort
May you stop here?
# Yes | No
- 20 m past a junction, no signs, a wide street = 1
- 3 m before a zebra = 2
- In a tunnel = 2
- 8 m from a bus stop = 2
- In a marked parking place = 1
> Ask whom you hide and whom you block.
~~~

## Practice

Walk along one block. Count the cars parked against the rules and write next to each which person is put at risk by it.`,
    hy: `Սխալ կայանված մեքենան չի շարժվում, բայց փակում է տեսադաշտը։ Կայանման կանոնների մեծ մասը պատասխանում է մեկ հարցի․ **ո՞ւմ է այս մեքենան թաքցնում կամ խանգարում**։

## Երկու բառ

- **Կանգառը** կարճ, դիտավորյալ դադար է՝ մինչև 5 րոպե, իսկ ավելի երկար՝ եթե մարդիկ են նստում-իջնում կամ բեռ է բարձվում-բեռնաթափվում։
- **Կայանումը** ավելի երկար դադար է՝ այլ պատճառներով։

Որտեղ արգելված է կանգառը, արգելված է նաև կայանումը։ Հակառակը ճիշտ չէ։

## Մի՛ կանգնիր

| Տեղ | Ինչու |
|---|---|
| հետիոտնային անցման վրա և դրանից **5 մ-ից մոտ առաջ** | երեխային թաքցնում ես վարորդներից |
| խաչմերուկում և հատվող ճանապարհի եզրից **5 մ-ից մոտ** | ոչ ոք չի տեսնում, թե ով է գալիս |
| կանգառից **15 մ-ից մոտ** | ավտոբուսը չի կարող մոտենալ |
| որտեղ մեքենայի և հոծ գծի միջև մնում է **3 մ-ից քիչ** | մյուսները ստիպված կհատեն գիծը |
| թունելներում, երկաթուղային գծանցներում, կամուրջների վրա | շրջանցելու տեղ չկա (Ռուսաստանում՝ կամուրջներին, որտեղ քո ուղղությամբ երեքից քիչ գոտի կա) |
| որտեղ մեքենան փակում է լուսացույցը կամ նշանը, կամ ճանապարհը երևում է 100 մ-ից քիչ | բոլորի համար անակնկալ է |
| մայթին, եթե ցուցանակով նշանը չի թույլատրում | մարդիկ ստիպված դուրս են գալիս ճանապարհ |

Կայանել արգելված է նաև երկաթուղային գծանցից **50 մ-ից մոտ**, իսկ բնակավայրից դուրս՝ գլխավոր ճանապարհի երթևեկելի մասում։

## Մեքենայից դուրս գալիս

1. Միացրո՛ւ կայանման արգելակը․ մեխանիկական փոխանցման դեպքում միացրո՛ւ փոխանցում, ավտոմատի դեպքում՝ P։
2. Թեքության վրա անիվներն այնպես շրջի՛ր, որ մեքենան գլորվի դեպի եզրաքարը։
3. Հայելի, հետո հայացք ուսի վրայով, և միայն հետո՝ դուռը։ Բացի՛ր այն դռնից **հեռու** ձեռքով․ մարմինդ շրջվում է, և տեսնում ես հեծանվորդին։
4. Երեխաներն իջնում են մայթի կողմից։
5. Երբեք երեխա կամ կենդանի մի՛ թող փակ մեքենայում․ արևի տակ այն րոպեների ընթացքում վտանգավոր տաքանում է։

~~~sim
safety level=care
- «Մեկ րոպեով, վթարային լույսերով» կանգնելը արգելված տեղը թույլատրված չի դարձնում։
- Հաշմանդամություն ունեցողների տեղը պահեստային տեղ չէ։ Ինչ-որ մեկն առանց դրա կարող է գլուխ չհանել։
~~~

~~~sim
sort
Կարելի՞ է այստեղ կանգնել։
# Այո | Ոչ
- Խաչմերուկից 20 մ հետո, նշան չկա, փողոցը լայն է = 1
- «Զեբրից» 3 մ առաջ = 2
- Թունելում = 2
- Կանգառից 8 մ հեռու = 2
- Գծանշված կայանատեղիում = 1
> Հարցրո՛ւ՝ ո՞ւմ ես թաքցնում և ո՞ւմ ես խանգարում։
~~~

## Առաջադրանք

Քայլի՛ր մեկ թաղամասի երկայնքով։ Հաշվի՛ր կանոնների խախտումով կայանված մեքենաները և յուրաքանչյուրի կողքին գրի՛ր, թե ում է այն վտանգի ենթարկում։`,
    ru: `Плохо поставленная машина не едет, но убивает обзор. Почти все правила стоянки отвечают на один вопрос: **кого эта машина закрывает или кому мешает?**

## Два слова

- **Остановка** это короткая намеренная пауза: до 5 минут или дольше, если садятся и выходят люди или идёт погрузка.
- **Стоянка** это более долгая пауза по другим причинам.

Где запрещена остановка, запрещена и стоянка. Обратное неверно.

## Не останавливайся

| Место | Почему |
|---|---|
| на пешеходном переходе и ближе **5 м перед** ним | ты закрываешь ребёнка от водителей |
| на перекрёстке и ближе **5 м** от края пересекаемой дороги | никто не видит, кто едет |
| ближе **15 м** от остановки | автобус не сможет подъехать |
| где между машиной и сплошной линией остаётся меньше **3 м** | другим придётся её пересечь |
| в тоннелях, на переездах, на мостах | некуда объехать (в России: на мостах, где меньше трёх полос в твоём направлении) |
| где машина закрывает светофор или знак либо дорога видна меньше чем на 100 м | сюрприз для всех |
| на тротуаре, если знак с табличкой не разрешает | люди вынуждены выходить на дорогу |

Стоянка запрещена также ближе **50 м** от железнодорожного переезда, а вне населённых пунктов на проезжей части главной дороги.

## Выходя из машины

1. Включи стояночный тормоз; на механике включи передачу, на автомате P.
2. На склоне поверни колёса так, чтобы машина покатилась к бордюру.
3. Зеркало, потом взгляд через плечо, и только потом дверь. Открывай её **дальней** рукой: тело поворачивается, и ты видишь велосипедиста.
4. Дети выходят со стороны тротуара.
5. Никогда не оставляй ребёнка или животное в закрытой машине: на солнце она за минуты нагревается до опасной температуры.

~~~sim
safety level=care
- «На минутку с аварийкой» не делает запрещённое место разрешённым.
- Место для людей с инвалидностью не запасное. Кто-то без него может не справиться.
~~~

~~~sim
sort
Можно ли здесь остановиться?
# Да | Нет
- 20 м за перекрёстком, знаков нет, улица широкая = 1
- За 3 м до «зебры» = 2
- В тоннеле = 2
- В 8 м от остановки = 2
- На размеченной парковке = 1
> Спроси, кого ты закрываешь и кому мешаешь.
~~~

## Задание

Пройди вдоль одного квартала. Посчитай машины, стоящие с нарушением, и рядом с каждой запиши, кого она подвергает опасности.`,
  },
  [
    ask(["How close before a pedestrian crossing is stopping forbidden?", "Հետիոտնային անցումից առաջ ո՞ր հեռավորությունից մոտ է արգելված կանգառը։", "На каком расстоянии перед пешеходным переходом запрещена остановка?"], [["Nearer than 5 m", "5 մ-ից մոտ", "Ближе 5 м"], ["Nearer than 1 m", "1 մ-ից մոտ", "Ближе 1 м"], ["Nearer than 50 m", "50 մ-ից մոտ", "Ближе 50 м"]], 0, ["A car standing there hides people who step onto the zebra.", "Այդտեղ կանգնած մեքենան թաքցնում է «զեբր» մտնող մարդկանց։", "Стоящая там машина закрывает людей, выходящих на «зебру»."]),
    ask(["A sign forbids parking but not stopping. What may you do?", "Նշանն արգելում է կայանելը, բայց ոչ կանգառը։ Ի՞նչ կարող ես անել։", "Знак запрещает стоянку, но не остановку. Что можно сделать?"], [["Leave the car for the night", "Մեքենան թողնել ամբողջ գիշեր", "Оставить машину на ночь"], ["Nothing at all", "Ոչինչ", "Ничего"], ["Let a passenger out and drive on", "Իջեցնել ուղևորին և շարունակել", "Высадить пассажира и уехать"]], 2, ["A short halt for getting in or out counts as stopping.", "Նստեցնելու կամ իջեցնելու կարճ դադարը կանգառ է։", "Короткая пауза для посадки или высадки это остановка."]),
    ask(["Why open the driver's door with the hand farther from it?", "Ինչո՞ւ է պետք վարորդի դուռը բացել դրանից հեռու ձեռքով։", "Зачем открывать водительскую дверь дальней рукой?"], [["The door opens more quietly", "Դուռն ավելի անաղմուկ է բացվում", "Дверь открывается тише"], ["The body turns and you see who is coming from behind", "Մարմինը շրջվում է, և տեսնում ես հետևից եկողին", "Тело поворачивается, и ты видишь, кто едет сзади"], ["The hinges last longer", "Ծխնիներն ավելի երկար են ծառայում", "Петли дольше служат"]], 1, ["The movement makes you look back and saves cyclists.", "Այդ շարժումն ստիպում է հետ նայել և փրկում է հեծանվորդներին։", "Это движение заставляет оглянуться и спасает велосипедистов."]),
    ask(["You put the hazard lights on and stop on a crossing 'for one minute'. Is this permitted?", "Միացնում ես վթարային լույսերը և «մեկ րոպեով» կանգնում անցման վրա։ Թույլատրվա՞ծ է։", "Ты включаешь аварийку и встаёшь на переходе «на минутку». Это разрешено?"], [["Yes, hazard lights permit it", "Այո, վթարային լույսերը թույլ են տալիս", "Да, аварийка разрешает"], ["Yes, if nobody is walking", "Այո, եթե ոչ ոք չի անցնում", "Да, если никто не идёт"], ["Yes, up to five minutes", "Այո, մինչև հինգ րոպե", "Да, до пяти минут"], ["No", "Ոչ", "Нет"]], 3, ["Hazard lights warn of a forced stop; they give no rights.", "Վթարային լույսերը զգուշացնում են հարկադրված կանգառի մասին, բայց իրավունք չեն տալիս։", "Аварийка предупреждает о вынужденной остановке, но прав не даёт."]),
  ],
  40,
);

const night = lesson(
  "night-and-poor-visibility",
  ["Night, fog and rain", "Գիշեր, մառախուղ, անձրև", "Ночь, туман, дождь"],
  {
    en: ["Choose the right lights", "Act when you are dazzled", "Drive in fog and heavy rain"],
    hy: ["Ընտրել ճիշտ լույսերը", "Գործել, երբ կուրացել ես լույսից", "Վարել մառախուղին և հորդ անձրևին"],
    ru: ["Выбирать правильный свет", "Действовать при ослеплении", "Ехать в туман и сильный дождь"],
  },
  {
    en: `At night there are fewer cars but also far less information. The dipped beam lights only a few dozen metres of road. A driver doing 90 km/h needs about 70 metres to stop. You see the problem.

## Which light, when

| Situation | Light |
|---|---|
| Dark road outside a town, nobody near | main (high) beam |
| Oncoming vehicle, at least **150 m** before it | dipped beam |
| Behind another car | dipped beam: the mirrors dazzle its driver |
| A lit street in a town | dipped beam |
| Any tunnel | dipped or main beam |
| Fog, heavy rain, snowfall, even by day | dipped beam; fog lamps if you have them |
| Rear fog lamp | **only** in poor visibility: otherwise it blinds those behind |

**By day in clear weather:** in Russia every motor vehicle must have its dipped beam or daytime running lights on. In Armenia this duty covers only some vehicles, for example motorcycles. Switching the light on helps others see you anywhere.

## Dazzled?

Do not change lane. Switch on the hazard lights, slow down and, if you see nothing, stop. To avoid it, look at the right edge of the road and not into the headlights.

## Fog

- Slow down until you can stop within the distance you see.
- The main beam makes fog into a white wall: use the dipped one.
- Do not cling to the tail lights ahead: if that car stops, so will you, in its boot.
- Open the window at a junction: ears help the eyes.

## Rain

On deep water a tyre may float up and lose the road. This is **aquaplaning**: the steering suddenly feels light. Take your foot off the accelerator, hold the wheel straight, do not brake sharply. It is prevented by low speed and good tread. After a deep puddle press the brake lightly a few times to dry it.

~~~sim
safety level=care
- A pedestrian in dark clothes appears in the dipped beam very late. Outside towns at night, expect one.
- Clean headlights and windscreen are part of your eyesight.
~~~

~~~sim
sort
Main or dipped beam?
# Main | Dipped
- An empty dark road outside a town = 1
- Fog = 2
- A car is coming, 150 metres away = 2
- 40 metres behind a truck = 2
> If your light can reach someone's eyes, dip it.
~~~

## Practice

In the evening ask someone to stand in dark clothes beside a safe unlit path, then with a reflector. From how many steps can you see them by torchlight in each case?`,
    hy: `Գիշերը մեքենաները քիչ են, բայց տեղեկությունն էլ է շատ քիչ։ Մոտակա լույսը լուսավորում է ճանապարհի ընդամենը մի քանի տասնյակ մետրը։ Իսկ 90 կմ/ժ արագությամբ կանգնելու համար պետք է մոտ 70 մետր։ Խնդիրը պարզ է։

## Ո՞ր լույսը և ե՞րբ

| Իրավիճակ | Լույս |
|---|---|
| Մութ ճանապարհ բնակավայրից դուրս, մոտակայքում ոչ ոք չկա | հեռահար |
| Դիմացից մեքենա է գալիս, առնվազն **150 մ** առաջ | մոտակա |
| Այլ մեքենայի հետևից | մոտակա․ հայելիները կուրացնում են նրա վարորդին |
| Լուսավորված փողոց բնակավայրում | մոտակա |
| Ցանկացած թունել | մոտակա կամ հեռահար |
| Մառախուղ, հորդ անձրև, ձյուն, նաև ցերեկը | մոտակա, ինչպես նաև հակամառախուղային լապտերներ, եթե կան |
| Հետևի հակամառախուղային լույս | **միայն** վատ տեսանելիության դեպքում, այլապես կուրացնում է հետևից եկողներին |

**Ցերեկը, պարզ եղանակին․** Ռուսաստանում բոլոր մեխանիկական տրանսպորտային միջոցների մոտակա կամ ցերեկային ընթացքի լույսերը պետք է միացված լինեն։ Հայաստանում այդ պարտականությունը վերաբերում է միայն որոշ մեքենաների, օրինակ՝ մոտոցիկլներին։ Բայց միացրած լույսն ամենուր օգնում է, որ քեզ տեսնեն։

## Լույսը կուրացրե՞ց

Գոտիդ մի՛ փոխիր։ Միացրո՛ւ վթարային լույսերը, դանդաղի՛ր և, եթե ոչինչ չես տեսնում, կանգնի՛ր։ Որպեսզի դա չպատահի, նայի՛ր ճանապարհի աջ եզրին, ոչ թե լապտերներին։

## Մառախուղ

- Դանդաղի՛ր այնքան, որ կարողանաս կանգնել տեսանելի հեռավորության վրա։
- Հեռահար լույսը մառախուղը սպիտակ պատ է դարձնում․ միացրո՛ւ մոտական։
- Մի՛ կառչիր առջևի մեքենայի հետևի լույսերից․ եթե այն կանգնի, դու կկանգնես նրա բեռնախցիկում։
- Խաչմերուկի մոտ բա՛ց արա պատուհանը․ ականջներն օգնում են աչքերին։

## Անձրև

Խոր ջրի վրա անվադողը կարող է «լողալ» և կորցնել կապը ճանապարհի հետ։ Դա **ակվապլանավորումն** է․ ղեկը հանկարծ թեթևանում է։ Ոտքդ վերցրո՛ւ գազից, ղեկը պահի՛ր ուղիղ, կտրուկ մի՛ արգելակիր։ Այն կանխում են ցածր արագությունը և անվադողի լավ նախշը։ Խոր ջրափոսից հետո արգելակը մի քանի անգամ թեթև սեղմի՛ր, որ չորանա։

~~~sim
safety level=care
- Մուգ հագուստով հետիոտնը մոտակա լույսի մեջ շատ ուշ է երևում։ Գիշերը, բնակավայրից դուրս, սպասի՛ր նրան։
- Մաքուր լապտերներն ու դիմապակին քո տեսողության մասն են։
~~~

~~~sim
sort
Հեռահա՞ր, թե՞ մոտակա լույս։
# Հեռահար | Մոտակա
- Դատարկ մութ ճանապարհ բնակավայրից դուրս = 1
- Մառախուղ = 2
- Դիմացից մեքենա է գալիս, 150 մետր է մնացել = 2
- Բեռնատարից 40 մետր հետ = 2
> Եթե լույսդ կարող է հասնել ինչ-որ մեկի աչքերին, անցի՛ր մոտակայի։
~~~

## Առաջադրանք

Երեկոյան խնդրի՛ր մեկին մուգ հագուստով կանգնել ապահով, չլուսավորված արահետի մոտ, հետո՝ լուսանդրադարձիչով։ Լապտերի լույսով քանի՞ քայլից ես տեսնում նրան ամեն դեպքում։`,
    ru: `Ночью машин меньше, но и информации намного меньше. Ближний свет освещает лишь несколько десятков метров дороги. А при 90 км/ч для остановки нужно около 70 метров. Проблема видна сразу.

## Какой свет и когда

| Ситуация | Свет |
|---|---|
| Тёмная дорога вне города, рядом никого | дальний |
| Навстречу едет машина, не менее чем за **150 м** | ближний |
| Позади другой машины | ближний: зеркала слепят её водителя |
| Освещённая улица в населённом пункте | ближний |
| Любой тоннель | ближний или дальний |
| Туман, ливень, снегопад, даже днём | ближний, а также противотуманные фары, если они есть |
| Задний противотуманный фонарь | **только** при плохой видимости, иначе он слепит едущих сзади |

**Днём в ясную погоду:** в России у всех механических транспортных средств должны гореть ближний свет или дневные ходовые огни. В Армении эта обязанность касается лишь некоторых машин, например мотоциклов. Но включённый свет везде помогает тебя заметить.

## Ослепило?

Не меняй полосу. Включи аварийную сигнализацию, сбавь ход и, если ничего не видишь, остановись. Чтобы этого избежать, смотри на правый край дороги, а не на фары.

## Туман

- Сбавь скорость так, чтобы остановиться в пределах видимости.
- Дальний свет превращает туман в белую стену: включи ближний.
- Не цепляйся за огни машины впереди: если она встанет, ты встанешь в её багажнике.
- У перекрёстка открой окно: уши помогают глазам.

## Дождь

На глубокой воде шина может всплыть и потерять дорогу. Это **аквапланирование**: руль вдруг становится лёгким. Убери ногу с газа, держи руль прямо, не тормози резко. Предотвращают его небольшая скорость и хороший протектор. После глубокой лужи несколько раз слегка нажми на тормоз, чтобы просушить его.

~~~sim
safety level=care
- Пешеход в тёмной одежде появляется в ближнем свете очень поздно. Ночью за городом жди его.
- Чистые фары и лобовое стекло это часть твоего зрения.
~~~

~~~sim
sort
Дальний или ближний?
# Дальний | Ближний
- Пустая тёмная дорога вне города = 1
- Туман = 2
- Навстречу машина, осталось 150 метров = 2
- В 40 метрах позади грузовика = 2
> Если твой свет может попасть кому-то в глаза, переключись на ближний.
~~~

## Задание

Вечером попроси кого-нибудь встать в тёмной одежде у безопасной неосвещённой дорожки, а потом со световозвращателем. Со скольких шагов ты видишь его при свете фонарика в каждом случае?`,
  },
  [
    ask(["At night on an unlit road a car is coming towards you. When do you dip your main beam at the latest?", "Գիշերը, չլուսավորված ճանապարհին դիմացից մեքենա է գալիս։ Ամենաուշը ե՞րբ ես անցնում մոտակա լույսի։", "Ночью на неосвещённой дороге навстречу едет машина. Когда самое позднее переключиться на ближний свет?"], [["When it has passed", "Երբ անցնի", "Когда она проедет"], ["150 m before it", "Նրանից 150 մ առաջ", "За 150 м до неё"], ["20 m before it", "Նրանից 20 մ առաջ", "За 20 м до неё"]], 1, ["Earlier if the other driver shows that your light dazzles.", "Ավելի շուտ, եթե մյուս վարորդը ցույց է տալիս, որ լույսդ կուրացնում է։", "Раньше, если встречный показывает, что твой свет слепит."]),
    ask(["Which beam is better in thick fog, and why?", "Ո՞ր լույսն է լավ թանձր մառախուղին և ինչո՞ւ։", "Какой свет лучше в густом тумане и почему?"], [["Dipped: the main beam reflects back from the fog", "Մոտական․ հեռահարը հետ է անդրադառնում մառախուղից", "Ближний: дальний отражается от тумана обратно"], ["Main: it reaches farther", "Հեռահարը․ ավելի հեռու է հասնում", "Дальний: он светит дальше"], ["None: lights do not help", "Ոչ մեկը․ լույսը չի օգնում", "Никакой: свет не помогает"]], 0, ["Droplets scatter the strong light into the driver's own eyes.", "Կաթիլներն ուժեղ լույսը ցրում են հենց վարորդի աչքերի մեջ։", "Капли рассеивают сильный свет прямо в глаза водителю."]),
    ask(["In heavy rain the steering wheel suddenly becomes light. What do you do?", "Հորդ անձրևին ղեկը հանկարծ թեթևանում է։ Ի՞նչ ես անում։", "В ливень руль вдруг становится лёгким. Что делать?"], [["Brake hard", "Կտրուկ արգելակում եմ", "Резко тормозить"], ["Turn sharply to the verge", "Կտրուկ շրջվում եմ դեպի կողնակ", "Резко свернуть на обочину"], ["Speed up", "Արագացնում եմ", "Ускориться"], ["Ease off the accelerator and hold the wheel straight", "Թուլացնում եմ գազը և ղեկը պահում ուղիղ", "Отпустить газ и держать руль прямо"]], 3, ["The tyres are floating on water and need to sink back to the road.", "Անվադողերը լողում են ջրի վրա և պետք է նորից հասնեն ճանապարհին։", "Шины плывут по воде и должны снова коснуться дороги."]),
    ask(["When may the rear fog lamp be on?", "Ե՞րբ կարող է միացված լինել հետևի հակամառախուղային լույսը։", "Когда можно включать задний противотуманный фонарь?"], [["Always at night", "Գիշերը՝ միշտ", "Ночью всегда"], ["When you are braking", "Արգելակելիս", "При торможении"], ["Only in poor visibility", "Միայն վատ տեսանելիության դեպքում", "Только при плохой видимости"]], 2, ["On a clear night it blinds drivers behind and hides your brake lights.", "Պարզ գիշերին այն կուրացնում է հետևի վարորդներին և թաքցնում արգելակի լույսերդ։", "Ясной ночью он слепит задних и прячет твои стоп-сигналы."]),
  ],
  40,
);

const winter = lesson(
  "winter-and-mountains",
  ["Winter and mountain roads", "Ձմեռ և լեռնային ճանապարհ", "Зима и горная дорога"],
  {
    en: ["Know the winter tyre rule in Armenia", "Move, brake and turn on ice", "Drive a mountain descent"],
    hy: ["Իմանալ Հայաստանի ձմեռային անվադողերի կանոնը", "Սառույցի վրա տեղից շարժվել, արգելակել, շրջվել", "Վարել լեռնային վայրէջքին"],
    ru: ["Знать правило о зимних шинах в Армении", "Трогаться, тормозить и поворачивать на льду", "Ехать на горном спуске"],
  },
  {
    en: `In Armenia a winter road often means a mountain road. Both demand the same virtue: **smoothness**.

## Tyres

- In Armenia passenger cars and trucks of up to 3.5 tonnes must have **winter tyres on all wheels from 15 November to 31 March**. Winter tyres are marked with a snowflake inside a three-peaked mountain.
- Studded tyres are forbidden in June, July and August.
- The tread of a car tyre must be at least **1.6 mm** deep. For snow you want much more.

Russia has its own dates and its own tyre rules: check them before a trip.

## On ice

Estimate for 60 km/h: about 37 metres to stop on a dry road, **over 150 metres on ice**.

- Start gently, in a high gear if the wheels spin.
- Do every action **separately**: first brake in a straight line, then turn, then accelerate.
- With ABS, in an emergency press the brake hard and keep pressing; the shaking of the pedal is normal.
- If the rear slides, take your foot off the accelerator and look and steer **where you want to go**.
- Bridges, shade and tunnel exits freeze first.

## In the mountains

1. **Before a descent** choose a low gear and let the engine hold the car. Constant braking overheats the brakes, and they stop working. Never go down in neutral.
2. On a steep slope where it is hard to pass, the driver going **down** gives way to the one going **up**: starting again uphill is harder. The signs "Steep descent" and "Steep climb" mark such places.
3. Before a blind bend slow down and keep to your own side.
4. Never stop in a bend or under a slope where stones fall.

Before leaving look at the forecast and at whether the pass is open. Take warm clothes, water, a torch, a shovel and a charged phone.

~~~sim
safety level=ask
- Stuck in snow? Clear the exhaust pipe before you run the engine: the fumes contain carbon monoxide, which has no smell and kills.
- Stay with the car, call 112 and say the road and the nearest kilometre post.
~~~

~~~sim
sort
Helps on an icy road, or harms?
# Helps | Harms
- Slow, smooth steering = 1
- Braking in the middle of a bend = 2
- A much larger gap = 1
- Descending in neutral = 2
- A low gear downhill = 1
> Ice punishes everything that is sudden.
~~~

## Practice

Read the marking on your family's car tyres. Find the mountain with a snowflake, and measure the tread with a ruler.`,
    hy: `Հայաստանում ձմեռային ճանապարհը հաճախ լեռնային է։ Երկուսն էլ նույն հատկությունն են պահանջում՝ **սահունություն**։

## Անվադողեր

- Հայաստանում մարդատար մեքենաները և մինչև 3,5 տոննա բեռնատարները **նոյեմբերի 15-ից մինչև մարտի 31-ը** պետք է բոլոր անիվներին **ձմեռային անվադողեր** ունենան։ Դրանց նշանը երեք գագաթով լեռն է՝ մեջը ձյան փաթիլ։
- Բութակավոր անվադողերն արգելված են հունիսին, հուլիսին և օգոստոսին։
- Մեքենայի անվադողի նախշի խորությունը պետք է լինի առնվազն **1,6 մմ**։ Ձյան համար շատ ավելին է պետք։

Ռուսաստանն իր ժամկետներն ու կանոններն ունի․ ուղևորությունից առաջ ստուգի՛ր դրանք։

## Սառույցի վրա

Մոտավոր հաշվարկ 60 կմ/ժ-ի համար․ չոր ճանապարհին կանգնելու համար պետք է մոտ 37 մետր, **սառույցի վրա՝ ավելի քան 150 մետր**։

- Տեղից շարժվի՛ր մեղմ, իսկ եթե անիվները պտտվում են՝ բարձր փոխանցումով։
- Ամեն գործողություն արա **առանձին**․ նախ ուղիղ գծով արգելակի՛ր, հետո շրջվի՛ր, հետո արագացրո՛ւ։
- Եթե մեքենան ABS ունի, վտանգի պահին արգելակը սեղմի՛ր ուժեղ և մի՛ թուլացրու․ ոտնակի ցնցումը նորմալ է։
- Եթե հետևի մասը սահում է, ոտքդ վերցրո՛ւ գազից, նայի՛ր և ղեկը շրջի՛ր **այնտեղ, ուր ուզում ես գնալ**։
- Առաջինը սառչում են կամուրջները, ստվերոտ տեղերը և թունելների ելքերը։

## Լեռներում

1. **Վայրէջքից առաջ** ընտրի՛ր ցածր փոխանցում և թո՛ղ շարժիչը պահի մեքենան։ Անընդհատ արգելակելուց արգելակները գերտաքանում են և դադարում գործել։ Երբեք մի՛ իջիր չեզոք փոխանցումով։
2. Զառիթափին, որտեղ դժվար է իրար կողքով անցնել, զիջում է **իջնող** վարորդը․ վերելքին նորից շարժվելն ավելի դժվար է։ Այդպիսի տեղերը նշում են «Կտրուկ վայրէջք» և «Կտրուկ վերելք» նշանները։
3. Փակ շրջադարձից առաջ դանդաղի՛ր և մնա՛ քո կողմում։
4. Երբեք մի՛ կանգնիր շրջադարձին կամ այն լանջի տակ, որտեղից քարեր են թափվում։

Ճանապարհ ընկնելուց առաջ նայի՛ր եղանակի կանխատեսումը և ստուգի՛ր՝ լեռնանցքը բա՞ց է։ Վերցրո՛ւ տաք հագուստ, ջուր, լապտեր, բահ և լիցքավորված հեռախոս։

~~~sim
safety level=ask
- Ձյան մե՞ջ ես մնացել։ Շարժիչը միացնելուց առաջ մաքրի՛ր արտանետման խողովակը․ գազի մեջ կա ածխածնի մոնօքսիդ, որը հոտ չունի և սպանում է։
- Մնա՛ մեքենայի մոտ, զանգի՛ր 112 և ասա՛ ճանապարհը և մոտակա կիլոմետրասյունը։
~~~

~~~sim
sort
Սառցապատ ճանապարհին օգնո՞ւմ է, թե՞ վնասում։
# Օգնում է | Վնասում է
- Ղեկի դանդաղ, սահուն շարժումը = 1
- Շրջադարձի մեջ արգելակելը = 2
- Շատ ավելի մեծ հեռավորությունը = 1
- Չեզոք փոխանցումով իջնելը = 2
- Վայրէջքին ցածր փոխանցումը = 1
> Սառույցը պատժում է ամեն կտրուկ շարժում։
~~~

## Առաջադրանք

Կարդա՛ ձեր ընտանիքի մեքենայի անվադողերի նշումները։ Գտի՛ր ձյան փաթիլով լեռը և քանոնով չափի՛ր նախշի խորությունը։`,
    ru: `В Армении зимняя дорога часто ещё и горная. Обе требуют одного качества: **плавности**.

## Шины

- В Армении легковые машины и грузовики до 3,5 тонны **с 15 ноября по 31 марта** должны иметь **зимние шины на всех колёсах**. Их знак: гора с тремя вершинами и снежинкой внутри.
- Шипованные шины запрещены в июне, июле и августе.
- Глубина протектора у легковой машины не меньше **1,6 мм**. Для снега нужно намного больше.

В России свои сроки и свои правила для шин: проверь их перед поездкой.

## На льду

Оценка для 60 км/ч: на сухой дороге до остановки около 37 метров, **на льду больше 150 метров**.

- Трогайся мягко, а если колёса буксуют, на повышенной передаче.
- Каждое действие делай **отдельно**: сначала тормози по прямой, потом поворачивай, потом разгоняйся.
- С ABS в опасный момент жми на тормоз сильно и не отпускай; дрожь педали это нормально.
- Если заносит заднюю часть, убери ногу с газа, смотри и рули **туда, куда хочешь ехать**.
- Первыми замерзают мосты, тень и выезды из тоннелей.

## В горах

1. **Перед спуском** включи пониженную передачу, пусть машину держит двигатель. От постоянного торможения тормоза перегреваются и отказывают. Никогда не спускайся на нейтрали.
2. На крутом склоне, где трудно разъехаться, уступает тот, кто едет **вниз**: снова тронуться в подъём труднее. Такие места обозначены знаками «Крутой спуск» и «Крутой подъём».
3. Перед закрытым поворотом сбавь ход и держись своей стороны.
4. Никогда не останавливайся в повороте или под склоном, с которого падают камни.

Перед выездом посмотри прогноз и узнай, открыт ли перевал. Возьми тёплую одежду, воду, фонарь, лопату и заряженный телефон.

~~~sim
safety level=ask
- Застрял в снегу? Прежде чем заводить двигатель, расчисти выхлопную трубу: в выхлопе есть угарный газ, он без запаха и убивает.
- Оставайся у машины, звони 112, назови дорогу и ближайший километровый столб.
~~~

~~~sim
sort
На обледенелой дороге это помогает или вредит?
# Помогает | Вредит
- Медленные плавные движения рулём = 1
- Торможение посреди поворота = 2
- Гораздо большая дистанция = 1
- Спуск на нейтрали = 2
- Пониженная передача на спуске = 1
> Лёд наказывает за всё резкое.
~~~

## Задание

Прочитай маркировку на шинах вашей семейной машины. Найди гору со снежинкой и измерь линейкой глубину протектора.`,
  },
  [
    ask(["During which period must passenger cars in Armenia have winter tyres?", "Ո՞ր ժամանակահատվածում պետք է Հայաստանում մարդատար մեքենաները ձմեռային անվադողեր ունենան։", "В какой период в Армении у легковых машин должны стоять зимние шины?"], [["From 15 November to 31 March", "Նոյեմբերի 15-ից մարտի 31-ը", "С 15 ноября по 31 марта"], ["Only in January", "Միայն հունվարին", "Только в январе"], ["All year", "Ամբողջ տարին", "Весь год"]], 0, ["And on all wheels, not only on the driving ones.", "Եվ բոլոր անիվներին, ոչ միայն տանողներին։", "И на всех колёсах, а не только на ведущих."]),
    ask(["Why must one not go down a mountain in neutral?", "Ինչո՞ւ չի կարելի լեռից իջնել չեզոք փոխանցումով։", "Почему нельзя спускаться с горы на нейтрали?"], [["It uses more fuel", "Ավելի շատ վառելիք է ծախսվում", "Больше расход топлива"], ["The lights go out", "Լույսերն անջատվում են", "Гаснут фары"], ["The brakes alone hold the car and can overheat", "Մեքենան պահում են միայն արգելակները, որոնք կարող են գերտաքանալ", "Машину держат одни тормоза, и они могут перегреться"]], 2, ["In a low gear the engine does part of the braking.", "Ցածր փոխանցումով արգելակման մի մասը կատարում է շարժիչը։", "На пониженной передаче часть торможения берёт на себя двигатель."]),
    ask(["On a steep slope with an obstacle two cars meet and cannot pass. Who gives way?", "Զառիթափին, արգելքի մոտ, երկու մեքենա հանդիպում են և չեն կարող կողք կողքի անցնել։ Ո՞վ է զիջում։", "На крутом склоне у препятствия встретились две машины и не могут разъехаться. Кто уступает?"], [["The one going up", "Բարձրացողը", "Тот, кто едет вверх"], ["The one going down", "Իջնողը", "Тот, кто едет вниз"], ["The smaller car", "Ավելի փոքր մեքենան", "Машина поменьше"]], 1, ["Starting again uphill is harder.", "Վերելքին նորից տեղից շարժվելն ավելի դժվար է։", "Снова тронуться в подъём труднее."]),
    ask(["You are stuck in deep snow and want to run the engine for heat. What do you do first?", "Մնացել ես խոր ձյան մեջ և ուզում ես շարժիչը միացնել տաքանալու համար։ Նախ ի՞նչ ես անում։", "Ты застрял в глубоком снегу и хочешь завести двигатель ради тепла. Что сделать сначала?"], [["Close all the vents", "Փակում եմ օդանցքները", "Закрыть все воздуховоды"], ["Press the accelerator to the floor", "Գազը սեղմում եմ մինչև վերջ", "Нажать газ до пола"], ["Cover the car with snow", "Մեքենան ծածկում եմ ձյունով", "Засыпать машину снегом"], ["Clear the snow from the exhaust pipe", "Ձյունից մաքրում եմ արտանետման խողովակը", "Очистить от снега выхлопную трубу"]], 3, ["A blocked pipe can push carbon monoxide into the cabin.", "Փակված խողովակից ածխածնի մոնօքսիդը կարող է լցվել սրահ։", "Из забитой трубы угарный газ может пойти в салон."]),
  ],
  40,
);

const motorway = lesson(
  "motorway-and-tunnels",
  ["Motorways, tunnels and railway crossings", "Ավտոմայրուղի, թունել, երկաթուղային գծանց", "Автомагистраль, тоннель, переезд"],
  {
    en: ["Join and leave a motorway", "Know what is forbidden there", "Cross a railway safely"],
    hy: ["Մտնել ավտոմայրուղի և դուրս գալ", "Իմանալ, թե ինչ է այնտեղ արգելված", "Անվտանգ անցնել երկաթուղային գծանցը"],
    ru: ["Въезжать на автомагистраль и съезжать", "Знать, что там запрещено", "Безопасно пересекать железную дорогу"],
  },
  {
    en: `A motorway has no crossroads, no traffic lights and no pedestrians. At 110 km/h you travel 30 metres every second, so its order must be absolute.

## Joining and leaving

1. In the **acceleration lane** reach the speed of the traffic. Mirror, indicator, look over the shoulder.
2. Those already on the road have priority. Merge into a gap; do not stop at the end of the lane unless you must.
3. Drive on the right. The left lanes are for overtaking and for heavy traffic.
4. To leave, move to the right in good time, indicate, and slow down only **in the deceleration lane**.

## Forbidden on a motorway

- pedestrians, bicycles, mopeds, and vehicles that may not go faster than 40 km/h;
- stopping outside marked places;
- U-turns, entering the gaps in the central reservation;
- reversing;
- learner driving.

**Breakdown?** Hazard lights, move as far right as possible, everybody out on the **right** side and behind the barrier, warning triangle, call for help.

## Tunnels

Lights on, no stopping, no reversing, no turning round, no overtaking. If you have to stop because of a fault, switch on the hazard lights, turn off the engine and go to an emergency exit. In a fire leave the car with the key inside and walk away from the smoke.

## Railway crossings

A train cannot swerve and needs hundreds of metres to stop.

- **Do not enter** if the barrier is closed or closing, the light is red, a train is coming, or there is a jam beyond the crossing.
- Stop at the stop line or the sign; if there is none, at least **5 m** before the barrier, and without a barrier at least **10 m** before the nearest rail.
- Never go round a barrier.

**Stalled on the rails?** Get everyone out **at once** and away from the track. Only then try to move the car and to warn the train.

~~~sim
safety level=care
- One train has passed? Another may be coming the other way.
- Tired on a long road? Stop at a rest area. Loud music does not wake a sleeping brain.
~~~

~~~sim
sort
On a motorway: permitted or forbidden?
# Permitted | Forbidden
- Overtaking in the left lane = 1
- Reversing to a missed exit = 2
- Stopping at a rest area = 1
- Turning round through a gap in the central reservation = 2
> Everything that surprises others at 110 km/h is forbidden.
~~~

## Practice

Work out how many metres a car covers in 5 seconds at 110 km/h. Compare with the length of a football pitch (about 105 m).`,
    hy: `Ավտոմայրուղին չունի հատվող ճանապարհներ, լուսացույցներ և հետիոտներ։ 110 կմ/ժ արագությամբ վայրկյանում 30 մետր ես անցնում, ուստի կարգն այստեղ պետք է կատարյալ լինի։

## Մուտք և ելք

1. **Թափառքի գոտում** հասի՛ր հոսքի արագությանը։ Հայելի, շրջադարձի լույս, հայացք ուսի վրայով։
2. Առավելություն ունեն արդեն ճանապարհին գտնվողները։ Մտի՛ր ազատ տեղ և առանց ծայրահեղ անհրաժեշտության մի՛ կանգնիր գոտու վերջում։
3. Վարի՛ր աջ կողմով։ Ձախ գոտիները վազանցի և խիտ երթևեկության համար են։
4. Դուրս գալու համար նախապես անցի՛ր աջ, միացրո՛ւ լույսը և դանդաղի՛ր միայն **արգելակման գոտում**։

## Ավտոմայրուղում արգելվում է

- հետիոտների, հեծանիվների, մոպեդների և այն մեքենաների մուտքը, որոնց արագությունը չպետք է գերազանցի 40 կմ/ժ-ը,
- կանգառը նշված տեղերից դուրս,
- հետադարձը և մուտքը բաժանարար գոտու ընդհատումներ,
- հետընթացը,
- ուսումնական վարումը։

**Մեքենան փչացե՞լ է։** Վթարային լույսեր, հնարավորինս աջ, բոլորը դուրս են գալիս **աջ** կողմից և կանգնում արգելապատնեշի հետևում, հետո՝ վթարային կանգառի նշան և օգնության կանչ։

## Թունել

Լույսերը՝ միացված, առանց կանգառի, հետընթացի, հետադարձի և վազանցի։ Եթե ստիպված ես կանգնել անսարքության պատճառով, միացրո՛ւ վթարային լույսերը, անջատի՛ր շարժիչը և գնա՛ վթարային ելք։ Հրդեհի դեպքում թո՛ղ մեքենան՝ բանալին մեջը, և հեռացի՛ր ծխից։

## Երկաթուղային գծանց

Գնացքը չի կարող շրջանցել քեզ և կանգնելու համար հարյուրավոր մետրեր է պահանջում։

- **Մի՛ մտիր**, եթե ուղեփակոցը փակ է կամ փակվում է, լույսը կարմիր է, գնացք է մոտենում, կամ գծանցից հետո խցանում է։
- Կանգնի՛ր «Կանգ» գծի կամ նշանի մոտ, իսկ եթե չկան՝ ուղեփակոցից առնվազն **5 մ**, առանց ուղեփակոցի՝ մոտակա ռելսից առնվազն **10 մ** առաջ։
- Երբեք մի՛ շրջանցիր ուղեփակոցը։

**Մեքենան մնացե՞լ է ռելսերին։** **Անմիջապես** բոլորին իջեցրո՛ւ և հեռացրո՛ւ գծերից։ Միայն դրանից հետո փորձի՛ր տեղաշարժել մեքենան և զգուշացնել գնացքին։

~~~sim
safety level=care
- Մեկ գնացքն անցա՞վ։ Հակառակ կողմից կարող է երկրորդը գալ։
- Երկար ճանապարհին հոգնե՞լ ես։ Կանգնի՛ր հանգստի հարթակում։ Բարձր երաժշտությունը քնած ուղեղը չի արթնացնում։
~~~

~~~sim
sort
Ավտոմայրուղում թույլատրվա՞ծ է։
# Թույլատրված է | Արգելված է
- Վազանցել ձախ գոտիով = 1
- Հետընթացով վերադառնալ բաց թողած ելքին = 2
- Կանգնել հանգստի հարթակում = 1
- Հետադարձ կատարել բաժանարար գոտու ընդհատումով = 2
> Արգելված է այն ամենը, ինչ 110 կմ/ժ արագության դեպքում անակնկալ է մյուսների համար։
~~~

## Առաջադրանք

Հաշվի՛ր, թե 110 կմ/ժ արագությամբ մեքենան քանի մետր է անցնում 5 վայրկյանում։ Համեմատի՛ր ֆուտբոլի դաշտի երկարության հետ (մոտ 105 մ)։`,
    ru: `На автомагистрали нет пересечений, светофоров и пешеходов. При 110 км/ч ты проезжаешь 30 метров каждую секунду, поэтому порядок здесь должен быть безупречным.

## Въезд и съезд

1. На **полосе разгона** набери скорость потока. Зеркало, поворотник, взгляд через плечо.
2. Преимущество у тех, кто уже на дороге. Встраивайся в промежуток и без крайней нужды не останавливайся в конце полосы.
3. Держись правой стороны. Левые полосы для обгона и плотного движения.
4. Чтобы съехать, заранее перестройся вправо, включи поворотник и сбавляй скорость только **на полосе торможения**.

## На автомагистрали запрещены

- пешеходы, велосипеды, мопеды и транспорт, которому нельзя ехать быстрее 40 км/ч;
- остановка вне обозначенных мест;
- разворот и въезд в разрывы разделительной полосы;
- движение задним ходом;
- учебная езда.

**Поломка?** Аварийка, как можно правее, все выходят **справа** и встают за ограждение, затем знак аварийной остановки и вызов помощи.

## Тоннель

Свет включён; без остановок, заднего хода, разворота и обгона. Если пришлось встать из-за неисправности, включи аварийку, заглуши двигатель и иди к аварийному выходу. При пожаре оставь машину с ключом внутри и уходи от дыма.

## Железнодорожный переезд

Поезд не может объехать, а для остановки ему нужны сотни метров.

- **Не выезжай**, если шлагбаум закрыт или закрывается, горит красный, приближается поезд или за переездом затор.
- Остановись у стоп-линии или знака; если их нет, не ближе **5 м** от шлагбаума, а без шлагбаума не ближе **10 м** от ближайшего рельса.
- Никогда не объезжай шлагбаум.

**Заглох на рельсах?** **Сразу** высади всех и уведи от путей. Только потом пробуй убрать машину и предупредить поезд.

~~~sim
safety level=care
- Один поезд прошёл? С другой стороны может идти второй.
- Устал в дальней дороге? Остановись на площадке отдыха. Громкая музыка не будит спящий мозг.
~~~

~~~sim
sort
На автомагистрали: можно или нельзя?
# Можно | Нельзя
- Обгонять по левой полосе = 1
- Сдавать назад к пропущенному съезду = 2
- Остановиться на площадке отдыха = 1
- Развернуться через разрыв разделительной полосы = 2
> Запрещено всё, что на 110 км/ч станет для других неожиданностью.
~~~

## Задание

Посчитай, сколько метров проезжает машина за 5 секунд при 110 км/ч. Сравни с длиной футбольного поля (около 105 м).`,
  },
  [
    ask(["Where do you reduce speed when leaving a motorway?", "Որտե՞ղ ես դանդաղում ավտոմայրուղուց դուրս գալիս։", "Где снижать скорость при съезде с автомагистрали?"], [["In the left lane, well before the exit", "Ձախ գոտում, ելքից շատ առաջ", "В левой полосе задолго до съезда"], ["In the deceleration lane", "Արգելակման գոտում", "На полосе торможения"], ["On the verge", "Կողնակին", "На обочине"]], 1, ["Slowing down in the main stream surprises those behind you.", "Հիմնական հոսքում դանդաղելն անակնկալ է հետևից եկողների համար։", "Торможение в основном потоке неожиданно для едущих сзади."]),
    ask(["A railway crossing has no barrier, no light and no stop line. Where do you wait for the train?", "Երկաթուղային գծանցն ուղեփակոց, լուսացույց և «Կանգ» գիծ չունի։ Որտե՞ղ ես սպասում գնացքին։", "На переезде нет шлагбаума, светофора и стоп-линии. Где ждать поезд?"], [["At least 10 m before the nearest rail", "Մոտակա ռելսից առնվազն 10 մ առաջ", "Не ближе 10 м от ближайшего рельса"], ["1 m before the rail", "Ռելսից 1 մ առաջ", "В 1 м от рельса"], ["Between the tracks", "Գծերի արանքում", "Между путями"]], 0, ["Carriages are wider than the track, and the air stream of a train is strong.", "Վագոնները գծից լայն են, իսկ գնացքի օդի հոսանքն ուժեղ է։", "Вагоны шире колеи, а поток воздуха от поезда сильный."]),
    ask(["Your car has stalled on the rails. What comes first?", "Մեքենադ անջատվել է ռելսերի վրա։ Ո՞րն է առաջին քայլը։", "Машина заглохла на рельсах. Что в первую очередь?"], [["Try the starter for five minutes", "Հինգ րոպե փորձել գործի գցել", "Пять минут пробовать стартер"], ["Call a garage", "Զանգել արհեստանոց", "Позвонить в автосервис"], ["Take the things out of the boot", "Իրերը հանել բեռնախցիկից", "Достать вещи из багажника"], ["Get everyone out and away from the track", "Բոլորին իջեցնել և հեռացնել գծերից", "Высадить всех и увести от путей"]], 3, ["A car can be replaced; people cannot.", "Մեքենան կարելի է փոխարինել, մարդուն՝ ոչ։", "Машину можно заменить, людей нет."]),
    ask(["Which of these is forbidden on a motorway?", "Սրանցից ո՞րն է արգելված ավտոմայրուղում։", "Что из этого запрещено на автомагистрали?"], [["Overtaking", "Վազանցելը", "Обгон"], ["Driving at 100 km/h in a car", "Մեքենայով 100 կմ/ժ վարելը", "Ехать на машине 100 км/ч"], ["Reversing", "Հետընթացը", "Движение задним ходом"]], 2, ["Others approach at 30 metres a second and do not expect a car moving towards them.", "Մյուսները մոտենում են վայրկյանում 30 մետրով և չեն սպասում դեպի իրենց եկող մեքենա։", "Другие приближаются по 30 метров в секунду и не ждут машины навстречу."]),
  ],
  40,
);

const accident = lesson(
  "after-an-accident",
  ["An accident: the first ten minutes", "Պատահար․ առաջին տասը րոպեն", "Авария: первые десять минут"],
  {
    en: ["Protect the place of an accident", "Call for help clearly", "Know what a driver must not do"],
    hy: ["Պաշտպանել պատահարի վայրը", "Հստակ օգնություն կանչել", "Իմանալ, թե ինչ չի կարելի անել վարորդին"],
    ru: ["Обезопасить место аварии", "Понятно вызвать помощь", "Знать, чего водителю делать нельзя"],
  },
  {
    en: `After a collision people are shaking and think badly. A plan learned in advance thinks for them.

## The order

1. **Stop at once.** Hazard lights on, engine off, breathe out.
2. **Protect.** Put on a reflective vest. Place the warning triangle at least **15 m** from the car in a built-up area and **30 m** outside; on a fast road farther.
3. **Look.** Is anyone hurt? Is there smoke, spilled fuel, moving traffic?
4. **Call 112.** Say: where (road, kilometre, direction), what happened, how many people are hurt and how, your name. Do not hang up first.
5. **Help** as far as you can.
6. **Write down** witnesses, and take photographs of the cars, tracks and signs.

## First aid in short

- Do not pull a hurt person out unless fire or traffic threatens: the spine may be damaged.
- Heavy bleeding: press hard on the wound with a cloth and do not let go.
- The person does not react and does not breathe normally: tell 112. The operator will guide you through chest compressions until the ambulance comes.
- Keep them warm and talk calmly.

These lines do not replace a course with an instructor.

## The driver's duties in Armenia

If people are hurt, the driver gives first aid, calls the ambulance and the police, does **not** leave and does not move objects connected with the accident.

If only property is damaged, there is no dispute and the insurance conditions are met, drivers may fill in an agreed statement themselves, photograph the cars and clear the road. Ask your insurer in advance how this is done.

A driver may **not** drink alcohol after an accident before being checked.

~~~sim
safety level=adult
- Your own safety comes first: an injured helper needs help too.
- Never stand between the cars or on the carriageway to telephone.
~~~

~~~sim
sort
Right or wrong after a collision?
# Right | Wrong
- Hazard lights and the triangle = 1
- Leaving because "it is only a scratch" = 2
- Calling 112 and naming the kilometre = 1
- Moving a badly hurt person to the back seat without need = 2
- Photographs from several sides = 1
> Protect, call, help: in this order.
~~~

## Practice

With a friend, act out a call to 112. One is the operator and asks questions, the other answers. Was the place clear within 20 seconds?`,
    hy: `Բախումից հետո մարդիկ դողում են և վատ են մտածում։ Նախապես սովորած ծրագիրը մտածում է նրանց փոխարեն։

## Հերթականությունը

1. **Անմիջապես կանգնի՛ր։** Միացրո՛ւ վթարային լույսերը, անջատի՛ր շարժիչը, խոր շունչ քաշի՛ր։
2. **Պաշտպանի՛ր։** Հագի՛ր լուսանդրադարձ բաճկոնակ։ «Վթարային կանգառ» նշանը դի՛ր մեքենայից առնվազն **15 մ** հեռու՝ բնակավայրում, և **30 մ**՝ դրանից դուրս, արագընթաց ճանապարհին՝ ավելի հեռու։
3. **Նայի՛ր։** Վնասված մարդ կա՞։ Ծուխ, թափված վառելիք, շարժվող մեքենաներ կա՞ն։
4. **Զանգի՛ր 112։** Ասա՛ վայրը (ճանապարհը, կիլոմետրը, ուղղությունը), ինչ է պատահել, քանի վնասված կա և ինչ վիճակում, քո անունը։ Առաջինը մի՛ անջատիր։
5. **Օգնի՛ր**, որքան կարող ես։
6. **Գրանցի՛ր** վկաներին, լուսանկարի՛ր մեքենաները, հետքերն ու նշանները։

## Առաջին օգնությունը՝ կարճ

- Վնասվածին մի՛ հանիր մեքենայից, եթե կրակ կամ երթևեկություն չի սպառնում․ ողնաշարը կարող է վնասված լինել։
- Ուժեղ արյունահոսության դեպքում վերքը կտորով ամուր սեղմի՛ր և մի՛ թող։
- Մարդը չի արձագանքում և բնականոն չի շնչում․ ասա՛ այդ մասին 112-ին։ Օպերատորը կուղղորդի քեզ կրծքավանդակի սեղմումների ժամանակ, մինչև շտապօգնությունը գա։
- Տա՛ք պահիր նրան և հանգիստ խոսի՛ր հետը։

Այս տողերը չեն փոխարինում հրահանգչի հետ անցկացվող դասընթացին։

## Վարորդի պարտականությունները Հայաստանում

Եթե վնասված մարդիկ կան, վարորդն առաջին օգնություն է ցույց տալիս, կանչում շտապօգնություն և ոստիկանություն, **չի** հեռանում և չի տեղաշարժում պատահարի հետ կապված իրերը։

Եթե վնասվել է միայն գույքը, վեճ չկա, և ապահովագրության պայմանները բավարարված են, վարորդները կարող են իրենք լրացնել համաձայնեցված հայտարարագիրը, լուսանկարել մեքենաները և ազատել ճանապարհը։ Նախապես հարցրո՛ւ ապահովագրողին, թե ինչպես է դա արվում։

Պատահարից հետո, մինչև ստուգվելը, վարորդին ալկոհոլ խմել **արգելված** է։

~~~sim
safety level=adult
- Նախ քո անվտանգությունը․ վնասված օգնողին էլ է օգնություն պետք։
- Հեռախոսով խոսելու համար երբեք մի՛ կանգնիր մեքենաների արանքում կամ երթևեկելի մասում։
~~~

~~~sim
sort
Բախումից հետո ճի՞շտ է, թե՞ սխալ։
# Ճիշտ է | Սխալ է
- Վթարային լույսեր և նշան = 1
- Հեռանալ, որովհետև «ընդամենը քերծվածք է» = 2
- Զանգել 112 և ասել կիլոմետրը = 1
- Ծանր վնասվածին առանց անհրաժեշտության տեղափոխել հետևի նստատեղ = 2
- Լուսանկարել մի քանի կողմից = 1
> Պաշտպանել, կանչել, օգնել՝ հենց այս հերթականությամբ։
~~~

## Առաջադրանք

Ընկերոջդ հետ խաղարկի՛ր 112 զանգը։ Մեկն օպերատորն է և հարցեր է տալիս, մյուսը պատասխանում է։ 20 վայրկյանում վայրը պա՞րզ դարձավ։`,
    ru: `После столкновения людей трясёт, и думают они плохо. План, выученный заранее, думает за них.

## Порядок

1. **Сразу остановись.** Аварийка, двигатель выключен, выдохни.
2. **Обезопась.** Надень световозвращающий жилет. Поставь знак аварийной остановки не ближе **15 м** от машины в населённом пункте и **30 м** вне его, на скоростной дороге дальше.
3. **Осмотрись.** Есть ли раненые? Дым, разлитое топливо, движущиеся машины?
4. **Звони 112.** Скажи: где (дорога, километр, направление), что случилось, сколько пострадавших и в каком состоянии, своё имя. Не клади трубку первым.
5. **Помоги**, насколько можешь.
6. **Запиши** свидетелей, сфотографируй машины, следы и знаки.

## Первая помощь коротко

- Не вытаскивай пострадавшего, если не угрожает огонь или движение: может быть повреждён позвоночник.
- Сильное кровотечение: крепко прижми рану тканью и не отпускай.
- Человек не реагирует и не дышит нормально: скажи об этом 112. Оператор подскажет, как делать надавливания на грудную клетку до приезда скорой.
- Согрей его и говори спокойно.

Эти строки не заменяют курса с инструктором.

## Обязанности водителя в Армении

Если пострадали люди, водитель оказывает первую помощь, вызывает скорую и полицию, **не** уезжает и не трогает предметы, связанные с аварией.

Если повреждено только имущество, спора нет и условия страхования соблюдены, водители могут сами заполнить согласованное заявление, сфотографировать машины и освободить дорогу. Заранее спроси у страховщика, как это делается.

После аварии и до проверки водителю **запрещено** пить алкоголь.

~~~sim
safety level=adult
- Сначала твоя безопасность: раненому помощнику самому нужна помощь.
- Никогда не стой между машинами или на проезжей части, чтобы поговорить по телефону.
~~~

~~~sim
sort
Верно или неверно после столкновения?
# Верно | Неверно
- Аварийка и знак = 1
- Уехать, потому что «всего царапина» = 2
- Позвонить 112 и назвать километр = 1
- Без нужды перенести тяжело раненного на заднее сиденье = 2
- Снимки с нескольких сторон = 1
> Обезопасить, вызвать, помочь: именно в таком порядке.
~~~

## Задание

Разыграй с другом звонок в 112. Один оператор и задаёт вопросы, другой отвечает. Стало ли место понятным за 20 секунд?`,
  },
  [
    ask(["At least how far from the car must the warning triangle stand outside a built-up area?", "Բնակավայրից դուրս մեքենայից առնվազն ո՞ր հեռավորության վրա պետք է դնել վթարային կանգառի նշանը։", "На каком расстоянии от машины, не меньше, ставят знак аварийной остановки вне населённого пункта?"], [["3 m", "3 մ", "3 м"], ["10 m", "10 մ", "10 м"], ["30 m", "30 մ", "30 м"]], 2, ["In a built-up area at least 15 m; on a fast road put it farther.", "Բնակավայրում՝ առնվազն 15 մ, արագընթաց ճանապարհին դի՛ր ավելի հեռու։", "В населённом пункте не меньше 15 м; на скоростной дороге ставь дальше."]),
    ask(["What must you tell 112 first of all?", "Ամենից առաջ ի՞նչ պետք է ասել 112-ին։", "Что прежде всего нужно сказать 112?"], [["Where it happened", "Որտեղ է պատահել", "Где это случилось"], ["Who is guilty", "Ով է մեղավոր", "Кто виноват"], ["The make of the cars", "Մեքենաների մակնիշը", "Марки машин"]], 0, ["Even if the call breaks off, help will know where to go.", "Նույնիսկ եթե կապն ընդհատվի, օգնությունը կիմանա՝ ուր գնալ։", "Даже если связь прервётся, помощь будет знать, куда ехать."]),
    ask(["A person sits in a crashed car, conscious, with neck pain. There is no fire or other danger. What do you do?", "Մարդը վթարված մեքենայում է, գիտակցությունը տեղն է, վիզը ցավում է։ Կրակ կամ այլ վտանգ չկա։ Ի՞նչ ես անում։", "Человек сидит в разбитой машине, в сознании, болит шея. Огня и другой опасности нет. Что делать?"], [["Pull them out quickly", "Արագ դուրս եմ քաշում", "Быстро вытащить"], ["Do not move them, call 112 and stay beside them", "Չեմ տեղաշարժում, զանգում եմ 112 և մնում կողքին", "Не двигать, позвонить 112 и быть рядом"], ["Ask them to turn the head", "Խնդրում եմ գլուխը շրջել", "Попросить повернуть голову"]], 1, ["Moving someone with a damaged spine can make the injury worse.", "Վնասված ողնաշարով մարդուն շարժելը կարող է վատացնել վիճակը։", "Движение при повреждённом позвоночнике может ухудшить травму."]),
    ask(["What is a driver forbidden to do after an accident, before being checked?", "Պատահարից հետո, մինչև ստուգվելը, ի՞նչն է արգելված վարորդին։", "Что запрещено водителю после аварии до проверки?"], [["To photograph the cars", "Լուսանկարել մեքենաները", "Фотографировать машины"], ["To call the family", "Զանգել ընտանիքին", "Звонить семье"], ["To switch on the hazard lights", "Միացնել վթարային լույսերը", "Включать аварийку"], ["To drink alcohol", "Ալկոհոլ խմել", "Пить алкоголь"]], 3, ["Otherwise it cannot be established whether the driver was sober at the wheel.", "Այլապես հնարավոր չէ պարզել՝ վարորդը ղեկին սթա՞փ էր։", "Иначе нельзя установить, был ли водитель трезв за рулём."]),
  ],
  40,
);

const fit = lesson(
  "fit-to-drive",
  ["Ready to drive: papers, body and head", "Պատրաստ՝ վարելու․ թղթեր, մարմին, գլուխ", "Готов к рулю: документы, тело, голова"],
  {
    en: ["List what a driver carries", "Explain why alcohol and driving never mix", "Refuse a ride with an unfit driver"],
    hy: ["Թվարկել, թե ինչ պետք է ունենա վարորդը", "Բացատրել, թե ինչու ալկոհոլն ու ղեկը անհամատեղելի են", "Մերժել վարելու անպատրաստ վարորդին"],
    ru: ["Перечислять, что нужно иметь водителю", "Объяснять, почему алкоголь и руль несовместимы", "Отказываться ехать с неготовым водителем"],
  },
  {
    en: `## Papers

In Armenia the driver has a **driving licence** and the **vehicle registration certificate**, on plastic or in the state digital form, and the car must have compulsory motor insurance (APPA). In Russia it is similar: licence, registration certificate and a compulsory insurance policy (OSAGO), which may be electronic.

**From what age?** In both countries a car (category B) may be driven alone from **18**. In Armenia one can become a candidate driver from 17, and practise on roads only with an instructor.

**Points.** Since May 2025 each Armenian driver has 13 points a year. Violations take points away. Lose them all and you lose the right to drive for six months.

## Body

- **Alcohol.** It lengthens reaction, narrows vision and, worst of all, adds confidence. Driving when not sober is forbidden in both countries and costs the licence. The only amount that is easy to remember is **zero**. Coffee, a shower or fresh air do not sober you up; only time does, often until the next day.
- **Drugs and medicines.** Drugs are forbidden. Some ordinary medicines cause sleepiness: read the leaflet and ask the doctor.
- **Sleep.** Heavy eyelids, missed signs, drifting in the lane: stop and sleep for 15–20 minutes, or change drivers.

## Head

The phone only hands-free, and better not at all: a conversation takes attention even when the hands are free. Everybody wears a belt, in the back too. Set the navigator before you start. Anger is a bad driver: two minutes standing are cheaper.

## A passenger's right

You are 17 and the driver who should take you home has been drinking. You are allowed to say **no**: "I'm not going. Let's call a taxi." Call your parents: a good family will thank you for the call, at any hour.

~~~sim
safety level=ask
- Never get into a car with a driver who has been drinking, not even "for two streets".
- Do not take a car without a licence, not even in a village or a field: the danger is the same.
~~~

~~~sim
sort
Fit to drive?
# Fit | Not fit
- Slept eight hours, feels well = 1
- "Only one glass" = 2
- Took a medicine that causes sleepiness = 2
- Has not slept all night = 2
- Has set the navigator and put on the belt = 1
> If you doubt, the answer is no.
~~~

## Practice

Write with your family a "ride home" agreement: whom you call, at what hour, and that there will be no questions until the morning.`,
    hy: `## Թղթեր

Հայաստանում վարորդն ունի **վարորդական իրավունքի վկայական** և մեքենայի **հաշվառման վկայագիր**՝ պլաստիկ կամ պետական թվային տարբերակով, իսկ մեքենան պետք է ունենա պարտադիր ապահովագրություն (ԱՊՊԱ)։ Ռուսաստանում նման է՝ վարորդական իրավունք, հաշվառման վկայական և պարտադիր ապահովագրության պոլիս, որը կարող է էլեկտրոնային լինել։

**Քանի՞ տարեկանից։** Երկու երկրում էլ մեքենա (B կարգ) ինքնուրույն կարելի է վարել **18**-ից։ Հայաստանում վարորդի թեկնածու կարելի է դառնալ 17-ից և ճանապարհին վարժվել միայն հրահանգչի հետ։

**Միավորներ։** 2025 թվականի մայիսից Հայաստանի յուրաքանչյուր վարորդ տարեկան 13 միավոր ունի։ Խախտումները միավոր են հանում։ Եթե բոլորը կորցնես, վեց ամսով զրկվում ես վարելու իրավունքից։

## Մարմին

- **Ալկոհոլ։** Այն երկարացնում է արձագանքը, նեղացնում տեսադաշտը և, որ ամենավատն է, ինքնավստահություն է ավելացնում։ Ոչ սթափ վարելն արգելված է երկու երկրում էլ և կարող է զրկել իրավունքից։ Հեշտ հիշվող միակ չափը **զրոն** է։ Սուրճը, ցնցուղը և մաքուր օդը չեն սթափեցնում․ սթափեցնում է միայն ժամանակը, հաճախ՝ մինչև հաջորդ օրը։
- **Թմրանյութ և դեղեր։** Թմրանյութն արգելված է։ Որոշ սովորական դեղեր քնկոտություն են առաջացնում․ կարդա՛ թերթիկը և հարցրո՛ւ բժշկին։
- **Քուն։** Ծանրացող կոպեր, բաց թողած նշաններ, գոտում տատանվող մեքենա․ կանգնի՛ր և քնի՛ր 15–20 րոպե կամ փոխե՛ք վարորդին։

## Գլուխ

Հեռախոսը՝ միայն առանց ձեռքի, իսկ ավելի լավ է՝ ընդհանրապես ոչ․ զրույցն ուշադրություն է խլում, նույնիսկ եթե ձեռքերն ազատ են։ Ամրագոտի կապում են բոլորը, նաև հետևում։ Նավիգատորը միացրո՛ւ ճանապարհ ընկնելուց առաջ։ Բարկությունը վատ վարորդ է․ երկու րոպե կանգնելն ավելի էժան է։

## Ուղևորի իրավունքը

17 տարեկան ես, իսկ վարորդը, որը քեզ պետք է տուն տանի, խմել է։ Իրավունք ունես ասելու **ոչ**․ «Ես չեմ գալիս։ Եկե՛ք տաքսի կանչենք»։ Զանգի՛ր ծնողներիդ․ լավ ընտանիքը շնորհակալ կլինի զանգի համար՝ ցանկացած ժամի։

~~~sim
safety level=ask
- Երբեք մի՛ նստիր խմած վարորդի մեքենան, նույնիսկ «երկու փողոցի համար»։
- Առանց իրավունքի մեքենա մի՛ վարիր, նույնիսկ գյուղում կամ դաշտում․ վտանգը նույնն է։
~~~

~~~sim
sort
Պատրա՞ստ է վարելու։
# Պատրաստ է | Պատրաստ չէ
- Քնել է ութ ժամ, իրեն լավ է զգում = 1
- «Ընդամենը մեկ բաժակ» = 2
- Ընդունել է քնկոտություն առաջացնող դեղ = 2
- Ամբողջ գիշեր չի քնել = 2
- Միացրել է նավիգատորը և կապել ամրագոտին = 1
> Եթե կասկածում ես, պատասխանը «ոչ» է։
~~~

## Առաջադրանք

Ընտանիքիդ հետ գրե՛ք «տունդարձի» պայմանագիր՝ ում ես զանգում, որ ժամին, և որ մինչև առավոտ հարցեր չեն լինի։`,
    ru: `## Документы

В Армении у водителя есть **водительское удостоверение** и **свидетельство о регистрации** машины, в виде карты или в государственной цифровой форме, а машина должна быть застрахована (обязательное страхование АППА). В России похоже: права, свидетельство о регистрации и полис ОСАГО, который может быть электронным.

**Со скольких лет?** В обеих странах самостоятельно водить машину (категория B) можно с **18**. В Армении кандидатом в водители можно стать с 17 и ездить по дорогам только с инструктором.

**Баллы.** С мая 2025 года у каждого водителя Армении 13 баллов в год. Нарушения их отнимают. Потерял все, лишился права управления на шесть месяцев.

## Тело

- **Алкоголь.** Он удлиняет реакцию, сужает поле зрения и, что хуже всего, добавляет уверенности. Водить нетрезвым запрещено в обеих странах, за это лишают прав. Единственное количество, которое легко запомнить, это **ноль**. Кофе, душ и свежий воздух не отрезвляют; отрезвляет только время, часто до следующего дня.
- **Наркотики и лекарства.** Наркотики запрещены. Некоторые обычные лекарства вызывают сонливость: прочитай вкладыш и спроси врача.
- **Сон.** Тяжёлые веки, пропущенные знаки, машина гуляет по полосе: остановись и поспи 15–20 минут или смените водителя.

## Голова

Телефон только без рук, а лучше никакого: разговор забирает внимание, даже когда руки свободны. Пристёгиваются все, и сзади тоже. Навигатор настрой до выезда. Злость плохой водитель: две минуты постоять дешевле.

## Право пассажира

Тебе 17, а водитель, который должен отвезти тебя домой, выпил. Ты имеешь право сказать **нет**: «Я не поеду. Давайте вызовем такси». Позвони родителям: хорошая семья поблагодарит за звонок в любой час.

~~~sim
safety level=ask
- Никогда не садись в машину к выпившему водителю, даже «на две улицы».
- Не садись за руль без прав, даже в деревне или в поле: опасность та же.
~~~

~~~sim
sort
Готов ли он вести?
# Готов | Не готов
- Спал восемь часов, чувствует себя хорошо = 1
- «Всего один бокал» = 2
- Принял лекарство, вызывающее сонливость = 2
- Не спал всю ночь = 2
- Настроил навигатор и пристегнулся = 1
> Если сомневаешься, ответ «нет».
~~~

## Задание

Составьте с семьёй договор «дорога домой»: кому ты звонишь, в котором часу и что до утра вопросов не будет.`,
  },
  [
    ask(["What makes a person sober after drinking?", "Ի՞նչն է մարդուն սթափեցնում խմելուց հետո։", "Что отрезвляет человека после алкоголя?"], [["Strong coffee", "Թունդ սուրճը", "Крепкий кофе"], ["Only time", "Միայն ժամանակը", "Только время"], ["A cold shower", "Սառը ցնցուղը", "Холодный душ"]], 1, ["The liver works at its own pace; coffee only makes a drunk person less sleepy.", "Լյարդն աշխատում է իր արագությամբ, իսկ սուրճը միայն նվազեցնում է քնկոտությունը։", "Печень работает в своём темпе; кофе лишь снимает сонливость."]),
    ask(["From what age may one drive a passenger car alone in Armenia and in Russia?", "Քանի՞ տարեկանից կարելի է Հայաստանում և Ռուսաստանում ինքնուրույն մարդատար մեքենա վարել։", "Со скольких лет в Армении и России можно самостоятельно водить легковой автомобиль?"], [["16", "16", "16"], ["21", "21", "21"], ["18", "18", "18"]], 2, ["Category B is given for driving alone from 18 in both countries.", "Երկու երկրում էլ B կարգով ինքնուրույն վարում են 18-ից։", "В обеих странах с категорией B самостоятельно ездят с 18."]),
    ask(["The driver's eyes close and the car drifts in its lane. What really helps?", "Վարորդի աչքերը փակվում են, մեքենան տատանվում է գոտում։ Ի՞նչն է իսկապես օգնում։", "У водителя слипаются глаза, машину водит по полосе. Что действительно поможет?"], [["Stopping to sleep or changing the driver", "Կանգնել և քնել կամ փոխել վարորդին", "Остановиться и поспать или сменить водителя"], ["Loud music", "Բարձր երաժշտությունը", "Громкая музыка"], ["Driving faster to arrive sooner", "Ավելի արագ վարելը, որ շուտ հասնի", "Ехать быстрее, чтобы скорее добраться"]], 0, ["A tired brain can fall asleep for seconds without noticing it.", "Հոգնած ուղեղը կարող է մի քանի վայրկյան քնել՝ առանց դա նկատելու։", "Усталый мозг может заснуть на секунды, не заметив этого."]),
    ask(["The friend who should drive you home has drunk 'only one glass'. What do you do?", "Ընկերը, որը քեզ պետք է տուն տանի, «ընդամենը մեկ բաժակ» է խմել։ Ի՞նչ ես անում։", "Друг, который должен отвезти тебя домой, выпил «всего один бокал». Что делать?"], [["Go, but fasten the belt", "Գնում եմ, բայց կապում եմ ամրագոտին", "Ехать, но пристегнуться"], ["Drive myself without a licence", "Ինքս եմ վարում՝ առանց իրավունքի", "Сесть за руль без прав"], ["Ask to go slowly", "Խնդրում եմ դանդաղ վարել", "Попросить ехать медленно"], ["Refuse and call my parents or a taxi", "Հրաժարվում եմ և զանգում ծնողներիս կամ տաքսի", "Отказаться и позвонить родителям или в такси"]], 3, ["Refuse for both of you: help the friend not to drive either.", "Մերժի՛ր երկուսիդ փոխարեն․ օգնի՛ր, որ ընկերդ էլ ղեկին չնստի։", "Откажись за двоих: помоги и другу не садиться за руль."]),
  ],
  40,
);

const theory = lesson(
  "theory-test",
  ["Preparing for the theory test", "Պատրաստվել տեսական քննությանը", "Подготовка к теоретическому экзамену"],
  {
    en: ["Describe the theory tests of Armenia and Russia", "Read a question like an examiner", "Make a study plan"],
    hy: ["Նկարագրել Հայաստանի և Ռուսաստանի տեսական քննությունները", "Հարցը կարդալ քննողի աչքերով", "Կազմել պատրաստվելու պլան"],
    ru: ["Описывать теоретические экзамены Армении и России", "Читать вопрос глазами экзаменатора", "Составлять план подготовки"],
  },
  {
    en: `The theory test does not ask whether you are a good driver. It asks whether you know the common language of the road.

## Two countries, two tests (checked in December 2026)

| | Armenia | Russia |
|---|---|---|
| Questions | 20 on knowledge, after 3 psychological ones | 20, in 4 blocks of 5 |
| Time | 30 minutes | 20 minutes |
| To pass | at least 18 right | no more than 2 mistakes, and for each of them 5 extra questions |
| Language | Armenian, Russian, English, Persian or Arabic | check with the traffic police office |

In Armenia most of the 20 questions are about the traffic rules, and the rest about vehicle faults, the road-safety law and first aid. Conditions change, so before you register look at the official page of the police.

## How to read a question

1. **Read the last line first**: what exactly is being asked? "Must", "may" and "is forbidden" are three different things.
2. **Find who you are** in the situation: which vehicle, which direction.
3. **Go down the ladder**: controller → light → signs → markings → the rule of the right.
4. **Cross out** what is certainly wrong, then choose.
5. Words such as "always", "only" and "never" deserve a second look, but they are not always wrong.

## A plan for six weeks

- **Weeks 1–2:** signs and markings, 15 minutes a day.
- **Weeks 3–4:** right of way. Draw every situation.
- **Week 5:** stopping, overtaking, lights, accident, first aid.
- **Week 6:** full tests with a clock. Keep a notebook of mistakes: for each write the **rule**, not the letter of the answer.

If you learn answers by heart, one changed number in a question defeats you. If you know the reason, it does not.

~~~sim
safety level=care
- Sleep before the test is worth more than a night with tickets.
- Hints by phone or an earpiece are cheating, and on the road nobody will whisper to you.
~~~

~~~sim
sort
Does this way of studying work?
# Works well | Works badly
- Drawing the junction = 1
- Memorising the letters of the answers = 2
- Explaining a rule to someone = 1
- Ten hours on the last night = 2
- Returning to mistakes after some days = 1
> What you can explain, you will remember at the wheel.
~~~

## Practice

Take one of the practice tests of this subject with a clock. Write the rule for each mistake and take the test again in a week.`,
    hy: `Տեսական քննությունը չի հարցնում, թե լավ վարորդ ես արդյոք։ Այն հարցնում է՝ գիտե՞ս ճանապարհի ընդհանուր լեզուն։

## Երկու երկիր, երկու քննություն (ստուգված է 2026 թվականի դեկտեմբերին)

| | Հայաստան | Ռուսաստան |
|---|---|---|
| Հարցեր | գիտելիքի 20 հարց՝ 3 հոգեբանական հարցից հետո | 20 հարց՝ 5-ական հարցով 4 բլոկ |
| Ժամանակ | 30 րոպե | 20 րոպե |
| Հանձնելու համար | առնվազն 18 ճիշտ պատասխան | ոչ ավելի, քան 2 սխալ, և յուրաքանչյուրի համար 5 լրացուցիչ հարց |
| Լեզու | հայերեն, ռուսերեն, անգլերեն, պարսկերեն կամ արաբերեն | ճշտի՛ր ճանապարհային ոստիկանությունում |

Հայաստանում 20 հարցի մեծ մասը երթևեկության կանոնների մասին է, մնացածը՝ մեքենայի անսարքությունների, անվտանգության օրենքի և առաջին օգնության։ Պայմանները փոխվում են, ուստի գրանցվելուց առաջ նայի՛ր ոստիկանության պաշտոնական էջը։

## Ինչպես կարդալ հարցը

1. **Նախ կարդա՛ վերջին տողը**․ կոնկրետ ի՞նչ է հարցվում։ «Պարտավոր է», «կարող է» և «արգելվում է» երեք տարբեր բան են։
2. **Գտի՛ր՝ ով ես դու** այդ իրավիճակում․ ո՞ր մեքենան, ո՞ր ուղղությունը։
3. **Իջի՛ր աստիճաններով**․ կարգավորող → լուսացույց → նշաններ → գծանշում → աջ կողմի կանոն։
4. **Ջնջի՛ր** ակնհայտ սխալները, հետո ընտրի՛ր։
5. «Միշտ», «միայն», «երբեք» բառերը երկրորդ հայացքի են արժանի, բայց միշտ չէ, որ սխալ են։

## Վեցշաբաթյա պլան

- **1–2-րդ շաբաթ․** նշաններ և գծանշում՝ օրական 15 րոպե։
- **3–4-րդ շաբաթ․** անցման հերթականություն։ Նկարի՛ր ամեն իրավիճակ։
- **5-րդ շաբաթ․** կանգառ, վազանց, լույսեր, պատահար, առաջին օգնություն։
- **6-րդ շաբաթ․** ամբողջական թեստեր՝ ժամացույցով։ Պահի՛ր սխալների տետր․ ամեն սխալի համար գրի՛ր **կանոնը**, ոչ թե պատասխանի համարը։

Եթե պատասխաններն անգիր ես անում, հարցի մեջ փոխված մեկ թիվը քեզ կհաղթի։ Եթե պատճառը գիտես՝ ոչ։

~~~sim
safety level=care
- Քննությունից առաջ քունն ավելի արժեքավոր է, քան թեստերով լի գիշերը։
- Հեռախոսով կամ ականջակալով հուշումը խաբեություն է, իսկ ճանապարհին ոչ ոք քեզ չի հուշի։
~~~

~~~sim
sort
Սովորելու այս ձևն աշխատո՞ւմ է։
# Լավ է աշխատում | Վատ է աշխատում
- Նկարել խաչմերուկը = 1
- Անգիր անել պատասխանների համարները = 2
- Կանոնը բացատրել ուրիշին = 1
- Վերջին գիշերը տասը ժամ = 2
- Մի քանի օր անց վերադառնալ սխալներին = 1
> Ինչ կարող ես բացատրել, կհիշես նաև ղեկին։
~~~

## Առաջադրանք

Այս առարկայի փորձնական թեստերից մեկն արա՛ ժամացույցով։ Ամեն սխալի համար գրի՛ր կանոնը և մեկ շաբաթից թեստը կրկնի՛ր։`,
    ru: `Теоретический экзамен не спрашивает, хороший ли ты водитель. Он спрашивает, знаешь ли ты общий язык дороги.

## Две страны, два экзамена (проверено в декабре 2026 года)

| | Армения | Россия |
|---|---|---|
| Вопросы | 20 на знания, после 3 психологических | 20, в 4 блоках по 5 |
| Время | 30 минут | 20 минут |
| Чтобы сдать | не меньше 18 верных | не больше 2 ошибок, и за каждую 5 дополнительных вопросов |
| Язык | армянский, русский, английский, персидский или арабский | уточни в Госавтоинспекции |

В Армении большинство из 20 вопросов о правилах движения, остальные о неисправностях машины, законе о безопасности и первой помощи. Условия меняются, поэтому перед записью открой официальную страницу полиции.

## Как читать вопрос

1. **Сначала прочитай последнюю строку**: о чём именно спрашивают? «Обязан», «может» и «запрещено» это три разные вещи.
2. **Найди себя** в ситуации: какая машина, какое направление.
3. **Спускайся по лестнице**: регулировщик → светофор → знаки → разметка → правило правой руки.
4. **Вычеркни** явно неверное, потом выбирай.
5. Слова «всегда», «только», «никогда» заслуживают второго взгляда, но неверны не всегда.

## План на шесть недель

- **Недели 1–2:** знаки и разметка, 15 минут в день.
- **Недели 3–4:** очерёдность проезда. Рисуй каждую ситуацию.
- **Неделя 5:** остановка, обгон, свет, авария, первая помощь.
- **Неделя 6:** полные тесты с часами. Веди тетрадь ошибок: к каждой пиши **правило**, а не номер ответа.

Если учить ответы наизусть, тебя победит одно изменённое число в вопросе. Если знаешь причину, не победит.

~~~sim
safety level=care
- Сон перед экзаменом ценнее ночи с билетами.
- Подсказки по телефону или в наушник это обман, а на дороге никто не подскажет.
~~~

~~~sim
sort
Работает ли такой способ учиться?
# Работает хорошо | Работает плохо
- Рисовать перекрёсток = 1
- Заучивать номера ответов = 2
- Объяснять правило другому = 1
- Десять часов в последнюю ночь = 2
- Возвращаться к ошибкам через несколько дней = 1
> Что можешь объяснить, то вспомнишь и за рулём.
~~~

## Задание

Пройди один из пробных тестов этого предмета с часами. К каждой ошибке запиши правило и повтори тест через неделю.`,
  },
  [
    ask(["In the Armenian theory test there are 20 knowledge questions. How many mistakes may you make at most?", "Հայաստանի տեսական քննությունում գիտելիքի 20 հարց կա։ Առավելագույնը քանի՞ սխալ կարող ես թույլ տալ։", "В армянском теоретическом экзамене 20 вопросов на знания. Сколько ошибок можно допустить самое большее?"], [["2", "2", "2"], ["5", "5", "5"], ["10", "10", "10"]], 0, ["At least 18 answers must be right (checked in December 2026).", "Առնվազն 18 պատասխան պետք է ճիշտ լինի (ստուգված է 2026 թվականի դեկտեմբերին)։", "Верными должны быть не меньше 18 (проверено в декабре 2026 года)."]),
    ask(["A question describes a working light, a priority sign and a police officer directing traffic. What decides?", "Հարցում կա աշխատող լուսացույց, առավելության նշան և երթևեկությունը կարգավորող ոստիկան։ Ի՞նչն է որոշում։", "В вопросе есть работающий светофор, знак приоритета и регулировщик. Что решает?"], [["The sign", "Նշանը", "Знак"], ["The light", "Լուսացույցը", "Светофор"], ["The officer's signals", "Կարգավորողի ազդանշանները", "Сигналы регулировщика"]], 2, ["The order is controller, light, signs, then the rule of the right.", "Հերթականությունն է՝ կարգավորող, լուսացույց, նշաններ, հետո աջ կողմի կանոն։", "Порядок: регулировщик, светофор, знаки, затем правило правой руки."]),
    ask(["What is the most useful note about a mistake in a practice test?", "Ո՞րն է փորձնական թեստի սխալի մասին ամենաօգտակար գրառումը։", "Какая запись об ошибке в пробном тесте полезнее всего?"], [["The number of the right option", "Ճիշտ տարբերակի համարը", "Номер верного варианта"], ["The rule that decides the question", "Հարցը որոշող կանոնը", "Правило, которое решает вопрос"], ["The time you spent", "Ծախսած ժամանակը", "Потраченное время"]], 1, ["The rule also works when the question is worded differently.", "Կանոնն աշխատում է նաև այն ժամանակ, երբ հարցն այլ կերպ է ձևակերպված։", "Правило работает и тогда, когда вопрос сформулирован иначе."]),
    ask(["A question asks what a driver 'must' do, and one option describes what the driver 'may' do. What does this mean?", "Հարցն այն է, թե ինչ է վարորդը «պարտավոր» անել, իսկ մի տարբերակը նկարագրում է այն, ինչ «կարող է» անել։ Ի՞նչ է սա նշանակում։", "Спрашивают, что водитель «обязан» сделать, а один вариант описывает то, что он «может». Что это значит?"], [["Both words mean the same", "Երկու բառն էլ նույնն են նշանակում", "Оба слова значат одно и то же"], ["The question has no answer", "Հարցը պատասխան չունի", "У вопроса нет ответа"], ["The longest option is right", "Ճիշտն ամենաերկար տարբերակն է", "Верен самый длинный вариант"], ["That option answers a different question", "Այդ տարբերակը մեկ այլ հարցի պատասխան է", "Этот вариант отвечает на другой вопрос"]], 3, ["A duty and a permission are different things in the rules.", "Կանոններում պարտականությունն ու թույլտվությունը տարբեր բաներ են։", "Обязанность и разрешение в правилах не одно и то же."]),
  ],
  35,
);

export const roadGrade11: CourseSeed = {
  ...roadCourseBase,
  grade: 11,
  title: t("Road rules · Grade 11: future driver II", "Երթևեկության կանոններ · 11-րդ դասարան․ ապագա վարորդ II", "Правила дорожного движения · 11 класс: будущий водитель II"),
  description: t(
    "Experimental course. Speed, overtaking, parking, night, winter, motorways, accidents, sober driving and preparing for the theory test. It does not replace a driving school.",
    "Փորձարարական դասընթաց։ Արագություն, վազանց, կայանում, գիշեր, ձմեռ, ավտոմայրուղի, պատահար, սթափ վարում և տեսական քննության պատրաստություն։ Չի փոխարինում ավտոդպրոցին։",
    "Экспериментальный курс. Скорость, обгон, стоянка, ночь, зима, автомагистраль, авария, трезвость за рулём и подготовка к теории. Не заменяет автошколу.",
  ),
  units: [
    {
      title: t("Speed and space", "Արագություն և տարածություն", "Скорость и пространство"),
      summary: t("How far a car needs to stop, when not to overtake, where not to park.", "Որքան է պետք կանգնելու համար, երբ չվազանցել, որտեղ չկայանել։", "Сколько нужно для остановки, когда не обгонять, где не ставить машину."),
      lessons: [speed, overtaking, parking],
    },
    {
      title: t("Hard conditions", "Դժվար պայմաններ", "Трудные условия"),
      summary: t("Night, fog, winter, mountains, motorways and railway crossings.", "Գիշեր, մառախուղ, ձմեռ, լեռներ, ավտոմայրուղի և երկաթուղային գծանց։", "Ночь, туман, зима, горы, автомагистраль и переезд."),
      lessons: [night, winter, motorway],
    },
    {
      title: t("The responsible driver", "Պատասխանատու վարորդը", "Ответственный водитель"),
      summary: t("An accident, a clear head and the theory test.", "Պատահար, սթափ գլուխ և տեսական քննություն։", "Авария, трезвая голова и теоретический экзамен."),
      lessons: [accident, fit, theory],
    },
  ],
};
