import { gap, lesson, order, q, t } from "../../types";
import { verse } from "./kit";
import { en, hy, ru } from "./page";

const vahagnSong = verse(`
Երկնէր երկին, երկնէր երկիր,
Երկնէր և ծովն ծիրանի.
Երկն ի ծովուն ունէր և զկարմրիկն եղեգնիկ։
Ընդ եղեգան փող ծուխ ելանէր,
Ընդ եղեգան փող բոց ելանէր,
Եւ ի բոցոյն վազէր խարտեաշ պատանեկիկ։
Նա հուր հեր ունէր,
Բոց ունէր մօրուս,
Եւ աչքունքն էին արեգակունք։`);

export const tales = [
  lesson(
    "tristan-and-iseult",
    ["Tristan and Iseult — medieval legend", "Տրիստան և Իզոլդա — միջնադարյան լեգենդ", "Тристан и Изольда — средневековая легенда"],
    {
      en: ["Follow the conflict between love, loyalty and duty", "Explain the meaning of the sword and the sails"],
      hy: ["Հետևել սիրո, հավատարմության և պարտքի բախմանը", "Բացատրել սրի և առագաստների իմաստը"],
      ru: ["Проследить столкновение любви, верности и долга", "Объяснить значение меча и парусов"],
    },
    {
      en: en(
        "The legend has Celtic roots and spread through Europe in the twelfth century, in the verse of poets such as Béroul and Thomas. No version has come down to us complete, so storytellers have joined the pieces in different ways. Retold and abridged for this app.",
        `
King Mark of Cornwall had a nephew, Tristan, who had lost his parents and whom he loved as a son. Tristan played the harp so that birds fell silent, and fought so that enemies did. It was he who killed the giant Morholt and freed Cornwall from its tribute to Ireland.

One day the king decided to marry, and Tristan sailed to Ireland to ask for the hand of Iseult the Fair. He killed a dragon there and won her, not for himself but for his uncle. Iseult went on board in silence. She was being taken from her home to a man she had never seen by a man whom she had reason to hate, for Morholt had been her mother's brother.

Her mother had given the maid Brangien a flask of wine brewed with herbs. "Hide it well," she whispered. "Let only Mark and Iseult drink it, on their wedding night. Those who drink it together will love each other with all their senses and all their thoughts, in life and in death."

At sea the wind dropped. The sun burned, and the two young people grew thirsty. A little serving girl found the flask. "I have found wine!" she called.

It was not wine. They drank, and looked at each other.

When Brangien saw the empty flask, she threw it into the waves. "Unhappy ones! You have drunk not wine but your death."

"Then let death come," said Tristan.

Iseult became queen of Cornwall. She honoured Mark, and Tristan loved him, and neither could stop loving the other. They were ashamed and they were happy, and in a palace there are always eyes. In the end they were betrayed, and they fled into the forest of Morois. There they lived in a hut of branches. They ate roots and game, their clothes were torn by thorns, and they did not notice that they were poor.

One summer day the king, led by a forester, came upon the hut alone, with his sword drawn. They were asleep, fully dressed, and between them lay Tristan's naked blade. Mark stood still for a long time. "If I kill them, I shall kill two people who trust in sleep," he thought. He took Tristan's sword away and left his own in its place; and he hung his glove in the gap through which a ray of sunlight fell on Iseult's face.

When they woke, they understood. Fear they could have borne; mercy was harder. Tristan led Iseult back to the king and went away over the sea.

He came to Brittany. There he met a girl whose name was also Iseult, Iseult of the White Hands, and because of the name he married her, and because of the name he could not love her. She understood, and said nothing.

Years passed. In a battle Tristan was struck by a poisoned spear, and no doctor could help him. "Only one person can heal me," he told his friend Kaherdin. "Go to Cornwall. If she comes back with you, hoist a white sail. If not, a black one."

But walls have ears. Behind the wall stood Iseult of the White Hands.

The queen did not ask a single question. She left the palace that same night. First a storm tossed the ship, then a calm held it in sight of the shore. Tristan could no longer lift himself to the window.

"I see a ship," said his wife.

"What sail does it carry, my friend?"

And all the pain of the silent years answered for her:

"Black."

He turned his face to the wall. "I can hold my life no longer," he said, and spoke the name of Iseult four times. At the fourth he died.

The queen heard the bells as she stepped ashore, and ran up the street without her cloak, so beautiful that people stopped weeping to look at her. She lay down beside him, embraced him, and died of grief.

King Mark had them buried on two sides of a chapel. In the night a green bramble grew from Tristan's grave, climbed over the roof and went down into the grave of Iseult. Three times it was cut, and three times it grew again. Then the king ordered that it should never be touched.`,
        ["**tribute** — payment that a defeated country makes to a stronger one", "**flask** — a small bottle", "**mercy** — kindness to someone you have the power to punish", "**to hoist** — to raise (a sail, a flag)", "**bramble** — a wild thorny bush"],
        ["Does the potion free Tristan and Iseult from blame, or is it only an image of love?", "Iseult of the White Hands lies. Can you find an excuse for her?"],
      ),
      hy: hy(
        "Լեգենդը կելտական արմատներ ունի և Եվրոպայում տարածվել է 12-րդ դարում՝ Բերուլի, Թոմասի և այլ բանաստեղծների չափածո պատումներով։ Ոչ մի տարբերակ ամբողջական չի հասել մեզ, ուստի պատմողները կտորները տարբեր ձևերով են միացրել։ Պատմված է այս հավելվածի համար՝ կրճատումներով։",
        `
Կոռնուոլի Մարկ թագավորը մի քրոջորդի ուներ՝ Տրիստանը, որ կորցրել էր ծնողներին և որին արքան որդու պես էր սիրում։ Տրիստանն այնպես էր տավիղ նվագում, որ թռչունները լռում էին, և այնպես կռվում, որ լռում էին թշնամիները։ Հենց նա սպանեց հսկա Մորհոլտին և Կոռնուոլն ազատեց Իռլանդիային հարկ վճարելուց։

Մի օր արքան որոշեց ամուսնանալ, և Տրիստանը նավարկեց Իռլանդիա՝ Գեղեցիկ Իզոլդայի ձեռքը խնդրելու։ Այնտեղ նա վիշապ սպանեց և շահեց աղջկան, ոչ թե իր, այլ քեռու համար։ Իզոլդան լուռ նավ բարձրացավ։ Նրան հայրենի տնից տանում էին մի մարդու մոտ, որին երբեք չէր տեսել, և տանում էր մեկը, որին ատելու պատճառ ուներ. Մորհոլտն իր մոր եղբայրն էր։

Մայրը նաժիշտ Բրանժիենին խոտաբույսերով եփված գինու մի սրվակ էր տվել։

— Լա՛վ թաքցրու,— շշնջացել էր նա։— Թող միայն Մարկն ու Իզոլդան խմեն՝ հարսանիքի գիշերը։ Ովքեր միասին խմեն, իրար կսիրեն բոլոր զգացումներով և բոլոր մտքերով՝ կյանքում և մահվան մեջ։

Ծովում քամին դադարեց։ Արևն այրում էր, և երկու երիտասարդները ծարավեցին։ Մի փոքրիկ աղախին գտավ սրվակը։

— Գինի՛ եմ գտել,— կանչեց նա։

Դա գինի չէր։ Նրանք խմեցին և նայեցին իրար։

Երբ Բրանժիենը տեսավ դատարկ սրվակը, ալիքների մեջ նետեց այն։

— Դժբախտնե՛ր։ Դուք ոչ թե գինի, այլ ձեր մահը խմեցիք։

— Թող ուրեմն մահը գա,— ասաց Տրիստանը։

Իզոլդան դարձավ Կոռնուոլի թագուհի։ Նա հարգում էր Մարկին, Տրիստանը սիրում էր նրան, և երկուսն էլ չէին կարողանում իրար չսիրել։ Ամաչում էին ու երջանիկ էին, իսկ պալատում աչքեր միշտ կան։ Ի վերջո նրանց մատնեցին, և նրանք փախան Մորուայի անտառը։ Այնտեղ ապրում էին ճյուղերից հյուսած խրճիթում, ուտում էին արմատներ ու որս, փշերը պատռում էին նրանց շորերը, և նրանք չէին նկատում, որ աղքատ են։

Ամառային մի օր արքան, որին անտառապահն էր ուղեկցել, մենակ, մերկացրած սրով մոտեցավ խրճիթին։ Նրանք քնած էին՝ հագնված, իսկ մեջտեղում դրված էր Տրիստանի մերկ սուրը։ Մարկը երկար կանգնած մնաց։ «Եթե սպանեմ, կսպանեմ երկուսին, ովքեր վստահել են քնին»,— մտածեց նա։ Նա վերցրեց Տրիստանի սուրը, տեղն իրենը դրեց, իսկ ձեռնոցը կախեց այն ճեղքում, որտեղից արևի շողն ընկնում էր Իզոլդայի դեմքին։

Երբ արթնացան, ամեն ինչ հասկացան։ Վախին կդիմանային, գթասրտությանը դիմանալն ավելի դժվար էր։ Տրիստանը Իզոլդային վերադարձրեց արքային, իսկ ինքը գնաց ծովից այն կողմ։

Հասավ Բրետան։ Այնտեղ հանդիպեց մի աղջկա, որի անունն էլ էր Իզոլդա՝ Սպիտակաձեռն Իզոլդա։ Անվան պատճառով նա ամուսնացավ նրա հետ և անվան պատճառով չկարողացավ սիրել նրան։ Կինը հասկացավ ու լռեց։

Տարիներ անցան։ Մի կռվում Տրիստանին խոցեց թունավոր նիզակը, և ոչ մի բժիշկ չէր կարողանում օգնել։

— Միայն մեկը կարող է ինձ բուժել,— ասաց նա ընկերոջը՝ Կահերդենին։— Գնա՛ Կոռնուոլ։ Եթե նա գա քեզ հետ, սպիտակ առագաստ բարձրացրու։ Եթե ոչ՝ սև։

Բայց պատերն ականջ ունեն։ Պատի հետևում կանգնած էր Սպիտակաձեռն Իզոլդան։

Թագուհին ոչ մի հարց չտվեց։ Նույն գիշեր թողեց պալատը։ Սկզբում փոթորիկը խաղաց նավի հետ, հետո անդորրը պահեց այն ափի աչքի առաջ։ Տրիստանն այլևս չէր կարողանում բարձրանալ, որ պատուհանից նայի։

— Նավ եմ տեսնում,— ասաց կինը։

— Ի՞նչ առագաստ ունի, բարեկա՛մս։

Եվ լուռ տարիների ամբողջ ցավը պատասխանեց նրա փոխարեն.

— Սև։

Նա երեսը շրջեց դեպի պատը։

— Այլևս չեմ կարող կյանքս պահել,— ասաց նա և չորս անգամ արտասանեց Իզոլդայի անունը։ Չորրորդին մահացավ։

Ափ իջնելիս թագուհին լսեց զանգերը և առանց թիկնոցի վազեց փողոցով վեր, այնքան գեղեցիկ, որ մարդիկ դադարում էին լաց լինել ու նայում էին նրան։ Նա պառկեց Տրիստանի կողքին, գրկեց նրան և մահացավ վշտից։

Մարկ արքան նրանց թաղել տվեց մատուռի երկու կողմերում։ Գիշերը Տրիստանի գերեզմանից կանաչ մորենի աճեց, անցավ տանիքի վրայով և իջավ Իզոլդայի գերեզմանը։ Երեք անգամ կտրեցին, երեք անգամ էլ նորից աճեց։ Այդ ժամանակ արքան հրամայեց այլևս երբեք ձեռք չտալ նրան։`,
        ["**սրվակ** — փոքրիկ շիշ", "**նաժիշտ** — թագուհու կամ ազնվական կնոջ սպասուհի", "**գթասրտություն** — բարություն նրա հանդեպ, ում կարող էիր պատժել", "**առագաստ** — նավի կտավը, որին փչում է քամին", "**մորենի** — փշոտ վայրի թուփ"],
        ["Կախարդական ըմպելիքն արդարացնո՞ւմ է Տրիստանին և Իզոլդային, թե՞ այն միայն սիրո պատկեր է։", "Սպիտակաձեռն Իզոլդան ստում է։ Կարո՞ղ ես նրան հասկանալ։"],
      ),
      ru: ru(
        "Легенда имеет кельтские корни и разошлась по Европе в XII веке в стихах Беруля, Тома́ и других поэтов. Ни один вариант не дошёл до нас целиком, поэтому рассказчики соединяли части по-разному. В пересказе для этого приложения, с сокращениями.",
        `
У короля Марка Корнуэльского был племянник Тристан, рано потерявший родителей, и король любил его как сына. Тристан так играл на арфе, что умолкали птицы, и так сражался, что умолкали враги. Это он убил великана Морхольта и избавил Корнуолл от дани Ирландии.

Однажды король решил жениться, и Тристан поплыл в Ирландию просить руки Изольды Прекрасной. Там он убил дракона и завоевал её — не для себя, для дяди. Изольда молча взошла на корабль. Её увозили из дома к человеку, которого она никогда не видела, а увозил тот, кого она имела причину ненавидеть: Морхольт был братом её матери.

Мать дала служанке Бранжьене сосуд с вином, сваренным на травах.

— Спрячь получше, — шепнула она. — Пусть его выпьют только Марк и Изольда в свадебную ночь. Кто выпьет его вместе, будут любить друг друга всеми чувствами и всеми помыслами, в жизни и в смерти.

В море стих ветер. Солнце пекло, и молодые люди захотели пить. Маленькая служанка нашла сосуд.

— Я нашла вино! — крикнула она.

Это было не вино. Они выпили и посмотрели друг на друга.

Увидев пустой сосуд, Бранжьена швырнула его в волны.

— Несчастные! Не вино вы выпили, а свою смерть.

— Что ж, пусть приходит смерть, — сказал Тристан.

Изольда стала королевой Корнуолла. Она чтила Марка, Тристан любил его, и оба не могли разлюбить друг друга. Им было стыдно, и они были счастливы, а во дворце всегда есть глаза. В конце концов их выдали, и они бежали в лес Моруа. Там они жили в хижине из ветвей, ели коренья и дичь, шипы рвали их одежду, а они не замечали, что бедны.

В один летний день король, которого привёл лесник, подошёл к хижине один, с обнажённым мечом. Они спали одетыми, а между ними лежал клинок Тристана. Марк долго стоял неподвижно. «Если я убью их, я убью двоих, доверившихся сну», — подумал он. Он взял меч Тристана, а на его место положил свой; и повесил перчатку в щель, через которую луч солнца падал Изольде на лицо.

Проснувшись, они всё поняли. Страх они бы вынесли; вынести милосердие оказалось труднее. Тристан вернул Изольду королю, а сам уехал за море.

Он попал в Бретань. Там он встретил девушку, которую тоже звали Изольдой, — Изольду Белорукую. Из-за имени он женился на ней, и из-за имени не смог её полюбить. Она поняла это и промолчала.

Прошли годы. В бою Тристана ранило отравленное копьё, и ни один лекарь не мог ему помочь.

— Только один человек может меня исцелить, — сказал он другу Каэрдену. — Поезжай в Корнуолл. Если она приедет с тобой, подними белый парус. Если нет — чёрный.

Но и у стен есть уши. За стеной стояла Изольда Белорукая.

Королева не задала ни одного вопроса. Той же ночью она покинула дворец. Сначала корабль трепала буря, потом штиль держал его в виду берега. Тристан уже не мог приподняться к окну.

— Я вижу корабль, — сказала жена.

— Какой на нём парус, друг мой?

И вся боль молчаливых лет ответила за неё:

— Чёрный.

Он отвернулся к стене.

— Больше я не могу удержать свою жизнь, — сказал он и четыре раза произнёс имя Изольды. На четвёртом он умер.

Сойдя на берег, королева услышала колокола и побежала вверх по улице без плаща, такая прекрасная, что люди переставали плакать и смотрели на неё. Она легла рядом с ним, обняла его и умерла от горя.

Король Марк велел похоронить их по обе стороны часовни. Ночью из могилы Тристана вырос зелёный терновник, перекинулся через крышу и опустился в могилу Изольды. Трижды его срезали, и трижды он вырастал снова. Тогда король приказал никогда больше его не трогать.`,
        ["**дань** — плата, которую побеждённая страна отдаёт сильной", "**помысел** — мысль, намерение", "**милосердие** — доброта к тому, кого ты мог бы наказать", "**штиль** — безветрие на море", "**терновник** — колючий кустарник"],
        ["Снимает ли волшебный напиток вину с Тристана и Изольды или это только образ любви?", "Изольда Белорукая лжёт. Можешь ли ты её понять?"],
      ),
    },
    [
      q(
        t("In the legend of Tristan and Iseult, why does King Mark leave his sword and glove instead of killing the sleepers?", "Տրիստանի և Իզոլդայի լեգենդում ինչո՞ւ է Մարկ արքան թողնում իր սուրն ու ձեռնոցը և չի սպանում քնածներին։", "Почему в легенде о Тристане и Изольде король Марк оставляет меч и перчатку, а не убивает спящих?"),
        [t("He does not recognise them", "Նա նրանց չի ճանաչում", "Он их не узнаёт"), t("He sees the sword between them and is moved to mercy", "Նա տեսնում է նրանց միջև դրված սուրը և գթում է", "Он видит меч между ними и проникается милосердием"), t("He is afraid of Tristan", "Նա վախենում է Տրիստանից", "Он боится Тристана"), t("His own sword is broken", "Իր սուրը կոտրված է", "Его меч сломан")],
        1,
        t("The signs say: I was here, I could have killed you, and I did not.", "Նշաններն ասում են՝ այստեղ էի, կարող էի սպանել և չսպանեցի։", "Знаки говорят: я был здесь, мог убить и не убил."),
      ),
      q(
        t("In the legend of Tristan and Iseult, what does the white sail mean?", "Ի՞նչ է նշանակում սպիտակ առագաստը Տրիստանի և Իզոլդայի լեգենդում։", "Что означает белый парус в легенде о Тристане и Изольде?"),
        [t("The ship asks for peace", "Նավը խաղաղություն է խնդրում", "Корабль просит мира"), t("There is illness on board", "Նավի վրա հիվանդություն կա", "На борту болезнь"), t("King Mark has died", "Մարկ արքան մահացել է", "Король Марк умер"), t("Iseult is coming", "Իզոլդան գալիս է", "Изольда едет")],
        3,
        t("Tristan and his friend agreed on it as a sign of hope.", "Տրիստանն ու ընկերն այն ընտրել էին որպես հույսի նշան։", "Тристан и его друг выбрали его как знак надежды."),
      ),
      q(
        t("What makes Iseult of the White Hands say 'black' in the legend of Tristan and Iseult?", "Տրիստանի և Իզոլդայի լեգենդում ի՞նչն է ստիպում Սպիտակաձեռն Իզոլդային ասել «սև»։", "Что заставляет Изольду Белорукую сказать «чёрный» в легенде о Тристане и Изольде?"),
        [t("The pain of an unloved wife", "Չսիրված կնոջ ցավը", "Боль нелюбимой жены"), t("Bad eyesight", "Վատ տեսողությունը", "Плохое зрение"), t("An order from King Mark", "Մարկ արքայի հրամանը", "Приказ короля Марка")],
        0,
        t("She has been silent for years, and the hurt speaks for her.", "Նա տարիներ լռել է, և ցավն է խոսում նրա փոխարեն։", "Она молчала годами, и за неё говорит обида."),
      ),
      order(
        t("Put the events of the legend of Tristan and Iseult in order.", "Դասավորի՛ր Տրիստանի և Իզոլդայի լեգենդի դեպքերը հերթով։", "Расставь события легенды о Тристане и Изольде по порядку."),
        [t("They drink the potion on the ship", "Նավի վրա խմում են ըմպելիքը", "Они пьют напиток на корабле"), t("They live in the forest", "Ապրում են անտառում", "Они живут в лесу"), t("Tristan marries in Brittany", "Տրիստանն ամուսնանում է Բրետանում", "Тристан женится в Бретани"), t("A bramble joins the two graves", "Մորենին միացնում է երկու գերեզմանները", "Терновник соединяет две могилы")],
      ),
    ],
    25,
  ),
  lesson(
    "birth-of-vahagn",
    ["The Birth of Vahagn — ancient Armenian song", "Վահագնի ծնունդը — հին հայկական երգ", "Рождение Ваагна — древняя армянская песня"],
    {
      en: ["Meet one of the oldest surviving Armenian songs", "See how myth explains the world, down to the Milky Way"],
      hy: ["Ծանոթանալ հայկական հնագույն պահպանված երգերից մեկին", "Տեսնել, թե ինչպես է առասպելը բացատրում աշխարհը՝ մինչև Ծիր Կաթին"],
      ru: ["Познакомиться с одной из древнейших сохранившихся армянских песен", "Увидеть, как миф объясняет мир вплоть до Млечного Пути"],
    },
    {
      en: en(
        "Movses Khorenatsi wrote this song down in Book One of his *History of the Armenians*. He says that people of the Goghtn region sang it to the pandir, a stringed instrument. It comes from the time before Christianity. The song is translated and the legend retold for this app.",
        `
### The song

${verse(`
The sky was in labour, the earth was in labour,
The purple sea was in labour too;
And in the sea the pangs had seized
The small red reed.
Through the reed's hollow stem smoke rose,
Through the reed's hollow stem flame rose,
And out of the flame there ran
A fair-haired youth.
He had hair of fire,
He had a beard of flame,
And his eyes were suns.`)}

### The legend

Imagine the hour before sunrise. The sky is red at the edge, the earth is dark and silent, and the sea is neither blue nor black but purple. Everything is waiting, as a house waits when a child is about to be born. And in the middle of all that greatness, a thin reed trembles in the water.

The singers do not say that a god came down. They say that the whole world gave birth to him together: the heights, the depths, the water, and one small plant that burned and was not destroyed. That is Vahagn.

He had no childhood. As soon as he was born, he ran, and he ran into battle. In those days, people said, there were *vishaps*, dragons that lived in high lakes and in the clouds, held back the water and brought storms. Khorenatsi remembers that the singers told how Vahagn fought the dragons and defeated them, and that some of his deeds resembled those of Heracles. That is why he was called *Vishapakagh*, the Dragon-reaper: he pulled dragons out as one pulls weeds from a field.

People prayed to Vahagn for courage. His most famous temple stood in Ashtishat, in the land of Taron.

There is another story, which the seventh-century scholar Anania Shirakatsi mentions. One hard winter Vahagn took straw by stealth from Barsham, the forefather of the Assyrians, and carried it away across the sky at night. But he was hurrying, and the straw kept falling from his load. The thin golden trail was never swept away. Look up on a clear night far from the city: there it is. We call it the Milky Way, and in Armenian it is also called *Hardagoghi chanaparh*, the Road of the Straw-Thief.

### Listening to the song

Say the first words of the original aloud: *Erknēr erkin, erknēr erkir*. The words for 'was in labour', 'sky' and 'earth' in Old Armenian all begin with the same sounds, *erk-*. The line itself seems to strain and repeat, like waves or like breathing. No translation can keep that.

Notice also how the picture narrows and then bursts open: sky, earth, sea, one reed, smoke, flame, a running boy, and at last two suns.

Today people see in the song a sunrise over water, a thunderstorm, the birth of fire. Perhaps for the first singers these were not different things at all.`,
        ["**to be in labour** — to be giving birth", "**pangs** — sudden strong pains", "**reed** — a tall plant with a hollow stem that grows in water", "**vishap** — a dragon in Armenian myths", "**by stealth** — secretly"],
        ["Why, do you think, is the hero born from a thin reed and not from a mountain?", "Which natural event would you turn into a myth? Tell it in five sentences."],
      ),
      hy: hy(
        "Այս երգը գրի է առել Մովսես Խորենացին «Հայոց պատմության» առաջին գրքում։ Նա ասում է, որ Գողթն գավառի մարդիկ այն երգում էին փանդիռի նվագակցությամբ։ Երգը գալիս է նախաքրիստոնեական ժամանակներից։ Բնագիրը գրաբար է, իսկ փոխադրությունն ու ավանդության պատումն արված են այս հավելվածի համար։",
        `
### Երգը գրաբար

${vahagnSong}

### Այսօրվա հայերենով

${verse(`
Երկունքի մեջ էր երկինքը, երկունքի մեջ էր երկիրը,
Երկունքի մեջ էր և ծովը ծիրանի.
Երկունքը բռնել էր ծովում
Նաև կարմրիկ եղեգնիկին։
Եղեգնի փողից ծուխ էր ելնում,
Եղեգնի փողից բոց էր ելնում,
Եվ բոցից դուրս էր վազում
Մի խարտյաշ պատանյակ։
Նա հուր մազեր ուներ,
Բոցե մորուք ուներ,
Եվ աչքերն արեգակներ էին։`)}

### Ավանդությունը

Պատկերացրո՛ւ արևածագից առաջվա ժամը։ Երկնքի եզրը կարմիր է, երկիրը՝ մութ ու լուռ, իսկ ծովը ոչ կապույտ է, ոչ սև, այլ ծիրանի։ Ամեն ինչ սպասում է, ինչպես տունն է սպասում, երբ երեխա պիտի ծնվի։ Եվ այդ ամբողջ վեհության մեջտեղում, ջրի մեջ, դողում է մի բարակ եղեգ։

Երգիչները չեն ասում, թե աստվածն իջավ երկնքից։ Ասում են, որ ամբողջ աշխարհը միասին ծնեց նրան՝ բարձունքը, խորքը, ջուրը և մի փոքրիկ բույս, որ այրվեց ու չկործանվեց։ Դա Վահագնն է։

Նա մանկություն չունեցավ։ Ծնվելուն պես վազեց, և վազեց դեպի կռիվ։ Այն օրերին, ասում էին մարդիկ, վիշապներ կային, որոնք ապրում էին բարձր լճերում ու ամպերի մեջ, պահում էին ջուրը և փոթորիկ բերում։ Խորենացին հիշում է, որ երգիչները պատմում էին, թե ինչպես Վահագնը կռվեց վիշապների դեմ ու հաղթեց, և որ նրա որոշ սխրանքներ նման էին Հերակլեսի քաջագործություններին։ Դրա համար էլ նրան *Վիշապաքաղ* էին կոչում. նա վիշապներին քաղում-հանում էր, ինչպես մոլախոտն են հանում արտից։

Վահագնից մարդիկ քաջություն էին խնդրում։ Նրա ամենահայտնի տաճարը Տարոն գավառի Աշտիշատում էր։

Մի պատմություն էլ կա, որը հիշատակում է 7-րդ դարի գիտնական Անանիա Շիրակացին։ Մի խիստ ձմեռ Վահագնը ասորիների նախնի Բարշամից գաղտնի հարդ վերցրեց և գիշերով տարավ երկնքով։ Բայց շտապում էր, և հարդը թափվում էր բեռից։ Բարակ ոսկեգույն հետքն այդպես էլ չավլվեց։ Պարզ գիշերով, քաղաքից հեռու, վե՛ր նայիր. ահա այն։ Մենք ասում ենք Ծիր Կաթին, իսկ մյուս անունը *Հարդագողի ճանապարհ* է։

### Լսենք երգը

Բարձրաձայն ասա՛ առաջին խոսքերը՝ *Երկնէր երկին, երկնէր երկիր*։ «Երկնել», «երկին», «երկիր» բառերը նույն հնչյուններով են սկսվում։ Տողն ինքն է կարծես լարվում ու կրկնվում՝ ալիքի կամ շնչառության պես։ Ոչ մի թարգմանություն դա չի կարող պահել։

Նկատի՛ր նաև, թե ինչպես է պատկերը նեղանում, հետո պայթելով բացվում՝ երկինք, երկիր, ծով, մի եղեգ, ծուխ, բոց, վազող պատանի և վերջապես երկու արեգակ։

Այսօր երգի մեջ տեսնում են և՛ արևածագ ջրի վրա, և՛ ամպրոպ, և՛ կրակի ծնունդ։ Գուցե առաջին երգիչների համար դրանք տարբեր բաներ էլ չէին։`,
        ["**երկունք** — ծննդաբերության ցավեր", "**ծիրանի** — մուգ կարմիր, մանուշակագույնին մոտ գույն", "**եղեգ** — ջրի մեջ աճող սնամեջ ցողունով բույս", "**խարտյաշ** — բաց, ոսկեգույն մազերով", "**հարդ** — ցորենի չորացած, մանրված ցողուն"],
        ["Ինչո՞ւ է հերոսը ծնվում բարակ եղեգից, ոչ թե լեռից։", "Բնության ո՞ր երևույթը առասպել կդարձնեիր։ Պատմի՛ր հինգ նախադասությամբ։"],
      ),
      ru: ru(
        "Эту песню записал Мовсес Хоренаци в первой книге «Истории Армении». Он говорит, что жители области Гохтн пели её под пандир, струнный инструмент. Песня пришла из дохристианских времён. Перевод песни и пересказ легенды сделаны для этого приложения.",
        `
### Песня

${verse(`
В муках рожденья было небо, в муках была земля,
В муках было и пурпурное море,
И муки в море охватили
Красный маленький тростник.
Из горла тростника шёл дым,
Из горла тростника шло пламя,
И из пламени выбегал
Золотоволосый юноша.
Огонь был его волосами,
Пламя было его бородой,
И глаза его были — солнца.`)}

### Легенда

Представь час перед восходом. Край неба красен, земля темна и безмолвна, а море не синее и не чёрное, а пурпурное. Всё ждёт, как ждёт дом, когда вот-вот родится ребёнок. И посреди всего этого величия дрожит в воде тонкий тростник.

Певцы не говорят, что бог спустился с неба. Они говорят, что его родил весь мир сообща: высота, глубина, вода и одно маленькое растение, которое горело и не погибло. Это Ваагн.

Детства у него не было. Едва родившись, он побежал — и побежал в бой. В те дни, рассказывали люди, жили вишапы, драконы высокогорных озёр и туч: они удерживали воду и приносили бури. Хоренаци вспоминает, что певцы пели, как Ваагн сражался с драконами и победил их, и что некоторые его дела напоминали подвиги Геракла. Потому его и звали *Вишапаках* — «искореняющий драконов»: он вырывал их, как вырывают сорняки из поля.

У Ваагна просили храбрости. Самый известный его храм стоял в Аштишате, в области Тарон.

Есть и другая история, её упоминает учёный VII века Анания Ширакаци. Однажды суровой зимой Ваагн тайком взял солому у Баршама, предка ассирийцев, и понёс её ночью по небу. Но он спешил, и солома сыпалась из его ноши. Тонкий золотистый след так никто и не подмёл. Посмотри вверх ясной ночью вдали от города — вот он. Мы называем его Млечным Путём, а по-армянски у него есть и другое имя: *Ардагохи чанапар*, «Дорога похитителя соломы».

### Послушаем песню

Произнеси вслух начало оригинала: *Еркнэр еркин, еркнэр еркир*. Слова «рожать в муках», «небо» и «земля» в древнеармянском начинаются с одних и тех же звуков. Сама строка словно напрягается и повторяется, как волна или дыхание. Ни один перевод этого не сохранит.

Заметь и то, как картина сужается, а потом вспыхивает: небо, земля, море, один тростник, дым, пламя, бегущий юноша — и наконец два солнца.

Сегодня в песне видят и восход над водой, и грозу, и рождение огня. Возможно, для первых певцов это и не были разные вещи.`,
        ["**пурпурный** — тёмно-красный с лиловым оттенком", "**тростник** — растение с полым стеблем, растущее у воды", "**вишап** — дракон в армянских мифах", "**искоренять** — уничтожать с корнем", "**ноша** — груз, который несут"],
        ["Почему герой рождается из тонкого тростника, а не из горы?", "Какое явление природы ты превратил(а) бы в миф? Расскажи в пяти предложениях."],
      ),
    },
    [
      q(
        t("In the song 'The Birth of Vahagn', who gives birth to the hero?", "«Վահագնի ծնունդը» երգում ո՞վ է ծնում հերոսին։", "Кто рождает героя в песне «Рождение Ваагна»?"),
        [t("A queen of Armenia", "Հայոց թագուհին", "Армянская царица"), t("A dragon", "Վիշապը", "Дракон"), t("The whole world: sky, earth, sea and a reed", "Ամբողջ աշխարհը՝ երկինքը, երկիրը, ծովն ու եղեգը", "Весь мир: небо, земля, море и тростник"), t("The moon", "Լուսինը", "Луна")],
        2,
        t("The song says that all of them were in labour together.", "Երգն ասում է, որ բոլորը միասին երկունքի մեջ էին։", "В песне все они вместе мучаются родами."),
      ),
      q(
        t("What does the name Vishapakagh tell us about Vahagn?", "Ի՞նչ է ասում Վահագնի մասին «Վիշապաքաղ» անունը։", "Что говорит о Ваагне имя Вишапаках?"),
        [t("He destroys dragons", "Նա ոչնչացնում է վիշապներին", "Он истребляет драконов"), t("He feeds dragons", "Նա կերակրում է վիշապներին", "Он кормит драконов"), t("He was born a dragon", "Նա վիշապ է ծնվել", "Он родился драконом")],
        0,
        t("The word means that he 'pulls out' the vishaps like weeds.", "Բառը նշանակում է, որ նա վիշապներին քաղում-հանում է մոլախոտի պես։", "Слово значит, что он «вырывает» вишапов, как сорняки."),
      ),
      q(
        t("What does the Armenian legend of Vahagn and the stolen straw explain?", "Ի՞նչ է բացատրում Վահագնի և գողացված հարդի ավանդությունը։", "Что объясняет армянская легенда о Ваагне и украденной соломе?"),
        [t("Why winter is cold", "Ինչու է ձմեռը ցուրտ", "Почему зима холодная"), t("Where the Milky Way came from", "Որտեղից է առաջացել Ծիր Կաթինը", "Откуда взялся Млечный Путь"), t("How bread was invented", "Ինչպես է հայտնագործվել հացը", "Как изобрели хлеб"), t("Why the sea is purple", "Ինչու է ծովը ծիրանի", "Почему море пурпурное")],
        1,
        t("The straw that fell from his load became the light trail in the sky.", "Նրա բեռից թափված հարդը դարձավ երկնքի լուսավոր հետքը։", "Солома, упавшая с его ноши, стала светлым следом на небе."),
      ),
      gap(
        t("Complete the lines of the song 'The Birth of Vahagn' (in today's language).", "Լրացրո՛ւ «Վահագնի ծնունդը» երգի տողերն այսօրվա հայերենով։", "Дополни строки песни «Рождение Ваагна» (в переводе)."),
        t("He had hair of ___, and his eyes were ___.", "Նա ___ մազեր ուներ, և աչքերն ___ էին։", "Волосами его был ___, а глаза его были — ___."),
        [t("fire", "հուր|հրե|հրեղեն", "огонь"), t("suns", "արեգակներ|արևներ", "солнца")],
      ),
    ],
    20,
  ),
  lesson(
    "rostam-and-sohrab",
    ["Rostam and Sohrab — Ferdowsi", "Ռոստամ և Սոհրաբ — Ֆիրդուսի", "Рустам и Сухраб — Фирдоуси"],
    {
      en: ["Follow how hidden names lead to tragedy", "Find the moments when it could have been avoided"],
      hy: ["Հետևել, թե ինչպես են թաքցված անունները տանում ողբերգության", "Գտնել այն պահերը, երբ դա կարելի էր կանխել"],
      ru: ["Проследить, как скрытые имена ведут к трагедии", "Найти моменты, когда её можно было избежать"],
    },
    {
      en: en(
        "The Persian poet Ferdowsi (about 940 – about 1020) spent some thirty years on the *Shahnameh*, the Book of Kings, a vast poem finished around 1010. This is its most famous tragedy, retold in prose and abridged for this app.",
        `
Rostam was the strongest hero of Iran. One day, while he slept in the grass after hunting, his horse Rakhsh was stolen. Following the tracks, he came to the town of Samangan. The king received him with honour, and there Rostam married the king's daughter, Tahmineh. But war and service called him, and he did not stay. On leaving he gave her a jewel from his arm.

"If a daughter is born, fasten it in her hair. If a son, bind it on his arm."

A son was born. They named him Sohrab. At ten nobody in that land could wrestle with him. Then he went to his mother and asked, "Who is my father? What shall I say when people ask me?"

"You are the son of Rostam," said Tahmineh. "But keep it secret. Afrasiab, the king of Turan, is his enemy."

The boy's eyes shone. "Who would hide such a thing? I shall gather an army, go to Iran, throw down its foolish king and put my father on the throne. Then the two of us will deal with Afrasiab. When Rostam is the father and I am the son, what need has the world of other crowns?"

Afrasiab heard and laughed. He sent Sohrab soldiers and gifts, and secretly told his captains: "Father and son must not know each other. Let the young lion kill the old one, and later we shall see to the young."

Sohrab broke into Iran like a flood. The frightened shah sent for Rostam, and the two camps lay face to face.

From a hill Sohrab showed a prisoner the Iranian tents, one after another. "And whose is the green one, with a warrior before it taller than all the rest?"

The prisoner was afraid that the youth would seek out and kill the pride of Iran. "Some lord newly come from China," he said. "I do not know his name."

Sohrab's heart sank. Everything his mother had described was before his eyes, and he did not believe his eyes but the words.

They met between the armies. Rostam looked at the young man and felt a strange pity. "The earth is cold, and you are so young," he said. "Give this up."

"I shall ask you one thing," said Sohrab. "Answer truthfully. I think you are Rostam."

"I am not," replied Rostam. "He is a hero, and I am a small man."

Why did he say it? Out of caution, perhaps, or pride. That was the second lie, and hope went out in the youth's heart.

They fought until the spears split, the swords were notched and the horses swayed, and neither could win. "Never has a monster given me such trouble," thought Rostam. "O world," says the poet, "how strange are your ways! Not one of the two was moved by love. The beasts know their young; man, in his blindness, cannot tell his son from his foe."

The next day they wrestled. Sohrab lifted the old warrior, threw him down, sat on his chest and drew his dagger.

"With us the custom is different," Rostam said quickly. "One does not kill at the first fall, but only at the second."

Generous Sohrab believed him and let him go.

On the third day fate turned its face away. Rostam bent the youth's back, brought him to the ground, and knowing that he would not lie there long, he drew his dagger at once and struck.

Sohrab sighed. "I brought this on myself," he said. "I came to seek my father, and I am dying without seeing his face. But if you became a fish in the sea or a star in the sky, he would find you when he learns that my pillow is of clay. Someone will tell Rostam that Sohrab was killed while he was looking for him."

The world went dark before Rostam's eyes. "What sign have you of Rostam?" he cried. "May his name vanish. I am he."

"Open my armour. Look at my arm."

He opened it, and saw the jewel.

He sent to the shah for the balm that heals every wound. But the shah was afraid of father and son together, and he delayed. While Rostam himself was on his way, a messenger overtook him: Sohrab no longer needed a balm.`,
        ["**Turan** — in the poem, the land of Iran's enemies", "**captain** — here: a leader of soldiers", "**notched** — with pieces broken out of the edge", "**balm** — a healing ointment", "**caution** — care to avoid danger"],
        ["Who lies or keeps silent in this tale? Which silence was the most fatal?", "Rostam wins by a trick. How does the poet make us judge him?"],
      ),
      hy: hy(
        "Պարսիկ բանաստեղծ Ֆիրդուսին (մոտ 940 – մոտ 1020) շուրջ երեսուն տարի աշխատել է «Շահնամեի»՝ «Արքաների գրքի» վրա. այս հսկա պոեմն ավարտվել է 1010 թվականի մոտերքում։ Սա նրա ամենահայտնի ողբերգությունն է՝ արձակ պատմված այս հավելվածի համար, կրճատումներով։ Հայերեն հեքիաթներում Ռոստամին հաճախ Ռուստամ են ասում։",
        `
Ռոստամն Իրանի ամենաուժեղ հերոսն էր։ Մի օր, երբ որսից հետո քնած էր խոտերի մեջ, նրա ձիուն՝ Ռախշին, գողացան։ Հետքերով նա հասավ Սամանգան քաղաքը։ Արքան նրան պատվով ընդունեց, և այնտեղ Ռոստամն ամուսնացավ արքայի դստեր՝ Թահմինեի հետ։ Բայց պատերազմն ու ծառայությունը կանչում էին, և նա չմնաց։ Հեռանալիս կնոջը տվեց իր բազուկի գոհարը։

— Եթե աղջիկ ծնվի, մազերի՛ն ամրացրու։ Եթե տղա՝ բազկի՛ն կապիր։

Տղա ծնվեց։ Անունը դրին Սոհրաբ։ Տասը տարեկանում այդ երկրում ոչ ոք չէր կարող նրա հետ գոտեմարտել։ Այդ ժամանակ նա մոտեցավ մորը.

— Ո՞վ է իմ հայրը։ Ի՞նչ ասեմ, երբ մարդիկ հարցնեն։

— Դու Ռոստամի որդին ես,— ասաց Թահմինեն։— Բայց գաղտնի՛ պահիր։ Թուրանի արքան՝ Աֆրասիաբը, նրա թշնամին է։

Տղայի աչքերը փայլեցին։

— Ո՞վ կթաքցնի այդպիսի բանը։ Զորք կհավաքեմ, կգնամ Իրան, ցած կբերեմ նրա անխելք շահին և գահին հո՛րս կնստեցնեմ։ Հետո երկուսով Աֆրասիաբի հարցը կլուծենք։ Երբ Ռոստամը հայրն է, իսկ ես՝ որդին, աշխարհին ուրիշ թագեր ինչի՞ն են պետք։

Աֆրասիաբը լսեց ու ծիծաղեց։ Սոհրաբին զինվորներ ու նվերներ ուղարկեց, իսկ իր զորապետներին գաղտնի պատվիրեց.

— Հայր ու որդի իրար չպիտի ճանաչեն։ Թող ջահել առյուծը սպանի ծերին, իսկ հետո ջահելի հարցն էլ կլուծենք։

Սոհրաբը հեղեղի պես ներխուժեց Իրան։ Վախեցած շահը կանչեց Ռոստամին, և երկու բանակները կանգնեցին դեմ դիմաց։

Բլրի վրայից Սոհրաբը մի գերու ցույց էր տալիս իրանական վրանները մեկը մյուսի հետևից։

— Իսկ ո՞ւմն է այն կանաչը, որի առաջ բոլորից բարձրահասակ մի ռազմիկ է նստած։

Գերին վախեցավ, որ պատանին կգտնի ու կսպանի Իրանի պարծանքին։

— Չինաստանից նոր եկած մի իշխան է,— ասաց նա։— Անունը չգիտեմ։

Սոհրաբի սիրտը սեղմվեց։ Մոր նկարագրած ամեն ինչ աչքի առաջ էր, բայց նա ոչ թե աչքերին հավատաց, այլ խոսքերին։

Նրանք հանդիպեցին երկու զորքերի միջև։ Ռոստամը նայեց պատանուն և տարօրինակ խղճահարություն զգաց։

— Հողը սառն է, իսկ դու այնքան ջահել ես,— ասաց նա։— Հրաժարվի՛ր։

— Մի բան կհարցնեմ,— ասաց Սոհրաբը,— ճի՛շտ պատասխանիր։ Կարծում եմ՝ դու Ռոստամն ես։

— Ո՛չ,— պատասխանեց Ռոստամը։— Նա հերոս է, իսկ ես փոքր մարդ եմ։

Ինչո՞ւ այդպես ասաց։ Գուցե զգուշությունից, գուցե հպարտությունից։ Դա երկրորդ սուտն էր, և պատանու սրտում հույսը մարեց։

Նրանք կռվեցին, մինչև նիզակները ճեղքվեցին, սրերն ատամնավորվեցին, ձիերն սկսեցին օրորվել, և ոչ մեկը չհաղթեց։ «Ոչ մի հրեշ ինձ այսքան չի չարչարել»,— մտածում էր Ռոստամը։ Ո՜վ աշխարհ, ասում է բանաստեղծը, որքա՜ն տարօրինակ են քո գործերը. երկուսից ոչ մեկի մեջ սերը չշարժվեց. գազանն իր ձագին ճանաչում է, իսկ մարդն իր կուրության մեջ որդուն թշնամուց չի տարբերում։

Հաջորդ օրը գոտեմարտեցին։ Սոհրաբը բարձրացրեց ծեր ռազմիկին, գետնին զարկեց, նստեց կրծքին և հանեց դաշույնը։

— Մեզ մոտ կարգն ուրիշ է,— շտապ ասաց Ռոստամը։— Առաջին անգամ գցողը չի սպանում, միայն երկրորդ անգամ։

Մեծահոգի Սոհրաբը հավատաց և բաց թողեց նրան։

Երրորդ օրը բախտը երես դարձրեց։ Ռոստամը ծռեց պատանու մեջքը, գետին գցեց և, իմանալով, որ նա երկար չի մնա պառկած, իսկույն դաշույնը հանեց ու հարվածեց։

Սոհրաբը հառաչեց։

— Ինքս եմ մեղավոր,— ասաց նա։— Հորս փնտրելու եկա և մեռնում եմ՝ դեմքը չտեսած։ Բայց ծովում ձուկ էլ դառնաս, երկնքում աստղ էլ դառնաս, նա կգտնի քեզ, երբ իմանա, որ իմ բարձը հողից է։ Մեկը Ռոստամին կասի, որ Սոհրաբին սպանեցին, երբ նա հորն էր փնտրում։

Ռոստամի աչքերի առաջ աշխարհը մթնեց։

— Ի՞նչ նշան ունես Ռոստամից,— գոչեց նա։— Թող անունը կորչի. դա ե՛ս եմ։

— Բա՛ց արա զրահս։ Նայի՛ր բազկիս։

Նա բացեց և տեսավ գոհարը։

Մարդ ուղարկեց շահի մոտ՝ խնդրելու ամեն վերք բուժող բալասանը։ Բայց շահը վախենում էր միասնական հորից ու որդուց և ձգձգեց։ Երբ Ռոստամն ինքը ճանապարհ ընկավ, սուրհանդակը հասավ հետևից. Սոհրաբին բալասան այլևս պետք չէր։`,
        ["**Թուրան** — պոեմում՝ Իրանի թշնամիների երկիրը", "**գոտեմարտել** — ըմբշամարտել", "**բազուկ** — թև, ուսից մինչև արմունկ", "**բալասան** — բուժիչ քսուք", "**սուրհանդակ** — լուր տանող մարդ"],
        ["Ովքե՞ր են ստում կամ լռում այս պատմության մեջ։ Ո՞ր լռությունն էր ամենաճակատագրականը։", "Ռոստամը խորամանկությամբ է հաղթում։ Ինչպե՞ս է բանաստեղծը մեզ մղում դատել նրան։"],
      ),
      ru: ru(
        "Персидский поэт Фирдоуси (около 940 – около 1020) около тридцати лет трудился над «Шахнаме», «Книгой царей», — огромной поэмой, законченной примерно в 1010 году. Это самая известная её трагедия, в прозаическом пересказе для этого приложения, с сокращениями.",
        `
Рустам был сильнейшим богатырём Ирана. Однажды, когда он спал в траве после охоты, у него увели коня Рахша. По следам он пришёл в город Саманган. Царь принял его с почётом, и там Рустам женился на царской дочери Тахмине. Но война и служба звали его, и он не остался. Уезжая, он отдал жене драгоценный камень со своей руки.

— Если родится дочь, вплети его ей в волосы. Если сын — повяжи на руку.

Родился сын. Его назвали Сухрабом. В десять лет никто в той земле не мог его побороть. Тогда он пришёл к матери и спросил:

— Кто мой отец? Что мне отвечать, когда спрашивают люди?

— Ты сын Рустама, — сказала Тахмина. — Но храни это в тайне. Афрасиаб, царь Турана, — его враг.

Глаза мальчика засияли.

— Кто же станет такое скрывать! Я соберу войско, пойду на Иран, сброшу неразумного шаха и посажу на трон отца. А потом мы вдвоём разберёмся с Афрасиабом. Когда Рустам — отец, а я — сын, к чему миру другие венцы?

Афрасиаб услышал и рассмеялся. Он послал Сухрабу воинов и дары, а своим военачальникам тайно велел:

— Отец и сын не должны узнать друг друга. Пусть молодой лев убьёт старого, а потом займёмся и молодым.

Сухраб ворвался в Иран, как поток. Испуганный шах вызвал Рустама, и два стана встали лицом к лицу.

С холма Сухраб показывал пленнику иранские шатры, один за другим.

— А чей вон тот, зелёный, перед которым сидит воин выше всех остальных?

Пленник испугался, что юноша найдёт и убьёт гордость Ирана.

— Какой-то вельможа, недавно прибывший из Китая, — сказал он. — Имени не знаю.

У Сухраба упало сердце. Всё, что описывала мать, было у него перед глазами, но он поверил не глазам, а словам.

Они встретились между войсками. Рустам посмотрел на юношу и почувствовал странную жалость.

— Земля холодна, а ты так молод, — сказал он. — Откажись.

— Я спрошу тебя об одном, — сказал Сухраб. — Ответь правдиво. Мне кажется, ты Рустам.

— Нет, — ответил Рустам. — Он герой, а я маленький человек.

Почему он так сказал? Может, из осторожности, может, из гордости. Это была вторая ложь, и надежда в сердце юноши погасла.

Они бились, пока не раскололись копья, не иззубрились мечи и не зашатались кони, и никто не мог победить. «Ни одно чудовище не доставляло мне столько труда», — думал Рустам. О мир, говорит поэт, как странны твои дела: ни в одном из двоих не шевельнулась любовь. Зверь узнаёт своего детёныша, а человек в слепоте не отличает сына от врага.

На другой день они боролись. Сухраб поднял старого воина, бросил наземь, сел ему на грудь и вынул кинжал.

— У нас другой обычай, — быстро сказал Рустам. — Убивают не при первом падении, а только при втором.

Великодушный Сухраб поверил и отпустил его.

На третий день судьба отвернулась. Рустам согнул юноше спину, повалил его и, зная, что тот пролежит недолго, сразу выхватил кинжал и ударил.

Сухраб вздохнул.

— Я сам виноват, — сказал он. — Я пришёл искать отца и умираю, не увидев его лица. Но стань ты хоть рыбой в море, хоть звездой в небе, он отыщет тебя, когда узнает, что подушка моя из глины. Кто-нибудь скажет Рустаму, что Сухраб убит, когда искал его.

У Рустама потемнело в глазах.

— Какой у тебя знак от Рустама? — закричал он. — Пусть исчезнет его имя. Это я.

— Расстегни мои доспехи. Посмотри на мою руку.

Он расстегнул и увидел камень.

Он послал к шаху за бальзамом, который лечит любые раны. Но шах боялся отца и сына вместе и медлил. Когда Рустам отправился к нему сам, его догнал гонец: Сухрабу бальзам был уже не нужен.`,
        ["**Туран** — в поэме земля врагов Ирана", "**стан** — военный лагерь", "**вельможа** — знатный человек", "**великодушный** — благородный, готовый прощать", "**бальзам** — целебная мазь"],
        ["Кто в этой истории лжёт или молчит? Чьё молчание было самым роковым?", "Рустам побеждает хитростью. Как поэт подводит нас к суду над ним?"],
      ),
    },
    [
      q(
        t("In Ferdowsi's 'Rostam and Sohrab', why does Sohrab march into Iran?", "Ֆիրդուսու «Ռոստամ և Սոհրաբ» պատմության մեջ ինչո՞ւ է Սոհրաբն արշավում Իրան։", "Зачем Сухраб идёт в Иран в «Рустаме и Сухрабе» Фирдоуси?"),
        [t("To find his father and make him king", "Որ գտնի հորը և նրան գահ նստեցնի", "Чтобы найти отца и посадить его на трон"), t("To avenge his mother", "Որ լուծի մոր վրեժը", "Чтобы отомстить за мать"), t("To win back a stolen horse", "Որ հետ բերի գողացված ձին", "Чтобы вернуть украденного коня"), t("To become the shah himself", "Որ ինքը շահ դառնա", "Чтобы самому стать шахом")],
        0,
        t("The tragedy is that he comes out of love for the man who kills him.", "Ողբերգությունն այն է, որ նա գալիս է սիրելով նրան, ով կսպանի իրեն։", "Трагедия в том, что он приходит из любви к тому, кто его убьёт."),
      ),
      q(
        t("What does Afrasiab want in Ferdowsi's 'Rostam and Sohrab'?", "Ի՞նչ է ուզում Աֆրասիաբը Ֆիրդուսու «Ռոստամ և Սոհրաբ» պատմության մեջ։", "Чего хочет Афрасиаб в «Рустаме и Сухрабе» Фирдоуси?"),
        [t("To make peace between the two lands", "Հաշտեցնել երկու երկրները", "Помирить две страны"), t("To help the boy find his father", "Օգնել, որ տղան գտնի հորը", "Помочь мальчику найти отца"), t("To let father and son destroy each other", "Որ հայր ու որդի իրար կործանեն", "Чтобы отец и сын погубили друг друга")],
        2,
        t("He orders his captains to hide the truth from them.", "Նա հրամայում է զորապետներին թաքցնել ճշմարտությունը։", "Он велит военачальникам скрыть от них правду."),
      ),
      q(
        t("In Ferdowsi's 'Rostam and Sohrab', how does Rostam save himself after the first fall?", "Ֆիրդուսու «Ռոստամ և Սոհրաբ» պատմության մեջ ինչպե՞ս է Ռոստամը փրկվում առաջին պարտությունից հետո։", "Как спасается Рустам после первого падения в «Рустаме и Сухрабе» Фирдоуси?"),
        [t("The shah stops the fight", "Շահը դադարեցնում է կռիվը", "Шах останавливает бой"), t("He invents a custom about the second fall", "Նա հորինում է երկրորդ անգամվա կարգը", "Он придумывает обычай о втором падении"), t("His horse carries him away", "Ձին փախցնում է նրան", "Его уносит конь"), t("He tells Sohrab his name", "Նա Սոհրաբին ասում է իր անունը", "Он называет Сухрабу своё имя")],
        1,
        t("Sohrab's generosity trusts an old man's trick.", "Սոհրաբի մեծահոգությունը հավատում է ծերունու խորամանկությանը։", "Великодушие Сухраба доверяется хитрости старика."),
      ),
      order(
        t("Put the events of Ferdowsi's 'Rostam and Sohrab' in order.", "Դասավորի՛ր Ֆիրդուսու «Ռոստամ և Սոհրաբ» պատմության դեպքերը հերթով։", "Расставь события «Рустама и Сухраба» Фирдоуси по порядку."),
        [t("Rostam leaves a jewel for his child", "Ռոստամը գոհար է թողնում իր զավակի համար", "Рустам оставляет камень для ребёнка"), t("A prisoner hides Rostam's name", "Գերին թաքցնում է Ռոստամի անունը", "Пленник скрывает имя Рустама"), t("Sohrab lets Rostam go", "Սոհրաբը բաց է թողնում Ռոստամին", "Сухраб отпускает Рустама"), t("Rostam sees the jewel", "Ռոստամը տեսնում է գոհարը", "Рустам видит камень")],
      ),
    ],
    25,
  ),
];
