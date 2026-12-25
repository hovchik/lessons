import { lesson, match, q, t, type CourseSeed } from "../../types";

/*
 * Checked 24 December 2026:
 *   passwords (long, different for each account, changed when they leak): NIST SP 800-63B-4
 *   bullying online: unicef.org, "Cyberbullying: what is it and how to stop it"
 *   help lines, Armenia: FAR Child Protection Hotline 0800 61 111 (childhelplineinternational.org, unicef.org/armenia);
 *     CyberChat of UNICEF and CyberHUB-AM 055 228 811 (unicef.org/armenia, August 2025)
 *   help line, Russia: 8-800-2000-122 (telefon-doveria.ru), short number 124 from a mobile since December 2024
 *   112: works in Russia; in Armenia announced as the single number from 15 February 2026 (arka.am), with 102 and 911 kept during the change
 */

const strongPasswords = lesson(
  "strong-passwords",
  ["A password is a key", "Գաղտնաբառը բանալի է", "Пароль — это ключ"],
  {
    en: ["Make a long password that is easy to remember", "Know who may know your password", "Lock your phone and log out"],
    hy: ["Հորինել երկար և հեշտ հիշվող գաղտնաբառ", "Իմանալ, թե ով կարող է իմանալ գաղտնաբառդ", "Կողպել հեռախոսը և դուրս գալ հաշվից"],
    ru: ["Придумывать длинный пароль, который легко запомнить", "Знать, кому можно знать твой пароль", "Блокировать телефон и выходить из аккаунта"],
  },
  {
    en: `You lock your front door and don't give the key to a stranger. A password is the same kind of key, only to your game, your messages and your photos.

## Weak and strong

Bad passwords are the ones others can guess: 123456, qwerty, your name, your birthday, the name of your cat. A computer tries such words first.

A good password is **long**. Take three or four words that have nothing to do with each other and make a funny picture in your head:

> penguin-soup-ladder-cloud

You will remember it, and a stranger won't guess it. Don't use this example: invent your own. Try made-up passwords here, never your real one:

~~~sim
password
~~~

## Three password rules

1. **One account, one password.** If a game loses its passwords, your e-mail stays safe.
2. **Only you and your parents know it.** A best friend is not on this list. Friends quarrel, and they can also give a secret away by accident.
3. **Change it if someone has seen it.** You don't have to change a good password every month for no reason.

Too many to remember? Write them in a notebook that stays at home, or ask a parent about a password manager.

## Lock and log out

Put a PIN or a fingerprint lock on your phone and tablet. On a school or library computer always press "Log out". Closing the window is not enough. And when a computer asks "Save password?" and it isn't yours, choose "No".

~~~sim
safety level=care
- Nobody from a game, a school or a shop needs your password. If someone asks, it is a trick.
- Never type a password on a page you opened from a strange message.
- If you told someone by mistake, tell your parents and change it together today.
~~~

~~~sim
sort
Is the password strong or weak?
# Strong | Weak
- Three unrelated words with a number = 1
- A long funny sentence of your own = 1
- 12345678 = 2
- Your name and year of birth = 2
- The word "password" = 2
> Long and unexpected wins.
~~~

## Practice

1. Invent four words for a new password. Don't tell anyone, just draw the picture in your head.
2. Check with a parent whether your phone has a screen lock.
3. Explain to a younger child why a password is like a key.`,
    hy: `Դու կողպում ես տան դուռը և բանալին անծանոթին չես տալիս։ Գաղտնաբառը նույնպիսի բանալի է, միայն թե քո խաղի, նամակների և լուսանկարների համար։

## Թույլ և ուժեղ

Վատ են այն գաղտնաբառերը, որոնք ուրիշները կարող են գուշակել՝ 123456, qwerty, անունդ, ծննդյանդ օրը, կատվիդ անունը։ Համակարգիչն առաջինը հենց դրանք է փորձում։

Լավ գաղտնաբառը **երկար** է։ Վերցրո՛ւ երեք-չորս բառ, որոնք իրար հետ կապ չունեն, և մտքումդ ծիծաղելի պատկեր ստեղծի՛ր․

> պինգվին-ապուր-սանդուղք-ամպ

Դու կհիշես, իսկ անծանոթը չի գուշակի։ Այս օրինակը մի՛ օգտագործիր, հորինի՛ր քոնը։ Եթե կայքը միայն լատինատառ է ընդունում, բառերը գրի՛ր լատինատառ։ Այստեղ փորձի՛ր հորինված գաղտնաբառեր, երբեք՝ իսկականը․

~~~sim
password
~~~

## Գաղտնաբառի երեք կանոն

1. **Մեկ հաշիվ՝ մեկ գաղտնաբառ։** Եթե խաղից գողանան գաղտնաբառերը, էլփոստդ ապահով կմնա։
2. **Այն գիտեք միայն դու և ծնողներդ։** Լավագույն ընկերն այս ցուցակում չէ։ Ընկերները երբեմն վիճում են, իսկ երբեմն էլ պատահաբար բացում են գաղտնիքը։
3. **Փոխի՛ր, եթե մեկը տեսել է։** Լավ գաղտնաբառն ամեն ամիս առանց պատճառի փոխելու կարիք չկա։

Շա՞տ են, չե՞ս հիշում։ Գրի՛ր տետրում, որը միշտ տանն է մնում, կամ ծնողներիդ հարցրո՛ւ գաղտնաբառերի կառավարիչ ծրագրի մասին։

## Կողպի՛ր և դո՛ւրս արի

Հեռախոսիդ և պլանշետիդ վրա դի՛ր PIN կոդ կամ մատնահետքով կողպեք։ Դպրոցի կամ գրադարանի համակարգչում միշտ սեղմի՛ր «Դուրս գալ»։ Պատուհանը փակելը բավական չէ։ Իսկ երբ ուրիշի համակարգիչը հարցնում է՝ «Պահպանե՞լ գաղտնաբառը», ընտրի՛ր «Ոչ»։

~~~sim
safety level=care
- Ո՛չ խաղին, ո՛չ դպրոցին, ո՛չ խանութին քո գաղտնաբառը պետք չէ։ Եթե մեկը խնդրում է, դա խորամանկություն է։
- Երբեք գաղտնաբառ մի՛ գրիր այն էջում, որը բացել ես տարօրինակ հաղորդագրությունից։
- Եթե սխալմամբ ասել ես մեկին, ասա՛ ծնողներիդ և հենց այսօր միասին փոխե՛ք։
~~~

~~~sim
sort
Գաղտնաբառն ուժե՞ղ է, թե՞ թույլ։
# Ուժեղ | Թույլ
- Իրար հետ չկապված երեք բառ և թիվ = 1
- Քո հորինած երկար ծիծաղելի նախադասություն = 1
- 12345678 = 2
- Անունդ և ծննդյանդ տարին = 2
- «Գաղտնաբառ» բառը = 2
> Հաղթում է երկարն ու անսպասելին։
~~~

## Առաջադրանքներ

1. Նոր գաղտնաբառի համար չորս բառ հորինի՛ր։ Ոչ ոքի մի՛ ասա, միայն պատկերացրո՛ւ մտքումդ։
2. Ծնողիդ հետ ստուգի՛ր՝ արդյոք հեռախոսդ էկրանի կողպեք ունի։
3. Քեզնից փոքրին բացատրի՛ր, թե ինչու է գաղտնաբառը նման բանալու։`,
    ru: `Ты запираешь входную дверь и не отдаёшь ключ незнакомцу. Пароль — такой же ключ, только к твоей игре, сообщениям и фотографиям.

## Слабый и надёжный

Плохие пароли — те, которые можно угадать: 123456, qwerty, твоё имя, день рождения, кличка кота. Компьютер пробует такие слова первыми.

Хороший пароль — **длинный**. Возьми три-четыре слова, никак не связанных между собой, и представь смешную картинку:

> пингвин-суп-лестница-облако

Ты запомнишь, а чужой не угадает. Этот пример не бери, придумай свой. Если сайт принимает только латинские буквы, напиши слова латиницей. Попробуй здесь выдуманные пароли, но никогда не настоящий:

~~~sim
password
~~~

## Три правила пароля

1. **Один аккаунт — один пароль.** Если у игры украдут пароли, твоя почта останется в безопасности.
2. **Его знаете только ты и родители.** Лучшего друга в этом списке нет. Друзья ссорятся, а иногда выдают секрет случайно.
3. **Меняй, если кто-то увидел.** Хороший пароль не нужно менять каждый месяц без причины.

Слишком много, не запомнить? Запиши в тетрадь, которая всегда лежит дома, или спроси родителей о менеджере паролей.

## Заблокируй и выйди

Поставь на телефон и планшет ПИН-код или отпечаток пальца. На школьном или библиотечном компьютере всегда нажимай «Выйти». Просто закрыть окно мало. А если чужой компьютер спрашивает «Сохранить пароль?», выбирай «Нет».

~~~sim
safety level=care
- Ни игре, ни школе, ни магазину твой пароль не нужен. Если его просят, это уловка.
- Никогда не вводи пароль на странице, которую открыл из странного сообщения.
- Если случайно сказал кому-то, расскажи родителям и смените его вместе сегодня же.
~~~

~~~sim
sort
Пароль надёжный или слабый?
# Надёжный | Слабый
- Три не связанных слова и число = 1
- Длинное смешное предложение, которое ты придумал = 1
- 12345678 = 2
- Твоё имя и год рождения = 2
- Слово «пароль» = 2
> Побеждает длинный и неожиданный.
~~~

## Задания

1. Придумай четыре слова для нового пароля. Никому не говори, просто нарисуй картинку в голове.
2. Проверь с родителями, стоит ли на твоём телефоне блокировка экрана.
3. Объясни младшему, почему пароль похож на ключ.`,
  },
  [
    q(t("Which password is the hardest to guess?", "Ո՞ր գաղտնաբառն է ամենից դժվար գուշակել։", "Какой пароль труднее всего угадать?"), [t("123456", "123456", "123456"), t("Your birthday", "Ծննդյանդ օրը", "День твоего рождения"), t("Four unrelated words", "Իրար հետ չկապված չորս բառ", "Четыре не связанных между собой слова"), t("Your cat's name", "Կատվիդ անունը", "Кличка твоего кота")], 2, t("It is long, and nobody can work it out from your life.", "Այն երկար է, և ոչ ոք չի կռահի քո կյանքից։", "Он длинный, и по твоей жизни его не вычислить.")),
    q(t("Who may know your password?", "Ո՞վ կարող է իմանալ քո գաղտնաբառը։", "Кому можно знать твой пароль?"), [t("You and your parents", "Դու և ծնողներդ", "Тебе и твоим родителям"), t("Your whole class", "Ամբողջ դասարանդ", "Всему классу"), t("Anyone who asks politely", "Ով քաղաքավարի խնդրի", "Любому, кто вежливо попросит")], 0, t("Even a good friend can give it away by accident.", "Նույնիսկ լավ ընկերը կարող է պատահաբար ասել ուրիշին։", "Даже хороший друг может выдать его случайно.")),
    q(t("You used a library computer for your e-mail. What do you do before leaving?", "Գրադարանի համակարգչով մտել ես էլփոստ։ Ի՞նչ ես անում հեռանալուց առաջ։", "Ты заходил в почту с библиотечного компьютера. Что сделать перед уходом?"), [t("Turn off the screen", "Անջատում եմ էկրանը", "Выключить экран"), t("Press \"Log out\"", "Սեղմում եմ «Դուրս գալ»", "Нажать «Выйти»"), t("Save the password", "Պահպանում եմ գաղտնաբառը", "Сохранить пароль")], 1, t("Otherwise the next person opens your letters.", "Այլապես հաջորդ մարդը կբացի քո նամակները։", "Иначе следующий человек откроет твои письма.")),
    q(t("Why should each account have its own password?", "Ինչո՞ւ պետք է յուրաքանչյուր հաշիվ իր գաղտնաբառն ունենա։", "Почему у каждого аккаунта должен быть свой пароль?"), [t("It makes the game faster", "Խաղն ավելի արագ է աշխատում", "Игра работает быстрее"), t("The law orders it", "Օրենքն է պահանջում", "Так велит закон"), t("Short passwords are prettier", "Կարճ գաղտնաբառերն ավելի սիրուն են", "Короткие пароли красивее"), t("If one is stolen, the others stay safe", "Եթե մեկը գողանան, մյուսներն ապահով կմնան", "Если украдут один, остальные останутся в безопасности")], 3, t("One key should not open every door.", "Մեկ բանալին չպետք է բացի բոլոր դռները։", "Один ключ не должен открывать все двери.")),
  ],
  30,
);

