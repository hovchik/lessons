import { gap, lesson, match, q, t } from "../../types";
import { verse } from "./kit";
import { en, hy, ru } from "./page";

const invictus = verse(`
Out of the night that covers me,
Black as the pit from pole to pole,
I thank whatever gods may be
For my unconquerable soul.

In the fell clutch of circumstance
I have not winced nor cried aloud.
Under the bludgeonings of chance
My head is bloody, but unbowed.

Beyond this place of wrath and tears
Looms but the Horror of the shade,
And yet the menace of the years
Finds, and shall find, me unafraid.

It matters not how strait the gate,
How charged with punishments the scroll,
I am the master of my fate:
I am the captain of my soul.`);

const prophet = verse(`
Духовной жаждою томим,
В пустыне мрачной я влачился, —
И шестикрылый серафим
На перепутье мне явился.
Перстами легкими как сон
Моих зениц коснулся он.
Отверзлись вещие зеницы,
Как у испуганной орлицы.
Моих ушей коснулся он, —
И их наполнил шум и звон:
И внял я неба содроганье,
И горний ангелов полет,
И гад морских подводный ход,
И дольней лозы прозябанье.
И он к устам моим приник,
И вырвал грешный мой язык,
И празднословный и лукавый,
И жало мудрыя змеи
В уста замершие мои
Вложил десницею кровавой.
И он мне грудь рассек мечом,
И сердце трепетное вынул,
И угль, пылающий огнем,
Во грудь отверстую водвинул.
Как труп в пустыне я лежал,
И бога глас ко мне воззвал:
«Восстань, пророк, и виждь, и внемли,
Исполнись волею моей,
И, обходя моря и земли,
Глаголом жги сердца людей».`);

const prophetShort = verse(`
Духовной жаждою томим,
В пустыне мрачной я влачился, —
И шестикрылый серафим
На перепутье мне явился.`);

const joy = verse(`
Տո՜ւր ինծի, Տե՜ր, ուրախությունն անանձնական.
Ծաղիկներո՜ւ պես զայն ժողվեմ ճամբուս վրան՝
Նայվածքներուն մեջ ամենուն և ամեն օր։

Տո՜ւր ինծի, Տե՜ր, ուրախությունն անանձնական.
Զանգակներո՜ւ պես զայն կախեմ ամեն դըրան՝
Ու զերթ նարոտ ամեն դըրան զայն պսակեմ։

Տո՜ւր ինծի, Տե՜ր, ուրախությունն անանձնական.
Ճրագներու պես զայն բոցեմ բազմաստեղնյան՝
Խավարին մեջ ամեն երդ ու խրճիթներու։

Տո՜ւր ինծի, Տե՜ր, ուրախությունն անանձնական,
Ու չըլլա որ ուրիշներու կոծն ու կական
Խեղդել ուզեմ ջրվեժին մեջ դափիս ձայնին։

Տո՜ւր ինծի, Տե՜ր, ուրախությունն անանձնական.
Զայն իբր անձրև ցողեմ ամեն դաշտին վըրան,
Զայն իբր արև բաշխեմ ամեն հորիզոնի։`);

const joyShort = verse(`
Տո՜ւր ինծի, Տե՜ր, ուրախությունն անանձնական.
Զայն իբր անձրև ցողեմ ամեն դաշտին վըրան,
Զայն իբր արև բաշխեմ ամեն հորիզոնի։`);

