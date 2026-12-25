import { lesson, match, order, q, t } from "../../types";

export const stories = [
  lesson(
    "four-wishes",
    ["Four Wishes — Konstantin Ushinsky", "Չորս ցանկություն — Կոնստանտին Ուշինսկի", "Четыре желания — Константин Ушинский"],
    {
      en: ["Read a story about the four seasons", "Notice how Mitya changes his mind", "Talk about what is good in each season"],
      hy: ["Կարդալ պատմվածք չորս եղանակների մասին", "Նկատել, թե ինչպես է Միտյան փոխում կարծիքը", "Խոսել այն մասին, թե ինչն է լավ ամեն եղանակի մեջ"],
      ru: ["Прочитать рассказ о четырёх временах года", "Заметить, как Митя меняет своё мнение", "Поговорить о том, что хорошего в каждом времени года"],
    },
    {
      en: `Konstantin Ushinsky was a Russian teacher who lived in the 19th century. He wrote short stories for children who were learning to read. This one is retold.

## The story

All day Mitya rode his sledge down the icy hill and skated on the frozen river. He ran home with red cheeks.

"Father, winter is such fun!" he said. "I wish it were always winter!"

"Write your wish in my little notebook," said Father. And Mitya wrote it down.

Spring came. Mitya ran over the green meadow after bright butterflies. He picked a bunch of flowers and brought it to his father.

"How lovely spring is! I wish it were always spring!"

Father took out the notebook again. "Write it down, Mitya."

Then it was summer. Mitya went with his father to cut hay. The long day was full of joy: the boy caught fish, picked berries and rolled in the sweet-smelling hay. In the evening he said:

"I had so much fun today! I wish summer would never end!"

And this wish, too, went into the notebook.

Autumn came. In the garden they were picking red apples and yellow pears. Mitya was delighted.

"Father, autumn is the best of all the seasons!"

Father smiled. He opened the little notebook and showed it to the boy.

"Look, Mitya. You said the very same thing about spring, and about winter, and about summer."

## Words to know

- **sledge** — a thing you sit on to slide over snow
- **meadow** — a wide field of grass and flowers
- **hay** — dry grass, food for cows and horses
- **delighted** — very happy

## Think about it

- Was Mitya telling lies? Why did his wish change?
- What would you write in the notebook today?`,
      hy: `Կոնստանտին Ուշինսկին ռուս մանկավարժ էր, ապրել է 19-րդ դարում։ Նա կարճ պատմվածքներ էր գրում այն երեխաների համար, որոնք կարդալ են սովորում։ Այս պատմվածքը վերապատմված է։

## Պատմվածքը

Ամբողջ օրը Միտյան սահնակով իջնում էր սառցե բլրից ու չմշկում էր սառած գետի վրա։ Կարմիր-կարմիր այտերով վազեց տուն։

— Հայրի՛կ, ի՜նչ լավն է ձմեռը, — ասաց նա։ — Երանի միշտ ձմե՛ռ լիներ։

— Գրի՛ր ցանկությունդ իմ տետրակում, — ասաց հայրը։

Ու Միտյան գրեց։

Եկավ գարունը։ Միտյան կանաչ մարգագետնում վազում էր գույնզգույն թիթեռների հետևից։ Մի փունջ ծաղիկ քաղեց ու բերեց հորը։

— Ի՜նչ սիրուն է գարունը։ Երանի միշտ գարո՛ւն լիներ։

Հայրը նորից հանեց տետրակը։

— Գրի՛ր, Միտյա՛։

Հետո ամառ եղավ։ Միտյան հոր հետ գնաց խոտհունձի։ Երկար օրն ուրախությամբ լի էր. տղան ձուկ բռնեց, հատապտուղ հավաքեց, թավալվեց բուրավետ խոտի մեջ։ Երեկոյան ասաց.

— Ի՜նչ ուրախ օր էր։ Երանի ամառը երբեք չվերջանա՛ր։

Այս ցանկությունն էլ գրվեց տետրակում։

Եկավ աշունը։ Այգում կարմիր խնձոր ու դեղին տանձ էին քաղում։ Միտյան հիացած էր։

— Հայրի՛կ, աշունը բոլոր եղանակներից լավն է։

Հայրը ժպտաց։ Բացեց փոքրիկ տետրակն ու ցույց տվեց տղային։

— Նայի՛ր, Միտյա՛։ Դու նույն բանն ասել ես գարնան մասին էլ, ձմռան մասին էլ, ամռան մասին էլ։

## Նոր բառեր

- **չմշկել** — չմուշկներով սահել սառույցի վրա
- **մարգագետին** — խոտով ու ծաղիկներով ծածկված լայն տեղ
- **խոտհունձ** — խոտ հնձելու ժամանակ
- **հիացած** — շատ ուրախ ու զարմացած

## Մտածի՛ր

- Միտյան սո՞ւտ էր ասում։ Ինչո՞ւ էր փոխվում նրա ցանկությունը։
- Այսօր դու ի՞նչ կգրեիր այդ տետրակում։`,
      ru: `Константин Ушинский был русским учителем, он жил в 19 веке. Он писал короткие рассказы для детей, которые учатся читать. Здесь рассказ в пересказе.

## Рассказ

Весь день Митя катался на санках с ледяной горы и на коньках по замёрзшей реке. Домой он прибежал с красными щеками.

— Папа, как весело зимой! — сказал он. — Хочу, чтобы всегда была зима!

— Запиши своё желание в мою книжечку, — сказал отец.

И Митя записал.

Пришла весна. Митя бегал по зелёному лугу за пёстрыми бабочками. Нарвал букет цветов и принёс отцу.

— Какая красивая весна! Хочу, чтобы всегда была весна!

Отец опять достал книжечку.

— Запиши, Митя.

Потом настало лето. Митя поехал с отцом на сенокос. Длинный день был полон радости: мальчик ловил рыбу, собирал ягоды, кувыркался в душистом сене. Вечером он сказал:

— Как же весело было сегодня! Вот бы лето никогда не кончалось!

И это желание тоже попало в книжечку.

Наступила осень. В саду собирали красные яблоки и жёлтые груши. Митя был в восторге.

— Папа, осень лучше всех времён года!

Отец улыбнулся. Он открыл маленькую книжечку и показал мальчику.

— Смотри, Митя. То же самое ты говорил и о весне, и о зиме, и о лете.

## Новые слова

- **луг** — широкое место, где растут трава и цветы
- **сенокос** — время, когда косят траву на сено
- **душистый** — с приятным запахом
- **быть в восторге** — очень сильно радоваться

## Подумай

- Митя обманывал? Почему его желание менялось?
- Что бы ты сегодня записал в книжечку?`,
    },
    [
      q(
        t("In Ushinsky's 'Four Wishes', why does Father ask Mitya to write his wishes down?", "Ուշինսկու «Չորս ցանկություն» պատմվածքում ինչո՞ւ է հայրը խնդրում Միտյային գրի առնել ցանկությունները։", "Зачем отец в рассказе Ушинского «Четыре желания» просит Митю записывать желания?"),
        [t("To buy him presents later", "Որ հետո նվերներ գնի", "Чтобы потом купить подарки"), t("So that Mitya can see later that he liked every season", "Որ Միտյան հետո տեսնի, թե իրեն բոլոր եղանակներն էլ դուր են եկել", "Чтобы Митя потом увидел, что ему нравилось каждое время года"), t("Because Mitya writes badly", "Որովհետև Միտյան վատ է գրում", "Потому что Митя плохо пишет")],
        1,
        t("In autumn Father opens the notebook and shows Mitya his own words.", "Աշնանը հայրը բացում է տետրակն ու Միտյային ցույց տալիս իր իսկ խոսքերը։", "Осенью отец открывает книжечку и показывает Мите его собственные слова."),
      ),
      q(
        t("In 'Four Wishes', why does Mitya want each season to last for ever?", "«Չորս ցանկություն» պատմվածքում ինչո՞ւ է Միտյան ուզում, որ ամեն եղանակ միշտ մնա։", "Почему в «Четырёх желаниях» Митя хочет, чтобы каждое время года длилось всегда?"),
        [t("Because every season brings him its own joy", "Որովհետև ամեն եղանակ իր ուրախությունն է բերում", "Потому что каждое время года приносит свою радость"), t("Because he does not like school", "Որովհետև դպրոց չի սիրում", "Потому что он не любит школу"), t("Because he forgets things quickly", "Որովհետև ամեն ինչ արագ մոռանում է", "Потому что он всё быстро забывает")],
        0,
        t("Sledging, butterflies, hay, apples: there is something good all year round.", "Սահնակ, թիթեռներ, խոտ, խնձոր. ամբողջ տարին մի լավ բան կա։", "Санки, бабочки, сено, яблоки: круглый год есть что-то хорошее."),
      ),
      q(
        t("What is the main idea of Ushinsky's 'Four Wishes'?", "Ո՞րն է Ուշինսկու «Չորս ցանկություն» պատմվածքի գլխավոր միտքը։", "Какая главная мысль рассказа Ушинского «Четыре желания»?"),
        [t("Winter is the best season", "Ամենալավ եղանակը ձմեռն է", "Зима лучше всего"), t("Wishes should be kept secret", "Ցանկությունները պետք է գաղտնի պահել", "Желания надо держать в тайне"), t("Every season is good in its own way", "Ամեն եղանակ յուրովի լավն է", "Каждое время года хорошо по-своему")],
        2,
        t("Mitya loves winter, spring, summer and autumn, each for its own reason.", "Միտյան սիրում է ձմեռն էլ, գարունն էլ, ամառն էլ, աշունն էլ՝ ամեն մեկն իր պատճառով։", "Митя любит и зиму, и весну, и лето, и осень, каждую пору за своё."),
      ),
      match(
        t("Match each season from 'Four Wishes' with what Mitya did in it.", "Միացրո՛ւ «Չորս ցանկություն» պատմվածքի եղանակներն ու այն, ինչ արել է Միտյան։", "Соедини времена года из «Четырёх желаний» с тем, что делал Митя."),
        [[t("Winter", "Ձմեռ", "Зима"), t("rode a sledge", "սահնակ էր քշում", "катался на санках")], [t("Spring", "Գարուն", "Весна"), t("ran after butterflies", "վազում էր թիթեռների հետևից", "бегал за бабочками")], [t("Summer", "Ամառ", "Лето"), t("rolled in the hay", "թավալվում էր խոտի մեջ", "кувыркался в сене")], [t("Autumn", "Աշուն", "Осень"), t("was glad of apples and pears", "ուրախանում էր խնձորով ու տանձով", "радовался яблокам и грушам")]],
        t("Each season has its own work and its own games.", "Ամեն եղանակ իր գործն ու իր խաղերն ունի։", "У каждого времени года свои дела и свои игры."),
      ),
    ],
    10,
  ),
  lesson(
    "the-old-man-and-the-apple-trees",
    ["The Old Man and the Apple Trees — Leo Tolstoy", "Ծերունին և խնձորենիները — Լև Տոլստոյ", "Старик и яблони — Лев Толстой"],
    {
      en: ["Understand a very short story with a big thought", "Explain why the old man plants trees", "Name something people did for you before you were born"],
      hy: ["Հասկանալ շատ կարճ պատմություն, որը մեծ միտք ունի", "Բացատրել, թե ինչու է ծերունին ծառ տնկում", "Ասել մի բան, որ մարդիկ արել են քեզ համար դեռ քո ծնվելուց առաջ"],
      ru: ["Понять очень короткий рассказ с большой мыслью", "Объяснить, зачем старик сажает деревья", "Назвать то, что люди сделали для тебя ещё до твоего рождения"],
    },
    {
      en: `Leo Tolstoy (1828–1910) was a great Russian writer. He opened a school for village children and wrote tiny stories for them. This one is only a few lines long in his book. Here it is retold with more detail.

## The story

It was a cool, bright day. An old man was digging in his garden. His back was bent and his beard was white. Beside him lay some thin little trees: young apple trees with bare roots.

He dug a hole. He set a little tree in it, covered the roots with earth and pressed the earth down with his foot. Then he walked a few steps and began to dig again.

People were passing by, and they stopped at the fence.

"What are you planting, Grandfather?"

"Apple trees," said the old man.

The people looked at the thin little trees, and then at his white beard.

"What do you need these apple trees for?" they asked. "It is a long time to wait for fruit from them. You will not eat even one little apple!"

The old man leaned on his spade. He was not angry. He smiled.

"I will not eat them," he said. "Others will eat them, and they will say thank you to me."

And he bent down and took the next little tree.

## Words to know

- **root** — the part of a tree that lives in the ground and drinks water
- **spade** — a tool for digging
- **fruit** — apples, pears, plums and so on

## Think about it

- Who may the "others" be?
- Do you know a tree that somebody planted before you were born?`,
      hy: `Լև Տոլստոյը (1828–1910) ռուս մեծ գրող էր։ Նա դպրոց էր բացել գյուղի երեխաների համար և նրանց համար փոքրիկ պատմություններ էր գրում։ Այս մեկը նրա գրքում ընդամենը մի քանի տող է։ Այստեղ այն վերապատմված է ավելի մանրամասն։

## Պատմվածքը

Զով ու պայծառ օր էր։ Մի ծերունի փորում էր այգու հողը։ Մեջքը կռացած էր, մորուքը՝ սպիտակ։ Կողքին բարակ տնկիներ էին դրված. ջահել խնձորենիներ՝ արմատները բաց։

Նա փոս փորեց։ Մի տնկի դրեց փոսի մեջ, արմատները ծածկեց հողով ու ոտքով ամրացրեց։ Հետո մի քանի քայլ գնաց ու նորից սկսեց փորել։

Մարդիկ էին անցնում։ Կանգնեցին ցանկապատի մոտ։

— Ի՞նչ ես տնկում, պապի՛։

— Խնձորենի, — ասաց ծերունին։

Մարդիկ նայեցին բարակ տնկիներին, հետո՝ նրա սպիտակ մորուքին։

— Ինչի՞դ են պետք այդ խնձորենիները, — հարցրին նրանք։ — Երկա՜ր պիտի սպասես, մինչև պտուղ տան։ Դու մի խնձոր էլ չես ուտի։

Ծերունին հենվեց բահին։ Չբարկացավ։ Ժպտաց։

— Ես չեմ ուտի, — ասաց նա, — ուրիշները կուտեն ու ինձ շնորհակալություն կասեն։

Ու կռացավ, վերցրեց հաջորդ տնկին։

## Նոր բառեր

- **տնկի** — փոքրիկ ծառ, որը պետք է դնել հողի մեջ
- **արմատ** — ծառի այն մասը, որը հողի մեջ է և ջուր է խմում
- **բահ** — հող փորելու գործիք

## Մտածի՛ր

- Ովքե՞ր կարող են լինել այդ «ուրիշները»։
- Գիտե՞ս մի ծառ, որը տնկել են քո ծնվելուց առաջ։`,
      ru: `Лев Толстой (1828–1910) был великим русским писателем. Он открыл школу для деревенских детей и писал для них крошечные рассказы. В его книге этот рассказ занимает всего несколько строк. Здесь он в пересказе, с подробностями.

## Рассказ

Был прохладный ясный день. Старик копал землю в саду. Спина у него была согнутая, а борода белая. Рядом лежали тонкие деревца: молодые яблони с голыми корнями.

Он выкопал ямку. Поставил в неё деревце, засыпал корни землёй и притоптал ногой. Потом отошёл на несколько шагов и снова стал копать.

Мимо шли люди. Они остановились у забора.

— Что ты сажаешь, дедушка?

— Яблони, — ответил старик.

Люди посмотрели на тонкие деревца, потом на его белую бороду.

— Зачем тебе эти яблони? — спросили они. — Долго ждать от них плодов. Ты и яблочка с них не съешь!

Старик опёрся на лопату. Он не рассердился. Он улыбнулся.

— Я не съем, — сказал он. — Другие съедят и мне спасибо скажут.

И он наклонился и взял следующее деревце.

## Новые слова

- **корень** — часть дерева, которая живёт в земле и пьёт воду
- **притоптать** — придавить ногой
- **плод** — яблоко, груша, слива и другое

## Подумай

- Кто могут быть эти «другие»?
- Знаешь ли ты дерево, которое посадили ещё до твоего рождения?`,
    },
    [
      q(
        t("In Tolstoy's 'The Old Man and the Apple Trees', why are the passers-by surprised?", "Տոլստոյի «Ծերունին և խնձորենիները» պատմվածքում ինչո՞ւ են զարմանում անցորդները։", "Почему удивляются прохожие в рассказе Толстого «Старик и яблони»?"),
        [t("Apple trees do not grow in gardens", "Խնձորենին այգում չի աճում", "Яблони не растут в садах"), t("The old man is planting them at night", "Ծերունին գիշերն է տնկում", "Старик сажает их ночью"), t("The old man is digging with his hands", "Ծերունին ձեռքերով է փորում", "Старик копает руками"), t("The old man will not live to eat the apples", "Ծերունին չի հասցնի այդ խնձորներից ուտել", "Старик не доживёт до этих яблок")],
        3,
        t("Young trees need years to give fruit, and the man is already old.", "Տնկին տարիներ հետո է պտուղ տալիս, իսկ մարդն արդեն ծեր է։", "Молодые деревья дают плоды через годы, а человек уже стар."),
      ),
      q(
        t("In 'The Old Man and the Apple Trees', whom does the old man plant the trees for?", "«Ծերունին և խնձորենիները» պատմվածքում ո՞ւմ համար է ծերունին ծառեր տնկում։", "Для кого старик сажает деревья в рассказе «Старик и яблони»?"),
        [t("For the people who will come after him", "Այն մարդկանց համար, որոնք կապրեն իրենից հետո", "Для людей, которые будут жить после него"), t("Only for himself", "Միայն իր համար", "Только для себя"), t("To sell them tomorrow", "Որ վաղը վաճառի", "Чтобы завтра продать")],
        0,
        t("He says that others will eat the apples and thank him.", "Նա ասում է, որ ուրիշները կուտեն խնձորներն ու շնորհակալություն կասեն։", "Он говорит, что другие съедят яблоки и скажут спасибо."),
      ),
      q(
        t("What kind of person is the old man in Tolstoy's 'The Old Man and the Apple Trees'?", "Ինչպիսի՞ մարդ է ծերունին Տոլստոյի «Ծերունին և խնձորենիները» պատմվածքում։", "Какой человек старик в рассказе Толстого «Старик и яблони»?"),
        [t("Lazy", "Ծույլ", "Ленивый"), t("Generous", "Առատաձեռն", "Щедрый"), t("Greedy", "Ագահ", "Жадный")],
        1,
        t("He works hard for a gift he will never use himself.", "Նա աշխատում է մի նվերի համար, որից ինքը չի օգտվի։", "Он трудится ради подарка, которым сам не воспользуется."),
      ),
      order(
        t("How did the old man in Tolstoy's story plant a tree? Put the steps in order.", "Ինչպե՞ս էր ծառ տնկում Տոլստոյի ծերունին։ Դասավորի՛ր քայլերը։", "Как старик из рассказа Толстого сажал дерево? Расставь шаги по порядку."),
        [t("He digs a hole", "Փոս է փորում", "Копает ямку"), t("He sets the little tree in it", "Տնկին դնում է փոսի մեջ", "Ставит в неё деревце"), t("He covers the roots with earth", "Արմատները ծածկում է հողով", "Засыпает корни землёй"), t("He presses the earth down", "Ոտքով ամրացնում է հողը", "Притаптывает землю")],
        t("The roots must be covered so that they do not dry out.", "Արմատները պետք է ծածկել, որ չչորանան։", "Корни надо засыпать, чтобы они не высохли."),
      ),
    ],
    10,
  ),
  lesson(
    "the-bee-and-the-hen",
    ["The Bee and the Hen — Ghazaros Aghayan", "Մեղուն ու հավը — Ղազարոս Աղայան", "Пчела и курица — Газарос Агаян"],
    {
      en: ["Read a funny conversation between two animals", "Compare someone who boasts with someone who works quietly", "Read the parts aloud in two voices"],
      hy: ["Կարդալ երկու կենդանու զվարճալի զրույց", "Համեմատել պարծենկոտին և լուռ աշխատողին", "Բարձրաձայն կարդալ երկու տարբեր ձայնով"],
      ru: ["Прочитать весёлый разговор двух героев", "Сравнить того, кто хвастается, и того, кто тихо трудится", "Прочитать вслух на два голоса"],
    },
    {
      en: `Ghazaros Aghayan (1840–1911) was an Armenian writer and teacher. He wrote many tiny stories for children. This one is from 1902; it is retold here.

## The story

A hen was walking in the yard. She saw a bee on a flower and began to laugh.

"What a useless fly you are!" said the hen. "All day long you hop from flower to flower, and you are no good for anything."

"And what do you do, Mother Hen?" asked the bee.

"Don't you know? I am not idle like you, I do not go about buzzing. I lay an egg every day. A whole egg! Do you know what one egg costs?"

"I know, I know," said the bee. "But until now I thought that you laid a hundred eggs a day."

"A hundred eggs in one day? How could anyone do that, you silly bee!"

"Then why do you cackle a hundred times?" asked the bee. "Cluck-cluck-cluck! Hey, everybody, listen, I have laid an egg! If you ask me, one egg is very little for so much noise. Isn't that so, wise Mother Hen?"

The hen was hurt.

"And what do you make, if my egg is too little for you?"

"What I make, I do not shout about," said the bee. "I keep my head down and I make honey. Do you know what honey is? No, Mother Hen, that is not hen's food."

And the bee flew off to the next flower.

## Words to know

- **useless** — good for nothing
- **idle** — not working, doing nothing
- **to cackle** — to make a loud noise like a hen
- **to boast** — to praise yourself too much

## Think about it

- Is an egg a good thing? Then what is the hen's mistake?
- Is it all right to be glad when you have done something well? How can you show it without boasting?`,
      hy: `Ղազարոս Աղայանը (1840–1911) հայ գրող և ուսուցիչ էր։ Նա երեխաների համար շատ փոքրիկ պատմություններ է գրել։ Այս մեկը 1902 թվականից է. այստեղ այն վերապատմված է։

## Պատմվածքը

Հավը ման էր գալիս բակում։ Ծաղկի վրա մի մեղու տեսավ ու սկսեց ծիծաղել։

— Ի՜նչ անպետք ճանճ ես դու, — ասաց հավը։ — Ամբողջ օրը ծաղկից ծաղիկ ես թռչում ու ոչ մի բանի պետք չես գալիս։

— Իսկ դու ի՞նչ ես անում, հավի՛կ-մարի՛կ, — հարցրեց մեղուն։

— Մի՞թե չգիտես։ Ես քեզ նման պարապ-սարապ չեմ տզզում։ Ես օրը մի ձու եմ ածում։ Մի ամբո՜ղջ ձու։ Գիտե՞ս՝ մի ձուն ինչ արժե։

— Գիտեմ, գիտեմ, — ասաց մեղուն։ — Բայց մինչև հիմա ես կարծում էի, թե դու օրը հարյուր ձու ես ածում։

— Օրը հարյո՞ւր ձու։ Այդպես բան կլինի՞, անխե՛լք մեղու։

— Հապա ինչո՞ւ ես հարյուր անգամ կչկչում, — հարցրեց մեղուն։ — Հե՜յ, լսե՛ք, ես ձու եմ ածե՜լ։ Իմ կարծիքով՝ այդքան աղմուկին մի ձուն շատ քիչ է։ Այդպես չէ՞, իմաստո՛ւն հավիկ-մարիկ։

Հավը նեղացավ։

— Իսկ դու ի՞նչ ես շինում, որ իմ ձուն քեզ քիչ է թվում։

— Ինչ որ շինում եմ, կչկչալով չեմ հայտնում ուրիշներին, — ասաց մեղուն։ — Գլուխս կախ՝ մեղր եմ շինում։ Գիտե՞ս՝ ինչ է մեղրը։ Չէ՛, հավի՛կ-մարի՛կ, դա հավի կերակուր չէ։

Ու մեղուն թռավ մյուս ծաղկի վրա։

## Նոր բառեր

- **պարապ-սարապ** — առանց գործի
- **կչկչալ** — հավի պես բարձր ձայն հանել
- **պարծենալ** — ինքն իրեն շատ գովել
- **իմաստուն** — շատ խելոք

## Մտածի՛ր

- Ձուն լա՞վ բան է։ Հապա ո՞րն է հավի սխալը։
- Կարելի՞ է ուրախանալ, երբ լավ գործ ես արել։ Ինչպե՞ս դա ցույց տալ առանց պարծենալու։`,
      ru: `Газарос Агаян (1840–1911) был армянским писателем и учителем. Он написал для детей много крошечных историй. Эта написана в 1902 году; здесь она в пересказе.

## Рассказ

Гуляла курица по двору. Увидела на цветке пчелу и стала смеяться.

— Какая ты бесполезная муха! — сказала курица. — Целый день скачешь с цветка на цветок, а толку от тебя никакого.

— А ты что делаешь, матушка-курица? — спросила пчела.

— Разве ты не знаешь? Я не бездельничаю, как ты, не летаю и не жужжу. Я каждый день несу яйцо. Целое яйцо! Знаешь, сколько стоит одно яйцо?

— Знаю, знаю, — сказала пчела. — Только я до сих пор думала, что ты несёшь сто яиц в день.

— Сто яиц в день? Да разве так бывает, глупая ты пчела!

— Тогда почему ты сто раз кудахчешь? — спросила пчела. — Куд-куда! Эй, слушайте все, я снесла яйцо! По-моему, для такого шума одного яйца маловато. Правда, мудрая матушка-курица?

Обиделась курица.

— А ты-то что делаешь, если моего яйца тебе мало?

— О том, что я делаю, я не кричу, — ответила пчела. — Опущу голову и делаю мёд. Знаешь, что такое мёд? Нет, матушка-курица, это не куриная еда.

И пчела полетела к следующему цветку.

## Новые слова

- **бесполезный** — ни на что не годный
- **бездельничать** — ничего не делать
- **кудахтать** — громко кричать, как курица
- **хвастаться** — слишком сильно себя хвалить

## Подумай

- Яйцо — это хорошо? Тогда в чём ошибка курицы?
- Можно ли радоваться, когда у тебя что-то получилось? Как показать это без хвастовства?`,
    },
    [
      q(
        t("In Aghayan's 'The Bee and the Hen', why does the bee say she thought the hen laid a hundred eggs a day?", "Աղայանի «Մեղուն ու հավը» պատմվածքում ինչո՞ւ է մեղուն ասում, թե կարծում էր՝ հավն օրը հարյուր ձու է ածում։", "Почему пчела в рассказе Агаяна «Пчела и курица» говорит, что думала, будто курица несёт сто яиц в день?"),
        [t("The bee cannot count", "Մեղուն հաշվել չգիտի", "Пчела не умеет считать"), t("She saw a hundred eggs in the yard", "Բակում հարյուր ձու է տեսել", "Она видела во дворе сто яиц"), t("The hen makes so much noise about one egg", "Հավը մի ձվի համար շատ աղմուկ է հանում", "Курица слишком шумит из-за одного яйца")],
        2,
        t("The bee is joking: the noise is big, but the egg is only one.", "Մեղուն կատակ է անում. աղմուկը մեծ է, իսկ ձուն՝ ընդամենը մեկը։", "Пчела шутит: шума много, а яйцо всего одно."),
      ),
      q(
        t("How is the bee different from the hen in Aghayan's 'The Bee and the Hen'?", "Ինչո՞վ է մեղուն տարբերվում հավից Աղայանի «Մեղուն ու հավը» պատմվածքում։", "Чем пчела отличается от курицы в рассказе Агаяна «Пчела и курица»?"),
        [t("She works without shouting about it", "Աշխատում է՝ առանց այդ մասին գոռալու", "Она трудится и не кричит об этом"), t("She does nothing all day", "Ամբողջ օրը ոչինչ չի անում", "Она целый день ничего не делает"), t("She is afraid of flowers", "Ծաղիկներից վախենում է", "Она боится цветов")],
        0,
        t("The bee keeps her head down and makes honey.", "Մեղուն գլուխը կախ մեղր է շինում։", "Пчела опускает голову и делает мёд."),
      ),
      q(
        t("In 'The Bee and the Hen', the hen calls the bee 'idle'. What does 'idle' mean?", "«Մեղուն ու հավը» պատմվածքում հավը մեղվին «պարապ-սարապ» է համարում։ Ի՞նչ է դա նշանակում։", "В рассказе «Пчела и курица» курица говорит, что пчела бездельничает. Что это значит?"),
        [t("Very busy", "Շատ զբաղված", "Очень занята"), t("Doing nothing", "Գործ չանող", "Ничего не делает"), t("Very small", "Շատ փոքրիկ", "Очень маленькая")],
        1,
        t("The hen thinks the bee does no work, but she is wrong.", "Հավը կարծում է, թե մեղուն չի աշխատում, բայց սխալվում է։", "Курица думает, что пчела не трудится, но ошибается."),
      ),
      match(
        t("Who says or does it in 'The Bee and the Hen'? Match the pairs.", "Ո՞վ ինչ է անում «Մեղուն ու հավը» պատմվածքում։ Միացրո՛ւ զույգերը։", "Кто что делает в рассказе «Пчела и курица»? Соедини пары."),
        [[t("The hen", "Հավը", "Курица"), t("lays an egg and boasts", "ձու է ածում ու պարծենում", "несёт яйцо и хвастается")], [t("The bee", "Մեղուն", "Пчела"), t("makes honey quietly", "լուռ մեղր է շինում", "тихо делает мёд")], [t("The flower", "Ծաղիկը", "Цветок"), t("is the place where the bee works", "մեղվի աշխատելու տեղն է", "место, где работает пчела")]],
        t("Both do something useful, but only one makes a noise about it.", "Երկուսն էլ օգտակար գործ են անում, բայց միայն մեկն է աղմկում։", "Обе делают полезное дело, но шумит об этом только одна."),
      ),
    ],
    10,
  ),
];
