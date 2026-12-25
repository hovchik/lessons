/**
 * Road rules, grade 4: pedestrian and passenger. Sources, checked 24 December 2026:
 * - Armenia, Law HO-166-N on road traffic safety, text in force from 1 January 2027 (arlis.am/hy/acts/235508), art. 25 and 26;
 * - Armenia, Traffic Rules, Government decision N 955-N (arlis.am/hy/acts/212587), points 7, 16, 68, 103, 119, 159–159.3;
 * - Russia, PDD parts 4, 5, 14, 22 (pddmaster.ru/documents/pdd), with the changes due on 1 March 2027.
 */
import { lesson, t, type CourseSeed } from "../../types";
import { ask, roadCourseBase } from "./kit";

const streetParts = lesson(
  "where-to-walk",
  ["The street and your place in it", "Փողոցը և քո տեղը նրա վրա", "Улица и твоё место на ней"],
  {
    en: ["Name the parts of a street", "Choose the right place to walk", "Walk facing the traffic when there is no pavement"],
    hy: ["Անվանել փողոցի մասերը", "Ընտրել քայլելու ճիշտ տեղը", "Մայթի բացակայության դեպքում քայլել մեքենաներին ընդառաջ"],
    ru: ["Называть части улицы", "Выбирать, где идти", "Без тротуара идти навстречу машинам"],
  },
  {
    en: `A street is shared by many people: walkers, drivers, cyclists. The rules give each of them a place, so that nobody is surprised.

## The parts of a street

| Part | Who it is for |
|---|---|
| **Carriageway** | cars, buses, motorcycles |
| **Pavement** | pedestrians |
| **Verge** (a strip beside a country road) | pedestrians when there is no pavement |
| **Cycle path** | bicycles |

A person pushing a bicycle, a pram or a sledge is a **pedestrian** too.

## Which side to walk on

1. Is there a pavement or a footpath? Walk there, away from the kerb.
2. No pavement? Take the verge.
3. No verge either? Walk along the **edge of the carriageway, in single file, facing the cars**. Then you see each car coming, and the driver sees your face, not your back.

A person wheeling a bicycle along the edge goes the other way, **with** the traffic. These rules are the same in Armenia and Russia.

~~~sim
safety level=ask
- Walk along a road without a pavement only with an adult.
- No ball games, scooters or races next to the kerb.
- Take out your earphones and put the phone away: your ears notice a car before your eyes do.
~~~

## Walking as a class

A group of children may be led only along pavements and footpaths, or along the verge if there are none, in **daylight** and with **adults**.

~~~sim
sort
Is this a good place for a pedestrian?
# Yes | No
- The pavement = 1
- The verge of a village road, with Dad = 1
- A footpath in the park = 1
- The middle of the carriageway = 2
- The kerb stone, balancing on it = 2
> Keep a step or two between you and the cars.
~~~

## Practice

1. Draw your way to school. Colour the pavements green and the places without a pavement red.
2. Show the red places to an adult and choose together the safest way past them.`,
    hy: `Փողոցը շատերինն է՝ հետիոտների, վարորդների, հեծանվորդների։ Կանոնները յուրաքանչյուրին իր տեղն են տալիս, որպեսզի ոչ ոք անակնկալի չգա։

## Փողոցի մասերը

| Մաս | Ում համար է |
|---|---|
| **Երթևեկելի մաս** | մեքենաներ, ավտոբուսներ, մոտոցիկլներ |
| **Մայթ** | հետիոտներ |
| **Կողնակ** (գոտի ճանապարհի եզրին) | հետիոտներ, երբ մայթ չկա |
| **Հեծանվային արահետ** | հեծանիվներ |

Ով հեծանիվը ձեռքով տանում է, մանկասայլակ կամ սահնակ է հրում, նույնպես **հետիոտն** է։

## Որտեղով քայլել

1. Մայթ կամ հետիոտնային արահետ կա՞։ Քայլի՛ր այնտեղով՝ եզրաքարից հեռու։
2. Մայթ չկա՞։ Գնա՛ կողնակով։
3. Կողնակ էլ չկա՞։ Քայլի՛ր **երթևեկելի մասի եզրով, մեկ շարքով, մեքենաներին ընդառաջ**։ Այդպես դու տեսնում ես մոտեցող մեքենան, իսկ վարորդը տեսնում է քո դեմքը, ոչ թե մեջքը։

Իսկ ով եզրով հեծանիվ է տանում, գնում է հակառակը՝ մեքենաների հետ **նույն ուղղությամբ**։ Այս կանոնները նույնն են Հայաստանում և Ռուսաստանում։

~~~sim
safety level=ask
- Մայթ չունեցող ճանապարհով քայլի՛ր միայն մեծահասակի հետ։
- Եզրաքարի մոտ ո՛չ գնդակ, ո՛չ սկուտեր, ո՛չ մրցավազք։
- Հանի՛ր ականջակալներն ու պահի՛ր հեռախոսը․ ականջը մեքենան ավելի շուտ է նկատում, քան աչքը։
~~~

## Երբ քայլում է ամբողջ դասարանը

Երեխաների խմբին կարելի է տանել միայն մայթերով ու հետիոտնային արահետներով, իսկ դրանց բացակայության դեպքում՝ կողնակով, **օրվա լուսավոր ժամերին** և **մեծահասակների** հետ։

~~~sim
sort
Սա հետիոտնի համար հարմար տե՞ղ է։
# Այո | Ոչ
- Մայթը = 1
- Գյուղի ճանապարհի կողնակը՝ հայրիկի հետ = 1
- Այգու արահետը = 1
- Երթևեկելի մասի մեջտեղը = 2
- Եզրաքարը, որի վրա հավասարակշռություն ես պահում = 2
> Քո և մեքենաների միջև միշտ մեկ-երկու քայլ թող։
~~~

## Առաջադրանքներ

1. Նկարի՛ր դպրոց տանող ճանապարհդ։ Մայթերը ներկի՛ր կանաչ, իսկ մայթ չունեցող տեղերը՝ կարմիր։
2. Կարմիր տեղերը ցո՛ւյց տուր մեծահասակին և միասին ընտրե՛ք ամենաապահով ճանապարհը։`,
    ru: `Улица общая: по ней идут пешеходы, едут водители и велосипедисты. Правила дают каждому своё место, чтобы никто никого не застал врасплох.

## Из чего состоит улица

| Часть | Для кого |
|---|---|
| **Проезжая часть** | машины, автобусы, мотоциклы |
| **Тротуар** | пешеходы |
| **Обочина** (полоса вдоль дороги) | пешеходы, если нет тротуара |
| **Велодорожка** | велосипеды |

Тот, кто ведёт велосипед руками, катит коляску или везёт санки, тоже **пешеход**.

## Где идти

1. Есть тротуар или пешеходная дорожка? Иди там, подальше от бордюра.
2. Тротуара нет? Иди по обочине.
3. Нет и обочины? Иди **по краю проезжей части, друг за другом, навстречу машинам**. Так ты видишь каждую машину, а водитель видит твоё лицо, а не спину.

Тот, кто ведёт по краю велосипед, идёт наоборот, **по ходу** движения. Эти правила одинаковы в Армении и в России.

~~~sim
safety level=ask
- По дороге без тротуара ходи только со взрослым.
- Возле бордюра никаких мячей, самокатов и гонок.
- Вынь наушники и убери телефон: уши замечают машину раньше глаз.
~~~

## Когда идёт весь класс

Группу детей можно вести только по тротуарам и пешеходным дорожкам, а если их нет, по обочине, в **светлое время** и вместе со **взрослыми**.

~~~sim
sort
Это подходящее место для пешехода?
# Да | Нет
- Тротуар = 1
- Обочина сельской дороги, вместе с папой = 1
- Дорожка в парке = 1
- Середина проезжей части = 2
- Бордюр, на котором ты балансируешь = 2
> Оставляй между собой и машинами шаг или два.
~~~

## Задания

1. Нарисуй свою дорогу в школу. Тротуары раскрась зелёным, а места без тротуара красным.
2. Покажи красные места взрослому и вместе выберите самый безопасный путь.`,
  },
  [
    ask(["There is no pavement and no verge. How should a pedestrian walk along the road?", "Չկա ո՛չ մայթ, ո՛չ կողնակ։ Ինչպե՞ս պետք է հետիոտնը քայլի ճանապարհով։", "Нет ни тротуара, ни обочины. Как пешеходу идти вдоль дороги?"], [["In the same direction as the cars", "Մեքենաների հետ նույն ուղղությամբ", "В ту же сторону, что и машины"], ["Facing the oncoming cars", "Մեքենաներին ընդառաջ", "Навстречу машинам"], ["Down the middle", "Մեջտեղով", "Посередине"]], 1, ["Facing the traffic you see every car in time, and the driver sees you.", "Ընդառաջ քայլելիս ժամանակին տեսնում ես յուրաքանչյուր մեքենա, իսկ վարորդը տեսնում է քեզ։", "Идя навстречу, ты вовремя видишь каждую машину, а водитель видит тебя."]),
    ask(["Who is a pedestrian?", "Ո՞վ է հետիոտն։", "Кто является пешеходом?"], [["A person wheeling a bicycle by hand", "Հեծանիվը ձեռքով տանող մարդը", "Человек, который ведёт велосипед руками"], ["A person riding a bicycle", "Հեծանիվ վարող մարդը", "Человек, который едет на велосипеде"], ["A passenger on a bus", "Ավտոբուսի ուղևորը", "Пассажир автобуса"]], 0, ["Off the bicycle, you follow the rules for pedestrians.", "Հեծանիվից իջնելով՝ դու հետևում ես հետիոտների կանոններին։", "Сойдя с велосипеда, ты соблюдаешь правила для пешеходов."]),
    ask(["When may a group of children walk along the verge?", "Ե՞րբ կարելի է երեխաների խմբին տանել կողնակով։", "Когда группу детей можно вести по обочине?"], [["At any time, if the children hurry", "Ցանկացած ժամի, եթե երեխաները շտապում են", "В любое время, если дети торопятся"], ["Only in the evening", "Միայն երեկոյան", "Только вечером"], ["In daylight, with adults, if there is no pavement", "Լույսի ժամերին, մեծահասակների հետ, եթե մայթ չկա", "Днём, со взрослыми, если нет тротуара"]], 2, ["All three conditions matter: daylight, adults and no better path.", "Կարևոր է երեք պայմանն էլ՝ ցերեկ, մեծահասակներ և ավելի լավ ճանապարհի բացակայություն։", "Важны все три условия: светло, есть взрослые и нет пути лучше."]),
    ask(["What is the carriageway for?", "Ինչի՞ համար է երթևեկելի մասը։", "Для чего нужна проезжая часть?"], [["For vehicles to move", "Տրանսպորտային միջոցների երթևեկության", "Для движения транспорта"], ["For ball games", "Գնդակով խաղալու", "Для игр с мячом"], ["For waiting for the bus", "Ավտոբուսին սպասելու", "Для ожидания автобуса"]], 0, ["Pedestrians step on it only to cross.", "Հետիոտնն այնտեղ դուրս է գալիս միայն փողոցն անցնելու համար։", "Пешеход выходит на неё только чтобы перейти."]),
  ],
  30,
);

