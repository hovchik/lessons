import { lesson, order, q, t, type CourseSeed } from "../../types";
import { firstAidNotes } from "./notes";

/**
 * Sources, checked 24–25 December 2026:
 * - Resuscitation Council UK, Guidelines 2025 (follow ERC 2025), basic life support and first aid: resus.org.uk
 * - NHS: cuts and grazes, burns and scalds, nosebleed, sprains and strains, head injury, knocked-out tooth: nhs.uk
 * - British Burn Association, 20 minutes of cool running water: britishburnassociation.org
 * - British Red Cross, broken bone; St John Ambulance, recovery position: redcross.org.uk, sja.org.uk
 * - WHO, rabies fact sheet (wash a bite with soap and water for at least 15 minutes): who.int
 * - Russian Ministry of Health order 220n of 03.05.2024 (in force from 1 September 2024)
 * - Armenia: the single number 112 has worked since February 2026; 911 and 103 are the older numbers
 */

const safeAndCall = lesson(
  "safe-and-call",
  ["Safety first, then the call", "Նախ անվտանգություն, հետո զանգ", "Сначала безопасность, потом звонок"],
  {
    en: ["Check that a place is safe before you come close", "Call 112 and answer the dispatcher's questions", "Know what a child can do and what an adult must do"],
    hy: ["Մոտենալուց առաջ ստուգել՝ արդյոք տեղն անվտանգ է", "Զանգել 112 և պատասխանել դիսպետչերի հարցերին", "Իմանալ, թե ինչ կարող է անել երեխան, և ինչ պետք է անի մեծահասակը"],
    ru: ["Проверять, безопасно ли место, прежде чем подойти", "Звонить 112 и отвечать на вопросы диспетчера", "Понимать, что может сделать ребёнок, а что должен взрослый"],
  },
  {
    en: `Somebody has fallen and is not getting up. Your heart beats fast and you want to run to them. Stop for three seconds. Those three seconds are the first step of first aid.

~~~sim
safety level=ask
- Never go into water, traffic, smoke or near fallen wires to reach someone.
- Shout for an adult at once.
- This course gives knowledge. To gain the skill, take a course with an instructor, for example at the Red Cross.
~~~

## Stop, look, call

1. **Stop and look.** What happened here? Could it happen to me? Cars, fire, electricity, a dog, falling stones?
2. **Come close only if it is safe.** If it is not, stay back and call for help. A second casualty helps nobody.
3. **Speak to the person.** "Can you hear me? What happened?"
4. **Get help.** Call an adult, call 112, or do both.

## The call

Dial **112**. It is the single emergency number in Armenia (911 and 103 are the older ones) and works in Russia too. Put the phone on speaker so that your hands are free.

| The dispatcher asks | You say |
|---|---|
| Where are you? | Town, street, house, floor, or a landmark |
| What happened? | "A boy fell off his bicycle" |
| How is the person? | Awake or not, breathing or not, bleeding or not |
| Who is calling? | Your name and phone number |

The **address comes first**: if the line breaks, help can still set off. **Do not hang up** until the dispatcher says so. The dispatcher can tell you what to do step by step.

~~~sim
mechanism callhelp
~~~

~~~sim
sort
Should you call 112?
# Call 112 | Tell an adult, no ambulance
- The person does not answer or move = 1
- The person finds it very hard to breathe = 1
- Blood is flowing and does not stop = 1
- A scraped knee = 2
- A small splinter in a finger = 2
- A mosquito bite that itches = 2
> If you are not sure, call. The dispatcher will decide.
~~~

## Practice

1. Learn your full address by heart, with the entrance and the floor.
2. Act out a call with a friend: one is the dispatcher, the other is the caller. Do not dial the real number.
3. Find out how to make an emergency call from a locked phone in your family.`,
    hy: `Մեկն ընկել է և վեր չի կենում։ Սիրտդ արագ է խփում, ուզում ես վազել նրա մոտ։ Կանգնի՛ր երեք վայրկյան։ Այդ երեք վայրկյանն առաջին օգնության առաջին քայլն է։

~~~sim
safety level=ask
- Մարդուն հասնելու համար երբեք մի՛ մտիր ջուրը, ծխի մեջ կամ երթևեկելի մաս և մի՛ մոտեցիր ընկած լարերին։
- Անմիջապես մեծահասակ կանչի՛ր։
- Այս դասընթացը գիտելիք է տալիս։ Հմտություն ձեռք բերելու համար մասնակցի՛ր հրահանգչի հետ դասընթացի, օրինակ՝ Կարմիր խաչում։
~~~

## Կանգնի՛ր, նայի՛ր, զանգի՛ր

1. **Կանգնի՛ր և նայի՛ր։** Ի՞նչ է եղել այստեղ։ Կարո՞ղ է նույնն ինձ հետ պատահել։ Մեքենա, կրակ, հոսանք, շուն, թափվող քարե՞ր։
2. **Մոտեցի՛ր միայն այն դեպքում, եթե անվտանգ է։** Եթե ոչ, հեռո՛ւ մնա և օգնությո՛ւն կանչիր։ Երկրորդ տուժածը ոչ մեկին չի օգնի։
3. **Խոսի՛ր մարդու հետ։** «Լսո՞ւմ ես ինձ։ Ի՞նչ է պատահել»։
4. **Օգնությո՛ւն կանչիր։** Մեծահասակ կանչի՛ր, զանգի՛ր 112 կամ արա՛ երկուսն էլ։

## Զանգը

Հավաքի՛ր **112**։ Սա Հայաստանի միասնական շտապ համարն է (911-ը և 103-ը հին համարներն են), գործում է նաև Ռուսաստանում։ Միացրո՛ւ բարձրախոսը, որ ձեռքերդ ազատ լինեն։

| Դիսպետչերը հարցնում է | Դու ասում ես |
|---|---|
| Որտե՞ղ եք | Քաղաքը, փողոցը, տունը, հարկը կամ որևէ նշանավոր տեղ |
| Ի՞նչ է պատահել | «Տղան ընկել է հեծանիվից» |
| Ինչպե՞ս է մարդը | Գիտակից է, թե ոչ, շնչում է, թե ոչ, արյուն գալիս է, թե ոչ |
| Ո՞վ է զանգում | Անունդ և հեռախոսահամարդ |

**Սկզբում ասա՛ հասցեն**․ եթե կապն ընդհատվի, օգնությունն արդեն կարող է ճանապարհ ընկնել։ **Հեռախոսը մի՛ անջատիր**, մինչև դիսպետչերը չասի։ Նա կարող է քայլ առ քայլ հուշել, թե ինչ անել։

~~~sim
mechanism callhelp
~~~

~~~sim
sort
Պե՞տք է զանգել 112։
# Զանգել 112 | Ասել մեծահասակին, շտապօգնություն պետք չէ
- Մարդը չի պատասխանում և չի շարժվում = 1
- Մարդը շատ դժվար է շնչում = 1
- Արյունը հոսում է և չի կանգնում = 1
- Քերծված ծունկ = 2
- Մատի մեջ մտած փոքրիկ փուշ = 2
- Մոծակի խայթոց, որը քոր է գալիս = 2
> Եթե վստահ չես, զանգի՛ր։ Դիսպետչերը կորոշի։
~~~

## Առաջադրանքներ

1. Անգիր սովորի՛ր քո ամբողջական հասցեն՝ մուտքով և հարկով։
2. Ընկերոջդ հետ խաղարկե՛ք զանգը․ մեկը դիսպետչերն է, մյուսը՝ զանգողը։ Իսկական համարը մի՛ հավաքեք։
3. Իմացի՛ր, թե ձեր ընտանիքի հեռախոսներով ինչպես են շտապ զանգ կատարում կողպված էկրանից։`,
    ru: `Кто-то упал и не встаёт. Сердце колотится, хочется бежать к нему. Остановись на три секунды. Эти три секунды и есть первый шаг первой помощи.

~~~sim
safety level=ask
- Никогда не лезь ради пострадавшего в воду, в дым, на проезжую часть или к упавшим проводам.
- Сразу зови взрослого.
- Этот курс даёт знания. Чтобы получить навык, пройди занятия с инструктором, например в Красном Кресте.
~~~

## Стой, смотри, звони

1. **Остановись и осмотрись.** Что здесь случилось? Может ли это случиться со мной? Машины, огонь, ток, собака, камни сверху?
2. **Подходи, только если безопасно.** Если нет — держись подальше и зови на помощь. Второй пострадавший никому не поможет.
3. **Заговори с человеком.** «Ты меня слышишь? Что случилось?»
4. **Зови помощь.** Позови взрослого, позвони 112 или сделай и то и другое.

## Звонок

Набери **112**. Это единый экстренный номер в Армении (911 и 103 — старые номера), он работает и в России. Включи громкую связь, чтобы руки были свободны.

| Диспетчер спрашивает | Ты отвечаешь |
|---|---|
| Где вы? | Город, улица, дом, этаж или заметный ориентир |
| Что случилось? | «Мальчик упал с велосипеда» |
| Как он себя чувствует? | В сознании или нет, дышит или нет, есть ли кровь |
| Кто звонит? | Имя и номер телефона |

**Сначала адрес**: если связь прервётся, помощь уже сможет выехать. **Не клади трубку**, пока диспетчер не разрешит. Он может подсказывать, что делать, шаг за шагом.

~~~sim
mechanism callhelp
~~~

~~~sim
sort
Нужно ли звонить 112?
# Звонить 112 | Сказать взрослому, скорая не нужна
- Человек не отвечает и не двигается = 1
- Человеку очень трудно дышать = 1
- Кровь течёт и не останавливается = 1
- Содранная коленка = 2
- Маленькая заноза в пальце = 2
- Комариный укус чешется = 2
> Если сомневаешься — звони. Решит диспетчер.
~~~

## Задания

1. Выучи свой полный адрес, вместе с подъездом и этажом.
2. Разыграй звонок с другом: один — диспетчер, другой звонит. Настоящий номер не набирайте.
3. Узнай, как сделать экстренный вызов с заблокированного телефона в вашей семье.`,
  },
  [
    q(t("A man lies on the ground next to a fallen electric wire. What do you do?", "Տղամարդը պառկած է գետնին՝ պոկված հոսանքալարի կողքին։ Ի՞նչ ես անում։", "Мужчина лежит на земле рядом с упавшим проводом. Что делать?"), [t("Run to him and pull him away", "Վազում ես և նրան մի կողմ քաշում", "Подбежать и оттащить его"), t("Move the wire with your foot", "Լարը ոտքով հեռացնում ես", "Отодвинуть провод ногой"), t("Stay far away and call 112", "Հեռու ես մնում և զանգում 112", "Держаться подальше и звонить 112")], 2, t("The ground around a wire can be dangerous too. Specialists switch the power off first.", "Լարի շուրջ գետինն էլ կարող է վտանգավոր լինել։ Մասնագետները նախ անջատում են հոսանքը։", "Земля вокруг провода тоже может быть опасна. Сначала специалисты отключают ток.")),
    q(t("What should you tell the dispatcher first?", "Ի՞նչ պետք է դիսպետչերին ասել առաջինը։", "Что нужно сказать диспетчеру первым делом?"), [t("The address", "Հասցեն", "Адрес"), t("Your age", "Տարիքդ", "Свой возраст"), t("Whose fault it was", "Թե ով է մեղավոր", "Кто виноват"), t("The name of your school", "Դպրոցիդ անունը", "Название своей школы")], 0, t("If the line breaks, the crew will at least know where to go.", "Եթե կապն ընդհատվի, բրիգադը գոնե կիմանա, թե ուր գնալ։", "Если связь оборвётся, бригада хотя бы будет знать, куда ехать.")),
    q(t("When may you end a call to 112?", "Ե՞րբ կարելի է ավարտել 112-ի զանգը։", "Когда можно закончить разговор со 112?"), [t("As soon as you have said the address", "Հասցեն ասելուց անմիջապես հետո", "Сразу после того, как назвал адрес"), t("When the dispatcher tells you to", "Երբ դիսպետչերն ասի", "Когда разрешит диспетчер"), t("After exactly one minute", "Ուղիղ մեկ րոպե հետո", "Ровно через минуту")], 1, t("The dispatcher may have more questions or tell you how to help.", "Դիսպետչերը կարող է էլի հարցեր ունենալ կամ հուշել, թե ինչպես օգնել։", "У диспетчера могут быть ещё вопросы, или он подскажет, как помочь.")),
    order(t("Put the steps in order.", "Քայլերը դասավորի՛ր հերթականությամբ։", "Расставь шаги по порядку."), [t("Stop and look for danger", "Կանգնել և տեսնել՝ վտանգ կա՞", "Остановиться и посмотреть, нет ли опасности"), t("Come close if it is safe", "Մոտենալ, եթե անվտանգ է", "Подойти, если безопасно"), t("Speak to the person", "Խոսել մարդու հետ", "Заговорить с человеком"), t("Call for help and say the address", "Օգնություն կանչել և ասել հասցեն", "Вызвать помощь и назвать адрес")], t("Your own safety always comes before everything else.", "Քո անվտանգությունը միշտ առաջինն է։", "Собственная безопасность всегда на первом месте.")),
  ],
);

