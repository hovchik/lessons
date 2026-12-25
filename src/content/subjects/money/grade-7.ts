import { lesson, num, q, t, type CourseSeed } from "../../types";

/*
 * Checked 24 December 2026:
 *   returns within 14 days, Armenia: Law HO-197 on consumer protection, translation-centre.am (HO-197_26062001)
 *   returns, Russia: Law 2300-1, art. 25 (14 days, exchange) and 26.1 (7 days after an online purchase), consultant.ru, 04.rospotrebnadzor.ru
 *   dram coins and notes: cba.am, "Banknotes and coins"
 *   card codes and callers: cbr.ru/faq/information_security
 * Prices and exchange rates in the examples are invented and the lessons say so.
 */

const needsAndWants = lesson(
  "needs-and-wants",
  ["Needs and wants", "Կարիքներ և ցանկություններ", "Нужды и желания"],
  {
    en: ["Tell a need from a want", "Put purchases in order of importance", "Use the waiting rule before buying"],
    hy: ["Տարբերել կարիքը ցանկությունից", "Գնումները դասավորել ըստ կարևորության", "Գնելուց առաջ կիրառել սպասելու կանոնը"],
    ru: ["Отличать нужду от желания", "Расставлять покупки по важности", "Применять правило ожидания перед покупкой"],
  },
  {
    en: `Money is always limited, and wishes are not. That is why every purchase is a choice: if you buy one thing, you do without another. Economists call the thing you gave up the **opportunity cost**.

## What is the difference?

- A **need** is something you cannot live, study or stay healthy without: food, water, warm clothes, medicine, a home, school things.
- A **want** makes life nicer, but you can manage without it: a new game, a second pair of trainers, sweets.

There is nothing bad about wants. Trouble starts when wants eat up the money for needs.

## The same thing can be both

Shoes are a need. The most expensive shoes of a famous brand are a need plus a want. A phone to call your parents may be a need, while this year's newest model is a want. So ask not only "what?" but also "which one?".

~~~sim
sort
Your winter boots are torn and the family is making a shopping list. Need or want?
# Need | Want
- Warm boots in your size = 1
- Medicine the doctor prescribed = 1
- Exercise books for school = 1
- A new case for a phone that already has one = 2
- A paid costume for a game character = 2
- A third pair of headphones = 2
> First the needs, then the wants with the money that is left.
~~~

## Three questions and a pause

1. Do I need it, or do I just want it?
2. Do I already have something that does the same job?
3. What will I not be able to buy if I buy this?

Then use the **waiting rule**: for a small thing wait one day, for an expensive one a week or more. Many wishes simply pass. If the wish is still there, you can plan for it calmly.

## Practice

1. Write down five things you want to buy. Mark each N (need) or W (want).
2. Choose one want and wait a week. Do you still want it?
3. Ask at home which three needs take the most family money.`,
    hy: `Գումարը միշտ սահմանափակ է, իսկ ցանկությունները՝ ոչ։ Դրա համար էլ ամեն գնում ընտրություն է․ մի բան գնելով՝ հրաժարվում ես մեկ ուրիշից։ Տնտեսագետներն այն, ինչից հրաժարվել ես, անվանում են **այլընտրանքային ծախս**։

## Ո՞րն է տարբերությունը

- **Կարիքն** այն է, առանց ինչի հնարավոր չէ ապրել, սովորել կամ առողջ մնալ՝ սնունդ, ջուր, տաք հագուստ, դեղեր, տուն, դպրոցական պարագաներ։
- **Ցանկությունը** կյանքն ավելի հաճելի է դարձնում, բայց առանց դրա էլ կարելի է յոլա գնալ՝ նոր խաղ, երկրորդ զույգ սպորտային կոշիկ, քաղցրավենիք։

Ցանկություններ ունենալը վատ բան չէ։ Խնդիրն սկսվում է այն ժամանակ, երբ ցանկությունները «ուտում են» կարիքների գումարը։

## Նույն իրը կարող է և՛ մեկը լինել, և՛ մյուսը

Կոշիկը կարիք է։ Հայտնի ապրանքանիշի ամենաթանկ կոշիկն արդեն կարիք է՝ գումարած ցանկություն։ Ծնողներիդ զանգելու հեռախոսը կարող է կարիք լինել, իսկ այս տարվա ամենանոր մոդելը ցանկություն է։ Ուրեմն հարցրո՛ւ ոչ միայն «ի՞նչ», այլև «ո՞րը»։

~~~sim
sort
Ձմեռային կոշիկներդ պատռվել են, և ընտանիքը գնումների ցուցակ է կազմում։ Կարի՞ք է, թե՞ ցանկություն։
# Կարիք | Ցանկություն
- Քո չափսի տաք կոշիկ = 1
- Բժշկի նշանակած դեղը = 1
- Տետրեր դպրոցի համար = 1
- Նոր պատյան հեռախոսի համար, որն արդեն ունի պատյան = 2
- Խաղի հերոսի վճարովի զգեստ = 2
- Երրորդ զույգ ականջակալներ = 2
> Սկզբում՝ կարիքները, հետո՝ ցանկությունները՝ մնացած գումարով։
~~~

## Երեք հարց և դադար

1. Սա ինձ պե՞տք է, թե՞ պարզապես ուզում եմ։
2. Արդեն ունե՞մ մի բան, որը նույն գործն է անում։
3. Ի՞նչ չեմ կարողանա գնել, եթե սա գնեմ։

Հետո կիրառի՛ր **սպասելու կանոնը**․ էժան իրի համար սպասի՛ր մեկ օր, թանկի համար՝ մեկ շաբաթ կամ ավելի։ Շատ ցանկություններ պարզապես անցնում են։ Եթե ցանկությունը մնացել է, կարող ես հանգիստ պլանավորել գնումը։

## Առաջադրանքներ

1. Գրի՛ր հինգ բան, որ ուզում ես գնել։ Յուրաքանչյուրի կողքին նշի՛ր՝ կարիք է, թե ցանկություն։
2. Ընտրի՛ր մեկ ցանկություն և մեկ շաբաթ սպասի՛ր։ Դեռ ուզո՞ւմ ես։
3. Տանը հարցրո՛ւ, թե որ երեք կարիքներն են ամենաշատը խլում ընտանիքի գումարից։`,
    ru: `Денег всегда ограниченное количество, а желаний — нет. Поэтому любая покупка — это выбор: купив одно, ты отказываешься от другого. То, от чего пришлось отказаться, экономисты называют **альтернативной стоимостью**.

## В чём разница?

- **Нужда** — то, без чего нельзя жить, учиться или оставаться здоровым: еда, вода, тёплая одежда, лекарства, жильё, школьные принадлежности.
- **Желание** делает жизнь приятнее, но без него можно обойтись: новая игра, вторая пара кроссовок, сладости.

В желаниях нет ничего плохого. Проблемы начинаются, когда они съедают деньги на нужды.

## Одна вещь может быть и тем и другим

Обувь — это нужда. Самая дорогая обувь известной марки — это нужда плюс желание. Телефон, чтобы звонить родителям, может быть нуждой, а самая новая модель этого года — желание. Поэтому спрашивай не только «что?», но и «какое именно?».

~~~sim
sort
Твои зимние ботинки порвались, и семья составляет список покупок. Нужда или желание?
# Нужда | Желание
- Тёплые ботинки твоего размера = 1
- Лекарство, которое выписал врач = 1
- Тетради для школы = 1
- Новый чехол для телефона, у которого чехол уже есть = 2
- Платный костюм для героя игры = 2
- Третья пара наушников = 2
> Сначала нужды, потом желания — на те деньги, что остались.
~~~

## Три вопроса и пауза

1. Мне это нужно или просто хочется?
2. Есть ли у меня вещь, которая делает то же самое?
3. Что я не смогу купить, если куплю это?

Потом примени **правило ожидания**: ради мелочи подожди день, ради дорогой вещи — неделю или дольше. Многие желания просто проходят. Если желание осталось, покупку можно спокойно запланировать.

## Задания

1. Запиши пять вещей, которые хочешь купить. Рядом с каждой отметь: Н (нужда) или Ж (желание).
2. Выбери одно желание и подожди неделю. Всё ещё хочется?
3. Спроси дома, на какие три нужды уходит больше всего семейных денег.`,
  },
  [
    q(t("Which of these is a need?", "Սրանցից ո՞րն է կարիք։", "Что из этого — нужда?"), [t("A paid costume in a game", "Խաղի վճարովի զգեստ", "Платный костюм в игре"), t("A poster for your room", "Պաստառ սենյակի համար", "Плакат в комнату"), t("Medicine prescribed by a doctor", "Բժշկի նշանակած դեղը", "Лекарство, выписанное врачом"), t("A second pair of headphones", "Երկրորդ զույգ ականջակալներ", "Вторая пара наушников")], 2, t("Health is a need; the others make life nicer.", "Առողջությունը կարիք է, մյուսները կյանքն ավելի հաճելի են դարձնում։", "Здоровье — это нужда, остальное делает жизнь приятнее.")),
    q(t("You have money for either a book or a cinema ticket and choose the book. What is the opportunity cost?", "Գումարդ բավականացնում է կա՛մ գրքի, կա՛մ կինոյի տոմսի համար, և ընտրում ես գիրքը։ Ո՞րն է այլընտրանքային ծախսը։", "Денег хватает либо на книгу, либо на билет в кино, и ты выбираешь книгу. Какова альтернативная стоимость?"), [t("The cinema visit you gave up", "Կինո գնալը, որից հրաժարվեցիր", "Поход в кино, от которого ты отказался"), t("The paper in the book", "Գրքի թուղթը", "Бумага, из которой сделана книга"), t("Nothing at all", "Ընդհանրապես ոչինչ", "Вообще ничего")], 0, t("It is the best thing you did without.", "Դա լավագույն տարբերակն է, որից հրաժարվել ես։", "Это лучшее из того, от чего пришлось отказаться.")),
    q(t("Why wait a day or a week before buying something you want?", "Ինչո՞ւ արժե մեկ օր կամ մեկ շաբաթ սպասել, նախքան ցանկալի իրը գնելը։", "Зачем ждать день или неделю перед покупкой желанной вещи?"), [t("Shops always lower prices the next day", "Խանութները հաջորդ օրը միշտ իջեցնում են գները", "Магазины на следующий день всегда снижают цены"), t("Many wishes pass and you see what matters", "Շատ ցանկություններ անցնում են, և տեսնում ես՝ ինչն է կարևոր", "Многие желания проходят, и видно, что действительно важно"), t("It is forbidden to buy at once", "Միանգամից գնելն արգելված է", "Сразу покупать запрещено")], 1, t("The pause lets the first excitement fade.", "Դադարի ընթացքում առաջին ոգևորությունն անցնում է։", "За время паузы первый восторг утихает.")),
    q(t("Your old jacket is too small and winter is coming. What is the wisest choice on a small budget?", "Հին բաճկոնդ փոքրացել է, իսկ ձմեռը մոտենում է։ Ո՞րն է ամենախելամիտ ընտրությունը փոքր բյուջեի դեպքում։", "Старая куртка мала, а скоро зима. Какой выбор разумнее при небольшом бюджете?"), [t("The most famous brand, on credit", "Ամենահայտնի ապրանքանիշը՝ ապառիկով", "Самая известная марка в кредит"), t("No jacket and a new game instead", "Բաճկոնի փոխարեն նոր խաղ", "Вместо куртки новая игра"), t("A thin jacket because it looks good", "Բարակ բաճկոն, որովհետև գեղեցիկ է", "Тонкая куртка, потому что красивая"), t("A warm, simple jacket at a fair price", "Տաք, պարզ բաճկոն՝ ողջամիտ գնով", "Тёплая простая куртка по разумной цене")], 3, t("The need is warmth; the brand is a want.", "Կարիքը տաք մնալն է, ապրանքանիշը՝ ցանկություն։", "Нужда — это тепло, а марка — желание.")),
  ],
);