const lights = lesson(
  "traffic-lights",
  ["What the traffic light tells you", "Ինչ է ասում լուսացույցը", "Что говорит светофор"],
  {
    en: ["Read the pedestrian and the car signals", "Know what to do if the light changes while you cross", "Obey a police officer directing traffic"],
    hy: ["Կարդալ հետիոտնի և մեքենաների ազդանշանները", "Իմանալ՝ ինչ անել, եթե լույսը փոխվում է անցնելիս", "Ենթարկվել կարգավորողին"],
    ru: ["Читать сигналы для пешеходов и машин", "Знать, что делать, если сигнал сменился во время перехода", "Слушаться регулировщика"],
  },
  {
    en: `A traffic light divides time: now the cars, now you. But it cannot stop a car by itself. Only a driver can. So a green light means "you may go", and your eyes say "it is safe to go".

## The signals

| Signal | What you do |
|---|---|
| 🔴 Red person | Stand on the pavement, a step back from the kerb |
| 🟢 Green person | Look at the cars, make sure they have stopped, then go |
| 🟢 Flashing green | Time is running out: do not start, wait for the next green |
| 🟡 Yellow (car light) | Also forbids going |

If there is no special light for pedestrians, follow the light for cars that move in **your** direction.

## If the light changed while you were crossing

Do not run back. If there is a safety island, stop on it. If not, stop on the line between the two streams of cars, and go on only when it is safe. Better still: start at the beginning of the green, not at its end.

~~~sim
safety level=care
- On green, still look left, right and left again: a turning car may not have seen you.
- Never walk on red, even if the street is empty or others are crossing.
- An ambulance with a siren is coming? Wait on the pavement, whatever the light shows.
~~~

## The person in charge

Sometimes a police officer stands at the junction. Their signals are **above** the light: if the light is green but the officer's arm is raised, everybody waits. And if the light flashes yellow or does not work, the crossing counts as one without a light, so you check for yourself that it is safe.

~~~sim
sort
Go or wait?
# Go, after looking | Wait
- Green has just come on = 1
- Red, and no car in sight = 2
- Green is flashing = 2
- The officer has an arm raised = 2
- Green, and all cars have stopped = 1
> Two checks every time: the signal and the cars.
~~~

## Practice

1. At a crossing near your home, count with an adult how many seconds the green lasts.
2. Is it enough to cross calmly? Measure your steps.`,
    hy: `Լուսացույցը ժամանակն է բաժանում․ հիմա մեքենաներն են, հիմա՝ դու։ Բայց ինքնուրույն մեքենա կանգնեցնել չի կարող, դա անում է միայն վարորդը։ Ուրեմն կանաչ լույսն ասում է՝ «կարելի է», իսկ աչքերդ պիտի ասեն՝ «ապահով է»։

## Ազդանշանները

| Ազդանշան | Ինչ ես անում |
|---|---|
| 🔴 Կարմիր մարդուկ | Կանգնի՛ր մայթին, եզրաքարից մեկ քայլ հետ |
| 🟢 Կանաչ մարդուկ | Նայի՛ր մեքենաներին, համոզվի՛ր, որ կանգնել են, հետո գնա |
| 🟢 Թարթող կանաչ | Ժամանակը վերջանում է․ մի՛ սկսիր, սպասի՛ր հաջորդին |
| 🟡 Դեղին (մեքենաների լույս) | Նույնպես արգելում է |

Եթե հետիոտնի առանձին լուսացույց չկա, նայի՛ր այն մեքենաների լուսացույցին, որոնք շարժվում են **քո** ուղղությամբ։

## Եթե լույսը փոխվեց, երբ անցնում էիր

Հետ մի՛ վազիր։ Եթե անվտանգության կղզյակ կա, կանգնի՛ր նրա վրա։ Եթե չկա, կանգնի՛ր այն գծի վրա, որը բաժանում է մեքենաների երկու հոսքերը, և շարունակի՛ր միայն այն ժամանակ, երբ ապահով է։ Իսկ ամենից լավը՝ սկսի՛ր կանաչի սկզբում, ոչ թե վերջում։

~~~sim
safety level=care
- Կանաչի տակ էլ նայի՛ր ձախ, աջ և նորից ձախ․ շրջվող մեքենան կարող է քեզ չնկատել։
- Կարմիրով երբեք մի՛ անցիր, նույնիսկ եթե փողոցը դատարկ է կամ ուրիշներն անցնում են։
- Շտապօգնությո՞ւն է գալիս ազդանշանով։ Սպասի՛ր մայթին, ինչ լույս էլ վառվի։
~~~

## Ո՞վ է գլխավորը

Երբեմն խաչմերուկում ոստիկան է կանգնած՝ կարգավորողը։ Նրա ազդանշաններն ավելի **կարևոր** են, քան լուսացույցը․ եթե լույսը կանաչ է, բայց նա ձեռքը բարձրացրել է, սպասում են բոլորը։ Իսկ եթե լուսացույցը դեղին է թարթում կամ չի աշխատում, անցումը համարվում է չկարգավորվող, և դու ինքդ ես համոզվում, որ ապահով է։

~~~sim
sort
Գնա՞լ, թե՞ սպասել։
# Գնալ՝ նայելուց հետո | Սպասել
- Կանաչը նոր է վառվել = 1
- Կարմիր է, բայց մեքենա չկա = 2
- Կանաչը թարթում է = 2
- Կարգավորողի ձեռքը վեր է = 2
- Կանաչ է, և բոլոր մեքենաները կանգնել են = 1
> Ամեն անգամ երկու ստուգում՝ ազդանշանը և մեքենաները։
~~~

## Առաջադրանքներ

1. Տանդ մոտի անցման մոտ մեծահասակի հետ հաշվի՛ր, թե քանի վայրկյան է վառվում կանաչը։
2. Բավակա՞ն է հանգիստ անցնելու համար։ Չափի՛ր քայլերովդ։`,
    ru: `Светофор делит время: сейчас машины, сейчас ты. Но сам он машину не остановит, это может сделать только водитель. Поэтому зелёный говорит «можно», а твои глаза должны сказать «безопасно».

## Сигналы

| Сигнал | Что делать |
|---|---|
| 🔴 Красный человечек | Стой на тротуаре, на шаг от бордюра |
| 🟢 Зелёный человечек | Посмотри на машины, убедись, что они стоят, и иди |
| 🟢 Мигающий зелёный | Время кончается: не начинай, жди следующего |
| 🟡 Жёлтый (для машин) | Тоже запрещает идти |

Если отдельного светофора для пешеходов нет, смотри на светофор для машин, которые едут в **твоём** направлении.

## Если сигнал сменился, пока ты шёл

Не беги назад. Есть островок безопасности? Остановись на нём. Нет? Остановись на линии между двумя потоками машин и продолжай, только когда это безопасно. А лучше всего начинать в начале зелёного, а не в конце.

~~~sim
safety level=care
- И на зелёный посмотри налево, направо и снова налево: поворачивающая машина могла тебя не заметить.
- На красный не ходи никогда, даже если улица пустая или идут другие.
- Едет скорая с сиреной? Жди на тротуаре, какой бы сигнал ни горел.
~~~

## Кто главный

Иногда на перекрёстке стоит регулировщик. Его сигналы **важнее** светофора: если горит зелёный, но рука у него поднята, ждут все. А если светофор мигает жёлтым или не работает, переход считается нерегулируемым, и ты сам убеждаешься, что идти безопасно.

~~~sim
sort
Идти или ждать?
# Идти, посмотрев | Ждать
- Зелёный только что загорелся = 1
- Красный, но машин не видно = 2
- Зелёный мигает = 2
- Регулировщик поднял руку = 2
- Зелёный, и все машины стоят = 1
> Каждый раз две проверки: сигнал и машины.
~~~

## Задания

1. У перехода рядом с домом посчитай со взрослым, сколько секунд горит зелёный.
2. Хватает ли этого, чтобы перейти спокойно? Измерь шагами.`,
  },
  [
    ask(["The green light for pedestrians has just come on. What do you do first?", "Հետիոտնի կանաչը նոր է վառվել։ Ի՞նչ ես անում առաջինը։", "Пешеходам только что загорелся зелёный. Что сделать сначала?"], [["Run across at once", "Անմիջապես վազում եմ", "Сразу побежать"], ["Check your phone", "Նայում եմ հեռախոսին", "Посмотреть в телефон"], ["Make sure the cars have stopped", "Համոզվում եմ, որ մեքենաները կանգնել են", "Убедиться, что машины остановились"]], 2, ["Green allows you to go, but only drivers stop cars.", "Կանաչը թույլ է տալիս գնալ, բայց մեքենաները կանգնեցնում են վարորդները։", "Зелёный разрешает идти, но останавливают машины только водители."]),
    ask(["The light turned red while you were in the middle of a wide road without a safety island. What is right?", "Լույսը կարմիր դարձավ, երբ դու լայն ճանապարհի մեջտեղում էիր, իսկ կղզյակ չկա։ Ի՞նչն է ճիշտ։", "Красный загорелся, когда ты был на середине широкой дороги без островка. Что правильно?"], [["Run back", "Հետ վազել", "Бежать назад"], ["Stop on the line dividing the two streams and wait", "Կանգնել երկու հոսքերը բաժանող գծի վրա և սպասել", "Остановиться на линии между потоками и ждать"], ["Sit down on the road", "Նստել ճանապարհին", "Сесть на дорогу"]], 1, ["Drivers expect you to stand still there; a sudden run is dangerous.", "Վարորդներն այնտեղ սպասում են, որ դու անշարժ կլինես․ հանկարծակի վազքը վտանգավոր է։", "Водители ждут, что ты стоишь спокойно; внезапный бег опасен."]),
    ask(["The light is green, but a police officer directing traffic has raised an arm. Who may go?", "Լույսը կանաչ է, բայց կարգավորողը ձեռքը բարձրացրել է։ Ո՞վ կարող է գնալ։", "Горит зелёный, но регулировщик поднял руку. Кому можно идти?"], [["Nobody, everyone waits", "Ոչ ոք, բոլորը սպասում են", "Никому, все ждут"], ["Only pedestrians", "Միայն հետիոտները", "Только пешеходам"], ["Only cars", "Միայն մեքենաները", "Только машинам"]], 0, ["The officer's signals come before the traffic light.", "Կարգավորողի ազդանշանն ավելի կարևոր է, քան լուսացույցը։", "Сигналы регулировщика важнее светофора."]),
    ask(["You reach the crossing and the green is already flashing. What is the wise choice?", "Հասար անցմանը, իսկ կանաչն արդեն թարթում է։ Ո՞րն է խելացի որոշումը։", "Ты подошёл к переходу, а зелёный уже мигает. Что разумнее?"], [["Run as fast as you can", "Վազել ամբողջ ուժով", "Бежать изо всех сил"], ["Cross slowly", "Դանդաղ անցնել", "Перейти медленно"], ["Walk between the cars", "Անցնել մեքենաների միջով", "Пройти между машинами"], ["Wait for the next green", "Սպասել հաջորդ կանաչին", "Дождаться следующего зелёного"]], 3, ["Flashing green says that a red signal is coming soon.", "Թարթող կանաչն ասում է, որ շուտով արգելող լույս է վառվելու։", "Мигающий зелёный говорит, что скоро включится запрещающий сигнал."]),
  ],
  30,
);