const firstAidKit = lesson(
  "first-aid-kit",
  ["A first-aid kit that works", "Օգտակար դեղատուփ", "Аптечка, которая выручает"],
  {
    en: ["Name the main things in a first-aid kit", "Explain what each of them is for", "Check a kit and keep it in the right place"],
    hy: ["Թվարկել դեղատուփի հիմնական պարագաները", "Բացատրել, թե ինչի համար է դրանցից յուրաքանչյուրը", "Ստուգել դեղատուփը և պահել ճիշտ տեղում"],
    ru: ["Называть главное, что лежит в аптечке", "Объяснять, для чего нужен каждый предмет", "Проверять аптечку и хранить её в правильном месте"],
  },
  {
    en: `A kit at the bottom of a cupboard, with a dried-out plaster and pills from five years ago, helps nobody. A good kit is small, clean and easy to find.

~~~sim
safety level=ask
- Never give anyone medicine yourself. Only an adult or a doctor decides about medicines.
- Keep the kit where adults can reach it and small children cannot.
~~~

## What goes in and why

| Item | What it is for |
|---|---|
| Disposable gloves | Protect both you and the person from germs |
| Sterile dressings | Cover a wound, stop bleeding |
| Bandages | Hold a dressing in place, press on a wound |
| Plasters of different sizes | Small cuts and blisters |
| Adhesive tape | Fixes a dressing |
| Scissors with blunt tips | Cut bandages and clothes |
| Foil blanket | Keeps a person warm |
| Clean plastic bags, cling film | Cover a burn after cooling |
| Card with numbers | 112, parents, allergies in the family |

**Sterile** means there are no living germs on it. That is true only while the packet is whole. If it is torn, the dressing is just a clean cloth.

## What does not belong there

- Cotton wool directly on a wound: its fibres stick.
- Medicines without a box, a name or a date.
- Butter, toothpaste and other "home remedies" for burns.

## Check it twice a year

Choose two days that are easy to remember, for example the first days of September and March. Look at the dates, replace what was used, make sure the scissors are still there. For a hike take a small kit in a waterproof bag, on top of the backpack.

~~~sim
sort
Does it belong in a first-aid kit?
# Yes | No
- Sterile dressing in a whole packet = 1
- Disposable gloves = 1
- Bandage = 1
- Pills without a name = 2
- Tube of toothpaste for burns = 2
- Used plaster = 2
> Few things, but each one clean, whole and known to you.
~~~

## Practice

1. With an adult, open your family's kit. Make a list: what is there, what has expired, what is missing.
2. Write the card with numbers and put it in the kit.
3. Find out where the first-aid kit is at school and who is responsible for it.`,
    hy: `Պահարանի խորքում ընկած դեղատուփը՝ չորացած սպեղանիով և հինգ տարի առաջվա հաբերով, ոչ մեկին չի օգնի։ Լավ դեղատուփը փոքր է, մաքուր և հեշտ գտնվող։

~~~sim
safety level=ask
- Երբեք ինքդ ոչ մեկին դեղ մի՛ տուր։ Դեղերի մասին որոշում է միայն մեծահասակը կամ բժիշկը։
- Դեղատուփը պահե՛ք այնպիսի տեղում, որ մեծերը հասնեն, իսկ փոքրերը՝ ոչ։
~~~

## Ինչ է պետք և ինչու

| Պարագա | Ինչի համար է |
|---|---|
| Մեկանգամյա ձեռնոցներ | Մանրէներից պաշտպանում են և՛ քեզ, և՛ տուժածին |
| Ստերիլ բարձիկներ | Ծածկում են վերքը, օգնում են կանգնեցնել արյունը |
| Վիրակապեր | Պահում են բարձիկը, սեղմում են վերքը |
| Տարբեր չափի սպեղանիներ | Փոքր կտրվածքների և բշտիկների համար |
| Կպչուն ժապավեն | Ամրացնում է վիրակապը |
| Բութ ծայրերով մկրատ | Կտրում է վիրակապն ու հագուստը |
| Փրկարարական փայլաթիթեղե ծածկոց | Տաք է պահում մարդուն |
| Մաքուր տոպրակներ, սննդային թաղանթ | Ծածկում են այրվածքը սառեցնելուց հետո |
| Համարներով քարտ | 112, ծնողների համարները, ընտանիքում եղած ալերգիաները |

**Ստերիլ** նշանակում է, որ վրան կենդանի մանրէներ չկան։ Դա ճիշտ է միայն այնքան ժամանակ, քանի դեռ փաթեթն ամբողջական է։ Եթե այն պատռված է, բարձիկն ընդամենը մաքուր կտոր է։

## Ինչը տեղ չունի այնտեղ

- Բամբակ՝ անմիջապես վերքի վրա դնելու համար․ մանրաթելերը կպչում են։
- Դեղեր՝ առանց տուփի, անվան կամ ժամկետի։
- Կարագ, ատամի մածուկ և այրվածքի այլ «տնային միջոցներ»։

## Ստուգի՛ր տարին երկու անգամ

Ընտրե՛ք հեշտ հիշվող երկու օր, օրինակ՝ սեպտեմբերի և մարտի առաջին օրերը։ Նայե՛ք ժամկետները, լրացրե՛ք օգտագործվածը, համոզվե՛ք, որ մկրատը տեղում է։ Արշավի ժամանակ փոքր դեղատուփը դի՛ր անջրանցիկ տոպրակի մեջ՝ ուսապարկի վերևում։

~~~sim
sort
Սա դեղատուփի՞ համար է։
# Այո | Ոչ
- Ստերիլ բարձիկ՝ ամբողջական փաթեթով = 1
- Մեկանգամյա ձեռնոցներ = 1
- Վիրակապ = 1
- Անանուն հաբեր = 2
- Ատամի մածուկ՝ այրվածքի համար = 2
- Օգտագործված սպեղանի = 2
> Քիչ իրեր, բայց ամեն մեկը՝ մաքուր, ամբողջական և քեզ ծանոթ։
~~~

## Առաջադրանքներ

1. Մեծահասակի հետ բացի՛ր ձեր դեղատուփը։ Ցուցակ կազմի՛ր՝ ինչ կա, ինչի ժամկետն է անցել, ինչն է պակասում։
2. Գրի՛ր համարների քարտը և դի՛ր դեղատուփի մեջ։
3. Իմացի՛ր, թե որտեղ է դպրոցի դեղատուփը և ով է դրա պատասխանատուն։`,
    ru: `Аптечка в глубине шкафа, с засохшим пластырем и таблетками пятилетней давности, никому не поможет. Хорошая аптечка небольшая, чистая, и её легко найти.

~~~sim
safety level=ask
- Никогда не давай никому лекарства сам. О лекарствах решает только взрослый или врач.
- Храните аптечку там, где её достанет взрослый, но не малыш.
~~~

## Что положить и зачем

| Предмет | Для чего он |
|---|---|
| Одноразовые перчатки | Защищают от микробов и тебя, и пострадавшего |
| Стерильные салфетки | Закрывают рану, помогают остановить кровь |
| Бинты | Держат салфетку, прижимают рану |
| Пластыри разных размеров | Мелкие порезы и мозоли |
| Лейкопластырь в рулоне | Закрепляет повязку |
| Ножницы с тупыми концами | Режут бинт и одежду |
| Спасательное покрывало из фольги | Сохраняет тепло |
| Чистые пакеты, пищевая плёнка | Закрывают ожог после охлаждения |
| Карточка с номерами | 112, родители, аллергии в семье |

**Стерильный** — значит, на нём нет живых микробов. Это верно, только пока упаковка цела. Если она порвана, салфетка — просто чистая ткань.

## Чему там не место

- Вата прямо на рану: волокна прилипают.
- Лекарства без коробки, названия или срока.
- Масло, зубная паста и другие «домашние средства» от ожогов.

## Проверяй дважды в год

Выберите два дня, которые легко запомнить, например первые дни сентября и марта. Посмотрите сроки, пополните то, что израсходовали, проверьте, на месте ли ножницы. В поход бери маленькую аптечку в непромокаемом пакете и клади её в верх рюкзака.

~~~sim
sort
Место ли этому в аптечке?
# Да | Нет
- Стерильная салфетка в целой упаковке = 1
- Одноразовые перчатки = 1
- Бинт = 1
- Таблетки без названия = 2
- Зубная паста от ожогов = 2
- Использованный пластырь = 2
> Вещей немного, но каждая чистая, целая и знакомая.
~~~

## Задания

1. Вместе со взрослым открой домашнюю аптечку. Составь список: что есть, что просрочено, чего не хватает.
2. Напиши карточку с номерами и положи её в аптечку.
3. Узнай, где аптечка в школе и кто за неё отвечает.`,
  },
  [
    q(t("The packet of a sterile dressing is torn. What is true?", "Ստերիլ բարձիկի փաթեթը պատռված է։ Ո՞րն է ճիշտ։", "Упаковка стерильной салфетки порвана. Что верно?"), [t("It is no longer sterile", "Այն այլևս ստերիլ չէ", "Она больше не стерильна"), t("It is sterile for one more year", "Այն ստերիլ է ևս մեկ տարի", "Она стерильна ещё год"), t("It becomes sterile again if you iron the packet", "Կրկին ստերիլ կդառնա, եթե փաթեթն արդուկես", "Она снова станет стерильной, если прогладить упаковку")], 0, t("Only a whole packet keeps germs out.", "Մանրէներից պաշտպանում է միայն ամբողջական փաթեթը։", "От микробов защищает только целая упаковка.")),
    q(t("Why put on disposable gloves before touching someone's wound?", "Ինչո՞ւ են ուրիշի վերքին դիպչելուց առաջ մեկանգամյա ձեռնոց հագնում։", "Зачем надевать одноразовые перчатки, прежде чем касаться чужой раны?"), [t("To keep your hands warm", "Որ ձեռքերը տաք մնան", "Чтобы руки не мёрзли"), t("So that the bandage slides better", "Որ վիրակապը հեշտ սահի", "Чтобы бинт лучше скользил"), t("Because bandages do not stick to them", "Որովհետև վիրակապը դրանց չի կպչում", "Потому что бинт к ним не липнет"), t("To protect both people from germs", "Որ երկուսն էլ պաշտպանված լինեն մանրէներից", "Чтобы защитить от микробов обоих")], 3, t("Germs can pass both ways through blood.", "Արյան միջոցով մանրէները կարող են անցնել երկու ուղղությամբ։", "Через кровь микробы могут передаваться в обе стороны.")),
    q(t("Who may decide to give a classmate a pill for a headache?", "Ո՞վ կարող է որոշել՝ դասընկերոջը գլխացավի հաբ տալ, թե ոչ։", "Кто может решить, давать ли однокласснику таблетку от головной боли?"), [t("Any friend who has the pill", "Ցանկացած ընկեր, որը հաբ ունի", "Любой друг, у которого она есть"), t("An adult responsible for the child, or a doctor", "Երեխայի համար պատասխանատու մեծահասակը կամ բժիշկը", "Отвечающий за него взрослый или врач"), t("The class leader", "Դասարանի ավագը", "Староста класса")], 1, t("A medicine that helps one person may harm another, for example because of an allergy.", "Մեկին օգնող դեղը մյուսին կարող է վնասել, օրինակ՝ ալերգիայի պատճառով։", "Лекарство, которое помогает одному, другому может навредить, например из-за аллергии.")),
    q(t("Where is the best place for a first-aid kit at home?", "Տանը որտե՞ղ է ամենից լավ պահել դեղատուփը։", "Где лучше всего хранить домашнюю аптечку?"), [t("On the floor in the nursery", "Մանկական սենյակի հատակին", "На полу в детской"), t("In a locked car outside", "Դրսում կանգնած կողպված մեքենայում", "В запертой машине на улице"), t("In a dry place adults know and small children cannot reach", "Չոր տեղում, որը գիտեն մեծերը, և որին չեն հասնում փոքրերը", "В сухом месте, известном взрослым и недоступном малышам")], 2, t("Every adult must find it in seconds, and it must be out of a toddler's reach.", "Ամեն մեծահասակ պետք է այն գտնի վայրկյանների ընթացքում, իսկ փոքրիկը չպետք է հասնի դրան։", "Взрослый должен найти её за секунды, а малыш не должен до неё дотянуться.")),
  ],
);

