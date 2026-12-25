import { lesson, match, q, t } from "../../types";
import { verse } from "./kit";

const raven = {
  open: verse(`
Once upon a midnight dreary, while I pondered, weak and weary,
Over many a quaint and curious volume of forgotten lore—
While I nodded, nearly napping, suddenly there came a tapping,
As of some one gently rapping, rapping at my chamber door.
“’Tis some visitor,” I muttered, “tapping at my chamber door—
Only this and nothing more.”

Ah, distinctly I remember it was in the bleak December;
And each separate dying ember wrought its ghost upon the floor.
Eagerly I wished the morrow;—vainly I had sought to borrow
From my books surcease of sorrow—sorrow for the lost Lenore—
For the rare and radiant maiden whom the angels name Lenore—
Nameless here for evermore.`),
  enter: verse(`
Open here I flung the shutter, when, with many a flirt and flutter,
In there stepped a stately Raven of the saintly days of yore;
Not the least obeisance made he; not a minute stopped or stayed he;
But, with mien of lord or lady, perched above my chamber door—
Perched upon a bust of Pallas just above my chamber door—
Perched, and sat, and nothing more.`),
  close: verse(`
And the Raven, never flitting, still is sitting, still is sitting
On the pallid bust of Pallas just above my chamber door;
And his eyes have all the seeming of a demon’s that is dreaming,
And the lamp-light o’er him streaming throws his shadow on the floor;
And my soul from out that shadow that lies floating on the floor
Shall be lifted—nevermore!`),
};

const blok = verse(`
Ночь, улица, фонарь, аптека,
Бессмысленный и тусклый свет.
Живи ещё хоть четверть века —
Всё будет так. Исхода нет.

Умрёшь — начнёшь опять сначала
И повторится всё, как встарь:
Ночь, ледяная рябь канала,
Аптека, улица, фонарь.`);

const charents = {
  first: verse(`
Ես իմ անուշ Հայաստանի արևահամ բառն եմ սիրում,
Մեր հին սազի ողբանվագ, լացակումած լարն եմ սիրում,
Արնանման ծաղիկների ու վարդերի բույրը վառման,
Ու նաիրյան աղջիկների հեզաճկուն պարն եմ սիրում։`),
  last: verse(`
Իմ կարոտած սրտի համար ոչ մի ուրիշ հեքիաթ չկա.
Նարեկացու, Քուչակի պես լուսապսակ ճակատ չկա.
Աշխա՛րհ անցիր, Արարատի նման ճերմակ գագաթ չկա.
Ինչպես անհաս փառքի ճամփա՝ ես իմ Մասիս սարն եմ սիրում։`),
};

