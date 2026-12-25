import { lesson, num, order, q, t, type CourseSeed } from "../../types";
import { hikingNotes } from "./notes";

/**
 * Sources, checked 24 December 2026:
 * - Transcaucasian Trail: Dilijan trail notes (79.3 km, +4316 m, red and white blazes, unmarked part), Armenia
 *   route overview (819 km, Gegham mostly without a trail), "Stay safe", FAQ (Arevik and Lake Arpi ask to register)
 * - Aragats: northern summit 4090 m, southern 3879 m, Lake Kari about 3190 m; short season July to September:
 *   summitpost.org, armgeo.am, 4stogo.com. A hiker was killed by lightning on the summit: news.am/en/news/113324
 * - Altitude: CDC Yellow Book, High-Altitude Travel and Altitude Illness (cdc.gov)
 * - Lightning: weather.gov, "Backcountry lightning risk management"
 * - Russia: MChS must be told about difficult routes at least 10 working days ahead (Resolution 252 of 03.03.2017,
 *   MChS order 270 of 29.03.2023; MChS reminder of 07.05.2026)
 * - Alpine distress signal: 6 a minute, pause a minute; reply 3 a minute
 * - Hypothermia: nhs.uk, redcross.org.uk; Resuscitation Council UK first aid guidelines 2025
 */

const routes = lesson(
  "routes-of-armenia",
  ["Where to go: three faces of the Armenian mountains", "Ո՞ւր գնալ․ հայկական լեռների երեք դեմքը", "Куда идти: три лица армянских гор"],
  {
    en: ["Compare Dilijan, Aragats and the Gegham Mountains", "Match a route to season and experience", "Find out the current state of a route"],
    hy: ["Համեմատել Դիլիջանը, Արագածը և Գեղամա լեռները", "Երթուղին ընտրել ըստ եղանակի և փորձի", "Պարզել երթուղու ներկա վիճակը"],
    ru: ["Сравнивать Дилижан, Арагац и Гегамские горы", "Подбирать маршрут под сезон и опыт", "Узнавать нынешнее состояние маршрута"],
  },
  {
    en: `In Armenia an hour or two by car takes you from vineyards to snow. This makes planning interesting: on the same day in May one route is in flower and another is still under two metres of drifts.

## Three examples

| | Dilijan National Park | Aragats, southern summit | Gegham Mountains |
|---|---|---|---|
| Land | forest, monasteries, lakes | high volcano, scree, snow | open volcanic plateau |
| Height | about 1100–2000 m | from Lake Kari (about 3190 m) to 3879 m | mostly above 2500 m |
| Path | red and white marks | faint path, cairns | often **no path at all** |
| Good time | late spring to autumn | July to September | summer |
| Main danger | losing the marks in thick growth | altitude, lightning, fog | remoteness, no shelter |

The Dilijan section of the **Transcaucasian Trail** is about 79 km, usually 4–5 days, with guesthouses on the way. It is easy to divide into day walks. The whole Armenian route, from Lake Arpi to Meghri, is about **819 km**, but only part of it is marked.

The **northern** summit of Aragats (4090 m) is the highest point of the country. It is a serious ascent for experienced people with a guide, not "a bit further" than the southern one.

## From easy to hard

Build a ladder: day walks in the forest → two days in Dilijan → a long day above 3000 m with a guide → remote routes. Each step adds **one** new difficulty: distance, height, a night out or navigation. Never all of them at once.

## Ask before you go

A description written three summers ago may be out of date. Check:

- recent reports and the official trail page;
- the park administration: closures, fire bans, camping rules. Arevik and Lake Arpi national parks near the border ask hikers to **register in advance**;
- the forecast for the height of the summit;
- where the last water, village and phone signal are.

~~~sim
safety level=adult
- Every route in this course is walked with an experienced adult; above 3000 m and off the marks, with a guide.
- Carry identity documents near the border and follow the instructions of the border guards.
~~~

## Practice

1. Choose the best of the three areas for 1 May, 20 July and 10 October and give reasons.
2. Make your own "ladder" of four walks for the next two years.
3. Find a fresh report about one route and compare it with an old description.`,
    hy: `Հայաստանում մեքենայով մեկ-երկու ժամում խաղողի այգիներից հասնում ես ձյունին։ Դրանից պլանավորելն ավելի հետաքրքիր է դառնում․ մայիսի նույն օրը մի երթուղին ծաղկած է, իսկ մյուսը դեռ երկու մետր ձյան տակ է։

## Երեք օրինակ

| | «Դիլիջան» ազգային պարկ | Արագածի հարավային գագաթ | Գեղամա լեռներ |
|---|---|---|---|
| Տեղանքը | անտառ, վանքեր, լճեր | բարձր հրաբուխ, քարացրոն, ձյուն | բաց հրաբխային սարահարթ |
| Բարձրությունը | մոտ 1100–2000 մ | Քարի լճից (մոտ 3190 մ) մինչև 3879 մ | հիմնականում 2500 մ-ից բարձր |
| Արահետը | կարմիր-սպիտակ նշաններ | հազիվ նկատելի արահետ, քարակույտեր | հաճախ **արահետ չկա** |
| Լավ ժամանակը | ուշ գարնանից մինչև աշուն | հուլիսից սեպտեմբեր | ամառ |
| Գլխավոր վտանգը | նշանները կորցնել խիտ բուսականության մեջ | բարձրություն, կայծակ, մառախուղ | հեռավորություն, ապաստանի բացակայություն |

**Անդրկովկասյան արահետի** Դիլիջանի հատվածը մոտ 79 կմ է, սովորաբար 4–5 օր, ճանապարհին հյուրատներ կան։ Այն հեշտ է բաժանել մեկօրյա արշավների։ Ամբողջ հայաստանյան երթուղին՝ Արփի լճից մինչև Մեղրի, մոտ **819 կմ** է, բայց նշագծված է միայն մի մասը։

Արագածի **հյուսիսային** գագաթը (4090 մ) երկրի ամենաբարձր կետն է։ Դա լուրջ վերելք է փորձառու մարդկանց համար՝ ուղեկցորդով, ոչ թե հարավայինից «մի քիչ էլ այն կողմ»։

## Հեշտից դժվար

Աստիճան կառուցի՛ր․ մեկօրյա արշավներ անտառում → երկու օր Դիլիջանում → երկար օր 3000 մետրից բարձր՝ ուղեկցորդի հետ → հեռավոր երթուղիներ։ Ամեն աստիճանն ավելացնում է **մեկ** նոր դժվարություն՝ հեռավորություն, բարձրություն, գիշերակաց կամ կողմնորոշում։ Երբեք ոչ բոլորը միասին։

## Գնալուց առաջ հարցրո՛ւ

Երեք ամառ առաջ գրված նկարագրությունը կարող է հնացած լինել։ Ստուգի՛ր․

- թարմ պատմությունները և արահետի պաշտոնական էջը,
- պարկի վարչակազմից՝ փակ հատվածները, խարույկի արգելքները, վրանի կանոնները։ Սահմանամերձ «Արևիկ» և «Արփի լիճ» ազգային պարկերը խնդրում են **նախապես գրանցվել**,
- գագաթի բարձրության եղանակի տեսությունը,
- որտեղ են վերջին ջուրը, գյուղը և հեռախոսային կապը։

~~~sim
safety level=adult
- Այս դասընթացի բոլոր երթուղիներն անցնում են փորձառու մեծահասակի հետ, իսկ 3000 մետրից բարձր և չնշագծված տեղերում՝ ուղեկցորդով։
- Սահմանի մոտ քեզ հետ անձը հաստատող փաստաթուղթ ունեցի՛ր և կատարի՛ր սահմանապահների ցուցումները։
~~~

## Առաջադրանքներ

1. Երեք վայրերից ընտրի՛ր լավագույնը մայիսի 1-ի, հուլիսի 20-ի և հոկտեմբերի 10-ի համար և հիմնավորի՛ր։
2. Կազմի՛ր քո «աստիճանը»՝ չորս արշավ առաջիկա երկու տարվա համար։
3. Գտի՛ր որևէ երթուղու մասին թարմ պատմություն և համեմատի՛ր հին նկարագրության հետ։`,
    ru: `В Армении за час-другой на машине попадаешь из виноградников в снег. От этого планировать интереснее: в один и тот же майский день один маршрут цветёт, а другой ещё лежит под двухметровыми сугробами.

## Три примера

| | Нацпарк «Дилижан» | Арагац, южная вершина | Гегамские горы |
|---|---|---|---|
| Местность | лес, монастыри, озёра | высокий вулкан, осыпи, снег | открытое вулканическое плато |
| Высота | около 1100–2000 м | от озера Кари (около 3190 м) до 3879 м | в основном выше 2500 м |
| Тропа | красно-белые метки | слабая тропа, туры | часто **тропы нет совсем** |
| Хорошее время | конец весны — осень | июль — сентябрь | лето |
| Главная опасность | потерять метки в зарослях | высота, молнии, туман | удалённость, негде укрыться |

Дилижанский участок **Транскавказской тропы** — около 79 км, обычно 4–5 дней, по пути есть гостевые дома. Его легко разбить на однодневные походы. Весь армянский маршрут от озера Арпи до Мегри — около **819 км**, но размечена только часть.

**Северная** вершина Арагаца (4090 м) — высшая точка страны. Это серьёзное восхождение для опытных людей с проводником, а не «чуть дальше» южной.

## От лёгкого к трудному

Построй лестницу: однодневные походы в лесу → два дня в Дилижане → длинный день выше 3000 м с проводником → удалённые маршруты. Каждая ступень добавляет **одну** новую трудность: расстояние, высоту, ночёвку или навигацию. Никогда не всё сразу.

## Спроси до выхода

Описание трёхлетней давности могло устареть. Проверь:

- свежие отчёты и официальную страницу тропы;
- у администрации парка: закрытые участки, запреты на костры, правила ночёвки. Приграничные нацпарки «Аревик» и «Озеро Арпи» просят **зарегистрироваться заранее**;
- прогноз для высоты вершины;
- где последняя вода, село и связь.

~~~sim
safety level=adult
- Все маршруты этого курса проходят с опытным взрослым, а выше 3000 м и вне разметки — с проводником.
- Рядом с границей имей при себе документы и выполняй указания пограничников.
~~~

## Задания

1. Выбери лучший из трёх районов для 1 мая, 20 июля и 10 октября и обоснуй.
2. Составь свою «лестницу» из четырёх походов на ближайшие два года.
3. Найди свежий отчёт об одном маршруте и сравни со старым описанием.`,
  },
  [
    q(t("A group that has only done forest day walks wants a harder trip. Which next step is wisest?", "Խումբը միայն անտառային մեկօրյա արշավներ է արել և ուզում է ավելի դժվարը։ Ո՞ր հաջորդ քայլն է ամենախելամիտը։", "Группа ходила только в лес на один день и хочет чего-то труднее. Какой следующий шаг разумнее?"), [t("The northern summit of Aragats", "Արագածի հյուսիսային գագաթը", "Северная вершина Арагаца"), t("A week in the Gegham Mountains", "Մեկ շաբաթ Գեղամա լեռներում", "Неделя в Гегамских горах"), t("Two marked days in Dilijan with a night in a guesthouse", "Երկու օր Դիլիջանի նշագծված արահետով՝ գիշերելով հյուրատանը", "Два дня по размеченной тропе в Дилижане с ночёвкой в гостевом доме"), t("The whole 819 km route", "Ամբողջ 819 կմ երթուղին", "Весь маршрут в 819 км")], 2, t("It adds one new difficulty, a second day, and keeps the marks and a roof.", "Այն ավելացնում է մեկ նոր դժվարություն՝ երկրորդ օրը, իսկ նշաններն ու տանիքը մնում են։", "Добавляется одна новая трудность, второй день, а метки и крыша остаются.")),
    q(t("Why is early May a poor time for Aragats?", "Ինչո՞ւ մայիսի սկիզբը վատ ժամանակ է Արագածի համար։", "Почему начало мая — плохое время для Арагаца?"), [t("Deep snow still lies high on the mountain", "Լեռան վերևում դեռ խոր ձյուն կա", "Наверху ещё лежит глубокий снег"), t("It is too hot", "Շատ շոգ է", "Слишком жарко"), t("The mountain is closed by law in May", "Մայիսին լեռն օրենքով փակ է", "В мае гора закрыта по закону")], 0, t("The usual hiking season there is short, about July to September.", "Այնտեղ արշավների սովորական շրջանը կարճ է՝ մոտավորապես հուլիսից սեպտեմբեր։", "Обычный сезон там короткий — примерно июль–сентябрь.")),
    q(t("What makes the Gegham Mountains hard even in good weather?", "Ի՞նչն է Գեղամա լեռները դժվար դարձնում նույնիսկ լավ եղանակին։", "Чем трудны Гегамские горы даже в хорошую погоду?"), [t("Thick forest", "Խիտ անտառը", "Густой лес"), t("They are remote and often have no path", "Հեռու են, և հաճախ արահետ չկա", "Они удалены, и часто нет тропы"), t("Crowds of hikers", "Արշավականների բազմությունը", "Толпы туристов")], 1, t("You navigate yourself, and help or shelter may be many hours away.", "Պետք է ինքնուրույն կողմնորոշվել, իսկ օգնությունը կամ ապաստանը կարող է շատ ժամերով հեռու լինել։", "Ориентироваться надо самому, а помощь и укрытие могут быть за много часов пути.")),
    q(t("Which source is most useful the day before a hike?", "Ո՞ր աղբյուրն է ամենաօգտակարն արշավի նախորդ օրը։", "Какой источник полезнее всего накануне похода?"), [t("A guidebook from ten years ago", "Տասը տարվա վաղեմության ուղեցույց", "Путеводитель десятилетней давности"), t("A film about the mountains", "Լեռների մասին ֆիլմ", "Фильм о горах"), t("A postcard", "Բացիկ", "Открытка"), t("The park administration and a fresh report", "Պարկի վարչակազմը և թարմ պատմությունը", "Администрация парка и свежий отчёт")], 3, t("Closures, snow, fallen trees and water change every season.", "Փակ հատվածները, ձյունը, ընկած ծառերն ու ջուրը փոխվում են ամեն սեզոն։", "Закрытия, снег, упавшие деревья и вода меняются каждый сезон.")),
  ],
);