const personalData = lesson(
  "personal-data",
  ["What to keep to yourself", "Ինչը չպատմել ուրիշներին", "О чём не рассказывать всем"],
  {
    en: ["Say what personal data is", "Choose a safe nickname and picture", "Spot data hidden in a photo"],
    hy: ["Ասել, թե ինչ են անձնական տվյալները", "Ընտրել ապահով մականուն և նկար", "Նկատել լուսանկարում թաքնված տվյալները"],
    ru: ["Говорить, что такое личные данные", "Выбирать безопасный ник и картинку", "Замечать данные, спрятанные на фото"],
  },
  {
    en: `Imagine a big screen in the main square showing your name, address, school and phone number. You wouldn't like it. A public page on the internet is just such a screen, and even more people can see it.

## What is personal data?

**Personal data** is information that helps to find you or to pretend to be you:

- full name, date of birth;
- home address, school and class;
- phone number, e-mail;
- passwords and codes;
- photos of documents, tickets and bank cards;
- where you are now and when nobody is at home.

A favourite colour, a favourite film or your opinion about a book is not dangerous by itself.

## Small pieces make a puzzle

You write "my school won the cup!" One day later, "I'm 10 today!" In a photo your street sign can be seen. Each piece is small. Together they show who you are and where to find you. So before you post, ask: **what new piece does this add?**

## A nickname and a picture

A good nickname hides you: "StarFox" is fine. "Aram_2016_School12" tells everything. For a profile picture choose a drawing, a pet or a landscape, not your face or your school uniform.

~~~sim
safety level=ask
- Before you fill in any form with your name, address or phone, ask your parents.
- Don't let apps see your location if they don't need it. Check the settings together.
- Data about your friends and family isn't yours. Ask them first.
~~~

~~~sim
sort
Can you write it on a public page?
# Fine to share | Keep private
- I like drawing dragons = 1
- The film was very funny = 1
- My favourite subject is maths = 1
- My address and door code = 2
- We are away until Sunday = 2
- A photo of my mother's bank card = 2
> If it helps someone find you or open something of yours, keep it private.
~~~

## Practice

1. Invent three safe nicknames.
2. Look at one of your photos. What can a stranger learn from the background?
3. Check with a parent which apps on your phone see your location.`,
    hy: `Պատկերացրո՛ւ՝ գլխավոր հրապարակի մեծ էկրանին երևում են անունդ, հասցեդ, դպրոցդ և հեռախոսահամարդ։ Քեզ դա դուր չէր գա։ Համացանցի բաց էջը հենց այդպիսի էկրան է, միայն թե այն ավելի շատ մարդ կարող է տեսնել։

## Ի՞նչ են անձնական տվյալները

**Անձնական տվյալներն** այն տեղեկություններն են, որոնք օգնում են քեզ գտնել կամ ներկայանալ քո անունից․

- անուն-ազգանուն, ծննդյան օր,
- տան հասցե, դպրոց և դասարան,
- հեռախոսահամար, էլփոստ,
- գաղտնաբառեր և կոդեր,
- փաստաթղթերի, տոմսերի և բանկային քարտերի լուսանկարներ,
- որտեղ ես հիմա և երբ տանը մարդ չկա։

Սիրելի գույնը, սիրելի ֆիլմը կամ գրքի մասին կարծիքդ ինքնին վտանգավոր չէ։

## Փոքր կտորներից խճանկար է ստացվում

Գրում ես՝ «մեր դպրոցը գավաթ շահեց»։ Մեկ օր անց՝ «այսօր դարձա 10 տարեկան»։ Լուսանկարում երևում է ձեր փողոցի ցուցանակը։ Յուրաքանչյուր կտորը փոքր է։ Միասին դրանք ցույց են տալիս, թե ով ես և որտեղ քեզ գտնել։ Ուրեմն հրապարակելուց առաջ հարցրո՛ւ քեզ․ **ի՞նչ նոր կտոր է սա ավելացնում**։

## Մականուն և նկար

Լավ մականունը թաքցնում է քեզ․ «ԱստղԱղվես»-ը լավն է, իսկ «Արամ_2016_Դպրոց12»-ն ամեն ինչ պատմում է։ Էջիդ համար ընտրի՛ր նկար, կենդանի կամ բնապատկեր, ոչ թե դեմքդ կամ դպրոցական համազգեստդ։

~~~sim
safety level=ask
- Անունով, հասցեով կամ հեռախոսով որևէ ձև լրացնելուց առաջ հարցրո՛ւ ծնողներիդ։
- Հավելվածին մի՛ թույլ տուր տեսնել, թե որտեղ ես, եթե դա նրան պետք չէ։ Կարգավորումները միասին ստուգե՛ք։
- Ընկերներիդ և ընտանիքիդ տվյալները քոնը չեն։ Նախ հարցրո՛ւ իրենց։
~~~

~~~sim
sort
Կարելի՞ է գրել բաց էջում։
# Կարելի է պատմել | Պահիր քեզ մոտ
- Սիրում եմ վիշապներ նկարել = 1
- Ֆիլմը շատ ծիծաղելի էր = 1
- Իմ սիրելի առարկան մաթեմատիկան է = 1
- Իմ հասցեն և մուտքի կոդը = 2
- Մինչև կիրակի տանը չենք = 2
- Մայրիկիս բանկային քարտի լուսանկարը = 2
> Եթե դա օգնում է քեզ գտնել կամ քո որևէ բանը բացել, պահի՛ր քեզ մոտ։
~~~

## Առաջադրանքներ

1. Հորինի՛ր երեք ապահով մականուն։
2. Նայի՛ր լուսանկարներիցդ մեկին։ Ի՞նչ կարող է անծանոթն իմանալ հետին պլանից։
3. Ծնողիդ հետ ստուգի՛ր, թե հեռախոսիդ որ հավելվածներն են տեսնում, թե որտեղ ես։`,
    ru: `Представь большой экран на главной площади, а на нём твоё имя, адрес, школа и номер телефона. Тебе бы это не понравилось. Открытая страница в интернете — такой же экран, только видит его ещё больше людей.

## Что такое личные данные?

**Личные данные** — это сведения, которые помогают найти тебя или притвориться тобой:

- имя и фамилия, день рождения;
- домашний адрес, школа и класс;
- номер телефона, почта;
- пароли и коды;
- фотографии документов, билетов и банковских карт;
- где ты сейчас и когда дома никого нет.

Любимый цвет, любимый фильм или мнение о книге сами по себе не опасны.

## Из кусочков складывается пазл

Ты пишешь: «Наша школа выиграла кубок!» Через день: «Мне сегодня 10!» На фото видна табличка с названием улицы. Каждый кусочек маленький. Вместе они показывают, кто ты и где тебя найти. Поэтому перед публикацией спроси себя: **какой новый кусочек это добавляет?**

## Ник и картинка

Хороший ник тебя скрывает: «ЗвёздныйЛис» подойдёт, а «Арам_2016_Школа12» рассказывает всё. На аватар поставь рисунок, питомца или пейзаж, а не своё лицо и школьную форму.

~~~sim
safety level=ask
- Прежде чем вписать в анкету имя, адрес или телефон, спроси родителей.
- Не разрешай приложению видеть, где ты, если ему это не нужно. Проверьте настройки вместе.
- Данные друзей и семьи — не твои. Сначала спроси у них.
~~~

~~~sim
sort
Можно ли написать это на открытой странице?
# Можно рассказать | Лучше оставить при себе
- Я люблю рисовать драконов = 1
- Фильм был очень смешной = 1
- Мой любимый предмет — математика = 1
- Мой адрес и код от подъезда = 2
- Нас не будет дома до воскресенья = 2
- Фото маминой банковской карты = 2
> Если это помогает найти тебя или открыть что-то твоё, держи при себе.
~~~

## Задания

1. Придумай три безопасных ника.
2. Посмотри на одну из своих фотографий. Что может узнать незнакомец по фону?
3. Проверь вместе с родителями, какие приложения на телефоне видят, где ты находишься.`,
  },
  [
    q(t("Which nickname is the safest?", "Ո՞ր մականունն է ամենաապահովը։", "Какой ник самый безопасный?"), [t("Anna_School45_5B", "Աննա_Դպրոց45_5Բ", "Анна_Школа45_5Б"), t("MoonTurtle", "ԼուսնիԿրիա", "ЛуннаяЧерепаха"), t("Your name and birthday", "Անունդ և ծննդյանդ օրը", "Имя и день рождения"), t("Your phone number", "Հեռախոսահամարդ", "Твой номер телефона")], 1, t("It says nothing about who or where you are.", "Այն ոչինչ չի ասում, թե ով ես և որտեղ ես։", "Он ничего не говорит о том, кто ты и где ты.")),
    q(t("Which of these is personal data?", "Սրանցից ո՞րն է անձնական տվյալ։", "Что из этого — личные данные?"), [t("Your favourite colour", "Սիրելի գույնդ", "Любимый цвет"), t("The name of a famous film", "Հայտնի ֆիլմի անունը", "Название известного фильма"), t("Your home address", "Տանդ հասցեն", "Твой домашний адрес")], 2, t("It helps a stranger to find you.", "Այն օգնում է անծանոթին գտնել քեզ։", "Он помогает незнакомцу тебя найти.")),
    q(t("Your family is leaving for a week. When is it wiser to post the holiday photos?", "Ընտանիքդ մեկ շաբաթով մեկնում է։ Ե՞րբ է ավելի խելամիտ հրապարակել հանգստի լուսանկարները։", "Семья уезжает на неделю. Когда разумнее выложить фото с отдыха?"), [t("After you come home", "Տուն վերադառնալուց հետո", "Когда вернётесь домой"), t("On the way to the airport", "Օդանավակայանի ճանապարհին", "По дороге в аэропорт"), t("Every day, with the dates of the trip", "Ամեն օր՝ ուղևորության օրերը նշելով", "Каждый день, с датами поездки")], 0, t("Otherwise everyone learns that the home is empty.", "Այլապես բոլորը կիմանան, որ տունը դատարկ է։", "Иначе все узнают, что дома никого нет.")),
    q(t("A game asks for your full name, school and phone to give a prize. What do you do?", "Խաղը մրցանակի համար խնդրում է անուն-ազգանունդ, դպրոցդ և հեռախոսահամարդ։ Ի՞նչ ես անում։", "Игра просит имя, школу и телефон, чтобы выдать приз. Что ты сделаешь?"), [t("Fill it in quickly", "Արագ լրացնում եմ", "Быстро заполню"), t("Write a friend's data instead", "Փոխարենը գրում եմ ընկերոջս տվյալները", "Впишу данные друга"), t("Send a photo of my birth certificate", "Ուղարկում եմ ծննդականիս լուսանկարը", "Отправлю фото свидетельства о рождении"), t("Stop and ask my parents", "Կանգ եմ առնում և հարցնում ծնողներիս", "Остановлюсь и спрошу родителей")], 3, t("Your data may be worth more to them than the prize is to you.", "Քո տվյալները նրանց համար կարող են ավելի արժեքավոր լինել, քան մրցանակը՝ քեզ։", "Твои данные могут быть для них ценнее, чем приз для тебя.")),
  ],
  30,
);