const crossing = lesson(
  "crossing-safely",
  ["Crossing where there is no light", "Անցնել այնտեղ, որտեղ լուսացույց չկա", "Переходим там, где нет светофора"],
  {
    en: ["Find the right place to cross", "Judge the speed and distance of a car", "Cross by the stop, look, listen, go plan"],
    hy: ["Գտնել անցնելու ճիշտ տեղը", "Գնահատել մեքենայի արագությունն ու հեռավորությունը", "Անցնել «կանգնի՛ր, նայի՛ր, լսի՛ր, գնա՛» քայլերով"],
    ru: ["Находить правильное место перехода", "Оценивать скорость и расстояние до машины", "Переходить по плану «стой, смотри, слушай, иди»"],
  },
  {
    en: `White stripes on the road, a "zebra", and a blue sign with a walking person mark a **pedestrian crossing**. Here a driver must not get in your way. But the rules ask something of you as well: step out only after you have judged the car's **speed** and **distance** and are sure that it is safe.

## Where to cross

1. At a pedestrian crossing, an underpass or a bridge.
2. None in sight? At a junction, continuing the line of the pavements.
3. No crossing and no junction in sight? Straight across, at a **right angle**, where the road is clearly visible both ways and has no dividing strip or barrier. At your age do this only with an adult.

## How to cross

1. **Stop** a step before the kerb.
2. **Look** left, right, left again. In Armenia and Russia cars keep to the right, so the nearest ones come from your left.
3. **Listen** for a motor or a siren.
4. **Show yourself**: look at the driver and wait until the car has really stopped.
5. **Go** calmly, straight, and keep looking.

On a road with several lanes check **every** lane: one car has stopped for you, but another may be passing beside it.

~~~sim
safety level=care
- Do not run, do not play and do not look at a phone on a crossing.
- Do not cross at a slant: the way becomes longer.
- Walk your bicycle or scooter across. Riding over a pedestrian crossing is forbidden.
~~~

~~~sim
sort
Ready to go, or not yet?
# Go | Not yet
- The car has stopped and the driver is looking at you = 1
- The car is slowing down = 2
- Both sides are empty and quiet = 1
- One lane has stopped, the second is hidden = 2
- A truck is far away, but coming fast = 2
> "Slowing down" is not yet "stopped".
~~~

## Practice

With an adult, stand near a road and count aloud from the moment you notice a car until it passes. Do it with five cars. Which was the fastest? Did it seem so at first?`,
    hy: `Ճանապարհի սպիտակ շերտերը՝ «զեբրը», և քայլող մարդով կապույտ նշանը ցույց են տալիս **հետիոտնային անցումը**։ Այստեղ վարորդը չպետք է քեզ խանգարի։ Բայց կանոնը քեզնից էլ է պահանջում․ դո՛ւրս արի միայն այն ժամանակ, երբ գնահատել ես մեքենայի **արագությունն** ու **հեռավորությունը** և համոզված ես, որ ապահով է։

## Որտեղ անցնել

1. Հետիոտնային անցումով, գետնանցումով կամ կամրջակով։
2. Մոտակայքում չկա՞։ Խաչմերուկում՝ մայթերի շարունակությամբ։
3. Ո՛չ անցում, ո՛չ խաչմերուկ չի երևո՞ւմ։ Ուղիղ, **ուղղահայաց** եզրին, այնտեղ, որտեղ ճանապարհը երկու կողմից լավ է երևում և չունի բաժանարար գոտի կամ պատնեշ։ Քո տարիքում՝ միայն մեծահասակի հետ։

## Ինչպես անցնել

1. **Կանգնի՛ր** եզրաքարից մեկ քայլ հետ։
2. **Նայի՛ր** ձախ, աջ և նորից ձախ։ Հայաստանում և Ռուսաստանում մեքենաները գնում են աջ կողմով, ուստի ամենամոտերը գալիս են քո ձախից։
3. **Լսի՛ր**՝ շարժիչի ձայն կամ ազդանշան չկա՞։
4. **Երևա՛**․ նայի՛ր վարորդին և սպասի՛ր, մինչև մեքենան իսկապես կանգնի։
5. **Գնա՛** հանգիստ, ուղիղ և շարունակի՛ր նայել։

Եթե գոտիները մի քանիսն են, ստուգի՛ր **ամեն մեկը**․ մի մեքենան կանգնել է քեզ համար, բայց նրա կողքով կարող է մյուսն անցնել։

~~~sim
safety level=care
- Անցման վրա մի՛ վազիր, մի՛ խաղա և հեռախոսին մի՛ նայիր։
- Մի՛ անցիր թեք․ ճանապարհն ավելի է երկարում։
- Հեծանիվն ու սկուտերը տար ձեռքով։ Հետիոտնային անցումով վարելն արգելված է։
~~~

~~~sim
sort
Կարելի՞ է գնալ, թե՞ դեռ ոչ։
# Գնալ | Դեռ ոչ
- Մեքենան կանգնել է, վարորդը նայում է քեզ = 1
- Մեքենան դանդաղում է = 2
- Երկու կողմն էլ դատարկ է ու լուռ = 1
- Մի գոտին կանգնել է, մյուսը չի երևում = 2
- Բեռնատարը հեռու է, բայց արագ է գալիս = 2
> «Դանդաղում է» դեռ չի նշանակում «կանգնել է»։
~~~

## Առաջադրանք

Մեծահասակի հետ կանգնի՛ր ճանապարհի մոտ և բարձրաձայն հաշվի՛ր՝ մեքենան նկատելու պահից մինչև նրա անցնելը։ Արա դա հինգ մեքենայով։ Ո՞րն էր ամենաարագը։ Սկզբում այդպե՞ս էր թվում։`,
    ru: `Белые полосы на дороге, «зебра», и синий знак с идущим человеком обозначают **пешеходный переход**. Здесь водитель обязан тебя пропустить. Но правила требуют кое-чего и от тебя: выходи, только когда оценил **скорость** машины и **расстояние** до неё и уверен, что это безопасно.

## Где переходить

1. По пешеходному переходу, подземному или надземному.
2. Рядом нет перехода? На перекрёстке, продолжая линию тротуаров.
3. Не видно ни перехода, ни перекрёстка? Прямо, под **прямым углом**, там, где дорога хорошо видна в обе стороны и нет разделительной полосы или ограждения. В твоём возрасте только со взрослым.

## Как переходить

1. **Стой** за шаг до бордюра.
2. **Смотри** налево, направо и снова налево. В Армении и в России машины едут справа, поэтому ближайшие приближаются слева от тебя.
3. **Слушай**, нет ли мотора или сирены.
4. **Покажись**: посмотри на водителя и дождись, пока машина действительно остановится.
5. **Иди** спокойно, прямо и продолжай смотреть.

Если полос несколько, проверь **каждую**: одна машина тебя пропускает, а рядом может проехать другая.

~~~sim
safety level=care
- На переходе не беги, не играй и не смотри в телефон.
- Не иди наискосок: путь станет длиннее.
- Велосипед и самокат веди руками. Ехать по пешеходному переходу запрещено.
~~~

~~~sim
sort
Можно идти или ещё нет?
# Идти | Ещё нет
- Машина остановилась, водитель смотрит на тебя = 1
- Машина притормаживает = 2
- С обеих сторон пусто и тихо = 1
- Одна полоса стоит, вторую не видно = 2
- Грузовик далеко, но едет быстро = 2
> «Притормаживает» ещё не значит «остановилась».
~~~

## Задание

Встань со взрослым недалеко от дороги и считай вслух с момента, когда заметил машину, до того, как она проедет. Повтори с пятью машинами. Какая была самой быстрой? Казалось ли так сразу?`,
  },
  [
    ask(["In Armenia and Russia, from which side do the nearest cars come when you step off the kerb?", "Հայաստանում և Ռուսաստանում ո՞ր կողմից են գալիս ամենամոտ մեքենաները, երբ դուրս ես գալիս մայթից։", "В Армении и России с какой стороны приближаются ближайшие машины, когда сходишь с тротуара?"], [["From the left", "Ձախից", "Слева"], ["From the right", "Աջից", "Справа"], ["From behind", "Հետևից", "Сзади"]], 0, ["Traffic keeps to the right, so the near lane comes from your left.", "Երթևեկությունն աջակողմյան է, ուստի մոտ գոտու մեքենաները ձախից են գալիս։", "Движение правостороннее, поэтому по ближней полосе едут слева."]),
    ask(["One car has stopped to let you cross a road with two lanes in the same direction. What next?", "Երկու գոտի ունեցող ճանապարհին մի մեքենա կանգնել է, որ անցնես։ Ի՞նչ ես անում հետո։", "На дороге с двумя полосами в одну сторону одна машина тебя пропускает. Что дальше?"], [["Run across before it starts again", "Վազում եմ, քանի դեռ չի շարժվել", "Бежать, пока она не тронулась"], ["Wait until the driver gets out", "Սպասում եմ, որ վարորդն իջնի", "Ждать, пока водитель выйдет"], ["Check that nobody is coming in the second lane", "Ստուգում եմ, որ երկրորդ գոտիով ոչ ոք չգա", "Проверить, что по второй полосе никто не едет"]], 2, ["A stopped car can hide another one beside it.", "Կանգնած մեքենան կարող է ծածկել կողքովը եկողին։", "Стоящая машина может закрывать ту, что едет рядом."]),
    ask(["How do you take your bicycle over a pedestrian crossing?", "Ինչպե՞ս ես հեծանիվն անցկացնում հետիոտնային անցումով։", "Как перебраться с велосипедом по пешеходному переходу?"], [["Ride fast", "Արագ վարելով", "Быстро проехать"], ["Get off and walk it across", "Իջնելով և ձեռքով տանելով", "Сойти и провести его руками"], ["Ride with one hand raised", "Վարելով՝ մի ձեռքը վեր", "Ехать, подняв руку"]], 1, ["A rider comes too quickly for drivers to notice; the rules forbid riding there.", "Հեծանվորդը շատ արագ է հայտնվում վարորդի առջև․ կանոններն արգելում են վարել այնտեղ։", "Велосипедист появляется слишком быстро; ехать там запрещено правилами."]),
    ask(["No crossing and no junction in sight. Where is it allowed to cross?", "Ո՛չ անցում, ո՛չ խաչմերուկ չի երևում։ Որտե՞ղ է թույլատրվում անցնել։", "Не видно ни перехода, ни перекрёстка. Где разрешается перейти?"], [["On a bend", "Շրջադարձի վրա", "На повороте"], ["Between parked cars", "Կանգնած մեքենաների արանքով", "Между стоящими машинами"], ["Anywhere, at a slant", "Ցանկացած տեղ՝ թեք", "Где угодно, наискосок"], ["Where the road is clear to see both ways, at a right angle", "Որտեղ ճանապարհը երկու կողմից լավ է երևում՝ ուղղահայաց", "Где дорога хорошо видна в обе стороны, под прямым углом"]], 3, ["You must see and be seen, and take the shortest way.", "Պետք է տեսնես, երևաս և անցնես ամենակարճ ճանապարհով։", "Нужно видеть, быть видимым и идти кратчайшим путём."]),
  ],
  30,
);