const plan = lesson(
  "route-plan",
  ["The route plan", "Երթուղու պլանը", "План маршрута"],
  {
    en: ["Write a route card", "Choose escape routes and a turn-round time", "Know whom to inform in Armenia and in Russia"],
    hy: ["Լրացնել երթուղու քարտը", "Ընտրել պահեստային ճանապարհներ և հետ դառնալու ժամ", "Իմանալ, թե ում տեղեկացնել Հայաստանում և Ռուսաստանում"],
    ru: ["Составлять маршрутную карточку", "Выбирать запасные выходы и время поворота", "Знать, кого уведомлять в Армении и в России"],
  },
  {
    en: `A plan is not a promise to reach the summit. It is a set of decisions taken while you are warm, rested and thinking clearly.

## The route card

Divide the route into **legs** between points you cannot miss: a bridge, a lake, a pass.

| Leg | Distance | Climb | Time | Leave the route by |
|---|---|---|---|---|
| Lake → saddle | 3 km | 450 m | 2 h | back to the lake |
| Saddle → summit | 1 km | 240 m | 1 h | back to the saddle |
| Summit → lake | 4 km | descent | 2 h | – |

Time by Naismith's rule: 1 h for 5 km plus 1 h for 600 m of climb, then multiplied by 1.5 for a school group. Above 3000 m people walk slower still, so add more.

## Work backwards

Start from the danger. Storms are likely after noon, so the summit must be **behind** you by 12:00. The climb takes 3 hours and one hour is kept in reserve. So you leave at **8:00** at the latest. The **turn-round time**, 11:30, is written on the card, and everybody has heard it.

## Three questions for every leg

1. What is the worst that can happen here?
2. How will we notice it early?
3. Where do we go if it happens?

If a leg has no way out except the end (a long ridge, a canyon), you enter it only in stable weather and with time to spare.

## Who should know

- **At home**: the card, the list of people with phones, and the hour after which they must call 112. Leave one or two hours between your planned return and that hour, so that a small delay does not start a search.
- **In Armenia**: the national park, and the guesthouse or the last village.
- **In Russia**: groups on difficult routes (mountains, water, caves, remote areas) must tell the Ministry of Emergency Situations (MChS) **at least 10 working days** before the start, for example through its website, and report when they have finished. Ordinary walks and excursions do not need this.

~~~sim
safety level=care
- When you are back, tell everybody who was waiting. Rescuers have gone out at night to look for groups that were asleep at home.
~~~

## Practice

1. Make a route card for a real 10 km route near you.
2. Sunset is at 19:00, the route takes 6 hours, and you want 2 hours in reserve. When is the latest start?
3. Ask the three questions about each leg of your route.`,
    hy: `Պլանը գագաթին հասնելու խոստում չէ։ Դա որոշումների հավաքածու է, որոնք կայացրել ես, երբ տաք էր, հանգստացած էիր և պարզ էիր մտածում։

## Երթուղու քարտը

Երթուղին բաժանի՛ր **հատվածների** այնպիսի կետերի միջև, որոնք անհնար է չնկատել՝ կամուրջ, լիճ, լեռնանցք։

| Հատվածը | Հեռավորություն | Վերելք | Ժամանակ | Ինչպես դուրս գալ |
|---|---|---|---|---|
| Լիճ → թամբոց | 3 կմ | 450 մ | 2 ժ | հետ դեպի լիճ |
| Թամբոց → գագաթ | 1 կմ | 240 մ | 1 ժ | հետ դեպի թամբոց |
| Գագաթ → լիճ | 4 կմ | վայրէջք | 2 ժ | – |

Ժամանակը՝ Նեյսմիթի կանոնով․ 1 ժամ 5 կմ-ի և 1 ժամ 600 մ վերելքի համար, հետո դպրոցական խմբի դեպքում բազմապատկած 1,5-ով։ 3000 մետրից բարձր ավելի դանդաղ են քայլում, այնպես որ էլի ժամանակ ավելացրո՛ւ։

## Հաշվի՛ր վերջից

Սկսի՛ր վտանգից։ Կեսօրից հետո ամպրոպ է հավանական, ուրեմն մինչև 12:00-ն գագաթն արդեն պետք է **հետևում** լինի։ Վերելքը տևում է 3 ժամ, մեկ ժամ էլ պահուստ է։ Ուրեմն ամենաուշը դուրս ես գալիս **8:00**-ին։ **Հետ դառնալու ժամը**՝ 11:30, գրված է քարտի վրա, և բոլորը լսել են այն։

## Երեք հարց ամեն հատվածի համար

1. Ամենավատն ի՞նչ կարող է այստեղ պատահել։
2. Ինչպե՞ս դա շուտ կնկատենք։
3. Ո՞ւր կգնանք, եթե պատահի։

Եթե հատվածից դուրս գալու ուրիշ ճանապարհ չկա, բացի վերջից (երկար լեռնաշղթա, կիրճ), այնտեղ մտնում ես միայն կայուն եղանակին և ժամանակի պաշարով։

## Ով պետք է իմանա

- **Տանը**՝ քարտը, մարդկանց ցուցակը հեռախոսներով և այն ժամը, որից հետո պետք է զանգեն 112։ Պլանավորված վերադարձի և այդ ժամի միջև թո՛ղ մեկ-երկու ժամ, որ փոքր ուշացման պատճառով որոնում չսկսվի։
- **Հայաստանում**՝ ազգային պարկը և հյուրատունը կամ վերջին գյուղը։
- **Ռուսաստանում**՝ դժվար երթուղիների (լեռներ, ջուր, քարանձավներ, հեռավոր վայրեր) խմբերը պարտավոր են մեկնարկից **առնվազն 10 աշխատանքային օր առաջ** տեղեկացնել Արտակարգ իրավիճակների նախարարությանը (МЧС), օրինակ՝ նրա կայքով, և հայտնել, երբ ավարտել են։ Սովորական զբոսանքների և էքսկուրսիաների դեպքում դա պետք չէ։

~~~sim
safety level=care
- Վերադառնալուն պես հայտնի՛ր բոլոր սպասողներին։ Եղել է, որ փրկարարները գիշերով փնտրել են խմբի, որն արդեն տանը քնած էր։
~~~

## Առաջադրանքներ

1. Մոտակա իրական 10 կմ երթուղու համար լրացրո՛ւ երթուղու քարտը։
2. Մայրամուտը 19:00-ին է, երթուղին տևում է 6 ժամ, և ուզում ես 2 ժամ պահուստ ունենալ։ Ամենաուշը ե՞րբ պետք է դուրս գալ։
3. Երթուղուդ ամեն հատվածի համար տո՛ւր երեք հարցը։`,
    ru: `План — это не обещание дойти до вершины. Это набор решений, принятых, пока ты в тепле, отдохнул и ясно соображаешь.

## Маршрутная карточка

Раздели маршрут на **участки** между точками, которые невозможно пропустить: мост, озеро, перевал.

| Участок | Расстояние | Подъём | Время | Как сойти с маршрута |
|---|---|---|---|---|
| Озеро → седловина | 3 км | 450 м | 2 ч | назад к озеру |
| Седловина → вершина | 1 км | 240 м | 1 ч | назад к седловине |
| Вершина → озеро | 4 км | спуск | 2 ч | – |

Время считаем по правилу Нейсмита: 1 ч на 5 км плюс 1 ч на 600 м подъёма, потом для школьной группы умножаем на 1,5. Выше 3000 м идут ещё медленнее, так что добавь ещё.

## Считай с конца

Начни с опасности. После полудня вероятна гроза, значит, к 12:00 вершина должна быть уже **позади**. Подъём занимает 3 часа, ещё час — запас. Выходим не позже **8:00**. **Время поворота**, 11:30, записано на карточке, и его слышали все.

## Три вопроса к каждому участку

1. Что здесь может случиться самого плохого?
2. Как мы заметим это заранее?
3. Куда пойдём, если это случится?

Если с участка нет выхода, кроме конца (длинный хребет, каньон), на него входят только в устойчивую погоду и с запасом времени.

## Кто должен знать

- **Дома**: карточка, список людей с телефонами и час, после которого надо звонить 112. Между плановым возвращением и этим часом оставь час-два, чтобы небольшая задержка не подняла спасателей.
- **В Армении**: национальный парк и гостевой дом или последнее село.
- **В России**: группы на сложных маршрутах (горы, вода, пещеры, труднодоступная местность) обязаны уведомить МЧС **не позднее чем за 10 рабочих дней** до начала, например через сайт, и сообщить об окончании. Для обычных прогулок и экскурсий это не нужно.

~~~sim
safety level=care
- Вернувшись, сообщи всем, кто ждал. Бывало, что спасатели ночью искали группу, которая уже спала дома.
~~~

## Задания

1. Составь карточку для настоящего маршрута 10 км рядом с тобой.
2. Закат в 19:00, маршрут занимает 6 часов, и ты хочешь 2 часа запаса. Когда самое позднее надо выйти?
3. Задай три вопроса к каждому участку своего маршрута.`,
  },
  [
    num(t("Sunset is at 20:00. The route takes 7 hours and you keep 2 hours in reserve. At what hour must you start at the latest?", "Մայրամուտը 20:00-ին է։ Երթուղին տևում է 7 ժամ, պահուստը 2 ժամ է։ Ամենաուշը ժամը քանիսի՞ն պետք է դուրս գալ։", "Закат в 20:00. Маршрут занимает 7 часов, запас — 2 часа. В котором часу самое позднее надо выйти?"), 11, { unit: t("o'clock", "-ին", "ч"), explanation: t("20 − 7 − 2 = 11.", "20 − 7 − 2 = 11։", "20 − 7 − 2 = 11.") }),
    q(t("What is an escape route?", "Ի՞նչ է պահեստային ճանապարհը։", "Что такое запасной выход с маршрута?"), [t("A shortcut to the summit", "Գագաթի կարճ ճանապարհը", "Короткий путь к вершине"), t("A way to leave the route early and safely", "Երթուղուց շուտ և անվտանգ դուրս գալու ճանապարհը", "Способ рано и безопасно сойти с маршрута"), t("A path used only by rescuers", "Միայն փրկարարների համար նախատեսված արահետ", "Тропа только для спасателей")], 1, t("You choose it at home so that in bad weather you don't have to invent it.", "Այն ընտրում ես տանը, որ վատ եղանակին ստիպված չլինես հորինել։", "Его выбирают дома, чтобы не придумывать в непогоду.")),
    q(t("When must a group in Russia tell the MChS about a difficult mountain route?", "Ռուսաստանում դժվար լեռնային երթուղու մասին ե՞րբ պետք է խումբը տեղեկացնի Արտակարգ իրավիճակների նախարարությանը։", "Когда группа в России должна уведомить МЧС о сложном горном маршруте?"), [t("On the evening before", "Նախորդ երեկոյան", "Накануне вечером"), t("After coming back", "Վերադառնալուց հետո", "После возвращения"), t("Only if there are foreigners", "Միայն եթե օտարերկրացիներ կան", "Только если есть иностранцы"), t("At least 10 working days before the start", "Մեկնարկից առնվազն 10 աշխատանքային օր առաջ", "Не позднее чем за 10 рабочих дней до начала")], 3, t("The rule covers mountains, water, caves and remote areas; ordinary walks are free of it.", "Կանոնը վերաբերում է լեռներին, ջրին, քարանձավներին և հեռավոր վայրերին, սովորական զբոսանքներին՝ ոչ։", "Правило касается гор, воды, пещер и труднодоступной местности, а обычных прогулок — нет.")),
    q(t("Why leave a gap between the planned return and the hour when the family calls 112?", "Ինչո՞ւ ժամանակ թողնել պլանավորված վերադարձի և այն ժամի միջև, երբ ընտանիքը պետք է զանգի 112։", "Зачем оставлять промежуток между плановым возвращением и часом, когда семья звонит 112?"), [t("So that a small delay does not start a search", "Որ փոքր ուշացման պատճառով որոնում չսկսվի", "Чтобы небольшая задержка не запустила поиски"), t("So that rescuers can have dinner", "Որ փրկարարները հասցնեն ճաշել", "Чтобы спасатели успели поужинать"), t("Because phones work better later", "Որովհետև հեռախոսներն ուշ ժամին ավելի լավ են աշխատում", "Потому что позже связь лучше")], 0, t("Small delays are normal; the gap keeps a real alarm meaningful.", "Փոքր ուշացումները սովորական են, իսկ այդ ժամանակը թույլ է տալիս, որ տագնապն իսկական լինի։", "Небольшие задержки обычны, а промежуток делает тревогу настоящей.")),
  ],
);

