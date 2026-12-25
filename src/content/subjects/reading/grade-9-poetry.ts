import { lesson, match, q, t } from "../../types";
import { verse } from "./kit";

const kipling = verse(`If you can keep your head when all about you
Are losing theirs and blaming it on you,
If you can trust yourself when all men doubt you,
But make allowance for their doubting too;
If you can wait and not be tired by waiting,
Or being lied about, don't deal in lies,
Or being hated, don't give way to hating,
And yet don't look too good, nor talk too wise:`);

const lermontov = verse(`Нет, я не Байрон, я другой,
Ещё неведомый избранник,
Как он, гонимый миром странник,
Но только с русскою душой.
Я раньше начал, кончу ране,
Мой ум немного совершит;
В душе моей, как в океане,
Надежд разбитых груз лежит.
Кто может, океан угрюмый,
Твои изведать тайны? Кто
Толпе мои расскажет думы?
Я — или бог — или никто!`);

const varuzhan = verse(`Արևելյան կողմն աշխարհի
Խաղաղությո՜ւն թող ըլլա…
Ո՛չ արյուններ, քրտինք հոսին
Լայն երակին մեջ ակոսին.
Ու երբ հնչե կոչնակն ամեն գյուղակի՝
Օրհներգությո՜ւն թող ըլլա։

Արևմտյան կողմն աշխարհի
Բերրիությո՜ւն թող ըլլա…
Ամեն աստղե ցող կայլակի,
Ու ամեն հասկ ձուլե ոսկի.
Եվ ոչխարներն երբ սարին վրա արածին՝
Ծիլ ու ծաղի՜կ թող ըլլա։

Հյուսիսային կողմն աշխարհի
Առատություն թող ըլլա…
Ոսկի ծովուն մեջ ցորյանին
Հավետ լողա թող գերանդին.
Ու լայն ամբարն աղուններուն երբ բացվի՝
Բերկրությո՜ւն թող ըլլա։

Հարավային կողմն աշխարհի
Պտղաբերում թող ըլլա…
Ծաղկի՜ մեղրը փեթակներուն,
Հորդի գինին բաժակներուն.
Ու երբ թխեն հարսերը հացը բարի՝
Սիրերգությո՜ւն թող ըլլա։`);

