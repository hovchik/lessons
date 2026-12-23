import { tip, type TipSeed } from "./types";

/** Chess, grades 2–4: board vision, thinking habits and surprising facts about the pieces. */
export const chessTips: TipSeed[] = [
  // ---------- Grade 2 ----------
  tip("chess", 2, "knight-changes-colour", "memory", ["The knight always changes colour", "Ձին միշտ փոխում է դաշտի գույնը", "Конь всегда меняет цвет поля"], {
    en: `Not sure where the knight can go? Look at the **colour** under its feet. After every jump the colour changes: from dark to light, from light to dark. Always!

Try it: the white knight stands on **g1**, a dark square. It can jump to **f3**, **h3** or **e2**, and all three are light.

So if your knight "lands" on a square of the same colour, the jump was wrong. Count again: two squares straight, one to the side. Now put it on d4 and find all eight jumps.`,
    hy: `Վստահ չե՞ս, թե ուր կարող է գնալ ձին։ Նայիր ոտքի տակի դաշտի **գույնին**։ Ամեն ցատկից հետո գույնը փոխվում է․ սևից՝ սպիտակ, սպիտակից՝ սև։ Միշտ։

Փորձիր․ սպիտակ ձին կանգնած է **g1**-ում, սև դաշտի վրա։ Նա կարող է ցատկել **f3**, **h3** կամ **e2**, և երեքն էլ սպիտակ են։

Ուրեմն եթե ձիդ «կանգնեց» նույն գույնի դաշտի վրա, ցատկը սխալ էր։ Նորից հաշվիր․ երկու դաշտ ուղիղ, մեկը՝ կողք։ Ձին դիր դատարկ տախտակի մեջտեղում՝ d4-ում, և գտիր բոլոր ութ ցատկերը։`,
    ru: `Не знаешь, куда может пойти конь? Посмотри на **цвет** поля у него под ногами. После каждого прыжка цвет меняется: с чёрного на белый, с белого на чёрный. Всегда!

Попробуй: белый конь стоит на **g1**, это чёрное поле. Он может прыгнуть на **f3**, **h3** или **e2**, и все три поля белые.

Значит, если конь «приземлился» на поле того же цвета, прыжок был неверным. Посчитай снова: два поля прямо, одно в сторону. Поставь коня в середину пустой доски, на d4, и найди все восемь прыжков.`,
  }),
  tip("chess", 2, "hands-off-first", "study", ["Sit on your hands before you move", "Քայլից առաջ ձեռքերդ պահիր ծնկներիդ", "Перед ходом держи руки на коленях"], {
    en: `Good players look first and touch later. Keep your hands on your knees and ask two questions before **every** move:

1. **What does my opponent want?** Look at the piece that has just moved. Is it attacking something of mine?
2. **Is my new square safe?** Can anyone take my piece there?

Example: you want to put your queen on h5. A black knight stands on f6. Can it jump to h5? Yes! Then choose another square.

Two questions take only ten seconds, and they save more pieces than any clever trick.`,
    hy: `Լավ խաղացողը նախ նայում է, հետո՝ ձեռք տալիս։ Ձեռքերդ պահիր ծնկներիդ և **ամեն** քայլից առաջ երկու հարց տուր․

1. **Ի՞նչ է ուզում մրցակիցս։** Նայիր հենց նոր շարժված խաղաքարին։ Արդյոք նա հարձակվո՞ւմ է իմ որևէ խաղաքարի վրա։
2. **Իմ նոր դաշտն ապահո՞վ է։** Այնտեղ որևէ մեկը կարո՞ղ է վերցնել խաղաքարս։

Օրինակ՝ ուզում ես թագուհիդ դնել h5։ Սև ձին f6-ում է։ Կարո՞ղ է նա ցատկել h5։ Այո՛։ Ուրեմն ուրիշ դաշտ ընտրիր։

Երկու հարցը տևում է ընդամենը տասը վայրկյան, բայց ավելի շատ խաղաքար է փրկում, քան ցանկացած խորամանկ հնարք։`,
    ru: `Хороший игрок сначала смотрит, потом трогает. Держи руки на коленях и перед **каждым** ходом задай два вопроса:

1. **Чего хочет соперник?** Посмотри на фигуру, которая только что пошла. Не нападает ли она на что-то моё?
2. **Безопасно ли моё новое поле?** Может ли кто-нибудь там взять мою фигуру?

Например, ты хочешь поставить ферзя на h5. Чёрный конь стоит на f6. Может он прыгнуть на h5? Да! Тогда выбери другое поле.

Два вопроса занимают всего десять секунд, а спасают больше фигур, чем любая хитрость.`,
  }),
  tip("chess", 2, "wheat-on-the-board", "mentalMath", ["One grain, two grains, four grains...", "Մեկ հատիկ, երկու հատիկ, չորս հատիկ...", "Одно зёрнышко, два, четыре..."], {
    en: `An old legend says that the inventor of chess asked a king for a small prize: **1** grain of wheat on the first square, **2** on the second, **4** on the third, and so on, always twice as many. The king laughed: so little!

Let us double: 1, 2, 4, 8, 16, 32, 64, 128. That is only the first row. On the 10th square there are already **512** grains, and on the 20th more than **half a million**!

The whole kingdom did not have enough wheat. Work out the first ten squares yourself.`,
    hy: `Հին լեգենդն ասում է, որ շախմատ հնարողը թագավորից փոքրիկ մրցանակ խնդրեց․ առաջին դաշտի վրա՝ **1** ցորենի հատիկ, երկրորդի վրա՝ **2**, երրորդի վրա՝ **4**, և այդպես շարունակ՝ միշտ կրկնակի։ Թագավորը ծիծաղեց․ այդքան քի՞չ։

Արի կրկնապատկենք․ 1, 2, 4, 8, 16, 32, 64, 128։ Սա միայն առաջին շարքն է։ 10-րդ դաշտի վրա արդեն **512** հատիկ կա, իսկ 20-րդի վրա՝ **կես միլիոնից** ավելի։

Ամբողջ թագավորությունում այդքան ցորեն չկար։ Առաջին տասը դաշտն ինքդ հաշվիր՝ մատիտով և թղթով։`,
    ru: `Старая легенда рассказывает, что изобретатель шахмат попросил у царя маленькую награду: **1** зерно пшеницы на первую клетку, **2** на вторую, **4** на третью и так далее, каждый раз вдвое больше. Царь засмеялся: так мало!

Давай удваивать: 1, 2, 4, 8, 16, 32, 64, 128. Это только первый ряд. На 10-й клетке уже **512** зёрен, а на 20-й больше **полумиллиона**!

Во всём царстве не нашлось столько пшеницы. Посчитай первые десять клеток сам, с карандашом и бумагой.`,
  }),

  // ---------- Grade 3 ----------
  tip("chess", 3, "fork-same-colour", "problemSolving", ["Find knight forks by colour", "Ձիու պատառաքաղը գտիր գույնով", "Ищи вилку конём по цвету полей"], {
    en: `A knight on a dark square attacks **only light** squares, and the other way round. So it can fork two pieces only if both stand on the **same** colour.

Use it as a detector. Black's king is on **e8** and a rook on **a8**: both light squares. Now look for a dark square from which the knight reaches both: **c7**! Nc7+ and the rook is lost.

Before each move look at the enemy king and queen: same colour? Then search for the fork. Different colours? One knight can never fork them.`,
    hy: `Սև դաշտում կանգնած ձին հարձակվում է **միայն սպիտակ** դաշտերի վրա, և հակառակը։ Ուրեմն նա կարող է պատառաքաղ անել միայն այն դեպքում, եթե երկու խաղաքարն էլ **նույն** գույնի դաշտերի վրա են։

Սա քո հայտնաբերող սարքն է։ Սև արքան **e8**-ում է, նավակը՝ **a8**-ում․ երկուսն էլ սպիտակ դաշտեր են։ Հիմա գտիր սև դաշտ, որտեղից ձին հասնում է երկուսին․ **c7**։ Nc7+, և նավակը կորած է։

Ամեն քայլից առաջ նայիր մրցակցի արքային և թագուհուն․ նույն գույնի վրա՞ են։ Ուրեմն փնտրիր պատառաքաղը։ Տարբեր գույների վրա՞ են։ Ձին նրանց վրա միաժամանակ չի հարձակվի, ժամանակդ խնայիր։`,
    ru: `Конь на чёрном поле нападает **только на белые** поля, и наоборот. Значит, вилка возможна, только если обе фигуры стоят на полях **одного** цвета.

Используй это как детектор. Чёрный король на **e8**, ладья на **a8**: оба поля белые. Теперь найди чёрное поле, откуда конь достаёт до обеих: **c7**! Nc7+, и ладья потеряна.

Перед каждым ходом посмотри на короля и ферзя соперника: цвет один? Тогда ищи вилку. Разный? Один конь никогда не нападёт на них сразу, побереги время.`,
  }),
  tip("chess", 3, "checks-captures-threats", "study", ["Checks, captures, threats, in that order", "Շախեր, վերցնելներ, սպառնալիքներ՝ այս հերթով", "Шахи, взятия, угрозы: именно в этом порядке"], {
    en: `When you solve a puzzle, do not guess the first nice move. Look at the candidates in order:

1. **Checks**: the opponent has very few answers.
2. **Captures**: see what each one opens.
3. **Threats**: a fork, a pin, a skewer.

Say the **whole line** in your head, "I go, they go, I go", and only then move a piece.

Keep a page for the puzzles you missed and solve them again after three days and after a week.`,
    hy: `Խնդիր լուծելիս մի խաղա առաջին գեղեցիկ քայլը։ Հնարավոր քայլերը նայիր այս հերթով․

1. **Շախեր**․ մրցակիցը շատ քիչ պատասխան ունի։
2. **Վերցնելներ**․ տես, թե ամեն մեկն ինչ է բացում։
3. **Սպառնալիքներ**․ պատառաքաղ, կապ, գծային հարված։

Մտքում ասա **ամբողջ շարքը**՝ «ես եմ քայլում, նա է քայլում, ես եմ քայլում», և միայն հետո շարժիր խաղաքարը։ Իսկական պարտիայում էլ քայլը հետ վերցնել չի կարելի։

Չլուծված խնդիրների համար մեկ էջ պահիր և դրանք նորից լուծիր երեք օր և մեկ շաբաթ հետո։ Սխալները կրկնելն ավելի շատ բան է սովորեցնում, քան հարյուր նոր հեշտ խնդիրը։`,
    ru: `Решая задачу, не хватайся за первый красивый ход. Просматривай ходы по порядку:

1. **Шахи**: у соперника очень мало ответов.
2. **Взятия**: посмотри, что открывает каждое.
3. **Угрозы**: вилка, связка, линейный удар.

Проговори в уме **всю цепочку**, «я хожу, он ходит, я хожу», и только потом двигай фигуру. В настоящей партии ход тоже нельзя взять назад!

Заведи страницу для нерешённых задач и реши их снова через три дня и через неделю. Повторение ошибок учит больше, чем сотня новых лёгких задач.`,
  }),
  tip("chess", 3, "count-the-squares", "mentalMath", ["Why centre your knight but not your rook?", "Ինչո՞ւ ձին՝ կենտրոն, իսկ նավակը՝ ոչ", "Почему коня в центр, а ладью нет?"], {
    en: `Put a piece on an empty board and count the squares it attacks, first in a corner, then in the centre:

| Piece | Corner | Centre |
|---|---|---|
| Knight | 2 | 8 |
| Bishop | 7 | 13 |
| Queen | 21 | 27 |
| Rook | 14 | 14 |

The knight becomes **four times** stronger in the centre, while the rook does not care at all!

So the opening rule "knights and bishops first" is not a caprice, it is arithmetic. The rook does not need the centre, it needs an **open file**. Check the table yourself on a real board.`,
    hy: `Խաղաքարը դիր դատարկ տախտակի վրա և հաշվիր, թե քանի դաշտի վրա է հարձակվում, սկզբում անկյունում, հետո՝ կենտրոնում․

| Խաղաքար | Անկյուն | Կենտրոն |
|---|---|---|
| Ձի | 2 | 8 |
| Փիղ | 7 | 13 |
| Թագուհի | 21 | 27 |
| Նավակ | 14 | 14 |

Ձին կենտրոնում **չորս անգամ** ուժեղանում է, իսկ նավակի համար տարբերություն չկա։

Ուրեմն սկզբնախաղի «սկզբում ձիերն ու փղերը» կանոնը քմահաճույք չէ, այլ թվաբանություն։ Նավակին կենտրոն պետք չէ, նրան պետք է **բաց ուղղաձիգ**։ Աղյուսակն ինքդ ստուգիր իսկական տախտակի վրա։`,
    ru: `Поставь фигуру на пустую доску и посчитай, сколько полей она атакует, сначала в углу, потом в центре:

| Фигура | Угол | Центр |
|---|---|---|
| Конь | 2 | 8 |
| Слон | 7 | 13 |
| Ферзь | 21 | 27 |
| Ладья | 14 | 14 |

Конь в центре становится **в четыре раза** сильнее, а ладье всё равно!

Значит, правило дебюта «сначала кони и слоны» не каприз, а арифметика. Ладье нужен не центр, а **открытая вертикаль**. Проверь таблицу сам на настоящей доске.`,
  }),

  // ---------- Grade 4 ----------
  tip("chess", 4, "square-by-diagonal", "memory", ["Draw the pawn's square with one diagonal", "Զինվորի քառակուսին գծիր մեկ անկյունագծով", "Построй квадрат пешки одной диагональю"], {
    en: `Can the king catch a passed pawn? Do not count moves one by one. Run your eye along the **diagonal** from the pawn to the last rank.

White pawn on **a5**: a5–b6–c7–**d8**. The corner is d8, so the square is a5–a8–d8–d5.

- Black to move, king on **e5**: it steps to d6, *inside* the square, and catches the pawn.
- King on **f5**: one step brings it only to the e-file, still *outside*. The pawn queens.

Careful: a pawn on its starting square can jump two, so draw the square from the third rank.`,
    hy: `Արքան կհասցնի՞ բռնել անցած զինվորին։ Քայլերը մեկ-մեկ մի հաշվիր։ Աչքդ տար **անկյունագծով**՝ զինվորից մինչև վերջին հորիզոնականը։

Սպիտակ զինվորը **a5**-ում է․ a5–b6–c7–**d8**։ Անկյունը d8-ն է, ուրեմն քառակուսին a5–a8–d8–d5 է։

- Սևերի քայլն է, արքան **e5**-ում է․ քայլում է d6, մտնում քառակուսու *մեջ* և բռնում զինվորին։
- Արքան **f5**-ում է․ մեկ քայլով հասնում է միայն e ուղղաձիգին, դեռ *դրսում* է։ Զինվորը թագուհի է դառնում։

Զգույշ․ սկզբնական դաշտից զինվորը կարող է երկու դաշտ առաջ գնալ, դրա համար քառակուսին գծիր երրորդ հորիզոնականից։`,
    ru: `Догонит ли король проходную пешку? Не считай ходы по одному. Проведи взглядом **диагональ** от пешки до последней горизонтали.

Белая пешка на **a5**: a5–b6–c7–**d8**. Угол на d8, значит квадрат a5–a8–d8–d5.

- Ход чёрных, король на **e5**: он идёт на d6, *внутрь* квадрата, и ловит пешку.
- Король на **f5**: за один ход доходит только до вертикали e, он всё ещё *снаружи*. Пешка станет ферзём.

Осторожно: с начального поля пешка может пойти сразу на два, поэтому строй квадрат от третьей горизонтали.`,
  }),
  tip("chess", 4, "three-turning-points", "study", ["After a game, find three turning points", "Պարտիայից հետո գտիր երեք բեկումնային պահ", "После партии найди три переломных момента"], {
    en: `A lost game is a free lesson, if you read your notation. Do not analyse all forty moves; find **three moments**:

1. Where did I leave the **opening** plan: centre, development, castling?
2. Where did the **balance** change: a lost piece, a missed fork?
3. Where could I have chosen a better **endgame**?

For each write one sentence: "*On move 14 I took the pawn and did not see the pin on the e-file*." Think **without** a computer first.

After five games compare the pages. The mistake that keeps returning is your next training topic.`,
    hy: `Պարտված պարտիան անվճար դաս է, եթե կարդում ես քո գրառումը։ Մի վերլուծիր բոլոր քառասուն քայլը, գտիր **երեք պահ**․

1. Որտե՞ղ շեղվեցի **սկզբնախաղի** պլանից՝ կենտրոն, զարգացում, փոխատեղում։
2. Որտե՞ղ փոխվեց **հավասարակշռությունը**՝ կորցրած խաղաքար, բաց թողած պատառաքաղ։
3. Որտե՞ղ կարող էի ավելի լավ **վերջնախաղ** ընտրել։

Ամեն մեկի համար մեկ նախադասություն գրիր․ «*14-րդ քայլին վերցրի զինվորը և չտեսա կապը e ուղղաձիգի վրա*»։ Սկզբում մտածիր **առանց** համակարգչի, հետո ստուգիր։

Հինգ պարտիայից հետո համեմատիր էջերը։ Նույն սխալը նորից ու նորից կհայտնվի․ դա էլ քո հաջորդ մարզման թեման է։`,
    ru: `Проигранная партия — бесплатный урок, если читать свою запись. Не разбирай все сорок ходов, найди **три момента**:

1. Где я отошёл от плана **дебюта**: центр, развитие, рокировка?
2. Где изменилось **равновесие**: потерянная фигура, пропущенная вилка?
3. Где можно было выбрать лучший **эндшпиль**?

Для каждого напиши одну фразу: «*На 14-м ходу взял пешку и не увидел связку по вертикали e*». Сначала думай **без** компьютера, потом проверяй.

После пяти партий сравни страницы. Одна и та же ошибка будет повторяться: это и есть тема следующей тренировки.`,
  }),
  tip("chess", 4, "when-moving-hurts", "problemSolving", ["Sometimes the right to move is a burden", "Երբեմն քայլելու իրավունքը բեռ է", "Иногда право хода — это обуза"], {
    en: `Usually it is good to be the one to move. Set up this position and be surprised: White **Kd6**, pawn **e6**; Black **Kd8**.

- **White to move**: e7+ Ke8, and now Ke6 is **stalemate**. Any other king move loses the pawn. Draw!
- **Black to move**: Ke8, e7 Kf7, Kd7, and the pawn queens. White wins!

The same pieces, the same squares, only the turn is different. That is why players fight for the **opposition**: the *other* side must move. In pawn endings always ask first: "Whose move is it?"`,
    hy: `Սովորաբար լավ է, երբ քայլը քոնն է։ Դասավորիր այս դիրքը և զարմացիր․ սպիտակներ՝ **Kd6**, զինվոր **e6**, սևեր՝ **Kd8**։

- **Սպիտակների քայլն է**․ e7+ Ke8, և հիմա Ke6-ը **պատ** է։ Արքայի ցանկացած ուրիշ քայլ կորցնում է զինվորը։ Ոչ-ոքի։
- **Սևերի քայլն է**․ Ke8, e7 Kf7, Kd7, և զինվորը թագուհի է դառնում։ Սպիտակները հաղթում են։

Նույն խաղաքարերը, նույն դաշտերը, միայն քայլի հերթն է ուրիշ։ Հիմա պարզ է, թե ինչու են խաղացողները պայքարում **ընդդիմության** համար․ ուզում են, որ *մյուսը* ստիպված լինի քայլել։ Զինվորային վերջնախաղում միշտ նախ հարցրու․ «Ո՞ւմ քայլն է»։`,
    ru: `Обычно хорошо, когда ход твой. Расставь эту позицию и удивись: белые **Kd6**, пешка **e6**; чёрные **Kd8**.

- **Ход белых**: e7+ Ke8, и теперь Ke6 — это **пат**. Любой другой ход короля теряет пешку. Ничья!
- **Ход чёрных**: Ke8, e7 Kf7, Kd7, и пешка проходит в ферзи. Белые выигрывают!

Те же фигуры, те же поля, только очередь хода другая. Теперь понятно, почему игроки борются за **оппозицию**: они хотят, чтобы ходить пришлось *другому*. В пешечном эндшпиле всегда сначала спрашивай: «Чей ход?»`,
  }),
];