const altitude = lesson(
  "altitude",
  ["Thin air: altitude", "Նոսր օդ․ բարձրություն", "Разрежённый воздух: высота"],
  {
    en: ["Explain why height makes people ill", "Recognise mountain sickness and its dangerous forms", "Apply the rule: worse means down"],
    hy: ["Բացատրել, թե ինչու են մարդիկ վատանում բարձրության վրա", "Ճանաչել լեռնային հիվանդությունը և դրա վտանգավոր ձևերը", "Կիրառել կանոնը՝ վատացել է, ուրեմն իջնում ենք"],
    ru: ["Объяснять, почему на высоте становится плохо", "Узнавать горную болезнь и её опасные формы", "Применять правило: стало хуже — вниз"],
  },
  {
    en: `By car you get from Yerevan (about 1000 m) to Lake Kari (about 3190 m) in less than two hours. The body needs **days** for such a change. That is why a fit runner may feel worse there than their grandmother.

## What happens

The share of oxygen in the air stays the same, 21%, but the pressure falls. At 3000 m each breath brings about 30% less oxygen than at sea level. You breathe faster, your heart beats harder, and if you go up too quickly, **acute mountain sickness** (AMS) may begin.

## Recognise it

It usually starts **2–12 hours** after the ascent, sometimes above 2500 m already. The main sign is a **headache**, together with at least one of these: nausea, no appetite, dizziness, weakness, bad sleep. It has nothing to do with strength or courage, and teenagers get it as easily as adults.

| Mild | Dangerous: go down now, call 112 |
|---|---|
| headache, slight nausea | can't walk a straight line, heel to toe |
| tired but answers clearly | confused, strange, very sleepy |
| better after rest | short of breath **at rest**, wet cough, blue lips |

The signs on the right mean swelling of the brain or water in the lungs. Both can kill within a day. They are rare at Armenian heights, but the rule is the same everywhere.

## Three rules

1. A headache at altitude is mountain sickness until proved otherwise.
2. **Don't go higher** with symptoms. Rest, drink, eat a little.
3. **Worse? Down**, at once, even at night, and never alone. Often 300–500 m lower is enough.

## Prevention

- Go up slowly, at a pace that lets you talk.
- Above 3000 m raise the place where you **sleep** by no more than 500 m a night, with an extra rest day after every 1000 m.
- Going up for a day and returning to sleep lower is much easier for the body.
- Drink, eat, no alcohol or sleeping pills.

~~~sim
safety level=care
- Tell the leader about a headache at once. Hiding it endangers everybody.
- Tablets for altitude are prescribed only by a doctor. A painkiller may hide the warning sign.
~~~

~~~sim
sort
3300 m, evening. What do you decide?
# Rest here | Go down now
- A light headache, a normal walk, appetite = 1
- A little out of breath on the climb = 1
- Staggers as if drunk = 2
- Short of breath while lying down = 2
- Headache and vomiting that get worse = 2
> No improvement at the same height means losing height.
~~~

## Practice

1. Find the difference in height between your home and Lake Kari.
2. Practise the heel-to-toe test: ten steps along a line.
3. Plan three nights before a 4000 m summit using the 500 m rule.`,
    hy: `Երևանից (մոտ 1000 մ) մեքենայով երկու ժամից էլ շուտ հասնում ես Քարի լիճ (մոտ 3190 մ)։ Իսկ օրգանիզմին այդպիսի փոփոխության համար **օրեր** են պետք։ Դրա համար էլ մարզված վազորդն այնտեղ կարող է իր տատիկից վատ զգալ։

## Ինչ է կատարվում

Թթվածնի բաժինն օդում նույնն է մնում՝ 21%, բայց ճնշումն ընկնում է։ 3000 մետրում ամեն շունչը մոտ 30%-ով պակաս թթվածին է բերում, քան ծովի մակարդակում։ Ավելի արագ ես շնչում, սիրտդ ավելի ուժեղ է աշխատում, և եթե շատ արագ ես բարձրացել, կարող է սկսվել **սուր լեռնային հիվանդություն**։

## Ինչպես ճանաչել

Սովորաբար սկսվում է բարձրանալուց **2–12 ժամ** հետո, երբեմն արդեն 2500 մետրից վեր։ Գլխավոր նշանը **գլխացավն** է, դրա հետ՝ հետևյալներից առնվազն մեկը․ սրտխառնոց, ախորժակի կորուստ, գլխապտույտ, թուլություն, վատ քուն։ Սա կապ չունի ուժի կամ քաջության հետ, և դեռահասները նույնքան հեշտ են հիվանդանում, որքան մեծահասակները։

| Թեթև | Վտանգավոր․ իջի՛ր հիմա, զանգի՛ր 112 |
|---|---|
| գլխացավ, թեթև սրտխառնոց | չի կարողանում ուղիղ գծով քայլել |
| հոգնած է, բայց պարզ է պատասխանում | շփոթված է, տարօրինակ, շատ քնկոտ |
| հանգստից հետո լավանում է | շնչահեղձ է լինում **հանգիստ վիճակում**, թաց հազ ունի, շրթունքները կապտած են |

Աջ կողմի նշանները խոսում են ուղեղի այտուցի կամ թոքերում հեղուկի մասին։ Երկուսն էլ կարող են մեկ օրում սպանել։ Հայաստանի բարձրությունների վրա դրանք հազվադեպ են, բայց կանոնն ամենուր նույնն է։

## Երեք կանոն

1. Բարձրության վրա գլխացավը լեռնային հիվանդություն է, քանի դեռ հակառակն ապացուցված չէ։
2. Նշանների դեպքում **ավելի վեր մի՛ գնա**։ Հանգստացի՛ր, ջուր խմի՛ր, մի քիչ կեր։
3. **Վատացե՞լ է․ վար**՝ անմիջապես, նույնիսկ գիշերով և երբեք մենակ։ Հաճախ բավական է իջնել 300–500 մ։

## Ինչպես կանխել

- Բարձրացի՛ր դանդաղ, այնպես, որ կարողանաս խոսել։
- 3000 մետրից վեր **գիշերելու** տեղը ամեն գիշեր բարձրացրո՛ւ ոչ ավելի, քան 500 մ, իսկ ամեն 1000 մետրից հետո ավելացրո՛ւ հանգստի օր։
- Ցերեկը բարձրանալն ու ցածրում քնելը օրգանիզմի համար շատ ավելի հեշտ է։
- Ջուր խմի՛ր, սնվի՛ր, հրաժարվի՛ր ալկոհոլից և քնաբերներից։

~~~sim
safety level=care
- Գլխացավի մասին անմիջապես ասա՛ ղեկավարին։ Թաքցնելը վտանգում է բոլորին։
- Բարձրության դեղահաբերը նշանակում է միայն բժիշկը։ Ցավազրկողը կարող է թաքցնել վտանգի նշանը։
~~~

~~~sim
sort
3300 մ, երեկո։ Ի՞նչ ես որոշում։
# Հանգստանալ տեղում | Հիմա իջնել
- Թեթև գլխացավ, նորմալ քայլվածք, ախորժակ կա = 1
- Վերելքին մի քիչ շնչակտուր է = 1
- Հարբածի պես օրորվում է = 2
- Պառկած վիճակում օդը չի հերիքում = 2
- Գլխացավն ու փսխումն ուժեղանում են = 2
> Եթե նույն բարձրության վրա չի լավանում, պետք է իջնել։
~~~

## Առաջադրանքներ

1. Հաշվի՛ր տանդ և Քարի լճի բարձրությունների տարբերությունը։
2. Փորձի՛ր ուղիղ գծի ստուգումը՝ տասը քայլ՝ կրունկը մատներին հպելով։
3. 500 մետրի կանոնով պլանավորի՛ր 4000 մետրանոց գագաթին նախորդող երեք գիշերը։`,
    ru: `На машине из Еревана (около 1000 м) до озера Кари (около 3190 м) доезжаешь меньше чем за два часа. А организму на такую перемену нужны **дни**. Поэтому тренированный бегун может чувствовать себя там хуже, чем его бабушка.

## Что происходит

Доля кислорода в воздухе та же, 21%, но давление падает. На 3000 м каждый вдох приносит примерно на 30% меньше кислорода, чем на уровне моря. Ты дышишь чаще, сердце работает сильнее, а если поднялся слишком быстро, может начаться **острая горная болезнь**.

## Как её узнать

Обычно она начинается через **2–12 часов** после подъёма, иногда уже выше 2500 м. Главный признак — **головная боль**, а к ней хотя бы одно из этого: тошнота, нет аппетита, головокружение, слабость, плохой сон. Это не связано ни с силой, ни со смелостью, и подростки болеют так же легко, как взрослые.

| Лёгкая | Опасно: вниз сейчас, звони 112 |
|---|---|
| головная боль, лёгкая тошнота | не может пройти по прямой, пятка к носку |
| устал, но отвечает ясно | путается, ведёт себя странно, очень сонный |
| после отдыха лучше | одышка **в покое**, влажный кашель, синие губы |

Признаки справа говорят об отёке мозга или жидкости в лёгких. И то и другое может убить за сутки. На армянских высотах это редкость, но правило везде одно.

## Три правила

1. Головная боль на высоте — это горная болезнь, пока не доказано обратное.
2. С симптомами **не поднимайся выше**. Отдохни, попей, немного поешь.
3. **Хуже? Вниз** — сразу, даже ночью, и никогда в одиночку. Часто хватает 300–500 м.

## Как предупредить

- Поднимайся медленно, в темпе, при котором можно говорить.
- Выше 3000 м поднимай место **ночёвки** не больше чем на 500 м за ночь и добавляй день отдыха на каждые 1000 м.
- Подняться днём и вернуться спать ниже организму гораздо легче.
- Пей, ешь, никакого алкоголя и снотворного.

~~~sim
safety level=care
- О головной боли сразу говори руководителю. Скрывая её, подводишь всех.
- Таблетки «от высоты» назначает только врач. Обезболивающее может скрыть признак опасности.
~~~

~~~sim
sort
3300 м, вечер. Что решаешь?
# Отдыхаем здесь | Вниз сейчас
- Лёгкая головная боль, ровная походка, аппетит = 1
- Немного запыхался на подъёме = 1
- Шатается как пьяный = 2
- Не хватает воздуха лёжа = 2
- Головная боль и рвота усиливаются = 2
> Если на той же высоте не становится лучше, надо терять высоту.
~~~

## Задания

1. Найди разницу высот между твоим домом и озером Кари.
2. Потренируй проверку «пятка к носку»: десять шагов по прямой.
3. По правилу 500 м спланируй три ночёвки перед вершиной в 4000 м.`,
  },
  [
    q(t("What is the main sign of acute mountain sickness?", "Ո՞րն է սուր լեռնային հիվանդության գլխավոր նշանը։", "Какой главный признак острой горной болезни?"), [t("Headache", "Գլխացավը", "Головная боль"), t("Cough", "Հազը", "Кашель"), t("Pain in the legs", "Ոտքերի ցավը", "Боль в ногах"), t("Hunger", "Քաղցը", "Голод")], 0, t("A headache with nausea, dizziness, weakness or poor appetite after an ascent means AMS until proved otherwise.", "Բարձրանալուց հետո գլխացավը՝ սրտխառնոցի, գլխապտույտի, թուլության կամ ախորժակի կորստի հետ, լեռնային հիվանդություն է, քանի դեռ հակառակն ապացուցված չէ։", "Головная боль с тошнотой, головокружением, слабостью или потерей аппетита после подъёма — это горная болезнь, пока не доказано обратное.")),
    q(t("At 3400 m your friend staggers and answers strangely. What is right?", "3400 մետրում ընկերդ օրորվում է և տարօրինակ է պատասխանում։ Ո՞րն է ճիշտ։", "На высоте 3400 м друг шатается и странно отвечает. Что правильно?"), [t("Let him sleep until morning", "Թողնել, որ մինչև առավոտ քնի", "Дать поспать до утра"), t("Give a painkiller and go on", "Ցավազրկող տալ և շարունակել", "Дать обезболивающее и идти дальше"), t("Go down with him now and call 112", "Նրա հետ հիմա իջնել և զանգել 112", "Сейчас же спускаться с ним и звонить 112")], 2, t("Unsteady walking and confusion may mean swelling of the brain. Losing height is the treatment.", "Անկայուն քայլվածքն ու շփոթվածությունը կարող են ուղեղի այտուցի նշան լինել։ Բուժումն իջնելն է։", "Шаткая походка и спутанность могут означать отёк мозга. Лечение — потеря высоты.")),
    q(t("Above 3000 m, by how much at most should the sleeping height rise each night?", "3000 մետրից վեր գիշերելու բարձրությունն ամեն գիշեր ամենաշատը որքանո՞վ կարելի է ավելացնել։", "Выше 3000 м на сколько самое большее поднимают ночёвку за ночь?"), [t("1500 m", "1500 մ", "1500 м"), t("500 m", "500 մ", "500 м"), t("50 m", "50 մ", "50 м")], 1, t("The body adapts at night too; with bigger jumps illness becomes much more likely.", "Օրգանիզմը հարմարվում է նաև գիշերը, իսկ մեծ թռիչքների դեպքում հիվանդանալը շատ ավելի հավանական է։", "Организм привыкает и ночью, а при больших скачках болезнь гораздо вероятнее.")),
    q(t("Why can a painkiller be dangerous at altitude?", "Ինչո՞ւ կարող է ցավազրկողը վտանգավոր լինել բարձրության վրա։", "Чем опасно обезболивающее на высоте?"), [t("It freezes", "Այն սառչում է", "Оно замерзает"), t("It never works above 3000 m", "3000 մետրից վեր երբեք չի օգնում", "Выше 3000 м оно никогда не действует"), t("It makes you thirsty", "Ծարավ է առաջացնում", "От него хочется пить"), t("It can hide the sign that you should not go higher", "Կարող է թաքցնել նշանը, որ ավելի վեր գնալ չի կարելի", "Может скрыть признак того, что выше идти нельзя")], 3, t("The headache is a warning. If you silence it and climb on, the illness goes on developing.", "Գլխացավը նախազգուշացում է։ Եթե այն լռեցնես և շարունակես բարձրանալ, հիվանդությունը կզարգանա։", "Головная боль — предупреждение. Если заглушить её и идти выше, болезнь продолжит развиваться.")),
  ],
);

