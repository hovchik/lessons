import { lesson, order, q, t, type CourseSeed } from "../../types";
import { hikingNotes } from "./notes";

/**
 * Sources, checked 24 December 2026:
 * - Transcaucasian Trail, "Stay safe" and the Dilijan National Park trail notes (red and white blazes,
 *   dogs, ticks, giant hogweed): transcaucasiantrail.org
 * - Rescue Service of Armenia, "Snakes around us" (4 venomous species; stay calm, no cutting,
 *   no sucking, no tourniquet): rescue.mia.gov.am
 * - Leave No Trace, the seven principles: lnt.org, nps.gov
 * - Armenia is moving to the single number 112; 911, 101 and 102 redirect to it: armenpress.am
 */

const planAWalk = lesson(
  "plan-a-day-walk",
  ["Plan a day walk", "Պլանավորիր մեկօրյա քայլարշավ", "Планируем однодневный поход"],
  {
    en: ["Choose a walk that fits the slowest walker", "Work out when to start and when to turn round", "Leave a message about your route"],
    hy: ["Ընտրել ամենադանդաղ քայլողին հարմար երթուղի", "Հաշվել, թե երբ դուրս գալ և երբ հետ դառնալ", "Հաղորդում թողնել երթուղու մասին"],
    ru: ["Выбирать маршрут по силам самого медленного", "Рассчитывать время выхода и время поворота назад", "Оставлять сообщение о маршруте"],
  },
  {
    en: `A good walk begins at the kitchen table the evening before. Ten minutes of planning saves hours of trouble.

~~~sim
safety level=adult
- Go on a hike only with an adult who knows the route.
- Save the emergency number: **112**. In Armenia 911 also works.
- If the forecast promises a storm, move the walk to another day.
~~~

## Four questions

1. **Who is going?** The group walks at the speed of its slowest member. Plan for that person, not for the fastest.
2. **Where?** For a first walk choose a marked path of 5–8 km without a big climb.
3. **When?** Look up the time of sunset and be back at least two hours before it.
4. **What if?** Find the place where you could cut the walk short: a road, a village, a bus stop.

## Count the time

On an easy path children walk about **3 km in an hour**. Going uphill is slower. Add time for rest and lunch.

| Part of the day | Time |
|---|---|
| 6 km of walking | 2 hours |
| Rests and lunch | 1 hour |
| Spare time | 1 hour |
| **Together** | **4 hours** |

If you start at 10:00, you finish at about 14:00. Agree on a **turn-round time** too: if you have not reached the lake by 12:00, you turn back anyway. The lake will still be there next month.

## The message you leave

Tell someone who stays at home **where** you are going, **with whom**, **when** you will be back and **what to do** if you have not called by then. When you return, call them!

~~~sim
sort
Is it a good plan for a first walk?
# Good plan | Change it
- A marked path of 6 km = 1
- Start in the morning = 1
- A message left with Grandma = 1
- Start two hours before sunset = 2
- A plan made for the fastest boy = 2
- "We'll decide on the way" = 2
> A plan leaves spare time and lets someone at home know.
~~~

## Practice

1. With a parent, choose a walk near your home and write answers to the four questions.
2. Time how long you need for 1 km on an ordinary path.
3. Write the message you would leave at home.`,
    hy: `Լավ արշավը սկսվում է նախորդ երեկոյան՝ խոհանոցի սեղանի շուրջ։ Տասը րոպե պլանավորելը ժամերի դժվարություններից է փրկում։

~~~sim
safety level=adult
- Արշավի գնա՛ միայն այն մեծահասակի հետ, որը գիտի երթուղին։
- Հեռախոսիդ մեջ պահի՛ր արտակարգ ծառայությունների միասնական համարը՝ **112**։ Հայաստանում գործում է նաև 911-ը։
- Եթե ամպրոպ է սպասվում, արշավը տեղափոխի՛ր ուրիշ օր։
~~~

## Չորս հարց

1. **Ո՞վ է գալիս։** Խումբը քայլում է իր ամենադանդաղ անդամի արագությամբ։ Պլանավորի՛ր նրա համար, ոչ թե ամենաարագի։
2. **Ո՞ւր։** Առաջին անգամ ընտրի՛ր 5–8 կմ նշագծված արահետ՝ առանց մեծ վերելքի։
3. **Ե՞րբ։** Իմացի՛ր մայրամուտի ժամը և վերադարձի՛ր դրանից առնվազն երկու ժամ առաջ։
4. **Իսկ եթե՞։** Գտի՛ր այն տեղը, որտեղ կարելի է կրճատել ճանապարհը՝ խճուղի, գյուղ, կանգառ։

## Հաշվի՛ր ժամանակը

Հեշտ արահետով երեխաները **մեկ ժամում** անցնում են մոտ **3 կմ**։ Վերելքին ավելի դանդաղ են քայլում։ Ավելացրո՛ւ հանգստի և ճաշի ժամանակը։

| Օրվա մասը | Ժամանակը |
|---|---|
| 6 կմ քայլք | 2 ժամ |
| Հանգիստ և ճաշ | 1 ժամ |
| Պահուստային ժամանակ | 1 ժամ |
| **Միասին** | **4 ժամ** |

Եթե դուրս գաս 10:00-ին, կվերջացնես մոտ 14:00-ին։ Պայմանավորվե՛ք նաև **հետ դառնալու ժամի** մասին․ եթե մինչև 12:00-ն լիճ չեք հասել, միևնույն է, հետ եք դառնում։ Լիճը հաջորդ ամիս էլ այնտեղ կլինի։

## Հաղորդումը, որ թողնում ես

Տանը մնացողին ասա՛, թե **ուր** ես գնում, **ում հետ**, **երբ** կվերադառնաս և **ինչ անել**, եթե մինչև այդ ժամը չզանգես։ Իսկ երբ վերադառնաս, զանգի՛ր նրան։

~~~sim
sort
Առաջին արշավի համար լա՞վ պլան է։
# Լավ պլան է | Պետք է փոխել
- 6 կմ նշագծված արահետ = 1
- Դուրս գալ առավոտյան = 1
- Տատիկին թողած հաղորդում = 1
- Դուրս գալ մայրամուտից երկու ժամ առաջ = 2
- Պլան՝ ամենաարագ տղայի համար = 2
- «Ճանապարհին կորոշենք» = 2
> Լավ պլանը պահուստային ժամանակ ունի, և տանը գիտեն դրա մասին։
~~~

## Առաջադրանքներ

1. Ծնողիդ հետ ընտրի՛ր տանդ մոտ մի երթուղի և գրի՛ր չորս հարցի պատասխանները։
2. Չափի՛ր, թե որքան ժամանակում ես անցնում 1 կմ սովորական արահետով։
3. Գրի՛ր այն հաղորդումը, որը կթողնեիր տանը։`,
    ru: `Хороший поход начинается накануне вечером, за кухонным столом. Десять минут планирования избавят от многих часов неприятностей.

~~~sim
safety level=adult
- В поход ходи только со взрослым, который знает маршрут.
- Сохрани номер экстренных служб: **112**. В Армении работает и 911.
- Если обещают грозу, перенеси поход на другой день.
~~~

## Четыре вопроса

1. **Кто идёт?** Группа движется со скоростью самого медленного. Планируй для него, а не для самого быстрого.
2. **Куда?** Для первого раза выбери размеченную тропу 5–8 км без большого подъёма.
3. **Когда?** Узнай время заката и вернись хотя бы за два часа до него.
4. **А если?** Найди место, где путь можно сократить: дорогу, село, остановку.

## Считаем время

По лёгкой тропе дети проходят примерно **3 км в час**. В гору — медленнее. Добавь время на отдых и обед.

| Часть дня | Время |
|---|---|
| 6 км пути | 2 часа |
| Отдых и обед | 1 час |
| Запас | 1 час |
| **Всего** | **4 часа** |

Если выйти в 10:00, закончишь около 14:00. Договоритесь и о **времени поворота**: если к 12:00 вы не дошли до озера, всё равно поворачиваете назад. Озеро никуда не денется и через месяц.

## Сообщение, которое ты оставляешь

Скажи тому, кто остаётся дома, **куда** ты идёшь, **с кем**, **когда** вернёшься и **что делать**, если ты к этому времени не позвонишь. А когда вернёшься — позвони!

~~~sim
sort
Хороший ли это план для первого похода?
# Хороший план | Надо изменить
- Размеченная тропа 6 км = 1
- Выход утром = 1
- Сообщение, оставленное бабушке = 1
- Выход за два часа до заката = 2
- План для самого быстрого мальчика = 2
- «Решим по дороге» = 2
> В хорошем плане есть запас времени, и дома о нём знают.
~~~

## Задания

1. Вместе с родителями выбери маршрут рядом с домом и запиши ответы на четыре вопроса.
2. Засеки, за сколько ты проходишь 1 км по обычной тропе.
3. Напиши сообщение, которое ты оставишь дома.`,
  },
  [
    q(t("Whose speed should a group plan for?", "Ո՞ւմ արագությամբ պետք է պլանավորել խմբի քայլքը։", "На чью скорость рассчитывают поход группы?"), [t("The fastest walker's", "Ամենաարագ քայլողի", "Самого быстрого"), t("The slowest walker's", "Ամենադանդաղ քայլողի", "Самого медленного"), t("The leader's", "Խմբի ղեկավարի", "Руководителя")], 1, t("The group stays together, so it moves as fast as its slowest member.", "Խումբը միասին է մնում, ուստի շարժվում է ամենադանդաղ անդամի արագությամբ։", "Группа держится вместе, поэтому идёт со скоростью самого медленного.")),
    q(t("You agreed to turn round at 12:00. It is 12:00 and the lake is 'just ten minutes away'. What do you do?", "Պայմանավորվել եք հետ դառնալ 12:00-ին։ Ժամը 12:00 է, իսկ լիճը «ընդամենը տասը րոպեի վրա է»։ Ի՞նչ եք անում։", "Вы договорились повернуть в 12:00. Сейчас 12:00, а до озера «всего десять минут». Что делать?"), [t("Run to the lake", "Վազում եք դեպի լիճ", "Бежать к озеру"), t("Send the fastest one alone", "Ամենաարագին մենակ եք ուղարկում", "Послать самого быстрого одного"), t("Turn back as agreed", "Հետ եք դառնում, ինչպես պայմանավորվել եք", "Повернуть, как договорились")], 2, t("A turn-round time only works if you keep it even when the goal is near.", "Հետ դառնալու ժամն օգնում է միայն այն դեպքում, երբ այն պահում եք, նույնիսկ եթե նպատակը մոտ է։", "Время поворота помогает, только если его соблюдать, даже когда цель близко.")),
    q(t("A path is 9 km long. You walk 3 km in an hour and need 1 hour for rests. How long will it take?", "Արահետը 9 կմ է։ Մեկ ժամում անցնում եք 3 կմ, հանգստին պետք է 1 ժամ։ Որքա՞ն կտևի արշավը։", "Тропа 9 км. Вы проходите 3 км в час, на отдых нужен 1 час. Сколько займёт поход?"), [t("4 hours", "4 ժամ", "4 часа"), t("3 hours", "3 ժամ", "3 часа"), t("9 hours", "9 ժամ", "9 часов")], 0, t("9 ÷ 3 = 3 hours of walking, plus 1 hour of rest makes 4 hours.", "9 ÷ 3 = 3 ժամ քայլք, գումարած 1 ժամ հանգիստ՝ 4 ժամ։", "9 ÷ 3 = 3 часа ходьбы плюс 1 час отдыха — 4 часа.")),
    q(t("Which message to your family helps rescuers most?", "Ընտանիքիդ թողած ո՞ր հաղորդումն է ամենաշատն օգնում փրկարարներին։", "Какое сообщение семье больше всего поможет спасателям?"), [t("We are going to the mountains!", "Գնում ենք սար։", "Мы идём в горы!"), t("Back in the evening, don't worry", "Երեկոյան կգանք, չանհանգստանաք", "Вернёмся вечером, не волнуйтесь"), t("My phone will be on", "Հեռախոսս միացված կլինի", "Телефон будет включён"), t("Four of us walk from Gosh to Parz Lake, back by 16:00", "Չորսով Գոշից գնում ենք Պարզ լիճ, կվերադառնանք մինչև 16:00-ն", "Вчетвером идём из Гоша к озеру Парз, вернёмся к 16:00")], 3, t("It says who, where and when, so people know where to look and when to start worrying.", "Այն ասում է՝ ով, ուր և երբ․ պարզ է, թե որտեղ փնտրել և երբ անհանգստանալ։", "В нём есть кто, куда и когда: понятно, где искать и когда начинать беспокоиться.")),
  ],
  30,
);