const photosPermission = lesson(
  "photos-and-permission",
  ["Photos: ask first", "Լուսանկարներ․ նախ հարցրո՛ւ", "Фотографии: сначала спроси"],
  {
    en: ["Ask permission before posting a photo of someone", "Explain why a photo is hard to delete from the internet", "Know what to do if someone asks for a private photo"],
    hy: ["Թույլտվություն հարցնել՝ նախքան ուրիշի լուսանկարը հրապարակելը", "Բացատրել, թե ինչու է դժվար լուսանկարը ջնջել համացանցից", "Իմանալ, թե ինչ անել, եթե մեկն անձնական լուսանկար է խնդրում"],
    ru: ["Спрашивать разрешение, прежде чем выложить чужое фото", "Объяснять, почему фото трудно удалить из интернета", "Знать, что делать, если просят личное фото"],
  },
  {
    en: `At a party you take a photo: your friend is asleep with cake on his nose. It is funny! You post it. The next day everybody at school is laughing, but your friend is not.

## Ask twice

A photo has an author and also a person in it. So ask two questions:

1. "May I take a picture of you?"
2. "May I post it? Where?"

"Yes" to the first is not "yes" to the second. If a person says no, the answer is no, with no "Oh, come on!". And if someone asks you to delete a photo of them, delete it. The same rules protect you: you may ask even a friend or a relative to remove a photo you don't like.

## Paper boat on a river

Posting a photo is like putting a paper boat on a river. You can't call it back. Others can save it, take a screenshot and send it on. You press "delete", but a copy may stay on someone's phone. That is why the time to think is **before** you press.

Use the **grandma rule**: if you wouldn't show this picture to your grandmother and your teacher, don't post it.

## What the photo tells

Look at the edges of the picture: a street sign, a school badge, a ticket code, a child in the background. Cut them off or choose another photo.

~~~sim
safety level=care
- Never send anyone photos of yourself without clothes or in underwear, whoever asks and whatever they promise.
- If someone asks for such a photo or threatens you with one, don't answer or pay. Keep the message and go to an adult you trust straight away. You are not in trouble.
~~~

~~~sim
sort
Post it, or not?
# OK | Not OK
- A photo of your drawing = 1
- A class photo everyone agreed to = 1
- A friend crying, posted as a joke = 2
- A classmate's photo after "please don't" = 2
- Your ticket with its code = 2
> Ask, look at the background, then decide.
~~~

## Practice

1. Ask a friend for permission to take and to share a photo. Listen to the answer.
2. Find one photo where the background says too much, and crop it.
3. Agree with your family: whose photos may be posted and where?`,
    hy: `Խնջույքին լուսանկարում ես․ ընկերդ քնած է, քթին՝ տորթ։ Ծիծաղելի է։ Հրապարակում ես։ Հաջորդ օրը դպրոցում բոլորը ծիծաղում են, իսկ ընկերդ՝ ոչ։

## Հարցրո՛ւ երկու անգամ

Լուսանկարն ունի հեղինակ, բայց դրա մեջ նաև մարդ կա։ Ուրեմն տո՛ւր երկու հարց․

1. «Կարո՞ղ եմ քեզ լուսանկարել»։
2. «Կարո՞ղ եմ հրապարակել։ Որտե՞ղ»։

Առաջին հարցի «այո»-ն երկրորդի «այո»-ն չէ։ Եթե մարդն ասում է «ոչ», ուրեմն՝ ոչ, առանց «դե լավ էլի»-ի։ Իսկ եթե խնդրում են ջնջել իրենց լուսանկարը, ջնջի՛ր։ Նույն կանոնները պաշտպանում են նաև քեզ․ կարող ես խնդրել նույնիսկ ընկերոջդ կամ բարեկամիդ, որ հեռացնի քեզ դուր չեկած լուսանկարը։

## Թղթե նավակ գետի վրա

Լուսանկար հրապարակելը նման է թղթե նավակը գետը գցելուն։ Հետ կանչել չես կարող։ Ուրիշները կարող են պահպանել այն, սքրինշոթ անել և ուղարկել այլ մարդկանց։ Սեղմում ես «ջնջել», բայց պատճենը կարող է մնալ մեկի հեռախոսում։ Ահա ինչու պետք է մտածել սեղմելուց **առաջ**։

Օգտվի՛ր **տատիկի կանոնից**․ եթե այս նկարը ցույց չէիր տա տատիկիդ և ուսուցչիդ, մի՛ հրապարակիր։

## Ի՞նչ է պատմում լուսանկարը

Նայի՛ր նկարի եզրերին․ փողոցի ցուցանակ, դպրոցի նշան, տոմսի կոդ, հետևում կանգնած երեխա։ Կտրի՛ր դրանք կամ ընտրի՛ր այլ լուսանկար։

~~~sim
safety level=care
- Երբեք ոչ ոքի մի՛ ուղարկիր քո լուսանկարն առանց հագուստի կամ ներքնազգեստով, ով էլ խնդրի և ինչ էլ խոստանա։
- Եթե մեկն այդպիսի լուսանկար է խնդրում կամ սպառնում է դրանով, մի՛ պատասխանիր և մի՛ վճարիր։ Պահի՛ր հաղորդագրությունը և անմիջապես գնա՛ քո վստահելի մեծահասակի մոտ։ Դու մեղավոր չես։
~~~

~~~sim
sort
Հրապարակե՞լ, թե՞ ոչ։
# Կարելի է | Չի կարելի
- Քո նկարած նկարի լուսանկարը = 1
- Դասարանի լուսանկար, որին բոլորը համաձայն են = 1
- Լացող ընկերդ՝ որպես կատակ = 2
- Դասընկերոջդ լուսանկարը, երբ խնդրել է չհրապարակել = 2
- Տոմսդ՝ կոդով հանդերձ = 2
> Հարցրո՛ւ, նայի՛ր հետին պլանին, հետո որոշի՛ր։
~~~

## Առաջադրանքներ

1. Ընկերոջիցդ թույլտվություն խնդրի՛ր լուսանկարելու և հրապարակելու համար։ Լսի՛ր պատասխանը։
2. Գտի՛ր լուսանկար, որի հետին պլանը շատ բան է պատմում, և կտրի՛ր եզրերը։
3. Ընտանիքիդ հետ պայմանավորվի՛ր՝ ում լուսանկարները և որտեղ կարելի է հրապարակել։`,
    ru: `На празднике ты делаешь снимок: друг уснул, а на носу у него торт. Смешно! Ты выкладываешь фото. На следующий день смеётся вся школа, а друг — нет.

## Спроси дважды

У фотографии есть автор, но на ней есть ещё и человек. Поэтому задай два вопроса:

1. «Можно тебя сфотографировать?»
2. «Можно это выложить? Куда?»

«Да» на первый вопрос — не «да» на второй. Если человек говорит «нет», значит нет, без «ну ладно тебе!». А если просят удалить своё фото, удали. Те же правила защищают и тебя: ты можешь попросить даже друга или родственника убрать снимок, который тебе не нравится.

## Бумажный кораблик на реке

Выложить фото — как пустить по реке бумажный кораблик. Назад не позовёшь. Другие могут сохранить снимок, сделать скриншот и переслать. Ты нажмёшь «удалить», а копия останется в чьём-то телефоне. Поэтому думать надо **до** нажатия.

Помогает **правило бабушки**: если ты не показал бы эту картинку бабушке и учителю, не выкладывай.

## О чём рассказывает снимок

Посмотри на края: табличка с улицей, эмблема школы, код на билете, чужой ребёнок сзади. Обрежь их или выбери другое фото.

~~~sim
safety level=care
- Никогда никому не отправляй свои фото без одежды или в нижнем белье, кто бы ни просил и что бы ни обещал.
- Если кто-то просит такое фото или угрожает им, не отвечай и не плати. Сохрани сообщение и сразу иди к взрослому, которому доверяешь. Ты не виноват.
~~~

~~~sim
sort
Выкладывать или нет?
# Можно | Нельзя
- Фото твоего рисунка = 1
- Общее фото класса, на которое все согласны = 1
- Плачущий друг, в шутку = 2
- Снимок одноклассника, который просил не выкладывать = 2
- Твой билет с кодом = 2
> Спроси, посмотри на фон, потом решай.
~~~

## Задания

1. Попроси у друга разрешения сфотографировать и выложить снимок. Выслушай ответ.
2. Найди фото, на котором фон рассказывает лишнее, и обрежь его.
3. Договоритесь дома: чьи фотографии и где можно выкладывать?`,
  },
  [
    q(t("Your friend let you take a photo. May you post it?", "Ընկերդ թույլ է տվել իրեն լուսանկարել։ Կարո՞ղ ես հրապարակել։", "Друг разрешил себя сфотографировать. Можно ли выложить снимок?"), [t("Yes, a photo permission covers everything", "Այո, լուսանկարելու թույլտվությունը բավական է", "Да, разрешения на съёмку достаточно"), t("Yes, if it is funny", "Այո, եթե ծիծաղելի է", "Да, если он смешной"), t("Only after asking about posting too", "Միայն եթե հարցնեմ նաև հրապարակելու մասին", "Только если спросить ещё и об этом")], 2, t("Taking and posting are two different questions.", "Լուսանկարելն ու հրապարակելը երկու տարբեր հարց են։", "Снять и выложить — два разных вопроса.")),
    q(t("Why can't you be sure that a deleted photo is gone?", "Ինչո՞ւ չես կարող վստահ լինել, որ ջնջված լուսանկարն անհետացել է։", "Почему нельзя быть уверенным, что удалённое фото исчезло?"), [t("Someone may have saved a copy", "Մեկը կարող է պատճենը պահպանած լինել", "Кто-то мог сохранить копию"), t("Photos grow back at night", "Լուսանկարները գիշերը հետ են գալիս", "Фото ночью появляются снова"), t("The delete button never works", "«Ջնջել» կոճակը երբեք չի աշխատում", "Кнопка «удалить» никогда не работает")], 0, t("A screenshot takes one second.", "Սքրինշոթ անելը մեկ վայրկյան է տևում։", "Скриншот делается за секунду.")),
    q(t("Someone online asks for a photo of you without clothes. What is right?", "Համացանցում մեկը խնդրում է քո լուսանկարն առանց հագուստի։ Ի՞նչն է ճիշտ։", "Кто-то в сети просит твоё фото без одежды. Как правильно?"), [t("Send it if they promise to delete it", "Ուղարկել, եթե խոստանա ջնջել", "Отправить, если обещают удалить"), t("Ask for their photo first", "Նախ իր լուսանկարը խնդրել", "Сначала попросить их фото"), t("Keep it a secret from everyone", "Բոլորից գաղտնի պահել", "Скрыть это от всех"), t("Send nothing and tell a trusted adult", "Ոչինչ չուղարկել և ասել վստահելի մեծահասակին", "Ничего не отправлять и рассказать взрослому, которому доверяешь")], 3, t("Asking a child for this is wrong, and it is never the child's fault.", "Երեխայից նման բան խնդրելը սխալ է, և երեխան երբեք մեղավոր չէ։", "Просить такое у ребёнка нельзя, и ребёнок никогда не виноват.")),
    q(t("A classmate asks you to delete a photo of them from your page. What do you do?", "Դասընկերդ խնդրում է էջիցդ ջնջել իր լուսանկարը։ Ի՞նչ ես անում։", "Одноклассник просит удалить его фото с твоей страницы. Что ты сделаешь?"), [t("Ask others to vote", "Ուրիշներին առաջարկում եմ քվեարկել", "Предложу другим проголосовать"), t("Delete it", "Ջնջում եմ", "Удалю"), t("Add a funnier caption", "Ավելի ծիծաղելի մակագրություն եմ ավելացնում", "Добавлю подпись посмешнее")], 1, t("It is their face and their decision.", "Դա իր դեմքն է և իր որոշումը։", "Это его лицо и его решение.")),
  ],
  30,
);

