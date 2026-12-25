import { lesson, order, q, t } from "../../types";

export const tales = [
  lesson(
    "sisyphus",
    ["The Stone of Sisyphus — Greek myth", "Սիզիփոսի քարը — հունական առասպել", "Камень Сизифа — греческий миф"],
    {
      en: ["Follow how each trick of Sisyphus leads to his punishment", "Explain what 'Sisyphean labour' means", "Compare two ways of reading the same ending"],
      hy: ["Հետևել, թե ինչպես է Սիզիփոսի ամեն խորամանկություն տանում դեպի պատիժը", "Բացատրել, թե ինչ է նշանակում «սիզիփոսյան աշխատանք»", "Համեմատել նույն ավարտի երկու ընթերցում"],
      ru: ["Проследить, как каждая хитрость Сизифа ведёт его к наказанию", "Объяснить, что значит «сизифов труд»", "Сравнить два прочтения одного финала"],
    },
    {
      en: `The man with the stone already appears in Homer's *Odyssey*, where Odysseus sees him among the dead. The stories about his tricks come from other ancient Greek writers, who do not always agree. This is a free retelling.

## The man who cheated Death

Sisyphus, king of Corinth, was the cleverest man alive, and he knew it. He had built a city on a neck of land between two seas, but on the high rock of the citadel there was no water, and the women carried it up in jars, all day, every day.

One morning the river god Asopus came limping into the city, an old man with weeds in his beard.

"My daughter is gone," he said. "Aegina. Someone has carried her off. You see every ship from up here, king. Who was it?"

Sisyphus had seen. An eagle larger than any eagle had passed over the sea with a girl in its claws, and the king had understood very well whose eagle it was. He looked at the old father. He looked at the dry rock.

"I may know something," he said. "What does a river pay for news?"

The god struck the stone with his fist, and a spring leapt out, cold and clear.

"Zeus," said Sisyphus, and bent down to drink.

Zeus does not forgive those who tell his secrets. That same night he sent Thanatos, Death himself, with a chain over his arm. Sisyphus met him at the door like a guest.

"What fine work!" he said, fingering the chain. "And how does it close? On the wrist? I am a slow man, show me. No, on your own wrist, so that I can see."

Death, who had never in his life been asked a question, showed him. The lock clicked. And Sisyphus went in to supper.

Then a strange time began on earth. Nobody died. The old lay in their beds, light as dry leaves, and begged for an end that did not come. Soldiers ran each other through and got up again, embarrassed. At last Ares, god of war, whose trade was ruined, broke into the palace, tore off the chain and gave the king to his prisoner.

But even this Sisyphus had foreseen. "When I am gone," he had whispered to his wife, "do not bury me. No coins, no wine, no tears. Throw me in the square."

She was an obedient wife. So he came before the rulers of the dead ragged and unwashed, and he wept with indignation.

"Look how she has treated me! Is there no respect left for the dead? Let me go back for three days, only three, to teach her what is owed to you."

The rulers of the dead were moved. No one had ever before been so concerned for their honour. They let him go.

He came up into the light. He saw the sea, the warm stones, smoke over the roofs, a donkey asleep on its feet. And of course he did not go back. He lived for years, grew old, ate figs on the terrace and laughed whenever he heard the word "eternity".

In the end Hermes came, took him by the collar without a word, and led him down. This time nobody asked him anything, and nobody listened.

They brought him to the foot of a hill, where a stone was lying. "Push it to the top," they said, "and you may rest."

That was all. The clever man smiled: he had expected worse. He set his shoulder to the stone. It was heavy, but it moved. Hands, knees, breath; sweat ran into his eyes and the dust rose round his head. One more step and it would tip over the crest and lie still. And at that very step the weight turned. The stone slid past his fingers and went bounding down, down, to the plain.

Sisyphus stood on the hill. For the first time he had no plan. Then he walked down after it.

He is walking still. The Greeks told this as a warning: you cannot outwit the order of the world. But in 1942 the French writer Albert Camus looked at the same hill and noticed that walk down, the hour when the man's hands are free and he sees his fate clearly and goes to meet it. Camus decided that we must imagine Sisyphus happy.

## Words to know

- **citadel**: a fortress on high ground inside a city
- **to outwit**: to defeat somebody by being cleverer
- **indignation**: anger at something unfair
- **Sisyphean labour**: hard work that never brings a result

## Think about it

1. Which of his tricks do you find hardest to condemn? Why?
2. Is there work that must be done again every day and is still not meaningless? What makes the difference?`,
      hy: `Քարը հրող մարդը հայտնվում է արդեն Հոմերոսի «Ոդիսականում». Ոդիսևսը նրան տեսնում է մեռյալների մեջ։ Նրա խորամանկությունների մասին պատմել են հույն այլ հեղինակներ, որոնք միշտ չէ, որ համաձայն են իրար հետ։ Սա ազատ վերապատմում է։

## Մարդը, որը խաբեց Մահին

Կորնթոսի արքա Սիզիփոսն աշխարհի ամենախելացի մարդն էր և դա լավ գիտեր։ Նա քաղաք էր կառուցել երկու ծովերի միջև ձգվող նեղ ցամաքի վրա, բայց միջնաբերդի բարձր ժայռին ջուր չկար, և կանայք օրնիբուն սափորներով ջուր էին բարձրացնում։

Մի առավոտ քաղաք մտավ գետի աստված Ասոպոսը՝ կաղալով, մորուքին ջրիմուռներ կպած մի ծերունի։

— Աղջիկս կորել է,— ասաց նա։— Եգինան։ Մեկը փախցրել է նրան։ Դու այստեղից բոլոր նավերը տեսնում ես, արքա՛։ Ո՞վ էր։

Սիզիփոսը տեսել էր։ Ծովի վրայով անցել էր մի արծիվ, որն ավելի մեծ էր, քան արծիվները լինում են, ճանկերում՝ մի աղջիկ, և արքան շատ լավ էր հասկացել, թե ում արծիվն է։ Նա նայեց ծեր հորը։ Նայեց չոր ժայռին։

— Գուցե մի բան գիտեմ,— ասաց։— Ի՞նչ է վճարում գետը նորության համար։

Աստվածը բռունցքով խփեց քարին, և ժայռից դուրս ցայտեց սառն ու պարզ մի աղբյուր։

— Զևսը,— ասաց Սիզիփոսն ու կռացավ ջուր խմելու։

Զևսը չի ներում նրանց, ովքեր բացում են իր գաղտնիքները։ Նույն գիշերը նա ուղարկեց Թանատոսին՝ հենց Մահին, շղթան թևին գցած։ Սիզիփոսը նրան դռան մոտ դիմավորեց ինչպես հյուրի։

— Ի՜նչ նուրբ աշխատանք է,— ասաց նա՝ մատներով շոշափելով շղթան։— Իսկ ինչպե՞ս է փակվում։ Դաստակի՞ վրա։ Ես դանդաղ հասկացող եմ, ցույց տուր։ Չէ, քո՛ դաստակին, որ լավ տեսնեմ։

Մահը, որին ողջ կյանքում ոչ ոք ոչ մի հարց չէր տվել, ցույց տվեց։ Կողպեքը չրխկաց։ Իսկ Սիզիփոսը գնաց ընթրելու։

Եվ երկրի վրա տարօրինակ ժամանակ սկսվեց։ Ոչ ոք չէր մեռնում։ Չոր տերևի պես թեթևացած ծերերը պառկած էին իրենց անկողիններում և վերջ էին աղերսում, իսկ վերջը չէր գալիս։ Զինվորները սրերով խոցում էին իրար, հետո շփոթված վեր կենում։ Վերջապես պատերազմի աստված Արեսը, որի գործը քանդվել էր, ներխուժեց պալատ, պոկեց շղթան և արքային հանձնեց իր իսկ բանտարկյալին։

Բայց Սիզիփոսը դա էլ էր կանխատեսել։ «Երբ ես չլինեմ,— շշնջացել էր նա կնոջը,— ինձ մի՛ թաղիր։ Ո՛չ դրամ, ո՛չ գինի, ո՛չ արցունք։ Ինձ հրապարակ նետիր»։

Կինը հնազանդ էր։ Եվ ահա արքան մեռյալների տիրակալների առաջ կանգնեց ցնցոտիներով, չլվացված, ու վրդովմունքից լաց եղավ.

— Տեսե՛ք, թե նա ինչպես վարվեց ինձ հետ։ Մի՞թե մեռյալների հանդեպ հարգանք չի մնացել։ Թողեք երեք օրով վերադառնամ, միայն երեք, որ սովորեցնեմ նրան, թե ինչ է պարտական ձեզ։

Տիրակալները հուզվեցին։ Դեռ ոչ ոք այդքան չէր մտահոգվել իրենց պատվի համար։ Եվ բաց թողեցին նրան։

Նա լույս աշխարհ ելավ։ Տեսավ ծովը, տաք քարերը, տանիքների վրա կանգնած ծուխը, ոտքի վրա քնած ավանակին։ Եվ, իհարկե, ետ չգնաց։ Դեռ երկար տարիներ ապրեց, ծերացավ, պատշգամբում թուզ էր ուտում և ծիծաղում ամեն անգամ, երբ լսում էր «հավերժություն» բառը։

Ի վերջո եկավ Հերմեսը, առանց մի խոսքի բռնեց նրա օձիքից ու տարավ ցած։ Այս անգամ ոչ ոք նրան ոչինչ չհարցրեց, և ոչ ոք չլսեց նրան։

Բերեցին մի բլրի ստորոտ, որտեղ մի քար էր ընկած։

— Հրի՛ր մինչև գագաթը,— ասացին,— և կարող ես հանգստանալ։

Այդքա՛նը։ Խելացի մարդը ժպտաց. ավելի վատ բանի էր սպասում։ Ուսը դեմ տվեց քարին։ Ծանր էր, բայց շարժվեց։ Ձեռքեր, ծնկներ, շունչ. քրտինքը լցվում էր աչքերը, փոշին ամպի պես կանգնել էր գլխավերևում։ Եվս մեկ քայլ, և քարը կանցնի կատարը, կհանդարտվի։ Եվ հենց այդ քայլին ծանրությունը շրջվեց։ Քարը սահեց նրա մատների արանքով և թռչկոտելով գլորվեց ցած, ցած, մինչև դաշտ։

Սիզիփոսը կանգնած էր բլրի վրա։ Առաջին անգամ նա ոչ մի ծրագիր չուներ։ Հետո իջավ քարի ետևից։

Նա մինչև հիմա քայլում է։ Հույներն այս պատմությունը նախազգուշացում էին համարում. աշխարհի կարգը խելքով չես խաբի։ Բայց 1942 թվականին ֆրանսիացի գրող Ալբեր Կամյուն նայեց նույն բլրին և նկատեց հենց այդ իջնելը՝ այն ժամը, երբ մարդու ձեռքերն ազատ են, նա պարզ տեսնում է իր ճակատագիրը և գնում է նրան ընդառաջ։ Կամյուն եզրակացրեց, որ Սիզիփոսին պետք է երջանիկ պատկերացնել։

## Բառեր

- **միջնաբերդ**՝ քաղաքի ներսում, բարձր տեղում կառուցված ամրոց
- **ցնցոտի**՝ հին, պատառոտված հագուստ
- **վրդովմունք**՝ զայրույթ անարդար բանի դեմ
- **սիզիփոսյան աշխատանք**՝ ծանր աշխատանք, որը երբեք արդյունքի չի հասնում

## Մտածիր

1. Նրա խորամանկություններից ո՞րն է քեզ համար ամենադժվարը դատապարտել։ Ինչո՞ւ։
2. Կա՞ գործ, որ ամեն օր նորից պետք է անել, բայց որն անիմաստ չէ։ Ո՞րն է տարբերությունը։`,
      ru: `Человек с камнем появляется уже в «Одиссее» Гомера: Одиссей видит его среди мёртвых. О хитростях Сизифа рассказывали другие греческие авторы, и рассказывали по-разному. Это свободный пересказ.

## Человек, который обманул Смерть

Сизиф, царь Коринфа, был умнейшим из людей и прекрасно это знал. Он построил город на узкой полоске земли между двумя морями, но на высокой скале, где стояла крепость, не было воды, и женщины с утра до ночи носили её наверх в кувшинах.

Однажды утром в город, прихрамывая, вошёл речной бог Асоп — старик с тиной в бороде.

— У меня пропала дочь, — сказал он. — Эгина. Её кто-то унёс. Тебе отсюда виден каждый корабль, царь. Кто это был?

Сизиф видел. Над морем прошёл орёл, крупнее всех орлов на свете, с девушкой в когтях, и царь отлично понял, чей это орёл. Он посмотрел на старого отца. Посмотрел на сухую скалу.

— Кажется, я кое-что знаю, — сказал он. — А чем река платит за новости?

Бог ударил кулаком о камень, и из скалы брызнул родник, холодный и чистый.

— Зевс, — сказал Сизиф и наклонился напиться.

Зевс не прощает тех, кто выдаёт его тайны. В ту же ночь он послал Танатоса, саму Смерть, с цепью через руку. Сизиф встретил его в дверях, как гостя.

— Какая тонкая работа! — сказал он, перебирая звенья. — А как она запирается? На запястье? Я человек непонятливый, покажи. Нет, на своём, чтобы мне было видно.

Танатос, которому за всю его жизнь никто не задал ни одного вопроса, показал. Замок щёлкнул. А Сизиф пошёл ужинать.

И настало на земле странное время. Никто не умирал. Старики, лёгкие, как сухие листья, лежали в постелях и просили конца, а конец не приходил. Воины пронзали друг друга мечами и смущённо вставали. Наконец Арес, бог войны, чьё ремесло пришло в упадок, ворвался во дворец, сорвал цепь и отдал царя его же пленнику.

Но Сизиф предвидел и это. «Когда меня не станет, — шепнул он заранее жене, — не хорони меня. Ни монет, ни вина, ни слёз. Брось меня на площади».

Жена была послушна. И вот он предстал перед владыками мёртвых в лохмотьях, немытый, и заплакал от негодования:

— Смотрите, как она со мной обошлась! Неужели к мёртвым не осталось никакого почтения? Отпустите меня на три дня, всего на три, и я научу её, чем она обязана вам!

Владыки растрогались. Никто ещё так не заботился об их чести. И они его отпустили.

Он вышел на свет. Увидел море, тёплые камни, дым над крышами, осла, уснувшего стоя. И, конечно, не вернулся. Он прожил ещё долгие годы, состарился, ел на террасе инжир и смеялся всякий раз, когда при нём говорили слово «вечность».

В конце концов пришёл Гермес, молча взял его за ворот и повёл вниз. На этот раз никто его ни о чём не спрашивал и никто не слушал.

Его подвели к подножию холма, где лежал камень.

— Вкати его на вершину, — сказали ему, — и отдыхай.

Вот и всё. Умный человек улыбнулся: он ожидал худшего. Он упёрся в камень плечом. Камень был тяжёл, но сдвинулся. Руки, колени, дыхание; пот заливал глаза, пыль стояла над головой. Ещё шаг — и камень перевалит через гребень и ляжет спокойно. И на этом самом шаге тяжесть повернулась. Камень скользнул мимо пальцев и, подпрыгивая, понёсся вниз, вниз, до самой равнины.

Сизиф стоял на холме. Впервые у него не было никакого плана. Потом он пошёл вниз, за камнем.

Он идёт до сих пор. Греки видели в этой истории предостережение: мировой порядок не перехитришь. Но в 1942 году французский писатель Альбер Камю посмотрел на тот же холм и заметил именно этот спуск — час, когда руки человека свободны, когда он ясно видит свою судьбу и идёт ей навстречу. Камю решил, что Сизифа следует представлять себе счастливым.

## Слова

- **тина** — водоросли в стоячей или медленной воде
- **негодование** — гнев против несправедливости
- **гребень (горы)** — верхний край склона
- **сизифов труд** — тяжёлая работа, которая никогда не даёт результата

## Подумай

1. Какую из его хитростей тебе труднее всего осудить? Почему?
2. Бывает ли работа, которую каждый день начинаешь заново и которая всё же не бессмысленна? В чём разница?`,
    },
    [
      q(t("In the myth of Sisyphus, why does Zeus become angry with him first?", "Սիզիփոսի առասպելում Զևսն ինչո՞ւ է առաջին անգամ բարկանում նրա վրա։", "Почему в мифе о Сизифе Зевс впервые гневается на него?"), [t("He refused to build a temple", "Նա հրաժարվեց տաճար կառուցել", "Он отказался строить храм"), t("He revealed who had carried off Aegina", "Նա ասաց, թե ով է փախցրել Եգինային", "Он выдал, кто похитил Эгину"), t("He stole the eagle", "Նա գողացավ արծիվը", "Он украл орла")], 1, t("Sisyphus sold the secret of Zeus to the girl's father for a spring of water.", "Սիզիփոսը մի աղբյուրի դիմաց աղջկա հորը վաճառեց Զևսի գաղտնիքը։", "Сизиф продал тайну Зевса отцу девушки за источник воды.")),
      q(t("In the myth of Sisyphus, why did he tell his wife not to bury him?", "Սիզիփոսի առասպելում նա ինչո՞ւ կնոջը պատվիրեց իրեն չթաղել։", "Зачем в мифе Сизиф велел жене не хоронить его?"), [t("To have an excuse to return to the living", "Որ ողջերի մոտ վերադառնալու պատրվակ ունենա", "Чтобы иметь предлог вернуться к живым"), t("Because he despised wealth", "Որովհետև արհամարհում էր հարստությունը", "Потому что презирал богатство"), t("To punish his wife", "Որ պատժի կնոջը", "Чтобы наказать жену"), t("Because he expected to be immortal", "Որովհետև իրեն անմահ էր համարում", "Потому что считал себя бессмертным")], 0, t("The 'insult' of a missing funeral was the argument that won him leave from the dead.", "Չկատարված թաղման «վիրավորանքը» այն փաստարկն էր, որով նա արձակուրդ ստացավ մեռյալներից։", "«Обида» из-за отсутствия похорон и стала доводом, которым он выпросил отпуск у мёртвых.")),
      q(t("What do people mean by 'Sisyphean labour'?", "Ի՞նչ է նշանակում «սիզիփոսյան աշխատանք» արտահայտությունը։", "Что означает выражение «сизифов труд»?"), [t("Work done secretly for somebody else", "Ուրիշի համար գաղտնի արված աշխատանք", "Работа, тайно сделанная за другого"), t("Dangerous but well-paid work", "Վտանգավոր, բայց լավ վարձատրվող աշխատանք", "Опасная, но хорошо оплаченная работа"), t("Hard work that never reaches a result", "Ծանր աշխատանք, որը երբեք արդյունքի չի հասնում", "Тяжёлая работа, которая никогда не даёт результата")], 2, t("The stone always rolls back at the last step, so the work can never be finished.", "Քարը միշտ վերջին քայլին ետ է գլորվում, ուստի գործը երբեք չի ավարտվում։", "Камень всегда срывается на последнем шаге, и работу невозможно закончить.")),
      order(t("Put the events of the Sisyphus myth in order.", "Դասավորիր Սիզիփոսի առասպելի դեպքերն ըստ հերթականության։", "Расставь события мифа о Сизифе по порядку."), [t("Asopus gives the city a spring", "Ասոպոսը քաղաքին աղբյուր է տալիս", "Асоп дарит городу источник"), t("Death is locked in his own chain", "Մահը կողպվում է իր իսկ շղթայով", "Смерть заперта в собственной цепи"), t("Sisyphus begs for three days", "Սիզիփոսը երեք օր է խնդրում", "Сизиф выпрашивает три дня"), t("The stone rolls down for the first time", "Քարն առաջին անգամ գլորվում է ցած", "Камень впервые скатывается вниз")]),
    ],
    20,
  ),
  lesson(
    "grand-inquisitor",
    ["The Grand Inquisitor — Fyodor Dostoevsky", "Մեծ հավատաքննիչը — Ֆյոդոր Դոստոևսկի", "Великий инквизитор — Ф. М. Достоевский"],
    {
      en: ["Follow the argument of a character you may disagree with", "Explain the choice between freedom and bread in the legend", "Discuss what a silent answer can mean"],
      hy: ["Հետևել հերոսի փաստարկներին, նույնիսկ եթե համաձայն չես նրա հետ", "Բացատրել ազատության և հացի միջև ընտրությունը", "Քննարկել, թե ինչ կարող է նշանակել լուռ պատասխանը"],
      ru: ["Проследить за доводами героя, даже если ты с ним не согласен", "Объяснить выбор между свободой и хлебом в легенде", "Обсудить, что может значить молчаливый ответ"],
    },
    {
      en: `This legend is a chapter of the novel *The Brothers Karamazov* (1879–1880) by the Russian writer Fyodor Dostoevsky (1821–1881). Ivan, who doubts, tells it to his younger brother Alyosha, a novice in a monastery. It is retold here and much abridged.

## The prisoner

"My story is set in Spain," Ivan said, "in Seville, in the most terrible time of the Inquisition, when fires were lit every day to the glory of God. And there He came. Not in heavenly splendour, as was promised for the end of time; no, He only wished to visit His children for a moment. He came quietly, unnoticed, and yet, strange to say, everyone knew Him."

People are drawn to Him; they surround Him, they follow. He walks among them in silence with a gentle smile of endless compassion. An old man blind from childhood cries out, and sees. Children throw flowers at His feet. On the steps of the cathedral a small white coffin is being carried in; a mother falls before Him. His lips softly say one word, and the girl sits up, with white roses in her hands, and looks round in wonder.

At that very moment the Grand Inquisitor crosses the square. He is almost ninety, tall and straight, with sunken eyes in which a spark still burns. He has seen everything. He stretches out one finger and orders the guards to take Him. And so used are the people to obeying that the crowd parts, and then, like one man, bows to the ground before the old man.

Night comes, hot and breathless. In the darkness of the prison an iron door opens, and the old man enters alone, a lamp in his hand. He stands a long while looking into the prisoner's face.

"Is it You? You?" And, receiving no answer, he quickly adds: "Do not answer. What could You say? I know too well what You would say. Why have You come to hinder us?"

## The accusation

"In the desert," says the old man, "the wise spirit offered You three things, and You refused them all. He said: turn these stones into bread, and mankind will run after You like a grateful flock. But You did not want to take away their freedom. What sort of freedom is it, You thought, if obedience is bought with bread?

"But do You know what You did? There is nothing more tempting for man than freedom of conscience, and nothing more painful. You came with empty hands and a promise that they, in their simplicity, cannot even understand. They will bring their freedom to our feet and say: 'Make us slaves, but feed us.' For they are weak, and there is no care so constant and so tormenting as to find quickly someone to bow to.

"There are three powers that can hold these feeble rebels captive for their own happiness: miracle, mystery and authority. You rejected all three. You would not throw Yourself down from the temple; You did not come down from the cross when they shouted. You longed for love that is free, not for the raptures of a slave. You thought too highly of people!

"We have corrected Your work. We shall give them quiet, humble happiness, the happiness of the weak creatures they are. They will work, but in their free hours we shall make their life like a children's game, with songs. We shall decide for them, and they will bring us the most painful secrets of their conscience, and be glad, for it will save them from deciding for themselves. Millions will be happy, all but the few who rule them. For we, who keep the secret, we alone shall be unhappy.

"Know that I too was in the desert; I too lived on roots; I too prized freedom. But I woke up and would not serve madness. Tomorrow You will see that obedient flock run to heap coals on Your fire. For if anyone has deserved our fire, it is You. Tomorrow I shall burn You."

## The answer

The Inquisitor falls silent. He waits. The prisoner's silence weighs on him. All this time He has listened, looking straight into his eyes with quiet attention, and clearly does not wish to object. The old man longs for Him to say something, however bitter, however terrible.

But He suddenly comes up to the old man without a word and softly kisses him on his bloodless, ninety-year-old lips. That is the whole answer.

The old man shudders. Something stirs at the corners of his mouth. He goes to the door, opens it and says: "Go, and do not come again. Never, never!" And he lets Him out into the dark streets of the city.

"And the old man?" asked Alyosha.

"The kiss burns in his heart," said Ivan, "but he holds to his idea."

## Words to know

- **the Inquisition**: church courts that hunted and punished people for "wrong" belief
- **conscience**: the inner sense of right and wrong
- **compassion**: feeling another's pain as your own
- **to hinder**: to get in somebody's way

## Think about it

1. The Inquisitor says he loves mankind more truly than the prisoner does. Where do you see love in his speech, and where contempt?
2. Why does Dostoevsky give the accuser hundreds of words and the prisoner only a kiss?`,
      hy: `Այս լեգենդը ռուս գրող Ֆյոդոր Դոստոևսկու (1821–1881) «Կարամազով եղբայրներ» վեպի (1879–1880) գլուխներից է։ Կասկածող Իվանն այն պատմում է կրտսեր եղբորը՝ վանքում ապրող Ալյոշային։ Այստեղ լեգենդը վերապատմված է և շատ կրճատված։

## Բանտարկյալը

— Պատմությունս տեղի է ունենում Իսպանիայում,— ասաց Իվանը,— Սևիլյայում, հավատաքննության ամենասոսկալի ժամանակներում, երբ Աստծո փառքի համար ամեն օր խարույկներ էին վառվում։ Եվ ահա այնտեղ եկավ Նա։ Ոչ թե երկնային փառքով, ինչպես խոստացված էր ժամանակների վերջի համար. ո՛չ, Նա միայն ուզում էր մի պահ այցելել իր զավակներին։ Եկավ լուռ, աննկատ, բայց, որքան էլ տարօրինակ է, բոլորը ճանաչեցին Նրան։

Մարդիկ ձգվում են դեպի Նա, շրջապատում, հետևում Նրան։ Նա լուռ քայլում է նրանց մեջ՝ անսահման կարեկցանքի մեղմ ժպիտով։ Մանկուց կույր մի ծերունի աղաղակում է և տեսնում։ Երեխաները ծաղիկներ են նետում Նրա ոտքերի առաջ։ Տաճարի աստիճաններով մի փոքրիկ սպիտակ դագաղ են ներս տանում, և մայրն ընկնում է Նրա առաջ։ Նրա շուրթերը կամաց մի բառ են ասում, և աղջիկը նստում է՝ սպիտակ վարդերը ձեռքին, ու զարմացած շուրջը նայում։

Հենց այդ պահին հրապարակով անցնում է Մեծ հավատաքննիչը։ Նա գրեթե իննսուն տարեկան է, բարձրահասակ, ուղիղ մեջքով, փոս ընկած աչքերով, որոնց մեջ դեռ կայծ կա։ Նա ամեն ինչ տեսել է։ Մեկնում է մատը և պահակներին հրամայում բռնել Նրան։ Եվ ժողովուրդն այնքան է սովոր հնազանդվել, որ ամբոխը ճեղքվում է, հետո մի մարդու պես գետնին խոնարհվում ծերունու առաջ։

Իջնում է գիշերը՝ տոթ ու անշունչ։ Բանտի խավարում բացվում է երկաթե դուռը, և ծերունին ներս է մտնում մենակ, լապտերը ձեռքին։ Երկար կանգնած նայում է բանտարկյալի դեմքին։

— Դո՞ւ ես։ Դո՞ւ։ — Եվ պատասխան չստանալով՝ շտապ ավելացնում է.— Մի՛ պատասխանիր։ Ի՞նչ կարող ես ասել։ Շատ լավ գիտեմ, թե ինչ կասես։ Ինչո՞ւ ես եկել մեզ խանգարելու։

## Մեղադրանքը

— Անապատում,— ասում է ծերունին,— իմաստուն ոգին Քեզ երեք բան առաջարկեց, և Դու երեքն էլ մերժեցիր։ Նա ասաց՝ այս քարերը հաց դարձրու, և մարդկությունը երախտապարտ հոտի պես կվազի Քո ետևից։ Բայց Դու չուզեցիր նրանցից խլել ազատությունը։ Այդ ի՞նչ ազատություն է, մտածեցիր Դու, եթե հնազանդությունը հացով է գնված։

Բայց գիտե՞ս, թե ինչ արեցիր։ Մարդու համար չկա ավելի գայթակղիչ բան, քան խղճի ազատությունը, և չկա ավելի տանջալի բան։ Դու եկար դատարկ ձեռքերով և մի խոստումով, որը նրանք իրենց պարզամտությամբ հասկանալ անգամ չեն կարող։ Նրանք իրենց ազատությունը կբերեն մեր ոտքերի տակ և կասեն. «Ստրուկ դարձրեք մեզ, միայն թե կերակրեք»։ Որովհետև թույլ են, և չկա ավելի մշտական ու տանջող հոգս, քան արագ գտնել մեկին, որի առաջ կարելի է խոնարհվել։

Երեք ուժ կա, որ կարող է այդ տկար ըմբոստներին գերել հենց իրենց երջանկության համար՝ հրաշքը, խորհուրդը և հեղինակությունը։ Դու երեքն էլ մերժեցիր։ Տաճարի բարձունքից Քեզ ցած չնետեցիր, խաչից չիջար, երբ նրանք գոռում էին։ Դու ազատ սեր էիր ուզում և ոչ թե ստրուկի հիացմունք։ Չափազա՜նց բարձր կարծիքի էիր մարդկանց մասին։

Մենք ուղղեցինք Քո գործը։ Մենք նրանց խաղաղ, խոնարհ երջանկություն կտանք՝ թույլ արարածների երջանկություն։ Նրանք կաշխատեն, բայց ազատ ժամերին նրանց կյանքը մանկական խաղ կդարձնենք՝ երգերով։ Մենք կորոշենք նրանց փոխարեն, և նրանք մեզ կբերեն իրենց խղճի ամենածանր գաղտնիքներն ու կուրախանան, որովհետև ազատված կլինեն ինքնուրույն որոշելու տանջանքից։ Միլիոնավոր մարդիկ երջանիկ կլինեն՝ բացի այն քչերից, որոնք կառավարում են նրանց։ Որովհետև միայն մենք՝ գաղտնիքը պահողներս, դժբախտ կլինենք։

Իմացի՛ր, ես էլ եմ եղել անապատում, ես էլ եմ արմատներով սնվել, ես էլ եմ փայփայել ազատությունը։ Բայց սթափվեցի և չուզեցի ծառայել խելագարությանը։ Վաղը կտեսնես, թե այդ հնազանդ հոտն ինչպես է վազելու ածուխ լցնել Քո խարույկին։ Որովհետև եթե մեկն արժանի է մեր կրակին, ապա Դու ես։ Վաղը Քեզ կայրեմ։

## Պատասխանը

Հավատաքննիչը լռում է։ Սպասում է։ Բանտարկյալի լռությունը ճնշում է նրան։ Այս ամբողջ ընթացքում Նա լսել է՝ հանդարտ ուշադրությամբ ուղիղ նրա աչքերին նայելով, և, երևում է, չի ուզում առարկել։ Ծերունին կուզեր, որ Նա մի բան ասեր՝ թեկուզ դառը, թեկուզ սարսափելի։

Բայց Նա հանկարծ լուռ մոտենում է ծերունուն և կամաց համբուրում նրա անարյուն, իննսունամյա շուրթերը։ Ահա և ամբողջ պատասխանը։

Ծերունին ցնցվում է։ Ինչ-որ բան շարժվում է նրա շուրթերի անկյուններում։ Նա գնում է դեպի դուռը, բացում այն և ասում. «Գնա և այլևս մի՛ արի։ Երբե՛ք, երբե՛ք»։ Եվ Նրան բաց է թողնում քաղաքի մութ փողոցները։

— Իսկ ծերունի՞ն,— հարցրեց Ալյոշան։

— Համբույրն այրում է նրա սիրտը,— ասաց Իվանը,— բայց նա մնում է իր գաղափարին։

## Բառեր

- **հավատաքննություն**՝ եկեղեցական դատարաններ, որոնք հետապնդում և պատժում էին «սխալ» հավատի համար
- **խիղճ**՝ լավն ու վատը տարբերող ներքին զգացում
- **կարեկցանք**՝ ուրիշի ցավն իբրև սեփականը զգալը
- **ըմբոստ**՝ հնազանդվել չցանկացող

## Մտածիր

1. Հավատաքննիչն ասում է, թե ինքն ավելի իրական սիրով է սիրում մարդկությունը։ Նրա խոսքում որտե՞ղ ես տեսնում սեր, և որտե՞ղ՝ արհամարհանք։
2. Ինչո՞ւ է Դոստոևսկին մեղադրողին հարյուրավոր բառեր տալիս, իսկ բանտարկյալին՝ միայն մի համբույր։`,
      ru: `Эта легенда — глава романа «Братья Карамазовы» (1879–1880) Фёдора Михайловича Достоевского (1821–1881). Сомневающийся Иван рассказывает её младшему брату Алёше, послушнику монастыря. Здесь она дана в пересказе и с большими сокращениями; читая роман, ты найдёшь её в пятой книге.

## Пленник

— Действие у меня в Испании, — сказал Иван, — в Севилье, в самое страшное время инквизиции, когда во славу Божию каждый день горели костры. И вот туда пришёл Он. Не в небесной славе, как обещано в конце времён, — нет, Он лишь захотел на мгновение посетить детей своих. Он появился тихо, незаметно, и, странное дело, все узнали Его.

Люди тянутся к Нему, окружают Его, идут следом. Он молча проходит среди них с кроткой улыбкой бесконечного сострадания. Старик, слепой с детства, вскрикивает — и видит. Дети бросают перед Ним цветы. На ступени собора вносят белый детский гробик; мать падает к Его ногам. Губы Его тихо произносят одно слово, и девочка садится, держа в руках белые розы, и удивлённо смотрит вокруг.

В эту самую минуту через площадь проходит великий инквизитор. Ему почти девяносто; он высок и прям, глаза его запали, но в них ещё тлеет искра. Он всё видел. Он простирает перст и велит страже взять Его. И так привык народ повиноваться, что толпа раздвигается, а потом вся, как один человек, склоняется до земли перед стариком.

Наступает ночь, горячая и бездыханная. Во мраке тюрьмы открывается железная дверь, и старик входит один, со светильником в руке. Он долго всматривается в лицо пленника.

— Это ты? Ты? — И, не получая ответа, быстро прибавляет: — Не отвечай. Да и что ты мог бы сказать? Я слишком знаю, что ты скажешь. Зачем ты пришёл нам мешать?

## Обвинение

— В пустыне, — говорит старик, — мудрый дух предложил тебе три вещи, и ты отверг все три. Он сказал: обрати эти камни в хлебы, и человечество побежит за тобой, как благодарное стадо. Но ты не захотел отнять у людей свободу. Какая же это свобода, рассудил ты, если послушание куплено хлебом?

А знаешь ли ты, что ты сделал? Нет для человека ничего соблазнительнее свободы совести, но нет и ничего мучительнее. Ты пришёл с пустыми руками и с обещанием, которого они, в простоте своей, и понять не могут. Они сами принесут свою свободу к ногам нашим и скажут: «Поработите нас, только накормите». Ибо они слабы, и нет у них заботы постояннее и мучительнее, чем поскорее найти того, перед кем преклониться.

Есть три силы, способные пленить этих малосильных бунтовщиков для их же счастья: чудо, тайна и авторитет. Ты отверг и то, и другое, и третье. Ты не бросился вниз с храма, не сошёл с креста, когда тебе кричали. Ты жаждал свободной любви, а не восторгов невольника. Ты слишком высоко судил о людях!

Мы исправили твой труд. Мы дадим им тихое, смиренное счастье слабых существ. Они будут трудиться, но в свободные часы мы устроим им жизнь как детскую игру, с песнями. Мы станем решать за них, и они понесут нам самые мучительные тайны своей совести и будут рады, потому что это избавит их от муки решать самим. И будут счастливы миллионы — все, кроме тех немногих, кто ими управляет. Ибо лишь мы, хранящие тайну, будем несчастны.

Знай: и я был в пустыне, и я питался кореньями, и я дорожил свободой. Но я очнулся и не захотел служить безумию. Завтра ты увидишь, как это послушное стадо бросится подгребать угли к твоему костру. Ибо если кто заслужил наш костёр, то это ты. Завтра я сожгу тебя.

## Ответ

Инквизитор умолкает. Он ждёт. Молчание пленника ему тяжело. Всё это время Он слушал, глядя старику прямо в глаза тихо и внимательно, и, видно, не желал возражать. Старику хотелось бы, чтобы тот сказал что-нибудь, пусть горькое, пусть страшное.

Но Он вдруг молча приближается к старику и тихо целует его в бескровные девяностолетние уста. Вот и весь ответ.

Старик вздрагивает. Что-то шевельнулось в уголках его губ. Он идёт к двери, отворяет её и говорит: «Ступай и не приходи более. Никогда, никогда!» И выпускает Его на тёмные улицы города.

— А старик? — спросил Алёша.

— Поцелуй горит на его сердце, — сказал Иван, — но он остаётся в прежней идее.

## Слова

- **инквизиция** — церковные суды, преследовавшие людей за «неправильную» веру
- **совесть** — внутреннее чувство добра и зла
- **перст** — палец (высокое, устаревшее слово)
- **невольник** — раб, человек, лишённый свободы

## Подумай

1. Инквизитор уверен, что любит людей вернее, чем пленник. Где в его речи ты видишь любовь, а где презрение?
2. Почему Достоевский даёт обвинителю сотни слов, а пленнику — один поцелуй?`,
    },
    [
      q(t("In Dostoevsky's legend of the Grand Inquisitor, what does the old man reproach his prisoner with?", "Դոստոևսկու «Մեծ հավատաքննիչը» լեգենդում ինչի՞ համար է ծերունին կշտամբում բանտարկյալին։", "В чём упрекает пленника старик в легенде Достоевского о великом инквизиторе?"), [t("He promised people too much bread", "Մարդկանց չափից շատ հաց է խոստացել", "Он обещал людям слишком много хлеба"), t("He wanted to rule Seville", "Ուզել է իշխել Սևիլյային", "Он хотел править Севильей"), t("He left people a freedom they are too weak to bear", "Մարդկանց թողել է ազատություն, որը նրանք թույլ են կրելու համար", "Он оставил людям свободу, для которой они слишком слабы")], 2, t("For the Inquisitor, freedom of conscience is a torment that most people would gladly give away.", "Հավատաքննիչի համար խղճի ազատությունը տանջանք է, որից մարդկանց մեծ մասը սիրով կհրաժարվեր։", "Для инквизитора свобода совести — мука, от которой большинство охотно откажется.")),
      q(t("Which three powers, according to Dostoevsky's Grand Inquisitor, keep people obedient?", "Ըստ Դոստոևսկու Մեծ հավատաքննիչի՝ ո՞ր երեք ուժերն են մարդկանց հնազանդ պահում։", "Какие три силы, по словам великого инквизитора у Достоевского, удерживают людей в послушании?"), [t("Miracle, mystery and authority", "Հրաշքը, խորհուրդը և հեղինակությունը", "Чудо, тайна и авторитет"), t("Law, money and war", "Օրենքը, փողը և պատերազմը", "Закон, деньги и война"), t("Love, hope and memory", "Սերը, հույսը և հիշողությունը", "Любовь, надежда и память"), t("Reason, science and work", "Բանականությունը, գիտությունը և աշխատանքը", "Разум, наука и труд")], 0, t("He says the prisoner rejected all three because he wanted love that is free.", "Նա ասում է, որ բանտարկյալը երեքն էլ մերժել է, քանի որ ազատ սեր էր ուզում։", "По его словам, пленник отверг все три, потому что хотел свободной любви.")),
      q(t("How does the prisoner answer the Grand Inquisitor's accusation in Dostoevsky's legend?", "Ինչպե՞ս է բանտարկյալը պատասխանում մեղադրանքին Դոստոևսկու «Մեծ հավատաքննիչը» լեգենդում։", "Как пленник отвечает на обвинение в легенде Достоевского о великом инквизиторе?"), [t("He proves the old man wrong, point by point", "Կետ առ կետ հերքում է ծերունուն", "По пунктам опровергает старика"), t("He silently kisses him", "Լուռ համբուրում է նրան", "Молча целует его"), t("He curses the city", "Անիծում է քաղաքը", "Проклинает город")], 1, t("Compassion takes the place of argument: he answers the man, not the speech.", "Փաստարկի տեղը կարեկցանքն է գրավում. նա պատասխանում է մարդուն, ոչ թե ճառին։", "Место спора занимает сострадание: он отвечает человеку, а не речи.")),
      q(t("At the end of Dostoevsky's Grand Inquisitor legend, 'the kiss burns in his heart, but he holds to his idea'. What does this suggest about the old man?", "Դոստոևսկու լեգենդի վերջում համբույրն այրում է Մեծ հավատաքննիչի սիրտը, բայց նա մնում է իր գաղափարին։ Ի՞նչ է սա հուշում ծերունու մասին։", "В конце легенды Достоевского поцелуй горит на сердце великого инквизитора, но он остаётся в прежней идее. Что это говорит о старике?"), [t("He has understood nothing at all", "Նա ընդհանրապես ոչինչ չի հասկացել", "Он совсем ничего не понял"), t("He is going to give up his office", "Նա պատրաստվում է թողնել իր պաշտոնը", "Он собирается оставить должность"), t("He is only pretending to be moved", "Նա միայն ձևացնում է, թե հուզված է", "Он лишь притворяется растроганным"), t("He is torn: his heart is touched, his mind does not give in", "Նա երկփեղկված է. սիրտը հուզվել է, միտքը չի զիջում", "Он расколот: сердце тронуто, а ум не сдаётся")], 3, t("Dostoevsky leaves him divided between feeling and conviction.", "Դոստոևսկին նրան թողնում է զգացմունքի և համոզմունքի միջև պառակտված։", "Достоевский оставляет его разделённым между чувством и убеждением.")),
    ],
    25,
  ),
  lesson(
    "the-fool-raffi",
    ["The Fool: the messenger of Bayazet — Raffi", "Խենթը. Բայազետի սուրհանդակը — Րաֆֆի", "Безумец: гонец из Баязета — Раффи"],
    {
      en: ["See how tension is built in an adventure scene", "Explain why the mask of a fool protects a brave man", "Tell history apart from legend and fiction"],
      hy: ["Տեսնել, թե ինչպես է արկածային տեսարանում լարվածություն ստեղծվում", "Բացատրել, թե խենթի դիմակն ինչու է պաշտպանում քաջին", "Տարբերել պատմությունը լեգենդից և հնարանքից"],
      ru: ["Увидеть, как создаётся напряжение в приключенческой сцене", "Объяснить, почему маска безумца защищает храбреца", "Отличать историю от легенды и вымысла"],
    },
    {
      en: `Raffi (the pen name of Hakob Melik-Hakobian, 1835–1888) was the most widely read Armenian novelist of his century. *The Fool* came out around 1880, soon after the Russo-Turkish war of 1877–1878. The siege of the fortress of Bayazet in 1877 is history; the messenger Vardan is Raffi's hero. This is a free, abridged retelling of the opening scene.

## Behind the walls

The fortress of Bayazet stood on its rock like a ship on a reef, and the sea round it was made of tents. For days the guns had not been silent. Inside the walls were a small Russian garrison, some Armenian volunteers and townspeople who had managed to run in before the gates were closed. They had come in haste. No one had thought about water.

The spring was outside. At night men let themselves down the wall with leather bags, and those who came back were thanked, and those who did not were not mentioned. By day the sun stood over the yard and people licked the cool side of the stones.

The commandant had the garrison called together. His face was black with powder.

"I will not deceive you," he said. "We have bread for a very few days, and water for fewer. General Ter-Ghukasov does not know how it is with us. If he knew, he would come. Somebody must carry him a message. Through that." And he pointed over the wall.

Nobody looked where he pointed. They all knew what was there: thousands of horsemen, fires so close to one another that at night the valley seemed paved with them.

"I do not order it," said the commandant. "I cannot order a man to go to certain death. I ask."

There was silence. It was not the silence of cowards. Each of these men would have died on the wall that same hour with a rifle in his hands. But to go alone, unarmed, among the enemy, and die unseen, that was another thing.

"Give me the paper," someone said.

A young man pushed his way out of the ranks. He was tall, broad in the shoulder, with a merry, insolent look, as if he had been asked to go for tobacco.

"Your name?"

"Vardan."

"Do you know what they do with a messenger if they find one?"

"I know what they do with a clever one," said Vardan. "Give me half an hour, sir."

## The madman

Half an hour later a shout of laughter was heard in the yard, the first in many days. Among the soldiers a madman was hopping on one leg. His coat was sewn together from rags of every colour, a ridiculous cap sat on the back of his head, his face was smeared, his mouth hung open. He bowed to a dead horse, asked after its health and scolded it for not answering.

"Who let this poor wretch in?" said the commandant angrily.

The madman straightened his back. For a moment the merry, insolent eyes looked out of the dirty face.

"If you did not know me, sir," he said softly, "they will not either."

The commandant took off his cap. Then he embraced him.

They hid the message in the lining of his rags and let him down from the wall in the dark. For a while those above heard the pebbles roll. Then, from the very middle of the enemy's camp, came a song: a wild, senseless song, sung at the top of a man's voice.

"They have caught him," whispered a soldier.

"No," said another. "He has caught them."

It was so. A man who creeps is stopped; a man who dances is given room. The guards sprang up with their weapons, saw a scarecrow turning cartwheels round their fire and fell about with laughter. He begged for a bone and quarrelled over it with a dog, and let the dog win. He told a grey-bearded chief that he, Vardan, was the king of the crows and could not stay long, for his people were waiting for supper. Somebody threw a stone at him, somebody a piece of bread. An old warrior carefully stepped out of his way: a madman, people said, is in God's keeping, and to hurt him brings bad luck.

And all that night, laughing, falling, singing, the king of the crows moved from fire to fire, and each fire was a little further from the fortress than the last.

When the last of them was behind him he stopped singing. The steppe was grey; a lark had begun. He felt the lining of his coat with his fingers. Then the fool wiped his face with his sleeve and began to run.

The general read the message standing. He looked at the ragged figure before him, at the bleeding feet.

"What reward do you want?"

"That you should hurry," said Vardan.

## Words to know

- **garrison**: soldiers who guard a fortress
- **siege**: surrounding a fortress so that nobody can get in or out
- **commandant**: the officer in charge of a fortress
- **insolent**: bold and without respect

## Think about it

1. Raffi called the whole novel *The Fool*. Who is really foolish here, and in whose eyes?
2. In dark times, why might a writer show his people a man who laughs?`,
      hy: `Րաֆֆին (Հակոբ Մելիք-Հակոբյան, 1835–1888) իր դարի ամենաընթերցված հայ վիպասանն էր։ «Խենթը» լույս տեսավ մոտ 1880 թվականին՝ 1877–1878 թվականների ռուս-թուրքական պատերազմից քիչ անց։ Բայազետի բերդի 1877 թվականի պաշարումը պատմական իրողություն է, իսկ սուրհանդակ Վարդանը Րաֆֆու հերոսն է։ Սա վեպի սկզբի ազատ և կրճատված վերապատմումն է։

## Պարիսպներից ներս

Բայազետի բերդը կանգնած էր իր ժայռին, ինչպես խութին նստած նավ, իսկ շուրջը վրանների ծով էր։ Օրերով թնդանոթները չէին լռում։ Պարիսպներից ներս մի փոքրիկ ռուսական կայազոր էր, հայ կամավորներ և քաղաքացիներ, որոնք հասցրել էին ներս վազել, մինչև դարպասները կփակվեին։ Շտապ էին եկել։ Ջրի մասին ոչ ոք չէր մտածել։

Աղբյուրը դրսում էր։ Գիշերները մարդիկ կաշվե տիկերով իջնում էին պարսպից. վերադարձողներին շնորհակալություն էին հայտնում, չվերադարձողների մասին լռում էին։ Ցերեկը արևը կանգնում էր բակի վրա, և մարդիկ լիզում էին քարերի զով կողմը։

Բերդապետը հավաքեց կայազորը։ Նրա դեմքը սևացել էր վառոդից։

— Ձեզ չեմ խաբի,— ասաց նա։— Հաց ունենք շատ քիչ օրերի, ջուր՝ ավելի քիչ։ Գեներալ Տեր-Ղուկասովը չգիտի մեր վիճակը։ Եթե իմանար, կգար։ Մեկը պետք է նրան լուր հասցնի։ Ահա դրա միջով։— Եվ նա ցույց տվեց պարսպից այն կողմ։

Ոչ ոք չնայեց այնտեղ։ Բոլորն էլ գիտեին, թե ինչ կա. հազարավոր ձիավորներ, իրար այնքան մոտ խարույկներ, որ գիշերը թվում էր, թե ձորը կրակով է սալարկված։

— Ես չեմ հրամայում,— ասաց բերդապետը։— Մարդուն չեմ կարող հրամայել, որ գնա ստույգ մահվան։ Ես խնդրում եմ։

Լռություն տիրեց։ Դա վախկոտների լռություն չէր։ Այդ մարդկանցից ամեն մեկը պատրաստ էր նույն ժամին զենքը ձեռքին մեռնել պարսպի վրա։ Բայց գնալ մենակ, անզեն, թշնամու մեջ և մեռնել այնպես, որ ոչ ոք չտեսնի, ուրիշ բան էր։

— Թուղթն ի՛նձ տվեք,— ասաց մեկը։

Շարքերից դուրս եկավ մի երիտասարդ՝ բարձրահասակ, լայնաթիկունք, այնպիսի ուրախ ու հանդուգն հայացքով, կարծես ծխախոտի էին ուղարկում։

— Անո՞ւնդ։

— Վարդան։

— Գիտե՞ս, թե ինչ են անում սուրհանդակին, երբ բռնում են։

— Գիտեմ, թե ինչ են անում խելացի՛ սուրհանդակին,— ասաց Վարդանը։— Կես ժամ տվեք ինձ։

## Խենթը

Կես ժամ հետո բակում ծիծաղ պայթեց՝ առաջինը շատ օրերի մեջ։ Զինվորների մեջտեղում մի խենթ էր ցատկոտում մեկ ոտքի վրա։ Հագուստը կարկատված էր գույնզգույն լաթերից, ծոծրակին մի ծիծաղելի գլխարկ էր նստած, դեմքը մրոտ էր, բերանը՝ բաց։ Նա գլուխ տվեց մի սատկած ձիու, հարցրեց նրա առողջությունը և նախատեց, որ չի պատասխանում։

— Այս թշվառին ո՞վ է ներս թողել,— բարկացավ բերդապետը։

Խենթը մեջքն ուղղեց։ Մի ակնթարթ կեղտոտ դեմքի միջից նայեցին նույն ուրախ ու հանդուգն աչքերը։

— Եթե դո՛ւք ինձ չճանաչեցիք,— կամաց ասաց նա,— նրանք էլ չեն ճանաչի։

Բերդապետը հանեց գլխարկը։ Հետո գրկեց նրան։

Թուղթը թաքցրին լաթերի աստառի մեջ և մթության մեջ նրան պարսպից իջեցրին։ Վերևում կանգնածները որոշ ժամանակ լսում էին խճաքարերի գլորվելը։ Հետո թշնամու բանակատեղիի հենց կենտրոնից երգ լսվեց՝ վայրենի, անմիտ մի երգ, որ մեկը երգում էր ամբողջ ձայնով։

— Բռնեցին նրան,— շշնջաց մի զինվոր։

— Չէ,— ասաց մյուսը։— Ի՛նքը բռնեց նրանց։

Այդպես էլ կար։ Սողացողին կանգնեցնում են, պարողին ճանապարհ են տալիս։ Պահակները զենքերով վեր թռան, տեսան մի խրտվիլակ, որը գլուխկոնծի էր տալիս իրենց կրակի շուրջը, և ծիծաղից թուլացան։ Նա ոսկոր մուրաց, այդ ոսկորի համար կռվեց մի շան հետ և թողեց, որ շունը հաղթի։ Մի ալեմորուս ցեղապետի հայտնեց, թե ինքն ագռավների թագավորն է և երկար մնալ չի կարող, որովհետև ժողովուրդը ընթրիքի է սպասում։ Մեկը նրա վրա քար նետեց, մյուսը՝ մի կտոր հաց։ Մի ծեր ռազմիկ էլ զգուշությամբ ճանապարհ տվեց. ասում էին՝ խենթն Աստծո հովանու տակ է, նրան վնասելը դժբախտություն է բերում։

Եվ ամբողջ գիշեր ծիծաղելով, ընկնելով, երգելով՝ ագռավների թագավորը գնում էր կրակից կրակ, և ամեն կրակը մի քիչ ավելի հեռու էր բերդից, քան նախորդը։

Երբ վերջինն էլ ետևում մնաց, նա դադարեց երգել։ Դաշտը գորշ էր, մի արտույտ արդեն սկսել էր իր երգը։ Նա մատներով շոշափեց աստառը։ Հետո խենթը թևքով սրբեց դեմքը և սկսեց վազել։

Գեներալը նամակը կարդաց կանգնած։ Նայեց իր առաջ կանգնած ցնցոտիավոր մարդուն, նրա արյունոտ ոտքերին։

— Ի՞նչ պարգև ես ուզում։

— Որ շտապեք,— ասաց Վարդանը։

## Բառեր

- **կայազոր**՝ բերդը պահպանող զորք
- **պաշարում**՝ բերդը շրջապատելը, որ ոչ ոք չկարողանա մտնել կամ դուրս գալ
- **սուրհանդակ**՝ լուր կամ նամակ տանող մարդ
- **խրտվիլակ**՝ թռչուններին վախեցնելու համար դրված տիկնիկ

## Մտածիր

1. Րաֆֆին ամբողջ վեպն անվանել է «Խենթը»։ Այստեղ իրականում ո՞վ է խենթ, և ո՞ւմ աչքում։
2. Ինչո՞ւ կարող է գրողը ծանր ժամանակներում իր ժողովրդին ցույց տալ մի մարդու, որը ծիծաղում է։`,
      ru: `Раффи (Акоп Мелик-Акопян, 1835–1888) был самым читаемым армянским романистом своего века. Роман «Безумец» («Хент») вышел около 1880 года, вскоре после Русско-турецкой войны 1877–1878 годов. Осада крепости Баязет в 1877 году — история, а гонец Вардан — герой Раффи. Перед тобой свободный сокращённый пересказ первых сцен.

## За стенами

Крепость Баязет стояла на своей скале, как корабль на рифе, и море вокруг неё было из палаток. Который день не умолкали пушки. За стенами укрылись небольшой русский гарнизон, армянские добровольцы и горожане, успевшие вбежать прежде, чем закрыли ворота. Бежали в спешке. О воде никто не подумал.

Родник остался снаружи. По ночам люди спускались со стены с кожаными мехами; тех, кто возвращался, благодарили, о тех, кто не вернулся, молчали. Днём солнце стояло над двором, и люди лизали прохладный бок камней.

Комендант собрал гарнизон. Лицо его почернело от пороха.

— Не стану вас обманывать, — сказал он. — Хлеба у нас на считаные дни, воды и того меньше. Генерал Тер-Гукасов не знает, каково нам. Знал бы — пришёл. Кто-то должен доставить ему донесение. Вот через это. — И он показал за стену.

Никто не посмотрел туда. Все и так знали, что там: тысячи всадников и костры, такие частые, что ночью долина казалась вымощенной огнём.

— Я не приказываю, — сказал комендант. — Нельзя приказать человеку идти на верную смерть. Я прошу.

Стало тихо. Это не было молчание трусов. Каждый из них в тот же час умер бы на стене с ружьём в руках. Но пойти одному, без оружия, в стан врага и погибнуть так, что никто не увидит, — это совсем другое.

— Дайте бумагу мне, — сказал кто-то.

Из рядов протиснулся молодой человек, высокий, широкоплечий, с таким весёлым и дерзким взглядом, будто его посылали за табаком.

— Имя?

— Вардан.

— Знаешь, что они делают с гонцом, если поймают?

— Знаю, что они делают с умным гонцом, — ответил Вардан. — Дайте мне полчаса.

## Безумец

Через полчаса во дворе грянул хохот, первый за много дней. Среди солдат прыгал на одной ноге сумасшедший. Кафтан его был сшит из лоскутьев всех цветов, на затылке сидела нелепая шапка, лицо было вымазано, рот открыт. Он поклонился павшей лошади, справился о её здоровье и отчитал её за то, что не отвечает.

— Кто впустил этого несчастного? — рассердился комендант.

Сумасшедший выпрямился. На мгновение с грязного лица глянули те же весёлые, дерзкие глаза.

— Если уж вы меня не узнали, — тихо сказал он, — то и они не узнают.

Комендант снял фуражку. Потом обнял его.

Бумагу зашили в подкладку лохмотьев и в темноте спустили Вардана со стены. Какое-то время наверху слышали, как катятся камешки. А потом из самой середины вражеского лагеря донеслась песня — дикая, бессмысленная, во всё горло.

— Поймали его, — прошептал один солдат.

— Нет, — ответил другой. — Это он их поймал.

Так и было. Того, кто крадётся, останавливают; тому, кто пляшет, дают место. Часовые вскочили с оружием, увидели пугало, которое колесом ходило вокруг их костра, и покатились со смеху. Он выпросил кость, подрался из-за неё с собакой и дал собаке победить. Седобородому вождю объявил, что он, Вардан, — вороний царь и долго гостить не может: подданные ждут ужина. Один швырнул в него камнем, другой куском хлеба. А старый воин осторожно уступил ему дорогу: безумный, говорили люди, под защитой Бога, и обидеть его — к несчастью.

И всю ночь, хохоча, падая, распевая, вороний царь шёл от костра к костру, и каждый следующий костёр был чуть дальше от крепости.

Когда и последний остался позади, он перестал петь. Степь была серой, уже завёл песню жаворонок. Он нащупал пальцами подкладку. Потом безумец вытер лицо рукавом и побежал.

Генерал прочёл донесение стоя. Посмотрел на оборванца перед собой, на его сбитые в кровь ноги.

— Какой ты хочешь награды?

— Чтобы вы поторопились, — сказал Вардан.

## Слова

- **гарнизон** — войско, охраняющее крепость
- **осада** — окружение крепости, чтобы никто не мог войти и выйти
- **донесение** — военное сообщение начальнику
- **мех (кожаный)** — мешок из шкуры для воды или вина

## Подумай

1. Раффи назвал весь роман «Безумец». Кто здесь на самом деле безумен и в чьих глазах?
2. Зачем писателю в тяжёлое время показывать своему народу человека, который смеётся?`,
    },
    [
      q(t("In Raffi's 'The Fool', why does Vardan dress up as a madman?", "Րաֆֆու «Խենթը» վեպում Վարդանն ինչո՞ւ է խենթի կերպարանք ընդունում։", "Почему в романе Раффи «Безумец» Вардан переодевается сумасшедшим?"), [t("To cheer up the soldiers before the battle", "Որ մարտից առաջ ուրախացնի զինվորներին", "Чтобы развеселить солдат перед боем"), t("To escape from the siege and save himself", "Որ փախչի պաշարումից ու փրկվի", "Чтобы бежать из осады и спастись"), t("Because the commandant ordered it", "Որովհետև բերդապետն է հրամայել", "Потому что так приказал комендант"), t("Because nobody suspects or harms a madman", "Որովհետև խենթին ոչ ոք չի կասկածում և չի վնասում", "Потому что безумца не подозревают и не трогают")], 3, t("His noise and folly hide him better than silence would.", "Աղմուկն ու խենթությունը նրան ավելի լավ են թաքցնում, քան լռությունը։", "Шум и дурачество скрывают его лучше, чем тишина.")),
      q(t("In Raffi's 'The Fool', what does it prove when the commandant does not recognise the disguised Vardan?", "Րաֆֆու «Խենթը» վեպում բերդապետը չի ճանաչում կերպարանափոխված Վարդանին։ Ի՞նչ է դա ապացուցում։", "В «Безумце» Раффи комендант не узнаёт переодетого Вардана. Что это доказывает?"), [t("That the disguise can deceive the enemy too", "Որ կերպարանափոխությունը կխաբի նաև թշնամուն", "Что маскировка обманет и врага"), t("That the commandant is careless", "Որ բերդապետն անուշադիր է", "Что комендант невнимателен"), t("That Vardan is really ill", "Որ Վարդանն իսկապես հիվանդ է", "Что Вардан и вправду болен")], 0, t("Vardan says so himself: if you did not know me, they will not either.", "Վարդանն ինքն է ասում. եթե դուք չճանաչեցիք, նրանք էլ չեն ճանաչի։", "Вардан сам это говорит: раз не узнали вы, не узнают и они.")),
      q(t("In Raffi's 'The Fool', Vardan asks the general only 'that you should hurry'. What does this answer show?", "Րաֆֆու «Խենթը» վեպի հերոս Վարդանը գեներալից միայն մի պարգև է խնդրում՝ «որ շտապեք»։ Ի՞նչ է ցույց տալիս այս պատասխանը։", "В «Безумце» Раффи Вардан просит у генерала лишь одной награды: чтобы тот поторопился. Что показывает этот ответ?"), [t("He is afraid of the general", "Նա վախենում է գեներալից", "Он боится генерала"), t("He thinks of the besieged, not of himself", "Նա մտածում է պաշարվածների, ոչ թե իր մասին", "Он думает об осаждённых, а не о себе"), t("He is offended by the offer", "Նա վիրավորված է առաջարկից", "Его обидело предложение")], 1, t("The only reward he wants is that the fortress be saved in time.", "Միակ պարգևը, որ նա ուզում է, բերդի ժամանակին փրկվելն է։", "Единственная награда для него — чтобы крепость успели спасти.")),
      q(t("What is a siege?", "Ի՞նչ է պաշարումը։", "Что такое осада?"), [t("A secret message", "Գաղտնի հաղորդագրություն", "Тайное сообщение"), t("A meeting of officers", "Սպաների ժողով", "Собрание офицеров"), t("Surrounding a fortress to cut it off", "Բերդը շրջապատելն ու աշխարհից կտրելը", "Окружение крепости, чтобы отрезать её от мира")], 2, t("In a siege the defenders are cut off from food, water and help.", "Պաշարման ժամանակ պաշտպանները կտրված են սննդից, ջրից և օգնությունից։", "В осаде защитники отрезаны от еды, воды и помощи.")),
    ],
    25,
  ),
];
