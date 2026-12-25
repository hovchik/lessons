import { lesson, match, order, q, t, type LessonSeed } from "../../types";

export const stories: LessonSeed[] = [
  lesson(
    "mumu",
    ["Mumu — Ivan Turgenev", "Մումու — Իվան Տուրգենև", "Муму — Иван Тургенев"],
    {
      en: ["Understand what serfdom does to a person", "Read a silent hero through his actions", "Explain why Gerasim leaves"],
      hy: ["Հասկանալ, թե ինչ է անում մարդու հետ ճորտատիրությունը", "Լուռ հերոսին հասկանալ նրա արարքներով", "Բացատրել, թե ինչու է հեռանում Գերասիմը"],
      ru: ["Понять, что делает с человеком крепостное право", "Понять немого героя по его поступкам", "Объяснить, почему Герасим уходит"],
    },
    {
      en: `Ivan Turgenev (1818–1883) wrote "Mumu" in 1852, while under arrest, and it was printed in 1854. At that time millions of Russian peasants were serfs: they belonged to a landowner, who could order them about, sell them or give them away. The story is retold here for this app and strongly abridged.

It is a sad story. If you like, read it together with somebody.

## The story

In a grey house with white columns, in a distant street of Moscow, lived an old lady, a widow. Among her servants the most remarkable was the yard-keeper Gerasim, a giant of a man, deaf and mute from birth. The lady had taken him from his village, where he lived alone in a little hut and did the work of four. When he ploughed, it seemed that he was cutting open the breast of the earth alone, without the help of his horse.

They brought him to Moscow, bought him boots and a sheepskin coat, gave him a broom and a spade. At first he did not like his new life at all. He used to finish his work in half an hour, and then he would stand in the middle of the yard and stare at the passers-by, or go off into a corner, throw down the broom and lie for hours with his face to the ground, like a captured animal. But a man gets used to everything, and Gerasim got used to living in the city. He kept the yard clean, he guarded it well, and the servants respected and feared him.

He had one attachment, the quiet laundress Tatyana, whom everybody bullied. He protected her and gave her gingerbread and ribbons. But the lady took it into her head to marry Tatyana to the drunken shoemaker Kapiton. A year later they were sent away to a village. Gerasim gave Tatyana a red kerchief, walked with her cart as far as the river, and turned back.

It was getting towards evening. He walked slowly along the water and suddenly saw something floundering in the mud near the bank. He bent down. It was a small puppy, white with black spots, which could not climb out and was trembling all over. Gerasim picked it up with one hand, put it inside his coat and hurried home. He laid it on his bed, covered it with his heavy coat, brought some milk and gently pushed its little muzzle into the cup. The puppy began to drink greedily, snorting and choking. Gerasim looked and looked, and suddenly he laughed. All night he busied himself with it.

No mother cares for her child as Gerasim cared for his foundling. In eight months it had become a very pretty little dog with long ears, a feathery tail and large, expressive eyes. He called her Mumu, because that was the only sound he could make. She loved him alone and never left his side. She woke him in the morning by tugging at his coat, brought him his horse by the bridle, and guarded his brooms.

Another year passed so. Then one fine summer day the lady noticed Mumu under a bush in the garden.

"What a dear little dog! Bring her in!"

They brought Mumu into the drawing room. She was frightened and pressed herself against the wall. The lady stretched out her hand to stroke her, and Mumu bared her teeth. The lady drew back her hand and frowned. Her good mood was gone. Next morning she complained that some dog had not let her sleep all night. "What does a mute want with a dog? By this evening she must not be here."

The footman stole Mumu and sold her in the market. Gerasim searched for her all day. He asked everyone by signs, holding his hand low above the ground. He came back at night, dark as a stone. A whole day he did not show himself, and the next night, as he lay in the hay, he felt something pulling at his coat. Before him stood Mumu, with a bitten-off rope round her neck. A long cry of joy broke from his speechless breast.

He understood that people had taken her from him. By day he kept her locked up in his little room, and only at night did he take her out. But one night a drunken man lay down behind the fence, and Mumu barked. The lady had another fit of nerves. In the morning the servants came with sticks to Gerasim's door, and the steward explained to him by signs what the lady demanded. Gerasim looked at him, pointed to the dog, passed his hand round his own neck, as if tightening a noose, and struck himself on the chest: he would do it himself.

An hour later he came out in his best coat, leading Mumu on a string. In a tavern he ordered cabbage soup with meat, crumbled bread into it and put the plate on the floor. Mumu ate daintily. Two heavy tears rolled from his eyes. Then he went to the river, took a boat and rowed far out, beyond the city. He sat for a long time with his head bent over her. Mumu looked at him trustingly and wagged her tail. He turned away, closed his eyes and opened his hands. Gerasim heard nothing, neither her cry nor the splash of the water. For him the noisiest day was soundless.

That evening a giant with a bundle on his back was striding along the high road, away from Moscow. He walked with a kind of unbending courage, desperate and at the same time joyful. He was going home. The summer night was quiet and warm, and the wind from his native fields was blowing in his face.

Two days later he was in his village. He said a prayer, went to the elder, and next morning took a scythe and went to mow with the others.

In Moscow they missed him. The lady was angry, then said that she had no need of such an ungrateful man. Soon afterwards she died. And Gerasim still lives in his lonely hut, strong as before, and working for four as before. But since his return, people say, he keeps no dog.

## Words to know

- **serf** — a peasant who belonged to a landowner
- **mute** — unable to speak
- **steward** — the servant who manages the house
- **foundling** — a lost child or animal that somebody finds and brings up

## Think about it

1. Why does Gerasim obey the order about Mumu, and yet not stay in Moscow?
2. The lady never says that she is cruel, and hardly notices what she has done. Why is this frightening?`,
      hy: `Իվան Տուրգենևը (1818–1883) «Մումուն» գրել է 1852 թվականին՝ կալանքի տակ, և այն տպագրվել է 1854-ին։ Այն ժամանակ Ռուսաստանի միլիոնավոր գյուղացիներ ճորտ էին. պատկանում էին կալվածատիրոջը, որը կարող էր հրամայել նրանց, վաճառել կամ նվիրել։ Պատմվածքն այստեղ վերապատմված է այս հավելվածի համար և խիստ կրճատված։

Տխուր պատմություն է։ Եթե ուզում ես, կարդա՛ մեկի հետ միասին։

## Պատմվածքը

Մոսկվայի հեռավոր փողոցներից մեկում, սպիտակ սյուներով մոխրագույն տանը, ապրում էր մի ծեր այրի տիրուհի։ Նրա ծառաների մեջ ամենից նշանավորը դռնապան Գերասիմն էր՝ հսկա մի մարդ, ի ծնե խուլ ու համր։ Տիրուհին նրան բերել էր գյուղից, որտեղ նա մենակ ապրում էր փոքրիկ խրճիթում և չորս մարդու գործ էր անում։ Երբ վարում էր, թվում էր՝ առանց ձիու օգնության, ինքն է պատռում հողի կուրծքը։

Բերեցին Մոսկվա, երկարաճիտ կոշիկներ ու մուշտակ գնեցին, ձեռքը տվեցին ավել ու բահ։ Սկզբում նոր կյանքն ամենևին դուրը չեկավ։ Ամբողջ գործը կես ժամում վերջացնում էր, հետո կանգնում բակի մեջտեղում ու նայում անցորդներին, կամ քաշվում մի անկյուն, ավելը շպրտում և ժամերով պառկում երեսնիվայր՝ բռնված գազանի պես։ Բայց մարդն ամեն ինչի վարժվում է, և Գերասիմն էլ վարժվեց քաղաքին։ Բակը մաքուր էր պահում, լավ էր հսկում, և ծառաները հարգում էին նրան ու վախենում նրանից։

Մի սիրելի մարդ ուներ՝ լուռ լվացարար Տատյանան, որին բոլորը նեղացնում էին։ Գերասիմը պաշտպանում էր նրան, մեղրաբլիթ ու ժապավեններ նվիրում։ Բայց տիրուհու մտքով անցավ Տատյանային ամուսնացնել հարբեցող կոշկակար Կապիտոնի հետ։ Մեկ տարի անց երկուսին էլ ուղարկեցին գյուղ։ Գերասիմը Տատյանային կարմիր թաշկինակ տվեց, սայլի կողքով քայլեց մինչև գետն ու հետ դարձավ։

Երեկոյանում էր։ Նա կամաց քայլում էր ջրի երկայնքով և հանկարծ տեսավ, որ ափի մոտ, տիղմի մեջ, ինչ-որ բան է թպրտում։ Կռացավ։ Փոքրիկ լակոտ էր՝ սպիտակ, սև պուտերով, որը չէր կարողանում դուրս գալ ու ամբողջ մարմնով դողում էր։ Գերասիմը մի ձեռքով վերցրեց, դրեց ծոցն ու շտապեց տուն։ Պառկեցրեց իր մահճակալին, ծածկեց ծանր վերնազգեստով, կաթ բերեց ու զգուշորեն դունչը մոտեցրեց գավաթին։ Լակոտն սկսեց ագահորեն խմել՝ փռնչալով ու խեղդվելով։ Գերասիմը նայում էր, նայում և հանկարծ ծիծաղեց։ Ամբողջ գիշեր զբաղված էր նրանով։

Ոչ մի մայր իր երեխային այնպես չի խնամում, ինչպես Գերասիմը՝ իր գտած լակոտին։ Ութ ամսում նա դարձավ մի շատ սիրունիկ շնիկ՝ երկար ականջներով, փարթամ պոչով, մեծ, արտահայտիչ աչքերով։ Գերասիմը նրան Մումու կոչեց, որովհետև դա միակ ձայնն էր, որ կարող էր արտաբերել։ Շունը միայն նրան էր սիրում և կողքից չէր հեռանում։ Առավոտյան արթնացնում էր՝ շորի ծայրից քաշելով, սանձից բռնած բերում էր ձիուն, հսկում էր ավելները։

Այսպես մի տարի էլ անցավ։ Ամառային մի գեղեցիկ օր տիրուհին պարտեզում, թփի տակ, նկատեց Մումուին։

— Ի՜նչ լավ շնիկ է։ Բերե՛ք ներս։

Մումուին բերեցին հյուրասենյակ։ Նա վախեցավ ու սեղմվեց պատին։ Տիրուհին ձեռքը մեկնեց, որ շոյի, բայց Մումուն ատամները ցույց տվեց։ Տիրուհին ետ քաշեց ձեռքը ու խոժոռվեց։ Նրա լավ տրամադրությունն անցավ։ Հաջորդ առավոտ գանգատվեց, թե ինչ-որ շուն ամբողջ գիշեր չի թողել քնել։

— Համրի ինչի՞ն է պետք շունը։ Մինչև երեկո այստեղ չլինի։

Սպասավորը գողացավ Մումուին և վաճառեց շուկայում։ Գերասիմն ամբողջ օրը փնտրում էր։ Նշաններով հարցնում էր ամենքին՝ ձեռքը գետնից ցածր պահելով։ Գիշերը վերադարձավ՝ քարի պես մռայլ։ Մի օր ամբողջ չերևաց, իսկ հաջորդ գիշեր, երբ պառկած էր խոտի մեջ, զգաց, որ մեկը քաշում է շորից։ Առջևը կանգնած էր Մումուն՝ վզին կրծոտած պարան։ Համր կրծքից ուրախության երկար ճիչ դուրս թռավ։

Նա հասկացավ, որ շանը մարդիկ են տարել։ Ցերեկները նրան փակում էր իր փոքրիկ սենյակում, միայն գիշերն էր դուրս հանում։ Բայց մի գիշեր ցանկապատի մյուս կողմում մի հարբած պառկեց, և Մումուն հաչեց։ Տիրուհին նորից վատացավ։ Առավոտյան ծառաները փայտերով եկան Գերասիմի դռան մոտ, և տնտեսը նշաններով բացատրեց, թե ինչ է պահանջում տիրուհին։ Գերասիմը նայեց նրան, ցույց տվեց շանը, ձեռքն անցկացրեց իր վզի շուրջը, կարծես օղակ է ձգում, ու խփեց կրծքին. ինքը կանի։

Մեկ ժամ անց դուրս եկավ տոնական հագուստով՝ Մումուին թոկով տանելով։ Պանդոկում մսով կաղամբապուր պատվիրեց, մեջը հաց բրդեց և ափսեն դրեց հատակին։ Մումուն նրբորեն ուտում էր։ Գերասիմի աչքերից երկու ծանր արցունք գլորվեց։ Հետո գնաց գետ, նավակ նստեց և հեռու թիավարեց, մինչև քաղաքից դուրս։ Երկար նստած էր՝ գլուխը շան վրա խոնարհած։ Մումուն վստահությամբ նայում էր նրան ու շարժում պոչիկը։ Նա շրջվեց, փակեց աչքերն ու բաց թողեց ձեռքերը։ Գերասիմը ոչինչ չլսեց՝ ո՛չ շան ծկլթոցը, ո՛չ ջրի ճողփյունը։ Նրա համար ամենաաղմկոտ օրն էլ անձայն էր։

Այդ երեկո մեծ ճանապարհով, Մոսկվայից հեռու, կապոցը շալակին քայլում էր մի հսկա։ Քայլում էր անհողդողդ վճռականությամբ՝ հուսահատ և միաժամանակ ուրախ։ Տուն էր գնում։ Ամառային գիշերը լուռ էր ու տաք, և հարազատ դաշտերի քամին փչում էր դեմքին։

Երկու օր հետո հասավ գյուղ։ Աղոթք արեց, գնաց գյուղի ավագի մոտ, իսկ հաջորդ առավոտ գերանդին առավ և մյուսների հետ գնաց խոտ հնձելու։

Մոսկվայում փնտրեցին նրան։ Տիրուհին բարկացավ, հետո ասաց, որ այդպիսի ապերախտ մարդ իրեն պետք չէ։ Շուտով ինքն էլ մահացավ։ Իսկ Գերասիմը մինչև հիմա ապրում է իր մենավոր խրճիթում՝ առաջվա պես ուժեղ, առաջվա պես չորս մարդու գործ անելով։ Բայց վերադառնալուց հետո, ասում են, այլևս շուն չի պահում։

## Բառարան

- **ճորտ** — կալվածատիրոջը պատկանող գյուղացի
- **համր** — խոսել չկարողացող
- **տնտես** — այստեղ՝ տան գործերը վարող ավագ ծառա
- **գերանդի** — խոտ հնձելու երկարակոթ գործիք
- **ապերախտ** — արված լավությունը չգնահատող

## Մտածի՛ր

1. Ինչո՞ւ է Գերասիմը կատարում Մումուի մասին հրամանը, բայց Մոսկվայում չի մնում։
2. Տիրուհին իրեն դաժան չի համարում և գրեթե չի էլ նկատում արածը։ Ինչո՞ւ է դա սարսափելի։`,
      ru: `Иван Тургенев (1818–1883) написал «Муму» в 1852 году, находясь под арестом, а напечатана она была в 1854-м. В то время миллионы русских крестьян были крепостными: они принадлежали помещику, и он мог приказывать им, продать их или подарить. Рассказ дан здесь в пересказе для этого приложения и сильно сокращён.

Это грустная история. Если хочешь, прочитай её вместе с кем-нибудь.

## Рассказ

В одной из отдалённых улиц Москвы, в сером доме с белыми колоннами, жила старая барыня, вдова. Из всей её прислуги самым замечательным был дворник Герасим, богатырь, глухонемой от рождения. Барыня взяла его из деревни, где он жил один в маленькой избушке и работал за четверых. Когда он пахал, казалось, что он один, без помощи лошадёнки, взрезает грудь земли.

Привезли его в Москву, купили сапоги и тулуп, дали в руки метлу и лопату. Крепко не полюбилось ему сначала новое житьё. Всю работу он кончал в полчаса, а потом останавливался посреди двора и глядел на прохожих или уходил в уголок, швырял метлу и часами лежал лицом к земле, как пойманный зверь. Но ко всему привыкает человек, и Герасим привык к городу. Двор он держал в чистоте, сторожил исправно, и прислуга уважала его и побаивалась.

Была у него одна привязанность — тихая прачка Татьяна, которую все обижали. Герасим защищал её, дарил ей пряники и ленты. Но барыне вздумалось выдать Татьяну за пьяницу-башмачника Капитона. Через год обоих отправили в деревню. Герасим подарил Татьяне красный платок, дошёл рядом с телегой до реки и повернул назад.

Дело было к вечеру. Он тихо шёл вдоль воды и вдруг увидел, что у берега в тине что-то барахтается. Нагнулся. Это был небольшой щенок, белый с чёрными пятнами; он никак не мог вылезти и дрожал всем телом. Герасим подхватил его одной рукой, сунул за пазуху и поспешил домой. Уложил на свою кровать, прикрыл тяжёлым армяком, принёс молока и осторожно ткнул мордочкой в чашку. Щенок принялся жадно пить, фыркая и захлёбываясь. Герасим глядел, глядел — и вдруг засмеялся. Всю ночь он возился с ним.

Ни одна мать так не ухаживает за своим ребёнком, как ухаживал Герасим за своей питомицей. Через восемь месяцев она превратилась в очень ладную собачку с длинными ушами, пушистым хвостом и большими выразительными глазами. Он назвал её Муму, потому что только это и умел произнести. Она любила его одного и не отходила от него ни на шаг. По утрам будила, дёргая за полу, за повод приводила ему лошадь, стерегла его мётлы.

Так прошёл ещё год. Но вот в один прекрасный летний день барыня заметила Муму под кустом в саду.

— Какая славная собачка! Приведите её сюда!

Муму принесли в гостиную. Она испугалась и прижалась к стене. Барыня протянула руку, чтобы погладить её, а Муму оскалила зубы. Барыня отдёрнула руку и нахмурилась. Весёлость её пропала. А на другое утро она пожаловалась, что какая-то собака всю ночь не давала ей спать.

— На что немому собака? Чтобы к вечеру её здесь не было.

Лакей украл Муму и продал на рынке. Герасим искал её целый день. Он расспрашивал всех знаками, показывая рукой невысоко от земли. Вернулся ночью, тёмный, как камень. Сутки не показывался, а в следующую ночь, лёжа на сеновале, почувствовал, что кто-то дёргает его за полу. Перед ним стояла Муму с обрывком верёвки на шее. Протяжный крик радости вырвался из его безмолвной груди.

Он понял, что собаку у него отняли люди. Днём он запирал её в своей каморке и выводил только ночью. Но как-то раз за забором улёгся пьяный, и Муму залаяла. Барыне снова сделалось дурно. Утром к двери Герасима пришла прислуга с палками, и дворецкий знаками объяснил ему, чего требует барыня. Герасим посмотрел на него, указал на собаку, провёл рукой у своей шеи, как бы затягивая петлю, и ударил себя в грудь: он сделает это сам.

Через час он вышел в праздничном кафтане, ведя Муму на верёвочке. В трактире спросил щей с мясом, накрошил туда хлеба и поставил тарелку на пол. Муму ела, как всегда, деликатно. Две тяжёлые слезы выкатились из его глаз. Потом он пошёл к реке, сел в лодку и уплыл далеко, за город. Долго сидел он, склонив над ней голову. Муму доверчиво глядела на него и помахивала хвостиком. Он отвернулся, зажмурился и разжал руки. Герасим ничего не слыхал: ни визга, ни всплеска воды. Для него самый шумный день был безмолвен.

В тот вечер по большой дороге прочь от Москвы шагал великан с мешком за плечами. Он шёл с какой-то несокрушимой отвагой, с отчаянной и вместе радостной решимостью. Он шёл домой. Летняя ночь была тиха и тепла, и ветер с родных полей летел ему в лицо.

Через два дня он был в своей деревне. Помолился, пошёл к старосте, а на другое утро взял косу и отправился косить вместе со всеми.

В Москве его хватились. Барыня разгневалась, а потом объявила, что такой неблагодарный человек ей вовсе не нужен. Вскоре она умерла. А Герасим до сих пор живёт бобылём в своей одинокой избе, силён по-прежнему и работает за четверых по-прежнему. Только, говорят, с тех пор как вернулся, собак он не держит.

## Слова

- **крепостной** — крестьянин, принадлежавший помещику
- **тина** — вязкая водоросль и ил у берега
- **дворецкий** — старший слуга в богатом доме
- **каморка** — маленькая тесная комната
- **бобыль** — одинокий человек без семьи

## Подумай

1. Почему Герасим исполняет приказ о Муму, но в Москве не остаётся?
2. Барыня не считает себя жестокой и почти не замечает того, что сделала. Почему это страшно?`,
    },
    [
      q(
        t("In Turgenev's 'Mumu', why is Gerasim so unhappy at first in Moscow?", "Տուրգենևի «Մումու» պատմվածքում ինչո՞ւ է Գերասիմն սկզբում այդքան դժբախտ Մոսկվայում։", "Почему в «Муму» Тургенева Герасиму поначалу так тяжело в Москве?"),
        [t("He is given too much work", "Շատ գործ են տալիս", "Ему дают слишком много работы"), t("He has been torn from his village, his land and his own work", "Նրան պոկել են գյուղից, հողից ու իր գործից", "Его оторвали от деревни, земли и своего дела"), t("He is not paid on time", "Ժամանակին չեն վճարում", "Ему не платят вовремя"), t("He is afraid of dogs", "Շներից վախենում է", "Он боится собак")],
        1,
        t("Yard work is child's play to him; what he lacks is his own free life on the land.", "Բակի գործը նրա համար խաղ է. պակասը հողի վրա իր սեփական կյանքն է։", "Дворовая работа ему — шутка; не хватает ему своей жизни на земле."),
      ),
      q(
        t("What does Gerasim's departure to his village mean at the end of 'Mumu'?", "Ի՞նչ է նշանակում Գերասիմի հեռանալը գյուղ «Մումու» պատմվածքի վերջում։", "Что означает уход Герасима в деревню в конце «Муму»?"),
        [t("He is looking for a new dog", "Նոր շուն է փնտրում", "Он ищет новую собаку"), t("The lady has sent him on an errand", "Տիրուհին գործով է ուղարկել", "Барыня послала его с поручением"), t("He has lost his way", "Ճանապարհը կորցրել է", "Он заблудился"), t("It is his silent protest: he will no longer live by her will", "Դա նրա լուռ բողոքն է. այլևս չի ապրելու նրա կամքով", "Это его безмолвный протест: он больше не будет жить по её воле")],
        3,
        t("A serf had no right to leave without permission, and Gerasim leaves.", "Ճորտն իրավունք չուներ առանց թույլտվության հեռանալու, իսկ Գերասիմը հեռանում է։", "Крепостной не имел права уйти без разрешения, а Герасим уходит."),
      ),
      q(
        t("Why did the old lady in Turgenev's 'Mumu' turn against the dog?", "Ինչո՞ւ է տիրուհին թշնամանում շան հանդեպ Տուրգենևի «Մումու» պատմվածքում։", "Почему барыня в «Муму» Тургенева невзлюбила собаку?"),
        [t("Mumu did not let herself be stroked, and the lady is used to being pleased", "Մումուն չթողեց, որ իրեն շոյի, իսկ տիրուհին սովոր է, որ բոլորն իրեն հաճոյանան", "Муму не далась погладить, а барыня привыкла, чтобы ей угождали"), t("Mumu bit a guest", "Մումուն կծեց հյուրին", "Муму укусила гостя"), t("Mumu stole meat from the kitchen", "Մումուն խոհանոցից միս գողացավ", "Муму стащила мясо из кухни")],
        0,
        t("A whim is enough to decide the fate of another creature: that is what unlimited power is like.", "Մեկ քմահաճույքը բավական է ուրիշի ճակատագիրը որոշելու համար. այդպիսին է անսահման իշխանությունը։", "Одного каприза хватает, чтобы решить чужую судьбу, — такова неограниченная власть."),
      ),
      order(
        t("Put the events of Turgenev's 'Mumu' in order.", "Հերթականությամբ դասավորի՛ր Տուրգենևի «Մումու» պատմվածքի դեպքերը։", "Расставь события «Муму» Тургенева по порядку."),
        [t("Tatyana is sent away", "Տատյանային ուղարկում են գյուղ", "Татьяну отсылают"), t("Gerasim pulls a puppy out of the mud", "Գերասիմը լակոտին հանում է տիղմից", "Герасим вытаскивает щенка из тины"), t("Mumu comes back with a bitten rope", "Մումուն վերադառնում է կրծոտած պարանով", "Муму возвращается с обрывком верёвки"), t("Gerasim walks home from Moscow", "Գերասիմը Մոսկվայից քայլում է տուն", "Герасим уходит из Москвы домой")],
      ),
    ],
    25,
  ),
  lesson(
    "gift-of-the-magi",
    ["The Gift of the Magi — O. Henry", "Մոգերի նվերը — Օ. Հենրի", "Дары волхвов — О. Генри"],
    {
      en: ["Enjoy a surprise ending and see how it is prepared", "Understand irony: when things turn out opposite to the plan", "Discuss what makes a gift precious"],
      hy: ["Վայելել անսպասելի վերջաբանը և տեսնել, թե ինչպես է այն նախապատրաստված", "Հասկանալ հեգնանքը, երբ ամեն ինչ հակառակն է դուրս գալիս", "Քննարկել, թե ինչն է նվերը թանկ դարձնում"],
      ru: ["Насладиться неожиданной развязкой и увидеть, как она подготовлена", "Понять иронию: всё выходит наоборот", "Обсудить, что делает подарок дорогим"],
    },
    {
      en: `O. Henry is the pen name of the American writer William Sydney Porter (1862–1910), a master of short stories with an unexpected ending. "The Gift of the Magi" appeared in 1905. It is retold here for this app and slightly abridged.

## The story

One dollar and eighty-seven cents. That was all. And sixty cents of it was in pennies, saved one and two at a time by bargaining with the grocer and the butcher until one's cheeks burned. Three times Della counted it. One dollar and eighty-seven cents. And the next day would be Christmas.

There was clearly nothing to do but flop down on the shabby little couch and howl. So Della did it.

The home was a furnished flat at eight dollars a week. In the hall below there was a letter-box into which no letter would go, and a card with the name "Mr James Dillingham Young". But whenever Mr James Dillingham Young came home, he was called Jim and greatly hugged by Mrs Young, whom you already know as Della.

Della stopped crying and stood by the window. A grey cat was walking along a grey fence in a grey backyard. Only a dollar and eighty-seven cents to buy a present for Jim! She had spent many happy hours planning something nice for him, something a little bit worthy of the honour of being owned by Jim.

Suddenly she whirled from the window and stood before the narrow mirror. Her eyes were shining, but her face had lost its colour. Quickly she pulled down her hair and let it fall.

Now, there were two possessions in which the Youngs took a mighty pride. One was Jim's gold watch, which had been his father's and his grandfather's. The other was Della's hair. It fell about her now, rippling and shining like a brown waterfall, and reached below her knees. She did it up again, quickly and nervously. Once she stood still while a tear or two splashed on the worn red carpet.

On went her old brown jacket, on went her old brown hat, and she was out of the door and down in the street. She stopped where the sign read: "Madame Sofronie. Hair Goods of All Kinds."

"Will you buy my hair?"

"Take off your hat and let's have a look at it," said Madame, a large woman, too white and chilly. "Twenty dollars."

"Give it to me quick," said Della.

For the next two hours she searched the shops, and at last she found it: a platinum watch chain, simple and fine, worthy of The Watch. It was like Jim himself: quiet and of real value. She paid twenty-one dollars and hurried home with eighty-seven cents. With such a chain Jim could look at the time in any company. Grand as the watch was, he sometimes looked at it on the sly, because of the old leather strap he used in place of a chain.

At home she curled what was left of her hair, and in forty minutes her head was covered with tiny curls that made her look like a truant schoolboy. "If Jim doesn't kill me," she said to herself, "he'll say I look like a chorus girl. But what could I do, oh, what could I do with a dollar and eighty-seven cents?"

At seven the coffee was made. Jim was never late. She heard his step on the stairs and turned white. "Please, God," she whispered, "make him think I am still pretty."

The door opened. He looked thin and very serious. Poor fellow, he was only twenty-two, and he needed a new overcoat and he was without gloves. Jim stopped inside the door, as still as a hunting dog at the scent of a bird. His eyes were fixed on Della, and there was an expression in them that she could not read.

"Jim, darling," she cried, "don't look at me that way! I had my hair cut off and sold it, because I couldn't have lived through Christmas without giving you a present. It'll grow again. My hair grows awfully fast. Say 'Merry Christmas', Jim, and let's be happy!"

"You've cut off your hair?" asked Jim slowly, as if he had not understood it yet.

"Cut it off and sold it. Don't you like me just as well?"

Jim seemed to wake up. He put his arms round Della. Then he drew a package from his overcoat pocket and threw it on the table.

"Don't make any mistake about me, Dell," he said. "No haircut could make me like my girl any less. But if you'll unwrap that, you may see why you had me going a while at first."

White fingers tore at the string and paper. And then a cry of joy, and then, alas, tears. For there lay The Combs, the set of tortoiseshell combs with jewelled rims that Della had worshipped for so long in a Broadway window. They were expensive combs, she knew. And now they were hers, but the hair they should have adorned was gone.

She pressed them to her heart, and at last she looked up with dim eyes and a smile. "My hair grows so fast, Jim!"

And then she jumped up. "Oh, oh!" Jim had not yet seen his beautiful present. She held it out to him on her open palm. "Isn't it a dandy? I hunted all over town to find it. Give me your watch. I want to see how it looks on it."

Instead of obeying, Jim sat down on the couch, put his hands under the back of his head and smiled.

"Dell," said he, "let's put our Christmas presents away and keep them a while. They're too nice to use just now. I sold the watch to get the money to buy your combs. And now suppose you put the chops on."

The Magi, as you know, were wise men who brought gifts to the Child in the manger. They invented the art of giving Christmas presents. And here I have told you about two foolish children in a flat who most unwisely gave up for each other the greatest treasures of their house. But let it be said that of all who give gifts, these two were the wisest. They are the Magi.

## Words to know

- **pen name** — a name a writer uses instead of the real one
- **possession** — something that you own
- **on the sly** — secretly, so that others do not notice
- **tortoiseshell** — a brown and yellow material used for combs
- **the Magi** — the wise men who, in the Gospel, brought gifts to the newborn Jesus

## Think about it

1. The presents turned out to be useless. Why does the author still call Jim and Della the wisest?
2. What could you give that costs no money but is dear to you?`,
      hy: `Օ. Հենրին ամերիկացի գրող Ուիլյամ Սիդնի Փորթերի (1862–1910) գրական անունն է։ Նա անսպասելի վերջաբանով կարճ պատմվածքների վարպետ էր։ «Մոգերի նվերը» լույս է տեսել 1905 թվականին։ Այստեղ այն վերապատմված է այս հավելվածի համար և մի փոքր կրճատված։

## Պատմվածքը

Մեկ դոլար ութսունյոթ ցենտ։ Դա էր ամբողջը։ Եվ դրա վաթսուն ցենտն էլ՝ մանրադրամով, որը հավաքվել էր մեկ-մեկ, երկու-երկու՝ նպարավաճառի ու մսագործի հետ սակարկելով այնքան, որ այտերդ ամոթից վառվեն։ Երեք անգամ հաշվեց Դելլան։ Մեկ դոլար ութսունյոթ ցենտ։ Իսկ վաղը Սուրբ Ծնունդն էր։

Մնում էր միայն ընկնել մաշված թախտին ու ողբալ։ Դելլան հենց այդպես էլ արեց։

Տունը կահավորված մի բնակարան էր՝ շաբաթական ութ դոլարով։ Ներքևում մի փոստարկղ կար, որի մեջ ոչ մի նամակ չէր մտնի, և մի քարտ՝ «Պարոն Ջեյմս Դիլինգհեմ Յանգ» գրությամբ։ Բայց երբ պարոն Ջեյմս Դիլինգհեմ Յանգը տուն էր գալիս, նրան Ջիմ էին կանչում, և տիկին Յանգը, որին դու արդեն ճանաչում ես Դելլա անունով, ամուր գրկում էր նրան։

Դելլան դադարեց լալ ու կանգնեց պատուհանի մոտ։ Գորշ կատուն գորշ բակում քայլում էր գորշ ցանկապատի վրայով։ Ընդամենը մեկ դոլար ութսունյոթ ցենտ Ջիմի նվերի համար։ Քանի՜ երջանիկ ժամ էր նա անցկացրել՝ մտածելով, թե ինչ լավ բան գնի, մի բան, որը գոնե մի քիչ արժանի լինի Ջիմին պատկանելու պատվին։

Հանկարծ նա շրջվեց պատուհանից և կանգնեց նեղ հայելու առջև։ Աչքերը փայլում էին, բայց դեմքը գունատվել էր։ Արագ քանդեց մազերն ու թողեց, որ թափվեն ուսերին։

Պետք է ասել, որ Յանգերը երկու հարստություն ունեին, որով շատ էին հպարտանում։ Մեկը Ջիմի ոսկե ժամացույցն էր, որ մնացել էր հորից ու պապից։ Մյուսը Դելլայի մազերն էին։ Հիմա դրանք թափվել էին շուրջը՝ շագանակագույն ջրվեժի պես ալիքվելով ու շողալով, և հասնում էին ծնկներից ներքև։ Նա նորից, արագ ու նյարդային, հավաքեց մազերը։ Մի պահ կանգ առավ, և մեկ-երկու արցունք ընկավ մաշված կարմիր գորգին։

Հագավ հին շագանակագույն ժակետը, դրեց հին շագանակագույն գլխարկը, դուրս թռավ դռնից և վազեց փողոց։ Կանգ առավ մի ցուցանակի առջև՝ «Մադամ Սոֆրոնի։ Ամեն տեսակի իրեր մազից»։

— Կգնե՞ք մազերս։

— Հանե՛ք գլխարկը, տեսնենք,— ասաց մադամը՝ խոշորամարմին, չափազանց սպիտակ ու սառը մի կին։— Քսան դոլար։

— Տվե՛ք շուտ,— ասաց Դելլան։

Երկու ժամ նա խանութներն էր շրջում և վերջապես գտավ. պլատինե շղթա ժամացույցի համար՝ պարզ ու նուրբ, արժանի Ժամացույցին։ Այն նման էր հենց Ջիմին՝ համեստ և իսկապես արժեքավոր։ Վճարեց քսանմեկ դոլար և ութսունյոթ ցենտով շտապեց տուն։ Այդպիսի շղթայով Ջիմը ցանկացած ընկերությունում կարող էր ժամը նայել։ Որքան էլ շքեղ էր ժամացույցը, նա երբեմն գաղտագողի էր նայում, որովհետև շղթայի փոխարեն հին կաշվե փոկ էր կապած։

Տանը Դելլան գանգրացրեց մազերի մնացորդը, և քառասուն րոպե հետո գլուխը ծածկված էր մանր գանգուրներով, որոնցից նա նմանվել էր դասից փախած տղայի։

«Եթե Ջիմն ինձ տեղում չսպանի,— մտածեց,— կասի, որ նման եմ վարիետեի պարուհու։ Բայց ի՞նչ կարող էի անել, ախ, ի՞նչ կարող էի անել մեկ դոլար ութսունյոթ ցենտով»։

Յոթին սուրճը պատրաստ էր։ Ջիմը երբեք չէր ուշանում։ Դելլան լսեց նրա քայլերն աստիճաններին ու գունատվեց։

— Տե՛ր Աստված, արա՛ այնպես, որ նա ինձ դեռ սիրուն համարի,— շշնջաց։

Դուռը բացվեց։ Ջիմը նիհար էր ու շատ լուրջ։ Խե՜ղճ տղա, ընդամենը քսաներկու տարեկան էր, նոր վերարկու էր պետք, ձեռնոց չուներ։ Նա քարացավ շեմին, ինչպես որսաշունը, երբ թռչունի հոտ է առնում։ Աչքերը գամվել էին Դելլային, և դրանց մեջ մի արտահայտություն կար, որ Դելլան չէր կարողանում հասկանալ։

— Ջի՛մ, սիրելի՛ս,— գոչեց նա,— այդպես մի՛ նայիր ինձ։ Ես մազերս կտրել ու վաճառել եմ, որովհետև չէի դիմանա, եթե Ծննդյան տոնին քեզ ոչինչ չնվիրեի։ Նորից կաճեն։ Իմ մազերը շատ արագ են աճում։ Ասա՛ «Շնորհավոր Սուրբ Ծնունդ», և արի ուրախանանք։

— Մազերդ կտրե՞լ ես,— դանդաղ հարցրեց Ջիմը, կարծես դեռ չէր հասկացել։

— Կտրել ու վաճառել։ Մի՞թե հիմա ինձ քիչ ես սիրում։

Ջիմը կարծես արթնացավ։ Գրկեց Դելլային։ Հետո վերարկուի գրպանից մի կապոց հանեց ու գցեց սեղանին։

— Ինձ սխալ չհասկանա՛ս, Դե՛լլ,— ասաց։— Ոչ մի սանրվածք չի կարող ստիպել, որ քեզ պակաս սիրեմ։ Բայց բա՛ց արա սա, և կիմանաս, թե ինչու շփոթվեցի։

Սպիտակ մատները պատռեցին թելն ու թուղթը։ Լսվեց հրճվանքի ճիչ, իսկ հետո, ավա՜ղ, արցունքներ հոսեցին։ Որովհետև սեղանին դրված էին Սանրերը՝ կրիայի վահանից պատրաստված, եզրերը քարերով զարդարված այն սանրերը, որոնցով Դելլան այնքա՜ն ժամանակ հիանում էր Բրոդվեյի ցուցափեղկի առջև։ Թանկ սանրեր էին, նա գիտեր։ Եվ հիմա իրենն էին, բայց չկային այն մազերը, որ պիտի զարդարեին։

Դելլան սեղմեց դրանք սրտին և վերջապես թաց աչքերով ու ժպիտով վեր նայեց։

— Մազերս այնքա՜ն արագ են աճում, Ջի՛մ։

Ու հանկարծ վեր թռավ։ Ջիմը դեռ չէր տեսել իր հրաշալի նվերը։ Դելլան այն մեկնեց բաց ափի մեջ։

— Հիանալի չէ՞։ Ամբողջ քաղաքն եմ շրջել, մինչև գտել եմ։ Տո՛ւր ժամացույցդ, ուզում եմ տեսնել, թե ինչպես է սազում։

Փոխանակ լսելու նրան՝ Ջիմը նստեց թախտին, ձեռքերը դրեց ծոծրակի տակ ու ժպտաց։

— Դե՛լլ,— ասաց,— մեր նվերները մի կողմ դնենք, թող առայժմ մնան։ Չափազանց լավն են հիմա օգտագործելու համար։ Ժամացույցը ես վաճառեցի, որ քո սանրերը գնեմ։ Իսկ հիմա, կարծում եմ, կոտլետները տապակելու ժամանակն է։

Մոգերը, ինչպես գիտես, իմաստուններ էին, որոնք նվերներ բերեցին մսուրի մեջ դրված Մանկանը։ Հենց նրանք հորինեցին Ծննդյան նվերներ տալու արվեստը։ Իսկ ես քեզ պատմեցի երկու անխելք երեխայի մասին, որոնք ամենաանիմաստ ձևով իրար համար զոհեցին իրենց տան ամենամեծ գանձերը։ Բայց թող ասված լինի, որ բոլոր նվեր տվողներից հենց այս երկուսն էին ամենաիմաստունը։ Մոգերը նրանք են։

## Բառարան

- **սակարկել** — գնի շուրջ վիճել՝ էժան գնելու համար
- **գաղտագողի** — թաքուն, որ ուրիշները չտեսնեն
- **փոկ** — կաշվե նեղ գոտի
- **մոգեր** — իմաստուններ, որոնք, ըստ Ավետարանի, նվերներ բերեցին նորածին Հիսուսին
- **մսուր** — անասունների կերաման

## Մտածի՛ր

1. Նվերներն անօգտակար դուրս եկան։ Ինչո՞ւ է հեղինակը, այնուամենայնիվ, Ջիմին ու Դելլային ամենաիմաստունը համարում։
2. Ի՞նչ կարող ես նվիրել, որ փող չարժենա, բայց քեզ համար թանկ լինի։`,
      ru: `О. Генри — псевдоним американского писателя Уильяма Сидни Портера (1862–1910), мастера коротких рассказов с неожиданной развязкой. «Дары волхвов» вышли в 1905 году. Здесь рассказ дан в пересказе для этого приложения и немного сокращён.

## Рассказ

Один доллар восемьдесят семь центов. И это всё. Из них шестьдесят центов мелочью, по одной монетке отвоёванной у бакалейщика и мясника в таком торге, что щёки горели от стыда. Делла пересчитала три раза. Один доллар восемьдесят семь центов. А завтра Рождество.

Оставалось одно: хлопнуться на потёртую кушетку и зареветь. Так Делла и сделала.

Дом их был меблированной квартиркой за восемь долларов в неделю. Внизу висел почтовый ящик, в который не пролезло бы ни одно письмо, и карточка с именем «Мистер Джеймс Диллингем Юнг». Но когда мистер Джеймс Диллингем Юнг приходил домой, его звали «Джим» и крепко обнимали. Делала это миссис Юнг, которую ты уже знаешь под именем Деллы.

Делла перестала плакать и встала у окна. Серая кошка шла по серому забору вдоль серого двора. Только один доллар восемьдесят семь центов на подарок Джиму! Сколько счастливых часов она провела, придумывая что-нибудь хорошее, хоть чуточку достойное чести принадлежать Джиму.

Вдруг она отскочила от окна и бросилась к узкому зеркалу. Глаза её сияли, но с лица сбежала краска. Быстрым движением она распустила волосы.

Надо сказать, что у четы Юнг было два сокровища, предмет их великой гордости. Одно — золотые часы Джима, доставшиеся ему от отца и деда. Другое — волосы Деллы. Сейчас они рассыпались, блестя и переливаясь, как каштановый водопад, и спускались ниже колен. Она снова подобрала их, торопливо и нервно. Замерла на минуту, и одна-две слезы упали на ветхий красный ковёр.

Старый коричневый жакет на плечи, старую коричневую шляпку на голову — и она уже летела вниз, на улицу. Остановилась она у вывески: «Мадам Софрони. Всевозможные изделия из волос».

— Не купите ли вы мои волосы?

— Снимите шляпу, посмотрим товар, — сказала мадам, крупная, слишком белая, холодная. — Двадцать долларов.

— Давайте скорее, — сказала Делла.

Следующие два часа она обшаривала магазины и наконец нашла: платиновая цепочка для часов, простая и строгая, достойная Тех Самых Часов. Она была похожа на самого Джима: скромная и настоящая. Заплатила Делла двадцать один доллар и с восемьюдесятью семью центами поспешила домой. С такой цепочкой Джим в любом обществе сможет посмотреть, который час. А то часы великолепные, но смотрел он на них иногда украдкой, потому что вместо цепочки висели они на старом кожаном ремешке.

Дома она завила то, что осталось от волос, и через сорок минут голова её покрылась мелкими кудряшками, и стала Делла похожа на мальчишку, удравшего с уроков.

«Если Джим не убьёт меня на месте, — подумала она, — то скажет, что я похожа на хористку. Но что же мне было делать, ах, что было делать с одним долларом и восемьюдесятью семью центами?»

В семь часов кофе был сварен. Джим никогда не опаздывал. Делла услышала его шаги на лестнице и побледнела.

— Господи, сделай так, чтобы я ему по-прежнему нравилась, — прошептала она.

Дверь отворилась. Джим был худой и очень серьёзный. Бедняга, ему всего двадцать два года, ему нужно новое пальто, и перчаток у него нет. Он замер у дверей, точно сеттер, учуявший перепела. Глаза его остановились на Делле с выражением, которого она не могла понять.

— Джим, милый, — крикнула она, — не смотри на меня так! Я остригла волосы и продала их, потому что не пережила бы, если бы не подарила тебе ничего к Рождеству. Они отрастут! У меня волосы очень быстро растут. Скажи «С Рождеством!», и давай радоваться!

— Ты остригла волосы? — медленно спросил Джим, будто всё ещё не понимая.

— Остригла и продала. Разве ты меня теперь меньше любишь?

Джим словно очнулся. Он обнял Деллу. А потом вынул из кармана пальто свёрток и бросил его на стол.

— Не пойми меня неверно, Делл, — сказал он. — Никакая стрижка не заставит меня разлюбить мою девочку. Но разверни это, и увидишь, почему я поначалу оторопел.

Белые пальчики рванули бечёвку и бумагу. Крик восторга — а за ним, увы, слёзы. На столе лежали Гребни, те самые черепаховые гребни с камешками по краям, которыми Делла так давно любовалась в витрине на Бродвее. Дорогие гребни, она знала. И вот они её, но нет уже волос, которые они должны были украсить.

Она прижала их к груди и наконец подняла затуманенные глаза и улыбнулась:

— У меня так быстро растут волосы, Джим!

И вдруг подскочила. Ведь Джим ещё не видел своего чудесного подарка! Она протянула его на раскрытой ладони.

— Правда, прелесть? Я весь город обегала, пока нашла. Дай-ка мне часы. Я хочу посмотреть, как это будет вместе.

Но Джим не послушался. Он лёг на кушетку, подложил руки под голову и улыбнулся.

— Делл, — сказал он, — давай-ка спрячем пока наши подарки. Пусть полежат. Для нас они сейчас слишком хороши. Часы я продал, чтобы купить тебе гребни. А теперь, пожалуй, самое время жарить котлеты.

Волхвы, как ты знаешь, были мудрые люди: они принесли дары Младенцу в яслях. Они и придумали обычай делать рождественские подарки. А я рассказал тебе о двух неразумных детях из дешёвой квартирки, которые самым немудрым образом пожертвовали друг для друга величайшими своими сокровищами. Но пусть будет сказано: из всех, кто делает подарки, эти двое были мудрейшими. Они и есть волхвы.

## Слова

- **псевдоним** — вымышленное имя, которым подписывается писатель
- **украдкой** — тайком, чтобы не заметили
- **черепаховый** — сделанный из панциря черепахи
- **волхвы** — мудрецы, которые, по Евангелию, принесли дары новорождённому Иисусу

## Подумай

1. Подарки оказались бесполезными. Почему же автор называет Джима и Деллу мудрейшими?
2. Что ты мог бы подарить такого, что не стоит денег, но дорого тебе самому?`,
    },
    [
      q(
        t("In O. Henry's 'The Gift of the Magi', where does Della get the money for Jim's present?", "Օ. Հենրիի «Մոգերի նվերը» պատմվածքում որտեղի՞ց է Դելլան փող գտնում Ջիմի նվերի համար։", "Откуда в «Дарах волхвов» О. Генри Делла берёт деньги на подарок Джиму?"),
        [t("She borrows from a neighbour", "Հարևանից պարտք է վերցնում", "Занимает у соседки"), t("She sells her watch", "Վաճառում է իր ժամացույցը", "Продаёт свои часы"), t("She sells her long hair", "Վաճառում է իր երկար մազերը", "Продаёт свои длинные волосы"), t("She finds it in the letter-box", "Գտնում է փոստարկղում", "Находит в почтовом ящике")],
        2,
        t("Her hair was one of the family's two treasures, and she gave it up for him.", "Մազերն ընտանիքի երկու գանձերից մեկն էին, և նա զոհեց դրանք Ջիմի համար։", "Волосы были одним из двух сокровищ семьи, и она пожертвовала ими ради него."),
      ),
      q(
        t("What is ironic in the presents of Jim and Della in 'The Gift of the Magi'?", "Ո՞րն է հեգնանքը Ջիմի ու Դելլայի նվերների մեջ «Մոգերի նվերը» պատմվածքում։", "В чём ирония подарков Джима и Деллы в «Дарах волхвов»?"),
        [t("Each has sold the very thing the other's present was meant for", "Ամեն մեկը վաճառել է հենց այն, ինչի համար նախատեսված էր մյուսի նվերը", "Каждый продал именно то, для чего предназначался подарок другого"), t("Both presents were bought in one shop", "Երկու նվերն էլ նույն խանութից էին", "Оба подарка куплены в одном магазине"), t("Neither of them likes presents", "Երկուսն էլ նվեր չեն սիրում", "Оба не любят подарков")],
        0,
        t("The chain is left without a watch, and the combs without hair.", "Շղթան մնում է առանց ժամացույցի, սանրերը՝ առանց մազերի։", "Цепочка остаётся без часов, а гребни — без волос."),
      ),
      q(
        t("Why does O. Henry call the foolish couple the wisest in 'The Gift of the Magi'?", "Ինչո՞ւ է Օ. Հենրին «անխելք» զույգին ամենաիմաստունը համարում «Մոգերի նվերը» պատմվածքում։", "Почему О. Генри в «Дарах волхвов» называет «неразумную» пару мудрейшей?"),
        [t("They bought cheap things", "Էժան բաներ գնեցին", "Они купили дешёвые вещи"), t("They gave what was dearest to them out of love", "Սիրուց տվեցին իրենց ամենաթանկը", "Из любви они отдали самое дорогое"), t("They knew what the other would buy", "Գիտեին, թե մյուսն ինչ է գնելու", "Они знали, что купит другой"), t("They read many books", "Շատ գրքեր էին կարդում", "Они читали много книг")],
        1,
        t("The real gift was not the chain or the combs but the sacrifice behind them.", "Իսկական նվերը ոչ թե շղթան ու սանրերն էին, այլ դրանց հետևում կանգնած զոհաբերությունը։", "Настоящим даром были не цепочка и не гребни, а жертва, которая за ними стоит."),
      ),
      match(
        t("Match what happened to each thing in 'The Gift of the Magi'.", "Միացրո՛ւ, թե ինչ եղավ յուրաքանչյուր իրի հետ «Մոգերի նվերը» պատմվածքում։", "Соедини вещи из «Даров волхвов» с тем, что с ними произошло."),
        [[t("Della's hair", "Դելլայի մազերը", "волосы Деллы"), t("sold to Madame Sofronie", "վաճառվեցին մադամ Սոֆրոնիին", "проданы мадам Софрони")], [t("Jim's gold watch", "Ջիմի ոսկե ժամացույցը", "золотые часы Джима"), t("sold to pay for the combs", "վաճառվեց, որ սանրեր գնվեն", "проданы, чтобы купить гребни")], [t("the platinum chain", "պլատինե շղթան", "платиновая цепочка"), t("Della's present to Jim", "Դելլայի նվերը Ջիմին", "подарок Деллы Джиму")]],
      ),
    ],
    25,
  ),
  lesson(
    "sakul-pilgrimage",
    ["Sakul Went on a Pilgrimage — Nar-Dos", "Սաքուլն ուխտ գնաց — Նար-Դոս", "Сакул отправился на богомолье — Нар-Дос"],
    {
      en: ["See how poverty and false hopes work together", "Notice the details with which the author shows a home", "Discuss: who could have helped Sakul?"],
      hy: ["Տեսնել, թե ինչպես են միասին գործում աղքատությունն ու սին հույսը", "Նկատել այն մանրամասները, որոնցով հեղինակը ցույց է տալիս տունը", "Քննարկել՝ ո՞վ կարող էր օգնել Սաքուլին"],
      ru: ["Увидеть, как действуют вместе бедность и пустая надежда", "Заметить детали, которыми автор показывает дом", "Обсудить: кто мог помочь Сакулу?"],
    },
    {
      en: `Nar-Dos is the pen name of Mikayel Hovhannisian (1867–1933), an Armenian writer from Tiflis (today Tbilisi). In a group of stories called "Our Neighbourhood" he described the poor people among whom he lived. Here one of them is retold in translation for this app and strongly abridged.

It is a sad story, and it asks a serious question.

## The story

Sakul the carpenter quietly opened the door and came in.

His wife Nato was squatting on the earth floor, washing clothes in a trough. The air was full of damp and smoke. A baby slept in the cradle. Nato looked at her husband's sickly, sad face, and her heart sank.

"Put something over me," he said in a weak voice and lay down. "I'm shivering."

She covered him with one thick blanket, then with another.

"Didn't you go to the hospital?"

"I went. They want fifty kopecks."

"But they say that they don't take money from those who have none!"

"They said: bring a paper from the police or from the priest that you are poor. I met the priest in the square. 'You're a young man,' he says, 'work one day and you'll earn it.' I tell him that I have no strength. 'All right,' he says, 'come to church on Sunday, and I'll give it to you.'"

It was Monday.

For three years this illness had been wearing Sakul away. At first he could still work a little, but now, after a few strokes of the adze, his breath failed and his heart beat as if it would jump out. In those three years everything they had was sold or pawned, and today, when fifty kopecks were needed, there were none.

"Sakul dear," Nato said suddenly, "I had such a wonderful dream last night! A red horseman with a sword in his hand came flying at you. 'Why are you lying here?' he says. 'Why don't you come to me?' Let us send your mother to the fortune-teller. Perhaps it is a saint who is calling you."

"Saints again," said Sakul bitterly. "Do as you like."

His mother, a small, dried-up old woman with a kind face, tied Nato's last twenty kopecks into her handkerchief and went off. She came back three hours later, amazed.

"She told me everything, as if she had been sitting in our house! There is a sick man, she says, there are two little ones, and an old woman who grieves. And the horseman is a saint. He must go on a pilgrimage, she says, and lie by the wall of the church for three days and three nights, with the sky for his ceiling and the ground for his bed."

"What shall we go with?" asked Sakul. "I haven't got fifty kopecks for the hospital."

"Pawn the house!"

"And if I die, what then? You will find bread somehow, but let at least this wretched house stay yours, so that you are not left in the street."

The old woman's eyes filled with tears. Nato pressed the end of her kerchief to her face. Even the little girl stopped playing with the doll she had made herself out of a button, a stick and a rag, and looked from one to the other.

"All right," said Sakul at last. "Let it be your way this once."

In the evening he went to a contractor he knew, Agha Sergo. The big man with a gold watch chain was sitting on a pile of boards, watching the bricklayers at work.

"Master Sakul! Still ill? Come to me, I have as much work as you like."

"How I should like to, agha! When I look at them, it burns me inside. But my hands have no strength."

He asked for twenty roubles more on top of the ten he already owed, and offered his house as a pledge. Sergo laughed good-naturedly: "Your house? One kick and it will fall over!" But he gave him the money, because Sakul was a good master and an honest man, and took a note of hand for thirty.

They hired a cart, tied a sheep behind it for the offering and set out for Telet, to the church of Saint George. The road was long, stony and hot, and Sakul could hardly get down from the cart. Under a huge walnut tree the families of rich merchants were resting: they had come here not so much to pray as to spend the summer. Nato made a bed for her husband by the church wall.

Two days passed well. On the second evening the sky grew black. Lightning tore the clouds, a storm rose, and something cold and round struck Sakul in the face. Then came hail, and with the hail a downpour. Nato threw a rug over him, the old woman ran up with sacks. He lay crouching under the wet, heavy pile, he could hardly breathe, and streams of water ran in under his pillow.

"Let's carry him in!" cried the mother.

"But the three days aren't over," said Nato in despair. "Perhaps it will stop."

It did not stop. At last Sakul himself threw everything off and sat up under the rain. "Have you no God? You are killing me!"

They carried him in. But on the way home he was already coughing and crying out from a pain in his side.

And now he lies at home again. Through the open door he can see the wall of the opposite house, blazing in the noon sun. His mother drives the flies from his face. In the street a mulberry seller goes by with a tray on his head, and shouts with all the strength of his healthy lungs: "Mulberries! Mulberries! Sweet mulberries!"

Sakul's lips are moving. His mother bends over him.

"Sergo the contractor…" he whispers. "The one I owe thirty roubles… He is not a bad man. Perhaps he won't ask for it. But if he does… give him my tools. If that is not enough, sell my belt. Don't leave a debt on my soul."

The old woman does not know what to say. Nato hides her face in her arms and tries with all her might not to sob aloud.

And the little girl by the window goes on moving her finger over the pane, trying to catch a fly, and quietly, imitating the seller, she sings: "Mulberries, mulberries, sweet mulberries…"

## Words to know

- **adze** — a carpenter's tool for shaping wood
- **to pawn** — to leave a thing as a guarantee for borrowed money
- **pilgrimage** — a journey to a holy place
- **contractor** — a person who hires workers and runs a building job

## Think about it

1. Nato and the old woman love Sakul. How could their love do him harm?
2. Count the people who could have given him the fifty kopecks or the paper. Why did nobody do it?`,
      hy: `Նար-Դոսը Միքայել Հովհաննիսյանի (1867–1933) գրական անունն է։ Նա Թիֆլիսում ապրած հայ գրող էր և «Մեր թաղը» պատմվածաշարում նկարագրել է այն աղքատ մարդկանց, որոնց մեջ ինքն էլ ապրում էր։ Այստեղ այդ պատմվածքներից մեկը վերապատմված է այսօրվա լեզվով՝ այս հավելվածի համար, և խիստ կրճատված։

Տխուր պատմություն է և լուրջ հարց է տալիս։

## Պատմվածքը

Դուրգար Սաքուլը կամաց բաց արեց դուռն ու ներս մտավ։

Կինը՝ Նատոն, պպզած հողե հատակին, լվացք էր անում։ Օդը լի էր խոնավությամբ ու ծխով։ Օրորոցում քնած էր ծծկեր երեխան։ Նատոն նայեց ամուսնու հիվանդոտ, թախծոտ դեմքին, և սիրտը ճմլվեց։

— Մի բան գցիր վրաս,— ասաց Սաքուլը թույլ ձայնով ու պառկեց։— Դողում եմ։

Նատոն ծածկեց նրան մի հաստ վերմակով, հետո՝ մյուսով։

— Հիվանդանոց չգնացի՞ր։

— Գնացի։ Հիսուն կոպեկ են ուզում։

— Բա ասում են՝ ով չունի, նրանից չեն վերցնում։

— Ասացին՝ ոստիկանությունից կամ տերտերից թուղթ բեր, որ աղքատ ես։ Տերտերին հանդիպեցի հրապարակում։ «Ջահել մարդ ես,— ասում է,— մի օր աշխատիր, կվաստակես»։ Ասում եմ՝ ուժ չունեմ։ «Լավ,— ասում է,— կիրակի օրն արի ժամ, կտամ»։

Իսկ օրը երկուշաբթի էր։

Երեք տարի էր՝ այդ հիվանդությունը մաշում էր Սաքուլին։ Սկզբում դեռ քիչ-միչ կարողանում էր աշխատել, իսկ հիմա ուրագը մի քանի անգամ իջեցնելուց հետո շունչը կտրվում էր, և սիրտն այնպես էր խփում, կարծես դուրս պիտի թռչի։ Այդ երեք տարում ինչ ունեին, կա՛մ վաճառել էին, կա՛մ գրավ դրել, և այսօր, երբ հիսուն կոպեկ էր պետք, չկար։

— Սաքո՛ւլ ջան,— հանկարծ ասաց Նատոն,— գիշերս զարմանալի երազ տեսա։ Մի կարմիր ձիավոր, թուրը ձեռքին, վրադ էր սլանում։ «Ի՞նչ ես պառկել,— ասում է,— ինչո՞ւ չես գալիս ինձ մոտ»։ Արի մայրիկին գուշակի մոտ ուղարկենք։ Գուցե սուրբն է քեզ կանչում։

— Է՛լի սուրբ,— դառնությամբ ասաց Սաքուլը։— Արե՛ք, ինչ ուզում եք։

Մայրը՝ կարճահասակ, չորացած, բարի դեմքով մի պառավ, Նատոյի վերջին քսան կոպեկը կապեց թաշկինակի ծայրին ու գնաց։ Երեք ժամ հետո եկավ՝ զարմացած ու հիացած։

— Ամեն ինչ ասաց, ոնց որ մեր տանը նստած լիներ։ Հիվանդ մարդ կա, ասում է, երկու պստիկ կա, մի պառավ էլ՝ դարդի մեջ։ Իսկ ձիավորը, ասում է, սուրբն է։ Պիտի ուխտ գնա, երեք օր ու գիշեր եկեղեցու պատի տակ պառկի, առաստաղը երկինքը լինի, անկողինը՝ գետինը։

— Ինչո՞վ գնանք,— ասաց Սաքուլը։— Հիվանդանոցի հիսուն կոպեկը չունեմ։

— Տունը գրա՛վ դիր։

— Իսկ որ մեռա՞։ Հաց մի կերպ կգտնեք, գոնե այս խղճուկ տունը ձեզ մնա, որ փողոցում չմնաք։

Պառավի աչքերը լցվեցին։ Նատոն գլխաշորի ծայրը սեղմեց դեմքին։ Փոքրիկ աղջիկն էլ լռեց, գոգին դրեց կոճակից, փայտից ու լաթից իր սարքած տիկնիկը և նայում էր մեկ տատին, մեկ մորը, մեկ հորը։

— Լա՛վ,— վերջապես ասաց Սաքուլը։— Այս մեկն էլ թող ձեր ասածով լինի։

Երեկոյան նա գնաց ծանոթ կապալառուի՝ աղա Սերգոյի մոտ։ Խոշորամարմին մարդը, ժամացույցի ոսկե շղթան կրծքին, նստել էր տախտակների կույտին ու նայում էր որմնադիրների աշխատանքին։

— Ուստա Սաքո՛ւլ, է՞լի հիվանդ ես։ Արի ինձ մոտ, ինչքան ուզես, գործ ունեմ։

— Ո՞նց չեմ ուզում, աղա։ Սրանց որ տեսնում եմ, ներսս կրակ է ընկնում։ Բայց ձեռքերումս ուժ չկա։

Սաքուլը, բացի հին տասը ռուբլի պարտքից, քսան էլ խնդրեց և տունը գրավ առաջարկեց։ Սերգոն բարեհոգի ծիծաղեց. «Քո տո՞ւնը։ Մի քացի տամ, կփլվի»։ Բայց փողը տվեց, որովհետև Սաքուլը լավ վարպետ էր ու ազնիվ մարդ, և երեսուն ռուբլու պարտամուրհակ վերցրեց։

Սայլ վարձեցին, հետևից մատաղի ոչխարը կապեցին ու ճանապարհ ընկան Թելեթ՝ սուրբ Գևորգի եկեղեցի։ Ճանապարհը երկար էր, քարքարոտ, օրը՝ տոթ, և Սաքուլը հազիվ իջավ սայլից։ Վիթխարի ընկուզենու տակ հանգստանում էին հարուստ վաճառականների ընտանիքները, որոնք այստեղ եկել էին ոչ այնքան աղոթելու, որքան ամառն անցկացնելու։ Նատոն ամուսնու անկողինը գցեց եկեղեցու պատի տակ։

Երկու օրը լավ անցավ։ Երկրորդ օրվա երեկոյան երկինքը սևացավ։ Կայծակները պատռեցին ամպերը, փոթորիկ բարձրացավ, և մի սառը, կլոր բան խփեց Սաքուլի դեմքին։ Հետո կարկուտը սաստկացավ, կարկուտի հետ՝ հորդ անձրևը։ Նատոն վրան կապերտ գցեց, պառավը պարկեր բերեց։ Սաքուլը կուչ էր եկել թաց, ծանր կույտի տակ, հազիվ էր շնչում, իսկ ջուրն առվակներով հոսում էր բարձի տակ։

— Վերցնե՛նք, ներս տանենք,— գոչեց մայրը։

— Բա երեք օրը չի լրացել,— հուսահատ ասաց Նատոն։— Գուցե կտրվի։

Չկտրվեց։ Վերջապես Սաքուլն ինքը շպրտեց վրայի ծանրությունն ու նստեց անձրևի տակ։

— Տո՛, դուք աստված չունե՞ք։ Սպանեցի՛ք ինձ։

Նրան ներս տարան։ Բայց վերադարձի ճանապարհին նա արդեն հազում էր և գոռում կողքի ցավից։

Եվ ահա նորից պառկած է տանը։ Բաց դռնից երևում է դիմացի տան պատը, որ շողում է կեսօրվա արևի տակ։ Մայրը քշում է ճանճերը նրա դեմքից։ Փողոցով անցնում է թութ ծախողը՝ սկուտեղը գլխին, և առողջ թոքերի ամբողջ ուժով կանչում է. «Թո՛ւթ, թո՛ւթ, քաղցր թո՛ւթ»։

Սաքուլի շրթունքները շարժվում են։ Մայրը կռանում է վրան։

— Կապալառու Սերգոն…— շշնջում է նա,— որին երեսուն ռուբլի եմ պարտք… վատ մարդ չէ։ Գուցե չուզի։ Բայց եթե ուզի… գործիքներս տվեք։ Չհերիքի՝ գոտիս ծախեք։ Հոգիս պարտքով մի՛ թողեք։

Պառավը չգիտի՝ ինչ ասի։ Նատոն դեմքը թաքցնում է թևերի մեջ և ամբողջ ուժով աշխատում է բարձրաձայն չհեկեկալ։

Իսկ պատուհանի մոտ փոքրիկ աղջիկը շարունակում է մատը շարժել ապակու վրայով, որ ճանճ բռնի, և կամացուկ, վաճառողին նմանակելով, երգում է. «Թութ, թութ, քաղցր թութ…»։

## Բառարան

- **ուրագ** — փայտ տաշելու ատաղձագործական գործիք
- **գրավ դնել** — փողի դիմաց իրը թողնել որպես երաշխիք
- **ուխտ գնալ** — սրբավայր այցելել
- **կապալառու** — շինարարական գործ վերցնող և բանվոր վարձող մարդ
- **պարտամուրհակ** — պարտքը հաստատող թուղթ

## Մտածի՛ր

1. Նատոն ու պառավը սիրում են Սաքուլին։ Ինչպե՞ս կարող էր նրանց սերը վնասել նրան։
2. Հաշվի՛ր, թե քանի մարդ կարող էր տալ այդ հիսուն կոպեկը կամ թուղթը։ Ինչո՞ւ ոչ ոք չտվեց։`,
      ru: `Нар-Дос — псевдоним Микаэла Ованнисяна (1867–1933), армянского писателя из Тифлиса (теперь Тбилиси). В цикле рассказов «Наш квартал» он описал бедняков, среди которых жил сам. Здесь один из этих рассказов дан в переводе-пересказе для этого приложения и сильно сокращён.

Это грустная история, и она задаёт серьёзный вопрос.

## Рассказ

Плотник Сакул тихо отворил дверь и вошёл.

Жена его Нато, сидя на корточках на земляном полу, стирала в корыте бельё. Воздух был полон сырости и дыма. В люльке спал грудной ребёнок. Нато взглянула на болезненное, печальное лицо мужа, и сердце у неё сжалось.

— Накинь на меня что-нибудь, — сказал он слабым голосом и лёг. — Знобит.

Она укрыла его одним толстым одеялом, потом другим.

— Ты разве не был в больнице?

— Был. Пятьдесят копеек просят.

— Так ведь говорят, у кого нет, с тех не берут!

— Сказали: принеси бумагу из полиции или от священника, что ты бедный. Встретил я священника на площади. «Ты, — говорит, — человек молодой, поработай денёк — и заработаешь». Сил, говорю, нет. «Ну ладно, — говорит, — приходи в воскресенье в церковь, дам».

А был понедельник.

Три года эта болезнь подтачивала Сакула. Сначала он ещё мог понемногу работать, а теперь после нескольких взмахов тесла дыхание у него обрывалось и сердце стучало так, словно выскочит. За эти три года всё, что было в доме, продали или заложили, и вот сегодня, когда понадобилось пятьдесят копеек, их не нашлось.

— Сакул, родной, — вдруг сказала Нато, — я сегодня такой чудной сон видела! Летит на тебя красный всадник с мечом в руке. «Что, — говорит, — лежишь? Почему ко мне не идёшь?» Пошлём матушку к гадалке. Может, это святой тебя зовёт.

— Опять святые, — горько сказал Сакул. — Делайте что хотите.

Мать его, маленькая высохшая старушка с добрым лицом, завязала последние двадцать копеек Нато в уголок платка и ушла. Вернулась через три часа, изумлённая.

— Всё сказала, будто у нас дома сидела! Есть, говорит, больной человек, есть двое маленьких, есть старуха, которая горюет. А всадник, говорит, — святой. Надо ехать на богомолье и три дня и три ночи пролежать под стеной церкви: небо чтобы было потолком, а земля — постелью.

— На что же мы поедем? — сказал Сакул. — У меня на больницу полтинника нет.

— Дом заложи!

— А если умру? Хлеба вы как-нибудь добудете, а этот жалкий домишко пусть хоть вам останется, чтобы не на улице.

Глаза старушки наполнились слезами. Нато прижала к лицу конец платка. Даже маленькая девочка затихла, положила на колени куклу, которую сама смастерила из пуговицы, палочки и тряпки, и смотрела то на бабушку, то на мать, то на отца.

— Ладно, — сказал наконец Сакул. — Пусть и на этот раз будет по-вашему.

Вечером он пошёл к знакомому подрядчику, ага Серго. Крупный мужчина с золотой цепочкой от часов сидел на груде досок и смотрел, как работают каменщики.

— Уста Сакул! Всё хвораешь? Приходи ко мне, работы сколько хочешь.

— Как не хотеть, ага! Гляжу на них — и внутри огнём горит. А в руках силы нет.

К десяти рублям старого долга он попросил ещё двадцать и предложил в залог дом. Серго добродушно рассмеялся: «Дом? Да я его ногой пну — он и завалится!» Но деньги дал, потому что Сакул был хороший мастер и честный человек, и взял с него вексель на тридцать рублей.

Наняли телегу, привязали сзади жертвенную овцу и отправились в Телет, к церкви Святого Георгия. Дорога была долгая, каменистая, день знойный, и Сакул едва сошёл с телеги. Под огромным ореховым деревом отдыхали семьи богатых купцов: они приехали сюда не столько молиться, сколько провести лето. Нато постелила мужу постель под церковной стеной.

Два дня прошли хорошо. К вечеру второго дня небо почернело. Молнии разорвали тучи, поднялась буря, и что-то холодное и круглое ударило Сакула по лицу. Посыпался град, а с градом хлынул ливень. Нато набросила на мужа палас, старуха принесла мешки. Он лежал, скорчившись под мокрой тяжёлой грудой, и едва дышал, а вода ручейками бежала под подушку.

— Берём его, несём в дом! — закричала мать.

— Так ведь трёх дней не прошло, — в отчаянии сказала Нато. — Может, перестанет.

Не перестало. Наконец Сакул сам сбросил с себя всё и сел под дождём.

— Бога в вас нет? Вы же меня убили!

Его унесли в дом. Но на обратном пути он уже кашлял и кричал от боли в боку.

И вот он снова лежит дома. В открытую дверь видна стена напротив, пылающая на полуденном солнце. Мать отгоняет мух от его лица. По улице с лотком на голове проходит продавец тутовых ягод и кричит во всю силу своих здоровых лёгких: «Тута, тута, сладкая тута!»

Губы Сакула шевелятся. Мать наклоняется к нему.

— Подрядчик Серго… — шепчет он. — Тот, кому я тридцать рублей должен… Он человек неплохой. Может, и не спросит. А если спросит… отдайте мои инструменты. Не хватит — пояс продайте. Не оставляйте долга на моей душе.

Старушка не знает, что сказать. Нато прячет лицо в сгиб руки и изо всех сил старается не зарыдать вслух.

А маленькая девочка у окна всё водит пальцем по стеклу, чтобы поймать муху, и тихонько, подражая продавцу, напевает: «Тута, тута, сладкая тута…»

## Слова

- **тесло** — плотничий инструмент для обтёсывания дерева
- **заложить** — оставить вещь в залог за взятые деньги
- **богомолье** — поездка к святому месту
- **подрядчик** — человек, который берётся за стройку и нанимает рабочих
- **вексель** — бумага, подтверждающая долг

## Подумай

1. Нато и старушка любят Сакула. Как же их любовь могла ему повредить?
2. Посчитай, сколько людей могли дать ему этот полтинник или бумагу. Почему никто не дал?`,
    },
    [
      q(
        t("In Nar-Dos's 'Sakul Went on a Pilgrimage', why is Sakul not treated at the hospital?", "Նար-Դոսի «Սաքուլն ուխտ գնաց» պատմվածքում ինչո՞ւ Սաքուլին չեն բուժում հիվանդանոցում։", "Почему в рассказе Нар-Доса «Сакул отправился на богомолье» Сакула не лечат в больнице?"),
        [t("The doctors do not know his illness", "Բժիշկները չգիտեն նրա հիվանդությունը", "Врачи не знают его болезни"), t("He refuses to take medicine", "Հրաժարվում է դեղ ընդունելուց", "Он отказывается от лекарств"), t("There is no hospital in the city", "Քաղաքում հիվանդանոց չկա", "В городе нет больницы"), t("He has neither fifty kopecks nor a paper proving that he is poor", "Չունի ո՛չ հիսուն կոպեկ, ո՛չ աղքատությունը հաստատող թուղթ", "У него нет ни полтинника, ни бумаги о бедности")],
        3,
        t("A small sum and other people's indifference close the hospital door to him.", "Մի չնչին գումար և ուրիշների անտարբերությունը փակում են հիվանդանոցի դուռը նրա առջև։", "Ничтожная сумма и чужое равнодушие закрывают перед ним двери больницы."),
      ),
      q(
        t("What do Sakul's last words about his debt show in the story by Nar-Dos?", "Ի՞նչ են ցույց տալիս Սաքուլի վերջին խոսքերը պարտքի մասին Նար-Դոսի պատմվածքում։", "Что показывают последние слова Сакула о долге в рассказе Нар-Доса?"),
        [t("He wants to stay honest even when he is dying", "Նույնիսկ մեռնելիս ուզում է ազնիվ մնալ", "Он хочет остаться честным, даже умирая"), t("He is afraid that Sergo will beat him", "Վախենում է, որ Սերգոն իրեն կծեծի", "Он боится, что Серго его побьёт"), t("He is angry with his family", "Բարկացած է ընտանիքի վրա", "Он сердится на семью")],
        0,
        t("He owns almost nothing, yet he is ready to give up his tools so as not to leave a debt.", "Գրեթե ոչինչ չունի, բայց պատրաստ է գործիքներն էլ տալ, միայն թե պարտք չթողնի։", "У него почти ничего нет, но он готов отдать инструменты, лишь бы не оставить долга."),
      ),
      q(
        t("At the end of 'Sakul Went on a Pilgrimage' a mulberry seller shouts cheerfully in the street. What effect does this have?", "«Սաքուլն ուխտ գնաց» պատմվածքի վերջում փողոցում ուրախ կանչում է թութ ծախողը։ Ի՞նչ է տալիս դա։", "В конце рассказа «Сакул отправился на богомолье» на улице весело кричит продавец туты. Какое впечатление это создаёт?"),
        [t("It makes the ending funny", "Վերջը ծիծաղելի է դարձնում", "Делает конец смешным"), t("It shows that Sakul has recovered", "Ցույց է տալիս, որ Սաքուլն առողջացել է", "Показывает, что Сакул выздоровел"), t("Life goes on outside, and the grief in the house feels deeper", "Դրսում կյանքը շարունակվում է, և տան վիշտն ավելի խորն է զգացվում", "Снаружи жизнь идёт своим чередом, и горе в доме чувствуется сильнее"), t("It tells us the price of fruit", "Հայտնում է մրգի գինը", "Сообщает цену ягод")],
        2,
        t("The strong, healthy voice and the dying man's whisper are set side by side: this is contrast.", "Առողջ, ուժեղ ձայնն ու մեռնողի շշուկը դրված են կողք կողքի. սա հակադրություն է։", "Сильный здоровый голос и шёпот умирающего стоят рядом: это контраст."),
      ),
      order(
        t("Put the events of 'Sakul Went on a Pilgrimage' in order.", "Հերթականությամբ դասավորի՛ր «Սաքուլն ուխտ գնաց» պատմվածքի դեպքերը։", "Расставь события рассказа «Сакул отправился на богомолье» по порядку."),
        [t("Nato tells her dream", "Նատոն պատմում է երազը", "Нато рассказывает сон"), t("The mother goes to the fortune-teller", "Մայրը գնում է գուշակի մոտ", "Мать идёт к гадалке"), t("Sakul borrows money from Sergo", "Սաքուլը պարտք է վերցնում Սերգոյից", "Сакул занимает деньги у Серго"), t("A storm breaks at Telet", "Թելեթում փոթորիկ է սկսվում", "В Телете разражается буря")],
      ),
    ],
    25,
  ),
];
