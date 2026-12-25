import { lesson, q, t } from "../../types";

/** Sources are listed in grade-9.ts. */

export const heatAndCold = lesson(
  "heat-and-cold",
  ["Heat stroke and hypothermia", "Ջերմահարում և գերսառեցում", "Тепловой удар и переохлаждение"],
  {
    en: ["Tell heat exhaustion from heat stroke", "Cool an overheated person quickly", "Warm a person with hypothermia or frostbite safely"],
    hy: ["Տարբերել ջերմային հյուծումը ջերմահարումից", "Արագ սառեցնել գերտաքացած մարդուն", "Անվտանգ տաքացնել գերսառած կամ ցրտահարված մարդուն"],
    ru: ["Отличать тепловое истощение от теплового удара", "Быстро охлаждать перегревшегося человека", "Безопасно согревать при переохлаждении и обморожении"],
  },
  {
    en: `The human body works well at about 37 °C. A few degrees up or down and first the head stops thinking clearly, then the heart is in danger. In Armenia both happen: July in Yerevan and January in the mountains.

~~~sim
safety level=ask
- Confusion, strange behaviour or loss of consciousness in heat or cold: call 112 at once.
- Never leave a child or an animal in a parked car, even for a few minutes.
- Do not give drinks to a person who is confused or drowsy.
~~~

## Too hot

| | Heat exhaustion | Heat stroke |
|---|---|---|
| Mind | Clear, tired | **Confused, restless, may collapse** |
| Signs | Headache, dizziness, thirst, heavy sweating, nausea | Very hot body, possible seizure |
| Action | Shade, rest, water | **112 and cooling at once** |

**Heat exhaustion**: take the person to a cool place, remove extra clothing, let them drink water in small sips, wet the skin and fan it. They should feel better **within 30 minutes**. If not, call 112.

**Heat stroke** is a race. Call 112 and begin cooling without waiting: the best way is cold water up to the neck, with an adult holding the person. If there is no bath, use wet sheets, water from a hose, a fan, and cold packs on the neck, armpits and groin. Cool first, transport later.

## Too cold

Hypothermia begins when the body is **colder than 35 °C**. It does not need severe frost: rain, wind and wet clothes are enough at +8 °C.

- **Mild**: the person shivers, their teeth chatter, but they answer sensibly.
- **Severe**: **shivering stops**, speech is slurred, they stumble and want to sleep. Call 112.

What to do: shelter from the wind, **replace wet clothes with dry ones**, put something under the person, wrap them up with the head covered. If they are fully awake, give a warm sweet drink. Move them **gently**. No alcohol: it opens the vessels in the skin and heat escapes.

## Frostbite

Fingers, toes, nose, ears: the skin is pale, hard and numb. **Do not rub it**, least of all with snow. Do not hold it near a fire or a heater: numb skin burns unnoticed. Warm it with body heat, for example fingers in an armpit, or with comfortably warm water, but only if the skin will not freeze again, and see a doctor.

~~~sim
sort
What helps and what harms?
# Helps | Does harm
- Wet sheets and a fan in heat stroke = 1
- Dry clothes for a frozen person = 1
- Fingers warmed in an armpit = 1
- Rub a white ear with snow = 2
- Alcohol "to get warm" = 2
- Water for a confused person = 2
> Watch the mind first: confusion means 112.
~~~

## Practice

1. Make a plan for a match at 35 °C: when to play, how much shade, who brings water.
2. Look at the weather on a cold, windy day and compare the temperature with the "feels like" figure.
3. Explain to a grandparent why vodka does not warm you.`,
    hy: `Մարդու մարմինը լավ է աշխատում մոտ 37 °C-ում։ Մի քանի աստիճան վեր կամ վար, և նախ գլուխն է դադարում պարզ մտածել, հետո վտանգվում է սիրտը։ Հայաստանում երկուսն էլ լինում են՝ հուլիսը Երևանում և հունվարը լեռներում։

~~~sim
safety level=ask
- Եթե շոգին կամ ցրտին մարդը շփոթված է, տարօրինակ է վարվում կամ կորցնում է գիտակցությունը, անմիջապես զանգի՛ր 112։
- Երեխային կամ կենդանուն երբեք մի՛ թողեք կանգնած մեքենայում, նույնիսկ մի քանի րոպե։
- Շփոթված կամ քնկոտ մարդուն խմիչք մի՛ տուր։
~~~

## Չափազանց շոգ է

| | Ջերմային հյուծում | Ջերմահարում |
|---|---|---|
| Գիտակցությունը | Պարզ է, մարդը հոգնած է | **Շփոթված է, անհանգիստ, կարող է ընկնել** |
| Նշանները | Գլխացավ, գլխապտույտ, ծարավ, առատ քրտինք, սրտխառնոց | Շատ տաք մարմին, հնարավոր են ցնցումներ |
| Գործողությունը | Ստվեր, հանգիստ, ջուր | **112 և անմիջապես սառեցում** |

**Ջերմային հյուծում․** մարդուն տա՛ր զով տեղ, հանի՛ր ավելորդ հագուստը, թող փոքր կումերով ջուր խմի, մաշկը թրջի՛ր և հովհարի՛ր։ **30 րոպեի ընթացքում** պետք է լավանա։ Եթե ոչ՝ զանգի՛ր 112։

**Ջերմահարման** դեպքում ամեն րոպեն թանկ է։ Զանգի՛ր 112 և առանց սպասելու սկսի՛ր սառեցնել․ լավագույն միջոցը սառը ջուրն է՝ մինչև պարանոցը, երբ մեծահասակը պահում է մարդուն։ Եթե լոգարան չկա, օգտագործի՛ր թաց սավաններ, փողրակից եկող ջուր, օդափոխիչ, սառը պարկեր՝ պարանոցին, թևատակերին և աճուկին։ Նախ սառեցնում են, հետո տեղափոխում։

## Չափազանց ցուրտ է

Գերսառեցումն սկսվում է, երբ մարմինը **35 °C-ից սառն է**։ Ուժեղ սառնամանիք պետք չէ․ +8 °C-ում էլ բավական են անձրևը, քամին և թաց հագուստը։

- **Թեթև․** մարդը դողում է, ատամներն իրար են զարկվում, բայց խելամիտ է պատասխանում։
- **Ծանր․** **դողը դադարում է**, խոսքն անհասկանալի է, մարդը սայթաքում է և ուզում է քնել։ Զանգի՛ր 112։

Ինչ անել․ պաշտպանի՛ր քամուց, **թաց հագուստը փոխի՛ր չորով**, տակը բան գցի՛ր, փաթաթի՛ր՝ գլուխն էլ ծածկելով։ Եթե լրիվ գիտակից է, տո՛ւր տաք քաղցր ըմպելիք։ Շարժի՛ր **զգուշորեն**։ Ոչ մի ալկոհոլ․ այն լայնացնում է մաշկի անոթները, և ջերմությունը հեռանում է։

## Ցրտահարում

Մատներ, քիթ, ականջներ․ մաշկը գունատ է, կարծր և թմրած։ **Մի՛ շփիր**, առավել ևս՝ ձյունով։ Մի՛ մոտեցրու կրակին կամ տաքացուցիչին․ թմրած մաշկն այրվում է, և մարդը չի զգում։ Տաքացրո՛ւ մարմնի ջերմությամբ, օրինակ՝ ձեռքի մատները թևատակում, կամ հաճելի տաք ջրով, բայց միայն եթե մաշկը նորից չի սառչի, և գնա՛ բժշկի։

~~~sim
sort
Ի՞նչն է օգնում, ի՞նչը՝ վնասում։
# Օգնում է | Վնասում է
- Թաց սավան և օդափոխիչ՝ ջերմահարման դեպքում = 1
- Չոր հագուստ՝ սառած մարդուն = 1
- Մատները տաքացնել թևատակում = 1
- Սպիտակած ականջը ձյունով շփել = 2
- Ալկոհոլ՝ «տաքանալու համար» = 2
- Շփոթված մարդուն ջուր տալ = 2
> Նախ հետևի՛ր գիտակցությանը․ շփոթվածությունը նշանակում է 112։
~~~

## Առաջադրանքներ

1. Պլան կազմի՛ր 35 °C-ում խաղի համար․ ե՞րբ խաղալ, որտե՞ղ է ստվերը, ո՞վ է ջուր բերում։
2. Ցուրտ, քամոտ օրը նայի՛ր եղանակը և ջերմաստիճանը համեմատի՛ր «զգացվող» ջերմաստիճանի հետ։
3. Պապիկիդ կամ տատիկիդ բացատրի՛ր, թե ինչու օղին չի տաքացնում։`,
    ru: `Организм человека хорошо работает примерно при 37 °C. Несколько градусов вверх или вниз — и сначала голова перестаёт ясно думать, а потом в опасности сердце. В Армении бывает и то и другое: июль в Ереване и январь в горах.

~~~sim
safety level=ask
- Спутанность, странное поведение или потеря сознания на жаре или холоде: сразу звони 112.
- Никогда не оставляйте ребёнка или животное в стоящей машине, даже на несколько минут.
- Не давай пить тому, кто путается или засыпает.
~~~

## Слишком жарко

| | Тепловое истощение | Тепловой удар |
|---|---|---|
| Сознание | Ясное, человек устал | **Путается, беспокоен, может упасть** |
| Признаки | Головная боль, головокружение, жажда, обильный пот, тошнота | Очень горячее тело, возможны судороги |
| Действие | Тень, отдых, вода | **112 и немедленное охлаждение** |

**Тепловое истощение**: отведи человека в прохладное место, сними лишнюю одежду, пусть пьёт воду маленькими глотками, смочи кожу и обмахивай. Ему должно стать лучше **за 30 минут**. Если нет — звони 112.

**Тепловой удар** — это гонка. Звони 112 и охлаждай, не дожидаясь: лучше всего холодная вода по шею, при этом взрослый держит человека. Нет ванны — мокрые простыни, вода из шланга, вентилятор, холодные пакеты на шею, в подмышки и пах. Сначала охладить, потом везти.

## Слишком холодно

Переохлаждение начинается, когда тело **холоднее 35 °C**. Сильный мороз не нужен: при +8 °C хватит дождя, ветра и мокрой одежды.

- **Лёгкое**: человек дрожит, стучит зубами, но отвечает разумно.
- **Тяжёлое**: **дрожь прекращается**, речь невнятная, человек спотыкается и хочет спать. Звони 112.

Что делать: укрой от ветра, **смени мокрую одежду на сухую**, подложи что-нибудь под человека, закутай вместе с головой. Если он в полном сознании, дай тёплое сладкое питьё. Двигай его **бережно**. Никакого алкоголя: он расширяет сосуды кожи, и тепло уходит.

## Обморожение

Пальцы, нос, уши: кожа бледная, твёрдая, онемевшая. **Не растирай**, тем более снегом. Не держи у огня или обогревателя: онемевшая кожа обожжётся, а человек не заметит. Согревай теплом тела, например пальцы в подмышке, или приятно тёплой водой, но только если кожа не замёрзнет снова, и иди к врачу.

~~~sim
sort
Что помогает, а что вредит?
# Помогает | Вредит
- Мокрые простыни и вентилятор при тепловом ударе = 1
- Сухая одежда для замёрзшего = 1
- Греть пальцы в подмышке = 1
- Растирать побелевшее ухо снегом = 2
- Алкоголь, «чтобы согреться» = 2
- Дать воды тому, кто путается = 2
> Сначала следи за сознанием: спутанность — значит, 112.
~~~

## Задания

1. Составь план матча при 35 °C: когда играть, где тень, кто приносит воду.
2. В холодный ветреный день посмотри прогноз и сравни температуру с «ощущается как».
3. Объясни бабушке или дедушке, почему водка не согревает.`,
  },
  [
    q(t("A runner in the heat is confused and does not know where he is. What do you do?", "Շոգին վազորդը շփոթված է և չգիտի, թե որտեղ է։ Ի՞նչ ես անում։", "Бегун на жаре путается и не понимает, где он. Что делать?"), [t("Let him rest and check in an hour", "Թողնում եմ հանգստանա և ստուգում եմ մեկ ժամից", "Дать отдохнуть и проверить через час"), t("Give him two bottles of water", "Երկու շիշ ջուր եմ տալիս", "Дать две бутылки воды"), t("Call 112 and cool him at once", "Զանգում եմ 112 և անմիջապես սառեցնում եմ", "Позвонить 112 и сразу охлаждать")], 2, t("Confusion in the heat means heat stroke, and every minute of cooling counts.", "Շոգին շփոթվածությունը ջերմահարման նշան է, և սառեցման ամեն րոպեն կարևոր է։", "Спутанность на жаре — признак теплового удара, важна каждая минута охлаждения.")),
    q(t("A person who has been shivering in the cold stops shivering, becomes sleepy and speaks unclearly. What does it mean?", "Ցրտից դողացող մարդը դադարում է դողալ, քնկոտ է և անհասկանալի է խոսում։ Ի՞նչ է դա նշանակում։", "Человек дрожал от холода, а теперь дрожь прошла, он сонный и говорит невнятно. Что это значит?"), [t("He has got worse: severe hypothermia", "Վիճակը վատացել է․ ծանր գերսառեցում է", "Ему хуже: тяжёлое переохлаждение"), t("He has warmed up", "Նա տաքացել է", "Он согрелся"), t("He is simply tired", "Պարզապես հոգնած է", "Он просто устал")], 0, t("The body no longer has the energy to shiver. Call 112.", "Մարմինն այլևս դողալու ուժ չունի։ Զանգի՛ր 112։", "У организма больше нет сил дрожать. Звони 112.")),
    q(t("What is right for a frostbitten finger?", "Ո՞րն է ճիշտ ցրտահարված մատի դեպքում։", "Что правильно при обмороженном пальце?"), [t("Rub it with snow", "Շփել ձյունով", "Растереть снегом"), t("Warm it in an armpit", "Տաքացնել թևատակում", "Согреть в подмышке"), t("Hold it over a fire", "Պահել կրակի վրա", "Подержать над огнём"), t("Hit it to bring back feeling", "Հարվածել, որ զգացողությունը վերադառնա", "Постучать по нему, чтобы вернуть чувствительность")], 1, t("Gentle warmth is safe. Rubbing tears the tissue, and numb skin burns easily.", "Մեղմ ջերմությունն անվտանգ է։ Շփելը վնասում է հյուսվածքը, իսկ թմրած մաշկը հեշտ է այրվում։", "Мягкое тепло безопасно. Растирание повреждает ткани, а онемевшая кожа легко обжигается.")),
    q(t("Why is alcohol bad for a person who is freezing?", "Ինչո՞ւ է ալկոհոլը վնասակար սառչող մարդուն։", "Почему замерзающему вреден алкоголь?"), [t("It makes the person thirsty only", "Միայն ծարավ է առաջացնում", "Он только вызывает жажду"), t("It cools the stomach", "Սառեցնում է ստամոքսը", "Он охлаждает желудок"), t("It stops the lungs at once", "Անմիջապես կանգնեցնում է թոքերը", "Он сразу останавливает лёгкие"), t("It widens the vessels of the skin and heat is lost faster", "Լայնացնում է մաշկի անոթները, և ջերմությունն ավելի արագ է կորչում", "Он расширяет сосуды кожи, и тепло уходит быстрее")], 3, t("It feels warm because warm blood goes to the skin, and there it cools.", "Տաքության զգացողությունը նրանից է, որ տաք արյունը գնում է դեպի մաշկը և այնտեղ սառչում։", "Тепло кажется потому, что тёплая кровь идёт к коже и там остывает.")),
  ],
);

