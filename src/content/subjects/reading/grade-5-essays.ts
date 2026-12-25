import { lesson, match, order, q, t, type LessonSeed } from "../../types";

export const essays: LessonSeed[] = [
  lesson(
    "seton-wild-animals",
    ["The Animals I Have Known — Ernest Thompson Seton", "Իմ ճանաչած կենդանիները — Էռնեստ Թոմփսոն Սեթոն", "Животные, которых я знал — Эрнест Сетон-Томпсон"],
    {
      en: ["Follow an author's argument step by step", "See how a true story can support an idea", "Discuss what we owe to wild animals"],
      hy: ["Քայլ առ քայլ հետևել հեղինակի դատողությանը", "Տեսնել, թե ինչպես կարող է իրական պատմությունը միտք ապացուցել", "Քննարկել, թե ինչ պարտք ունենք վայրի կենդանիների հանդեպ"],
      ru: ["Шаг за шагом проследить рассуждение автора", "Увидеть, как подлинная история подкрепляет мысль", "Обсудить, что мы должны диким животным"],
    },
    {
      en: `Ernest Thompson Seton (1860–1946) was a naturalist, artist and writer who grew up in Canada. In 1898 he published "Wild Animals I Have Known" and opened it with a note to the reader. Here the thoughts of that note and the story of the wolf Lobo from the same book are retold for this app in the author's "I", much abridged. These are not his exact words.

## The essay

These stories are true. I have sometimes joined together what happened to two animals of the same kind, because our knowledge of any wild life is full of gaps. But the animals in this book were all real. They lived as I have described, and they showed their courage and their character more strongly than my pen can tell.

I think that natural history has lost much by being so general. Imagine that someone described the habits of Man in ten pages. What would you learn from it? It would be far better to give those pages to the life of one great person. That is what I have tried to do with animals. I do not write about "the wolf". I write about one wolf, with a name.

His name was Lobo. In the nineties the cattlemen of the Currumpaw, in the north of New Mexico, spoke of him almost with fear. He was a huge grey wolf, and he had only a small band with him, but every wolf in it was famous. They took the best cattle on the range. A thousand dollars was offered for Lobo's head, more than for any wolf before him.

Men came with hounds, with guns and with poison. Lobo ran from guns and laughed at the rest. I was called there too, and I was sure of myself. I mixed poison with cheese and fat, cut the baits with a bone knife so that they would not smell of iron, and wore gloves soaked in blood. In the morning I followed his tracks and was delighted: the first bait was gone, then the second, then the third. And then I saw them all lying in one heap. He had carried them in his mouth, put them together and covered them with filth, to show what he thought of my cleverness.

I set traps, and he uncovered them one by one and left them lying in the open. A whole winter passed. I had almost given up when I noticed something in the tracks. One smaller wolf sometimes ran ahead of the leader. No other wolf would have dared. The cowboys knew her: a white wolf, Blanca, Lobo's mate.

So I found his weak place, and it was his faithfulness.

We caught Blanca and killed her. That evening and all that night we heard him. It was no longer his loud, proud call, but a long, sad wail, and even the cowboys, hard men, said they had never heard a wolf cry like that. He came to look for her, and forgot his caution. I had set more than a hundred traps, and he walked into them. When I came, he had lain there two days and two nights. He rose to fight, but four iron jaws held his four paws.

We did not kill him. We tied him and brought him to the ranch, and I set meat and water beside him. He did not look at them. He did not look at us. He lay and gazed past me, with steady yellow eyes, down the canyon to the open plains that had been his. In the morning he was still lying so, calm, without a wound. But he was dead. We laid him beside Blanca.

People ask me why my stories end sadly. It is because they are true. The life of a wild animal always has a tragic end. It does not die of old age in a warm bed.

If there is one thing I should like you to take from these pages, it is an old thought, as old as the holy books: we and the animals are kin. There is nothing in man that the animals do not have at least a trace of, and nothing in the animals that man does not share in some degree. And if they can want and feel, though less than we do, then surely they have their rights.

## Words to know

- **naturalist** — a person who studies plants and animals in nature
- **bait** — food used to catch an animal
- **canyon** — a deep valley with steep sides
- **kin** — family, relatives

## Think about it

1. Seton defeats Lobo and yet admires him. Where do you feel it?
2. Do you agree that if a creature can feel, it has rights? Which rights would you name first?`,
      hy: `Բնագետ, նկարիչ և գրող Էռնեստ Թոմփսոն Սեթոնը (1860–1946) մեծացել է Կանադայում։ 1898 թվականին լույս տեսավ նրա «Իմ ճանաչած վայրի կենդանիները» գիրքը, որն սկսվում էր ընթերցողին ուղղված խոսքով։ Այստեղ այդ խոսքի մտքերն ու նույն գրքից Լոբո գայլի պատմությունը վերապատմված են այս հավելվածի համար՝ հեղինակի անունից, խիստ կրճատված։ Սրանք նրա բառացի խոսքերը չեն։

## Էսսեն

Այս պատմությունները ճշմարիտ են։ Երբեմն միացրել եմ նույն տեսակի երկու կենդանու հետ պատահածը, որովհետև վայրի կյանքի մասին մեր իմացածը լի է բացերով։ Բայց այս գրքի բոլոր կենդանիներն իսկական են եղել։ Նրանք ապրել են այնպես, ինչպես նկարագրել եմ, և իրենց քաջությունն ու բնավորությունը շատ ավելի ուժեղ են դրսևորել, քան գրիչս կարող է պատմել։

Կարծում եմ՝ բնության մասին գրքերը շատ են կորցնում, երբ միայն ընդհանուր բաներ են ասում։ Պատկերացրո՛ւ, որ մեկը տասը էջում նկարագրեր Մարդու սովորությունները։ Ի՞նչ կիմանայիր դրանից։ Շատ ավելի լավ կլիներ այդ էջերը նվիրել մի մեծ մարդու կյանքին։ Ես էլ կենդանիների հետ այդպես եմ փորձել վարվել։ Ես չեմ գրում «գայլի» մասին։ Գրում եմ մեկ գայլի մասին, որն անուն ունի։

Նրա անունը Լոբո էր։ Իննսունական թվականներին Նյու Մեքսիկոյի հյուսիսում՝ Կուրումպոյի արոտավայրերում, անասնապահները նրա մասին գրեթե վախով էին խոսում։ Վիթխարի մոխրագույն գայլ էր։ Ոհմակը փոքր էր, բայց մեջի ամեն մի գայլը հռչակավոր էր։ Հոտերից լավագույն անասուններն էին տանում։ Լոբոյի գլխի համար հազար դոլար էին խոստացել. առաջ ոչ մի գայլի համար այդքան չէին տվել։

Գալիս էին որսաշներով, հրացաններով, թույնով։ Հրացանից Լոբոն փախչում էր, մնացածի վրա՝ ծիծաղում։ Ինձ էլ կանչեցին, և ես վստահ էի ինձ վրա։ Թույնը խառնեցի պանրի ու ճարպի հետ, խայծերը կտրեցի ոսկրե դանակով, որ երկաթի հոտ չգա, հագա արյան մեջ թրջած ձեռնոցներ։ Առավոտյան գնացի նրա հետքերով ու հրճվեցի. առաջին խայծը չկար, երկրորդը՝ նույնպես, երրորդն էլ։ Իսկ հետո տեսա, որ բոլորը դարսված են մեկ կույտի մեջ։ Նա դրանք բերանով տարել, իրար վրա էր դրել ու կեղտոտել, որ ցույց տա, թե ինչ կարծիքի է իմ խորամանկության մասին։

Թակարդներ դրեցի. մեկ-մեկ փորեց, բացեց ու թողեց բոլորի աչքի առաջ։ Ձմեռն անցավ։ Արդեն գրեթե հանձնվել էի, երբ հետքերի մեջ մի բան նկատեցի. մի փոքր գայլ երբեմն առաջնորդից առաջ էր վազում։ Ուրիշ ոչ մի գայլ դա չէր համարձակվի։ Կովբոյները ճանաչում էին նրան՝ սպիտակ Բլանկան էր, Լոբոյի ընկերուհին։

Այսպես գտա նրա թույլ տեղը. դա նրա հավատարմությունն էր։

Բլանկային բռնեցինք և սպանեցինք։ Այդ երեկո և ամբողջ գիշեր լսում էինք Լոբոյին։ Դա այլևս նրա բարձր, հպարտ կանչը չէր, այլ երկար, տխուր ողբ, և նույնիսկ կովբոյները՝ կոշտ մարդիկ, ասում էին, թե գայլի այդպիսի ոռնոց չեն լսել։ Նա եկավ ընկերուհուն փնտրելու ու մոռացավ զգուշությունը։ Հարյուրից ավելի թակարդ էի դրել, և նա ընկավ դրանց մեջ։ Երբ մոտեցա, երկու օր ու երկու գիշեր պառկած էր այնտեղ։ Ոտքի ելավ, որ կռվի, բայց չորս երկաթե ծնոտներ պահում էին չորս թաթերը։

Մենք նրան չսպանեցինք։ Կապեցինք, բերեցինք ագարակ, և ես կողքին միս ու ջուր դրեցի։ Չնայեց դրանց։ Մեզ էլ չնայեց։ Պառկած էր և դեղին, անթարթ աչքերով իմ կողքով նայում էր ձորն ի վար՝ դեպի բաց հարթավայրերը, որոնք իրենն էին եղել։ Առավոտյան դեռ նույնպես պառկած էր՝ հանգիստ, առանց վերքի։ Բայց մեռած էր։ Նրան դրեցինք Բլանկայի կողքին։

Ինձ հարցնում են, թե ինչու են իմ պատմությունները տխուր ավարտվում։ Որովհետև ճշմարիտ են։ Վայրի կենդանու կյանքը միշտ ողբերգական վերջ ունի։ Նա ծերությունից չի մեռնում տաք անկողնում։

Եթե ուզում եմ, որ այս էջերից մի բան տանես քեզ հետ, դա մի հին միտք է՝ սուրբ գրքերի չափ հին. մենք և կենդանիները հարազատ ենք։ Մարդու մեջ չկա ոչինչ, որի գոնե հետքը կենդանիները չունենան, և կենդանիների մեջ չկա ոչինչ, որին մարդն ինչ-որ չափով մասնակից չլինի։ Իսկ եթե նրանք կարող են ցանկանալ ու զգալ, թեկուզ մեզնից պակաս, ուրեմն իրավունքներ էլ ունեն։

## Բառարան

- **բնագետ** — բնությունը, բույսերն ու կենդանիներն ուսումնասիրող մարդ
- **խայծ** — կենդանուն բռնելու համար դրված կեր
- **ոհմակ** — միասին ապրող գայլերի խումբ
- **անթարթ** — առանց աչքերը թարթելու

## Մտածի՛ր

1. Սեթոնը հաղթում է Լոբոյին և, այնուամենայնիվ, հիանում նրանով։ Որտե՞ղ է դա զգացվում։
2. Համաձա՞յն ես, որ եթե էակը զգալ գիտի, ուրեմն իրավունքներ ունի։ Ո՞ր իրավունքը առաջինը կնշեիր։`,
      ru: `Натуралист, художник и писатель Эрнест Сетон-Томпсон (1860–1946) вырос в Канаде. В 1898 году вышла его книга «Дикие животные, которых я знал», и начиналась она обращением к читателю. Здесь мысли этого обращения и история волка Лобо из той же книги пересказаны для этого приложения от лица автора и сильно сокращены. Это не дословный его текст.

## Эссе

Эти рассказы правдивы. Иногда я соединял то, что случилось с двумя животными одной породы, потому что наши знания о дикой жизни полны пробелов. Но все звери этой книги существовали на самом деле. Они жили так, как я описал, и проявили свою храбрость и свой характер куда сильнее, чем может передать моё перо.

По-моему, книги о природе много теряют, когда говорят лишь вообще. Представь, что кто-то описал бы привычки Человека на десяти страницах. Что бы ты из них узнал? Гораздо лучше отдать эти страницы жизни одного великого человека. Так я и попробовал поступить с животными. Я пишу не о «волке». Я пишу об одном волке, у которого есть имя.

Его звали Лобо. В девяностые годы скотоводы Куррумпо, на севере Нью-Мексико, говорили о нём почти со страхом. Это был огромный серый волк. Стая у него была небольшая, зато каждый волк в ней был знаменит. Они брали лучший скот на пастбищах. За голову Лобо обещали тысячу долларов — столько прежде не давали ни за одного волка.

Приезжали охотники с собаками, с ружьями, с ядом. От ружей Лобо уходил, над остальным смеялся. Позвали и меня, и я был в себе уверен. Я смешал яд с сыром и жиром, резал приманки костяным ножом, чтобы не пахли железом, надел перчатки, вымоченные в крови. Утром пошёл по его следам и обрадовался: первой приманки нет, второй нет, третьей тоже. А потом увидел их все в одной куче. Он нёс их в зубах, сложил вместе и загадил, чтобы показать, что думает о моей хитрости.

Я ставил капканы — он откапывал их один за другим и оставлял на виду. Прошла зима. Я уже почти сдался, когда заметил кое-что в следах. Волк поменьше иногда бежал впереди вожака. Ни один другой волк на такое бы не решился. Ковбои знали её: белая волчица Бланка, подруга Лобо.

Так я нашёл его слабое место, и это была верность.

Мы поймали Бланку и убили её. Весь тот вечер и всю ночь мы слышали Лобо. Это был уже не громкий, гордый зов, а долгий, тоскливый плач, и даже ковбои, люди суровые, говорили, что никогда не слышали, чтобы волк так выл. Он пришёл её искать и забыл об осторожности. Я поставил больше сотни капканов, и он попал в них. Когда я подошёл, он пролежал там двое суток. Он поднялся, чтобы драться, но четыре железные пасти держали четыре его лапы.

Мы не стали его убивать. Связали, привезли на ранчо, и я поставил рядом мясо и воду. Он на них не взглянул. Не взглянул и на нас. Он лежал и неподвижными жёлтыми глазами смотрел мимо меня, вниз по каньону, на вольные равнины, которые прежде были его. Утром он лежал всё так же, спокойный, без единой раны. Но он был мёртв. Мы положили его рядом с Бланкой.

Меня спрашивают, почему мои рассказы кончаются печально. Потому что они правдивы. У жизни дикого зверя всегда трагический конец. Он не умирает от старости в тёплой постели.

И если бы я хотел, чтобы ты унёс с этих страниц одну мысль, то это мысль старая, как священные книги: мы и звери — родня. Нет в человеке ничего, чего не было бы у животных хотя бы в малой доле, и нет в животных ничего, чему человек не был бы хоть сколько-нибудь причастен. А раз они умеют желать и чувствовать, пусть и слабее нас, то есть у них и права.

## Слова

- **натуралист** — человек, который изучает живую природу
- **приманка** — еда, которой заманивают зверя
- **каньон** — глубокая долина с крутыми склонами
- **причастен** — имеет к чему-то отношение

## Подумай

1. Сетон побеждает Лобо и всё-таки восхищается им. Где это чувствуется?
2. Согласен ли ты, что если существо умеет чувствовать, у него есть права? Какое право ты назвал бы первым?`,
    },
    [
      q(
        t("Why does Seton in 'Wild Animals I Have Known' prefer to write about one animal with a name rather than about 'the wolf' in general?", "Ինչո՞ւ է Սեթոնը «Իմ ճանաչած վայրի կենդանիները» գրքում նախընտրում գրել անուն ունեցող մեկ գայլի, ոչ թե ընդհանրապես «գայլի» մասին։", "Почему Сетон-Томпсон в книге «Дикие животные, которых я знал» предпочитает писать об одном волке с именем, а не о «волке» вообще?"),
        [t("One life shows character better than a general description", "Մեկ կյանքը բնավորությունն ավելի լավ է ցույց տալիս, քան ընդհանուր նկարագրությունը", "Одна жизнь показывает характер лучше, чем общее описание"), t("He had seen only one wolf", "Նա միայն մեկ գայլ էր տեսել", "Он видел только одного волка"), t("Names make a book longer", "Անուններից գիրքը երկարում է", "С именами книга длиннее"), t("All wolves are the same", "Բոլոր գայլերը նույնն են", "Все волки одинаковы")],
        0,
        t("He compares it with man: the life of one great person teaches more than ten pages on Man.", "Նա համեմատում է մարդու հետ. մեկ մեծ մարդու կյանքն ավելին է սովորեցնում, քան տասը էջ Մարդու մասին։", "Он сравнивает с человеком: жизнь одного великого человека учит большему, чем десять страниц о Человеке."),
      ),
      q(
        t("In Seton's account of the wolf Lobo, what finally led to his capture?", "Ի՞նչն ի վերջո հանգեցրեց Լոբո գայլի գերվելուն Սեթոնի պատմության մեջ։", "Что в конце концов привело к поимке волка Лобо в рассказе Сетона-Томпсона?"),
        [t("Hunger", "Քաղցը", "Голод"), t("Poisoned cheese", "Թունավորված պանիրը", "Отравленный сыр"), t("His faithfulness to Blanca", "Բլանկայի հանդեպ հավատարմությունը", "Верность Бланке"), t("The hounds", "Որսաշները", "Охотничьи собаки")],
        2,
        t("Looking for his lost mate, he forgot the caution that had always saved him.", "Կորած ընկերուհուն փնտրելիս նա մոռացավ զգուշությունը, որը միշտ փրկել էր իրեն։", "Разыскивая подругу, он забыл осторожность, которая всегда его спасала."),
      ),
      q(
        t("What does Seton mean when he says that we and the animals are kin?", "Ի՞նչ է ուզում ասել Սեթոնը, երբ գրում է, որ մենք և կենդանիները հարազատ ենք։", "Что имеет в виду Сетон-Томпсон, когда говорит, что мы и звери — родня?"),
        [t("Animals can learn to speak", "Կենդանիները կարող են խոսել սովորել", "Животные могут научиться говорить"), t("Animals also want and feel, so they deserve respect", "Կենդանիներն էլ են ցանկանում ու զգում, ուստի հարգանքի են արժանի", "Животные тоже желают и чувствуют, поэтому достойны уважения"), t("Everybody should keep a wolf at home", "Ամեն մարդ պիտի տանը գայլ պահի", "Каждому следует держать дома волка")],
        1,
        t("From the likeness between us and them he draws the conclusion that they have rights.", "Մեր ու նրանց նմանությունից նա եզրակացնում է, որ կենդանիներն էլ իրավունքներ ունեն։", "Из сходства между нами и ними он делает вывод, что у животных есть права."),
      ),
      order(
        t("Put the hunt for Lobo, as Seton tells it, in order.", "Հերթականությամբ դասավորի՛ր Լոբոյի որսը՝ ըստ Սեթոնի։", "Расставь по порядку охоту на Лобо, как её описывает Сетон-Томпсон."),
        [t("Lobo piles up the poisoned baits", "Լոբոն թունավոր խայծերը կույտ է անում", "Лобо складывает отравленные приманки в кучу"), t("Smaller tracks are noticed ahead of the leader", "Առաջնորդից առաջ փոքր հետքեր են նկատվում", "Впереди вожака замечены следы поменьше"), t("Blanca is caught", "Բռնում են Բլանկային", "Поймана Бланка"), t("Lobo walks into the traps", "Լոբոն ընկնում է թակարդները", "Лобо попадает в капканы")],
      ),
    ],
    20,
  ),
  lesson(
    "what-a-library-remembers",
    ["What a Library Remembers — an essay", "Ինչ է հիշում գրադարանը — էսսե", "Что помнит библиотека — эссе"],
    {
      en: ["Understand a comparison that runs through a whole essay", "Learn a few true stories about saved books", "Think about what you would save"],
      hy: ["Հասկանալ ամբողջ էսսեի միջով անցնող համեմատությունը", "Իմանալ փրկված գրքերի մի քանի իրական պատմություն", "Մտածել, թե ինչ կփրկեիր դու"],
      ru: ["Понять сравнение, которое проходит через всё эссе", "Узнать несколько подлинных историй о спасённых книгах", "Подумать, что спас бы ты"],
    },
    {
      en: `Written for this app.

## The essay

Go into a library early in the morning, when nobody is there. It is quiet, but it is a special quiet, like that of a room where many people have just stopped talking.

I sometimes think that a library is the memory of a very old person. This person is some five thousand years old, has lived in every country and has been a king, a sailor, a mother, a thief and a child afraid of the dark. The person remembers how to bake bread and how to measure the stars. The person remembers jokes. And if you ask politely, that is, if you open a book, the old one answers at once and never says: "Not now, I'm busy."

But memory can be lost. People have always known this, and the history of libraries is full of fires.

More than two and a half thousand years ago the Assyrian king Ashurbanipal gathered a great library in the city of Nineveh. His books were tablets of clay. Later enemies took the city and burned it. A library of paper would have turned to ash. But clay in fire becomes harder, like a pot in an oven, and many of the tablets survived under the ruins. Thanks to them we can read about Gilgamesh, who looked for the plant of everlasting life. The fire that was to destroy the memory helped to keep it.

More often, however, it is not fire that saves books but people.

In the Matenadaran in Yerevan there is a huge book, the Homilies of Mush. It was written at the beginning of the thirteenth century on calfskin, and it weighs about as much as a child of eight or nine. In 1915, during the genocide, when people were running for their lives, two Armenian women, the story goes, found this book in a ruined monastery. They could not carry it whole. They divided it in two. Think about it for a moment: they had to leave behind houses, dishes, warm clothes, and they took a book, which was neither bread nor water. One of them reached Etchmiadzin with her half. The other died on the way, but before that she had buried her part near a church in Erzurum. It was found and in the end returned, and today the two halves are together again.

Why did they do it? Nobody wrote down their words, and I do not want to invent them. But I think they understood something simple. If a house burns down, one can build another. If a memory burns down, nobody will know what to build.

The people who copied books by hand understood it too. On the last page a scribe often left a few lines of his own, a *colophon*: who he was, in what year he was writing, what was happening around him. One complains of the cold, another of war. And almost all of them ask the same thing of the reader: remember me. They did not ask for money, for they knew that the reader would be born long after them. They simply stretched out a hand through time, and whoever reads those lines takes that hand.

You too are in the library, by the way. Not only as a reader. Someone will find a pencil mark that you left beside a good sentence, or a dry leaf between two pages, or your name on an old card, and will think: somebody was here before me and liked the same place.

They say that computers now remember everything. They remember a lot, it is true. But a memory that nobody looks into is only a cupboard. A book becomes memory when somebody opens it. As long as it is closed, it is silent, and all those five thousand years are silent with it.

So the most important person in a library is not the king who founded it, nor even the scribe. It is the one who has just come in from the street, with wet shoes, and stands in front of the shelves, not knowing yet what to choose. The old memory looks at this person and waits. "Well?" it asks. "What shall I tell you?"

## Words to know

- **tablet** — here: a flat piece of clay with writing on it
- **scribe** — a person who copied books by hand
- **colophon** — the note a scribe left at the end of a manuscript
- **manuscript** — a book written by hand

## Think about it

1. The essay compares a library with a very old person. What other comparison could you suggest?
2. If you could carry only one book out of a burning city, which would it be, and why?`,
      hy: `Գրված է այս հավելվածի համար։

## Էսսեն

Գրադարան մտի՛ր վաղ առավոտյան, երբ դեռ ոչ ոք չկա։ Լուռ է, բայց դա հատուկ լռություն է, ինչպես այն սենյակում, որտեղ շատ մարդիկ հենց նոր դադարել են խոսել։

Երբեմն մտածում եմ, որ գրադարանը մի շատ ծեր մարդու հիշողություն է։ Այդ մարդը մոտ հինգ հազար տարեկան է, ապրել է բոլոր երկրներում, եղել է թագավոր, նավաստի, մայր, գող և մթից վախեցող երեխա։ Նա հիշում է, թե ինչպես են հաց թխում և ինչպես են աստղերը չափում։ Կատակներ էլ է հիշում։ Եվ եթե քաղաքավարի հարցնես, այսինքն՝ գիրքը բացես, իսկույն պատասխանում է և երբեք չի ասում. «Հիմա չէ, զբաղված եմ»։

Բայց հիշողությունը կարելի է կորցնել։ Մարդիկ դա միշտ են իմացել, և գրադարանների պատմությունը լի է հրդեհներով։

Երկուսուկես հազար տարուց ավելի առաջ Ասորեստանի թագավոր Աշուրբանիպալը Նինվե քաղաքում մեծ գրադարան հավաքեց։ Նրա գրքերը կավե սալիկներ էին։ Հետո թշնամիները գրավեցին քաղաքն ու այրեցին։ Թղթե գրադարանը մոխիր կդառնար։ Բայց կավը կրակի մեջ ամրանում է, ինչպես կճուճը վառարանում, և սալիկներից շատերը պահպանվեցին ավերակների տակ։ Դրանց շնորհիվ մենք կարող ենք կարդալ Գիլգամեշի մասին, որն անմահության բույսն էր փնտրում։ Կրակը, որ պիտի ոչնչացներ հիշողությունը, օգնեց պահել այն։

Սակայն ավելի հաճախ գրքերը փրկում է ոչ թե կրակը, այլ մարդը։

Երևանի Մատենադարանում մի վիթխարի գիրք կա՝ «Մշո ճառընտիրը»։ Գրվել է տասներեքերորդ դարի սկզբին, հորթի կաշվից պատրաստած մագաղաթի վրա, և կշռում է մոտավորապես այնքան, որքան ութ-ինը տարեկան երեխան։ 1915 թվականին՝ ցեղասպանության օրերին, երբ մարդիկ փախչում էին կյանքը փրկելու համար, երկու հայ կին, ինչպես պատմում են, այս գիրքը գտան ավերված վանքում։ Ամբողջությամբ տանել չէին կարող։ Բաժանեցին երկու մասի։ Մի պահ մտածի՛ր. նրանք թողնում էին տուն, ամանեղեն, տաք հագուստ և վերցնում էին գիրք, որը ո՛չ հաց էր, ո՛չ ջուր։ Նրանցից մեկն իր կեսով հասավ Էջմիածին։ Մյուսը ճանապարհին մահացավ, բայց մինչ այդ իր մասը թաղել էր Էրզրումի մի եկեղեցու մոտ։ Այն գտնվեց և ի վերջո վերադարձվեց. այսօր երկու կեսերը նորից միասին են։

Ինչո՞ւ նրանք այդպես վարվեցին։ Ոչ ոք նրանց խոսքերը չի գրի առել, և ես չեմ ուզում դրանք հորինել։ Բայց կարծում եմ՝ մի պարզ բան էին հասկացել։ Եթե տունն այրվի, կարելի է նորը կառուցել։ Եթե հիշողությունն այրվի, ոչ ոք չի իմանա, թե ինչ կառուցել։

Դա գիտեին նաև նրանք, ովքեր ձեռքով գրքեր էին ընդօրինակում։ Վերջին էջում գրիչը հաճախ մի քանի տող էր թողնում իր կողմից՝ *հիշատակարան*. ով է ինքը, որ թվականին է գրում, ինչ է կատարվում շուրջը։ Մեկը գանգատվում է ցրտից, մյուսը՝ պատերազմից։ Եվ գրեթե բոլորը ընթերցողից նույնն են խնդրում՝ հիշի՛ր ինձ։ Փող չէին խնդրում, որովհետև գիտեին, որ այդ ընթերցողը ծնվելու է իրենցից շատ հետո։ Պարզապես ժամանակի միջով ձեռք էին մեկնում, և ով կարդում է այդ տողերը, բռնում է այդ ձեռքը։

Ի դեպ, դու էլ ես գրադարանի մեջ, և ոչ միայն որպես ընթերցող։ Ինչ-որ մեկը կգտնի մատիտի գիծը, որ դու ես թողել լավ նախադասության կողքին, կամ երկու էջի արանքում չորացած տերևը, կամ անունդ՝ հին քարտի վրա, ու կմտածի. ինձնից առաջ մեկն այստեղ է եղել, և նրան էլ նույն տեղն է դուր եկել։

Ասում են, թե հիմա համակարգիչներն ամեն ինչ հիշում են։ Շատ բան հիշում են, ճիշտ է։ Բայց հիշողությունը, որի մեջ ոչ ոք չի նայում, սոսկ պահարան է։ Գիրքը հիշողություն է դառնում, երբ մեկը բացում է այն։ Քանի փակ է, լռում է, և նրա հետ լռում են այդ բոլոր հինգ հազար տարիները։

Ուստի գրադարանի ամենակարևոր մարդը ո՛չ այն թագավորն է, որ հիմնել է այն, ո՛չ էլ նույնիսկ գրիչը։ Ամենակարևորը նա է, ով հենց նոր ներս է մտել փողոցից, թաց կոշիկներով, կանգնել է դարակների առաջ և դեռ չգիտի՝ ինչ ընտրել։ Ծեր հիշողությունը նայում է նրան ու սպասում։ «Դե՞,— հարցնում է,— ի՞նչ պատմեմ քեզ»։

## Բառարան

- **սալիկ** — այստեղ՝ կավե տափակ կտոր, որի վրա գրում էին
- **գրիչ** — այստեղ՝ ձեռքով գիրք ընդօրինակող մարդ
- **հիշատակարան** — գրչի թողած գրությունը ձեռագրի վերջում
- **մագաղաթ** — գրելու համար մշակված կաշի

## Մտածի՛ր

1. Էսսեում գրադարանը համեմատվում է շատ ծեր մարդու հետ։ Ուրիշ ի՞նչ համեմատություն կառաջարկեիր։
2. Եթե այրվող քաղաքից կարողանայիր միայն մեկ գիրք հանել, ո՞րը կլիներ և ինչո՞ւ։`,
      ru: `Написано для этого приложения.

## Эссе

Зайди в библиотеку рано утром, когда там ещё никого нет. Тихо, но это особая тишина — как в комнате, где много людей только что замолчали.

Иногда я думаю, что библиотека — это память очень старого человека. Ему около пяти тысяч лет, он жил во всех странах и был царём, моряком, матерью, вором и ребёнком, который боится темноты. Он помнит, как пекут хлеб и как измеряют звёзды. Он помнит шутки. И если вежливо спросить, то есть открыть книгу, он сразу отвечает и никогда не говорит: «Не сейчас, я занят».

Но память можно потерять. Люди всегда это знали, и история библиотек полна пожаров.

Больше двух с половиной тысяч лет назад ассирийский царь Ашшурбанипал собрал в городе Ниневии большую библиотеку. Книгами его были глиняные таблички. Потом враги взяли город и сожгли его. Бумажная библиотека превратилась бы в пепел. Но глина в огне становится твёрже, как горшок в печи, и многие таблички уцелели под развалинами. Благодаря им мы можем читать о Гильгамеше, который искал траву бессмертия. Огонь, который должен был уничтожить память, помог её сохранить.

Но чаще книги спасает не огонь, а люди.

В ереванском Матенадаране есть огромная книга — «Мушский гомилиарий». Написали её в начале тринадцатого века на пергаменте из телячьей кожи, и весит она примерно столько, сколько ребёнок восьми-девяти лет. В 1915 году, в дни геноцида, когда люди бежали, спасая жизнь, две армянки, как рассказывают, нашли эту книгу в разорённом монастыре. Унести её целиком они не могли. Они разделили её надвое. Подумай об этом минуту: они оставляли дом, посуду, тёплую одежду, а взяли книгу, которая не хлеб и не вода. Одна дошла со своей половиной до Эчмиадзина. Другая умерла в пути, но прежде закопала свою часть у церкви в Эрзуруме. Её нашли и в конце концов вернули, и сегодня обе половины снова вместе.

Почему они так поступили? Их слов никто не записал, и я не хочу их выдумывать. Но думаю, они поняли простую вещь. Если сгорит дом, можно построить другой. Если сгорит память, никто не будет знать, что строить.

Это понимали и те, кто переписывал книги от руки. На последней странице писец часто оставлял несколько строк от себя — *памятную запись*: кто он, в каком году пишет, что происходит вокруг. Один жалуется на холод, другой на войну. И почти все просят читателя об одном: помяни меня. Они не просили денег: они знали, что читатель родится много позже них. Они просто протягивали руку сквозь время, и тот, кто читает эти строки, эту руку пожимает.

Кстати, ты тоже есть в библиотеке, и не только как читатель. Кто-нибудь найдёт карандашную чёрточку, которую ты оставил рядом с хорошей фразой, или сухой лист между страницами, или твоё имя на старой карточке и подумает: до меня здесь кто-то был, и ему понравилось то же место.

Говорят, теперь всё помнят компьютеры. Они помнят многое, это правда. Но память, в которую никто не заглядывает, — всего лишь шкаф. Книга становится памятью, когда её открывают. Пока она закрыта, она молчит, и вместе с ней молчат все эти пять тысяч лет.

Поэтому самый важный человек в библиотеке — не царь, который её основал, и даже не писец. Это тот, кто только что вошёл с улицы, в мокрых ботинках, стоит перед полками и ещё не знает, что выбрать. Старая память смотрит на него и ждёт. «Ну? — спрашивает она. — Что тебе рассказать?»

## Слова

- **табличка** — здесь: плоский кусок глины с письменами
- **писец** — человек, который переписывал книги от руки
- **пергамент** — кожа, выделанная для письма
- **памятная запись** — строки, которые писец оставлял в конце рукописи

## Подумай

1. В эссе библиотека сравнивается с очень старым человеком. Какое другое сравнение предложил бы ты?
2. Если бы ты мог вынести из горящего города только одну книгу, какую бы ты взял и почему?`,
    },
    [
      q(
        t("In the essay 'What a Library Remembers', why did the clay tablets of Nineveh survive the fire?", "«Ինչ է հիշում գրադարանը» էսսեի համաձայն՝ ինչո՞ւ Նինվեի կավե սալիկները դիմացան հրդեհին։", "Почему, согласно эссе «Что помнит библиотека», глиняные таблички Ниневии пережили пожар?"),
        [t("They were hidden in a river", "Դրանք թաքցրել էին գետում", "Их спрятали в реке"), t("Fire makes clay harder", "Կրակը կավն ավելի է ամրացնում", "Огонь делает глину твёрже"), t("The enemies carried them out", "Թշնամիները դուրս էին բերել դրանք", "Их вынесли враги"), t("They were made of stone", "Դրանք քարից էին", "Они были каменные")],
        1,
        t("Clay is baked by fire like a pot in an oven, while paper would have burned.", "Կավը կրակի մեջ թրծվում է, ինչպես կճուճը, իսկ թուղթը կայրվեր։", "Глина в огне обжигается, как горшок, а бумага сгорела бы."),
      ),
      q(
        t("In 'What a Library Remembers', what does the author want to say with the two women who saved the Homilies of Mush?", "Ի՞նչ է ուզում ասել հեղինակը «Մշո ճառընտիրը» փրկած երկու կնոջ օրինակով «Ինչ է հիշում գրադարանը» էսսեում։", "Что хочет сказать автор эссе «Что помнит библиотека» примером двух женщин, спасших «Мушский гомилиарий»?"),
        [t("Heavy books should not be written", "Ծանր գրքեր պետք չէ գրել", "Не нужно писать тяжёлые книги"), t("Books were very expensive then", "Այն ժամանակ գրքերը շատ թանկ էին", "Книги тогда стоили очень дорого"), t("Every family must own an old manuscript", "Ամեն ընտանիք պիտի հին ձեռագիր ունենա", "В каждой семье должна быть старинная рукопись"), t("For people memory can be as dear as life itself", "Հիշողությունը մարդու համար կարող է կյանքի չափ թանկ լինել", "Память может быть дорога людям, как сама жизнь")],
        3,
        t("They left their belongings and took a book, because with it they saved a people's memory.", "Նրանք թողեցին ունեցվածքը և վերցրին գիրքը, որովհետև դրանով ժողովրդի հիշողությունն էին փրկում։", "Они оставили вещи и взяли книгу, потому что вместе с ней спасали память народа."),
      ),
      q(
        t("According to 'What a Library Remembers', when does a book become memory?", "Ե՞րբ է գիրքը հիշողություն դառնում՝ ըստ «Ինչ է հիշում գրադարանը» էսսեի։", "Когда, по мысли эссе «Что помнит библиотека», книга становится памятью?"),
        [t("When somebody opens and reads it", "Երբ մեկը բացում և կարդում է այն", "Когда её кто-то открывает и читает"), t("When it is a hundred years old", "Երբ դառնում է հարյուր տարեկան", "Когда ей исполняется сто лет"), t("When it is put into a computer", "Երբ այն մտցնում են համակարգիչ", "Когда её заносят в компьютер")],
        0,
        t("A memory nobody looks into is only a cupboard, the essay says.", "Հիշողությունը, որի մեջ ոչ ոք չի նայում, սոսկ պահարան է,— ասվում է էսսեում։", "Память, в которую никто не заглядывает, — всего лишь шкаф, говорится в эссе."),
      ),
      match(
        t("Match the words about old books with their meanings.", "Հին գրքերին վերաբերող բառերը միացրո՛ւ իրենց իմաստներին։", "Соедини слова о старинных книгах с их значениями."),
        [[t("scribe", "գրիչ", "писец"), t("a person who copies books by hand", "ձեռքով գիրք ընդօրինակող մարդ", "человек, переписывающий книги от руки")], [t("colophon", "հիշատակարան", "памятная запись"), t("the scribe's note at the end", "գրչի խոսքը գրքի վերջում", "слова писца в конце книги")], [t("parchment", "մագաղաթ", "пергамент"), t("skin prepared for writing", "գրելու համար մշակված կաշի", "кожа, выделанная для письма")]],
      ),
    ],
    20,
  ),
  lesson(
    "two-brothers-and-the-gold",
    ["Two Brothers and the Gold — Leo Tolstoy", "Երկու եղբայր և ոսկին — Լև Տոլստոյ", "Два брата и золото — Лев Толстой"],
    {
      en: ["Understand a parable: a short tale that carries a thought", "Weigh two answers to one question", "Learn to argue with an author respectfully"],
      hy: ["Հասկանալ առակը՝ մի միտք կրող կարճ պատմությունը", "Կշռադատել մեկ հարցի երկու պատասխան", "Սովորել հարգանքով վիճել հեղինակի հետ"],
      ru: ["Понять притчу — короткую историю, которая несёт мысль", "Взвесить два ответа на один вопрос", "Научиться уважительно спорить с автором"],
    },
    {
      en: `In his later years Leo Tolstoy (1828–1910) ploughed, sewed boots and thought a great deal about labour and money. In 1885 he wrote this parable. It is retold here for this app, slightly shortened, and followed by a few thoughts about it from the app.

## The parable

Long ago, not far from Jerusalem, there lived two brothers. The elder was called Afanasy, the younger Ioann. They lived in a cave on a hill and ate what people gave them. They spent every day in work, but it was not their own work, it was the work of the poor. Wherever there were people worn out with toil, wherever there were sick people, orphans and widows, the brothers went there, worked, and left without taking payment.

All week they were apart, and only on Saturday evening did they come home. On Sunday they prayed and talked, and an angel of God came down to them and blessed them. On Monday they set out again, each his own way.

So they lived for many years.

One Monday, when they had already parted, Afanasy felt sorry to leave his dear brother. He stopped and looked back. Ioann was walking with his head bent, not looking round. Suddenly he stopped too, shaded his eyes with his hand and gazed at something. Then he went closer, and all at once he leapt aside and ran, without turning his head, down the hill and up the next one, as if a wild beast were chasing him.

Afanasy was surprised and went back to see what had frightened his brother so. Something was shining in the sun. He came nearer: in the grass, as if poured out of a measure, lay a heap of gold.

"What was he afraid of?" thought Afanasy. "There is no sin in gold, the sin is in man. With gold one can do evil, and one can do good. How many widows and orphans it could feed, how many naked people it could clothe, how many sick it could heal! We serve people now, but our service is small, for our strength is small. With this gold we could do more."

He wanted to say all this to his brother, but Ioann was already no more than a speck on the far hillside.

Afanasy filled his cloak with as much gold as he could carry and went to the city. He built three houses there: a shelter for widows and orphans, a hospital for the sick and the poor, and an inn for pilgrims and beggars. He found three good old men and set one over each house. And there were still three thousand gold pieces left, and he gave each of the old men a thousand to hand out to the poor.

The three houses filled with people, and everybody praised Afanasy. He was so glad of it that he did not want to leave the city. But he loved his brother, and, having said goodbye to all, without keeping a single coin for himself, he set out for home in the same old clothes in which he had come.

"My brother judged wrongly when he jumped away from the gold," he thought on the way. "Have I not done better?"

No sooner had he thought this than he saw on the road the angel who used to bless them. But now the angel looked at him sternly.

"For what, Lord?" was all Afanasy could say.

"Go away," said the angel. "You are not worthy to live with your brother. One leap of his is worth more than all you have done with your gold."

Afanasy began to speak of all the poor he had fed, of all the orphans he had sheltered.

"The one who laid the gold there to tempt you," said the angel, "taught you these words too."

Then Afanasy's conscience spoke. He understood that he had not done those deeds for God, and he wept and repented. The angel stepped aside, and there on the road stood Ioann, waiting for him.

From then on Afanasy no longer gave in to the tempter who had scattered the gold. And he understood that one can serve God and people not with gold, but only with labour.

And the brothers began to live as before.

## A few thoughts about it

You may want to argue with Tolstoy, and he would hardly mind. The hospital stayed in the city, didn't it? The orphans had a roof. Was that bad?

But look at where the angel stops Afanasy. Not beside the heap of gold and not at the door of the hospital. He stops him at the moment when Afanasy thinks: "Have I not done better than my brother?" While the brothers worked, nobody praised them, and they did not compare themselves with anyone. Money made Afanasy important. He gave people houses, but he stopped giving them himself.

There is a difference between sending help and coming to help. The first is sometimes necessary, and often more useful. But only the second makes you know the person whose field you are digging.

## Words to know

- **parable** — a short story that teaches a thought
- **toil** — hard, tiring work
- **to tempt** — to try to draw someone into doing wrong
- **conscience** — the inner voice that tells right from wrong

## Think about it

1. Whose side are you on, Afanasy's or Ioann's? Give one reason *against* your own opinion as well.
2. When have you helped somebody with your own hands? How did it differ from giving money or a present?`,
      hy: `Կյանքի վերջին տասնամյակներին Լև Տոլստոյը (1828–1910) հող էր վարում, երկարաճիտ կոշիկներ կարում և շատ էր մտածում աշխատանքի ու փողի մասին։ 1885 թվականին նա գրեց այս առակը։ Այստեղ այն վերապատմված է այս հավելվածի համար, մի փոքր կրճատված, իսկ վերջում հավելվածի կողմից մի քանի մտորում կա դրա մասին։

## Առակը

Հին ժամանակներում Երուսաղեմից ոչ հեռու երկու եղբայր էր ապրում՝ ավագը՝ Աֆանասի, կրտսերը՝ Իոանն։ Ապրում էին լեռան քարայրում և սնվում էին նրանով, ինչ մարդիկ էին տալիս։ Ամեն օր աշխատում էին, բայց ոչ թե իրենց, այլ աղքատների համար։ Որտեղ կային աշխատանքից ուժասպառ մարդիկ, որտեղ կային հիվանդներ, որբեր ու այրիներ, եղբայրները գնում էին այնտեղ, աշխատում ու հեռանում՝ առանց վարձ վերցնելու։

Ամբողջ շաբաթ առանձին էին, միայն շաբաթ երեկոյան էին տուն վերադառնում։ Կիրակի օրն աղոթում էին ու զրուցում, և Աստծո հրեշտակն իջնում էր, օրհնում նրանց։ Երկուշաբթի նորից ճանապարհ էին ընկնում՝ ամեն մեկն իր կողմը։

Այսպես ապրեցին երկար տարիներ։

Մի երկուշաբթի, երբ արդեն բաժանվել էին, Աֆանասին ափսոսաց, որ թողնում է սիրելի եղբորը։ Կանգ առավ ու ետ նայեց։ Իոաննը գնում էր գլուխը կախ, առանց շրջվելու։ Հանկարծ նա էլ կանգ առավ, ձեռքը դրեց աչքերի վրա և ինչ-որ բանի նայեց։ Մոտեցավ, հետո միանգամից ցատկեց մի կողմ ու, առանց ետ նայելու, վազեց սարն ի վար, հետո մյուս սարն ի վեր, կարծես գազան էր հետապնդում նրան։

Աֆանասին զարմացավ և ետ գնաց տեսնելու, թե ինչն է այդպես վախեցրել եղբորը։ Արևի տակ մի բան էր փայլում։ Մոտեցավ. խոտերի մեջ, կարծես չափամանից թափված, ոսկու կույտ էր։

«Ինչի՞ց վախեցավ,— մտածեց Աֆանասին։— Մեղքը ոսկու մեջ չէ, մեղքը մարդու մեջ է։ Ոսկով կարելի է չարիք գործել, կարելի է և բարիք։ Քանի՜ այրի ու որբ կարելի է կերակրել, քանի՜ մերկ հագցնել, քանի՜ հիվանդ բուժել։ Մենք հիմա էլ ենք ծառայում մարդկանց, բայց մեր ծառայությունը փոքր է, որովհետև ուժերս են քիչ։ Այս ոսկով ավելի շատ բան կանենք»։

Ուզում էր այս ամենն ասել եղբորը, բայց Իոաննն արդեն հեռավոր լանջին մի կետ էր դարձել։

Աֆանասին թիկնոցի մեջ լցրեց այնքան ոսկի, որքան կարող էր տանել, և գնաց քաղաք։ Երեք տուն կառուցեց՝ կացարան այրիների ու որբերի համար, հիվանդանոց՝ հիվանդների ու աղքատների, իջևան՝ ուխտավորների ու մուրացկանների համար։ Գտավ երեք բարի ծերունի և նրանց հանձնեց այդ տները։ Դեռ երեք հազար ոսկի էլ մնացել էր. ամեն ծերունուն հազարական տվեց, որ բաժանեն աղքատներին։

Երեք տունն էլ լցվեցին մարդկանցով, և բոլորը գովում էին Աֆանասիին։ Նա այնքան ուրախ էր, որ քաղաքից հեռանալ չէր ուզում։ Բայց սիրում էր եղբորը և, բոլորին հրաժեշտ տալով, իրեն ոչ մի ոսկի չպահելով, նույն հին հագուստով ճանապարհ ընկավ դեպի տուն։

«Եղբայրս սխալ դատեց, երբ փախավ ոսկուց,— մտածում էր ճանապարհին։— Մի՞թե ես ավելի լավ չարեցի»։

Հենց որ այս մտածեց, տեսավ, որ ճանապարհին կանգնած է այն հրեշտակը, որն իրենց օրհնում էր։ Բայց հիմա խիստ էր նայում։

— Ինչի՞ համար, Տե՛ր,— միայն այսքանը կարողացավ ասել Աֆանասին։

— Հեռացի՛ր,— ասաց հրեշտակը։— Արժանի չես ապրելու եղբորդ հետ։ Եղբորդ մեկ ցատկն ավելի թանկ է, քան այն բոլոր գործերը, որ արել ես քո ոսկով։

Աֆանասին սկսեց թվել, թե քանի աղքատի է կերակրել, քանի որբի է կացարան տվել։

— Նա, ով ոսկին դրել էր այնտեղ, որ գայթակղի քեզ,— ասաց հրեշտակը,— այդ խոսքերն էլ է սովորեցրել։

Այդ ժամանակ Աֆանասիի խիղճը խոսեց։ Նա հասկացավ, որ այդ գործերն Աստծո համար չէր արել, լաց եղավ ու զղջաց։ Հրեշտակը մի կողմ քաշվեց, և ճանապարհին երևաց Իոաննը, որ կանգնած սպասում էր եղբորը։

Այդ օրվանից Աֆանասին այլևս չէր ենթարկվում ոսկի շաղ տվող գայթակղիչին։ Եվ հասկացավ, որ Աստծուն ու մարդկանց կարելի է ծառայել ոչ թե ոսկով, այլ միայն աշխատանքով։

Ու եղբայրներն սկսեցին ապրել առաջվա պես։

## Մի քանի մտորում

Գուցե ուզենաս վիճել Տոլստոյի հետ, և նա հազիվ թե նեղանար։ Չէ՞ որ հիվանդանոցը մնաց քաղաքում։ Որբերը տանիք ունեցան։ Դա վա՞տ էր։

Բայց նայի՛ր, թե որտեղ է հրեշտակը կանգնեցնում Աֆանասիին։ Ո՛չ ոսկու կույտի մոտ, ո՛չ էլ հիվանդանոցի դռանը։ Կանգնեցնում է այն պահին, երբ Աֆանասին մտածում է. «Մի՞թե ես եղբորիցս լավը չեմ»։ Քանի դեռ եղբայրներն աշխատում էին, ոչ ոք նրանց չէր գովում, և նրանք իրենց ուրիշի հետ չէին համեմատում։ Փողն Աֆանասիին կարևոր մարդ դարձրեց։ Նա մարդկանց տներ տվեց, բայց դադարեց ինքն իրեն նվիրել նրանց։

Մի բան է օգնություն ուղարկելը, ուրիշ բան՝ օգնության գալը։ Առաջինը երբեմն անհրաժեշտ է, հաճախ էլ՝ ավելի օգտակար։ Բայց միայն երկրորդի շնորհիվ ես ճանաչում այն մարդուն, ում հողը փորում ես։

## Բառարան

- **առակ** — խրատական միտք կրող կարճ պատմություն
- **իջևան** — ճամփորդների գիշերելու տեղ
- **գայթակղել** — դեպի վատ արարքը հրապուրել
- **խիղճ** — ներքին ձայն, որ տարբերում է բարին ու չարը

## Մտածի՛ր

1. Ո՞ւմ կողմն ես՝ Աֆանասիի՞, թե՞ Իոաննի։ Մի փաստարկ էլ բեր *քո իսկ կարծիքի դեմ*։
2. Ե՞րբ ես քո ձեռքերով օգնել մեկին։ Ինչո՞վ էր դա տարբերվում փող կամ նվեր տալուց։`,
      ru: `В поздние годы Лев Толстой (1828–1910) пахал землю, шил сапоги и много думал о труде и о деньгах. В 1885 году он написал эту притчу. Здесь она дана в пересказе для этого приложения, немного сокращённая, а в конце — несколько мыслей о ней от приложения.

## Притча

В давние времена недалеко от Иерусалима жили два брата: старший — Афанасий, младший — Иоанн. Жили они в горной пещере и кормились тем, что подавали люди. Каждый день братья работали, но не на себя, а на бедных. Где были измученные трудом, где были больные, сироты и вдовы, туда они и шли, работали и уходили, не взяв платы.

Всю неделю братья проводили врозь и только в субботу вечером возвращались домой. В воскресенье молились и беседовали, и ангел Божий сходил к ним и благословлял их. А в понедельник расходились снова, каждый в свою сторону.

Так прожили они много лет.

Однажды в понедельник, когда братья уже разошлись, Афанасию стало жаль расставаться с любимым братом. Он остановился и оглянулся. Иоанн шёл, опустив голову, и назад не смотрел. Вдруг и он остановился, заслонил глаза рукой и стал во что-то вглядываться. Потом подошёл ближе — и разом отпрыгнул в сторону и, не оглядываясь, побежал под гору, а потом в гору, будто гнался за ним лютый зверь.

Удивился Афанасий и вернулся посмотреть, что так напугало брата. Что-то блестело на солнце. Подошёл он ближе: на траве, словно высыпанная из меры, лежала куча золота.

«Чего он испугался? — подумал Афанасий. — В золоте греха нет, грех в человеке. Золотом можно сделать зло, а можно и добро. Сколько вдов и сирот можно накормить, сколько нагих одеть, сколько больных вылечить! Мы и теперь служим людям, но служба наша мала, потому что силы наши малы. А с этим золотом мы сделаем больше».

Хотел он сказать всё это брату, но Иоанн был уже только точкой на дальнем склоне.

Насыпал Афанасий в плащ столько золота, сколько мог унести, и пошёл в город. Там построил он три дома: приют для вдов и сирот, больницу для больных и убогих и странноприимный дом для странников и нищих. Нашёл трёх добрых старцев и поставил над каждым домом по одному. И ещё осталось у него три тысячи золотых, и дал он каждому старцу по тысяче, чтобы раздавали бедным.

Наполнились все три дома людьми, и все хвалили Афанасия. И так он этому радовался, что не хотелось ему уходить из города. Но он любил брата и, простившись со всеми, не оставив себе ни одной монеты, в той же старой одежде отправился домой.

«Неправильно рассудил мой брат, когда отпрыгнул от золота, — думал он дорогой. — Разве я не лучше сделал?»

И только он это подумал, как увидел на дороге того ангела, который благословлял их. Но теперь ангел смотрел на него строго.

— За что, Господи? — только и мог сказать Афанасий.

— Уйди отсюда, — сказал ангел. — Ты недостоин жить с братом твоим. Один его прыжок дороже всех дел, которые ты сделал своим золотом.

Стал Афанасий говорить, скольких бедных он накормил, скольких сирот приютил.

— Тот, кто положил золото, чтобы соблазнить тебя, — ответил ангел, — научил тебя и этим словам.

И тогда заговорила в Афанасии совесть. Понял он, что не для Бога делал эти дела, заплакал и раскаялся. Ангел отступил с дороги, и на ней оказался Иоанн: он стоял и ждал брата.

С тех пор Афанасий больше не поддавался искусителю, рассыпавшему золото. И понял он, что служить Богу и людям можно не золотом, а только трудом.

И стали братья жить по-прежнему.

## Несколько мыслей

Может быть, тебе хочется поспорить с Толстым, и он вряд ли обиделся бы. Ведь больница-то осталась в городе. У сирот появилась крыша. Разве это плохо?

Но посмотри, где ангел останавливает Афанасия. Не возле кучи золота и не у дверей больницы. Он останавливает его в ту минуту, когда Афанасий думает: «Разве я не лучше брата?» Пока братья работали, никто их не хвалил, и они ни с кем себя не сравнивали. Деньги сделали Афанасия важным. Он дал людям дома, но перестал отдавать самого себя.

Прислать помощь и прийти на помощь — вещи разные. Первое бывает необходимо, а часто и полезнее. Но только второе позволяет узнать человека, чьё поле ты копаешь.

## Слова

- **притча** — короткая история, в которой спрятано поучение
- **странноприимный дом** — приют для путников и паломников
- **искуситель** — тот, кто склоняет к дурному
- **совесть** — внутренний голос, который отличает добро от зла

## Подумай

1. На чьей ты стороне — Афанасия или Иоанна? Назови один довод и *против* собственного мнения.
2. Когда ты помогал кому-то своими руками? Чем это отличалось от денег или подарка?`,
    },
    [
      q(
        t("In Tolstoy's 'Two Brothers and the Gold', how do the brothers serve people at the beginning?", "Ինչպե՞ս են եղբայրները սկզբում ծառայում մարդկանց Տոլստոյի «Երկու եղբայր և ոսկին» առակում։", "Как братья служат людям в начале притчи Толстого «Два брата и золото»?"),
        [t("They lend money to the poor", "Աղքատներին պարտքով փող են տալիս", "Дают бедным деньги в долг"), t("They build hospitals", "Հիվանդանոցներ են կառուցում", "Строят больницы"), t("They teach children to read", "Երեխաներին կարդալ են սովորեցնում", "Учат детей читать"), t("They do the work of the poor and take no payment", "Անում են աղքատների աշխատանքը և վարձ չեն վերցնում", "Выполняют работу бедных и не берут платы")],
        3,
        t("They go wherever people are worn out or ill, work there and leave without payment.", "Գնում են այնտեղ, որտեղ ուժասպառ ու հիվանդ մարդիկ կան, աշխատում են և հեռանում առանց վարձի։", "Они идут туда, где люди измучены и больны, работают и уходят без платы."),
      ),
      q(
        t("In 'Two Brothers and the Gold', at what moment does the angel stop Afanasy?", "Ո՞ր պահին է հրեշտակը կանգնեցնում Աֆանասիին «Երկու եղբայր և ոսկին» առակում։", "В какую минуту ангел останавливает Афанасия в притче «Два брата и золото»?"),
        [t("When he is picking up the gold", "Երբ վերցնում է ոսկին", "Когда он поднимает золото"), t("When he thinks that he has done better than his brother", "Երբ մտածում է, թե ինքը եղբորից լավ է վարվել", "Когда он думает, что поступил лучше брата"), t("When he keeps a coin for himself", "Երբ մի ոսկի պահում է իրեն", "Когда он оставляет себе монету")],
        1,
        t("He kept no coin for himself; what the angel meets on the road is his pride.", "Նա իրեն ոչ մի ոսկի չէր պահել. հրեշտակը ճանապարհին հանդիպում է նրա հպարտությանը։", "Монет он себе не оставил; на дороге ангел встречает его гордость."),
      ),
      q(
        t("What thought does Tolstoy's parable 'Two Brothers and the Gold' end with?", "Ի՞նչ մտքով է ավարտվում Տոլստոյի «Երկու եղբայր և ոսկին» առակը։", "Какой мыслью заканчивается притча Толстого «Два брата и золото»?"),
        [t("Gold should be hidden from robbers", "Ոսկին պետք է թաքցնել ավազակներից", "Золото надо прятать от разбойников"), t("Brothers should never part", "Եղբայրները երբեք չպետք է բաժանվեն", "Братьям нельзя расставаться"), t("People are truly served by labour, not by gold", "Մարդկանց իսկապես ծառայում են աշխատանքով, ոչ թե ոսկով", "По-настоящему людям служат трудом, а не золотом"), t("Cities are better than caves", "Քաղաքը քարայրից լավ է", "В городе лучше, чем в пещере")],
        2,
        t("This is what Afanasy understands, and the brothers go back to their old life.", "Հենց դա է հասկանում Աֆանասին, և եղբայրները վերադառնում են իրենց կյանքին։", "Именно это понимает Афанасий, и братья возвращаются к прежней жизни."),
      ),
      order(
        t("Put the events of 'Two Brothers and the Gold' in order.", "Հերթականությամբ դասավորի՛ր «Երկու եղբայր և ոսկին» առակի դեպքերը։", "Расставь события притчи «Два брата и золото» по порядку."),
        [t("Ioann leaps away and runs", "Իոաննը ցատկում ու փախչում է", "Иоанн отпрыгивает и бежит"), t("Afanasy carries the gold to the city", "Աֆանասին ոսկին տանում է քաղաք", "Афанасий несёт золото в город"), t("Three houses are built", "Երեք տուն է կառուցվում", "Построены три дома"), t("The angel speaks sternly", "Հրեշտակը խիստ է խոսում", "Ангел говорит строго"), t("The brothers live as before", "Եղբայրներն ապրում են առաջվա պես", "Братья живут по-прежнему")],
      ),
    ],
    20,
  ),
];
