import { lesson, order, q, t } from "../../types";

/** Sources are listed in grade-9.ts. */

export const primarySurvey = lesson(
  "primary-survey",
  ["The primary survey", "Առաջնային զննում", "Первичный осмотр"],
  {
    en: ["Examine a casualty in a fixed order", "Decide what threatens life first", "Choose whom to help first when several people are hurt"],
    hy: ["Տուժածին զննել հաստատուն հերթականությամբ", "Որոշել, թե ինչն է առաջինը սպառնում կյանքին", "Մի քանի տուժածի դեպքում ընտրել, թե ում օգնել առաջինը"],
    ru: ["Осматривать пострадавшего в постоянном порядке", "Определять, что угрожает жизни в первую очередь", "Выбирать, кому помочь первым, если пострадавших несколько"],
  },
  {
    en: `In an emergency the loudest injury attracts attention: a broken arm, a scream. But the quiet things kill faster: a blocked airway, a stopped heart, heavy bleeding. A fixed order protects you from this trap.

~~~sim
safety level=ask
- Your safety first: traffic, current, fire, gas, water. If the place is dangerous, stay away and call 112.
- This course gives knowledge, not a qualification. Take a practical course with an instructor.
- If a conscious person clearly refuses your help, do not touch them. Stay near and call 112.
~~~

## The order

| Step | Question | If the answer is bad |
|---|---|---|
| Danger | Is it safe for me? | Do not approach |
| Bleeding | Is blood pouring or spurting? | Press on the wound at once |
| Response | Does the person answer a loud voice and a tap? | Call 112 on speaker |
| Airway | Is the way for air open? | Tilt the head, lift the chin |
| Breathing | Is it normal? Up to 10 seconds | Not normal: CPR |

The Russian procedure (order 220n) uses the same logic: safety, a quick look for heavy bleeding, signs of life, then CPR or a stable position, and only then a detailed examination.

European guidelines of 2025 stress one thing: if a person does not respond, **call at once**, and check breathing while the phone is ringing on speaker. Do not lose a minute before the call.

## When the person breathes

Now there is time for a calm examination **from head to toe**: head, neck, chest, belly, arms, legs. Look, ask, compare the left side with the right. Remember the useful questions: What happened? What hurts? Any allergies? Any medicines or illnesses? When did you last eat?

Repeat the check every few minutes and write down the time: "14:20, pale, answers". The ambulance crew will thank you.

## Several casualties

The one who is screaming is breathing. **Go first to the one who is silent.** Give simple tasks to people nearby, by name or by sign: "You in the red jacket, call 112 and come back to me." A request to everyone is heard by nobody.

~~~sim
sort
What do you deal with first?
# Threat to life: now | Can wait a few minutes
- Blood is spurting from the thigh = 1
- No answer, no normal breathing = 1
- Cannot breathe because of food in the throat = 1
- A broken finger = 2
- A scraped elbow = 2
- A twisted ankle = 2
> First whatever kills in minutes, then everything else.
~~~

## Practice

1. Learn the five steps of the table by heart and say them in ten seconds.
2. With a friend, play a scene: one lies down, the other does the survey aloud.
3. Make a card for your phone case: steps on one side, your allergies and your parents' numbers on the other.`,
    hy: `Արտակարգ իրավիճակում ուշադրություն է գրավում ամենաաղմկոտ վնասվածքը՝ կոտրված թև, ճիչ։ Բայց ավելի արագ սպանում են լուռ բաները՝ փակված շնչուղին, կանգնած սիրտը, ուժեղ արյունահոսությունը։ Հաստատուն հերթականությունը քեզ պաշտպանում է այս թակարդից։

~~~sim
safety level=ask
- Նախ քո անվտանգությունը՝ երթևեկություն, հոսանք, կրակ, գազ, ջուր։ Եթե տեղը վտանգավոր է, մի՛ մոտեցիր և զանգի՛ր 112։
- Այս դասընթացը գիտելիք է տալիս, ոչ թե որակավորում։ Մասնակցի՛ր հրահանգչի հետ գործնական դասընթացի։
- Եթե գիտակից մարդը հստակ հրաժարվում է օգնությունից, մի՛ դիպչիր նրան։ Մնա՛ մոտակայքում և զանգի՛ր 112։
~~~

## Հերթականությունը

| Քայլ | Հարց | Եթե պատասխանը վատն է |
|---|---|---|
| Վտանգ | Ինձ համար անվտա՞նգ է | Չմոտենալ |
| Արյունահոսություն | Արյունը հորդո՞ւմ կամ շիթով խփո՞ւմ է | Անմիջապես սեղմել վերքը |
| Արձագանք | Մարդը պատասխանո՞ւմ է բարձր ձայնին և հպմանը | Բարձրախոսով զանգել 112 |
| Շնչուղի | Օդի ճանապարհը բա՞ց է | Թեքել գլուխը, բարձրացնել կզակը |
| Շնչառություն | Նորմա՞լ է։ Մինչև 10 վայրկյան | Նորմալ չէ՝ սրտի մերսում |

Ռուսաստանյան կարգը (220ն հրաման) նույն տրամաբանությունն ունի՝ անվտանգություն, ուժեղ արյունահոսության արագ փնտրում, կյանքի նշաններ, հետո սրտի մերսում կամ կայուն դիրք, և միայն դրանից հետո՝ մանրամասն զննում։

2025 թվականի եվրոպական ուղեցույցներն ընդգծում են մի բան․ եթե մարդը չի արձագանքում, **անմիջապես զանգի՛ր**, իսկ շնչառությունը ստուգի՛ր, մինչ բարձրախոսով սպասում ես պատասխանի։ Զանգից առաջ ոչ մի րոպե մի՛ կորցրու։

## Երբ մարդը շնչում է

Հիմա ժամանակ կա հանգիստ զննելու **գլխից մինչև ոտքեր**՝ գլուխ, պարանոց, կուրծք, որովայն, ձեռքեր, ոտքեր։ Նայի՛ր, հարցրո՛ւ, համեմատի՛ր ձախն ու աջը։ Հիշի՛ր օգտակար հարցերը․ ի՞նչ է պատահել, ի՞նչն է ցավում, ալերգիա ունե՞ք, դեղ ընդունո՞ւմ եք, հիվանդություն ունե՞ք, վերջին անգամ ե՞րբ եք կերել։

Մի քանի րոպեն մեկ կրկնի՛ր ստուգումը և գրի՛ր ժամը՝ «14:20, գունատ է, պատասխանում է»։ Շտապօգնության բրիգադը շնորհակալ կլինի։

## Մի քանի տուժած

Ով գոռում է, նա շնչում է։ **Նախ մոտեցի՛ր նրան, ով լուռ է։** Շրջապատի մարդկանց պարզ հանձնարարություններ տո՛ւր՝ դիմելով անունով կամ նշանով․ «Դուք, կարմիր բաճկոնով, զանգե՛ք 112 և վերադարձե՛ք ինձ մոտ»։ Բոլորին ուղղված խնդրանքը ոչ ոք չի լսում։

~~~sim
sort
Ինչո՞վ ես զբաղվում առաջինը։
# Սպառնում է կյանքին՝ հիմա | Կարող է մի քանի րոպե սպասել
- Ազդրից արյունը շիթով խփում է = 1
- Չի պատասխանում, նորմալ չի շնչում = 1
- Կոկորդում սնունդ է մնացել, չի կարող շնչել = 1
- Կոտրված մատ = 2
- Քերծված արմունկ = 2
- Ոլորված կոճ = 2
> Նախ այն, ինչը րոպեների ընթացքում է սպանում, հետո՝ մնացածը։
~~~

## Առաջադրանքներ

1. Անգիր սովորի՛ր աղյուսակի հինգ քայլը և ասա՛ տասը վայրկյանում։
2. Ընկերոջդ հետ տեսարան խաղացե՛ք․ մեկը պառկում է, մյուսը բարձրաձայն զննում է։
3. Քարտ պատրաստի՛ր հեռախոսիդ պատյանի համար․ մի կողմում՝ քայլերը, մյուսում՝ քո ալերգիաներն ու ծնողներիդ համարները։`,
    ru: `В экстренной ситуации внимание притягивает самая громкая травма: сломанная рука, крик. Но быстрее убивает тихое: перекрытые дыхательные пути, остановившееся сердце, сильное кровотечение. Постоянный порядок спасает от этой ловушки.

~~~sim
safety level=ask
- Сначала твоя безопасность: транспорт, ток, огонь, газ, вода. Если место опасно, не подходи и звони 112.
- Курс даёт знания, а не квалификацию. Пройди практические занятия с инструктором.
- Если человек в сознании ясно отказывается от помощи, не трогай его. Будь поблизости и звони 112.
~~~

## Порядок

| Шаг | Вопрос | Если ответ плохой |
|---|---|---|
| Опасность | Безопасно ли мне? | Не подходить |
| Кровотечение | Кровь льётся или бьёт струёй? | Сразу прижать рану |
| Реакция | Откликается ли человек на громкий голос и прикосновение? | Звонить 112 по громкой связи |
| Дыхательные пути | Открыт ли путь для воздуха? | Запрокинуть голову, поднять подбородок |
| Дыхание | Нормальное ли? До 10 секунд | Ненормальное — СЛР |

В российском порядке (приказ № 220н) та же логика: безопасность, быстрый поиск сильного кровотечения, признаки жизни, затем СЛР или устойчивое положение и только потом подробный осмотр.

Европейские рекомендации 2025 года подчёркивают: если человек не откликается, **звони сразу**, а дыхание проверяй, пока по громкой связи идут гудки. Не теряй ни минуты до звонка.

## Когда человек дышит

Теперь есть время спокойно осмотреть его **с головы до ног**: голова, шея, грудь, живот, руки, ноги. Смотри, спрашивай, сравнивай левую сторону с правой. Полезные вопросы: что случилось? что болит? есть ли аллергия? какие лекарства и болезни? когда вы ели в последний раз?

Повторяй проверку каждые несколько минут и записывай время: «14:20, бледный, отвечает». Бригада скорой скажет спасибо.

## Несколько пострадавших

Кто кричит, тот дышит. **Сначала иди к тому, кто молчит.** Давай людям рядом простые поручения, обращаясь по имени или по примете: «Вы, в красной куртке, позвоните 112 и вернитесь ко мне». Просьбу ко всем не слышит никто.

~~~sim
sort
Чем займёшься в первую очередь?
# Угроза жизни: сейчас | Подождёт несколько минут
- Из бедра кровь бьёт струёй = 1
- Не отвечает, не дышит нормально = 1
- В горле застряла еда, не может вдохнуть = 1
- Сломан палец = 2
- Содран локоть = 2
- Подвёрнута щиколотка = 2
> Сначала то, что убивает за минуты, потом всё остальное.
~~~

## Задания

1. Выучи пять шагов из таблицы и назови их за десять секунд.
2. Разыграйте с другом сцену: один лежит, другой вслух проводит осмотр.
3. Сделай карточку в чехол телефона: на одной стороне шаги, на другой твои аллергии и номера родителей.`,
  },
  [
    q(t("Two people are hurt: one screams and holds his arm, the other lies silent. Whom do you approach first?", "Երկու տուժած կա․ մեկը գոռում է և բռնել է թևը, մյուսը լուռ պառկած է։ Ո՞ւմ ես մոտենում առաջինը։", "Двое пострадавших: один кричит и держится за руку, другой лежит молча. К кому подойти сначала?"), [t("The one who screams", "Գոռացողին", "К тому, кто кричит"), t("The older one", "Ավելի մեծին", "К старшему"), t("Neither: wait for the ambulance", "Ոչ մեկին․ սպասում եմ շտապօգնությանը", "Ни к кому: ждать скорую"), t("The silent one", "Լուռ պառկածին", "К тому, кто молчит")], 3, t("A person who screams is breathing. The silent one may not be.", "Գոռացողը շնչում է։ Լուռ պառկածը գուցե չի շնչում։", "Кто кричит, тот дышит. Молчащий, возможно, нет.")),
    q(t("A person does not respond. When do you call 112, according to the 2025 European guidelines?", "Մարդը չի արձագանքում։ Ըստ 2025 թ․ եվրոպական ուղեցույցների՝ ե՞րբ ես զանգում 112։", "Человек не откликается. Когда звонить 112 по европейским рекомендациям 2025 года?"), [t("At once, checking breathing while you wait for the answer", "Անմիջապես, իսկ շնչառությունը ստուգում եմ՝ պատասխանի սպասելիս", "Сразу, а дыхание проверять, пока ждёшь ответа"), t("After five minutes of observation", "Հինգ րոպե հետևելուց հետո", "Через пять минут наблюдения"), t("Only after a full head-to-toe examination", "Միայն ամբողջական զննումից հետո", "Только после полного осмотра")], 0, t("The dispatcher can help you judge the breathing, and the ambulance leaves earlier.", "Դիսպետչերը կօգնի գնահատել շնչառությունը, և շտապօգնությունն ավելի շուտ դուրս կգա։", "Диспетчер поможет оценить дыхание, а скорая выедет раньше.")),
    q(t("How long may you check whether someone is breathing normally?", "Առավելագույնը որքա՞ն կարելի է ստուգել՝ մարդը նորմալ է շնչում, թե ոչ։", "Сколько максимум можно проверять, нормально ли человек дышит?"), [t("Up to 2 minutes", "Մինչև 2 րոպե", "До 2 минут"), t("Up to 10 seconds", "Մինչև 10 վայրկյան", "До 10 секунд"), t("Until the ambulance comes", "Մինչև շտապօգնության գալը", "До приезда скорой")], 1, t("If the heart has stopped, every lost minute lowers the chance of survival.", "Եթե սիրտը կանգնել է, կորցրած ամեն րոպեն նվազեցնում է փրկվելու հավանականությունը։", "Если сердце остановилось, каждая потерянная минута снижает шансы.")),
    order(t("Put the primary survey in order.", "Դասավորի՛ր առաջնային զննման քայլերը։", "Расставь шаги первичного осмотра по порядку."), [t("Is the place safe?", "Տեղն անվտա՞նգ է", "Безопасно ли место?"), t("Is there heavy bleeding?", "Ուժեղ արյունահոսություն կա՞", "Есть ли сильное кровотечение?"), t("Does the person respond?", "Մարդն արձագանքո՞ւմ է", "Откликается ли человек?"), t("Open the airway", "Բացել շնչուղին", "Открыть дыхательные пути"), t("Is breathing normal?", "Շնչառությունը նորմա՞լ է", "Нормальное ли дыхание?")], t("The order goes from the danger to you to the dangers that kill in minutes.", "Հերթականությունը սկսվում է քեզ սպառնացող վտանգից և անցնում րոպեների ընթացքում սպանող վտանգներին։", "Порядок идёт от опасности для тебя к тому, что убивает за минуты.")),
  ],
);

