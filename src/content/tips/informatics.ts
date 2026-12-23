import { tip, type TipSeed } from "./types";

/** Informatics, grades 5 and 7–12: habits of programmers and small experiments. */
export const informaticsTips: TipSeed[] = [
  // ---------- Grade 5 ----------
  tip("informatics", 5, "keys-that-look-like-actions", "memory", ["Z, X, C, V: four keys in a row", "Z, X, C, V․ չորս ստեղն իրար կողքի", "Z, X, C, V: четыре клавиши подряд"], {
    en: `The four most useful shortcuts sit side by side on the keyboard. Hold Ctrl and look at the letters:

- **X** looks like open scissors: cut.
- **C** is for Copy.
- **V** is an arrow pointing down, "put it here": paste.
- **Z** is the last letter: go back, undo the last action.

To move \`homework.docx\` to the School folder: click it, Ctrl + X, open the folder, Ctrl + V. Put it in the wrong place? Ctrl + Z. With one hand on Ctrl and one on the mouse, you work much faster.`,
    hy: `Ամենաօգտակար չորս համադրությունները ստեղնաշարի վրա կողք կողքի են։ Պահիր Ctrl-ը և նայիր տառերին․

- **X**-ը նման է բաց մկրատի՝ կտրել։
- **C**-ն Copy բառի առաջին տառն է՝ պատճենել։
- **V**-ն ներքև նայող սլաք է՝ «դիր այստեղ», տեղադրել։
- **Z**-ը այբուբենի վերջին տառն է՝ չեղարկել վերջին գործողությունը։

Որպեսզի \`homework.docx\` ֆայլը տեղափոխես «Դպրոց» թղթապանակ, սեղմիր ֆայլի վրա, Ctrl + X, բացիր թղթապանակը, Ctrl + V։ Սխա՞լ տեղ դրեցիր։ Ctrl + Z։ Մի ձեռքը Ctrl-ի վրա, մյուսը մկնիկին՝ շատ ավելի արագ կաշխատես։`,
    ru: `Четыре самых полезных сочетания стоят на клавиатуре рядом. Держи Ctrl и посмотри на буквы:

- **X** похожа на раскрытые ножницы: вырезать.
- **C** это первая буква слова Copy: копировать.
- **V** это стрелка вниз, «положи сюда»: вставить.
- **Z** это последняя буква алфавита: отменить последнее действие.

Чтобы переместить \`домашка.docx\` в папку «Школа»: щёлкни по файлу, Ctrl + X, открой папку, Ctrl + V. Попал не туда? Ctrl + Z. Одна рука на Ctrl, другая на мыши, и работа идёт намного быстрее.`,
  }),
  tip("informatics", 5, "turns-add-up-to-360", "problemSolving", ["Drawing shapes in Scratch: share 360°", "Պատկերներ Scratch-ում․ բաժանիր 360°-ը", "Фигуры в Scratch: раздели 360°"], {
    en: `When the cat walks round any regular shape and comes back facing the same way, it has turned **360°** in total. Share this between the corners:

- square: $360 : 4 = 90°$,
- triangle: $360 : 3 = 120°$,
- hexagon: $360 : 6 = 60°$.

So a triangle is: repeat 3 times, move 100 steps, turn **120°**. Many people write 60°, because the angle inside the triangle is 60°. But the cat turns by the **outside** angle, and with 60° it draws only half of a hexagon. Try both and compare.`,
    hy: `Երբ կատուն շրջանցում է կանոնավոր պատկերը և վերադառնում նույն ուղղությամբ նայելով, ընդամենը պտտված է լինում **360°**-ով։ Բաժանիր սա անկյունների թվին․

- քառակուսի՝ $360 : 4 = 90°$,
- եռանկյուն՝ $360 : 3 = 120°$,
- վեցանկյուն՝ $360 : 6 = 60°$։

Ուրեմն եռանկյունն այսպիսին է․ կրկնել 3 անգամ, գնալ 100 քայլ, թեքվել **120°**։ Շատերը գրում են 60°, որովհետև եռանկյան ներսի անկյունը 60° է։ Բայց կատուն թեքվում է **արտաքին** անկյունով, և 60°-ով կնկարի վեցանկյան միայն կեսը։ Փորձիր երկուսն էլ և համեմատիր։`,
    ru: `Когда кот обходит правильную фигуру и снова смотрит в ту же сторону, всего он поворачивается на **360°**. Раздели это на число углов:

- квадрат: $360 : 4 = 90°$,
- треугольник: $360 : 3 = 120°$,
- шестиугольник: $360 : 6 = 60°$.

Значит, треугольник это: повторить 3 раза, идти 100 шагов, повернуть на **120°**. Многие пишут 60°, потому что внутренний угол треугольника 60°. Но кот поворачивает на **внешний** угол, и с 60° нарисует только половину шестиугольника. Попробуй оба варианта и сравни.`,
  }),
  tip("informatics", 5, "one-more-letter", "study", ["One more letter is a big lock", "Եվս մեկ տառը մեծ կողպեք է", "Ещё одна буква это большой замок"], {
    en: `How many different passwords are there? Multiply the choices for each place.

- A 4-digit PIN: $10 \\cdot 10 \\cdot 10 \\cdot 10 = 10\\,000$.
- 4 small English letters: $26 \\cdot 26 \\cdot 26 \\cdot 26 = 456\\,976$.
- 5 small letters: 26 times more, almost 12 million.

Each extra letter makes a guesser's work **26 times** longer! That is why a long password of several unrelated words beats a short strange one, and why the lesson asks for at least 12 characters. Just do not use a famous phrase or your own name: those are tried first.`,
    hy: `Քանի՞ տարբեր գաղտնաբառ կա։ Բազմապատկիր ամեն տեղի ընտրությունների թիվը․

- 4 թվանշանով կոդ՝ $10 \\cdot 10 \\cdot 10 \\cdot 10 = 10\\,000$։
- Անգլերեն 4 փոքրատառ՝ $26 \\cdot 26 \\cdot 26 \\cdot 26 = 456\\,976$։
- 5 փոքրատառ՝ 26 անգամ ավելի, գրեթե 12 միլիոն։

Ամեն նոր տառը գուշակողի աշխատանքը երկարացնում է **26 անգամ**։ Դրա համար մի քանի իրար հետ չկապված բառից կազմված երկար գաղտնաբառն ավելի ուժեղ է, քան կարճն ու տարօրինակը, և դասում պահանջվում է առնվազն 12 նիշ։ Միայն մի՛ օգտագործիր հայտնի արտահայտություն կամ քո անունը․ առաջինը հենց դրանք են փորձում։`,
    ru: `Сколько бывает разных паролей? Перемножь число вариантов для каждого места.

- Код из 4 цифр: $10 \\cdot 10 \\cdot 10 \\cdot 10 = 10\\,000$.
- 4 маленькие английские буквы: $26 \\cdot 26 \\cdot 26 \\cdot 26 = 456\\,976$.
- 5 букв: в 26 раз больше, почти 12 миллионов.

Каждая новая буква удлиняет работу взломщика **в 26 раз**! Поэтому длинный пароль из нескольких не связанных слов сильнее короткого и странного, а в уроке просят не меньше 12 символов. Только не бери известную фразу или своё имя: их пробуют первыми.`,
  }),

  // ---------- Grade 7 ----------
  tip("informatics", 7, "peel-off-the-last-digit", "memory", ["% 10 takes the last digit, // 10 throws it away", "% 10-ը վերցնում է վերջին թվանշանը, // 10-ը դեն է նետում", "% 10 берёт последнюю цифру, // 10 её выбрасывает"], {
    en: `Two operators split any whole number like a knife:

- \`357 % 10\` is **7**, the last digit,
- \`357 // 10\` is **35**, everything except the last digit.

Repeat, and you peel the number digit by digit: 7, then 5, then 3. That is the whole secret of "find the sum of the digits": $7 + 5 + 3 = 15$.

The number after the operator chooses where to cut: \`% 60\` separates minutes from hours, \`% 2\` tells even (0) from odd (1), \`% 7\` finds the day of the week.`,
    hy: `Երկու գործողություն դանակի պես կտրում է ցանկացած ամբողջ թիվ․

- \`357 % 10\`-ը **7** է՝ վերջին թվանշանը,
- \`357 // 10\`-ը **35** է՝ ամեն ինչ, բացի վերջին թվանշանից։

Կրկնիր, և թիվը կբաժանվի թվանշան առ թվանշան․ 7, հետո 5, հետո 3։ Սա է «գտիր թվանշանների գումարը» խնդրի ամբողջ գաղտնիքը՝ $7 + 5 + 3 = 15$։

Գործողությունից հետո գրված թիվը որոշում է, թե որտեղ կտրել․ \`% 60\`-ը րոպեներն առանձնացնում է ժամերից, \`% 2\`-ը զույգը (0) տարբերում է կենտից (1), \`% 7\`-ը գտնում է շաբաթվա օրը։`,
    ru: `Две операции режут любое целое число как нож:

- \`357 % 10\` это **7**, последняя цифра,
- \`357 // 10\` это **35**, всё, кроме последней цифры.

Повторяй, и число разберётся по цифрам: 7, потом 5, потом 3. Вот и весь секрет задачи «найди сумму цифр»: $7 + 5 + 3 = 15$.

Число после знака решает, где резать: \`% 60\` отделяет минуты от часов, \`% 2\` отличает чётное (0) от нечётного (1), \`% 7\` находит день недели.`,
  }),
  tip("informatics", 7, "be-the-computer", "problemSolving", ["Loop puzzle? Draw a table and be the computer", "Ցիկլով խնդի՞ր․ աղյուսակ գծիր և դարձիր համակարգիչ", "Задача с циклом? Нарисуй таблицу и стань компьютером"], {
    en: `"What will the program print?" Do not guess: write one row for each turn of the loop.

\`\`\`
total = 0
for i in range(1, 5):
    total = total + i
print(total)
\`\`\`

| i | total |
|---|---|
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |
| 4 | 10 |

The answer is **10**, not 15, because \`range(1, 5)\` stops before 5. The number of rows is known in advance: end minus start, $5 - 1 = 4$. The same table finds errors in your own programs: the first strange row shows where things went wrong.`,
    hy: `«Ի՞նչ կտպի ծրագիրը»։ Մի՛ գուշակիր․ ցիկլի ամեն պտույտի համար գրիր մեկ տող։

\`\`\`
total = 0
for i in range(1, 5):
    total = total + i
print(total)
\`\`\`

| i | total |
|---|---|
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |
| 4 | 10 |

Պատասխանը **10** է, ոչ թե 15, որովհետև \`range(1, 5)\`-ը կանգ է առնում 5-ից առաջ։ Տողերի թիվը նախապես հայտնի է՝ վերջը հանած սկիզբը, $5 - 1 = 4$։ Նույն աղյուսակը գտնում է նաև քո ծրագրի սխալները․ առաջին տարօրինակ տողը ցույց է տալիս, թե որտեղ է խնդիրը։`,
    ru: `«Что напечатает программа?» Не гадай: пиши по строке на каждый проход цикла.

\`\`\`
total = 0
for i in range(1, 5):
    total = total + i
print(total)
\`\`\`

| i | total |
|---|---|
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |
| 4 | 10 |

Ответ **10**, а не 15, потому что \`range(1, 5)\` останавливается перед 5. Число строк известно заранее: конец минус начало, $5 - 1 = 4$. Та же таблица находит ошибки в твоих программах: первая странная строка покажет, где всё пошло не так.`,
  }),
  tip("informatics", 7, "why-255", "study", ["Why does an IP address stop at 255?", "Ինչո՞ւ է IP հասցեի թիվը կանգ առնում 255-ի վրա", "Почему в IP-адресе числа только до 255?"], {
    en: `In \`192.168.1.10\` each number runs from 0 to 255. Not to 999, not to 100. Why? Each one is stored in **8 bits**, and 8 bits have $2^8 = 256$ combinations. Counting from zero, the last one is 255.

Four such numbers make $4 \\cdot 8 = 32$ bits, so there are $2^{32}$ addresses in all: about **4.3 billion**. There are more than 8 billion people on Earth, and many have several devices. That is why IPv6 was needed!

You will meet 255 in colours too: red, green and blue get 8 bits each.`,
    hy: `\`192.168.1.10\` հասցեի ամեն թիվը 0-ից 255 է։ Ո՛չ մինչև 999, ո՛չ մինչև 100։ Ինչո՞ւ։ Ամեն թիվը պահվում է **8 բիթում**, իսկ 8 բիթն ունի $2^8 = 256$ համակցություն։ Զրոյից հաշվելիս վերջինը 255-ն է։

Չորս այդպիսի թիվը $4 \\cdot 8 = 32$ բիթ է, ուրեմն ընդամենը կա $2^{32}$ հասցե՝ մոտ **4,3 միլիարդ**։ Իսկ Երկրի վրա ավելի քան 8 միլիարդ մարդ կա, և շատերն ունեն մի քանի սարք։ Ահա թե ինչու պետք եկավ IPv6-ը։

255-ին նորից կհանդիպես գույների մեջ․ կարմիրը, կանաչը և կապույտը նույնպես ստանում են 8-ական բիթ։`,
    ru: `В \`192.168.1.10\` каждое число от 0 до 255. Не до 999 и не до 100. Почему? Каждое хранится в **8 битах**, а у 8 бит $2^8 = 256$ комбинаций. Если считать с нуля, последняя 255.

Четыре таких числа это $4 \\cdot 8 = 32$ бита, значит всего адресов $2^{32}$, около **4,3 миллиарда**. А людей на Земле больше 8 миллиардов, и у многих по несколько устройств. Вот и вся история о том, зачем понадобился IPv6!

С числом 255 ты ещё встретишься в цветах: красный, зелёный и синий тоже получают по 8 бит.`,
  }),

  // ---------- Grade 8 ----------
  tip("informatics", 8, "slices-cut-between", "memory", ["A slice cuts between the elements", "Կտրվածքն անցնում է տարրերի միջև", "Срез проходит между элементами"], {
    en: `Off-by-one mistakes disappear if you imagine the numbers of a slice not on the elements but **between** them:

\`\`\`
grades = [ 8, 10, 7, 9 ]
         0   1   2  3  4
\`\`\`

\`grades[1:3]\` means: cut at 1, cut at 3, take the middle: \`[10, 7]\`. Two facts now need no learning:

- the length is **end minus start**: $3 - 1 = 2$,
- \`grades[:2]\` and \`grades[2:]\` share one cut, so together they give the whole list with nothing lost or repeated.

Strings are cut in exactly the same way.`,
    hy: `Մեկով սխալվելը կվերանա, եթե կտրվածքի թվերը պատկերացնես ոչ թե տարրերի վրա, այլ դրանց **միջև**․

\`\`\`
grades = [ 8, 10, 7, 9 ]
         0   1   2  3  4
\`\`\`

\`grades[1:3]\` նշանակում է․ կտրիր 1-ի տեղում, կտրիր 3-ի տեղում, վերցրու մեջտեղը՝ \`[10, 7]\`։ Երկու փաստ այլևս անգիր անել պետք չէ․

- երկարությունը **վերջը հանած սկիզբն** է՝ $3 - 1 = 2$,
- \`grades[:2]\`-ը և \`grades[2:]\`-ը կտրված են նույն տեղում, ուստի միասին տալիս են ամբողջ ցուցակը՝ առանց կորուստի և կրկնության։

Տողերը կտրվում են ճիշտ նույն ձևով։`,
    ru: `Ошибки на единицу исчезнут, если представить числа среза не на элементах, а **между** ними:

\`\`\`
grades = [ 8, 10, 7, 9 ]
         0   1   2  3  4
\`\`\`

\`grades[1:3]\` значит: разрежь на 1, разрежь на 3, возьми середину: \`[10, 7]\`. Две вещи теперь не нужно учить:

- длина это **конец минус начало**: $3 - 1 = 2$,
- у \`grades[:2]\` и \`grades[2:]\` общий разрез, поэтому вместе они дают весь список без потерь и повторов.

Строки режутся точно так же.`,
  }),
  tip("informatics", 8, "what-must-not-move", "problemSolving", ["Before copying a formula ask: what must not move?", "Բանաձևը պատճենելուց առաջ հարցրու՝ ի՞նչը չպետք է շարժվի", "Прежде чем копировать формулу, спроси: что не должно двигаться?"], {
    en: `Build a whole multiplication table with **one** formula. Column A holds 1 to 9 (from A2 down), row 1 holds 1 to 9 (from B1 to the right). In B2 write

\`=$A2*B$1\`

and copy it over the whole table. The first number always comes from **column** A, so its letter is frozen; the second always comes from **row** 1, so its number is frozen.

For each reference ask: may the letter change? may the number change? Freeze only what must stay. Then test a far cell: F6 should show $5 \\cdot 5 = 25$.`,
    hy: `Կառուցիր բազմապատկման ամբողջ աղյուսակը **մեկ** բանաձևով։ A սյունակում 1-ից 9 թվերն են (A2-ից ներքև), 1-ին տողում՝ նույնպես 1-ից 9 (B1-ից աջ)։ B2-ում գրիր

\`=$A2*B$1\`

և պատճենիր ամբողջ աղյուսակում։ Ինչո՞ւ է նշանը հենց այդ տեղերում։ Առաջին թիվը միշտ գալիս է A **սյունակից**, ուստի սառեցված է տառը, երկրորդը միշտ գալիս է 1-ին **տողից**, ուստի սառեցված է թիվը։

Ամեն հղման մասին երկու հարց տուր․ տառը կարո՞ղ է փոխվել, տողի համարը կարո՞ղ է փոխվել։ Սառեցրու միայն այն, ինչ պետք է մնա տեղում։ Հետո ստուգիր հեռու մի բջիջ․ F6-ում պետք է տեսնես $5 \\cdot 5 = 25$։`,
    ru: `Построй всю таблицу умножения **одной** формулой. В столбце A числа от 1 до 9 (с A2 вниз), в строке 1 тоже от 1 до 9 (с B1 вправо). В B2 напиши

\`=$A2*B$1\`

и скопируй на всю таблицу. Почему знаки стоят именно там? Первое число всегда берётся из **столбца** A, поэтому заморожена буква; второе всегда из **строки** 1, поэтому заморожена цифра.

О каждой ссылке задай два вопроса: можно ли меняться букве? можно ли меняться номеру строки? Замораживай только то, что должно стоять. Потом проверь дальнюю ячейку: в F6 должно быть $5 \\cdot 5 = 25$.`,
  }),
  tip("informatics", 8, "guess-in-seven", "study", ["Guess any number up to 100 in 7 questions", "Գուշակիր մինչև 100 ցանկացած թիվ 7 հարցով", "Угадай любое число до 100 за 7 вопросов"], {
    en: `Ask a friend to think of a number from 1 to 100 and answer only "higher", "lower" or "yes". Always name the **middle** of what is left. For the number 37: 50 → lower, 25 → higher, 37 → yes!

You never need more than **7** guesses, because each one halves the choice and $2^7 = 128$ is more than 100. This is binary search played by hand.

Doubling the task costs only one more question: up to 200 needs 8, up to 1,000 needs 10. Now try it with 1 to 1,000!`,
    hy: `Խնդրիր ընկերոջդ մտքում պահել 1-ից 100 մի թիվ և պատասխանել միայն «մեծ է», «փոքր է» կամ «այո»։ Միշտ ասա մնացածի **մեջտեղը**։ Եթե թիվը 37 է․ 50 → փոքր է, 25 → մեծ է, 37 → այո՛։

Երբեք **7** փորձից ավելի պետք չի լինի, որովհետև ամեն փորձը կիսում է ընտրությունը, իսկ $2^7 = 128$-ը 100-ից մեծ է։ Սա երկուական որոնումն է՝ խաղի ձևով։

Խնդիրը կրկնապատկելն արժե ընդամենը մեկ հարց․ մինչև 200-ի համար պետք է 8, մինչև 1000-ի համար՝ 10։ Հիմա նույն խաղը խաղա 1-ից 1000 թվերով և տես, թե ինչպես կզարմանա ընկերդ։`,
    ru: `Попроси друга загадать число от 1 до 100 и отвечать только «больше», «меньше» или «да». Всегда называй **середину** того, что осталось. Для числа 37: 50 → меньше, 25 → больше, 37 → да!

Больше **7** попыток не понадобится никогда, потому что каждая делит выбор пополам, а $2^7 = 128$ больше 100. Это двоичный поиск, сыгранный вручную.

Удвоение задачи стоит всего одного вопроса: до 200 хватит 8, до 1000 хватит 10. А теперь сыграй так же с числами от 1 до 1000 и посмотри, как удивится друг.`,
  }),

  // ---------- Grade 9 ----------
  tip("informatics", 9, "sql-as-a-sentence", "memory", ["Read SQL as one sentence", "SQL-ը կարդա որպես մեկ նախադասություն", "Читай SQL как одно предложение"], {
    en: `The order of SQL words is always the same, and it answers questions in a natural order:

**SELECT** what → **FROM** where → **WHERE** which rows → **GROUP BY** in what groups → **ORDER BY** in what order → **LIMIT** how many.

\`\`\`sql
SELECT class, AVG(score) FROM students
WHERE score > 0 GROUP BY class
ORDER BY AVG(score) DESC LIMIT 1;
\`\`\`

"Show the class and average score from the students with a score above 0, by class, best first, just one." That is the strongest class. Skip parts you do not need, but never swap them.`,
    hy: `SQL-ի բառերի հերթականությունը միշտ նույնն է և բնական կարգով պատասխանում է հարցերին․

**SELECT**՝ ինչ → **FROM**՝ որտեղից → **WHERE**՝ որ տողերը → **GROUP BY**՝ ինչ խմբերով → **ORDER BY**՝ ինչ կարգով → **LIMIT**՝ քանի հատ։

\`\`\`sql
SELECT class, AVG(score) FROM students
WHERE score > 0 GROUP BY class
ORDER BY AVG(score) DESC LIMIT 1;
\`\`\`

«Ցույց տուր դասարանը և միջին միավորը 0-ից բարձր միավոր ունեցող աշակերտների համար՝ ըստ դասարանների, լավագույնից սկսած, միայն մեկը»։ Սա ամենաուժեղ դասարանն է։ Ավելորդ մասերը բաց թող, բայց տեղերը երբեք մի՛ փոխիր․ դա տարածված սխալ է։`,
    ru: `Порядок слов в SQL всегда один и тот же, и он отвечает на вопросы естественно:

**SELECT** что → **FROM** откуда → **WHERE** какие строки → **GROUP BY** какими группами → **ORDER BY** в каком порядке → **LIMIT** сколько.

\`\`\`sql
SELECT class, AVG(score) FROM students
WHERE score > 0 GROUP BY class
ORDER BY AVG(score) DESC LIMIT 1;
\`\`\`

«Покажи класс и средний балл учеников с баллом выше 0, по классам, начиная с лучшего, только один». Это самый сильный класс. Ненужные части пропускай, но никогда не меняй местами: это одна из самых частых ошибок в SQL.`,
  }),
  tip("informatics", 9, "double-the-input", "problemSolving", ["Measure complexity: double the input", "Չափիր բարդությունը՝ կրկնապատկելով տվյալները", "Измерь сложность: удвой данные"], {
    en: `To see how an algorithm grows, run it, then run it on **twice** as much data and compare the times:

- almost the same: O(1) or O(log n),
- **2 times** longer: O(n),
- **4 times** longer: O(n²).

A sort takes 1 s for 1,000 items and 4 s for 2,000. That is O(n²), so 8,000 items, three doublings, will take about $4 \\cdot 4 \\cdot 4 = 64$ s. Now you can predict trouble before it happens. In tests the trick works too: put 2n in place of n and see what the formula does.`,
    hy: `Ալգորիթմի աճի արագությունը կարելի է իմանալ՝ առանց կոդը կարդալու։ Գործարկիր այն, հետո գործարկիր **երկու անգամ** շատ տվյալներով և համեմատիր ժամանակները․

- գրեթե նույնն է՝ O(1) կամ O(log n),
- **2 անգամ** երկար է՝ O(n),
- **4 անգամ** երկար է՝ O(n²)։

Տեսակավորումը 1000 տարրի համար տևում է 1 վ, 2000-ի համար՝ 4 վ։ Սա O(n²) է, ուրեմն 8000 տարրը՝ երեք կրկնապատկում, կտևի մոտ $4 \\cdot 4 \\cdot 4 = 64$ վ։ Այսպես դժվարությունը կկանխատեսես նախապես։ Հնարքն աշխատում է նաև թեստերում․ n-ի տեղը դիր 2n և տես, թե ինչ է լինում բանաձևի հետ։`,
    ru: `Узнать, как растёт алгоритм, можно и не читая код. Запусти его, потом запусти на **вдвое** большем объёме данных и сравни время:

- почти такое же: O(1) или O(log n),
- **в 2 раза** дольше: O(n),
- **в 4 раза** дольше: O(n²).

Сортировка занимает 1 с на 1000 элементов и 4 с на 2000. Это O(n²), значит 8000 элементов, три удвоения, займут около $4 \\cdot 4 \\cdot 4 = 64$ с. Так можно предсказать беду заранее. Приём работает и в тестах: подставь 2n вместо n и посмотри, что станет с формулой.`,
  }),
  tip("informatics", 9, "hanoi-with-coins", "study", ["Feel recursion with three coins", "Զգա ռեկուրսիան երեք մետաղադրամով", "Почувствуй рекурсию на трёх монетах"], {
    en: `Stack three different coins from big to small and draw three circles on paper. Move the stack to another circle, one coin at a time, never putting a bigger coin on a smaller one.

The best result is **7** moves; with a fourth coin, 15. To move 4 coins, move the top 3 away (7), move the big one (1), then bring the 3 back on top (7): $7 + 1 + 7 = 15$.

That is recursion: inside the big task is the same smaller task, done twice. In general it takes $2^n - 1$ moves.`,
    hy: `Վերցրու տարբեր չափի երեք մետաղադրամ, դարսիր իրար վրա մեծից փոքր և թղթի վրա երեք շրջան նկարիր։ Կույտը տեղափոխիր մյուս շրջան՝ ամեն անգամ մեկ մետաղադրամ, և երբեք մեծը մի՛ դիր փոքրի վրա։

Լավագույն արդյունքը **7** քայլ է։ Չորրորդ մետաղադրամով՝ 15։ Տեսնո՞ւմ ես կանոնը։ 4 մետաղադրամ տեղափոխելու համար վերևի 3-ը տար մի կողմ (7), տեղափոխիր մեծը (1), հետո 3-ը բեր դրա վրա (7)․ $7 + 1 + 7 = 15$։

Սա ռեկուրսիան է քո ձեռքերում․ մեծ խնդրի մեջ նույն խնդիրն է, միայն ավելի փոքր, և կատարվում է երկու անգամ։ Ընդհանուր դեպքում պետք է $2^n - 1$ քայլ։`,
    ru: `Возьми три монеты разного размера, сложи стопкой от большой к маленькой и нарисуй на бумаге три круга. Перенеси стопку в другой круг по одной монете, никогда не кладя большую на меньшую.

Лучший результат **7** ходов. С четвёртой монетой 15. Видишь правило? Чтобы перенести 4 монеты, убери верхние 3 (7), перенеси большую (1), потом верни 3 наверх (7): $7 + 1 + 7 = 15$.

Это рекурсия у тебя в руках: внутри большой задачи та же задача, только поменьше, и решается она дважды. В общем случае нужно $2^n - 1$ ходов.`,
  }),

  // ---------- Grade 10 ----------
  tip("informatics", 10, "stack-turns-around", "memory", ["A stack turns things around, a queue does not", "Կույտը շրջում է կարգը, հերթը՝ ոչ", "Стек переворачивает порядок, очередь нет"], {
    en: `Put A, B, C into each structure, then take everything out:

- **stack** (plates): C, B, A, the order is **reversed**,
- **queue** (people at a shop): A, B, C, the order is **kept**.

This one fact helps you choose. Need to go back the way you came? Undo, the "Back" button, matching brackets: reversed order, so a stack. Need fairness, first come, first served? Printing, server requests, breadth-first search: a queue.

To reverse a word, push its letters onto a stack and pop them. "STAR" comes out as "RATS".`,
    hy: `Ա, Բ, Գ տարրերը դիր երկու կառուցվածքի մեջ, հետո բոլորը հանիր․

- **կույտ** (ափսեներ)՝ Գ, Բ, Ա, կարգը **շրջվեց**,
- **հերթ** (մարդիկ խանութում)՝ Ա, Բ, Գ, կարգը **պահպանվեց**։

Այս մեկ փաստն օգնում է ընտրել։ Պե՞տք է հետ գնալ նույն ճանապարհով․ չեղարկում, «Հետ» կոճակ, փակագծերի ստուգում․ կարգը շրջված է, ուրեմն՝ կույտ։ Պե՞տք է արդարություն՝ ով շուտ եկավ, նա էլ առաջինը․ տպում, սերվերի հարցումներ, որոնում ըստ լայնության․ ուրեմն՝ հերթ։

Սա նաև պատրաստի հնարք է․ բառը շրջելու համար տառերը հերթով դիր կույտի մեջ և հանիր։ «ՍԱՐ»-ը դուրս կգա որպես «ՐԱՍ»։`,
    ru: `Положи A, B, C в каждую структуру, а потом всё достань:

- **стек** (тарелки): C, B, A, порядок **перевернулся**,
- **очередь** (люди в магазине): A, B, C, порядок **сохранился**.

Этот факт помогает выбирать. Нужно вернуться тем же путём? Отмена, кнопка «Назад», проверка скобок: порядок обратный, значит стек. Нужна справедливость, кто первым пришёл? Печать, запросы к серверу, поиск в ширину: очередь.

Это и готовый приём: чтобы перевернуть слово, положи его буквы в стек и достань. «КОТ» выйдет как «ТОК».`,
  }),
  tip("informatics", 10, "truth-table-in-columns", "exam", ["Fill a truth table by columns, not rows", "Ճշմարտության աղյուսակը լրացրու սյունակներով", "Заполняй таблицу истинности по столбцам"], {
    en: `With n inputs a truth table has $2^n$ rows: 2 inputs give 4, 3 inputs give 8. Fill the input columns by halving:

- A: 4 zeros, then 4 ones,
- B: two zeros, two ones, and again,
- C: 0, 1, 0, 1, …

Then add a **separate column for each step**. For (A AND B) XOR C, first write A AND B: ones only in the last two rows. Then compare that column with C: where they differ, write 1. You get 0, 1, 0, 1, 0, 1, 1, 0.`,
    hy: `n մուտքով ճշմարտության աղյուսակն ունի $2^n$ տող․ 2 մուտքը տալիս է 4, 3 մուտքը՝ 8։ Որպեսզի ոչ մի տող բաց չթողնես, մուտքերի սյունակները լրացրու կիսելով․

- A՝ 4 զրո, հետո 4 մեկ,
- B՝ երկու զրո, երկու մեկ, և նորից,
- C՝ 0, 1, 0, 1, …

Հետո **ամեն քայլի համար առանձին սյունակ** ավելացրու։ (A AND B) XOR C-ի համար նախ գրիր A AND B-ն․ մեկերը միայն վերջին երկու տողում են։ Հետո այդ սյունակը համեմատիր C-ի հետ․ որտեղ տարբեր են, գրիր 1։ Կստանաս 0, 1, 0, 1, 0, 1, 1, 0։`,
    ru: `При n входах в таблице истинности $2^n$ строк: 2 входа дают 4, 3 входа дают 8. Чтобы ничего не пропустить, заполняй столбцы входов делением пополам:

- A: 4 нуля, потом 4 единицы,
- B: два нуля, две единицы, и ещё раз,
- C: 0, 1, 0, 1, …

Потом заведи **отдельный столбец на каждый шаг**. Для (A AND B) XOR C сначала выпиши A AND B: единицы только в двух последних строках. Затем сравни этот столбец с C: где различаются, пиши 1. Получится 0, 1, 0, 1, 0, 1, 1, 0.`,
  }),
  tip("informatics", 10, "zip-the-zip", "study", ["Why can't you zip a file twice?", "Ինչո՞ւ չի կարելի ֆայլը երկու անգամ սեղմել", "Почему файл не сжать дважды?"], {
    en: `Fill a text file with one sentence copied hundreds of times and compress it to ZIP: it becomes many times smaller. Now zip a JPEG photo: the size hardly changes. Zip the ZIP itself: it may even grow a little!

Compression works by removing **repetition**. Once the repetition is gone, there is nothing left to remove, and the archive only adds its own service data. JPEG and MP3 files are already compressed, so ZIP has no work there.

So the better a file compresses, the more it repeats itself.`,
    hy: `Փորձիր քո համակարգչի վրա։ Ստեղծիր տեքստային ֆայլ, մեկ նախադասություն հարյուրավոր անգամ պատճենիր մեջը և սեղմիր ZIP-ով․ շատ անգամ կփոքրանա։ Հիմա սեղմիր JPEG լուսանկար․ չափը գրեթե չի փոխվի։ Սեղմիր հենց ZIP-ը․ կարող է նույնիսկ մի փոքր մեծանալ։

Սեղմումը հեռացնում է **կրկնությունները**։ Երբ դրանք այլևս չկան, հեռացնելու բան չի մնում, և արխիվն ավելացնում է միայն իր ծառայողական տվյալները։ JPEG և MP3 ֆայլերն արդեն սեղմված են, ուստի ZIP-ը դրանցում անելիք չունի։

Սա կարող ես օգտագործել որպես չափիչ․ որքան լավ է ֆայլը սեղմվում, այնքան շատ են նրա մեջ կրկնությունները։`,
    ru: `Попробуй на своём компьютере. Создай текстовый файл, скопируй в него одно предложение сотни раз и сожми в ZIP: он станет во много раз меньше. Теперь сожми фото JPEG: размер почти не изменится. Сожми сам ZIP: он может даже чуть вырасти!

Сжатие убирает **повторы**. Когда их не осталось, убирать больше нечего, и архив только добавляет свои служебные данные. Файлы JPEG и MP3 уже сжаты, поэтому ZIP там нечего делать.

Этим можно пользоваться как прибором: чем лучше файл сжимается, тем больше в нём повторов.`,
  }),

  // ---------- Grade 11 ----------
  tip("informatics", 11, "first-digit-of-the-status", "memory", ["HTTP codes: the first digit says who is to blame", "HTTP կոդեր․ առաջին թվանշանն ասում է, թե ով է մեղավոր", "Коды HTTP: первая цифра говорит, кто виноват"], {
    en: `You do not need to learn dozens of codes. Read the first digit as the server's sentence:

- **2xx**: "Here you are." (200)
- **3xx**: "It is over there." (301)
- **4xx**: "**You** made a mistake." (404: no such page, 403: you may not enter)
- **5xx**: "**I** made a mistake." (500)

Your program does not work? A 404: check your address and parameters. A 500: read the server's log if it is yours, or try again later. Even an unknown code, such as 429, is already half understood.`,
    hy: `Տասնյակ կոդեր անգիր սովորել պետք չէ։ Առաջին թվանշանը կարդա որպես սերվերի նախադասություն․

- **2xx**՝ «Ահա, վերցրու»։ (200)
- **3xx**՝ «Դա այնտեղ է»։ (301)
- **4xx**՝ «**Դու** սխալվեցիր»։ (404՝ այդպիսի էջ չկա, 403՝ մուտքդ արգելված է)
- **5xx**՝ «**Ես** սխալվեցի»։ (500)

Սա ժամանակ է խնայում, երբ ծրագիրդ չի աշխատում։ Եթե 404 է, ստուգիր քո գրած հասցեն և պարամետրերը։ Եթե 500 է, խնդիրը սերվերի կողմում է․ եթե այն քոնն է, կարդա դրա մատյանը, եթե ոչ՝ փորձիր ավելի ուշ։ Նույնիսկ անծանոթ կոդը, օրինակ՝ 429-ը, արդեն կիսով չափ հասկանալի է։`,
    ru: `Учить десятки кодов не нужно. Читай первую цифру как фразу сервера:

- **2xx**: «Вот, держи». (200)
- **3xx**: «Это вон там». (301)
- **4xx**: «Ошибка у **тебя**». (404: такой страницы нет, 403: вход запрещён)
- **5xx**: «Ошибка у **меня**». (500)

Это экономит время, когда программа не работает. 404? Проверь свой адрес и параметры. 500? Проблема на стороне сервера: если он твой, читай его журнал, если нет, попробуй позже. Даже незнакомый код, например 429, уже наполовину понятен.`,
  }),
  tip("informatics", 11, "fill-the-small-table-by-hand", "problemSolving", ["DP: fill the first cells by hand, then write code", "ԴԾ․ առաջին վանդակները լրացրու ձեռքով, հետո կոդ գրիր", "ДП: заполни первые клетки вручную, потом пиши код"], {
    en: `Stuck on a dynamic programming task? Take tiny inputs and fill the table on paper. Coins 1, 3, 4, the fewest coins for each amount:

| amount | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| coins | 0 | 1 | 2 | 1 | 1 | 2 | 2 |

How did you get the cell for 6? You looked back 1, 3 and 4 steps, at the cells for 5, 3 and 2, chose the smallest number (1) and added one coin. Say it aloud and you have the formula:

$dp[6] = \\min(dp[5], dp[3], dp[2]) + 1 = 2$.

The code just repeats what your hand did.`,
    hy: `Դինամիկ ծրագրավորման խնդիրը չի՞ ստացվում։ Վերցրու շատ փոքր տվյալներ և աղյուսակը լրացրու թղթի վրա։ Մետաղադրամներ՝ 1, 3, 4․ ամեն գումարի համար՝ ամենաքիչ մետաղադրամը․

| գումար | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| քանակ | 0 | 1 | 2 | 1 | 1 | 2 | 2 |

Ինչպե՞ս ստացար 6-ի վանդակը։ Հետ նայեցիր 1, 3 և 4 քայլ՝ 5-ի, 3-ի և 2-ի վանդակներին, ընտրեցիր ամենափոքր թիվը (1) և ավելացրիր մեկ մետաղադրամ։ Ասա սա բարձրաձայն, և բանաձևը պատրաստ է․

$dp[6] = \\min(dp[5], dp[3], dp[2]) + 1 = 2$։

Կոդը պարզապես կրկնում է այն, ինչ արեց ձեռքդ։`,
    ru: `Не идёт задача на динамическое программирование? Возьми совсем маленькие данные и заполни таблицу на бумаге. Монеты 1, 3, 4, наименьшее число монет для каждой суммы:

| сумма | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| монет | 0 | 1 | 2 | 1 | 1 | 2 | 2 |

Как получилась клетка для 6? Ты посмотрел назад на 1, 3 и 4 шага, на клетки 5, 3 и 2, выбрал наименьшее число (1) и добавил одну монету. Скажи это вслух, и формула готова:

$dp[6] = \\min(dp[5], dp[3], dp[2]) + 1 = 2$.

Код просто повторяет то, что сделала рука.`,
  }),
  tip("informatics", 11, "shift-by-thirteen", "study", ["The cipher that undoes itself", "Ծածկագիր, որն ինքն իրեն բացում է", "Шифр, который расшифровывает сам себя"], {
    en: `Take the Caesar cipher with key **13** instead of 3. HELLO becomes URYYB. Now encrypt URYYB with the same key: HELLO is back! The English alphabet has 26 letters, and two shifts of 13 make a full circle: $13 + 13 = 26$. One function both encrypts and decrypts.

This is ROT13. People online used it to hide jokes and spoilers, not secrets: anyone can undo it.

Would it work with 33 Russian letters? No, 33 is odd: there is no exact half.`,
    hy: `Կեսարի ծածկագրում 3-ի փոխարեն վերցրու **13** բանալին։ HELLO-ն դառնում է URYYB։ Հիմա URYYB-ն գաղտնագրիր նույն բանալիով, և նորից կստանաս HELLO։ Անգլերեն այբուբենն ունի 26 տառ, և 13-ով երկու տեղաշարժը լրիվ շրջան է՝ $13 + 13 = 26$։ Նույն ֆունկցիան և՛ գաղտնագրում է, և՛ վերծանում։

Սա հայտնի է ROT13 անունով։ Համացանցում դրանով թաքցնում էին կատակներ և ֆիլմերի ավարտներ, ոչ թե գաղտնիքներ․ ցանկացած մարդ կարող է բացել։

Մտածիր․ կաշխատե՞ր դա ռուսերենի 33 տառով։ Ոչ, 33-ը կենտ է և ճիշտ կես չունի։ Մաթեմատիկայի մի փոքրիկ կտորը որոշում է, թե ինչի է ընդունակ ծածկագիրը։`,
    ru: `Возьми в шифре Цезаря ключ **13** вместо 3. HELLO превращается в URYYB. Теперь зашифруй URYYB тем же ключом: снова HELLO! В английском алфавите 26 букв, и два сдвига на 13 дают полный круг: $13 + 13 = 26$. Одна функция и шифрует, и расшифровывает.

Это известно как ROT13. В интернете так прятали шутки и концовки фильмов, а не секреты: раскрыть может каждый.

Подумай: сработает ли это с 33 русскими буквами? Нет, 33 нечётное, и точной половины у него нет. Крошечный кусочек математики решает, на что способен шифр.`,
  }),

  // ---------- Grade 12 ----------
  tip("informatics", 12, "neuron-is-a-vote", "memory", ["A neuron is a vote with a threshold", "Նեյրոնը քվեարկություն է՝ շեմով", "Нейрон это голосование с порогом"], {
    en: `Weights are votes, and the bias is the bar to jump over. In the lesson's "go for a walk?" neuron, "sunny" has 2 votes, "homework done" has 3, and the bias is −4: you need **more than 4** votes. Only both together give 5, so the neuron works like AND.

Now change only the bias to −1. More than 1 vote is enough: sunny gives $2 - 1 = 1 > 0$, homework gives $3 - 1 = 2 > 0$. The same neuron now works like **OR**!

Weights say what matters; the bias says how hard the neuron is to convince.`,
    hy: `Կշիռները պատկերացրու որպես ձայներ, իսկ շեղումը՝ որպես շեմ, որը պետք է հաղթահարել։ Դասի «գնա՞լ զբոսանքի» նեյրոնում «արևոտ է»-ն ունի 2 ձայն, «տնայինն արված է»-ն՝ 3, իսկ շեղումը −4 է․ պետք է **4-ից ավելի** ձայն։ Միայն երկուսը միասին են տալիս 5, ուստի նեյրոնն աշխատում է որպես AND։

Հիմա փոխիր միայն շեղումը՝ դարձնելով −1։ Արդեն բավական է 1-ից ավելի ձայն․ արևը տալիս է $2 - 1 = 1 > 0$, տնայինը՝ $3 - 1 = 2 > 0$։ Նույն նեյրոնը դարձավ **OR**։

Ուրեմն կշիռներն ասում են, թե ինչն է կարևոր, իսկ շեղումը՝ որքան դժվար է նեյրոնին համոզել։`,
    ru: `Представь веса голосами, а смещение планкой, которую надо перепрыгнуть. В нейроне из урока «идти ли гулять?» у «солнечно» 2 голоса, у «уроки сделаны» 3, а смещение −4: нужно **больше 4** голосов. Только оба вместе дают 5, поэтому нейрон работает как AND.

Теперь измени только смещение на −1. Уже хватает больше 1 голоса: солнце даёт $2 - 1 = 1 > 0$, уроки $3 - 1 = 2 > 0$. Тот же нейрон стал работать как **OR**!

Веса говорят, что важно, а смещение говорит, насколько трудно убедить нейрон.`,
  }),
  tip("informatics", 12, "hours-times-one-and-a-half", "problemSolving", ["Estimate a project: small pieces, then × 1.5", "Գնահատիր նախագիծը․ փոքր կտորներ, հետո × 1,5", "Оцени проект: мелкие части, потом × 1,5"], {
    en: `"I will make the app in a weekend" rarely comes true. Instead:

1. Split the MVP into tasks of at most 3 hours. Cannot split it? You do not understand it yet.
2. Write the hours: assignment list 3 h, add and delete 2 h, saving to a file 2 h, testing with a classmate 1 h. Total 8 h.
3. Multiply by 1.5 for surprises: **12 h**.

At 3 hours a week: 4 weeks. Note the real times too, and soon you will know your own number.`,
    hy: `«Հավելվածը կսարքեմ հանգստյան օրերին»․ սա գրեթե երբեք չի իրականանում։ Գնահատիր այսպես․

1. MVP-ն բաժանիր առավելագույնը 3 ժամանոց առաջադրանքների։ Եթե չես կարողանում բաժանել, ուրեմն դեռ լավ չես հասկանում այն։
2. Ամեն մեկի կողքին գրիր ժամերը․ առաջադրանքների ցուցակ՝ 3 ժ, ավելացնել և ջնջել՝ 2 ժ, պահպանում ֆայլում՝ 2 ժ, փորձարկում դասընկերոջ հետ՝ 1 ժ։ Ընդամենը 8 ժ։
3. Անակնկալների համար բազմապատկիր 1,5-ով՝ **12 ժ**։

Շաբաթը 3 ժամով դա 4 շաբաթ է, ոչ թե երկու օր։ Գրի առ նաև ամեն առաջադրանքի իրական ժամանակը։ Երկու-երեք նախագծից հետո 1,5-ի փոխարեն կիմանաս քո սեփական թիվը։`,
    ru: `«Сделаю приложение за выходные» почти никогда не сбывается. Оценивай так:

1. Разбей MVP на задачи не больше 3 часов. Если задачу не получается разбить, ты её ещё не понимаешь.
2. Напиши часы рядом с каждой: список заданий 3 ч, добавление и удаление 2 ч, сохранение в файл 2 ч, проверка с одноклассником 1 ч. Всего 8 ч.
3. Умножь на 1,5 на неожиданности: **12 ч**.

При 3 часах в неделю это 4 недели. Записывай и настоящее время каждой задачи. После двух-трёх проектов вместо 1,5 у тебя будет своё число.`,
  }),
  tip("informatics", 12, "ninety-eight-percent-useless", "study", ["98% accurate and completely useless", "98% ճշգրիտ և լիովին անօգուտ", "Точность 98% и полная бесполезность"], {
    en: `Out of 1,000 emails 20 are spam. Here is a "model": always answer "not spam". It is right 980 times, so its accuracy is **98%**, yet it caught no spam!

When one class is rare (spam, a disease, fraud), accuracy alone deceives. Ask two more questions:

- of all the real spam, how much was found? Here 0 out of 20,
- of the emails marked as spam, how many really were spam?

Bias hides this way too: 95% overall can mean 99% for a large group and much less for a small one.`,
    hy: `1000 նամակից 20-ը սպամ է։ Ահա մի «մոդել»․ միշտ պատասխանել «սպամ չէ»։ Այն ճիշտ է 980 անգամ, ճշգրտությունը **98%** է, բայց ոչ մի սպամ չի բռնել։

Երբ դասերից մեկը հազվադեպ է (սպամ, հիվանդություն, խարդախություն), միայն ճշգրտությունը խաբում է։ Տուր ևս երկու հարց․

- ամբողջ իրական սպամից որքա՞նն է գտնվել։ Այստեղ՝ 20-ից 0-ն,
- սպամ նշված նամակներից քանի՞սն էին իսկապես սպամ։

Այդպես է թաքնվում նաև կողմնակալությունը․ ընդհանուր 95%-ը կարող է նշանակել 99% մեծ խմբի համար և շատ ավելի քիչ՝ փոքրի համար։ Միշտ հարցրու՝ «ո՞ւմ համար է ճշգրիտ»։`,
    ru: `Из 1000 писем 20 спам. Вот «модель»: всегда отвечать «не спам». Она права 980 раз, точность **98%**, и при этом не поймала ни одного спама!

Когда один из классов редкий (спам, болезнь, мошенничество), одна только точность обманывает. Задай ещё два вопроса:

- какая часть настоящего спама найдена? Здесь 0 из 20,
- сколько писем, помеченных как спам, действительно были спамом?

Так прячется и предвзятость: 95% в целом могут означать 99% для большой группы и намного меньше для маленькой. Всегда спрашивай: «точна для кого?»`,
  }),
];
