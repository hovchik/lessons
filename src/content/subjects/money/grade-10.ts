import { lesson, num, order, q, t, type CourseSeed } from "../../types";

/*
 * Checked 24 December 2026. These rules change often: check again before each school year.
 *   deposit guarantee, Armenia: adgf.am (16 million dram for dram deposits, 7 million for foreign currency only)
 *   deposit insurance, Russia: 1.4 million roubles for ordinary deposits, rg.ru, asv.org.ru
 *   accounts of minors: Civil Code of Armenia, art. 29-30 (arlis.am/en/acts/225006); Russia, Law 178-FZ of 24.06.2025, in force 1 August 2025 (garant.ru)
 *   taxes, Armenia: taxsummaries.pwc.com/armenia/individual (reviewed 30 June 2026): income tax 20%, pension 5% up to 500,000 dram, VAT 20%
 *   taxes, Russia: income tax 13% up to 2.4 million roubles a year, then higher steps; VAT 22% from 2026 (garant.ru, glavkniga.ru)
 *   cooling-off period for loans, Russia: cbr.ru/faq/information_security/cooling-off_period; self-ban: cbr.ru/ckki/self-prohibition_credit
 *   inflation targets: Bank of Russia 4% (cbr.ru, Monetary Policy Guidelines 2027-2029); Central Bank of Armenia 3% since 2025 (arka.am)
 *   pyramids: cbr.ru/inside/warning-list; handing over cards: Russia, Law 176-FZ, Criminal Code art. 187
 *   compulsory car insurance, Armenia: Law of 18 May 2010, arlis.am
 * Stamp and health payments in Armenia are named without sums: the sources disagree or the sums change.
 */

const bankAccount = lesson(
  "bank-account-and-cards",
  ["Bank account and cards", "Բանկային հաշիվ և քարտեր", "Банковский счёт и карты"],
  {
    en: ["Explain the difference between an account and a card", "Tell a debit card from a credit card", "Know from what age you can have an account and how deposits are protected"],
    hy: ["Բացատրել հաշվի և քարտի տարբերությունը", "Տարբերել դեբետային քարտը վարկայինից", "Իմանալ, թե քանի տարեկանից կարելի է հաշիվ ունենալ և ինչպես են պաշտպանված ավանդները"],
    ru: ["Объяснять, чем счёт отличается от карты", "Отличать дебетовую карту от кредитной", "Знать, с какого возраста можно иметь счёт и как защищены вклады"],
  },
  {
    en: `A **bank account** is a record of your money at the bank. A **card** is only a key to that account. Lose the card and the money is still there, as long as you block the card quickly.

## Two kinds of card

| | Debit card | Credit card |
|---|---|---|
| Whose money you spend | your own | the bank's, up to a limit |
| If you spend 10,000 | the balance falls by 10,000 | you owe the bank 10,000 |
| Main danger | someone learns the card details | interest if you don't repay in time |

Taking cash out with a credit card usually costs a fee and interest from the first day.

## From what age?

- **Armenia**: banks open accounts and issue cards for children through a parent, often from the age of 6. From 14 to 18, the Civil Code lets a teenager make bank deposits and spend their own wages and scholarship.
- **Russia**: since 1 August 2025, banks open an account for a person aged 14 to 18 only with the **written consent** of a parent or another legal representative.

Each bank has its own limits and documents, so ask the bank.

## What if the bank closes?

The state protects people's deposits up to a limit. In Armenia it is 16 million dram for dram deposits and 7 million dram if you hold only foreign currency there. In Russia the usual limit is 1.4 million roubles in one bank. Money given to a company that is not a bank does not have this protection.

~~~sim
safety level=care
- Never tell anyone your PIN, the three digits on the back or codes from messages. Not even "the bank".
- Never give or rent out your card or account. Stolen money may pass through it, and you would answer for it; in Russia this has been a crime since July 2025.
- If you lose the card, block it in the app or by phone at once.
~~~

## Before you sign

Ask about four things: the yearly fee, the fee for cash and transfers, the limits, and how to close the account.

## Practice

1. Compare the fees of the basic cards of two banks. Do it as research; you don't need to open anything.
2. With a parent, find the bank's phone number on the card and save it.
3. Explain to a classmate why losing a card is not losing the money.`,
    hy: `**Բանկային հաշիվը** քո գումարի գրանցումն է բանկում։ **Քարտը** միայն այդ հաշվի բանալին է։ Եթե կորցնես քարտը, գումարը տեղում է, եթե միայն արագ արգելափակես այն։

## Քարտի երկու տեսակ

| | Դեբետային քարտ | Վարկային քարտ |
|---|---|---|
| Ում գումարն ես ծախսում | քո սեփականը | բանկինը՝ մինչև սահմանաչափը |
| Եթե ծախսես 10 000 | մնացորդը նվազում է 10 000-ով | բանկին պարտք ես 10 000 |
| Գլխավոր վտանգը | մեկն իմանում է քարտի տվյալները | տոկոսներ, եթե ժամանակին չվերադարձնես |

Վարկային քարտից կանխիկ հանելիս սովորաբար գանձվում է միջնորդավճար և առաջին իսկ օրվանից՝ տոկոս։

## Քանի՞ տարեկանից

- **Հայաստան**․ բանկերը երեխաների համար հաշիվ են բացում և քարտ տալիս ծնողի միջոցով, հաճախ՝ 6 տարեկանից։ 14–18 տարեկանում Քաղաքացիական օրենսգիրքը դեռահասին թույլ է տալիս ավանդ ներդնել և տնօրինել սեփական աշխատավարձն ու կրթաթոշակը։
- **Ռուսաստան**․ 2025 թվականի օգոստոսի 1-ից 14–18 տարեկանի համար բանկը հաշիվ է բացում միայն ծնողի կամ այլ օրինական ներկայացուցչի **գրավոր համաձայնությամբ**։

Յուրաքանչյուր բանկ ունի իր սահմանաչափերն ու փաստաթղթերը, ուստի հարցրո՛ւ բանկին։

## Իսկ եթե բանկը փակվի՞

Պետությունը մարդկանց ավանդները պաշտպանում է մինչև որոշակի չափ։ Հայաստանում դա 16 միլիոն դրամ է դրամային ավանդների համար և 7 միլիոն դրամ, եթե բանկում միայն արտարժույթ ունես։ Ռուսաստանում սովորական սահմանաչափը մեկ բանկում 1,4 միլիոն ռուբլի է։ Ոչ բանկային ընկերությանը տված գումարն այսպիսի պաշտպանություն չունի։

~~~sim
safety level=care
- Ոչ ոքի մի՛ ասա PIN կոդը, հետևի երեք թվանշանը կամ հաղորդագրությամբ եկած կոդերը։ Նույնիսկ «բանկին»։
- Երբեք քարտդ կամ հաշիվդ ուրիշին մի՛ տուր և վարձով մի՛ տուր։ Դրանով կարող է գողացված փող անցնել, և պատասխան կտաս դու․ Ռուսաստանում դա 2025 թվականի հուլիսից հանցագործություն է։
- Եթե քարտը կորցրել ես, անմիջապես արգելափակի՛ր հավելվածով կամ հեռախոսով։
~~~

## Ստորագրելուց առաջ

Հարցրո՛ւ չորս բան՝ տարեկան վճարը, կանխիկացման և փոխանցման միջնորդավճարը, սահմանաչափերը և ինչպես փակել հաշիվը։

## Առաջադրանքներ

1. Համեմատի՛ր երկու բանկի պարզ քարտերի վճարները։ Սա հետազոտություն է, ոչինչ բացել պետք չէ։
2. Ծնողիդ հետ քարտի վրա գտի՛ր բանկի հեռախոսահամարը և պահպանի՛ր այն։
3. Դասընկերոջդ բացատրի՛ր, թե ինչու քարտը կորցնելը գումարը կորցնել չէ։`,
    ru: `**Банковский счёт** — это запись о твоих деньгах в банке. **Карта** — только ключ к этому счёту. Если потерять карту, деньги останутся на месте — главное, быстро её заблокировать.

## Два вида карт

| | Дебетовая карта | Кредитная карта |
|---|---|---|
| Чьи деньги тратишь | свои | банка, в пределах лимита |
| Если потратить 2000 | остаток уменьшится на 2000 | ты должен банку 2000 |
| Главная опасность | кто-то узнает данные карты | проценты, если не вернуть вовремя |

За снятие наличных с кредитной карты обычно берут комиссию и проценты с первого дня.

## С какого возраста?

- **Армения**: банки открывают детям счета и выдают карты через родителя, часто с 6 лет. С 14 до 18 лет Гражданский кодекс разрешает подростку делать вклады и распоряжаться своим заработком и стипендией.
- **Россия**: с 1 августа 2025 года банк откроет счёт человеку от 14 до 18 лет только с **письменного согласия** родителя или другого законного представителя.

У каждого банка свои лимиты и документы, поэтому спрашивай в банке.

## А если банк закроется?

Государство защищает вклады людей до определённой суммы. В Армении это 16 миллионов драмов для вкладов в драмах и 7 миллионов драмов, если в банке у тебя только валюта. В России обычный предел — 1,4 миллиона рублей в одном банке. У денег, отданных компании, которая не является банком, такой защиты нет.

~~~sim
safety level=care
- Никому не говори ПИН-код, три цифры с обратной стороны и коды из сообщений. Даже «банку».
- Никогда не отдавай и не сдавай в аренду свою карту или счёт. Через них могут пройти украденные деньги, а отвечать придётся тебе; в России с июля 2025 года это преступление.
- Потерял карту — сразу заблокируй её в приложении или по телефону.
~~~

## Прежде чем подписать

Спроси о четырёх вещах: плата за год, комиссия за наличные и переводы, лимиты и как закрыть счёт.

## Задания

1. Сравни плату за простые карты двух банков. Это исследование, открывать ничего не нужно.
2. Вместе с родителем найди на карте телефон банка и сохрани его.
3. Объясни однокласснику, почему потерять карту — не значит потерять деньги.`,
  },
  [
    q(t("Whose money do you spend with a credit card?", "Ո՞ւմ գումարն ես ծախսում վարկային քարտով։", "Чьи деньги ты тратишь кредитной картой?"), [t("Your own savings", "Քո խնայողությունը", "Свои накопления"), t("The shop's", "Խանութինը", "Магазина"), t("The bank's, and you must repay it", "Բանկինը, և պետք է վերադարձնես", "Банка, и их надо вернуть")], 2, t("A credit card is a loan in your pocket.", "Վարկային քարտը վարկ է քո գրպանում։", "Кредитная карта — это кредит в кармане.")),
    q(t("An acquaintance offers you money for the use of your bank card for a month. What is the right answer?", "Ծանոթդ գումար է առաջարկում՝ մեկ ամիս քո բանկային քարտից օգտվելու համար։ Ո՞րն է ճիշտ պատասխանը։", "Знакомый предлагает деньги за то, чтобы месяц пользоваться твоей картой. Какой ответ верный?"), [t("Refuse: it may be used for stolen money", "Մերժել․ դրանով կարող են գողացված փող անցկացնել", "Отказаться: через неё могут проводить украденное"), t("Agree if the sum is small", "Համաձայնել, եթե գումարը փոքր է", "Согласиться, если сумма небольшая"), t("Agree but change the PIN later", "Համաձայնել, իսկ հետո փոխել PIN-ը", "Согласиться, а ПИН-код потом сменить"), t("Give a friend's card instead", "Փոխարենը տալ ընկերոջդ քարտը", "Дать вместо своей карту друга")], 0, t("The account holder answers for what passes through it.", "Հաշվով անցածի համար պատասխան է տալիս հաշվետերը։", "За всё, что прошло через счёт, отвечает его владелец.")),
    q(t("What do you do first if your card is lost?", "Ի՞նչ ես անում առաջինը, եթե քարտդ կորել է։", "Что сделать в первую очередь, если карта потеряна?"), [t("Wait a week in case it turns up", "Մեկ շաբաթ սպասում եմ, միգուցե գտնվի", "Подождать неделю, вдруг найдётся"), t("Block it in the app or by phoning the bank", "Արգելափակում եմ հավելվածով կամ բանկ զանգելով", "Заблокировать в приложении или позвонив в банк"), t("Post its number online", "Համարը հրապարակում եմ համացանցում", "Опубликовать её номер в сети")], 1, t("A blocked card is useless to a finder; the money stays in the account.", "Արգելափակված քարտը գտնողին պետք չի գա, իսկ գումարը մնում է հաշվին։", "Заблокированная карта бесполезна для нашедшего, а деньги остаются на счёте.")),
    q(t("In Russia, what does a bank need to open an account for a 15-year-old?", "Ռուսաստանում ի՞նչ է պետք բանկին 15 տարեկանի համար հաշիվ բացելու համար։", "Что нужно банку в России, чтобы открыть счёт 15-летнему?"), [t("A school mark in mathematics", "Մաթեմատիկայի գնահատական", "Оценка по математике"), t("Nothing but a selfie", "Միայն սելֆի", "Только селфи"), t("Permission from the head teacher", "Տնօրենի թույլտվություն", "Разрешение директора школы"), t("A parent's or guardian's written consent", "Ծնողի կամ խնամակալի գրավոր համաձայնություն", "Письменное согласие родителя или опекуна")], 3, t("The rule has applied since 1 August 2025.", "Կանոնը գործում է 2025 թվականի օգոստոսի 1-ից։", "Правило действует с 1 августа 2025 года.")),
  ],
);

