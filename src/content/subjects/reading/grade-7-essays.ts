import { lesson, match, order, q, t } from "../../types";
import { en, hy, ru } from "./page";

export const essays = [
  lesson(
    "of-studies",
    ["Of Studies — Francis Bacon", "Ուսման մասին — Ֆրենսիս Բեկոն", "О занятиях науками — Фрэнсис Бэкон"],
    {
      en: ["Follow Bacon's argument about why and how to read", "Apply his three kinds of books to your own reading"],
      hy: ["Հետևել Բեկոնի մտքին, թե ինչու և ինչպես կարդալ", "Նրա երեք տեսակի գրքերը գտնել քո ընթերցածի մեջ"],
      ru: ["Проследить мысль Бэкона о том, зачем и как читать", "Применить его три вида книг к своему чтению"],
    },
    {
      en: en(
        "Francis Bacon (1561–1626) was an English philosopher and statesman, one of the first writers of essays in English. *Of Studies* opened his little book of 1597; he enlarged it in 1625. Abridged and put into modern English for this app; the words in quotation marks are Bacon's own.",
        `
Why do we study? Bacon gives three answers in one line: "Studies serve for delight, for ornament, and for ability."

We study for delight when we are alone and at rest. We study for ornament when we talk with others, and what we have read makes our speech brighter. We study for ability when we have to judge and decide. A clever man without learning can manage one separate matter after another; but the broad plan, the view of the whole, comes best from those who have studied.

Yet each of these good things can spoil. To spend too much time on studies is laziness in disguise. To use them too much for ornament is showing off. To judge everything only by the rules in books is the foolishness of a scholar.

Nature needs study, and study needs experience. Our natural gifts are like wild plants: they need pruning. And books by themselves give directions that are far too general, until life sets limits to them. Crafty people despise studies, simple people admire them, and wise people use them. For books do not teach their own use; that is a wisdom outside them and above them, won by looking around.

How, then, should one read?

"Read not to contradict and confute; nor to believe and take for granted; nor to find talk and discourse; but to weigh and consider."

Not every book deserves the same labour. "Some books are to be tasted, others to be swallowed, and some few to be chewed and digested." That is, some should be read only in parts; others read through, but without great care; and a few read whole, with diligence and attention. There are even books which you may let somebody else read for you and take a summary, but only the less important ones; for books boiled down are like common distilled water, flat things without taste.

"Reading maketh a full man; conference a ready man; and writing an exact man." Reading fills the mind. Conversation teaches us to find the right word at once. Writing makes us precise, because a vague thought will not lie down on paper. So if a man writes little, he needs a great memory; if he talks little with others, he needs a quick wit; and if he reads little, he needs much cunning, to seem to know what he does not.

Different studies feed different sides of us. Histories make people wise, poets make them inventive, mathematics subtle, natural philosophy deep, moral philosophy serious, logic and rhetoric able to argue.

And there is a comfort in this for everyone. As every weakness of the body has its exercise (walking for the stomach, riding for the head), so every weakness of the mind has its study. Is your attention always running away? Take up mathematics: if your thoughts wander for only a moment in a proof, you must begin again. Do you find it hard to see differences between things? Study those who split hairs. Are you slow to bring one fact to support another? Study the cases of lawyers.

So every defect of the mind may have its own medicine.`,
        ["**ornament** — something that makes a thing look beautiful", "**to prune** — to cut branches so that a plant grows better", "**to confute** — to prove wrong", "**conference** — here: conversation, discussion", "**diligence** — careful, steady work"],
        ["Name one book you have 'tasted', one you have 'swallowed' and one worth 'chewing'.", "Bacon warns against reading only summaries. Is he right in our time?"],
      ),
      hy: hy(
        "Ֆրենսիս Բեկոնը (1561–1626) անգլիացի փիլիսոփա և պետական գործիչ էր, անգլերեն առաջին էսսեագիրներից մեկը։ «Ուսման մասին» էսսեն բացում էր նրա 1597-ի փոքրիկ գիրքը, իսկ 1625-ին նա այն ընդարձակեց։ Կրճատված և պարզ լեզվով պատմված է այս հավելվածի համար։",
        `
Ինչո՞ւ ենք սովորում։ Բեկոնը մեկ տողով երեք պատասխան է տալիս՝ հաճույքի, զարդի և կարողության համար։

Հաճույքի համար ենք սովորում, երբ մենակ ենք և հանգիստ։ Զարդի համար՝ երբ զրուցում ենք, և կարդացածը պայծառացնում է մեր խոսքը։ Կարողության համար՝ երբ պետք է դատել ու որոշել։ Ճարպիկ, բայց չսովորած մարդը կարող է առանձին-առանձին գործեր անել, բայց ընդհանուր ծրագիրը, ամբողջի տեսողությունն ամենից լավ գալիս է նրանցից, ովքեր սովորել են։

Սակայն այս բարիքներից ամեն մեկը կարող է փչանալ։ Չափից շատ ժամանակ տալ ուսմանը քողարկված ծուլություն է։ Չափից շատ զարդարվել դրանով՝ ցուցամոլություն։ Ամեն ինչ միայն գրքի կանոններով դատել՝ գիտնականի հիմարություն։

Բնությունն ուսման կարիք ունի, ուսումը՝ փորձի։ Մեր բնական ձիրքերը վայրի բույսերի պես են, էտել է պետք։ Իսկ գրքերն ինքնին շատ ընդհանուր ցուցումներ են տալիս, մինչև կյանքը դրանց սահման դնի։ Խորամանկներն արհամարհում են ուսումը, միամիտները հիանում են դրանով, իսկ իմաստունները օգտագործում են այն։ Չէ՞ որ գրքերը չեն սովորեցնում, թե ինչպես օգտվել իրենցից. դա գրքերից դուրս ու վեր մի իմաստություն է, որ ձեռք է բերվում շուրջը նայելով։

Ուրեմն ինչպե՞ս կարդալ։

Կարդա՛ ոչ թե հակաճառելու ու հերքելու համար, ոչ թե կուրորեն հավատալու, ոչ էլ խոսելու նյութ գտնելու, այլ կշռելու և խորհելու։

Ամեն գիրք նույն աշխատանքին արժանի չէ։ Կան գրքեր, որ պետք է համտեսել, կան, որ պետք է կուլ տալ, և քչերը, որ պետք է ծամել ու մարսել։ Այսինքն՝ մի մասը կարելի է կարդալ հատվածաբար, մյուսները՝ մինչև վերջ, բայց առանց մեծ ջանքի, իսկ մի քանիսը՝ ամբողջությամբ, ջանասիրությամբ և ուշադիր։ Նույնիսկ կան գրքեր, որ կարող ես ուրիշին տալ, որ կարդա և քեզ համառոտը պատմի, բայց միայն ամենաանկարևորները. եռացրած-քամած գիրքը թորած ջրի պես անհամ է։

Ընթերցանությունը մարդուն լիքն է դարձնում, զրույցը՝ պատրաստ, գրելը՝ ճշգրիտ։ Կարդալը լցնում է միտքը։ Զրույցը սովորեցնում է միանգամից գտնել պետքական բառը։ Գրելը ճշտության է վարժեցնում, որովհետև մշուշոտ միտքը թղթին չի պառկում։ Ուրեմն ով քիչ է գրում, մեծ հիշողություն պետք է ունենա, ով քիչ է զրուցում՝ արագ խելք, իսկ ով քիչ է կարդում՝ շատ խորամանկություն, որ իմացող երևա այնտեղ, որտեղ չգիտի։

Տարբեր գիտելիքներ մեր տարբեր կողմերն են սնում։ Պատմությունը մարդուն իմաստուն է դարձնում, պոեզիան՝ հնարամիտ, մաթեմատիկան՝ նրբամիտ, բնափիլիսոփայությունը՝ խոր, բարոյագիտությունը՝ լուրջ, տրամաբանությունն ու ճարտասանությունը՝ վիճելու ընդունակ։

Եվ սրա մեջ մխիթարություն կա բոլորի համար։ Ինչպես մարմնի ամեն թուլություն իր վարժությունն ունի (ստամոքսին քայլելն է օգնում, գլխին՝ ձիավարությունը), այնպես էլ մտքի ամեն թուլություն՝ իր ուսումը։ Ուշադրությունդ անընդհատ փախչո՞ւմ է։ Մաթեմատիկայո՛վ զբաղվիր. եթե ապացույցի ժամանակ միտքդ մի պահ շեղվի, ստիպված կլինես նորից սկսել։ Դժվա՞ր ես տեսնում իրերի տարբերությունը։ Կարդա՛ նրանց, ովքեր մազն էլ են կիսում։ Չե՞ս կարողանում մի փաստով մյուսն ապացուցել։ Ուսումնասիրի՛ր փաստաբանների գործերը։

Այդպես մտքի ամեն արատ կարող է իր դեղն ունենալ։`,
        ["**ձիրք** — բնատուր ընդունակություն", "**էտել** — կտրել ավելորդ ճյուղերը, որ բույսը լավ աճի", "**հերքել** — ապացուցել, որ սխալ է", "**ցուցամոլություն** — ուրիշներին ցույց տալու, պարծենալու սեր", "**ճարտասանություն** — գեղեցիկ և համոզիչ խոսելու արվեստ"],
        ["Նշի՛ր մի գիրք, որը «համտեսել» ես, մեկը, որը «կուլ ես տվել», և մեկը, որն արժե «ծամել»։", "Բեկոնը զգուշացնում է միայն համառոտագրեր կարդալուց։ Մեր օրերում նա ճի՞շտ է։"],
      ),
      ru: ru(
        "Фрэнсис Бэкон (1561–1626) — английский философ и государственный деятель, один из первых эссеистов, писавших по-английски. Эссе «О занятиях науками» открывало его книжечку 1597 года; в 1625-м он его расширил. Сокращённо, в пересказе современным языком для этого приложения.",
        `
Зачем мы учимся? Бэкон в одной строке даёт три ответа: ради удовольствия, ради украшения и ради умения.

Ради удовольствия мы учимся, когда остаёмся одни и отдыхаем. Ради украшения — когда беседуем и прочитанное делает нашу речь ярче. Ради умения — когда нужно судить и решать. Ловкий, но неучёный человек справится с отдельными делами, одним за другим; но общий замысел, взгляд на целое лучше всего удаются тем, кто учился.

Однако каждое из этих благ можно испортить. Отдавать учению слишком много времени — это переодетая лень. Слишком украшать себя им — хвастовство. Судить обо всём только по книжным правилам — чудачество учёного.

Природе нужно учение, а учению — опыт. Природные дарования похожи на дикие растения: их надо подрезать. А книги сами по себе дают слишком общие указания, пока жизнь не поставит им границы. Хитрецы презирают учение, простаки им восхищаются, мудрые им пользуются. Ведь книги не учат, как ими пользоваться: это мудрость вне их и выше их, и добывают её, глядя вокруг.

Как же читать?

Читай не затем, чтобы противоречить и опровергать; не затем, чтобы верить на слово; и не затем, чтобы найти тему для болтовни, — а чтобы взвешивать и размышлять.

Не всякая книга заслуживает одинакового труда. Одни книги надо только отведать, другие — проглотить, и лишь немногие — разжевать и переварить. То есть одни читают частями, другие — до конца, но без особого усердия, а немногие — целиком, прилежно и внимательно. Есть даже книги, которые можно поручить прочесть другому и взять у него краткое изложение, но только самые неважные: выпаренная книга безвкусна, как дистиллированная вода.

Чтение делает человека полным, беседа — находчивым, а письмо — точным. Чтение наполняет ум. Беседа учит сразу находить нужное слово. Письмо приучает к точности, потому что туманная мысль на бумагу не ложится. Поэтому, кто мало пишет, тому нужна большая память; кто мало беседует — быстрый ум; а кто мало читает — немалая хитрость, чтобы казаться знающим.

Разные занятия питают в нас разное. История делает людей мудрыми, поэзия — изобретательными, математика — тонкими, философия природы — глубокими, философия нравственная — серьёзными, логика и риторика — умелыми в споре.

И в этом есть утешение для каждого. Как у всякой слабости тела есть своё упражнение (желудку полезна ходьба, голове — верховая езда), так и у всякой слабости ума есть своё занятие. Внимание вечно убегает? Берись за математику: стоит мысли отвлечься на миг посреди доказательства — и начинай сначала. Трудно видеть различия? Читай тех, кто расщепляет волосок. Не умеешь одним фактом подкрепить другой? Изучай дела юристов.

Так для каждого изъяна ума может найтись своё лекарство.`,
        ["**дарование** — природная способность, талант", "**опровергать** — доказывать, что нечто неверно", "**прилежно** — старательно", "**риторика** — искусство убедительной речи", "**изъян** — недостаток"],
        ["Назови книгу, которую ты «отведал(а)», ту, что «проглотил(а)», и ту, которую стоит «разжевать».", "Бэкон предостерегает от чтения одних пересказов. Прав ли он в наше время?"],
      ),
    },
    [
      q(
        t("In Bacon's essay 'Of Studies', which books should be 'chewed and digested'?", "Բեկոնի «Ուսման մասին» էսսեում ո՞ր գրքերն է պետք «ծամել ու մարսել»։", "Какие книги, по эссе Бэкона «О занятиях науками», надо «разжевать и переварить»?"),
        [t("All books without exception", "Բոլոր գրքերն առանց բացառության", "Все книги без исключения"), t("The few that deserve full attention", "Այն քչերը, որոնք արժանի են լրիվ ուշադրության", "Те немногие, что достойны полного внимания"), t("The shortest ones", "Ամենակարճերը", "Самые короткие"), t("Cookery books", "Խոհարարական գրքերը", "Кулинарные книги")],
        1,
        t("Eating is a metaphor: chewing means slow, careful reading.", "Ուտելը փոխաբերություն է. ծամելը դանդաղ ու ուշադիր կարդալն է։", "Еда здесь метафора: разжёвывать — значит читать медленно и внимательно."),
      ),
      q(
        t("With what purpose does Bacon advise us to read in 'Of Studies'?", "Ի՞նչ նպատակով է Բեկոնը խորհուրդ տալիս կարդալ «Ուսման մասին» էսսեում։", "С какой целью советует читать Бэкон в эссе «О занятиях науками»?"),
        [t("To win every argument", "Ամեն վեճում հաղթելու", "Чтобы побеждать в каждом споре"), t("To believe every word of the author", "Հեղինակի ամեն խոսքին հավատալու", "Чтобы верить каждому слову автора"), t("To weigh and think over what is read", "Կարդացածը կշռելու և դրա շուրջ խորհելու", "Чтобы взвешивать и обдумывать прочитанное")],
        2,
        t("He rejects both stubborn quarrelling and blind trust.", "Նա մերժում է և՛ համառ հակաճառելը, և՛ կույր հավատը։", "Он отвергает и упрямый спор, и слепую веру."),
      ),
      q(
        t("Why does Bacon recommend mathematics to a person with wandering attention in 'Of Studies'?", "Ինչո՞ւ է Բեկոնը «Ուսման մասին» էսսեում ցրված ուշադրություն ունեցողին մաթեմատիկա խորհուրդ տալիս։", "Почему Бэкон в эссе «О занятиях науками» советует рассеянному человеку математику?"),
        [t("A moment's distraction in a proof forces one to start again", "Ապացույցի ժամանակ մի պահ շեղվելը ստիպում է նորից սկսել", "Миг рассеянности в доказательстве заставляет начать сначала"), t("It is the easiest science", "Ամենահեշտ գիտությունն է", "Это самая лёгкая наука"), t("It has no difficult words", "Դժվար բառեր չունի", "В ней нет трудных слов")],
        0,
        t("The subject itself trains the attention that is missing.", "Առարկան ինքը մարզում է պակասող ուշադրությունը։", "Сам предмет тренирует недостающее внимание."),
      ),
      match(
        t("Match the activity with what it gives a person, according to Bacon's 'Of Studies'.", "Ըստ Բեկոնի «Ուսման մասին» էսսեի՝ միացրո՛ւ զբաղմունքն ու դրա տվածը։", "Соедини занятие и то, что оно даёт человеку, по эссе Бэкона «О занятиях науками»."),
        [
          [t("Reading", "Ընթերցանություն", "Чтение"), t("a full mind", "լիքը միտք", "полнота ума")],
          [t("Conversation", "Զրույց", "Беседа"), t("quick readiness", "արագ պատրաստություն", "находчивость")],
          [t("Writing", "Գրել", "Письмо"), t("exactness", "ճշգրտություն", "точность")],
        ],
      ),
    ],
    20,
  ),
  lesson(
    "seneca-on-time",
    ["On Saving Time (Letter 1) — Seneca", "Ժամանակի մասին (նամակ 1) — Սենեկա", "О времени (письмо 1) — Сенека"],
    {
      en: ["Understand why Seneca calls time our only possession", "Look honestly at how your own day is spent"],
      hy: ["Հասկանալ, թե ինչու է Սենեկան ժամանակը մեր միակ ունեցվածքը համարում", "Անկեղծ նայել, թե ինչի վրա է գնում քո օրը"],
      ru: ["Понять, почему Сенека называет время единственной нашей собственностью", "Честно посмотреть, на что уходит твой день"],
    },
    {
      en: en(
        "Seneca (about 4 BC – AD 65) was a Roman statesman and Stoic philosopher. In his last years he wrote 124 surviving letters to his younger friend Lucilius. This is the first of them, retold from the Latin for this app and slightly shortened.",
        `
Seneca greets his Lucilius.

Do so, my dear Lucilius: claim yourself back for yourself. Gather and guard the time that until now was taken from you by force, or stolen, or simply slipped through your fingers. Believe me, it is just as I write. Some hours are torn from us, some are quietly removed, and some flow away by themselves. But the most shameful loss is the one caused by carelessness. Look closely, and you will see: the greater part of life passes while we are doing badly, a great part while we are doing nothing, and the whole of it while we are doing something other than what we should.

Whom can you show me who puts any price on time? Who knows the value of a day? Who understands that he is dying a little every day? This is our mistake: we look at death as something ahead of us, while a large part of it is already behind. All the years that have passed are in its hands.

So do what you write to me that you are doing: hold every hour in your arms. If you lay your hand on today, you will depend less on tomorrow. While we are putting things off, life runs by.

Everything, Lucilius, belongs to others; only time is ours. Nature has given us this one thing to own, a fleeting and slippery thing, and anyone who wishes can take it from us. And how foolish people are! When they receive some small and cheap object, which can easily be replaced, they agree that they owe something for it. But nobody who has been given time thinks himself in debt, although this is the one thing that even a grateful person cannot give back.

Perhaps you will ask what I do, I who am preaching to you. I will confess honestly: I am like a man who lives well but keeps careful accounts. I cannot say that I lose nothing; but I can tell you what I lose, and why, and how. I can give you the reasons for my poverty. My case is the same as that of many people who have become poor through no fault of their own: everybody forgives them, and nobody comes to help.

What then? I do not think a person poor if the little he has left is enough for him. But you, I would rather you kept what is yours; and you will begin in good time. For, as our ancestors used to say, it is too late to be sparing when you have reached the bottom of the jar. What remains there is not only very little, but also the worst.

Farewell.

### A note

Seneca uses the language of money: loss, price, debt, accounts, poverty. The surprise is that he applies it to something that cannot be put into a purse. We watch over our coins and give away our hours without looking. A letter written almost two thousand years ago asks a very simple thing: at the end of the day, at least know where the day went.`,
        ["**Stoic** — a follower of a school of philosophy that taught calm, reason and self-control", "**carelessness** — lack of attention", "**fleeting** — passing very quickly", "**accounts** — a record of what is received and spent", "**sparing** — using only a little, saving"],
        ["Keep 'accounts' of one evening: what was torn from you, what was stolen, what slipped away?", "Do you agree that resting can also be time well spent? What would you answer Seneca?"],
      ),
      hy: hy(
        "Սենեկան (մ․թ․ա․ մոտ 4 – մ․թ․ 65) հռոմեացի պետական գործիչ և ստոիկ փիլիսոփա էր։ Կյանքի վերջին տարիներին նա նամակներ էր գրում կրտսեր ընկերոջը՝ Լուցիլիուսին. պահպանվել է 124-ը։ Սա դրանցից առաջինն է՝ լատիներենից պատմված այս հավելվածի համար, փոքր կրճատումներով։",
        `
Սենեկան ողջունում է իր Լուցիլիուսին։

Այդպես էլ արա, սիրելի՛ Լուցիլիուս. ինքդ քեզ հե՛տ նվաճիր քեզ համար։ Հավաքի՛ր և պահպանի՛ր այն ժամանակը, որը մինչև հիմա կա՛մ ուժով խլում էին քեզնից, կա՛մ գողանում, կա՛մ ինքն էր սահում մատներիդ արանքով։ Հավատա՛, ճիշտ այնպես է, ինչպես գրում եմ. որոշ ժամեր մեզնից պոկում են, որոշները՝ աննկատ վերցնում, որոշներն էլ իրենք են հոսում-գնում։ Բայց ամենաամոթալի կորուստն անփութությունից է։ Ուշադի՛ր նայիր և կտեսնես. կյանքի մեծագույն մասն անցնում է վատ գործերի վրա, մեծ մասը՝ անգործության, իսկ ամբողջ կյանքը՝ ոչ այն բանի վրա, ինչ պետք է։

Ո՞ւմ ցույց կտաս ինձ, որ գին դնի ժամանակին, իմանա օրվա արժեքը, հասկանա, որ ամեն օր մի քիչ մեռնում է։ Մեր սխալն այն է, որ մահը մեր առջևում ենք տեսնում, մինչդեռ դրա մեծ մասն արդեն հետևում է։ Անցած բոլոր տարիները նրա ձեռքում են։

Ուրեմն արա՛ այն, ինչ գրում ես, թե անում ես. գրկի՛ր ամեն ժամը։ Եթե ձեռքդ դնես այսօրվա վրա, ավելի քիչ կախված կլինես վաղվանից։ Մինչ մենք հետաձգում ենք, կյանքն անցնում է կողքով։

Ամեն ինչ, Լուցիլիո՛ւս, ուրիշինն է, միայն ժամանակն է մերը։ Բնությունը մեզ այս մի բանն է տվել որպես սեփականություն՝ վազող ու սայթաքուն մի բան, և ով ուզենա, կարող է խլել։ Եվ որքա՜ն անխելք են մարդիկ։ Երբ ստանում են մի չնչին, էժան իր, որը հեշտ է փոխարինել, ընդունում են, որ պարտք են։ Իսկ ում ժամանակ են տվել, նրանցից ոչ ոք իրեն պարտապան չի համարում, թեև դա միակ բանն է, որ երախտապարտ մարդն էլ չի կարող վերադարձնել։

Գուցե հարցնես, թե ինչ եմ անում ես, որ քեզ քարոզ եմ կարդում։ Անկեղծ կխոստովանեմ. ես նման եմ մի մարդու, որ լայն է ապրում, բայց հաշիվը խնամքով պահում։ Չեմ կարող ասել, թե ոչինչ չեմ կորցնում, բայց կարող եմ ասել՝ ինչ եմ կորցնում, ինչու և ինչպես։ Կարող եմ բացատրել իմ աղքատության պատճառները։ Իմ վիճակն էլ այն շատերի պես է, ովքեր առանց իրենց մեղքի են աղքատացել. բոլորը ներում են, ոչ ոք չի օգնում։

Ի՞նչ արած։ Աղքատ չեմ համարում նրան, ում մնացած քիչը բավական է։ Բայց կուզեի, որ դու քո ունեցածը պահեիր. և ժամանակին կսկսես։ Որովհետև, ինչպես ասում էին մեր նախնիները, ուշ է խնայելը, երբ կարասի հատակին ես հասել։ Այնտեղ մնում է ոչ միայն ամենաքիչը, այլև ամենավատը։

Ողջ լեր։

### Մի դիտողություն

Սենեկան խոսում է փողի լեզվով՝ կորուստ, գին, պարտք, հաշիվ, աղքատություն։ Անակնկալն այն է, որ այդ լեզուն կիրառում է մի բանի նկատմամբ, որը քսակի մեջ չես դնի։ Մետաղադրամներին հսկում ենք, իսկ ժամերն առանց նայելու բաժանում։ Գրեթե երկու հազար տարի առաջ գրված նամակը շատ պարզ բան է խնդրում. օրվա վերջում գոնե իմացի՛ր, թե ուր գնաց օրը։`,
        ["**ստոիկ** — փիլիսոփայական դպրոցի հետևորդ, որ սովորեցնում էր հանգստություն, բանականություն և ինքնատիրապետում", "**անփութություն** — անհոգ, անուշադիր վերաբերմունք", "**պարտապան** — մարդ, որը պարտք ունի", "**ողջ լեր** — «առո՛ղջ եղիր», հին հրաժեշտի խոսք"],
        ["Մի երեկոյի «հաշիվը» պահի՛ր. ի՞նչն էին խլել, ի՞նչն էին գողացել, ի՞նչն էր սահել-գնացել։", "Համաձա՞յն ես, որ հանգիստն էլ կարող է լավ անցկացրած ժամանակ լինել։ Ի՞նչ կպատասխանեիր Սենեկային։"],
      ),
      ru: ru(
        "Сенека (около 4 г. до н. э. – 65 г. н. э.) — римский государственный деятель и философ-стоик. В последние годы жизни он писал письма младшему другу Луцилию; сохранилось 124. Это первое из них, в пересказе с латыни для этого приложения, с небольшими сокращениями.",
        `
Сенека приветствует своего Луцилия.

Так и поступай, мой Луцилий: отвоюй себя для себя самого. Собирай и береги время, которое до сих пор у тебя отнимали силой, или крали, или которое само утекало сквозь пальцы. Поверь, всё именно так, как я пишу: одни часы у нас вырывают, другие тихонько уносят, третьи утекают сами. Но всего позорнее потеря по нашей собственной небрежности. Вглядись: бо́льшая часть жизни уходит на дурные дела, немалая — на безделье, а вся жизнь — не на то, что нужно.

Кого ты укажешь мне, кто ценил бы время? Кто знал бы, чего стоит день, и понимал, что умирает понемногу каждый день? В том и ошибка наша, что мы видим смерть впереди, а большая часть её уже за спиной. Все прошедшие годы — в её руках.

Поступай же так, как ты мне пишешь: держи в объятиях каждый час. Наложишь руку на сегодняшний день — меньше будешь зависеть от завтрашнего. Пока мы откладываем, жизнь пробегает мимо.

Всё у нас, Луцилий, чужое, одно лишь время наше. Только его дала нам природа во владение, скользкое и текучее, и отнимает его у нас кто хочет. А как неразумны люди! Получив какую-нибудь ничтожную, дешёвую вещь, которую легко возместить, они признают себя в долгу. Но никто из тех, кому подарили время, не считает себя должником, хотя это единственное, чего не вернёт даже благодарный.

Ты, может быть, спросишь, как поступаю я сам, раз уж берусь поучать. Признаюсь честно: я как человек, который живёт широко, но счёт ведёт тщательно. Не могу сказать, что ничего не теряю; зато могу сказать, что теряю, почему и как. Могу назвать причины своей бедности. Со мной то же, что со многими, кто обеднел не по своей вине: все прощают, никто не помогает.

Что ж! Не считаю бедным того, кому хватает той малости, что осталась. Но ты лучше береги своё, и начнёшь как раз вовремя. Ведь, как говорили наши предки, поздно быть бережливым, когда дошёл до дна кувшина. Там остаётся не только самая малость, но и самое скверное.

Будь здоров.

### Замечание

Сенека говорит языком денег: потеря, цена, долг, счёт, бедность. Неожиданность в том, что он прилагает его к вещи, которую не положишь в кошелёк. Монеты мы стережём, а часы раздаём не глядя. Письмо, написанное почти две тысячи лет назад, просит о самом простом: в конце дня хотя бы знай, куда ушёл день.`,
        ["**стоик** — последователь философской школы, учившей спокойствию, разуму и самообладанию", "**небрежность** — отсутствие внимания и заботы", "**возместить** — вернуть, заменить", "**должник** — тот, кто что-то должен", "**бережливый** — тот, кто не тратит зря"],
        ["Составь «счёт» одного вечера: что у тебя отняли, что украли, что утекло само?", "Согласен ли ты, что отдых тоже может быть хорошо потраченным временем? Что бы ты ответил(а) Сенеке?"],
      ),
    },
    [
      q(
        t("In his first letter to Lucilius, which loss of time does Seneca find most shameful?", "Լուցիլիուսին գրած առաջին նամակում ժամանակի ո՞ր կորուստն է Սենեկան ամենաամոթալին համարում։", "Какую потерю времени Сенека в первом письме к Луцилию считает самой позорной?"),
        [t("Time taken by force", "Ուժով խլվածը", "Отнятое силой"), t("Time given to friends", "Ընկերներին տվածը", "Отданное друзьям"), t("Time lost in sleep", "Քնի վրա գնացածը", "Ушедшее на сон"), t("Time lost through our own carelessness", "Մեր իսկ անփութության պատճառով կորցրածը", "Потерянное по собственной небрежности")],
        3,
        t("Others may rob us, but here we ourselves are to blame.", "Ուրիշները կարող են խլել, բայց այստեղ մեղավորը մենք ենք։", "Другие могут нас обокрасть, но здесь виноваты мы сами."),
      ),
      q(
        t("What does Seneca mean in his first letter when he compares himself to a man who 'keeps careful accounts'?", "Ի՞նչ նկատի ունի Սենեկան առաջին նամակում, երբ իրեն համեմատում է «հաշիվը խնամքով պահող» մարդու հետ։", "Что имеет в виду Сенека в первом письме, сравнивая себя с человеком, который «тщательно ведёт счёт»?"),
        [t("He knows what he spends his time on, even when he loses it", "Նա գիտի, թե ինչի վրա է գնում իր ժամանակը, նույնիսկ երբ կորցնում է", "Он знает, на что уходит его время, даже когда теряет его"), t("He never wastes a minute", "Նա երբեք ոչ մի րոպե չի վատնում", "Он никогда не теряет ни минуты"), t("He is saving money for old age", "Նա փող է խնայում ծերության համար", "Он копит деньги на старость")],
        0,
        t("He does not claim to be perfect, only honest with himself.", "Նա չի ասում, թե կատարյալ է, միայն ինքն իր հետ ազնիվ է։", "Он не называет себя безупречным, а лишь честен с собой."),
      ),
      q(
        t("Why, in Seneca's first letter, can time never be repaid?", "Ինչո՞ւ, ըստ Սենեկայի առաջին նամակի, ժամանակի պարտքը հնարավոր չէ վերադարձնել։", "Почему, по первому письму Сенеки, долг временем невозможно вернуть?"),
        [t("Because people are always ungrateful", "Որովհետև մարդիկ միշտ ապերախտ են", "Потому что люди всегда неблагодарны"), t("Because it is too expensive to buy", "Որովհետև շատ թանկ է գնելու համար", "Потому что его слишком дорого купить"), t("Because an hour that has passed cannot be given back by anyone", "Որովհետև անցած ժամը ոչ ոք չի կարող հետ տալ", "Потому что прошедший час не вернёт никто")],
        2,
        t("Even a grateful person has nothing to return it with.", "Երախտապարտ մարդն էլ չունի այն վերադարձնելու միջոց։", "Даже благодарному человеку нечем его вернуть."),
      ),
      match(
        t("Match Seneca's 'money words' in his first letter with their meaning for time.", "Միացրո՛ւ Սենեկայի առաջին նամակի «փողի բառերը» ժամանակի մասին իմաստի հետ։", "Соедини «денежные слова» первого письма Сенеки с их значением для времени."),
        [
          [t("debt", "պարտք", "долг"), t("an hour somebody gave you", "ժամը, որ քեզ մեկը տվել է", "час, который тебе подарили")],
          [t("accounts", "հաշիվ", "счёт"), t("knowing where the day went", "իմանալ՝ ուր գնաց օրը", "знание, куда ушёл день")],
          [t("the bottom of the jar", "կարասի հատակը", "дно кувшина"), t("the end of life, when it is late to save", "կյանքի վերջը, երբ ուշ է խնայելը", "конец жизни, когда беречь поздно")],
        ],
      ),
    ],
    20,
  ),
  lesson(
    "the-sparrow",
    ["The Sparrow and The Beggar — Ivan Turgenev", "Ճնճղուկը և Մուրացկանը — Իվան Տուրգենև", "Воробей и Нищий — Иван Тургенев"],
    {
      en: ["Learn what a poem in prose is", "Find the thought that grows out of a small scene"],
      hy: ["Իմանալ, թե ինչ է արձակ բանաստեղծությունը", "Գտնել փոքրիկ տեսարանից ծնվող միտքը"],
      ru: ["Узнать, что такое стихотворение в прозе", "Найти мысль, которая вырастает из маленькой сцены"],
    },
    {
      en: en(
        "In the last years of his life the Russian novelist Ivan Turgenev (1818–1883) wrote short 'poems in prose': half a page long, without rhyme, but with the density of verse. Both of these date from 1878. Translated for this app.",
        `
### The Sparrow

I was coming home from hunting and walking along a garden avenue. My dog ran in front of me.

Suddenly he shortened his steps and began to creep, as if he scented game ahead.

I looked along the avenue and saw a young sparrow, with yellow at its beak and down on its head. It had fallen from the nest (the wind was shaking the birches of the avenue hard) and sat without moving, helplessly spreading its hardly sprouted little wings.

My dog was slowly drawing near, when all at once, darting from a tree close by, an old black-breasted sparrow fell like a stone right in front of his muzzle, and, all ruffled, twisted out of shape, with a desperate and pitiful squeak, hopped once or twice towards the open mouth full of teeth.

It had thrown itself down to save, it was shielding its child with its own body… but its whole small frame was trembling with terror, its little voice had grown wild and hoarse, it was fainting, it was sacrificing itself!

What an enormous monster the dog must have seemed to it! And still it could not stay on its high, safe branch… A force stronger than its will had flung it down.

My Trésor stopped, and backed away… It seems that he, too, recognised that force.

I hurried to call off the embarrassed dog, and went away, full of reverence.

Yes, do not laugh. I felt reverence for that small heroic bird, for its rush of love.

Love, I thought, is stronger than death and the fear of death. Only by it, only by love, does life hold together and move.

### The Beggar

I was walking along the street… a beggar stopped me, a frail old man.

Inflamed, watery eyes, blue lips, rough rags, unclean sores… Oh, how hideously poverty had gnawed this unhappy creature!

He held out to me a red, swollen, dirty hand. He groaned, he mumbled for help.

I began to search through all my pockets… No purse, no watch, not even a handkerchief… I had taken nothing with me.

And the beggar was waiting… and his outstretched hand swayed and trembled weakly.

Lost and ashamed, I firmly pressed that dirty, trembling hand…

"Don't be angry, brother; I have nothing, brother."

The beggar fixed his inflamed eyes on me; his blue lips smiled, and he in his turn pressed my cold fingers.

"Well, brother," he mumbled, "thank you for that too. That is also alms, brother."

I understood that I, too, had received alms from my brother.

### How to read them

Each piece is built in the same way: a walk, an unexpected meeting, one movement (a leap, a handshake) and a thought. The thought comes last, when we have already felt it. Look also at the dots: they are pauses in which the speaker has no words. In both scenes the strong one, a hunter, a gentleman, learns something from the weak one.`,
        ["**game** — wild animals or birds that are hunted", "**down** — the soft first feathers of a young bird", "**reverence** — deep respect", "**alms** — money or food given to the poor", "**poem in prose** — a short text without rhyme that has the feeling of a poem"],
        ["What does the beggar give, and what does he receive?", "Write your own poem in prose: one meeting, one movement, one thought."],
      ),
      hy: hy(
        "Կյանքի վերջին տարիներին ռուս գրող Իվան Տուրգենևը (1818–1883) գրում էր կարճ «արձակ բանաստեղծություններ»՝ կես էջանոց, առանց հանգի, բայց չափածոյի պես խիտ։ Այս երկուսն էլ 1878 թվականից են։ Թարգմանված են այս հավելվածի համար։",
        `
### Ճնճղուկը

Վերադառնում էի որսից և քայլում էի այգու ծառուղով։ Շունը վազում էր առջևից։

Հանկարծ նա քայլերը կարճացրեց ու սկսեց գաղտագողի առաջանալ, ասես որսի հոտ էր առել։

Նայեցի ծառուղու երկայնքով և տեսա մի ջահել ճնճղուկ՝ կտուցի եզրերը դեղին, գլխին՝ աղվամազ։ Բնից ընկել էր (քամին ուժեղ ճոճում էր ծառուղու կեչիները) և անշարժ նստած էր՝ անօգնական տարածած նոր-նոր ծլող թևիկները։

Շունս դանդաղ մոտենում էր նրան, երբ հանկարծ մոտակա ծառից պոկվեց մի ծեր, սևակուրծք ճնճղուկ, քարի պես ընկավ ուղիղ նրա մռութի առաջ և, ամբողջովին փշաքաղված, այլակերպված, հուսահատ ու խղճալի ծվոցով մի երկու անգամ ցատկեց դեպի ատամնավոր բաց երախը։

Նա նետվել էր փրկելու, իր մարմնով պաշտպանում էր ձագին… բայց ամբողջ փոքրիկ մարմինը դողում էր սարսափից, ձայնիկը վայրենացել ու խզվել էր, նա նվաղում էր, նա զոհաբերում էր իրեն։

Ի՜նչ վիթխարի հրեշ պիտի թվար նրան շունը։ Եվ այնուամենայնիվ նա չէր կարողացել մնալ իր բարձր, ապահով ճյուղին… Նրա կամքից ուժեղ մի ուժ նրան ցած էր նետել։

Իմ Տրեզորը կանգ առավ, ետ-ետ գնաց… Երևի նա էլ ճանաչեց այդ ուժը։

Շտապեցի ետ կանչել շփոթված շանը և հեռացա ակնածանքով։

Այո՛, մի՛ ծիծաղեք։ Ես ակնածում էի այդ փոքրիկ հերոսական թռչունից, նրա սիրո պոռթկումից։

Սերը, մտածում էի ես, ուժեղ է մահից և մահվան վախից։ Միայն դրանով, միայն սիրով է պահվում ու շարժվում կյանքը։

### Մուրացկանը

Անցնում էի փողոցով… ինձ կանգնեցրեց մի մուրացկան՝ զառամյալ ծերունի։

Բորբոքված, արցունքոտ աչքեր, կապտած շուրթեր, կոպիտ ցնցոտիներ, կեղտոտ վերքեր… Օ՜, որքան այլանդակ էր կրծոտել աղքատությունն այդ դժբախտ էակին։

Նա ինձ էր մեկնում կարմիր, ուռած, կեղտոտ ձեռքը։ Հառաչում էր, օգնություն էր մրմնջում։

Սկսեցի փնտրել բոլոր գրպաններս… Ո՛չ քսակ, ո՛չ ժամացույց, նույնիսկ թաշկինակ չկար… Ոչինչ չէի վերցրել հետս։

Իսկ մուրացկանը սպասում էր… և մեկնած ձեռքը թույլ օրորվում ու ցնցվում էր։

Շփոթված, կորած՝ ամուր սեղմեցի այդ կեղտոտ, դողդոջուն ձեռքը…

— Մի՛ նեղանա, եղբա՛յր, ոչինչ չունեմ, եղբա՛յր։

Մուրացկանը հառեց ինձ բորբոքված աչքերը, կապույտ շուրթերը ժպտացին, և նա էլ իր հերթին սեղմեց իմ սառած մատները։

— Դե ինչ, եղբա՛յր,— մրմնջաց նա,— դրա համար էլ շնորհակալ եմ։ Դա էլ է ողորմություն, եղբա՛յր։

Ես հասկացա, որ ինքս էլ իմ եղբորից ողորմություն ստացա։

### Ինչպես կարդալ

Երկու գործն էլ նույն կառուցվածքն ունի՝ զբոսանք, անսպասելի հանդիպում, մեկ շարժում (ցատկ, ձեռքսեղմում) և միտք։ Միտքը վերջում է գալիս, երբ մենք այն արդեն զգացել ենք։ Նայի՛ր նաև բազմակետերին. դրանք դադարներ են, երբ խոսողը բառ չի գտնում։ Երկու տեսարանում էլ ուժեղը՝ որսորդը, ունևոր մարդը, մի բան է սովորում թույլից։`,
        ["**ծառուղի** — երկու կողմից ծառապատ ճանապարհ", "**աղվամազ** — թռչնի ձագի առաջին փափուկ փետուրները", "**երախ** — կենդանու բաց բերան", "**ակնածանք** — խոր հարգանք", "**ողորմություն** — աղքատին տրվող օգնություն"],
        ["Ի՞նչ է տալիս և ի՞նչ է ստանում մուրացկանը։", "Գրի՛ր քո արձակ բանաստեղծությունը՝ մեկ հանդիպում, մեկ շարժում, մեկ միտք։"],
      ),
      ru: ru(
        "В последние годы жизни Иван Тургенев (1818–1883) писал короткие «стихотворения в прозе»: на полстраницы, без рифмы, но сжатые, как стихи. Оба текста написаны в 1878 году; здесь они приведены в оригинале.",
        `
### Воробей

Я возвращался с охоты и шёл по аллее сада. Собака бежала впереди меня.

Вдруг она уменьшила свои шаги и начала красться, как бы зачуяв перед собою дичь.

Я глянул вдоль аллеи и увидел молодого воробья с желтизной около клюва и пухом на голове. Он упал из гнезда (ветер сильно качал берёзы аллеи) и сидел неподвижно, беспомощно растопырив едва прораставшие крылышки.

Моя собака медленно приближалась к нему, как вдруг, сорвавшись с близкого дерева, старый черногрудый воробей камнем упал перед самой её мордой — и весь взъерошенный, искажённый, с отчаянным и жалким писком прыгнул раза два в направлении зубастой раскрытой пасти.

Он ринулся спасать, он заслонил собою своё детище… но всё его маленькое тело трепетало от ужаса, голосок одичал и охрип, он замирал, он жертвовал собою!

Каким громадным чудовищем должна была ему казаться собака! И всё-таки он не мог усидеть на своей высокой, безопасной ветке… Сила, сильнее его воли, сбросила его оттуда.

Мой Трезор остановился, попятился… Видно, и он признал эту силу.

Я поспешил отозвать смущённого пса — и удалился, благоговея.

Да; не смейтесь. Я благоговел перед той маленькой героической птицей, перед любовным её порывом.

Любовь, думал я, сильнее смерти и страха смерти. Только ею, только любовью держится и движется жизнь.

### Нищий

Я проходил по улице… меня остановил нищий, дряхлый старик.

Воспалённые, слезливые глаза, посинелые губы, шершавые лохмотья, нечистые раны… О, как безобразно обглодала бедность это несчастное существо!

Он протягивал мне красную, опухшую, грязную руку. Он стонал, он мычал о помощи.

Я стал шарить у себя во всех карманах… Ни кошелька, ни часов, ни даже платка… Я ничего не взял с собою.

А нищий ждал… и протянутая его рука слабо колыхалась и вздрагивала.

Потерянный, смущённый, я крепко пожал эту грязную, трепетную руку…

— Не взыщи, брат; нет у меня ничего, брат.

Нищий уставил на меня свои воспалённые глаза; его синие губы усмехнулись — и он в свою очередь стиснул мои похолодевшие пальцы.

— Что же, брат, — прошамкал он, — и на том спасибо. Это тоже подаяние, брат.

Я понял, что и я получил подаяние от моего брата.

### Как читать

Обе вещи построены одинаково: прогулка, неожиданная встреча, одно движение (прыжок, рукопожатие) и мысль. Мысль приходит последней, когда мы её уже почувствовали. Посмотри и на многоточия: это паузы, в которых у говорящего нет слов. В обеих сценах сильный — охотник, барин — учится чему-то у слабого.`,
        ["**дичь** — дикие птицы и звери, на которых охотятся", "**детище** — дитя, детёныш", "**благоговеть** — испытывать глубочайшее уважение", "**не взыщи** — не сердись, не осуди", "**подаяние** — то, что дают бедному, милостыня"],
        ["Что отдаёт и что получает нищий?", "Напиши своё стихотворение в прозе: одна встреча, одно движение, одна мысль."],
      ),
    },
    [
      q(
        t("In Turgenev's 'The Sparrow', what makes the old sparrow leave its safe branch?", "Տուրգենևի «Ճնճղուկը» գործում ի՞նչն է ստիպում ծեր ճնճղուկին թողնել իր ապահով ճյուղը։", "Что заставляет старого воробья покинуть безопасную ветку в «Воробье» Тургенева?"),
        [t("Hunger", "Քաղցը", "Голод"), t("Love that is stronger than fear", "Վախից ուժեղ սերը", "Любовь, которая сильнее страха"), t("The strong wind", "Ուժեղ քամին", "Сильный ветер"), t("Curiosity", "Հետաքրքրասիրությունը", "Любопытство")],
        1,
        t("It trembles with terror and still throws itself between the dog and its child.", "Նա դողում է սարսափից, բայց նետվում է շան ու ձագի միջև։", "Он дрожит от ужаса и всё же бросается между собакой и птенцом."),
      ),
      q(
        t("Why does the narrator of Turgenev's 'The Sparrow' ask us not to laugh?", "Ինչո՞ւ է Տուրգենևի «Ճնճղուկը» գործի պատմողը խնդրում չծիծաղել։", "Почему рассказчик «Воробья» Тургенева просит не смеяться?"),
        [t("He was afraid of the sparrow", "Նա վախեցել էր ճնճղուկից", "Он испугался воробья"), t("His dog behaved foolishly", "Շունը հիմար վարվեց", "Его собака повела себя глупо"), t("Deep respect for such a tiny creature may seem strange", "Այդքան փոքր էակի հանդեպ խոր հարգանքը կարող է տարօրինակ թվալ", "Глубокое почтение к такому крошечному существу может показаться странным")],
        2,
        t("He insists that heroism does not depend on size.", "Նա պնդում է, որ հերոսությունը չափից կախված չէ։", "Он настаивает: героизм не зависит от размера."),
      ),
      q(
        t("What are the 'alms' that both men receive in Turgenev's 'The Beggar'?", "Ի՞նչ «ողորմություն» են ստանում երկու մարդիկ Տուրգենևի «Մուրացկանը» գործում։", "Какое «подаяние» получают оба человека в «Нищем» Тургенева?"),
        [t("Human warmth and brotherhood", "Մարդկային ջերմություն և եղբայրություն", "Человеческое тепло и братство"), t("A few coins", "Մի քանի մետաղադրամ", "Несколько монет"), t("A handkerchief", "Թաշկինակ", "Платок"), t("A gold watch", "Ոսկե ժամացույց", "Золотые часы")],
        0,
        t("The handshake and the word 'brother' make them equal.", "Ձեռքսեղմումն ու «եղբայր» բառը նրանց հավասար են դարձնում։", "Рукопожатие и слово «брат» делают их равными."),
      ),
      order(
        t("Put the moments of Turgenev's 'The Sparrow' in order.", "Դասավորի՛ր Տուրգենևի «Ճնճղուկը» գործի պահերը հերթով։", "Расставь моменты «Воробья» Тургенева по порядку."),
        [t("The dog begins to creep", "Շունն սկսում է գաղտագողի առաջանալ", "Собака начинает красться"), t("The old sparrow drops from the tree", "Ծեր ճնճղուկը ծառից ցած է նետվում", "Старый воробей падает с дерева"), t("The dog backs away", "Շունը ետ է քաշվում", "Собака пятится"), t("The hunter thinks about love", "Որսորդը խորհում է սիրո մասին", "Охотник размышляет о любви")],
      ),
    ],
    15,
  ),
];
