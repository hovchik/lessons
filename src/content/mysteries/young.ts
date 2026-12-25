import type { Mystery } from "../mysteries";
import { t } from "../types";

export const YOUNG: Mystery[] = [
  {
    id: "bakery", emoji: "🥐", grades: "1–2",
    title: t("Crumbs in the bakery", "Փշրանքներ հացի փռում", "Крошки в пекарне"),
    intro: t("Somebody has nibbled the buns! Three guests come to the bakery: the cat, the goose and the sparrow. Who was it?", "Ինչ-որ մեկը բլիթներին ձեռք է տվել։ Փուռ երեք հյուր է գալիս՝ կատուն, սագը և ճնճղուկը։ Ո՞վ էր դա։", "Кто-то попробовал булочки! В пекарню приходят трое: кот, гусь и воробей. Кто же это был?"),
    steps: [
      {
        text: t("The baker made 10 buns. 8 buns are whole. The others have little holes.", "Հացթուխը 10 բլիթ է թխել։ 8 բլիթ ամբողջական է։ Մյուսների վրա փոքրիկ անցքեր կան։", "Пекарь испёк 10 булочек. 8 булочек целые. В остальных маленькие дырочки."),
        q: { kind: "number", prompt: t("How many buns have holes?", "Քանի՞ բլիթ անցք ունի։", "Сколько булочек с дырочками?"), answer: 2 },
        hint: t("Take 8 away from 10.", "10-ից հանի՛ր 8։", "Отними от 10 число 8."),
        clue: t("2 buns have little holes.", "2 բլիթի վրա փոքրիկ անցքեր կան։", "В 2 булочках маленькие дырочки."),
      },
      {
        text: t("The cat has flour on its nose! But look at the floor. There are tracks in the flour: three toes in front and one toe behind.", "Կատվի քիթը ալյուրոտ է։ Բայց նայի՛ր հատակին։ Ալյուրի մեջ հետքեր կան՝ երեք մատ առջևից և մեկ մատ հետևից։", "У кота нос в муке! Но посмотри на пол. В муке следы: три пальца впереди и один сзади."),
        q: { prompt: t("Who has feet like that?", "Ո՞վ ունի այդպիսի ոտքեր։", "У кого такие лапки?"), options: [t("A cat", "Կատուն", "У кота"), t("A bird", "Թռչունը", "У птицы"), t("A mouse", "Մուկը", "У мыши")], answer: 1 },
        hint: t("Who holds on to a branch with its toes?", "Ո՞վ է մատներով բռնվում ճյուղից։", "Кто держится пальцами за ветку?"),
        clue: t("It was a bird. The cat only slept on the flour sack.", "Դա թռչուն էր։ Կատուն պարզապես քնել էր ալյուրի պարկի վրա։", "Это была птица. Кот просто спал на мешке с мукой."),
      },
      {
        text: t("The door was shut. Only the window was open, a gap of 8 cm. The goose is 20 cm wide. The sparrow is 5 cm wide.", "Դուռը փակ էր։ Բաց էր միայն պատուհանը՝ 8 սմ։ Սագի լայնությունը 20 սմ է, ճնճղուկինը՝ 5 սմ։", "Дверь была закрыта. Открыто было только окно, щель 8 см. Ширина гуся 20 см, а воробья 5 см."),
        q: { prompt: t("Who cannot get in?", "Ո՞վ չի կարող ներս մտնել։", "Кто не может влезть в окно?"), options: [t("The sparrow", "Ճնճղուկը", "Воробей"), t("Both birds", "Երկու թռչունն էլ", "Обе птицы"), t("The goose", "Սագը", "Гусь")], answer: 2 },
        hint: t("Which number is bigger than 8?", "Ո՞ր թիվն է 8-ից մեծ։", "Какое число больше 8?"),
        clue: t("The goose is too wide for the window.", "Սագը պատուհանով չի անցնի։", "Гусь в окно не пролезет."),
      },
      {
        text: t("Look at your clues. Chirp! What was that?", "Նայի՛ր հետքերիդ։ Ծի՛վ-ծի՛վ։ Ի՞նչ ձայն է։", "Посмотри на улики. Чик-чирик! Что это?"),
        q: { prompt: t("Who tried the buns?", "Ո՞վ է համտեսել բլիթները։", "Кто пробовал булочки?"), options: [t("The sparrow", "Ճնճղուկը", "Воробей"), t("The cat", "Կատուն", "Кот"), t("The goose", "Սագը", "Гусь")], answer: 0 },
        hint: t("It is a bird, and it is small.", "Դա թռչուն է, և փոքր է։", "Это птица, и она маленькая."),
        clue: t("It was the sparrow.", "Դա ճնճղուկն էր։", "Это был воробей."),
      },
    ],
    ending: t("The sparrow was cold and hungry. The baker hung a bird feeder by the window and filled it with seeds. Seeds are much better for birds than buns. Now the sparrow sings to the baker every morning!", "Ճնճղուկը մրսել էր և սոված էր։ Հացթուխը պատուհանի մոտ կերաման կախեց և սերմեր լցրեց։ Սերմերը թռչունների համար բլիթից շատ ավելի օգտակար են։ Հիմա ճնճղուկն ամեն առավոտ երգում է հացթուխի համար։", "Воробей замёрз и проголодался. Пекарь повесил у окна кормушку и насыпал зёрен. Зёрна для птиц гораздо полезнее булочек. Теперь воробей каждое утро поёт пекарю!"),
  },
  {
    id: "snowman", emoji: "⛄", grades: "1–2",
    title: t("The snowman's nose", "Ձնեմարդի քիթը", "Нос снеговика"),
    intro: t("The snowman in the school yard has lost his carrot nose! Was it the hare, the dog or somebody else?", "Դպրոցի բակի ձնեմարդը կորցրել է իր գազարե քիթը։ Նապաստա՞կն է տարել, շո՞ւնը, թե՞ մեկ ուրիշը։", "Снеговик на школьном дворе потерял нос-морковку! Это заяц, собака или кто-то ещё?"),
    steps: [
      {
        text: t("Yesterday the children made him out of three balls of snow. He stood straight and did not fall.", "Երեկ երեխաները նրան երեք ձնագնդից էին սարքել։ Նա ամուր կանգնած էր և չէր ընկնում։", "Вчера дети слепили его из трёх снежных комов. Он стоял ровно и не падал."),
        q: { kind: "order", prompt: t("Put the balls in order, starting from the ground", "Գնդերը դասավորի՛ր՝ սկսելով գետնից", "Поставь комы по порядку, начиная с земли"), items: [t("The big ball", "Մեծ գունդը", "Большой ком"), t("The middle ball", "Միջին գունդը", "Средний ком"), t("The small ball", "Փոքր գունդը", "Маленький ком")] },
        hint: t("The heaviest ball holds all the others.", "Ամենածանր գունդը պահում է մյուսներին։", "Самый тяжёлый ком держит остальные."),
        clue: t("The small ball on top was the head. The carrot was there.", "Վերևի փոքր գունդը գլուխն էր։ Գազարն այնտեղ էր։", "Маленький ком наверху — голова. Морковка была там."),
      },
      {
        text: t("New snow fell at night. There are no tracks on it at all.", "Գիշերը նոր ձյուն է եկել։ Վրան ոչ մի հետք չկա։", "Ночью выпал новый снег. На нём нет ни одного следа."),
        q: { prompt: t("What does this tell us?", "Ի՞նչ է դա հուշում։", "О чём это говорит?"), options: [t("The hare came", "Նապաստակն է եկել", "Приходил заяц"), t("The dog came", "Շունն է եկել", "Приходила собака"), t("Nobody came near", "Ոչ ոք չի մոտեցել", "Никто не подходил")], answer: 2 },
        hint: t("Can you walk on new snow and leave no tracks?", "Կարո՞ղ ես քայլել նոր ձյան վրայով և հետք չթողնել։", "Можно ли пройти по новому снегу и не оставить следов?"),
        clue: t("Nobody came near the snowman.", "Ձնեմարդին ոչ ոք չի մոտեցել։", "К снеговику никто не подходил."),
      },
      {
        text: t("Drip, drip! Water is falling from the roof. The sun is warm today.", "Կա՜թ, կա՜թ։ Տանիքից ջուր է կաթում։ Այսօր արևը տաք է։", "Кап-кап! С крыши капает вода. Солнце сегодня тёплое."),
        q: { prompt: t("What does snow do when it is warm?", "Ի՞նչ է լինում ձյան հետ, երբ տաք է։", "Что делает снег, когда тепло?"), options: [t("It gets harder", "Պնդանում է", "Твердеет"), t("It melts", "Հալվում է", "Тает"), t("It grows", "Աճում է", "Растёт")], answer: 1 },
        hint: t("What is left of a snowball in your warm hand?", "Ի՞նչ է մնում ձնագնդից տաք ձեռքիդ մեջ։", "Что остаётся от снежка в тёплой руке?"),
        clue: t("The snow is melting and getting soft.", "Ձյունը հալվում և փափկում է։", "Снег тает и становится мягким."),
      },
      {
        text: t("The snowman had 5 buttons. Now he has 3. The others lie in a puddle at his feet.", "Ձնեմարդը 5 կոճակ ուներ։ Հիմա 3-ն է մնացել։ Մյուսները նրա ոտքերի մոտ են՝ ջրափոսի մեջ։", "У снеговика было 5 пуговиц. Теперь осталось 3. Остальные лежат в луже у его ног."),
        q: { kind: "number", prompt: t("How many buttons fell off?", "Քանի՞ կոճակ է ընկել։", "Сколько пуговиц упало?"), answer: 2 },
        hint: t("Count from 3 up to 5.", "Հաշվի՛ր 3-ից մինչև 5։", "Посчитай от 3 до 5."),
        clue: t("2 buttons fell off by themselves.", "2 կոճակ ինքնիրեն է ընկել։", "2 пуговицы упали сами."),
      },
      {
        text: t("Now you know enough.", "Հիմա դու ամեն ինչ գիտես։", "Теперь ты знаешь достаточно."),
        q: { prompt: t("Who took off the snowman's nose?", "Ո՞վ է պոկել ձնեմարդի քիթը։", "Кто снял нос снеговика?"), options: [t("The hare", "Նապաստակը", "Заяц"), t("The warm sun", "Տաք արևը", "Тёплое солнце"), t("The dog", "Շունը", "Собака")], answer: 1 },
        hint: t("It never came near, so it left no tracks.", "Այն չի մոտեցել, դրա համար էլ հետք չի թողել։", "Оно не подходило, поэтому и следов нет."),
        clue: t("It was the warm sun.", "Դա տաք արևն էր։", "Это было тёплое солнце."),
      },
    ],
    ending: t("The carrot was in the puddle too, under the buttons! The children washed it and gave it to the hare in the pet corner. We often think that somebody is to blame. But sometimes it is only the weather.", "Գազարն էլ էր ջրափոսի մեջ՝ կոճակների տակ։ Երեխաները լվացին այն և տվեցին կենդանիների անկյունի նապաստակին։ Մենք հաճախ կարծում ենք, թե ինչ-որ մեկն է մեղավոր։ Իսկ երբեմն դա պարզապես եղանակն է։", "Морковка тоже была в луже, под пуговицами! Дети вымыли её и отдали зайцу из живого уголка. Мы часто думаем, что кто-то виноват. А иногда это просто погода."),
  },
  {
    id: "bag", emoji: "🎒", grades: "1–2",
    title: t("The bag on the train", "Պայուսակը գնացքում", "Сумка в поезде"),
    intro: t("Somebody left a yellow bag on the train. Three people sat there: Aram, Nare and Grandpa Hayk. Whose bag is it? Hurry, the train stops soon!", "Ինչ-որ մեկը գնացքում դեղին պայուսակ է մոռացել։ Այնտեղ երեք հոգի էր նստած՝ Արամը, Նարեն և Հայկ պապիկը։ Ո՞ւմ պայուսակն է։ Շտապի՛ր, գնացքը շուտով կկանգնի։", "Кто-то забыл в поезде жёлтую сумку. Там сидели трое: Арам, Наре и дедушка Айк. Чья это сумка? Скорее, поезд скоро остановится!"),
    steps: [
      {
        text: t("In the bag there are a towel, a sun hat and a swimsuit.", "Պայուսակի մեջ սրբիչ, արևի գլխարկ և լողազգեստ կա։", "В сумке полотенце, панамка и купальный костюм."),
        q: { prompt: t("Where is the owner of the bag going?", "Ո՞ւր է գնում պայուսակի տերը։", "Куда едет хозяин сумки?"), options: [t("To the lake", "Լիճ", "На озеро"), t("To school", "Դպրոց", "В школу"), t("To the cinema", "Կինոթատրոն", "В кино")], answer: 0 },
        hint: t("Where do people wear a swimsuit?", "Որտե՞ղ են լողազգեստ հագնում։", "Где надевают купальный костюм?"),
        clue: t("The owner is going to the lake.", "Պայուսակի տերը լիճ է գնում։", "Хозяин сумки едет на озеро."),
      },
      {
        text: t("Aram has a ball. Grandpa Hayk has a fishing rod. Nare has a swim ring.", "Արամը գնդակ ունի։ Հայկ պապիկը կարթ ունի։ Նարեն լողի օղակ ունի։", "У Арама мяч. У дедушки Айка удочка. У Наре плавательный круг."),
        q: { kind: "match", prompt: t("What is each thing for?", "Ինչի՞ համար է ամեն իրը։", "Для чего нужна каждая вещь?"), pairs: [[t("Ball", "Գնդակ", "Мяч"), t("to play football", "ֆուտբոլ խաղալու", "играть в футбол")], [t("Fishing rod", "Կարթ", "Удочка"), t("to catch fish", "ձուկ բռնելու", "ловить рыбу")], [t("Swim ring", "Լողի օղակ", "Плавательный круг"), t("to swim", "լողալու", "плавать")]] },
        hint: t("Fish live in water. And where do you kick a ball?", "Ձկները ջրում են ապրում։ Իսկ որտե՞ղ են գնդակ խաղում։", "Рыбы живут в воде. А где играют в мяч?"),
        clue: t("Aram is going to the football field. Grandpa and Nare are going to the lake.", "Արամը գնում է ֆուտբոլի դաշտ։ Պապիկն ու Նարեն գնում են լիճ։", "Арам едет на футбольное поле. Дедушка и Наре едут на озеро."),
      },
      {
        text: t("There are slippers in the bag too. They are 18 cm long. Grandpa's shoe is 28 cm long.", "Պայուսակում հողաթափեր էլ կան։ Դրանց երկարությունը 18 սմ է։ Պապիկի կոշիկը 28 սմ է։", "В сумке есть и тапочки. Их длина 18 см. А ботинок дедушки — 28 см."),
        q: { kind: "number", prompt: t("How much longer is Grandpa's shoe?", "Քանի՞ սանտիմետրով է երկար պապիկի կոշիկը։", "На сколько ботинок дедушки длиннее?"), answer: 10, unit: t("cm", "սմ", "см") },
        hint: t("Take 18 away from 28.", "28-ից հանի՛ր 18։", "Отними от 28 число 18."),
        clue: t("The slippers are too small for Grandpa.", "Հողաթափերը պապիկի համար շատ փոքր են։", "Тапочки дедушке слишком малы."),
      },
      {
        text: t("The train is stopping. Run!", "Գնացքը կանգնում է։ Վազի՛ր։", "Поезд останавливается. Беги!"),
        q: { prompt: t("Whose bag is it?", "Ո՞ւմ պայուսակն է։", "Чья это сумка?"), options: [t("Aram's", "Արամի", "Арама"), t("Grandpa Hayk's", "Հայկ պապիկի", "Дедушки Айка"), t("Nare's", "Նարեի", "Наре")], answer: 2 },
        hint: t("Who is going to the lake and has small feet?", "Ո՞վ է գնում լիճ և փոքր ոտքեր ունի։", "Кто едет на озеро и у кого маленькая ножка?"),
        clue: t("It is Nare's bag.", "Դա Նարեի պայուսակն է։", "Это сумка Наре."),
      },
    ],
    ending: t("“My bag! Thank you!” laughs Nare and gives you an apple. Aram and Grandpa wave from the window. You looked at small things and thought about people. That is how a good detective helps.", "«Պայուսա՜կս։ Շնորհակալությո՛ւն», — ծիծաղում է Նարեն և քեզ խնձոր է տալիս։ Արամն ու պապիկը պատուհանից ձեռքով են անում։ Դու նայեցիր մանր իրերին և մտածեցիր մարդկանց մասին։ Լավ խուզարկուն հենց այդպես է օգնում։", "«Моя сумка! Спасибо!» — смеётся Наре и угощает тебя яблоком. Арам и дедушка машут из окна. Маленькие вещи рассказали тебе о людях. Так и помогает хороший сыщик."),
  },
  {
    id: "garden", emoji: "🥕", grades: "2–4",
    title: t("Who ate the carrots?", "Ո՞վ է կերել գազարները", "Кто съел морковь?"),
    intro: t("Grandmother's carrots are disappearing from the garden. She suspects three animals: the neighbour's goat, a hedgehog and a hare. Help her find the right one!", "Տատիկի բանջարանոցից գազարներ են անհետանում։ Նա կասկածում է երեք կենդանու՝ հարևանի այծին, ոզնուն և նապաստակին։ Օգնի՛ր նրան գտնել մեղավորին։", "Из бабушкиного огорода пропадает морковь. Бабушка подозревает троих: соседскую козу, ежа и зайца. Помоги ей найти виновника!"),
    steps: [
      {
        text: t("Grandmother planted 4 rows with 6 carrots in each. This morning only 17 carrots are left.", "Տատիկը տնկել էր 4 շարք, ամեն շարքում՝ 6 գազար։ Այսօր առավոտյան մնացել է միայն 17 գազար։", "Бабушка посадила 4 ряда по 6 морковок. Сегодня утром осталось только 17."),
        q: { kind: "number", prompt: t("How many carrots are gone?", "Քանի՞ գազար է անհետացել։", "Сколько морковок пропало?"), answer: 7 },
        hint: t("First find how many there were: 4 times 6.", "Նախ գտի՛ր, թե քանիսն էին՝ 4 անգամ 6։", "Сначала узнай, сколько их было: 4 раза по 6."),
        clue: t("7 carrots are gone, and only the green tops lie on the ground.", "Անհետացել է 7 գազար, գետնին միայն կանաչ փրերն են։", "Пропало 7 морковок, на земле лежит только ботва."),
      },
      {
        text: t("The fence has one hole, 15 cm wide. The hedgehog is 10 cm wide, the hare is 12 cm wide and the goat is 35 cm wide.", "Ցանկապատի վրա մեկ անցք կա, լայնությունը 15 սմ է։ Ոզնու լայնությունը 10 սմ է, նապաստակինը՝ 12 սմ, այծինը՝ 35 սմ։", "В заборе одна дыра шириной 15 см. Ширина ежа 10 см, зайца 12 см, а козы 35 см."),
        q: { prompt: t("Who cannot get through the hole?", "Ո՞վ չի կարող անցնել անցքով։", "Кто не пролезет в дыру?"), options: [t("The goat", "Այծը", "Коза"), t("The hare", "Նապաստակը", "Заяц"), t("The hedgehog", "Ոզնին", "Ёж")], answer: 0 },
        hint: t("Whose width is more than 15 cm?", "Ո՞ւմ լայնությունն է 15 սմ-ից մեծ։", "Чья ширина больше 15 см?"),
        clue: t("The goat is too wide for the hole.", "Այծը չի տեղավորվում անցքի մեջ։", "Коза в дыру не пролезет."),
      },
      {
        text: t("The hedgehog was seen in the garden at night. But was it there for the carrots?", "Ոզնուն գիշերը տեսել են բանջարանոցում։ Բայց արդյոք նա գազարի՞ համար էր եկել։", "Ежа ночью видели в огороде. Но приходил ли он за морковью?"),
        q: { prompt: t("What do hedgehogs mostly eat?", "Հիմնականում ի՞նչ են ուտում ոզնիները։", "Что в основном едят ежи?"), options: [t("Insects and worms", "Միջատներ և որդեր", "Насекомых и червей"), t("Carrots and cabbage", "Գազար և կաղամբ", "Морковь и капусту"), t("Bread and milk", "Հաց և կաթ", "Хлеб и молоко")], answer: 0 },
        hint: t("It has sharp little teeth and looks for food in fallen leaves.", "Ոզնին մանր սուր ատամներ ունի և սնունդը փնտրում է ընկած տերևների մեջ։", "У него мелкие острые зубы, а еду он ищет в опавших листьях."),
        clue: t("The hedgehog hunts beetles and worms. It even helps the garden.", "Ոզնին բզեզներ և որդեր է որսում։ Նա նույնիսկ օգնում է բանջարանոցին։", "Ёж охотится на жуков и червей. Он даже помогает огороду."),
      },
      {
        text: t("Read your notebook and name the guest.", "Կարդա՛ նոթատետրդ և ասա՛, թե ով էր հյուրը։", "Прочитай блокнот и назови гостя."),
        q: { prompt: t("Who ate the carrots?", "Ո՞վ է կերել գազարները։", "Кто съел морковь?"), options: [t("The goat", "Այծը", "Коза"), t("The hedgehog", "Ոզնին", "Ёж"), t("The hare", "Նապաստակը", "Заяц")], answer: 2 },
        hint: t("Cross out the one who could not get in and the one who does not eat carrots.", "Ջնջի՛ր նրան, ով չէր կարող մտնել, և նրան, ով գազար չի ուտում։", "Вычеркни того, кто не мог войти, и того, кто не ест морковь."),
        clue: t("It was the hare.", "Դա նապաստակն էր։", "Это был заяц."),
      },
    ],
    ending: t("The hare came through the hole every night. Grandmother closed the hole with a board and left a small carrot for the hare outside the fence. You worked like a real detective: you crossed out everyone who could not have done it.", "Նապաստակն ամեն գիշեր գալիս էր անցքով։ Տատիկն անցքը տախտակով փակեց, իսկ ցանկապատից դուրս մի փոքրիկ գազար թողեց նապաստակի համար։ Դու աշխատեցիր իսկական խուզարկուի պես՝ ջնջելով բոլոր նրանց, ովքեր չէին կարող դա անել։", "Заяц приходил через дыру каждую ночь. Бабушка закрыла дыру доской, а за забором оставила зайцу маленькую морковку. Ты работал как настоящий сыщик: вычёркивал всех, кто не мог этого сделать."),
  },
  {
    id: "crown", emoji: "👑", grades: "2–4",
    title: t("The crown of the puppet king", "Տիկնիկային թագավորի թագը", "Корона кукольного короля"),
    intro: t("The puppet theatre is full, but the king puppet has no crown! Three children help behind the stage: Aren, Sona and Levon. Find the crown before the show begins.", "Տիկնիկային թատրոնը լեփ-լեցուն է, բայց թագավոր տիկնիկը թագ չունի։ Բեմի հետևում երեք երեխա է օգնում՝ Արենը, Սոնան և Լևոնը։ Գտի՛ր թագը, քանի դեռ ներկայացումը չի սկսվել։", "Кукольный театр полон, а у куклы-короля нет короны! За сценой помогают трое детей: Арен, Сона и Левон. Найди корону, пока спектакль не начался."),
    steps: [
      {
        text: t("The show begins at 12:00. The crown was seen on its hook for the last time half an hour before that.", "Ներկայացումն սկսվում է 12:00-ին։ Թագը վերջին անգամ կախիչի վրա տեսել են դրանից կես ժամ առաջ։", "Спектакль начинается в 12:00. Последний раз корону видели на крючке за полчаса до этого."),
        q: { prompt: t("When was the crown last seen?", "Ե՞րբ են վերջին անգամ տեսել թագը։", "Когда корону видели в последний раз?"), options: [t("At 12:30", "12:30-ին", "В 12:30"), t("At 11:30", "11:30-ին", "В 11:30"), t("At 11:50", "11:50-ին", "В 11:50")], answer: 1 },
        hint: t("Half an hour is 30 minutes. Go back from 12:00.", "Կես ժամը 30 րոպե է։ 12:00-ից հետ գնա՛։", "Полчаса — это 30 минут. Отсчитай их назад от 12:00."),
        clue: t("The crown disappeared after 11:30.", "Թագն անհետացել է 11:30-ից հետո։", "Корона исчезла после 11:30."),
      },
      {
        text: t("Three paper stars lie on the floor. The crown has 6 points, and there were 2 stars on each point.", "Հատակին թղթե երեք աստղ է ընկած։ Թագը 6 ատամ ունի, և ամեն ատամին 2 աստղ կար։", "На полу лежат три бумажные звёздочки. У короны 6 зубцов, и на каждом было по 2 звёздочки."),
        q: { kind: "number", prompt: t("How many stars are still on the crown?", "Քանի՞ աստղ է մնացել թագի վրա։", "Сколько звёздочек осталось на короне?"), answer: 9 },
        hint: t("First find 6 times 2. Then take away the three on the floor.", "Նախ գտի՛ր 6 անգամ 2-ը։ Հետո հանի՛ր հատակի երեքը։", "Сначала найди 6 раз по 2. Потом отними три, что на полу."),
        clue: t("The crown had come unglued: 3 of its 12 stars fell off.", "Թագը սկսել էր քանդվել․ 12 աստղից 3-ն ընկել է։", "Корона расклеилась: из 12 звёздочек отвалились 3."),
      },
      {
        text: t("A blue thread is caught on the hook. Aren has a blue sweater, Sona has a blue scarf and Levon has a red jacket.", "Կախիչի վրա կապույտ թել է մնացել։ Արենը կապույտ սվիտեր ունի, Սոնան՝ կապույտ շարֆ, իսկ Լևոնը՝ կարմիր բաճկոն։", "На крючке осталась синяя нитка. У Арена синий свитер, у Соны синий шарф, а у Левона красная куртка."),
        q: { prompt: t("Who did not leave this thread?", "Ո՞վ չի թողել այս թելը։", "Кто не мог оставить эту нитку?"), options: [t("Levon", "Լևոնը", "Левон"), t("Aren", "Արենը", "Арен"), t("Sona", "Սոնան", "Сона")], answer: 0 },
        hint: t("Who is not wearing anything blue?", "Ո՞վ կապույտ ոչինչ չունի հագին։", "На ком нет ничего синего?"),
        clue: t("The thread is from Aren or Sona, not from Levon.", "Թելը Արենից կամ Սոնայից է, ոչ թե Լևոնից։", "Нитка от Арена или Соны, но не от Левона."),
      },
      {
        text: t("The hook is 160 cm above the floor, and there was no chair near it. With an arm stretched up Aren reaches 140 cm, Sona 165 cm and Levon 170 cm.", "Կախիչը հատակից 160 սմ բարձր է, և մոտակայքում աթոռ չկար։ Ձեռքը վեր պարզելով՝ Արենը հասնում է 140 սմ-ի, Սոնան՝ 165 սմ-ի, Լևոնը՝ 170 սմ-ի։", "Крючок висит на высоте 160 см, и стула рядом не было. Подняв руку, Арен достаёт до 140 см, Сона — до 165 см, а Левон — до 170 см."),
        q: { kind: "number", prompt: t("How many centimetres is Aren short of the hook?", "Քանի՞ սանտիմետր է պակասում Արենին՝ կախիչին հասնելու համար։", "Скольких сантиметров не хватает Арену до крючка?"), answer: 20, unit: t("cm", "սմ", "см") },
        hint: t("Subtract Aren's 140 from the height of the hook.", "Կախիչի բարձրությունից հանի՛ր Արենի 140-ը։", "Из высоты крючка вычти 140."),
        clue: t("Aren cannot reach the hook. Sona and Levon can.", "Արենը չի հասնում կախիչին, իսկ Սոնան ու Լևոնը հասնում են։", "Арен до крючка не достаёт, а Сона и Левон достают."),
      },
      {
        text: t("Five minutes to go. The king is waiting!", "Հինգ րոպե է մնացել։ Թագավորը սպասում է։", "Осталось пять минут. Король ждёт!"),
        q: { prompt: t("Who took the crown?", "Ո՞վ է վերցրել թագը։", "Кто взял корону?"), options: [t("Aren", "Արենը", "Арен"), t("Levon", "Լևոնը", "Левон"), t("Sona", "Սոնան", "Сона")], answer: 2 },
        hint: t("The person wears something blue and can reach the hook.", "Նա կապույտ բան է կրում և հասնում է կախիչին։", "На нём что-то синее, и он достаёт до крючка."),
        clue: t("It was Sona.", "Դա Սոնան էր։", "Это была Сона."),
      },
    ],
    ending: t("Sona runs in with the crown and a tube of glue: she saw the stars falling off and mended it. The king puts on his crown, and the show begins on time. Next time Sona will tell the others first, because friends worry when things disappear.", "Սոնան վազելով գալիս է՝ թագն ու սոսինձը ձեռքին․ նա տեսել էր, որ աստղերն ընկնում են, և նորոգել էր այն։ Թագավորը դնում է թագը, և ներկայացումն սկսվում է ժամանակին։ Հաջորդ անգամ Սոնան նախ կզգուշացնի մյուսներին, որովհետև ընկերներն անհանգստանում են, երբ իրերն անհետանում են։", "Вбегает Сона с короной и клеем: она увидела, что звёздочки отваливаются, и всё починила. Король надевает корону, и спектакль начинается вовремя. В следующий раз Сона сначала предупредит остальных: друзья волнуются, когда вещи исчезают."),
  },
  {
    id: "hut", emoji: "🛖", grades: "2–4",
    title: t("A guest at the mountain hut", "Լեռնային տնակի հյուրը", "Гость горного домика"),
    intro: t("It is January in the forest near Dilijan. In the morning the sausage that hung on the porch of the hut is gone. The travellers think of four animals: a bear, a hare, the dog Bob and a fox.", "Հունվար է, Դիլիջանի մոտ գտնվող անտառում։ Առավոտյան տնակի պատշգամբից անհետացել է այնտեղ կախված երշիկը։ Ճամփորդները կասկածում են չորսին՝ արջին, նապաստակին, Բոբ շանը և աղվեսին։", "Январь, лес близ Дилижана. Утром с крыльца домика пропала колбаса, которая там висела. Путники подозревают четверых: медведя, зайца, пса Боба и лису."),
    steps: [
      {
        text: t("“It was surely a bear!” says one traveller. But each animal spends the winter in its own way.", "«Անպայման արջ է եղել», — ասում է ճամփորդներից մեկը։ Բայց ամեն կենդանի ձմեռն անցկացնում է իր ձևով։", "«Это точно медведь!» — говорит один путник. Но каждый зверь проводит зиму по-своему."),
        q: { kind: "match", prompt: t("How does each animal spend the winter?", "Ինչպե՞ս է ձմեռն անցկացնում ամեն կենդանի։", "Как проводит зиму каждое животное?"), pairs: [[t("Bear", "Արջ", "Медведь"), t("sleeps in its den", "քնում է որջում", "спит в берлоге")], [t("Hedgehog", "Ոզնի", "Ёж"), t("sleeps under a heap of leaves", "քնում է տերևների կույտի տակ", "спит под кучей листьев")], [t("Swallow", "Ծիծեռնակ", "Ласточка"), t("flies to warm countries", "չվում է տաք երկրներ", "улетает в тёплые края")], [t("Fox", "Աղվես", "Лиса"), t("hunts mice in the snow", "մկներ է որսում ձյան մեջ", "ловит мышей в снегу")]] },
        hint: t("Two of them sleep, one flies away and one is awake all winter.", "Երկուսը քնում են, մեկը թռչում-գնում է, մեկն էլ ամբողջ ձմեռ արթուն է։", "Двое спят, одна улетает, а одна не спит всю зиму."),
        clue: t("In January the bear is asleep. The fox is awake and hunting.", "Հունվարին արջը քնած է։ Աղվեսն արթուն է և որս է անում։", "В январе медведь спит. А лиса не спит и охотится."),
      },
      {
        text: t("There are hare tracks right by the porch! A traveller has already begun to scold the hare.", "Հենց պատշգամբի մոտ նապաստակի հետքեր կան։ Ճամփորդներից մեկն արդեն սկսել է նախատել նրան։", "Прямо у крыльца следы зайца! Один путник уже начал его ругать."),
        q: { prompt: t("What does a hare eat in winter?", "Ի՞նչ է ուտում նապաստակը ձմռանը։", "Чем питается заяц зимой?"), options: [t("Mice and birds", "Մկներ և թռչուններ", "Мышами и птицами"), t("Sausage and cheese", "Երշիկ և պանիր", "Колбасой и сыром"), t("Bark and twigs", "Ծառի կեղև և ճյուղեր", "Корой и веточками")], answer: 2 },
        hint: t("The young apple trees near the hut have been nibbled.", "Տնակի մոտի մատղաշ խնձորենիները կրծոտված են։", "Молодые яблони у домика обгрызены."),
        clue: t("The hare eats plants. It came for the apple trees, not for the sausage.", "Նապաստակը բույսեր է ուտում։ Նա եկել էր խնձորենիների համար, ոչ թե երշիկի։", "Заяц ест растения. Он приходил к яблоням, а не за колбасой."),
      },
      {
        text: t("Bob the dog loves sausage. But at night he is tied to his kennel by a rope 5 m long, and the sausage hung 8 m from the kennel.", "Բոբ շունը շատ է սիրում երշիկ։ Բայց գիշերը նա կապված է շնատան մոտ 5 մ երկարությամբ պարանով, իսկ երշիկը կախված էր շնատնից 8 մ հեռու։", "Пёс Боб обожает колбасу. Но ночью он привязан у будки верёвкой длиной 5 м, а колбаса висела в 8 м от будки."),
        q: { kind: "number", prompt: t("How many metres short was Bob?", "Քանի՞ մետր էր պակասում Բոբին։", "Скольких метров не хватило Бобу?"), answer: 3, unit: t("m", "մ", "м") },
        hint: t("Compare the length of the rope with the distance.", "Համեմատի՛ր պարանի երկարությունը հեռավորության հետ։", "Сравни длину верёвки с расстоянием."),
        clue: t("Bob could not reach the sausage: 3 m were missing.", "Բոբը չէր կարող հասնել երշիկին․ 3 մ պակասում էր։", "Боб не мог достать колбасу: не хватало 3 м."),
      },
      {
        text: t("Behind the hut a line of small tracks runs straight into the forest. Someone with a bushy tail has brushed the snow.", "Տնակի հետևից փոքր հետքերի ուղիղ շարքը տանում է դեպի անտառ։ Ինչ-որ մեկը փարթամ պոչով ավլել է ձյունը։", "За домиком цепочка маленьких следов тянется прямо в лес. Кто-то подмёл снег пушистым хвостом."),
        q: { prompt: t("Who took the sausage?", "Ո՞վ է տարել երշիկը։", "Кто унёс колбасу?"), options: [t("The bear", "Արջը", "Медведь"), t("The fox", "Աղվեսը", "Лиса"), t("The hare", "Նապաստակը", "Заяц"), t("Bob the dog", "Բոբ շունը", "Пёс Боб")], answer: 1 },
        hint: t("It is awake in winter, eats meat and is not tied up.", "Նա ձմռանն արթուն է, միս է ուտում և կապված չէ։", "Зимой не спит, ест мясо и не привязан."),
        clue: t("It was the fox.", "Դա աղվեսն էր։", "Это была лиса."),
      },
    ],
    ending: t("The fox did nothing wrong: food was hanging in its forest, so it took it. From that day the travellers kept their food inside. Wild animals do not need our sausage, and it is safer for them to be a little afraid of people. And Bob got a slice for his patience.", "Աղվեսը վատ բան չէր արել․ նրա անտառում ուտելիք էր կախված, նա էլ վերցրել էր։ Այդ օրվանից ճամփորդներն ուտելիքը ներսում էին պահում։ Վայրի կենդանիներին մեր երշիկը պետք չէ, և նրանց համար ավելի ապահով է մարդկանցից մի քիչ վախենալը։ Իսկ Բոբը համբերության համար մի կտոր ստացավ։", "Лиса не сделала ничего дурного: в её лесу висела еда, вот она её и взяла. С того дня путники хранили еду внутри. Диким зверям наша колбаса не нужна, и им безопаснее немного бояться людей. А Боб получил кусочек за терпение."),
  },
  {
    id: "library", emoji: "📚", grades: "3–5",
    title: t("The book that walked away", "Գիրքը, որ հեռացավ", "Книга, которая ушла"),
    intro: t("The favourite fairy-tale book has gone from the school library. In its place lies a note full of riddles. Three pupils like this book: Narek, Mariam and Gor. Follow the note!", "Դպրոցի գրադարանից անհետացել է բոլորի սիրելի հեքիաթների գիրքը։ Տեղում հանելուկներով լի գրություն կա։ Այս գիրքը սիրում են երեք աշակերտ՝ Նարեկը, Մարիամը և Գոռը։ Հետևի՛ր գրությանը։", "Из школьной библиотеки пропала любимая книга сказок. На её месте лежит записка с загадками. Эту книгу любят трое: Нарек, Мариам и Гор. Следуй записке!"),
    steps: [
      {
        text: t("The note says: “Go to the shelf that comes next: 3, 6, 12, 24, …”", "Գրության մեջ ասվում է․ «Գնա՛ հաջորդ դարակի մոտ՝ 3, 6, 12, 24, …»։", "В записке сказано: «Иди к следующей полке: 3, 6, 12, 24, …»"),
        q: { kind: "number", prompt: t("Which shelf is next?", "Ո՞ր դարակն է հաջորդը։", "Какая полка следующая?"), answer: 48 },
        hint: t("Each number is twice the one before it.", "Ամեն թիվ նախորդից երկու անգամ մեծ է։", "Каждое число вдвое больше предыдущего."),
        clue: t("The trail leads to shelf 48.", "Հետքը տանում է 48-րդ դարակ։", "След ведёт к полке 48."),
      },
      {
        text: t("On shelf 48 there is another note: “The book is in the room on the side where the sun sets.”", "48-րդ դարակում մեկ այլ գրություն կա․ «Գիրքն այն կողմի սենյակում է, որտեղ մայր է մտնում արևը»։", "На полке 48 лежит вторая записка: «Книга в комнате с той стороны, где садится солнце»."),
        q: { prompt: t("On which side does the sun set?", "Ո՞ր կողմում է մայր մտնում արևը։", "С какой стороны садится солнце?"), options: [t("In the west", "Արևմուտքում", "На западе"), t("In the east", "Արևելքում", "На востоке"), t("In the north", "Հյուսիսում", "На севере")], answer: 0 },
        hint: t("It rises in the east and crosses the sky.", "Այն ծագում է արևելքում և անցնում երկնքով։", "Оно встаёт на востоке и проходит по небу."),
        clue: t("The book is in the west reading room.", "Գիրքն արևմտյան ընթերցասրահում է։", "Книга в западном читальном зале."),
      },
      {
        text: t("A plan of the reading room hangs on the wall. On it 1 cm means 3 m. A cross is drawn 4 cm from the door.", "Պատին կախված է ընթերցասրահի հատակագիծը։ Դրա վրա 1 սմ-ը նշանակում է 3 մ։ Դռնից 4 սմ հեռավորության վրա խաչ է նկարված։", "На стене висит план зала. На нём 1 см означает 3 м. В 4 см от двери нарисован крестик."),
        q: { kind: "number", prompt: t("How many metres from the door is the cross?", "Դռնից քանի՞ մետր հեռու է խաչը։", "Сколько метров от двери до крестика?"), answer: 12, unit: t("m", "մ", "м") },
        hint: t("3 m for every centimetre.", "Ամեն սանտիմետրին՝ 3 մ։", "По 3 м на каждый сантиметр."),
        clue: t("12 m from the door there is a window seat. The book lies there, open at the last page.", "Դռնից 12 մ հեռու պատուհանի մոտ նստարան կա։ Գիրքն այնտեղ է՝ բացված վերջին էջի վրա։", "В 12 м от двери есть место у окна. Книга лежит там, открытая на последней странице."),
      },
      {
        text: t("The book has 120 pages. The librarian saw someone sit down with it at 14:00 and finish at 18:00. Narek reads 20 pages an hour, Mariam 30 and Gor 40.", "Գիրքը 120 էջ ունի։ Գրադարանավարը տեսել է, որ ինչ-որ մեկը այն սկսել է կարդալ 14:00-ին և ավարտել 18:00-ին։ Նարեկը ժամում կարդում է 20 էջ, Մարիամը՝ 30, Գոռը՝ 40։", "В книге 120 страниц. Библиотекарь видела, как кто-то сел с ней в 14:00 и дочитал в 18:00. Нарек читает 20 страниц в час, Мариам — 30, а Гор — 40."),
        q: { prompt: t("Who was reading the book?", "Ո՞վ էր կարդում գիրքը։", "Кто читал книгу?"), options: [t("Narek", "Նարեկը", "Нарек"), t("Mariam", "Մարիամը", "Мариам"), t("Gor", "Գոռը", "Гор")], answer: 1 },
        hint: t("From 14:00 to 18:00 is 4 hours. Divide the pages by the hours.", "14:00-ից 18:00 չորս ժամ է։ Էջերը բաժանի՛ր ժամերի վրա։", "С 14:00 до 18:00 — 4 часа. Раздели страницы на часы."),
        clue: t("120 pages in 4 hours is 30 pages an hour: Mariam.", "4 ժամում 120 էջ՝ ժամում 30 էջ․ դա Մարիամն է։", "120 страниц за 4 часа — это 30 в час: Мариам."),
      },
    ],
    ending: t("Mariam did not steal the book: she loved it so much that she made a treasure hunt for the next reader. And that is you! Now it is your turn to hide a riddle for someone.", "Մարիամը գիրքը չէր գողացել․ նա այնքան էր սիրել այն, որ հաջորդ ընթերցողի համար գանձի որոնում էր հորինել։ Իսկ հաջորդ ընթերցողը դու ես։ Հիմա քո հերթն է հանելուկ թաքցնել մեկ ուրիշի համար։", "Мариам не украла книгу: она так её полюбила, что придумала поиск клада для следующего читателя. А это ты! Теперь твоя очередь спрятать загадку для кого-нибудь."),
  },
  {
    id: "chess", emoji: "♟️", grades: "3–5",
    title: t("The queen has left the board", "Թագուհին լքել է տախտակը", "Ферзь покинул доску"),
    intro: t("At the school chess tournament the white queen has vanished from table 1. Three players sat nearby: Vardan, Elen and Tatev. The next round starts soon!", "Դպրոցի շախմատի մրցաշարում առաջին սեղանից անհետացել է սպիտակ թագուհին։ Մոտակայքում երեք խաղացող էր նստած՝ Վարդանը, Էլենը և Տաթևը։ Հաջորդ խաղափուլը շուտով կսկսվի։", "На школьном шахматном турнире с первого стола исчез белый ферзь. Рядом сидели трое игроков: Вардан, Элен и Татев. Скоро начнётся следующий тур!"),
    steps: [
      {
        text: t("You check the set. Each side should have 8 pawns, 2 rooks, 2 knights, 2 bishops, a queen and a king. You count 31 pieces.", "Ստուգում ես խաղաքարերը։ Ամեն կողմ պետք է ունենա 8 զինվոր, 2 նավակ, 2 ձի, 2 փիղ, մեկ թագուհի և մեկ արքա։ Դու հաշվում ես 31 խաղաքար։", "Ты проверяешь комплект. У каждой стороны должно быть 8 пешек, 2 ладьи, 2 коня, 2 слона, ферзь и король. Ты насчитываешь 31 фигуру."),
        q: { kind: "number", prompt: t("How many pieces should there be on the board?", "Քանի՞ խաղաքար պետք է լինի տախտակի վրա։", "Сколько фигур должно быть на доске?"), answer: 32 },
        hint: t("Count one side first. There are two sides.", "Նախ հաշվի՛ր մեկ կողմի խաղաքարերը։ Կողմերը երկուսն են։", "Сначала посчитай одну сторону. А сторон две."),
        clue: t("There should be 32 pieces, so only the white queen is missing.", "Պետք է լինի 32 խաղաքար, ուրեմն պակասում է միայն սպիտակ թագուհին։", "Должно быть 32 фигуры, значит, не хватает только белого ферзя."),
      },
      {
        text: t("The queen was in its place when the break began at 15:40. The break lasted 25 minutes. Vardan spent all of it in the canteen: he was drinking tea with the coach.", "Թագուհին իր տեղում էր, երբ 15:40-ին սկսվեց ընդմիջումը։ Այն տևեց 25 րոպե։ Վարդանն ամբողջ ընդմիջումը ճաշարանում էր՝ մարզչի հետ թեյ էր խմում։", "Ферзь был на месте, когда в 15:40 начался перерыв. Он длился 25 минут. Вардан весь перерыв провёл в столовой: пил чай с тренером."),
        q: { prompt: t("When did the break end?", "Ե՞րբ ավարտվեց ընդմիջումը։", "Когда закончился перерыв?"), options: [t("At 15:65", "15:65-ին", "В 15:65"), t("At 16:15", "16:15-ին", "В 16:15"), t("At 16:05", "16:05-ին", "В 16:05"), t("At 15:55", "15:55-ին", "В 15:55")], answer: 2 },
        hint: t("20 minutes take you to 16:00.", "20 րոպեն քեզ հասցնում է 16:00-ի։", "20 минут доведут тебя до 16:00."),
        clue: t("The queen left between 15:40 and 16:05. Vardan was in the canteen then.", "Թագուհին անհետացել է 15:40-ի և 16:05-ի միջև։ Այդ ժամանակ Վարդանը ճաշարանում էր։", "Ферзь исчез между 15:40 и 16:05. Вардан в это время был в столовой."),
      },
      {
        text: t("There is a note in the queen's place: “She is needed elsewhere! Look on the square where a knight can jump from g1.” The floor of the hall is tiled like a huge chessboard with letters and numbers.", "Թագուհու տեղում գրություն կա․ «Նա այլ տեղ է պետք։ Փնտրե՛ք այն վանդակում, ուր ձին կարող է ցատկել g1-ից»։ Սրահի հատակը հսկա շախմատի տախտակի է նման՝ տառերով ու թվերով։", "На месте ферзя записка: «Он нужен в другом месте! Ищите на поле, куда конь может прыгнуть с g1». Пол в зале выложен как огромная шахматная доска с буквами и цифрами."),
        q: { prompt: t("Which square can it be?", "Ո՞ր վանդակը կարող է լինել։", "Какое это может быть поле?"), options: [t("g3", "g3", "g3"), t("f3", "f3", "f3"), t("e3", "e3", "e3"), t("f2", "f2", "f2")], answer: 1 },
        hint: t("A knight moves like the letter L: two squares one way and one square to the side.", "Ձին քայլում է անկյունաձև՝ երկու վանդակ ուղիղ և մեկ վանդակ կողքի։", "Конь ходит буквой Г: две клетки прямо и одна вбок."),
        clue: t("On f3 lies a player's card. It has no name, only “My result: 2½ points”.", "f3 վանդակում խաղացողի քարտ կա։ Անուն չկա, գրված է միայն՝ «Իմ արդյունքը՝ 2½ միավոր»։", "На f3 лежит карточка игрока. Имени нет, только: «Мой результат — 2½ очка»."),
      },
      {
        text: t("A win gives 1 point, a draw gives ½ and a loss gives 0. The table says: Vardan has 2 wins and 1 draw, Elen has 2 wins and 1 draw, Tatev has 1 win, 1 draw and 1 loss.", "Հաղթանակը տալիս է 1 միավոր, ոչ-ոքին՝ ½, պարտությունը՝ 0։ Աղյուսակում գրված է․ Վարդան՝ 2 հաղթանակ և 1 ոչ-ոքի, Էլեն՝ 2 հաղթանակ և 1 ոչ-ոքի, Տաթև՝ 1 հաղթանակ, 1 ոչ-ոքի և 1 պարտություն։", "Победа даёт 1 очко, ничья — ½, поражение — 0. В таблице: Вардан — 2 победы и 1 ничья, Элен — 2 победы и 1 ничья, Татев — 1 победа, 1 ничья и 1 поражение."),
        q: { kind: "gap", prompt: t("Write the points of each player", "Գրի՛ր ամեն խաղացողի միավորները", "Запиши очки каждого игрока"), text: t("Vardan: ___, Elen: ___, Tatev: ___", "Վարդան՝ ___, Էլեն՝ ___, Տաթև՝ ___", "Вардан: ___, Элен: ___, Татев: ___"), gaps: [t("2.5|2,5|2½|2 1/2", "2,5|2.5|2½|2 1/2", "2,5|2.5|2½|2 1/2"), t("2.5|2,5|2½|2 1/2", "2,5|2.5|2½|2 1/2", "2,5|2.5|2½|2 1/2"), t("1.5|1,5|1½|1 1/2", "1,5|1.5|1½|1 1/2", "1,5|1.5|1½|1 1/2")] },
        hint: t("Add a point for each win and half a point for the draw. You can write a half as 0.5.", "Ամեն հաղթանակի համար գումարի՛ր մեկ միավոր, ոչ-ոքիի համար՝ կես։ Կեսը կարող ես գրել 0,5։", "За каждую победу прибавь очко, за ничью — половину. Половину можно записать как 0,5."),
        clue: t("Vardan and Elen both have 2½ points. Tatev has 1½.", "Վարդանն ու Էլենը 2½-ական միավոր ունեն, Տաթևը՝ 1½։", "У Вардана и Элен по 2½ очка, у Татев — 1½."),
      },
      {
        text: t("The arbiter looks at the clock. Read your notebook.", "Մրցավարը նայում է ժամացույցին։ Կարդա՛ նոթատետրդ։", "Судья смотрит на часы. Прочитай свой блокнот."),
        q: { prompt: t("Who took the queen?", "Ո՞վ է վերցրել թագուհին։", "Кто взял ферзя?"), options: [t("Elen", "Էլենը", "Элен"), t("Tatev", "Տաթևը", "Татев"), t("Vardan", "Վարդանը", "Вардан")], answer: 0 },
        hint: t("The person has 2½ points and was not in the canteen.", "Նա 2½ միավոր ունի և ճաշարանում չէր։", "У этого игрока 2½ очка, и он не был в столовой."),
        clue: t("It was Elen.", "Դա Էլենն էր։", "Это была Элен."),
      },
    ],
    ending: t("Elen is standing at the first graders' table. A little boy's pawn had reached the last row there, and a pawn that gets that far may become a queen, even a second one! The set had no spare, so Elen lent him yours. In chess, as in life, even the smallest can become great if they keep going.", "Էլենը կանգնած է առաջին դասարանցիների սեղանի մոտ։ Փոքրիկ տղայի զինվորն այնտեղ հասել էր վերջին հորիզոնականին, իսկ այդքան հեռու հասած զինվորը կարող է թագուհի դառնալ, նույնիսկ՝ երկրորդը։ Պահեստային թագուհի չկար, և Էլենը տվել էր ձերը։ Շախմատում, ինչպես և կյանքում, ամենափոքրն էլ կարող է մեծ դառնալ, եթե առաջ է գնում։", "Элен стоит у стола первоклассников. Там пешка маленького мальчика дошла до последней горизонтали, а такая пешка может стать ферзём, даже вторым! Запасного не было, и Элен одолжила ваш. В шахматах, как и в жизни, даже самый маленький может стать великим, если идёт вперёд."),
  },
  {
    id: "postcard", emoji: "💌", grades: "3–5",
    title: t("The postcard without a name", "Անանուն բացիկը", "Открытка без имени"),
    intro: t("In December a postcard comes to Grandma in Gyumri: “I miss you! Come and visit!” But the sender forgot to sign it. Her grandchildren live far away: Anna in Stockholm, Nane in Rio de Janeiro and Hayk in Sydney. Who wrote it?", "Դեկտեմբերին Գյումրիում ապրող տատիկը բացիկ է ստանում․ «Կարոտել եմ քեզ։ Արի՛ ինձ հյուր»։ Բայց գրողը մոռացել է ստորագրել։ Թոռները հեռու են ապրում՝ Աննան Ստոկհոլմում, Նանեն Ռիո դե Ժանեյրոյում, Հայկը Սիդնեյում։ Ո՞վ է գրել։", "В декабре бабушке в Гюмри приходит открытка: «Скучаю по тебе! Приезжай в гости!» Но подписаться забыли. Внуки живут далеко: Анна в Стокгольме, Нане в Рио-де-Жанейро, а Айк в Сиднее. Кто её написал?"),
    steps: [
      {
        text: t("“It is December, the hottest time has come. We swim in the sea every day!”", "«Դեկտեմբեր է, սկսվել է տարվա ամենաշոգ եղանակը։ Ամեն օր լողում ենք ծովում»։", "«Сейчас декабрь, началась самая жара. Мы каждый день купаемся в море!»"),
        q: { prompt: t("Where is it summer in December?", "Որտե՞ղ է դեկտեմբերին ամառ։", "Где в декабре лето?"), options: [t("Everywhere near a sea", "Ամենուր, որտեղ ծով կա", "Везде, где есть море"), t("In the southern half of the Earth", "Երկրի հարավային կիսագնդում", "В Южном полушарии Земли"), t("In the northern half of the Earth", "Երկրի հյուսիսային կիսագնդում", "В Северном полушарии Земли")], answer: 1 },
        hint: t("Armenia is in the northern half, and in December we have winter.", "Հայաստանը հյուսիսային կիսագնդում է, և դեկտեմբերին այստեղ ձմեռ է։", "Армения в Северном полушарии, и в декабре у нас зима."),
        clue: t("The sender lives in the southern half of the Earth. Stockholm is in the north.", "Գրողն ապրում է հարավային կիսագնդում։ Ստոկհոլմը հյուսիսում է։", "Автор живёт в Южном полушарии. Стокгольм — в Северном."),
      },
      {
        text: t("“When your clock shows 12 noon, it is already 7 in the evening here.”", "«Երբ քո ժամացույցը ցույց է տալիս կեսօրվա 12-ը, այստեղ արդեն երեկոյան 7-ն է»։", "«Когда у тебя 12 часов дня, у нас уже 7 часов вечера»."),
        q: { kind: "number", prompt: t("By how many hours is the sender's clock ahead?", "Քանի՞ ժամով է առաջ գրողի ժամացույցը։", "На сколько часов вперёд идут часы автора?"), answer: 7, unit: t("h", "ժ", "ч") },
        hint: t("7 in the evening is 19:00.", "Երեկոյան 7-ը 19:00-ն է։", "7 часов вечера — это 19:00."),
        clue: t("The clock there is 7 hours ahead. Rio and Sydney both differ from Gyumri by 7 hours in December, but in different directions!", "Այնտեղ ժամացույցը 7 ժամով առաջ է։ Դեկտեմբերին և՛ Ռիոն, և՛ Սիդնեյը Գյումրիից 7 ժամով են տարբերվում, բայց տարբեր ուղղություններով։", "Там часы впереди на 7 часов. В декабре и Рио, и Сидней отличаются от Гюмри на 7 часов, но в разные стороны!"),
      },
      {
        text: t("The Earth turns from west to east, so the Sun rises first for those who live farther east. Where the day begins earlier, the clock is ahead.", "Երկիրը պտտվում է արևմուտքից արևելք, ուստի Արևն ավելի շուտ է ծագում նրանց համար, ովքեր ապրում են ավելի արևելք։ Որտեղ օրն ավելի շուտ է սկսվում, այնտեղ ժամացույցն առաջ է։", "Земля вращается с запада на восток, поэтому солнце раньше встаёт у тех, кто живёт восточнее. Где день начинается раньше, там часы впереди."),
        q: { prompt: t("On which side of Armenia does the sender live?", "Հայաստանի ո՞ր կողմում է ապրում գրողը։", "С какой стороны от Армении живёт автор?"), options: [t("To the west", "Արևմուտքում", "К западу"), t("To the north", "Հյուսիսում", "К северу"), t("To the east", "Արևելքում", "К востоку")], answer: 2 },
        hint: t("The sender's evening comes when Grandma is still having lunch.", "Երբ տատիկը դեռ ճաշում է, այնտեղ արդեն երեկո է։", "Когда бабушка ещё обедает, там уже вечер."),
        clue: t("The sender lives to the east of Armenia. Look at a map: Rio is to the west.", "Գրողն ապրում է Հայաստանից արևելք։ Նայի՛ր քարտեզին․ Ռիոն արևմուտքում է։", "Автор живёт к востоку от Армении. Посмотри на карту: Рио — к западу."),
      },
      {
        text: t("The stamp shows an animal that jumps on its hind legs and carries its baby in a pouch.", "Նամականիշի վրա մի կենդանի է, որը ցատկում է հետևի թաթերով և ձագին կրում է պարկի մեջ։", "На марке зверь, который прыгает на задних лапах и носит детёныша в сумке."),
        q: { kind: "match", prompt: t("Where do these animals live in the wild?", "Որտե՞ղ են ապրում այս վայրի կենդանիները։", "Где живут эти животные на воле?"), pairs: [[t("Kangaroo", "Կենգուրու", "Кенгуру"), t("Australia", "Ավստրալիա", "Австралия")], [t("Reindeer", "Հյուսիսային եղջերու", "Северный олень"), t("the north of Europe", "Եվրոպայի հյուսիս", "север Европы")], [t("Capybara", "Կապիբարա", "Капибара"), t("South America", "Հարավային Ամերիկա", "Южная Америка")]] },
        hint: t("The reindeer likes the cold. The capybara swims in the rivers of the Amazon.", "Հյուսիսային եղջերուն ցուրտն է սիրում։ Կապիբարան լողում է Ամազոնի գետերում։", "Северный олень любит холод. Капибара плавает в реках Амазонии."),
        clue: t("The animal on the stamp is a kangaroo from Australia.", "Նամականիշի կենդանին կենգուրու է՝ Ավստրալիայից։", "На марке кенгуру из Австралии."),
      },
      {
        text: t("Grandma takes out her pen. She wants to answer today!", "Տատիկը վերցնում է գրիչը։ Նա ուզում է հենց այսօր պատասխանել։", "Бабушка берёт ручку. Она хочет ответить сегодня же!"),
        q: { prompt: t("Who sent the postcard?", "Ո՞վ է ուղարկել բացիկը։", "Кто прислал открытку?"), options: [t("Hayk from Sydney", "Հայկը՝ Սիդնեյից", "Айк из Сиднея"), t("Nane from Rio de Janeiro", "Նանեն՝ Ռիո դե Ժանեյրոյից", "Нане из Рио-де-Жанейро"), t("Anna from Stockholm", "Աննան՝ Ստոկհոլմից", "Анна из Стокгольма")], answer: 0 },
        hint: t("South, east and kangaroos.", "Հարավ, արևելք և կենգուրուներ։", "Юг, восток и кенгуру."),
        clue: t("It was Hayk from Sydney.", "Դա Հայկն էր՝ Սիդնեյից։", "Это был Айк из Сиднея."),
      },
    ],
    ending: t("Hayk was hurrying to the beach and forgot to sign. Grandma answers with a photo of snow in Gyumri: on the same day one of them is wearing a warm coat and the other a swimsuit. The Earth is big, but a kind word crosses it easily.", "Հայկը շտապում էր ծովափ և մոռացել էր ստորագրել։ Տատիկը պատասխանում է՝ ուղարկելով Գյումրիի ձյան լուսանկարը․ նույն օրը մեկը տաք վերարկու է հագել, մյուսը՝ լողազգեստ։ Երկիրը մեծ է, բայց բարի խոսքը հեշտությամբ է կտրում այն։", "Айк спешил на пляж и забыл подписаться. Бабушка отвечает фотографией снега в Гюмри: в один и тот же день на ней тёплое пальто, а на нём купальный костюм. Земля большая, но доброе слово легко её пересекает."),
  },
];