export const poisoning = lesson(
  "poisoning-and-bites",
  ["Poisoning, gas and bites", "Թունավորում, գազ և խայթոց", "Отравления, газ и укусы"],
  {
    en: ["Act correctly in case of poisoning", "Recognise carbon monoxide and leave in time", "Help after a snake or animal bite"],
    hy: ["Ճիշտ գործել թունավորման դեպքում", "Ճանաչել շմոլ գազի վտանգը և ժամանակին դուրս գալ", "Օգնել օձի կամ այլ կենդանու կծելուց հետո"],
    ru: ["Правильно действовать при отравлении", "Узнавать угарный газ и вовремя выходить", "Помогать после укуса змеи или другого животного"],
  },
  {
    en: `Poison gets into the body in four ways: we swallow it, breathe it in, it touches the skin, or an animal injects it. The first question is always the same: what was it, and how do we stop more of it getting in?

~~~sim
safety level=ask
- If you smell gas or suspect fumes, do not go in: you will become the second casualty.
- Do not make a person vomit, and do not give milk, salt water or "antidotes".
- Call 112 even if there are no symptoms yet: some poisons act hours later.
~~~

## Something swallowed

1. Find out **what, how much and when**. Keep the packet, the pills or a piece of the plant or mushroom.
2. **Call 112** and read the name from the label.
3. Do what the dispatcher tells you. If the person is drowsy, lay them on their side; if they do not breathe normally, begin CPR.

Why not cause vomiting? Acid or cleaning liquid burns the throat a second time, and a drowsy person can choke.

*Where countries differ.* The Russian order 220n mentions washing out the stomach by drinking water and vomiting. The British Red Cross says not to make a person sick. So do nothing of the kind on your own: **only if the dispatcher or a doctor tells you to**.

## The invisible gas

Carbon monoxide comes from a stove, a gas water heater, a car in a garage or a barbecue brought indoors. It has **no colour and no smell**.

| Sign | Think of gas if |
|---|---|
| Headache, dizziness, nausea | Several people feel ill at once |
| Weakness, confusion | It gets better outdoors |

Go out **at once**, take the others with you, leave the door open and call 112 from outside. Do not go back in.

## Chemicals on the skin or in the eye

Take off the wet clothing with gloves. Rinse with plenty of running water, for at least 20 minutes, while calling 112. Hold the eye open and let the water run from the nose outwards.

## Bites

**Snake.** Armenia has 21 species, 4 of them venomous. Move away, sit or lie down, keep the bitten limb **still**, take off rings, call 112. Do **not** cut, suck, apply a tourniquet or try to catch the snake. Advice about bandaging differs from country to country, so ask the dispatcher.

**Dog, cat, fox, bat.** Wash with soap and running water for **15 minutes** and see a doctor the same day about a rabies vaccine.

~~~sim
sort
What is right?
# Do it | Do not
- Keep the packet of what was swallowed = 1
- Leave a room with fumes at once = 1
- Keep a snake-bitten leg still = 1
- Make the person vomit = 2
- Suck out the venom = 2
- Go back in for a phone = 2
> Stop the contact, call, bring the label.
~~~

## Practice

1. With an adult, check where cleaning products and medicines are kept at home. Can a three-year-old reach them?
2. Find out whether you have a carbon monoxide alarm and when the chimney was last checked.
3. Draw a small poster: "Three things we do not do after a snake bite".`,
    hy: `Թույնը մարմին է մտնում չորս ճանապարհով․ կուլ ենք տալիս, ներշնչում ենք, դիպչում է մաշկին կամ կենդանին է ներարկում։ Առաջին հարցը միշտ նույնն է՝ ի՞նչ էր դա, և ինչպե՞ս անել, որ այլևս չմտնի։

~~~sim
safety level=ask
- Եթե գազի հոտ ես զգում կամ կասկածում ես, որ ներսում վտանգավոր գազ կա, ներս մի՛ մտիր․ երկրորդ տուժածը դու կլինես։
- Մարդուն մի՛ ստիպիր փսխել և մի՛ տուր կաթ, աղաջուր կամ «հակաթույն»։
- Զանգի՛ր 112, նույնիսկ եթե դեռ նշաններ չկան․ որոշ թույներ ժամեր անց են ազդում։
~~~

## Մարդը վտանգավոր բան է կուլ տվել

1. Իմացի՛ր՝ **ի՞նչ, որքա՞ն և ե՞րբ**։ Պահի՛ր տուփը, հաբերը, բույսի կամ սնկի կտորը։
2. **Զանգի՛ր 112** և պիտակի վրայից կարդա՛ անունը։
3. Արա՛ այն, ինչ ասում է դիսպետչերը։ Եթե մարդը քնկոտ է, պառկեցրո՛ւ կողքի, եթե նորմալ չի շնչում՝ սկսի՛ր սրտի մերսում։

Ինչո՞ւ չի կարելի ստիպել փսխել։ Թթուն կամ մաքրող հեղուկը երկրորդ անգամ է այրում կոկորդը, իսկ քնկոտ մարդը կարող է խեղդվել։

*Որտեղ են երկրները տարբերվում։* Ռուսաստանյան 220ն հրամանում նշված է ստամոքսի լվացում՝ ջուր խմելով և փսխելով։ Բրիտանական Կարմիր խաչն ասում է՝ մարդուն փսխել չստիպել։ Ուստի ինքնուրույն նման բան մի՛ արա, **միայն եթե դիսպետչերը կամ բժիշկն ասի**։

## Անտեսանելի գազը

Շմոլ գազն առաջանում է վառարանից, գազի ջրատաքացուցիչից, ավտոտնակում աշխատող մեքենայից կամ ներս բերված մանղալից։ Այն **գույն և հոտ չունի**։

| Նշան | Գազի մասին մտածի՛ր, եթե |
|---|---|
| Գլխացավ, գլխապտույտ, սրտխառնոց | Մի քանի հոգի միաժամանակ են վատ զգում |
| Թուլություն, շփոթվածություն | Դրսում լավանում է |

**Անմիջապես** դո՛ւրս արի, մյուսներին էլ հանի՛ր, դուռը բաց թո՛ղ և զանգի՛ր 112 արդեն դրսից։ Ներս մի՛ վերադարձիր։

## Քիմիական նյութ՝ մաշկին կամ աչքում

Թրջված հագուստը հանի՛ր ձեռնոցներով։ Առատ հոսող ջրով լվա՛ առնվազն 20 րոպե և միաժամանակ զանգի՛ր 112։ Աչքը բաց պահի՛ր, թող ջուրը հոսի քթի կողմից դեպի դուրս։

## Խայթոց և կծած տեղ

**Օձ։** Հայաստանում կա օձերի 21 տեսակ, դրանցից 4-ը թունավոր են։ Հեռացի՛ր, նստի՛ր կամ պառկի՛ր, խայթված վերջույթն **անշարժ** պահի՛ր, հանի՛ր մատանիները, զանգի՛ր 112։ **Մի՛** կտրիր, մի՛ ծծիր, լարան մի՛ դիր և օձին բռնել մի՛ փորձիր։ Վիրակապելու մասին տարբեր երկրներում տարբեր խորհուրդներ կան, ուստի հարցրո՛ւ դիսպետչերին։

**Շուն, կատու, աղվես, չղջիկ։** **15 րոպե** լվա՛ օճառով և հոսող ջրով և նույն օրը գնա՛ բժշկի՝ կատաղության դեմ պատվաստման հարցով։

~~~sim
sort
Ո՞րն է ճիշտ։
# Անում ենք | Չենք անում
- Պահել կուլ տված նյութի տուփը = 1
- Անմիջապես դուրս գալ գազով լցված սենյակից = 1
- Օձի խայթած ոտքն անշարժ պահել = 1
- Մարդուն ստիպել փսխել = 2
- Ծծել թույնը = 2
- Հեռախոսի համար ներս վերադառնալ = 2
> Դադարեցրո՛ւ շփումը, զանգի՛ր, վերցրո՛ւ պիտակը։
~~~

## Առաջադրանքներ

1. Մեծահասակի հետ ստուգի՛ր, թե տանը որտեղ են մաքրող միջոցներն ու դեղերը։ Երեք տարեկանը կարո՞ղ է հասնել դրանց։
2. Իմացի՛ր՝ շմոլ գազի ազդասարք ունե՞ք, և ե՞րբ է վերջին անգամ ստուգվել ծխատարը։
3. Փոքրիկ պաստառ նկարի՛ր՝ «Երեք բան, որ չենք անում օձի խայթոցից հետո»։`,
    ru: `Яд попадает в организм четырьмя путями: его глотают, вдыхают, он касается кожи или его впрыскивает животное. Первый вопрос всегда один: что это было и как сделать, чтобы больше не поступало?

~~~sim
safety level=ask
- Если пахнет газом или есть подозрение на угар, не входи: станешь вторым пострадавшим.
- Не вызывай у человека рвоту и не давай молоко, солёную воду или «противоядия».
- Звони 112, даже если признаков пока нет: некоторые яды действуют через часы.
~~~

## Человек что-то проглотил

1. Узнай, **что, сколько и когда**. Сохрани упаковку, таблетки, кусочек растения или гриба.
2. **Звони 112** и прочитай название с этикетки.
3. Делай то, что говорит диспетчер. Если человек сонный, уложи его на бок; если не дышит нормально, начинай СЛР.

Почему нельзя вызывать рвоту? Кислота или чистящее средство обожжёт горло второй раз, а сонный человек может захлебнуться.

*Чем отличаются страны.* В российском приказе № 220н упоминается промывание желудка: выпить воды и вызвать рвоту. Британский Красный Крест говорит, что рвоту вызывать нельзя. Поэтому сам ничего такого не делай: **только если скажет диспетчер или врач**.

## Невидимый газ

Угарный газ выделяют печь, газовая колонка, машина в гараже, мангал, занесённый в дом. У него **нет ни цвета, ни запаха**.

| Признак | Подумай о газе, если |
|---|---|
| Головная боль, головокружение, тошнота | Плохо сразу нескольким людям |
| Слабость, спутанность | На улице становится легче |

**Сразу** выходи, выведи остальных, оставь дверь открытой и звони 112 уже снаружи. Обратно не заходи.

## Химия на коже или в глазу

Сними намокшую одежду в перчатках. Промывай большим количеством проточной воды не меньше 20 минут и одновременно звони 112. Глаз держи открытым, вода пусть течёт от носа наружу.

## Укусы

**Змея.** В Армении 21 вид змей, 4 из них ядовиты. Отойди, сядь или ляг, держи укушенную конечность **неподвижно**, сними кольца, звони 112. **Нельзя** резать, отсасывать, накладывать жгут и ловить змею. Насчёт бинтования советы в разных странах расходятся, поэтому спроси диспетчера.

**Собака, кошка, лиса, летучая мышь.** Мой с мылом под проточной водой **15 минут** и в тот же день иди к врачу: он решит вопрос о прививке от бешенства.

~~~sim
sort
Что правильно?
# Делаем | Не делаем
- Сохранить упаковку от проглоченного = 1
- Сразу выйти из угарной комнаты = 1
- Держать укушенную змеёй ногу неподвижно = 1
- Вызвать у человека рвоту = 2
- Отсосать яд = 2
- Вернуться за телефоном = 2
> Прекрати контакт, позвони, возьми этикетку.
~~~

## Задания

1. Вместе со взрослым проверь, где дома лежат чистящие средства и лекарства. Дотянется ли до них трёхлетний ребёнок?
2. Узнай, есть ли у вас датчик угарного газа и когда проверяли дымоход.
3. Нарисуй плакат: «Три вещи, которых мы не делаем после укуса змеи».`,
  },
  [
    q(t("A small child has drunk some drain cleaner. What do you do?", "Փոքրիկը խողովակ մաքրող հեղուկ է խմել։ Ի՞նչ ես անում։", "Малыш выпил средство для чистки труб. Что делать?"), [t("Call 112, read out the label, do not cause vomiting", "Զանգում եմ 112, կարդում եմ պիտակը, փսխել չեմ ստիպում", "Позвонить 112, прочитать этикетку, рвоту не вызывать"), t("Make him vomit at once", "Անմիջապես ստիպում եմ փսխել", "Сразу вызвать рвоту"), t("Give salt water", "Աղաջուր եմ տալիս", "Дать солёной воды"), t("Wait for symptoms", "Սպասում եմ նշանների", "Ждать симптомов")], 0, t("Coming back up, the liquid burns the throat again.", "Հետ գալիս հեղուկը նորից է այրում կոկորդը։", "Выходя обратно, жидкость снова обожжёт горло.")),
    q(t("In winter three people in a house with a stove have a headache and feel sick. What do you suspect?", "Ձմռանը վառարանով տանը երեք հոգի գլխացավ և սրտխառնոց ունեն։ Ի՞նչ ես կասկածում։", "Зимой в доме с печью у троих болит голова и тошнит. Что подозревать?"), [t("They have watched too much television", "Շատ հեռուստացույց են դիտել", "Они насмотрелись телевизора"), t("Vitamin deficiency", "Վիտամինների պակաս", "Нехватку витаминов"), t("Carbon monoxide: everybody out and call 112", "Շմոլ գազ․ բոլորը դուրս, և զանգել 112", "Угарный газ: всем выйти и звонить 112")], 2, t("Several people falling ill at once near a stove is a classic sign.", "Վառարանի մոտ միաժամանակ մի քանի հոգու վատ զգալը բնորոշ նշան է։", "Когда рядом с печью плохо сразу нескольким, это типичный признак.")),
    q(t("What should you do after a snake bite on the ankle?", "Ի՞նչ պետք է անել, երբ օձը խայթել է կոճը։", "Что делать после укуса змеи в щиколотку?"), [t("Cut the wound and suck out the venom", "Կտրել վերքը և ծծել թույնը", "Надрезать рану и отсосать яд"), t("Keep the leg still and call 112", "Ոտքն անշարժ պահել և զանգել 112", "Держать ногу неподвижно и звонить 112"), t("Run to the village as fast as possible", "Որքան հնարավոր է արագ վազել գյուղ", "Бежать в село как можно быстрее")], 1, t("Movement spreads the venom faster; cutting and sucking only add harm.", "Շարժվելիս թույնն ավելի արագ է տարածվում, իսկ կտրելն ու ծծելը միայն վնասում են։", "При движении яд расходится быстрее, а надрезы и отсасывание только вредят.")),
    q(t("How long should a dog bite be washed with soap and water?", "Որքա՞ն պետք է շան կծած տեղը լվանալ ջրով և օճառով։", "Сколько промывать укус собаки водой с мылом?"), [t("5 seconds", "5 վայրկյան", "5 секунд"), t("It must not be washed", "Չի կարելի լվանալ", "Мыть нельзя"), t("1 minute", "1 րոպե", "1 минуту"), t("15 minutes", "15 րոպե", "15 минут")], 3, t("The World Health Organization advises at least 15 minutes, and then a doctor.", "Առողջապահության համաշխարհային կազմակերպությունը խորհուրդ է տալիս առնվազն 15 րոպե, հետո՝ բժիշկ։", "Всемирная организация здравоохранения советует не меньше 15 минут, а затем к врачу.")),
  ],
);