const pocketMoney = lesson(
  "pocket-money",
  ["Pocket money", "Գրպանի փող", "Карманные деньги"],
  {
    en: ["Agree the rules of pocket money at home", "Keep a simple spending record", "Know which jobs are safe and allowed"],
    hy: ["Տանը պայմանավորվել գրպանի փողի կանոնների շուրջ", "Վարել ծախսերի պարզ գրանցում", "Իմանալ, թե որ աշխատանքներն են անվտանգ և թույլատրելի"],
    ru: ["Договориться дома о правилах карманных денег", "Вести простой учёт трат", "Знать, какая подработка безопасна и разрешена"],
  },
  {
    en: `Pocket money is a small sum you manage yourself. It is a training ground: a mistake with 500 dram is cheap, and it teaches you to avoid a mistake with 500,000.

Not every family gives pocket money, and that is fine. Families have different incomes and habits. You can practise with birthday money or by planning one shopping trip together with your parents.

## Agree the rules

A short, calm talk avoids arguments later. Agree on:

- **how much and how often**: once a week is easier to manage than once a month;
- **what it is for**: snacks and small wishes, or bus fares and school lunches as well;
- **what happens if it runs out**: usually you wait for the next time.

Housework such as washing your own plate is everybody's share, not a paid job. Some families pay for extra work, like washing the car. Decide that together too.

## Write it down for one week

| Day | In | Out | Left |
|---|---|---|---|
| Monday | 2000 | 0 | 2000 |
| Tuesday | 0 | 400 (bun) | 1600 |
| Thursday | 0 | 700 (pen, notebook) | 900 |

A notebook or a notes app is enough. After a week look at it: which spending made you happy, and which had you already forgotten?

~~~sim
safety level=ask
- Before you take any paid work, even from neighbours or online, ask your parents. The law limits work by children and teenagers.
- Never pay a "deposit" to get a job, and never receive other people's money on your card.
- Don't lend large sums, and don't carry all your money with you.
~~~

## Lending to friends

Lend only what you could lose without a quarrel. Agree on the day it comes back. If a classmate **forces** you to give money, that is not a loan. Tell a parent or a teacher straight away.

## Practice

1. Keep a spending record for one week.
2. Find one purchase you regret and one you are glad about.
3. Write your three rules for pocket money and discuss them at home.`,
    hy: `Գրպանի փողը փոքր գումար է, որն ինքդ ես տնօրինում։ Դա մարզադաշտ է․ 500 դրամի սխալն էժան է, բայց սովորեցնում է խուսափել 500 000 դրամի սխալից։

Ոչ բոլոր ընտանիքներն են գրպանի փող տալիս, և դա նորմալ է․ ընտանիքների եկամուտներն ու սովորությունները տարբեր են։ Կարող ես վարժվել ծննդյանդ նվեր ստացած գումարով կամ ծնողներիդ հետ մեկ գնում պլանավորելով։

## Պայմանավորվե՛ք կանոնների շուրջ

Կարճ ու հանգիստ զրույցը հետագա վեճերից կփրկի։ Պայմանավորվե՛ք՝

- **որքան և ինչ հաճախությամբ**․ շաբաթական գումարն ավելի հեշտ է կառավարել, քան ամսականը,
- **ինչի համար է**․ միայն խորտիկների ու փոքր ցանկությունների՞, թե՞ նաև ճանապարհածախսի և նախաճաշի,
- **ինչ է լինում, եթե վերջանում է**․ սովորաբար սպասում ես հաջորդ անգամվան։

Տնային գործերը, օրինակ՝ սեփական ափսեդ լվանալը, բոլորի բաժինն են, ոչ թե վճարովի աշխատանք։ Որոշ ընտանիքներ վճարում են լրացուցիչ գործի համար, օրինակ՝ մեքենան լվանալու։ Դա էլ միասին որոշեք։

## Մեկ շաբաթ գրի՛ առ

| Օր | Մուտք | Ելք | Մնացորդ |
|---|---|---|---|
| Երկուշաբթի | 2000 | 0 | 2000 |
| Երեքշաբթի | 0 | 400 (բուլկի) | 1600 |
| Հինգշաբթի | 0 | 700 (գրիչ, տետր) | 900 |

Բավական է տետրը կամ հեռախոսի նշումները։ Մեկ շաբաթ անց նայի՛ր․ ո՞ր ծախսն է քեզ ուրախացրել, և ո՞րն ես արդեն մոռացել։

~~~sim
safety level=ask
- Որևէ վճարովի աշխատանք վերցնելուց առաջ, նույնիսկ հարևանից կամ համացանցից, հարցրո՛ւ ծնողներիդ։ Օրենքը սահմանափակում է երեխաների և դեռահասների աշխատանքը։
- Երբեք «կանխավճար» մի՛ տուր աշխատանք ստանալու համար և քո քարտին ուրիշի գումար մի՛ ընդունիր։
- Մեծ գումար պարտք մի՛ տուր և ամբողջ փողդ հետդ մի՛ տանիր։
~~~

## Պարտք ընկերներին

Պարտք տուր միայն այնքան, որքան կարող ես կորցնել առանց վեճի։ Պայմանավորվի՛ր վերադարձնելու օրը։ Եթե դասընկերդ **ստիպում է** փող տալ, դա պարտք չէ։ Անմիջապես ասա՛ ծնողիդ կամ ուսուցչիդ։

## Առաջադրանքներ

1. Մեկ շաբաթ գրանցի՛ր ծախսերդ։
2. Գտի՛ր մեկ գնում, որի համար զղջում ես, և մեկը, որով գոհ ես։
3. Գրի՛ր գրպանի փողի քո երեք կանոնները և քննարկի՛ր դրանք տանը։`,
    ru: `Карманные деньги — это небольшая сумма, которой ты распоряжаешься сам. Это тренировка: ошибка на 100 рублей стоит дёшево, зато учит не ошибиться на 100 000.

Не в каждой семье дают карманные деньги, и это нормально: доходы и привычки у всех разные. Можно тренироваться на деньгах, подаренных на день рождения, или спланировать одну покупку вместе с родителями.

## Договоритесь о правилах

Короткий спокойный разговор избавит от споров. Договоритесь:

- **сколько и как часто**: недельной суммой управлять проще, чем месячной;
- **на что эти деньги**: только на перекусы и мелкие желания или ещё на проезд и обеды;
- **что будет, если они кончатся**: обычно надо ждать следующего раза.

Помыть за собой тарелку — это общая обязанность, а не оплачиваемая работа. Некоторые семьи платят за дополнительные дела, например за мытьё машины. Это тоже решите вместе.

## Записывай одну неделю

| День | Приход | Расход | Осталось |
|---|---|---|---|
| Понедельник | 500 | 0 | 500 |
| Вторник | 0 | 80 (булочка) | 420 |
| Четверг | 0 | 150 (ручка, тетрадь) | 270 |

Достаточно тетради или заметок в телефоне. Через неделю посмотри: какая трата тебя порадовала, а о какой ты уже забыл?

~~~sim
safety level=ask
- Прежде чем взяться за любую подработку, даже у соседей или в интернете, спроси родителей. Закон ограничивает работу детей и подростков.
- Никогда не плати «залог», чтобы получить работу, и не принимай на свою карту чужие деньги.
- Не давай в долг большие суммы и не носи с собой все деньги.
~~~

## Долги друзьям

Давай в долг только столько, сколько не жалко потерять без ссоры. Договорись, в какой день вернут. Если одноклассник **заставляет** тебя отдать деньги, это не долг. Сразу расскажи родителям или учителю.

## Задания

1. Одну неделю записывай свои траты.
2. Найди одну покупку, о которой жалеешь, и одну, которой доволен.
3. Напиши три своих правила карманных денег и обсуди их дома.`,
  },
  [
    q(t("What is the main benefit of managing a small sum yourself?", "Ո՞րն է փոքր գումարն ինքնուրույն տնօրինելու գլխավոր օգուտը։", "Какая главная польза от того, что небольшой суммой распоряжаешься сам?"), [t("You learn from cheap mistakes", "Սովորում ես էժան սխալներից", "Учишься на недорогих ошибках"), t("You no longer have to go to school", "Այլևս պետք չէ դպրոց գնալ", "Больше не надо ходить в школу"), t("The money grows by itself", "Գումարն ինքնիրեն աճում է", "Деньги растут сами")], 0, t("Practice with little prepares you for more.", "Փոքր գումարով վարժվելը պատրաստում է մեծին։", "Тренировка на малом готовит к большему.")),
    num(t("You got 2000 dram, spent 400 and then 700. How many dram are left?", "Ստացար 2000 դրամ, ծախսեցիր 400, հետո՝ 700։ Քանի՞ դրամ մնաց։", "Ты получил 2000 драмов, потратил 400, потом 700. Сколько драмов осталось?"), 900, { explanation: t("2000 − 400 − 700 = 900.", "2000 − 400 − 700 = 900։", "2000 − 400 − 700 = 900.") }),
    q(t("A stranger online offers a job but asks you to pay a deposit first. What do you do?", "Համացանցում անծանոթն աշխատանք է առաջարկում, բայց նախ կանխավճար է խնդրում։ Ի՞նչ ես անում։", "Незнакомец в интернете предлагает работу, но сначала просит залог. Что ты сделаешь?"), [t("Pay quickly so nobody else takes it", "Արագ վճարում եմ, որ ուրիշը չվերցնի", "Быстро заплачу, чтобы место не заняли"), t("Ask a friend to pay half", "Խնդրում եմ ընկերոջս կեսը վճարել", "Попрошу друга заплатить половину"), t("Pay nothing and tell my parents", "Ոչինչ չեմ վճարում և ասում եմ ծնողներիս", "Ничего не заплачу и расскажу родителям")], 2, t("Real employers pay you, not the other way round.", "Իսկական գործատուն է քեզ վճարում, ոչ թե հակառակը։", "Настоящий работодатель платит тебе, а не наоборот.")),
    q(t("An older pupil makes you hand over your lunch money every day. What is this?", "Ավագ աշակերտն ամեն օր ստիպում է տալ նախաճաշի փողդ։ Ի՞նչ է սա։", "Старшеклассник каждый день заставляет отдавать деньги на обед. Что это?"), [t("A normal loan", "Սովորական պարտք", "Обычный долг"), t("Taking money by force: tell an adult at once", "Փողի շորթում․ անմիջապես ասա՛ մեծահասակին", "Вымогательство: сразу скажи взрослому"), t("A fee for friendship", "Ընկերության վճար", "Плата за дружбу"), t("A secret you must keep", "Գաղտնիք, որը պետք է պահել", "Тайна, которую надо хранить")], 1, t("It is not your fault, and adults must stop it.", "Դա քո մեղքը չէ, և մեծահասակները պետք է կանգնեցնեն դա։", "Ты не виноват, и взрослые обязаны это остановить.")),
  ],
);