const hiddenCars = lesson(
  "hidden-dangers",
  ["Cars you cannot see", "Մեքենաներ, որոնք չես տեսնում", "Машины, которых не видно"],
  {
    en: ["Explain why a car cannot stop at once", "Spot places that hide a car", "Get off a bus and cross safely"],
    hy: ["Բացատրել, թե ինչու մեքենան միանգամից չի կանգնում", "Նկատել տեղեր, որոնք մեքենա են թաքցնում", "Ավտոբուսից իջնել և անվտանգ անցնել"],
    ru: ["Объяснять, почему машина не останавливается сразу", "Замечать места, где прячется машина", "Безопасно переходить после выхода из автобуса"],
  },
  {
    en: `A car needs room to stop. First the driver has to notice you and move a foot to the brake; this takes about a second. Then the brakes work. At 60 km/h on a dry road the whole way is roughly **35–40 metres**, as long as three buses in a row. On a wet or icy road it is much longer.

So a person who jumps out close to a car cannot be saved even by the best driver. What saves you is being seen **early**.

## Places that hide things

- a parked car or van;
- a bus at the stop;
- bushes, a fence, a kiosk, a pile of snow;
- a bend or the top of a hill.

The rule is simple: you may come out from behind something that blocks the view only when you are sure that no car is coming.

## After the bus

1. Get off and step away from the edge.
2. Do not go around the bus, neither in front nor behind.
3. Walk to the pedestrian crossing, or wait until the bus has left and the road is open to your eyes.

~~~sim
safety level=care
- The ball has rolled onto the road? Stop. Call an adult. A ball can be bought again.
- Someone is calling you from the other side? Stop first, then look for the crossing.
- Do not play between parked cars or behind a car whose lights are on.
~~~

~~~sim
sort
Does it hide a car from you?
# Hides | Does not hide
- A van parked by the crossing = 1
- A bus standing at the stop = 1
- A tall snowdrift = 1
- A low flower bed = 2
- An empty straight road = 2
> If you cannot see the driver, the driver cannot see you.
~~~

## Practice

1. Measure 40 metres in the school yard with your steps. This is what a driver needs to stop from 60 km/h.
2. On the way home find two places that hide cars, and tell a friend about them.`,
    hy: `Մեքենային կանգնելու համար տեղ է պետք։ Սկզբում վարորդը պիտի նկատի քեզ և ոտքը տանի արգելակին․ սա մոտ մեկ վայրկյան է։ Հետո գործում են արգելակները։ Չոր ճանապարհին 60 կմ/ժ արագության դեպքում ամբողջ ճանապարհը մոտավորապես **35–40 մետր** է, ասես երեք ավտոբուս՝ իրար հետևից շարված։ Թաց կամ սառցակալած ճանապարհին շատ ավելի երկար է։

Ուրեմն նրան, ով դուրս է թռչում մեքենայի քթի տակ, ամենալավ վարորդն էլ չի կարող փրկել։ Քեզ փրկում է այն, որ քեզ **շուտ** են տեսնում։

## Ինչն է թաքցնում մեքենան

- կայանված մեքենան կամ ֆուրգոնը,
- կանգառում կանգնած ավտոբուսը,
- թփերը, ցանկապատը, կրպակը, ձյան կույտը,
- շրջադարձը կամ վերելքի գագաթը։

Կանոնը պարզ է․ տեսադաշտը փակող բանի հետևից կարող ես դուրս գալ միայն այն ժամանակ, երբ համոզված ես, որ մեքենա չի գալիս։

## Ավտոբուսից հետո

1. Իջի՛ր և հեռացի՛ր եզրից։
2. Մի՛ շրջանցիր ավտոբուսը՝ ո՛չ առջևից, ո՛չ հետևից։
3. Գնա՛ դեպի հետիոտնային անցում կամ սպասի՛ր, մինչև ավտոբուսը հեռանա, և ճանապարհը բացվի աչքիդ առաջ։

~~~sim
safety level=care
- Գնդակը գլորվե՞ց ճանապարհ։ Կանգնի՛ր։ Կանչի՛ր մեծահասակի։ Գնդակ կարելի է նորից գնել։
- Մյուս կողմից քեզ կանչո՞ւմ են։ Նախ կանգնի՛ր, հետո փնտրի՛ր անցումը։
- Մի՛ խաղա կայանված մեքենաների արանքում և լույսերը վառ մեքենայի հետևում։
~~~

~~~sim
sort
Սա քեզնից մեքենա թաքցնո՞ւմ է։
# Թաքցնում է | Չի թաքցնում
- Անցման մոտ կայանված ֆուրգոնը = 1
- Կանգառում կանգնած ավտոբուսը = 1
- Բարձր ձնակույտը = 1
- Ցածր ծաղկանոցը = 2
- Դատարկ ուղիղ ճանապարհը = 2
> Եթե դու վարորդին չես տեսնում, նա էլ քեզ չի տեսնում։
~~~

## Առաջադրանքներ

1. Դպրոցի բակում քայլերով չափի՛ր 40 մետր։ Այսքան տեղ է պետք վարորդին, որ 60 կմ/ժ-ից կանգնի։
2. Տունդարձի ճանապարհին գտի՛ր երկու տեղ, որ մեքենա են թաքցնում, և պատմի՛ր ընկերոջդ։`,
    ru: `Машине нужно место, чтобы остановиться. Сначала водитель должен заметить тебя и перенести ногу на тормоз, это около секунды. Потом работают тормоза. На сухой дороге при 60 км/ч весь путь примерно **35–40 метров**, как три автобуса подряд. На мокрой или обледенелой дороге намного больше.

Значит, того, кто выскочил прямо перед машиной, не спасёт и лучший водитель. Тебя спасает то, что тебя видят **заранее**.

## Что прячет машину

- припаркованная легковушка или фургон;
- автобус на остановке;
- кусты, забор, киоск, сугроб;
- поворот или вершина подъёма.

Правило простое: из-за того, что закрывает обзор, можно выходить, только когда уверен, что машин нет.

## После автобуса

1. Выйди и отойди от края.
2. Не обходи автобус ни спереди, ни сзади.
3. Иди к пешеходному переходу или подожди, пока автобус уедет и дорога откроется.

~~~sim
safety level=care
- Мяч выкатился на дорогу? Стой. Позови взрослого. Мяч можно купить новый.
- Тебя зовут с другой стороны? Сначала остановись, потом ищи переход.
- Не играй между стоящими машинами и позади машины с включёнными огнями.
~~~

~~~sim
sort
Это прячет от тебя машину?
# Прячет | Не прячет
- Фургон, стоящий у перехода = 1
- Автобус на остановке = 1
- Высокий сугроб = 1
- Низкая клумба = 2
- Пустая прямая дорога = 2
> Если ты не видишь водителя, он не видит тебя.
~~~

## Задания

1. Отмерь шагами 40 метров в школьном дворе. Столько нужно водителю, чтобы остановиться с 60 км/ч.
2. По дороге домой найди два места, где прячутся машины, и расскажи о них другу.`,
  },
  [
    ask(["Why can a car not stop at once?", "Ինչո՞ւ մեքենան չի կարող միանգամից կանգնել։", "Почему машина не может остановиться сразу?"], [["Because drivers do not want to", "Որովհետև վարորդները չեն ուզում", "Потому что водители не хотят"], ["The driver needs time to react, and the brakes need distance", "Վարորդին ժամանակ է պետք արձագանքելու, իսկ արգելակներին՝ տարածություն", "Водителю нужно время на реакцию, а тормозам расстояние"], ["Because brakes work only when it rains", "Որովհետև արգելակները գործում են միայն անձրևին", "Потому что тормоза работают только в дождь"]], 1, ["At 60 km/h this takes roughly 35–40 metres even on a dry road.", "60 կմ/ժ-ի դեպքում չոր ճանապարհին էլ մոտ 35–40 մետր է պետք։", "При 60 км/ч даже на сухой дороге нужно примерно 35–40 метров."]),
    ask(["You have got off the bus and need the other side of the road. What is safest?", "Իջել ես ավտոբուսից, և պետք է անցնել ճանապարհի մյուս կողմը։ Ո՞րն է ամենաապահովը։", "Ты вышел из автобуса, и тебе нужно на другую сторону. Что безопаснее всего?"], [["Go to the pedestrian crossing", "Գնալ հետիոտնային անցում", "Дойти до пешеходного перехода"], ["Go around the front of the bus", "Շրջանցել ավտոբուսն առջևից", "Обойти автобус спереди"], ["Go around the back of the bus", "Շրջանցել ավտոբուսը հետևից", "Обойти автобус сзади"]], 0, ["From either end the bus hides you and the cars from each other.", "Երկու կողմից էլ ավտոբուսը քեզ ու մեքենաներին թաքցնում է իրարից։", "С обеих сторон автобус закрывает тебя и машины друг от друга."]),
    ask(["Your ball rolls onto the carriageway. What do you do?", "Գնդակդ գլորվեց երթևեկելի մաս։ Ի՞նչ ես անում։", "Мяч выкатился на проезжую часть. Что делать?"], [["Run after it quickly", "Արագ վազում եմ հետևից", "Быстро бежать за ним"], ["Send a smaller child", "Ուղարկում եմ ավելի փոքրին", "Послать младшего"], ["Try to stop the cars with my hands", "Ձեռքերով փորձում եմ կանգնեցնել մեքենաները", "Останавливать машины руками"], ["Stay on the pavement and ask an adult", "Մնում եմ մայթին և դիմում մեծահասակի", "Остаться на тротуаре и попросить взрослого"]], 3, ["No toy is worth stepping in front of a car.", "Ոչ մի խաղալիք չարժե մեքենայի առջև դուրս գալու։", "Ни одна игрушка не стоит того, чтобы выйти под машину."]),
    ask(["When is a car's stopping distance the longest?", "Ե՞րբ է մեքենայի կանգառի ճանապարհն ամենաերկարը։", "Когда путь до остановки машины самый длинный?"], [["On a dry road in the morning", "Առավոտյան՝ չոր ճանապարհին", "Утром на сухой дороге"], ["On a dry road at noon", "Կեսօրին՝ չոր ճանապարհին", "Днём на сухой дороге"], ["On an icy road", "Սառցակալած ճանապարհին", "На обледенелой дороге"]], 2, ["On ice the tyres slide, so wait for cars longer in winter.", "Սառույցի վրա անիվները սահում են, ուստի ձմռանը մեքենաներին ավելի երկար սպասի՛ր։", "На льду колёса скользят, поэтому зимой пережидай машины дольше."]),
  ],
  30,
);

