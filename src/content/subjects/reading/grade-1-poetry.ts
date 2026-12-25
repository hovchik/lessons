import { gap, lesson, match, order, q, t } from "../../types";
import { verse } from "./kit";

const stevenson = verse(`In winter I get up at night
And dress by yellow candle-light.
In summer, quite the other way,
I have to go to bed by day.

I have to go to bed and see
The birds still hopping on the tree,
Or hear the grown-up people's feet
Still going past me in the street.

And does it not seem hard to you,
When all the sky is clear and blue,
And I should like so much to play,
To have to go to bed by day?`);

const tumanyan = verse(`― Վա՜յ, մայրի՛կ ջան, տե՜ս,
Բակն ու դուռը լի
Ինչքա՜ն սպիտակ
Թիթեռ է գալի...
Էսքան շատ թիթեռ
Չեմ տեսել ես դեռ։

― Չէ՛, իմ անուշիկ,
Թիթեռներ չեն էտ.
Թիթեռներն անցան
Ծաղիկների հետ։
Էտ ձյունն է գալի,
Փաթիլն է ձյունի,
Որ կարծես սպիտակ
Թիթեռնիկ լինի։`);

const pushkin = verse(`Ель растёт перед дворцом,
А под ней хрустальный дом;
Белка там живёт ручная,
Да затейница какая!
Белка песенки поёт,
Да орешки всё грызёт,
А орешки не простые,
Всё скорлупки золотые,
Ядра — чистый изумруд;
Слуги белку стерегут...`);