const savingGoal = lesson(
  "saving-goal",
  ["Saving for a goal", "Խնայել նպատակի համար", "Копим на цель"],
  {
    en: ["Set a goal with a sum and a date", "Work out how much to save each week", "Protect savings from yourself and from loss"],
    hy: ["Դնել նպատակ՝ գումարով և ժամկետով", "Հաշվել, թե շաբաթական որքան պետք է խնայել", "Խնայողությունը պաշտպանել ինքդ քեզնից և կորստից"],
    ru: ["Ставить цель с суммой и сроком", "Считать, сколько откладывать в неделю", "Беречь накопления от себя и от потери"],
  },
  {
    en: `"I'll save whatever is left" almost never works, because usually nothing is left. People who save do it the other way round: **first put a part aside, then spend the rest**.

## A goal with numbers

Compare: "I want to save" and "I want a 24,000-dram football in 12 weeks". The second goal has a **thing, a price and a date**, so you can calculate:

> 24,000 ÷ 12 = 2000 dram a week

If you can put aside only 1500 a week, you need 24,000 ÷ 1500 = 16 weeks. You can also choose a cheaper ball or find part of the money another way. The numbers show whether the plan is real.

## Three jars

Divide money as soon as you get it:

| Jar | What for | Example from 5000 dram |
|---|---|---|
| Spend | small things this week | 2500 |
| Save | your goal | 2000 |
| Share or rainy day | a present, an unexpected need | 500 |

The shares are up to you. The habit matters more than the sum.

~~~sim
sort
Does it help you save, or get in the way?
# Helps | Gets in the way
- Putting money aside on the day you get it = 1
- A picture of the goal on the wall = 1
- Marking your progress every week = 1
- Carrying all your savings in your pocket = 2
- Buying "because it is on sale" = 2
- Promising to start next month = 2
> Make saving easy and spending a little harder.
~~~

## Where to keep it

A money box is good for small sums. Larger sums are better with your parents or in a bank account they help you open: cash can be lost, stolen or burnt, and it slowly loses value as prices rise.

~~~sim
safety level=care
- Don't tell people online or outside the family how much you have saved or where it is.
- Nobody honest promises to "double your savings".
~~~

## Practice

1. Choose a goal and write its price and date.
2. Calculate the weekly sum. Is it realistic?
3. Draw a scale of ten steps and colour one in for every tenth you save.`,
    hy: `«Կխնայեմ, ինչ մնա» մոտեցումը գրեթե երբեք չի աշխատում, որովհետև սովորաբար ոչինչ չի մնում։ Խնայողներն անում են հակառակը․ **նախ մի մասը մի կողմ են դնում, հետո ծախսում մնացածը**։

## Թվերով նպատակ

Համեմատի՛ր՝ «ուզում եմ խնայել» և «ուզում եմ 12 շաբաթում գնել 24 000 դրամանոց ֆուտբոլի գնդակ»։ Երկրորդ նպատակն ունի **իր, գին և ժամկետ**, ուստի կարող ես հաշվել՝

> 24 000 ÷ 12 = շաբաթական 2000 դրամ

Եթե կարող ես շաբաթական դնել միայն 1500 դրամ, կպահանջվի 24 000 ÷ 1500 = 16 շաբաթ։ Կարող ես նաև ավելի էժան գնդակ ընտրել կամ գումարի մի մասն այլ կերպ գտնել։ Թվերը ցույց են տալիս՝ պլանն իրական է, թե ոչ։

## Երեք տուփ

Գումարը բաժանի՛ր հենց ստանալու պահին․

| Տուփ | Ինչի համար | Օրինակ՝ 5000 դրամից |
|---|---|---|
| Ծախսել | այս շաբաթվա մանր ծախսեր | 2500 |
| Խնայել | քո նպատակը | 2000 |
| Կիսվել կամ սև օրվա համար | նվեր, անսպասելի կարիք | 500 |

Բաժինները դու ես որոշում։ Սովորությունն ավելի կարևոր է, քան գումարի չափը։

~~~sim
sort
Օգնո՞ւմ է խնայել, թե՞ խանգարում։
# Օգնում է | Խանգարում է
- Գումարը մի կողմ դնել հենց ստացած օրը = 1
- Նպատակի նկարը պատին = 1
- Ամեն շաբաթ նշել առաջընթացը = 1
- Ամբողջ խնայողությունը գրպանում կրել = 2
- Գնել, «որովհետև զեղչ է» = 2
- Խոստանալ, թե կսկսես հաջորդ ամսվանից = 2
> Խնայելը հեշտացրո՛ւ, ծախսելը՝ մի քիչ դժվարացրո՛ւ։
~~~

## Որտե՞ղ պահել

Դրամատուփը հարմար է փոքր գումարների համար։ Մեծ գումարն ավելի լավ է պահել ծնողներիդ մոտ կամ բանկային հաշվին, որը նրանք կօգնեն բացել․ կանխիկը կարող է կորել, գողացվել կամ այրվել, իսկ գների աճի հետ այն կամաց-կամաց արժեզրկվում է։

~~~sim
safety level=care
- Համացանցում կամ ընտանիքից դուրս մի՛ պատմիր, թե որքան ես խնայել և որտեղ է գումարը։
- Ոչ մի ազնիվ մարդ չի խոստանա «կրկնապատկել խնայողությունդ»։
~~~

## Առաջադրանքներ

1. Ընտրի՛ր նպատակ, գրի՛ր դրա գինն ու ժամկետը։
2. Հաշվի՛ր շաբաթական գումարը։ Իրատեսակա՞ն է։
3. Նկարի՛ր տասը աստիճանով սանդղակ և ամեն խնայած տասներորդի համար մեկը գունավորի՛ր։`,
    ru: `«Отложу, что останется» почти никогда не работает, потому что обычно не остаётся ничего. Те, кто умеет копить, делают наоборот: **сначала откладывают часть, а потом тратят остальное**.

## Цель с числами

Сравни: «хочу накопить» и «хочу за 12 недель накопить на мяч за 2400 рублей». Во второй цели есть **вещь, цена и срок**, поэтому можно посчитать:

> 2400 ÷ 12 = 200 рублей в неделю

Если получается откладывать только 150 в неделю, понадобится 2400 ÷ 150 = 16 недель. Можно выбрать мяч подешевле или найти часть денег иначе. Числа показывают, реален ли план.

## Три баночки

Раздели деньги сразу, как получил:

| Баночка | На что | Пример: из 500 рублей |
|---|---|---|
| Тратить | мелочи на этой неделе | 250 |
| Копить | твоя цель | 200 |
| Делиться или на чёрный день | подарок, неожиданная нужда | 50 |

Доли выбираешь ты. Привычка важнее суммы.

~~~sim
sort
Помогает копить или мешает?
# Помогает | Мешает
- Откладывать деньги в тот же день, когда получил = 1
- Картинка с целью на стене = 1
- Каждую неделю отмечать успехи = 1
- Носить все накопления в кармане = 2
- Покупать, «потому что скидка» = 2
- Обещать начать со следующего месяца = 2
> Сделай так, чтобы копить было легко, а тратить — чуть труднее.
~~~

## Где хранить

Копилка хороша для небольших сумм. Крупные лучше отдать на хранение родителям или положить на банковский счёт, который они помогут открыть: наличные можно потерять, их могут украсть, они могут сгореть, а с ростом цен они понемногу дешевеют.

~~~sim
safety level=care
- Не рассказывай в интернете и чужим людям, сколько ты накопил и где лежат деньги.
- Ни один честный человек не обещает «удвоить твои накопления».
~~~

## Задания

1. Выбери цель, запиши её цену и срок.
2. Посчитай сумму на неделю. Это реально?
3. Нарисуй шкалу из десяти делений и закрашивай по одному за каждую накопленную десятую часть.`,
  },
  [
    num(t("A scooter costs 30,000 dram and you save 2500 a week. How many weeks do you need?", "Ինքնագլորն արժե 30 000 դրամ, իսկ դու շաբաթական խնայում ես 2500։ Քանի՞ շաբաթ է պետք։", "Самокат стоит 30 000 драмов, а ты откладываешь 2500 в неделю. Сколько недель нужно?"), 12, { explanation: t("30,000 ÷ 2500 = 12.", "30 000 ÷ 2500 = 12։", "30 000 ÷ 2500 = 12.") }),
    q(t("Which is the clearest saving goal?", "Խնայելու ո՞ր նպատակն է ամենահստակը։", "Какая цель накоплений самая чёткая?"), [t("I want to be rich", "Ուզում եմ հարուստ լինել", "Хочу быть богатым"), t("I will save something one day", "Մի օր մի բան կխնայեմ", "Когда-нибудь что-нибудь отложу"), t("I will save 10,000 dram for a backpack by 1 September", "Մինչև սեպտեմբերի 1-ը կխնայեմ 10 000 դրամ՝ ուսապարկի համար", "К 1 сентября накоплю 10 000 драмов на рюкзак")], 2, t("It names the thing, the sum and the date.", "Նշված են իրը, գումարը և ժամկետը։", "Названы вещь, сумма и срок.")),
    q(t("When is it best to put savings aside?", "Ե՞րբ է ամենաճիշտը գումարը մի կողմ դնել։", "Когда лучше всего откладывать деньги?"), [t("As soon as you get the money", "Հենց գումարը ստանալիս", "Сразу, как получил деньги"), t("At the end, if something is left", "Վերջում, եթե բան մնա", "В конце, если что-то останется"), t("Only on your birthday", "Միայն ծննդյանդ օրը", "Только в день рождения"), t("After borrowing from a friend", "Ընկերոջից պարտք վերցնելուց հետո", "После того, как занял у друга")], 0, t("What is put aside first is not spent by accident.", "Նախապես մի կողմ դրածը պատահաբար չես ծախսի։", "Отложенное сразу не потратишь случайно.")),
    q(t("Someone online promises to double your savings in a day. What is it?", "Համացանցում մեկը խոստանում է մեկ օրում կրկնապատկել խնայողությունդ։ Ի՞նչ է սա։", "Кто-то в интернете обещает удвоить твои накопления за день. Что это?"), [t("A good chance for young people", "Լավ հնարավորություն երիտասարդների համար", "Хороший шанс для молодёжи"), t("A scam", "Խարդախություն", "Мошенничество"), t("Ordinary bank interest", "Սովորական բանկային տոկոս", "Обычный банковский процент")], 1, t("Fast money without risk does not exist.", "Արագ և առանց ռիսկի փող գոյություն չունի։", "Быстрых денег без риска не бывает.")),
  ],
);

