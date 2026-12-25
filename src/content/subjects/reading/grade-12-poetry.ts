import { lesson, match, q, t } from "../../types";
import { verse } from "./kit";

const wind = {
  first: verse(`
O wild West Wind, thou breath of Autumn's being,
Thou, from whose unseen presence the leaves dead
Are driven, like ghosts from an enchanter fleeing,

Yellow, and black, and pale, and hectic red,
Pestilence-stricken multitudes: O thou,
Who chariotest to their dark wintry bed

The winged seeds, where they lie cold and low,
Each like a corpse within its grave, until
Thine azure sister of the Spring shall blow

Her clarion o'er the dreaming earth, and fill
(Driving sweet buds like flocks to feed in air)
With living hues and odours plain and hill:

Wild Spirit, which art moving everywhere;
Destroyer and preserver; hear, oh hear!`),
  last: verse(`
Make me thy lyre, even as the forest is:
What if my leaves are falling like its own!
The tumult of thy mighty harmonies

Will take from both a deep, autumnal tone,
Sweet though in sadness. Be thou, Spirit fierce,
My spirit! Be thou me, impetuous one!

Drive my dead thoughts over the universe
Like withered leaves to quicken a new birth!
And, by the incantation of this verse,

Scatter, as from an unextinguished hearth
Ashes and sparks, my words among mankind!
Be through my lips to unawakened earth

The trumpet of a prophecy! O Wind,
If Winter comes, can Spring be far behind?`),
  end: verse(`
O Wind,
If Winter comes, can Spring be far behind?`),
};

const ithaka = verse(`
Σα βγεις στον πηγαιμό για την Ιθάκη,
να εύχεσαι νάναι μακρύς ο δρόμος,
γεμάτος περιπέτειες, γεμάτος γνώσεις.`);

const tekeyan = verse(`
Ինչ որ գընաց ուրիշին՝ վերադարձաւ անուշցած
Ու զօրացած՝ հոգիիս մէջ մնալու յաւիտեան.
Ինչ որ տարաւ Սէրն ինձմէ՝ չըկորսնցուց զայն Աստուած,
Տըւաւ ինձ ետ ու ըրաւ կեանքըս անով մի՛շտ բուրեան…`);