const clothes = lesson(
  "clothes-and-shoes",
  ["Clothes and shoes for a walk", "Հագուստ և կոշիկ արշավի համար", "Одежда и обувь для похода"],
  {
    en: ["Dress in three layers", "Choose shoes that will not let you down", "Know why cotton is a poor choice"],
    hy: ["Հագնվել երեք շերտով", "Ընտրել հուսալի կոշիկ", "Իմանալ, թե ինչու բամբակը հարմար չէ"],
    ru: ["Одеваться в три слоя", "Выбирать надёжную обувь", "Знать, чем плох хлопок"],
  },
  {
    en: `In Dilijan you can start in warm sun, get wet in the forest at noon and shiver in the wind an hour later. That is why hikers do not wear one thick coat. They wear **layers**.

## Three layers

~~~sim
mechanism layers
~~~

- **First layer**, next to the skin: a sports T-shirt that dries quickly.
- **Second layer**: a fleece or a wool jumper. It holds warm air.
- **Third layer**: a light jacket that stops wind and rain.

Hot? Take one off. Stopped for lunch? Put one on **before** you feel cold.

## Why not jeans and a cotton T-shirt?

Cotton soaks up sweat and rain and dries very slowly. Wet clothes pull heat out of your body. Wool and sports fabrics stay warmer when damp and dry sooner.

## Shoes

- They cover the whole foot and have a sole with deep grooves.
- They are **already worn in**. New shoes on a long walk mean blisters.
- There is a little space in front of your toes: going downhill, the foot slides forward.
- Socks are dry, without holes or thick seams. Carry a spare pair.

If a place on your heel starts to burn, **stop at once** and stick a plaster on it. Ten minutes later it may already be a blister.

## Head and skin

The Sun is stronger in the mountains than in the city. Wear a hat with a brim, sunglasses and sunscreen, even when there are clouds. Long trousers protect your legs from ticks, thorns and nettles.

~~~sim
sort
What do you take for a day walk in spring?
# Take | Leave at home
- A fleece = 1
- A rain jacket = 1
- Spare socks = 1
- A hat with a brim = 1
- Brand-new boots = 2
- Jeans = 2
- Open sandals = 2
> Dry quickly, stop the wind, do not rub: these are the three tests for hiking clothes.
~~~

## Practice

1. Make your three layers from the clothes you already have at home.
2. Wet a cotton sock and a sports sock, hang them side by side and see which dries first.
3. Walk down the stairs in your hiking shoes. Do your toes hit the front?`,
    hy: `Դիլիջանում կարող ես դուրս գալ տաք արևի տակ, կեսօրին թրջվել անտառում, իսկ մեկ ժամ անց դողալ քամուց։ Դրա համար էլ արշավականները մեկ հաստ վերարկու չեն հագնում, այլ հագնվում են **շերտերով**։

## Երեք շերտ

~~~sim
mechanism layers
~~~

- **Առաջին շերտը**՝ մաշկի վրա․ արագ չորացող մարզաշապիկ։
- **Երկրորդ շերտը**՝ ֆլիսե կամ բրդյա սվիտեր։ Այն պահում է տաք օդը։
- **Երրորդ շերտը**՝ թեթև բաճկոն, որը կանգնեցնում է քամին ու անձրևը։

Շո՞գ է․ մի շերտը հանի՛ր։ Կանգնել եք ճաշելո՞ւ․ մի շերտ հագի՛ր, **քանի դեռ չես մրսել**։

## Ինչո՞ւ ոչ ջինս և բամբակե շապիկ

Բամբակը ներծծում է քրտինքն ու անձրևը և շատ դանդաղ է չորանում։ Թաց հագուստը մարմնիցդ ջերմություն է խլում։ Բուրդն ու մարզական կտորները խոնավ վիճակում ավելի տաք են պահում և շուտ են չորանում։

## Կոշիկը

- Ծածկում է ամբողջ ոտքը, իսկ ներբանը խոր ակոսներ ունի։
- **Արդեն հարմարված է ոտքիդ**։ Նոր կոշիկը երկար ճանապարհին բշտիկներ է առաջացնում։
- Մատների առջև մի քիչ ազատ տեղ կա․ վայրէջքին ոտքն առաջ է սահում։
- Գուլպաները չոր են, առանց անցքերի և հաստ կարերի։ Վերցրո՛ւ նաև պահեստային զույգ։

Եթե կրունկդ սկսում է այրել, **անմիջապես կանգնի՛ր** և սպեղանի փակցրո՛ւ։ Տասը րոպե անց այնտեղ կարող է արդեն բշտիկ լինել։

## Գլուխն ու մաշկը

Լեռներում արևն ավելի ուժեղ է, քան քաղաքում։ Դի՛ր լայնեզր գլխարկ և արևային ակնոց, քսի՛ր արևապաշտպան քսուք, նույնիսկ երբ ամպամած է։ Երկար տաբատը ոտքերդ պաշտպանում է տզերից, փշերից և եղինջից։

~~~sim
sort
Ի՞նչ ես վերցնում գարնանային մեկօրյա արշավի։
# Վերցնում եմ | Թողնում եմ տանը
- Ֆլիսե սվիտեր = 1
- Անձրևանոց = 1
- Պահեստային գուլպա = 1
- Լայնեզր գլխարկ = 1
- Բոլորովին նոր կոշիկներ = 2
- Ջինս = 2
- Բաց սանդալներ = 2
> Արագ է չորանում, քամի չի թողնում, չի քերում․ սրանք են արշավի հագուստի երեք պահանջները։
~~~

## Առաջադրանքներ

1. Տանն ունեցածդ հագուստից կազմի՛ր քո երեք շերտը։
2. Թրջի՛ր մի բամբակե և մի մարզական գուլպա, կողք կողքի կախի՛ր և տե՛ս, թե որն է շուտ չորանում։
3. Արշավի կոշիկներով իջի՛ր աստիճաններով։ Մատներդ դիպչո՞ւմ են կոշիկի ծայրին։`,
    ru: `В Дилижане можно выйти под тёплым солнцем, в полдень промокнуть в лесу, а через час дрожать на ветру. Поэтому туристы не надевают одну толстую куртку. Они одеваются **слоями**.

## Три слоя

~~~sim
mechanism layers
~~~

- **Первый слой**, на теле: спортивная футболка, которая быстро сохнет.
- **Второй слой**: флиска или шерстяной свитер. Он держит тёплый воздух.
- **Третий слой**: лёгкая куртка от ветра и дождя.

Жарко — сними один слой. Остановились на обед — надень ещё один, **пока не замёрз**.

## Почему не джинсы и не хлопок?

Хлопок впитывает пот и дождь и очень долго сохнет. Мокрая одежда забирает у тела тепло. Шерсть и спортивные ткани греют лучше, даже когда влажные, и сохнут быстрее.

## Обувь

- Закрывает всю стопу, на подошве глубокий рисунок.
- **Уже разношена**. Новые ботинки в долгом походе — это мозоли.
- Перед пальцами есть немного места: на спуске нога съезжает вперёд.
- Носки сухие, без дыр и толстых швов. Возьми запасную пару.

Если пятку начинает жечь, **сразу остановись** и заклей это место пластырем. Через десять минут там может быть уже волдырь.

## Голова и кожа

В горах солнце сильнее, чем в городе. Надень кепку или панаму, солнечные очки и нанеси защитный крем, даже если облачно. Длинные брюки берегут ноги от клещей, колючек и крапивы.

~~~sim
sort
Что взять в однодневный поход весной?
# Беру | Оставляю дома
- Флисовая кофта = 1
- Куртка от дождя = 1
- Запасные носки = 1
- Панама с полями = 1
- Совсем новые ботинки = 2
- Джинсы = 2
- Открытые сандалии = 2
> Быстро сохнет, не продувается, не натирает — вот три требования к походной одежде.
~~~

## Задания

1. Собери свои три слоя из одежды, которая уже есть дома.
2. Намочи хлопковый и спортивный носок, повесь рядом и посмотри, какой высохнет первым.
3. Спустись по лестнице в походной обуви. Упираются ли пальцы в носок ботинка?`,
  },
  [
    q(t("What is the job of the outer layer?", "Ի՞նչ է անում արտաքին շերտը։", "Какая задача у верхнего слоя одежды?"), [t("To stop wind and rain", "Կանգնեցնում է քամին և անձրևը", "Защищать от ветра и дождя"), t("To soak up sweat", "Ներծծում է քրտինքը", "Впитывать пот"), t("To look good in photos", "Լավ է երևում լուսանկարներում", "Красиво выглядеть на фото")], 0, t("The outer layer is a shield; the middle one keeps you warm and the inner one keeps you dry.", "Արտաքին շերտը վահան է, միջինը տաքացնում է, իսկ ներքինը չոր է պահում։", "Верхний слой — щит, средний греет, а нижний держит кожу сухой.")),
    q(t("Why is a cotton T-shirt a poor choice for a long walk?", "Ինչո՞ւ բամբակե շապիկը հարմար չէ երկար արշավի համար։", "Почему хлопковая футболка плохо подходит для долгого похода?"), [t("It is too light", "Շատ թեթև է", "Она слишком лёгкая"), t("Insects like it", "Միջատները սիրում են այն", "Её любят насекомые"), t("It stays wet and cools you", "Երկար թաց է մնում և սառեցնում է քեզ", "Она долго остаётся мокрой и охлаждает тебя")], 2, t("Cotton holds water and dries slowly, and wet clothes take heat from the body.", "Բամբակը ջուր է պահում և դանդաղ է չորանում, իսկ թաց հագուստը մարմնից ջերմություն է խլում։", "Хлопок держит воду и сохнет медленно, а мокрая одежда забирает тепло.")),
    q(t("Your heel begins to burn on the way up. What is best?", "Վերելքին կրունկդ սկսում է այրել։ Ո՞րն է լավագույն որոշումը։", "На подъёме начинает жечь пятку. Как лучше поступить?"), [t("Wait until the next long rest", "Սպասել մինչև հաջորդ երկար հանգիստը", "Терпеть до следующего большого привала"), t("Stop now and put a plaster on it", "Հենց հիմա կանգնել և սպեղանի փակցնել", "Остановиться сейчас и наклеить пластырь"), t("Take the shoe off and walk barefoot", "Հանել կոշիկը և բոբիկ քայլել", "Снять ботинок и идти босиком"), t("Tie the laces as loosely as possible", "Քուղերը հնարավորինս թույլ կապել", "Завязать шнурки как можно слабее")], 1, t("A red hot spot covered early does not turn into a blister.", "Եթե կարմրած տեղին շուտ սպեղանի փակցնես, բշտիկ չի դառնա։", "Если заклеить покрасневшее место сразу, волдыря не будет.")),
    q(t("When should you put on a warm layer at a rest stop?", "Կանգառի ժամանակ ե՞րբ պետք է տաք շերտ հագնել։", "Когда на привале надевать тёплый слой?"), [t("When your teeth start to chatter", "Երբ ատամներդ սկսեն կափկափել", "Когда застучат зубы"), t("Only if it is snowing", "Միայն եթե ձյուն է գալիս", "Только если идёт снег"), t("Straight away, before you cool down", "Անմիջապես, քանի դեռ չես սառել", "Сразу, пока не остыл")], 2, t("You made heat while walking; a warm layer keeps it. Warming up again is harder.", "Քայլելիս մարմինդ տաքացել է, տաք շերտը պահում է այդ ջերմությունը։ Նորից տաքանալն ավելի դժվար է։", "При ходьбе ты согрелся, и тёплый слой это сохранит. Согреться заново труднее.")),
  ],
  30,
);

