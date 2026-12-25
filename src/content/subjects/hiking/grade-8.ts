import { lesson, num, order, q, t, type CourseSeed } from "../../types";
import { hikingNotes } from "./notes";

/**
 * Sources, checked 24 December 2026:
 * - Backcountry lightning risk management (J. Gookin): weather.gov/media/owlie/backcountry_lightning.pdf;
 *   30 minutes after the last thunder: weather.gov/safety/lightning-outdoors
 * - Storms in the Caucasus mostly in the early afternoon and after midnight: caucasus-trekking.com/staysafe/storms
 * - Camp and toilet 60 m (200 feet) from water, hole 15–20 cm: lnt.org, nps.gov
 * - Dogs, bears and food storage: transcaucasiantrail.org "Stay safe"; bears: nps.gov/subjects/bears/safety.htm
 * - Snake bite: rescue.mia.gov.am and Resuscitation Council UK first aid guidelines 2025. They disagree on
 *   bandaging, so the lesson teaches only what both say and leaves bandages to the dispatcher.
 * - Forest fires in Russia: Government Resolution 1614 of 07.10.2020 (bare strip at least 0.5 m, not under crowns).
 */

const contours = lesson(
  "read-the-relief",
  ["Reading the relief: contour lines", "Կարդում ենք ռելիեֆը․ հորիզոնականներ", "Читаем рельеф: горизонтали"],
  {
    en: ["Work out height and climb from contour lines", "Recognise a ridge, a valley, a saddle and a cliff", "Choose the gentler way up"],
    hy: ["Հորիզոնականներով հաշվել բարձրությունն ու վերելքը", "Ճանաչել լեռնաճյուղը, հովիտը, թամբոցը և ժայռը", "Ընտրել ավելի մեղմ վերելքը"],
    ru: ["Определять по горизонталям высоту и набор высоты", "Узнавать хребет, долину, седловину и обрыв", "Выбирать более пологий подъём"],
  },
  {
    en: `Two routes on the map are both 4 km long. One takes an hour, the other three. The difference is hidden in the thin brown lines.

## What a contour line says

A contour line joins points of the same height. Imagine a lake rising step by step around a mountain: each shoreline is a contour.

~~~sim
diagram contour
~~~

The difference in height between two neighbouring lines is the **contour interval**. It is written near the scale: on hiking maps usually 10, 20 or 40 m. Every fifth line is thicker and has a number.

**Example.** The interval is 20 m. Between the stream and the chapel your path crosses 12 lines going up. The climb is 12 × 20 = **240 m**.

## Shapes to recognise

| On the map | In the mountains |
|---|---|
| Lines close together | a steep slope |
| Lines far apart | gentle ground |
| Closed rings, the numbers grow inwards | a summit |
| V-shaped bends pointing **uphill** | a valley, often with a stream |
| V- or U-shaped bends pointing **downhill** | a ridge |
| A dip between two summits | a saddle, or pass |
| Lines run together | a cliff |

## Choosing the way

A path that crosses the lines straight on is short but steep. A path that runs along a line stays level. Good trails climb slantwise, in zigzags. Don't cut the corners: on a bare shortcut the rain soon digs a gully.

~~~sim
safety level=care
- With a 20 m interval, a cliff 15 m high may not appear on the map at all. Trust your eyes more than the paper.
- Never go down a slope if you cannot see where it ends.
~~~

~~~sim
sort
Easy or hard to walk?
# Easier | Harder
- Lines far apart = 1
- The path runs along a line = 1
- The path zigzags across the lines = 1
- Ten lines within one centimetre = 2
- Lines that run together = 2
> The closer the lines you cross, the steeper the ground.
~~~

## Practice

1. On an online relief map find a summit, a saddle and a valley near your home.
2. Count the lines between two points and work out the climb.
3. Model a hill from clay, cut it into equal layers and draw round each layer: you have made a contour map.`,
    hy: `Քարտեզի վրա երկու երթուղի կա, երկուսն էլ՝ 4 կմ։ Մեկը մեկ ժամ է տևում, մյուսը՝ երեք։ Տարբերությունը թաքնված է շագանակագույն բարակ գծերի մեջ։

## Ինչ է ասում հորիզոնականը

Հորիզոնականը միացնում է նույն բարձրության կետերը։ Պատկերացրո՛ւ լիճ, որի ջուրն աստիճան առ աստիճան բարձրանում է լեռան շուրջը․ ամեն ափագիծը մի հորիզոնական է։

~~~sim
diagram contour
~~~

Երկու հարևան գծերի բարձրությունների տարբերությունը կոչվում է **հատույթի բարձրություն**։ Այն գրված է մասշտաբի մոտ․ արշավային քարտեզներում սովորաբար 10, 20 կամ 40 մ է։ Ամեն հինգերորդ գիծն ավելի հաստ է և թիվ ունի։

**Օրինակ։** Հատույթի բարձրությունը 20 մ է։ Առվից մինչև մատուռ արահետդ վերելքի ժամանակ հատում է 12 գիծ։ Վերելքը 12 × 20 = **240 մ** է։

## Ձևեր, որոնք պետք է ճանաչել

| Քարտեզի վրա | Լեռներում |
|---|---|
| Գծերը մոտ են իրար | զառիթափ լանջ |
| Գծերը հեռու են իրարից | մեղմ տեղանք |
| Փակ օղակներ, թվերը մեծանում են դեպի ներս | գագաթ |
| V-աձև ծալքեր՝ ուղղված **դեպի վեր** | հովիտ, հաճախ՝ առվով |
| V-աձև կամ կլոր ծալքեր՝ ուղղված **դեպի վար** | լեռնաճյուղ |
| Իջվածք երկու գագաթների միջև | թամբոց կամ լեռնանցք |
| Գծերը միաձուլվում են | ժայռ |

## Ընտրում ենք ճանապարհը

Գծերն ուղիղ կտրող արահետը կարճ է, բայց զառիթափ։ Գծի երկայնքով գնացող արահետը հարթ է։ Լավ արահետները բարձրանում են թեք՝ ոլորաններով։ Մի՛ կրճատիր ոլորանները․ մերկացած կարճ ճանապարհն անձրևը շուտով ձորակի կվերածի։

~~~sim
safety level=care
- Եթե հատույթի բարձրությունը 20 մ է, 15 մետրանոց ժայռը կարող է քարտեզի վրա ընդհանրապես չերևալ։ Աչքերիդ ավելի շատ վստահիր, քան թղթին։
- Երբեք մի՛ իջիր այն լանջով, որի վերջը չես տեսնում։
~~~

~~~sim
sort
Հե՞շտ է քայլել, թե՞ դժվար։
# Ավելի հեշտ | Ավելի դժվար
- Գծերը հեռու են իրարից = 1
- Արահետը գնում է գծի երկայնքով = 1
- Արահետը գծերը հատում է ոլորաններով = 1
- Մեկ սանտիմետրում տասը գիծ կա = 2
- Գծերը միաձուլվում են = 2
> Որքան մոտ են իրար այն գծերը, որոնք հատում ես, այնքան զառիթափ է տեղանքը։
~~~

## Առաջադրանքներ

1. Առցանց ռելիեֆային քարտեզի վրա տանդ մոտակայքում գտի՛ր գագաթ, թամբոց և հովիտ։
2. Հաշվի՛ր երկու կետերի միջև եղած գծերը և գտի՛ր վերելքի չափը։
3. Կավից բլուր սարքի՛ր, կտրի՛ր հավասար շերտերի և ուրվագծի՛ր ամեն շերտը․ ստացար հորիզոնականներով քարտեզ։`,
    ru: `На карте два маршрута, оба по 4 км. Один займёт час, другой — три. Разница спрятана в тонких коричневых линиях.

## О чём говорит горизонталь

Горизонталь соединяет точки одинаковой высоты. Представь озеро, которое ступенька за ступенькой поднимается вокруг горы: каждая береговая линия — это горизонталь.

~~~sim
diagram contour
~~~

Разница высот между соседними линиями называется **высотой сечения рельефа**. Она написана рядом с масштабом: на туристских картах обычно 10, 20 или 40 м. Каждая пятая линия толще и подписана.

**Пример.** Сечение 20 м. От ручья до часовни тропа вверх пересекает 12 линий. Набор высоты 12 × 20 = **240 м**.

## Какие формы узнавать

| На карте | В горах |
|---|---|
| Линии близко | крутой склон |
| Линии далеко друг от друга | пологое место |
| Замкнутые кольца, числа растут к середине | вершина |
| V-образные изгибы, направленные **вверх по склону** | долина, часто с ручьём |
| V- или U-образные изгибы, направленные **вниз по склону** | хребет, отрог |
| Понижение между двумя вершинами | седловина, перевал |
| Линии сливаются | обрыв |

## Выбираем путь

Тропа, которая режет линии напрямик, короткая, но крутая. Тропа вдоль линии идёт ровно. Хорошие тропы поднимаются наискосок, зигзагами. Не срезай углы: на голом срезе дождь скоро промоет овраг.

~~~sim
safety level=care
- При сечении 20 м обрыв высотой 15 м может вообще не попасть на карту. Верь глазам больше, чем бумаге.
- Никогда не спускайся по склону, если не видишь, чем он кончается.
~~~

~~~sim
sort
Идти легко или трудно?
# Легче | Труднее
- Линии далеко друг от друга = 1
- Тропа идёт вдоль линии = 1
- Тропа пересекает линии зигзагом = 1
- Десять линий в одном сантиметре = 2
- Линии сливаются = 2
> Чем ближе линии, которые ты пересекаешь, тем круче местность.
~~~

## Задания

1. На онлайн-карте рельефа найди рядом с домом вершину, седловину и долину.
2. Посчитай линии между двумя точками и определи набор высоты.
3. Слепи из глины холм, разрежь на равные слои и обведи каждый: получилась карта с горизонталями.`,
  },
  [
    q(t("The contour interval is 20 m and a path crosses 15 lines, all uphill. How big is the climb?", "Հատույթի բարձրությունը 20 մ է, արահետը վերելքի ժամանակ հատում է 15 գիծ։ Որքա՞ն է վերելքը։", "Сечение рельефа 20 м, тропа вверх пересекает 15 линий. Каков набор высоты?"), [t("35 m", "35 մ", "35 м"), t("150 m", "150 մ", "150 м"), t("300 m", "300 մ", "300 м")], 2, t("15 × 20 = 300 m.", "15 × 20 = 300 մ։", "15 × 20 = 300 м.")),
    q(t("On a hiking map V-shaped bends of contour lines point uphill. What is it most likely?", "Արշավային քարտեզում հորիզոնականների V-աձև ծալքերն ուղղված են դեպի վեր։ Ամենայն հավանականությամբ ի՞նչ է դա։", "На туристской карте V-образные изгибы горизонталей направлены вверх по склону. Что это скорее всего?"), [t("A valley", "Հովիտ", "Долина"), t("A summit", "Գագաթ", "Вершина"), t("A ridge", "Լեռնաճյուղ", "Хребет")], 0, t("In a valley the lines bend towards higher ground; on a ridge they bend downhill.", "Հովտում գծերը թեքվում են դեպի բարձրադիր մասը, իսկ լեռնաճյուղի վրա՝ դեպի վար։", "В долине линии изгибаются к верховьям, а на хребте — вниз.")),
    q(t("What is a saddle in the mountains?", "Ի՞նչ է թամբոցը լեռներում։", "Что такое седловина в горах?"), [t("The highest point", "Ամենաբարձր կետը", "Самая высокая точка"), t("A lower place between two summits", "Երկու գագաթների միջև ընկած ցածր տեղը", "Понижение между двумя вершинами"), t("A vertical wall", "Ուղղաձիգ պատ", "Отвесная стена"), t("A flat valley floor", "Հովտի հարթ հատակը", "Ровное дно долины")], 1, t("It is often the easiest place to cross a ridge, so many passes lie on saddles.", "Հաճախ դա լեռնաշղթան անցնելու ամենահեշտ տեղն է, ուստի շատ լեռնանցքներ թամբոցներում են։", "Часто это самое удобное место, чтобы перейти хребет, поэтому многие перевалы лежат в седловинах.")),
    q(t("Why might a 15 m cliff be missing from a map with a 20 m contour interval?", "Ինչո՞ւ 15 մետրանոց ժայռը կարող է չերևալ քարտեզի վրա, որի հատույթի բարձրությունը 20 մ է։", "Почему обрыва в 15 м может не быть на карте с сечением 20 м?"), [t("It may fit between two neighbouring lines", "Այն կարող է տեղավորվել երկու հարևան գծերի միջև", "Он может поместиться между соседними линиями"), t("Cliffs are never drawn", "Ժայռերը երբեք չեն պատկերում", "Обрывы никогда не рисуют"), t("The map is out of date", "Քարտեզը հնացած է", "Карта устарела")], 0, t("Contours show the height only every 20 m; what happens in between is hidden.", "Հորիզոնականները բարձրությունը ցույց են տալիս միայն ամեն 20 մ-ը մեկ, միջև եղածը թաքնված է։", "Горизонтали показывают высоту только через каждые 20 м, а то, что между ними, скрыто.")),
  ],
);