const cleanWounds = lesson(
  "wash-and-cover-wounds",
  ["Scrapes and cuts", "Քերծվածք և կտրվածք", "Ссадины и порезы"],
  {
    en: ["Wash and cover a small wound in the right order", "Tell a small wound from one a doctor must see", "Notice the signs of infection"],
    hy: ["Փոքր վերքը լվանալ և ծածկել ճիշտ հերթականությամբ", "Տարբերել փոքր վերքն այն վերքից, որը պետք է տեսնի բժիշկը", "Նկատել վարակի նշանները"],
    ru: ["Промывать и закрывать небольшую рану в правильном порядке", "Отличать мелкую рану от той, что нужно показать врачу", "Замечать признаки заражения"],
  },
  {
    en: `Skin is a wall that keeps germs outside. A scrape is a hole in that wall. Your job is simple: wash the dirt out and close the gap while the body repairs it.

~~~sim
safety level=ask
- Show an adult every wound, even a small one.
- Do not pull out anything that is stuck deep in a wound: it may be holding the blood back.
- Do not touch another person's blood with bare hands.
~~~

## Five steps

1. **Wash your hands** and put on gloves if you have them.
2. **Stop the bleeding**: press a clean cloth on the wound for a few minutes without peeping.
3. **Rinse** the wound under clean running water until no dirt is left.
4. **Pat dry** with a clean cloth. Do not rub.
5. **Cover** it with a plaster or a sterile dressing. Change it when it gets wet or dirty.

Water does the main work. Spirit, iodine or "green paint" poured into an open wound sting and can harm living tissue; if you want to use an antiseptic, treat only the skin around it.

~~~sim
mechanism handwash
~~~

## When a doctor is needed

| What you see | What to do |
|---|---|
| Blood does not stop after 10 minutes of pressing | Keep pressing, call 112 |
| Something is stuck in the wound | Do not pull it out, call for help |
| The wound is deep, gaping or longer than about 5 cm | Doctor today |
| Bitten by an animal or a person | Wash with soap and water for 15 minutes, doctor today |
| Dirt will not wash out, wound from a rusty nail | Doctor today: a tetanus injection may be needed |

After **any animal bite or a lick on broken skin** a doctor must decide about a rabies vaccine. Rabies can be prevented, but it cannot be cured once the illness begins.

## The next days

A clean wound hurts less each day. See a doctor if it becomes **redder, more swollen, hotter or more painful**, if there is pus, or if you have a temperature.

~~~sim
sort
A plaster at home or a doctor?
# Plaster is enough | Doctor
- Scraped knee, clean after washing = 1
- Small paper cut = 1
- Rubbed heel = 1
- Dog bite = 2
- Deep cut with open edges = 2
- Old wound with pus = 2
> Clean and small stays at home; deep, dirty or bitten goes to a doctor.
~~~

## Practice

1. Show someone at home the five steps on a "wound" drawn with a washable pen.
2. Ask your parents when you had your last tetanus vaccination.
3. Explain to a younger child why a wound is washed with water.`,
    hy: `Մաշկը պատ է, որը մանրէները դրսում է պահում։ Քերծվածքը անցք է այդ պատի մեջ։ Քո գործը պարզ է՝ լվանալ կեղտը և փակել անցքը, մինչև օրգանիզմն այն կնորոգի։

~~~sim
safety level=ask
- Ամեն վերք, նույնիսկ փոքրը, ցո՛ւյց տուր մեծահասակի։
- Մի՛ հանիր վերքի խորքում մնացած առարկան․ հնարավոր է՝ հենց այն է պահում արյունը։
- Ուրիշի արյանը մերկ ձեռքով մի՛ դիպչիր։
~~~

## Հինգ քայլ

1. **Լվա՛ ձեռքերդ** և, եթե ունես, ձեռնոց հագի՛ր։
2. **Կանգնեցրո՛ւ արյունը**․ մաքուր կտորով մի քանի րոպե սեղմի՛ր վերքը՝ առանց բացելու և նայելու։
3. **Ողողի՛ր** վերքը մաքուր հոսող ջրով, մինչև կեղտ չմնա։
4. **Չորացրո՛ւ** մաքուր կտորով՝ թեթև հպելով։ Մի՛ շփիր։
5. **Ծածկի՛ր** սպեղանիով կամ ստերիլ վիրակապով։ Փոխի՛ր, երբ թրջվի կամ կեղտոտվի։

Հիմնական գործն անում է ջուրը։ Բաց վերքի մեջ լցրած սպիրտը, յոդը կամ «զելյոնկան» այրում են և կարող են վնասել կենդանի հյուսվածքը․ եթե ուզում ես հականեխիչ օգտագործել, մշակի՛ր միայն վերքի շուրջը։

~~~sim
mechanism handwash
~~~

## Երբ է պետք բժիշկ

| Ինչ ես տեսնում | Ինչ անել |
|---|---|
| Արյունը 10 րոպե սեղմելուց հետո չի կանգնում | Շարունակի՛ր սեղմել, զանգի՛ր 112 |
| Վերքի մեջ առարկա է մնացել | Մի՛ հանիր, օգնությո՛ւն կանչիր |
| Վերքը խորն է, եզրերը բաց են, կամ երկար է մոտ 5 սմ-ից | Բժիշկ՝ նույն օրը |
| Կենդանի կամ մարդ է կծել | 15 րոպե լվա՛ ջրով և օճառով, բժիշկ՝ նույն օրը |
| Կեղտը չի լվացվում, վերքը ժանգոտ մեխից է | Բժիշկ՝ նույն օրը․ գուցե փայտացման դեմ սրսկում է պետք |

**Կենդանու ցանկացած կծածից հետո, ինչպես նաև եթե այն լիզել է վնասված մաշկը**, կատաղության դեմ պատվաստման հարցը պետք է որոշի բժիշկը։ Կատաղությունը կարելի է կանխել, բայց երբ հիվանդությունն սկսվում է, այն այլևս չի բուժվում։

## Հաջորդ օրերին

Մաքուր վերքն օրեցօր ավելի քիչ է ցավում։ Դիմի՛ր բժշկի, եթե այն **ավելի է կարմրում, այտուցվում, տաքանում կամ ցավում**, եթե թարախ կա կամ ջերմություն ունես։

~~~sim
sort
Տանը սպեղանի՞, թե՞ բժիշկ։
# Սպեղանին բավական է | Բժիշկ
- Քերծված ծունկ՝ լվանալուց հետո մաքուր = 1
- Թղթից առաջացած փոքր կտրվածք = 1
- Կոշիկից քերվածք կրունկին = 1
- Շան կծած տեղ = 2
- Խորը կտրվածք՝ բաց եզրերով = 2
- Հին վերք՝ թարախով = 2
> Մաքուրն ու փոքրը՝ տանը, իսկ խորը, կեղտոտն ու կծածը՝ բժշկի մոտ։
~~~

## Առաջադրանքներ

1. Լվացվող գրիչով «վերք» նկարի՛ր և տանը ցո՛ւյց տուր հինգ քայլը։
2. Ծնողներիդ հարցրո՛ւ, թե երբ ես վերջին անգամ պատվաստվել փայտացման դեմ։
3. Փոքրիկին բացատրի՛ր, թե ինչու են վերքը ջրով լվանում։`,
    ru: `Кожа — это стена, которая не пускает микробы. Ссадина — дыра в этой стене. Твоя задача проста: вымыть грязь и закрыть дыру, пока организм её чинит.

~~~sim
safety level=ask
- Любую рану, даже маленькую, покажи взрослому.
- Не вытаскивай то, что глубоко застряло в ране: возможно, именно оно удерживает кровь.
- Не трогай чужую кровь голыми руками.
~~~

## Пять шагов

1. **Вымой руки** и надень перчатки, если они есть.
2. **Останови кровь**: прижми рану чистой тканью на несколько минут и не подглядывай.
3. **Промой** рану чистой проточной водой, пока не уйдёт вся грязь.
4. **Промокни** чистой тканью. Не три.
5. **Закрой** пластырем или стерильной повязкой. Меняй её, если намокла или испачкалась.

Главную работу делает вода. Спирт, йод или зелёнка в открытой ране жгут и могут повредить живую ткань; если хочешь использовать антисептик, обработай только кожу вокруг.

~~~sim
mechanism handwash
~~~

## Когда нужен врач

| Что ты видишь | Что делать |
|---|---|
| Кровь не остановилась за 10 минут прижатия | Прижимай дальше, звони 112 |
| В ране что-то застряло | Не вытаскивай, зови на помощь |
| Рана глубокая, края расходятся или она длиннее примерно 5 см | К врачу сегодня |
| Укусило животное или человек | 15 минут мой водой с мылом, к врачу сегодня |
| Грязь не вымывается, рана от ржавого гвоздя | К врачу сегодня: возможно, нужен укол от столбняка |

После **любого укуса животного, а также если оно лизнуло повреждённую кожу**, врач должен решить, нужна ли прививка от бешенства. Бешенство можно предотвратить, но нельзя вылечить, когда болезнь уже началась.

## Следующие дни

Чистая рана с каждым днём болит меньше. Иди к врачу, если она становится **краснее, горячее, сильнее опухает или болит**, если появился гной или поднялась температура.

~~~sim
sort
Пластырь дома или врач?
# Хватит пластыря | К врачу
- Содранная коленка, после мытья чистая = 1
- Маленький порез бумагой = 1
- Натёртая пятка = 1
- Укус собаки = 2
- Глубокий порез с расходящимися краями = 2
- Старая рана с гноем = 2
> Чистое и маленькое — дома; глубокое, грязное или укус — к врачу.
~~~

## Задания

1. Нарисуй смываемой ручкой «рану» и покажи дома пять шагов.
2. Спроси родителей, когда тебе в последний раз делали прививку от столбняка.
3. Объясни младшему, почему рану моют водой.`,
  },
  [
    q(t("What is the best thing to clean a scraped knee with?", "Ինչո՞վ է ամենից լավ մաքրել քերծված ծունկը։", "Чем лучше всего промыть содранную коленку?"), [t("Saliva", "Թքով", "Слюной"), t("Clean running water", "Մաքուր հոսող ջրով", "Чистой проточной водой"), t("Pure alcohol poured into the wound", "Վերքի մեջ լցրած մաքուր սպիրտով", "Чистым спиртом прямо в рану"), t("A dry leaf", "Չոր տերևով", "Сухим листом")], 1, t("Water carries the dirt away and does not hurt living tissue.", "Ջուրը տանում է կեղտը և չի վնասում կենդանի հյուսվածքը։", "Вода уносит грязь и не вредит живой ткани.")),
    q(t("A piece of glass is stuck deep in someone's hand. What do you do?", "Մեկի ձեռքում ապակու կտոր է խորը մխրճվել։ Ի՞նչ ես անում։", "У человека в ладони глубоко застрял осколок стекла. Что делать?"), [t("Pull it out quickly", "Արագ հանում ես", "Быстро вытащить"), t("Push it in deeper so it does not show", "Ավելի խորն ես հրում, որ չերևա", "Вдавить глубже, чтобы не торчал"), t("Leave it in place and get medical help", "Թողնում ես տեղում և բժշկական օգնություն կանչում", "Оставить на месте и обратиться за медицинской помощью")], 2, t("The object may be closing a damaged vessel. A doctor removes it safely.", "Առարկան կարող է փակած լինել վնասված անոթը։ Բժիշկն այն անվտանգ կհանի։", "Осколок может закрывать повреждённый сосуд. Врач уберёт его безопасно.")),
    q(t("A stray dog has bitten you lightly on the leg. Which plan is right?", "Թափառական շունը թեթևակի կծել է ոտքդ։ Ո՞ր պլանն է ճիշտ։", "Бродячая собака слегка укусила тебя за ногу. Какой план верный?"), [t("Wash the bite for a long time, tell an adult and see a doctor the same day", "Երկար լվանալ կծած տեղը, ասել մեծահասակին և նույն օրը գնալ բժշկի", "Долго промывать укус, сказать взрослому и в тот же день пойти к врачу"), t("Put on a plaster and tell nobody", "Սպեղանի փակցնել և ոչ մեկին չասել", "Заклеить пластырем и никому не говорить"), t("Wait a week to see whether it hurts", "Մեկ շաբաթ սպասել՝ տեսնելու՝ կցավի, թե ոչ", "Подождать неделю и посмотреть, будет ли болеть")], 0, t("The doctor decides about vaccines against rabies and tetanus. Waiting is dangerous.", "Կատաղության և փայտացման դեմ պատվաստումների հարցը որոշում է բժիշկը։ Սպասելը վտանգավոր է։", "О прививках от бешенства и столбняка решает врач. Ждать опасно.")),
    order(t("Put the care of a small wound in order.", "Դասավորի՛ր փոքր վերքի խնամքի քայլերը։", "Расставь по порядку шаги ухода за маленькой раной."), [t("Wash your hands", "Լվանալ ձեռքերը", "Вымыть руки"), t("Press until the bleeding stops", "Սեղմել, մինչև արյունը կանգնի", "Прижать, пока не остановится кровь"), t("Rinse with clean water", "Ողողել մաքուր ջրով", "Промыть чистой водой"), t("Pat dry", "Չորացնել թեթև հպումներով", "Промокнуть насухо"), t("Cover with a plaster", "Ծածկել սպեղանիով", "Заклеить пластырем")], t("Clean hands come first, the cover comes last.", "Սկզբում՝ մաքուր ձեռքեր, վերջում՝ սպեղանի։", "Сначала чистые руки, в конце пластырь.")),
  ],
);

