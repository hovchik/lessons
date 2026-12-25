import { gap, lesson, match, order, q, t, type LessonSeed } from "../../types";
import { verse } from "./kit";

const akhtamarStart = verse(`
Ծիծաղախիտ Վանա ծովի
Փոքրիկ գյուղից առափնյա,
Ծովն է մըտնում գաղտագողի
Ամեն գիշեր մի տըղա։

Ծովն է մըտնում առանց նավակ,
Բազուկներով առնացի
Ջուրը ճողփում, լող է տալի
Դեպի կըղզին դիմացի։

Խավար կըղզուց պարզ ու պայծառ
Մի լույս կանչում է նըրան,
Մի վառ փարոս նըրա համար,
Չըմոլորի իր ճամփան։

Սիրուն Թամարն ամեն գիշեր
Այնտեղ կըրակ է անում,
Եվ ըսպասում է անհամբեր
Այնտեղ՝ մոտիկ դարանում։
`);

const akhtamarEnd = verse(`
Բայց մի անգամ չարկամ մարդիկ
Նըրանց գաղտնիքն իմացան,
Լույսը հանգցրին սև ու սաստիկ
Մի մութ գիշեր դիվական։

Մոլորվեցավ խավար ծովում
Լողորդ տըղան սիրահար,
Ու բերում է հողմը, բերո՜ւմ
Հառաչանքներն― «Ա՜խ, Թամա՜ր...»։

Մոտ է ձայնը. սև խավարում,
Ժայռերի տակ սեպացած,
Ուր ամեհի ծովն է գոռում,
Մերթ կորչում է խլացած,
Ու մերթ լըսվում ուժասպառ.
«Ա՜խ, Թամա՜ր...»։

Առավոտյան ծովը ծըփաց,
Ափը ձըգեց մի դիակ,
Նըրա շուրթին, պաղ, կարկամած,
Ասես մեռած ժամանակ
Սառել էին երկու բառ.
«Ա՜խ, Թամա՜ր...»։

Այն օրվանից սըրա համար
Կըղզին կոչվեց Ախթամար։
`);

const sail = verse(`
Белеет парус одинокой
В тумане моря голубом!..
Что ищет он в стране далекой?
Что кинул он в краю родном?..

Играют волны — ветер свищет,
И мачта гнется и скрыпит...
Увы! он счастия не ищет,
И не от счастия бежит!

Под ним струя светлей лазури,
Над ним луч солнца золотой...
А он, мятежный, просит бури,
Как будто в бурях есть покой!
`);

const tyger = verse(`
Tyger Tyger, burning bright,
In the forests of the night;
What immortal hand or eye,
Could frame thy fearful symmetry?

In what distant deeps or skies
Burnt the fire of thine eyes?
On what wings dare he aspire?
What the hand, dare seize the fire?

And what shoulder, & what art,
Could twist the sinews of thy heart?
And when thy heart began to beat,
What dread hand? & what dread feet?

What the hammer? what the chain,
In what furnace was thy brain?
What the anvil? what dread grasp,
Dare its deadly terrors clasp?

When the stars threw down their spears
And water'd heaven with their tears:
Did he smile his work to see?
Did he who made the Lamb make thee?

Tyger Tyger burning bright,
In the forests of the night:
What immortal hand or eye,
Dare frame thy fearful symmetry?
`);