const water = lesson(
  "water-and-snacks",
  ["Water, snacks and the small backpack", "Ջուր, ուտելիք և փոքր ուսապարկ", "Вода, перекус и маленький рюкзак"],
  {
    en: ["Work out how much water to carry", "Pack food that gives energy for hours", "Pack a small backpack that sits well"],
    hy: ["Հաշվել, թե որքան ջուր վերցնել", "Վերցնել երկար ուժ տվող ուտելիք", "Ճիշտ հավաքել փոքր ուսապարկը"],
    ru: ["Рассчитывать, сколько брать воды", "Брать еду, которая надолго даёт силы", "Правильно собирать маленький рюкзак"],
  },
  {
    en: `When you walk uphill your body works like a small engine. It needs water to cool down and food to keep going.

## How much water?

A simple rule: about **half a litre for every hour** of walking, and more in the heat. For a four-hour walk take 1.5–2 litres.

- Drink a few sips every 15–20 minutes. Do not wait until you are very thirsty.
- Dark urine, a headache and a bad mood are signs that you drink too little.
- On a hot day eat something salty too: sweat takes away salt as well as water.

~~~sim
safety level=ask
- Do not drink from a stream or a lake, even if it looks clear: there may be cows higher up. Water from the wild must be boiled or treated by an adult.
- Tell an adult if you feel dizzy, sick or have a headache.
- Eat only berries and mushrooms you brought from home. Wild ones can be poisonous.
~~~

## Food for the road

Little and often is better than one big lunch. Good choices: nuts, dried apricots, apples, cheese in lavash, a chocolate bar for the last climb. Take something that will not melt or turn to crumbs. Keep one snack **untouched** until the end of the walk: it is your reserve.

If someone in the group has an allergy, everybody should know about it, and that person's medicine goes on every walk.

## Packing the backpack

1. **Heavy things** (water, lunch) go close to your back.
2. **Soft things** (the fleece) go at the bottom.
3. **Things you may need fast** go on top or in a pocket: rain jacket, plasters, whistle, snack.
4. Everything that must stay dry goes into a plastic bag.

Fasten both shoulder straps. The backpack should sit high and close, not hang below your waist. For a child it should weigh no more than about a tenth of their own weight: at 40 kg that is 4 kg.

~~~sim
sort
Where does it go in the backpack?
# Close to the back | On top or in a pocket
- A bottle of water (1.5 l) = 1
- Lunch in a box = 1
- A whistle = 2
- Plasters = 2
- A rain jacket = 2
> Heavy things near your back, urgent things near your hand.
~~~

## Practice

1. Work out how much water your family needs for a three-hour walk.
2. Pack your backpack, weigh it on the bathroom scales and compare it with a tenth of your weight.
3. With your eyes closed, find the whistle in it within ten seconds.`,
    hy: `Երբ վերելք ես բարձրանում, մարմինդ աշխատում է փոքրիկ շարժիչի պես։ Զովանալու համար նրան ջուր է պետք, իսկ շարունակելու համար՝ ուտելիք։

## Որքա՞ն ջուր

Պարզ կանոն․ քայլքի **ամեն ժամի համար մոտ կես լիտր**, իսկ շոգին՝ ավելի շատ։ Չորս ժամվա արշավի համար վերցրո՛ւ 1,5–2 լիտր։

- Խմի՛ր մի քանի կում ամեն 15–20 րոպեն մեկ։ Մի՛ սպասիր, մինչև շատ ծարավես։
- Մուգ մեզը, գլխացավը և վատ տրամադրությունը նշան են, որ քիչ ես խմում։
- Շոգ օրը մի աղի բան էլ կեր․ քրտինքը ջրի հետ աղ էլ է տանում։

~~~sim
safety level=ask
- Մի՛ խմիր առվից կամ լճից, նույնիսկ եթե ջուրը պարզ է․ վերևում կարող են կովեր արածել։ Բնության ջուրը մեծահասակը պետք է եռացնի կամ վարակազերծի։
- Եթե գլուխդ պտտվում կամ ցավում է, սիրտդ խառնում է, ասա՛ մեծահասակին։
- Կե՛ր միայն տնից բերած հատապտուղ և սունկ։ Վայրի տեսակները կարող են թունավոր լինել։
~~~

## Ճանապարհի ուտելիքը

Քիչ-քիչ և հաճախ ուտելն ավելի լավ է, քան մեկ մեծ ճաշը։ Հարմար են ընկույզը, ծիրանի չիրը, խնձորը, լավաշով պանիրը, իսկ վերջին վերելքի համար՝ շոկոլադե սալիկը։ Վերցրո՛ւ այնպիսի բան, որը չի հալվում ու չի փշրվում։ Մի կտոր ուտելիք պահի՛ր **անձեռնմխելի** մինչև արշավի վերջը․ դա քո պաշարն է։

Եթե խմբում որևէ մեկն ալերգիա ունի, բոլորը պետք է իմանան դրա մասին, և նրա դեղը պետք է լինի ամեն արշավի։

## Ինչպես հավաքել ուսապարկը

1. **Ծանր իրերը** (ջուր, ճաշ)՝ մեջքին մոտ։
2. **Փափուկ իրերը** (ֆլիսե սվիտերը)՝ ներքևում։
3. **Արագ պետք եկող իրերը**՝ վերևում կամ գրպանում․ անձրևանոց, սպեղանի, սուլիչ, ուտելիք։
4. Այն, ինչ պետք է չոր մնա, դի՛ր պոլիէթիլենային տոպրակի մեջ։

Կրի՛ր երկու ուսագոտիներն էլ։ Ուսապարկը պետք է նստի բարձր և մեջքին մոտ, ոչ թե կախվի գոտկատեղից ներքև։ Երեխայի ուսապարկը չպետք է կշռի նրա քաշի մոտ մեկ տասներորդից ավելի․ 40 կգ-ի դեպքում դա 4 կգ է։

~~~sim
sort
Որտե՞ղ է դրա տեղն ուսապարկում։
# Մեջքին մոտ | Վերևում կամ գրպանում
- Ջրի շիշ (1,5 լ) = 1
- Ճաշը տուփով = 1
- Սուլիչ = 2
- Սպեղանի = 2
- Անձրևանոց = 2
> Ծանր իրերը՝ մեջքին մոտ, շտապ պետք եկողները՝ ձեռքի տակ։
~~~

## Առաջադրանքներ

1. Հաշվի՛ր, թե որքան ջուր է պետք ընտանիքիդ երեքժամյա արշավի համար։
2. Հավաքի՛ր ուսապարկդ, կշռի՛ր այն և համեմատի՛ր քաշիդ մեկ տասներորդի հետ։
3. Փակ աչքերով տասը վայրկյանում գտի՛ր ուսապարկի մեջ սուլիչը։`,
    ru: `Когда ты идёшь в гору, тело работает как маленький двигатель. Чтобы остывать, ему нужна вода, а чтобы идти дальше — еда.

## Сколько воды?

Простое правило: примерно **пол-литра на каждый час** ходьбы, а в жару больше. На четыре часа возьми 1,5–2 литра.

- Пей по нескольку глотков каждые 15–20 минут. Не жди сильной жажды.
- Тёмная моча, головная боль и плохое настроение — признаки, что ты пьёшь мало.
- В жару съешь и что-нибудь солёное: с потом уходит не только вода, но и соль.

~~~sim
safety level=ask
- Не пей из ручья или озера, даже если вода прозрачная: выше могут пастись коровы. Природную воду взрослый должен вскипятить или обеззаразить.
- Если кружится или болит голова, тошнит — скажи взрослому.
- Ешь только те ягоды и грибы, что принесли из дома. Дикие могут быть ядовитыми.
~~~

## Еда в дорогу

Понемногу и часто лучше, чем один большой обед. Подойдут орехи, курага, яблоки, сыр в лаваше, а для последнего подъёма — шоколадный батончик. Бери то, что не растает и не раскрошится. Один перекус **не трогай** до конца пути: это твой запас.

Если у кого-то в группе аллергия, об этом должны знать все, а его лекарство должно быть с собой в каждом походе.

## Как уложить рюкзак

1. **Тяжёлое** (вода, обед) — ближе к спине.
2. **Мягкое** (флиска) — вниз.
3. **То, что может понадобиться быстро**, — наверх или в карман: куртка от дождя, пластырь, свисток, перекус.
4. Всё, что должно остаться сухим, — в пакет.

Надевай обе лямки. Рюкзак должен сидеть высоко и близко к спине, а не висеть ниже пояса. Для ребёнка он должен весить не больше примерно десятой части его веса: при 40 кг это 4 кг.

~~~sim
sort
Куда это положить в рюкзаке?
# Ближе к спине | Наверх или в карман
- Бутылка воды (1,5 л) = 1
- Обед в контейнере = 1
- Свисток = 2
- Пластырь = 2
- Куртка от дождя = 2
> Тяжёлое — к спине, срочное — под руку.
~~~

## Задания

1. Посчитай, сколько воды нужно твоей семье на трёхчасовой поход.
2. Собери рюкзак, взвесь его и сравни с десятой частью своего веса.
3. С закрытыми глазами найди в рюкзаке свисток за десять секунд.`,
  },
  [
    q(t("About how much water should you take for each hour of walking?", "Մոտավորապես որքա՞ն ջուր է պետք քայլքի ամեն ժամի համար։", "Сколько примерно воды брать на каждый час ходьбы?"), [t("One glass for the whole day", "Մեկ բաժակ ամբողջ օրվա համար", "Стакан на весь день"), t("Five litres", "Հինգ լիտր", "Пять литров"), t("Half a litre", "Կես լիտր", "Пол-литра")], 2, t("Half a litre an hour is a good start; take more in the heat.", "Ժամում կես լիտրը լավ հաշվարկ է, շոգին ավելի շատ է պետք։", "Пол-литра в час — хороший расчёт, в жару нужно больше.")),
    q(t("A mountain stream looks perfectly clear. May you drink from it?", "Լեռնային առվի ջուրը շատ պարզ է։ Կարելի՞ է խմել։", "Вода в горном ручье совсем прозрачная. Можно ли её пить?"), [t("No, it has to be boiled or treated first", "Ոչ, նախ պետք է եռացնել կամ վարակազերծել", "Нет, сначала её надо вскипятить или обеззаразить"), t("Yes, clear water is clean water", "Այո, պարզ ջուրը մաքուր ջուր է", "Да, прозрачная вода — чистая"), t("Yes, if it is cold", "Այո, եթե սառն է", "Да, если она холодная")], 0, t("Germs cannot be seen, and animals may graze higher up.", "Մանրէները չեն երևում, իսկ վերևում կարող են կենդանիներ արածել։", "Микробов не видно, а выше по течению могут пастись животные.")),
    q(t("Where do heavy things go in a backpack?", "Որտե՞ղ են դնում ծանր իրերն ուսապարկի մեջ։", "Куда в рюкзаке кладут тяжёлые вещи?"), [t("In the outside pocket", "Դրսի գրպանում", "В наружный карман"), t("Close to the back", "Մեջքին մոտ", "Ближе к спине"), t("As far from the back as possible", "Մեջքից հնարավորինս հեռու", "Как можно дальше от спины")], 1, t("Close to the back they do not pull you backwards.", "Մեջքին մոտ դրանք քեզ հետ չեն քաշում։", "Рядом со спиной они не тянут тебя назад.")),
    q(t("A pupil weighs 45 kg. What is a sensible weight for the backpack?", "Աշակերտը 45 կգ է։ Որքա՞ն կարող է կշռել նրա ուսապարկը։", "Ученик весит 45 кг. Сколько разумно нести в рюкзаке?"), [t("About 15 kg", "Մոտ 15 կգ", "Около 15 кг"), t("About 10 kg", "Մոտ 10 կգ", "Около 10 кг"), t("Up to 4.5 kg", "Մինչև 4,5 կգ", "До 4,5 кг"), t("Any weight, if the straps are wide", "Ցանկացած քաշ, եթե ուսագոտիները լայն են", "Любой вес, если лямки широкие")], 2, t("A tenth of 45 kg is 4.5 kg.", "45 կգ-ի մեկ տասներորդը 4,5 կգ է։", "Десятая часть от 45 кг — 4,5 кг.")),
  ],
  30,
);