const interest = lesson(
  "interest-and-deposits",
  ["Interest: how money grows", "Տոկոս․ ինչպես է գումարն աճում", "Проценты: как растут деньги"],
  {
    en: ["Calculate simple interest", "Explain compound interest", "Read the conditions of a deposit"],
    hy: ["Հաշվել պարզ տոկոսը", "Բացատրել բարդ տոկոսը", "Կարդալ ավանդի պայմանները"],
    ru: ["Считать простые проценты", "Объяснять сложные проценты", "Читать условия вклада"],
  },
  {
    en: `When you leave money in a **deposit**, the bank uses it, for example to lend to others, and pays you for that. The payment is called **interest**. When you borrow, you pay interest to the bank. The bank earns on the difference: it lends at a higher rate than it pays.

## Simple interest

You put in 100,000 dram for a year at 8%:

> 100,000 × 8 ÷ 100 = 8000 dram

The rate is nearly always given **for a year**. For six months at 8% a year you get about half, 4000, not 8000.

## Compound interest

If you leave the interest in the deposit, next year you earn interest on interest as well:

| Year | Start | Interest 8% | End |
|---|---|---|---|
| 1 | 100,000 | 8000 | 108,000 |
| 2 | 108,000 | 8640 | 116,640 |
| 3 | 116,640 | 9331 | 125,971 |

With simple interest it would be 124,000. The gap is small at first, but over decades it becomes huge. Time works for a saver, and against a person in debt, for the same reason.

~~~sim
finance
~~~

## Read before you choose

- **Rate and term**: for how long is the rate promised?
- **Early closing**: often you lose most of the interest.
- **Adding and withdrawing**: is it allowed?
- **Tax**: in some cases tax is taken from interest.
- **Protection**: is it really a bank deposit, within the state guarantee?
- **"Up to 20%"**: the words "up to" mean most people get less.

The highest rate is not always the best offer. And when prices rise faster than your interest, your money grows in number but buys less.

## Practice

1. Calculate the interest on 250,000 dram at 6% for one year.
2. In the experiment, compare simple and compound interest after 20 years.
3. Open the conditions of any deposit and find the early closing rule. This is reading practice, not advice to open it.`,
    hy: `Երբ գումար ես թողնում **ավանդում**, բանկն օգտագործում է այն, օրինակ՝ ուրիշներին վարկ տալու համար, և դրա դիմաց քեզ վճարում է։ Այդ վճարը կոչվում է **տոկոս**։ Երբ դու ես պարտք վերցնում, տոկոսը դու ես վճարում բանկին։ Բանկը վաստակում է տարբերությունից․ վարկ տալիս է ավելի բարձր տոկոսով, քան վճարում է ավանդի համար։

## Պարզ տոկոս

100 000 դրամը մեկ տարով դնում ես 8%-ով․

> 100 000 × 8 ÷ 100 = 8000 դրամ

Տոկոսադրույքը գրեթե միշտ նշվում է **մեկ տարվա համար**։ Տարեկան 8%-ի դեպքում վեց ամսում կստանաս մոտ կեսը՝ 4000, ոչ թե 8000։

## Բարդ տոկոս

Եթե տոկոսը թողնում ես ավանդում, հաջորդ տարի տոկոս ես ստանում նաև տոկոսի վրա․

| Տարի | Սկիզբ | Տոկոս՝ 8% | Վերջ |
|---|---|---|---|
| 1 | 100 000 | 8000 | 108 000 |
| 2 | 108 000 | 8640 | 116 640 |
| 3 | 116 640 | 9331 | 125 971 |

Պարզ տոկոսի դեպքում կլիներ 124 000։ Սկզբում տարբերությունը փոքր է, բայց տասնամյակների ընթացքում հսկայական է դառնում։ Նույն պատճառով ժամանակն աշխատում է խնայողի օգտին և պարտապանի դեմ։

~~~sim
finance
~~~

## Կարդա՛, նախքան ընտրելը

- **Տոկոսադրույք և ժամկետ**․ որքա՞ն ժամանակով է խոստացված տոկոսը։
- **Վաղաժամկետ փակում**․ հաճախ կորցնում ես տոկոսի մեծ մասը։
- **Համալրում և հանում**․ թույլատրվո՞ւմ է։
- **Հարկ**․ որոշ դեպքերում տոկոսից հարկ է պահվում։
- **Պաշտպանություն**․ սա իսկապես բանկային ավա՞նդ է՝ պետական երաշխիքի սահմաններում։
- **«Մինչև 20%»**․ «մինչև» բառը նշանակում է, որ մեծ մասն ավելի քիչ է ստանում։

Ամենաբարձր տոկոսը միշտ չէ, որ լավագույն առաջարկն է։ Իսկ եթե գներն ավելի արագ են աճում, քան տոկոսդ, գումարը թվով շատանում է, բայց դրանով ավելի քիչ բան կարող ես գնել։

## Առաջադրանքներ

1. Հաշվի՛ր 250 000 դրամի մեկ տարվա տոկոսը 6%-ի դեպքում։
2. Փորձում համեմատի՛ր պարզ և բարդ տոկոսը 20 տարի անց։
3. Բացի՛ր որևէ ավանդի պայմանները և գտի՛ր վաղաժամկետ փակման կանոնը։ Սա ընթերցանության վարժանք է, ոչ թե ավանդ բացելու խորհուրդ։`,
    ru: `Когда ты оставляешь деньги на **вкладе**, банк ими пользуется, например выдаёт кредиты другим, и платит тебе за это. Такая плата называется **процентами**. Когда занимаешь ты, проценты банку платишь ты. Банк зарабатывает на разнице: кредиты он даёт под более высокий процент, чем платит по вкладам.

## Простые проценты

Ты кладёшь 100 000 рублей на год под 8%:

> 100 000 × 8 ÷ 100 = 8000 рублей

Ставку почти всегда указывают **за год**. За полгода при 8% годовых получится примерно половина — 4000, а не 8000.

## Сложные проценты

Если оставить проценты на вкладе, в следующем году проценты начислят и на них:

| Год | Начало | Проценты 8% | Конец |
|---|---|---|---|
| 1 | 100 000 | 8000 | 108 000 |
| 2 | 108 000 | 8640 | 116 640 |
| 3 | 116 640 | 9331 | 125 971 |

При простых процентах было бы 124 000. Сначала разница невелика, но за десятки лет становится огромной. По той же причине время работает на того, кто копит, и против того, кто в долгах.

~~~sim
finance
~~~

## Прочитай, прежде чем выбирать

- **Ставка и срок**: на какое время обещан процент?
- **Досрочное закрытие**: часто теряется большая часть процентов.
- **Пополнение и снятие**: разрешены ли они?
- **Налог**: в некоторых случаях с процентов берут налог.
- **Защита**: это действительно банковский вклад в пределах государственной гарантии?
- **«До 20%»**: слово «до» значит, что большинство получает меньше.

Самая высокая ставка — не всегда лучшее предложение. А если цены растут быстрее твоих процентов, денег по числу больше, а купить на них можно меньше.

## Задания

1. Посчитай проценты с 250 000 рублей под 6% за год.
2. В опыте сравни простые и сложные проценты через 20 лет.
3. Открой условия любого вклада и найди правило досрочного закрытия. Это упражнение в чтении, а не совет открыть вклад.`,
  },
  [
    num(t("A deposit of 200,000 dram earns 7% a year. How much interest is there after one year, in dram?", "200 000 դրամանոց ավանդը բերում է տարեկան 7%։ Մեկ տարում քանի՞ դրամ տոկոս կստացվի։", "Вклад 200 000 драмов приносит 7% годовых. Сколько драмов процентов получится за год?"), 14000, { explanation: t("200,000 × 7 ÷ 100 = 14,000.", "200 000 × 7 ÷ 100 = 14 000։", "200 000 × 7 ÷ 100 = 14 000.") }),
    q(t("What makes interest \"compound\"?", "Ե՞րբ է տոկոսը կոչվում «բարդ»։", "Когда проценты называют «сложными»?"), [t("Interest is paid in two currencies", "Երբ տոկոսը վճարվում է երկու արժույթով", "Когда их платят в двух валютах"), t("Interest is earned on earlier interest too", "Երբ տոկոս է հաշվարկվում նաև նախորդ տոկոսի վրա", "Когда проценты начисляют и на прежние проценты"), t("The contract is hard to understand", "Երբ պայմանագիրը դժվար է հասկանալ", "Когда договор трудно понять")], 1, t("The interest stays in the deposit and grows with it.", "Տոկոսը մնում է ավանդում և աճում նրա հետ։", "Проценты остаются на вкладе и растут вместе с ним.")),
    q(t("A deposit pays 8% a year. About how much will 100,000 earn in six months?", "Ավանդի տոկոսադրույքը տարեկան 8% է։ Մոտավորապես որքա՞ն կբերի 100 000-ը վեց ամսում։", "Вклад приносит 8% годовых. Сколько примерно принесут 100 000 за полгода?"), [t("8000", "8000", "8000"), t("16,000", "16 000", "16 000"), t("800", "800", "800"), t("4000", "4000", "4000")], 3, t("Half a year gives about half of the yearly interest.", "Կես տարին տալիս է տարեկան տոկոսի մոտ կեսը։", "Полгода дают примерно половину годовых процентов.")),
    q(t("An advert says \"up to 20% a year\". What should you check?", "Գովազդում գրված է՝ «տարեկան մինչև 20%»։ Ի՞նչ պետք է ստուգել։", "В рекламе написано «до 20% годовых». Что надо проверить?"), [t("What rate you would really get and on what conditions", "Իրականում ինչ տոկոս կստանաս և ինչ պայմաններով", "Какую ставку ты получишь на деле и на каких условиях"), t("The colour of the logo", "Տարբերանշանի գույնը", "Цвет логотипа"), t("How famous the actor in the advert is", "Որքան հայտնի է գովազդի դերասանը", "Насколько известен актёр в рекламе")], 0, t("\"Up to\" often applies only to a few customers.", "«Մինչև»-ը հաճախ միայն քիչ հաճախորդների է վերաբերում։", "«До» часто касается лишь немногих клиентов.")),
  ],
);

