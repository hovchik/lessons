/**
 * Road rules, grade 7: cyclist and scooter rider. Sources, checked 24 December 2026:
 * - Armenia, Law HO-166-N, text in force from 1 January 2027 (arlis.am/hy/acts/235508): art. 24.2 (bicycles, mopeds),
 *   24.4 (personal mobility devices) as amended by HO-487-N of 11 December 2026 (arlis.am/hy/acts/235369), art. 24 part 5 (helmet);
 * - Armenia, Traffic Rules N 955-N (arlis.am/hy/acts/212587), points 36–38, 45, 87, 98, 127;
 * - Russia, PDD part 24 (pddmaster.ru/documents/pdd/24-pdd) with the changes due on 1 March 2027.
 */
import { lesson, t, type CourseSeed } from "../../types";
import { ask, roadCourseBase } from "./kit";

const bikeCheck = lesson(
  "bike-check",
  ["Bicycle, helmet, lights: the one-minute check", "Հեծանիվ, սաղավարտ, լույսեր․ մեկ րոպեի ստուգում", "Велосипед, шлем, свет: проверка за минуту"],
  {
    en: ["Check a bicycle before riding", "Fit a helmet properly", "Choose lights and reflectors"],
    hy: ["Վարելուց առաջ ստուգել հեծանիվը", "Ճիշտ կարգավորել սաղավարտը", "Ընտրել լույսեր և լուսանդրադարձիչներ"],
    ru: ["Проверять велосипед перед поездкой", "Правильно подгонять шлем", "Выбирать свет и световозвращатели"],
  },
  {
    en: `A bicycle is a **vehicle**. As soon as you ride it, you are a driver: you answer for its condition and for the people around you.

## The one-minute check: A, B, C, D

1. **Air.** Squeeze the tyres: they should hardly give. A soft tyre brakes badly and is easily pierced.
2. **Brakes.** Push the bicycle forward and press each brake: the wheel must lock. The lever must not touch the handlebar.
3. **Chain.** Turn the pedals back: it runs quietly and does not jump off.
4. **Direction.** Hold the front wheel between your knees and try to turn the handlebar: it must not slip.

The saddle is right when, sitting on it, you can touch the ground with the tips of both feet.

## The helmet

- It sits **level**, two fingers above the eyebrows, not on the back of the head.
- The side straps form a V under the ears.
- The strap is buckled, and one or two fingers fit under the chin.
- After a hard blow the helmet is replaced, even if no crack is visible.

In Armenia a cyclist riding on the **carriageway** must wear a buckled helmet. In Russia the rules do not demand it of cyclists, but your head is no different there.

## Light

In the dark and in poor visibility a bicycle must have its lights **on**. Good practice: a steady white light in front, a red one behind, reflectors on the wheels.

~~~sim
safety level=care
- Brakes do not hold? Do not ride, even "just to the shop".
- Tuck in loose laces and wide trouser legs: the chain pulls them in.
- Learn to brake in a yard first: rear and front brake together, softly.
~~~

~~~sim
sort
Can you set off?
# Ride | Repair first
- The tyres are hard, the brakes hold = 1
- The brake lever reaches the handlebar = 2
- The handlebar turns while the wheel stays still = 2
- The bell is scratched but rings = 1
- It is getting dark and the lamp is dead = 2
> Scratches do not matter. Brakes, steering and light do.
~~~

## Practice

Do the check on your own bicycle and write down the result for each letter. Ask an adult to help with anything you marked as a problem.`,
    hy: `Հեծանիվը **տրանսպորտային միջոց** է։ Հենց սկսում ես վարել, դու վարորդ ես․ պատասխանատու ես և՛ նրա վիճակի, և՛ շրջապատի մարդկանց համար։

## Մեկ րոպեի ստուգում՝ չորս քայլով

1. **Օդը։** Սեղմի՛ր անվադողերը․ դրանք գրեթե չպետք է ճկվեն։ Փափուկ անիվը վատ է արգելակում և հեշտ է ծակվում։
2. **Արգելակները։** Հրի՛ր հեծանիվն առաջ և սեղմի՛ր յուրաքանչյուր արգելակը․ անիվը պիտի կանգնի։ Լծակը չպետք է հասնի ղեկին։
3. **Շղթան։** Ոտնակները պտտի՛ր հետ․ շղթան անաղմուկ է գնում և դուրս չի ընկնում։
4. **Ղեկը։** Առջևի անիվը սեղմի՛ր ծնկներիդ արանքում և փորձի՛ր շրջել ղեկը․ այն չպետք է սահի։

Նստատեղի բարձրությունը ճիշտ է, երբ նստած կարողանում ես երկու ոտքի ծայրերով հասնել գետնին։

## Սաղավարտը

- Նստում է **ուղիղ**՝ հոնքերից երկու մատ վեր, ոչ թե ծոծրակին։
- Կողային ժապավենները ականջների տակ V են կազմում։
- Գոտին կոճկված է, և կզակի տակ մեկ-երկու մատ է տեղավորվում։
- Ուժեղ հարվածից հետո սաղավարտը փոխում են, նույնիսկ եթե ճաք չի երևում։

Հայաստանում **երթևեկելի մասով** գնացող հեծանվորդը պարտավոր է կոճկված սաղավարտ կրել։ Ռուսաստանի կանոնները հեծանվորդից դա չեն պահանջում, բայց գլուխդ այնտեղ էլ նույնն է։

## Լույսը

Մթության մեջ և վատ տեսանելիության ժամանակ հեծանվի լույսերը պետք է **միացված** լինեն։ Լավ լուծումը՝ առջևում սպիտակ անընդհատ լույս, հետևում՝ կարմիր, անիվներին՝ լուսանդրադարձիչներ։

~~~sim
safety level=care
- Արգելակները չե՞ն պահում։ Մի՛ վարիր, նույնիսկ «միայն մինչև խանութ»։
- Հավաքի՛ր բաց կապերն ու լայն փողքերը․ շղթան ներս է քաշում։
- Նախ բակում սովորի՛ր արգելակել՝ հետևի և առջևի արգելակով միասին, մեղմ։
~~~

~~~sim
sort
Կարելի՞ է ճանապարհ ընկնել։
# Գնալ | Նախ նորոգել
- Անվադողերը պինդ են, արգելակները պահում են = 1
- Արգելակի լծակը հասնում է ղեկին = 2
- Ղեկը շրջվում է, իսկ անիվը մնում է տեղում = 2
- Զանգը քերծված է, բայց հնչում է = 1
- Մթնում է, իսկ լապտերը նստած է = 2
> Քերծվածքը կարևոր չէ։ Կարևոր են արգելակը, ղեկը և լույսը։
~~~

## Առաջադրանք

Ստուգի՛ր քո հեծանիվը և գրի՛ր չորս քայլերի արդյունքը։ Եթե խնդիր ես գտել, խնդրի՛ր մեծահասակին օգնել։`,
    ru: `Велосипед это **транспортное средство**. Как только ты поехал, ты водитель: отвечаешь и за его состояние, и за людей вокруг.

## Проверка за минуту: четыре шага

1. **Воздух.** Сожми шины: они почти не должны проминаться. Мягкое колесо плохо тормозит и легко прокалывается.
2. **Тормоза.** Толкни велосипед вперёд и нажми каждый тормоз: колесо должно встать. Рычаг не должен доставать до руля.
3. **Цепь.** Покрути педали назад: цепь идёт тихо и не соскакивает.
4. **Руль.** Зажми переднее колесо коленями и попробуй повернуть руль: он не должен проскальзывать.

Седло стоит правильно, если сидя ты достаёшь до земли носками обеих ног.

## Шлем

- Сидит **ровно**, на два пальца выше бровей, а не на затылке.
- Боковые ремешки сходятся под ушами буквой V.
- Ремешок застёгнут, под подбородок проходят один-два пальца.
- После сильного удара шлем меняют, даже если трещин не видно.

В Армении велосипедист, который едет по **проезжей части**, обязан быть в застёгнутом шлеме. В России правила этого от велосипедиста не требуют, но голова там такая же.

## Свет

В темноте и при плохой видимости огни велосипеда должны быть **включены**. Хороший набор: спереди постоянный белый, сзади красный, на колёсах световозвращатели.

~~~sim
safety level=care
- Тормоза не держат? Не езди, даже «только до магазина».
- Убери шнурки и широкие штанины: их затягивает цепь.
- Сначала научись тормозить во дворе: задним и передним вместе, мягко.
~~~

~~~sim
sort
Можно ли выезжать?
# Ехать | Сначала чинить
- Шины твёрдые, тормоза держат = 1
- Рычаг тормоза достаёт до руля = 2
- Руль поворачивается, а колесо стоит = 2
- Звонок поцарапан, но звенит = 1
- Темнеет, а фонарь сел = 2
> Царапины не важны. Важны тормоза, руль и свет.
~~~

## Задание

Проверь свой велосипед и запиши итог по каждому из четырёх шагов. Если нашлась неисправность, попроси взрослого помочь.`,
  },
  [
    ask(["You press the brake and the lever touches the handlebar. What do you do?", "Սեղմում ես արգելակը, և լծակը հասնում է ղեկին։ Ի՞նչ ես անում։", "Ты нажимаешь тормоз, и рычаг достаёт до руля. Что делать?"], [["Ride more slowly than usual", "Վարում եմ սովորականից դանդաղ", "Ехать медленнее обычного"], ["Brake with my feet", "Արգելակում եմ ոտքերով", "Тормозить ногами"], ["Not ride until the brake is adjusted", "Չեմ վարում, մինչև արգելակը կարգավորվի", "Не ехать, пока тормоз не отрегулируют"]], 2, ["A lever that reaches the handlebar no longer presses the brake fully.", "Ղեկին հասնող լծակն այլևս լրիվ չի սեղմում արգելակը։", "Рычаг, упёршийся в руль, уже не прижимает тормоз полностью."]),
    ask(["How should a bicycle helmet sit?", "Ինչպե՞ս պետք է նստի հեծանվորդի սաղավարտը։", "Как должен сидеть велосипедный шлем?"], [["Level, two fingers above the eyebrows, strap buckled", "Ուղիղ, հոնքերից երկու մատ վեր, գոտին կոճկված", "Ровно, на два пальца выше бровей, ремешок застёгнут"], ["On the back of the head", "Ծոծրակին", "На затылке"], ["Loose, strap open", "Ազատ, գոտին բաց", "Свободно, с расстёгнутым ремешком"]], 0, ["A tilted or loose helmet leaves the forehead bare or flies off.", "Թեք կամ թույլ սաղավարտը բաց է թողնում ճակատը կամ թռչում գլխից։", "Сдвинутый или свободный шлем открывает лоб или слетает."]),
    ask(["In Armenia, where must a cyclist wear a buckled helmet by law?", "Հայաստանում որտե՞ղ է օրենքը հեծանվորդից պահանջում կոճկված սաղավարտ։", "Где в Армении закон требует от велосипедиста застёгнутый шлем?"], [["Only at competitions", "Միայն մրցումներին", "Только на соревнованиях"], ["When riding on the carriageway", "Երթևեկելի մասով վարելիս", "При езде по проезжей части"], ["Nowhere", "Ոչ մի տեղ", "Нигде"]], 1, ["A helmet is wise everywhere, but on the carriageway it is a duty.", "Սաղավարտը խելամիտ է ամենուր, իսկ երթևեկելի մասում պարտադիր է։", "Шлем разумен везде, а на проезжей части обязателен."]),
    ask(["When must bicycle lights be on?", "Ե՞րբ պետք է միացված լինեն հեծանվի լույսերը։", "Когда огни велосипеда должны быть включены?"], [["Only on country roads", "Միայն գյուղական ճանապարհներին", "Только на сельских дорогах"], ["Only when a car is near", "Միայն երբ մեքենա է մոտենում", "Только когда рядом машина"], ["Only in winter", "Միայն ձմռանը", "Только зимой"], ["In the dark and in poor visibility", "Մթության մեջ և վատ տեսանելիության ժամանակ", "В темноте и при плохой видимости"]], 3, ["Street lamps do not free you from this: your own light must be on.", "Փողոցի լապտերները քեզ դրանից չեն ազատում․ քո լույսը պիտի վառ լինի։", "Уличные фонари от этого не освобождают: твой свет должен гореть."]),
  ],
  35,
);

