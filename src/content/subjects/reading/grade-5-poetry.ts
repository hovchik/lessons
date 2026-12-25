import { gap, lesson, match, q, t, type LessonSeed } from "../../types";
import { verse } from "./kit";

const daffodils = verse(`
I wandered lonely as a cloud
That floats on high o'er vales and hills,
When all at once I saw a crowd,
A host, of golden daffodils;
Beside the lake, beneath the trees,
Fluttering and dancing in the breeze.

Continuous as the stars that shine
And twinkle on the milky way,
They stretched in never-ending line
Along the margin of a bay:
Ten thousand saw I at a glance,
Tossing their heads in sprightly dance.

The waves beside them danced; but they
Out-did the sparkling waves in glee:
A poet could not but be gay,
In such a jocund company:
I gazed—and gazed—but little thought
What wealth the show to me had brought:

For oft, when on my couch I lie
In vacant or in pensive mood,
They flash upon that inward eye
Which is the bliss of solitude;
And then my heart with pleasure fills,
And dances with the daffodils.
`);

const october = verse(`
Октябрь уж наступил — уж роща отряхает
Последние листы с нагих своих ветвей;
Дохнул осенний хлад — дорога промерзает.
Журча ещё бежит за мельницу ручей…
`);

const autumn = verse(`
Унылая пора! очей очарованье!
Приятна мне твоя прощальная краса —
Люблю я пышное природы увяданье,
В багрец и в золото одетые леса,
В их сенях ветра шум и свежее дыханье,
И мглой волнистою покрыты небеса,
И редкий солнца луч, и первые морозы,
И отдалённые седой зимы угрозы.
`);

const melody = verse(`
Աշուն է, անձրև... Ստվերներն անձև
Դողում են դանդաղ... Պաղ, միապաղաղ
Անձրև՜ ու անձրև...
Սիրտըս տանջում է ինչ-որ անուրախ
Անհանգստություն...

Սպասիր, լսիր, ես չեմ կամենում
Անցած լույսերից, անցած հույզերից
Տառապել կրկին.
Նայիր, ա՜խ, նայիր, ցավում է նորից
Իմ հիվանդ հոգին...

Անձրև է, աշուն... Ինչո՞ւ ես հիշում,
Հեռացած ընկեր, մոռացած ընկեր,
Ինչո՞ւ ես հիշում.
Դու այնտեղ էիր, այն աղմկահեր
Կյանքի մշուշում...

Դու կյա՛նքն ես տեսել, դու կյա՛նքն ես հիշում —
Ոսկե տեսիլնե՜ր, անուրջների լո՜ւյս...
Ես ցուրտ մշուշում.
Իմ հոգու համար չկա արշալույս —
Անձրև՜ է, աշո՜ւն...
`);

