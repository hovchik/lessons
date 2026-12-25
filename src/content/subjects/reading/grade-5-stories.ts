import { lesson, match, order, q, t, type LessonSeed } from "../../types";

export const stories: LessonSeed[] = [
  lesson(
    "prisoner-of-the-caucasus",
    ["The Prisoner of the Caucasus — Leo Tolstoy", "Կովկասի գերին — Լև Տոլստոյ", "Кавказский пленник — Лев Толстой"],
    {
      en: ["Compare two people in the same trouble", "See how kindness crosses the line between enemies", "Judge characters by what they do, not by what they say"],
      hy: ["Համեմատել նույն փորձանքի մեջ ընկած երկու մարդու", "Տեսնել, թե ինչպես է բարությունն անցնում թշնամիների միջև եղած սահմանը", "Հերոսներին գնահատել ոչ թե խոսքերով, այլ արարքներով"],
      ru: ["Сравнить двух людей, попавших в одну беду", "Увидеть, как доброта переступает границу между врагами", "Судить о героях не по словам, а по делам"],
    },
    {
      en: `Leo Tolstoy (1828–1910) served in the Caucasus as a young officer. He wrote this story in 1872 for a reading book for children, in short, plain sentences. It is retold here for this app and abridged.

## The story

An officer named Zhilin was serving in the Caucasus. There was a war on, and nobody travelled the roads alone. One day a letter came from his old mother: "Come and see me before I die." He took leave and set out with a convoy of soldiers and carts.

It was hot, and the carts crept along. Another officer, Kostylin, a heavy, stout man, rode up to him.

"Let's go on alone, Zhilin. My gun is loaded."

"All right," said Zhilin. "But one condition: we stay together."

They had hardly reached the hills when they saw some thirty mounted highlanders. "Get your gun ready!" shouted Zhilin. But Kostylin turned his horse and galloped back to the fort as fast as he could. Zhilin was left alone with only a sword. They shot his horse, tied his hands and took him to a mountain village.

His new master, Abdul-Murat, told him through an interpreter to write home and ask for three thousand roubles.

"Five hundred, and not a kopeck more," said Zhilin. He knew that his mother had no money. They threatened him with a whip. "The more you frighten me, the less I'll give," he answered. They laughed, and respected him. He did write a letter, but with a wrong address, so that it would never arrive. "I'll get out by myself," he thought.

Soon Kostylin was brought in too: his horse had failed him, and his gun had misfired. Kostylin wrote home at once and asked for five thousand. After that he lay in the barn, sighing and counting the days. But Zhilin walked about the village, whistling, and always had something in his hands. He made a doll out of clay and left it on the roof. The master's daughter Dina, a thin girl of about thirteen with black eyes, seized it and ran away. Next day she was rocking the doll like a baby. From then on she secretly brought him milk and flat cakes instead of dry bread. Zhilin repaired watches and guns, and people came to him from other villages.

At night he dug a hole under the wall of the barn. When all was ready, he said: "Shall we go?" They crept out and walked through the forest in fetters. Kostylin fell behind and groaned: his boots had rubbed his feet raw.

"Leave me here. I can't go on."

"No," said Zhilin. "One doesn't abandon a comrade." And he took the heavy man on his back.

But Kostylin cried out with pain, a rider heard it, and they were caught. Now they were put into a deep pit and given raw dough to eat. Kostylin fell ill. Some old men in the village demanded that the prisoners be killed.

Dina came to the edge of the pit. Zhilin made her new dolls, but she only shook her head. "They want to kill you," she said. "I am sorry for you."

"If you are sorry, bring me a long pole."

She shook her head again. But at night clay suddenly fell on his face: a pole was coming down into the pit.

"Come, Kostylin, let's try for the last time."

"No, I have no strength even to turn over."

They said goodbye, and Zhilin climbed out. Dina tried to break the lock on his fetters with a stone, but her hands were as thin as twigs. She gave him flat cakes for the road.

"Goodbye, Dina dear. I shall remember you all my life. Who will make dolls for you now?" And he stroked her head. Dina burst into tears, covered her face with her hands and ran up the hill like a young goat.

He walked in fetters all night. In the morning he saw a plain, and on it fires and Cossacks. But on a hill to the left stood three highlanders. They saw him and galloped after him. Zhilin raised his arms and shouted with all his might: "Brothers! Help, brothers!"

The Cossacks heard, and rode to cut the others off. They reached him first. They surrounded him, gave him bread, and covered him with a coat.

"Well, there you are," he laughed later when he told his friends. "I went home, and I was going to get married! No, it seems that is not my fate." And he stayed to serve in the Caucasus.

Kostylin was ransomed only a month later, for five thousand. He was brought back barely alive.

## Words to know

- **convoy** — a group travelling together with guards
- **ransom** — money paid to set a prisoner free
- **fetters** — chains or a wooden block fastened to the legs
- **to abandon** — to leave someone without help

## Think about it

1. In Russian the name Zhilin reminds one of a tough sinew, and Kostylin of a crutch. Why did Tolstoy choose such names?
2. Dina helps an enemy of her village. Was it right? What was she risking?`,
      hy: `Լև Տոլստոյը (1828–1910) երիտասարդ սպա եղած ժամանակ ծառայել է Կովկասում։ Այս պատմվածքը նա գրել է 1872 թվականին՝ մանկական ընթերցարանի համար, կարճ ու պարզ նախադասություններով։ Այստեղ այն վերապատմված է այս հավելվածի համար և կրճատված։

## Պատմվածքը

Կովկասում ծառայում էր Ժիլին անունով մի սպա։ Պատերազմ էր, և ճանապարհներով ոչ ոք մենակ չէր գնում։ Մի օր ծեր մորից նամակ ստացավ. «Արի՛, տեսնեմ քեզ, քանի չեմ մեռել»։ Ժիլինն արձակուրդ վերցրեց և զինվորների ու սայլերի շարասյան հետ ճանապարհ ընկավ։

Շոգ էր, սայլերը հազիվ էին շարժվում։ Մյուս սպան՝ ծանրամարմին Կոստիլինը, մոտեցավ նրան։

— Արի մենակ առաջ գնանք, Ժիլի՛ն։ Հրացանս լիցքավորված է։

— Լավ,— ասաց Ժիլինը,— բայց մի պայմանով՝ իրարից չենք բաժանվում։

Հազիվ էին հասել լեռներին, երբ տեսան երեսունի չափ ձիավոր լեռնցիներ։ «Պատրաստի՛ր հրացանդ»,— գոռաց Ժիլինը։ Բայց Կոստիլինը շուռ տվեց ձին և ամբողջ ուժով սլացավ դեպի ամրոցը։ Ժիլինը մնաց մենակ՝ միայն սրով։ Ձին սպանեցին, ձեռքերը կապեցին և նրան տարան լեռնային մի գյուղ։

Նոր տերը՝ Աբդուլ-Մուրատը, թարգմանի միջոցով պահանջեց, որ տուն գրի և երեք հազար ռուբլի խնդրի։

— Հինգ հարյուր, և ոչ մի կոպեկ ավելի,— ասաց Ժիլինը։ Գիտեր, որ մայրը փող չունի։

Սպառնացին մտրակով։ «Որքան շատ վախեցնեք, այնքան քիչ կտամ»,— պատասխանեց նա։ Ծիծաղեցին ու սկսեցին հարգել նրան։ Նամակը գրեց, բայց սխալ հասցեով, որ երբեք տեղ չհասնի։ «Ինքս կփախչեմ»,— մտածեց։

Շուտով բերեցին նաև Կոստիլինին. ձին հոգնել էր, հրացանն էլ չէր կրակել։ Նա իսկույն տուն գրեց և հինգ հազար խնդրեց։ Այնուհետև պառկած էր մարագում, հառաչում էր ու օրերը հաշվում։ Իսկ Ժիլինը շրջում էր գյուղում, սուլում, և ձեռքերը պարապ չէին մնում։ Կավից տիկնիկ պատրաստեց և դրեց տանիքին։ Տիրոջ աղջիկը՝ Դինան, տասներեք տարեկան, նիհար, սևաչյա, թռցրեց տիկնիկն ու փախավ։ Մյուս օրն արդեն երեխայի պես օրորում էր այն։ Դրանից հետո չոր հացի փոխարեն թաքուն կաթ ու բլիթներ էր բերում նրան։ Ժիլինը ժամացույց ու հրացան էր նորոգում, և ուրիշ գյուղերից էլ էին նրա մոտ գալիս։

Գիշերները նա մարագի պատի տակ անցք էր փորում։ Երբ ամեն ինչ պատրաստ էր, հարցրեց. «Գնա՞նք»։ Դուրս սողացին ու ոտնակապերով քայլեցին անտառով։ Կոստիլինը հետ էր մնում, տնքում. երկարաճիտ կոշիկները ոտքերը քերծել էին մինչև արյուն։

— Թո՛ղ ինձ այստեղ, չեմ կարող գնալ։

— Ո՛չ,— ասաց Ժիլինը,— ընկերոջը չեն լքում։

Եվ ծանր մարդուն առավ մեջքին։

Բայց Կոստիլինը ցավից ճչաց, մի ձիավոր լսեց, և նրանց բռնեցին։ Հիմա արդեն խոր հոր գցեցին և հում խմոր էին տալիս ուտելու։ Կոստիլինը հիվանդացավ։ Գյուղի ծերերից ոմանք պահանջում էին սպանել գերիներին։

Դինան մոտեցավ հորի եզրին։ Ժիլինը նրա համար նոր տիկնիկներ էր սարքել, բայց աղջիկը գլուխն էր օրորում։

— Քեզ ուզում են սպանել,— ասաց։— Ես քեզ խղճում եմ։

— Եթե խղճում ես, մի երկար ձող բեր ինձ։

Նա նորից գլուխն օրորեց։ Բայց գիշերը հանկարծ կավ թափվեց Ժիլինի երեսին. հորի մեջ ձող էր իջնում։

— Դե, Կոստիլի՛ն, վերջին անգամ փորձենք։

— Չէ, ես շուռ գալու ուժ էլ չունեմ։

Հրաժեշտ տվեցին իրար, և Ժիլինը բարձրացավ։ Դինան քարով փորձում էր կոտրել ոտնակապի կողպեքը, բայց ձեռքերը ճյուղերի պես բարակ էին։ Ճանապարհի համար բլիթներ տվեց։

— Մնաս բարով, Դինա՛ ջան, քեզ ամբողջ կյանքում կհիշեմ։ Հիմա ո՞վ է քեզ համար տիկնիկ սարքելու,— ասաց Ժիլինն ու շոյեց նրա գլուխը։

Դինան լաց եղավ, ձեռքերով ծածկեց երեսը և ուլիկի պես վազեց սարն ի վեր։

Ամբողջ գիշեր Ժիլինը քայլեց ոտնակապերով։ Առավոտյան հարթավայր տեսավ, այնտեղ՝ կրակներ և կազակներ։ Բայց ձախ կողմի բլրին երեք լեռնցի էր կանգնած։ Նկատեցին ու սլացան դեպի նա։ Ժիլինը բարձրացրեց ձեռքերը և ամբողջ ձայնով գոռաց.

— Եղբայրնե՛ր, օգնե՛ք, եղբայրնե՛ր։

Կազակները լսեցին, սլացան ընդառաջ և առաջինը հասան։ Շրջապատեցին, հաց տվեցին, շինելով ծածկեցին։

— Ահա թե ինչպես տուն գնացի ու ամուսնացա,— հետո ծիծաղելով պատմում էր ընկերներին։— Չէ, երևի իմ բախտը չէ։

Ու մնաց Կովկասում ծառայելու։ Իսկ Կոստիլինին միայն մեկ ամիս հետո հինգ հազարով փրկագնեցին և կիսամեռ բերեցին։

## Բառարան

- **շարասյուն** — պահակախմբով միասին շարժվող մարդիկ ու սայլեր
- **փրկագին** — գերուն ազատելու համար տրվող գումար
- **ոտնակապ** — ոտքերին ամրացվող շղթա կամ կոճղ
- **լքել** — մենակ, առանց օգնության թողնել

## Մտածի՛ր

1. Ռուսերեն Ժիլին ազգանունը հիշեցնում է ամուր ջիլ, իսկ Կոստիլինը՝ հենակ։ Ինչո՞ւ է Տոլստոյն այսպիսի անուններ ընտրել։
2. Դինան օգնում է իր գյուղի թշնամուն։ Ճի՞շտ էր դա։ Ի՞նչ վտանգի էր նա դիմում։`,
      ru: `Лев Толстой (1828–1910) молодым офицером служил на Кавказе. Этот рассказ он написал в 1872 году для детской книги для чтения — короткими, простыми предложениями. Здесь он дан в пересказе для этого приложения и сокращён.

## Рассказ

Служил на Кавказе офицер по фамилии Жилин. Шла война, и по дорогам поодиночке не ездили. Однажды пришло ему письмо от старухи матери: приезжай, повидаемся, пока я жива. Взял он отпуск и отправился с обозом, под охраной солдат.

Было жарко, телеги еле ползли. Подъехал к нему другой офицер, Костылин, грузный, толстый.

— Поедем вперёд одни, Жилин. У меня ружьё заряжено.

— Ладно, — сказал Жилин. — Только уговор: не разъезжаться.

Едва добрались они до гор, как увидели человек тридцать конных горцев. «Готовь ружьё!» — крикнул Жилин. А Костылин повернул коня и во весь дух поскакал назад, к крепости. Остался Жилин один с шашкой. Коня под ним убили, руки ему связали и увезли в горный аул.

Новый хозяин, Абдул-Мурат, велел через переводчика писать домой и просить три тысячи рублей.

— Пятьсот, и ни копейки больше, — ответил Жилин. Он знал, что у матери денег нет.

Грозили ему плетью. «Чем больше пугать будете, тем меньше дам», — сказал он. Горцы засмеялись и стали его уважать. Письмо он написал, но адрес поставил неверный, чтобы не дошло. «Сам уйду», — думал он.

Скоро привезли и Костылина: конь под ним стал, а ружьё осеклось. Костылин сразу написал домой и попросил прислать пять тысяч. И лежал потом в сарае, вздыхал да дни считал. А Жилин ходил по аулу, посвистывал и без дела не сидел. Слепил из глины куклу и поставил на крышу. Хозяйская дочь Дина, худенькая черноглазая девочка лет тринадцати, схватила её и убежала. На другой день она уже качала куклу, как ребёнка. С тех пор вместо сухих лепёшек она тайком носила ему молоко, а то и сырную лепёшку. Жилин чинил часы и ружья, и приезжали к нему даже из дальних аулов.

А по ночам он рыл под стеной сарая лаз. Когда всё было готово, спросил: «Идём?» Выползли они и пошли лесом, в колодках. Костылин отставал и стонал: сапоги стёрли ему ноги до крови.

— Брось меня здесь. Не могу больше.

— Нет, — сказал Жилин. — Не годится товарища бросать.

И взвалил грузного Костылина себе на спину.

Но Костылин закричал от боли, верховой услышал, и их поймали. Теперь обоих посадили в глубокую яму и кормили сырым тестом. Костылин расхворался. Старики в ауле требовали убить пленных.

Пришла к краю ямы Дина. Жилин наделал ей новых кукол, а она только головой качает.

— Тебя убить хотят, — говорит. — Мне тебя жалко.

— А если жалко, принеси мне длинный шест.

Она опять покачала головой. А ночью вдруг посыпалась на Жилина глина: в яму спускался шест.

— Ну, Костылин, попробуем в последний раз.

— Нет, мне и повернуться нет сил.

Простились они, и Жилин выбрался наверх. Дина пробовала сбить камнем замок с колодки, но ручки у неё были тонкие, как прутики. Дала она ему лепёшек на дорогу.

— Прощай, Динушка. Век тебя помнить буду. Кто тебе теперь кукол делать станет? — и погладил её по голове.

Заплакала Дина, закрылась руками и побежала в гору, как козочка.

Всю ночь шёл Жилин в колодке. Утром увидел равнину, а на ней костры и казаков. Но слева на бугре стояли трое горцев. Заметили его — и вскачь к нему. Жилин поднял руки и закричал что было сил:

— Братцы! Выручай, братцы!

Казаки услышали, поскакали наперерез и поспели первыми. Окружили его, кто хлеба даёт, кто шинелью накрывает.

— Вот я и домой съездил, женился! — смеялся он потом, рассказывая товарищам. — Нет, видно, не судьба моя.

И остался служить на Кавказе. А Костылина только через месяц выкупили за пять тысяч. Привезли его еле живого.

## Слова

- **обоз** — вереница повозок, которая едет вместе, часто под охраной
- **выкуп** — деньги за освобождение пленного
- **колодка** — тяжёлая деревяшка, которую надевали пленным на ноги
- **аул** — горное селение на Кавказе

## Подумай

1. «Жила» — это что-то крепкое, а «костыль» — подпорка для хромого. Почему Толстой выбрал такие фамилии?
2. Дина помогает врагу своего аула. Права ли она? Чем она рисковала?`,
    },
    [
      q(
        t("In Tolstoy's 'The Prisoner of the Caucasus', why does Zhilin write a wrong address when he asks for the ransom?", "Տոլստոյի «Կովկասի գերին» պատմվածքում ինչո՞ւ է Ժիլինը փրկագնի նամակի վրա սխալ հասցե գրում։", "Почему в «Кавказском пленнике» Толстого Жилин пишет на письме о выкупе неверный адрес?"),
        [t("He has forgotten where his mother lives", "Մոռացել է, թե որտեղ է ապրում մայրը", "Забыл, где живёт мать"), t("He will not burden his mother and means to escape by himself", "Չի ուզում մորը ծանրաբեռնել և մտադիր է ինքը փախչել", "Не хочет обременять мать и решил бежать сам"), t("His master told him to", "Տերն է այդպես հրամայել", "Так велел хозяин"), t("He wants Kostylin to pay for both", "Ուզում է, որ Կոստիլինը երկուսի համար վճարի", "Хочет, чтобы Костылин заплатил за двоих")],
        1,
        t("He knows his mother has no money, so he counts on himself.", "Նա գիտի, որ մայրը փող չունի, ուստի հույսն իր վրա է դնում։", "Он знает, что у матери денег нет, и полагается на себя."),
      ),
      q(
        t("In 'The Prisoner of the Caucasus', which act best shows the difference between Zhilin and Kostylin?", "Ո՞ր արարքն է ամենից լավ ցույց տալիս Ժիլինի և Կոստիլինի տարբերությունը «Կովկասի գերին» պատմվածքում։", "Какой поступок лучше всего показывает разницу между Жилиным и Костылиным в «Кавказском пленнике»?"),
        [t("Zhilin carries the man who once left him in danger", "Ժիլինը մեջքին տանում է նրան, ով իրեն վտանգի մեջ էր լքել", "Жилин несёт на себе того, кто бросил его в опасности"), t("Both of them eat the same bread", "Երկուսն էլ նույն հացն են ուտում", "Оба едят один и тот же хлеб"), t("Kostylin's horse is slower", "Կոստիլինի ձին ավելի դանդաղ է", "Конь Костылина медленнее")],
        0,
        t("Kostylin rode away and left his comrade; Zhilin refuses to do the same to him.", "Կոստիլինը փախել ու լքել էր ընկերոջը, իսկ Ժիլինը նույնը չի անում նրա հետ։", "Костылин ускакал и бросил товарища, а Жилин так с ним не поступает."),
      ),
      q(
        t("Why does Dina help Zhilin in Tolstoy's 'The Prisoner of the Caucasus'?", "Ինչո՞ւ է Դինան օգնում Ժիլինին Տոլստոյի «Կովկասի գերին» պատմվածքում։", "Почему Дина помогает Жилину в «Кавказском пленнике» Толстого?"),
        [t("Her father ordered it", "Հայրն է հրամայել", "Так приказал отец"), t("She hopes for a part of the ransom", "Հույս ունի փրկագնից բաժին ստանալ", "Надеется на часть выкупа"), t("She wants to go to Russia with him", "Ուզում է նրա հետ գնալ Ռուսաստան", "Хочет уехать с ним в Россию"), t("He was kind to her, and she sees a person in him, not an enemy", "Նա բարի է եղել իր հետ, և աղջիկը նրա մեջ մարդ է տեսնում, ոչ թե թշնամի", "Он был к ней добр, и она видит в нём человека, а не врага")],
        3,
        t("Their friendship began with a clay doll and proved stronger than the war.", "Նրանց ընկերությունն սկսվել էր կավե տիկնիկից և պատերազմից ուժեղ դուրս եկավ։", "Их дружба началась с глиняной куклы и оказалась сильнее войны."),
      ),
      order(
        t("Put the events of 'The Prisoner of the Caucasus' in order.", "Դասավորի՛ր «Կովկասի գերին» պատմվածքի դեպքերը հերթականությամբ։", "Расставь события «Кавказского пленника» по порядку."),
        [t("Kostylin gallops away to the fort", "Կոստիլինը սլանում է դեպի ամրոցը", "Костылин скачет к крепости"), t("Zhilin makes a clay doll", "Ժիլինը կավե տիկնիկ է պատրաստում", "Жилин лепит глиняную куклу"), t("The first escape fails", "Առաջին փախուստը ձախողվում է", "Первый побег не удаётся"), t("Dina lowers a pole into the pit", "Դինան ձող է իջեցնում հորը", "Дина спускает в яму шест"), t("The Cossacks save Zhilin", "Կազակները փրկում են Ժիլինին", "Казаки спасают Жилина")],
      ),
    ],
    25,
  ),
  lesson(
    "rikki-tikki-tavi",
    ["Rikki-Tikki-Tavi — Rudyard Kipling", "Ռիկի-Տիկի-Տավի — Ռադյարդ Քիփլինգ", "Рикки-Тикки-Тави — Редьярд Киплинг"],
    {
      en: ["Follow the plan of a small hero against a strong enemy", "Notice how the author builds suspense", "Tell courage from boasting"],
      hy: ["Հետևել, թե ինչպես է փոքրիկ հերոսը կռվում ուժեղ թշնամու դեմ", "Նկատել, թե ինչպես է հեղինակը լարվածություն ստեղծում", "Տարբերել քաջությունը պարծենկոտությունից"],
      ru: ["Проследить, как маленький герой борется с сильным врагом", "Заметить, как автор создаёт напряжение", "Отличить храбрость от хвастовства"],
    },
    {
      en: `Rudyard Kipling (1865–1936) was an English writer born in Bombay, India. This story is from "The Jungle Book" (1894). It is retold here for this app and abridged.

## The story

Rikki-tikki-tavi was a mongoose. He was rather like a little cat in his fur and tail, but quite like a weasel in his head and habits. When he was angry, his tail stood up like a bottle brush, and his war cry, as he ran through the long grass, was "Rikk-tikk-tikki-tikki-tchk!"

One summer a flood washed him out of his burrow. He came to himself in the hot sun, on a garden path, and heard a small boy say: "Here's a dead mongoose. Let's have a funeral."

"No," said his mother. "Perhaps he isn't really dead."

They dried him, warmed him by the fire, and gave him some meat. The family had just moved into that house in India: a father, a mother and a boy called Teddy. A mongoose is eaten up from nose to tail with curiosity, and Rikki-tikki spent the whole day exploring the house. At night he slept on Teddy's pillow.

In the morning he went out into the garden. In a thorn bush the tailorbird Darzee and his wife were crying: one of their babies had fallen out of the nest yesterday, and Nag had eaten it.

"Who is Nag?" asked Rikki-tikki.

From the thick grass came a low hiss, and out of it rose the head and spread hood of Nag, the big black cobra, five feet long.

"I am Nag," he said. "Look, and be afraid!"

For a minute Rikki-tikki was afraid. But a mongoose cannot stay frightened for long, and he knew that a grown mongoose's business in life was to fight snakes and eat them.

"Behind you! Look behind you!" sang Darzee. Rikki-tikki jumped high into the air, and just under him flashed the head of Nagaina, Nag's wicked wife. She had crept up while he was talking.

That night, when the house was asleep, Rikki-tikki went for a walk round the dark rooms and heard the faintest scratching in the world. It came from the bathroom drain.

"When there are no people in the house," Nagaina was whispering, "the mongoose will have to go, and the garden will be ours again. Remember our eggs in the melon bed. Go in and bite the big man first."

Nag coiled himself round the large water jar and fell asleep, waiting for morning. Rikki-tikki stood still for an hour. Then he moved, muscle by muscle, towards the jar. "It must be the head," he thought, "and once I am there, I must not let go." He jumped. He was beaten against the floor, against the walls, against the tin bath, but he held on with his teeth. Suddenly there was a clap of thunder behind him: Teddy's father had woken up and fired his gun at the snake.

"It's the mongoose again," the man said. "The little fellow has saved our lives."

Darzee sang a song of triumph at the top of his voice, but Rikki-tikki was angry. "Stop singing! There is still Nagaina. Where are her eggs?"

Darzee's wife was more sensible than her husband. She fluttered in front of Nagaina and cried as if her wing were broken, and led the snake away. Meanwhile Rikki-tikki found the eggs, twenty-five of them, and began to bite them one after another. Only one was left when Darzee's wife screamed: "Nagaina has gone to the veranda! Quick! She means killing!"

At the breakfast table Teddy and his parents sat like stone. Nagaina was coiled on the mat, close to Teddy's bare leg.

"If you move, I strike," she hissed.

"Turn round, Nagaina," said Rikki-tikki. "Look at your last egg. I have it here."

The big snake spun round, forgetting everything for the sake of the egg. Teddy's father caught the boy by the shoulder and pulled him across the table to safety. Nagaina seized the egg in her mouth and flew down the path like an arrow, with Rikki-tikki behind her. She plunged into her hole, and he went down after her, and very few mongooses, however wise and old, care to follow a cobra into its hole.

"It is all over with him," sang Darzee mournfully.

But the grass moved again, and Rikki-tikki, covered with dirt, crawled out, licking his whiskers. "It is all over," he said. "The widow will never come out again." And he curled up in the grass and slept, for he had done a hard day's work.

After that he had a right to be proud of himself, but he did not grow too proud. He kept that garden as a mongoose should keep it, with tooth and jump and spring and bite, till never a cobra dared show its head inside the walls.

## Words to know

- **mongoose** — a small, quick animal that hunts snakes
- **burrow** — a hole where an animal lives
- **hood** — here: the wide skin a cobra spreads behind its head
- **triumph** — a great victory and the joy of it

## Think about it

1. Darzee sings, his wife acts. What does Kipling want to say by this?
2. When is Rikki-tikki most in danger? How do you feel it from the way it is told?`,
      hy: `Անգլիացի գրող Ռադյարդ Քիփլինգը (1865–1936) ծնվել է Հնդկաստանում՝ Բոմբեյում։ Այս պատմվածքը «Ջունգլիների գրքից» է (1894)։ Այստեղ այն վերապատմված է այս հավելվածի համար և կրճատված։

## Պատմվածքը

Ռիկի-տիկի-տավին մանգուստ էր։ Մորթով ու պոչով փոքրիկ կատվի էր նման, իսկ գլխով ու սովորություններով՝ աքիսի։ Երբ բարկանում էր, պոչը շիշ մաքրելու խոզանակի պես ցցվում էր, իսկ բարձր խոտերի մեջ վազելիս նրա ռազմական կոչն էր՝ «Ռի՛կկ-տիկկ-տիկի-տիկի-չկ»։

Ամառային մի հեղեղ նրան դուրս տարավ իր բնից։ Ուշքի եկավ այգու արահետին, կիզիչ արևի տակ, և լսեց մի տղայի ձայն.

— Սատկած մանգո՛ւստ է։ Արի՛ թաղենք։

— Չէ,— ասաց մայրը,— գուցե դեռ կենդանի է։

Նրան չորացրին, տաքացրին կրակի մոտ, մի կտոր միս տվեցին։ Ընտանիքը նոր էր տեղափոխվել Հնդկաստանի այդ տունը՝ հայրը, մայրը և Թեդի անունով տղան։ Մանգուստը քթից մինչև պոչը հետաքրքրասիրություն է, և Ռիկի-տիկին ամբողջ օրը տունն էր ուսումնասիրում։ Գիշերը քնեց Թեդիի բարձին։

Առավոտյան դուրս եկավ այգի։ Փշոտ թփի մեջ լաց էին լինում դերձակ թռչուն Դարզին ու կինը. նրանց ձագերից մեկը երեկ ընկել էր բնից, և Նագը կերել էր նրան։

— Ո՞վ է Նագը,— հարցրեց Ռիկի-տիկին։

Խիտ խոտերից ցածր ֆշշոց լսվեց, և բարձրացավ Նագի՝ հսկա սև կոբրայի գլուխը՝ լայն բացված կնգուղով։

— Նագը ես եմ,— ասաց նա։— Նայի՛ր ու վախեցի՛ր։

Մի պահ Ռիկի-տիկին վախեցավ։ Բայց մանգուստը երկար վախենալ չի կարող, և նա գիտեր, որ մեծ մանգուստի գործը օձերի դեմ կռվելն է։

— Հետևո՛ւմդ, հետևիդ նայի՛ր,— երգեց Դարզին։

Ռիկի-տիկին բարձր թռավ, և ուղիղ նրա տակով սլացավ Նագայնայի՝ Նագի չար կնոջ գլուխը։ Նա գողեգող մոտեցել էր, մինչ մանգուստը խոսում էր։

Գիշերը, երբ տունը քնած էր, Ռիկի-տիկին շրջում էր մութ սենյակներով և հանկարծ լսեց աշխարհի ամենաթույլ խշրտոցը։ Ձայնը գալիս էր լոգարանի ջրահոսից։

— Երբ տանը մարդ չլինի,— շշնջում էր Նագայնան,— մանգուստն էլ կգնա, և այգին նորից մերը կլինի։ Հիշի՛ր սեխի մարգում դրված մեր ձվերը։ Մտի՛ր և առաջինը մեծ մարդուն կծիր։

Նագը փաթաթվեց ջրի մեծ կժի շուրջը և քնեց՝ սպասելով առավոտին։ Ռիկի-տիկին մի ամբողջ ժամ անշարժ կանգնեց։ Հետո մկան առ մկան սկսեց մոտենալ կժին։ «Պետք է գլխից բռնեմ,— մտածում էր,— և բռնելուց հետո բաց չթողնեմ»։ Ու ցատկեց։ Նրան խփում էին հատակին, պատերին, թիթեղյա լոգարանին, բայց նա ատամները բաց չէր թողնում։ Հանկարծ թիկունքում որոտի նման մի բան ճայթեց. Թեդիի հայրն արթնացել և հրացանով կրակել էր օձին։

— Էլի մանգուստն է,— ասաց մարդը։— Փոքրիկը մեր կյանքը փրկեց։

Դարզին ամբողջ ձայնով հաղթանակի երգ էր երգում, իսկ Ռիկի-տիկին բարկացավ.

— Հերի՛ք երգես։ Դեռ Նագայնան կա։ Որտե՞ղ են նրա ձվերը։

Դարզիի կինն ամուսնուց խելացի էր։ Նա թպրտաց Նագայնայի առջև, իբր թևը կոտրված է, և օձին հեռու տարավ։ Այդ ընթացքում Ռիկի-տիկին գտավ ձվերը՝ քսանհինգ հատ, և սկսեց մեկը մյուսի հետևից կրծոտել։ Միայն մեկն էր մնացել, երբ թռչունը ճչաց.

— Նագայնան պատշգամբում է։ Շո՛ւտ, նա սպանել է ուզում։

Նախաճաշի սեղանի շուրջը Թեդին ու ծնողները քարացել էին։ Նագայնան կծկվել էր խսիրին՝ Թեդիի բոբիկ ոտքի կողքին։

— Եթե շարժվեք, կխայթեմ,— ֆշշացնում էր նա։

— Շո՛ւռ արի, Նագայնա՛,— ասաց Ռիկի-տիկին։— Նայի՛ր վերջին ձվիդ, ինձ մոտ է։

Հսկա օձը կտրուկ շրջվեց՝ ձվի համար ամեն ինչ մոռանալով։ Հայրը բռնեց Թեդիի ուսից և սեղանի վրայով քաշեց մի կողմ։ Նագայնան ձուն առավ բերանը և նետի պես սլացավ արահետով, Ռիկի-տիկին՝ հետևից։ Օձը մտավ իր բույնը, և մանգուստը սուզվեց նրա հետևից, իսկ դա քիչ մանգուստներ կհամարձակվեին անել, որքան էլ ծեր ու իմաստուն լինեին։

— Վերջացա՜վ, կորավ մեր Ռիկի-տիկին,— ողբում էր Դարզին։

Բայց խոտերը նորից շարժվեցին, և Ռիկի-տիկին, ամբողջը փոշոտ, դուրս սողաց՝ բեղերը լիզելով։

— Ամեն ինչ վերջացավ,— ասաց նա։— Այրին այլևս դուրս չի գա։

Կծկվեց խոտերի մեջ ու քնեց, որովհետև ծանր օր էր ունեցել։

Դրանից հետո նա իրավունք ուներ հպարտանալու, բայց չմեծամտացավ։ Այգին պահում էր այնպես, ինչպես վայել է մանգուստին, և ոչ մի կոբրա այլևս չհամարձակվեց գլուխը ցույց տալ պատերից ներս։

## Բառարան

- **մանգուստ** — օձ որսացող փոքր, արագաշարժ կենդանի
- **կնգուղ** — այստեղ՝ կոբրայի գլխի հետևում լայնացող մաշկը
- **խսիր** — ծղոտից կամ եղեգից գործված փռոց
- **մեծամտանալ** — իրեն ուրիշներից բարձր համարել

## Մտածի՛ր

1. Դարզին երգում է, իսկ կինը գործում է։ Ի՞նչ է ուզում դրանով ասել Քիփլինգը։
2. Ո՞ր պահին է Ռիկի-տիկին ամենամեծ վտանգի մեջ։ Պատմելու ձևն ինչպե՞ս է դա զգացնել տալիս։`,
      ru: `Английский писатель Редьярд Киплинг (1865–1936) родился в Индии, в Бомбее. Этот рассказ вошёл в «Книгу джунглей» (1894). Здесь он дан в пересказе для этого приложения и сокращён.

## Рассказ

Рикки-Тикки-Тави был мангуст. Мехом и хвостом он походил на маленькую кошку, а головой и повадками — на ласку. Когда он сердился, хвост у него вставал ёршиком, а боевой клич его, когда он мчался в высокой траве, был: «Рикк-тикк-тикки-тикки-чк!»

Однажды летом ливень выгнал его из норы и унёс потоком. Очнулся он под жарким солнцем на садовой дорожке и услышал голос мальчика:

— Мёртвый мангуст! Давайте устроим похороны!

— Нет, — сказала мать, — может быть, он ещё жив.

Его обсушили, согрели у огня, дали кусочек мяса. Семья только что переехала в этот дом в Индии: отец, мать и мальчик Тедди. Мангуст от носа до хвоста — сплошное любопытство, и Рикки-Тикки целый день обследовал дом. А ночью уснул у Тедди на подушке.

Утром он вышел в сад. В колючем кусте плакали птичка-портной Дарзи и его жена: вчера один из птенцов выпал из гнезда, и его съел Наг.

— Кто такой Наг? — спросил Рикки-Тикки.

В густой траве послышалось тихое шипение, и поднялась голова с раздутым капюшоном: Наг, огромная чёрная кобра.

— Наг — это я, — сказал он. — Гляди и бойся!

На минуту Рикки-Тикки испугался. Но мангуст не умеет бояться долго, к тому же он знал: дело взрослого мангуста — сражаться со змеями.

— Сзади! Оглянись! — пропел Дарзи.

Рикки-Тикки высоко подпрыгнул, и прямо под ним мелькнула голова Нагайны, злой жены Нага. Она подкралась, пока он разговаривал.

Ночью, когда дом уснул, Рикки-Тикки обходил тёмные комнаты и услышал самый слабый шорох на свете. Он доносился из водостока в ванной.

— Когда в доме не станет людей, — шептала Нагайна, — уйдёт и мангуст, и сад снова будет наш. Помни о наших яйцах на дынной грядке. Вползи и первым укуси большого человека.

Наг обвился вокруг большого кувшина с водой и уснул до утра. Целый час Рикки-Тикки стоял не шевелясь. Потом, мускул за мускулом, двинулся к кувшину. «Надо хватать за голову, — думал он, — и уж тогда не разжимать зубов». И прыгнул. Его колотило об пол, о стены, о жестяную ванну, но зубов он не разжал. Вдруг позади грянул гром: отец Тедди проснулся и выстрелил в змею из ружья.

— Опять мангуст, — сказал он. — Этот малыш спас нам жизнь.

Дарзи во всё горло распевал победную песню, а Рикки-Тикки рассердился:

— Хватит петь! Осталась ещё Нагайна. Где её яйца?

Жена Дарзи была умнее мужа. Она запорхала перед Нагайной, будто у неё перебито крыло, и увела змею подальше. А Рикки-Тикки отыскал яйца, все двадцать пять, и стал разгрызать их одно за другим. Оставалось последнее, когда птичка закричала:

— Нагайна на веранде! Скорее, она хочет убить!

За накрытым к завтраку столом Тедди и его родители сидели как каменные. Нагайна свернулась на циновке у самой босой ноги Тедди.

— Шевельнётесь — ужалю, — шипела она.

— Обернись, Нагайна, — сказал Рикки-Тикки. — Посмотри на своё последнее яйцо. Оно у меня.

Большая змея резко повернулась, забыв обо всём ради яйца. Отец схватил Тедди за плечо и перетащил через стол. Нагайна взяла яйцо в пасть и стрелой понеслась по дорожке, а Рикки-Тикки за ней. Она скользнула в нору, и он нырнул следом, а на это решится редкий мангуст, даже старый и мудрый.

— Всё кончено, погиб наш Рикки-Тикки, — печально запел Дарзи.

Но трава опять шевельнулась, и Рикки-Тикки, весь в пыли, выбрался наружу, облизывая усы.

— Кончено, — сказал он. — Вдова больше не выйдет.

Он свернулся в траве и уснул, потому что день выдался тяжёлый.

После этого он имел право гордиться собой, но не зазнался. Он стерёг сад так, как и должен стеречь мангуст, — и ни одна кобра больше не смела показать голову за оградой.

## Слова

- **мангуст** — маленький быстрый зверёк, который охотится на змей
- **капюшон** — здесь: кожа, которую кобра раздувает за головой
- **циновка** — плетёный коврик из соломы или тростника
- **зазнаться** — начать считать себя лучше других

## Подумай

1. Дарзи поёт, а его жена действует. Что хочет сказать этим Киплинг?
2. В какую минуту Рикки-Тикки в самой большой опасности? Как это чувствуется по рассказу?`,
    },
    [
      q(
        t("In Kipling's 'Rikki-Tikki-Tavi', why do the cobras want to kill the people in the house?", "Քիփլինգի «Ռիկի-Տիկի-Տավի» պատմվածքում ինչո՞ւ են կոբրաներն ուզում սպանել տան մարդկանց։", "Почему в рассказе Киплинга «Рикки-Тикки-Тави» кобры хотят убить людей в доме?"),
        [t("The people have stolen their eggs", "Մարդիկ գողացել են նրանց ձվերը", "Люди украли их яйца"), t("They want to live in the bathroom", "Ուզում են լոգարանում ապրել", "Хотят жить в ванной"), t("If the house is empty, the mongoose will leave and the garden will be theirs", "Եթե տունը դատարկվի, մանգուստը կգնա, և այգին իրենցը կլինի", "Если дом опустеет, мангуст уйдёт и сад достанется им"), t("Teddy threw a stone at Nag", "Թեդին քար է նետել Նագի վրա", "Тедди бросил камнем в Нага")],
        2,
        t("Nagaina whispers this plan at the bathroom drain: without people there will be no mongoose.", "Նագայնան այս ծրագիրը շշնջում է լոգարանի ջրահոսի մոտ. առանց մարդկանց մանգուստ էլ չի լինի։", "Этот план Нагайна шепчет у водостока: не будет людей — не будет и мангуста."),
      ),
      q(
        t("In 'Rikki-Tikki-Tavi', how does Rikki save Teddy at the breakfast table?", "Ինչպե՞ս է Ռիկին փրկում Թեդիին նախաճաշի սեղանի մոտ «Ռիկի-Տիկի-Տավի» պատմվածքում։", "Как Рикки спасает Тедди за завтраком в рассказе «Рикки-Тикки-Тави»?"),
        [t("He makes Nagaina turn away by speaking of her last egg", "Նագայնային ստիպում է շրջվել՝ խոսելով նրա վերջին ձվի մասին", "Заставляет Нагайну отвернуться, напомнив о последнем яйце"), t("He bites the snake's tail", "Կծում է օձի պոչը", "Кусает змею за хвост"), t("He calls the neighbours", "Կանչում է հարևաններին", "Зовёт соседей")],
        0,
        t("He wins by thinking: the mother snake forgets everything for the sake of the egg.", "Նա խելքով է հաղթում. մայր օձը ձվի համար մոռանում է ամեն ինչ։", "Он побеждает умом: ради яйца змея-мать забывает обо всём."),
      ),
      q(
        t("What is the difference between Darzee and his wife in Kipling's 'Rikki-Tikki-Tavi'?", "Ինչո՞վ են տարբերվում Դարզին ու նրա կինը Քիփլինգի «Ռիկի-Տիկի-Տավի» պատմվածքում։", "Чем отличаются Дарзи и его жена в рассказе Киплинга «Рикки-Тикки-Тави»?"),
        [t("He is brave and she is a coward", "Նա քաջ է, կինը՝ վախկոտ", "Он храбр, а она труслива"), t("He celebrates too early, while she acts", "Նա շուտ է տոնում հաղթանակը, իսկ կինը գործում է", "Он рано празднует, а она действует"), t("He helps the snakes, she helps Rikki", "Նա օգնում է օձերին, կինը՝ Ռիկիին", "Он помогает змеям, а она — Рикки"), t("There is no difference", "Ոչնչով չեն տարբերվում", "Ничем не отличаются")],
        1,
        t("While Darzee sings, his wife risks her life to lead Nagaina away from the eggs.", "Մինչ Դարզին երգում է, կինը կյանքը վտանգելով Նագայնային հեռացնում է ձվերից։", "Пока Дарзи поёт, его жена, рискуя жизнью, уводит Нагайну от яиц."),
      ),
      match(
        t("Match the characters of 'Rikki-Tikki-Tavi' with who they are.", "«Ռիկի-Տիկի-Տավի» պատմվածքի հերոսներին միացրո՛ւ իրենց բնութագրին։", "Соедини героев «Рикки-Тикки-Тави» с тем, кто они."),
        [[t("Rikki-tikki", "Ռիկի-տիկի", "Рикки-Тикки"), t("mongoose", "մանգուստ", "мангуст")], [t("Nag", "Նագ", "Наг"), t("cobra", "կոբրա", "кобра")], [t("Darzee", "Դարզի", "Дарзи"), t("tailorbird", "դերձակ թռչուն", "птичка-портной")], [t("Teddy", "Թեդի", "Тедди"), t("boy", "տղա", "мальчик")]],
      ),
    ],
    25,
  ),
  lesson(
    "my-friend-neso",
    ["My Friend Neso — Hovhannes Tumanyan", "Իմ ընկեր Նեսոն — Հովհաննես Թումանյան", "Мой товарищ Несо — Ованес Туманян"],
    {
      en: ["See how poverty slowly separates two friends", "Understand the narrator's shame and sorrow", "Discuss what a chance to study can change"],
      hy: ["Տեսնել, թե ինչպես է աղքատությունը քիչ-քիչ բաժանում ընկերներին", "Հասկանալ պատմողի ամոթն ու ցավը", "Քննարկել, թե ինչ կարող է փոխել սովորելու հնարավորությունը"],
      ru: ["Увидеть, как бедность понемногу разлучает друзей", "Понять стыд и боль рассказчика", "Обсудить, что может изменить возможность учиться"],
    },
    {
      en: `Hovhannes Tumanyan (1869–1923) grew up in a mountain village in Lori, and in this story he looks back at such a childhood. It is retold in translation for this app and slightly shortened.

## The story

**I.** We were a group of children, all friends, all from one village.

There was no school, there were no lessons. We were completely free, and we played, oh, how we played! And how we loved one another. When we were hungry, we ran home, snatched a piece of bread from the trough and a piece of cheese from the jar, and hurried back. In the evenings we gathered to laugh and to tell tales.

One of us was called Neso. He knew so many tales, so many, that there was no end to them. On moonlit summer nights we sat in a circle on the logs by our door and gazed in delight at Neso's face, which grew beautiful with excitement. He told us about fairies, about the Emerald Bird, about the worlds of light and darkness.

"Neso, dear Neso, now tell the one about the Blind King! Now the one about the parrot!"

**II.** Then it happened that a school was opened in our village. They sent me there, and some twenty or thirty children more. The fee was three roubles a year for each child, and those whose parents could not pay stayed outside. Most of my playmates stayed outside, and Neso with them.

It was the first time that we had been separated, and it was the school and the teacher that separated us. For the first time we understood that some of us were well off and some were poor. I can still hear Neso crying, rolling on the ground by their door and shouting that he wanted to go to school too. And I can still hear his father's voice: "I haven't got it, I haven't! Where should I take it from? If I had three roubles, I would buy grain, so that you could eat!"

Neso and the others used to come and watch us from the school doorstep, but the teacher drove them away. He did not let them play with us in the breaks either: strangers, he said, had no right to mix with the pupils. So they went and sat under the school wall and waited for our lessons to end. But during that first year I made new friends, and by the end of it Neso and the others no longer came to wait for me.

**III.** Two years later my father took me to school in the small town of our district. That was quite another world: white houses with red roofs, clean, well-dressed people, a large school with several teachers. They dressed me as a town pupil too, and so, transformed, I came home for the holidays.

Neso and my old friends had been circling round our house since morning. I went out to them. They were not as free with me as before. First of all they looked at my clothes. Neso made a joke about my short school blouse: "He looks like a magpie with its tail pulled out." The others laughed. I was hurt, but said nothing. Then Neso ran his hand over the cloth, and the others did the same, and they wondered at how soft it was. That day, for the first time, I noticed their clothes too, and saw how dirty and torn they were. And our whole village seemed to me poor and dirty.

**IV.** Later my father took me to a big city. When I came back from there, my old playmates, big lads by now, greeted me as all the villagers did, and stood at a distance like the rest. Only once Neso asked: "Do you remember how we used to tell tales at night on the logs by your door?"

"How could I forget? It is one of the best memories of my childhood," I said.

Neso seemed glad, but he remained far away, like a stranger.

When it was time to go back, we hired his father's horse for me, and Neso had to walk with it. I rode, and he followed on foot, in rags, with his heels showing through his shoes. I could not bear it. I said that I preferred walking, and got off, and then we either walked together or rode in turn. Neso was pleased, but I saw that he put it down not to my friendship but to my foolishness.

We stopped to eat. I gave him my pocket knife to cut a watermelon, and when we set off, the knife was gone. Neso insisted that he had given it back. I knew that he had not, and later others saw it in his hands. I went on with a heavy heart. It was not the knife I was losing, but something far more precious, and Neso did not understand it.

**V.** Neso is poor, Neso is ignorant, Neso is worn down by the bitter life of the village. If he had been taught, if he had been safe from want, he would have been a good man, perhaps much better than I am.

That is how I think now, and I try to excuse him and to love him as I did then. But another picture always rises before my eyes. I had finished my studies and was a grown man when I came to our village once more. On the square people were shouting, and in the middle, tied with a rope to a post, his head hanging, stood Neso.

They told me that he had stolen something. I stepped in, and they let him go. But in my mind he still stands there in the burning sun, bound, with his head down. And beside him, just as clear, is the other one: little Neso, sitting on the logs on a moonlit night and telling tales, pure and trusting Neso, the friend of my childhood.

## Words to know

- **fee** — money paid for lessons or a service
- **ignorant** — not having had the chance to learn
- **in rags** — in old, torn clothes
- **to excuse** — to find reasons to forgive

## Think about it

1. What is the "something far more precious" that the narrator loses together with the knife?
2. Who is to blame for what became of Neso? Is there only one answer?`,
      hy: `Հովհաննես Թումանյանը (1869–1923) մեծացել է Լոռու լեռնային գյուղում, և այս պատմվածքում հետ է նայում այդպիսի մանկությանը։ Այստեղ այն վերապատմված է այսօրվա լեզվով՝ այս հավելվածի համար, և մի փոքր կրճատված։

## Պատմվածքը

**I.** Մի խումբ ընկեր երեխաներ էինք, բոլորս՝ նույն գյուղից։

Ո՛չ դպրոց կար, ո՛չ դաս. լրիվ ազատ էինք ու խաղում էինք, ինչքա՜ն էինք խաղում։ Եվ ինչքա՜ն էինք իրար սիրում։ Երբ սովածանում էինք, վազում էինք տուն, մի կտոր հաց վերցնում տաշտից, մի կտոր պանիր՝ կարասից, ու շտապում իրար մոտ։ Իսկ երեկոները հավաքվում էինք, ծիծաղում, հեքիաթ պատմում։

Մի ընկեր ունեինք՝ Նեսո անունով։ Այնքա՜ն հեքիաթ գիտեր, այնքա՜ն, որ ծայր չուներ։ Ամառվա լուսնյակ գիշերներին շրջան կազմած նստում էինք մեր դռան գերաններին ու հիացած նայում Նեսոյի՝ ոգևորությունից գեղեցկացած դեմքին։ Իսկ նա պատմում էր փերիներից, Զմրուխտ ղուշից, լույս ու մութ աշխարհներից։

— Նեսո՛ ջան, հիմա էլ Կույր թագավորի հեքիաթը պատմի՛ր, հիմա էլ Թութակինը։

**II.** Պատահեց այնպես, որ մեր գյուղում դպրոց բացեցին։ Ինձ էլ տվեցին, ինձ հետ՝ քսան-երեսուն երեխա։ Ամեն մեկի համար տարեկան երեք ռուբլի էր պետք, և ում ծնողները չէին կարող վճարել, դուրսը մնաց։ Դուրսը մնացին իմ խաղընկերներից շատերը, նրանց հետ՝ և Նեսոն։

Առաջին անգամն էր, որ մեզ իրարից բաժանում էին, և բաժանողը դպրոցն էր ու ուսուցիչը։ Առաջին անգամ հասկացանք, որ մեկս ունևոր է, մյուսս՝ աղքատ։ Մինչև այսօր ականջիս մեջ է Նեսոյի լացը, երբ իրենց դռան առաջ թավալվում էր ու գոռում, թե ինքն էլ է ուզում դպրոց գնալ։ Եվ մինչև այսօր ականջիս մեջ է նրա հոր ձայնը. «Չկա՛, չկա՛, որտեղի՞ց տամ։ Երեք մանեթ ունենամ՝ հացի կտամ, որ ուտեք»։

Նեսոն ու մյուսները գալիս, դպրոցի շեմից մեզ էին նայում, բայց ուսուցիչը քշում էր նրանց։ Դասամիջոցին էլ չէր թողնում, որ մեզ հետ խաղան. ասում էր՝ օտար երեխաներն իրավունք չունեն աշակերտների խաղին խառնվելու։ Եվ նրանք նստում էին դպրոցի պատի տակ, սպասում, մինչև մեր դասերը վերջանային։ Բայց այդ առաջին տարում ես նոր ընկերներ գտա, իսկ Նեսոն ու մյուսները տարեվերջին այլևս չէին գալիս ինձ սպասելու։

**III.** Երկու տարի հետո հայրս ինձ տարավ մեր կողմերի գյուղաքաղաքի դպրոցը։ Բոլորովին ուրիշ աշխարհ էր. սպիտակ տներ՝ կարմիր տանիքներով, մաքուր հագնված մարդիկ, մեծ դպրոց՝ մի քանի ուսուցիչով։ Ինձ էլ քաղաքի աշակերտի շորեր հագցրին, և այդպես, կերպարանափոխված, արձակուրդին եկա մեր գյուղը։

Նեսոն ու հին ընկերներս առավոտից պտտվում էին մեր տան շուրջը։ Մոտեցա։ Առաջվա պես համարձակ չէին ինձ հետ։ Ամենից առաջ շորերիս նայեցին։ Նեսոն իմ կարճ բլուզի մասին մի կատակ արեց. «Ոնց որ պոչատ կաչաղակ լինի»։ Մյուսները ծիծաղեցին։ Վիրավորվեցի, բայց բան չասացի։ Հետո Նեսոն ձեռքը քսեց շորերիս, մյուսներն էլ՝ նրա հետևից, ու զարմացան, թե ինչ փափուկ են։ Այդ օրն առաջին անգամ ես էլ նրանց շորերին ուշադրություն դարձրի ու նկատեցի, թե որքան կեղտոտ են ու պատռված։ Եվ մեր ամբողջ գյուղն ինձ աղքատ ու կեղտոտ թվաց։

**IV.** Հետո հայրս ինձ մեծ քաղաք տարավ։ Երբ այնտեղից վերադարձա, իմ խաղընկերները, որ արդեն մեծ տղաներ էին, բարևեցին մյուս գյուղացիների նման և նրանց պես էլ հեռու կանգնեցին։ Միայն մի անգամ Նեսոն հարցրեց.

— Հիշո՞ւմ ես, որ գիշերները ձեր դռան գերանների վրա հեքիաթ էինք ասում։

— Ինչպե՞ս կմոռանամ։ Մանկությանս ամենալավ հիշողություններից մեկն է։

Նեսոն կարծես ուրախացավ, բայց էլի մնաց օտար ու հեռու։

Քաղաք վերադառնալիս նրա հոր ձին վարձեցինք ինձ համար, և Նեսոն ձիու հետ ոտքով պիտի գար։ Ես ձիու վրա, իսկ նա՝ ցնցոտիներով, տրեխներից դուրս պրծած կրունկներով, հետևիցս։ Շատ ծանր եկավ ինձ։ Ասացի, թե ոտքով գնալն ավելի եմ սիրում, իջա, և այնուհետև կա՛մ միասին էինք քայլում, կա՛մ հերթով էինք հեծնում։ Նեսոն ուրախացավ, բայց նկատեցի, որ արածս վերագրում է ոչ թե ընկերությանս, այլ հիմարությանս։

Հաց ուտելու կանգ առանք։ Գրպանիս դանակը տվեցի, որ ձմերուկը կտրի, իսկ ճանապարհ ընկնելիս դանակը չկար։ Նեսոն պնդում էր, թե ետ է տվել։ Գիտեի, որ չի տվել. հետո ուրիշներն էլ էին տեսել նրա ձեռքին։ Ծանր սրտով շարունակեցի ճանապարհը։ Ես ոչ թե դանակս էի կորցնում, այլ մի ուրիշ, շատ ավելի թանկ բան, և Նեսոն դա չէր հասկանում։

**V.** Նեսոն աղքատ է, Նեսոն ուսում չի առել, Նեսոն լցված է գյուղական կյանքի դառնություններով։ Եթե նա էլ սովորեր, եթե ապահով լիներ, լավ մարդ կլիներ, գուցե ինձնից էլ շատ ավելի լավը։

Այսպես եմ մտածում հիմա և աշխատում եմ արդարացնել նրան ու նորից սիրել այնպես, ինչպես այն ժամանակ։ Բայց իսկույն աչքիս առաջ մի ուրիշ պատկեր է գալիս։ Արդեն ուսումս ավարտած մարդ էի, երբ մի անգամ էլ եկա մեր գյուղը։ Հրապարակում ժողովուրդն աղմկում էր, իսկ մեջտեղում, սյունից պարանով կապված, գլխահակ կանգնած էր Նեսոն։

Ասացին, թե գողություն է արել։ Միջամտեցի, բաց թողեցին։ Բայց իմ մտքում նա դեռ կանգնած է կիզիչ արևի տակ՝ կապված ու գլխահակ։ Իսկ նրա կողքին, նույնքան պարզ, մյուսն է՝ լուսնյակ գիշերին գերանների վրա նստած հեքիաթ պատմող փոքրիկ Նեսոն, մաքուր ու միամիտ Նեսոն, իմ մանկության ընկեր Նեսոն։

## Բառարան

- **գերան** — հաստ, կտրված ծառաբուն
- **ունևոր** — հարուստ, ապահով
- **ցնցոտի** — հին, պատառոտված շոր
- **վերագրել** — մի բանի պատճառը համարել

## Մտածի՛ր

1. Ո՞րն է այն «շատ ավելի թանկ բանը», որ պատմողը կորցնում է դանակի հետ։
2. Ո՞վ է մեղավոր, որ Նեսոյի կյանքն այսպես դասավորվեց։ Միայն մե՞կ պատասխան կա։`,
      ru: `Ованес Туманян (1869–1923) вырос в горном селе в Лори, и в этом рассказе он оглядывается на такое детство. Здесь рассказ дан в переводе-пересказе для этого приложения и немного сокращён.

## Рассказ

**I.** Было нас несколько ребятишек-товарищей, все из одного села.

Ни школы, ни уроков — полная свобода, и мы играли, ах, как мы играли! И как любили друг друга! Проголодаемся — сбегаем домой, схватим кусок хлеба из корыта, кусок сыра из караса — и скорее обратно. А вечерами собирались, смеялись, рассказывали сказки.

Был у нас товарищ по имени Несо. Столько он знал сказок, столько, что конца им не было! Лунными летними ночами мы садились в кружок на брёвнах у наших дверей и зачарованно смотрели на лицо Несо, похорошевшее от воодушевления. А он рассказывал о пери, об Изумрудной птице, о мире света и мире тьмы.

— Несо, милый Несо, расскажи теперь про Слепого царя! А теперь про попугая!

**II.** Случилось так, что в нашем селе открыли школу. Отдали туда меня и ещё человек двадцать-тридцать. За каждого надо было платить три рубля в год, и те, чьи родители не могли заплатить, остались за дверью. Осталась и большая часть моих товарищей по играм, а с ними и Несо.

Впервые нас отделяли друг от друга, и отделяли школа и учитель. Впервые мы поняли, что один из нас зажиточный, а другой бедный. До сих пор у меня в ушах плач Несо: он катался по земле у своего порога и кричал, что тоже хочет в школу. И до сих пор слышу я голос его отца: «Нету, нету! Откуда я возьму? Были бы у меня три рубля, я бы хлеба купил, чтобы вы поели!»

Несо и другие приходили и смотрели на нас с порога школы, но учитель их прогонял. И на переменах не позволял им играть с нами: посторонние, говорил он, не имеют права мешаться в игры учеников. Тогда они садились под школьной стеной и ждали, когда кончатся наши уроки. Но за этот первый год я сдружился с новыми товарищами, а Несо и остальные к концу года уже не приходили меня ждать.

**III.** Через два года отец отвёз меня учиться в городок нашего края. Это был совсем другой мир: белые дома с красными крышами, нарядные, чистые люди, большая школа, где не один учитель, а несколько. Меня тоже одели как городского ученика, и таким, преображённым, я приехал домой на каникулы.

Несо и старые мои друзья с утра кружили около нашего дома. Я вышел к ним. Прежней смелости со мной у них уже не было. Первым делом они посмотрели на мою одежду. Несо даже пошутил о моей короткой блузе: «Точь-в-точь бесхвостая сорока». Все засмеялись. Я обиделся, но промолчал. Потом Несо провёл рукой по ткани, за ним остальные, и все удивлялись, какая она мягкая. В тот день и я впервые обратил внимание на их одежду и увидел, какая она грязная и рваная. И всё наше село показалось мне бедным и грязным.

**IV.** Потом отец увёз меня в большой город. Когда я вернулся оттуда, прежние друзья, уже взрослые парни, поздоровались со мной, как все сельчане, и, как все, остались стоять поодаль. Только раз Несо спросил:

— Помнишь, как мы ночью на брёвнах у вашей двери сказки сказывали?

— Как же не помнить! Это одно из лучших воспоминаний моего детства.

Несо как будто обрадовался, но всё равно остался чужим и далёким.

Когда пришло время возвращаться, мы наняли для меня лошадь его отца, а Несо должен был идти при ней пешком. Я верхом, а он позади, в лохмотьях, и пятки торчат из дырявых трехов. Мне стало очень тяжело. Я сказал, что больше люблю ходить пешком, и слез, и дальше мы то шли вместе, то ехали по очереди. Несо был доволен, но я заметил, что он приписал это не дружбе моей, а глупости.

Остановились поесть. Я дал ему свой карманный нож, чтобы разрезать арбуз, а когда тронулись в путь, ножа не оказалось. Несо уверял, что вернул его. Я знал, что не вернул, да и другие потом видели нож у него в руках. С тяжёлым сердцем поехал я дальше. Я терял не нож, а что-то другое, куда более дорогое, и Несо этого не понимал.

**V.** Несо беден, Несо не учён, Несо измучен горькой деревенской жизнью. Если бы и он учился, если бы не знал нужды, он стал бы хорошим человеком, может быть, гораздо лучше меня.

Так думаю я теперь и стараюсь оправдать его и снова полюбить, как любил тогда. Но сразу встаёт передо мной другая картина. Я уже окончил учение, был взрослым человеком, когда ещё раз приехал в наше село. На площади шумел народ, а посередине, крепко привязанный верёвкой к столбу, стоял, опустив голову, Несо.

Мне сказали, что он украл. Я вступился, и его отпустили. Но в моих мыслях он всё ещё стоит под палящим солнцем, связанный, с опущенной головой. А рядом, так же ясно, другой: маленький Несо, который лунной ночью сидит на брёвнах и рассказывает сказки, чистый, доверчивый Несо, друг моего детства.

## Слова

- **карас** — большой глиняный сосуд
- **зажиточный** — живущий в достатке
- **трехи** — старинная крестьянская обувь из сыромятной кожи
- **оправдать** — найти причины, чтобы не винить

## Подумай

1. Что это — «куда более дорогое», что рассказчик теряет вместе с ножом?
2. Кто виноват в том, как сложилась жизнь Несо? Есть ли здесь только один ответ?`,
    },
    [
      q(
        t("In Tumanyan's 'My Friend Neso', why does Neso not go to school?", "Թումանյանի «Իմ ընկեր Նեսոն» պատմվածքում ինչո՞ւ Նեսոն դպրոց չի գնում։", "Почему Несо в рассказе Туманяна «Мой товарищ Несо» не ходит в школу?"),
        [t("His family cannot pay the yearly fee", "Ընտանիքը չի կարող տարեկան վարձը վճարել", "Семья не может заплатить за год учёбы"), t("He does not like to study", "Սովորել չի սիրում", "Он не любит учиться"), t("He already knows everything taught there", "Արդեն գիտի այն ամենը, ինչ սովորեցնում են", "Он уже знает всё, чему там учат"), t("The school is only for older boys", "Դպրոցը միայն մեծ տղաների համար է", "Школа только для старших мальчиков")],
        0,
        t("Neso weeps because he wants to study, but his father has no three roubles even for bread.", "Նեսոն լալիս է, որ ուզում է սովորել, բայց հայրը հացի համար էլ երեք ռուբլի չունի։", "Несо плачет, что хочет учиться, но у отца нет трёх рублей даже на хлеб."),
      ),
      q(
        t("In 'My Friend Neso', what hurts the narrator most when the pocket knife disappears?", "Ի՞նչն է ամենից շատ ցավեցնում պատմողին, երբ «Իմ ընկեր Նեսոն» պատմվածքում կորչում է գրպանի դանակը։", "Что больнее всего рассказчику, когда в «Моём товарище Несо» пропадает карманный нож?"),
        [t("The knife was very expensive", "Դանակը շատ թանկ էր", "Нож стоил очень дорого"), t("He cannot cut the watermelon", "Չի կարող ձմերուկը կտրել", "Нечем разрезать арбуз"), t("He is losing his trust in a childhood friend", "Կորցնում է վստահությունը մանկության ընկերոջ հանդեպ", "Он теряет доверие к другу детства"), t("His father will punish him", "Հայրը կպատժի իրեն", "Его накажет отец")],
        2,
        t("He says that he is losing not the knife but something far more precious.", "Նա ասում է, որ կորցնում է ոչ թե դանակը, այլ շատ ավելի թանկ մի բան։", "Он говорит, что теряет не нож, а нечто куда более дорогое."),
      ),
      q(
        t("What thought does the narrator of 'My Friend Neso' come to as a grown man?", "Ի՞նչ մտքի է հանգում «Իմ ընկեր Նեսոն» պատմվածքի պատմողը, երբ մեծանում է։", "К какой мысли приходит повзрослевший рассказчик в «Моём товарище Несо»?"),
        [t("Neso was bad from birth", "Նեսոն ի ծնե վատն էր", "Несо был плохим от рождения"), t("With schooling and a secure life Neso could have become a better man than himself", "Եթե Նեսոն սովորեր և ապահով լիներ, կարող էր իրենից էլ լավը դառնալ", "Если бы Несо учился и не знал нужды, он мог бы стать лучше его самого"), t("Village children should not tell tales", "Գյուղի երեխաները չպետք է հեքիաթ պատմեն", "Деревенским детям не нужно рассказывать сказки")],
        1,
        t("He sees the cause in poverty and lost chances, not in Neso's heart.", "Պատճառը նա տեսնում է աղքատության և կորցրած հնարավորությունների, ոչ թե Նեսոյի սրտի մեջ։", "Причину он видит в бедности и упущенных возможностях, а не в сердце Несо."),
      ),
      order(
        t("Put the moments of 'My Friend Neso' in order.", "Դասավորի՛ր «Իմ ընկեր Նեսոն» պատմվածքի պահերը հերթականությամբ։", "Расставь моменты рассказа «Мой товарищ Несо» по порядку."),
        [t("Tales on the logs by moonlight", "Հեքիաթներ գերանների վրա՝ լուսնի տակ", "Сказки на брёвнах при луне"), t("Neso waits under the school wall", "Նեսոն սպասում է դպրոցի պատի տակ", "Несо ждёт под школьной стеной"), t("The joke about the magpie", "Կաչաղակի մասին կատակը", "Шутка про сороку"), t("The lost knife", "Կորած դանակը", "Пропавший нож"), t("Neso tied to a post", "Սյունից կապված Նեսոն", "Несо, привязанный к столбу")],
      ),
    ],
    25,
  ),
];