const visible = lesson(
  "be-seen",
  ["Be seen in the dark and in bad weather", "Երևա՛ մթության մեջ և վատ եղանակին", "Будь заметным в темноте и в плохую погоду"],
  {
    en: ["Explain how a reflector works", "Dress so that drivers notice you", "Change your habits in rain, fog and snow"],
    hy: ["Բացատրել, թե ինչպես է աշխատում լուսանդրադարձիչը", "Հագնվել այնպես, որ վարորդները նկատեն", "Անձրևի, մառախուղի և ձյան ժամանակ փոխել սովորությունները"],
    ru: ["Объяснять, как работает световозвращатель", "Одеваться так, чтобы водители замечали", "Менять привычки в дождь, туман и снег"],
  },
  {
    en: `On a winter evening you see a car from far away: it has bright lamps. It is easy to think that the driver sees you just as well. This is a mistake. In dark clothes you appear in the headlights only at the last moment.

## The little helper: a reflector

A **reflector** has no battery. It sends the light of the headlamps straight back to the driver, so from the driver's seat it shines like a small lamp. Hang reflectors where they move and are not covered:

- on both sides of the schoolbag;
- on the sleeve or around the wrist;
- on the lower part of the jacket or on the boots.

In Russia a pedestrian **outside a town** must wear reflective items in the dark; in town they are recommended. In Armenia the law does not ask this of pedestrians, but the headlights and the dark are the same, so wear them everywhere.

## Bad weather

| Weather | What changes | What you do |
|---|---|---|
| Rain | the road is slippery, the windscreen is wet | wait until the car has stopped completely |
| Fog | everyone sees less | listen, choose a crossing with a light |
| Snow, ice | cars and you both slide | walk slowly, take small steps |

~~~sim
safety level=care
- A hood or an umbrella must not cover your eyes: turn your whole head to look.
- In the dark, cross where there are street lamps.
- Do not slide or sledge down towards a road.
~~~

~~~sim
sort
Does it help a driver to notice you in the dark?
# Helps | Does not help
- A reflector on the bag = 1
- A reflective stripe on the sleeve = 1
- A torch in your hand = 1
- A black jacket = 2
- A reflector inside the pocket = 2
> Bright colours help by day. In the dark you need something that returns light.
~~~

## Practice

In a dark room stand beside a friend's coat and shine a torch at it from your eye level. Try a coat with a reflector and one without. What did you notice first?`,
    hy: `Ձմռան երեկոյան մեքենան հեռվից ես տեսնում, քանի որ պայծառ լապտերներ ունի։ Թվում է՝ վարորդն էլ քեզ նույնքան լավ է տեսնում։ Սա սխալ է։ Մուգ հագուստով դու լապտերների լույսի մեջ հայտնվում ես միայն վերջին պահին։

## Փոքրիկ օգնականը՝ լուսանդրադարձիչը

**Լուսանդրադարձիչը** մարտկոց չունի։ Այն լապտերների լույսը վերադարձնում է ուղիղ վարորդին, ուստի նրա տեղից փոքրիկ լամպի պես փայլում է։ Կախի՛ր այնտեղ, որտեղ շարժվում է և չի ծածկվում․

- պայուսակի երկու կողմերից,
- թևքին կամ դաստակին,
- բաճկոնի ներքևի մասում կամ կոշիկներին։

Ռուսաստանում **բնակավայրից դուրս** հետիոտնը մթության մեջ պարտավոր է լուսանդրադարձնող իրեր կրել, իսկ քաղաքում դա խորհուրդ է տրվում։ Հայաստանում օրենքը հետիոտնից դա չի պահանջում, բայց լապտերներն ու մութը նույնն են, ուստի կրի՛ր ամենուր։

## Վատ եղանակ

| Եղանակ | Ինչ է փոխվում | Ինչ ես անում |
|---|---|---|
| Անձրև | ճանապարհը սայթաքուն է, դիմապակին՝ թաց | սպասում ես, մինչև մեքենան լրիվ կանգնի |
| Մառախուղ | բոլորը քիչ են տեսնում | լսում ես, ընտրում ես լուսացույցով անցում |
| Ձյուն, սառույց | սահում են և՛ մեքենաները, և՛ դու | քայլում ես դանդաղ, մանր քայլերով |

~~~sim
safety level=care
- Գլխարկը կամ հովանոցը չպետք է փակի աչքերդ․ նայելիս շրջի՛ր ամբողջ գլուխդ։
- Մթության մեջ անցի՛ր այնտեղ, որտեղ լապտերներ են վառվում։
- Մի՛ սահիր և սահնակով մի՛ իջիր դեպի ճանապարհը։
~~~

~~~sim
sort
Սա օգնո՞ւմ է, որ վարորդը մթության մեջ քեզ նկատի։
# Օգնում է | Չի օգնում
- Լուսանդրադարձիչը պայուսակին = 1
- Լույս վերադարձնող ժապավենը թևքին = 1
- Լապտերիկը ձեռքիդ = 1
- Սև բաճկոնը = 2
- Լուսանդրադարձիչը գրպանում = 2
> Վառ գույներն օգնում են ցերեկը։ Մթության մեջ պետք է մի բան, որ լույսը հետ է ուղարկում։
~~~

## Առաջադրանք

Մութ սենյակում լապտերիկը պահի՛ր աչքերիդ բարձրության վրա և լուսավորի՛ր երկու բաճկոն՝ մեկը լուսանդրադարձիչով, մյուսն առանց։ Ո՞րը շուտ նկատեցիր։`,
    ru: `Зимним вечером ты видишь машину издалека: у неё яркие фары. Кажется, что и водитель видит тебя так же хорошо. Это ошибка. В тёмной одежде ты появляешься в свете фар только в последний момент.

## Маленький помощник: световозвращатель

У **световозвращателя** нет батарейки. Он отправляет свет фар прямо обратно водителю, поэтому с его места светится, как маленькая лампа. Вешай его там, где он качается и ничем не закрыт:

- с обеих сторон рюкзака;
- на рукав или на запястье;
- на низ куртки или на обувь.

В России **вне населённого пункта** пешеход в темноте обязан иметь такие предметы, а в городе они рекомендованы. В Армении закон этого от пешехода не требует, но фары и темнота те же, поэтому носи их везде.

## Плохая погода

| Погода | Что меняется | Что делать |
|---|---|---|
| Дождь | дорога скользкая, стекло у машины мокрое | ждать, пока машина полностью остановится |
| Туман | всем хуже видно | слушать, выбирать переход со светофором |
| Снег, лёд | скользят и машины, и ты | идти медленно, мелкими шагами |

~~~sim
safety level=care
- Капюшон или зонт не должен закрывать глаза: поворачивай голову целиком.
- В темноте переходи там, где горят фонари.
- Не катайся по льду и на санках в сторону дороги.
~~~

~~~sim
sort
Поможет ли это водителю заметить тебя в темноте?
# Поможет | Не поможет
- Световозвращатель на рюкзаке = 1
- Световозвращающая полоса на рукаве = 1
- Фонарик в руке = 1
- Чёрная куртка = 2
- Световозвращатель в кармане = 2
> Яркие цвета помогают днём. В темноте нужно то, что возвращает свет.
~~~

## Задание

В тёмной комнате держи фонарик на уровне глаз и посвети на две куртки: одну со световозвращателем, другую без. Какую ты заметил раньше?`,
  },
  [
    ask(["How does a reflector work?", "Ինչպե՞ս է աշխատում լուսանդրադարձիչը։", "Как работает световозвращатель?"], [["It has a battery that shines at night", "Գիշերը լուսավորող մարտկոց ունի", "В нём батарейка, которая светит ночью"], ["It stores sunlight for the whole day", "Ամբողջ օրն արևի լույս է պահում", "Он весь день копит солнечный свет"], ["It sends the headlights' light back to the driver", "Լապտերների լույսը վերադարձնում է վարորդին", "Он возвращает свет фар водителю"]], 2, ["That is why it needs no battery, but must not be covered.", "Այդ պատճառով մարտկոց պետք չէ, բայց այն չպետք է ծածկված լինի։", "Поэтому батарейка не нужна, но закрывать его нельзя."]),
    ask(["You see a car's headlights clearly in the dark. What does this tell you?", "Մթության մեջ հստակ տեսնում ես մեքենայի լապտերները։ Ի՞նչ է սա նշանակում։", "В темноте ты хорошо видишь фары машины. О чём это говорит?"], [["The driver may still not see me", "Վարորդը կարող է ինձ դեռ չտեսնել", "Водитель может меня ещё не видеть"], ["The driver surely sees me", "Վարորդը հաստատ տեսնում է ինձ", "Водитель точно меня видит"], ["The car has stopped", "Մեքենան կանգնել է", "Машина остановилась"]], 0, ["Lamps make the car visible, not you.", "Լապտերները մեքենան են տեսանելի դարձնում, ոչ թե քեզ։", "Фары делают видимой машину, а не тебя."]),
    ask(["Where is a reflector most useful?", "Որտե՞ղ է լուսանդրադարձիչն ամենաօգտակարը։", "Где световозвращатель полезнее всего?"], [["In the pencil case", "Գրչատուփում", "В пенале"], ["Hanging on the outside of the schoolbag", "Պայուսակի վրա՝ դրսից կախված", "Снаружи на рюкзаке"], ["Under the jacket", "Բաճկոնի տակ", "Под курткой"], ["At home on a shelf", "Տանը՝ դարակին", "Дома на полке"]], 1, ["It works only when headlights can reach it.", "Այն գործում է միայն, երբ լապտերների լույսը հասնում է նրան։", "Он работает, только когда на него падает свет фар."]),
    ask(["It is raining and a car is slowing down before the crossing. What do you do?", "Անձրև է, և մեքենան դանդաղում է անցման առջև։ Ի՞նչ ես անում։", "Идёт дождь, машина притормаживает перед переходом. Что делать?"], [["Step out at once", "Անմիջապես դուրս եմ գալիս", "Сразу выйти"], ["Open the umbrella and run", "Բացում եմ հովանոցը և վազում", "Открыть зонт и бежать"], ["Wait until it has stopped completely", "Սպասում եմ, մինչև լրիվ կանգնի", "Дождаться полной остановки"]], 2, ["On a wet road a car slides further than you expect.", "Թաց ճանապարհին մեքենան ավելի հեռու է սահում, քան սպասում ես։", "На мокрой дороге машина едет дальше, чем кажется."]),
  ],
  30,
);