export const grade9Poetry = [
  lesson(
    "if-kipling",
    ["If— — Rudyard Kipling", "Եթե... — Ռադյարդ Քիփլինգ", "Если... — Редьярд Киплинг"],
    {
      en: ["Read the poem as one long sentence that waits for its ending", "Explain what Kipling means by Triumph and Disaster as impostors", "Choose the condition that matters most to you and say why"],
      hy: ["Կարդալ բանաստեղծությունը որպես մեկ երկար նախադասություն, որը սպասում է իր ավարտին", "Բացատրել, թե ինչու են Հաղթանակն ու Աղետը խաբեբաներ կոչվում", "Ընտրել քեզ համար ամենակարևոր պայմանն ու հիմնավորել"],
      ru: ["Прочитать стихотворение как одно длинное предложение, которое ждёт конца", "Объяснить, почему Триумф и Беда названы обманщиками", "Выбрать самое важное для тебя условие и объяснить выбор"],
    },
    {
      en: `Rudyard Kipling (1865–1936) was born in Bombay and won the Nobel Prize in Literature in 1907. "If—" appeared in 1910 in his book *Rewards and Fairies*. It is written as a father's advice to his son. This is the full original text.

## If—

${kipling}

${verse(`If you can dream—and not make dreams your master;
If you can think—and not make thoughts your aim;
If you can meet with Triumph and Disaster
And treat those two impostors just the same;
If you can bear to hear the truth you've spoken
Twisted by knaves to make a trap for fools,
Or watch the things you gave your life to, broken,
And stoop and build 'em up with worn-out tools:

If you can make one heap of all your winnings
And risk it on one turn of pitch-and-toss,
And lose, and start again at your beginnings
And never breathe a word about your loss;
If you can force your heart and nerve and sinew
To serve your turn long after they are gone,
And so hold on when there is nothing in you
Except the Will which says to them: 'Hold on!'

If you can talk with crowds and keep your virtue,
Or walk with Kings—nor lose the common touch,
If neither foes nor loving friends can hurt you,
If all men count with you, but none too much;
If you can fill the unforgiving minute
With sixty seconds' worth of distance run,
Yours is the Earth and everything that's in it,
And—which is more—you'll be a Man, my son!`)}

## Reading it closely

Count the full stops. There is hardly anything to count: the whole poem is one sentence. For thirty lines we hear only conditions, *if… if… if…*, and the voice climbs from step to step like someone on a long staircase. The promise comes only in the last two lines. You have to be patient to reach it, and patience is one of the things the poem asks for.

Almost every condition is a balance. Trust yourself, **but** allow others to doubt you. Dream, **but** do not become a slave to your dreams. Talk with crowds, **but** keep your own conscience; walk with kings, **but** do not forget how to talk to ordinary people. Kipling does not praise the loudest or the strongest. He praises the person who holds two opposite things at once and does not fall.

Look at the "two impostors". An impostor is someone who pretends to be what he is not. Triumph whispers: "You are great, and it will always be like this." Disaster whispers: "You are nothing, and it will always be like this." Both are lying. Tomorrow you will again be simply you, with your work in front of you.

And the hardest picture of all is a quiet one: someone sees his life's work broken, bends down and begins again "with worn-out tools". Not with new ones; there are no new ones.

People argue with this poem too. Is it right "never to breathe a word" about a loss? Today many would answer that telling a friend you are in pain also takes courage. And the last line speaks to a son, as was usual in 1910, though nothing in the list belongs only to men. A good poem can stand such an argument.

## Words to know

- **make allowance for** — to take into account and forgive.
- **knave** — an old word for a dishonest person.
- **pitch-and-toss** — a game of chance played with coins.
- **sinew** — a tendon; here, physical strength.

## Think about it

- Which of the conditions is the hardest for you? Why?
- Would you add a condition of your own to the poem? Which one?`,
      hy: `Ռադյարդ Քիփլինգը (1865–1936) ծնվել է Բոմբեյում, 1907 թվականին ստացել է գրականության Նոբելյան մրցանակ։ «Եթե...» բանաստեղծությունը տպագրվել է 1910 թվականին՝ «Պարգևներ և փերիներ» գրքում։ Գրված է որպես հոր խորհուրդ որդուն։

## Բնագրի առաջին տունը

${kipling}

## Թարգմանություն

*Բառացի, անհանգ թարգմանություն՝ արված այս հավելվածի համար։*

${verse(`Եթե կարող ես գլուխդ չկորցնել, երբ շուրջդ բոլորը
Կորցնում են իրենցը և քեզ են մեղադրում,
Եթե կարող ես հավատալ ինքդ քեզ, երբ բոլորը կասկածում են քեզ,
Բայց նրանց կասկածին էլ տեղ տալ,
Եթե կարող ես սպասել և չհոգնել սպասելուց,
Կամ երբ ստում են քո մասին՝ ստով չպատասխանել,
Կամ երբ ատում են քեզ՝ ատելությանը տեղի չտալ,
Եվ միաժամանակ ո՛չ շատ բարի ձևանալ, ո՛չ շատ իմաստուն խոսել,

Եթե կարող ես երազել և երազին ծառա չդառնալ,
Եթե կարող ես մտածել և միտքը նպատակ չդարձնել,
Եթե կարող ես հանդիպել Հաղթանակին ու Աղետին
Եվ այդ երկու խաբեբաների հետ նույն կերպ վարվել,
Եթե կարող ես տանել, երբ քո ասած ճշմարտությունը
Սրիկաները ծռում են, որ թակարդ սարքեն հիմարների համար,
Կամ տեսնել ջարդված այն, ինչին կյանքդ ես տվել,
Եվ կռանալ ու նորից շինել մաշված գործիքներով,

Եթե կարող ես ողջ շահածդ մի կույտ անել
Եվ դնել խաղի մեկ նետման վրա,
Եվ տանուլ տալ, և նորից սկսել սկզբից,
Ու կորստիդ մասին ոչ մի խոսք չասել,
Եթե կարող ես սրտիդ, ջղերիդ ու մկաններիդ ստիպել,
Որ ծառայեն քեզ, երբ վաղուց սպառվել են,
Եվ դիմանալ, երբ մեջդ ուրիշ բան չկա,
Բացի Կամքից, որ ասում է նրանց՝ «Դիմացե՛ք»,

Եթե կարող ես ամբոխի հետ խոսել և մաքուր մնալ,
Թագավորների հետ քայլել և մարդկանցից չկտրվել,
Եթե ո՛չ թշնամին, ո՛չ սիրող ընկերը չեն կարող խոցել քեզ,
Եթե բոլորը թանկ են քեզ համար, բայց ոչ ոք՝ չափից ավելի,
Եթե կարող ես անողոք րոպեն լցնել
Վաթսուն վայրկյանի վազքով,
Քոնն է Երկիրը և այն ամենը, ինչ կա նրա վրա,
Եվ, որ ավելին է, դու Մարդ կլինես, որդի՛ս։`)}

## Կարդանք ուշադիր

Փորձիր վերջակետերը հաշվել։ Գրեթե հաշվելու բան չկա. ամբողջ բանաստեղծությունը մեկ նախադասություն է։ Երեսուն տող շարունակ միայն պայմաններ ենք լսում՝ *եթե... եթե... եթե...*, և ձայնը բարձրանում է աստիճան առ աստիճան, ինչպես մարդը երկար սանդուղքով։ Խոստումը գալիս է միայն վերջին երկու տողում։ Համբերություն է պետք՝ դրան հասնելու համար, իսկ համբերությունը հենց այն բաներից է, որոնք բանաստեղծությունը պահանջում է։

Գրեթե ամեն պայման հավասարակշռություն է։ Հավատա քեզ, **բայց** թույլ տուր, որ ուրիշները կասկածեն։ Երազիր, **բայց** երազիդ ստրուկը մի՛ դարձիր։ Խոսիր ամբոխի հետ, **բայց** խիղճդ պահիր։ Քիփլինգը չի գովում ամենաբարձր գոռացողին կամ ամենաուժեղին։ Նա գովում է նրան, ով միաժամանակ երկու հակառակ բան է պահում և չի ընկնում։

Նայիր «երկու խաբեբաներին»։ Հաղթանակը շշնջում է. «Դու մեծ ես, և միշտ այսպես կլինի»։ Աղետը շշնջում է. «Դու ոչինչ ես, և միշտ այսպես կլինի»։ Երկուսն էլ ստում են։ Վաղը դու նորից պարզապես դու կլինես՝ գործդ առջևդ դրած։

Իսկ ամենադժվար պատկերն ամենալուռն է. մարդը տեսնում է կյանքի գործը ջարդված, կռանում է և նորից սկսում «մաշված գործիքներով»։ Ոչ թե նորերով. նորերը չկան։

Այս բանաստեղծության հետ վիճում էլ են։ Ճի՞շտ է կորստի մասին «ոչ մի խոսք չասել»։ Այսօր շատերը կպատասխանեին, որ ընկերոջդ քո ցավի մասին ասելն էլ է քաջություն։ Եվ վերջին տողն ուղղված է որդուն, ինչպես ընդունված էր 1910-ին, թեև այդ պայմաններից ոչ մեկը միայն տղամարդկանցը չէ։ Լավ բանաստեղծությունը դիմանում է այդպիսի վեճին։

## Բառարան

- **խաբեբա** — նա, ով ձևանում է այն, ինչ չէ։
- **անողոք** — խիստ, չներող։
- **ջիղ** — նյարդ, այստեղ՝ ներքին ուժ։
- **ամբոխ** — մեծ, անկարգ բազմություն։

## Մտածի՛ր

- Պայմաններից ո՞րն է քեզ համար ամենադժվարը։ Ինչո՞ւ։
- Ի՞նչ պայման կավելացնեիր դու։`,
      ru: `Редьярд Киплинг (1865–1936) родился в Бомбее, в 1907 году получил Нобелевскую премию по литературе. Стихотворение «Если...» напечатано в 1910 году в книге «Награды и феи». Оно написано как совет отца сыну.

## Первая строфа в оригинале

${kipling}

## Перевод

*Дословный перевод без рифмы, сделан для этого приложения.*

${verse(`Если ты можешь не потерять головы, когда все вокруг
Теряют свои и винят в этом тебя,
Если можешь верить себе, когда все в тебе сомневаются,
Но и их сомнению оставить место,
Если можешь ждать и не уставать от ожидания,
Или, когда о тебе лгут, не отвечать ложью,
Или, когда тебя ненавидят, не поддаться ненависти
И всё же не казаться слишком хорошим и не говорить слишком мудро,

Если можешь мечтать и не стать слугой мечты,
Если можешь думать и не сделать мысль самоцелью,
Если можешь встретить Триумф и Беду
И обойтись с этими двумя обманщиками одинаково,
Если стерпишь, когда правду, сказанную тобой,
Плуты искажают, чтобы сделать ловушку для глупцов,
Или увидишь разбитым то, чему отдал жизнь,
И нагнёшься, и отстроишь это изношенными инструментами,

Если можешь собрать в одну кучу всё, что выиграл,
И рискнуть всем на один бросок монеты,
И проиграть, и начать опять с начала,
И ни словом не обмолвиться о потере,
Если можешь заставить сердце, нервы и жилы
Служить тебе, когда сил в них давно уже нет,
И держаться, когда в тебе не осталось ничего,
Кроме Воли, которая говорит им: «Держитесь!»,

Если можешь говорить с толпой и сохранить чистоту,
Идти рядом с королями и не отдалиться от людей,
Если ни враги, ни любящие друзья не могут тебя ранить,
Если все для тебя важны, но никто — чрезмерно,
Если можешь наполнить неумолимую минуту
Шестьюдесятью секундами бега,
То твоя Земля и всё, что есть на ней,
И, что ещё важнее, ты будешь Человеком, сын мой!`)}

## Читаем внимательно

Попробуй посчитать точки. Считать почти нечего: всё стихотворение — одно предложение. Тридцать строк подряд мы слышим только условия, *если... если... если...*, и голос поднимается со ступени на ступень, как человек по длинной лестнице. Обещание приходит лишь в двух последних строках. Чтобы до него добраться, нужно терпение, а терпение — как раз одно из того, чего стихотворение требует.

Почти каждое условие — это равновесие. Верь себе, **но** позволь другим сомневаться. Мечтай, **но** не становись рабом мечты. Говори с толпой, **но** сохрани совесть; иди рядом с королями, **но** не разучись говорить с обычными людьми. Киплинг хвалит не самого громкого и не самого сильного. Он хвалит того, кто держит сразу две противоположности и не падает.

Посмотри на «двух обманщиков». Триумф шепчет: «Ты велик, и так будет всегда». Беда шепчет: «Ты ничто, и так будет всегда». Лгут оба. Завтра ты снова будешь просто собой, и перед тобой будет твоя работа.

А самая трудная картина — самая тихая: человек видит дело своей жизни разбитым, нагибается и начинает снова «изношенными инструментами». Не новыми: новых нет.

С этим стихотворением и спорят. Правильно ли «ни словом не обмолвиться» о потере? Сегодня многие ответили бы, что сказать другу о своей боли — тоже мужество. И последняя строка обращена к сыну, как было принято в 1910 году, хотя ни одно из условий не принадлежит только мужчинам. Хорошие стихи такой спор выдерживают.

## Слова

- **самоцель** — то, что стало целью само по себе.
- **плут** — хитрый, нечестный человек.
- **неумолимый** — такой, которого нельзя упросить.
- **строфа** — группа строк, часть стихотворения.

## Подумай

- Какое из условий для тебя самое трудное? Почему?
- Какое условие ты бы добавил от себя?`,
    },
    [
      q(
        t("In Kipling's 'If—', why are Triumph and Disaster called 'two impostors'?", "Քիփլինգի «Եթե...» բանաստեղծության մեջ ինչո՞ւ են Հաղթանակն ու Աղետը «երկու խաբեբա» կոչվում։", "Почему в стихотворении Киплинга «Если...» Триумф и Беда названы «двумя обманщиками»?"),
        [
          t("They are the names of two thieves", "Դրանք երկու գողի անուններ են", "Это имена двух воров"),
          t("Both pretend to last for ever and to show what we are worth", "Երկուսն էլ ձևանում են, թե հավերժ են և ցույց են տալիս մեր արժեքը", "Оба притворяются вечными и будто бы показывают, чего мы стоим"),
          t("They never happen in real life", "Իրական կյանքում երբեք չեն պատահում", "В настоящей жизни их не бывает"),
        ],
        1,
        t("Success and failure both pass; neither tells the whole truth about a person.", "Հաջողությունն էլ, ձախողումն էլ անցնում են. ոչ մեկը մարդու մասին ամբողջ ճշմարտությունը չի ասում։", "И успех, и неудача проходят; ни то ни другое не говорит о человеке всей правды."),
      ),
      q(
        t("Kipling's 'If—' is built almost entirely of conditions, with the promise at the very end. What does this give the poem?", "Քիփլինգի «Եթե...»-ն գրեթե ամբողջությամբ պայմաններից է կազմված, խոստումը միայն վերջում է։ Ի՞նչ է դա տալիս բանաստեղծությանը։", "Стихотворение Киплинга «Если...» почти целиком состоит из условий, а обещание стоит в самом конце. Что это даёт?"),
        [
          t("It makes the poem comic", "Զավեշտական է դարձնում այն", "Делает его комическим"),
          t("It hides the fact that there is no advice in it", "Թաքցնում է, որ խորհուրդ չկա մեջը", "Скрывает, что совета в нём нет"),
          t("It shows that the father is angry", "Ցույց է տալիս, որ հայրը զայրացած է", "Показывает, что отец сердится"),
          t("Tension grows, and the reader has to wait for the reward", "Լարումն աճում է, և ընթերցողը պետք է սպասի պարգևին", "Напряжение растёт, и читателю приходится ждать награды"),
        ],
        3,
        t("The form itself trains the patience that the poem teaches.", "Հենց ձևն է մարզում այն համբերությունը, որին սովորեցնում է բանաստեղծությունը։", "Сама форма воспитывает то терпение, которому учит стихотворение."),
      ),
      q(
        t("In 'If—', what does Kipling admire in someone who rebuilds broken work 'with worn-out tools'?", "«Եթե...»-ում ի՞նչն է Քիփլինգը գնահատում այն մարդու մեջ, որը ջարդված գործը նորից է շինում «մաշված գործիքներով»։", "Что в стихотворении «Если...» Киплинг ценит в человеке, который отстраивает разбитое «изношенными инструментами»?"),
        [
          t("Steadiness: starting again even without strength or good conditions", "Տոկունությունը՝ նորից սկսել նույնիսկ առանց ուժի ու հարմար պայմանների", "Стойкость: начать снова даже без сил и хороших условий"),
          t("Thrift: not spending money on new tools", "Խնայողությունը՝ նոր գործիքի վրա փող չծախսել", "Бережливость: не тратиться на новые инструменты"),
          t("Skill in a craft", "Արհեստի հմտությունը", "Мастерство в ремесле"),
        ],
        0,
        t("The worn-out tools are the person's own tired strength.", "Մաշված գործիքները մարդու հոգնած ուժերն են։", "Изношенные инструменты — это собственные усталые силы человека."),
      ),
      match(
        t("Kipling's 'If—' is full of balances. Match the two halves.", "Քիփլինգի «Եթե...»-ն լի է հավասարակշռություններով։ Միացրո՛ւ կեսերը։", "Стихотворение Киплинга «Если...» полно равновесий. Соедини половины."),
        [
          [t("trust yourself", "հավատա քեզ", "верь себе"), t("but allow others their doubts", "բայց տեղ տուր ուրիշների կասկածին", "но оставь место чужому сомнению")],
          [t("dream", "երազիր", "мечтай"), t("but do not serve your dreams", "բայց երազիդ ծառա մի՛ դարձիր", "но не служи мечте")],
          [t("walk with kings", "քայլիր թագավորների հետ", "иди рядом с королями"), t("but stay close to ordinary people", "բայց մոտ մնա հասարակ մարդկանց", "но оставайся близок к обычным людям")],
        ],
        t("Every virtue in the poem is held in check by its opposite.", "Բանաստեղծության մեջ ամեն առաքինություն զսպվում է իր հակառակով։", "Каждое достоинство в стихотворении уравновешено противоположным."),
      ),
    ],
    15,
  ),
  lesson(
    "not-byron-lermontov",
    ["No, I Am Not Byron — Mikhail Lermontov", "Ո՛չ, ես Բայրոնը չեմ — Միխայիլ Լերմոնտով", "Нет, я не Байрон, я другой — Михаил Лермонтов"],
    {
      en: ["Understand how a young poet looks for his own voice", "Analyse the comparison of the soul with the ocean", "Interpret the last line and its three answers"],
      hy: ["Հասկանալ, թե ինչպես է երիտասարդ բանաստեղծը փնտրում իր ձայնը", "Վերլուծել հոգու և օվկիանոսի համեմատությունը", "Մեկնաբանել վերջին տողն ու նրա պատասխանները"],
      ru: ["Понять, как молодой поэт ищет свой голос", "Разобрать сравнение души с океаном", "Истолковать последнюю строку"],
    },
    {
      en: `Mikhail Lermontov (1814–1841) wrote this poem in 1832, when he was seventeen. He was not yet known to anyone as a poet. The English Romantic Lord Byron, famous all over Europe, had died in 1824 in Greece, where he had gone to help the Greeks in their war for freedom.

## The original

${lermontov}

## Translation

*An unrhymed, close translation made for this app.*

${verse(`No, I am not Byron, I am another,
A chosen one, as yet unknown,
A wanderer, like him, hunted by the world,
But with a Russian soul.
I started sooner, I shall finish sooner,
My mind will not accomplish much;
In my soul, as in the ocean,
There lies a freight of shattered hopes.
Who, sullen ocean, can
Discover your secrets? Who
Will tell the crowd my thoughts?
I — or God — or no one!`)}

## Reading it closely

**"No."** Few poems begin with this word. It is an answer to somebody. We can almost hear the question, asked by a friend or by the boy himself: "You write like Byron, you love Byron. Are you simply his copy?" In those years half of young Europe wanted to be Byron: to wear a dark cloak, to be proud, lonely and misunderstood. Lermontov had read him in English and adored him. All the more important was it to say *no*.

And yet the refusal is a strange one. In the first line he pushes Byron away; in the third he takes him back: "a wanderer, *like him*, hunted by the world". So the two are alike in fate and different in soul. Lermontov does not say that he is better. He says he is *another*, and in that word there is everything a person of seventeen needs to say.

**A frightening guess.** "I started sooner, I shall finish sooner." Byron lived to be thirty-six. Lermontov was killed in a duel at twenty-six. We read the line with a shiver, because we know the end. He did not know it; perhaps he only felt how fast he was living. About the next line, "my mind will not accomplish much", he was wrong: he left behind *A Hero of Our Time*, *The Demon*, *Mtsyri*, and lyric poems that every Russian schoolchild knows by heart.

**The ocean.** In the middle of the poem comes a great comparison. We usually imagine the sea from above: waves, light, ships. Lermontov looks at the bottom. That is where the cargo of wrecked ships lies, and in the soul, in the same way, lie broken hopes. Nobody sees them from the shore. The surface may even be calm.

Notice how the sentence breaks: "Кто / Толпе мои расскажет думы?" The word *who* is left hanging at the end of the line, alone, as if the voice had stopped for breath. Poets call such a break *enjambment*. After it the question sounds twice as lonely.

**The last line.** Who can tell people what is in the poet's soul? He gives three answers: I, or God, or no one. One reading is proud: no one except me and God is able to do it. Another is anxious: if I do not manage to say it, no one ever will, and all this will remain at the bottom. Perhaps both are true at once. This is why he goes on writing.

You need not be a poet to recognise the feeling. Everyone at some time has been told, "You're just like your brother," "You're just like that singer," and has wanted to answer: "No. I am another." What comes after the "no" is harder; it takes a whole life to say it.

## Words to know

- **Romantic** — belonging to Romanticism, the early 19th-century movement that prized feeling, freedom and the lonely hero.
- **sullen** — gloomy and silent.
- **freight** — cargo carried by a ship.
- **enjambment** — when a sentence runs over the end of a line.

## Think about it

- Have you ever been compared with someone? What did you want to answer?
- Is the last line proud or desperate? Read it aloud in both ways.`,
      hy: `Միխայիլ Լերմոնտովը (1814–1841) այս բանաստեղծությունը գրել է 1832 թվականին, երբ տասնյոթ տարեկան էր։ Որպես բանաստեղծ՝ նրան դեռ ոչ ոք չէր ճանաչում։ Անգլիացի ռոմանտիկ լորդ Բայրոնը, որի համբավը տարածված էր ողջ Եվրոպայում, մահացել էր 1824 թվականին Հունաստանում, ուր գնացել էր օգնելու հույներին ազատության պատերազմում։

## Բնագիրը

${lermontov}

## Թարգմանություն

*Անհանգ, բնագրին մոտ թարգմանություն՝ արված այս հավելվածի համար։*

${verse(`Ո՛չ, ես Բայրոնը չեմ, ես ուրիշն եմ,
Դեռևս անհայտ մի ընտրյալ,
Նրա պես աշխարհից հալածված թափառական,
Բայց միայն ռուսական հոգով։
Շուտ եմ սկսել, շուտ էլ կավարտեմ,
Միտքս քիչ բան կկատարի.
Հոգուս մեջ, ինչպես օվկիանոսում,
Փշրված հույսերի բեռն է ընկած։
Ո՞վ կարող է, մռա՛յլ օվկիանոս,
Քո գաղտնիքներն իմանալ։ Ո՞վ
Կպատմի ամբոխին իմ խոհերը։
Կա՛մ ես, կա՛մ աստված, կա՛մ ոչ ոք։`)}

## Կարդանք ուշադիր

**«Ո՛չ»։** Քիչ բանաստեղծություններ են սկսվում այս բառով։ Սա պատասխան է։ Գրեթե լսում ենք հարցը, որը տվել է մի ընկեր կամ հենց ինքը՝ պատանին. «Գրում ես Բայրոնի պես, սիրում ես Բայրոնին։ Պարզապես նրա կրկնօրինա՞կն ես»։ Այդ տարիներին երիտասարդ Եվրոպայի կեսն ուզում էր Բայրոն լինել՝ մուգ թիկնոց հագնել, լինել հպարտ, մենակ, չհասկացված։ Լերմոնտովը նրան կարդացել էր անգլերեն և պաշտում էր։ Առավել կարևոր էր ասել՝ *ոչ*։

Բայց տարօրինակ մերժում է։ Առաջին տողում Բայրոնին հեռացնում է, երրորդում ետ է բերում՝ «*նրա պես* աշխարհից հալածված թափառական»։ Ուրեմն ճակատագրով նման են, հոգով՝ տարբեր։ Լերմոնտովը չի ասում, թե ինքն ավելի լավն է։ Ասում է՝ *ուրիշն եմ*, և այդ բառի մեջ կա այն ամենը, ինչ տասնյոթ տարեկան մարդուն պետք է ասել։

**Սարսռեցնող կռահումը։** «Շուտ եմ սկսել, շուտ էլ կավարտեմ»։ Բայրոնն ապրեց երեսունվեց տարի։ Լերմոնտովը մենամարտում սպանվեց քսանվեց տարեկանում։ Այս տողը դողով ենք կարդում, որովհետև գիտենք վերջը։ Ինքը չգիտեր. գուցե միայն զգում էր, թե որքան արագ է ապրում։ Իսկ հաջորդ տողում՝ «միտքս քիչ բան կկատարի», սխալվեց. թողեց «Մեր ժամանակի հերոսը», «Դևը», «Մծիրին» և քնարական գործեր, որոնք ամեն ռուս դպրոցական անգիր գիտի։

**Օվկիանոսը։** Բանաստեղծության կենտրոնում մի մեծ համեմատություն կա։ Մենք սովորաբար ծովը վերևից ենք պատկերացնում՝ ալիքներ, լույս, նավեր։ Լերմոնտովը նայում է հատակին։ Այնտեղ խորտակված նավերի բեռն է ընկած, և հոգում էլ նույն կերպ ընկած են փշրված հույսերը։ Ափից ոչ ոք դրանք չի տեսնում։ Մակերեսը կարող է նույնիսկ հանդարտ լինել։

Նկատի՛ր, թե ինչպես է կոտրվում նախադասությունը. «Ո՞վ» բառը մնում է տողի վերջում՝ մենակ, կարծես ձայնը կանգ է առել շունչ քաշելու։ Այդ հնարքը կոչվում է *տողանցում*։ Դրանից հետո հարցը կրկնակի մենավոր է հնչում։

**Վերջին տողը։** Ո՞վ կարող է մարդկանց պատմել, թե ինչ կա բանաստեղծի հոգում։ Երեք պատասխան է տալիս՝ ես, աստված կամ ոչ ոք։ Մի ընթերցումը հպարտ է. ինձնից ու աստծուց բացի ոչ ոք չի կարող։ Մյուսը տագնապալի է. եթե ես չհասցնեմ ասել, ոչ ոք երբեք չի ասի, և այս ամենը կմնա հատակին։ Գուցե երկուսն էլ միաժամանակ ճիշտ են։ Դրա համար էլ նա շարունակում է գրել։

Պարտադիր չէ բանաստեղծ լինել՝ այս զգացումը ճանաչելու համար։ Ամեն մեկին մի անգամ ասել են. «Ճիշտ եղբորդ նման ես», «Ճիշտ այն երգչի նման ես», և նա ուզեցել է պատասխանել. «Ո՛չ, ես ուրիշն եմ»։ Դժվարը «ոչ»-ից հետո եկողն է. դա ասելու համար մի ամբողջ կյանք է պետք։

## Բառարան

- **ռոմանտիկ** — ռոմանտիզմին պատկանող. 19-րդ դարասկզբի ուղղություն, որը բարձր էր գնահատում զգացմունքը, ազատությունն ու մենակ հերոսին։
- **ընտրյալ** — նա, ով ընտրված է հատուկ ճակատագրի համար։
- **խոհ** — խոր միտք։
- **տողանցում** — երբ նախադասությունը չի ավարտվում տողի հետ և անցնում է հաջորդին։

## Մտածի՛ր

- Քեզ երբևէ համեմատե՞լ են մեկի հետ։ Ի՞նչ էիր ուզում պատասխանել։
- Վերջին տողը հպա՞րտ է, թե՞ հուսահատ։ Երկու ձևով էլ կարդա բարձրաձայն։`,
      ru: `Михаил Юрьевич Лермонтов (1814–1841) написал это стихотворение в 1832 году, в семнадцать лет. Как поэта его ещё никто не знал. Английский романтик лорд Байрон, знаменитый на всю Европу, умер в 1824 году в Греции, куда приехал помогать грекам в войне за свободу.

## Стихотворение

${lermontov}

## Читаем внимательно

**«Нет».** Немногие стихи начинаются с этого слова. Это ответ кому-то. Мы почти слышим вопрос, который задал друг или сам юноша: «Ты пишешь, как Байрон, ты любишь Байрона. Ты просто его копия?» В те годы половина молодой Европы хотела быть Байроном: носить тёмный плащ, быть гордым, одиноким и непонятым. Лермонтов читал его по-английски и боготворил. Тем важнее было сказать *нет*.

И всё-таки это странный отказ. В первой строке он Байрона отталкивает, в третьей возвращает: «*как он*, гонимый миром странник». Значит, судьбой они похожи, а душой различны. Лермонтов не говорит, что он лучше. Он говорит: я *другой*, и в этом слове есть всё, что нужно сказать человеку в семнадцать лет.

**Страшная догадка.** «Я раньше начал, кончу ране». Байрон прожил тридцать шесть лет. Лермонтова убили на дуэли в двадцать шесть. Мы читаем строку с дрожью, потому что знаем конец. Он не знал; может быть, только чувствовал, как быстро живёт. А вот в следующей строке — «мой ум немного совершит» — он ошибся: после него остались «Герой нашего времени», «Демон», «Мцыри» и стихи, которые мы помним наизусть.

Заметь слово «ране». Это старинная, книжная форма от «раньше»; рядом, в одной строке, стоят обе. Поэт словно торопится и берёт слово покороче.

**Океан.** В середине стихотворения — большое сравнение. Обычно мы представляем море сверху: волны, свет, корабли. Лермонтов смотрит на дно. Там лежит груз затонувших кораблей, и так же на дне души лежат разбитые надежды. С берега их никто не видит. Поверхность может быть даже спокойной.

И океан здесь не просто картинка: через строку поэт уже обращается к нему, как к живому, — «океан угрюмый». Они похожи, и поэтому ему можно задать вопрос, который не задашь толпе.

Посмотри, как ломается фраза: «Кто / Толпе мои расскажет думы?» Слово «кто» повисает в конце строки, одно, будто голос остановился перевести дыхание. Такой перенос называется *анжамбеман*. После него вопрос звучит вдвое более одиноко.

**Последняя строка.** Кто расскажет людям, что у поэта на душе? Ответов три: я, бог или никто. Одно прочтение гордое: кроме меня и бога, никто на это не способен. Другое тревожное: если я не успею сказать, не скажет никто и никогда, и всё это останется на дне. Может быть, верны оба сразу. Поэтому он и продолжает писать.

Не обязательно быть поэтом, чтобы узнать это чувство. Каждому когда-нибудь говорили: «Ты вылитый брат», «Ты прямо как тот певец», и хотелось ответить: «Нет, я другой». Труднее то, что следует за словом «нет»: чтобы это сказать, нужна целая жизнь.

## Слова

- **романтик** — здесь: представитель романтизма, направления начала XIX века, которое ценило чувство, свободу и одинокого героя.
- **неведомый** — неизвестный.
- **избранник** — тот, кто избран для особой судьбы.
- **думы** — глубокие мысли, размышления.

## Подумай

- Тебя когда-нибудь с кем-нибудь сравнивали? Что хотелось ответить?
- Последняя строка гордая или отчаянная? Прочитай её вслух и так, и так.`,
    },
    [
      q(
        t("In Lermontov's poem 'No, I am not Byron', what does the poet admit he shares with Byron?", "Լերմոնտովի «Ո՛չ, ես Բայրոնը չեմ» բանաստեղծության մեջ բանաստեղծն ինչո՞վ է իրեն նման համարում Բայրոնին։", "Что, по словам Лермонтова в стихотворении «Нет, я не Байрон, я другой», роднит его с Байроном?"),
        [
          t("A native land", "Հայրենիքով", "Родина"),
          t("World fame", "Համաշխարհային փառքով", "Мировая слава"),
          t("The fate of a wanderer hunted by the world", "Աշխարհից հալածված թափառականի ճակատագրով", "Судьба странника, гонимого миром"),
        ],
        2,
        t("He is like Byron in fate, but different in soul and still unknown.", "Ճակատագրով նման է Բայրոնին, բայց հոգով ուրիշ է և դեռ անհայտ։", "Судьбой он похож на Байрона, но душа у него другая, и он ещё неизвестен."),
      ),
      q(
        t("In 'No, I am not Byron', Lermontov compares his soul with the ocean. What do they have in common?", "«Ո՛չ, ես Բայրոնը չեմ» բանաստեղծության մեջ Լերմոնտովն իր հոգին համեմատում է օվկիանոսի հետ։ Ի՞նչն է նրանց ընդհանուրը։", "В стихотворении «Нет, я не Байрон, я другой» Лермонтов сравнивает душу с океаном. Что у них общего?"),
        [
          t("In both, something broken lies deep and unseen", "Երկուսի խորքում էլ փշրված բան կա, որ չի երևում", "И там и там в глубине лежит разбитое, невидимое другим"),
          t("Both are always calm", "Երկուսն էլ միշտ հանդարտ են", "Оба всегда спокойны"),
          t("Both are easy to understand", "Երկուսն էլ հեշտ է հասկանալ", "Обоих легко понять"),
          t("Both are far from home", "Երկուսն էլ տնից հեռու են", "Оба далеко от дома"),
        ],
        0,
        t("The 'freight of shattered hopes' lies on the bottom like the cargo of a wreck.", "«Փշրված հույսերի բեռը» հատակին է, ինչպես խորտակված նավի բեռը։", "«Надежд разбитых груз» лежит на дне, как груз затонувшего корабля."),
      ),
      q(
        t("How can the ending of Lermontov's 'No, I am not Byron' ('I — or God — or no one!') be understood?", "Ինչպե՞ս կարելի է հասկանալ Լերմոնտովի «Ո՛չ, ես Բայրոնը չեմ» բանաստեղծության վերջը («Կա՛մ ես, կա՛մ աստված, կա՛մ ոչ ոք»)։", "Как можно понять конец стихотворения «Нет, я не Байрон, я другой»: «Я — или бог — или никто!»?"),
        [
          t("The poet considers himself a god", "Բանաստեղծն իրեն աստված է համարում", "Поэт считает себя богом"),
          t("If he does not express his inner world himself, no other person will", "Եթե ինքը չարտահայտի իր ներաշխարհը, ուրիշ ոչ մի մարդ չի անի դա", "Если он сам не выразит свой внутренний мир, этого не сделает ни один человек"),
          t("He asks the crowd for help", "Ամբոխից օգնություն է խնդրում", "Он просит помощи у толпы"),
        ],
        1,
        t("The line answers the question of who can tell the crowd his thoughts.", "Տողը պատասխանում է այն հարցին, թե ով կարող է ամբոխին պատմել նրա խոհերը։", "Строка отвечает на вопрос, кто расскажет толпе его думы."),
      ),
      q(
        t("Lermontov begins his poem about Byron with the word 'No'. Why is this beginning strong?", "Լերմոնտովը Բայրոնի մասին բանաստեղծությունն սկսում է «Ո՛չ» բառով։ Ինչո՞ւ է այդ սկիզբն ուժեղ։", "Стихотворение Лермонтова о Байроне начинается со слова «Нет». Чем сильно такое начало?"),
        [
          t("It shows he has never read Byron", "Ցույց է տալիս, որ Բայրոն չի կարդացել", "Показывает, что он не читал Байрона"),
          t("It mocks English poetry", "Ծաղրում է անգլիական պոեզիան", "Высмеивает английскую поэзию"),
          t("It sounds like an answer in an argument that began before the poem", "Հնչում է որպես պատասխան մի վեճում, որն սկսվել է դեռ բանաստեղծությունից առաջ", "Звучит как ответ в споре, начавшемся ещё до стихотворения"),
        ],
        2,
        t("The reader enters in the middle of a quarrel: 'Are you only a copy?' — 'No.'", "Ընթերցողը մտնում է վեճի կեսից. «Դու միայն կրկնօրինա՞կ ես»։ — «Ո՛չ»։", "Читатель входит посреди спора: «Ты только копия?» — «Нет»."),
      ),
    ],
    15,
  ),
  lesson(
    "andastan-varuzhan",
    ["Andastan (Blessing of the Fields) — Daniel Varuzhan", "Անդաստան — Դանիել Վարուժան", "Андастан (Благословение полей) — Даниэл Варужан"],
    {
      en: ["Read a poem shaped like a blessing for the whole world", "See how form and meaning support each other", "Think about peace and bread as words that belong together"],
      hy: ["Կարդալ աշխարհի չորս կողմին ուղղված օրհնանք-բանաստեղծություն", "Տեսնել, թե ինչպես են ձևն ու իմաստն իրար օգնում", "Հասկանալ արևմտահայերենի մի քանի ձև"],
      ru: ["Прочитать стихотворение, построенное как благословение всему миру", "Увидеть, как форма помогает смыслу", "Подумать, почему мир и хлеб стоят рядом"],
    },
    {
      en: `Daniel Varuzhan (1884–1915) was born in the village of Brgnik near Sebastia (Sivas), studied in Venice and Ghent, and became one of the greatest Western Armenian poets. He was arrested in April 1915 and killed that summer in the Armenian Genocide, at thirty-one. His last book, *The Song of Bread*, was published after his death, in 1921. *Andastan* is the old Armenian church rite in which the four corners of the world and the fields are blessed.

## Translation

*An unrhymed, close translation made for this app.*

${verse(`In the eastern part of the world
Let there be peace…
Not blood, but sweat should flow
In the broad vein of the furrow;
And when the call to prayer sounds in every hamlet,
Let there be a hymn.

In the western part of the world
Let there be fertile earth…
Let dew sparkle down from every star,
And every ear of corn cast gold;
And when the sheep graze on the mountain,
Let there be shoots and flowers.

In the northern part of the world
Let there be plenty…
In the golden sea of wheat
Let the scythe swim for ever;
And when the wide granary is opened for the grain,
Let there be gladness.

In the southern part of the world
Let there be the bearing of fruit…
Let the honey of the beehives bloom,
Let the wine overflow the cups;
And when the young brides bake the good bread,
Let there be a song of love.`)}

## How the original sounds

${varuzhan.split("\n>\n")[0]}

*Read aloud:* "Arevelyan koghmn ashkharhi / khaghaghutyun togh əlla…" The word *khaghaghutyun* means peace; *togh əlla* means "let there be".

## Reading it closely

In the rite of Andastan the priest turns to the east, the west, the north and the south, and prays for each side. Varuzhan keeps this movement exactly: four stanzas, four sides, and in each stanza the same frame. "In the … part of the world let there be …; and when …, let there be …" We seem to be standing in the middle of a field with somebody who turns slowly round and holds out an open hand.

And look whom he blesses. Not "my village", not "my people": *the world*. The East and the West, which wage wars with one another; the cold North and the hot South. Nobody is left outside the circle.

Each side receives its own gift: peace, fertility, plenty, fruit. The order matters. Peace comes first, for without it none of the others is possible. A field that armies have crossed gives no wheat.

The most powerful image stands almost at the beginning. A furrow is the long cut a plough makes in the earth, and the poet calls it a *vein*. What runs in a vein? Blood, of course. But no, says the poem: let *sweat* flow here, not blood. Out of one comparison come two pictures, a battlefield and a ploughed field, and we are asked to choose.

Then the pictures grow lighter. Stars let fall dew, ears of corn turn into gold, the scythe *swims* through the wheat as if through the sea. All the senses are at work: we hear the call to prayer, we see gold, we taste honey and wine, and at the end we smell warm bread. The poem begins with a prayer and ends with a love song, and between them the whole work of the peasant's year has passed, from the furrow to the loaf.

Varuzhan was no peasant when he wrote this; he was a schoolteacher in Constantinople. He dreamed the village of his childhood back to life. Within a short time his own land was drenched with precisely the blood he had asked the earth to be spared. Friends managed to save the manuscript. So this quiet blessing reached us, like seed that somebody has carried through a fire in the palm of a hand.

## Words to know

- **furrow** — the long cut a plough makes in the soil.
- **granary** — a building where grain is kept.
- **scythe** — a tool with a long curved blade for cutting grain.
- **rite** — a fixed religious ceremony.

## Think about it

- Why does peace come first among the four blessings?
- If you were to write a fifth stanza, whom or what would you bless?`,
      hy: `Դանիել Վարուժանը (1884–1915) ծնվել է Սեբաստիայի մոտ գտնվող Բրգնիկ գյուղում, սովորել Վենետիկում և Գենտում և դարձել արևմտահայ մեծագույն բանաստեղծներից մեկը։ 1915-ի ապրիլին ձերբակալվեց և նույն ամառ սպանվեց Հայոց ցեղասպանության ժամանակ՝ երեսունմեկ տարեկանում։ Վերջին գիրքը՝ «Հացին երգը», տպագրվել է մահից հետո՝ 1921 թվականին։ Անդաստանը հայ եկեղեցու հին կարգ է, որի ժամանակ օրհնում են աշխարհի չորս կողմերն ու արտերը։

## Անդաստան

${varuzhan}

## Եթե արևմտահայերենը դժվար է

Բանաստեղծությունը գրված է արևմտահայերեն։ Մի քանի բանալի, և ամեն ինչ կբացվի.

- **թող ըլլա** — թող լինի.
- **կոչնակ** — զանգի կամ փայտե տախտակի ձայն, որը կանչում է աղոթքի.
- **ամեն աստղե ցող կայլակի** — ամեն աստղից ցող կաթի.
- **հասկ ձուլե ոսկի** — հասկը ոսկի ձուլի.
- **մեղրը փեթակներուն, գինին բաժակներուն** — փեթակների մեղրը, բաժակների գինին.
- **աղուն** — աղալու ցորեն, հացահատիկ։

Հիմա նորից կարդա, այս անգամ՝ բարձրաձայն։

## Կարդանք ուշադիր

Անդաստանի կարգի ժամանակ քահանան դառնում է դեպի արևելք, արևմուտք, հյուսիս ու հարավ և աղոթում ամեն կողմի համար։ Վարուժանը ճշգրիտ պահում է այդ շարժումը. չորս տուն, չորս կողմ, և ամեն տանը՝ նույն շրջանակը. «... կողմն աշխարհի ... թող ըլլա... ու երբ ..., ... թող ըլլա»։ Կարծես կանգնած ենք արտի մեջտեղում մեկի կողքին, որը դանդաղ պտտվում է և բաց ափը պարզում աշխարհին։

Եվ տես, թե ում է օրհնում։ Ոչ թե «իմ գյուղը», ոչ թե «իմ ժողովրդին», այլ *աշխարհը*։ Արևելքն ու Արևմուտքը, որոնք պատերազմում են իրար դեմ, ցուրտ Հյուսիսն ու տաք Հարավը։ Ոչ ոք շրջանից դուրս չի մնում։

Ամեն կողմ իր պարգևն է ստանում՝ խաղաղություն, բերրիություն, առատություն, պտղաբերում։ Հերթականությունը պատահական չէ։ Խաղաղությունն առաջինն է, որովհետև առանց դրա մյուսները հնարավոր չեն։ Արտը, որով բանակներ են անցել, ցորեն չի տալիս։

Ամենաուժեղ պատկերը գրեթե սկզբում է։ Ակոսը գութանի բացած երկար հետքն է հողի վրա, և բանաստեղծն այն *երակ* է անվանում։ Ի՞նչ է հոսում երակի մեջ։ Իհարկե՝ արյուն։ Բայց ո՛չ, ասում է բանաստեղծությունը, այստեղ թող *քրտինք* հոսի, ոչ թե արյուն։ Մեկ համեմատությունից երկու նկար է ծնվում՝ մարտադաշտն ու հերկած դաշտը, և մեզնից ընտրություն է պահանջվում։

Հետո պատկերները լուսավորվում են։ Աստղերից ցող է կաթում, հասկերը ոսկի են ձուլում, գերանդին *լողում* է ցորենի մեջ, ինչպես ծովում։ Բոլոր զգայարաններն են աշխատում. լսում ենք կոչնակը, տեսնում ոսկին, ճաշակում մեղրն ու գինին, իսկ վերջում զգում ենք տաք հացի բույրը։ Բանաստեղծությունը սկսվում է օրհներգով և ավարտվում սիրերգով, և դրանց միջև անցնում է գյուղացու տարվա ողջ աշխատանքը՝ ակոսից մինչև հաց։

Սա գրելիս Վարուժանը գյուղացի չէր, այլ ուսուցիչ Կոստանդնուպոլսում։ Նա երազով կյանքի էր կոչում իր մանկության գյուղը։ Քիչ անց նրա հայրենի հողը ողողվեց հենց այն արյունով, որից նա խնդրում էր զերծ պահել աշխարհը։ Ընկերներին հաջողվեց փրկել ձեռագիրը։ Այդպես այս մեղմ օրհնանքը հասել է մեզ՝ ինչպես սերմը, որը մեկը բռան մեջ անցկացրել է կրակի միջով։

## Բառարան

- **ակոս** — գութանի բացած երկար հետք հողի մեջ։
- **գերանդի** — երկար, կոր շեղբով գործիք խոտ ու հացահատիկ հնձելու համար։
- **օրհներգություն** — օրհնության, գովության երգ։
- **բերկրություն** — մեծ ուրախություն։

## Մտածի՛ր

- Ինչո՞ւ է խաղաղությունն առաջինը չորս օրհնանքների մեջ։
- Եթե հինգերորդ տունը գրեիր, ո՞ւմ կամ ի՞նչը կօրհնեիր։`,
      ru: `Даниэл Варужан (1884–1915) родился в деревне Бргник близ Себастии (Сивас), учился в Венеции и Генте и стал одним из величайших западноармянских поэтов. В апреле 1915 года его арестовали и тем же летом убили во время Геноцида армян; ему был тридцать один год. Последняя его книга, «Песнь хлеба», вышла после его смерти, в 1921 году. Андастан — старинный обряд армянской церкви, в котором благословляют четыре стороны света и поля.

## Перевод

*Близкий к оригиналу перевод без рифмы, сделан для этого приложения.*

${verse(`В восточной стороне мира
Пусть будет мир…
Пусть не кровь, а пот течёт
В широкой вене борозды;
И когда в каждой деревушке прозвучит зов к молитве,
Пусть будет гимн.

В западной стороне мира
Пусть будет плодородие…
Пусть с каждой звезды каплет роса
И каждый колос отливается золотом;
И когда овцы пасутся на горе,
Пусть будут ростки и цветы.

В северной стороне мира
Пусть будет изобилие…
В золотом море пшеницы
Пусть вечно плавает коса;
И когда откроется для зерна широкий амбар,
Пусть будет веселье.

В южной стороне мира
Пусть будет урожай плодов…
Пусть цветёт мёд в ульях,
Пусть льётся через край вино в чашах;
И когда невестки пекут добрый хлеб,
Пусть будет песнь любви.`)}

## Как звучит оригинал

${varuzhan.split("\n>\n")[0]}

*Вслух:* «Аревелян кохмн ашхархи / хахахутьюн тох элла…» Слово «хахахутьюн» значит «мир», а «тох элла» — «пусть будет».

## Читаем внимательно

Во время обряда священник обращается к востоку, западу, северу и югу и молится за каждую сторону. Варужан точно сохраняет это движение: четыре строфы, четыре стороны, и в каждой строфе одна и та же рамка — «в такой-то стороне мира пусть будет...; и когда..., пусть будет...». Мы словно стоим посреди поля рядом с человеком, который медленно поворачивается и протягивает раскрытую ладонь.

И посмотри, кого он благословляет. Не «мою деревню», не «мой народ», а *весь мир*. Восток и Запад, которые воюют друг с другом, холодный Север и жаркий Юг. Никто не остаётся вне круга.

Каждой стороне достаётся свой дар: мир, плодородие, изобилие, плоды. Порядок не случаен. Мир стоит первым, потому что без него невозможно остальное. Поле, по которому прошли войска, пшеницы не даёт.

Самый сильный образ — почти в начале. Борозда — длинный след плуга в земле, и поэт называет её *веной*. Что течёт в вене? Конечно, кровь. Нет, говорит стихотворение, пусть здесь течёт *пот*, а не кровь. Из одного сравнения рождаются две картины, поле битвы и вспаханное поле, и нам предлагают выбрать.

Дальше картины светлеют. Звёзды роняют росу, колосья отливаются золотом, коса *плывёт* в пшенице, как в море. Работают все чувства: мы слышим зов к молитве, видим золото, чувствуем вкус мёда и вина, а в конце — запах тёплого хлеба. Стихотворение начинается гимном и кончается песней любви, а между ними проходит весь труд крестьянского года, от борозды до каравая.

Когда Варужан это писал, он был не крестьянином, а учителем в Константинополе. Он мечтой возвращал к жизни деревню своего детства. Прошло совсем немного времени, и его родную землю залила та самая кровь, от которой он просил уберечь мир. Друзьям удалось спасти рукопись. Так это тихое благословение дошло до нас — как семена, которые кто-то пронёс в горсти сквозь огонь.

## Слова

- **борозда** — длинный след плуга в земле.
- **амбар** — постройка, где хранят зерно.
- **коса** — здесь: инструмент с длинным изогнутым лезвием для жатвы.
- **обряд** — церемония, совершаемая по установленному порядку.

## Подумай

- Почему из четырёх благословений первым стоит мир?
- Если бы ты писал пятую строфу, кого или что ты бы благословил?`,
    },
    [
      q(
        t("In Varuzhan's 'Andastan', the furrow is called a vein in which sweat, not blood, should flow. What is he wishing for?", "Վարուժանի «Անդաստանում» ակոսը երակ է կոչվում, որի մեջ թող քրտինք հոսի, ոչ թե արյուն։ Ի՞նչ է նա մաղթում։", "В «Андастане» Варужана борозда названа веной, в которой должен течь пот, а не кровь. Чего он желает?"),
        [
          t("That people should work the land and not fight over it", "Որ մարդիկ հողը մշակեն, ոչ թե կռվեն դրա համար", "Чтобы люди трудились на земле, а не воевали за неё"),
          t("That the summer should be hot", "Որ ամառը շոգ լինի", "Чтобы лето было жарким"),
          t("That peasants should rest more", "Որ գյուղացիները շատ հանգստանան", "Чтобы крестьяне больше отдыхали"),
        ],
        0,
        t("Sweat stands for labour, blood for war; the field must choose the first.", "Քրտինքն աշխատանքն է, արյունը՝ պատերազմը. արտը պետք է առաջինն ընտրի։", "Пот — это труд, кровь — война; поле должно выбрать первое."),
      ),
      q(
        t("Why does Varuzhan's 'Andastan' have exactly four stanzas?", "Ինչո՞ւ է Վարուժանի «Անդաստանը» կազմված ճիշտ չորս տնից։", "Почему в «Андастане» Варужана ровно четыре строфы?"),
        [
          t("One for each season of the year", "Մեկական՝ տարվա ամեն եղանակի համար", "По одной на каждое время года"),
          t("One for each member of a family", "Մեկական՝ ընտանիքի ամեն անդամի համար", "По одной на каждого члена семьи"),
          t("One for each kind of grain", "Մեկական՝ հացահատիկի ամեն տեսակի համար", "По одной на каждый вид зерна"),
          t("One for each side of the world, as in the church rite of blessing", "Մեկական՝ աշխարհի ամեն կողմի համար, ինչպես եկեղեցական օրհնության կարգում", "По одной на каждую сторону света, как в церковном обряде благословения"),
        ],
        3,
        t("The rite of Andastan blesses east, west, north and south, and the poem follows it.", "Անդաստանի կարգն օրհնում է արևելքը, արևմուտքը, հյուսիսն ու հարավը, և բանաստեղծությունը հետևում է դրան։", "Обряд андастана благословляет восток, запад, север и юг, и стихотворение следует за ним."),
      ),
      q(
        t("Whom does Daniel Varuzhan bless in 'Andastan'?", "Ո՞ւմ է օրհնում Դանիել Վարուժանն «Անդաստանում»։", "Кого благословляет Даниэл Варужан в «Андастане»?"),
        [
          t("Only his native village", "Միայն իր հայրենի գյուղը", "Только родную деревню"),
          t("The whole world", "Ամբողջ աշխարհը", "Весь мир"),
          t("Only soldiers", "Միայն զինվորներին", "Только воинов"),
        ],
        1,
        t("Each stanza names a side of 'the world', leaving no one out.", "Ամեն տունը նշում է «աշխարհի» մի կողմը և ոչ ոքի դուրս չի թողնում։", "Каждая строфа называет одну из сторон «мира», никого не исключая."),
      ),
      match(
        t("In 'Andastan', match each side of the world with the blessing Varuzhan gives it.", "«Անդաստանում» աշխարհի ամեն կողմին զուգակցի՛ր նրան մաղթված պարգևը։", "Соедини стороны света в «Андастане» с тем, чего желает им Варужан."),
        [
          [t("East", "Արևելք", "Восток"), t("peace", "խաղաղություն", "мир")],
          [t("West", "Արևմուտք", "Запад"), t("fertile earth", "բերրիություն", "плодородие")],
          [t("North", "Հյուսիս", "Север"), t("plenty of grain", "առատություն", "изобилие")],
          [t("South", "Հարավ", "Юг"), t("fruit", "պտղաբերում", "плоды")],
        ],
        t("Peace comes first because every other gift depends on it.", "Խաղաղությունն առաջինն է, որովհետև մյուս բոլոր պարգևները դրանից են կախված։", "Мир стоит первым, потому что от него зависят все остальные дары."),
      ),
    ],
    15,
  ),
];