export const poetry: LessonSeed[] = [
  lesson(
    "akhtamar",
    ["Akhtamar — Hovhannes Tumanyan", "Ախթամար — Հովհաննես Թումանյան", "Ахтамар — Ованес Туманян"],
    {
      en: ["Meet a famous Armenian ballad", "See how light and darkness carry the story", "Understand what a legend about a name is"],
      hy: ["Ծանոթանալ հայկական հայտնի բալլադին", "Տեսնել, թե ինչպես են լույսն ու խավարը տանում պատմությունը", "Հասկանալ, թե ինչ է անվան մասին լեգենդը"],
      ru: ["Познакомиться со знаменитой армянской балладой", "Увидеть, как свет и тьма ведут рассказ", "Понять, что такое легенда об имени"],
    },
    {
      en: `Hovhannes Tumanyan (1869–1923) wrote "Akhtamar" in 1891. Akhtamar is an island in Lake Van, and the poem retells an old legend about where its name came from. A poem that tells a dramatic story in short verses is called a **ballad**. Here you will find the beginning and the end in the original, with a prose translation made for this app.

## The poem

${akhtamarStart}

From a little village on the shore of laughing Lake Van, a boy steals into the water every night. He goes in without a boat; with his strong arms he splits the water and swims to the island opposite. From the dark island a light calls him, clear and bright: a burning beacon, so that he may not lose his way. Every night lovely Tamar lights a fire there, and waits impatiently, hidden close by.

*(In the middle of the poem the lake heaves, the boy fights the waves, and Tamar hears his splashing. They meet. Only the waves and the stars whisper about them. Before dawn he swims back, and she prays on the shore.)*

${akhtamarEnd}

But once some spiteful people learned their secret, and one black, stormy, devilish night they put out the light. The loving swimmer lost his way in the dark lake, and the wind brings, brings his sighs: "Ah, Tamar…" The voice is near. In the black darkness, under the sharp cliffs where the wild lake roars, now it is lost, muffled, now it is heard, with no strength left: "Ah, Tamar…"

In the morning the lake splashed and cast a body on the shore. On his cold, stiff lips, as if frozen there at the moment of death, were two words: "Ah, Tamar…" And from that day, for this reason, the island has been called Akhtamar.

## Reading it slowly

**Light and dark.** Count the words for light at the beginning: *clear, bright, light, beacon, fire*. Then notice the end: *black, dark, darkness*. The whole story turns on one moment, when somebody puts out a fire.

**The lake is alive.** At the beginning Lake Van is "laughing" (in Armenian it is one lovely word, *tsitsaghakhit*, "thick with laughter"). At the end the same lake roars like a beast. Giving nature human or animal features is called **personification**.

**Very few words.** Tumanyan does not tell us what Tamar felt that night, or who the spiteful people were. He gives us only a voice in the dark, repeated three times. We imagine the rest, and that is why it is so strong.

**A legend is not a history book.** Scholars explain the name of the island in different ways. The legend took the sound of the word, *Akh, Tamar*, and grew a story out of it. In the 10th century a church was built on the island, the Church of the Holy Cross, and it still stands there today.

## Words to know

- **ballad** — a poem that tells a dramatic story
- **beacon** — a light that shows the way
- **spiteful** — wishing harm to others
- **personification** — showing a thing or nature as if it were a living being

## Think about it

1. Why, do you think, did the people put out the light? Does Tumanyan need to explain it?
2. Which picture would you draw for this poem: the beginning or the end? Which colours would you take?`,
      hy: `Հովհաննես Թումանյանը (1869–1923) «Ախթամարը» գրել է 1891 թվականին։ Ախթամարը կղզի է Վանա լճում, և բանաստեղծությունը վերապատմում է նրա անվան մասին հին ավանդությունը։ Դրամատիկ պատմություն պատմող չափածո փոքր գործը կոչվում է **բալլադ**։ Այստեղ բնագրով տրված են սկիզբն ու վերջը, միջին մասը կրճատված է։

## Բանաստեղծությունը

${akhtamarStart}

*(Միջին մասում ծովը ծփում ու գոռում է, տղան կռվում է ալիքների դեմ, և Թամարը լսում է ջրի ճողփյունը։ Նրանք հանդիպում են։ Միայն ալիքներն ու աստղերն են նրանց մասին շշնջում։ Լուսաբացից առաջ տղան նորից ծովն է մտնում, իսկ Թամարն աղոթում է ափին։)*

${akhtamarEnd}

## Դանդաղ ընթերցում

**Լույս և խավար։** Սկզբում գտի՛ր լույսի բառերը՝ *լույս, պարզ, պայծառ, վառ փարոս, կրակ*։ Հետո նայի՛ր վերջին՝ *սև, մութ, խավար*։ Ամբողջ պատմությունը շրջվում է մի ակնթարթում, երբ մեկը հանգցնում է կրակը։

**Ծովը կենդանի է։** Սկզբում Վանա ծովը «ծիծաղախիտ» է՝ ծիծաղով լի։ Վերջում նույն ծովն ամեհի գազանի պես գոռում է։ Երբ բնությանը մարդու կամ կենդանու հատկանիշներ են տալիս, դա կոչվում է **անձնավորում**։ (Վանա լիճը հայերը հնուց ի վեր ծով են կոչել։)

**Շատ քիչ խոսք։** Թումանյանը չի ասում, թե ինչ զգաց Թամարն այդ գիշեր կամ ովքեր էին չարկամ մարդիկ։ Նա տալիս է միայն մի ձայն խավարում, որը կրկնվում է երեք անգամ։ Մնացածը մենք ենք պատկերացնում, և հենց դրա համար է այն այդքան ուժեղ։

**Գաղտնավանկի ը-ն։** *Մըտնում, տըղա, կըղզի, նըրան*. այսօր այս բառերը գրում ենք առանց *ը*-ի, բայց արտասանում ենք հենց այդպես։ Բանաստեղծը գրել է *ը*-ն, որ ընթերցողը ճիշտ պահի չափը։ Կարդա՛ բարձրաձայն և կլսես ալիքի նման ռիթմը։

**Ավանդությունը պատմության դասագիրք չէ։** Գիտնականները կղզու անունը տարբեր կերպ են բացատրում։ Ավանդությունը վերցրել է բառի հնչյունը՝ *Ա՜խ, Թամար*, և դրանից պատմություն է հյուսել։ 10-րդ դարում կղզում կառուցվել է Սուրբ Խաչ եկեղեցին, որը կանգուն է մինչև այսօր։

## Բառարան

- **առափնյա** — ափին գտնվող
- **գաղտագողի** — թաքուն, գողեգող
- **առնացի** — տղամարդկային, ուժեղ
- **դարան** — թաքստոց
- **ամեհի** — վայրի, կատաղի
- **կարկամած** — փայտացած, ցրտից կամ վախից քարացած

## Մտածի՛ր

1. Քո կարծիքով՝ ինչո՞ւ մարդիկ հանգցրին լույսը։ Պե՞տք է, որ Թումանյանը դա բացատրի։
2. Ո՞ր տեսարանը կնկարեիր՝ սկի՞զբը, թե՞ վերջը։ Ի՞նչ գույներ կընտրեիր։`,
      ru: `Ованес Туманян (1869–1923) написал «Ахтамар» в 1891 году. Ахтамар — остров на озере Ван, и стихотворение пересказывает старое предание о том, откуда взялось его имя. Небольшое произведение в стихах, которое рассказывает драматическую историю, называется **балладой**. Здесь даны начало и конец в подлиннике, с прозаическим переводом, сделанным для этого приложения.

## Стихотворение

${akhtamarStart}

Из маленькой прибрежной деревушки у смеющегося Ванского моря каждую ночь тайком входит в воду юноша. Входит без лодки; сильными руками он рассекает воду и плывёт к острову напротив. С тёмного острова зовёт его свет, чистый и яркий, — горящий маяк, чтобы не сбился он с пути. Это прекрасная Тамар каждую ночь зажигает там огонь и нетерпеливо ждёт, укрывшись неподалёку.

*(В середине стихотворения море вздымается, юноша борется с волнами, а Тамар слышит плеск воды. Они встречаются. Лишь волны да звёзды шепчутся о них. Перед рассветом он снова входит в море, а она молится на берегу.)*

${akhtamarEnd}

Но однажды злые люди узнали их тайну и чёрной, бурной, дьявольской ночью погасили огонь. Заблудился в тёмном море влюблённый пловец, и ветер доносит, доносит его вздохи: «Ах, Тамар…» Голос близко. В чёрной тьме, под острыми скалами, где ревёт дикое море, он то пропадает, заглушённый, то слышится снова, обессиленный: «Ах, Тамар…»

Наутро море плеснуло и выбросило на берег тело. На холодных, окоченевших губах, словно в миг смерти, застыли два слова: «Ах, Тамар…» С того дня остров и зовётся Ахтамар.

## Читаем медленно

**Свет и тьма.** Найди в начале слова о свете: *свет, чистый, яркий, маяк, огонь*. А теперь посмотри на конец: *чёрный, тёмный, тьма*. Вся история переворачивается в одно мгновение, когда кто-то гасит огонь.

**Море живое.** В начале оно «смеющееся» (по-армянски это одно чудесное слово *цицахахит*, «полное смеха»). В конце то же самое море ревёт, как зверь. Когда природу наделяют чертами живого существа, это называется **олицетворением**. А морем армяне издавна называли озеро Ван.

**Очень мало слов.** Туманян не говорит, что чувствовала в ту ночь Тамар и кем были злые люди. Он даёт нам только голос во тьме, который повторяется трижды. Остальное мы воображаем сами, оттого это так сильно.

**Легенда — не учебник истории.** Учёные объясняют имя острова по-разному. Предание взяло звучание слова, *Ах, Тамар*, и вырастило из него рассказ. В X веке на острове построили церковь Святого Креста, она стоит там и сегодня.

## Слова

- **баллада** — стихотворение с драматическим сюжетом
- **предание** — рассказ о прошлом, который передают из поколения в поколение
- **маяк** — огонь, указывающий путь
- **олицетворение** — изображение предмета или природы как живого существа

## Подумай

1. Как ты думаешь, почему люди погасили огонь? Нужно ли Туманяну это объяснять?
2. Что бы ты нарисовал к этому стихотворению: начало или конец? Какие краски взял бы?`,
    },
    [
      q(
        t("In Tumanyan's 'Akhtamar', why does Tamar light a fire every night?", "Թումանյանի «Ախթամար» բալլադում ինչո՞ւ է Թամարն ամեն գիշեր կրակ վառում։", "Зачем в «Ахтамаре» Туманяна Тамар каждую ночь зажигает огонь?"),
        [t("To keep wild animals away", "Որ գազաններին վանի", "Чтобы отпугнуть зверей"), t("To cook supper", "Որ ընթրիք եփի", "Чтобы сварить ужин"), t("So that the swimmer can find his way in the dark", "Որ լողորդը խավարում գտնի ճանապարհը", "Чтобы пловец нашёл дорогу в темноте"), t("To call the villagers", "Որ գյուղացիներին կանչի", "Чтобы позвать жителей деревни")],
        2,
        t("The fire is a beacon for the boy; when it goes out, he is lost.", "Կրակը փարոս է տղայի համար. երբ հանգչում է, նա մոլորվում է։", "Огонь служит юноше маяком; когда он гаснет, пловец сбивается с пути."),
      ),
      q(
        t("How does Lake Van change in the ballad 'Akhtamar'?", "Ինչպե՞ս է փոխվում Վանա ծովն «Ախթամար» բալլադում։", "Как меняется Ванское море в балладе «Ахтамар»?"),
        [t("From laughing it becomes wild and roaring", "Ծիծաղախիտից դառնում է ամեհի ու գոռացող", "Из смеющегося становится диким и ревущим"), t("From cold it becomes warm", "Սառից դառնում է տաք", "Из холодного становится тёплым"), t("It dries up", "Չորանում է", "Высыхает")],
        0,
        t("The lake seems alive, and its mood changes together with the story.", "Ծովը կարծես կենդանի է, և նրա տրամադրությունը փոխվում է պատմության հետ։", "Море словно живое, и его настроение меняется вместе с рассказом."),
      ),
      q(
        t("According to the legend in Tumanyan's 'Akhtamar', where does the name of the island come from?", "Ըստ Թումանյանի «Ախթամարի» ավանդության՝ որտեղի՞ց է կղզու անունը։", "Откуда, по преданию в «Ахтамаре» Туманяна, произошло имя острова?"),
        [t("From the name of a king", "Մի թագավորի անունից", "От имени царя"), t("From the last words of the drowned boy", "Խեղդված տղայի վերջին խոսքերից", "От последних слов утонувшего юноши"), t("From an Armenian word for a lighthouse", "Փարոս նշանակող բառից", "От слова, означающего маяк"), t("From the name of a church", "Եկեղեցու անունից", "От названия церкви")],
        1,
        t("'Akh, Tamar' sounds almost like 'Akhtamar'. It is a legend, not a scientific explanation.", "«Ա՜խ, Թամար»-ը հնչում է գրեթե «Ախթամար»։ Սա ավանդություն է, ոչ թե գիտական բացատրություն։", "«Ах, Тамар» звучит почти как «Ахтамар». Это предание, а не научное объяснение."),
      ),
      order(
        t("Put the events of the ballad 'Akhtamar' in order.", "Հերթականությամբ դասավորի՛ր «Ախթամար» բալլադի դեպքերը։", "Расставь события баллады «Ахтамар» по порядку."),
        [t("Tamar lights a fire", "Թամարը կրակ է վառում", "Тамар зажигает огонь"), t("The boy swims to the island", "Տղան լողում է դեպի կղզի", "Юноша плывёт к острову"), t("Spiteful people put out the light", "Չարկամ մարդիկ հանգցնում են լույսը", "Злые люди гасят огонь"), t("The swimmer loses his way", "Լողորդը մոլորվում է", "Пловец сбивается с пути"), t("The island gets its name", "Կղզին ստանում է իր անունը", "Остров получает имя")],
      ),
    ],
    20,
  ),
  lesson(
    "the-sail",
    ["The Sail — Mikhail Lermontov", "Առագաստը — Միխայիլ Լերմոնտով", "Парус — Михаил Лермонтов"],
    {
      en: ["Read a short poem with a big question inside", "See how each verse is built: picture, then thought", "Understand what a symbol is"],
      hy: ["Կարդալ մի կարճ բանաստեղծություն, որի մեջ մեծ հարց կա", "Տեսնել, թե ինչպես է կառուցված ամեն տունը՝ նախ պատկեր, ապա միտք", "Հասկանալ, թե ինչ է խորհրդանիշը"],
      ru: ["Прочитать короткое стихотворение с большим вопросом внутри", "Увидеть, как построена каждая строфа: картина, затем мысль", "Понять, что такое символ"],
    },
    {
      en: `The Russian poet Mikhail Lermontov (1814–1841) wrote "The Sail" in 1832, when he was only seventeen. It was printed in 1841. First comes the original, then a translation made for this app; it keeps the meaning, not the rhymes.

## The poem

${sail}

A lonely sail gleams white
in the blue mist of the sea.
What is it seeking in a far-off country?
What has it left in its native land?

The waves are playing, the wind whistles,
and the mast bends and creaks…
Alas! it is not seeking happiness,
and not from happiness does it flee.

Under it is a stream brighter than azure,
over it a golden ray of sun…
But it, the rebel, begs for a storm,
as if in storms there were peace!

## Reading it slowly

**Two lines of picture, two lines of thought.** Look at any of the three verses. The first two lines are what the eye sees: a sail in the mist, a bending mast, blue water and sunshine. The last two are what the poet thinks. The verses are like three snapshots of one sea.

**The weather changes.** In the first verse there is mist, in the second wind, in the third bright, calm sun. And it is exactly in the calm that the sail asks for a storm. This surprise is the heart of the poem.

**Whose sail is it?** We see no sailor. The sail itself "seeks", "flees", "begs". So it is easy to understand that the poem is not really about a boat. It is about a restless person who is not content with a quiet life. When a thing stands for a big idea, we call it a **symbol**.

**Peace in storms?** Storm and peace are opposites. The words "as if" show that the poet himself is not sure: can one find peace there? He does not give an answer. He leaves the question to you.

**A borrowed first line.** The line "A lonely sail gleams white" had been written before Lermontov by the poet Alexander Bestuzhev-Marlinsky. Lermontov took it and built something quite his own on it.

## Words to know

- **azure** — the bright blue of a clear sky
- **mast** — the tall pole that carries the sails
- **rebel** — one who does not want to obey
- **symbol** — a thing that stands for an idea

## Think about it

1. Can a person be sad when everything around is fine? What does the sail lack?
2. What would you choose as a symbol of a calm person? Of a restless one?`,
      hy: `Ռուս բանաստեղծ Միխայիլ Լերմոնտովը (1814–1841) «Առագաստը» գրել է 1832 թվականին, երբ ընդամենը տասնյոթ տարեկան էր։ Այն տպագրվել է 1841-ին։ Նախ՝ բնագիրը, հետո՝ այս հավելվածի համար արված թարգմանությունը. այն պահպանում է իմաստը, ոչ թե հանգերը։

## Բանաստեղծությունը

${sail}

Մենավոր առագաստ է ճերմակում
ծովի կապույտ մշուշի մեջ։
Ի՞նչ է որոնում նա հեռու երկրում,
ի՞նչ է թողել հարազատ ափին։

Խաղում են ալիքները, քամին սուլում է,
կայմը ճկվում է ու ճռռում…
Ավա՜ղ, նա երջանկություն չի որոնում
և երջանկությունից չի փախչում։

Նրա տակ լազուրից պայծառ հոսանք է,
նրա վրա՝ արևի ոսկե շող…
Իսկ նա՝ ըմբոստը, փոթորիկ է խնդրում,
կարծես փոթորկի մեջ կա հանգիստ։

## Դանդաղ ընթերցում

**Երկու տող՝ պատկեր, երկու տող՝ միտք։** Վերցրո՛ւ երեք տներից ցանկացածը։ Առաջին երկու տողն այն է, ինչ տեսնում է աչքը՝ առագաստ մշուշում, ճկվող կայմ, կապույտ ջուր ու արև։ Վերջին երկուսն այն է, ինչ մտածում է բանաստեղծը։ Երեք տունը կարծես նույն ծովի երեք լուսանկար լինի։

**Եղանակը փոխվում է։** Առաջին տանը մշուշ է, երկրորդում՝ քամի, երրորդում՝ պայծառ, խաղաղ արև։ Եվ հենց խաղաղության մեջ է առագաստը փոթորիկ խնդրում։ Այս անակնկալը բանաստեղծության սիրտն է։

**Ո՞ւմ առագաստն է։** Նավաստի չենք տեսնում։ Առագաստն ինքն է «որոնում», «փախչում», «խնդրում»։ Ուստի հասկանալի է, որ խոսքն իրականում նավակի մասին չէ, այլ անհանգիստ մարդու, որին չի բավարարում հանդարտ կյանքը։ Երբ առարկան մեծ գաղափար է ներկայացնում, այն կոչվում է **խորհրդանիշ**։

**Հանգիստ՝ փոթորկի մե՞ջ։** Փոթորիկն ու հանգիստը հակադիր են։ «Կարծես» բառը ցույց է տալիս, որ բանաստեղծն ինքն էլ վստահ չէ՝ կարելի՞ է այնտեղ հանգիստ գտնել։ Պատասխան չի տալիս, հարցը թողնում է քեզ։

**Փոխառված առաջին տողը։** «Белеет парус одинокой» տողը Լերմոնտովից առաջ գրել էր բանաստեղծ Ալեքսանդր Բեստուժև-Մարլինսկին։ Լերմոնտովը վերցրել է այն ու դրա վրա կառուցել բոլորովին իր գործը։

## Բառարան

- **առագաստ** — կտավ, որը քամուց լցվելով շարժում է նավը
- **կայմ** — նավի բարձր սյունը, որից կախված են առագաստները
- **լազուր** — պարզ երկնքի վառ կապույտը
- **ըմբոստ** — չհնազանդվող, ապստամբ

## Մտածի՛ր

1. Կարո՞ղ է մարդ տխրել, երբ շուրջն ամեն ինչ լավ է։ Ի՞նչն է պակասում առագաստին։
2. Ի՞նչը կընտրեիր որպես հանգիստ մարդու խորհրդանիշ։ Իսկ անհանգի՞ստ մարդու։`,
      ru: `Михаил Лермонтов (1814–1841) написал «Парус» в 1832 году, когда ему было всего семнадцать лет. Напечатали стихотворение в 1841-м. Здесь сохранено старое написание некоторых слов: *одинокой*, *скрыпит*, *счастия*.

## Стихотворение

${sail}

## Читаем медленно

**Две строки — картина, две строки — мысль.** Возьми любую из трёх строф. Первые две строки — то, что видит глаз: парус в тумане, гнущаяся мачта, голубая вода и солнце. Последние две — то, что думает поэт. Три строфы похожи на три снимка одного моря.

**Погода меняется.** В первой строфе туман, во второй ветер, в третьей ясное, спокойное солнце. И как раз посреди покоя парус просит бури. В этой неожиданности — сердце стихотворения.

**Чей это парус?** Моряка мы не видим. Парус сам «ищет», «бежит», «просит». Поэтому легко догадаться, что речь не о лодке, а о беспокойном человеке, которому мало тихой жизни. Когда предмет обозначает большую мысль, его называют **символом**.

**Покой в бурях?** Буря и покой противоположны. Слова «как будто» показывают, что поэт и сам не уверен: можно ли найти там покой? Ответа он не даёт, а оставляет вопрос тебе.

**Чужая первая строка.** Строку «Белеет парус одинокой» ещё до Лермонтова написал поэт Александр Бестужев-Марлинский. Лермонтов взял её и построил на ней нечто совершенно своё.

## Слова

- **лазурь** — ярко-голубой цвет ясного неба
- **мачта** — высокий столб, на котором держатся паруса
- **кинуть** — здесь: покинуть, оставить
- **мятежный** — непокорный, не знающий покоя

## Подумай

1. Может ли человек грустить, когда вокруг всё хорошо? Чего не хватает парусу?
2. Что бы ты выбрал символом спокойного человека? А беспокойного?`,
    },
    [
      q(
        t("What is unexpected in the last verse of Lermontov's 'The Sail'?", "Ի՞նչն է անսպասելի Լերմոնտովի «Առագաստը» բանաստեղծության վերջին տանը։", "Что неожиданно в последней строфе «Паруса» Лермонтова?"),
        [t("The sail sinks", "Առագաստը խորտակվում է", "Парус тонет"), t("In calm, sunny weather the sail asks for a storm", "Խաղաղ, արևոտ եղանակին առագաստը փոթորիկ է խնդրում", "В тихую солнечную погоду парус просит бури"), t("The sail returns home", "Առագաստը տուն է վերադառնում", "Парус возвращается домой"), t("Snow begins to fall", "Ձյուն է գալիս", "Начинается снег")],
        1,
        t("Under it is bright water, over it the sun, and yet it is not content.", "Տակը պայծառ ջուր է, վրան՝ արև, բայց նա գոհ չէ։", "Под ним светлая вода, над ним солнце, а он не доволен."),
      ),
      q(
        t("What can the sail in Lermontov's poem be a symbol of?", "Ինչի՞ խորհրդանիշ կարող է լինել առագաստը Լերմոնտովի բանաստեղծության մեջ։", "Символом чего может быть парус у Лермонтова?"),
        [t("Of a good harvest", "Լավ բերքի", "Хорошего урожая"), t("Of a merchant's wealth", "Վաճառականի հարստության", "Богатства купца"), t("Of a cosy home", "Հարմարավետ տան", "Уютного дома"), t("Of a lonely, restless human soul", "Մարդու մենավոր, անհանգիստ հոգու", "Одинокой, беспокойной человеческой души")],
        3,
        t("The sail seeks, flees and begs, as only a person can.", "Առագաստը որոնում է, փախչում, խնդրում, ինչպես միայն մարդը կարող է։", "Парус ищет, бежит, просит — так может только человек."),
      ),
      q(
        t("How is each verse of Lermontov's 'The Sail' built?", "Ինչպե՞ս է կառուցված Լերմոնտովի «Առագաստը» բանաստեղծության ամեն տունը։", "Как построена каждая строфа «Паруса» Лермонтова?"),
        [t("First a picture of the sea, then a thought", "Նախ ծովի պատկեր, հետո միտք", "Сначала картина моря, потом мысль"), t("First a question, then an exact answer", "Նախ հարց, հետո ճշգրիտ պատասխան", "Сначала вопрос, потом точный ответ"), t("Only a conversation between two sailors", "Միայն երկու նավաստու զրույց", "Только разговор двух моряков")],
        0,
        t("Two lines show what is seen, and two lines tell what is thought.", "Երկու տողը ցույց է տալիս տեսածը, երկուսը՝ մտածածը։", "Две строки показывают увиденное, две передают мысль."),
      ),
      gap(
        t("Complete the thought about Lermontov's 'The Sail' with one word.", "Մեկ բառով լրացրո՛ւ միտքը Լերմոնտովի «Առագաստի» մասին։", "Дополни одним словом мысль о «Парусе» Лермонтова."),
        t("A thing that stands for a big idea, like Lermontov's sail, is called a ___.", "Մեծ գաղափար ներկայացնող առարկան, ինչպես Լերմոնտովի առագաստը, կոչվում է ___։", "Предмет, который обозначает большую мысль, как парус Лермонтова, называется ___."),
        [t("symbol", "խորհրդանիշ|սիմվոլ", "символом|символ")],
      ),
    ],
    15,
  ),
  lesson(
    "the-tyger",
    ["The Tyger — William Blake", "Վագրը — Ուիլյամ Բլեյք", "Тигр — Уильям Блейк"],
    {
      en: ["Read a poem made almost entirely of questions", "Hear the rhythm of the hammer", "Think about beauty and danger in one creature"],
      hy: ["Կարդալ գրեթե ամբողջովին հարցերից կազմված բանաստեղծություն", "Լսել մուրճի ռիթմը", "Մտածել, թե ինչպես են գեղեցկությունն ու վտանգը միանում մեկ էակի մեջ"],
      ru: ["Прочитать стихотворение, почти целиком состоящее из вопросов", "Услышать ритм молота", "Подумать о красоте и опасности в одном существе"],
    },
    {
      en: `William Blake (1757–1827) was an English poet, artist and engraver. He engraved his poems on copper plates together with the pictures, printed them and coloured them by hand. "The Tyger" is from the book "Songs of Experience" (1794). Blake wrote the word with a *y*, in the old way.

## The poem

${tyger}

## Reading it slowly

**A fire in the dark.** The tiger does not run or roar in this poem. It *burns*. Orange stripes glow among black trees, like flames in the night. The forest is not an ordinary one either: it is "the forests of the night".

**Only questions, no answers.** Count the question marks. The poet does not describe the tiger, he asks about the one who made it. What hand? What eye? What wings? The questions grow shorter and faster, as if he were out of breath.

**A blacksmith's workshop.** Look at the words *hammer, chain, furnace, anvil*. Blake imagines the maker of the tiger as a smith who forges a living creature in the fire. Read the fourth verse aloud and tap the beat on the table: *What the HAM-mer? WHAT the CHAIN?* You will hear the hammer.

**The Lamb.** Blake had an earlier book, "Songs of Innocence", with a gentle poem called "The Lamb". There a child asks: "Little Lamb, who made thee?" Now he asks the hardest question of all: did the same hand make both the lamb and the tiger, the gentle and the terrible?

**One word is changed.** The last verse repeats the first, but instead of "Could frame" the poet says "Dare frame". At the beginning he asks who was *able* to make such a creature. At the end he asks who was *brave* enough.

## Words to know

- **immortal** — living for ever
- **to frame** — here: to make, to give shape
- **symmetry** — when two halves match, like the stripes on a tiger's face
- **sinews** — the strong cords that join muscles to bones
- **anvil** — the iron block on which a smith hammers metal

## Think about it

1. The tiger is both beautiful and frightening. What else in nature is like that?
2. Why do you think Blake never answers his questions?`,
      hy: `Ուիլյամ Բլեյքը (1757–1827) անգլիացի բանաստեղծ, նկարիչ ու փորագրիչ էր։ Իր բանաստեղծությունները նկարների հետ փորագրում էր պղնձե թիթեղների վրա, տպում ու ձեռքով գունավորում։ «Վագրը» «Փորձառության երգեր» գրքից է (1794)։ Նախ՝ անգլերեն բնագիրը, հետո՝ այս հավելվածի համար արված թարգմանությունը. այն պահպանում է իմաստը, ոչ թե հանգերը։

## Բանաստեղծությունը

${tyger}

Վա՛գր, վա՛գր, որ վառվում ես պայծառ
գիշերվա անտառներում,
ո՞ր անմահ ձեռքը կամ աչքը
կարող էր կերտել քո ահեղ համաչափությունը։

Ո՞ր հեռու խորքերում կամ երկնքում
վառվեց քո աչքերի կրակը։
Ի՞նչ թևերով համարձակվեց նա սլանալ,
ո՞ր ձեռքը համարձակվեց բռնել այդ կրակը։

Ի՞նչ ուս և ի՞նչ արվեստ
կարող էր հյուսել քո սրտի ջլերը։
Եվ երբ սիրտդ սկսեց բաբախել,
ի՞նչ ահեղ ձեռք էր դա, ի՞նչ ահեղ ոտքեր։

Ի՞նչ մուրճ, ի՞նչ շղթա,
ո՞ր հնոցում էր քո ուղեղը։
Ի՞նչ սալ, ի՞նչ ահեղ բռունցք
համարձակվեց սեղմել այդ մահացու սարսափը։

Երբ աստղերը ցած նետեցին իրենց նիզակները
և երկինքը ոռոգեցին արցունքներով,
ժպտա՞ց նա՝ տեսնելով իր գործը։
Գառնուկին ստեղծո՞ղն էր, որ քեզ էլ ստեղծեց։

Վա՛գր, վա՛գր, որ վառվում ես պայծառ
գիշերվա անտառներում,
ո՞ր անմահ ձեռքը կամ աչքը
կհամարձակվի կերտել քո ահեղ համաչափությունը։

## Դանդաղ ընթերցում

**Կրակ խավարում։** Այս վագրը ո՛չ վազում է, ո՛չ մռնչում։ Նա *վառվում* է։ Նարնջագույն շերտերը բոցի պես շողում են սև ծառերի մեջ։ Անտառն էլ սովորական չէ. դա «գիշերվա անտառն» է։

**Միայն հարցեր, ոչ մի պատասխան։** Բանաստեղծը վագրին չի նկարագրում, նա հարցնում է ստեղծողի մասին։ Ո՞ր ձեռքը, ո՞ր աչքը, ի՞նչ թևեր։ Հարցերը գնալով կարճանում են ու արագանում, կարծես շունչը կտրվում է։

**Դարբնոց։** Տե՛ս բառերը՝ *մուրճ, շղթա, հնոց, սալ*։ Բլեյքը վագրի ստեղծողին պատկերացնում է որպես դարբին, որը կրակի մեջ կենդանի էակ է կռում։ Անգլերեն չորրորդ տունը կարդա՛ բարձրաձայն ու մատով խփի՛ր սեղանին. կլսես մուրճի հարվածները։

**Գառնուկը։** Բլեյքն ավելի վաղ մի գիրք ուներ՝ «Անմեղության երգեր», ուր կա «Գառնուկը» մեղմ բանաստեղծությունը։ Այնտեղ երեխան հարցնում է գառնուկին, թե ով է ստեղծել նրան։ Իսկ այստեղ հնչում է ամենադժվար հարցը. մի՞թե նույն ձեռքն է ստեղծել և՛ մեղմը, և՛ ահեղը։

**Մեկ բառ է փոխված։** Վերջին տունը կրկնում է առաջինը, բայց «կարող էր» (*could*) խոսքի տեղ դրված է «կհամարձակվի» (*dare*)։ Սկզբում հարցն այն է, թե ով էր *կարող* այդպիսի էակ ստեղծել, վերջում՝ թե ով *կհամարձակվեր*։

## Բառարան

- **կերտել** — վարպետորեն ստեղծել
- **համաչափություն** — երբ երկու կեսերը նման են իրար, ինչպես վագրի դեմքի շերտերը
- **ջիլ** — ամուր կապ, որ մկանը միացնում է ոսկորին
- **սալ** — երկաթե հենարան, որի վրա դարբինը կռում է մետաղը
- **հնոց** — ուժեղ կրակով վառարան

## Մտածի՛ր

1. Վագրը և՛ գեղեցիկ է, և՛ ահեղ։ Բնության մեջ էլ ի՞նչն է այդպիսին։
2. Քո կարծիքով՝ ինչո՞ւ Բլեյքը չի պատասխանում իր հարցերին։`,
      ru: `Уильям Блейк (1757–1827) — английский поэт, художник и гравёр. Стихи вместе с рисунками он гравировал на медных досках, печатал и раскрашивал от руки. «Тигр» вошёл в книгу «Песни опыта» (1794). Сначала идёт английский подлинник, а за ним перевод, сделанный для этого приложения: он сохраняет смысл, но не рифмы.

## Стихотворение

${tyger}

Тигр, тигр, горящий ярко
в лесах ночи,
чья бессмертная рука, чей взгляд
мог создать твою грозную соразмерность?

В каких далёких глубинах или небесах
горел огонь твоих глаз?
На каких крыльях посмел он взлететь?
Чья рука посмела схватить этот огонь?

Какое плечо, какое искусство
могло скрутить жилы твоего сердца?
И когда сердце твоё забилось,
что за грозная рука? что за грозная поступь?

Что за молот? Что за цепь?
В каком горне был твой мозг?
Что за наковальня? Чья страшная хватка
посмела сжать этот смертельный ужас?

Когда звёзды сбросили свои копья
и оросили небо слезами,
улыбнулся ли он, увидев свой труд?
Тот ли создал тебя, кто создал Ягнёнка?

Тигр, тигр, горящий ярко
в лесах ночи,
чья бессмертная рука, чей взгляд
посмеет создать твою грозную соразмерность?

## Читаем медленно

**Огонь во тьме.** Этот тигр не бежит и не рычит. Он *горит*. Рыжие полосы светятся среди чёрных деревьев, как пламя. И лес здесь необычный: это «леса ночи».

**Одни вопросы и ни одного ответа.** Поэт не описывает тигра, а спрашивает о том, кто его создал. Чья рука? Чей взгляд? Какие крылья? Вопросы становятся всё короче и быстрее, словно у него перехватывает дыхание.

**Кузница.** Посмотри на слова *молот, цепь, горн, наковальня*. Блейк представляет создателя тигра кузнецом, который куёт в огне живое существо. Прочитай четвёртую строфу по-английски вслух, отстукивая ритм по столу, и услышишь удары молота.

**Ягнёнок.** Раньше у Блейка вышла книга «Песни невинности» с нежным стихотворением «Ягнёнок». Там ребёнок спрашивает ягнёнка, кто его создал. А здесь звучит самый трудный вопрос: неужели одна и та же рука создала и кроткое, и страшное?

**Изменено одно слово.** Последняя строфа повторяет первую, но вместо «мог» (*could*) стоит «посмеет» (*dare*). Сначала поэт спрашивает, кто был *способен* создать такое существо, а в конце — кто *отважился*.

## Слова

- **соразмерность** — симметрия, когда половины подходят одна к другой, как полосы на морде тигра
- **горн** — кузнечная печь
- **наковальня** — железная опора, на которой куют металл
- **жилы** — здесь: крепкие связки, сухожилия

## Подумай

1. Тигр и прекрасен, и страшен. Что ещё в природе такое же?
2. Как ты думаешь, почему Блейк не отвечает на свои вопросы?`,
    },
    [
      q(
        t("Whom does Blake keep asking about in 'The Tyger'?", "Ո՞ւմ մասին է անընդհատ հարցնում Բլեյքը «Վագրը» բանաստեղծության մեջ։", "О ком всё время спрашивает Блейк в «Тигре»?"),
        [t("The one who made the tiger", "Նրա, ով ստեղծել է վագրին", "О том, кто создал тигра"), t("A hunter in the forest", "Անտառի որսորդի", "Об охотнике в лесу"), t("The owner of a zoo", "Կենդանաբանական այգու տիրոջ", "О владельце зверинца"), t("Another tiger", "Մեկ ուրիշ վագրի", "О другом тигре")],
        0,
        t("What hand, what eye, what shoulder: all the questions are about the maker.", "Ո՞ր ձեռքը, ո՞ր աչքը, ի՞նչ ուս. բոլոր հարցերն ստեղծողի մասին են։", "Чья рука, чей взгляд, какое плечо — все вопросы о создателе."),
      ),
      q(
        t("Why does Blake speak of a hammer, a furnace and an anvil in 'The Tyger'?", "Ինչո՞ւ է Բլեյքը «Վագրը» բանաստեղծության մեջ խոսում մուրճի, հնոցի ու սալի մասին։", "Почему Блейк говорит в «Тигре» о молоте, горне и наковальне?"),
        [t("The tiger lives next to a workshop", "Վագրն ապրում է արհեստանոցի կողքին", "Тигр живёт рядом с мастерской"), t("He is explaining how to make a cage", "Բացատրում է, թե ինչպես վանդակ պատրաստել", "Он объясняет, как сделать клетку"), t("He imagines the creation of the tiger as a blacksmith's work", "Վագրի ստեղծումը պատկերացնում է որպես դարբնի գործ", "Он представляет создание тигра как работу кузнеца")],
        2,
        t("The fiery creature seems to have been forged in fire.", "Հրեղեն էակը կարծես կռված է կրակի մեջ։", "Огненное существо словно выковано в огне."),
      ),
      q(
        t("What does the question about the Lamb mean in Blake's 'The Tyger'?", "Ի՞նչ է նշանակում Գառնուկի մասին հարցը Բլեյքի «Վագրը» բանաստեղծության մեջ։", "Что означает вопрос о Ягнёнке в «Тигре» Блейка?"),
        [t("Who will win a fight?", "Ո՞վ կհաղթի կռվում", "Кто победит в схватке?"), t("Could one creator make both the gentle and the terrible?", "Կարո՞ղ էր նույն արարիչը ստեղծել և՛ մեղմը, և՛ ահեղը", "Мог ли один творец создать и кроткое, и страшное?"), t("What do tigers eat?", "Ի՞նչ են ուտում վագրերը", "Чем питаются тигры?"), t("Where do lambs live?", "Որտե՞ղ են ապրում գառները", "Где живут ягнята?")],
        1,
        t("Lamb and tiger stand for the two sides of the world, and the poet wonders at both.", "Գառնուկն ու վագրն աշխարհի երկու կողմերն են, և բանաստեղծը զարմանում է երկուսի վրա էլ։", "Ягнёнок и тигр — две стороны мира, и поэт изумляется обеим."),
      ),
      match(
        t("Match the words used in Blake's 'The Tyger' with their meanings.", "Միացրո՛ւ Բլեյքի «Վագրը» բանաստեղծության բառերն իրենց իմաստներին։", "Соедини слова из «Тигра» Блейка с их значениями."),
        [[t("anvil", "սալ", "наковальня"), t("the block on which a smith works metal", "հենարան, որի վրա դարբինը մետաղ է կռում", "опора, на которой кузнец куёт металл")], [t("furnace", "հնոց", "горн"), t("a very hot oven for metal", "մետաղի համար շատ տաք վառարան", "очень жаркая печь для металла")], [t("symmetry", "համաչափություն", "соразмерность"), t("when two halves match", "երբ երկու կեսերը նման են իրար", "когда две половины подходят друг другу")], [t("immortal", "անմահ", "бессмертный"), t("living for ever", "հավերժ ապրող", "живущий вечно")]],
      ),
    ],
    20,
  ),
];