const strangersOnline = lesson(
  "strangers-online",
  ["Strangers online", "Անծանոթները համացանցում", "Незнакомцы в интернете"],
  {
    en: ["Understand that anyone can pretend online", "Recognise warning signs in a chat", "Know three steps: stop, save, tell"],
    hy: ["Հասկանալ, որ համացանցում ամեն մեկը կարող է ուրիշ մարդ ձևանալ", "Ճանաչել վտանգի նշանները նամակագրության մեջ", "Իմանալ երեք քայլը՝ կանգ առ, պահպանիր, պատմիր"],
    ru: ["Понимать, что в сети любой может притвориться другим", "Узнавать тревожные знаки в переписке", "Знать три шага: остановись, сохрани, расскажи"],
  },
  {
    en: `In a game you play with "Leo, 11". Leo is funny and helps you win. Is Leo really 11? You can't know. A name, a photo, an age and even a voice can be made up on the internet.

Most people online are ordinary and mean no harm. But a small number pretend to be children in order to hurt them. You can't tell them by a photo, only by **what they ask for**.

## Red flags

Be on guard if a person:

- asks where you live, which school you go to or when you are alone;
- wants to move from the game to a private chat;
- asks for photos or wants you to turn on the camera;
- gives presents, game coins or money for nothing;
- says "**don't tell your parents**";
- wants to meet;
- gets angry or threatens when you say no.

"Keep it secret" is the biggest red flag. Good people don't ask children to hide things from their parents.

## Stop, save, tell

1. **Stop.** Don't answer. You don't have to be polite, and you owe nothing for presents.
2. **Save.** Keep the messages, don't delete them. They will help adults.
3. **Tell.** Tell a parent, a teacher or another adult you trust. Then block the person together.

~~~sim
safety level=adult
- Never go alone to meet someone you know only from the internet, even if you have talked for a year.
- If an online friend wants to meet, your parents must know, and an adult must come with you to a public place.
- If you are in danger now, call 112.
~~~

~~~sim
sort
An ordinary message or a red flag?
# Ordinary | Red flag
- Good game, thanks! = 1
- Which level are you on? = 1
- Are you alone at home? = 2
- Let it be our secret = 2
- Turn on the camera and I'll give you 1000 coins = 2
> Look at what the person asks for, not at how nice they are.
~~~

## Practice

1. Name three adults you could tell anything.
2. Write a short answer that politely ends a chat: "I don't share that. Bye."
3. Check the game settings with a parent: who can write to you?`,
    hy: `Խաղում ես «Լեո, 11 տարեկան» անունով մեկի հետ։ Լեոն զվարճալի է և օգնում է քեզ հաղթել։ Լեոն իսկապե՞ս 11 տարեկան է։ Չես կարող իմանալ։ Համացանցում կարելի է հորինել և՛ անուն, և՛ լուսանկար, և՛ տարիք, և նույնիսկ ձայն։

Համացանցի մարդկանց մեծ մասը սովորական է և վատ բան չի ուզում։ Բայց ոմանք երեխա են ձևանում, որպեսզի վնասեն երեխաներին։ Նրանց չես ճանաչի լուսանկարից, կճանաչես միայն նրանից, **թե ինչ են խնդրում**։

## Վտանգի նշաններ

Զգո՛ւյշ եղիր, եթե մարդը՝

- հարցնում է, թե որտեղ ես ապրում, որ դպրոցում ես սովորում կամ երբ ես մենակ,
- ուզում է խաղից անցնել անձնական նամակագրության,
- լուսանկար է խնդրում կամ ուզում է, որ միացնես տեսախցիկը,
- հենց այնպես նվերներ, խաղի մետաղադրամներ կամ փող է տալիս,
- ասում է՝ «**ծնողներիդ չասես**»,
- ուզում է հանդիպել,
- բարկանում կամ սպառնում է, երբ «ոչ» ես ասում։

Վտանգի ամենամեծ նշանը «թող գաղտնիք մնա» խոսքն է։ Լավ մարդիկ երեխաներին չեն խնդրում որևէ բան թաքցնել ծնողներից։

## Կա՛նգ առ, պահպանի՛ր, պատմի՛ր

1. **Կա՛նգ առ։** Մի՛ պատասխանիր։ Պարտավոր չես քաղաքավարի լինել և նվերների դիմաց ոչինչ պարտք չես։
2. **Պահպանի՛ր։** Հաղորդագրությունները մի՛ ջնջիր։ Դրանք կօգնեն մեծահասակներին։
3. **Պատմի՛ր** ծնողիդ, ուսուցչիդ կամ քո վստահելի մեծահասակին։ Հետո միասին արգելափակե՛ք այդ մարդուն։

~~~sim
safety level=adult
- Երբեք մենակ մի՛ գնա հանդիպելու մեկին, ում միայն համացանցից գիտես, նույնիսկ եթե մեկ տարի նամակագրվել եք։
- Եթե առցանց ընկերն ուզում է հանդիպել, ծնողներդ պետք է իմանան, և մեծահասակը պետք է քեզ հետ գա մարդաշատ վայր։
- Եթե հիմա վտանգի մեջ ես, զանգի՛ր 112։
~~~

~~~sim
sort
Սովորական հաղորդագրությո՞ւն է, թե՞ վտանգի նշան։
# Սովորական | Վտանգի նշան
- Լավ խաղ էր, շնորհակալություն = 1
- Ո՞ր մակարդակում ես = 1
- Տանը մենա՞կ ես = 2
- Թող սա մեր գաղտնիքը լինի = 2
- Միացրու տեսախցիկը, 1000 մետաղադրամ կտամ = 2
> Նայի՛ր, թե ինչ է մարդը խնդրում, ոչ թե որքան բարի է թվում։
~~~

## Առաջադրանքներ

1. Գրի՛ր երեք մեծահասակի անուն, որոնց կարող ես ամեն ինչ պատմել։
2. Գրի՛ր կարճ պատասխան, որը քաղաքավարի ավարտում է զրույցը․ «Այդ մասին չեմ պատմում։ Ցտեսություն»։
3. Ծնողիդ հետ ստուգի՛ր խաղի կարգավորումները․ ո՞վ կարող է քեզ գրել։`,
    ru: `В игре ты играешь с «Лео, 11 лет». Лео весёлый и помогает побеждать. Правда ли, что Лео 11? Узнать это нельзя. В интернете можно придумать имя, фото, возраст и даже голос.

Большинство людей в сети обычные и не хотят зла. Но немногие притворяются детьми, чтобы причинить детям вред. По фотографии их не узнать, только по тому, **о чём они просят**.

## Тревожные знаки

Будь начеку, если человек:

- спрашивает, где ты живёшь, в какой школе учишься или когда остаёшься один;
- хочет перейти из игры в личную переписку;
- просит фото или включить камеру;
- просто так дарит подарки, игровые монеты или деньги;
- говорит «**не рассказывай родителям**»;
- хочет встретиться;
- злится или угрожает, когда ты говоришь «нет».

«Пусть это будет секрет» — самый сильный тревожный знак. Хорошие люди не просят детей что-то скрывать от родителей.

## Остановись, сохрани, расскажи

1. **Остановись.** Не отвечай. Ты не обязан быть вежливым и ничего не должен за подарки.
2. **Сохрани.** Не удаляй сообщения. Они помогут взрослым.
3. **Расскажи** родителям, учителю или другому взрослому, которому доверяешь. Потом вместе заблокируйте этого человека.

~~~sim
safety level=adult
- Никогда не ходи один на встречу с тем, кого знаешь только по интернету, даже если вы переписываетесь целый год.
- Если друг из сети хочет встретиться, родители должны об этом знать, а взрослый — пойти с тобой в людное место.
- Если опасность прямо сейчас, звони 112.
~~~

~~~sim
sort
Обычное сообщение или тревожный знак?
# Обычное | Тревожный знак
- Хорошая игра, спасибо! = 1
- На каком ты уровне? = 1
- Ты дома один? = 2
- Пусть это будет наш секрет = 2
- Включи камеру, дам 1000 монет = 2
> Смотри на то, о чём человек просит, а не на то, какой он милый.
~~~

## Задания

1. Назови трёх взрослых, которым можешь рассказать всё.
2. Напиши короткий ответ, который вежливо закончит разговор: «Я об этом не рассказываю. Пока».
3. Проверь вместе с родителями настройки игры: кто может тебе писать?`,
  },
  [
    q(t("Which sentence from an online acquaintance is the strongest warning sign?", "Առցանց ծանոթի ո՞ր նախադասությունն է վտանգի ամենաուժեղ նշանը։", "Какая фраза знакомого из сети — самый сильный тревожный знак?"), [t("\"Don't tell your parents about me\"", "«Ծնողներիդ իմ մասին չասես»", "«Не говори обо мне родителям»"), t("\"You played well\"", "«Լավ խաղացիր»", "«Ты хорошо играл»"), t("\"I have to go to dinner\"", "«Գնում եմ ընթրելու»", "«Мне пора ужинать»")], 0, t("People who mean well don't need such secrets.", "Բարի մարդկանց այսպիսի գաղտնիքներ պետք չեն։", "Тем, кто желает добра, такие секреты не нужны.")),
    q(t("A profile says \"11 years old\" and has a child's photo. What do you know for sure?", "Էջում գրված է «11 տարեկան», և երեխայի լուսանկար կա։ Ի՞նչ գիտես հաստատ։", "В профиле написано «11 лет» и стоит фото ребёнка. Что ты знаешь точно?"), [t("It is a child", "Որ երեխա է", "Что это ребёнок"), t("The person goes to your school", "Որ քո դպրոցից է", "Что он из твоей школы"), t("Nothing: all of it can be invented", "Ոչինչ․ այդ ամենը կարելի է հորինել", "Ничего: всё это можно придумать"), t("The person is kind", "Որ բարի մարդ է", "Что он добрый")], 2, t("Anyone can choose any photo and any age.", "Ամեն մեկը կարող է ընտրել ցանկացած լուսանկար ու տարիք։", "Любой может поставить любое фото и любой возраст.")),
    q(t("Why shouldn't you delete frightening messages before telling an adult?", "Ինչո՞ւ չպետք է ջնջես վախեցնող հաղորդագրությունները, մինչև մեծահասակին ասելը։", "Почему не стоит удалять пугающие сообщения до разговора со взрослым?"), [t("They will come back anyway", "Միևնույն է, հետ կգան", "Они всё равно вернутся"), t("They help adults find out what happened", "Դրանք օգնում են մեծահասակներին պարզել եղածը", "Они помогут взрослым разобраться"), t("Deleting costs money", "Ջնջելը վճարովի է", "Удаление стоит денег")], 1, t("Saved messages are evidence.", "Պահպանված հաղորդագրություններն ապացույց են։", "Сохранённые сообщения — это доказательства.")),
    q(t("An online friend of a year invites you to meet in the park. What is right?", "Մեկ տարվա առցանց ընկերդ հրավիրում է հանդիպել այգում։ Ի՞նչն է ճիշտ։", "Друг из сети, с которым вы знакомы год, зовёт встретиться в парке. Как правильно?"), [t("Go alone but not for long", "Գնալ մենակ, բայց կարճ ժամանակով", "Пойти одному, но ненадолго"), t("Take a classmate and tell nobody else", "Գնալ դասընկերոջ հետ և ուրիշ ոչ ոքի չասել", "Взять одноклассника и больше никому не говорить"), t("Send your address instead", "Փոխարենն ուղարկել հասցեդ", "Вместо этого прислать свой адрес"), t("Tell your parents; go only with an adult", "Ասել ծնողներիդ և գնալ միայն մեծահասակի հետ", "Сказать родителям и идти только со взрослым")], 3, t("A year of chatting doesn't prove who the person is.", "Մեկ տարվա նամակագրությունը չի ապացուցում, թե ով է այդ մարդը։", "Год переписки не доказывает, кто этот человек.")),
  ],
  30,
);