const dramAndRouble = lesson(
  "dram-and-rouble",
  ["Dram and rouble: money of two countries", "Դրամ և ռուբլի․ երկու երկրի փողը", "Драм и рубль: деньги двух стран"],
  {
    en: ["Name the coins and notes of the dram", "Convert a price with an exchange rate", "Check the change you are given"],
    hy: ["Անվանել դրամի մետաղադրամներն ու թղթադրամները", "Գինը փոխարկել փոխարժեքով", "Ստուգել ստացած մանրը"],
    ru: ["Называть монеты и купюры драма", "Пересчитывать цену по курсу", "Проверять сдачу"],
  },
  {
    en: `In Armenia people pay in **drams** (֏, code AMD), in Russia in **roubles** (₽, code RUB). A rouble is divided into 100 kopecks. A dram is officially divided into 100 luma, but luma are no longer used in shops.

## What is in the wallet

Dram coins are 10, 20, 50, 100, 200 and 500. Notes you meet every day start at 1000 dram and go through 2000, 5000, 10,000 and 20,000 to 50,000. Only the **central bank** of a country may issue its money: the Central Bank of Armenia for drams and the Bank of Russia for roubles.

## Why the numbers look so different

A bun may cost 250 dram and 50 roubles. That does not mean it is five times dearer in Armenia: the units are different, like centimetres and metres. To compare, you need the **exchange rate**: how much of one currency you give for one unit of another.

Take an invented rate: 1 rouble = 5 dram. Then

> 50 roubles × 5 = 250 dram
>
> 1000 dram ÷ 5 = 200 roubles

The real rate changes every day. The official one is on the central bank's website.

## Two rates at the exchange desk

A bank or exchange office shows two numbers. It **buys** roubles from you cheaper, for example at 4.9 dram, and **sells** them dearer, for example at 5.1. The difference is its income. So changing money back and forth always costs you something.

~~~sim
safety level=care
- Change money only in a bank or a licensed exchange office, together with an adult. Never in the street.
- Count notes and change before you leave the counter, calmly and without hurrying.
- If a note seems strange, don't try to pass it on. Show it to an adult or a bank.
~~~

## Fast change check

Count **up** from the price. The price is 1350, you gave 2000: 1350 + 50 = 1400, + 600 = 2000. The change is 650 dram.

## Practice

1. Find today's official rate on the central bank's site and convert the price of your favourite snack.
2. Lay out 1880 dram with the fewest notes and coins.
3. Next time you pay in cash, count the change by counting up.`,
    hy: `Հայաստանում վճարում են **դրամով** (֏, կոդը՝ AMD), Ռուսաստանում՝ **ռուբլով** (₽, կոդը՝ RUB)։ Մեկ ռուբլին հավասար է 100 կոպեկի։ Դրամը պաշտոնապես բաժանվում է 100 լումայի, բայց խանութներում լումա այլևս չեն օգտագործում։

## Ի՞նչ կա դրամապանակում

Մետաղադրամներն են՝ 10, 20, 50, 100, 200 և 500 դրամ։ Ամեն օր հանդիպող թղթադրամներն սկսվում են 1000 դրամից, ապա՝ 2000, 5000, 10 000, 20 000 և 50 000։ Երկրի փողը կարող է թողարկել միայն նրա **կենտրոնական բանկը**՝ դրամը՝ Հայաստանի կենտրոնական բանկը, ռուբլին՝ Ռուսաստանի բանկը։

## Ինչո՞ւ են թվերն այդքան տարբեր

Բուլկին կարող է արժենալ 250 դրամ և 50 ռուբլի։ Դա չի նշանակում, որ Հայաստանում այն հինգ անգամ թանկ է․ պարզապես միավորներն են տարբեր, ինչպես սանտիմետրն ու մետրը։ Համեմատելու համար պետք է **փոխարժեքը**՝ որքան ես տալիս մի արժույթից մյուսի մեկ միավորի դիմաց։

Վերցնենք հորինված փոխարժեք՝ 1 ռուբլի = 5 դրամ։ Այդ դեպքում՝

> 50 ռուբլի × 5 = 250 դրամ
>
> 1000 դրամ ÷ 5 = 200 ռուբլի

Իրական փոխարժեքն ամեն օր փոխվում է։ Պաշտոնականը կարող ես տեսնել կենտրոնական բանկի կայքում։

## Երկու փոխարժեք փոխանակման կետում

Բանկը կամ փոխանակման կետը երկու թիվ է ցույց տալիս։ Քեզնից ռուբլին **առնում է** ավելի էժան, օրինակ՝ 4,9 դրամով, և **վաճառում է** ավելի թանկ, օրինակ՝ 5,1 դրամով։ Տարբերությունը նրա եկամուտն է։ Ուրեմն փողն այս ու այն կողմ փոխանակելիս միշտ մի բան կորցնում ես։

~~~sim
safety level=care
- Փող փոխանակի՛ր միայն բանկում կամ լիցենզավորված փոխանակման կետում՝ մեծահասակի հետ։ Երբեք՝ փողոցում։
- Թղթադրամներն ու մանրը հաշվի՛ր վաճառասեղանից չհեռացած՝ հանգիստ, առանց շտապելու։
- Եթե թղթադրամը տարօրինակ է թվում, մի՛ փորձիր ուրիշին տալ։ Ցո՛ւյց տուր մեծահասակին կամ բանկին։
~~~

## Մանրի արագ ստուգում

Հաշվի՛ր գնից **դեպի վեր**։ Գինը 1350 է, տվել ես 2000․ 1350 + 50 = 1400, + 600 = 2000։ Մանրը 650 դրամ է։

## Առաջադրանքներ

1. Կենտրոնական բանկի կայքում գտի՛ր այսօրվա պաշտոնական փոխարժեքը և փոխարկի՛ր սիրելի խորտիկիդ գինը։
2. 1880 դրամը կազմի՛ր հնարավորինս քիչ թղթադրամներով և մետաղադրամներով։
3. Հաջորդ անգամ կանխիկ վճարելիս մանրը ստուգի՛ր՝ դեպի վեր հաշվելով։`,
    ru: `В Армении платят **драмами** (֏, код AMD), в России — **рублями** (₽, код RUB). В рубле 100 копеек. Драм официально делится на 100 лум, но в магазинах лумами уже не пользуются.

## Что в кошельке

Монеты драма — 10, 20, 50, 100, 200 и 500. Купюры, которые встречаются каждый день, начинаются с 1000 драмов, дальше 2000, 5000, 10 000, 20 000 и 50 000. Выпускать деньги страны может только её **центральный банк**: драмы — Центральный банк Армении, рубли — Банк России.

## Почему числа такие разные

Булочка может стоить 250 драмов и 50 рублей. Это не значит, что в Армении она в пять раз дороже: просто единицы разные, как сантиметры и метры. Чтобы сравнить, нужен **обменный курс**: сколько одной валюты отдают за единицу другой.

Возьмём придуманный курс: 1 рубль = 5 драмов. Тогда

> 50 рублей × 5 = 250 драмов
>
> 1000 драмов ÷ 5 = 200 рублей

Настоящий курс меняется каждый день. Официальный можно посмотреть на сайте центрального банка.

## Два курса в обменном пункте

Банк показывает два числа. Он **покупает** у тебя рубли дешевле, например по 4,9 драма, а **продаёт** дороже, например по 5,1. Разница — его доход. Поэтому, меняя деньги туда и обратно, ты всегда что-то теряешь.

~~~sim
safety level=care
- Меняй деньги только в банке или в пункте обмена с лицензией и вместе со взрослым. Никогда — на улице.
- Пересчитывай купюры и сдачу, не отходя от кассы, спокойно и без спешки.
- Если купюра кажется странной, не пытайся её кому-то отдать. Покажи взрослому или в банке.
~~~

## Быстрая проверка сдачи

Считай от цены **вверх**. Цена 1350, ты дал 2000: 1350 + 50 = 1400, + 600 = 2000. Сдача — 650 драмов.

## Задания

1. Найди на сайте центрального банка сегодняшний официальный курс и пересчитай цену любимого перекуса.
2. Набери 1880 драмов наименьшим числом купюр и монет.
3. Когда в следующий раз будешь платить наличными, проверь сдачу счётом вверх.`,
  },
  [
    q(t("Who may issue a country's banknotes?", "Ո՞վ կարող է թողարկել երկրի թղթադրամները։", "Кто может выпускать банкноты страны?"), [t("Any large shop", "Ցանկացած խոշոր խանութ", "Любой крупный магазин"), t("Its central bank", "Երկրի կենտրոնական բանկը", "Её центральный банк"), t("Every commercial bank", "Յուրաքանչյուր առևտրային բանկ", "Каждый коммерческий банк"), t("The city hall", "Քաղաքապետարանը", "Мэрия")], 1, t("The Central Bank of Armenia issues drams, the Bank of Russia issues roubles.", "Դրամը թողարկում է Հայաստանի կենտրոնական բանկը, ռուբլին՝ Ռուսաստանի բանկը։", "Драмы выпускает Центральный банк Армении, рубли — Банк России.")),
    num(t("At an example rate of 1 rouble = 5 dram, how many dram is 300 roubles?", "Եթե, օրինակ, 1 ռուբլի = 5 դրամ, քանի՞ դրամ է 300 ռուբլին։", "Если, например, 1 рубль = 5 драмов, сколько драмов в 300 рублях?"), 1500, { explanation: t("300 × 5 = 1500.", "300 × 5 = 1500։", "300 × 5 = 1500.") }),
    q(t("An exchange office buys roubles at 4.9 dram and sells them at 5.1. Why are the numbers different?", "Փոխանակման կետը ռուբլին առնում է 4,9 դրամով և վաճառում 5,1 դրամով։ Ինչո՞ւ են թվերը տարբեր։", "Обменный пункт покупает рубли по 4,9 драма, а продаёт по 5,1. Почему числа разные?"), [t("One of them is a mistake", "Մեկը սխալ է գրված", "Одно из них — ошибка"), t("It depends on your age", "Կախված է քո տարիքից", "Это зависит от возраста"), t("The difference is the office's income", "Տարբերությունը փոխանակման կետի եկամուտն է", "Разница — доход обменного пункта")], 2, t("That is why changing money back and forth costs you.", "Դրա համար էլ փողն այս ու այն կողմ փոխանակելիս կորցնում ես։", "Поэтому, меняя деньги туда и обратно, ты теряешь.")),
    q(t("You pay 1000 dram for something that costs 720. What change is right?", "720 դրամանոց իրի համար տալիս ես 1000 դրամ։ Որքա՞ն մանր պետք է ստանաս։", "Ты платишь 1000 драмов за вещь ценой 720. Какой должна быть сдача?"), [t("280 dram", "280 դրամ", "280 драмов"), t("320 dram", "320 դրամ", "320 драмов"), t("380 dram", "380 դրամ", "380 драмов")], 0, t("720 + 80 = 800, + 200 = 1000: 280 in all.", "720 + 80 = 800, + 200 = 1000․ ընդամենը 280։", "720 + 80 = 800, + 200 = 1000: всего 280.")),
  ],
);