const burns = lesson(
  "burns-and-scalds",
  ["Burns: twenty minutes of water", "Այրվածք․ քսան րոպե ջուր", "Ожог: двадцать минут воды"],
  {
    en: ["Cool a burn correctly", "Know what must never be put on a burn", "Recognise a burn that needs an ambulance"],
    hy: ["Ճիշտ սառեցնել այրվածքը", "Իմանալ, թե ինչ երբեք չի կարելի քսել այրվածքին", "Ճանաչել այն այրվածքը, որի դեպքում շտապօգնություն է պետք"],
    ru: ["Правильно охлаждать ожог", "Знать, чем нельзя мазать ожог", "Узнавать ожог, при котором нужна скорая"],
  },
  {
    en: `Hot tea has spilled on a hand. The kettle is already back on the table, but the burn goes on: heat stays in the skin and moves deeper. Cool water takes that heat out.

~~~sim
safety level=ask
- Call an adult at once and move away from the source of heat.
- If clothes are on fire: stop, drop to the ground and roll. Do not run.
- An electric burn or a chemical burn is always a case for 112.
~~~

## What to do

1. **Cool** the burn under cool running water for **20 minutes**. Start as soon as possible. The water should be cool, not icy.
2. **Take off** rings, a watch and clothes near the burn before swelling begins. Leave anything that has stuck to the skin.
3. **Keep the person warm**: cool the burn, not the whole person. This matters most for small children.
4. **Cover** the burn with cling film laid on top in a strip, or with a clean plastic bag on a hand. Do not wrap it tightly.

Twenty minutes is long. Put on some music, count songs, bring a chair. European and British guides name this time; other guides give shorter times, but every one of them agrees: water, and straight away.

~~~sim
mechanism burn
~~~

## What makes it worse

| People do this | Why it is wrong |
|---|---|
| Ice | Harms skin that is already damaged |
| Butter, oil, sour cream, toothpaste | Holds the heat in and brings dirt |
| Bursting a blister | Opens the door to germs |
| Cotton wool | Sticks to the burn |

## Who needs a doctor

Call 112 or go to hospital if the burn is **bigger than the person's own palm**, looks white or charred, is on the **face, neck, hands, feet or groin**, came from electricity or chemicals, or if the person breathed in smoke. With a small child, always ask a doctor.

~~~sim
sort
Is it right for a burn?
# Do it | Never
- Cool running water for 20 minutes = 1
- Take off the ring = 1
- Lay cling film on top = 1
- Smear with butter = 2
- Put ice on it = 2
- Burst the blister = 2
> Cool, take off, cover: nothing else goes on a burn.
~~~

## Practice

1. Run the tap and find water that is cool but pleasant. Remember the position of the tap.
2. Look at your kitchen and find three places where someone could get burned. What can be changed?
3. Tell your grandparents why butter does not help a burn. Explain it politely!`,
    hy: `Տաք թեյը թափվել է ձեռքին։ Թեյնիկն արդեն սեղանին է, բայց այրվածքը շարունակվում է․ ջերմությունը մնում է մաշկի մեջ և գնում ավելի խորը։ Զով ջուրը հանում է այդ ջերմությունը։

~~~sim
safety level=ask
- Անմիջապես մեծահասակ կանչի՛ր և հեռացի՛ր ջերմության աղբյուրից։
- Եթե հագուստդ վառվում է, կանգնի՛ր, պառկի՛ր գետնին և գլորվի՛ր։ Մի՛ վազիր։
- Հոսանքից կամ քիմիական նյութից այրվածքի դեպքում միշտ պետք է զանգել 112։
~~~

## Ինչ անել

1. **Սառեցրո՛ւ** այրվածքը զով հոսող ջրի տակ՝ **20 րոպե**։ Սկսի՛ր որքան հնարավոր է շուտ։ Ջուրը պետք է զով լինի, ոչ թե սառցե։
2. **Հանի՛ր** մատանին, ժամացույցը և այրվածքի մոտի հագուստը, քանի դեռ չի այտուցվել։ Մաշկին կպածը մի՛ պոկիր։
3. **Մարդուն տա՛ք պահիր**․ սառեցնում ենք այրվածքը, ոչ թե ամբողջ մարդուն։ Սա հատկապես կարևոր է փոքրիկների համար։
4. **Ծածկի՛ր** այրվածքը սննդային թաղանթի շերտով՝ դնելով վրան, իսկ ձեռքի դեպքում՝ մաքուր տոպրակով։ Պինդ մի՛ փաթաթիր։

Քսան րոպեն երկար է։ Երաժշտությո՛ւն միացրու, երգե՛ր հաշվիր, աթոռ բե՛ր։ Այս ժամանակը նշում են եվրոպական և բրիտանական ուղեցույցները, ուրիշներն ավելի կարճ ժամանակ են նշում, բայց բոլորը համաձայն են մի բանում՝ ջուր, և անմիջապես։

~~~sim
mechanism burn
~~~

## Ինչն է վատացնում

| Ինչ են անում մարդիկ | Ինչու է սխալ |
|---|---|
| Սառույց են դնում | Վնասում է առանց այն էլ վնասված մաշկը |
| Կարագ, ձեթ, թթվասեր, ատամի մածուկ են քսում | Պահում է ջերմությունը և կեղտ է բերում |
| Բշտիկը պայթեցնում են | Դուռ է բացում մանրէների համար |
| Բամբակ են դնում | Կպչում է այրվածքին |

## Ում է պետք բժիշկ

Զանգի՛ր 112 կամ գնացե՛ք հիվանդանոց, եթե այրվածքը **մեծ է տուժածի ափից**, սպիտակ է կամ ածխացած, **դեմքի, պարանոցի, ձեռքերի, ոտնաթաթերի կամ աճուկի** վրա է, հոսանքից կամ քիմիական նյութից է, կամ եթե մարդը ծուխ է շնչել։ Փոքր երեխայի դեպքում միշտ հարցրե՛ք բժշկին։

~~~sim
sort
Այրվածքի դեպքում ճի՞շտ է։
# Անում ենք | Երբեք
- Զով հոսող ջուր՝ 20 րոպե = 1
- Հանել մատանին = 1
- Վրան սննդային թաղանթ դնել = 1
- Կարագ քսել = 2
- Սառույց դնել = 2
- Պայթեցնել բշտիկը = 2
> Սառեցնել, հանել, ծածկել․ այրվածքին ուրիշ ոչինչ պետք չէ։
~~~

## Առաջադրանքներ

1. Բացի՛ր ծորակը և գտի՛ր զով, բայց հաճելի ջուր։ Հիշի՛ր ծորակի դիրքը։
2. Նայի՛ր ձեր խոհանոցին և գտի՛ր երեք տեղ, որտեղ կարելի է այրվել։ Ի՞նչ կարելի է փոխել։
3. Տատիկին ու պապիկին բացատրի՛ր, թե ինչու կարագը չի օգնում այրվածքին։ Քաղաքավարի՛ բացատրիր։`,
    ru: `Горячий чай пролился на руку. Чайник уже стоит на столе, а ожог продолжается: тепло остаётся в коже и идёт вглубь. Прохладная вода забирает это тепло.

~~~sim
safety level=ask
- Сразу позови взрослого и отойди от источника жара.
- Если загорелась одежда: остановись, ляг на землю и катайся. Не беги.
- Ожог от тока или химического вещества — всегда повод звонить 112.
~~~

## Что делать

1. **Охлаждай** ожог под прохладной проточной водой **20 минут**. Начни как можно скорее. Вода должна быть прохладной, а не ледяной.
2. **Сними** кольца, часы и одежду рядом с ожогом, пока не начался отёк. То, что прилипло к коже, не отрывай.
3. **Держи человека в тепле**: охлаждаем ожог, а не всего человека. Особенно это важно для малышей.
4. **Закрой** ожог полоской пищевой плёнки, положив её сверху, а кисть — чистым пакетом. Туго не обматывай.

Двадцать минут — это долго. Включи музыку, считай песни, принеси стул. Это время называют европейские и британские руководства; в других оно короче, но все согласны в одном: вода, и сразу.

~~~sim
mechanism burn
~~~

## Что делает хуже

| Что делают люди | Почему это неправильно |
|---|---|
| Прикладывают лёд | Вредит и без того повреждённой коже |
| Мажут маслом, сметаной, зубной пастой | Удерживает тепло и заносит грязь |
| Прокалывают пузырь | Открывает дверь микробам |
| Кладут вату | Прилипает к ожогу |

## Кому нужен врач

Звони 112 или поезжайте в больницу, если ожог **больше ладони пострадавшего**, белый или обугленный, на **лице, шее, кистях, стопах или в паху**, от тока или химии, либо если человек надышался дымом. Если обжёгся малыш, всегда спрашивайте врача.

~~~sim
sort
Правильно ли это при ожоге?
# Делаем | Никогда
- Прохладная проточная вода 20 минут = 1
- Снять кольцо = 1
- Положить сверху пищевую плёнку = 1
- Намазать маслом = 2
- Приложить лёд = 2
- Проколоть пузырь = 2
> Охладить, снять, закрыть — больше ожогу ничего не нужно.
~~~

## Задания

1. Открой кран и найди прохладную, но приятную воду. Запомни положение крана.
2. Осмотри кухню и найди три места, где можно обжечься. Что можно изменить?
3. Объясни бабушке и дедушке, почему масло не помогает при ожоге. Вежливо!`,
  },
  [
    q(t("How long should you cool a burn under running water, according to European guides?", "Ըստ եվրոպական ուղեցույցների՝ որքա՞ն պետք է այրվածքը սառեցնել հոսող ջրի տակ։", "Сколько, по европейским рекомендациям, охлаждать ожог под проточной водой?"), [t("10 seconds", "10 վայրկյան", "10 секунд"), t("1 minute", "1 րոպե", "1 минуту"), t("20 minutes", "20 րոպե", "20 минут"), t("3 hours", "3 ժամ", "3 часа")], 2, t("Heat leaves the skin slowly, so a quick splash is not enough.", "Ջերմությունը մաշկից դանդաղ է դուրս գալիս, ուստի մի պահ ջրի տակ պահելը բավական չէ։", "Тепло уходит из кожи медленно, поэтому быстро сполоснуть мало.")),
    q(t("Why is butter bad for a burn?", "Ինչո՞ւ է կարագը վնասակար այրվածքի համար։", "Почему масло вредно при ожоге?"), [t("It keeps the heat in and brings germs", "Պահում է ջերմությունը և մանրէներ է բերում", "Оно удерживает тепло и заносит микробы"), t("It cools the skin too fast", "Չափազանց արագ է սառեցնում մաշկը", "Оно слишком быстро охлаждает кожу"), t("It smells bad", "Վատ հոտ ունի", "Оно плохо пахнет")], 0, t("The heat must get out, and a burn must stay clean.", "Ջերմությունը պետք է դուրս գա, իսկ այրվածքը պետք է մաքուր մնա։", "Тепло должно выйти, а ожог — остаться чистым.")),
    q(t("The sleeve has stuck to a burn. What do you do?", "Թևքը կպել է այրվածքին։ Ի՞նչ ես անում։", "Рукав прилип к ожогу. Что делать?"), [t("Tear it off quickly", "Արագ պոկում ես", "Быстро оторвать"), t("Rub it off with a brush", "Խոզանակով քերում ես", "Стереть щёткой"), t("Put oil on it so that it slides off", "Ձեթ ես քսում, որ սահի", "Намазать маслом, чтобы соскользнул"), t("Leave it, cool the burn and call for medical help", "Թողնում ես, սառեցնում այրվածքը և բժշկական օգնություն կանչում", "Оставить, охлаждать ожог и вызвать медицинскую помощь")], 3, t("Tearing it off would take skin with it.", "Պոկելիս մաշկն էլ կպոկվի։", "Вместе с тканью оторвётся и кожа.")),
    q(t("Which burn needs an ambulance even if it looks small?", "Ո՞ր այրվածքի դեպքում է շտապօգնություն պետք, նույնիսկ եթե այն փոքր է երևում։", "При каком ожоге нужна скорая, даже если он кажется маленьким?"), [t("A fingertip that touched a warm cup", "Տաք բաժակին դիպած մատի ծայրը", "Кончик пальца, коснувшийся тёплой кружки"), t("A burn from an electric socket", "Վարդակի հոսանքից ստացած այրվածքը", "Ожог от электрической розетки"), t("A slightly pink nose after a sunny day", "Արևոտ օրվանից հետո մի փոքր վարդագույն քիթը", "Слегка порозовевший нос после солнечного дня")], 1, t("Current passes through the body and may harm the heart, though little shows on the skin.", "Հոսանքն անցնում է մարմնի միջով և կարող է վնասել սիրտը, թեև մաշկի վրա քիչ բան է երևում։", "Ток проходит через тело и может повредить сердце, хотя на коже почти ничего не видно.")),
  ],
);