const whereToRide = lesson(
  "where-to-ride",
  ["Where you may ride at your age", "Որտեղ կարող ես վարել քո տարիքում", "Где можно ездить в твоём возрасте"],
  {
    en: ["Name the places allowed under and over 14", "Give way to pedestrians on shared paths", "Say what is forbidden to every cyclist"],
    hy: ["Անվանել մինչև 14 և 14-ից հետո թույլատրված տեղերը", "Համատեղ արահետում զիջել հետիոտնին", "Ասել, թե ինչն է արգելված բոլոր հեծանվորդներին"],
    ru: ["Называть места, разрешённые до и после 14 лет", "Уступать пешеходам на общих дорожках", "Говорить, что запрещено каждому велосипедисту"],
  },
  {
    en: `Before the age of 14 the law keeps you away from cars. The rules of Armenia and Russia are almost word for word the same here.

## Age decides

| Age | Where to ride |
|---|---|
| Under 7 | pavements, footpaths, shared paths (the walkers' side), pedestrian zones |
| 7 to 14 | pavements, footpaths, cycle paths, shared paths, pedestrian zones. **Not** the carriageway |
| Over 14 | first of all a cycle path, shared path or cycle lane |

If you are over 14 and there is no cycle path or lane, the order is: the **right edge of the carriageway**, then the verge, and only if none of these is possible, the pavement. One exception: a rider who accompanies a cyclist under 14 may use the pavement as well.

## On the pavement you are a guest

If your riding endangers or hinders walkers, you must **get off** and walk. Slow down behind people, do not ring in their ear, and leave plenty of room near doors, gates and stops.

## Forbidden to every cyclist

- riding without holding the handlebar;
- carrying a passenger if the bicycle is not made for it;
- carrying a load that gets in the way or sticks out by more than 0.5 m;
- riding across the road on a **pedestrian crossing**: get off and walk;
- turning left or making a U-turn on a road with tram lines or with more than one lane in your direction;
- holding on to a car or towing someone.

~~~sim
safety level=care
- Choose quiet streets and parks for riding, even if it is longer.
- Do not ride on motorways: bicycles are forbidden there.
- A local council may close some places to cyclists. Look at the signs.
~~~

~~~sim
sort
You are 12. May you ride here?
# Yes | No
- The cycle path in the park = 1
- The pavement, slowly = 1
- The right edge of the carriageway = 2
- A pedestrian zone, slowly = 1
- A pedestrian crossing, without getting off = 2
> Until 14, no carriageway at all.
~~~

## Practice

Draw your favourite ride. Mark which part is path, pavement or crossing, and write where you will get off and walk.`,
    hy: `Մինչև 14 տարեկան օրենքը քեզ հեռու է պահում մեքենաներից։ Այս հարցում Հայաստանի և Ռուսաստանի կանոնները գրեթե բառացի նույնն են։

## Որոշում է տարիքը

| Տարիք | Որտեղ վարել |
|---|---|
| Մինչև 7 | մայթ, հետիոտնային արահետ, հեծանվահետիոտնային արահետ (քայլողների կողմը), հետիոտնային գոտի |
| 7–14 | մայթ, հետիոտնային, հեծանվային և հեծանվահետիոտնային արահետ, հետիոտնային գոտի։ Երթևեկելի մասով՝ **ոչ** |
| 14-ից բարձր | նախ և առաջ հեծանվային կամ հեծանվահետիոտնային արահետ, հեծանվորդների գոտի |

Եթե 14-ից մեծ ես, և արահետ կամ գոտի չկա, հերթականությունն այսպիսին է՝ **երթևեկելի մասի աջ եզրը**, հետո կողնակը, և միայն եթե սրանք հնարավոր չեն, մայթը։ Կա մի բացառություն․ ով ուղեկցում է մինչև 14 տարեկան հեծանվորդի, նույնպես կարող է վարել մայթով։

## Մայթին դու հյուր ես

Եթե քո վարելը վտանգում կամ խանգարում է հետիոտներին, պարտավոր ես **իջնել** և քայլել։ Մարդկանց հետևում դանդաղի՛ր, մի՛ հնչեցրու զանգը նրանց ականջի տակ և հեռու մնա՛ դռներից, դարպասներից ու կանգառներից։

## Ինչն է արգելված բոլոր հեծանվորդներին

- վարել առանց ղեկը բռնելու,
- ուղևոր տանել, եթե հեծանիվը դրա համար նախատեսված չէ,
- տանել բեռ, որը խանգարում է կամ ավելի քան 0,5 մ դուրս է ցցվում,
- **հետիոտնային անցումով** վարելով անցնել ճանապարհը․ իջի՛ր և քայլի՛ր,
- ձախ շրջվել կամ հետադարձ կատարել տրամվայի գծերով կամ քո ուղղությամբ մեկից ավելի գոտի ունեցող ճանապարհին,
- բռնվել մեքենայից կամ մեկին քարշակել։

~~~sim
safety level=care
- Վարելու համար ընտրի՛ր հանգիստ փողոցներ ու այգիներ, նույնիսկ եթե ճանապարհն ավելի երկար է։
- Ավտոմայրուղով մի՛ վարիր․ հեծանիվներն այնտեղ արգելված են։
- Համայնքի ավագանին կարող է որոշ տեղեր փակել հեծանվորդների համար։ Նայի՛ր նշաններին։
~~~

~~~sim
sort
Դու 12 տարեկան ես։ Կարո՞ղ ես այստեղ վարել։
# Այո | Ոչ
- Այգու հեծանվային արահետը = 1
- Մայթը՝ դանդաղ = 1
- Երթևեկելի մասի աջ եզրը = 2
- Հետիոտնային գոտին՝ դանդաղ = 1
- Հետիոտնային անցումը՝ առանց իջնելու = 2
> Մինչև 14 տարեկան երթևեկելի մաս՝ ընդհանրապես ոչ։
~~~

## Առաջադրանք

Գծի՛ր քո սիրելի երթուղին։ Նշի՛ր՝ որ մասն է արահետ, մայթ կամ անցում, և գրի՛ր, թե որտեղ կիջնես ու կքայլես։`,
    ru: `До 14 лет закон держит тебя подальше от машин. Правила Армении и России здесь почти дословно совпадают.

## Решает возраст

| Возраст | Где ездить |
|---|---|
| До 7 лет | тротуар, пешеходная и велопешеходная дорожка (сторона пешеходов), пешеходная зона |
| 7–14 лет | тротуар, пешеходная, велосипедная и велопешеходная дорожка, пешеходная зона. По проезжей части **нельзя** |
| Старше 14 | прежде всего велосипедная или велопешеходная дорожка, полоса для велосипедистов |

Если тебе больше 14, а дорожки и полосы нет, порядок такой: **правый край проезжей части**, затем обочина, и только если всё это невозможно, тротуар. Есть исключение: тот, кто сопровождает велосипедиста до 14 лет, тоже может ехать по тротуару.

## На тротуаре ты гость

Если твоя езда опасна для пешеходов или мешает им, ты обязан **спешиться** и идти. За людьми сбавляй ход, не звони им в ухо и держись подальше от дверей, ворот и остановок.

## Что запрещено каждому велосипедисту

- ехать, не держась за руль;
- везти пассажира, если велосипед для этого не приспособлен;
- везти груз, который мешает или выступает больше чем на 0,5 м;
- переезжать дорогу по **пешеходному переходу**: слезь и иди;
- поворачивать налево и разворачиваться на дороге с трамвайными путями или с несколькими полосами в твоём направлении;
- цепляться за машину и буксировать кого-то.

~~~sim
safety level=care
- Выбирай тихие улицы и парки, даже если путь длиннее.
- По автомагистрали не езди: велосипеды там запрещены.
- Местные власти могут закрыть некоторые места для велосипедистов. Смотри на знаки.
~~~

~~~sim
sort
Тебе 12 лет. Можно ли здесь ехать?
# Да | Нет
- Велодорожка в парке = 1
- Тротуар, медленно = 1
- Правый край проезжей части = 2
- Пешеходная зона, медленно = 1
- Пешеходный переход, не слезая = 2
> До 14 лет никакой проезжей части.
~~~

## Задание

Нарисуй свой любимый маршрут. Отметь, где дорожка, где тротуар, где переход, и напиши, в каких местах ты спешишься.`,
  },
  [
    ask(["A 12-year-old wants to cycle to a friend. Which place is not allowed?", "12 տարեկան երեխան ուզում է հեծանվով գնալ ընկերոջ մոտ։ Ո՞ր տեղն է արգելված։", "Ребёнок 12 лет хочет поехать к другу на велосипеде. Где ехать нельзя?"], [["The pavement", "Մայթով", "По тротуару"], ["A cycle path", "Հեծանվային արահետով", "По велодорожке"], ["A shared path", "Հեծանվահետիոտնային արահետով", "По велопешеходной дорожке"], ["The right edge of the carriageway", "Երթևեկելի մասի աջ եզրով", "По правому краю проезжей части"]], 3, ["In Armenia and Russia the carriageway opens only after 14, and with conditions.", "Հայաստանում և Ռուսաստանում երթևեկելի մասը բացվում է միայն 14-ից հետո, այն էլ պայմաններով։", "В Армении и России проезжая часть открывается только после 14 лет и с условиями."]),
    ask(["You ride along the pavement and there is no room to pass an old man safely. What must you do?", "Վարում ես մայթով, և տարեց մարդու կողքով անվտանգ անցնելու տեղ չկա։ Ի՞նչ ես պարտավոր անել։", "Ты едешь по тротуару, и безопасно объехать пожилого человека негде. Что ты обязан сделать?"], [["Get off and walk", "Իջնել և քայլել", "Спешиться и идти"], ["Ring until he steps aside", "Հնչեցնել զանգը, մինչև մի կողմ քաշվի", "Звонить, пока не отойдёт"], ["Go down onto the carriageway", "Իջնել երթևեկելի մաս", "Съехать на проезжую часть"]], 0, ["If you hinder or endanger walkers, you become one yourself.", "Եթե խանգարում կամ վտանգում ես հետիոտներին, ինքդ էլ հետիոտն ես դառնում։", "Если мешаешь пешеходам или создаёшь опасность, сам становишься пешеходом."]),
    ask(["A 15-year-old finds neither a cycle path nor a cycle lane. What comes next in the order of the law?", "15 տարեկանը չի գտնում ո՛չ հեծանվային արահետ, ո՛չ հեծանվորդների գոտի։ Օրենքի հերթականությամբ ի՞նչն է հաջորդը։", "Подросток 15 лет не нашёл ни велодорожки, ни велополосы. Что дальше по порядку закона?"], [["The left edge of the carriageway", "Երթևեկելի մասի ձախ եզրը", "Левый край проезжей части"], ["The right edge of the carriageway", "Երթևեկելի մասի աջ եզրը", "Правый край проезжей части"], ["The tram lines", "Տրամվայի գծերը", "Трамвайные пути"]], 1, ["Then come the verge and, as a last resort, the pavement.", "Հետո գալիս է կողնակը, իսկ վերջին տարբերակով՝ մայթը։", "Затем обочина и лишь в крайнем случае тротуар."]),
    ask(["How may a cyclist cross at a pedestrian crossing?", "Ինչպե՞ս կարող է հեծանվորդն օգտվել հետիոտնային անցումից։", "Как велосипедисту воспользоваться пешеходным переходом?"], [["Riding fast to clear it sooner", "Արագ վարելով, որ շուտ ազատի", "Быстро проехав, чтобы скорее освободить"], ["Riding only on a green light", "Վարելով միայն կանաչի տակ", "Проехав только на зелёный"], ["On foot, wheeling the bicycle", "Ոտքով՝ հեծանիվը տանելով", "Пешком, ведя велосипед"]], 2, ["Riding there is forbidden to cyclists in both countries.", "Երկու երկրում էլ այնտեղ վարելն արգելված է։", "Ехать там запрещено в обеих странах."]),
  ],
  35,
);