const marks = lesson(
  "trail-marks",
  ["Reading trail marks", "Կարդում ենք արահետի նշանները", "Читаем разметку тропы"],
  {
    en: ["Recognise painted marks, signposts and cairns", "Know what to do when the marks disappear", "Use the Stop rule when you are lost"],
    hy: ["Ճանաչել ներկած նշանները, ցուցանակները և քարակույտերը", "Իմանալ, թե ինչ անել, երբ նշանները վերջանում են", "Մոլորվելիս կիրառել «Կանգնի՛ր» կանոնը"],
    ru: ["Узнавать метки краской, указатели и туры из камней", "Знать, что делать, когда метки пропали", "Применять правило «Стоп», если заблудился"],
  },
  {
    en: `Somebody walked this path before you with a pot of paint, so that you would not get lost. Trail marks are their messages.

## What you may see

- **A painted stripe** on a tree, a rock or a post. In Dilijan National Park the Transcaucasian Trail is marked in **red and white**.
- **A signpost** with a name, a distance or a time.
- **A cairn**: a small tower of stones. It shows the way where there are no trees. Do not build your own for fun, it may lead someone the wrong way.

Different trails use different colours. Before the walk find out **which colour is yours**, and follow only that one.

## The rule of the last mark

Walk from mark to mark. When you pass one, look ahead for the next. If you have walked for five to ten minutes and there is no mark:

1. **Stop.** Do not go on "to check a little further".
2. **Look back.** Sometimes marks are easier to see from the other side.
3. **Return** together to the last mark you saw.
4. From there look for the place where the path turned.

Marks can be missing: a tree has fallen, grass has grown, paint has faded. So the adult in your group should also have a map.

~~~sim
safety level=care
- Never run ahead to look for the mark alone. The group goes together.
- If you are alone and lost, stay where you are, put on something bright and blow your whistle: help will come to you faster if you do not move.
~~~

## A trick: look behind you

At every fork turn round and look at the path you came by. On the way home it will look exactly like that. You can take a photo too.

~~~sim
sort
You have not seen a mark for ten minutes. What now?
# Do | Don't
- Stop and tell the group = 1
- Go back to the last mark = 1
- Look at the trees from the other side = 1
- Take a short cut through the bushes = 2
- Send one person ahead = 2
- Follow any other colour = 2
> The last mark is the last place where you surely knew where you were.
~~~

## Practice

1. Make a trail in the park with chalk arrows or ribbons for a friend, then take the ribbons away.
2. On your next walk count the marks along one kilometre.
3. At three forks look back and describe what you see.`,
    hy: `Քեզնից առաջ մեկը ներկի տուփը ձեռքին անցել է այս արահետով, որ դու չմոլորվես։ Արահետի նշանները նրա հաղորդումներն են։

## Ինչ կարող ես տեսնել

- **Ներկած շերտ** ծառի, քարի կամ սյան վրա։ «Դիլիջան» ազգային պարկում Անդրկովկասյան արահետը նշված է **կարմիր և սպիտակ** գույներով։
- **Ցուցանակ**՝ տեղանունով, հեռավորությամբ կամ ժամանակով։
- **Քարակույտ**՝ քարերի փոքրիկ աշտարակ։ Այն ճանապարհ է ցույց տալիս այնտեղ, որտեղ ծառեր չկան։ Խաղալու համար քարակույտ մի՛ կառուցիր, այն կարող է մեկին սխալ կողմ տանել։

Տարբեր արահետներ տարբեր գույներ ունեն։ Արշավից առաջ պարզի՛ր, թե **որն է քո գույնը**, և հետևի՛ր միայն դրան։

## Վերջին նշանի կանոնը

Քայլի՛ր նշանից նշան։ Երբ անցնում ես մեկի կողքով, աչքերով փնտրի՛ր հաջորդը։ Եթե հինգ-տասը րոպե է՝ քայլում ես, և նշան չկա․

1. **Կանգնի՛ր։** Մի՛ շարունակիր «մի քիչ էլ ստուգելու» համար։
2. **Հե՛տ նայիր։** Երբեմն նշաններն ավելի լավ են երևում հակառակ կողմից։
3. Բոլորով **վերադարձե՛ք** վերջին տեսած նշանի մոտ։
4. Այնտեղից փնտրե՛ք այն տեղը, որտեղ արահետը թեքվել է։

Նշանը կարող է և չլինել․ ծառն ընկել է, խոտը բարձրացել է, ներկը խունացել է։ Ուստի խմբի մեծահասակը պետք է նաև քարտեզ ունենա։

~~~sim
safety level=care
- Երբեք մենակ առաջ մի՛ վազիր նշանը գտնելու համար։ Խումբը գնում է միասին։
- Եթե մենակ ես և մոլորվել ես, մնա՛ տեղում, վառ գույնի բան հագի՛ր և սուլիչով ձայն տո՛ւր․ օգնությունն ավելի շուտ կհասնի, եթե չշարժվես։
~~~

## Փոքրիկ հնարք․ նայի՛ր հետև

Ամեն ճամփաբաժանի մոտ շրջվի՛ր և նայի՛ր եկած ճանապարհիդ։ Վերադառնալիս այն հենց այդպիսին կլինի։ Կարող ես նաև լուսանկարել։

~~~sim
sort
Տասը րոպե է՝ նշան չես տեսել։ Ի՞նչ անել։
# Արա՛ | Մի՛ արա
- Կանգնել և ասել խմբին = 1
- Վերադառնալ վերջին նշանի մոտ = 1
- Ծառերին նայել հակառակ կողմից = 1
- Թփուտի միջով կարճ ճանապարհ փնտրել = 2
- Մեկին մենակ առաջ ուղարկել = 2
- Հետևել ուրիշ գույնի = 2
> Վերջին նշանն այն վերջին տեղն է, որտեղ հաստատ գիտեիր, թե որտեղ ես։
~~~

## Առաջադրանքներ

1. Այգում կավճե սլաքներով կամ ժապավեններով արահետ սարքի՛ր ընկերոջդ համար, հետո ժապավենները հավաքի՛ր։
2. Հաջորդ արշավին հաշվի՛ր նշանները մեկ կիլոմետրի վրա։
3. Երեք ճամփաբաժանի մոտ հետ նայի՛ր և նկարագրի՛ր, թե ինչ ես տեսնում։`,
    ru: `Кто-то прошёл по этой тропе до тебя с банкой краски, чтобы ты не заблудился. Метки — это его сообщения.

## Что можно увидеть

- **Полоску краски** на дереве, камне или столбе. В национальном парке «Дилижан» Транскавказская тропа размечена **красным и белым**.
- **Указатель** с названием, расстоянием или временем.
- **Тур** — небольшую пирамидку из камней. Она показывает путь там, где нет деревьев. Не строй такие ради забавы: можно увести кого-нибудь не туда.

У разных троп разные цвета. До похода узнай, **какой цвет твой**, и иди только по нему.

## Правило последней метки

Иди от метки к метке. Прошёл одну — ищи глазами следующую. Если идёшь уже пять-десять минут, а метки нет:

1. **Стой.** Не ходи «проверить чуть дальше».
2. **Оглянись.** Иногда метки лучше видны с другой стороны.
3. **Вернитесь** вместе к последней метке, которую видели.
4. Оттуда ищите место, где тропа повернула.

Метка может и пропасть: дерево упало, трава выросла, краска выцвела. Поэтому у взрослого в группе должна быть ещё и карта.

~~~sim
safety level=care
- Никогда не убегай вперёд искать метку один. Группа ходит вместе.
- Если ты один и заблудился, оставайся на месте, надень что-нибудь яркое и свисти в свисток: если не двигаться, помощь придёт быстрее.
~~~

## Хитрость: оглядывайся

На каждой развилке повернись и посмотри на тропу, по которой пришёл. На обратном пути она будет выглядеть именно так. Можно и сфотографировать.

~~~sim
sort
Ты не видел меток уже десять минут. Что делать?
# Делай | Не делай
- Остановиться и сказать группе = 1
- Вернуться к последней метке = 1
- Посмотреть на деревья с другой стороны = 1
- Срезать путь через кусты = 2
- Послать одного вперёд = 2
- Идти по меткам другого цвета = 2
> Последняя метка — последнее место, где ты точно знал, где находишься.
~~~

## Задания

1. Разметь в парке тропу для друга мелом или ленточками, а потом убери ленточки.
2. В следующем походе посчитай метки на одном километре.
3. На трёх развилках оглянись и опиши, что видишь.`,
  },
  [
    q(t("Which colours mark the Transcaucasian Trail in Dilijan National Park?", "Ի՞նչ գույներով է նշված Անդրկովկասյան արահետը «Դիլիջան» ազգային պարկում։", "Какими цветами размечена Транскавказская тропа в национальном парке «Дилижан»?"), [t("Blue and yellow", "Կապույտ և դեղին", "Синим и жёлтым"), t("Red and white", "Կարմիր և սպիտակ", "Красным и белым"), t("Black and green", "Սև և կանաչ", "Чёрным и зелёным")], 1, t("Look for red and white stripes on trees, rocks and posts.", "Փնտրի՛ր կարմիր ու սպիտակ շերտեր ծառերի, քարերի և սյուների վրա։", "Ищи красно-белые полоски на деревьях, камнях и столбах.")),
    q(t("You have walked ten minutes without seeing a mark. What is the first thing to do?", "Տասը րոպե քայլել ես և նշան չես տեսել։ Ի՞նչ ես անում առաջինը։", "Ты прошёл десять минут и не увидел ни одной метки. Что сделать первым?"), [t("Stop", "Կանգնում եմ", "Остановиться"), t("Walk faster", "Արագացնում եմ քայլերս", "Пойти быстрее"), t("Choose the widest path", "Ընտրում եմ ամենալայն արահետը", "Выбрать самую широкую тропу"), t("Go straight down", "Ուղիղ իջնում եմ ներքև", "Спускаться прямо вниз")], 0, t("Every extra step may take you further from the right path, so stop, then go back to the last mark.", "Ամեն ավելորդ քայլը կարող է հեռացնել ճիշտ ճանապարհից։ Կանգնի՛ր, հետո վերադարձի՛ր վերջին նշանի մոտ։", "Каждый лишний шаг может увести дальше от тропы. Остановись, потом вернись к последней метке.")),
    q(t("Why shouldn't you build stone towers beside a path for fun?", "Ինչո՞ւ չի կարելի արահետի մոտ խաղալու համար քարակույտեր կառուցել։", "Почему нельзя ради забавы строить у тропы башенки из камней?"), [t("Stones are too heavy", "Քարերը շատ ծանր են", "Камни слишком тяжёлые"), t("It takes too long", "Երկար ժամանակ է պահանջում", "Это слишком долго"), t("Another hiker may think they show the way", "Ուրիշ արշավականը կարող է կարծել, թե դրանք ճանապարհ են ցույց տալիս", "Другой турист может решить, что они указывают путь")], 2, t("Cairns are trail marks, so a false one can lead people the wrong way.", "Քարակույտերն արահետի նշաններ են, և կեղծը կարող է մարդկանց սխալ կողմ տանել։", "Туры — это метки тропы, и ложный может увести людей не туда.")),
    order(t("The marks have disappeared. Put the steps in order.", "Նշաններն անհետացել են։ Դասավորի՛ր քայլերը։", "Метки пропали. Расставь шаги по порядку."), [
      t("Stop", "Կանգնել", "Остановиться"),
      t("Look round, also behind you", "Նայել շուրջը, նաև հետև", "Осмотреться, в том числе позади"),
      t("Return together to the last mark", "Միասին վերադառնալ վերջին նշանի մոտ", "Вместе вернуться к последней метке"),
      t("Find where the path turned", "Գտնել, թե որտեղ է թեքվել արահետը", "Найти, где тропа повернула"),
    ]),
  ],
  30,
);

