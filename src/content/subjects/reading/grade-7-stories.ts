import { lesson, match, order, q, t } from "../../types";
import { en, hy, ru } from "./page";

export const stories = [
  lesson(
    "the-overcoat",
    ["The Overcoat — Nikolai Gogol", "Շինելը — Նիկոլայ Գոգոլ", "Шинель — Николай Гоголь"],
    {
      en: ["Understand what the coat means to Akaky Akakievich", "Talk about how we treat quiet people"],
      hy: ["Հասկանալ, թե ինչ է նշանակում շինելն Ակակի Ակակիևիչի համար", "Խոսել այն մասին, թե ինչպես ենք վերաբերվում լուռ մարդկանց"],
      ru: ["Понять, что значит шинель для Акакия Акакиевича", "Поговорить о том, как мы относимся к тихим людям"],
    },
    {
      en: en(
        "Nikolai Gogol (1809–1852) was born in Ukraine and wrote in Russian; *The Overcoat* appeared in 1842. Retold and much abridged for this app.",
        `
In a certain department in St Petersburg there served a certain clerk: short, a little pock-marked, a little red-haired, with a bald patch on his forehead. His name was Akaky Akakievich Bashmachkin. Directors came and went, but he was always seen in the same place, doing the same work: copying papers.

He copied with love. Some letters were his favourites, and when he reached them he smiled and winked. Outside this copying nothing seemed to exist for him. The young clerks laughed at him, threw scraps of paper on his head and called it snow. He never answered. Only when they jogged his arm did he say, "Leave me alone. Why do you hurt me?" And there was something in his voice that made one young man stop as if struck. Long afterwards, in his merriest moments, he would see the little clerk before him and hear behind those words other words: "I am your brother."

There is a mighty enemy in St Petersburg for everyone who lives on four hundred roubles a year: the northern frost. Akaky Akakievich noticed that his back and shoulder had begun to burn with cold. He held his coat up to the light. On the back it had become as thin as gauze.

He took it to Petrovich, the tailor, who lived up a dark back staircase. Petrovich looked, shook his head and took a pinch of snuff.

"No, it can't be mended. You will need a new one."

At the word "new" everything went dark before Akaky's eyes. A hundred and fifty roubles! Even for eighty, where was he to find eighty? Half of it he had saved, coin by coin, over the years. For the other half he gave up tea in the evenings, lit no candle, and trod lightly on the pavement so as not to wear out his soles. It was hard at first; then he got used to it. He even learned to go hungry in the evening, for he was fed in spirit, carrying in his thoughts the eternal idea of the future overcoat. It was as though he were no longer alone, as though some pleasant companion had agreed to walk through life beside him.

And one frosty morning Petrovich brought it. It was warm, and it was beautiful. Akaky Akakievich walked to the department smiling to himself. Everyone ran out to look, congratulated him, and one of the officials invited them all to an evening party.

He came home late, across an endless square where a watchman's lamp twinkled as if at the edge of the world. Suddenly men with moustaches stood in front of him. "But that's *my* coat!" said one in a voice of thunder. He felt it being pulled from his shoulders, felt a kick, and fell in the snow.

He went to the police, and got nowhere. He was advised to go to a certain Important Person. The Important Person had only lately become important, and an old friend was sitting in his room; he wished to show how he could speak.

"Do you know to whom you are speaking? Do you understand who is standing before you? Do you understand, I ask you?" And he stamped his foot.

Akaky Akakievich did not remember how he got down the stairs. He walked through the blizzard with his mouth open. Next day he had a fever, and soon he died. They found out at the department on the fourth day, and on the fifth a new clerk was sitting in his place, writing in a more slanting hand.

But the story does not end there. A rumour went through the city that by the bridge at night a dead clerk was pulling coats off people's shoulders, without regard to rank. One evening the Important Person was riding in his sledge, when somebody seized him by the collar. He turned and knew the face, white as snow.

"Ah, there you are at last! It's *your* coat I need! You did not trouble about mine, now give me yours!"

The Important Person threw off his coat himself and drove home, pale and trembling. From that day he said to people much less often, "Do you understand who is standing before you?" And when he did say it, he first heard them out.`,
        ["**clerk** — an office worker who writes and keeps papers", "**gauze** — very thin, see-through cloth", "**snuff** — powdered tobacco that people used to sniff", "**rank** — a position in service or in society"],
        ["Why does a coat become a 'companion' for Akaky Akakievich?", "What does the ghost bring into the story: fear, laughter, justice? Defend your view."],
      ),
      hy: hy(
        "Նիկոլայ Գոգոլը (1809–1852) ծնվել է Ուկրաինայում և գրել է ռուսերեն։ «Շինելը» լույս է տեսել 1842 թվականին։ Պատմված է այս հավելվածի համար՝ մեծ կրճատումներով։",
        `
Պետերբուրգի մի դեպարտամենտում ծառայում էր մի աստիճանավոր՝ կարճահասակ, մի քիչ ծաղկատար, մի քիչ շիկահեր, ճակատին՝ փոքրիկ ճաղատ։ Անունն Ակակի Ակակիևիչ Բաշմաչկին էր։ Տնօրենները գալիս ու գնում էին, իսկ նրան միշտ տեսնում էին նույն տեղում, նույն գործին՝ թղթեր արտագրելիս։

Նա արտագրում էր սիրով։ Սիրելի տառեր ուներ, և երբ հասնում էր դրանց, ժպտում էր ու աչքով անում։ Արտագրելուց դուրս նրա համար կարծես ոչինչ գոյություն չուներ։ Երիտասարդ աստիճանավորները ծիծաղում էին նրա վրա, թղթի կտորներ էին թափում գլխին ու ասում, թե ձյուն է գալիս։ Նա երբեք չէր պատասխանում։ Միայն երբ թևին էին խփում, ասում էր. «Թողե՛ք ինձ, ինչո՞ւ եք ինձ նեղացնում»։ Եվ նրա ձայնի մեջ այնպիսի բան կար, որ մի երիտասարդ հանկարծ քարացավ։ Շատ հետո էլ, ամենաուրախ պահերին, նա աչքի առաջ տեսնում էր փոքրիկ աստիճանավորին և այդ խոսքերի տակ լսում ուրիշները. «Ես քո եղբայրն եմ»։

Պետերբուրգում մի հզոր թշնամի ունեն բոլոր նրանք, ովքեր տարեկան չորս հարյուր ռուբլով են ապրում. դա հյուսիսի սառնամանիքն է։ Ակակի Ակակիևիչը նկատեց, որ մեջքն ու ուսը սկսել են ցրտից այրվել։ Շինելը պահեց լույսի դեմ։ Մեջքի մասում այն թանզիֆի պես բարակել էր։

Տարավ դերձակ Պետրովիչի մոտ, որ ապրում էր մութ հետնասանդուղքով վեր։ Պետրովիչը նայեց, գլուխն օրորեց ու մի պտղունց քթախոտ քաշեց։

— Չէ՛, կարկատել չի լինի։ Նորն է պետք։

«Նոր» բառից Ակակի Ակակիևիչի աչքերը մթնեցին։ Հարյուր հիսո՜ւն ռուբլի։ Թեկուզ ութսունով կարի՝ որտեղի՞ց ճարի ութսունը։ Կեսը նա կոպեկ-կոպեկ տարիներով հավաքել էր։ Մյուս կեսի համար երեկոները թեյ չէր խմում, մոմ չէր վառում, փողոցում թեթև էր քայլում, որ կրունկները չմաշվեն։ Սկզբում դժվար էր, հետո ընտելացավ։ Երեկոները քաղցած մնալ էլ սովորեց. նա սնվում էր հոգով՝ մտքում միշտ կրելով ապագա շինելի գաղափարը։ Կարծես այլևս մենակ չէր, կարծես մի հաճելի ընկեր համաձայնել էր կյանքի ճանապարհն անցնել նրա հետ։

Եվ մի ցրտաշունչ առավոտ Պետրովիչը բերեց շինելը։ Տաք էր և գեղեցիկ։ Ակակի Ակակիևիչը դեպարտամենտ էր գնում ինքն իրեն ժպտալով։ Բոլորը դուրս վազեցին տեսնելու, շնորհավորեցին, իսկ մի պաշտոնյա բոլորին երեկույթի հրավիրեց։

Նա ուշ էր տուն դառնում մի անծայր հրապարակով, որտեղ պահակի ճրագը կարծես աշխարհի ծայրին էր առկայծում։ Հանկարծ դեմը կանգնեցին բեղավոր մարդիկ։

— Բայց սա ի՛մ շինելն է,— ամպրոպի ձայնով ասաց մեկը։

Նա զգաց, թե ինչպես շինելը պոկեցին ուսերից, հետո մի հարված զգաց ու ընկավ ձյան մեջ։

Գնաց ոստիկանություն՝ ապարդյուն։ Խորհուրդ տվեցին դիմել մի Նշանավոր Անձի։ Նշանավոր Անձը վերջերս էր նշանավոր դարձել, իսկ սենյակում հին ընկերն էր նստած, և նա ուզում էր ցույց տալ, թե ինչպես է կարողանում խոսել։

— Գիտե՞ք՝ ում եք ասում դա։ Հասկանո՞ւմ եք՝ ով է կանգնած ձեր առաջ։ Հասկանո՞ւմ եք, ես ձե՛զ եմ հարցնում։

Եվ ոտքը գետնին խփեց։

Ակակի Ակակիևիչը չէր հիշում, թե ինչպես իջավ սանդուղքով։ Քայլում էր բքի միջով՝ բերանը բաց։ Հաջորդ օրը տենդում էր, իսկ շուտով մահացավ։ Դեպարտամենտում այդ մասին իմացան չորրորդ օրը, իսկ հինգերորդին նրա տեղը արդեն ուրիշն էր նստած և գրում էր ավելի թեք տառերով։

Բայց պատմությունն այստեղ չի ավարտվում։ Քաղաքում լուր տարածվեց, թե գիշերները կամրջի մոտ մի մեռած աստիճանավոր բոլորի ուսերից շինել է պոկում՝ առանց աստիճանի նայելու։ Մի երեկո Նշանավոր Անձը սահնակով գնում էր, երբ մեկը բռնեց նրա օձիքից։ Նա շրջվեց և ճանաչեց ձյան պես սպիտակ դեմքը։

— Ա՜, վերջապես գտա քեզ։ Հենց քո՛ շինելն է ինձ պետք։ Իմի մասին հոգ չտարար, հիմա քո՛նը տուր։

Նշանավոր Անձն ինքը հանեց շինելն ու գունատ, դողալով տուն քշել տվեց։ Այդ օրվանից նա շատ ավելի հազվադեպ էր մարդկանց ասում. «Հասկանո՞ւմ եք՝ ով է կանգնած ձեր առաջ»։ Իսկ եթե ասում էր, ապա միայն մինչև վերջ լսելուց հետո։`,
        ["**շինել** — տաք վերարկու, որը կրում էին ծառայողներն ու զինվորները", "**աստիճանավոր** — պետական ծառայող ցարական Ռուսաստանում", "**թանզիֆ** — շատ բարակ, թափանցիկ կտոր", "**առկայծել** — թույլ, մերթընդմերթ փայլել"],
        ["Ինչո՞ւ է շինելն Ակակի Ակակիևիչի համար «ընկեր» դառնում։", "Ի՞նչ է բերում ուրվականը պատմության մեջ՝ վա՞խ, ծիծա՞ղ, թե՞ արդարություն։ Պաշտպանի՛ր կարծիքդ։"],
      ),
      ru: ru(
        "Николай Гоголь (1809–1852) родился в Украине и писал по-русски; «Шинель» вышла в 1842 году. Это пересказ для приложения с большими сокращениями, а не точные слова автора.",
        `
В одном петербургском департаменте служил один чиновник: низенький, немного рябой, немного рыжий, с небольшой лысиной на лбу. Звали его Акакий Акакиевич Башмачкин. Директора приходили и уходили, а его видели всё на том же месте и за тем же делом: он переписывал бумаги.

Переписывал он с любовью. Были у него любимые буквы, и, дойдя до них, он улыбался и подмигивал. Кроме этого переписывания, для него, казалось, ничего не существовало. Молодые чиновники смеялись над ним, сыпали ему на голову бумажки и говорили, что это снег. Он не отвечал. Только если его толкали под руку, он произносил: «Оставьте меня, зачем вы меня обижаете?» И в голосе его было что-то такое, от чего один молодой человек вдруг остановился как вкопанный. Долго потом, в самые весёлые минуты, он видел перед собой маленького чиновника и слышал за этими словами другие: «Я брат твой».

Есть в Петербурге сильный враг у всех, кто живёт на четыреста рублей в год: северный мороз. Акакий Акакиевич заметил, что спину и плечо стало сильно пропекать холодом. Он посмотрел шинель на свет. На спине она сделалась тонкой, как марля.

Он понёс её к портному Петровичу, наверх по тёмной чёрной лестнице. Петрович поглядел, покачал головой и взял щепотку табаку.

— Нет, починить нельзя. Придётся новую шить.

При слове «новую» у Акакия Акакиевича потемнело в глазах. Полтораста рублей! Пусть даже восемьдесят — где их взять? Половину он годами откладывал по копейке. Ради другой половины он перестал пить по вечерам чай, не зажигал свечи и ступал по мостовой полегче, чтобы не стирать подмёток. Сначала было трудно, потом привык. Он приучился даже голодать по вечерам: питался духовно, нося в мыслях вечную идею будущей шинели. Он был как будто уже не один, словно какой-то приятный спутник согласился пройти с ним рядом дорогу жизни.

И вот морозным утром Петрович принёс шинель. Она была тёплая, и она была хороша. Акакий Акакиевич шёл в департамент и улыбался сам себе. Все выбежали посмотреть, поздравляли, а один чиновник позвал всех к себе на вечер.

Возвращался он поздно, через бесконечную площадь, где огонёк в будке мерцал словно на краю света. Вдруг перед ним выросли какие-то люди с усами.

— А ведь шинель-то моя! — громовым голосом сказал один.

Он почувствовал, как с него стащили шинель, потом толчок — и упал в снег.

Он пошёл в полицию — без толку. Посоветовали обратиться к одному Значительному Лицу. Значительное Лицо стало значительным совсем недавно, а в кабинете сидел старый приятель, и ему хотелось показать, как он умеет говорить.

— Знаете ли вы, кому это говорите? Понимаете ли вы, кто стоит перед вами? Понимаете ли, я вас спрашиваю?

И он топнул ногой.

Как сошёл с лестницы, Акакий Акакиевич не помнил. Он шёл сквозь вьюгу с открытым ртом. На другой день у него был жар, а вскоре он умер. В департаменте об этом узнали на четвёртый день, а на пятый на его месте уже сидел другой чиновник и выводил буквы гораздо косее.

Но история на этом не кончается. По городу пошёл слух, что ночами у моста мертвец-чиновник сдирает со всех плеч шинели, не разбирая чинов. Однажды вечером Значительное Лицо ехало в санях, как вдруг кто-то схватил его за воротник. Он обернулся и узнал лицо, белое как снег.

— А, вот наконец и ты! Твоей-то шинели мне и нужно! Не похлопотал о моей — отдавай теперь свою!

Значительное Лицо само сбросило шинель и помчалось домой, бледное и дрожащее. С того дня оно гораздо реже говорило людям: «Понимаете ли, кто перед вами?» А если и говорило, то прежде выслушав, в чём дело.`,
        ["**шинель** — форменное тёплое пальто чиновников и военных", "**департамент** — отдел государственного учреждения", "**чин** — служебное звание", "**похлопотать** — постараться помочь, добиться чего-то для другого"],
        ["Почему шинель становится для Акакия Акакиевича «спутником»?", "Что приносит в повесть призрак: страх, смех, справедливость? Защити своё мнение."],
      ),
    },
    [
      q(
        t("In Gogol's 'The Overcoat', what does the young man hear behind the words 'Why do you hurt me?'", "Գոգոլի «Շինելը» պատմվածքում ի՞նչ է լսում երիտասարդն «Ինչո՞ւ եք ինձ նեղացնում» խոսքերի տակ։", "Что слышит молодой человек за словами «Зачем вы меня обижаете?» в «Шинели» Гоголя?"),
        [t("A threat to complain", "Բողոքելու սպառնալիք", "Угрозу пожаловаться"), t("A request for money", "Փողի խնդրանք", "Просьбу о деньгах"), t("A reminder that they are brothers", "Հիշեցում, որ նրանք եղբայրներ են", "Напоминание, что они братья"), t("A joke", "Կատակ", "Шутку")],
        2,
        t("He suddenly sees in the laughing-stock a human being like himself.", "Ծաղրի առարկայի մեջ նա հանկարծ տեսնում է իր նման մարդու։", "В том, над кем смеялись, он вдруг видит такого же человека."),
      ),
      q(
        t("In Gogol's 'The Overcoat', why does the dream of a new coat make Akaky Akakievich happier?", "Ինչո՞ւ է նոր շինելի երազանքը երջանկացնում Ակակի Ակակիևիչին Գոգոլի պատմվածքում։", "Почему мечта о новой шинели делает Акакия Акакиевича счастливее в повести Гоголя?"),
        [t("His empty life gets a goal and a kind of company", "Նրա դատարկ կյանքը նպատակ և կարծես ընկեր է ունենում", "В его пустой жизни появляются цель и словно бы спутник"), t("He will be able to sell it for profit", "Նա կկարողանա այն շահով վաճառել", "Он сможет выгодно её продать"), t("The director promises him a higher rank", "Տնօրենը նրան բարձր աստիճան է խոստանում", "Директор обещает ему повышение")],
        0,
        t("Gogol compares the future coat to a companion on life's road.", "Գոգոլն ապագա շինելը համեմատում է կյանքի ճանապարհի ուղեկցի հետ։", "Гоголь сравнивает будущую шинель со спутником жизни."),
      ),
      q(
        t("Why does the Important Person in Gogol's 'The Overcoat' shout at Akaky Akakievich?", "Ինչո՞ւ է Նշանավոր Անձը գոռում Ակակի Ակակիևիչի վրա Գոգոլի «Շինելը» պատմվածքում։", "Почему Значительное Лицо кричит на Акакия Акакиевича в «Шинели» Гоголя?"),
        [t("Akaky has insulted him", "Ակակին վիրավորել է նրան", "Акакий его оскорбил"), t("He wants to show his power in front of a friend", "Ուզում է ընկերոջ առաջ ցույց տալ իր իշխանությունը", "Он хочет показать свою власть при приятеле"), t("He knows who the thieves are and hides it", "Գիտի՝ ովքեր են գողերը, և թաքցնում է", "Он знает воров и скрывает это")],
        1,
        t("His rank is new to him, and he enjoys the sound of it.", "Աստիճանը նրա համար նոր է, և նա հաճույք է ստանում դրանից։", "Чин для него ещё нов, и он им наслаждается."),
      ),
      order(
        t("Put the events of Gogol's 'The Overcoat' in order.", "Դասավորի՛ր Գոգոլի «Շինելը» պատմվածքի դեպքերը հերթով։", "Расставь события «Шинели» Гоголя по порядку."),
        [t("The tailor refuses to mend the old coat", "Դերձակը հրաժարվում է կարկատել հին շինելը", "Портной отказывается чинить старую шинель"), t("Akaky saves money", "Ակակին փող է խնայում", "Акакий копит деньги"), t("The new coat is stolen", "Նոր շինելը գողանում են", "Новую шинель крадут"), t("A ghost takes the Important Person's coat", "Ուրվականը վերցնում է Նշանավոր Անձի շինելը", "Призрак забирает шинель у Значительного Лица")],
      ),
    ],
    25,
  ),
  lesson(
    "the-last-leaf",
    ["The Last Leaf — O. Henry", "Վերջին տերևը — Օ. Հենրի", "Последний лист — О. Генри"],
    {
      en: ["Follow how hope returns to Johnsy", "Discuss what makes a work of art a masterpiece"],
      hy: ["Հետևել, թե ինչպես է Ջոնսիին վերադառնում հույսը", "Քննարկել, թե ինչն է գործը դարձնում գլուխգործոց"],
      ru: ["Проследить, как к Джонси возвращается надежда", "Обсудить, что делает работу шедевром"],
    },
    {
      en: en(
        "O. Henry is the pen name of the American writer William Sydney Porter (1862–1910), a master of the unexpected ending. *The Last Leaf* was published in his 1907 collection *The Trimmed Lamp*. Retold and abridged for this app.",
        `
In old Greenwich Village, where the streets twist and cross themselves, painters came looking for north windows and low rents. At the top of a three-storey brick house Sue and Johnsy had their studio. They had met in May, over a restaurant table, and found that they liked the same art, the same salad and the same wide sleeves.

In November a cold, unseen stranger, whom the doctors called Pneumonia, walked about the place touching one here and one there with his icy fingers. He touched Johnsy too. She lay on her iron bed, looking through the small window at the blank wall of the next house.

"She has one chance in, let us say, ten," the doctor told Sue in the hall. "And that chance is for her to want to live. If you can get her to ask one question about the new winter fashions in cloak sleeves, I'll promise you one in five."

Sue went into the workroom and cried. Then she walked into Johnsy's room with her drawing board, whistling.

Johnsy was counting softly, backward. "Twelve," she said, and a little later "eleven", and then "ten", and "nine", and then "eight" and "seven" almost together.

"What is it, dear?"

"The leaves on the ivy vine. Three days ago there were almost a hundred. There are only five left now. When the last one falls, I must go too. Hasn't the doctor told you?"

"What nonsense! What have old ivy leaves to do with your getting well?" said Sue. "Try to sleep. I must call Behrman up to be my model."

Old Behrman lived on the ground floor. He was past sixty, with a beard like Michelangelo's Moses, and for forty years he had been about to paint his masterpiece, but had never begun it. The canvas had stood empty on his easel for twenty-five years. He earned a little by posing for young artists, drank too much, laughed at softness in others and secretly considered himself the watchdog of the two girls upstairs.

When Sue told him about the leaves, he shouted. "Are there people in the world so foolish as to die because leaves drop off a vine? Ach, poor little Miss Johnsy! Some day I shall paint a masterpiece, and we shall all go away from here."

They went up and looked out of the window at the ivy, and then at each other, without a word. A cold rain was falling, mixed with snow.

In the morning Johnsy ordered in a whisper: "Pull up the shade. I want to see."

After a night of beating rain and wild wind, one leaf still stood out against the brick wall. Dark green near the stem, yellow at its toothed edges, it hung bravely from a branch some twenty feet above the ground.

"It is the last one," said Johnsy. "I thought it would surely fall in the night. It will fall today."

The day wore away, and in the twilight they could still see it, alone on its stem. The night came with the north wind again. As soon as it was light, Johnsy, the merciless, commanded that the shade be raised.

The ivy leaf was still there.

She lay for a long time looking at it. "I've been a bad girl, Sudie," she said at last. "Something has made that last leaf stay there to show me how wrong I was. You may bring me a little broth now. And a hand mirror. And pack some pillows about me; I want to sit up and watch you cook." An hour later she said: "Some day I hope to paint the Bay of Naples."

The doctor shook Sue's thin hand. "With good nursing you'll win. And now I must see another case downstairs. Behrman, some kind of an artist. Pneumonia too. He is old and weak, and there is no hope for him."

The next afternoon Sue sat down on the bed and put her arm round Johnsy.

"I have something to tell you, white mouse. Mr Behrman died today. He was ill only two days. The porter found him in his room; his shoes and clothes were wet through and icy cold. They couldn't imagine where he had been on such a dreadful night. Then they found a lantern, still lighted, and a ladder that had been dragged from its place, and some scattered brushes, and a palette with green and yellow colours mixed on it. And look out of the window, dear, at the last ivy leaf on the wall. Didn't you wonder why it never fluttered when the wind blew? Ah, darling, it's Behrman's masterpiece. He painted it there the night that the last leaf fell."`,
        ["**pneumonia** — a serious illness of the lungs", "**ivy** — a climbing plant that covers walls", "**easel** — a stand that holds a painter's canvas", "**palette** — a board on which a painter mixes colours", "**masterpiece** — an artist's finest work"],
        ["The leaf 'never fluttered'. Which other small clues prepare the ending?", "Behrman never saw his masterpiece admired. Was he a successful artist?"],
      ),
      hy: hy(
        "Օ. Հենրին ամերիկացի գրող Ուիլյամ Սիդնի Փորթերի (1862–1910) գրական անունն է։ Նա անսպասելի ավարտի վարպետ է։ «Վերջին տերևը» տպագրվել է 1907 թվականի «Շտկված լամպը» ժողովածուում։ Պատմված է այս հավելվածի համար՝ կրճատումներով։",
        `
Հին Գրինվիչ Վիլիջում, որտեղ փողոցները ոլորվում ու իրար են խաչվում, նկարիչները գալիս էին հյուսիս նայող պատուհաններ ու էժան վարձ փնտրելու։ Եռահարկ մի աղյուսե տան վերևում Սյուի և Ջոնսիի արվեստանոցն էր։ Նրանք ծանոթացել էին մայիսին, ռեստորանի սեղանի շուրջ, և պարզել, որ սիրում են նույն արվեստը, նույն աղցանն ու նույն լայն թևքերը։

Նոյեմբերին մի սառը, անտեսանելի օտարական, որին բժիշկները Թոքաբորբ էին ասում, շրջում էր թաղում և սառցե մատներով դիպչում մեկ մեկին, մեկ մյուսին։ Դիպավ նաև Ջոնսիին։ Նա պառկած էր երկաթե մահճակալին ու փոքրիկ պատուհանից նայում էր հարևան տան մերկ պատին։

— Նա ունի, ասենք, տասից մեկ հնար,— միջանցքում Սյուին ասաց բժիշկը։— Եվ այդ հնարն այն է, որ ինքն ուզենա ապրել։ Եթե ստիպեք, որ գոնե մի հարց տա վերարկուների ձմեռային նոր թևքերի մասին, կխոստանամ հինգից մեկը։

Սյուն գնաց աշխատասենյակ ու լաց եղավ։ Հետո նկարչական տախտակը թևի տակ, սուլելով մտավ Ջոնսիի մոտ։

Ջոնսին ցածրաձայն հաշվում էր՝ հետընթաց։

— Տասներկու,— ասաց նա, քիչ հետո՝ «տասնմեկ», հետո՝ «տասը» և «ինը», իսկ «ութ» ու «յոթ» գրեթե միասին։

— Ի՞նչ է, սիրելի՛ս։

— Բաղեղի տերևները։ Երեք օր առաջ գրեթե հարյուրն էին։ Հիմա ընդամենը հինգն է մնացել։ Երբ վերջինն ընկնի, ես էլ պիտի գնամ։ Բժիշկը քեզ չի՞ ասել։

— Ի՜նչ հիմարություն։ Բաղեղի չոր տերևներն ի՞նչ կապ ունեն քո առողջանալու հետ,— ասաց Սյուն։— Փորձի՛ր քնել։ Ես գնամ Բերմանին կանչեմ՝ ինձ համար կեցվածք ընդունի։

Ծերունի Բերմանն առաջին հարկում էր ապրում։ Վաթսունն անց էր, մորուքը՝ Միքելանջելոյի Մովսեսի մորուքի նման։ Քառասուն տարի պատրաստվում էր իր գլուխգործոցը նկարել, բայց այդպես էլ չէր սկսել։ Կտավը քսանհինգ տարի դատարկ կանգնած էր հենակալին։ Մի քիչ փող էր վաստակում երիտասարդ նկարիչներին բնորդ դառնալով, շատ էր խմում, ծիծաղում էր ուրիշների փափկասրտության վրա և գաղտնի իրեն համարում վերևի երկու աղջիկների պահապան շունը։

Երբ Սյուն պատմեց տերևների մասին, նա գոռաց.

— Աշխարհում այդքան հիմար մարդ կա՞, որ մեռնի, որովհետև տերևները թափվում են բաղեղից։ Ա՜խ, խե՜ղճ փոքրիկ միսս Ջոնսի։ Մի օր ես գլուխգործոց կնկարեմ, և բոլորս կգնանք այստեղից։

Նրանք վեր բարձրացան, պատուհանից նայեցին բաղեղին, հետո իրար՝ առանց մի բառի։ Դրսում ձյունախառն սառն անձրև էր գալիս։

Առավոտյան Ջոնսին շշուկով հրամայեց.

— Բարձրացրո՛ւ վարագույրը։ Ուզում եմ տեսնել։

Անձրևի ու կատաղի քամու ամբողջ գիշերից հետո աղյուսե պատի վրա դեռ մի տերև կար։ Կոթունի մոտ մուգ կանաչ, ատամնավոր եզրերին դեղին, այն խիզախորեն կախված էր ճյուղից՝ գետնից մոտ վեց մետր բարձրության վրա։

— Վերջինն է,— ասաց Ջոնսին։— Կարծում էի՝ գիշերն անպայման կընկնի։ Այսօր կընկնի։

Օրն անցավ, և մթնշաղին տերևը դեռ երևում էր՝ մենակ իր կոթունի վրա։ Գիշերը նորից հյուսիսային քամի բերեց։ Հենց լուսացավ, անողոք Ջոնսին հրամայեց բարձրացնել վարագույրը։

Բաղեղի տերևն իր տեղում էր։

Նա երկար պառկած նայում էր տերևին։

— Ես վատ աղջիկ էի, Սյուդի՛,— վերջապես ասաց նա։— Ինչ-որ բան այդ վերջին տերևին այնտեղ պահեց, որ ցույց տա, թե որքան սխալ էի։ Հիմա ինձ մի քիչ արգանակ բեր։ Եվ ձեռքի հայելի։ Բարձերը շարիր շուրջս, ուզում եմ նստել ու նայել, թե ինչպես ես եփում։

Մեկ ժամ հետո ասաց.

— Հույս ունեմ մի օր նկարել Նեապոլի ծոցը։

Բժիշկը սեղմեց Սյուի նիհար ձեռքը։

— Լավ խնամքով դուք կհաղթեք։ Իսկ ես պիտի ներքևում մի հիվանդի էլ տեսնեմ։ Բերման, կարծեմ՝ նկարիչ է։ Նույնպես թոքաբորբ։ Ծեր է, թույլ, հույս չկա։

Հաջորդ օրը Սյուն նստեց մահճակալին ու գրկեց Ջոնսիին։

— Քեզ մի բան պիտի ասեմ, սպիտա՛կ մկնիկ։ Պարոն Բերմանն այսօր մահացավ։ Ընդամենը երկու օր հիվանդ էր։ Դռնապանը նրան սենյակում գտել էր. կոշիկներն ու շորերը թրջված էին ու սառույցի պես։ Չէին հասկանում՝ որտեղ է եղել այդ սարսափելի գիշերը։ Հետո գտել են դեռ վառվող լապտերը, տեղից քաշած սանդուղքը, ցրված վրձիններ և ներկապնակ, որի վրա կանաչ ու դեղին գույներ էին խառնված։ Նայի՛ր պատուհանից, սիրելի՛ս, պատի վերջին տերևին։ Չզարմացա՞ր, որ քամուց երբեք չէր շարժվում։ Ա՜խ, սիրելի՛ս, դա Բերմանի գլուխգործոցն է։ Նա այն նկարել է այն գիշեր, երբ ընկավ վերջին տերևը։`,
        ["**թոքաբորբ** — թոքերի ծանր հիվանդություն", "**բաղեղ** — պատերին փաթաթվող բույս", "**հենակալ** — կանգնակ, որի վրա դնում են նկարչի կտավը", "**ներկապնակ** — տախտակ, որի վրա նկարիչը խառնում է գույները", "**գլուխգործոց** — վարպետի լավագույն գործը"],
        ["Տերևը «քամուց երբեք չէր շարժվում»։ Էլ ի՞նչ մանր նշաններ են նախապատրաստում ավարտը։", "Բերմանը չտեսավ, թե ինչպես են հիանում իր գործով։ Հաջողա՞կ նկարիչ էր նա։"],
      ),
      ru: ru(
        "О. Генри — псевдоним американского писателя Уильяма Сидни Портера (1862–1910), мастера неожиданных развязок. «Последний лист» вошёл в его сборник «Горящий светильник» (1907). В пересказе для этого приложения, с сокращениями.",
        `
В старом Гринвич-Виллидже, где улицы петляют и пересекают сами себя, художники искали окна на север и дешёвое жильё. Под крышей трёхэтажного кирпичного дома была студия Сью и Джонси. Они познакомились в мае за столиком ресторана и выяснили, что любят одно и то же искусство, один и тот же салат и одинаковые широкие рукава.

В ноябре холодный невидимый чужак, которого доктора зовут Пневмонией, бродил по кварталу и касался ледяными пальцами то одного, то другого. Коснулся он и Джонси. Она лежала на железной кровати и смотрела в маленькое окно на глухую стену соседнего дома.

— У неё один шанс, скажем, из десяти, — сказал доктор Сью в коридоре. — И этот шанс в том, чтобы она сама захотела жить. Если добьётесь, чтобы она хоть раз спросила, какие рукава будут носить этой зимой, обещаю вам один из пяти.

Сью ушла в мастерскую и расплакалась. Потом взяла чертёжную доску и, насвистывая, вошла к Джонси.

Джонси тихо считала — в обратном порядке.

— Двенадцать, — сказала она, немного погодя «одиннадцать», потом «десять» и «девять», а «восемь» и «семь» — почти сразу.

— Что там, милая?

— Листья на плюще. Три дня назад их была почти сотня. Теперь осталось только пять. Когда упадёт последний, уйду и я. Разве доктор тебе не сказал?

— Что за глупости! Какое дело старым листьям до твоего выздоровления? — сказала Сью. — Постарайся уснуть. Мне нужно позвать Бермана, он будет мне позировать.

Старик Берман жил на первом этаже. Ему было за шестьдесят, борода — как у Моисея Микеланджело. Сорок лет он собирался написать шедевр, но так и не начал. Холст двадцать пять лет стоял на мольберте пустым. Берман понемногу зарабатывал, позируя молодым художникам, слишком много пил, смеялся над чужим мягкосердечием и втайне считал себя сторожевым псом двух девушек наверху.

Когда Сью рассказала ему о листьях, он закричал:

— Да разве бывают на свете такие глупцы, чтобы умирать оттого, что с плюща падают листья! Ах, бедная маленькая мисс Джонси! Когда-нибудь я напишу шедевр, и мы все уедем отсюда.

Они поднялись, посмотрели в окно на плющ, потом друг на друга и не сказали ни слова. Шёл холодный дождь пополам со снегом.

Утром Джонси шёпотом приказала:

— Подними штору. Я хочу посмотреть.

После целой ночи ливня и дикого ветра на кирпичной стене всё ещё виднелся один лист. Тёмно-зелёный у черешка, жёлтый по зубчатым краям, он храбро держался на ветке метрах в шести над землёй.

— Это последний, — сказала Джонси. — Я думала, он непременно упадёт ночью. Он упадёт сегодня.

День прошёл, а в сумерках лист всё ещё был виден, один на своём стебельке. Ночь снова принесла северный ветер. Едва рассвело, безжалостная Джонси велела поднять штору.

Лист плюща был на месте.

Она долго лежала и смотрела на него.

— Я была скверной девчонкой, Сьюди, — сказала она наконец. — Что-то удержало там этот последний лист, чтобы показать, как я была неправа. Принеси мне немного бульона. И зеркальце. И обложи меня подушками: я хочу сидеть и смотреть, как ты стряпаешь.

А через час сказала:

— Надеюсь когда-нибудь написать Неаполитанский залив.

Доктор пожал худенькую руку Сью.

— При хорошем уходе вы победите. А мне надо ещё к больному внизу. Берман, кажется, художник. Тоже пневмония. Стар, слаб, надежды нет.

На следующий день Сью села на кровать и обняла Джонси.

— Мне надо тебе кое-что сказать, белый мышонок. Мистер Берман сегодня умер. Он болел всего два дня. Швейцар нашёл его в комнате: башмаки и одежда промокли насквозь и были ледяные. Никто не мог понять, где он был в такую ужасную ночь. Потом нашли фонарь, который ещё горел, лестницу, сдвинутую с места, разбросанные кисти и палитру с зелёной и жёлтой краской. Посмотри в окно, дорогая, на последний лист. Тебя не удивляло, что он ни разу не шелохнулся на ветру? Ах, милая, это и есть шедевр Бермана. Он написал его в ту ночь, когда упал последний лист.`,
        ["**пневмония** — воспаление лёгких, тяжёлая болезнь", "**плющ** — растение, которое вьётся по стенам", "**мольберт** — подставка для холста", "**палитра** — дощечка, на которой художник смешивает краски", "**шедевр** — лучшее произведение мастера"],
        ["Лист «ни разу не шелохнулся». Какие ещё мелкие подсказки готовят развязку?", "Берман не увидел, как восхищаются его шедевром. Состоялся ли он как художник?"],
      ),
    },
    [
      q(
        t("In O. Henry's 'The Last Leaf', what does the doctor think Johnsy needs most?", "Օ. Հենրիի «Վերջին տերևը» պատմվածքում, բժշկի կարծիքով, ամենից շատ ի՞նչ է պետք Ջոնսիին։", "Что, по мнению доктора, нужнее всего Джонси в «Последнем листе» О. Генри?"),
        [t("A warmer climate", "Ավելի տաք կլիմա", "Более тёплый климат"), t("The wish to live", "Ապրելու ցանկությունը", "Желание жить"), t("A new studio", "Նոր արվեստանոց", "Новая студия"), t("A more famous doctor", "Ավելի հայտնի բժիշկ", "Более известный врач")],
        1,
        t("He says her single chance is to want to live.", "Նա ասում է, որ միակ հնարն ապրել ուզենալն է։", "Он говорит, что её единственный шанс — захотеть жить."),
      ),
      q(
        t("Why did the last leaf never move in the wind in O. Henry's story?", "Ինչո՞ւ վերջին տերևը քամուց չէր շարժվում Օ. Հենրիի պատմվածքում։", "Почему последний лист в рассказе О. Генри не шевелился на ветру?"),
        [t("It was frozen to the wall", "Սառել-կպել էր պատին", "Он примёрз к стене"), t("Sue had tied it with thread", "Սյուն թելով կապել էր", "Сью привязала его ниткой"), t("The house shielded it", "Տունը պաշտպանում էր քամուց", "Его закрывал дом"), t("It was painted on the wall", "Այն նկարված էր պատին", "Он был нарисован на стене")],
        3,
        t("Behrman painted it at night, when the real one had fallen.", "Բերմանն այն նկարել էր գիշերը, երբ իսկականն ընկել էր։", "Берман написал его ночью, когда настоящий упал."),
      ),
      q(
        t("Why is the painted leaf in O. Henry's 'The Last Leaf' called Behrman's masterpiece?", "Ինչո՞ւ է նկարված տերևը Բերմանի գլուխգործոց կոչվում Օ. Հենրիի «Վերջին տերևը» պատմվածքում։", "Почему нарисованный лист назван шедевром Бермана в «Последнем листе» О. Генри?"),
        [t("It looked so real and gave so much that it saved a life", "Այն այնքան իրական էր ու այնքան բան տվեց, որ կյանք փրկեց", "Он был так правдив и дал так много, что спас жизнь"), t("It was sold for a great sum", "Այն մեծ գումարով վաճառվեց", "Его продали за большие деньги"), t("It was painted on an expensive canvas", "Այն թանկ կտավի վրա էր նկարված", "Он был написан на дорогом холсте")],
        0,
        t("The empty canvas stayed empty; his one great work was made for another person.", "Կտավը դատարկ մնաց. նրա միակ մեծ գործն ուրիշի համար արվեց։", "Холст остался пустым: единственную большую работу он сделал ради другого."),
      ),
      match(
        t("Match the characters of O. Henry's 'The Last Leaf' with what they do.", "Միացրո՛ւ Օ. Հենրիի «Վերջին տերևը» պատմվածքի հերոսին իր արարքի հետ։", "Соедини героев «Последнего листа» О. Генри с их поступками."),
        [
          [t("Johnsy", "Ջոնսի", "Джонси"), t("counts the falling leaves", "հաշվում է թափվող տերևները", "считает падающие листья")],
          [t("Sue", "Սյու", "Сью"), t("nurses her friend", "խնամում է ընկերուհուն", "ухаживает за подругой")],
          [t("Behrman", "Բերման", "Берман"), t("goes out into the storm with a ladder", "փոթորկին դուրս է գալիս սանդուղքով", "выходит в бурю с лестницей")],
        ],
      ),
    ],
    25,
  ),
  lesson(
    "perils-of-politeness",
    ["The Perils of Politeness — Hakob Paronyan", "Քաղաքավարության վնասները — Հակոբ Պարոնյան", "Вред вежливости — Акоп Паронян"],
    {
      en: ["Recognise satire: serious words about funny things", "Tell real politeness from empty custom"],
      hy: ["Ճանաչել երգիծանքը՝ լուրջ խոսք ծիծաղելի բաների մասին", "Տարբերել իսկական քաղաքավարությունը դատարկ սովորույթից"],
      ru: ["Узнать сатиру: серьёзные слова о смешном", "Отличать настоящую вежливость от пустого обычая"],
    },
    {
      en: en(
        "Hakob Paronyan (1843–1891), the great Armenian satirist, was born in Adrianople (now Edirne) and worked in Constantinople. This is the opening sketch of his book *The Perils of Politeness*, retold and abridged for this app from the Western Armenian.",
        `
There is a tyrant who hides under a beautiful name and sentences us to slavery, even in those things that no law forbids. This tyrant will not even let nature do its work freely upon a human being. This tyrant is Politeness, and those who resist it are called uneducated.

To show how much the poor victims suffer, let us look at a few examples.

A friend of yours is celebrating his name day. After supper you go to his house, and you are warmly received. You sit for an hour, and then your eyes begin to close. Nature says, "Sleep!" Politeness shouts, "Don't you dare!"

Papik Agha tried. He slept a little. At once the master of the house was standing over him.

"Look here!" he called to the servants. "Bring some water for Papik Agha!"

"No, no, I don't want water."

"Why are you sleeping, Papik Agha?"

"It came over me as I sat here. Forgive me."

"So you did not like it with us."

"Heaven forbid!"

"In other people's houses you stay till morning, and in ours you fall asleep at once."

"I ate a great deal tonight, that is the only reason…"

"It is neither this nor that," said the lady of the house. "There is no good amusement here, that is why."

"I beg you, don't say so."

"A cigarette for Papik Agha!" ordered the host.

"Peel an apple for Papik Agha!" ordered the hostess.

"Make him a coffee!"

"Bring him a tea!"

"Get up and walk about a little, so that your sleep runs away!"

"Come and play a game of cards!" shouted somebody from the other side.

"Thank you, please enjoy yourselves…"

"Impossible. You will play."

Papik Agha could not resist. He played for three quarters of an hour, and his sleep came back.

"Don't sleep, Papik Agha."

"I'm not sleeping."

"You are sleeping, Papik Agha."

"I am not!"

"Dance a polka, then it will pass."

"I don't know the polka."

"You will learn!"

They dragged him into the dance by force, while in his mind he lined up, one behind another, all those words that anger dictates to us on such occasions. The dance ended, and his sleep had fled. An hour or two later the guests rose and went home. Papik Agha got into bed: no sleep. He read a little, so that sleep would come: it did not. He tossed until dawn, and fell asleep just when everyone else was waking up and going to work.

That is the work of politeness.

"Then he should not have gone out," you will object. "Let him sit at home."

And is a man freer in his own house? Let us see.

In the evening you come home, put on your night clothes, eat with your family, drink your coffee and stretch out on the sofa.

*Knock, knock, knock.*

"Oh dear! Guests? Say that I am not at home."

"Impossible, they have seen you through the window."

"Then take them upstairs and tell them that Papik Agha is unwell."

Papik Agha believes that the danger has passed. Half an hour later his door opens.

"Papik Agha, are you asleep?" And Monsieur Bol pushes him and shakes him until he wakes up. "They tell me you have a headache."

"Yes. Please go up and don't worry about me. If I sleep a little, it will pass."

"No, sir, sleeping won't cure it. Bring some mustard!"

"I don't want it, my friend."

"You don't understand these things. Bring a lemon! One does not listen to a sick man. Bring rum, quickly!"

"Let it be, my dear, let it be… ouf!"

"Has the pain gone?"

"No."

"Heat some water, we'll put his feet in it! Cool some water, we'll put his head in it!"

"It's gone, Monsieur Bol, it's gone!"

"Of course it's gone. They don't call me Monsieur Bol for nothing. It's lucky I came."

"Thank you."

"And you would have suffered until morning, and then said that Monsieur Bol had not even looked in on you."

So Papik Agha gets dressed and goes up to the guests. They sit exactly as long as is needed to drive his sleep far enough away, and then they leave. And until morning he lies awake, cursing them.

What is this man to do?`,
        ["**tyrant** — a cruel ruler", "**agha** — a respectful form of address to a man, used after his name", "**name day** — a holiday of the saint whose name a person bears", "**polka** — a lively dance", "**satire** — writing that laughs at faults in order to correct them"],
        ["Are the hosts and Monsieur Bol bad people? What exactly is wrong with their kindness?", "Write three lines of dialogue in which Papik Agha is honest and polite at the same time."],
      ),
      hy: hy(
        "Հակոբ Պարոնյանը (1843–1891)՝ հայ մեծ երգիծաբանը, ծնվել է Ադրիանապոլսում (այժմ՝ Էդիրնե) և ստեղծագործել Կոստանդնուպոլսում։ Սա «Քաղաքավարության վնասները» գրքի առաջին պատկերն է՝ արևմտահայերենից պատմված այս հավելվածի համար, կրճատումներով։",
        `
Կա մի բռնավոր, որ գեղեցիկ անվան տակ թաքնված՝ մեզ ստրկության է դատապարտում նույնիսկ այն բաներում, որ ոչ մի օրենք չի արգելում։ Նա չի թողնում, որ բնությունն էլ ազատ գործի մարդու վրա։ Այդ բռնավորը քաղաքավարությունն է, և նրան հակառակվողին անկիրթ են կոչում։

Որ հասկանանք, թե որքան են տանջվում նրա խեղճ զոհերը, մի քանի օրինակ բերենք։

Բարեկամդ անվանակոչության տոն ունի։ Ընթրիքից հետո գնում ես նրա տուն, քեզ սիրալիր ընդունում են։ Մի ժամ նստում ես, և աչքերդ սկսում են փակվել։ Բնությունն ասում է. «Քնի՛ր»։ Քաղաքավարությունը գոռում է. «Չհամարձակվե՛ս»։

Պապիկ աղան փորձեց։ Մի քիչ քնեց։ Անմիջապես տանտերը ցցվեց գլխավերևում։

— Լսե՛ք,— ձայն տվեց նա սպասավորներին,— ջո՛ւր բերեք Պապիկ աղային։

— Չէ՛, չէ՛, ջուր չեմ ուզում։

— Ինչո՞ւ եք քնում, Պապի՛կ աղա։

— Նստած տեղս քունս եկավ, ներեցե՛ք։

— Ուրեմն մեզ մոտ ձեզ դուր չեկավ։

— Քա՛վ լիցի։

— Ուրիշների տանը մինչև լույս նստում եք, իսկ մեր տանն իսկույն քնում եք։

— Այս գիշեր շատ կերա, միայն դրանից է…

— Ո՛չ այս է, ո՛չ այն,— ասաց տանտիրուհին։— Մեր տանը լավ զվարճություն չկա, դրա համար։

— Աղաչում եմ, այդպես մի՛ ասեք։

— Մի սիգարե՛տ Պապիկ աղային,— հրամայեց տանտերը։

— Մի խնձո՛ր մաքրեք Պապիկ աղային,— հրամայեց տանտիրուհին։

— Սո՛ւրճ եփեք։

— Թե՛յ բերեք։

— Վե՛ր կաց, մի քիչ ման արի, որ քունդ փախչի։

— Ե՛կ թուղթ խաղանք, որ չքնես,— գոռաց մեկը մյուս կողմից։

— Շնորհակալ եմ, դուք ձեր քեֆին նայեք…

— Չի՛ լինի, պիտի խաղաս։

Պապիկ աղան չկարողացավ դիմադրել։ Երեք քառորդ ժամ խաղաց, և քունը նորից եկավ։

— Մի՛ քնիր, Պապի՛կ աղա։

— Չեմ քնում։

— Քնում ես, Պապի՛կ աղա։

— Չե՛մ քնում։

— Պո՛լկա պարիր, կանցնի։

— Պոլկա չգիտեմ։

— Կսովորե՛ս։

Բռնի պարի հանեցին Պապիկ աղային, իսկ նա մտքում իրար հետևից շարում էր այն բոլոր խոսքերը, որ բարկությունն է մեզ թելադրում նման դեպքերում։ Պարը վերջացավ, քունը փախավ։ Մի երկու ժամից հյուրերը վեր կացան, տուն գնացին։ Պապիկ աղան պառկեց՝ քուն չկար։ Մի քիչ կարդաց, որ քունը գա՝ չեկավ։ Մինչև լույս շուռումուռ եկավ և քնեց հենց այն ժամին, երբ բոլորն արթնանում ու գործի են գնում։

Ահա քաղաքավարության արդյունքը։

«Թող չգնար, իր տանը նստեր»,— կառարկեք դուք։

Իսկ իր տանը մարդն ավելի ազա՞տ է։ Տեսնենք։

Երեկոյան տուն ես գալիս, գիշերազգեստդ հագնում, ընտանիքիդ հետ ընթրում, սուրճդ խմում ու երկարում ես բազմոցին։

*Թը՛խկ, թը՛խկ, թը՛խկ։*

— Վա՜յ, հյո՞ւր է։ Ասե՛ք՝ տանը չեմ։

— Չի՛ լինի, պատուհանից տեսան։

— Ուրեմն վերև տարեք և ասեք, որ Պապիկ աղան տկար է։

Պապիկ աղան վստահ է, որ փորձանքն անցավ։ Կես ժամ հետո դուռը բացվում է։

— Պապի՛կ աղա, քնա՞ծ ես։

Եվ մոսյո Բոլն այնքան է հրում ու ցնցում նրան, մինչև արթնանում է։

— Ասում են՝ գլուխդ ցավում է։

— Այո՛։ Խնդրում եմ, վերև գնացեք, ինձ համար մի՛ անհանգստացեք։ Մի քիչ քնեմ, կանցնի։

— Չէ՛, պարո՛ն, քնելով չի անցնի։ Մանանե՛խ բերեք։

— Չեմ ուզում, բարեկա՛մ։

— Դու չես հասկանում։ Լիմո՛ն բերեք։ Հիվանդի խոսքը չեն լսում։ Ռո՛մ բերեք, շո՛ւտ։

— Թող մնա, հոգի՛ս, թող մնա… ո՜ւֆ։

— Ցավն անցա՞վ։

— Ո՛չ։

— Ջուր տաքացրե՛ք, ոտքերը մեջը դնենք։ Ջուր սառեցրե՛ք, գլուխը մեջը դնենք։

— Անցա՛վ, մոսյո՛ Բոլ, անցա՛վ։

— Իհարկե կանցնի, ինձ մոսյո Բոլ են ասում։ Լավ է, որ եկա։

— Շնորհակալ եմ։

— Թե չէ մինչև լույս պիտի տանջվեիր ու հետո ասեիր, թե մոսյո Բոլը մոտս չեկավ։

Պապիկ աղան հագնվում է ու բարձրանում հյուրերի մոտ։ Նրանք նստում են ուղիղ այնքան, որքան պետք է, որ նրա քունը բավական հեռու քշեն, և գնում են։ Իսկ նա մինչև առավոտ արթուն պառկած անիծում է նրանց։

Ի՞նչ անի այս մարդը։`,
        ["**բռնավոր** — դաժան տիրակալ", "**աղա** — տղամարդուն ուղղված հարգական դիմելաձև, որ դրվում է անունից հետո", "**սպասավոր** — ծառա", "**քավ լիցի** — երբե՛ք, Աստված չանի", "**երգիծանք** — ստեղծագործություն, որը ծիծաղում է թերությունների վրա, որ ուղղի դրանք"],
        ["Տանտերերն ու մոսյո Բոլը վա՞տ մարդիկ են։ Ի՞նչն է սխալ նրանց բարության մեջ։", "Գրի՛ր երեք տող երկխոսություն, որտեղ Պապիկ աղան և՛ անկեղծ է, և՛ քաղաքավարի։"],
      ),
      ru: ru(
        "Акоп Паронян (1843–1891), великий армянский сатирик, родился в Адрианополе (ныне Эдирне) и работал в Константинополе. Это первая сцена его книги «Вред вежливости», пересказанная для этого приложения с западноармянского, с сокращениями.",
        `
Есть тиран, который скрывается под красивым именем и обрекает нас на рабство даже там, где никакой закон ничего не запрещает. Он и природе не даёт свободно действовать на человека. Этот тиран — вежливость, а тех, кто ей противится, называют невежами.

Чтобы понять, как мучаются бедные жертвы, приведём несколько примеров.

У твоего приятеля именины. После ужина ты идёшь к нему, тебя радушно принимают. Просидев час, ты чувствуешь, что глаза слипаются. Природа говорит: «Спи!» Вежливость кричит: «Не смей!»

Папик-ага попробовал. Он немножко задремал. И сразу над ним вырос хозяин дома.

— Эй! — крикнул он слугам. — Воды Папику-аге!

— Нет-нет, не надо воды.

— Почему вы спите, Папик-ага?

— Сморило, пока сидел. Простите.

— Значит, вам у нас не понравилось.

— Боже упаси!

— У других вы сидите до утра, а у нас тут же засыпаете.

— Я сегодня много съел, только поэтому…

— Дело не в этом, — сказала хозяйка. — Просто у нас нет хороших развлечений.

— Умоляю, не говорите так.

— Папиросу Папику-аге! — распорядился хозяин.

— Очистите яблоко Папику-аге! — распорядилась хозяйка.

— Сварите кофе!

— Принесите чаю!

— Встань, походи немного, чтобы сон убежал!

— Иди сыграем в карты, чтобы не спал! — крикнул кто-то с другого конца.

— Спасибо, развлекайтесь без меня…

— Невозможно! Сыграешь!

Папик-ага не смог устоять. Он играл три четверти часа, и сон вернулся.

— Не спи, Папик-ага.

— Я не сплю.

— Спишь, Папик-ага.

— Не сплю!

— Станцуй польку, пройдёт.

— Я не умею польку.

— Научишься!

Его силой вытащили танцевать, а он мысленно выстраивал в ряд все те слова, которые диктует нам гнев в подобных случаях. Танец кончился, сон убежал. Через час-другой гости поднялись и разошлись. Папик-ага лёг в постель — сна нет. Почитал, чтобы пришёл сон, — не пришёл. До рассвета он ворочался и заснул как раз тогда, когда все просыпаются и идут на работу.

Вот плоды вежливости.

«Не ходил бы, — возразите вы, — сидел бы дома».

А разве у себя дома человек свободнее? Посмотрим.

Вечером ты возвращаешься, надеваешь ночное платье, ужинаешь с семьёй, пьёшь кофе и растягиваешься на диване.

*Тук, тук, тук.*

— Ой, неужели гости? Скажите, что меня нет.

— Нельзя, они видели тебя в окно.

— Тогда ведите их наверх и скажите, что Папику-аге нездоровится.

Папик-ага уверен, что беда миновала. Через полчаса дверь открывается.

— Папик-ага, спишь?

И мосье Бол толкает и трясёт его, пока тот не просыпается.

— Говорят, у тебя болит голова.

— Да. Идите, пожалуйста, наверх, не беспокойтесь. Посплю немного — и пройдёт.

— Нет, сударь, от сна не пройдёт. Принесите горчицу!

— Не хочу, друг мой.

— Ты не понимаешь. Лимон несите! Больного не слушают. Рому, скорее!

— Да оставьте, голубчик, оставьте… уф!

— Прошла боль?

— Нет.

— Нагрейте воды, опустим туда ноги! Остудите воды, опустим туда голову!

— Прошла, мосье Бол, прошла!

— Ещё бы не прошла, недаром меня зовут мосье Бол. Хорошо, что я пришёл.

— Спасибо.

— А то мучился бы до утра и потом говорил, что мосье Бол к тебе даже не заглянул.

Папик-ага одевается и поднимается к гостям. Они сидят ровно столько, сколько нужно, чтобы прогнать его сон достаточно далеко, и уходят. А он до утра лежит без сна и проклинает их.

Что же делать этому человеку?`,
        ["**тиран** — жестокий правитель", "**ага** — уважительное обращение к мужчине, ставится после имени", "**именины** — праздник святого, чьё имя носит человек", "**невежа** — грубый, невоспитанный человек", "**сатира** — произведение, которое высмеивает недостатки, чтобы их исправить"],
        ["Хозяева и мосье Бол — плохие люди? Что именно не так в их доброте?", "Напиши три реплики, в которых Папик-ага одновременно честен и вежлив."],
      ),
    },
    [
      q(
        t("Whom does Paronyan call a tyrant in 'The Perils of Politeness'?", "Ո՞ւմ է Պարոնյանը բռնավոր կոչում «Քաղաքավարության վնասները» գործում։", "Кого Паронян называет тираном во «Вреде вежливости»?"),
        [t("The host of the party", "Տոնի տանտիրոջը", "Хозяина праздника"), t("The sultan", "Սուլթանին", "Султана"), t("Politeness itself", "Հենց քաղաքավարությանը", "Саму вежливость"), t("Monsieur Bol", "Մոսյո Բոլին", "Мосье Бола")],
        2,
        t("The joke is that a pleasant word turns out to be a cruel ruler.", "Կատակն այն է, որ հաճելի բառը դաժան տիրակալ է դառնում։", "Шутка в том, что приятное слово оказывается жестоким властителем."),
      ),
      q(
        t("In Paronyan's 'The Perils of Politeness', why does Papik Agha say that his headache is gone?", "Պարոնյանի «Քաղաքավարության վնասները» գործում ինչո՞ւ է Պապիկ աղան ասում, թե գլխացավն անցավ։", "Почему во «Вреде вежливости» Пароняна Папик-ага говорит, что голова прошла?"),
        [t("To stop Monsieur Bol's treatment", "Որ մոսյո Բոլի բուժումը դադարի", "Чтобы прекратить лечение мосье Бола"), t("Because the lemon helped", "Որովհետև լիմոնն օգնեց", "Потому что помог лимон"), t("Because he wants to dance", "Որովհետև ուզում է պարել", "Потому что хочет танцевать")],
        0,
        t("There was no headache; the 'help' had become worse than any illness.", "Գլխացավ չկար էլ. «օգնությունը» հիվանդությունից վատ էր դարձել։", "Голова и не болела, а «помощь» стала хуже болезни."),
      ),
      q(
        t("What does Paronyan really laugh at in 'The Perils of Politeness'?", "Իրականում ինչի՞ վրա է ծիծաղում Պարոնյանը «Քաղաքավարության վնասները» գործում։", "Над чем на самом деле смеётся Паронян во «Вреде вежливости»?"),
        [t("At people who go to bed early", "Շուտ քնող մարդկանց վրա", "Над теми, кто рано ложится"), t("At care that does not listen to the other person", "Այն հոգատարության վրա, որը չի լսում դիմացինին", "Над заботой, которая не слышит другого человека"), t("At doctors and medicine", "Բժիշկների և դեղերի վրա", "Над врачами и лекарствами"), t("At people who cannot dance", "Պարել չիմացողների վրա", "Над теми, кто не умеет танцевать")],
        1,
        t("Everyone fusses over Papik Agha, but no one hears what he asks for: rest.", "Բոլորը հոգում են Պապիկ աղայի համար, բայց ոչ ոք չի լսում նրա ուզածը՝ հանգիստը։", "Все хлопочут о Папике-аге, но никто не слышит, чего он просит: покоя."),
      ),
      order(
        t("Put Papik Agha's evening at the party in order (Paronyan, 'The Perils of Politeness').", "Դասավորի՛ր Պապիկ աղայի երեկոն հյուրասիրությանը (Պարոնյան, «Քաղաքավարության վնասները»)։", "Расставь по порядку вечер Папика-аги в гостях (Паронян, «Вред вежливости»)."),
        [t("He dozes off", "Նա ննջում է", "Он задрёмывает"), t("He is made to play cards", "Նրան ստիպում են թուղթ խաղալ", "Его заставляют играть в карты"), t("He is dragged into a dance", "Նրան պարի են հանում", "Его вытаскивают танцевать"), t("He tosses in bed until dawn", "Մինչև լույս շուռումուռ է գալիս անկողնում", "Он до рассвета ворочается в постели")],
      ),
    ],
    20,
  ),
];