const bearing = lesson(
  "walk-on-a-bearing",
  ["Walking on a bearing", "Քայլում ենք ազիմուտով", "Идём по азимуту"],
  {
    en: ["Take a bearing from the map", "Follow it round obstacles", "Know why the needle does not point exactly north"],
    hy: ["Քարտեզից ազիմուտ վերցնել", "Պահել այն՝ շրջանցելով արգելքները", "Իմանալ, թե ինչու սլաքը ճիշտ հյուսիս ցույց չի տալիս"],
    ru: ["Снимать азимут с карты", "Держать его, обходя препятствия", "Знать, почему стрелка показывает не точно на север"],
  },
  {
    en: `Fog has covered the meadow. You know that the hut is 600 m to the north-east, but you can't see it. A **bearing** will take you there.

A bearing (azimuth) is the angle between north and your direction, counted **clockwise** from 0° to 360°: north 0°, east 90°, south 180°, west 270°.

~~~sim
diagram compass
~~~

## Taking a bearing with a baseplate compass

1. Lay the long edge of the compass on the map from **where you are** to **where you want to go**.
2. Turn the ring until its lines are parallel to the map's north lines and N points to the top of the map. Read the number at the mark: that is the bearing.
3. Take the compass off the map, hold it level at your chest and turn **your whole body** until the red end of the needle lies in the red gate.
4. The arrow on the base now points to your goal.

## Following it

Don't stare at the needle. Choose a tree or a stone exactly on the line, walk to it, choose the next. In fog send a friend ahead to the edge of sight, no further than you can hear, and guide them left or right by voice.

To go round a pond, turn 90° and count the steps, walk past it, then turn back 90° and take the same number of steps.

## The needle's small lie

The needle points to the **magnetic** pole, not the true one. The difference is called **declination**. It depends on the place and slowly changes. In Armenia it is several degrees to the east. An error of 6° takes you about 100 m aside after 1 km. The exact value is printed on good maps or can be found on a declination calculator.

~~~sim
safety level=care
- Practise on an open field first, with an adult near.
- Keep phones, knives and power banks away from the compass.
- A bearing goes straight, even over a cliff. Check on the map what lies on the line.
~~~

## Practice

1. Stand in a field, set 0° and walk 20 steps, then 120° and 20 steps, then 240° and 20 steps. You should return to the start.
2. Take the bearing from your school to your home on a map.
3. With a friend, walk 200 m on a bearing using the "tree to tree" method.`,
    hy: `Մառախուղը ծածկել է մարգագետինը։ Գիտես, որ տնակը 600 մ դեպի հյուսիս-արևելք է, բայց չես տեսնում այն։ Այնտեղ քեզ կտանի **ազիմուտը**։

Ազիմուտը հյուսիսի և քո ուղղության միջև եղած անկյունն է, որը հաշվում են **ժամսլաքի ուղղությամբ**՝ 0°-ից մինչև 360°․ հյուսիսը 0° է, արևելքը՝ 90°, հարավը՝ 180°, արևմուտքը՝ 270°։

~~~sim
diagram compass
~~~

## Ինչպես վերցնել ազիմուտը թափանցիկ հիմքով կողմնացույցով

1. Կողմնացույցի երկար եզրը դի՛ր քարտեզի վրա՝ **որտեղ ես**-ից դեպի **ուր ես գնում**։
2. Պտտի՛ր օղակը, մինչև դրա գծերը զուգահեռ լինեն քարտեզի հյուսիսային գծերին, իսկ N տառը նայի քարտեզի վերևը։ Նշագծի մոտ կարդա՛ թիվը․ դա ազիմուտն է։
3. Վերցրո՛ւ կողմնացույցը քարտեզից, հորիզոնական պահի՛ր կրծքիդ մոտ և պտտվի՛ր **ամբողջ մարմնով**, մինչև սլաքի կարմիր ծայրը մտնի օղակի կարմիր ուրվագծի մեջ։
4. Հիմքի սլաքը հիմա ցույց է տալիս նպատակդ։

## Ինչպես պահել ուղղությունը

Անընդհատ սլաքին մի՛ նայիր։ Ընտրի՛ր ճիշտ գծի վրա գտնվող ծառ կամ քար, հասի՛ր դրան, ընտրի՛ր հաջորդը։ Մառախուղում ընկերոջդ առաջ ուղարկի՛ր մինչև տեսանելիության եզրը, բայց այնքան, որ ձայնդ լսի, և խոսքով ուղղի՛ր ձախ կամ աջ։

Լճակը շրջանցելու համար թեքվի՛ր 90° և հաշվի՛ր քայլերդ, անցի՛ր լճակի կողքով, հետո հետ թեքվի՛ր 90° և արա՛ նույնքան քայլ։

## Սլաքի փոքրիկ սուտը

Սլաքը ցույց է տալիս **մագնիսական** բևեռը, ոչ թե իսկականը։ Տարբերությունը կոչվում է **մագնիսական խոտորում**։ Այն կախված է վայրից և դանդաղ փոխվում է։ Հայաստանում այն մի քանի աստիճան է դեպի արևելք։ 6° սխալը 1 կմ-ից հետո քեզ կտանի մոտ 100 մ մի կողմ։ Ճշգրիտ արժեքը գրված է լավ քարտեզների վրա, կարելի է գտնել նաև առցանց հաշվիչով։

~~~sim
safety level=care
- Սկզբում վարժվի՛ր բաց դաշտում, երբ մոտակայքում մեծահասակ կա։
- Հեռախոսը, դանակը և արտաքին մարտկոցը հեռո՛ւ պահիր կողմնացույցից։
- Ազիմուտն ուղիղ է տանում, նույնիսկ ժայռի վրայով։ Քարտեզով ստուգի՛ր, թե ինչ կա այդ գծի վրա։
~~~

## Առաջադրանքներ

1. Դաշտում ընտրի՛ր 0° և արա՛ 20 քայլ, հետո՝ 120° և 20 քայլ, հետո՝ 240° և 20 քայլ։ Պետք է վերադառնաս սկզբնակետ։
2. Քարտեզի վրա գտի՛ր դպրոցից մինչև տուն ազիմուտը։
3. Ընկերոջդ հետ 200 մ քայլի՛ր ազիմուտով՝ «ծառից ծառ» եղանակով։`,
    ru: `Луг накрыло туманом. Ты знаешь, что до избушки 600 м на северо-восток, но её не видно. Туда приведёт **азимут**.

Азимут — это угол между направлением на север и твоим направлением, который отсчитывают **по часовой стрелке** от 0° до 360°: север 0°, восток 90°, юг 180°, запад 270°.

~~~sim
diagram compass
~~~

## Как снять азимут компасом с прозрачной платой

1. Положи длинный край компаса на карту от точки, **где ты**, к точке, **куда идёшь**.
2. Поворачивай кольцо, пока его линии не станут параллельны северным линиям карты, а N не покажет на верх карты. Прочитай число у метки: это азимут.
3. Сними компас с карты, держи его ровно у груди и поворачивайся **всем телом**, пока красный конец стрелки не войдёт в красный контур на кольце.
4. Теперь стрелка на плате показывает на цель.

## Как идти

Не смотри всё время на стрелку. Выбери дерево или камень точно на линии, дойди до него, выбери следующий. В тумане пошли друга вперёд до границы видимости, но не дальше, чем слышен голос, и поправляй его словами «левее», «правее».

Чтобы обойти пруд, поверни на 90° и считай шаги, пройди вдоль него, потом поверни обратно на 90° и сделай столько же шагов.

## Маленькая неправда стрелки

Стрелка показывает на **магнитный** полюс, а не на географический. Разница называется **магнитным склонением**. Оно зависит от места и медленно меняется. В Армении это несколько градусов к востоку. Ошибка в 6° через километр уведёт тебя примерно на 100 м в сторону. Точное значение напечатано на хороших картах, его можно найти и в онлайн-калькуляторе.

~~~sim
safety level=care
- Сначала тренируйся на открытом поле, когда рядом взрослый.
- Держи телефон, нож и внешний аккумулятор подальше от компаса.
- Азимут ведёт прямо, даже через обрыв. Проверь по карте, что лежит на линии.
~~~

## Задания

1. На поле пройди 20 шагов по азимуту 0°, потом 20 по 120°, потом 20 по 240°. Ты должен вернуться в начало.
2. Определи по карте азимут от школы до дома.
3. Вместе с другом пройди 200 м по азимуту способом «от дерева к дереву».`,
  },
  [
    q(t("Which direction is a bearing of 90°?", "Ո՞ր ուղղությունն է 90° ազիմուտը։", "Какому направлению соответствует азимут 90°?"), [t("North", "Հյուսիս", "Север"), t("East", "Արևելք", "Восток"), t("West", "Արևմուտք", "Запад"), t("South", "Հարավ", "Юг")], 1, t("Degrees are counted clockwise from north: a quarter of a circle takes you to the east.", "Աստիճանները հաշվում են հյուսիսից ժամսլաքի ուղղությամբ․ շրջանի քառորդը հասցնում է արևելք։", "Градусы считают от севера по часовой стрелке: четверть круга — это восток.")),
    q(t("You walked to a lake on a bearing of 60°. Which bearing takes you back?", "Լիճ ես հասել 60° ազիմուտով։ Ո՞ր ազիմուտը քեզ հետ կտանի։", "Ты дошёл до озера по азимуту 60°. По какому азимуту возвращаться?"), [t("120°", "120°", "120°"), t("300°", "300°", "300°"), t("240°", "240°", "240°")], 2, t("The way back differs by 180°: 60 + 180 = 240.", "Հետդարձի ուղղությունը տարբերվում է 180°-ով․ 60 + 180 = 240։", "Обратное направление отличается на 180°: 60 + 180 = 240.")),
    q(t("What is magnetic declination?", "Ի՞նչ է մագնիսական խոտորումը։", "Что такое магнитное склонение?"), [t("The angle between true and magnetic north", "Իսկական և մագնիսական հյուսիսների միջև անկյունը", "Угол между истинным и магнитным севером"), t("The slope of a mountain", "Լեռան լանջի թեքությունը", "Крутизна склона"), t("A fault in the compass", "Կողմնացույցի անսարքություն", "Неисправность компаса")], 0, t("The magnetic pole is not at the geographic one, so the needle is off by an angle that depends on the place.", "Մագնիսական բևեռը չի համընկնում աշխարհագրականի հետ, ուստի սլաքը շեղվում է վայրից կախված անկյունով։", "Магнитный полюс не совпадает с географическим, поэтому стрелка отклоняется на угол, зависящий от места.")),
    order(t("Put the steps of taking a bearing in order.", "Դասավորի՛ր ազիմուտը վերցնելու քայլերը։", "Расставь по порядку шаги, как снять азимут."), [
      t("Lay the edge of the compass from start to goal", "Կողմնացույցի եզրը դնել սկզբնակետից դեպի նպատակը", "Приложить край компаса от начала к цели"),
      t("Turn the ring to the map's north", "Օղակը պտտել դեպի քարտեզի հյուսիսը", "Повернуть кольцо на север карты"),
      t("Turn your body until the needle is in the gate", "Պտտվել մարմնով, մինչև սլաքը մտնի ուրվագծի մեջ", "Повернуться всем телом, пока стрелка не войдёт в контур"),
      t("Walk towards a landmark on the line", "Քայլել դեպի գծի վրա գտնվող կողմնորոշիչը", "Идти к ориентиру на линии"),
    ]),
  ],
);