const together = lesson(
  "walk-together",
  ["Walking as a group", "Քայլում ենք խմբով", "Идём группой"],
  {
    en: ["Keep a pace at which you can talk", "Know the jobs of the first and the last walker", "Walk safely uphill, downhill and along a road"],
    hy: ["Քայլել այնպես, որ կարողանաս խոսել", "Իմանալ առաջին և վերջին քայլողի գործը", "Ապահով քայլել վերելքով, վայրէջքով և ճանապարհի եզրով"],
    ru: ["Держать темп, при котором можно разговаривать", "Знать задачи первого и последнего", "Безопасно идти в гору, под гору и вдоль дороги"],
  },
  {
    en: `A group is strong only while it is together. Most trouble on easy walks begins with the words "we went ahead a little".

## Everyone has a place

- **The first walker** knows the way and sets the pace. Nobody overtakes them.
- **The last walker** is an adult or an experienced hiker. Nobody stays behind them.
- **The slowest** walk just behind the first, not at the end. It is easier for them there, and the group does not stretch.

Each of you keeps the person **behind** in sight. If you can't see them, stop and pass the word "stop" forward. At every fork wait until everyone has come.

Need the toilet? Tell someone, leave your backpack beside the path as a sign, and do not go out of earshot.

## The right pace

Can you talk while you walk? Then the pace is right. If you gasp for breath, slow down. Start slowly: the first fifteen minutes warm up your muscles. Then stop, take off a layer and tighten your laces. After that rest for five minutes or so every hour.

## Up, down and along

- **Uphill**: small, even steps, the whole foot on the ground.
- **Downhill**: knees slightly bent, no running. People are tired on the way down, and that is when they slip.
- **On loose stones** do not walk straight above one another. If a stone rolls, shout **"Stone!"**, even if you don't see anyone.
- **Along a road without a pavement** walk in single file on the side facing the traffic.

~~~sim
safety level=care
- Don't step on wet stones, moss or logs across a stream: they are slippery.
- Keep away from the edge when someone takes photos.
- Tired, cold, a pain in the leg? Say so at once. It isn't weakness, it helps the group.
~~~

~~~sim
sort
Who acts as a good member of the group?
# Good for the group | Dangerous
- Waits at the fork = 1
- Says that a shoe rubs = 1
- Shouts "Stone!" = 1
- Runs down the slope = 2
- Overtakes the leader = 2
- Leaves the path without a word = 2
> Nobody ahead of the first, nobody behind the last, no one goes off silently.
~~~

## Practice

1. On a family walk be the last walker for half an hour and count everyone at each stop.
2. Try the talking test on a hill.
3. Agree on three signals with your family: "stop", "wait", "all well".`,
    hy: `Խումբն ուժեղ է միայն այն ժամանակ, երբ միասին է։ Հեշտ արշավների դժվարությունների մեծ մասը սկսվում է «մենք մի քիչ առաջ գնացինք» խոսքերից։

## Ամեն մեկն իր տեղն ունի

- **Առաջին քայլողը** գիտի ճանապարհը և որոշում է արագությունը։ Ոչ ոք նրանից առաջ չի անցնում։
- **Վերջին քայլողը** մեծահասակ է կամ փորձառու արշավական։ Ոչ ոք նրանից հետ չի մնում։
- **Ամենադանդաղները** քայլում են առաջինի անմիջապես հետևից, ոչ թե վերջում։ Այնտեղ նրանց ավելի հեշտ է, և խումբը չի ձգվում։

Ամեն մեկդ տեսադաշտում պահի՛ր քո **հետևից** եկողին։ Եթե նրան չես տեսնում, կանգնի՛ր և «կանգնե՛ք» խոսքը փոխանցի՛ր առաջ։ Ամեն ճամփաբաժանի մոտ սպասե՛ք, մինչև բոլորը հասնեն։

Զուգարա՞ն է պետք։ Ասա՛ մեկին, ուսապարկդ որպես նշան թո՛ղ արահետի եզրին և մի՛ հեռացիր այնքան, որ քեզ չլսեն։

## Ճիշտ արագությունը

Կարո՞ղ ես քայլելիս խոսել։ Ուրեմն արագությունը ճիշտ է։ Եթե շնչակտուր ես լինում, դանդաղեցրո՛ւ։ Սկսի՛ր դանդաղ․ առաջին տասնհինգ րոպեին մկանները տաքանում են։ Հետո կանգնե՛ք, մի շերտ հագուստ հանե՛ք և պինդ կապե՛ք քուղերը։ Դրանից հետո ամեն ժամը մեկ մոտ հինգ րոպե հանգստացե՛ք։

## Վեր, վար և ճանապարհի եզրով

- **Վերելքին**՝ փոքր, հավասար քայլեր, ամբողջ ոտնաթաթը գետնին։
- **Վայրէջքին**՝ ծնկները մի քիչ ծալած, առանց վազելու։ Իջնելիս մարդիկ հոգնած են և հենց այդ ժամանակ են սայթաքում։
- **Շարժվող քարերի վրա** մի՛ քայլեք ուղիղ մեկը մյուսից վերև։ Եթե քար գլորվի, բղավի՛ր «**Քա՛ր**», նույնիսկ եթե ներքևում մարդ չես տեսնում։
- **Առանց մայթի ճանապարհով** քայլե՛ք մեկ շարքով, մեքենաներին դեմառդեմ կողմով։

~~~sim
safety level=care
- Մի՛ կանգնիր թաց քարերի, մամուռի կամ առվի վրա ընկած գերանի վրա․ դրանք սայթաքուն են։
- Երբ լուսանկարում են, հեռո՛ւ մնա եզրից։
- Հոգնե՞լ ես, մրսո՞ւմ ես, ոտքդ ցավո՞ւմ է։ Անմիջապես ասա՛։ Դա թուլություն չէ, դա օգնում է խմբին։
~~~

~~~sim
sort
Ո՞վ է խմբի լավ անդամ։
# Լավ է խմբի համար | Վտանգավոր է
- Սպասում է ճամփաբաժանի մոտ = 1
- Ասում է, որ կոշիկը քերում է = 1
- Բղավում է «Քա՛ր» = 1
- Վազում է լանջն ի վար = 2
- Առաջ է անցնում ղեկավարից = 2
- Առանց ասելու դուրս է գալիս արահետից = 2
> Ոչ ոք առաջինից առաջ, ոչ ոք վերջինից հետո, ոչ ոք լուռ չի հեռանում։
~~~

## Առաջադրանքներ

1. Ընտանեկան արշավին կես ժամ եղի՛ր վերջին քայլողը և ամեն կանգառի բոլորին հաշվի՛ր։
2. Զառիվերին փորձի՛ր խոսելու ստուգումը։
3. Ընտանիքիդ հետ պայմանավորվի՛ր երեք ազդանշանի մասին՝ «կանգնե՛ք», «սպասե՛ք», «ամեն ինչ լավ է»։`,
    ru: `Группа сильна, только пока она вместе. Большинство неприятностей в лёгких походах начинается словами «мы чуть-чуть ушли вперёд».

## У каждого своё место

- **Первый** знает дорогу и задаёт темп. Никто его не обгоняет.
- **Замыкающий** — взрослый или опытный турист. Никто не отстаёт от него.
- **Самые медленные** идут сразу за первым, а не в конце. Там им легче, и группа не растягивается.

Каждый держит в поле зрения того, кто идёт **за ним**. Не видишь его — остановись и передай вперёд: «Стоп!» На каждой развилке ждите всех.

Нужно в туалет? Предупреди кого-нибудь, оставь рюкзак у тропы как знак и не уходи дальше, чем слышен голос.

## Правильный темп

Можешь на ходу разговаривать? Значит, темп верный. Задыхаешься — иди медленнее. Начинай не спеша: первые пятнадцать минут мышцы разогреваются. Потом остановитесь, снимите один слой одежды и подтяните шнурки. Дальше отдыхайте минут по пять каждый час.

## Вверх, вниз и вдоль дороги

- **В гору** — маленькие ровные шаги, вся стопа на земле.
- **Под гору** — колени чуть согнуты, не бежать. На спуске люди устали и именно тогда поскальзываются.
- **На осыпающихся камнях** не идите прямо друг над другом. Покатился камень — кричи **«Камень!»**, даже если внизу никого не видно.
- **По дороге без тротуара** идите друг за другом навстречу машинам.

~~~sim
safety level=care
- Не наступай на мокрые камни, мох и брёвна через ручей: они скользкие.
- Не подходи к краю, когда фотографируются.
- Устал, замёрз, болит нога? Скажи сразу. Это не слабость, это помощь группе.
~~~

~~~sim
sort
Кто ведёт себя как хороший участник группы?
# Хорошо для группы | Опасно
- Ждёт на развилке = 1
- Говорит, что ботинок натирает = 1
- Кричит «Камень!» = 1
- Бежит вниз по склону = 2
- Обгоняет ведущего = 2
- Молча уходит с тропы = 2
> Никто не впереди первого, никто не позади последнего, никто не уходит молча.
~~~

## Задания

1. На семейной прогулке полчаса побудь замыкающим и пересчитывай всех на каждой остановке.
2. Проверь «правило разговора» на подъёме.
3. Договорись с семьёй о трёх сигналах: «стоп», «ждите», «всё хорошо».`,
  },
  [
    q(t("Where should the slowest walkers be?", "Որտե՞ղ պետք է քայլեն ամենադանդաղները։", "Где должны идти самые медленные?"), [t("At the very end", "Ամենավերջում", "В самом конце"), t("Just behind the first walker", "Առաջին քայլողի անմիջապես հետևից", "Сразу за первым"), t("Ahead of the leader", "Ղեկավարից առաջ", "Впереди ведущего")], 1, t("Behind the first walker they set the pace, and the group does not stretch out.", "Առաջինի հետևից քայլելիս նրանք են որոշում արագությունը, և խումբը չի ձգվում։", "Сразу за первым они задают темп, и группа не растягивается.")),
    q(t("How can you tell that the pace is right?", "Ինչպե՞ս հասկանալ, որ արագությունը ճիշտ է։", "Как понять, что темп правильный?"), [t("You overtake other groups", "Առաջ ես անցնում ուրիշ խմբերից", "Вы обгоняете другие группы"), t("You are red and out of breath", "Կարմրել ես և շնչակտուր ես", "Ты покраснел и задыхаешься"), t("You can talk while walking", "Կարողանում ես քայլելիս խոսել", "Ты можешь разговаривать на ходу")], 2, t("If you can talk, your body gets enough air and you can walk for a long time.", "Եթե կարողանում ես խոսել, մարմինդ բավարար օդ է ստանում, և երկար կքայլես։", "Если можешь говорить, воздуха хватает и ты сможешь идти долго.")),
    q(t("A stone rolls from under your foot on a slope. You see nobody lower down. What do you do?", "Լանջին ոտքիդ տակից քար է գլորվում։ Ներքևում ոչ ոքի չես տեսնում։ Ի՞նչ ես անում։", "На склоне из-под ноги покатился камень. Внизу никого не видно. Что делать?"), [t("Shout \"Stone!\"", "Բղավում եմ «Քա՛ր»", "Крикнуть «Камень!»"), t("Say nothing", "Ոչինչ չեմ ասում", "Промолчать"), t("Run after it", "Վազում եմ քարի հետևից", "Побежать за ним")], 0, t("People may be hidden behind trees or a bend, so always warn them.", "Մարդիկ կարող են ծառերի կամ ոլորանի հետևում լինել, ուստի միշտ զգուշացրո՛ւ։", "Люди могут быть за деревьями или поворотом, поэтому предупреждай всегда.")),
    q(t("Your group must walk along a road without a pavement. How?", "Ձեր խումբը պետք է քայլի առանց մայթի ճանապարհով։ Ինչպե՞ս։", "Группе нужно пройти по дороге без тротуара. Как?"), [t("Side by side, so that you can talk", "Կողք կողքի, որ կարողանաք զրուցել", "Рядом, чтобы разговаривать"), t("On the side where cars come from behind", "Այն կողմով, որտեղ մեքենաները հետևից են գալիս", "По стороне, где машины едут сзади"), t("In the middle, so that you are seen", "Մեջտեղով, որ ձեզ տեսնեն", "Посередине, чтобы вас видели"), t("In single file, facing the traffic", "Մեկ շարքով՝ մեքենաներին դեմառդեմ", "Друг за другом, навстречу машинам")], 3, t("Facing the traffic you see each car and can step aside.", "Դեմառդեմ քայլելիս տեսնում եք ամեն մեքենան և կարող եք մի կողմ քաշվել։", "Идя навстречу, вы видите каждую машину и можете отойти.")),
  ],
  30,
);

