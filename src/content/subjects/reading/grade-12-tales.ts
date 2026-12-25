import { lesson, match, order, q, t } from "../../types";

export const tales = [
  lesson(
    "platos-cave",
    ["The Myth of the Cave — Plato", "Քարանձավի առասպելը — Պլատոն", "Миф о пещере — Платон"],
    {
      en: ["Picture the cave exactly and say what each part stands for", "Explain why the freed prisoner goes back", "Look for 'shadows on the wall' in modern life"],
      hy: ["Ճշգրիտ պատկերացնել քարանձավը և ասել, թե ինչ է նշանակում ամեն մասը", "Բացատրել, թե ինչու է ազատվածը ետ գնում", "Ժամանակակից կյանքում գտնել «պատի ստվերներ»"],
      ru: ["Точно представить пещеру и сказать, что означает каждая её часть", "Объяснить, зачем освобождённый возвращается", "Найти «тени на стене» в современной жизни"],
    },
    {
      en: `Plato (about 428–348 BC) was an Athenian, the pupil of Socrates and the teacher of Aristotle. He wrote no textbooks: his books are conversations. This one stands at the beginning of the seventh book of the *Republic*; Socrates is talking with Glaucon, Plato's brother. It is retold here and abridged.

## Below

"Imagine," said Socrates, "people living in a cave under the ground. A long passage leads up from it to the light. They have been there since childhood, with their legs and necks in chains, so that they stay in one place and look only straight in front of them; they cannot turn their heads. High up behind them a fire is burning. Between the fire and the prisoners runs a road, and along the road a low wall has been built, like the screen that puppet-players have, over which they show their puppets."

"I see it," said Glaucon.

"Now imagine people walking behind that wall and carrying all sorts of things above it: vessels, figures of men and animals made of stone and wood. Some of the carriers talk, and some are silent."

"It is a strange picture, and strange prisoners."

"They are like us," said Socrates. "For what have they ever seen of themselves, or of one another, except the shadows that the fire throws upon the wall in front of them?"

"How could they see anything else, if they have never been able to move their heads?"

"And of the things carried past?"

"Only the shadows."

"And if they could talk together, would they not think that the names they use belong to those shadows? And if the wall gave back an echo when one of the carriers spoke, would they not believe that the shadow was speaking? For such people truth would be nothing but the shadows of things."

"It must be so."

## The way up

"Now see what would happen if one of them were set free. He is suddenly made to stand up, turn his neck, walk, look towards the fire. All of this hurts. The brightness dazzles him, and he cannot make out the things whose shadows he used to see. If someone told him that all he had seen before was nonsense, and that now he is nearer to what is real, and if they pointed to each passing thing and asked him, 'What is it?', would he not be at a loss, and think that what he saw before was truer?"

"Much truer."

"And if he were made to look into the fire itself, would his eyes not ache, and would he not run back to the shadows? And if somebody dragged him up the steep, rough passage and did not let him go until he had pulled him out into the light of the sun, would he not be in pain and angry? And in the light, with his eyes full of the glare, he would not be able to see even one of the things we call real."

"Not at once."

"No, he would have to get used to it. First he would see shadows most easily, then reflections of people and trees in the water, then the things themselves. After that he would look at the sky by night, at the stars and the moon. And last of all he could look at the sun, the sun itself in its own place. Then he would understand that it is the sun that gives the seasons and the years, and that it is in a way the cause of everything he had seen."

"That would be the last step."

## The way back

"And when he remembers his first home, and what was called wisdom there, and his fellow prisoners, will he not think himself happy for the change, and pity them? They used to give one another honours and prizes: for the one who saw the passing shadows most sharply and best remembered which of them came first, which later, and which together, and so could guess what would come next. Do you think he would long for those prizes?"

"I think he would rather suffer anything than live like that."

"Now suppose he goes down once more and takes his old seat. He has come straight out of the sunshine; he will see nothing but blackness. And if, before his eyes recover, he has to take part in their game of guessing shadows, what a laughing-stock he will be! Look at him, they will say: that is what comes of climbing. He went up with good eyes and came down with bad ones; let nobody follow him. And should anyone try to untie them and lead them out, then, if they could catch him, would they not kill him?"

"They certainly would," said Glaucon.

And yet, says Socrates, the one who has seen the light must go down again, for a city can be well governed only by those who do not hunger for power and who know something better than prizes for shadows. Nor is education what some people claim it to be, when they promise to put knowledge into a soul that has none, as if they were putting sight into blind eyes. The power to see is already in everyone. The art is to turn the whole person round, away from the dark and towards the light.

When Plato wrote these lines, his readers knew that Athens had put Socrates to death in 399 BC.

## Words to know

- **to dazzle**: to blind for a moment with strong light
- **allegory**: a picture or tale in which every part stands for an idea
- **reflection**: the image of a thing in water or a mirror
- **to be at a loss**: not to know what to say or do

## Think about it

1. What are the shadows on your wall, and who carries the figures?
2. Is the man who comes back obliged to disturb people who are content? Why?`,
      hy: `Պլատոնը (մ. թ. ա. մոտ 428–348) աթենացի էր, Սոկրատեսի աշակերտը և Արիստոտելի ուսուցիչը։ Նա դասագրքեր չի գրել. նրա գրքերը զրույցներ են։ Այս մեկը «Պետություն» երկի յոթերորդ գրքի սկզբից է. Սոկրատեսը խոսում է Պլատոնի եղբոր՝ Գլավկոնի հետ։ Այստեղ այն վերապատմված է և կրճատված։

## Ներքևում

— Պատկերացրո՛ւ,— ասաց Սոկրատեսը,— մարդկանց, որոնք ապրում են գետնի տակ՝ քարանձավում։ Երկար մի անցուղի այնտեղից տանում է դեպի լույսը։ Նրանք այնտեղ են մանկուց՝ ոտքերից ու վզից շղթայված, այնպես որ մնում են նույն տեղում և նայում են միայն ուղիղ առաջ. գլուխը շրջել չեն կարող։ Նրանց ետևում, վերևում, կրակ է վառվում։ Կրակի և բանտարկյալների միջև ճանապարհ է անցնում, իսկ ճանապարհի երկայնքով ցածր պատ է շարված, նման այն վարագույրին, որի վրայից տիկնիկավարները ցույց են տալիս իրենց տիկնիկները։

— Տեսնում եմ,— ասաց Գլավկոնը։

— Հիմա պատկերացրու, որ այդ պատի ետևով մարդիկ են անցնում և պատից վեր պահած զանազան իրեր են տանում՝ անոթներ, քարից ու փայտից շինված մարդկանց և կենդանիների արձանիկներ։ Տանողներից ոմանք խոսում են, ոմանք՝ լռում։

— Տարօրինակ պատկեր է, և տարօրինակ բանտարկյալներ։

— Նրանք նման են մեզ,— ասաց Սոկրատեսը։— Չէ՞ որ իրենցից ու իրարից երբևէ ի՞նչ են տեսել՝ բացի այն ստվերներից, որ կրակը գցում է դիմացի պատին։

— Ուրիշ ի՞նչ կարող էին տեսնել, եթե ամբողջ կյանքում չեն կարողացել գլուխը շրջել։

— Իսկ տարվող իրերի՞ց։

— Միայն ստվերները։

— Եվ եթե կարողանային խոսել իրար հետ, չէի՞ն կարծի, թե իրենց գործածած անունները հենց այդ ստվերների անուններն են։ Իսկ եթե պատն արձագանք տար, երբ անցնողներից մեկը խոսեր, չէի՞ն հավատա, թե խոսողը ստվերն է։ Այդպիսի մարդկանց համար ճշմարտությունը իրերի ստվերներից բացի ուրիշ ոչինչ չէր լինի։

— Անխուսափելիորեն։

## Դեպի վեր

— Իսկ հիմա տես, թե ինչ կլիներ, եթե նրանցից մեկին ազատեին։ Հանկարծ ստիպում են վեր կենալ, վիզը շրջել, քայլել, նայել դեպի կրակը։ Այդ ամենը ցավ է պատճառում։ Պայծառությունը շլացնում է, և նա չի կարողանում տեսնել այն իրերը, որոնց ստվերներն էր առաջ տեսնում։ Եթե մեկն ասեր, թե նախկինում տեսածը դատարկ բան էր, իսկ հիմա ինքն ավելի մոտ է իսկականին, և մատնացույց անելով ամեն անցնող իր՝ հարցներ՝ «Ի՞նչ է սա», չէ՞ր շփոթվի, չէ՞ր կարծի, թե առաջ տեսածն ավելի ճշմարիտ էր։

— Շա՜տ ավելի ճշմարիտ։

— Իսկ եթե ստիպեին նայել հենց կրակին, աչքերը չէի՞ն ցավի, և նա ետ չէ՞ր փախչի ստվերների մոտ։ Իսկ եթե մեկը նրան ուժով քարշ տար դժվար, զառիվեր անցուղով և բաց չթողներ, մինչև արևի լույս աշխարհ կհաներ, չէ՞ր տանջվի ու զայրանա։ Եվ լույսի մեջ, շլացած աչքերով, նա չէր կարողանա տեսնել նույնիսկ մեկը այն բաներից, որոնք մենք իսկական ենք կոչում։

— Միանգամից՝ ոչ։

— Այո՛, պետք է վարժվեր։ Սկզբում ամենից հեշտ կտեսներ ստվերները, հետո՝ մարդկանց ու ծառերի արտացոլանքը ջրում, հետո՝ հենց իրերը։ Դրանից հետո կնայեր գիշերային երկնքին՝ աստղերին ու լուսնին։ Եվ ամենից վերջում կկարողանար նայել արևին, հենց արևին՝ իր տեղում։ Եվ այդ ժամանակ կհասկանար, որ նա է տալիս եղանակներն ու տարիները, և որ նա է ինչ-որ կերպ պատճառը այն ամենի, ինչ ինքը տեսել էր։

— Դա կլիներ վերջին քայլը։

## Ետդարձը

— Իսկ երբ նա հիշի իր առաջին բնակավայրը, այն, ինչ այնտեղ իմաստություն էին կոչում, և իր բանտակիցներին, իրեն երջանիկ չի՞ համարի այդ փոփոխության համար, չի՞ խղճա նրանց։ Չէ՞ որ նրանք իրար պատիվներ ու պարգևներ էին տալիս. պարգևը ստանում էր նա, ով ամենից սուր էր տեսնում անցնող ստվերները, ամենից լավ էր հիշում, թե որն է գալիս առաջ, որը՝ հետո, որոնք՝ միասին, և կարող էր գուշակել հաջորդը։ Ի՞նչ ես կարծում, նա կկարոտե՞ր այդ պարգևներին։

— Կարծում եմ՝ ամեն ինչ կտաներ, միայն թե այդպես չապրեր։

— Բայց պատկերացրու, որ նա նորից իջնում է և նստում իր հին տեղը։ Արևից հանկարծ եկած՝ աչքերը մթությամբ չե՞ն լցվի։ Եվ եթե, քանի դեռ վատ է տեսնում, ստիպված լինի ստվերներ ճանաչելու մեջ մրցել նրանց հետ, ովքեր միշտ այնտեղ են եղել, չե՞ն ծիծաղի նրա վրա։ Կասեն՝ վեր գնաց ու փչացած աչքերով ետ եկավ, չարժե նույնիսկ փորձել վեր ելնել։ Իսկ եթե կարողանային ձեռք բարձրացնել նրա վրա, ով ջանում է իրենց ազատել և վեր տանել, մի՞թե չէին սպանի։

— Անպայման կսպանեին,— ասաց Գլավկոնը։

Եվ, այնուամենայնիվ, ասում է Սոկրատեսը, լույսը տեսածը պետք է նորից իջնի, որովհետև քաղաքը լավ կարող են կառավարել միայն նրանք, ովքեր քաղցած չեն իշխանության համար և ստվերների պարգևներից ավելի լավ բան գիտեն։ Կրթությունն էլ այն չէ, ինչ ոմանք են խոստանում, թե գիտելիք կդնեն հոգու մեջ, որտեղ այն չկա, կարծես կույր աչքերի մեջ տեսողություն դնեին։ Տեսնելու կարողությունն արդեն կա ամեն մարդու մեջ։ Արվեստն այն է, որ ամբողջ մարդուն շրջես՝ խավարից դեպի լույսը։

Երբ Պլատոնը գրում էր այս տողերը, նրա ընթերցողները գիտեին, որ մ. թ. ա. 399 թվականին Աթենքը մահապատժի էր ենթարկել Սոկրատեսին։

## Բառեր

- **շլացնել**՝ ուժեղ լույսով մի պահ կուրացնել
- **այլաբանություն**՝ պատկեր, որի ամեն մասը մի գաղափար է նշանակում
- **արտացոլանք**՝ իրի պատկերը ջրի կամ հայելու մեջ
- **զառիվեր**՝ դեպի վեր տանող թեք ճանապարհ

## Մտածիր

1. Որո՞նք են քո պատի ստվերները, և ովքե՞ր են արձանիկները տանողները։
2. Վերադարձողը պարտավո՞ր է անհանգստացնել գոհ մարդկանց։ Ինչո՞ւ։`,
      ru: `Платон (около 428–348 до н. э.) — афинянин, ученик Сократа и учитель Аристотеля. Учебников он не писал: его книги — это беседы. Эта открывает седьмую книгу «Государства»; Сократ говорит с Главконом, братом Платона. Здесь она дана в сокращённом пересказе.

## Внизу

— Представь себе, — сказал Сократ, — людей, живущих под землёй, в пещере. Длинный ход ведёт из неё наверх, к свету. Они там с детства, в оковах на ногах и на шее, так что остаются на месте и смотрят только прямо перед собой: повернуть голову они не могут. Высоко позади них горит огонь. Между огнём и узниками проходит дорога, а вдоль неё сложена невысокая стена, вроде той ширмы, над которой кукольники показывают своих кукол.

— Представляю, — сказал Главкон.

— Теперь представь, что за этой стеной идут люди и несут над ней всякую утварь, фигуры людей и животных из камня и дерева. Одни из несущих разговаривают, другие молчат.

— Странная картина и странные узники.

— Они похожи на нас, — сказал Сократ. — Разве видели они когда-нибудь, у себя или друг у друга, что-либо кроме теней, которые огонь отбрасывает на стену перед ними?

— Как же иначе, если они всю жизнь не могли повернуть головы?

— А от проносимых вещей?

— Тоже только тени.

— И если бы они могли беседовать, разве не думали бы они, что произносимые ими имена принадлежат этим теням? А если бы стена отдавала эхо, когда кто-то из проходящих заговорит, разве не решили бы они, что говорит тень? Истиной для таких людей были бы одни лишь тени вещей.

— Неизбежно.

## Путь наверх

— А теперь посмотри, что было бы, если бы одного из них освободили. Его вдруг заставляют встать, повернуть шею, идти, взглянуть в сторону огня. Всё это причиняет боль. Блеск слепит его, и он не может разглядеть вещи, тени от которых видел раньше. Если бы ему сказали, что прежде он видел пустяки, а теперь он ближе к настоящему, и, указывая на каждую проносимую вещь, спрашивали бы: «Что это?» — разве не растерялся бы он, разве не счёл бы, что прежнее было правдивее?

— Гораздо правдивее.

— А если бы его заставили смотреть на самый огонь, разве не заболели бы у него глаза и не бросился бы он назад, к теням? А если бы кто-то силой потащил его вверх по крутому, неровному ходу и не отпускал, пока не вытащит на солнечный свет, — разве он не страдал бы и не возмущался? И на свету, с ослеплёнными глазами, не смог бы разглядеть ни одной из тех вещей, которые мы называем настоящими.

— Сразу — не смог бы.

— Да, тут нужна привычка. Сначала легче всего ему было бы видеть тени, потом — отражения людей и деревьев в воде, а затем и сами вещи. После этого он стал бы смотреть на ночное небо, на звёзды и луну. И наконец смог бы взглянуть на солнце — на само солнце, на его собственном месте. И тогда понял бы, что от него зависят времена года и что оно каким-то образом причина всего, что он видел.

— Это было бы последним шагом.

## Путь назад

— А вспомнив своё прежнее жилище, тамошнюю премудрость и своих товарищей по заключению, не сочтёт ли он себя счастливым и не пожалеет ли их? Они ведь воздавали друг другу почести и награды: тому, кто острее всех различал проходящие тени и лучше запоминал, какие появляются раньше, какие позже, а какие вместе, и потому угадывал, что будет дальше. Как думаешь, тосковал бы он по этим наградам?

— Думаю, он согласился бы терпеть что угодно, лишь бы не жить так.

— А теперь пусть он опять сойдёт вниз и сядет, где сидел. Он пришёл прямо с солнца и будет видеть одну черноту. И если, пока глаза не привыкли, ему придётся участвовать в их игре — кто лучше угадает тень, — какой поднимется хохот! Вот, скажут, полюбуйтесь: ушёл зрячим, а воротился полуслепым; нечего туда и лазить. А если кто-нибудь начнёт снимать с них цепи и звать к выходу, то, доведись им его поймать, разве они его не убьют?

— Непременно убили бы, — сказал Главкон.

И всё же, говорит Сократ, увидевший свет должен спуститься снова, ибо городом хорошо управляют лишь те, кто не жаждет власти и знает нечто лучшее, чем награды за тени. Да и образование — вовсе не то, что обещают иные: будто они вложат в душу знание, которого в ней нет, как вложили бы зрение в слепые глаза. Способность видеть уже есть в каждом. Искусство в том, чтобы повернуть всего человека — от тьмы к свету.

Когда Платон писал эти строки, его читатели помнили, что в 399 году до н. э. Афины казнили Сократа.

## Слова

- **узник** — тот, кто заключён в тюрьму, пленник
- **утварь** — посуда и домашние вещи
- **аллегория** — картина или рассказ, где каждая часть означает мысль
- **премудрость** — мудрость (часто с иронией)

## Подумай

1. Что за тени на твоей стене и кто проносит фигуры?
2. Обязан ли вернувшийся тревожить людей, которые всем довольны? Почему?`,
    },
    [
      q(t("In Plato's Myth of the Cave, why do the prisoners take shadows for real things?", "Պլատոնի Քարանձավի առասպելում ինչո՞ւ են բանտարկյալները ստվերներն իսկական իրեր համարում։", "Почему в платоновском мифе о пещере узники принимают тени за настоящие вещи?"), [t("They are blind", "Նրանք կույր են", "Они слепы"), t("The guards lie to them", "Պահակները խաբում են նրանց", "Их обманывают стражники"), t("They have never seen anything else to compare them with", "Երբեք ուրիշ բան չեն տեսել, որ համեմատեն", "Они никогда не видели ничего другого, с чем можно сравнить"), t("They prefer dreams to life", "Երազանքը գերադասում են կյանքից", "Они предпочитают мечты жизни")], 2, t("Chained since childhood, they have only one source of experience: the wall.", "Մանկուց շղթայված լինելով՝ փորձի միայն մեկ աղբյուր ունեն՝ պատը։", "Они скованы с детства, и единственный источник опыта для них — стена.")),
      q(t("In Plato's Myth of the Cave, why does the freed prisoner at first want to return to the shadows?", "Պլատոնի Քարանձավի առասպելում ազատվածն ինչո՞ւ է սկզբում ուզում վերադառնալ ստվերների մոտ։", "Почему в мифе Платона о пещере освобождённый сначала хочет вернуться к теням?"), [t("Light hurts eyes used to darkness", "Լույսը ցավեցնում է խավարին վարժված աչքերը", "Свет причиняет боль глазам, привыкшим к темноте"), t("He has left his tools behind", "Այնտեղ է թողել գործիքները", "Он оставил там инструменты"), t("The others call him back", "Մյուսները կանչում են նրան", "Его зовут остальные")], 0, t("Plato shows that learning the truth can be painful before it becomes a joy.", "Պլատոնը ցույց է տալիս, որ ճշմարտությունն իմանալը սկզբում կարող է ցավոտ լինել և հետո միայն դառնալ ուրախություն։", "Платон показывает: узнавать истину сначала бывает больно и лишь потом радостно.")),
      q(t("What does Plato's Myth of the Cave say about education?", "Ի՞նչ է ասում Պլատոնի Քարանձավի առասպելը կրթության մասին։", "Что говорит об образовании платоновский миф о пещере?"), [t("It pours knowledge into an empty mind", "Այն գիտելիք է լցնում դատարկ մտքի մեջ", "Оно вливает знания в пустой ум"), t("It turns a person who can already see towards the light", "Տեսնել կարողացող մարդուն շրջում է դեպի լույսը", "Оно поворачивает к свету человека, который уже способен видеть"), t("It is useful only for rulers", "Այն պետք է միայն կառավարողներին", "Оно полезно только правителям")], 1, t("The ability to see is in everyone; the teacher's art is to turn it round.", "Տեսնելու կարողությունը բոլորի մեջ կա, ուսուցչի արվեստը այն շրջելն է։", "Способность видеть есть у каждого; искусство учителя — повернуть её.")),
      match(t("Match the images of Plato's Myth of the Cave with their usual meaning.", "Համապատասխանեցրու Պլատոնի Քարանձավի առասպելի պատկերներն ու դրանց ընդունված իմաստները։", "Соедини образы платоновского мифа о пещере с их обычным толкованием."), [[t("the shadows", "ստվերները", "тени"), t("what seems true", "այն, ինչ ճշմարիտ է թվում", "то, что кажется истиной")], [t("the chains", "շղթաները", "оковы"), t("habit and ignorance", "սովորությունն ու անգիտությունը", "привычка и незнание")], [t("the way up", "դեպի վեր ճանապարհը", "путь наверх"), t("learning", "ուսումնառությունը", "учение")], [t("the sun", "արևը", "солнце"), t("the highest truth and good", "բարձրագույն ճշմարտությունն ու բարին", "высшая истина и благо")]]),
    ],
    25,
  ),
  lesson(
    "blind-men-elephant",
    ["The Blind Men and the Elephant — Indian parable", "Կույրերն ու փիղը — հնդկական առակ", "Слепцы и слон — индийская притча"],
    {
      en: ["Explain how each man can be right and wrong at once", "Compare two versions of one parable", "Name what might help people who see different parts of a truth"],
      hy: ["Բացատրել, թե ինչպես կարող է ամեն մեկը միաժամանակ և՛ ճիշտ լինել, և՛ սխալ", "Համեմատել նույն առակի երկու տարբերակ", "Ասել, թե ինչը կօգնի մարդկանց, որոնք ճշմարտության տարբեր մասեր են տեսնում"],
      ru: ["Объяснить, как каждый может быть одновременно прав и неправ", "Сравнить две версии одной притчи", "Назвать, что помогло бы людям, видящим разные части истины"],
    },
    {
      en: `This parable was born in India and is more than two thousand years old. One of its oldest written versions is in the *Udana*, a collection of Buddhist texts; later it was told by Hindus, Jains and the Sufi poets of Persia. Here is a free retelling, first after the Indian version, then after the Persian one.

## The king's morning

In the city of Savatthi there were many teachers, and all of them were quarrelling. "The world is eternal," said some. "The world is not eternal," said others. "It has an end." "It has no end." They had long stopped listening and only waited for the other to breathe in. They wounded one another with words as with spears: "Truth is like this, not like that!" "No, not like that, like this!"

The pupils of the Buddha came and told him about it. He said: "There was once a king in this same city."

This king was troubled by just such wise men at his court. One morning he called a servant.

"Go through the city," he said, "and bring together all the people who were born blind."

They came, holding on to each other's shoulders, and stood in the courtyard listening. Something large was breathing there. There was a smell of hay, and a small bell rang from time to time.

"This is an elephant," said the king. "None of you has ever met one. Come nearer. Touch, and then tell me what an elephant is."

One was led to the head, another to the ear, a third to the tusk; one was given the trunk, one the side, one the leg, one the tail. They took their time and touched with care, as people do who are used to trusting their hands. Then the king went up to them, one after another.

"Have you met the elephant?"

"We have, Majesty."

"Well then, what is it like?"

"An elephant," said the one who had touched the head, "is like a large pot."

"Allow me," said the one at the ear. "It is thin and wide, like a basket for winnowing grain. It moves, and there is wind from it."

"Excuse me, both of you," said the one who had held the tusk. "It is smooth, hard and pointed: a ploughshare."

"Pointed?" cried the one who had been at the leg. "It is a pillar! I put my arms round it."

"A wall," said the man at the side, and shrugged his shoulders. "A warm wall. Where did you find a pillar?"

"It is a rope with a brush at the end!" shouted the one who had held the tail, "and it hit me in the face!"

At first they were polite. Then each felt hurt, for each had been there, had touched it with his own hands, was not repeating gossip. "Do you call me a liar?" "And do you call me a fool?" "An elephant is like this!" "It is not like this!" And they began to beat each other with their fists.

The elephant stood in the middle, chewing. It was, all this time, entirely an elephant.

The king laughed. But the Buddha, says the old book, did not end with laughter. He said: "In just this way do some people cling to their views and quarrel over them. They see only one side of a thing."

## The dark house

Some fifteen centuries later the poet Rumi told it in his own way. In his version nobody is blind.

Some Indians brought an elephant to a town where no such animal had ever been seen and put it for the night in a dark house. People were so curious that they did not wait for the morning. One by one they slipped in and felt about in the darkness with their palms. One touched the trunk: "It is like a water-pipe." One touched the ear: "A fan." One the leg: "A column." One laid his hand upon the back: "It is like a throne."

And Rumi adds: if each of them had held a candle in his hand, the difference would have gone from their words.

## Two endings

Compare them. In the first tale the trouble lies in us: we were born with an eye for only one side. In the second it lies in the circumstances: it is night, and nobody has thought of a light. The first teaches modesty; the second gives hope.

There is something else to notice. Not one of the men lied. Each said honestly what he had touched. The mistake was hidden in a tiny word, *is*. "The part I touched is like a pillar" is the truth. "An elephant is a pillar" is a quarrel.

And one more thing. In neither tale does anybody say: "How interesting! Come and stand in my place, and let me go to yours." That would have cost them a few steps. Around the elephant, step by step, hand by hand, the blind men could have put together the entire animal, which no one of them could have done alone. Scientists do exactly this when they compare measurements, and judges when they hear witnesses.

But let us not make it too easy either. The parable does not say that all opinions are equally good. A person who had said "An elephant is a fish" would simply have been wrong: there was an elephant in the yard, and not a fish. The truth exists. It is only larger than one pair of hands.

## Words to know

- **parable**: a short tale that carries a lesson
- **ploughshare**: the iron blade that cuts the earth
- **to winnow**: to separate grain from chaff with the help of wind
- **to cling**: to hold on tightly

## Think about it

1. Remember a quarrel in which both sides were partly right. What was each of them "touching"?
2. In Rumi's tale a candle would have helped. What could the "candle" be in an argument between people?`,
      hy: `Այս առակը ծնվել է Հնդկաստանում և ավելի քան երկու հազար տարեկան է։ Նրա ամենահին գրավոր տարբերակներից մեկը բուդդայական տեքստերի «Ուդանա» ժողովածուում է։ Հետագայում այն պատմել են հինդուիստները, ջայնիստները, Պարսկաստանի սուֆի բանաստեղծները։ Ահա ազատ վերապատմում՝ նախ հնդկական, հետո պարսկական տարբերակով։

## Արքայի առավոտը

Սավատթի քաղաքում շատ ուսուցիչներ կային, և բոլորը վիճում էին։ «Աշխարհը հավերժ է»,— ասում էին ոմանք։ «Աշխարհը հավերժ չէ»,— ասում էին մյուսները։ «Վերջ ունի»։ «Վերջ չունի»։ Վաղուց այլևս չէին լսում իրար, միայն սպասում էին, որ դիմացինը շունչ քաշի։ Խոսքերով, ինչպես նիզակներով, խոցում էին մեկմեկու. «Ճշմարտությունն այսպես է, այնպես չէ»։ «Չէ՛, այնպես չէ, այսպե՛ս է»։

Բուդդայի աշակերտներն եկան ու պատմեցին նրան։ Նա ասաց. «Մի ժամանակ այս նույն քաղաքում մի արքա կար»։

Այդ արքային էլ ճիշտ այդպիսի իմաստուններն էին հոգնեցրել պալատում։ Մի առավոտ նա կանչեց ծառային.

— Շրջի՛ր քաղաքում և հավաքիր բոլոր ի ծնե կույրերին։

Նրանք եկան՝ իրար ուսերից բռնած, և բակում կանգնած՝ ականջ դրեցին։ Մեծ մի բան էր շնչում այնտեղ։ Խոտի հոտ էր գալիս, և մեկ-մեկ փոքրիկ զանգ էր զնգում։

— Սա փիղ է,— ասաց արքան։— Ձեզնից ոչ ոք երբեք փղի չի հանդիպել։ Մոտեցե՛ք։ Շոշափեցեք և հետո ինձ ասեք, թե ինչ բան է փիղը։

Մեկին տարան գլխի մոտ, մյուսին՝ ականջի, երրորդին՝ ժանիքի. մեկին հասավ կնճիթը, մեկին՝ կողը, մեկին՝ ոտքը, մեկին՝ պոչը։ Նրանք չշտապեցին, շոշափում էին զգույշ, ինչպես անում են ձեռքերին վստահելու սովոր մարդիկ։ Հետո արքան հերթով մոտեցավ նրանց.

— Հանդիպեցի՞ք փղին։

— Հանդիպեցինք, տե՛ր արքա։

— Դե, ուրեմն ինչի՞ է նման։

— Փիղը,— ասաց գլուխը շոշափողը,— նման է մեծ կճուճի։

— Ներողությո՛ւն,— ասաց ականջի մոտ կանգնածը,— բարակ ու լայն է՝ հացահատիկ երնող մաղի պես։ Շարժվում է, և նրանից քամի է փչում։

— Ներեցե՛ք երկուսդ էլ,— ասաց ժանիքը բռնողը,— հարթ է, կարծր ու սուր. խոփ է։

— Սո՞ւր,— բացականչեց ոտքի մոտ եղածը։— Սյո՛ւն է։ Ես գրկել եմ այն։

— Պատ է,— ասաց կողի մոտ կանգնածը և ուսերը թոթվեց։— Տաք պատ։ Ո՞ւր գտաք սյունը։

— Պարան է՝ ծայրին խոզանակ,— գոռաց պոչը բռնողը,— և դեմքիս խփեց։

Սկզբում քաղաքավարի էին։ Հետո ամեն մեկը վիրավորվեց. չէ՞ որ ինքն այնտեղ էր եղել, սեփական ձեռքերով էր շոշափել, բամբասանք չէր կրկնում։ «Ինձ ստախո՞ս ես ասում»։ «Իսկ դու ինձ՝ հիմա՞ր»։ «Փիղն այսպիսին է»։ «Այսպիսին չէ՛»։ Եվ սկսեցին բռունցքներով ծեծել իրար։

Փիղը կանգնած էր մեջտեղում և ծամում էր։ Այդ ամբողջ ժամանակ նա ամբողջությամբ փիղ էր։

Արքան ծիծաղեց։ Բայց Բուդդան, ասում է հին գիրքը, ծիծաղով չավարտեց։ Նա ասաց. «Ճիշտ այսպես ոմանք կառչում են իրենց հայացքներից ու վիճում։ Նրանք տեսնում են իրի միայն մեկ կողմը»։

## Մութ տունը

Շուրջ տասնհինգ դար հետո բանաստեղծ Ռումին այն պատմեց յուրովի։ Նրա տարբերակում կույր չկա։

Հնդիկները մի փիղ էին բերել մի քաղաք, որտեղ այդպիսի կենդանի երբեք չէին տեսել, և գիշերով պահել էին մութ տան մեջ։ Մարդիկ այնքան հետաքրքրասեր էին, որ առավոտին չսպասեցին։ Մեկ-մեկ ներս էին սողոսկում և ափերով խարխափում խավարի մեջ։ Մեկը կնճիթին դիպավ. «Ջրի խողովակի է նման»։ Մեկը՝ ականջին. «Հովհար է»։ Մեկը՝ ոտքին. «Սյուն է»։ Մեկն էլ ձեռքը դրեց մեջքին. «Գահի է նման»։

Եվ Ռումին ավելացնում է. եթե նրանցից ամեն մեկը ձեռքին մոմ ունենար, տարբերությունը կվերանար նրանց խոսքերից։

## Երկու ավարտ

Համեմատիր դրանք։ Առաջին պատմության մեջ դժվարությունը մեր մեջ է. ծնվել ենք՝ միայն մեկ կողմը տեսնելու։ Երկրորդում այն հանգամանքների մեջ է. գիշեր է, և ոչ ոք լույսի մասին չի մտածել։ Առաջինը համեստություն է սովորեցնում, երկրորդը հույս է տալիս։

Մի բան էլ նկատիր։ Այդ մարդկանցից ոչ մեկը չստեց։ Ամեն մեկն ազնվորեն ասաց, թե ինչ է շոշափել։ Սխալը թաքնված էր փոքրիկ «է» բառի մեջ։ «Իմ շոշափած մասը նման է սյան»՝ ճշմարտություն է։ «Փիղը սյուն է»՝ կռիվ է։

Եվ դարձյալ մի բան։ Ոչ մի տարբերակում ոչ ոք չի ասում. «Որքա՜ն հետաքրքիր է։ Արի կանգնիր իմ տեղը, ես էլ գամ քո տեղը»։ Դա ընդամենը մի քանի քայլ կարժենար։ Փղի շուրջը քայլ առ քայլ, ձեռք ձեռքի տված՝ կույրերը կարող էին հավաքել ամբողջ կենդանուն, ինչը ոչ մեկը մենակ չէր կարող։ Գիտնականները հենց այդպես են անում, երբ համեմատում են չափումները, դատավորները՝ երբ լսում են վկաներին։

Բայց շատ էլ չհեշտացնենք։ Առակը չի ասում, թե բոլոր կարծիքները հավասարապես լավն են։ Եթե մեկն ասեր՝ «Փիղը ձուկ է», պարզապես սխալված կլիներ. բակում փիղ էր կանգնած, ոչ թե ձուկ։ Ճշմարտությունը կա։ Միայն թե այն մեծ է մեկ զույգ ձեռքից։

## Բառեր

- **առակ**՝ խրատ պարունակող կարճ պատմություն
- **խոփ**՝ գութանի երկաթե մասը, որը կտրում է հողը
- **երնել**՝ քամու օգնությամբ հատիկը հարդից բաժանել
- **կառչել**՝ ամուր բռնել և բաց չթողնել

## Մտածիր

1. Հիշիր մի վեճ, որտեղ երկու կողմն էլ մասամբ ճիշտ էր։ Ամեն մեկն ի՞նչ էր «շոշափում»։
2. Ռումիի պատմության մեջ մոմը կօգներ։ Ի՞նչը կարող է «մոմ» լինել մարդկանց վեճի մեջ։`,
      ru: `Эта притча родилась в Индии, ей больше двух тысяч лет. Одна из древнейших её записей — в «Удане», собрании буддийских текстов; позже её рассказывали индуисты, джайны и суфийские поэты Персии. Перед тобой свободный пересказ: сначала индийской версии, потом персидской.

## Утро царя

В городе Саваттхи было много учителей, и все они спорили. «Мир вечен», — говорили одни. «Мир не вечен», — говорили другие. «У него есть конец». — «Нет у него конца». Они давно уже не слушали, а только ждали, когда другой переведёт дух. Словами, как копьями, ранили они друг друга: «Истина такова, а не такова!» — «Нет, не такова, а вот какова!»

Ученики Будды пришли и рассказали ему об этом. Он ответил: «Жил когда-то в этом самом городе царь».

Царю тоже докучали при дворе точно такие мудрецы. Однажды утром он позвал слугу:

— Обойди город и собери всех слепых от рождения.

Они пришли, держась за плечи друг друга, и встали во дворе, прислушиваясь. Там дышало что-то большое. Пахло сеном, и время от времени звякал колокольчик.

— Это слон, — сказал царь. — Никто из вас никогда его не встречал. Подойдите. Потрогайте, а потом скажите мне, что такое слон.

Одного подвели к голове, другого к уху, третьего к бивню; кому-то достался хобот, кому-то бок, кому-то нога, кому-то хвост. Они не спешили и ощупывали бережно, как люди, привыкшие доверять своим рукам. Потом царь подошёл к каждому.

— Познакомились со слоном?

— Познакомились, государь.

— И на что же он похож?

— Слон, — сказал тот, кто трогал голову, — похож на большой горшок.

— Позвольте, — сказал стоявший у уха. — Он тонкий и широкий, как корзина, в которой веют зерно. Он движется, и от него ветер.

— Простите вы оба, — сказал державший бивень. — Он гладкий, твёрдый и острый: это лемех.

— Острый?! — вскричал тот, кто был у ноги. — Это столб! Я его обнимал.

— Стена, — сказал стоявший у бока и пожал плечами. — Тёплая стена. Где вы нашли столб?

— Верёвка с кистью на конце! — закричал державший хвост. — И она хлестнула меня по лицу!

Сначала они были вежливы. Потом каждый обиделся: ведь он сам был там, трогал собственными руками, а не пересказывал сплетни. «Ты назвал меня лжецом?» — «А ты меня дураком?» — «Слон такой!» — «Не такой!» И они принялись колотить друг друга кулаками.

Слон стоял посередине и жевал. Всё это время он был целиком и полностью слоном.

Царь смеялся. Но Будда, говорит старая книга, смехом не закончил. Он сказал: «Вот так и иные люди цепляются за свои взгляды и спорят о них. Они видят лишь одну сторону вещи».

## Тёмный дом

Примерно пятнадцать столетий спустя поэт Руми рассказал это по-своему. В его версии слепых нет.

Индийцы привезли слона в город, где такого зверя никогда не видали, и поставили на ночь в тёмный дом. Люди были так любопытны, что не дождались утра. Один за другим они проскальзывали внутрь и шарили ладонями в темноте. Один тронул хобот: «Похоже на водосточную трубу». Другой — ухо: «Это опахало». Третий — ногу: «Колонна». Четвёртый положил руку на спину: «Похоже на трон».

И Руми прибавляет: будь у каждого из них в руке свеча, различие исчезло бы из их слов.

## Два конца

Сравни их. В первой истории беда — в нас самих: мы родились способными видеть лишь одну сторону. Во второй — в обстоятельствах: ночь, и никто не подумал о свете. Первая учит скромности, вторая даёт надежду.

Заметь и другое. Ни один из этих людей не солгал. Каждый честно сказал, что он потрогал. Ошибка пряталась в незаметном скачке от части к целому. «То, что я трогал, похоже на столб» — это правда. «Слон — это столб» — это уже драка.

И ещё одно. Ни в одной из версий никто не говорит: «Как интересно! Встань-ка на моё место, а я перейду на твоё». Это стоило бы нескольких шагов. Обходя слона шаг за шагом, рука к руке, слепцы могли бы собрать целого зверя, чего ни один не сумел бы в одиночку. Именно так поступают учёные, сравнивая измерения, и судьи, выслушивая свидетелей.

Но не будем и слишком упрощать. Притча не говорит, что все мнения одинаково хороши. Скажи кто-нибудь: «Слон — это рыба», — он просто ошибся бы: во дворе стоял слон, а не рыба. Истина есть. Только она больше одной пары рук.

## Слова

- **притча** — короткий рассказ с поучением
- **лемех** — железная часть плуга, режущая землю
- **веять (зерно)** — отделять зерно от шелухи с помощью ветра
- **опахало** — большой веер

## Подумай

1. Вспомни ссору, в которой обе стороны были отчасти правы. Что «трогал» каждый?
2. В истории Руми помогла бы свеча. Что может быть «свечой» в споре между людьми?`,
    },
    [
      q(t("In the Indian parable of the blind men and the elephant, why do the men start fighting?", "Կույրերի և փղի հնդկական առակում ինչո՞ւ են մարդիկ սկսում կռվել։", "Почему в индийской притче о слепцах и слоне люди начинают драться?"), [t("The king promised a prize", "Արքան պարգև էր խոստացել", "Царь пообещал награду"), t("One of them deliberately lied", "Նրանցից մեկը դիտմամբ ստել էր", "Один из них нарочно солгал"), t("The elephant frightened them", "Փիղը վախեցրել էր նրանց", "Слон их напугал"), t("Each takes the part he touched for the whole", "Ամեն մեկն իր շոշափած մասն ամբողջն է կարծում", "Каждый принимает часть, которую потрогал, за целое")], 3, t("Their experience is honest, but their conclusion reaches further than their hands.", "Նրանց փորձն ազնիվ է, բայց եզրակացությունն ավելի հեռու է գնում, քան ձեռքերը։", "Их опыт честен, но вывод идёт дальше, чем достали руки.")),
      q(t("How does Rumi's version of the elephant parable differ from the older Indian one?", "Ինչո՞վ է Ռումիի պատմած փղի առակը տարբերվում հնդկական հին տարբերակից։", "Чем версия притчи о слоне у Руми отличается от древней индийской?"), [t("The people can see, but it is dark", "Մարդիկ տեսնում են, բայց մութ է", "Люди зрячие, но вокруг темно"), t("There are two elephants", "Երկու փիղ կա", "Слонов два"), t("The king is blind", "Արքան է կույր", "Слеп сам царь")], 0, t("So the remedy is within reach: each needs only a candle.", "Ուրեմն ելքը մոտ է. ամեն մեկին միայն մոմ է պետք։", "Значит, выход близок: каждому нужна лишь свеча.")),
      q(t("Which conclusion does NOT follow from the parable of the blind men and the elephant?", "Ո՞ր եզրակացությունը ՉԻ բխում կույրերի և փղի առակից։", "Какой вывод НЕ следует из притчи о слепцах и слоне?"), [t("It is useful to compare experiences", "Օգտակար է համեմատել փորձը", "Полезно сравнивать свой опыт"), t("Any opinion at all is equally true", "Ցանկացած կարծիք հավասարապես ճշմարիտ է", "Любое мнение одинаково верно"), t("One person may see only a part", "Մեկ մարդը կարող է միայն մի մասը տեսնել", "Один человек может видеть лишь часть")], 1, t("There is a real elephant, so 'it is a fish' would simply be false.", "Իսկական փիղ կա, ուստի «ձուկ է» ասելը պարզապես սխալ կլիներ։", "Слон настоящий, поэтому сказать «это рыба» было бы просто неверно.")),
      match(t("In the Indian parable of the elephant, match the part touched with the comparison.", "Փղի հնդկական առակում համապատասխանեցրու շոշափած մասը և համեմատությունը։", "В индийской притче о слоне соедини часть тела и сравнение."), [[t("head", "գլուխ", "голова"), t("pot", "կճուճ", "горшок")], [t("tusk", "ժանիք", "бивень"), t("ploughshare", "խոփ", "лемех")], [t("leg", "ոտք", "нога"), t("pillar", "սյուն", "столб")], [t("tail", "պոչ", "хвост"), t("rope with a brush", "խոզանակով պարան", "верёвка с кистью")]]),
    ],
    20,
  ),
  lesson(
    "narekatsi-legend",
    ["Grigor Narekatsi and His Book — Armenian legend", "Գրիգոր Նարեկացին և նրա Մատյանը — հայկական ավանդություն", "Григор Нарекаци и его книга — армянское предание"],
    {
      en: ["Tell legend from history in one narrative", "Hear the voice of a tenth-century prayer", "Explain why the 'Narek' became a household book"],
      hy: ["Նույն պատումի մեջ ավանդությունը զատել պատմությունից", "Լսել տասներորդ դարի աղոթքի ձայնը", "Բացատրել, թե ինչու «Նարեկը» դարձավ ամեն տան գիրք"],
      ru: ["Отделить в одном рассказе предание от истории", "Услышать голос молитвы X века", "Объяснить, почему «Нарек» стал книгой каждого дома"],
    },
    {
      en: `Grigor Narekatsi (Gregory of Narek, born around 951, died in 1003) was a monk, teacher and poet. His *Book of Lamentation*, finished shortly before his death, has ninety-five chapters, each of them called a "Word". The legend below has been handed down for centuries; it is retold freely. The lines of the book are translated for this app.

## What history knows

South of Lake Van, among apricot and walnut trees, stood the village of Narek, and above it a monastery. A learned widower, Khosrov, who later became a bishop, brought his sons there while they were still children, to Anania, the abbot, a relative and a famous scholar. Grigor never really left it again. He read Greek philosophers and Armenian church fathers, taught the novices, and wrote hymns that shimmer like enamel.

They were not calm years. A movement of rebels against the Church was spreading, and every unusual word was suspicious. Anania himself was accused of sympathy for the heretics and had to defend himself. People who pray too earnestly are always a little inconvenient to those who pray by habit.

## What the legend tells

And so, says the legend, it was whispered about Grigor too: "He has strange opinions. He wants to change the order of the Church." The bishops and princes gathered and sent two wise men to Narek to look into his faith and bring him before a court.

The two came at evening, dusty from the road. The monk met them at the gate himself, poured water over their hands and asked them to table.

"Rest first," he said. "Then we shall go."

It was a Friday, a fast day, when no monk eats meat. Grigor went out and came back with a covered dish. He lifted the lid. On the dish lay roasted pigeons.

The envoys looked at each other. There was nothing more to investigate.

"Teacher," said the elder one coldly, "what day is it today?"

"Forgive me," said Grigor, as if waking up. "I had forgotten. Friday, of course."

He bent over the dish and spoke to the birds as one speaks to children who have stayed too long at a neighbour's: "Get up, then, little ones, fly home. Today is a fast day."

And a rustling was heard. Feathers covered the brown wings, the round eyes opened, and the pigeons rose from the dish, flew in a circle under the vault and went out through the narrow window into the evening.

It was a long time before anyone in the room spoke. Then the two envoys fell on their knees. They went back alone, and what they told there we do not know; but no more questions were asked about the monk of Narek.

## What the book says

So the people told it. Notice how gently they defend their saint: he does not argue, he does not punish, he does not even prove anything. He only talks to birds.

But look into the book itself, and you will meet quite another man. No miracle, no triumph. A person stands alone at night before God and hides nothing. It begins:

> Ձայն հառաչանաց, հեծութեան սրտի, ողբոց աղաղակի\\
> քեզ վերընծայեմ, Տեսողդ գաղտնեաց…

> The voice of sighs, of a heart's sobbing, of the cry of laments\\
> I offer up to You, who see what is secret…

And each chapter opens with the same heading: *Speaking with God from the depths of the heart.*

He speaks on behalf of everyone. He accuses himself of all the sins that human beings have ever committed, piles comparison on comparison, calls himself a ship broken by the waves, a cracked building, a tree fit for the axe. He is not being modest for show. He is looking for the bottom, in order to push off from it. For after each fall comes a turn: however great the darkness, the light is greater; a drop of mercy is enough.

At the beginning he says for whom he is writing: for all, for the just and the sinners, for kings and servants, for those who are full of strength and those who are at the last gate. The book is meant to be a medicine. "Be, instead of me, a voice," such is his thought about it: when I have turned to dust, let it go on speaking for the one who reads.

## The book in the house

And that is what happened. The Armenians called the book simply "Narek", as one would call a member of the family by name. It was copied by hand in hundreds of manuscripts, then printed. It stood beside the Bible; it was laid under the pillow of the sick; a mother would read a chapter aloud over a feverish child. Refugees left their silver behind and took the Narek.

Of the monastery nothing remains now. But the ninety-five Words are there, and whoever opens them hears, across a thousand years, a voice that is not ashamed to weep.

## Words to know

- **lamentation**: a song or speech of deep grief
- **heretic**: a person whose belief the Church considers false
- **envoy**: somebody sent with a task
- **novice**: a person preparing to become a monk

## Think about it

1. Why do you think people needed a legend about a poet whose book has no miracles in it?
2. Can a book really be a medicine? In what sense?`,
      hy: `Գրիգոր Նարեկացին (ծնված մոտ 951 թվականին, մահացած՝ 1003-ին) վանական էր, ուսուցիչ և բանաստեղծ։ Նրա «Մատյան ողբերգության» գործը, որն ավարտել է մահից քիչ առաջ, ունի իննսունհինգ գլուխ. ամեն մեկը կոչվում է «Բան»։ Ստորև բերված ավանդությունը դարերով փոխանցվել է բերնեբերան, այստեղ այն ազատ վերապատմված է։

## Ինչ գիտի պատմությունը

Վանա լճից հարավ, ծիրանի ու ընկուզենու ծառերի մեջ, Նարեկ գյուղն էր, իսկ մոտը՝ վանքը։ Այրիացած գիտնական Խոսրովը, որը հետո եպիսկոպոս դարձավ, դեռ մանուկ որդիներին բերեց այստեղ՝ վանահայր Անանիայի մոտ, որը նրանց ազգականն էր և նշանավոր գիտնական։ Գրիգորն այլևս, ըստ էության, չհեռացավ այնտեղից։ Կարդում էր հույն փիլիսոփաներին և հայ եկեղեցու հայրերին, սովորեցնում աշակերտներին և տաղեր գրում, որոնք արծնի պես շողում են։

Հանդարտ տարիներ չէին։ Տարածվում էր եկեղեցու դեմ ապստամբած աղանդավորների շարժումը, և ամեն անսովոր խոսք կասկածելի էր։ Անանիային էլ մեղադրեցին աղանդավորներին համակրելու մեջ, և նա ստիպված էր պաշտպանվել։ Ովքեր չափազանց սրտանց են աղոթում, միշտ մի քիչ անհարմար են նրանց համար, ովքեր աղոթում են սովորության համաձայն։

## Ինչ է պատմում ավանդությունը

Եվ ահա, ասում է ավանդությունը, Գրիգորի մասին էլ սկսեցին շշնջալ. «Տարօրինակ մտքեր ունի, ուզում է եկեղեցու կարգը փոխել»։ Եպիսկոպոսներն ու իշխանները հավաքվեցին և երկու իմաստուն մարդ ուղարկեցին Նարեկ, որ քննեն նրա հավատը և իրեն բերեն դատի։

Երկուսը հասան երեկոյան, ճանապարհի փոշու մեջ կորած։ Վանականն ինքը դիմավորեց նրանց դարպասի մոտ, ջուր լցրեց ձեռքերին և սեղան հրավիրեց։

— Նախ հանգստացեք,— ասաց,— հետո կգնանք։

Ուրբաթ էր՝ պահքի օր, երբ վանականը միս չի ուտում։ Գրիգորը դուրս եկավ և վերադարձավ՝ ծածկված սկուտեղը ձեռքին։ Բարձրացրեց կափարիչը։ Սկուտեղին խորոված աղավնիներ էին։

Պատվիրակները նայեցին իրար։ Քննելու բան այլևս չկար։

— Վարդապե՛տ,— սառն ասաց ավագը,— այսօր ի՞նչ օր է։

— Ներեցե՛ք,— ասաց Գրիգորը, կարծես արթնանալով,— մոռացել էի։ Իհարկե, ուրբաթ է։

Կռացավ սկուտեղի վրա և թռչունների հետ խոսեց այնպես, ինչպես խոսում են հարևանի տանն ուշացած երեխաների հետ.

— Դե, վե՛ր կացեք, փոքրիկնե՛ր, թռե՛ք տուն։ Այսօր պահք է։

Եվ խշշոց լսվեց։ Փետուրները ծածկեցին շագանակագույն թևերը, բացվեցին կլոր աչքերը, աղավնիները բարձրացան սկուտեղից, մի պտույտ տվեցին կամարի տակ և նեղ պատուհանից դուրս թռան երեկոյի մեջ։

Երկար ժամանակ սենյակում ոչ ոք չխոսեց։ Հետո պատվիրակները ծնկի եկան։ Նրանք մենակ վերադարձան, և չգիտենք, թե ինչ պատմեցին այնտեղ, բայց Նարեկի վանականի մասին այլևս հարցեր չտրվեցին։

## Ինչ է ասում Մատյանը

Այսպես էր պատմում ժողովուրդը։ Նկատիր, թե որքան քնքուշ է նա պաշտպանում իր սրբին. Գրիգորը չի վիճում, չի պատժում, նույնիսկ ոչինչ չի ապացուցում։ Միայն թռչունների հետ է խոսում։

Բայց բաց հենց Մատյանը, և բոլորովին ուրիշ մարդու կհանդիպես։ Ո՛չ հրաշք, ո՛չ հաղթանակ։ Մեկը գիշերը մենակ կանգնած է Աստծո առաջ և ոչինչ չի թաքցնում։ Այսպես է սկսվում (գրաբար).

> Ձայն հառաչանաց, հեծութեան սրտի, ողբոց աղաղակի\\
> քեզ վերընծայեմ, Տեսողդ գաղտնեաց…

Այսօրվա հայերենով (թարգմանությունն այս հավելվածի համար է).

> Հառաչանքի ձայնը, սրտի հեծեծանքը, ողբի աղաղակը\\
> քեզ եմ ընծայում, գաղտնիքները Տեսնո՛ղ…

Եվ ամեն գլուխ բացվում է նույն վերնագրով՝ *Ի խորոց սրտի խօսք ընդ Աստուծոյ*, այսինքն՝ սրտի խորքերից խոսք Աստծո հետ։

Նա խոսում է բոլորի անունից։ Իրեն է վերագրում մարդկանց երբևէ գործած բոլոր մեղքերը, համեմատությունը դիզում է համեմատության վրա, իրեն կոչում է ալիքներից փշրված նավ, ճեղքված շենք, կացնի արժանի ծառ։ Սա ցուցադրական համեստություն չէ։ Նա հատակն է փնտրում, որ նրանից հրվի ու վեր ելնի։ Որովհետև ամեն անկումից հետո շրջադարձ է գալիս. որքան էլ մեծ է խավարը, լույսն ավելի մեծ է, գթության մեկ կաթիլը բավական է։

Սկզբում նա ասում է, թե ում համար է գրում՝ բոլորի, արդարների ու մեղավորների, թագավորների ու ծառաների, ուժով լեցունների և վերջին դռանը կանգնածների համար։ Մատյանը դեղ է լինելու։ Եվ նրա միտքը սա է. երբ ես հող դառնամ, թող գիրքը խոսի իմ փոխարեն՝ ընթերցողի համար։

## Գիրքը տան մեջ

Այդպես էլ եղավ։ Հայերը գիրքը պարզապես «Նարեկ» կոչեցին, ինչպես ընտանիքի անդամին են անունով կանչում։ Այն ձեռքով արտագրվեց հարյուրավոր ձեռագրերում, հետո տպագրվեց։ Դրվում էր Աստվածաշնչի կողքին, դնում էին հիվանդի բարձի տակ, մայրը մի գլուխ բարձրաձայն կարդում էր ջերմող երեխայի գլխավերևում։ Գաղթականները թողնում էին արծաթեղենը և վերցնում «Նարեկը»։

Վանքից այսօր ոչինչ չի մնացել։ Բայց իննսունհինգ Բանը կա, և ով բացում է այն, հազար տարվա միջով լսում է մի ձայն, որը չի ամաչում լաց լինել։

## Բառեր

- **աղանդավոր**՝ մարդ, որի հավատը եկեղեցին սխալ է համարում
- **տաղ**՝ միջնադարյան երգ-բանաստեղծություն
- **պահք**՝ օրեր, երբ մսեղեն և կենդանական սնունդ չեն ուտում
- **հեծեծանք**՝ խուլ, զսպված լաց
- **ավանդություն**՝ ժողովրդի մեջ բերնեբերան անցած պատմություն

## Մտածիր

1. Ինչո՞ւ էր ժողովրդին հրաշքի պատմություն պետք մի բանաստեղծի մասին, որի գրքում հրաշքներ չկան։
2. Գիրքն իսկապես կարո՞ղ է դեղ լինել։ Ի՞նչ իմաստով։`,
      ru: `Григор Нарекаци (родился около 951 года, умер в 1003-м) — монах, учитель и поэт. Его «Книга скорбных песнопений», законченная незадолго до смерти, состоит из девяноста пяти глав; каждая зовётся «Словом» («Бан»). Предание, которое ты прочтёшь, веками передавали из уст в уста; здесь оно свободно пересказано. Строки книги переведены для этого приложения.

## Что знает история

К югу от озера Ван, среди абрикосовых и ореховых деревьев, лежало село Нарек, а при нём стоял монастырь. Учёный вдовец Хосров, ставший позднее епископом, привёз сюда сыновей ещё детьми — к настоятелю Анании, их родственнику и знаменитому учёному. Григор, по сути, больше никуда и не уехал. Он читал греческих философов и армянских отцов Церкви, учил послушников и писал песни, которые переливаются, как эмаль.

Годы были неспокойные. Ширилось движение сектантов, восставших против Церкви, и всякое необычное слово казалось подозрительным. Самого Ананию обвинили в сочувствии еретикам, и ему пришлось оправдываться. Те, кто молится слишком горячо, всегда немного неудобны тем, кто молится по привычке.

## Что рассказывает предание

И вот, говорит предание, стали шептаться и о Григоре: «Странные у него мысли. Хочет переменить церковный порядок». Собрались епископы и князья и послали в Нарек двух мудрых мужей — испытать его веру и привести на суд.

Двое пришли под вечер, в дорожной пыли. Монах сам встретил их у ворот, полил им на руки воды и позвал к столу.

— Сперва отдохните, — сказал он, — а там и пойдём.

Была пятница, постный день, когда монахи не едят мяса. Григор вышел и вернулся с закрытым блюдом. Поднял крышку. На блюде лежали жареные голуби.

Посланцы переглянулись. Испытывать было больше нечего.

— Учитель, — холодно сказал старший, — какой нынче день?

— Простите, — сказал Григор, будто проснувшись. — Я и забыл. Конечно, пятница.

Он наклонился над блюдом и заговорил с птицами так, как говорят с детьми, засидевшимися у соседей:

— Ну, вставайте, маленькие, летите домой. Сегодня пост.

И послышался шорох. Перья покрыли румяные крылья, открылись круглые глаза, голуби поднялись с блюда, сделали круг под сводом и вылетели через узкое окно в вечер.

Долго никто в комнате не произносил ни слова. Потом посланцы опустились на колени. Они ушли назад одни, и что они там рассказали, мы не знаем, — но о монахе из Нарека больше вопросов не задавали.

## Что говорит книга

Так рассказывал народ. Заметь, как нежно он защищает своего святого: Григор не спорит, не карает, даже ничего не доказывает. Он только говорит с птицами.

Но загляни в саму книгу, и ты встретишь совсем другого человека. Ни чуда, ни торжества. Кто-то стоит ночью один перед Богом и ничего не скрывает. Вот её начало на древнеармянском:

> Ձայն հառաչանաց, հեծութեան սրտի, ողբոց աղաղակի\\
> քեզ վերընծայեմ, Տեսողդ գաղտնեաց…

> Голос воздыханий, рыдание сердца, вопль плача\\
> Тебе возношу, Видящий тайное…

И каждая глава открывается одним и тем же заглавием: *Слово к Богу из глубин сердца.*

Он говорит от имени всех. Он приписывает себе все грехи, когда-либо совершённые людьми, громоздит сравнение на сравнение, называет себя кораблём, разбитым волнами, треснувшим зданием, деревом, годным под топор. Это не скромность напоказ. Он ищет дно, чтобы от него оттолкнуться. Ведь после каждого падения наступает поворот: как ни велика тьма, свет больше, и капли милосердия достаточно.

В начале он говорит, для кого пишет: для всех — для праведных и грешных, для царей и слуг, для полных сил и для стоящих у последних врат. Книга должна стать лекарством. И мысль его такова: когда я стану прахом, пусть она говорит вместо меня за того, кто читает.

## Книга в доме

Так и вышло. Армяне стали звать книгу просто «Нарек», как зовут по имени члена семьи. Её переписывали от руки в сотнях рукописей, потом печатали. Она стояла рядом с Библией; её клали под подушку больному; мать читала главу вслух над ребёнком, лежащим в жару. Беженцы бросали серебро и уносили «Нарек».

От монастыря теперь ничего не осталось. Но девяносто пять Слов живы, и всякий, кто их откроет, слышит через тысячу лет голос, который не стыдится плакать.

## Слова

- **предание** — рассказ, передаваемый из уст в уста
- **еретик** — человек, чью веру Церковь считает ложной
- **послушник** — тот, кто готовится стать монахом
- **настоятель** — глава монастыря

## Подумай

1. Зачем, по-твоему, народу понадобилась легенда о чуде — о поэте, в книге которого чудес нет?
2. Может ли книга и вправду быть лекарством? В каком смысле?`,
    },
    [
      q(t("In the legend about Grigor Narekatsi, why are the envoys at first sure that he is guilty?", "Գրիգոր Նարեկացու մասին ավանդության մեջ պատվիրակներն ինչո՞ւ են սկզբում համոզված, որ նա մեղավոր է։", "Почему в предании о Григоре Нарекаци посланцы сначала уверены в его вине?"), [t("He refuses to receive them", "Հրաժարվում է ընդունել նրանց", "Он отказывается их принять"), t("He serves meat on a fast day", "Պահքի օրը միս է հյուրասիրում", "Он подаёт мясо в постный день"), t("He speaks a foreign language", "Օտար լեզվով է խոսում", "Он говорит на чужом языке"), t("He hides his book", "Թաքցնում է իր գիրքը", "Он прячет свою книгу")], 1, t("Breaking the fast looks like proof that he despises the Church's order.", "Պահքը խախտելը թվում է ապացույց, որ նա արհամարհում է եկեղեցու կարգը։", "Нарушение поста кажется доказательством, что он презирает церковный порядок.")),
      q(t("In his 'Book of Lamentation' Grigor Narekatsi accuses himself of the sins of all people. Why?", "Գրիգոր Նարեկացին «Մատյան ողբերգության» գործում իրեն է վերագրում բոլոր մարդկանց մեղքերը։ Ինչո՞ւ։", "В «Книге скорбных песнопений» Григор Нарекаци приписывает себе грехи всех людей. Почему?"), [t("He was forced by a court", "Նրան ստիպել էր դատարանը", "Его заставил суд"), t("He wanted to amuse his readers", "Ուզում էր զվարճացնել ընթերցողին", "Он хотел развлечь читателей"), t("He speaks to God on behalf of everyone", "Նա բոլորի անունից է խոսում Աստծո հետ", "Он говорит с Богом от имени всех")], 2, t("The book is a prayer that any reader can take as his or her own.", "Գիրքն աղոթք է, որը ցանկացած ընթերցող կարող է իրենը համարել։", "Книга — молитва, которую любой читатель может назвать своей.")),
      q(t("What shows that Narekatsi's book became part of everyday Armenian life?", "Ի՞նչն է ցույց տալիս, որ Նարեկացու գիրքը դարձել էր հայերի առօրյա կյանքի մաս։", "Что показывает, что книга Нарекаци стала частью повседневной жизни армян?"), [t("People called it 'Narek' and laid it under a sick person's pillow", "Մարդիկ այն «Նարեկ» էին կոչում և դնում հիվանդի բարձի տակ", "Её звали «Нарек» и клали под подушку больному"), t("It was read only by bishops", "Այն կարդում էին միայն եպիսկոպոսները", "Её читали только епископы"), t("It was kept in a single copy", "Այն պահվում էր մեկ օրինակով", "Она хранилась в одном экземпляре")], 0, t("It was treated as a medicine and almost as a member of the family.", "Նրան վերաբերվում էին իբրև դեղի և գրեթե ընտանիքի անդամի։", "К ней относились как к лекарству и почти как к члену семьи.")),
      order(t("Put the events of the legend about Grigor Narekatsi in order.", "Դասավորիր Գրիգոր Նարեկացու ավանդության դեպքերն ըստ հերթականության։", "Расставь события предания о Григоре Нарекаци по порядку."), [t("People whisper that he has strange opinions", "Մարդիկ շշնջում են, թե տարօրինակ մտքեր ունի", "Люди шепчутся о его странных мыслях"), t("Two envoys come to Narek", "Երկու պատվիրակ գալիս են Նարեկ", "Двое посланцев приходят в Нарек"), t("A dish of roasted pigeons is served", "Սեղանին խորոված աղավնիներ են դրվում", "Подают блюдо с жареными голубями"), t("The birds fly out of the window", "Թռչունները դուրս են թռչում պատուհանից", "Птицы вылетают в окно")]),
    ],
    25,
  ),
];
