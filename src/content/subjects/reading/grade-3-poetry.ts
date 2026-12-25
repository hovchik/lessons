import { gap, lesson, match, q, t } from "../../types";
import { verse } from "./kit";

const shadow = verse(`
I have a little shadow that goes in and out with me,
And what can be the use of him is more than I can see.
He is very, very like me from the heels up to the head;
And I see him jump before me, when I jump into my bed.

The funniest thing about him is the way he likes to grow—
Not at all like proper children, which is always very slow;
For he sometimes shoots up taller like an india-rubber ball,
And he sometimes gets so little that there's none of him at all.

He hasn't got a notion of how children ought to play,
And can only make a fool of me in every sort of way.
He stays so close beside me, he's a coward you can see;
I'd think shame to stick to nursie as that shadow sticks to me!

One morning, very early, before the sun was up,
I rose and found the shining dew on every buttercup;
But my lazy little shadow, like an arrant sleepy-head,
Had stayed at home behind me and was fast asleep in bed.
`);

const sun = verse(`
Արև՛, արև՛, դու մեզնից
Երբ հեռացար դեպ հարավ,
Ձմեռն եկավ և ամեն ինչ
Հափշտակեց ու տարավ։

Որքան գոհ ենք, որ դու բերիր
Գարնան անուշ եղանակ,
Ա՜խ, երանի գարուն լինի
Տարին բոլոր ժամանակ։

Տես թե ինչպե՜ս փթըթել են
Ծառ ու ծաղիկ, կանաչ խոտ,
Տես թե ինչպես տարածվել է
Ամենայն տեղ անուշ հոտ։

Չէ՛, արև ջան, էլ չըգնաս,
Էլ չըթողնես մեզ կարոտ,
Գնա քնի՛ր գիշերները,
Առավոտը եկ մեզ մոտ։
`);

const storm = verse(`
Люблю грозу в начале мая,
Когда весенний, первый гром,
Как бы резвяся и играя,
Грохочет в небе голубом.

Гремят раскаты молодые,
Вот дождик брызнул, пыль летит,
Повисли перлы дождевые,
И солнце нити золотит.

С горы бежит поток проворный,
В лесу не молкнет птичий гам,
И гам лесной, и шум нагорный —
Всё вторит весело громам.

Ты скажешь: ветреная Геба,
Кормя Зевесова орла,
Громокипящий кубок с неба,
Смеясь, на землю пролила.
`);

