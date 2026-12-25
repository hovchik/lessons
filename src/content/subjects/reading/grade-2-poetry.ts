import { gap, lesson, match, order, q, t } from "../../types";
import { verse } from "./kit";

const tumanyan = verse(`Ժամանակով Կատուն ճոն էր,
Շունն էլ գըլխին գըդակ չուներ,
Միայն, գիտեմ ոչ՝ որդիանց որդի,
Ճանկել էր մի գառան մորթի։
Եկավ մի օր, ձմեռվան մըտին,
Կատվի կուշտը տարավ մորթին։
— Բար’ աջողում, ուստա Փիսո,
Գլուխըս մըրսեց, ի սեր Աստծո,
Ա՛ռ էս մորթին ու ինձ համար
Մի գդակ կարի գըլխիս հարմար։`);

const tumanyanEnd = verse(`Էն օրվանից մինչև օրս էլ
Շունն էս բանը չի մոռացել,
Մըտքում հըլա դեռ պահում ա,
Որտեղ Կատվին պատահում ա,
Վեր ա թըռչում, վըրա վազում,
Իրեն մորթին ետ ա ուզում։`);

const rossetti = verse(`Who has seen the wind?
Neither I nor you:
But when the leaves hang trembling
The wind is passing thro’.

Who has seen the wind?
Neither you nor I:
But when the trees bow down their heads
The wind is passing by.`);

const pushkin = verse(`Зима!.. Крестьянин, торжествуя,
На дровнях обновляет путь;
Его лошадка, снег почуя,
Плетётся рысью как-нибудь;
Бразды пушистые взрывая,
Летит кибитка удалая;
Ямщик сидит на облучке
В тулупе, в красном кушаке.
Вот бегает дворовый мальчик,
В салазки жучку посадив,
Себя в коня преобразив;
Шалун уж заморозил пальчик:
Ему и больно и смешно,
А мать грозит ему в окно...`);