export const cprAndAed = lesson(
  "cpr-and-aed",
  ["CPR and the defibrillator", "Սրտի մերսում և դեֆիբրիլյատոր", "СЛР и дефибриллятор"],
  {
    en: ["Explain what CPR does for the brain", "Name the depth, rate and place of compressions", "Use an automated defibrillator by its prompts"],
    hy: ["Բացատրել, թե ինչ է տալիս սրտի մերսումն ուղեղին", "Նշել սեղմումների խորությունը, հաճախականությունը և տեղը", "Օգտագործել ավտոմատ դեֆիբրիլյատորը՝ հետևելով նրա հուշումներին"],
    ru: ["Объяснять, что даёт СЛР мозгу", "Называть глубину, частоту и место нажатий", "Пользоваться автоматическим дефибриллятором по его подсказкам"],
  },
  {
    en: `When the heart stops, the brain has oxygen for only a few minutes. Your hands can do part of the heart's work: every push on the chest sends blood to the brain. You are not "starting the heart"; you are **buying time** for the defibrillator and the ambulance.

~~~sim
safety level=ask
- Never practise compressions on a healthy person. Use a manikin or a firm pillow.
- Call 112 first and put the phone on speaker: the dispatcher will count with you.
- Take a course with an instructor: depth and rhythm are learned by hand, not by reading.
~~~

## When to begin

The person **does not respond** and **does not breathe normally**. Rare gasps count as "not normal". If you are not sure, begin: compressions on a person who did not need them rarely do serious harm, while waiting can cost a life.

## Compressions for an adult

| What | How |
|---|---|
| Place | Centre of the chest, the lower half of the breastbone |
| Hands | Heel of one hand, the other on top, arms straight |
| Depth | 5–6 cm |
| Rate | 100–120 a minute, about two a second |
| Release | Let the chest rise fully, without taking the hands off |
| Pauses | As short as possible |

If you have been trained and are willing: **30 compressions, 2 breaths**. If not: compressions only, without stopping. Change with another person about every two minutes: tired arms push too shallowly.

~~~sim
mechanism cpr
~~~

**Children** more often stop breathing first, so breaths matter more. Trained rescuers give 5 breaths at the start and press to at least one third of the chest's depth. If you do not know the child's method, do CPR the adult way: that is much better than nothing. After **drowning**, trained rescuers also start with 5 breaths. Never go into the water yourself: throw something that floats.

## The defibrillator (AED)

A box with a heart and a lightning bolt on it hangs in airports, malls and stations. Anyone may use it.

1. Send somebody for it; do not stop compressions.
2. **Switch it on** and do what the voice says.
3. Stick the pads on **bare, dry skin** as in the drawings on them.
4. While it analyses and gives a shock, **nobody touches** the person.
5. **Go straight back** to compressions.

The device will not give a shock if it is not needed.

~~~sim
sort
Good CPR or a mistake?
# Right | Mistake
- About two pushes a second = 1
- Arms straight, shoulders above the hands = 1
- Chest rises fully after every push = 1
- Push on the belly = 2
- Stop for a minute to look for a pulse = 2
- Hold the person's hand during the shock = 2
> Hard, fast, in the centre, with short pauses.
~~~

## Practice

1. Find a song of 100–120 beats a minute and tap out the rhythm on a pillow for two minutes. How do your arms feel?
2. Find out where the nearest defibrillator is: at your school, a mall, a metro station.
3. Look for a practical course near you, for example at the Red Cross, and ask your parents about it.`,
    hy: `Երբ սիրտը կանգնում է, ուղեղի թթվածինը բավականացնում է ընդամենը մի քանի րոպե։ Քո ձեռքերը կարող են անել սրտի աշխատանքի մի մասը․ կրծքավանդակի ամեն սեղմում արյուն է հասցնում ուղեղին։ Դու «սիրտը չես գործարկում», դու **ժամանակ ես շահում** դեֆիբրիլյատորի և շտապօգնության համար։

~~~sim
safety level=ask
- Երբեք մի՛ վարժվիր առողջ մարդու վրա։ Օգտագործի՛ր մանեկեն կամ պինդ բարձ։
- Նախ զանգի՛ր 112 և միացրո՛ւ բարձրախոսը․ դիսպետչերը քեզ հետ կհաշվի։
- Մասնակցի՛ր հրահանգչի հետ դասընթացի․ խորությունն ու ռիթմը սովորում են ձեռքերով, ոչ թե կարդալով։
~~~

## Երբ սկսել

Մարդը **չի արձագանքում** և **նորմալ չի շնչում**։ Հազվադեպ հևոցը նույնպես «նորմալ չէ»։ Եթե վստահ չես, սկսի՛ր․ եթե մարդուն սեղմումներ պետք չէին, դրանք հազվադեպ են լուրջ վնաս տալիս, իսկ սպասելը կարող է կյանք արժենալ։

## Սեղմումներ մեծահասակի դեպքում

| Ինչ | Ինչպես |
|---|---|
| Տեղը | Կրծքավանդակի կենտրոնը, կրծոսկրի ստորին կեսը |
| Ձեռքերը | Մի ափի հիմքը, մյուս ձեռքը վրան, թևերն ուղիղ |
| Խորությունը | 5–6 սմ |
| Հաճախականությունը | Րոպեում 100–120, այսինքն՝ վայրկյանում մոտ երկու |
| Թուլացում | Թո՛ղ կրծքավանդակը լրիվ բարձրանա՝ առանց ձեռքերը պոկելու |
| Դադարներ | Որքան հնարավոր է կարճ |

Եթե սովորել ես և պատրաստ ես՝ **30 սեղմում, 2 ներփչում**։ Եթե ոչ՝ միայն սեղմումներ, առանց կանգ առնելու։ Մոտ երկու րոպեն մեկ փոխվի՛ր ուրիշի հետ․ հոգնած ձեռքերը թույլ են սեղմում։

~~~sim
mechanism cpr
~~~

**Երեխաների** մոտ հաճախ նախ շնչառությունն է կանգնում, ուստի ներփչումներն ավելի կարևոր են։ Սովորած օգնողները սկզբում 5 ներփչում են անում և սեղմում են կրծքավանդակի խորության առնվազն մեկ երրորդով։ Եթե երեխաների համար նախատեսված կարգը չգիտես, արա՛ այնպես, ինչպես մեծահասակի դեպքում․ դա շատ ավելի լավ է, քան ոչինչը։ **Ջրահեղձվելու** դեպքում սովորած օգնողները նույնպես սկսում են 5 ներփչումից։ Ինքդ ջուրը մի՛ մտիր․ նետի՛ր որևէ լողացող առարկա։

## Դեֆիբրիլյատոր (AED)

Սրտի և կայծակի նշանով տուփը կախված է լինում օդանավակայաններում, առևտրի կենտրոններում, կայարաններում։ Այն կարող է օգտագործել ցանկացած մարդ։

1. Մեկին ուղարկի՛ր այն բերելու, իսկ սեղմումները մի՛ դադարեցրու։
2. **Միացրո՛ւ** և արա՛ այն, ինչ ասում է ձայնը։
3. Կպչուն էլեկտրոդները փակցրո՛ւ **մերկ, չոր մաշկին**՝ վրայի նկարների համաձայն։
4. Մինչ սարքը վերլուծում է և հարված տալիս, մարդուն **ոչ ոք չի դիպչում**։
5. **Անմիջապես շարունակի՛ր** սեղմումները։

Սարքը հարված չի տա, եթե դրա կարիքը չկա։

~~~sim
sort
Ճի՞շտ է, թե՞ սխալ։
# Ճիշտ է | Սխալ է
- Վայրկյանում մոտ երկու սեղմում = 1
- Թևերն ուղիղ, ուսերը՝ ձեռքերի վերևում = 1
- Ամեն սեղմումից հետո կրծքավանդակը լրիվ բարձրանում է = 1
- Սեղմել որովայնը = 2
- Մեկ րոպե կանգ առնել՝ զարկերակ փնտրելու համար = 2
- Հարվածի պահին բռնել մարդու ձեռքը = 2
> Ուժեղ, արագ, կենտրոնում, կարճ դադարներով։
~~~

## Առաջադրանքներ

1. Գտի՛ր րոպեում 100–120 զարկ ունեցող երգ և երկու րոպե այդ ռիթմով սեղմի՛ր բարձը։ Ի՞նչ են զգում ձեռքերդ։
2. Իմացի՛ր, թե որտեղ է մոտակա դեֆիբրիլյատորը՝ դպրոցում, առևտրի կենտրոնում, մետրոյի կայարանում։
3. Գտի՛ր քեզ մոտ գործնական դասընթաց, օրինակ՝ Կարմիր խաչում, և խոսի՛ր ծնողներիդ հետ։`,
    ru: `Когда сердце останавливается, кислорода мозгу хватает лишь на несколько минут. Твои руки могут взять на себя часть работы сердца: каждое нажатие на грудную клетку гонит кровь к мозгу. Ты не «запускаешь сердце», ты **выигрываешь время** для дефибриллятора и скорой.

~~~sim
safety level=ask
- Никогда не тренируйся на здоровом человеке. Возьми манекен или плотную подушку.
- Сначала звони 112 и включи громкую связь: диспетчер будет считать вместе с тобой.
- Пройди занятия с инструктором: глубину и ритм осваивают руками, а не чтением.
~~~

## Когда начинать

Человек **не откликается** и **не дышит нормально**. Редкие судорожные вдохи — тоже «ненормально». Не уверен — начинай: если нажатия были не нужны, серьёзный вред от них редок, а ожидание может стоить жизни.

## Нажатия у взрослого

| Что | Как |
|---|---|
| Место | Центр груди, нижняя половина грудины |
| Руки | Основание одной ладони, вторая сверху, руки прямые |
| Глубина | 5–6 см |
| Частота | 100–120 в минуту, примерно два в секунду |
| Отпускание | Дай груди полностью подняться, не отрывая рук |
| Паузы | Как можно короче |

Если ты обучен и готов: **30 нажатий, 2 вдоха**. Если нет: только нажатия, без остановки. Примерно каждые две минуты меняйся с кем-нибудь: уставшие руки давят слишком слабо.

~~~sim
mechanism cpr
~~~

**У детей** чаще сначала останавливается дыхание, поэтому вдохи важнее. Обученные спасатели начинают с 5 вдохов и нажимают не меньше чем на треть глубины грудной клетки. Не знаешь детского порядка — делай как взрослому: это намного лучше, чем ничего. При **утоплении** обученные спасатели тоже начинают с 5 вдохов. Сам в воду не лезь: брось то, что держится на воде.

## Дефибриллятор (АНД)

Ящик со значком сердца и молнии висит в аэропортах, торговых центрах, на вокзалах. Им может воспользоваться любой.

1. Отправь кого-нибудь за ним; нажатия не прекращай.
2. **Включи** и делай то, что говорит голос.
3. Наклей электроды на **голую сухую кожу**, как показано на рисунках на них.
4. Пока прибор анализирует и даёт разряд, человека **никто не касается**.
5. **Сразу продолжай** нажатия.

Прибор не даст разряд, если он не нужен.

~~~sim
sort
Правильно или ошибка?
# Правильно | Ошибка
- Примерно два нажатия в секунду = 1
- Руки прямые, плечи над ладонями = 1
- После каждого нажатия грудь полностью поднимается = 1
- Нажимать на живот = 2
- Остановиться на минуту, чтобы искать пульс = 2
- Держать человека за руку во время разряда = 2
> Сильно, быстро, по центру, с короткими паузами.
~~~

## Задания

1. Найди песню с ритмом 100–120 ударов в минуту и две минуты отбивай его на подушке. Что чувствуют руки?
2. Узнай, где ближайший дефибриллятор: в школе, торговом центре, на станции метро.
3. Найди рядом практический курс, например в Красном Кресте, и поговори о нём с родителями.`,
  },
  [
    q(t("How deep and how fast do you press on an adult's chest during CPR?", "Մեծահասակի սրտի մերսման ժամանակ ի՞նչ խորությամբ և հաճախականությամբ են սեղմում կրծքավանդակը։", "С какой глубиной и частотой нажимают на грудь взрослого при СЛР?"), [t("1–2 cm, 60 a minute", "1–2 սմ, րոպեում 60", "1–2 см, 60 в минуту"), t("5–6 cm, 100–120 a minute", "5–6 սմ, րոպեում 100–120", "5–6 см, 100–120 в минуту"), t("10 cm, 200 a minute", "10 սմ, րոպեում 200", "10 см, 200 в минуту")], 1, t("This depth and rate move enough blood to the brain and let the heart refill.", "Այս խորությունն ու հաճախականությունը բավարար արյուն են հասցնում ուղեղին, և սիրտը հասցնում է նորից լցվել։", "Так к мозгу идёт достаточно крови, а сердце успевает наполниться.")),
    q(t("You have never been trained to give rescue breaths. A man has collapsed and is not breathing normally. What do you do?", "Ներփչումներ անել երբեք չես սովորել։ Տղամարդն ընկել է և նորմալ չի շնչում։ Ի՞նչ ես անում։", "Тебя не учили делать вдохи. Мужчина упал и не дышит нормально. Что делать?"), [t("Nothing, wait for a doctor", "Ոչինչ, սպասում եմ բժշկի", "Ничего, ждать врача"), t("Turn him on his side", "Շրջում եմ կողքի", "Повернуть на бок"), t("Call 112 and press on the chest without stopping", "Զանգում եմ 112 և առանց կանգ առնելու սեղմում կրծքավանդակը", "Позвонить 112 и нажимать на грудь без остановки")], 2, t("Compressions alone are far better than no help.", "Միայն սեղմումները շատ ավելի լավ են, քան անօգնական թողնելը։", "Одни нажатия намного лучше, чем отсутствие помощи.")),
    q(t("The defibrillator says 'Analysing, do not touch the patient'. What do you do?", "Դեֆիբրիլյատորն ասում է․ «Վերլուծում եմ, մի՛ դիպչեք տուժածին»։ Ի՞նչ ես անում։", "Дефибриллятор говорит: «Идёт анализ, не прикасайтесь к пациенту». Что делать?"), [t("Make sure nobody is touching the person", "Համոզվում եմ, որ ոչ ոք չի դիպչում մարդուն", "Убедиться, что человека никто не касается"), t("Keep pressing on the chest", "Շարունակում եմ սեղմել կրծքավանդակը", "Продолжать нажатия"), t("Take the pads off", "Պոկում եմ էլեկտրոդները", "Снять электроды"), t("Hold the person's hand", "Բռնում եմ մարդու ձեռքը", "Держать человека за руку")], 0, t("Movement disturbs the analysis, and the shock is dangerous for whoever is touching.", "Շարժումը խանգարում է վերլուծությանը, իսկ հարվածը վտանգավոր է դիպչողի համար։", "Движение мешает анализу, а разряд опасен для того, кто касается.")),
    q(t("What do you do right after the defibrillator has given a shock?", "Ի՞նչ ես անում դեֆիբրիլյատորի հարվածից անմիջապես հետո։", "Что делать сразу после разряда дефибриллятора?"), [t("Switch the device off", "Անջատում եմ սարքը", "Выключить прибор"), t("Give the person water", "Ջուր եմ տալիս մարդուն", "Дать человеку воды"), t("Wait five minutes", "Սպասում եմ հինգ րոպե", "Подождать пять минут"), t("Continue compressions at once", "Անմիջապես շարունակում եմ սեղմումները", "Сразу продолжить нажатия")], 3, t("After a shock the heart needs time to pump well again, so blood flow must be kept up.", "Հարվածից հետո սրտին ժամանակ է պետք լավ աշխատելու համար, ուստի արյան հոսքը պետք է պահպանել։", "После разряда сердцу нужно время, чтобы снова хорошо качать кровь, поэтому кровоток надо поддерживать.")),
  ],
);