const nosebleeds = lesson(
  "nosebleeds",
  ["When the nose bleeds", "Երբ քթից արյուն է գալիս", "Когда идёт кровь из носа"],
  {
    en: ["Stop a nosebleed in the right position", "Explain why the head must not be tilted back", "Know when a nosebleed needs a doctor"],
    hy: ["Ճիշտ դիրքով կանգնեցնել քթի արյունահոսությունը", "Բացատրել, թե ինչու չի կարելի գլուխը հետ գցել", "Իմանալ, թե երբ է պետք բժիշկ"],
    ru: ["Останавливать кровь из носа в правильном положении", "Объяснять, почему нельзя запрокидывать голову", "Знать, когда с носовым кровотечением нужен врач"],
  },
  {
    en: `Inside the nose, close to the nostrils, there are many thin blood vessels. Dry air, a cold, a finger or a football is enough to break one. It looks frightening, but it usually stops within a quarter of an hour.

~~~sim
safety level=care
- Do not tilt the head back.
- After a strong blow to the head or face, call an adult and 112.
- Give the person a tissue and let them pinch their own nose: that way you do not touch blood.
~~~

## What to do

1. **Sit down** and lean the head slightly **forward**.
2. **Pinch the soft part** of the nose, just above the nostrils, with two fingers.
3. **Hold for 10–15 minutes** by the clock. Do not let go every minute to check: each time you break the plug that has formed.
4. **Breathe through the mouth** and spit out any blood that gets there.

~~~sim
mechanism nosebleed
~~~

## Why not backwards?

If you throw your head back, the blood does not stop. It simply runs down your throat, where nobody sees it. You swallow it, feel sick, or cough. Leaning forward lets you see how much blood there really is.

| Common advice | True or not? |
|---|---|
| "Head back!" | No: blood runs into the throat |
| "Push in cotton wool" | No: it pulls the plug out with it |
| "Lie down" | No: sitting up, there is less bleeding |
| "Pinch and lean forward" | Yes |

## Afterwards

For the next day do not blow your nose hard, do not pick it, do not run races and do not drink very hot tea. In winter, air the room and drink enough water.

**Get medical help** if the blood has not stopped after 15 minutes of pinching, if there is a lot of it, if the person is dizzy or pale, or if the bleeding began after a blow to the head. If nosebleeds come often, see a doctor.

~~~sim
sort
What helps with a nosebleed?
# Helps | Does harm
- Lean forward = 1
- Pinch the soft part = 1
- Breathe through the mouth = 1
- Tilt the head back = 2
- Stuff in cotton wool = 2
- Let go every minute to check = 2
> Forward, pinch, wait by the clock.
~~~

## Practice

1. Find the soft part of your own nose: it is just where the bone ends.
2. Pinch it for one minute by the clock and breathe through your mouth. Now imagine ten of those!
3. Teach the "forward, not back" rule to one person who believes in "head back".`,
    hy: `Քթի ներսում՝ քթանցքերին մոտ, շատ բարակ արյունատար անոթներ կան։ Չոր օդը, հարբուխը, մատը կամ գնդակը բավական են, որ դրանցից մեկը պատռվի։ Տեսքը վախեցնող է, բայց սովորաբար տասնհինգ րոպեի ընթացքում անցնում է։

~~~sim
safety level=care
- Գլուխը հետ մի՛ գցիր։
- Գլխին կամ դեմքին ուժեղ հարված ստանալուց հետո կանչի՛ր մեծահասակի և զանգի՛ր 112։
- Տուժածին անձեռոցիկ տո՛ւր, թող ինքը սեղմի քիթը․ այդպես արյանը չես դիպչի։
~~~

## Ինչ անել

1. **Նստի՛ր** և գլուխդ մի փոքր **առաջ թեքիր**։
2. Երկու մատով **սեղմի՛ր քթի փափուկ մասը**՝ քթանցքներից անմիջապես վերև։
3. **Պահի՛ր 10–15 րոպե**՝ ժամացույցին նայելով։ Ամեն րոպե բաց մի՛ թող, որ ստուգես․ ամեն անգամ պոկում ես առաջացած խցանը։
4. **Շնչի՛ր բերանով** և բերանդ լցված արյունը թքի՛ր։

~~~sim
mechanism nosebleed
~~~

## Ինչո՞ւ ոչ հետ

Եթե գլուխը հետ գցես, արյունը չի կանգնի։ Այն ուղղակի կհոսի կոկորդ, որտեղ ոչ ոք չի տեսնում։ Կուլ կտաս, սիրտդ կխառնի կամ կսկսես հազալ։ Իսկ առաջ թեքվելիս երևում է, թե իրականում որքան արյուն կա։

| Տարածված խորհուրդ | Ճի՞շտ է |
|---|---|
| «Գլուխդ հե՛տ» | Ոչ․ արյունը հոսում է կոկորդ |
| «Բամբակ խցկիր» | Ոչ․ հանելիս խցանն էլ է պոկվում |
| «Պառկիր» | Ոչ․ նստած ժամանակ արյունն ավելի քիչ է գալիս |
| «Սեղմիր և առաջ թեքվիր» | Այո |

## Հետո

Հաջորդ օրվա ընթացքում ուժեղ մի՛ խնչիր, քիթդ մի՛ քչփորիր, մի՛ վազիր և շատ տաք թեյ մի՛ խմիր։ Ձմռանը օդափոխի՛ր սենյակը և բավականաչափ ջուր խմի՛ր։

**Դիմի՛ր բժշկական օգնության**, եթե 15 րոպե սեղմելուց հետո արյունը չի կանգնել, եթե շատ է, եթե մարդու գլուխը պտտվում է կամ նա գունատ է, կամ եթե արյունը եկել է գլխին ստացած հարվածից հետո։ Եթե հաճախ է պատահում, գնա՛ բժշկի։

~~~sim
sort
Ի՞նչն է օգնում, երբ քթից արյուն է գալիս։
# Օգնում է | Վնասում է
- Թեքվել առաջ = 1
- Սեղմել փափուկ մասը = 1
- Շնչել բերանով = 1
- Գլուխը հետ գցել = 2
- Բամբակ խցկել = 2
- Ամեն րոպե բաց թողնել և ստուգել = 2
> Առաջ թեքվել, սեղմել, սպասել ժամացույցով։
~~~

## Առաջադրանքներ

1. Գտի՛ր քո քթի փափուկ մասը․ այն սկսվում է հենց ոսկրի վերջից։
2. Մեկ րոպե սեղմի՛ր այն՝ ժամացույցին նայելով, և շնչի՛ր բերանով։ Հիմա պատկերացրո՛ւ տասն այդպիսի րոպե։
3. «Առաջ, ոչ թե հետ» կանոնը սովորեցրո՛ւ մեկին, որը հավատում է «գլուխդ հետ» խորհրդին։`,
    ru: `Внутри носа, близко к ноздрям, много тонких сосудов. Сухой воздух, насморк, палец или мяч — и один из них лопается. Выглядит страшно, но обычно проходит за четверть часа.

~~~sim
safety level=care
- Не запрокидывай голову.
- После сильного удара по голове или лицу зови взрослого и звони 112.
- Дай человеку салфетку, и пусть он сам зажмёт нос: так ты не коснёшься крови.
~~~

## Что делать

1. **Сядь** и слегка наклони голову **вперёд**.
2. **Зажми мягкую часть** носа двумя пальцами, сразу над ноздрями.
3. **Держи 10–15 минут** по часам. Не отпускай каждую минуту, чтобы проверить: так ты каждый раз срываешь образовавшийся сгусток.
4. **Дыши ртом** и сплёвывай кровь, если она туда попала.

~~~sim
mechanism nosebleed
~~~

## Почему не назад?

Если запрокинуть голову, кровь не остановится. Она просто потечёт в горло, где её никто не видит. Ты её проглотишь, начнёт тошнить, или закашляешься. А когда наклоняешься вперёд, видно, сколько крови на самом деле.

| Частый совет | Верно ли это? |
|---|---|
| «Голову назад!» | Нет: кровь течёт в горло |
| «Засунь вату» | Нет: вместе с ней сорвётся сгусток |
| «Ложись» | Нет: сидя кровь идёт слабее |
| «Зажми и наклонись вперёд» | Да |

## Потом

Ещё сутки не сморкайся сильно, не ковыряй в носу, не бегай наперегонки и не пей очень горячий чай. Зимой проветривай комнату и пей достаточно воды.

**Нужна медицинская помощь**, если кровь не остановилась за 15 минут зажатия, если её много, если человек бледный или кружится голова, либо если кровь пошла после удара по голове. Если кровь из носа идёт часто, сходи к врачу.

~~~sim
sort
Что помогает при крови из носа?
# Помогает | Вредит
- Наклониться вперёд = 1
- Зажать мягкую часть = 1
- Дышать ртом = 1
- Запрокинуть голову = 2
- Засунуть вату = 2
- Отпускать каждую минуту для проверки = 2
> Вперёд, зажать, ждать по часам.
~~~

## Задания

1. Найди мягкую часть своего носа: она начинается там, где кончается кость.
2. Зажми её на минуту по часам и дыши ртом. А теперь представь десять таких минут!
3. Научи правилу «вперёд, а не назад» того, кто верит в «голову назад».`,
  },
  [
    q(t("How should a person with a nosebleed sit?", "Ինչպե՞ս պետք է նստի մարդը, երբ քթից արյուն է գալիս։", "Как должен сидеть человек, у которого идёт кровь из носа?"), [t("Head tilted back", "Գլուխը հետ գցած", "Запрокинув голову"), t("Leaning slightly forward", "Մի փոքր առաջ թեքված", "Слегка наклонившись вперёд"), t("Head between the knees", "Գլուխը ծնկների արանքում", "Опустив голову между колен")], 1, t("Leaning forward keeps the blood out of the throat.", "Առաջ թեքվելիս արյունը կոկորդ չի գնում։", "Так кровь не попадает в горло.")),
    q(t("Where do you pinch the nose to stop bleeding?", "Քթի ո՞ր մասն են սեղմում արյունը կանգնեցնելու համար։", "Где зажимают нос, чтобы остановить кровь?"), [t("The bone between the eyes", "Աչքերի միջև եղած ոսկրը", "Кость между глазами"), t("The very tip only", "Միայն ծայրը", "Только самый кончик"), t("The upper lip", "Վերին շրթունքը", "Верхнюю губу"), t("The soft part just above the nostrils", "Փափուկ մասը՝ քթանցքներից անմիջապես վերև", "Мягкую часть сразу над ноздрями")], 3, t("The vessels that usually bleed are there; bone cannot be squeezed.", "Սովորաբար արյունահոսող անոթներն այնտեղ են, իսկ ոսկրը սեղմել չի լինի։", "Там находятся сосуды, которые обычно кровят, а кость сжать нельзя.")),
    q(t("Lena lets go of her nose every minute to check. What happens?", "Լենան ամեն րոպե բաց է թողնում քիթը, որ ստուգի։ Ի՞նչ է լինում։", "Лена каждую минуту отпускает нос, чтобы проверить. Что происходит?"), [t("The new plug breaks and bleeding starts again", "Նոր առաջացած խցանը պոկվում է, և արյունը նորից գալիս է", "Новый сгусток срывается, и кровь идёт снова"), t("The bleeding stops sooner", "Արյունն ավելի շուտ է կանգնում", "Кровь останавливается быстрее"), t("Nothing changes", "Ոչինչ չի փոխվում", "Ничего не меняется")], 0, t("A clot needs time without being disturbed: 10–15 minutes in a row.", "Խցանին ժամանակ է պետք՝ 10–15 րոպե անընդմեջ։", "Сгустку нужно время без помех: 10–15 минут подряд.")),
    q(t("When does a nosebleed need medical help?", "Ե՞րբ է քթի արյունահոսության դեպքում բժշկական օգնություն պետք։", "Когда при крови из носа нужна медицинская помощь?"), [t("If one drop falls on the shirt", "Եթե մեկ կաթիլ ընկել է վերնաշապիկին", "Если капля упала на рубашку"), t("If it stops after 5 minutes", "Եթե 5 րոպեից կանգնում է", "Если прошло через 5 минут"), t("If it does not stop after 15 minutes of pinching", "Եթե 15 րոպե սեղմելուց հետո չի կանգնում", "Если не проходит за 15 минут зажатия")], 2, t("Long or heavy bleeding, or bleeding after a blow to the head, must be seen by a doctor.", "Երկար կամ ուժեղ, ինչպես նաև գլխի հարվածից հետո սկսված արյունահոսությունը պետք է տեսնի բժիշկը։", "Долгое, сильное или начавшееся после удара по голове кровотечение должен осмотреть врач.")),
  ],
);