const distance = lesson(
  "distance-and-time",
  ["How far and how long?", "Որքա՞ն հեռու է և որքա՞ն կտևի", "Далеко ли и долго ли?"],
  {
    en: ["Measure a winding path on a map", "Calculate walking time with the climb", "Measure distance in paces"],
    hy: ["Քարտեզով չափել ոլորապտույտ արահետը", "Հաշվել քայլքի ժամանակը՝ վերելքը ներառյալ", "Հեռավորությունը չափել քայլերով"],
    ru: ["Измерять по карте извилистую тропу", "Рассчитывать время с учётом подъёма", "Измерять расстояние шагами"],
  },
  {
    en: `"It's only 8 km, we'll be there in an hour and a half!" In the park, perhaps. In the mountains this sentence has kept many groups out until dark.

## Distance: a thread and the scale

Lay a thread along every bend of the path on the map, then straighten it against a ruler. On a scale of 1 : 50 000 one centimetre is 500 m, so 14 cm is 7 km. Real paths wind more than the drawn ones: add about 10–20%.

## Time: distance plus climb

In 1892 the Scottish climber William Naismith wrote down a simple rule, and it is still used:

- **1 hour for every 5 km** of distance,
- plus **1 hour for every 600 m** of climb.

**Example.** 10 km with 600 m of climb: 10 ÷ 5 = 2 h, 600 ÷ 600 = 1 h, together 3 hours.

This is the time of a strong adult without stops. For a school group with rucksacks take **one and a half times** as much: 4.5 hours. Then add the stops. A steep descent does not save time either.

## Check yourself on the way

Mark three or four points on the route and write next to each the time you expect to reach it. If at the second point you are 40 minutes late, the rest of the day will be late too. Shorten the route **now**.

## Counting paces

Walk 100 m, measured on a running track, and count every second step (each time your left foot lands). Most people get 60–70 such double paces. Uphill, in snow and with a heavy rucksack there will be more. In fog your paces and the compass together tell you when you should have reached the bridge.

~~~sim
safety level=care
- Plan to finish at least two hours before dark.
- If the calculation comes out longer than your daylight, choose another route, not a faster pace.
~~~

## Practice

1. Work out the time for a 12 km route with 900 m of climb for a school group.
2. Find your number of double paces in 100 m on the flat and uphill.
3. On your next walk compare your calculated and real time.`,
    hy: `«Ընդամենը 8 կմ է, մեկուկես ժամում կհասնենք»։ Այգում՝ գուցե։ Լեռներում այս խոսքի պատճառով շատ խմբեր մինչև մութն ընկնելը ճանապարհին են մնացել։

## Հեռավորությունը՝ թել և մասշտաբ

Թելը դի՛ր քարտեզի վրա՝ արահետի բոլոր ոլորաններով, հետո ուղղի՛ր և չափի՛ր քանոնով։ 1 : 50 000 մասշտաբի դեպքում մեկ սանտիմետրը 500 մ է, ուրեմն 14 սմ-ը 7 կմ է։ Իրական արահետները նկարվածից ավելի ոլորուն են․ ավելացրո՛ւ մոտ 10–20%։

## Ժամանակը՝ հեռավորություն գումարած վերելք

1892 թվականին շոտլանդացի լեռնագնաց Ուիլյամ Նեյսմիթը մի պարզ կանոն գրեց, որը մինչև այսօր օգտագործում են․

- **1 ժամ՝ ամեն 5 կմ** ճանապարհի համար,
- գումարած **1 ժամ՝ ամեն 600 մ** վերելքի համար։

**Օրինակ։** 10 կմ՝ 600 մ վերելքով․ 10 ÷ 5 = 2 ժ, 600 ÷ 600 = 1 ժ, միասին՝ 3 ժամ։

Սա ուժեղ մեծահասակի ժամանակն է՝ առանց կանգառների։ Ուսապարկերով դպրոցական խմբի համար վերցրո՛ւ **մեկուկես անգամ** ավելի՝ 4,5 ժամ։ Հետո ավելացրո՛ւ կանգառները։ Զառիթափ վայրէջքն էլ ժամանակ չի խնայում։

## Ստուգի՛ր քեզ ճանապարհին

Երթուղու վրա նշի՛ր երեք-չորս կետ և ամեն մեկի կողքին գրի՛ր սպասվող ժամը։ Եթե երկրորդ կետում արդեն 40 րոպե ուշացել եք, օրվա մնացած մասն էլ կուշանա։ Երթուղին կրճատե՛ք **հիմա**։

## Հաշվում ենք քայլերը

Մարզադաշտի վազքուղու վրա անցի՛ր չափված 100 մ և հաշվի՛ր ամեն երկրորդ քայլը (ամեն անգամ, երբ ձախ ոտքդ դիպչում է գետնին)։ Մարդկանց մեծ մասի մոտ 60–70 այդպիսի զույգ քայլ է ստացվում։ Վերելքին, ձյան մեջ և ծանր ուսապարկով քայլերն ավելի շատ կլինեն։ Մառախուղում քայլերն ու կողմնացույցը միասին կհուշեն, թե երբ պետք է հասած լինեիր կամրջին։

~~~sim
safety level=care
- Պլանավորի՛ր ավարտել մութն ընկնելուց առնվազն երկու ժամ առաջ։
- Եթե հաշվարկն ավելի երկար է, քան լույս օրը, ուրիշ երթուղի ընտրի՛ր, ոչ թե ավելի մեծ արագություն։
~~~

## Առաջադրանքներ

1. Հաշվի՛ր դպրոցական խմբի ժամանակը 12 կմ երթուղու համար՝ 900 մ վերելքով։
2. Պարզի՛ր, թե քանի զույգ քայլ ես անում 100 մետրում՝ հարթ տեղում և վերելքին։
3. Հաջորդ արշավին համեմատի՛ր հաշվարկած և իրական ժամանակը։`,
    ru: `«Тут всего 8 км, дойдём за полтора часа!» В парке — возможно. В горах из-за этой фразы многие группы оставались в пути до темноты.

## Расстояние: нитка и масштаб

Уложи нитку на карте вдоль всех изгибов тропы, потом выпрями и приложи к линейке. В масштабе 1 : 50 000 один сантиметр — это 500 м, значит, 14 см — 7 км. Настоящие тропы извилистее нарисованных: добавь примерно 10–20%.

## Время: расстояние плюс подъём

В 1892 году шотландский альпинист Уильям Нейсмит записал простое правило, которым пользуются до сих пор:

- **1 час на каждые 5 км** пути,
- плюс **1 час на каждые 600 м** подъёма.

**Пример.** 10 км и 600 м подъёма: 10 ÷ 5 = 2 ч, 600 ÷ 600 = 1 ч, вместе 3 часа.

Это время сильного взрослого без остановок. Для школьной группы с рюкзаками бери **в полтора раза** больше: 4,5 часа. Потом добавь привалы. Крутой спуск времени тоже не экономит.

## Проверяй себя в пути

Отметь на маршруте три-четыре точки и рядом с каждой запиши время, когда рассчитываешь там быть. Если ко второй точке вы опоздали на 40 минут, опоздает и весь остальной день. Сокращайте маршрут **сейчас**.

## Считаем шаги

Пройди 100 м по беговой дорожке и считай каждый второй шаг (когда на землю встаёт левая нога). У большинства выходит 60–70 таких пар шагов. В гору, по снегу и с тяжёлым рюкзаком их будет больше. В тумане шаги вместе с компасом подскажут, когда ты уже должен был дойти до моста.

~~~sim
safety level=care
- Планируй закончить хотя бы за два часа до темноты.
- Если по расчёту выходит дольше, чем световой день, выбирай другой маршрут, а не более быстрый темп.
~~~

## Задания

1. Рассчитай время школьной группы для маршрута 12 км с подъёмом 900 м.
2. Узнай, сколько у тебя пар шагов в 100 м по ровному месту и в гору.
3. В следующем походе сравни расчётное время с настоящим.`,
  },
  [
    num(t("A route is 15 km long with 1200 m of climb. How many hours does Naismith's rule give, without stops?", "Երթուղին 15 կմ է, վերելքը՝ 1200 մ։ Քանի՞ ժամ է ստացվում Նեյսմիթի կանոնով՝ առանց կանգառների։", "Маршрут 15 км с подъёмом 1200 м. Сколько часов получится по правилу Нейсмита, без остановок?"), 5, { unit: t("h", "ժ", "ч"), explanation: t("15 ÷ 5 = 3 h and 1200 ÷ 600 = 2 h, together 5 h.", "15 ÷ 5 = 3 ժ և 1200 ÷ 600 = 2 ժ, միասին՝ 5 ժ։", "15 ÷ 5 = 3 ч и 1200 ÷ 600 = 2 ч, вместе 5 ч.") }),
    q(t("On a map at 1 : 50 000 a path measures 8 cm. How long is it really?", "1 : 50 000 մասշտաբի քարտեզում արահետը 8 սմ է։ Իրականում որքա՞ն է։", "На карте масштаба 1 : 50 000 тропа занимает 8 см. Какова её длина на местности?"), [t("400 m", "400 մ", "400 м"), t("4 km", "4 կմ", "4 км"), t("40 km", "40 կմ", "40 км")], 1, t("1 cm is 500 m, so 8 cm is 4000 m.", "1 սմ-ը 500 մ է, ուրեմն 8 սմ-ը 4000 մ է։", "1 см — 500 м, значит, 8 см — 4000 м.")),
    q(t("At the second checkpoint your group is already 40 minutes late. What is wisest?", "Երկրորդ ստուգակետում ձեր խումբն արդեն 40 րոպե ուշացել է։ Ո՞րն է ամենախելամիտը։", "У второй контрольной точки группа уже отстаёт на 40 минут. Что разумнее всего?"), [t("Run to catch up", "Վազել, որ հասցնեք", "Бежать, чтобы наверстать"), t("Skip water and food stops", "Հրաժարվել ջրի և ուտելու կանգառներից", "Отказаться от остановок на воду и еду"), t("Hope that the path gets easier", "Հուսալ, որ արահետը կհեշտանա", "Надеяться, что тропа станет легче"), t("Shorten the route now", "Երթուղին հիմա կրճատել", "Сократить маршрут сейчас")], 3, t("A delay usually grows during the day, and there are more ways to shorten the route early on.", "Ուշացումն օրվա ընթացքում սովորաբար մեծանում է, իսկ սկզբում կրճատելու ավելի շատ հնարավորություն կա։", "За день опоздание обычно растёт, а в начале больше возможностей сократить путь.")),
    q(t("Why should a school group multiply Naismith's time by about 1.5?", "Ինչո՞ւ է պետք դպրոցական խմբի համար Նեյսմիթի ժամանակը բազմապատկել մոտ 1,5-ով։", "Почему школьной группе стоит умножать время Нейсмита примерно на 1,5?"), [t("The rule describes a strong adult without rests", "Կանոնը ուժեղ մեծահասակի համար է՝ առանց հանգստի", "Правило описывает сильного взрослого без отдыха"), t("Children take a longer path", "Երեխաներն ավելի երկար ճանապարհով են գնում", "Дети идут более длинным путём"), t("Maps for schools have another scale", "Դպրոցական քարտեզներն ուրիշ մասշտաբ ունեն", "У школьных карт другой масштаб")], 0, t("A group with rucksacks and different abilities is always slower.", "Ուսապարկերով և տարբեր ուժի մարդկանցից կազմված խումբը միշտ ավելի դանդաղ է։", "Группа с рюкзаками и разными силами всегда идёт медленнее.")),
  ],
);

