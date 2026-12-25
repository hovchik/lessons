import { lesson, match, q, t } from "../../types";
import { en, hy, ru } from "./page";

export const essays = [
  lesson(
    "montaigne-on-friendship",
    ["On Friendship — Michel de Montaigne", "Բարեկամության մասին — Միշել դը Մոնտեն", "О дружбе — Мишель де Монтень"],
    {
      en: ["Follow how Montaigne separates friendship from other ties", "Discuss what a true friend may ask for"],
      hy: ["Հետևել, թե ինչպես է Մոնտենը բարեկամությունը զատում մյուս կապերից", "Քննարկել, թե ինչ կարող է խնդրել իսկական ընկերը"],
      ru: ["Проследить, как Монтень отделяет дружбу от других связей", "Обсудить, о чём может просить настоящий друг"],
    },
    {
      en: en(
        "Michel de Montaigne (1533–1592), a French nobleman, invented the word and the form of the *essay*: an 'attempt' to think a subject through in one's own voice. The first *Essays* came out in 1580. This chapter grew out of his friendship with the writer Étienne de La Boétie, who died in 1563, aged only thirty-two. Retold and much abridged for this app.",
        `
There is nothing to which nature seems to have led us more than to living together. And the highest point of living together is friendship.

But we use the word too easily. Let us look at the ties that resemble it.

Children feel respect for their fathers. Friendship lives on complete openness, and between parent and child that cannot be complete: not all the secret thoughts of a father can be told to his children, and children cannot correct their fathers, which is one of the first duties of friendship.

The name of brother is beautiful and full of love. But brothers do not choose each other. They must walk the same narrow road, share the same inheritance, and often they push one another. Besides, a father and a son, or two brothers, may have quite different natures. "He is my son, he is my relative": yes, but he may also be a wild man, or a fool. Friendship is the work of our own free will.

And love? Its fire is hotter, I admit, but it is a hasty, flickering flame that takes hold of only one corner of us. In friendship there is a general warmth, even and calm, all gentleness, with nothing sharp in it.

What we usually call friends are acquaintances, tied together by some chance or some advantage. In the friendship I speak of, souls mix and melt into each other so completely that they wipe out the seam that joined them and can no longer find it.

If you press me to say why I loved him, I feel that it can only be expressed by answering: because it was he, because it was I.

We were looking for each other before we had met, because of what we had heard. And at our first meeting, by chance, at a great feast in a city, we found ourselves so taken with each other, so known to each other, that from then on nothing was so near to us as we were to one another. It had no time to lose. We were both grown men, and it had begun so late! It could not follow the pattern of those soft and careful friendships that need long preparation.

Let nobody compare ordinary friendships with this one. In those you must ride with the bridle in your hand. "Love him," said a wise man of old, "as if one day you will have to hate him." In ours such advice is an insult.

Even kind services and gifts, on which other friendships feed, are hardly worth counting here. Do I thank myself for a service I do myself? The words that separate, such as *favour, duty, thanks, request*, are driven out from between such friends. If one could give to the other, the one who receives the gift would be doing the kindness.

Here is an old example. Eudamidas of Corinth had two rich friends, and he himself was poor. As he was dying, he wrote his will: "To Aretheus I leave the care of my mother, to feed her in her old age. To Charixenus I leave the marriage of my daughter, and he is to give her the largest dowry he can. If one of them dies, let the other take his share." Those who read the will laughed. But the friends, when they heard, accepted their inheritance with deep joy. And when Charixenus died five days later, Aretheus fed the mother, and divided his fortune equally between his own daughter and his friend's, and married them both on the same day.

If I compare the whole rest of my life, though it has been a pleasant one, with the four years given to me with that man, it is nothing but smoke, nothing but a dark and dreary night. Since the day I lost him I only drag myself along. I was so used to being always one of two that it seems to me I am now no more than half.`,
        ["**essay** — a short work in which an author thinks a subject through freely", "**inheritance** — property received after somebody's death", "**seam** — the line where two pieces of cloth are sewn together", "**bridle** — straps on a horse's head by which it is controlled", "**will** — a document that says who receives a person's property"],
        ["Montaigne says that brothers do not choose each other. Can a brother or a parent still be a friend?", "Eudamidas leaves his friends not money but duties. Why do they rejoice?"],
      ),
      hy: hy(
        "Ֆրանսիացի ազնվական Միշել դը Մոնտենը (1533–1592) ստեղծել է *էսսեի* և՛ անունը, և՛ ձևը. դա «փորձ» է՝ մի թեմա սեփական ձայնով մինչև վերջ մտածելու։ Առաջին «Փորձերը» լույս են տեսել 1580 թվականին։ Այս գլուխը ծնվել է գրող Էտիեն դը Լա Բոեսիի հետ նրա բարեկամությունից. Լա Բոեսին մահացել է 1563-ին, ընդամենը երեսուներկու տարեկան։ Պատմված է այս հավելվածի համար՝ մեծ կրճատումներով։",
        `
Բնությունը մեզ կարծես ոչ մի բանի այնքան չի մղել, որքան միասին ապրելուն։ Իսկ միասին ապրելու բարձրագույն աստիճանը բարեկամությունն է։

Բայց մենք այդ բառը շատ հեշտ ենք գործածում։ Նայենք դրան նմանվող կապերին։

Զավակը հոր հանդեպ հարգանք է զգում։ Բարեկամությունն ապրում է լիակատար անկեղծությամբ, իսկ ծնողի և զավակի միջև այն լիակատար լինել չի կարող. հոր ոչ բոլոր թաքուն մտքերը կարելի է զավակներին ասել, և զավակները չեն կարող ուղղել հորը, իսկ դա բարեկամության առաջին պարտքերից է։

Եղբոր անունը գեղեցիկ է և սիրով լի։ Բայց եղբայրներն իրար չեն ընտրում։ Նրանք պիտի նույն նեղ ճամփով գնան, նույն ժառանգությունը կիսեն և հաճախ հրում են իրար։ Բացի այդ, հայր ու որդին, երկու եղբայրները կարող են բոլորովին տարբեր բնավորություն ունենալ։ «Իմ որդին է, իմ ազգականն է»՝ այո՛, բայց կարող է նաև վայրագ մարդ լինել կամ հիմար։ Իսկ բարեկամությունը մեր իսկ ազատ կամքի գործն է։

Իսկ սե՞րը։ Խոստովանում եմ, նրա կրակն ավելի տաք է, բայց դա շտապող, թրթռացող բոց է, որ բռնում է մեր միայն մի անկյունը։ Բարեկամության մեջ ջերմությունն ընդհանուր է, հավասար ու հանգիստ, ամբողջովին մեղմություն, և ոչ մի սուր բան չկա դրա մեջ։

Սովորաբար ընկեր ենք կոչում ծանոթներին, որոնց միացրել է որևէ պատահար կամ շահ։ Այն բարեկամության մեջ, որի մասին ասում եմ, հոգիներն այնպես են խառնվում ու ձուլվում, որ ջնջում են իրենց միացնող կարը և այլևս չեն կարողանում գտնել այն։

Եթե ինձ ստիպեք ասել, թե ինչու էի սիրում նրան, զգում եմ, որ միայն այսպես կարող եմ պատասխանել. որովհետև նա էր, որովհետև ես էի։

Մենք իրար փնտրում էինք դեռ չհանդիպած՝ լսածի պատճառով։ Եվ առաջին հանդիպմանը, որ պատահաբար մի քաղաքային մեծ տոնի ժամանակ եղավ, այնքան հափշտակվեցինք իրարով, այնքան ծանոթ էինք իրար, որ այնուհետև ոչինչ մեզ այնքան մոտ չէր, որքան մենք՝ միմյանց։ Կորցնելու ժամանակ չկար։ Երկուսս էլ հասուն մարդիկ էինք, և այնքա՜ն ուշ էր սկսվել։ Այն չէր կարող նմանվել այն մեղմ ու զգուշավոր ընկերություններին, որոնք երկար նախապատրաստության կարիք ունեն։

Թող ոչ ոք սովորական ընկերություններն սրա հետ չհամեմատի։ Դրանցում պետք է սանձը ձեռքիդ գնաս։ «Սիրի՛ր նրան,— ասում էր հին մի իմաստուն,— այնպես, կարծես մի օր պիտի ատես»։ Մեր դեպքում այդպիսի խորհուրդը վիրավորանք է։

Նույնիսկ ծառայություններն ու նվերները, որոնցով սնվում են մյուս ընկերությունները, այստեղ հազիվ թե արժե հաշվել։ Մի՞թե ինքս ինձ շնորհակալություն եմ հայտնում ինձ արած ծառայության համար։ Բաժանող բառերը՝ *լավություն, պարտք, շնորհակալություն, խնդրանք*, վտարված են այդպիսի ընկերների միջից։ Եթե մեկը կարողանար մյուսին բան տալ, ապա լավություն արածը կլիներ ընդունողը։

Ահա մի հին օրինակ։ Կորնթացի Եվդամիդասը երկու հարուստ ընկեր ուներ, իսկ ինքն աղքատ էր։ Մահանալիս գրեց կտակը. «Արեթևսին թողնում եմ մորս հոգսը, որ կերակրի նրան ծերության մեջ։ Քարիքսենոսին թողնում եմ աղջկաս ամուսնությունը, և թող նրան տա ամենամեծ օժիտը, ինչ կարող է։ Եթե մեկը մեռնի, թող մյուսը վերցնի նրա բաժինը»։ Կտակը կարդացողները ծիծաղեցին։ Իսկ ընկերները, լսելով, խոր ուրախությամբ ընդունեցին ժառանգությունը։ Եվ երբ հինգ օր անց Քարիքսենոսը մահացավ, Արեթևսը պահեց մորը, իր ունեցվածքը հավասար բաժանեց իր աղջկա և ընկերոջ աղջկա միջև և երկուսի հարսանիքն էլ նույն օրն արեց։

Եթե իմ ամբողջ մնացած կյանքը, թեև հաճելի է եղել, համեմատեմ այն չորս տարվա հետ, որ ինձ տրվեց այդ մարդու կողքին, այն միայն ծուխ է, միայն մութ ու ձանձրալի գիշեր։ Նրան կորցնելու օրվանից միայն քարշ եմ գալիս։ Այնքան էի վարժվել միշտ երկուսից մեկը լինելուն, որ հիմա ինձ թվում է, թե միայն կեսն եմ։`,
        ["**էսսե** — կարճ գործ, որտեղ հեղինակն ազատ խորհում է մի թեմայի շուրջ", "**ժառանգություն** — ունեցվածք, որ մնում է մահացածից", "**կար** — երկու կտորի միացման գիծը", "**սանձ** — փոկեր, որոնցով կառավարում են ձին", "**կտակ** — փաստաթուղթ, որտեղ մարդը գրում է, թե ում ինչ է թողնում"],
        ["Մոնտենն ասում է, որ եղբայրներն իրար չեն ընտրում։ Կարո՞ղ է եղբայրը կամ ծնողը միաժամանակ ընկեր լինել։", "Եվդամիդասն ընկերներին ոչ թե փող, այլ պարտականություն է թողնում։ Ինչո՞ւ են նրանք ուրախանում։"],
      ),
      ru: ru(
        "Французский дворянин Мишель де Монтень (1533–1592) придумал и слово, и форму *эссе*: это «попытка» додумать предмет до конца собственным голосом. Первые «Опыты» вышли в 1580 году. Эта глава выросла из его дружбы с писателем Этьеном де Ла Боэси, который умер в 1563 году всего тридцати двух лет. В пересказе для этого приложения, с большими сокращениями.",
        `
Ни к чему природа, кажется, не толкала нас так, как к жизни сообща. А высшая ступень жизни сообща — дружба.

Но мы слишком легко произносим это слово. Посмотрим на связи, которые на неё похожи.

Дети чувствуют к отцу почтение. Дружба же живёт полной откровенностью, а между родителем и ребёнком она полной быть не может: не все тайные мысли отца можно доверить детям, а дети не могут поправлять отца, хотя это одна из первых обязанностей дружбы.

Имя брата прекрасно и полно любви. Но братья не выбирают друг друга. Им приходится идти одной узкой тропой, делить одно наследство, и они нередко толкают друг друга. К тому же у отца и сына, у двух братьев могут быть совсем разные характеры. «Это мой сын, это мой родственник» — да, но он может оказаться и человеком свирепым, и глупцом. Дружба же — дело нашей свободной воли.

А любовь? Признаю, её огонь жарче, но это пламя торопливое, трепещущее, и охватывает оно лишь один уголок нашего существа. В дружбе тепло общее, ровное и спокойное, вся она — мягкость, и нет в ней ничего острого.

Обычно мы зовём друзьями знакомых, которых связал какой-нибудь случай или выгода. В той дружбе, о которой говорю я, души смешиваются и сливаются так полно, что стирают соединивший их шов и уже не могут его найти.

Если от меня станут требовать ответа, почему я любил его, я чувствую, что могу сказать только одно: потому что это был он, потому что это был я.

Мы искали друг друга ещё до встречи — из-за того, что слышали. И при первом свидании, случайном, на большом городском празднике, мы оказались так увлечены друг другом, так друг другу знакомы, что с тех пор не было для нас ничего ближе. Терять время было нельзя. Оба мы были уже зрелыми людьми, и началось всё так поздно! Эта дружба не могла следовать образцу тех мягких и осторожных отношений, которым нужна долгая подготовка.

Пусть никто не сравнивает с ней дружбы обыкновенные. В тех надо ехать, не выпуская из рук узды. «Люби его, — говорил один древний мудрец, — так, как будто когда-нибудь тебе придётся его возненавидеть». В нашей такой совет — оскорбление.

Даже услуги и подарки, которыми питаются другие дружбы, здесь едва ли стоит считать. Разве я благодарю себя за услугу, оказанную самому себе? Слова, которые разделяют, — *одолжение, долг, благодарность, просьба* — изгнаны из общения таких друзей. Если бы один и мог что-то подарить другому, благодеяние оказал бы тот, кто принял дар.

Вот старинный пример. У Эвдамида из Коринфа было двое богатых друзей, а сам он был беден. Умирая, он написал завещание: «Аретею завещаю заботу о моей матери, чтобы он кормил её в старости. Хариксену — замужество моей дочери, и пусть даст ей самое большое приданое, какое сможет. А если один из них умрёт, пусть его долю возьмёт другой». Те, кто прочёл завещание, смеялись. Но друзья, услышав о нём, приняли наследство с глубокой радостью. И когда через пять дней Хариксен умер, Аретей содержал мать, а своё состояние разделил поровну между собственной дочерью и дочерью друга и обеим сыграл свадьбу в один день.

Если всю остальную мою жизнь, хотя она и была приятной, сравнить с теми четырьмя годами, что даны были мне рядом с этим человеком, она лишь дым, лишь тёмная и скучная ночь. С того дня, как я его потерял, я только влачусь. Я так привык быть всегда одним из двоих, что мне кажется: теперь от меня осталась половина.`,
        ["**эссе** — небольшое произведение, где автор свободно размышляет о каком-то предмете", "**наследство** — имущество, остающееся после умершего", "**узда** — ремни, которыми управляют лошадью", "**завещание** — документ, где человек пишет, кому что оставляет", "**благодеяние** — доброе дело"],
        ["Монтень говорит, что братья не выбирают друг друга. Может ли брат или родитель всё же быть другом?", "Эвдамид оставляет друзьям не деньги, а обязанности. Почему они радуются?"],
      ),
    },
    [
      q(
        t("In Montaigne's essay 'On Friendship', how does friendship differ from kinship?", "Մոնտենի «Բարեկամության մասին» էսսեում ինչո՞վ է բարեկամությունը տարբերվում ազգակցությունից։", "Чем в эссе Монтеня «О дружбе» дружба отличается от родства?"),
        [t("It is always older", "Այն միշտ ավելի հին է", "Она всегда старше"), t("It requires wealth", "Այն հարստություն է պահանջում", "Она требует богатства"), t("It is chosen freely", "Այն ազատորեն են ընտրում", "Её выбирают свободно"), t("It is less open", "Այն ավելի քիչ անկեղծ է", "Она менее откровенна")],
        2,
        t("Nature gives us relatives; friendship is the work of our own will.", "Ազգականներին բնությունն է տալիս, բարեկամությունը մեր կամքի գործն է։", "Родных даёт природа, а дружба — дело нашей воли."),
      ),
      q(
        t("What does Montaigne's answer 'because it was he, because it was I' mean in 'On Friendship'?", "Ի՞նչ է նշանակում Մոնտենի «որովհետև նա էր, որովհետև ես էի» պատասխանը «Բարեկամության մասին» էսսեում։", "Что значит ответ Монтеня «потому что это был он, потому что это был я» в эссе «О дружбе»?"),
        [t("The friendship had no other reason than the two people themselves", "Բարեկամությունն ուրիշ պատճառ չուներ, քան հենց այդ երկու մարդը", "У дружбы не было иной причины, кроме самих этих двоих"), t("He has forgotten how they met", "Նա մոռացել է, թե ինչպես են ծանոթացել", "Он забыл, как они познакомились"), t("He does not want to talk about it", "Նա չի ուզում խոսել այդ մասին", "Он не хочет об этом говорить")],
        0,
        t("Beauty, use or chance do not explain it; it cannot be turned into a list of merits.", "Այն չի բացատրվում ո՛չ շահով, ո՛չ պատահարով և չի վերածվում արժանիքների ցանկի։", "Её не объяснить ни выгодой, ни случаем и не свести к списку достоинств."),
      ),
      q(
        t("In Montaigne's 'On Friendship', why are Eudamidas's friends glad about his will?", "Մոնտենի «Բարեկամության մասին» էսսեում ինչո՞ւ են Եվդամիդասի ընկերներն ուրախանում կտակի համար։", "Почему в эссе Монтеня «О дружбе» друзья Эвдамида рады его завещанию?"),
        [t("They receive a lot of money", "Մեծ փող են ստանում", "Они получают много денег"), t("They find the will funny", "Կտակը ծիծաղելի են համարում", "Завещание кажется им смешным"), t("They hope to refuse it", "Հույս ունեն հրաժարվելու", "Они надеются отказаться"), t("They value the trust and the chance to help", "Գնահատում են վստահությունն ու օգնելու հնարավորությունը", "Они ценят доверие и возможность помочь")],
        3,
        t("For true friends, being needed is itself a gift.", "Իսկական ընկերոջ համար պետք լինելն արդեն նվեր է։", "Для настоящего друга быть нужным — уже подарок."),
      ),
      match(
        t("Match each tie with Montaigne's remark in 'On Friendship'.", "Միացրո՛ւ կապը Մոնտենի դիտողության հետ («Բարեկամության մասին»)։", "Соедини связь с замечанием Монтеня («О дружбе»)."),
        [
          [t("father and child", "հայր և զավակ", "отец и дитя"), t("not everything can be said", "ամեն ինչ ասել չի կարելի", "не всё можно сказать")],
          [t("brothers", "եղբայրներ", "братья"), t("they share one inheritance", "նույն ժառանգությունն են կիսում", "делят одно наследство")],
          [t("friends", "բարեկամներ", "друзья"), t("the seam disappears", "կարն անհետանում է", "шов исчезает")],
        ],
      ),
    ],
    25,
  ),
  lesson(
    "emerson-self-reliance",
    ["Self-Reliance — Ralph Waldo Emerson", "Վստահիր ինքդ քեզ — Ռալֆ Ուոլդո Էմերսոն", "Доверие к себе — Ральф Уолдо Эмерсон"],
    {
      en: ["Understand Emerson's call to trust one's own thought", "Tell independence from stubbornness and selfishness"],
      hy: ["Հասկանալ Էմերսոնի կոչը՝ վստահել սեփական մտքին", "Տարբերել ինքնուրույնությունը համառությունից ու եսասիրությունից"],
      ru: ["Понять призыв Эмерсона доверять собственной мысли", "Отличать самостоятельность от упрямства и эгоизма"],
    },
    {
      en: en(
        "Ralph Waldo Emerson (1803–1882) was an American essayist, lecturer and poet. *Self-Reliance* appeared in 1841 in his *Essays*. Retold and much abridged for this app; the words in quotation marks are Emerson's own.",
        `
To believe your own thought, to believe that what is true for you in your private heart is true for all people: that is genius. We must learn to watch for the gleam of light that flashes across our own mind, more than for the bright sky of poets and wise men. Yet we throw away our thought without a second look, simply because it is ours. And then, in every great work, we meet the thoughts we rejected: they come back to us with a certain foreign majesty. Tomorrow a stranger will say, with perfect good sense, exactly what we have thought and felt all the time, and we shall have to take our own opinion, with shame, from somebody else.

"Trust thyself: every heart vibrates to that iron string."

Look at children. Their minds are whole, their eyes are not yet conquered, and when we look into their faces, we are put out of countenance. A child gives an honest verdict: good, bad, interesting, silly. He does not trouble himself about consequences. A grown man is, as it were, put into jail by his own awareness. As soon as he has once acted or spoken with success, he is watched by hundreds of eyes, and he thinks about the eyes.

These are the voices we hear when we are alone, but they grow faint as we enter the world. Society is like a company of shareholders, in which the members agree, for the safety of each man's bread, to give up the freedom of the eater. The virtue most asked for is conformity. It does not love realities and creators, but names and customs.

"Whoso would be a man must be a nonconformist."

What I must do is all that concerns me, not what people think. This rule is hard, because you will always find those who think they know your duty better than you know it. It is easy in the world to live after the world's opinion; it is easy in solitude to live after our own. But great is the person who, in the middle of the crowd, keeps with perfect sweetness the independence of solitude.

There is another terror that frightens us from trusting ourselves: our consistency. We are afraid to contradict something we said in this or that public place. But why should you keep your head over your shoulder? Why drag about the corpse of your memory? Suppose you should contradict yourself; what then?

"A foolish consistency is the hobgoblin of little minds." Speak what you think now in hard words, and tomorrow speak what tomorrow thinks in hard words again, though it may contradict everything you said today. "Ah, so you will be sure to be misunderstood!" Is it so bad, then, to be misunderstood? Pythagoras was misunderstood, and Socrates, and Copernicus, and Galileo, and Newton. "To be great is to be misunderstood."

And do not fear that your actions will fall apart. The voyage of the best ship is a zigzag line of a hundred tacks. See the line from a sufficient distance, and it straightens itself. Your honest actions, too, will agree with one another, however different they seem, if each was honest in its hour.

People travel, imitate, borrow. They say, "I think", "I am", less and less; they quote some saint or sage. They are ashamed before the blade of grass or the blowing rose. These roses under my window make no reference to former roses or to better ones; they are for what they are; they exist today.

A political victory, a rise of rents, the return of an absent friend raises your spirits, and you think good days are preparing for you. Do not believe it. "Nothing can bring you peace but yourself."

### Is he right?

Emerson does not say, "Do whatever you like." He says: look inside for what is true and answer for it. That is harder than obeying, not easier. Yet a question remains: how do we know that the inner voice is not mistaken? Perhaps we need friends and books not to replace our thought but to test it.`,
        ["**majesty** — greatness that calls for respect", "**conformity** — behaving and thinking like everybody else", "**consistency** — always keeping to the same words and actions", "**hobgoblin** — a small frightening spirit in folk tales", "**tack** — a turn of a sailing ship against the wind"],
        ["When did you hide your opinion because everyone thought differently? What would Emerson say?", "Where is the border between self-reliance and stubbornness?"],
      ),
      hy: hy(
        "Ռալֆ Ուոլդո Էմերսոնը (1803–1882) ամերիկացի էսսեագիր, դասախոս և բանաստեղծ էր։ «Վստահիր ինքդ քեզ» էսսեն լույս է տեսել 1841 թվականին նրա «Էսսեներ» գրքում։ Պատմված է այս հավելվածի համար՝ մեծ կրճատումներով։",
        `
Հավատալ քո սեփական մտքին, հավատալ, որ այն, ինչ ճշմարիտ է քեզ համար քո սրտի խորքում, ճշմարիտ է բոլորի համար. ահա հանճարը։ Պետք է սովորենք հետևել լույսի այն առկայծումին, որ անցնում է մեր իսկ մտքով, ավելի, քան բանաստեղծների ու իմաստունների պայծառ երկնքին։ Բայց մենք մեր միտքը դեն ենք նետում՝ առանց մի անգամ էլ նայելու, միայն այն պատճառով, որ մերն է։ Եվ հետո ամեն մեծ գործի մեջ հանդիպում ենք մեր մերժած մտքերին. դրանք մեզ վերադառնում են օտար մի վեհությամբ։ Վաղը մի անծանոթ կատարյալ ողջամտությամբ կասի հենց այն, ինչ մենք ամբողջ ժամանակ մտածել ու զգացել ենք, և ամաչելով ստիպված կլինենք մեր իսկ կարծիքն ուրիշից վերցնել։

Վստահի՛ր ինքդ քեզ. ամեն սիրտ թրթռում է այդ երկաթե լարի հետ։

Նայի՛ր երեխաներին։ Նրանց միտքն ամբողջական է, հայացքը՝ դեռ չնվաճված, և նրանց դեմքին նայելիս մենք ենք շփոթվում։ Երեխան ազնիվ վճիռ է տալիս՝ լավ է, վատ է, հետաքրքիր է, հիմարություն է։ Հետևանքների մասին չի մտահոգվում։ Իսկ հասուն մարդուն ասես իր իսկ գիտակցությունն է բանտ նստեցրել։ Հենց մի անգամ հաջող արեց կամ ասաց մի բան, հարյուրավոր աչքեր են հետևում նրան, և նա արդեն աչքերի մասին է մտածում։

Այդ ձայները լսում ենք, երբ մենակ ենք, բայց դրանք մարում են, հենց մտնում ենք աշխարհ։ Հասարակությունը նման է մի բաժնետիրական ընկերության, որտեղ անդամներն ամեն մեկի հացն ապահովելու համար համաձայնել են հրաժարվել ուտողի ազատությունից։ Ամենից շատ պահանջված առաքինությունը հարմարվելն է։ Այն սիրում է ոչ թե իրական բաներն ու արարողներին, այլ անուններն ու սովորույթները։

Ով ուզում է մարդ լինել, պիտի չհարմարվող լինի։

Ինձ վերաբերում է միայն այն, ինչ ես պիտի անեմ, ոչ թե այն, ինչ մարդիկ են մտածում։ Այս կանոնը դժվար է, որովհետև միշտ կգտնվեն նրանք, ովքեր կարծում են, թե քո պարտքը քեզնից լավ գիտեն։ Աշխարհում հեշտ է ապրել աշխարհի կարծիքով, մենության մեջ հեշտ է ապրել սեփականով։ Բայց մեծ է նա, ով ամբոխի մեջտեղում կատարյալ մեղմությամբ պահում է մենության անկախությունը։

Մի ուրիշ սարսափ էլ կա, որ մեզ հեռու է վանում ինքնավստահությունից՝ մեր հետևողականությունը։ Վախենում ենք հակասել մի բանի, որ այսինչ տեղում հրապարակավ ասել ենք։ Բայց ինչո՞ւ պիտի գլուխդ միշտ հետ շրջած քայլես։ Ինչո՞ւ քարշ տալ հիշողությանդ դիակը։ Ասենք թե ինքդ քեզ հակասեցիր. հետո՞ ինչ։

Հիմար հետևողականությունը փոքր մտքերի խրտվիլակն է։ Ասա՛ այսօր այն, ինչ այսօր ես մտածում, պինդ խոսքերով, իսկ վաղը նույնքան պինդ ասա՛ այն, ինչ վաղը կմտածես, թեկուզ այն հակասի այսօրվա ամբողջ ասածիդ։ «Ա՜խ, այդպես քեզ անպայման սխալ կհասկանան»։ Մի՞թե այդքան վատ է սխալ հասկացված լինելը։ Սխալ են հասկացել Պյութագորասին, Սոկրատեսին, Կոպեռնիկոսին, Գալիլեյին, Նյուտոնին։ Մեծ լինել նշանակում է սխալ հասկացված լինել։

Եվ մի՛ վախեցիր, թե արարքներդ իրարից կքանդվեն։ Ամենալավ նավի ուղին էլ հարյուր շրջադարձից կազմված բեկյալ գիծ է։ Բավական հեռվից նայի՛ր, և գիծն ուղղվում է։ Քո ազնիվ արարքներն էլ, որքան էլ տարբեր թվան, կհամաձայնեն իրար, եթե ամեն մեկն իր ժամին ազնիվ է եղել։

Մարդիկ ճամփորդում են, նմանակում, փոխ առնում։ Ավելի ու ավելի քիչ են ասում «ես կարծում եմ», «ես եմ». մեջբերում են որևէ սրբի կամ իմաստունի։ Նրանք ամաչում են խոտի ցողունից, բացված վարդից։ Պատուհանիս տակի այս վարդերը չեն վկայակոչում նախկին կամ ավելի լավ վարդերի։ Դրանք այն են, ինչ կան, դրանք այսօր են։

Քաղաքական հաղթանակը, եկամտի աճը, հեռավոր ընկերոջ վերադարձը բարձրացնում են տրամադրությունդ, և կարծում ես, թե լավ օրեր են գալիս։ Մի՛ հավատա։ Խաղաղություն քեզ ոչինչ չի բերի, բացի քեզնից։

### Նա իրավացի՞ է

Էմերսոնը չի ասում. «Արա՛ ինչ ուզում ես»։ Ասում է. նայի՛ր ներս, գտի՛ր այն, ինչ ճշմարիտ է, և պատասխանատո՛ւ եղիր դրա համար։ Դա հնազանդվելուց հեշտ չէ, այլ դժվար։ Բայց մի հարց մնում է. ինչպե՞ս իմանալ, որ ներքին ձայնը չի սխալվում։ Գուցե ընկերներն ու գրքերը մեզ պետք են ոչ թե մեր միտքը փոխարինելու, այլ այն ստուգելու համար։`,
        ["**առկայծում** — թույլ, կարճ փայլ", "**հարմարվող** — մարդ, որ վարվում է ինչպես բոլորը", "**հետևողականություն** — նույն խոսքին ու արարքին հավատարիմ մնալը", "**խրտվիլակ** — վախեցնելու համար դրված կերպարանք", "**բեկյալ գիծ** — ոլոր-մոլոր, կոտրտված գիծ"],
        ["Ե՞րբ ես թաքցրել կարծիքդ, որովհետև բոլորն ուրիշ կերպ էին մտածում։ Ի՞նչ կասեր Էմերսոնը։", "Որտե՞ղ է ինքնավստահության և համառության սահմանը։"],
      ),
      ru: ru(
        "Ральф Уолдо Эмерсон (1803–1882) — американский эссеист, лектор и поэт. «Доверие к себе» вышло в 1841 году в его книге «Эссе». В пересказе для этого приложения, с большими сокращениями.",
        `
Верить собственной мысли, верить, что истинное для тебя в глубине твоего сердца истинно для всех, — вот гений. Нам надо учиться следить за тем проблеском, который мелькает в нашем собственном уме, больше, чем за сияющим небосводом поэтов и мудрецов. А мы отбрасываем свою мысль не глядя — только потому, что она наша. И потом в каждом великом произведении встречаем мысли, которые сами отвергли: они возвращаются к нам с каким-то чужим величием. Завтра незнакомец с полным здравым смыслом скажет ровно то, что мы всё время думали и чувствовали, и нам придётся, стыдясь, принять собственное мнение из чужих рук.

Доверяй себе: каждое сердце отзывается на эту железную струну.

Посмотри на детей. Ум их целен, взгляд ещё не покорён, и, глядя им в лицо, смущаемся мы. Ребёнок выносит честный приговор: хорошо, плохо, интересно, глупо. О последствиях он не беспокоится. А взрослого словно посадило в тюрьму его собственное сознание. Стоит ему раз удачно поступить или сказать, как за ним следят сотни глаз, и он думает уже о глазах.

Эти голоса мы слышим в одиночестве, но они слабеют, едва мы входим в мир. Общество похоже на акционерную компанию, члены которой ради верного куска хлеба для каждого согласились отказаться от свободы того, кто его ест. Больше всего спрашивают одну добродетель — приспособление. Она любит не подлинное и не творцов, а имена и обычаи.

Кто хочет быть человеком, не должен быть приспособленцем.

Меня касается лишь то, что должен делать я, а не то, что думают люди. Это правило трудное, потому что всегда найдутся те, кто думает, будто знает твой долг лучше тебя. В миру легко жить по мнению мира; в уединении легко жить по своему. Но велик тот, кто среди толпы с совершенной кротостью сохраняет независимость уединения.

Есть и другой страх, который отпугивает нас от доверия к себе, — наша последовательность. Мы боимся противоречить тому, что где-то сказали при людях. Но зачем идти, вечно повернув голову назад? Зачем волочить за собой труп своей памяти? Допустим, ты себе противоречишь; ну и что?

Глупая последовательность — пугало маленьких умов. Говори сегодня твёрдыми словами то, что думаешь сегодня, а завтра так же твёрдо — то, что подумаешь завтра, хотя бы это и противоречило всему сказанному. «Ах, но тогда тебя наверняка поймут неправильно!» А так ли уж плохо быть непонятым? Не поняли Пифагора, и Сократа, и Коперника, и Галилея, и Ньютона. Быть великим — значит быть непонятым.

И не бойся, что твои поступки рассыплются. Путь лучшего корабля — ломаная линия из сотни поворотов. Взгляни с достаточного расстояния — и она выпрямится. Так и твои честные поступки, какими бы разными ни казались, согласятся между собой, если каждый был честен в свой час.

Люди путешествуют, подражают, заимствуют. Всё реже они говорят «я думаю», «я есмь» и всё чаще приводят слова какого-нибудь святого или мудреца. Им стыдно перед травинкой, перед цветущей розой. Розы под моим окном не ссылаются ни на прежние розы, ни на лучшие; они есть то, что они есть; они существуют сегодня.

Политическая победа, рост доходов, возвращение далёкого друга поднимают тебе дух, и ты думаешь, что наступают хорошие дни. Не верь. Ничто не принесёт тебе мира, кроме тебя самого.

### Прав ли он?

Эмерсон не говорит: «Делай что хочешь». Он говорит: загляни внутрь, найди то, что истинно, и отвечай за это. Это труднее, чем слушаться, а не легче. Но остаётся вопрос: откуда мы знаем, что внутренний голос не ошибается? Может быть, друзья и книги нужны нам не вместо нашей мысли, а чтобы её проверить.`,
        ["**проблеск** — слабая короткая вспышка света", "**приспособленец** — тот, кто подстраивается под мнение большинства", "**последовательность** — верность одним и тем же словам и поступкам", "**кротость** — мягкость, незлобивость", "**пугало** — то, чем пугают"],
        ["Когда ты скрыл(а) своё мнение, потому что все думали иначе? Что сказал бы Эмерсон?", "Где граница между доверием к себе и упрямством?"],
      ),
    },
    [
      q(
        t("In Emerson's 'Self-Reliance', why do we often throw away our own thoughts?", "Էմերսոնի «Վստահիր ինքդ քեզ» էսսեում ինչո՞ւ ենք հաճախ դեն նետում մեր մտքերը։", "Почему, по эссе Эмерсона «Доверие к себе», мы часто отбрасываем свои мысли?"),
        [t("They are always wrong", "Դրանք միշտ սխալ են", "Они всегда ошибочны"), t("Only because they are ours", "Միայն որովհետև մերն են", "Только потому, что они наши"), t("We forget them at night", "Գիշերը մոռանում ենք", "Мы забываем их ночью"), t("Somebody forbids them", "Մեկն արգելում է", "Кто-то их запрещает")],
        1,
        t("Later we meet the same ideas in great works and are ashamed.", "Հետո նույն մտքերին հանդիպում ենք մեծ գործերում ու ամաչում։", "Потом мы встречаем те же мысли в великих книгах и стыдимся."),
      ),
      q(
        t("What does Emerson show with the zigzag path of a ship in 'Self-Reliance'?", "Ի՞նչ է ցույց տալիս Էմերսոնը նավի բեկյալ ուղիով «Վստահիր ինքդ քեզ» էսսեում։", "Что показывает Эмерсон ломаным путём корабля в эссе «Доверие к себе»?"),
        [t("That travelling is dangerous", "Որ ճամփորդելը վտանգավոր է", "Что путешествовать опасно"), t("That one should never turn", "Որ երբեք չպետք է թեքվել", "Что никогда нельзя поворачивать"), t("That ships need better captains", "Որ նավերին ավելի լավ նավապետ է պետք", "Что кораблям нужны лучшие капитаны"), t("That honest, different actions still form one direction", "Որ ազնիվ, տարբեր արարքները, միևնույն է, մեկ ուղղություն են կազմում", "Что честные, пусть и разные поступки складываются в одно направление")],
        3,
        t("Seen from afar, the broken line straightens itself.", "Հեռվից նայելիս բեկյալ գիծն ուղղվում է։", "Издалека ломаная линия выпрямляется."),
      ),
      q(
        t("Whom does Emerson call great in 'Self-Reliance'?", "Ո՞ւմ է Էմերսոնը մեծ համարում «Վստահիր ինքդ քեզ» էսսեում։", "Кого Эмерсон называет великим в эссе «Доверие к себе»?"),
        [t("The person who keeps his independence gently in the crowd", "Նրան, ով ամբոխի մեջ մեղմորեն պահում է իր անկախությունը", "Того, кто среди толпы кротко хранит независимость"), t("The person who hides from people for ever", "Նրան, ով հավիտյան թաքնվում է մարդկանցից", "Того, кто навсегда скрылся от людей"), t("The person who always agrees with everyone", "Նրան, ով միշտ բոլորի հետ համաձայն է", "Того, кто всегда со всеми согласен")],
        0,
        t("It is easy to be oneself alone; it is hard among others.", "Մենակ ինքդ լինելը հեշտ է, ուրիշների մեջ՝ դժվար։", "Быть собой в одиночестве легко, среди других — трудно."),
      ),
      match(
        t("Match Emerson's images in 'Self-Reliance' with their meaning.", "Միացրո՛ւ Էմերսոնի «Վստահիր ինքդ քեզ» էսսեի պատկերներն ու իմաստը։", "Соедини образы эссе Эмерсона «Доверие к себе» с их значением."),
        [
          [t("the child", "երեխան", "ребёнок"), t("honest judgment without fear", "ազնիվ վճիռ՝ առանց վախի", "честное суждение без страха")],
          [t("hundreds of eyes", "հարյուրավոր աչքերը", "сотни глаз"), t("fear of others' opinion", "ուրիշների կարծիքի վախը", "страх чужого мнения")],
          [t("roses under the window", "պատուհանի տակի վարդերը", "розы под окном"), t("being oneself today", "այսօր ինքդ լինելը", "быть собой сегодня")],
        ],
      ),
    ],
    25,
  ),
  lesson(
    "marcus-aurelius",
    ["Thoughts to Himself — Marcus Aurelius", "Ինքս ինձ — Մարկոս Ավրելիոս", "Наедине с собой — Марк Аврелий"],
    {
      en: ["Read the private notes of an emperor", "Try the Stoic question: what depends on me?"],
      hy: ["Կարդալ կայսեր անձնական գրառումները", "Փորձել ստոիկների հարցը՝ ի՞նչն է ինձնից կախված"],
      ru: ["Прочитать личные записи императора", "Попробовать вопрос стоиков: что зависит от меня?"],
    },
    {
      en: en(
        "Marcus Aurelius (AD 121–180) was a Roman emperor and a Stoic philosopher. He wrote these notes in Greek, for himself, partly in army camps on the Danube, and gave them no title; we call them the *Meditations*. Selected and retold for this app; the numbers show the book and the section.",
        `
Imagine a tent on a cold river. Outside are guards, horses, mud, a war that will not end. Inside, by lamplight, the most powerful man in the world is writing, and he is writing not laws but reminders to himself.

**In the morning (V, 1).** When it is hard to get up, have this thought ready: I am rising to do the work of a human being. Why should I complain, if I am going to do what I was born for? Or was I made to lie under the blankets and keep warm? "But it is pleasanter." Were you born, then, for pleasure? Look at the plants, the sparrows, the ants, the spiders, the bees, each doing its own work and helping to put the world in order. And you do not want to do the work of a human being?

**Before meeting people (II, 1).** Say to yourself at daybreak: today I shall meet people who meddle, who are ungrateful, rude, false, envious. All this has happened to them because they do not know good from evil. But I have seen what is good, and I know that the one who does wrong is related to me; we share one mind. None of them can harm me, for no one can force me into anything shameful. And I cannot be angry with my kinsman. We were born to work together, like feet, like hands, like eyelids, like the rows of upper and lower teeth.

**On revenge (VI, 6).** The best way to defend yourself is not to become like the one who wronged you.

**On good deeds (V, 6).** One man, when he has done a kindness, at once writes it down as a debt. Another does not say so, but in his heart he thinks of the other as his debtor. A third in a way does not even know what he has done. He is like a vine that has borne its grapes and asks for nothing more. A horse has run, a dog has followed the trail, a bee has made honey, and a person who has done good does not call people to come and see, but goes on to the next deed, as the vine goes on to bear grapes again in season.

**On rest (IV, 3).** People look for places to escape to: a house in the country, the seashore, the mountains. You too have longed for this. But it is in your power, whenever you wish, to go back into yourself. Nowhere does a person find a quieter and freer retreat than in his own soul.

**On misfortune (IV, 49).** Be like the headland on which the waves break without stopping: it stands, and round it the boiling water falls asleep. "How unlucky I am that this has happened to me!" No: how lucky I am that, though it has happened to me, I am not broken by the present and not afraid of what is coming.

**On people who have cut themselves off (XI, 8).** A branch cut off from its neighbour is at the same time cut off from the whole tree. So a person who turns away from one other person has fallen away from the whole community. But the branch is cut by somebody else, while a man separates himself by hatred. And yet he has a gift: he can grow back again.

**Briefly (X, 16).** Do not go on discussing what a good person should be. Be one.

### Why it still works

Marcus was not writing to teach us. He scolds himself, persuades himself, begins again. That is why his book is encouraging: the emperor, too, did not want to get out of bed. Two of his questions can be used today. *Does this depend on me?* If yes, do it well. *If not, why am I angry with it?*`,
        ["**Stoic** — a philosopher who seeks calm by separating what depends on us from what does not", "**to meddle** — to interfere in other people's business", "**kinsman** — a relative", "**headland** — a piece of high land that stands out into the sea", "**retreat** — a quiet place to withdraw to"],
        ["Which of these thoughts would you write on a card for yourself? Why?", "Is it always right not to be angry? Can anger sometimes be useful?"],
      ),
      hy: hy(
        "Մարկոս Ավրելիոսը (121–180) հռոմեական կայսր էր և ստոիկ փիլիսոփա։ Այս գրառումները նա արել է հունարեն, իր համար, մասամբ Դանուբի ափին՝ ռազմական ճամբարներում, և վերնագիր չի դրել։ Ընտրված և պատմված է այս հավելվածի համար։ Թվերը ցույց են տալիս գիրքն ու հատվածը։",
        `
Պատկերացրո՛ւ մի վրան ցուրտ գետի ափին։ Դրսում պահակներ են, ձիեր, ցեխ, պատերազմ, որ չի վերջանում։ Ներսում, ճրագի լույսի տակ, աշխարհի ամենահզոր մարդը գրում է, և գրում է ոչ թե օրենքներ, այլ հիշեցումներ ինքն իրեն։

**Առավոտյան (V, 1)։** Երբ դժվար է վեր կենալ, թող այս միտքը պատրաստ լինի. վեր եմ կենում մարդու գործ անելու։ Ինչո՞ւ դժգոհեմ, եթե գնում եմ անելու այն, ինչի համար ծնվել եմ։ Թե՞ ստեղծված եմ վերմակի տակ պառկելու ու տաքանալու համար։ «Բայց այդպես ավելի հաճելի է»։ Ուրեմն դու հաճույքի՞ համար ես ծնվել։ Նայի՛ր բույսերին, ճնճղուկներին, մրջյուններին, սարդերին, մեղուներին. ամեն մեկն իր գործն է անում և օգնում, որ աշխարհում կարգ լինի։ Իսկ դու չե՞ս ուզում մարդու գործն անել։

**Մարդկանց հանդիպելուց առաջ (II, 1)։** Լուսաբացին ասա՛ ինքդ քեզ. այսօր կհանդիպեմ մարդկանց, որոնք խառնվում են ուրիշի գործին, ապերախտ են, կոպիտ, կեղծ, նախանձ։ Այդպիսին են դարձել, որովհետև բարին չարից չեն տարբերում։ Իսկ ես տեսել եմ, թե ինչ է բարին, և գիտեմ, որ սխալվողն իմ հարազատն է. մենք նույն բանականությունն ունենք։ Նրանցից ոչ մեկը չի կարող ինձ վնասել, որովհետև ոչ ոք չի կարող ինձ ստիպել ամոթալի բան անել։ Եվ չեմ կարող բարկանալ հարազատիս վրա։ Մենք ծնվել ենք միասին գործելու համար, ինչպես ոտքերը, ձեռքերը, կոպերը, վերին ու ստորին ատամների շարքերը։

**Վրեժի մասին (VI, 6)։** Պաշտպանվելու լավագույն ձևը քեզ վիրավորողին չնմանվելն է։

**Բարի գործի մասին (V, 6)։** Մեկը, բարիք արած, իսկույն այն պարտք է գրում։ Մյուսը չի ասում, բայց սրտում դիմացինին իր պարտապանն է համարում։ Երրորդն ասես չգիտի էլ, թե ինչ է արել։ Նա նման է որթին, որ խաղող է տվել և ուրիշ ոչինչ չի ուզում։ Ձին վազեց, շունը հետքը գտավ, մեղուն մեղր պատրաստեց, իսկ բարիք արած մարդը չի կանչում, թե եկե՛ք տեսեք, այլ անցնում է հաջորդ գործին, ինչպես որթը, որ ժամանակին նորից խաղող է տալիս։

**Հանգստի մասին (IV, 3)։** Մարդիկ փախչելու տեղեր են փնտրում՝ գյուղական տուն, ծովափ, լեռներ։ Դու էլ ես դրան կարոտել։ Բայց քո ձեռքում է՝ երբ ուզենաս, վերադառնալ ինքդ քո մեջ։ Մարդն ավելի խաղաղ ու ազատ ապաստան չի գտնի, քան սեփական հոգին է։

**Դժբախտության մասին (IV, 49)։** Նմանվի՛ր ժայռոտ հրվանդանին, որին անդադար զարկվում են ալիքները. ինքը կանգնած է, իսկ շուրջը եռացող ջուրը հանդարտվում է։ «Ի՜նչ դժբախտն եմ, որ այս բանն ինձ պատահեց»։ Ո՛չ. ի՜նչ երջանիկ եմ, որ, թեև այն ինձ պատահեց, ներկան ինձ չի կոտրել, և գալիքից չեմ վախենում։

**Իրեն ուրիշներից կտրածի մասին (XI, 8)։** Հարևան ճյուղից կտրված ճյուղը միաժամանակ կտրված է ամբողջ ծառից։ Այդպես էլ մեկ մարդուց երես դարձրածն ընկնում է ամբողջ համայնքից։ Բայց ճյուղն ուրիշն է կտրում, իսկ մարդն ինքն է իրեն բաժանում ատելությամբ։ Եվ այնուամենայնիվ նա մի պարգև ունի. կարող է նորից կպչել ծառին ու աճել։

**Կարճ (X, 16)։** Բավակա՛ն է քննարկես, թե ինչպիսին պիտի լինի լավ մարդը։ Եղի՛ր այդպիսին։

### Ինչու է սա այսօր էլ պետք գալիս

Մարկոսը մեզ սովորեցնելու համար չէր գրում։ Նա ինքն իրեն կշտամբում է, համոզում, նորից սկսում։ Դրա համար էլ նրա գիրքը քաջալերում է. կայսրն էլ չէր ուզում անկողնուց վեր կենալ։ Նրանից երկու հարց կարող ես այսօր օգտագործել։ *Սա ինձնի՞ց է կախված։* Եթե այո, լա՛վ արա։ *Եթե ոչ, ինչո՞ւ եմ դրա վրա բարկանում։*`,
        ["**ստոիկ** — փիլիսոփա, որ հանգստություն է գտնում՝ զատելով մեզնից կախվածը մեզնից չկախվածից", "**որթ** — խաղողի տունկ", "**հրվանդան** — ծովի մեջ մտած բարձր ցամաք", "**ապաստան** — ապահով, հանգիստ տեղ", "**կշտամբել** — հանդիմանել"],
        ["Այս մտքերից ո՞րը կգրեիր քարտի վրա քեզ համար։ Ինչո՞ւ։", "Միշտ ճի՞շտ է չբարկանալը։ Կարո՞ղ է բարկությունը երբեմն օգտակար լինել։"],
      ),
      ru: ru(
        "Марк Аврелий (121–180) — римский император и философ-стоик. Эти записи он делал по-гречески, для себя, отчасти в военных лагерях на Дунае, и названия им не дал; по-русски их называют «Наедине с собой» или «Размышления». Выбрано и пересказано для этого приложения; числа указывают книгу и отрывок.",
        `
Представь палатку у холодной реки. Снаружи часовые, кони, грязь, война, которой нет конца. Внутри при светильнике пишет самый могущественный человек мира, и пишет он не законы, а напоминания самому себе.

**Утром (V, 1).** Когда трудно вставать, пусть будет наготове мысль: я поднимаюсь для человеческого дела. Чего же мне роптать, если я иду делать то, ради чего рождён? Или я создан, чтобы греться под одеялом? «Но так приятнее». Так ты родился для удовольствия? Взгляни на растения, на воробьёв, муравьёв, пауков, пчёл: каждый делает своё дело и помогает порядку в мире. А ты не хочешь делать дело человека?

**Перед встречей с людьми (II, 1).** Скажи себе на рассвете: сегодня я встречу людей назойливых, неблагодарных, грубых, лживых, завистливых. Стали они такими потому, что не отличают добра от зла. Но я видел, что такое добро, и знаю, что тот, кто поступает дурно, мне родня: у нас один разум. Никто из них не может мне повредить, ведь никто не заставит меня сделать постыдное. И на родного я не могу гневаться. Мы рождены для общего дела, как ноги, как руки, как веки, как верхний и нижний ряды зубов.

**О мести (VI, 6).** Лучший способ защититься — не уподобиться обидчику.

**О добрых делах (V, 6).** Один, сделав добро, сразу записывает его в долг. Другой вслух не говорит, но в душе считает человека своим должником. А третий как будто и не знает, что сделал. Он похож на лозу, которая принесла виноград и ничего больше не ждёт. Конь пробежал, собака взяла след, пчела сделала мёд, а человек, сделавший добро, не созывает людей смотреть, но переходит к следующему делу, как лоза, что в свой срок снова даст виноград.

**Об отдыхе (IV, 3).** Люди ищут, куда бы скрыться: домик в деревне, берег моря, горы. И ты об этом тосковал. Но в твоей власти, когда захочешь, вернуться в себя. Нигде человек не найдёт убежища спокойнее и свободнее, чем собственная душа.

**О несчастье (IV, 49).** Будь как скалистый мыс, о который непрестанно бьются волны: он стоит, а кипящая вода вокруг него затихает. «Какой я несчастный, что со мной такое случилось!» Нет: какой я счастливый, что, хотя это со мной случилось, настоящее меня не сломило и будущего я не боюсь.

**О том, кто отрезал себя от других (XI, 8).** Ветка, отрубленная от соседней, отрублена и от всего дерева. Так и человек, отвернувшийся от одного человека, отпал от всего сообщества. Но ветку отрубает кто-то другой, а человек отделяет себя сам — ненавистью. И всё же у него есть дар: он может прирасти снова.

**Коротко (X, 16).** Хватит рассуждать о том, каким должен быть хороший человек. Будь им.

### Почему это помогает до сих пор

Марк писал не для того, чтобы учить нас. Он бранит себя, уговаривает, начинает сначала. Потому его книга и ободряет: императору тоже не хотелось вылезать из постели. Два его вопроса годятся и сегодня. *Зависит ли это от меня?* Если да — сделай хорошо. *А если нет, зачем я на это сержусь?*`,
        ["**стоик** — философ, который ищет покоя, отделяя то, что от нас зависит, от того, что не зависит", "**роптать** — жаловаться, выражать недовольство", "**назойливый** — надоедливый", "**уподобиться** — стать похожим", "**мыс** — часть суши, выступающая в море"],
        ["Какую из этих мыслей ты записал(а) бы себе на карточку? Почему?", "Всегда ли правильно не сердиться? Может ли гнев иногда быть полезен?"],
      ),
    },
    [
      q(
        t("In the notes of Marcus Aurelius, what is the best defence against someone who has wronged you?", "Մարկոս Ավրելիոսի գրառումներում ո՞րն է վիրավորողից պաշտպանվելու լավագույն ձևը։", "Что, по записям Марка Аврелия, лучшая защита от обидчика?"),
        [t("To answer twice as hard", "Կրկնակի ուժեղ պատասխանելը", "Ответить вдвое сильнее"), t("To leave the city", "Քաղաքից հեռանալը", "Уехать из города"), t("Not to become like that person", "Նրան չնմանվելը", "Не стать похожим на него"), t("To complain to the emperor", "Կայսրին բողոքելը", "Пожаловаться императору")],
        2,
        t("Revenge would make you what you condemn.", "Վրեժը քեզ կդարձներ այն, ինչ դատապարտում ես։", "Месть сделала бы тебя тем, что ты осуждаешь."),
      ),
      q(
        t("Why does Marcus Aurelius compare a kind person to a vine?", "Ինչո՞ւ է Մարկոս Ավրելիոսը բարի մարդուն համեմատում որթի հետ։", "Почему Марк Аврелий сравнивает доброго человека с лозой?"),
        [t("A vine needs a lot of sun", "Որթին շատ արև է պետք", "Лозе нужно много солнца"), t("It bears fruit and asks for no reward", "Այն պտուղ է տալիս և վարձ չի պահանջում", "Она приносит плоды и не ждёт награды"), t("It grows very slowly", "Այն շատ դանդաղ է աճում", "Она очень медленно растёт")],
        1,
        t("The kind person simply goes on to the next good deed.", "Բարի մարդը պարզապես անցնում է հաջորդ բարի գործին։", "Добрый человек просто переходит к следующему доброму делу."),
      ),
      q(
        t("Where does Marcus Aurelius find the quietest retreat?", "Որտե՞ղ է Մարկոս Ավրելիոսը գտնում ամենախաղաղ ապաստանը։", "Где Марк Аврелий находит самое спокойное убежище?"),
        [t("In one's own soul", "Սեփական հոգու մեջ", "В собственной душе"), t("By the sea", "Ծովի ափին", "На берегу моря"), t("In the palace", "Պալատում", "Во дворце"), t("In a village house", "Գյուղական տանը", "В деревенском доме")],
        0,
        t("One can return there at any moment, without any journey.", "Այնտեղ կարելի է վերադառնալ ցանկացած պահի՝ առանց ճամփորդության։", "Туда можно вернуться в любую минуту, никуда не уезжая."),
      ),
      match(
        t("Match the image of Marcus Aurelius with his thought.", "Միացրո՛ւ Մարկոս Ավրելիոսի պատկերն ու միտքը։", "Соедини образ Марка Аврелия с его мыслью."),
        [
          [t("a headland in the waves", "հրվանդանն ալիքների մեջ", "мыс среди волн"), t("firmness in misfortune", "տոկունություն դժբախտության մեջ", "стойкость в несчастье")],
          [t("a branch cut from the tree", "ծառից կտրված ճյուղը", "отрубленная ветка"), t("a person separated by hatred", "ատելությամբ բաժանված մարդը", "человек, отделённый ненавистью")],
          [t("feet, hands, eyelids", "ոտքեր, ձեռքեր, կոպեր", "ноги, руки, веки"), t("people made to work together", "միասին գործելու համար ծնված մարդիկ", "люди, рождённые для общего дела")],
        ],
      ),
    ],
    20,
  ),
];