const signals = lesson(
  "signs-and-hand-signals",
  ["Signs and hand signals of a cyclist", "Հեծանվորդի նշաններն ու ձեռքի ազդանշանները", "Знаки и сигналы рукой для велосипедиста"],
  {
    en: ["Read the signs about bicycles", "Show a turn and a stop with your arm", "Signal early and still give way"],
    hy: ["Կարդալ հեծանիվներին վերաբերող նշանները", "Ձեռքով ցույց տալ շրջադարձն ու կանգառը", "Ազդանշանը տալ ժամանակին և միևնույն է զիջել"],
    ru: ["Читать знаки о велосипедах", "Показывать рукой поворот и остановку", "Подавать сигнал заранее и всё равно уступать"],
  },
  {
    en: `A car has indicators. You have arms. If others know what you are going to do, they can help you; if they have to guess, they may guess wrong.

## Four signs to know

| Sign | Meaning |
|---|---|
| Blue circle with a white bicycle | Cycle path: for bicycles and mopeds |
| Blue circle with a bicycle and a person | Path shared by cyclists and walkers |
| 🚳 Red circle with a bicycle | No riding of bicycles or mopeds |
| Triangle with a red border and a bicycle | Warns drivers: a cycle path crosses the road here |

Shape and colour help again: **blue circle** means "this way", **red circle** means "no", **triangle** means "careful". An upside-down triangle means "give way", and the red eight-sided 🛑 means "stop, then look". These two are for you as well.

## Three hand signals

1. **Left turn:** left arm straight out to the side, *or* right arm bent at the elbow, hand up.
2. **Right turn:** right arm straight out to the side, *or* left arm bent at the elbow, hand up.
3. **Braking:** one arm straight up.

## How to turn

1. Look back over your shoulder.
2. Signal in good time, clearly.
3. Put the hand back on the handlebar: the turn itself is made with both hands.
4. Turn only if nobody has to brake or swerve because of you.

A signal **does not give you priority**. It says "I would like to", not "I am coming".

~~~sim
safety level=care
- Practise riding with one hand in a yard until it goes straight.
- On a bump or a slippery patch keep both hands on the handlebar: slow down and stop instead.
~~~

~~~sim
sort
What do others understand from your arm?
# Left | Right | Braking
- Left arm straight out = 1
- Right arm bent, hand up = 1
- Right arm straight out = 2
- Left arm bent, hand up = 2
- One arm straight up = 3
> The bent arm always shows the opposite side.
~~~

## Practice

With a friend: one rides slowly in a safe yard and signals, the other calls out the meaning. Ten signals without a mistake? Swap places.`,
    hy: `Մեքենան շրջադարձի լույսեր ունի, իսկ դու՝ ձեռքեր։ Եթե ուրիշները գիտեն, թե ինչ ես պատրաստվում անել, կարող են օգնել։ Եթե ստիպված են գուշակել, կարող են սխալվել։

## Չորս նշան, որ պետք է իմանաս

| Նշան | Իմաստ |
|---|---|
| Կապույտ շրջան՝ սպիտակ հեծանվով | Հեծանվային արահետ՝ հեծանիվների և մոպեդների համար |
| Կապույտ շրջան՝ հեծանվով և մարդով | Հեծանվորդների և հետիոտների ընդհանուր արահետ |
| 🚳 Կարմիր շրջան՝ հեծանվով | Հեծանիվներով և մոպեդներով երթևեկությունն արգելվում է |
| Կարմիր եզրով եռանկյուն՝ հեծանվով | Զգուշացնում է վարորդներին՝ այստեղ հեծանվային արահետը հատում է ճանապարհը |

Ձևն ու գույնը նորից օգնում են․ **կապույտ շրջանը** նշանակում է «այսպես», **կարմիր շրջանը**՝ «չի կարելի», **եռանկյունը**՝ «զգո՛ւյշ»։ Գլխիվայր եռանկյունն ասում է՝ «զիջի՛ր ճանապարհը», իսկ կարմիր ութանկյուն 🛑 նշանը՝ «կանգնի՛ր, հետո նայի՛ր»։ Այս երկուսը քեզ էլ են վերաբերում։

## Ձեռքի երեք ազդանշան

1. **Ձախ շրջադարձ․** ձախ ձեռքը ուղիղ մեկնված կողքի *կամ* աջ ձեռքը արմունկից ծալված՝ վեր։
2. **Աջ շրջադարձ․** աջ ձեռքը ուղիղ մեկնված կողքի *կամ* ձախ ձեռքը արմունկից ծալված՝ վեր։
3. **Արգելակում․** մի ձեռքը ուղիղ վեր։

## Ինչպես շրջվել

1. Ուսիդ վրայով նայի՛ր հետ։
2. Ազդանշանը տո՛ւր ժամանակին և հստակ։
3. Ձեռքը վերադարձրո՛ւ ղեկին․ բուն շրջադարձը կատարվում է երկու ձեռքով։
4. Շրջվի՛ր միայն, եթե ոչ ոք քո պատճառով ստիպված չի արգելակել կամ թեքվել։

Ազդանշանը **առավելություն չի տալիս**։ Այն ասում է՝ «կուզեի շրջվել», ոչ թե՝ «գալիս եմ»։

~~~sim
safety level=care
- Բակում վարժվի՛ր մի ձեռքով վարել, մինչև ուղիղ ստացվի։
- Անհարթ կամ սայթաքուն տեղում երկու ձեռքդ պահի՛ր ղեկին․ դանդաղի՛ր և կանգնի՛ր։
~~~

~~~sim
sort
Ի՞նչ են հասկանում ուրիշները քո ձեռքից։
# Ձախ | Աջ | Արգելակում
- Ձախ ձեռքը ուղիղ կողքի = 1
- Աջ ձեռքը ծալված՝ վեր = 1
- Աջ ձեռքը ուղիղ կողքի = 2
- Ձախ ձեռքը ծալված՝ վեր = 2
- Մի ձեռքը ուղիղ վեր = 3
> Ծալված ձեռքը միշտ հակառակ կողմն է ցույց տալիս։
~~~

## Առաջադրանք

Ընկերոջդ հետ ապահով բակում․ մեկը դանդաղ վարում է և ազդանշան տալիս, մյուսը բարձրաձայն ասում է իմաստը։ Տասը ազդանշան՝ առանց սխալի՞։ Փոխվե՛ք տեղերով։`,
    ru: `У машины есть поворотники, а у тебя руки. Если другие знают, что ты собираешься сделать, они помогут; если им приходится угадывать, они могут ошибиться.

## Четыре знака, которые надо знать

| Знак | Значение |
|---|---|
| Синий круг с белым велосипедом | Велосипедная дорожка: для велосипедов и мопедов |
| Синий круг с велосипедом и человеком | Общая дорожка для велосипедистов и пешеходов |
| 🚳 Красный круг с велосипедом | Движение на велосипедах и мопедах запрещено |
| Треугольник с красной каймой и велосипедом | Предупреждает водителей: здесь дорогу пересекает велодорожка |

Форма и цвет снова помогают: **синий круг** значит «сюда», **красный круг** «нельзя», **треугольник** «осторожно». Перевёрнутый треугольник говорит «уступи дорогу», а красный восьмиугольник 🛑 «остановись, потом смотри». Эти два относятся и к тебе.

## Три сигнала рукой

1. **Поворот налево:** левая рука вытянута в сторону *или* правая согнута в локте вверх.
2. **Поворот направо:** правая рука вытянута в сторону *или* левая согнута в локте вверх.
3. **Торможение:** одна рука поднята вверх.

## Как поворачивать

1. Посмотри назад через плечо.
2. Подай сигнал заранее и чётко.
3. Верни руку на руль: сам поворот делают двумя руками.
4. Поворачивай, только если никому не придётся из-за тебя тормозить или вилять.

Сигнал **не даёт преимущества**. Он говорит «хочу повернуть», а не «я еду».

~~~sim
safety level=care
- Учись ехать с одной рукой во дворе, пока не получится ровно.
- На кочках и скользком держи руль двумя руками: сбавь ход и остановись.
~~~

~~~sim
sort
Что поймут другие по твоей руке?
# Налево | Направо | Тормозит
- Левая рука вытянута в сторону = 1
- Правая рука согнута вверх = 1
- Правая рука вытянута в сторону = 2
- Левая рука согнута вверх = 2
- Одна рука прямо вверх = 3
> Согнутая рука всегда показывает противоположную сторону.
~~~

## Задание

Вдвоём с другом в безопасном дворе: один медленно едет и подаёт сигналы, другой вслух называет их значение. Десять подряд без ошибки? Поменяйтесь.`,
  },
  [
    ask(["A cyclist ahead holds the left arm bent at the elbow, hand up. What is about to happen?", "Առջևի հեծանվորդը ձախ ձեռքը ծալել է արմունկից՝ վեր։ Ի՞նչ է պատրաստվում անել։", "Велосипедист впереди согнул левую руку в локте вверх. Что он сделает?"], [["Turn left", "Շրջվել ձախ", "Повернёт налево"], ["Turn right", "Շրջվել աջ", "Повернёт направо"], ["Speed up", "Արագացնել", "Ускорится"]], 1, ["A bent arm shows the opposite side.", "Ծալված ձեռքը ցույց է տալիս հակառակ կողմը։", "Согнутая рука показывает противоположную сторону."]),
    ask(["You have signalled a left turn. Does it give you priority?", "Ձախ շրջադարձի ազդանշան ես տվել։ Սա քեզ առավելություն տալի՞ս է։", "Ты подал сигнал левого поворота. Даёт ли это преимущество?"], [["Yes, always", "Այո, միշտ", "Да, всегда"], ["Yes, if the arm is straight", "Այո, եթե ձեռքն ուղիղ է", "Да, если рука прямая"], ["No, it only tells others what I plan", "Ոչ, միայն հայտնում է մտադրությունս", "Нет, он лишь сообщает о намерении"]], 2, ["You still have to make sure that nobody is hindered.", "Միևնույն է, պետք է համոզվես, որ ոչ ոքի չես խանգարում։", "Всё равно нужно убедиться, что никому не мешаешь."]),
    ask(["What does a red circle with a bicycle inside mean?", "Ի՞նչ է նշանակում կարմիր շրջանը, որի մեջ հեծանիվ է։", "Что означает красный круг с велосипедом внутри?"], [["Riding bicycles is forbidden", "Հեծանվով երթևեկությունն արգելվում է", "Движение на велосипедах запрещено"], ["Parking for bicycles", "Հեծանիվների կայանատեղի", "Стоянка для велосипедов"], ["Only bicycles may ride here", "Այստեղ կարող են գնալ միայն հեծանիվները", "Ехать могут только велосипеды"]], 0, ["The path for bicycles is marked by a blue circle.", "Հեծանվային արահետը նշվում է կապույտ շրջանով։", "Велодорожку обозначает синий круг."]),
    ask(["What do you do before signalling a turn?", "Ի՞նչ ես անում շրջադարձի ազդանշան տալուց առաջ։", "Что нужно сделать перед сигналом поворота?"], [["Close one eye", "Փակում եմ մի աչքս", "Закрыть один глаз"], ["Speed up", "Արագացնում եմ", "Разогнаться"], ["Let go of the handlebar with both hands", "Բաց եմ թողնում ղեկը երկու ձեռքով", "Отпустить руль обеими руками"], ["Look back over the shoulder", "Ուսիս վրայով նայում եմ հետ", "Посмотреть назад через плечо"]], 3, ["You have to know who is behind before you change direction.", "Ուղղությունը փոխելուց առաջ պետք է իմանաս, թե ով է հետևումդ։", "Прежде чем менять направление, надо знать, кто позади."]),
  ],
  35,
);