const comparePrices = lesson(
  "compare-prices",
  ["Comparing prices", "Գների համեմատություն", "Сравниваем цены"],
  {
    en: ["Calculate the price of one unit", "Work out a real discount", "Know what makes up a price"],
    hy: ["Հաշվել մեկ միավորի գինը", "Հաշվել իրական զեղչը", "Իմանալ, թե ինչից է կազմված գինը"],
    ru: ["Считать цену за единицу", "Вычислять настоящую скидку", "Знать, из чего складывается цена"],
  },
  {
    en: `Two bottles of the same juice: 1 litre for 900 dram, 1.5 litres for 1200. Which is the better buy? The bigger number on the label does not answer the question. The **price per unit** does.

## Price per unit

> Price per unit = price ÷ amount

- 900 ÷ 1 = 900 dram a litre
- 1200 ÷ 1.5 = 800 dram a litre

The large bottle is cheaper per litre. But only if you drink it all! If half goes sour, you paid 1200 for 0.75 litre, which is 1600 a litre. Cheap things you throw away are expensive.

Large packs are not always the better deal either, so check the small print on the shelf label. Shops often show the price per kilogram or litre there.

## What is inside a price?

A loaf's price covers flour, energy, bakers' wages, transport, the shop's rent, taxes and the owner's profit. When fuel or flour gets dearer, the loaf does too. A price also rises when many people want something that is scarce, and falls when there is plenty: that is why tomatoes are cheaper in August than in January.

## Is the discount real?

A 20% discount on 10,000 dram:

> 10,000 × 20 ÷ 100 = 2000 off, so you pay 8000

Look at the **final price**, not at the percent. "−50%" from an invented old price can be dearer than the normal price next door. And "3 for the price of 2" helps only if you need three.

~~~sim
sort
Good reason to buy, or a trap?
# Good reason | Trap
- It is on my list and cheaper per kilogram = 1
- I compared the price in three shops = 1
- I need it now and the final price is lower than usual = 1
- The label says −70%, although I don't need it = 2
- "Only today!" = 2
- A giant pack that will spoil before we eat it = 2
> A discount saves money only on things you were going to buy anyway.
~~~

## Practice

1. At a shop, find two sizes of one product and calculate the price per 100 g.
2. Find the same item in two shops or online stores. How big is the difference?
3. Calculate 15% off 8000 dram.`,
    hy: `Նույն հյութի երկու շիշ՝ 1 լիտրը 900 դրամ, 1,5 լիտրը՝ 1200։ Ո՞րն է ավելի ձեռնտու։ Պիտակի մեծ թիվը պատասխան չի տալիս։ Պատասխանը տալիս է **մեկ միավորի գինը**։

## Մեկ միավորի գինը

> Միավորի գին = գին ÷ քանակ

- 900 ÷ 1 = 900 դրամ մեկ լիտրը
- 1200 ÷ 1,5 = 800 դրամ մեկ լիտրը

Մեծ շշի լիտրն ավելի էժան է։ Բայց միայն եթե ամբողջը խմես։ Եթե կեսը փչանա, 0,75 լիտրի համար վճարած կլինես 1200, այսինքն՝ լիտրը 1600 դրամ։ Էժան իրը, որը դեն ես նետում, թանկ է։

Մեծ փաթեթը միշտ չէ, որ ավելի ձեռնտու է, ուստի կարդա՛ գնապիտակի մանր տառերը․ խանութներն այնտեղ հաճախ նշում են կիլոգրամի կամ լիտրի գինը։

## Ի՞նչ կա գնի մեջ

Հացի գնի մեջ մտնում են ալյուրը, էներգիան, հացթուխների աշխատավարձը, փոխադրումը, խանութի վարձը, հարկերը և սեփականատիրոջ շահույթը։ Երբ թանկանում է վառելիքը կամ ալյուրը, թանկանում է նաև հացը։ Գինը բարձրանում է նաև այն ժամանակ, երբ շատերն են ուզում մի բան, որը քիչ է, և իջնում է, երբ այն շատ է․ դրա համար էլ օգոստոսին լոլիկն ավելի էժան է, քան հունվարին։

## Զեղչն իրակա՞ն է

20% զեղչ 10 000 դրամից՝

> 10 000 × 20 ÷ 100 = 2000 դրամ զեղչ, վճարում ես 8000

Նայի՛ր **վերջնական գնին**, ոչ թե տոկոսին։ Հորինված հին գնից «−50%»-ը կարող է ավելի թանկ լինել, քան հարևան խանութի սովորական գինը։ Իսկ «3-ը՝ 2-ի գնով» առաջարկն օգտակար է միայն այն դեպքում, երբ քեզ երեքն է պետք։

~~~sim
sort
Գնելու լավ պատճա՞ռ է, թե՞ թակարդ։
# Լավ պատճառ | Թակարդ
- Իմ ցուցակում կա, և կիլոգրամն ավելի էժան է = 1
- Գինը համեմատել եմ երեք խանութում = 1
- Հիմա պետք է, և վերջնական գինը սովորականից ցածր է = 1
- Գրված է −70%, թեև ինձ պետք չէ = 2
- «Միայն այսօր» = 2
- Հսկա փաթեթ, որը կփչանա, մինչև ուտենք = 2
> Զեղչը գումար է խնայում միայն այն իրերի վրա, որոնք առանց այն էլ գնելու էիր։
~~~

## Առաջադրանքներ

1. Խանութում գտի՛ր նույն ապրանքի երկու չափսը և հաշվի՛ր 100 գրամի գինը։
2. Նույն իրը գտի՛ր երկու խանութում կամ առցանց խանութում։ Որքա՞ն է տարբերությունը։
3. Հաշվի՛ր 8000 դրամի 15% զեղչը։`,
    ru: `Две бутылки одного сока: 1 литр за 180 рублей и 1,5 литра за 240. Что выгоднее? Крупная цифра на ценнике не отвечает на вопрос. Отвечает **цена за единицу**.

## Цена за единицу

> Цена за единицу = цена ÷ количество

- 180 ÷ 1 = 180 рублей за литр
- 240 ÷ 1,5 = 160 рублей за литр

В большой бутылке литр дешевле. Но только если выпить всё! Если половина скиснет, ты заплатишь 240 за 0,75 литра, то есть 320 за литр. Дешёвое, которое выбросили, — это дорого.

Большая упаковка выгоднее не всегда, поэтому читай мелкий шрифт на ценнике: там часто указана цена за килограмм или литр.

## Что внутри цены?

В цену батона входят мука, энергия, зарплата пекарей, перевозка, аренда магазина, налоги и прибыль владельца. Когда дорожает топливо или мука, дорожает и хлеб. Цена растёт и тогда, когда многим нужно то, чего мало, и падает, когда этого много: поэтому в августе помидоры дешевле, чем в январе.

## Настоящая ли скидка?

Скидка 20% с 2000 рублей:

> 2000 × 20 ÷ 100 = 400 скидки, ты платишь 1600

Смотри на **итоговую цену**, а не на процент. «−50%» от придуманной старой цены может оказаться дороже обычной цены в соседнем магазине. А «3 по цене 2» выгодно, только если нужны три.

~~~sim
sort
Хороший повод купить или ловушка?
# Хороший повод | Ловушка
- Это есть в моём списке, и килограмм дешевле = 1
- Я сравнил цену в трёх магазинах = 1
- Нужно сейчас, и итоговая цена ниже обычной = 1
- На ценнике −70%, хотя мне это не нужно = 2
- «Только сегодня!» = 2
- Огромная упаковка, которая испортится раньше, чем мы её съедим = 2
> Скидка экономит деньги только на том, что ты и так собирался купить.
~~~

## Задания

1. Найди в магазине один товар в двух размерах и посчитай цену за 100 г.
2. Найди одну и ту же вещь в двух магазинах или на двух сайтах. Велика ли разница?
3. Посчитай скидку 15% с 1600 рублей.`,
  },
  [
    num(t("Rice costs 1500 dram for 2.5 kg. How many dram is one kilogram?", "2,5 կգ բրինձն արժե 1500 դրամ։ Քանի՞ դրամ է մեկ կիլոգրամը։", "2,5 кг риса стоят 1500 драмов. Сколько драмов стоит килограмм?"), 600, { explanation: t("1500 ÷ 2.5 = 600.", "1500 ÷ 2,5 = 600։", "1500 ÷ 2,5 = 600.") }),
    q(t("A jacket costs 20,000 with 25% off. How much do you pay?", "Բաճկոնն արժե 20 000, զեղչը 25% է։ Որքա՞ն կվճարես։", "Куртка стоит 20 000, скидка 25%. Сколько ты заплатишь?"), [t("19,975", "19 975", "19 975"), t("5000", "5000", "5000"), t("17,500", "17 500", "17 500"), t("15,000", "15 000", "15 000")], 3, t("25% of 20,000 is 5000; 20,000 − 5000 = 15,000.", "20 000-ի 25%-ը 5000 է․ 20 000 − 5000 = 15 000։", "25% от 20 000 — это 5000; 20 000 − 5000 = 15 000.")),
    q(t("When does a giant pack cost you more, even with a low price per kilogram?", "Ե՞րբ է հսկա փաթեթն ավելի թանկ նստում, նույնիսկ եթե կիլոգրամն էժան է։", "Когда огромная упаковка обходится дороже, даже если килограмм дешёвый?"), [t("When part of it spoils and is thrown away", "Երբ մի մասը փչանում է և դեն է նետվում", "Когда часть портится и её выбрасывают"), t("When the pack is blue", "Երբ փաթեթը կապույտ է", "Когда упаковка синяя"), t("When you pay by card", "Երբ վճարում ես քարտով", "Когда платишь картой")], 0, t("You paid for food nobody ate.", "Վճարել ես սննդի համար, որը ոչ ոք չկերավ։", "Ты заплатил за еду, которую никто не съел.")),
    q(t("Why are local tomatoes usually cheaper in August than in January?", "Ինչո՞ւ է տեղական լոլիկն օգոստոսին սովորաբար ավելի էժան, քան հունվարին։", "Почему местные помидоры в августе обычно дешевле, чем в январе?"), [t("People stop eating them in summer", "Ամռանը մարդիկ լոլիկ չեն ուտում", "Летом их перестают есть"), t("There are many of them in season", "Սեզոնին դրանք շատ են", "В сезон их много"), t("Prices fall by law in August", "Օրենքով օգոստոսին գներն իջնում են", "В августе цены снижают по закону")], 1, t("When supply is large, the price falls.", "Երբ առաջարկը մեծ է, գինն իջնում է։", "Когда предложение большое, цена падает.")),
  ],
);