const bumps = lesson(
  "bumps-and-sprains",
  ["Bumps, sprains and a knocked-out tooth", "Ուռուցք, ոլորում և ընկած ատամ", "Шишка, растяжение и выбитый зуб"],
  {
    en: ["Help with a twisted ankle", "Recognise danger signs after a blow to the head", "Save a knocked-out adult tooth"],
    hy: ["Օգնել, երբ ոտքը ոլորվել է", "Ճանաչել վտանգի նշանները գլխի հարվածից հետո", "Փրկել ընկած մշտական ատամը"],
    ru: ["Помогать при подвёрнутой ноге", "Узнавать опасные признаки после удара по голове", "Спасать выбитый постоянный зуб"],
  },
  {
    en: `Playgrounds and sports halls have three favourite injuries: a twisted ankle, a bump on the head and a tooth on the floor. Each has its own rule.

~~~sim
safety level=ask
- Stop the game: nobody "plays on" with an injury.
- After any blow to the head tell an adult, even if it no longer hurts.
- If the neck or back hurts after a fall, do not move the person. Call 112.
~~~

## A twisted ankle

- **Rest**: sit down, take the weight off the leg.
- **Cold**: a cold pack or frozen vegetables wrapped in a towel, up to 20 minutes, again after 2–3 hours. Never put ice on bare skin.
- **Raise** the leg on a pillow.
- For the first two days no massage and no hot baths: they increase swelling.

See a doctor if the person cannot take a few steps, if the pain grows or if the swelling is large. Call for urgent help if there was a **crack**, the leg is at an odd angle, or the foot is **numb, cold or blue**. Only an X-ray can tell a bad sprain from a broken bone.

## A bump on the head

Put something cold in a cloth on the bump and sit quietly. An adult should stay with the person for 24 hours and watch.

| Usually calms down at home | Call 112 |
|---|---|
| A bump, a little pain | Lost consciousness or cannot be woken |
| Wants to rest, answers normally | Seizure, weakness, unsteady walk |
| | Strange speech, vision or behaviour |
| | Clear fluid or blood from the ear or nose |

If the person **vomits** or feels dizzy, take them to hospital at once or call 112. No sport until a doctor or the parents allow it.

## A knocked-out tooth

An **adult** tooth can be saved, but the clock is ticking. Hold it by the white part, never by the root. If it is dirty, rinse it gently in milk. If possible, put it back in its place; if not, carry it **in milk** and go to a dentist **at once**. A **baby** tooth is not put back.

~~~sim
sort
Doctor urgently or rest at home?
# Urgent help | Rest and watch
- Hit his head and now speaks strangely = 1
- The leg is at an odd angle = 1
- An adult tooth has been knocked out = 1
- A small bump, feels fine = 2
- The ankle aches a little but she walks = 2
- A bruise on the arm = 2
> Behaviour, shape and feeling: if one of them is wrong, hurry.
~~~

## Practice

1. Make a cold pack: wrap frozen vegetables in a thin towel. Hold it for a minute.
2. Say in one sentence how to carry a knocked-out tooth.
3. Find out who gives first aid at your sports club.`,
    hy: `Խաղահրապարակներն ու մարզադահլիճներն ունեն երեք «սիրելի» վնասվածք՝ ոլորված ոտք, գլխի ուռուցք և հատակին ընկած ատամ։ Ամեն մեկն իր կանոնն ունի։

~~~sim
safety level=ask
- Դադարեցրո՛ւ խաղը․ վնասվածքով ոչ ոք չի շարունակում խաղալ։
- Գլխի ցանկացած հարվածից հետո ասա՛ մեծահասակին, նույնիսկ եթե այլևս չի ցավում։
- Եթե ընկնելուց հետո պարանոցը կամ մեջքն է ցավում, մարդուն մի՛ շարժիր։ Զանգի՛ր 112։
~~~

## Ոլորված ոտք

- **Հանգիստ․** նստեցրո՛ւ, թող ոտքի վրա չկանգնի։
- **Սառը․** սրբիչով փաթաթված սառը պարկ կամ սառեցված բանջարեղեն՝ մինչև 20 րոպե, 2–3 ժամից՝ նորից։ Սառույցը մերկ մաշկին մի՛ դիր։
- **Բարձրացրո՛ւ** ոտքը բարձի վրա։
- Առաջին երկու օրը ո՛չ մերսում, ո՛չ տաք լոգանք․ դրանցից այտուցը մեծանում է։

Գնացե՛ք բժշկի, եթե մարդը չի կարողանում մի քանի քայլ անել, ցավն ուժեղանում է կամ այտուցը մեծ է։ Շտապ օգնություն է պետք, եթե **ճրթոց** է լսվել, ոտքն անսովոր անկյան տակ է կամ ոտնաթաթը **թմրած է, սառը կամ կապտած**։ Ուժեղ ոլորումը կոտրվածքից կարող է տարբերել միայն ռենտգենը։

## Գլխի ուռուցք

Ուռուցքին կտորի մեջ փաթաթված սառը բան դի՛ր և հանգիստ նստեցրո՛ւ։ Մեծահասակը պետք է 24 ժամ մնա մարդու կողքին և հետևի նրան։

| Սովորաբար անցնում է տանը | Զանգի՛ր 112 |
|---|---|
| Ուռուցք, թեթև ցավ | Գիտակցությունը կորցրել է կամ չի արթնանում |
| Ուզում է հանգստանալ, նորմալ է պատասխանում | Ցնցումներ, թուլություն, անկայուն քայլվածք |
| | Տարօրինակ խոսք, տեսողություն կամ վարք |
| | Ականջից կամ քթից թափանցիկ հեղուկ կամ արյուն |

Եթե մարդը **փսխում է** կամ գլուխը պտտվում է, անմիջապես տարե՛ք հիվանդանոց կամ զանգե՛ք 112։ Սպորտով չի կարելի զբաղվել, մինչև բժիշկը կամ ծնողները թույլ չտան։

## Ընկած ատամ

**Մշտական** ատամը կարելի է փրկել, բայց ժամանակը քիչ է։ Բռնի՛ր սպիտակ մասից, երբեք՝ արմատից։ Եթե կեղտոտ է, զգուշորեն ողողի՛ր կաթով։ Եթե հնարավոր է, դի՛ր իր տեղը, իսկ եթե ոչ՝ տա՛ր **կաթի մեջ** և **անմիջապես** գնա ատամնաբույժի։ **Կաթնատամը** հետ չեն դնում։

~~~sim
sort
Շտա՞պ օգնություն, թե՞ հանգիստ տանը։
# Շտապ օգնություն | Հանգիստ և հսկողություն
- Գլուխը խփել է և հիմա տարօրինակ է խոսում = 1
- Ոտքն անսովոր անկյան տակ է = 1
- Մշտական ատամն ընկել է = 1
- Փոքր ուռուցք, իրեն լավ է զգում = 2
- Կոճը մի քիչ ցավում է, բայց քայլում է = 2
- Կապտուկ թևին = 2
> Վարքը, ձևը, զգացողությունը․ եթե դրանցից մեկն այն չէ, շտապի՛ր։
~~~

## Առաջադրանքներ

1. Սառը պարկ պատրաստի՛ր․ սառեցված բանջարեղենը փաթաթի՛ր բարակ սրբիչով։ Մեկ րոպե պահի՛ր։
2. Մեկ նախադասությամբ ասա՛, թե ինչպես պետք է տանել ընկած ատամը։
3. Իմացի՛ր, թե ձեր մարզախմբում ով է առաջին օգնություն ցույց տալիս։`,
    ru: `У площадок и спортзалов три «любимые» травмы: подвёрнутая нога, шишка на голове и зуб на полу. У каждой своё правило.

~~~sim
safety level=ask
- Останови игру: с травмой никто не «доигрывает».
- После любого удара по голове скажи взрослому, даже если уже не болит.
- Если после падения болит шея или спина, не двигай человека. Звони 112.
~~~

## Подвёрнутая нога

- **Покой**: посади, пусть не наступает на ногу.
- **Холод**: холодный пакет или замороженные овощи в полотенце, до 20 минут, снова через 2–3 часа. Не клади лёд на голую кожу.
- **Подними** ногу на подушку.
- Первые два дня никакого массажа и горячей ванны: от них отёк растёт.

К врачу — если человек не может сделать несколько шагов, боль усиливается или отёк большой. Срочная помощь нужна, если был слышен **хруст**, нога под странным углом или стопа **онемела, холодная или посинела**. Отличить сильное растяжение от перелома может только рентген.

## Шишка на голове

Приложи к шишке холодное через ткань и посади человека спокойно. Взрослый должен быть рядом 24 часа и наблюдать.

| Обычно проходит дома | Звони 112 |
|---|---|
| Шишка, немного болит | Терял сознание или его не разбудить |
| Хочет отдохнуть, отвечает как обычно | Судороги, слабость, шаткая походка |
| | Странная речь, зрение или поведение |
| | Прозрачная жидкость или кровь из уха или носа |

Если человека **рвёт** или у него кружится голова, сразу везите его в больницу или звоните 112. Никакого спорта, пока не разрешат врач или родители.

## Выбитый зуб

**Постоянный** зуб можно спасти, но время идёт. Держи его за белую часть, не за корень. Если он грязный, осторожно ополосни молоком. Если получается, вставь на место; если нет — вези **в молоке** и **сразу** к стоматологу. **Молочный** зуб на место не ставят.

~~~sim
sort
Срочно за помощью или отдых дома?
# Срочная помощь | Покой и наблюдение
- Ударился головой и теперь странно говорит = 1
- Нога под странным углом = 1
- Выбит постоянный зуб = 1
- Маленькая шишка, чувствует себя хорошо = 2
- Щиколотка чуть ноет, но она ходит = 2
- Синяк на руке = 2
> Поведение, форма, чувствительность: если что-то не так — спеши.
~~~

## Задания

1. Сделай холодный компресс: заверни замороженные овощи в тонкое полотенце. Подержи минуту.
2. Скажи одним предложением, как везти выбитый зуб.
3. Узнай, кто оказывает первую помощь в твоей секции.`,
  },
  [
    q(t("How do you put cold on a twisted ankle?", "Ինչպե՞ս են սառը դնում ոլորված կոճին։", "Как прикладывать холод к подвёрнутой щиколотке?"), [t("Wrapped in a cloth, up to 20 minutes", "Կտորով փաթաթված, մինչև 20 րոպե", "Через ткань, до 20 минут"), t("Ice on bare skin for an hour", "Սառույցը մերկ մաշկին՝ մեկ ժամ", "Лёд на голую кожу на час"), t("First a hot bath, then ice", "Սկզբում տաք լոգանք, հետո սառույց", "Сначала горячая ванна, потом лёд")], 0, t("The cloth protects the skin, and heat in the first days increases swelling.", "Կտորը պաշտպանում է մաշկը, իսկ տաքն առաջին օրերին մեծացնում է այտուցը։", "Ткань защищает кожу, а тепло в первые дни усиливает отёк.")),
    q(t("Aram hit his head an hour ago. Which sign means 'call 112'?", "Արամը մեկ ժամ առաջ գլուխը խփել է։ Ո՞ր նշանի դեպքում պետք է զանգել 112։", "Час назад Арам ударился головой. Какой признак означает «звони 112»?"), [t("He has a small bump", "Փոքր ուռուցք ունի", "У него маленькая шишка"), t("He wants to sit quietly", "Ուզում է հանգիստ նստել", "Он хочет спокойно посидеть"), t("He speaks strangely and staggers", "Տարօրինակ է խոսում և օրորվում է", "Он странно говорит и шатается")], 2, t("A change in speech, balance or behaviour can mean that the brain is injured.", "Խոսքի, հավասարակշռության կամ վարքի փոփոխությունը կարող է նշանակել, որ ուղեղը վնասված է։", "Изменение речи, равновесия или поведения может говорить о травме мозга.")),
    q(t("In what should you carry a knocked-out adult tooth to the dentist?", "Ինչի՞ մեջ պետք է ընկած մշտական ատամը տանել ատամնաբույժի։", "В чём везти выбитый постоянный зуб к стоматологу?"), [t("In a dry napkin", "Չոր անձեռոցիկի մեջ", "В сухой салфетке"), t("In milk", "Կաթի մեջ", "В молоке"), t("In alcohol", "Սպիրտի մեջ", "В спирте"), t("In a hot water bottle", "Տաք ջրով ջերմակի մեջ", "В грелке с горячей водой")], 1, t("Milk keeps the living cells on the root from drying out.", "Կաթը թույլ չի տալիս, որ արմատի կենդանի բջիջները չորանան։", "Молоко не даёт высохнуть живым клеткам на корне.")),
    q(t("After a fall from a tree a girl says her neck hurts. What do you do?", "Ծառից ընկնելուց հետո աղջիկն ասում է, որ պարանոցը ցավում է։ Ի՞նչ ես անում։", "Девочка упала с дерева и говорит, что болит шея. Что делать?"), [t("Help her stand up and walk", "Օգնում ես վեր կենալ և քայլել", "Помочь ей встать и пройтись"), t("Turn her head to check", "Շրջում ես գլուխը, որ ստուգես", "Повернуть ей голову и проверить"), t("Rub her neck", "Շփում ես պարանոցը", "Растереть ей шею"), t("Ask her to lie still and call 112", "Խնդրում ես անշարժ պառկել և զանգում 112", "Попросить лежать неподвижно и позвонить 112")], 3, t("With a possible neck injury, movement can make things worse.", "Պարանոցի հնարավոր վնասվածքի դեպքում շարժումը կարող է վատացնել վիճակը։", "При возможной травме шеи движение может навредить.")),
  ],
);