export const choking = lesson(
  "choking",
  ["Choking", "Երբ սնունդը փակում է շնչուղին", "Когда человек подавился"],
  {
    en: ["Tell mild choking from severe", "Give back blows and abdominal thrusts in the right order", "Know what is different for a baby"],
    hy: ["Տարբերել թեթև և ծանր խեղդումը", "Ճիշտ հերթականությամբ անել հարվածներ մեջքին և հրումներ որովայնին", "Իմանալ, թե ինչն է տարբեր մինչև մեկ տարեկան երեխայի դեպքում"],
    ru: ["Отличать лёгкую закупорку от тяжёлой", "Правильно чередовать удары по спине и толчки в живот", "Знать, что иначе у младенца"],
  },
  {
    en: `At a birthday table someone suddenly stops talking, stands up and holds their throat. No sound comes out. This silence is the most important sign: air is not passing at all.

~~~sim
safety level=ask
- Never practise abdominal thrusts on a healthy person: they can injure. Practise on a training vest or manikin with an instructor.
- Never push your fingers blindly into the mouth: you can push the piece deeper.
- After abdominal thrusts the person must be seen by a doctor, even if they feel well.
~~~

## Ask: "Are you choking?"

| | Mild | Severe |
|---|---|---|
| Voice | Can speak | Cannot speak, nods |
| Cough | Strong, loud | Weak or silent |
| Breathing | Breathes in | Cannot breathe in |
| What to do | Encourage: "Cough, keep coughing!" | Act at once |

Do not hit a person who coughs well. A cough is stronger than your hand.

## Severe choking: five and five

1. **Up to 5 back blows.** Stand to the side and a little behind, lean the person **forward**, support the chest with one hand. Strike between the shoulder blades with the heel of the other. After each blow check whether the piece has come out.
2. **Up to 5 abdominal thrusts.** Stand behind, put your arms round the waist. Place a fist between the navel and the ribs, grasp it with the other hand and pull sharply **inwards and upwards**.
3. **Not out? Call 112** on speaker and go on: five and five.
4. **If the person loses consciousness**, lower them to the floor, make sure 112 has been called and begin CPR.

~~~sim
mechanism choking
~~~

## Special cases

- **A baby under one year**: no abdominal thrusts. Lay the baby face down along your forearm, head lower, and give up to 5 back blows; then turn it over and give up to 5 chest thrusts: both hands round the chest, two thumbs on the lower half of the breastbone. A course shows how.
- **A pregnant or very large person**: thrusts are given on the chest instead of the belly.
- **You are alone**: call 112, cough hard; you can lean over the back of a chair and push your upper belly against it.

## So that it does not happen

Cut grapes and sausages lengthwise for small children. No nuts or hard sweets before about the age of five. Do not talk, laugh or run with food in your mouth.

~~~sim
sort
What do you do?
# Encourage to cough | Five and five
- Coughs loudly and says "I'm OK" = 1
- Red face, strong cough, breathes in = 1
- Coughs and can answer = 1
- Holds the throat, silent = 2
- Lips turn blue, no cough = 2
- Cannot say a word, only nods = 2
> While there is a strong cough, do not interfere.
~~~

## Practice

1. On yourself, find the place between the navel and the lower end of the breastbone. Do not press hard.
2. Tell your family at dinner how mild choking differs from severe.
3. If there is a small child in the family, check together which foods and small toys are dangerous.`,
    hy: `Ծննդյան սեղանի շուրջ մեկը հանկարծ լռում է, վեր կենում և բռնում կոկորդը։ Ձայն չի հանում։ Այդ լռությունն ամենակարևոր նշանն է․ օդն ընդհանրապես չի անցնում։

~~~sim
safety level=ask
- Որովայնի հրումները երբեք մի՛ փորձիր առողջ մարդու վրա․ կարող ես վնասել։ Սովորի՛ր հրահանգչի հետ՝ ուսումնական ժիլետի կամ մանեկենի վրա։
- Երբեք մատներդ կուրորեն մի՛ մտցրու տուժածի բերանը․ կարող ես կտորն ավելի խորը հրել։
- Որովայնի հրումներից հետո մարդուն պետք է զննի բժիշկը, նույնիսկ եթե նա իրեն լավ է զգում։
~~~

## Հարցրո՛ւ․ «Խեղդվո՞ւմ եք»

| | Թեթև | Ծանր |
|---|---|---|
| Ձայնը | Կարողանում է խոսել | Չի կարողանում խոսել, գլխով է անում |
| Հազը | Ուժեղ, բարձր | Թույլ կամ անձայն |
| Շնչառությունը | Օդ է ներս քաշում | Չի կարողանում ներշնչել |
| Ինչ անել | Խրախուսի՛ր․ «Հազա՛, շարունակի՛ր հազալ» | Անմիջապես գործի՛ր |

Լավ հազացող մարդուն մի՛ հարվածիր։ Հազն ավելի ուժեղ է, քան քո ձեռքը։

## Ծանր խեղդում․ հինգ և հինգ

1. **Մինչև 5 հարված մեջքին։** Կանգնի՛ր կողքից՝ մի փոքր հետևում, մարդուն թեքի՛ր **առաջ**, մի ձեռքով պահի՛ր կրծքավանդակը։ Մյուս ափի հիմքով հարվածի՛ր թիակների միջև։ Ամեն հարվածից հետո ստուգի՛ր՝ կտորը դուրս եկա՞վ։
2. **Մինչև 5 հրում որովայնին։** Կանգնի՛ր հետևում, գրկի՛ր գոտկատեղը։ Բռունցքդ դի՛ր պորտի և կողոսկրերի միջև, մյուս ձեռքով բռնի՛ր այն և կտրուկ քաշի՛ր **ներս և վեր**։
3. **Դուրս չեկա՞վ․ զանգի՛ր 112**՝ բարձրախոսով, և շարունակի՛ր՝ հինգ և հինգ։
4. **Եթե մարդը կորցնում է գիտակցությունը**, իջեցրո՛ւ հատակին, համոզվի՛ր, որ 112 զանգել են, և սկսի՛ր սրտի մերսում։

~~~sim
mechanism choking
~~~

## Հատուկ դեպքեր

- **Մինչև մեկ տարեկան երեխա․** որովայնի հրումներ չեն անում։ Երեխային բերանքսիվայր պառկեցրո՛ւ նախաբազկիդ վրա՝ գլուխն ավելի ցածր, և արա՛ մինչև 5 հարված մեջքին, հետո շրջի՛ր և արա՛ մինչև 5 հրում կրծքավանդակին՝ երկու ձեռքով գրկելով այն, երկու բութ մատները կրծոսկրի ստորին կեսին։ Ճիշտ ձևը ցույց են տալիս դասընթացում։
- **Հղի կամ շատ մեծ մարմին ունեցող մարդ․** հրումներն անում են ոչ թե որովայնին, այլ կրծքավանդակին։
- **Մենակ ես․** զանգի՛ր 112, ուժեղ հազա՛։ Կարող ես թեքվել աթոռի մեջքի վրա և դրան սեղմել որովայնիդ վերևի մասը։

## Որ չպատահի

Փոքրիկների համար խաղողն ու նրբերշիկը երկայնքով կտրի՛ր։ Մինչև մոտ հինգ տարեկանը՝ ո՛չ ընկույզ, ո՛չ կարծր կոնֆետ։ Լի բերանով մի՛ խոսիր, մի՛ ծիծաղիր և մի՛ վազիր։

~~~sim
sort
Ի՞նչ ես անում։
# Խրախուսել, որ հազա | Հինգ և հինգ
- Բարձր հազում է և ասում «լավ եմ» = 1
- Կարմրած դեմք, ուժեղ հազ, օդ է ներս քաշում = 1
- Հազում է և կարողանում է պատասխանել = 1
- Բռնել է կոկորդը, լուռ է = 2
- Շրթունքները կապտում են, հազ չկա = 2
- Բառ չի կարողանում ասել, միայն գլխով է անում = 2
> Քանի դեռ ուժեղ հազ կա, մի՛ խանգարիր։
~~~

## Առաջադրանքներ

1. Քեզ վրա գտի՛ր պորտի և կրծոսկրի ստորին ծայրի միջև եղած տեղը։ Ուժեղ մի՛ սեղմիր։
2. Ընթրիքի ժամանակ ընտանիքիդ պատմի՛ր, թե ինչով է թեթև խեղդումը տարբերվում ծանրից։
3. Եթե ընտանիքում փոքրիկ կա, միասին ստուգե՛ք, թե որ սնունդն ու մանր խաղալիքներն են վտանգավոր։`,
    ru: `За праздничным столом кто-то вдруг замолкает, встаёт и хватается за горло. Ни звука. Эта тишина — самый важный признак: воздух совсем не проходит.

~~~sim
safety level=ask
- Никогда не отрабатывай толчки в живот на здоровом человеке: можно травмировать. Учись с инструктором на тренировочном жилете или манекене.
- Не лезь пальцами в рот вслепую: можно протолкнуть кусок глубже.
- После толчков в живот человека должен осмотреть врач, даже если ему хорошо.
~~~

## Спроси: «Вы подавились?»

| | Лёгкая закупорка | Тяжёлая |
|---|---|---|
| Голос | Может говорить | Не может говорить, кивает |
| Кашель | Сильный, громкий | Слабый или беззвучный |
| Дыхание | Вдыхает | Не может вдохнуть |
| Что делать | Подбадривай: «Кашляй, кашляй ещё!» | Действуй немедленно |

Не бей того, кто хорошо кашляет. Кашель сильнее твоей руки.

## Тяжёлая закупорка: пять и пять

1. **До 5 ударов по спине.** Встань сбоку и чуть сзади, наклони человека **вперёд**, одной рукой поддержи грудь. Основанием другой ладони ударь между лопатками. После каждого удара проверяй, не вышел ли кусок.
2. **До 5 толчков в живот.** Встань сзади, обхвати за талию. Кулак поставь между пупком и рёбрами, обхвати его другой рукой и резко потяни **на себя и вверх**.
3. **Не вышло? Звони 112** по громкой связи и продолжай: пять и пять.
4. **Если человек теряет сознание**, опусти его на пол, убедись, что в 112 позвонили, и начинай СЛР.

~~~sim
mechanism choking
~~~

## Особые случаи

- **Младенец до года**: толчков в живот не делают. Положи ребёнка лицом вниз вдоль предплечья, головой ниже, и сделай до 5 ударов по спине; потом переверни и сделай до 5 толчков в грудную клетку: обхвати её двумя руками, два больших пальца — на нижней половине грудины. Как именно, показывают на курсе.
- **Беременная или очень крупный человек**: толчки делают в грудную клетку, а не в живот.
- **Ты один**: звони 112, сильно кашляй; можно навалиться верхней частью живота на спинку стула.

## Чтобы этого не случилось

Малышам режь виноград и сосиски вдоль. Примерно до пяти лет — никаких орехов и твёрдых леденцов. Не говори, не смейся и не бегай с едой во рту.

~~~sim
sort
Что делать?
# Подбадривать: кашляй | Пять и пять
- Громко кашляет и говорит «нормально» = 1
- Красное лицо, сильный кашель, вдыхает = 1
- Кашляет и может ответить = 1
- Держится за горло, молчит = 2
- Губы синеют, кашля нет = 2
- Не может сказать ни слова, только кивает = 2
> Пока есть сильный кашель, не мешай.
~~~

## Задания

1. Найди на себе место между пупком и нижним концом грудины. Сильно не дави.
2. За ужином расскажи семье, чем лёгкая закупорка отличается от тяжёлой.
3. Если в семье есть малыш, вместе проверьте, какая еда и мелкие игрушки опасны.`,
  },
  [
    q(t("A man at a café coughs loudly and can say 'something went down the wrong way'. What do you do?", "Սրճարանում տղամարդը բարձր հազում է և կարողանում է ասել․ «Սխալ տեղ գնաց»։ Ի՞նչ ես անում։", "В кафе мужчина громко кашляет и может сказать «не в то горло». Что делать?"), [t("Encourage him to keep coughing", "Խրախուսում եմ, որ շարունակի հազալ", "Подбадривать, чтобы кашлял дальше"), t("Hit him hard on the back", "Ուժեղ հարվածում եմ մեջքին", "Сильно ударить по спине"), t("Give abdominal thrusts", "Հրումներ եմ անում որովայնին", "Делать толчки в живот"), t("Give him bread to swallow", "Հաց եմ տալիս, որ կուլ տա", "Дать хлеба, чтобы проглотил")], 0, t("Air is passing, and a strong cough works better than any blow.", "Օդն անցնում է, իսկ ուժեղ հազն ավելի լավ է օգնում, քան որևէ հարված։", "Воздух проходит, а сильный кашель помогает лучше любого удара.")),
    q(t("Which sign shows that choking is severe?", "Ո՞ր նշանն է ցույց տալիս, որ խեղդումը ծանր է։", "Какой признак говорит о тяжёлой закупорке?"), [t("A loud cough", "Բարձր հազ", "Громкий кашель"), t("Watery eyes", "Արցունքոտ աչքեր", "Слезятся глаза"), t("The person cannot speak or breathe in", "Մարդը չի կարողանում խոսել և ներշնչել", "Человек не может говорить и вдохнуть")], 2, t("Silence means that air is not getting through.", "Լռությունը նշանակում է, որ օդը չի անցնում։", "Тишина означает, что воздух не проходит.")),
    q(t("Why is a doctor needed after abdominal thrusts, even if the food has come out?", "Ինչո՞ւ է որովայնի հրումներից հետո բժիշկ պետք, նույնիսկ եթե կտորը դուրս է եկել։", "Зачем нужен врач после толчков в живот, даже если кусок вышел?"), [t("To check the stomach's acidity", "Ստամոքսի թթվայնությունը ստուգելու համար", "Чтобы проверить кислотность желудка"), t("The thrusts may have injured organs inside", "Հրումները կարող էին վնասել ներքին օրգանները", "Толчки могли повредить внутренние органы"), t("To get a certificate", "Տեղեկանք ստանալու համար", "Чтобы получить справку")], 1, t("The push is strong and an internal injury may not be felt at once.", "Հրումն ուժեղ է, և ներքին վնասվածքը կարող է միանգամից չզգացվել։", "Толчок сильный, и внутренняя травма может ощущаться не сразу.")),
    order(t("An adult is choking severely. Put your actions in order.", "Մեծահասակը ծանր խեղդվում է։ Դասավորի՛ր քո գործողությունները։", "У взрослого тяжёлая закупорка. Расставь действия по порядку."), [t("Lean the person forward", "Մարդուն թեքել առաջ", "Наклонить человека вперёд"), t("Up to 5 back blows", "Մինչև 5 հարված մեջքին", "До 5 ударов по спине"), t("Up to 5 abdominal thrusts", "Մինչև 5 հրում որովայնին", "До 5 толчков в живот"), t("Call 112 on speaker and repeat", "Զանգել 112 բարձրախոսով և կրկնել", "Позвонить 112 по громкой связи и повторять"), t("If consciousness is lost, begin CPR", "Գիտակցությունը կորցնելիս սկսել սրտի մերսում", "При потере сознания начать СЛР")], t("If somebody is near, let them call at once while you act.", "Եթե կողքիդ մարդ կա, թող նա անմիջապես զանգի, մինչ դու գործում ես։", "Если рядом кто-то есть, пусть звонит сразу, пока ты действуешь.")),
  ],
);

