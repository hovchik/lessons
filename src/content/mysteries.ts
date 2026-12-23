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
];
export const mysteryById = (id: string) => MYSTERIES.find((m) => m.id === id) ?? null;