const hazards = lesson(
  "small-dangers",
  ["Ticks, snakes, nettles and dogs", "Տզեր, օձեր, եղինջ և շներ", "Клещи, змеи, крапива и собаки"],
  {
    en: ["Protect yourself from ticks and the Sun", "Behave calmly when you see a snake or a sheepdog", "Know which plants not to touch"],
    hy: ["Պաշտպանվել տզերից և արևից", "Հանգիստ վարվել, երբ օձ կամ հովվաշուն ես տեսնում", "Իմանալ, թե որ բույսերին չի կարելի դիպչել"],
    ru: ["Защищаться от клещей и солнца", "Спокойно вести себя при встрече со змеёй или пастушьей собакой", "Знать, какие растения нельзя трогать"],
  },
  {
    en: `Animals and plants do not hunt hikers. They defend themselves. If you know what bothers them, you will almost always pass in peace.

~~~sim
safety level=adult
- Call an adult at once after a snake bite, a tick bite or a dog bite. Call **112** for a snake bite.
- Never put your hand under a stone or into a hole you cannot see into.
~~~

## Ticks

Ticks sit on grass and bushes and catch hold of passers-by. Wear long trousers tucked into your socks and light colours, on which a tick is easy to see. After the walk check yourself: behind the ears, under the arms, behind the knees. An adult pulls a tick out with tweezers, close to the skin, straight up and without crushing it, then washes the place. If the skin turns red or a temperature appears in the next weeks, see a doctor and tell them about the tick.

## Snakes

According to the Rescue Service, Armenia has 21 species of snakes, and **four** of them are venomous. A snake feels your steps and usually leaves first. Look where you put your feet, especially among warm stones. If you see one, stop, then step back slowly. Do not throw stones at it, and do not take a close photo.

**If someone is bitten:** call 112, sit the person down and keep the arm or leg still. Do not cut the wound, do not suck it and do not tie a tourniquet.

## Sheepdogs

A dog near a flock is at work: it guards. Go round the flock at a distance. If the dog comes up barking, **do not run**. Stand still, speak calmly and wait for the shepherd to call it.

## Plants

Nettles sting, but this passes in a few hours. **Hogweed** is worse: a tall plant with huge leaves and white flowers like umbrellas. Its sap, together with sunlight, burns the skin. Don't touch it. If the sap gets on you, wash it off and cover the place from the Sun.

~~~sim
sort
What do you do near a flock of sheep with a dog?
# Calm | Risky
- Go round at a distance = 1
- Stop when the dog barks = 1
- Speak in a quiet voice = 1
- Run away = 2
- Stroke a lamb = 2
- Wave a stick at the dog for fun = 2
> The dog wants only one thing: that you keep away from its sheep.
~~~

## Practice

1. Do a "tick check" with your family after a walk in the park.
2. Find a photo of hogweed and learn to recognise it.
3. Show with a friend how you would stand if a sheepdog ran up.`,
    hy: `Կենդանիներն ու բույսերն արշավականների վրա որս չեն անում, նրանք պաշտպանվում են։ Եթե գիտես, թե ինչն է նրանց խանգարում, գրեթե միշտ խաղաղ կանցնես։

~~~sim
safety level=adult
- Եթե օձ է խայթել կամ տիզ կամ շուն է կծել, անմիջապես կանչի՛ր մեծահասակի։ Օձի խայթոցի դեպքում զանգե՛ք **112**։
- Երբեք ձեռքդ մի՛ մտցրու քարի տակ կամ այնպիսի անցքի մեջ, որի ներսը չես տեսնում։
~~~

## Տզեր

Տզերը նստում են խոտի և թփերի վրա ու կառչում անցնողներից։ Հագի՛ր երկար տաբատ՝ ծայրերը գուլպայի մեջ, և բաց գույնի հագուստ, որի վրա տիզը լավ է երևում։ Արշավից հետո ստուգի՛ր մարմինդ՝ ականջների հետևը, թևատակերը, ծնկների հետևը։ Տիզը մեծահասակը հանում է ունելիով․ բռնում է մաշկին մոտ, քաշում ուղիղ վեր՝ առանց ճզմելու, հետո լվանում է տեղը։ Եթե հաջորդ շաբաթներին մաշկը կարմրի կամ ջերմություն բարձրանա, գնացե՛ք բժշկի և ասե՛ք տզի մասին։

## Օձեր

Ըստ Փրկարար ծառայության՝ Հայաստանում ապրում է 21 տեսակի օձ, որոնցից **չորսը** թունավոր են։ Օձն զգում է քայլերդ և սովորաբար ինքն է առաջինը հեռանում։ Նայի՛ր, թե ուր ես դնում ոտքդ, հատկապես տաք քարերի մեջ։ Եթե օձ տեսնես, կանգնի՛ր, հետո դանդաղ հետ քայլիր։ Քար մի՛ նետիր և մոտիկից մի՛ լուսանկարիր։

**Եթե մեկին խայթել է․** զանգե՛ք 112, նստեցրե՛ք նրան և անշարժ պահե՛ք ձեռքը կամ ոտքը։ Վերքը մի՛ կտրեք, մի՛ ծծեք և լարան մի՛ կապեք։

## Հովվաշներ

Հոտի մոտ շունն աշխատանքի է․ նա պահպանում է։ Հոտը շրջանցի՛ր հեռվից։ Եթե շունը հաչելով մոտենում է, **մի՛ վազիր**։ Կանգնի՛ր անշարժ, հանգիստ խոսի՛ր և սպասի՛ր, մինչև հովիվը նրան կանչի։

## Բույսեր

Եղինջը դաղում է, բայց մի քանի ժամից անցնում է։ **Քեղը (բորշչևիկը)** ավելի վտանգավոր է․ բարձր բույս է՝ հսկայական տերևներով և հովանոցի նման սպիտակ ծաղիկներով։ Նրա հյութն արևի լույսի հետ այրում է մաշկը։ Մի՛ դիպչիր դրան։ Եթե հյութը քեզ վրա է ընկել, լվա՛ և այդ տեղը ծածկի՛ր արևից։

~~~sim
sort
Ի՞նչ ես անում ոչխարի հոտի և շան մոտ։
# Հանգիստ է | Վտանգավոր է
- Շրջանցել հեռվից = 1
- Կանգնել, երբ շունը հաչում է = 1
- Ցածր ձայնով խոսել = 1
- Փախչել = 2
- Գառանը շոյել = 2
- Կատակով փայտ թափահարել շան վրա = 2
> Շունը միայն մեկ բան է ուզում՝ որ հեռու մնաս իր ոչխարներից։
~~~

## Առաջադրանքներ

1. Այգում զբոսնելուց հետո ընտանիքիդ հետ կատարի՛ր «տզի ստուգում»։
2. Գտի՛ր քեղի լուսանկար և սովորի՛ր ճանաչել այն։
3. Ընկերոջդ հետ ցո՛ւյց տուր, թե ինչպես կկանգնեիր, եթե հովվաշունը մոտ վազեր։`,
    ru: `Животные и растения не охотятся на туристов, они защищаются. Если знать, что их беспокоит, почти всегда пройдёшь мирно.

~~~sim
safety level=adult
- После укуса змеи, клеща или собаки сразу зови взрослого. При укусе змеи звоните **112**.
- Никогда не суй руку под камень или в нору, если не видишь, что внутри.
~~~

## Клещи

Клещи сидят на траве и кустах и цепляются за прохожих. Надень длинные брюки, заправь их в носки, выбери светлую одежду: на ней клещ заметен. После похода осмотри себя: за ушами, под мышками, под коленями. Взрослый вытаскивает клеща пинцетом: берёт у самой кожи, тянет прямо вверх, не раздавливая, и промывает место. Если в следующие недели кожа покраснеет или поднимется температура, идите к врачу и расскажите про клеща. В России многие лесные районы опасны по клещевому энцефалиту, от него есть прививка.

## Змеи

По данным Службы спасения, в Армении живёт 21 вид змей, и **четыре** из них ядовиты. Змея чувствует твои шаги и обычно уползает первой. Смотри, куда ставишь ногу, особенно среди тёплых камней. Увидел змею — остановись, потом медленно отойди. Не бросай в неё камни и не снимай вблизи.

**Если кого-то укусила змея:** звоните 112, усадите человека и держите руку или ногу неподвижно. Рану нельзя резать и отсасывать, жгут накладывать нельзя.

## Пастушьи собаки

Собака у стада на работе: она охраняет. Обойди стадо издалека. Если собака подбегает с лаем, **не беги**. Стой спокойно, говори тихо и жди, пока её отзовёт пастух.

## Растения

Крапива жжётся, но это проходит за несколько часов. **Борщевик** опаснее: это высокое растение с огромными листьями и белыми цветами-зонтиками. Его сок вместе с солнечным светом обжигает кожу. Не трогай его. Если сок попал на кожу, смой его и закрой это место от солнца.

~~~sim
sort
Что делать рядом с отарой и собакой?
# Спокойно | Рискованно
- Обойти издалека = 1
- Остановиться, когда собака лает = 1
- Говорить тихим голосом = 1
- Убегать = 2
- Гладить ягнёнка = 2
- В шутку махать на собаку палкой = 2
> Собаке нужно одно: чтобы ты держался подальше от её овец.
~~~

## Задания

1. После прогулки в парке проведите всей семьёй «проверку на клещей».
2. Найди фотографию борщевика и научись его узнавать.
3. Покажи с другом, как бы ты стоял, если бы подбежала пастушья собака.`,
  },
  [
    q(t("A sheepdog runs towards you barking. What do you do?", "Հովվաշունը հաչելով վազում է դեպի քեզ։ Ի՞նչ ես անում։", "Пастушья собака бежит к тебе с лаем. Что делать?"), [t("Run as fast as you can", "Վազում եմ, որքան կարող եմ", "Бежать что есть сил"), t("Stand still and speak calmly", "Կանգնում եմ անշարժ և հանգիստ խոսում", "Стоять спокойно и говорить тихо"), t("Hide among the sheep", "Թաքնվում եմ ոչխարների մեջ", "Спрятаться среди овец")], 1, t("Running makes a dog chase you. Standing still shows that you are no danger to the flock.", "Վազելիս շունը սկսում է հետապնդել։ Անշարժ կանգնելով ցույց ես տալիս, որ հոտին վտանգ չես սպառնում։", "Бег заставляет собаку гнаться. Стоя спокойно, ты показываешь, что не опасен для стада.")),
    q(t("How many of the snake species of Armenia are venomous, according to the Rescue Service?", "Ըստ Փրկարար ծառայության՝ Հայաստանի օձերի քանի՞ տեսակն է թունավոր։", "Сколько видов змей в Армении ядовиты, по данным Службы спасения?"), [t("All of them", "Բոլորը", "Все"), t("None", "Ոչ մեկը", "Ни одного"), t("Four of 21", "21-ից չորսը", "Четыре из 21")], 2, t("Most snakes are harmless, but you can't be sure, so keep away from all of them.", "Օձերի մեծ մասն անվնաս է, բայց վստահ լինել չես կարող, ուստի բոլորից հեռո՛ւ մնա։", "Большинство змей безобидны, но наверняка не узнаешь, поэтому держись подальше от всех.")),
    q(t("Someone has been bitten by a snake. What is right?", "Մեկին օձ է խայթել։ Ո՞րն է ճիշտ։", "Человека укусила змея. Что правильно?"), [t("Keep the arm or leg still and call 112", "Անշարժ պահել ձեռքը կամ ոտքը և զանգել 112", "Держать руку или ногу неподвижно и звонить 112"), t("Suck out the venom", "Ծծել-հանել թույնը", "Отсосать яд"), t("Tie a tourniquet", "Լարան կապել", "Наложить жгут"), t("Make the person run to the doctor", "Ստիպել, որ մարդը վազի բժշկի մոտ", "Заставить человека бежать к врачу")], 0, t("Moving spreads the venom faster, and cutting, sucking and tourniquets only do harm.", "Շարժվելիս թույնն ավելի արագ է տարածվում, իսկ կտրելը, ծծելը և լարանը միայն վնասում են։", "Движение ускоряет распространение яда, а разрезы, отсасывание и жгут только вредят.")),
    q(t("Why wear light-coloured clothes in tall grass?", "Ինչո՞ւ բարձր խոտի մեջ բաց գույնի հագուստ հագնել։", "Зачем в высокой траве носить светлую одежду?"), [t("Ticks are easy to see on it", "Դրա վրա տզերը լավ են երևում", "На ней хорошо видно клещей"), t("Snakes are afraid of white", "Օձերը վախենում են սպիտակից", "Змеи боятся белого"), t("It smells of soap", "Օճառի հոտ է գալիս", "Она пахнет мылом")], 0, t("You notice a dark tick on light cloth before it reaches your skin.", "Բաց գույնի կտորի վրա մուգ տիզը նկատում ես, քանի դեռ մաշկին չի հասել։", "Тёмного клеща на светлой ткани заметишь раньше, чем он доберётся до кожи.")),
  ],
  35,
);

