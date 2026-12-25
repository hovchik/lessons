import type { Mystery } from "../mysteries";
import { t } from "../types";

export const MIDDLE: Mystery[] = [
  {
    id: "violin", emoji: "🎻", grades: "5–7",
    title: t("The violin on the night train", "Ջութակը գիշերային գնացքում", "Скрипка в ночном поезде"),
    intro: t("The violinist Hrant is travelling to a concert by night train. After the first stop his violin is no longer on the shelf. Three people could have taken it: Ruben the ticket inspector, Levon the viola player and Gayane the carriage attendant.", "Ջութակահար Հրանտը գիշերային գնացքով մեկնում է համերգի։ Առաջին կանգառից հետո նրա ջութակն այլևս դարակում չէ։ Այն կարող էին վերցնել երեքը՝ տոմսերի վերահսկիչ Ռուբենը, ալտահար Լևոնը և վագոնի ուղեկցորդուհի Գայանեն։", "Скрипач Грант едет на концерт ночным поездом. После первой остановки его скрипки на полке уже нет. Взять её могли трое: контролёр Рубен, альтист Левон и проводница Гаяне."),
    steps: [
      {
        text: t("The train left at 22:00, and the violin was still on the shelf. Hrant fell asleep and woke up when the train stopped for the first time. It had covered 90 km at an average speed of 60 km/h.", "Գնացքը շարժվեց 22:00-ին, և ջութակը դեռ դարակում էր։ Հրանտը քնեց և արթնացավ, երբ գնացքն առաջին անգամ կանգնեց։ Այն անցել էր 90 կմ՝ միջինը 60 կմ/ժ արագությամբ։", "Поезд отправился в 22:00, и скрипка ещё лежала на полке. Грант уснул и проснулся, когда поезд впервые остановился. Он прошёл 90 км со средней скоростью 60 км/ч."),
        q: { kind: "number", prompt: t("For how many minutes did the train travel before the stop?", "Քանի՞ րոպե էր ընթացել գնացքը մինչև կանգառը։", "Сколько минут поезд ехал до остановки?"), answer: 90, unit: t("min", "րոպե", "мин") },
        hint: t("60 km/h means one kilometre a minute.", "60 կմ/ժ նշանակում է րոպեում մեկ կիլոմետր։", "60 км/ч — это один километр в минуту."),
        clue: t("The violin was taken between 22:00 and 23:30, while the train was moving. It must still be on the train!", "Ջութակը վերցրել են 22:00-ի և 23:30-ի միջև, երբ գնացքն ընթացքի մեջ էր։ Ուրեմն այն դեռ գնացքում է։", "Скрипку взяли между 22:00 и 23:30, пока поезд ехал. Значит, она всё ещё в поезде!"),
      },
      {
        text: t("A passenger whispers: “At 22:40 I heard Levon playing in his compartment in carriage 5. Surely on the stolen violin! The lowest open string sounded: it was the note C.” The open strings of a violin, from the lowest: G, D, A, E. Those of a viola: C, G, D, A.", "Ուղևորներից մեկը շշնջում է․ «22:40-ին լսեցի, թե ինչպես էր Լևոնը նվագում 5-րդ վագոնի իր խցիկում։ Անշուշտ՝ գողացած ջութակով։ Հնչեց ամենացածր բաց լարը․ դա դո էր»։ Ջութակի բաց լարերը՝ ցածրից բարձր՝ սոլ, ռե, լյա, մի։ Ալտինը՝ դո, սոլ, ռե, լյա։", "Пассажир шепчет: «В 22:40 я слышал, как Левон играл в своём купе в вагоне 5. Наверняка на краденой скрипке! Прозвучала самая низкая открытая струна, это была нота до». Открытые струны скрипки от низкой к высокой: соль, ре, ля, ми. Струны альта: до, соль, ре, ля."),
        q: { prompt: t("What was Levon playing at 22:40?", "Ի՞նչ էր նվագում Լևոնը 22:40-ին։", "На чём играл Левон в 22:40?"), options: [t("Hrant's violin", "Հրանտի ջութակը", "На скрипке Гранта"), t("His own viola", "Իր ալտը", "На своём альте"), t("Either one: they have the same strings", "Հնարավոր չէ ասել․ լարերը նույնն են", "Не определить: струны у них одинаковые")], answer: 1 },
        hint: t("Which instrument has an open C string?", "Ո՞ր գործիքը դո լար ունի։", "У какого инструмента есть струна до?"),
        clue: t("At 22:40 Levon was in carriage 5 and played his own viola.", "22:40-ին Լևոնը 5-րդ վագոնում էր և իր ալտն էր նվագում։", "В 22:40 Левон был в вагоне 5 и играл на своём альте."),
      },
      {
        text: t("Under Hrant's pillow you find a tag: “Your violin is safe, in a luggage locker in carriage 2. The locker number is divisible by 2, by 3 and by 5.” The lockers are numbered from 1 to 50.", "Հրանտի բարձի տակ պիտակ ես գտնում․ «Ջութակդ ապահով տեղում է՝ 2-րդ վագոնի պահարաններից մեկում։ Պահարանի համարը բաժանվում է 2-ի, 3-ի և 5-ի»։ Պահարանները համարակալված են 1-ից 50։", "Под подушкой Гранта ты находишь бирку: «Ваша скрипка в безопасности, в шкафчике вагона 2. Номер шкафчика делится на 2, на 3 и на 5». Шкафчики пронумерованы от 1 до 50."),
        q: { kind: "number", prompt: t("What is the number of the locker?", "Ո՞րն է պահարանի համարը։", "Какой номер у шкафчика?"), answer: 30 },
        hint: t("Divisible by 2 and by 5 means that it ends in 0. Then try 3.", "Եթե բաժանվում է 2-ի և 5-ի, վերջանում է 0-ով։ Հետո ստուգի՛ր 3-ը։", "Делится на 2 и на 5 — значит, оканчивается на 0. Потом проверь 3."),
        clue: t("The violin is in locker 30 in carriage 2. Its lock remembers: it was closed at 22:40.", "Ջութակը 2-րդ վագոնի 30-րդ պահարանում է։ Կողպեքը հիշում է՝ այն փակվել է 22:40-ին։", "Скрипка в шкафчике 30 в вагоне 2. Замок помнит: его закрыли в 22:40."),
      },
      {
        text: t("Ruben began to check tickets in carriage 1 at 22:10 and walked through the train without a break. Each carriage took him exactly 5 minutes.", "Ռուբենը տոմսերն սկսել է ստուգել 22:10-ին՝ 1-ին վագոնից, և առանց ընդմիջման անցել է ամբողջ գնացքով։ Ամեն վագոնին ճիշտ 5 րոպե է ծախսել։", "Рубен начал проверять билеты в 22:10 с вагона 1 и шёл по поезду без перерыва. На каждый вагон уходило ровно 5 минут."),
        q: { prompt: t("Which carriage did Ruben enter at 22:40?", "Ո՞ր վագոն մտավ Ռուբենը 22:40-ին։", "В какой вагон Рубен вошёл в 22:40?"), options: [t("Carriage 2", "2-րդ", "В вагон 2"), t("Carriage 5", "5-րդ", "В вагон 5"), t("Carriage 6", "6-րդ", "В вагон 6"), t("Carriage 7", "7-րդ", "В вагон 7")], answer: 3 },
        hint: t("30 minutes had passed. How many carriages had he finished?", "Անցել էր 30 րոպե։ Քանի՞ վագոն էր արդեն ավարտել։", "Прошло 30 минут. Сколько вагонов он уже закончил?"),
        clue: t("By 22:40 Ruben had finished 6 carriages and was entering carriage 7, far from carriage 2.", "22:40-ին Ռուբենն ավարտել էր 6 վագոն և մտնում էր 7-րդը՝ 2-րդ վագոնից հեռու։", "К 22:40 Рубен закончил 6 вагонов и входил в вагон 7, далеко от вагона 2."),
      },
      {
        text: t("Hrant's concert is in the morning. Whom will you ask for the key?", "Հրանտի համերգն առավոտյան է։ Ումի՞ց կխնդրես բանալին։", "Концерт Гранта утром. У кого ты попросишь ключ?"),
        q: { prompt: t("Who moved the violin?", "Ո՞վ է տեղափոխել ջութակը։", "Кто перенёс скрипку?"), options: [t("Levon", "Լևոնը", "Левон"), t("Gayane", "Գայանեն", "Гаяне"), t("Ruben", "Ռուբենը", "Рубен")], answer: 1 },
        hint: t("Who could have been in carriage 2 at 22:40?", "Ո՞վ կարող էր 22:40-ին 2-րդ վագոնում լինել։", "Кто мог быть в вагоне 2 в 22:40?"),
        clue: t("It was Gayane.", "Դա Գայանեն էր։", "Это была Гаяне."),
      },
    ],
    ending: t("Gayane brings the key and smiles: she loves riddles. The shelf was right above a hot radiator, and hot dry air can crack thin wood. She did not want to wake the tired musician, so she left a tag, and it slipped under the pillow. In the morning the violin sings, and you sit in the front row. Before you call somebody a thief, ask why they did it.", "Գայանեն բերում է բանալին ու ժպտում․ նա հանելուկներ շատ է սիրում։ Դարակը տաք ջեռուցիչի ուղիղ վերևում էր, իսկ տաք ու չոր օդից բարակ փայտը կարող է ճաքել։ Նա չէր ուզել արթնացնել հոգնած երաժշտին և պիտակ էր թողել, որը սահել էր բարձի տակ։ Առավոտյան ջութակը երգում է, իսկ առաջին շարքում նստած ես դու։ Մինչև մեկին գող անվանելը հարցրո՛ւ, թե ինչու է նա այդպես վարվել։", "Гаяне приносит ключ и улыбается: она любит загадки. Полка была прямо над горячей батареей, а от сухого горячего воздуха тонкое дерево может треснуть. Она не хотела будить усталого музыканта и оставила бирку, а та соскользнула под подушку. Утром скрипка поёт, а в первом ряду сидишь ты. Прежде чем назвать кого-то вором, спроси, почему он так поступил."),
  },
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
    id: "dig", emoji: "🏺", grades: "6–8",
    title: t("The pit that appeared overnight", "Մեկ գիշերում հայտնված փոսը", "Яма, которая появилась за ночь"),
    intro: t("Archaeologists are digging an ancient settlement in the Ararat plain. In the morning there is a new pit in the trench, and the large clay jar found the day before is gone. A badger lives nearby, a treasure hunter has been seen in the village, and two students, Narine and Artak, were the last to leave the site.", "Հնագետներն Արարատյան դաշտում հին բնակավայր են պեղում։ Առավոտյան պեղավայրում նոր փոս կա, իսկ նախորդ օրը գտնված կավե մեծ կարասն անհետացել է։ Մոտակայքում գորշուկ է ապրում, գյուղում գանձ որոնող են տեսել, իսկ պեղավայրից վերջինը հեռացել էին երկու ուսանող՝ Նարինեն և Արտակը։", "Археологи раскапывают древнее поселение в Араратской долине. Утром в раскопе новая яма, а большой глиняный кувшин, найденный накануне, исчез. Рядом живёт барсук, в деревне видели кладоискателя, а последними с раскопа ушли двое студентов — Нарине и Артак."),
    steps: [
      {
        text: t("The wall of the trench shows layers, like the pages of a book. New soil settles on top of old soil, so whatever lies deeper is usually older.", "Պեղավայրի պատին շերտեր են երևում՝ ինչպես գրքի էջեր։ Նոր հողը նստում է հնի վրա, ուստի որքան խորն է գտածոն, այնքան սովորաբար հին է։", "На стенке раскопа видны слои, как страницы книги. Новая земля ложится поверх старой, поэтому чем глубже находка, тем она обычно старше."),
        q: { kind: "order", prompt: t("Put the finds in order, from the deepest to the one nearest the surface", "Գտածոները դասավորի՛ր ամենախորից մինչև մակերևույթին ամենամոտը", "Расставь находки от самой глубокой к самой близкой к поверхности"), items: [t("A Stone Age obsidian knife", "Քարե դարի վանակատե դանակ", "Обсидиановый нож каменного века"), t("A Bronze Age bracelet", "Բրոնզի դարի ապարանջան", "Браслет бронзового века"), t("An Iron Age arrowhead", "Երկաթի դարի նետասլաք", "Наконечник стрелы железного века"), t("A bottle cap from last year", "Անցյալ տարվա շշի կափարիչ", "Прошлогодняя крышка от бутылки")] },
        hint: t("The ages are named after the material of the tools: first stone, then an alloy of copper, then a harder metal.", "Դարերն անվանվել են գործիքների նյութի անունով․ սկզբում քար, հետո պղնձի համաձուլվածք, հետո ավելի ամուր մետաղ։", "Века названы по материалу орудий: сначала камень, потом сплав меди, потом более твёрдый металл."),
        clue: t("The layers lie in the right order: only the pit disturbs them.", "Շերտերը ճիշտ հերթականությամբ են․ դրանք խախտված են միայն փոսի տեղում։", "Слои лежат в правильном порядке, их нарушает только яма."),
      },
      {
        text: t("The pit cuts through every layer, from the top one down to the oldest. “Perhaps ancient people dug it,” someone says. Its walls are straight, with clean marks of a trowel.", "Փոսը կտրում-անցնում է բոլոր շերտերով՝ վերևինից մինչև ամենահինը։ «Գուցե այն հնադարյա՞ն մարդիկ են փորել», — ասում է մեկը։ Փոսի պատերն ուղիղ են, վրան բահիկի պարզ հետքեր կան։", "Яма прорезает все слои, от верхнего до самого древнего. «Может, её вырыли древние люди?» — говорит кто-то. Стенки ямы ровные, на них чёткие следы лопатки."),
        q: { prompt: t("How old is the pit?", "Որքա՞ն հին է փոսը։", "Какого возраста яма?"), options: [t("As old as the deepest layer it reaches", "Նույնքան, որքան իր հասած ամենախոր շերտը", "Такого же, как самый глубокий слой, до которого она доходит"), t("Older than all the layers", "Բոլոր շերտերից հին է", "Старше всех слоёв"), t("Younger than every layer it cuts", "Ավելի նոր է, քան իր կտրած բոլոր շերտերը", "Моложе всех слоёв, которые она прорезает")], answer: 2 },
        hint: t("Can you cut a cake before it has been baked?", "Կարո՞ղ ես տորթը կտրել, քանի դեռ այն թխված չէ։", "Можно ли разрезать торт до того, как его испекли?"),
        clue: t("The pit is new, and people dug it with trowels. A badger leaves no trowel marks.", "Փոսը նոր է, և այն մարդիկ են փորել բահիկով։ Գորշուկը բահիկի հետք չի թողնում։", "Яма новая, и рыли её люди лопатками. Барсук следов лопатки не оставляет."),
      },
      {
        text: t("The pit is 1 m long, 0.5 m wide and 0.4 m deep. One cubic metre of this soil weighs 1500 kg.", "Փոսի երկարությունը 1 մ է, լայնությունը՝ 0,5 մ, խորությունը՝ 0,4 մ։ Այս հողի մեկ խորանարդ մետրը կշռում է 1500 կգ։", "Длина ямы 1 м, ширина 0,5 м, глубина 0,4 м. Один кубометр этой земли весит 1500 кг."),
        q: { kind: "number", prompt: t("How many kilograms of soil were dug out?", "Քանի՞ կիլոգրամ հող է հանվել։", "Сколько килограммов земли вынули?"), answer: 300, unit: t("kg", "կգ", "кг") },
        hint: t("The volume is 1 · 0.5 · 0.4 = 0.2 m³.", "Ծավալը 1 · 0,5 · 0,4 = 0,2 մ³ է։", "Объём равен 1 · 0,5 · 0,4 = 0,2 м³."),
        clue: t("300 kg of soil were dug out and sifted through a fine sieve.", "Հանվել է 300 կգ հող և անցկացվել մանր մաղով։", "Вынули 300 кг земли и просеяли её через мелкое сито."),
      },
      {
        text: t("Such careful work goes at 150 kg an hour for one person. The guard was away for only one hour, from 20:00 to 21:00. Before and after that nobody was digging.", "Այդքան զգույշ աշխատելիս մեկ մարդը ժամում 150 կգ հող է մշակում։ Պահակը բացակայել է միայն մեկ ժամ՝ 20:00-ից 21:00։ Դրանից առաջ և հետո ոչ ոք չի փորել։", "При такой аккуратной работе один человек обрабатывает 150 кг в час. Сторожа не было только один час, с 20:00 до 21:00. До и после этого никто не копал."),
        q: { kind: "number", prompt: t("At least how many people were digging?", "Առնվազն քանի՞ հոգի է փորել։", "Сколько человек копали, самое меньшее?"), answer: 2 },
        hint: t("300 kg had to be done in a single hour.", "300 կգ-ը պետք է հասցնել մեկ ժամում։", "300 кг нужно было успеть за один час."),
        clue: t("At least two people were digging. The road camera shows that the treasure hunter came alone and nobody met him.", "Փորել է առնվազն երկու հոգի։ Ճանապարհի տեսախցիկը ցույց է տալիս, որ գանձ որոնողը եկել է մենակ և ոչ ոքի հետ չի հանդիպել։", "Копали хотя бы двое. Дорожная камера показывает, что кладоискатель приехал один и ни с кем не встречался."),
      },
      {
        text: t("Dark clouds hang over Mount Ararat. The first heavy drops are falling.", "Արարատի գլխին մութ ամպեր են կուտակվել։ Թափվում են առաջին խոշոր կաթիլները։", "Над Араратом висят тёмные тучи. Падают первые крупные капли."),
        q: { prompt: t("Who dug up the jar?", "Ո՞վ է հանել կարասը։", "Кто выкопал кувшин?"), options: [t("The two students", "Երկու ուսանողները", "Двое студентов"), t("The treasure hunter", "Գանձ որոնողը", "Кладоискатель"), t("The badger", "Գորշուկը", "Барсук"), t("People of the Bronze Age", "Բրոնզի դարի մարդիկ", "Люди бронзового века")], answer: 0 },
        hint: t("They work carefully, with trowels, and there are at least two of them.", "Նրանք զգույշ են աշխատում, բահիկներով, և առնվազն երկուսն են։", "Они работают аккуратно, лопатками, и их не меньше двух."),
        clue: t("It was Narine and Artak.", "Դրանք Նարինեն և Արտակն էին։", "Это были Нарине и Артак."),
      },
    ],
    ending: t("Narine and Artak had heard a storm warning in the evening. Water would have broken the ancient jar, so they measured everything, photographed it and carried the jar to the store. An hour later the trench is a pool. The professor thanks them and adds: “Next time call me, even at midnight.” For an archaeologist a find without a record is only half a find.", "Նարինեն և Արտակը երեկոյան փոթորկի նախազգուշացում էին լսել։ Ջուրը կփչացներ հնագույն կարասը, և նրանք ամեն ինչ չափել էին, լուսանկարել և կարասը տարել պահեստ։ Մեկ ժամ անց պեղավայրը լճակ է դառնում։ Պրոֆեսորը շնորհակալություն է հայտնում և ավելացնում․ «Հաջորդ անգամ զանգահարե՛ք ինձ, թեկուզ կեսգիշերին»։ Հնագետի համար առանց գրառումների գտածոն միայն կես գտածո է։", "Вечером Нарине и Артак услышали предупреждение о буре. Вода погубила бы древний кувшин, поэтому они всё измерили, сфотографировали и отнесли его на склад. Через час раскоп превращается в пруд. Профессор благодарит их и добавляет: «В следующий раз звоните мне, хоть в полночь». Для археолога находка без записей — только половина находки."),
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
    id: "ship", emoji: "🚢", grades: "7–9",
    title: t("The ship that grew heavier", "Նավը, որ ծանրացավ", "Корабль, который потяжелел"),
    intro: t("A cargo ship crosses the Atlantic and sails up the river Elbe to Hamburg. In the port the captain sees that the ship lies deeper in the water than it did at sea. Has somebody hidden secret cargo? Is there a leak? At night the sailor Peter was seen carrying a box on board.", "Բեռնատար նավը կտրում է Ատլանտյան օվկիանոսը և Էլբա գետով հասնում Համբուրգ։ Նավահանգստում նավապետը տեսնում է, որ նավն ավելի խորն է նստել ջրի մեջ, քան ծովում։ Մեկը գաղտնի բե՞ռ է թաքցրել։ Թե՞ նավը ջուր է առնում։ Գիշերը տեսել են, թե ինչպես է նավաստի Պետերը արկղ բարձրացնում նավ։", "Грузовой корабль пересекает Атлантику и по реке Эльбе приходит в Гамбург. В порту капитан видит, что корабль сидит в воде глубже, чем в море. Кто-то спрятал тайный груз? Или в корпусе течь? Ночью видели, как матрос Петер нёс на борт ящик."),
    steps: [
      {
        text: t("You begin with the water. One litre from the Dead Sea weighs about 1240 g, one litre from the Atlantic about 1025 g and one litre of river water about 1000 g. The denser the water, the more strongly it holds a ship up.", "Սկսում ես ջրից։ Մեռյալ ծովի մեկ լիտր ջուրը կշռում է մոտ 1240 գ, Ատլանտյան օվկիանոսինը՝ մոտ 1025 գ, գետինը՝ մոտ 1000 գ։ Որքան խիտ է ջուրը, այնքան ավելի լավ է պահում նավը։", "Ты начинаешь с воды. Литр воды Мёртвого моря весит около 1240 г, литр из Атлантики — около 1025 г, литр речной воды — около 1000 г. Чем плотнее вода, тем лучше она держит корабль."),
        q: { kind: "order", prompt: t("Where does the same ship float highest? Put the places in order, from the highest to the deepest", "Որտե՞ղ է նույն նավն ամենաքիչն ընկղմվում։ Դասավորի՛ր ամենաքիչից մինչև ամենաշատը", "Где один и тот же корабль погружается меньше всего? Расставь от самого малого погружения к самому большому"), items: [t("In the Dead Sea", "Մեռյալ ծովում", "В Мёртвом море"), t("In the Atlantic", "Ատլանտյան օվկիանոսում", "В Атлантике"), t("In a river", "Գետում", "В реке")] },
        hint: t("In the Dead Sea people can lie on the water and read a newspaper.", "Մեռյալ ծովում մարդիկ կարող են պառկել ջրի վրա և թերթ կարդալ։", "В Мёртвом море можно лежать на воде и читать газету."),
        clue: t("Every ship sinks a little deeper in a river than at sea.", "Ամեն նավ գետում մի փոքր ավելի խորն է նստում, քան ծովում։", "Любой корабль в реке сидит немного глубже, чем в море."),
      },
      {
        text: t("But is that enough to explain what the captain saw? A floating ship pushes aside water that weighs as much as the ship itself. Its mass is 4100 t, and 1 m³ of sea water has a mass of 1.025 t.", "Բայց արդյոք դա բավակա՞ն է՝ բացատրելու համար նավապետի տեսածը։ Լողացող նավը դուրս է մղում այնքան ջուր, որի զանգվածը հավասար է իր զանգվածին։ Նավի զանգվածը 4100 տ է, իսկ 1 մ³ ծովի ջրինը՝ 1,025 տ։", "Но хватает ли этого, чтобы объяснить увиденное? Плавающий корабль вытесняет столько воды, сколько весит сам. Его масса 4100 т, а масса 1 м³ морской воды — 1,025 т."),
        q: { kind: "number", prompt: t("How many cubic metres of sea water did the ship push aside?", "Քանի՞ խորանարդ մետր ծովի ջուր էր դուրս մղում նավը։", "Сколько кубометров морской воды вытеснял корабль?"), answer: 4000, unit: t("m³", "մ³", "м³") },
        hint: t("Volume is mass divided by density: 4100 ÷ 1.025.", "Ծավալը զանգվածն է՝ բաժանած խտության վրա՝ 4100 ։ 1,025։", "Объём — это масса, делённая на плотность: 4100 : 1,025."),
        clue: t("At sea 4000 m³ of the ship were under water. In the river, where 1 m³ has a mass of 1 t, it must be 4100 m³.", "Ծովում նավի 4000 մ³-ն էր ջրի տակ։ Գետում, որտեղ 1 մ³-ի զանգվածը 1 տ է, պետք է լինի 4100 մ³։", "В море под водой было 4000 м³ корабля. В реке, где масса 1 м³ равна 1 т, должно быть 4100 м³."),
      },
      {
        text: t("So 100 m³ more go under water. At the waterline the ship has an area of 1000 m² and almost vertical sides.", "Ուրեմն ջրի տակ է անցնում ևս 100 մ³։ Ջրագծի մոտ նավի մակերեսը 1000 մ² է, իսկ կողերը գրեթե ուղղաձիգ են։", "Значит, под воду уходит ещё 100 м³. Площадь корабля по ватерлинии 1000 м², а борта почти отвесные."),
        q: { kind: "number", prompt: t("By how many centimetres does the ship sink deeper?", "Քանի՞ սանտիմետրով է նավն ավելի խորը նստում։", "На сколько сантиметров корабль осядет глубже?"), answer: 10, unit: t("cm", "սմ", "см") },
        hint: t("Divide the extra volume by the area. The answer comes out in metres.", "Լրացուցիչ ծավալը բաժանի՛ր մակերեսի վրա։ Պատասխանը կստացվի մետրերով։", "Раздели лишний объём на площадь. Ответ получится в метрах."),
        clue: t("River water alone makes the ship sink by 10 cm. The captain measured exactly 10 cm.", "Միայն գետի ջրի պատճառով նավը պետք է իջնի 10 սմ-ով։ Նավապետը չափել է ճիշտ 10 սմ։", "Из-за одной только речной воды корабль оседает на 10 см. Капитан намерил ровно 10 см."),
      },
      {
        text: t("“And what about a secret cargo?” the captain insists. The hold is dry, and Peter carried only one box, in his own hands.", "«Իսկ գաղտնի բե՞ռը», — պնդում է նավապետը։ Նավամբարը չոր է, իսկ Պետերը միայն մեկ արկղ է տարել՝ իր ձեռքերով։", "«А как же тайный груз?» — настаивает капитан. В трюме сухо, а Петер нёс всего один ящик, в руках."),
        q: { prompt: t("How much cargo would push the ship 10 cm deeper in the river?", "Որքա՞ն բեռ է պետք, որ նավը գետում 10 սմ-ով ավելի խորը նստի։", "Сколько груза нужно, чтобы корабль осел в реке на 10 см?"), options: [t("About 100 kg", "Մոտ 100 կգ", "Около 100 кг"), t("About 1 t", "Մոտ 1 տ", "Около 1 т"), t("About 10 t", "Մոտ 10 տ", "Около 10 т"), t("About 100 t", "Մոտ 100 տ", "Около 100 т")], answer: 3 },
        hint: t("The cargo has to push aside 100 m³ of river water.", "Բեռը պետք է դուրս մղի 100 մ³ գետի ջուր։", "Груз должен вытеснить 100 м³ речной воды."),
        clue: t("It would take 100 tonnes: about five loaded lorries. Nobody carries that in his hands.", "Պետք կլիներ 100 տոննա՝ մոտ հինգ բեռնված բեռնատար։ Դա ոչ ոք ձեռքով չի տանի։", "Понадобилось бы 100 тонн — примерно пять гружёных грузовиков. В руках столько не унести."),
      },
      {
        text: t("The captain asks for your report.", "Նավապետը սպասում է քո զեկույցին։", "Капитан ждёт твоего доклада."),
        q: { prompt: t("Why does the ship lie deeper?", "Ինչո՞ւ է նավն ավելի խորը նստել։", "Почему корабль сидит глубже?"), options: [t("Peter hid a secret cargo", "Պետերը գաղտնի բեռ է թաքցրել", "Петер спрятал тайный груз"), t("It moved from salt water into fresh water", "Այն աղի ջրից մտել է քաղցրահամ ջուր", "Он перешёл из солёной воды в пресную"), t("There is a leak", "Նավը ջուր է առնում", "В корпусе течь")], answer: 1 },
        hint: t("One cause explains all 10 cm, and nothing is left over for the others.", "Մի պատճառը բացատրում է ամբողջ 10 սմ-ը, և մյուսներին ոչինչ չի մնում։", "Одна причина объясняет все 10 см, и на долю других ничего не остаётся."),
        clue: t("The fresh water of the river is the cause.", "Պատճառը գետի քաղցրահամ ջուրն է։", "Причина — пресная вода реки."),
      },
    ],
    ending: t("On the ship's side you find special lines with letters: F for fresh water, S for summer at sea, W for winter. Sailors have long known this secret! And Peter's box? In it was a cake: today is the captain's birthday. A suspicion weighs nothing until you have calculated it.", "Նավի կողին տառերով հատուկ գծեր ես գտնում՝ F՝ քաղցրահամ ջրի համար, S՝ ամառային ծովի, W՝ ձմեռային։ Ծովայինները վաղուց գիտեն այս գաղտնիքը։ Իսկ ի՞նչ կար Պետերի արկղում։ Տորթ․ այսօր նավապետի ծննդյան օրն է։ Կասկածը կշիռ չունի, քանի դեռ այն չես ստուգել հաշվարկով։", "На борту ты находишь особые линии с буквами: F — для пресной воды, S — для моря летом, W — зимой. Моряки давно знают этот секрет! А ящик Петера? В нём был торт: сегодня у капитана день рождения. Подозрение ничего не весит, пока его не проверили расчётом."),
  },
];