export const poetry3 = [
  lesson(
    "my-shadow-stevenson",
    ["My Shadow — Robert Louis Stevenson", "Իմ ստվերը — Ռոբերտ Լուիս Սթիվենսոն", "Моя тень — Роберт Льюис Стивенсон"],
    {
      en: ["See an ordinary thing through a child's eyes", "Explain what is really happening to the shadow"],
      hy: ["Սովորական երևույթին նայել երեխայի աչքերով", "Բացատրել, թե իրականում ինչ է կատարվում ստվերի հետ"],
      ru: ["Посмотреть на обычную вещь глазами ребёнка", "Объяснить, что на самом деле происходит с тенью"],
    },
    {
      en: `Robert Louis Stevenson (1850–1894) was a Scottish writer, the author of *Treasure Island*. As a child he was often ill and spent long days in bed, playing with his imagination. "My Shadow" comes from his book *A Child's Garden of Verses* (1885).

## My Shadow

${shadow}

## A closer look

The boy in the poem talks about his shadow as if it were another child, a rather strange one. It copies him, it grows and shrinks, it never leaves his side. When we speak about a thing as if it were a person, it is called **personification**.

Notice how confident the boy is. He does not know why the shadow changes, so he decides that the shadow has a bad character: it is silly, it is a coward, and in the end it is simply lazy. The reader knows more than the boy, and that is why we smile.

Try reading the poem aloud. It has long lines with a bouncing beat, and the lines rhyme in pairs: *me* and *see*, *head* and *bed*. You can almost skip to it. Now read the last verse more slowly. The world is quiet there, the sun is not up yet, and the dew is shining. The boy is out alone for the first time, and he is proud that he got up earlier than his shadow.

And here is a small experiment. On a sunny day stand in the same place in the morning, at noon and in the evening, and ask somebody to mark where your shadow ends. Then you will see for yourself when it "shoots up" and when there is almost "none of him at all".

## Words to know

- **notion**: an idea
- **india-rubber ball**: an old name for a bouncy rubber ball
- **nursie**: a child's word for a nurse who looks after children
- **dew**: small drops of water on the grass in the morning
- **arrant**: complete, real (an old word)

## Think about it

1. Why was there really no shadow in the early morning?
2. The boy calls the shadow a coward. Who may be a little afraid himself?
`,
      hy: `Ռոբերտ Լուիս Սթիվենսոնը (1850–1894) շոտլանդացի գրող է, «Գանձերի կղզին» վեպի հեղինակը։ Մանկության տարիներին նա հաճախ էր հիվանդանում, երկար օրեր անկողնում էր անցկացնում և խաղում երևակայությամբ։ «Իմ ստվերը» նրա մանկական բանաստեղծությունների գրքից է (1885)։ Բնագիրն անգլերեն է, այստեղ այս հավելվածի համար արված անհանգ թարգմանությունն է։

## Իմ ստվերը

${verse(`
Մի փոքրիկ ստվեր ունեմ, հետս ներս ու դուրս է անում,
Բայց թե ինչի՞ է պետք, ես ոչ մի կերպ չեմ հասկանում։
Կրունկից մինչև գլուխ նա շա՜տ, շատ նման է ինձ,
Եվ երբ անկողին եմ թռչում, ինձնից առաջ է թռչում։

Ամենից ծիծաղելին այն է, թե ինչպես է նա աճում՝
Բոլորովին ոչ կարգին երեխաների պես, որ դանդաղ են աճում.
Մերթ ռետինե գնդակի պես հանկարծ վեր է ցատկում,
Մերթ այնքան է փոքրանում, որ իսպառ անհետանում է։

Նա գաղափար չունի, թե երեխաներն ինչպես են խաղում,
Գիտի միայն ամեն կերպ ինձ ծիծաղելի դարձնել։
Այնպես է կպչում կողքիս, որ երևում է՝ վախկոտ է,
Ես կամաչեի դայակիս այդպես կպած մնալ։

Մի առավոտ, շատ վաղ, երբ արևը դեռ չէր ելել,
Վեր կացա ու տեսա՝ ամեն ծաղկի փայլուն ցող կա.
Իսկ իմ ծույլիկ ստվերը, իսկական քնկոտի պես,
Տանն էր մնացել, անկողնում, և խոր քնած էր։
`)}

Բանաստեղծության առաջին երկու տողն անգլերեն այսպես է հնչում.

${verse(`
I have a little shadow that goes in and out with me,
And what can be the use of him is more than I can see.
`)}

## Ավելի ուշադիր նայենք

Տղան ստվերի մասին խոսում է այնպես, կարծես նա ուրիշ երեխա լինի, այն էլ՝ մի քիչ տարօրինակ։ Ստվերը կրկնում է նրա շարժումները, մեծանում ու փոքրանում է, երբեք չի հեռանում։ Երբ առարկայի մասին խոսում ենք ինչպես մարդու, դա կոչվում է **անձնավորում**։

Տես, թե որքան վստահ է տղան։ Նա չգիտի, թե ինչու է ստվերը փոխվում, դրա համար էլ որոշում է, որ ստվերի բնավորությունն է վատը՝ անխելք է, վախկոտ է, վերջում էլ պարզապես ծույլ է։ Ընթերցողը տղայից ավելին գիտի, դրա համար էլ ժպտում է։

Վերջին տունը դանդաղ կարդա։ Այնտեղ աշխարհը լուռ է, արևը դեռ չի ելել, ցողը փայլում է։ Տղան առաջին անգամ մենակ է դուրս եկել և հպարտ է, որ ստվերից շուտ է արթնացել։

Մի փոքրիկ փորձ էլ արա։ Արևոտ օրը նույն տեղում կանգնի՛ր առավոտյան, կեսօրին և երեկոյան և խնդրի՛ր, որ մեկը նշի, թե որտեղ է վերջանում ստվերդ։ Այդ ժամանակ ինքդ կտեսնես, թե երբ է նա «վեր ցատկում» և երբ գրեթե անհետանում։

## Բառարան

- **ցող**՝ ջրի մանր կաթիլներ խոտի վրա առավոտյան
- **դայակ**՝ երեխաներին խնամող կին
- **ռետինե**՝ ռետինից պատրաստված, ճկուն
- **իսպառ**՝ բոլորովին, ամբողջությամբ

## Մտածի՛ր

1. Իրականում ինչո՞ւ վաղ առավոտյան ստվեր չկար։
2. Տղան ստվերին վախկոտ է անվանում։ Իսկ միգուցե ո՞վ է մի քիչ վախենում։
`,
      ru: `Роберт Льюис Стивенсон (1850–1894) — шотландский писатель, автор «Острова сокровищ». В детстве он часто болел, подолгу лежал в постели и играл в то, что придумывал сам. «Моя тень» — из его книги детских стихов (1885). Стихотворение написано по-английски, ниже перевод без рифмы, сделанный для этого приложения.

## Моя тень

${verse(`
Есть у меня маленькая тень, со мной и в дом, и из дома,
А какой от неё прок, я никак не пойму.
Она очень-очень похожа на меня от пяток до макушки,
И прыгает в кровать впереди меня, когда прыгаю я.

Смешнее всего, как она любит расти:
Совсем не как приличные дети, те растут медленно.
То вдруг подскочит вверх, как резиновый мяч,
То станет такой крошечной, что её и вовсе нет.

Она понятия не имеет, как положено играть детям,
И только на все лады выставляет меня глупцом.
Она так жмётся ко мне, что сразу видно — трусиха.
Мне было бы стыдно так липнуть к няне!

Однажды рано утром, ещё до восхода солнца,
Я встал и увидел блестящую росу на каждом цветке.
А моя ленивая тень, настоящая соня,
Осталась дома и крепко спала в кровати.
`)}

Первые две строки по-английски звучат так:

${verse(`
I have a little shadow that goes in and out with me,
And what can be the use of him is more than I can see.
`)}

## Посмотрим внимательнее

Мальчик говорит о тени так, будто это другой ребёнок, и довольно странный. Тень повторяет его движения, растёт и уменьшается, не отходит ни на шаг. Когда о предмете говорят как о человеке, это называется **олицетворение**.

Заметь, как уверен в себе мальчик. Он не знает, почему тень меняется, и решает, что у неё просто плохой характер: она глупая, трусливая, а под конец ещё и ленивая. Читатель знает больше, чем мальчик, поэтому и улыбается.

Последнюю строфу прочитай медленнее. Там тихо, солнце ещё не взошло, блестит роса. Мальчик впервые вышел один и гордится, что проснулся раньше собственной тени.

А вот маленький опыт. В солнечный день встань на одно и то же место утром, в полдень и вечером и попроси кого-нибудь отметить, где кончается твоя тень. Тогда ты сам увидишь, когда она «подскакивает», а когда её почти «вовсе нет».

## Слова

- **роса** — мелкие капли воды на траве по утрам
- **няня** — женщина, которая присматривает за детьми
- **прок** — польза
- **соня** — тот, кто любит долго спать

## Подумай

1. Почему на самом деле ранним утром тени не было?
2. Мальчик называет тень трусихой. А кто, может быть, сам немножко боится?
`,
    },
    [
      q(
        t("In Stevenson's 'My Shadow', why does the shadow 'stay in bed' in the early morning?", "Սթիվենսոնի «Իմ ստվերը» բանաստեղծության մեջ իրականում ինչո՞ւ է ստվերը վաղ առավոտյան «մնում անկողնում»։", "Почему на самом деле в стихотворении Стивенсона «Моя тень» тень рано утром «осталась в кровати»?"),
        [
          t("The boy was angry with it", "Տղան նեղացել էր նրանից", "Мальчик на неё рассердился"),
          t("The sun was not up, so there was no light to make a shadow", "Արևը դեռ չէր ելել, և ստվեր տվող լույս չկար", "Солнце ещё не взошло, и не было света, дающего тень"),
          t("Shadows are lazy", "Ստվերները ծույլ են", "Тени ленивы"),
          t("The grass was wet", "Խոտը թաց էր", "Трава была мокрая"),
        ],
        1,
        t("A shadow appears only when something blocks bright light.", "Ստվեր լինում է միայն այն ժամանակ, երբ ինչ-որ բան փակում է պայծառ լույսը։", "Тень появляется, только когда что-то загораживает яркий свет."),
      ),
      q(
        t("Stevenson calls the shadow lazy and a coward in 'My Shadow'. What is this device called?", "Սթիվենսոնը «Իմ ստվերը» բանաստեղծության մեջ ստվերին ծույլ և վախկոտ է անվանում։ Ինչպե՞ս է կոչվում այս հնարքը։", "Стивенсон в стихотворении «Моя тень» называет тень ленивой и трусливой. Как называется этот приём?"),
        [
          t("Rhyme", "Հանգ", "Рифма"),
          t("A riddle", "Հանելուկ", "Загадка"),
          t("Personification: a thing is described as a person", "Անձնավորում. առարկան ներկայացվում է որպես մարդ", "Олицетворение: предмет описан как человек"),
        ],
        2,
        t("Only people can be lazy or cowardly, so the shadow is treated as a person.", "Ծույլ կամ վախկոտ կարող են լինել միայն կենդանի էակները, այսինքն՝ ստվերին վերաբերվում են ինչպես մարդու։", "Ленивым или трусливым бывает живое существо, значит, с тенью обращаются как с человеком."),
      ),
      q(
        t("Why does Stevenson's 'My Shadow' make the reader smile?", "Ինչո՞ւ է ընթերցողը ժպտում Սթիվենսոնի «Իմ ստվերը» կարդալիս։", "Почему читатель улыбается, читая «Мою тень» Стивенсона?"),
        [
          t("The reader understands more than the boy does", "Ընթերցողն ավելին է հասկանում, քան տղան", "Читатель понимает больше, чем мальчик"),
          t("The boy falls out of bed", "Տղան ընկնում է անկողնուց", "Мальчик падает с кровати"),
          t("The shadow tells jokes", "Ստվերը կատակներ է պատմում", "Тень рассказывает шутки"),
        ],
        0,
        t("The boy explains the shadow by its bad character, and we know the real reason.", "Տղան ստվերը բացատրում է վատ բնավորությամբ, իսկ մենք գիտենք իսկական պատճառը։", "Мальчик объясняет всё дурным характером тени, а мы знаем настоящую причину."),
      ),
      match(
        t("Shadows in life, as in 'My Shadow': match the time with the shadow on a sunny day", "Ստվերն իրական կյանքում․ միացրո՛ւ ժամանակն ու ստվերը արևոտ օրը", "Тень в жизни: соедини время и тень в солнечный день"),
        [
          [t("Shortly after sunrise", "Արևածագից քիչ անց", "Вскоре после восхода"), t("very long", "շատ երկար", "очень длинная")],
          [t("At noon in summer", "Ամռան կեսօրին", "Летом в полдень"), t("short", "կարճ", "короткая")],
          [t("Before sunrise", "Մինչև արևածագը", "До восхода"), t("no clear shadow", "հստակ ստվեր չկա", "чёткой тени нет")],
        ],
        t("The lower the sun, the longer the shadow.", "Որքան ցածր է արևը, այնքան երկար է ստվերը։", "Чем ниже солнце, тем длиннее тень."),
      ),
    ],
    15,
  ),
  lesson(
    "the-sun-aghayan",
    ["The Sun — Ghazaros Aghayan", "Արև — Ղազարոս Աղայան", "Солнце — Газарос Агаян"],
    {
      en: ["Hear how a child talks to the sun as to a dear guest", "Find the signs of spring in a poem"],
      hy: ["Լսել, թե ինչպես են արևի հետ խոսում՝ կարծես թանկ հյուրի հետ", "Բանաստեղծության մեջ գտնել գարնան նշանները"],
      ru: ["Услышать, как с солнцем говорят, словно с дорогим гостем", "Найти в стихотворении приметы весны"],
    },
    {
      en: `Ghazaros Aghayan (1840–1911) was an Armenian writer and teacher, born in the village of Bolnis-Khachen. He wrote textbooks, tales and many poems for children. "The Sun" is dated 1884. The poem is in Armenian; the translation below, slightly abridged, was made for this app and does not rhyme.

## The Sun

${verse(`
Sun, dear sun, when you left us
And went away to the south,
Winter came and seized everything
And carried it all off.

How glad we are that you have brought
The sweet weather of spring!
Ah, if only it could be spring
The whole year round!

See how they have burst into bloom,
Tree and flower and green grass;
See how a sweet scent
Has spread to every place.

No, dear sun, don't go again,
Don't leave us longing for you:
Go and sleep at night,
And in the morning come to us.
`)}

This is how the first verse sounds in Armenian:

${verse(`
Արև՛, արև՛, դու մեզնից
Երբ հեռացար դեպ հարավ,
Ձմեռն եկավ և ամեն ինչ
Հափշտակեց ու տարավ։
`)}

## A closer look

The poem is a conversation, although only one side is speaking. The children speak to the sun the way we speak to somebody we love. First they complain: you went away, and winter robbed us. Winter here is a thief who grabs everything and runs. Then they rejoice, because the guest is back. Then they show the sun its own gifts: look, trees, flowers, green grass, a sweet smell everywhere.

At the end they try to make a bargain. They know the sun must rest, so they do not ask for the impossible. "Go and sleep at night," they say, "but in the morning come to us." It is just what a small child says at the door when a favourite guest is leaving.

Is it true that the sun goes south in winter? If you watch the sky from Armenia, you will see that in winter the sun rises and sets more to the south, climbs lower and leaves earlier. So the poet describes exactly what people see. In fact it is the tilted Earth that travels around the sun, but the eye sees a sun that has moved away.

Armenian children had been calling to the sun long before Aghayan wrote: in old folk songs they begged it to come out and drove the black clouds away. The poet listened to those songs with love.

## Words to know

- **to seize**: to grab by force
- **scent**: a pleasant smell
- **to long for**: to miss very much
- **bargain**: an agreement in which each side gives something

## Think about it

1. What signs of spring does the poem name? Which would you add?
2. Why do the children agree to let the sun go at night?
`,
      hy: `Ղազարոս Աղայանը (1840–1911) հայ գրող և մանկավարժ է, ծնվել է Բոլնիս-Խաչեն գյուղում։ Նա գրել է դասագրքեր, հեքիաթներ և երեխաների համար շատ բանաստեղծություններ։ «Արևը» գրել է 1884 թվականին։ Այստեղ բերված է չորս տուն։

## Արև

${sun}

## Ավելի ուշադիր նայենք

Բանաստեղծությունը զրույց է, թեև խոսում է միայն մի կողմը։ Երեխաներն արևի հետ խոսում են այնպես, ինչպես սիրելի մարդու հետ։ Նախ գանգատվում են. դու գնացիր, և ձմեռը մեզ կողոպտեց։ Ձմեռն այստեղ գող է, որ ամեն ինչ խլում ու տանում է։ Հետո ուրախանում են, որովհետև հյուրը վերադարձել է։ Հետո արևին ցույց են տալիս հենց նրա նվերները՝ ծառ, ծաղիկ, կանաչ խոտ, ամեն տեղ անուշ հոտ։

Վերջում նրանք փորձում են պայման կապել։ Գիտեն, որ արևն էլ պետք է հանգստանա, և անհնարին բան չեն խնդրում. «Գնա քնի՛ր գիշերները, առավոտը եկ մեզ մոտ»։ Ճիշտ այդպես է խոսում փոքրիկ երեխան դռան մոտ, երբ սիրելի հյուրը գնում է։

Իսկ ճի՞շտ է, որ ձմռանն արևը հարավ է գնում։ Եթե Հայաստանից հետևես երկնքին, կտեսնես, որ ձմռանն արևը ծագում և մայր է մտնում ավելի հարավային կողմում, ցածր է բարձրանում ու շուտ է հեռանում։ Ուրեմն բանաստեղծը նկարագրում է հենց այն, ինչ տեսնում են մարդիկ։ Իրականում թեքված Երկիրն է պտտվում արևի շուրջը, բայց աչքը տեսնում է հեռացած արև։

Աղայանից շատ առաջ էլ հայ երեխաներն արևին կանչում էին ժողովրդական երգերով. խնդրում էին, որ դուրս գա, և քշում էին սև ամպերը։ Բանաստեղծը սիրով էր լսում այդ երգերը։

Բանաստեղծությունը բարձրաձայն կարդա և նկատի՛ր հանգերը՝ *հարավ — տարավ*, *խոտ — հոտ*, *կարոտ — մոտ*։

## Բառարան

- **հափշտակել**՝ ուժով խլել
- **փթթել**՝ ծաղկել, բացվել
- **անուշ**՝ քաղցր, հաճելի
- **ամենայն տեղ**՝ ամեն տեղ

## Մտածի՛ր

1. Գարնան ի՞նչ նշաններ են հիշվում բանաստեղծության մեջ։ Դու ի՞նչ կավելացնեիր։
2. Ինչո՞ւ են երեխաները համաձայնում, որ արևը գիշերը գնա։
`,
      ru: `Газарос Агаян (1840–1911) — армянский писатель и учитель, родился в селе Болнис-Хачен. Он писал учебники, сказки и много стихов для детей. «Солнце» написано в 1884 году. Стихотворение армянское; ниже перевод без рифмы, немного сокращённый, сделанный для этого приложения.

## Солнце

${verse(`
Солнце, солнце, когда от нас
Ты ушло на юг,
Пришла зима и всё вокруг
Похитила и унесла.

Как же мы рады, что ты принесло
Сладкую весеннюю пору!
Ах, вот бы весна была
Весь год напролёт!

Погляди, как расцвели
Дерево, цветок, зелёная трава,
Погляди, как разлился
Повсюду сладкий аромат.

Нет, милое солнце, не уходи больше,
Не заставляй нас тосковать.
Иди поспи ночью,
А утром приходи к нам.
`)}

Так звучит первая строфа по-армянски:

${verse(`
Արև՛, արև՛, դու մեզնից
Երբ հեռացար դեպ հարավ,
Ձմեռն եկավ և ամեն ինչ
Հափշտակեց ու տարավ։
`)}

## Посмотрим внимательнее

Это стихотворение — разговор, хотя говорит только одна сторона. Дети обращаются к солнцу так, как обращаются к любимому человеку. Сначала жалуются: ты ушло, а зима нас ограбила. Зима здесь воровка, которая всё хватает и уносит. Потом радуются: гость вернулся! Потом показывают солнцу его же подарки: деревья, цветы, зелёную траву, сладкий запах повсюду.

А в конце пытаются договориться. Они знают, что солнцу тоже нужен отдых, и не просят невозможного: ночью иди поспи, а утром приходи к нам. Точно так говорит малыш у двери, когда уходит любимый гость.

А правда ли, что зимой солнце уходит на юг? Если смотреть на небо из Армении, видно, что зимой солнце встаёт и садится южнее, поднимается ниже и прячется раньше. Значит, поэт описывает как раз то, что видят люди. На самом деле это наклонённая Земля движется вокруг Солнца, но глаз видит солнце, которое отдалилось.

Армянские дети звали солнце задолго до Агаяна: в старинных народных песенках они просили его выглянуть и прогоняли чёрные тучи. Поэт слушал эти песенки с любовью.

## Слова

- **похитить** — украсть, забрать силой
- **аромат** — приятный запах
- **тосковать** — сильно скучать по кому-то
- **напролёт** — без перерыва, целиком

## Подумай

1. Какие приметы весны названы в стихотворении? Какие добавил бы ты?
2. Почему дети соглашаются отпустить солнце на ночь?
`,
    },
    [
      q(
        t("In Aghayan's poem 'The Sun', what is winter compared to?", "Աղայանի «Արև» բանաստեղծության մեջ ինչի՞ նման է ներկայացված ձմեռը։", "С кем сравнивается зима в стихотворении Агаяна «Солнце»?"),
        [
          t("A thief who seizes everything", "Ամեն ինչ հափշտակող գողի", "С воровкой, которая всё уносит"),
          t("A kind grandmother", "Բարի տատիկի", "С доброй бабушкой"),
          t("A sleeping child", "Քնած երեխայի", "Со спящим ребёнком"),
          t("A painter", "Նկարչի", "С художником"),
        ],
        0,
        t("Winter 'seized everything and carried it off'.", "Ձմեռն «ամեն ինչ հափշտակեց ու տարավ»։", "Зима «всё похитила и унесла»."),
      ),
      q(
        t("In Aghayan's 'The Sun', what do the children ask the sun for at the end?", "Աղայանի «Արև» բանաստեղծության մեջ վերջում ի՞նչ են խնդրում երեխաներն արևից։", "О чём в конце стихотворения Агаяна «Солнце» дети просят солнце?"),
        [
          t("To shine all night long", "Ամբողջ գիշեր շողալ", "Светить всю ночь"),
          t("To bring back the snow", "Հետ բերել ձյունը", "Вернуть снег"),
          t("To sleep at night but come back every morning", "Գիշերը քնել, բայց առավոտյան նորից գալ", "Ночью спать, но утром возвращаться"),
        ],
        2,
        t("They offer a fair agreement: rest at night, come in the morning.", "Նրանք արդար պայման են առաջարկում՝ գիշերը հանգիստ, առավոտյան՝ հանդիպում։", "Они предлагают честный уговор: ночью отдых, утром встреча."),
      ),
      q(
        t("What feeling fills Aghayan's poem 'The Sun'?", "Ի՞նչ զգացում է տիրում Աղայանի «Արև» բանաստեղծության մեջ։", "Каким чувством наполнено стихотворение Агаяна «Солнце»?"),
        [
          t("Fear of the heat", "Շոգի վախը", "Страхом перед жарой"),
          t("Joy at a return, with a little worry about parting", "Վերադարձի ուրախությունը և բաժանվելու թեթև անհանգստությունը", "Радостью возвращения и лёгкой тревогой о разлуке"),
          t("Anger at the sun", "Բարկությունն արևի վրա", "Гневом на солнце"),
          t("Boredom", "Ձանձրույթը", "Скукой"),
        ],
        1,
        t("They are happy about spring and at the same time beg the sun not to leave again.", "Նրանք ուրախ են գարնան համար և միևնույն ժամանակ խնդրում են, որ արևն էլ չգնա։", "Они рады весне и тут же просят солнце больше не уходить."),
      ),
      gap(
        t("'The Sun' by Aghayan: fill in the seasons", "Աղայանի «Արև»․ լրացրո՛ւ եղանակները", "«Солнце» Агаяна: впиши времена года"),
        t("When the sun went south, ___ came. When it returned, it brought ___.", "Երբ արևը հարավ գնաց, եկավ ___։ Երբ վերադարձավ, բերեց ___։", "Когда солнце ушло на юг, пришла ___. Когда вернулось, оно принесло ___."),
        [t("winter", "ձմեռը|ձմեռ", "зима"), t("spring", "գարունը|գարուն", "весну|весна")],
        t("The poem explains the change of seasons by the sun's journey.", "Բանաստեղծությունը եղանակների փոփոխությունը բացատրում է արևի ճամփորդությամբ։", "В стихотворении смена времён года объясняется путешествием солнца."),
      ),
    ],
    15,
  ),
  lesson(
    "spring-thunderstorm-tyutchev",
    ["Spring Thunderstorm — Fyodor Tyutchev", "Գարնանային ամպրոպ — Ֆյոդոր Տյուտչև", "Весенняя гроза — Фёдор Тютчев"],
    {
      en: ["Hear the sounds of a storm in the words of a poem", "Learn who Hebe and Zeus's eagle are"],
      hy: ["Բանաստեղծության բառերում լսել ամպրոպի ձայները", "Իմանալ, թե ովքեր են Հեբեն և Զևսի արծիվը"],
      ru: ["Услышать в словах стихотворения звуки грозы", "Узнать, кто такие Геба и Зевесов орёл"],
    },
    {
      en: `Fyodor Tyutchev (1803–1873) was a Russian poet and diplomat who wrote wonderfully about nature. He wrote the first version of this poem in 1828 and changed it later. It is in Russian; the translation below was made for this app and does not rhyme.

## Spring Thunderstorm

${verse(`
I love a storm in early May,
When spring's first thunder,
As if it were frolicking and playing,
Rumbles in the pale blue sky.

The young peals roll and roar;
Now rain has splashed, the dust is flying;
Pearls of rain are hanging,
And the sun is gilding the threads.

A nimble stream runs down the hill,
The birds' noise in the wood won't cease,
And the clamour of the wood, the murmur of the slopes,
All of it gaily echoes the thunder.

You will say: it was light-hearted Hebe
Who, while feeding the eagle of Zeus,
Laughed and spilled from heaven to earth
A goblet that boiled with thunder.
`)}

This is how the first verse sounds in Russian:

${verse(`
Люблю грозу в начале мая,
Когда весенний, первый гром,
Как бы резвяся и играя,
Грохочет в небе голубом.
`)}

## A closer look

Many people are afraid of thunder. In this poem thunder is a child let out to play after a long winter. It *frolics*. The peals are *young*. Everything around joins the game: the stream runs, the birds shout, the mountain echoes.

Notice how the storm moves. First we only hear it, somewhere up in the blue. Then the rain begins and the wind lifts the dust. And soon the sun is already looking out, and the raindrops hang in the air like pearls on golden threads. In four verses the poet shows a whole storm from the first rumble to the sunshine.

Read the Russian lines aloud, even if you do not know the language. *Grom, grokhochet, grozu, igraya*: do you hear how the letters **g** and **r** growl? The poet builds thunder out of sounds.

The last verse brings in the ancient Greeks. Zeus was their chief god, the master of thunder, and the eagle was his bird. Hebe, the goddess of youth, served the gods at table. Tyutchev imagines that the merry girl was careless and spilled a cup full of thunder. So that is where the storm came from: a young goddess laughed!

## Words to know

- **to frolic**: to play and jump about happily
- **peal**: a long loud sound of thunder or bells
- **nimble**: quick and light
- **goblet**: a tall cup for drinking

## Think about it

1. Which words in the poem make the storm merry and not frightening?
2. Which storm do you remember? What was it like: angry, tired, playful?
`,
      hy: `Ֆյոդոր Տյուտչևը (1803–1873) ռուս բանաստեղծ և դիվանագետ է, որը հիանալի է գրել բնության մասին։ Այս բանաստեղծության առաջին տարբերակը նա գրել է 1828 թվականին, հետո՝ փոփոխել։ Բնագիրը ռուսերեն է, ներքևում այս հավելվածի համար արված անհանգ թարգմանությունն է։

## Գարնանային ամպրոպ

${verse(`
Սիրում եմ ամպրոպը մայիսի սկզբին,
Երբ գարնան առաջին որոտը,
Կարծես ցատկոտելով ու խաղալով,
Դղրդում է կապույտ երկնքում։

Թնդում են ջահել որոտները,
Ահա անձրևը ցայտեց, փոշին է թռչում,
Կախվել են անձրևի մարգարիտները,
Եվ արևը ոսկեզօծում է թելերը։

Սարից վազում է արագ առուն,
Անտառում չի լռում թռչունների աղմուկը,
Եվ անտառի աղմուկը, և լեռների շառաչը՝
Ամենը զվարթ արձագանքում է որոտին։

Կասես՝ թեթևամիտ Հեբեն,
Զևսի արծվին կերակրելիս,
Որոտով եռացող գավաթը երկնքից
Ծիծաղելով թափեց երկրի վրա։
`)}

Առաջին տունը ռուսերեն այսպես է հնչում.

${verse(`
Люблю грозу в начале мая,
Когда весенний, первый гром,
Как бы резвяся и играя,
Грохочет в небе голубом.
`)}

## Ավելի ուշադիր նայենք

Շատերը վախենում են որոտից։ Այս բանաստեղծության մեջ որոտը երեխա է, որին երկար ձմեռվանից հետո թողել են դուրս՝ խաղալու։ Նա *ցատկոտում* է, նա *ջահել* է։ Եվ շուրջը ամեն ինչ միանում է խաղին. առուն վազում է, թռչունները կանչում են, սարն արձագանքում է։

Տես, թե ինչպես է շարժվում ամպրոպը։ Սկզբում այն միայն լսում ենք՝ ինչ-որ տեղ վերևում, կապույտի մեջ։ Հետո անձրևն է սկսվում, և քամին փոշի է բարձրացնում։ Շուտով արդեն արևն է նայում, և անձրևի կաթիլները կախված են օդում, ինչպես մարգարիտներ ոսկե թելերի վրա։ Չորս տան մեջ բանաստեղծը մի ամբողջ ամպրոպ է ցույց տալիս՝ առաջին դղրդյունից մինչև արև։

Ռուսերեն տողերը բարձրաձայն կարդա։ *Гром, грохочет, грозу*. լսո՞ւմ ես, թե ինչպես են մռնչում **г** և **р** հնչյունները։ Հայերենում էլ կան այդպիսի բառեր՝ *որոտ, դղրդյուն, թնդյուն*։

Վերջին տան մեջ հայտնվում են հին հույները։ Զևսը նրանց գլխավոր աստվածն էր, որոտի տերը, իսկ արծիվը՝ նրա թռչունը։ Հեբեն՝ երիտասարդության աստվածուհին, սպասարկում էր աստվածների սեղանը։ Տյուտչևը երևակայում է, թե ուրախ աղջիկն անզգույշ գտնվեց և թափեց որոտով լի գավաթը։ Ահա թե որտեղից է ամպրոպը. ջահել աստվածուհին ծիծաղել է։

## Բառարան

- **ամպրոպ**՝ անձրև՝ որոտով ու կայծակով
- **ոսկեզօծել**՝ ոսկով պատել, ոսկեգույն դարձնել
- **թեթևամիտ**՝ անհոգ, չմտածված վարվող
- **գավաթ**՝ խմելու մեծ բաժակ

## Մտածի՛ր

1. Ո՞ր բառերն են ամպրոպը զվարթ դարձնում, ոչ թե սարսափելի։
2. Ո՞ր ամպրոպն ես հիշում։ Ինչպիսի՞ն էր այն՝ բարկացա՞ծ, հոգնա՞ծ, թե՞ խաղացող։
`,
      ru: `Фёдор Тютчев (1803–1873) — русский поэт и дипломат, который удивительно писал о природе. Первый вариант этого стихотворения он написал в 1828 году, а позже переделал его.

## Весенняя гроза

${storm}

## Посмотрим внимательнее

Многие боятся грома. А в этом стихотворении гром — ребёнок, которого после долгой зимы выпустили поиграть. Он *резвится*, раскаты у него *молодые*. И всё вокруг вступает в игру: бежит поток, шумят птицы, отзываются горы.

Проследи, как движется гроза. Сначала мы её только слышим, где-то в голубой вышине. Потом брызнул дождик, ветер поднял пыль. И вот уже выглянуло солнце, а капли висят в воздухе, словно жемчужины на золотых нитях. За четыре строфы поэт показал целую грозу, от первого раската до солнца.

Прочитай первую строфу вслух. *Грозу, гром, играя, грохочет*. Слышишь, как рычат звуки **г** и **р**? Поэт строит гром прямо из звуков. Такой приём называется **звукопись**.

В последней строфе появляются древние греки. Зевс (Зевес) был у них главным богом, хозяином грома, а орёл — его птицей. Геба, богиня юности, прислуживала богам за столом. Тютчев представляет, что весёлая девушка была неосторожна и пролила кубок, полный грома. Вот откуда взялась гроза: юная богиня рассмеялась!

Обрати внимание на слово «ветреная». Это не про ветер. Так говорят о человеке легкомысленном, у которого в голове веселье, а не заботы. Но рядом с грозой в этом слове всё равно слышен ветер.

## Слова

- **резвиться** — весело играть, бегать и прыгать
- **раскат** — долгий гулкий звук грома
- **перлы** — старинное слово: жемчужины
- **вторить** — отзываться, повторять
- **кубок** — большая чаша для питья

## Подумай

1. Какие слова делают грозу весёлой, а не страшной?
2. Какую грозу ты помнишь? Какой она была: сердитой, усталой, игривой?
`,
    },
    [
      q(
        t("How does Tyutchev show the thunder in 'Spring Thunderstorm'?", "Ինչպե՞ս է Տյուտչևը ներկայացնում որոտը «Գարնանային ամպրոպ» բանաստեղծության մեջ։", "Каким показан гром в «Весенней грозе» Тютчева?"),
        [
          t("Angry and dangerous", "Բարկացած և վտանգավոր", "Злым и опасным"),
          t("Tired and sad", "Հոգնած և տխուր", "Усталым и грустным"),
          t("Old and slow", "Ծեր և դանդաղ", "Старым и медленным"),
          t("Young and playful", "Ջահել և խաղացկուն", "Молодым и игривым"),
        ],
        3,
        t("It 'frolics and plays', and its peals are called young.", "Այն «ցատկոտում ու խաղում է», իսկ որոտները ջահել են կոչվում։", "Он гремит, «резвяся и играя», а раскаты названы молодыми."),
      ),
      q(
        t("In Tyutchev's 'Spring Thunderstorm', what are the 'pearls' hanging in the air?", "Տյուտչևի «Գարնանային ամպրոպ» բանաստեղծության մեջ ի՞նչ են օդում կախված «մարգարիտները»։", "Что такое «перлы», повисшие в воздухе, в «Весенней грозе» Тютчева?"),
        [
          t("Raindrops lit by the sun", "Արևից լուսավորված անձրևի կաթիլներ", "Капли дождя, освещённые солнцем"),
          t("Hebe's necklace", "Հեբեի վզնոցը", "Ожерелье Гебы"),
          t("Stars", "Աստղեր", "Звёзды"),
        ],
        0,
        t("The poet compares drops to pearls and streams of rain to golden threads.", "Բանաստեղծը կաթիլները համեմատում է մարգարիտների, իսկ անձրևի շիթերը՝ ոսկե թելերի հետ։", "Поэт сравнивает капли с жемчугом, а струи дождя с золотыми нитями."),
      ),
      q(
        t("In Tyutchev's 'Spring Thunderstorm', how does the ancient goddess Hebe 'cause' the storm?", "Տյուտչևի «Գարնանային ամպրոպ» բանաստեղծության մեջ ինչպե՞ս է ամպրոպն «առաջանում» Հեբե աստվածուհուց։", "Как в «Весенней грозе» Тютчева гроза «получилась» из-за богини Гебы?"),
        [
          t("She quarrelled with Zeus", "Նա վիճեց Զևսի հետ", "Она поссорилась с Зевсом"),
          t("She laughed and spilled a cup full of thunder", "Նա ծիծաղեց և թափեց որոտով լի գավաթը", "Она засмеялась и пролила кубок, полный грома"),
          t("She cried because of the winter", "Նա լաց եղավ ձմռան պատճառով", "Она заплакала из-за зимы"),
          t("She let the eagle go", "Նա բաց թողեց արծվին", "Она отпустила орла"),
        ],
        1,
        t("It is a merry picture: even the reason for the storm is a laugh.", "Զվարթ պատկեր է. նույնիսկ ամպրոպի պատճառը ծիծաղն է։", "Это весёлая картина: даже причина грозы — смех."),
      ),
      match(
        t("'Spring Thunderstorm' by Tyutchev: match the word and its meaning", "Տյուտչևի «Գարնանային ամպրոպ»․ միացրո՛ւ բառն ու իմաստը", "«Весенняя гроза» Тютчева: соедини слово и значение"),
        [
          [t("Zeus", "Զևս", "Зевс"), t("the Greek god of thunder", "որոտի հունական աստվածը", "греческий бог грома")],
          [t("Hebe", "Հեբե", "Геба"), t("the goddess of youth", "երիտասարդության աստվածուհին", "богиня юности")],
          [t("goblet", "գավաթ", "кубок"), t("a large cup", "մեծ բաժակ", "большая чаша")],
        ],
        t("Ancient myths help the poet make the storm a cheerful scene.", "Հին առասպելներն օգնում են ամպրոպը զվարթ տեսարան դարձնել։", "Древние мифы помогают превратить грозу в весёлую сцену."),
      ),
    ],
    15,
  ),
];
