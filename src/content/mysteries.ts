import type { I18nText, QuizQuestion } from "./types";

/** A detective story: each right answer opens a clue and the next chapter; the last question names the answer. */
export type Mystery = {
  id: string;
  emoji: string;
  grades: string;
  title: I18nText;
  intro: I18nText;
  /** `clue` goes into the notebook once the question is answered. */
  steps: { text: I18nText; q: QuizQuestion; hint: I18nText; clue: I18nText }[];
  ending: I18nText;
};
const t = (en: string, hy: string, ru: string): I18nText => ({ en, hy, ru });

export const MYSTERIES: Mystery[] = [
  {
    id: "gata", emoji: "🥮", grades: "5–7",
    title: t("The vanished gata", "Անհետացած գաթան", "Исчезнувшая гата"),
    intro: t("It is the day of the school fair. A big cream gata was waiting in classroom 6B, and now the plate is empty. Three pupils had the key: Ani, Davit and Lilit. Can you find out what happened?", "Դպրոցական տոնավաճառի օրն է։ 6Բ դասարանում սպասում էր կրեմով մեծ գաթան, իսկ հիմա ափսեն դատարկ է։ Բանալի ունեին երեք աշակերտ՝ Անին, Դավիթը և Լիլիթը։ Կկարողանա՞ս պարզել՝ ինչ է պատահել։", "Сегодня школьная ярмарка. В кабинете 6Б ждала большая гата с кремом, а теперь тарелка пуста. Ключ был у троих: у Ани, Давида и Лилит. Сможешь узнать, что случилось?"),
    steps: [
      {
        text: t("The teacher put the gata on the table at 10:45 and came back 35 minutes later. The plate was empty.", "Ուսուցչուհին գաթան սեղանին դրեց 10:45-ին և վերադարձավ 35 րոպե հետո։ Ափսեն դատարկ էր։", "Учительница поставила гату на стол в 10:45 и вернулась через 35 минут. Тарелка была пуста."),
        q: { prompt: t("When did the teacher come back?", "Ե՞րբ վերադարձավ ուսուցչուհին։", "Когда вернулась учительница?"), options: [t("11:20", "11:20", "11:20"), t("11:10", "11:10", "11:10"), t("10:80", "10:80", "10:80")], answer: 0 },
        hint: t("15 minutes take you to 11:00. How many are left?", "15 րոպեն քեզ կհասցնի 11:00-ի։ Քանի՞սն է մնում։", "15 минут доведут до 11:00. Сколько останется?"),
        clue: t("The gata vanished between 10:45 and 11:20.", "Գաթան անհետացել է 10:45-ի և 11:20-ի միջև։", "Гата исчезла между 10:45 и 11:20."),
      },
      {
        text: t("There is a shoe print in the flour on the floor. It is 24 cm long. The school's shoe chart says: multiply the length in centimetres by 1.5 and add 2 to get the size.", "Հատակին՝ ալյուրի մեջ, կոշիկի հետք կա։ Երկարությունը 24 սմ է։ Դպրոցի աղյուսակում գրված է․ երկարությունը սանտիմետրերով բազմապատկի՛ր 1,5-ով և գումարի՛ր 2, կստանաս համարը։", "На полу в муке след обуви. Его длина 24 см. В школьной таблице написано: умножь длину в сантиметрах на 1,5 и прибавь 2 — получишь размер."),
        q: { kind: "number", prompt: t("What size is the shoe?", "Ո՞ր համարի է կոշիկը։", "Какого размера обувь?"), answer: 38 },
        hint: t("One and a half times 24 is 24 plus half of 24.", "24-ի մեկուկես անգամը 24-ն է՝ գումարած նրա կեսը։", "Полтора раза по 24 — это 24 и ещё половина от 24."),
        clue: t("The print is size 38. Ani wears 35; Davit and Lilit both wear 38.", "Հետքը 38 համարի է։ Անին կրում է 35, իսկ Դավիթն ու Լիլիթը՝ 38։", "След 38-го размера. Ани носит 35-й, а Давид и Лилит — 38-й."),
      },
      {
        text: t("The door lock keeps a record: it was opened at 11:02. But at 11:00 exactly Lilit was photographed at the stadium, 600 m from the classroom. She runs at 4 metres a second.", "Դռան կողպեքը գրանցում է պահում․ այն բացվել է 11:02-ին։ Բայց ուղիղ 11:00-ին Լիլիթին լուսանկարել են մարզադաշտում՝ դասարանից 600 մ հեռու։ Նա վազում է վայրկյանում 4 մետր արագությամբ։", "Замок ведёт записи: дверь открыли в 11:02. Но ровно в 11:00 Лилит сфотографировали на стадионе, в 600 м от класса. Она бегает со скоростью 4 метра в секунду."),
        q: { kind: "number", prompt: t("How many seconds does Lilit need to run to the classroom?", "Քանի՞ վայրկյան է պետք Լիլիթին՝ մինչև դասարան վազելու համար։", "Сколько секунд нужно Лилит, чтобы добежать до класса?"), answer: 150, unit: t("s", "վ", "с") },
        hint: t("Time is distance divided by speed.", "Ժամանակը հեռավորությունն է՝ բաժանած արագության վրա։", "Время — это расстояние, делённое на скорость."),
        clue: t("Lilit needs 150 s, but the door opened after 120 s. She could not have been there.", "Լիլիթին պետք է 150 վ, իսկ դուռը բացվել է 120 վ հետո։ Նա այնտեղ լինել չէր կարող։", "Лилит нужно 150 с, а дверь открылась через 120 с. Она не могла там быть."),
      },
      {
        text: t("Under the plate lies a note: “It is 27 °C here and the cream is melting. Look where it is 4 °C.”", "Ափսեի տակ գրություն կա․ «Այստեղ 27 °C է, և կրեմը հալվում է։ Փնտրե՛ք այնտեղ, որտեղ 4 °C է»։", "Под тарелкой записка: «Здесь 27 °C, и крем тает. Ищите там, где 4 °C»."),
        q: { prompt: t("Where should you look?", "Որտե՞ղ պետք է փնտրել։", "Где нужно искать?"), options: [t("In the canteen fridge", "Ճաշարանի սառնարանում", "В холодильнике столовой"), t("In the freezer at −18 °C", "−18 °C սառցախցիկում", "В морозилке при −18 °C"), t("On the sunny windowsill", "Արևոտ պատուհանագոգին", "На солнечном подоконнике")], answer: 0 },
        hint: t("It has to be cold, but above the freezing point of water.", "Պետք է ցուրտ լինի, բայց ջրի սառչելու կետից բարձր։", "Там должно быть холодно, но выше точки замерзания воды."),
        clue: t("The gata is in the canteen fridge, whole.", "Գաթան ճաշարանի սառնարանում է՝ ամբողջական։", "Гата в холодильнике столовой, целая."),
      },
      {
        text: t("Time to put the clues together.", "Ժամանակն է միավորել հետքերը։", "Пора сложить улики вместе."),
        q: { prompt: t("Who took the gata?", "Ո՞վ է տարել գաթան։", "Кто взял гату?"), options: [t("Ani", "Անին", "Ани"), t("Davit", "Դավիթը", "Давид"), t("Lilit", "Լիլիթը", "Лилит")], answer: 1 },
        hint: t("Who wears size 38 and was not at the stadium?", "Ո՞վ է կրում 38 համարը և մարզադաշտում չէր։", "Кто носит 38-й размер и не был на стадионе?"),
        clue: t("It was Davit.", "Դա Դավիթն էր։", "Это был Давид."),
      },
    ],
    ending: t("Davit blushes. He saw the cream melting and carried the gata to the fridge, but the wind blew his note under the plate. Nobody stole anything, and thanks to him everyone gets a piece. A good detective looks for reasons, not only for culprits.", "Դավիթը կարմրում է։ Նա տեսել էր, որ կրեմը հալվում է, և գաթան տարել էր սառնարան, բայց քամին նրա գրությունը տարել էր ափսեի տակ։ Ոչ ոք ոչինչ չի գողացել, և նրա շնորհիվ բոլորին մի կտոր կհասնի։ Լավ խուզարկուն փնտրում է պատճառներ, ոչ միայն մեղավորներ։", "Давид краснеет. Он увидел, что крем тает, и отнёс гату в холодильник, но ветер загнал его записку под тарелку. Никто ничего не украл, и благодаря ему всем достанется по кусочку. Хороший сыщик ищет причины, а не только виновных."),
  },
  {
    id: "crystal", emoji: "💠", grades: "7–9",
    title: t("A night in the laboratory", "Գիշեր լաբորատորիայում", "Ночь в лаборатории"),
    intro: t("The school's famous blue crystal has gone from the laboratory. In the evening three people were in the building: Karen the guard, Mane the lab assistant and Tigran the photographer. Look closely: science leaves traces.", "Դպրոցի հայտնի կապույտ բյուրեղն անհետացել է լաբորատորիայից։ Երեկոյան շենքում երեք հոգի կար՝ պահակ Կարենը, լաբորանտ Մանեն և լուսանկարիչ Տիգրանը։ Ուշադի՛ր նայիր․ գիտությունը հետքեր է թողնում։", "Из лаборатории пропал знаменитый голубой кристалл школы. Вечером в здании были трое: охранник Карен, лаборантка Мане и фотограф Тигран. Смотри внимательно: наука оставляет следы."),
    steps: [
      {
        text: t("The door shuts and locks by itself, yet nobody used a key. On the doorstep there is a puddle: a 500 g block of ice had held the door open and then melted.", "Դուռն ինքնուրույն փակվում և կողպվում է, բայց ոչ ոք բանալի չի օգտագործել։ Շեմին ջրափոս կա․ 500 գ սառույցի կտորը բաց էր պահել դուռը, հետո հալվել էր։", "Дверь сама закрывается и запирается, но ключом никто не пользовался. На пороге лужа: дверь держал кусок льда массой 500 г, а потом он растаял."),
        q: { prompt: t("How much water does 500 g of ice give?", "Որքա՞ն ջուր է տալիս 500 գ սառույցը։", "Сколько воды получится из 500 г льда?"), options: [t("Exactly 500 g", "Ճիշտ 500 գ", "Ровно 500 г"), t("About 450 g, because ice is lighter", "Մոտ 450 գ, որովհետև սառույցն ավելի թեթև է", "Около 450 г, ведь лёд легче"), t("About 550 g, because water takes more room", "Մոտ 550 գ, որովհետև ջուրն ավելի շատ տեղ է գրավում", "Около 550 г, ведь вода занимает больше места")], answer: 0 },
        hint: t("Melting changes the volume. Does it add or remove molecules?", "Հալվելիս փոխվում է ծավալը։ Իսկ մոլեկուլներն ավելանո՞ւմ կամ պակասո՞ւմ են։", "При таянии меняется объём. А молекулы добавляются или исчезают?"),
        clue: t("The door was held open by ice, so no key was needed. The key tells us nothing.", "Դուռը բաց էր պահել սառույցը, ուստի բանալի պետք չէր։ Բանալին մեզ ոչինչ չի ասում։", "Дверь держал лёд, поэтому ключ был не нужен. Ключ нам ничего не говорит."),
      },
      {
        text: t("There are drops on the table. A strip of blue litmus paper turns red in them. Tigran had been working with photographic developer, which is alkaline. Mane had been working with citric acid.", "Սեղանին կաթիլներ կան։ Կապույտ լակմուսի թուղթը դրանց մեջ կարմրում է։ Տիգրանն աշխատել էր լուսանկարչական հայտածիչով, որը հիմնային է։ Մանեն աշխատել էր կիտրոնաթթվով։", "На столе капли. Синяя лакмусовая бумажка в них краснеет. Тигран работал с фотопроявителем, а он щелочной. Мане работала с лимонной кислотой."),
        q: { prompt: t("What are the drops?", "Ի՞նչ են կաթիլները։", "Что это за капли?"), options: [t("An acid", "Թթու", "Кислота"), t("An alkali", "Ալկալի", "Щёлочь"), t("Pure water", "Մաքուր ջուր", "Чистая вода")], answer: 0 },
        hint: t("Lemon juice does the same to litmus.", "Կիտրոնի հյութը նույնն է անում լակմուսին։", "Лимонный сок действует на лакмус так же."),
        clue: t("The drops are acid, so they do not come from Tigran's developer.", "Կաթիլները թթու են, ուրեմն Տիգրանի հայտածիչից չեն։", "Капли кислые, значит, они не от проявителя Тиграна."),
      },
      {
        text: t("Only the 100 W desk lamp was on after 21:00. The meter shows that it used 0.3 kWh.", "21:00-ից հետո միացված էր միայն 100 Վտ հզորությամբ սեղանի լամպը։ Հաշվիչը ցույց է տալիս, որ այն ծախսել է 0,3 կՎտ·ժ։", "После 21:00 горела только настольная лампа мощностью 100 Вт. Счётчик показывает, что она израсходовала 0,3 кВт·ч."),
        q: { kind: "number", prompt: t("For how many hours was the lamp on?", "Քանի՞ ժամ է միացված եղել լամպը։", "Сколько часов горела лампа?"), answer: 3, unit: t("h", "ժ", "ч") },
        hint: t("100 W is 0.1 kW. Energy is power times time.", "100 Վտ-ը 0,1 կՎտ է։ Էներգիան հզորության և ժամանակի արտադրյալն է։", "100 Вт — это 0,1 кВт. Энергия — это мощность, умноженная на время."),
        clue: t("Someone was in the laboratory until midnight. The gate camera shows Karen at the gate from 21:00 to 1:00.", "Ինչ-որ մեկը լաբորատորիայում է եղել մինչև կեսգիշեր։ Դարպասի տեսախցիկը ցույց է տալիս, որ Կարենը 21:00-ից 1:00 դարպասի մոտ էր։", "Кто-то был в лаборатории до полуночи. Камера показывает, что Карен с 21:00 до 1:00 был у ворот."),
      },
      {
        text: t("In the cupboard stands a beaker with a deep blue solution, so strong that nothing more dissolves in it. A thread hangs into it, and the water evaporates slowly.", "Պահարանում մուգ կապույտ լուծույթով բաժակ կա, այնքան հագեցած, որ դրա մեջ այլևս ոչինչ չի լուծվում։ Մեջը թել է կախված, իսկ ջուրը դանդաղ գոլորշիանում է։", "В шкафу стоит стакан с тёмно-синим раствором, таким крепким, что в нём больше ничего не растворяется. В него опущена нить, а вода медленно испаряется."),
        q: { prompt: t("What happens to a crystal hanging in such a solution?", "Ի՞նչ է լինում այդպիսի լուծույթում կախված բյուրեղի հետ։", "Что происходит с кристаллом, подвешенным в таком растворе?"), options: [t("It grows", "Աճում է", "Он растёт"), t("It dissolves", "Լուծվում է", "Он растворяется"), t("It turns into a gas", "Վերածվում է գազի", "Он превращается в газ")], answer: 0 },
        hint: t("The water leaves. Where can the dissolved substance go?", "Ջուրը հեռանում է։ Ո՞ւր կարող է գնալ լուծված նյութը։", "Вода уходит. Куда деваться растворённому веществу?"),
        clue: t("Someone is growing the crystal, not hiding it.", "Ինչ-որ մեկը բյուրեղն աճեցնում է, ոչ թե թաքցնում։", "Кто-то выращивает кристалл, а не прячет его."),
      },
      {
        text: t("Read your notebook once more.", "Մեկ անգամ ևս կարդա՛ նոթատետրդ։", "Перечитай свой блокнот ещё раз."),
        q: { prompt: t("Who was in the laboratory at night?", "Ո՞վ էր գիշերը լաբորատորիայում։", "Кто был ночью в лаборатории?"), options: [t("Karen", "Կարենը", "Карен"), t("Mane", "Մանեն", "Мане"), t("Tigran", "Տիգրանը", "Тигран")], answer: 1 },
        hint: t("Who works with acid and was not at the gate?", "Ո՞վ է աշխատում թթվով և դարպասի մոտ չէր։", "Кто работает с кислотой и не был у ворот?"),
        clue: t("It was Mane.", "Դա Մանեն էր։", "Это была Мане."),
      },
    ],
    ending: t("Mane opens the cupboard: the crystal hangs on its thread and is already bigger. She wanted to surprise the school on its birthday. You found her with ice, litmus and an electricity meter. Real investigators work this way too: every trace is checked with science.", "Մանեն բացում է պահարանը․ բյուրեղը կախված է թելից և արդեն մեծացել է։ Նա ուզում էր անակնկալ անել դպրոցի ծննդյան օրը։ Դու գտար նրան սառույցի, լակմուսի և էլեկտրաէներգիայի հաշվիչի օգնությամբ։ Իսկական քննիչներն էլ են այդպես աշխատում․ ամեն հետք ստուգում են գիտությամբ։", "Мане открывает шкаф: кристалл висит на нити и уже стал больше. Она хотела сделать школе сюрприз ко дню рождения. Ты нашёл ответ с помощью льда, лакмуса и счётчика. Настоящие следователи работают так же: каждый след проверяют наукой."),
  },
  {
    id: "forgery", emoji: "📜", grades: "8–11",
    title: t("The book that lied", "Ստախոս գիրքը", "Книга, которая лгала"),
    intro: t("A collector offers a museum in Yerevan three old finds: a handwritten Gospel, a printed prayer book and a traveller's diary. One of them is a forgery. The museum asks you to find it.", "Հավաքորդը Երևանի թանգարաններից մեկին առաջարկում է երեք հին գտածո՝ ձեռագիր Ավետարան, տպագիր աղոթագիրք և ճանապարհորդի օրագիր։ Դրանցից մեկը կեղծ է։ Թանգարանը խնդրում է քեզ գտնել այն։", "Коллекционер предлагает музею в Ереване три старинные находки: рукописное Евангелие, печатный молитвенник и дневник путешественника. Одна из них — подделка. Музей просит тебя её найти."),
    steps: [
      {
        text: t("The Gospel carries a date in Armenian letters: ՋԼԶ. In old books letters stood for numbers: Ջ = 900, Լ = 30, Զ = 6. You simply add them up.", "Ավետարանի վրա հայերեն տառերով թվական կա՝ ՋԼԶ։ Հին գրքերում տառերը թվեր էին նշանակում․ Ջ = 900, Լ = 30, Զ = 6։ Պետք է պարզապես գումարել։", "На Евангелии стоит дата армянскими буквами: ՋԼԶ. В старых книгах буквы обозначали числа: Ջ = 900, Լ = 30, Զ = 6. Их просто складывают."),
        q: { kind: "number", prompt: t("Which number is ՋԼԶ?", "Ո՞ր թիվն է ՋԼԶ-ն։", "Какое число записано буквами ՋԼԶ?"), answer: 936 },
        hint: t("Hundreds, tens, ones.", "Հարյուրավորներ, տասնավորներ, միավորներ։", "Сотни, десятки, единицы."),
        clue: t("The Gospel is dated 936.", "Ավետարանի թվականը 936 է։", "Евангелие датировано 936 годом."),
      },
      {
        text: t("Strange: the scribe's own note at the end of this Gospel mentions a printing press in Europe, and those appeared only around 1450. But old Armenian books count years in the Armenian era. To get our year, add 551.", "Տարօրինակ է․ նույն Ավետարանի հիշատակարանում նշվում է Եվրոպայի տպագրական մամուլը, իսկ այն հայտնվել է միայն մոտ 1450 թվականին։ Բայց հին հայկական գրքերում տարիները հաշվում էին հայոց թվականությամբ։ Մեր տարեթիվը ստանալու համար գումարի՛ր 551։", "Странно: в памятной записи этого же Евангелия упомянут печатный станок в Европе, а он появился только около 1450 года. Но в старых армянских книгах годы считали по армянскому летосчислению. Чтобы получить наш год, прибавь 551."),
        q: { kind: "number", prompt: t("In which year of our calendar was the Gospel written?", "Մեր օրացույցով ո՞ր թվականին է գրվել Ավետարանը։", "В каком году по нашему календарю написано Евангелие?"), answer: 1487 },
        hint: t("936 + 551.", "936 + 551։", "936 + 551."),
        clue: t("The Gospel is from 1487. The printing press already existed, so everything fits.", "Ավետարանը 1487 թվականի է։ Տպագրական մամուլն արդեն կար, ուստի ամեն ինչ համընկնում է։", "Евангелие 1487 года. Печатный станок уже существовал, всё сходится."),
      },
      {
        text: t("The prayer book says: printed in Venice, 1513. Is that possible? Put the events in order.", "Աղոթագրքի վրա գրված է՝ տպագրված է Վենետիկում, 1513 թվական։ Հնարավո՞ր է։ Դասավորի՛ր իրադարձությունները։", "На молитвеннике написано: напечатан в Венеции, 1513 год. Возможно ли это? Расставь события по порядку."),
        q: { kind: "order", prompt: t("From the earliest to the latest", "Ամենավաղից մինչև ամենաուշը", "От самого раннего к самому позднему"), items: [t("Mesrop Mashtots creates the Armenian alphabet", "Մեսրոպ Մաշտոցը ստեղծում է հայոց գրերը", "Месроп Маштоц создаёт армянский алфавит"), t("The first Armenian book is printed in Venice", "Վենետիկում տպագրվում է հայերեն առաջին գիրքը", "В Венеции печатают первую армянскую книгу"), t("The first Armenian newspaper appears in Madras", "Մադրասում լույս է տեսնում հայերեն առաջին թերթը", "В Мадрасе выходит первая армянская газета")] },
        hint: t("The alphabet is from about 405. A newspaper needs printing first.", "Գրերը ստեղծվել են մոտ 405 թվականին։ Թերթի համար նախ տպագրություն է պետք։", "Алфавит создан около 405 года. Для газеты сначала нужно книгопечатание."),
        clue: t("The first Armenian printed book came out in Venice in 1512, so a Venice book of 1513 is quite possible.", "Հայերեն առաջին տպագիր գիրքը լույս է տեսել Վենետիկում 1512 թվականին, ուստի 1513 թվականի վենետիկյան գիրքը լիովին հնարավոր է։", "Первая армянская печатная книга вышла в Венеции в 1512 году, поэтому венецианская книга 1513 года вполне возможна."),
      },
      {
        text: t("The diary is signed 1650. It says: “Today in Yerevan it was 35 degrees Celsius.” Anders Celsius proposed his temperature scale in 1742.", "Օրագիրը թվագրված է 1650 թվականով։ Այնտեղ գրված է․ «Այսօր Երևանում 35 աստիճան էր ըստ Ցելսիուսի»։ Անդերս Ցելսիուսն իր ջերմաստիճանային սանդղակն առաջարկել է 1742 թվականին։", "Дневник подписан 1650 годом. В нём сказано: «Сегодня в Ереване было 35 градусов по Цельсию». Андерс Цельсий предложил свою шкалу температур в 1742 году."),
        q: { kind: "number", prompt: t("How many years before the scale was proposed is the diary dated?", "Սանդղակի առաջարկվելուց քանի՞ տարի առաջ է թվագրված օրագիրը։", "За сколько лет до появления шкалы датирован дневник?"), answer: 92, unit: t("years", "տարի", "г.") },
        hint: t("Subtract the earlier year from the later one.", "Ավելի ուշ տարեթվից հանի՛ր ավելի վաղը։", "Вычти более ранний год из более позднего."),
        clue: t("The diary uses a scale that did not exist for another 92 years.", "Օրագրում օգտագործված է սանդղակ, որը պետք է հայտնվեր միայն 92 տարի հետո։", "В дневнике использована шкала, которая появится только через 92 года."),
      },
      {
        text: t("The museum director is waiting for your answer.", "Թանգարանի տնօրենը սպասում է քո պատասխանին։", "Директор музея ждёт твоего ответа."),
        q: { prompt: t("Which find is the forgery?", "Ո՞ր գտածոն է կեղծ։", "Какая находка поддельная?"), options: [t("The Gospel", "Ավետարանը", "Евангелие"), t("The prayer book", "Աղոթագիրքը", "Молитвенник"), t("The diary", "Օրագիրը", "Дневник")], answer: 2 },
        hint: t("Which one knows something its writer could not have known?", "Ո՞ր մեկը գիտի մի բան, որ գրողը չէր կարող իմանալ։", "Какая из них знает то, чего её автор знать не мог?"),
        clue: t("The diary is the forgery.", "Կեղծը օրագիրն է։", "Подделка — дневник."),
      },
    ],
    ending: t("The forger wanted the diary to sound scientific, and that gave it away. A thing that appears before its time is called an anachronism, and historians look for exactly such slips. The Gospel looked suspicious but was genuine: always check how a date was counted.", "Կեղծարարն ուզում էր, որ օրագիրը գիտական հնչի, և հենց դա էլ մատնեց նրան։ Իր ժամանակից առաջ հայտնված բանը կոչվում է անախրոնիզմ, և պատմաբանները փնտրում են հենց այդպիսի սխալներ։ Ավետարանը կասկածելի էր թվում, բայց իսկական էր․ միշտ ստուգի՛ր, թե ինչ թվականությամբ է նշված տարեթիվը։", "Мошенник хотел, чтобы дневник звучал научно, и это его выдало. То, что появляется раньше своего времени, называют анахронизмом, и историки ищут именно такие ошибки. Евангелие казалось подозрительным, но было подлинным: всегда проверяй, по какому летосчислению указана дата."),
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
    id: "spring", emoji: "⛲", grades: "5–7",
    title: t("The silent spring", "Լռած աղբյուրը", "Замолчавший родник"),
    intro: t("The old spring in a mountain village has almost run dry. Some say the snow is to blame, others blame a neighbour's garden. The village asks you to find out where the water goes.", "Լեռնային գյուղի հին աղբյուրը գրեթե ցամաքել է։ Ոմանք մեղադրում են ձյունը, ոմանք՝ հարևանի այգին։ Գյուղացիները խնդրում են քեզ պարզել, թե ուր է գնում ջուրը։", "Старый родник в горной деревне почти иссяк. Одни винят снег, другие — соседский сад. Жители просят тебя узнать, куда уходит вода."),
    steps: [
      {
        text: t("High in the mountains the water enters the pipe at 40 litres a minute, just as last year. At the village only 10 litres a minute come out.", "Լեռներում խողովակ է մտնում րոպեում 40 լիտր ջուր, ինչպես անցյալ տարի։ Իսկ գյուղում դուրս է գալիս րոպեում միայն 10 լիտր։", "В горах в трубу входит 40 литров воды в минуту, как и в прошлом году. А в деревне выходит только 10 литров в минуту."),
        q: { kind: "number", prompt: t("What percentage of the water is lost on the way?", "Ջրի քանի՞ տոկոսն է կորչում ճանապարհին։", "Сколько процентов воды теряется по пути?"), answer: 75, unit: t("%", "%", "%") },
        hint: t("30 litres out of 40 are lost.", "40 լիտրից կորչում է 30-ը։", "Теряется 30 литров из 40."),
        clue: t("The mountain gives as much water as before, so the snow is not to blame. 75% is lost in the pipe.", "Լեռը նույնքան ջուր է տալիս, ինչ առաջ, ուրեմն ձյունը մեղավոր չէ։ Ջրի 75%-ը կորչում է խողովակում։", "Гора даёт столько же воды, сколько раньше, значит, снег не виноват. 75% теряется в трубе."),
      },
      {
        text: t("The neighbour says: “I water my garden for one hour a day and use 300 litres.”", "Հարևանն ասում է․ «Այգիս օրական մեկ ժամ եմ ջրում և ծախսում եմ 300 լիտր»։", "Сосед говорит: «Я поливаю сад один час в день и трачу 300 литров»."),
        q: { kind: "number", prompt: t("How many litres are lost from the pipe in one hour?", "Քանի՞ լիտր ջուր է կորչում խողովակից մեկ ժամում։", "Сколько литров теряется из трубы за один час?"), answer: 1800, unit: t("L", "լ", "л") },
        hint: t("30 litres every minute, 60 minutes.", "Ամեն րոպե 30 լիտր, 60 րոպե։", "По 30 литров каждую минуту, 60 минут."),
        clue: t("The pipe loses 1800 litres every hour, day and night. The garden is far too small for that.", "Խողովակը ժամում կորցնում է 1800 լիտր՝ օր ու գիշեր։ Այգին դրա համար շատ փոքր է։", "Труба теряет 1800 литров каждый час, днём и ночью. Саду столько не нужно."),
      },
      {
        text: t("It is August, and it has not rained for a month. The grass over the pipe is yellow everywhere, but in one place there is a bright green patch with young willows.", "Օգոստոս է, մեկ ամիս անձրև չի եղել։ Խողովակի վրայի խոտն ամենուր դեղնել է, բայց մի տեղում վառ կանաչ հատված կա՝ մատղաշ ուռենիներով։", "Стоит август, дождя не было месяц. Трава над трубой везде жёлтая, но в одном месте есть ярко-зелёное пятно с молодыми ивами."),
        q: { prompt: t("What does the green patch tell us?", "Ի՞նչ է հուշում կանաչ հատվածը։", "О чём говорит зелёное пятно?"), options: [t("There is water in the soil there", "Այնտեղ հողում ջուր կա", "Там в почве есть вода"), t("The sun does not shine there", "Այնտեղ արև չի լինում", "Туда не попадает солнце"), t("The soil there is colder", "Այնտեղ հողն ավելի սառն է", "Там почва холоднее")], answer: 0 },
        hint: t("What do plants lack in a dry August?", "Ի՞նչն է պակասում բույսերին չոր օգոստոսին։", "Чего не хватает растениям в сухом августе?"),
        clue: t("The pipe leaks under the green patch.", "Խողովակը կանաչ հատվածի տակ է ջուր կորցնում։", "Труба течёт под зелёным пятном."),
      },
      {
        text: t("The villagers dig and find a long crack in the pipe. It was laid close to the surface, and last winter the ground froze.", "Գյուղացիները փորում են և խողովակի վրա երկար ճեղք են գտնում։ Այն դրված էր մակերևույթին մոտ, իսկ անցած ձմռանը հողը սառել էր։", "Жители копают и находят в трубе длинную трещину. Её проложили близко к поверхности, а прошлой зимой земля промёрзла."),
        q: { prompt: t("What broke the pipe?", "Ի՞նչն է ճաքեցրել խողովակը։", "Что сломало трубу?"), options: [t("Water that expanded as it froze", "Ջուրը, որը սառչելիս ընդարձակվել է", "Вода, которая расширилась при замерзании"), t("Water that shrank as it froze", "Ջուրը, որը սառչելիս կծկվել է", "Вода, которая сжалась при замерзании"), t("The weight of the grass", "Խոտի ծանրությունը", "Тяжесть травы")], answer: 0 },
        hint: t("Remember what happens to a full glass bottle in the freezer.", "Հիշի՛ր, թե ինչ է լինում սառցախցիկում դրված լի ապակե շշի հետ։", "Вспомни, что бывает с полной стеклянной бутылкой в морозилке."),
        clue: t("Ice takes up about 9% more room than water and cracked the pipe.", "Սառույցը ջրից մոտ 9%-ով ավելի շատ տեղ է գրավում, դրա համար էլ խողովակը ճաքել է։", "Лёд занимает примерно на 9% больше места, чем вода, и труба треснула."),
      },
    ],
    ending: t("Nobody stole the water: the frost did it. The villagers laid a new pipe deeper, where the ground does not freeze, and the spring sings again. Numbers first showed where not to look, and a patch of grass showed where to dig.", "Ոչ ոք ջուրը չէր գողացել․ մեղավորը սառնամանիքն էր։ Գյուղացիները նոր խողովակը դրեցին ավելի խորը, որտեղ հողը չի սառչում, և աղբյուրը նորից երգում է։ Նախ թվերը ցույց տվեցին, թե որտեղ չարժե փնտրել, հետո խոտը հուշեց, թե որտեղ փորել։", "Никто не крал воду: виноват мороз. Новую трубу проложили глубже, где земля не промерзает, и родник снова поёт. Сначала числа показали, где искать не надо, а потом трава подсказала, где копать."),
  },
  {
    id: "attic", emoji: "👻", grades: "6–8",
    title: t("The ghost in the attic", "Ձեղնահարկի ուրվականը", "Призрак на чердаке"),
    intro: t("In an old house in Goris something knocks at night, sighs and sends lights across the wall. The children are sure it is a ghost. You are not so sure.", "Գորիսի հին տներից մեկում գիշերները ինչ-որ բան թխկացնում է, հառաչում և լույսեր է ման ածում պատին։ Երեխաները համոզված են, որ ուրվական է։ Դու այնքան էլ վստահ չես։", "В старом доме в Горисе по ночам что-то стучит, вздыхает и пускает по стене огни. Дети уверены, что это призрак. А ты в этом не уверен."),
    steps: [
      {
        text: t("The knocking comes from the metal roof. It starts after sunset on days when the roof was hot, and it stops when the roof has cooled.", "Թխկոցը գալիս է մետաղե տանիքից։ Այն սկսվում է մայրամուտից հետո, երբ տանիքը օրվա ընթացքում տաքացած է լինում, և դադարում է, երբ տանիքը սառչում է։", "Стук идёт от металлической крыши. Он начинается после заката в дни, когда крыша нагрелась, и прекращается, когда она остыла."),
        q: { prompt: t("What happens to the metal as it cools?", "Ի՞նչ է լինում մետաղի հետ, երբ այն սառչում է։", "Что происходит с металлом, когда он остывает?"), options: [t("It shrinks a little", "Մի փոքր կծկվում է", "Он немного сжимается"), t("It gets a little longer", "Մի փոքր երկարում է", "Он немного удлиняется"), t("Its size never changes", "Չափերը երբեք չեն փոխվում", "Его размер никогда не меняется")], answer: 0 },
        hint: t("Power lines hang lower in summer and tighter in winter.", "Հոսանքալարերն ամռանն ավելի են կախվում, իսկ ձմռանը ձգվում են։", "Провода летом провисают, а зимой натягиваются."),
        clue: t("The cooling roof shrinks, and its sheets slip and knock.", "Տանիքը սառչելիս կծկվում է, իսկ թիթեղները տեղաշարժվում են և թխկացնում։", "Остывая, крыша сжимается, а листы сдвигаются и стучат."),
      },
      {
        text: t("The sighs come from three open bottles by a broken window: a full one, a half-full one and an empty one. When the wind blows across a neck, the air inside hums.", "Հառաչանքը գալիս է կոտրված պատուհանի մոտ դրված երեք բաց շշից՝ լի, կիսալի և դատարկ։ Երբ քամին փչում է շշի բերանին, ներսի օդը հնչում է։", "Вздохи идут от трёх открытых бутылок у разбитого окна: полной, полупустой и пустой. Когда ветер дует поперёк горлышка, воздух внутри гудит."),
        q: { prompt: t("Which bottle gives the lowest sound?", "Ո՞ր շիշն է տալիս ամենացածր ձայնը։", "Какая бутылка даёт самый низкий звук?"), options: [t("The empty one", "Դատարկը", "Пустая"), t("The half-full one", "Կիսալին", "Наполовину полная"), t("The full one", "Լին", "Полная")], answer: 0 },
        hint: t("The more air there is to swing, the slower it swings. Compare a long and a short organ pipe.", "Որքան շատ է տատանվող օդը, այնքան դանդաղ է այն տատանվում։ Համեմատի՛ր երգեհոնի երկար և կարճ փողերը։", "Чем больше воздуха колеблется, тем медленнее. Сравни длинную и короткую трубы органа."),
        clue: t("The low “voice” is the wind in an empty bottle.", "Ցածր «ձայնը» քամին է դատարկ շշի մեջ։", "Низкий «голос» — это ветер в пустой бутылке."),
      },
      {
        text: t("A light glides over the wall and is gone after a few seconds. From the attic you can see 90 m of the road below. Cars there drive at 54 km/h.", "Լույսը սահում է պատով և մի քանի վայրկյանից անհետանում։ Ձեղնահարկից երևում է ներքևի ճանապարհի 90 մետրը։ Մեքենաներն այնտեղ ընթանում են 54 կմ/ժ արագությամբ։", "Огонёк скользит по стене и через несколько секунд исчезает. С чердака видно 90 м дороги внизу. Машины едут там со скоростью 54 км/ч."),
        q: { kind: "number", prompt: t("For how many seconds does a car stay in view?", "Քանի՞ վայրկյան է երևում մեքենան։", "Сколько секунд видна машина?"), answer: 6, unit: t("s", "վ", "с") },
        hint: t("54 km/h is 54 ÷ 3.6 = 15 m/s.", "54 կմ/ժ-ը 54 ։ 3,6 = 15 մ/վ է։", "54 км/ч — это 54 : 3,6 = 15 м/с."),
        clue: t("The light lasts exactly 6 seconds, as long as a passing car.", "Լույսը տևում է ճիշտ 6 վայրկյան՝ այնքան, որքան երևում է անցնող մեքենան։", "Огонёк держится ровно 6 секунд — столько же, сколько видна проезжающая машина."),
      },
      {
        text: t("The children are waiting on the stairs with a torch.", "Երեխաները լապտերով սպասում են աստիճանների վրա։", "Дети ждут на лестнице с фонариком."),
        q: { prompt: t("Who is the ghost?", "Ո՞վ է ուրվականը։", "Кто же призрак?"), options: [t("The roof, the wind and the cars", "Տանիքը, քամին և մեքենաները", "Крыша, ветер и машины"), t("A thief with a torch", "Լապտերով գող", "Вор с фонарём"), t("An owl on the roof", "Տանիքի բուն", "Сова на крыше")], answer: 0 },
        hint: t("Your notebook explains all three signs.", "Նոթատետրդ բացատրում է երեք նշաններն էլ։", "Блокнот объясняет все три признака."),
        clue: t("There is no ghost: only heat, sound and light.", "Ուրվական չկա․ միայն ջերմություն, ձայն և լույս։", "Призрака нет: только тепло, звук и свет."),
      },
    ],
    ending: t("You turned the empty bottle upside down, closed the window with a board and drew the curtain. The “ghost” now only knocks a little on hot evenings. Three frightening things had three simple causes, and each could be tested.", "Դու շրջեցիր դատարկ շիշը, տախտակով փակեցիր պատուհանը և քաշեցիր վարագույրը։ «Ուրվականը» հիմա միայն թեթևակի թխկացնում է շոգ երեկոներին։ Երեք վախենալու երևույթ ուներ երեք պարզ պատճառ, և ամեն մեկը հնարավոր էր ստուգել։", "Ты перевернул пустую бутылку, закрыл окно доской и задёрнул штору. Теперь «призрак» только постукивает жаркими вечерами. У трёх страшных вещей нашлись три простые причины, и каждую можно было проверить."),
  },
  {
    id: "medal", emoji: "🏅", grades: "7–9",
    title: t("The medal that was too light", "Չափազանց թեթև մեդալը", "Слишком лёгкая медаль"),
    intro: t("A museum's gold medal looks right, but the keeper feels that something is wrong. Three craftsmen repaired the display last month: Hakob works only with iron, Vahan only with lead and Sargis only with copper. Test the medal without scratching it!", "Թանգարանի ոսկե մեդալը տեսքով նույնն է, բայց պահապանը զգում է, որ ինչ-որ բան այն չէ։ Անցյալ ամիս ցուցափեղկը նորոգել էին երեք վարպետ․ Հակոբն աշխատում է միայն երկաթով, Վահանը՝ միայն կապարով, Սարգիսը՝ միայն պղնձով։ Ստուգի՛ր մեդալն առանց քերծելու։", "Золотая медаль музея выглядит как надо, но хранитель чувствует: что-то не так. В прошлом месяце витрину чинили трое мастеров: Акоп работает только с железом, Ваган — только со свинцом, Саргис — только с медью. Проверь медаль, не царапая её!"),
    steps: [
      {
        text: t("You lower the medal into a measuring cylinder. The water rises from 50 mL to 60 mL.", "Մեդալն իջեցնում ես չափագլանի մեջ։ Ջրի մակարդակը 50 մլ-ից բարձրանում է մինչև 60 մլ։", "Ты опускаешь медаль в мерный цилиндр. Вода поднимается с 50 мл до 60 мл."),
        q: { kind: "number", prompt: t("What is the volume of the medal in cm³?", "Որքա՞ն է մեդալի ծավալը՝ սմ³-ով։", "Каков объём медали в см³?"), answer: 10, unit: t("cm³", "սմ³", "см³") },
        hint: t("The medal pushes aside as much water as its own volume. 1 mL is 1 cm³.", "Մեդալը դուրս է մղում իր ծավալին հավասար ջուր։ 1 մլ-ը 1 սմ³ է։", "Медаль вытесняет столько воды, каков её объём. 1 мл — это 1 см³."),
        clue: t("The volume is 10 cm³.", "Ծավալը 10 սմ³ է։", "Объём — 10 см³."),
      },
      {
        text: t("The scales show 89 g.", "Կշեռքը ցույց է տալիս 89 գ։", "Весы показывают 89 г."),
        q: { kind: "number", prompt: t("What is the density of the medal in g/cm³?", "Որքա՞ն է մեդալի խտությունը՝ գ/սմ³-ով։", "Какова плотность медали в г/см³?"), answer: 8.9, unit: t("g/cm³", "գ/սմ³", "г/см³") },
        hint: t("Density is mass divided by volume.", "Խտությունը զանգվածն է՝ բաժանած ծավալի վրա։", "Плотность — это масса, делённая на объём."),
        clue: t("The density is 8.9 g/cm³. Gold has 19.3, so the medal is not gold.", "Խտությունը 8,9 գ/սմ³ է։ Ոսկունը 19,3 է, ուրեմն մեդալը ոսկի չէ։", "Плотность 8,9 г/см³. У золота 19,3, значит, медаль не золотая."),
      },
      {
        text: t("The table of densities says: iron 7.9, copper 8.9, lead 11.3 g/cm³. A magnet does not attract the medal.", "Խտությունների աղյուսակում գրված է․ երկաթ՝ 7,9, պղինձ՝ 8,9, կապար՝ 11,3 գ/սմ³։ Մագնիսը մեդալը չի ձգում։", "В таблице плотностей: железо 7,9, медь 8,9, свинец 11,3 г/см³. Магнит медаль не притягивает."),
        q: { prompt: t("What is under the thin layer of gold?", "Ի՞նչ կա ոսկու բարակ շերտի տակ։", "Что под тонким слоем золота?"), options: [t("Copper", "Պղինձ", "Медь"), t("Iron", "Երկաթ", "Железо"), t("Lead", "Կապար", "Свинец")], answer: 0 },
        hint: t("Compare the density you found with the table.", "Ստացած խտությունը համեմատի՛ր աղյուսակի հետ։", "Сравни найденную плотность с таблицей."),
        clue: t("The medal is made of gilded copper.", "Մեդալը ոսկեզօծ պղնձից է։", "Медаль сделана из позолоченной меди."),
      },
      {
        text: t("The keeper asks whom to speak to first.", "Պահապանը հարցնում է, թե նախ ում հետ խոսել։", "Хранитель спрашивает, с кем поговорить первым."),
        q: { prompt: t("Who made the copy?", "Ո՞վ է պատրաստել կրկնօրինակը։", "Кто сделал копию?"), options: [t("Hakob", "Հակոբը", "Акоп"), t("Vahan", "Վահանը", "Ваган"), t("Sargis", "Սարգիսը", "Саргис")], answer: 2 },
        hint: t("Who works with the metal you found?", "Ո՞վ է աշխատում քո գտած մետաղով։", "Кто работает с металлом, который ты нашёл?"),
        clue: t("Sargis made it.", "Այն պատրաստել է Սարգիսը։", "Её сделал Саргис."),
      },
    ],
    ending: t("Sargis laughs: the director had ordered a copy for the display, and the real medal is in the safe. They only forgot to change the label. You used the idea ascribed to Archimedes, who is said to have tested a king's crown with water in the same way.", "Սարգիսը ծիծաղում է․ տնօրենը ցուցափեղկի համար կրկնօրինակ էր պատվիրել, իսկ իսկական մեդալը չհրկիզվող պահարանում է։ Պարզապես մոռացել էին փոխել պիտակը։ Դու օգտագործեցիր Արքիմեդին վերագրվող միտքը․ ասում են՝ նա էլ է այդպես ջրով ստուգել թագավորի թագը։", "Саргис смеётся: директор заказал копию для витрины, а настоящая медаль лежит в сейфе. Просто забыли сменить табличку. Ты применил идею, которую приписывают Архимеду: говорят, он так же с помощью воды проверил царскую корону."),
  },
  {
    id: "traveller", emoji: "🧭", grades: "8–10",
    title: t("Where was the traveller?", "Որտե՞ղ էր ճանապարհորդը", "Где был путешественник?"),
    intro: t("In an old trunk lies a page from a traveller's diary: “I have reached the shore, and it is wonderful here.” The name of the place is washed away, but the measurements are left. Find the place on the map.", "Հին սնդուկում ճանապարհորդի օրագրի մի էջ կա․ «Հասա ափին, այստեղ հրաշալի է»։ Տեղի անունը ջնջվել է, բայց չափումները մնացել են։ Գտի՛ր այդ վայրը քարտեզի վրա։", "В старом сундуке лежит страница из дневника путешественника: «Я добрался до берега, здесь чудесно». Название места размыло, но измерения остались. Найди это место на карте."),
    steps: [
      {
        text: t("“At night I measured the North Star: it stands 40° above the horizon.”", "«Գիշերը չափեցի Բևեռային աստղը․ այն հորիզոնից 40° բարձր է»։", "«Ночью я измерил Полярную звезду: она стоит на 40° над горизонтом»."),
        q: { kind: "number", prompt: t("At which northern latitude was the traveller, in degrees?", "Հյուսիսային ո՞ր լայնության վրա էր ճանապարհորդը՝ աստիճաններով։", "На какой северной широте был путешественник, в градусах?"), answer: 40, unit: t("°", "°", "°") },
        hint: t("At the North Pole the star is overhead, at 90°. At the equator it lies on the horizon.", "Հյուսիսային բևեռում աստղը գլխավերևում է՝ 90°-ի վրա։ Հասարակածում այն հորիզոնի վրա է։", "На Северном полюсе звезда прямо над головой, на 90°. На экваторе она у горизонта."),
        clue: t("The latitude is about 40° N.", "Լայնությունը մոտ 40° հս. է։", "Широта — около 40° с. ш."),
      },
      {
        text: t("“When the Sun is highest here, my clock with Greenwich time shows 9:00 in the morning.” The Earth turns 15° an hour.", "«Երբ Արևն այստեղ ամենաբարձր դիրքում է, Գրինվիչի ժամանակով ժամացույցս ցույց է տալիս առավոտյան 9:00»։ Երկիրը մեկ ժամում պտտվում է 15°-ով։", "«Когда Солнце здесь выше всего, мои часы с гринвичским временем показывают 9:00 утра». Земля поворачивается на 15° в час."),
        q: { kind: "number", prompt: t("At which eastern longitude was the traveller, in degrees?", "Արևելյան ո՞ր երկայնության վրա էր ճանապարհորդը՝ աստիճաններով։", "На какой восточной долготе был путешественник, в градусах?"), answer: 45, unit: t("°", "°", "°") },
        hint: t("Noon came 3 hours earlier than in Greenwich.", "Կեսօրը վրա է հասել Գրինվիչից 3 ժամ շուտ։", "Полдень наступил на 3 часа раньше, чем в Гринвиче."),
        clue: t("The longitude is about 45° E.", "Երկայնությունը մոտ 45° արլ. է։", "Долгота — около 45° в. д."),
      },
      {
        text: t("“The tea is poor here: the water boils already at 94 °C.”", "«Թեյն այստեղ լավ չի ստացվում․ ջուրը եռում է արդեն 94 °C-ում»։", "«Чай здесь неважный: вода закипает уже при 94 °C»."),
        q: { prompt: t("Why does the water boil below 100 °C?", "Ինչո՞ւ է ջուրը եռում 100 °C-ից ցածր ջերմաստիճանում։", "Почему вода кипит ниже 100 °C?"), options: [t("The place is high, so the air pressure is low", "Վայրը բարձր է, ուստի մթնոլորտային ճնշումը ցածր է", "Место высокое, поэтому давление воздуха низкое"), t("The water is salty", "Ջուրն աղի է", "Вода солёная"), t("The air is very hot", "Օդը շատ տաք է", "Воздух очень горячий")], answer: 0 },
        hint: t("Climbers cook longer on high mountains.", "Ալպինիստները բարձր լեռներում ավելի երկար են եփում ուտելիքը։", "Альпинисты в высоких горах готовят еду дольше."),
        clue: t("The shore lies almost 2 km above sea level.", "Ափը ծովի մակարդակից գրեթե 2 կմ բարձր է։", "Берег лежит почти в 2 км над уровнем моря."),
      },
      {
        text: t("Now put the three numbers together: 40° N, 45° E, almost 2000 m high, and a shore.", "Հիմա միացրո՛ւ երեք թվերը՝ 40° հս., 45° արլ., գրեթե 2000 մ բարձրություն, և ափ։", "Теперь сложи всё вместе: 40° с. ш., 45° в. д., почти 2000 м высоты и берег."),
        q: { prompt: t("Where was the traveller?", "Որտե՞ղ էր ճանապարհորդը։", "Где был путешественник?"), options: [t("By Lake Sevan", "Սևանա լճի մոտ", "У озера Севан"), t("By the Caspian Sea", "Կասպից ծովի մոտ", "У Каспийского моря"), t("By the Black Sea", "Սև ծովի մոտ", "У Чёрного моря")], answer: 0 },
        hint: t("The seas lie near or below sea level.", "Ծովերը օվկիանոսի մակարդակին մոտ կամ դրանից ցածր են։", "Моря лежат на уровне океана или ниже."),
        clue: t("It was the shore of Lake Sevan.", "Դա Սևանա լճի ափն էր։", "Это был берег озера Севан."),
      },
    ],
    ending: t("Lake Sevan lies about 1900 m above sea level, so water really does boil there at about 94 °C. For centuries sailors found their place in the same way: the latitude from a star and the longitude from a good clock.", "Սևանա լիճը ծովի մակարդակից մոտ 1900 մ բարձր է, և ջուրն այնտեղ իսկապես եռում է մոտ 94 °C-ում։ Ծովագնացները դարեր շարունակ այդպես են գտել իրենց տեղը՝ լայնությունն աստղով, իսկ երկայնությունը՝ ճշգրիտ ժամացույցով։", "Озеро Севан лежит примерно в 1900 м над уровнем моря, и вода там действительно кипит при 94 °C. Моряки веками находили своё место так же: широту — по звезде, а долготу — по точным часам."),
  },
  {
    id: "bracelets", emoji: "🧬", grades: "9–11",
    title: t("The mixed-up bracelets", "Խառնված թևնոցները", "Перепутанные браслеты"),
    intro: t("In a maternity hospital two babies' name bracelets have come off. The parents are the Petrosyans and the Grigoryans. A DNA test takes days, but the blood groups are already known. Can genetics help sooner?", "Ծննդատանը երկու նորածնի անունով թևնոցներ են ընկել։ Ծնողները Պետրոսյաններն ու Գրիգորյաններն են։ ԴՆԹ-ի ստուգումը օրեր է տևում, բայց արյան խմբերն արդեն հայտնի են։ Կարո՞ղ է գենետիկան ավելի շուտ օգնել։", "В роддоме у двух малышей слетели браслеты с именами. Родители — Петросяны и Григоряны. Анализ ДНК займёт несколько дней, но группы крови уже известны. Поможет ли генетика раньше?"),
    steps: [
      {
        text: t("A child gets one blood-group gene from each parent: A, B or O. A and B both show, O shows only when there is nothing else. Both Grigoryans have group O.", "Երեխան ամեն ծնողից ստանում է արյան խմբի մեկ գեն՝ A, B կամ O։ A-ն և B-ն երկուսն էլ դրսևորվում են, իսկ O-ն՝ միայն այն դեպքում, երբ ուրիշ գեն չկա։ Երկու Գրիգորյաններն էլ O խումբ ունեն։", "Ребёнок получает от каждого родителя один ген группы крови: A, B или O. A и B проявляются оба, а O — только если нет других. У обоих Григорянов группа O."),
        q: { prompt: t("Which group can the Grigoryans' child have?", "Ո՞ր խումբը կարող է ունենալ Գրիգորյանների երեխան։", "Какая группа может быть у ребёнка Григорянов?"), options: [t("Only O", "Միայն O", "Только O"), t("O or A", "O կամ A", "O или A"), t("Any group", "Ցանկացած խումբ", "Любая")], answer: 0 },
        hint: t("Someone with group O carries two O genes and has nothing else to pass on.", "O խումբ ունեցողը երկու O գեն ունի և ուրիշ բան փոխանցել չի կարող։", "У человека с группой O два гена O, и другого он передать не может."),
        clue: t("The Grigoryans' child has group O.", "Գրիգորյանների երեխայի խումբը O է։", "У ребёнка Григорянов группа O."),
      },
      {
        text: t("Mrs Petrosyan has group AB and Mr Petrosyan has group O.", "Տիկին Պետրոսյանի խումբը AB է, պարոն Պետրոսյանինը՝ O։", "У госпожи Петросян группа AB, у господина Петросяна — O."),
        q: { prompt: t("Which group can their child have?", "Ո՞ր խումբը կարող է ունենալ նրանց երեխան։", "Какая группа может быть у их ребёнка?"), options: [t("A or B", "A կամ B", "A или B"), t("AB or O", "AB կամ O", "AB или O"), t("Only AB", "Միայն AB", "Только AB")], answer: 0 },
        hint: t("The mother gives A or B, the father always gives O.", "Մայրը տալիս է A կամ B, հայրը՝ միշտ O։", "Мать передаёт A или B, отец — всегда O."),
        clue: t("The Petrosyans' child has group A or B, never O.", "Պետրոսյանների երեխայի խումբը A կամ B է, բայց ոչ O։", "У ребёнка Петросянов группа A или B, но не O."),
      },
      {
        text: t("A young nurse asks about her own family: she has group A with a hidden O gene, and her husband has group O.", "Երիտասարդ բուժքույրը հարցնում է իր ընտանիքի մասին․ ինքն ունի A խումբ՝ թաքնված O գենով, իսկ ամուսինը՝ O խումբ։", "Молодая медсестра спрашивает о своей семье: у неё группа A со скрытым геном O, а у мужа — группа O."),
        q: { kind: "number", prompt: t("What is the chance, in %, that their child has group O?", "Քանի՞ տոկոս է հավանականությունը, որ նրանց երեխան O խումբ կունենա։", "Какова вероятность в %, что у их ребёнка будет группа O?"), answer: 50, unit: t("%", "%", "%") },
        hint: t("The mother passes on A or O equally often.", "Մայրը հավասար հավանականությամբ փոխանցում է A կամ O։", "Мать одинаково часто передаёт A или O."),
        clue: t("A gene can stay hidden and show itself in a child. But a parent with AB has no hidden O.", "Գենը կարող է թաքնված մնալ և դրսևորվել երեխայի մոտ։ Բայց AB խմբով ծնողը թաքնված O չունի։", "Ген может быть скрыт и проявиться у ребёнка. Но у родителя с AB скрытого O нет."),
      },
      {
        text: t("The baby by the window has group O, the baby by the door has group A.", "Պատուհանի մոտի երեխայի խումբը O է, դռան մոտինը՝ A։", "У малыша у окна группа O, у малыша у двери — группа A."),
        q: { prompt: t("Whose child is by the window?", "Ո՞ւմ երեխան է պատուհանի մոտ։", "Чей ребёнок у окна?"), options: [t("The Grigoryans'", "Գրիգորյանների", "Григорянов"), t("The Petrosyans'", "Պետրոսյանների", "Петросянов"), t("It cannot be told", "Հնարավոր չէ ասել", "Определить нельзя")], answer: 0 },
        hint: t("Who can have a child with group O?", "Ո՞վ կարող է O խմբով երեխա ունենալ։", "У кого может быть ребёнок с группой O?"),
        clue: t("The baby by the window is the Grigoryans', the baby by the door is the Petrosyans'.", "Պատուհանի մոտ Գրիգորյանների երեխան է, դռան մոտ՝ Պետրոսյանների։", "У окна малыш Григорянов, у двери — Петросянов."),
      },
    ],
    ending: t("A few days later the DNA test confirms your answer. Blood groups can show who is not a parent, but alone they cannot prove who is, and very rare exceptions exist. That is why doctors always check again.", "Մի քանի օր անց ԴՆԹ-ի ստուգումը հաստատում է պատասխանդ։ Արյան խմբերը կարող են ցույց տալ, թե ով ծնող չէ, բայց միայն դրանցով չի կարելի ապացուցել, թե ով է ծնողը, ու շատ հազվադեպ բացառություններ էլ կան։ Դրա համար էլ բժիշկները միշտ նորից են ստուգում։", "Через несколько дней анализ ДНК подтверждает твой ответ. Группы крови могут показать, кто не родитель, но сами по себе не доказывают, кто родитель, и бывают очень редкие исключения. Поэтому врачи всегда перепроверяют."),
  },
];
export const mysteryById = (id: string) => MYSTERIES.find((m) => m.id === id) ?? null;