const weather = lesson(
  "mountain-weather",
  ["The sky as a forecast", "Երկինքը՝ որպես եղանակի տեսություն", "Небо вместо прогноза"],
  {
    en: ["Read a forecast for the mountains, not for the town", "Notice a coming storm hours ahead", "Know how wind and height cool you"],
    hy: ["Կարդալ լեռների, ոչ թե քաղաքի եղանակի տեսությունը", "Ամպրոպը նկատել ժամեր առաջ", "Իմանալ, թե ինչպես են սառեցնում քամին ու բարձրությունը"],
    ru: ["Читать прогноз для гор, а не для города", "Замечать грозу за несколько часов", "Знать, как охлаждают ветер и высота"],
  },
  {
    en: `In Yerevan it is +30 °C and there is not a cloud. Three hours later, on a mountain slope you can see from the same city, it hails. Both forecasts were right: they were simply for different heights.

## Colder with every step

For every **1000 m** you climb, the air is about **6 °C** colder. If it is +24 °C at 1000 m, expect about +12 °C at 3000 m. Wind makes it feel colder still, and wet clothes make it worse.

So look for a forecast for **the height of your route**. Check three things: temperature, wind and the probability of thunderstorms **by the hour**.

## Why storms come after lunch

In the morning the Sun warms the slopes. Warm damp air rises, cools and turns into clouds. By the early afternoon a white heap may have become a thundercloud. That is why hikers in the Caucasus start early and leave ridges and summits **by noon**.

| Sign | What it tells you |
|---|---|
| Small flat clouds that don't grow | the weather is holding |
| Clouds growing upwards before 11:00 | a storm is likely after noon |
| A dark base, the top spreading like an anvil | a thundercloud, go down now |
| A sudden cold gust | rain and lightning are minutes away |
| Cloud covering the summit and coming down | fog soon, check where you are |

## How far away is the lightning?

Count the seconds from flash to thunder and divide by **3**: that is the distance in kilometres. But don't bargain with the result. If you hear thunder at all, lightning can already reach you. Go down from ridges and open places. Continue only **30 minutes after the last thunder**.

~~~sim
safety level=care
- No shelter outdoors is fully safe from lightning. Tents, lone trees, cave mouths and rock overhangs do not protect you.
- A building or a car with a metal roof does protect you.
~~~

~~~sim
sort
It is 11:30, you are on a ridge. What is the sky telling you?
# Go on | Go down
- Small flat clouds, light wind = 1
- Clear, the forecast is dry = 1
- A tower with a dark base is growing = 2
- Distant thunder = 2
- A sudden cold gust = 2
> A summit can wait. A thunderstorm will not.
~~~

## Practice

1. Compare the forecasts for your town and for the nearest mountain for the same hour.
2. Photograph the clouds at 9:00, 12:00 and 15:00 for five days.
3. It is +20 °C at 1500 m. Work out the temperature at 3500 m.`,
    hy: `Երևանում +30 °C է, և մի ամպ անգամ չկա։ Երեք ժամ անց այն լեռան լանջին, որը երևում է նույն քաղաքից, կարկուտ է գալիս։ Երկու տեսությունն էլ ճիշտ էին, պարզապես տարբեր բարձրությունների համար։

## Ամեն քայլի հետ ավելի ցուրտ

Ամեն **1000 մ** բարձրանալիս օդը մոտ **6 °C**-ով սառչում է։ Եթե 1000 մետրում +24 °C է, 3000 մետրում սպասի՛ր մոտ +12 °C։ Քամուց ավելի ցուրտ է թվում, իսկ թաց հագուստն ավելի է վատացնում վիճակը։

Ուստի փնտրի՛ր **երթուղուդ բարձրության** եղանակի տեսությունը։ Նայի՛ր երեք բան՝ ջերմաստիճանը, քամին և ամպրոպի հավանականությունը **ըստ ժամերի**։

## Ինչո՞ւ է ամպրոպը ճաշից հետո գալիս

Առավոտյան Արևը տաքացնում է լանջերը։ Տաք ու խոնավ օդը բարձրանում է, սառչում և դառնում ամպ։ Կեսօրից հետո սպիտակ կույտը կարող է արդեն ամպրոպային ամպ դառնալ։ Դրա համար էլ Կովկասում արշավականները շուտ են դուրս գալիս և լեռնաշղթաներից ու գագաթներից իջնում **մինչև կեսօր**։

| Նշանը | Ինչ է ասում |
|---|---|
| Փոքր, հարթ ամպեր, որոնք չեն աճում | եղանակը պահպանվում է |
| Մինչև 11:00-ն դեպի վեր աճող ամպեր | կեսօրից հետո հավանական է ամպրոպ |
| Մուգ հիմք, սալի պես տարածվող գագաթ | ամպրոպային ամպ է, հենց հիմա իջի՛ր |
| Հանկարծակի սառը քամի | մի քանի րոպեից անձրև ու կայծակ կլինի |
| Ամպը ծածկում է գագաթը և իջնում | շուտով մառախուղ կլինի, ճշտի՛ր տեղդ |

## Որքա՞ն հեռու է կայծակը

Հաշվի՛ր վայրկյանները փայլատակումից մինչև որոտ և բաժանի՛ր **3**-ի․ կստանաս հեռավորությունը կիլոմետրերով։ Բայց արդյունքի հետ մի՛ սակարկիր։ Եթե ընդհանրապես լսում ես որոտը, կայծակն արդեն կարող է քեզ հասնել։ Իջի՛ր լեռնաշղթայից և բաց տեղերից։ Շարունակի՛ր միայն **վերջին որոտից 30 րոպե անց**։

~~~sim
safety level=care
- Դրսում ոչ մի ապաստան լիովին չի պաշտպանում կայծակից։ Վրանը, միայնակ ծառը, քարանձավի մուտքը և ժայռի քիվը չեն փրկի։
- Պաշտպանում են շենքը կամ մետաղե տանիքով մեքենան։
~~~

~~~sim
sort
Ժամը 11:30 է, լեռնաշղթայի վրա ես։ Ի՞նչ է ասում երկինքը։
# Շարունակի՛ր | Իջի՛ր
- Փոքր հարթ ամպեր, թույլ քամի = 1
- Պարզ է, անձրև չեն խոստանում = 1
- Մուգ հիմքով աշտարակ է աճում = 2
- Հեռավոր որոտ = 2
- Հանկարծակի սառը քամի = 2
> Գագաթը կարող է սպասել, ամպրոպը՝ ոչ։
~~~

## Առաջադրանքներ

1. Նույն ժամի համար համեմատի՛ր քո քաղաքի և մոտակա լեռան եղանակի տեսությունը։
2. Հինգ օր լուսանկարի՛ր ամպերը ժամը 9:00-ին, 12:00-ին և 15:00-ին։
3. 1500 մետրում +20 °C է։ Հաշվի՛ր ջերմաստիճանը 3500 մետրում։`,
    ru: `В Ереване +30 °C и ни облачка. Через три часа на склоне горы, который виден из того же города, идёт град. Оба прогноза были верны, просто для разных высот.

## С каждым шагом холоднее

На каждые **1000 м** подъёма воздух холоднее примерно на **6 °C**. Если на 1000 м +24 °C, на 3000 м жди около +12 °C. На ветру кажется ещё холоднее, а мокрая одежда всё усугубляет.

Поэтому ищи прогноз для **высоты твоего маршрута**. Смотри на три вещи: температуру, ветер и вероятность грозы **по часам**.

## Почему гроза приходит после обеда

Утром Солнце нагревает склоны. Тёплый влажный воздух поднимается, остывает и превращается в облака. К началу второй половины дня белая куча может стать грозовой тучей. Поэтому на Кавказе туристы выходят рано и уходят с хребтов и вершин **до полудня**.

| Признак | О чём говорит |
|---|---|
| Маленькие плоские облака не растут | погода держится |
| Облака до 11:00 растут вверх | после полудня вероятна гроза |
| Тёмное основание, вершина расплывается наковальней | грозовая туча, спускайся сейчас |
| Внезапный холодный порыв | до дождя и молний минуты |
| Облако накрыло вершину и ползёт вниз | скоро туман, уточни, где ты |

## Далеко ли молния?

Посчитай секунды от вспышки до грома и раздели на **3**: получишь расстояние в километрах. Но не торгуйся с результатом. Если гром вообще слышен, молния уже может до тебя достать. Уходи с хребтов и открытых мест. Продолжай путь только **через 30 минут после последнего грома**.

~~~sim
safety level=care
- Ни одно укрытие на природе полностью не защищает от молнии. Палатка, одинокое дерево, вход в пещеру и скальный навес не спасут.
- Защищают здание или машина с металлической крышей.
~~~

~~~sim
sort
11:30, ты на хребте. Что говорит небо?
# Иди дальше | Спускайся
- Маленькие плоские облака, слабый ветер = 1
- Ясно, прогноз без дождя = 1
- Растёт башня с тёмным основанием = 2
- Далёкий гром = 2
- Внезапный холодный порыв = 2
> Вершина подождёт. Гроза ждать не будет.
~~~

## Задания

1. Сравни прогнозы для своего города и для ближайшей горы на один и тот же час.
2. Пять дней фотографируй облака в 9:00, 12:00 и 15:00.
3. На высоте 1500 м +20 °C. Рассчитай температуру на 3500 м.`,
  },
  [
    q(t("It is +18 °C at 1000 m. About how warm is it at 3000 m?", "1000 մետրում +18 °C է։ Մոտավորապես որքա՞ն կլինի 3000 մետրում։", "На высоте 1000 м +18 °C. Сколько примерно на 3000 м?"), [t("+18 °C", "+18 °C", "+18 °C"), t("+12 °C", "+12 °C", "+12 °C"), t("+6 °C", "+6 °C", "+6 °C")], 2, t("2000 m higher means about 2 × 6 = 12 °C colder.", "2000 մ բարձր՝ մոտ 2 × 6 = 12 °C-ով ավելի ցուրտ։", "На 2000 м выше — примерно на 2 × 6 = 12 °C холоднее.")),
    q(t("Why do hikers in the Caucasus try to leave summits by noon?", "Ինչո՞ւ են Կովկասում արշավականները ձգտում մինչև կեսօր իջնել գագաթներից։", "Почему на Кавказе туристы стараются уйти с вершин до полудня?"), [t("Thunderstorms often build up in the early afternoon", "Ամպրոպները հաճախ ձևավորվում են կեսօրից հետո", "Грозы часто собираются в начале второй половины дня"), t("Summits close at noon", "Գագաթները փակվում են կեսօրին", "В полдень вершины закрывают"), t("The view is better in the evening", "Երեկոյան տեսարանն ավելի լավն է", "Вечером вид красивее")], 0, t("The slopes warm up in the morning, the damp air rises and clouds grow.", "Առավոտյան լանջերը տաքանում են, խոնավ օդը բարձրանում է, և ամպերն աճում են։", "Утром склоны нагреваются, влажный воздух поднимается, и облака растут.")),
    q(t("You count 6 seconds between lightning and thunder. How far away is the storm?", "Կայծակի և որոտի միջև 6 վայրկյան ես հաշվում։ Որքա՞ն հեռու է ամպրոպը։", "Между молнией и громом ты насчитал 6 секунд. Далеко ли гроза?"), [t("About 6 km", "Մոտ 6 կմ", "Около 6 км"), t("About 2 km", "Մոտ 2 կմ", "Около 2 км"), t("About 18 km", "Մոտ 18 կմ", "Около 18 км"), t("About 600 m", "Մոտ 600 մ", "Около 600 м")], 1, t("Sound needs about 3 seconds for each kilometre: 6 ÷ 3 = 2.", "Ձայնը մեկ կիլոմետրն անցնում է մոտ 3 վայրկյանում․ 6 ÷ 3 = 2։", "Звук проходит километр примерно за 3 секунды: 6 ÷ 3 = 2.")),
    q(t("How long should you wait after the last thunder before going on?", "Վերջին որոտից հետո որքա՞ն պետք է սպասել, նախքան շարունակելը։", "Сколько ждать после последнего грома, прежде чем идти дальше?"), [t("5 minutes", "5 րոպե", "5 минут"), t("Until the rain stops", "Մինչև անձրևը դադարի", "Пока не кончится дождь"), t("30 minutes", "30 րոպե", "30 минут")], 2, t("Lightning can still strike from the edge of a storm that is moving away.", "Հեռացող ամպրոպի եզրից էլ կայծակը դեռ կարող է խփել։", "Молния ещё может ударить с края уходящей грозы.")),
  ],
);