export const poetry = [
  lesson(
    "ode-to-the-west-wind",
    ["Ode to the West Wind — Percy Bysshe Shelley", "Ձոն արևմտյան քամուն — Պերսի Բիշ Շելլի", "Ода западному ветру — Перси Биши Шелли"],
    {
      en: ["Explain how the wind can both destroy and preserve", "Follow the poet from praise to request", "Understand the famous last question"],
      hy: ["Բացատրել, թե քամին ինչպես կարող է և՛ կործանել, և՛ պահպանել", "Հետևել բանաստեղծին՝ գովքից մինչև խնդրանք", "Հասկանալ նշանավոր վերջին հարցը"],
      ru: ["Объяснить, как ветер может и разрушать, и хранить", "Проследить путь поэта от хвалы к просьбе", "Понять знаменитый последний вопрос"],
    },
    {
      en: `Percy Bysshe Shelley (1792–1822) was an English Romantic poet and a rebel, who lived his last years in Italy and drowned there at twenty-nine. He wrote this ode in 1819, in a wood by the river Arno near Florence, on a stormy autumn day. It has five sections; here are the first and the last.

## I

${wind.first}

## What lies between

In the second section the wind rules the sky: loose clouds are torn from the heavens like leaves from tangled boughs, and the storm spreads like the wild hair of a frenzied dancer. In the third it rules the sea: it wakes the blue Mediterranean, which was dreaming all summer of old palaces and towers, and cuts the Atlantic into chasms, so that the plants on the very bottom grow grey with fear. Leaf, cloud, wave: three kingdoms, one master.

Then, in the fourth, somebody small steps forward: *I*. If I were a dead leaf, you might carry me; if I were a cloud, I might fly with you; a wave, I might share your strength. Or if I were still a boy, when to outrun you hardly seemed a dream. But the weight of the hours has chained and bowed one who is too much like you: untamed, swift and proud.

## V

${wind.last}

## Reading slowly

Begin with the two words that hold the whole ode: *destroyer and preserver*. The same wind tears off the leaves and carries the seeds. The leaves are an unhappy crowd, yellow, black, pale, feverish red, sick people running from a sorcerer. But among them something with wings travels too, and is laid in the ground "like a corpse within its grave". Watch the word *until*. Everything turns on it. A grave out of which something rises in spring is not really a grave.

Now see what he asks for. Not peace, not shelter, not even happiness. He asks to be *used*. "Make me thy lyre." A lyre is silent by itself; hung in the wind, it sings. A forest is such a lyre: its music comes precisely from what it is losing. *What if my leaves are falling like its own!* He was twenty-seven, within a year he had buried two children, he was hardly read at home, and yet he does not beg the wind to stop. He says: then let there at least be music from it.

And then the request grows bolder: not only play on me, but *be me*. My thoughts are dead leaves? Good: leaves make the soil in which new things grow. My words are ashes? Then the fire is not yet out, and there are sparks among them. Scatter them.

The form helps. The lines are linked in threes, the middle rhyme of one group becoming the outer rhyme of the next (*being – dead – fleeing, red – thou – bed*), the pattern Dante used in his *Divine Comedy*. Each stanza hands something on to the following one, as the wind passes a leaf along.

## The last line

It is a question, not a statement. Shelley could have written that spring always follows winter. Anyone can say this in April. He asks it in autumn, with the worst still ahead of him; and asking is braver. Notice too that he does not promise that the *same* leaves will return. They will not. What comes back is life.

This line has been repeated in prisons, in hospitals and in hungry cities. It does not tell us how long the winter will last. It tells us only what it is: a season.

## Words to know

- **ode**: a solemn poem addressed to someone or something
- **hectic**: here, feverish
- **pestilence**: a deadly disease that spreads among people
- **clarion**: a clear-sounding trumpet
- **impetuous**: rushing forward without holding back

## Think about it

1. What in your life has been destroyed and preserved by the same event?
2. Why is a question a stronger ending here than an answer?`,
      hy: `Պերսի Բիշ Շելլին (1792–1822) անգլիացի ռոմանտիկ բանաստեղծ էր և ըմբոստ, վերջին տարիներն ապրել է Իտալիայում և այնտեղ էլ խեղդվել է քսանինը տարեկանում։ Այս ձոնը գրել է 1819 թվականին, Ֆլորենցիայի մոտ, Առնո գետի ափի անտառում, աշնան մի փոթորկոտ օր։ Այն հինգ մաս ունի, այստեղ առաջինն ու վերջինն են՝ այս հավելվածի համար արված բառացի, անհանգ թարգմանությամբ։

## I

${verse(`
Օ՜ վայրի արևմտյան քամի, աշնան էության շո՛ւնչ,
դու, որի անտեսանելի ներկայությունից մեռած տերևները
քշվում են, ինչպես կախարդից փախչող ուրվականներ,

դեղին ու սև, գունատ ու տենդոտ կարմիր,
ժանտախտից զարկված բազմություններ. օ՜ դու,
որ դեպի մութ ձմեռային անկողինը կառքով ես տանում

թևավոր սերմերը, ուր նրանք պառկում են՝ սառը, ցածում,
ամեն մեկը՝ դիակ իր շիրմի մեջ, մինչև որ
քո լազուր քույրը՝ Գարունը, փչի

իր շեփորը երազող երկրի վրա և լցնի
(քաղցր բողբոջները քշելով օդում արածելու, ինչպես հոտեր)
դաշտն ու բլուրը կենդանի գույներով ու բույրերով.

վայրի՛ Ոգի, որ շարժվում ես ամենուր,
կործանո՛ղ և պահպանո՛ղ, լսի՛ր, օ՜, լսի՛ր։`)}

## Ինչ կա միջին մասերում

Երկրորդ մասում քամին իշխում է երկնքին. ամպերը պոկվում են, ինչպես տերևներն են պոկվում ճյուղերից, և փոթորիկը փռվում է՝ խելացնոր պարուհու վայրի մազերի պես։ Երրորդում իշխում է ծովին. արթնացնում է կապույտ Միջերկրականը, որն ամբողջ ամառ երազում էր հին պալատների ու աշտարակների մասին, և խոր անդունդներ է բացում Ատլանտյանում, այնպես որ հատակի բույսերն անգամ վախից գորշանում են։ Տերև, ամպ, ալիք՝ երեք թագավորություն, մեկ տիրակալ։

Չորրորդ մասում մի փոքրիկ մեկն է առաջ գալիս՝ *ես*։ Եթե մեռած տերև լինեի, ինձ կտանեիր, եթե ամպ լինեի, կթռչեի քեզ հետ, եթե ալիք՝ կկիսեի քո ուժը։ Կամ եթե դեռ տղա լինեի, երբ քեզնից արագ վազելը հազիվ էր երազ թվում։ Բայց ժամերի ծանրությունը շղթայել ու կքել է մեկին, որը չափազանց նման է քեզ՝ անսանձ, արագ ու հպարտ։

## V

${verse(`
Դարձրո՛ւ ինձ քո քնարը, ինչպես անտառն է քնար.
ի՞նչ փույթ, որ իմ տերևներն էլ են թափվում նրա տերևների պես։
Քո հզոր ներդաշնակությունների ժխորը

երկուսիցս էլ մի խոր, աշնանային ձայն կառնի՝
քաղցր՝ թեկուզ տխուր։ Եղի՛ր, կատաղի՛ Ոգի,
իմ ոգին։ Եղի՛ր ես, դու՝ սրընթա՛ց։

Քշի՛ր մեռած մտքերս տիեզերքով մեկ,
ինչպես թառամած տերևներ, որ նոր ծնունդ արթնանա։
Եվ այս տողերի հմայանքով

ցրի՛ր, ինչպես չմարած օջախից
մոխիր ու կայծեր, իմ խոսքերը մարդկանց մեջ։
Իմ շուրթերով եղի՛ր չարթնացած երկրի համար

մարգարեության շեփոր։ Օ՜ Քամի,
եթե գալիս է Ձմեռը, Գարունը կարո՞ղ է հեռու լինել։`)}

Վերջին տողերը բնագրով.

${wind.end}

## Դանդաղ ընթերցում

Սկսիր այն երկու բառից, որոնց վրա հենված է ամբողջ ձոնը՝ *կործանող և պահպանող*։ Նույն քամին պոկում է տերևները և տանում սերմերը։ Տերևները դժբախտ ամբոխ են՝ դեղին, սև, գունատ, տենդոտ կարմիր, կախարդից փախչող հիվանդներ։ Բայց նրանց մեջ ճամփորդում է նաև թևավոր մի բան և հող է իջնում «ինչպես դիակ իր շիրմի մեջ»։ Ուշադրություն դարձրու *մինչև որ* խոսքին։ Ամեն ինչ դրա վրա է շրջվում։ Գերեզմանը, որից գարնանը մի բան է ելնում, իրականում գերեզման չէ։

Հիմա տես, թե ինչ է նա խնդրում։ Ո՛չ հանգիստ, ո՛չ ապաստան, ո՛չ էլ նույնիսկ երջանկություն։ Խնդրում է, որ իրեն *գործածեն*։ «Դարձրո՛ւ ինձ քո քնարը»։ Քնարն ինքնին լուռ է, քամու մեջ կախված՝ երգում է։ Անտառն էլ այդպիսի քնար է, և նրա երաժշտությունը գալիս է հենց այն բանից, ինչ կորցնում է։ Շելլին քսանյոթ տարեկան էր, մեկ տարվա մեջ երկու երեխա էր թաղել, հայրենիքում հազիվ էին նրան կարդում, և, այնուամենայնիվ, չի աղերսում, որ քամին դադարի։ Ասում է՝ գոնե թող երաժշտություն ծնվի դրանից։

Հետո խնդրանքն ավելի համարձակ է դառնում. ոչ միայն նվագիր ինձ վրա, այլև *եղիր ես*։ Մտքերս մեռած տերևնե՞ր են։ Լավ, տերևներն են ստեղծում այն հողը, որտեղ նորն է աճում։ Խոսքերս մոխի՞ր են։ Ուրեմն կրակը դեռ չի մարել, և մոխրի մեջ կայծեր կան։ Ցրի՛ր դրանք։

Ձևն էլ է օգնում։ Բնագրում տողերը կապված են եռյակներով, և մի եռյակի միջին հանգը դառնում է հաջորդի եզրային հանգը, ինչպես Դանտեի «Աստվածային կատակերգության» մեջ։ Ամեն տուն մի բան է փոխանցում հաջորդին, ինչպես քամին՝ տերևը։

## Վերջին տողը

Դա հարց է, ոչ թե պնդում։ Շելլին կարող էր գրել, որ ձմռանը միշտ հետևում է գարունը։ Ապրիլին դա ամեն մարդ կասի։ Նա հարցնում է աշնանը, երբ ամենավատը դեռ առջևում է, իսկ այդպես հարցնելն ավելի խիզախ է։ Նկատիր նաև, որ չի խոստանում, թե *նույն* տերևները կվերադառնան։ Չեն վերադառնա։ Վերադառնում է կյանքը։

Այս տողը կրկնել են բանտերում, հիվանդանոցներում, սոված քաղաքներում։ Այն չի ասում, թե որքան է տևելու ձմեռը։ Ասում է միայն, թե ինչ է ձմեռը՝ տարվա եղանակ։

## Բառեր

- **ձոն**՝ մեկին կամ մի բանի ուղղված հանդիսավոր բանաստեղծություն
- **տենդոտ**՝ բարձր ջերմությունից այրվող
- **ժանտախտ**՝ մահաբեր վարակիչ հիվանդություն
- **քնար**՝ հին լարային նվագարան, նաև՝ բանաստեղծության խորհրդանիշ
- **սրընթաց**՝ շատ արագ, անզուսպ առաջ նետվող

## Մտածիր

1. Քո կյանքում ի՞նչն է նույն դեպքը և՛ կործանել, և՛ պահպանել։
2. Ինչո՞ւ է հարցն այստեղ պատասխանից ավելի ուժեղ ավարտ։`,
      ru: `Перси Биши Шелли (1792–1822) — английский поэт-романтик и бунтарь; последние годы он жил в Италии и там же утонул двадцати девяти лет. Эту оду он написал в 1819 году, в лесу на берегу Арно близ Флоренции, в бурный осенний день. В ней пять частей; здесь первая и последняя — в дословном нерифмованном переводе, сделанном для этого приложения.

## I

${verse(`
О дикий Западный Ветер, дыханье самой Осени,
ты, от чьего незримого присутствия мёртвые листья
бегут, как призраки от чародея,

жёлтые, и чёрные, и бледные, и лихорадочно-красные,
толпы, поражённые чумой; о ты,
кто мчит, как на колеснице, к тёмному зимнему ложу

крылатые семена, и они лежат там, холодные, в глубине,
каждое — словно тело в могиле, пока
твоя лазурная сестра, Весна, не затрубит

в свой рог над дремлющей землёй и не наполнит
(выгоняя нежные почки, как стада, пастись в воздухе)
живыми красками и запахами равнину и холм;

дикий Дух, что движется повсюду,
разрушитель и хранитель, — услышь, о, услышь!`)}

## Что между ними

Во второй части ветер властвует над небом: рыхлые тучи отрываются, как листья от спутанных ветвей, и гроза раскидывается, словно растрёпанные волосы исступлённой плясуньи. В третьей — над морем: он будит синее Средиземное, всё лето дремавшее и видевшее во сне старые дворцы и башни, и раскалывает Атлантику безднами, так что даже растения на самом дне седеют от страха. Лист, туча, волна: три царства, один владыка.

А в четвёртой выступает вперёд кто-то маленький: *я*. Будь я мёртвым листом, ты понёс бы меня; будь я облаком, я летел бы с тобой; будь волной — делил бы твою силу. Или будь я ещё мальчишкой, когда обогнать тебя вовсе не казалось мечтой. Но груз часов сковал и согнул того, кто слишком похож на тебя: неукротимого, быстрого и гордого.

## V

${verse(`
Сделай меня своей лирой, как сделал ею лес:
что из того, что и мои листья падают, как его!
Гул твоих могучих созвучий

извлечёт из обоих глубокий осенний звук,
сладостный, хоть и печальный. Стань, яростный Дух,
моим духом! Стань мною, неудержимый!

Гони мои мёртвые мысли по вселенной,
как увядшие листья, чтобы ускорить новое рождение!
И заклинанием этих стихов

рассыпь, как из непогасшего очага
пепел и искры, мои слова среди людей!
Стань через мои уста для непробуждённой земли

трубой пророчества! О Ветер,
если пришла Зима, далеко ли может быть Весна?`)}

Последние строки в оригинале:

${wind.end}

## Медленное чтение

Начни с двух слов, на которых держится вся ода: *разрушитель и хранитель*. Один и тот же ветер срывает листья и несёт семена. Листья — несчастная толпа, жёлтая, чёрная, бледная, лихорадочно-красная: больные, бегущие от чародея. Но среди них путешествует и нечто крылатое и ложится в землю «словно тело в могиле». Следи за словом *пока*. На нём всё поворачивается. Могила, из которой весной что-то встаёт, — не совсем могила.

Теперь посмотри, о чём он просит. Не о покое, не о приюте, даже не о счастье. Он просит, чтобы им *воспользовались*. «Сделай меня своей лирой». Сама по себе лира молчит; на ветру она поёт. Лес — такая же лира, и музыка его рождается именно из того, что он теряет. Шелли было двадцать семь, за один год он похоронил двоих детей, на родине его почти не читали, — и всё же он не умоляет ветер утихнуть. Он говорит: пусть тогда из этого выйдет хотя бы музыка.

А потом просьба становится смелее: не только играй на мне, но *стань мною*. Мои мысли — мёртвые листья? Хорошо: из листьев получается почва, на которой растёт новое. Мои слова — пепел? Значит, огонь ещё не погас и в пепле есть искры. Рассыпь их.

Помогает и форма. В оригинале строки связаны по три, и средняя рифма одной тройки становится крайней рифмой следующей, как в «Божественной комедии» Данте. Каждая строфа что-то передаёт дальше — как ветер передаёт лист.

## Последняя строка

Это вопрос, а не утверждение. Шелли мог бы написать, что за зимой всегда приходит весна. В апреле это скажет всякий. Он спрашивает осенью, когда худшее ещё впереди, а так спросить — смелее. Заметь и то, что он не обещает возвращения *тех же* листьев. Они не вернутся. Возвращается жизнь.

Эту строку повторяли в тюрьмах, в больницах, в голодных городах. Она не говорит, сколько продлится зима. Она говорит лишь, что такое зима: время года.

## Слова

- **ода** — торжественное стихотворение, обращённое к кому-то или чему-то
- **исступлённый** — вне себя от сильного чувства
- **лира** — древний струнный инструмент, символ поэзии
- **заклинание** — слова, которым приписывают волшебную силу

## Подумай

1. Что в твоей жизни одно и то же событие и разрушило, и сохранило?
2. Почему вопрос здесь — более сильный конец, чем ответ?`,
    },
    [
      q(t("In Shelley's 'Ode to the West Wind', why is the wind called both 'destroyer and preserver'?", "Շելլիի «Ձոն արևմտյան քամուն» գործում ինչո՞ւ է քամին կոչվում «կործանող և պահպանող»։", "Почему в «Оде западному ветру» Шелли ветер назван «разрушителем и хранителем»?"), [t("It is weak in summer and strong in winter", "Ամռանը թույլ է, ձմռանը՝ ուժեղ", "Летом он слаб, а зимой силён"), t("It breaks ships and builds towns", "Նավեր է ջարդում և քաղաքներ կառուցում", "Он ломает корабли и строит города"), t("It tears off dead leaves and carries seeds that will grow", "Պոկում է մեռած տերևները և տանում սերմերը, որոնք կծլեն", "Он срывает мёртвые листья и несёт семена, которые взойдут")], 2, t("One and the same movement ends the old life and saves the new.", "Նույն շարժումն ավարտում է հին կյանքը և փրկում նորը։", "Одно и то же движение кончает старую жизнь и спасает новую.")),
      q(t("What does Shelley ask for with the words 'Make me thy lyre' in 'Ode to the West Wind'?", "Ի՞նչ է խնդրում Շելլին «Դարձրո՛ւ ինձ քո քնարը» խոսքերով («Ձոն արևմտյան քամուն»)։", "О чём просит Шелли словами «Сделай меня своей лирой» в «Оде западному ветру»?"), [t("That the wind should speak through him", "Որ քամին խոսի իր միջոցով", "Чтобы ветер заговорил через него"), t("That he should become a rich musician", "Որ ինքը հարուստ երաժիշտ դառնա", "Чтобы он стал богатым музыкантом"), t("That the wind should leave the forest alone", "Որ քամին հանգիստ թողնի անտառը", "Чтобы ветер оставил лес в покое"), t("That autumn should end sooner", "Որ աշունը շուտ վերջանա", "Чтобы осень скорее кончилась")], 0, t("As wind draws music from the forest, he wants it to draw poetry from him.", "Ինչպես քամին անտառից երաժշտություն է հանում, նա ուզում է, որ իրենից էլ պոեզիա հանի։", "Как ветер извлекает музыку из леса, так пусть извлечёт стихи из него.")),
      q(t("How can the last line of Shelley's 'Ode to the West Wind', 'If Winter comes, can Spring be far behind?', best be understood?", "Ինչպե՞ս հասկանալ Շելլիի «Ձոն արևմտյան քամուն» գործի վերջին տողը՝ «եթե գալիս է Ձմեռը, Գարունը կարո՞ղ է հեռու լինել»։", "Как лучше понять последнюю строку «Оды западному ветру» Шелли: «если пришла Зима, далеко ли может быть Весна?»"), [t("As a weather forecast", "Որպես եղանակի տեսություն", "Как прогноз погоды"), t("As hope: hard times already lead towards renewal", "Որպես հույս. դժվար ժամանակն արդեն տանում է դեպի նորոգում", "Как надежду: трудное время уже ведёт к обновлению"), t("As a complaint about the cold", "Որպես ցրտից գանգատ", "Как жалобу на холод")], 1, t("Winter and spring stand for despair and rebirth, in one person and in society.", "Ձմեռն ու գարունը խորհրդանշում են հուսահատությունն ու վերածնունդը՝ և՛ մարդու, և՛ հասարակության մեջ։", "Зима и весна означают отчаяние и возрождение — и в человеке, и в обществе.")),
      match(t("In Shelley's 'Ode to the West Wind', match each image with its idea.", "Շելլիի «Ձոն արևմտյան քամուն» գործում համապատասխանեցրու պատկերն ու գաղափարը։", "Соедини образы «Оды западному ветру» Шелли с их смыслом."), [[t("dead leaves", "մեռած տերևներ", "мёртвые листья"), t("what is worn out", "հնացածը, սպառվածը", "отжившее")], [t("winged seeds", "թևավոր սերմեր", "крылатые семена"), t("life waiting for its time", "իր ժամին սպասող կյանքը", "жизнь, ждущая своего часа")], [t("ashes and sparks", "մոխիր ու կայծեր", "пепел и искры"), t("the poet's words", "բանաստեղծի խոսքերը", "слова поэта")]]),
    ],
    20,
  ),
  lesson(
    "ithaka-cavafy",
    ["Ithaka — C. P. Cavafy", "Իթակա — Կոնստանդինոս Կավաֆիս", "Итака — Константинос Кавафис"],
    {
      en: ["Recognise Homer's Odyssey behind a modern poem", "Explain what Ithaka gives and what it cannot give", "Discuss goal and journey in your own plans"],
      hy: ["Ժամանակակից բանաստեղծության հետևում ճանաչել Հոմերոսի «Ոդիսականը»", "Բացատրել, թե ինչ է տալիս Իթական և ինչ չի կարող տալ", "Քննարկել նպատակն ու ճանապարհը քո ծրագրերում"],
      ru: ["Узнать «Одиссею» Гомера за современным стихотворением", "Объяснить, что Итака даёт и чего дать не может", "Обсудить цель и путь в собственных планах"],
    },
    {
      en: `Constantine Cavafy (1863–1933) was a Greek poet who lived in Alexandria, Egypt, worked for thirty years in an irrigation office, and printed his poems on loose sheets for friends. "Ithaka" appeared in 1911. In Homer's *Odyssey* the hero needs ten years to sail home from Troy to his island, Ithaka.

## The beginning in Greek

${ithaka}

## A translation made for this app

${verse(`
As you leave harbour, bound for Ithaka,
ask that the way be a long one,
crowded with adventures, crowded with knowledge.
Laistrygonians, Cyclopes,
Poseidon in his anger: have no fear of them.
Nothing of that kind will cross your path
while your thinking stays lofty, while a rare
excitement stirs your spirit and your body.
Laistrygonians, Cyclopes,
wild Poseidon: you will run into none of them
if you are not transporting them in your own soul,
if your own soul does not stand them in your way.

Ask that the way be a long one.
Let the summer mornings be many
on which (how gladly, how happily!)
you sail into ports your eyes have not met yet.
Linger at the trading posts of the Phoenicians
and get yourself good wares:
coral and mother-of-pearl, ebony and amber,
and heady perfumes of all sorts,
heady perfumes, as plentifully as you can.
Visit town after town in Egypt
to study, and study more, with the learned.

Let Ithaka never leave your thoughts.
Your destiny is to reach her.
Only do not rush the crossing in the least.
It is better for it to take years and years,
so that you drop anchor at the island in old age,
wealthy with what the way has brought you,
and look for no wealth from Ithaka.

It was Ithaka who gave you the splendid voyage.
But for her you would never have put to sea.
There is nothing else she has to give.

And should she seem poor to you, she has not cheated you.
You are so wise now, you have lived through so much,
that you must know already what an Ithaka is, and what Ithakas are.`)}

## Reading slowly

A strange wish! We tell travellers: *may you get there quickly.* Cavafy says the opposite: may it take long. Homer's Odysseus would have been furious. All he wanted was home; the road was the curse. Cavafy, who loved the ancient poet, turns him gently inside out.

Look at the monsters. The Laistrygonians are giants who smashed Odysseus's ships and ate his sailors; a Cyclops shut him in a cave; the sea-god Poseidon hunted him with storms. The poem does not say that they do not exist. It says that you will not meet them *if you are not transporting them in your own soul*. Is that true? Not of every misfortune: storms do come to good people. But think how many monsters we bring in our own luggage: envy, fear of ridicule, an insult we have been feeding for years.

Then come the treasures, and they are of two kinds. In the markets one can buy: pearl, coral, amber, scents; the poet is no enemy of beautiful things. But the last stop is different. In Egypt one can only learn. And there the verb is doubled: *to study, and study more*.

The middle of the poem guards against a mistake. A careless reader says: "So the goal is unimportant, only the way matters." No! *Let Ithaka never leave your thoughts.* But for her you would never have put to sea. A person without an Ithaka does not travel, but drifts. The goal gives the road its direction; the road gives the traveller everything else.

And at the end the island turns out to be stony and small. Perhaps the profession you dreamed of has much paperwork in it; perhaps the city is noisy, and the victory lasted one evening. Were you cheated? The poem answers calmly: no. The gift was given long before, piece by piece, on the way, and it is you yourself, the person who can now stand on this poor shore and understand.

And notice the word *Ithakas* at the very end. In the plural. There is not one island in a life, but several, and everyone has their own.

The language is as plain as talk; there is no regular rhyme, hardly a comparison. An old, polite voice speaks to a young person at the harbour. He doesn't hold them back. He only asks them not to look at the clock.

## Words to know

- **Laistrygonians**: man-eating giants in the *Odyssey*
- **Cyclops** (plural *Cyclopes*): a one-eyed giant
- **mother-of-pearl**: the shining inside layer of some shells
- **ebony**: hard black wood

## Think about it

1. What is your Ithaka now? What has the road towards it already given you?
2. Which "Poseidon" do you carry with you, and how could you leave him on the shore?`,
      hy: `Կոնստանդինոս Կավաֆիսը (1863–1933) հույն բանաստեղծ էր, ապրել է Եգիպտոսի Ալեքսանդրիա քաղաքում, երեսուն տարի աշխատել ոռոգման գրասենյակում և իր բանաստեղծություններն առանձին թերթերով տպել ընկերների համար։ «Իթական» լույս է տեսել 1911 թվականին։ Հոմերոսի «Ոդիսականում» հերոսին տասը տարի է պետք, որ Տրոյայից տուն՝ իր Իթակա կղզին հասնի։

## Սկիզբը հունարեն

${ithaka}

## Այս հավելվածի համար արված թարգմանություն

${verse(`
Երբ ճամփա ելնես դեպի Իթակա,
ցանկացիր, որ երկար լինի ճանապարհը,
արկածներով լի, իմացությամբ լի։
Լեստրիգոններից ու Կիկլոպներից,
զայրացած Պոսեյդոնից մի՛ վախեցիր.
ճանապարհիդ այդպիսի բան երբեք չես գտնի,
եթե միտքդ բարձր մնա, եթե նուրբ
մի հուզում դիպչի հոգուդ ու մարմնիդ։
Լեստրիգոններին ու Կիկլոպներին,
կատաղի Պոսեյդոնին չես հանդիպի,
եթե նրանց հոգուդ մեջ չես տանում,
եթե հոգիդ չի կանգնեցնում նրանց քո առաջ։

Ցանկացիր, որ երկար լինի ճանապարհը։
Շատ լինեն ամառային առավոտները,
երբ՝ ի՜նչ հաճույքով, ի՜նչ խնդությամբ,
մտնես առաջին անգամ տեսած նավահանգիստներ.
կանգ առնես փյունիկյան շուկաներում
և ձեռք բերես լավ իրեր՝
սադափ ու մարջան, սաթ ու եբենոս,
և նրբին բուրմունքներ ամեն տեսակ,
որքան կարող ես՝ շատ նրբին բուրմունքներ.
գնաս եգիպտական շատ քաղաքներ՝
սովորելու, նորից սովորելու գիտուններից։

Իթական միշտ մտքումդ պահիր։
Այնտեղ հասնելն է քո ճակատագիրը։
Բայց երբեք մի՛ շտապեցրու ճամփորդությունը։
Լավ է՝ շատ տարիներ տևի,
և դու արդեն ծեր խարիսխ գցես կղզու մոտ,
հարուստ այն ամենով, ինչ շահել ես ճանապարհին,
չսպասելով, որ Իթական քեզ հարստություն տա։

Իթական քեզ տվեց գեղեցիկ ճամփորդությունը։
Առանց նրա ճամփա չէիր ելնի։
Ուրիշ ոչինչ չունի քեզ տալու։

Եվ եթե նրան աղքատ գտնես, Իթական քեզ չի խաբել։
Այդքան իմաստնացած, այդքան փորձառու,
արդեն հասկացած կլինես, թե ինչ են նշանակում Իթակաները։`)}

## Դանդաղ ընթերցում

Տարօրինա՜կ մաղթանք։ Մենք ճամփորդին ասում ենք՝ *շուտ հասնես*։ Կավաֆիսն ասում է հակառակը՝ թող երկար տևի։ Հոմերոսի Ոդիսևսը կկատաղեր. նա միայն տուն էր ուզում, ճանապարհն էր անեծքը։ Կավաֆիսը, որը սիրում էր հին բանաստեղծին, նրբորեն շրջում է նրա պատմությունը։

Նայիր հրեշներին։ Լեստրիգոնները հսկաներ են, որոնք ջարդեցին Ոդիսևսի նավերն ու կերան նավաստիներին, Կիկլոպը նրան փակեց քարանձավում, ծովի աստված Պոսեյդոնը հալածում էր փոթորիկներով։ Բանաստեղծությունը չի ասում, թե նրանք չկան։ Ասում է, որ չես հանդիպի, *եթե հոգուդ մեջ չես տանում*։ Ճի՞շտ է սա։ Ամեն դժբախտության մասին՝ ոչ. փոթորիկը լավ մարդկանց էլ է հասնում։ Բայց մտածիր, թե քանի հրեշ ենք մենք ինքներս բերում մեր ճամպրուկով՝ նախանձ, ծաղրվելու վախ, մի վիրավորանք, որը տարիներով կերակրում ենք։

Հետո գալիս են գանձերը, և դրանք երկու տեսակ են։ Շուկաներում կարելի է գնել սադափ, մարջան, սաթ, բուրմունք. բանաստեղծը գեղեցիկ իրերի թշնամի չէ։ Բայց վերջին կանգառն ուրիշ է։ Եգիպտոսում կարելի է միայն սովորել։ Եվ հենց այնտեղ բայը կրկնվում է՝ *սովորելու, նորից սովորելու*։

Բանաստեղծության մեջտեղը զգուշացնում է մի սխալից։ Անուշադիր ընթերցողը կասի. «Ուրեմն նպատակը կարևոր չէ, միայն ճանապարհն է կարևոր»։ Ո՛չ։ *Իթական միշտ մտքումդ պահիր։* Առանց նրա ճամփա չէիր ելնի։ Իթակա չունեցող մարդը չի ճամփորդում, այլ քշվում է հոսանքից։ Նպատակը ճանապարհին ուղղություն է տալիս, իսկ ճանապարհը ճամփորդին տալիս է մնացած ամեն ինչը։

Եվ վերջում կղզին դուրս է գալիս քարքարոտ ու փոքր։ Գուցե քո երազած մասնագիտության մեջ շատ թղթաբանություն կա, գուցե քաղաքն աղմկոտ է, իսկ հաղթանակը տևեց մեկ երեկո։ Խաբվա՞ծ ես։ Բանաստեղծությունը հանգիստ պատասխանում է՝ ոչ։ Նվերը վաղուց էր տրվել, մաս առ մաս, ճանապարհին, և այդ նվերը հենց դու ես՝ մարդը, որն այժմ կարող է կանգնել այս աղքատ ափին և հասկանալ։

Ուշադրություն դարձրու նաև վերջին տողի *Իթականեր* բառին։ Հոգնակի է։ Կյանքում մեկ կղզի չէ, մի քանիսն են, և ամեն մարդ իրենն ունի։

Լեզուն պարզ է, ինչպես զրույցը, կանոնավոր հանգ չկա, համեմատություններ գրեթե չկան։ Ծեր, քաղաքավարի մի ձայն նավահանգստում խոսում է երիտասարդի հետ։ Չի պահում նրան։ Միայն խնդրում է ժամացույցին չնայել։

## Բառեր

- **Լեստրիգոններ**՝ «Ոդիսականի» մարդակեր հսկաները
- **Կիկլոպ**՝ միաչքանի հսկա
- **սադափ**՝ խեցու ներսի շողշողուն շերտը
- **եբենոս**՝ սև, կարծր ծառատեսակ
- **խարիսխ գցել**՝ նավը կանգնեցնել

## Մտածիր

1. Հիմա ո՞րն է քո Իթական։ Նրան տանող ճանապարհն ի՞նչ է արդեն տվել քեզ։
2. Ո՞ր «Պոսեյդոնին» ես քեզ հետ տանում և ինչպե՞ս կարող ես նրան ափին թողնել։`,
      ru: `Константинос Кавафис (1863–1933) — греческий поэт, живший в египетской Александрии; тридцать лет он прослужил в управлении орошения, а стихи печатал на отдельных листках для друзей. «Итака» появилась в 1911 году. В «Одиссее» Гомера герой десять лет плывёт домой из Трои на свой остров Итаку.

## Начало по-гречески

${ithaka}

## Перевод, сделанный для этого приложения

${verse(`
Когда отправишься в путь на Итаку,
желай, чтобы дорога была долгой,
полной приключений, полной познаний.
Лестригонов и Киклопов,
гневного Посейдона не бойся:
ты никогда не встретишь их на своём пути,
если мысль твоя останется высокой, если тонкое
волнение коснётся твоего духа и тела.
Лестригонов и Киклопов,
свирепого Посейдона ты не встретишь,
если не несёшь их в своей душе,
если душа твоя не поставит их перед тобой.

Желай, чтобы дорога была долгой.
Пусть много будет летних утр,
когда — с каким наслаждением, с какой радостью! —
ты войдёшь в гавани, увиденные впервые;
задержись на финикийских рынках
и приобрети прекрасные вещи:
перламутр и коралл, янтарь и эбен,
и тонкие благовония всякого рода,
как можно больше тонких благовоний;
побывай во многих городах Египта,
чтобы учиться и учиться у знающих.

Всегда держи Итаку в мыслях.
Прийти туда — твоё предназначение.
Но никак не торопи путешествие.
Лучше пусть длится многие годы,
и пусть ты бросишь якорь у острова стариком,
богатым всем, что приобрёл в дороге,
не ожидая, что Итака даст тебе богатства.

Итака дала тебе прекрасное путешествие.
Без неё ты не пустился бы в путь.
Больше ей нечего тебе дать.

И если найдёшь её бедной, Итака тебя не обманула.
Таким мудрым ты стал, с таким опытом,
что уже поймёшь, что значат Итаки.`)}

## Медленное чтение

Странное пожелание! Путнику говорят: *скорее бы доехать*. Кавафис говорит обратное: пусть будет долго. Гомеровский Одиссей пришёл бы в ярость: он хотел только домой, дорога и была проклятием. Кавафис, любивший древнего поэта, осторожно выворачивает его историю наизнанку.

Посмотри на чудовищ. Лестригоны — великаны, которые разбили корабли Одиссея и съели моряков; Киклоп запер его в пещере; морской бог Посейдон преследовал бурями. Стихотворение не говорит, что их нет. Оно говорит, что ты их не встретишь, *если не несёшь их в душе*. Правда ли это? Не о всякой беде: бури настигают и хороших людей. Но подумай, сколько чудовищ мы привозим в собственном багаже: зависть, страх насмешки, обиду, которую кормим годами.

Дальше идут сокровища, и они двух родов. На рынках можно купить перламутр, коралл, янтарь, благовония; поэт вовсе не враг красивых вещей. Но последняя остановка иная. В Египте можно только учиться. И именно там глагол удвоен: *учиться и учиться*.

Середина стихотворения предостерегает от ошибки. Невнимательный читатель скажет: «Значит, цель неважна, важен только путь». Нет! *Всегда держи Итаку в мыслях.* Без неё ты не пустился бы в дорогу. Человек без Итаки не путешествует — его просто несёт течением. Цель даёт дороге направление, а дорога даёт путнику всё остальное.

И вот в конце остров оказывается каменистым и маленьким. Может быть, в профессии, о которой ты мечтал(а), много бумажной работы; город шумен, а победа длилась один вечер. Тебя обманули? Стихотворение спокойно отвечает: нет. Подарок был вручён задолго до этого, по частям, в пути, и этот подарок — ты сам, человек, который теперь может стоять на бедном берегу и понимать.

И обрати внимание на самое последнее слово: *Итаки*. Множественное число. В жизни не один остров, а несколько, и у каждого они свои.

Язык прост, как разговор; нет правильной рифмы, почти нет сравнений. Старый учтивый голос говорит в гавани с молодым человеком. Он его не удерживает. Он только просит не смотреть на часы.

## Слова

- **лестригоны** — великаны-людоеды из «Одиссеи»
- **киклоп (циклоп)** — одноглазый великан
- **перламутр** — блестящий внутренний слой раковины
- **эбен** — твёрдое чёрное дерево
- **благовония** — душистые вещества

## Подумай

1. Что сейчас твоя Итака? Что уже дала тебе дорога к ней?
2. Какого «Посейдона» ты везёшь с собой и как можно было бы оставить его на берегу?`,
    },
    [
      q(t("In Cavafy's 'Ithaka', why should the traveller wish for a long road?", "Կավաֆիսի «Իթակա» բանաստեղծության մեջ ինչո՞ւ պետք է ճամփորդը երկար ճանապարհ ցանկանա։", "Почему в «Итаке» Кавафиса путнику следует желать долгой дороги?"), [t("Because home is dangerous", "Որովհետև տունը վտանգավոր է", "Потому что дома опасно"), t("Because short roads are expensive", "Որովհետև կարճ ճանապարհը թանկ է", "Потому что короткая дорога дорога́"), t("Because Poseidon forbids speed", "Որովհետև Պոսեյդոնն արգելում է շտապել", "Потому что Посейдон запрещает спешить"), t("Because the road itself brings experience and joy", "Որովհետև հենց ճանապարհն է փորձ ու խնդություն տալիս", "Потому что сама дорога приносит опыт и радость")], 3, t("What makes the traveller rich is gathered on the way.", "Այն, ինչ հարստացնում է ճամփորդին, հավաքվում է ճանապարհին։", "Всё, что обогащает путника, собрано в пути.")),
      q(t("According to Cavafy's 'Ithaka', when will the traveller meet the Cyclopes and Poseidon?", "Ըստ Կավաֆիսի «Իթակայի»՝ ճամփորդը ե՞րբ կհանդիպի Կիկլոպներին ու Պոսեյդոնին։", "Когда, согласно «Итаке» Кавафиса, путник встретит Киклопов и Посейдона?"), [t("Only at night", "Միայն գիշերը", "Только ночью"), t("If he carries them in his own soul", "Եթե նրանց իր հոգու մեջ է տանում", "Если несёт их в собственной душе"), t("When he visits Egypt", "Երբ այցելի Եգիպտոս", "Когда посетит Египет")], 1, t("The monsters stand for inner fears and passions that we bring with us.", "Հրեշները մեր ներսի վախերն ու կրքերն են, որ հետներս ենք տանում։", "Чудовища — это внутренние страхи и страсти, которые мы берём с собой.")),
      q(t("What does Cavafy mean by saying that a poor Ithaka 'has not cheated you'?", "Ի՞նչ է ուզում ասել Կավաֆիսը, երբ գրում է, որ աղքատ Իթական «քեզ չի խաբել»։", "Что имеет в виду Кавафис, говоря, что бедная Итака «тебя не обманула»?"), [t("Her gift was the journey, not the riches", "Նրա նվերը ճանապարհն էր, ոչ թե հարստությունը", "Её даром было путешествие, а не богатства"), t("The island has hidden gold", "Կղզում թաքնված ոսկի կա", "На острове спрятано золото"), t("The traveller has come to the wrong island", "Ճամփորդը սխալ կղզի է եկել", "Путник приплыл не на тот остров")], 0, t("Without the goal there would have been no voyage and no wisdom.", "Առանց այդ նպատակի ո՛չ ճամփորդություն կլիներ, ո՛չ իմաստություն։", "Без этой цели не было бы ни пути, ни мудрости.")),
      q(t("Which reading of Cavafy's 'Ithaka' is a misunderstanding?", "Կավաֆիսի «Իթակայի» ո՞ր մեկնաբանությունն է սխալ։", "Какое толкование «Итаки» Кавафиса ошибочно?"), [t("The goal sets us on our way", "Նպատակն է մեզ ճամփա հանում", "Цель отправляет нас в путь"), t("Learning is among the best treasures", "Սովորելը լավագույն գանձերից է", "Учение — одно из лучших сокровищ"), t("It makes no difference whether we have a goal", "Միևնույն է՝ նպատակ ունե՞նք, թե՞ ոչ", "Безразлично, есть ли у нас цель")], 2, t("The traveller is told to keep Ithaka always in mind; without her there would be no road.", "Ճամփորդին ասվում է Իթական միշտ մտքում պահել, առանց նրա ճանապարհ չէր լինի։", "Путнику велено всегда помнить об Итаке: без неё не было бы дороги.")),
    ],
    20,
  ),
  lesson(
    "tekeyan-reckoning",
    ["The Reckoning — Vahan Tekeyan", "Հաշուեյարդար — Վահան Թեքեյան", "Подведение счёта — Ваан Текеян"],
    {
      en: ["Explain the paradox of keeping what one gives", "Read a Western Armenian stanza closely", "Compare two ways of counting a life"],
      hy: ["Բացատրել պարադոքսը՝ տվածն է մնում", "Ուշադիր կարդալ արևմտահայերեն քառատողը", "Համեմատել կյանքը հաշվելու երկու եղանակ"],
      ru: ["Объяснить парадокс: остаётся то, что отдано", "Внимательно прочитать западноармянскую строфу", "Сравнить два способа подсчитать жизнь"],
    },
    {
      en: `Vahan Tekeyan (1878–1945) was born in Constantinople and died in Cairo. He was away from home during the Genocide of 1915 and spent his life among refugees as a teacher, editor and public worker. He wrote in Western Armenian and was a master of the sonnet. The title of this poem means "settling accounts".

## The question

Imagine a man in the evening of his life who sits down at a table like a shopkeeper at the end of the year. In one column he writes what he has received, in the other what he has spent. What is left? What has life left me?

He begins to count, and something unexpected comes to light. The things he kept for himself have somehow gone: they have worn out, faded, been forgotten. And what remains to him, strange to say, is only that which he gave to others.

Here is how he says it, in one stanza of the original:

${tekeyan}

## A translation made for this app

${verse(`
Whatever went to another came back grown sweet
and grown strong, to stay in my soul for ever;
whatever Love took from me, God did not let it be lost:
He gave it back to me and with it made my life for ever fragrant…`)}

## Reading slowly

Every bookkeeper would protest. If I had ten coins and gave away three, I have seven. That is how things behave. But there are other goods that behave differently. If I teach you a song, we both have it. If I comfort you, I am not poorer by one comfort. If I love somebody, the love in me does not shrink by what I spend; it grows by it.

Tekeyan does not explain this; he shows it as a journey. What went to another *came back*. And it came back different: *grown sweet* and *grown strong*, like fruit that has ripened somewhere out of our sight. We had sent out something raw, perhaps an awkward kind word, and it returned as part of our own soul.

Now the second pair of lines. The first two spoke of what was given; here something is *taken*: "whatever Love took from me". Love does take: time, sleep, peace, sometimes the beloved person too. The poet had seen more than enough of such taking. And yet he does not say that it was lost. *God did not let it be lost.* It is given back as a scent. Why a scent? A scent cannot be put into a pocket or counted. The flower may be gone, and the room still smells of it.

The stanza is built on a movement there and back: *went – came back, took – gave back*. The pairs hold the lines like the two pans of a pair of scales, and the scales come to rest.

## The voice

Read the Armenian aloud, even if you know little of it. Western Armenian says *indzme* ("from me") and *ërav* ("made") where Eastern Armenian has *indznits* and *arets*; the old spelling keeps letters that are no longer written in Yerevan. This is the speech of Constantinople, of Aleppo, Beirut and Marseille, a language that itself was taken from its home, and was given back only because people passed it on to others: to children in orphanages, to pupils in small classrooms. Tekeyan was one of those who passed it on. His poem about giving is also, silently, about his language.

## Is he right?

One may object. Not every gift comes back. Some people are used, and thanked with nothing; there is a giving that is really fear of saying "no". The poem does not order us to give until nothing is left. It speaks of the evening count, when a person asks honestly: what do I have? And few people, at that table, remember first what they bought.

Compare two lists. On one: what I own. On the other: what I taught, whom I helped, what I made, whom I loved. The first list can be burned in a night, and Tekeyan's generation knew this better than any other. The second one cannot be carried off by anybody, because it is no longer in our house.

## Words to know

- **reckoning**: counting up, settling accounts
- **paradox**: a statement that seems impossible and yet is true
- **fragrant**: having a sweet smell
- **Western Armenian**: the literary language of Armenians from the Ottoman Empire and of much of the diaspora

## Think about it

1. What have you once given that is still yours?
2. When is giving *not* good for the one who gives? Where would you draw the line?`,
      hy: `Վահան Թեքեյանը (1878–1945) ծնվել է Կոստանդնուպոլսում և մահացել Կահիրեում։ 1915 թվականի ցեղասպանության օրերին նա հեռու էր տնից և կյանքն անցկացրել է գաղթականների մեջ՝ որպես ուսուցիչ, խմբագիր, հասարակական գործիչ։ Գրում էր արևմտահայերեն և սոնետի վարպետ էր։ Բանաստեղծության վերնագիրն այսօրվա ուղղագրությամբ «Հաշվեհարդար» է, այսինքն՝ հաշիվները փակել։

## Հարցը

Պատկերացրու մի մարդու, որը կյանքի երեկոյին նստում է սեղանի մոտ, ինչպես խանութպանը՝ տարեվերջին։ Մի սյունակում գրում է ստացածը, մյուսում՝ ծախսածը։ Ի՞նչ մնաց։ Կյանքից ինձ ի՞նչ մնաց։

Սկսում է հաշվել, և անսպասելի մի բան է պարզվում։ Այն, ինչ իր համար էր պահել, մի տեսակ չքացել է՝ մաշվել, խամրել, մոռացվել։ Իսկ մնացել է, որքան էլ տարօրինակ է, միայն այն, ինչ տվել է ուրիշին։

Ահա թե ինչպես է նա դա ասում բնագրի մի քառատողում.

${tekeyan}

## Նույնը՝ արևելահայերեն (այս հավելվածի համար)

${verse(`
Ինչ որ գնաց ուրիշին, վերադարձավ քաղցրացած
ու զորացած, որ հոգուս մեջ մնա հավիտյան.
ինչ որ սերը տարավ ինձնից, Աստված չկորցրեց այն,
ինձ ետ տվեց ու դրանով կյանքս միշտ բուրումնալից դարձրեց…`)}

## Դանդաղ ընթերցում

Ամեն հաշվապահ կբողոքեր։ Եթե տասը դրամ ունեի և երեքը տվեցի, յոթն է մնում։ Իրերն այդպես են վարվում։ Բայց կան ուրիշ բարիքներ, որոնք այլ կերպ են վարվում։ Եթե քեզ երգ սովորեցնեմ, երգը երկուսս էլ կունենանք։ Եթե քեզ մխիթարեմ, մեկ մխիթարանքով չեմ աղքատանա։ Եթե մեկին սիրում եմ, սերս ծախսելուց չի պակասում, այլ աճում է։

Թեքեյանը սա չի բացատրում, ցույց է տալիս իբրև ճամփորդություն։ Ուրիշին գնացածը *վերադարձավ*։ Եվ ուրիշ տեսքով վերադարձավ՝ *անուշցած* ու *զօրացած*, ինչպես պտուղ, որը հասունացել է մեր աչքից հեռու։ Մենք խակ մի բան էինք ուղարկել, գուցե մի անճարակ բարի խոսք, իսկ այն ետ եկավ իբրև մեր հոգու մաս։

Հիմա՝ երկրորդ երկտողը։ Առաջինը տրվածի մասին էր, այստեղ արդեն *տանում են*՝ «ինչ որ տարաւ Սէրն ինձմէ»։ Սերն իսկապես տանում է՝ ժամանակ, քուն, անդորր, երբեմն նաև հենց սիրելի մարդուն։ Բանաստեղծն այդպիսի կորուստներ չափից շատ էր տեսել։ Եվ, այնուամենայնիվ, չի ասում, թե կորավ։ *Չըկորսնցուց զայն Աստուած։* Ետ է տրվում իբրև բույր։ Ինչո՞ւ բույր։ Որովհետև բույրը գրպանը չես դնի, չես հաշվի։ Ծաղիկն արդեն չկա, իսկ սենյակը դեռ բուրում է։

Քառատողը կառուցված է գնալ-գալու շարժման վրա՝ *գնաց – վերադարձավ, տարավ – ետ տվեց*։ Այս զույգերը պահում են տողերը, ինչպես կշեռքի երկու նժարները, և կշեռքը հավասարվում է։

## Ձայնը

Կարդա բարձրաձայն։ Արևմտահայերենն ասում է *ինձմէ, հոգիիս, ըրաւ, կորսնցուց*, մինչդեռ մենք ասում ենք *ինձնից, հոգուս, արեց, կորցրեց*, իսկ դասական ուղղագրությունը պահում է տառեր, որոնք Երևանում այլևս չեն գրում այդ տեղերում։ Սա Պոլսի, Հալեպի, Բեյրութի, Մարսելի խոսքն է, մի լեզու, որն ինքն էլ էր պոկվել տնից և ետ էր տրվում միայն այն պատճառով, որ մարդիկ այն փոխանցում էին ուրիշներին՝ որբանոցի երեխաներին, փոքրիկ դասարանների աշակերտներին։ Թեքեյանն այդ փոխանցողներից էր։ Տալու մասին նրա բանաստեղծությունը լռելյայն նաև լեզվի մասին է։

## Նա իրավացի՞ է

Կարելի է առարկել։ Ամեն նվեր չէ, որ վերադառնում է։ Լինում է, որ մարդուն օգտագործում են ու ոչնչով չեն հատուցում. լինում է տալ, որն իրականում «ոչ» ասելու վախ է։ Բանաստեղծությունը չի հրամայում տալ այնքան, մինչև ոչինչ չմնա։ Այն երեկոյան հաշվի մասին է, երբ մարդն ազնվորեն հարցնում է՝ ի՞նչ ունեմ։ Եվ այդ սեղանի մոտ քչերն են առաջինը հիշում իրենց գնածը։

Համեմատիր երկու ցուցակ։ Մեկում՝ ինչ ունեմ։ Մյուսում՝ ինչ եմ սովորեցրել, ում եմ օգնել, ինչ եմ ստեղծել, ում եմ սիրել։ Առաջինը կարող է այրվել մեկ գիշերում, և Թեքեյանի սերունդը դա բոլորից լավ գիտեր։ Երկրորդը ոչ ոք չի կարող տանել, որովհետև այն այլևս մեր տանը չէ։

## Բառեր

- **հաշվեհարդար**՝ հաշիվների վերջնական փակում
- **անուշցած** (արմտ.)՝ քաղցրացած
- **բուրեան**՝ բուրող, անուշահոտ
- **յաւիտեան** (այսօր՝ հավիտյան)՝ ընդմիշտ
- **նժար**՝ կշեռքի թաթ

## Մտածիր

1. Մի անգամ ի՞նչ ես տվել, որ մինչև հիմա քոնն է։
2. Ե՞րբ տալը լավ *չէ* տվողի համար։ Որտե՞ղ կդնեիր սահմանը։`,
      ru: `Ваан Текеян (1878–1945) родился в Константинополе и умер в Каире. Во время Геноцида 1915 года он был вдали от дома и всю дальнейшую жизнь провёл среди беженцев — учителем, редактором, общественным деятелем. Писал он на западноармянском языке и был мастером сонета. Заглавие стихотворения — «Ашвеардар» — значит «окончательный расчёт».

## Вопрос

Представь человека, который на закате жизни садится к столу, как лавочник в конце года. В один столбец он пишет полученное, в другой — истраченное. Что осталось? Что осталось мне от жизни?

Он начинает считать, и обнаруживается неожиданное. То, что он приберёг для себя, куда-то делось: износилось, поблёкло, забылось. А осталось, как ни странно, только то, что он отдал другим.

Вот как он говорит об этом в одной из строф оригинала:

${tekeyan}

## Перевод, сделанный для этого приложения

${verse(`
Что ушло к другому — вернулось, став слаще
и сильнее, чтобы остаться в моей душе навеки;
что Любовь унесла у меня — того не потерял Бог:
вернул мне и сделал этим жизнь мою навсегда благоуханной…`)}

## Медленное чтение

Любой бухгалтер возмутился бы. Если у меня было десять монет и три я отдал, осталось семь. Так ведут себя вещи. Но есть блага, которые ведут себя иначе. Если я научу тебя песне, она будет у нас обоих. Если я тебя утешу, я не стану беднее на одно утешение. Если я кого-то люблю, любовь моя от траты не убывает, а растёт.

Текеян этого не объясняет, он показывает это как путешествие. Ушедшее к другому *вернулось*. И вернулось иным: *став слаще* и *сильнее*, как плод, дозревший где-то вдали от наших глаз. Мы отправили что-то незрелое, может быть, неловкое доброе слово, а оно пришло назад частью нашей собственной души.

Теперь вторая пара строк. Первая говорила о том, что отдано; здесь уже *уносят*: «что Любовь унесла у меня». Любовь и правда уносит: время, сон, покой, а порой и самого любимого человека. Поэт видел таких потерь более чем довольно. И всё же он не говорит, что это пропало. *Не потерял Бог.* Отнятое возвращается как аромат. Почему аромат? Его не положишь в карман и не сосчитаешь. Цветка уже нет, а в комнате им всё ещё пахнет.

Строфа построена на движении туда и обратно: *ушло — вернулось, унесла — вернул*. Эти пары держат строки, как две чаши весов, и весы приходят в равновесие.

## Голос

Если ты читаешь по-армянски, прочти оригинал вслух. Западноармянский язык отличается от того, на котором говорят в Ереване, и формами слов, и старой орфографией. Это речь Константинополя, Алеппо, Бейрута и Марселя — язык, который сам был оторван от дома и возвращён лишь потому, что люди передавали его другим: детям в приютах, ученикам в маленьких классах. Текеян был одним из передававших. Его стихи о даре — молчаливо — ещё и о языке.

## Прав ли он?

Можно возразить. Не всякий дар возвращается. Бывает, человеком пользуются и ничем не платят; бывает отдавание, которое на деле — страх сказать «нет». Стихотворение не велит отдавать, пока ничего не останется. Оно говорит о вечернем счёте, когда человек честно спрашивает: что у меня есть? И мало кто за этим столом вспоминает прежде всего свои покупки.

Сравни два списка. В одном — чем я владею. В другом — чему научил, кому помог, что создал, кого любил. Первый может сгореть за одну ночь, и поколение Текеяна знало это лучше всех. Второй никто не унесёт, потому что он уже не в нашем доме.

## Слова

- **парадокс** — утверждение, которое кажется невозможным и всё-таки верно
- **благоуханный** — приятно пахнущий
- **чаша весов** — тарелка, на которую кладут груз при взвешивании
- **западноармянский язык** — литературный язык армян Османской империи и большой части диаспоры

## Подумай

1. Что ты однажды отдал(а) — и оно до сих пор твоё?
2. Когда отдавать *нехорошо* для того, кто отдаёт? Где бы ты провёл (провела) границу?`,
    },
    [
      q(t("What is the paradox in Vahan Tekeyan's 'The Reckoning'?", "Ո՞րն է Վահան Թեքեյանի «Հաշուեյարդար» բանաստեղծության պարադոքսը։", "В чём парадокс стихотворения Ваана Текеяна «Подведение счёта»?"), [t("What we gave to others is what remains ours", "Մերն է մնում այն, ինչ տվել ենք ուրիշներին", "Нашим остаётся то, что мы отдали другим"), t("The rich are always unhappy", "Հարուստները միշտ դժբախտ են", "Богатые всегда несчастны"), t("Life cannot be described in words", "Կյանքը բառերով չի նկարագրվում", "Жизнь нельзя описать словами")], 0, t("By a bookkeeper's logic a gift is a loss; the poet's reckoning proves the opposite.", "Հաշվապահի տրամաբանությամբ տվածը կորուստ է, բանաստեղծի հաշիվը հակառակն է ցույց տալիս։", "По логике бухгалтера дар — убыток; счёт поэта доказывает обратное.")),
      q(t("In Tekeyan's 'The Reckoning', what does it mean that a gift 'came back grown sweet and grown strong'?", "Թեքեյանի «Հաշուեյարդար» գործում ի՞նչ է նշանակում, որ տվածը «վերադարձաւ անուշցած ու զօրացած»։", "Что значит в «Подведении счёта» Текеяна, что отданное вернулось, «став слаще и сильнее»?"), [t("The other person paid interest", "Մյուսը տոկոս է վճարել", "Другой заплатил проценты"), t("The gift was rejected", "Նվերը մերժվել է", "Подарок отвергли"), t("Fruit was sent back in return", "Փոխարենը միրգ են ուղարկել", "В ответ прислали фрукты"), t("Doing good enriched the giver's own soul", "Բարին հարստացրել է հենց տվողի հոգին", "Добро обогатило душу самого дающего")], 3, t("What returns is not the thing but a deeper, lasting feeling.", "Վերադառնում է ոչ թե իրը, այլ ավելի խոր, մնայուն մի զգացում։", "Возвращается не вещь, а более глубокое, прочное чувство.")),
      q(t("Why might Tekeyan in 'The Reckoning' compare what love leaves behind to a fragrance?", "Թեքեյանը «Հաշուեյարդար» գործում ինչո՞ւ է սիրո թողածը բույրի նմանեցնում։", "Почему Текеян в «Подведении счёта» уподобляет то, что оставляет любовь, аромату?"), [t("Because perfume is costly", "Որովհետև օծանելիքը թանկ է", "Потому что духи дороги"), t("Because it stays when the flower is gone and cannot be counted", "Որովհետև մնում է ծաղկից հետո և չի հաշվվում", "Потому что он остаётся, когда цветка нет, и его не сосчитать"), t("Because he sold flowers", "Որովհետև ծաղիկ էր վաճառում", "Потому что он торговал цветами")], 1, t("It is present and real, but it is not a possession.", "Այն կա և իրական է, բայց սեփականություն չէ։", "Он присутствует и реален, но это не имущество.")),
      match(t("Match the Western Armenian words of Tekeyan's 'The Reckoning' with their meanings.", "Համապատասխանեցրու Թեքեյանի «Հաշուեյարդար» գործի արևմտահայերեն ձևերն ու արևելահայերենը։", "Соедини западноармянские слова из «Подведения счёта» Текеяна с их значениями."), [[t("անուշցած", "անուշցած", "անուշցած"), t("grown sweet", "քաղցրացած", "ставший слаще")], [t("ինձմէ", "ինձմէ", "ինձմէ"), t("from me", "ինձնից", "от меня")], [t("ըրաւ", "ըրաւ", "ըրաւ"), t("made", "արեց", "сделал")], [t("յաւիտեան", "յաւիտեան", "յաւիտեան"), t("for ever", "ընդմիշտ", "навеки")]]),
    ],
    15,
  ),
];