const storm = lesson(
  "storm-on-the-ridge",
  ["A storm on the ridge", "Ամպրոպ լեռնաշղթայի վրա", "Гроза на хребте"],
  {
    en: ["Take decisions before the storm, not in it", "Choose the least bad place", "Help a person struck by lightning"],
    hy: ["Որոշումներ կայացնել ամպրոպից առաջ, ոչ թե ընթացքում", "Ընտրել ամենաքիչ վտանգավոր տեղը", "Օգնել կայծակնահարին"],
    ru: ["Принимать решения до грозы, а не в ней", "Выбирать наименее опасное место", "Помогать поражённому молнией"],
  },
  {
    en: `People have been killed by lightning on the summit of Aragats. In almost every such story the storm was visible an hour or more earlier. So the main skill here is not how to crouch but how to **leave in time**.

## Four lines of defence

1. **Timing.** Off the ridge and summit by noon. A storm in the forecast for the morning? Then there is no ridge today.
2. **The first thunder.** If you hear it, you are in range. Turn round now, not "after the photo". Go down the side that has no cloud over it.
3. **Better ground.** Away from ridges, peaks, lone trees, the edge of a forest, water, wire fences and steel cables. Better: low, even forest or a dry hollow among small hills, but not a stream bed.
4. **The last resort.** Lightning is striking near and there is nowhere to go? Crouch with your **feet together** on a rucksack or mat, touch no one, do not lie down. This only lowers the risk a little.

## Why feet together?

About half of all lightning deaths come from current that spreads **through the ground**. Between two feet standing apart there is a difference in voltage, and the current goes up one leg and down the other. The smaller your "footprint", the smaller the difference. For the same reason:

- the group spreads out **several metres apart** (about 7 m), so that one strike does not hit everyone;
- cave mouths and rock overhangs are dangerous: the current jumps across the gap through you;
- a tent does not protect you, and in it you must not lie flat.

Hair standing on end, a tingling skin and humming metal are signs that a strike may come within **seconds**.

## If someone is struck

The person is **not** charged, you may touch them at once if the place is safe. Lightning often stops the heart and breathing, but the heart can start again. So if several people are lying there, go first to the one who is **silent and not breathing**: call 112 and start CPR. Everyone who was struck needs a hospital, even if they feel well.

~~~sim
safety level=care
- Continue only 30 minutes after the last thunder.
- After a storm, streams rise, stones are slippery and it gets cold. Change into dry clothes before you walk on.
~~~

~~~sim
sort
Thunder, you are at 3500 m. Where to?
# Less dangerous | More dangerous
- Down the slope with a clear sky above it = 1
- Low, even forest in the valley = 1
- Under a rock overhang on the ridge = 2
- Beside a lone tree = 2
- Into the tent on the saddle = 2
> Outdoors no place is safe, there are only less bad ones.
~~~

## Practice

1. On the map of any ridge route mark where you could go down every kilometre.
2. Practise the crouch for two minutes. Now you know why it is a last resort.
3. Repeat CPR on a training dummy.`,
    hy: `Արագածի գագաթին կայծակից մարդիկ են զոհվել։ Այդպիսի դեպքերի գրեթե բոլորում ամպրոպը երևում էր մեկ ժամ կամ ավելի շուտ։ Ուրեմն այստեղ գլխավոր հմտությունը ոչ թե պպզելն է, այլ **ժամանակին հեռանալը**։

## Պաշտպանության չորս գիծ

1. **Ժամանակը։** Մինչև կեսօր իջած պետք է լինես լեռնաշղթայից և գագաթից։ Առավոտյան համար ամպրո՞պ են խոստանում․ ուրեմն այսօր լեռնաշղթա չկա։
2. **Առաջին որոտը։** Եթե լսում ես, կայծակն արդեն կարող է հասնել քեզ։ Հետ դարձի՛ր հիմա, ոչ թե «լուսանկարից հետո»։ Իջի՛ր այն լանջով, որի վրա ամպ չկա։
3. **Ավելի լավ տեղանք։** Հեռո՛ւ լեռնաշղթաներից, գագաթներից, միայնակ ծառերից, անտառի եզրից, ջրից, մետաղալարե ցանկապատերից և ճոպաններից։ Ավելի լավ է ցածր, հավասար անտառը կամ փոքր բլուրների միջև չոր գոգավորությունը, բայց ոչ առվի հունը։
4. **Վերջին միջոցը։** Կայծակը մոտիկ է խփում, իսկ գնալու տեղ չկա՞։ Պպզի՛ր՝ **ոտքերդ իրար կպցրած**, ուսապարկի կամ գորգիկի վրա, ոչ ոքի մի՛ դիպչիր և մի՛ պառկիր։ Դա վտանգը միայն մի քիչ է փոքրացնում։

## Ինչո՞ւ ոտքերը իրար կպցնել

Կայծակից մահվան դեպքերի մոտ կեսը **գետնով** տարածվող հոսանքից է։ Իրարից հեռու դրված երկու ոտքերի միջև պոտենցիալների տարբերություն կա, և հոսանքը մի ոտքով բարձրանում է, մյուսով՝ իջնում։ Որքան փոքր է քո «ոտնահետքը», այնքան փոքր է տարբերությունը։ Նույն պատճառով․

- խումբը ցրվում է՝ իրարից **մի քանի մետր հեռու** (մոտ 7 մ), որ մեկ հարվածը բոլորին չդիպչի,
- քարանձավի մուտքն ու ժայռի քիվը վտանգավոր են․ հոսանքը ճեղքը հատում է քո միջով,
- վրանը չի պաշտպանում, և դրա մեջ չի կարելի պառկած մնալ։

Եթե մազերդ բիզ-բիզ են կանգնում, մաշկդ ծակծկում է, և մետաղը բզզում է, հարվածը կարող է լինել **վայրկյանների** ընթացքում։

## Եթե մեկին խփել է

Մարդը լիցքավորված **չէ**, նրան կարելի է անմիջապես դիպչել, եթե տեղն անվտանգ է։ Կայծակը հաճախ կանգնեցնում է սիրտն ու շնչառությունը, բայց սիրտը կարող է նորից աշխատել։ Ուստի, եթե մի քանի հոգի են պառկած, նախ գնա՛ նրա մոտ, ով **լուռ է և չի շնչում**․ զանգի՛ր 112 և սկսի՛ր սիրտ-թոքային վերակենդանացումը (սրտի մերսում և արհեստական շնչառություն)։ Բոլոր կայծակնահարներին հիվանդանոց է պետք, նույնիսկ եթե իրենց լավ են զգում։

~~~sim
safety level=care
- Շարունակի՛ր միայն վերջին որոտից 30 րոպե անց։
- Ամպրոպից հետո առուները վարարում են, քարերը սայթաքուն են, և ցրտում է։ Նախքան շարունակելը չոր հագուստ հագի՛ր։
~~~

~~~sim
sort
Որոտում է, 3500 մետրի վրա ես։ Ո՞ւր գնալ։
# Պակաս վտանգավոր | Ավելի վտանգավոր
- Ներքև՝ այն լանջով, որի վրա երկինքը պարզ է = 1
- Հովտի ցածր, հավասար անտառ = 1
- Լեռնաշղթայի վրա ժայռի քիվի տակ = 2
- Միայնակ ծառի մոտ = 2
- Թամբոցին դրած վրանի մեջ = 2
> Դրսում անվտանգ տեղ չկա, կան միայն պակաս վատ տեղեր։
~~~

## Առաջադրանքներ

1. Լեռնաշղթայով անցնող որևէ երթուղու քարտեզի վրա նշի՛ր, թե ամեն կիլոմետրի վրա որտեղից կարելի է իջնել։
2. Երկու րոպե մնա՛ պպզած դիրքում։ Հիմա գիտես, թե ինչու է դա վերջին միջոցը։
3. Ուսումնական մանեկենի վրա կրկնի՛ր սիրտ-թոքային վերակենդանացումը։`,
    ru: `На вершине Арагаца от молнии погибали люди. Почти в каждой такой истории грозу было видно за час или раньше. Поэтому главное умение здесь — не приседать, а **вовремя уйти**.

## Четыре линии обороны

1. **Время.** К полудню уйти с хребта и вершины. Грозу обещают уже утром? Значит, хребта сегодня нет.
2. **Первый гром.** Если ты его слышишь, молния уже достаёт. Поворачивай сейчас, а не «после фото». Спускайся по той стороне, над которой нет туч.
3. **Место получше.** Подальше от хребтов, вершин, одиноких деревьев, опушки, воды, проволочных оград и тросов. Лучше — низкий ровный лес или сухая ложбина среди невысоких холмов, но не русло ручья.
4. **Крайняя мера.** Бьёт рядом, а идти некуда? Присядь, **стопы вместе**, на рюкзак или коврик, никого не касайся и не ложись. Это лишь немного уменьшает риск.

## Почему стопы вместе?

Около половины смертей от молнии — из-за тока, который растекается **по земле**. Между расставленными ногами возникает разность потенциалов, и ток входит через одну ногу и выходит через другую. Чем меньше твой «след», тем меньше разность. По той же причине:

- группа расходится на **несколько метров** друг от друга (около 7 м), чтобы один удар не задел всех;
- вход в пещеру и скальный навес опасны: ток перескакивает через просвет сквозь тебя;
- палатка не защищает, и лежать в ней нельзя.

Волосы встают дыбом, кожу покалывает, металл гудит — удар может случиться за **секунды**.

## Если в человека ударила молния

Он **не** заряжен, его можно трогать сразу, если место безопасно. Молния часто останавливает сердце и дыхание, но сердце может заработать снова. Поэтому, если лежат несколько человек, сначала иди к тому, кто **молчит и не дышит**: звони 112 и начинай сердечно-лёгочную реанимацию. В больницу нужно всем поражённым, даже если они чувствуют себя хорошо.

~~~sim
safety level=care
- Продолжай путь только через 30 минут после последнего грома.
- После грозы ручьи поднимаются, камни скользкие, холодает. Прежде чем идти дальше, переоденься в сухое.
~~~

~~~sim
sort
Гром, ты на высоте 3500 м. Куда?
# Менее опасно | Более опасно
- Вниз по склону, над которым чистое небо = 1
- Низкий ровный лес в долине = 1
- Под скальный навес на хребте = 2
- К одинокому дереву = 2
- В палатку на седловине = 2
> Безопасных мест на открытой местности нет, есть лишь менее плохие.
~~~

## Задания

1. На карте любого маршрута по хребту отметь, где можно спуститься на каждом километре.
2. Просиди две минуты в позе «стопы вместе». Теперь понятно, почему это крайняя мера.
3. Повтори сердечно-лёгочную реанимацию на манекене.`,
  },
  [
    q(t("Why does a group spread out several metres apart in a thunderstorm?", "Ինչո՞ւ է խումբն ամպրոպի ժամանակ ցրվում իրարից մի քանի մետր հեռու։", "Зачем в грозу группа расходится на несколько метров?"), [t("So that one strike does not injure everyone", "Որ մեկ հարվածը բոլորին չվնասի", "Чтобы один удар не задел всех"), t("So that everyone sees better", "Որ բոլորն ավելի լավ տեսնեն", "Чтобы всем было лучше видно"), t("To keep warm", "Որ տաք լինի", "Чтобы согреться")], 0, t("Current spreads through the ground and jumps between people who touch.", "Հոսանքը տարածվում է գետնով և անցնում է իրար դիպչող մարդկանց միջով։", "Ток растекается по земле и переходит между людьми, которые касаются друг друга.")),
    q(t("Lightning has struck a group. Whom do you help first?", "Կայծակը խփել է խմբին։ Առաջինն ո՞ւմ ես օգնում։", "Молния ударила в группу. Кому помогать первым?"), [t("The one who screams loudest", "Նրան, ով ամենաուժեղն է գոռում", "Тому, кто громче всех кричит"), t("The one with a burnt hand", "Նրան, ում ձեռքն այրվել է", "Тому, у кого обожжена рука"), t("The one lying silent and not breathing", "Նրան, ով լուռ պառկած է և չի շնչում", "Тому, кто лежит молча и не дышит"), t("The youngest", "Ամենափոքրին", "Самому младшему")], 2, t("The heart may start again if CPR begins at once; those who scream are breathing.", "Սիրտը կարող է նորից աշխատել, եթե վերակենդանացումն անմիջապես սկսվի, իսկ գոռացողները շնչում են։", "Сердце может заработать, если сразу начать реанимацию, а те, кто кричит, дышат.")),
    q(t("You are caught near a ridge with no better place to go. Which position is least bad?", "Լեռնաշղթայի մոտ ես, և ավելի լավ տեղ չկա։ Ո՞ր դիրքն է ամենաքիչ վտանգավորը։", "Гроза застала у хребта, лучше места нет. Какая поза наименее опасна?"), [t("Lying flat on the ground", "Պառկած գետնին", "Лёжа на земле"), t("Crouching with feet together on a rucksack", "Ուսապարկի վրա պպզած՝ ոտքերն իրար կպցրած", "Присев на рюкзаке, стопы вместе"), t("Leaning against a rock wall", "Ժայռապատին հենված", "Прислонившись к скале")], 1, t("The less ground you touch, the less current passes through you, but leaving in time is far better.", "Որքան քիչ ես դիպչում գետնին, այնքան քիչ հոսանք կանցնի քո միջով, բայց ժամանակին հեռանալը շատ ավելի լավ է։", "Чем меньше касаешься земли, тем меньше тока пройдёт через тебя, но вовремя уйти гораздо лучше.")),
    q(t("You hear the first distant thunder 200 m below the summit. What do you do?", "Գագաթից 200 մ ներքև լսում ես առաջին հեռավոր որոտը։ Ի՞նչ ես անում։", "В 200 м ниже вершины ты слышишь первый далёкий гром. Что делать?"), [t("Hurry to the top and back", "Արագ բարձրանում և իջնում եմ", "Быстро сбегать наверх и обратно"), t("Wait on the spot for ten minutes", "Տասը րոպե սպասում եմ տեղում", "Подождать на месте десять минут"), t("Turn round and go down now", "Հետ եմ դառնում և հիմա իջնում", "Повернуть и сразу спускаться")], 2, t("If you can hear thunder, lightning can already reach you.", "Եթե որոտը լսում ես, կայծակն արդեն կարող է քեզ հասնել։", "Если слышен гром, молния уже может до тебя достать.")),
  ],
);