const trickyOffers = lesson(
  "tricky-offers",
  ["\"You won a prize!\" and other tricks", "«Դու մրցանակ ես շահել» և այլ խորամանկություններ", "«Ты выиграл приз!» и другие уловки"],
  {
    en: ["Recognise a trick message", "Check before clicking or downloading", "Ask before paying in a game"],
    hy: ["Ճանաչել խորամանկ հաղորդագրությունը", "Ստուգել՝ նախքան սեղմելը կամ ներբեռնելը", "Հարցնել՝ նախքան խաղում վճարելը"],
    ru: ["Узнавать сообщения-ловушки", "Проверять, прежде чем нажать или скачать", "Спрашивать, прежде чем платить в игре"],
  },
  {
    en: `"Congratulations! You are visitor number 1,000,000! Click to get a phone!" The next person who opens the page is also number 1,000,000. Nobody gives away phones like that. What do they want? Your password, your parents' money or control of your device.

## How a trick is built

Nearly all tricks use one of four hooks:

- **Joy**: a prize, free coins, a rare hero.
- **Fear**: "a virus was found!", "your account will be deleted".
- **Hurry**: "only 5 minutes".
- **Friendship**: "Hi! Vote for me, here is the link", sent from a friend's stolen account.

If a message makes your heart beat faster, take your hand off the mouse first. Then think.

## Check like a detective

1. Did I take part in this competition? If not, how could I win?
2. Who sent it? Phone or ask the friend in person: "Did you send me this?"
3. What does it want: a password, a code, a card, an installation?

If the answer to number 3 is "yes", close it.

## Games and downloads

"Free coins generator" programs don't give coins. They steal accounts. Install games only from the official store on your device and only with your parents' permission. A big green "Download" button on a strange page is often an advert.

~~~sim
safety level=ask
- Never use a parent's card or phone to pay without asking, even for 1 dram or 1 rouble.
- If a frightening window says "virus!", don't click on it or phone the number. Close it and call an adult.
- If you have already clicked, say so at once. The sooner, the easier it is to fix, and nobody will be angry with an honest person.
~~~

~~~sim
sort
Trust it, or close it?
# Can be trusted | Close it
- Your teacher's message in the school system about homework = 1
- An update from the official app store = 1
- You won! Send your parents' card number = 2
- Free coins: just type your password = 2
- 9 viruses found! Click now! = 2
> Real prizes don't ask for passwords, and real protection doesn't shout.
~~~

## Practice

1. With an adult, find a trick message and name its hook.
2. Invent a funny trick message and let a classmate find three mistakes in it.
3. Agree at home on a rule for purchases in games.`,
    hy: `«Շնորհավորում ենք, դու 1 000 000-րդ այցելուն ես։ Սեղմի՛ր և ստացի՛ր հեռախոս»։ Էջը բացող հաջորդ մարդն էլ է 1 000 000-րդը։ Ոչ ոք այդպես հեռախոս չի նվիրում։ Ի՞նչ են ուզում։ Գաղտնաբառդ, ծնողներիդ փողը կամ սարքդ կառավարելու հնարավորություն։

## Ինչպե՞ս է կառուցված խորամանկությունը

Գրեթե բոլոր խորամանկությունները չորս կեռիկից մեկն ունեն․

- **Ուրախություն**․ մրցանակ, անվճար մետաղադրամներ, հազվագյուտ հերոս։
- **Վախ**․ «վիրուս է գտնվել», «հաշիվդ կջնջվի»։
- **Շտապողականություն**․ «միայն 5 րոպե»։
- **Ընկերություն**․ «Բարև։ Քվեարկի՛ր իմ օգտին, ահա հղումը»՝ ընկերոջդ գողացված հաշվից։

Եթե հաղորդագրությունից սիրտդ ավելի արագ է բաբախում, նախ ձեռքդ հեռացրո՛ւ մկնիկից։ Հետո մտածի՛ր։

## Ստուգի՛ր խուզարկուի պես

1. Մասնակցե՞լ եմ այս մրցույթին։ Եթե ոչ, ինչպե՞ս կարող էի շահել։
2. Ո՞վ է ուղարկել։ Զանգի՛ր կամ անձամբ հարցրո՛ւ ընկերոջդ․ «Դո՞ւ ես ուղարկել»։
3. Ի՞նչ է ուզում՝ գաղտնաբառ, կոդ, քարտ, ծրագրի տեղադրո՞ւմ։

Եթե երրորդ հարցի պատասխանը «այո» է, փակի՛ր։

## Խաղեր և ներբեռնումներ

«Անվճար մետաղադրամների գեներատորը» մետաղադրամ չի տալիս։ Այն հաշիվներ է գողանում։ Խաղեր տեղադրի՛ր միայն սարքիդ պաշտոնական խանութից և միայն ծնողներիդ թույլտվությամբ։ Տարօրինակ էջի մեծ կանաչ «Ներբեռնել» կոճակը հաճախ գովազդ է։

~~~sim
safety level=ask
- Երբեք առանց հարցնելու մի՛ վճարիր ծնողիդ քարտով կամ հեռախոսով, թեկուզ 1 դրամ կամ 1 ռուբլի։
- Եթե վախեցնող պատուհանը գրում է «վիրուս», մի՛ սեղմիր և նշված համարով մի՛ զանգիր։ Փակի՛ր և կանչի՛ր մեծահասակին։
- Եթե արդեն սեղմել ես, անմիջապես ասա՛։ Որքան շուտ, այնքան հեշտ է ուղղել, իսկ ազնիվ մարդու վրա չեն բարկանա։
~~~

~~~sim
sort
Վստահե՞լ, թե՞ փակել։
# Կարելի է վստահել | Փակիր
- Ուսուցչիդ հաղորդագրությունը դպրոցական համակարգում՝ տնային աշխատանքի մասին = 1
- Թարմացում պաշտոնական հավելվածների խանութից = 1
- Շահել ես։ Ուղարկիր ծնողիդ քարտի համարը = 2
- Անվճար մետաղադրամներ․ միայն գրիր գաղտնաբառդ = 2
- Գտնվել է 9 վիրուս։ Հիմա սեղմիր = 2
> Իսկական մրցանակը գաղտնաբառ չի խնդրում, իսկ իսկական պաշտպանությունը չի գոռում։
~~~

## Առաջադրանքներ

1. Մեծահասակի հետ գտի՛ր որևէ խորամանկ հաղորդագրություն և անվանի՛ր դրա կեռիկը։
2. Հորինի՛ր ծիծաղելի խորամանկ հաղորդագրություն, և թող դասընկերդ դրա մեջ երեք սխալ գտնի։
3. Տանը պայմանավորվե՛ք խաղերում գնումների կանոնի շուրջ։`,
    ru: `«Поздравляем! Ты миллионный посетитель! Нажми и получи телефон!» Следующий, кто откроет страницу, тоже будет миллионным. Никто так телефоны не раздаёт. Чего же они хотят? Твой пароль, деньги родителей или управление твоим устройством.

## Как устроена уловка

Почти у всех уловок один из четырёх крючков:

- **Радость**: приз, бесплатные монеты, редкий герой.
- **Страх**: «найден вирус!», «твой аккаунт удалят».
- **Спешка**: «только 5 минут».
- **Дружба**: «Привет! Проголосуй за меня, вот ссылка» — из украденного аккаунта друга.

Если от сообщения сердце бьётся быстрее, сначала убери руку с мышки. Потом думай.

## Проверь, как сыщик

1. Участвовал ли я в этом конкурсе? Если нет, как я мог выиграть?
2. Кто прислал? Позвони другу или спроси лично: «Это ты прислал?»
3. Чего хотят: пароль, код, карту, установить программу?

Если на третий вопрос ответ «да», закрывай.

## Игры и загрузки

«Генератор бесплатных монет» монет не даёт. Он крадёт аккаунты. Ставь игры только из официального магазина своего устройства и только с разрешения родителей. Большая зелёная кнопка «Скачать» на странной странице — часто реклама.

~~~sim
safety level=ask
- Никогда не плати картой или телефоном родителей без спроса, даже 1 рубль или 1 драм.
- Если страшное окно кричит «вирус!», не нажимай на него и не звони по номеру. Закрой и позови взрослого.
- Если уже нажал, сразу скажи. Чем раньше, тем легче исправить, а на честного человека не сердятся.
~~~

~~~sim
sort
Доверять или закрыть?
# Можно доверять | Закрой
- Сообщение учителя о домашнем задании в школьной системе = 1
- Обновление из официального магазина приложений = 1
- Ты выиграл! Пришли номер карты родителей = 2
- Бесплатные монеты: просто введи пароль = 2
- Найдено 9 вирусов! Нажми сейчас! = 2
> Настоящий приз не просит пароль, а настоящая защита не кричит.
~~~

## Задания

1. Вместе со взрослым найди сообщение-ловушку и назови её крючок.
2. Придумай смешную ловушку, а одноклассник пусть найдёт в ней три ошибки.
3. Договоритесь дома о правиле для покупок в играх.`,
  },
  [
    q(t("You won a competition you never entered. What does it mean?", "Շահել ես մրցույթում, որին երբեք չես մասնակցել։ Ի՞նչ է դա նշանակում։", "Ты выиграл в конкурсе, в котором не участвовал. Что это значит?"), [t("You are very lucky", "Շատ բախտավոր ես", "Тебе очень повезло"), t("It is a trick", "Խորամանկություն է", "Это уловка"), t("Your teacher entered you", "Ուսուցիչդ է գրանցել քեզ", "Тебя записал учитель"), t("The prize is small", "Մրցանակը փոքր է", "Приз маленький")], 1, t("Without taking part you can't win.", "Առանց մասնակցելու հնարավոր չէ շահել։", "Не участвуя, выиграть нельзя.")),
    q(t("A friend's account sends you a strange link. What is the best check?", "Ընկերոջդ հաշվից տարօրինակ հղում է եկել։ Ո՞րն է ստուգելու լավագույն ձևը։", "С аккаунта друга пришла странная ссылка. Как лучше проверить?"), [t("Open it and see", "Բացել և տեսնել", "Открыть и посмотреть"), t("Send it to the whole class", "Ուղարկել ամբողջ դասարանին", "Переслать всему классу"), t("Phone or ask the friend in person", "Զանգել կամ անձամբ հարցնել ընկերոջը", "Позвонить другу или спросить лично")], 2, t("The account may have been stolen.", "Հաշիվը կարող է գողացված լինել։", "Аккаунт могли украсть.")),
    q(t("A window shouts \"Virus! Call this number!\" What do you do?", "Պատուհանը գոռում է՝ «Վիրուս, զանգի՛ր այս համարով»։ Ի՞նչ ես անում։", "Окно кричит: «Вирус! Позвони по этому номеру!» Что ты сделаешь?"), [t("Close it and call an adult", "Փակում եմ և մեծահասակի կանչում", "Закрою и позову взрослого"), t("Call the number", "Զանգում եմ այդ համարով", "Позвоню по номеру"), t("Type in my password", "Գրում եմ գաղտնաբառս", "Введу свой пароль")], 0, t("Such windows want to frighten you into a mistake.", "Այսպիսի պատուհաններն ուզում են վախեցնել, որ սխալվես։", "Такие окна пугают, чтобы ты ошибся.")),
    match(t("Match the trick message to its hook.", "Միացրո՛ւ հաղորդագրությունն իր կեռիկին։", "Соедини сообщение с его крючком."), [
      [t("\"You won a tablet!\"", "«Պլանշետ ես շահել»", "«Ты выиграл планшет!»"), t("Joy", "Ուրախություն", "Радость")],
      [t("\"Your account will be deleted\"", "«Հաշիվդ կջնջվի»", "«Твой аккаунт удалят»"), t("Fear", "Վախ", "Страх")],
      [t("\"3 minutes left\"", "«Մնաց 3 րոպե»", "«Осталось 3 минуты»"), t("Hurry", "Շտապողականություն", "Спешка")],
    ]),
  ],
  30,
);

