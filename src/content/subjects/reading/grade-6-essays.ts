import { lesson, match, order, q, t, type LessonSeed } from "../../types";

export const essays: LessonSeed[] = [
  lesson(
    "pliny-vesuvius",
    ["The Day Vesuvius Woke — Pliny the Younger", "Օրը, երբ արթնացավ Վեզուվը — Պլինիոս Կրտսեր", "День, когда проснулся Везувий — Плиний Младший"],
    {
      en: ["Read an eyewitness of a famous disaster", "Tell what the author saw himself from what he was told", "Notice how people behave in danger"],
      hy: ["Կարդալ հայտնի աղետի ականատեսի խոսքը", "Տարբերել հեղինակի տեսածը ուրիշներից լսածից", "Նկատել, թե ինչպես են մարդիկ իրենց պահում վտանգի ժամին"],
      ru: ["Прочитать свидетельство очевидца знаменитой катастрофы", "Отличить увиденное автором от услышанного", "Заметить, как ведут себя люди в опасности"],
    },
    {
      en: `In the year 79 the volcano Vesuvius buried the Roman towns of Pompeii and Herculaneum. A young man of seventeen, Pliny, saw the eruption from Misenum, across the bay. Many years later he described it in two Latin letters to the historian Tacitus. They are retold here as one, translated and abridged for this app.

His uncle, Pliny the Elder, was a famous scholar and commanded the fleet at Misenum.

## The letters

You ask me, Tacitus, to describe my uncle's death, so that you can hand it down truthfully to those who come after us. Thank you. Happy are the people to whom it is given to do things worth writing about, or to write things worth reading, and happiest are those who can do both.

It was August.* About one in the afternoon my mother pointed out to my uncle a cloud of strange size and shape. He had been lying in the sun and was now at his books. He called for his sandals and climbed to a place from which it could be seen best. We could not tell from afar which mountain it was rising from; later we learned that it was Vesuvius. In shape it was most like a pine tree: it rose on a very tall trunk and then spread out into branches. In some places it was white, in others spotted and dirty, from the earth and ash it carried.

To a man of learning it seemed important and worth seeing nearer. He ordered a light ship and said that I might come with him. I answered that I would rather study; it so happened that he himself had given me something to write.

As he was leaving the house, he was handed a note from Rectina, whose villa lay at the foot of the mountain. There was no escape except by sea, and she begged him to save her. Then he changed his plan. What he had begun as a scholar he now finished as a hero. He had the big warships launched, to bring help not only to Rectina but to many others, for that shore was thickly peopled. He hurried to the place from which everyone else was fleeing, and steered straight into the danger, so free from fear that he watched every movement of the cloud and dictated what he saw.

Already ash was falling on the ships, hotter and thicker the nearer they came, and then pumice and black stones, cracked by the fire. The helmsman advised him to turn back. He hesitated a moment and then said: "Fortune helps the brave. Steer for Pomponianus!"

Pomponianus was at Stabiae, on the other side of the bay. My uncle found him trembling, embraced him, comforted him, and to calm his fear by his own calm, he asked to be taken to the bath. Then he dined cheerfully or, which is just as great, pretending to be cheerful. Broad flames were shining from Vesuvius in many places. My uncle said that they were only fires left burning by the peasants. Then he went to bed and really slept: those who passed his door heard him snoring.

But the courtyard was filling with ash and stones, and if he had stayed longer, he could not have got out. They woke him. The house was shaking as if torn from its foundations. They decided to go out, and tied pillows on their heads with towels against the falling stones.

Elsewhere it was already day; there it was night, blacker and thicker than any night. They went down to the shore, but the sea was still wild. My uncle lay down on a sheet and asked twice for cold water. Then flames and the smell of sulphur drove the others to flight. He stood up, leaning on two slaves, and at once fell. I think the thick fumes stopped his breath. When daylight returned, two days later, he was found untouched, in the clothes he had worn. He looked more like a man asleep than dead.

And we at Misenum? All night the earth shook. At dawn my mother and I left the town, and a frightened crowd followed us. The carts we had brought rolled now one way and now another, though the ground was flat. We saw the sea sucked back, and sea creatures lying on the dry sand. From the other side came a terrible black cloud, torn by twisting flashes of fire.

My mother begged me to run. "You are young, you can. I am old and slow, and I shall die happy if I have not been the cause of your death." I said that I would not be saved without her. I took her hand and made her walk faster.

I looked back. Thick darkness was rolling after us over the earth like a flood. "Let us turn off the road while we can see," I said, "or the crowd will trample us in the dark." We had hardly sat down when night fell, not the night of a cloudy sky, but the night of a closed room when the lamp has been put out. You could hear women crying, children calling, men shouting. Some looked for their parents, some for their children, and knew them only by their voices. Again and again we stood up and shook off the ash, or it would have covered and crushed us.

At last the darkness thinned into smoke. Real daylight came, and even the sun, but pale, as in an eclipse. Before our frightened eyes everything was changed: it lay under deep ash, as if under snow.

*\\* The copies of the letter give a date in August. Some finds at Pompeii make scientists think that it may really have been autumn.*

## Words to know

- **eyewitness** — a person who saw the event personally
- **pumice** — light volcanic stone full of holes
- **helmsman** — the person who steers a ship
- **eclipse** — when the Moon covers the Sun

## Think about it

1. Which parts did Pliny see himself, and which could he know only from other people? How can you tell?
2. The uncle hides his fear in order to calm the others. Is this a lie or a kind of courage?`,
      hy: `79 թվականին Վեզուվ հրաբուխը թաղեց հռոմեական Պոմպեյ և Հերկուլանում քաղաքները։ Տասնյոթամյա Պլինիոսը ժայթքումը տեսավ Միզենումից՝ ծովածոցի մյուս ափից։ Շատ տարիներ անց նա այն նկարագրեց պատմիչ Տակիտոսին ուղղված լատիներեն երկու նամակում։ Այստեղ դրանք միացված են, վերապատմված և կրճատված այս հավելվածի համար։

Նրա քեռին՝ Պլինիոս Ավագը, հայտնի գիտնական էր և Միզենումում կանգնած նավատորմի հրամանատարը։

## Նամակները

Խնդրում ես, Տակիտո՛ս, որ նկարագրեմ քեռուս մահը, որպեսզի ճշմարտությամբ փոխանցես այն մեզանից հետո եկողներին։ Շնորհակալ եմ։ Երջանիկ են նրանք, ում տրված է գրելու արժանի գործ անել կամ կարդալու արժանի բան գրել, իսկ ամենից երջանիկը նրանք են, ովքեր երկուսն էլ կարող են։

Օգոստոս էր։* Կեսօրից հետո, մոտ ժամը մեկին, մայրս քեռուս ցույց տվեց անսովոր մեծության ու ձևի մի ամպ։ Նա արևի տակ պառկելուց հետո արդեն իր գրքերով էր զբաղված։ Սանդալներն ուզեց և բարձրացավ մի տեղ, որտեղից ամենից լավ էր երևում։ Հեռվից չէինք հասկանում, թե որ լեռից է այն բարձրանում. հետո իմացանք, որ Վեզուվից։ Ամենից շատ սոճու էր նման. բարձրանում էր շատ երկար բնի պես, ապա տարածվում ճյուղերով։ Տեղ-տեղ սպիտակ էր, տեղ-տեղ՝ բծավոր ու կեղտոտ, իր հետ տարած հողից ու մոխրից։

Գիտնական մարդուն դա կարևոր և մոտիկից տեսնելու արժանի թվաց։ Հրամայեց թեթև նավ պատրաստել և ասաց, որ կարող եմ իր հետ գալ։ Պատասխանեցի, որ գերադասում եմ պարապել. պատահմամբ հենց ինքն էր ինձ գրելու բան հանձնարարել։

Տնից դուրս գալիս նրան երկտող տվեցին Ռեկտինայից, որի ամառանոցը լեռան ստորոտին էր։ Ծովից բացի փախչելու ճանապարհ չկար, և կինն աղաչում էր փրկել իրեն։ Այդ ժամանակ քեռիս փոխեց մտադրությունը։ Ինչ սկսել էր որպես գիտնական, ավարտեց որպես հերոս։ Հրամայեց ջուրն իջեցնել մեծ ռազմանավերը, որ օգնի ոչ միայն Ռեկտինային, այլև շատերին, որովհետև այդ ափը խիտ բնակեցված էր։ Շտապեց այնտեղ, որտեղից բոլորը փախչում էին, և ուղիղ դեպի վտանգը գնաց՝ այնքան անվախ, որ հետևում էր ամպի ամեն շարժմանը և թելադրում տեսածը։

Նավերի վրա արդեն մոխիր էր թափվում, և որքան մոտենում էին, այնքան ավելի տաք ու խիտ, հետո՝ պեմզա և սև, կրակից ճաքճքած քարեր։ Ղեկավարը խորհուրդ տվեց հետ դառնալ։ Քեռիս մի պահ տատանվեց, ապա ասաց.

— Բախտը քաջերին է օգնում։ Գնա՛նք Պոմպոնիանոսի մոտ։

Պոմպոնիանոսը Ստաբիայում էր՝ ծովածոցի մյուս կողմում։ Քեռիս գտավ նրան դողալիս, գրկեց, սիրտ տվեց և, որ իր հանգստությամբ փարատի նրա վախը, խնդրեց իրեն բաղնիք տանել։ Հետո զվարթ ընթրեց կամ, որ նույնքան մեծ բան է, զվարթ ձևացավ։ Վեզուվի վրա շատ տեղերում լայն բոցեր էին փայլում։ Քեռիս ասում էր, թե դրանք գյուղացիների թողած կրակներն են։ Հետո պառկեց ու իսկապես քնեց. ով անցնում էր դռան մոտով, լսում էր նրա խռմփոցը։

Բայց բակը լցվում էր մոխրով ու քարերով, և եթե ավելի երկար մնար, այլևս դուրս գալ չէր կարողանա։ Արթնացրին նրան։ Տունն օրորվում էր, կարծես հիմքից պոկված։ Որոշեցին դուրս գալ և թափվող քարերից պաշտպանվելու համար սրբիչներով բարձեր կապեցին գլուխներին։

Ուրիշ տեղերում արդեն ցերեկ էր, իսկ այնտեղ՝ գիշեր, ամեն գիշերից սև ու թանձր։ Իջան ափ, բայց ծովը դեռ կատաղի էր։ Քեռիս պառկեց փռված կտավին ու երկու անգամ սառը ջուր ուզեց։ Հետո բոցերն ու ծծմբի հոտը մյուսներին փախուստի մատնեցին։ Նա ելավ՝ հենվելով երկու ստրուկի, և իսկույն ընկավ։ Կարծում եմ՝ թանձր գոլորշիները կտրեցին նրա շունչը։ Երբ երկու օր հետո լույսը վերադարձավ, նրան գտան անվնաս, նույն հագուստով։ Ավելի շատ քնածի էր նման, քան մեռածի։

Իսկ մե՞նք՝ Միզենումում։ Ամբողջ գիշեր երկիրը ցնցվում էր։ Լուսադեմին մայրս ու ես դուրս եկանք քաղաքից, և սարսափած ամբոխը հետևեց մեզ։ Սայլերը, որ բերել էինք, հարթ տեղում գլորվում էին մերթ այս, մերթ այն կողմ։ Տեսանք, թե ինչպես ծովը ետ քաշվեց, և ծովային կենդանիները մնացին չոր ավազի վրա։ Մյուս կողմից գալիս էր մի սարսափելի սև ամպ՝ պատառոտված կրակե գալարուն փայլատակումներով։

Մայրս աղաչում էր, որ փախչեմ. «Դու երիտասարդ ես, կարող ես։ Իսկ ես ծեր եմ ու դանդաղ և հանգիստ կմեռնեմ, եթե քո մահվան պատճառը չեմ եղել»։ Ասացի, որ առանց նրա չեմ փրկվի։ Բռնեցի ձեռքն ու ստիպեցի արագ քայլել։

Ետ նայեցի։ Թանձր խավարը հեղեղի պես գլորվում էր մեր հետևից։ «Ճանապարհից շեղվենք, քանի դեռ տեսնում ենք,— ասացի,— թե չէ ամբոխը մթության մեջ մեզ կտրորի»։ Հազիվ էինք նստել, երբ գիշեր իջավ. ոչ թե ամպամած երկնքի գիշեր, այլ փակ սենյակի, երբ ճրագը հանգցրել են։ Լսվում էր կանանց լացը, երեխաների կանչը, տղամարդկանց գոռոցը։ Մեկը ծնողներին էր փնտրում, մյուսը՝ զավակներին, և իրար միայն ձայնից էին ճանաչում։ Մենք նորից ու նորից վեր էինք կենում և թափ տալիս մոխիրը, այլապես կծածկեր ու կճզմեր մեզ։

Վերջապես խավարը նոսրացավ, դարձավ ծուխ։ Եկավ իսկական լույսը, նույնիսկ արևը, բայց դժգույն, ինչպես խավարման ժամանակ։ Մեր վախեցած աչքերի առջև ամեն ինչ փոխված էր՝ թաղված խոր մոխրի տակ, ինչպես ձյան։

*\\* Նամակի ձեռագրերում օգոստոսյան ամսաթիվ է։ Պոմպեյի որոշ գտածոներից գիտնականները ենթադրում են, որ իրականում գուցե աշուն էր։*

## Բառարան

- **ականատես** — մարդ, որն իր աչքով է տեսել դեպքը
- **պեմզա** — ծակոտկեն, թեթև հրաբխային քար
- **ղեկավար** — այստեղ՝ նավի ղեկը բռնող մարդը
- **խավարում** — երբ Լուսինը ծածկում է Արևը

## Մտածի՛ր

1. Ի՞նչն է Պլինիոսն ինքը տեսել, և ի՞նչը կարող էր իմանալ միայն ուրիշներից։ Ինչի՞ց է դա երևում։
2. Քեռին թաքցնում է վախը, որ մյուսներին հանգստացնի։ Սա սո՞ւտ է, թե՞ քաջության մի տեսակ։`,
      ru: `В 79 году вулкан Везувий похоронил под пеплом римские города Помпеи и Геркуланум. Семнадцатилетний Плиний видел извержение из Мизена, с другого берега залива. Много лет спустя он описал его в двух латинских письмах историку Тациту. Здесь они соединены в одно, пересказаны и сокращены для этого приложения.

Его дядя, Плиний Старший, был знаменитым учёным и командовал флотом в Мизене.

## Письма

Ты просишь, Тацит, описать тебе гибель моего дяди, чтобы ты мог правдиво передать о ней потомкам. Благодарю. Счастливы те, кому дано или свершить достойное записи, или написать достойное чтения, а счастливее всех те, кому дано и то и другое.

Был август.* Около часа дня моя мать показала дяде облако необычной величины и вида. Он уже полежал на солнце и сидел за книгами. Потребовал сандалии и поднялся туда, откуда было лучше всего видно. Издали мы не могли понять, над какой горой оно встаёт; потом узнали, что над Везувием. Больше всего оно походило на сосну: поднималось словно на очень высоком стволе, а потом расходилось ветвями. Местами оно было белым, местами пятнистым и грязным от земли и пепла, которые несло с собой.

Человеку учёному это показалось важным и достойным того, чтобы взглянуть поближе. Он велел приготовить лёгкое судно и сказал, что я могу поехать с ним. Я ответил, что лучше позанимаюсь; как раз он сам и дал мне задание.

Когда он выходил из дому, ему подали записку от Ректины, чья вилла стояла у подножия горы. Спастись оттуда можно было только морем, и она умоляла выручить её. Тогда он изменил свой план. Что начал как учёный, он закончил как герой. Велел спустить на воду большие военные корабли, чтобы помочь не только Ректине, но и многим другим: берег был густо населён. Он спешил туда, откуда все бежали, и правил прямо навстречу опасности, настолько свободный от страха, что следил за каждой переменой в облаке и диктовал увиденное.

На корабли уже падал пепел, чем ближе, тем горячее и гуще, а потом и пемза, и чёрные камни, растрескавшиеся от огня. Кормчий советовал повернуть назад. Дядя мгновение колебался, а потом сказал:

— Смелым помогает судьба. Правь к Помпониану!

Помпониан был в Стабиях, на другой стороне залива. Дядя нашёл его дрожащим от страха, обнял, ободрил и, чтобы успокоить его своим спокойствием, попросил отвести себя в баню. Потом он весело обедал или, что не менее замечательно, притворялся весёлым. На Везувии во многих местах полыхало широкое пламя. Дядя говорил, что это просто крестьяне оставили непогашенные костры. Потом он лёг и вправду заснул: проходившие мимо двери слышали его храп.

Но двор заносило пеплом и камнями, и задержись он ещё, он не смог бы выйти. Его разбудили. Дом шатался, словно сорванный с места. Решили выйти и от падающих камней привязали к головам подушки полотенцами.

В других местах был уже день, а там стояла ночь, чернее и гуще всех ночей. Спустились к берегу, но море всё ещё бушевало. Дядя лёг на разостланное полотно и дважды попросил холодной воды. Потом огонь и запах серы обратили остальных в бегство. Он встал, опираясь на двух рабов, и тут же упал. Думаю, густые испарения перехватили ему дыхание. Когда через два дня вернулся дневной свет, его нашли невредимым, в той же одежде. Он больше походил на спящего, чем на умершего.

А что же мы, в Мизене? Всю ночь дрожала земля. На рассвете мы с матерью вышли из города, и напуганная толпа двинулась за нами. Повозки, которые мы взяли с собой, на ровном месте катались то в одну сторону, то в другую. Мы видели, как море отхлынуло и морские животные остались лежать на сухом песке. А с другой стороны надвигалась страшная чёрная туча, которую разрывали извилистые вспышки огня.

Мать умоляла меня бежать: «Ты молод, ты можешь. А я стара и медлительна и умру спокойно, если не стану причиной твоей смерти». Я сказал, что без неё не спасусь. Взял её за руку и заставил идти быстрее.

Я оглянулся. Густой мрак катился за нами по земле, словно поток. «Свернём с дороги, пока видно, — сказал я, — иначе толпа растопчет нас в темноте». Едва мы сели, как наступила ночь, но не такая, как при пасмурном небе, а такая, как в закрытой комнате, когда погасили лампу. Слышны были плач женщин, зов детей, крики мужчин. Одни искали родителей, другие детей и узнавали друг друга только по голосам. Снова и снова мы вставали и стряхивали пепел, иначе он засыпал бы нас и раздавил.

Наконец мрак поредел и стал дымом. Показался настоящий дневной свет и даже солнце, но бледное, как при затмении. Перед нашими испуганными глазами всё переменилось: всё лежало под глубоким пеплом, как под снегом.

*\\* В рукописях письма стоит августовская дата. Некоторые находки в Помпеях заставляют учёных думать, что на самом деле могла быть осень.*

## Слова

- **очевидец** — тот, кто сам видел событие
- **пемза** — лёгкий пористый вулканический камень
- **кормчий** — человек, который правит кораблём
- **затмение** — когда Луна закрывает Солнце

## Подумай

1. Что Плиний видел сам, а о чём мог узнать только от других? По чему это заметно?
2. Дядя прячет страх, чтобы успокоить остальных. Это ложь или вид мужества?`,
    },
    [
      q(
        t("What did the cloud over Vesuvius remind Pliny the Younger of?", "Ի՞նչ էր հիշեցնում Վեզուվի վրայի ամպը Պլինիոս Կրտսերին։", "Что напомнило Плинию Младшему облако над Везувием?"),
        [t("A ship with sails", "Առագաստանավ", "Корабль под парусами"), t("A pine tree with a tall trunk and branches", "Բարձր բնով ու ճյուղերով սոճի", "Сосну с высоким стволом и ветвями"), t("A flock of birds", "Թռչունների երամ", "Стаю птиц"), t("A tower", "Աշտարակ", "Башню")],
        1,
        t("The pines around the Mediterranean spread wide at the top, so the comparison is exact.", "Միջերկրական ծովի ափերի սոճիները վերևում լայն տարածվում են, ուստի համեմատությունը դիպուկ է։", "У средиземноморских сосен широкая крона наверху, поэтому сравнение точное."),
      ),
      q(
        t("What made Pliny the Elder change his plan and take the big warships?", "Ի՞նչը ստիպեց Պլինիոս Ավագին փոխել մտադրությունը և վերցնել մեծ ռազմանավերը։", "Что заставило Плиния Старшего изменить план и взять большие военные корабли?"),
        [t("An order from the emperor", "Կայսրի հրամանը", "Приказ императора"), t("The wish to collect stones", "Քարեր հավաքելու ցանկությունը", "Желание собрать камни"), t("A plea for help from Rectina", "Ռեկտինայի օգնության խնդրանքը", "Мольба Ректины о помощи")],
        2,
        t("He set out to observe as a scholar, but went on as a rescuer.", "Ուզում էր դիտել որպես գիտնական, բայց գնաց որպես փրկարար։", "Он собирался наблюдать как учёный, а отправился как спасатель."),
      ),
      q(
        t("What did young Pliny do when his mother begged him to leave her at Misenum?", "Ի՞նչ արեց պատանի Պլինիոսը, երբ մայրն աղաչեց, որ իրեն թողնի Միզենումում։", "Что сделал юный Плиний, когда мать в Мизене умоляла оставить её?"),
        [t("He took her hand and stayed with her", "Բռնեց նրա ձեռքը և մնաց նրա հետ", "Взял её за руку и остался с ней"), t("He ran away with the crowd", "Փախավ ամբոխի հետ", "Убежал с толпой"), t("He sailed to his uncle", "Նավով գնաց քեռու մոտ", "Поплыл к дяде"), t("He went back for his books", "Վերադարձավ գրքերի հետևից", "Вернулся за книгами")],
        0,
        t("He answered that he would not be saved without her.", "Պատասխանեց, որ առանց նրա չի փրկվի։", "Он ответил, что без неё спасаться не станет."),
      ),
      order(
        t("Put the actions of Pliny the Elder during the eruption of Vesuvius in order.", "Հերթականությամբ դասավորի՛ր Պլինիոս Ավագի արարքները Վեզուվի ժայթքման ժամանակ։", "Расставь по порядку действия Плиния Старшего во время извержения Везувия."),
        [t("He looks at the strange cloud", "Նայում է տարօրինակ ամպին", "Смотрит на странное облако"), t("He receives Rectina's note", "Ստանում է Ռեկտինայի երկտողը", "Получает записку Ректины"), t("He calms Pomponianus", "Հանգստացնում է Պոմպոնիանոսին", "Успокаивает Помпониана"), t("He goes to the shore with a pillow on his head", "Բարձը գլխին իջնում է ափ", "Идёт к берегу с подушкой на голове")],
      ),
    ],
    25,
  ),
  lesson(
    "demosthenes-practice",
    ["How Demosthenes Learned to Speak — Plutarch", "Ինչպես Դեմոսթենեսը սովորեց խոսել — Պլուտարքոս", "Как Демосфен учился говорить — Плутарх"],
    {
      en: ["See how a weakness can be overcome by practice", "Find the main idea of a biography", "Think about what is legend and what is fact"],
      hy: ["Տեսնել, թե ինչպես կարելի է վարժանքով հաղթահարել թերությունը", "Գտնել կենսագրության գլխավոր միտքը", "Մտածել, թե որն է ավանդություն, որը՝ փաստ"],
      ru: ["Увидеть, как упражнением преодолевают недостаток", "Найти главную мысль жизнеописания", "Подумать, где предание, а где факт"],
    },
    {
      en: `Plutarch was a Greek writer who lived about 1,900 years ago. In his "Parallel Lives" he set famous Greeks and Romans side by side, and he was more interested in people's characters than in their battles. Here is a part of his life of Demosthenes, the greatest orator of Athens (4th century BC), retold for this app and abridged.

## The essay

Demosthenes lost his father when he was seven. He was left a large fortune, but his guardians stole one part of it and neglected the rest, so that even his teachers were not paid. He was a thin, sickly boy. His mother did not let him do hard exercises, and the other children laughed at him.

One day he heard that a famous orator, Callistratus, was going to speak in court. He begged his tutor to take him there. The tutor knew the doorkeepers and found the boy a place where he could sit unseen and listen. Callistratus won. Crowds walked home with him and praised him. The boy envied his glory, but he was struck even more by the power of the word, which could conquer and tame everything. From that day he dropped his other lessons and began to train himself in speaking.

When he came of age, he took his guardians to court and wrote the speeches himself. He won, although he managed to get back only a small part of his inheritance. But he had gained something else: courage and practice.

Then he came out before the people for the first time. It was a failure. They shouted, they laughed at his long, tangled sentences. His voice was weak, his speech unclear, and his breath so short that he had to break his phrases in the middle, and nobody could follow the sense. At last he left the assembly in despair and wandered about the harbour.

Another time, when he was going home with his head covered, crushed by shame, an actor called Satyrus, who knew him well, followed him and went in with him. Demosthenes complained: "I work harder than all the orators, I have given almost all my strength to it, and the people will not have me. Drunken sailors and ignorant men are listened to, and I am ignored."

"True," said Satyrus. "But I will soon cure that, if you will recite to me some passage from Euripides or Sophocles by heart."

Demosthenes did so. Then Satyrus repeated the same passage, but with such feeling, with such a face and such movements, that it seemed to Demosthenes a completely different one. He understood how much beauty a speech gains from the way it is delivered, and that it is of little use to prepare the words if you do not care how you say them.

After that he built himself an underground room for study. Every day he went down there to train his voice and his gestures. Often he stayed there for two or three months without a break, and he shaved one half of his head, so that shame would not let him go out even if he wanted to.

He fought the faults of his body in this way, as he himself told when he was old. To cure his unclear speech and his lisp, he put pebbles in his mouth and recited long passages. To strengthen his voice, he talked while running or climbing uphill, and spoke verses in one breath. At home he had a big mirror, and he stood in front of it to practise.

He used every meeting and conversation as a reason for work. As soon as he was alone, he went over in his mind what had been said, and thought how it could have been said better. Because of this people said that he had no natural gift and owed everything to labour. He seldom spoke without preparation. When the people called on him by name in the assembly, he often stayed silent if he had not thought the matter over.

Another speaker, Pytheas, once mocked him: "Your arguments smell of the lamp!" He meant that Demosthenes sat over them at night. "Yes," answered Demosthenes sharply, "but your lamp and mine do not see the same things, Pytheas."

And he did not hide it: he said openly that he did not speak without preparation. He believed that a man who prepares his speech shows respect for the people.

So the boy who was laughed at became the voice that all Greece listened to.

## Words to know

- **orator** — a person who is skilled at speaking in public
- **guardian** — a person who looks after an orphan and the orphan's property
- **assembly** — a meeting where the citizens of Athens decided matters together
- **gesture** — a movement of the hands or body that expresses something

## Think about it

1. Which of his methods seem useful to you today, and which only make a good story? (Do not try the pebbles: it is easy to choke.)
2. Is it a compliment or an insult to say: "He owes everything to labour"?`,
      hy: `Պլուտարքոսը հույն գրող էր, որն ապրել է մոտ 1900 տարի առաջ։ «Զուգահեռ կենսագրություններ» գրքում նա հայտնի հույներին ու հռոմեացիներին կողք կողքի է դրել, և նրան մարդկանց բնավորությունն ավելի էր հետաքրքրում, քան ճակատամարտերը։ Սա մի հատված է Աթենքի ամենամեծ հռետորի՝ Դեմոսթենեսի (մ. թ. ա. 4-րդ դար) կենսագրությունից՝ վերապատմված այս հավելվածի համար և կրճատված։

## Էսսեն

Դեմոսթենեսը յոթ տարեկանում կորցրեց հորը։ Նրան մեծ ունեցվածք էր մնացել, բայց խնամակալները մի մասը գողացան, մյուսն անխնամ թողեցին, այնպես որ նույնիսկ ուսուցիչներին չէին վճարում։ Նիհար, հիվանդոտ տղա էր։ Մայրը թույլ չէր տալիս ծանր մարզանքներ անել, իսկ երեխաները ծաղրում էին նրան։

Մի օր լսեց, որ հայտնի հռետոր Կալիստրատոսը դատարանում ելույթ է ունենալու։ Աղաչեց իր դաստիարակին, որ տանի իրեն։ Դաստիարակը դռնապաններին ճանաչում էր և տղայի համար տեղ գտավ, որտեղ կարող էր աննկատ նստել ու լսել։ Կալիստրատոսը հաղթեց։ Ամբոխը նրան գովելով տուն ուղեկցեց։ Տղան նախանձեց նրա փառքին, բայց ավելի շատ ցնցվեց խոսքի ուժից, որը կարող է ամեն ինչ նվաճել ու ընտելացնել։ Այդ օրվանից թողեց մյուս դասերը և սկսեց խոսելու մեջ վարժվել։

Երբ չափահաս դարձավ, դատի տվեց խնամակալներին և ճառերն ինքը գրեց։ Հաղթեց, թեև ժառանգության միայն մի փոքր մասը հետ ստացավ։ Բայց ուրիշ բան ձեռք բերեց՝ համարձակություն և փորձ։

Հետո առաջին անգամ դուրս եկավ ժողովրդի առջև։ Եվ ձախողվեց։ Գոռում էին, ծիծաղում նրա երկար, խճճված նախադասությունների վրա։ Ձայնը թույլ էր, խոսքը՝ անհասկանալի, իսկ շունչն այնքան կարճ, որ ստիպված էր միտքը կիսատ կտրել, և ոչ ոք չէր հասկանում՝ ինչ է ասում։ Վերջապես հուսահատված հեռացավ ժողովից և թափառում էր նավահանգստում։

Մի ուրիշ անգամ, երբ գլուխը ծածկած, ամոթից ընկճված տուն էր գնում, նրա հետևից եկավ լավ ծանոթը՝ դերասան Սատիրոսը, և միասին ներս մտան։ Դեմոսթենեսը գանգատվեց.

— Ես բոլոր հռետորներից շատ եմ աշխատում, համարյա ամբողջ ուժս տվել եմ դրան, իսկ ժողովուրդն ինձ չի ընդունում։ Հարբած նավաստիներին ու տգետներին լսում են, իսկ ինձ՝ ոչ։

— Ճիշտ է,— ասաց Սատիրոսը։— Բայց ես դա շուտ կբուժեմ, եթե Եվրիպիդեսից կամ Սոփոկլեսից մի հատված անգիր ասես ինձ համար։

Դեմոսթենեսն ասաց։ Հետո նույն հատվածը կրկնեց Սատիրոսը, բայց այնպիսի զգացումով, այնպիսի դեմքով ու շարժումներով, որ Դեմոսթենեսին այն բոլորովին ուրիշ թվաց։ Եվ նա հասկացավ, թե որքան գեղեցկություն է տալիս խոսքին այն, թե ինչպես է այն ասվում, և որ քիչ օգուտ կա բառերը պատրաստելուց, եթե չես մտածում, թե ինչպես ես արտասանելու։

Դրանից հետո նա իր համար ստորգետնյա սենյակ կառուցեց։ Ամեն օր իջնում էր այնտեղ, մարզում ձայնն ու շարժումները։ Հաճախ երկու-երեք ամիս անընդմեջ մնում էր ու գլխի մի կեսը սափրում, որ նույնիսկ եթե շատ ցանկանա, ամոթից դուրս չգա։

Մարմնի թերությունների դեմ, ինչպես ինքն է պատմել ծերության տարիներին, այսպես էր պայքարում։ Անհստակ խոսքն ուղղելու համար բերանը խճաքարեր էր լցնում և երկար հատվածներ արտասանում։ Ձայնն ամրացնելու համար խոսում էր վազելիս կամ զառիվեր բարձրանալիս և ոտանավորներ էր ասում մեկ շնչով։ Տանը մեծ հայելի ուներ և վարժվում էր դրա առջև կանգնած։

Ամեն հանդիպում ու զրույց նրա համար աշխատանքի առիթ էր։ Հենց մենակ էր մնում, մտքում վերհիշում էր ասվածը և մտածում, թե ինչպես կարելի էր ավելի լավ ասել։ Դրա համար էլ ասում էին, թե նա բնական ձիրք չունի և ամեն ինչով աշխատանքին է պարտական։ Հազվադեպ էր խոսում առանց պատրաստվելու։ Երբ ժողովում նրան անունով կանչում էին, հաճախ լռում էր, եթե հարցը դեռ չէր մտածել։

Մի ուրիշ հռետոր՝ Պիթեասը, մի անգամ ծաղրեց նրան.

— Քո փաստարկներից ճրագի հոտ է գալիս։

Ուզում էր ասել, թե Դեմոսթենեսը գիշերները նստում է դրանց վրա։

— Այո՛,— սուր պատասխանեց Դեմոսթենեսը,— բայց քո ճրագն ու իմը նույն բանը չեն տեսնում, Պիթեա՛ս։

Եվ նա դա չէր թաքցնում. բացահայտ ասում էր, որ առանց պատրաստվելու չի խոսում։ Կարծում էր, որ ով պատրաստում է իր խոսքը, հարգանք է ցույց տալիս ժողովրդին։

Այսպես ծաղրված տղան դարձավ այն ձայնը, որին ունկնդրում էր ամբողջ Հունաստանը։

## Բառարան

- **հռետոր** — մարդկանց առջև հմտորեն խոսող մարդ
- **խնամակալ** — որբին ու նրա ունեցվածքին հոգ տանող մարդ
- **ձիրք** — բնատուր տաղանդ
- **փաստարկ** — միտքը հիմնավորող խոսք
- **խճաքար** — ջրից հղկված մանր քար

## Մտածի՛ր

1. Նրա հնարքներից որո՞նք են այսօր էլ օգտակար, որո՞նք՝ պարզապես գեղեցիկ պատմություն։ (Խճաքարերով մի՛ փորձիր. հեշտ է խեղդվել։)
2. «Նա ամեն ինչով աշխատանքին է պարտական»։ Սա գովա՞սանք է, թե՞ վիրավորանք։`,
      ru: `Плутарх — греческий писатель, живший около 1900 лет назад. В «Сравнительных жизнеописаниях» он ставил рядом знаменитых греков и римлян, и характеры людей занимали его больше, чем сражения. Это часть жизнеописания Демосфена, величайшего оратора Афин (IV век до н. э.), в пересказе для этого приложения, сокращённая.

## Эссе

Демосфен потерял отца, когда ему было семь лет. Ему осталось большое состояние, но опекуны часть украли, а остальное запустили, так что не платили даже учителям. Он был худым, болезненным мальчиком. Мать не позволяла ему тяжёлых упражнений, а другие дети над ним смеялись.

Однажды он услышал, что в суде будет говорить знаменитый оратор Каллистрат, и упросил своего воспитателя сводить его туда. Воспитатель был знаком с привратниками и нашёл мальчику место, где можно было незаметно сидеть и слушать. Каллистрат победил. Толпа провожала его домой и восхваляла. Мальчик позавидовал его славе, но ещё больше поразила его сила слова, способная всё покорить и укротить. С того дня он забросил остальные занятия и стал упражняться в речах.

Став взрослым, он подал на опекунов в суд и сам написал речи. Он выиграл, хотя вернул лишь малую часть наследства. Зато приобрёл другое: смелость и опыт.

Потом он впервые вышел к народу. И провалился. Люди шумели, смеялись над его длинными, запутанными фразами. Голос у него был слабый, речь неясная, а дыхание такое короткое, что приходилось разрывать предложения посередине, и никто не мог уловить смысл. Наконец он в отчаянии ушёл из собрания и бродил по гавани.

В другой раз, когда он шёл домой, закрыв голову, подавленный стыдом, за ним последовал его хороший знакомый, актёр Сатир, и вошёл вместе с ним. Демосфен стал жаловаться:

— Я тружусь больше всех ораторов, почти все силы на это положил, а народ меня не принимает. Пьяных моряков и невежд слушают, а меня нет.

— Верно, — сказал Сатир. — Но я быстро это вылечу, если ты прочтёшь мне наизусть какой-нибудь отрывок из Еврипида или Софокла.

Демосфен прочёл. Тогда Сатир повторил тот же отрывок, но с таким чувством, с таким лицом и такими движениями, что Демосфену он показался совсем другим. И он понял, сколько красоты придаёт речи исполнение и как мало толку готовить слова, если не заботиться о том, как их произнести.

После этого он устроил себе подземную комнату для занятий. Каждый день он спускался туда упражнять голос и жесты. Часто он оставался там по два-три месяца подряд и обривал себе половину головы, чтобы стыд не дал ему выйти, даже если очень захочется.

С недостатками тела он, как сам рассказывал в старости, боролся так. Чтобы исправить неясный, шепелявый выговор, набирал в рот камешков и читал длинные отрывки. Чтобы укрепить голос, разговаривал на бегу или поднимаясь в гору и произносил стихи на одном дыхании. Дома у него было большое зеркало, и он упражнялся, стоя перед ним.

Каждая встреча и беседа служила ему поводом для работы. Едва оставшись один, он перебирал в уме сказанное и думал, как можно было бы сказать лучше. Поэтому про него говорили, что от природы он не даровит и всем обязан труду. Он редко выступал без подготовки. Когда народ в собрании вызывал его по имени, он часто молчал, если не успел обдумать дело.

Другой оратор, Пифей, однажды посмеялся над ним:

— Твои доводы пахнут лампой!

Он хотел сказать, что Демосфен сидит над ними по ночам.

— Да, — резко ответил Демосфен, — но твоя лампа и моя видят не одно и то же, Пифей.

И он этого не скрывал: открыто говорил, что без подготовки не выступает. Он считал, что тот, кто готовит свою речь, проявляет уважение к народу.

Так мальчик, над которым смеялись, стал голосом, к которому прислушивалась вся Греция.

## Слова

- **оратор** — человек, умеющий говорить перед людьми
- **опекун** — тот, кто заботится о сироте и его имуществе
- **довод** — мысль, которой что-то доказывают
- **даровитый** — талантливый от природы

## Подумай

1. Какие его приёмы пригодятся и сегодня, а какие — просто хорошая история? (С камешками не пробуй: легко подавиться.)
2. «Он всем обязан труду». Это похвала или обида?`,
    },
    [
      q(
        t("According to Plutarch, why did Demosthenes' first speech before the people fail?", "Ըստ Պլուտարքոսի՝ ինչո՞ւ ձախողվեց Դեմոսթենեսի առաջին ելույթը ժողովրդի առջև։", "Почему, по Плутарху, первая речь Демосфена перед народом провалилась?"),
        [t("He spoke in a foreign language", "Օտար լեզվով էր խոսում", "Он говорил на чужом языке"), t("He forgot what he wanted to say", "Մոռացել էր՝ ինչ է ուզում ասել", "Он забыл, что хотел сказать"), t("He was late", "Ուշացել էր", "Он опоздал"), t("His voice was weak, his breath short and his sentences tangled", "Ձայնը թույլ էր, շունչը՝ կարճ, նախադասությունները՝ խճճված", "Голос был слабым, дыхание коротким, фразы запутанными")],
        3,
        t("People could not follow him, so they laughed and shouted.", "Մարդիկ չէին հասկանում նրան, դրա համար ծիծաղում ու գոռում էին։", "Люди не могли уследить за его мыслью, поэтому смеялись и шумели."),
      ),
      q(
        t("What did the actor Satyrus teach Demosthenes?", "Ի՞նչ սովորեցրեց դերասան Սատիրոսը Դեմոսթենեսին։", "Чему научил Демосфена актёр Сатир?"),
        [t("It matters not only what you say, but how you say it", "Կարևոր է ոչ միայն ինչ ես ասում, այլև ինչպես ես ասում", "Важно не только что говоришь, но и как говоришь"), t("Only actors may speak in public", "Միայն դերասանները կարող են մարդկանց առջև խոսել", "Выступать могут только актёры"), t("Long speeches are always better", "Երկար ճառերը միշտ ավելի լավն են", "Длинные речи всегда лучше")],
        0,
        t("The same lines sounded completely different when the actor spoke them with feeling.", "Նույն տողերը բոլորովին ուրիշ հնչեցին, երբ դերասանն ասաց դրանք զգացումով։", "Те же строки зазвучали совсем иначе, когда актёр произнёс их с чувством."),
      ),
      q(
        t("Why did Demosthenes shave half of his head, as Plutarch tells?", "Ինչո՞ւ էր Դեմոսթենեսը, ինչպես պատմում է Պլուտարքոսը, սափրում գլխի կեսը։", "Зачем, как рассказывает Плутарх, Демосфен обривал половину головы?"),
        [t("It was the fashion in Athens", "Աթենքում այդպիսի նորաձևություն էր", "Такова была афинская мода"), t("To frighten his guardians", "Որ վախեցնի խնամակալներին", "Чтобы напугать опекунов"), t("So that he would be ashamed to go out and would keep on working", "Որ ամաչի դուրս գալ և շարունակի աշխատել", "Чтобы стыдиться выйти и продолжать работу"), t("Because he was ill", "Որովհետև հիվանդ էր", "Потому что болел")],
        2,
        t("He made it impossible for himself to give up halfway.", "Նա այնպես արեց, որ չկարողանա կես ճանապարհին հանձնվել։", "Он сделал так, чтобы не бросить дело на полпути."),
      ),
      match(
        t("Match each difficulty of Demosthenes with the exercise he used.", "Միացրո՛ւ Դեմոսթենեսի դժվարությունները և դրանց դեմ վարժանքները։", "Соедини трудности Демосфена с упражнениями против них."),
        [[t("unclear speech", "անհստակ խոսք", "неясный выговор"), t("speaking with pebbles in the mouth", "խճաքարերը բերանում խոսել", "говорить с камешками во рту")], [t("short breath", "կարճ շունչ", "короткое дыхание"), t("reciting while going uphill", "զառիվեր բարձրանալիս արտասանել", "читать вслух, поднимаясь в гору")], [t("clumsy movements", "անվարժ շարժումներ", "неловкие жесты"), t("practising before a mirror", "հայելու առջև վարժվել", "упражняться перед зеркалом")]],
      ),
    ],
    25,
  ),
  lesson(
    "arguing-without-quarrelling",
    ["How to Argue Without Quarrelling — an essay", "Ինչպես վիճել առանց կռվելու — էսսե", "Как спорить, не ссорясь — эссе"],
    {
      en: ["Tell an argument from a quarrel", "Learn four simple rules of a fair argument", "Follow how an essay moves from an example to a conclusion"],
      hy: ["Տարբերել վեճը կռվից", "Սովորել ազնիվ վեճի չորս պարզ կանոն", "Հետևել, թե ինչպես է էսսեն օրինակից գալիս եզրակացության"],
      ru: ["Отличать спор от ссоры", "Узнать четыре простых правила честного спора", "Проследить, как эссе идёт от примера к выводу"],
    },
    {
      en: `Written for this app. The children in it are invented, but you have certainly heard conversations like theirs.

## The essay

"Dogs are cleverer than cats," said Aram at break.

"Rubbish," said Lilit. "Cats are cleverer."

"You only say that because you have a cat."

"And you only say that because you never think at all!"

A minute later they were not speaking to each other. A curious thing had happened: they had begun with dogs and cats, and they had finished with Aram and Lilit. Nobody had learned anything about animals. Each had learned only that the other was unbearable.

This happens to grown-ups too. We often think that a quarrel is simply a loud argument. I think that they are two different things, almost opposites. In an argument two people look at a question together, from different sides, as if they were walking round a statue. In a quarrel they have forgotten the statue and are looking angrily at each other.

How do you stay on the side of the argument? Here are four rules. They are easy to remember and hard to keep.

**First: argue with the thought, not with the person.** "I don't agree, because…" opens a door. "You never think" slams it. When somebody attacks us, we stop thinking about the question, we only defend ourselves. If Lilit had said "Why do you think so?", Aram would have had to look for a reason. And he might have found a good one.

**Second: find out what the other person means.** What is "clever"? Aram was thinking of the neighbours' dog, which brings the newspaper and knows thirty words. Lilit was thinking of her cat, which had learned to open the kitchen door by hanging on the handle. The dog understands people well; the cat solves a problem on her own. Perhaps they were both right, only they were calling different things by one word. Very many arguments end by themselves when somebody asks: "What do you mean by that?"

There is a good exercise for this. Before you object, repeat the other person's idea in your own words, so that they say: "Yes, exactly." It is surprisingly difficult. We often discover that we were arguing with something nobody had said.

**Third: bring reasons, not volume.** A shout proves only that you have good lungs. "Everybody knows that" is not a reason either: once everybody knew that the Sun goes round the Earth. A reason is something the other person can check: an example, a number, a book, an experiment. And be honest with your examples. One clever dog does not yet prove that all dogs are clever.

**Fourth: be ready to say "You are right."** These may be the three hardest words in any language. It seems to us that by saying them we lose. But think: if you were mistaken in the morning and in the evening you know the truth, who has won? You have come home richer than you went out. The person who never changes their mind has only defended the old mistake.

Does this mean that we must agree with everybody? No. There are things you should not give up only for the sake of peace. If someone says that it is all right to hurt the weak, you may and must say no. But even then a calm "no" with a reason is stronger than a shouted one. And sometimes the best rule is to stop: "We are both angry now. Let's talk tomorrow." That is not running away. You are saving the argument from becoming a quarrel.

And one more thing. It is very hard to win an argument in front of an audience, because then nobody wants to give in. If a question is really important, talk about it alone, without spectators. This is also true of messages on the phone, where a voice and a smile cannot be seen, and a joke easily looks like an insult.

The next day Lilit brought a notebook to school. "Let's test it," she said. "We'll hide some food under one of three cups and see who finds it faster, your neighbours' dog or my cat." Aram laughed. "And if they both find it?" "Then we'll think of something harder."

They argued for the whole break about how to make the test fair. They argued hotly, waving their arms, interrupting each other and apologising. And when the bell rang, neither of them wanted to stop.

That is how you recognise a good argument: after a quarrel you want to go away, but after a good argument you want to go on.

## Words to know

- **to object** — to say that you do not agree
- **reason** — here: a fact or thought that supports an opinion
- **insult** — words that hurt and humiliate
- **conclusion** — the thought you arrive at in the end

## Think about it

1. Remember your last quarrel. At what moment did it stop being an argument?
2. Which of the four rules is the hardest for you? Why?`,
      hy: `Գրված է այս հավելվածի համար։ Երեխաները հորինված են, բայց նրանց նման զրույցներ դու անպայման լսել ես։

## Էսսեն

— Շները կատուներից խելացի են,— դասամիջոցին ասաց Արամը։

— Անհեթեթություն,— ասաց Լիլիթը։— Կատուներն են խելացի։

— Դա ասում ես, որովհետև կատու ունես։

— Իսկ դու դա ասում ես, որովհետև ընդհանրապես չես մտածում։

Մեկ րոպե հետո նրանք այլևս չէին խոսում։ Հետաքրքիր բան էր կատարվել. սկսել էին շներից ու կատուներից, վերջացրել՝ Արամով ու Լիլիթով։ Կենդանիների մասին ոչ ոք ոչինչ չիմացավ։ Ամեն մեկը միայն իմացավ, որ մյուսն անտանելի է։

Մեծերի հետ էլ է այդպես պատահում։ Հաճախ կարծում ենք, թե կռիվը պարզապես բարձրաձայն վեճ է։ Իսկ ինձ թվում է, որ դրանք տարբեր բաներ են, համարյա հակառակ։ Վիճելիս երկու մարդ միասին նայում են մի հարցի, տարբեր կողմերից, կարծես արձանի շուրջը պտտվեն։ Կռվելիս արձանը մոռացել են ու բարկացած նայում են իրար։

Ինչպե՞ս մնալ վեճի կողմում։ Ահա չորս կանոն։ Հեշտ է հիշել, դժվար է պահել։

**Առաջին. վիճի՛ր մտքի հետ, ոչ թե մարդու։** «Համաձայն չեմ, որովհետև…» խոսքը դուռ է բացում։ «Դու երբեք չես մտածում» խոսքը շրխկացնելով փակում է այն։ Երբ մեզ վրա հարձակվում են, դադարում ենք հարցի մասին մտածել, միայն պաշտպանվում ենք։ Եթե Լիլիթն ասեր՝ «Ինչո՞ւ ես այդպես կարծում», Արամը ստիպված կլիներ պատճառ փնտրել։ Եվ գուցե լավ պատճառ գտներ։

**Երկրորդ. հասկացի՛ր, թե ինչ նկատի ունի մյուսը։** Ի՞նչ է նշանակում «խելացի»։ Արամը մտածում էր հարևանի շան մասին, որը թերթ է բերում և երեսուն բառ գիտի։ Լիլիթը մտածում էր իր կատվի մասին, որը սովորել էր խոհանոցի դուռը բացել՝ բռնակից կախվելով։ Շունը լավ է հասկանում մարդկանց, կատուն ինքնուրույն խնդիր է լուծում։ Գուցե երկուսն էլ ճիշտ էին, պարզապես տարբեր բաներ մի բառով էին կոչում։ Շատ վեճեր ինքնիրեն վերջանում են, երբ մեկը հարցնում է. «Ի՞նչ նկատի ունես»։

Սրա համար լավ վարժություն կա։ Առարկելուց առաջ մյուսի միտքը կրկնի՛ր քո բառերով այնպես, որ նա ասի՝ «Այո՛, հենց այդպես»։ Զարմանալիորեն դժվար է։ Հաճախ պարզվում է, որ վիճում էինք մի բանի դեմ, որ ոչ ոք չէր ասել։

**Երրորդ. փաստա՛րկ բեր, ոչ թե գոռոց։** Գոռոցն ապացուցում է միայն, որ լավ թոքեր ունես։ «Դա բոլորը գիտեն» խոսքն էլ փաստարկ չէ. մի ժամանակ բոլորը գիտեին, որ Արևն է պտտվում Երկրի շուրջը։ Փաստարկն այն է, ինչ մյուսը կարող է ստուգել՝ օրինակ, թիվ, գիրք, փորձ։ Եվ օրինակների հարցում ազնիվ եղիր։ Մեկ խելացի շունը դեռ չի ապացուցում, որ բոլոր շներն են խելացի։

**Չորրորդ. պատրա՛ստ եղիր ասելու՝ «Դու ճիշտ ես»։** Գուցե սրանք ամեն լեզվի ամենադժվար բառերն են։ Մեզ թվում է, թե դրանք ասելով պարտվում ենք։ Բայց մտածի՛ր. եթե առավոտյան սխալվում էիր, իսկ երեկոյան գիտես ճշմարտությունը, ո՞վ է շահել։ Դու տուն ես եկել ավելի հարուստ, քան դուրս էիր եկել։ Իսկ ով երբեք կարծիքը չի փոխում, միայն իր հին սխալն է պաշտպանել։

Սա նշանակո՞ւմ է, որ պիտի բոլորի հետ համաձայնենք։ Ո՛չ։ Կան բաներ, որ միայն խաղաղության սիրույն զիջել չի կարելի։ Եթե մեկն ասում է, թե կարելի է թույլին նեղացնել, դու կարող ես և պարտավոր ես «ոչ» ասել։ Բայց այդ դեպքում էլ հանգիստ ու հիմնավորված «ոչ»-ն ավելի ուժեղ է, քան գոռացածը։ Իսկ երբեմն լավագույն կանոնը կանգ առնելն է. «Հիմա երկուսս էլ բարկացած ենք։ Արի վաղը խոսենք»։ Դա փախուստ չէ։ Դու փրկում ես վեճը կռիվ դառնալուց։

Եվ մի բան էլ։ Հանդիսատեսի առջև շատ դժվար է լավ վիճել, որովհետև ոչ ոք չի ուզում զիջել։ Եթե հարցն իսկապես կարևոր է, խոսե՛ք առանձին, առանց դիտողների։ Սա վերաբերում է նաև հեռախոսի հաղորդագրություններին, որտեղ ձայնն ու ժպիտը չեն երևում, և կատակը հեշտությամբ վիրավորանքի է նմանվում։

Հաջորդ օրը Լիլիթը դպրոց տետր բերեց։

— Արի ստուգենք,— ասաց։— Երեք բաժակից մեկի տակ ուտելիք կպահենք և կտեսնենք, թե ով շուտ կգտնի՝ ձեր հարևանի շո՞ւնը, թե՞ իմ կատուն։

Արամը ծիծաղեց.

— Իսկ եթե երկո՞ւսն էլ գտնեն։

— Այդ ժամանակ ավելի դժվար բան կհորինենք։

Ամբողջ դասամիջոցին վիճում էին, թե ինչպես անեն, որ փորձն արդար լինի։ Վիճում էին տաք-տաք, ձեռքերը թափահարելով, իրար ընդհատելով ու ներողություն խնդրելով։ Եվ երբ զանգը տվեց, ոչ մեկը չէր ուզում վերջացնել։

Լավ վեճը հենց այդպես էլ ճանաչում են. կռվից հետո ուզում ես հեռանալ, իսկ լավ վեճից հետո՝ շարունակել։

## Բառարան

- **առարկել** — ասել, որ համաձայն չես
- **փաստարկ** — կարծիքը հիմնավորող փաստ կամ միտք
- **զիջել** — հրաժարվել սեփական պահանջից ուրիշի օգտին
- **եզրակացություն** — միտք, որին հանգում ես վերջում

## Մտածի՛ր

1. Հիշի՛ր քո վերջին կռիվը։ Ո՞ր պահին այն դադարեց վեճ լինելուց։
2. Չորս կանոններից ո՞րն է քեզ համար ամենադժվարը։ Ինչո՞ւ։`,
      ru: `Написано для этого приложения. Дети здесь выдуманные, но похожие разговоры ты наверняка слышал.

## Эссе

— Собаки умнее кошек, — сказал на перемене Арам.

— Ерунда, — сказала Лилит. — Умнее кошки.

— Ты так говоришь, потому что у тебя кошка.

— А ты так говоришь, потому что вообще никогда не думаешь!

Через минуту они уже не разговаривали. Случилась любопытная вещь: начали они с собак и кошек, а закончили Арамом и Лилит. О животных никто ничего не узнал. Каждый узнал только, что другой невыносим.

Так бывает и со взрослыми. Мы часто думаем, что ссора — это просто громкий спор. А мне кажется, что это две разные вещи, почти противоположные. В споре двое вместе смотрят на вопрос с разных сторон, словно обходят статую. В ссоре они забыли о статуе и сердито смотрят друг на друга.

Как же остаться на стороне спора? Вот четыре правила. Запомнить их легко, соблюдать трудно.

**Первое: спорь с мыслью, а не с человеком.** Слова «я не согласен, потому что…» открывают дверь. Слова «ты никогда не думаешь» её захлопывают. Когда на нас нападают, мы перестаём думать о вопросе и только защищаемся. Спроси Лилит: «Почему ты так считаешь?» — и Араму пришлось бы искать довод. И он, возможно, нашёл бы хороший.

**Второе: выясни, что имеет в виду другой.** Что такое «умный»? Арам думал о соседской собаке, которая приносит газету и знает тридцать слов. Лилит думала о своей кошке, которая научилась открывать кухонную дверь, повисая на ручке. Собака хорошо понимает людей, кошка сама решает задачу. Может быть, оба были правы, только называли одним словом разное. Очень многие споры кончаются сами, когда кто-нибудь спросит: «А что ты имеешь в виду?»

Есть для этого хорошее упражнение. Прежде чем возразить, повтори мысль другого своими словами, да так, чтобы он сказал: «Да, именно». Это на удивление трудно. Часто оказывается, что мы спорили с тем, чего никто не говорил.

**Третье: приводи доводы, а не повышай голос.** Крик доказывает только, что у тебя хорошие лёгкие. «Это все знают» — тоже не довод: когда-то все знали, что Солнце ходит вокруг Земли. Довод — это то, что другой может проверить: пример, число, книга, опыт. И будь честен с примерами. Одна умная собака ещё не доказывает, что умны все собаки.

**Четвёртое: будь готов сказать «ты прав».** Может быть, это самые трудные слова на любом языке. Нам кажется, что, произнося их, мы проигрываем. Но подумай: если утром ты ошибался, а вечером знаешь правду, кто выиграл? Ты вернулся домой богаче, чем вышел. А тот, кто никогда не меняет мнения, всего лишь защитил свою старую ошибку.

Значит ли это, что надо со всеми соглашаться? Нет. Есть вещи, которые нельзя уступать только ради мира. Если кто-то говорит, что можно обижать слабых, ты вправе и обязан сказать «нет». Но и тогда спокойное «нет» с доводом сильнее, чем выкрикнутое. А иногда лучшее правило — остановиться: «Мы сейчас оба сердимся. Поговорим завтра». Это не бегство. Ты спасаешь спор, чтобы он не стал ссорой.

И ещё одно. Перед зрителями хорошо спорить очень трудно: никто не хочет уступать. Если вопрос и правда важный, поговорите наедине. Это касается и сообщений в телефоне: там не видно улыбки и не слышно голоса, и шутка легко превращается в обиду.

На другой день Лилит принесла в школу тетрадь.

— Давай проверим, — сказала она. — Спрячем еду под одним из трёх стаканов и посмотрим, кто найдёт быстрее: ваша соседская собака или моя кошка.

Арам засмеялся:

— А если найдут обе?

— Тогда придумаем что-нибудь потруднее.

Всю перемену они спорили, как сделать опыт честным. Спорили горячо, размахивая руками, перебивая друг друга и извиняясь. И когда прозвенел звонок, ни один не хотел заканчивать.

Так и узнают хороший спор: после ссоры хочется уйти, а после хорошего спора — продолжать.

## Слова

- **возразить** — сказать, что не согласен
- **довод** — факт или мысль, которые подтверждают мнение
- **уступить** — отказаться от своего в пользу другого
- **вывод** — мысль, к которой приходят в конце

## Подумай

1. Вспомни свою последнюю ссору. В какой момент она перестала быть спором?
2. Какое из четырёх правил для тебя самое трудное? Почему?`,
    },
    [
      q(
        t("How does a quarrel differ from an argument in the essay 'How to Argue Without Quarrelling'?", "Ինչո՞վ է կռիվը տարբերվում վեճից «Ինչպես վիճել առանց կռվելու» էսսեում։", "Чем ссора отличается от спора в эссе «Как спорить, не ссорясь»?"),
        [t("A quarrel is always longer", "Կռիվը միշտ ավելի երկար է", "Ссора всегда длиннее"), t("In a quarrel people forget the question and attack each other", "Կռվելիս մարդիկ մոռանում են հարցը և հարձակվում իրար վրա", "В ссоре люди забывают о вопросе и нападают друг на друга"), t("Only children quarrel", "Միայն երեխաներն են կռվում", "Ссорятся только дети"), t("There is no difference", "Ոչնչով չի տարբերվում", "Ничем не отличается")],
        1,
        t("In an argument both look at the question; in a quarrel they look angrily at each other.", "Վիճելիս երկուսն էլ հարցին են նայում, կռվելիս՝ բարկացած իրար։", "В споре оба смотрят на вопрос, в ссоре — сердито друг на друга."),
      ),
      q(
        t("Aram and Lilit argue about clever animals in 'How to Argue Without Quarrelling'. What could settle it?", "«Ինչպես վիճել առանց կռվելու» էսսեում Արամն ու Լիլիթը վիճում են խելացի կենդանիների մասին։ Ի՞նչը կօգներ պարզել հարցը։", "В эссе «Как спорить, не ссорясь» Арам и Лилит спорят об умных животных. Что помогло бы разобраться?"),
        [t("To shout louder", "Ավելի բարձր գոռալը", "Кричать громче"), t("To say that everybody knows the answer", "Ասելը, թե պատասխանը բոլորը գիտեն", "Сказать, что ответ все знают"), t("To agree on what 'clever' means and to test it", "Պայմանավորվելը, թե ինչ է նշանակում «խելացի», և ստուգելը", "Договориться, что значит «умный», и проверить")],
        2,
        t("They used one word for different things; after that a fair experiment helps.", "Նրանք մի բառով տարբեր բաներ էին կոչում. դրանից հետո օգնում է արդար փորձը։", "Они называли одним словом разное; а дальше помогает честный опыт."),
      ),
      q(
        t("Which of these is a real reason, according to 'How to Argue Without Quarrelling'?", "Ըստ «Ինչպես վիճել առանց կռվելու» էսսեի՝ սրանցից ո՞րն է իսկական փաստարկ։", "Что из этого настоящий довод, согласно эссе «Как спорить, не ссорясь»?"),
        [t("'We measured it three times and got the same number'", "«Երեք անգամ չափեցինք և նույն թիվն ստացանք»", "«Мы измерили трижды и получили одно и то же число»"), t("'Everybody knows that'", "«Դա բոլորը գիտեն»", "«Это все знают»"), t("'You never understand anything'", "«Դու երբեք ոչինչ չես հասկանում»", "«Ты никогда ничего не понимаешь»"), t("'Because I said so'", "«Որովհետև ես եմ ասում»", "«Потому что я так сказал»")],
        0,
        t("The other person can check a measurement; the rest are only pressure.", "Չափումը մյուսը կարող է ստուգել, մնացածը միայն ճնշում է։", "Измерение другой может проверить, остальное — только давление."),
      ),
      match(
        t("Match the words that spoil an argument with better ones, following 'How to Argue Without Quarrelling'.", "Հետևելով «Ինչպես վիճել առանց կռվելու» էսսեին՝ միացրո՛ւ վեճը փչացնող խոսքերն ավելի լավերին։", "Следуя эссе «Как спорить, не ссорясь», соедини слова, которые портят спор, с лучшими."),
        [[t("'You never think!'", "«Դու երբեք չես մտածում»", "«Ты никогда не думаешь!»"), t("'Why do you think so?'", "«Ինչո՞ւ ես այդպես կարծում»", "«Почему ты так считаешь?»")], [t("'That makes no sense!'", "«Դա անիմաստ է»", "«Это бессмыслица!»"), t("'What do you mean by that?'", "«Ի՞նչ նկատի ունես»", "«Что ты имеешь в виду?»")], [t("'I'm not talking to you ever again!'", "«Էլ երբեք չեմ խոսելու հետդ»", "«Больше никогда с тобой не заговорю!»"), t("'We are both angry. Let's talk tomorrow'", "«Երկուսս էլ բարկացած ենք, վաղը խոսենք»", "«Мы оба сердимся, поговорим завтра»")]],
      ),
    ],
    20,
  ),
];
