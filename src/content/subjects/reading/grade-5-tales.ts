import { lesson, order, q, t, type LessonSeed } from "../../types";

export const tales: LessonSeed[] = [
  lesson(
    "master-and-servant",
    ["The Master and the Servant — Hovhannes Tumanyan", "Տերն ու ծառան — Հովհաննես Թումանյան", "Хозяин и работник — Ованес Туманян"],
    {
      en: ["Follow how one condition drives a whole tale", "See how the younger brother turns the master's own rule against him", "Explain the proverb at the end"],
      hy: ["Հետևել, թե ինչպես է մեկ պայմանը շարժում ամբողջ հեքիաթը", "Տեսնել, թե ինչպես է փոքր եղբայրը տիրոջ կանոնը շրջում հենց նրա դեմ", "Բացատրել վերջում հնչող առածը"],
      ru: ["Проследить, как одно условие движет всей сказкой", "Увидеть, как младший брат оборачивает правило хозяина против него самого", "Объяснить пословицу в конце"],
    },
    {
      en: `Hovhannes Tumanyan (1869–1923) was born in the village of Dsegh, in Lori, and wrote down many Armenian folk tales in a lively voice of his own. This is one of them, retold for this app and slightly shortened.

## The tale

Once there were two brothers, and both were poor. They thought and thought how to keep their home, and decided: the younger would stay, and the elder would hire himself out to a rich man and send his wages back.

The rich man agreed to take him until the cuckoo called in spring. But he set a condition nobody had ever heard of.

"If you get angry before that day," he said, "you pay me a thousand roubles. If I get angry, I pay you."

"Where would I find a thousand roubles?"

"Never mind. Then you will work for me ten years for nothing."

The young man was frightened, but then he thought: let them do what they like, I simply won't get angry. And he agreed.

Early next morning the master sent him to mow the field. "Go, mow while it is light, and come home when it is dark."

The servant mowed all day and came back in the evening, worn out.

"Why are you here?" asked the master.

"The sun has set."

"Ah, no! I told you to mow while it is light. The sun has set, but look, its brother the moon has risen. Does it shine so badly?"

"How can that be?" said the servant in surprise.

"What, are you angry already?"

"No, no, I'm not angry. I only said I was tired…" And off he went to mow again.

He mowed until the moon went down. But no sooner had the moon gone than the sun came up. The servant fell down in the field without strength.

"A curse on your field, and your bread, and your wages!" he cried in despair.

"Are you angry?" said the master, who was already standing over him. "A bargain is a bargain."

The servant could neither pay a thousand roubles nor serve such a man for ten years. He signed a paper for the debt and went home, bitter and with empty hands.

"Don't grieve," said the younger brother when he had heard it all. "You stay here. Now I will go."

He came to the same rich man, and the rich man named the same condition: a thousand roubles or ten years.

"That is too little," said the young man. "Make it two thousand, or twenty years."

The master was delighted, and they shook hands on it.

Morning came. The sun was high, and the servant was still asleep.

"Get up, boy, it's nearly noon!"

"What, are you angry?" asked the servant, raising his head.

"No, no! I'm only saying that we should go and mow."

"Oh, in that case, fine. What's the hurry?"

He began to put on his shoes. The master went out, came in, went out again, and he was still putting on his shoes.

"Hurry up, lad!"

"You aren't angry, are you?"

"Who, me? I only wanted to say that we are late."

When they reached the field, it was time for dinner. After dinner the servant said that working people need a rest, put his head in the grass and slept until evening.

"Wake up! It's dark! Everybody has mowed, and our field is standing!" shouted the master. "May the man who sent you here break his neck!"

"Surely you aren't angry?"

"No… I meant that it's time to go home."

At home a guest was waiting. The master told the servant to kill a sheep.

"Which one?"

"Whichever comes your way."

Soon people ran to the master: "Your servant has killed the whole flock!"

"What have you done, you godless man? You have ruined me!"

"You said, 'whichever comes your way'. They all came my way," the servant answered calmly. "But I think you are angry…"

"No, I'm not. I'm only sorry for my sheep."

The master racked his brains: how to get rid of him? Winter had only just begun, and spring was far away. At last he led his wife into the forest, sat her in a tree and told her to call like a cuckoo. Then he invited the servant to go hunting.

"Cuckoo! Cuckoo!" came from the tree.

"Congratulations!" said the master. "The cuckoo has called. Your time is up."

The young man understood the trick.

"Who ever heard a cuckoo call in the middle of winter? I must shoot this one and see what sort of bird it is." And he aimed his gun at the tree.

"Don't shoot, for God's sake!" screamed the master, throwing himself in front of him. "A black day it was when I met you!"

"Are you angry, by any chance?"

"Yes, brother, yes! Enough! I'll pay, only leave me in peace. I made the condition, and I must suffer for it. Now I understand the old saying: what a man does, he does to himself."

So the rich man grew wiser. The younger brother tore up his brother's paper, took a thousand roubles more and went home.

## Words to know

- **condition** — something both sides must keep if the agreement is to work
- **wages** — money paid for work
- **flock** — a group of sheep
- **in despair** — with no hope left

## Think about it

1. The elder brother was honest and hard-working. Why did he lose?
2. Was everything the younger brother did fair? Where would you draw the line?`,
      hy: `Հովհաննես Թումանյանը (1869–1923) ծնվել է Լոռու Դսեղ գյուղում։ Նա հայ ժողովրդական շատ հեքիաթներ է մշակել իր աշխույժ, կենդանի լեզվով։ Սա դրանցից մեկն է՝ վերապատմված այս հավելվածի համար և մի փոքր կրճատված։

## Հեքիաթը

Լինում են, չեն լինում՝ երկու աղքատ եղբայր են լինում։ Մտածում են՝ ինչ անեն, ոնց անեն, որ իրենց տունը պահեն։ Որոշում են. փոքրը մնա տանը, մեծը գնա մի հարուստի ծառա մտնի և աշխատավարձն ուղարկի տուն։

Հարուստը համաձայնում է նրան պահել մինչև գարնան կկվի կանչը։ Բայց մի չլսված պայման է դնում։

— Եթե մինչև այդ օրը բարկանաս,— ասում է,— դու ինձ հազար ռուբլի տուգանք կտաս, եթե ես բարկանամ՝ ես քեզ կտամ։

— Ես հազար ռուբլի որտեղի՞ց գտնեմ։

— Ոչինչ, փոխարենը տասը տարի ձրի կծառայես։

Տղան սկզբում վախենում է, հետո մտածում. «Ինչ ուզում են՝ թող անեն, ես ուղղակի չեմ բարկանա, վերջացավ գնաց»։ Եվ համաձայնում է։

Մյուս օրը վաղ առավոտյան տերը նրան ուղարկում է արտը հնձելու։

— Գնա՛, քանի լույս է՝ հնձի՛ր, մութն ընկնի՝ կգաս։

Ծառան ամբողջ օրը հնձում է և երեկոյան հոգնած տուն գալիս։

— Այդ ինչո՞ւ եկար,— հարցնում է տերը։

— Դե, արևը մայր մտավ։

— Չէ՛, այդպես չի լինի։ Ես քեզ ասել եմ՝ քանի լույս է, պիտի հնձես։ Արևը մայր մտավ, բայց տե՛ս, նրա եղբայր լուսինը դուրս եկավ։ Սա ի՞նչ պակաս է լույս տալիս։

— Այդ ինչպե՞ս կլինի…— զարմանում է ծառան։

— Հը՞, արդեն բարկանո՞ւմ ես։

— Չէ՛, չեմ բարկանում, միայն ասում էի՝ հոգնած եմ…— կմկմում է վախեցած ծառան ու նորից գնում հնձելու։

Հնձում է, մինչև լուսինն էլ է մայր մտնում։ Բայց լուսինը մայր է մտնում թե չէ, արևն է դուրս գալիս։ Ծառան ուժասպառ ընկնում է արտի մեջ։

— Անիծվի՛ քո արտն էլ, քո հացն էլ, քո տված վարձն էլ,— գոռում է հուսահատված։

— Հը՞, բարկանո՞ւմ ես,— գլխավերևում կանգնած ասում է տերը։— Պայմանը պայման է։

Ո՛չ հազար ռուբլի կար, որ տար, ո՛չ էլ այդպիսի մարդու տասը տարի ծառայել կլիներ։ Ծառան պարտքի թուղթ է ստորագրում և դառնացած, դատարկ ձեռքով վերադառնում տուն։

— Բան չկա, մի՛ տխրիր,— ասում է փոքր եղբայրը, երբ ամեն ինչ լսում է։— Դու տանը մնա, հիմա էլ ես գնամ։

Գնում է նույն հարուստի մոտ, և հարուստը նույն պայմանն է դնում՝ հազար ռուբլի կամ տասը տարի։

— Չէ՛, դա քիչ է,— ասում է տղան։— Թող լինի երկու հազար կամ քսան տարի։

— Լա՛վ,— ուրախանում է հարուստը։

Առավոտ է լինում։ Արևը վաղուց բարձրացել է, իսկ այս ծառան դեռ քնած է։

— Ա՛յ տղա, դե վե՛ր կաց, օրը ճաշ դարձավ։

— Հը՞, բարկանո՞ւմ ես,— գլուխը բարձրացնում է ծառան։

— Չէ՛, չեմ բարկանում, միայն ասում եմ՝ պետք է գնանք արտը հնձելու։

— Հա՛, եթե այդ ես ասում, ոչինչ, կգնանք։ Ի՞նչ ես շտապում։

Սկսում է տրեխները հագնել։ Տերը դուրս է գնում, ներս է գալիս, սա դեռ տրեխներն է հագնում։

— Դե շո՛ւտ արա, է՜։

— Հո չե՞ս բարկանում։

— Ո՞վ է բարկանում, ես միայն ուզում էի ասել՝ ուշանում ենք։

Մինչև արտ են հասնում, ճաշի ժամ է դառնում։ Ճաշից հետո ծառան ասում է, թե աշխատավոր մարդուն հանգիստ է պետք, գլուխը դնում է խոտերի մեջ ու քնում մինչև երեկո։

— Վե՛ր կաց, մթնեց։ Ուրիշները հնձեցին, մեր արտը մնաց։ Վիզը կոտրվի քեզ այստեղ ուղարկողի,— գոռում է տերը։

— Հը՞, չլինի՞ թե բարկանում ես։

— Չէ՛… ուզում էի ասել՝ տուն գնալու ժամանակն է։

Տուն են գալիս, տեսնում՝ հյուր է եկել։ Տերը ծառային ուղարկում է ոչխար մորթելու։

— Ո՞րը։

— Որը պատահի։

Քիչ անց լուր են բերում. «Հասի՛ր, քո ծառան ամբողջ հոտդ կոտորեց»։

— Այս ի՞նչ ես արել, ա՛յ անաստված, տունս քանդեցիր։

— Դու ասացիր՝ որը պատահի։ Բոլորն էլ պատահեցին,— հանգիստ պատասխանում է ծառան։— Բայց կարծեմ դու բարկանում ես…

— Չէ՛, չեմ բարկանում, միայն ոչխարներս եմ ափսոսում։

Մտածում է հարուստը՝ ինչպես ազատվի այս ծառայից։ Դեռ նոր է ձմեռը մտել, ո՞ւր է գարունը, ո՞ւր է կկուն։ Վերջը հնար է գտնում. կնոջը տանում է անտառ, հանում ծառի վրա և պատվիրում, որ կկվի պես կանչի։ Հետո ծառային հրավիրում է որսի։

— Կուկո՛ւ, կուկո՛ւ,— լսվում է ծառից։

— Աչքդ լո՛ւյս,— ասում է տերը,— կկուն կանչեց, ժամկետդ լրացավ։

Տղան գլխի է ընկնում։

— Ո՞վ է լսել, որ ձմռան կեսին կկուն կանչի։ Ես այս կկվին պետք է սպանեմ, տեսնեմ՝ ինչ թռչուն է,— ասում է ու հրացանն ուղղում ծառին։

— Վա՜յ, չկրակե՛ս, Աստծու սիրուն,— առաջն է ընկնում տերը։— Սև լինի այն օրը, որ քեզ հանդիպեցի։

— Հը՞, չլինի՞ թե բարկանում ես։

— Հա՛, եղբա՛յր, հա՛, բավական է։ Տուգանքը կտամ, միայն թե քեզնից ազատվեմ։ Իմ դրած պայմանն է, ես էլ պիտի տուժեմ։ Հիմա նոր եմ հասկանում հին խոսքը՝ «Մարդ ինչ անի, իրեն կանի»։

Այսպես հարուստը խելոքանում է, իսկ փոքր եղբայրը պատռում է մեծ եղբոր պարտքի թուղթը, հազար ռուբլի էլ վերցնում ու վերադառնում տուն։

## Բառարան

- **պայման** — այն, ինչ երկու կողմն էլ պարտավոր են պահել
- **տուգանք** — պատժի համար վճարվող գումար
- **հոտ** — միասին արածող ոչխարների խումբ
- **տրեխ** — կաշվից կարված հին գյուղական ոտնաման

## Մտածի՛ր

1. Մեծ եղբայրն ազնիվ էր ու աշխատասեր։ Ինչո՞ւ նա պարտվեց։
2. Փոքր եղբոր բոլոր արարքներն արդա՞ր էին։ Որտե՞ղ կդնեիր սահմանը։`,
      ru: `Ованес Туманян (1869–1923) родился в селе Дсех, в Лори, и обработал множество армянских народных сказок, сохранив живой голос рассказчика. Это одна из них — в пересказе для этого приложения, немного сокращённая.

## Сказка

Жили-были два брата, и оба бедные. Думали они, думали, как прокормить дом, и решили: младший останется, а старший пойдёт в работники к богачу и будет присылать жалованье.

Богач согласился держать его до весны, пока не закукует кукушка. Но поставил неслыханное условие.

— Если до того дня рассердишься ты, — говорит, — заплатишь мне тысячу рублей. Если рассержусь я — заплачу тебе.

— Откуда же мне взять тысячу рублей?

— Не беда. Тогда десять лет будешь служить мне даром.

Парень сначала испугался, а потом подумал: пусть делают что хотят, я просто не стану сердиться, и всё. И согласился.

Рано утром хозяин послал его косить.

— Ступай, коси, пока светло, а стемнеет — вернёшься.

Работник косил весь день и вечером, усталый, пришёл домой.

— Ты почему пришёл? — спрашивает хозяин.

— Так ведь солнце село.

— Э, нет! Я сказал: коси, пока светло. Солнце село, но погляди, взошла его сестра луна. Чем она хуже светит?

— Как же так? — удивился работник.

— Что, уже сердишься?

— Нет-нет, не сержусь, я только говорю, что устал… — пробормотал он и снова пошёл косить.

Косил, пока не зашла луна. Но не успела она зайти, как взошло солнце. Работник без сил упал посреди поля.

— Пропади оно пропадом, твоё поле, и хлеб твой, и твоё жалованье! — закричал он в отчаянии.

— Ага, сердишься? — Хозяин уже стоял над ним. — Уговор есть уговор.

Ни тысячи рублей у бедняги не было, ни сил служить такому человеку десять лет. Подписал он долговую расписку и вернулся домой с горечью и с пустыми руками.

— Ничего, не горюй, — сказал младший брат, выслушав его. — Ты побудь дома, теперь пойду я.

Пришёл он к тому же богачу, и тот назвал то же условие: тысяча рублей или десять лет.

— Мало, — говорит парень. — Пусть будет две тысячи или двадцать лет.

— Хорошо! — обрадовался богач, и ударили по рукам.

Настало утро. Солнце уже высоко, а работник всё спит.

— Эй, парень, вставай, скоро полдень!

— Что, сердишься? — поднял голову работник.

— Нет-нет! Я только говорю, что пора косить.

— А, ну тогда ладно, пойдём. Куда спешить?

Стал он обуваться. Хозяин выйдет, войдёт, снова выйдет, а тот всё обувается.

— Да поскорее же!

— Уж не сердишься ли ты?

— Кто, я? Я только хотел сказать, что мы опаздываем.

Пока дошли до поля, пришло время обедать. После обеда работник сказал, что рабочему человеку нужен отдых, сунул голову в траву и проспал до вечера.

— Вставай, стемнело! Все скосили, одно наше поле стоит! Чтоб тому шею свернуть, кто тебя прислал! — закричал хозяин.

— Неужто сердишься?

— Нет… Я хотел сказать, что пора домой.

Дома ждал гость. Хозяин велел работнику зарезать овцу.

— Какую?

— Какая попадётся.

Вскоре прибегают к богачу: «Скорее, твой работник перерезал всё стадо!»

— Что ты наделал, безбожник? Ты меня разорил!

— Ты сказал: какая попадётся. А попались все, — спокойно ответил работник. — Но ты, кажется, сердишься…

— Нет, не сержусь, только овец жалко.

Стал богач думать, как от него избавиться. Зима едва началась, до весны и кукушки далеко. И придумал: отвёл жену в лес, посадил на дерево и велел куковать. А сам позвал работника на охоту.

— Ку-ку! Ку-ку! — послышалось с дерева.

— Поздравляю, — говорит хозяин, — кукушка прокуковала, срок твой вышел.

Парень понял хитрость.

— Где это слыхано, чтобы кукушка куковала среди зимы? Подстрелю-ка её да погляжу, что за птица. — И навёл ружьё на дерево.

— Не стреляй, ради Бога! — бросился к нему хозяин. — Чёрный был день, когда я тебя встретил!

— Уж не сердишься ли ты?

— Да, брат, да! Хватит! Заплачу, только избавь меня от себя. Я сам поставил условие, сам и поплачусь. Теперь-то я понял старые слова: что человек делает, то делает себе.

Так богач поумнел, а младший брат порвал расписку старшего, взял ещё тысячу рублей и вернулся домой.

## Слова

- **условие** — то, что обязаны соблюдать обе стороны договора
- **жалованье** — плата за работу
- **расписка** — бумага, в которой человек признаёт свой долг
- **отчаяние** — чувство, когда не осталось надежды

## Подумай

1. Старший брат был честным и трудолюбивым. Почему он проиграл?
2. Всё ли, что делал младший брат, было справедливо? Где бы ты провёл границу?`,
    },
    [
      q(
        t("In Tumanyan's 'The Master and the Servant', why does the master tell the first servant to mow by moonlight?", "Թումանյանի «Տերն ու ծառան» հեքիաթում ինչո՞ւ է տերը առաջին ծառային ստիպում հնձել լուսնի լույսով։", "Почему в сказке Туманяна «Хозяин и работник» хозяин заставляет первого работника косить при луне?"),
        [t("The harvest is about to be ruined by rain", "Բերքը շուտով անձրևից կփչանա", "Урожай вот-вот погубит дождь"), t("He wants to help him earn more", "Ուզում է, որ նա ավելի շատ վաստակի", "Хочет, чтобы тот больше заработал"), t("He wants to drive him to anger and win the bargain", "Ուզում է նրան բարկացնել և շահել պայմանը", "Хочет вывести его из себя и выиграть уговор"), t("He cannot tell the moon from the sun", "Լուսինն արևից չի տարբերում", "Не отличает луну от солнца")],
        2,
        t("The master earns from other people's anger, so he makes the work unbearable.", "Տերը շահում է ուրիշի բարկությունից, ուստի աշխատանքն անտանելի է դարձնում։", "Хозяин наживается на чужом гневе, поэтому делает работу невыносимой."),
      ),
      q(
        t("In 'The Master and the Servant', how does the younger brother beat the master?", "«Տերն ու ծառան» հեքիաթում ինչպե՞ս է փոքր եղբայրը հաղթում տիրոջը։", "Как младший брат побеждает хозяина в сказке «Хозяин и работник»?"),
        [t("He uses the master's own condition against him", "Տիրոջ դրած պայմանն օգտագործում է հենց նրա դեմ", "Обращает условие хозяина против него самого"), t("He mows faster than anyone in the village", "Գյուղում բոլորից արագ է հնձում", "Косит быстрее всех в деревне"), t("He complains to a judge", "Բողոքում է դատավորին", "Жалуется судье")],
        0,
        t("He never breaks the rule; he only does things that make the master himself angry.", "Նա կանոնը չի խախտում, միայն այնպես է անում, որ բարկանա ինքը՝ տերը։", "Он не нарушает правила, а делает так, чтобы рассердился сам хозяин."),
      ),
      q(
        t("What does the proverb 'What a man does, he does to himself' mean for the master in Tumanyan's tale?", "Ի՞նչ է նշանակում «Մարդ ինչ անի, իրեն կանի» առածը Թումանյանի հեքիաթի տիրոջ համար։", "Что значит для хозяина из сказки Туманяна пословица «Что человек делает, то делает себе»?"),
        [t("Everybody should work alone", "Ամեն մարդ պետք է մենակ աշխատի", "Каждый должен работать один"), t("The trap he set for others caught him", "Ուրիշների համար լարած թակարդն իրեն բռնեց", "Ловушка, поставленная другим, поймала его самого"), t("It is useless to help relatives", "Հարազատներին օգնելն անօգուտ է", "Помогать родным бесполезно"), t("One must never hire servants", "Երբեք չի կարելի ծառա վարձել", "Нельзя нанимать работников")],
        1,
        t("He admits it himself: he made the condition, so he must suffer for it.", "Նա ինքն է խոստովանում. պայմանն իրենն է, ինքն էլ պիտի տուժի։", "Он сам признаёт: условие его, ему за него и платить."),
      ),
      order(
        t("Put the events of 'The Master and the Servant' in order.", "Դասավորի՛ր «Տերն ու ծառան» հեքիաթի իրադարձությունները հերթականությամբ։", "Расставь события сказки «Хозяин и работник» по порядку."),
        [t("The elder brother signs a paper for the debt", "Մեծ եղբայրը պարտքի թուղթ է ստորագրում", "Старший брат подписывает расписку"), t("The younger brother doubles the condition", "Փոքր եղբայրը կրկնապատկում է պայմանը", "Младший брат удваивает условие"), t("The servant kills the whole flock", "Ծառան ամբողջ հոտը մորթում է", "Работник режет всё стадо"), t("The master's wife calls like a cuckoo", "Տիրոջ կինը կկվի պես կանչում է", "Жена хозяина кукует на дереве"), t("The paper is torn up", "Թուղթը պատռվում է", "Расписку рвут")],
      ),
    ],
    20,
  ),
  lesson(
    "snow-queen",
    ["The Snow Queen — Hans Christian Andersen", "Ձյունե թագուհին — Հանս Քրիստիան Անդերսեն", "Снежная королева — Ханс Кристиан Андерсен"],
    {
      en: ["Understand what the splinter of the mirror does to Kai", "Trace who helps Gerda on her way and why", "Explain where Gerda's strength comes from"],
      hy: ["Հասկանալ, թե ինչ է անում հայելու բեկորը Կայի հետ", "Հետևել, թե ովքեր և ինչու են օգնում Գերդային", "Բացատրել, թե որտեղից է Գերդայի ուժը"],
      ru: ["Понять, что делает с Каем осколок зеркала", "Проследить, кто и почему помогает Герде", "Объяснить, откуда берётся сила Герды"],
    },
    {
      en: `Hans Christian Andersen (1805–1875), the great Danish storyteller, published "The Snow Queen" in 1844. The original is a long tale in seven parts; here it is retold for this app and strongly abridged.

## The tale

Once a wicked troll made a mirror. Everything good and beautiful shrank in it almost to nothing, and everything bad and ugly stood out and looked still worse. The troll's pupils carried the mirror up towards heaven, but it shook with laughter, slipped from their hands and broke into millions of pieces. Some were smaller than a grain of sand. If one flew into a person's eye, that person saw only the bad side of things. If one reached the heart, the heart turned into a lump of ice.

In a big city two poor children lived side by side under the roof. They were not brother and sister, but they loved each other as if they were. His name was Kai, hers was Gerda. In summer they sat among the roses that grew in boxes between their windows. In winter they warmed copper coins on the stove and pressed them to the frozen glass, and through the round holes two friendly eyes looked out at each other.

"Those are white bees swarming," said the old grandmother when it snowed.

"Have they got a queen too?" asked Kai.

"They have. She flies where the swarm is thickest."

One summer day, just as the clock struck five, Kai cried out: "Oh! Something stabbed my heart! And now there's something in my eye!"

Gerda looked, but could see nothing.

"I think it's gone," said Kai. But it was not gone. "Why are you crying? You look ugly when you cry. And how crooked that rose is!" And he tore off two roses and kicked the box.

From that day on he mocked the grandmother and teased Gerda. Now he liked only snowflakes, seen through a magnifying glass. "Look how perfect they are! Not one mistake. Much better than real flowers."

In winter Kai took his sledge to the square and tied it to a large white sleigh. The sleigh went round twice, then flew out through the city gates, faster and faster. Kai shouted, but nobody heard. At last it stopped, and the driver stood up. It was a tall, slender, dazzling woman, all of ice: the Snow Queen.

"Are you cold? Creep into my furs," she said, and kissed him on the forehead. Her kiss went straight to his heart. Then he no longer felt the cold, and he forgot Gerda, the grandmother and everyone at home.

Everybody said that Kai was dead. But in spring Gerda put on her new red shoes and went to look for him.

Her road was long. An old woman who knew magic kept her in a garden where it was always summer, until a rose reminded her of Kai. A crow led her to a palace, where a prince and a princess gave her warm boots and a golden carriage. Robbers seized the carriage in a dark forest, but a wild little robber girl listened to Gerda's story, wiped away her tears and gave her her own reindeer. "Run," she told him, "and take good care of her!"

The reindeer carried Gerda to the far north, to a wise Finnish woman.

"You are so clever," the reindeer begged. "Give her the strength of twelve men!"

"I cannot give her greater power than she already has," the woman answered. "Don't you see how people and animals serve her, how far she has come in the world on her bare feet? Her strength is in her heart. If she cannot reach the Snow Queen by herself, we can do nothing to help."

Kai sat in an enormous empty hall of ice, blue with cold, and did not notice it. He was laying out flat pieces of ice, as in a puzzle. The Snow Queen had promised: "If you can form the word *eternity*, you shall be your own master, and I will give you the whole world and a new pair of skates." But he could not do it.

The Queen had flown away to the warm countries, and at that moment Gerda came in.

"Kai! Dear Kai! I have found you!"

He sat stiff and cold. Then Gerda wept, and her hot tears fell on his breast, reached his heart, melted the ice and washed away the splinter. Kai looked at her and burst into tears too, so that the grain of glass rolled out of his eye.

"Gerda! Where have you been so long? And where have I been? How cold it is here, how empty!"

They were so happy that even the pieces of ice danced, and when they grew tired, they lay down and formed the very word. Now Kai was free.

Hand in hand they walked home. The clock was still ticking in the old room, the roses were blooming at the window. Only when they went through the door did they notice that they had grown up. And yet they were still children, children at heart, and it was summer, warm and blessed summer.

## Words to know

- **splinter** — a tiny sharp piece of broken glass or wood
- **swarm** — a large cloud of flying insects
- **eternity** — time without end
- **reindeer** — a deer of the far north

## Think about it

1. After the splinter hits him, Kai still sees and thinks very well. What has he lost?
2. Why does Andersen end the tale with the word "summer"?`,
      hy: `Դանիացի մեծ հեքիաթագիր Հանս Քրիստիան Անդերսենը (1805–1875) «Ձյունե թագուհին» հրատարակել է 1844 թվականին։ Բնագիրը երկար է՝ յոթ մասից. այստեղ այն վերապատմված է այս հավելվածի համար և խիստ կրճատված։

## Հեքիաթը

Մի անգամ չար տրոլը մի հայելի պատրաստեց։ Ամեն լավ ու գեղեցիկ բան նրա մեջ փոքրանում, գրեթե անհետանում էր, իսկ վատն ու տգեղն ավելի էր աչքի ընկնում։ Տրոլի աշակերտները հայելին բարձրացրին դեպի երկինք, բայց այն ծիծաղից այնպես ցնցվեց, որ սահեց նրանց ձեռքերից ու փշրվեց միլիոնավոր կտորների։ Որոշ բեկորներ ավազահատիկից էլ փոքր էին։ Եթե բեկորն ընկնում էր մարդու աչքը, նա ամեն ինչի մեջ միայն վատն էր տեսնում, իսկ եթե հասնում էր սրտին, սիրտը սառույցի կտոր էր դառնում։

Մի մեծ քաղաքում, տանիքի տակ, կողք կողքի ապրում էին երկու աղքատ երեխաներ։ Քույր ու եղբայր չէին, բայց իրար այնպես էին սիրում, ինչպես քույր ու եղբայր։ Տղայի անունը Կայ էր, աղջկանը՝ Գերդա։ Ամռանը նստում էին վարդերի մեջ, որոնք աճում էին նրանց պատուհանների միջև դրված արկղերում։ Իսկ ձմռանը վառարանի վրա պղնձե դրամներ էին տաքացնում, սեղմում սառած ապակուն, և կլոր անցքերից իրար էին նայում երկու ուրախ աչք։

— Սպիտակ մեղուներն են պարս տալիս,— ասում էր ծեր տատիկը, երբ ձյուն էր գալիս։

— Նրանք է՞լ թագուհի ունեն,— հարցնում էր Կայը։

— Ունեն։ Նա թռչում է այնտեղ, որտեղ պարսն ամենից խիտ է։

Ամառային մի օր, հենց որ ժամացույցը հինգը խփեց, Կայը ճչաց.

— Վա՜յ, սիրտս ծակեց։ Աչքս էլ մի բան ընկավ։

Գերդան նայեց, բայց ոչինչ չտեսավ։

— Կարծեմ դուրս եկավ,— ասաց Կայը։ Բայց դուրս չէր եկել։— Ինչո՞ւ ես լալիս։ Լաց լինելիս տգեղ ես դառնում։ Իսկ այս վարդն ինչքա՜ն ծուռ է։

Ու պոկեց երկու վարդ և ոտքով հարվածեց արկղին։

Այդ օրվանից նա ծաղրում էր տատիկին, ձեռ առնում Գերդային։ Հիմա նրան դուր էին գալիս միայն ձյան փաթիլները՝ խոշորացույցի տակ։

— Տե՛ս, ինչ կատարյալ են, ոչ մի սխալ չկա։ Իսկական ծաղիկներից շատ ավելի լավն են։

Ձմռանը Կայը սահնակով գնաց հրապարակ և այն կապեց մի մեծ սպիտակ սահնակի։ Սահնակը երկու պտույտ արեց, հետո դուրս սլացավ քաղաքի դարպասից՝ ավելի ու ավելի արագ։ Կայը գոռում էր, բայց ոչ ոք չէր լսում։ Վերջապես կանգ առան, և ոտքի ելավ մի բարձրահասակ, նրբակազմ, շլացուցիչ կին՝ ամբողջը սառույցից. Ձյունե թագուհին էր։

— Մրսո՞ւմ ես։ Մտի՛ր մուշտակիս տակ,— ասաց նա և համբուրեց Կայի ճակատը։

Համբույրը հասավ ուղիղ սրտին։ Եվ Կայն այլևս ցուրտ չէր զգում, մոռացավ Գերդային, տատիկին, բոլորին։

Ամենքն ասում էին, թե Կայը մահացել է։ Բայց գարնանը Գերդան հագավ իր նոր կարմիր կոշիկները և գնաց նրան փնտրելու։

Երկար էր նրա ճանապարհը։ Մի կախարդ պառավ նրան պահեց այգում, որտեղ միշտ ամառ էր, մինչև որ մի վարդ հիշեցրեց Կայի մասին։ Ագռավը նրան տարավ պալատ, որտեղ իշխանն ու իշխանուհին տաք կոշիկներ և ոսկե կառք նվիրեցին։ Մութ անտառում ավազակները խլեցին կառքը, բայց ավազակապետի անսանձ աղջիկը լսեց Գերդայի պատմությունը, սրբեց նրա արցունքները և տվեց իր սեփական հյուսիսային եղջերուն։

— Վազի՛ր,— ասաց եղջերուին,— և լա՛վ պահպանիր նրան։

Եղջերուն Գերդային հասցրեց հեռու հյուսիս՝ մի իմաստուն ֆինն կնոջ մոտ։

— Դու այնքա՜ն խելացի ես,— աղաչեց եղջերուն,— տո՛ւր նրան տասներկու տղամարդու ուժ։

— Ես չեմ կարող նրան ավելի մեծ ուժ տալ, քան ունի,— պատասխանեց կինը։— Մի՞թե չես տեսնում, թե ինչպես են նրան ծառայում մարդիկ ու կենդանիները, ինչքան ճանապարհ է նա անցել բոբիկ ոտքերով։ Նրա ուժն իր սրտի մեջ է։ Եթե ինքը չկարողանա հասնել Ձյունե թագուհուն, մենք ոչնչով չենք օգնի։

Կայը նստած էր սառցե վիթխարի, դատարկ դահլիճում, ցրտից կապտած, բայց ինքը դա չէր նկատում։ Նա հարթ սառցակտորներ էր դասավորում, ինչպես գլուխկոտրուկի մասեր։ Թագուհին խոստացել էր. «Եթե կարողանաս կազմել *հավերժություն* բառը, քո տերը դու կլինես, և ես քեզ կնվիրեմ ամբողջ աշխարհն ու մի զույգ նոր չմուշկ»։ Բայց ոչ մի կերպ չէր ստացվում։

Թագուհին թռել էր տաք երկրներ, և հենց այդ պահին ներս մտավ Գերդան։

— Կա՛յ, սիրելի՛ Կայ, գտա՜ քեզ։

Նա նստած էր անշարժ ու սառը։ Այդ ժամանակ Գերդան լաց եղավ։ Տաք արցունքներն ընկան Կայի կրծքին, հասան սրտին, հալեցրին սառույցը և լվացին տարան բեկորը։ Կայը նայեց նրան, ինքն էլ հեկեկաց, և ապակու փշուրը գլորվեց աչքից։

— Գե՛րդա, որտե՞ղ էիր այսքան ժամանակ։ Իսկ ե՞ս որտեղ էի։ Ինչքա՜ն ցուրտ է այստեղ, ինչքա՜ն դատարկ։

Նրանք այնպես ուրախացան, որ սառցակտորներն էլ պար եկան, իսկ երբ հոգնեցին, պառկեցին ու կազմեցին հենց այն բառը։ Հիմա Կայն ազատ էր։

Ձեռք ձեռքի տված՝ նրանք քայլեցին տուն։ Հին սենյակում ժամացույցն առաջվա պես տկտկում էր, պատուհանի տակ ծաղկել էին վարդերը։ Միայն դռնով անցնելիս նկատեցին, որ մեծացել են։ Եվ, այնուհանդերձ, երեխա էին, սրտով երեխա, և ամառ էր՝ տաք, օրհնյալ ամառ։

## Բառարան

- **բեկոր** — կոտրված բանի փոքր, սուր կտոր
- **պարս** — միասին թռչող մեղուների մեծ խումբ
- **հավերժություն** — վերջ չունեցող ժամանակ
- **անսանձ** — կամակոր, ոչ մեկին չենթարկվող

## Մտածի՛ր

1. Բեկորի հարվածից հետո Կայը դեռ լավ տեսնում ու մտածում է։ Իսկ ի՞նչ է կորցրել նա։
2. Ինչո՞ւ է Անդերսենը հեքիաթն ավարտում «ամառ» բառով։`,
      ru: `Великий датский сказочник Ханс Кристиан Андерсен (1805–1875) опубликовал «Снежную королеву» в 1844 году. В оригинале это длинная сказка из семи частей; здесь она дана в пересказе для этого приложения и сильно сокращена.

## Сказка

Однажды злой тролль сделал зеркало. Всё доброе и прекрасное уменьшалось в нём почти до невидимости, а всё дурное и безобразное бросалось в глаза и казалось ещё хуже. Ученики тролля понесли зеркало к небу, но оно так затряслось от хохота, что вырвалось у них из рук и разбилось на миллионы осколков. Иные были меньше песчинки. Попадал осколок человеку в глаз — и он замечал во всём только плохое. Попадал в сердце — и сердце становилось куском льда.

В большом городе, под самой крышей, жили рядом двое бедных детей. Они не были братом и сестрой, но любили друг друга как брат и сестра. Его звали Кай, её — Герда. Летом они сидели среди роз, которые росли в ящиках между их окнами. А зимой нагревали на печке медные монеты, прикладывали к замёрзшему стеклу, и в круглые дырочки глядели друг на друга два весёлых глаза.

— Это роятся белые пчёлки, — говорила старая бабушка, когда шёл снег.

— А у них тоже есть королева? — спрашивал Кай.

— Есть. Она летает там, где рой всего гуще.

Однажды летом, как только часы пробили пять, Кай вскрикнул:

— Ой! Меня кольнуло в сердце! И в глаз что-то попало!

Герда посмотрела, но ничего не увидела.

— Кажется, выскочило, — сказал Кай. Но нет, не выскочило. — Чего ты плачешь? Ты некрасивая, когда плачешь. А роза-то какая кривая!

И он сорвал две розы и толкнул ящик ногой.

С того дня он передразнивал бабушку и дразнил Герду. Теперь ему нравились одни снежинки под увеличительным стеклом.

— Смотри, какие безупречные! Ни одной ошибки. Куда лучше настоящих цветов.

Зимой Кай пришёл на площадь с санками и привязал их к большим белым саням. Сани сделали два круга и вылетели за городские ворота — быстрее, быстрее. Кай кричал, но никто не слышал. Наконец сани остановились, и из них поднялась высокая, стройная, ослепительная женщина, вся изо льда. Это была Снежная королева.

— Замёрз? Полезай ко мне в шубу, — сказала она и поцеловала его в лоб.

Поцелуй дошёл до самого сердца. И Кай перестал чувствовать холод, забыл и Герду, и бабушку, и всех домашних.

Все говорили, что Кай умер. Но весной Герда надела свои новые красные башмачки и отправилась его искать.

Долгой была её дорога. Старушка-волшебница держала её в саду, где всегда стояло лето, пока роза не напомнила ей о Кае. Ворон привёл её во дворец, и принц с принцессой подарили ей тёплые сапожки и золотую карету. В тёмном лесу карету захватили разбойники, но дикая маленькая разбойница выслушала Герду, вытерла ей слёзы и отдала собственного северного оленя.

— Беги, — сказала она оленю, — да смотри береги её!

Олень принёс Герду на дальний север, к мудрой финке.

— Ты такая умная, — просил олень, — дай ей силу двенадцати богатырей!

— Сильнее, чем она есть, я сделать её не могу, — ответила финка. — Разве ты не видишь, как служат ей и люди, и звери, сколько прошла она по свету босиком? Её сила — в её сердце. Если сама она не доберётся до Снежной королевы, мы ей ничем не поможем.

Кай сидел в огромном пустом ледяном зале, посинел от холода и не замечал этого. Он складывал плоские льдинки, как головоломку. Королева обещала: «Сложи слово *вечность*, и ты будешь сам себе господин, а я подарю тебе весь свет и пару новых коньков». Но у него не получалось.

Королева улетела в тёплые края, и тут вошла Герда.

— Кай! Милый Кай! Наконец я тебя нашла!

Он сидел неподвижный и холодный. Тогда Герда заплакала. Горячие слёзы упали ему на грудь, проникли в сердце, растопили лёд и смыли осколок. Кай взглянул на неё, тоже разрыдался, и стёклышко выкатилось из глаза.

— Герда! Где же ты была так долго? А я сам где был? Как тут холодно, как пусто!

Они так обрадовались, что даже льдинки пустились в пляс, а когда устали, улеглись и сложились в то самое слово. Теперь Кай был свободен.

Рука об руку пошли они домой. В старой комнате по-прежнему тикали часы, под окном цвели розы. И только проходя в дверь, они заметили, что стали взрослыми. А всё-таки они остались детьми, детьми в душе, и стояло лето, тёплое, благодатное лето.

## Слова

- **осколок** — маленький острый кусочек разбитого
- **рой** — большая летящая стая пчёл
- **вечность** — время, у которого нет конца
- **безупречный** — без единой ошибки

## Подумай

1. После удара осколка Кай по-прежнему хорошо видит и соображает. Что же он потерял?
2. Почему Андерсен заканчивает сказку словом «лето»?`,
    },
    [
      q(
        t("In Andersen's 'The Snow Queen', what changes in Kai when the splinters hit him?", "Ի՞նչ է փոխվում Կայի մեջ, երբ նրան հասնում են հայելու բեկորները Անդերսենի «Ձյունե թագուհին» հեքիաթում։", "Что меняется в Кае, когда в него попадают осколки зеркала в «Снежной королеве» Андерсена?"),
        [t("He becomes blind", "Կուրանում է", "Он слепнет"), t("He notices only faults and stops feeling love", "Միայն թերություններն է նկատում և դադարում է սեր զգալ", "Он замечает одни недостатки и перестаёт любить"), t("He becomes afraid of the cold", "Սկսում է ցրտից վախենալ", "Он начинает бояться холода"), t("He forgets how to count", "Մոռանում է հաշվելը", "Он разучивается считать")],
        1,
        t("One splinter spoils what he sees, the other turns his heart to ice.", "Մի բեկորը փչացնում է նրա հայացքը, մյուսը սիրտը սառույց է դարձնում։", "Один осколок портит его взгляд, другой превращает сердце в лёд."),
      ),
      q(
        t("Why does the wise woman in 'The Snow Queen' refuse to give Gerda extra strength?", "Ինչո՞ւ է «Ձյունե թագուհին» հեքիաթի իմաստուն կինը հրաժարվում Գերդային ուժ տալուց։", "Почему мудрая финка в «Снежной королеве» не даёт Герде волшебной силы?"),
        [t("She is afraid of the Snow Queen", "Վախենում է Ձյունե թագուհուց", "Боится Снежной королевы"), t("Gerda could not pay for it", "Գերդան վճարելու փող չունի", "Герде нечем заплатить"), t("She wants Gerda to go back home", "Ուզում է, որ Գերդան տուն վերադառնա", "Хочет, чтобы Герда вернулась домой"), t("Gerda already has the greatest strength: her loving heart", "Գերդան արդեն ունի ամենամեծ ուժը՝ իր սիրող սիրտը", "У Герды уже есть самая большая сила — любящее сердце")],
        3,
        t("People and animals help Gerda because of her kindness and faithfulness, and no magic is stronger.", "Մարդիկ ու կենդանիները Գերդային օգնում են նրա բարության ու հավատարմության համար, և ոչ մի կախարդանք դրանից ուժեղ չէ։", "Люди и звери помогают Герде за её доброту и верность, и никакое волшебство не сильнее."),
      ),
      q(
        t("In 'The Snow Queen', what finally frees Kai?", "Վերջապես ի՞նչն է ազատում Կային «Ձյունե թագուհին» հեքիաթում։", "Что наконец освобождает Кая в «Снежной королеве»?"),
        [t("Gerda's warm tears", "Գերդայի տաք արցունքները", "Горячие слёзы Герды"), t("A new pair of skates", "Մի զույգ նոր չմուշկը", "Пара новых коньков"), t("The robber girl's knife", "Ավազակի աղջկա դանակը", "Нож маленькой разбойницы")],
        0,
        t("The tears melt the ice in his heart and wash the splinter away.", "Արցունքները հալեցնում են սրտի սառույցը և լվանում տանում բեկորը։", "Слёзы растапливают лёд в сердце и смывают осколок."),
      ),
      order(
        t("Put Gerda's helpers in 'The Snow Queen' in the order she meets them.", "Գերդայի հանդիպածներին դասավորի՛ր այն հերթականությամբ, որով նրանք հայտնվում են «Ձյունե թագուհին» հեքիաթում։", "Расставь тех, кого Герда встречает в «Снежной королеве», по порядку."),
        [t("The old woman with the summer garden", "Ամառային այգու պառավը", "Старушка с летним садом"), t("The prince and the princess", "Իշխանն ու իշխանուհին", "Принц и принцесса"), t("The robber girl", "Ավազակի աղջիկը", "Маленькая разбойница"), t("The wise Finnish woman", "Իմաստուն ֆինն կինը", "Мудрая финка")],
      ),
    ],
    25,
  ),
  lesson(
    "anahit",
    ["Anahit — Ghazaros Aghayan", "Անահիտ — Ղազարոս Աղայան", "Анаит — Газарос Агаян"],
    {
      en: ["Explain why Anahit asks a prince to learn a craft", "Notice how small details at the start save lives at the end", "Describe Anahit through her actions"],
      hy: ["Բացատրել, թե ինչու է Անահիտն արքայազնից արհեստ պահանջում", "Նկատել, թե ինչպես են սկզբի մանրամասները վերջում կյանքեր փրկում", "Բնութագրել Անահիտին նրա արարքներով"],
      ru: ["Объяснить, почему Анаит требует от царевича знать ремесло", "Заметить, как подробности из начала спасают жизни в конце", "Описать Анаит по её поступкам"],
    },
    {
      en: `Ghazaros Aghayan (1840–1911) was an Armenian writer and teacher; his school primer taught generations of children to read. "Anahit" is his best-known literary tale. It is long, so here it is retold for this app and strongly abridged.

## The tale

King Vache had an only son, Vachagan. The young man did not care for feasts. He put on simple clothes, took his faithful servant Vaghinak and his dog Zangi, and wandered through the mountains and villages of his land.

One hot day they came, tired and sweating, to a spring near the village of Hatsik. Girls were filling their jugs, and Vachagan asked for water. One girl held out a jug to him, but another took it from her and poured it out. She filled it again, and poured it out again, and so five times. Only the sixth time did she hand it to the stranger.

"Were you joking, or did you want to make me angry?" asked Vachagan when he had drunk.

"We do not joke with strangers who ask for water," she answered. "But I saw that you were hot and tired. Cold water could have harmed you. So I took my time until you had cooled down."

"What is your name?"

"Anahit. My father is Aran, the herdsman of our village."

Vachagan went home and could think of nobody else. The king and the queen spoke of princesses, but he said: "Anahit or no one." At last the king sent Vaghinak and two nobles to Hatsik with gold and silk.

The guests sat on a wonderful carpet woven by Anahit herself. They learned that she also taught the village girls to read. She looked at the gifts calmly.

"So the hunter was the king's son? He is a fine young man. But does he know any craft?"

"He is a king's son!" said the nobles. "All people are his servants. What does he need a craft for?"

"The world turns," said Anahit. "Today's master may be a servant tomorrow. Everyone should know a craft, servant or king. Tell him that I like him, but I have made a vow: I will not marry a man without a craft."

The nobles were ashamed, for not one of them could make anything with his hands. But Vachagan said: "She is right." A master weaver was invited from Persia, and in a year the prince learned to weave gold brocade, a precious cloth with patterns. He sent Anahit the first piece he had made. "Now I have nothing to object to," she said, and there was a wedding for seven days and seven nights.

Soon after, Vaghinak was sent to the city of Perozh and disappeared. No one could find him. The years passed, the old king and queen died, and Vachagan sat on the throne.

"My king," Anahit said to him one day, "the people around you tell you that all is well. Dress as a poor man, walk through your country and see for yourself. I will rule while you are away."

"If I am not back in twenty days," said Vachagan, "know that I am in trouble."

In Perozh he saw an old high priest. Servants laid bricks under his feet, so that, they said, he would not crush even an insect. "Come with me," said the holy man, "I will give you work." Vachagan and several other workers followed him behind a high wall. An iron door closed behind them, and they found themselves in a dark cave under the temple.

There, by a dim light, pale people were sewing, weaving and forging. A man as thin as a shadow came up to them.

"Those who know a craft are made to work here until they die," he said. "Those who know none are led away, and nobody sees them again."

It was Vaghinak. The king knew him, but did not tell him yet who he was: such joy could have killed the weak man.

When a priest came, Vachagan told him: "All of us are weavers. Our cloth is worth a hundred times its weight in gold. But we need good light and good food." So he saved the others too. He wove a splendid brocade and said: "Only Queen Anahit can judge its true price."

The greedy priest hurried to the palace dressed as a merchant. The twenty days had long passed, and Anahit could not sleep. She unfolded the cloth and suddenly saw that the patterns were letters: "My Anahit, I have fallen into a terrible place. The one who brings this is one of its guards. Vaghinak is here with me. Look for us east of Perozh, under the walled temple."

She read it three times, and her face did not change.

"Your cloth has truly made me glad," she said. "Now tell me who wove it." The merchant began to lie. "Seize him!" ordered the queen.

Trumpets sounded. Anahit came out in armour. "Your king is in danger. Whoever loves him, follow me!" And she rode so fast that she reached Perozh long before her army. The iron door was broken down, and one after another the prisoners came out, covering their eyes from the light.

"You have saved us, my queen," said Vachagan.

"No," Vaghinak answered. "She saved us long ago, on the day she asked whether you knew a craft."

## Words to know

- **craft** — skilled work done with the hands
- **brocade** — heavy cloth with a woven pattern, often of gold thread
- **vow** — a serious promise
- **herdsman** — a person who looks after cattle

## Think about it

1. What do the scene with the jug and the scene with the cloth tell you about Anahit?
2. Which skill of yours could one day save you or help others?`,
      hy: `Ղազարոս Աղայանը (1840–1911) հայ գրող և ուսուցիչ էր. նրա դասագրքով կարդալ են սովորել երեխաների սերունդներ։ «Անահիտը» նրա ամենահայտնի գրական հեքիաթն է։ Այն երկար է, ուստի այստեղ վերապատմված է այս հավելվածի համար և խիստ կրճատված։

## Հեքիաթը

Վաչե թագավորը միակ որդի ուներ՝ Վաչագանը։ Երիտասարդը խնջույքներ չէր սիրում։ Հասարակ հագուստ էր հագնում, վերցնում հավատարիմ ծառային՝ Վաղինակին, իր շանը՝ Զանգիին, և շրջում երկրի սար ու ձորով, գյուղերով։

Մի շոգ օր, հոգնած ու քրտնած, նրանք հասան Հացիկ գյուղի աղբյուրին։ Աղջիկները կժերն էին լցնում, և Վաչագանը ջուր խնդրեց։ Մեկը նրան մեկնեց փարչը, բայց մի ուրիշը խլեց այն ու դատարկեց։ Նորից լցրեց, նորից դատարկեց, և այդպես հինգ անգամ։ Միայն վեցերորդ անգամ փարչը տվեց անծանոթին։

— Կատա՞կ էիր անում, թե՞ ուզում էիր ինձ բարկացնել,— հարցրեց Վաչագանը ջուրը խմելուց հետո։

— Մենք ջուր խնդրող օտարի հետ կատակ չենք անում,— պատասխանեց աղջիկը։— Բայց տեսա, որ հոգնած եք ու քրտնած, իսկ սառը ջուրը կարող էր վնասել։ Դրա համար ուշացրի, մինչև հովանաք։

— Անունդ ի՞նչ է։

— Անահիտ։ Հայրս մեր գյուղի նախրապան Առանն է։

Վաչագանը տուն վերադարձավ և այլևս ուրիշի մասին չէր մտածում։ Թագավորն ու թագուհին արքայադուստրերից էին խոսում, իսկ նա ասում էր. «Կա՛մ Անահիտը, կա՛մ ոչ ոք»։ Վերջապես թագավորը Վաղինակին ու երկու իշխանի ոսկով և մետաքսով ուղարկեց Հացիկ։

Հյուրերը նստեցին մի հրաշալի գորգի, որ գործել էր հենց ինքը՝ Անահիտը։ Իմացան, որ նա գյուղի աղջիկներին նաև կարդալ է սովորեցնում։ Անահիտը հանգիստ նայեց նվերներին։

— Ուրեմն այն որսորդը թագավորի որդի՞ն է եղել։ Լավ երիտասարդ է։ Բայց արդյոք որևէ արհեստ գիտե՞։

— Նա թագավորի որդի է,— զարմացան իշխանները,— բոլորը նրա ծառաներն են։ Արհեստը նրա ինչի՞ն է պետք։

— Աշխարհ է,— ասաց Անահիտը,— այսօրվա տերը վաղը կարող է ծառա դառնալ։ Արհեստ պիտի իմանա ամեն մարդ՝ թե՛ ծառան, թե՛ թագավորը։ Ասե՛ք նրան, որ շատ եմ հավանում, բայց ուխտ եմ արել՝ արհեստ չիմացող մարդու հետ չամուսնանալ։

Իշխաններն ամաչեցին, որովհետև իրենք էլ ոչ մի արհեստ չգիտեին։ Իսկ Վաչագանն ասաց. «Ճիշտ է ասում»։ Պարսկաստանից հմուտ վարպետ հրավիրեցին, և մեկ տարում արքայազնը սովորեց դիպակ գործել՝ ոսկեթել, նախշուն թանկագին կտոր։ Առաջին գործվածքն ուղարկեց Անահիտին։ «Հիմա այլևս ասելիք չունեմ»,— ասաց աղջիկը, և յոթ օր, յոթ գիշեր հարսանիք արեցին։

Շուտով Վաղինակին ուղարկեցին Պերոժ քաղաքը, և նա անհետացավ։ Որքան փնտրեցին, չգտան։ Անցավ ժամանակ, ծեր թագավորն ու թագուհին վախճանվեցին, և գահին նստեց Վաչագանը։

— Տե՛ր իմ թագավոր,— մի օր ասաց Անահիտը,— շրջապատիդ մարդիկ քեզ ասում են, թե ամեն ինչ լավ է։ Հագի՛ր աղքատի շորեր, շրջի՛ր երկրում և ինքդ տե՛ս։ Իսկ մինչև գաս, ես կկառավարեմ։

— Եթե քսան օրից չվերադառնամ,— ասաց Վաչագանը,— իմացի՛ր, որ փորձանքի մեջ եմ։

Պերոժում նա տեսավ մի ծեր քրմապետի։ Ծառաները նրա ոտքերի տակ աղյուսներ էին դնում, որպեսզի սուրբ մարդը հանկարծ միջատ էլ չտրորի։ «Արի՛ ինձ հետ, քեզ գործ կտամ»,— ասաց քրմապետը։ Վաչագանն ու մի քանի ուրիշ բանվորներ նրա հետևից մտան բարձր պարսպից ներս։ Երկաթե դուռը փակվեց, և նրանք հայտնվեցին մեհյանի տակ փորված մութ քարանձավում։

Այնտեղ, աղոտ լույսի տակ, մեռելի պես գունատ մարդիկ կարում էին, գործում, ոսկերչություն անում։ Նրանց մոտեցավ մեկը՝ ստվերի պես նիհար։

— Արհեստ իմացողներին այստեղ աշխատեցնում են մինչև մահ,— ասաց նա,— իսկ չիմացողներին տանում են, և նրանց այլևս ոչ ոք չի տեսնում։

Վաղինակն էր։ Թագավորը ճանաչեց նրան, բայց իր ով լինելը դեռ չասաց. այդպիսի ուրախությունը կարող էր սպանել ուժասպառ մարդուն։

Երբ քուրմը եկավ, Վաչագանն ասաց.

— Մենք բոլորս էլ ջուլհակ ենք։ Մեր գործվածքն իր կշռից հարյուր անգամ ավելի ոսկի արժե։ Բայց մեզ առատ լույս և լավ սնունդ է պետք։

Այդպես նա փրկեց նաև ընկերներին։ Մի սքանչելի դիպակ գործեց և ասաց. «Սրա իսկական գինը միայն Անահիտ թագուհին կիմանա»։

Ագահ քուրմը վաճառականի շորերով շտապեց պալատ։ Քսան օրը վաղուց էր անցել, և Անահիտը քուն չուներ։ Բացեց դիպակն ու հանկարծ տեսավ, որ նախշերը տառեր են. «Իմ աննմա՛ն Անահիտ, սարսափելի տեղ եմ ընկել։ Այս դիպակը բերողը մեր պահապաններից է։ Վաղինակն էլ ինձ հետ է։ Մեզ փնտրի՛ր Պերոժից արևելք, պարսպապատ մեհյանի տակ»։

Երեք անգամ կարդաց, բայց դեմքը չփոխվեց։

— Քո դիպակն իսկապես ուրախացրեց ինձ,— ասաց նա։— Հիմա ասա՛, ո՞վ է գործել։

Վաճառականն սկսեց ստել։

— Բռնե՛ք սրան,— հրամայեց թագուհին։

Հնչեցին պատերազմի փողերը։ Անահիտը դուրս եկավ զրահ հագած։

— Ձեր թագավորը վտանգի մեջ է։ Ով սիրում է նրան, թող գա իմ հետևից։

Եվ այնպես սլացավ, որ Պերոժ հասավ զորքից շատ առաջ։ Երկաթե դուռը ջարդեցին, և մեկը մյուսի հետևից դուրս եկան բանտարկյալները՝ աչքերը լույսից ծածկելով։

— Դու մեզ փրկեցիր, իմ թագուհի՛,— ասաց Վաչագանը։

— Ո՛չ,— պատասխանեց Վաղինակը,— նա մեզ վաղուց էր փրկել՝ այն օրը, երբ հարցրեց, թե արհեստ գիտե՞ս։

## Բառարան

- **արհեստ** — ձեռքով արվող հմուտ աշխատանք
- **դիպակ** — ոսկեթել կամ արծաթաթել նախշերով թանկ գործվածք
- **ուխտ** — հանդիսավոր խոստում
- **ջուլհակ** — գործվածք գործող վարպետ

## Մտածի՛ր

1. Ի՞նչ են պատմում Անահիտի մասին փարչի և դիպակի տեսարանները։
2. Քո ո՞ր հմտությունը կարող է մի օր փրկել քեզ կամ օգնել ուրիշներին։`,
      ru: `Газарос Агаян (1840–1911) — армянский писатель и учитель; по его букварю училось читать не одно поколение детей. «Анаит» — самая известная его литературная сказка. Она длинная, поэтому здесь дана в пересказе для этого приложения и сильно сокращена.

## Сказка

У царя Ваче был единственный сын Вачаган. Пиров он не любил. Надевал простую одежду, брал верного слугу Вагинака и пса Занги и бродил по горам и сёлам своей страны.

В один жаркий день, усталые и разгорячённые, пришли они к роднику у села Хацик. Девушки наполняли кувшины, и Вачаган попросил воды. Одна протянула ему кувшин, но другая выхватила его и вылила воду. Наполнила снова — и снова вылила, и так пять раз. Только в шестой раз подала она кувшин незнакомцу.

— Ты шутила или хотела меня рассердить? — спросил Вачаган, напившись.

— Мы не шутим с чужими людьми, когда они просят воды, — ответила девушка. — Но я увидела, что вы устали и вспотели, а холодная вода могла вам повредить. Вот я и медлила, пока вы не остынете.

— Как тебя зовут?

— Анаит. Мой отец — Аран, пастух нашего села.

Вернулся Вачаган домой и ни о ком другом думать не мог. Царь с царицей говорили ему о царевнах, а он отвечал: «Или Анаит, или никто». Наконец царь послал Вагинака и двух вельмож в Хацик с золотом и шелками.

Гостей усадили на чудесный ковёр, который соткала сама Анаит. Узнали они, что она ещё и учит сельских девочек читать. На подарки девушка посмотрела спокойно.

— Значит, тот охотник — царский сын? Хороший юноша. А знает ли он какое-нибудь ремесло?

— Он сын царя! — удивились вельможи. — Все люди — его слуги. Зачем ему ремесло?

— Мир переменчив, — сказала Анаит. — Сегодняшний господин завтра может стать слугой. Ремесло должен знать каждый: и слуга, и царь. Передайте, что он мне по душе, но я дала обет не выходить за человека без ремесла.

Вельможам стало стыдно: сами они ничего не умели делать руками. А Вачаган сказал: «Она права». Из Персии позвали искусного мастера, и за год царевич научился ткать парчу — драгоценную узорчатую ткань с золотой нитью. Первую свою работу он послал Анаит. «Теперь мне нечего возразить», — сказала она, и семь дней и семь ночей играли свадьбу.

Вскоре Вагинака послали в город Перож, и он пропал. Сколько ни искали — не нашли. Прошло время, старые царь и царица умерли, и на престол сел Вачаган.

— Царь мой, — сказала однажды Анаит, — люди вокруг твердят тебе, что всё хорошо. Оденься бедняком, обойди страну и посмотри сам. А я пока буду править.

— Если не вернусь через двадцать дней, — ответил Вачаган, — знай, что я в беде.

В Пероже увидел он старого верховного жреца. Слуги подкладывали ему под ноги кирпичи, чтобы святой человек не раздавил даже букашку. «Идём со мной, дам тебе работу», — сказал жрец. Вачаган и ещё несколько работников вошли за ним за высокую стену. Железная дверь захлопнулась, и они оказались в тёмной пещере под храмом.

Там при тусклом свете бледные, как мертвецы, люди шили, ткали, чеканили золото. К ним подошёл человек, худой как тень.

— Тех, кто знает ремесло, здесь заставляют работать до самой смерти, — сказал он. — А тех, кто не знает, уводят, и больше их никто не видит.

Это был Вагинак. Царь узнал его, но пока не открылся: такая радость могла убить обессилевшего человека.

Когда пришёл жрец, Вачаган сказал:

— Все мы ткачи. Наша ткань стоит в сто раз больше золота того же веса. Только нам нужны хороший свет и хорошая еда.

Так он спас и товарищей. Соткал великолепную парчу и сказал: «Настоящую цену ей знает одна царица Анаит».

Жадный жрец, переодетый купцом, поспешил во дворец. Двадцать дней давно прошли, и Анаит не знала сна. Развернула она парчу и вдруг увидела, что узоры — это буквы: «Несравненная моя Анаит, я попал в страшное место. Тот, кто принёс эту ткань, — один из наших стражей. Вагинак со мной. Ищи нас к востоку от Перожа, под храмом за стеной».

Трижды прочла она эти слова, но лицо её не дрогнуло.

— Твоя парча и вправду обрадовала меня, — сказала она. — А теперь скажи, кто её соткал?

Купец начал лгать.

— Схватить его! — приказала царица.

Затрубили трубы. Анаит вышла в доспехах.

— Ваш царь в опасности! Кто любит его — за мной!

И помчалась так быстро, что оказалась в Пероже задолго до войска. Железную дверь взломали, и один за другим вышли пленники, закрывая глаза от света.

— Ты спасла нас, моя царица, — сказал Вачаган.

— Нет, — ответил Вагинак. — Она спасла нас давно, в тот день, когда спросила, знаешь ли ты ремесло.

## Слова

- **ремесло** — умелая работа руками
- **парча** — тяжёлая ткань с узором из золотых или серебряных нитей
- **обет** — торжественное обещание
- **вельможа** — знатный и важный человек при царе

## Подумай

1. Что рассказывают об Анаит сцена с кувшином и сцена с парчой?
2. Какое твоё умение могло бы однажды спасти тебя или помочь другим?`,
    },
    [
      q(
        t("In Aghayan's 'Anahit', why does Anahit pour the water out several times?", "Աղայանի «Անահիտ» հեքիաթում ինչո՞ւ է Անահիտը մի քանի անգամ դատարկում ջուրը։", "Почему Анаит в сказке Агаяна несколько раз выливает воду из кувшина?"),
        [t("She is teasing a stranger", "Ծաղրում է անծանոթին", "Она дразнит незнакомца"), t("The jug is dirty", "Փարչը կեղտոտ է", "Кувшин грязный"), t("She has recognised the prince", "Ճանաչել է արքայազնին", "Она узнала царевича"), t("She gives the hot, tired man time to cool down", "Ժամանակ է տալիս, որ քրտնած մարդը հովանա", "Она даёт разгорячённому человеку время остыть")],
        3,
        t("She explains it herself: cold water could harm someone who is hot and tired.", "Ինքն է բացատրում. սառը ջուրը կարող էր վնասել հոգնած ու քրտնած մարդուն։", "Она сама объясняет: холодная вода могла повредить усталому и вспотевшему человеку."),
      ),
      q(
        t("Why does Anahit in Aghayan's tale want even a prince to know a craft?", "Ինչո՞ւ է Աղայանի Անահիտն ուզում, որ նույնիսկ արքայազնն արհեստ իմանա։", "Почему Анаит из сказки Агаяна хочет, чтобы даже царевич знал ремесло?"),
        [t("Fortune can change, and skill stays with a person", "Բախտը կարող է փոխվել, իսկ հմտությունը մնում է մարդու հետ", "Судьба может перемениться, а умение остаётся с человеком"), t("She needs new clothes", "Նրան նոր հագուստ է պետք", "Ей нужны новые наряды"), t("The king has run out of money", "Թագավորի փողը վերջացել է", "У царя кончились деньги")],
        0,
        t("'Today's master may be a servant tomorrow,' she says, and that is what happens.", "«Այսօրվա տերը վաղը կարող է ծառա դառնալ»,— ասում է նա, և այդպես էլ լինում է։", "«Сегодняшний господин завтра может стать слугой», — говорит она, и так и случается."),
      ),
      q(
        t("In 'Anahit', how does the queen learn where Vachagan is?", "Ինչպե՞ս է թագուհին իմանում Վաչագանի տեղը «Անահիտ» հեքիաթում։", "Как царица в сказке «Анаит» узнаёт, где находится Вачаган?"),
        [t("Vaghinak escapes and tells her", "Վաղինակը փախչում և պատմում է նրան", "Вагинак бежит и всё рассказывает"), t("She sees it in a dream", "Երազում է տեսնում", "Видит это во сне"), t("She reads letters hidden in the pattern of the cloth", "Կարդում է դիպակի նախշերի մեջ թաքնված տառերը", "Читает буквы, спрятанные в узоре парчи"), t("The dog Zangi leads her", "Զանգի շունն է նրան տանում", "Её приводит пёс Занги")],
        2,
        t("His craft lets Vachagan send a message that the greedy priest carries himself.", "Արհեստի շնորհիվ Վաչագանը լուր է ուղարկում, որը տանում է հենց ագահ քուրմը։", "Ремесло помогает Вачагану послать весть, которую несёт сам жадный жрец."),
      ),
      q(
        t("In 'Anahit', what does the high priest who walks on bricks to spare insects turn out to be?", "Ի՞նչ է պարզվում այն քրմապետի մասին, որն «Անահիտ» հեքիաթում աղյուսների վրայով է քայլում, որ միջատ չտրորի։", "Кем оказывается в сказке «Анаит» верховный жрец, который ступает по кирпичам, чтобы не раздавить букашку?"),
        [t("A kind helper of the poor", "Աղքատների բարի օգնական", "Добрым помощником бедняков"), t("A hypocrite who holds people prisoner", "Մարդկանց գերի պահող կեղծավոր", "Лицемером, который держит людей в плену"), t("Vachagan's lost father", "Վաչագանի կորած հայրը", "Пропавшим отцом Вачагана")],
        1,
        t("He makes a show of pitying insects and has no pity for people: that is hypocrisy.", "Ցուցադրաբար խղճում է միջատներին, իսկ մարդկանց չի խղճում. սա կեղծավորություն է։", "Он напоказ жалеет букашек, а людей не жалеет — это лицемерие."),
      ),
    ],
    25,
  ),
];
