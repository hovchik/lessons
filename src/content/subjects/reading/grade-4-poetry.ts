import { gap, lesson, match, q, t } from "../../types";
import { verse } from "./kit";

const railway = verse(`
Faster than fairies, faster than witches,
Bridges and houses, hedges and ditches;
And charging along like troops in a battle
All through the meadows the horses and cattle:
All of the sights of the hill and the plain
Fly as thick as driving rain;
And ever again, in the wink of an eye,
Painted stations whistle by.

Here is a child who clambers and scrambles,
All by himself and gathering brambles;
Here is a tramp who stands and gazes;
And there is the green for stringing the daisies!
Here is a cart run away in the road
Lumping along with man and load;
And here is a mill and there is a river:
Each a glimpse and gone for ever!
`);
const railwayStart = verse(`
Faster than fairies, faster than witches,
Bridges and houses, hedges and ditches;
`);

const birch = verse(`
Белая берёза
Под моим окном
Принакрылась снегом,
Точно серебром.

На пушистых ветках
Снежною каймой
Распустились кисти
Белой бахромой.

И стоит берёза
В сонной тишине,
И горят снежинки
В золотом огне.

А заря, лениво
Обходя кругом,
Обсыпает ветки
Новым серебром.
`);
const birchStart = verse(`
Белая берёза
Под моим окном
Принакрылась снегом,
Точно серебром.
`);

const krunk = verse(`
Կռո՛ւնկ, ուստի՞ կու գաս, ծառա եմ ձայնիդ,
Կռո՛ւնկ, մեր աշխարհեն խապրիկ մի չունի՞ս։
Մի՛ վազեր, երամիդ շուտով կը հասնիս,
Կռո՛ւնկ, մեր աշխարհեն խապրիկ մի չունի՞ս։
`);