const recovery = lesson(
  "recovery-position",
  ["The recovery position", "Կայուն կողքի դիրք", "Устойчивое боковое положение"],
  {
    en: ["Check whether a person responds and breathes", "Turn a breathing, unresponsive person on their side", "Know when this position must not be used"],
    hy: ["Ստուգել՝ մարդն արձագանքո՞ւմ է և շնչո՞ւմ է", "Չարձագանքող, բայց շնչող մարդուն շրջել կողքի", "Իմանալ, թե երբ չի կարելի այս դիրքը կիրառել"],
    ru: ["Проверять, откликается ли человек и дышит ли он", "Поворачивать на бок человека, который не откликается, но дышит", "Знать, когда это положение применять нельзя"],
  },
  {
    en: `When a person is unconscious, all muscles relax, the tongue too. Lying on the back, they can choke on their own tongue or on vomit. Lying on the side, the way for air stays open.

~~~sim
safety level=ask
- Call for an adult and 112 first. Put the phone on speaker.
- Practise only on a healthy friend, on a soft mat, slowly.
- If the person is not breathing normally, the side position is wrong: chest compressions are needed.
~~~

## Two questions

1. **Does the person respond?** Tap the shoulder and ask loudly: "Are you all right?" No answer: call for help.
2. **Is the person breathing normally?** Tilt the head back a little, lift the chin. Look at the chest, listen and feel for up to 10 seconds.

| Responds? | Breathes normally? | What to do |
|---|---|---|
| Yes | Yes | Talk, find out what happened, stay close |
| No | Yes | 112 and the recovery position |
| No | No, or only rare gasps | 112 and chest compressions; bring an AED |

Rare, noisy gasps are **not** breathing. If in doubt, tell the dispatcher exactly what you see.

## Turning on the side

Kneel beside the person.

1. Place the arm nearest to you out to the side, bent at the elbow, palm up.
2. Take the other hand and hold its back against the cheek nearest to you.
3. With your free hand pull up the far knee so that the foot is on the ground.
4. Pull the knee towards you: the person rolls onto their side.
5. Bend the top leg at a right angle, tilt the head back a little and open the mouth downwards.

Then **check the breathing all the time** until help arrives. If it stops, turn the person on their back and begin compressions as the dispatcher says.

After a bad fall or a road accident the back may be injured. Then leave the person as they are if they breathe freely, and do what the dispatcher tells you.

~~~sim
sort
Which action is right?
# Recovery position | Another action
- Does not answer, breathes evenly = 1
- Fainted, does not wake, breathes = 1
- After a seizure, asleep, breathes = 1
- Does not breathe = 2
- Only gasps from time to time = 2
- Awake, talking, holding his arm = 2
> On the side goes only a person who does not respond but breathes normally.
~~~

## Practice

1. With an adult watching, turn a friend on the side using the five steps. Then swap.
2. Say the steps aloud without looking at the text.
3. Lie on your side in this position yourself. Feel why the hand is under the cheek.`,
    hy: `Երբ մարդն անգիտակից է, բոլոր մկանները թուլանում են, լեզուն՝ նույնպես։ Մեջքի վրա պառկած՝ նա կարող է խեղդվել սեփական լեզվից կամ փսխումից։ Կողքի պառկած՝ օդի ճանապարհը բաց է մնում։

~~~sim
safety level=ask
- Նախ մեծահասակ կանչի՛ր և զանգի՛ր 112։ Միացրո՛ւ բարձրախոսը։
- Վարժվի՛ր միայն առողջ ընկերոջդ հետ, փափուկ գորգի վրա, դանդաղ։
- Եթե մարդը նորմալ չի շնչում, կողքի դիրքը սխալ է․ պետք է սեղմել կրծքավանդակը։
~~~

## Երկու հարց

1. **Մարդն արձագանքո՞ւմ է։** Թփթփացրո՛ւ ուսին և բարձր հարցրո՛ւ․ «Ձեզ լա՞վ եք զգում»։ Պատասխան չկա՞․ օգնությո՛ւն կանչիր։
2. **Նորմա՞լ է շնչում։** Գլուխը մի փոքր հետ թեքի՛ր, կզակը բարձրացրո՛ւ։ Նայի՛ր կրծքավանդակին, լսի՛ր և զգա՛ շունչը՝ մինչև 10 վայրկյան։

| Արձագանքո՞ւմ է | Նորմա՞լ է շնչում | Ինչ անել |
|---|---|---|
| Այո | Այո | Խոսի՛ր, իմացի՛ր՝ ինչ է եղել, մնա՛ կողքին |
| Ոչ | Այո | 112 և կայուն կողքի դիրք |
| Ոչ | Ոչ, կամ միայն հազվադեպ հևոց է | 112 և կրծքավանդակի սեղմումներ, դեֆիբրիլյատոր |

Հազվադեպ, աղմկոտ հևոցը շնչառություն **չէ**։ Եթե կասկածում ես, դիսպետչերին ճշգրիտ ասա՛, թե ինչ ես տեսնում։

## Շրջում ենք կողքի

Ծնկի՛ր մարդու կողքին։

1. Քեզ մոտ գտնվող թևը տա՛ր կողք, արմունկը ծալի՛ր, ափը՝ վերև։
2. Վերցրո՛ւ մյուս ձեռքը և դրա հակառակ կողմը պահի՛ր քեզ մոտ գտնվող այտին։
3. Ազատ ձեռքովդ բարձրացրո՛ւ հեռու գտնվող ծունկը, որ ոտնաթաթը գետնին լինի։
4. Ծունկը քաշի՛ր դեպի քեզ․ մարդը կշրջվի կողքի։
5. Վերևի ոտքը ծալի՛ր ուղիղ անկյան տակ, գլուխը մի փոքր հետ թեքի՛ր, բերանն ուղղի՛ր դեպի ներքև։

Հետո, մինչև օգնության գալը, **անընդհատ ստուգի՛ր շնչառությունը**։ Եթե այն դադարի, մարդուն շրջի՛ր մեջքի վրա և սկսի՛ր սեղմումները՝ դիսպետչերի ասածով։

Բարձրությունից ընկնելուց կամ վթարից հետո կարող է մեջքը վնասված լինել։ Այդ դեպքում, եթե մարդն ազատ է շնչում, թո՛ղ նրան այնպես, ինչպես կա, և արա՛ այն, ինչ ասում է դիսպետչերը։

~~~sim
sort
Ո՞ր գործողությունն է ճիշտ։
# Կողքի դիրք | Ուրիշ գործողություն
- Չի պատասխանում, հավասար շնչում է = 1
- Ուշագնաց է եղել, չի արթնանում, շնչում է = 1
- Ցնցումներից հետո քնած է, շնչում է = 1
- Չի շնչում = 2
- Միայն երբեմն հևում է = 2
- Գիտակից է, խոսում է, բռնել է թևը = 2
> Կողքի են շրջում միայն այն մարդուն, որը չի արձագանքում, բայց նորմալ է շնչում։
~~~

## Առաջադրանքներ

1. Մեծահասակի հսկողությամբ հինգ քայլով ընկերոջդ շրջի՛ր կողքի։ Հետո փոխվե՛ք։
2. Քայլերը բարձրաձայն ասա՛՝ առանց տեքստին նայելու։
3. Ինքդ պառկի՛ր այդ դիրքով։ Զգա՛, թե ինչու է ձեռքն այտի տակ։`,
    ru: `Когда человек без сознания, все мышцы расслабляются, и язык тоже. На спине он может задохнуться из-за собственного языка или рвоты. На боку путь для воздуха остаётся открытым.

~~~sim
safety level=ask
- Сначала позови взрослого и позвони 112. Включи громкую связь.
- Тренируйся только на здоровом друге, на мягком коврике, не спеша.
- Если человек не дышит нормально, поворачивать на бок неправильно: нужны нажатия на грудную клетку.
~~~

## Два вопроса

1. **Откликается ли человек?** Похлопай по плечу и громко спроси: «С вами всё в порядке?» Нет ответа — зови на помощь.
2. **Дышит ли он нормально?** Слегка запрокинь голову, подними подбородок. Смотри на грудь, слушай и ощущай дыхание до 10 секунд.

| Откликается? | Дышит нормально? | Что делать |
|---|---|---|
| Да | Да | Говори с ним, узнай, что случилось, будь рядом |
| Нет | Да | 112 и устойчивое боковое положение |
| Нет | Нет или только редкие судорожные вдохи | 112 и нажатия на грудную клетку, дефибриллятор |

Редкие шумные вдохи — это **не** дыхание. Если сомневаешься, точно опиши диспетчеру, что видишь.

## Поворот на бок

Встань на колени рядом с человеком.

1. Ближнюю к тебе руку отведи в сторону, согни в локте, ладонью вверх.
2. Возьми другую руку и прижми её тыльной стороной к ближней к тебе щеке.
3. Свободной рукой подними дальнее колено так, чтобы стопа стояла на земле.
4. Потяни колено на себя: человек перекатится на бок.
5. Верхнюю ногу согни под прямым углом, голову чуть запрокинь, рот направь вниз.

Потом **всё время проверяй дыхание**, пока не приедет помощь. Если оно пропало, поверни человека на спину и начинай нажатия, как скажет диспетчер.

После падения с высоты или аварии может быть повреждена спина. Тогда, если человек свободно дышит, оставь его как есть и делай то, что говорит диспетчер.

~~~sim
sort
Какое действие верное?
# На бок | Другое действие
- Не отвечает, дышит ровно = 1
- Упал в обморок, не приходит в себя, дышит = 1
- Спит после судорог, дышит = 1
- Не дышит = 2
- Лишь изредка хватает воздух = 2
- В сознании, говорит, держится за руку = 2
> На бок поворачивают только того, кто не откликается, но дышит нормально.
~~~

## Задания

1. Под присмотром взрослого поверни друга на бок в пять шагов. Потом поменяйтесь.
2. Назови шаги вслух, не глядя в текст.
3. Ляг в это положение сам. Почувствуй, зачем рука под щекой.`,
  },
  [
    q(t("Who is placed in the recovery position?", "Ո՞ւմ են դնում կայուն կողքի դիրքով։", "Кого укладывают в устойчивое боковое положение?"), [t("Someone who is awake and has a broken arm", "Գիտակից մարդու, որի թևը կոտրված է", "Того, кто в сознании и сломал руку"), t("Someone who does not breathe", "Մարդու, որը չի շնչում", "Того, кто не дышит"), t("Someone who does not respond but breathes normally", "Մարդու, որը չի արձագանքում, բայց նորմալ շնչում է", "Того, кто не откликается, но дышит нормально"), t("Anyone who feels cold", "Ցանկացած մրսող մարդու", "Любого, кто замёрз")], 2, t("The position keeps the airway open for someone who breathes but cannot protect it.", "Այս դիրքը բաց է պահում շնչուղին, երբ մարդը շնչում է, բայց չի կարող ինքն այն պաշտպանել։", "Положение сохраняет дыхательные пути открытыми, когда человек дышит, но сам их не защищает.")),
    q(t("Why is lying on the back dangerous for an unconscious person?", "Ինչո՞ւ է անգիտակից մարդու համար վտանգավոր մեջքի վրա պառկելը։", "Почему человеку без сознания опасно лежать на спине?"), [t("The tongue or vomit can block the airway", "Լեզուն կամ փսխումը կարող է փակել շնչուղին", "Язык или рвота могут перекрыть дыхательные пути"), t("The back gets tired", "Մեջքը հոգնում է", "Устаёт спина"), t("The person may roll away", "Մարդը կարող է գլորվել", "Человек может укатиться")], 0, t("Relaxed muscles no longer hold the tongue in place.", "Թուլացած մկաններն այլևս տեղում չեն պահում լեզուն։", "Расслабленные мышцы больше не удерживают язык.")),
    q(t("A man does not respond and only gasps from time to time. What does this mean?", "Տղամարդը չի արձագանքում և միայն երբեմն է հևում։ Ի՞նչ է դա նշանակում։", "Мужчина не откликается и лишь изредка хватает воздух. Что это значит?"), [t("He is asleep", "Նա քնած է", "Он спит"), t("He is not breathing normally: 112 and chest compressions", "Նորմալ չի շնչում․ 112 և կրծքավանդակի սեղմումներ", "Он не дышит нормально: 112 и нажатия на грудную клетку"), t("He is breathing well, turn him on his side", "Լավ է շնչում, պետք է շրջել կողքի", "Он хорошо дышит, надо повернуть на бок")], 1, t("Rare gasps are a sign that the heart may have stopped.", "Հազվադեպ հևոցը նշան է, որ սիրտը կարող է կանգ առած լինել։", "Редкие вдохи — признак того, что сердце могло остановиться.")),
    order(t("Put the steps of turning a person on the side in order.", "Դասավորի՛ր մարդուն կողքի շրջելու քայլերը։", "Расставь по порядку шаги поворота на бок."), [t("Put the near arm out to the side", "Մոտ թևը տանել կողք", "Отвести ближнюю руку в сторону"), t("Hold the far hand against the cheek", "Հեռու ձեռքը պահել այտին", "Прижать дальнюю руку к щеке"), t("Lift the far knee", "Բարձրացնել հեռու ծունկը", "Поднять дальнее колено"), t("Pull the knee towards you", "Ծունկը քաշել դեպի քեզ", "Потянуть колено на себя"), t("Tilt the head and check breathing", "Թեքել գլուխը և ստուգել շնչառությունը", "Запрокинуть голову и проверить дыхание")], t("The knee works as a lever, so even a child can turn an adult.", "Ծունկը լծակի դեր է կատարում, ուստի նույնիսկ երեխան կարող է շրջել մեծահասակին։", "Колено работает как рычаг, поэтому и ребёнок может повернуть взрослого.")),
  ],
);