const junctions = lesson(
  "bike-at-junctions",
  ["Junctions and blind spots", "Խաչմերուկներ և կույր գոտիներ", "Перекрёстки и слепые зоны"],
  {
    en: ["Decide who goes first at a simple junction", "Cross a road from a cycle path", "Stay out of a truck's blind spot"],
    hy: ["Որոշել, թե ով է առաջինն անցնում պարզ խաչմերուկում", "Հեծանվային արահետից հատել ճանապարհը", "Չընկնել բեռնատարի կույր գոտի"],
    ru: ["Определять, кто едет первым на простом перекрёстке", "Пересекать дорогу с велодорожки", "Не попадать в слепую зону грузовика"],
  },
  {
    en: `At a junction the paths of different people cross, and that is where a cyclist needs the clearest head.

## Who goes first?

Ask the questions in this order:

1. Is there a **police officer** or a **traffic light**? Follow them.
2. No? Look for **signs**. "Give way" or "Stop" facing you: let the others pass. A yellow diamond: you are on the main road.
3. No signs, equal roads? Give way to the vehicle coming **from the right**.

A bicycle on the carriageway is an ordinary vehicle here: the same rules hold for it as for a car.

## When the cycle path crosses a road

Outside a junction, where a cycle path crosses a road without a light, the **cyclist gives way** to the vehicles on the road. At a junction a driver who turns off the road must give way to cyclists riding along the cycle path. But check: does the driver see you?

## The blind spot

The driver of a truck or a bus sits high and does not see what is close to the cab, along the right side and right behind. When such a vehicle turns right, its rear wheels cut the corner and pass much closer to the kerb than the front ones.

- Never squeeze between a truck and the kerb.
- At a light, stop well **behind** the truck or far enough ahead, where the driver sees you.
- If you cannot see the driver's face in the mirror, the driver cannot see you.

~~~sim
safety level=care
- Afraid of a junction? Get off and cross on foot like a pedestrian. Good riders do this too.
- Priority is worth nothing if the other person has not noticed you: slow down anyway.
~~~

~~~sim
sort
You are riding a bicycle. Who goes first?
# You | The other
- Equal roads, the car comes from your left = 1
- Equal roads, the car comes from your right = 2
- You face the "Give way" sign = 2
- Your cycle path crosses a road outside a junction, a car is coming = 2
- A car turns off the road across the cycle path you ride on at a junction = 1
> And even when it is "you", make sure the driver has seen you.
~~~

## Practice

Choose a junction near your home. Stand on the pavement with an adult for ten minutes and decide for each vehicle, before it moves, who should go first. Did the drivers do the same?`,
    hy: `Խաչմերուկում հատվում են տարբեր մարդկանց ճանապարհները, և հենց այստեղ հեծանվորդին պետք է ամենապարզ գլուխը։

## Ո՞վ է առաջինը

Հարցերը տո՛ւր այս հերթականությամբ․

1. **Կարգավորող** կամ **լուսացույց** կա՞։ Հետևի՛ր նրանց։
2. Չկա՞։ Փնտրի՛ր **նշաններ**։ Եթե քո դիմաց «Զիջեք ճանապարհը» կամ «Կանգ» նշանն է, թո՛ղ մյուսներն անցնեն։ Դեղին շեղանկյունը նշանակում է, որ գլխավոր ճանապարհին ես։
3. Նշաններ չկան, ճանապարհները հավասարազո՞ր են։ Զիջի՛ր **աջից** մոտեցող տրանսպորտային միջոցին։

Երթևեկելի մասում հեծանիվը սովորական տրանսպորտային միջոց է․ նրա համար գործում են նույն կանոնները, ինչ մեքենայի։

## Երբ հեծանվային արահետը հատում է ճանապարհը

Խաչմերուկից դուրս, որտեղ արահետը հատում է ճանապարհը առանց լուսացույցի, **զիջում է հեծանվորդը**։ Իսկ խաչմերուկում ճանապարհից շրջվող վարորդը պարտավոր է զիջել արահետով գնացող հեծանվորդներին։ Բայց ստուգի՛ր՝ վարորդը քեզ տեսնո՞ւմ է։

## Կույր գոտին

Բեռնատարի կամ ավտոբուսի վարորդը բարձր է նստած և չի տեսնում, թե ինչ կա խցիկի մոտ, աջ կողքի երկայնքով և անմիջապես հետևում։ Երբ այդպիսի մեքենան աջ է շրջվում, հետևի անիվները կտրում են անկյունը և եզրաքարին շատ ավելի մոտ են անցնում, քան առջևինները։

- Երբեք մի՛ խցկվիր բեռնատարի և եզրաքարի արանքը։
- Լուսացույցի մոտ կանգնի՛ր բեռնատարից բավական **հետ** կամ այնքան առաջ, որ վարորդը քեզ տեսնի։
- Եթե հայելու մեջ չես տեսնում վարորդի դեմքը, նա էլ քեզ չի տեսնում։

~~~sim
safety level=care
- Վախենո՞ւմ ես խաչմերուկից։ Իջի՛ր և անցի՛ր ոտքով՝ հետիոտնի պես։ Լավ հեծանվորդներն էլ են այդպես անում։
- Առավելությունը ոչինչ չարժե, եթե դիմացինը քեզ չի նկատել․ միևնույն է, դանդաղի՛ր։
~~~

~~~sim
sort
Դու հեծանիվ ես վարում։ Ո՞վ է առաջինն անցնում։
# Դու | Մյուսը
- Հավասարազոր ճանապարհներ, մեքենան գալիս է ձախից = 1
- Հավասարազոր ճանապարհներ, մեքենան գալիս է աջից = 2
- Քո դիմաց «Զիջեք ճանապարհը» նշանն է = 2
- Արահետդ հատում է ճանապարհը խաչմերուկից դուրս, մեքենա է գալիս = 2
- Խաչմերուկում մեքենան շրջվում է՝ հատելով քո հեծանվային արահետը = 1
> Եվ նույնիսկ երբ «դու» ես առաջինը, համոզվի՛ր, որ վարորդը քեզ տեսել է։
~~~

## Առաջադրանք

Ընտրի՛ր տանդ մոտի մի խաչմերուկ։ Մեծահասակի հետ տասը րոպե կանգնի՛ր մայթին և, մինչև մեքենաների շարժվելը, որոշի՛ր, թե ով պետք է առաջինն անցնի։ Վարորդներն էլ այդպե՞ս վարվեցին։`,
    ru: `На перекрёстке пересекаются пути разных людей, и именно здесь велосипедисту нужна самая ясная голова.

## Кто первый?

Задавай вопросы в таком порядке:

1. Есть **регулировщик** или **светофор**? Слушайся их.
2. Нет? Ищи **знаки**. Перед тобой «Уступите дорогу» или «Стоп»: пропусти остальных. Жёлтый ромб: ты на главной дороге.
3. Знаков нет, дороги равнозначные? Уступи тому, кто приближается **справа**.

На проезжей части велосипед обычное транспортное средство: для него действуют те же правила, что и для машины.

## Когда велодорожка пересекает дорогу

Вне перекрёстка, там, где велодорожка пересекает дорогу без светофора, **уступает велосипедист**. А на перекрёстке водитель, который сворачивает с дороги, обязан уступить велосипедистам на велодорожке. Но проверь: видит ли он тебя?

## Слепая зона

Водитель грузовика или автобуса сидит высоко и не видит того, что рядом с кабиной, вдоль правого борта и сразу позади. Когда такая машина поворачивает направо, задние колёса срезают угол и проходят намного ближе к бордюру, чем передние.

- Никогда не протискивайся между грузовиком и бордюром.
- У светофора встань заметно **позади** грузовика или настолько впереди, чтобы водитель тебя видел.
- Не видишь лица водителя в зеркале? Он тоже тебя не видит.

~~~sim
safety level=care
- Страшно на перекрёстке? Слезь и перейди, как пешеход. Так делают и хорошие велосипедисты.
- Преимущество ничего не стоит, если тебя не заметили: всё равно притормози.
~~~

~~~sim
sort
Ты едешь на велосипеде. Кто проезжает первым?
# Ты | Другой
- Равнозначные дороги, машина слева = 1
- Равнозначные дороги, машина справа = 2
- Перед тобой знак «Уступите дорогу» = 2
- Твоя велодорожка пересекает дорогу вне перекрёстка, едет машина = 2
- На перекрёстке машина сворачивает через твою велодорожку = 1
> И даже когда первый ты, убедись, что водитель тебя увидел.
~~~

## Задание

Выбери перекрёсток рядом с домом. Постой со взрослым на тротуаре десять минут и для каждой машины заранее решай, кто должен ехать первым. Поступали ли водители так же?`,
  },
  [
    ask(["Two equal roads cross, there are no signs or lights. A cyclist aged 16 sees a car approaching from the right. Who gives way?", "Հատվում են երկու հավասարազոր ճանապարհ, նշան և լուսացույց չկա։ 16-ամյա հեծանվորդը տեսնում է աջից մոտեցող մեքենա։ Ո՞վ է զիջում։", "Пересекаются две равнозначные дороги, знаков и светофора нет. Велосипедист 16 лет видит машину справа. Кто уступает?"], [["The car, because a bicycle is lighter", "Մեքենան, որովհետև հեծանիվը թեթև է", "Машина, потому что велосипед легче"], ["The one who is slower", "Ով ավելի դանդաղ է", "Тот, кто медленнее"], ["The cyclist", "Հեծանվորդը", "Велосипедист"]], 2, ["At equal roads everyone gives way to the vehicle on the right.", "Հավասարազոր ճանապարհներին բոլորը զիջում են աջից մոտեցողին։", "На равнозначных дорогах каждый уступает тому, кто справа."]),
    ask(["Why is it dangerous to stop beside the right side of a truck at a light?", "Ինչո՞ւ է վտանգավոր լուսացույցի մոտ կանգնել բեռնատարի աջ կողքին։", "Почему опасно вставать справа вплотную к грузовику у светофора?"], [["The driver may not see you, and the rear wheels cut the corner", "Վարորդը կարող է քեզ չտեսնել, իսկ հետևի անիվները կտրում են անկյունը", "Водитель может тебя не видеть, а задние колёса срезают угол"], ["Trucks are always slow", "Բեռնատարները միշտ դանդաղ են", "Грузовики всегда медленные"], ["The light changes later there", "Այնտեղ լույսն ուշ է փոխվում", "Там позже переключается сигнал"]], 0, ["In a right turn the truck closes the gap next to the kerb.", "Աջ շրջվելիս բեռնատարը փակում է եզրաքարի մոտի տեղը։", "Поворачивая направо, грузовик закрывает место у бордюра."]),
    ask(["A cycle path crosses a road outside a junction, and there is no light. Who gives way in Armenia?", "Հեծանվային արահետը խաչմերուկից դուրս հատում է ճանապարհը, լուսացույց չկա։ Ո՞վ է զիջում Հայաստանում։", "Велодорожка пересекает дорогу вне перекрёстка, светофора нет. Кто уступает в Армении?"], [["Whoever comes first", "Ով առաջինն է հասնում", "Кто первый подъехал"], ["The cyclist gives way to vehicles on the road", "Հեծանվորդը զիջում է ճանապարհով երթևեկողներին", "Велосипедист уступает транспорту на дороге"], ["The cars give way to the cyclist", "Մեքենաները զիջում են հեծանվորդին", "Машины уступают велосипедисту"]], 1, ["At such a crossing the duty lies on the cyclist.", "Այդպիսի հատման տեղում պարտականությունը հեծանվորդինն է։", "На таком пересечении обязанность лежит на велосипедисте."]),
    ask(["The light is not working. What do you look for next?", "Լուսացույցը չի աշխատում։ Հաջորդը ի՞նչ ես փնտրում։", "Светофор не работает. На что смотреть дальше?"], [["The size of the cars", "Մեքենաների չափը", "На размер машин"], ["The fastest vehicle", "Ամենաարագ մեքենան", "На самую быструю машину"], ["Houses with numbers", "Շենքերի համարները", "На номера домов"], ["The priority signs", "Առավելության նշանները", "На знаки приоритета"]], 3, ["Without a working light, signs decide; without signs, the rule of the right.", "Առանց լուսացույցի որոշում են նշանները, իսկ առանց նշանների՝ աջ կողմի կանոնը։", "Без светофора решают знаки, а без знаков правило правой руки."]),
  ],
  35,
);

