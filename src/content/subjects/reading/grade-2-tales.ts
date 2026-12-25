import { lesson, match, order, q, t } from "../../types";

export const tales = [
  lesson(
    "masha-and-the-bear",
    ["Masha and the Bear — Russian folk tale", "Մաշան և արջը — ռուսական ժողովրդական հեքիաթ", "Маша и медведь — русская народная сказка"],
    {
      en: ["Follow a clever plan step by step", "Explain how Masha fooled the bear", "Read the bear's and Masha's words in different voices"],
      hy: ["Քայլ առ քայլ հետևել խելացի ծրագրին", "Բացատրել, թե ինչպես Մաշան խաբեց արջին", "Արջի և Մաշայի խոսքերը կարդալ տարբեր ձայներով"],
      ru: ["Шаг за шагом проследить за хитрым планом", "Объяснить, как Маша перехитрила медведя", "Прочитать слова медведя и Маши разными голосами"],
    },
    {
      en: `This is a Russian folk tale. It was passed on by word of mouth, so it has no single author. Here it is retold.

## The tale

Masha lived with her grandmother and grandfather. One day she went to the forest with her friends to pick mushrooms. Tree after tree, bush after bush, and she was lost.

She called and called. Nobody answered. Then she saw a little house, knocked, and went in. She did not know that a big bear lived there!

In the evening the bear came home and was very pleased.

"Now I will not let you go!" he said. "You will light the stove and cook my porridge. And if you run away, I will catch you!"

Masha cried a little. Then she began to think. She thought all day, and she thought of a plan.

"Bear," she said, "let me go to the village for one day. I will take some pies to Grandmother and Grandfather."

"No," said the bear. "You will get lost. Give me the pies. I will carry them myself."

That was just what Masha wanted! She baked pies and took a big, big basket.

"Look," she told the bear, "I will put the pies in here. Do not open the basket on the way and do not eat any! I will climb up a tall oak and watch you. Now go out and see if it is raining."

The bear went out, and Masha jumped into the basket and put the dish of pies on her head.

The bear came back, put the basket on his back and set off. He walked and walked, and he got tired.

"I will sit on a stump and eat a pie!"

"I see you, I see you!" called Masha from the basket. "Do not sit on the stump, do not eat the pie! Carry it to Grandmother, carry it to Grandfather!"

"What sharp eyes she has!" said the bear. "She sits so high and sees so far!" And he walked faster.

He came to the village and knocked at the gate. The dogs smelled a bear and ran out, barking. The bear was frightened, put the basket down and ran back to the forest without looking round.

Grandfather opened the basket. There sat Masha, alive and well!

## Words to know

- **by word of mouth** — told by people, not written down
- **porridge** — a warm dish of grain cooked in milk or water
- **stump** — what is left of a tree when it is cut down
- **to fool** — to trick somebody

## Think about it

- Why did Masha tell the bear that she would sit in a tall oak?
- Masha was small and the bear was strong. What did Masha have that the bear did not?`,
      hy: `Սա ռուսական ժողովրդական հեքիաթ է։ Այն բերանից բերան է անցել, դրա համար էլ մի հեղինակ չունի։ Այստեղ հեքիաթը վերապատմված է։

## Հեքիաթը

Մաշան ապրում էր տատիկի ու պապիկի հետ։ Մի օր ընկերուհիների հետ գնաց անտառ՝ սունկ հավաքելու։ Ծառից ծառ, թփից թուփ, ու մոլորվեց։

Կանչեց, կանչեց։ Ոչ ոք չպատասխանեց։ Հանկարծ մի տնակ տեսավ, թակեց ու ներս մտավ։ Չգիտեր, որ այնտեղ մի մեծ արջ է ապրում։

Երեկոյան արջը տուն եկավ ու շատ ուրախացավ։

— Հիմա քեզ բաց չեմ թողնի, — ասաց նա։ — Վառարանը կվառես, ինձ համար շիլա կեփես։ Իսկ թե փախչես, կբռնե՛մ։

Մաշան մի քիչ լաց եղավ։ Հետո սկսեց մտածել։ Ամբողջ օրը մտածեց ու հնարը գտավ։

— Ա՛րջ, — ասաց նա, — թող մի օրով գնամ գյուղ։ Տատիկիս ու պապիկիս կարկանդակ տանեմ։

— Չէ՛, — ասաց արջը, — կմոլորվես։ Տո՛ւր կարկանդակները, ես ինքս կտանեմ։

Մաշային հենց դա էլ պետք էր։ Նա կարկանդակներ թխեց ու մի մեծ-մեծ կողով վերցրեց։

— Տե՛ս, — ասաց արջին, — կարկանդակները դնում եմ այստեղ։ Ճանապարհին կողովը չբացե՛ս ու ոչ մի հատ չուտե՛ս։ Ես կբարձրանամ բարձր կաղնու վրա ու կնայեմ քեզ։ Դե, դո՛ւրս արի, տես՝ անձրև չի՞ գալիս։

Արջը դուրս եկավ, իսկ Մաշան թռավ կողովի մեջ ու կարկանդակների ամանը դրեց գլխին։

Արջը վերադարձավ, կողովը շալակեց ու ճանապարհ ընկավ։ Գնաց, գնաց ու հոգնեց։

— Նստեմ կոճղին, ուտեմ կարկանդակ։

— Տեսնո՜ւմ եմ, տեսնո՜ւմ եմ, — ձայն տվեց Մաշան կողովից։ — Մի՛ նստիր կոճղին, մի՛ կեր կարկանդակը։ Տա՛ր տատիկին, տա՛ր պապիկին։

— Ի՜նչ սուր աչքեր ունի, — ասաց արջը։ — Բա՛րձր է նստած, հեռո՛ւն է տեսնում։

Ու ավելի արագ քայլեց։

Հասավ գյուղ, թակեց դարպասը։ Շներն արջի հոտն առան ու հաչելով դուրս թռան։ Արջը վախեցավ, կողովը դրեց գետնին ու, առանց հետ նայելու, փախավ անտառ։

Պապիկը բացեց կողովը։ Իսկ այնտեղ Մաշան է նստած՝ ողջ-առողջ։

## Նոր բառեր

- **բերանից բերան** — մեկը մյուսին պատմելով, ոչ թե գրելով
- **շիլա** — կաթով կամ ջրով եփած հատիկեղենի տաք ուտելիք
- **կոճղ** — այն, ինչ մնում է կտրված ծառից
- **շալակել** — դնել մեջքին ու տանել

## Մտածի՛ր

- Ինչո՞ւ Մաշան արջին ասաց, թե նստելու է բարձր կաղնու վրա։
- Մաշան փոքր էր, արջը՝ ուժեղ։ Ի՞նչ ուներ Մաշան, որ արջը չուներ։`,
      ru: `Это русская народная сказка. Её передавали из уст в уста, поэтому одного автора у неё нет. Здесь она в пересказе.

## Сказка

Жила Маша с бабушкой и дедушкой. Однажды пошла она с подружками в лес по грибы. Деревце за деревце, кустик за кустик, и заблудилась.

Звала она, звала. Никто не отвечает. Вдруг видит: стоит избушка. Постучала Маша и вошла. Не знала она, что живёт там большой медведь!

Вечером медведь вернулся и очень обрадовался.

— Теперь не отпущу тебя! — говорит. — Будешь печку топить, кашу мне варить. А убежишь — поймаю!

Поплакала Маша немножко. А потом стала думать. Думала целый день и придумала.

— Медведь, — говорит, — отпусти меня в деревню на денёк. Я бабушке да дедушке пирожков отнесу.

— Нет, — отвечает медведь, — ты заблудишься. Давай пирожки, я сам отнесу.

А Маше только того и надо! Напекла она пирожков, взяла большой-пребольшой короб.

— Смотри, — говорит медведю, — сюда я положу пирожки. В дороге короб не открывай и ни одного не ешь! Я влезу на высокий дуб и буду за тобой следить. А теперь выйди, посмотри, нет ли дождя.

Вышел медведь, а Маша прыг в короб и блюдо с пирожками на голову поставила.

Вернулся медведь, взвалил короб на спину и пошёл. Шёл, шёл и устал.

— Сяду на пенёк, съем пирожок!

— Вижу, вижу! — кричит Маша из короба. — Не садись на пенёк, не ешь пирожок! Неси бабушке, неси дедушке!

— Ишь какая глазастая! — говорит медведь. — Высоко сидит, далеко глядит!

И пошёл быстрее.

Пришёл в деревню, постучал в ворота. Собаки почуяли медведя, выскочили, залаяли. Испугался медведь, поставил короб на землю и пустился в лес без оглядки.

Открыл дедушка короб. А там Маша сидит, живая и здоровая!

## Новые слова

- **из уст в уста** — рассказывая друг другу, а не записывая
- **короб** — большая корзина с крышкой
- **пенёк** — то, что осталось от срубленного дерева
- **без оглядки** — очень быстро, не глядя назад

## Подумай

- Зачем Маша сказала медведю, что будет сидеть на высоком дубе?
- Маша была маленькая, а медведь сильный. Что было у Маши, чего не было у медведя?`,
    },
    [
      q(
        t("In the folk tale 'Masha and the Bear', why does Masha ask to take pies to her grandparents?", "«Մաշան և արջը» հեքիաթում ինչո՞ւ է Մաշան խնդրում, որ կարկանդակ տանի տատիկին ու պապիկին։", "Зачем в сказке «Маша и медведь» Маша просится отнести пирожки бабушке и дедушке?"),
        [t("The bear does not like pies", "Արջը կարկանդակ չի սիրում", "Медведь не любит пирожки"), t("It is part of her plan to get home", "Դա տուն հասնելու իր ծրագրի մասն է", "Это часть её плана, как попасть домой"), t("Her grandmother asked for them", "Տատիկն էր խնդրել", "Её попросила бабушка")],
        1,
        t("She hides in the basket, and the bear himself carries her home.", "Նա թաքնվում է կողովում, և արջն ինքն է նրան տուն տանում։", "Она прячется в коробе, и медведь сам несёт её домой."),
      ),
      q(
        t("In 'Masha and the Bear', why does the bear believe that Masha can see him?", "«Մաշան և արջը» հեքիաթում ինչո՞ւ է արջը հավատում, որ Մաշան իրեն տեսնում է։", "Почему медведь в сказке «Маша и медведь» верит, что Маша его видит?"),
        [t("She said she would watch from a tall oak, and he hears her voice", "Նա ասել էր, որ կնայի բարձր կաղնուց, և արջը լսում է նրա ձայնը", "Она сказала, что будет следить с высокого дуба, и он слышит её голос"), t("He sees her on the road", "Նրան տեսնում է ճանապարհին", "Он видит её на дороге"), t("The dogs tell him", "Շներն են ասում", "Ему говорят собаки")],
        0,
        t("He does not guess that the voice comes from his own back.", "Նա գլխի չի ընկնում, որ ձայնն իր մեջքից է գալիս։", "Он не догадывается, что голос идёт из-за его спины."),
      ),
      q(
        t("What helps Masha win in 'Masha and the Bear'?", "Ի՞նչն է օգնում Մաշային հաղթել «Մաշան և արջը» հեքիաթում։", "Что помогает Маше победить в сказке «Маша и медведь»?"),
        [t("Great strength", "Մեծ ուժը", "Большая сила"), t("A magic ring", "Կախարդական մատանին", "Волшебное кольцо"), t("Her clever head and calm", "Խելքն ու սառնասրտությունը", "Ум и спокойствие")],
        2,
        t("She stops crying, thinks and makes a plan.", "Նա դադարում է լաց լինել, մտածում է ու ծրագիր կազմում։", "Она перестаёт плакать, думает и составляет план."),
      ),
      order(
        t("Put the events of 'Masha and the Bear' in order.", "Դասավորի՛ր «Մաշան և արջը» հեքիաթի դեպքերը։", "Расставь события сказки «Маша и медведь» по порядку."),
        [t("Masha gets lost in the forest", "Մաշան մոլորվում է անտառում", "Маша теряется в лесу"), t("The bear keeps her in his house", "Արջը նրան պահում է իր տանը", "Медведь не отпускает её"), t("Masha hides in the basket", "Մաշան թաքնվում է կողովում", "Маша прячется в короб"), t("The dogs frighten the bear", "Շները վախեցնում են արջին", "Собаки пугают медведя"), t("Grandfather opens the basket", "Պապիկը բացում է կողովը", "Дедушка открывает короб")],
        t("Every step of the plan leads Masha closer to home.", "Ծրագրի ամեն քայլը Մաշային մոտեցնում է տանը։", "Каждый шаг плана приближает Машу к дому."),
      ),
    ],
    12,
  ),
  lesson(
    "the-ugly-duckling",
    ["The Ugly Duckling — Hans Christian Andersen", "Տգեղ ճուտիկը — Հանս Քրիստիան Անդերսեն", "Гадкий утёнок — Ханс Кристиан Андерсен"],
    {
      en: ["Follow the duckling through the seasons", "Feel with a hero who is laughed at", "Explain why the ending is a surprise for the hero"],
      hy: ["Հետևել ճուտիկին տարվա եղանակների միջով", "Հասկանալ հերոսին, որի վրա ծիծաղում են", "Բացատրել, թե ինչու է վերջը հերոսի համար անակնկալ"],
      ru: ["Проследить путь утёнка через времена года", "Посочувствовать герою, над которым смеются", "Объяснить, почему конец стал для героя неожиданностью"],
    },
    {
      en: `Hans Christian Andersen (1805–1875) was a Danish writer. He published this tale in 1843. It is much longer in his book; here it is retold and shortened.

## The tale

It was summer in the country. A mother duck sat on her eggs, and one by one they cracked. "Peep, peep!" said the little yellow ducklings.

Only the biggest egg lay still. At last it cracked too, and out came a big grey chick, not like the others at all.

"How ugly he is!" said the ducks in the yard. The hens pecked him, the turkey shouted at him, and even his brothers and sisters laughed.

"He is not pretty," said his mother, "but he has a good heart, and he swims better than the rest."

But they went on pushing him, and one day the poor duckling ran away over the fence.

He lived alone in the reeds. Autumn came, and the leaves turned yellow. One evening a flock of great white birds rose from the lake. Their necks were long, their wings were wide, and they were flying to warm lands. The duckling did not know what they were called. But he loved them as he had never loved anyone before.

Then came the winter, so cold that the duckling froze fast in the ice. A farmer found him, broke the ice and carried him home. But the children wanted to play, and he was afraid that they would hurt him. He flew out through the door and hid among the snowy bushes.

It would be too sad to tell all he suffered that winter.

And then the sun grew warm again. The duckling spread his wings, and how strong they were now! They carried him to a big garden with a pond. Three white swans were swimming there.

"I will go to them," he thought. "Let them drive me away. I am so ugly. But I will go."

He came down on the water and bent his head low. And what did he see in the clear water? Not a grey, ugly bird. He saw a swan!

The swans swam round him and stroked him with their beaks. Children came running and called, "Look, a new one! And the new one is the most beautiful!"

He hid his head under his wing. He was very happy, and not at all proud.

"I never dreamed of so much happiness," he thought, "when I was the ugly duckling."

## Words to know

- **to peck** — to hit with a beak
- **reeds** — tall grass that grows by the water
- **flock** — a group of birds together
- **to suffer** — to feel pain or sadness

## Think about it

- Did the duckling change, or was he a swan from the beginning?
- What would you say to the birds in the yard?`,
      hy: `Հանս Քրիստիան Անդերսենը (1805–1875) դանիացի գրող էր։ Այս հեքիաթը նա տպագրել է 1843 թվականին։ Նրա գրքում այն շատ ավելի երկար է. այստեղ վերապատմված է ու կրճատված։

## Հեքիաթը

Ամառ էր։ Մայր բադը նստած էր ձվերի վրա, և ձվերը մեկը մյուսի հետևից ճաքեցին։ «Ծի՛վ, ծի՛վ», — ասացին փոքրիկ դեղին ճուտիկները։

Միայն ամենամեծ ձուն էր անշարժ մնացել։ Վերջապես դա էլ ճաքեց, ու միջից դուրս եկավ մի մեծ մոխրագույն ճուտ, որը մյուսներին բոլորովին նման չէր։

— Ի՜նչ տգեղն է, — ասացին բակի բադերը։

Հավերը կտցեցին նրան, հնդկահավը գոռաց վրան, քույրերն ու եղբայրներն էլ ծիծաղեցին։

— Սիրուն չէ, — ասաց մայրը, — բայց սիրտը բարի է, ու բոլորից լավ է լողում։

Բայց նրան շարունակ հրում էին, ու մի օր խեղճ ճուտիկը ցանկապատի վրայով թռավ ու փախավ։

Նա մենակ էր ապրում եղեգների մեջ։ Եկավ աշունը, տերևները դեղնեցին։ Մի երեկո լճից բարձրացավ մեծ սպիտակ թռչունների երամը։ Նրանց վզերը երկար էին, թևերը՝ լայն, և նրանք թռչում էին տաք երկրներ։ Ճուտիկը չգիտեր նրանց անունը։ Բայց սիրեց նրանց այնպես, ինչպես երբեք ոչ ոքի չէր սիրել։

Հետո ձմեռը եկավ, այնպես ցուրտ, որ ճուտիկը սառցի մեջ սառեց-մնաց։ Մի գյուղացի գտավ նրան, սառույցը ջարդեց ու տուն տարավ։ Երեխաներն ուզեցին հետը խաղալ, իսկ նա վախեցավ, որ կցավեցնեն իրեն։ Դռնով դուրս թռավ ու թաքնվեց ձյունոտ թփերի մեջ։

Շատ տխուր կլիներ պատմել այն ամենը, ինչ նա քաշեց այդ ձմեռ։

Ու նորից տաքացավ արևը։ Ճուտիկը բացեց թևերը, ու ինչքա՜ն էին դրանք ուժեղացել։ Թևերը նրան տարան մի մեծ այգի, որտեղ լճակ կար։ Երեք սպիտակ կարապ էին լողում այնտեղ։

«Կգնամ նրանց մոտ, — մտածեց նա։ — Թող ինձ քշեն։ Ես այնքա՜ն տգեղ եմ։ Բայց կգնամ»։

Նա իջավ ջրի վրա ու գլուխը խոնարհեց։ Ու ի՞նչ տեսավ պարզ ջրի մեջ։ Ոչ թե մոխրագույն, տգեղ թռչուն։ Նա կարա՛պ տեսավ։

Կարապները լողացին նրա շուրջը, կտուցներով շոյեցին նրան։ Երեխաները վազելով եկան ու կանչեցին.

— Նայե՛ք, նո՛րն է եկել։ Ու նորն ամենից գեղեցիկն է։

Նա գլուխը թաքցրեց թևի տակ։ Շատ երջանիկ էր, բայց բնավ ոչ հպարտ։

«Այսքան երջանկություն երազում էլ չէի տեսել, — մտածեց նա, — երբ տգեղ ճուտիկն էի»։

## Նոր բառեր

- **կտցել** — կտուցով խփել
- **եղեգ** — ջրի մոտ աճող բարձր խոտաբույս
- **երամ** — միասին թռչող թռչուններ
- **խոնարհել** — ցած թեքել

## Մտածի՛ր

- Ճուտիկը փոխվե՞ց, թե՞ հենց սկզբից կարապ էր։
- Դու ի՞նչ կասեիր բակի թռչուններին։`,
      ru: `Ханс Кристиан Андерсен (1805–1875) — датский писатель. Эту сказку он напечатал в 1843 году. В его книге она гораздо длиннее; здесь она в пересказе и сокращённо.

## Сказка

Стояло лето. Утка сидела на яйцах, и вот они одно за другим треснули. «Пи-пи!» — сказали жёлтые утята.

Только самое большое яйцо лежало неподвижно. Наконец треснуло и оно, и вылез большой серый птенец, совсем не похожий на остальных.

— Какой гадкий! — сказали утки на дворе.

Куры клевали его, индюк кричал на него, и даже братья и сёстры смеялись.

— Он некрасив, — сказала мама, — зато сердце у него доброе, а плавает он лучше всех.

Но его всё толкали и толкали, и однажды бедный утёнок перелетел через забор и убежал.

Он жил один в камышах. Пришла осень, листья пожелтели. Как-то вечером над озером поднялась стая больших белых птиц. Шеи у них были длинные, крылья широкие, они летели в тёплые края. Утёнок не знал, как их зовут. Но он полюбил их так, как никогда никого не любил.

Потом настала зима, такая холодная, что утёнок вмёрз в лёд. Его нашёл крестьянин, разбил лёд и принёс домой. Дети хотели с ним поиграть, а он испугался, что его обидят. Он вылетел за дверь и спрятался в заснеженных кустах.

Слишком грустно было бы рассказывать обо всём, что он вытерпел за эту зиму.

Но вот солнце снова пригрело. Утёнок расправил крылья, и какими же сильными они стали! Они принесли его в большой сад с прудом. По воде плыли три белых лебедя.

«Полечу к ним, — подумал он. — Пусть прогонят меня. Я такой гадкий. Но я полечу».

Он опустился на воду и низко склонил голову. И что же он увидел в чистой воде? Не серую некрасивую птицу. Он увидел лебедя!

Лебеди плавали вокруг и гладили его клювами. Прибежали дети и закричали:

— Смотрите, новый! И новый красивее всех!

Он спрятал голову под крыло. Он был очень счастлив, но совсем не возгордился.

«О таком счастье я и не мечтал, — подумал он, — когда был гадким утёнком».

## Новые слова

- **клевать** — бить клювом
- **камыши** — высокая трава у воды
- **стая** — много птиц вместе
- **возгордиться** — стать слишком гордым

## Подумай

- Утёнок изменился или он с самого начала был лебедем?
- Что бы ты сказал птицам на дворе?`,
    },
    [
      q(
        t("In Andersen's 'The Ugly Duckling', why do the birds in the yard laugh at the duckling?", "Անդերսենի «Տգեղ ճուտիկը» հեքիաթում ինչո՞ւ են բակի թռչունները ծիծաղում ճուտիկի վրա։", "Почему в сказке Андерсена «Гадкий утёнок» птицы на дворе смеются над утёнком?"),
        [t("He cannot swim", "Լողալ չգիտի", "Он не умеет плавать"), t("He steals their food", "Գողանում է նրանց ուտելիքը", "Он крадёт у них еду"), t("He does not look like the others", "Մյուսներին նման չէ", "Он не похож на остальных")],
        2,
        t("He is big and grey, and they think that different means bad.", "Նա մեծ է ու մոխրագույն, իսկ նրանք կարծում են, թե տարբերը վատն է։", "Он большой и серый, а они думают, что непохожий — значит плохой."),
      ),
      q(
        t("In 'The Ugly Duckling', how does the hero find out who he really is?", "«Տգեղ ճուտիկը» հեքիաթում ինչպե՞ս է հերոսն իմանում, թե իրականում ով է։", "Как герой «Гадкого утёнка» узнаёт, кто он на самом деле?"),
        [t("He sees himself in the clear water", "Իրեն տեսնում է պարզ ջրի մեջ", "Видит себя в чистой воде"), t("His mother tells him", "Մայրն է ասում", "Ему говорит мама"), t("The farmer writes him a note", "Գյուղացին երկտող է գրում", "Крестьянин пишет ему записку")],
        0,
        t("He bends his head and sees a swan instead of a grey bird.", "Գլուխը խոնարհում է ու մոխրագույն թռչունի փոխարեն կարապ է տեսնում։", "Он склоняет голову и видит лебедя вместо серой птицы."),
      ),
      q(
        t("What does 'The Ugly Duckling' help us understand?", "Ի՞նչ է օգնում հասկանալ «Տգեղ ճուտիկը» հեքիաթը։", "Что помогает понять сказка «Гадкий утёнок»?"),
        [t("Only beautiful birds should be loved", "Պետք է սիրել միայն գեղեցիկ թռչուններին", "Любить надо только красивых птиц"), t("Do not judge someone just because he is different", "Մի՛ դատիր մեկին միայն նրա համար, որ նա տարբեր է", "Не суди другого только за то, что он не такой, как все"), t("It is better to stay at home in winter", "Ձմռանն ավելի լավ է տանը մնալ", "Зимой лучше сидеть дома")],
        1,
        t("The birds judged by his looks and were wrong about him.", "Թռչունները դատեցին արտաքինով ու սխալվեցին։", "Птицы судили по внешности и ошиблись."),
      ),
      order(
        t("Put the duckling's year in 'The Ugly Duckling' in order.", "Դասավորի՛ր «Տգեղ ճուտիկի» մեկ տարվա դեպքերը։", "Расставь по порядку, что было с утёнком за год в сказке «Гадкий утёнок»."),
        [t("He comes out of the biggest egg", "Դուրս է գալիս ամենամեծ ձվից", "Он вылупляется из самого большого яйца"), t("He runs away from the yard", "Փախչում է բակից", "Он убегает со двора"), t("He sees white birds fly to warm lands", "Տեսնում է, թե ինչպես են սպիտակ թռչունները թռչում տաք երկրներ", "Он видит, как белые птицы летят в тёплые края"), t("He freezes in the ice", "Սառցի մեջ սառում է", "Он вмерзает в лёд"), t("He joins the swans", "Միանում է կարապներին", "Он встречается с лебедями")],
        t("Summer, autumn, winter and spring pass before he is happy.", "Անցնում են ամառը, աշունը, ձմեռը, գարունը, մինչև նա երջանիկ է դառնում։", "Проходят лето, осень, зима и весна, прежде чем он становится счастлив."),
      ),
    ],
    15,
  ),
  lesson(
    "two-foxes-by-aesop",
    ["The Fox and the Crane. The Fox and the Grapes — Aesop", "Աղվեսն ու կռունկը։ Աղվեսն ու խաղողը — Եզոպոս", "Лисица и журавль. Лисица и виноград — Эзоп"],
    {
      en: ["Read two short fables about a fox", "Find the lesson hidden in each", "Compare what the fox does in the two fables"],
      hy: ["Կարդալ երկու կարճ առակ աղվեսի մասին", "Գտնել ամեն առակի խրատը", "Համեմատել աղվեսի արարքները երկու առակում"],
      ru: ["Прочитать две короткие басни о лисице", "Найти мораль каждой басни", "Сравнить, что делает лисица в двух баснях"],
    },
    {
      en: `People believe that Aesop lived in Ancient Greece about 2,600 years ago. In his fables a fox is often clever, but not always wise. Both fables are retold.

## The Fox and the Crane

The fox invited the crane to dinner.

"Come, dear friend, I have made wonderful soup!"

She poured the soup on a flat plate. The crane had a long, thin beak. He tapped the plate, tap, tap, tap, and could not pick up a single drop. And the fox licked and licked until all the soup was gone.

"I am so sorry you are not hungry!" she said, and laughed to herself.

The crane said politely, "Thank you. Tomorrow you must come to me."

The next day there was a lovely smell in the crane's house. The dinner stood on the table in a tall jug with a narrow neck. The crane put in his beak and ate. The fox walked round the jug. She sniffed it, she licked it on the outside, but her nose would not go in.

"I am so sorry you are not hungry!" said the crane.

The fox went home with an empty stomach. And she could not even be angry: she had started it herself.

## The Fox and the Grapes

One hot day a hungry fox was walking past a garden. High on the vine hung sweet, dark grapes.

"Just what I need!" thought the fox.

She jumped. No, too high. She took a run and jumped again. Too high again. She jumped once more, and once more, until her legs hurt. The grapes did not come one bit closer.

Then the fox turned away and lifted her nose.

"I don't want them at all," she said. "Anyone can see that they are sour!"

And since then, when people say that something is bad only because they cannot get it, others smile and say, "Sour grapes!"

## Words to know

- **crane** — a tall bird with long legs and a long beak
- **jug** — a tall pot with a narrow neck
- **vine** — the plant on which grapes grow
- **sour** — with a taste like lemon

## Think about it

- What could the fox have done differently at her dinner?
- Did you ever say "I don't want it" when you really did?`,
      hy: `Կարծում են, որ Եզոպոսն ապրել է Հին Հունաստանում մոտ 2600 տարի առաջ։ Նրա առակներում աղվեսը հաճախ խորամանկ է, բայց միշտ չէ, որ իմաստուն է։ Երկու առակն էլ վերապատմված են։

## Աղվեսն ու կռունկը

Աղվեսը կռունկին ճաշի հրավիրեց։

— Արի՛, սիրելի՛ բարեկամ, հրաշալի ապուր եմ եփել։

Նա ապուրը լցրեց տափակ ափսեի մեջ։ Կռունկի կտուցը երկար ու բարակ էր։ Տը՛կ, տը՛կ, տը՛կ, խփեց ափսեին, բայց մի կաթիլ էլ չկարողացավ վերցնել։ Իսկ աղվեսը լիզեց, լիզեց ու ամբողջ ապուրը վերջացրեց։

— Ափսո՜ս, որ սոված չես, — ասաց նա ու քթի տակ ծիծաղեց։

Կռունկը քաղաքավարի պատասխանեց.

— Շնորհակալ եմ։ Վաղն էլ դու ինձ մոտ արի։

Մյուս օրը կռունկի տանը ախորժելի հոտ կար։ Ճաշը դրված էր սեղանին՝ նեղ վզով բարձր սափորի մեջ։ Կռունկը կտուցը մտցրեց ու կերավ։ Աղվեսը պտտվեց սափորի շուրջը։ Հոտոտեց, դրսից լիզեց, բայց դունչը ներս չմտավ։

— Ափսո՜ս, որ սոված չես, — ասաց կռունկը։

Աղվեսը տուն գնաց դատարկ փորով։ Ու բարկանալ էլ չէր կարող. ինքն էր սկսել։

## Աղվեսն ու խաղողը

Մի շոգ օր սոված աղվեսն անցնում էր այգու մոտով։ Վազից, բարձրում, կախված էր քաղցր, սև խաղողը։

«Հենց սա էր ինձ պետք», — մտածեց աղվեսը։

Թռավ։ Չէ՛, բարձր է։ Վազեց ու նորից թռավ։ Դարձյալ բարձր է։ Թռավ մի անգամ էլ, մի անգամ էլ, մինչև ոտքերը ցավեցին։ Խաղողը մի մատ էլ չմոտեցավ։

Այդ ժամանակ աղվեսը շրջվեց ու քիթը վեր տնկեց.

— Ես դա ամենևին էլ չեմ ուզում։ Երևում է, որ խակ է ու թթու։

Այդ օրվանից, երբ մեկը վատաբանում է մի բան միայն այն պատճառով, որ չի կարողանում ձեռք բերել, մարդիկ ժպտում են ու հիշում աղվեսի թթու խաղողը։

## Նոր բառեր

- **կռունկ** — երկար ոտքերով ու երկար կտուցով թռչուն
- **սափոր** — նեղ վզով բարձր կավե աման
- **վազ** — խաղողի թուփը
- **խակ** — դեռ չհասած

## Մտածի՛ր

- Աղվեսն իր ճաշին ուրիշ ինչպե՞ս կարող էր վարվել։
- Եղե՞լ է, որ ասես «չեմ ուզում», բայց իրականում ուզես։`,
      ru: `Считают, что Эзоп жил в Древней Греции около 2600 лет назад. В его баснях лисица часто хитрая, но не всегда мудрая. Обе басни в пересказе.

## Лисица и журавль

Лисица пригласила журавля на обед.

— Приходи, дорогой друг, я сварила чудесный суп!

Налила она суп в плоскую тарелку. А клюв у журавля длинный и тонкий. Тук, тук, тук — стучит он по тарелке, а ни капли взять не может. Лисица же лизала, лизала и съела весь суп.

— Как жаль, что ты не голоден! — сказала она, а сама посмеивается.

Журавль вежливо ответил:

— Спасибо. А завтра приходи ко мне.

На другой день в доме журавля вкусно пахло. Обед стоял на столе в высоком кувшине с узким горлом. Журавль опустил туда клюв и поел. А лисица ходила вокруг кувшина. Понюхала, лизнула снаружи, но морда внутрь не пролезла.

— Как жаль, что ты не голодна! — сказал журавль.

Пошла лисица домой с пустым животом. И даже рассердиться не могла: сама ведь начала.

## Лисица и виноград

В жаркий день голодная лисица шла мимо сада. Высоко на лозе висел сладкий тёмный виноград.

«Вот что мне нужно!» — подумала лисица.

Прыгнула. Нет, высоко. Разбежалась и прыгнула опять. Снова высоко. Прыгнула ещё раз и ещё раз, пока лапы не заболели. А виноград ни на палец не стал ближе.

Тогда лисица отвернулась и задрала нос.

— Не очень-то и хотелось, — сказала она. — Сразу видно, что он кислый!

С тех пор, когда кто-нибудь ругает то, чего не может получить, люди улыбаются и вспоминают лисицу и её зелёный виноград.

## Новые слова

- **журавль** — птица с длинными ногами и длинным клювом
- **кувшин** — высокая посуда с узким горлом
- **лоза** — растение, на котором растёт виноград
- **кислый** — как лимон на вкус

## Подумай

- Как лисица могла поступить по-другому на своём обеде?
- Бывало ли, что ты говорил «не хочу», а на самом деле хотел?`,
    },
    [
      q(
        t("In Aesop's 'The Fox and the Crane', why does the crane serve dinner in a tall narrow jug?", "Եզոպոսի «Աղվեսն ու կռունկը» առակում ինչո՞ւ է կռունկը ճաշը մատուցում նեղ վզով սափորով։", "Почему в басне Эзопа «Лисица и журавль» журавль подаёт обед в узком кувшине?"),
        [t("He wants the fox to feel what he felt", "Ուզում է, որ աղվեսն զգա այն, ինչ ինքն է զգացել", "Хочет, чтобы лисица почувствовала то же, что и он"), t("He has broken all his plates", "Բոլոր ափսեները ջարդել է", "Он разбил все тарелки"), t("Foxes like jugs best", "Աղվեսներն ամենից շատ սափոր են սիրում", "Лисы больше всего любят кувшины")],
        0,
        t("The fox played this trick first, and now it comes back to her.", "Այդ խորամանկությունը նախ աղվեսն արեց, հիմա այն իրեն է վերադառնում։", "Эту шутку первой сыграла лисица, и теперь она возвращается к ней."),
      ),
      q(
        t("In Aesop's 'The Fox and the Grapes', why does the fox say that the grapes are sour?", "Եզոպոսի «Աղվեսն ու խաղողը» առակում ինչո՞ւ է աղվեսն ասում, թե խաղողը թթու է։", "Почему в басне Эзопа «Лисица и виноград» лисица говорит, что виноград кислый?"),
        [t("She has tasted them", "Համտեսել է", "Она его попробовала"), t("The gardener told her", "Այգեպանն է ասել", "Ей сказал садовник"), t("She cannot reach them and does not want to admit it", "Չի հասնում ու չի ուզում խոստովանել", "Она не может достать его и не хочет в этом признаться")],
        2,
        t("She never tried one grape; it is only an excuse.", "Նա մի հատիկ էլ չի փորձել. դա պարզապես պատրվակ է։", "Она не съела ни ягодки, это просто отговорка."),
      ),
      q(
        t("What does Aesop's 'The Fox and the Crane' teach?", "Ի՞նչ է սովորեցնում Եզոպոսի «Աղվեսն ու կռունկը» առակը։", "Чему учит басня Эзопа «Лисица и журавль»?"),
        [t("Soup is better than grapes", "Ապուրը խաղողից լավն է", "Суп лучше винограда"), t("Treat others as you want them to treat you", "Ուրիշների հետ վարվի՛ր այնպես, ինչպես ուզում ես, որ քեզ հետ վարվեն", "Поступай с другими так, как хочешь, чтобы поступали с тобой"), t("Never visit a friend", "Երբեք ընկերոջ տուն մի՛ գնա", "Никогда не ходи в гости")],
        1,
        t("A mean joke often returns to the one who began it.", "Չար կատակը հաճախ վերադառնում է նրան, ով սկսել է։", "Злая шутка часто возвращается к тому, кто её начал."),
      ),
      match(
        t("Match the things from Aesop's two fox fables with what they mean.", "Եզոպոսի աղվեսի երկու առակներից վերցրած բաները միացրո՛ւ իրենց իմաստին։", "Соедини предметы из двух басен Эзопа о лисице с их ролью."),
        [[t("Flat plate", "Տափակ ափսե", "Плоская тарелка"), t("the crane cannot eat", "կռունկը չի կարող ուտել", "журавль не может есть")], [t("Narrow jug", "Նեղ սափոր", "Узкий кувшин"), t("the fox cannot eat", "աղվեսը չի կարող ուտել", "лисица не может есть")], [t("High grapes", "Բարձր կախված խաղող", "Высокий виноград"), t("the fox makes an excuse", "աղվեսը պատրվակ է հորինում", "лисица придумывает отговорку")]],
        t("Each thing helps to show what the fox is like.", "Ամեն իրն օգնում է հասկանալ, թե ինչպիսին է աղվեսը։", "Каждая вещь помогает понять, какая эта лисица."),
      ),
    ],
    12,
  ),
];