const navigation = lesson(
  "navigate-in-fog",
  ["Phone, map and fog", "Հեռախոս, քարտեզ և մառախուղ", "Телефон, карта и туман"],
  {
    en: ["Use a phone as one of several tools", "Navigate with handrails, catching features and check points", "Act calmly when you are not sure where you are"],
    hy: ["Հեռախոսն օգտագործել որպես գործիքներից մեկը", "Կողմնորոշվել գծային և «կանգնեցնող» կողմնորոշիչներով", "Հանգիստ գործել, երբ վստահ չես, թե որտեղ ես"],
    ru: ["Пользоваться телефоном как одним из инструментов", "Идти по линейным и тормозным ориентирам", "Спокойно действовать, если не уверен, где находишься"],
  },
  {
    en: `The blue dot on the screen is wonderful, until it is −2 °C and the phone switches off at 40% of charge. A good navigator has three tools: a phone, a paper map with a compass, and the habit of looking around.

## A phone that will not let you down

- Download the map and the track **for offline use** at home and check them in flight mode.
- GPS works without a mobile signal, but not without a battery. Flight mode, a low screen, the phone in an inside pocket: that saves a lot in the cold.
- Carry a power bank and a cable, both in a dry bag.
- A track on a site was recorded by a stranger. It may go through a wall, over a cliff or across last year's snow. **The ground is always right.**

## Think in features, not in dots

- **A handrail** is a line you can follow: a stream, a ridge, an edge of a forest, a wall.
- **A catching feature** is one that tells you "you have gone too far": a road beyond the junction, a rise after the saddle.
- **Aiming off**: the bridge is on the stream and you can't see it. Take a bearing deliberately 100 m to the left. When you reach the stream, you know: the bridge is on the right.
- **Tick off** features aloud: "in 10 minutes a stream, then a clearing on the left". If something doesn't match twice, stop.

## Fog on Aragats

Between the crater, snowfields and similar-looking slopes a cloud erases everything in minutes. So:

1. When you see the cloud coming, fix your position **now**: a point on the map, the time, the bearing to a safe place.
2. Close the group up so that everybody sees the next person.
3. Move from feature to feature on a bearing, counting paces.
4. Not sure? Return to the last certain point. If you can't, stop, put on warm clothes and wait: fog often thins out.

~~~sim
safety level=care
- Do not go down "just anywhere". In fog the way down may end in a cliff.
- Lost and unable to go on: call 112 while the battery is alive, give your coordinates and stay where you are.
~~~

## Coordinates by voice

Most map apps show two numbers, for example 40.4725, 44.1830: latitude first, then longitude. Read them digit by digit and ask the operator to repeat. Send the same by SMS to the person at home who has your plan, so that they can call 112 too: a text message often goes through when a call does not.

## Practice

1. Put your phone in flight mode and find out where you are with an offline map.
2. On a map choose a handrail, a catching feature and an aiming-off point for one leg.
3. Dictate the coordinates of your school to a friend and see where they end up.`,
    hy: `Էկրանի կապույտ կետը հիանալի է, մինչև −2 °C է, և հեռախոսն անջատվում է 40% լիցքով։ Լավ կողմնորոշվողն ունի երեք գործիք՝ հեռախոս, թղթե քարտեզ կողմնացույցով և շուրջը նայելու սովորություն։

## Հեռախոս, որը չի դավաճանի

- Քարտեզն ու երթուղու գիծը (թրեքը) տանը ներբեռնի՛ր **առանց ինտերնետի օգտագործելու համար** և ստուգի՛ր ավիառեժիմում։
- GPS-ն աշխատում է առանց բջջային կապի, բայց ոչ առանց մարտկոցի։ Ավիառեժիմը, մթեցրած էկրանը և ներսի գրպանը ցրտին շատ լիցք են խնայում։
- Վերցրո՛ւ արտաքին մարտկոց և լար՝ չոր տոպրակի մեջ։
- Կայքի թրեքը գրանցել է անծանոթ մարդ։ Այն կարող է անցնել պատի միջով, ժայռի վրայով կամ անցյալ տարվա ձյունով։ **Տեղանքը միշտ ճիշտ է։**

## Մտածի՛ր կողմնորոշիչներով, ոչ թե կետերով

- **Գծային կողմնորոշիչը** գիծ է, որի երկայնքով կարելի է գնալ՝ առու, լեռնաճյուղ, անտառի եզր, պատ։
- **Կանգնեցնող կողմնորոշիչն** ասում է՝ «շատ հեռու ես գնացել»․ ճանապարհ՝ ճամփաբաժանից այն կողմ, վերելք՝ թամբոցից հետո։
- **Դիտավորյալ շեղում**․ կամուրջն առվի վրա է, բայց չի երևում։ Ազիմուտը վերցրո՛ւ միտումնավոր 100 մ ձախ։ Երբ հասնես առվին, կիմանաս՝ կամուրջն աջ կողմում է։
- Կողմնորոշիչները **բարձրաձայն նշի՛ր**․ «10 րոպեից առու է, հետո ձախից բացատ»։ Եթե երկու անգամ չի համընկնում, կանգնի՛ր։

## Մառախուղ Արագածի վրա

Խառնարանի, ձյունադաշտերի և իրար նման լանջերի միջև ամպը մի քանի րոպեում ամեն ինչ ջնջում է։ Ուստի․

1. Երբ տեսնում ես մոտեցող ամպը, **հենց հիմա** որոշի՛ր տեղդ՝ կետը քարտեզի վրա, ժամը, ազիմուտը դեպի անվտանգ տեղ։
2. Խումբը մոտեցրո՛ւ, որ ամեն մեկը տեսնի հաջորդին։
3. Շարժվե՛ք կողմնորոշիչից կողմնորոշիչ՝ ազիմուտով և քայլերը հաշվելով։
4. Վստահ չե՞ս։ Վերադարձի՛ր վերջին ստույգ կետը։ Եթե չի ստացվում, կանգնե՛ք, տաք հագնվե՛ք և սպասե՛ք․ մառախուղը հաճախ նոսրանում է։

~~~sim
safety level=care
- Մի՛ իջիր «որտեղից պատահի»։ Մառախուղում վայրէջքը կարող է ժայռով վերջանալ։
- Մոլորվել եք և չեք կարող շարունակել․ զանգի՛ր 112, քանի դեռ մարտկոցը նստած չէ, ասա՛ կոորդինատները և մնա՛ տեղում։
~~~

## Կոորդինատները՝ ձայնով

Քարտեզի հավելվածների մեծ մասը երկու թիվ է ցույց տալիս, օրինակ՝ 40.4725, 44.1830․ նախ լայնությունն է, հետո՝ երկայնությունը։ Թելադրի՛ր թվանշան առ թվանշան և խնդրի՛ր կրկնել։ Նույնը SMS-ով ուղարկի՛ր տանը մնացած մարդուն, որը գիտի քո ծրագիրը, որ նա էլ զանգի 112․ հաղորդագրությունը հաճախ հասնում է, երբ զանգը չի ստացվում։

## Առաջադրանքներ

1. Հեռախոսդ դի՛ր ավիառեժիմի և պարզի՛ր տեղդ ներբեռնված քարտեզով։
2. Քարտեզի վրա մեկ հատվածի համար ընտրի՛ր գծային կողմնորոշիչ, կանգնեցնող կողմնորոշիչ և դիտավորյալ շեղման կետ։
3. Ընկերոջդ թելադրի՛ր դպրոցիդ կոորդինատները և տե՛ս, թե ուր կհասնի։`,
    ru: `Синяя точка на экране — чудесная вещь, пока не станет −2 °C и телефон не выключится с 40% заряда. У хорошего навигатора три инструмента: телефон, бумажная карта с компасом и привычка смотреть по сторонам.

## Телефон, который не подведёт

- Дома скачай карту и трек **для работы без интернета** и проверь их в авиарежиме.
- GPS работает без мобильной связи, но не без батареи. Авиарежим, тусклый экран и внутренний карман в холод сберегают много заряда.
- Возьми внешний аккумулятор и кабель в сухом пакете.
- Трек на сайте записал незнакомый человек. Он может идти сквозь стену, через обрыв или по прошлогоднему снегу. **Местность всегда права.**

## Думай ориентирами, а не точками

- **Линейный ориентир** — линия, вдоль которой можно идти: ручей, хребет, опушка, стена.
- **Тормозной ориентир** говорит: «ты ушёл слишком далеко» — дорога за развилкой, подъём после седловины.
- **Намеренное отклонение**: мост стоит на ручье, но его не видно. Возьми азимут нарочно на 100 м левее. Дойдя до ручья, ты знаешь: мост справа.
- **Отмечай** ориентиры вслух: «через 10 минут ручей, потом поляна слева». Дважды не совпало — стой.

## Туман на Арагаце

Среди кратера, снежников и похожих склонов облако за минуты стирает всё. Поэтому:

1. Увидел, что облако идёт, — определи своё место **сейчас**: точка на карте, время, азимут на безопасное место.
2. Собери группу так, чтобы каждый видел соседа.
3. Двигайтесь от ориентира к ориентиру по азимуту, считая шаги.
4. Не уверен? Вернись к последней точной точке. Не выходит — остановитесь, утеплитесь и ждите: туман часто редеет.

~~~sim
safety level=care
- Не спускайся «где придётся». В тумане спуск может кончиться обрывом.
- Заблудились и не можете идти: звони 112, пока жива батарея, назови координаты и оставайся на месте.
~~~

## Координаты голосом

Большинство картографических приложений показывают два числа, например 40.4725, 44.1830: сначала широта, потом долгота. Диктуй по цифре и проси повторить. То же отправь по SMS человеку дома, который знает твой план, чтобы и он позвонил в 112: сообщение часто проходит, когда звонок не проходит.

## Задания

1. Включи авиарежим и определи своё место по скачанной карте.
2. Выбери на карте для одного участка линейный ориентир, тормозной ориентир и точку намеренного отклонения.
3. Продиктуй другу координаты школы и посмотри, куда он попадёт.`,
  },
  [
    q(t("What is a handrail in navigation?", "Կողմնորոշման մեջ ի՞նչ է գծային կողմնորոշիչը։", "Что такое линейный ориентир?"), [t("A rope on a steep place", "Պարան զառիթափ տեղում", "Верёвка на крутом месте"), t("A line in the land that you can walk along", "Տեղանքի գիծ, որի երկայնքով կարելի է քայլել", "Линия на местности, вдоль которой можно идти"), t("The edge of a compass", "Կողմնացույցի եզրը", "Край компаса")], 1, t("A stream, a ridge or a forest edge leads you almost without a compass.", "Առուն, լեռնաճյուղը կամ անտառի եզրը քեզ տանում են գրեթե առանց կողմնացույցի։", "Ручей, хребет или опушка ведут почти без компаса.")),
    q(t("The track on your phone leads over a cliff. What do you trust?", "Հեռախոսիդ թրեքը տանում է ժայռի վրայով։ Ինչի՞ն ես վստահում։", "Трек в телефоне ведёт через обрыв. Чему верить?"), [t("The track, because others walked it", "Թրեքին․ ուրիշներն անցել են", "Треку: по нему ведь прошли"), t("The phone after restarting it", "Հեռախոսին՝ վերագործարկելուց հետո", "Телефону после перезагрузки"), t("The ground in front of you", "Քո առջև եղած տեղանքին", "Местности перед тобой")], 2, t("Tracks contain errors, and land and snow change. Look for a safe way round or turn back.", "Թրեքերը սխալներ ունեն, իսկ տեղանքն ու ձյունը փոխվում են։ Շրջանցի՛ր կամ հետ դարձի՛ր։", "В треках бывают ошибки, а местность и снег меняются. Ищи безопасный обход или возвращайся.")),
    q(t("You aim 100 m to the left of a bridge on purpose. Why?", "Միտումնավոր ուղղություն ես վերցնում կամրջից 100 մ ձախ։ Ինչո՞ւ։", "Ты нарочно берёшь направление на 100 м левее моста. Зачем?"), [t("At the stream you will know which way to turn", "Առվի մոտ կիմանաս, թե որ կողմ թեքվել", "У ручья ты будешь знать, куда повернуть"), t("The left bank is always drier", "Ձախ ափը միշտ ավելի չոր է", "Левый берег всегда суше"), t("To make the walk longer", "Որ քայլքն ավելի երկար լինի", "Чтобы пройти подольше"), t("The compass always errs to the right", "Կողմնացույցը միշտ դեպի աջ է սխալվում", "Компас всегда ошибается вправо")], 0, t("If you aim straight at the bridge and miss it, you won't know whether it is left or right.", "Եթե ուղիղ կամրջին գնաս և վրիպես, չես իմանա՝ ձա՞խ է այն, թե՞ աջ։", "Если целиться точно в мост и промахнуться, не поймёшь, слева он или справа.")),
    order(t("A cloud is about to cover your group. Put the actions in order.", "Ամպը շուտով կծածկի ձեր խումբը։ Դասավորի՛ր գործողությունները։", "Облако вот-вот накроет группу. Расставь действия по порядку."), [
      t("Mark your position and the time", "Նշել տեղը և ժամը", "Отметить своё место и время"),
      t("Close the group up", "Խումբն իրար մոտեցնել", "Собрать группу плотнее"),
      t("Walk on a bearing to the next feature", "Ազիմուտով գնալ մինչև հաջորդ կողմնորոշիչը", "Идти по азимуту до следующего ориентира"),
      t("Check that the feature matches your map", "Ստուգել, որ կողմնորոշիչը համընկնում է քարտեզին", "Проверить, что ориентир совпадает с картой"),
    ]),
  ],
);