const stayWith = lesson(
  "stay-with-the-person",
  ["Stay, calm, help to breathe", "Մնա՛ կողքին, հանգստացրո՛ւ", "Будь рядом и успокой"],
  {
    en: ["Calm an injured person with words and actions", "Help with an asthma attack or a severe allergy", "Meet the ambulance and pass on what you know"],
    hy: ["Խոսքով և գործով հանգստացնել տուժածին", "Օգնել ասթմայի նոպայի կամ ծանր ալերգիայի դեպքում", "Դիմավորել շտապօգնությանը և փոխանցել իմացածդ"],
    ru: ["Успокаивать пострадавшего словами и делом", "Помогать при приступе астмы или сильной аллергии", "Встречать скорую и передавать то, что знаешь"],
  },
  {
    en: `The ambulance is on its way. It may take ten minutes, and they seem endless. Now you have the quietest and one of the most important jobs: to be there.

~~~sim
safety level=ask
- Give no food, drink or medicine unless the dispatcher or a doctor says so.
- A person's own inhaler or allergy pen is for that person only.
- If you feel ill yourself, sit down and say so.
~~~

## Words that help

Sit down so your eyes are level. Speak slowly. Say your name, what is happening and what comes next.

| Better | Not like this |
|---|---|
| "I'm Ani. I'm staying with you." | "Oh, how awful!" |
| "Help is on its way." | "Nothing happened, don't cry" |
| "Does it hurt here?" | "Why did you climb up there?" |
| "I don't know, but the doctor will tell us." | "You will be fine in a minute" (a promise) |

Cover the person with a jacket, put something under them if the ground is cold, and ask curious people to step back. **No filming.**

## When it is hard to breathe: asthma

The person wheezes, coughs, cannot finish a sentence. Help them **sit upright**, find **their own inhaler** and let them use it as their doctor taught. Call 112 if there is no inhaler, if it does not help, if the lips turn blue or if they are too breathless to speak.

## Severe allergy

A few minutes after food, a sting or a medicine: a swollen face or tongue, a rash, a hoarse voice, difficult breathing, weakness. This is an emergency. **Call 112 at once.** Let the person lie down, or sit if breathing is hard. If they have an **adrenaline pen**, it is used straight away, by the person or by an adult who knows how: into the outer side of the thigh. If it is no better after 5 minutes, a second pen is used.

## Meet the ambulance

Send someone to the street or the gate. Tell the crew: what happened, when, what has changed, what you did, which allergies or illnesses you know about.

~~~sim
sort
What do you say to an injured friend?
# Helps | Does not help
- "I'm here, I won't leave" = 1
- "The ambulance is coming" = 1
- "Show me where it hurts" = 1
- "It's your own fault" = 2
- "Look how much blood there is!" = 2
- "Stop crying" = 2
> A calm voice is first aid too.
~~~

## Practice

1. Role-play: one is hurt, the other sits by and talks for two minutes without scaring or blaming.
2. Ask your friends about allergies and asthma. Where do they keep their medicine?
3. Think who would open the gate or the entrance door to the ambulance at your home.`,
    hy: `Շտապօգնությունը ճանապարհին է։ Գուցե տասը րոպե տևի, և այդ րոպեներն անվերջ են թվում։ Հիմա քո գործը ամենաանաղմուկն է և ամենակարևորներից մեկը՝ կողքին լինել։

~~~sim
safety level=ask
- Մի՛ տուր ուտելիք, խմիչք կամ դեղ, եթե դիսպետչերը կամ բժիշկը չի ասել։
- Մարդու ինհալատորը կամ ալերգիայի գրիչ-ներարկիչը միայն իր համար է։
- Եթե ինքդ վատ ես զգում, նստի՛ր և ասա՛ այդ մասին։
~~~

## Խոսքեր, որոնք օգնում են

Նստի՛ր այնպես, որ աչքերդ նույն բարձրության վրա լինեն։ Խոսի՛ր դանդաղ։ Ասա՛ անունդ, ինչ է կատարվում և ինչ է լինելու հետո։

| Ավելի լավ է | Ոչ այսպես |
|---|---|
| «Ես Անին եմ։ Քեզ հետ եմ մնալու»։ | «Վա՜յ, ի՜նչ սարսափելի է» |
| «Օգնությունը ճանապարհին է»։ | «Ոչինչ չի եղել, մի՛ լացիր» |
| «Այստե՞ղ է ցավում»։ | «Ինչո՞ւ էիր այնտեղ բարձրացել» |
| «Չգիտեմ, բայց բժիշկը կասի»։ | «Մի րոպեից կանցնի» (խոստում) |

Մարդուն ծածկի՛ր բաճկոնով, սառը գետնի դեպքում տակը բան գցի՛ր, հետաքրքրասերներին խնդրի՛ր հեռանալ։ **Մի՛ նկարահանիր։**

## Երբ դժվար է շնչել․ ասթմա

Մարդը սուլոցով է շնչում, հազում է, նախադասությունը չի կարողանում ավարտել։ Օգնի՛ր **ուղիղ նստել**, գտի՛ր **իր ինհալատորը**, և թող օգտագործի այնպես, ինչպես սովորեցրել է բժիշկը։ Զանգի՛ր 112, եթե ինհալատոր չկա, եթե այն չի օգնում, եթե շրթունքները կապտում են կամ մարդը շնչահեղձ է լինում և չի կարողանում խոսել։

## Ծանր ալերգիա

Ուտելուց, խայթոցից կամ դեղից մի քանի րոպե հետո՝ այտուցված դեմք կամ լեզու, ցան, խռպոտ ձայն, դժվար շնչառություն, թուլություն։ Սա արտակարգ դեպք է։ **Անմիջապես զանգի՛ր 112։** Մարդը թող պառկի, իսկ եթե դժվար է շնչում՝ նստի։ Եթե **ադրենալինի գրիչ-ներարկիչ** ունի, այն օգտագործում են անմիջապես՝ ինքը կամ այն մեծահասակը, որը գիտի ինչպես․ ազդրի արտաքին կողմում։ Եթե 5 րոպեից չի լավանում, օգտագործում են երկրորդը։

## Դիմավորի՛ր շտապօգնությանը

Մեկին ուղարկի՛ր փողոց կամ դարպասի մոտ։ Բրիգադին ասա՛՝ ինչ է եղել, երբ, ինչ է փոխվել, ինչ ես արել, ինչ ալերգիաների կամ հիվանդությունների մասին գիտես։

~~~sim
sort
Ի՞նչ ես ասում վնասվածք ստացած ընկերոջդ։
# Օգնում է | Չի օգնում
- «Ես այստեղ եմ, չեմ գնա» = 1
- «Շտապօգնությունը գալիս է» = 1
- «Ցույց տուր՝ որտեղ է ցավում» = 1
- «Ինքդ ես մեղավոր» = 2
- «Տե՛ս ինչքան արյուն կա» = 2
- «Վերջացրու լացելը» = 2
> Հանգիստ ձայնը նույնպես առաջին օգնություն է։
~~~

## Առաջադրանքներ

1. Դերախաղ․ մեկը վնասվածք ունի, մյուսը նստում է կողքին և երկու րոպե խոսում՝ առանց վախեցնելու կամ մեղադրելու։
2. Հարցրո՛ւ ընկերներիդ ալերգիայի և ասթմայի մասին։ Որտե՞ղ են պահում իրենց դեղը։
3. Մտածի՛ր՝ ձեր տանը ով կբացի դարպասը կամ մուտքի դուռը շտապօգնության համար։`,
    ru: `Скорая уже едет. Может быть, десять минут, но они кажутся бесконечными. Сейчас у тебя самое тихое и одно из самых важных дел: быть рядом.

~~~sim
safety level=ask
- Не давай еды, питья и лекарств, если этого не сказал диспетчер или врач.
- Ингалятор или шприц-ручка от аллергии — только для их владельца.
- Если тебе самому стало плохо, сядь и скажи об этом.
~~~

## Слова, которые помогают

Сядь так, чтобы глаза были на одном уровне. Говори медленно. Назови своё имя, скажи, что происходит и что будет дальше.

| Лучше так | Не так |
|---|---|
| «Я Ани. Я останусь с тобой». | «Ой, какой ужас!» |
| «Помощь уже едет». | «Ничего не случилось, не плачь» |
| «Здесь болит?» | «Зачем ты туда полез?» |
| «Не знаю, но врач скажет». | «Через минуту всё пройдёт» (обещание) |

Укрой человека курткой, подложи что-нибудь, если земля холодная, попроси любопытных отойти. **Не снимай на видео.**

## Когда трудно дышать: астма

Человек дышит со свистом, кашляет, не может договорить фразу. Помоги ему **сесть прямо**, найди **его собственный ингалятор**, и пусть он пользуется им так, как научил врач. Звони 112, если ингалятора нет, если он не помогает, если губы синеют или человек задыхается и не может говорить.

## Сильная аллергия

Через несколько минут после еды, укуса насекомого или лекарства: отекло лицо или язык, сыпь, хриплый голос, трудно дышать, слабость. Это неотложный случай. **Сразу звони 112.** Пусть человек ляжет, а если трудно дышать — сядет. Если у него есть **шприц-ручка с адреналином**, её применяют немедленно, сам человек или взрослый, который умеет: в наружную сторону бедра. Если через 5 минут не лучше, используют вторую.

## Встреть скорую

Отправь кого-нибудь на улицу или к воротам. Расскажи бригаде: что случилось, когда, что изменилось, что ты сделал, о каких аллергиях или болезнях знаешь.

~~~sim
sort
Что сказать другу, который получил травму?
# Помогает | Не помогает
- «Я здесь, я не уйду» = 1
- «Скорая едет» = 1
- «Покажи, где болит» = 1
- «Сам виноват» = 2
- «Смотри, сколько крови!» = 2
- «Хватит плакать» = 2
> Спокойный голос — тоже первая помощь.
~~~

## Задания

1. Ролевая игра: один получил травму, другой сидит рядом и две минуты говорит с ним, не пугая и не обвиняя.
2. Спроси друзей об аллергии и астме. Где они держат своё лекарство?
3. Подумай, кто у вас дома откроет скорой ворота или дверь подъезда.`,
  },
  [
    q(t("Which sentence helps a frightened, injured person most?", "Ո՞ր նախադասությունն է ամենաշատն օգնում վախեցած տուժածին։", "Какая фраза больше всего поможет испуганному пострадавшему?"), [t("\"You should have been more careful!\"", "«Պետք է ավելի զգույշ լինեիր»", "«Надо было быть осторожнее!»"), t("\"This looks terrible\"", "«Սա սարսափելի տեսք ունի»", "«Выглядит ужасно»"), t("\"I'll film it for the class\"", "«Կնկարեմ դասարանի համար»", "«Сниму это для класса»"), t("\"I'm here with you, help is coming\"", "«Ես քեզ հետ եմ, օգնությունը գալիս է»", "«Я с тобой, помощь едет»")], 3, t("Presence and true information calm people; blame and fear do not.", "Մարդուն հանգստացնում են ներկայությունն ու ճշմարիտ խոսքը, ոչ թե մեղադրանքն ու վախը։", "Успокаивают присутствие и правда, а не упрёки и страх.")),
    q(t("How should a person with an asthma attack be placed?", "Ինչպե՞ս պետք է տեղավորել ասթմայի նոպա ունեցող մարդուն։", "Как расположить человека с приступом астмы?"), [t("Sitting upright", "Ուղիղ նստած", "Сидя прямо"), t("Flat on the back", "Մեջքի վրա պառկած", "Лёжа на спине"), t("Head lower than the legs", "Գլուխը ոտքերից ցածր", "Голова ниже ног")], 0, t("It is easier for the lungs to work when a person sits.", "Նստած վիճակում թոքերի համար ավելի հեշտ է աշխատել։", "Сидя лёгким легче работать.")),
    q(t("After a wasp sting a girl's face swells and she breathes with difficulty. What comes first?", "Պիծակի խայթոցից հետո աղջկա դեմքն այտուցվում է, և նա դժվար է շնչում։ Ի՞նչն է առաջինը։", "После укуса осы у девочки отекает лицо и ей трудно дышать. Что сначала?"), [t("Wait half an hour to see if it passes", "Կես ժամ սպասել, գուցե անցնի", "Подождать полчаса, вдруг пройдёт"), t("Call 112 at once and ask about an adrenaline pen", "Անմիջապես զանգել 112 և հարցնել ադրենալինի գրիչ-ներարկիչի մասին", "Сразу звонить 112 и спросить про шприц-ручку с адреналином"), t("Give her hot tea", "Տաք թեյ տալ", "Дать горячего чая")], 1, t("A severe allergy can close the airway within minutes.", "Ծանր ալերգիան կարող է րոպեների ընթացքում փակել շնչուղին։", "Сильная аллергия может за минуты перекрыть дыхательные пути.")),
    q(t("An injured classmate is thirsty while waiting for the ambulance. What do you do?", "Շտապօգնությանը սպասելիս վնասվածք ստացած դասընկերդ ծարավ է։ Ի՞նչ ես անում։", "Пострадавший одноклассник хочет пить, пока ждёт скорую. Что делать?"), [t("Give a sweet drink", "Քաղցր ըմպելիք ես տալիս", "Дать сладкий напиток"), t("Give a painkiller with water", "Ցավազրկող ես տալիս ջրով", "Дать обезболивающее с водой"), t("Give nothing until the dispatcher or doctor allows it", "Ոչինչ չես տալիս, մինչև դիսպետչերը կամ բժիշկը թույլ չտա", "Ничего не давать, пока не разрешит диспетчер или врач")], 2, t("The person may need an operation or may choke if they get worse.", "Գուցե վիրահատություն պետք լինի, կամ վիճակը վատանալիս մարդը խեղդվի։", "Возможно, понадобится операция, или при ухудшении человек поперхнётся.")),
  ],
);

export const firstAidGrade6: CourseSeed = {
  subject: "first-aid",
  grade: 6,
  title: t("First aid: the first minutes", "Առաջին օգնություն․ առաջին րոպեները", "Первая помощь: первые минуты"),
  description: t(
    "Experimental course. How to stay safe and call 112, how to care for small wounds, burns, nosebleeds and sprains, and how to look after a person until help arrives. It does not replace a course with an instructor.",
    "Փորձնական դասընթաց։ Ինչպես ապահով մնալ և զանգել 112, ինչ անել փոքր վերքի, այրվածքի, քթի արյունահոսության և ոլորման դեպքում, և ինչպես հոգ տանել մարդու մասին մինչև օգնության գալը։ Չի փոխարինում հրահանգչի հետ դասընթացին։",
    "Экспериментальный курс. Как не попасть в беду самому и позвонить 112, что делать при мелких ранах, ожогах, крови из носа и растяжениях и как позаботиться о человеке до приезда помощи. Не заменяет занятий с инструктором.",
  ),
  curriculumNotes: firstAidNotes,
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    {
      title: t("The first minute", "Առաջին րոպեն", "Первая минута"),
      summary: t("Safety, the call to 112 and a kit that is ready.", "Անվտանգություն, զանգ 112 և պատրաստ դեղատուփ։", "Безопасность, звонок 112 и готовая аптечка."),
      lessons: [safeAndCall, firstAidKit],
    },
    {
      title: t("Small injuries", "Փոքր վնասվածքներ", "Небольшие травмы"),
      summary: t("Wounds, burns, nosebleeds, bumps and sprains, and the signs that a doctor is needed.", "Վերք, այրվածք, քթի արյունահոսություն, ուռուցք ու ոլորում, և նշաններ, որ բժիշկ է պետք։", "Раны, ожоги, кровь из носа, шишки и растяжения и признаки того, что нужен врач."),
      lessons: [cleanWounds, burns, nosebleeds, bumps],
    },
    {
      title: t("Until help arrives", "Մինչև օգնության գալը", "Пока едет помощь"),
      summary: t("The recovery position and support for a person who feels ill or frightened.", "Կայուն կողքի դիրք և աջակցություն մարդուն, որը վատ է զգում կամ վախեցած է։", "Устойчивое боковое положение и поддержка того, кому плохо или страшно."),
      lessons: [recovery, stayWith],
    },
  ],
};