export const fainting = lesson(
  "fainting-and-seizures",
  ["Fainting, seizures, low sugar", "Ուշագնացություն, ցնցումներ, ցածր շաքար", "Обморок, судороги, низкий сахар"],
  {
    en: ["Help a person who has fainted", "Stay safe and useful during a seizure", "Recognise low blood sugar, a stroke and a heart attack"],
    hy: ["Օգնել ուշագնաց եղած մարդուն", "Ցնցումների ժամանակ ճիշտ և անվտանգ օգնել", "Ճանաչել ցածր շաքարը, կաթվածը և սրտի ինֆարկտը"],
    ru: ["Помогать при обмороке", "Правильно и безопасно помогать при судорогах", "Узнавать низкий сахар, инсульт и инфаркт"],
  },
  {
    en: `School assembly, a hot hall, everyone standing for a long time. A girl turns pale and slides to the floor. In most cases it is an ordinary faint and it passes within a minute or two. Your job is to help and not to miss something more serious.

~~~sim
safety level=ask
- If a person has collapsed and does not respond, check breathing at once. Not breathing normally: 112 and CPR. Breathing, but not awake within a minute: 112 and the recovery position.
- Put nothing in the mouth of a person having a seizure, neither a spoon nor fingers.
- Give no food or drink to anyone who is not fully awake.
~~~

## Fainting

For a moment too little blood reaches the brain. Before it: dark spots in the eyes, ringing ears, cold sweat.

- **Feels faint**: sit or lie down at once, so as not to fall.
- **Has fainted**: lay the person on their back, raise the legs a little, open a window, ask people to step back.
- **Comes round**: let them lie for a few minutes and get up **slowly**, first sitting.

No slaps, no water in the face. See a doctor if it happened during sport, if there was chest pain, if the head was hit or if it happens often.

## A seizure

The body stiffens, then jerks. It looks frightening, but you cannot stop it with your hands.

1. **Look at the clock.** The length matters to the doctors.
2. Move hard objects away, put something soft under the head, loosen the collar.
3. **Do not hold the person down** and do not put anything between the teeth.
4. When the jerking stops, check breathing, turn them on their side and stay with them. Not breathing normally: 112 and CPR.

**Call 112** if it is the first seizure, if it lasts longer than **5 minutes**, if another one follows, if the person is injured, does not come round or breathes badly.

## Three more signs to know

| What it may be | What you notice | What to do |
|---|---|---|
| Low blood sugar in diabetes | Shaking, sweat, hunger, irritability | If fully awake: juice or sugar, 15–20 g. No improvement: 112 |
| Stroke | Face droops on one side, arm falls, speech is strange | 112 at once, note the time |
| Heart attack | Pressing pain in the chest, spreading to arm or jaw, sweat | 112, sit the person down, keep them calm. Aspirin only if the dispatcher says so |

In a stroke every minute costs brain cells, and treatment works best in the first hours. Do not wait "to see if it passes".

~~~sim
sort
Is an ambulance needed?
# Call 112 | Help on the spot, tell an adult
- A seizure lasts more than 5 minutes = 1
- Half of the face has drooped = 1
- Fainted and does not come round = 1
- Pressing pain in the chest = 1
- Came round after half a minute, feels well = 2
- Feels dizzy after standing in the heat = 2
> Time and consciousness are what you watch.
~~~

## Practice

1. Tell a friend what to do if you feel faint on a bus.
2. Learn the stroke check: smile, raise both arms, say a sentence. Teach it to an adult.
3. If a classmate has epilepsy or diabetes and is willing to talk, ask what helps them.`,
    hy: `Դպրոցական հանդիսություն, շոգ դահլիճ, բոլորը երկար կանգնած են։ Աղջիկը գունատվում է և սահում հատակին։ Մեծ մասամբ սա սովորական ուշագնացություն է և անցնում է մեկ-երկու րոպեում։ Քո գործն է օգնել և բաց չթողնել ավելի լուրջ բանը։

~~~sim
safety level=ask
- Եթե մարդն ընկել է և չի արձագանքում, անմիջապես ստուգի՛ր շնչառությունը։ Նորմալ չի շնչում՝ 112 և սրտի մերսում։ Շնչում է, բայց մեկ րոպեում ուշքի չի գալիս՝ 112 և կայուն կողքի դիրք։
- Ցնցումներ ունեցող մարդու բերանը ոչինչ մի՛ դիր՝ ո՛չ գդալ, ո՛չ մատ։
- Ոչ լրիվ գիտակից մարդուն ուտելիք կամ խմիչք մի՛ տուր։
~~~

## Ուշագնացություն

Մի պահ ուղեղին քիչ արյուն է հասնում։ Դրանից առաջ աչքերի առաջ մթնում է, ականջներում աղմուկ է, սառը քրտինք է գալիս։

- **Վատ է զգում․** թող անմիջապես նստի կամ պառկի, որ չընկնի։
- **Ուշագնաց է եղել․** պառկեցրո՛ւ մեջքի վրա, ոտքերը մի փոքր բարձրացրո՛ւ, պատուհանը բացի՛ր, խնդրի՛ր մարդկանց հեռանալ։
- **Ուշքի է գալիս․** թող մի քանի րոպե պառկի և վեր կենա **դանդաղ**՝ սկզբում նստելով։

Ո՛չ ապտակ, ո՛չ ջուր երեսին։ Գնացե՛ք բժշկի, եթե դա պատահել է սպորտի ժամանակ, եթե կուրծքն է ցավել, գլուխն է խփվել կամ եթե հաճախ է կրկնվում։

## Ցնցումներ

Մարմինը պրկվում է, հետո սկսում է ցնցվել։ Տեսքը վախեցնող է, բայց ձեռքերով դա կանգնեցնել չես կարող։

1. **Նայի՛ր ժամացույցին։** Տևողությունը կարևոր է բժիշկների համար։
2. Հեռացրո՛ւ կոշտ առարկաները, գլխի տակ փափուկ բան դի՛ր, թուլացրո՛ւ օձիքը։
3. **Մի՛ փորձիր ուժով պահել մարդուն** և ատամների արանքում ոչինչ մի՛ դիր։
4. Երբ ցնցումները դադարեն, ստուգի՛ր շնչառությունը, շրջի՛ր կողքի և մնա՛ մոտը։ Նորմալ չի շնչում՝ 112 և սրտի մերսում։

**Զանգի՛ր 112**, եթե սա առաջին նոպան է, եթե տևում է **5 րոպեից** ավելի, եթե հաջորդում է մյուսը, եթե մարդը վնասվածք է ստացել, ուշքի չի գալիս կամ վատ է շնչում։

## Եվս երեք վիճակ, որ պետք է ճանաչել

| Ինչ կարող է լինել | Ինչ ես նկատում | Ինչ անել |
|---|---|---|
| Ցածր շաքար՝ դիաբետի դեպքում | Դող, քրտինք, քաղց, դյուրագրգռություն | Եթե լրիվ գիտակից է՝ հյութ կամ շաքար, 15–20 գ։ Չի լավանում՝ 112 |
| Կաթված (ինսուլտ) | Դեմքի մի կողմը կախվել է, թևն ընկնում է, խոսքը տարօրինակ է | Անմիջապես 112, գրի՛ր ժամը |
| Սրտի ինֆարկտ | Սեղմող ցավ կրծքավանդակում, որը տարածվում է դեպի թև կամ ծնոտ, քրտինք | 112, նստեցրո՛ւ, հանգստացրո՛ւ։ Ասպիրին՝ միայն եթե դիսպետչերն ասի |

Կաթվածի ժամանակ ամեն րոպե ուղեղի բջիջներ են մահանում, իսկ բուժումն ամենից լավ օգնում է առաջին ժամերին։ Մի՛ սպասիր՝ «գուցե անցնի»։

~~~sim
sort
Շտապօգնություն պե՞տք է։
# Զանգել 112 | Օգնել տեղում, ասել մեծահասակին
- Ցնցումները 5 րոպեից երկար են տևում = 1
- Դեմքի կեսը կախվել է = 1
- Ուշագնաց է եղել և ուշքի չի գալիս = 1
- Սեղմող ցավ կրծքավանդակում = 1
- Կես րոպեից ուշքի եկավ, իրեն լավ է զգում = 2
- Շոգին կանգնելուց գլուխը պտտվում է = 2
> Հետևի՛ր ժամանակին և գիտակցությանը։
~~~

## Առաջադրանքներ

1. Ընկերոջդ պատմի՛ր, թե ինչ անել, եթե ավտոբուսում վատ զգաս։
2. Սովորի՛ր կաթվածի ստուգումը՝ ժպտալ, երկու ձեռքը բարձրացնել, մի նախադասություն ասել։ Սովորեցրո՛ւ մեծահասակի։
3. Եթե դասընկերդ էպիլեպսիա կամ դիաբետ ունի և պատրաստ է խոսել, հարցրո՛ւ, թե ինչն է իրեն օգնում։`,
    ru: `Школьная линейка, душный зал, все долго стоят. Девочка бледнеет и сползает на пол. Чаще всего это обычный обморок, и через минуту-две он проходит. Твоя задача — помочь и не пропустить что-то более серьёзное.

~~~sim
safety level=ask
- Если человек упал и не откликается, сразу проверь дыхание. Не дышит нормально — 112 и СЛР. Дышит, но за минуту не пришёл в себя — 112 и устойчивое боковое положение.
- Ничего не клади в рот человеку с судорогами: ни ложку, ни пальцы.
- Не давай есть и пить тому, кто не в полном сознании.
~~~

## Обморок

На мгновение к мозгу поступает слишком мало крови. Перед этим темнеет в глазах, звенит в ушах, выступает холодный пот.

- **Становится дурно**: сразу сесть или лечь, чтобы не упасть.
- **Потерял сознание**: уложи на спину, немного подними ноги, открой окно, попроси людей отойти.
- **Приходит в себя**: пусть полежит несколько минут и встаёт **медленно**, сначала сев.

Никаких пощёчин и воды в лицо. К врачу — если это случилось во время спорта, болело в груди, человек ударился головой или обмороки повторяются.

## Судороги

Тело напрягается, потом начинает дёргаться. Выглядит страшно, но руками это не остановить.

1. **Посмотри на часы.** Врачам важна длительность.
2. Убери твёрдые предметы, положи под голову мягкое, ослабь воротник.
3. **Не удерживай человека силой** и ничего не вставляй между зубами.
4. Когда судороги прекратятся, проверь дыхание, поверни его на бок и останься рядом. Не дышит нормально — 112 и СЛР.

**Звони 112**, если это первый приступ, если он длится дольше **5 минут**, если начался следующий, если человек травмирован, не приходит в себя или плохо дышит.

## Ещё три состояния, которые надо знать

| Что это может быть | Что ты замечаешь | Что делать |
|---|---|---|
| Низкий сахар при диабете | Дрожь, пот, голод, раздражительность | В полном сознании: сок или сахар, 15–20 г. Не лучше — 112 |
| Инсульт | Лицо перекошено с одной стороны, рука падает, речь странная | Сразу 112, запиши время |
| Инфаркт | Давящая боль в груди, отдаёт в руку или челюсть, пот | 112, усади, успокой. Аспирин — только если скажет диспетчер |

При инсульте каждую минуту гибнут клетки мозга, а лечение лучше всего помогает в первые часы. Не жди, «вдруг пройдёт».

~~~sim
sort
Нужна ли скорая?
# Звонить 112 | Помочь на месте, сказать взрослому
- Судороги длятся больше 5 минут = 1
- Половина лица обвисла = 1
- Упал в обморок и не приходит в себя = 1
- Давящая боль в груди = 1
- Через полминуты очнулся, чувствует себя хорошо = 2
- Кружится голова после стояния на жаре = 2
> Следи за временем и сознанием.
~~~

## Задания

1. Расскажи другу, что делать, если тебе станет дурно в автобусе.
2. Выучи проверку на инсульт: улыбнуться, поднять обе руки, сказать предложение. Научи ей взрослого.
3. Если у одноклассника эпилепсия или диабет и он готов поговорить, спроси, что ему помогает.`,
  },
  [
    q(t("A classmate is having a seizure on the floor. What is right?", "Դասընկերդ հատակին ցնցումներ ունի։ Ո՞րն է ճիշտ։", "У одноклассника на полу судороги. Что правильно?"), [t("Hold his arms and legs tightly", "Պինդ բռնել ձեռքերն ու ոտքերը", "Крепко держать руки и ноги"), t("Protect his head and time the seizure", "Պաշտպանել գլուխը և չափել տևողությունը", "Защитить голову и засечь время"), t("Put a spoon between his teeth", "Գդալ դնել ատամների արանքում", "Вставить ложку между зубами")], 1, t("Holding and objects in the mouth cause injuries; time tells whether 112 is needed.", "Ուժով պահելն ու բերանը դրված առարկան վնասում են, իսկ տևողությունը հուշում է՝ պե՞տք է արդյոք 112։", "Удерживание и предметы во рту травмируют, а время подскажет, нужна ли скорая.")),
    q(t("Someone has fainted, but is breathing. How do you lay them for the first minute?", "Մարդն ուշագնաց է եղել, բայց շնչում է։ Առաջին րոպեին ինչպե՞ս ես նրան պառկեցնում։", "Человек упал в обморок, но дышит. Как уложить его в первую минуту?"), [t("Sitting on a chair, head back", "Աթոռին նստած, գլուխը հետ", "Сидя на стуле, голова назад"), t("Standing, held by two people", "Կանգնած՝ երկու հոգու պահած", "Стоя, чтобы держали двое"), t("On the stomach", "Փորի վրա", "На живот"), t("On the back with the legs slightly raised", "Մեջքի վրա՝ ոտքերը մի փոքր բարձրացրած", "На спину, слегка подняв ноги")], 3, t("This way more blood reaches the brain. If they do not wake soon, call 112 and turn them on their side.", "Այդպես ուղեղին ավելի շատ արյուն է հասնում։ Եթե շուտով ուշքի չի գալիս, զանգի՛ր 112 և շրջի՛ր կողքի։", "Так к мозгу поступает больше крови. Если человек скоро не очнётся, звони 112 и поверни его на бок.")),
    q(t("Grandfather's smile has become crooked and he speaks unclearly. What do you do?", "Պապիկի ժպիտը ծռվել է, և նա անհասկանալի է խոսում։ Ի՞նչ ես անում։", "У дедушки перекосило улыбку, и он говорит невнятно. Что делать?"), [t("Call 112 at once and note the time", "Անմիջապես զանգում եմ 112 և գրում ժամը", "Сразу звоню 112 и записываю время"), t("Let him sleep until morning", "Թողնում եմ, որ քնի մինչև առավոտ", "Даю поспать до утра"), t("Give him coffee", "Սուրճ եմ տալիս", "Даю кофе")], 0, t("These are signs of a stroke, and treatment helps most in the first hours.", "Սրանք կաթվածի նշաններ են, և բուժումն ամենից շատ օգնում է առաջին ժամերին։", "Это признаки инсульта, а лечение лучше всего помогает в первые часы.")),
    q(t("A friend with diabetes is shaking and sweating, but fully awake. What helps?", "Դիաբետ ունեցող ընկերդ դողում է և քրտնում, բայց լրիվ գիտակից է։ Ի՞նչը կօգնի։", "Друг с диабетом дрожит и потеет, но в полном сознании. Что поможет?"), [t("A long run", "Երկար վազքը", "Долгая пробежка"), t("Plain water only", "Միայն սովորական ջուրը", "Только простая вода"), t("Fruit juice or sugar", "Մրգահյութը կամ շաքարը", "Фруктовый сок или сахар"), t("An injection that you give", "Ներարկումը, որ դու կանես", "Укол, который сделаешь ты")], 2, t("These are signs of low sugar. Sugar works within minutes; if not, call 112.", "Սրանք ցածր շաքարի նշաններ են։ Շաքարն օգնում է րոպեների ընթացքում, իսկ եթե ոչ՝ զանգի՛ր 112։", "Это признаки низкого сахара. Сахар помогает за минуты, а если нет — звони 112.")),
  ],
);