export const poetry4 = [
  lesson(
    "from-a-railway-carriage-stevenson",
    ["From a Railway Carriage — Robert Louis Stevenson", "Գնացքի պատուհանից — Ռոբերտ Լուիս Սթիվենսոն", "Из окна вагона — Роберт Льюис Стивенсон"],
    {
      en: ["Hear how the rhythm of a poem can imitate a train", "Find the comparisons that show speed"],
      hy: ["Լսել, թե ինչպես է բանաստեղծության ռիթմը նմանվում գնացքին", "Գտնել արագությունը ցույց տվող համեմատությունները"],
      ru: ["Услышать, как ритм стихотворения подражает поезду", "Найти сравнения, которые показывают скорость"],
    },
    {
      en: `Robert Louis Stevenson (1850–1894), a Scottish writer, printed this poem in *A Child's Garden of Verses* (1885). In his time a steam train was the fastest thing a child could ride in.

## From a Railway Carriage

${railway}

## A closer look

Read the first line aloud, a little faster than you usually speak: *FAS-ter than FAI-ries, FAS-ter than WIT-ches*. Do you hear it? It is the sound of wheels on rails: *tum-ti-ti tum-ti, tum-ti-ti tum-ti*. The poet never says "the train goes clickety-clack". He makes the words themselves run on rails.

Now look at who is moving. In the poem it is not the train that rushes past the houses. It is the houses, the bridges, the horses and the hills that fly past the window! Of course they stand still. But anyone who has sat by a train window knows this feeling: you are sitting quietly, and the world is running away behind you.

In the first verse everything blurs together. There are only lists: bridges and houses, hedges and ditches. In the second verse the eye manages to catch single pictures. A child is picking brambles. A tramp has stopped and is looking, perhaps at the train. There is a green field with daisies, a cart, a mill, a river. Each picture could be the beginning of a story. Who is that child? Where is the tramp going? We shall never find out, because the train does not wait.

That is why the last line sounds a little sad after all the merry clatter: *Each a glimpse and gone for ever!* A glimpse is a very short look. The poem began as a game about speed, and it ends with a thought about time. Not only a train carries us past things that we would like to look at longer.

## Words to know

- **hedge**: a row of bushes that serves as a fence
- **bramble**: a wild bush with blackberries
- **tramp**: a homeless person who walks from place to place
- **glimpse**: a very quick look
- **to clamber**: to climb with difficulty, using hands and feet

## Think about it

1. Which picture would you like to look at longer? Tell the story that hides behind it.
2. What could you see from the window of a bus or a car on the road you know best? Write four lines about it.
`,
      hy: `Շոտլանդացի գրող Ռոբերտ Լուիս Սթիվենսոնը (1850–1894) այս բանաստեղծությունը տպագրել է իր մանկական բանաստեղծությունների գրքում (1885)։ Նրա ժամանակ շոգեքարշով գնացքն ամենաարագ բանն էր, որով երեխան կարող էր ճամփորդել։ Բնագիրն անգլերեն է, ստորև այս հավելվածի համար արված անհանգ թարգմանությունն է։

## Գնացքի պատուհանից

${verse(`
Փերիներից արագ, վհուկներից արագ
Կամուրջներ ու տներ, ցանկապատ ու առու,
Եվ մարտի նետվող զորքերի նման
Մարգագետիններով ձիեր ու նախիրներ.
Բլրի ու հարթավայրի բոլոր տեսարանները
Թռչում են խիտ, ինչպես քամուց քշված անձրև,
Եվ նորից ու նորից, մի ակնթարթում,
Սուլում-անցնում են ներկած կայարանները։

Ահա մի երեխա, որ մագլցում է, սողում,
Մեն-մենակ մոշ է հավաքում.
Ահա մի թափառական՝ կանգնել է ու նայում,
Իսկ այնտեղ կանաչ է՝ երիցուկից շղթա հյուսելու։
Ահա մի սայլ՝ փախած ճանապարհով,
Դղրդալով տանում է մարդ ու բեռ.
Ահա մի ջրաղաց, այնտեղ մի գետ.
Ամեն մեկը՝ մի հայացք, և անհետացավ հավե՜րժ։
`)}

Անգլերեն այսպես է սկսվում.

${railwayStart}

## Ավելի ուշադիր նայենք

Անգլերեն առաջին տողը մի քիչ արագ կարդա՝ *ֆա՛սթըր դըն ֆե՛րիզ, ֆա՛սթըր դըն ուի՛չիզ*։ Լսո՞ւմ ես։ Սա ռելսերի վրա վազող անիվների ձայնն է՝ *թը՛մ-թի-թի թը՛մ-թի*։ Բանաստեղծը ոչ մի տեղ չի գրում, թե գնացքը չխկչխկում է։ Նա բառերն է ռելսերի վրա դնում։

Հիմա տես, թե ով է շարժվում։ Բանաստեղծության մեջ գնացքը չէ, որ սլանում է տների կողքով։ Տները, կամուրջները, ձիերն ու բլուրներն են թռչում պատուհանի մոտով։ Իհարկե, նրանք տեղում կանգնած են։ Բայց ով գնացքի պատուհանի մոտ նստել է, գիտի այդ զգացումը. դու հանգիստ նստած ես, իսկ աշխարհը վազում է ետ։

Առաջին տան մեջ ամեն ինչ իրար է խառնվում, միայն թվարկումներ են՝ կամուրջներ ու տներ, ցանկապատ ու առու։ Երկրորդ տան մեջ աչքը հասցնում է որսալ առանձին պատկերներ։ Երեխան մոշ է քաղում։ Թափառականը կանգնել է ու նայում, գուցե հենց գնացքին։ Հետո կանաչ դաշտ է, սայլ, ջրաղաց, գետ։ Ամեն պատկերը կարող էր մի պատմության սկիզբ լինել։ Ո՞վ է այդ երեխան։ Ո՞ւր է գնում թափառականը։ Երբեք չենք իմանա, որովհետև գնացքը չի սպասում։

Դրա համար էլ վերջին տողը զվարթ աղմուկից հետո մի քիչ տխուր է հնչում. ամեն մեկը՝ մի հայացք, և անհետացավ հավերժ։ Բանաստեղծությունը սկսվեց որպես արագության խաղ, իսկ վերջանում է ժամանակի մասին մտքով։ Միայն գնացքը չէ, որ մեզ տանում-անցկացնում է այն բաների կողքով, որոնց կուզեինք ավելի երկար նայել։

## Բառարան

- **շոգեքարշ**՝ գոլորշու ուժով աշխատող լոկոմոտիվ
- **նախիր**՝ կովերի խումբ
- **մոշ**՝ փշոտ թփի սև հատապտուղ
- **թափառական**՝ մարդ, որը տուն չունի և տեղից տեղ է գնում
- **մագլցել**՝ ձեռքերով ու ոտքերով վեր բարձրանալ

## Մտածի՛ր

1. Ո՞ր պատկերին կուզեիր ավելի երկար նայել։ Պատմի՛ր նրա ետևում թաքնված պատմությունը։
2. Ի՞նչ է երևում ավտոբուսի կամ մեքենայի պատուհանից քո ամենածանոթ ճանապարհին։ Չորս տող գրի՛ր դրա մասին։
`,
      ru: `Шотландский писатель Роберт Льюис Стивенсон (1850–1894) напечатал это стихотворение в книге детских стихов (1885). В его время поезд с паровозом был самым быстрым, на чём мог прокатиться ребёнок. Стихотворение английское, ниже перевод без рифмы, сделанный для этого приложения.

## Из окна вагона

${verse(`
Быстрее, чем феи, быстрее, чем ведьмы,
Мосты и дома, канавы, ограды,
И, словно войска, что бросаются в битву,
Несутся лугами коровы и кони.
Всё, что есть на холмах и равнине,
Летит так густо, как ливень с ветром,
И снова и снова, в мгновение ока,
Просвистят мимо крашеные станции.

Вот ребёнок карабкается, лезет,
Один-одинёшенек, рвёт ежевику.
Вот бродяга стоит и смотрит,
А вон лужайка, где плести бы ромашки!
Вот телега несётся по дороге,
Трясётся с возницей и с поклажей.
Вот мельница, а там река:
Мелькнёт на миг и пропадёт навеки!
`)}

По-английски начало звучит так:

${railwayStart}

## Посмотрим внимательнее

Прочитай первую английскую строку чуть быстрее, чем обычно говоришь: *фа́стер зэн фэ́риз, фа́стер зэн уи́чиз*. Слышишь? Это колёса стучат по рельсам: *та́м-та-та та́м-та*. Поэт нигде не пишет «поезд стучит». Он ставит на рельсы сами слова.

А теперь посмотри, кто движется. В стихотворении не поезд мчится мимо домов. Это дома, мосты, кони и холмы летят мимо окна! Конечно, они стоят на месте. Но каждый, кто сидел у вагонного окна, знает это чувство: ты сидишь спокойно, а мир убегает назад.

В первой строфе всё сливается, одни перечисления: мосты и дома, канавы, ограды. Во второй глаз успевает поймать отдельные картинки. Ребёнок рвёт ежевику. Бродяга остановился и смотрит, может быть, как раз на поезд. Лужайка, телега, мельница, река. Каждая картинка могла бы стать началом рассказа. Кто этот ребёнок? Куда идёт бродяга? Мы никогда не узнаем: поезд не ждёт.

Поэтому последняя строка после весёлого перестука звучит немного грустно: мелькнёт на миг и пропадёт навеки. Стихотворение началось как игра в скорость, а кончается мыслью о времени. Ведь не только поезд проносит нас мимо того, на что хотелось бы смотреть подольше.

## Слова

- **строфа** — «куплет» стихотворения, группа строк
- **ежевика** — колючий куст с чёрными ягодами
- **бродяга** — бездомный человек, который ходит с места на место
- **поклажа** — груз, вещи в дороге
- **в мгновение ока** — очень быстро, как моргнуть

## Подумай

1. На какую картинку ты бы хотел смотреть дольше? Расскажи историю, которая за ней прячется.
2. Что видно из окна автобуса или машины на самой знакомой тебе дороге? Напиши об этом четыре строки.
`,
    },
    [
      q(
        t("In Stevenson's 'From a Railway Carriage', why do houses and bridges seem to fly?", "Սթիվենսոնի «Գնացքի պատուհանից» բանաստեղծության մեջ ինչո՞ւ է թվում, թե տներն ու կամուրջները թռչում են։", "Почему в стихотворении Стивенсона «Из окна вагона» кажется, что дома и мосты летят?"),
        [
          t("There is a storm", "Փոթորիկ է", "Бушует буря"),
          t("They are enchanted by witches", "Վհուկները կախարդել են դրանք", "Их заколдовали ведьмы"),
          t("The child is dreaming", "Երեխան երազ է տեսնում", "Ребёнку это снится"),
          t("The passenger is moving fast and sees them rush past the window", "Ուղևորն արագ է շարժվում և տեսնում է, թե ինչպես են դրանք անցնում պատուհանի մոտով", "Пассажир быстро едет и видит, как они проносятся мимо окна"),
        ],
        3,
        t("The train moves, but to the eye it seems that the world does.", "Շարժվում է գնացքը, բայց աչքին թվում է, թե շարժվում է աշխարհը։", "Движется поезд, а глазу кажется, что движется мир."),
      ),
      q(
        t("What does the quick, even rhythm of Stevenson's 'From a Railway Carriage' imitate?", "Ինչի՞ն է նմանվում Սթիվենսոնի «Գնացքի պատուհանից» բանաստեղծության արագ, հավասար ռիթմը։", "Чему подражает быстрый ровный ритм стихотворения Стивенсона «Из окна вагона»?"),
        [
          t("The sound of train wheels", "Գնացքի անիվների ձայնին", "Стуку вагонных колёс"),
          t("A lullaby", "Օրորոցայինի", "Колыбельной"),
          t("Falling snow", "Տեղացող ձյանը", "Падающему снегу"),
        ],
        0,
        t("The strong beats follow one another like wheels on the rails.", "Շեշտերն իրար են հաջորդում, ինչպես անիվների հարվածները ռելսերին։", "Ударения следуют друг за другом, как стук колёс по рельсам."),
      ),
      q(
        t("What thought stands behind the last line of Stevenson's 'From a Railway Carriage', where each sight is 'gone for ever'?", "Ի՞նչ միտք կա Սթիվենսոնի «Գնացքի պատուհանից» բանաստեղծության վերջին տողում, ուր ամեն պատկեր «անհետացավ հավերժ»։", "Какая мысль стоит за последней строкой стихотворения Стивенсона «Из окна вагона», где каждая картинка «пропадёт навеки»?"),
        [
          t("Trains are dangerous", "Գնացքները վտանգավոր են", "Поезда опасны"),
          t("The passenger is lost", "Ուղևորը մոլորվել է", "Пассажир заблудился"),
          t("Moments pass quickly and do not come back", "Ակնթարթներն արագ են անցնում և չեն վերադառնում", "Мгновения быстро проходят и не возвращаются"),
          t("It is better to stay at home", "Ավելի լավ է տանը մնալ", "Лучше сидеть дома"),
        ],
        2,
        t("The poem about speed turns into a thought about time.", "Արագության մասին բանաստեղծությունը դառնում է խոհ ժամանակի մասին։", "Стихи о скорости превращаются в мысль о времени."),
      ),
      match(
        t("'From a Railway Carriage' by Stevenson: match what is compared", "Սթիվենսոնի «Գնացքի պատուհանից»․ միացրո՛ւ համեմատությունները", "«Из окна вагона» Стивенсона: соедини сравнения"),
        [
          [t("Horses and cattle in the meadows", "Ձիերն ու նախիրները մարգագետիններում", "Кони и коровы на лугах"), t("troops in a battle", "մարտի նետվող զորքեր", "войска в битве")],
          [t("The sights of hill and plain", "Բլրի ու հարթավայրի տեսարանները", "Виды холмов и равнины"), t("driving rain", "քամուց քշված անձրև", "ливень с ветром")],
          [t("The speed of the bridges and houses", "Կամուրջների ու տների արագությունը", "Скорость мостов и домов"), t("fairies and witches", "փերիներ ու վհուկներ", "феи и ведьмы")],
        ],
        t("All three comparisons make us feel speed.", "Երեք համեմատություններն էլ արագության զգացում են տալիս։", "Все три сравнения передают ощущение скорости."),
      ),
    ],
    20,
  ),
  lesson(
    "the-birch-yesenin",
    ["The Birch — Sergei Yesenin", "Կեչին — Սերգեյ Եսենին", "Берёза — Сергей Есенин"],
    {
      en: ["See how comparisons turn a snowy tree into jewellery", "Feel the quiet mood of a poem"],
      hy: ["Տեսնել, թե ինչպես են համեմատությունները ձյունոտ ծառը զարդ դարձնում", "Զգալ բանաստեղծության լուռ տրամադրությունը"],
      ru: ["Увидеть, как сравнения превращают заснеженное дерево в украшение", "Почувствовать тихое настроение стихотворения"],
    },
    {
      en: `Sergei Yesenin (1895–1925) was a Russian poet from the village of Konstantinovo near Ryazan. He was about eighteen when he wrote "The Birch" (1913). It was printed in the children's magazine *Mirok* in 1914 and was one of his first published poems. The poem is in Russian; the translation below was made for this app and does not rhyme.

## The Birch

${verse(`
A white birch tree
Beneath my window
Has covered itself with snow
As if with silver.

On its fluffy branches,
Along the snowy hem,
Tassels have opened
In a white fringe.

And the birch stands
In sleepy silence,
And snowflakes burn
In a golden fire.

And the dawn, lazily
Walking all around,
Sprinkles the branches
With new silver.
`)}

This is how the first verse sounds in Russian:

${birchStart}

## A closer look

What happens in this poem? Almost nothing. A tree stands under a window. There is snow on it. The sun is coming up. That is all. And yet people have remembered these sixteen short lines for more than a hundred years.

Look at the words the poet chooses: *silver, hem, tassels, fringe, golden fire*. They are not words about botany. They are words about a festive dress. The birch *has covered itself* with snow, as a girl puts on a shawl. In front of us there is not simply a tree but somebody who has dressed up for a holiday.

And who is the second character? The dawn. It is *lazy*, it does not hurry, it walks around the birch like a guest around a beauty, and scatters new silver on her.

Notice the colours. First everything is white and silver, a cold light. Then gold appears: the sun touches the snowflakes, and they *burn*. Snow on fire! The poet puts cold and heat side by side, and the picture begins to sparkle.

There is no sound in the poem at all. The birch stands in *sleepy silence*. The lines are short, as if the poet were speaking under his breath so as not to shake the snow from the branches. Try reading it aloud in exactly that way, almost in a whisper.

The most important words, perhaps, are the simplest: *beneath my window*. Yesenin did not travel to distant lands to find beauty. He looked out of his own window.

## Words to know

- **hem**: the edge of a piece of clothing
- **tassel**: a bunch of threads hanging as an ornament
- **fringe**: a decorative edge of hanging threads
- **dawn**: the time when the sun begins to rise

## Think about it

1. Which tree grows near your home? With what would you compare it in winter, and with what in autumn?
2. How would the poem change if the wind were blowing?
`,
      hy: `Սերգեյ Եսենինը (1895–1925) ռուս բանաստեղծ է, ծնվել է Ռյազանի մոտ՝ Կոնստանտինովո գյուղում։ «Կեչին» գրել է 1913 թվականին, երբ մոտ տասնութ տարեկան էր։ Այն տպագրվել է 1914-ին «Միրոկ» մանկական ամսագրում և նրա առաջին տպագիր գործերից է։ Բնագիրը ռուսերեն է, ստորև այս հավելվածի համար արված անհանգ թարգմանությունն է։

## Կեչին

${verse(`
Սպիտակ կեչին
Իմ լուսամուտի տակ
Ձյունով է ծածկվել,
Ասես արծաթով։

Փափկամազ ճյուղերին,
Ձյունե եզերքով,
Բացվել են փնջեր՝
Սպիտակ ծոպերով։

Ու կանգնած է կեչին
Քնկոտ լռության մեջ,
Եվ վառվում են փաթիլները
Ոսկե կրակով։

Իսկ արշալույսը, ծուլորեն
Շուրջը պտտվելով,
Ճյուղերին ցանում է
Նոր արծաթ։
`)}

Առաջին տունը ռուսերեն այսպես է հնչում.

${birchStart}

## Ավելի ուշադիր նայենք

Ի՞նչ է կատարվում այս բանաստեղծության մեջ։ Գրեթե ոչինչ։ Լուսամուտի տակ ծառ է կանգնած։ Վրան ձյուն կա։ Արևը ծագում է։ Այսքանը։ Բայց մարդիկ այս տասնվեց կարճ տողերը հիշում են արդեն ավելի քան հարյուր տարի։

Տես, թե ինչ բառեր է ընտրում բանաստեղծը՝ *արծաթ, եզերք, փնջեր, ծոպեր, ոսկե կրակ*։ Սրանք բուսաբանության բառեր չեն։ Տոնական հագուստի բառեր են։ Կեչին *ծածկվել է* ձյունով, ինչպես աղջիկը շալ է գցում ուսերին։ Մեր առջև պարզապես ծառ չէ, այլ մեկը, որ տոնի համար է զուգվել։

Իսկ ո՞վ է երկրորդ հերոսը։ Արշալույսը։ Նա *ծույլ է*, չի շտապում, պտտվում է կեչու շուրջը, ինչպես հյուրը գեղեցկուհու շուրջը, և նոր արծաթ է շաղ տալիս վրան։

Գույներին էլ նայիր։ Սկզբում ամեն ինչ սպիտակ ու արծաթագույն է, սառը լույս է։ Հետո ոսկին է հայտնվում. արևը դիպչում է փաթիլներին, և դրանք *վառվում են*։ Այրվող ձյո՜ւն։ Բանաստեղծը ցուրտն ու տաքը դնում է կողք կողքի, և պատկերն սկսում է շողալ։

Բանաստեղծության մեջ ոչ մի ձայն չկա։ Կեչին կանգնած է *քնկոտ լռության* մեջ։ Տողերը կարճ են, կարծես բանաստեղծը շշուկով է խոսում, որ ձյունը ճյուղերից չթափվի։ Հենց այդպես էլ փորձիր կարդալ՝ գրեթե շշուկով։

Գուցե ամենակարևոր բառերն ամենապարզներն են՝ *իմ լուսամուտի տակ*։ Գեղեցկություն գտնելու համար Եսենինը հեռու երկրներ չգնաց։ Նա նայեց իր սեփական լուսամուտից։

## Բառարան

- **եզերք**՝ եզր, ծայրամաս
- **ծոպ**՝ հագուստի կամ գործվածքի ծայրից կախված թելեր
- **փունջ**՝ այստեղ՝ մեկտեղ հավաքված թելեր
- **արշալույս**՝ արևածագից առաջ երկնքի լուսավորվելը

## Մտածի՛ր

1. Ձեր տան մոտ ի՞նչ ծառ է աճում։ Ինչի՞ հետ կհամեմատեիր այն ձմռանը, ինչի՞ հետ՝ աշնանը։
2. Ինչպե՞ս կփոխվեր բանաստեղծությունը, եթե քամի լիներ։
`,
      ru: `Сергей Есенин (1895–1925) — русский поэт, родился в селе Константинове под Рязанью. «Берёзу» он написал в 1913 году, когда ему было около восемнадцати. В 1914 году её напечатали в детском журнале «Мирок», и это одно из первых опубликованных его стихотворений.

## Берёза

${birch}

## Посмотрим внимательнее

Что происходит в этом стихотворении? Почти ничего. Под окном стоит дерево. На нём снег. Встаёт солнце. Вот и всё. А люди помнят эти шестнадцать коротких строк уже больше ста лет.

Посмотри, какие слова выбирает поэт: *серебро, кайма, кисти, бахрома, золотой огонь*. Это слова не про ботанику. Это слова про праздничный наряд. Берёза *принакрылась* снегом, как девушка накидывает платок. Перед нами не просто дерево, а кто-то, кто принарядился к празднику.

А кто второй герой? Заря. Она *ленивая*, никуда не торопится, обходит берёзу кругом, как гость красавицу, и осыпает её новым серебром. Такой приём, когда явление ведёт себя как человек, называется **олицетворение**.

Обрати внимание на цвета. Сначала всё белое и серебряное, свет холодный. Потом появляется золото: солнце коснулось снежинок, и они *горят*. Горящий снег! Поэт ставит рядом холод и огонь, и картина начинает сверкать.

В стихотворении совсем нет звуков. Берёза стоит *в сонной тишине*. Строчки короткие, будто поэт говорит вполголоса, чтобы не стряхнуть снег с веток. Попробуй именно так и прочитать вслух, почти шёпотом.

А самые важные слова, может быть, самые простые: *под моим окном*. Чтобы найти красоту, Есенин не поехал в дальние страны. Он посмотрел в собственное окно.

## Слова

- **кайма** — полоса по краю ткани
- **кисть** — здесь: пучок нитей, украшение на платке или скатерти
- **бахрома** — ряд свисающих нитей по краю ткани
- **заря** — яркий свет на небе перед восходом или после заката

## Подумай

1. Какое дерево растёт у твоего дома? С чем бы ты сравнил его зимой, а с чем осенью?
2. Как изменилось бы стихотворение, если бы дул ветер?
`,
    },
    [
      q(
        t("In Yesenin's 'The Birch', what do 'fringe', 'tassels' and 'silver' turn the snowy tree into?", "Եսենինի «Կեչին» բանաստեղծության մեջ ի՞նչ է դառնում ձյունոտ ծառը «ծոպեր», «փնջեր», «արծաթ» բառերով։", "Во что превращают заснеженное дерево слова «бахрома», «кисти», «серебро» в стихотворении Есенина «Берёза»?"),
        [
          t("Into a ship", "Նավ", "В корабль"),
          t("Into someone in a festive dress", "Տոնական հագուստով մեկը", "В кого-то в праздничном наряде"),
          t("Into a frightening ghost", "Սարսափելի ուրվական", "В страшное привидение"),
          t("Into firewood", "Վառելափայտ", "В дрова"),
        ],
        1,
        t("These are words for clothes and jewellery.", "Սրանք հագուստի ու զարդերի բառեր են։", "Это слова об одежде и украшениях."),
      ),
      q(
        t("Why do the snowflakes 'burn' in Yesenin's 'The Birch'?", "Ինչո՞ւ են ձյան փաթիլները «վառվում» Եսենինի «Կեչին» բանաստեղծության մեջ։", "Почему в стихотворении Есенина «Берёза» снежинки «горят»?"),
        [
          t("Somebody has lit a fire", "Ինչ-որ մեկը կրակ է վառել", "Кто-то развёл костёр"),
          t("They are melting", "Հալվում են", "Они тают"),
          t("They shine in the golden light of the dawn", "Շողում են արշալույսի ոսկե լույսի տակ", "Они сверкают в золотом свете зари"),
        ],
        2,
        t("The golden fire is the rising sun reflected in the snow.", "Ոսկե կրակը ձյան մեջ արտացոլվող ծագող արևն է։", "Золотой огонь — это восходящее солнце, отразившееся в снегу."),
      ),
      q(
        t("What mood does Yesenin's 'The Birch' create?", "Ի՞նչ տրամադրություն է ստեղծում Եսենինի «Կեչին»։", "Какое настроение создаёт «Берёза» Есенина?"),
        [
          t("Quiet admiration", "Լուռ հիացմունք", "Тихое восхищение"),
          t("Alarm", "Տագնապ", "Тревогу"),
          t("Noisy fun", "Աղմկոտ զվարճանք", "Шумное веселье"),
          t("Boredom", "Ձանձրույթ", "Скуку"),
        ],
        0,
        t("The lines are short and calm, and the birch stands in sleepy silence.", "Տողերը կարճ են ու հանգիստ, կեչին կանգնած է քնկոտ լռության մեջ։", "Строки короткие и спокойные, берёза стоит в сонной тишине."),
      ),
      gap(
        t("'The Birch' by Yesenin: complete the comparison", "Եսենինի «Կեչին»․ լրացրո՛ւ համեմատությունը", "«Берёза» Есенина: закончи сравнения"),
        t("The snow on the birch is like ___, and the light of the dawn is like golden ___.", "Կեչու վրայի ձյունը նման է ___, իսկ արշալույսի լույսը՝ ոսկե ___։", "Снег на берёзе похож на ___, а свет зари — на золотой ___."),
        [t("silver", "արծաթի|արծաթ", "серебро"), t("fire", "կրակի|կրակ", "огонь")],
        t("Cold silver meets warm gold, and the picture sparkles.", "Սառը արծաթը հանդիպում է տաք ոսկուն, և պատկերը շողում է։", "Холодное серебро встречается с тёплым золотом, и картина сверкает."),
      ),
    ],
    15,
  ),
  lesson(
    "the-crane-armenian-folk-song",
    ["The Crane (Krunk) — Armenian folk song", "Կռունկ — հայ ժողովրդական երգ", "Журавль (Крунк) — армянская народная песня"],
    {
      en: ["Understand whom the singer misses and why he speaks to a bird", "Learn what a refrain does in a song"],
      hy: ["Հասկանալ, թե ում է կարոտում երգի հերոսը և ինչու է խոսում թռչնի հետ", "Իմանալ, թե ինչ է անում կրկներգը"],
      ru: ["Понять, о ком тоскует герой песни и почему он говорит с птицей", "Узнать, зачем в песне припев"],
    },
    {
      en: `"Krunk" means "crane". It is an old Armenian song, and its author is not known for certain. For centuries it was sung by *pandukhts*, people who had left home to earn their bread in foreign lands. The composer Komitas (1869–1935) wrote down and arranged thousands of folk songs, and in his arrangement "Krunk" became known all over the world. The song is long and has several versions; here is its best-known opening.

## The Crane

${krunk}

Translation made for this app:

${verse(`
Crane, where do you come from? I am a servant of your voice.
Crane, have you no news from our land?
Do not hurry away, you will soon reach your flock.
Crane, have you no news from our land?
`)}

## What happens in the song

A man is standing somewhere far from home. It is autumn or spring, and cranes are flying across the sky. He hears their cry and lifts his head.

There were no telephones, and a letter could travel for months, if it arrived at all. But the crane flies over borders. It may have flown over his village yesterday. It may have seen his roof, his orchard, his mother at the door. So he asks it, politely, as one asks an important guest: *Have you no news from our land?*

He knows that birds do not answer. He asks all the same. In the later verses he tells the crane about his life: he left his fields and gardens and came away, and with every sigh it is as if his soul were being torn out. The crane does not stop. It has its flock, it has somewhere to go. And he stays behind with his question.

## A closer look

*I am a servant of your voice.* What unusual words! They mean: your voice is so dear to me that I am ready to serve it. For him the cry of the crane is the voice of home.

One line keeps coming back: *Crane, have you no news from our land?* A line that is repeated is called a **refrain**. When you miss somebody very much, your thoughts too go round in a circle and return to the same place. The refrain sings exactly that.

Notice the difference between the two characters. The bird is flying to its flock. The man has no flock beside him. The poet does not say "I am lonely", but we hear it.

Even today many Armenian families have someone who lives far away. They can call every day and see each other on a screen. And still, when "Krunk" is played, people fall silent.

## Words to know

- **crane**: a large bird with long legs that flies away in autumn
- **flock**: a group of birds flying together
- **pandukht**: an old Armenian word for a person living and working in a foreign land
- **refrain**: a line repeated several times in a song

## Think about it

1. Why does the singer ask a bird and not a person?
2. If a crane flew over your home, what news would you send with it, and to whom?
`,
      hy: `«Կռունկը» հին հայկական երգ է, որի հեղինակը հաստատապես հայտնի չէ։ Դարեր շարունակ այն երգել են պանդուխտները՝ մարդիկ, որոնք տնից հեռացել էին օտար երկրներում հաց վաստակելու։ Կոմիտասը (1869–1935) գրի է առել ու մշակել հազարավոր ժողովրդական երգեր, և նրա մշակմամբ «Կռունկը» հայտնի դարձավ ամբողջ աշխարհում։ Երգը երկար է և մի քանի տարբերակ ունի, ահա նրա ամենահայտնի սկիզբը։

## Կռունկ

${krunk}

Այսօրվա հայերենով սա նշանակում է.

${verse(`
Կռո՛ւնկ, որտեղի՞ց ես գալիս, ծառա եմ քո ձայնին,
Կռո՛ւնկ, մեր երկրից մի լուր չունե՞ս։
Մի՛ շտապիր, երամիդ շուտով կհասնես,
Կռո՛ւնկ, մեր երկրից մի լուր չունե՞ս։
`)}

## Ինչ է կատարվում երգի մեջ

Մի մարդ կանգնած է ինչ-որ տեղ, տնից շատ հեռու։ Աշուն է կամ գարուն, և երկնքով կռունկներ են անցնում։ Նա լսում է նրանց կանչը և գլուխը բարձրացնում։

Հեռախոս չկար, իսկ նամակը կարող էր ամիսներով ճամփորդել, եթե ընդհանրապես տեղ հասներ։ Բայց կռունկը թռչում է սահմանների վրայով։ Գուցե հենց երեկ է անցել նրա գյուղի վրայով։ Գուցե տեսել է նրա տանիքը, այգին, դռան մոտ կանգնած մորը։ Եվ նա հարցնում է քաղաքավարի, ինչպես կարևոր հյուրին են հարցնում. *մեր աշխարհեն խապրիկ մի չունի՞ս*։

Գիտի, որ թռչունները չեն պատասխանում։ Բայց միևնույն է, հարցնում է։ Հաջորդ տներում նա կռունկին իր կյանքն է պատմում. թողել է իր կալվածքն ու այգիները, եկել է, և ամեն ախ քաշելիս կարծես հոգին է պոկվում։ Կռունկը կանգ չի առնում։ Նա երամ ունի, գնալու տեղ ունի։ Իսկ մարդը մնում է իր հարցի հետ։

## Ավելի ուշադիր նայենք

*Ծառա եմ ձայնիդ*։ Ի՜նչ անսովոր խոսք է։ Նշանակում է՝ քո ձայնն ինձ այնքան թանկ է, որ պատրաստ եմ ծառայել նրան։ Նրա համար կռունկի կանչը տան ձայնն է։

Մի տող շարունակ վերադառնում է՝ *Կռո՛ւնկ, մեր աշխարհեն խապրիկ մի չունի՞ս*։ Կրկնվող տողը կոչվում է **կրկներգ**։ Երբ մեկին շատ ես կարոտում, մտքերդ էլ են պտտվում ու նույն տեղը գալիս։ Կրկներգը հենց դա է երգում։

Նկատի՛ր երկու հերոսների տարբերությունը։ Թռչունը դեպի իր երամն է գնում։ Մարդու կողքին երամ չկա։ Նա չի ասում «Մենակ եմ», բայց մենք լսում ենք դա։

Այսօր էլ շատ հայ ընտանիքներ հեռվում ապրող մեկն ունեն։ Կարող են ամեն օր զանգել և իրար էկրանին տեսնել։ Եվ այնուամենայնիվ, երբ հնչում է «Կռունկը», մարդիկ լռում են։

## Բառարան

- **ուստի**՝ այստեղ՝ որտեղից
- **խապրիկ**՝ լուր, փոքրիկ տեղեկություն
- **երամ**՝ միասին թռչող թռչունների խումբ
- **պանդուխտ**՝ մարդ, որը օտար երկրում է ապրում ու աշխատում

## Մտածի՛ր

1. Ինչո՞ւ է երգի հերոսը հարցնում թռչնին, ոչ թե մարդու։
2. Եթե կռունկն անցներ ձեր տան վրայով, ի՞նչ լուր կուղարկեիր նրա հետ և ո՞ւմ։
`,
      ru: `«Крунк» по-армянски значит «журавль». Это старинная армянская песня, автор которой точно не известен. Веками её пели пандухты — люди, которые ушли из дома зарабатывать на хлеб в чужих краях. Композитор Комитас (1869–1935) записал и обработал тысячи народных песен, и в его обработке «Крунк» узнал весь мир. Песня длинная, у неё несколько вариантов; вот её самое известное начало.

## Журавль

${krunk}

Перевод, сделанный для этого приложения:

${verse(`
Журавль, откуда летишь ты? Я слуга твоему голосу.
Журавль, нет ли весточки из нашей земли?
Не спеши, ты скоро догонишь свою стаю.
Журавль, нет ли весточки из нашей земли?
`)}

## Что происходит в песне

Человек стоит где-то далеко от дома. Осень или весна, по небу летят журавли. Он слышит их крик и поднимает голову.

Телефонов не было, а письмо могло идти месяцами, если вообще доходило. Но журавль летит через границы. Может быть, ещё вчера он пролетал над его селом. Может быть, видел его крышу, его сад, его мать у дверей. И человек спрашивает вежливо, как спрашивают важного гостя: *нет ли весточки из нашей земли?*

Он знает, что птицы не отвечают. И всё равно спрашивает. В следующих строфах он рассказывает журавлю о себе: оставил своё добро и сады, пришёл сюда, и с каждым вздохом у него словно душа вырывается. Журавль не останавливается. У него есть стая, ему есть куда лететь. А человек остаётся со своим вопросом.

## Посмотрим внимательнее

*Я слуга твоему голосу*. Какие необычные слова! Они значат: твой голос мне так дорог, что я готов ему служить. Для него крик журавля — это голос дома.

Одна строка всё время возвращается: *Журавль, нет ли весточки из нашей земли?* Повторяющаяся строка называется **припев**, или рефрен. Когда очень по кому-то скучаешь, мысли тоже ходят по кругу и приходят в одно и то же место. Именно об этом и поёт припев.

Заметь разницу между двумя героями. Птица летит к своей стае. Рядом с человеком стаи нет. Он не говорит «я одинок», но мы это слышим.

И сегодня во многих армянских семьях кто-то живёт далеко. Можно звонить каждый день и видеть друг друга на экране. И всё-таки, когда звучит «Крунк», люди замолкают.

## Слова

- **весточка** — небольшое известие, привет
- **стая** — группа птиц, которые летят вместе
- **пандухт** — старое армянское слово: человек, живущий и работающий на чужбине
- **обработка** — здесь: новое музыкальное оформление народной мелодии

## Подумай

1. Почему герой песни спрашивает птицу, а не человека?
2. Если бы над твоим домом пролетал журавль, какую весть ты послал бы с ним и кому?
`,
    },
    [
      q(
        t("In the Armenian song 'Krunk', what does the singer ask the crane?", "Հայկական «Կռունկ» երգում ի՞նչ է հարցնում հերոսը կռունկին։", "О чём герой армянской песни «Крунк» спрашивает журавля?"),
        [
          t("How to learn to fly", "Ինչպես թռչել սովորել", "Как научиться летать"),
          t("Whether winter will be cold", "Ցո՞ւրտ կլինի արդյոք ձմեռը", "Холодной ли будет зима"),
          t("Whether it has news from his homeland", "Լուր ունի՞ արդյոք իր հայրենիքից", "Нет ли вестей с его родины"),
          t("Where the flock sleeps", "Որտեղ է քնում երամը", "Где ночует стая"),
        ],
        2,
        t("The crane flies over borders and might have seen his home.", "Կռունկը թռչում է սահմանների վրայով և կարող էր տեսած լինել նրա տունը։", "Журавль летает через границы и мог видеть его дом."),
      ),
      q(
        t("Who sings in the Armenian folk song 'Krunk'?", "Ո՞վ է խոսում հայ ժողովրդական «Կռունկ» երգում։", "От чьего лица поётся армянская народная песня «Крунк»?"),
        [
          t("A person who lives far from home and longs for it", "Տնից հեռու ապրող և այն կարոտող մարդը", "От лица человека, который живёт вдали от дома и тоскует по нему"),
          t("A hunter", "Որսորդը", "От лица охотника"),
          t("The crane itself", "Հենց կռունկը", "От лица самого журавля"),
        ],
        0,
        t("Such people, who left to earn their bread abroad, were called pandukhts.", "Օտար երկրում հաց վաստակող այդպիսի մարդկանց պանդուխտ էին կոչում։", "Таких людей, ушедших на заработки, называли пандухтами."),
      ),
      q(
        t("In the song 'Krunk' one line returns again and again. What is the effect of this refrain?", "«Կռունկ» երգում մի տող նորից ու նորից վերադառնում է։ Ի՞նչ է տալիս այդ կրկներգը։", "В песне «Крунк» одна строка всё время возвращается. Что даёт этот припев?"),
        [
          t("It makes the song funny", "Երգը ծիծաղելի է դարձնում", "Делает песню смешной"),
          t("It shows that his longing does not let him go", "Ցույց է տալիս, որ կարոտը նրան բաց չի թողնում", "Показывает, что тоска его не отпускает"),
          t("It tells us the name of the author", "Հայտնում է հեղինակի անունը", "Сообщает имя автора"),
          t("It explains how cranes fly", "Բացատրում է, թե ինչպես են թռչում կռունկները", "Объясняет, как летают журавли"),
        ],
        1,
        t("His thoughts circle round and come back to the same question.", "Նրա մտքերը պտտվում են և վերադառնում նույն հարցին։", "Его мысли ходят по кругу и возвращаются к одному вопросу."),
      ),
      match(
        t("'Krunk': match the old Armenian word with its meaning", "«Կռունկ»․ միացրո՛ւ բառն ու իմաստը", "«Крунк»: соедини армянское слово и значение"),
        [
          [t("krunk", "կռունկ", "крунк"), t("a crane", "երկար ոտքերով չվող թռչուն", "журавль")],
          [t("khaprik", "խապրիկ", "хаприк"), t("a bit of news", "փոքրիկ լուր", "весточка")],
          [t("yeram", "երամ", "ерам"), t("a flock of birds", "թռչունների խումբ", "птичья стая")],
          [t("pandukht", "պանդուխտ", "пандухт"), t("a person living in a foreign land", "օտար երկրում ապրող մարդ", "человек на чужбине")],
        ],
        t("With these four words you can retell the whole song.", "Այս չորս բառով կարելի է վերապատմել ամբողջ երգը։", "С этими четырьмя словами можно пересказать всю песню."),
      ),
    ],
    15,
  ),
];