const kindOnline = lesson(
  "kind-online",
  ["Kindness online", "Բարությունը համացանցում", "Доброта в интернете"],
  {
    en: ["Write so that a joke doesn't hurt", "Tell a quarrel from bullying", "Help someone who is being hurt"],
    hy: ["Գրել այնպես, որ կատակը չցավեցնի", "Տարբերել վեճը հալածանքից", "Օգնել նրան, ում վիրավորում են"],
    ru: ["Писать так, чтобы шутка не ранила", "Отличать ссору от травли", "Помогать тому, кого обижают"],
  },
  {
    en: `When you say something unkind face to face, you see the other person's eyes fill with tears. On a screen you see only letters, so it is easier to hurt someone and not even notice.

## Why jokes go wrong

"You're so funny" can be praise or mockery: a chat has no voice and no smile. So:

- read your message again and imagine you **received** it;
- an emoji helps, but it doesn't cancel a hurtful word;
- when you are angry, write in a notebook, not in the chat. Answer tomorrow.

The simplest rule: **don't write what you wouldn't say aloud to the person's face.**

## A quarrel or bullying?

A **quarrel**: two people disagree, both are angry, then they make up. **Bullying**: one person or a group hurts the same person **again and again**, and it is hard for that person to stop it. Online this can be nasty comments, mocking pictures, a group made to laugh at someone, or leaving one classmate out on purpose. "It was just a joke" doesn't change anything if the other person isn't laughing.

## If you see it

You aren't a referee or a superhero, but you can do a lot:

1. Don't like, laugh or pass it on.
2. Write to the person who is hurt: "I'm with you. This isn't fair."
3. Tell a teacher or a parent. That isn't telling tales, it is help.

~~~sim
safety level=care
- If it is you who is being hurt: don't answer, save the messages, block the person and tell an adult.
- You haven't done anything to deserve it.
~~~

~~~sim
sort
Does this message help or hurt?
# Helps | Hurts
- Great drawing, how did you do the sky? = 1
- Come and play with us = 1
- I don't agree, and here is why = 1
- Nobody asked you = 2
- Let's all leave the chat except her = 2
- Look how he looks, ha-ha = 2
> You can disagree and still be kind: speak about the idea, not the person.
~~~

## If you were the one who hurt

It happens. Delete it, write or, better, say in person: "I'm sorry, I was wrong", and don't do it again.

## Practice

1. Rewrite "Your team plays terribly" so that it helps.
2. Write one kind, true comment to three people this week.
3. Make five rules for your class chat together.`,
    hy: `Երբ դեմ առ դեմ վատ բան ես ասում, տեսնում ես, թե ինչպես են դիմացինի աչքերը լցվում արցունքով։ Էկրանին միայն տառեր են, ուստի ավելի հեշտ է ցավեցնել մեկին և նույնիսկ չնկատել։

## Ինչո՞ւ են կատակները վատ ավարտվում

«Ինչ ծիծաղելի ես» խոսքը կարող է գովեստ լինել կամ ծաղր․ նամակագրությունը ո՛չ ձայն ունի, ո՛չ ժպիտ։ Ուրեմն՝

- նորից կարդա՛ գրածդ և պատկերացրո՛ւ, թե դու ես այն **ստացել**,
- էմոջին օգնում է, բայց ցավեցնող խոսքը չի ջնջում,
- երբ բարկացած ես, գրի՛ր տետրում, ոչ թե չատում։ Պատասխանի՛ր վաղը։

Ամենապարզ կանոնը․ **մի՛ գրիր այն, ինչ բարձրաձայն չէիր ասի մարդու երեսին**։

## Վե՞ճ, թե՞ հալածանք

**Վեճ**․ երկու մարդ համաձայն չեն, երկուսն էլ բարկացած են, հետո հաշտվում են։ **Հալածանք** (բուլինգ)․ մեկը կամ մի խումբ նույն մարդուն ցավեցնում է **կրկին ու կրկին**, և նրան դժվար է դա կանգնեցնել։ Համացանցում դա կարող է արտահայտվել վատ մեկնաբանություններով, ծաղրող նկարներով, մեկի վրա ծիծաղելու համար ստեղծված խմբով կամ դասընկերոջը դիտմամբ դուրս թողնելով։ «Պարզապես կատակ էր» խոսքը ոչինչ չի փոխում, եթե դիմացինը չի ծիծաղում։

## Եթե դա տեսնում ես

Դու ո՛չ մրցավար ես, ո՛չ գերհերոս, բայց շատ բան կարող ես անել․

1. Մի՛ հավանիր, մի՛ ծիծաղիր և մի՛ տարածիր։
2. Գրի՛ր նրան, ում ցավեցնում են․ «Ես քո կողքին եմ։ Սա արդար չէ»։
3. Պատմի՛ր ուսուցչիդ կամ ծնողիդ։ Դա մատնություն չէ, այլ օգնություն։

~~~sim
safety level=care
- Եթե քեզ են ցավեցնում․ մի՛ պատասխանիր, պահպանի՛ր հաղորդագրությունները, արգելափակի՛ր և ասա՛ մեծահասակին։
- Դու դրան արժանի որևէ բան չես արել։
~~~

~~~sim
sort
Այս հաղորդագրությունն օգնո՞ւմ է, թե՞ ցավեցնում։
# Օգնում է | Ցավեցնում է
- Հիանալի նկար է, երկինքն ինչպե՞ս ես արել = 1
- Արի մեզ հետ խաղա = 1
- Համաձայն չեմ, և ահա թե ինչու = 1
- Քեզ ոչ ոք չէր հարցնում = 2
- Բոլորս դուրս գանք չատից, բացի նրանից = 2
- Տեսեք, թե ինչ տեսք ունի, հա-հա = 2
> Կարելի է համաձայն չլինել և բարի մնալ․ խոսի՛ր մտքի, ոչ թե մարդու մասին։
~~~

## Եթե դու ես ցավեցրել

Պատահում է։ Ջնջի՛ր, գրի՛ր կամ, ավելի լավ է, անձամբ ասա՛․ «Ներո՛ղ եղիր, սխալ էի» և այլևս մի՛ կրկնիր։

## Առաջադրանքներ

1. «Ձեր թիմը սարսափելի է խաղում» նախադասությունը վերաշարադրի՛ր այնպես, որ օգնի։
2. Այս շաբաթ երեք հոգու մեկական բարի և ճշմարիտ մեկնաբանություն գրի՛ր։
3. Միասին կազմե՛ք դասարանի չատի հինգ կանոն։`,
    ru: `Когда говоришь обидное в лицо, видишь, как у человека наворачиваются слёзы. На экране только буквы, поэтому легче ранить и даже не заметить.

## Почему шутки не удаются

«Ну ты и смешной» может быть похвалой или насмешкой: у переписки нет ни голоса, ни улыбки. Поэтому:

- перечитай сообщение и представь, что ты его **получил**;
- смайлик помогает, но обидное слово не отменяет;
- когда злишься, пиши в тетрадь, а не в чат. Ответишь завтра.

Самое простое правило: **не пиши того, чего не сказал бы человеку в лицо.**

## Ссора или травля?

**Ссора**: двое не согласны, оба злятся, потом мирятся. **Травля** (буллинг): один или целая группа обижают одного и того же человека **снова и снова**, и ему трудно это остановить. В сети это злые комментарии, насмешливые картинки, группа, созданная, чтобы смеяться над кем-то, или одноклассник, которого нарочно не позвали. «Это просто шутка» ничего не меняет, если другому не смешно.

## Если ты это видишь

Ты не судья и не супергерой, но можешь многое:

1. Не ставь лайк, не смейся и не пересылай.
2. Напиши тому, кого обижают: «Я с тобой. Это нечестно».
3. Расскажи учителю или родителям. Это не ябедничество, а помощь.

~~~sim
safety level=care
- Если обижают тебя: не отвечай, сохрани сообщения, заблокируй обидчика и расскажи взрослому.
- Ты ничем этого не заслужил.
~~~

~~~sim
sort
Это сообщение помогает или ранит?
# Помогает | Ранит
- Классный рисунок, как ты сделал небо? = 1
- Приходи играть с нами = 1
- Я не согласен, и вот почему = 1
- Тебя никто не спрашивал = 2
- Давайте все выйдем из чата, кроме неё = 2
- Смотрите, как он выглядит, ха-ха = 2
> Можно не соглашаться и оставаться добрым: говори о мысли, а не о человеке.
~~~

## Если обидел ты

Бывает. Удали, напиши или, лучше, скажи лично: «Прости, я был неправ» — и больше так не делай.

## Задания

1. Перепиши фразу «Ваша команда играет ужасно» так, чтобы она помогала.
2. Напиши на этой неделе трём людям по одному доброму и честному комментарию.
3. Вместе придумайте пять правил для чата класса.`,
  },
  [
    q(t("What makes bullying different from a quarrel?", "Ինչո՞վ է հալածանքը տարբերվում վեճից։", "Чем травля отличается от ссоры?"), [t("It happens only online", "Միայն համացանցում է լինում", "Она бывает только в интернете"), t("Both sides enjoy it", "Երկու կողմն էլ հաճույք է ստանում", "Она нравится обеим сторонам"), t("It always ends in one day", "Միշտ մեկ օրում ավարտվում է", "Она всегда кончается за день"), t("The same person is hurt again and again", "Նույն մարդուն ցավեցնում են կրկին ու կրկին", "Одного и того же человека обижают снова и снова")], 3, t("Repetition and unequal strength are the signs.", "Նշաններն են կրկնվելը և ուժերի անհավասարությունը։", "Признаки — повторение и неравные силы.")),
    q(t("You are very angry with a friend's message. What is wisest?", "Ընկերոջդ հաղորդագրությունից շատ ես բարկացել։ Ո՞րն է ամենախելամիտը։", "Ты очень разозлился на сообщение друга. Что разумнее всего?"), [t("Wait and answer when you are calm", "Սպասել և պատասխանել հանգստանալուց հետո", "Подождать и ответить, когда успокоишься"), t("Answer at once in capital letters", "Անմիջապես պատասխանել մեծատառերով", "Сразу ответить большими буквами"), t("Post the message for everyone to see", "Հրապարակել նամակը, որ բոլորը տեսնեն", "Выложить сообщение, чтобы все увидели")], 0, t("Angry messages can't be taken back.", "Բարկացած գրածդ հետ չես վերցնի։", "Злые слова назад не вернёшь.")),
    q(t("Classmates made a group to laugh at a girl. How can you help?", "Դասընկերներդ խումբ են ստեղծել մի աղջկա վրա ծիծաղելու համար։ Ինչպե՞ս կարող ես օգնել։", "Одноклассники создали группу, чтобы смеяться над девочкой. Как ты можешь помочь?"), [t("Join to see what they write", "Միանալ՝ տեսնելու, թե ինչ են գրում", "Вступить и посмотреть, что пишут"), t("Support her and tell an adult", "Աջակցել նրան և ասել մեծահասակին", "Поддержать её и рассказать взрослому"), t("Say it isn't your business", "Ասել, որ քո գործը չէ", "Сказать, что это не твоё дело")], 1, t("One person at your side makes a big difference.", "Կողքիդ կանգնած մեկ մարդն էլ շատ բան է փոխում։", "Даже один человек рядом многое меняет.")),
    q(t("Which comment disagrees politely?", "Ո՞ր մեկնաբանությունն է քաղաքավարի անհամաձայնություն հայտնում։", "Какой комментарий вежливо выражает несогласие?"), [t("Only a fool could think so", "Միայն հիմարը կարող է այդպես մտածել", "Так думать может только глупец"), t("Be quiet", "Լռի՛ր", "Помолчи"), t("I see it another way, because the book says…", "Ես այլ կերպ եմ կարծում, որովհետև գրքում ասված է…", "Я думаю иначе, потому что в книге сказано…")], 2, t("It gives a reason and doesn't attack the person.", "Այն պատճառ է բերում և մարդուն չի վիրավորում։", "Он приводит довод и не задевает человека.")),
  ],
  30,
);

