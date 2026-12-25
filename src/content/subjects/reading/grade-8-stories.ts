import { lesson, match, order, q, t } from "../../types";
import { en, hy, ru } from "./page";

export const stories = [
  lesson(
    "the-necklace",
    ["The Necklace — Guy de Maupassant", "Վզնոցը — Գի դը Մոպասան", "Ожерелье — Ги де Мопассан"],
    {
      en: ["Follow the price of one evening and one silence", "Explain how the last sentence changes the whole story"],
      hy: ["Հետևել, թե ինչ արժեցան մեկ երեկոն և մեկ լռությունը", "Բացատրել, թե ինչպես է վերջին նախադասությունը փոխում ամբողջ պատմությունը"],
      ru: ["Проследить цену одного вечера и одного молчания", "Объяснить, как последняя фраза меняет весь рассказ"],
    },
    {
      en: en(
        "Guy de Maupassant (1850–1893) is one of the great French masters of the short story. *The Necklace* was printed in a Paris newspaper in 1884. Retold and abridged for this app.",
        `
She was one of those pretty and charming girls who are born, as if by a mistake of fate, into a family of clerks. She had no dowry and no hopes, and she let herself be married to a minor official at the Ministry of Education.

Mathilde Loisel suffered without end. The poor walls, the worn chairs, the ugly curtains tormented her. When her husband lifted the lid of the soup dish and cried happily, "Ah, good old stew! I know nothing better!", she was dreaming of silver and of quiet halls hung with old silk. She had a rich friend, Madame Forestier, but no longer visited her, because coming home hurt too much.

One evening her husband came in with a large envelope and a triumphant face. The Minister invited Monsieur and Madame Loisel to a ball.

She threw the card on the table. "And what do you want me to put on my back?"

He turned pale. He had put aside exactly four hundred francs to buy a gun and go shooting with friends on Sundays. "Very well," he said. "I'll give you four hundred francs. But try to get a beautiful dress."

The dress was ready, and still she was sad. "I have no jewel, not a single stone. I'd rather not go."

"How silly you are! Go to your friend Madame Forestier and ask her to lend you something."

Madame Forestier brought out a large box and opened it. "Choose, my dear."

Mathilde tried on bracelets, pearls, a Venetian cross, and could not decide. Then, in a black satin case, she found a superb diamond necklace, and her heart began to beat too fast.

"Could you lend me this? Only this?"

"Why, yes, of course."

At the ball Mathilde was the prettiest of all, elegant, smiling, mad with joy. Everyone asked her name. She danced as if drunk, thinking of nothing. It was four in the morning when they left. Her husband threw over her shoulders the modest wrap of everyday life, and she hurried away so that the women in furs would not see it. They walked down to the Seine, shivering, and found an old night cab at last.

At home, before the mirror, she took off the wrap to see herself once more in her glory. She gave a cry. The necklace was gone.

They looked in the folds of the dress, in the pockets, everywhere. He walked back over the whole road. He went to the police, to the newspapers, to the cab companies. By the end of the week he had aged five years.

"Write to your friend that you have broken the clasp and are having it mended," he said. "That will give us time."

In a shop at the Palais-Royal they found a string of diamonds that seemed exactly the same. Its price was thirty-six thousand francs. Loisel had eighteen thousand from his father. He borrowed the rest, a thousand here, five hundred there, signed papers, dealt with moneylenders, and laid the thirty-six thousand on the counter.

Madame Forestier took back the case and said coldly, "You should have returned it sooner. I might have needed it." She did not open it.

Then Madame Loisel learned the terrible life of the poor. She did it bravely. The dreadful debt had to be paid, and she would pay it. They dismissed the maid and moved to an attic. She washed the dishes, wearing down her pink nails on greasy pots; she scrubbed linen, carried water up the stairs, stopping at every floor for breath, and bargained at the market for every copper. In the evenings her husband copied accounts. And this life lasted ten years.

At the end of ten years they had paid back everything. Madame Loisel looked old now. She had become the strong, hard, rough woman of poor households, with red hands and a loud voice. But sometimes she sat down by the window and thought of that evening long ago. What would have happened if she had not lost the necklace? Who knows? How little is needed to ruin you or to save you!

One Sunday on the Champs-Élysées she saw a woman walking with a child. It was Madame Forestier, still young, still beautiful.

"Good day, Jeanne."

"But… madame… I do not know… You must be mistaken."

"No. I am Mathilde Loisel."

"Oh! My poor Mathilde, how you have changed!"

"Yes, I have had some hard days, and because of you. You remember the necklace you lent me? I lost it."

"How? You brought it back to me."

"I brought you another just like it. And for ten years we have been paying for it. It was not easy for us, who had nothing. Well, it is over, and I am glad." And she smiled with a proud and simple joy.

Madame Forestier, deeply moved, took both her hands.

"Oh, my poor Mathilde! But mine was false. It was worth five hundred francs at the most!"`,
        ["**dowry** — property a bride brings to her marriage", "**minor official** — a state worker of low rank", "**moneylender** — a person who lends money for a high payment", "**attic** — a room under the roof", "**clasp** — the small lock of a necklace"],
        ["What would have changed if Mathilde had told the truth on the first day?", "Did the ten years only ruin Mathilde, or did they also give her something?"],
      ),
      hy: hy(
        "Գի դը Մոպասանը (1850–1893) ֆրանսիական կարճ պատմվածքի մեծ վարպետներից է։ «Վզնոցը» տպագրվել է Փարիզի թերթերից մեկում 1884 թվականին։ Պատմված է այս հավելվածի համար՝ կրճատումներով։",
        `
Նա այն սիրուն ու հմայիչ աղջիկներից էր, որոնք կարծես բախտի սխալմամբ ծնվում են մանր ծառայողի ընտանիքում։ Ո՛չ օժիտ ուներ, ո՛չ հույսեր և ամուսնացավ կրթության նախարարության մի փոքր պաշտոնյայի հետ։

Մատիլդ Լուազելն անվերջ տառապում էր։ Նրան տանջում էին աղքատ պատերը, մաշված աթոռները, տգեղ վարագույրները։ Երբ ամուսինը բարձրացնում էր ապուրամանի կափարիչն ու ուրախ բացականչում. «Ա՜, մեր լավ շոգեխաշածը։ Սրանից լավ բան չկա», նա երազում էր արծաթի և հին մետաքսով պատած լուռ սրահների մասին։ Մի հարուստ ընկերուհի ուներ՝ տիկին Ֆորեստյեն, բայց այլևս չէր այցելում նրան, որովհետև տուն վերադառնալը չափազանց ցավոտ էր։

Մի երեկո ամուսինը տուն եկավ մեծ ծրարով ու հաղթական դեմքով։ Նախարարը պարոն և տիկին Լուազելներին պարահանդեսի էր հրավիրում։

Նա հրավիրատոմսը նետեց սեղանին.

— Իսկ ի՞նչ պիտի հագնեմ։

Ամուսինը գունատվեց։ Ուղիղ չորս հարյուր ֆրանկ էր մի կողմ դրել, որ հրացան գնի և կիրակի օրերին ընկերների հետ որսի գնա։

— Լա՛վ,— ասաց նա,— կտամ քեզ չորս հարյուր ֆրանկ։ Միայն աշխատի՛ր, որ զգեստը գեղեցիկ լինի։

Զգեստը պատրաստ էր, իսկ Մատիլդը դեռ տխուր էր։

— Ոչ մի զարդ չունեմ, ոչ մի քար։ Լավ է՝ չգնամ։

— Ի՜նչ անխելքն ես։ Գնա՛ ընկերուհուդ՝ տիկին Ֆորեստյեի մոտ, և խնդրի՛ր, որ մի բան փոխ տա։

Տիկին Ֆորեստյեն բերեց մի մեծ արկղիկ ու բացեց։

— Ընտրի՛ր, սիրելի՛ս։

Մատիլդը փորձեց ապարանջաններ, մարգարիտներ, վենետիկյան խաչ և չէր կարողանում որոշել։ Հետո սև ատլասե տուփի մեջ գտավ ադամանդե մի հրաշալի վզնոց, և սիրտն սկսեց արագ բաբախել։

— Կարո՞ղ ես սա տալ։ Միայն սա։

— Իհա՛րկե։

Պարահանդեսին Մատիլդը բոլորից գեղեցիկն էր՝ նրբագեղ, ժպտուն, ուրախությունից խելագար։ Բոլորը հարցնում էին նրա անունը։ Պարում էր հարբածի պես՝ ոչնչի մասին չմտածելով։ Հեռացան առավոտյան ժամը չորսին։ Ամուսինը նրա ուսերին գցեց ամենօրյա կյանքի համեստ վերնազգեստը, և նա շտապեց հեռանալ, որ մորթիներով կանայք չնկատեն։ Դողալով իջան մինչև Սեն և վերջապես մի հին գիշերային կառք գտան։

Տանը, հայելու առաջ, նա հանեց վերնազգեստը, որ մի անգամ էլ տեսնի իրեն իր փառքի մեջ։ Եվ ճչաց։ Վզնոցը չկար։

Փնտրեցին զգեստի ծալքերում, գրպաններում, ամենուր։ Ամուսինը ոտքով անցավ ամբողջ ճանապարհը։ Գնաց ոստիկանություն, թերթերի խմբագրություններ, կառապանների մոտ։ Շաբաթվա վերջին հինգ տարով ծերացել էր։

— Գրի՛ր ընկերուհուդ, որ ճարմանդը կոտրել ես և տվել ես նորոգելու,— ասաց նա։— Ժամանակ կշահենք։

Պալե-Ռուայալի մի խանութում գտան ադամանդե մի վզնոց, որ ճիշտ նույնն էր թվում։ Գինը երեսունվեց հազար ֆրանկ էր։ Լուազելը հորից ստացած տասնութ հազար ուներ։ Մնացածը պարտք արեց՝ այստեղից հազար, այնտեղից հինգ հարյուր, թղթեր ստորագրեց, գործ բռնեց վաշխառուների հետ և երեսունվեց հազարը դրեց վաճառասեղանին։

Տիկին Ֆորեստյեն վերցրեց տուփն ու սառն ասաց.

— Պիտի ավելի շուտ բերեիր, կարող էր ինձ պետք գալ։

Տուփը նա չբացեց։

Այդ ժամանակ տիկին Լուազելը ճանաչեց աղքատների սարսափելի կյանքը։ Նա խիզախորեն ընդունեց այն։ Այդ ահավոր պարտքը պետք էր վճարել, և նա կվճարեր։ Աղախնին ազատեցին, տեղափոխվեցին ձեղնահարկ։ Նա աման էր լվանում՝ վարդագույն եղունգները մաշելով յուղոտ կաթսաների վրա, սպիտակեղեն էր տրորում, ջուր էր բարձրացնում՝ ամեն հարկում կանգ առնելով շունչ քաշելու, և շուկայում սակարկում էր ամեն պղնձի համար։ Ամուսինը երեկոները հաշիվներ էր արտագրում։ Եվ այս կյանքը տևեց տասը տարի։

Տասը տարի անց ամեն ինչ վերադարձրել էին։ Տիկին Լուազելը հիմա ծեր էր երևում։ Դարձել էր աղքատ տների ուժեղ, կոշտ ու կոպիտ կին՝ կարմրած ձեռքերով ու բարձր ձայնով։ Բայց երբեմն նստում էր պատուհանի մոտ ու մտածում այն հեռավոր երեկոյի մասին։ Ի՞նչ կլիներ, եթե վզնոցը չկորցներ։ Ո՞վ գիտի։ Որքա՜ն քիչ բան է պետք՝ մարդուն կործանելու կամ փրկելու համար։

Մի կիրակի Ելիսեյան դաշտերում նա տեսավ մի կնոջ, որ զբոսնում էր երեխայի հետ։ Տիկին Ֆորեստյեն էր՝ դեռ երիտասարդ, դեռ գեղեցիկ։

— Բարև՛, Ժաննա։

— Բայց… տիկի՛ն… ես չգիտեմ… Դուք երևի սխալվում եք։

— Ո՛չ։ Ես Մատիլդ Լուազելն եմ։

— Օ՜, խե՜ղճ Մատիլդ, որքա՜ն ես փոխվել։

— Այո՛, ծանր օրեր եմ տեսել, և քո պատճառով։ Հիշո՞ւմ ես վզնոցը, որ ինձ փոխ տվեցիր։ Ես կորցրի այն։

— Ինչպե՞ս թե։ Դու այն վերադարձրել ես։

— Ուրիշն եմ վերադարձրել, ճիշտ նույնպիսին։ Եվ տասը տարի դրա համար վճարում էինք։ Հեշտ չէր մեզ համար, որ ոչինչ չունեինք։ Դե, վերջացավ, և ես ուրախ եմ։

Եվ նա ժպտաց հպարտ ու պարզ ուրախությամբ։

Տիկին Ֆորեստյեն հուզված բռնեց նրա երկու ձեռքը։

— Օ՜, իմ խե՜ղճ Մատիլդ։ Բայց իմը կեղծ էր։ Ամենաշատը հինգ հարյուր ֆրանկ արժեր։`,
        ["**օժիտ** — ունեցվածք, որ հարսը բերում է ամուսնանալիս", "**վաշխառու** — մարդ, որը բարձր տոկոսով փող է տալիս", "**ձեղնահարկ** — տանիքի տակի սենյակ", "**ճարմանդ** — վզնոցի կամ գոտու փոքրիկ փականը", "**սակարկել** — առևտրի ժամանակ գինն իջեցնել տալ"],
        ["Ի՞նչ կփոխվեր, եթե Մատիլդն առաջին իսկ օրը ճշմարտությունն ասեր։", "Տասը տարին միայն կործանե՞ց Մատիլդին, թե՞ նաև մի բան տվեց նրան։"],
      ),
      ru: ru(
        "Ги де Мопассан (1850–1893) — один из великих французских мастеров короткого рассказа. «Ожерелье» напечатала парижская газета в 1884 году. В пересказе для этого приложения, с сокращениями.",
        `
Она была одной из тех хорошеньких и обаятельных девушек, которые словно по ошибке судьбы рождаются в чиновничьей семье. У неё не было ни приданого, ни надежд, и она вышла за мелкого служащего министерства образования.

Матильда Луазель страдала непрестанно. Её мучили бедные стены, потёртые стулья, некрасивые занавески. Когда муж поднимал крышку суповой миски и радостно восклицал: «А, славное жаркое! Лучше ничего не знаю!» — она мечтала о серебре и тихих залах, обитых старинным шёлком. У неё была богатая подруга, госпожа Форестье, но Матильда перестала бывать у неё: слишком больно было возвращаться домой.

Однажды вечером муж пришёл с большим конвертом и торжествующим лицом. Министр приглашал господина и госпожу Луазель на бал.

Она бросила карточку на стол.

— И что же мне, по-твоему, надеть?

Он побледнел. Он отложил ровно четыреста франков, чтобы купить ружьё и по воскресеньям охотиться с друзьями.

— Хорошо, — сказал он. — Я дам тебе четыреста франков. Только постарайся, чтобы платье было красивое.

Платье было готово, а она всё грустила.

— У меня нет ни одного украшения, ни одного камешка. Лучше мне не идти.

— Какая ты глупенькая! Сходи к своей подруге Форестье и попроси что-нибудь на вечер.

Госпожа Форестье принесла большую шкатулку и открыла её.

— Выбирай, дорогая.

Матильда примеряла браслеты, жемчуг, венецианский крест и не могла решиться. И вдруг в чёрном атласном футляре она увидела великолепное бриллиантовое ожерелье, и сердце её забилось слишком часто.

— Ты могла бы одолжить мне это? Только это?

— Ну конечно.

На балу Матильда была красивее всех — изящная, улыбающаяся, безумная от радости. Все спрашивали её имя. Она танцевала как в опьянении, ни о чём не думая. Уехали в четыре часа утра. Муж набросил ей на плечи скромную накидку будничной жизни, и она заторопилась прочь, чтобы её не заметили дамы в мехах. Дрожа от холода, они спустились к Сене и наконец нашли старую ночную карету.

Дома, перед зеркалом, она сняла накидку, чтобы ещё раз увидеть себя во всей славе. И вскрикнула. Ожерелья не было.

Они искали в складках платья, в карманах, повсюду. Он пешком прошёл весь путь обратно. Побывал в полиции, в газетах, у извозчиков. К концу недели он постарел на пять лет.

— Напиши подруге, что ты сломала застёжку и отдала её в починку, — сказал он. — Это даст нам время.

В магазине в Пале-Рояле они нашли бриллиантовую нить, которая казалась точно такой же. Она стоила тридцать шесть тысяч франков. У Луазеля было восемнадцать тысяч от отца. Остальное он занял: тысячу у одного, пятьсот у другого, подписывал бумаги, связался с ростовщиками — и выложил на прилавок тридцать шесть тысяч.

Госпожа Форестье взяла футляр и сказала холодно:

— Надо было вернуть раньше, оно могло мне понадобиться.

Футляра она не открыла.

И госпожа Луазель узнала страшную жизнь бедняков. Она приняла её мужественно. Ужасный долг нужно было выплатить, и она его выплатит. Рассчитали служанку, переехали в мансарду. Она мыла посуду, стирая розовые ногти о жирные горшки; тёрла бельё, носила наверх воду, останавливаясь на каждом этаже, чтобы отдышаться, и торговалась на рынке за каждый медяк. Муж вечерами переписывал счета. И такая жизнь длилась десять лет.

Через десять лет они вернули всё. Госпожа Луазель выглядела теперь старой. Она стала сильной, жёсткой, грубоватой женщиной из бедного дома, с красными руками и громким голосом. Но иногда она садилась у окна и думала о том давнем вечере. Что было бы, если бы она не потеряла ожерелье? Кто знает! Как мало нужно, чтобы погубить или спасти человека!

Однажды в воскресенье на Елисейских Полях она увидела женщину, гулявшую с ребёнком. Это была госпожа Форестье, всё такая же молодая, такая же красивая.

— Здравствуй, Жанна.

— Но… сударыня… я не знаю… Вы, должно быть, ошиблись.

— Нет. Я Матильда Луазель.

— Ах! Бедная моя Матильда, как ты изменилась!

— Да, у меня были тяжёлые дни, и всё из-за тебя. Помнишь ожерелье, которое ты мне одолжила? Я его потеряла.

— Как же так? Ты мне его вернула.

— Я вернула другое, точно такое же. И десять лет мы за него платили. Нелегко это было для нас, у которых ничего не было. Ну, теперь кончено, и я рада.

И она улыбнулась гордо и простодушно.

Госпожа Форестье, глубоко взволнованная, схватила её за обе руки.

— О, бедная моя Матильда! Но ведь моё было фальшивое. Оно стоило самое большее пятьсот франков!`,
        ["**приданое** — имущество, которое невеста приносит в семью мужа", "**ростовщик** — тот, кто даёт деньги в долг под большой процент", "**мансарда** — комната под самой крышей", "**футляр** — коробочка для хранения вещи", "**медяк** — мелкая медная монета"],
        ["Что изменилось бы, если бы Матильда сказала правду в первый же день?", "Десять лет только погубили Матильду или что-то ей и дали?"],
      ),
    },
    [
      q(
        t("In Maupassant's 'The Necklace', what single decision costs the Loisels ten years?", "Մոպասանի «Վզնոցը» պատմվածքում ո՞ր որոշումն է Լուազելներից տասը տարի խլում։", "Какое решение стоит супругам Луазель десяти лет в «Ожерелье» Мопассана?"),
        [t("Going to the ball", "Պարահանդես գնալը", "Пойти на бал"), t("Buying the dress", "Զգեստ գնելը", "Купить платье"), t("Hiding the loss from the owner", "Կորուստը տիրուհուց թաքցնելը", "Скрыть потерю от хозяйки"), t("Taking a night cab", "Գիշերային կառք նստելը", "Взять ночную карету")],
        2,
        t("One honest sentence would have revealed that the stones were false.", "Մեկ անկեղծ խոսքը կբացահայտեր, որ քարերը կեղծ են։", "Одна честная фраза открыла бы, что камни фальшивые."),
      ),
      q(
        t("What is the irony of the ending of Maupassant's 'The Necklace'?", "Ո՞րն է Մոպասանի «Վզնոցը» պատմվածքի ավարտի հեգնանքը։", "В чём ирония финала «Ожерелья» Мопассана?"),
        [t("They worked ten years to replace a cheap imitation", "Նրանք տասը տարի աշխատեցին էժան կեղծիքի փոխարեն իսկականը տալու համար", "Они десять лет трудились, чтобы возместить дешёвую подделку"), t("The necklace is found in the dress", "Վզնոցը գտնվում է զգեստի մեջ", "Ожерелье находится в платье"), t("Madame Forestier has become poor", "Տիկին Ֆորեստյեն աղքատացել է", "Госпожа Форестье обеднела")],
        0,
        t("What seemed priceless was worth five hundred francs at most.", "Այն, ինչ անգին էր թվում, ամենաշատը հինգ հարյուր ֆրանկ արժեր։", "То, что казалось бесценным, стоило не больше пятисот франков."),
      ),
      q(
        t("Why does Mathilde smile proudly when she meets her friend at the end of Maupassant's 'The Necklace'?", "Ինչո՞ւ է Մատիլդը հպարտ ժպտում, երբ Մոպասանի «Վզնոցը» պատմվածքի վերջում հանդիպում է ընկերուհուն։", "Почему Матильда гордо улыбается при встрече с подругой в конце «Ожерелья» Мопассана?"),
        [t("She has become rich again", "Նա նորից հարստացել է", "Она снова разбогатела"), t("She has paid the debt by honest work", "Նա պարտքը վճարել է ազնիվ աշխատանքով", "Она честным трудом выплатила долг"), t("She knew the stones were false", "Նա գիտեր, որ քարերը կեղծ էին", "Она знала, что камни фальшивые"), t("She wants a new loan", "Նա նոր փոխառություն է ուզում", "Она хочет новый заём")],
        1,
        t("The dreamer who once wept over a dress has carried a heavy load to the end.", "Մի ժամանակ զգեստի համար տխրող երազողը ծանր բեռը մինչև վերջ տարավ։", "Мечтательница, грустившая из-за платья, донесла тяжёлую ношу до конца."),
      ),
      order(
        t("Put the events of Maupassant's 'The Necklace' in order.", "Դասավորի՛ր Մոպասանի «Վզնոցը» պատմվածքի դեպքերը հերթով։", "Расставь события «Ожерелья» Мопассана по порядку."),
        [t("Mathilde borrows the necklace", "Մատիլդը փոխ է վերցնում վզնոցը", "Матильда берёт ожерелье взаймы"), t("The necklace is lost after the ball", "Վզնոցը կորչում է պարահանդեսից հետո", "Ожерелье пропадает после бала"), t("They pay the debt for ten years", "Տասը տարի պարտքն են վճարում", "Десять лет они платят долг"), t("Mathilde learns the truth", "Մատիլդն իմանում է ճշմարտությունը", "Матильда узнаёт правду")],
      ),
    ],
    25,
  ),
  lesson(
    "the-chameleon",
    ["The Chameleon — Anton Chekhov", "Քամելեոնը — Անտոն Չեխով", "Хамелеон — Антон Чехов"],
    {
      en: ["See how a person's opinion changes with rank", "Notice how Chekhov shows feelings through a coat and dialogue"],
      hy: ["Տեսնել, թե ինչպես է կարծիքը փոխվում պաշտոնի հետ", "Նկատել, թե ինչպես է Չեխովը զգացմունքը ցույց տալիս շինելով ու երկխոսությամբ"],
      ru: ["Увидеть, как мнение человека меняется вместе с чином", "Заметить, как Чехов показывает чувства через шинель и диалог"],
    },
    {
      en: en(
        "Anton Chekhov (1860–1904), Russian writer and doctor, published this comic story in 1884, when he was twenty-four. Retold and slightly abridged for this app.",
        `
Across the market square walks the police inspector Ochumelov, in a new overcoat and with a bundle in his hand. Behind him strides a red-haired policeman carrying a sieve filled to the brim with confiscated gooseberries. All around is silence. There is not a soul in the square. The open doors of the shops and taverns look out sadly on God's world, like hungry mouths; there are not even any beggars near them.

"So you bite, do you, you cursed thing?" Ochumelov suddenly hears. "Don't let her go, boys! Biting isn't allowed nowadays! Hold her! Ah… ah!"

A dog squeals. Out of the merchant Pichugin's timber yard, hopping on three legs and looking back, runs a dog. After her comes a man in a starched cotton shirt with his waistcoat undone. He throws himself forward, falls and catches her by the hind legs. Sleepy faces look out of the shops, and soon a crowd stands by the yard as if it had grown out of the ground.

"Looks like disorder, your honour," says the policeman.

Ochumelov makes a half-turn to the left and walks up to the crowd. The man in the open waistcoat is holding up his right hand and showing everybody a bleeding finger. It is the goldsmith Khryukin. In the middle of the crowd, trembling all over, sits the cause of the scandal: a white borzoi puppy with a pointed nose and a yellow spot on its back. In its watery eyes there is misery and terror.

"What is all this about?" asks Ochumelov, pushing in. "Why the finger? Who was shouting?"

"I was walking along, your honour, touching nobody," begins Khryukin, coughing into his fist, "and suddenly, for no reason, this nasty creature takes me by the finger. I am a working man, sir, my work is delicate. Let them pay me, because perhaps I shan't move this finger for a week."

"Hm! Very well," says Ochumelov sternly, clearing his throat and moving his eyebrows. "Whose dog is it? I shall not leave it like this. I'll teach people to let their dogs run loose! Yeldyrin," he turns to the policeman, "find out whose it is, and draw up a report! And the dog must be destroyed. At once! It is surely mad. Whose dog is it, I ask?"

"I think it's General Zhigalov's," says someone in the crowd.

"General Zhigalov's? Hm! Take off my coat, Yeldyrin. Terribly hot! It must be going to rain. There's one thing I don't understand: how could she have bitten you?" Ochumelov turns to Khryukin. "Can she reach your finger? She is little, and look what a great fellow you are! You must have scratched it on a nail, and then got the idea of making some money. I know your kind, you devils!"

"No, it's not the General's," the policeman remarks thoughtfully. "The General has none like that. His are mostly setters."

"Are you sure of that?"

"Sure, your honour."

"I know it myself. The General has expensive dogs, pure-bred, and this is the devil knows what! No coat, no figure, just something low. And people keep such a dog! You have suffered, Khryukin, and I won't let it pass. They must be taught a lesson!"

"But maybe it *is* the General's," the policeman thinks aloud. "It isn't written on its face. I saw one like that in his yard the other day."

"Of course it's the General's!" says a voice from the crowd.

"Hm! Help me on with my coat, brother Yeldyrin. There's a wind blowing. I feel shivery. Take her to the General and ask there. Say that I found her and sent her. And tell them not to let her out into the street. She may be a valuable dog, and if every pig pokes a cigar in her nose, how long will it take to ruin her? A dog is a delicate creature. And you, blockhead, put your hand down! It's your own fault!"

"Here comes the General's cook, let's ask him. Hey, Prokhor! Is it one of yours?"

"What an idea! We've never had any like that!"

"There's no need to go on asking," says Ochumelov. "It's a stray. If I said it's a stray, then it's a stray. Destroy it, and that's all."

"It's not ours," Prokhor goes on. "It belongs to the General's brother, who came the other day."

"You don't say his brother has come? Vladimir Ivanych?" asks Ochumelov, and his whole face floods with a tender smile. "Well, well! And I didn't know! So it's his little dog? Very glad! Take her. Not a bad little dog. So lively! Snapped at this fellow's finger! Ha-ha-ha! Now, why are you trembling? Grr… The rascal's angry, the little darling!"

Prokhor calls the dog and walks away with her from the timber yard. The crowd laughs at Khryukin.

"I'll get to you yet!" Ochumelov threatens him, and, wrapping his coat about him, goes on his way across the market square.`,
        ["**chameleon** — a lizard that changes colour; figuratively, a person who keeps changing opinions", "**to confiscate** — to take something away by official right", "**borzoi** — a tall, fast hunting dog", "**stray** — a homeless animal", "**starched** — made stiff with starch"],
        ["Ochumelov takes his coat off and puts it on again. What is really making him hot and cold?", "The crowd laughs at Khryukin. Should it have laughed at someone else?"],
      ),
      hy: hy(
        "Ռուս գրող և բժիշկ Անտոն Չեխովը (1860–1904) այս զավեշտական պատմվածքը հրապարակել է 1884 թվականին՝ քսանչորս տարեկանում։ Պատմված է այս հավելվածի համար՝ փոքր կրճատումներով։",
        `
Շուկայի հրապարակով անցնում է ոստիկանական վերակացու Օչումելովը՝ նոր շինելով, կապոցը ձեռքին։ Հետևից քայլում է մի շիկահեր ոստիկան՝ մաղը բերնեբերան լցրած առգրավված կոկռոշով։ Շուրջը լռություն է։ Հրապարակում ոչ ոք չկա։ Կրպակների ու պանդոկների բաց դռները տխուր նայում են աստծու աշխարհին՝ ինչպես սոված երախներ, և նույնիսկ մուրացկան չկա դրանց մոտ։

— Ուրեմն կծո՞ւմ ես, անիծվա՛ծ,— հանկարծ լսում է Օչումելովը։— Տղե՛րք, բաց չթողնե՛ք։ Հիմա կծել չի կարելի։ Բռնի՛ր։ Ա՜… ա՜։

Շան վնգստոց է լսվում։ Վաճառական Պիչուգինի փայտի պահեստից երեք ոտքի վրա ցատկոտելով ու հետ նայելով դուրս է վազում մի շուն։ Հետևից վազում է օսլայած չթե շապիկով ու արձակ ժիլետով մի մարդ։ Նետվում է առաջ, ընկնում ու բռնում շան հետևի ոտքերից։ Կրպակներից քնկոտ դեմքեր են երևում, և շուտով պահեստի մոտ ամբոխ է հավաքվում, ասես գետնից բուսած։

— Կարծես անկարգություն է, ձերդ բարեծնությո՛ւն,— ասում է ոստիկանը։

Օչումելովը կիսաշրջադարձ է անում դեպի ձախ ու մոտենում ամբոխին։ Արձակ ժիլետով մարդը վեր է պահել աջ ձեռքն ու բոլորին ցույց է տալիս արյունոտ մատը։ Դա ոսկերիչ Խրյուկինն է։ Ամբոխի մեջտեղում ամբողջ մարմնով դողալով նստած է աղմուկի պատճառը՝ որսկան ցեղի մի սպիտակ լակոտ, դունչը սուր, մեջքին՝ դեղին բիծ։ Արցունքոտ աչքերում վիշտ ու սարսափ է։

— Ի՞նչ է պատահել,— հարցնում է Օչումելովը՝ խցկվելով ամբոխի մեջ։— Մատդ ինչո՞ւ է այդպես։ Ո՞վ էր գոռում։

— Գնում էի, ձերդ բարեծնություն, ոչ ոքի ձեռք չէի տալիս,— սկսում է Խրյուկինը՝ բռունցքի մեջ հազալով,— մեկ էլ այս պիղծը, առանց որևէ պատճառի, մատիցս կառչեց։ Ես աշխատավոր մարդ եմ, գործս նուրբ է։ Թող ինձ վճարեն, որովհետև այս մատը գուցե մի շաբաթ չշարժեմ։

— Հը՛մ… Լա՛վ,— խիստ ասում է Օչումելովը՝ հազալով ու հոնքերը շարժելով։— Ո՞ւմ շունն է։ Սա այսպես չեմ թողնի։ Ցո՛ւյց կտամ, թե ինչպես են շներին բաց թողնում։ Ելդի՛րին,— դիմում է ոստիկանին,— իմացի՛ր՝ ումն է, և արձանագրություն կազմիր։ Իսկ շանը պետք է ոչնչացնել։ Անմիջապե՛ս։ Երևի կատաղած է։ Ո՞ւմ շունն է, հարցնում եմ։

— Կարծեմ գեներալ Ժիգալովինն է,— ասում է մեկն ամբոխից։

— Գեներալ Ժիգալովի՞նը։ Հը՛մ… Շինելս հանի՛ր, Ելդի՛րին։ Սարսափելի՜ շոգ է։ Երևի անձրևից առաջ է։ Մի բան չեմ հասկանում՝ ինչպե՞ս կարող էր նա քեզ կծել,— դիմում է Օչումելովը Խրյուկինին։— Մի՞թե մատիդ կհասնի։ Նա փոքրիկ է, իսկ դու տե՛ս ինչ հաղթանդամ ես։ Երևի մեխով ես քերծել, հետո էլ մտքիդ եկել է փող պոկել։ Գիտե՛մ ես ձեզ, սատանանե՛ր։

— Չէ՛, գեներալինը չէ,— խորիմաստ նկատում է ոստիկանը։— Գեներալն այսպիսիք չունի։ Նա մեծ մասամբ սետերներ ունի։

— Հաստա՞տ գիտես։

— Հաստատ, ձերդ բարեծնությո՛ւն։

— Ես ինքս էլ գիտեմ։ Գեներալի շները թանկարժեք են, ցեղական, իսկ սա սատանան գիտի՝ ինչ է։ Ո՛չ բուրդ, ո՛չ տեսք, միայն ստորություն։ Եվ այսպիսի շո՞ւն են պահում։ Դու, Խրյուկի՛ն, տուժել ես, և ես գործը սրանով չեմ թողնի։ Պետք է դաս տալ։

— Բայց գուցե գեներալինն էլ է,— բարձրաձայն մտածում է ոստիկանը։— Դնչին գրված չի։ Այս օրերս նրա բակում այսպիսի մեկը տեսա։

— Իհարկե գեներալինն է,— ասում է մի ձայն ամբոխից։

— Հը՛մ… Շինելս հագցրո՛ւ, Ելդի՛րին եղբայր։ Քամի է փչում։ Մրսում եմ։ Սրան կտանես գեներալի մոտ և կհարցնես։ Կասես՝ ես եմ գտել ու ուղարկել։ Եվ ասա՛, որ փողոց չթողնեն։ Գուցե թանկարժեք է, իսկ եթե ամեն խոզ քթին սիգար խոթի, երկա՞ր է պետք փչացնելու համար։ Շունը նուրբ արարած է։ Իսկ դու, հիմա՛ր, ձեռքդ իջեցրո՛ւ։ Ինքդ ես մեղավոր։

— Գեներալի խոհարարն է գալիս, նրան հարցնենք։ Է՛յ, Պրոխո՛ր։ Ձե՞րն է։

— Որտեղի՜ց որտեղ։ Մենք այսպիսիք չենք ունեցել։

— Հարցնելու էլ բան չկա,— ասում է Օչումելովը։— Թափառական է։ Եթե ասացի՝ թափառական է, ուրեմն թափառական է։ Ոչնչացնե՛լ, և վերջ։

— Մերը չէ,— շարունակում է Պրոխորը։— Գեներալի եղբորն է, որ այս օրերս եկել է։

— Մի՞թե նրա եղբայրն է եկել։ Վլադիմիր Իվանի՞չը,— հարցնում է Օչումելովը, և ամբողջ դեմքը ողողվում է քնքուշ ժպիտով։— Տե՛ս հա, իսկ ես չգիտեի։ Ուրեմն նրա՞ շնիկն է։ Շատ ուրախ եմ։ Վերցրո՛ւ։ Վատ շնիկ չէ։ Ի՜նչ աշխույժն է։ Հա՛փ ու սրա մատից… Հա՜-հա՜-հա՜։ Դե, ինչո՞ւ ես դողում։ Ռռռ… Բարկանում է, չարաճճի՜ն, ջա՜ն։

Պրոխորը կանչում է շանն ու նրա հետ հեռանում փայտի պահեստից։ Ամբոխը ծիծաղում է Խրյուկինի վրա։

— Դեռ քո հերթն է՛լ կգա,— սպառնում է նրան Օչումելովը և, շինելի մեջ փաթաթվելով, շարունակում է ճանապարհը շուկայի հրապարակով։`,
        ["**քամելեոն** — գույնը փոխող մողես, փոխաբերաբար՝ կարծիքը հեշտ փոխող մարդ", "**առգրավել** — պաշտոնական իրավունքով վերցնել", "**ձերդ բարեծնություն** — հին պաշտոնական դիմելաձև", "**կոկռոշ** — փշոտ թփի թթվաշ հատապտուղ", "**թափառական** — անտեր"],
        ["Օչումելովը հանում է շինելը, հետո նորից հագնում։ Իրականում ինչի՞ց է նա շոգում ու մրսում։", "Ամբոխը ծիծաղում է Խրյուկինի վրա։ Գուցե ուրիշի՞ վրա պիտի ծիծաղեր։"],
      ),
      ru: ru(
        "Антон Чехов (1860–1904), русский писатель и врач, напечатал этот юмористический рассказ в 1884 году, когда ему было двадцать четыре. Здесь он дан в близком к тексту пересказе, с небольшими сокращениями.",
        `
Через базарную площадь идёт полицейский надзиратель Очумелов в новой шинели и с узелком в руке. За ним шагает рыжий городовой с решетом, доверху полным конфискованного крыжовника. Кругом тишина. На площади ни души. Открытые двери лавок и кабаков глядят на свет божий уныло, как голодные пасти; возле них нет даже нищих.

— Так ты кусаться, окаянная? — вдруг слышит Очумелов. — Ребята, не пускай её! Нынче не велено кусаться! Держи! А… а!

Слышен собачий визг. Со склада купца Пичугина, прыгая на трёх ногах и оглядываясь, бежит собака. За ней гонится человек в накрахмаленной ситцевой рубахе и расстёгнутой жилетке. Он подаётся вперёд, падает и хватает её за задние лапы. Из лавок высовываются сонные лица, и скоро у склада стоит толпа, будто из-под земли выросла.

— Никак беспорядок, ваше благородие, — говорит городовой.

Очумелов делает полуоборот налево и шагает к толпе. Человек в расстёгнутой жилетке поднял вверх правую руку и показывает всем окровавленный палец. Это золотых дел мастер Хрюкин. Посреди толпы, дрожа всем телом, сидит виновник скандала — белый щенок борзой с острой мордой и жёлтым пятном на спине. В слезящихся глазах его тоска и ужас.

— По какому случаю тут? — спрашивает Очумелов, врезаясь в толпу. — Почему палец? Кто кричал?

— Иду я, ваше благородие, никого не трогаю, — начинает Хрюкин, кашляя в кулак, — и вдруг эта подлая ни с того ни с сего за палец. Я человек рабочий, работа у меня мелкая. Пускай мне заплатят, потому я этим пальцем, может, неделю не пошевельну.

— Гм! Хорошо, — говорит Очумелов строго, откашливаясь и шевеля бровями. — Чья собака? Я этого так не оставлю. Я покажу, как собак распускать! Елдырин, — обращается он к городовому, — узнай, чья это собака, и составляй протокол! А собаку истребить надо. Немедля! Она, наверное, бешеная. Чья это собака, спрашиваю?

— Кажись, генерала Жигалова, — говорит кто-то из толпы.

— Генерала Жигалова? Гм! Сними-ка, Елдырин, с меня пальто. Ужас как жарко! Должно быть, перед дождём. Одного я не понимаю: как она могла тебя укусить? — обращается Очумелов к Хрюкину. — Нешто она достанет до пальца? Она маленькая, а ты вон какой здоровила! Ты, наверное, расковырял палец гвоздиком, а потом и пришла тебе мысль денег содрать. Знаю вас, чертей!

— Нет, это не генеральская, — глубокомысленно замечает городовой. — У генерала таких нет. У него всё больше легавые.

— Ты это верно знаешь?

— Верно, ваше благородие.

— Я и сам знаю. У генерала собаки дорогие, породистые, а эта — чёрт знает что! Ни шерсти, ни вида, подлость одна. И такую собаку держать?! Ты, Хрюкин, пострадал, и я этого дела так не оставлю. Нужно проучить!

— А может быть, и генеральская, — думает вслух городовой. — На морде у ней не написано. Намедни во дворе у него такую видел.

— Вестимо, генеральская! — говорит голос из толпы.

— Гм! Надень-ка, брат Елдырин, на меня пальто. Что-то ветром подуло. Знобит. Ты отведёшь её к генералу и спросишь там. Скажешь, что я нашёл и прислал. И скажи, чтобы её не выпускали на улицу. Она, может быть, дорогая, а ежели каждый свинья ей в нос сигаркой будет тыкать, то долго ли испортить? Собака — нежная тварь. А ты, болван, опусти руку! Сам виноват!

— Повар генеральский идёт, его спросим. Эй, Прохор! Ваша?

— Выдумал! Этаких у нас отродясь не бывало!

— И спрашивать тут долго нечего, — говорит Очумелов. — Она бродячая. Ежели сказал, что бродячая, стало быть, и бродячая. Истребить, вот и всё.

— Это не наша, — продолжает Прохор. — Это генералова брата, что намеднись приехал.

— Да разве братец ихний приехали? Владимир Иваныч? — спрашивает Очумелов, и всё лицо его заливается улыбкой умиления. — Ишь ты! А я и не знал! Так это ихняя собачка? Очень рад! Возьми её. Собачонка ничего себе. Шустрая такая! Цап этого за палец! Ха-ха-ха! Ну, чего дрожишь? Ррр… Сердится, шельма, цуцик этакий!

Прохор зовёт собаку и уходит с ней от склада. Толпа хохочет над Хрюкиным.

— Я ещё доберусь до тебя! — грозит ему Очумелов и, запахиваясь в шинель, продолжает свой путь по базарной площади.`,
        ["**хамелеон** — ящерица, меняющая цвет; в переносном смысле — человек, легко меняющий мнения", "**городовой** — рядовой полицейский в царской России", "**конфисковать** — отобрать по закону", "**намедни** — недавно, на днях (старое слово)", "**умиление** — нежное, растроганное чувство"],
        ["Очумелов снимает пальто, а потом снова надевает. От чего его на самом деле бросает в жар и в холод?", "Толпа хохочет над Хрюкиным. Может, стоило смеяться над другим?"],
      ),
    },
    [
      q(
        t("Why is Chekhov's story about Inspector Ochumelov called 'The Chameleon'?", "Ինչո՞ւ է վերակացու Օչումելովի մասին Չեխովի պատմվածքը կոչվում «Քամելեոնը»։", "Почему рассказ Чехова о надзирателе Очумелове называется «Хамелеон»?"),
        [t("He keeps a lizard at home", "Նա տանը մողես է պահում", "Он держит дома ящерицу"), t("He changes his judgment to suit the powerful", "Նա դատողությունը փոխում է ըստ ուժեղների", "Он меняет мнение в угоду сильным"), t("He often buys new coats", "Նա հաճախ նոր շինելներ է գնում", "Он часто покупает новые шинели"), t("The dog changes its colour", "Շունը գույնն է փոխում", "Собака меняет окрас")],
        1,
        t("As a chameleon takes on the colour around it, he takes on the 'right' opinion.", "Ինչպես քամելեոնը շրջապատի գույնն է առնում, այնպես էլ նա «հարմար» կարծիքն է ընդունում։", "Как хамелеон принимает цвет вокруг, так и он принимает «удобное» мнение."),
      ),
      q(
        t("In Chekhov's 'The Chameleon', why does Ochumelov suddenly feel hot?", "Չեխովի «Քամելեոնը» պատմվածքում ինչո՞ւ է Օչումելովը հանկարծ շոգում։", "Почему Очумелову в «Хамелеоне» Чехова вдруг становится жарко?"),
        [t("The sun has come out", "Արևը դուրս է եկել", "Выглянуло солнце"), t("He has been running after the dog", "Նա վազել է շան հետևից", "Он бежал за собакой"), t("He carries heavy gooseberries", "Նա ծանր կոկռոշ է տանում", "Он несёт тяжёлый крыжовник"), t("He is frightened that he has scolded a general's dog", "Վախեցել է, որ գեներալի շանն է հայհոյել", "Он испугался, что бранил собаку генерала")],
        3,
        t("Chekhov does not name the fear: the coat shows it.", "Չեխովը վախը չի անվանում. այն ցույց է տալիս շինելը։", "Чехов не называет страх: его показывает пальто."),
      ),
      q(
        t("What question matters to Ochumelov in Chekhov's 'The Chameleon'?", "Չեխովի «Քամելեոնը» պատմվածքում Օչումելովի համար ո՞ր հարցն է կարևոր։", "Какой вопрос важен для Очумелова в «Хамелеоне» Чехова?"),
        [t("Whose dog it is", "Ումն է շունը", "Чья это собака"), t("Whether the finger hurts", "Ցավո՞ւմ է մատը", "Болит ли палец"), t("Who is telling the truth", "Ով է ճիշտ ասում", "Кто говорит правду")],
        0,
        t("The guilt of the man and the dog changes with the owner's rank.", "Մարդու և շան մեղքը փոխվում է տիրոջ աստիճանի հետ։", "Вина человека и собаки меняется вместе с чином хозяина."),
      ),
      match(
        t("Match what Ochumelov hears in Chekhov's 'The Chameleon' with what he says of the dog.", "Միացրո՛ւ՝ ինչ է լսում Օչումելովը Չեխովի «Քամելեոնը» պատմվածքում և ինչ է ասում շան մասին։", "Соедини то, что слышит Очумелов в «Хамелеоне» Чехова, с тем, что он говорит о собаке."),
        [
          [t("Nobody knows the owner", "Տիրոջը չգիտեն", "Хозяин неизвестен"), t("it must be mad", "երևի կատաղած է", "она, наверное, бешеная")],
          [t("It may be the General's", "Գուցե գեներալինն է", "Может быть, генеральская"), t("a delicate creature", "նուրբ արարած", "нежная тварь")],
          [t("It is the brother's", "Եղբորն է", "Это собака брата"), t("so lively", "ի՜նչ աշխույժն է", "шустрая такая")],
        ],
      ),
    ],
    20,
  ),
  lesson(
    "zohrab-the-debt",
    ["The Burden (Jitin Partke) — Krikor Zohrab", "Ճիտին պարտքը — Գրիգոր Զոհրապ", "Долг на шее — Григор Зограб"],
    {
      en: ["Understand what the black bag means in Husep Agha's life", "Talk about shame, poverty and asking for help"],
      hy: ["Հասկանալ, թե ինչ է նշանակում սև պայուսակը Հուսեփ աղայի կյանքում", "Խոսել ամոթի, աղքատության և օգնություն խնդրելու մասին"],
      ru: ["Понять, что значит чёрная сумка в жизни Усеп-аги", "Поговорить о стыде, бедности и просьбе о помощи"],
    },
    {
      en: en(
        "Krikor Zohrab (1861–1915), a lawyer, member of the Ottoman parliament and master of the Western Armenian short story, was killed during the Genocide. He wrote this novella in 1892. Its title means 'the debt on one's neck'. Retold and abridged for this app; the ending is told more briefly than in the original.",
        `
It was a big black leather bag, and every morning and evening he carried it through the streets. It was the inseparable companion of his life. In it he brought home the bread and the meat, and sometimes fruit for his two little girls, who gathered at the door around this bag of promises.

All the tired work of the man was inside it. For thirty years he had been filling it, and it was never full. It had good days and bad days, like its owner. And which of the two was the owner? After thirty years, when misfortune was closing round him like an iron ring, the man understood that the bag had always been the master.

Husep Agha was a man of middle height with a beard going grey. He had been a merchant, then a shopkeeper, and step by step he had come down to the work of a go-between, walking from shop to shop with samples of cloth. He told the buyer that the goods were cheap at this price, and the seller that he was asking too little; and both of them stood firm. Over it all he kept a cheerful face, and beneath this mask he hid the pain of a man who no longer knew what to do.

They lived in Scutari, on the heights, in a small rented house: the father and two daughters, now grown. The mother had died long ago. In the evenings, when the girls had gone to bed, he sat silent before her picture and waited for a little courage from the other side of the grave.

In the city he walked not beside the merchants but a little behind them, the bag in his hand. When somebody cheated them, he was angrier than they were. When they were merry, he told them funny stories, hoping for a small job next day. They were fond of him. But trade was slow, and the merchants began to count.

"Why do we need a go-between? Can't we buy and sell ourselves?" And, noticing him, they added: "We don't mean you, Husep Agha. You are our man."

The poor man breathed again. But there was less and less work, and the debts grew. His clothes were still clean and neat, and no one could have guessed. He went on carrying the bag, though now it was useless, for he was ashamed to leave it at home. What would the world say if it saw him with empty hands?

One day he asked a merchant for two gold pieces and was refused. That evening he sold his little copper watch, and the bag was partly filled again.

At home it was cheerful. Sometimes the girls asked, "How is business, Father?"

And the younger, blue-eyed, the very image of her mother: "Don't be so late. Come early tomorrow and take us out."

The father laughed. No, business was not bad; God willing, it would be better still. And he promised, he promised everything.

In the morning he took the first boat to the city, pressing the empty bag under his arm as if he wanted to strangle that eternal enemy, never satisfied in thirty years. In the city there was no work. And one question walked before him, written in huge letters in the air: *And then?*

As he walked, he would sometimes forget himself. In his thoughts he was at home; he was rich; he gave his daughters a better house, new dresses, hats, more than they had ever asked for, and rejoiced to see their joy. What an easy happiness, and what a difficult one! Then under his fingers the rough leather of the bag trembled and woke him.

One morning the elder daughter put the bag into his hand. "Don't forget the meat, as you did yesterday. And bring a little fruit. And cheese."

He was already hurrying down the hill, and her small requests ran after him. In his pocket he clutched three coins, just enough to take him to the city. How would he come back?

He found his merchants; their faces were dark and hard. *Courage! Tell this man that you have promised your children something to eat this evening.* No. He could not say it. He wandered through the market without a word to anyone. He stood for a quarter of an hour before the goldsmiths' windows, and remembered that his girls were waiting. He asked the time. It was evening.

Then he began to run. He would ask the first acquaintance he met! And how strange: he, who knew so many people, met none. One had stopped greeting him since he had become poor. Another, who a few days earlier had refused him a coin, went by with his face turned away. Only an old man, all alone, greeted him: someone unhappier than himself.

At the bridge he stopped. He had no coin for the crossing. And at that moment he felt that something was missing. He had forgotten the bag. He turned and ran back for it. What for?

That night the girls waited a long time by the window. Their father did not come home, and he never came again.

### After reading

Zohrab does not let anyone in the city see what is happening. Everyone is polite, everyone is 'fond' of Husep Agha, and nobody asks. And he himself, out of shame, tells nobody: not the merchants, not even his daughters. The heaviest thing in the bag is this silence.

In life there is almost always another way out, and the first step towards it is to speak. If you or someone near you is in trouble that seems to have no end, tell an adult you trust, and do it today.`,
        ["**go-between** — a person who arranges a deal between buyer and seller", "**samples** — small pieces that show what the goods are like", "**Scutari** — Üsküdar, a district on the Asian side of Constantinople", "**inseparable** — never parted"],
        ["Who could have helped Husep Agha, and at which moment?", "Why does he keep carrying an empty bag? What do people 'carry' today for the sake of appearances?"],
      ),
      hy: hy(
        "Գրիգոր Զոհրապը (1861–1915)՝ փաստաբան, օսմանյան խորհրդարանի անդամ և արևմտահայ նորավեպի վարպետ, սպանվել է Ցեղասպանության ժամանակ։ Այս նորավեպը գրել է 1892 թվականին։ Արևմտահայերենից պատմված է այս հավելվածի համար՝ կրճատումներով։ Ավարտն ավելի համառոտ է, քան բնագրում։",
        `
Սև կաշվե մի մեծ պայուսակ էր, որ առավոտ-երեկո ձեռքին բռնած անցնում էր փողոցներով։ Նրա կյանքի անբաժան ընկերն էր։ Դրանով էր տուն տանում հացն ու միսը, երբեմն էլ՝ միրգ իր երկու փոքրիկ աղջիկներին, որոնք դռան մոտ հավաքվում էին այդ խոստումնալից պայուսակի շուրջը։

Մարդու ամբողջ հոգնած աշխատանքը դրա մեջ էր։ Երեսուն տարի լցնում էր, և երբեք չէր լցվում։ Տիրոջ պես պայուսակն էլ ուներ լավ օրեր ու վատ օրեր։ Իսկ երկուսից ո՞վ էր տերը։ Երեսուն տարի անց, երբ ձախորդությունը երկաթե օղակի պես սեղմվում էր, մարդը հասկացավ, որ տերը միշտ պայուսակն է եղել։

Հուսեփ աղան միջահասակ մարդ էր՝ ալեխառն մորուքով։ Եղել էր վաճառական, հետո խանութպան և, աստիճան-աստիճան իջնելով, հասել էր միջնորդի գործին. կտորի նմուշներով շրջում էր խանութից խանութ։ Գնողին ասում էր, որ ապրանքն այդ գնով էժան է, վաճառողին՝ որ քիչ է պահանջում, և երկուսն էլ համառում էին։ Իսկ ինքը միշտ զվարթ դեմք էր պահում և այդ դիմակի տակ թաքցնում ճարը հատած մարդու ցավը։

Ապրում էին Սկյուտարի բարձունքին, վարձով մի փոքրիկ տան մեջ՝ հայրն ու երկու աղջիկները, որ արդեն մեծացել էին։ Մայրը վաղուց էր մահացել։ Երեկոները, երբ աղջիկները քնում էին, նա լուռ նստում էր կնոջ նկարի դեմ և գերեզմանի մյուս կողմից մի քիչ քաջություն էր սպասում։

Քաղաքում քայլում էր ոչ թե վաճառականների կողքին, այլ մի քիչ հետևից՝ պայուսակը ձեռքին։ Երբ մեկը խաբում էր նրանց, նա նրանցից ավելի էր զայրանում։ Երբ ուրախ էին, զվարճալի պատմություններ էր անում՝ հուսալով հաջորդ օրը մի փոքրիկ գործ ստանալ։ Սիրում էին նրան։ Բայց առևտուրը թուլացավ, և վաճառականներն սկսեցին հաշվել։

— Ինչի՞ն է պետք միջնորդը։ Ինքներս չե՞նք կարող գնել ու ծախել։

Ու նկատելով նրան՝ ավելացնում էին.

— Քեզ համար չենք ասում, Հուսե՛փ աղա, դու մեր մարդն ես։

Խեղճ մարդը շունչ էր քաշում։ Բայց գործը պակասում էր, պարտքերը՝ դիզվում։ Հագուստը դեռ մաքուր էր ու կոկիկ, և ոչ ոք գլխի չէր ընկնի։ Պայուսակը շարունակում էր տանել, թեև հիմա անօգուտ էր. ամաչում էր տանը թողնել։ Ի՞նչ կասեր աշխարհը, եթե նրան ձեռնունայն տեսներ։

Մի օր վաճառականից երկու ոսկի խնդրեց և մերժվեց։ Այդ երեկո ծախեց իր փոքրիկ պղնձե ժամացույցը, և պայուսակը մասամբ նորից լցվեց։

Տանն ուրախ էր։ Երբեմն աղջիկները հարցնում էին.

— Գործերն ինչպե՞ս են, հայրի՛կ։

Իսկ կրտսերը՝ կապուտաչյա, կատարյալ մոր պատկերը, ասում էր.

— Այսքան մի՛ ուշացիր։ Վաղը շուտ ե՛կ, մեզ զբոսանքի տար։

Հայրը ծիծաղում էր։ Ո՛չ, գործերը վատ չէին, Աստծով ավելի լավ կլինեին։ Եվ խոստանում էր, ամեն ինչ խոստանում էր։

Առավոտյան առաջին շոգենավով քաղաք էր գնում՝ դատարկ պայուսակը թևի տակ այնպես սեղմած, կարծես ուզում էր խեղդել այդ հավիտենական թշնամուն, որ երեսուն տարի չէր կշտացել։ Քաղաքում գործ չկար։ Եվ մի հարց քայլում էր նրա առջևից՝ օդում հսկա տառերով գրված. *Իսկ հետո՞*։

Քայլելիս երբեմն մոռանում էր իրեն։ Մտքով տանն էր, հարուստ էր, աղջիկներին տալիս էր ավելի լավ տուն, նոր զգեստներ, գլխարկներ, շատ ավելին, քան նրանք երբևէ կխնդրեին, և ուրախանում էր նրանց ուրախությամբ։ Ի՜նչ հեշտ և ի՜նչ դժվար երջանկություն։ Հետո մատների տակ պայուսակի կոպիտ կաշին դողում էր և արթնացնում նրան։

Մի առավոտ ավագ աղջիկը պայուսակը տվեց ձեռքը.

— Երեկվա պես միսը չմոռանաս։ Մի քիչ էլ միրգ բեր։ Պանիր էլ։

Նա արդեն շտապում էր զառիվայրով, և աղջկա փոքրիկ խնդրանքները վազում էին հետևից։ Գրպանում սեղմում էր երեք մետաղադրամ, որ միայն մինչև քաղաք կհերիքեր։ Իսկ ինչպե՞ս պիտի վերադառնար։

Գտավ իր վաճառականներին. դեմքերը մռայլ էին ու դաժան։ *Քաջությո՛ւն։ Ասա՛ այս մարդուն, որ երեխաներիդ խոստացել ես այս երեկո ուտելիք տանել։* Ո՛չ, չկարողացավ։ Թափառեց շուկայում՝ ոչ ոքի ոչինչ չասելով։ Քառորդ ժամ կանգնեց ոսկերիչների ցուցափեղկերի առաջ և հիշեց, որ աղջիկներն սպասում են։ Ժամը հարցրեց։ Երեկո էր։

Այդ ժամանակ սկսեց վազել։ Առաջին իսկ հանդիպած ծանոթից կխնդրեր։ Բայց զարմանալի՜ բան. ինքը, որ այնքան մարդ էր ճանաչում, ոչ մեկին չէր հանդիպում։ Մեկը բարևը կտրել էր նրա աղքատանալուց հետո։ Մյուսը, որ մի քանի օր առաջ մերժել էր մի դրամ փոխ տալ, անցավ՝ երեսը թաքցնելով։ Միայն մի միայնակ ծերունի բարևեց. իրենից էլ դժբախտ մեկը։

Կամրջի մոտ կանգ առավ։ Անցնելու համար դրամ չուներ։ Եվ այդ պահին զգաց, որ մի բան պակասում է։ Պայուսակը մոռացել էր։ Շրջվեց ու վազեց հետևից։ Ինչի՞ համար։

Այդ գիշեր աղջիկները երկար սպասեցին պատուհանի մոտ։ Հայրը տուն չեկավ և այլևս երբեք չեկավ։

### Ընթերցելուց հետո

Զոհրապի քաղաքում ոչ ոք չի նկատում, թե ինչ է կատարվում։ Բոլորը քաղաքավարի են, բոլորը «սիրում են» Հուսեփ աղային, և ոչ ոք չի հարցնում։ Ինքն էլ ամոթից ոչ ոքի չի ասում՝ ո՛չ վաճառականներին, ո՛չ նույնիսկ աղջիկներին։ Պայուսակի ամենածանր բեռը հենց այդ լռությունն է։

Կյանքում գրեթե միշտ ուրիշ ելք կա, և դեպի այն առաջին քայլը խոսելն է։ Եթե դու կամ քեզ մոտ մեկը այնպիսի նեղության մեջ է, որ վերջ չի երևում, պատմի՛ր մի մեծահասակի, որին վստահում ես, և արա՛ դա հենց այսօր։`,
        ["**ճիտին պարտքը** — վզին դրված պարտք, պարտավորություն", "**միջնորդ** — մարդ, որը գործարք է կազմակերպում գնողի ու վաճառողի միջև", "**նմուշ** — ապրանքի փոքրիկ օրինակ", "**ձեռնունայն** — դատարկ ձեռքերով", "**Սկյուտար** — Կոստանդնուպոլսի թաղամաս ասիական ափին"],
        ["Ո՞վ կարող էր օգնել Հուսեփ աղային, և ո՞ր պահին։", "Ինչո՞ւ է նա շարունակում տանել դատարկ պայուսակը։ Այսօր մարդիկ ի՞նչ են «տանում» ուրիշների աչքի համար։"],
      ),
      ru: ru(
        "Григор Зограб (1861–1915) — юрист, депутат османского парламента и мастер западноармянской новеллы — был убит во время Геноцида. Эту новеллу он написал в 1892 году; её название значит «долг на шее». В пересказе с западноармянского для этого приложения, с сокращениями; финал рассказан короче, чем в оригинале.",
        `
Это была большая чёрная кожаная сумка, и каждое утро и каждый вечер он нёс её по улицам. Она была неразлучной спутницей его жизни. В ней он приносил домой хлеб и мясо, а иногда фрукты для двух маленьких дочек, которые у дверей окружали эту многообещающую сумку.

Весь усталый труд этого человека был в ней. Тридцать лет он её наполнял, и никогда она не бывала полной. У неё, как у хозяина, были хорошие дни и плохие. А кто из двоих был хозяином? Через тридцать лет, когда беда сжималась вокруг него железным кольцом, человек понял, что хозяйкой всегда была сумка.

Усеп-ага был среднего роста, с седеющей бородой. Когда-то купец, потом лавочник, он ступень за ступенью спустился до посредника: ходил из лавки в лавку с образцами тканей. Покупателю говорил, что за такую цену это дёшево, продавцу — что тот просит слишком мало, и оба упрямились. А он всегда сохранял весёлое лицо и под этой маской прятал боль человека, который больше не знает, что делать.

Жили они в Скутари, на высоком берегу, в маленьком наёмном доме: отец и две дочери, теперь уже взрослые. Мать давно умерла. По вечерам, когда девушки уходили спать, он молча сидел перед её портретом и ждал с той стороны могилы хоть немного мужества.

В городе он ходил не рядом с купцами, а чуть позади, с сумкой в руке. Если кто-то их обманывал, он возмущался больше их самих. Если они были веселы, рассказывал забавные истории, надеясь назавтра получить маленькое дело. Его любили. Но торговля шла всё хуже, и купцы стали считать.

— Зачем нам посредник? Разве мы сами не можем купить и продать?

И, заметив его, добавляли:

— Это не про тебя, Усеп-ага, ты наш человек.

Бедняга переводил дух. Но работы становилось меньше, а долги росли. Одежда его ещё была чистой и опрятной, и никто не догадался бы. Он продолжал носить сумку, хотя теперь она была не нужна: стыдился оставить её дома. Что скажет свет, увидев его с пустыми руками?

Однажды он попросил у купца два золотых и получил отказ. В тот вечер он продал свои маленькие медные часы, и сумка отчасти снова наполнилась.

Дома было весело. Иногда дочери спрашивали:

— Как дела, папа?

А младшая, голубоглазая, вылитая мать, говорила:

— Не приходи так поздно. Вернись завтра пораньше и поведи нас гулять.

Отец смеялся. Нет, дела шли неплохо, а бог даст, пойдут ещё лучше. И он обещал, он обещал всё.

Утром первым пароходом он ехал в город, прижимая пустую сумку под мышкой, словно хотел задушить этого вечного врага, не насытившегося за тридцать лет. В городе не было работы. И один вопрос шёл перед ним, написанный в воздухе огромными буквами: *А потом?*

Шагая, он иногда забывался. Мысленно он был дома, был богат, давал дочерям жильё получше, новые платья, шляпки, гораздо больше, чем они могли бы попросить, и радовался их радости. Какое лёгкое и какое трудное счастье! Потом под пальцами вздрагивала грубая кожа сумки и будила его.

Однажды утром старшая дочь дала ему сумку в руки.

— Не забудь мясо, как вчера. И фруктов немного. И сыру.

Он уже спешил вниз по склону, а её маленькие просьбы бежали следом. В кармане он сжимал три монеты — их хватало только до города. А как вернуться?

Он нашёл своих купцов; лица их были хмурыми и жёсткими. *Смелее! Скажи этому человеку, что обещал детям принести сегодня еды.* Нет, он не смог. Он бродил по рынку, никому ничего не говоря. Четверть часа простоял у витрин ювелиров и вспомнил, что дочери ждут. Спросил время. Был вечер.

Тогда он побежал. Он попросит у первого встречного знакомого! Но странное дело: он, знавший столько людей, никого не встречал. Один перестал с ним здороваться, с тех пор как он обеднел. Другой, несколько дней назад отказавший ему в монете, прошёл мимо, пряча лицо. Поклонился ему только одинокий старик, ещё несчастнее его самого.

У моста он остановился. Монеты за проход у него не было. И в эту минуту он почувствовал, что чего-то не хватает. Он забыл сумку. Повернулся и побежал за ней. Зачем?

В ту ночь дочери долго ждали у окна. Отец не вернулся и больше не вернулся никогда.

### После чтения

В городе Зограба никто не замечает, что происходит. Все вежливы, все «любят» Усеп-агу, и никто не спрашивает. И сам он от стыда никому не говорит: ни купцам, ни даже дочерям. Самое тяжёлое в сумке — это молчание.

В жизни почти всегда есть другой выход, и первый шаг к нему — заговорить. Если ты или кто-то рядом попал в беду, которой не видно конца, расскажи взрослому, которому доверяешь, и сделай это сегодня.`,
        ["**посредник** — тот, кто устраивает сделку между покупателем и продавцом", "**образец** — небольшой кусочек, по которому судят о товаре", "**Скутари** — Ускюдар, район Константинополя на азиатском берегу", "**ага** — уважительное обращение к мужчине", "**опрятный** — чистый, аккуратный"],
        ["Кто мог помочь Усеп-аге и в какую минуту?", "Почему он продолжает носить пустую сумку? Что люди сегодня «носят» напоказ?"],
      ),
    },
    [
      q(
        t("In Zohrab's 'Jitin Partke', why does Husep Agha keep carrying an empty bag?", "Զոհրապի «Ճիտին պարտքը» նորավեպում ինչո՞ւ է Հուսեփ աղան շարունակում դատարկ պայուսակը տանել։", "Почему Усеп-ага в новелле Зограба «Долг на шее» продолжает носить пустую сумку?"),
        [t("He hopes to sell it", "Հուսով է վաճառել այն", "Надеется её продать"), t("He keeps gold hidden in it", "Մեջը ոսկի է թաքցրել", "Прячет в ней золото"), t("He is ashamed to let people see his ruin", "Ամաչում է, որ մարդիկ կտեսնեն իր անկումը", "Стыдится показать людям своё разорение"), t("A merchant ordered it", "Վաճառականն է հրամայել", "Ему велел купец")],
        2,
        t("Empty hands would confess his despair to the whole city.", "Դատարկ ձեռքերը հուսահատությունը կխոստովանեին ամբողջ քաղաքին։", "Пустые руки признались бы в отчаянии перед всем городом."),
      ),
      q(
        t("What does the bag stand for in Zohrab's 'Jitin Partke'?", "Ի՞նչ է խորհրդանշում պայուսակը Զոհրապի «Ճիտին պարտքը» նորավեպում։", "Что символизирует сумка в новелле Зограба «Долг на шее»?"),
        [t("The endless duty to feed the family", "Ընտանիքը պահելու անվերջ պարտքը", "Бесконечный долг кормить семью"), t("A love of travel", "Ճամփորդելու սերը", "Любовь к путешествиям"), t("Childhood memories", "Մանկության հիշողությունները", "Воспоминания детства")],
        0,
        t("For thirty years it asks to be filled and is never satisfied.", "Երեսուն տարի այն պահանջում է լցվել և երբեք չի կշտանում։", "Тридцать лет она требует наполнения и никогда не насыщается."),
      ),
      q(
        t("What does Husep Agha hide from his daughters in Zohrab's 'Jitin Partke'?", "Ի՞նչ է թաքցնում Հուսեփ աղան աղջիկներից Զոհրապի «Ճիտին պարտքը» նորավեպում։", "Что скрывает Усеп-ага от дочерей в новелле Зограба «Долг на шее»?"),
        [t("That he plans to marry", "Որ պատրաստվում է ամուսնանալ", "Что собирается жениться"), t("That there is no work and no money", "Որ գործ ու փող չկա", "Что нет ни работы, ни денег"), t("That their mother is alive", "Որ մայրը ողջ է", "Что их мать жива"), t("That he bought a new house", "Որ նոր տուն է գնել", "Что купил новый дом")],
        1,
        t("He laughs, promises everything and stays alone with his trouble.", "Նա ծիծաղում է, ամեն ինչ խոստանում և մենակ մնում ցավի հետ։", "Он смеётся, всё обещает и остаётся со своей бедой один."),
      ),
      match(
        t("Match the detail of Zohrab's 'Jitin Partke' with what it reveals.", "Միացրո՛ւ Զոհրապի «Ճիտին պարտքը» նորավեպի մանրամասնն ու դրա իմաստը։", "Соедини деталь новеллы Зограба «Долг на шее» с тем, что она открывает."),
        [
          [t("walking behind the merchants", "վաճառականների հետևից քայլելը", "ходьба позади купцов"), t("dependence", "կախվածություն", "зависимость")],
          [t("a cheerful face", "զվարթ դեմքը", "весёлое лицо"), t("hidden pain", "թաքցրած ցավ", "скрытая боль")],
          [t("the sold watch", "ծախված ժամացույցը", "проданные часы"), t("growing poverty", "աճող աղքատություն", "растущая бедность")],
        ],
      ),
    ],
    25,
  ),
];