export const poetry = [
  lesson(
    "bed-in-summer",
    ["Bed in Summer — Robert Louis Stevenson", "Ամռանը քնելու ժամը — Ռոբերտ Լուիս Սթիվենսոն", "Летом в кровать — Роберт Льюис Стивенсон"],
    {
      en: ["Read a poem aloud with its rhythm", "Understand what makes the child unhappy", "Find the words that rhyme"],
      hy: ["Բարձրաձայն կարդալ բանաստեղծություն", "Հասկանալ, թե ինչից է դժգոհ երեխան", "Համեմատել ձմռան և ամռան երեկոները"],
      ru: ["Прочитать стихотворение вслух", "Понять, чем недоволен ребёнок", "Сравнить зимний и летний вечер"],
    },
    {
      en: `Robert Louis Stevenson (1850–1894) was a Scottish writer. This poem is from his book for children, *A Child's Garden of Verses* (1885). These are his own words.

## The poem

${stevenson}

## What happens here

In winter the days are short. The child gets up while it is still dark and lights a candle, because there were no electric lamps in most houses then.

In summer the days are long. When the clock says it is bedtime, the sun is still shining. Birds are hopping, people are walking in the street, and only the child has to lie in bed. He does not cry or shout. He asks you a question: is it not hard?

Read the poem aloud two times. The first time, read slowly. The second time, make the last word of each line a little stronger: *night* and *light*, *way* and *day*. Can you hear that they sound alike? This is called a **rhyme**.

## Words to know

- **by candle-light** — with the light of a candle
- **quite the other way** — just the opposite
- **to hop** — to jump on two feet, like a bird
- **grown-up** — an adult

## Think about it

- Why is it light in the evening in summer?
- What do you hear from your bed before you fall asleep?`,
      hy: `Ռոբերտ Լուիս Սթիվենսոնը (1850–1894) շոտլանդացի գրող էր։ Այս բանաստեղծությունը նրա մանկական գրքից է, որը լույս է տեսել 1885 թվականին։ Հայերեն թարգմանությունն արված է այս հավելվածի համար, առանց հանգերի։

## Բանաստեղծությունը

${verse(`Ձմռանը ես վեր եմ կենում գիշերով
Ու հագնվում եմ մոմի դեղին լույսի տակ։
Ամռանն ամեն ինչ հակառակն է.
Ես պառկում եմ քնելու ցերեկով։

Պառկում եմ քնելու ու տեսնում,
Որ թռչունները դեռ ցատկոտում են ծառին,
Կամ լսում եմ՝ ինչպես են մեծերը
Դեռ քայլում փողոցով, իմ կողքով։

Մի՞թե քեզ էլ դժվար չի թվում,
Երբ ամբողջ երկինքը պարզ է ու կապույտ,
Ու ես այնքա՜ն եմ ուզում խաղալ,
Բայց պիտի քնեմ ցերեկով։`)}

## Ի՞նչ է կատարվում այստեղ

Ձմռանն օրերը կարճ են։ Երեխան արթնանում է, երբ դրսում դեռ մութ է, ու մոմ է վառում. այն ժամանակ տների մեծ մասում էլեկտրական լույս չկար։

Ամռանն օրերը երկար են։ Ժամացույցն ասում է՝ քնելու ժամն է, իսկ արևը դեռ փայլում է։ Թռչունները ցատկոտում են, մարդիկ քայլում են փողոցով, միայն երեխան պիտի պառկի։ Նա չի լալիս ու չի գոռում։ Նա հարց է տալիս քեզ. մի՞թե դա դժվար չէ։

Անգլերեն բնագրում տողերի վերջին բառերը նման են հնչում՝ *night* — *light*, *way* — *day*։ Դա կոչվում է **հանգ**։

Բանաստեղծությունը երկու անգամ կարդա՛ բարձրաձայն։ Վերջին տողերը կարդա՛ այնպես, ասես ընկերոջդ ես գանգատվում։

## Նոր բառեր

- **գիշերով** — երբ դեռ մութ է
- **հակառակը** — ուրիշ, շրջված ձևով
- **ցատկոտել** — մի քանի անգամ թռվռալ

## Մտածի՛ր

- Ինչո՞ւ է ամռանը երեկոյան լույս լինում։
- Դու ի՞նչ ձայներ ես լսում անկողնում, մինչև քունդ տանի։`,
      ru: `Роберт Льюис Стивенсон (1850–1894) был шотландским писателем. Это стихотворение из его детской книги, она вышла в 1885 году. Русский перевод сделан для этого приложения, без рифмы.

## Стихотворение

${verse(`Зимой я встаю ещё ночью
И одеваюсь при жёлтом свете свечи.
А летом всё наоборот:
Я должен ложиться спать днём.

Я должен ложиться и видеть,
Как птицы ещё скачут на дереве,
Или слышать, как взрослые люди
Всё идут мимо меня по улице.

Разве тебе это не кажется трудным:
Когда всё небо ясное и синее
И мне так хочется играть,
А надо ложиться спать днём?`)}

## Что здесь происходит

Зимой дни короткие. Ребёнок встаёт, когда за окном ещё темно, и зажигает свечу: тогда в большинстве домов не было электрических ламп.

Летом дни длинные. Часы говорят, что пора спать, а солнце ещё светит. Птицы скачут, люди идут по улице, и только ребёнок должен лежать в кровати. Он не плачет и не кричит. Он задаёт тебе вопрос: разве это не трудно?

В английском оригинале последние слова строчек звучат похоже: *night* — *light*, *way* — *day*. Это называется **рифма**.

Прочитай стихотворение вслух два раза. Последние строчки прочитай так, будто жалуешься другу.

## Новые слова

- **при свете свечи** — когда горит только свеча
- **наоборот** — совсем не так, а в обратную сторону
- **скакать** — прыгать, как птичка

## Подумай

- Почему летом вечером светло?
- Какие звуки ты слышишь в кровати, пока не уснёшь?`,
    },
    [
      q(
        t("In Stevenson's 'Bed in Summer', why does the child not want to go to bed?", "Սթիվենսոնի «Ամռանը քնելու ժամը» բանաստեղծության մեջ ինչո՞ւ երեխան չի ուզում քնել։", "Почему ребёнок в стихотворении Стивенсона «Летом в кровать» не хочет ложиться спать?"),
        [t("He is afraid of the dark", "Մթությունից վախենում է", "Он боится темноты"), t("It is still light and he wants to play", "Դեռ լույս է, ու նա ուզում է խաղալ", "Ещё светло, и он хочет играть"), t("His bed is too small", "Անկողինը փոքր է", "Кровать ему мала")],
        1,
        t("The sky is clear and blue, and he would like so much to play.", "Երկինքը պարզ է ու կապույտ, և նա շատ է ուզում խաղալ։", "Небо ясное и синее, и ему очень хочется играть."),
      ),
      q(
        t("In 'Bed in Summer', why does the child need a candle on winter mornings?", "«Ամռանը քնելու ժամը» բանաստեղծության մեջ ինչո՞ւ է երեխային ձմռան առավոտյան մոմ պետք։", "Зачем ребёнку зимним утром свеча в стихотворении «Летом в кровать»?"),
        [t("To warm his hands", "Ձեռքերը տաքացնելու համար", "Чтобы греть руки"), t("Because it is his birthday", "Որովհետև ծննդյան օրն է", "Потому что у него день рождения"), t("Because it is still dark when he gets up", "Որովհետև արթնանալիս դեռ մութ է", "Потому что, когда он встаёт, ещё темно")],
        2,
        t("Winter nights are long, so morning comes while it is dark.", "Ձմռան գիշերները երկար են, դրա համար էլ առավոտը մութ է։", "Зимние ночи длинные, поэтому утром ещё темно."),
      ),
      q(
        t("In 'Bed in Summer', who is still outside when the child is in bed?", "«Ամռանը քնելու ժամը» բանաստեղծության մեջ ովքե՞ր են դեռ դրսում, երբ երեխան անկողնում է։", "Кто ещё на улице, когда ребёнок уже в кровати, в стихотворении «Летом в кровать»?"),
        [t("Birds and grown-up people", "Թռչուններն ու մեծերը", "Птицы и взрослые"), t("Only the moon", "Միայն լուսինը", "Только луна"), t("Wolves and foxes", "Գայլերն ու աղվեսները", "Волки и лисы")],
        0,
        t("He sees the birds hopping and hears people's steps.", "Նա տեսնում է ցատկոտող թռչուններին ու լսում է մարդկանց քայլերը։", "Он видит, как скачут птицы, и слышит шаги людей."),
      ),
      match(
        t("Match the season in Stevenson's 'Bed in Summer' with what the child does.", "Միացրո՛ւ, թե ինչ է լինում Սթիվենսոնի «Ամռանը քնելու ժամը» բանաստեղծության մեջ։", "Соедини: что бывает в стихотворении Стивенсона «Летом в кровать»?"),
        [[t("Winter morning", "Ձմռան առավոտ", "Зимнее утро"), t("he dresses by candle-light", "հագնվում է մոմի լույսով", "он одевается при свече")], [t("Summer evening", "Ամռան երեկո", "Летний вечер"), t("he goes to bed while it is light", "պառկում է քնելու, երբ լույս է", "он ложится, когда светло")], [t("The street in summer", "Փողոցն ամռանը", "Улица летом"), t("grown-ups are still walking", "մեծերը դեռ քայլում են", "взрослые ещё гуляют")]],
        t("In winter the day is short, in summer it is long.", "Ձմռանն օրը կարճ է, ամռանը՝ երկար։", "Зимой день короткий, а летом длинный."),
      ),
    ],
    10,
  ),
  lesson(
    "the-first-snow",
    ["The First Snow — Hovhannes Tumanyan", "Առաջին ձյունը — Հովհաննես Թումանյան", "Первый снег — Ованес Туманян"],
    {
      en: ["Read a poem that is a conversation", "Find out what the child takes for butterflies", "Make a comparison of your own"],
      hy: ["Կարդալ բանաստեղծություն, որը զրույց է", "Հասկանալ, թե երեխան ինչն է թիթեռի տեղ դնում", "Հորինել սեփական համեմատություն"],
      ru: ["Прочитать стихотворение-разговор", "Понять, что ребёнок принял за бабочек", "Придумать своё сравнение"],
    },
    {
      en: `Hovhannes Tumanyan (1869–1923) is one of the best-loved Armenian poets. He wrote this poem for little children in 1907. The English translation was made for this app, without rhyme.

## The poem

${verse(`"Oh, Mummy dear, look!
The yard and the doorway are full!
So many white
Butterflies are coming down...
So many butterflies
I have never seen before."

"No, my sweet one,
Those are not butterflies.
The butterflies have gone
Together with the flowers.
That is snow coming down,
It is a flake of snow
That looks as if it were
A little white butterfly."`)}

## What happens here

A child is looking outside. Something white and light is flying, turning, coming down. What can it be? The child remembers summer and thinks: butterflies!

Mother does not laugh at the mistake. She calls the child "my sweet one" and explains: butterflies live when there are flowers. Now the flowers are gone, and this is snow. But then she says that a snowflake really does look like a little white butterfly. So the child was wrong and also a little bit right!

When we say that one thing is like another, we make a **comparison**. Poets love comparisons. So do children.

Read the poem with a friend: one of you is the child, the other is the mother.

## Words to know

- **flake** — one small, light piece of snow
- **doorway** — the place in front of the door
- **comparison** — when we say that one thing is like another

## Think about it

- Why did the child think of butterflies and not of birds or stones?
- What else does falling snow look like?`,
      hy: `Հովհաննես Թումանյանը (1869–1923) հայ ամենասիրված բանաստեղծներից է։ Այս բանաստեղծությունը նա գրել է փոքրիկների համար 1907 թվականին։ Սա նրա բնագիրն է։

## Բանաստեղծությունը

${tumanyan}

## Ի՞նչ է կատարվում այստեղ

Երեխան դուրս է նայում։ Մի սպիտակ, թեթև բան թռչում է, պտտվում, իջնում։ Ի՞նչ կարող է լինել։ Երեխան հիշում է ամառն ու մտածում. թիթեռնե՛ր են։

Մայրիկը նրա սխալի վրա չի ծիծաղում։ Նա երեխային «իմ անուշիկ» է ասում ու բացատրում. թիթեռները լինում են այն ժամանակ, երբ ծաղիկներ կան։ Հիմա ծաղիկներն անցել են, իսկ սա ձյուն է։ Բայց հետո մայրիկն ասում է, որ ձյան փաթիլն իսկապես նման է սպիտակ թիթեռնիկի։ Ուրեմն երեխան սխալվել էր, բայց մի քիչ էլ ճիշտ էր։

Երբ ասում ենք, որ մի բանը նման է մյուսին, մենք **համեմատում** ենք։ Բանաստեղծները շատ են սիրում համեմատել։ Երեխաներն էլ։

Թումանյանը գրել է այնպես, ինչպես խոսում են տանը. «էտ» նշանակում է «այդ», «գալի» նշանակում է «գալիս»։

Կարդա՛ ընկերոջդ հետ. մեկդ կլինի երեխան, մյուսդ՝ մայրիկը։

## Նոր բառեր

- **փաթիլ** — ձյան մի թեթև կտոր
- **անուշիկ** — քաղցրիկ, սիրելի
- **էսքան** — այսքան

## Մտածի՛ր

- Ինչո՞ւ երեխան հենց թիթեռ հիշեց և ոչ թե քար կամ թռչուն։
- Էլ ինչի՞ է նման թափվող ձյունը։`,
      ru: `Ованес Туманян (1869–1923) — один из самых любимых армянских поэтов. Это стихотворение он написал для малышей в 1907 году. Русский перевод сделан для этого приложения, без рифмы.

## Стихотворение

${verse(`— Ой, мамочка, смотри!
Весь двор и порог полны!
Сколько белых
Бабочек летит...
Столько бабочек
Я ещё не видел.

— Нет, мой сладкий,
Это не бабочки.
Бабочки ушли
Вместе с цветами.
Это снег идёт,
Это снежная хлопинка,
Она как будто
Белая бабочка.`)}

## Что здесь происходит

Ребёнок смотрит во двор. Что-то белое и лёгкое летает, кружится, опускается. Что это может быть? Ребёнок вспоминает лето и думает: бабочки!

Мама не смеётся над ошибкой. Она ласково объясняет: бабочки бывают, когда есть цветы. Цветы уже прошли, а это снег. Но потом она говорит, что снежинка и правда похожа на белую бабочку. Значит, ребёнок ошибся, но немножко был и прав!

Когда мы говорим, что одно похоже на другое, мы **сравниваем**. Поэты очень любят сравнения. И дети тоже.

Прочитай стихотворение с другом: один будет ребёнком, другой мамой.

## Новые слова

- **хлопья** — крупные лёгкие комочки снега
- **порог** — место у самой двери
- **сравнение** — когда говорят, что одно похоже на другое

## Подумай

- Почему ребёнок подумал о бабочках, а не о камнях или птицах?
- На что ещё похож падающий снег?`,
    },
    [
      q(
        t("In Tumanyan's 'The First Snow', what does the child take for white butterflies?", "Թումանյանի «Առաջին ձյունը» բանաստեղծության մեջ երեխան ի՞նչն է կարծում սպիտակ թիթեռներ։", "Что ребёнок принимает за белых бабочек в стихотворении Туманяна «Первый снег»?"),
        [t("Snowflakes", "Ձյան փաթիլները", "Снежинки"), t("Flowers", "Ծաղիկները", "Цветы"), t("Pieces of paper", "Թղթի կտորները", "Кусочки бумаги")],
        0,
        t("Snowflakes are white and light and turn in the air like butterflies.", "Փաթիլները սպիտակ են, թեթև ու թիթեռների պես պտտվում են օդում։", "Снежинки белые, лёгкие и кружатся в воздухе, как бабочки."),
      ),
      q(
        t("In 'The First Snow', how does the mother explain that these are not butterflies?", "«Առաջին ձյունը» բանաստեղծության մեջ մայրիկն ինչպե՞ս է բացատրում, որ դրանք թիթեռներ չեն։", "Как мама в стихотворении «Первый снег» объясняет, что это не бабочки?"),
        [t("Butterflies are never white", "Թիթեռները սպիտակ չեն լինում", "Бабочки не бывают белыми"), t("Butterflies sleep in the day", "Թիթեռները ցերեկը քնում են", "Бабочки днём спят"), t("Butterflies have gone together with the flowers", "Թիթեռներն անցել են ծաղիկների հետ", "Бабочки ушли вместе с цветами")],
        2,
        t("When the flowers are gone, butterflies are gone too.", "Երբ ծաղիկները վերջանում են, թիթեռներն էլ չեն լինում։", "Когда нет цветов, нет и бабочек."),
      ),
      q(
        t("How does the mother speak to the child in Tumanyan's 'The First Snow'?", "Ինչպե՞ս է մայրիկը խոսում երեխայի հետ Թումանյանի «Առաջին ձյունը» բանաստեղծության մեջ։", "Как мама говорит с ребёнком в стихотворении Туманяна «Первый снег»?"),
        [t("Angrily", "Բարկացած", "Сердито"), t("Gently", "Մեղմ ու քնքուշ", "Ласково"), t("She does not answer", "Չի պատասխանում", "Она не отвечает")],
        1,
        t("She calls the child 'my sweet one' and explains everything.", "Նա «իմ անուշիկ» է ասում ու ամեն ինչ բացատրում է։", "Она называет его «мой сладкий» и всё объясняет."),
      ),
      gap(
        t("Fill in the words about Tumanyan's 'The First Snow'.", "Լրացրո՛ւ բառերը Թումանյանի «Առաջին ձյունը» բանաստեղծության մասին։", "Вставь слова о стихотворении Туманяна «Первый снег»."),
        t("The child sees ___ and thinks of a white ___.", "Երեխան տեսնում է ___ ու հիշում է սպիտակ ___։", "Ребёнок видит ___ и думает о белой ___."),
        [t("snow|snowflakes|the snow", "ձյուն|ձյունը|փաթիլներ", "снег|снежинки"), t("butterfly", "թիթեռ|թիթեռնիկ|թիթեռներ|թիթեռի|թիթեռին", "бабочке")],
        t("Snow is compared with butterflies.", "Ձյունը համեմատված է թիթեռների հետ։", "Снег сравнивается с бабочками."),
      ),
    ],
    10,
  ),
  lesson(
    "the-squirrel-of-tsar-saltan",
    ["The Squirrel, from The Tale of Tsar Saltan — Alexander Pushkin", "Սկյուռիկը («Հեքիաթ Սալթան թագավորի մասին») — Ալեքսանդր Պուշկին", "Белка из «Сказки о царе Салтане» — Александр Пушкин"],
    {
      en: ["Meet a magic squirrel from a famous tale in verse", "Tell real things from magic ones", "Draw the crystal house from the description"],
      hy: ["Ծանոթանալ հայտնի չափածո հեքիաթի կախարդական սկյուռիկին", "Տարբերել իրականը կախարդականից", "Նկարել բյուրեղապակյա տնակը նկարագրությամբ"],
      ru: ["Познакомиться с волшебной белкой из знаменитой сказки в стихах", "Отличить настоящее от волшебного", "Нарисовать хрустальный домик по описанию"],
    },
    {
      en: `Alexander Pushkin (1799–1837) was a great Russian poet. He wrote *The Tale of Tsar Saltan* in 1831, all of it in verse. Here is a small piece about a squirrel. The English translation was made for this app, without rhyme.

## The poem

${verse(`A fir tree grows before the palace,
And under it stands a crystal house.
A tame squirrel lives there,
And what a clever one she is!
The squirrel sings little songs
And keeps on cracking nuts,
And the nuts are not simple ones:
All their shells are gold,
The kernels are pure emerald.
Servants guard the squirrel.`)}

## Where the squirrel lives

In the tale young Prince Gvidon rules an island. He has a friend, a white swan who can do magic. One day the prince hears about a wonderful squirrel and wishes for one like her. He comes home, and there she sits under a tall fir tree in his own yard, cracking a golden nut!

The prince is glad. He has a house of crystal built for her and sets a guard in front of it. Merchants who come by ship tell everybody about the wonder.

What is real here? Squirrels do love nuts, and they do live in trees. What is magic? The songs, the golden shells and the green stones inside. Pushkin took a small forest animal we all know and added a little magic, and now nobody can forget her.

## Words to know

- **tame** — not wild, not afraid of people
- **crystal** — very clear, shining glass
- **shell** — the hard outside of a nut
- **kernel** — the inside of a nut
- **emerald** — a precious green stone

## Think about it

- Why does the squirrel need guards?
- What would your magic animal be able to do?`,
      hy: `Ալեքսանդր Պուշկինը (1799–1837) ռուս մեծ բանաստեղծ էր։ «Հեքիաթ Սալթան թագավորի մասին» գործը նա գրել է 1831 թվականին, ամբողջը՝ չափածո։ Ահա մի փոքրիկ հատված սկյուռիկի մասին։ Հայերեն թարգմանությունն արված է այս հավելվածի համար, առանց հանգերի։

## Բանաստեղծությունը

${verse(`Պալատի առաջ եղևնի է աճում,
Իսկ տակը բյուրեղապակյա տնակ կա։
Այնտեղ ընտելացած սկյուռիկ է ապրում,
Եվ ի՜նչ հնարամիտն է նա։
Սկյուռիկը երգեր է երգում
Ու շարունակ ընկույզ է կրծում։
Իսկ ընկույզները հասարակ չեն.
Կճեպները բոլորը ոսկի են,
Միջուկները՝ մաքուր զմրուխտ։
Ծառաները հսկում են սկյուռիկին։`)}

## Որտե՞ղ է ապրում սկյուռիկը

Հեքիաթում պատանի իշխան Գվիդոնը մի կղզու տեր է։ Նա բարեկամ ունի՝ մի սպիտակ կարապ, որը կախարդանք գիտի։ Մի օր իշխանը լսում է հրաշք սկյուռիկի մասին ու երազում է այդպիսի սկյուռիկ ունենալ։ Գալիս է տուն ու տեսնում. իր բակում, բարձր եղևնու տակ նստած է սկյուռիկն ու ոսկե ընկույզ է կրծում։

Իշխանն ուրախանում է։ Նրա համար բյուրեղապակյա տուն է կառուցել տալիս ու պահակ է կանգնեցնում։ Նավերով եկող վաճառականներն այդ հրաշքի մասին պատմում են բոլորին։

Ի՞նչն է այստեղ իրական։ Սկյուռիկներն իսկապես ընկույզ են սիրում ու ծառերի վրա են ապրում։ Ի՞նչն է կախարդական։ Երգերը, ոսկե կճեպներն ու միջի կանաչ քարերը։ Պուշկինը վերցրել է անտառի փոքրիկ կենդանուն, որին բոլորս գիտենք, ավելացրել է մի քիչ կախարդանք, ու հիմա նրան մոռանալ չի լինում։

## Նոր բառեր

- **ընտելացած** — վայրի չէ, մարդուց չի վախենում
- **բյուրեղապակի** — շատ թափանցիկ, փայլուն ապակի
- **կճեպ** — ընկույզի կոշտ կեղևը
- **զմրուխտ** — կանաչ թանկարժեք քար

## Մտածի՛ր

- Ինչո՞ւ է սկյուռիկին պահակ պետք։
- Քո կախարդական կենդանին ի՞նչ կկարողանար անել։`,
      ru: `Александр Пушкин (1799–1837) — великий русский поэт. «Сказку о царе Салтане» он написал в 1831 году, всю целиком в стихах. Вот маленький отрывок о белке. Это слова самого Пушкина.

## Стихотворение

${pushkin}

## Где живёт белка

В сказке молодой князь Гвидон правит островом. У него есть друг, белая лебедь, которая умеет колдовать. Однажды князь слышит о чудесной белке и мечтает о такой же. Приходит он домой и видит: у него во дворе, под высокой ёлкой, сидит белка и грызёт золотой орешек!

Князь рад. Он велит построить для белки хрустальный дом и ставит к нему караул. А купцы, которые приплывают на кораблях, рассказывают об этом чуде всем.

Что здесь настоящее? Белки и правда любят орехи и живут на деревьях. А что волшебное? Песенки, золотые скорлупки и зелёные камни внутри. Пушкин взял маленького лесного зверька, которого мы все знаем, добавил немного волшебства, и теперь его не забыть.

## Новые слова

- **ручная** — не дикая, не боится людей
- **затейница** — та, что придумывает весёлое и забавное
- **хрустальный** — из очень прозрачного блестящего стекла
- **ядро** — серединка ореха
- **изумруд** — драгоценный зелёный камень

## Подумай

- Зачем белке нужна охрана?
- Что умел бы делать твой волшебный зверёк?`,
    },
    [
      q(
        t("In Pushkin's 'Tale of Tsar Saltan', what is unusual about the squirrel's nuts?", "Պուշկինի «Հեքիաթ Սալթան թագավորի մասին» գործում ինչո՞վ են արտասովոր սկյուռիկի ընկույզները։", "Чем необычны орешки белки в «Сказке о царе Салтане» Пушкина?"),
        [t("They are as big as apples", "Խնձորի չափ են", "Они большие, как яблоки"), t("They have golden shells and emeralds inside", "Կճեպները ոսկի են, իսկ միջուկը՝ զմրուխտ", "У них золотые скорлупки, а внутри изумруд"), t("They can fly", "Թռչել գիտեն", "Они умеют летать")],
        1,
        t("Pushkin says that the nuts are not simple ones.", "Պուշկինն ասում է, որ այդ ընկույզները հասարակ չեն։", "Пушкин говорит, что орешки не простые."),
      ),
      q(
        t("In 'The Tale of Tsar Saltan' the squirrel is 'tame'. What does 'tame' mean?", "«Հեքիաթ Սալթան թագավորի մասին» գործում սկյուռիկն «ընտելացած» է։ Ի՞նչ է դա նշանակում։", "В «Сказке о царе Салтане» белка «ручная». Что это значит?"),
        [t("It is not afraid of people", "Մարդուց չի վախենում", "Она не боится людей"), t("It is very hungry", "Շատ սոված է", "Она очень голодная"), t("It is made of glass", "Ապակուց է", "Она сделана из стекла")],
        0,
        t("A tame animal is used to people and lives near them.", "Ընտելացած կենդանին վարժվել է մարդկանց ու ապրում է նրանց մոտ։", "Ручной зверь привык к людям и живёт рядом с ними."),
      ),
      q(
        t("Which of these about Pushkin's squirrel is true of real squirrels too?", "Պուշկինի սկյուռիկի մասին ասվածներից ո՞րն է ճիշտ նաև իսկական սկյուռիկների համար։", "Что из сказанного о белке Пушкина верно и для настоящих белок?"),
        [t("It sings songs", "Երգեր է երգում", "Поёт песенки"), t("It lives in a crystal house", "Ապրում է բյուրեղապակյա տանը", "Живёт в хрустальном доме"), t("It likes to crack nuts", "Սիրում է ընկույզ կրծել", "Любит грызть орешки")],
        2,
        t("Real squirrels do eat nuts; the rest is magic.", "Իսկական սկյուռիկներն էլ են ընկույզ ուտում, մնացածը կախարդանք է։", "Настоящие белки едят орехи, а остальное волшебство."),
      ),
      order(
        t("Put what happens with the squirrel in 'The Tale of Tsar Saltan' in order.", "Դասավորի՛ր, թե ինչ է լինում սկյուռիկի հետ «Հեքիաթ Սալթան թագավորի մասին» գործում։", "Расставь по порядку, что было с белкой в «Сказке о царе Салтане»."),
        [t("The prince hears about a wonderful squirrel", "Իշխանը լսում է հրաշք սկյուռիկի մասին", "Князь слышит о чудесной белке"), t("He finds the squirrel in his own yard", "Նա սկյուռիկին գտնում է իր բակում", "Он находит белку у себя во дворе"), t("He has a crystal house built for her", "Բյուրեղապակյա տուն է կառուցել տալիս", "Он велит построить ей хрустальный дом"), t("Merchants tell about the wonder", "Վաճառականները պատմում են հրաշքի մասին", "Купцы рассказывают о чуде")],
        t("First comes the wish, then the wonder, and then everyone hears of it.", "Նախ ցանկությունն է, հետո՝ հրաշքը, հետո այդ մասին բոլորն են իմանում։", "Сначала желание, потом чудо, а потом о нём узнают все."),
      ),
    ],
    12,
  ),
];