const advertisingTricks = lesson(
  "advertising-tricks",
  ["How advertising persuades you", "Ինչպես է գովազդը համոզում քեզ", "Как реклама тебя убеждает"],
  {
    en: ["Recognise common advertising tricks", "Spot hidden advertising by bloggers", "Notice how games ask for money"],
    hy: ["Ճանաչել գովազդի տարածված հնարքները", "Նկատել բլոգերների թաքնված գովազդը", "Նկատել, թե ինչպես են խաղերը գումար խնդրում"],
    ru: ["Узнавать частые приёмы рекламы", "Замечать скрытую рекламу у блогеров", "Видеть, как игры просят деньги"],
  },
  {
    en: `Advertising is not evil: it tells people that a product exists. But its job is to make you buy, not to help you choose. When you know its tricks, the choice is yours again.

## The favourite tricks

- **Hurry**: "only 2 left", "the offer ends in 10 minutes". You are not given time to think.
- **Everyone has it**: "a million teenagers have chosen". Your needs may still be different.
- **A star's face**: a footballer drinks the lemonade in the advert because he is paid.
- **The 999 price**: 9990 seems much less than 10,000, though the difference is 10 dram.
- **A beautiful picture**: the burger in the photo is prepared for a camera, not for lunch.
- **"Free"**: the first month is free, then money is taken automatically.

## Hidden advertising

A blogger says "I love this cream" and it looks like advice from a friend. Look for words like "ad", "partner", "sponsored" or a promo code. If the blogger earns from your purchase, it is advertising, even if it sounds sincere.

## Shops and games

In a shop, sweets lie by the till, where you wait and get bored, and everyday goods such as milk are often at the far end. In games you buy crystals or coins, not a thing with a price, so it is harder to see how much real money has gone. A box with a random prize is built like a lottery: you never know what you will get.

~~~sim
safety level=ask
- Ask your parents before any purchase in a game or app, and never save their card in your account yourself.
- Before a "free trial", find out together when payment starts and how to cancel.
~~~

~~~sim
sort
Information or a trick?
# Information | Trick
- Weight 200 g, best before 12 May = 1
- Made of 100% cotton = 1
- Two-year guarantee, conditions on the site = 1
- Real winners choose only this = 2
- Everybody in your class already has one = 2
- Hurry, 5 minutes left! = 2
> Information can be checked. A trick works on feelings.
~~~

## Practice

1. Count the adverts you meet in one hour online.
2. Choose one advert. What does it promise, and what does it not say?
3. Rewrite an advert honestly in two sentences.`,
    hy: `Գովազդը չարիք չէ․ այն հայտնում է, որ ապրանքը գոյություն ունի։ Բայց նրա գործն է ստիպել, որ գնես, ոչ թե օգնել, որ ընտրես։ Երբ գիտես հնարքները, ընտրությունը նորից քոնն է։

## Սիրելի հնարքները

- **Շտապեցնել**․ «մնացել է 2 հատ», «առաջարկն ավարտվում է 10 րոպեից»։ Քեզ մտածելու ժամանակ չեն տալիս։
- **Բոլորն ունեն**․ «միլիոն դեռահաս արդեն ընտրել է»։ Բայց քո կարիքները կարող են ուրիշ լինել։
- **Հայտնի դեմք**․ գովազդի ֆուտբոլիստը լիմոնադ է խմում, որովհետև նրան վճարում են։
- **999-ի գինը**․ 9990-ը շատ ավելի քիչ է թվում, քան 10 000-ը, թեև տարբերությունը 10 դրամ է։
- **Գեղեցիկ նկար**․ լուսանկարի բուրգերը պատրաստված է տեսախցիկի, ոչ թե ճաշի համար։
- **«Անվճար»**․ առաջին ամիսն անվճար է, հետո գումարն ինքնաբերաբար գանձվում է։

## Թաքնված գովազդ

Բլոգերն ասում է՝ «սիրում եմ այս քսուքը», և թվում է, թե ընկերոջ խորհուրդ է։ Փնտրի՛ր «գովազդ», «գործընկեր», «հովանավոր» բառերը կամ պրոմոկոդ։ Եթե բլոգերը քո գնումից գումար է ստանում, դա գովազդ է, որքան էլ անկեղծ հնչի։

## Խանութներ և խաղեր

Խանութում քաղցրավենիքը դրամարկղի մոտ է, որտեղ սպասում ես ու ձանձրանում, իսկ ամենօրյա ապրանքները, օրինակ՝ կաթը, հաճախ ամենահեռու անկյունում են։ Խաղերում գնում ես բյուրեղներ կամ մետաղադրամներ, ոչ թե գին ունեցող իր, ուստի դժվար է տեսնել, թե որքան իրական փող է գնացել։ Պատահական մրցանակով տուփը վիճակախաղի նման է կառուցված․ երբեք չգիտես՝ ինչ կստանաս։

~~~sim
safety level=ask
- Խաղում կամ հավելվածում ցանկացած գնումից առաջ հարցրո՛ւ ծնողներիդ և երբեք ինքդ մի՛ պահպանիր նրանց քարտը քո հաշվում։
- «Անվճար փորձաշրջանից» առաջ միասին պարզե՛ք, թե երբ է սկսվում վճարումը և ինչպես հրաժարվել։
~~~

~~~sim
sort
Տեղեկությո՞ւն է, թե՞ հնարք։
# Տեղեկություն | Հնարք
- Քաշը՝ 200 գ, պիտանի է մինչև մայիսի 12-ը = 1
- 100% բամբակ = 1
- Երկու տարվա երաշխիք, պայմանները՝ կայքում = 1
- Իսկական հաղթողներն ընտրում են միայն սա = 2
- Դասարանում բոլորն արդեն ունեն = 2
- Շտապի՛ր, մնաց 5 րոպե = 2
> Տեղեկությունը կարելի է ստուգել։ Հնարքն ազդում է զգացմունքների վրա։
~~~

## Առաջադրանքներ

1. Հաշվի՛ր, թե մեկ ժամում քանի գովազդ ես տեսնում համացանցում։
2. Ընտրի՛ր մեկ գովազդ։ Ի՞նչ է խոստանում և ի՞նչ չի ասում։
3. Որևէ գովազդ ազնվորեն վերաշարադրի՛ր երկու նախադասությամբ։`,
    ru: `Реклама — не зло: она сообщает, что товар существует. Но её задача — чтобы ты купил, а не чтобы тебе было легче выбрать. Когда знаешь её приёмы, выбор снова за тобой.

## Любимые приёмы

- **Спешка**: «осталось 2 штуки», «предложение закончится через 10 минут». Тебе не дают подумать.
- **У всех уже есть**: «миллион подростков выбрали». Но твои нужды могут быть другими.
- **Лицо звезды**: футболист в рекламе пьёт лимонад, потому что ему за это платят.
- **Цена 999**: 999 кажется намного меньше 1000, хотя разница — 1 рубль.
- **Красивая картинка**: бургер на фото готовили для камеры, а не для обеда.
- **«Бесплатно»**: первый месяц бесплатный, а потом деньги списываются сами.

## Скрытая реклама

Блогер говорит «обожаю этот крем», и это похоже на совет друга. Ищи слова «реклама», «партнёр», «спонсор» или промокод. Если блогер зарабатывает на твоей покупке, это реклама, даже если звучит искренне.

## Магазины и игры

В магазине сладости лежат у кассы, где ты ждёшь и скучаешь, а повседневные товары вроде молока часто стоят в дальнем конце. В играх покупаешь кристаллы или монеты, а не вещь с ценой, поэтому труднее заметить, сколько ушло настоящих денег. Коробка со случайным призом устроена как лотерея: никогда не знаешь, что получишь.

~~~sim
safety level=ask
- Перед любой покупкой в игре или приложении спроси родителей и никогда сам не сохраняй их карту в своём аккаунте.
- Перед «бесплатным пробным периодом» вместе выясните, когда начнётся оплата и как отказаться.
~~~

~~~sim
sort
Информация или приём?
# Информация | Приём
- Вес 200 г, годен до 12 мая = 1
- 100% хлопок = 1
- Гарантия два года, условия на сайте = 1
- Настоящие победители выбирают только это = 2
- У всех в твоём классе уже есть = 2
- Спеши, осталось 5 минут! = 2
> Информацию можно проверить. Приём действует на чувства.
~~~

## Задания

1. Посчитай, сколько рекламы ты встретишь в интернете за один час.
2. Выбери одну рекламу. Что она обещает и о чём молчит?
3. Перепиши рекламу честно, в двух предложениях.`,
  },
  [
    q(t("\"Only 10 minutes left!\" Which feeling does this advert use?", "«Մնաց ընդամենը 10 րոպե»։ Ո՞ր զգացումն է օգտագործում այս գովազդը։", "«Осталось всего 10 минут!» На каком чувстве играет эта реклама?"), [t("Boredom", "Ձանձրույթ", "На скуке"), t("Fear of missing out", "Բաց թողնելու վախ", "На страхе упустить"), t("Gratitude", "Երախտագիտություն", "На благодарности")], 1, t("Hurry leaves no time to compare.", "Շտապելիս համեմատելու ժամանակ չի մնում։", "В спешке некогда сравнивать.")),
    q(t("A blogger praises a cream and gives a promo code. What is it most likely?", "Բլոգերը գովում է քսուքը և պրոմոկոդ է տալիս։ Ամենայն հավանականությամբ ի՞նչ է սա։", "Блогер хвалит крем и даёт промокод. Скорее всего, что это?"), [t("Paid advertising", "Վճարովի գովազդ", "Оплаченная реклама"), t("A scientific study", "Գիտական հետազոտություն", "Научное исследование"), t("A doctor's prescription", "Բժշկի դեղատոմս", "Рецепт врача"), t("A school task", "Դպրոցական առաջադրանք", "Школьное задание")], 0, t("The code shows that the blogger earns from purchases.", "Կոդը հուշում է, որ բլոգերը գնումներից գումար է ստանում։", "Код показывает, что блогер зарабатывает на покупках.")),
    q(t("Why do games sell crystals instead of showing prices in real money?", "Ինչո՞ւ են խաղերը բյուրեղներ վաճառում՝ իրական գումարով գին ցույց տալու փոխարեն։", "Почему игры продают кристаллы, а не показывают цену в настоящих деньгах?"), [t("Crystals are cheaper to print", "Բյուրեղներն ավելի էժան է տպել", "Кристаллы дешевле печатать"), t("Because banks demand it", "Որովհետև բանկերն են պահանջում", "Так требуют банки"), t("So it is harder to notice how much you spend", "Որպեսզի դժվար լինի նկատել, թե որքան ես ծախսում", "Чтобы было труднее заметить, сколько тратишь")], 2, t("Play money feels less real than your own.", "Խաղային փողն այնքան իրական չի թվում, որքան սեփականը։", "Игровые деньги кажутся менее настоящими.")),
    q(t("Which advert line can be checked?", "Գովազդի ո՞ր տողը կարելի է ստուգել։", "Какую фразу из рекламы можно проверить?"), [t("The taste of happiness", "Երջանկության համը", "Вкус счастья"), t("The best choice for the brave", "Լավագույն ընտրությունը խիզախների համար", "Лучший выбор для смелых"), t("Everybody loves it", "Բոլորը սիրում են", "Его любят все"), t("Contains 200 g of nuts", "Պարունակում է 200 գ ընկույզ", "Содержит 200 г орехов")], 3, t("A weight can be measured.", "Քաշը կարելի է չափել։", "Вес можно измерить.")),
  ],
);

