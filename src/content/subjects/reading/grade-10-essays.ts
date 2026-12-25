import { lesson, match, order, q, t } from "../../types";

export const grade10Essays = [
  lesson(
    "on-liberty-mill",
    ["On Liberty: why we need the other opinion — John Stuart Mill", "Ազատության մասին. ինչու է պետք ուրիշի կարծիքը — Ջոն Ստյուարտ Միլ", "О свободе: зачем нужно чужое мнение — Джон Стюарт Милль"],
    {
      en: ["Follow Mill's argument in three steps", "Tell a living belief from a dead one", "Practise stating an opponent's view fairly"],
      hy: ["Հետևել Միլի փաստարկին՝ երեք քայլով", "Տարբերել կենդանի համոզմունքը մեռածից", "Սովորել արդարացիորեն ներկայացնել հակառակորդի տեսակետը"],
      ru: ["Проследить доказательство Милля в три шага", "Отличить живое убеждение от мёртвого", "Научиться честно излагать взгляд противника"],
    },
    {
      en: `John Stuart Mill (1806–1873) was an English philosopher. His short book *On Liberty* came out in 1859; he said that it was a joint work with his wife Harriet Taylor Mill, who had died the year before, and he dedicated it to her memory. We retell the main argument of its second chapter close to the original and greatly abridged: some of Mill's own phrases are kept, but this is not his exact text.

## One against everyone

Suppose that all mankind except one person were of one opinion, and only that one person held the opposite. Mankind would have no more right to silence him than he, if he had the power, would have to silence mankind.

You will say: what a fuss about one man! If an opinion were a private possession, like a hat, then it would matter whether the harm was done to few or to many. But it is not a hat. Whoever silences an opinion robs the whole human race: those who live now and those who will come after; and those who disagree with the opinion even more than those who hold it. For if the opinion is right, they are deprived of the chance to exchange error for truth. And if it is wrong, they lose something almost as valuable: the clearer and livelier impression of truth which is produced by its collision with error.

Let us look at both cases.

## First case: perhaps they are right

Those who want to forbid an opinion say, of course, that it is false. But they are not infallible. To refuse to hear an opinion because you are sure it is wrong is to assume that *your* certainty is the same thing as *absolute* certainty.

In theory everybody admits that he may be mistaken. Few think it necessary to take any precautions. "I may be wrong in general," we say, "but not in this case." And when we do doubt ourselves, we lean upon "the world". But what world? For each of us it means the part with which he comes in contact: his party, his church, his class, his country. It does not disturb us that other countries and other ages have thought the opposite, and that pure chance has decided which of these many worlds we rely on. The same causes that make a man a churchman in London would have made him a Buddhist in Peking.

Ages are no more infallible than people. Every age has held opinions which later ages found not only false but absurd. Mankind should be reminded from time to time that there was once a man named Socrates. His city, full of great men, tried him in a court of law and put him to death as a corrupter of youth: him, the teacher of all the best thinkers who have lived since.

"Must we then never act, if we are never certain?" We must act. But there is a very great difference between thinking an opinion true because, with every opportunity to refute it, it has not been refuted, and assuming it to be true in order not to allow anyone to refute it. The beliefs we have most reason to trust have no other guard than a standing invitation to the whole world to prove them groundless.

## Second case: perhaps they are wrong

Now let us suppose that our opinion is true and theirs is false. Why should we listen to them?

Because, however true an opinion may be, if it is not fully, frequently and fearlessly discussed, it will be held as a dead dogma and not as a living truth.

There are people who think it enough if somebody agrees with them, even though he knows nothing of the grounds of the opinion. But this is not knowing the truth. It is only one more superstition, which has by accident attached itself to words that are true.

He who knows only his own side of the case knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side, if he does not even know what they are, he has no ground for preferring either opinion. Nor is it enough that he should hear them from his own teachers, presented as they state them, together with ready answers. He must hear them from people who actually believe them, who defend them in earnest and do their very best for them. If opponents of an important truth do not exist, we have to invent them, and supply them with the strongest arguments that the most skilful devil's advocate can think up.

See what happens to words which nobody disputes. They are repeated by heart, everyone nods, and no one lives by them. A saying that all have known since childhood becomes clear to us, very often, only when experience, usually a painful one, has brought it home. How much of that pain would we have been spared, if we had heard it argued for and against by people who understood it! Teachers and learners alike go to sleep at their post as soon as there is no enemy in the field.

## Third case: truth in pieces

And there is a commoner case than either of these: when the two opposing opinions, instead of being one true and the other false, share the truth between them. In politics, for example, a party of order and a party of progress are both necessary to a healthy state. Each is useful because of the shortcomings of the other; and it is to a great extent the opposition of the other that keeps each within the limits of reason.

There is always hope when people are forced to listen to both sides. It is when they attend only to one that mistakes harden into prejudices, and truth itself, exaggerated, turns into falsehood.

## Words to know

- **infallible** — never making a mistake.
- **dogma** — a belief that one is expected to accept without question.
- **devil's advocate** — someone who argues for the other side in order to test an idea.
- **refute** — to prove that something is wrong.

## Think about it

- Choose something you firmly believe. Write three of the strongest arguments against it, honestly.
- Mill also thought that speech may be stopped when it directly incites a crowd to violence. Where would you draw the line?`,
      hy: `Ջոն Ստյուարտ Միլը (1806–1873) անգլիացի փիլիսոփա էր։ «Ազատության մասին» փոքրիկ գիրքը լույս տեսավ 1859 թվականին։ Նա ասում էր, որ գիրքը համատեղ աշխատանք է կնոջ՝ Հարիեթ Թեյլոր Միլի հետ, որը մահացել էր նախորդ տարի, և նվիրեց այն նրա հիշատակին։ Երկրորդ գլխի հիմնական միտքը պատմում ենք մեր խոսքերով և խիստ կրճատ։

## Մեկը բոլորի դեմ

Ենթադրենք՝ ողջ մարդկությունը, բացի մեկ մարդուց, մի կարծիքի է, և միայն այդ մեկն է հակառակ կարծիքի։ Մարդկությունն ավելի շատ իրավունք չի ունենա լռեցնելու նրան, քան նա կունենար, եթե ուժ ունենար, լռեցնելու մարդկությանը։

Կասես՝ ի՜նչ աղմուկ մեկ մարդու համար։ Եթե կարծիքը գլխարկի պես անձնական իր լիներ, կարևոր կլիներ, թե վնասը քչերի՞ն է հասնում, թե՞ շատերին։ Բայց գլխարկ չէ։ Կարծիքը լռեցնողը կողոպտում է ողջ մարդկային ցեղը՝ հիմա ապրողներին և հետո գալիքներին, և ավելի շատ նրանց, ովքեր համաձայն չեն այդ կարծիքին, քան նրանց, ովքեր կողմ են։ Որովհետև եթե կարծիքը ճիշտ է, նրանք զրկվում են մոլորությունը ճշմարտությամբ փոխելու հնարավորությունից։ Իսկ եթե սխալ է, կորցնում են գրեթե նույնքան թանկ մի բան՝ ճշմարտության ավելի պարզ ու կենդանի զգացումը, որը ծնվում է մոլորության հետ նրա բախումից։

Նայենք երկու դեպքն էլ։

## Առաջին դեպք. գուցե նրանք ճիշտ են

Ովքեր ուզում են կարծիքն արգելել, իհարկե, ասում են, որ այն սխալ է։ Բայց իրենք անսխալական չեն։ Հրաժարվել լսել կարծիքը, որովհետև վստահ ես, որ սխալ է, նշանակում է *քո* վստահությունը բացարձակ ճշմարտության տեղ դնել։

Խոսքով բոլորն ընդունում են, որ կարող են սխալվել։ Քչերն են հարկ համարում որևէ նախազգուշական քայլ անել։ «Ընդհանրապես կարող եմ սխալվել,— ասում ենք,— բայց այս դեպքում՝ ոչ»։ Իսկ երբ կասկածում ենք ինքներս մեզ, հենվում ենք «աշխարհի» վրա։ Բայց ո՞ր աշխարհի։ Ամեն մեկիս համար դա այն մասն է, որի հետ շփվում ենք՝ մեր կուսակցությունը, եկեղեցին, խավը, երկիրը։ Մեզ չի անհանգստացնում, որ ուրիշ երկրներ ու դարեր հակառակն են մտածել, և որ զուտ պատահականությունն է որոշել, թե այդ բազում աշխարհներից որին ենք ապավինում։ Նույն պատճառները, որոնք մարդուն Լոնդոնում անգլիկան են դարձնում, Պեկինում նրան բուդդայական կդարձնեին։

Դարերն էլ մարդկանցից ավելի անսխալական չեն։ Ամեն դար ունեցել է կարծիքներ, որոնք հաջորդները ոչ միայն սխալ, այլև անհեթեթ են համարել։ Մարդկությանը ժամանակ առ ժամանակ պետք է հիշեցնել, որ մի ժամանակ Սոկրատես անունով մի մարդ է ապրել։ Իր քաղաքը, որ լի էր մեծ մարդկանցով, դատեց նրան և մահապատժի ենթարկեց որպես երիտասարդությանն ապականողի, նրան՝ այնուհետև ապրած բոլոր լավագույն մտածողների ուսուցչին։

«Ուրեմն երբեք չգործե՞նք, եթե երբեք վստահ չենք»։ Պետք է գործել։ Բայց շատ մեծ տարբերություն կա. կարծիքը ճիշտ համարել, որովհետև այն հերքելու բոլոր հնարավորությունների դեպքում չի հերքվել, կամ ճիշտ համարել, որպեսզի ոչ ոքի թույլ չտաս հերքել։ Այն համոզմունքները, որոնց ամենից շատ ենք իրավունք ունենում վստահելու, ուրիշ պահապան չունեն, բացի ողջ աշխարհին ուղղված մշտական հրավերից՝ ապացուցել, որ դրանք անհիմն են։

## Երկրորդ դեպք. գուցե նրանք սխալ են

Հիմա ենթադրենք, որ մեր կարծիքը ճիշտ է, իրենցը՝ սխալ։ Այդ դեպքում ինչո՞ւ լսենք նրանց։

Որովհետև որքան էլ կարծիքը ճիշտ լինի, եթե այն լիարժեք, հաճախ ու անվախ չեն քննարկում, այն կպահվի որպես մեռած դոգմա, ոչ թե կենդանի ճշմարտություն։

Կան մարդիկ, որոնց բավական է, որ մեկը համաձայն է իրենց հետ, թեկուզ ոչինչ չիմանա այդ կարծիքի հիմքերի մասին։ Բայց դա ճշմարտությունն իմանալ չէ։ Դա պարզապես ևս մեկ սնահավատություն է, որը պատահաբար կպել է ճիշտ բառերի։

Ով միայն իր կողմի փաստարկները գիտի, դրանք էլ քիչ գիտի։ Գուցե դրանք լավն են, և ոչ ոք չի կարողացել հերքել։ Բայց եթե ինքն էլ չի կարող հերքել հակառակ կողմինը, եթե նույնիսկ չգիտի, թե դրանք որոնք են, հիմք չունի նախընտրելու ո՛չ մեկը, ո՛չ մյուսը։ Բավական չէ նաև դրանք լսել սեփական ուսուցիչներից՝ նրանց շարադրանքով և պատրաստի պատասխաններով։ Պետք է լսել այն մարդկանցից, որոնք իսկապես հավատում են դրանց, լրջորեն են պաշտպանում և անում են ամենը, ինչ կարող են։ Եթե կարևոր ճշմարտությունը հակառակորդ չունի, պետք է հորինել նրան և զինել ամենաուժեղ փաստարկներով, որոնք կարող է գտնել ամենահմուտ «սատանայի փաստաբանը»։

Տես, թե ինչ է պատահում այն խոսքերին, որոնց հետ ոչ ոք չի վիճում։ Դրանք անգիր կրկնում են, բոլորը գլխով են անում, և ոչ ոք դրանցով չի ապրում։ Մանկուց բոլորին հայտնի ասացվածքը շատ հաճախ մեզ հասկանալի է դառնում միայն այն ժամանակ, երբ փորձը, սովորաբար ցավոտ, այն հասցնում է մեր սրտին։ Այդ ցավի որքա՜ն մասից կազատվեինք, եթե լսած լինեինք, թե ինչպես են դրա կողմ ու դեմ վիճում հասկացող մարդիկ։ Ե՛վ սովորեցնողը, և՛ սովորողը քուն են մտնում իրենց պահակետում, հենց որ դաշտում թշնամի չի մնում։

## Երրորդ դեպք. ճշմարտությունը՝ մաս-մաս

Կա նաև երկուսից էլ ավելի հաճախ պատահող դեպք. հակառակ կարծիքներից ոչ թե մեկն է ճիշտ, մյուսը՝ սխալ, այլ ճշմարտությունը բաժանված է նրանց միջև։ Քաղաքականության մեջ, օրինակ, առողջ պետությանը պետք է և՛ կարգի կուսակցություն, և՛ առաջընթացի։ Ամեն մեկն օգտակար է մյուսի թերությունների պատճառով, և մեծ մասամբ հենց մյուսի դիմադրությունն է ամեն մեկին պահում խելամտության սահմաններում։

Քանի դեռ մարդիկ ստիպված են երկու կողմին էլ լսել, հույս կա։ Երբ միայն մեկին են լսում, մոլորությունները կարծրանում ու նախապաշարմունք են դառնում, իսկ ինքը՝ ճշմարտությունը, չափազանցվելով, ստի է վերածվում։

## Բառարան

- **անսխալական** — նա, ով երբեք չի սխալվում։
- **դոգմա** — դրույթ, որը պահանջում են ընդունել առանց հարց տալու։
- **սատանայի փաստաբան** — նա, ով միտքը ստուգելու համար հակառակ կողմն է պաշտպանում։
- **հերքել** — ապացուցել, որ մի բան սխալ է։

## Մտածի՛ր

- Ընտրի՛ր մի բան, որին հաստատ հավատում ես։ Ազնվորեն գրի՛ր դրա դեմ ամենաուժեղ երեք փաստարկը։
- Միլը նաև կարծում էր, որ խոսքը կարելի է կանգնեցնել, երբ այն ուղղակի բռնության է դրդում ամբոխին։ Դու որտե՞ղ կանցկացնեիր սահմանը։`,
      ru: `Джон Стюарт Милль (1806–1873) — английский философ. Его небольшая книга «О свободе» вышла в 1859 году; он говорил, что это общий труд с женой, Гарриет Тейлор Милль, умершей годом раньше, и посвятил книгу её памяти. Главное рассуждение второй главы мы пересказываем своими словами, с большими сокращениями.

## Один против всех

Предположим, что всё человечество, кроме одного человека, держится одного мнения, и только он один — противоположного. У человечества было бы не больше права заставить его замолчать, чем у него, будь у него власть, — заставить замолчать человечество.

Скажешь: сколько шума из-за одного! Будь мнение личной вещью вроде шляпы, было бы важно, немногим или многим нанесён ущерб. Но оно не шляпа. Кто заставляет мнение умолкнуть, тот обкрадывает весь человеческий род: и живущих, и тех, кто придёт после; и несогласных с этим мнением даже больше, чем его сторонников. Ведь если мнение верно, у них отняли возможность сменить заблуждение на истину. А если ложно, они теряют нечто почти столь же ценное: более ясное и живое ощущение истины, которое рождается от её столкновения с заблуждением.

Рассмотрим оба случая.

## Случай первый: может быть, они правы

Те, кто хочет запретить мнение, говорят, конечно, что оно ложно. Но они не непогрешимы. Отказаться выслушать мнение, потому что ты уверен в его ошибочности, — значит принять *свою* уверенность за уверенность *абсолютную*.

На словах каждый признаёт, что может ошибаться. Мало кто считает нужным принимать против этого меры. «Вообще-то я могу ошибиться, — говорим мы, — но не в этом случае». А когда всё-таки сомневаемся в себе, опираемся на «весь мир». Но какой мир? Для каждого это та часть, с которой он соприкасается: его партия, церковь, сословие, страна. Нас не смущает, что другие страны и другие века думали обратное и что лишь случай решил, на какой из этих многих миров мы полагаемся. Те же причины, которые в Лондоне сделали человека англиканином, в Пекине сделали бы его буддистом.

Века непогрешимы не более, чем люди. Каждый век держался мнений, которые последующие находили не только ложными, но и нелепыми. Человечеству стоит время от времени напоминать, что жил когда-то человек по имени Сократ. Его город, полный великих людей, судил его и казнил как развратителя молодёжи — его, учителя всех лучших мыслителей, живших после.

«Значит, никогда не действовать, раз мы никогда не уверены?» Действовать надо. Но есть огромная разница: считать мнение истинным потому, что при всех возможностях его опровергнуть оно не опровергнуто, или считать его истинным для того, чтобы никому не позволить его опровергать. У убеждений, которым мы более всего вправе доверять, нет другой охраны, кроме постоянного приглашения всему миру доказать их необоснованность.

## Случай второй: может быть, они не правы

Предположим теперь, что наше мнение истинно, а их — ложно. Зачем же их слушать?

Затем, что, каким бы верным ни было мнение, если его не обсуждают полно, часто и бесстрашно, его будут хранить как мёртвую догму, а не как живую истину.

Есть люди, которым довольно, чтобы кто-то с ними соглашался, пусть он и ничего не знает об основаниях этого мнения. Но это не значит знать истину. Это просто ещё одно суеверие, случайно прилепившееся к верным словам.

Кто знает только свою сторону дела, тот мало знает и её. Доводы его могут быть хороши, и, может быть, никто не сумел их опровергнуть. Но если и сам он не способен опровергнуть доводы другой стороны, если даже не знает, в чём они состоят, у него нет оснований предпочесть то или другое. Мало и того, чтобы он услышал их от собственных учителей, в их изложении и с готовыми ответами. Надо услышать их от людей, которые действительно в них верят, защищают всерьёз и делают для них всё, что могут. Если у важной истины нет противников, их нужно выдумать и вооружить самыми сильными доводами, какие отыщет самый искусный «адвокат дьявола».

Посмотри, что бывает со словами, с которыми никто не спорит. Их твердят наизусть, все кивают, и никто по ним не живёт. Поговорка, знакомая каждому с детства, очень часто становится нам понятна лишь тогда, когда опыт, обычно болезненный, доведёт её до сердца. От какой доли этой боли мы были бы избавлены, если бы слышали, как о ней спорят, за и против, люди понимающие! И учитель, и ученик засыпают на посту, едва в поле не остаётся неприятеля.

## Случай третий: истина по частям

А есть случай, который встречается чаще обоих: из двух противоположных мнений не одно истинно, а другое ложно, но истина поделена между ними. В политике, например, здоровому государству нужны и партия порядка, и партия прогресса. Каждая полезна из-за недостатков другой, и в большой мере именно противодействие другой удерживает каждую в границах разума.

Пока люди вынуждены слушать обе стороны, надежда есть. Когда они слушают только одну, ошибки затвердевают в предрассудки, а сама истина, преувеличенная, превращается в ложь.

## Слова

- **непогрешимый** — никогда не ошибающийся.
- **догма** — положение, которое требуют принимать без вопросов.
- **адвокат дьявола** — тот, кто защищает другую сторону, чтобы проверить мысль.
- **опровергнуть** — доказать, что утверждение неверно.

## Подумай

- Выбери то, во что твёрдо веришь. Честно запиши три самых сильных довода против.
- Милль считал и то, что речь можно остановить, когда она прямо подстрекает толпу к насилию. Где провёл бы границу ты?`,
    },
    [
      q(
        t("In 'On Liberty', why does Mill think that silencing even a wrong opinion does harm?", "«Ազատության մասին» գրքում ինչո՞ւ է Միլը կարծում, որ նույնիսկ սխալ կարծիքը լռեցնելը վնաս է։", "Почему Милль в книге «О свободе» считает вредным запрещать даже ошибочное мнение?"),
        [
          t("Because wrong opinions are always amusing", "Որովհետև սխալ կարծիքները միշտ զվարճալի են", "Потому что ошибочные мнения всегда забавны"),
          t("Because truth stays alive only when it has to answer objections", "Որովհետև ճշմարտությունը կենդանի է մնում միայն առարկություններին պատասխանելով", "Потому что истина остаётся живой, только отвечая на возражения"),
          t("Because nobody can tell right from wrong", "Որովհետև ոչ ոք չի կարող ճիշտը սխալից տարբերել", "Потому что никто не отличит верное от ложного"),
        ],
        1,
        t("Undiscussed truths turn into 'dead dogma', repeated by heart and not understood.", "Չքննարկվող ճշմարտությունը դառնում է «մեռած դոգմա», որը կրկնում են առանց հասկանալու։", "Необсуждаемая истина становится «мёртвой догмой», которую твердят без понимания."),
      ),
      q(
        t("Mill writes in 'On Liberty' that whoever knows only his own side of the case knows little of that. What does he advise?", "Միլը «Ազատության մասին» գրքում գրում է, որ միայն իր կողմն իմացողը դա էլ քիչ գիտի։ Ի՞նչ է խորհուրդ տալիս։", "Милль пишет в книге «О свободе», что знающий только свою сторону мало знает и её. Что он советует?"),
        [
          t("To hear the other side from people who really believe it", "Հակառակ կողմը լսել այն մարդկանցից, որոնք իսկապես հավատում են դրան", "Выслушать другую сторону от тех, кто действительно в неё верит"),
          t("To avoid all argument", "Խուսափել ամեն վեճից", "Избегать всяких споров"),
          t("To change one's opinion every day", "Ամեն օր փոխել կարծիքը", "Каждый день менять мнение"),
          t("To trust only one's own teachers", "Վստահել միայն սեփական ուսուցիչներին", "Доверять только своим учителям"),
        ],
        0,
        t("Only then do we meet the arguments in their strongest form.", "Միայն այդ դեպքում ենք փաստարկներին հանդիպում իրենց ամենաուժեղ ձևով։", "Только так мы встречаем доводы в самом сильном их виде."),
      ),
      q(
        t("Why does Mill mention Socrates in 'On Liberty'?", "Ինչո՞ւ է Միլը «Ազատության մասին» գրքում հիշում Սոկրատեսին։", "Зачем Милль в книге «О свободе» вспоминает Сократа?"),
        [
          t("To praise Greek architecture", "Հունական ճարտարապետությունը գովելու համար", "Чтобы похвалить греческую архитектуру"),
          t("To prove that philosophers should not teach", "Ապացուցելու, որ փիլիսոփաները չպետք է դասավանդեն", "Чтобы доказать, что философам нельзя преподавать"),
          t("To show how sure, and how wrong, a whole city can be", "Ցույց տալու, թե որքան վստահ և որքան սխալ կարող է լինել մի ամբողջ քաղաք", "Чтобы показать, как уверен и как неправ может быть целый город"),
        ],
        2,
        t("Athens killed as harmful the man later generations honoured as a teacher.", "Աթենքը որպես վնասակար մահապատժի ենթարկեց նրան, ում հետագա սերունդները պատվեցին որպես ուսուցչի։", "Афины казнили как вредного человека того, кого потомки чтили как учителя."),
      ),
      match(
        t("Match Mill's three cases from 'On Liberty' with what we gain by listening.", "Միլի «Ազատության մասին» գրքի երեք դեպքերը զուգակցի՛ր լսելու օգուտի հետ։", "Соедини три случая из книги Милля «О свободе» с тем, что мы выигрываем, слушая."),
        [
          [t("the other opinion is right", "մյուս կարծիքը ճիշտ է", "другое мнение верно"), t("we can exchange error for truth", "մոլորությունը փոխում ենք ճշմարտությամբ", "можем сменить заблуждение на истину")],
          [t("the other opinion is wrong", "մյուս կարծիքը սխալ է", "другое мнение ошибочно"), t("our own truth becomes clear and alive", "մեր ճշմարտությունը դառնում է պարզ ու կենդանի", "наша истина становится ясной и живой")],
          [t("each is partly right", "ամեն մեկը մասամբ է ճիշտ", "каждое верно отчасти"), t("we put the pieces of truth together", "միացնում ենք ճշմարտության մասերը", "складываем части истины вместе")],
        ],
        t("In all three cases listening pays; that is the core of the argument.", "Երեք դեպքում էլ լսելը շահավետ է. սա է փաստարկի միջուկը։", "Во всех трёх случаях слушать выгодно — в этом суть рассуждения."),
      ),
    ],
    20,
  ),
  lesson(
    "peasant-marey-dostoevsky",
    ["The Peasant Marey, from A Writer's Diary — Fyodor Dostoevsky", "Գյուղացի Մարեյը. «Գրողի օրագրից» — Ֆյոդոր Դոստոևսկի", "Мужик Марей, из «Дневника писателя» — Фёдор Достоевский"],
    {
      en: ["Trace a memory inside a memory", "See how one remembered kindness changes a man's view", "Think about judging people by their worst hour"],
      hy: ["Հետևել հիշողության մեջ եղած հիշողությանը", "Տեսնել, թե ինչպես է մի հին բարություն փոխում մարդու հայացքը", "Մտածել մարդկանց իրենց ամենավատ ժամով դատելու մասին"],
      ru: ["Проследить воспоминание внутри воспоминания", "Увидеть, как давняя доброта меняет взгляд человека", "Подумать, можно ли судить людей по худшему их часу"],
    },
    {
      en: `Fyodor Dostoevsky (1821–1881) spent four years in a Siberian prison camp for taking part in a circle where forbidden ideas were discussed. In 1876 he published *A Writer's Diary*, a journal which he wrote alone. In the February issue there was this memory. We retell it in our own words and shorten it a little.

## The second day of Easter

I shall tell you a story; or not even a story, only a distant memory. I was nine years old at the time... But no, I had better begin with when I was twenty-nine.

It was the second day of the Easter holiday. The air was warm, the sky blue, the sun high and bright, but in my soul it was very dark. I was wandering behind the prison barracks, counting the posts of the strong stockade, though I had no wish to count them. The convicts were not taken to work: it was a holiday. Many were drunk; swearing and quarrels broke out every minute in all the corners. Ugly, disgusting songs; cards under the bunks; several men already beaten half to death by the judgement of their own comrades and covered with sheepskins till they should come to themselves; knives had been drawn more than once. All this, in two days of holiday, had worn me out until I was ill. I could never bear without disgust the drunken revelry of the people, and here, in this place, especially.

At last anger blazed up in my heart. I met a Pole, a political prisoner like myself. He looked at me gloomily, his eyes flashed, his lips trembled. "*Je hais ces brigands!*" he ground out in a low voice, "I hate these bandits!", and went past.

I turned back into the barracks, though a quarter of an hour before I had run out of it like a madman, when six strong peasants had thrown themselves all at once on the drunken Tatar Gazin to quieten him, and beat him. Now he lay in the corner, hardly showing signs of life. I got to my place, opposite the window with its iron grating, lay down on my back, put my hands behind my head and closed my eyes. I liked to lie like that: a sleeping man is left alone, and one can dream and think.

## The wolf

And little by little I forgot myself and sank into memories. In all my four years in prison I was constantly remembering my whole past. These memories came up of their own accord; it would begin with some point, some line, and grow little by little into a whole picture.

This time I remembered for some reason a moment from my early childhood, one that I thought I had completely forgotten. I remembered August in our village: a dry, clear day, but a little cold and windy. The summer was ending, and soon I should have to go to Moscow, to be bored all winter over French lessons. I went past the threshing floors, down into the ravine and up to the bushes. I heard that not far off, in a clearing, about thirty paces away, a peasant was ploughing by himself. I knew that he was ploughing steeply uphill, and that the horse had hard work, and from time to time his cry reached me: "Gee-up!"

I was busy too. I was breaking off a hazel switch to whip frogs with. I was interested in beetles, and in the small quick lizards, red and yellow with black spots; but of snakes I was afraid.

And suddenly in the midst of the deep silence I heard, clearly and distinctly, a cry: "A wolf!"

I screamed, and beside myself with fright, ran out into the clearing, straight to the ploughing peasant.

It was our peasant Marey. I do not know whether there is such a name, but everyone called him Marey. He was a man of about fifty, thickset, rather tall, with a good deal of grey in his broad dark brown beard. I knew him, but I had hardly ever happened to speak to him before. He stopped his mare when he heard my cry, and when I ran up and seized his plough with one hand and his sleeve with the other, he saw how frightened I was.

"A wolf is coming!" I cried, panting.

He threw up his head and could not help looking round, almost believing me for a moment.

"Where is the wolf?"

"Somebody shouted... Somebody shouted just now, 'A wolf'..." I stammered.

"Come, come, what wolf? You imagined it! See! How could there be a wolf here?" he muttered, reassuring me. But I was shaking all over and clung still more tightly to his smock, and I must have been very pale. He looked at me with an uneasy smile, evidently anxious about me.

"Look how frightened you are, ay, ay!" He shook his head. "That's enough, dear. What a little one, ay!"

He stretched out his hand, and suddenly stroked my cheek.

"That's enough now. Well, Christ be with you. Cross yourself." But I did not cross myself. The corners of my mouth were twitching, and I think that struck him particularly. He quietly stretched out his thick finger, black-nailed, smeared with earth, and gently touched my trembling lips.

"What a boy, ay!" He smiled at me with a slow, almost motherly smile. "Lord, what is it? Ay, ay!"

I understood at last that there was no wolf, and that I had fancied the cry.

"Well, I'll go," I said, looking up at him, asking him and shy.

"Go along, and I'll keep watch after you. I won't let the wolf get you!" he added, with the same motherly smile.

I went, looking round every ten steps. Marey stood there with his mare the whole time, and looked after me, and each time I turned, he nodded to me. I confess I felt a little ashamed before him for having been so frightened.

## Afterwards

When I got home, I told nobody about my "adventure". And what sort of adventure was it? Marey too I soon forgot. And now suddenly, twenty years later, in Siberia, I remembered the whole of that meeting with such clearness, to the very last detail. So it had settled in my soul unnoticed, of itself, and came up when it was needed. I remembered that tender, motherly smile of a poor serf, his crosses, the shaking of his head.

Of course anyone would have comforted a child. But at that lonely meeting something seemed to have happened of quite another kind. If I had been his own son, he could not have looked at me with a look shining with a brighter love. And who made him do it? He was our own serf, and I was after all his little master. No one would know that he had been kind to me, and no one would reward him. The meeting was solitary, in an empty field; and only God, perhaps, saw from above with what deep and enlightened human feeling, with what delicate, almost womanly tenderness the heart of a rough, savagely ignorant Russian serf may be filled, one who at that time did not expect or even dream of his freedom.

And when I got down from the bunk and looked round, I remember I suddenly felt that I could look at these unhappy men with quite different eyes, and that suddenly, by some miracle, all hatred and anger had vanished from my heart. I went about, gazing into the faces that I met. That shaven peasant, branded, drunk, roaring his hoarse song: why, he may be that same Marey. I cannot look into his heart, can I?

That evening I met the Pole once more. Unhappy man! He could have no memories of any Marey.

## Words to know

- **convict** — a person serving a sentence for a crime.
- **stockade** — a high fence of strong posts.
- **serf** — a peasant who belonged to a landowner.
- **ravine** — a deep, narrow cut in the ground.

## Think about it

- Is there a small kindness that you still remember after many years? Why has it stayed?
- The men in the barracks did not change. What did, and is this a real change?`,
      hy: `Ֆյոդոր Դոստոևսկին (1821–1881) չորս տարի անցկացրել է Սիբիրի տաժանավայրում՝ մի խմբակի մասնակցելու համար, որտեղ արգելված գաղափարներ էին քննարկում։ 1876 թվականին նա հրատարակում էր «Գրողի օրագիրը»՝ ամսագիր, որը գրում էր մենակ։ Փետրվարյան համարում այս հուշն էր։ Պատմում ենք մեր խոսքերով, փոքր-ինչ կրճատ։

## Զատկի երկրորդ օրը

Մի պատմություն անեմ, կամ նույնիսկ պատմություն էլ չէ, այլ հեռավոր մի հիշողություն։ Այն ժամանակ ինը տարեկան էի... Բայց ոչ, ավելի լավ է սկսեմ այնտեղից, երբ քսանինը տարեկան էի։

Զատկական տոնի երկրորդ օրն էր։ Օդը տաք էր, երկինքը՝ կապույտ, արևը՝ բարձր ու պայծառ, բայց հոգուս մեջ շատ մութ էր։ Թափառում էի զորանոցների հետևում, հաշվում բանտի ամուր ցանկապատի ցցերը, թեև հաշվելու ցանկություն չունեի։ Տաժանակիրներին աշխատանքի չէին տարել. տոն էր։ Շատերը հարբած էին, ամեն րոպե բոլոր անկյուններում հայհոյանք ու կռիվ էր։ Այլանդակ, զզվելի երգեր, թղթախաղ մահճակների տակ, մի քանիսին իրենց իսկ ընկերների դատավճռով կիսամահ ծեծել ու մուշտակներով ծածկել էին, մինչև ուշքի գան, մի քանի անգամ արդեն դանակ էին հանել։ Տոնի երկու օրում այս ամենը տանջել էր ինձ հիվանդանալու չափ։ Երբեք չէի կարողացել առանց զզվանքի տանել մարդկանց հարբած խրախճանքը, առավել ևս այստեղ։

Վերջապես սրտումս չարություն բռնկվեց։ Հանդիպեցի մի լեհի՝ ինձ պես քաղաքական կալանավորի։ Մռայլ նայեց ինձ, աչքերը փայլեցին, շրթունքները դողացին։ «*Je hais ces brigands!*»,— ատամների արանքից ցածրաձայն ասաց նա, այսինքն՝ «ատում եմ այս ավազակներին», և անցավ կողքովս։

Վերադարձա զորանոց, թեև քառորդ ժամ առաջ խելագարի պես դուրս էի փախել այնտեղից, երբ վեց առողջ գյուղացի միանգամից նետվել էին հարբած թաթար Գազինի վրա՝ հանդարտեցնելու, և ծեծել էին նրան։ Հիմա նա պառկած էր անկյունում՝ գրեթե առանց կյանքի նշանի։ Հասա տեղս, երկաթե ճաղերով պատուհանի դիմաց, պառկեցի մեջքիս, ձեռքերս դրեցի գլխիս տակ ու աչքերս փակեցի։ Սիրում էի այդպես պառկել. քնածին հանգիստ են թողնում, և կարելի է երազել ու մտածել։

## Գայլը

Եվ կամաց-կամաց մոռացվեցի, ընկղմվեցի հիշողությունների մեջ։ Տաժանավայրի չորս տարում շարունակ հիշում էի ամբողջ անցյալս։ Այդ հուշերն ինքնիրեն էին արթնանում. սկսվում էր որևէ կետից, որևէ գծից և քիչ-քիչ մեծանալով՝ դառնում էր ամբողջական պատկեր։

Այս անգամ չգիտես ինչու հիշեցի մանկությանս մի ակնթարթ, որը, ինձ թվում էր, լիովին մոռացել էի։ Հիշեցի օգոստոսը մեր գյուղում. չոր ու պարզ օր, բայց մի քիչ ցուրտ ու քամոտ։ Ամառը վերջանում էր, շուտով պիտի մեկնեի Մոսկվա՝ ամբողջ ձմեռ ձանձրանալու ֆրանսերենի դասերին։ Անցա կալերի մոտով, իջա ձորակը և բարձրացա դեպի թփուտը։ Լսում էի, որ մոտակայքում, բացատում, երեսուն քայլի վրա մի գյուղացի մենակ վար է անում։ Գիտեի, որ զառիվերն ի վեր է հերկում, որ ձին դժվարանում է, և մեկ-մեկ ինձ էր հասնում նրա ձայնը՝ «Դե՛, դե՛»։

Ես էլ էի զբաղված։ Տխլենու ճիպոտ էի կոտրում, որ գորտերին խփեմ։ Հետաքրքրում էին ինձ բզեզները և փոքրիկ, արագաշարժ մողեսները՝ կարմրադեղնավուն, սև պուտերով, իսկ օձերից վախենում էի։

Եվ հանկարծ խոր լռության մեջ պարզ ու հստակ լսեցի մի ճիչ. «Գա՛յլ է գալիս»։

Ճչացի և վախից ինձ կորցրած՝ դուրս վազեցի բացատ, ուղիղ դեպի վարող գյուղացին։

Մեր գյուղացի Մարեյն էր։ Չգիտեմ՝ այդպիսի անուն կա՞, թե՞ չէ, բայց բոլորը նրան Մարեյ էին ասում։ Մոտ հիսուն տարեկան մարդ էր, ամրակազմ, բավական բարձրահասակ, լայն, մուգ շիկավուն մորուքի մեջ՝ ճերմակ մազեր։ Ճանաչում էի նրան, բայց մինչ այդ գրեթե չէի խոսել հետը։ Ճիչս լսելով՝ կանգնեցրեց ձին, և երբ մոտ վազեցի ու մի ձեռքով կառչեցի արորից, մյուսով՝ նրա թևքից, տեսավ, թե ինչքան եմ վախեցած։

— Գայլ է գալի՛ս,— գոչեցի շնչակտուր։

Գլուխը բարձրացրեց ու ակամա շուրջը նայեց՝ մի պահ գրեթե հավատալով ինձ։

— Որտե՞ղ է գայլը։

— Գոռացի՛ն... Մեկը հիմա գոռաց՝ «Գայլ է գալիս»...— կակազեցի ես։

— Ի՜նչ ես ասում, ի՛նչ գայլ, թվացել է քեզ։ Տե՛ս դու։ Այստեղ գայլն ի՞նչ գործ ունի,— մրթմրթաց նա՝ սիրտ տալով ինձ։ Բայց ամբողջ մարմնով դողում էի, ավելի պինդ կառչել էի նրա հագուստից և երևի շատ գունատ էի։ Անհանգիստ ժպիտով նայում էր ինձ, երևում էր՝ վախենում է ինձ համար։

— Տե՛ս, հա՜, ինչքան ես վախեցել, վա՜յ-վա՜յ,— օրորեց գլուխը։— Հերի՛ք է, սիրելի՛ս։ Փոքրի՜կս, տես, է՜։

Ձեռքը մեկնեց և հանկարծ շոյեց այտս։

— Դե, հերիք է, դե, Քրիստոսը քեզ հետ, խաչակնքվի՛ր։

Բայց ես չխաչակնքվեցի. բերանիս անկյունները ցնցվում էին, և կարծեմ հատկապես դա ապշեցրեց նրան։ Կամացուկ մեկնեց հաստ, սև եղունգով, հողոտ մատը և մեղմորեն դիպավ դողացող շրթունքներիս։

— Տե՛ս, հա՜, է՜,— ժպտաց ինձ մի երկար, կարծես մայրական ժպիտով։— Տե՛ր Աստված, սա ի՞նչ բան է, վա՜յ-վա՜յ։

Վերջապես հասկացա, որ գայլ չկա, և որ ճիչն ինձ թվացել է։

— Դե, ես գնամ,— ասացի՝ հարցական ու ամաչելով նայելով նրան։

— Դե, գնա՛, իսկ ես կնայեմ հետևիցդ։ Գայլին քեզ չե՛մ տա,— ավելացրեց նույն մայրական ժպիտով։

Գնացի և ամեն տասը քայլին ետ էի նայում։ Մարեյն իր ձիու հետ այդ ամբողջ ընթացքում կանգնած էր ու նայում էր ինձ, և ամեն անգամ, երբ շրջվում էի, գլխով էր անում։ Խոստովանեմ, մի քիչ ամաչում էի նրանից, որ այդքան վախեցա։

## Հետո

Տուն հասա և ոչ ոքի չպատմեցի իմ «արկածի» մասին։ Եվ ի՞նչ արկած էր որ։ Մարեյին էլ շատ շուտ մոռացա։ Եվ հանկարծ հիմա, քսան տարի անց, Սիբիրում, հիշեցի այդ ամբողջ հանդիպումն այնպիսի պարզությամբ, մինչև վերջին գիծը։ Նշանակում է՝ աննկատ, ինքնիրեն նստել էր հոգուս մեջ և արթնացավ, երբ պետք եղավ։ Հիշեցի խեղճ ճորտի այդ քնքուշ, մայրական ժպիտը, նրա խաչակնքելը, գլուխն օրորելը։

Իհարկե, ամեն մեկն էլ երեխային սիրտ կտար։ Բայց այդ առանձին հանդիպմանը կարծես բոլորովին ուրիշ բան եղավ։ Եթե իր հարազատ որդին լինեի, չէր կարող ինձ ավելի պայծառ սիրով փայլող հայացքով նայել։ Իսկ ո՞վ էր ստիպում։ Մեր ճորտն էր, ես էլ, ինչ ասես, նրա պարոնի որդին էի։ Ոչ ոք չէր իմանա, որ բարի է եղել ինձ հետ, և չէր պարգևատրի։ Հանդիպումը մենավոր էր, դատարկ դաշտում, և միայն Աստված, գուցե, վերևից տեսավ, թե ինչ խոր ու լուսավոր մարդկային զգացումով, ինչ նուրբ, գրեթե կանացի քնքշանքով կարող է լի լինել կոպիտ, գազանաբար տգետ ռուս ճորտի սիրտը, որը այն ժամանակ իր ազատությանը դեռ չէր սպասում և չէր էլ երազում դրա մասին։

Եվ երբ իջա մահճակից ու շուրջս նայեցի, հիշում եմ՝ հանկարծ զգացի, որ կարող եմ այս դժբախտներին բոլորովին ուրիշ հայացքով նայել, և որ սրտումս, կարծես հրաշքով, անհետացավ ամեն ատելություն ու չարություն։ Գնում էի և ուշադիր նայում հանդիպող դեմքերին։ Այս սափրած գլխով, խարանված, հարբած գյուղացին, որ գոռում է իր խռպոտ երգը, չէ՞ որ սա էլ գուցե նույն Մարեյն է։ Ես հո չե՞մ կարող նայել նրա սրտի մեջ։

Այդ երեկո նորից հանդիպեցի լեհին։ Դժբա՛խտ մարդ։ Նա ոչ մի Մարեյի մասին հիշողություն ունենալ չէր կարող։

## Բառարան

- **տաժանակիր** — ծանր աշխատանքի դատապարտված բանտարկյալ։
- **ճորտ** — կալվածատիրոջը պատկանող գյուղացի։
- **խարանել** — տաք երկաթով նշան դնել մարմնին։
- **բացատ** — ծառերից ազատ տեղ անտառում։

## Մտածի՛ր

- Կա՞ մի փոքրիկ բարություն, որը շատ տարիներ անց էլ հիշում ես։ Ինչո՞ւ է մնացել։
- Զորանոցի մարդիկ չփոխվեցին։ Ի՞նչը փոխվեց, և դա իսկակա՞ն փոփոխություն է։`,
      ru: `Фёдор Михайлович Достоевский (1821–1881) провёл четыре года на сибирской каторге за участие в кружке, где обсуждали запрещённые идеи. В 1876 году он издавал «Дневник писателя» — журнал, который писал один. В февральском выпуске было это воспоминание. Мы пересказываем его близко к оригиналу и немного сокращаем: многие фразы сохранены авторские, но это не точный текст.

## Второй день Пасхи

Расскажу историю, впрочем, даже и не историю, а так, одно далёкое воспоминание. Мне было тогда девять лет... Но нет, лучше я начну с того, когда мне было двадцать девять.

Был второй день светлого праздника. Воздух был тёплый, небо голубое, солнце высокое, яркое, но в душе моей было очень мрачно. Я бродил за казармами, отсчитывал столбы крепкого острожного тына, хотя считать их мне не хотелось. Каторжных в работу не водили: праздник. Много было пьяных, ругательства и ссоры начинались поминутно во всех углах. Безобразные, гадкие песни, карты под нарами, несколько уже избитых до полусмерти собственным судом товарищей и прикрытых на нарах тулупами, пока не придут в себя; несколько раз уже вынимали ножи. Всё это за два дня праздника до болезни истерзало меня. Никогда не мог я вынести без отвращения пьяного народного разгула, а тут, в этом месте, особенно.

Наконец в сердце моём загорелась злоба. Мне встретился поляк, из политических, как и я. Он мрачно посмотрел на меня, глаза его сверкнули, губы затряслись. «*Je hais ces brigands!*» — «Ненавижу этих разбойников!» — проскрежетал он вполголоса и прошёл мимо.

Я вернулся в казарму, хотя четверть часа назад выбежал из неё как полоумный, когда шесть здоровых мужиков бросились разом на пьяного татарина Газина усмирять его и стали бить. Теперь он лежал в углу почти без признаков жизни. Я пробрался на своё место, против окна с железной решёткой, лёг навзничь, закинул руки за голову и закрыл глаза. Я любил так лежать: к спящему не пристанут, а меж тем можно мечтать и думать.

## Волк

И мало-помалу я забылся и погрузился в воспоминания. Все четыре года каторги я беспрерывно вспоминал всё моё прошедшее. Эти воспоминания вставали сами; начиналось с какой-нибудь точки, черты и понемногу вырастало в цельную картину.

На этот раз мне почему-то припомнилось одно мгновение из первого детства, казалось бы, совершенно мной забытое. Я вспомнил август месяц в нашей деревне: день сухой и ясный, но немного холодный и ветреный. Лето на исходе, и скоро надо ехать в Москву, опять скучать всю зиму за французскими уроками. Я прошёл за гумна, спустился в овраг и поднялся к кустам. Слышу, что недалеко, шагах в тридцати, на поляне, одиноко пашет мужик. Я знаю, что пашет он круто в гору и лошадь идёт трудно, и до меня изредка долетает его окрик: «Ну-ну!»

Я тоже занят. Выламываю себе ореховый хлыст, чтобы стегать им лягушек. Занимают меня и букашки, и маленькие проворные ящерицы, красно-жёлтые, с чёрными пятнышками, а вот змеек я боюсь.

И вдруг среди глубокой тишины я ясно и отчётливо услышал крик: «Волк бежит!»

Я вскрикнул и вне себя от испуга выбежал на поляну, прямо на пашущего мужика.

Это был наш мужик Марей. Не знаю, есть ли такое имя, но все звали его Мареем. Мужик лет пятидесяти, плотный, довольно рослый, с сильной проседью в тёмно-русой окладистой бороде. Я знал его, но до того почти никогда не случалось мне с ним заговорить. Он остановил кобылёнку, заслышав крик мой, и когда я, разбежавшись, уцепился одной рукой за его соху, а другой за рукав, он разглядел мой испуг.

— Волк бежит! — прокричал я, задыхаясь.

Он вскинул голову и невольно огляделся, на мгновение почти мне поверив.

— Где волк?

— Закричал... Кто-то закричал сейчас: «Волк бежит»... — пролепетал я.

— Что ты, что ты, какой волк, померещилось; вишь! Какому тут волку быть! — бормотал он, ободряя меня. Но я весь трясся, ещё крепче уцепился за его зипун и, должно быть, был очень бледен. Он смотрел на меня с беспокойной улыбкой, видимо, тревожась за меня.

— Ишь ведь испугался, ай-ай! — качал он головой. — Полно, родный. Ишь, малец, ай!

Он протянул руку и вдруг погладил меня по щеке.

— Ну, полно же, ну, Христос с тобой, перекрестись.

Но я не крестился; углы губ моих вздрагивали, и, кажется, это особенно его поразило. Он тихонько протянул свой толстый, с чёрным ногтем, запачканный в земле палец и легонько дотронулся до вспрыгивавших моих губ.

— Ишь ведь, ай, — улыбнулся он мне какой-то материнской, длинной улыбкой. — Господи, да что это, ишь ведь, ай-ай!

Я понял наконец, что волка нет и что крик мне померещился.

— Ну, я пойду, — сказал я, вопросительно и робко глядя на него.

— Ну и ступай, а я тебе вослед посмотрю. Уж я тебя волку не дам! — прибавил он, всё так же матерински мне улыбаясь.

Я пошёл, оглядываясь почти каждые десять шагов. Марей, пока я шёл, всё стоял со своей кобылёнкой и смотрел мне вслед, каждый раз кивая мне головой, когда я оглядывался. Мне, признаться, было немножко перед ним стыдно, что я так испугался.

## Потом

Придя домой, я никому не рассказал о своём «приключении». Да и какое это было приключение? И о Марее я очень скоро забыл. И вдруг теперь, двадцать лет спустя, в Сибири, припомнил всю эту встречу с такой ясностью, до самой последней черты. Значит, залегла же она в душе моей неприметно, сама собой, и припомнилась тогда, когда было надо. Припомнилась эта нежная, материнская улыбка бедного крепостного мужика, его кресты, его покачиванье головой.

Конечно, всякий бы ободрил ребёнка. Но тут, в этой уединённой встрече, случилось как бы что-то совсем другое. Будь я собственным его сыном, он не мог бы посмотреть на меня сияющим более светлой любовью взглядом. А кто его заставлял? Был он собственный крепостной наш мужик, а я всё-таки его барчонок. Никто бы не узнал, как он ласкал меня, и не наградил за то. Встреча была уединённая, в пустом поле, и только Бог, может, видел сверху, каким глубоким и просвещённым человеческим чувством, какой тонкой, почти женственной нежностью может быть наполнено сердце иного грубого, зверски невежественного крепостного русского мужика, ещё и не ждавшего, не гадавшего тогда о своей свободе.

И вот, когда я сошёл с нар и огляделся кругом, помню, я вдруг почувствовал, что могу смотреть на этих несчастных совсем другим взглядом и что вдруг, каким-то чудом, исчезла совсем всякая ненависть и злоба в сердце моём. Я пошёл, вглядываясь в встречавшиеся лица. Этот обритый мужик, с клеймами на лице, хмельной, орущий свою хриплую песню, — ведь это тоже, может быть, тот же самый Марей: ведь я же не могу заглянуть в его сердце.

В тот же вечер я ещё раз встретил поляка. Несчастный! У него-то уж не могло быть воспоминаний ни о каких Мареях.

## Слова

- **каторжный** — осуждённый на тяжёлые принудительные работы.
- **острог** — старинное название тюрьмы; **тын** — сплошной забор из столбов.
- **крепостной** — крестьянин, принадлежавший помещику.
- **зипун** — крестьянская верхняя одежда.

## Подумай

- Есть ли маленькая доброта, которую ты помнишь спустя много лет? Почему она осталась?
- Люди в казарме не изменились. Что изменилось и настоящая ли это перемена?`,
    },
    [
      q(
        t("In Dostoevsky's 'The Peasant Marey', what makes the narrator remember a scene from his childhood?", "Դոստոևսկու «Գյուղացի Մարեյը» գործում ե՞րբ է պատմողը հիշում մանկության մի դեպք։", "Когда рассказчик «Мужика Марея» Достоевского вспоминает случай из детства?"),
        [
          t("When he receives a letter from home", "Երբ տնից նամակ է ստանում", "Когда получает письмо из дома"),
          t("When he visits his old village", "Երբ այցելում է հայրենի գյուղ", "Когда приезжает в родную деревню"),
          t("When he meets Marey in prison", "Երբ բանտում հանդիպում է Մարեյին", "Когда встречает Марея в остроге"),
          t("When prison life has filled him with anger and disgust", "Երբ բանտի կյանքը լցրել է նրան չարությամբ ու զզվանքով", "Когда острожная жизнь наполнила его злобой и отвращением"),
        ],
        3,
        t("The memory rises exactly when he needs it to go on seeing people in the convicts.", "Հուշն արթնանում է հենց այն պահին, երբ պետք է, որ տաժանակիրների մեջ դեռ մարդ տեսնի։", "Воспоминание приходит как раз тогда, когда оно нужно, чтобы видеть в каторжных людей."),
      ),
      q(
        t("Why does Marey's kindness seem so remarkable to Dostoevsky in 'The Peasant Marey'?", "Ինչո՞ւ է Մարեյի բարությունն այդքան արտասովոր թվում Դոստոևսկուն «Գյուղացի Մարեյը» գործում։", "Почему доброта Марея кажется Достоевскому такой удивительной («Мужик Марей»)?"),
        [
          t("It was free: nobody saw it, ordered it or would reward it", "Անշահախնդիր էր. ոչ ոք չտեսավ, չհրամայեց և չէր պարգևատրելու", "Она была бескорыстной: никто её не видел, не приказывал и не наградил бы"),
          t("Marey saved him from a real wolf", "Մարեյը փրկեց նրան իսկական գայլից", "Марей спас его от настоящего волка"),
          t("Marey was his father's friend", "Մարեյը հոր ընկերն էր", "Марей был другом его отца"),
        ],
        0,
        t("A serf had every reason to dislike his master's child, and showed him a mother's tenderness.", "Ճորտը պարոնի որդուն չսիրելու բոլոր պատճառներն ուներ, բայց մայրական քնքշանք ցույց տվեց։", "Крепостной имел все причины не любить барчонка, а отнёсся к нему с материнской нежностью."),
      ),
      q(
        t("What does the narrator understand at the end of 'The Peasant Marey' when he looks at a drunken convict?", "Ի՞նչ է հասկանում պատմողը «Գյուղացի Մարեյը» գործի վերջում՝ նայելով հարբած տաժանակրին։", "Что понимает рассказчик в конце «Мужика Марея», глядя на пьяного каторжного?"),
        [
          t("That he should be punished more severely", "Որ պետք է ավելի խիստ պատժել նրան", "Что его надо наказать строже"),
          t("That this man may have the same heart as Marey", "Որ այս մարդը գուցե Մարեյի սիրտն ունի", "Что у этого человека, может быть, такое же сердце, как у Марея"),
          t("That he had once met him in Moscow", "Որ մի անգամ հանդիպել է նրան Մոսկվայում", "Что когда-то встречал его в Москве"),
        ],
        1,
        t("We see the face and the song, but we cannot look into the heart.", "Տեսնում ենք դեմքն ու լսում երգը, բայց սրտի մեջ նայել չենք կարող։", "Мы видим лицо и слышим песню, но в сердце заглянуть не можем."),
      ),
      order(
        t("Put the parts of 'The Peasant Marey' in the order in which Dostoevsky tells them.", "«Գյուղացի Մարեյը» գործի մասերը դասավորի՛ր Դոստոևսկու պատմելու հերթականությամբ։", "Расставь части «Мужика Марея» в том порядке, в каком их рассказывает Достоевский."),
        [
          t("The holiday in the prison camp", "Տոնը տաժանավայրում", "Праздник на каторге"),
          t("The boy hears the cry about a wolf", "Տղան լսում է գայլի մասին ճիչը", "Мальчик слышит крик о волке"),
          t("Marey comforts him", "Մարեյը սիրտ է տալիս նրան", "Марей утешает его"),
          t("The narrator looks at the convicts with new eyes", "Պատմողը նոր հայացքով է նայում տաժանակիրներին", "Рассказчик по-новому смотрит на каторжных"),
        ],
        t("The childhood scene stands inside the prison scene like a light in a dark room.", "Մանկության տեսարանը բանտի տեսարանի մեջ է, ինչպես լույսը մութ սենյակում։", "Сцена детства стоит внутри острожной, как огонёк в тёмной комнате."),
      ),
    ],
    20,
  ),
  lesson(
    "how-to-read-woolf",
    ["How Should One Read a Book? — Virginia Woolf", "Ինչպե՞ս կարդալ գիրքը — Վիրջինիա Վուլֆ", "Как читать книги? — Вирджиния Вулф"],
    {
      en: ["Learn Woolf's two steps of reading", "Practise reading like the writer's fellow worker", "Form and defend your own judgement of a book"],
      hy: ["Ծանոթանալ ընթերցանության երկու քայլին՝ ըստ Վուլֆի", "Սովորել կարդալ որպես գրողի գործընկեր", "Ունենալ և պաշտպանել գրքի մասին սեփական կարծիք"],
      ru: ["Узнать два шага чтения по Вулф", "Поучиться читать как соратник писателя", "Составить и защитить собственное суждение о книге"],
    },
    {
      en: `Virginia Woolf (1882–1941) was an English novelist and one of the great readers of her time. She first gave this essay as a talk at a girls' school in 1926, and later rewrote it for her book *The Second Common Reader* (1932). Here are its main ideas, told in our own words and much shortened. The sentences are ours, not hers.

## The only advice

The title ends with a question mark, and Woolf wants us to see it. She can say how *she* reads. She cannot say how *you* should. If one reader has any advice for another, it is this: do not lean on advice. Trust your own taste, think with your own head, and reach a verdict that is yours.

Once that is settled, she feels free to make suggestions, since nobody will mistake them for orders. A date in history can be checked. Whether one play of Shakespeare's is better than another cannot; no committee will ever decide it for us. A library is one of the few places where no one stands over you, and it would be a pity to let experts in at the door and hand them the keys.

But freedom has a price. A person who waters a rose by flooding half the house is not free, only clumsy. A reader too has to learn where to aim.

## The first step: open the door

We rarely come to a book with empty hands. We bring demands. This novel must be just like life; that poem must be nothing like it; the biography should praise its hero, and the history book should prove that we were right all along. Put the whole load down outside, says Woolf, and half the work is done.

Then go over to the author's side. Do not stand with folded arms and wait for mistakes. For as long as you are reading, be a partner in the work: ask what this person is trying to build, and hand up the bricks. A reader who begins by finding fault gets only the faults. A reader who begins by listening will soon notice, in the very turn of a phrase, that a particular human being is speaking, and that there is no other like this one.

There is a quick way to learn respect for the craft: try it. Think of something small that struck you lately. Two people were arguing under a street lamp, perhaps; the wind was moving the branches; it was funny, and at the same time sad. For a second it all belonged together. Now write it down.

You will see how it falls to pieces in your hands. Which came first, the voices or the light? If you explain the joke, the sadness goes; if you describe the tree, the people have walked away. After an hour you have a page full of crossings-out, and the moment itself has gone.

That is the time to open a great novelist at page one. Defoe takes you along a straight road where one plain fact follows another, and you never ask for more. Jane Austen sits you down in a drawing room, and people give themselves away by the manner in which they talk. Hardy leads you out on to dark open land with the whole sky above it. Three writers, three worlds, and each keeps its own laws. To move from one to the next is almost like changing countries, and it takes effort. No wonder that reading a novel well is an art.

## The second step: shut the book

You might think that when we have understood, we have finished. Woolf says that we are only halfway. So far we have been gathering impressions. Now something has to be made out of them.

Not yet, though! Give the book time. Go for a walk, wash the dishes, sleep. One day, when you are thinking about something else, it will come back by itself, and it will look different: no longer a line of sentences, but a single thing with a shape, as a building has a shape when you have walked far enough away from it. And then you can see whether it is a cathedral or a shed.

At this point we change our seat. While reading we were the author's friend; now we are the judge, and a judge need not be polite. This book took hours of our life. Did it deserve them? Set it beside the best book of the same kind that you know, and be strict.

This is harder than the first step, and again no one will do it for you. Critics can help, but only a reader who comes to them with questions of his own. And what about that small voice inside, which shouts "I love it!" or "I can't bear it!" before we have had time to think? We shall never get rid of it, and we should not want to. It can be educated. Give it many different books, let it compare them, and little by little it will shout less and notice more.

## Why we read

Is all this worth the trouble, if we are never going to be famous critics? Woolf believes that it is. What ordinary readers think does not vanish. It hangs in the air, and writers breathe that air while they are working. Good readers help good books to be written.

But then she smiles and lets this argument go. Nobody really reads in order to be useful. Some things are done for their own sake. She imagines the end of the world, with a long line of generals and statesmen waiting to be given their crowns. At the end of the line come the readers, each holding a book. And God, who is a little jealous of them, remarks to Saint Peter that there is no prize for these people. What could heaven add? They have had their joy already: they loved to read.

## Words to know

- **verdict** — a final judgement.
- **impression** — the feeling or idea that something leaves in you.
- **craft** — skilled work, such as a writer's or a carpenter's.
- **for its own sake** — because the thing is good in itself, not for a profit.

## Think about it

- Remember a book you judged too early. What would have changed if you had given it more time?
- Try her exercise: describe in ten lines a scene you saw in the street today. What was the hardest part?`,
      hy: `Վիրջինիա Վուլֆը (1882–1941) անգլիացի վիպասան էր և իր ժամանակի մեծ ընթերցողներից մեկը։ Այս էսսեն սկզբում եղել է դասախոսություն՝ կարդացված աղջիկների դպրոցում 1926 թվականին, հետո նա վերամշակել է այն «Սովորական ընթերցողի» երկրորդ գրքի համար (1932)։ Այստեղ հիմնական մտքերն են՝ պատմված մեր խոսքերով և խիստ կրճատ։ Նախադասությունները մերն են, ոչ թե նրա։

## Միակ խորհուրդը

Վերնագիրը հարցական նշան ունի, և Վուլֆն ուզում է, որ դա նկատենք։ Նա կարող է ասել, թե ինչպես է կարդում *ինքը*։ Թե ինչպես պիտի կարդաս *դու*, ասել չի կարող։ Եթե մի ընթերցողը մյուսին խորհուրդ ունի տալու, ապա միայն սա. խորհուրդների վրա մի՛ հենվիր։ Վստահի՛ր քո ճաշակին, մտածի՛ր քո գլխով և կայացրո՛ւ քո սեփական վճիռը։

Երբ այս հարցը պարզ է, նա իրեն ազատ է զգում մի քանի միտք առաջարկելու, որովհետև ոչ ոք դրանք հրամանի տեղ չի ընդունի։ Պատմական տարեթիվը կարելի է ստուգել։ Իսկ թե Շեքսպիրի ո՛ր պիեսն է ավելի լավը, ստուգել չի լինի. ոչ մի հանձնաժողով մեր փոխարեն դա չի որոշի։ Գրադարանն այն քիչ տեղերից է, որտեղ գլխիդ վերև ոչ ոք չի կանգնում, և ափսոս կլիներ մասնագետներին ներս թողնել ու բանալիները հանձնել նրանց։

Բայց ազատությունն իր գինն ունի։ Ով մի վարդ ջրելու համար կես տունը ողողում է, ազատ չէ, այլ անշնորհք։ Ընթերցողն էլ պետք է սովորի նշան բռնել։

## Առաջին քայլը. բա՛ց դուռը

Գրքի մոտ հազվադեպ ենք դատարկաձեռն գալիս։ Պահանջներ ենք բերում։ Այս վեպը պետք է ճիշտ կյանքի պես լինի, այն բանաստեղծությունը՝ բոլորովին ոչ, կենսագրությունը պետք է գովի իր հերոսին, իսկ պատմության գիրքը՝ ապացուցի, որ մենք ի սկզբանե ճիշտ էինք։ Այդ ամբողջ բեռը դո՛ւրսը թող, ասում է Վուլֆը, և գործի կեսն արված է։

Հետո անցի՛ր հեղինակի կողմը։ Մի՛ կանգնիր ձեռքերդ ծալած՝ սխալի սպասելով։ Քանի դեռ կարդում ես, նրա գործի ընկերը եղիր. հարցրո՛ւ, թե ինչ է փորձում կառուցել այս մարդը, և աղյուս տուր նրան։ Ով սկսում է թերություններ փնտրելուց, միայն թերություններ էլ գտնում է։ Ով սկսում է լսելուց, շուտով հենց նախադասության շրջվածքի մեջ կնկատի, որ խոսում է մի որոշակի մարդ, և որ նրա նմանը չկա։

Արհեստը հարգել սովորելու արագ միջոց կա՝ ինքդ փորձիր։ Հիշի՛ր մի փոքր բան, որ վերջերս զարմացրել է քեզ։ Ասենք՝ երկու հոգի վիճում էին փողոցի լապտերի տակ, քամին շարժում էր ճյուղերը, ծիծաղելի էր և միաժամանակ տխուր։ Մի վայրկյան այդ ամենը մի ամբողջություն էր։ Հիմա գրի՛ր դա։

Կտեսնես, թե ինչպես է փշրվում ձեռքերիդ մեջ։ Ո՞րն էր սկզբում՝ ձայնե՞րը, թե՞ լույսը։ Եթե կատակը բացատրես, տխրությունը կկորչի, եթե ծառը նկարագրես, մարդիկ արդեն գնացած կլինեն։ Մեկ ժամ անց ունես ջնջումներով լի մի էջ, իսկ բուն ակնթարթը չկա։

Հենց այդ ժամանակ բա՛ց մեծ վիպասանի առաջին էջը։ Դեֆոն տանում է քեզ ուղիղ ճանապարհով, որտեղ մի պարզ փաստին հաջորդում է մյուսը, և ավելին չես էլ ուզում։ Ջեյն Օսթինը նստեցնում է հյուրասենյակում, և մարդիկ մատնում են իրենց հենց խոսելու ձևով։ Հարդին հանում է մութ, բաց դաշտ, որի վրա ամբողջ երկինքն է։ Երեք գրող, երեք աշխարհ, և ամեն մեկն իր օրենքներն ունի։ Մեկից մյուսին անցնելը գրեթե նույնն է, ինչ երկիր փոխելը, և ջանք է պահանջում։ Զարմանալի չէ, որ վեպ լավ կարդալն արվեստ է։

## Երկրորդ քայլը. փակի՛ր գիրքը

Կարող է թվալ, թե հասկացանք, ուրեմն վերջացրինք։ Վուլֆն ասում է, որ միայն ճանապարհի կեսին ենք։ Մինչև հիմա տպավորություններ էինք հավաքում։ Հիմա դրանցից մի բան պետք է ստանալ։

Բայց դեռ ո՛չ։ Գրքին ժամանակ տուր։ Գնա՛ զբոսնելու, ամանները լվա, քնիր։ Մի օր, երբ ուրիշ բանի մասին մտածելիս լինես, գիրքն ինքը կվերադառնա և ուրիշ տեսք կունենա. այլևս ոչ թե նախադասությունների շարք, այլ մեկ ամբողջ բան, որ ձև ունի, ինչպես շենքն է ձև ստանում, երբ բավական հեռանում ես նրանից։ Այդ ժամանակ կտեսնես՝ տաճա՞ր է, թե՞ ցախանոց։

Այստեղ փոխում ենք մեր տեղը։ Կարդալիս հեղինակի ընկերն էինք, հիմա դատավորն ենք, իսկ դատավորը պարտավոր չէ սիրալիր լինել։ Այս գիրքը մեր կյանքից ժամեր վերցրեց։ Արժանի՞ էր դրանց։ Դի՛ր այն նույն տեսակի ամենալավ գրքի կողքին, որ գիտես, և խի՛ստ եղիր։

Սա առաջին քայլից դժվար է, և նորից ոչ ոք քո փոխարեն չի անի։ Քննադատները կարող են օգնել, բայց միայն նրան, ով իր հարցերով է գալիս։ Իսկ ի՞նչ անենք ներսի այն բարակ ձայնին, որը դեռ չմտածած գոռում է՝ «հիանալի՜ է» կամ «տանել չեմ կարո՛ղ»։ Նրանից երբեք չենք ազատվի, և պետք էլ չէ։ Նրան կարելի է կրթել։ Շատ ու տարբեր գրքեր տուր նրան, թող համեմատի, և քիչ-քիչ ավելի քիչ կգոռա և ավելի շատ կնկատի։

## Ինչու ենք կարդում

Արժե՞ այսքան չարչարվել, եթե երբեք հայտնի քննադատ չենք դառնալու։ Վուլֆը կարծում է, որ արժե։ Սովորական ընթերցողների կարծիքն անհետ չի կորչում։ Այն օդի մեջ է, և գրողներն այդ օդն են շնչում աշխատելիս։ Լավ ընթերցողներն օգնում են, որ լավ գրքեր գրվեն։

Բայց հետո նա ժպտում է և մի կողմ դնում այս փաստարկը։ Իրականում ոչ ոք օգտակար լինելու համար չի կարդում։ Կան բաներ, որ անում ենք հենց դրանց համար։ Նա պատկերացնում է աշխարհի վերջը. զորավարներն ու պետական գործիչները երկար հերթ են կանգնել իրենց թագերի համար։ Հերթի վերջում ընթերցողներն են՝ ամեն մեկը մի գիրք ձեռքին։ Եվ Աստված, որ մի քիչ նախանձում է նրանց, սուրբ Պետրոսին ասում է, որ այս մարդկանց համար պարգև չկա։ Ի՞նչ կարող է ավելացնել երկինքը։ Նրանք իրենց ուրախությունն արդեն ստացել են. սիրել են կարդալ։

## Բառարան

- **վճիռ** — վերջնական որոշում, դատողություն։
- **տպավորություն** — զգացում կամ միտք, որ ինչ-որ բան թողնում է քո մեջ։
- **արհեստ** — հմտություն պահանջող գործ, օրինակ՝ գրողի կամ ատաղձագործի։
- **ցախանոց** — վառելափայտ ու հին իրեր պահելու շինություն։

## Մտածի՛ր

- Հիշի՛ր մի գիրք, որի մասին շատ շուտ ես դատել։ Ի՞նչ կփոխվեր, եթե գրքին ավելի շատ ժամանակ տայիր։
- Փորձի՛ր նրա վարժությունը. տասը տողով նկարագրիր այսօր փողոցում տեսածդ մի տեսարան։ Ո՞րն էր ամենադժվարը։`,
      ru: `Вирджиния Вулф (1882–1941) — английская писательница и одна из великих читательниц своего времени. Сначала это эссе было лекцией, прочитанной в школе для девочек в 1926 году, потом она переработала его для второй книги «Обыкновенного читателя» (1932). Здесь даны главные его мысли — нашими словами и очень сокращённо. Фразы наши, а не её.

## Единственный совет

В конце заглавия стоит вопросительный знак, и Вулф хочет, чтобы мы его заметили. Она может сказать, как читает *она*. Как читать *тебе*, она сказать не может. Если у одного читателя и есть совет для другого, то вот какой: не опирайся на советы. Доверяй своему вкусу, думай своей головой и выноси свой собственный приговор.

Когда это решено, она свободно предлагает несколько мыслей: теперь никто не примет их за приказ. Дату в истории можно проверить. А какая пьеса Шекспира лучше, не проверишь: никакая комиссия не решит этого за нас. Библиотека — одно из немногих мест, где никто не стоит у тебя над душой, и жаль было бы впустить туда знатоков и отдать им ключи.

Но у свободы есть цена. Кто, поливая одну розу, затопил полдома, тот не свободен, а просто неуклюж. Читателю тоже надо учиться целиться.

## Шаг первый: открой дверь

Мы редко приходим к книге с пустыми руками. Мы приносим требования. Этот роман должен быть точь-в-точь как жизнь, то стихотворение — ничуть на неё не похоже; биография обязана хвалить героя, а книга по истории — доказать, что мы с самого начала были правы. Оставь весь этот груз снаружи, говорит Вулф, и полдела сделано.

Потом перейди на сторону автора. Не стой, скрестив руки, в ожидании ошибок. Пока читаешь, будь его товарищем по работе: спроси, что этот человек пытается построить, и подавай кирпичи. Кто начинает с поиска недостатков, тот одни недостатки и найдёт. Кто начинает с того, что слушает, скоро заметит в самом повороте фразы: говорит вполне определённый человек, и другого такого нет.

Есть быстрый способ научиться уважать ремесло — попробовать самому. Вспомни какую-нибудь мелочь, которая недавно тебя поразила. Скажем, двое спорили под фонарём, ветер шевелил ветки, было смешно и в то же время грустно. На секунду всё это было одним целым. А теперь запиши.

Увидишь, как оно рассыплется у тебя в руках. Что было раньше — голоса или свет? Объяснишь шутку — уйдёт грусть; опишешь дерево — а люди уже ушли. Через час перед тобой исчёрканная страница, а самого мгновения нет.

Вот тут и открой большого романиста на первой странице. Дефо ведёт тебя по прямой дороге, где за одним простым фактом следует другой, и большего не просишь. Джейн Остин усаживает тебя в гостиной, и люди выдают себя тем, как они разговаривают. Гарди выводит в тёмное открытое поле, над которым всё небо. Три писателя, три мира, и у каждого свои законы. Перейти из одного в другой — почти то же, что сменить страну, и это требует усилия. Неудивительно, что хорошо читать роман — искусство.

## Шаг второй: закрой книгу

Может показаться: поняли — значит, закончили. Вулф говорит, что мы только на полпути. До сих пор мы собирали впечатления. Теперь из них надо что-то сделать.

Но не сейчас! Дай книге время. Погуляй, вымой посуду, поспи. Однажды, когда ты будешь думать совсем о другом, она вернётся сама и будет выглядеть иначе: уже не вереница фраз, а одна вещь, у которой есть форма, — так форма здания видна, когда отойдёшь от него подальше. Тогда и поймёшь, собор это или сарай.

Тут мы пересаживаемся на другое место. Пока читали, мы были другом автора; теперь мы судья, а судья не обязан быть любезным. Эта книга взяла у нас часы жизни. Стоила ли она их? Поставь её рядом с лучшей книгой того же рода, какую знаешь, и будь строг.

Это труднее первого шага, и снова никто не сделает этого за тебя. Критики могут помочь, но лишь тому, кто приходит к ним с собственными вопросами. А как быть с тоненьким голосом внутри, который кричит «обожаю!» или «терпеть не могу!» раньше, чем мы успели подумать? Мы от него никогда не избавимся, да и не нужно. Его можно воспитать. Давай ему много разных книг, пусть сравнивает, и мало-помалу он станет меньше кричать и больше замечать.

## Зачем мы читаем

Стоит ли так трудиться, если знаменитыми критиками нам не стать? Вулф считает, что стоит. То, что думают обычные читатели, не исчезает бесследно. Оно висит в воздухе, а этим воздухом писатели дышат за работой. Хорошие читатели помогают появляться хорошим книгам.

Но потом она улыбается и оставляет этот довод. Никто ведь не читает, чтобы приносить пользу. Есть вещи, которые делают ради них самих. Она воображает конец света: длинная очередь полководцев и государственных мужей ждёт своих венцов. В самом конце стоят читатели, у каждого в руках книга. И Бог, который им немного завидует, замечает святому Петру, что для этих людей награды нет. Что могло бы прибавить небо? Свою радость они уже получили: они любили читать.

## Слова

- **приговор** — здесь: окончательное суждение.
- **впечатление** — чувство или мысль, которые что-то в тебе оставляет.
- **ремесло** — дело, требующее умения, например писательское или столярное.
- **вереница** — длинный ряд, следующий друг за другом.

## Подумай

- Вспомни книгу, о которой судил слишком рано. Что изменилось бы, если бы у книги было больше времени?
- Попробуй её упражнение: опиши в десяти строках сцену, увиденную сегодня на улице. Что оказалось самым трудным?`,
    },
    [
      q(
        t("In 'How Should One Read a Book?', why does Virginia Woolf begin by advising us to take no advice?", "«Ինչպե՞ս կարդալ գիրքը» էսսեում ինչո՞ւ է Վիրջինիա Վուլֆն սկսում խորհուրդ չլսելու խորհրդով։", "Почему Вирджиния Вулф начинает эссе «Как читать книги?» с совета не слушать советов?"),
        [
          t("Independence is the most important quality of a reader", "Անկախությունն ընթերցողի ամենակարևոր հատկությունն է", "Независимость — главное качество читателя"),
          t("She has nothing to say", "Ասելու բան չունի", "Ей нечего сказать"),
          t("She thinks that reading is easy", "Կարծում է, թե կարդալը հեշտ է", "Она считает чтение лёгким делом"),
        ],
        0,
        t("Even her own suggestions are useful only to someone who keeps a free judgement.", "Նույնիսկ իր մտքերն օգտակար են միայն նրան, ով ազատ դատողություն ունի։", "Даже её собственные мысли полезны только тому, кто сохраняет свободу суждения."),
      ),
      q(
        t("According to Virginia Woolf's essay on reading, how should we treat an author while we are reading?", "Ըստ Վիրջինիա Վուլֆի՝ ընթերցանության մասին էսսեի, ինչպե՞ս վերաբերվենք հեղինակին կարդալիս։", "Как, судя по эссе Вирджинии Вулф о чтении, надо относиться к автору, пока читаешь?"),
        [
          t("As an enemy to be caught out", "Որպես թշնամու, որին պետք է բռնացնել", "Как к врагу, которого надо поймать на ошибке"),
          t("As a servant who must please us", "Որպես ծառայի, որը պետք է գոհացնի մեզ", "Как к слуге, который обязан угождать"),
          t("As a fellow worker whose place we try to take", "Որպես գործընկերոջ, որի տեղում փորձում ենք լինել", "Как к соратнику, на чьё место мы стараемся встать"),
          t("As a judge above us", "Որպես մեզնից վեր կանգնած դատավորի", "Как к судье над нами"),
        ],
        2,
        t("Sympathy comes first, for early criticism would close the book to us.", "Նախ գալիս է կարեկցանքը, որովհետև վաղ քննադատությունը կփակեր գիրքը մեր առջև։", "Сначала сочувствие: ранняя критика закрыла бы от нас книгу."),
      ),
      q(
        t("In her essay on reading, why does Virginia Woolf tell us to wait before judging a book?", "Ընթերցանության մասին էսսեում ինչո՞ւ է Վիրջինիա Վուլֆը խորհուրդ տալիս սպասել՝ նախքան գիրքը դատելը։", "Почему в эссе о чтении Вирджиния Вулф советует подождать, прежде чем судить о книге?"),
        [
          t("So that we may forget it", "Որպեսզի մոռանանք այն", "Чтобы её забыть"),
          t("So that it can come back to us as a whole", "Որպեսզի այն մեզ վերադառնա որպես ամբողջություն", "Чтобы она вернулась к нам целиком"),
          t("So that critics can speak first", "Որպեսզի նախ քննադատները խոսեն", "Чтобы первыми высказались критики"),
        ],
        1,
        t("After a while we see the book's whole shape, as we see a building from a distance.", "Որոշ ժամանակ անց տեսնում ենք գրքի ամբողջ ձևը, ինչպես շենքը՝ հեռվից։", "Спустя время видна вся форма книги, как видно издали здание."),
      ),
      q(
        t("What does the ending of Virginia Woolf's 'How Should One Read a Book?', the scene of the Day of Judgement, say about reading?", "Ի՞նչ է ասում ընթերցանության մասին Վիրջինիա Վուլֆի «Ինչպե՞ս կարդալ գիրքը» էսսեի վերջը՝ Դատաստանի օրվա տեսարանը։", "Что говорит о чтении конец эссе Вирджинии Вулф «Как читать книги?», сцена Судного дня?"),
        [
          t("Readers will be punished for wasting time", "Ընթերցողները կպատժվեն ժամանակ վատնելու համար", "Читателей накажут за потерянное время"),
          t("Readers should become lawyers", "Ընթերցողները պետք է իրավագետ դառնան", "Читателям надо становиться юристами"),
          t("Only famous critics deserve a crown", "Միայն հայտնի քննադատներն են թագի արժանի", "Венца достойны лишь знаменитые критики"),
          t("Reading is its own reward", "Ընթերցանությունն ինքնին պարգև է", "Чтение само по себе награда"),
        ],
        3,
        t("Those who have loved reading already have what others hope to receive.", "Ովքեր սիրել են կարդալ, արդեն ունեն այն, ինչ ուրիշները հույս ունեն ստանալու։", "У тех, кто любил читать, уже есть то, что другие надеются получить."),
      ),
    ],
    20,
  ),
];