const loans = lesson(
  "loans",
  ["Loans and their real price", "Վարկեր և դրանց իրական գինը", "Кредиты и их настоящая цена"],
  {
    en: ["Calculate the overpayment on a loan", "Know what the full annual cost shows", "Know what to do when a debt becomes heavy"],
    hy: ["Հաշվել վարկի գերավճարը", "Իմանալ, թե ինչ է ցույց տալիս փաստացի տոկոսադրույքը", "Իմանալ, թե ինչ անել, երբ պարտքը ծանրանում է"],
    ru: ["Считать переплату по кредиту", "Знать, что показывает полная стоимость кредита", "Знать, что делать, если долг стал тяжёлым"],
  },
  {
    en: `A loan is not extra money. It is your **future** money, spent today, plus a payment to the lender. Banks lend to adults, but it pays to understand the rules before you turn 18.

## What does it cost?

A phone costs 300,000 dram. The shop offers "only 30,000 a month for 12 months":

> 30,000 × 12 = 360,000, so the **overpayment** is 60,000

The small monthly sum hides the total. Always ask: how much will I pay **altogether**?

~~~sim
finance mode=loan
~~~

A longer loan means smaller payments but a larger overpayment.

## One number to compare

Besides the interest there may be fees and insurance. To compare offers, look for the figure that includes them: in Armenia the **annual actual interest rate** (տարեկան փաստացի տոկոսադրույք), in Russia the **full cost of the loan** (ПСК). "0%" in large letters may stand next to a high fee in small ones.

## When can a loan make sense?

~~~sim
sort
Usually sensible or usually risky?
# Can make sense | Risky
- A home, after calculating the payments calmly = 1
- Training that will help you earn = 1
- A repair of the only heating before winter = 1
- A new phone when the old one works = 2
- A holiday you will still be paying for next year = 2
- A new loan to pay an old one, again and again = 2
> Ask whether the thing will last longer than the payments.
~~~

~~~sim
safety level=care
- Never sign for a friend's or a relative's loan as a "formality": by law the debt becomes yours.
- Quick small loans may charge very high interest. Check the yearly figure, not the daily one.
- If you or your family can't pay, contact the lender early and ask to change the schedule. Hiding makes the debt grow.
~~~

## Protection against haste

In Russia a consumer loan from 50,000 to 200,000 roubles is paid out only 4 hours after signing, and a larger one after 48 hours. During this **cooling-off period** you may refuse it free of charge. An adult there can also set a free **ban on loans** in their own name through the state services portal, which stops scammers.

## Practice

1. A laptop costs 400,000, or 38,000 a month for 12 months. Find the overpayment.
2. In the experiment, compare 6 and 24 months.
3. List three questions to ask before any loan.`,
    hy: `Վարկը լրացուցիչ փող չէ։ Դա քո **ապագա** գումարն է, որը ծախսում ես այսօր, գումարած վճար վարկատուին։ Բանկերը վարկ են տալիս չափահասներին, բայց կանոններն արժե հասկանալ դեռ 18 տարեկանից առաջ։

## Ի՞նչ արժե

Հեռախոսն արժե 300 000 դրամ։ Խանութն առաջարկում է՝ «ամսական ընդամենը 30 000՝ 12 ամիս»․

> 30 000 × 12 = 360 000, ուրեմն **գերավճարը** 60 000 է

Ամսական փոքր գումարը թաքցնում է ընդհանուրը։ Միշտ հարցրո՛ւ՝ **ընդամենը** որքա՞ն եմ վճարելու։

~~~sim
finance mode=loan
~~~

Որքան երկար է վարկը, այնքան փոքր է ամսական վճարը, բայց մեծ՝ գերավճարը։

## Մեկ թիվ՝ համեմատելու համար

Տոկոսից բացի կարող են լինել միջնորդավճարներ և ապահովագրություն։ Առաջարկները համեմատելու համար փնտրի՛ր այն թիվը, որը դրանք ներառում է․ Հայաստանում դա **տարեկան փաստացի տոկոսադրույքն** է, Ռուսաստանում՝ **վարկի լրիվ արժեքը** (ПСК)։ Մեծ տառերով «0%»-ի կողքին մանր տառերով կարող է բարձր միջնորդավճար գրված լինել։

## Ե՞րբ կարող է վարկն իմաստ ունենալ

~~~sim
sort
Սովորաբար խելամի՞տ է, թե՞ ռիսկային։
# Կարող է իմաստ ունենալ | Ռիսկային է
- Բնակարան՝ վճարները հանգիստ հաշվարկելուց հետո = 1
- Ուսուցում, որը կօգնի վաստակել = 1
- Միակ ջեռուցման նորոգումը ձմռանից առաջ = 1
- Նոր հեռախոս, երբ հինն աշխատում է = 2
- Արձակուրդ, որի համար հաջորդ տարի էլ կվճարես = 2
- Կրկին ու կրկին նոր վարկ՝ հինը փակելու համար = 2
> Հարցրո՛ւ՝ իրն ավելի երկար կծառայի՞, քան վճարումները կտևեն։
~~~

~~~sim
safety level=care
- Երբեք «ձևականորեն» մի՛ ստորագրիր ընկերոջ կամ բարեկամի վարկի համար․ օրենքով պարտքը քոնն է դառնում։
- Արագ փոքր վարկերը կարող են շատ բարձր տոկոս ունենալ։ Նայի՛ր տարեկան թվին, ոչ թե օրականին։
- Եթե դու կամ ընտանիքդ չեք կարողանում վճարել, շուտ դիմե՛ք վարկատուին և խնդրե՛ք փոխել ժամանակացույցը։ Թաքնվելիս պարտքն աճում է։
~~~

## Պաշտպանություն շտապողականությունից

Ռուսաստանում 50 000-ից 200 000 ռուբլու սպառողական վարկը տրվում է ստորագրելուց միայն 4 ժամ անց, իսկ ավելի մեծը՝ 48 ժամ անց։ Այդ **«սառեցման» ժամանակահատվածում** կարելի է անվճար հրաժարվել։ Չափահասն այնտեղ կարող է նաև պետական ծառայությունների կայքով անվճար **արգելել վարկերն** իր անունով, ինչը կանգնեցնում է խարդախներին։

## Առաջադրանքներ

1. Նոթբուքն արժե 400 000 կամ ամսական 38 000՝ 12 ամիս։ Գտի՛ր գերավճարը։
2. Փորձում համեմատի՛ր 6 և 24 ամիսը։
3. Գրի՛ր երեք հարց, որ պետք է տալ ցանկացած վարկից առաջ։`,
    ru: `Кредит — не лишние деньги. Это твои **будущие** деньги, потраченные сегодня, плюс плата тому, кто одолжил. Банки дают кредиты взрослым, но понять правила стоит ещё до 18 лет.

## Сколько это стоит?

Телефон стоит 60 000 рублей. Магазин предлагает «всего 6000 в месяц на 12 месяцев»:

> 6000 × 12 = 72 000, значит, **переплата** — 12 000

Маленький платёж прячет общую сумму. Всегда спрашивай: сколько я заплачу **всего**?

~~~sim
finance mode=loan
~~~

Чем длиннее кредит, тем меньше платёж и тем больше переплата.

## Одно число для сравнения

Кроме процентов бывают комиссии и страховка. Чтобы сравнить предложения, ищи число, в котором всё это учтено: в Армении это **фактическая годовая процентная ставка** (տարեկան փաստացի տոկոսադրույք), в России — **полная стоимость кредита** (ПСК). Рядом с крупным «0%» мелким шрифтом может стоять большая комиссия.

## Когда кредит может иметь смысл?

~~~sim
sort
Обычно разумно или обычно рискованно?
# Может иметь смысл | Рискованно
- Жильё, если спокойно посчитать платежи = 1
- Обучение, которое поможет зарабатывать = 1
- Ремонт единственного отопления перед зимой = 1
- Новый телефон, когда старый работает = 2
- Отпуск, за который платить ещё и в следующем году = 2
- Снова и снова новый кредит, чтобы закрыть старый = 2
> Спроси себя: прослужит ли вещь дольше, чем продлятся платежи?
~~~

~~~sim
safety level=care
- Никогда не подписывай чужой кредит, даже друга или родственника, «для формальности»: по закону долг станет твоим.
- У быстрых маленьких займов бывают очень высокие проценты. Смотри на годовое число, а не на дневное.
- Если ты или семья не можете платить, обратитесь к кредитору заранее и попросите изменить график. Если прятаться, долг растёт.
~~~

## Защита от спешки

В России потребительский кредит от 50 000 до 200 000 рублей выдают только через 4 часа после подписания, а больший — через 48 часов. В этот **период охлаждения** можно бесплатно отказаться. Взрослый может также бесплатно поставить через Госуслуги **самозапрет на кредиты**, и это мешает мошенникам.

## Задания

1. Ноутбук стоит 80 000 или 7600 в месяц на 12 месяцев. Найди переплату.
2. В опыте сравни 6 и 24 месяца.
3. Запиши три вопроса, которые надо задать перед любым кредитом.`,
  },
  [
    num(t("A bicycle costs 90,000 dram, or 9000 a month for 12 months. What is the overpayment in dram?", "Հեծանիվն արժե 90 000 դրամ կամ ամսական 9000՝ 12 ամիս։ Քանի՞ դրամ է գերավճարը։", "Велосипед стоит 90 000 драмов или 9000 в месяц на 12 месяцев. Сколько драмов составит переплата?"), 18000, { explanation: t("9000 × 12 = 108,000; 108,000 − 90,000 = 18,000.", "9000 × 12 = 108 000, 108 000 − 90 000 = 18 000։", "9000 × 12 = 108 000; 108 000 − 90 000 = 18 000.") }),
    q(t("The same loan is stretched from 12 to 36 months at the same rate. What happens?", "Նույն վարկը նույն տոկոսով 12 ամսից երկարացնում են 36-ի։ Ի՞նչ է լինում։", "Тот же кредит под тот же процент растянули с 12 до 36 месяцев. Что изменится?"), [t("The monthly payment falls and the overpayment grows", "Ամսական վճարը նվազում է, գերավճարը՝ աճում", "Платёж станет меньше, а переплата больше"), t("Both fall", "Երկուսն էլ նվազում են", "Уменьшится и то и другое"), t("Nothing changes", "Ոչինչ չի փոխվում", "Ничего не изменится"), t("The bank pays you", "Բանկն է քեզ վճարում", "Банк заплатит тебе")], 0, t("You use the bank's money longer, so you pay more interest.", "Բանկի գումարից ավելի երկար ես օգտվում, ուստի ավելի շատ տոկոս ես վճարում։", "Чужими деньгами пользуешься дольше и платишь больше процентов.")),
    q(t("A relative asks an adult to sign for a loan \"just as a formality\". Who will have to repay it?", "Բարեկամը չափահասին խնդրում է «ձևականորեն» ստորագրել վարկի համար։ Ո՞վ պետք է վերադարձնի այն։", "Родственник просит взрослого подписать кредит «просто для формальности». Кому придётся его возвращать?"), [t("Nobody", "Ոչ ոք", "Никому"), t("The bank employee", "Բանկի աշխատակիցը", "Сотруднику банка"), t("The person who signed", "Ստորագրողը", "Тому, кто подписал")], 2, t("A signature is an obligation, whatever was promised in words.", "Ստորագրությունը պարտավորություն է՝ անկախ բանավոր խոստումներից։", "Подпись — это обязательство, что бы ни обещали на словах.")),
    q(t("The family can't make next month's loan payment. What is the wisest step?", "Ընտանիքը չի կարողանա կատարել վարկի հաջորդ ամսվա վճարումը։ Ո՞րն է ամենախելամիտ քայլը։", "Семья не сможет внести следующий платёж по кредиту. Какой шаг самый разумный?"), [t("Ignore the bank's calls", "Չպատասխանել բանկի զանգերին", "Не отвечать на звонки банка"), t("Contact the lender early and ask for a new schedule", "Շուտ դիմել վարկատուին և նոր ժամանակացույց խնդրել", "Заранее обратиться к кредитору и попросить новый график"), t("Take a quick loan at any interest", "Վերցնել արագ վարկ՝ ցանկացած տոկոսով", "Взять быстрый заём под любой процент")], 1, t("Lenders can often change a schedule if you ask in time.", "Եթե ժամանակին դիմես, վարկատուն հաճախ կարող է փոխել ժամանակացույցը։", "Если обратиться вовремя, график часто можно изменить.")),
  ],
);