const conditions = lesson(
  "night-rain-group",
  ["Night, rain and riding together", "Գիշեր, անձրև և խմբով վարել", "Ночь, дождь и езда группой"],
  {
    en: ["Ride so that you can stop in rain", "Pass parked cars at a safe distance", "Ride in a group in single file"],
    hy: ["Անձրևին վարել այնպես, որ հասցնես կանգնել", "Կայանված մեքենաների կողքով անցնել ապահով հեռավորությամբ", "Խմբով վարել մեկ շարքով"],
    ru: ["В дождь ехать так, чтобы успеть остановиться", "Объезжать стоящие машины на безопасном расстоянии", "Ехать группой в один ряд"],
  },
  {
    en: `The rules stay the same all year. The road does not.

## Rain and wet leaves

- On the first minutes of rain the road is especially slippery: water mixes with dust and oil.
- Metal covers, tram rails, painted lines and wet leaves slide like soap. Ride over them **straight**, without braking or turning.
- Cross rails at close to a right angle, or the wheel falls into the groove.
- Wet rim brakes grip later: brake earlier and softly.

## Dark

Lights on, reflective things on. Do not look into the headlamps of an oncoming car: look at the right edge of your path. If you are blinded, slow down and stop.

## Parked cars

A driver may open a door without looking. Keep about a metre and a half away: a door is roughly a metre wide. Someone sitting at the wheel or brake lights that have just gone off are a warning.

## A group

On the carriageway cyclists ride **in single file** along the right edge. A column is divided into groups of ten, with 80–100 metres between the groups, so that cars can overtake. (A column in two rows is allowed only if the bicycles are no wider than 0.75 m.) Remember: under 14, a group rides only on pavements and paths.

- The most experienced ride first and last.
- Keep at least a bicycle's length between you, more when going down a hill.
- The first calls out: "Hole!", "Car!", "Stopping!"

~~~sim
safety level=care
- Thunderstorm, ice or strong wind? Leave the bicycle at home or walk it.
- Going downhill, brake before you pick up speed, not in the bend.
- No earphones on the road: you must hear what comes from behind.
~~~

~~~sim
sort
A good habit or a risk?
# Good habit | Risk
- Crossing rails at a right angle = 1
- Riding close to parked cars = 2
- Braking on a wet metal cover = 2
- Riding in single file = 1
- Riding side by side to chat = 2
> On the road predictable beats fast.
~~~

## Practice

In a safe empty yard mark a line. Ride at a calm speed, start braking at the line and measure your stopping distance. Pour water on the ground and repeat gently. How many times longer did it become?`,
    hy: `Կանոններն ամբողջ տարին նույնն են։ Ճանապարհը՝ ոչ։

## Անձրև և թաց տերևներ

- Անձրևի առաջին րոպեներին ճանապարհը հատկապես սայթաքուն է․ ջուրը խառնվում է փոշուն և յուղին։
- Մետաղե կափարիչները, տրամվայի գծերը, ներկված գծերն ու թաց տերևները օճառի պես սահում են։ Անցի՛ր դրանց վրայով **ուղիղ**, առանց արգելակելու կամ շրջվելու։
- Ռելսերը հատի՛ր գրեթե ուղղահայաց, այլապես անիվը կընկնի ակոսի մեջ։
- Թաց արգելակն ուշ է բռնում․ արգելակի՛ր ավելի շուտ և մեղմ։

## Մութ

Լույսերը՝ միացված, լուսանդրադարձիչները՝ վրադ։ Մի՛ նայիր դիմացից եկող մեքենայի լապտերներին, նայի՛ր քո ճանապարհի աջ եզրին։ Եթե լույսը շլացրել է քեզ, դանդաղի՛ր և կանգնի՛ր։

## Կայանված մեքենաներ

Վարորդը կարող է դուռը բացել առանց նայելու։ Պահի՛ր մոտ մեկուկես մետր հեռավորություն․ դռան լայնքը մոտավորապես մեկ մետր է։ Ղեկին նստած մարդը կամ նոր հանգած արգելակի լույսերը նախազգուշացում են։

## Խումբը

Երթևեկելի մասում հեծանվորդները գնում են աջ եզրով, **մեկ շարքով**։ Շարասյունը բաժանվում է տասնական հոգու խմբերի՝ իրարից 80–100 մետր հեռու, որպեսզի մեքենաները կարողանան վազանցել։ (Երկու շարքը թույլատրվում է միայն, եթե հեծանիվների լայնությունը 0,75 մ-ից ավելի չէ։) Հիշի՛ր՝ մինչև 14 տարեկանների խումբը վարում է միայն մայթերով ու արահետներով։

- Ամենափորձառուները գնում են առաջինն ու վերջինը։
- Իրար միջև թողե՛ք առնվազն մեկ հեծանվի երկարություն, իսկ վայրէջքի ժամանակ՝ ավելի շատ։
- Առաջինը բարձրաձայնում է՝ «Փո՛ս», «Մեքենա՛», «Կանգնո՛ւմ եմ»։

~~~sim
safety level=care
- Ամպրո՞պ է, սառո՞ւյց, ուժեղ քամի՞։ Հեծանիվը թո՛ղ տանը կամ տա՛ր ձեռքով։
- Վայրէջքին արգելակի՛ր նախքան արագություն հավաքելը, ոչ թե շրջադարձին։
- Ճանապարհին առանց ականջակալների․ պետք է լսես, թե ինչ է գալիս հետևից։
~~~

~~~sim
sort
Լավ սովորությո՞ւն է, թե՞ վտանգ։
# Լավ սովորություն | Վտանգ
- Ռելսերը հատել ուղղահայաց = 1
- Վարել կայանված մեքենաներին կպած = 2
- Արգելակել թաց մետաղե կափարիչի վրա = 2
- Գնալ մեկ շարքով = 1
- Գնալ կողք կողքի, որ զրուցես = 2
> Ճանապարհին կանխատեսելին ավելի լավ է, քան արագը։
~~~

## Առաջադրանք

Դատարկ, ապահով բակում գիծ քաշի՛ր։ Վարի՛ր հանգիստ արագությամբ, գծի մոտ սկսի՛ր արգելակել և չափի՛ր կանգառի ճանապարհը։ Գետինը ջրի՛ր և զգույշ կրկնի՛ր։ Քանի՞ անգամ երկարեց։`,
    ru: `Правила весь год одни и те же. Дорога нет.

## Дождь и мокрые листья

- В первые минуты дождя дорога особенно скользкая: вода смешивается с пылью и маслом.
- Люки, трамвайные рельсы, краска разметки и мокрые листья скользят, как мыло. Проезжай по ним **прямо**, не тормози и не поворачивай.
- Рельсы пересекай почти под прямым углом, иначе колесо провалится в жёлоб.
- Мокрые ободные тормоза схватывают позже: тормози раньше и мягко.

## Темнота

Свет включён, световозвращатели на тебе. Не смотри на фары встречной машины, смотри на правый край своего пути. Ослепило? Сбавь ход и остановись.

## Стоящие машины

Водитель может открыть дверь не глядя. Держись примерно в полутора метрах: дверь шириной около метра. Человек за рулём или только что погасшие стоп-сигналы предупреждают об этом.

## Группа

По проезжей части велосипедисты едут вдоль правого края **в один ряд**. Колонну делят на группы по десять человек, между группами 80–100 метров, чтобы машины могли обгонять. (Два ряда разрешены, только если велосипеды не шире 0,75 м.) Помни: до 14 лет группа едет только по тротуарам и дорожкам.

- Самые опытные едут первым и последним.
- Между вами не меньше длины велосипеда, на спуске больше.
- Первый предупреждает вслух: «Яма!», «Машина!», «Стою!»

~~~sim
safety level=care
- Гроза, лёд или сильный ветер? Оставь велосипед дома или веди руками.
- На спуске тормози до того, как разогнался, а не в повороте.
- На дороге без наушников: нужно слышать, что едет сзади.
~~~

~~~sim
sort
Хорошая привычка или риск?
# Хорошая привычка | Риск
- Пересекать рельсы под прямым углом = 1
- Ехать вплотную к стоящим машинам = 2
- Тормозить на мокром люке = 2
- Ехать в один ряд = 1
- Ехать рядом, чтобы болтать = 2
> На дороге предсказуемость лучше скорости.
~~~

## Задание

В пустом безопасном дворе проведи черту. Поезжай спокойно, начни тормозить у черты и измерь тормозной путь. Полей землю водой и осторожно повтори. Во сколько раз путь стал длиннее?`,
  },
  [
    ask(["How should a cyclist cross wet tram rails?", "Ինչպե՞ս պետք է հեծանվորդը հատի թաց տրամվայի ռելսերը։", "Как велосипедисту пересекать мокрые трамвайные рельсы?"], [["Almost at a right angle, without braking", "Գրեթե ուղղահայաց, առանց արգելակելու", "Почти под прямым углом, не тормозя"], ["Along the groove", "Ակոսի երկայնքով", "Вдоль жёлоба"], ["Braking hard with the front wheel", "Կտրուկ արգելակելով առջևի անիվով", "Резко тормозя передним колесом"]], 0, ["At a small angle the wheel slips or drops into the groove.", "Փոքր անկյան տակ անիվը սահում է կամ ընկնում ակոսը։", "Под острым углом колесо скользит или попадает в жёлоб."]),
    ask(["Why keep about a metre and a half from parked cars?", "Ինչո՞ւ պետք է կայանված մեքենաներից մոտ մեկուկես մետր հեռու մնալ։", "Зачем держаться примерно в полутора метрах от стоящих машин?"], [["To ride faster", "Որ ավելի արագ վարես", "Чтобы ехать быстрее"], ["So as not to scratch the paint", "Որ ներկը չքերծես", "Чтобы не поцарапать краску"], ["A door may open suddenly", "Դուռը կարող է հանկարծ բացվել", "Дверь может внезапно открыться"]], 2, ["An open door takes up roughly a metre of the road.", "Բաց դուռը ճանապարհից մոտ մեկ մետր է գրավում։", "Открытая дверь занимает примерно метр дороги."]),
    ask(["How do cyclists over 14 ride in a small group on the carriageway?", "Ինչպե՞ս են 14-ից մեծ հեծանվորդները փոքր խմբով գնում երթևեկելի մասով։", "Как небольшая группа велосипедистов старше 14 лет едет по проезжей части?"], [["Three abreast", "Երեքով կողք կողքի", "Втроём в ряд"], ["In single file along the right edge", "Մեկ շարքով՝ աջ եզրով", "В один ряд вдоль правого края"], ["In the middle of the road", "Ճանապարհի մեջտեղով", "Посередине дороги"]], 1, ["Single file lets cars pass and keeps everyone predictable.", "Մեկ շարքը մեքենաներին անցնելու տեղ է տալիս, և բոլորը կանխատեսելի են։", "Один ряд даёт машинам проехать и делает всех предсказуемыми."]),
    ask(["An oncoming car's headlamps blind you at night. What do you do?", "Գիշերը դիմացից եկող մեքենայի լապտերները կուրացնում են քեզ։ Ի՞նչ ես անում։", "Ночью тебя ослепили фары встречной машины. Что делать?"], [["Speed up to pass sooner", "Արագացնում եմ, որ շուտ անցնեմ", "Ускориться, чтобы быстрее разъехаться"], ["Turn left", "Շրջվում եմ ձախ", "Свернуть влево"], ["Close my eyes and go on", "Փակում եմ աչքերս և շարունակում", "Закрыть глаза и ехать дальше"], ["Slow down, keep to the right and stop if needed", "Դանդաղում եմ, մնում աջում և, եթե պետք է, կանգնում", "Сбавить ход, держаться правее и при необходимости остановиться"]], 3, ["Riding blind means riding into the unknown.", "Կուրացած վարելը նշանակում է գնալ դեպի անհայտություն։", "Ехать вслепую значит ехать в неизвестность."]),
  ],
  35,
);