export const stress = lesson(
  "stress-after-an-accident",
  ["After the accident: stress and support", "Դեպքից հետո․ սթրես և աջակցություն", "После происшествия: стресс и поддержка"],
  {
    en: ["Name normal reactions to a frightening event", "Support a person: look, listen, link", "Look after yourself after giving help"],
    hy: ["Նշել սարսափելի դեպքից հետո բնական ռեակցիաները", "Աջակցել մարդուն՝ նայիր, լսիր, կապիր", "Հոգ տանել քո մասին օգնելուց հետո"],
    ru: ["Называть нормальные реакции на страшное событие", "Поддерживать человека: смотри, слушай, свяжи", "Заботиться о себе после оказания помощи"],
  },
  {
    en: `The ambulance has gone, the road has been cleared. Yet your hands are shaking and the picture will not leave your head. A wound of this kind is not visible, but it needs first aid too.

~~~sim
safety level=care
- If someone talks about not wanting to live or may hurt themselves, stay with them and call an adult or 112 at once.
- You do not have to carry it alone: tell an adult you trust.
~~~

## What is normal

In the first hours and days people may tremble, cry, laugh for no reason, be silent, feel angry or feel nothing at all. Later they may sleep badly, jump at a sound, lose their appetite, or go over the event again and again. These are **normal reactions to an abnormal event**. For most people they weaken over days and weeks.

## Look, listen, link

This is how the World Health Organization describes psychological first aid. You do not need to be a psychologist.

| Step | What you do | What you might say |
|---|---|---|
| **Look** | Is it safe? Who is badly upset? Who is alone? | – |
| **Listen** | Come up, give your name, sit nearby, do not hurry | "I'm here. What do you need now?" |
| **Link** | Water, a blanket, a call to family, a doctor or psychologist | "Let's ring your mum" |

**Do not press for the story.** If the person wants to talk, listen. If not, silence beside them is help too. Do not say "I know exactly how you feel", "others have it worse", "be strong". Do not promise what you do not know.

If someone breathes very fast from fear, sit down together and breathe slowly: in through the nose, a long breath out. If the breathing does not calm down or the chest hurts, call 112.

## And you?

Whoever helps also gets tired and frightened. After the event:

- drink water, eat, get warm;
- talk to someone you trust, when you are ready;
- return to ordinary things: sleep, a walk, school;
- do not watch videos of the accident over and over and **do not post them**: relatives may learn about it from your page.

You may think: "I could have done more." You came, you called, you stayed. Results do not depend only on you: even doctors cannot save everyone.

**See a specialist** if after about a month it has not become easier, or sooner if you cannot sleep, study or be with people. You can begin with the school psychologist or a family doctor.

~~~sim
sort
What supports a person after an accident?
# Supports | Gets in the way
- "I'm here. What do you need?" = 1
- Sit beside them in silence = 1
- Help to call the family = 1
- "Tell me everything, in detail!" = 2
- "Pull yourself together" = 2
- Post a video of the accident = 2
> Look, listen, link.
~~~

## Practice

1. With a friend, practise listening: one talks for two minutes, the other does not interrupt or advise.
2. Write down three people you would turn to on a hard day.
3. Try slow breathing for two minutes: in for four counts, out for six.`,
    hy: `Շտապօգնությունը գնացել է, ճանապարհը մաքրել են։ Բայց ձեռքերդ դեռ դողում են, և տեսարանը գլխիցդ դուրս չի գալիս։ Այսպիսի վերքը չի երևում, բայց սրան էլ է առաջին օգնություն պետք։

~~~sim
safety level=care
- Եթե մեկն ասում է, որ չի ուզում ապրել, կամ կարող է իրեն վնասել, մնա՛ նրա կողքին և անմիջապես կանչի՛ր մեծահասակի կամ զանգի՛ր 112։
- Պարտավոր չես դա մենակ տանել․ պատմի՛ր մեծահասակի, որին վստահում ես։
~~~

## Ինչն է բնական

Առաջին ժամերին և օրերին մարդիկ կարող են դողալ, լաց լինել, առանց պատճառի ծիծաղել, լռել, զայրանալ կամ ընդհանրապես ոչինչ չզգալ։ Հետո կարող են վատ քնել, ձայնից վեր թռչել, կորցնել ախորժակը, մտքում նորից ու նորից վերապրել դեպքը։ Սրանք **անսովոր իրադարձության բնական արձագանքներ** են։ Մեծ մասի մոտ օրերի և շաբաթների ընթացքում թուլանում են։

## Նայի՛ր, լսի՛ր, կապի՛ր

Այսպես է հոգեբանական առաջին օգնությունը նկարագրում Առողջապահության համաշխարհային կազմակերպությունը։ Հոգեբան լինել պետք չէ։

| Քայլ | Ինչ ես անում | Ինչ կարող ես ասել |
|---|---|---|
| **Նայի՛ր** | Անվտա՞նգ է։ Ո՞վ է շատ ծանր տանում։ Ո՞վ է մենակ | – |
| **Լսի՛ր** | Մոտենում ես, ասում անունդ, նստում կողքին, չես շտապեցնում | «Ես այստեղ եմ։ Հիմա ի՞նչ է քեզ պետք» |
| **Կապի՛ր** | Ջուր, ծածկոց, զանգ հարազատներին, բժիշկ կամ հոգեբան | «Արի զանգենք մայրիկիդ» |

**Մի՛ ստիպիր պատմել։** Եթե մարդն ուզում է խոսել, լսի՛ր։ Եթե ոչ, կողքին լռելն էլ է օգնություն։ Մի՛ ասա «ես հաստատ գիտեմ՝ ինչ ես զգում», «ուրիշների վիճակն ավելի վատ է», «ուժեղ եղիր»։ Մի՛ խոստացիր այն, ինչ չգիտես։

Եթե մարդը վախից շատ արագ է շնչում, միասին նստե՛ք և դանդաղ շնչե՛ք․ ներշնչում քթով, երկար արտաշնչում։ Եթե շնչառությունը չի հանգստանում կամ կուրծքն է ցավում, զանգի՛ր 112։

## Իսկ դո՞ւ

Օգնողն էլ է հոգնում և վախենում։ Դեպքից հետո՝

- ջուր խմի՛ր, կե՛ր, տաքացի՛ր,
- խոսի՛ր մեկի հետ, որին վստահում ես, երբ պատրաստ լինես,
- վերադարձի՛ր սովորական գործերին՝ քուն, զբոսանք, դպրոց,
- վթարի տեսանյութերը նորից ու նորից մի՛ դիտիր և **մի՛ տարածիր**․ հարազատները կարող են լուրը հենց քո էջից իմանալ։

Գուցե մտածես․ «Կարող էի ավելին անել»։ Դու մոտեցար, զանգեցիր, մնացիր։ Արդյունքը միայն քեզնից չէ կախված․ նույնիսկ բժիշկները չեն կարողանում բոլորին փրկել։

**Դիմի՛ր մասնագետի**, եթե մոտ մեկ ամիս անց չի թեթևացել, կամ ավելի շուտ, եթե չես կարողանում քնել, սովորել կամ մարդկանց հետ լինել։ Կարող ես սկսել դպրոցի հոգեբանից կամ ընտանեկան բժշկից։

~~~sim
sort
Ի՞նչն է աջակցում մարդուն դեպքից հետո։
# Աջակցում է | Խանգարում է
- «Ես այստեղ եմ։ Ի՞նչ է քեզ պետք» = 1
- Լուռ նստել կողքին = 1
- Օգնել զանգել հարազատներին = 1
- «Մանրամասն պատմիր ամեն ինչ» = 2
- «Քեզ հավաքիր» = 2
- Հրապարակել վթարի տեսանյութը = 2
> Նայի՛ր, լսի՛ր, կապի՛ր։
~~~

## Առաջադրանքներ

1. Ընկերոջդ հետ վարժվե՛ք լսել․ մեկը երկու րոպե խոսում է, մյուսը չի ընդհատում և խորհուրդ չի տալիս։
2. Գրի՛ր երեք մարդու անուն, որոնց կդիմես դժվար օրը։
3. Երկու րոպե դանդաղ շնչի՛ր․ ներշնչիր՝ հաշվելով մինչև չորս, արտաշնչիր՝ մինչև վեց։`,
    ru: `Скорая уехала, дорогу расчистили. А руки всё ещё дрожат, и картина не выходит из головы. Такой раны не видно, но и ей нужна первая помощь.

~~~sim
safety level=care
- Если кто-то говорит, что не хочет жить, или может себе навредить, останься рядом и сразу зови взрослого или звони 112.
- Ты не обязан нести это в одиночку: расскажи взрослому, которому доверяешь.
~~~

## Что нормально

В первые часы и дни человек может дрожать, плакать, смеяться без причины, молчать, злиться или совсем ничего не чувствовать. Потом — плохо спать, вздрагивать от звуков, терять аппетит, снова и снова прокручивать случившееся. Это **нормальные реакции на ненормальное событие**. У большинства они слабеют за дни и недели.

## Смотри, слушай, свяжи

Так описывает психологическую первую помощь Всемирная организация здравоохранения. Быть психологом не нужно.

| Шаг | Что ты делаешь | Что можно сказать |
|---|---|---|
| **Смотри** | Безопасно ли? Кому особенно тяжело? Кто один? | – |
| **Слушай** | Подходишь, называешь себя, садишься рядом, не торопишь | «Я здесь. Что тебе сейчас нужно?» |
| **Свяжи** | Вода, плед, звонок близким, врач или психолог | «Давай позвоним твоей маме» |

**Не заставляй рассказывать.** Хочет человек говорить — слушай. Не хочет — молчание рядом тоже помощь. Не говори «я точно знаю, что ты чувствуешь», «другим ещё хуже», «будь сильным». Не обещай того, чего не знаешь.

Если от страха человек дышит очень часто, сядьте вместе и дышите медленно: вдох носом, долгий выдох. Если дыхание не успокаивается или болит в груди, звони 112.

## А ты?

Тот, кто помогает, тоже устаёт и пугается. После случившегося:

- попей воды, поешь, согрейся;
- поговори с тем, кому доверяешь, когда будешь готов;
- возвращайся к обычным делам: сон, прогулка, школа;
- не пересматривай видео аварии и **не выкладывай их**: родные могут узнать о беде с твоей страницы.

Может прийти мысль: «Я мог сделать больше». Ты подошёл, позвонил, остался. Исход зависит не только от тебя: даже врачи не могут спасти всех.

**Обратись к специалисту**, если примерно через месяц не стало легче, или раньше, если не можешь спать, учиться, быть с людьми. Начать можно со школьного психолога или семейного врача.

~~~sim
sort
Что поддерживает человека после происшествия?
# Поддерживает | Мешает
- «Я здесь. Что тебе нужно?» = 1
- Молча посидеть рядом = 1
- Помочь позвонить близким = 1
- «Расскажи всё в подробностях!» = 2
- «Возьми себя в руки» = 2
- Выложить видео аварии = 2
> Смотри, слушай, свяжи.
~~~

## Задания

1. Потренируйтесь с другом слушать: один говорит две минуты, другой не перебивает и не советует.
2. Запиши трёх человек, к которым обратишься в трудный день.
3. Две минуты подыши медленно: вдох на четыре счёта, выдох на шесть.`,
  },
  [
    q(t("Two days after a road accident a boy sleeps badly and jumps at loud sounds. What is this most likely?", "Վթարից երկու օր անց տղան վատ է քնում և բարձր ձայնից վեր է թռչում։ Ամենայն հավանականությամբ ի՞նչ է սա։", "Через два дня после аварии мальчик плохо спит и вздрагивает от громких звуков. Что это, скорее всего?"), [t("Laziness", "Ծուլություն", "Лень"), t("A sign that he is weak", "Նշան, որ նա թույլ է", "Признак слабости"), t("A normal reaction to a frightening event", "Սարսափելի դեպքի բնական արձագանք", "Нормальная реакция на страшное событие")], 2, t("Such reactions usually weaken with time. If they do not, a specialist helps.", "Այսպիսի արձագանքները սովորաբար ժամանակի ընթացքում թուլանում են։ Եթե ոչ, կօգնի մասնագետը։", "Такие реакции обычно со временем слабеют. Если нет, поможет специалист.")),
    q(t("What are the three steps of psychological first aid by the World Health Organization?", "Ըստ Առողջապահության համաշխարհային կազմակերպության՝ որո՞նք են հոգեբանական առաջին օգնության երեք քայլերը։", "Каковы три шага психологической первой помощи по версии ВОЗ?"), [t("Look, listen, link", "Նայիր, լսիր, կապիր", "Смотри, слушай, свяжи"), t("Ask, judge, advise", "Հարցրու, դատիր, խորհուրդ տուր", "Спроси, оцени, посоветуй"), t("Film, share, forget", "Նկարիր, տարածիր, մոռացիր", "Сними, поделись, забудь")], 0, t("Notice who needs help, hear them, connect them with people and services.", "Նկատել, թե ում է օգնություն պետք, լսել նրան, կապել մարդկանց և ծառայությունների հետ։", "Заметить, кому нужна помощь, выслушать и связать с людьми и службами.")),
    q(t("A witness of an accident sits silently and does not want to talk. What do you do?", "Վթարի ականատեսը լուռ նստած է և չի ուզում խոսել։ Ի՞նչ ես անում։", "Свидетель аварии сидит молча и не хочет говорить. Что делать?"), [t("Insist: talking always helps", "Պնդում եմ․ խոսելը միշտ օգնում է", "Настаивать: выговориться всегда полезно"), t("Stay nearby and offer water and a call to family", "Մնում եմ կողքին, առաջարկում ջուր և զանգ հարազատներին", "Побыть рядом, предложить воду и звонок близким"), t("Tell a joke", "Կատակ եմ պատմում", "Рассказать анекдот"), t("Leave, since nothing is wrong", "Հեռանում եմ, քանի որ ամեն ինչ լավ է", "Уйти, раз всё в порядке")], 1, t("Pressing for the story can hurt. Calm presence and practical help support.", "Ստիպել պատմելը կարող է վնասել։ Օգնում են հանգիստ ներկայությունն ու գործնական աջակցությունը։", "Расспросы через силу могут навредить. Помогают спокойное присутствие и конкретные дела.")),
    q(t("When should a person see a specialist after a frightening event?", "Ե՞րբ պետք է մարդը սարսափելի դեպքից հետո դիմի մասնագետի։", "Когда после страшного события стоит обратиться к специалисту?"), [t("Never, time heals everything", "Երբեք, ժամանակն ամեն ինչ բուժում է", "Никогда, время лечит всё"), t("Only if there are wounds on the body", "Միայն եթե մարմնի վրա վերքեր կան", "Только если есть раны на теле"), t("Only after five years", "Միայն հինգ տարի հետո", "Только через пять лет"), t("If it is not easier after about a month, or sooner if life is very hard", "Եթե մոտ մեկ ամիս անց չի թեթևացել, կամ ավելի շուտ, եթե շատ ծանր է", "Если примерно через месяц не легче или раньше, если очень тяжело")], 3, t("Asking for help is a sensible step, not a weakness.", "Օգնություն խնդրելը խելամիտ քայլ է, ոչ թե թուլություն։", "Попросить о помощи — разумный шаг, а не слабость.")),
  ],
);