const nature = lesson(
  "guest-in-nature",
  ["A guest in nature", "Բնության հյուրը", "В гостях у природы"],
  {
    en: ["Follow the rules of a good guest", "Know what to do with rubbish and leftovers", "Know how to act where fires are not allowed"],
    hy: ["Պահել լավ հյուրի կանոնները", "Իմանալ, թե ինչ անել աղբն ու ուտելիքի մնացորդները", "Իմանալ, թե ինչ անել, երբ խարույկն արգելված է"],
    ru: ["Соблюдать правила хорошего гостя", "Знать, что делать с мусором и остатками еды", "Знать, как быть, если костёр запрещён"],
  },
  {
    en: `When you visit friends, you don't leave rubbish on their carpet or shout at night. The forest is somebody's home too: a woodpecker's, a hedgehog's, a deer's. Hikers all over the world follow the same idea: **leave no trace**.

## The rules of a good guest

1. **Stay on the path.** One person leaves a footprint, a hundred people make a new road where nothing grows.
2. **Carry your rubbish home.** All of it, tissues and peel as well.
3. **Leave what you find.** Flowers, birds' eggs, old stones and pieces of pottery stay in their place. Take a photo instead.
4. **Do not feed animals.** Bread is bad for them, and they get used to begging from people.
5. **Be quiet.** Then you will hear birds, and they will not leave their nests.
6. **Be kind to others.** On a narrow path give way, say "Barev dzez!" and don't play loud music.

## "But an apple core is natural!"

It is, but in the cool mountains it can lie for weeks, and orange peel for months. Until then it is just rubbish, and it teaches foxes to look for food near people. So take a bag for scraps.

## Fire

~~~sim
safety level=adult
- Only an adult lights a fire, and only where it is allowed. In dry and windy weather nobody does.
- If you see smoke or fire in a forest, go away from it to the side, never the way the wind is blowing, then call 112.
- Glass and matches never stay in the forest.
~~~

For a day walk you don't need a fire at all: take a thermos and sandwiches. You can read more about safe campfires in the lessons of the "How-to" subject.

## One more bag

Many hikers carry an extra bag and pick up two or three pieces of other people's rubbish. Pick up only what is safe: bottles and packets, not glass splinters or needles.

~~~sim
sort
What stays in the forest and what goes home with you?
# Stays in the forest | Goes home with you
- A beautiful feather = 1
- A flower = 1
- An old piece of pottery = 1
- Orange peel = 2
- A paper tissue = 2
- A sweet wrapper = 2
> What was there before you stays. What you brought goes home.
~~~

## Practice

1. After a picnic compare the place "before" and "after" in two photos.
2. Bury a piece of peel and a sweet wrapper in a flowerpot and look at them after a month.
3. Write three rules for guests from the point of view of a hedgehog.`,
    hy: `Երբ ընկերոջդ տուն ես գնում, աղբը չես գցում գորգին և գիշերը չես գոռում։ Անտառն էլ է մեկի տունը՝ փայտփորի, ոզնու, եղջերվի։ Ամբողջ աշխարհի արշավականները նույն գաղափարին են հետևում․ **հետք մի՛ թող**։

## Լավ հյուրի կանոնները

1. **Մնա՛ արահետի վրա։** Մեկ մարդը ոտնահետք է թողնում, հարյուր մարդը՝ նոր ճանապարհ, որտեղ այլևս ոչինչ չի աճում։
2. **Աղբդ տո՛ւն տար։** Ամբողջը՝ նաև անձեռոցիկն ու կեղևը։
3. **Գտածդ թո՛ղ տեղում։** Ծաղիկները, թռչունների ձվերը, հին քարերն ու խեցեղենի կտորները թող մնան իրենց տեղում։ Փոխարենը լուսանկարի՛ր։
4. **Մի՛ կերակրիր կենդանիներին։** Հացը վնասում է նրանց, և նրանք սովորում են մարդկանցից ուտելիք խնդրել։
5. **Աղմուկ մի՛ բարձրացրու։** Այդ դեպքում թռչուններին կլսես, իսկ նրանք չեն լքի իրենց բները։
6. **Բարի՛ եղիր ուրիշների հանդեպ։** Նեղ արահետին ճանապարհ տո՛ւր, ասա՛ «Բարև Ձեզ» և բարձր երաժշտություն մի՛ միացրու։

## «Բայց խնձորի կորիզը բնական է»

Այո, բայց զով լեռներում այն կարող է շաբաթներով ընկած մնալ, իսկ նարնջի կեղևը՝ ամիսներով։ Մինչ այդ դա պարզապես աղբ է և աղվեսներին սովորեցնում է ուտելիք փնտրել մարդկանց մոտ։ Ուստի մնացորդների համար տոպրակ վերցրո՛ւ։

## Կրակը

~~~sim
safety level=adult
- Խարույկ վառում է միայն մեծահասակը և միայն այնտեղ, որտեղ թույլատրված է։ Չոր ու քամոտ եղանակին ոչ ոք չի վառում։
- Եթե անտառում ծուխ կամ կրակ ես տեսնում, հեռացի՛ր կողքի ուղղությամբ, ոչ երբեք այն կողմ, ուր փչում է քամին, և զանգի՛ր 112։
- Ապակին և լուցկին երբեք անտառում չեն թողնում։
~~~

Մեկօրյա արշավին խարույկ ընդհանրապես պետք չէ․ վերցրե՛ք թերմոս և բրդուճ։ Անվտանգ խարույկի մասին կարող ես կարդալ «Ինչպես անել» առարկայի դասերում։

## Եվս մեկ տոպրակ

Շատ արշավականներ լրացուցիչ տոպրակ են վերցնում և հավաքում ուրիշների թողած երկու-երեք կտոր աղբ։ Հավաքի՛ր միայն անվտանգը՝ շշեր և փաթեթներ, ոչ թե ապակու բեկորներ կամ ասեղներ։

~~~sim
sort
Ի՞նչն է մնում անտառում, իսկ ի՞նչն է գալիս քեզ հետ տուն։
# Մնում է անտառում | Գալիս է տուն
- Գեղեցիկ փետուրը = 1
- Ծաղիկը = 1
- Խեցեղենի հին կտորը = 1
- Նարնջի կեղևը = 2
- Թղթե անձեռոցիկը = 2
- Կոնֆետի թուղթը = 2
> Այն, ինչ քեզնից առաջ կար, մնում է։ Այն, ինչ դու ես բերել, տուն է գնում։
~~~

## Առաջադրանքներ

1. Պիկնիկից հետո երկու լուսանկարով համեմատի՛ր տեղը «մինչև» և «հետո»։
2. Ծաղկամանի հողում թաղի՛ր կեղևի կտոր և կոնֆետի թուղթ և նայի՛ր մեկ ամիս անց։
3. Ոզնու անունից գրի՛ր հյուրերի երեք կանոն։`,
    ru: `В гостях у друзей ты не бросаешь мусор на ковёр и не кричишь по ночам. Лес — тоже чей-то дом: дятла, ежа, оленя. Туристы во всём мире следуют одной идее: **не оставляй следов**.

## Правила хорошего гостя

1. **Держись тропы.** Один человек оставит след, а сотня протопчет новую дорогу, где ничего не растёт.
2. **Уноси мусор домой.** Весь, и салфетки, и кожуру тоже.
3. **Не бери находки.** Цветы, птичьи яйца, старые камни и черепки остаются на месте. Лучше сфотографируй.
4. **Не корми животных.** Хлеб им вреден, и они привыкают попрошайничать.
5. **Не шуми.** Тогда ты услышишь птиц, а они не бросят гнёзда.
6. **Будь вежлив.** На узкой тропе уступи дорогу, поздоровайся и не включай громкую музыку.

## «Но огрызок ведь природный!»

Да, но в прохладных горах он может пролежать недели, а апельсиновая кожура — месяцы. Всё это время это просто мусор, который учит лис искать еду рядом с людьми. Возьми пакет для остатков.

## Огонь

~~~sim
safety level=adult
- Костёр разжигает только взрослый и только там, где это разрешено. В сухую и ветреную погоду — никто.
- Увидел в лесу дым или огонь — уходи в сторону, но не туда, куда дует ветер, и звони 112.
- Стекло и спички в лесу не оставляют никогда.
~~~

Для однодневного похода костёр вообще не нужен: возьми термос и бутерброды. О безопасном костре можно прочитать в уроках предмета «Как это сделать».

## Ещё один пакет

Многие туристы берут лишний пакет и подбирают два-три предмета чужого мусора. Подбирай только безопасное: бутылки и упаковки, а не осколки и иглы.

~~~sim
sort
Что остаётся в лесу, а что едет с тобой домой?
# Остаётся в лесу | Едет домой
- Красивое перо = 1
- Цветок = 1
- Старый черепок = 1
- Апельсиновая кожура = 2
- Бумажная салфетка = 2
- Фантик = 2
> Что было до тебя — остаётся. Что принёс ты — едет домой.
~~~

## Задания

1. После пикника сравни место «до» и «после» на двух фотографиях.
2. Закопай в цветочный горшок кусочек кожуры и фантик и посмотри на них через месяц.
3. Напиши три правила для гостей от имени ежа.`,
  },
  [
    q(t("What should you do with an apple core on a mountain walk?", "Ի՞նչ անել խնձորի կորիզը լեռնային արշավի ժամանակ։", "Что сделать с яблочным огрызком в горном походе?"), [t("Throw it into the bushes", "Գցել թփերի մեջ", "Бросить в кусты"), t("Take it home in a bag", "Տոպրակով տուն տանել", "Унести домой в пакете"), t("Give it to a fox", "Տալ աղվեսին", "Отдать лисе")], 1, t("In the cool mountains scraps rot slowly and attract animals to people.", "Զով լեռներում մնացորդները դանդաղ են փտում և կենդանիներին մոտեցնում են մարդկանց։", "В прохладных горах остатки гниют медленно и приучают животных к людям.")),
    q(t("You find a pretty piece of old pottery near a ruined chapel. What is right?", "Ավերված մատուռի մոտ խեցեղենի գեղեցիկ հին կտոր ես գտնում։ Ո՞րն է ճիշտ։", "У разрушенной часовни ты нашёл красивый старый черепок. Как правильно?"), [t("Take it home as a souvenir", "Տուն տանել որպես հուշանվեր", "Взять домой на память"), t("Swap it with a friend", "Փոխանակել ընկերոջդ հետ", "Обменять у друга"), t("Break it to look inside", "Կոտրել՝ ներսը տեսնելու համար", "Разбить и посмотреть, что внутри"), t("Photograph it and leave it there", "Լուսանկարել և թողնել տեղում", "Сфотографировать и оставить на месте")], 3, t("Old things tell archaeologists their story only when they stay where they were found.", "Հին իրերը հնագետներին պատմություն են պատմում միայն այն դեպքում, երբ մնում են իրենց տեղում։", "Старые вещи рассказывают археологам историю, только если остаются на своём месте.")),
    q(t("Why is it bad to feed wild animals?", "Ինչո՞ւ վատ է վայրի կենդանիներին կերակրելը։", "Почему нельзя кормить диких животных?"), [t("Our food harms them and they get used to people", "Մեր ուտելիքը վնասում է նրանց, և նրանք ընտելանում են մարդկանց", "Наша еда им вредна, и они привыкают к людям"), t("They will always be hungry", "Նրանք միշտ սոված կմնան", "Они всегда будут голодными"), t("They prefer hot food", "Նրանք տաք ուտելիք են սիրում", "Они любят горячее")], 0, t("An animal that begs from people is in danger itself and can become dangerous.", "Մարդկանցից ուտելիք խնդրող կենդանին ինքն է վտանգի մեջ և կարող է վտանգավոր դառնալ։", "Животное, которое попрошайничает, само в опасности и может стать опасным.")),
    q(t("You notice smoke rising in a dry forest. What do you do?", "Չոր անտառում ծուխ ես նկատում։ Ի՞նչ ես անում։", "Ты заметил дым в сухом лесу. Что делать?"), [t("Go closer to film it", "Մոտենում եմ՝ տեսանկարելու", "Подойти ближе и снять видео"), t("Wait until evening", "Սպասում եմ մինչև երեկո", "Подождать до вечера"), t("Get out of its way to the side and call 112", "Հեռանում եմ կրակի ճանապարհից կողք և զանգում 112", "Уйти в сторону с пути огня и позвонить 112")], 2, t("Fire runs with the wind. Save yourself first, then call.", "Կրակը տարածվում է քամու ուղղությամբ։ Նախ ինքդ հեռացի՛ր, հետո զանգի՛ր։", "Огонь идёт по ветру. Сначала уйди сам, потом звони.")),
  ],
  30,
);

