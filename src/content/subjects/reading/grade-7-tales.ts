import { lesson, match, order, q, t } from "../../types";
import { en, hy, ru } from "./page";

export const tales = [
  lesson(
    "ara-and-shamiram",
    ["Ara the Beautiful and Shamiram — Movses Khorenatsi", "Արա Գեղեցիկ և Շամիրամ — Մովսես Խորենացի", "Ара Прекрасный и Шамирам — Мовсес Хоренаци"],
    {
      en: ["Follow the choices of Ara and Shamiram and their price", "See how a historian explains a legend"],
      hy: ["Հետևել Արայի և Շամիրամի ընտրություններին և դրանց գնին", "Տեսնել, թե ինչպես է պատմիչը բացատրում ավանդությունը"],
      ru: ["Проследить за выбором Ары и Шамирам и его ценой", "Увидеть, как историк объясняет легенду"],
    },
    {
      en: en(
        "Movses Khorenatsi, whom Armenians call the Father of History, wrote down this old legend in Book One of his *History of the Armenians*. Tradition places him in the fifth century. Retold for this app.",
        `
In the days when Assyria ruled half the world, a young king named Ara governed the Armenian land. People said there was no one so handsome from sea to sea, and travellers carried the news as far as Nineveh, to the palace of Queen Shamiram.

While her husband Ninos was near, the queen kept silent. When he was gone, she no longer hid anything. Her messengers rode north with gold, silver and precious cloth.

"Our queen asks you to come to Nineveh," they told Ara. "Marry her and reign over everything she reigns over. Or stay a while as her guest, and return home with great gifts, in peace."

Ara listened to the end. He had a wife, Nvard, and he had a country.

"Take the gifts back," he said.

The messengers went and came again, and again they carried back the same answer. Then the queen's love turned into anger. She did not wait for a fourth reply. She gathered her army and hurried to the land of Ara, not so much to destroy him as to take him alive.

The two armies met on the plain that would later bear his name, the plain of Ararat.

"Do not touch Ara!" Shamiram ordered her commanders. "Whatever happens, he must live."

But a battle does not obey even a queen. In the dust and the noise nobody could tell a king from a soldier, for Ara was fighting in the ranks among his men. When evening came, the Armenian line was broken, and those sent to search the field found the king among the fallen.

Shamiram had won, and she had lost the only thing she came for. She ordered the body to be carried to an upper room of the palace. Meanwhile the Armenians, burning with grief, were gathering to fight again.

"Tell them," said the queen, "that I have commanded my gods to lick his wounds, and he will come to life."

For people believed in the Aralez, spirits who came down to a hero killed in battle and licked his wounds until he breathed again. So everyone waited. The queen waited too, and perhaps, in those first hours, she herself believed.

Days went by. No spirit came down. At last she had the body buried in secret. Then she took one of her favourites, a man who resembled Ara, dressed him in the king's clothes and let him be seen only from far away.

"The gods have licked Ara and brought him back!" her criers announced. "They have fulfilled our wish. From now on let us honour them even more!"

She put up a new statue to those gods and offered them sacrifices. The rumour ran through the land from village to village. People wanted so much to believe it that they put down their weapons. And so the war ended, not with a victory or a peace treaty but with a story.

Khorenatsi himself does not believe in the miracle. He tells us plainly how the rumour was made. Yet the people went on telling the tale their own way: somewhere on a height the Aralez still bend over Ara, and one day he will open his eyes.

As for Shamiram, the historian says, she loved the land she had conquered, and beside the salt lake she built a city with stone walls and a great canal. That city was Van.`,
        ["**Nineveh** — a great city of ancient Assyria", "**ranks** — lines of soldiers", "**Aralez** — spirits of old Armenian belief who revive fallen heroes by licking their wounds", "**crier** — a person who announces news aloud in public"],
        ["Shamiram wins the battle. Does she win what she wanted? Explain.", "Why do you think people kept the version with the miracle, although the historian had explained the trick?"],
      ),
      hy: hy(
        "Այս հին ավանդությունը գրի է առել Մովսես Խորենացին՝ պատմահայրը, «Հայոց պատմության» առաջին գրքում։ Ավանդաբար նրան համարում են 5-րդ դարի հեղինակ։ Պատմված է այս հավելվածի համար։",
        `
Այն օրերին, երբ Ասորեստանն իշխում էր աշխարհի կեսին, Հայոց երկիրը կառավարում էր մի երիտասարդ թագավոր՝ Արան։ Ասում էին, թե ծովից ծով նրա պես գեղեցիկ մարդ չկա, և ճամփորդներն այդ լուրը հասցրին մինչև Նինվե՝ Շամիրամ թագուհու պալատը։

Քանի դեռ ամուսինը՝ Նինոսը, մոտ էր, թագուհին լռում էր։ Երբ նա այլևս չկար, Շամիրամը ոչինչ չթաքցրեց։ Պատգամավորները ոսկով, արծաթով ու թանկագին կտորներով հյուսիս շտապեցին։

— Մեր թագուհին կանչում է քեզ Նինվե,— ասացին նրանք Արային։— Ամուսնացի՛ր նրա հետ և թագավորի՛ր այն ամենի վրա, ինչի վրա ինքն է թագավորում։ Կամ գոնե հյո՛ւր եղիր և մեծամեծ պարգևներով, խաղաղությամբ տուն դարձիր։

Արան լսեց մինչև վերջ։ Նա կին ուներ՝ Նվարդը, և երկիր ուներ։

— Պարգևները հե՛տ տարեք,— ասաց նա։

Պատգամավորները գնացին, նորից եկան և նորից նույն պատասխանը տարան։ Այդ ժամանակ թագուհու սերը զայրույթ դարձավ։ Այլևս պատասխանի չսպասեց. զորք հավաքեց ու շտապեց Արայի երկիրը, ոչ այնքան նրան կործանելու, որքան կենդանի ձեռք գցելու համար։

Երկու զորքերը հանդիպեցին այն դաշտում, որը հետո նրա անունով պիտի կոչվեր՝ Այրարատյան դաշտում։

— Արային ձեռք չտա՛ք,— հրամայեց Շամիրամն իր զորավարներին։— Ինչ էլ լինի, նա պիտի ապրի։

Բայց ճակատամարտը թագուհու էլ չի հնազանդվում։ Փոշու և աղմուկի մեջ ոչ ոք չէր կարող թագավորին զինվորից տարբերել, որովհետև Արան կռվում էր շարքում, իր մարդկանց կողքին։ Երեկոյան հայոց շարքերը ջարդված էին, և դաշտը զննողները թագավորին գտան ընկածների մեջ։

Շամիրամը հաղթել էր և կորցրել միակ բանը, որի համար եկել էր։ Նա հրամայեց մարմինը տանել պալատի վերնատունը։ Իսկ հայերը, վշտից այրվելով, պատրաստվում էին նորից կռվելու։

— Ասե՛ք նրանց,— պատվիրեց թագուհին,— որ ես հրամայել եմ իմ աստվածներին լիզել նրա վերքերը, և նա կկենդանանա։

Մարդիկ հավատում էին արալեզներին՝ ոգիների, որոնք իջնում էին կռվում ընկած քաջի մոտ և լիզում նրա վերքերը, մինչև նա նորից շունչ առներ։ Եվ բոլորը սպասեցին։ Սպասեց նաև թագուհին, և գուցե այդ առաջին ժամերին ինքն էլ էր հավատում։

Օրեր անցան։ Ոչ մի ոգի չիջավ։ Վերջապես Շամիրամը մարմինը գաղտնի թաղել տվեց։ Հետո գտավ իր սիրելիներից մեկին, որ նման էր Արային, հագցրեց նրան թագավորի զգեստները և թույլ տվեց, որ մարդիկ նրան միայն հեռվից տեսնեն։

— Աստվածները լիզեցին Արային ու կենդանացրին,— հայտարարեցին նրա մունետիկները։— Նրանք կատարեցին մեր փափագը։ Այսուհետև ավելի՛ մեծարենք նրանց։

Նա նոր արձան կանգնեցրեց այդ աստվածներին և զոհեր մատուցեց։ Լուրը գյուղից գյուղ վազեց։ Մարդիկ այնքան էին ուզում հավատալ, որ ցած դրեցին զենքերը։ Այդպես պատերազմն ավարտվեց ոչ թե հաղթանակով կամ դաշնագրով, այլ մի պատմությամբ։

Ինքը՝ Խորենացին, հրաշքին չի հավատում և պարզ ասում է, թե ինչպես հորինվեց լուրը։ Բայց ժողովուրդը շարունակեց պատմել իր ձևով. ինչ-որ տեղ, բարձունքի վրա, արալեզները դեռ կռացած են Արայի վրա, և մի օր նա կբացի աչքերը։

Իսկ Շամիրամը, ասում է պատմիչը, սիրեց նվաճած երկիրը և աղի լճի ափին կառուցեց քարե պարիսպներով ու մեծ ջրանցքով մի քաղաք։ Այդ քաղաքը Վանն էր։`,
        ["**Նինվե** — հին Ասորեստանի մեծ քաղաքներից", "**վերնատուն** — շենքի վերին հարկի սենյակ", "**արալեզ** — հայոց հին հավատալիքներում ոգի, որը վերքերը լիզելով կենդանացնում է ընկած քաջին", "**մունետիկ** — մարդ, որը հրապարակում բարձրաձայն լուրեր է հայտնում"],
        ["Շամիրամը հաղթում է ճակատամարտում։ Իսկ ստանո՞ւմ է այն, ինչ ուզում էր։ Բացատրի՛ր։", "Ինչո՞ւ է ժողովուրդը պահպանել հրաշքով տարբերակը, թեև պատմիչը բացատրել էր խորամանկությունը։"],
      ),
      ru: ru(
        "Эту древнюю легенду записал в первой книге «Истории Армении» Мовсес Хоренаци, которого армяне называют отцом истории. По традиции его относят к V веку. В пересказе для этого приложения.",
        `
В те дни, когда Ассирия владела половиной мира, армянской землёй правил молодой царь по имени Ара. Говорили, что от моря до моря нет человека красивее, и путники донесли эту весть до самой Ниневии, до дворца царицы Шамирам.

Пока её муж Нинос был рядом, царица молчала. Когда его не стало, она уже ничего не скрывала. Послы с золотом, серебром и дорогими тканями поскакали на север.

— Наша царица зовёт тебя в Ниневию, — сказали они Аре. — Женись на ней и царствуй над всем, над чем царствует она. Или хотя бы погости и вернись домой с миром и богатыми дарами.

Ара дослушал до конца. У него была жена, Нвард, и у него была страна.

— Увезите дары обратно, — сказал он.

Послы уехали, приехали снова и снова увезли тот же ответ. Тогда любовь царицы превратилась в гнев. Больше она ответа не ждала: собрала войско и поспешила в страну Ары — не столько погубить его, сколько захватить живым.

Два войска встретились на равнине, которую потом назовут его именем, — на Айраратской равнине.

— Ару не трогать! — приказала Шамирам полководцам. — Что бы ни случилось, он должен жить.

Но битва не слушается даже царицы. В пыли и грохоте никто не мог отличить царя от воина: Ара сражался в строю, среди своих. К вечеру армянские ряды были разбиты, и те, кого послали осмотреть поле, нашли царя среди павших.

Шамирам победила — и потеряла то единственное, ради чего пришла. Она велела отнести тело в верхние покои дворца. А армяне, сгорая от горя, уже собирались на новый бой.

— Скажите им, — распорядилась царица, — что я приказала своим богам зализать его раны, и он оживёт.

Люди верили в аралезов — духов, которые спускаются к павшему в бою храбрецу и лижут его раны, пока он не вздохнёт. И все стали ждать. Ждала и царица, и, может быть, в те первые часы она верила сама.

Шли дни. Никто не спустился. Наконец Шамирам велела тайно похоронить тело. Потом нашла среди своих приближённых человека, похожего на Ару, одела его в царские одежды и позволила людям видеть его только издали.

— Боги зализали раны Ары и оживили его! — объявили глашатаи. — Они исполнили наше желание. Будем же чтить их ещё больше!

Она поставила этим богам новую статую и принесла жертвы. Слух побежал от села к селу. Людям так хотелось верить, что они сложили оружие. Так война закончилась не победой и не договором, а рассказом.

Сам Хоренаци в чудо не верит и прямо говорит, как был пущен слух. Но народ продолжал рассказывать по-своему: где-то на вершине аралезы всё ещё склоняются над Арой, и однажды он откроет глаза.

А Шамирам, пишет историк, полюбила завоёванную землю и на берегу солёного озера построила город с каменными стенами и большим каналом. Это был Ван.`,
        ["**Ниневия** — один из главных городов древней Ассирии", "**покои** — комнаты во дворце", "**аралезы** — в древних армянских верованиях духи, которые оживляют павших героев, зализывая их раны", "**глашатай** — тот, кто громко объявляет новости на площади"],
        ["Шамирам выигрывает битву. А получает ли она то, чего хотела? Объясни.", "Почему народ сохранил вариант с чудом, хотя историк раскрыл хитрость?"],
      ),
    },
    [
      q(
        t("In Khorenatsi's legend, why does Ara refuse Shamiram's offer?", "Խորենացու ավանդության մեջ ինչո՞ւ է Արան մերժում Շամիրամի առաջարկը։", "Почему в легенде Хоренаци Ара отвергает предложение Шамирам?"),
        [t("The gifts seem too small to him", "Պարգևները նրան քիչ են թվում", "Дары кажутся ему слишком скромными"), t("He is loyal to his wife and his country", "Նա հավատարիմ է իր կնոջն ու երկրին", "Он верен своей жене и своей стране"), t("He is afraid of the long journey", "Նա վախենում է երկար ճանապարհից", "Он боится долгой дороги"), t("He plans to conquer Nineveh", "Նա ծրագրում է գրավել Նինվեն", "Он задумал захватить Ниневию")],
        1,
        t("Power and riches do not outweigh his bond with Nvard and his land.", "Իշխանությունն ու հարստությունը նրա համար Նվարդից և հայրենիքից վեր չեն։", "Власть и богатство не перевешивают для него Нвард и родную землю."),
      ),
      q(
        t("Why can Shamiram's victory over Ara the Beautiful be called a defeat?", "Ինչո՞ւ կարելի է Շամիրամի հաղթանակն Արա Գեղեցիկի դեմ պարտություն համարել։", "Почему победу Шамирам над Арой Прекрасным можно назвать поражением?"),
        [t("Her army runs away", "Նրա զորքը փախչում է", "Её войско бежит"), t("She has to leave Armenia at once", "Նա ստիպված է անմիջապես հեռանալ Հայաստանից", "Ей приходится сразу покинуть Армению"), t("The man she wanted alive is killed", "Սպանվում է այն մարդը, որին նա ուզում էր կենդանի տեսնել", "Погибает тот, кого она хотела получить живым")],
        2,
        t("She came for Ara himself, and the battle she started took him away.", "Նա եկել էր հենց Արայի համար, իսկ իր իսկ սկսած կռիվը խլեց նրան։", "Она пришла ради самого Ары, а начатая ею битва его отняла."),
      ),
      q(
        t("In the legend of Ara and Shamiram, what is the purpose of the man dressed in Ara's clothes?", "Արայի և Շամիրամի ավանդության մեջ ինչի՞ համար է պետք Արայի զգեստներով մարդը։", "Зачем в легенде об Аре и Шамирам нужен человек в одежде Ары?"),
        [t("To make people believe that Ara lives and stop the war", "Որ մարդիկ հավատան, թե Արան ողջ է, և կռիվը դադարի", "Чтобы люди поверили, что Ара жив, и война прекратилась"), t("To rule Assyria in Shamiram's place", "Որ Շամիրամի փոխարեն կառավարի Ասորեստանը", "Чтобы править Ассирией вместо Шамирам"), t("To lead the Armenians into a new battle", "Որ հայերին նոր ճակատամարտի տանի", "Чтобы повести армян в новый бой")],
        0,
        t("Seen only from afar, the double turns a rumour into 'proof'.", "Հեռվից երևացող նմանակը լուրը «ապացույց» է դարձնում։", "Двойник, которого видно лишь издали, превращает слух в «доказательство»."),
      ),
      order(
        t("Put the events of the legend of Ara and Shamiram in order.", "Դասավորի՛ր Արայի և Շամիրամի ավանդության դեպքերը հերթով։", "Расставь события легенды об Аре и Шамирам по порядку."),
        [t("The messengers bring gifts", "Պատգամավորները պարգևներ են բերում", "Послы привозят дары"), t("Ara falls in battle", "Արան ընկնում է մարտում", "Ара погибает в бою"), t("People wait for the Aralez", "Մարդիկ սպասում են արալեզներին", "Люди ждут аралезов"), t("A rumour of Ara's return is spread", "Տարածվում է Արայի կենդանանալու լուրը", "Расходится слух о возвращении Ары")],
      ),
    ],
    20,
  ),
  lesson(
    "daedalus-and-icarus",
    ["Daedalus and Icarus — Ovid", "Դեդալոս և Իկարոս — Օվիդիուս", "Дедал и Икар — Овидий"],
    {
      en: ["Understand the advice of Daedalus and why it is forgotten", "Discuss freedom, skill and measure"],
      hy: ["Հասկանալ Դեդալոսի խորհուրդը և թե ինչու այն մոռացվեց", "Քննարկել ազատությունը, վարպետությունն ու չափի զգացումը"],
      ru: ["Понять совет Дедала и почему он был забыт", "Поговорить о свободе, мастерстве и чувстве меры"],
    },
    {
      en: en(
        "The Roman poet Ovid (43 BC – about AD 17) told this Greek myth in verse in Book Eight of his *Metamorphoses*. Retold in prose for this app.",
        `
Daedalus could make anything. For Minos, king of Crete, he had built the Labyrinth, a house of so many turnings that its own builder could hardly find the door. But the king did not like to part with such a craftsman. Years went by, and Daedalus and his young son Icarus were still on the island, and the sea stood round them like a wall.

"Minos may close the land and the water," said the master one day, looking up. "The sky he has not closed. We shall go that way."

And he turned his mind to an art nobody had known before. He laid feathers in a row, the shortest first, each a little longer than the last, as in a shepherd's pipe of unequal reeds. He tied them in the middle with thread, fixed them at the base with wax, and bent them slightly, so that they looked like the wings of a real bird.

Icarus stood beside him. Laughing, he chased the feathers that the wind carried off, or pressed the yellow wax with his thumb, and got in the way of the wonderful work. He did not know that he was playing with his own danger.

When the last feather was in place, the father hung between his two wings, beat the air and stayed there. Then he fastened the smaller pair to his son's shoulders.

"Listen to me, Icarus. Keep to the middle way. If you go too low, the water will make the feathers heavy. If you go too high, the sun will burn them. Fly between the two. Do not look at the stars to steer by. Where I go, you follow."

While he spoke and tied the straps, the old man's cheeks grew wet and his hands trembled. He kissed his son; he could not know that it was for the last time. Then he rose and flew ahead, looking back like a bird that has led its young from a high nest into the soft air.

Down below, a man fishing with a long rod, a shepherd leaning on his staff, a ploughman at his plough raised their heads and stood still. Those who could cross the sky, they thought, must be gods.

Already the island of Samos lay on the left, and Delos and Paros were behind them. The wind sang in the feathers. And the boy began to enjoy it. At first he rose only a little, just to feel how the wings obeyed. Then a little more. The fear was gone, the figure of his father grew small beneath him, and above there was so much light! He forgot to follow. Something drew him to the open sky, and he climbed.

The sun came near. The wax, which smelled so sweet, grew soft, and then it ran. Icarus beat his bare arms, but there was nothing left to hold the air.

"Father!" he cried, and the blue water closed over the word.

"Icarus!" called the father, who was no longer a father. "Icarus, where are you? Where shall I look for you?"

Then he saw the feathers on the waves.

He cursed his own skill. He found his son and buried him on the nearest island; and that land has been called Icaria ever since, and the sea around it the Icarian Sea.`,
        ["**Labyrinth** — a building or path with confusing turns", "**craftsman** — a person skilled at making things by hand", "**to steer** — to control the direction of movement", "**to curse** — here: to speak of something with anger and regret"],
        ["Who is responsible for what happened: the father, the son, the king, or nobody? Give reasons.", "Why does Ovid let us see the fisherman, the shepherd and the ploughman?"],
      ),
      hy: hy(
        "Հռոմեացի բանաստեղծ Օվիդիուսը (մ․թ․ա․ 43 – մ․թ․ մոտ 17) հունական այս առասպելը չափածո պատմել է «Կերպարանափոխություններ» պոեմի ութերորդ գրքում։ Արձակ պատմված է այս հավելվածի համար։",
        `
Դեդալոսը կարող էր ամեն ինչ պատրաստել։ Կրետեի թագավոր Մինոսի համար նա կառուցել էր Լաբիրինթոսը՝ այնքան ոլորաններով մի շինություն, որ ինքը՝ կառուցողն էլ, հազիվ էր դուռը գտնում։ Բայց թագավորը չէր ուզում բաժանվել այդպիսի վարպետից։ Տարիներն անցնում էին, իսկ Դեդալոսն ու իր պատանի որդին՝ Իկարոսը, դեռ կղզում էին, և ծովը պատի պես շրջապատել էր նրանց։

— Մինոսը կարող է փակել ցամաքն ու ջուրը,— մի օր ասաց վարպետը՝ վեր նայելով։— Երկինքը նա չի փակել։ Մենք այդ ճանապարհով կգնանք։

Եվ նա ձեռնամուխ եղավ մի արվեստի, որ մինչ այդ ոչ ոք չգիտեր։ Փետուրները շարեց ամենակարճից սկսած, ամեն մեկը նախորդից մի փոքր երկար, ինչպես հովվական սրնգի անհավասար եղեգներն են։ Մեջտեղից թելով կապեց, հիմքում մոմով ամրացրեց և թեթևակի ծռեց, որ իսկական թռչնի թևերի նմանվեն։

Իկարոսը կանգնած էր կողքին։ Ծիծաղելով վազում էր քամու տարած փետուրների հետևից կամ բութ մատով սեղմում էր դեղին մոմը և խանգարում հրաշալի գործին։ Նա չգիտեր, որ խաղում է իր իսկ վտանգի հետ։

Երբ վերջին փետուրն իր տեղն ընկավ, հայրը կախվեց երկու թևերի միջև, թափահարեց դրանք և մնաց օդում։ Հետո փոքր զույգը կապեց որդու ուսերին։

— Լսի՛ր ինձ, Իկարո՛ս։ Միջին ճանապարհո՛վ գնա։ Եթե շատ ցածրանաս, ջուրը կծանրացնի փետուրները։ Եթե շատ բարձրանաս, արևը կայրի դրանք։ Երկուսի արանքո՛վ թռիր։ Աստղերով ճանապարհ մի՛ փնտրիր։ Ուր ես գնամ, դու իմ հետևից արի։

Մինչ նա խոսում ու կապում էր փոկերը, ծերունու այտերը թրջվեցին, և ձեռքերը դողացին։ Նա համբուրեց որդուն՝ չիմանալով, որ դա վերջին անգամն է։ Հետո բարձրացավ ու թռավ առջևից՝ անընդհատ հետ նայելով, ինչպես թռչունը, որ ձագին բարձր բնից առաջին անգամ փափուկ օդ է հանել։

Ներքևում երկար կարթով ձկնորսը, ցուպին հենված հովիվը, գութանի մոտ կանգնած հողագործը բարձրացրին գլուխներն ու քարացան։ Երկնքով անցնողները, մտածեցին նրանք, աստվածներ կլինեն։

Արդեն ձախ կողմում Սամոս կղզին էր, իսկ Դելոսն ու Պարոսը հետևում էին մնացել։ Քամին երգում էր փետուրների մեջ։ Եվ տղան սկսեց հաճույք ստանալ։ Սկզբում մի փոքր բարձրացավ, միայն զգալու համար, թե թևերն ինչպես են հնազանդվում։ Հետո՝ մի փոքր էլ։ Վախն անցավ, հոր կերպարանքը ներքևում փոքրացավ, իսկ վերևում այնքա՜ն լույս կար։ Նա մոռացավ հետևել հորը։ Բաց երկինքը քաշում էր նրան, և նա վեր ելավ։

Արևը մոտեցավ։ Անուշահոտ մոմը փափկեց, հետո հոսեց։ Իկարոսը թափահարեց մերկ թևերը, բայց օդը բռնող ոչինչ այլևս չկար։

— Հա՜յր,— գոչեց նա, և կապույտ ջուրը փակվեց այդ բառի վրա։

— Իկարո՜ս,— կանչում էր հայրը, որ այլևս հայր չէր։— Իկարո՛ս, որտե՞ղ ես։ Որտե՞ղ փնտրեմ քեզ։

Հետո նա ալիքների վրա տեսավ փետուրները։

Նա անիծեց իր վարպետությունը։ Գտավ որդուն և թաղեց մոտակա կղզում։ Այդ ժամանակից կղզին Իկարիա է կոչվում, իսկ շուրջը եղած ծովը՝ Իկարյան ծով։`,
        ["**լաբիրինթոս** — խճճված անցումներով շինություն կամ ճանապարհ", "**ցուպ** — հովվի երկար գավազան", "**փոկ** — կաշվե նեղ կապ", "**ձեռնամուխ լինել** — սկսել մի գործ"],
        ["Ո՞վ է պատասխանատու կատարվածի համար՝ հա՞յրը, որդի՞ն, թագավո՞րը, թե՞ ոչ ոք։ Հիմնավորի՛ր։", "Ինչո՞ւ է Օվիդիուսը մեզ ցույց տալիս ձկնորսին, հովվին և հողագործին։"],
      ),
      ru: ru(
        "Римский поэт Овидий (43 г. до н. э. – около 17 г. н. э.) рассказал этот греческий миф стихами в восьмой книге «Метаморфоз». В прозаическом пересказе для этого приложения.",
        `
Дедал умел сделать всё. Для Миноса, царя Крита, он построил Лабиринт — дом с таким множеством поворотов, что сам строитель едва находил выход. Но царь не желал расставаться с таким мастером. Шли годы, а Дедал и его юный сын Икар всё ещё жили на острове, и море стояло вокруг них, как стена.

— Минос может закрыть землю и воду, — сказал однажды мастер, глядя вверх. — Небо он не закрыл. Этим путём мы и уйдём.

И он взялся за искусство, которого до него никто не знал. Он разложил перья в ряд, начиная с самых коротких, каждое чуть длиннее соседнего, как трубочки в пастушьей свирели. Посередине связал их нитью, у основания скрепил воском и слегка изогнул, чтобы вышло похоже на крылья настоящей птицы.

Икар стоял рядом. Смеясь, он ловил перья, которые уносил ветер, или мял большим пальцем жёлтый воск и мешал удивительной работе. Он не знал, что играет с собственной бедой.

Когда последнее перо легло на место, отец повис между двумя крыльями, взмахнул ими и остался в воздухе. Потом привязал пару поменьше к плечам сына.

— Слушай меня, Икар. Держись середины. Спустишься слишком низко — вода отяжелит перья. Поднимешься слишком высоко — их сожжёт солнце. Лети между ними. Не ищи дорогу по звёздам. Куда я, туда и ты.

Пока он говорил и затягивал ремни, щёки старика стали мокрыми, а руки задрожали. Он поцеловал сына, не зная, что это в последний раз. Потом взлетел и полетел впереди, то и дело оглядываясь, как птица, которая впервые вывела птенца из высокого гнезда.

Внизу рыбак с длинной удочкой, пастух, опиравшийся на посох, пахарь у плуга подняли головы и застыли. Те, кто может идти по небу, подумали они, наверное, боги.

Уже остался слева остров Самос, а Делос и Парос были позади. Ветер пел в перьях. И мальчику понравилось. Сначала он поднялся совсем немного, только чтобы почувствовать, как слушаются крылья. Потом ещё чуть-чуть. Страх прошёл, фигура отца внизу стала маленькой, а наверху было столько света! Он забыл, что надо лететь следом. Открытое небо тянуло его, и он поднимался всё выше.

Солнце приблизилось. Душистый воск размяк, потом потёк. Икар взмахнул голыми руками, но удержать воздух было уже нечем.

— Отец! — крикнул он, и синяя вода сомкнулась над этим словом.

— Икар! — звал отец, который уже не был отцом. — Икар, где ты? Где мне искать тебя?

И тут он увидел на волнах перья.

Он проклял своё мастерство. Он нашёл сына и похоронил его на ближнем острове. С тех пор эта земля зовётся Икарией, а море вокруг неё — Икарийским.`,
        ["**лабиринт** — строение или дорога с запутанными ходами", "**свирель** — пастуший музыкальный инструмент из трубочек", "**посох** — длинная палка, на которую опираются при ходьбе", "**отяжелить** — сделать тяжёлым"],
        ["Кто отвечает за случившееся: отец, сын, царь или никто? Обоснуй.", "Зачем Овидий показывает нам рыбака, пастуха и пахаря?"],
      ),
    },
    [
      q(
        t("In Ovid's tale of Daedalus and Icarus, what does the father's advice to 'keep to the middle way' mean?", "Օվիդիուսի «Դեդալոս և Իկարոս» առասպելում ի՞նչ է նշանակում հոր խորհուրդը՝ գնալ միջին ճանապարհով։", "Что значит в мифе Овидия о Дедале и Икаре совет отца держаться середины?"),
        [t("Fly neither too low nor too high", "Թռչել ոչ շատ ցածր, ոչ շատ բարձր", "Лететь не слишком низко и не слишком высоко"), t("Stop halfway and rest", "Ճանապարհի կեսին կանգ առնել և հանգստանալ", "Остановиться на полпути и отдохнуть"), t("Fly in the middle of the day", "Թռչել կեսօրին", "Лететь в середине дня"), t("Stay between the islands", "Մնալ կղզիների միջև", "Держаться между островами")],
        0,
        t("Both extremes are dangerous: water below, sun above.", "Վտանգավոր են երկու ծայրերն էլ՝ ներքևում ջուրը, վերևում արևը։", "Опасны обе крайности: внизу вода, наверху солнце."),
      ),
      q(
        t("Why does Icarus rise too high in Ovid's tale?", "Ինչո՞ւ է Իկարոսը չափից շատ բարձրանում Օվիդիուսի պատմության մեջ։", "Почему Икар у Овидия поднимается слишком высоко?"),
        [t("He wants to anger his father", "Նա ուզում է հորը բարկացնել", "Он хочет рассердить отца"), t("He is running away from the king's ships", "Նա փախչում է թագավորի նավերից", "Он спасается от царских кораблей"), t("He is carried away by the joy of flying", "Նրան տարել է թռչելու բերկրանքը", "Его захватывает радость полёта")],
        2,
        t("The boy is not wicked: delight makes him forget the warning.", "Տղան չար չէ. հրճվանքը մոռացնել է տալիս նախազգուշացումը։", "Мальчик не злой: восторг заставляет его забыть предостережение."),
      ),
      q(
        t("Why does Daedalus curse his skill at the end of Ovid's tale?", "Ինչո՞ւ է Դեդալոսն Օվիդիուսի պատմության վերջում անիծում իր վարպետությունը։", "Почему в конце рассказа Овидия Дедал проклинает своё мастерство?"),
        [t("The king has taken his tools", "Թագավորը խլել է նրա գործիքները", "Царь отобрал у него инструменты"), t("The thing he made led to his son's death", "Նրա ստեղծածը դարձավ որդու մահվան պատճառ", "Созданное им стало причиной гибели сына"), t("His own wings have broken as well", "Նրա թևերն էլ են կոտրվել", "Его крылья тоже сломались")],
        1,
        t("The same art gave them freedom and took away his son.", "Նույն արվեստը նրանց ազատություն տվեց և խլեց որդուն։", "То же искусство дало им свободу и отняло сына."),
      ),
      match(
        t("Match each image in Ovid's 'Daedalus and Icarus' with what it suggests.", "Միացրո՛ւ Օվիդիուսի «Դեդալոս և Իկարոս» առասպելի պատկերն ու իմաստը։", "Соедини образ из «Дедала и Икара» Овидия с тем, на что он намекает."),
        [
          [t("Trembling hands", "Դողացող ձեռքեր", "Дрожащие руки"), t("the father's fear", "հոր վախը", "страх отца")],
          [t("Playing with wax", "Մոմի հետ խաղալը", "Игра с воском"), t("the boy's carelessness", "տղայի անհոգությունը", "беспечность мальчика")],
          [t("Feathers on the waves", "Փետուրներ ալիքների վրա", "Перья на волнах"), t("the boy's death", "տղայի մահը", "гибель мальчика")],
        ],
      ),
    ],
    20,
  ),
  lesson(
    "fisherman-and-jinni",
    ["The Fisherman and the Jinni — Arabian Nights", "Ձկնորսն ու ջինը — «Հազար ու մի գիշեր»", "Рыбак и джинн — «Тысяча и одна ночь»"],
    {
      en: ["See how a weak person overcomes a strong one with reason", "Discuss gratitude and trust"],
      hy: ["Տեսնել, թե ինչպես է թույլը խելքով հաղթում ուժեղին", "Քննարկել երախտագիտությունն ու վստահությունը"],
      ru: ["Увидеть, как слабый побеждает сильного умом", "Поговорить о благодарности и доверии"],
    },
    {
      en: en(
        "One of the oldest tales in the *Thousand and One Nights*, a collection that grew for centuries in the Arabic-speaking world from Persian, Indian and Arab stories. Its authors are unknown. Retold and abridged for this app.",
        `
There was once a fisherman, old and very poor, with a wife and three children to feed. Every day he cast his net four times into the sea, four and no more, for such was his rule.

One morning, while the moon was still in the sky, he cast the net and felt it grow heavy. He undressed, dived, pulled until his arms ached, and dragged out a dead donkey.

"A strange kind of daily bread," sighed the old man, and cast again.

The second time he brought up a large jar full of sand and mud. The third time, broken pots and glass.

"Lord," he said, raising his eyes, "you know that I cast only four times. Three are gone."

The fourth time the net held a jar of yellow copper. Its mouth was closed with lead, and on the lead was the seal of King Solomon. The fisherman was delighted. "I shall sell it in the copper market!" But it was heavy, and he took out his knife and worked at the lead until it came away.

Out of the jar came smoke. It crept along the ground, rose up to the clouds, thickened, shook and became a jinni. His head was in the sky and his feet were in the dust; his mouth was like a cave, and his eyes burned like lamps.

"Good news, fisherman!" he thundered.

"What news?" whispered the old man.

"That you will die this very hour. Choose how."

"But why? I pulled you out of the sea! I set you free!"

"Hear my story," said the jinni. "I rebelled against Solomon, and he shut me in this jar and had me thrown into the deep. For a hundred years I said in my heart, 'Whoever frees me, I shall make him rich for ever.' No one came. For another hundred years I said, 'I shall open to him the treasures of the earth.' No one came. Four hundred years more, and I said, 'I shall grant him three wishes.' Still no one. Then I fell into a rage and swore, 'Whoever frees me now, I shall kill him, and let him only choose his death.' And now you have come."

The fisherman wept and begged, but it was no use. Then he thought: *He is a jinni, and I am a man, and God has given me reason. Let me set my wit against his malice.*

"If I must die, I must," he said. "But by the name carved on Solomon's ring, answer me one question truthfully."

At the sound of that name the jinni shivered. "Ask, and be quick."

"Were you really in this jar? It would not hold your hand or your foot. How could it hold all of you?"

"You do not believe me?"

"I shall never believe it until I see it with my own eyes."

The jinni shook himself, turned into smoke, and slid little by little back into the jar until the last grey thread was gone. "Well, fisherman? Do you believe it now?"

In a moment the old man had pressed the lead seal back on the jar.

"Now you choose how you will die!" he cried. "I shall throw you into the sea and build a house here, and I shall warn everyone who comes to fish."

"Open it! I was joking!" cried the jinni.

"You lie."

Then the voice in the jar grew quiet. It begged, it promised, and at last it swore by the greatest name never to harm him and to make him rich. The fisherman thought for a long time. An oath like that, people said, even a jinni does not break. He opened the jar.

The smoke rose again. The first thing the jinni did was to kick the jar into the sea, and the old man's heart sank. But the jinni laughed.

"Follow me," he said. And he led him over the mountain to a lake where fish of four colours swam, white, red, blue and yellow, such as no one had ever seen in any market.

What the king said when he saw those fish is the tale of another night.`,
        ["**jinni** — a spirit in Arabic tales", "**seal** — a stamped mark that shows a thing must not be opened", "**wit** — quick and clever thinking", "**malice** — the wish to do harm", "**oath** — a solemn promise"],
        ["The jinni's promises shrink as his wait grows. Do you find his anger understandable? Is it just?", "Would you have opened the jar the second time? Why?"],
      ),
      hy: hy(
        "Սա «Հազար ու մի գիշեր» ժողովածուի հնագույն հեքիաթներից է։ Ժողովածուն դարերի ընթացքում ձևավորվել է արաբախոս աշխարհում՝ պարսկական, հնդկական և արաբական պատմություններից։ Հեղինակներն անհայտ են։ Պատմված է այս հավելվածի համար՝ կրճատումներով։",
        `
Լինում է, չի լինում, մի ծեր ու շատ աղքատ ձկնորս է լինում, որ պիտի կերակրեր կնոջն ու երեք երեխաներին։ Ամեն օր նա ցանցը ծով էր գցում չորս անգամ, չորս և ոչ ավելի. այդպիսին էր նրա կանոնը։

Մի առավոտ, երբ լուսինը դեռ երկնքում էր, նա գցեց ցանցն ու զգաց, որ ծանրացավ։ Հանվեց, սուզվեց, քաշեց, մինչև թևերը ցավեցին, և ափ հանեց մի սատկած էշ։

— Տարօրինակ օրվա հաց է,— հառաչեց ծերունին ու նորից գցեց։

Երկրորդ անգամ ավազով ու տիղմով լի մի մեծ կարաս հանեց։ Երրորդ անգամ՝ կոտրված ամաններ ու ապակի։

— Տե՛ր,— ասաց նա՝ աչքերը վեր բարձրացնելով,— դու գիտես, որ ես միայն չորս անգամ եմ գցում։ Երեքն անցան։

Չորրորդ անգամ ցանցի մեջ դեղին պղնձե մի սափոր կար։ Բերանը փակված էր կապարով, իսկ կապարի վրա Սողոմոն թագավորի կնիքն էր։ Ձկնորսն ուրախացավ. «Կտանեմ պղնձագործների շուկա, կծախեմ»։ Բայց սափորը ծանր էր, և նա դանակը հանեց ու այնքան փորփրեց կապարը, մինչև պոկվեց։

Սափորից ծուխ ելավ։ Սողաց գետնի վրայով, բարձրացավ մինչև ամպերը, խտացավ, ցնցվեց և ջին դարձավ։ Գլուխը երկնքում էր, ոտքերը՝ փոշու մեջ, բերանը քարայրի էր նման, իսկ աչքերը ճրագների պես վառվում էին։

— Ուրա՛խ լուր, ձկնո՛րս,— որոտաց նա։

— Ի՞նչ լուր,— շշնջաց ծերունին։

— Որ հենց այս ժամին պիտի մեռնես։ Ընտրի՛ր՝ ինչպես։

— Բայց ինչո՞ւ։ Ես քեզ ծովից հանեցի։ Ես քեզ ազատեցի։

— Լսի՛ր իմ պատմությունը,— ասաց ջինը։— Ես ապստամբեցի Սողոմոնի դեմ, և նա ինձ փակեց այս սափորի մեջ ու ծովի հատակը նետել տվեց։ Հարյուր տարի սրտիս մեջ ասում էի. «Ով ինձ ազատի, նրան հավիտյան կհարստացնեմ»։ Ոչ ոք չեկավ։ Եվս հարյուր տարի ասում էի. «Նրա առաջ երկրի գանձերը կբացեմ»։ Ոչ ոք չեկավ։ Չորս հարյուր տարի էլ անցավ, և ասացի. «Երեք ցանկություն կկատարեմ»։ Դարձյալ ոչ ոք։ Այդ ժամանակ կատաղեցի ու երդվեցի. «Ով հիմա ինձ ազատի, կսպանեմ, միայն թող մահն ինքն ընտրի»։ Եվ ահա դու եկար։

Ձկնորսը լաց եղավ, աղաչեց, բայց իզուր։ Հետո մտածեց. «Նա ջին է, իսկ ես մարդ եմ, և Աստված ինձ խելք է տվել։ Թող իմ խելքը կռվի նրա չարության դեմ»։

— Թե պիտի մեռնեմ, կմեռնեմ,— ասաց նա։— Բայց Սողոմոնի մատանու վրա փորագրված անունով խնդրում եմ՝ մի հարցի ճիշտ պատասխանիր։

Այդ անունը լսելով՝ ջինը դողաց։

— Հարցրո՛ւ, շո՛ւտ։

— Դու իսկապե՞ս այս սափորի մեջ էիր։ Սրա մեջ ո՛չ քո ձեռքը կտեղավորվի, ո՛չ ոտքը։ Ինչպե՞ս կարող էիր ամբողջովին տեղավորվել։

— Չե՞ս հավատում։

— Երբե՛ք չեմ հավատա, մինչև աչքովս չտեսնեմ։

Ջինը ցնցվեց, ծուխ դարձավ և կամաց-կամաց սահեց սափորի մեջ, մինչև վերջին մոխրագույն թելն էլ անհետացավ։

— Հը՛, ձկնո՛րս, հիմա հավատո՞ւմ ես։

Մի ակնթարթում ծերունին կապարե կնիքը սեղմեց սափորի բերանին։

— Հիմա դո՛ւ ընտրիր, թե ինչպես ես մեռնելու,— գոչեց նա։— Քեզ ծովը կնետեմ, այստեղ տուն կշինեմ ու բոլոր ձկնորսներին կզգուշացնեմ։

— Բա՛ց արա, կատակ էի անում,— ճչաց ջինը։

— Ստո՛ւմ ես։

Այդ ժամանակ ձայնը սափորի մեջ մեղմացավ։ Աղաչեց, խոստացավ և վերջապես ամենամեծ անունով երդվեց, որ երբեք նրան չի վնասի և կհարստացնի։ Ձկնորսը երկար մտածեց։ Ասում էին, որ այդպիսի երդումը ջինն էլ չի դրժում։ Եվ նա բացեց սափորը։

Ծուխը նորից բարձրացավ։ Ջինի առաջին գործն այն եղավ, որ ոտքով սափորը ծովը շպրտեց, և ծերունու սիրտը կանգ առավ։ Բայց ջինը ծիծաղեց։

— Արի՛ իմ հետևից,— ասաց նա։

Եվ սարի վրայով տարավ մի լճի մոտ, որտեղ չորս գույնի ձկներ էին լողում՝ սպիտակ, կարմիր, կապույտ ու դեղին, այնպիսիք, որ ոչ մի շուկայում ոչ ոք չէր տեսել։

Իսկ թե ինչ ասաց թագավորը, երբ տեսավ այդ ձկները, դա արդեն ուրիշ գիշերվա հեքիաթ է։`,
        ["**ջին** — ոգի արաբական հեքիաթներում", "**կապար** — փափուկ, ծանր մետաղ", "**կնիք** — դրոշմ, որը ցույց է տալիս, որ իրը չի կարելի բացել", "**դրժել** — խոստումը կամ երդումը խախտել"],
        ["Որքան երկար է սպասում ջինը, այնքան փոքրանում են նրա խոստումները։ Հասկանալի՞ է նրա զայրույթը։ Իսկ արդարացի՞ է։", "Դու երկրորդ անգամ կբացեի՞ր սափորը։ Ինչո՞ւ։"],
      ),
      ru: ru(
        "Одна из древнейших сказок «Тысячи и одной ночи» — сборника, который веками складывался в арабоязычном мире из персидских, индийских и арабских историй. Авторы неизвестны. В пересказе для этого приложения, с сокращениями.",
        `
Жил-был рыбак, старый и очень бедный, и надо было ему кормить жену и троих детей. Каждый день он забрасывал сеть в море четыре раза, четыре и не больше: такое у него было правило.

Однажды утром, когда луна ещё стояла в небе, он забросил сеть и почувствовал, что она отяжелела. Он разделся, нырнул, тянул, пока не заныли руки, и вытащил дохлого осла.

— Странный хлеб насущный, — вздохнул старик и забросил снова.

Во второй раз он вытянул большой кувшин с песком и илом. В третий — битые горшки и стёкла.

— Господи, — сказал он, подняв глаза, — ты ведь знаешь, я забрасываю только четыре раза. Три уже прошли.

В четвёртый раз в сети оказался сосуд из жёлтой меди. Горлышко было запечатано свинцом, а на свинце стояла печать царя Соломона. Рыбак обрадовался: «Продам на рынке медников!» Но сосуд был тяжёлым, и старик достал нож и ковырял свинец, пока не снял.

Из сосуда пошёл дым. Он пополз по земле, поднялся до облаков, сгустился, вздрогнул и стал джинном. Голова его была в небе, ноги в пыли, рот словно пещера, а глаза горели, как светильники.

— Радуйся, рыбак! — прогремел он.

— Чему? — прошептал старик.

— Тому, что сейчас умрёшь. Выбирай как.

— Но за что? Я вытащил тебя из моря! Я тебя освободил!

— Послушай мою историю, — сказал джинн. — Я восстал против Соломона, и он запер меня в этом сосуде и велел бросить в глубину. Сто лет я говорил в сердце своём: «Кто меня освободит, того я обогащу навеки». Никто не пришёл. Ещё сто лет говорил: «Я открою ему сокровища земли». Никто не пришёл. Прошло ещё четыреста лет, и я сказал: «Исполню три его желания». Опять никого. Тогда я разъярился и поклялся: «Кто освободит меня теперь, того убью, пусть только сам выберет себе смерть». И вот явился ты.

Рыбак плакал и умолял, но напрасно. Тогда он подумал: «Он джинн, а я человек, и Бог дал мне разум. Пусть мой ум поборется с его злобой».

— Умирать так умирать, — сказал он. — Но именем, вырезанным на перстне Соломона, прошу: ответь правдиво на один вопрос.

Услышав это имя, джинн задрожал.

— Спрашивай, да поскорее.

— Ты правда был в этом сосуде? Да в нём не поместится ни рука твоя, ни нога. Как же ты уместился весь?

— Ты мне не веришь?

— Ни за что не поверю, пока не увижу своими глазами.

Джинн встряхнулся, обратился в дым и понемногу втянулся в сосуд, пока не исчезла последняя серая струйка.

— Ну что, рыбак? Теперь веришь?

В один миг старик прижал свинцовую печать к горлышку.

— Теперь ты выбирай, как умрёшь! — крикнул он. — Брошу тебя в море, построю здесь дом и буду предупреждать каждого рыбака.

— Открой! Я пошутил! — закричал джинн.

— Лжёшь.

Тогда голос в сосуде притих. Он просил, обещал и наконец поклялся величайшим именем никогда не вредить старику и сделать его богатым. Рыбак долго думал. Говорили, что такую клятву не нарушит даже джинн. И он открыл сосуд.

Дым поднялся снова. Первым делом джинн пинком отправил сосуд в море, и у старика упало сердце. Но джинн рассмеялся.

— Иди за мной, — сказал он.

И повёл его через гору к озеру, где плавали рыбы четырёх цветов — белые, красные, голубые и жёлтые, каких никто не видел ни на одном рынке.

А что сказал царь, когда увидел этих рыб, — сказка уже для другой ночи.`,
        ["**джинн** — дух в арабских сказках", "**хлеб насущный** — самое необходимое для жизни", "**печать** — знак, который показывает, что вещь нельзя вскрывать", "**клятва** — торжественное обещание"],
        ["Чем дольше ждёт джинн, тем меньше его обещания. Понятен ли тебе его гнев? А справедлив ли он?", "Ты открыл(а) бы сосуд во второй раз? Почему?"],
      ),
    },
    [
      q(
        t("In 'The Fisherman and the Jinni', how does the fisherman defeat the jinni?", "«Ձկնորսն ու ջինը» հեքիաթում ինչպե՞ս է ձկնորսը հաղթում ջինին։", "Как рыбак побеждает джинна в сказке «Рыбак и джинн»?"),
        [t("He frightens him with his knife", "Դանակով վախեցնում է նրան", "Пугает его ножом"), t("He calls King Solomon for help", "Օգնության է կանչում Սողոմոն թագավորին", "Зовёт на помощь царя Соломона"), t("He pays him with fish", "Ձկներով վճարում է նրան", "Откупается рыбой"), t("He pretends not to believe and makes him go back into the jar", "Ձևացնում է, թե չի հավատում, և ստիպում է նորից սափորը մտնել", "Притворяется, что не верит, и заставляет вернуться в сосуд")],
        3,
        t("He uses the jinni's pride: the jinni wants to prove he is right.", "Նա օգտվում է ջինի հպարտությունից. ջինն ուզում է ապացուցել իր ասածը։", "Он играет на гордости джинна, который хочет доказать свою правоту."),
      ),
      q(
        t("In 'The Fisherman and the Jinni', what does the long wait do to the jinni?", "Ի՞նչ է անում երկար սպասումը ջինի հետ «Ձկնորսն ու ջինը» հեքիաթում։", "Что делает с джинном долгое ожидание в сказке «Рыбак и джинн»?"),
        [t("It teaches him patience", "Համբերություն է սովորեցնում", "Учит его терпению"), t("It turns his gratitude into rage", "Երախտագիտությունը վերածում է կատաղության", "Превращает благодарность в ярость"), t("It makes him forget who locked him up", "Մոռացնել է տալիս, թե ով է իրեն փակել", "Заставляет забыть, кто его запер")],
        1,
        t("He first promises riches and in the end swears to kill his rescuer.", "Սկզբում հարստություն է խոստանում, վերջում երդվում է սպանել ազատողին։", "Сначала он обещает богатство, а в конце клянётся убить спасителя."),
      ),
      q(
        t("Why does the fisherman open the jar a second time in 'The Fisherman and the Jinni'?", "Ինչո՞ւ է ձկնորսը երկրորդ անգամ բացում սափորը «Ձկնորսն ու ջինը» հեքիաթում։", "Почему рыбак во второй раз открывает сосуд в сказке «Рыбак и джинн»?"),
        [t("The jinni swears an oath he may not break", "Ջինը տալիս է մի երդում, որը չի կարելի դրժել", "Джинн даёт клятву, которую нельзя нарушить"), t("He wants to sell the empty jar", "Ուզում է դատարկ սափորը ծախել", "Он хочет продать пустой сосуд"), t("He forgets what the jinni said", "Մոռանում է, թե ինչ էր ասել ջինը", "Он забывает, что говорил джинн")],
        0,
        t("He does not trust begging or jokes, only a binding oath.", "Նա չի հավատում աղաչանքին կամ կատակին, միայն պարտավորեցնող երդմանը։", "Он верит не мольбам и шуткам, а только нерушимой клятве."),
      ),
      order(
        t("Put the jinni's promises in 'The Fisherman and the Jinni' in the order he made them.", "Դասավորի՛ր ջինի խոստումներն այն հերթով, որով նա տվել էր «Ձկնորսն ու ջինը» հեքիաթում։", "Расставь обещания джинна из сказки «Рыбак и джинн» по порядку."),
        [t("To make his rescuer rich for ever", "Ազատողին հավիտյան հարստացնել", "Обогатить спасителя навеки"), t("To open the treasures of the earth", "Բացել երկրի գանձերը", "Открыть сокровища земли"), t("To grant three wishes", "Կատարել երեք ցանկություն", "Исполнить три желания"), t("To kill his rescuer", "Սպանել ազատողին", "Убить спасителя")],
      ),
    ],
    25,
  ),
];