const inflation = lesson(
  "inflation",
  ["Inflation: why prices rise", "Գնաճ․ ինչու են գներն աճում", "Инфляция: почему растут цены"],
  {
    en: ["Explain what inflation is", "Compare a wage or a deposit with inflation", "Know what a central bank does about prices"],
    hy: ["Բացատրել, թե ինչ է գնաճը", "Աշխատավարձը կամ ավանդը համեմատել գնաճի հետ", "Իմանալ, թե ինչ է անում կենտրոնական բանկը գների հետ"],
    ru: ["Объяснять, что такое инфляция", "Сравнивать зарплату или вклад с инфляцией", "Знать, что центральный банк делает с ценами"],
  },
  {
    en: `Ask your grandparents what bread cost when they were young. The bread is the same, but the number is not. A general rise in prices over time is called **inflation**.

One product getting dearer is not yet inflation: strawberries rise in winter and fall in summer. Inflation is when **most** things get dearer and the same money buys less.

## How it is measured

Statisticians follow the price of a **basket**: food, clothes, transport, rent, medicine and many other things an ordinary family buys. If the basket cost 100,000 a year ago and costs 105,000 today, yearly inflation is 5%.

Your own inflation may differ. A family that spends most of its money on food notices food prices more than the average shows.

## Why does it happen?

- People and firms want to buy more than the economy can make.
- Production gets dearer: fuel, raw materials, wages.
- The currency weakens, so imported goods cost more.
- People expect prices to rise and hurry to buy.

## Real money

A wage rose by 6% and prices by 8%. In number there is more money, but it buys about 2% less. Economists call the number **nominal** and what it buys **real**.

> Real change ≈ change in money − inflation

The same goes for savings: a deposit at 7% with 5% inflation really grows by about 2%.

## Who watches over prices?

The central bank. In 2026 the Central Bank of Armenia aims for inflation of about **3%** a year and the Bank of Russia for about **4%**. Its main tool is the key rate: when it goes up, loans get dearer, people borrow and spend less, and prices grow more slowly. Falling prices are not a dream either: if everyone waits for tomorrow's lower price, shops and factories lose work.

~~~sim
sort
Is it a sign of inflation or an ordinary change of one price?
# Inflation | One price
- The whole yearly basket got 6% dearer = 1
- Over three years food, transport and rent all rose = 1
- Tomatoes are dearer in January = 2
- A shop gave a discount on last year's phone = 2
> Inflation is about the general level of prices.
~~~

## Practice

1. Make your own basket of ten items and write down their prices. Repeat it in three months.
2. A wage rose from 200,000 to 210,000, prices by 7%. Did life get easier?
3. Find the latest yearly inflation on the site of your country's statistics office.`,
    hy: `Հարցրո՛ւ տատիկիդ ու պապիկիդ, թե որքան արժեր հացը, երբ նրանք երիտասարդ էին։ Հացը նույնն է, իսկ թիվը՝ ոչ։ Ժամանակի ընթացքում գների ընդհանուր աճը կոչվում է **գնաճ**։

Մեկ ապրանքի թանկանալը դեռ գնաճ չէ․ ելակը ձմռանը թանկանում է, ամռանը՝ էժանանում։ Գնաճ է, երբ թանկանում է ապրանքների **մեծ մասը**, և նույն գումարով ավելի քիչ բան ես գնում։

## Ինչպե՞ս են այն չափում

Վիճակագիրները հետևում են **զամբյուղի** գնին, որի մեջ մտնում են սնունդը, հագուստը, տրանսպորտը, վարձը, դեղերը և շատ այլ բաներ, որ գնում է սովորական ընտանիքը։ Եթե զամբյուղը մեկ տարի առաջ արժեր 100 000, իսկ այսօր՝ 105 000, տարեկան գնաճը 5% է։

Քո անձնական գնաճը կարող է տարբերվել։ Սննդի վրա գումարի մեծ մասը ծախսող ընտանիքը սննդի թանկացումն ավելի ուժեղ է զգում, քան ցույց է տալիս միջին թիվը։

## Ինչո՞ւ է այն առաջանում

- Մարդիկ և ընկերություններն ուզում են գնել ավելին, քան տնտեսությունը կարող է արտադրել։
- Թանկանում է արտադրությունը՝ վառելիքը, հումքը, աշխատավարձը։
- Արժույթը թուլանում է, և ներմուծված ապրանքները թանկանում են։
- Մարդիկ սպասում են, որ գները կաճեն, և շտապում են գնել։

## Իրական գումարը

Աշխատավարձն աճել է 6%-ով, գները՝ 8%-ով։ Թվով գումարն ավելի շատ է, բայց դրանով մոտ 2%-ով պակաս բան կգնես։ Թիվը տնտեսագետներն անվանում են **անվանական**, իսկ այն, ինչ կարելի է գնել՝ **իրական** արժեք։

> Իրական փոփոխություն ≈ գումարի փոփոխություն − գնաճ

Նույնը վերաբերում է խնայողությանը․ 5% գնաճի դեպքում 7%-անոց ավանդն իրականում աճում է մոտ 2%-ով։

## Ո՞վ է հետևում գներին

Կենտրոնական բանկը։ 2026 թվականին Հայաստանի կենտրոնական բանկի նպատակը տարեկան մոտ **3%** գնաճն է, Ռուսաստանի բանկինը՝ մոտ **4%**։ Նրա գլխավոր գործիքը հիմնական տոկոսադրույքն է (Հայաստանում՝ վերաֆինանսավորման տոկոսադրույքը)․ երբ այն բարձրանում է, վարկերը թանկանում են, մարդիկ քիչ են պարտք վերցնում ու ծախսում, և գներն ավելի դանդաղ են աճում։ Գների անկումն էլ երազանք չէ․ եթե բոլորը սպասեն վաղվա ցածր գնին, խանութներն ու գործարաններն առանց գործի կմնան։

~~~sim
sort
Գնաճի նշա՞ն է, թե՞ մեկ գնի սովորական փոփոխություն։
# Գնաճ | Մեկ գին
- Տարեկան ամբողջ զամբյուղը թանկացել է 6%-ով = 1
- Երեք տարում թանկացել են և՛ սնունդը, և՛ տրանսպորտը, և՛ վարձը = 1
- Լոլիկը հունվարին ավելի թանկ է = 2
- Խանութը զեղչել է անցյալ տարվա հեռախոսը = 2
> Գնաճը գների ընդհանուր մակարդակի մասին է։
~~~

## Առաջադրանքներ

1. Կազմի՛ր տասն ապրանքից քո զամբյուղը և գրի՛ր գները։ Կրկնի՛ր երեք ամիս անց։
2. Աշխատավարձը 200 000-ից դարձել է 210 000, իսկ գներն աճել են 7%-ով։ Կյանքը հեշտացե՞լ է։
3. Քո երկրի վիճակագրական ծառայության կայքում գտի՛ր վերջին տարեկան գնաճը։`,
    ru: `Спроси бабушку или дедушку, сколько стоил хлеб в их молодости. Хлеб тот же, а число другое. Общий рост цен со временем называется **инфляцией**.

Если подорожал один товар, это ещё не инфляция: клубника дорожает зимой и дешевеет летом. Инфляция — когда дорожает **большинство** товаров и на те же деньги можно купить меньше.

## Как её измеряют

Статистики следят за ценой **корзины**: еда, одежда, транспорт, аренда, лекарства и многое другое, что покупает обычная семья. Если год назад корзина стоила 100 000, а сегодня 105 000, годовая инфляция — 5%.

Твоя личная инфляция может быть другой. Семья, у которой большая часть денег уходит на еду, чувствует подорожание продуктов сильнее, чем показывает среднее число.

## Почему она возникает?

- Люди и фирмы хотят купить больше, чем экономика может произвести.
- Дорожает производство: топливо, сырьё, труд.
- Валюта слабеет, и импортные товары дорожают.
- Люди ждут роста цен и спешат купить.

## Реальные деньги

Зарплата выросла на 6%, а цены — на 8%. По числу денег больше, но купить на них можно примерно на 2% меньше. Число экономисты называют **номинальным**, а то, что на него можно купить, — **реальным**.

> Реальное изменение ≈ изменение суммы − инфляция

То же и со сбережениями: вклад под 7% при инфляции 5% на деле растёт примерно на 2%.

## Кто следит за ценами?

Центральный банк. В 2026 году цель Центрального банка Армении — инфляция около **3%** в год, а Банка России — около **4%**. Главный инструмент — ключевая ставка (в Армении — ставка рефинансирования): когда она растёт, кредиты дорожают, люди меньше занимают и тратят, и цены растут медленнее. Падение цен — тоже не мечта: если все ждут завтрашней низкой цены, магазины и заводы остаются без работы.

~~~sim
sort
Это признак инфляции или обычное изменение одной цены?
# Инфляция | Одна цена
- Вся годовая корзина подорожала на 6% = 1
- За три года подорожали и еда, и транспорт, и аренда = 1
- Помидоры в январе дороже = 2
- Магазин сделал скидку на прошлогодний телефон = 2
> Инфляция — это про общий уровень цен.
~~~

## Задания

1. Составь свою корзину из десяти товаров и запиши цены. Повтори через три месяца.
2. Зарплата выросла с 50 000 до 52 500, а цены — на 7%. Стало ли жить легче?
3. Найди на сайте статистической службы своей страны последнюю годовую инфляцию.`,
  },
  [
    q(t("Which situation is inflation?", "Ո՞ր դեպքն է գնաճ։", "В каком случае это инфляция?"), [t("Strawberries get dearer in winter", "Ելակը թանկանում է ձմռանը", "Клубника дорожает зимой"), t("One café raises the price of tea", "Մեկ սրճարան թանկացնում է թեյը", "Одно кафе подняло цену на чай"), t("Over a year most goods and services get dearer", "Մեկ տարում թանկանում է ապրանքների և ծառայությունների մեծ մասը", "За год дорожает большинство товаров и услуг")], 2, t("Inflation is a rise in the general level of prices.", "Գնաճը գների ընդհանուր մակարդակի աճն է։", "Инфляция — это рост общего уровня цен.")),
    q(t("A wage grew by 5% and prices by 9% in the same year. What happened to what the wage can buy?", "Նույն տարում աշխատավարձն աճել է 5%-ով, գները՝ 9%-ով։ Ի՞նչ է եղել աշխատավարձի գնողունակության հետ։", "За год зарплата выросла на 5%, а цены — на 9%. Что стало с тем, сколько на неё можно купить?"), [t("It can buy less", "Դրանով ավելի քիչ բան կարելի է գնել", "Купить можно меньше"), t("It can buy more", "Դրանով ավելի շատ բան կարելի է գնել", "Купить можно больше"), t("Exactly the same", "Ճիշտ նույնքան", "Ровно столько же")], 0, t("Prices grew faster, so real income fell by about 4%.", "Գներն ավելի արագ են աճել, ուստի իրական եկամուտը նվազել է մոտ 4%-ով։", "Цены росли быстрее, и реальный доход упал примерно на 4%.")),
    num(t("A basket of goods cost 80,000 a year ago and costs 84,000 today. What is the yearly inflation in percent?", "Ապրանքների զամբյուղը մեկ տարի առաջ արժեր 80 000, այսօր՝ 84 000։ Քանի՞ տոկոս է տարեկան գնաճը։", "Корзина товаров год назад стоила 80 000, а сегодня 84 000. Сколько процентов составила годовая инфляция?"), 5, { explanation: t("4000 ÷ 80,000 = 0.05 = 5%.", "4000 ÷ 80 000 = 0,05 = 5%։", "4000 ÷ 80 000 = 0,05 = 5%.") }),
    q(t("What usually happens when a central bank raises its key rate?", "Սովորաբար ի՞նչ է լինում, երբ կենտրոնական բանկը բարձրացնում է հիմնական տոկոսադրույքը։", "Что обычно происходит, когда центральный банк повышает ключевую ставку?"), [t("All prices are fixed by law", "Բոլոր գներն ամրագրվում են օրենքով", "Все цены закрепляют законом"), t("Loans get dearer and price growth slows", "Վարկերը թանկանում են, և գների աճը դանդաղում է", "Кредиты дорожают, и рост цен замедляется"), t("New banknotes are given out free", "Անվճար նոր թղթադրամներ են բաժանվում", "Бесплатно раздают новые купюры"), t("Taxes are cancelled", "Հարկերը վերացվում են", "Отменяют налоги")], 1, t("People borrow and spend less, so sellers raise prices more slowly.", "Մարդիկ քիչ են պարտք վերցնում ու ծախսում, և վաճառողները գներն ավելի դանդաղ են բարձրացնում։", "Люди меньше занимают и тратят, и продавцы поднимают цены медленнее.")),
  ],
);