const firstWalk = lesson(
  "my-first-walk",
  ["My first walk: from checklist to diary", "Իմ առաջին արշավը՝ ստուգացանկից մինչև օրագիր", "Мой первый поход: от списка до дневника"],
  {
    en: ["Check the group and the kit before you leave", "Take decisions during the walk", "Look back on the walk and learn from it"],
    hy: ["Դուրս գալուց առաջ ստուգել խումբն ու իրերը", "Որոշումներ կայացնել արշավի ընթացքում", "Հետո քննարկել արշավը և դասեր քաղել"],
    ru: ["Проверять группу и вещи перед выходом", "Принимать решения в пути", "Разбирать поход и делать выводы"],
  },
  {
    en: `You can plan, dress, read marks and behave as a guest. Now put it all together into one real day.

~~~sim
safety level=adult
- An adult leads the walk. You help and learn.
- Three reasons to turn back without arguing: thunder, someone feels ill, the turn-round time has come.
~~~

## The evening before

Lay everything on the floor and tick it off:

- water and food, plus a reserve snack
- fleece, rain jacket, hat, spare socks
- charged phone, whistle, small torch
- plasters, personal medicines, sunscreen
- a map or a photo of the map
- a bag for rubbish

Look at the forecast once more. Send the message about your route.

## Five minutes at the start

The leader counts everyone and asks: is everybody well? Does everyone know the colour of the marks and the turn-round time? Who is first, who is last? From now on this number of people is repeated at **every** stop.

## On the way

Every hour ask yourself four short questions: **Am I warm and dry? Have I drunk? Do I know where I am? What is the sky doing?** If the answer to one of them is "no" or "I don't know", deal with it now, while it is a small problem.

A small torch may seem funny on a sunny day. But if somebody twists an ankle and you walk slowly, darkness comes sooner than you think.

## Back home

1. Call the person you left the message with.
2. Check for ticks, wash, drink.
3. Dry your shoes slowly, away from the heater.
4. Write a **walk diary**: date, route, kilometres, weather, who went, what you saw, what was missing from the backpack and what you carried for nothing. After three walks you will have your own perfect checklist.

~~~sim
sort
Go on or turn back?
# Go on | Turn back
- A light cloud, everyone is cheerful = 1
- You are ahead of your plan = 1
- Thunder far away = 2
- A friend has a bad stomach ache = 2
- The agreed turn-round time = 2
> Turning back is not a defeat. It is a decision good hikers take often.
~~~

## Practice

1. Go on a real walk of 3–5 km with your family and be the "keeper of the checklist".
2. Start a walk diary and write the first page.
3. Tell your class about one thing you would do differently next time.`,
    hy: `Դու արդեն գիտես պլանավորել, հագնվել, կարդալ նշանները և հյուրի պես վարվել։ Հիմա այդ ամենը հավաքի՛ր մեկ իսկական օրվա մեջ։

~~~sim
safety level=adult
- Արշավը ղեկավարում է մեծահասակը։ Դու օգնում ես և սովորում։
- Առանց վիճելու հետ դառնալու երեք պատճառ կա՝ որոտ, մեկի վատ ինքնազգացողություն, հետ դառնալու ժամ։
~~~

## Նախորդ երեկոյան

Ամեն ինչ դասավորի՛ր հատակին և ստուգի՛ր ցանկով․

- ջուր և ուտելիք, նաև պահուստային ուտելիք
- ֆլիսե սվիտեր, անձրևանոց, գլխարկ, պահեստային գուլպա
- լիցքավորված հեռախոս, սուլիչ, փոքր լապտեր
- սպեղանի, անձնական դեղեր, արևապաշտպան քսուք
- քարտեզ կամ քարտեզի լուսանկար
- տոպրակ աղբի համար

Մեկ անգամ էլ նայի՛ր եղանակի տեսությանը։ Ուղարկի՛ր երթուղու մասին հաղորդումը։

## Հինգ րոպե մեկնարկի պահին

Ղեկավարը հաշվում է բոլորին և հարցնում․ բոլորը լա՞վ են։ Բոլորը գիտե՞ն նշանների գույնը և հետ դառնալու ժամը։ Ո՞վ է առաջինը, ո՞վ՝ վերջինը։ Այսուհետ **ամեն** կանգառի նորից հաշվում եք մարդկանց։

## Ճանապարհին

Ամեն ժամ քեզ չորս կարճ հարց տուր․ **տա՞ք եմ և չո՞ր, ջուր խմե՞լ եմ, գիտե՞մ՝ որտեղ եմ, ի՞նչ է կատարվում երկնքում**։ Եթե պատասխաններից մեկը «ոչ» է կամ «չգիտեմ», լուծի՛ր հարցը հիմա, քանի դեռ այն փոքր է։

Արևոտ օրը լապտերը կարող է ծիծաղելի թվալ։ Բայց եթե մեկը ոտքը ոլորի և դանդաղ քայլեք, մութը կընկնի ավելի շուտ, քան կարծում ես։

## Տանը

1. Զանգի՛ր նրան, ում հաղորդում էիր թողել։
2. Ստուգի՛ր տզերը, լվացվի՛ր, ջուր խմի՛ր։
3. Կոշիկները չորացրո՛ւ դանդաղ՝ տաքացուցիչից հեռու։
4. Սկսի՛ր **արշավի օրագիր**․ ամսաթիվ, երթուղի, կիլոմետրեր, եղանակ, ով էր քեզ հետ, ինչ տեսար, ինչը չէր հերիքում ուսապարկում և ինչն իզուր տարար։ Երեք արշավից հետո քո կատարյալ ստուգացանկը կունենաս։

~~~sim
sort
Շարունակե՞լ, թե՞ հետ դառնալ։
# Շարունակել | Հետ դառնալ
- Թեթև ամպ է, բոլորն ուրախ են = 1
- Պլանից շուտ եք հասնում = 1
- Հեռվում որոտում է = 2
- Ընկերոջդ փորն ուժեղ ցավում է = 2
- Հասել է հետ դառնալու ժամը = 2
> Հետ դառնալը պարտություն չէ։ Լավ արշավականները հաճախ են այդպես որոշում։
~~~

## Առաջադրանքներ

1. Ընտանիքիդ հետ 3–5 կմ իսկական արշավի գնա՛ և եղի՛ր «ստուգացանկի պահապանը»։
2. Սկսի՛ր արշավի օրագիրը և լրացրո՛ւ առաջին էջը։
3. Դասարանին պատմի՛ր, թե ինչը հաջորդ անգամ այլ կերպ կանեիր։`,
    ru: `Ты уже умеешь планировать, одеваться, читать метки и вести себя как гость. Теперь собери всё это в один настоящий день.

~~~sim
safety level=adult
- Поход ведёт взрослый. Ты помогаешь и учишься.
- Три причины повернуть без споров: гром, кому-то плохо, наступило время поворота.
~~~

## Накануне вечером

Разложи всё на полу и отметь по списку:

- вода и еда, плюс запасной перекус
- флиска, куртка от дождя, кепка, запасные носки
- заряженный телефон, свисток, маленький фонарик
- пластырь, личные лекарства, крем от солнца
- карта или её фотография
- пакет для мусора

Ещё раз посмотри прогноз. Отправь сообщение о маршруте.

## Пять минут на старте

Ведущий пересчитывает всех и спрашивает: все ли хорошо себя чувствуют? Все ли знают цвет меток и время поворота? Кто первый, кто замыкающий? Теперь людей пересчитывают на **каждой** остановке.

## В пути

Каждый час задавай себе четыре коротких вопроса: **мне тепло и сухо? я пил? я знаю, где я? что происходит на небе?** Если хотя бы один ответ «нет» или «не знаю», займись этим сейчас, пока проблема маленькая.

В солнечный день фонарик кажется смешным. Но если кто-то подвернёт ногу и вы пойдёте медленно, темнота наступит раньше, чем ты думаешь.

## Дома

1. Позвони тому, кому оставил сообщение.
2. Проверь, нет ли клещей, умойся, попей.
3. Обувь суши медленно, подальше от батареи.
4. Заведи **дневник походов**: дата, маршрут, километры, погода, кто ходил, что видели, чего не хватило в рюкзаке и что нёс зря. Через три похода у тебя будет собственный идеальный список.

~~~sim
sort
Идти дальше или повернуть?
# Идти дальше | Повернуть
- Лёгкое облачко, все веселы = 1
- Вы опережаете план = 1
- Вдали гремит гром = 2
- У друга сильно болит живот = 2
- Наступило время поворота = 2
> Повернуть — не поражение. Хорошие туристы делают это часто.
~~~

## Задания

1. Сходи с семьёй в настоящий поход на 3–5 км и будь «хранителем списка».
2. Заведи дневник походов и заполни первую страницу.
3. Расскажи классу, что ты в следующий раз сделаешь иначе.`,
  },
  [
    q(t("Why carry a torch on a sunny day walk?", "Ինչո՞ւ արևոտ օրվա արշավին լապտեր վերցնել։", "Зачем фонарик в солнечный день?"), [t("To frighten animals", "Կենդանիներին վախեցնելու համար", "Чтобы пугать животных"), t("In case something delays you until dark", "Եթե ինչ-որ բան ուշացնի, և մութն ընկնի", "На случай, если задержитесь до темноты"), t("To dry wet socks", "Թաց գուլպաները չորացնելու համար", "Чтобы сушить мокрые носки")], 1, t("A twisted ankle or a wrong turn can easily add a few hours.", "Ոլորված ոտքը կամ սխալ շրջադարձը հեշտությամբ մի քանի ժամ կավելացնի։", "Подвёрнутая нога или неверный поворот легко добавят несколько часов.")),
    q(t("When is it time to turn back?", "Ե՞րբ է պետք հետ դառնալ։", "Когда пора поворачивать назад?"), [t("When someone feels ill", "Երբ մեկն իրեն վատ է զգում", "Когда кому-то плохо"), t("When another group overtakes you", "Երբ ուրիշ խումբ է ձեզնից առաջ անցնում", "Когда вас обогнала другая группа"), t("When the path goes uphill", "Երբ արահետը վերելք է դառնում", "Когда тропа пошла вверх")], 0, t("Illness, thunder and the agreed time are reasons to turn round at once.", "Վատ ինքնազգացողությունը, որոտը և պայմանավորված ժամը անմիջապես հետ դառնալու պատճառներ են։", "Плохое самочувствие, гром и условленное время — причины повернуть сразу.")),
    q(t("How often should the leader count the group?", "Որքա՞ն հաճախ պետք է ղեկավարը հաշվի խմբին։", "Как часто ведущий пересчитывает группу?"), [t("Only at the start", "Միայն սկզբում", "Только на старте"), t("Only at the end", "Միայն վերջում", "Только в конце"), t("When someone is missing", "Երբ մեկը պակասում է", "Когда кто-то пропал"), t("At the start and at every stop", "Սկզբում և ամեն կանգառի", "На старте и на каждой остановке")], 3, t("Counting often means that a missing person is noticed quickly and is still near.", "Եթե հաճախ եք հաշվում, հետ մնացողին շուտ կնկատեք, քանի դեռ նա մոտ է։", "Если считать часто, отставшего заметят сразу, пока он рядом.")),
    q(t("What is the first thing to do when you get home?", "Ի՞նչ պետք է անել առաջինը, երբ տուն ես հասել։", "Что сделать первым, вернувшись домой?"), [t("Put your boots on the heater", "Կոշիկները դնել տաքացուցիչի վրա", "Поставить ботинки на батарею"), t("Go to sleep", "Քնել", "Лечь спать"), t("Tell the person who was waiting that you are back", "Հայտնել սպասող մարդուն, որ վերադարձել ես", "Сообщить тому, кто ждал, что ты вернулся")], 2, t("Otherwise they will worry and may call the rescuers for nothing.", "Հակառակ դեպքում նա կանհանգստանա և կարող է իզուր փրկարարներ կանչել։", "Иначе он будет волноваться и может зря вызвать спасателей.")),
  ],
  30,
);

export const hikingGrade5: CourseSeed = {
  subject: "hiking",
  grade: 5,
  title: t("Hiking · Grade 5 · My first day walk", "Արշավ · 5-րդ դասարան · Իմ առաջին մեկօրյա արշավը", "Походы · 5 класс · Мой первый однодневный поход"),
  description: t(
    "Experimental course. Plan a day walk with an adult, dress for it, read trail marks, walk as a group and leave nature as you found it.",
    "Փորձարարական դասընթաց։ Մեծահասակի հետ պլանավորել մեկօրյա արշավ, ճիշտ հագնվել, կարդալ արահետի նշանները, քայլել խմբով և բնությունը թողնել այնպես, ինչպես գտել ես։",
    "Экспериментальный курс. Спланировать со взрослым однодневный поход, правильно одеться, читать метки тропы, идти группой и оставить природу такой, какой она была.",
  ),
  curriculumNotes: hikingNotes,
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    {
      title: t("Getting ready", "Պատրաստվում ենք", "Готовимся"),
      summary: t("Route, time, clothes, water and the backpack.", "Երթուղի, ժամանակ, հագուստ, ջուր և ուսապարկ։", "Маршрут, время, одежда, вода и рюкзак."),
      lessons: [planAWalk, clothes, water],
    },
    {
      title: t("On the trail", "Արահետի վրա", "На тропе"),
      summary: t("Trail marks, walking together and small dangers.", "Արահետի նշաններ, խմբով քայլել և փոքր վտանգներ։", "Метки, движение группой и мелкие опасности."),
      lessons: [marks, together, hazards],
    },
    {
      title: t("Nature's guest", "Բնության հյուրը", "Гость природы"),
      summary: t("Leave no trace, and put it all together in a real walk.", "Հետք չթողնել և ամեն ինչ կիրառել իսկական արշավում։", "Не оставлять следов и применить всё в настоящем походе."),
      lessons: [nature, firstWalk],
    },
  ],
};