const leader = lesson(
  "lead-a-group",
  ["Leading a group", "Ղեկավարում ենք խումբը", "Ведём группу"],
  {
    en: ["Hold a short briefing and share out roles", "Watch people, not only the path", "Know the limits of a young leader"],
    hy: ["Կարճ հրահանգավորում անցկացնել և դերեր բաժանել", "Հետևել մարդկանց, ոչ միայն արահետին", "Իմանալ երիտասարդ ղեկավարի սահմանները"],
    ru: ["Проводить короткий инструктаж и распределять роли", "Следить за людьми, а не только за тропой", "Знать пределы молодого руководителя"],
  },
  {
    en: `A good leader is not the strongest walker. It is the person after whose trip everybody says: "Let's go again."

## Before the start: talk to people

Ask each one privately: illnesses, medicines, allergies, experience, fears. A person with asthma or diabetes can hike, but the group must know where the medicine is. Check the shoes and rain jackets **with your own eyes**.

## A five-minute briefing

1. **Where and how long**: the route, breaks, the turn-round time.
2. **Dangers today** and what we do about them.
3. **Roles**: who leads, who walks last, who has the map, who has the first-aid kit, who keeps the time.
4. **Rules**: nobody overtakes the first or falls behind the last; at every fork we wait; anyone may say "stop".
5. **Questions.** Ask someone to repeat the turn-round time.

## On the way: watch for small signs

| You notice | It may mean | Do |
|---|---|---|
| someone has gone quiet and falls behind | tired, cold, ashamed to say so | stop, snack, take some of their load |
| stumbles, mumbles, fumbles with a zip | beginning hypothermia | shelter, dry clothes, food, turn back |
| red face, headache, stops drinking | overheating | shade, water, rest |
| jokes that are too loud on a narrow place | fear | go beside them, give a simple task |

The group's speed is set by the slowest. When the front stops for a rest, the last ones have not rested yet: the break **starts** when they arrive.

## How to speak

Say what to do, not what not to do: "Put your foot on the big stone" works better than "Don't slip!" Never laugh at fear. Praise the person who said early that something was wrong.

## The limits of your role

~~~sim
safety level=adult
- Until you are 18, you lead a group only together with a responsible adult. The adult takes the final decision.
- In many countries leaders are trained and tested: they keep a log of walks, take a first-aid course and pass an exam in navigation and group care.
- Never lead people where you have not been yourself or on a difficulty at the edge of your own ability.
~~~

~~~sim
sort
Which leader would you follow?
# Good leader | Dangerous leader
- Waits for the last one, then starts the break = 1
- Checks the rain jackets at the start = 1
- Changes the plan because of the forecast = 1
- "You're slow, catch us up at the top" = 2
- "We've promised to reach the summit, so we will" = 2
- Keeps the turn-round time secret = 2
> The aim is that everyone comes home and wants to go again.
~~~

## Practice

1. Hold a five-minute briefing for your family before an ordinary walk.
2. Be the last walker for a day and write down what you noticed.
3. Rewrite as helpful instructions: "Don't fall!", "Don't be afraid!", "Stop dragging along!"`,
    hy: `Լավ ղեկավարն ամենաուժեղ քայլողը չէ։ Նա այն մարդն է, որի արշավից հետո բոլորն ասում են․ «Էլի գնանք»։

## Մեկնարկից առաջ՝ խոսի՛ր մարդկանց հետ

Ամեն մեկին առանձին հարցրո՛ւ հիվանդությունների, դեղերի, ալերգիայի, փորձի և վախերի մասին։ Ասթմա կամ շաքարախտ ունեցողը կարող է արշավի գնալ, բայց խումբը պետք է իմանա, թե որտեղ է դեղը։ Կոշիկներն ու անձրևանոցները ստուգի՛ր **սեփական աչքերով**։

## Հինգրոպեանոց հրահանգավորում

1. **Ուր և որքան**՝ երթուղին, կանգառները, հետ դառնալու ժամը։
2. **Այսօրվա վտանգները** և մեր քայլերը։
3. **Դերերը**՝ ով է առաջինը, ով՝ վերջինը, ում մոտ է քարտեզը, ում մոտ՝ դեղատուփը, ով է հետևում ժամին։
4. **Կանոնները**՝ ոչ ոք չի անցնում առաջինից և չի մնում վերջինից հետ, ամեն ճամփաբաժանի մոտ սպասում ենք, «կանգնե՛ք» կարող է ասել յուրաքանչյուրը։
5. **Հարցեր։** Խնդրի՛ր մեկին կրկնել հետ դառնալու ժամը։

## Ճանապարհին՝ նկատի՛ր փոքր նշանները

| Ինչ ես նկատում | Ինչ կարող է նշանակել | Ինչ անել |
|---|---|---|
| մեկը լռել է և հետ է մնում | հոգնած է, մրսում է, ամաչում է ասել | կանգառ, ուտելիք, բեռի մի մասը վերցնել |
| սայթաքում է, անհասկանալի է խոսում, չի կարողանում փակել շղթան | սկսվող գերսառեցում | ապաստան, չոր հագուստ, ուտելիք, հետ դառնալ |
| դեմքը կարմիր է, գլուխը ցավում է, ջուր չի խմում | գերտաքացում | ստվեր, ջուր, հանգիստ |
| նեղ տեղում չափազանց բարձր կատակում է | վախ | քայլել կողքին, պարզ գործ հանձնարարել |

Խմբի արագությունը որոշում է ամենադանդաղը։ Երբ առջևինները կանգնում են հանգստանալու, վերջինները դեռ չեն հանգստացել․ ընդմիջումը **սկսվում է**, երբ նրանք հասնում են։

## Ինչպես խոսել

Ասա՛, թե ինչ պետք է անել, ոչ թե՝ ինչ չի կարելի․ «Ոտքդ դի՛ր մեծ քարին» ավելի լավ է, քան «Չսայթաքե՛ս»։ Երբեք մի՛ ծիծաղիր վախի վրա։ Գովի՛ր նրան, ով շուտ է ասել, որ մի բան այն չէ։

## Դերիդ սահմանները

~~~sim
safety level=adult
- Մինչև 18 տարեկանը խումբ ես ղեկավարում միայն պատասխանատու մեծահասակի հետ։ Վերջնական որոշումը նրանն է։
- Շատ երկրներում ղեկավարներին սովորեցնում և ստուգում են․ նրանք արշավների մատյան են վարում, անցնում են առաջին օգնության դասընթաց և քննություն են հանձնում կողմնորոշումից ու խմբի մասին հոգալուց։
- Մարդկանց երբեք մի՛ տար այնտեղ, որտեղ ինքդ չես եղել, կամ այնպիսի երթուղով, որի դժվարությունը քո ուժերի սահմանին է։
~~~

~~~sim
sort
Ո՞ր ղեկավարի հետևից կգնայիր։
# Լավ ղեկավար | Վտանգավոր ղեկավար
- Սպասում է վերջինին, հետո է սկսում հանգիստը = 1
- Մեկնարկին ստուգում է անձրևանոցները = 1
- Եղանակի տեսության պատճառով փոխում է պլանը = 1
- «Դանդաղ ես, վերևում կհասնես մեզ» = 2
- «Խոստացել ենք հասնել գագաթ, ուրեմն կհասնենք» = 2
- Հետ դառնալու ժամը գաղտնի է պահում = 2
> Նպատակն այն է, որ բոլորը տուն հասնեն և նորից գալ ուզենան։
~~~

## Առաջադրանքներ

1. Սովորական զբոսանքից առաջ ընտանիքիդ համար հինգրոպեանոց հրահանգավորում արա՛։
2. Մեկ օր եղի՛ր վերջին քայլողը և գրի՛ր, թե ինչ նկատեցիր։
3. Վերափոխի՛ր օգտակար հուշումների․ «Չընկնե՛ս», «Մի՛ վախեցիր», «Մի՛ ձգձգիր»։`,
    ru: `Хороший руководитель — не самый сильный ходок. Это человек, после чьего похода все говорят: «Пойдём ещё!»

## До старта: поговори с людьми

Спроси каждого наедине: болезни, лекарства, аллергия, опыт, страхи. С астмой или диабетом в поход ходить можно, но группа должна знать, где лекарство. Обувь и куртки от дождя проверь **своими глазами**.

## Инструктаж за пять минут

1. **Куда и надолго ли**: маршрут, привалы, время поворота.
2. **Опасности сегодня** и что мы с ними делаем.
3. **Роли**: кто ведёт, кто замыкает, у кого карта, у кого аптечка, кто следит за временем.
4. **Правила**: никто не обгоняет первого и не отстаёт от замыкающего; на развилке ждём всех; сказать «стоп» может любой.
5. **Вопросы.** Попроси кого-нибудь повторить время поворота.

## В пути: замечай мелочи

| Что заметил | Что это может значить | Что делать |
|---|---|---|
| кто-то замолчал и отстаёт | устал, замёрз, стесняется сказать | привал, перекус, забрать часть груза |
| спотыкается, бормочет, не может застегнуть молнию | начинается переохлаждение | укрытие, сухая одежда, еда, повернуть назад |
| красное лицо, болит голова, не пьёт | перегрев | тень, вода, отдых |
| слишком громко шутит на узком месте | страх | идти рядом, дать простое дело |

Скорость группы задаёт самый медленный. Когда передние встали отдохнуть, последние ещё не отдыхали: привал **начинается**, когда они подошли.

## Как говорить

Говори, что делать, а не чего не делать: «Поставь ногу на большой камень» полезнее, чем «Не поскользнись!». Никогда не смейся над страхом. Хвали того, кто рано сказал, что что-то не так.

## Границы твоей роли

~~~sim
safety level=adult
- До 18 лет ты ведёшь группу только вместе с ответственным взрослым. Последнее слово за ним.
- Во многих странах руководителей учат и проверяют: они ведут журнал походов, проходят курс первой помощи и сдают экзамен по навигации и заботе о группе.
- Никогда не веди людей туда, где сам не был, или по маршруту на пределе собственных умений.
~~~

~~~sim
sort
За каким руководителем ты бы пошёл?
# Хороший руководитель | Опасный руководитель
- Ждёт последнего и только потом начинает привал = 1
- Проверяет куртки на старте = 1
- Меняет план из-за прогноза = 1
- «Ты медленный, догонишь наверху» = 2
- «Обещали вершину — значит, дойдём» = 2
- Держит время поворота в секрете = 2
> Цель — чтобы все вернулись и захотели пойти снова.
~~~

## Задания

1. Проведи для семьи пятиминутный инструктаж перед обычной прогулкой.
2. Побудь день замыкающим и запиши, что заметил.
3. Переделай в полезные подсказки: «Не упади!», «Не бойся!», «Не тащись!»`,
  },
  [
    q(t("A member of your group stumbles, mumbles and can't close a zip on a cold wet day. What do you suspect?", "Ցուրտ ու թաց օրը խմբի անդամը սայթաքում է, անհասկանալի է խոսում և չի կարողանում փակել շղթան։ Ի՞նչ ես կասկածում։", "В холодный мокрый день участник спотыкается, бормочет и не может застегнуть молнию. Что ты подозреваешь?"), [t("Laziness", "Ծուլություն", "Лень"), t("Food poisoning", "Սննդային թունավորում", "Пищевое отравление"), t("Beginning hypothermia", "Սկսվող գերսառեցում", "Начинающееся переохлаждение")], 2, t("Clumsy hands and unclear speech are early signs that the body is cooling down.", "Անճարակ ձեռքերն ու անհասկանալի խոսքը վաղ նշաններ են, որ մարմինը սառչում է։", "Неловкие руки и невнятная речь — ранние признаки того, что тело остывает.")),
    q(t("When does a rest break begin?", "Ե՞րբ է սկսվում հանգստի ընդմիջումը։", "Когда начинается привал?"), [t("When the last walker arrives", "Երբ հասնում է վերջին քայլողը", "Когда подошёл последний"), t("When the first walker sits down", "Երբ նստում է առաջին քայլողը", "Когда сел первый"), t("Exactly on the hour", "Ուղիղ ժամի գլխին", "Ровно в начале часа")], 0, t("Otherwise the slowest, who need rest most, get none at all.", "Հակառակ դեպքում ամենադանդաղները, որոնց ամենաշատն է հանգիստ պետք, ընդհանրապես չեն հանգստանա։", "Иначе самые медленные, кому отдых нужнее всех, вообще не отдохнут.")),
    q(t("Which instruction helps a frightened person on a narrow path most?", "Նեղ արահետին վախեցած մարդուն ո՞ր խոսքն է ամենաշատն օգնում։", "Какая фраза больше всего поможет испуганному человеку на узкой тропе?"), [t("\"Don't look down!\"", "«Ներքև մի՛ նայիր»", "«Не смотри вниз!»"), t("\"Put your left foot on that flat stone\"", "«Ձախ ոտքդ դի՛ր այն հարթ քարին»", "«Поставь левую ногу на тот плоский камень»"), t("\"Everyone else has passed already!\"", "«Մյուսներն արդեն անցել են»", "«Все остальные уже прошли!»"), t("\"What are you afraid of?\"", "«Ինչի՞ց ես վախենում»", "«Чего ты боишься?»")], 1, t("A clear small task gives the mind something to do and shows the next safe step.", "Պարզ փոքր խնդիրը զբաղեցնում է միտքը և ցույց է տալիս հաջորդ ապահով քայլը։", "Ясная маленькая задача занимает ум и показывает следующий безопасный шаг.")),
    q(t("Why does the leader ask about medicines before the hike?", "Ինչո՞ւ է ղեկավարն արշավից առաջ հարցնում դեղերի մասին։", "Зачем руководитель до похода спрашивает о лекарствах?"), [t("To take them away", "Որ վերցնի դրանք", "Чтобы их забрать"), t("To leave ill people at home", "Որ հիվանդներին թողնի տանը", "Чтобы оставить больных дома"), t("To write about it in the group chat", "Որ գրի խմբի չատում", "Чтобы написать об этом в чате группы"), t("To know what to do and where the medicine is if someone falls ill", "Որ իմանա՝ ինչ անել և որտեղ է դեղը, եթե մեկը վատանա", "Чтобы знать, что делать и где лекарство, если кому-то станет плохо")], 3, t("Private information is used for safety and is not passed on to others.", "Անձնական տեղեկությունն օգտագործում են անվտանգության համար և ուրիշներին չեն փոխանցում։", "Личные сведения нужны для безопасности, и другим их не передают.")),
  ],
);