const yards = lesson(
  "yards-and-signs",
  ["Yards, driveways and signs for you", "Բակեր, ելքեր և քեզ համար նշաններ", "Дворы, выезды и знаки для тебя"],
  {
    en: ["Recognise the signs a pedestrian needs", "Know the rules of a residential zone", "Keep away from reversing cars"],
    hy: ["Ճանաչել հետիոտնին անհրաժեշտ նշանները", "Իմանալ բնակելի գոտու կանոնները", "Հեռու մնալ հետընթաց տվող մեքենաներից"],
    ru: ["Узнавать знаки, нужные пешеходу", "Знать правила жилой зоны", "Держаться подальше от машин, сдающих назад"],
  },
  {
    en: `The colour and shape of a road sign tell you its meaning before you see the drawing.

| What it looks like | What it says |
|---|---|
| Blue square, a person on white stripes | Pedestrian crossing here |
| ⚠️ Triangle with a red border, two running children 🚸 | Warns **drivers**: children are near |
| 🚷 Red circle with a walking person | No pedestrians |
| Blue circle, a walking person | A path only for pedestrians |
| Blue square: a house, a car, people | A residential zone begins |

The 🚸 sign is not a crossing! It only asks drivers to be careful.

## The residential zone and the yard

In a residential zone and in yards you may walk on the pavement and also on the carriageway, and pedestrians have priority. Cars may drive there at **no more than 20 km/h**. The rule is the same in Armenia and Russia. But one more thing is required of you: do not get in the way of cars without a reason.

## A car that goes backwards

When reversing, a driver sees little, and a child who is lower than the boot is not seen at all.

- White lamps at the back mean: the car is in reverse.
- The motor is on and someone is at the wheel: it may move off now.
- An exit from a garage or a petrol station crosses the pavement: stop there and look.

~~~sim
safety level=care
- Play on the playground, not on the road through the yard.
- Never hide behind or under a car.
- Do not walk behind a car that has its white lamps on.
~~~

~~~sim
sort
What does the sign say to you?
# You may | You may not
- Blue square, a person on stripes = 1
- Blue circle, a walking person = 1
- Red circle, a walking person = 2
- Blue square with a house and people = 1
> A red circle forbids, blue shows the way.
~~~

## Practice

Go around your yard with an adult. Find every spot where a car may appear: gates, garages, corners. Draw a small map and mark a place that is safe for play.`,
    hy: `Ճանապարհային նշանի գույնն ու ձևն իմաստն ասում են, մինչև նկարը տեսնես։

| Ինչպիսին է | Ինչ է ասում |
|---|---|
| Կապույտ քառակուսի, մարդ՝ սպիտակ շերտերի վրա | Այստեղ հետիոտնային անցում է |
| ⚠️ Կարմիր եզրով եռանկյուն, վազող երկու երեխա 🚸 | Զգուշացնում է **վարորդներին**՝ մոտակայքում երեխաներ կան |
| 🚷 Կարմիր շրջան, մեջը քայլող մարդ | Հետիոտների տեղաշարժն արգելվում է |
| Կապույտ շրջան, քայլող մարդ | Արահետ միայն հետիոտների համար |
| Կապույտ քառակուսի՝ տուն, մեքենա, մարդիկ | Սկսվում է բնակելի գոտին |

🚸 նշանը անցում չէ։ Այն միայն վարորդներին է խնդրում զգույշ լինել։

## Բնակելի գոտին և բակը

Բնակելի գոտում և բակերում կարելի է քայլել և՛ մայթով, և՛ երթևեկելի մասով, իսկ հետիոտներն առավելություն ունեն։ Մեքենաներն այնտեղ կարող են գնալ **ոչ ավելի, քան 20 կմ/ժ** արագությամբ։ Կանոնը նույնն է Հայաստանում և Ռուսաստանում։ Բայց քեզնից էլ մի բան է պահանջվում՝ առանց անհրաժեշտության չխանգարել մեքենաներին։

## Մեքենան, որ հետ է գալիս

Հետընթացի ժամանակ վարորդը քիչ բան է տեսնում, իսկ բեռնախցիկից ցածր երեխային ընդհանրապես չի տեսնում։

- Հետևի սպիտակ լույսերը նշանակում են՝ մեքենան հետընթաց է տալիս։
- Շարժիչն աշխատում է, ղեկին մարդ է նստած․ հիմա կարող է շարժվել։
- Ավտոտնակի կամ բենզալցակայանի ելքը հատում է մայթը․ կանգնի՛ր և նայի՛ր։

~~~sim
safety level=care
- Խաղա՛ խաղահրապարակում, ոչ թե բակի ճանապարհին։
- Երբեք մի՛ թաքնվիր մեքենայի հետևում կամ տակ։
- Մի՛ անցիր այն մեքենայի հետևով, որի սպիտակ լույսերը վառ են։
~~~

~~~sim
sort
Ի՞նչ է ասում քեզ նշանը։
# Կարելի է | Չի կարելի
- Կապույտ քառակուսի, մարդ՝ շերտերի վրա = 1
- Կապույտ շրջան, քայլող մարդ = 1
- Կարմիր շրջան, քայլող մարդ = 2
- Կապույտ քառակուսի՝ տնով ու մարդկանցով = 1
> Կարմիր շրջանն արգելում է, կապույտը ճանապարհ է ցույց տալիս։
~~~

## Առաջադրանք

Մեծահասակի հետ շրջի՛ր ձեր բակով։ Գտի՛ր բոլոր տեղերը, որտեղից կարող է մեքենա հայտնվել՝ դարպասներ, ավտոտնակներ, անկյուններ։ Գծի՛ր փոքրիկ քարտեզ և նշի՛ր խաղալու ապահով տեղը։`,
    ru: `Цвет и форма дорожного знака говорят о его смысле раньше, чем ты разглядишь рисунок.

| Как выглядит | Что говорит |
|---|---|
| Синий квадрат, человек на белых полосах | Здесь пешеходный переход |
| ⚠️ Треугольник с красной каймой, двое бегущих детей 🚸 | Предупреждает **водителей**: рядом дети |
| 🚷 Красный круг, идущий человек | Движение пешеходов запрещено |
| Синий круг, идущий человек | Дорожка только для пешеходов |
| Синий квадрат: дом, машина, люди | Начинается жилая зона |

Знак 🚸 не означает переход! Он лишь просит водителей быть внимательнее.

## Жилая зона и двор

В жилой зоне и во дворах можно идти и по тротуару, и по проезжей части, и пешеходы имеют преимущество. Машинам там разрешено ехать **не быстрее 20 км/ч**. Правило одинаково в Армении и в России. Но кое-что требуется и от тебя: не мешать машинам без причины.

## Машина, которая едет назад

Сдавая назад, водитель видит мало, а ребёнка ниже багажника не видит совсем.

- Белые огни сзади означают: включена задняя передача.
- Мотор работает, кто-то за рулём: машина может тронуться прямо сейчас.
- Выезд из гаража или с заправки пересекает тротуар: остановись и посмотри.

~~~sim
safety level=care
- Играй на площадке, а не на дороге во дворе.
- Никогда не прячься за машиной или под ней.
- Не проходи позади машины с белыми огнями.
~~~

~~~sim
sort
Что говорит тебе знак?
# Можно | Нельзя
- Синий квадрат, человек на полосах = 1
- Синий круг, идущий человек = 1
- Красный круг, идущий человек = 2
- Синий квадрат с домом и людьми = 1
> Красный круг запрещает, синий показывает путь.
~~~

## Задание

Обойди двор вместе со взрослым. Найди все места, откуда может появиться машина: ворота, гаражи, углы. Нарисуй план и отметь безопасное место для игры.`,
  },
  [
    ask(["What does a triangular sign with a red border and two running children mean?", "Ի՞նչ է նշանակում կարմիր եզրով եռանկյունաձև նշանը՝ վազող երկու երեխայի պատկերով։", "Что означает треугольный знак с красной каймой и двумя бегущими детьми?"], [["Children must run here", "Երեխաներն այստեղ պետք է վազեն", "Здесь дети должны бежать"], ["It warns drivers that children may appear", "Զգուշացնում է վարորդներին, որ կարող են երեխաներ հայտնվել", "Предупреждает водителей, что могут появиться дети"], ["Here is a pedestrian crossing", "Այստեղ հետիոտնային անցում է", "Здесь пешеходный переход"]], 1, ["Triangles with a red border warn. The crossing has its own blue sign.", "Կարմիր եզրով եռանկյունները զգուշացնում են։ Անցումն իր կապույտ նշանն ունի։", "Треугольники с красной каймой предупреждают. У перехода свой синий знак."]),
    ask(["What is the highest speed for cars in a residential zone in Armenia and Russia?", "Ո՞րն է մեքենաների առավելագույն արագությունը բնակելի գոտում Հայաստանում և Ռուսաստանում։", "Какая наибольшая скорость машин в жилой зоне в Армении и России?"], [["60 km/h", "60 կմ/ժ", "60 км/ч"], ["40 km/h", "40 կմ/ժ", "40 км/ч"], ["20 km/h", "20 կմ/ժ", "20 км/ч"]], 2, ["People walk and play nearby, so cars move slowly.", "Մոտակայքում մարդիկ քայլում ու խաղում են, ուստի մեքենաները դանդաղ են գնում։", "Рядом ходят и играют люди, поэтому машины едут медленно."]),
    ask(["White lamps are lit at the back of a car. What does it mean?", "Մեքենայի հետևում վառվել են սպիտակ լույսեր։ Ի՞նչ է դա նշանակում։", "У машины сзади загорелись белые огни. Что это значит?"], [["It is going to reverse", "Պատրաստվում է հետընթաց տալ", "Она будет сдавать назад"], ["It is parked for the night", "Կայանված է գիշերվա համար", "Она стоит на ночь"], ["It is braking", "Արգելակում է", "Она тормозит"]], 0, ["Brake lamps are red; white ones mean reverse gear.", "Արգելակի լույսերը կարմիր են, իսկ սպիտակները նշանակում են հետընթաց։", "Стоп-сигналы красные, а белые означают заднюю передачу."]),
    ask(["A round sign has a red border and a walking person. What does it tell a pedestrian?", "Կլոր նշանը կարմիր եզր ունի, մեջը՝ քայլող մարդ։ Ի՞նչ է այն ասում հետիոտնին։", "На круглом знаке красная кайма и идущий человек. Что он говорит пешеходу?"], [["Walk faster", "Քայլի՛ր ավելի արագ", "Иди быстрее"], ["Cross here", "Անցի՛ր այստեղ", "Переходи здесь"], ["A playground is near", "Մոտակայքում խաղահրապարակ է", "Рядом детская площадка"], ["Walking here is forbidden", "Այստեղ քայլելն արգելված է", "Идти здесь запрещено"]], 3, ["A red circle is the shape of prohibition.", "Կարմիր շրջանն արգելքի ձևն է։", "Красный круг означает запрет."]),
  ],
  30,
);