const pack = lesson(
  "pack-for-two-days",
  ["A rucksack for two days", "Ուսապարկ երկու օրվա համար", "Рюкзак на два дня"],
  {
    en: ["Make a list for a trip with one night", "Pack so that the rucksack sits well and stays dry", "Share the group's things fairly"],
    hy: ["Ցանկ կազմել մեկ գիշերով արշավի համար", "Հավաքել ուսապարկը, որ հարմար լինի և չոր մնա", "Արդար բաժանել խմբի իրերը"],
    ru: ["Составлять список для похода с ночёвкой", "Укладывать рюкзак удобно и сухо", "Честно делить общие вещи"],
  },
  {
    en: `The night before the trip there is a mountain of things on the floor, and you want to take all of it. Every extra kilogram goes up every hill with you.

## How heavy?

A beginner's rucksack should weigh no more than about **a fifth of the hiker's weight**, and for a teenager less is better. If you weigh 50 kg, aim for 7–8 kg and never go above 10. Weigh it at home, with water and food inside.

## Four groups of things

| Group | What it includes |
|---|---|
| **Sleep** | sleeping bag, mat, tent (shared), dry clothes only for the night |
| **Warmth and rain** | fleece, waterproof jacket and trousers, hat, gloves, spare socks |
| **Food and water** | meals by the day, reserve for one extra meal, bottles, a mug and a spoon |
| **Safety** | map and compass, torch with spare batteries, first-aid kit, whistle, phone and power bank, personal medicines |

Even in July take a hat and gloves above 2000 m.

## How to pack

~~~sim
sort
Where does it go?
# Bottom | Middle, by the back | Top and pockets
- Sleeping bag = 1
- Dry clothes for the night = 1
- Tent = 2
- Food and pot = 2
- Rain jacket = 3
- First-aid kit and torch = 3
> Light and soft at the bottom, heavy by the back, urgent on top.
~~~

- Put the sleeping bag and dry clothes into a **strong plastic bag**. A rain cover helps, but it does not stop everything.
- Fasten the **hip belt first**: the hips should carry most of the weight, not the shoulders. Then tighten the shoulder straps.
- Nothing should hang and swing outside.

## The group's things

Tent, pot, stove, food and the first-aid kit are shared out **by strength, not equally**. The strongest take more. Everyone should know who has the first-aid kit.

~~~sim
safety level=ask
- Gas cartridges and stoves are carried and used by an adult.
- If the straps make your arms go numb, stop and adjust them, don't be patient.
~~~

## The three-pile method

After the trip make three piles: "used every day", "did not use", "missed". Next time leave the second pile at home, except the rain jacket and the first-aid kit: it is good when they are not needed.

## Practice

1. Make a list for one night and weigh each thing.
2. Pack your rucksack twice, with heavy things at the bottom and by your back, and compare on the stairs.
3. Share out 12 kg of group things between four people of different strength.`,
    hy: `Արշավի նախորդ գիշերը հատակին իրերի մի ամբողջ սար է, և ուզում ես բոլորն էլ վերցնել։ Բայց ամեն ավելորդ կիլոգրամը քեզ հետ բարձրանալու է բոլոր վերելքներով։

## Որքա՞ն կշռի

Սկսնակի ուսապարկը չպետք է կշռի **նրա քաշի մոտ մեկ հինգերորդից** ավելի, իսկ դեռահասի դեպքում որքան քիչ, այնքան լավ։ Եթե 50 կգ ես, թող լինի 7–8 կգ և երբեք 10-ից ավելի։ Կշռի՛ր տանը՝ ջրով և ուտելիքով։

## Իրերի չորս խումբ

| Խումբը | Ինչ է մտնում |
|---|---|
| **Քուն** | քնապարկ, գորգիկ, վրան (ընդհանուր), միայն գիշերվա չոր հագուստ |
| **Ջերմություն և անձրև** | ֆլիսե սվիտեր, անջրանցիկ բաճկոն և տաբատ, գլխարկ, ձեռնոց, պահեստային գուլպա |
| **Ուտելիք և ջուր** | օրերով բաժանված ուտելիք, մեկ լրացուցիչ ճաշի պաշար, շշեր, բաժակ, գդալ |
| **Անվտանգություն** | քարտեզ և կողմնացույց, լապտեր՝ պահեստային մարտկոցներով, դեղատուփ, սուլիչ, հեռախոս և արտաքին մարտկոց, անձնական դեղեր |

2000 մետրից բարձր նույնիսկ հուլիսին տաք գլխարկ և ձեռնոց վերցրո՛ւ։

## Ինչպես դասավորել

~~~sim
sort
Որտե՞ղ է դրա տեղը։
# Ներքևում | Մեջտեղում՝ մեջքին մոտ | Վերևում և գրպաններում
- Քնապարկ = 1
- Գիշերվա չոր հագուստ = 1
- Վրան = 2
- Ուտելիք և կաթսա = 2
- Անձրևանոց = 3
- Դեղատուփ և լապտեր = 3
> Թեթևն ու փափուկը՝ ներքևում, ծանրը՝ մեջքին մոտ, շտապ պետք եկողը՝ վերևում։
~~~

- Քնապարկն ու չոր հագուստը դի՛ր **ամուր պոլիէթիլենային տոպրակի** մեջ։ Ուսապարկի անձրևածածկն օգնում է, բայց լրիվ չի պաշտպանում։
- **Նախ ամրացրո՛ւ գոտկատեղի գոտին**․ ծանրության մեծ մասը պետք է կրեն կոնքերը, ոչ թե ուսերը։ Հետո ձգի՛ր ուսագոտիները։
- Դրսում ոչինչ չպետք է կախված ճոճվի։

## Խմբի իրերը

Վրանը, կաթսան, այրիչը, ուտելիքը և դեղատուփը բաժանում են **ըստ ուժի, ոչ թե հավասար**։ Ուժեղներն ավելի շատ են վերցնում։ Բոլորը պետք է իմանան, թե ում մոտ է դեղատուփը։

~~~sim
safety level=ask
- Գազի բալոնն ու այրիչը տանում և օգտագործում է մեծահասակը։
- Եթե ուսագոտիներից ձեռքերդ թմրում են, կանգնի՛ր և կարգավորի՛ր, մի՛ համբերիր։
~~~

## Երեք կույտի եղանակը

Արշավից հետո իրերը բաժանի՛ր երեք կույտի՝ «ամեն օր պետք եկավ», «պետք չեկավ», «պակասեց»։ Հաջորդ անգամ երկրորդ կույտը թո՛ղ տանը, բացի անձրևանոցից և դեղատուփից․ լավ է, երբ դրանք պետք չեն գալիս։

## Առաջադրանքներ

1. Կազմի՛ր մեկ գիշերվա իրերի ցանկ և կշռի՛ր ամեն իրը։
2. Ուսապարկդ հավաքի՛ր երկու ձևով՝ ծանր իրերը ներքևում և մեջքին մոտ, և համեմատի՛ր աստիճաններին։
3. 12 կգ ընդհանուր իրերը բաժանի՛ր տարբեր ուժի չորս մարդու միջև։`,
    ru: `Вечером перед походом на полу гора вещей, и хочется взять всё. Но каждый лишний килограмм пойдёт с тобой на каждый подъём.

## Сколько весит?

Рюкзак новичка не должен весить больше примерно **пятой части его веса**, а подростку чем меньше, тем лучше. Если ты весишь 50 кг, целься в 7–8 кг и никогда не превышай 10. Взвесь его дома вместе с водой и едой.

## Четыре группы вещей

| Группа | Что входит |
|---|---|
| **Сон** | спальник, коврик, палатка (общая), сухая одежда только для ночёвки |
| **Тепло и дождь** | флиска, непромокаемые куртка и брюки, шапка, перчатки, запасные носки |
| **Еда и вода** | еда по дням, запас на один лишний приём пищи, бутылки, кружка, ложка |
| **Безопасность** | карта и компас, фонарь с запасными батарейками, аптечка, свисток, телефон и внешний аккумулятор, личные лекарства |

Выше 2000 м бери шапку и перчатки даже в июле.

## Как укладывать

~~~sim
sort
Куда это положить?
# Вниз | В середину, к спине | Наверх и в карманы
- Спальник = 1
- Сухая одежда для ночёвки = 1
- Палатка = 2
- Еда и котелок = 2
- Куртка от дождя = 3
- Аптечка и фонарь = 3
> Лёгкое и мягкое вниз, тяжёлое к спине, срочное наверх.
~~~

- Спальник и сухую одежду убери в **прочный пакет**. Накидка на рюкзак помогает, но спасает не от всего.
- **Сначала застегни поясной ремень**: основной вес должны нести бёдра, а не плечи. Потом подтяни лямки.
- Снаружи ничего не должно болтаться.

## Общие вещи

Палатку, котелок, горелку, еду и аптечку делят **по силам, а не поровну**. Сильные берут больше. Все должны знать, у кого аптечка.

~~~sim
safety level=ask
- Газовые баллоны и горелку несёт и использует взрослый.
- Если от лямок немеют руки, остановись и отрегулируй их, не терпи.
~~~

## Метод трёх куч

После похода разложи вещи на три кучи: «пригодилось каждый день», «не пригодилось», «не хватило». В следующий раз оставь вторую кучу дома, кроме куртки от дождя и аптечки: хорошо, когда они не нужны.

## Задания

1. Составь список на одну ночёвку и взвесь каждую вещь.
2. Уложи рюкзак двумя способами, тяжёлое вниз и тяжёлое к спине, и сравни на лестнице.
3. Раздели 12 кг общих вещей между четырьмя людьми разной силы.`,
  },
  [
    q(t("Which part of the body should carry most of a rucksack's weight?", "Մարմնի ո՞ր մասը պետք է կրի ուսապարկի ծանրության մեծ մասը։", "Какая часть тела должна нести основной вес рюкзака?"), [t("The hips", "Կոնքերը", "Бёдра (таз)"), t("The shoulders", "Ուսերը", "Плечи"), t("The neck", "Պարանոցը", "Шея")], 0, t("The hip belt passes the weight to your legs, the strongest part of the body.", "Գոտկատեղի գոտին ծանրությունը փոխանցում է ոտքերին՝ մարմնի ամենաուժեղ մասին։", "Поясной ремень передаёт вес ногам, самой сильной части тела.")),
    q(t("Where is the best place for the first-aid kit?", "Որտե՞ղ է ամենաճիշտը պահել դեղատուփը։", "Где лучше всего держать аптечку?"), [t("At the very bottom, so it isn't in the way", "Ամենաներքևում, որ չխանգարի", "На самом дне, чтобы не мешала"), t("Inside the tent bag", "Վրանի պարկի մեջ", "В чехле палатки"), t("Tied outside with string", "Դրսից կապած", "Привязанной снаружи"), t("On top, and everyone knows who has it", "Վերևում, և բոլորը գիտեն՝ ում մոտ է", "Наверху, и все знают, у кого она")], 3, t("In an emergency seconds count, so it must be within reach and everybody must know where it is.", "Վտանգի պահին վայրկյանները թանկ են․ այն պետք է ձեռքի տակ լինի, և բոլորը պետք է իմանան տեղը։", "В беде дорога каждая секунда: аптечка должна быть под рукой, и все должны знать, где она.")),
    q(t("How should a group share out the common things?", "Ինչպե՞ս պետք է խումբը բաժանի ընդհանուր իրերը։", "Как группа должна делить общие вещи?"), [t("Exactly the same for everyone", "Բոլորին ճիշտ հավասար", "Всем ровно поровну"), t("By strength", "Ըստ ուժի", "По силам"), t("The youngest carries most", "Ամենափոքրն ամենաշատն է տանում", "Младший несёт больше всех")], 1, t("The group walks at the speed of its weakest member, so it pays to make their load lighter.", "Խումբը քայլում է ամենաթույլի արագությամբ, ուստի նրա բեռը թեթևացնելն օգուտ է բոլորին։", "Группа идёт со скоростью самого слабого, поэтому облегчить его ношу выгодно всем.")),
    q(t("You used neither the rain jacket nor the first-aid kit on your trip. What about next time?", "Արշավին պետք չեկան ո՛չ անձրևանոցը, ո՛չ դեղատուփը։ Ի՞նչ անել հաջորդ անգամ։", "В походе не пригодились ни куртка от дождя, ни аптечка. Что делать в следующий раз?"), [t("Leave both at home", "Երկուսն էլ թողնել տանը", "Оставить обе дома"), t("Take only the jacket", "Վերցնել միայն անձրևանոցը", "Взять только куртку"), t("Take both again", "Նորից երկուսն էլ վերցնել", "Снова взять обе")], 2, t("Safety things are carried for the day when they are needed.", "Անվտանգության իրերը տանում են այն օրվա համար, երբ դրանք պետք կգան։", "Вещи для безопасности несут ради того дня, когда они понадобятся.")),
  ],
);