const taxesPayslip = lesson(
  "taxes-and-payslip",
  ["Taxes and your first payslip", "Հարկեր և առաջին հաշվարկային թերթիկը", "Налоги и первый расчётный листок"],
  {
    en: ["Tell gross pay from net pay", "Calculate a simple payslip for Armenia and Russia", "Explain what taxes pay for"],
    hy: ["Տարբերել հաշվարկված և «մաքուր» աշխատավարձը", "Հաշվել պարզ հաշվարկային թերթիկ Հայաստանի և Ռուսաստանի համար", "Բացատրել, թե ինչի են ծախսվում հարկերը"],
    ru: ["Отличать начисленную зарплату от выданной на руки", "Рассчитывать простой листок для Армении и России", "Объяснять, на что идут налоги"],
  },
  {
    en: `The job advert promises one sum and a smaller one arrives on the card. Nobody has cheated you: part of the pay went to taxes and contributions. The pay before deductions is **gross**, and what you receive is **net**.

## What is taken from the wage (2026)

| | Armenia | Russia |
|---|---|---|
| Income tax | 20% | 13% on income up to 2.4 million roubles a year, more on the part above |
| Pension | 5% on wages up to 500,000 dram a month | the employer pays contributions on top of the wage |
| Other | a small fixed stamp payment; health insurance for many wages above 200,000 dram | none in the ordinary case |

In both countries the employer calculates the tax and sends it to the state for you.

## Two examples

**Armenia**, gross 200,000 dram: tax 40,000 (20%), pension 10,000 (5%). What remains is 150,000, minus the small stamp payment.

**Russia**, gross 60,000 roubles: tax 7800 (13%). Net pay is 52,200.

Always ask at an interview: "Is that sum before or after tax?"

## Taxes hidden in prices

Shops include **value added tax** in the price. The ordinary rate is 20% in Armenia and 22% in Russia since 2026, with a lower rate for some goods there. So when you buy a chocolate bar, you pay tax too.

~~~sim
finance mode=tax
~~~

## Where does the money go?

To schools, hospitals, roads, police, courts, the army, pensions and help for families in need. Citizens have the right to ask how it is spent.

~~~sim
safety level=care
- "Pay in an envelope" without a contract looks bigger, but you lose sick pay, pension and protection if you are not paid.
- Teenagers may work only under special rules on age, hours and safety. Sign a written contract, and let your parents read it first.
- Rates change. Check them on the tax service's site.
~~~

## Practice

1. Calculate the net pay for 300,000 dram gross, counting only the 20% and 5%.
2. Calculate the net pay for 45,000 roubles gross at 13%.
3. List five things you used today that taxes pay for.`,
    hy: `Հայտարարության մեջ մեկ գումար է գրված, իսկ քարտին ավելի քիչն է գալիս։ Քեզ չեն խաբել․ աշխատավարձի մի մասը գնացել է հարկերին և վճարներին։ Պահումներից առաջ եղած գումարը **հաշվարկված** («կեղտոտ») աշխատավարձն է, իսկ ստացածդ՝ **«մաքուր»** աշխատավարձը։

## Ի՞նչ է պահվում աշխատավարձից (2026)

| | Հայաստան | Ռուսաստան |
|---|---|---|
| Եկամտային հարկ | 20% | 13%՝ տարեկան մինչև 2,4 միլիոն ռուբլի եկամտից, դրանից ավելի մասից՝ ավելի շատ |
| Կենսաթոշակ | 5%՝ մինչև 500 000 դրամ ամսական աշխատավարձից | վճարները կատարում է գործատուն՝ աշխատավարձից բացի |
| Այլ | փոքր հաստատուն դրոշմանիշային վճար, իսկ 200 000 դրամից բարձր շատ աշխատավարձերից՝ նաև առողջության ապահովագրություն | սովորական դեպքում՝ ոչինչ |

Երկու երկրում էլ հարկը հաշվում և քո փոխարեն պետությանն է փոխանցում գործատուն։

## Երկու օրինակ

**Հայաստան**, հաշվարկված 200 000 դրամ․ հարկը՝ 40 000 (20%), կենսաթոշակը՝ 10 000 (5%)։ Մնում է 150 000՝ հանած փոքր դրոշմանիշային վճարը։

**Ռուսաստան**, հաշվարկված 60 000 ռուբլի․ հարկը՝ 7800 (13%)։ «Մաքուրը»՝ 52 200։

Հարցազրույցին միշտ հարցրո՛ւ․ «Այդ գումարը հարկերից առա՞ջ է, թե՞ հետո»։

## Գների մեջ թաքնված հարկը

Խանութները գնի մեջ ներառում են **ավելացված արժեքի հարկը** (ԱԱՀ)։ Սովորական դրույքը Հայաստանում 20% է, Ռուսաստանում 2026 թվականից՝ 22%, իսկ որոշ ապրանքների համար այնտեղ ավելի ցածր դրույք կա։ Ուրեմն շոկոլադ գնելիս էլ հարկ ես վճարում։

~~~sim
finance mode=tax
~~~

## Ո՞ւր է գնում այդ գումարը

Դպրոցներին, հիվանդանոցներին, ճանապարհներին, ոստիկանությանը, դատարաններին, բանակին, կենսաթոշակներին և կարիքավոր ընտանիքներին։ Քաղաքացիներն իրավունք ունեն հարցնելու, թե ինչպես է այն ծախսվում։

~~~sim
safety level=care
- «Ծրարով» աշխատավարձն առանց պայմանագրի ավելի մեծ է թվում, բայց կորցնում ես անաշխատունակության նպաստը, կենսաթոշակը և պաշտպանությունը, եթե քեզ չվճարեն։
- Դեռահասները կարող են աշխատել միայն տարիքի, ժամերի և անվտանգության հատուկ կանոններով։ Կնքի՛ր գրավոր պայմանագիր, իսկ մինչ այդ թող ծնողներդ կարդան այն։
- Դրույքաչափերը փոխվում են։ Ստուգի՛ր դրանք հարկային ծառայության կայքում։
~~~

## Առաջադրանքներ

1. Հաշվի՛ր «մաքուր» աշխատավարձը 300 000 դրամից՝ հաշվի առնելով միայն 20%-ը և 5%-ը։
2. Հաշվի՛ր «մաքուրը» 45 000 ռուբլուց՝ 13%-ի դեպքում։
3. Գրի՛ր այսօր օգտագործածդ հինգ բան, որոնց համար վճարում են հարկերով։`,
    ru: `В объявлении о работе одна сумма, а на карту приходит меньше. Тебя не обманули: часть ушла на налоги и взносы. Зарплата до вычетов — **начисленная** («грязная»), а то, что получаешь, — **на руки** («чистая»).

## Что удерживают из зарплаты (2026)

| | Армения | Россия |
|---|---|---|
| Подоходный налог | 20% | 13% с дохода до 2,4 миллиона рублей в год, с части выше — больше |
| Пенсия | 5% с зарплаты до 500 000 драмов в месяц | взносы платит работодатель сверх зарплаты |
| Другое | небольшой фиксированный гербовый платёж; со многих зарплат выше 200 000 драмов — медицинская страховка | в обычном случае ничего |

В обеих странах налог считает и перечисляет государству работодатель.

## Два примера

**Армения**, начислено 200 000 драмов: налог 40 000 (20%), пенсия 10 000 (5%). Остаётся 150 000 минус небольшой гербовый платёж.

**Россия**, начислено 60 000 рублей: налог 7800 (13%). На руки — 52 200.

На собеседовании всегда спрашивай: «Это сумма до вычета налога или на руки?»

## Налог, спрятанный в цене

Магазины включают в цену **налог на добавленную стоимость** (НДС). Обычная ставка в Армении — 20%, в России с 2026 года — 22%, а для некоторых товаров там ставка ниже. Так что, покупая шоколадку, ты тоже платишь налог.

~~~sim
finance mode=tax
~~~

## Куда идут эти деньги?

На школы, больницы, дороги, полицию, суды, армию, пенсии и помощь семьям, которым трудно. Граждане вправе спрашивать, как их тратят.

~~~sim
safety level=care
- Зарплата «в конверте» без договора кажется больше, но ты теряешь больничный, пенсию и защиту, если тебе не заплатят.
- Подросткам можно работать только по особым правилам о возрасте, часах и безопасности. Подписывай письменный договор, а сначала пусть его прочитают родители.
- Ставки меняются. Проверяй их на сайте налоговой службы.
~~~

## Задания

1. Посчитай, сколько останется от 300 000 драмов, если учесть только 20% и 5%.
2. Посчитай сумму на руки с 45 000 рублей при 13%.
3. Назови пять вещей, которыми ты сегодня пользовался и за которые платят налогами.`,
  },
  [
    q(t("What is net pay?", "Ի՞նչ է «մաքուր» աշխատավարձը։", "Что такое зарплата «на руки»?"), [t("Pay before any deductions", "Աշխատավարձը՝ պահումներից առաջ", "Зарплата до всех вычетов"), t("What is left after tax and contributions", "Այն, ինչ մնում է հարկերից և վճարներից հետո", "То, что остаётся после налогов и взносов"), t("The employer's profit", "Գործատուի շահույթը", "Прибыль работодателя")], 1, t("Net is the sum that reaches you.", "Սա այն գումարն է, որը հասնում է քեզ։", "Это сумма, которая доходит до тебя.")),
    num(t("In Russia a person's gross pay is 50,000 roubles and the tax is 13%. How many roubles does the person receive?", "Ռուսաստանում մարդու հաշվարկված աշխատավարձը 50 000 ռուբլի է, հարկը՝ 13%։ Քանի՞ ռուբլի կստանա։", "В России человеку начислили 50 000 рублей, налог 13%. Сколько рублей он получит на руки?"), 43500, { explanation: t("50,000 × 0.13 = 6500; 50,000 − 6500 = 43,500.", "50 000 × 0,13 = 6500, 50 000 − 6500 = 43 500։", "50 000 × 0,13 = 6500; 50 000 − 6500 = 43 500.") }),
    q(t("What is a danger of being paid \"in an envelope\" with no contract?", "Ո՞րն է առանց պայմանագրի՝ «ծրարով» վճարվելու վտանգը։", "Чем опасна зарплата «в конверте» без договора?"), [t("You are taxed twice", "Կրկնակի հարկ ես վճարում", "Налог берут дважды"), t("Banknotes wear out faster", "Թղթադրամներն ավելի շուտ են մաշվում", "Купюры быстрее изнашиваются"), t("You must work at weekends", "Պետք է աշխատես շաբաթ-կիրակի", "Придётся работать в выходные"), t("You have no proof if you are not paid", "Ապացույց չունես, եթե քեզ չվճարեն", "Нечем доказать, что тебе не заплатили")], 3, t("Without a contract there is no sick pay, pension record or legal protection.", "Առանց պայմանագրի չկա ո՛չ անաշխատունակության նպաստ, ո՛չ կենսաթոշակային գրանցում, ո՛չ պաշտպանություն։", "Без договора нет больничного, пенсионного стажа и защиты закона.")),
    q(t("Who pays value added tax in the end?", "Վերջին հաշվով ո՞վ է վճարում ավելացված արժեքի հարկը։", "Кто в итоге платит налог на добавленную стоимость?"), [t("The buyer, inside the price", "Գնորդը՝ գնի մեջ", "Покупатель, внутри цены"), t("Only factories", "Միայն գործարանները", "Только заводы"), t("Only foreigners", "Միայն օտարերկրացիները", "Только иностранцы")], 0, t("It is already included in the price on the shelf.", "Այն արդեն ներառված է գնապիտակի գնի մեջ։", "Он уже включён в цену на полке.")),
  ],
);