export const poetry = [
  lesson(
    "the-raven",
    ["The Raven — Edgar Allan Poe", "Ագռավը — Էդգար Ալան Պո", "Ворон — Эдгар Аллан По"],
    {
      en: ["Hear how rhyme and repetition build a mood", "Explain how the meaning of 'Nevermore' changes", "Notice why the student goes on asking"],
      hy: ["Լսել, թե հանգն ու կրկնությունն ինչպես են տրամադրություն ստեղծում", "Բացատրել, թե ինչպես է փոխվում «այլևս երբեք» խոսքի իմաստը", "Հասկանալ, թե ինչու է հերոսը շարունակում հարցնել"],
      ru: ["Услышать, как рифма и повтор создают настроение", "Объяснить, как меняется смысл слова «Никогда»", "Понять, почему герой продолжает спрашивать"],
    },
    {
      en: `Edgar Allan Poe (1809–1849) was an American poet, critic and master of the frightening tale. "The Raven" appeared in January 1845 and made him famous at once. It has eighteen stanzas; here are four of them in Poe's own words, with a prose retelling of what comes between. Read them aloud: half the poem is in the sound.

## Midnight

${raven.open}

The curtains rustle, and the rustling fills him with terrors he has never felt before. To still the beating of his heart he says again and again: it is only some late visitor. He grows bolder, speaks politely to the closed door, opens it wide. Darkness there, and nothing else. He stands a long time looking into it, and whispers one word, the lost name; and the echo gives the word back.

He returns to the room, and the tapping comes again, a little louder. The window, then. It is the wind, he tells himself.

## The visitor

${raven.enter}

The bird is so grave and so ridiculous that the sad man smiles. "Tell me," he jokes, "what is your lordly name on the night's dark shore?" And the raven says: "Nevermore."

He is astonished to hear a bird speak so plainly, though the answer makes little sense. Who ever met a raven with such a name? The bird sits alone on the white bust and says nothing further, not a feather stirs. "Other friends have flown before," murmurs the man. "In the morning he too will leave me, as my hopes have left me." And the bird says: "Nevermore."

He starts. The reply fits too well. No doubt, he reasons, this is the only word it knows; it learned it from some unhappy master whom disaster followed until all his songs had that one sad ending. A sensible explanation. He could stop here. Instead he wheels a cushioned chair up before the bird and the bust and the door, sinks into the velvet and begins to guess what the ominous bird *means* by it. And his hand touches the velvet lining, lit by the lamp, and he remembers who will never lean on it again.

Now the questions change. He already knows the one word that the raven can say, and he asks precisely those things to which that word will be unbearable. Is there any balm for grief? Nevermore. Will his soul, in some distant Eden, hold once more the maiden whom the angels name Lenore? Nevermore. He leaps up, shouting: get back into the storm, leave no black plume as a token, take your beak out of my heart! The bird does not move.

## The shadow

${raven.close}

## How it works

Poe wrote an essay, "The Philosophy of Composition", in which he claimed that he had built "The Raven" almost like a mathematical problem: first the effect, then the length, then a refrain of one sonorous word with a long *o* and an *r*. Many readers doubt that it was so cold a calculation. But look at the refrain and you will see the skill. The word stays the same; the questions change. At first *nevermore* is a joke, then a coincidence, then a sentence passed by a judge. And the only judge in the room is the man himself, for he chooses the questions.

Listen also to rhymes inside the line: *dreary – weary*, *napping – tapping – rapping*. They sound like someone knocking, or like a thought that cannot stop.

## Words to know

- **lore**: old knowledge kept in books or memory
- **surcease**: an end, a pause (old word)
- **obeisance**: a bow of respect
- **bust of Pallas**: a head-and-shoulders statue of Athena, goddess of wisdom
- **refrain**: words repeated at the end of stanzas

## Think about it

1. Why does Poe seat the raven on the goddess of wisdom and not on a shelf?
2. The man knows what answer he will get. Why does he go on asking?`,
      hy: `Էդգար Ալան Պոն (1809–1849) ամերիկացի բանաստեղծ էր, քննադատ և սարսափելի պատմությունների վարպետ։ «Ագռավը» տպագրվեց 1845 թվականի հունվարին և միանգամից հռչակ բերեց նրան։ Բանաստեղծությունն ունի տասնութ տուն։ Այստեղ կարդա սկիզբն ու վերջը՝ այս հավելվածի համար արված բառացի, անհանգ թարգմանությամբ, իսկ միջին մասը՝ արձակ վերապատմումով։

## Կեսգիշեր

${verse(`
Մի անգամ, մռայլ կեսգիշերին, երբ թույլ ու հոգնած խորհում էի
մոռացված իմաստության տարօրինակ ու հազվագյուտ հատորների վրա,
երբ գլուխս կախվում էր, գրեթե նիրհում էի, հանկարծ մի թակոց լսվեց,
կարծես մեկը մեղմ բախում էր սենյակիս դուռը։
«Հյուր է,— մրմնջացի ես,— թակում է սենյակիս դուռը.
այսքանը միայն, և ուրիշ ոչինչ»։

Ա՜խ, պարզ հիշում եմ, ցուրտ դեկտեմբեր էր,
և ամեն մի մարող ածուխ իր ուրվականն էր գծում հատակին։
Անհամբեր սպասում էի առավոտին. զուր էի ջանում գրքերից
վշտիս վերջը փոխ առնել՝ կորած Լենորի վիշտը,
այն հազվագյուտ, շողշողուն կույսի, որին հրեշտակները Լենոր են կոչում,
իսկ այստեղ հավետ անանուն է նա։`)}

Ահա առաջին տողերը բնագրով. կարդա բարձրաձայն, և կլսես թակոցը.

${verse(`
Once upon a midnight dreary, while I pondered, weak and weary,
Over many a quaint and curious volume of forgotten lore—`)}

Վարագույրները խշխշում են, և այդ խշխշոցը նրան լցնում է երբեք չզգացած սարսափներով։ Սրտի բաբախյունը հանդարտեցնելու համար նա նորից ու նորից կրկնում է՝ ուշացած հյուր է, ուրիշ ոչինչ։ Քաջանում է, քաղաքավարի խոսում փակ դռան հետ, լայն բացում այն։ Խավար է և ուրիշ ոչինչ։ Երկար նայում է այդ խավարին և շշնջում մի բառ՝ կորած անունը, և արձագանքը ետ է բերում այն։

Վերադառնում է սենյակ, և թակոցը կրկնվում է՝ մի քիչ ավելի ուժեղ։ Ուրեմն պատուհանն է։ «Քամին է»,— ասում է ինքն իրեն։

## Հյուրը

${verse(`
Բացեցի փեղկը, և թևերը թափահարելով ու փռփռալով
ներս մտավ հին, սուրբ օրերի մի վեհաշուք Ագռավ։
Ոչ մի խոնարհում չարեց, ոչ մի րոպե չկանգնեց, չհապաղեց,
այլ լորդի կամ լեդիի տեսքով թառեց դռանս վերևում,
թառեց Պալլասի կիսանդրուն՝ ուղիղ դռանս վերևում.
թառեց, նստեց, և ուրիշ ոչինչ։`)}

Թռչունն այնքան լուրջ է և այնքան ծիծաղելի, որ տխուր մարդը ժպտում է։ «Ասա՛ ինձ,— կատակում է նա,— ի՞նչ է քո ազնվական անունը գիշերվա մութ ափին»։ Եվ Ագռավն ասում է. «Այլևս երբեք» (*Nevermore*)։

Նա զարմանում է, որ թռչունն այդքան պարզ է խոսում, թեև պատասխանը քիչ իմաստ ունի։ Ո՞վ է տեսել այդպիսի անունով ագռավ։ Թռչունը մենակ նստած է սպիտակ կիսանդրուն և այլևս ոչինչ չի ասում, ոչ մի փետուր չի շարժվում։ «Ուրիշ ընկերներ էլ են թռել-գնացել,— մրմնջում է մարդը,— առավոտյան սա էլ կլքի ինձ, ինչպես հույսերս լքեցին»։ Եվ թռչունն ասում է. «Այլևս երբեք»։

Մարդը ցնցվում է։ Պատասխանը չափազանց տեղին է։ Երևի, դատում է նա, սա միակ խոսքն է, որ թռչունը գիտի. սովորել է մի դժբախտ տիրոջից, որին աղետն այնքան է հետապնդել, որ նրա բոլոր երգերն այդ մի տխուր վերջավորությունն են ունեցել։ Խելամիտ բացատրություն է։ Կարելի էր այստեղ կանգ առնել։ Բայց նա փափուկ բազկաթոռը գլորում է թռչնի, կիսանդրու և դռան առաջ, խրվում թավշի մեջ և սկսում գուշակել, թե ի՛նչ է *ուզում ասել* չարագուշակ թռչունը։ Ձեռքը դիպչում է լապտերից լուսավորված թավշին, և նա հիշում է, թե ով այլևս երբեք չի հենվի դրան։

Հիմա հարցերը փոխվում են։ Նա արդեն գիտի միակ խոսքը, որ ագռավը կարող է ասել, և հարցնում է հենց այն, ինչի դեպքում այդ խոսքն անտանելի կլինի։ Վշտի համար բալասան կա՞։ Այլևս երբեք։ Հեռավոր Եդեմում հոգին մի անգամ էլ կգրկի՞ այն կույսին, որին հրեշտակները Լենոր են կոչում։ Այլևս երբեք։ Նա վեր է թռչում, գոռում. ե՛տ գնա քո փոթորկի մեջ, ոչ մի սև փետուր չթողնես, կտուցդ հանի՛ր սրտիցս։ Թռչունը չի շարժվում։

## Ստվերը

${verse(`
Եվ Ագռավը, չթռչելով, դեռ նստած է, դեռ նստած է
Պալլասի գունատ կիսանդրուն՝ ուղիղ դռանս վերևում,
և աչքերը նման են երազող դևի աչքերի,
և լամպի լույսը, թափվելով նրա վրա, ստվերն է գցում հատակին,
և իմ հոգին այդ ստվերից, որ տարուբերվում է հատակին,
չի բարձրանա այլևս երբեք։`)}

## Ինչպես է սա կառուցված

«Ստեղծագործության փիլիսոփայությունը» հոդվածում Պոն պնդում էր, թե «Ագռավը» կառուցել է գրեթե մաթեմատիկական խնդրի պես. նախ՝ տպավորությունը, հետո՝ երկարությունը, հետո՝ մի հնչեղ բառից կազմված կրկներգը։ Շատ ընթերցողներ կասկածում են, որ հաշվարկն այդքան սառն է եղել։ Բայց նայիր կրկներգին, և կտեսնես վարպետությունը։ Խոսքը նույնն է մնում, փոխվում են հարցերը։ Սկզբում «այլևս երբեքը» կատակ է, հետո՝ զուգադիպություն, հետո՝ դատավճիռ։ Իսկ սենյակի միակ դատավորը հենց մարդն է, որովհետև հարցերն ինքն է ընտրում։

Լսիր նաև տողի ներսի հանգերը՝ *dreary – weary*, *napping – tapping – rapping*։ Դրանք նման են թակոցի կամ մի մտքի, որը չի կարողանում կանգ առնել։

## Բառեր

- **կիսանդրի**՝ մարդու գլխի և ուսերի արձան
- **Պալլաս**՝ իմաստության աստվածուհի Աթենասի մյուս անունը
- **չարագուշակ**՝ վատ բան կանխազգացնող
- **բալասան**՝ ցավը մեղմող դեղ
- **կրկներգ**՝ տների վերջում կրկնվող խոսքեր

## Մտածիր

1. Ինչո՞ւ է Պոն ագռավին նստեցնում հենց իմաստության աստվածուհու, ոչ թե գրապահարանի վրա։
2. Մարդը գիտի, թե ինչ պատասխան է ստանալու։ Ինչո՞ւ է շարունակում հարցնել։`,
      ru: `Эдгар Аллан По (1809–1849) — американский поэт, критик и мастер страшного рассказа. «Ворон» вышел в январе 1845 года и сразу принёс ему славу. В стихотворении восемнадцать строф. Здесь начало и конец даны в дословном нерифмованном переводе, сделанном для этого приложения, а середина пересказана прозой. (Есть и знаменитые рифмованные переводы на русский — сравни их потом.)

## Полночь

${verse(`
Однажды в унылую полночь, когда я, слабый и усталый, размышлял
над странными и редкими томами забытых знаний,
когда я клевал носом и почти дремал, вдруг раздался стук,
словно кто-то тихонько постучал в дверь моей комнаты.
«Это гость, — пробормотал я, — стучится в дверь моей комнаты,
только это — и больше ничего».

Ах, я ясно помню: был холодный декабрь,
и каждый гаснущий уголёк рисовал на полу свой призрак.
Я жадно ждал утра; напрасно искал я в книгах
конца печали — печали о потерянной Линор,
о редкостной, сияющей деве, которую ангелы зовут Линор,
а здесь она навеки без имени.`)}

Вот первые строки в оригинале: прочти их вслух, и ты услышишь стук.

${verse(`
Once upon a midnight dreary, while I pondered, weak and weary,
Over many a quaint and curious volume of forgotten lore—`)}

Шуршат шторы, и этот шорох наполняет его страхами, каких он раньше не знал. Чтобы унять сердце, он твердит: это запоздалый гость, и больше ничего. Набравшись смелости, вежливо обращается к закрытой двери, распахивает её. Темнота — и больше ничего. Он долго вглядывается в неё и шепчет одно слово, потерянное имя; эхо возвращает его.

Он идёт обратно в комнату, и стук повторяется, чуть громче. Значит, окно. «Это ветер», — говорит он себе.

## Гость

${verse(`
Я распахнул ставень, и, хлопая и трепеща крыльями,
вошёл величавый Ворон святых старинных времён;
он не отвесил поклона, не остановился ни на минуту,
но с видом лорда или леди уселся над моей дверью,
уселся на бюст Паллады, как раз над моей дверью, —
уселся, и сидел, и больше ничего.`)}

Птица так важна и так нелепа, что печальный человек улыбается. «Скажи, — шутит он, — как твоё благородное имя на тёмном берегу ночи?» И Ворон отвечает: «Никогда» (*Nevermore* — «больше никогда»).

Он изумлён, что птица говорит так ясно, хотя смысла в ответе мало. Кто видел ворона с таким именем? Птица одиноко сидит на белом бюсте и больше ничего не произносит, ни одно перо не дрогнет. «Другие друзья уже улетели, — бормочет человек. — Утром и он покинет меня, как покинули надежды». И птица говорит: «Никогда».

Он вздрагивает. Ответ слишком уместен. Должно быть, рассуждает он, это единственное слово, которое птица знает: выучила его у несчастного хозяина, которого беда гнала до тех пор, пока все его песни не стали кончаться одинаково. Разумное объяснение. На этом можно бы и остановиться. Но он подкатывает мягкое кресло поближе к птице, бюсту и двери, погружается в бархат и начинает гадать, что же зловещая птица *хочет сказать*. Рука его касается бархата, освещённого лампой, и он вспоминает, кто никогда больше к нему не прислонится.

Теперь вопросы другие. Он уже знает единственное слово, которое может сказать Ворон, и спрашивает именно о том, на что это слово будет невыносимым ответом. Есть ли бальзам для горя? Никогда. Обнимет ли его душа в далёком Эдеме ту, кого ангелы зовут Линор? Никогда. Он вскакивает, кричит: ступай назад в бурю, не оставь ни пера, вынь свой клюв из моего сердца! Птица не двигается.

## Тень

${verse(`
И Ворон, не взлетая, всё сидит, всё сидит
на бледном бюсте Паллады, как раз над моей дверью;
и глаза его — точь-в-точь глаза демона, который грезит;
и свет лампы, струясь над ним, бросает его тень на пол;
и душа моя из этой тени, что колышется на полу,
не поднимется — больше никогда!`)}

## Как это сделано

В статье «Философия творчества» По уверял, что построил «Ворона» почти как математическую задачу: сначала впечатление, потом длина, потом рефрен из одного звучного слова. Многие читатели сомневаются, что расчёт был таким холодным. Но присмотрись к рефрену, и увидишь мастерство. Слово остаётся прежним, меняются вопросы. Сначала «никогда» — шутка, потом совпадение, потом приговор. А единственный судья в комнате — сам человек, ведь вопросы выбирает он.

Прислушайся и к рифмам внутри строки: *dreary – weary*, *napping – tapping – rapping*. Они похожи на стук — или на мысль, которая не может остановиться.

## Слова

- **бюст** — скульптура, изображающая голову и плечи
- **Паллада** — другое имя Афины, богини мудрости
- **зловещий** — предвещающий беду
- **бальзам** — целебное, успокаивающее средство
- **рефрен** — слова, повторяющиеся в конце строф

## Подумай

1. Почему По сажает ворона именно на богиню мудрости, а не на книжную полку?
2. Человек знает, какой ответ получит. Почему он продолжает спрашивать?`,
    },
    [
      q(t("In Poe's 'The Raven', the bird always says the same word. What changes?", "Էդգար Պոյի «Ագռավը» բանաստեղծության մեջ թռչունը միշտ նույն խոսքն է ասում։ Ի՞նչն է փոխվում։", "В «Вороне» Эдгара По птица всегда повторяет одно слово. Что же меняется?"), [t("The bird's voice", "Թռչնի ձայնը", "Голос птицы"), t("The man's questions, which give the word a darker meaning", "Մարդու հարցերը, որոնք այդ խոսքին ավելի մռայլ իմաստ են տալիս", "Вопросы человека, которые придают слову всё более мрачный смысл"), t("The language of the answer", "Պատասխանի լեզուն", "Язык ответа"), t("The time of year", "Տարվա եղանակը", "Время года")], 1, t("He chooses questions to which 'Nevermore' is the most painful reply.", "Նա ընտրում է այնպիսի հարցեր, որոնց համար «այլևս երբեքը» ամենացավոտ պատասխանն է։", "Он выбирает вопросы, на которые «никогда» — самый мучительный ответ.")),
      q(t("In Poe's 'The Raven', why does the man read late at night?", "Պոյի «Ագռավը» բանաստեղծության մեջ մարդն ինչո՞ւ է գիշերով կարդում։", "Почему герой «Ворона» По читает ночью?"), [t("He is preparing for an examination", "Քննության է պատրաստվում", "Он готовится к экзамену"), t("He is searching for a spell to call birds", "Թռչուն կանչելու հմայանք է փնտրում", "Он ищет заклинание, чтобы вызывать птиц"), t("He hopes books will ease his grief for Lenore", "Հույս ունի, որ գրքերը կմեղմեն Լենորի վիշտը", "Он надеется, что книги смягчат его тоску по Линор")], 2, t("He says that he tried in vain to borrow an end of sorrow from his books.", "Նա ասում է, որ զուր էր ջանում գրքերից փոխ առնել վշտի վերջը։", "Он говорит, что напрасно искал в книгах конца печали.")),
      q(t("What is a refrain, such as 'Nevermore' in Poe's 'The Raven'?", "Ի՞նչ է կրկներգը, օրինակ՝ «այլևս երբեքը» Պոյի «Ագռավում»։", "Что такое рефрен — например, «Никогда» в «Вороне» По?"), [t("Words repeated at the end of stanzas", "Տների վերջում կրկնվող խոսքեր", "Слова, повторяющиеся в конце строф"), t("A rhyme inside one line", "Մեկ տողի ներսի հանգ", "Рифма внутри одной строки"), t("The first line of a work", "Ստեղծագործության առաջին տողը", "Первая строка произведения")], 0, t("The repeated word closes stanza after stanza and gathers meaning.", "Կրկնվող խոսքը փակում է տուն առ տուն և իմաստ է կուտակում։", "Повторяющееся слово замыкает строфу за строфой и накапливает смысл.")),
      q(t("At the end of Poe's 'The Raven' the man's soul lies in the bird's shadow. What does the shadow most likely stand for?", "Պոյի «Ագռավի» վերջում մարդու հոգին թռչնի ստվերի մեջ է։ Ամենայն հավանականությամբ ի՞նչ է խորհրդանշում ստվերը։", "В конце «Ворона» По душа героя лежит в тени птицы. Что, скорее всего, означает эта тень?"), [t("The end of winter", "Ձմռան վերջը", "Конец зимы"), t("Fear of birds", "Թռչուններից վախը", "Страх перед птицами"), t("The wisdom gained from books", "Գրքերից ստացած իմաստությունը", "Мудрость, почерпнутую из книг"), t("Grief that will not leave him", "Վիշտը, որը նրան չի լքում", "Горе, которое его не отпускает")], 3, t("The bird and its shadow stay, as his mourning does.", "Թռչունն ու ստվերը մնում են, ինչպես և նրա սուգը։", "Птица и её тень остаются — как и его скорбь.")),
    ],
    20,
  ),
  lesson(
    "blok-night-street",
    ["Night, street, a lamp, a pharmacy — Alexander Blok", "Գիշեր, փողոց, լապտեր, դեղատուն — Ալեքսանդր Բլոկ", "«Ночь, улица, фонарь, аптека…» — Александр Блок"],
    {
      en: ["See how eight lines can form a closed circle", "Explain what 'no way out' means here", "Compare your own answer with the poet's"],
      hy: ["Տեսնել, թե ութ տողն ինչպես է փակ շրջան կազմում", "Բացատրել, թե ինչ է նշանակում այստեղ «ելք չկա»", "Համեմատել սեփական պատասխանը բանաստեղծի պատասխանի հետ"],
      ru: ["Увидеть, как восемь строк образуют замкнутый круг", "Объяснить, что значит здесь «исхода нет»", "Сравнить свой ответ с ответом поэта"],
    },
    {
      en: `Alexander Blok (1880–1921) was the great poet of the Russian "Silver Age" and lived nearly all his life in St Petersburg. He wrote these eight lines in October 1912 and placed them in a cycle called *Dance of Death*. Many Russians know them by heart.

## The original

${blok}

## A translation made for this app (word for word, without rhyme)

${verse(`
Night, a street, a street lamp, a pharmacy,
a meaningless and dim light.
Live on for another quarter of a century:
all will be the same. There is no way out.

You will die, and begin again from the beginning,
and everything will repeat as of old:
night, the icy ripple of the canal,
the pharmacy, the street, the street lamp.`)}

## Reading slowly

There is almost nothing here. Four nouns, no verb, not one adjective: a list, like the notes of a tired policeman. We are in a northern city at night. A lamp stands by a canal, a pharmacy is open or closed, we are not told. Who is looking? We are not told that either.

Then comes the judgement: *meaningless and dim*. A lamp is made in order to be useful. Its light shows the way. If even that light means nothing, what else is left?

And the voice turns to somebody and says *you*. Is it speaking to us, or to itself? "Live on for another quarter of a century." Usually twenty-five years are a promise: you will grow up, fall in love, build something. Here they are only more of the same. And the shortest sentence falls like a door: *There is no way out.*

In most poems death is at least an ending. Blok takes even that away. You will die, and begin again. The second stanza does exactly what it says: it begins the poem again. The night comes back, then the pharmacy, the street, the lamp.

But look carefully: they come back in a different order. In the first line we read *street, lamp, pharmacy*; in the last one, *pharmacy, street, lamp*. The words have been walked round, as one walks round a block and arrives from the other side. The poem is a ring, and we are inside it. And one new thing has appeared: *the icy ripple of the canal*. In that dead city the water alone moves, and it only trembles on the spot.

Listen to the sound too. The Russian lines are regular iambs, as even as steps on a pavement; the rhymes meet crosswise and close neatly. A poem about senselessness is made with perfect order. This is perhaps its secret. A man for whom everything was truly meaningless would hardly have searched so carefully for the right eight lines.

## Is it true?

You do not have to agree with a poem in order to love it. Blok did not write down a law of nature; he caught a state of the soul, one that comes in the small hours and, as a rule, goes away in the morning. Other poems of his are full of wind, spring and music. A person who reads these lines on a bad night may feel something unexpected: *so I am not the only one*. The lamp was meaningless until somebody put it into a poem; for more than a hundred years now people have met beside it.

If such a mood stays with you not for a night but for weeks, do not stay alone with it: tell someone you trust. A way out is often seen first by the person standing next to us.

## Words to know

- **Silver Age**: the flowering of Russian poetry around 1890–1920
- **cycle**: several poems joined by one idea
- **iamb**: a two-syllable foot with the stress on the second syllable
- **ring composition**: a work that ends where it began

## Think about it

1. Rewrite the first line with four nouns from your own street. What mood comes out?
2. Which is more frightening here: death or repetition? Why?`,
      hy: `Ալեքսանդր Բլոկը (1880–1921) ռուսական «արծաթե դարի» մեծ բանաստեղծն է, գրեթե ողջ կյանքն ապրել է Սանկտ Պետերբուրգում։ Այս ութ տողը գրել է 1912 թվականի հոկտեմբերին և զետեղել «Մահվան պարեր» շարքում։ Շատերը Ռուսաստանում դրանք անգիր գիտեն։

## Բնագիրը

${blok}

## Այս հավելվածի համար արված թարգմանություն (բառացի, առանց հանգի)

${verse(`
Գիշեր, փողոց, լապտեր, դեղատուն,
մի անիմաստ ու աղոտ լույս։
Ապրիր թեկուզ քառորդ դար էլ՝
ամեն ինչ այսպես կլինի։ Ելք չկա։

Կմեռնես, նորից կսկսես սկզբից,
և ամեն ինչ կկրկնվի, ինչպես առաջ.
գիշեր, ջրանցքի սառցե ծփանք,
դեղատուն, փողոց, լապտեր։`)}

## Դանդաղ ընթերցում

Այստեղ գրեթե ոչինչ չկա։ Չորս գոյական, ոչ մի բայ, ոչ մի ածական. ցանկ՝ կարծես հոգնած պահակի նշումներ։ Հյուսիսային քաղաք է, գիշեր։ Ջրանցքի մոտ լապտեր է կանգնած, կողքին՝ դեղատուն. բա՞ց է, թե՞ փակ, մեզ չեն ասում։ Ո՞վ է նայում։ Այդ էլ չեն ասում։

Հետո գալիս է գնահատականը՝ *անիմաստ ու աղոտ*։ Լապտերը հենց օգուտ տալու համար է ստեղծված, նրա լույսը ճանապարհ է ցույց տալիս։ Եթե անգամ այդ լույսն իմաստ չունի, էլ ի՞նչ է մնում։

Եվ ձայնը դիմում է ինչ-որ մեկին՝ *դու*։ Մե՞զ է դիմում, թե՞ ինքն իրեն։ «Ապրիր թեկուզ քառորդ դար էլ»։ Սովորաբար քսանհինգ տարին խոստում է. կմեծանաս, կսիրես, մի բան կկառուցես։ Այստեղ դա նույն բանի շարունակությունն է միայն։ Եվ ամենակարճ նախադասությունը դռան պես շրխկում է՝ *ելք չկա*։

Բանաստեղծությունների մեծ մասում մահը գոնե վերջ է։ Բլոկը դա էլ է խլում։ Կմեռնես ու նորից կսկսես։ Երկրորդ տունն անում է հենց այն, ինչ ասում է. նորից սկսում է բանաստեղծությունը։ Վերադառնում է գիշերը, հետո՝ դեղատունը, փողոցը, լապտերը։

Բայց ուշադիր նայիր. դրանք վերադառնում են ուրիշ հերթականությամբ։ Առաջին տողում կարդում ենք՝ *փողոց, լապտեր, դեղատուն*, վերջինում՝ *դեղատուն, փողոց, լապտեր*։ Կարծես մեկը պտտվել է թաղամասի շուրջն ու եկել մյուս կողմից։ Բանաստեղծությունն օղակ է, և մենք նրա ներսում ենք։ Մի նոր բան էլ է հայտնվել՝ *ջրանցքի սառցե ծփանքը*։ Այդ մեռած քաղաքում միայն ջուրն է շարժվում, բայց նա էլ միայն դողում է տեղում։

Լսիր նաև հնչյունը։ Ռուսերեն տողերը կանոնավոր յամբեր են՝ մայթին հնչող քայլերի պես հավասար, հանգերը խաչվում են ու կոկիկ փակվում։ Անիմաստության մասին բանաստեղծությունը կատարյալ կարգով է շինված։ Գուցե սա է նրա գաղտնիքը։ Մարդը, որի համար իսկապես ամեն ինչ անիմաստ է, հազիվ թե այդքան խնամքով փնտրեր ութ ճիշտ տողը։

## Սա ճշմարի՞տ է

Պետք չէ համաձայնել բանաստեղծության հետ, որ այն սիրես։ Բլոկը բնության օրենք չի ձևակերպել. նա բռնել է հոգու մի վիճակ, որը գալիս է ուշ գիշերին և սովորաբար առավոտյան անցնում է։ Նրա ուրիշ բանաստեղծությունները լի են քամով, գարունով, երաժշտությամբ։ Ով այս տողերը կարդում է ծանր գիշերին, կարող է անսպասելի մի բան զգալ՝ *ուրեմն ես միակը չեմ*։ Լապտերն անիմաստ էր, մինչև մեկն այն բանաստեղծության մեջ դրեց. արդեն հարյուր տարուց ավելի մարդիկ հանդիպում են նրա մոտ։

Իսկ եթե այդպիսի տրամադրությունը քեզ հետ մնում է ոչ թե մեկ գիշեր, այլ շաբաթներ, մենակ մի՛ մնա նրա հետ, պատմի՛ր մեկին, ում վստահում ես։ Ելքը հաճախ առաջինը տեսնում է կողքին կանգնած մարդը։

## Բառեր

- **արծաթե դար**՝ ռուս պոեզիայի ծաղկման շրջանը՝ մոտ 1890–1920 թվականներ
- **շարք**՝ մեկ գաղափարով միացած մի քանի բանաստեղծություն
- **յամբ**՝ երկվանկ ոտք, որի շեշտը երկրորդ վանկի վրա է
- **օղակաձև կառուցվածք**՝ երբ գործն ավարտվում է այնտեղ, որտեղ սկսվել էր

## Մտածիր

1. Առաջին տողը վերաշարադրիր քո փողոցի չորս գոյականով։ Ի՞նչ տրամադրություն է ստացվում։
2. Այստեղ ո՞րն է ավելի սարսափելի՝ մա՞հը, թե՞ կրկնությունը։ Ինչո՞ւ։`,
      ru: `Александр Александрович Блок (1880–1921) — великий поэт Серебряного века; почти вся его жизнь прошла в Петербурге. Эти восемь строк он написал в октябре 1912 года и включил в цикл «Пляски смерти». Многие знают их наизусть.

## Стихотворение

${blok}

## Медленное чтение

Здесь почти ничего нет. Четыре существительных, ни глагола, ни прилагательного — список, словно записи усталого городового. Северный город, ночь. У канала стоит фонарь, рядом аптека; открыта она или закрыта, нам не говорят. Кто смотрит? И этого не говорят.

Потом звучит оценка: *бессмысленный и тусклый*. Фонарь ведь для того и сделан, чтобы приносить пользу, его свет показывает дорогу. Если даже этот свет лишён смысла, что тогда остаётся?

И голос обращается к кому-то на «ты». К нам? К самому себе? «Живи ещё хоть четверть века». Обычно двадцать пять лет — это обещание: вырастешь, полюбишь, что-нибудь построишь. Здесь это лишь продолжение того же самого. И самая короткая фраза захлопывается, как дверь: *Исхода нет.*

В большинстве стихов смерть — хотя бы конец. Блок отнимает и это. Умрёшь — начнёшь опять сначала. Вторая строфа делает ровно то, о чём говорит: начинает стихотворение заново. Возвращается ночь, потом аптека, улица, фонарь.

Но приглядись: возвращаются они в другом порядке. В первой строке — *улица, фонарь, аптека*, в последней — *аптека, улица, фонарь*. Слова словно обошли кругом, как обходят квартал и выходят с другой стороны. Стихотворение — кольцо, и мы внутри него. И появилось одно новое: *ледяная рябь канала*. В этом мёртвом городе движется только вода, да и та лишь дрожит на месте.

Прислушайся и к звуку. Перед нами правильный ямб, ровный, как шаги по мостовой; рифмы перекрещиваются и аккуратно замыкаются. Стихи о бессмыслице сделаны в совершенном порядке. Может быть, в этом их тайна. Человек, для которого всё действительно потеряло бы смысл, вряд ли стал бы так тщательно искать восемь единственно верных строк.

## Два взгляда на одну улицу

Представь двух читателей. Первый говорит: «Страшные стихи. Поэт запер нас в кольце и выбросил ключ». Второй отвечает: «А мне, наоборот, легче. Я сам стоял ночью у такого фонаря и думал, что это только со мной». Кто из них прав? Возможно, оба: первый говорит о том, что в стихотворении *сказано*, второй — о том, что оно *делает* с человеком.

## Правда ли это?

Не обязательно соглашаться со стихотворением, чтобы его любить. Блок не вывел закон природы; он поймал состояние души, которое приходит глубокой ночью и, как правило, утром уходит. Другие его стихи полны ветра, весны и музыки. Фонарь был бессмысленным, пока кто-то не поставил его в стихи; вот уже больше ста лет люди встречаются возле него.

А если такое настроение держится не одну ночь, а неделями, не оставайся с ним наедине: расскажи тому, кому доверяешь. Выход часто первым видит тот, кто стоит рядом.

## Слова

- **исход** — здесь: выход, избавление
- **встарь** — в старину, прежде
- **рябь** — мелкое волнение на воде
- **кольцевая композиция** — построение, при котором конец возвращается к началу

## Подумай

1. Перепиши первую строку, взяв четыре существительных со своей улицы. Какое выходит настроение?
2. Что здесь страшнее — смерть или повторение? Почему?`,
    },
    [
      q(t("Blok's 'Night, street, a lamp, a pharmacy' ends with almost the same words it began with. What does this ring express?", "Բլոկի «Գիշեր, փողոց, լապտեր, դեղատուն» գործն ավարտվում է գրեթե նույն բառերով, որոնցով սկսվել էր։ Ի՞նչ է արտահայտում այդ օղակը։", "Стихотворение Блока «Ночь, улица, фонарь, аптека…» кончается почти теми же словами, какими началось. Что выражает это кольцо?"), [t("That everything repeats and there is no escape", "Որ ամեն ինչ կրկնվում է, և ելք չկա", "Что всё повторяется и выхода нет"), t("That the night is short", "Որ գիշերը կարճ է", "Что ночь коротка"), t("That the city is beautiful", "Որ քաղաքը գեղեցիկ է", "Что город прекрасен")], 0, t("The structure does what the words say: it returns to the beginning.", "Կառուցվածքն անում է այն, ինչ ասում են բառերը՝ վերադառնում է սկզբին։", "Построение делает то, о чём говорят слова: возвращается к началу.")),
      q(t("In Blok's 'Night, street, a lamp, a pharmacy', why is it strange to call the lamp's light meaningless?", "Բլոկի «Գիշեր, փողոց, լապտեր, դեղատուն» գործում ինչո՞ւ է տարօրինակ լապտերի լույսն անիմաստ կոչելը։", "Почему в стихотворении Блока «Ночь, улица, фонарь, аптека…» странно назвать свет фонаря бессмысленным?"), [t("Because there was no street lighting then", "Որովհետև այն ժամանակ փողոցային լույս չկար", "Потому что тогда не было уличного освещения"), t("Because a lamp exists precisely to be useful", "Որովհետև լապտերը հենց օգուտ տալու համար է", "Потому что фонарь как раз и нужен для пользы"), t("Because the lamp is broken", "Որովհետև լապտերը փչացած է", "Потому что фонарь сломан")], 1, t("If even a lamp has lost its purpose, the whole world seems to have lost it.", "Եթե լապտերն էլ կորցրել է նպատակը, թվում է՝ ամբողջ աշխարհն է այն կորցրել։", "Если даже фонарь утратил назначение, кажется, что его утратил весь мир.")),
      q(t("Blok writes: 'You will die, and begin again from the beginning.' How does this differ from the usual idea of death?", "Բլոկը գրում է. «Կմեռնես, նորից կսկսես սկզբից»։ Ինչո՞վ է սա տարբերվում մահվան սովորական պատկերացումից։", "Блок пишет: «Умрёшь — начнёшь опять сначала». Чем это отличается от обычного представления о смерти?"), [t("Death is described as a reward", "Մահը ներկայացված է իբրև պարգև", "Смерть описана как награда"), t("Death is shown as a journey to another city", "Մահն ուրիշ քաղաք կատարվող ճամփորդություն է", "Смерть показана как поездка в другой город"), t("Even death is not an ending here", "Այստեղ մահն էլ վերջ չէ", "Здесь даже смерть не конец"), t("Death happens only at night", "Մահը միայն գիշերն է լինում", "Смерть бывает только ночью")], 2, t("Death usually breaks the chain of days; here it only starts the circle again.", "Սովորաբար մահը կտրում է օրերի շղթան, այստեղ այն միայն նորից է սկսում շրջանը։", "Обычно смерть обрывает цепь дней, здесь она лишь запускает круг заново.")),
      q(t("What is a 'cycle' in poetry, like Blok's 'Dance of Death'?", "Ի՞նչ է բանաստեղծական շարքը, ինչպիսին Բլոկի «Մահվան պարերն» է։", "Что такое цикл стихов — например, «Пляски смерти» Блока?"), [t("One very long line", "Մեկ շատ երկար տող", "Одна очень длинная строка"), t("A poem without rhyme", "Առանց հանգի բանաստեղծություն", "Стихотворение без рифмы"), t("A dance performed on stage", "Բեմում կատարվող պար", "Танец на сцене"), t("Several poems joined by one idea", "Մեկ գաղափարով միացած մի քանի բանաստեղծություն", "Несколько стихотворений, объединённых одной идеей")], 3, t("Poems in a cycle can stand alone but gain meaning side by side.", "Շարքի բանաստեղծությունները կարող են առանձին կարդացվել, բայց կողք կողքի նոր իմաստ են ստանում։", "Стихи цикла можно читать отдельно, но рядом они приобретают новый смысл.")),
    ],
    15,
  ),
  lesson(
    "charents-sweet-armenia",
    ["I Love My Sweet Armenia's… — Yeghishe Charents", "Ես իմ անուշ Հայաստանի — Եղիշե Չարենց", "«Я сладкой Армении моей…» — Егише Чаренц"],
    {
      en: ["Find what the poet chooses to love and what he does not hide", "Explain unusual epithets such as 'sun-tasting'", "See how a list grows into a confession"],
      hy: ["Գտնել, թե բանաստեղծն ինչ է սիրում և ինչ չի թաքցնում", "Բացատրել «արևահամ», «լացակումած» մակդիրները", "Տեսնել, թե թվարկումն ինչպես է դառնում խոստովանություն"],
      ru: ["Найти, что поэт выбирает для любви и чего не скрывает", "Объяснить необычные эпитеты, например «солнцем пахнущий»", "Увидеть, как перечисление становится признанием"],
    },
    {
      en: `Yeghishe Charents (1897–1937) was born in Kars and became the leading Armenian poet of the twentieth century. He wrote this poem in 1920–1921, when his native city had just been lost and the country was hungry and full of refugees. In 1937 he died in a Soviet prison. Here are the first and last of its four stanzas.

## The original

${charents.first}

${charents.last}

## A translation made for this app (without rhyme)

${verse(`
I love the sun-tasting word of my sweet Armenia,
I love the string of our old saz, its lament, its choked-back tears,
the burning scent of blood-red flowers and roses,
and the slender, supple dance of the girls of Nairi.

For my longing heart there is no other tale;
no brow so crowned with light as Narekatsi's, as Kuchak's;
cross the whole world: there is no summit white as Ararat;
like a road to unreachable glory, I love my mountain Masis.`)}

## What the middle says

In the second stanza the poet loves the dark sky, the clear waters and the lake of light; the sun of summer and the noble snowstorm of winter with its dragon's voice; the black, unwelcoming walls of huts lost in the gloom; and the thousand-year-old stones of ancient cities.

In the third he says that wherever he may be, he will not forget the mournful songs, nor the prayer-like books written with iron letters. However sharply the wounds of his country pierce his heart, he still loves his orphaned, blood-stained Armenia as a beloved.

## Reading slowly

Try to say what you love in your country. Most of us begin with large words: history, freedom, glory. Charents begins with a taste. The word of his language is *arevaham*, "sun-tasting", like an apricot. Language comes first here, before the mountains, before the flowers.

(In some editions the first line has not բառն, "the word", but բարն, which is understood as "fruit". Readers have argued about one letter for decades. Notice that with either reading the thing loved can be tasted.)

Then come a string, a scent, a dance: taste, hearing, smell, sight. The country enters through all the senses, as it does for a child. But each beautiful thing has a shadow. The string is choked with tears. The flowers are the colour of blood. The huts are black and do not invite you in. This is what makes the love believable. A person who praises only what is perfect is praising a postcard. Charents names the poverty and the wounds and uses about them the same verb: *I love*.

That verb, *em sirum*, closes line after line like a refrain, and the rhyme before it chimes: *baṙn, larn, parn, karn, sarn* (word, string, dance, stone, mountain). Five small words, and a country is built.

In the last stanza the look rises. From the hut to the city, from the city to the poets, Narekatsi of the tenth century and Kuchak, the singer of love, and from the poets to Ararat. Charents puts a halo round the brow of a poet, where painters put it round that of a saint. And the mountain is called "a road to unreachable glory". It stands in plain sight of Yerevan, across a closed border. One may look at it every morning and not be able to go there. Perhaps that is why it is loved so much.

## Words to know

- **saz**: a long-necked string instrument of the East
- **Nairi**: an ancient name for the Armenian highlands; poets use it for Armenia
- **Masis**: the Armenian name of Mount Ararat
- **epithet**: a vivid describing word

## Think about it

1. Make your own list of five things you love in your homeland, one for each sense.
2. Can one love a country and see its faults clearly? Which lines would you use as an argument?`,
      hy: `Եղիշե Չարենցը (1897–1937) ծնվել է Կարսում և դարձել քսաներորդ դարի ամենամեծ հայ բանաստեղծներից մեկը։ Այս բանաստեղծությունը գրել է 1920–1921 թվականներին, երբ հայրենի քաղաքը նոր էր կորսվել, իսկ երկիրը սոված էր ու լի գաղթականներով։ 1937 թվականին նա մահացավ խորհրդային բանտում։ Ահա չորս տներից առաջինն ու վերջինը։

## Բանաստեղծությունը

${charents.first}

${charents.last}

## Ինչ են ասում միջին տները

Երկրորդ տանը բանաստեղծը սիրում է մուգ երկինքը, ջինջ ջրերն ու լուսե լիճը, ամռան արևը և ձմեռվա վիշապաձայն, վսեմ բուքը, մթում կորած խրճիթների սև, անհյուրընկալ պատերը և հին քաղաքների հազարամյա քարը։

Երրորդում ասում է, որ ուր էլ լինի, չի մոռանա ո՛չ ողբաձայն երգերը, ո՛չ էլ երկաթագիր, աղոթքի պես գրքերը։ Եվ որքան էլ սուր խոցեն սիրտը հայրենիքի վերքերը, նա իր որբ ու արնավառ Հայաստանը սիրում է ինչպես սիրած էակի։

## Դանդաղ ընթերցում

Փորձիր ասել, թե ինչ ես սիրում քո երկրում։ Մեզնից շատերը կսկսեն մեծ բառերից՝ պատմություն, ազատություն, փառք։ Չարենցը սկսում է համից։ Նրա լեզվի բառն *արևահամ* է՝ ծիրանի պես։ Լեզուն այստեղ առաջինն է՝ լեռներից առաջ, ծաղիկներից առաջ։

(Որոշ հրատարակություններում առաջին տողում ոչ թե «բառն» է, այլ «բարն», որը հասկանում են իբրև պտուղ, բարիք։ Տասնամյակներ շարունակ ընթերցողները վիճում են մեկ տառի շուրջ։ Նկատիր, որ երկու դեպքում էլ սիրելի բանը համ ունի։)

Հետո գալիս են լարը, բույրը, պարը՝ համ, լսողություն, հոտ, տեսողություն։ Երկիրը ներս է մտնում բոլոր զգայարաններով, ինչպես լինում է երեխայի հետ։ Բայց ամեն գեղեցիկ բան իր ստվերն ունի։ Լարը լացակումած է։ Ծաղիկներն արյան գույն ունեն։ Խրճիթները սև են ու ներս չեն հրավիրում։ Հենց դա է սերը հավատալի դարձնում։ Ով միայն կատարյալն է գովում, բացիկ է գովում։ Չարենցն անվանում է աղքատությունն ու վերքերը և դրանց մասին նույն բայն է գործածում՝ *սիրում եմ*։

Այդ «եմ սիրում»-ը կրկներգի պես փակում է տողերը, իսկ նրանից առաջ զնգում է հանգը՝ *բառն, լարն, պարն, քարն, սարն*։ Հինգ փոքրիկ բառ, և մի ամբողջ երկիր է կառուցվում։

Վերջին տանը հայացքը բարձրանում է՝ խրճիթից քաղաք, քաղաքից՝ դեպի բանաստեղծները՝ տասներորդ դարի Նարեկացին և սիրո երգիչ Քուչակը, իսկ բանաստեղծներից՝ դեպի Արարատ։ Լուսապսակը, որը նկարիչները սրբի գլխին են դնում, Չարենցը դնում է բանաստեղծի ճակատին։ Իսկ սարը կոչվում է «անհաս փառքի ճամփա»։ Այն կանգնած է Երևանի աչքի առաջ, բայց փակ սահմանից այն կողմ։ Կարելի է ամեն առավոտ նայել նրան և չկարողանալ գնալ։ Գուցե հենց դրա համար է այդքան սիրելի։

## Կարդանք երկու ձայնով

Փորձիր բանաստեղծությունը կարդալ երկու անգամ։ Առաջին անգամ՝ ինչպես տոնի բաժակաճառ, բարձր ու հանդիսավոր։ Երկրորդ անգամ՝ կամաց, ինչպես մեկը, որը հեռվում է և աչքերը փակած հիշում է տունը։ Նույն բառերն են, բայց երկրորդ ընթերցման մեջ ավելի լավ կլսվի *կարոտած* բառը, որով սկսվում է վերջին տունը։ Սա հաղթողի երգ չէ. կարոտի երգ է, և ուժը հենց այդ կարոտի մեջ է։

## Բառեր

- **սազ**՝ երկար կոթով լարային նվագարան
- **նաիրյան**՝ Նաիրիի՝ Հայկական լեռնաշխարհի հին անվանումից, այստեղ՝ հայկական
- **Մասիս**՝ Արարատ լեռան հայկական անունը
- **լացակումած**՝ լացը հազիվ զսպող
- **մակդիր**՝ պատկերավոր որոշիչ

## Մտածիր

1. Կազմիր քո հինգ սիրելի բաների ցանկը հայրենիքում՝ ամեն զգայարանի համար մեկը։
2. Կարելի՞ է սիրել երկիրը և պարզ տեսնել նրա թերությունները։ Ո՞ր տողերը կբերեիր իբրև փաստարկ։`,
      ru: `Егише Чаренц (1897–1937) родился в Карсе и стал одним из крупнейших армянских поэтов XX века. Это стихотворение он написал в 1920–1921 годах, когда родной город был только что потерян, а страна голодала и была полна беженцев. В 1937 году поэт умер в советской тюрьме. Перед тобой первая и последняя из четырёх строф.

## Оригинал

${charents.first}

${charents.last}

## Перевод, сделанный для этого приложения (без рифмы)

${verse(`
Я люблю солнцем напоённое слово моей сладкой Армении,
люблю струну нашего старого саза, её плач, её сдержанные слёзы,
жгучий запах цветов цвета крови и роз
и гибкий, стройный танец наирских девушек.

Для моего тоскующего сердца нет другой сказки;
нет чела, так увенчанного светом, как у Нарекаци, у Кучака;
пройди весь мир — нет вершины белой, как Арарат;
словно дорогу к недостижимой славе, люблю я мою гору Масис.`)}

## О чём говорит середина

Во второй строфе поэт любит тёмное небо, ясные воды и озеро света; летнее солнце и величавую зимнюю вьюгу с голосом дракона; чёрные, неприветливые стены хижин, затерянных во мраке, и тысячелетний камень древних городов.

В третьей он говорит, что, где бы ни был, не забудет ни скорбных песен, ни книг, писанных железными буквами и похожих на молитву. И как бы остро ни пронзали сердце раны родины, свою осиротевшую, окровавленную Армению он любит, как любят возлюбленную.

## Медленное чтение

Попробуй сказать, что ты любишь в своей стране. Многие начнут с больших слов: история, свобода, слава. Чаренц начинает со вкуса. Слово его языка — *аревахам*, «со вкусом солнца», как абрикос. Язык здесь на первом месте — раньше гор, раньше цветов.

(В некоторых изданиях в первой строке стоит не բառն — «слово», а отличающееся одной буквой բարն, которое понимают как «плод». Об одной букве читатели спорят десятилетиями. Заметь: в обоих случаях у того, что любят, есть вкус.)

Дальше — струна, запах, танец: вкус, слух, обоняние, зрение. Страна входит через все чувства, как бывает у ребёнка. Но у каждой прекрасной вещи есть тень. Струна давится слезами. Цветы — цвета крови. Хижины черны и не зовут войти. Это и делает любовь достоверной. Кто хвалит только совершенное, тот хвалит открытку. Чаренц называет бедность и раны и говорит о них тем же глаголом: *люблю*.

Этот глагол, *ем сирум*, как припев, замыкает строку за строкой, а перед ним звенит рифма: *барн, ларн, парн, карн, сарн* — слово, струна, танец, камень, гора. Пять маленьких слов — и построена целая страна.

В последней строфе взгляд поднимается: от хижины к городу, от города к поэтам — Нарекаци, жившему в X веке, и Кучаку, певцу любви, — а от поэтов к Арарату. Нимб, который художники пишут вокруг головы святого, Чаренц отдаёт поэту. А гора названа «дорогой к недостижимой славе». Она стоит на виду у Еревана, но за закрытой границей. Можно смотреть на неё каждое утро и не мочь туда пойти. Может быть, поэтому её так и любят.

## Слова

- **саз** — струнный инструмент с длинным грифом
- **Наири** — древнее название Армянского нагорья; у поэтов — Армения
- **Масис** — армянское имя горы Арарат
- **чело** — лоб (высокое слово)
- **эпитет** — яркое, образное определение

## Подумай

1. Составь свой список из пяти любимых вещей на родине — по одной для каждого чувства.
2. Можно ли любить страну и ясно видеть её недостатки? Какие строки ты привёл бы как довод?`,
    },
    [
      q(t("In Charents's 'I Love My Sweet Armenia's…', why does he also name black hut walls and wounds?", "«Ես իմ անուշ Հայաստանի» բանաստեղծության մեջ Չարենցն ինչո՞ւ է հիշատակում նաև սև պատերն ու վերքերը։", "Почему Чаренц в стихотворении о любви к «сладкой Армении» называет и чёрные стены хижин, и раны?"), [t("He wants to persuade people to leave", "Ուզում է համոզել մարդկանց հեռանալ", "Он хочет убедить людей уехать"), t("He is describing another country", "Ուրիշ երկիր է նկարագրում", "Он описывает другую страну"), t("His love includes the country's poverty and pain", "Նրա սերն ընդգրկում է նաև երկրի աղքատությունն ու ցավը", "Его любовь включает и бедность, и боль страны")], 2, t("He uses the same verb, 'I love', for beauty and for suffering.", "Նույն «սիրում եմ» բայը նա գործածում է և՛ գեղեցկության, և՛ տառապանքի մասին։", "Один и тот же глагол «люблю» относится и к красоте, и к страданию.")),
      q(t("What is unusual about the epithet 'arevaham' (sun-tasting) in Charents's 'I Love My Sweet Armenia's…'?", "Ի՞նչն է անսովոր «արևահամ» մակդիրի մեջ Չարենցի «Ես իմ անուշ Հայաստանի» բանաստեղծության մեջ։", "Чем необычен эпитет «аревахам» (со вкусом солнца) у Чаренца в «Ес им ануш Айастани»?"), [t("It joins light and taste in one word", "Մեկ բառի մեջ միացնում է լույսն ու համը", "Он соединяет в одном слове свет и вкус"), t("It is borrowed from another language", "Փոխառված է այլ լեզվից", "Он заимствован из другого языка"), t("It means 'very old'", "Նշանակում է «շատ հին»", "Он означает «очень старый»")], 0, t("We see the sun but do not taste it; the poet lets one sense speak for another.", "Արևը տեսնում ենք, բայց չենք ճաշակում. բանաստեղծը մի զգայարանին խոսեցնում է մյուսի փոխարեն։", "Солнце мы видим, а не пробуем на вкус; поэт заставляет одно чувство говорить за другое.")),
      match(t("In Charents's 'I Love My Sweet Armenia's…', match the word with its meaning.", "Համապատասխանեցրու Չարենցի «Ես իմ անուշ Հայաստանի» գործի բառերն ու դրանց իմաստները։", "Соедини слова из стихотворения Чаренца с их значениями."), [[t("saz", "սազ", "саз"), t("a string instrument", "լարային նվագարան", "струнный инструмент")], [t("Masis", "Մասիս", "Масис"), t("Mount Ararat", "Արարատ լեռը", "гора Арарат")], [t("Nairi", "Նաիրի", "Наири"), t("an ancient name connected with Armenia", "Հայաստանի հետ կապված հին անուն", "древнее имя, связанное с Арменией")], [t("Kuchak", "Քուչակ", "Кучак"), t("a singer of love songs", "սիրո երգիչ", "певец любви")]]),
      q(t("In Charents's 'I Love My Sweet Armenia's…', Mount Masis is loved 'like a road to unreachable glory'. What feeling does this comparison add?", "Չարենցի «Ես իմ անուշ Հայաստանի» գործում Մասիսը սիրված է «ինչպես անհաս փառքի ճամփա»։ Ի՞նչ զգացում է ավելացնում այս համեմատությունը։", "У Чаренца гора Масис любима, «словно дорога к недостижимой славе». Какое чувство добавляет это сравнение?"), [t("Boredom", "Ձանձրույթ", "Скуку"), t("Longing for something visible but out of reach", "Կարոտ տեսանելի, բայց անհասանելի բանի հանդեպ", "Тоску по тому, что видно, но недоступно"), t("Fear of heights", "Բարձրության վախ", "Страх высоты"), t("Pride in having climbed it", "Սարը բարձրացած լինելու հպարտություն", "Гордость за восхождение")], 1, t("The mountain is always in view and yet cannot be reached.", "Սարը միշտ աչքի առաջ է, բայց հասնել նրան չի լինում։", "Гора всегда перед глазами, но до неё не дойти.")),
    ],
    15,
  ),
];