const receiptsAndReturns = lesson(
  "receipts-and-returns",
  ["Receipts, returns and paying safely", "Կտրոն, վերադարձ և անվտանգ վճարում", "Чек, возврат и безопасная оплата"],
  {
    en: ["Know why to keep a receipt", "Know the basic rules of returns in Armenia and Russia", "Pay online safely with an adult"],
    hy: ["Իմանալ, թե ինչու պահել կտրոնը", "Իմանալ վերադարձի հիմնական կանոնները Հայաստանում և Ռուսաստանում", "Մեծահասակի հետ անվտանգ վճարել համացանցում"],
    ru: ["Знать, зачем хранить чек", "Знать основные правила возврата в Армении и России", "Безопасно платить в интернете вместе со взрослым"],
  },
  {
    en: `You bought headphones, came home, and one side is silent. Is the money gone? No. A buyer has rights, and the law protects them in both Armenia and Russia.

## Keep the receipt

A receipt shows what you bought, where, when and for how much. Take it, check the sum and keep it at least until the guarantee ends. Take a photo too: many receipts fade.

## If it is faulty

If a product has a defect that is not your fault, the buyer may ask the shop to repair or replace it, lower the price or give the money back. Go with a parent, the item and the receipt, and explain calmly.

## If it simply doesn't suit you

| | Armenia | Russia |
|---|---|---|
| Bought in a shop, no defects | may be exchanged or returned within **14 days** | may be exchanged within **14 days**, not counting the day of purchase; if there is no suitable replacement, money back |
| Condition | not used, labels and look intact, proof of purchase | not used, labels and look intact |
| Bought online | read the seller's conditions and the current law | may be refused within **7 days** after you receive it |

These rules are for non-food goods, and there are exceptions. In Russia, for example, medicines, books and many hygiene goods cannot be exchanged just because you changed your mind. A shop may offer a longer time than the law.

## Paying online

~~~sim
safety level=ask
- Buy online only together with a parent and on a site you found yourself, not through a link in a message.
- Never tell anyone the three digits on the back of a card, the PIN or a code from an SMS, even if the caller says they are from the bank.
- Be careful if a seller insists on a direct transfer to a private card instead of normal payment.
- If money is taken by mistake, tell your parents at once: the bank can block the card.
~~~

## Practice

1. Find a receipt at home and find the shop, the date and the sum on it.
2. With a parent, read the returns page of one online shop.
3. Act out returning faulty headphones politely.`,
    hy: `Գնել ես ականջակալ, եկել տուն, իսկ մի կողմը չի աշխատում։ Փողը կորա՞վ։ Ոչ։ Գնորդն ունի իրավունքներ, և օրենքը պաշտպանում է դրանք և՛ Հայաստանում, և՛ Ռուսաստանում։

## Պահի՛ր կտրոնը

Կտրոնը ցույց է տալիս, թե ինչ ես գնել, որտեղ, երբ և ինչ գնով։ Վերցրո՛ւ այն, ստուգի՛ր գումարը և պահի՛ր գոնե մինչև երաշխիքի ավարտը։ Նաև լուսանկարի՛ր․ շատ կտրոններ խամրում են։

## Եթե ապրանքը թերի է

Եթե թերությունը քո մեղքով չէ, գնորդը կարող է խնդրել վերանորոգել կամ փոխարինել ապրանքը, իջեցնել գինը կամ վերադարձնել գումարը։ Գնա՛ ծնողիդ հետ, վերցրո՛ւ ապրանքն ու կտրոնը և հանգիստ բացատրի՛ր։

## Եթե պարզապես չի համապատասխանում

| | Հայաստան | Ռուսաստան |
|---|---|---|
| Գնել ես խանութից, թերություն չկա | կարելի է փոխանակել կամ վերադարձնել **14 օրվա** ընթացքում | կարելի է փոխանակել **14 օրվա** ընթացքում՝ չհաշված գնման օրը, իսկ եթե հարմար փոխարինող չկա՝ հետ ստանալ գումարը |
| Պայմանը | օգտագործված չէ, պիտակներն ու տեսքը պահպանված են, կա գնման ապացույց | օգտագործված չէ, պիտակներն ու տեսքը պահպանված են |
| Գնել ես համացանցից | կարդա՛ վաճառողի պայմանները և գործող օրենքը | կարելի է հրաժարվել ստանալուց հետո **7 օրվա** ընթացքում |

Այս կանոնները ոչ պարենային ապրանքների համար են, և կան բացառություններ։ Օրինակ՝ Ռուսաստանում դեղերը, գրքերը և հիգիենայի շատ պարագաներ չեն փոխանակվում միայն այն պատճառով, որ միտքդ փոխել ես։ Խանութը կարող է օրենքով նախատեսվածից երկար ժամկետ առաջարկել։

## Վճարում համացանցում

~~~sim
safety level=ask
- Համացանցում գնի՛ր միայն ծնողիդ հետ և այն կայքում, որը ինքդ ես գտել, ոչ թե հաղորդագրության հղումով։
- Ոչ ոքի մի՛ ասա քարտի հետևի երեք թվանշանը, PIN կոդը կամ SMS-ով եկած կոդը, նույնիսկ եթե զանգողն ասում է, թե բանկից է։
- Զգո՛ւյշ եղիր, եթե վաճառողը սովորական վճարման փոխարեն պնդում է փոխանցել անձնական քարտին։
- Եթե գումարը սխալմամբ է գանձվել, անմիջապես ասա՛ ծնողներիդ․ բանկը կարող է արգելափակել քարտը։
~~~

## Առաջադրանքներ

1. Տանը գտի՛ր որևէ կտրոն և դրա վրա գտի՛ր խանութը, ամսաթիվն ու գումարը։
2. Ծնողիդ հետ կարդա՛ որևէ առցանց խանութի վերադարձի էջը։
3. Բեմադրի՛ր, թե ինչպես ես քաղաքավարի վերադարձնում թերի ականջակալը։`,
    ru: `Ты купил наушники, пришёл домой, а одна сторона молчит. Деньги пропали? Нет. У покупателя есть права, и закон защищает их и в Армении, и в России.

## Храни чек

Чек показывает, что куплено, где, когда и за сколько. Возьми его, проверь сумму и храни хотя бы до конца гарантии. Сделай ещё и фото: многие чеки выцветают.

## Если товар с браком

Если недостаток появился не по твоей вине, покупатель может попросить отремонтировать или заменить товар, снизить цену или вернуть деньги. Идите с родителем, с вещью и чеком и спокойно объясните, в чём дело.

## Если вещь просто не подошла

| | Армения | Россия |
|---|---|---|
| Куплено в магазине, брака нет | можно обменять или вернуть в течение **14 дней** | можно обменять в течение **14 дней**, не считая дня покупки; если подходящей замены нет — вернуть деньги |
| Условие | не использовали, ярлыки и вид целы, есть подтверждение покупки | не использовали, ярлыки и вид целы |
| Куплено в интернете | прочитай условия продавца и действующий закон | можно отказаться в течение **7 дней** после получения |

Эти правила — для непродовольственных товаров, и есть исключения. Например, в России лекарства, книги и многие товары для гигиены нельзя обменять только потому, что ты передумал. Магазин может дать и больше времени, чем закон.

## Оплата в интернете

~~~sim
safety level=ask
- Покупай в интернете только вместе с родителем и на сайте, который вы нашли сами, а не по ссылке из сообщения.
- Никому не говори три цифры с обратной стороны карты, ПИН-код и код из СМС, даже если звонящий представился сотрудником банка.
- Будь осторожен, если продавец вместо обычной оплаты настаивает на переводе на личную карту.
- Если деньги списали по ошибке, сразу скажи родителям: банк может заблокировать карту.
~~~

## Задания

1. Найди дома любой чек, а на нём — магазин, дату и сумму.
2. Вместе с родителем прочитай страницу о возврате в одном интернет-магазине.
3. Разыграйте сценку: ты вежливо возвращаешь неисправные наушники.`,
  },
  [
    q(t("Why keep a receipt after buying headphones?", "Ինչո՞ւ պահել կտրոնը ականջակալ գնելուց հետո։", "Зачем хранить чек после покупки наушников?"), [t("It proves what you bought, where and when", "Այն ապացուցում է, թե ինչ, որտեղ և երբ ես գնել", "Он доказывает, что, где и когда куплено"), t("It makes the sound better", "Դրանից ձայնն ավելի լավն է դառնում", "С ним звук лучше"), t("Without it you must pay twice", "Առանց դրա պետք է կրկնակի վճարես", "Без него придётся платить дважды")], 0, t("With proof of purchase a return is much easier.", "Գնման ապացույցով վերադարձնելը շատ ավելի հեշտ է։", "С подтверждением покупки вернуть вещь гораздо легче.")),
    q(t("How many days do Armenia and Russia give to exchange an unused, faultless non-food item bought in a shop?", "Հայաստանում և Ռուսաստանում քանի՞ օրում կարելի է փոխանակել խանութից գնված, չօգտագործված և անթերի ոչ պարենային ապրանքը։", "Сколько дней в Армении и России есть на обмен неиспользованного исправного непродовольственного товара из магазина?"), [t("1 day", "1 օր", "1 день"), t("3 days", "3 օր", "3 дня"), t("14 days", "14 օր", "14 дней"), t("A year", "Մեկ տարի", "Год")], 2, t("Both laws name 14 days, with some exceptions.", "Երկու օրենքներն էլ 14 օր են նշում՝ որոշ բացառություններով։", "Оба закона называют 14 дней, с некоторыми исключениями.")),
    q(t("A caller says they are from the bank and asks for the code from an SMS. What is right?", "Զանգողն ասում է, թե բանկից է, և խնդրում է SMS-ով եկած կոդը։ Ի՞նչն է ճիշտ։", "Звонящий говорит, что он из банка, и просит код из СМС. Как правильно?"), [t("Say only half the code", "Ասել կոդի միայն կեսը", "Назвать только половину кода"), t("Hang up and tell a parent", "Անջատել և ասել ծնողին", "Положить трубку и сказать родителям"), t("Send it by message instead", "Փոխարենը ուղարկել հաղորդագրությամբ", "Прислать его сообщением")], 1, t("A real bank never asks for codes.", "Իսկական բանկը երբեք կոդ չի խնդրում։", "Настоящий банк никогда не просит коды.")),
    q(t("Which online seller deserves the least trust?", "Առցանց ո՞ր վաճառողն է ամենաքիչ վստահելի։", "Какому онлайн-продавцу стоит доверять меньше всего?"), [t("One with a clear returns page", "Ով ունի վերադարձի հստակ էջ", "У которого есть понятная страница возврата"), t("One that shows its company name and address", "Ով նշում է ընկերության անունն ու հասցեն", "Который указывает название и адрес фирмы"), t("One that gives a receipt", "Ով կտրոն է տալիս", "Который выдаёт чек"), t("One that wants a transfer to a private card, urgently", "Ով պահանջում է շտապ փոխանցել անձնական քարտին", "Который требует срочно перевести деньги на личную карту")], 3, t("Hurry plus a private transfer is a typical scam.", "Շտապեցնելը և անձնական փոխանցումը խարդախության բնորոշ նշաններ են։", "Спешка и перевод частному лицу — типичные признаки обмана.")),
  ],
);