export const poetry: LessonSeed[] = [
  lesson(
    "daffodils",
    ["Daffodils — William Wordsworth", "Նարգիզներ — Ուիլյամ Վորդսվորթ", "Нарциссы — Уильям Вордсворт"],
    {
      en: ["Follow the poet from loneliness to joy", "Find comparisons and personification", "Explain what the 'inward eye' is"],
      hy: ["Հետևել բանաստեղծի ճանապարհին՝ մենությունից դեպի ուրախություն", "Գտնել համեմատություններ և անձնավորումներ", "Բացատրել, թե ինչ է «ներքին աչքը»"],
      ru: ["Проследить путь поэта от одиночества к радости", "Найти сравнения и олицетворения", "Объяснить, что такое «внутренний взор»"],
    },
    {
      en: `William Wordsworth (1770–1850) lived for most of his life among the lakes and hills of northern England. In April 1802 he and his sister Dorothy came upon a long belt of wild daffodils beside the lake of Ullswater. Dorothy described them in her diary, and about two years later her brother wrote this poem. It was printed in 1807; here is the later, best-known version, complete.

## The poem

${daffodils}

## Reading it slowly

At first the poet is alone, like a single cloud. Then, "all at once", there is a crowd. Notice the words he chooses: *crowd*, *host*, *company*, *dance*. These are words for people. The flowers toss their heads, and even the waves dance beside them, but the daffodils are merrier. When a writer gives human actions to things, we call it **personification**.

In the third verse something odd happens. The poet gazes and gazes, and admits that he "little thought" what wealth he was receiving. Wealth? He did not pick a single flower. He understood it only later.

That is what the last verse is about. Time has passed. He is at home, lying on his couch, perhaps sad, perhaps thinking of nothing. And suddenly the daffodils are there again, not before his eyes but in his memory, on "that inward eye". The poem began with a man who was lonely. It ends with a man who is also alone, but whose heart is dancing. What was loneliness has become the "bliss of solitude".

## Words to know

- **vale** — a valley (a poetic word)
- **host** — a great number, an army
- **sprightly** — lively, full of energy
- **jocund** — cheerful, merry (an old word)
- **pensive** — deep in thought, a little sad

## Think about it

1. How is being *lonely* in the first line different from *solitude* in the last verse?
2. What picture does your own "inward eye" keep? Describe it in three sentences.`,
      hy: `Ուիլյամ Վորդսվորթը (1770–1850) կյանքի մեծ մասն ապրել է Անգլիայի հյուսիսում՝ լճերի ու բլուրների մեջ։ 1802 թվականի ապրիլին նա և քույրը՝ Դորոթին, Ալսուոթեր լճի ափին տեսան վայրի նարգիզների մի երկար շերտ։ Դորոթին դրանք նկարագրեց իր օրագրում, իսկ մոտ երկու տարի անց եղբայրը գրեց այս բանաստեղծությունը։ Այն տպագրվել է 1807 թվականին. այստեղ տրված է հետագա, ամենահայտնի տարբերակն ամբողջությամբ։

## Բանաստեղծությունը

Թարգմանությունն արված է այս հավելվածի համար, առանց հանգի։

${verse(`
Թափառում էի մենակ, ինչպես ամպը,
Որ լողում է բարձր՝ հովիտների ու բլուրների վրայով,
Երբ հանկարծ տեսա մի ամբոխ,
Մի ամբողջ բանակ ոսկե նարգիզների՝
Լճի ափին, ծառերի տակ,
Թրթռալիս ու պարելիս զեփյուռի մեջ։

Անընդհատ, ինչպես աստղերը, որ շողում
Ու առկայծում են Ծիր Կաթինի վրա,
Նրանք ձգվում էին անվերջ շարքով
Ծովախորշի եզերքն ի վար.
Տասը հազարը տեսա մի հայացքով՝
Գլուխներն աշխույժ պարի մեջ օրորելիս։

Կողքին պարում էին ալիքները, բայց նրանք
Շողշողուն ալիքներից էլ զվարթ էին.
Բանաստեղծը չէր կարող չուրախանալ
Այդպիսի զվարթ ընկերախմբում։
Նայում էի, նայում, բայց չէի մտածում,
Թե ինչ հարստություն տվեց ինձ այդ տեսարանը։

Քանզի հաճախ, երբ պառկած եմ լինում բազմոցին՝
Անմիտք կամ մտախոհ,
Նրանք բռնկվում են այն ներքին աչքի առաջ,
Որ մենության երանությունն է.
Եվ այդժամ սիրտս լցվում է բերկրանքով
Ու պարում նարգիզների հետ։
`)}

Իսկ ահա բնագիրը. կարդա՛ բարձրաձայն և լսի՛ր ռիթմը։

${daffodils}

## Դանդաղ ընթերցում

Սկզբում բանաստեղծը մենակ է, ինչպես միակ ամպը։ Հետո «հանկարծ» հայտնվում է ամբոխը։ Ուշադրությո՛ւն դարձրու բառերին՝ *ամբոխ*, *բանակ*, *ընկերախումբ*, *պար*։ Սրանք մարդկանց մասին ասվող բառեր են։ Ծաղիկներն օրորում են գլուխները, ալիքներն էլ են պարում, բայց նարգիզներն ավելի զվարթ են։ Երբ գրողն իրերին մարդկային արարքներ է վերագրում, դա կոչվում է **անձնավորում**։

Երրորդ տան մեջ տարօրինակ բան է կատարվում։ Բանաստեղծը նայում է, նայում և խոստովանում, որ չէր էլ մտածում, թե ինչ հարստություն է ստանում։ Հարստությո՞ւն։ Նա ոչ մի ծաղիկ չի քաղել։ Դա նա հասկացել է միայն հետո։

Հենց դրա մասին է վերջին տունը։ Ժամանակ է անցել։ Նա տանն է, պառկած, գուցե՝ տխուր։ Եվ հանկարծ նարգիզները նորից այստեղ են, բայց ոչ թե աչքի առաջ, այլ հիշողության մեջ՝ «ներքին աչքի» առաջ։ Բանաստեղծությունն սկսվում էր միայնակ մարդով, ավարտվում է դարձյալ մենակ մարդով, բայց այս անգամ նրա սիրտը պարում է։

## Բառարան

- **նարգիզ** — վաղ գարնանը ծաղկող դեղին կամ սպիտակ ծաղիկ
- **եզերք** — ափ, եզր
- **մտախոհ** — մտքերի մեջ ընկած
- **երանություն** — մեծ, խաղաղ երջանկություն

## Մտածի՛ր

1. Ինչո՞վ է առաջին տողի մենակությունը տարբերվում վերջին տան մենությունից։
2. Ի՞նչ պատկեր է պահում քո «ներքին աչքը»։ Նկարագրի՛ր երեք նախադասությամբ։`,
      ru: `Уильям Вордсворт (1770–1850) большую часть жизни прожил на севере Англии, среди озёр и холмов. В апреле 1802 года они с сестрой Дороти увидели на берегу озера Алсуотер длинную полосу диких нарциссов. Дороти описала их в дневнике, а брат примерно через два года написал это стихотворение. Напечатано оно в 1807 году; здесь — более поздний, самый известный вариант, целиком.

## Стихотворение

Перевод сделан для этого приложения, без рифмы.

${verse(`
Я бродил одиноко, как облако,
Что плывёт высоко над долами и холмами,
И вдруг увидел толпу,
Целое войско золотых нарциссов —
У озера, под деревьями,
Они трепетали и плясали на ветру.

Сплошной чередой, как звёзды, что сияют
И мерцают на Млечном Пути,
Тянулись они нескончаемой линией
По краю залива:
Десять тысяч увидел я разом,
И все качали головами в резвом танце.

Рядом плясали волны, но нарциссы
Были веселее искристых волн.
Как поэту не радоваться
В такой весёлой компании!
Я смотрел и смотрел — и не думал,
Какое богатство принесло мне это зрелище.

Ведь часто, когда я лежу на диване
Без мыслей или в задумчивости,
Они вспыхивают перед тем внутренним взором,
Что есть блаженство уединения, —
И тогда сердце моё полнится радостью
И пляшет вместе с нарциссами.
`)}

А вот оригинал: прочитай вслух и послушай ритм.

${daffodils}

## Читаем медленно

Сначала поэт один, как одинокое облако. Потом «вдруг» появляется толпа. Обрати внимание на слова: *толпа*, *войско*, *компания*, *танец*. Так говорят о людях. Цветы качают головами, пляшут даже волны, но нарциссы веселее. Когда писатель приписывает предметам человеческие поступки, это называется **олицетворение**.

В третьей строфе происходит странное. Поэт смотрит, смотрит и признаётся: он и не думал, какое богатство получает. Богатство? Он ведь не сорвал ни одного цветка. Понял он это только потом.

Об этом последняя строфа. Прошло время. Он дома, лежит на диване, может быть, грустит. И вдруг нарциссы снова здесь — не перед глазами, а в памяти, перед «внутренним взором». Стихотворение началось с одинокого человека. Кончается оно тоже человеком, который один, но сердце его пляшет. Одиночество стало блаженством уединения.

## Слова

- **дол** — долина (поэтическое слово)
- **резвый** — живой, подвижный
- **уединение** — время, когда человек по своей воле один
- **блаженство** — полное, тихое счастье

## Подумай

1. Чем одиночество первой строки отличается от уединения последней строфы?
2. Какую картину хранит твой «внутренний взор»? Опиши её в трёх предложениях.`,
    },
    [
      q(
        t("In Wordsworth's 'Daffodils', what is the 'inward eye'?", "Ի՞նչ է «ներքին աչքը» Վորդսվորթի «Նարգիզներ» բանաստեղծության մեջ։", "Что такое «внутренний взор» в «Нарциссах» Вордсворта?"),
        [t("A pair of glasses", "Ակնոց", "Очки"), t("A window that looks on the lake", "Լճին նայող պատուհան", "Окно с видом на озеро"), t("Memory and imagination", "Հիշողությունն ու երևակայությունը", "Память и воображение"), t("A flower with a dark centre", "Մուգ միջուկով ծաղիկ", "Цветок с тёмной серединкой")],
        2,
        t("The flowers flash before him when he is at home: he sees them in memory.", "Ծաղիկները նրան երևում են տանը. նա դրանք տեսնում է հիշողության մեջ։", "Цветы вспыхивают перед ним дома: он видит их в памяти."),
      ),
      q(
        t("What 'wealth' did the daffodils bring to the poet in Wordsworth's 'Daffodils'?", "Ի՞նչ «հարստություն» են տալիս նարգիզները բանաստեղծին Վորդսվորթի «Նարգիզներ» գործում։", "Какое «богатство» принесли поэту нарциссы в стихотворении Вордсворта?"),
        [t("A joy he can return to whenever he is sad", "Ուրախություն, որին կարող է վերադառնալ տխուր ժամանակ", "Радость, к которой можно вернуться в грустную минуту"), t("Money from selling flowers", "Ծաղիկ վաճառելուց ստացած փող", "Деньги от продажи цветов"), t("A prize for poetry", "Մրցանակ՝ բանաստեղծության համար", "Премию за стихи")],
        0,
        t("The last verse explains it: his heart fills with pleasure again and again.", "Դա բացատրում է վերջին տունը. սիրտը նորից ու նորից լցվում է բերկրանքով։", "Это объясняет последняя строфа: сердце снова и снова полнится радостью."),
      ),
      q(
        t("Wordsworth's daffodils toss their heads and dance. What is this device called?", "Վորդսվորթի նարգիզները գլուխներն օրորում են ու պարում։ Ինչպե՞ս է կոչվում այս հնարքը։", "Нарциссы Вордсворта качают головами и пляшут. Как называется такой приём?"),
        [t("Rhyme", "Հանգ", "Рифма"), t("Personification", "Անձնավորում", "Олицетворение"), t("Dialogue", "Երկխոսություն", "Диалог"), t("Proverb", "Առած", "Пословица")],
        1,
        t("Flowers are given human actions, and that is personification.", "Ծաղիկներին մարդկային արարքներ են վերագրվում, իսկ դա անձնավորումն է։", "Цветам приписаны человеческие действия — это олицетворение."),
      ),
      match(
        t("Match the things compared in Wordsworth's 'Daffodils'.", "Միացրո՛ւ այն, ինչ համեմատվում է Վորդսվորթի «Նարգիզներ» բանաստեղծության մեջ։", "Соедини то, что сравнивается в «Нарциссах» Вордсворта."),
        [[t("the lonely poet", "մենակ բանաստեղծը", "одинокий поэт"), t("a cloud", "ամպ", "облако")], [t("the endless line of flowers", "ծաղիկների անվերջ շարքը", "бесконечная линия цветов"), t("stars of the Milky Way", "Ծիր Կաթինի աստղեր", "звёзды Млечного Пути")], [t("the mass of daffodils", "նարգիզների բազմությունը", "множество нарциссов"), t("a crowd of people", "մարդկանց ամբոխ", "толпа людей")]],
      ),
    ],
    15,
  ),
  lesson(
    "pushkin-autumn",
    ["Autumn — Alexander Pushkin", "Աշուն — Ալեքսանդր Պուշկին", "Осень — Александр Пушкин"],
    {
      en: ["Feel how sadness and beauty live in one line", "See colours, sounds and air in the verse", "Learn eight lines by heart, if you like"],
      hy: ["Զգալ, թե ինչպես են տխրությունն ու գեղեցկությունն ապրում մեկ տողում", "Տեսնել տողերի գույները, ձայներն ու օդը", "Ցանկության դեպքում ութ տող անգիր սովորել"],
      ru: ["Почувствовать, как в одной строке живут грусть и красота", "Увидеть в стихах цвет, звук и воздух", "При желании выучить восемь строк наизусть"],
    },
    {
      en: `Alexander Pushkin (1799–1837) is the best-loved poet of Russia. He worked best in autumn. In 1833, staying at his country place Boldino, he wrote a long poem called "Autumn" and marked it "a fragment". Here are its first lines and one famous stanza in Russian, with a translation made for this app.

## From the poem

The beginning:

${october}

${verse(`
October has come; already the grove shakes off
The last leaves from its naked branches;
The autumn chill has breathed, the road is freezing.
Still murmuring, the stream runs on behind the mill…
`)}

And the famous stanza:

${autumn}

${verse(`
Sad time! Enchantment of the eyes!
Your farewell beauty is dear to me.
I love the splendid fading of nature,
The forests dressed in crimson and in gold,
The sound of wind in their shade, and the fresh breath of air,
And the skies covered with rolling mist,
And the rare ray of sun, and the first frosts,
And the distant threats of grey-haired winter.
`)}

## Reading it slowly

"Sad time! Enchantment of the eyes!" Two exclamations stand side by side, and they seem to quarrel. The first says: how gloomy. The second says: how lovely. Pushkin does not choose between them. For him autumn is beautiful *because* it is saying goodbye.

Look at the next words: *splendid* and *fading*. Usually we call a feast or a dress splendid, and fading is something sad. Put together, they give us a new idea: nature leaves like a queen, in crimson and gold. Such a joining of opposite words is called an **oxymoron**.

Now count the senses. We *see* the crimson forest, the mist, the rare ray of sun. We *hear* the wind. We *feel* the fresh breath on our face and the first frost. The poet does not explain that autumn is beautiful, he walks us through it, and the word "and" at the beginning of the lines leads us on like steps.

In the last line winter appears. It is still far away, but it is already threatening: an old man or an old woman with grey hair. That is why every ray is worth noticing.

Elsewhere in the same poem Pushkin admits that he dislikes the thaw of spring and gets tired of long winters, and that in summer he is troubled by heat, dust and mosquitoes. Everyone scolds the end of autumn, he says, but to him it is dear, like an unloved child in a family.

## Words to know

- **crimson** — a deep, rich red
- **enchantment** — a charm that you cannot resist
- **fading** — slowly losing colour and strength
- **fragment** — a part of something unfinished

## Think about it

1. Which season would you defend if everyone else scolded it? Write down three things you love in it.
2. Find the line that is easiest to hear. What makes it sound?`,
      hy: `Ալեքսանդր Պուշկինը (1799–1837) ռուսների ամենասիրելի բանաստեղծն է։ Աշնանը նա ամենից լավ էր աշխատում։ 1833 թվականին, իր Բոլդինո կալվածքում, գրեց «Աշուն» երկար բանաստեղծությունը և տակը նշեց՝ «հատված»։ Ահա դրա սկիզբն ու ամենահայտնի տունը՝ ռուսերեն և այս հավելվածի համար արված թարգմանությամբ։

## Բանաստեղծությունից

Սկիզբը.

${october}

${verse(`
Հոկտեմբերն արդեն եկավ. պուրակը թոթափում է
Վերջին տերևներն իր մերկ ճյուղերից.
Աշնան ցուրտը շնչեց, ճանապարհը սառչում է,
Բայց առուն դեռ կարկաչելով վազում է ջրաղացի հետևը…
`)}

Եվ հայտնի տունը.

${autumn}

${verse(`
Տխո՜ւր ժամանակ, աչքերի հմայք,
Հաճելի է ինձ քո հրաժեշտի գեղեցկությունը.
Սիրում եմ բնության շքեղ թառամումը,
Բոսոր ու ոսկի հագած անտառները,
Նրանց ստվերում քամու աղմուկն ու զով շունչը,
Եվ ալիքվող մշուշով պատված երկինքը,
Եվ արևի հազվադեպ շողը, և առաջին սառնամանիքները,
Եվ ալեհեր ձմռան հեռավոր սպառնալիքները։
`)}

## Դանդաղ ընթերցում

«Տխո՜ւր ժամանակ, աչքերի հմայք»։ Երկու բացականչություն կողք կողքի, և կարծես վիճում են։ Առաջինն ասում է՝ ինչ մռայլ է, երկրորդը՝ ինչ գեղեցիկ է։ Պուշկինը չի ընտրում դրանցից մեկը։ Նրա համար աշունը գեղեցիկ է հենց այն պատճառով, որ հրաժեշտ է տալիս։

Նայի՛ր հաջորդ բառերին՝ *շքեղ* և *թառամում*։ Շքեղ սովորաբար տոնն ու զգեստն են լինում, իսկ թառամելը տխուր բան է։ Իրար կողքի դրանք նոր միտք են ծնում. բնությունը հեռանում է թագուհու պես՝ բոսորի ու ոսկու մեջ։ Հակադիր բառերի այսպիսի միացումը կոչվում է **օքսիմորոն** կամ նրբաբանություն։

Հիմա հաշվի՛ր զգայարանները։ Մենք *տեսնում* ենք բոսոր անտառը, մշուշը, արևի հազվադեպ շողը։ *Լսում* ենք քամին։ *Զգում* ենք զով շունչն ու առաջին սառնամանիքը։ Բանաստեղծը չի բացատրում, որ աշունը գեղեցիկ է. նա մեզ տանում է դրա միջով, և տողասկզբի «և»-երը քայլերի պես առաջ են մղում։

Վերջին տողում հայտնվում է ձմեռը։ Դեռ հեռու է, բայց արդեն սպառնում է, ինչպես ալեհեր մի ծերունի։ Դրա համար էլ ամեն մի շող թանկ է։

Նույն բանաստեղծության մեջ Պուշկինը խոստովանում է, որ գարնան ձնհալը չի սիրում, երկար ձմեռը հոգնեցնում է, իսկ ամռանը խանգարում են տապը, փոշին ու մոծակները։ Ուշ աշունը սովորաբար պարսավում են, ասում է նա, իսկ իրեն այն սիրելի է, ինչպես ընտանիքում չսիրված երեխան։

## Բառարան

- **բոսոր** — մուգ, վառ կարմիր
- **հմայք** — դիմադրելու անհնար գեղեցկություն
- **թառամել** — թոշնել, գույնն ու ուժը կորցնել
- **ալեհեր** — սպիտակ մազերով

## Մտածի՛ր

1. Ո՞ր եղանակը կպաշտպանեիր, եթե մյուսները պարսավեին։ Գրի՛ր երեք բան, որ սիրում ես դրա մեջ։
2. Գտի՛ր այն տողը, որն ամենից լավ է «լսվում»։ Ի՞նչն է նրան ձայն տալիս։`,
      ru: `Александр Пушкин (1799–1837) — самый любимый поэт России. Лучше всего ему работалось осенью. В 1833 году в своём имении Болдино он написал большое стихотворение «Осень» и пометил его: «отрывок». Вот его начало и самая знаменитая строфа.

## Из стихотворения

Начало:

${october}

И знаменитая строфа:

${autumn}

## Читаем медленно

«Унылая пора! очей очарованье!» Два восклицания стоят рядом и словно спорят. Первое говорит: как уныло. Второе: как красиво. Пушкин не выбирает между ними. Для него осень прекрасна именно потому, что она прощается.

Посмотри на следующие слова: *пышное увяданье*. Пышным обычно называют праздник или наряд, а увядание — вещь грустная. Вместе они дают новую мысль: природа уходит, как царица, в багреце и золоте. Такое соединение противоположных слов называется **оксюморон**.

Теперь сосчитай чувства. Мы *видим* багряный лес, волнистую мглу, редкий луч. *Слышим* шум ветра. *Ощущаем* свежее дыхание и первый мороз. Поэт не объясняет, что осень прекрасна, — он ведёт нас сквозь неё, и повторяющееся «и» в начале строк подталкивает вперёд, как шаги.

Прочти вслух: «В их сенях ветра шум и свежее дыханье». Слышишь, сколько здесь шипящих и свистящих звуков? Строка сама шумит, как лес. Этот приём называется звукопись.

В последней строке появляется зима. Она ещё далеко, но уже грозит — седая, как старуха или старик. Потому и дорог каждый луч.

В этом же стихотворении Пушкин признаётся, что не любит весенней оттепели, что долгая зима надоедает, а летом мешают зной, пыль и комары. Дни поздней осени обычно бранят, говорит он, а ему они милы, как нелюбимое дитя в семье.

## Слова

- **очи** — глаза (старинное слово)
- **багрец** — густой, тёмно-красный цвет
- **сень** — тень и укрытие под ветвями деревьев
- **унылый** — грустный, наводящий тоску

## Подумай

1. Какое время года ты стал бы защищать, если бы все его бранили? Запиши три вещи, которые ты в нём любишь.
2. Почему осень названа «прощальной»? С кем и с чем она прощается?`,
    },
    [
      q(
        t("In Pushkin's 'Autumn', why does he call autumn both a 'sad time' and an 'enchantment of the eyes'?", "Ինչո՞ւ է Պուշկինն «Աշուն» բանաստեղծության մեջ աշունն անվանում և՛ «տխուր ժամանակ», և՛ «աչքերի հմայք»։", "Почему Пушкин в «Осени» называет осень сразу и «унылой порой», и «очей очарованьем»?"),
        [t("He changed his mind while writing", "Գրելու ընթացքում կարծիքը փոխել է", "Он передумал, пока писал"), t("Its beauty is the beauty of a farewell", "Նրա գեղեցկությունը հրաժեշտի գեղեցկություն է", "Её красота — это красота прощания"), t("He is speaking of two different years", "Խոսում է երկու տարբեր տարիների մասին", "Он говорит о двух разных годах"), t("He wants to make the reader laugh", "Ուզում է ծիծաղեցնել ընթերցողին", "Он хочет рассмешить читателя")],
        1,
        t("Nature is fading, and that is sad, but it fades in crimson and gold.", "Բնությունը թառամում է, և դա տխուր է, բայց թառամում է բոսորի ու ոսկու մեջ։", "Природа увядает, и это грустно, но увядает она в багреце и золоте."),
      ),
      q(
        t("What does Pushkin join in the words 'splendid fading' in 'Autumn'?", "Ի՞նչ է միացնում Պուշկինը «շքեղ թառամում» բառերում՝ «Աշուն» բանաստեղծության մեջ։", "Что соединяет Пушкин в словах «пышное увяданье» из «Осени»?"),
        [t("Two opposite ideas", "Երկու հակադիր գաղափար", "Два противоположных понятия"), t("Two colours", "Երկու գույն", "Два цвета"), t("Two names of trees", "Երկու ծառի անուն", "Названия двух деревьев")],
        0,
        t("Splendour belongs to a feast, fading to the end; together they make an oxymoron.", "Շքեղությունը տոնին է հատուկ, թառամումը՝ վերջին. միասին օքսիմորոն են կազմում։", "Пышность — это праздник, увядание — конец; вместе получается оксюморон."),
      ),
      q(
        t("What are the 'distant threats' in the famous stanza of Pushkin's 'Autumn'?", "Որո՞նք են «հեռավոր սպառնալիքները» Պուշկինի «Աշուն» բանաստեղծության հայտնի տան մեջ։", "Что это за «отдалённые угрозы» в знаменитой строфе «Осени» Пушкина?"),
        [t("A war in another country", "Պատերազմ ուրիշ երկրում", "Война в другой стране"), t("Robbers in the forest", "Ավազակներ անտառում", "Разбойники в лесу"), t("The noise of the mill", "Ջրաղացի աղմուկը", "Шум мельницы"), t("The coming winter", "Մոտեցող ձմեռը", "Приближающаяся зима")],
        3,
        t("Winter is imagined as someone with grey hair who is already threatening from afar.", "Ձմեռը պատկերված է որպես ալեհեր մեկը, որ հեռվից արդեն սպառնում է։", "Зима представлена седой: она ещё далеко, но уже грозит."),
      ),
      match(
        t("Match the images from Pushkin's 'Autumn' with the sense that catches them.", "Պուշկինի «Աշուն» բանաստեղծության պատկերները միացրո՛ւ համապատասխան զգայարանին։", "Соедини образы из «Осени» Пушкина с чувством, которое их улавливает."),
        [[t("forests in crimson and gold", "բոսոր ու ոսկի անտառներ", "леса в багреце и золоте"), t("sight", "տեսողություն", "зрение")], [t("the noise of the wind", "քամու աղմուկը", "шум ветра"), t("hearing", "լսողություն", "слух")], [t("the first frosts", "առաջին սառնամանիքները", "первые морозы"), t("touch", "շոշափելիք", "осязание")]],
      ),
    ],
    15,
  ),
  lesson(
    "autumn-melody",
    ["Autumn Melody — Vahan Terian", "Աշնան մեղեդի — Վահան Տերյան", "Осенняя мелодия — Ваан Терьян"],
    {
      en: ["Hear how a poem can sound like rain", "Tell the weather outside from the weather inside a person", "Compare two poets' autumns"],
      hy: ["Լսել, թե ինչպես կարող է բանաստեղծությունն անձրևի պես հնչել", "Տարբերել դրսի եղանակը մարդու ներսի եղանակից", "Համեմատել երկու բանաստեղծների աշունները"],
      ru: ["Услышать, как стихи могут звучать, будто дождь", "Отличить погоду за окном от погоды в душе", "Сравнить осень у двух поэтов"],
    },
    {
      en: `Vahan Terian (1885–1920) was born in the village of Gandza in Javakhk. He was only twenty-three when his first book, "Dreams at Dusk", appeared in 1908 and changed the sound of Armenian poetry. "Autumn Melody" is dated 1906. Here is the whole poem in Armenian, and a translation made for this app.

## The poem

${melody}

${verse(`
It is autumn, rain… The shapeless shadows
Tremble slowly… Cold, monotonous
Rain and rain…
Some joyless unrest
Is tormenting my heart…

Wait, listen: I do not wish
To suffer once more
From lights gone by, from feelings gone by.
Look, ah, look, it aches again,
My sick soul…

It is raining, it is autumn… Why do you remember,
Friend who went away, forgotten friend,
Why do you remember?
You were there, in that noisy
Mist of life…

You have seen life, it is life you remember,
Golden visions, light of dreams…
I am in the cold mist.
For my soul there is no dawn.
It is raining, it is autumn…
`)}

## Reading it slowly

Read the Armenian aloud, even if you only know the letters. The word *andzrev*, "rain", comes back again and again, and so does *ashun*, "autumn". The lines are short and broken off by dots, like drops falling from a roof with pauses between them. *Andzrev*, *andzev*, *dandagh*, *miapaghagh*: the sounds echo one another. This is why the poem is called a **melody**.

What happens in it? Almost nothing. It rains, and a person remembers a friend. But notice that he does not say "I remember". He asks the friend: "Why do *you* remember?" as if the memory came from the other side, uninvited, like rain at the window.

Then the two of them are set against each other. The friend has lived in the noise and the gold of life. The speaker is in a cold mist. The rain began outside, and by the last line it is inside him as well.

And yet listen to how the poem ends: with nearly the same words with which it began. Rain, autumn. Nothing has been solved. But the sadness has been sung, and a sadness that is sung is already a little lighter.

## Words to know

- **shapeless** — without a clear form
- **monotonous** — always the same, without change
- **vision** — something seen in imagination or in a dream
- **dawn** — the first light of day; here also: hope

## Think about it

1. Pushkin's autumn is full of colours. What colours are there in Terian's? Why?
2. What music would you choose to go with this poem?`,
      hy: `Վահան Տերյանը (1885–1920) ծնվել է Ջավախքի Գանձա գյուղում։ Ընդամենը քսաներեք տարեկան էր, երբ 1908 թվականին լույս տեսավ նրա առաջին գիրքը՝ «Մթնշաղի անուրջները», և հայ պոեզիան նոր հնչողություն ստացավ։ «Աշնան մեղեդին» գրվել է 1906 թվականին։ Ահա այն ամբողջությամբ։

## Բանաստեղծությունը

${melody}

## Դանդաղ ընթերցում

Կարդա՛ բարձրաձայն։ «Անձրև» բառը նորից ու նորից վերադառնում է, նաև՝ «աշուն» բառը։ Տողերը կարճ են, ընդհատվում են բազմակետերով, կարծես կաթիլներ են ընկնում տանիքից՝ դադարներով։ *Անձրև* և *անձև*, *դանդաղ*, *պաղ* և *միապաղաղ*. հնչյունները կրկնում են իրար, ինչպես արձագանքը։ Դրա համար էլ բանաստեղծությունը կոչվում է **մեղեդի**։

Ի՞նչ է կատարվում այստեղ։ Գրեթե ոչինչ։ Անձրև է գալիս, և մարդը հիշում է ընկերոջը։ Բայց նկատի՛ր, որ նա չի ասում «հիշում եմ»։ Նա ընկերոջն է հարցնում՝ «Ինչո՞ւ ես հիշում», կարծես հիշողությունը մյուս կողմից է գալիս, անկոչ, ինչպես անձրևը՝ պատուհանին։

Հետո երկուսը հակադրվում են իրար։ Ընկերը եղել է կյանքի աղմուկի մեջ, տեսել է «ոսկե տեսիլներ»։ Իսկ խոսողը «ցուրտ մշուշում» է։ Անձրևը սկսվել էր դրսում, բայց վերջին տողում այն արդեն նաև մարդու ներսում է։

Մի հետաքրքիր գույն էլ կա. *ոսկեն* հայտնվում է միայն մեկ անգամ, և այն էլ՝ ուրիշի հիշողության մեջ։ Մնացած ամեն ինչ ստվեր է ու մշուշ։

Եվ լսի՛ր, թե ինչպես է ավարտվում բանաստեղծությունը՝ գրեթե նույն բառերով, որոնցով սկսվել էր՝ անձրև, աշուն։ Ոչինչ չի լուծվել։ Բայց տխրությունը երգվել է, իսկ երգված տխրությունն արդեն մի քիչ թեթև է։

## Բառարան

- **անձև** — հստակ ձև չունեցող
- **միապաղաղ** — միօրինակ, անփոփոխ
- **անուրջ** — երազ, երազանք
- **տեսիլ** — մտքում կամ երազում երևացող պատկեր
- **արշալույս** — օրվա առաջին լույսը, այստեղ նաև՝ հույս

## Մտածի՛ր

1. Պուշկինի աշունը գույներով լի է։ Ի՞նչ գույներ կան Տերյանի աշնան մեջ։ Ինչո՞ւ։
2. Ի՞նչ երաժշտություն կընտրեիր այս բանաստեղծության համար։`,
      ru: `Ваан Терьян (1885–1920) родился в селе Гандза в Джавахке. Ему было всего двадцать три года, когда в 1908 году вышла его первая книга «Грёзы сумерек», и армянская поэзия зазвучала по-новому. «Осенняя мелодия» датирована 1906 годом. Вот всё стихотворение по-армянски и перевод, сделанный для этого приложения.

## Стихотворение

${melody}

${verse(`
Осень, дождь… Бесформенные тени
Медленно дрожат… Холодный, однообразный
Дождь и дождь…
Сердце моё томит какая-то безрадостная
Тревога…

Подожди, послушай: я не хочу
Снова страдать
От прошедших огней, от прошедших чувств.
Взгляни, ах, взгляни, опять болит
Моя больная душа…

Дождь, осень… Зачем ты вспоминаешь,
Далёкий друг, забытый друг,
Зачем ты вспоминаешь?
Ты был там, в том шумном
Тумане жизни…

Ты видел жизнь, ты вспоминаешь жизнь —
Золотые видения, свет грёз…
Я в холодном тумане.
Для моей души нет рассвета —
Дождь, осень…
`)}

## Читаем медленно

Попробуй услышать армянские строки, даже если знаешь только буквы. Слово *андзрев*, «дождь», возвращается снова и снова, и *ашун*, «осень», тоже. Строки короткие, оборванные многоточиями, будто капли падают с крыши, а между ними паузы. *Андзрев* и *андзев*, *дандах*, *пах* и *миапахах* — звуки откликаются друг другу, как эхо. Поэтому стихотворение и названо **мелодией**.

Что в нём происходит? Почти ничего. Идёт дождь, и человек вспоминает друга. Но заметь: он не говорит «я вспоминаю». Он спрашивает друга: «Зачем *ты* вспоминаешь?» — словно память пришла с той стороны, без приглашения, как дождь к окну.

Потом эти двое противопоставлены. Друг жил в шуме жизни и видел её золото. А говорящий — в холодном тумане. Дождь начался на улице, а к последней строке он идёт уже и в душе.

И всё же послушай, чем кончается стихотворение: почти теми же словами, какими началось. Дождь, осень. Ничего не решилось. Но печаль спета, а спетая печаль уже немного легче.

## Слова

- **бесформенный** — не имеющий ясных очертаний
- **однообразный** — всё время одинаковый
- **грёзы** — мечты, видения
- **рассвет** — первый свет дня; здесь ещё и надежда

## Подумай

1. Осень у Пушкина полна красок. Какие краски есть у Терьяна? Почему?
2. Какую музыку ты выбрал бы к этому стихотворению?`,
    },
    [
      q(
        t("Why does Vahan Terian repeat the words 'rain' and 'autumn' so often in 'Autumn Melody'?", "Ինչո՞ւ է Վահան Տերյանն «Աշնան մեղեդի» բանաստեղծության մեջ այդքան հաճախ կրկնում «անձրև» և «աշուն» բառերը։", "Почему Ваан Терьян в «Осенней мелодии» так часто повторяет слова «дождь» и «осень»?"),
        [t("He could not find other words", "Ուրիշ բառեր չի գտել", "Не нашёл других слов"), t("To teach the names of the seasons", "Որ տարվա եղանակների անունները սովորեցնի", "Чтобы научить названиям времён года"), t("The repetition sounds like steady rain and makes a melody", "Կրկնությունը հնչում է միալար անձրևի պես և մեղեդի է ստեղծում", "Повтор звучит как мерный дождь и создаёт мелодию"), t("To make it longer", "Որ ավելի երկար լինի", "Чтобы вышло длиннее")],
        2,
        t("The repeated words fall like drops, and that is what makes the melody.", "Կրկնվող բառերն ընկնում են կաթիլների պես, հենց դա էլ մեղեդի է դառնում։", "Повторы падают, как капли, — из них и складывается мелодия."),
      ),
      q(
        t("In Terian's 'Autumn Melody', what does the line 'For my soul there is no dawn' mean?", "Ի՞նչ է նշանակում «Իմ հոգու համար չկա արշալույս» տողը Տերյանի «Աշնան մեղեդի» բանաստեղծության մեջ։", "Что значит строка «Для моей души нет рассвета» в «Осенней мелодии» Терьяна?"),
        [t("He sleeps until noon", "Մինչև կեսօր քնում է", "Он спит до полудня"), t("He feels no hope at this moment", "Այդ պահին նա հույս չի զգում", "В эту минуту он не чувствует надежды"), t("The clouds hide the sun", "Ամպերը ծածկել են արևը", "Тучи закрыли солнце")],
        1,
        t("Dawn here stands for hope, not only for morning light.", "Արշալույսն այստեղ ոչ միայն առավոտի լույսն է, այլև հույսը։", "Рассвет здесь — не только утренний свет, но и надежда."),
      ),
      q(
        t("Whom does the speaker address in Vahan Terian's 'Autumn Melody'?", "Ո՞ւմ է դիմում խոսողը Վահան Տերյանի «Աշնան մեղեդի» բանաստեղծության մեջ։", "К кому обращается говорящий в «Осенней мелодии» Ваана Терьяна?"),
        [t("The rain", "Անձրևին", "К дождю"), t("His mother", "Մորը", "К матери"), t("A king", "Թագավորի", "К царю"), t("A friend who has gone away", "Հեռացած ընկերոջը", "К далёкому другу")],
        3,
        t("He asks the distant, forgotten friend: 'Why do you remember?'", "Նա հարցնում է հեռացած, մոռացված ընկերոջը՝ «Ինչո՞ւ ես հիշում»։", "Он спрашивает далёкого, забытого друга: «Зачем ты вспоминаешь?»"),
      ),
      gap(
        t("Complete the thought about Terian's 'Autumn Melody'.", "Լրացրո՛ւ միտքը Տերյանի «Աշնան մեղեդու» մասին։", "Дополни мысль об «Осенней мелодии» Терьяна."),
        t("The friend has seen the golden light of life, but the speaker stands in a cold ___.", "Ընկերը տեսել է կյանքի ոսկե լույսը, իսկ խոսողը ցուրտ ___ մեջ է։", "Друг видел золотой свет жизни, а говорящий стоит в холодном ___."),
        [t("mist|fog", "մշուշի|մառախուղի", "тумане")],
      ),
    ],
    15,
  ),
];