const insurance = lesson(
  "insurance",
  ["Insurance: sharing big losses", "Ապահովագրություն․ մեծ վնասի բաշխում", "Страхование: делим большие потери"],
  {
    en: ["Explain how insurance works", "Understand premium, sum insured and excess", "Decide which risks are worth insuring"],
    hy: ["Բացատրել, թե ինչպես է աշխատում ապահովագրությունը", "Հասկանալ ապահովագրավճարը, ապահովագրական գումարը և չհատուցվող մասը", "Որոշել, թե որ ռիսկերն արժե ապահովագրել"],
    ru: ["Объяснять, как работает страхование", "Понимать, что такое взнос, страховая сумма и франшиза", "Решать, какие риски стоит страховать"],
  },
  {
    en: `A hundred families live in a village. Every year fire destroys, on average, one house worth 20 million dram. No family can rebuild alone. But if each pays 200,000 a year into a common fund, there is money for the family whose house burnt down. That is the idea of **insurance**: many pay a little so that nobody loses everything.

## The key words

- **Premium**: what you pay for the insurance.
- **Policy**: the contract.
- **Insured event**: what must happen for the insurer to pay.
- **Sum insured**: the most it will pay.
- **Excess**: the part of the loss you cover yourself.
- **Exclusions**: cases when nothing is paid. Read these first!

If nothing happens, the premium is not returned. You did not lose it: you bought a year of protection.

## Compulsory and voluntary

Car owners must insure their **liability**: in Armenia it is called ԱՊՊԱ, in Russia ОСАГО. This insurance pays for the harm the driver causes to **others**. Repairing the driver's own car needs a separate, voluntary insurance. Travel, home and accident insurance are also usually voluntary, although some countries ask travellers for it before giving a visa.

## What is worth insuring?

Compare how likely the loss is with how hard it would hit you.

~~~sim
sort
Insure it, or cover it from your own savings?
# Worth thinking about insurance | Own savings
- Medical treatment on a trip abroad = 1
- A fire in the family's only home = 1
- Harm to other people in a car accident = 1
- A lost pen = 2
- An old cheap pair of headphones = 2
- A scratched phone case = 2
> Insure what would ruin you. Small losses are cheaper to cover yourself.
~~~

~~~sim
safety level=care
- Don't sign a policy you haven't read: look for exclusions, the sum and the deadline for reporting.
- Check that the company is licensed, on the central bank's site. A false policy pays nothing.
- Lying about an accident to get money is fraud, a crime.
~~~

## After an accident

Safety first. Then photograph the damage, report it within the time in the contract and keep all papers.

## Practice

1. Ask at home which insurances the family has.
2. Find three exclusions in the conditions of a travel policy.
3. A premium is 15,000 a year, the possible loss is 20,000. Would you insure? Explain.`,
    hy: `Գյուղում հարյուր ընտանիք է ապրում։ Տարեկան միջինում մեկ տուն՝ 20 միլիոն դրամ արժողությամբ, այրվում է։ Ոչ մի ընտանիք մենակ չի կարողանա այն վերականգնել։ Բայց եթե յուրաքանչյուրը տարեկան 200 000 դրամ դնի ընդհանուր ֆոնդ, տուժած ընտանիքի համար գումար կլինի։ Սա է **ապահովագրության** գաղափարը․ շատերը քիչ են վճարում, որպեսզի ոչ ոք ամեն ինչ չկորցնի։

## Գլխավոր բառերը

- **Ապահովագրավճար**․ այն, ինչ վճարում ես ապահովագրության համար։
- **Վկայագիր**․ պայմանագիրը հաստատող փաստաթուղթը։
- **Ապահովագրական պատահար**․ այն, ինչ պետք է տեղի ունենա, որ ընկերությունը վճարի։
- **Ապահովագրական գումար**․ առավելագույնը, որ կվճարեն։
- **Չհատուցվող մաս**․ վնասի այն մասը, որ ինքդ ես ծածկում։
- **Բացառություններ**․ դեպքեր, երբ ոչինչ չի վճարվում։ Սկսի՛ր հենց սրանցից։

Եթե ոչինչ չի պատահում, վճարը չի վերադարձվում։ Դու չես կորցրել այն․ գնել ես մեկ տարվա պաշտպանություն։

## Պարտադիր և կամավոր

Ավտոմեքենայի տերերը պարտավոր են ապահովագրել իրենց **պատասխանատվությունը**․ Հայաստանում դա կոչվում է ԱՊՊԱ, Ռուսաստանում՝ ОСАГО։ Այն վճարում է **ուրիշներին** պատճառած վնասի համար։ Սեփական մեքենայի նորոգման համար առանձին՝ կամավոր ապահովագրություն է պետք։ Սովորաբար կամավոր են նաև ճամփորդության, բնակարանի և դժբախտ պատահարի ապահովագրությունները, թեև որոշ երկրներ վիզա տալուց առաջ պահանջում են ճամփորդականը։

## Ի՞նչն արժե ապահովագրել

Համեմատի՛ր, թե որքան հավանական է կորուստը և որքան ծանր կլինի այն քեզ համար։

~~~sim
sort
Ապահովագրե՞լ, թե՞ ծածկել սեփական խնայողությունից։
# Արժե մտածել ապահովագրության մասին | Սեփական խնայողություն
- Բուժում արտասահմանյան ուղևորության ժամանակ = 1
- Հրդեհ ընտանիքի միակ տանը = 1
- Ավտովթարի ժամանակ ուրիշներին պատճառած վնաս = 1
- Կորած գրիչ = 2
- Հին, էժան ականջակալ = 2
- Հեռախոսի քերծված պատյան = 2
> Ապահովագրի՛ր այն, ինչը քեզ կկործաներ։ Փոքր կորուստն ավելի էժան է ինքդ ծածկել։
~~~

~~~sim
safety level=care
- Մի՛ ստորագրիր չկարդացած պայմանագիր․ փնտրի՛ր բացառությունները, գումարը և հայտնելու ժամկետը։
- Կենտրոնական բանկի կայքում ստուգի՛ր, որ ընկերությունը լիցենզիա ունի։ Կեղծ վկայագրով ոչինչ չեն վճարի։
- Պատահարի մասին ստելը՝ գումար ստանալու համար, խարդախություն է, այսինքն՝ հանցագործություն։
~~~

## Պատահարից հետո

Նախ՝ անվտանգությունը։ Հետո լուսանկարի՛ր վնասը, հայտնի՛ր պայմանագրում նշված ժամկետում և պահի՛ր բոլոր թղթերը։

## Առաջադրանքներ

1. Տանը հարցրո՛ւ, թե ինչ ապահովագրություններ ունի ընտանիքը։
2. Ճամփորդական ապահովագրության պայմաններում գտի՛ր երեք բացառություն։
3. Վճարը տարեկան 15 000 է, հնարավոր վնասը՝ 20 000։ Կապահովագրեի՞ր։ Բացատրի՛ր։`,
    ru: `В деревне живёт сто семей. В среднем раз в год сгорает один дом ценой 4 миллиона рублей. Ни одна семья не отстроится в одиночку. Но если каждая внесёт в общий фонд 40 000 в год, деньги для погорельцев будут. Это и есть идея **страхования**: многие платят понемногу, чтобы никто не потерял всё.

## Главные слова

- **Страховой взнос (премия)** — сколько ты платишь за страховку.
- **Полис** — договор.
- **Страховой случай** — что должно произойти, чтобы страховщик заплатил.
- **Страховая сумма** — самое большее, что он заплатит.
- **Франшиза** — часть ущерба, которую покрываешь сам.
- **Исключения** — случаи, когда не платят ничего. Начинай читать с них!

Если ничего не случилось, взнос не возвращают. Ты его не потерял: ты купил год защиты.

## Обязательное и добровольное

Владельцы машин обязаны страховать свою **ответственность**: в Армении это ԱՊՊԱ (АППА), в России — ОСАГО. Такая страховка платит за вред, который водитель причинил **другим**. Для ремонта собственной машины нужна отдельная, добровольная. Страхование поездок, жилья и от несчастных случаев тоже обычно добровольное, хотя некоторые страны просят туристическую страховку для визы.

## Что стоит страховать?

Сравни, насколько вероятна потеря и насколько сильно она по тебе ударит.

~~~sim
sort
Застраховать или покрыть из своих сбережений?
# Стоит подумать о страховке | Свои сбережения
- Лечение в поездке за границу = 1
- Пожар в единственном доме семьи = 1
- Вред другим людям в аварии = 1
- Потерянная ручка = 2
- Старые дешёвые наушники = 2
- Поцарапанный чехол телефона = 2
> Страхуй то, что могло бы тебя разорить. Мелкие потери дешевле покрыть самому.
~~~

~~~sim
safety level=care
- Не подписывай полис, который не прочитал: найди исключения, сумму и срок, когда надо сообщить о случае.
- Проверь на сайте центрального банка, есть ли у компании лицензия. По поддельному полису не заплатят ничего.
- Врать о несчастном случае ради денег — это мошенничество, то есть преступление.
~~~

## После происшествия

Сначала безопасность. Потом сфотографируй ущерб, сообщи о нём в срок, указанный в договоре, и сохрани все бумаги.

## Задания

1. Узнай дома, какие страховки есть у семьи.
2. Найди три исключения в условиях туристической страховки.
3. Взнос — 3000 в год, возможный ущерб — 4000. Стал бы ты страховать? Объясни.`,
  },
  [
    q(t("What is the main idea of insurance?", "Ո՞րն է ապահովագրության հիմնական գաղափարը։", "В чём главная идея страхования?"), [t("Everybody gets back more than they paid", "Բոլորն ավելին են հետ ստանում, քան վճարել են", "Каждый получает больше, чем заплатил"), t("Accidents stop happening", "Պատահարներն այլևս տեղի չեն ունենում", "Несчастья перестают случаться"), t("Many pay a little to cover one person's big loss", "Շատերը քիչ են վճարում՝ մեկի մեծ կորուստը ծածկելու համար", "Многие платят понемногу, чтобы покрыть большую потерю одного")], 2, t("Risk is shared among many people.", "Ռիսկը բաշխվում է շատերի միջև։", "Риск делится между многими.")),
    q(t("Whose loss does a driver's compulsory liability insurance pay for?", "Ո՞ւմ վնասն է հատուցում վարորդի պարտադիր պատասխանատվության ապահովագրությունը։", "Чей ущерб покрывает обязательная страховка ответственности водителя?"), [t("Other people harmed by that driver", "Այդ վարորդի պատճառով տուժած ուրիշների", "Других людей, пострадавших по вине водителя"), t("Only the driver's own car", "Միայն վարորդի սեփական մեքենայի", "Только собственной машины водителя"), t("The insurance company's", "Ապահովագրական ընկերության", "Страховой компании"), t("Nobody's", "Ոչ ոքի", "Ничей")], 0, t("Repairing one's own car needs separate insurance.", "Սեփական մեքենայի նորոգման համար առանձին ապահովագրություն է պետք։", "Для ремонта своей машины нужна отдельная страховка.")),
    q(t("Which part of an insurance contract tells you when nothing will be paid?", "Ապահովագրական պայմանագրի ո՞ր մասն է ասում, թե երբ ոչինչ չի վճարվի։", "Какая часть договора страхования говорит, когда ничего не заплатят?"), [t("The logo", "Տարբերանշանը", "Логотип"), t("The exclusions", "Բացառությունները", "Исключения"), t("The greeting", "Ողջույնը", "Приветствие")], 1, t("That is why it is wise to read them first.", "Դրա համար էլ խելամիտ է նախ դրանք կարդալ։", "Поэтому разумно читать их первыми.")),
    q(t("Which loss is it most reasonable to insure against?", "Ո՞ր կորստից է ամենախելամիտն ապահովագրվել։", "От какой потери разумнее всего застраховаться?"), [t("A broken pencil", "Կոտրված մատիտ", "Сломанный карандаш"), t("A torn notebook", "Պատռված տետր", "Порванная тетрадь"), t("A cheap umbrella left on a bus", "Ավտոբուսում մոռացված էժան հովանոց", "Дешёвый зонт, забытый в автобусе"), t("Hospital treatment abroad", "Հիվանդանոցային բուժում արտասահմանում", "Лечение в больнице за границей")], 3, t("It is unlikely but could cost more than a family has.", "Դա հավանական չէ, բայց կարող է արժենալ ավելին, քան ընտանիքն ունի։", "Это маловероятно, но может стоить больше, чем есть у семьи.")),
  ],
);