const inTheCar = lesson(
  "car-passenger",
  ["A passenger in a car", "Մեքենայի ուղևորը", "Пассажир в машине"],
  {
    en: ["Say why a belt and a child seat are needed", "Know the rules for your age", "Get in and out safely"],
    hy: ["Ասել՝ ինչու են պետք գոտին և մանկական նստատեղը", "Իմանալ քո տարիքի կանոնները", "Անվտանգ նստել և իջնել"],
    ru: ["Объяснять, зачем нужны ремень и детское кресло", "Знать правила для своего возраста", "Безопасно садиться и выходить"],
  },
  {
    en: `When a car brakes sharply, everything inside keeps moving forward: the bag, the bottle and you. The seat belt holds you. This is why a passenger buckles up **every** time, even for a two-minute trip.

## The rules for your age

| Age | In a car with seat belts |
|---|---|
| Under 7 | only in a child restraint that fits the child's weight and height |
| 7 to 11, back seat | a child restraint **or** a seat belt |
| 7 to 11, front seat | only in a child restraint |

The rules are the same in Armenia and Russia. But the law is the minimum. The belt fits properly when it lies across the **shoulder** and low on the **hips**. If it runs over your neck or your belly, you still need a booster seat, whatever your age.

## Getting in and out

1. Get in and out only after the car has stopped **completely**.
2. Use the door on the side of the pavement or the verge.
3. Before opening the door, look back: a cyclist or a car may be passing.

## A passenger must not

- open a door while the car is moving;
- lean out of the window or throw things out;
- distract the driver.

~~~sim
safety level=care
- Do not hold a small child on your lap: in a crash nobody can hold on.
- Put heavy things in the boot, not on the shelf behind your head.
- If an adult forgets the belt, remind them. Click, and we go!
~~~

~~~sim
sort
A good passenger or not?
# Good | Not good
- Buckled up before the motor started = 1
- Got out on the pavement side = 1
- Covered the driver's eyes as a joke = 2
- Put the belt under the arm = 2
- Looked back before opening the door = 1
> Under the arm the belt does not hold your body and may hurt you.
~~~

## Practice

Sit in the family car and check where your belt lies. Ask an adult to compare your height with the instructions of the child seat.`,
    hy: `Երբ մեքենան կտրուկ արգելակում է, ներսում ամեն ինչ շարունակում է առաջ գնալ՝ պայուսակը, շիշը և դու։ Քեզ պահում է ամրագոտին։ Այդ պատճառով ուղևորը ամրակապվում է **ամեն** անգամ, նույնիսկ երկու րոպեի ճանապարհին։

## Քո տարիքի կանոնները

| Տարիք | Ամրագոտի ունեցող մեքենայում |
|---|---|
| Մինչև 7 | միայն երեխայի քաշին և հասակին համապատասխան մանկական պահող սարքով |
| 7–11, հետևի նստատեղ | մանկական պահող սարքով **կամ** ամրագոտիով |
| 7–11, առջևի նստատեղ | միայն մանկական պահող սարքով |

Կանոնները նույնն են Հայաստանում և Ռուսաստանում։ Բայց օրենքը նվազագույնն է։ Գոտին ճիշտ է, երբ անցնում է **ուսի** վրայով և ցածր՝ **կոնքի** վրայով։ Եթե հասնում է պարանոցիդ կամ փորիդ, քեզ դեռ հարկավոր է բարձրացնող նստատեղ, քանի տարեկան էլ լինես։

## Նստել և իջնել

1. Նստի՛ր և իջի՛ր միայն, երբ մեքենան **լրիվ** կանգնել է։
2. Օգտվի՛ր մայթի կամ կողնակի կողմի դռնից։
3. Դուռը բացելուց առաջ նայի՛ր հետ․ կարող է հեծանվորդ կամ մեքենա անցնել։

## Ուղևորին արգելվում է

- ընթացքի ժամանակ դուռ բացել,
- պատուհանից դուրս կախվել կամ իրեր նետել,
- շեղել վարորդի ուշադրությունը։

~~~sim
safety level=care
- Փոքր երեխային մի՛ պահիր ծնկներիդ․ վթարի ժամանակ ոչ ոք չի կարողանա պահել։
- Ծանր իրերը դի՛ր բեռնախցիկում, ոչ թե գլխիդ հետևի դարակին։
- Եթե մեծահասակը մոռացել է գոտին, հիշեցրո՛ւ։ Չխկ, և գնացինք։
~~~

~~~sim
sort
Լա՞վ ուղևոր է, թե՞ ոչ։
# Լավ է | Լավ չէ
- Ամրակապվեց շարժվելուց առաջ = 1
- Իջավ մայթի կողմից = 1
- Կատակով փակեց վարորդի աչքերը = 2
- Գոտին անցկացրեց թևի տակով = 2
- Դուռը բացելուց առաջ նայեց հետ = 1
> Թևի տակով անցնող գոտին մարմինդ չի պահում և կարող է վնասել։
~~~

## Առաջադրանք

Նստի՛ր ձեր մեքենան և ստուգի՛ր, թե որտեղով է անցնում գոտիդ։ Խնդրի՛ր մեծահասակին հասակդ համեմատել մանկական նստատեղի հրահանգի հետ։`,
    ru: `Когда машина резко тормозит, всё внутри продолжает лететь вперёд: сумка, бутылка и ты. Тебя удерживает ремень. Поэтому пассажир пристёгивается **каждый** раз, даже если ехать две минуты.

## Правила для твоего возраста

| Возраст | В машине с ремнями безопасности |
|---|---|
| До 7 лет | только в детском удерживающем устройстве по весу и росту |
| 7–11 лет, сзади | детское устройство **или** ремень безопасности |
| 7–11 лет, спереди | только детское устройство |

В Армении и России правила одинаковы. Но закон задаёт минимум. Ремень лежит правильно, когда проходит через **плечо** и низко по **бёдрам**. Если он идёт по шее или по животу, тебе ещё нужен бустер, сколько бы лет тебе ни было.

## Посадка и высадка

1. Садись и выходи, только когда машина **полностью** остановилась.
2. Пользуйся дверью со стороны тротуара или обочины.
3. Прежде чем открыть дверь, посмотри назад: может проезжать велосипедист или машина.

## Пассажиру нельзя

- открывать дверь на ходу;
- высовываться из окна и бросать вещи;
- отвлекать водителя.

~~~sim
safety level=care
- Не держи малыша на коленях: при столкновении его никто не удержит.
- Тяжёлые вещи клади в багажник, а не на полку за головой.
- Взрослый забыл про ремень? Напомни. Щёлк, и поехали!
~~~

~~~sim
sort
Хороший пассажир или нет?
# Хороший | Не очень
- Пристегнулся до начала движения = 1
- Вышел со стороны тротуара = 1
- В шутку закрыл водителю глаза = 2
- Пропустил ремень под мышкой = 2
- Посмотрел назад, прежде чем открыть дверь = 1
> Ремень под мышкой не удерживает тело и может травмировать.
~~~

## Задание

Сядь в семейную машину и проверь, где проходит твой ремень. Попроси взрослого сверить твой рост с инструкцией детского кресла.`,
  },
  [
    ask(["How should a seat belt lie on the body?", "Ինչպե՞ս պետք է անցնի ամրագոտին մարմնի վրայով։", "Как должен лежать ремень безопасности?"], [["Over the shoulder and low on the hips", "Ուսի վրայով և ցածր՝ կոնքի վրայով", "Через плечо и низко по бёдрам"], ["Over the neck and the belly", "Պարանոցի և փորի վրայով", "По шее и животу"], ["Under the arm", "Թևի տակով", "Под мышкой"]], 0, ["There the strong bones take the load.", "Այդտեղ ուժն իրենց վրա են վերցնում ամուր ոսկորները։", "Там нагрузку принимают крепкие кости."]),
    ask(["A child of 9 rides in the front seat of a car in Armenia. What is required?", "9 տարեկան երեխան Հայաստանում նստած է մեքենայի առջևի նստատեղին։ Ի՞նչ է պահանջվում։", "Ребёнок 9 лет едет в Армении на переднем сиденье. Что требуется?"], [["Nothing special", "Ոչ մի առանձին բան", "Ничего особенного"], ["Only a seat belt", "Միայն ամրագոտի", "Только ремень"], ["A child restraint for the child's weight and height", "Քաշին և հասակին համապատասխան մանկական պահող սարք", "Детское удерживающее устройство по весу и росту"]], 2, ["Up to 12 years the front seat is allowed only with a child restraint.", "Մինչև 12 տարեկան երեխան առջևում կարող է նստել միայն մանկական պահող սարքով։", "До 12 лет спереди можно ехать только в детском удерживающем устройстве."]),
    ask(["The car has stopped on a street. By which door should you get out?", "Մեքենան կանգնել է փողոցում։ Ո՞ր դռնից պետք է իջնել։", "Машина остановилась на улице. Через какую дверь выходить?"], [["On the side of the passing cars", "Անցնող մեքենաների կողմի", "Со стороны проезжающих машин"], ["On the side of the pavement", "Մայթի կողմի", "Со стороны тротуара"], ["Through the window", "Պատուհանից", "Через окно"]], 1, ["On the other side a car or a cyclist may be passing.", "Մյուս կողմից կարող է մեքենա կամ հեծանվորդ անցնել։", "С другой стороны может проезжать машина или велосипедист."]),
    ask(["Why is it dangerous to hold a baby on your lap in a car?", "Ինչո՞ւ է վտանգավոր մեքենայում փոքրիկին ծնկներին պահելը։", "Почему опасно держать малыша на коленях в машине?"], [["The baby will be bored", "Փոքրիկը կձանձրանա", "Малышу будет скучно"], ["It is hot", "Շոգ է", "Жарко"], ["The seat gets dirty", "Նստատեղը կկեղտոտվի", "Сиденье испачкается"], ["In a sharp stop nobody's arms can hold the child", "Կտրուկ կանգառի ժամանակ ոչ ոք ձեռքերով չի պահի երեխային", "При резкой остановке руками ребёнка не удержать"]], 3, ["In a crash the forces are many times greater than the child's weight.", "Բախման ժամանակ ուժը շատ անգամ մեծ է երեխայի քաշից։", "При ударе силы во много раз больше веса ребёнка."]),
  ],
  30,
);