export const poetry = [
  lesson(
    "invictus",
    ["Invictus — William Ernest Henley", "Invictus («Անպարտելի») — Ուիլյամ Էռնեստ Հենլի", "Invictus («Непокорённый») — Уильям Эрнест Хенли"],
    {
      en: ["Read a poem about courage in illness", "Explain its images of night, gate, scroll and captain"],
      hy: ["Կարդալ հիվանդության մեջ արիության մասին բանաստեղծություն", "Բացատրել գիշերվա, դարպասի, մագաղաթի և նավապետի պատկերները"],
      ru: ["Прочитать стихотворение о мужестве в болезни", "Объяснить образы ночи, врат, свитка и капитана"],
    },
    {
      en: en(
        "The English poet William Ernest Henley (1849–1903) had tuberculosis of the bone from boyhood. One leg was amputated, and the surgeon Joseph Lister fought for a long time in an Edinburgh hospital to save the other. There, in 1875, Henley wrote these lines. They were printed later, and the Latin title *Invictus*, 'unconquered', was added by an editor.",
        `
${invictus}

### How to read it

The poem moves in four steps. In the first stanza the speaker stands in total darkness and still says thank you, not for help but for his own soul. In the second he looks back: circumstance is a hand that clutches, chance is a club that beats, and he admits the blood on his head. In the third he looks forward, to death and the coming years. In the last he looks at himself.

Notice that the poem does not say "I feel no pain". It says that pain does not decide who he is. That is the difference between a boast and courage.

The strait (narrow) gate and the scroll with punishments come from the Bible: the narrow gate leads to life, and a scroll holds the record of a person's deeds. Henley answers both with two short, almost equal lines, like two strokes of a bell.`,
        ["**fell** — here: cruel, terrible", "**to wince** — to twist one's face or draw back from pain", "**bludgeoning** — a heavy blow with a club", "**unbowed** — not bent down, not defeated", "**strait** — an old word for narrow"],
        ["Can a person be captain of his soul if he cannot rule events? What is the difference?", "Does being strong mean never asking for help? Remember the surgeon who treated Henley."],
      ),
      hy: hy(
        "Անգլիացի բանաստեղծ Ուիլյամ Էռնեստ Հենլին (1849–1903) մանկուց ոսկորի տուբերկուլոզ ուներ։ Մի ոտքն անդամահատել էին, իսկ մյուսը փրկելու համար վիրաբույժ Ջոզեֆ Լիստերը երկար պայքարեց Էդինբուրգի հիվանդանոցում։ Հենց այնտեղ՝ 1875-ին, Հենլին գրեց այս տողերը։ Դրանք տպագրվեցին ավելի ուշ, իսկ լատիներեն *Invictus* («անպարտելի») վերնագիրն ավելացրել է խմբագիրը։",
        `
### Բնագիրը

${invictus}

### Թարգմանություն այս հավելվածի համար

${verse(`
Գիշերվա միջից, որ ինձ պատել է,
Սև, ինչպես անդունդ բևեռից բևեռ,
Շնորհակալ եմ, ինչ աստված էլ լինի,
Իմ անպարտելի հոգու համար։

Պատահարների դաժան ճանկերում
Ես չեմ կծկվել, չեմ գոչել ցավից։
Բախտի մահակի հարվածների տակ
Գլուխս արնոտ է, բայց խոնարհված չէ։

Այս բարկության ու արցունքի վայրից
Այն կողմ միայն ստվերի սարսափն է,
Բայց տարիների սպառնալիքն ինձ
Անվախ է գտնում և անվախ կգտնի։

Կարևոր չէ, թե դարպասն ինչքան նեղ է,
Պատիժներով ինչքան լի է մագաղաթը.
Ե՛ս եմ տերը իմ ճակատագրի,
Ե՛ս եմ իմ հոգու նավապետը։`)}

### Ինչպես կարդալ

Բանաստեղծությունը չորս քայլ է անում։ Առաջին տան մեջ խոսողը կատարյալ մթության մեջ է և շնորհակալություն է հայտնում ոչ թե օգնության, այլ իր հոգու համար։ Երկրորդում հետ է նայում. պատահարը ճանկող ձեռք է, բախտը՝ մահակ, և նա չի թաքցնում գլխի արյունը։ Երրորդում առաջ է նայում՝ դեպի մահն ու գալիք տարիները։ Վերջինում նայում է ինքն իրեն։

Ուշադրություն դարձրո՛ւ. նա չի ասում «ցավ չեմ զգում»։ Ասում է, որ ցավը չի որոշում, թե ով է ինքը։ Դա է պարծենալու և արիության տարբերությունը։

Նեղ դարպասն ու մագաղաթը Աստվածաշնչից են գալիս. նեղ դուռը տանում է դեպի կյանք, իսկ մագաղաթի վրա գրված են մարդու գործերը։`,
        ["**անդունդ** — անհատակ խորություն", "**մահակ** — հաստ փայտ հարվածելու համար", "**խոնարհված** — կռացած, հաղթված", "**մագաղաթ** — մշակված կաշի, որի վրա հնում գրում էին"],
        ["Կարո՞ղ է մարդն իր հոգու նավապետը լինել, եթե դեպքերին իշխել չի կարող։ Ո՞րն է տարբերությունը։", "Ուժեղ լինելը նշանակո՞ւմ է երբեք օգնություն չխնդրել։ Հիշի՛ր Հենլիին բուժող վիրաբույժին։"],
      ),
      ru: ru(
        "Английский поэт Уильям Эрнест Хенли (1849–1903) с детства болел туберкулёзом костей. Одну ногу ему ампутировали, а за вторую хирург Джозеф Листер долго боролся в эдинбургской больнице. Там в 1875 году Хенли и написал эти строки. Напечатали их позже, а латинское название *Invictus* — «непокорённый» — добавил редактор.",
        `
### Оригинал

${invictus}

### Перевод для этого приложения

${verse(`
Из ночи, что меня накрыла,
Чёрной, как бездна, от полюса до полюса,
Благодарю богов, какие б ни были они,
За непокорную мою душу.

В жестоких лапах обстоятельств
Я не дрогнул и не вскрикнул.
Под ударами дубины случая
Моя голова в крови, но не склонилась.

За этим местом гнева и слёз
Маячит лишь ужас тени,
Но угроза грядущих лет
Находит и найдёт меня бесстрашным.

Неважно, как узки врата,
Как полон карами свиток:
Я — господин своей судьбы,
Я — капитан своей души.`)}

### Как читать

Стихотворение делает четыре шага. В первой строфе говорящий стоит в полной темноте и всё-таки благодарит — не за помощь, а за собственную душу. Во второй он оглядывается назад: обстоятельства — это хватающая лапа, случай — дубина, и он не скрывает крови на голове. В третьей он смотрит вперёд, на смерть и грядущие годы. В последней — на самого себя.

Заметь: он не говорит «мне не больно». Он говорит, что боль не решает, кто он такой. В этом разница между хвастовством и мужеством.

Узкие врата и свиток пришли из Библии: узкие врата ведут к жизни, а в свитке записаны дела человека.`,
        ["**непокорённый** — тот, кого не удалось победить", "**дубина** — толстая палка для удара", "**врата** — старинное слово: ворота", "**свиток** — свёрнутая в трубку рукопись", "**кара** — наказание"],
        ["Может ли человек быть капитаном своей души, если не властен над событиями? В чём разница?", "Значит ли быть сильным никогда не просить о помощи? Вспомни хирурга, который лечил Хенли."],
      ),
    },
    [
      q(
        t("In Henley's 'Invictus', what does 'My head is bloody, but unbowed' mean?", "Հենլիի «Invictus» բանաստեղծության մեջ ի՞նչ է նշանակում «Գլուխս արնոտ է, բայց խոնարհված չէ»։", "Что значит в стихотворении Хенли «Invictus» строка «Моя голова в крови, но не склонилась»?"),
        [t("He won a fight in the street", "Նա հաղթել է փողոցային կռվում", "Он победил в уличной драке"), t("He suffers, but does not give up", "Նա տառապում է, բայց չի հանձնվում", "Он страдает, но не сдаётся"), t("He feels no pain at all", "Նա ընդհանրապես ցավ չի զգում", "Он совсем не чувствует боли"), t("He is too proud to greet people", "Նա շատ գոռոզ է մարդկանց բարևելու համար", "Он слишком горд, чтобы кланяться людям")],
        1,
        t("The blood admits the pain; the raised head shows his spirit.", "Արյունն ընդունում է ցավը, իսկ բարձր գլուխը ցույց է տալիս ոգին։", "Кровь признаёт боль, а поднятая голова показывает силу духа."),
      ),
      q(
        t("In Henley's 'Invictus', what can the speaker control?", "Հենլիի «Invictus»-ում ինչի՞ն կարող է իշխել խոսողը։", "Над чем властен герой стихотворения Хенли «Invictus»?"),
        [t("The years to come", "Գալիք տարիներին", "Над грядущими годами"), t("The night around him", "Շրջապատող գիշերին", "Над окружающей ночью"), t("How he himself meets what happens", "Նրան, թե ինքն ինչպես է դիմավորում կատարվածը", "Над тем, как он сам встречает происходящее")],
        2,
        t("Chance strikes as it wants; the answer belongs to him.", "Բախտը հարվածում է՝ ինչպես ուզում է, բայց պատասխանն իրենն է։", "Случай бьёт, как хочет, но ответ принадлежит ему."),
      ),
      q(
        t("What image do the words 'captain of my soul' in Henley's 'Invictus' create?", "Ի՞նչ պատկեր են ստեղծում «իմ հոգու նավապետը» խոսքերը Հենլիի «Invictus»-ում։", "Какой образ создают слова «капитан своей души» в «Invictus» Хенли?"),
        [t("Life is a voyage and he steers it himself", "Կյանքը նավարկություն է, և նա ինքն է վարում նավը", "Жизнь — плавание, и он сам ведёт корабль"), t("He dreams of joining the navy", "Նա երազում է նավատորմ մտնել", "Он мечтает служить на флоте"), t("He gives orders to other people", "Նա հրամաններ է տալիս ուրիշներին", "Он командует другими людьми")],
        0,
        t("A captain cannot command the storm, but he holds the course.", "Նավապետը փոթորկին չի հրամայում, բայց ուղղությունը պահում է։", "Капитан не командует бурей, но держит курс."),
      ),
      match(
        t("Match the images of Henley's 'Invictus' with their meaning.", "Միացրո՛ւ Հենլիի «Invictus»-ի պատկերներն ու իմաստը։", "Соедини образы «Invictus» Хенли с их значением."),
        [
          [t("the night", "գիշեր", "ночь"), t("suffering and illness", "տառապանք ու հիվանդություն", "страдание и болезнь")],
          [t("the club", "մահակ", "дубина"), t("the blows of chance", "բախտի հարվածներ", "удары случая")],
          [t("the scroll", "մագաղաթ", "свиток"), t("the list of punishments", "պատիժների ցանկ", "список наказаний")],
        ],
      ),
    ],
    15,
  ),
  lesson(
    "the-prophet",
    ["The Prophet — Alexander Pushkin", "Մարգարեն — Ալեքսանդր Պուշկին", "Пророк — Александр Пушкин"],
    {
      en: ["Follow the change of an ordinary man into a prophet", "Understand Pushkin's idea of the poet's task"],
      hy: ["Հետևել, թե ինչպես է սովորական մարդը մարգարե դառնում", "Հասկանալ Պուշկինի պատկերացումը բանաստեղծի առաքելության մասին"],
      ru: ["Проследить превращение обычного человека в пророка", "Понять мысль Пушкина о призвании поэта"],
    },
    {
      en: en(
        "Alexander Pushkin (1799–1837) wrote *The Prophet* in 1826, in the year when friends of his were punished for the December uprising. The scene recalls Chapter 6 of the biblical Book of Isaiah, where a seraph touches the prophet's lips with a burning coal.",
        `
### The beginning in Russian

${prophetShort}

### Translation for this app

${verse(`
Tormented by a thirst of spirit,
I dragged myself through a dark desert,
And a six-winged seraph
Appeared to me where the ways cross.
With fingers light as sleep
He touched the pupils of my eyes.
My eyes, foreseeing, opened wide
Like those of a startled eagle.
He touched my ears,
And they were filled with noise and ringing:
And I heard the shudder of the sky,
The flight of angels in the heights,
The creatures moving under the sea,
The vine growing in the valley.
And he bent down to my mouth
And tore out my sinful tongue,
Idle in talk and cunning,
And with a hand covered in blood
He placed between my silent lips
The sting of a wise serpent.
And he cut open my breast with a sword
And took out my trembling heart,
And into the open breast he set
A coal that blazed with fire.
Like a dead man I lay in the desert,
And the voice of God called to me:
"Arise, O prophet, see and hear,
Be filled with my will,
And, passing over seas and lands,
Burn with the word the hearts of people."`)}

### How to read it

Read it as a chain of gifts, each of which hurts more than the last. The eyes and the ears are only touched. The tongue is torn out. The heart is replaced by fire. To see and hear everything is not enough; one must also give up idle words, and then feel so strongly that others catch fire.

In the last lines everything turns round. The man who crawled through the desert must walk across the whole world. The Russian text uses many solemn old words from the language of the church, so it sounds like a page of Scripture. Many readers have understood the prophet as an image of the poet.`,
        ["**prophet** — a person who speaks to people in God's name", "**seraph** — one of the highest angels, with six wings", "**cunning** — sly, able to deceive", "**serpent** — an old word for a snake, a sign of wisdom in the Bible"],
        ["Why is the hero given a serpent's sting instead of a sweeter voice?", "Whose words have 'burned' your heart: a writer's, a teacher's, a friend's?"],
      ),
      hy: hy(
        "Ալեքսանդր Պուշկինը (1799–1837) «Մարգարեն» գրել է 1826-ին՝ այն տարում, երբ նրա ընկերներից շատերը պատժվեցին դեկտեմբերյան ապստամբության համար։ Տեսարանը հիշեցնում է Աստվածաշնչի Եսայու մարգարեության 6-րդ գլուխը, որտեղ սերովբեն կրակե ածուխով դիպչում է մարգարեի շուրթերին։",
        `
### Սկիզբը ռուսերեն

${prophetShort}

### Թարգմանություն այս հավելվածի համար

${verse(`
Հոգու ծարավից տանջված՝
Քարշ էի գալիս մռայլ անապատով,
Եվ վեցթևանի մի սերովբե
Խաչմերուկին ինձ երևաց։
Երազի պես թեթև մատներով
Նա դիպավ իմ աչքերին,
Եվ բացվեցին աչքերս գուշակ,
Ինչպես վախեցած արծվի աչքերը։
Նա դիպավ իմ ականջներին,
Եվ լցվեցին դրանք աղմուկով ու ղողանջով.
Ու լսեցի ես երկնքի սարսուռը,
Հրեշտակների թռիչքը բարձրում,
Ծովային գազանների ընթացքը ջրի տակ
Եվ որթի աճելը հովտում։
Նա հպվեց իմ շուրթերին
Ու պոկեց մեղավոր լեզուս,
Դատարկախոս ու նենգ,
Եվ արյունոտ իր աջով
Սառած շուրթերիս մեջ դրեց
Իմաստուն օձի խայթոցը։
Սրով նա կուրծքս ճեղքեց
Ու հանեց դողացող սիրտս,
Եվ բացված կրծքիս մեջ դրեց
Կրակով բոցկլտացող ածուխ։
Դիակի պես պառկած էի անապատում,
Եվ Աստծո ձայնն ինձ կանչեց.
«Ելի՛ր, մարգարե՛, տե՛ս և լսի՛ր,
Լցվի՛ր իմ կամքով
Եվ, ծով ու ցամաք շրջելով,
Խոսքով այրի՛ր մարդկանց սրտերը»։`)}

### Ինչպես կարդալ

Կարդա՛ սա որպես պարգևների շղթա, որոնցից ամեն հաջորդը նախորդից ցավոտ է։ Աչքերին ու ականջներին սերովբեն միայն դիպչում է։ Լեզուն պոկում է։ Սրտի տեղը կրակ է դնում։ Ամեն ինչ տեսնելն ու լսելը քիչ է. պետք է հրաժարվել դատարկ խոսքից, հետո այնպես զգալ, որ ուրիշներն էլ բռնկվեն։

Վերջին տողերում ամեն ինչ շրջվում է։ Անապատով քարշ եկողը պիտի անցնի ամբողջ աշխարհով։ Ռուսերեն բնագրում շատ են հին, հանդիսավոր՝ եկեղեցական լեզվից եկած բառերը, և բանաստեղծությունը հնչում է Սուրբ Գրքի էջի պես։ Շատ ընթերցողներ մարգարեի մեջ բանաստեղծի կերպարն են տեսել։`,
        ["**մարգարե** — մարդ, որը խոսում է Աստծո անունից", "**սերովբե** — վեց թև ունեցող բարձրագույն հրեշտակ", "**նենգ** — խաբող, խորամանկ", "**որթ** — խաղողի տունկ", "**աջ** — այստեղ՝ աջ ձեռք"],
        ["Ինչո՞ւ է հերոսը ստանում օձի խայթոց, ոչ թե ավելի քաղցր ձայն։", "Ո՞ւմ խոսքերն են «այրել» քո սիրտը՝ գրողի՞, ուսուցչի՞, ընկերո՞ջ։"],
      ),
      ru: ru(
        "Александр Пушкин (1799–1837) написал «Пророка» в 1826 году — в том самом году, когда его друзей наказали за декабрьское восстание. Сцена напоминает 6-ю главу библейской Книги пророка Исаии, где серафим касается уст пророка горящим углём.",
        `
${prophet}

### Как читать

Читай это как цепочку даров, каждый из которых больнее предыдущего. Глаз и ушей серафим только касается. Язык он вырывает. Вместо сердца кладёт огонь. Всё увидеть и услышать мало: надо отказаться от пустых слов, а потом чувствовать так сильно, чтобы загорались другие.

В последних строках всё переворачивается. Тот, кто влачился по пустыне, должен пройти весь мир. В стихах много торжественных старых слов, пришедших из церковнославянского языка, поэтому они звучат как страница Писания. Многие читатели видели в пророке образ поэта.`,
        ["**зеницы** — глаза, зрачки", "**горний** — небесный, находящийся в вышине", "**дольней лозы прозябанье** — рост лозы в долине («прозябать» здесь значит «прорастать»)", "**десница** — правая рука", "**виждь и внемли** — смотри и слушай", "**глагол** — здесь: слово"],
        ["Почему герою даётся жало змеи, а не более сладкий голос?", "Чьи слова «жгли» твоё сердце: писателя, учителя, друга?"],
      ),
    },
    [
      q(
        t("In Pushkin's 'The Prophet', what is the hero like before he meets the seraph?", "Պուշկինի «Մարգարեն» բանաստեղծության մեջ ինչպիսի՞ն է հերոսը սերովբեին հանդիպելուց առաջ։", "Каким был герой «Пророка» Пушкина до встречи с серафимом?"),
        [t("Tired and longing for meaning", "Հոգնած և իմաստի ծարավ", "Измученным и жаждущим смысла"), t("Proud of his fame", "Իր փառքով հպարտ", "Гордым своей славой"), t("A soldier on the march", "Արշավի ելած զինվոր", "Солдатом в походе"), t("A sleeping child", "Քնած երեխա", "Спящим ребёнком")],
        0,
        t("The first line speaks of a 'thirst of spirit'.", "Առաջին տողը խոսում է «հոգու ծարավի» մասին։", "Первая строка говорит о «духовной жажде»."),
      ),
      q(
        t("In Pushkin's 'The Prophet', why does the seraph tear out the hero's tongue?", "Ինչո՞ւ է սերովբեն պոկում հերոսի լեզուն Պուշկինի «Մարգարեն» բանաստեղծության մեջ։", "Почему в «Пророке» Пушкина серафим вырывает язык героя?"),
        [t("To make him silent for ever", "Որ նա հավիտյան լռի", "Чтобы он замолчал навсегда"), t("To punish him for shouting at God", "Որ պատժի Աստծո վրա գոռալու համար", "Чтобы наказать за крик на Бога"), t("So that he cannot call for help", "Որ չկարողանա օգնություն կանչել", "Чтобы он не мог позвать на помощь"), t("Because it was idle and false, and he must speak wisely", "Որովհետև դատարկախոս ու նենգ էր, իսկ նա պիտի իմաստուն խոսի", "Потому что он был празднословным и лукавым, а говорить надо мудро")],
        3,
        t("In its place he receives the sting of a wise serpent.", "Դրա փոխարեն նա ստանում է իմաստուն օձի խայթոցը։", "Вместо него он получает жало мудрой змеи."),
      ),
      q(
        t("What task does the hero receive at the end of Pushkin's 'The Prophet'?", "Ի՞նչ հանձնարարություն է ստանում հերոսը Պուշկինի «Մարգարեն» բանաստեղծության վերջում։", "Какое поручение получает герой в конце «Пророка» Пушкина?"),
        [t("To stay in the desert and pray", "Մնալ անապատում և աղոթել", "Остаться в пустыне и молиться"), t("To move people's hearts with his word", "Խոսքով հուզել մարդկանց սրտերը", "Словом воспламенять сердца людей"), t("To set fire to cities", "Հրկիզել քաղաքները", "Поджигать города")],
        1,
        t("The fire is a metaphor: words must wake people's feelings.", "Կրակը փոխաբերություն է. խոսքը պիտի արթնացնի մարդկանց զգացումները։", "Огонь здесь метафора: слово должно будить чувства."),
      ),
      match(
        t("In Pushkin's 'The Prophet', match each part of the body with its change.", "Պուշկինի «Մարգարեն» բանաստեղծության մեջ միացրո՛ւ մարմնի մասն ու փոփոխությունը։", "Соедини в «Пророке» Пушкина часть тела и её превращение."),
        [
          [t("eyes", "աչքեր", "глаза"), t("open like an eagle's", "բացվում են արծվի պես", "открываются, как у орлицы")],
          [t("ears", "ականջներ", "уши"), t("hear the sky and the sea", "լսում են երկինքն ու ծովը", "слышат небо и море")],
          [t("tongue", "լեզու", "язык"), t("becomes a serpent's sting", "դառնում է օձի խայթոց", "становится жалом змеи")],
          [t("heart", "սիրտ", "сердце"), t("becomes a burning coal", "դառնում է վառվող ածուխ", "становится пылающим углём")],
        ],
      ),
    ],
    15,
  ),
  lesson(
    "selfless-joy",
    ["Give Me, Lord, a Joy — Misak Metsarents", "Տո՜ւր ինծի, Տե՜ր — Միսաք Մեծարենց", "Дай мне, Господи — Мисак Мецаренц"],
    {
      en: ["Understand what 'selfless joy' means", "Notice how repetition and comparisons work"],
      hy: ["Հասկանալ, թե ինչ է «անանձնական ուրախությունը»", "Նկատել կրկնության և համեմատությունների դերը"],
      ru: ["Понять, что такое «неличная» радость", "Заметить, как работают повтор и сравнения"],
    },
    {
      en: en(
        "Misak Metsarents (1886–1908) wrote in Western Armenian. He died of tuberculosis in Constantinople at the age of twenty-two, leaving two small books of poems. These are five of the many three-line stanzas of the poem.",
        `
### One stanza in Armenian

${joyShort}

### Translation for this app

${verse(`
Give me, O Lord, a joy that is not mine alone:
Like flowers let me gather it along my road,
In the eyes of everyone, and every day.

Give me, O Lord, a joy that is not mine alone:
Like little bells let me hang it on every door,
And like a festive cord crown every door with it.

Give me, O Lord, a joy that is not mine alone:
Like many-branching lamps let me set it aflame
Within the dark of every roof and every hut.

Give me, O Lord, a joy that is not mine alone,
And never let me wish to drown the cries of others
Beneath the waterfall of my own tambourine.

Give me, O Lord, a joy that is not mine alone:
Like rain let me sprinkle it over every field,
Like sun let me share it out to every horizon.`)}

### How to read it

A prayer usually asks for something for oneself. This one asks for joy, but with a condition: *anandznakan*, 'not personal', not belonging to me alone. The young man who writes it is seriously ill, yet he does not mention himself at all.

Every stanza begins with the same line, as a bell returns to the same note. After it the picture changes: flowers, bells, lamps, rain, sun. Together they move outward, from the road to the door, from the door to the dark hut, from the hut to the field and the whole horizon.

One stanza is a warning. It is possible to be merry so loudly that one no longer hears another person weeping. The poet asks to be kept from that kind of joy.`,
        ["**selfless** — thinking of others more than of oneself", "**hut** — a small, poor house", "**tambourine** — a small drum with bells, shaken or struck by hand", "**horizon** — the line where the earth seems to meet the sky"],
        ["Can joy grow bigger when it is shared? Give an example from your life.", "Which comparison would you add to the poem? Write one three-line stanza of your own."],
      ),
      hy: hy(
        "Միսաք Մեծարենցը (1886–1908) գրել է արևմտահայերեն։ Նա թոքախտից մահացել է Կոստանդնուպոլսում քսաներկու տարեկանում՝ թողնելով բանաստեղծությունների երկու փոքրիկ գիրք։ Այստեղ բանաստեղծության բազմաթիվ եռատող տներից հինգն են՝ բնագրով, նոր ուղղագրությամբ։",
        `
${joy}

### Պարզ խոսքով

Տո՛ւր ինձ, Տե՛ր, մի ուրախություն, որը միայն իմը չլինի։ Թող այն ծաղիկների պես հավաքեմ ճամփիս վրա՝ բոլորի հայացքներում, ամեն օր։ Թող զանգակների պես կախեմ ամեն դռան և նարոտի պես զարդարեմ ամեն դուռ։ Թող բազմաճյուղ ճրագների պես վառեմ այն ամեն երդիկի ու խրճիթի խավարում։ Եվ թող չլինի, որ ուզենամ ուրիշների լացը խեղդել իմ դափի ձայնի ջրվեժում։ Թող անձրևի պես ցողեմ այն բոլոր դաշտերին և արևի պես բաշխեմ բոլոր հորիզոններին։

### Ինչպես կարդալ

Աղոթքի մեջ մարդ սովորաբար իր համար է մի բան խնդրում։ Այս աղոթքն ուրախություն է խնդրում, բայց մի պայմանով՝ *անանձնական*, այսինքն՝ ոչ միայն իմը։ Գրողը ծանր հիվանդ երիտասարդ է, բայց իր մասին ոչ մի խոսք չի ասում։

Ամեն տուն սկսվում է նույն տողով, ինչպես զանգը, որ վերադառնում է նույն հնչյունին։ Հետո պատկերը փոխվում է՝ ծաղիկներ, զանգակներ, ճրագներ, անձրև, արև։ Պատկերները գնալով լայնանում են՝ ճամփից դեպի դուռը, դռնից դեպի մութ խրճիթը, խրճիթից դեպի դաշտն ու ամբողջ հորիզոնը։

Մի տունը զգուշացում է։ Կարելի է այնպես բարձր ուրախանալ, որ այլևս չլսես ուրիշի լացը։ Բանաստեղծը խնդրում է իրեն հեռու պահել այդպիսի ուրախությունից։`,
        ["**անանձնական** — ոչ անձնական, ուրիշներինը նույնպես", "**զերթ** — ինչպես, նման", "**նարոտ** — գունավոր հյուսված թել, որ կապում էին տոնի կամ հարսանիքի ժամանակ", "**երդ (երդիկ)** — հին տան տանիքի բացվածք", "**կոծ ու կական** — բարձրաձայն լաց ու ողբ", "**դափ** — հարվածային նվագարան"],
        ["Կարո՞ղ է ուրախությունն աճել, երբ այն կիսում ես։ Օրինակ բե՛ր քո կյանքից։", "Ի՞նչ համեմատություն կավելացնեիր։ Գրի՛ր քո եռատող տունը։"],
      ),
      ru: ru(
        "Мисак Мецаренц (1886–1908) писал на западноармянском языке. Он умер от туберкулёза в Константинополе в двадцать два года, оставив две небольшие книги стихов. Здесь пять из многих трёхстрочных строф стихотворения.",
        `
### Одна строфа по-армянски

${joyShort}

### Перевод для этого приложения

${verse(`
Дай мне, Господи, радость не для меня одного:
Пусть, как цветы, собираю её на пути
Во взглядах у всех — и так каждый день.

Дай мне, Господи, радость не для меня одного:
Пусть, как бубенчик, повешу её на каждую дверь
И праздничной нитью каждую дверь увенчаю.

Дай мне, Господи, радость не для меня одного:
Пусть, как светильник ветвистый, зажгу я её
В потёмках под каждою кровлей, в лачуге любой.

Дай мне, Господи, радость не для меня одного,
И пусть никогда не захочется мне заглушить
Чужие рыданья под грохот бубна моего.

Дай мне, Господи, радость не для меня одного:
Пусть, как дождём, окроплю ею каждое поле,
Как солнце, раздам её всем горизонтам.`)}

### Как читать

В молитве человек обычно просит что-то для себя. Здесь он просит радости, но с условием: *ананцнакан* — «неличной», не только моей. Пишет это тяжело больной юноша, и о себе он не говорит ни слова.

Каждая строфа начинается одной и той же строкой, как колокол возвращается к той же ноте. Потом картина меняется: цветы, бубенчики, светильники, дождь, солнце. Картины становятся всё шире: от дороги к двери, от двери к тёмной лачуге, от лачуги к полю и всему горизонту.

Одна строфа — предостережение. Можно веселиться так громко, что перестанешь слышать чужой плач. От такой радости поэт просит его уберечь.`,
        ["**бубенчик** — маленький звонкий шарик с дробинкой внутри", "**кровля** — крыша", "**лачуга** — бедный маленький домик", "**бубен** — ударный инструмент, в который бьют рукой", "**увенчать** — украсить, как венком"],
        ["Может ли радость вырасти, если ею поделиться? Приведи пример из своей жизни.", "Какое сравнение ты добавил(а) бы? Напиши свою строфу из трёх строк."],
      ),
    },
    [
      q(
        t("What kind of joy does Metsarents ask for in 'Give Me, Lord'?", "Ինչպիսի՞ ուրախություն է խնդրում Մեծարենցը «Տո՜ւր ինծի, Տե՜ր» բանաստեղծության մեջ։", "О какой радости просит Мецаренц в стихотворении «Дай мне, Господи»?"),
        [t("Joy that makes him famous", "Որ իրեն հռչակ բերի", "О радости, которая прославит его"), t("Joy that lasts one day", "Որ մեկ օր տևի", "О радости на один день"), t("Joy shared with everyone", "Որը բոլորինն է", "О радости, общей для всех"), t("Joy hidden from others", "Որն ուրիշներից թաքուն է", "О радости, скрытой от других")],
        2,
        t("The key word 'anandznakan' means 'not personal'.", "Բանալի բառն «անանձնականն» է, այսինքն՝ ոչ միայն իրենը։", "Ключевое слово «ананцнакан» значит «неличный»."),
      ),
      q(
        t("What is Metsarents afraid of in 'Give Me, Lord' when he speaks of his tambourine?", "Ինչի՞ց է վախենում Մեծարենցը «Տո՜ւր ինծի, Տե՜ր» բանաստեղծության մեջ, երբ խոսում է իր դափի մասին։", "Чего боится Мецаренц в стихотворении «Дай мне, Господи», когда говорит о своём бубне?"),
        [t("That his merriment will drown the weeping of others", "Որ իր ուրախությունը կխլացնի ուրիշների լացը", "Что его веселье заглушит чужой плач"), t("That the tambourine will break", "Որ դափը կպատռվի", "Что бубен порвётся"), t("That he plays badly", "Որ վատ է նվագում", "Что он плохо играет")],
        0,
        t("Loud joy can make a person deaf to someone else's grief.", "Աղմկոտ ուրախությունը կարող է մարդուն խուլ դարձնել ուրիշի վշտի հանդեպ։", "Шумная радость может сделать глухим к чужому горю."),
      ),
      q(
        t("Why does Metsarents choose rain and sun as images in 'Give Me, Lord'?", "Ինչո՞ւ է Մեծարենցը «Տո՜ւր ինծի, Տե՜ր» բանաստեղծության մեջ ընտրում անձրևի ու արևի պատկերները։", "Почему Мецаренц в стихотворении «Дай мне, Господи» выбирает образы дождя и солнца?"),
        [t("They are dangerous", "Դրանք վտանգավոր են", "Они опасны"), t("They come to everyone without choosing", "Դրանք հասնում են բոլորին՝ առանց ընտրելու", "Они достаются всем без разбора"), t("They are rare", "Դրանք հազվադեպ են", "Они редки"), t("They belong to the rich", "Դրանք հարուստներինն են", "Они принадлежат богатым")],
        1,
        t("Like them, joy should reach every field and every horizon.", "Ուրախությունն էլ դրանց պես պիտի հասնի ամեն դաշտի ու հորիզոնի։", "Как и они, радость должна дойти до каждого поля и горизонта."),
      ),
      gap(
        t("Complete the thought of Metsarents's 'Give Me, Lord'.", "Լրացրո՛ւ Մեծարենցի «Տո՜ւր ինծի, Տե՜ր» բանաստեղծության միտքը։", "Дополни мысль стихотворения Мецаренца «Дай мне, Господи»."),
        t("Let me sprinkle joy over every field like ___ and share it out like the ___.", "Թող ուրախությունն ամեն դաշտի ցողեմ ինչպես ___ և բաշխեմ ինչպես ___։", "Пусть радость льётся на каждое поле, как ___, и светит всем, как ___."),
        [t("rain", "անձրև|անձրևը", "дождь"), t("sun", "արև|արևը", "солнце")],
      ),
    ],
    15,
  ),
];
