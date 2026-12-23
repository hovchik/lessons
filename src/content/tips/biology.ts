import { tip, type TipSeed } from "./types";

/** Biology, grades 7, 8 and 12: ways to recognise, count and connect. */
export const biologyTips: TipSeed[] = [
  // ---------- Grade 7 ----------
  tip("biology", 7, "one-line-or-net", "memory", ["Monocot or dicot? Look at the leaf and count petals", "Միաշաքիլավո՞ր, թե՞ երկշաքիլավոր․ նայիր տերևին և հաշվիր թերթիկները", "Однодольное или двудольное? Посмотри на лист и сосчитай лепестки"], {
    en: `You do not need to dig up the seed. The signs come in sets:

- **Monocots**: one cotyledon, veins side by side, a bundle of equal roots, flower parts in **threes**.
- **Dicots**: two cotyledons, veins like a **net**, one main root, flower parts in **fours or fives**.

A tulip has long leaves with veins running side by side and 6 petals, twice three: a monocot. An apple blossom has 5 petals and net-veined leaves: a dicot. Two signs that agree are enough.`,
    hy: `Սերմը հողից հանելու կարիք չկա։ Նշանները հանդիպում են խմբերով․

- **Միաշաքիլավորներ**՝ մեկ շաքիլ, իրար կողքով գնացող ջղեր, փնջաձև արմատներ, ծաղկի մասերը՝ **երեքական**։
- **Երկշաքիլավորներ**՝ երկու շաքիլ, **ցանցաձև** ջղեր, գլխավոր արմատ, ծաղկի մասերը՝ **չորսական կամ հնգական**։

Կակաչն ունի երկար տերևներ՝ կողք կողքի ձգվող ջղերով, և 6 թերթիկ՝ երկու անգամ երեք․ միաշաքիլավոր է։ Խնձորենու ծաղիկն ունի 5 թերթիկ, իսկ տերևի ջղերը ցանցաձև են․ երկշաքիլավոր է։ Երկու համընկնող նշանը բավական է։`,
    ru: `Выкапывать семя не нужно. Признаки ходят наборами:

- **Однодольные**: одна семядоля, жилки идут рядом, пучок одинаковых корней, части цветка по **три**.
- **Двудольные**: две семядоли, жилки **сеткой**, главный корень, части цветка по **четыре или пять**.

У тюльпана длинные листья с жилками, идущими рядом, и 6 лепестков, дважды по три: однодольное. У цветка яблони 5 лепестков, а жилки листа сеткой: двудольное. Двух совпавших признаков достаточно.`,
  }),
  tip("biology", 7, "buds-mean-shoot", "problemSolving", ["Root or stem? Look for buds", "Արմա՞տ, թե՞ ցողուն․ փնտրիր բողբոջներ", "Корень или стебель? Ищи почки"], {
    en: `"It grows underground, so it is a root" is a classic trap. Ask a better question: **does it have buds or leaves?** Only a shoot has them.

- Potato: its "eyes" are buds, so the tuber is a **stem**.
- Onion: its juicy layers are leaves, so the bulb is a **shoot**.
- Carrot: no eyes along its sides, only thin side roots, so it is a **root**.

In a test, write the proof as well as the answer: "it is a modified shoot, because it has buds".`,
    hy: `«Հողի տակ է աճում, ուրեմն արմատ է»․ սա դասական թակարդ է։ Ավելի լավ հարց տուր․ **բողբոջներ կամ տերևներ ունի՞**։ Դրանք միայն ընձյուղի վրա են լինում։

- Կարտոֆիլ․ «աչքերը» բողբոջներ են, ուրեմն պալարը **ցողուն** է։
- Սոխ․ հյութալի շերտերը տերևներ են, ուրեմն սոխուկը **ընձյուղ** է։
- Գազար․ կողքերին «աչքեր» չկան, միայն բարակ կողային արմատներ, ուրեմն **արմատ** է։

Թեստում պատասխանի հետ գրիր նաև ապացույցը․ «ձևափոխված ընձյուղ է, որովհետև ունի բողբոջներ»։`,
    ru: `«Растёт под землёй, значит корень» это классическая ловушка. Задай вопрос получше: **есть ли почки или листья?** Они бывают только у побега.

- Картофель: «глазки» это почки, значит клубень это **стебель**.
- Лук: сочные слои это листья, значит луковица это **побег**.
- Морковь: по бокам глазков нет, только тонкие боковые корни, значит это **корень**.

На контрольной пиши не только ответ, но и доказательство: «это видоизменённый побег, потому что у него есть почки».`,
  }),
  tip("biology", 7, "two-coloured-carnation", "study", ["Make one flower with two colours", "Մեկ ծաղիկ՝ երկու գույնով", "Один цветок, два цвета"], {
    en: `Ask an adult to split the lower half of a white carnation's stem lengthwise. Stand one half in blue-coloured water, the other in red. By the next day the petals are blue on one side and red on the other.

What does it prove? Water climbs in separate **vessels**, and each part of the stem feeds mostly its own petals. There is no pump: water evaporates from the petals and leaves and pulls the next drops up. Cut the stem across to see coloured xylem dots.`,
    hy: `Խնդրիր մեծերից մեկին սպիտակ մեխակի ցողունի ներքևի կեսը երկայնքով երկու մասի բաժանել։ Մի մասը դիր կապույտ սննդային ներկով ջրի մեջ, մյուսը՝ կարմիր։ Հաջորդ օրը թերթիկները մի կողմից կապույտ կլինեն, մյուսից՝ կարմիր։

Ի՞նչ է սա ապացուցում։ Ջուրը բարձրանում է առանձին **անոթներով**, և ցողունի ամեն մասը սնում է հիմնականում «իր» թերթիկները։ Պոմպ չկա․ ջուրը գոլորշիանում է թերթիկներից ու տերևներից և դեպի վեր է ձգում հաջորդ կաթիլները։ Ցողունը լայնակի կտրիր և կտեսնես գունավոր կետերը՝ փայտանյութի անոթները։`,
    ru: `Попроси взрослого разрезать вдоль нижнюю половину стебля белой гвоздики. Одну часть опусти в воду с синим пищевым красителем, другую с красным. На следующий день лепестки будут с одной стороны синими, с другой красными.

Что это доказывает? Вода поднимается по отдельным **сосудам**, и каждая часть стебля питает в основном «свои» лепестки. Насоса нет: вода испаряется с лепестков и листьев и тянет за собой следующие капли. Разрежь стебель поперёк и увидишь цветные точки: сосуды древесины.`,
  }),

  // ---------- Grade 8 ----------
  tip("biology", 8, "heart-two-three-four", "memory", ["Hearts count up: 2, 3, 3, 4, 4", "Սրտի խորշերը՝ 2, 3, 3, 4, 4", "Камеры сердца: 2, 3, 3, 4, 4"], {
    en: `Put the vertebrates in the order they appeared and count heart chambers:

- fish **2**,
- amphibians **3**,
- reptiles **3**, with an incomplete wall in the ventricle (crocodiles already have 4),
- birds **4**,
- mammals **4**.

The fourth chamber is the key to warm blood. With a full wall, blood rich in oxygen does not mix with blood poor in it, so the body gets enough energy to keep a steady temperature. "Four chambers" and "warm-blooded" almost always go together.`,
    hy: `Դասավորիր ողնաշարավորներին ըստ առաջացման հերթի և հաշվիր սրտի խորշերը․

- ձկներ՝ **2**,
- երկկենցաղներ՝ **3**,
- սողուններ՝ **3**, փորոքում՝ ոչ լրիվ միջնապատով (կոկորդիլոսն արդեն 4 ունի),
- թռչուններ՝ **4**,
- կաթնասուններ՝ **4**։

Չորրորդ խորշը տաքարյունության բանալին է։ Երբ միջնապատը լրիվ է, թթվածնով հարուստ արյունը չի խառնվում թթվածնով աղքատ արյանը, և մարմինը բավական էներգիա է ստանում մշտական ջերմաստիճան պահելու համար։ «Չորս խորշ» և «տաքարյուն» գրեթե միշտ միասին են։`,
    ru: `Расставь позвоночных в порядке появления и считай камеры сердца:

- рыбы **2**,
- земноводные **3**,
- пресмыкающиеся **3**, с неполной перегородкой в желудочке (у крокодила уже 4),
- птицы **4**,
- млекопитающие **4**.

Четвёртая камера это ключ к теплокровности. При полной перегородке кровь, богатая кислородом, не смешивается с бедной, и телу хватает энергии, чтобы держать постоянную температуру. «Четыре камеры» и «теплокровный» почти всегда идут вместе.`,
  }),
  tip("biology", 8, "count-the-legs-first", "exam", ["Arthropod in the picture? Count the legs", "Նկարում հոդվածոտանի՞ է․ հաշվիր ոտքերը", "На рисунке членистоногое? Считай ноги"], {
    en: `In picture questions count pairs of walking legs, then check the antennae:

- **3 pairs**, 1 pair of antennae: an insect.
- **4 pairs**, no antennae: an arachnid.
- **5 pairs**, 2 pairs of antennae: a crustacean such as the crayfish (its claws are the first pair).

An adult tick is small like an insect, but it has 8 legs and no antennae, so it is an arachnid. Do not judge by wings: a worker ant has none, yet with 6 legs it is still an insect.`,
    hy: `Նկարով հարցերում հաշվիր քայլող ոտքերի զույգերը, հետո ստուգիր բեղիկները․

- **3 զույգ**, 1 զույգ բեղիկ՝ միջատ,
- **4 զույգ**, բեղիկներ չկան՝ սարդակերպ,
- **5 զույգ**, 2 զույգ բեղիկ՝ խեցգետնակերպ, օրինակ՝ գետի խեցգետինը (չանչերը առաջին զույգն են)։

Հասուն տիզը միջատի պես փոքր է, բայց ունի 8 ոտք և բեղիկներ չունի, ուրեմն սարդակերպ է։ Մի՛ դատիր թևերով․ բանվոր մրջյունը թևեր չունի, բայց 6 ոտքով միևնույն է միջատ է։`,
    ru: `В вопросах с рисунком сосчитай пары ходильных ног, потом проверь усики:

- **3 пары**, 1 пара усиков: насекомое.
- **4 пары**, усиков нет: паукообразное.
- **5 пар**, 2 пары усиков: ракообразное, например речной рак (клешни это первая пара).

Взрослый клещ мелкий, как насекомое, но у него 8 ног и нет усиков, значит он паукообразное. Не суди по крыльям: у рабочего муравья их нет, но с 6 ногами он всё равно насекомое.`,
  }),
  tip("biology", 8, "tail-tells-the-ancestor", "study", ["A dolphin's tail remembers the land", "Դելֆինի պոչը հիշում է ցամաքը", "Хвост дельфина помнит сушу"], {
    en: `A fish bends its body **left and right**; a dolphin beats its tail **up and down**. Why?

Dolphins and whales come from four-legged land mammals, and a running mammal bends its back up and down: look at a galloping dog. The dolphin kept this habit in the water. It also kept its lungs, warm blood and milk.

So the shape is fish-like because of the **sea**, but the way it moves shows its **ancestors**. The bones of its flipper, the same as in your arm, say the same.`,
    hy: `Դիտիր ձկան և դելֆինի տեսանյութ։ Ձուկը մարմինը թեքում է **աջ ու ձախ**, իսկ դելֆինը պոչը շարժում է **վեր ու վար**։ Ինչո՞ւ։

Դելֆիններն ու կետերը սերել են ցամաքի չորքոտանի կաթնասուններից, իսկ վազող կաթնասունի մեջքը ծալվում է վեր ու վար․ նայիր սլացող շանը։ Դելֆինը ջրում պահպանել է այդ շարժումը։ Պահպանել է նաև թոքերը, տաք արյունը և կաթով կերակրելը։

Այսպիսով՝ ձկան նման ձևը տվել է **ծովը**, իսկ շարժվելու ձևը մատնում է **նախնիներին**։ Նույնն են ասում լողակի ոսկրերը, որոնք նույնն են, ինչ քո ձեռքինը։`,
    ru: `Посмотри видео с рыбой и дельфином. Рыба изгибает тело **влево и вправо**, а дельфин бьёт хвостом **вверх и вниз**. Почему?

Дельфины и киты произошли от четвероногих наземных млекопитающих, а у бегущего зверя спина сгибается вверх и вниз: посмотри на собаку в галопе. Дельфин сохранил это движение в воде. Сохранил он и лёгкие, тёплую кровь, и молоко.

Рыбью форму дало **море**, а манера двигаться выдаёт **предков**. О том же говорят кости плавника: они те же, что в твоей руке.`,
  }),

  // ---------- Grade 12 ----------
  tip("biology", 12, "one-arrow-one-zero", "memory", ["Food chains: one arrow, one zero", "Սննդային շղթա․ մեկ սլաք՝ մեկ զրո", "Пищевая цепь: одна стрелка, один ноль"], {
    en: `By the 10% rule each arrow of a food chain divides mass or energy by 10. So you only need to **count the arrows**, not the links.

grass → grasshopper → frog → snake → eagle has 5 links but **4 arrows**. For 1 kg of eagle you need 1 with four zeros: 10,000 kg of grass. Going up, take the zeros away: 10,000 kJ in grass leave about 100 kJ for the frog, two arrows later.

The same idea explains why chains are short: after 4–5 links almost nothing is left to eat.`,
    hy: `10%-ի կանոնով սննդային շղթայի ամեն սլաքը զանգվածը կամ էներգիան բաժանում է 10-ի։ Ուրեմն պետք է **հաշվել սլաքները**, ոչ թե օղակները։

խոտ → մորեխ → գորտ → օձ → արծիվ շղթան ունի 5 օղակ, բայց **4 սլաք**։ 1 կգ արծվի համար պետք է մեկ՝ չորս զրոյով, այսինքն՝ 10 000 կգ խոտ։ Դեպի վեր գնալիս զրոները հանիր․ խոտի 10 000 կՋ-ից երկու սլաք հետո գորտին հասնում է մոտ 100 կՋ։

Սրանով է բացատրվում նաև, թե ինչու են շղթաները կարճ․ 4–5 օղակից հետո գրեթե ոչինչ չի մնում։`,
    ru: `По правилу 10% каждая стрелка пищевой цепи делит массу или энергию на 10. Значит, нужно **считать стрелки**, а не звенья.

В цепи трава → кузнечик → лягушка → змея → орёл 5 звеньев, но **4 стрелки**. На 1 кг орла нужна единица с четырьмя нулями: 10 000 кг травы. Идя вверх, нули убирай: из 10 000 кДж травы через две стрелки лягушке достаётся около 100 кДж.

Отсюда ясно, почему цепи короткие: после 4–5 звеньев почти ничего не остаётся.`,
  }),
  tip("biology", 12, "start-from-q-squared", "problemSolving", ["Hardy–Weinberg: always start from q²", "Հարդի-Վայնբերգ․ միշտ սկսիր q²-ից", "Харди — Вайнберг: всегда начинай с q²"], {
    en: `People with the dominant trait can be AA or Aa, so their number alone tells you nothing directly. Recessive ones are only aa, so their share is exactly $q^2$. Start there.

A recessive trait is seen in 4% of a population:

1. $q^2 = 0{.}04$, so $q = 0{.}2$.
2. $p = 1 - 0{.}2 = 0{.}8$.
3. Carriers: $2pq = 2 \\cdot 0{.}8 \\cdot 0{.}2 = 0{.}32$, or 32%.
4. AA: $p^2 = 0{.}64$.

Check: $0{.}64 + 0{.}32 + 0{.}04 = 1$. If you are given the dominant share, subtract it from 1 first.`,
    hy: `Դոմինանտ հատկանիշ ունեցողները կարող են լինել AA կամ Aa, ուստի նրանց թիվն ուղղակի ոչինչ չի ասում։ Ռեցեսիվ հատկանիշ ունեցողները միայն aa են, և նրանց բաժինը ճիշտ $q^2$ է։ Սկսիր այդտեղից։

Ռեցեսիվ հատկանիշն ունի պոպուլյացիայի 4%-ը․

1. $q^2 = 0{,}04$, ուրեմն $q = 0{,}2$։
2. $p = 1 - 0{,}2 = 0{,}8$։
3. Կրողներ՝ $2pq = 2 \\cdot 0{,}8 \\cdot 0{,}2 = 0{,}32$, այսինքն՝ 32%։
4. AA՝ $p^2 = 0{,}64$։

Ստուգում․ $0{,}64 + 0{,}32 + 0{,}04 = 1$։ Եթե տրված է դոմինանտների բաժինը, նախ հանիր այն 1-ից։`,
    ru: `Особи с доминантным признаком могут быть AA или Aa, поэтому их число напрямую ничего не говорит. Рецессивные только aa, и их доля ровно $q^2$. С неё и начинай.

Рецессивный признак есть у 4% популяции:

1. $q^2 = 0{,}04$, значит $q = 0{,}2$.
2. $p = 1 - 0{,}2 = 0{,}8$.
3. Носители: $2pq = 2 \\cdot 0{,}8 \\cdot 0{,}2 = 0{,}32$, то есть 32%.
4. AA: $p^2 = 0{,}64$.

Проверка: $0{,}64 + 0{,}32 + 0{,}04 = 1$. Если дана доля доминантных, сначала вычти её из 1.`,
  }),
  tip("biology", 12, "earth-in-one-year", "study", ["Squeeze Earth's history into one year", "Երկրի պատմությունը՝ մեկ տարվա մեջ", "Сожми историю Земли в один год"], {
    en: `Eras are hard to feel in millions of years. Let the Earth's 4.6 billion years be one calendar year. Then one day is about 12.6 million years, and:

- the Palaeozoic (541 million years ago) begins only in **mid-November**,
- the dinosaurs die out (66 million) on **26 December**,
- our species (300 thousand years) appears on 31 December, about **half an hour before midnight**.

For most of the year the only living things were microbes. Draw this calendar for revision: the order of events and the distances between them stay in your memory together.`,
    hy: `Դարաշրջանները դժվար է զգալ միլիոնավոր տարիներով։ Թող Երկրի 4,6 միլիարդ տարին լինի մեկ օրացուցային տարի։ Այդ դեպքում մեկ օրը մոտ 12,6 միլիոն տարի է, և․

- պալեոզոյը (541 մլն տարի առաջ) սկսվում է միայն **նոյեմբերի կեսերին**,
- դինոզավրերն անհետանում են (66 մլն) **դեկտեմբերի 26-ին**,
- մեր տեսակը (300 հազար տարի) հայտնվում է դեկտեմբերի 31-ին, **կեսգիշերից մոտ կես ժամ առաջ**։

Տարվա մեծ մասը Երկրի վրա միայն մանրէներ էին ապրում։ Կրկնության համար նկարիր այս օրացույցը․ և՛ իրադարձությունների հերթականությունը, և՛ դրանց միջև հեռավորությունը միասին կմնան հիշողությանդ մեջ։`,
    ru: `Эры трудно почувствовать в миллионах лет. Пусть 4,6 миллиарда лет Земли станут одним календарным годом. Тогда один день это около 12,6 миллиона лет, и:

- палеозой (541 млн лет назад) начинается только в **середине ноября**,
- динозавры вымирают (66 млн) **26 декабря**,
- наш вид (300 тысяч лет) появляется 31 декабря, примерно **за полчаса до полуночи**.

Большую часть года на Земле жили одни микробы. Нарисуй такой календарь для повторения: порядок событий и расстояния между ними запомнятся вместе.`,
  }),
];