const campsite = lesson(
  "choose-a-campsite",
  ["Choosing a place for the camp", "Ճամբարի տեղի ընտրությունը", "Выбираем место для лагеря"],
  {
    en: ["Check a place for five dangers", "Lay out a camp: sleep, cook, wash, toilet", "Leave the place as it was"],
    hy: ["Տեղը ստուգել հինգ վտանգի համար", "Պլանավորել ճամբարը՝ քուն, խոհանոց, լվացում, զուգարան", "Տեղը թողնել այնպես, ինչպես եղել է"],
    ru: ["Проверять место на пять опасностей", "Планировать лагерь: сон, кухня, умывание, туалет", "Оставлять место таким, каким оно было"],
  },
  {
    en: `The most beautiful spot is often the worst for a tent: the bank of a stream, a lonely tree, a ridge with a view. Look for a place while it is still light, at least **two hours before dark**.

## Five questions to the place

1. **What is above me?** Dead trees and branches, loose stones on the slope.
2. **Where will the water go?** A dry stream bed and a hollow fill up in minutes if it rains higher up the valley.
3. **Am I the tallest thing here?** Ridges, hilltops and lone trees attract lightning.
4. **Where does the wind come from?** Behind bushes or a small rise it is warmer. Put the tent with its narrow side to the wind.
5. **Whose place is this?** Ask in the village or in the national park. Move away from sheep tracks and dogs.

~~~sim
safety level=adult
- An adult chooses the place and checks that camping is allowed there.
- Never light a stove or a candle inside a tent. It fills with **carbon monoxide**, a poisonous gas without a smell, and the fabric catches fire in seconds.
~~~

## A camp in four corners

- **Sleep** on level ground. If there is a slope, heads go uphill.
- **Kitchen** some 10 m from the tents, on the side the wind blows **towards**, so that sparks and smells do not reach them.
- **Washing** at least **60 m** (about 80 steps) from the stream. Carry the water, don't wash in it. Even "natural" soap harms fish.
- **Toilet** also 60 m from water, the path and the camp. Dig a hole **15–20 cm** deep, fill it in afterwards, carry the paper out in a bag.

## A warm night

Most of the cold comes **from the ground**. A mat matters no less than a sleeping bag. Before bed put on dry clothes, eat something and keep a torch at your head. Keep the vents a little open: otherwise your breath will turn into drops by morning.

~~~sim
sort
A place for a tent: good or bad?
# Good | Bad
- A level clearing behind bushes = 1
- Dry ground 80 steps from a stream = 1
- A dry stream bed = 2
- Under a lone tree = 2
- On top of a ridge = 2
- Below a slope with loose stones = 2
> Not under, not in a hollow, not on top: choose the middle.
~~~

## Practice

1. In a park find one good and three bad places for a tent and explain why.
2. Put up a tent at home or in the yard, first in daylight, then in the dark with a torch.
3. Draw the plan of a camp for eight people beside a stream, with the wind and the distances.`,
    hy: `Ամենագեղեցիկ տեղը հաճախ ամենավատն է վրանի համար․ առվի ափը, միայնակ ծառի տակը, գեղեցիկ տեսարանով լեռնաշղթան։ Տեղը փնտրի՛ր, քանի դեռ լույս է՝ մութն ընկնելուց առնվազն **երկու ժամ առաջ**։

## Հինգ հարց տեղին

1. **Ի՞նչ կա գլխավերևումս։** Չորացած ծառեր ու ճյուղեր, լանջին շարժվող քարեր։
2. **Ո՞ւր կգնա ջուրը։** Չոր հունն ու գոգավորությունը մի քանի րոպեում կլցվեն, եթե հովտի վերևում անձրև գա։
3. **Ամենաբարձրը ե՞ս եմ այստեղ։** Լեռնաշղթաները, բլուրների գագաթներն ու միայնակ ծառերը կայծակ են ձգում։
4. **Որտեղի՞ց է փչում քամին։** Թփերի կամ փոքր բարձրության հետևում ավելի տաք է։ Վրանը նեղ կողմով դի՛ր քամուն դեմ։
5. **Ո՞ւմ տեղն է սա։** Հարցրո՛ւ գյուղում կամ ազգային պարկում։ Հեռո՛ւ մնա ոչխարների արահետներից և շներից։

~~~sim
safety level=adult
- Տեղն ընտրում է մեծահասակը և ճշտում, որ այնտեղ վրան դնելը թույլատրված է։
- Երբեք վրանի մեջ այրիչ կամ մոմ մի՛ վառիր։ Այնտեղ կուտակվում է **շմոլ գազ**՝ թունավոր և անհոտ, իսկ կտորը վայրկյանների ընթացքում բռնկվում է։
~~~

## Ճամբարի չորս անկյունը

- **Քունը**՝ հարթ տեղում։ Եթե թեքություն կա, գլուխը՝ վերևի կողմում։
- **Խոհանոցը**՝ վրաններից մոտ 10 մ հեռու, այն կողմում, **ուր փչում է** քամին, որ կայծերն ու հոտերը վրաններին չհասնեն։
- **Լվացվելու տեղը**՝ առվից առնվազն **60 մ** (մոտ 80 քայլ) հեռու։ Ջուրը տար քեզ հետ, մի՛ լվացվիր առվի մեջ։ Նույնիսկ «բնական» օճառը վնասում է ձկներին։
- **Զուգարանը** նույնպես ջրից, արահետից և ճամբարից 60 մ հեռու։ Փորի՛ր **15–20 սմ** խորությամբ փոս, հետո ծածկի՛ր հողով, թուղթը տոպրակով տար հետդ։

## Տաք գիշեր

Ցրտի մեծ մասը գալիս է **գետնից**։ Գորգիկը քնապարկից պակաս կարևոր չէ։ Քնելուց առաջ չոր հագուստ հագի՛ր, մի բան կեր և լապտերը դի՛ր գլխիդ մոտ։ Վրանի օդանցքները մի քիչ բաց թո՛ղ, թե չէ մինչև առավոտ շունչդ կաթիլներ կդառնա։

~~~sim
sort
Վրանի համար տեղը լա՞վն է, թե՞ վատը։
# Լավ է | Վատ է
- Հարթ բացատ՝ թփերի հետևում = 1
- Չոր տեղ՝ առվից 80 քայլ հեռու = 1
- Առվի չոր հուն = 2
- Միայնակ ծառի տակ = 2
- Լեռնաշղթայի վրա = 2
- Շարժվող քարերով լանջի տակ = 2
> Ոչ մի բանի տակ, ոչ փոսում, ոչ գագաթին․ ընտրի՛ր միջինը։
~~~

## Առաջադրանքներ

1. Այգում գտի՛ր վրանի համար մեկ լավ և երեք վատ տեղ և բացատրի՛ր ընտրությունդ։
2. Տանը կամ բակում վրան դի՛ր՝ նախ ցերեկով, հետո մթության մեջ՝ լապտերով։
3. Նկարի՛ր ութ հոգու ճամբարի հատակագիծ առվի մոտ՝ նշելով քամին և հեռավորությունները։`,
    ru: `Самое красивое место часто худшее для палатки: берег ручья, одинокое дерево, хребет с видом. Ищи место засветло, хотя бы за **два часа до темноты**.

## Пять вопросов к месту

1. **Что надо мной?** Сухие деревья и ветки, живые камни на склоне.
2. **Куда пойдёт вода?** Сухое русло и ложбина заполнятся за минуты, если выше по долине пройдёт дождь.
3. **Не самый ли я тут высокий?** Хребты, вершины холмов и одинокие деревья притягивают молнию.
4. **Откуда ветер?** За кустами или пригорком теплее. Ставь палатку узкой стороной к ветру.
5. **Чьё это место?** Спроси в селе или в национальном парке. Держись подальше от овечьих троп и собак.

~~~sim
safety level=adult
- Место выбирает взрослый и уточняет, разрешено ли там ставить палатки.
- Никогда не зажигай горелку или свечу в палатке. В ней скапливается **угарный газ**, ядовитый и без запаха, а ткань вспыхивает за секунды.
~~~

## Лагерь из четырёх углов

- **Спальня** — на ровном месте. Если есть уклон, головой вверх.
- **Кухня** — метрах в 10 от палаток, с той стороны, **куда дует** ветер, чтобы искры и запахи не летели к ним.
- **Умывание** — не ближе **60 м** (около 80 шагов) от ручья. Воду принеси с собой, не мойся в ручье. Даже «натуральное» мыло вредит рыбам.
- **Туалет** — тоже в 60 м от воды, тропы и лагеря. Выкопай ямку глубиной **15–20 см**, потом засыпь, бумагу унеси в пакете.

## Тёплая ночь

Больше всего холода идёт **от земли**. Коврик важен не меньше спальника. Перед сном надень сухое, что-нибудь съешь и положи фонарик у головы. Вентиляцию оставь приоткрытой, иначе к утру твоё дыхание превратится в капли.

~~~sim
sort
Место для палатки: хорошее или плохое?
# Хорошее | Плохое
- Ровная поляна за кустами = 1
- Сухое место в 80 шагах от ручья = 1
- Сухое русло ручья = 2
- Под одиноким деревом = 2
- На гребне хребта = 2
- Под склоном с живыми камнями = 2
> Не под чем-то, не в яме, не на вершине: выбирай середину.
~~~

## Задания

1. Найди в парке одно хорошее и три плохих места для палатки и объясни почему.
2. Поставь палатку дома или во дворе: сначала днём, потом в темноте с фонарём.
3. Нарисуй план лагеря на восемь человек у ручья, укажи ветер и расстояния.`,
  },
  [
    q(t("Why is a dry stream bed a bad place for a tent?", "Ինչո՞ւ է առվի չոր հունը վատ տեղ վրանի համար։", "Почему сухое русло — плохое место для палатки?"), [t("The ground is too soft", "Գետինը շատ փափուկ է", "Земля слишком мягкая"), t("Rain higher up can flood it within minutes", "Վերևում տեղացած անձրևը րոպեների ընթացքում կարող է ողողել այն", "Дождь выше по долине может затопить его за минуты"), t("There are no trees near it", "Մոտակայքում ծառեր չկան", "Рядом нет деревьев")], 1, t("It may not even rain where you are: the water comes from up the valley.", "Քեզ մոտ կարող է անգամ անձրև չգալ․ ջուրը գալիս է հովտի վերևից։", "У тебя может и не быть дождя: вода приходит сверху по долине.")),
    q(t("Why must you never light a gas stove inside a tent?", "Ինչո՞ւ երբեք չի կարելի վրանի մեջ գազայրիչ վառել։", "Почему нельзя зажигать горелку в палатке?"), [t("Food tastes worse", "Ուտելիքն անհամ է ստացվում", "Еда получается невкусной"), t("Gas burns out too quickly", "Գազը շատ արագ է վերջանում", "Газ слишком быстро кончается"), t("The stove gets cold", "Այրիչը սառչում է", "Горелка остывает"), t("Poisonous carbon monoxide collects and the fabric can catch fire", "Կուտակվում է թունավոր շմոլ գազ, և կտորը կարող է բռնկվել", "Скапливается ядовитый угарный газ, и может загореться ткань")], 3, t("Carbon monoxide has no smell, so you would not notice the danger.", "Շմոլ գազն անհոտ է, ուստի վտանգը չես նկատի։", "У угарного газа нет запаха, поэтому опасность не заметишь.")),
    q(t("How far from a stream should you wash dishes?", "Առվից որքա՞ն հեռու պետք է լվանալ ամանները։", "На каком расстоянии от ручья мыть посуду?"), [t("At least 60 m", "Առնվազն 60 մ", "Не меньше 60 м"), t("Right in the stream", "Հենց առվի մեջ", "Прямо в ручье"), t("2–3 m", "2–3 մ", "2–3 м")], 0, t("The soil filters dirty water before it gets to the stream.", "Հողը ֆիլտրում է կեղտոտ ջուրը, մինչև այն կհասնի առվին։", "Почва отфильтрует грязную воду, прежде чем та дойдёт до ручья.")),
    q(t("You are cold at night although your sleeping bag is good. What is the most likely reason?", "Քնապարկդ լավն է, բայց գիշերը մրսում ես։ Ո՞րն է ամենահավանական պատճառը։", "Спальник хороший, а ночью холодно. Какая причина вероятнее всего?"), [t("The tent is too light in colour", "Վրանը շատ բաց գույնի է", "Палатка слишком светлая"), t("You ate before going to sleep", "Քնելուց առաջ կերել ես", "Ты поел перед сном"), t("No good mat between you and the ground", "Գետնի և քո միջև լավ գորգիկ չկա", "Нет хорошего коврика между тобой и землёй")], 2, t("The filling under you is squashed and does not warm, so the ground takes your heat.", "Տակիդ լցանյութը սեղմված է և չի տաքացնում, ուստի գետինը խլում է ջերմությունդ։", "Наполнитель под тобой сжат и не греет, поэтому земля забирает тепло.")),
  ],
);

