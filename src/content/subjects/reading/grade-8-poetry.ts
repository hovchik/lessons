import { gap, lesson, match, q, t } from "../../types";
import { verse } from "./kit";
import { en, hy, ru } from "./page";

const sonnet = verse(`
Shall I compare thee to a summer's day?
Thou art more lovely and more temperate:
Rough winds do shake the darling buds of May,
And summer's lease hath all too short a date:

Sometime too hot the eye of heaven shines,
And often is his gold complexion dimm'd;
And every fair from fair sometime declines,
By chance or nature's changing course untrimm'd;

But thy eternal summer shall not fade
Nor lose possession of that fair thou ow'st;
Nor shall Death brag thou wander'st in his shade,
When in eternal lines to time thou grow'st:

So long as men can breathe or eyes can see,
So long lives this, and this gives life to thee.`);

const moment = verse(`
Я помню чудное мгновенье:
Передо мной явилась ты,
Как мимолетное виденье,
Как гений чистой красоты.

В томленьях грусти безнадежной,
В тревогах шумной суеты,
Звучал мне долго голос нежный
И снились милые черты.

Шли годы. Бурь порыв мятежный
Рассеял прежние мечты,
И я забыл твой голос нежный,
Твои небесные черты.

В глуши, во мраке заточенья
Тянулись тихо дни мои
Без божества, без вдохновенья,
Без слез, без жизни, без любви.

Душе настало пробужденье:
И вот опять явилась ты,
Как мимолетное виденье,
Как гений чистой красоты.

И сердце бьется в упоенье,
И для него воскресли вновь
И божество, и вдохновенье,
И жизнь, и слезы, и любовь.`);

const momentShort = verse(`
Я помню чудное мгновенье:
Передо мной явилась ты,
Как мимолетное виденье,
Как гений чистой красоты.`);

const nova = verse(`
Աշխարհումըս ա՛խ չիմ քաշի, քանի վուր ջա՛ն իս ինձ ամա.
Անմահական ջըրով լիքըն օսկէ փընջան իս ինձ ամա.
Նըստիմ՝ վըրէս շըվաք անիս՝ զարբաբ վըրան իս ինձ ամա.
Սուչս իմա՛ցի, է՛նէնց սպանէ՝ սուլթան ու խան իս ինձ ամա։`);

const nova4 = verse(`
Քու էշխըն ինձի մաստ արաւ. յիս զարթուն իմ, սիրտս է քընած.
Աշխարհս աշխարհով կըշտացաւ, իմ սիրտըս քիզնից սով մընաց.
Եա՜ր, քիզ ինչո՞վ թարիփ անիմ՝ աշխարհումըս բա՛ն չըմընաց.
Կրա՛կէ, ծովէմէն դուս էկած ռաշ ու ջէյրան իս ինձ ամա։`);