const turnBack = lesson(
  "the-courage-to-turn-back",
  ["The courage to turn back", "Հետ դառնալու քաջությունը", "Смелость повернуть назад"],
  {
    en: ["Know the traps of thinking on the way to a summit", "Set limits beforehand", "Say \"no\" in a group and be heard"],
    hy: ["Իմանալ գագաթի ճանապարհին մտածողության թակարդները", "Սահմանները նախապես որոշել", "Խմբում «ոչ» ասել և լսելի լինել"],
    ru: ["Знать ловушки мышления на пути к вершине", "Заранее ставить границы", "Говорить в группе «нет» и быть услышанным"],
  },
  {
    en: `When accidents in the mountains are studied, it often turns out that the group had enough knowledge. It saw the cloud, knew the time and went on anyway. Why?

## Five traps

1. **"We're almost there."** The closer the goal, the harder it is to stop. Climbers call it summit fever.
2. **"We've come so far."** Money and a long drive have already been spent. But the storm does not know what your petrol cost.
3. **"We've always done it like this."** Ten lucky times prove luck, not safety.
4. **"The others are going too."** Their group may know something, or may be making the same mistake.
5. **"The leader knows best."** Everyone sees the danger and everyone keeps silent, waiting for the leader. The leader takes silence for agreement.

## Decide in the valley

At the summit you are tired, cold and excited, so decide at home, in the form **"if… then"**:

- If it is 11:30 and we are not on the summit, we turn round.
- If we hear thunder, we go down.
- If someone's headache gets worse, we all lose height.
- If two people have wet clothes and there is wind, we go to the car.

Write these limits on the route card and read them out at the start. Then on the mountain you do not argue about **whether** to turn round. You only check whether the condition has come true.

## One voice is enough

Make a rule: to go on, **everyone** must agree; to turn round, **one** is enough. At each checkpoint the leader asks each person by name, beginning with the least experienced: "Are you for going on? What worries you?"

Do you want to say no, but it is awkward? Use three steps: **what I see** ("the cloud has covered the pass"), **what I'm afraid of** ("we won't see the way down"), **what I propose** ("let's go down to the lake and wait").

## Afterwards

Discuss turning round as calmly as a summit: what did we notice, when did we decide, would we decide earlier next time? A group where people are not laughed at for caution lives longer.

~~~sim
safety level=care
- Never split the group into "strong" and "weak" on the way to a summit. If one person goes down, someone goes with them, and there must be enough people and skills in both parts.
~~~

~~~sim
sort
A reason or a trap?
# A real reason | A trap
- The slope is dry and we are an hour ahead of time = 1
- The forecast was confirmed this morning = 1
- "We drove four hours!" = 2
- "That group is going up" = 2
- "Only 15 minutes left" when the time is up = 2
> A reason speaks about the mountain and the people. A trap speaks about pride, money and other people.
~~~

## Practice

1. Write five "if… then" limits for your next hike.
2. Remember a situation where everyone saw a mistake and no one spoke. What would you say now?
3. Practise the three-step phrase with a friend.`,
    hy: `Երբ ուսումնասիրում են լեռներում պատահած դժբախտությունները, հաճախ պարզվում է, որ խումբը բավարար գիտելիք ուներ։ Տեսել է ամպը, գիտեր ժամը և, այնուամենայնիվ, շարունակել է։ Ինչո՞ւ։

## Հինգ թակարդ

1. **«Գրեթե հասել ենք»։** Որքան մոտ է նպատակը, այնքան դժվար է կանգնելը։ Լեռնագնացները դա «գագաթի տենդ» են անվանում։
2. **«Այսքան ճանապարհ ենք եկել»։** Գումարն ու երկար ճանապարհն արդեն ծախսված են։ Բայց ամպրոպը չգիտե՝ որքան արժեր ձեր բենզինը։
3. **«Միշտ այսպես ենք արել»։** Տասը հաջող անգամն ապացուցում է բախտը, ոչ թե անվտանգությունը։
4. **«Ուրիշներն էլ են գնում»։** Գուցե նրանք մի բան գիտեն, գուցե նույն սխալն են անում։
5. **«Ղեկավարն ավելի լավ գիտի»։** Բոլորը տեսնում են վտանգը և լռում՝ սպասելով ղեկավարին։ Իսկ ղեկավարը լռությունը համաձայնություն է համարում։

## Որոշի՛ր հովտում

Գագաթի մոտ հոգնած ես, մրսում ես և հուզված ես, ուստի որոշի՛ր տանը՝ **«եթե… ապա»** ձևով․

- Եթե ժամը 11:30 է, և գագաթին չենք, հետ ենք դառնում։
- Եթե որոտ ենք լսում, իջնում ենք։
- Եթե մեկի գլխացավն ուժեղանում է, բոլորս ենք իջնում։
- Եթե երկու հոգու հագուստը թաց է, և քամի կա, գնում ենք մեքենայի մոտ։

Այս սահմանները գրի՛ր երթուղու քարտի վրա և մեկնարկին բարձրաձայն կարդա՛։ Այդ դեպքում լեռան վրա չեք վիճի՝ հետ դառնա՞լ, **թե՞ ոչ**։ Միայն կստուգեք՝ պայմանը կատարվե՞լ է։

## Մեկ ձայնը բավական է

Կանոն սահմանի՛ր․ շարունակելու համար պետք է **բոլորի** համաձայնությունը, հետ դառնալու համար բավական է **մեկը**։ Ամեն ստուգակետում ղեկավարն անունով հարցնում է յուրաքանչյուրին՝ սկսելով ամենաանփորձից․ «Համաձա՞յն ես շարունակել։ Ի՞նչն է քեզ անհանգստացնում»։

Ուզում ես «ոչ» ասել, բայց անհարմա՞ր է։ Օգտագործի՛ր երեք քայլ․ **ինչ եմ տեսնում** («ամպը ծածկել է լեռնանցքը»), **ինչից եմ վախենում** («իջնելու ճանապարհը չենք տեսնի»), **ինչ եմ առաջարկում** («իջնենք լճի մոտ և սպասենք»)։

## Հետո

Հետ դառնալը քննարկե՛ք նույնքան հանգիստ, որքան գագաթը․ ինչ նկատեցինք, երբ որոշեցինք, հաջորդ անգամ ավելի շո՞ւտ կորոշեինք։ Այն խումբը, որտեղ զգուշության համար չեն ծաղրում, ավելի երկար է ապրում։

~~~sim
safety level=care
- Գագաթի ճանապարհին խումբը երբեք մի՛ բաժանեք «ուժեղների» և «թույլերի»։ Եթե մեկն իջնում է, նրա հետ մեկն էլ է գնում, և երկու մասում էլ պետք է բավարար մարդիկ և հմտություններ լինեն։
~~~

~~~sim
sort
Պատճա՞ռ է, թե՞ թակարդ։
# Իսկական պատճառ | Թակարդ
- Լանջը չոր է, և մեկ ժամ շուտ ենք հասնում = 1
- Եղանակի լավ տեսությունն այսօր առավոտյան հաստատվել է = 1
- «Չորս ժամ մեքենա ենք վարել» = 2
- «Այն խումբը բարձրանում է» = 2
- «Միայն 15 րոպե է մնացել», երբ ժամանակը սպառվել է = 2
> Պատճառը խոսում է լեռան և մարդկանց մասին, թակարդը՝ հպարտության, փողի և ուրիշների։
~~~

## Առաջադրանքներ

1. Հաջորդ արշավիդ համար գրի՛ր հինգ «եթե… ապա» սահման։
2. Հիշի՛ր մի իրավիճակ, երբ բոլորը տեսնում էին սխալը, բայց ոչ ոք չէր խոսում։ Հիմա ի՞նչ կասեիր։
3. Ընկերոջդ հետ վարժի՛ր երեքքայլանոց խոսքը։`,
    ru: `Когда разбирают несчастные случаи в горах, часто выясняется, что знаний группе хватало. Она видела тучу, знала время и всё равно шла дальше. Почему?

## Пять ловушек

1. **«Мы почти пришли».** Чем ближе цель, тем труднее остановиться. Альпинисты называют это «вершинной лихорадкой».
2. **«Мы столько проехали».** Деньги и долгая дорога уже потрачены. Но гроза не знает, сколько стоил ваш бензин.
3. **«Мы всегда так делали».** Десять удачных раз доказывают везение, а не безопасность.
4. **«Другие ведь идут».** Может, они что-то знают, а может, делают ту же ошибку.
5. **«Руководителю виднее».** Все видят опасность и все молчат, ожидая руководителя. А он принимает молчание за согласие.

## Решай в долине

Наверху ты устал, замёрз и взволнован, поэтому решай дома, в форме **«если… то»**:

- Если 11:30, а мы не на вершине, — поворачиваем.
- Если слышим гром — спускаемся.
- Если у кого-то усиливается головная боль — вниз идут все.
- Если у двоих мокрая одежда и дует ветер — идём к машине.

Запиши эти границы на карточке и прочитай вслух на старте. Тогда на горе вы не спорите, **поворачивать ли**. Вы только проверяете, выполнилось ли условие.

## Одного голоса достаточно

Введи правило: чтобы идти дальше, нужны голоса **всех**, чтобы повернуть, хватит **одного**. На каждой контрольной точке руководитель спрашивает каждого по имени, начиная с самого неопытного: «Ты за то, чтобы идти дальше? Что тебя беспокоит?»

Хочешь сказать «нет», но неловко? Три шага: **что вижу** («облако накрыло перевал»), **чего опасаюсь** («не увидим спуск»), **что предлагаю** («спустимся к озеру и подождём»).

## Потом

Обсудите поворот так же спокойно, как вершину: что заметили, когда решили, решили бы в следующий раз раньше? Группа, где не смеются над осторожностью, живёт дольше.

~~~sim
safety level=care
- Никогда не делите группу на «сильных» и «слабых» по пути к вершине. Если один спускается, с ним идёт ещё кто-то, и в обеих частях должно хватать людей и умений.
~~~

~~~sim
sort
Причина или ловушка?
# Настоящая причина | Ловушка
- Склон сухой, и мы опережаем план на час = 1
- Хороший прогноз утром подтвердился = 1
- «Мы четыре часа ехали!» = 2
- «Вон та группа поднимается» = 2
- «Осталось всего 15 минут», когда время вышло = 2
> Причина говорит о горе и людях, ловушка — о гордости, деньгах и чужих.
~~~

## Задания

1. Запиши пять границ «если… то» для следующего похода.
2. Вспомни случай, когда все видели ошибку, но молчали. Что бы ты сказал теперь?
3. Потренируй с другом фразу из трёх шагов.`,
  },
  [
    q(t("\"We drove four hours, we can't turn back now.\" What is wrong with this argument?", "«Չորս ժամ ճանապարհ ենք եկել, հիմա հետ դառնալ չենք կարող»։ Ի՞նչն է սխալ այս փաստարկում։", "«Мы ехали четыре часа, теперь нельзя повернуть». Что не так с этим доводом?"), [t("The drive should have been longer", "Ճանապարհը պետք է ավելի երկար լիներ", "Ехать надо было дольше"), t("The spent time does not change the danger ahead", "Ծախսված ժամանակը չի փոխում առջևի վտանգը", "Потраченное время не меняет опасности впереди"), t("Nothing, it is a good reason", "Ոչինչ, լավ պատճառ է", "Ничего, это хорошая причина")], 1, t("What has been spent is gone either way; only what lies ahead should decide.", "Ծախսվածը միևնույն է չես վերադարձնի, պետք է որոշի միայն այն, ինչ առջևում է։", "Потраченного не вернуть в любом случае, решать должно только то, что впереди.")),
    q(t("Which rule makes it easiest for a beginner to stop a dangerous plan?", "Ո՞ր կանոնն է ամենաշատն օգնում, որ սկսնակը կանգնեցնի վտանգավոր պլանը։", "Какое правило больше всего помогает новичку остановить опасный план?"), [t("The majority decides", "Որոշում է մեծամասնությունը", "Решает большинство"), t("The strongest decides", "Որոշում է ամենաուժեղը", "Решает самый сильный"), t("Beginners don't vote", "Սկսնակները չեն քվեարկում", "Новички не голосуют"), t("One vote is enough to turn round", "Հետ դառնալու համար մեկ ձայնը բավական է", "Чтобы повернуть, хватает одного голоса")], 3, t("The person who notices danger first is often not the loudest one.", "Վտանգն առաջինը նկատողը հաճախ ամենաբարձրաձայնը չէ։", "Тот, кто первым заметил опасность, часто не самый громкий.")),
    q(t("Why decide on a turn-round time at home and not on the mountain?", "Ինչո՞ւ հետ դառնալու ժամը որոշել տանը, ոչ թե լեռան վրա։", "Почему время поворота определяют дома, а не на горе?"), [t("At home you think more calmly and clearly", "Տանն ավելի հանգիստ և պարզ ես մտածում", "Дома думается спокойнее и яснее"), t("There are no clocks on a mountain", "Լեռան վրա ժամացույց չկա", "На горе нет часов"), t("The law requires it", "Օրենքն է պահանջում", "Так требует закон")], 0, t("Tiredness, cold and excitement near the goal spoil decisions.", "Հոգնածությունը, ցուրտն ու նպատակի մոտ հուզմունքը վատացնում են որոշումները։", "Усталость, холод и азарт рядом с целью портят решения.")),
    q(t("Which sentence follows the \"see – fear – propose\" pattern?", "Ո՞ր խոսքն է կառուցված «տեսնում եմ – վախենում եմ – առաջարկում եմ» ձևով։", "Какая фраза построена по схеме «вижу — опасаюсь — предлагаю»?"), [t("\"You are always taking risks!\"", "«Դու միշտ ռիսկի ես գնում»", "«Ты вечно рискуешь!»"), t("\"Whatever, do as you like\"", "«Լավ, ինչ ուզում եք, արեք»", "«Ладно, делайте что хотите»"), t("\"The stream has risen, we may be swept away, let's go round by the bridge\"", "«Առուն վարարել է, կարող է մեզ քշել, գնանք կամրջով»", "«Ручей поднялся, нас может снести, давайте обойдём по мосту»")], 2, t("It names a fact, a danger and a way out, so it is hard to brush aside and easy to accept.", "Այն նշում է փաստը, վտանգը և ելքը, ուստի դժվար է անտեսել և հեշտ է ընդունել։", "В ней факт, опасность и выход, поэтому от неё трудно отмахнуться и легко согласиться.")),
  ],
);