const screenTime = lesson(
  "screen-time",
  ["You are the boss of the screen", "Էկրանի տերը դու ես", "Ты хозяин экрана"],
  {
    en: ["Notice how apps keep your attention", "Plan breaks and screen-free times", "Protect sleep, eyes and posture"],
    hy: ["Նկատել, թե ինչպես են հավելվածները պահում ուշադրությունդ", "Պլանավորել դադարներ և առանց էկրանի ժամեր", "Պահպանել քունը, աչքերն ու կեցվածքը"],
    ru: ["Замечать, как приложения удерживают внимание", "Планировать перерывы и время без экрана", "Беречь сон, глаза и осанку"],
  },
  {
    en: `"One more video", and then it is an hour later. Has this happened to you? It isn't because you are weak. Apps are built so that it is hard to leave.

## How they hold you

- **Autoplay**: the next video starts by itself.
- **Endless feed**: there is no last page, so there is no natural place to stop.
- **Daily gifts**: "come every day or you lose your streak".
- **Notifications**: a red dot that asks to be opened.

When you know the trick, you can turn it off: switch off autoplay and unnecessary notifications.

## Screens are different

An hour of drawing in an app, a video call with Grandma and an hour of random clips aren't the same. Ask yourself two questions: "**What did I get from it?**" and "**What did I not do because of it?**" If the answer to the second is sleep, homework, friends or a walk, it is time to change something.

## Rules that work

1. Decide **before** you start: "two episodes" or "30 minutes". Set a timer.
2. Every 20 minutes or so look out of the window at something far away, blink and stretch.
3. No screens during meals and in the hour before bed. The phone sleeps in another room.
4. First things that matter, then the game.

~~~sim
safety level=care
- Never look at a phone while crossing a road or on a bicycle.
- If your eyes hurt or your head aches, stop and tell an adult.
- If you get very angry or sad whenever you have to stop, talk about it with your parents. It can be helped.
~~~

~~~sim
sort
Does it help you rule the screen, or does the screen rule you?
# I rule | The screen rules
- I set a timer before the game = 1
- Notifications from games are off = 1
- I choose what to watch, then switch it off = 1
- I check the phone in the middle of the night = 2
- The next video plays itself, again and again = 2
> A tool waits until you need it. If it calls you, it wants something.
~~~

## Practice

1. Guess how long you use the phone a day, then check it in the settings.
2. Spend one evening with the family without screens. What did you do?
3. Write a list of ten things to do when you are bored. No screens allowed!`,
    hy: `«Եվս մեկ տեսանյութ», և հանկարծ անցել է մեկ ժամ։ Պատահե՞լ է քեզ հետ։ Պատճառն այն չէ, որ թույլ ես։ Հավելվածներն այնպես են ստեղծված, որ դժվար լինի դուրս գալ։

## Ինչպե՞ս են դրանք քեզ պահում

- **Ինքնամիացում**․ հաջորդ տեսանյութն ինքն է սկսվում։
- **Անվերջ հոսք**․ վերջին էջ չկա, ուրեմն կանգ առնելու հարմար տեղ էլ չկա։
- **Ամենօրյա նվերներ**․ «արի՛ ամեն օր, այլապես կկորցնես շարքդ»։
- **Ծանուցումներ**․ կարմիր կետ, որը խնդրում է՝ «բացի՛ր ինձ»։

Երբ գիտես հնարքը, կարող ես անջատել այն․ անջատի՛ր ինքնամիացումը և ավելորդ ծանուցումները։

## Էկրանը տարբեր է լինում

Մեկ ժամ հավելվածում նկարելը, տատիկի հետ տեսազանգը և մեկ ժամ պատահական հոլովակներ դիտելը նույնը չեն։ Տո՛ւր քեզ երկու հարց․ «**Ի՞նչ ստացա դրանից**» և «**Ի՞նչ չարեցի դրա պատճառով**»։ Եթե երկրորդի պատասխանը քունն է, դասերը, ընկերները կամ զբոսանքը, ժամանակն է մի բան փոխելու։

## Արդյունավետ կանոններ

1. Որոշի՛ր **սկսելուց առաջ**․ «երկու սերիա» կամ «30 րոպե»։ Միացրո՛ւ ժամաչափը։
2. Մոտավորապես ամեն 20 րոպեն մեկ պատուհանից նայի՛ր հեռու մի կետի, թարթի՛ր աչքերդ և ձգվի՛ր։
3. Ուտելիս և քնելուց մեկ ժամ առաջ՝ առանց էկրանի։ Հեռախոսը քնում է ուրիշ սենյակում։
4. Նախ կարևոր գործերը, հետո՝ խաղը։

~~~sim
safety level=care
- Երբեք հեռախոսին մի՛ նայիր փողոցն անցնելիս կամ հեծանիվ վարելիս։
- Եթե աչքերդ կամ գլուխդ ցավում է, կա՛նգ առ և ասա՛ մեծահասակին։
- Եթե ամեն անգամ անջատելիս շատ ես բարկանում կամ տխրում, խոսի՛ր ծնողներիդ հետ։ Այդ հարցում քեզ կարող են օգնել։
~~~

~~~sim
sort
Դո՞ւ ես կառավարում էկրանը, թե՞ էկրանը՝ քեզ։
# Ես եմ կառավարում | Էկրանն է կառավարում
- Խաղից առաջ միացնում եմ ժամաչափը = 1
- Խաղերի ծանուցումներն անջատած են = 1
- Ընտրում եմ, թե ինչ դիտել, հետո անջատում եմ = 1
- Գիշերվա կեսին ստուգում եմ հեռախոսը = 2
- Հաջորդ տեսանյութն ինքն է միանում՝ կրկին ու կրկին = 2
> Գործիքը սպասում է, մինչև քեզ պետք գա։ Եթե ինքն է կանչում, ուրեմն մի բան է ուզում։
~~~

## Առաջադրանքներ

1. Գուշակի՛ր, թե օրական որքան ես օգտվում հեռախոսից, հետո ստուգի՛ր կարգավորումներում։
2. Մեկ երեկո ընտանիքիդ հետ անցկացրո՛ւ առանց էկրանի։ Ի՞նչ արեցիք։
3. Կազմի՛ր տասը զբաղմունքի ցուցակ ձանձրալի պահերի համար։ Առանց էկրանի։`,
    ru: `«Ещё одно видео» — и вдруг прошёл час. Бывало? Дело не в том, что ты слабый. Приложения устроены так, чтобы из них было трудно уйти.

## Как они тебя держат

- **Автозапуск**: следующее видео включается само.
- **Бесконечная лента**: последней страницы нет, а значит, нет и удобного места остановиться.
- **Ежедневные подарки**: «заходи каждый день, а то потеряешь серию».
- **Уведомления**: красная точка, которая просит её открыть.

Когда знаешь уловку, её можно выключить: отключи автозапуск и лишние уведомления.

## Экран бывает разным

Час рисования в приложении, видеозвонок бабушке и час случайных роликов — не одно и то же. Задай себе два вопроса: «**Что мне это дало?**» и «**Чего я из-за этого не сделал?**» Если ответ на второй — сон, уроки, друзья или прогулка, пора что-то менять.

## Правила, которые работают

1. Решай **до начала**: «две серии» или «30 минут». Поставь таймер.
2. Примерно каждые 20 минут смотри в окно на что-то далёкое, поморгай и потянись.
3. За едой и за час до сна — без экранов. Телефон спит в другой комнате.
4. Сначала важное, потом игра.

~~~sim
safety level=care
- Никогда не смотри в телефон, когда переходишь дорогу или едешь на велосипеде.
- Если болят глаза или голова, остановись и скажи взрослому.
- Если каждый раз, когда надо выключить, ты сильно злишься или грустишь, поговори с родителями. С этим можно помочь.
~~~

~~~sim
sort
Ты управляешь экраном или экран тобой?
# Управляю я | Управляет экран
- Ставлю таймер перед игрой = 1
- Уведомления от игр выключены = 1
- Выбираю, что посмотреть, а потом выключаю = 1
- Проверяю телефон посреди ночи = 2
- Следующее видео включается само, снова и снова = 2
> Инструмент ждёт, пока понадобится. Если он зовёт сам, ему что-то нужно.
~~~

## Задания

1. Угадай, сколько времени в день ты проводишь в телефоне, и проверь в настройках.
2. Проведите один вечер всей семьёй без экранов. Чем вы занимались?
3. Составь список из десяти дел на случай скуки. Без экранов!`,
  },
  [
    q(t("Why does an endless feed make it hard to stop?", "Ինչո՞ւ է անվերջ հոսքը խանգարում կանգ առնել։", "Почему из-за бесконечной ленты трудно остановиться?"), [t("The phone becomes heavier", "Հեռախոսը ծանրանում է", "Телефон становится тяжелее"), t("There is no natural ending", "Բնական ավարտ չկա", "У неё нет естественного конца"), t("It is always educational", "Այն միշտ ուսուցողական է", "Она всегда учит полезному")], 1, t("A book has a last page; a feed doesn't.", "Գիրքը վերջին էջ ունի, հոսքը՝ ոչ։", "У книги есть последняя страница, у ленты нет.")),
    q(t("When is it best to decide how long you will play?", "Ե՞րբ է ամենից լավ որոշել, թե որքան ես խաղալու։", "Когда лучше решить, сколько ты будешь играть?"), [t("When your parents get angry", "Երբ ծնողներդ բարկանան", "Когда родители рассердятся"), t("After the third hour", "Երրորդ ժամից հետո", "После третьего часа"), t("Before you start", "Սկսելուց առաջ", "До начала"), t("Never", "Երբեք", "Никогда")], 2, t("Before the game it is easier to think calmly.", "Խաղից առաջ ավելի հեշտ է հանգիստ մտածել։", "До игры легче подумать спокойно.")),
    q(t("Where is the best place for a phone at night?", "Որտե՞ղ է հեռախոսի լավագույն տեղը գիշերը։", "Где лучше всего оставить телефон на ночь?"), [t("In another room", "Ուրիշ սենյակում", "В другой комнате"), t("Under the pillow", "Բարձի տակ", "Под подушкой"), t("In your hand", "Ձեռքիդ մեջ", "В руке")], 0, t("Nothing wakes you up, and you sleep better.", "Ոչինչ քեզ չի արթնացնում, և ավելի լավ ես քնում։", "Ничто тебя не будит, и сон крепче.")),
    q(t("Which setting helps you decide for yourself when to stop watching?", "Ո՞ր կարգավորումն է օգնում ինքնուրույն որոշել, թե երբ դադարել դիտելը։", "Какая настройка помогает самому решать, когда перестать смотреть?"), [t("Louder sound", "Ավելի բարձր ձայն", "Громче звук"), t("A brighter screen", "Ավելի պայծառ էկրան", "Ярче экран"), t("More notifications", "Ավելի շատ ծանուցումներ", "Больше уведомлений"), t("Autoplay switched off", "Անջատված ինքնամիացում", "Выключенный автозапуск")], 3, t("Then each new video is your own choice.", "Այդ դեպքում ամեն նոր տեսանյութ քո ընտրությունն է։", "Тогда каждое новое видео — твой выбор.")),
  ],
  30,
);