const firstBudget = lesson(
  "first-budget",
  ["Your first budget", "Քո առաջին բյուջեն", "Твой первый бюджет"],
  {
    en: ["Make a simple plan of income and spending", "Compare the plan with what happened", "Correct a budget that does not balance"],
    hy: ["Կազմել եկամուտների և ծախսերի պարզ պլան", "Պլանը համեմատել իրականության հետ", "Ուղղել բյուջեն, որը հավասարակշռված չէ"],
    ru: ["Составлять простой план доходов и расходов", "Сравнивать план с тем, что вышло", "Исправлять бюджет, который не сходится"],
  },
  {
    en: `A **budget** is a plan for money: how much comes in, how much goes out and what is left. Countries, companies and families have budgets, and you can have one too.

## Three kinds of budget

- **Balanced**: income equals spending plus savings.
- **Surplus**: something is left over.
- **Deficit**: you planned to spend more than you have. Then you must cut something, or you will be in debt.

## Make one in four steps

1. Write down your **income** for the month.
2. Put your **savings** down first.
3. Write the spending you **cannot avoid**: transport, lunches, a phone plan if you pay for it.
4. Divide the rest among **wants**, and leave a small reserve for surprises.

Here is Ani's plan for a month, in dram:

| | Plan | In fact |
|---|---|---|
| Income | 20,000 | 20,000 |
| Savings | 4000 | 3000 |
| School lunches | 9000 | 9000 |
| Presents | 3000 | 4500 |
| Fun | 3000 | 3500 |
| Reserve | 1000 | 0 |

Ani forgot a second birthday, so the reserve and a part of the savings were spent. That is not a failure: next month Ani will plan 4500 for presents. A budget gets better every time you compare the plan with what happened.

## Try it

Move the sliders and find out when the deficit appears:

~~~sim
finance mode=budget
~~~

The 50/30/20 rule (half for needs, 30% for wants, 20% for savings) is only a guide for adults. A family with a small income may spend nearly everything on needs.

## A family budget

Rent, electricity, food and loans come out of it before the wishes. If you know that, it is easier to understand "not this month". Money talk at home stays at home.

## Practice

1. Make a budget for next week with all four steps.
2. At the end of the week fill in the "in fact" column.
3. With your family, find one way to save electricity or food.`,
    hy: `**Բյուջեն** գումարի պլան է՝ որքան է մտնում, որքան է դուրս գալիս և ինչ է մնում։ Բյուջե ունեն երկրները, ընկերություններն ու ընտանիքները, և դու էլ կարող ես ունենալ։

## Բյուջեի երեք տեսակ

- **Հավասարակշռված**․ եկամուտը հավասար է ծախսերին՝ գումարած խնայողությունը։
- **Հավելուրդային**․ ինչ-որ բան ավելանում է։
- **Պակասուրդային**․ պլանավորել ես ծախսել ավելի շատ, քան ունես։ Այդ դեպքում պետք է մի բան կրճատել, այլապես պարտքի մեջ կընկնես։

## Կազմի՛ր չորս քայլով

1. Գրի՛ր ամսվա **եկամուտը**։
2. Առաջինը նշի՛ր **խնայողությունը**։
3. Գրի՛ր այն ծախսերը, որոնցից **հնարավոր չէ խուսափել**՝ ճանապարհածախս, նախաճաշ, հեռախոսի փաթեթ, եթե դու ես վճարում։
4. Մնացածը բաժանի՛ր **ցանկությունների** միջև և փոքր պահուստ թող անակնկալների համար։

Ահա Անիի մեկ ամսվա պլանը՝ դրամով․

| | Պլան | Իրականում |
|---|---|---|
| Եկամուտ | 20 000 | 20 000 |
| Խնայողություն | 4000 | 3000 |
| Դպրոցական նախաճաշ | 9000 | 9000 |
| Նվերներ | 3000 | 4500 |
| Ժամանց | 3000 | 3500 |
| Պահուստ | 1000 | 0 |

Անին մոռացել էր երկրորդ ծննդյան տոնի մասին, ուստի ծախսվեցին պահուստն ու խնայողության մի մասը։ Դա ձախողում չէ․ հաջորդ ամիս Անին նվերների համար կնախատեսի 4500։ Բյուջեն լավանում է ամեն անգամ, երբ պլանը համեմատում ես իրականության հետ։

## Փորձի՛ր

Շարժի՛ր սահիկները և պարզի՛ր, թե երբ է առաջանում պակասուրդը․

~~~sim
finance mode=budget
~~~

50/30/20 կանոնը (կեսը՝ կարիքներին, 30%-ը՝ ցանկություններին, 20%-ը՝ խնայողությանը) միայն ուղեցույց է մեծահասակների համար։ Փոքր եկամուտ ունեցող ընտանիքը կարող է գրեթե ամբողջը ծախսել կարիքների վրա։

## Ընտանեկան բյուջե

Վարձը, հոսանքը, սնունդն ու վարկերը վճարվում են ցանկություններից առաջ։ Եթե գիտես դա, ավելի հեշտ է հասկանալ «այս ամիս՝ ոչ» պատասխանը։ Տանը փողի մասին խոսակցությունը թող մնա տանը։

## Առաջադրանքներ

1. Չորս քայլով կազմի՛ր հաջորդ շաբաթվա բյուջեն։
2. Շաբաթվա վերջում լրացրո՛ւ «իրականում» սյունակը։
3. Ընտանիքիդ հետ գտե՛ք հոսանք կամ սնունդ խնայելու մեկ ձև։`,
    ru: `**Бюджет** — это план для денег: сколько приходит, сколько уходит и что остаётся. Бюджет есть у стран, компаний и семей, может быть и у тебя.

## Три вида бюджета

- **Сбалансированный**: доходы равны расходам вместе с накоплениями.
- **Профицитный**: что-то остаётся.
- **Дефицитный**: запланировал потратить больше, чем есть. Тогда надо что-то урезать, иначе появится долг.

## Составь за четыре шага

1. Запиши **доход** за месяц.
2. Первой строкой поставь **накопления**.
3. Запиши траты, которых **не избежать**: проезд, обеды, связь, если платишь за неё сам.
4. Остаток раздели между **желаниями** и оставь небольшой запас на неожиданности.

Вот план Ани на месяц в рублях:

| | План | На деле |
|---|---|---|
| Доход | 4000 | 4000 |
| Накопления | 800 | 600 |
| Школьные обеды | 1800 | 1800 |
| Подарки | 600 | 900 |
| Развлечения | 600 | 700 |
| Запас | 200 | 0 |

Аня забыла о втором дне рождения, поэтому ушли запас и часть накоплений. Это не провал: в следующем месяце Аня заложит на подарки 900. Бюджет становится лучше каждый раз, когда сравниваешь план с тем, что вышло.

## Попробуй

Подвигай ползунки и найди, когда появляется дефицит:

~~~sim
finance mode=budget
~~~

Правило 50/30/20 (половина на нужды, 30% на желания, 20% в накопления) — только ориентир для взрослых. Семья с небольшим доходом может тратить на нужды почти всё.

## Семейный бюджет

Аренда, электричество, еда и кредиты оплачиваются раньше желаний. Когда это знаешь, легче понять ответ «не в этом месяце». Домашние разговоры о деньгах остаются дома.

## Задания

1. Составь бюджет на следующую неделю за четыре шага.
2. В конце недели заполни столбец «на деле».
3. Вместе с семьёй найдите один способ экономить электричество или еду.`,
  },
  [
    q(t("You plan to spend 6000 but will receive only 5000. What is this budget called?", "Պլանավորում ես ծախսել 6000, բայց ստանալու ես միայն 5000։ Ինչպե՞ս է կոչվում այսպիսի բյուջեն։", "Ты планируешь потратить 6000, а получишь только 5000. Как называется такой бюджет?"), [t("Balanced", "Հավասարակշռված", "Сбалансированный"), t("Surplus", "Հավելուրդային", "Профицитный"), t("Free", "Ազատ", "Свободный"), t("Deficit", "Պակասուրդային", "Дефицитный")], 3, t("Spending is greater than income.", "Ծախսերը եկամտից շատ են։", "Расходы больше доходов.")),
    q(t("What is the reserve in a budget for?", "Ինչի՞ համար է բյուջեի պահուստը։", "Для чего в бюджете нужен запас?"), [t("For unexpected spending", "Անսպասելի ծախսերի համար", "Для неожиданных трат"), t("To make the table look longer", "Որ աղյուսակը երկար երևա", "Чтобы таблица была длиннее"), t("For sweets every day", "Ամենօրյա քաղցրավենիքի համար", "На сладости каждый день")], 0, t("Surprises happen every month, so plan for them.", "Անակնկալներ ամեն ամիս են լինում, ուստի նախատեսի՛ր դրանք։", "Неожиданности бывают каждый месяц, поэтому их закладывают.")),
    num(t("Income is 10,000 dram. You save 2000 and spend 6500 on lunches and transport. How many dram are left for wants and reserve?", "Եկամուտը 10 000 դրամ է։ Խնայում ես 2000 և 6500 ծախսում նախաճաշի ու ճանապարհի վրա։ Քանի՞ դրամ է մնում ցանկություններին և պահուստին։", "Доход — 10 000 драмов. Ты откладываешь 2000, а 6500 тратишь на обеды и проезд. Сколько драмов остаётся на желания и запас?"), 1500, { explanation: t("10,000 − 2000 − 6500 = 1500.", "10 000 − 2000 − 6500 = 1500։", "10 000 − 2000 − 6500 = 1500.") }),
    q(t("The month did not go to plan. What should you do with the budget?", "Ամիսը պլանով չանցավ։ Ի՞նչ անել բյուջեի հետ։", "Месяц прошёл не по плану. Что делать с бюджетом?"), [t("Give up budgets for ever", "Ընդմիշտ հրաժարվել բյուջեից", "Навсегда отказаться от бюджета"), t("Hide the numbers", "Թաքցնել թվերը", "Спрятать цифры"), t("See where it differed and correct the next plan", "Տեսնել, թե որտեղ է տարբերվել, և ուղղել հաջորդ պլանը", "Посмотреть, где вышло иначе, и поправить следующий план")], 2, t("Comparing plan and fact is what makes a budget useful.", "Բյուջեն օգտակար է դառնում հենց պլանն ու իրականությունը համեմատելով։", "Бюджет полезен именно сравнением плана и факта.")),
  ],
);

export const moneyGrade7: CourseSeed = {
  subject: "money",
  grade: 7,
  title: t("Money skills · Grade 7: my first budget", "Ֆինանսական գրագիտություն · 7-րդ դասարան․ իմ առաջին բյուջեն", "Финансовая грамотность · 7 класс: мой первый бюджет"),
  description: t(
    "An experimental course: needs and wants, pocket money, saving for a goal, dram and rouble, comparing prices, advertising, returns and a first budget.",
    "Փորձարարական դասընթաց․ կարիքներ և ցանկություններ, գրպանի փող, նպատակի համար խնայել, դրամ և ռուբլի, գների համեմատություն, գովազդ, վերադարձ և առաջին բյուջե։",
    "Экспериментальный курс: нужды и желания, карманные деньги, накопления на цель, драм и рубль, сравнение цен, реклама, возврат товара и первый бюджет.",
  ),
  curriculumNotes: {
    armenia: t(
      "Not a separate school subject. The topics support mathematics (percent) and social studies lessons.",
      "Առանձին դպրոցական առարկա չէ։ Թեմաները լրացնում են մաթեմատիկայի (տոկոսներ) և հասարակագիտության դասերը։",
      "Не отдельный школьный предмет. Темы дополняют уроки математики (проценты) и обществознания.",
    ),
    russia: t(
      "Not a separate compulsory subject here. Schools teach financial literacy inside other subjects or as an elective; this course is our own.",
      "Այստեղ առանձին պարտադիր առարկա չէ։ Դպրոցներում ֆինանսական գրագիտությունը դասավանդվում է այլ առարկաների կազմում կամ որպես ընտրովի դասընթաց․ այս դասընթացը մերն է։",
      "Не отдельный обязательный предмет. В школах финансовую грамотность изучают внутри других предметов или на внеурочных занятиях; этот курс — наш собственный.",
    ),
  },
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    {
      title: t("Choices and saving", "Ընտրություն և խնայողություն", "Выбор и накопления"),
      summary: t("Tell needs from wants, manage pocket money and save for a goal.", "Տարբերել կարիքը ցանկությունից, տնօրինել գրպանի փողը և խնայել նպատակի համար։", "Отличать нужды от желаний, распоряжаться карманными деньгами и копить на цель."),
      lessons: [needsAndWants, pocketMoney, savingGoal],
    },
    {
      title: t("Prices and shops", "Գներ և խանութներ", "Цены и магазины"),
      summary: t("Convert currencies, compare prices and see through advertising.", "Փոխարկել արժույթներ, համեմատել գներ և հասկանալ գովազդի հնարքները։", "Пересчитывать валюты, сравнивать цены и понимать приёмы рекламы."),
      lessons: [dramAndRouble, comparePrices, advertisingTricks],
    },
    {
      title: t("Buyer's rights and a budget", "Գնորդի իրավունքներ և բյուջե", "Права покупателя и бюджет"),
      summary: t("Keep receipts, return goods, pay safely and plan a month.", "Պահել կտրոնները, վերադարձնել ապրանքը, անվտանգ վճարել և պլանավորել ամիսը։", "Хранить чеки, возвращать товар, безопасно платить и планировать месяц."),
      lessons: [receiptsAndReturns, firstBudget],
    },
  ],
};