const riskReturn = lesson(
  "risk-and-return",
  ["Risk and return", "Ռիսկ և եկամտաբերություն", "Риск и доходность"],
  {
    en: ["Explain why higher return means higher risk", "Describe in general what shares and bonds are", "Explain spreading risk and an emergency fund"],
    hy: ["Բացատրել, թե ինչու բարձր եկամտաբերությունը նշանակում է բարձր ռիսկ", "Ընդհանուր գծերով նկարագրել բաժնետոմսն ու պարտատոմսը", "Բացատրել ռիսկի բաշխումը և ֆինանսական բարձիկը"],
    ru: ["Объяснять, почему высокая доходность означает высокий риск", "В общих чертах описывать акции и облигации", "Объяснять, что такое распределение риска и финансовая подушка"],
  },
  {
    en: `This lesson explains ideas. It is **not advice** to buy, sell or open anything, and it names no companies.

## The basic rule

**Return** is what you gain on your money. **Risk** is the chance that the result will be worse than you hoped, up to losing everything. They go together: nobody pays a high return for nothing. If one person offers 8% and another 40%, the second is really telling you that the money may not come back.

## Three places for money, in general terms

- **Bank deposit**: you know the interest in advance, and the state guarantees it up to a limit. The return is modest.
- **Bond**: you lend money to a state or a company, and it promises to return it with interest. If it goes bankrupt, you may lose money.
- **Share**: you own a small part of a company. If it does well, the share may rise. If it does badly, the share falls, sometimes to zero. Nobody guarantees anything.

The past does not promise the future: "it grew for five years" says nothing certain about the sixth.

## Don't put all your eggs in one basket

Suppose you lend 100 dram to one friend: you either get it all back or nothing. If you lend 10 dram to each of ten friends, one failure costs only 10. This is called **diversification**. It makes the risk smaller but never removes it.

## First the cushion

Adults are usually told to begin with an **emergency fund**: several months of ordinary spending kept safe and easy to reach. Then a broken boiler does not turn into a loan.

~~~sim
sort
A sober thought, or a dangerous one?
# Sober | Dangerous
- I understand how this makes money = 1
- I could lose this sum and still manage = 1
- The money I need next month stays safe = 1
- I'll borrow money to invest = 2
- My favourite blogger can't be wrong = 2
- It is rising, so it will always rise = 2
> Decisions made from greed or fear are usually expensive.
~~~

~~~sim
safety level=care
- "High income with no risk" is a sign of fraud, not a good offer.
- Betting and casinos are not investing: the rules are built so that players lose on average.
- Investing is for adults. If someone offers it to you online, talk to your parents.
~~~

## Practice

1. Invent three offers with 5%, 15% and 60% a year. Write one question to each author.
2. Calculate how much a three-month cushion would be if spending is 250,000 a month.
3. Find an advert that promises a return. Is the risk mentioned?`,
    hy: `Այս դասը գաղափարներ է բացատրում։ Սա որևէ բան գնելու, վաճառելու կամ բացելու **խորհուրդ չէ**, և ոչ մի ընկերություն չի նշվում։

## Հիմնական կանոնը

**Եկամտաբերությունն** այն է, ինչ շահում ես գումարիցդ։ **Ռիսկը** հավանականությունն է, որ արդյունքը սպասածիցդ վատ կլինի՝ ընդհուպ մինչև ամեն ինչ կորցնելը։ Դրանք իրար հետ են քայլում․ ոչ ոք հենց այնպես բարձր եկամուտ չի վճարում։ Եթե մեկը 8% է առաջարկում, իսկ մյուսը՝ 40%, երկրորդն իրականում ասում է, որ գումարը կարող է հետ չգալ։

## Գումարի երեք տեղ՝ ընդհանուր գծերով

- **Բանկային ավանդ**․ տոկոսը նախապես գիտես, և պետությունը երաշխավորում է ավանդը մինչև որոշակի չափ։ Եկամուտը համեստ է։
- **Պարտատոմս**․ գումար ես պարտք տալիս պետությանը կամ ընկերությանը, որը խոստանում է վերադարձնել տոկոսով։ Եթե նա սնանկանա, կարող ես գումար կորցնել։
- **Բաժնետոմս**․ ընկերության փոքր մասի տերն ես։ Եթե գործերը լավ են, բաժնետոմսը կարող է թանկանալ։ Եթե վատ են, այն էժանանում է, երբեմն՝ մինչև զրո։ Ոչ ոք ոչինչ չի երաշխավորում։

Անցյալն ապագա չի խոստանում․ «հինգ տարի աճել է» նշանակում է, որ վեցերորդի մասին վստահ ոչինչ չգիտենք։

## Բոլոր ձվերը մեկ զամբյուղի մեջ մի՛ դիր

Ասենք՝ 100 դրամ ես պարտք տալիս մեկ ընկերոջ․ կա՛մ ամբողջը հետ կստանաս, կա՛մ ոչինչ։ Եթե տասը ընկերներից յուրաքանչյուրին տաս 10-ական դրամ, մեկ ձախողումը կարժենա ընդամենը 10 դրամ։ Սա կոչվում է **դիվերսիֆիկացում**՝ ռիսկի բաշխում։ Այն փոքրացնում է ռիսկը, բայց երբեք չի վերացնում։

## Սկզբում՝ բարձիկը

Մեծահասակներին սովորաբար խորհուրդ են տալիս սկսել **ֆինանսական բարձիկից**՝ մի քանի ամսվա սովորական ծախսերին հավասար գումարից, որը պահվում է ապահով և հեշտ հասանելի տեղում։ Այդ դեպքում փչացած կաթսան վարկի չի վերածվի։

~~~sim
sort
Սթա՞փ միտք է, թե՞ վտանգավոր։
# Սթափ | Վտանգավոր
- Հասկանում եմ, թե սա ինչպես է գումար բերում = 1
- Կարող եմ կորցնել այս գումարը և յոլա գնալ = 1
- Հաջորդ ամիս պետք եկող գումարն ապահով տեղում է = 1
- Պարտք կվերցնեմ, որ ներդնեմ = 2
- Իմ սիրելի բլոգերը չի կարող սխալվել = 2
- Աճում է, ուրեմն միշտ էլ կաճի = 2
> Ագահությունից կամ վախից ընդունված որոշումները սովորաբար թանկ են նստում։
~~~

~~~sim
safety level=care
- «Բարձր եկամուտ առանց ռիսկի» արտահայտությունը խարդախության նշան է, ոչ թե լավ առաջարկ։
- Խաղադրույքներն ու խաղատները ներդրում չեն․ կանոններն այնպես են կազմված, որ խաղացողները միջինում կորցնեն։
- Ներդրումները մեծահասակների համար են։ Եթե համացանցում քեզ նման բան են առաջարկում, խոսի՛ր ծնողներիդ հետ։
~~~

## Առաջադրանքներ

1. Հորինի՛ր երեք առաջարկ՝ տարեկան 5%, 15% և 60%։ Յուրաքանչյուրի հեղինակին մեկ հարց գրի՛ր։
2. Հաշվի՛ր երեք ամսվա բարձիկը, եթե ամսական ծախսը 250 000 է։
3. Գտի՛ր գովազդ, որը եկամուտ է խոստանում։ Ռիսկի մասին նշվա՞ծ է։`,
    ru: `Этот урок объясняет идеи. Это **не совет** что-то покупать, продавать или открывать, и ни одна компания здесь не названа.

## Главное правило

**Доходность** — это то, что ты получаешь со своих денег. **Риск** — возможность, что выйдет хуже, чем ты надеялся, вплоть до потери всего. Они ходят парой: никто не платит высокий доход просто так. Если один предлагает 8%, а другой 40%, второй на самом деле говорит, что деньги могут не вернуться.

## Три места для денег, в общих чертах

- **Банковский вклад**: процент известен заранее, и государство гарантирует вклад до определённой суммы. Доход скромный.
- **Облигация**: ты даёшь в долг государству или компании, а они обещают вернуть с процентами. Если компания разорится, деньги можно потерять.
- **Акция**: ты владеешь маленькой частью компании. Дела идут хорошо — акция может подорожать. Плохо — дешевеет, иногда до нуля. Никто ничего не гарантирует.

Прошлое не обещает будущего: «росла пять лет» ничего точно не говорит о шестом.

## Не клади все яйца в одну корзину

Допустим, ты дал 100 рублей в долг одному другу: либо вернётся всё, либо ничего. Если дать по 10 рублей десяти друзьям, одна неудача обойдётся лишь в 10. Это называется **диверсификация**. Она уменьшает риск, но никогда не убирает его совсем.

## Сначала подушка

Взрослым обычно советуют начинать с **финансовой подушки**: нескольких месяцев обычных расходов, которые лежат надёжно и доступны сразу. Тогда сломанный котёл не превратится в кредит.

~~~sim
sort
Трезвая мысль или опасная?
# Трезвая | Опасная
- Я понимаю, за счёт чего это приносит деньги = 1
- Я могу потерять эту сумму и справиться = 1
- Деньги, нужные в следующем месяце, лежат надёжно = 1
- Возьму в долг, чтобы вложить = 2
- Мой любимый блогер не может ошибаться = 2
- Растёт — значит, будет расти всегда = 2
> Решения из жадности или страха обычно обходятся дорого.
~~~

~~~sim
safety level=care
- «Высокий доход без риска» — признак мошенничества, а не выгодное предложение.
- Ставки и казино — это не инвестиции: правила устроены так, что игроки в среднем проигрывают.
- Инвестиции — дело взрослых. Если тебе предлагают это в интернете, поговори с родителями.
~~~

## Задания

1. Придумай три предложения: 5%, 15% и 60% годовых. Напиши автору каждого по одному вопросу.
2. Посчитай подушку на три месяца, если расходы — 60 000 в месяц.
3. Найди рекламу, которая обещает доход. Сказано ли в ней о риске?`,
  },
  [
    q(t("An offer promises a much higher return than others. What does that usually mean?", "Առաջարկը մյուսներից շատ ավելի բարձր եկամուտ է խոստանում։ Սովորաբար ի՞նչ է դա նշանակում։", "Предложение обещает доход намного выше других. Что это обычно значит?"), [t("The risk of losing money is much higher too", "Գումարը կորցնելու ռիսկն էլ է շատ ավելի բարձր", "Риск потерять деньги тоже намного выше"), t("The author is especially kind", "Հեղինակն առանձնապես բարի է", "Автор особенно добрый"), t("The state guarantees it", "Պետությունը երաշխավորում է այն", "Его гарантирует государство")], 0, t("Return is the payment for risk.", "Եկամտաբերությունը ռիսկի դիմաց վճար է։", "Доходность — это плата за риск.")),
    q(t("What is a share?", "Ի՞նչ է բաժնետոմսը։", "Что такое акция?"), [t("A loan to a friend", "Պարտք ընկերոջը", "Долг другу"), t("A discount card", "Զեղչի քարտ", "Скидочная карта"), t("A type of tax", "Հարկի տեսակ", "Вид налога"), t("A small part of the ownership of a company", "Ընկերության սեփականության փոքր մաս", "Небольшая доля в собственности компании")], 3, t("Its price may rise or fall; nothing is guaranteed.", "Դրա գինը կարող է և՛ բարձրանալ, և՛ իջնել․ ոչինչ երաշխավորված չէ։", "Её цена может и расти, и падать, гарантий нет.")),
    q(t("What does diversification do?", "Ի՞նչ է տալիս դիվերսիֆիկացումը։", "Что даёт диверсификация?"), [t("Guarantees a profit", "Երաշխավորում է շահույթ", "Гарантирует прибыль"), t("Makes one failure less harmful", "Մեկ ձախողումն ավելի քիչ վնասակար է դարձնում", "Делает одну неудачу менее болезненной"), t("Cancels taxes", "Վերացնում է հարկերը", "Отменяет налоги")], 1, t("The risk becomes smaller but does not disappear.", "Ռիսկը փոքրանում է, բայց չի վերանում։", "Риск становится меньше, но не исчезает.")),
    q(t("A family spends 200,000 a month. How large is an emergency fund for three months?", "Ընտանիքն ամսական ծախսում է 200 000։ Որքա՞ն է երեք ամսվա ֆինանսական բարձիկը։", "Семья тратит 200 000 в месяц. Какой должна быть финансовая подушка на три месяца?"), [t("200,000", "200 000", "200 000"), t("66,000", "66 000", "66 000"), t("600,000", "600 000", "600 000")], 2, t("200,000 × 3 = 600,000.", "200 000 × 3 = 600 000։", "200 000 × 3 = 600 000.")),
  ],
);