export const severeBleeding = lesson(
  "severe-bleeding",
  ["Severe bleeding", "Ուժեղ արյունահոսություն", "Сильное кровотечение"],
  {
    en: ["Recognise bleeding that threatens life", "Press, pack and bandage a wound", "Explain when and how a tourniquet is used"],
    hy: ["Ճանաչել կյանքին սպառնացող արյունահոսությունը", "Սեղմել, լցնել և վիրակապել վերքը", "Բացատրել, թե երբ և ինչպես են օգտագործում լարանը"],
    ru: ["Узнавать кровотечение, опасное для жизни", "Прижимать, тампонировать и бинтовать рану", "Объяснять, когда и как используют жгут"],
  },
  {
    en: `An adult has about five litres of blood. When a large vessel is damaged, minutes matter. The good news: the main tool is always with you. It is your hands.

~~~sim
safety level=ask
- Call 112 at once, on speaker.
- Wear gloves, or use a plastic bag over your hand. Wash well afterwards.
- Learn the tourniquet only with an instructor. Never tighten one on a friend "to try it".
~~~

## Is it dangerous?

Blood **spurts**, **pours without stopping**, **soaks through** clothes or makes a **puddle**. The person becomes pale, cold, sweaty, confused. These are signs of **shock**: too little blood is reaching the organs.

## Three steps

1. **Press hard** on the wound with a dressing, a clean cloth, or simply your hand. Lean in with your weight. Do not lift it to look.
2. **Pack a deep wound** on an arm, a leg or in the groin: push gauze or clean cloth inside, right down to the bleeding place, and press again. Do not pack wounds of the chest or belly.
3. **Bandage tightly** over the dressing. If blood comes through, press harder and put another layer on top.

Lay the person down and cover them: a cold person's blood clots worse. Give nothing to drink.

~~~sim
mechanism bleeding
~~~

## The tourniquet

It is needed when bleeding from an **arm or leg** threatens life and pressing does not stop it, or when pressing is impossible.

| Rule | Why |
|---|---|
| 5–7 cm above the wound, not on a joint | Bones of a joint keep the vessels from closing |
| Tighten until the bleeding stops | A loose one makes bleeding worse |
| It hurts a lot, and that is normal | Warn the person |
| Write down the time | Doctors need it |
| Do not loosen it yourself | Bleeding returns; doctors take it off |

A factory-made tourniquet is much more reliable than a belt or string. The Russian procedure has the same order: direct pressure, pressure bandage, tourniquet.

## An object in the wound, a cut-off finger

Do not pull out a knife or glass: press **around** it and fix it with rolls of bandage. Wrap a cut-off finger in a clean damp cloth, put it in a bag and put that bag into another with cold water and ice. The finger must not touch the ice.

~~~sim
sort
Help or harm?
# Helps | Does harm
- Press with all your weight = 1
- Cover the person with a jacket = 1
- Note the time of the tourniquet = 1
- Lift the cloth every minute = 2
- Pull out the glass = 2
- Loosen the tourniquet to "let the leg rest" = 2
> Press, do not peep, do not let go until help arrives.
~~~

## Practice

1. Press on a bathroom scale with straight arms. Remember what 10 kg feels like and hold it for two minutes.
2. Bandage a friend's forearm over a folded napkin. The fingers must stay warm and pink.
3. Look in your family's car kit: is there a tourniquet, gauze, gloves?`,
    hy: `Մեծահասակն ունի մոտ հինգ լիտր արյուն։ Երբ խոշոր անոթ է վնասվում, րոպեներն են որոշում ամեն ինչ։ Լավ լուրն այն է, որ գլխավոր գործիքը միշտ քեզ հետ է՝ քո ձեռքերը։

~~~sim
safety level=ask
- Անմիջապես զանգի՛ր 112՝ բարձրախոսով։
- Ձեռնո՛ց հագիր կամ ձեռքիդ տոպրակ անցկացրու։ Հետո լավ լվացվի՛ր։
- Լարան դնել սովորի՛ր միայն հրահանգչի հետ։ Երբեք մի՛ ձգիր այն ընկերոջդ վրա «փորձելու համար»։
~~~

## Վտանգավո՞ր է

Արյունը **շիթով է խփում**, **անդադար հոսում է**, **թրջում** է հագուստը կամ **լճակ** է առաջացնում։ Մարդը գունատվում է, սառում, քրտնում, շփոթված է։ Սրանք **շոկի** նշաններ են․ օրգաններին քիչ արյուն է հասնում։

## Երեք քայլ

1. **Ուժեղ սեղմի՛ր** վերքը բարձիկով, մաքուր կտորով կամ պարզապես ձեռքով։ Հենվի՛ր ամբողջ ծանրությամբ։ Մի՛ բարձրացրու, որ նայես։
2. **Խորը վերքը լցրո՛ւ**, եթե այն թևի, ոտքի կամ աճուկի վրա է․ թանզիֆը կամ մաքուր կտորը մտցրո՛ւ ներս՝ մինչև արյունահոսող տեղը, և նորից սեղմի՛ր։ Կրծքավանդակի և որովայնի վերքերը չեն լցնում։
3. **Պինդ վիրակապի՛ր** բարձիկի վրայից։ Եթե արյունը թափանցում է, ավելի ուժեղ սեղմի՛ր և վրայից ևս մեկ շերտ դի՛ր։

Մարդուն պառկեցրո՛ւ և ծածկի՛ր․ սառած մարդու արյունն ավելի վատ է մակարդվում։ Ոչինչ մի՛ տուր խմելու։

~~~sim
mechanism bleeding
~~~

## Լարանը

Այն պետք է այն դեպքում, երբ **թևի կամ ոտքի** արյունահոսությունը սպառնում է կյանքին, իսկ սեղմելը չի օգնում կամ հնարավոր չէ։

| Կանոն | Ինչու |
|---|---|
| Վերքից 5–7 սմ վերև, ոչ հոդի վրա | Հոդի ոսկրերը թույլ չեն տալիս, որ անոթները սեղմվեն |
| Ձգել, մինչև արյունը կանգնի | Թույլ ձգվածն ուժեղացնում է արյունահոսությունը |
| Շատ է ցավում, և դա բնական է | Նախապես ասա՛ մարդուն |
| Գրել ժամը | Բժիշկներին դա պետք է |
| Ինքդ մի՛ թուլացրու | Արյունը նորից կհոսի․ լարանը հանում են բժիշկները |

Գործարանային լարանը շատ ավելի հուսալի է, քան գոտին կամ պարանը։ Ռուսաստանյան կարգում հերթականությունը նույնն է՝ ուղղակի սեղմում, սեղմող վիրակապ, լարան։

## Առարկա վերքի մեջ, կտրված մատ

Դանակը կամ ապակին մի՛ հանիր․ սեղմի՛ր դրա **շուրջը** և ամրացրո՛ւ վիրակապի գլաններով։ Կտրված մատը փաթաթի՛ր մաքուր խոնավ կտորով, դի՛ր տոպրակի մեջ, իսկ այդ տոպրակը՝ սառը ջրով և սառույցով մեկ ուրիշ տոպրակի մեջ։ Մատը սառույցին չպետք է դիպչի։

~~~sim
sort
Օգնո՞ւմ է, թե՞ վնասում։
# Օգնում է | Վնասում է
- Սեղմել ամբողջ ծանրությամբ = 1
- Մարդուն ծածկել բաճկոնով = 1
- Գրել լարանը դնելու ժամը = 1
- Ամեն րոպե բարձրացնել կտորը = 2
- Հանել ապակին = 2
- Թուլացնել լարանը, որ «ոտքը հանգստանա» = 2
> Սեղմի՛ր, մի՛ նայիր տակը, մինչև օգնության գալը բաց մի՛ թող։
~~~

## Առաջադրանքներ

1. Ուղիղ ձեռքերով սեղմի՛ր հատակի կշեռքը։ Հիշի՛ր, թե ինչ է 10 կգ-ը, և պահի՛ր երկու րոպե։
2. Ընկերոջդ նախաբազուկը վիրակապի՛ր ծալած անձեռոցիկի վրայից։ Մատները պետք է տաք և վարդագույն մնան։
3. Նայի՛ր ձեր մեքենայի դեղատուփը․ կա՞ն լարան, թանզիֆ, ձեռնոցներ։`,
    ru: `У взрослого около пяти литров крови. Когда повреждён крупный сосуд, счёт идёт на минуты. Хорошая новость: главный инструмент всегда с тобой. Это твои руки.

~~~sim
safety level=ask
- Сразу звони 112 по громкой связи.
- Надень перчатки или пакет на руку. Потом хорошо вымойся.
- Накладывать жгут учись только с инструктором. Никогда не затягивай его на друге «для пробы».
~~~

## Опасно ли это?

Кровь **бьёт струёй**, **льётся не переставая**, **пропитывает** одежду или собирается в **лужу**. Человек бледнеет, холодеет, потеет, путается. Это признаки **шока**: к органам поступает слишком мало крови.

## Три шага

1. **Сильно прижми** рану салфеткой, чистой тканью или просто рукой. Навались весом. Не поднимай, чтобы посмотреть.
2. **Глубокую рану** на руке, ноге или в паху **заполни**: введи марлю или чистую ткань внутрь, до места кровотечения, и снова прижми. Раны груди и живота не тампонируют.
3. **Туго забинтуй** поверх салфетки. Если кровь проступает, прижми сильнее и добавь слой сверху.

Уложи человека и укрой: у замёрзшего кровь сворачивается хуже. Пить не давай.

~~~sim
mechanism bleeding
~~~

## Жгут

Он нужен, когда кровотечение из **руки или ноги** угрожает жизни, а прижатие не помогает или невозможно.

| Правило | Почему |
|---|---|
| На 5–7 см выше раны, не на сустав | Кости сустава не дают сосудам сжаться |
| Затягивать, пока кровь не остановится | Слабый жгут усиливает кровотечение |
| Это очень больно, и так должно быть | Предупреди человека |
| Записать время | Оно нужно врачам |
| Самому не ослаблять | Кровь пойдёт снова; снимают жгут врачи |

Заводской жгут гораздо надёжнее ремня или верёвки. В российском порядке та же очерёдность: прямое давление, давящая повязка, жгут.

## Предмет в ране, отрезанный палец

Нож или стекло не вытаскивай: прижми **вокруг** и закрепи валиками бинта. Отрезанный палец заверни в чистую влажную ткань, положи в пакет, а его — в другой пакет с холодной водой и льдом. Палец не должен касаться льда.

~~~sim
sort
Помогает или вредит?
# Помогает | Вредит
- Прижимать всем весом = 1
- Укрыть человека курткой = 1
- Записать время наложения жгута = 1
- Каждую минуту приподнимать ткань = 2
- Вытащить стекло = 2
- Ослабить жгут, чтобы «нога отдохнула» = 2
> Прижимай, не подглядывай и не отпускай, пока не приедет помощь.
~~~

## Задания

1. Прямыми руками нажми на напольные весы. Запомни, как ощущаются 10 кг, и удержи их две минуты.
2. Забинтуй другу предплечье поверх сложенной салфетки. Пальцы должны остаться тёплыми и розовыми.
3. Загляни в автомобильную аптечку семьи: есть ли там жгут, марля, перчатки?`,
  },
  [
    q(t("Blood is pouring from a deep cut on the forearm. What is the very first treatment?", "Նախաբազկի խորը կտրվածքից արյուն է հորդում։ Ո՞րն է ամենաառաջին օգնությունը։", "Из глубокого пореза на предплечье льётся кровь. С чего начать?"), [t("Rinse it with iodine", "Լվանալ յոդով", "Промыть йодом"), t("Press on it firmly", "Ուժեղ սեղմել վերքը", "Сильно прижать рану"), t("Look for a tourniquet for ten minutes", "Տասը րոպե լարան փնտրել", "Десять минут искать жгут")], 1, t("Direct pressure works at once and needs no equipment.", "Ուղղակի սեղմումն անմիջապես է գործում և սարքավորում չի պահանջում։", "Прямое давление действует сразу и не требует ничего.")),
    q(t("Where is a tourniquet placed?", "Որտե՞ղ են դնում լարանը։", "Куда накладывают жгут?"), [t("Directly on the wound", "Ուղիղ վերքի վրա", "Прямо на рану"), t("On the knee or elbow joint", "Ծնկի կամ արմնկի հոդի վրա", "На коленный или локтевой сустав"), t("Around the neck", "Պարանոցի շուրջը", "На шею"), t("5–7 cm above the wound, not on a joint", "Վերքից 5–7 սմ վերև, ոչ հոդի վրա", "На 5–7 см выше раны, не на сустав")], 3, t("Above the wound the vessels can be squeezed shut; on a joint the bones prevent it.", "Վերքից վերև անոթները կարելի է սեղմել, իսկ հոդի վրա ոսկրերը խանգարում են։", "Выше раны сосуды можно пережать, а на суставе мешают кости.")),
    q(t("A tourniquet has stopped the bleeding, but the person says it hurts badly. What do you do?", "Լարանը կանգնեցրել է արյունը, բայց մարդն ասում է, որ շատ է ցավում։ Ի՞նչ ես անում։", "Жгут остановил кровь, но человек говорит, что очень больно. Что делать?"), [t("Leave it, tell the time to the ambulance crew, calm the person", "Թողնում եմ, բրիգադին ասում եմ ժամը, հանգստացնում եմ մարդուն", "Оставить, сообщить бригаде время, успокоить человека"), t("Loosen it for five minutes", "Հինգ րոպեով թուլացնում եմ", "Ослабить на пять минут"), t("Take it off", "Հանում եմ", "Снять")], 0, t("Pain is expected. Loosening brings the bleeding back.", "Ցավը սպասելի է։ Թուլացնելիս արյունը նորից կհոսի։", "Боль ожидаема. Если ослабить, кровь пойдёт снова.")),
    q(t("Which group of signs suggests shock from blood loss?", "Ո՞ր նշաններն են վկայում արյան կորստից առաջացած շոկի մասին։", "Какие признаки говорят о шоке из-за потери крови?"), [t("Red face, loud voice, appetite", "Կարմիր դեմք, բարձր ձայն, ախորժակ", "Красное лицо, громкий голос, аппетит"), t("Itching and sneezing", "Քոր և փռշտոց", "Зуд и чихание"), t("Pale, cold, sweaty skin and confusion", "Գունատ, սառը, քրտնած մաշկ և շփոթվածություն", "Бледная, холодная, потная кожа и спутанность")], 2, t("The body keeps blood for the heart and brain, so the skin turns pale and cold.", "Մարմինն արյունը պահում է սրտի և ուղեղի համար, ուստի մաշկը գունատվում և սառում է։", "Организм бережёт кровь для сердца и мозга, поэтому кожа бледнеет и холодеет.")),
  ],
);