const kitchen = lesson(
  "camp-kitchen",
  ["The camp kitchen: water, fire, food", "Ճամբարի խոհանոցը՝ ջուր, կրակ, սնունդ", "Походная кухня: вода, огонь, еда"],
  {
    en: ["Make river water safe", "Use a stove or fire without harm", "Plan food for two days"],
    hy: ["Գետի ջուրն անվտանգ դարձնել", "Այրիչը կամ խարույկն օգտագործել առանց վնասի", "Պլանավորել երկու օրվա սնունդը"],
    ru: ["Делать речную воду безопасной", "Пользоваться горелкой и костром без вреда", "Планировать еду на два дня"],
  },
  {
    en: `A hungry, thirsty group argues, gets lost and freezes. A pot of hot soup solves half the problems of an evening.

## Water: clear does not mean clean

First let the water stand or strain it through cloth, then choose one method:

- **Boil it.** Let it bubble for at least a minute; above 2000 m boil it for 3 minutes, because water boils there at a lower temperature.
- **Tablets.** Follow the package exactly, and wait as long as it says.
- **A filter** made for hiking. It removes bacteria, but many models do not stop viruses, so take water from as high upstream as possible.

No method removes petrol, fertiliser or mine waste. Do not take water below fields, farms and mines.

~~~sim
safety level=adult
- An adult lights the stove or the fire and stays near it.
- The stove stands level on bare ground. No playing, jumping or reaching over it.
- Hair is tied back, sleeves are rolled up, a bottle of water stands ready.
~~~

## Stove or fire?

A gas stove leaves no trace, works in the rain and boils water in minutes. Choose a campfire only where it is allowed. In national parks, in dry and windy weather and under the crowns of trees fire is not for you. In Russia the forest rules require a strip of bare earth at least **half a metre** wide around the fire. Put a fire out with water, stir the ashes and pour again until they are cold **to the touch**.

## Food by the day

Count roughly: a hot breakfast, a cold lunch without cooking, snacks on the way, a hot supper. Dry foods are light: buckwheat, pasta, oats, lentils, dried fruit, nuts. Fresh meat and milk spoil on the first warm day.

Pack each meal in its own bag and sign it: "Day 1, supper". Add **one spare meal** for the group.

Wash your hands before cooking, or use sanitiser. Stomach trouble on a hike comes from dirty hands more often than from bad water.

~~~sim
sort
Does it go into the food bag for a warm weekend?
# Take | Leave
- Buckwheat = 1
- Nuts and dried apricots = 1
- Hard cheese for the first day = 1
- Raw minced meat = 2
- Milk in a bottle = 2
- A glass jar of jam = 2
> Dry, light, unbreakable food wins.
~~~

## Practice

1. Make a menu for four people for two days and weigh the dry food.
2. Cook a hiking supper in one pot at home.
3. Find out from a map where streams near you flow past farms or mines.`,
    hy: `Սոված ու ծարավ խումբը վիճում է, մոլորվում և մրսում։ Մի կաթսա տաք ապուրը լուծում է երեկոյի խնդիրների կեսը։

## Ջուր․ պարզը դեռ մաքուր չէ

Նախ թո՛ղ, որ ջուրը պարզվի, կամ քամի՛ր կտորով, հետո ընտրի՛ր մեկ եղանակ․

- **Եռացրո՛ւ։** Թող առնվազն մեկ րոպե պղպջա, իսկ 2000 մետրից բարձր՝ 3 րոպե, քանի որ այնտեղ ջուրն ավելի ցածր ջերմաստիճանում է եռում։
- **Հաբեր։** Ճշգրիտ հետևի՛ր տուփի գրությանը և սպասի՛ր այնքան, որքան գրված է։
- **Արշավային ֆիլտր։** Այն հեռացնում է մանրէները, բայց շատ մոդելներ վիրուսները չեն կանգնեցնում, ուստի ջուրը վերցրո՛ւ առվի հնարավորինս վերին մասից։

Ոչ մի եղանակ չի հեռացնում բենզինը, պարարտանյութը կամ հանքի թափոնները։ Ջուր մի՛ վերցրու դաշտերից, ֆերմաներից և հանքերից ներքև։

~~~sim
safety level=adult
- Այրիչը կամ խարույկը վառում է մեծահասակը և մնում է մոտը։
- Այրիչը դնում են մերկ գետնին՝ հարթ տեղում։ Մոտը չեն խաղում, չեն թռչկոտում և վրայով չեն ձգվում։
- Մազերը հավաքած են, թևքերը՝ ծալած, կողքին՝ ջրով լի շիշ։
~~~

## Այրի՞չ, թե՞ խարույկ

Գազայրիչը հետք չի թողնում, աշխատում է անձրևին և մի քանի րոպեում եռացնում է ջուրը։ Խարույկ վառե՛ք միայն այնտեղ, որտեղ թույլատրված է։ Ազգային պարկերում, չոր և քամոտ եղանակին և ծառերի սաղարթի տակ խարույկ չեն վառում։ Ռուսաստանում անտառի կանոնները պահանջում են խարույկի շուրջը առնվազն **կես մետր** լայնությամբ մերկ հողի շերտ։ Խարույկը հանգցրե՛ք ջրով, խառնե՛ք մոխիրը և նորից լցրե՛ք, մինչև **ձեռքով դիպչելիս** սառը լինի։

## Սնունդն ըստ օրերի

Մոտավոր հաշվի՛ր այսպես․ տաք նախաճաշ, սառը ճաշ՝ առանց եփելու, ուտելիք ճանապարհին, տաք ընթրիք։ Չոր մթերքները թեթև են՝ հնդկաձավար, մակարոն, վարսակ, ոսպ, չիր, ընկույզ։ Թարմ միսն ու կաթը փչանում են առաջին իսկ տաք օրը։

Ամեն ճաշը դի՛ր առանձին տոպրակի մեջ և գրի՛ր՝ «1-ին օր, ընթրիք»։ Ավելացրո՛ւ **մեկ պահեստային ճաշ** ամբողջ խմբի համար։

Եփելուց առաջ լվա՛ ձեռքերդ կամ օգտագործի՛ր ախտահանիչ։ Արշավի ժամանակ փորացավն ավելի հաճախ կեղտոտ ձեռքերից է, քան վատ ջրից։

~~~sim
sort
Սա վերցնո՞ւմ ենք տաք հանգստյան օրերի արշավին։
# Վերցնում ենք | Թողնում ենք
- Հնդկաձավար = 1
- Ընկույզ և ծիրանի չիր = 1
- Պինդ պանիր առաջին օրվա համար = 1
- Հում աղացած միս = 2
- Շշով կաթ = 2
- Ապակե տարայով մուրաբա = 2
> Հաղթում է չոր, թեթև և չկոտրվող ուտելիքը։
~~~

## Առաջադրանքներ

1. Չորս հոգու համար կազմի՛ր երկու օրվա ճաշացանկ և կշռի՛ր չոր մթերքը։
2. Տանը արշավային ընթրիք պատրաստի՛ր մեկ կաթսայի մեջ։
3. Քարտեզով պարզի՛ր, թե քո մոտակայքի առուները որտեղ են անցնում ֆերմաների կամ հանքերի կողքով։`,
    ru: `Голодная группа, которой хочется пить, спорит, сбивается с пути и мёрзнет. Котелок горячего супа решает половину вечерних проблем.

## Вода: прозрачная — ещё не чистая

Сначала дай воде отстояться или процеди через ткань, потом выбери один способ:

- **Вскипяти.** Пусть бурлит не меньше минуты, а выше 2000 м — 3 минуты, потому что там вода кипит при более низкой температуре.
- **Таблетки.** Точно следуй инструкции и жди столько, сколько в ней написано.
- **Походный фильтр.** Он убирает бактерии, но многие модели не задерживают вирусы, поэтому бери воду как можно выше по течению.

Ни один способ не удалит бензин, удобрения и отходы рудников. Не бери воду ниже полей, ферм и шахт.

~~~sim
safety level=adult
- Горелку или костёр зажигает взрослый и остаётся рядом.
- Горелка стоит ровно, на голой земле. Рядом не играют, не прыгают и не тянутся через неё.
- Волосы убраны, рукава закатаны, рядом бутылка воды.
~~~

## Горелка или костёр?

Газовая горелка не оставляет следов, работает в дождь и кипятит воду за минуты. Костёр — только там, где разрешено. В национальных парках, в сухую и ветреную погоду и под кронами деревьев его не разводят. В России лесные правила требуют полосу голой земли шириной не меньше **полуметра** вокруг костра. Туши костёр водой, перемешай угли и лей снова, пока они не станут холодными **на ощупь**.

## Еда по дням

Считай так: горячий завтрак, холодный обед без готовки, перекусы в пути, горячий ужин. Сухие продукты лёгкие: гречка, макароны, овсянка, чечевица, сухофрукты, орехи. Свежее мясо и молоко испортятся в первый же тёплый день.

Каждый приём пищи сложи в отдельный пакет и подпиши: «День 1, ужин». Добавь **один запасной ужин** на всю группу.

Перед готовкой мой руки или пользуйся антисептиком. Живот в походе чаще болит от грязных рук, чем от плохой воды.

~~~sim
sort
Берём ли это в поход на тёплые выходные?
# Берём | Оставляем
- Гречка = 1
- Орехи и курага = 1
- Твёрдый сыр на первый день = 1
- Сырой фарш = 2
- Молоко в бутылке = 2
- Стеклянная банка варенья = 2
> Побеждает сухая, лёгкая и небьющаяся еда.
~~~

## Задания

1. Составь меню на четверых на два дня и взвесь сухие продукты.
2. Приготовь дома походный ужин в одной кастрюле.
3. Узнай по карте, где ручьи рядом с тобой текут мимо ферм или рудников.`,
  },
  [
    q(t("Why should water be boiled longer above 2000 m?", "Ինչո՞ւ 2000 մետրից բարձր ջուրը պետք է ավելի երկար եռացնել։", "Почему выше 2000 м воду кипятят дольше?"), [t("There are more germs there", "Այնտեղ ավելի շատ մանրէներ կան", "Там больше микробов"), t("Water boils there at a lower temperature", "Այնտեղ ջուրն ավելի ցածր ջերմաստիճանում է եռում", "Там вода кипит при более низкой температуре"), t("Snow water is harder", "Ձնհալի ջուրն ավելի կոշտ է", "Талая вода жёстче")], 1, t("The air pressure is lower, so boiling water is less hot and needs more time.", "Մթնոլորտային ճնշումն ավելի ցածր է, ուստի եռացող ջուրն այնքան տաք չէ և ավելի շատ ժամանակ է պետք։", "Давление ниже, поэтому кипящая вода не такая горячая и ей нужно больше времени.")),
    q(t("When is a campfire really out?", "Ե՞րբ է խարույկն իսկապես հանգած։", "Когда костёр по-настоящему потушен?"), [t("When there are no flames", "Երբ բոց չկա", "Когда нет пламени"), t("When it is covered with branches", "Երբ ծածկված է ճյուղերով", "Когда он закрыт ветками"), t("When the ashes are cold to the touch", "Երբ մոխիրը ձեռքով դիպչելիս սառն է", "Когда угли на ощупь холодные")], 2, t("Embers can glow under the ash for hours, and wind can wake them.", "Ածուխները կարող են ժամերով մխալ մոխրի տակ, և քամին կարող է դրանք նորից բորբոքել։", "Угли могут часами тлеть под золой, и ветер их раздует.")),
    q(t("Which water can no hiking filter, tablet or boiling make safe?", "Ո՞ր ջուրը չի կարելի անվտանգ դարձնել ո՛չ ֆիլտրով, ո՛չ հաբով, ո՛չ եռացնելով։", "Какую воду не сделают безопасной ни фильтр, ни таблетки, ни кипячение?"), [t("Water with mine or farm chemicals", "Հանքի կամ ֆերմայի քիմիական նյութերով ջուրը", "Воду с химией от рудников и ферм"), t("Cold spring water", "Սառը աղբյուրի ջուրը", "Холодную родниковую воду"), t("Rain water", "Անձրևաջուրը", "Дождевую воду"), t("Melted snow", "Հալված ձյունը", "Талый снег")], 0, t("These methods fight germs, but chemicals stay in the water.", "Այս եղանակները մանրէների դեմ են, իսկ քիմիական նյութերը մնում են ջրում։", "Эти способы борются с микробами, а химические вещества остаются в воде.")),
    q(t("Which food is best for the second day of a warm hike?", "Ո՞ր ուտելիքն է ամենահարմարը տաք եղանակին արշավի երկրորդ օրվա համար։", "Какая еда лучше всего подойдёт на второй день тёплого похода?"), [t("Raw chicken", "Հում հավ", "Сырая курица"), t("Yoghurt", "Մածուն", "Йогурт"), t("Cream cake", "Կրեմով տորթ", "Торт с кремом"), t("Lentils and dried fruit", "Ոսպ և չիր", "Чечевица и сухофрукты")], 3, t("Dry food does not spoil without a fridge and is light to carry.", "Չոր մթերքն առանց սառնարանի չի փչանում և թեթև է։", "Сухие продукты не портятся без холодильника и мало весят.")),
  ],
);