const scooterRules = lesson(
  "e-scooter-rules",
  ["Electric scooter: what the law says", "Էլեկտրական սկուտեր․ ինչ է ասում օրենքը", "Электросамокат: что говорит закон"],
  {
    en: ["State the age and speed limits in Armenia and Russia", "Know where a scooter may go", "Say no to a passenger"],
    hy: ["Ասել տարիքի և արագության սահմանները Հայաստանում և Ռուսաստանում", "Իմանալ, թե որտեղ կարելի է վարել սկուտերը", "Մերժել երկրորդ ուղևորին"],
    ru: ["Называть ограничения по возрасту и скорости в Армении и России", "Знать, где можно ехать на самокате", "Отказывать пассажиру"],
  },
  {
    en: `An electric scooter looks like a toy, but in the law of both countries it is a **means of personal mobility**, that is, a vehicle with its own rules. These rules have been changing quickly, so check them again before every season.

## Armenia, from 1 January 2027

| Question | Answer |
|---|---|
| Age | from **16**; younger riders only in places set by the local council, with the person who gave them the scooter watching |
| Speed | up to **25 km/h**; up to **10 km/h** on pavements, footpaths and paths shared with pedestrians |
| Where | cycle path, shared path or cycle lane first; then the pavement; then the verge; the right edge of the carriageway only as a last resort and with brakes, bell, lights and reflectors |
| Never | outside towns and villages, in tunnels, on a wet or snowy surface |

## Russia

Up to 1 March 2027 riders from 7 to 14 may use pavements and paths, and from 14 also cycle lanes. **From 1 March 2027** people under 16 may not ride electric scooters in public places at all. The limit is **25 km/h**.

## The same everywhere

- **One** scooter, **one** person: no passengers.
- Pedestrians always have priority. If you hinder them, slow to walking pace or get off.
- Over a pedestrian crossing you **walk**.
- Hands stay on the handlebar.

~~~sim
safety level=ask
- Under 16? A simple kick scooter in a park is a good choice: no motor, and lots of fun.
- Do not ride on an adult's rental account: the answer for an accident falls on you and on them.
- A helmet is not demanded of every rider by law, but put one on every time.
~~~

~~~sim
sort
Armenia, 2027. Allowed for a 16-year-old?
# Allowed | Not allowed
- 20 km/h on a cycle path = 1
- 20 km/h on the pavement = 2
- Two friends on one scooter = 2
- Walking the scooter over a crossing = 1
- A ride on a wet road after rain = 2
> On the pavement the limit is 10 km/h.
~~~

## Practice

Ask at home which rules your family thought were true. Make a two-column list: "we thought" and "the law says".`,
    hy: `Էլեկտրական սկուտերը խաղալիքի է նման, բայց երկու երկրների օրենքներում էլ այն **անհատական շարժունակության միջոց** է, այսինքն՝ տրանսպորտային միջոց՝ իր կանոններով։ Այդ կանոնները վերջերս արագ են փոխվում, ուստի ամեն սեզոնից առաջ նորից ստուգի՛ր։

## Հայաստան՝ 2027 թվականի հունվարի 1-ից

| Հարց | Պատասխան |
|---|---|
| Տարիք | **16**-ից․ ավելի փոքրերը՝ միայն համայնքի ավագանու սահմանած վայրերում, և նրանց պետք է հսկի սկուտերը տվողը |
| Արագություն | մինչև **25 կմ/ժ**, իսկ մայթին, հետիոտնային և հեծանվահետիոտնային արահետներին՝ մինչև **10 կմ/ժ** |
| Որտեղ | նախ հեծանվային կամ հեծանվահետիոտնային արահետ կամ հեծանվորդների գոտի, հետո մայթ, հետո կողնակ․ երթևեկելի մասի աջ եզրը՝ միայն վերջին տարբերակով և եթե կան արգելակ, ձայնային ազդանշան, լույս և լուսանդրադարձիչներ |
| Երբեք | բնակավայրից դուրս, թունելում, թաց կամ ձյունոտ ծածկույթի վրա |

## Ռուսաստան

Մինչև 2027 թվականի մարտի 1-ը 7–14 տարեկանները կարող են վարել մայթերով ու արահետներով, իսկ 14-ից՝ նաև հեծանվորդների գոտիով։ **2027 թվականի մարտի 1-ից** մինչև 16 տարեկաններին հանրային վայրերում էլեկտրական սկուտեր վարել ընդհանրապես չի թույլատրվում։ Սահմանը **25 կմ/ժ** է։

## Ամենուր նույնը

- **Մեկ** սկուտեր՝ **մեկ** մարդ, առանց ուղևորի։
- Հետիոտնը միշտ առավելություն ունի։ Եթե խանգարում ես, իջեցրո՛ւ արագությունը մինչև քայլի արագություն կամ իջի՛ր։
- Հետիոտնային անցումով **քայլում** ես։
- Ձեռքերը մնում են ղեկին։

~~~sim
safety level=ask
- 16-ից փո՞քր ես։ Այգում սովորական, առանց շարժիչի սկուտերը լավ ընտրություն է․ շարժիչ չկա, իսկ հաճույքը շատ է։
- Մի՛ վարիր մեծահասակի հաշվով վարձված սկուտեր․ վթարի դեպքում պատասխան եք տալու և՛ դու, և՛ նա։
- Օրենքը սաղավարտ ամեն վարողից չի պահանջում, բայց դի՛ր այն ամեն անգամ։
~~~

~~~sim
sort
Հայաստան, 2027 թվական։ 16 տարեկանին թույլատրվա՞ծ է։
# Թույլատրված է | Թույլատրված չէ
- 20 կմ/ժ՝ հեծանվային արահետով = 1
- 20 կմ/ժ՝ մայթով = 2
- Երկու ընկեր՝ մեկ սկուտերի վրա = 2
- Սկուտերը ձեռքով տանել անցումով = 1
- Վարել անձրևից հետո՝ թաց ճանապարհին = 2
> Մայթին սահմանը 10 կմ/ժ է։
~~~

## Առաջադրանք

Տանը հարցրո՛ւ, թե ձեր ընտանիքում որ կանոններն էին ճիշտ համարում։ Կազմի՛ր երկու սյունակ՝ «կարծում էինք» և «օրենքն ասում է»։`,
    ru: `Электросамокат похож на игрушку, но в законах обеих стран это **средство индивидуальной мобильности**, то есть транспорт со своими правилами. Правила в последнее время быстро меняются, поэтому перед каждым сезоном проверяй их заново.

## Армения, с 1 января 2027 года

| Вопрос | Ответ |
|---|---|
| Возраст | с **16 лет**; младшим только в местах, которые определил совет общины, под присмотром того, кто дал самокат |
| Скорость | до **25 км/ч**, а на тротуаре, пешеходной и велопешеходной дорожке до **10 км/ч** |
| Где | сначала велосипедная или велопешеходная дорожка или велополоса, затем тротуар, затем обочина; правый край проезжей части только в крайнем случае и при наличии тормоза, звукового сигнала, света и световозвращателей |
| Никогда | вне населённых пунктов, в тоннелях, по мокрому или заснеженному покрытию |

## Россия

До 1 марта 2027 года с 7 до 14 лет можно ехать по тротуарам и дорожкам, а с 14 и по велополосе. **С 1 марта 2027 года** тем, кому нет 16, ездить на электросамокате в общественных местах вообще нельзя. Предел скорости **25 км/ч**.

## Везде одинаково

- **Один** самокат, **один** человек: без пассажиров.
- У пешехода всегда приоритет. Мешаешь ему? Снизь скорость до шага или сойди.
- По пешеходному переходу **идёшь пешком**.
- Руки остаются на руле.

~~~sim
safety level=ask
- Ещё нет 16? Обычный самокат без мотора в парке хороший выбор: мотора нет, а удовольствия много.
- Не бери самокат в прокат через аккаунт взрослого: за аварию отвечать и тебе, и ему.
- Закон не требует шлема от каждого, но надевай его каждый раз.
~~~

~~~sim
sort
Армения, 2027 год. Можно ли это 16-летнему?
# Можно | Нельзя
- 20 км/ч по велодорожке = 1
- 20 км/ч по тротуару = 2
- Двое друзей на одном самокате = 2
- Провести самокат по переходу руками = 1
- Поездка по мокрой дороге после дождя = 2
> На тротуаре предел 10 км/ч.
~~~

## Задание

Спроси дома, какие правила у вас считали верными. Составь две колонки: «мы думали» и «закон говорит».`,
  },
  [
    ask(["From 1 January 2027, from what age may one ride an electric scooter on cycle paths in Armenia?", "2027 թվականի հունվարի 1-ից քանի՞ տարեկանից կարելի է Հայաստանում էլեկտրական սկուտեր վարել հեծանվային արահետներով։", "С 1 января 2027 года со скольких лет в Армении можно ездить на электросамокате по велодорожкам?"], [["From 10", "10-ից", "С 10"], ["From 16", "16-ից", "С 16"], ["From 21", "21-ից", "С 21"]], 1, ["Younger riders may use them only in places set by the local council.", "Ավելի փոքրերը կարող են վարել միայն համայնքի ավագանու սահմանած վայրերում։", "Младшим можно ездить только в местах, определённых советом общины."]),
    ask(["What is the scooter speed limit on a pavement in Armenia from 2027?", "Ո՞րն է սկուտերի արագության սահմանը մայթին Հայաստանում 2027 թվականից։", "Какой предел скорости самоката на тротуаре в Армении с 2027 года?"], [["10 km/h", "10 կմ/ժ", "10 км/ч"], ["25 km/h", "25 կմ/ժ", "25 км/ч"], ["40 km/h", "40 կմ/ժ", "40 км/ч"]], 0, ["25 km/h is the general limit; next to walkers it is 10.", "25 կմ/ժ-ն ընդհանուր սահմանն է, իսկ հետիոտների կողքին՝ 10։", "25 км/ч общий предел, а рядом с пешеходами 10."]),
    ask(["A friend asks to ride with you on one electric scooter. What is right?", "Ընկերդ խնդրում է միասին գնալ մեկ էլեկտրական սկուտերով։ Ի՞նչն է ճիշտ։", "Друг просит прокатиться вдвоём на одном электросамокате. Что правильно?"], [["Take the friend in front", "Կանգնեցնել առջևում", "Поставить его впереди"], ["Take the friend, but go slowly", "Տանել, բայց դանդաղ", "Взять, но ехать медленно"], ["Take the friend if both have helmets", "Տանել, եթե երկուսդ սաղավարտ ունեք", "Взять, если у обоих шлемы"], ["Refuse: one scooter carries one person", "Մերժել․ մեկ սկուտերը մեկ մարդու համար է", "Отказать: один самокат для одного человека"]], 3, ["With two people it brakes worse and is hard to keep upright.", "Երկու հոգով այն վատ է արգելակում և դժվար է հավասարակշռվում։", "Вдвоём он хуже тормозит и плохо держит равновесие."]),
    ask(["What changes in Russia on 1 March 2027?", "Ի՞նչ է փոխվում Ռուսաստանում 2027 թվականի մարտի 1-ին։", "Что меняется в России с 1 марта 2027 года?"], [["The speed limit is lifted", "Վերանում է արագության սահմանը", "Отменяется предел скорости"], ["Scooters may use motorways", "Սկուտերները կարող են դուրս գալ մայրուղի", "Самокатам разрешат автомагистрали"], ["People under 16 may not ride electric scooters in public places", "Մինչև 16 տարեկաններն այլևս չեն կարող էլեկտրական սկուտեր վարել հանրային վայրերում", "Тем, кому нет 16, нельзя ездить на электросамокате в общественных местах"]], 2, ["Until then, children from 7 could ride on pavements and paths.", "Մինչ այդ 7 տարեկանից կարելի էր վարել մայթերով ու արահետներով։", "До этого с 7 лет можно было ездить по тротуарам и дорожкам."]),
  ],
  35,
);