const emergency = lesson(
  "mountain-emergency",
  ["An emergency far from the road", "Արտակարգ դեպք՝ ճանապարհից հեռու", "ЧП вдали от дороги"],
  {
    en: ["Act in the right order after an accident", "Pass on a message that rescuers can use", "Keep a casualty and a group warm until help comes"],
    hy: ["Դժբախտ դեպքից հետո գործել ճիշտ հերթականությամբ", "Փրկարարներին հասկանալի հաղորդում տալ", "Տուժածին և խմբին տաք պահել մինչև օգնության գալը"],
    ru: ["Действовать после несчастного случая в правильном порядке", "Передавать сообщение, полезное спасателям", "Держать пострадавшего и группу в тепле до помощи"],
  },
  {
    en: `In a city an ambulance comes in minutes. In the mountains help may need **several hours**, sometimes until the next morning. In that time the cold is often more dangerous than the injury itself.

## The first ten minutes

1. **Stop.** Take three breaths. Send everyone to a safe place: no stones falling, no edge.
2. **Is it safe to come up** to the injured person? A second casualty helps no one.
3. **Life first**: severe bleeding, consciousness, breathing.
4. **Call 112.** In Armenia 911 also works. No signal? Try again higher up or from another phone: an emergency call can go through any network that is available. Send an SMS to the person at home too.
5. **Warmth**: insulate from the ground **at once**, before you study the ankle.

## What to say

| Question | Example |
|---|---|
| Where? | coordinates 40.4725, 44.1830; on the path from the lake to the southern summit |
| What happened? | fell 3 m, leg broken, conscious |
| Who? | girl, 16; seven more people, all well |
| When? | at 13:20 |
| Conditions? | wind, fog, 3500 m, no flat place |
| Your number? | battery 40%, second phone number… |

The operator hangs up first. Then switch off everything except calls and wait for them to ring back.

## Without a phone

The international mountain distress signal is **six signals a minute** (whistle, torch, shouts), then a minute's pause, and again. The reply is **three signals a minute**. If you see a helicopter and need help, raise both arms in the shape of the letter **Y** ("yes").

Send someone for help only if there is no other way: **two people**, with a written note and the place marked on a map. Someone always stays with the casualty.

## Cold: the quiet enemy

An injured person who isn't moving cools down quickly even in summer. Put mats, rucksacks and ropes **under** them, dry clothes and a sleeping bag on top, a hat on the head, a foil blanket outside. Give a warm sweet drink only if they are fully conscious and can swallow, and if they are not expected to need surgery.

If shivering stops, the person mumbles and becomes sleepy, that is **severe hypothermia**: handle them very gently, keep them lying down, don't rub them, don't make them walk, and tell 112.

~~~sim
safety level=care
- Don't move a person with a possible back or neck injury unless there is danger to life.
- The rest of the group also freezes: put on everything you have, eat, sit close together.
- Take a first-aid course with an instructor before you lead others.
~~~

~~~sim
sort
Which comes first?
# Straight away | Later
- Move out from under falling stones = 1
- Stop severe bleeding = 1
- Put a mat under the casualty = 1
- Photograph the scene = 2
- Discuss who is to blame = 2
- Pack the tent = 2
> Safety, life, call, warmth. All the rest can wait.
~~~

## Practice

1. Fill in the table for an imaginary accident at a place you know and "call" a friend.
2. Practise the signal: six torch flashes a minute, then a minute's pause.
3. Time how long it takes to insulate a friend from the ground with what is in three rucksacks.`,
    hy: `Քաղաքում շտապօգնությունը հասնում է րոպեների ընթացքում։ Լեռներում օգնությունը կարող է **մի քանի ժամ** պահանջել, երբեմն՝ մինչև հաջորդ առավոտ։ Այդ ընթացքում ցուրտը հաճախ ավելի վտանգավոր է, քան բուն վնասվածքը։

## Առաջին տասը րոպեն

1. **Կանգնի՛ր։** Երեք խորը շունչ քաշի՛ր։ Բոլորին ուղարկի՛ր ապահով տեղ, որտեղ քարեր չեն ընկնում և եզր չկա։
2. **Տուժածին մոտենալն անվտա՞նգ է։** Երկրորդ տուժածը ոչ ոքի չի օգնի։
3. **Նախ կյանքը**՝ ուժեղ արյունահոսություն, գիտակցություն, շնչառություն։
4. **Զանգի՛ր 112։** Հայաստանում գործում է նաև 911-ը։ Կապ չկա՞։ Նորից փորձի՛ր ավելի բարձրից կամ ուրիշ հեռախոսով․ շտապ զանգը կարող է անցնել ցանկացած հասանելի ցանցով։ SMS ուղարկի՛ր նաև տանը մնացած մարդուն։
5. **Ջերմություն**՝ **անմիջապես** մեկուսացրո՛ւ գետնից, նախքան ոտքը զննելը։

## Ինչ ասել

| Հարցը | Օրինակ |
|---|---|
| Որտե՞ղ | կոորդինատները՝ 40.4725, 44.1830, լճից հարավային գագաթ տանող արահետին |
| Ի՞նչ է պատահել | ընկել է 3 մետրից, ոտքը կոտրված է, գիտակցության մեջ է |
| Ո՞վ | աղջիկ, 16 տարեկան, ևս յոթ հոգի կա, բոլորը լավ են |
| Ե՞րբ | ժամը 13:20-ին |
| Պայմանները | քամի, մառախուղ, 3500 մ, հարթ տեղ չկա |
| Համարդ | մարտկոցը 40% է, երկրորդ հեռախոսի համարը… |

Առաջինն անջատում է օպերատորը։ Հետո անջատի՛ր ամեն ինչ, բացի զանգերից, և սպասի՛ր, որ նրանք հետ զանգեն։

## Առանց հեռախոսի

Լեռնային աղետի միջազգային ազդանշանը **րոպեում վեց ազդանշան** է (սուլիչ, լապտեր, ձայն), հետո մեկ րոպե դադար և նորից։ Պատասխանը **րոպեում երեք ազդանշան** է։ Եթե ուղղաթիռ ես տեսնում և օգնություն է պետք, երկու ձեռքդ վեր բարձրացրո՛ւ՝ **Y** տառի ձևով («այո»)։

Օգնության հետևից մարդ ուղարկե՛ք միայն այն դեպքում, երբ ուրիշ ելք չկա․ **երկու հոգու**, գրավոր հաղորդումով և քարտեզի վրա նշած տեղով։ Տուժածի մոտ միշտ մեկը մնում է։

## Ցուրտը՝ լուռ թշնամին

Անշարժ տուժածն արագ սառչում է նույնիսկ ամռանը։ Նրա **տակ** դրե՛ք գորգիկներ, ուսապարկեր, պարաններ, վրայից՝ չոր հագուստ և քնապարկ, գլխին՝ գլխարկ, դրսից՝ փրկարարական փայլաթիթեղե ծածկոց։ Տաք քաղցր ըմպելիք տվե՛ք միայն այն դեպքում, երբ մարդը լրիվ գիտակցության մեջ է, կարողանում է կուլ տալ, և վիրահատություն հավանաբար պետք չի գա։

Եթե դողը դադարում է, մարդը փնթփնթում է և քնկոտ դառնում, դա **ծանր գերսառեցում** է․ շատ զգո՛ւյշ վարվեք, պառկա՛ծ պահեք, մի՛ շփեք, մի՛ ստիպեք քայլել և տեղեկացրե՛ք 112-ին։

~~~sim
safety level=care
- Մի՛ տեղաշարժեք մեջքի կամ պարանոցի հնարավոր վնասվածքով մարդուն, եթե կյանքին վտանգ չի սպառնում։
- Խմբի մյուս անդամներն էլ են մրսում․ հագե՛ք ունեցածը, կերե՛ք, նստե՛ք իրար մոտ։
- Ուրիշներին ղեկավարելուց առաջ հրահանգչի հետ անցի՛ր առաջին օգնության դասընթաց։
~~~

~~~sim
sort
Ո՞րն է առաջինը։
# Անմիջապես | Հետո
- Դուրս գալ ընկնող քարերի տակից = 1
- Դադարեցնել ուժեղ արյունահոսությունը = 1
- Գորգիկ դնել տուժածի տակ = 1
- Լուսանկարել դեպքի վայրը = 2
- Քննարկել, թե ով է մեղավոր = 2
- Հավաքել վրանը = 2
> Անվտանգություն, կյանք, զանգ, ջերմություն։ Մնացածը կսպասի։
~~~

## Առաջադրանքներ

1. Քեզ ծանոթ վայրում հորինված դեպքի համար լրացրո՛ւ աղյուսակը և «զանգի՛ր» ընկերոջդ։
2. Վարժի՛ր ազդանշանը՝ լապտերի վեց փայլատակում մեկ րոպեում, հետո մեկ րոպե դադար։
3. Չափի՛ր, թե որքան ժամանակում կարող ես ընկերոջդ մեկուսացնել գետնից երեք ուսապարկի պարունակությամբ։`,
    ru: `В городе скорая приезжает за минуты. В горах помощь может идти **несколько часов**, иногда до следующего утра. За это время холод часто опаснее самой травмы.

## Первые десять минут

1. **Стой.** Сделай три вдоха. Отправь всех в безопасное место: где не падают камни и нет края.
2. **Безопасно ли подойти** к пострадавшему? Второй пострадавший никому не поможет.
3. **Сначала жизнь**: сильное кровотечение, сознание, дыхание.
4. **Звони 112.** В Армении работает и 911. Нет связи? Попробуй выше по склону или с другого телефона: экстренный вызов может пройти через любую доступную сеть. Отправь SMS и человеку дома.
5. **Тепло**: **сразу** изолируй от земли, раньше чем разглядывать ногу.

## Что говорить

| Вопрос | Пример |
|---|---|
| Где? | координаты 40.4725, 44.1830; тропа от озера к южной вершине |
| Что случилось? | упала с 3 м, сломана нога, в сознании |
| Кто? | девушка, 16 лет; ещё семь человек, все целы |
| Когда? | в 13:20 |
| Условия? | ветер, туман, 3500 м, ровного места нет |
| Твой номер? | батарея 40%, номер второго телефона… |

Первым трубку кладёт оператор. Потом выключи всё, кроме звонков, и жди, что перезвонят.

## Без телефона

Международный сигнал бедствия в горах — **шесть сигналов в минуту** (свисток, фонарь, крик), минута паузы и снова. Ответ — **три сигнала в минуту**. Если видишь вертолёт и нужна помощь, подними обе руки буквой **Y** («да»).

Посылай за помощью, только если иначе нельзя: **двоих**, с запиской и отметкой на карте. С пострадавшим всегда кто-то остаётся.

## Холод, тихий враг

Пострадавший, который не двигается, быстро остывает даже летом. **Под него** положи коврики, рюкзаки, верёвки, сверху — сухую одежду и спальник, на голову — шапку, снаружи — спасательное одеяло из фольги. Тёплое сладкое питьё давай, только если человек в полном сознании, может глотать и вряд ли понадобится операция.

Если дрожь прекратилась, человек бормочет и становится сонным, это **тяжёлое переохлаждение**: обращайся очень бережно, держи лёжа, не растирай, не заставляй идти и сообщи 112.

~~~sim
safety level=care
- Не двигай человека с возможной травмой спины или шеи, если нет угрозы жизни.
- Остальные тоже мёрзнут: наденьте всё, что есть, поешьте, сядьте рядом.
- Прежде чем вести других, пройди курс первой помощи с инструктором.
~~~

~~~sim
sort
Что сначала?
# Сразу | Потом
- Уйти из-под падающих камней = 1
- Остановить сильное кровотечение = 1
- Подложить под пострадавшего коврик = 1
- Сфотографировать место = 2
- Обсудить, кто виноват = 2
- Собрать палатку = 2
> Безопасность, жизнь, звонок, тепло. Остальное подождёт.
~~~

## Задания

1. Заполни таблицу для выдуманного случая в знакомом месте и «позвони» другу.
2. Потренируй сигнал: шесть вспышек фонаря за минуту, потом минута паузы.
3. Засеки, за сколько ты изолируешь друга от земли тем, что есть в трёх рюкзаках.`,
  },
  [
    q(t("What is the international mountain distress signal?", "Ո՞րն է լեռնային աղետի միջազգային ազդանշանը։", "Каков международный сигнал бедствия в горах?"), [t("One long whistle", "Մեկ երկար սուլոց", "Один длинный свисток"), t("Three signals a minute", "Րոպեում երեք ազդանշան", "Три сигнала в минуту"), t("Six signals a minute, then a minute's pause", "Րոպեում վեց ազդանշան, հետո մեկ րոպե դադար", "Шесть сигналов в минуту, потом минута паузы"), t("Shouting without stopping", "Անդադար գոռալ", "Кричать без остановки")], 2, t("Three signals a minute is the reply: you have been noticed.", "Րոպեում երեք ազդանշանը պատասխանն է․ քեզ նկատել են։", "Три сигнала в минуту — это ответ: вас заметили.")),
    q(t("Your friend has broken a leg at 3000 m and help will take hours. What should you do about the cold?", "Ընկերդ 3000 մետրում ոտքը կոտրել է, և օգնությունը ժամեր կպահանջի։ Ի՞նչ անել ցրտի դեմ։", "На 3000 м друг сломал ногу, помощь придёт через несколько часов. Что делать с холодом?"), [t("Put mats and rucksacks under him and cover him", "Տակը գորգիկներ և ուսապարկեր դնել ու ծածկել", "Подложить коврики и рюкзаки и укрыть"), t("Rub his skin with snow", "Մաշկը ձյունով շփել", "Растереть кожу снегом"), t("Make him walk about", "Ստիպել, որ քայլի", "Заставить ходить")], 0, t("Most heat goes into the ground, so insulation underneath comes first.", "Ջերմության մեծ մասը գնում է գետնին, ուստի առաջինը տակը մեկուսացնելն է։", "Больше всего тепла уходит в землю, поэтому сначала изолируют снизу.")),
    q(t("A cold, wet hiker has stopped shivering and is getting sleepy. What does it mean?", "Թրջված, սառած արշավականն այլևս չի դողում և քնկոտ է դառնում։ Ի՞նչ է դա նշանակում։", "Замёрзший мокрый турист перестал дрожать и становится сонным. Что это значит?"), [t("He has warmed up", "Տաքացել է", "Он согрелся"), t("He is simply bored", "Պարզապես ձանձրանում է", "Ему просто скучно"), t("He should run a little", "Պետք է մի քիչ վազի", "Ему надо пробежаться"), t("Severe hypothermia: handle gently and call 112", "Ծանր գերսառեցում է․ զգույշ վարվել և զանգել 112", "Тяжёлое переохлаждение: обращаться бережно и звонить 112")], 3, t("The body has no more energy for shivering. Rough movement can disturb the heart.", "Մարմինն այլևս ուժ չունի դողալու։ Կտրուկ շարժումները կարող են խանգարել սրտի աշխատանքը։", "У тела кончились силы на дрожь. Резкие движения могут нарушить работу сердца.")),
    q(t("Which part of an emergency message matters most if the connection may break off?", "Եթե կապը կարող է ընդհատվել, շտապ հաղորդման ո՞ր մասն է ամենակարևորը։", "Какая часть сообщения важнее всего, если связь может прерваться?"), [t("Your surname", "Ազգանունդ", "Твоя фамилия"), t("Where you are", "Որտեղ եք դուք", "Где вы находитесь"), t("Who is to blame", "Ով է մեղավոր", "Кто виноват")], 1, t("If rescuers know the place, they can set out even without the rest.", "Եթե փրկարարները գիտեն տեղը, կարող են ճանապարհ ընկնել նույնիսկ առանց մնացածի։", "Зная место, спасатели могут выехать даже без остального.")),
  ],
);

export const hikingGrade10: CourseSeed = {
  subject: "hiking",
  grade: 10,
  title: t("Hiking · Grade 10 · Planning and leading in the mountains", "Արշավ · 10-րդ դասարան · Լեռնային արշավի պլանավորում և ղեկավարում", "Походы · 10 класс · Планирование и руководство в горах"),
  description: t(
    "Experimental course. Choose a route from Dilijan to Aragats, plan it leg by leg, understand altitude, storms and fog, lead a group, turn back in time and act in an emergency.",
    "Փորձարարական դասընթաց։ Ընտրել երթուղի Դիլիջանից մինչև Արագած, պլանավորել այն հատված առ հատված, հասկանալ բարձրությունը, ամպրոպն ու մառախուղը, ղեկավարել խումբը, ժամանակին հետ դառնալ և գործել արտակարգ իրավիճակում։",
    "Экспериментальный курс. Выбрать маршрут от Дилижана до Арагаца, спланировать его по участкам, понимать высоту, грозу и туман, вести группу, вовремя повернуть и действовать при ЧП.",
  ),
  curriculumNotes: hikingNotes,
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    {
      title: t("Choose and plan", "Ընտրել և պլանավորել", "Выбрать и спланировать"),
      summary: t("Three mountain areas of Armenia and a route card.", "Հայաստանի երեք լեռնային վայր և երթուղու քարտ։", "Три горных района Армении и маршрутная карточка."),
      lessons: [routes, plan],
    },
    {
      title: t("Dangers of the heights", "Բարձունքների վտանգները", "Опасности высоты"),
      summary: t("Altitude, lightning and fog.", "Բարձրություն, կայծակ և մառախուղ։", "Высота, молнии и туман."),
      lessons: [altitude, storm, navigation],
    },
    {
      title: t("Leading people", "Մարդկանց առաջնորդելը", "Вести людей"),
      summary: t("Care for the group, decisions and emergencies.", "Հոգածություն խմբի հանդեպ, որոշումներ և արտակարգ դեպքեր։", "Забота о группе, решения и ЧП."),
      lessons: [leader, turnBack, emergency],
    },
  ],
};