export const fractures = lesson(
  "fractures-and-spine",
  ["Broken bones and the spine", "Կոտրվածք և ողնաշար", "Переломы и позвоночник"],
  {
    en: ["Recognise a possible fracture", "Keep an injured limb still", "Act correctly when the spine may be injured"],
    hy: ["Ճանաչել հնարավոր կոտրվածքը", "Անշարժ պահել վնասված վերջույթը", "Ճիշտ գործել, երբ ողնաշարը կարող է վնասված լինել"],
    ru: ["Узнавать возможный перелом", "Обеспечивать неподвижность повреждённой конечности", "Правильно действовать при возможной травме позвоночника"],
  },
  {
    en: `A broken bone is not only pain. Its sharp end lies next to vessels and nerves. Each unnecessary movement can turn a simple fracture into a difficult one. That is why the main rule is short: **do not move, support**.

~~~sim
safety level=ask
- Do not try to set a bone or straighten a limb.
- Heavy bleeding comes first, the bone second.
- After a fall from a height, a dive or a road accident, think of the spine.
~~~

## How to recognise it

- strong pain that grows with movement or touch;
- swelling, a bruise, an unusual shape or angle;
- the person cannot use the limb or stand on it;
- a crack was heard, or bone can be seen in the wound.

Only an **X-ray** gives the answer. If in doubt, treat it as a fracture.

## What to do

| Situation | Action |
|---|---|
| Arm, wrist, collarbone | The person holds it against the body; a sling from a scarf helps |
| Leg | Leave it as it lies, put rolled clothes on both sides, call 112 |
| Open fracture | Cover with a sterile dressing, press around, do not push the bone in |
| Fingers | Tie loosely to the neighbouring finger |

Support the limb **above and below** the injury. Take off rings and a watch before the swelling grows. Put cold on it through a cloth for up to 20 minutes. Check the fingers or toes: are they warm, is there feeling? Give no food or drink: an operation may be needed.

If the ambulance is coming soon, **do not make splints**: your hands and a jacket are enough. A splint is for places where help is hours away, and you learn to make one on a course.

~~~sim
diagram skeleton
~~~

## The spine

Suspect an injury if there is pain in the neck or back, numbness or weakness in the arms or legs, or if the accident was serious.

1. Ask the person **not to move** and not to nod. Let them answer in words.
2. If they are conscious, you can kneel at the head and support it with your hands **in the position it is in**. Never turn or pull it by force.
3. Call 112 and wait. Move the person only if there is danger to life: fire, water, traffic.
4. If the person does not breathe normally, **CPR is more important** than the spine.

~~~sim
sort
Right or wrong for a possible fracture?
# Right | Wrong
- Support above and below the injury = 1
- Take off the ring early = 1
- Cold through a cloth = 1
- Pull the leg to straighten it = 2
- "Try to walk a little" = 2
- Push the bone back in = 2
> If you do not know what to do, do not move it.
~~~

## Practice

1. Make a sling from a large scarf for a friend. The hand should be a little higher than the elbow.
2. Find on yourself: collarbone, breastbone, shin. Which bones lie right under the skin?
3. Explain why a person with a neck injury should not nod.`,
    hy: `Կոտրված ոսկորը միայն ցավ չէ։ Դրա սուր ծայրն անոթների և նյարդերի կողքին է։ Ամեն ավելորդ շարժում պարզ կոտրվածքը կարող է բարդացնել։ Ուստի գլխավոր կանոնը կարճ է՝ **չշարժել, պահել**։

~~~sim
safety level=ask
- Մի՛ փորձիր ոսկորը տեղը գցել կամ վերջույթն ուղղել։
- Նախ՝ ուժեղ արյունահոսությունը, հետո՝ ոսկորը։
- Բարձրությունից ընկնելուց, ջուրը ցատկելուց կամ ճանապարհային վթարից հետո հիշի՛ր ողնաշարի մասին։
~~~

## Ինչպես ճանաչել

- ուժեղ ցավ, որը սաստկանում է շարժվելիս կամ դիպչելիս,
- այտուց, կապտուկ, անսովոր ձև կամ անկյուն,
- մարդը չի կարողանում օգտագործել վերջույթը կամ կանգնել ոտքի վրա,
- ճրթոց է լսվել, կամ վերքի մեջ ոսկոր է երևում։

Պատասխանը տալիս է միայն **ռենտգենը**։ Եթե կասկածում ես, վարվի՛ր այնպես, ասես կոտրվածք է։

## Ինչ անել

| Դեպքը | Գործողությունը |
|---|---|
| Թև, դաստակ, անրակ | Մարդն ինքը պահում է մարմնին սեղմած, օգնում է շարֆից արված կապը |
| Ոտք | Թո՛ղ այնպես, ինչպես կա, երկու կողմից փաթաթած հագուստ դի՛ր, զանգի՛ր 112 |
| Բաց կոտրվածք | Ծածկի՛ր ստերիլ բարձիկով, սեղմի՛ր շուրջը, ոսկորը ներս մի՛ հրիր |
| Մատներ | Թույլ կապի՛ր հարևան մատին |

Վերջույթը պահի՛ր վնասվածքից **վերև և ներքև**։ Մատանին ու ժամացույցը հանի՛ր, քանի դեռ այտուցը չի մեծացել։ Կտորի միջով սառը դի՛ր՝ մինչև 20 րոպե։ Ստուգի՛ր մատները․ տա՞ք են, զգո՞ւմ է մարդը հպումը։ Ուտելիք և խմիչք մի՛ տուր․ գուցե վիրահատություն պետք լինի։

Եթե շտապօգնությունը շուտ է գալու, **բեկակալ մի՛ պատրաստիր**․ քո ձեռքերն ու մի բաճկոն բավական են։ Բեկակալը պետք է այնտեղ, որտեղ օգնությունը ժամերով հեռու է, և այն դնել սովորում են դասընթացում։

~~~sim
diagram skeleton
~~~

## Ողնաշարը

Կասկածի՛ր վնասվածք, եթե պարանոցը կամ մեջքը ցավում է, ձեռքերը կամ ոտքերը թմրած են կամ թույլ, կամ եթե վթարը լուրջ է եղել։

1. Խնդրի՛ր մարդուն **չշարժվել** և գլխով չանել։ Թող պատասխանի խոսքով։
2. Եթե գիտակից է, կարող ես ծնկել գլխի մոտ և ձեռքերով պահել այն **այն դիրքով, որով կա**։ Երբեք ուժով մի՛ պտտիր և մի՛ քաշիր։
3. Զանգի՛ր 112 և սպասի՛ր։ Տեղափոխի՛ր միայն այն դեպքում, եթե կյանքին վտանգ է սպառնում՝ կրակ, ջուր, երթևեկություն։
4. Եթե մարդը նորմալ չի շնչում, **սրտի մերսումն ավելի կարևոր է**, քան ողնաշարը։

~~~sim
sort
Հնարավոր կոտրվածքի դեպքում ճի՞շտ է, թե՞ սխալ։
# Ճիշտ է | Սխալ է
- Պահել վնասվածքից վերև և ներքև = 1
- Շուտ հանել մատանին = 1
- Սառը դնել կտորի միջով = 1
- Քաշել ոտքը, որ ուղղվի = 2
- «Փորձիր մի քիչ քայլել» = 2
- Ոսկորը ներս հրել = 2
> Եթե չգիտես՝ ինչ անել, մի՛ շարժիր։
~~~

## Առաջադրանքներ

1. Մեծ շարֆից ընկերոջդ թևի համար կապ պատրաստի՛ր։ Դաստակը պետք է արմունկից մի փոքր բարձր լինի։
2. Քեզ վրա գտի՛ր անրակը, կրծոսկրը, ոլոքը (սրունքի մեծ ոսկրը)։ Ո՞ր ոսկորներն են հենց մաշկի տակ։
3. Բացատրի՛ր, թե ինչու պարանոցի վնասվածք ունեցողը չպետք է գլխով անի։`,
    ru: `Сломанная кость — это не только боль. Её острый край лежит рядом с сосудами и нервами. Каждое лишнее движение может превратить простой перелом в сложный. Поэтому главное правило короткое: **не двигать, поддерживать**.

~~~sim
safety level=ask
- Не пытайся вправить кость или выпрямить конечность.
- Сначала сильное кровотечение, потом кость.
- После падения с высоты, ныряния или ДТП помни о позвоночнике.
~~~

## Как узнать

- сильная боль, которая растёт от движения или прикосновения;
- отёк, синяк, необычная форма или угол;
- человек не может пользоваться рукой или встать на ногу;
- был слышен хруст или в ране видна кость.

Ответ даёт только **рентген**. Сомневаешься — действуй как при переломе.

## Что делать

| Ситуация | Действие |
|---|---|
| Рука, запястье, ключица | Человек сам прижимает её к телу; помогает косынка из шарфа |
| Нога | Оставь как лежит, с обеих сторон положи свёрнутую одежду, звони 112 |
| Открытый перелом | Закрой стерильной салфеткой, прижми вокруг, кость не вдавливай |
| Пальцы | Свободно привяжи к соседнему |

Поддерживай конечность **выше и ниже** травмы. Сними кольца и часы, пока отёк не вырос. Приложи холод через ткань до 20 минут. Проверь пальцы: тёплые ли, чувствуют ли? Не давай есть и пить: может понадобиться операция.

Если скорая приедет скоро, **шину не делай**: хватит твоих рук и куртки. Шина нужна там, где до помощи несколько часов, и накладывать её учат на курсе.

~~~sim
diagram skeleton
~~~

## Позвоночник

Подозревай травму, если болит шея или спина, руки или ноги онемели или ослабели либо если авария была серьёзной.

1. Попроси человека **не двигаться** и не кивать. Пусть отвечает словами.
2. Если он в сознании, можно встать на колени у головы и поддерживать её руками **в том положении, в каком она есть**. Никогда не поворачивай и не тяни силой.
3. Звони 112 и жди. Перемещай человека, только если есть угроза жизни: огонь, вода, машины.
4. Если человек не дышит нормально, **СЛР важнее** позвоночника.

~~~sim
sort
Верно или неверно при возможном переломе?
# Верно | Неверно
- Поддерживать выше и ниже травмы = 1
- Пораньше снять кольцо = 1
- Холод через ткань = 1
- Потянуть ногу, чтобы выпрямить = 2
- «Попробуй немного пройтись» = 2
- Вдавить кость обратно = 2
> Не знаешь, что делать, — не двигай.
~~~

## Задания

1. Сделай другу косынку для руки из большого шарфа. Кисть должна быть чуть выше локтя.
2. Найди на себе ключицу, грудину, большеберцовую кость. Какие кости лежат прямо под кожей?
3. Объясни, почему человеку с травмой шеи нельзя кивать.`,
  },
  [
    q(t("How can you be certain that a bone is broken?", "Ինչպե՞ս կարելի է վստահ իմանալ, որ ոսկորը կոտրված է։", "Как точно узнать, что кость сломана?"), [t("By an X-ray", "Ռենտգենով", "По рентгену"), t("By the colour of the bruise", "Կապտուկի գույնով", "По цвету синяка"), t("By asking the person to jump", "Մարդուն խնդրելով ցատկել", "Попросив человека попрыгать"), t("By pressing hard on the place", "Տեղն ուժեղ սեղմելով", "Сильно надавив на это место")], 0, t("A bad sprain and a fracture can look the same, so doubtful cases are treated as fractures.", "Ուժեղ ոլորումն ու կոտրվածքը կարող են նույն տեսքն ունենալ, ուստի կասկածելի դեպքում վարվում են ինչպես կոտրվածքի ժամանակ։", "Сильное растяжение и перелом могут выглядеть одинаково, поэтому в сомнительных случаях действуют как при переломе.")),
    q(t("The shin is at an odd angle. The ambulance will arrive in ten minutes. What do you do?", "Սրունքն անսովոր անկյան տակ է։ Շտապօգնությունը կգա տասը րոպեից։ Ի՞նչ ես անում։", "Голень под странным углом. Скорая будет через десять минут. Что делать?"), [t("Straighten the leg", "Ուղղում եմ ոտքը", "Выпрямить ногу"), t("Keep the leg as it lies and support it", "Ոտքը թողնում եմ այնպես, ինչպես կա, և ամրացնում եմ կողքերից", "Оставить ногу как лежит и поддерживать её"), t("Help the person hop to a bench", "Օգնում եմ մեկ ոտքով հասնել նստարանին", "Помочь допрыгать до скамейки")], 1, t("Movement can injure vessels and nerves near the broken end.", "Շարժումը կարող է վնասել կոտրված ծայրին մոտ անոթներն ու նյարդերը։", "Движение может повредить сосуды и нервы у места перелома.")),
    q(t("When is it right to move a person who may have a spinal injury?", "Ե՞րբ է ճիշտ տեղափոխել մարդուն, որի ողնաշարը գուցե վնասված է։", "Когда правильно перемещать человека с возможной травмой позвоночника?"), [t("When the ground is uncomfortable", "Երբ գետինն անհարմար է", "Когда на земле неудобно"), t("When passers-by ask for it", "Երբ անցորդներն են խնդրում", "Когда просят прохожие"), t("When there is a danger to life, such as fire", "Երբ կյանքին վտանգ է սպառնում, օրինակ՝ հրդեհ է", "Когда есть угроза жизни, например пожар")], 2, t("Moving is a risk that is justified only by a greater one.", "Տեղափոխելը վտանգ է, որն արդարացվում է միայն ավելի մեծ վտանգով։", "Перемещение — риск, который оправдан только большим риском.")),
    q(t("Why take a ring off an injured hand early?", "Ինչո՞ւ է պետք վնասված ձեռքից մատանին շուտ հանել։", "Зачем пораньше снять кольцо с повреждённой руки?"), [t("So that it does not get lost", "Որ չկորչի", "Чтобы не потерялось"), t("Metal cools the hand", "Մետաղը սառեցնում է ձեռքը", "Металл охлаждает руку"), t("It spoils the X-ray machine", "Փչացնում է ռենտգենի սարքը", "Оно портит рентген-аппарат"), t("When the finger swells, the ring will squeeze it", "Երբ մատն ուռչի, մատանին կսեղմի այն", "Когда палец отечёт, кольцо его пережмёт")], 3, t("Later the ring will not come off and can stop the blood flow.", "Հետո մատանին չի հանվի և կարող է կանգնեցնել արյան հոսքը։", "Потом кольцо не снять, и оно может перекрыть кровоток.")),
  ],
);