const upsetOnline = lesson(
  "when-something-upsets-you",
  ["When something online upsets you", "Երբ համացանցում ինչ-որ բան քեզ վշտացնում է", "Когда в сети что-то расстроило"],
  {
    en: ["Know the first three steps", "Choose an adult to tell and find the words", "Know the help lines in Armenia and Russia"],
    hy: ["Իմանալ առաջին երեք քայլը", "Ընտրել մեծահասակի և գտնել խոսքերը", "Իմանալ օգնության գծերը Հայաստանում և Ռուսաստանում"],
    ru: ["Знать первые три шага", "Выбрать взрослого и найти слова", "Знать телефоны помощи в Армении и России"],
  },
  {
    en: `A frightening video, a cruel message, a picture you didn't want to see. It can happen to anyone, even to careful people. You haven't done anything wrong, and you don't have to deal with it alone.

## The first three steps

1. **Close it or turn away.** Turn the screen over, close the tab. You don't have to watch to the end.
2. **Breathe.** Breathe in slowly, count to four, breathe out slowly. Drink some water, look around the room.
3. **Tell an adult.** Today, not "some day".

If a nasty message was sent to you, take a screenshot before closing it, so that an adult can report it. If it is a picture of a child without clothes, don't copy it or send it to anyone: call an adult to the screen at once.

## How to begin the talk

The first sentence is the hardest. Borrow one:

- "I saw something online and I can't stop thinking about it."
- "I'm afraid you'll be angry, but I need help."
- "Can we talk alone for five minutes?"

If the first adult is busy or doesn't understand, go to another: a grandparent, an aunt or uncle, your class teacher, the school psychologist. Keep telling until someone helps.

## Help lines

| Country | Who to call |
|---|---|
| Armenia | Child protection hotline **0800 61 111**; CyberChat for problems online **055 228 811** |
| Russia | Children's helpline **8-800-2000-122**, or **124** from a mobile: free and anonymous |
| Danger right now, both countries | **112** |

You can call even if the problem seems small. The people there are used to listening to children.

~~~sim
safety level=care
- If someone threatens you or tells you to hurt yourself, go to an adult immediately or call 112.
- "Challenges" that ask you to do something dangerous aren't games. Refuse and tell an adult.
~~~

~~~sim
sort
What helps when something online has upset you?
# Helps | Doesn't help
- Closing the page = 1
- Talking to an adult you trust = 1
- Going for a walk or playing with a friend = 1
- Watching it again and again = 2
- Keeping quiet because you are ashamed = 2
- Sending it to a friend to scare them = 2
> A fear that you share gets smaller.
~~~

## Practice

1. Write the names and phone numbers of three adults you trust.
2. Save a help line in your phone.
3. Practise the first sentence aloud with a friend.`,
    hy: `Վախեցնող տեսանյութ, դաժան հաղորդագրություն, նկար, որը չէիր ուզում տեսնել։ Դա կարող է պատահել ամեն մեկի հետ, նույնիսկ զգույշ մարդու։ Դու ոչ մի վատ բան չես արել և պարտավոր չես մենակ հաղթահարել դա։

## Առաջին երեք քայլը

1. **Փակի՛ր կամ շրջվի՛ր։** Շո՛ւռ տուր էկրանը, փակի՛ր էջը։ Մինչև վերջ նայելու կարիք չկա։
2. **Շո՛ւնչ քաշիր։** Դանդաղ ներս շնչի՛ր, հաշվի՛ր մինչև չորսը, դանդաղ արտաշնչի՛ր։ Ջո՛ւր խմիր, նայի՛ր շուրջդ։
3. **Ասա՛ մեծահասակին։** Այսօր, ոչ թե «մի օր»։

Եթե վատ հաղորդագրությունն ուղարկել են քեզ, փակելուց առաջ սքրինշոթ արա՛, որպեսզի մեծահասակը կարողանա բողոքել։ Եթե դա առանց հագուստի երեխայի նկար է, մի՛ պատճենիր և ոչ ոքի մի՛ ուղարկիր․ անմիջապես մեծահասակի կանչի՛ր էկրանի մոտ։

## Ինչպե՞ս սկսել խոսակցությունը

Ամենադժվարն առաջին նախադասությունն է։ Վերցրո՛ւ սրանցից մեկը․

- «Համացանցում մի բան տեսա և չեմ կարողանում մոռանալ»։
- «Վախենում եմ, որ կբարկանաս, բայց ինձ օգնություն է պետք»։
- «Կարո՞ղ ենք հինգ րոպե առանձին խոսել»։

Եթե առաջին մեծահասակը զբաղված է կամ չի հասկանում, դիմի՛ր ուրիշին՝ տատիկիդ կամ պապիկիդ, մորաքրոջդ կամ հորեղբորդ, դասղեկիդ, դպրոցի հոգեբանին։ Պատմի՛ր այնքան, մինչև մեկն օգնի։

## Օգնության գծեր

| Երկիր | Ո՞ւր զանգել |
|---|---|
| Հայաստան | Երեխաների պաշտպանության թեժ գիծ՝ **0800 61 111**, CyberChat՝ համացանցի խնդիրների համար՝ **055 228 811** |
| Ռուսաստան | Մանկական վստահության հեռախոս՝ **8-800-2000-122** կամ բջջայինից՝ **124**, անվճար և անանուն |
| Հիմա վտանգ կա՝ երկու երկրում էլ | **112** |

Կարող ես զանգել, նույնիսկ եթե խնդիրը փոքր է թվում։ Այնտեղի մարդիկ սովոր են լսել երեխաներին։

~~~sim
safety level=care
- Եթե մեկը սպառնում է քեզ կամ ասում է, որ քեզ վնասես, անմիջապես գնա՛ մեծահասակի մոտ կամ զանգի՛ր 112։
- «Չելենջները», որոնք վտանգավոր բան են պահանջում, խաղ չեն։ Հրաժարվի՛ր և ասա՛ մեծահասակին։
~~~

~~~sim
sort
Ի՞նչն է օգնում, երբ համացանցում ինչ-որ բան քեզ վշտացրել է։
# Օգնում է | Չի օգնում
- Փակել էջը = 1
- Խոսել վստահելի մեծահասակի հետ = 1
- Զբոսնել կամ խաղալ ընկերոջ հետ = 1
- Կրկին ու կրկին նայել = 2
- Լռել, որովհետև ամաչում ես = 2
- Ուղարկել ընկերոջդ, որ վախենա = 2
> Երբ վախդ կիսում ես մեկի հետ, այն փոքրանում է։
~~~

## Առաջադրանքներ

1. Գրի՛ր երեք վստահելի մեծահասակի անուն և հեռախոսահամար։
2. Հեռախոսիդ մեջ պահպանի՛ր օգնության գծի համարը։
3. Ընկերոջդ հետ բարձրաձայն փորձի՛ր առաջին նախադասությունը։`,
    ru: `Страшное видео, жестокое сообщение, картинка, которую ты не хотел видеть. Это может случиться с каждым, даже с осторожным. Ты не сделал ничего плохого и не обязан справляться один.

## Первые три шага

1. **Закрой или отвернись.** Переверни экран, закрой вкладку. Досматривать до конца не нужно.
2. **Дыши.** Медленно вдохни, посчитай до четырёх, медленно выдохни. Выпей воды, оглядись вокруг.
3. **Расскажи взрослому.** Сегодня, а не «когда-нибудь».

Если злое сообщение прислали тебе, перед тем как закрыть, сделай скриншот, чтобы взрослый мог пожаловаться. Если это изображение ребёнка без одежды, не копируй и никому не отправляй: сразу позови взрослого к экрану.

## Как начать разговор

Труднее всего первая фраза. Возьми готовую:

- «Я увидел кое-что в интернете и не могу перестать об этом думать».
- «Боюсь, что ты рассердишься, но мне нужна помощь».
- «Можно поговорить с тобой пять минут наедине?»

Если первый взрослый занят или не понял, иди к другому: бабушке или дедушке, тёте или дяде, классному руководителю, школьному психологу. Рассказывай, пока кто-нибудь не поможет.

## Телефоны помощи

| Страна | Куда звонить |
|---|---|
| Армения | Горячая линия защиты детей **0800 61 111**; CyberChat, если проблема в сети, **055 228 811** |
| Россия | Детский телефон доверия **8-800-2000-122** или **124** с мобильного: бесплатно и анонимно |
| Опасность прямо сейчас, обе страны | **112** |

Звонить можно, даже если проблема кажется маленькой. Там привыкли слушать детей.

~~~sim
safety level=care
- Если кто-то угрожает тебе или велит навредить себе, сразу иди к взрослому или звони 112.
- «Челленджи», которые требуют сделать что-то опасное, — это не игра. Откажись и расскажи взрослому.
~~~

~~~sim
sort
Что помогает, когда в сети что-то расстроило?
# Помогает | Не помогает
- Закрыть страницу = 1
- Поговорить со взрослым, которому доверяешь = 1
- Погулять или поиграть с другом = 1
- Пересматривать снова и снова = 2
- Молчать, потому что стыдно = 2
- Отправить другу, чтобы он испугался = 2
> Когда делишься страхом, он становится меньше.
~~~

## Задания

1. Запиши имена и телефоны трёх взрослых, которым доверяешь.
2. Сохрани в телефоне номер линии помощи.
3. Потренируйся с другом произносить первую фразу вслух.`,
  },
  [
    q(t("You accidentally opened a very frightening video. What do you do first?", "Պատահաբար շատ վախեցնող տեսանյութ ես բացել։ Ի՞նչ ես անում առաջինը։", "Ты случайно открыл очень страшное видео. Что сделать сначала?"), [t("Watch it to the end", "Նայում եմ մինչև վերջ", "Досмотреть до конца"), t("Close it", "Փակում եմ", "Закрыть"), t("Send it to the class chat", "Ուղարկում եմ դասարանի չատ", "Отправить в чат класса")], 1, t("You may stop at any moment.", "Կարող ես ցանկացած պահի դադարել։", "Перестать можно в любой момент.")),
    q(t("You told one adult and they didn't take it seriously. What next?", "Պատմեցիր մի մեծահասակի, բայց նա լուրջ չընդունեց։ Ի՞նչ ես անում հետո։", "Ты рассказал взрослому, а он не принял это всерьёз. Что дальше?"), [t("Never speak of it again", "Այլևս երբեք չեմ խոսում դրա մասին", "Больше никогда об этом не говорить"), t("Decide it was my fault", "Որոշում եմ, որ ես եմ մեղավոր", "Решить, что виноват сам"), t("Answer the offender in the same way", "Վիրավորողին նույն կերպ եմ պատասխանում", "Ответить обидчику тем же"), t("Tell another adult, or call a help line", "Պատմում եմ ուրիշ մեծահասակի կամ զանգում օգնության գիծ", "Рассказать другому взрослому или позвонить на линию помощи")], 3, t("Keep telling until someone helps.", "Պատմի՛ր այնքան, մինչև մեկն օգնի։", "Рассказывай, пока кто-нибудь не поможет.")),
    q(t("Which number do you call if there is danger right now?", "Ո՞ր համարով ես զանգում, եթե հենց հիմա վտանգ կա։", "По какому номеру звонить, если опасность прямо сейчас?"), [t("112", "112", "112"), t("The number from an advert", "Գովազդի համարով", "По номеру из рекламы"), t("A classmate's number", "Դասընկերոջ համարով", "Однокласснику")], 0, t("112 is the emergency number.", "112-ն արտակարգ իրավիճակների համարն է։", "112 — номер экстренной помощи.")),
    q(t("Someone in a chat dares you to do a dangerous \"challenge\". What is brave?", "Չատում մեկը քեզ վտանգավոր «չելենջի» է հրավիրում։ Ի՞նչն է իսկական քաջությունը։", "В чате тебя подбивают на опасный «челлендж». Что по-настоящему смело?"), [t("Doing it quickly", "Արագ անել", "Быстро выполнить"), t("Asking a younger child to do it", "Խնդրել, որ փոքր երեխան անի", "Попросить младшего"), t("Refusing and telling an adult", "Հրաժարվել և ասել մեծահասակին", "Отказаться и рассказать взрослому")], 2, t("Your health is worth more than likes.", "Առողջությունդ ավելի թանկ է, քան հավանումները։", "Здоровье дороже лайков.")),
  ],
  30,
);

export const cyberGrade5: CourseSeed = {
  subject: "cyber",
  grade: 5,
  title: t("Digital safety · Grade 5: safe and kind online", "Թվային անվտանգություն · 5-րդ դասարան․ ապահով և բարի համացանցում", "Цифровая безопасность · 5 класс: безопасно и по-доброму"),
  description: t(
    "An experimental course: passwords, personal data, photos, strangers, tricks, kindness, screen time and what to do when something upsets you.",
    "Փորձարարական դասընթաց․ գաղտնաբառեր, անձնական տվյալներ, լուսանկարներ, անծանոթներ, խորամանկություններ, բարություն, էկրանի ժամանակ և ինչ անել, երբ ինչ-որ բան քեզ վշտացնում է։",
    "Экспериментальный курс: пароли, личные данные, фотографии, незнакомцы, уловки, доброта, экранное время и что делать, если что-то расстроило.",
  ),
  curriculumNotes: {
    armenia: t(
      "Not a separate school subject. The topics support lessons on digital literacy and computer science.",
      "Առանձին դպրոցական առարկա չէ։ Թեմաները լրացնում են թվային գրագիտության և համակարգչային գիտության դասերը։",
      "Не отдельный школьный предмет. Темы дополняют уроки цифровой грамотности и информатики.",
    ),
    russia: t(
      "Not a separate compulsory subject here. The topics support computer science lessons and class talks about safety.",
      "Այստեղ առանձին պարտադիր առարկա չէ։ Թեմաները լրացնում են ինֆորմատիկայի դասերն ու անվտանգության մասին դասղեկի զրույցները։",
      "Не отдельный обязательный предмет. Темы дополняют информатику и классные часы о безопасности.",
    ),
  },
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    {
      title: t("My keys and my data", "Իմ բանալիներն ու տվյալները", "Мои ключи и мои данные"),
      summary: t("Make a good password, keep personal data private and ask before posting photos.", "Հորինել լավ գաղտնաբառ, պահպանել անձնական տվյալները և հարցնել՝ նախքան լուսանկար հրապարակելը։", "Придумать хороший пароль, беречь личные данные и спрашивать, прежде чем выложить фото."),
      lessons: [strongPasswords, personalData, photosPermission],
    },
    {
      title: t("People online", "Մարդիկ համացանցում", "Люди в сети"),
      summary: t("Recognise dangerous strangers and tricks, and write kindly.", "Ճանաչել վտանգավոր անծանոթներին և խորամանկությունները և բարի գրել։", "Узнавать опасных незнакомцев и уловки и писать по-доброму."),
      lessons: [strangersOnline, trickyOffers, kindOnline],
    },
    {
      title: t("Taking care of yourself", "Հոգ տանել քո մասին", "Забота о себе"),
      summary: t("Rule your screen time and know who helps when something upsets you.", "Կառավարել էկրանի ժամանակը և իմանալ, թե ով կօգնի, երբ ինչ-որ բան քեզ վշտացնում է։", "Управлять экранным временем и знать, кто поможет, если что-то расстроило."),
      lessons: [screenTime, upsetOnline],
    },
  ],
};