const scooterSkill = lesson(
  "scooter-physics",
  ["Small wheels, big forces", "Փոքր անիվներ, մեծ ուժեր", "Маленькие колёса, большие силы"],
  {
    en: ["Explain why a scooter falls easily", "Estimate stopping distance at two speeds", "Look after a battery safely"],
    hy: ["Բացատրել, թե ինչու է սկուտերը հեշտ շրջվում", "Գնահատել կանգառի ճանապարհը երկու արագության դեպքում", "Անվտանգ վարվել մարտկոցի հետ"],
    ru: ["Объяснять, почему самокат легко падает", "Оценивать путь до остановки на двух скоростях", "Безопасно обращаться с батареей"],
  },
  {
    en: `A scooter rider stands upright, holds a narrow handlebar and rolls on wheels the size of a saucer. Physics decides the rest.

## Why it falls

- A small wheel does not roll over a hole, it **drops into** it. A bump that a bicycle hardly notices can stop a scooter dead.
- You stand high above a short base. When the wheel stops, your body flies on over the handlebar.
- With a hand off the bar, a small push is enough to turn the wheel sideways.

## How far until you stop?

Total distance = what you roll while you react (about 1 second) + what the brakes need. For a careful estimate take a scooter's braking as about 3.5 m/s² on a dry road.

| Speed | Reaction | Braking | Together |
|---|---|---|---|
| 10 km/h | 3 m | 1 m | about **4 m** |
| 25 km/h | 7 m | 7 m | about **14 m** |

Two and a half times the speed, more than three times the distance. That is why the limit next to pedestrians is so low.

## Riding better

1. Feet one behind the other, knees soft, weight slightly back when braking.
2. Look 10–15 metres ahead, not at the wheel.
3. Slow down **before** a bump, a gate or a corner.
4. Two brakes? Use both, gently.

~~~sim
safety level=ask
- Charge a scooter only with its own charger, in sight, away from the exit door and not while you sleep.
- A battery that is swollen, hot, wet or dented is not charged: an adult takes it to a service point.
- Hit your head, feel sick or sleepy after a fall? Tell an adult at once and call 112.
~~~

~~~sim
sort
Does it make the stop longer or shorter?
# Longer | Shorter
- A higher speed = 1
- Looking at the phone = 1
- A wet road = 1
- Slowing down before the danger = 2
- Checked brakes = 2
> Speed, attention and grip decide where you stop.
~~~

## Practice

Calculate the distance you roll in one second at 15, 20 and 25 km/h (divide by 3.6). Mark the results with chalk in the yard.`,
    hy: `Սկուտեր վարողը կանգնած է, բռնել է նեղ ղեկը և գլորվում է ափսեի չափ անիվների վրա։ Մնացածը որոշում է ֆիզիկան։

## Ինչու է շրջվում

- Փոքր անիվը փոսի վրայով չի գլորվում, այլ **ընկնում է** մեջը։ Անհարթությունը, որը հեծանիվը գրեթե չի զգում, կարող է սկուտերը տեղում կանգնեցնել։
- Դու բարձր ես կանգնած կարճ հիմքի վրա։ Երբ անիվը կանգնում է, մարմինդ թռչում է ղեկի վրայով։
- Եթե մի ձեռքդ ղեկին չէ, թեթև հրումն էլ բավական է, որ անիվը թեքվի։

## Որքա՞ն ճանապարհ է պետք կանգնելու համար

Ընդհանուր ճանապարհ = ինչքան գլորվում ես արձագանքելիս (մոտ 1 վայրկյան) + ինչքան պետք է արգելակներին։ Զգույշ գնահատականի համար չոր ճանապարհին սկուտերի դանդաղումը վերցնենք մոտ 3,5 մ/վ²։

| Արագություն | Արձագանք | Արգելակում | Միասին |
|---|---|---|---|
| 10 կմ/ժ | 3 մ | 1 մ | մոտ **4 մ** |
| 25 կմ/ժ | 7 մ | 7 մ | մոտ **14 մ** |

Արագությունը երկուսուկես անգամ է մեծ, ճանապարհը՝ ավելի քան երեք։ Ահա թե ինչու է հետիոտների կողքին սահմանն այդքան ցածր։

## Ինչպես վարել ավելի լավ

1. Ոտքերը՝ իրար հետևից, ծնկները՝ մեղմ, արգելակելիս մարմինը մի փոքր հետ։
2. Նայի՛ր 10–15 մետր առաջ, ոչ թե անիվին։
3. Դանդաղի՛ր անհարթությունից, դարպասից կամ անկյունից **առաջ**։
4. Երկու արգելա՞կ կա։ Օգտագործի՛ր երկուսն էլ՝ մեղմ։

~~~sim
safety level=ask
- Սկուտերը լիցքավորի՛ր միայն իր լիցքավորիչով, աչքիդ առաջ, ելքի դռնից հեռու և ոչ քնած ժամանակ։
- Ուռած, տաքացած, թրջված կամ ճմլված մարտկոցը չեն լիցքավորում․ մեծահասակը տանում է սպասարկման կետ։
- Ընկնելիս գլո՞ւխդ ես խփել, սի՞րտդ է խառնում, քնկո՞տ ես։ Անմիջապես ասա՛ մեծահասակին և զանգի՛ր 112։
~~~

~~~sim
sort
Սա երկարացնո՞ւմ է կանգառի ճանապարհը, թե՞ կարճացնում։
# Երկարացնում է | Կարճացնում է
- Ավելի մեծ արագությունը = 1
- Հեռախոսին նայելը = 1
- Թաց ճանապարհը = 1
- Վտանգից առաջ դանդաղելը = 2
- Ստուգված արգելակները = 2
> Որտեղ կկանգնես, որոշում են արագությունը, ուշադրությունը և կառչումը։
~~~

## Առաջադրանք

Հաշվի՛ր, թե մեկ վայրկյանում քանի մետր ես գլորվում 15, 20 և 25 կմ/ժ արագությամբ (բաժանի՛ր 3,6-ի)։ Արդյունքները կավիճով նշի՛ր բակում։`,
    ru: `Ездок на самокате стоит, держится за узкий руль и катится на колёсах размером с блюдце. Остальное решает физика.

## Почему он падает

- Маленькое колесо не перекатывается через яму, а **проваливается** в неё. Кочка, которую велосипед почти не заметит, может остановить самокат намертво.
- Ты стоишь высоко над короткой опорой. Колесо встало, а тело летит дальше через руль.
- Если одна рука не на руле, хватит лёгкого толчка, чтобы колесо повернулось поперёк.

## Сколько нужно, чтобы остановиться?

Весь путь = сколько ты катишься, пока реагируешь (около 1 секунды), + сколько нужно тормозам. Для осторожной оценки возьмём замедление самоката на сухой дороге около 3,5 м/с².

| Скорость | Реакция | Торможение | Вместе |
|---|---|---|---|
| 10 км/ч | 3 м | 1 м | около **4 м** |
| 25 км/ч | 7 м | 7 м | около **14 м** |

Скорость выше в два с половиной раза, а путь больше чем в три. Вот почему рядом с пешеходами предел такой низкий.

## Как ехать лучше

1. Ноги одна за другой, колени мягкие, при торможении вес чуть назад.
2. Смотри на 10–15 метров вперёд, а не на колесо.
3. Сбавляй ход **до** кочки, ворот или угла.
4. Два тормоза? Нажимай оба, мягко.

~~~sim
safety level=ask
- Заряжай самокат только его зарядкой, на виду, не у входной двери и не во время сна.
- Вздутую, горячую, мокрую или помятую батарею не заряжают: взрослый отвозит её в сервис.
- Ударился головой, тошнит или клонит в сон после падения? Сразу скажи взрослому и звони 112.
~~~

~~~sim
sort
Это удлиняет путь до остановки или сокращает?
# Удлиняет | Сокращает
- Более высокая скорость = 1
- Взгляд в телефон = 1
- Мокрая дорога = 1
- Снизить скорость до опасности = 2
- Проверенные тормоза = 2
> Где ты остановишься, решают скорость, внимание и сцепление.
~~~

## Задание

Посчитай, сколько метров ты прокатишься за одну секунду при 15, 20 и 25 км/ч (раздели на 3,6). Отметь результаты мелом во дворе.`,
  },
  [
    ask(["Why is a hole more dangerous for a scooter than for a bicycle?", "Ինչո՞ւ է փոսը սկուտերի համար ավելի վտանգավոր, քան հեծանվի։", "Почему яма опаснее для самоката, чем для велосипеда?"], [["Scooters are more expensive", "Սկուտերներն ավելի թանկ են", "Самокаты дороже"], ["The small wheel drops into it and stops", "Փոքր անիվն ընկնում է մեջը և կանգնում", "Маленькое колесо проваливается и встаёт"], ["A bicycle has no wheels", "Հեծանիվն անիվ չունի", "У велосипеда нет колёс"]], 1, ["A large wheel rolls over the edge, a small one hits it.", "Մեծ անիվը գլորվում է եզրի վրայով, փոքրը՝ խփվում։", "Большое колесо перекатывается через край, маленькое ударяется."]),
    ask(["A scooter goes at 25 km/h. About how far does it roll during one second of reaction?", "Սկուտերը գնում է 25 կմ/ժ արագությամբ։ Մոտավորապես քանի՞ մետր է գլորվում արձագանքի մեկ վայրկյանում։", "Самокат едет 25 км/ч. Сколько примерно метров он пройдёт за секунду реакции?"], [["7 m", "7 մ", "7 м"], ["2 m", "2 մ", "2 м"], ["25 m", "25 մ", "25 м"]], 0, ["25 ÷ 3.6 ≈ 7 metres per second, and the brakes have not even started.", "25 ÷ 3,6 ≈ 7 մետր վայրկյանում, իսկ արգելակները դեռ չեն էլ սկսել։", "25 ÷ 3,6 ≈ 7 метров в секунду, а тормоза ещё даже не включились."]),
    ask(["The scooter's battery is swollen. What is right?", "Սկուտերի մարտկոցն ուռել է։ Ի՞նչն է ճիշտ։", "Батарея самоката вздулась. Что правильно?"], [["Charge it overnight", "Լիցքավորել ամբողջ գիշեր", "Зарядить за ночь"], ["Press it flat", "Սեղմել, որ տափակի", "Прижать, чтобы стала ровной"], ["Cool it in water", "Սառեցնել ջրի մեջ", "Остудить в воде"], ["Do not charge or ride; tell an adult", "Չլիցքավորել, չվարել, ասել մեծահասակին", "Не заряжать и не ездить, сказать взрослому"]], 3, ["A damaged lithium battery can catch fire.", "Վնասված լիթիումային մարտկոցը կարող է բռնկվել։", "Повреждённая литиевая батарея может загореться."]),
    ask(["When should you slow down for a bump?", "Ե՞րբ պետք է դանդաղել անհարթության համար։", "Когда снижать скорость перед кочкой?"], [["On the bump itself", "Հենց անհարթության վրա", "Прямо на кочке"], ["After it", "Դրանից հետո", "После неё"], ["Before it", "Դրանից առաջ", "До неё"]], 2, ["Braking on a bump takes away the grip just when you need it.", "Անհարթության վրա արգելակելիս կառչումը կորչում է հենց այն պահին, երբ պետք է։", "Торможение на кочке лишает сцепления именно тогда, когда оно нужно."]),
  ],
  35,
);