export const poetry = [
  lesson(
    "sonnet-18",
    ["Sonnet 18 — William Shakespeare", "Սոնետ 18 — Ուիլյամ Շեքսպիր", "Сонет 18 — Уильям Шекспир"],
    {
      en: ["Follow the argument of a sonnet from question to answer", "Understand how poetry can outlive its subject"],
      hy: ["Հետևել սոնետի մտքին՝ հարցից մինչև պատասխան", "Հասկանալ, թե ինչպես կարող է բանաստեղծությունն ապրել իր հերոսից երկար"],
      ru: ["Проследить мысль сонета от вопроса до ответа", "Понять, как стихи могут пережить того, о ком написаны"],
    },
    {
      en: en(
        "William Shakespeare (1564–1616) is known above all for his plays, but he also wrote 154 sonnets, printed in 1609. A sonnet has fourteen lines; the English kind has three groups of four lines and a final pair. We do not know for certain to whom this one is addressed.",
        `
${sonnet}

### The same thing in plain words

Shall I say that you are like a summer day? You are lovelier and milder. In May rough winds shake the buds, and summer is only rented to us for a short time. Sometimes the sun burns too hot, and often clouds cover its golden face. Everything beautiful loses its beauty one day, by accident or simply because nature moves on.

But your summer will not pass, and you will not lose your beauty. Death will never boast that you walk in his shadow, because in lines that live for ever you become one with time. As long as people breathe and eyes can see, this poem will live, and it will give life to you.

### How to read it

The poem begins like a polite compliment, and then the speaker rejects his own comparison: a summer day is not good enough! He finds four faults with it: wind, shortness, heat, clouds.

At line nine comes the turn, on the small word *But*. From here the poem is no longer about weather but about time. The last word of the argument is surprising: what saves beauty from death is 'this', the very lines you are reading. It is a daring promise. Four centuries later you are reading them, so for the time being it has been kept.

Notice the words of law and trade: *lease*, *date*, *possession*, *ow'st* (own). Beauty is like property we rent. Only poetry, says Shakespeare, can turn the rent into ownership.`,
        ["**temperate** — mild, calm", "**lease** — a contract for renting something for a time", "**the eye of heaven** — the sun", "**untrimmed** — stripped of its decoration", "**thou ow'st** — you own (old form)"],
        ["The poem says almost nothing about how the person looks. Then who really lives in it: the person or the poet?", "What do people use today to keep a moment for ever? Does it work better than a poem?"],
      ),
      hy: hy(
        "Ուիլյամ Շեքսպիրը (1564–1616) հայտնի է նախ և առաջ իր պիեսներով, բայց գրել է նաև 154 սոնետ, որոնք տպագրվել են 1609 թվականին։ Սոնետը տասնչորս տող ունի. անգլիականը կազմված է երեք քառատողից և վերջին երկտողից։ Հաստատ հայտնի չէ, թե ում է ուղղված այս մեկը։",
        `
### Բնագիրը

${sonnet}

### Թարգմանություն այս հավելվածի համար

${verse(`
Քեզ ամառվա օրվա՞ն նմանեցնեմ։
Դու ավելի սիրելի ես և ավելի մեղմ.
Ուժգին քամիները մայիսի քնքուշ բողբոջներն են ցնցում,
Եվ ամառվա վարձակալությունը շատ կարճ է տևում։

Մերթ չափազանց կիզիչ է շողում երկնքի աչքը,
Եվ հաճախ մթագնում է նրա ոսկե դեմքը.
Ամեն գեղեցիկ մի օր գեղեցկությունից զրկվում է՝
Պատահմամբ կամ բնության փոփոխվող ընթացքով։

Բայց քո հավերժ ամառը չի խամրի
Եվ չի կորցնի գեղեցկությունը, որ քոնն է.
Մահը չի պարծենա, թե իր ստվերում ես թափառում,
Երբ հավերժ տողերում ժամանակին ես ձուլվում։

Քանի դեռ մարդիկ շնչում են, և աչքերը տեսնում,
Սա կապրի, և սա կյանք կտա քեզ։`)}

### Ինչպես կարդալ

Բանաստեղծությունն սկսվում է որպես քաղաքավարի հաճոյախոսություն, հետո խոսողը մերժում է իր իսկ համեմատությունը. ամառվա օրը բավական լավը չէ։ Չորս թերություն է գտնում՝ քամի, կարճություն, շոգ, ամպեր։

Իններորդ տողում շրջադարձն է՝ փոքրիկ *բայց* բառով։ Այստեղից արդեն խոսքը ոչ թե եղանակի, այլ ժամանակի մասին է։ Իսկ վերջին պատասխանն անսպասելի է. գեղեցկությունը մահից փրկում է «սա», այսինքն՝ հենց այն տողերը, որ կարդում ես։ Հանդուգն խոստում է։ Չորս դար է անցել, դու կարդում ես դրանք, ուրեմն խոստումն առայժմ կատարվում է։

Նկատի՛ր իրավունքի և առևտրի բառերը՝ վարձակալություն, ժամկետ, ունեցվածք։ Գեղեցկությունը վարձով տրված ունեցվածքի պես է։ Միայն պոեզիան, ասում է Շեքսպիրը, կարող է այն մշտական դարձնել։`,
        ["**սոնետ** — տասնչորս տողանի բանաստեղծություն", "**վարձակալություն** — ժամանակավոր օգտագործում վճարով", "**բողբոջ** — չբացված ծաղիկ կամ տերև", "**մթագնել** — մթնել, փայլը կորցնել", "**երկնքի աչքը** — արևը"],
        ["Բանաստեղծությունը գրեթե ոչինչ չի ասում մարդու արտաքինի մասին։ Ուրեմն ո՞վ է ապրում դրա մեջ՝ նա՞, թե՞ բանաստեղծը։", "Այսօր մարդիկ ինչո՞վ են փորձում պահել ակնթարթը։ Դա բանաստեղծությունից լա՞վ է ստացվում։"],
      ),
      ru: ru(
        "Уильям Шекспир (1564–1616) известен прежде всего пьесами, но он написал и 154 сонета, напечатанные в 1609 году. В сонете четырнадцать строк; английский состоит из трёх четверостиший и заключительного двустишия. Кому обращён этот сонет, точно не известно.",
        `
### Оригинал

${sonnet}

### Перевод для этого приложения

${verse(`
Сравнить ли мне тебя с летним днём?
Ты прекраснее и мягче нравом.
Суровый ветер треплет нежные бутоны мая,
И срок аренды лета слишком краток.

Порой небесный глаз сияет слишком жарко,
И часто золотой его лик затуманен;
И всё прекрасное однажды красоту теряет —
По случаю или по ходу природы.

Но твоё вечное лето не увянет
И не утратит красоты, что тебе принадлежит,
И Смерть не похвалится, что ты бродишь в её тени,
Когда в вечных строках ты срастёшься со временем.

Пока дышат люди и видят глаза,
Жить будет это — и даст жизнь тебе.`)}

### Как читать

Стихотворение начинается как вежливый комплимент, а потом говорящий отвергает собственное сравнение: летний день недостаточно хорош! Он находит в нём четыре недостатка: ветер, краткость, жару, облака.

В девятой строке — поворот, на маленьком слове *но*. Отсюда речь уже не о погоде, а о времени. Последний довод неожидан: красоту спасает от смерти «это», то есть те самые строки, которые ты читаешь. Дерзкое обещание! Прошло четыре века, ты их читаешь — значит, пока оно выполняется.

Заметь слова из языка права и торговли: аренда, срок, владение. Красота похожа на имущество, взятое внаём. Только поэзия, говорит Шекспир, может сделать её собственностью навсегда.`,
        ["**сонет** — стихотворение из четырнадцати строк", "**аренда** — временное пользование за плату", "**лик** — лицо (торжественное слово)", "**бутон** — нераскрывшийся цветок", "**небесный глаз** — солнце"],
        ["О внешности человека в сонете почти ничего не сказано. Кто же в нём живёт: этот человек или поэт?", "Чем люди сегодня пытаются удержать мгновение? Получается ли это лучше, чем у стихов?"],
      ),
    },
    [
      q(
        t("In Shakespeare's Sonnet 18, what is wrong with a summer's day as a comparison?", "Շեքսպիրի 18-րդ սոնետում ինչո՞վ է թերի ամառվա օրվա համեմատությունը։", "Чем плохо сравнение с летним днём в 18-м сонете Шекспира?"),
        [t("Summer is short and changeable", "Ամառը կարճ է և փոփոխական", "Лето коротко и переменчиво"), t("Summer is always cold", "Ամառը միշտ ցուրտ է", "Лето всегда холодное"), t("Nobody likes summer", "Ամառը ոչ ոք չի սիրում", "Лето никто не любит")],
        0,
        t("Winds, heat and clouds spoil it, and it soon ends.", "Քամին, շոգն ու ամպերը փչացնում են այն, և շուտ էլ վերջանում է։", "Ветер, жара и облака портят его, и оно быстро кончается."),
      ),
      q(
        t("What will keep beauty alive according to Shakespeare's Sonnet 18?", "Ըստ Շեքսպիրի 18-րդ սոնետի՝ ի՞նչը կենդանի կպահի գեղեցկությունը։", "Что, по 18-му сонету Шекспира, сохранит красоту живой?"),
        [t("Good health", "Լավ առողջությունը", "Крепкое здоровье"), t("Warm weather", "Տաք եղանակը", "Тёплая погода"), t("A portrait", "Դիմանկարը", "Портрет"), t("The poem itself", "Հենց բանաստեղծությունը", "Сами эти стихи")],
        3,
        t("'So long lives this' means the lines we read.", "«Սա կապրի» խոսքը հենց կարդացվող տողերի մասին է։", "«Жить будет это» сказано о самих строках."),
      ),
      q(
        t("What changes at the word 'But' in Shakespeare's Sonnet 18?", "Ի՞նչ է փոխվում «բայց» բառից հետո Շեքսպիրի 18-րդ սոնետում։", "Что меняется после слова «но» в 18-м сонете Шекспира?"),
        [t("The poet begins to complain about the person", "Բանաստեղծն սկսում է դժգոհել մարդուց", "Поэт начинает жаловаться на адресата"), t("The poem moves from passing things to what is eternal", "Խոսքն անցողիկից անցնում է հավերժականին", "Речь переходит от преходящего к вечному"), t("Winter comes", "Գալիս է ձմեռը", "Наступает зима")],
        1,
        t("Eight lines describe what fades; the rest promises what does not.", "Ութ տողը խամրողի մասին է, մնացածը՝ չխամրողի։", "Восемь строк говорят о том, что вянет, остальные — о том, что не увянет."),
      ),
      match(
        t("Match the images of Shakespeare's Sonnet 18 with their meaning.", "Միացրո՛ւ Շեքսպիրի 18-րդ սոնետի պատկերներն ու իմաստը։", "Соедини образы 18-го сонета Шекспира с их значением."),
        [
          [t("the eye of heaven", "երկնքի աչքը", "небесный глаз"), t("the sun", "արևը", "солнце")],
          [t("summer's lease", "ամառվա վարձակալությունը", "аренда лета"), t("a short time given to us", "մեզ տրված կարճ ժամանակը", "краткий срок, данный нам")],
          [t("eternal lines", "հավերժ տողերը", "вечные строки"), t("poetry", "պոեզիան", "поэзия")],
        ],
      ),
    ],
    15,
  ),
  lesson(
    "wondrous-moment",
    ["I Remember a Wondrous Moment — Alexander Pushkin", "Հիշում եմ սքանչելի պահը — Ալեքսանդր Պուշկին", "Я помню чудное мгновенье — Александр Пушкин"],
    {
      en: ["Follow the three times of the poem: meeting, loss, return", "See how repetition changes its meaning"],
      hy: ["Հետևել բանաստեղծության երեք ժամանակներին՝ հանդիպում, կորուստ, վերադարձ", "Տեսնել, թե ինչպես է կրկնությունը նոր իմաստ ստանում"],
      ru: ["Проследить три времени стихотворения: встреча, утрата, возвращение", "Увидеть, как повтор получает новый смысл"],
    },
    {
      en: en(
        "Alexander Pushkin (1799–1837) wrote this poem in 1825, during his exile on the family estate of Mikhailovskoye. It is addressed to Anna Kern, whom he had met in St Petersburg in 1819 and saw again that summer. Mikhail Glinka later set it to music.",
        `
### The beginning in Russian

${momentShort}

### Translation for this app

${verse(`
I remember a wondrous moment:
Before me you appeared,
Like a vision, there and gone,
Like the spirit of pure beauty.

In the weariness of hopeless sorrow,
In the worries of a noisy, busy world,
Long did your gentle voice still sound to me,
And I dreamed of your dear features.

Years went by. The storms' rebellious gust
Scattered the dreams of old,
And I forgot your gentle voice,
Your heavenly features.

In a far corner, in the dark of confinement,
My days dragged quietly on
Without a god, without inspiration,
Without tears, without life, without love.

Then came awakening to my soul:
And here again you have appeared,
Like a vision, there and gone,
Like the spirit of pure beauty.

And the heart beats in rapture,
And for it have risen again
Both the god and inspiration,
And life, and tears, and love.`)}

### How to read it

Six stanzas, and three times in them. The first two are the meeting and its echo. The next two are forgetting. The last two are the return. Between them stand very short sentences, such as *Years went by*, and whole years pass in two words.

Look at the fourth and the last stanzas. In one there is a list of losses, each with the word 'without'; in the other the same list comes back, each with the word 'and'. Nothing new has been added. Everything that was dead has simply come to life, and tears are among the gifts, because a person who cannot weep is not fully alive either.

Notice also what we are *not* told: the colour of her eyes, her dress, a single word she said. The poem is less a portrait of a woman than a portrait of a soul that wakes.`,
        ["**wondrous** — wonderful, like a miracle", "**vision** — something seen as in a dream", "**confinement** — being locked up, exile", "**rapture** — very strong joy", "**inspiration** — the state in which a person creates easily"],
        ["Why are tears counted among the things that return with happiness?", "Was there a moment you forgot and which came back to you? What brought it back?"],
      ),
      hy: hy(
        "Ալեքսանդր Պուշկինը (1799–1837) այս բանաստեղծությունը գրել է 1825 թվականին՝ Միխայլովսկոյեի կալվածքում աքսորի մեջ։ Այն ուղղված է Աննա Կեռնին, որին հանդիպել էր Պետերբուրգում 1819-ին և նորից տեսել այդ ամառ։ Հետագայում Միխայիլ Գլինկան դրա հիման վրա ռոմանս է գրել։",
        `
### Սկիզբը ռուսերեն

${momentShort}

### Թարգմանություն այս հավելվածի համար

${verse(`
Հիշում եմ սքանչելի պահը.
Իմ առաջ հայտնվեցիր դու՝
Ինչպես վաղանցուկ մի տեսիլք,
Ինչպես հանճարը ջինջ գեղեցկության։

Անհույս թախծի տանջանքներում,
Աղմկոտ կյանքի տագնապներում
Դեռ երկար հնչում էր ինձ քնքուշ ձայնդ,
Եվ երազում տեսնում էի դեմքդ սիրելի։

Տարիներ անցան։ Ըմբոստ փոթորիկն
Հին երազները ցրեց,
Եվ մոռացա քո քնքուշ ձայնը,
Քո երկնային դիմագծերը։

Խուլ անկյունում, բանտարկության մութում
Լուռ ձգվում էին օրերս՝
Առանց աստվածության, առանց ներշնչանքի,
Առանց արցունքի, առանց կյանքի, առանց սիրո։

Հոգուս համար եկավ զարթոնքը.
Եվ ահա նորից հայտնվեցիր դու՝
Ինչպես վաղանցուկ մի տեսիլք,
Ինչպես հանճարը ջինջ գեղեցկության։

Եվ սիրտը բաբախում է հիացմունքով,
Եվ նրա համար հարություն առան նորից
Ե՛վ աստվածություն, և՛ ներշնչանք,
Ե՛վ կյանք, և՛ արցունք, և՛ սեր։`)}

### Ինչպես կարդալ

Վեց քառատող է, և դրանց մեջ՝ երեք ժամանակ։ Առաջին երկուսը հանդիպումն ու նրա արձագանքն են։ Հաջորդ երկուսը՝ մոռացումը։ Վերջին երկուսը՝ վերադարձը։ Մեջտեղում շատ կարճ նախադասություն կա՝ *Տարիներ անցան*, և երկու բառի մեջ ամբողջ տարիներ են անցնում։

Համեմատի՛ր չորրորդ և վերջին տները։ Մեկում կորուստների ցանկն է, ամեն մեկի հետ՝ «առանց» բառը։ Մյուսում նույն ցանկը վերադառնում է, ամեն մեկի հետ՝ «և» բառը։ Նոր բան չի ավելացել։ Պարզապես մեռածը կենդանացել է։ Եվ արցունքն էլ պարգևների մեջ է, որովհետև ով չի կարողանում լալ, նույնպես լիովին կենդանի չէ։

Նկատի՛ր նաև, թե ինչ *չի* ասված. ո՛չ աչքերի գույնը, ո՛չ զգեստը, ո՛չ կնոջ որևէ խոսք։ Սա ոչ այնքան կնոջ դիմանկար է, որքան արթնացող հոգու դիմանկար։`,
        ["**վաղանցուկ** — արագ անցնող", "**տեսիլք** — երազի պես երևացող պատկեր", "**հանճար** — այստեղ՝ մարմնացում, ոգի", "**ներշնչանք** — վիճակ, երբ մարդը հեշտ ու ոգևորված ստեղծագործում է", "**ըմբոստ** — ապստամբ, անհնազանդ"],
        ["Ինչո՞ւ են արցունքները հիշվում այն բաների մեջ, որոնք վերադառնում են երջանկության հետ։", "Եղե՞լ է մի պահ, որ մոռացել էիր ու հանկարծ հիշել։ Ի՞նչն այն վերադարձրեց։"],
      ),
      ru: ru(
        "Александр Пушкин (1799–1837) написал это стихотворение в 1825 году, в ссылке в Михайловском. Оно обращено к Анне Керн: поэт познакомился с ней в Петербурге в 1819 году и снова увидел её тем летом. Позже Михаил Глинка написал на эти стихи романс.",
        `
${moment}

### Как читать

В шести строфах — три времени. Первые две — встреча и её отголосок. Следующие две — забвение. Последние две — возвращение. Между ними стоит совсем короткая фраза *Шли годы*, и в двух словах проходят целые годы.

Сравни четвёртую и последнюю строфы. В одной — список утрат, и при каждой слово «без». В другой тот же список возвращается, и при каждом слове стоит «и». Ничего нового не прибавилось: просто всё умершее ожило. И слёзы тоже среди даров, потому что тот, кто не может плакать, тоже не вполне жив.

Заметь и то, чего нам *не* сказали: ни цвета глаз, ни платья, ни единого её слова. Это не столько портрет женщины, сколько портрет души, которая просыпается.

Выражение «гений чистой красоты» встречалось раньше у Василия Жуковского. «Гений» здесь — не великий талант, а дух, воплощение.`,
        ["**мимолётный** — быстро проходящий", "**гений** — здесь: дух, воплощение", "**заточенье** — жизнь взаперти; здесь: ссылка", "**упоенье** — восторг", "**мятежный** — бунтующий, беспокойный"],
        ["Почему слёзы названы среди того, что возвращается вместе со счастьем?", "Было ли у тебя мгновение, которое ты забыл(а), а потом вдруг вспомнил(а)? Что его вернуло?"],
      ),
    },
    [
      q(
        t("In Pushkin's 'I Remember a Wondrous Moment', what were the poet's days like in exile?", "Պուշկինի «Հիշում եմ սքանչելի պահը» բանաստեղծության մեջ ինչպիսի՞ն էին բանաստեղծի օրերն աքսորում։", "Какими были дни поэта в ссылке в стихотворении Пушкина «Я помню чудное мгновенье»?"),
        [t("Full of noise and feasts", "Լի աղմուկով ու խնջույքներով", "Полными шума и пиров"), t("Full of new friends", "Լի նոր ընկերներով", "Полными новых друзей"), t("Empty, without feeling or inspiration", "Դատարկ՝ առանց զգացման ու ներշնչանքի", "Пустыми, без чувства и вдохновения"), t("Dangerous and quick", "Վտանգավոր և արագ", "Опасными и быстрыми")],
        2,
        t("The word 'without' is repeated five times there.", "Այնտեղ հինգ անգամ կրկնվում է «առանց» բառը։", "Слово «без» повторяется там пять раз."),
      ),
      q(
        t("What does the last stanza of Pushkin's 'I Remember a Wondrous Moment' show?", "Ի՞նչ է ցույց տալիս Պուշկինի «Հիշում եմ սքանչելի պահը» բանաստեղծության վերջին տունը։", "Что показывает последняя строфа «Я помню чудное мгновенье» Пушкина?"),
        [t("The soul gets back all that it had lost", "Հոգին վերագտնում է ամբողջ կորցրածը", "Душа возвращает всё, что утратила"), t("The poet says goodbye for ever", "Բանաստեղծը հավիտյան հրաժեշտ է տալիս", "Поэт прощается навсегда"), t("The poet is angry at the past", "Բանաստեղծը բարկացած է անցյալի վրա", "Поэт сердится на прошлое")],
        0,
        t("The list of losses returns with 'and' instead of 'without'.", "Կորուստների ցանկը վերադառնում է «և»-ով՝ «առանց»-ի փոխարեն։", "Список утрат возвращается с «и» вместо «без»."),
      ),
      q(
        t("What does the word 'genius' (spirit) mean in the line 'the genius of pure beauty' from Pushkin's 'I Remember a Wondrous Moment'?", "Ի՞նչ է նշանակում «հանճար» բառը Պուշկինի «Հիշում եմ սքանչելի պահը» բանաստեղծության «հանճարը ջինջ գեղեցկության» տողում։", "Что значит слово «гений» в строке «Как гений чистой красоты» у Пушкина?"),
        [t("A talented scientist", "Տաղանդավոր գիտնական", "Талантливый учёный"), t("The living image of beauty", "Գեղեցկության կենդանի մարմնացում", "Живое воплощение красоты"), t("A famous painter", "Հայտնի նկարիչ", "Знаменитый художник"), t("A clever pupil", "Խելացի աշակերտ", "Умный ученик")],
        1,
        t("In old poetic language a genius is a spirit that embodies something.", "Հին բանաստեղծական լեզվում հանճարը մի բան մարմնավորող ոգի է։", "В старом поэтическом языке гений — это дух, воплощающий что-либо."),
      ),
      gap(
        t("Complete the idea of Pushkin's 'I Remember a Wondrous Moment'.", "Լրացրո՛ւ Պուշկինի «Հիշում եմ սքանչելի պահը» բանաստեղծության միտքը։", "Дополни строки стихотворения Пушкина «Я помню чудное мгновенье»."),
        t("Without tears, without ___, without ___.", "Առանց արցունքի, առանց ___, առանց ___։", "Без слёз, без ___, без ___."),
        [t("life", "կյանքի", "жизни"), t("love", "սիրո", "любви")],
      ),
    ],
    15,
  ),
  lesson(
    "sayat-nova-song",
    ["In This World I Will Not Sigh — Sayat-Nova", "Աշխարհումըս ախ չիմ քաշի — Սայաթ-Նովա", "В этом мире не вздохну — Саят-Нова"],
    {
      en: ["Meet the greatest Armenian ashugh", "Understand how his comparisons work"],
      hy: ["Ծանոթանալ հայ մեծագույն աշուղին", "Հասկանալ, թե ինչպես են աշխատում նրա համեմատությունները"],
      ru: ["Познакомиться с величайшим армянским ашугом", "Понять, как устроены его сравнения"],
    },
    {
      en: en(
        "Sayat-Nova (Harutyun Sayatyan, 18th century, died 1795) was an ashugh, a poet who sang his own songs. He lived in Tiflis, sang at the court of the Georgian king Erekle II, and made songs in Armenian, Georgian and Azerbaijani. This song is in the Tiflis dialect of Armenian. Here are three of its five stanzas.",
        `
### The first stanza in Armenian

${nova}

### Translation for this app

${verse(`
In this world I will not sigh, so long as you are the soul to me;
A golden cup filled full with the water of life you are to me.
I shall sit, and you will cast a shade: a tent of gold brocade you are to me.
Learn my fault, and only then kill me: sultan and khan you are to me.

Your love has made me drunk. I am awake, my heart is asleep.
The world has had its fill of the world, my heart is hungry still for you.
Beloved, how am I to praise you? Nothing is left in the world to use.
A steed of fire that rose from the sea, a gazelle you are to me.

What would it be to speak with me one word, if you are Sayat-Nova's love?
Your light has taken the world; you are a shield to the face of the sun.
Clove, cardamom and cinnamon you are, rose, violet, water-mint,
Red flower of the field, a lily of the valley you are to me.`)}

### How to read it

Say the last words of the lines: *indz ama*, 'to me, for me'. In the original every fourth line, and all four lines of the first stanza, end with them. The song keeps coming home to the same place, as the bow returns to the string.

Between these returns the comparisons pour out: a cup, a tent, a sultan, a steed from the sea, spices, flowers. None of them is a description. You cannot draw the woman from this song. Each image says what she *does* to the singer: she quenches thirst, gives shade, judges, frightens, fills the air with scent.

And under the splendour stands a very simple request. After sultans, diamonds and fiery steeds, the singer asks for one small thing: *What would it be to speak with me one word?*

An ashugh put his own name into the last stanza, like a seal on a letter. So we know who is asking.`,
        ["**ashugh** — a folk poet and singer of the Caucasus and the Near East", "**brocade** — heavy cloth woven with gold or silver thread", "**khan** — a ruler", "**steed** — a noble horse", "**to quench** — to satisfy (thirst)"],
        ["'I am awake, my heart is asleep.' How do you understand this line?", "Make three comparisons of your own ending with the words 'you are to me': for a friend, for your home, for a book."],
      ),
      hy: hy(
        "Սայաթ-Նովան (Հարություն Սայադյան, 18-րդ դար, մահացել է 1795-ին) աշուղ էր՝ բանաստեղծ, որ երգում էր իր ստեղծած երգերը։ Ապրել է Թիֆլիսում, երգել վրաց Հերակլ Երկրորդ թագավորի արքունիքում և խաղեր հորինել հայերեն, վրացերեն ու ադրբեջաներեն։ Այս երգը Թիֆլիսի հայ բարբառով է։ Բերված է հինգ տնից երեքը՝ առաջինն ու չորրորդը նաև բնագրով։",
        `
### Բնագիրը (Թիֆլիսի բարբառ)

${nova}

${nova4}

### Այսօրվա հայերենով

${verse(`
Աշխարհում ախ չեմ քաշի, քանի դու ջան ես ինձ համար.
Անմահական ջրով լիքը ոսկե գավաթ ես ինձ համար.
Նստեմ՝ վրաս ստվեր կանես՝ ոսկեթել վրան ես ինձ համար.
Մեղքս իմացի՛ր, հետո՛ սպանիր՝ սուլթան ու խան ես ինձ համար։

Քո սերն ինձ հարբեցրեց. ես արթուն եմ, սիրտս է քնած.
Աշխարհն աշխարհից կշտացավ, իմ սիրտը քեզնից սոված մնաց.
Սիրելի՛ս, ինչո՞վ քեզ գովեմ՝ աշխարհում ոչինչ չմնաց.
Ծովից ելած հրեղեն ձի ու եղջերու ես ինձ համար։

Ի՞նչ կլինի, մեկ հետս խոսես, եթե Սայաթ-Նովայի յարն ես.
Շողքդ աշխարհը բռնել է, արեգակի դեմ դու վահան ես.
Բուրավետ հիլ, մեխակ, դարչին, վարդ, մանուշակ, սուսամբար ես,
Կարմրագույն դաշտի ծաղիկ, հովտաց շուշան ես ինձ համար։`)}

### Ինչպես կարդալ

Բարձրաձայն ասա՛ տողերի վերջին խոսքերը՝ *ինձ ամա*, այսինքն՝ «ինձ համար»։ Առաջին տան բոլոր չորս տողերը և մյուս տների վերջին տողերն այդպես են ավարտվում։ Երգն անընդհատ տուն է վերադառնում, ինչպես աղեղը՝ լարին։

Այդ վերադարձների արանքում հորդում են համեմատությունները՝ գավաթ, վրան, սուլթան, ծովից ելած ձի, համեմունքներ, ծաղիկներ։ Դրանք նկարագրություն չեն. այս երգով չես կարող նկարել կնոջը։ Ամեն պատկեր ասում է, թե ինչ է նա *անում* երգչի հետ՝ հագեցնում է ծարավը, ստվեր է տալիս, դատում, վախեցնում, օդը լցնում բույրով։

Իսկ այդ շքեղության տակ մի շատ պարզ խնդրանք կա։ Սուլթաններից ու հրեղեն ձիերից հետո երգիչը մի փոքր բան է ուզում. *Ի՞նչ կլինի, մեկ հետս խոսես*։

Աշուղն իր անունը դնում էր վերջին տան մեջ՝ ինչպես կնիքը նամակի վրա։ Այդպես մենք գիտենք, թե ով է խնդրողը։`,
        ["**փընջան** — գավաթ", "**շըվաք** — ստվեր", "**զարբաբ** — ոսկեթել կտոր", "**մաստ անել** — հարբեցնել", "**թարիփ** — գովք", "**ջեյրան** — եղջերուի նման նրբակազմ կենդանի"],
        ["«Ես արթուն եմ, սիրտս է քնած»։ Ինչպե՞ս ես հասկանում այս տողը։", "Հորինի՛ր երեք համեմատություն, որ ավարտվեն «ես ինձ համար» խոսքերով՝ ընկերոջդ, տանդ և մի գրքի մասին։"],
      ),
      ru: ru(
        "Саят-Нова (Арутюн Саядян, XVIII век, умер в 1795 году) был ашугом — поэтом, который пел собственные песни. Он жил в Тифлисе, пел при дворе грузинского царя Ираклия II и слагал песни на армянском, грузинском и азербайджанском. Эта песня — на тифлисском диалекте армянского. Здесь три её строфы из пяти.",
        `
### Первая строфа по-армянски

${nova}

### Перевод для этого приложения

${verse(`
В этом мире я не вздохну, покуда душа ты для меня;
Золотая чаша, полная бессмертной воды, ты для меня.
Сяду — ты накроешь тенью: златотканый шатёр ты для меня.
Узнай мою вину, потом убей: султан и хан ты для меня.

Любовь твоя меня опьянила: я бодрствую, сердце спит.
Мир уже насытился миром, а сердце тобой не сыто.
Любимая, чем тебя восхвалить? В мире ничего не осталось.
Огненный конь, вышедший из моря, и газель ты для меня.

Что стоит тебе раз со мной заговорить, если ты — любовь Саят-Новы?
Сиянье твоё объяло мир, ты щит перед ликом солнца.
Гвоздика, корица и кардамон, роза, фиалка и мята,
Красный полевой цветок, лилия долин ты для меня.`)}

### Как читать

Произнеси последние слова строк: *индз ама* — «для меня». В оригинале так кончаются все четыре строки первой строфы и последние строки остальных. Песня всё время возвращается домой, как смычок к струне.

А между возвращениями льются сравнения: чаша, шатёр, султан, конь из моря, пряности, цветы. Это не описание: нарисовать женщину по этой песне нельзя. Каждый образ говорит, что она *делает* с певцом: утоляет жажду, даёт тень, судит, пугает, наполняет воздух ароматом.

А под этой роскошью — совсем простая просьба. После султанов и огненных коней певец просит об одной малости: *Что стоит тебе раз со мной заговорить?*

Ашуг вставлял своё имя в последнюю строфу, как печать на письмо. Поэтому мы знаем, кто просит.`,
        ["**ашуг** — народный поэт и певец Кавказа и Ближнего Востока", "**златотканый** — вытканный золотой нитью", "**хан** — правитель", "**утолять** — удовлетворять (жажду)", "**бодрствовать** — не спать"],
        ["«Я бодрствую, сердце спит». Как ты понимаешь эту строку?", "Придумай три сравнения, которые кончаются словами «ты для меня»: о друге, о доме, о книге."],
      ),
    },
    [
      q(
        t("In Sayat-Nova's 'In This World I Will Not Sigh', what do the comparisons mostly tell us?", "Սայաթ-Նովայի «Աշխարհումըս ախ չիմ քաշի» երգում հիմնականում ի՞նչ են ասում համեմատությունները։", "О чём прежде всего говорят сравнения в песне Саят-Новы «В этом мире не вздохну»?"),
        [t("How tall the beloved is", "Ինչ հասակ ունի սիրելին", "Какого роста любимая"), t("What the beloved means to the singer", "Ինչ է նշանակում սիրելին երգչի համար", "Что значит любимая для певца"), t("How much spices cost", "Ինչ արժեն համեմունքները", "Сколько стоят пряности"), t("How the sultan lives", "Ինչպես է ապրում սուլթանը", "Как живёт султан")],
        1,
        t("Every image returns to the words 'to me'.", "Ամեն պատկեր վերադառնում է «ինձ համար» խոսքերին։", "Каждый образ возвращается к словам «для меня»."),
      ),
      q(
        t("What simple thing does the singer ask for at the end of Sayat-Nova's 'In This World I Will Not Sigh'?", "Ի՞նչ պարզ բան է խնդրում երգիչը Սայաթ-Նովայի «Աշխարհումըս ախ չիմ քաշի» երգի վերջում։", "О какой простой вещи просит певец в конце песни Саят-Новы «В этом мире не вздохну»?"),
        [t("Gold", "Ոսկի", "О золоте"), t("A horse", "Ձի", "О коне"), t("That she speak to him", "Որ սիրելին խոսի իր հետ", "Чтобы любимая с ним заговорила")],
        2,
        t("After all the splendid images comes a humble request.", "Բոլոր շքեղ պատկերներից հետո համեստ խնդրանք է հնչում։", "После всех пышных образов звучит скромная просьба."),
      ),
      q(
        t("Why does Sayat-Nova's name appear in the last stanza of his song 'In This World I Will Not Sigh'?", "Ինչո՞ւ է Սայաթ-Նովայի անունը հայտնվում «Աշխարհումըս ախ չիմ քաշի» երգի վերջին տան մեջ։", "Почему имя Саят-Новы звучит в последней строфе его песни «В этом мире не вздохну»?"),
        [t("Ashughs signed their songs this way", "Աշուղներն այդպես ստորագրում էին իրենց երգերը", "Ашуги так подписывали свои песни"), t("It is the name of the beloved", "Դա սիրելիի անունն է", "Это имя любимой"), t("It is the name of his city", "Դա նրա քաղաքի անունն է", "Это название его города"), t("A later printer added it by mistake", "Հետագայում տպագրիչը սխալմամբ է ավելացրել", "Его по ошибке добавил издатель")],
        0,
        t("The name inside the verse is like a seal on a letter.", "Անունը տողի մեջ նամակի կնիքի պես է։", "Имя внутри стиха — как печать на письме."),
      ),
      match(
        t("Match the image in Sayat-Nova's 'In This World I Will Not Sigh' with what the beloved does for him.", "Միացրո՛ւ Սայաթ-Նովայի «Աշխարհումըս ախ չիմ քաշի» երգի պատկերն ու դրա իմաստը։", "Соедини образ песни Саят-Новы «В этом мире не вздохну» с его смыслом."),
        [
          [t("a golden cup", "ոսկե գավաթ", "золотая чаша"), t("quenches his thirst", "հագեցնում է ծարավը", "утоляет жажду")],
          [t("a tent", "վրան", "шатёр"), t("gives shade", "ստվեր է տալիս", "даёт тень")],
          [t("sultan and khan", "սուլթան ու խան", "султан и хан"), t("has the power to judge", "դատելու իշխանություն ունի", "властна судить")],
        ],
      ),
    ],
    15,
  ),
];