export const poetry = [
  lesson(
    "the-dog-and-the-cat",
    ["The Dog and the Cat (excerpt) — Hovhannes Tumanyan", "Շունն ու կատուն (հատված) — Հովհաննես Թումանյան", "Пёс и кот (отрывок) — Ованес Туманян"],
    {
      en: ["Read parts of a funny tale in verse", "Find out why dogs chase cats, as the poet jokes", "Talk about keeping your word"],
      hy: ["Կարդալ զվարճալի չափածո պատմության հատվածներ", "Իմանալ, թե բանաստեղծի կատակով ինչու է շունը վազում կատվի հետևից", "Խոսել խոստումը պահելու մասին"],
      ru: ["Прочитать отрывки весёлой истории в стихах", "Узнать, почему собаки гоняются за кошками (в шутку поэта)", "Поговорить о том, как важно держать слово"],
    },
    {
      en: `Hovhannes Tumanyan (1869–1923) was a great Armenian poet. He wrote this ballad in 1886, when he was only seventeen. Here you have its beginning and a part of its ending, translated for this app without rhyme. The middle is retold.

## How it begins

${verse(`Once upon a time the Cat was a hatter,
And the Dog had no hat on his head.
But, I don't know from where,
He had got hold of a lambskin.
One day, when winter was coming in,
He took the skin to the Cat.
"Good luck to your work, Master Cat!
My head is cold. For heaven's sake,
Take this skin and sew for me
A hat that fits my head."`)}

## What happens next

"With pleasure, Uncle Dog!" says the Cat. "It is only a hat, not a fur coat. Come on Friday. And do not speak of money, we are friends!"

On Friday the Dog comes. The hat is not ready. The Cat comes out in a fur coat and grumbles: "Can't you wait? I have only just wetted the skin!"

The Dog comes again, and again there is no hat. They quarrel and call each other bad names, and at last the matter goes to the judge. But the Cat packs up one night and disappears, and the lambskin disappears too.

## How it ends

${verse(`From that day until today
The Dog has not forgotten this.
He still keeps it in his mind,
And wherever he meets the Cat,
He jumps up, he runs at him,
He wants his lambskin back.`)}

And the Cat? He turns round and hisses, as if to say: "I have only just wetted the skin!"

## Words to know

- **hatter** — a person who makes hats
- **lambskin** — the skin of a young sheep with its wool
- **ballad** — a story told in verse
- **to hiss** — to make a long "sss" sound

## Think about it

- When should the Cat have told the truth to the Dog?
- Think of your own joking answer: why do cats not like water?`,
      hy: `Հովհաննես Թումանյանը (1869–1923) հայ մեծ բանաստեղծ էր։ Այս բալլադը նա գրել է 1886 թվականին, երբ ընդամենը տասնյոթ տարեկան էր։ Այստեղ բնագրից բերված են սկիզբն ու վերջի մի մասը, իսկ մեջտեղը վերապատմված է։

## Ինչպես է սկսվում

${tumanyan}

## Ի՞նչ է լինում հետո

Կատուն սիրով համաձայնում է։ Մի գդակ է, մուշտակ հո չէ՛։ Թող շունը գա ուրբաթ օրը։ Փողի մասին էլ չարժե խոսել, չէ՞ որ բարեկամ են։

Ուրբաթ օրը շունը գալիս է։ Գդակը պատրաստ չէ։ Կատուն դուրս է գալիս մուշտակը հագին ու փնթփնթում. ի՞նչ ես շտապում, մորթին նոր եմ ջրել, որ կարեմ։

Շունը նորից է գալիս, նորից գդակ չկա։ Նրանք վիճում են, իրար վատ խոսքեր ասում, և վերջապես բանը հասնում է դատավորին։ Բայց մի գիշեր կատուն գլուխն առնում է ու կորչում, մորթին էլ՝ հետը։

## Ինչպես է վերջանում

${tumanyanEnd}

Իսկ կատո՞ւն։ Հետ է դառնում ու փշշացնում, ասես ուզում է ասել. «Մորթին նոր եմ ջրել»։

Թումանյանն այստեղ գրել է Լոռու բարբառի գույներով. «ա» նշանակում է «է», «հըլա» նշանակում է «դեռ»։

## Նոր բառեր

- **ճոն** — գլխարկ կարող վարպետ
- **գդակ** — մորթե գլխարկ
- **ուստա** — վարպետ
- **կուշտը** — մոտը, կողքը
- **բալլադ** — չափածո պատմություն

## Մտածի՛ր

- Ե՞րբ պիտի կատուն ճիշտն ասեր շանը։
- Հորինի՛ր քո կատակը. ինչո՞ւ կատուները ջուր չեն սիրում։`,
      ru: `Ованес Туманян (1869–1923) — великий армянский поэт. Эту балладу он написал в 1886 году, когда ему было всего семнадцать лет. Здесь её начало и часть конца в переводе, сделанном для этого приложения, без рифмы. Середина дана в пересказе.

## Как всё начинается

${verse(`Когда-то Кот был шапочником,
А у Пса на голове шапки не было.
Только вот, не знаю уж откуда,
Раздобыл он овчинку ягнёнка.
Пришёл он однажды, в начале зимы,
И принёс овчинку Коту.
— Удачи в работе, мастер Кот!
Голова у меня замёрзла. Ради бога,
Возьми эту овчинку и сшей мне
Шапку, чтобы пришлась по голове.`)}

## Что было дальше

— С радостью, дядюшка Пёс! — говорит Кот. — Это же шапка, а не шуба. Приходи в пятницу. А о деньгах и не говори, мы ведь друзья!

В пятницу Пёс приходит. Шапка не готова. Кот выходит в шубе и ворчит: «Куда ты торопишься? Я только-только шкурку намочил!»

Пёс приходит снова, и снова шапки нет. Они ссорятся, обзывают друг друга, и наконец дело доходит до судьи. Но однажды ночью Кот собрался и исчез, а с ним пропала и овчинка.

## Как всё кончается

${verse(`С того дня и до сих пор
Пёс об этом не забыл.
Всё ещё держит в уме,
И где только встретит Кота,
Вскакивает, бежит на него,
Требует назад свою овчинку.`)}

А Кот? Он оборачивается и шипит, будто хочет сказать: «Я только-только шкурку намочил!»

## Новые слова

- **шапочник** — мастер, который шьёт шапки
- **овчинка** — шкурка овцы или ягнёнка с шерстью
- **баллада** — история, рассказанная стихами
- **ворчать** — недовольно бормотать

## Подумай

- Когда Коту надо было сказать Псу правду?
- Придумай свою шутку: почему кошки не любят воду?`,
    },
    [
      q(
        t("In Tumanyan's 'The Dog and the Cat', why does the Dog go to the Cat?", "Թումանյանի «Շունն ու կատուն» բալլադում ինչո՞ւ է շունը գնում կատվի մոտ։", "Зачем Пёс идёт к Коту в балладе Туманяна «Пёс и кот»?"),
        [t("To ask him to sew a hat", "Որ խնդրի գդակ կարել", "Попросить сшить шапку"), t("To sell him a coat", "Որ մուշտակ վաճառի", "Продать ему шубу"), t("To play with him", "Որ խաղա նրա հետ", "Поиграть с ним")],
        0,
        t("Winter is coming and the Dog's head is cold.", "Ձմեռ է գալիս, և շան գլուխը մրսում է։", "Наступает зима, и у Пса мёрзнет голова."),
      ),
      q(
        t("In Tumanyan's 'The Dog and the Cat', what does the Cat do wrong?", "Թումանյանի «Շունն ու կատուն» բալլադում ո՞րն է կատվի սխալը։", "Что Кот делает неправильно в балладе Туманяна «Пёс и кот»?"),
        [t("He sews a hat that is too small", "Շատ փոքր գդակ է կարում", "Шьёт слишком маленькую шапку"), t("He promises, does not keep his word and disappears with the skin", "Խոստանում է, խոսքը չի պահում ու կորչում մորթու հետ", "Обещает, не держит слово и исчезает с овчинкой"), t("He asks for too much money", "Շատ փող է ուզում", "Просит слишком много денег")],
        1,
        t("The Dog comes again and again, but the hat is never ready.", "Շունը նորից ու նորից է գալիս, բայց գդակն այդպես էլ պատրաստ չի լինում։", "Пёс приходит снова и снова, а шапка так и не готова."),
      ),
      q(
        t("What does Tumanyan's 'The Dog and the Cat' explain in a joking way?", "Ի՞նչ է կատակով բացատրում Թումանյանի «Շունն ու կատուն» բալլադը։", "Что в шутку объясняет баллада Туманяна «Пёс и кот»?"),
        [t("Why winter is cold", "Ինչու է ձմեռը ցուրտ", "Почему зимой холодно"), t("How hats are washed", "Ինչպես են գդակ լվանում", "Как стирают шапки"), t("Why dogs run after cats", "Ինչու են շները վազում կատուների հետևից", "Почему собаки гоняются за кошками")],
        2,
        t("The Dog still wants his lambskin back.", "Շունը մինչև հիմա իր մորթին է հետ ուզում։", "Пёс до сих пор требует назад свою овчинку."),
      ),
      order(
        t("Put the events of Tumanyan's 'The Dog and the Cat' in order.", "Դասավորի՛ր Թումանյանի «Շունն ու կատուն» բալլադի դեպքերը։", "Расставь по порядку события баллады Туманяна «Пёс и кот»."),
        [t("The Dog brings a lambskin", "Շունը մորթի է բերում", "Пёс приносит овчинку"), t("The Cat promises a hat for Friday", "Կատուն խոստանում է գդակը ուրբաթ օրը", "Кот обещает шапку к пятнице"), t("They quarrel", "Նրանք վիճում են", "Они ссорятся"), t("The Cat disappears at night", "Կատուն գիշերով կորչում է", "Кот ночью исчезает")],
        t("One broken promise grows into a long quarrel.", "Չպահված մի խոստումը երկար վեճ է դառնում։", "Одно нарушенное обещание превращается в долгую ссору."),
      ),
    ],
    12,
  ),
  lesson(
    "who-has-seen-the-wind",
    ["Who Has Seen the Wind? — Christina Rossetti", "Ո՞վ է տեսել քամուն — Քրիստինա Ռոսետի", "Кто видел ветер? — Кристина Россетти"],
    {
      en: ["Read a short poem built on a question", "Learn how we notice things we cannot see", "Find what repeats and what changes"],
      hy: ["Կարդալ հարցի վրա կառուցված կարճ բանաստեղծություն", "Հասկանալ, թե ինչպես ենք նկատում անտեսանելին", "Գտնել, թե ինչն է կրկնվում և ինչը՝ փոխվում"],
      ru: ["Прочитать короткое стихотворение, которое начинается с вопроса", "Понять, как мы замечаем невидимое", "Найти, что повторяется, а что меняется"],
    },
    {
      en: `Christina Rossetti (1830–1894) was an English poet. This poem is from *Sing-Song*, her book of rhymes for children, printed in 1872. These are her own words.

## The poem

${rossetti}

## What happens here

The poet asks a question, and you want to answer at once: "I have! I felt it yesterday!" But look at the word again. Not *felt*, but *seen*. Nobody has seen the wind itself.

Then how do we know that it is there? The leaves tell us. When they tremble, the wind is passing. The trees tell us. When they bow their heads, a stronger wind is going by.

Look at the two parts. They are almost the same, but not quite. "Neither I nor you" becomes "Neither you nor I". Small leaves become big trees. It is as if the wind itself were growing.

There are other things that we cannot see. We do not see a smell, but we turn our heads to the kitchen. We do not see kindness, but we see a hand that helps.

Read the poem aloud: the first part in a whisper, the second part a little louder.

## Words to know

- **neither I nor you** — not I and not you
- **thro’** — a short way to write "through"
- **to tremble** — to shake a little
- **to bow** — to bend down the head

## Think about it

- What else, besides leaves and trees, can show you the wind?
- What else is there that we cannot see but know is there?`,
      hy: `Քրիստինա Ռոսետին (1830–1894) անգլիացի բանաստեղծուհի էր։ Այս բանաստեղծությունը նրա մանկական գրքից է, որը տպագրվել է 1872 թվականին։ Հայերեն թարգմանությունն արված է այս հավելվածի համար, առանց հանգերի։

## Բանաստեղծությունը

${verse(`Ո՞վ է տեսել քամուն։
Ո՛չ ես, ո՛չ դու։
Բայց երբ տերևները դողում են,
Քամին է անցնում նրանց միջով։

Ո՞վ է տեսել քամուն։
Ո՛չ դու, ո՛չ ես։
Բայց երբ ծառերը գլուխ են խոնարհում,
Քամին է անցնում նրանց մոտով։`)}

## Ի՞նչ է կատարվում այստեղ

Բանաստեղծուհին հարց է տալիս, ու դու ուզում ես իսկույն պատասխանել. «Ե՛ս, երեկ զգացի»։ Բայց նորից նայի՛ր բառին։ Ոչ թե *զգացել*, այլ *տեսել*։ Հենց քամուն ոչ ոք չի տեսել։

Հապա որտեղի՞ց գիտենք, որ նա կա։ Տերևներն են ասում։ Երբ նրանք դողում են, քամին է անցնում։ Ծառերն են ասում։ Երբ նրանք գլուխ են խոնարհում, ավելի ուժեղ քամի է անցնում։

Համեմատի՛ր երկու մասերը։ Նրանք գրեթե նույնն են, բայց ոչ լրիվ։ «Ո՛չ ես, ո՛չ դու» տողը դառնում է «Ո՛չ դու, ո՛չ ես»։ Փոքրիկ տերևները դառնում են մեծ ծառեր։ Ասես քամին ինքն է ուժեղանում։

Ուրիշ բաներ էլ կան, որ չենք տեսնում։ Հոտը չենք տեսնում, բայց գլուխներս դարձնում ենք դեպի խոհանոց։ Բարությունը չենք տեսնում, բայց տեսնում ենք օգնող ձեռքը։

Կարդա՛ բարձրաձայն. առաջին մասը՝ շշուկով, երկրորդը՝ մի քիչ ավելի բարձր։

## Նոր բառեր

- **դողալ** — թեթև շարժվել, ցնցվել
- **խոնարհել** — ցած թեքել
- **շշուկ** — շատ ցածր խոսք

## Մտածի՛ր

- Տերևներից ու ծառերից բացի էլ ի՞նչը կարող է ցույց տալ քամին։
- Էլ ի՞նչ կա, որ չենք տեսնում, բայց գիտենք, որ կա։`,
      ru: `Кристина Россетти (1830–1894) — английская поэтесса. Это стихотворение из её детской книги, напечатанной в 1872 году. Русский перевод сделан для этого приложения, без рифмы.

## Стихотворение

${verse(`Кто видел ветер?
Ни я, ни ты.
Но когда листья дрожат,
Это ветер проходит сквозь них.

Кто видел ветер?
Ни ты, ни я.
Но когда деревья склоняют головы,
Это ветер проходит мимо.`)}

## Что здесь происходит

Поэтесса задаёт вопрос, и тебе сразу хочется ответить: «Я! Вчера чувствовал!» Но посмотри на слово ещё раз. Не *чувствовал*, а *видел*. Сам ветер никто не видел.

Откуда же мы знаем, что он есть? Нам говорят листья. Когда они дрожат, проходит ветер. Нам говорят деревья. Когда они склоняют головы, идёт ветер посильнее.

Сравни две части. Они почти одинаковые, но не совсем. «Ни я, ни ты» превращается в «Ни ты, ни я». Маленькие листья превращаются в большие деревья. Как будто сам ветер крепчает.

Есть и другое, чего мы не видим. Мы не видим запах, но поворачиваем голову к кухне. Мы не видим доброту, но видим руку, которая помогает.

Прочитай вслух: первую часть шёпотом, вторую чуть громче.

## Новые слова

- **дрожать** — мелко трястись
- **склонить** — опустить вниз
- **крепчать** — становиться сильнее

## Подумай

- Что ещё, кроме листьев и деревьев, может показать тебе ветер?
- Чего ещё мы не видим, но знаем, что оно есть?`,
    },
    [
      q(
        t("In Rossetti's 'Who Has Seen the Wind?', how do we know that the wind is there?", "Ռոսետիի «Ո՞վ է տեսել քամուն» բանաստեղծության մեջ ինչի՞ց ենք իմանում, որ քամի կա։", "Как мы узнаём, что ветер есть, в стихотворении Россетти «Кто видел ветер?»"),
        [t("We see its colour", "Տեսնում ենք նրա գույնը", "Видим его цвет"), t("The birds tell us", "Թռչուններն են ասում", "Нам говорят птицы"), t("The leaves tremble and the trees bow", "Տերևները դողում են, ծառերը՝ խոնարհվում", "Листья дрожат, а деревья склоняются")],
        2,
        t("We cannot see the wind, but we see what it does.", "Քամուն չենք տեսնում, բայց տեսնում ենք, թե ինչ է անում։", "Сам ветер не виден, но видно, что он делает."),
      ),
      q(
        t("In 'Who Has Seen the Wind?', what does it mean that the trees 'bow down their heads'?", "«Ո՞վ է տեսել քամուն» բանաստեղծության մեջ ի՞նչ է նշանակում, որ ծառերը «գլուխ են խոնարհում»։", "Что значит в стихотворении «Кто видел ветер?», что деревья «склоняют головы»?"),
        [t("People cut them down", "Մարդիկ կտրում են նրանց", "Люди их срубают"), t("The wind bends their tops", "Քամին թեքում է նրանց կատարները", "Ветер наклоняет их верхушки"), t("They fall asleep", "Քուն են մտնում", "Они засыпают")],
        1,
        t("The poet speaks of trees as if they were people.", "Բանաստեղծուհին ծառերի մասին խոսում է ինչպես մարդկանց։", "Поэтесса говорит о деревьях, как о людях."),
      ),
      q(
        t("What is the main thought of Rossetti's 'Who Has Seen the Wind?'", "Ո՞րն է Ռոսետիի «Ո՞վ է տեսել քամուն» բանաստեղծության գլխավոր միտքը։", "Какая главная мысль стихотворения Россетти «Кто видел ветер?»"),
        [t("Some things cannot be seen, but we can see their signs", "Որոշ բաներ չեն երևում, բայց երևում են դրանց նշանները", "Кое-что увидеть нельзя, но видны его следы"), t("The wind is dangerous", "Քամին վտանգավոր է", "Ветер опасен"), t("Trees should not grow near a house", "Ծառերը չպետք է տան մոտ աճեն", "Деревья не должны расти у дома")],
        0,
        t("Leaves and trees are the signs of the wind.", "Տերևներն ու ծառերը քամու նշաններն են։", "Листья и деревья — это знаки ветра."),
      ),
      match(
        t("As in Rossetti's 'Who Has Seen the Wind?', match what we cannot see with its sign.", "Ինչպես Ռոսետիի բանաստեղծության մեջ, անտեսանելին միացրո՛ւ իր նշանին։", "Как в стихотворении Россетти «Кто видел ветер?», соедини невидимое с его знаком."),
        [[t("Wind", "Քամի", "Ветер"), t("trembling leaves", "դողացող տերևներ", "дрожащие листья")], [t("Frost", "Սառնամանիք", "Мороз"), t("ice on a puddle", "սառույց ջրափոսի վրա", "лёд на луже")], [t("Joy", "Ուրախություն", "Радость"), t("a smile", "ժպիտ", "улыбка")]],
        t("We learn about many things from what they do.", "Շատ բաների մասին իմանում ենք նրանց արածից։", "О многом мы узнаём по его действиям."),
      ),
    ],
    10,
  ),
  lesson(
    "winter-from-eugene-onegin",
    ["Winter (from Eugene Onegin) — Alexander Pushkin", "Ձմեռ («Եվգենի Օնեգին» վեպից) — Ալեքսանդր Պուշկին", "Зима (из «Евгения Онегина») — Александр Пушкин"],
    {
      en: ["See a winter day through a poet's eyes", "Name the people and animals in it", "Understand a boy who hurts and laughs at once"],
      hy: ["Ձմեռային օրը տեսնել բանաստեղծի աչքերով", "Թվել այնտեղ եղած մարդկանց ու կենդանիներին", "Հասկանալ տղային, որին և՛ ցավում է, և՛ ծիծաղելի է"],
      ru: ["Увидеть зимний день глазами поэта", "Назвать людей и животных в нём", "Понять мальчика, которому и больно, и смешно"],
    },
    {
      en: `Alexander Pushkin (1799–1837) was a great Russian poet. These lines come from the fifth chapter of his long novel in verse, *Eugene Onegin*. The English translation was made for this app, without rhyme.

## The poem

${verse(`Winter!.. The peasant, full of joy,
Makes the first track with his sledge.
His little horse has smelled the snow
And trots along as best it can.
Cutting soft and fluffy furrows,
A bold covered sleigh flies by.
The driver sits up on his seat
In a sheepskin coat and a red belt.
Here a servant boy is running:
He has put a little dog in his sledge
And turned himself into the horse.
The rascal's finger is frozen already;
It hurts him, and it makes him laugh,
And his mother shakes her finger at him through the window...`)}

## What happens here

The first snow has fallen, and everybody is glad. Pushkin shows us three little scenes, one after the other.

First comes a peasant with his horse. The horse is slow and careful in the new snow. Then a sleigh flies past, so fast that the snow jumps up on both sides. We even see the colour of the driver's belt: red on white!

And then comes the best part. A boy has a small sledge and a small dog. In a real sleigh the horse pulls and people ride. Here the dog rides and the boy pulls. He is the horse!

His finger is frozen, but he does not go home. The game is too good. And in the window there is his mother. She is a little angry and a little worried, just like mothers today.

## Words to know

- **peasant** — a person who worked on the land in old times
- **furrow** — a long line cut in earth or snow
- **sleigh** — a carriage that slides on snow
- **rascal** — a child who likes to play tricks

## Think about it

- Why does the mother shake her finger at the boy?
- What do you do first when new snow falls?`,
      hy: `Ալեքսանդր Պուշկինը (1799–1837) ռուս մեծ բանաստեղծ էր։ Այս տողերը նրա «Եվգենի Օնեգին» մեծ չափածո վեպի հինգերորդ գլխից են։ Հայերեն թարգմանությունն արված է այս հավելվածի համար, առանց հանգերի։

## Բանաստեղծությունը

${verse(`Ձմե՜ռ... Գյուղացին, ուրախացած,
Սահնակով նոր ճանապարհ է բացում։
Նրա ձիուկը, ձյան հոտն առած,
Մի կերպ վարգում է առաջ։
Փափուկ ակոսներ բացելով՝
Սլանում է խիզախ, ծածկված սահնակը։
Կառապանը նստած է իր տեղում՝
Մուշտակով ու կարմիր գոտիով։
Ահա վազում է ծառայի տղան.
Սահնակին շնիկ է նստեցրել,
Իսկ ինքը ձի է դարձել։
Չարաճճին մատիկն արդեն սառեցրել է.
Նրան և՛ ցավում է, և՛ ծիծաղելի է,
Իսկ մայրը պատուհանից մատ է թափ տալիս...`)}

## Ի՞նչ է կատարվում այստեղ

Առաջին ձյունն է եկել, ու բոլորն ուրախ են։ Պուշկինը մեկը մյուսի հետևից երեք փոքրիկ տեսարան է ցույց տալիս։

Սկզբում գյուղացին է՝ իր ձիով։ Ձին նոր ձյան մեջ դանդաղ ու զգույշ է գնում։ Հետո կողքով սլանում է մի սահնակ, այնպես արագ, որ ձյունը երկու կողմից վեր է թռչում։ Նույնիսկ կառապանի գոտու գույնն ենք տեսնում. կարմիրը՝ սպիտակի վրա։

Իսկ հետո ամենալավ մասն է։ Տղան մի փոքրիկ սահնակ ունի ու մի փոքրիկ շուն։ Իսկական սահնակը ձին է քաշում, իսկ մարդիկ նստում են։ Այստեղ շնիկն է նստած, իսկ տղան քաշում է։ Ձին ի՛նքն է։

Մատը սառել է, բայց տուն չի գնում։ Խաղը շատ լավն է։ Իսկ պատուհանի մոտ մայրն է կանգնած՝ մի քիչ բարկացած, մի քիչ անհանգիստ, ճիշտ այսօրվա մայրիկների պես։

## Նոր բառեր

- **ակոս** — երկար գիծ հողի կամ ձյան մեջ
- **վարգել** — ձիու ոչ շատ արագ վազքով գնալ
- **կառապան** — կառք կամ սահնակ վարող մարդ
- **չարաճճի** — չարություններ սիրող երեխա

## Մտածի՛ր

- Ինչո՞ւ է մայրը մատ թափ տալիս տղայի վրա։
- Ի՞նչ ես անում ամենից առաջ, երբ նոր ձյուն է գալիս։`,
      ru: `Александр Пушкин (1799–1837) — великий русский поэт. Эти строки из пятой главы его большого романа в стихах «Евгений Онегин». Это слова самого Пушкина.

## Стихотворение

${pushkin}

## Что здесь происходит

Выпал снег, и все рады. Пушкин показывает нам одну за другой три маленькие сценки.

Сначала крестьянин с лошадкой. По новому снегу лошадка идёт медленно и осторожно. Потом мимо летит кибитка, да так быстро, что снег взлетает по сторонам. Мы видим даже цвет пояса у ямщика: красное на белом!

А потом самое весёлое. У мальчика есть салазки и собачка. В настоящих санях лошадь везёт, а люди едут. Здесь едет собачка, а мальчик везёт. Он сам стал конём!

Палец у него замёрз, но домой он не идёт. Слишком хороша игра. А в окне мама. Она немножко сердится и немножко волнуется, совсем как мамы сегодня.

## Новые слова

- **дровни** — крестьянские сани
- **бразды** — здесь: следы, борозды на снегу
- **кибитка** — крытая повозка или сани
- **ямщик** — человек, который правил лошадьми; он сидел на **облучке**
- **кушак** — широкий пояс из ткани

## Подумай

- Почему мать грозит мальчику?
- Что ты делаешь первым делом, когда выпадает снег?`,
    },
    [
      q(
        t("In Pushkin's lines about winter from 'Eugene Onegin', who plays the horse?", "«Եվգենի Օնեգինի» ձմռան մասին տողերում ո՞վ է ձի դառնում խաղի ժամանակ։", "Кто в строках Пушкина о зиме из «Евгения Онегина» играет в коня?"),
        [t("The little dog", "Շնիկը", "Собачка"), t("The boy", "Տղան", "Мальчик"), t("The driver", "Կառապանը", "Ямщик")],
        1,
        t("The dog sits in the sledge and the boy pulls it.", "Շնիկը նստած է սահնակին, իսկ տղան քաշում է։", "Собачка сидит в салазках, а мальчик их везёт."),
      ),
      q(
        t("In Pushkin's winter lines from 'Eugene Onegin', why does the boy laugh although his finger hurts?", "Պուշկինի «Եվգենի Օնեգինի» ձմեռային տողերում ինչո՞ւ է տղան ծիծաղում, թեև մատը ցավում է։", "Почему в зимних строках «Евгения Онегина» мальчику смешно, хотя палец болит?"),
        [t("He is having so much fun with his game", "Խաղը նրան շատ է ուրախացնում", "Ему очень весело играть"), t("His mother tells a joke", "Մայրը կատակ է պատմում", "Мама рассказывает шутку"), t("He does not feel the cold at all", "Ցուրտն ընդհանրապես չի զգում", "Он совсем не чувствует холода")],
        0,
        t("The joy of the first snow is stronger than the pain.", "Առաջին ձյան ուրախությունը ցավից ուժեղ է։", "Радость от снега сильнее боли."),
      ),
      q(
        t("How do people feel about winter in Pushkin's lines from 'Eugene Onegin'?", "Ինչպե՞ս են մարդիկ ընդունում ձմեռը Պուշկինի «Եվգենի Օնեգինի» տողերում։", "Как люди встречают зиму в строках Пушкина из «Евгения Онегина»?"),
        [t("They are afraid of it", "Վախենում են", "Боятся её"), t("They do not notice it", "Չեն նկատում", "Не замечают её"), t("They are glad", "Ուրախանում են", "Радуются ей")],
        2,
        t("The peasant is full of joy, the sleigh flies, the boy plays.", "Գյուղացին ուրախ է, սահնակը սլանում է, տղան խաղում է։", "Крестьянин торжествует, кибитка летит, мальчик играет."),
      ),
      gap(
        t("Fill in the words about Pushkin's winter lines from 'Eugene Onegin'.", "Լրացրո՛ւ բառերը Պուշկինի ձմեռային տողերի մասին։", "Вставь слова о зимних строках Пушкина из «Евгения Онегина»."),
        t("The driver has a ___ belt. The ___ looks out of the window at the boy.", "Կառապանի գոտին ___ է։ Պատուհանից տղային է նայում ___։", "У ямщика ___ кушак. На мальчика из окна смотрит ___."),
        [t("red", "կարմիր", "красный"), t("mother", "մայրը|մայրիկը", "мать|мама")],
        t("Pushkin's small details make the winter day bright and alive.", "Պուշկինի փոքրիկ մանրամասները կենդանացնում են ձմեռային օրը։", "Маленькие подробности делают зимний день ярким и живым."),
      ),
    ],
    12,
  ),
];