const scams = lesson(
  "scams-and-pyramids",
  ["Scams and financial pyramids", "Խարդախություններ և ֆինանսական բուրգեր", "Мошенники и финансовые пирамиды"],
  {
    en: ["Explain why a pyramid must collapse", "Recognise phone and online money scams", "Know what to do in the first minutes after a scam"],
    hy: ["Բացատրել, թե ինչու է բուրգն անխուսափելիորեն փլուզվում", "Ճանաչել հեռախոսային և առցանց խարդախությունները", "Իմանալ, թե ինչ անել խաբվելուց հետո՝ առաջին րոպեներին"],
    ru: ["Объяснять, почему пирамида обязательно рухнет", "Узнавать телефонное и сетевое мошенничество", "Знать, что делать в первые минуты после обмана"],
  },
  {
    en: `A **financial pyramid** earns nothing. It pays the first members with the money of the newest ones. While new people keep coming, everything looks wonderful. Then they run out.

## Why it always collapses

Each member must bring five new ones:

| Level | New people |
|---|---|
| 1 | 5 |
| 3 | 125 |
| 6 | 15,625 |
| 9 | 1,953,125 |
| 10 | 9,765,625 |

By level 9 you need almost 2 million people, and by level 10 more than three times the population of Armenia. The people on the last levels are always the most numerous, and they lose everything.

## Signs of a pyramid

- a high income is **guaranteed**;
- you earn mainly by **bringing in others**;
- it is unclear where the profit comes from;
- no licence, no address, no real accounts;
- "join today, tomorrow will be too late".

You can check a company in the central bank's registers. The Bank of Russia also publishes a warning list. If a company is not on the list, that does not prove it is honest.

## "This is the bank's security service"

A caller says your money is in danger and must be moved to a **safe account**. There is no such account. No bank, police officer or central bank employee asks for codes or transfers. Others write "Mum, I'm in trouble, send money" or offer a "refund". The feelings are always the same: fear, hurry, greed or pity.

~~~sim
safety level=care
- End the call yourself. Then dial the number on the back of the card.
- Never install a program because a caller asks: it may give them control of your phone.
- If asked to keep it secret from the family, it is certainly a scam.
~~~

## If it has happened

Being deceived is not shameful: professionals do this. Act fast: call the bank and block the card, keep the messages and numbers, tell your parents, and report it to the police (102, or 112).

~~~sim
sort
Safe sign or danger sign?
# Fairly safe | Danger
- I phoned the bank myself on its official number = 1
- The company is in the central bank's register = 1
- Nobody hurries me and the risks are in the contract = 1
- "Guaranteed 30% a month" = 2
- "Bring three friends and get a bonus" = 2
- "Don't tell anyone about our conversation" = 2
> Stop, check by yourself, talk to someone. Scams don't survive a pause.
~~~

## Practice

1. If everyone brings 3 people, how many join at level 7?
2. Act out a call from the "security service" and end it politely.
3. Tell an older relative about safe accounts.`,
    hy: `**Ֆինանսական բուրգը** ոչինչ չի վաստակում։ Առաջին մասնակիցներին այն վճարում է նորեկների փողով։ Քանի դեռ նոր մարդիկ գալիս են, ամեն ինչ հրաշալի է թվում։ Հետո նրանք վերջանում են։

## Ինչո՞ւ է այն միշտ փլուզվում

Յուրաքանչյուր մասնակից պետք է հինգ նոր մարդ բերի․

| Մակարդակ | Նոր մարդիկ |
|---|---|
| 1 | 5 |
| 3 | 125 |
| 6 | 15 625 |
| 9 | 1 953 125 |
| 10 | 9 765 625 |

9-րդ մակարդակում պետք է գրեթե 2 միլիոն մարդ, իսկ 10-րդում՝ Հայաստանի բնակչությունից ավելի քան երեք անգամ շատ։ Վերջին մակարդակներում միշտ ամենաշատ մարդիկ են, և նրանք կորցնում են ամեն ինչ։

## Բուրգի նշանները

- **երաշխավորված** բարձր եկամուտ,
- հիմնականում վաստակում ես **ուրիշներին բերելով**,
- պարզ չէ, թե որտեղից է գալիս շահույթը,
- չկա լիցենզիա, հասցե, իրական հաշվետվություն,
- «միացի՛ր այսօր, վաղն ուշ կլինի»։

Ընկերությունը կարող ես ստուգել կենտրոնական բանկի գրանցամատյաններում։ Ռուսաստանի բանկը նաև նախազգուշական ցուցակ է հրապարակում։ Եթե ընկերությունն այդ ցուցակում չկա, դա դեռ չի ապացուցում, որ ազնիվ է։

## «Բանկի անվտանգության ծառայությունն է»

Զանգողն ասում է, թե գումարդ վտանգի մեջ է և պետք է փոխանցել **«անվտանգ հաշվի»**։ Այդպիսի հաշիվ գոյություն չունի։ Ո՛չ բանկը, ո՛չ ոստիկանը, ո՛չ կենտրոնական բանկի աշխատակիցը կոդ կամ փոխանցում չի խնդրի։ Ուրիշները գրում են՝ «մա՛մ, փորձանքի մեջ եմ, փող ուղարկիր», կամ «գումարի վերադարձ» են առաջարկում։ Զգացմունքները միշտ նույնն են՝ վախ, շտապողականություն, ագահություն կամ խղճահարություն։

~~~sim
safety level=care
- Զանգն ինքդ ընդհատի՛ր։ Հետո հավաքի՛ր քարտի հետևի համարը։
- Երբեք ծրագիր մի՛ տեղադրիր զանգողի խնդրանքով․ դրանով նա կարող է կառավարել հեռախոսդ։
- Եթե խնդրում են ընտանիքից գաղտնի պահել, անկասկած խարդախություն է։
~~~

## Եթե արդեն պատահել է

Խաբվելն ամոթ չէ․ սա պրոֆեսիոնալների գործ է։ Արա՛գ գործիր․ զանգի՛ր բանկ և արգելափակի՛ր քարտը, պահպանի՛ր հաղորդագրություններն ու համարները, ասա՛ ծնողներիդ և հայտնի՛ր ոստիկանությանը (102 կամ 112)։

~~~sim
sort
Հանգստացնո՞ղ նշան է, թե՞ վտանգի։
# Բավական ապահով | Վտանգ
- Ինքս եմ զանգել բանկի պաշտոնական համարով = 1
- Ընկերությունը կա կենտրոնական բանկի գրանցամատյանում = 1
- Ինձ չեն շտապեցնում, և ռիսկերը գրված են պայմանագրում = 1
- «Երաշխավորված 30% ամսական» = 2
- «Երեք ընկեր բեր և բոնուս ստացիր» = 2
- «Մեր խոսակցության մասին ոչ ոքի չասես» = 2
> Կա՛նգ առ, ինքդ ստուգի՛ր, խոսի՛ր մեկի հետ։ Խարդախությունը դադարի չի դիմանում։
~~~

## Առաջադրանքներ

1. Եթե յուրաքանչյուրը 3 մարդ է բերում, քանի՞սը կմիանան 7-րդ մակարդակում։
2. Բեմադրի՛ր «անվտանգության ծառայության» զանգը և քաղաքավարի ավարտի՛ր այն։
3. Տարեց հարազատիդ պատմի՛ր «անվտանգ հաշիվների» մասին։`,
    ru: `**Финансовая пирамида** ничего не зарабатывает. Первым участникам она платит деньгами новичков. Пока приходят новые люди, всё выглядит прекрасно. Потом они заканчиваются.

## Почему она всегда рушится

Каждый участник должен привести пятерых:

| Уровень | Новых людей |
|---|---|
| 1 | 5 |
| 3 | 125 |
| 6 | 15 625 |
| 9 | 1 953 125 |
| 10 | 9 765 625 |

На 9-м уровне нужно почти 2 миллиона человек, а на 10-м — втрое с лишним больше, чем живёт в Армении. На последних уровнях людей всегда больше всего, и они теряют всё.

## Признаки пирамиды

- высокий доход **гарантируют**;
- зарабатывают в основном на том, что **приводят других**;
- непонятно, откуда берётся прибыль;
- нет лицензии, адреса, настоящей отчётности;
- «вступай сегодня, завтра будет поздно».

Компанию можно проверить в реестрах центрального банка. Банк России публикует ещё и предупредительный список. Если компании в нём нет, это не доказывает, что она честная.

## «Служба безопасности банка»

Звонящий говорит, что деньги в опасности и их надо перевести на **безопасный счёт**. Таких счетов не бывает. Ни банк, ни полиция, ни сотрудник центрального банка не просят коды и переводы. Другие пишут «мама, я попал в беду, переведи денег» или предлагают «возврат средств». Чувства всегда одни и те же: страх, спешка, жадность или жалость.

~~~sim
safety level=care
- Положи трубку сам. Потом набери номер с обратной стороны карты.
- Никогда не устанавливай программу по просьбе звонящего: через неё он может управлять твоим телефоном.
- Если просят держать разговор в тайне от семьи, это точно мошенники.
~~~

## Если это уже случилось

Быть обманутым не стыдно: этим занимаются профессионалы. Действуй быстро: позвони в банк и заблокируй карту, сохрани сообщения и номера, расскажи родителям и сообщи в полицию (102 или 112).

~~~sim
sort
Спокойный признак или опасный?
# Довольно надёжно | Опасно
- Я сам позвонил в банк по официальному номеру = 1
- Компания есть в реестре центрального банка = 1
- Меня не торопят, а риски описаны в договоре = 1
- «Гарантируем 30% в месяц» = 2
- «Приведи трёх друзей и получи бонус» = 2
- «Никому не говорите о нашем разговоре» = 2
> Остановись, проверь сам, поговори с кем-то. Обман не выдерживает паузы.
~~~

## Задания

1. Если каждый приводит 3 человек, сколько вступит на 7-м уровне?
2. Разыграйте звонок «службы безопасности» и вежливо закончите его.
3. Расскажи старшему родственнику о «безопасных счетах».`,
  },
  [
    q(t("Where does a financial pyramid get the money to pay its first members?", "Որտեղի՞ց է ֆինանսական բուրգը փող գտնում առաջին մասնակիցներին վճարելու համար։", "Откуда финансовая пирамида берёт деньги, чтобы платить первым участникам?"), [t("From selling useful goods", "Օգտակար ապրանքներ վաճառելուց", "От продажи полезных товаров"), t("From newer members", "Ավելի նոր մասնակիցներից", "От новых участников"), t("From the state budget", "Պետական բյուջեից", "Из государственного бюджета"), t("From bank interest", "Բանկային տոկոսներից", "Из банковских процентов")], 1, t("It creates no profit, so it collapses when newcomers run out.", "Այն շահույթ չի ստեղծում, ուստի փլուզվում է, երբ նորեկները վերջանում են։", "Прибыли она не создаёт и рушится, когда новички кончаются.")),
    q(t("A \"bank security officer\" phones and asks to move money to a safe account. What is true?", "Զանգում է «բանկի անվտանգության աշխատակիցը» և խնդրում գումարը փոխանցել անվտանգ հաշվի։ Ո՞րն է ճիշտ։", "Звонит «сотрудник безопасности банка» и просит перевести деньги на безопасный счёт. Что верно?"), [t("Safe accounts don't exist: hang up and call the bank yourself", "Անվտանգ հաշիվներ չկան․ անջատի՛ր և ինքդ զանգի՛ր բանկ", "Безопасных счетов нет: положи трубку и сам позвони в банк"), t("Do it, but only with half the money", "Արա՛, բայց միայն գումարի կեսով", "Перевести, но только половину денег"), t("Ask for the caller's name and then agree", "Հարցրո՛ւ զանգողի անունը և համաձայնի՛ր", "Спросить имя звонящего и согласиться")], 0, t("A name and a badge number are easy to invent.", "Անունն ու վկայականի համարը հեշտ է հորինել։", "Имя и номер удостоверения легко придумать.")),
    order(t("You gave a scammer a card code by mistake. Put the steps in order.", "Սխալմամբ խարդախին տվել ես քարտի կոդը։ Դասավորի՛ր քայլերը։", "Ты по ошибке сообщил мошеннику код карты. Расставь шаги по порядку."), [
      t("End the conversation", "Ընդհատել խոսակցությունը", "Прекратить разговор"),
      t("Call the bank and block the card", "Զանգել բանկ և արգելափակել քարտը", "Позвонить в банк и заблокировать карту"),
      t("Save the messages and numbers", "Պահպանել հաղորդագրություններն ու համարները", "Сохранить сообщения и номера"),
      t("Report it to the police with your parents", "Ծնողների հետ հայտնել ոստիկանությանը", "Вместе с родителями сообщить в полицию"),
    ], t("Minutes matter most for the bank.", "Րոպեներն ամենից կարևոր են բանկի դեպքում։", "Минуты важнее всего для звонка в банк.")),
    q(t("Which promise is the clearest sign of a pyramid?", "Ո՞ր խոստումն է բուրգի ամենահստակ նշանը։", "Какое обещание — самый явный признак пирамиды?"), [t("Interest of 6% a year on a bank deposit", "Բանկային ավանդի տարեկան 6% տոկոս", "6% годовых по банковскому вкладу"), t("A discount on last year's coats", "Զեղչ անցյալ տարվա վերարկուների վրա", "Скидка на прошлогодние пальто"), t("Guaranteed 30% a month for bringing friends", "Երաշխավորված ամսական 30%՝ ընկերներ բերելու դիմաց", "Гарантированные 30% в месяц за приведённых друзей")], 2, t("Guaranteed high income plus recruiting is the pyramid recipe.", "Երաշխավորված բարձր եկամուտն ու նոր մարդկանց հավաքագրումը բուրգի բաղադրատոմսն են։", "Гарантия высокого дохода плюс вербовка — рецепт пирамиды.")),
  ],
);

export const moneyGrade10: CourseSeed = {
  subject: "money",
  grade: 10,
  title: t("Money skills · Grade 10: banks, taxes and risks", "Ֆինանսական գրագիտություն · 10-րդ դասարան․ բանկեր, հարկեր և ռիսկեր", "Финансовая грамотность · 10 класс: банки, налоги и риски"),
  description: t(
    "An experimental course: accounts and cards, interest, loans, inflation, a payslip, insurance, risk and scams. It explains how things work and gives no investment advice.",
    "Փորձարարական դասընթաց․ հաշիվ և քարտեր, տոկոսներ, վարկեր, գնաճ, հաշվարկային թերթիկ, ապահովագրություն, ռիսկ և խարդախություններ։ Բացատրում է, թե ինչպես է ամեն ինչ աշխատում, և ներդրումային խորհուրդներ չի տալիս։",
    "Экспериментальный курс: счёт и карты, проценты, кредиты, инфляция, расчётный листок, страхование, риск и мошенники. Объясняет, как всё устроено, и не даёт инвестиционных советов.",
  ),
  curriculumNotes: {
    armenia: t(
      "Not a separate school subject. The topics support social studies and mathematics. Rates and limits were checked in December 2026 and may change.",
      "Առանձին դպրոցական առարկա չէ։ Թեմաները լրացնում են հասարակագիտությունն ու մաթեմատիկան։ Դրույքաչափերն ու սահմանաչափերը ստուգվել են 2026 թվականի դեկտեմբերին և կարող են փոխվել։",
      "Не отдельный школьный предмет. Темы дополняют обществознание и математику. Ставки и лимиты проверены в декабре 2026 года и могут измениться.",
    ),
    russia: t(
      "Not a separate compulsory subject here. The topics are close to the economics part of social studies. Rates and limits were checked in December 2026 and may change.",
      "Այստեղ առանձին պարտադիր առարկա չէ։ Թեմաները մոտ են հասարակագիտության տնտեսագիտական բաժնին։ Դրույքաչափերն ու սահմանաչափերը ստուգվել են 2026 թվականի դեկտեմբերին և կարող են փոխվել։",
      "Не отдельный обязательный предмет. Темы близки к экономическому разделу обществознания. Ставки и лимиты проверены в декабре 2026 года и могут измениться.",
    ),
  },
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    {
      title: t("Bank, interest and loans", "Բանկ, տոկոսներ և վարկեր", "Банк, проценты и кредиты"),
      summary: t("How accounts and cards work, how deposits grow and what a loan really costs.", "Ինչպես են աշխատում հաշիվներն ու քարտերը, ինչպես է աճում ավանդը և իրականում որքան արժե վարկը։", "Как работают счета и карты, как растут вклады и сколько на самом деле стоит кредит."),
      lessons: [bankAccount, interest, loans],
    },
    {
      title: t("Prices, wages and protection", "Գներ, աշխատավարձ և պաշտպանություն", "Цены, зарплата и защита"),
      summary: t("Why prices rise, where part of the wage goes and how insurance shares losses.", "Ինչու են գներն աճում, ուր է գնում աշխատավարձի մի մասը և ինչպես է ապահովագրությունը բաշխում կորուստները։", "Почему растут цены, куда уходит часть зарплаты и как страхование делит потери."),
      lessons: [inflation, taxesPayslip, insurance],
    },
    {
      title: t("Risk and fraud", "Ռիսկ և խարդախություն", "Риск и мошенничество"),
      summary: t("Why return and risk go together and how to recognise a pyramid or a scam call.", "Ինչու են եկամտաբերությունն ու ռիսկը միասին քայլում և ինչպես ճանաչել բուրգը կամ խարդախի զանգը։", "Почему доходность и риск идут рядом и как узнать пирамиду или звонок мошенника."),
      lessons: [riskReturn, scams],
    },
  ],
};