const busAndHelp = lesson(
  "bus-and-help",
  ["On the bus, and when help is needed", "Ավտոբուսում, և երբ օգնություն է պետք", "В автобусе и когда нужна помощь"],
  {
    en: ["Wait, board and ride safely", "Know what to do if you are lost", "Call 112 and say what matters"],
    hy: ["Անվտանգ սպասել, նստել և երթևեկել", "Իմանալ՝ ինչ անել, եթե կորել ես", "Զանգել 112 և ասել կարևորը"],
    ru: ["Безопасно ждать, садиться и ехать", "Знать, что делать, если потерялся", "Звонить 112 и говорить главное"],
  },
  {
    en: `Many children first travel without their parents on a bus. Before that, make the trip several times with an adult and learn the number of the route and the name of your stop.

## At the stop and inside

1. Wait on the raised platform or on the pavement, a step back from the edge.
2. Move towards the bus only after it has **stopped**. Let people get off first.
3. Inside, hold on to a rail or sit down. Take the bag off your back.
4. Do not lean on the doors or talk to the driver while the bus is moving.
5. After getting off, do not run around the bus: go to the crossing.

## If you missed your stop or got lost

Stay calm: this happens to adults as well. Get off at the next stop where there are people, stay there and **call your parents**. If you have no phone, ask the driver, a police officer or a shop assistant for help. Do not go anywhere with a stranger.

## If you see an accident

Your task is not to run to the cars but to call adults. In Armenia and Russia the emergency number is **112**, and the call is free. Say:

- **where** it happened: the street, a building number, a shop nearby;
- **what** happened and whether anyone is hurt;
- **your name**. Do not hang up first.

~~~sim
safety level=ask
- Do not go onto the road to people who are hurt: stay on the pavement and call.
- Never call 112 as a joke: at that moment someone may be waiting for real help.
~~~

~~~sim
sort
What do you say when calling 112?
# Say it | Not needed
- The name of the street = 1
- Two cars have crashed = 1
- A person is lying on the ground = 1
- What marks you got today = 2
- The colour of your own bicycle = 2
> Where, what, who is hurt.
~~~

## Practice

Learn by heart your address and the phone number of one of your parents. Play "112" with an adult: they are the operator, you call. Do not dial the number for real.`,
    hy: `Շատ երեխաներ առաջին անգամ առանց ծնողների հենց ավտոբուսով են ճամփորդում։ Մինչ այդ մի քանի անգամ գնա՛ մեծահասակի հետ և սովորի՛ր երթուղու համարն ու քո կանգառի անունը։

## Կանգառում և ներսում

1. Սպասի՛ր բարձրացված հարթակին կամ մայթին՝ եզրից մեկ քայլ հետ։
2. Մոտեցի՛ր միայն այն ժամանակ, երբ ավտոբուսը **կանգնել** է։ Նախ թո՛ղ իջնեն։
3. Ներսում բռնվի՛ր ձողից կամ նստի՛ր։ Պայուսակը հանի՛ր մեջքիցդ։
4. Մի՛ հենվիր դռներին և ընթացքի ժամանակ մի՛ խոսիր վարորդի հետ։
5. Իջնելուց հետո ավտոբուսը վազելով մի՛ շրջանցիր, գնա՛ անցման մոտ։

## Եթե բաց ես թողել կանգառդ կամ կորել ես

Հանգի՛ստ մնա, դա մեծերի հետ էլ է պատահում։ Իջի՛ր հաջորդ մարդաշատ կանգառում, մնա՛ այնտեղ և **զանգի՛ր ծնողներիդ**։ Եթե հեռախոս չունես, օգնություն խնդրի՛ր վարորդից, ոստիկանից կամ խանութի աշխատողից։ Անծանոթի հետ ոչ մի տեղ մի՛ գնա։

## Եթե վթար ես տեսել

Քո գործը ոչ թե դեպի մեքենաները վազելն է, այլ մեծերին կանչելը։ Հայաստանում և Ռուսաստանում շտապ կանչի համարը **112** է, զանգն անվճար է։ Ասա՛․

- **որտեղ** է՝ փողոցը, շենքի համարը, մոտակա խանութը,
- **ինչ** է պատահել, և կա՞ն արդյոք տուժածներ,
- **անունդ**։ Առաջինը մի՛ անջատիր հեռախոսը։

~~~sim
safety level=ask
- Տուժածների մոտ ճանապարհ մի՛ դուրս արի․ մնա՛ մայթին և զանգի՛ր։
- Երբեք կատակով մի՛ զանգիր 112․ այդ պահին ինչ-որ մեկն իսկական օգնության է սպասում։
~~~

~~~sim
sort
Ի՞նչ ես ասում, երբ զանգում ես 112։
# Ասում եմ | Պետք չէ
- Փողոցի անունը = 1
- Երկու մեքենա բախվել են = 1
- Մարդը պառկած է գետնին = 1
- Այսօրվա գնահատականներդ = 2
- Քո հեծանվի գույնը = 2
> Որտեղ, ինչ, ով է տուժել։
~~~

## Առաջադրանք

Անգիր սովորի՛ր հասցեդ և ծնողներիցդ մեկի հեռախոսահամարը։ Մեծահասակի հետ խաղա՛ «112»․ նա օպերատորն է, դու զանգում ես։ Իսկականից համարը մի՛ հավաքիր։`,
    ru: `Первая поездка без родителей у многих бывает именно на автобусе. Перед этим несколько раз проедь со взрослым и выучи номер маршрута и название своей остановки.

## На остановке и внутри

1. Жди на приподнятой площадке или на тротуаре, на шаг от края.
2. Подходи, только когда автобус **остановился**. Сначала дай людям выйти.
3. Внутри держись за поручень или сядь. Рюкзак сними со спины.
4. Не прислоняйся к дверям и не разговаривай с водителем на ходу.
5. Выйдя, не обегай автобус, а иди к переходу.

## Если проехал остановку или потерялся

Спокойно, так бывает и со взрослыми. Выйди на следующей остановке, где есть люди, стой там и **позвони родителям**. Нет телефона? Попроси помощи у водителя, полицейского или продавца. С незнакомцем никуда не уходи.

## Если увидел аварию

Твоё дело не бежать к машинам, а позвать взрослых. В Армении и в России экстренный номер **112**, звонок бесплатный. Скажи:

- **где** это: улица, номер дома, магазин рядом;
- **что** случилось и есть ли пострадавшие;
- **как тебя зовут**. Не клади трубку первым.

~~~sim
safety level=ask
- Не выходи на дорогу к пострадавшим: оставайся на тротуаре и звони.
- Никогда не звони 112 в шутку: в эту минуту кто-то ждёт настоящей помощи.
~~~

~~~sim
sort
Что сказать, когда звонишь 112?
# Сказать | Не нужно
- Название улицы = 1
- Столкнулись две машины = 1
- Человек лежит на земле = 1
- Какие у тебя сегодня оценки = 2
- Какого цвета твой велосипед = 2
> Где, что, кто пострадал.
~~~

## Задание

Выучи наизусть свой адрес и номер телефона одного из родителей. Поиграй со взрослым в «112»: он оператор, ты звонишь. По-настоящему номер не набирай.`,
  },
  [
    ask(["The bus is approaching the stop. When may you come up to it?", "Ավտոբուսը մոտենում է կանգառին։ Ե՞րբ կարող ես մոտենալ նրան։", "Автобус подъезжает к остановке. Когда можно к нему подойти?"], [["As soon as I see it", "Հենց որ տեսնեմ", "Как только его увижу"], ["When it has stopped", "Երբ կանգնի", "Когда он остановится"], ["While it is slowing down", "Քանի դեռ դանդաղում է", "Пока он тормозит"]], 1, ["A moving bus can pull in very close to the edge.", "Շարժվող ավտոբուսը կարող է շատ մոտենալ եզրին։", "Движущийся автобус может подъехать к самому краю."]),
    ask(["What number do you call in an emergency in Armenia and Russia?", "Ի՞նչ համարով ես զանգում արտակարգ դեպքում Հայաստանում և Ռուսաստանում։", "По какому номеру звонить в экстренном случае в Армении и России?"], [["112", "112", "112"], ["100500", "100500", "100500"], ["12", "12", "12"]], 0, ["The operator sends the rescuers, the ambulance or the police.", "Օպերատորն ուղարկում է փրկարարներին, շտապօգնությունը կամ ոստիկանությունը։", "Оператор направит спасателей, скорую или полицию."]),
    ask(["You see a car crash from the pavement. What is your task?", "Մայթից վթար ես տեսնում։ Ո՞րն է քո գործը։", "С тротуара ты видишь аварию. Что должен сделать ты?"], [["Run to the cars", "Վազել մեքենաների մոտ", "Бежать к машинам"], ["Film a video for friends", "Տեսանյութ նկարել ընկերների համար", "Снять видео для друзей"], ["Go home and say nothing", "Գնալ տուն և լռել", "Уйти домой и промолчать"], ["Stay on the pavement, call an adult or 112", "Մնալ մայթին, կանչել մեծահասակի կամ զանգել 112", "Остаться на тротуаре, позвать взрослого или позвонить 112"]], 3, ["Another car may drive into the place of the crash.", "Վթարի վայր կարող է ևս մեկ մեքենա մտնել։", "На место аварии может въехать ещё одна машина."]),
    ask(["You rode past your stop and are alone. What is best?", "Բաց ես թողել կանգառդ և մենակ ես։ Ո՞րն է լավագույնը։", "Ты проехал свою остановку и едешь один. Что лучше всего?"], [["Get into the first car that offers a lift", "Նստել առաջին մեքենան, որ կառաջարկի տանել", "Сесть в первую машину, которая предложит подвезти"], ["Walk home along the highway", "Մայրուղու երկայնքով քայլել տուն", "Идти домой вдоль шоссе"], ["Get off where there are people and phone my parents", "Իջնել մարդաշատ տեղում և զանգել ծնողներիս", "Выйти там, где есть люди, и позвонить родителям"]], 2, ["In a busy place you are safe and easy to find.", "Մարդաշատ տեղում ապահով ես, և քեզ հեշտ է գտնել։", "В людном месте безопасно, и тебя легко найти."]),
  ],
  30,
);

export const roadGrade4: CourseSeed = {
  ...roadCourseBase,
  grade: 4,
  title: t("Road rules · Grade 4: pedestrian and passenger", "Երթևեկության կանոններ · 4-րդ դասարան․ հետիոտն և ուղևոր", "Правила дорожного движения · 4 класс: пешеход и пассажир"),
  description: t(
    "Experimental course. How to walk, cross, be seen in the dark and ride as a passenger, by the rules of Armenia, with notes where Russia differs.",
    "Փորձարարական դասընթաց։ Ինչպես քայլել, անցնել փողոցը, երևալ մթության մեջ և լինել ուղևոր՝ Հայաստանի կանոններով, նշումներով, թե որտեղ է Ռուսաստանում այլ կերպ։",
    "Экспериментальный курс. Как ходить, переходить улицу, быть заметным в темноте и ездить пассажиром по правилам Армении, с пометками, где в России иначе.",
  ),
  units: [
    {
      title: t("On foot", "Ոտքով", "Пешком"),
      summary: t("Where to walk, what the lights say and how to cross.", "Որտեղով քայլել, ինչ են ասում լույսերը և ինչպես անցնել։", "Где идти, что говорят сигналы и как переходить."),
      lessons: [streetParts, lights, crossing],
    },
    {
      title: t("Hidden dangers", "Թաքնված վտանգներ", "Скрытые опасности"),
      summary: t("Stopping distance, darkness, bad weather and yards.", "Կանգառի ճանապարհը, մութը, վատ եղանակը և բակերը։", "Путь до остановки, темнота, плохая погода и дворы."),
      lessons: [hiddenCars, visible, yards],
    },
    {
      title: t("Passenger", "Ուղևոր", "Пассажир"),
      summary: t("Belts, buses and calling for help.", "Ամրագոտի, ավտոբուս և օգնության կանչ։", "Ремни, автобусы и вызов помощи."),
      lessons: [inTheCar, busAndHelp],
    },
  ],
};