const animals = lesson(
  "meeting-animals",
  ["Meeting animals", "Հանդիպում կենդանիների հետ", "Встреча с животными"],
  {
    en: ["Behave correctly near bears, dogs and snakes", "Keep food so that it does not attract animals", "Give first help after a bite"],
    hy: ["Ճիշտ վարվել արջի, շան և օձի մոտ", "Ուտելիքը պահել այնպես, որ կենդանիներ չգան", "Խայթոցից կամ կծելուց հետո առաջին օգնություն ցույց տալ"],
    ru: ["Правильно вести себя рядом с медведем, собакой и змеёй", "Хранить еду так, чтобы не привлекать зверей", "Оказывать первую помощь после укуса"],
  },
  {
    en: `Brown bears live in the forests of Tavush, Syunik and Vayots Dzor, and in much of Russia. Most hikers never see one: a bear hears a group from far away and leaves. Problems begin when an animal is **surprised**, **fed** or **defends its young**.

## Bears

- Talk or sing in thick forest, near streams and berry bushes, so that you do not surprise a bear.
- Saw one far away? Go back quietly and make a wide circle.
- Close by? **Do not run**: a bear is much faster. Stand together, speak in a calm low voice, step back slowly, do not turn your back.
- A bear cub alone? Its mother is near. Leave the way you came, at once.
- If a brown bear does attack and touches you, lie face down, protect your neck with your hands and keep the rucksack on your back.

## Food at night

Never keep food, toothpaste or rubbish **in your tent**. Put it in a strong closed bag and hang it on a branch away from the tents, or leave it in a car. This also saves your bread from mice and foxes.

## Sheepdogs

Go round the flock widely. If a dog runs up, stop, face it, do not stare into its eyes, hold a rucksack or a stick between you and wait for the shepherd. After any bite wash the wound with soap and running water for **15 minutes** and see a doctor the same day: **rabies** cannot be cured once the illness has begun, but vaccination in time prevents it.

## Snakes

~~~sim
safety level=care
- Boots, long trousers, a torch at night. Look before you sit on a stone or pick up firewood.
- Bitten? Move away from the snake, call **112**, sit or lie down and keep the limb **still**, as if it were broken. Take off rings and a watch: the limb will swell.
- No cutting, no sucking, no ice on the wound, no tourniquet, no alcohol. Bandage only as the dispatcher tells you.
~~~

~~~sim
sort
Does it lower the danger or raise it?
# Lowers | Raises
- Talking while walking through thick forest = 1
- Hanging the food bag away from the tents = 1
- Stepping back slowly = 1
- Running from a bear = 2
- Photographing a bear cub = 2
- Biscuits in the sleeping bag = 2
> Don't surprise, don't feed, don't run.
~~~

## Practice

1. Act out meeting a bear with a friend: voice, position, steps.
2. Work out how you would store food for a night in the forest.
3. Find out which hospital near you gives rabies vaccinations.`,
    hy: `Գորշ արջերն ապրում են Տավուշի, Սյունիքի և Վայոց ձորի անտառներում, ինչպես նաև Ռուսաստանի մեծ մասում։ Արշավականների մեծ մասն արջի երբեք չի հանդիպում․ կենդանին հեռվից լսում է խմբին և հեռանում։ Խնդիրները սկսվում են, երբ կենդանին **հանկարծակիի է գալիս**, երբ նրան **կերակրում են** կամ երբ նա **պաշտպանում է ձագերին**։

## Արջեր

- Խիտ անտառում, առուների և հատապտուղի թփերի մոտ խոսի՛ր կամ երգի՛ր, որ արջին հանկարծակիի չբերես։
- Հեռվո՞ւմ ես տեսել։ Հանգիստ հետ դարձի՛ր և մեծ շրջան արա՛։
- Մո՞տ է։ **Մի՛ վազիր**․ արջը շատ ավելի արագ է։ Կանգնե՛ք իրար մոտ, խոսե՛ք հանգիստ, ցածր ձայնով, դանդաղ հետ քայլե՛ք և մեջքով մի՛ շրջվեք։
- Արջի մենակ քոթո՞թ է։ Մայրը մոտակայքում է։ Անմիջապես հեռացի՛ր եկած ճանապարհով։
- Եթե գորշ արջը, այնուամենայնիվ, հարձակվել և դիպչել է քեզ, պառկի՛ր երեսնիվայր, ձեռքերով պաշտպանի՛ր պարանոցդ, ուսապարկը թո՛ղ մեջքիդ։

## Ուտելիքը գիշերը

Երբեք **վրանում** մի՛ պահիր ուտելիք, ատամի մածուկ կամ աղբ։ Դի՛ր ամուր փակ տոպրակի մեջ և կախի՛ր ճյուղից՝ վրաններից հեռու, կամ թո՛ղ մեքենայում։ Այդպես հացդ կփրկես նաև մկներից ու աղվեսներից։

## Հովվաշներ

Հոտը շրջանցի՛ր մեծ շրջանով։ Եթե շունը վազում է դեպի քեզ, կանգնի՛ր դեմքով դեպի նա, աչքերին սևեռուն մի՛ նայիր, ուսապարկը կամ փայտը պահի՛ր ձեր միջև և սպասի՛ր հովվին։ Եթե շունը կծել է, վերքը **15 րոպե** լվա՛ օճառով և հոսող ջրով և նույն օրը գնա՛ բժշկի․ **կատաղությունը** չի բուժվում, եթե հիվանդությունն արդեն սկսվել է, բայց ժամանակին արված պատվաստումը կանխում է այն։

## Օձեր

~~~sim
safety level=care
- Բարձրավիզ կոշիկ, երկար տաբատ, գիշերը՝ լապտեր։ Նայի՛ր, նախքան քարին նստելը կամ ցախ վերցնելը։
- Խայթե՞լ է։ Հեռացի՛ր օձից, զանգի՛ր **112**, նստի՛ր կամ պառկի՛ր և վերջույթը պահի՛ր **անշարժ**, կարծես կոտրված լինի։ Հանի՛ր մատանիներն ու ժամացույցը․ վերջույթը կուռչի։
- Չկտրել, չծծել, վերքին սառույց չդնել, լարան չկապել, ալկոհոլ չտալ։ Վիրակապել միայն այնպես, ինչպես կասի դիսպետչերը։
~~~

~~~sim
sort
Փոքրացնո՞ւմ է վտանգը, թե՞ մեծացնում։
# Փոքրացնում է | Մեծացնում է
- Խիտ անտառում քայլելիս խոսել = 1
- Ուտելիքի տոպրակը կախել վրաններից հեռու = 1
- Դանդաղ հետ քայլել = 1
- Արջից վազելով փախչել = 2
- Արջի քոթոթին լուսանկարել = 2
- Թխվածքաբլիթ քնապարկի մեջ = 2
> Հանկարծակիի մի՛ բեր, մի՛ կերակրիր, մի՛ վազիր։
~~~

## Առաջադրանքներ

1. Ընկերոջդ հետ խաղարկի՛ր արջի հետ հանդիպումը՝ ձայն, դիրք, քայլեր։
2. Մտածի՛ր, թե անտառում գիշերելիս ինչպես կպահես ուտելիքը։
3. Պարզի՛ր, թե մոտակա ո՛ր հիվանդանոցում են պատվաստում կատաղության դեմ։`,
    ru: `Бурые медведи живут в лесах Тавуша, Сюника и Вайоц Дзора, а также на большей части России. Большинство туристов ни разу их не видели: медведь издалека слышит группу и уходит. Проблемы начинаются, когда зверя **застали врасплох**, **прикормили** или когда он **защищает детёнышей**.

## Медведи

- В густом лесу, у ручьёв и ягодников разговаривай или пой, чтобы не застать медведя врасплох.
- Увидел вдалеке? Тихо вернись и обойди широким кругом.
- Совсем близко? **Не беги**: медведь гораздо быстрее. Встаньте вместе, говорите спокойным низким голосом, медленно отступайте, не поворачиваясь спиной.
- Медвежонок один? Мать рядом. Сразу уходи тем же путём.
- Если бурый медведь всё-таки напал и дотронулся до тебя, ляг лицом вниз, закрой шею руками, рюкзак оставь на спине.

## Еда ночью

Никогда не держи еду, зубную пасту и мусор **в палатке**. Сложи в прочный закрытый мешок и повесь на ветку подальше от палаток или оставь в машине. Так хлеб уцелеет и от мышей с лисами.

## Пастушьи собаки

Обходи стадо широко. Если собака подбегает, остановись лицом к ней, не смотри пристально в глаза, держи между вами рюкзак или палку и жди пастуха. После любого укуса **15 минут** промывай рану водой с мылом и в тот же день иди к врачу: **бешенство** не лечится, если болезнь уже началась, но вовремя сделанная прививка её предотвращает.

## Змеи

~~~sim
safety level=care
- Высокие ботинки, длинные брюки, ночью фонарь. Смотри, прежде чем сесть на камень или поднять хворост.
- Укусила? Отойди от змеи, звони **112**, сядь или ляг и держи руку или ногу **неподвижно**, как при переломе. Сними кольца и часы: конечность отечёт.
- Не резать, не отсасывать, не класть лёд на рану, не накладывать жгут, не давать алкоголь. Бинтовать — только как скажет диспетчер.
~~~

~~~sim
sort
Это уменьшает опасность или увеличивает?
# Уменьшает | Увеличивает
- Разговаривать в густом лесу = 1
- Повесить мешок с едой подальше от палаток = 1
- Медленно отступать = 1
- Убегать от медведя = 2
- Фотографировать медвежонка = 2
- Печенье в спальнике = 2
> Не пугай, не корми, не беги.
~~~

## Задания

1. Разыграй с другом встречу с медведем: голос, поза, шаги.
2. Придумай, как ты будешь хранить еду на ночёвке в лесу.
3. Узнай, в какой больнице рядом с тобой делают прививку от бешенства.`,
  },
  [
    q(t("You see a bear about 40 m away and it has noticed you. What do you do?", "Մոտ 40 մ հեռավորության վրա արջ ես տեսնում, նա էլ է քեզ նկատել։ Ի՞նչ ես անում։", "Метрах в 40 медведь, и он тебя заметил. Что делать?"), [t("Run downhill", "Վազում եմ լանջն ի վար", "Бежать вниз по склону"), t("Climb the nearest tree", "Բարձրանում եմ մոտակա ծառը", "Залезть на ближайшее дерево"), t("Step back slowly, speaking calmly", "Դանդաղ հետ եմ քայլում՝ հանգիստ խոսելով", "Медленно отступать, спокойно говоря"), t("Throw it some food", "Ուտելիք եմ նետում", "Бросить ему еду")], 2, t("Running wakes the instinct to chase, and bears run and climb better than people.", "Վազքը հետապնդելու բնազդ է արթնացնում, իսկ արջը մարդուց լավ է վազում և ծառ բարձրանում։", "Бег пробуждает инстинкт погони, а бегает и лазает медведь лучше человека.")),
    q(t("A dog has bitten your friend on the leg. What comes first?", "Շունը կծել է ընկերոջդ ոտքը։ Ի՞նչն է առաջինը։", "Собака укусила друга за ногу. Что сделать первым?"), [t("Wash the wound with soap and water for 15 minutes", "Վերքը 15 րոպե լվանալ օճառով և ջրով", "15 минут промывать рану водой с мылом"), t("Cover it and wait a week", "Փակել և մեկ շաբաթ սպասել", "Заклеить и ждать неделю"), t("Look for the dog", "Փնտրել շանը", "Искать собаку")], 0, t("Long washing removes much of the virus; then see a doctor the same day about a rabies vaccination.", "Երկար լվանալը հեռացնում է վիրուսի մեծ մասը, հետո նույն օրը պետք է դիմել բժշկի կատաղության պատվաստման համար։", "Долгое промывание удаляет значительную часть вируса, а потом в тот же день нужно к врачу насчёт прививки от бешенства.")),
    q(t("Where should food be kept overnight in the forest?", "Անտառում գիշերը որտե՞ղ պետք է պահել ուտելիքը։", "Где хранить еду ночью в лесу?"), [t("In the tent, by your feet", "Վրանում՝ ոտքերիդ մոտ", "В палатке, в ногах"), t("In a closed bag hung away from the tents", "Փակ տոպրակով՝ կախված վրաններից հեռու", "В закрытом мешке, подвешенном вдали от палаток"), t("Next to the fire", "Խարույկի կողքին", "Рядом с костром")], 1, t("Smell travels far, and you do not want guests where you sleep.", "Հոտը հեռու է տարածվում, իսկ քնելու տեղում հյուրեր պետք չեն։", "Запах расходится далеко, а гости там, где ты спишь, не нужны.")),
    q(t("Which action is right after a snake bite?", "Ո՞ր քայլն է ճիշտ օձի խայթոցից հետո։", "Что правильно сделать после укуса змеи?"), [t("Cut the wound to let blood out", "Կտրել վերքը, որ արյունը դուրս գա", "Надрезать рану, чтобы вышла кровь"), t("Tie the leg tightly with a belt", "Գոտիով պինդ կապել ոտքը", "Туго перетянуть ногу ремнём"), t("Walk quickly to the village", "Արագ քայլել դեպի գյուղ", "Быстро идти в село"), t("Keep the limb still and take off rings", "Վերջույթը պահել անշարժ և հանել մատանիները", "Держать конечность неподвижно и снять кольца")], 3, t("Stillness slows the venom, and rings would squeeze the swelling finger.", "Անշարժությունը դանդաղեցնում է թույնի տարածումը, իսկ մատանին կսեղմեր ուռած մատը։", "Неподвижность замедляет распространение яда, а кольцо сдавит отёкший палец.")),
  ],
);

export const hikingGrade8: CourseSeed = {
  subject: "hiking",
  grade: 8,
  title: t("Hiking · Grade 8 · Map, weather, camp", "Արշավ · 8-րդ դասարան · Քարտեզ, եղանակ, ճամբար", "Походы · 8 класс · Карта, погода, лагерь"),
  description: t(
    "Experimental course. Read contour lines, walk on a bearing, calculate time, understand mountain weather, pack for a night out, set up a camp and meet animals calmly.",
    "Փորձարարական դասընթաց։ Կարդալ հորիզոնականները, քայլել ազիմուտով, հաշվել ժամանակը, հասկանալ լեռնային եղանակը, հավաքել ուսապարկը գիշերակացով արշավի համար, ճամբար դնել և հանգիստ վարվել կենդանիների հետ։",
    "Экспериментальный курс. Читать горизонтали, идти по азимуту, рассчитывать время, понимать погоду в горах, собираться в поход с ночёвкой, ставить лагерь и спокойно вести себя при встрече с животными.",
  ),
  curriculumNotes: hikingNotes,
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    {
      title: t("Map and compass", "Քարտեզ և կողմնացույց", "Карта и компас"),
      summary: t("Relief, bearing, distance and time.", "Ռելիեֆ, ազիմուտ, հեռավորություն և ժամանակ։", "Рельеф, азимут, расстояние и время."),
      lessons: [contours, bearing, distance],
    },
    {
      title: t("Weather and rucksack", "Եղանակ և ուսապարկ", "Погода и рюкзак"),
      summary: t("Read the sky and carry what the mountains may ask for.", "Կարդալ երկինքը և վերցնել այն, ինչ կարող են պահանջել լեռները։", "Читать небо и брать то, что могут потребовать горы."),
      lessons: [weather, pack],
    },
    {
      title: t("Camp and animals", "Ճամբար և կենդանիներ", "Лагерь и животные"),
      summary: t("A safe place, clean water, hot food and calm neighbours.", "Անվտանգ տեղ, մաքուր ջուր, տաք ճաշ և հանգիստ հարևաններ։", "Безопасное место, чистая вода, горячая еда и спокойные соседи."),
      lessons: [campsite, kitchen, animals],
    },
  ],
};