const responsibility = lesson(
  "ride-and-answer",
  ["Your route, your responsibility", "Քո երթուղին, քո պատասխանատվությունը", "Твой маршрут, твоя ответственность"],
  {
    en: ["Plan a safe route", "Resist pressure and the phone", "Act correctly after a collision"],
    hy: ["Պլանավորել ապահով երթուղի", "Չենթարկվել ճնշմանն ու հեռախոսին", "Ճիշտ գործել բախումից հետո"],
    ru: ["Планировать безопасный маршрут", "Не поддаваться давлению и телефону", "Правильно действовать после столкновения"],
  },
  {
    en: `The best manoeuvre is the one you never have to make, because you thought about it at home.

## Plan the route

1. Look for paths, parks and quiet streets. The shortest line is seldom the safest.
2. Mark the difficult places: big junctions, steep descents, roadworks, exits from car parks.
3. Decide in advance where you will get off and walk.
4. Tell someone at home where you are going and when you will be back.
5. Take water, a charged phone, a light, a small repair kit.

## Attention

At 20 km/h you travel almost six metres a second. Three seconds with a message on the screen are about **17 metres ridden blind**. So: stop, step off the path, then read.

"Come on, are you scared?" is a sentence heard before many falls. A calm answer: "I'll go round. See you there."

## If a collision happens

1. **Stop.** Leaving without a word is the worst choice, for you as well.
2. Move out of danger if you can stand up. Do not move a person who is badly hurt, unless there is a danger such as traffic or fire.
3. Someone is hurt or has hit their head? **Call 112**.
4. Call your parents, and wait for adults and the police.
5. Exchange names and phone numbers with the other person, take photographs of the place.

Even if nothing hurts, tell your parents: some injuries are felt only hours later.

~~~sim
safety level=ask
- First make sure that you yourself are safe, then help others.
- First aid is best learned in a course with an instructor. Ask at school or at the Red Cross.
~~~

~~~sim
sort
Before the ride, during the ride or after a fall?
# Before | During | After a fall
- Check the brakes = 1
- Look back before turning = 2
- Call 112 if someone is hurt = 3
- Tell the family your route = 1
- Take a photo of the place = 3
> Most of safety happens before you set off.
~~~

## Practice

Plan a 20-minute route from home on a map. Mark three difficult places and write next to each: "ride", "get off" or "go round". Show it to an adult.`,
    hy: `Ամենալավ զորաշարժն այն է, որը երբեք ստիպված չես լինի կատարել, որովհետև դրա մասին տանն ես մտածել։

## Պլանավորի՛ր երթուղին

1. Փնտրի՛ր արահետներ, այգիներ, հանգիստ փողոցներ։ Ամենակարճ գիծը հազվադեպ է ամենաապահովը։
2. Նշի՛ր դժվար տեղերը՝ մեծ խաչմերուկներ, կտրուկ վայրէջքներ, ճանապարհային աշխատանքներ, ավտոկայանատեղիների ելքեր։
3. Նախապես որոշի՛ր, թե որտեղ կիջնես ու կքայլես։
4. Տանն ասա՛, թե ուր ես գնում և երբ կվերադառնաս։
5. Վերցրո՛ւ ջուր, լիցքավորված հեռախոս, լույս, նորոգման փոքր հավաքածու։

## Ուշադրություն

20 կմ/ժ արագությամբ վայրկյանում գրեթե վեց մետր ես անցնում։ Երեք վայրկյան էկրանի հաղորդագրությանը նայելը նշանակում է մոտ **17 մետր՝ փակ աչքերով**։ Ուրեմն՝ կանգնի՛ր, դո՛ւրս արի արահետից, հետո կարդա՛։

«Դե՛, վախենո՞ւմ ես» նախադասությունը հնչել է շատ անկումներից առաջ։ Հանգիստ պատասխանն է՝ «Ես կշրջանցեմ, կհանդիպենք այնտեղ»։

## Եթե բախում եղավ

1. **Կանգնի՛ր։** Լուռ հեռանալը ամենավատ ընտրությունն է, նաև քեզ համար։
2. Եթե կարող ես կանգնել, դո՛ւրս արի վտանգավոր տեղից։ Ծանր վնասվածին մի՛ տեղաշարժիր, եթե այլ վտանգ չկա, օրինակ՝ երթևեկություն կամ կրակ։
3. Ինչ-որ մեկը վնասվա՞ծ է կամ գլո՞ւխն է խփել։ **Զանգի՛ր 112**։
4. Զանգի՛ր ծնողներիդ և սպասի՛ր մեծահասակներին ու ոստիկանությանը։
5. Փոխանակի՛ր անուններն ու հեռախոսահամարները, լուսանկարի՛ր վայրը։

Նույնիսկ եթե ոչինչ չի ցավում, ասա՛ ծնողներիդ․ որոշ վնասվածքներ զգացվում են միայն ժամեր անց։

~~~sim
safety level=ask
- Նախ համոզվի՛ր, որ ինքդ ապահով ես, հետո օգնի՛ր ուրիշներին։
- Առաջին օգնությունն ամենից լավ սովորում են հրահանգչի հետ։ Հարցրո՛ւ դպրոցում կամ Կարմիր խաչում։
~~~

~~~sim
sort
Գնալուց առա՞ջ, ընթացքո՞ւմ, թե՞ ընկնելուց հետո։
# Առաջ | Ընթացքում | Ընկնելուց հետո
- Ստուգել արգելակները = 1
- Շրջվելուց առաջ նայել հետ = 2
- Զանգել 112, եթե վնասված կա = 3
- Ընտանիքին ասել երթուղին = 1
- Լուսանկարել վայրը = 3
> Անվտանգության մեծ մասը կատարվում է դեռ ճանապարհ չընկած։
~~~

## Առաջադրանք

Քարտեզի վրա գծի՛ր տանից սկսվող 20 րոպեանոց երթուղի։ Նշի՛ր երեք դժվար տեղ և յուրաքանչյուրի կողքին գրի՛ր՝ «վարել», «իջնել» կամ «շրջանցել»։ Ցո՛ւյց տուր մեծահասակին։`,
    ru: `Лучший манёвр тот, который не пришлось делать, потому что ты подумал о нём дома.

## Составь маршрут

1. Ищи дорожки, парки и тихие улицы. Самая короткая линия редко бывает самой безопасной.
2. Отметь трудные места: большие перекрёстки, крутые спуски, ремонт дороги, выезды с парковок.
3. Заранее реши, где слезешь и пойдёшь пешком.
4. Скажи дома, куда едешь и когда вернёшься.
5. Возьми воду, заряженный телефон, свет, небольшой ремнабор.

## Внимание

При 20 км/ч ты проезжаешь почти шесть метров в секунду. Три секунды с сообщением на экране это около **17 метров вслепую**. Поэтому: остановись, сойди с дорожки, потом читай.

«Ну что, боишься?» звучало перед многими падениями. Спокойный ответ: «Я объеду. Встретимся там».

## Если случилось столкновение

1. **Остановись.** Молча уехать хуже всего, и для тебя тоже.
2. Если можешь встать, уйди из опасного места. Тяжело пострадавшего не двигай, если нет другой угрозы, например машин или огня.
3. Кто-то ранен или ударился головой? **Звони 112**.
4. Позвони родителям, дождись взрослых и полиции.
5. Обменяйся именами и телефонами, сфотографируй место.

Даже если ничего не болит, расскажи родителям: некоторые травмы чувствуются только через несколько часов.

~~~sim
safety level=ask
- Сначала убедись, что ты сам в безопасности, потом помогай другим.
- Первой помощи лучше учиться на курсах с инструктором. Спроси в школе или в Красном Кресте.
~~~

~~~sim
sort
До поездки, в пути или после падения?
# До | В пути | После падения
- Проверить тормоза = 1
- Посмотреть назад перед поворотом = 2
- Позвонить 112, если кто-то ранен = 3
- Сказать семье маршрут = 1
- Сфотографировать место = 3
> Большая часть безопасности делается до выезда.
~~~

## Задание

Проложи на карте 20-минутный маршрут от дома. Отметь три трудных места и напиши рядом с каждым: «ехать», «слезть» или «объехать». Покажи взрослому.`,
  },
  [
    ask(["You ride at 20 km/h and read a message for three seconds. About how far do you travel without looking?", "Վարում ես 20 կմ/ժ և երեք վայրկյան հաղորդագրություն կարդում։ Մոտավորապես որքա՞ն ես անցնում առանց նայելու։", "Ты едешь 20 км/ч и три секунды читаешь сообщение. Сколько примерно проедешь не глядя?"], [["17 m", "17 մ", "17 м"], ["3 m", "3 մ", "3 м"], ["60 m", "60 մ", "60 м"]], 0, ["20 ÷ 3.6 ≈ 5.6 m/s, times three seconds.", "20 ÷ 3,6 ≈ 5,6 մ/վ, բազմապատկած երեք վայրկյանով։", "20 ÷ 3,6 ≈ 5,6 м/с, умножить на три секунды."]),
    ask(["You have run into a pedestrian who has hit their head. What is the right first step after making sure you are both out of danger?", "Բախվել ես հետիոտնի, և նա գլուխն է խփել։ Համոզվել ես, որ երկուսդ վտանգից դուրս եք։ Ո՞րն է հաջորդ ճիշտ քայլը։", "Ты столкнулся с пешеходом, он ударился головой. Вы оба вне опасности. Какой следующий шаг верен?"], [["Leave before anyone sees", "Հեռանալ, քանի ոչ ոք չի տեսել", "Уехать, пока никто не видел"], ["Offer money", "Փող առաջարկել", "Предложить деньги"], ["Call 112", "Զանգել 112", "Позвонить 112"]], 2, ["A blow to the head must be checked by doctors even if the person feels fine.", "Գլխի հարվածը պետք է ստուգի բժիշկը, նույնիսկ եթե մարդն իրեն լավ է զգում։", "Удар головой должны проверить врачи, даже если человек чувствует себя нормально."]),
    ask(["Friends call you to ride down a steep street with traffic. What is the strongest answer?", "Ընկերներդ կանչում են իջնել կտրուկ, բանուկ փողոցով։ Ո՞րն է ամենաուժեղ պատասխանը։", "Друзья зовут съехать по крутой улице с машинами. Какой ответ самый сильный?"], [["\"Fine, but only once\"", "«Լավ, բայց միայն մեկ անգամ»", "«Ладно, но только один раз»"], ["\"I'll go round and meet you there\"", "«Ես կշրջանցեմ, կհանդիպենք այնտեղ»", "«Я объеду и встречу вас там»"], ["\"I'll go first and faster\"", "«Ես առաջինն ու ամենաարագը կգնամ»", "«Поеду первым и быстрее всех»"]], 1, ["You stay with your friends and choose your own road.", "Մնում ես ընկերներիդ հետ, բայց ճանապարհն ինքդ ես ընտրում։", "Ты остаёшься с друзьями, но дорогу выбираешь сам."]),
    ask(["When is the best time to decide where to get off and walk?", "Ե՞րբ է լավագույնը որոշել, թե որտեղ իջնել և քայլել։", "Когда лучше всего решать, где слезть и идти пешком?"], [["In the middle of the junction", "Խաչմերուկի մեջտեղում", "Посреди перекрёстка"], ["After a fall", "Ընկնելուց հետո", "После падения"], ["When a car sounds its horn", "Երբ մեքենան ազդանշան է տալիս", "Когда посигналит машина"], ["At home, while planning the route", "Տանը՝ երթուղին պլանավորելիս", "Дома, планируя маршрут"]], 3, ["At home you have time to think; on the road you have seconds.", "Տանը մտածելու ժամանակ ունես, ճանապարհին՝ միայն վայրկյաններ։", "Дома есть время подумать, на дороге только секунды."]),
  ],
  35,
);

export const roadGrade7: CourseSeed = {
  ...roadCourseBase,
  grade: 7,
  title: t("Road rules · Grade 7: cyclist and scooter rider", "Երթևեկության կանոններ · 7-րդ դասարան․ հեծանվորդ և սկուտեր վարող", "Правила дорожного движения · 7 класс: велосипед и самокат"),
  description: t(
    "Experimental course. A sound bicycle, the right place for your age, hand signals, junctions, and the new scooter rules of Armenia and Russia.",
    "Փորձարարական դասընթաց։ Սարքին հեծանիվ, քո տարիքին թույլատրված տեղեր, ձեռքի ազդանշաններ, խաչմերուկներ և սկուտերների նոր կանոնները Հայաստանում ու Ռուսաստանում։",
    "Экспериментальный курс. Исправный велосипед, места, разрешённые по возрасту, сигналы рукой, перекрёстки и новые правила для самокатов в Армении и России.",
  ),
  units: [
    {
      title: t("Ready to ride", "Պատրաստ՝ վարելու", "Готов ехать"),
      summary: t("Your bicycle, your place on the road, your signals.", "Հեծանիվդ, տեղդ ճանապարհին, ազդանշաններդ։", "Твой велосипед, твоё место на дороге, твои сигналы."),
      lessons: [bikeCheck, whereToRide, signals],
    },
    {
      title: t("Among other people", "Մարդկանց ու մեքենաների մեջ", "Среди других"),
      summary: t("Junctions, blind spots, bad weather and groups.", "Խաչմերուկներ, կույր գոտիներ, վատ եղանակ և խմբեր։", "Перекрёстки, слепые зоны, непогода и группа."),
      lessons: [junctions, conditions],
    },
    {
      title: t("Scooter and responsibility", "Սկուտեր և պատասխանատվություն", "Самокат и ответственность"),
      summary: t("The law, the physics and what to do after a collision.", "Օրենքը, ֆիզիկան և ինչ անել բախումից հետո։", "Закон, физика и что делать после столкновения."),
      lessons: [scooterRules, scooterSkill, responsibility],
    },
  ],
};
