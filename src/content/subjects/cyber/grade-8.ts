import { lesson, order, q, t, type CourseSeed } from "../../types";

/*
 * Checked 24 December 2026:
 *   phishing signs, "a padlock is not proof": fincult.info (Bank of Russia), cbr.ru/faq/information_security
 *   passwords and codes: NIST SP 800-63B-4
 *   voice clones, code word: consumer.ftc.gov
 *   personal data, Armenia: Law HO-49-N, a parent consents for a child under 16 (dlapiperdataprotection.com, armenian-lawyer.com)
 *   photos, Russia: Civil Code art. 152.1 (consent of the person in the photo), consultant.ru
 *   copyright term, life + 70 years: Armenia, Law on Copyright 2006 (Chambers guide); Russia, Civil Code art. 1281
 *   insults and slander, Russia: Code of Administrative Offences art. 5.61, Criminal Code art. 128.1, private life art. 137;
 *     Armenia: Civil Code art. 19 and 1087.1 (arlis.am, concourt.am DCC-997). No separate cyberbullying law was found for Armenia.
 *   help lines: see grade-5.ts
 */

const phishing = lesson(
  "phishing",
  ["Phishing: bait for your data", "Ֆիշինգ․ խայծ քո տվյալների համար", "Фишинг: наживка для твоих данных"],
  {
    en: ["Read a web address correctly", "Recognise phishing in mail, chats and QR codes", "Act quickly after a mistake"],
    hy: ["Ճիշտ կարդալ կայքի հասցեն", "Ճանաչել ֆիշինգը նամակներում, չատերում և QR կոդերում", "Սխալից հետո արագ գործել"],
    ru: ["Правильно читать адрес сайта", "Узнавать фишинг в письмах, чатах и QR-кодах", "Быстро действовать после ошибки"],
  },
  {
    en: `Most accounts aren't "hacked" by a genius in a dark room. The owner types the password into a false page. This is **phishing**: a message pretends to come from a bank, a school, a game or a friend and leads you to a trap.

~~~sim
diagram phish
~~~

## Read the address from right to left

Take **login.bank.example.com**. The site's owner is written just before the first single slash, at the end: **example.com**. Everything to the left can be invented, so the word "bank" there means nothing.

- bank.am → the owner is bank.am
- bank.am.prize-win.com → the owner is prize-win.com, a stranger
- bamk.am → one letter is different

The padlock and https only mean that the connection is encrypted. Criminals have padlocks too. A padlock doesn't prove honesty.

## Bait of all kinds

- **Mail or SMS**: "Your parcel is held, pay 200 dram."
- **A friend's stolen account**: "Vote for my sister", "Is this you in the video?"
- **A QR code** stuck over the real one: check the address before you open it.
- **A code request**: "I sent you a code by mistake, tell me the numbers." That is the key to your own account.

## The safe habit

Don't follow the link. Open the app or type the address yourself. If the news is true, you will see it there too.

~~~sim
sort
Whose site is it: the real shop.am or a stranger's?
# The real shop.am | A stranger's
- shop.am/sale = 1
- help.shop.am = 1
- shop.am.gift-line.com = 2
- shop-am.info = 2
- sh0p.am = 2
> Look at the part right before the first single slash.
~~~

## If you typed it in

~~~sim
safety level=care
- Change the password at once from the real site, and everywhere you used the same one.
- Press "log out of all devices" and turn on two-step login.
- If a card was involved, your parents must phone the bank immediately.
- Warn friends if messages may have gone out in your name. A fast confession is worth more than pride.
~~~

## Practice

1. Find the owner in: mail.google.com, google.com.win-now.net.
2. Look at three messages in your spam and name the bait.
3. Explain to a grandparent why the padlock isn't enough.`,
    hy: `Հաշիվների մեծ մասը մութ սենյակում նստած հանճարը չի «կոտրում»։ Գաղտնաբառը կեղծ էջում գրում է հենց տերը։ Սա **ֆիշինգն** է․ հաղորդագրությունը ձևանում է, թե բանկից, դպրոցից, խաղից կամ ընկերոջից է, և տանում է դեպի թակարդ։

~~~sim
diagram phish
~~~

## Հասցեն կարդա՛ աջից ձախ

Վերցնենք **login.bank.example.com** հասցեն։ Կայքի տերը գրված է վերջում՝ առաջին մեկական շեղ գծից անմիջապես առաջ․ **example.com**։ Դրանից ձախ եղած ամեն ինչ կարելի է հորինել, ուստի այնտեղ «bank» բառը ոչինչ չի նշանակում։

- bank.am → տերը bank.am-ն է
- bank.am.prize-win.com → տերը prize-win.com-ն է՝ մի անծանոթ
- bamk.am → մեկ տառը տարբերվում է

Կողպեքի նշանը և https-ը նշանակում են միայն, որ կապը գաղտնագրված է։ Հանցագործներն էլ կողպեք ունեն։ Կողպեքն ազնվության ապացույց չէ։

## Տարբեր խայծեր

- **Նամակ կամ SMS**․ «ձեր ծանրոցը պահված է, վճարեք 200 դրամ»։
- **Ընկերոջ գողացված հաշիվ**․ «քվեարկի՛ր քրոջս օգտին», «տեսանյութում դո՞ւ ես»։
- **QR կոդ**՝ փակցված իսկականի վրա․ բացելուց առաջ ստուգի՛ր հասցեն։
- **Կոդի խնդրանք**․ «սխալմամբ քեզ կոդ եմ ուղարկել, թվերն ասա»։ Դա քո իսկ հաշվի բանալին է։

## Ապահով սովորություն

Մի՛ անցիր հղումով։ Բացի՛ր հավելվածը կամ հասցեն ինքդ գրի՛ր։ Եթե լուրը ճիշտ է, այնտեղ էլ կտեսնես այն։

~~~sim
sort
Ո՞ւմն է կայքը՝ իսկական shop.am-ի՞նը, թե՞ անծանոթինը։
# Իսկական shop.am | Անծանոթի
- shop.am/sale = 1
- help.shop.am = 1
- shop.am.gift-line.com = 2
- shop-am.info = 2
- sh0p.am = 2
> Նայի՛ր առաջին մեկական շեղ գծից անմիջապես առաջ գրված մասին։
~~~

## Եթե արդեն գրել ես

~~~sim
safety level=care
- Անմիջապես փոխի՛ր գաղտնաբառն իսկական կայքում և բոլոր այն տեղերում, որտեղ նույնն ես օգտագործել։
- Սեղմի՛ր «դուրս գալ բոլոր սարքերից» և միացրո՛ւ երկքայլ մուտքը։
- Եթե խոսքը քարտի մասին է, ծնողներդ պետք է անմիջապես զանգեն բանկ։
- Զգուշացրո՛ւ ընկերներիդ, եթե քո անունից հաղորդագրություններ կարող էին գնալ։ Արագ խոստովանությունն ավելի արժեքավոր է, քան հպարտությունը։
~~~

## Առաջադրանքներ

1. Գտի՛ր տիրոջը՝ mail.google.com, google.com.win-now.net։
2. Նայի՛ր սպամի երեք նամակ և անվանի՛ր խայծը։
3. Տատիկիդ կամ պապիկիդ բացատրի՛ր, թե ինչու կողպեքը բավական չէ։`,
    ru: `Большинство аккаунтов не «взламывает» гений в тёмной комнате. Пароль на поддельной странице вводит сам хозяин. Это **фишинг**: сообщение притворяется, что оно от банка, школы, игры или друга, и ведёт в ловушку.

~~~sim
diagram phish
~~~

## Читай адрес справа налево

Возьмём **login.bank.example.com**. Хозяин сайта написан в конце, прямо перед первой одиночной косой чертой: **example.com**. Всё, что левее, можно придумать, поэтому слово «bank» там ничего не значит.

- bank.am → хозяин bank.am
- bank.am.prize-win.com → хозяин prize-win.com, чужой
- bamk.am → отличается одна буква

Замочек и https означают только, что соединение зашифровано. У преступников замочек тоже есть. Он не доказывает честность.

## Какой бывает наживка

- **Письмо или СМС**: «ваша посылка задержана, оплатите 50 рублей».
- **Украденный аккаунт друга**: «проголосуй за мою сестру», «это ты на видео?»
- **QR-код**, наклеенный поверх настоящего: проверь адрес, прежде чем открыть.
- **Просьба о коде**: «я случайно отправил тебе код, скажи цифры». Это ключ к твоему же аккаунту.

## Безопасная привычка

Не переходи по ссылке. Открой приложение или набери адрес сам. Если новость правдива, ты увидишь её и там.

~~~sim
sort
Чей это сайт: настоящего shop.am или чужой?
# Настоящий shop.am | Чужой
- shop.am/sale = 1
- help.shop.am = 1
- shop.am.gift-line.com = 2
- shop-am.info = 2
- sh0p.am = 2
> Смотри на часть прямо перед первой одиночной косой чертой.
~~~

## Если уже ввёл

~~~sim
safety level=care
- Сразу смени пароль на настоящем сайте и везде, где он был таким же.
- Нажми «выйти на всех устройствах» и включи двухэтапный вход.
- Если дело касается карты, родители должны немедленно позвонить в банк.
- Предупреди друзей, если от твоего имени могли уйти сообщения. Быстро признаться важнее, чем сохранить гордость.
~~~

## Задания

1. Найди хозяина: mail.google.com, google.com.win-now.net.
2. Посмотри три письма в спаме и назови наживку.
3. Объясни бабушке или дедушке, почему замочка мало.`,
  },
  [
    q(t("Who owns the page at shop.am.gift-line.com?", "Ո՞ւմն է shop.am.gift-line.com հասցեով էջը։", "Кому принадлежит страница по адресу shop.am.gift-line.com?"), [t("shop.am", "shop.am", "shop.am"), t("The bank", "Բանկինը", "Банку"), t("gift-line.com", "gift-line.com", "gift-line.com"), t("Nobody", "Ոչ ոքինը", "Никому")], 2, t("The owner is at the end of the name, not at the beginning.", "Տերը նշված է անվան վերջում, ոչ թե սկզբում։", "Хозяин указан в конце имени, а не в начале.")),
    q(t("What does a padlock next to the address prove?", "Ի՞նչ է ապացուցում հասցեի կողքի կողպեքը։", "Что доказывает замочек рядом с адресом?"), [t("Only that the connection is encrypted", "Միայն այն, որ կապը գաղտնագրված է", "Только то, что соединение зашифровано"), t("That the owner is honest", "Որ տերն ազնիվ է", "Что хозяин честный"), t("That the state checked the site", "Որ պետությունը ստուգել է կայքը", "Что сайт проверило государство")], 0, t("Fake sites can have a padlock too.", "Կեղծ կայքերն էլ կարող են կողպեք ունենալ։", "У поддельных сайтов он тоже бывает.")),
    q(t("A friend writes: \"A code came to you by mistake, send me the numbers.\" What is it?", "Ընկերդ գրում է․ «Սխալմամբ քեզ կոդ է եկել, թվերն ուղարկիր»։ Ի՞նչ է սա։", "Друг пишет: «Тебе по ошибке пришёл код, пришли цифры». Что это?"), [t("An ordinary request", "Սովորական խնդրանք", "Обычная просьба"), t("An attempt to get into your account", "Քո հաշիվ մտնելու փորձ", "Попытка войти в твой аккаунт"), t("A gift", "Նվեր", "Подарок")], 1, t("The code opens your account; your friend's may already be stolen.", "Կոդը բացում է քո հաշիվը, իսկ ընկերոջդ հաշիվը գուցե արդեն գողացված է։", "Код открывает твой аккаунт, а аккаунт друга, возможно, уже украден.")),
    order(t("You typed your password into a fake page. Put the steps in order.", "Գաղտնաբառդ գրել ես կեղծ էջում։ Դասավորի՛ր քայլերը։", "Ты ввёл пароль на поддельной странице. Расставь шаги по порядку."), [
      t("Close the fake page", "Փակել կեղծ էջը", "Закрыть поддельную страницу"),
      t("Change the password on the real site", "Փոխել գաղտնաբառն իսկական կայքում", "Сменить пароль на настоящем сайте"),
      t("Log out of all devices and turn on two-step login", "Դուրս գալ բոլոր սարքերից և միացնել երկքայլ մուտքը", "Выйти на всех устройствах и включить двухэтапный вход"),
      t("Warn your friends", "Զգուշացնել ընկերներին", "Предупредить друзей"),
    ], t("The password comes first: every minute counts.", "Գաղտնաբառն առաջինն է․ ամեն րոպեն կարևոր է։", "Сначала пароль: важна каждая минута.")),
  ],
);

const twoFactor = lesson(
  "two-factor",
  ["Two locks are better than one", "Երկու կողպեքն ավելի լավ է, քան մեկը", "Два замка лучше одного"],
  {
    en: ["Explain two-factor authentication", "Compare SMS codes, app codes and passkeys", "Prepare for losing a phone"],
    hy: ["Բացատրել երկգործոն նույնականացումը", "Համեմատել SMS կոդը, հավելվածի կոդը և մուտքի բանալին (passkey)", "Պատրաստվել հեռախոսի կորստին"],
    ru: ["Объяснять двухфакторную аутентификацию", "Сравнивать коды из СМС, коды из приложения и ключи доступа", "Подготовиться к потере телефона"],
  },
  {
    en: `Suppose a website loses its passwords and yours is among them. If the account has only one lock, a thief walks in. With **two-factor authentication** (2FA) the password alone isn't enough.

## Three kinds of proof

- something you **know**: a password, a PIN;
- something you **have**: a phone, a security key;
- something you **are**: a fingerprint, a face.

Two factors means proofs from **two different kinds**. A password plus the name of your first pet are both "know", so that is one factor twice.

## Which second lock?

| Method | Good | Weak point |
|---|---|---|
| Code by SMS | easy, much better than nothing | can be tricked out of you; a SIM card can be stolen |
| Code in an app | works without the network | can still be typed into a fake page |
| Passkey or security key | doesn't work on a fake site | you need your device and a backup |

A **passkey** is a secret kept in your phone or computer. You confirm with a finger, a face or a PIN, and there is no password to type, so there is nothing to give to a phisher.

## Never confirm what you didn't start

Did a window ask "Is it you signing in?" when you weren't signing in? Press **No** and change your password: somebody already knows it. Scammers sometimes send ten requests in a row, hoping you will get tired and press "Yes".

~~~sim
safety level=care
- A code is a key for one minute. Don't read it to anyone, not to "support" and not to a friend.
- Save the backup codes on paper at home. Without them you may lose the account together with the phone.
- Start with your e-mail: through it all your other passwords can be reset.
~~~

~~~sim
sort
What kind of proof is it?
# Know | Have | Are
- PIN code = 1
- Password = 1
- Phone with a code app = 2
- USB security key = 2
- Fingerprint = 3
- Face = 3
> Two-factor login needs two different boxes.
~~~

## Practice

1. Turn on two-step login for your e-mail together with a parent.
2. Write down the backup codes and choose a safe place.
3. Explain why a password and a secret question are one factor, not two.`,
    hy: `Ենթադրենք՝ կայքից գողացել են գաղտնաբառերը, և քոնն էլ դրանց մեջ է։ Եթե հաշիվը մեկ կողպեք ունի, գողն ուղղակի ներս է մտնում։ **Երկգործոն նույնականացման** (2FA) դեպքում միայն գաղտնաբառը բավական չէ։

## Ապացույցի երեք տեսակ

- այն, ինչ **գիտես**՝ գաղտնաբառ, PIN,
- այն, ինչ **ունես**՝ հեռախոս, անվտանգության բանալի,
- այն, ինչ **դու ես**՝ մատնահետք, դեմք։

Երկու գործոն նշանակում է ապացույց **երկու տարբեր տեսակից**։ Գաղտնաբառը և առաջին կենդանուդ անունը երկուսն էլ «գիտես» տեսակից են, ուստի դա կրկնված մեկ գործոն է։

## Ո՞ր երկրորդ կողպեքն ընտրել

| Եղանակ | Լավ կողմը | Թույլ կողմը |
|---|---|---|
| SMS-ով կոդ | հեշտ է, շատ ավելի լավ, քան ոչինչ | կարող են խաբելով իմանալ, SIM քարտը կարող են գողանալ |
| Կոդ հավելվածում | աշխատում է առանց կապի | այն էլ կարելի է կեղծ էջում գրել |
| Մուտքի բանալի (passkey) կամ անվտանգության բանալի | կեղծ կայքում չի աշխատում | պետք են սարքդ և պահուստային տարբերակ |

**Մուտքի բանալին** (passkey) գաղտնիք է, որը պահվում է հեռախոսում կամ համակարգչում։ Հաստատում ես մատով, դեմքով կամ PIN-ով, գրելու գաղտնաբառ չկա, ուրեմն ֆիշինգով զբաղվողին տալու բան էլ չկա։

## Երբեք մի՛ հաստատիր այն, ինչ դու չես սկսել

Պատուհանը հարցնում է՝ «Դո՞ւ ես մուտք գործում», իսկ դու չե՞ս գործում։ Սեղմի՛ր **Ոչ** և փոխի՛ր գաղտնաբառը․ մեկն արդեն գիտի այն։ Խարդախները երբեմն տասը հարցում են ուղարկում իրար հետևից՝ հուսալով, որ կհոգնես և «Այո» կսեղմես։

~~~sim
safety level=care
- Կոդը մեկրոպեանոց բանալի է։ Ոչ ոքի մի՛ ասա այն՝ ո՛չ «աջակցման ծառայությանը», ո՛չ ընկերոջդ։
- Պահուստային կոդերը գրի՛ր թղթի վրա և պահի՛ր տանը։ Առանց դրանց հեռախոսի հետ կարող ես նաև հաշիվը կորցնել։
- Սկսի՛ր էլփոստից․ դրա միջոցով կարելի է վերականգնել մնացած բոլոր գաղտնաբառերը։
~~~

~~~sim
sort
Ո՞ր տեսակի ապացույց է։
# Գիտես | Ունես | Դու ես
- PIN կոդ = 1
- Գաղտնաբառ = 1
- Կոդերի հավելվածով հեռախոս = 2
- USB անվտանգության բանալի = 2
- Մատնահետք = 3
- Դեմք = 3
> Երկգործոն մուտքի համար երկու տարբեր արկղ է պետք։
~~~

## Առաջադրանքներ

1. Ծնողիդ հետ էլփոստիդ համար միացրո՛ւ երկքայլ մուտքը։
2. Գրի՛ր պահուստային կոդերը և ընտրի՛ր ապահով տեղ։
3. Բացատրի՛ր, թե ինչու գաղտնաբառն ու գաղտնի հարցը մեկ գործոն են, ոչ թե երկու։`,
    ru: `Допустим, у сайта украли пароли, и твой среди них. Если на аккаунте один замок, вор просто войдёт. С **двухфакторной аутентификацией** (2FA) одного пароля мало.

## Три вида доказательств

- то, что ты **знаешь**: пароль, ПИН-код;
- то, что у тебя **есть**: телефон, ключ безопасности;
- то, чем ты **являешься**: отпечаток, лицо.

Два фактора — это доказательства **двух разных видов**. Пароль и кличка первого питомца — оба «знаешь», так что это один фактор дважды.

## Какой второй замок?

| Способ | Плюс | Слабое место |
|---|---|---|
| Код в СМС | просто и гораздо лучше, чем ничего | код могут выманить, SIM-карту — украсть |
| Код в приложении | работает без связи | его тоже можно ввести на поддельной странице |
| Ключ доступа (passkey) или ключ безопасности | не сработает на поддельном сайте | нужны устройство и запасной вариант |

**Ключ доступа** — это секрет, который хранится в телефоне или компьютере. Ты подтверждаешь вход пальцем, лицом или ПИН-кодом, пароль вводить не надо, а значит, и отдать мошеннику нечего.

## Никогда не подтверждай то, чего не начинал

Окно спрашивает «Это вы входите?», а ты не входил? Нажми **Нет** и смени пароль: кто-то его уже знает. Мошенники иногда шлют десять запросов подряд в надежде, что ты устанешь и нажмёшь «Да».

~~~sim
safety level=care
- Код — это ключ на одну минуту. Не диктуй его никому: ни «поддержке», ни другу.
- Запиши резервные коды на бумаге и храни дома. Без них можно потерять аккаунт вместе с телефоном.
- Начни с почты: через неё можно сбросить все остальные пароли.
~~~

~~~sim
sort
Какой это вид доказательства?
# Знаешь | Есть у тебя | Это ты
- ПИН-код = 1
- Пароль = 1
- Телефон с приложением для кодов = 2
- USB-ключ безопасности = 2
- Отпечаток пальца = 3
- Лицо = 3
> Для двухфакторного входа нужны две разные коробки.
~~~

## Задания

1. Вместе с родителями включи двухэтапный вход в почту.
2. Запиши резервные коды и выбери надёжное место.
3. Объясни, почему пароль и секретный вопрос — это один фактор, а не два.`,
  },
  [
    q(t("Which pair is real two-factor protection?", "Ո՞ր զույգն է իսկական երկգործոն պաշտպանություն։", "Какая пара — настоящая двухфакторная защита?"), [t("Password and your pet's name", "Գաղտնաբառ և կենդանուդ անունը", "Пароль и кличка питомца"), t("Two different passwords", "Երկու տարբեր գաղտնաբառ", "Два разных пароля"), t("PIN and date of birth", "PIN և ծննդյան օր", "ПИН-код и дата рождения"), t("Password and a code from your phone", "Գաղտնաբառ և հեռախոսիդ եկած կոդը", "Пароль и код с твоего телефона")], 3, t("One is something you know, the other something you have.", "Մեկը գիտես, մյուսն ունես։", "Одно ты знаешь, другое у тебя есть.")),
    q(t("Your phone asks \"Is it you signing in?\", but you aren't signing in. What do you do?", "Հեռախոսդ հարցնում է՝ «Դո՞ւ ես մուտք գործում», բայց դու չես գործում։ Ի՞նչ ես անում։", "Телефон спрашивает «Это вы входите?», а ты не входишь. Что сделать?"), [t("Press \"Yes\" so that it stops", "Սեղմում եմ «Այո», որ վերջանա", "Нажать «Да», чтобы отстал"), t("Press \"No\" and change the password", "Սեղմում եմ «Ոչ» և փոխում գաղտնաբառը", "Нажать «Нет» и сменить пароль"), t("Ignore it for a month", "Մեկ ամիս ուշադրություն չեմ դարձնում", "Месяц не обращать внимания")], 1, t("The request means somebody already knows the password.", "Հարցումը նշանակում է, որ մեկն արդեն գիտի գաղտնաբառը։", "Запрос значит, что пароль уже кто-то знает.")),
    q(t("Why is a passkey safer against phishing than a code?", "Ինչո՞ւ է մուտքի բանալին (passkey) ֆիշինգից ավելի լավ պաշտպանում, քան կոդը։", "Почему ключ доступа лучше защищает от фишинга, чем код?"), [t("It doesn't work on a fake site", "Այն կեղծ կայքում չի աշխատում", "Он не сработает на поддельном сайте"), t("It is longer to type", "Այն ավելի երկար է գրվում", "Его дольше набирать"), t("It is printed on paper", "Այն տպված է թղթի վրա", "Он напечатан на бумаге")], 0, t("It is tied to the real address, and there is nothing to read out.", "Այն կապված է իսկական հասցեին, և թելադրելու բան չկա։", "Он привязан к настоящему адресу, и диктовать нечего.")),
    q(t("Which account is most important to protect first?", "Ո՞ր հաշիվն է ամենից կարևոր առաջինը պաշտպանել։", "Какой аккаунт важнее всего защитить первым?"), [t("A game you no longer play", "Խաղ, որն այլևս չես խաղում", "Игру, в которую больше не играешь"), t("A weather site", "Եղանակի կայք", "Сайт о погоде"), t("E-mail", "Էլփոստը", "Почту")], 2, t("Other passwords are reset through e-mail.", "Մյուս գաղտնաբառերը վերականգնվում են էլփոստով։", "Через почту сбрасывают остальные пароли.")),
  ],
);

const privacyFootprint = lesson(
  "privacy-and-footprint",
  ["Privacy settings and your digital footprint", "Գաղտնիության կարգավորումներ և թվային հետք", "Настройки приватности и цифровой след"],
  {
    en: ["Tell an active footprint from a passive one", "Check the five main privacy settings", "Know basic rights to your data and image"],
    hy: ["Տարբերել ակտիվ և պասիվ թվային հետքը", "Ստուգել գաղտնիության հինգ գլխավոր կարգավորումները", "Իմանալ քո տվյալների և պատկերի նկատմամբ հիմնական իրավունքները"],
    ru: ["Отличать активный след от пассивного", "Проверять пять главных настроек приватности", "Знать основные права на свои данные и изображение"],
  },
  {
    en: `Walk on fresh snow and you leave a trail. On the internet you also leave one, only it doesn't melt.

## Two kinds of trail

- **Active footprint**: what you publish yourself. Posts, comments, photos, likes, reviews.
- **Passive footprint**: what is collected without a word from you. The pages you opened, how long you looked, your approximate location, the model of your phone, search history.

From the passive trail services build a **profile** and use it to choose adverts and content for you.

## Who will read it?

Future classmates, coaches, universities, employers. A silly joke from the age of thirteen may be seen out of context at twenty. But a footprint can also help you: your drawings, code, projects and polite comments show you at your best.

## Five settings to check

1. **Who sees my page**: friends, not everyone.
2. **Who can write to me and add me to groups.**
3. **Location**: off, or "only while using the app". No location tags on photos of home.
4. **App permissions**: why would a torch need your contacts and microphone?
5. **Tags**: nobody marks you in a photo without your approval.

Do this check twice a year: updates may change the settings.

## What the law says

- In **Armenia**, a parent or another legal representative gives consent to process the personal data of a child under 16.
- In **Russia**, a photo of a person is in general published only with that person's consent, for a child with the parents' consent. There are exceptions, such as a picture of a public event.
- You can ask a site or a person to delete your data or photo. If they refuse, act together with your parents.

~~~sim
sort
Active or passive footprint?
# Active | Passive
- A comment under a video = 1
- A photo you posted = 1
- A review of a game = 1
- The time you spent on a page = 2
- The model of your phone = 2
- Your approximate location = 2
> You choose the active trail with your words, the passive one with your settings.
~~~

~~~sim
safety level=care
- "Private" doesn't mean secret: any friend can take a screenshot.
- Delete old accounts you don't use. They can leak too.
~~~

## Practice

1. Search for your name and nickname in a search engine. What does a stranger find?
2. Go through the five settings in one app.
3. Take unnecessary permissions away from three apps.`,
    hy: `Թարմ ձյան վրայով քայլելիս հետք ես թողնում։ Համացանցում էլ ես հետք թողնում, միայն թե այն չի հալվում։

## Հետքի երկու տեսակ

- **Ակտիվ հետք**․ այն, ինչ ինքդ ես հրապարակում՝ գրառումներ, մեկնաբանություններ, լուսանկարներ, հավանումներ, կարծիքներ։
- **Պասիվ հետք**․ այն, ինչ հավաքվում է առանց քո խոսքի՝ բացած էջերդ, որքան ժամանակ ես նայել, մոտավոր գտնվելու վայրդ, հեռախոսիդ մոդելը, որոնումների պատմությունը։

Պասիվ հետքից ծառայությունները քո **նկարագիրն** են կազմում և դրանով ընտրում, թե ինչ գովազդ և նյութեր ցույց տան քեզ։

## Ո՞վ է կարդալու դա

Ապագա դասընկերներ, մարզիչներ, համալսարաններ, գործատուներ։ Տասներեք տարեկանում արված հիմար կատակը քսան տարեկանում կարող են տեսնել առանց համատեքստի։ Բայց հետքը կարող է նաև օգնել․ նկարներդ, ծրագրերդ, նախագծերդ և քաղաքավարի մեկնաբանություններդ ցույց են տալիս քո լավագույն կողմը։

## Հինգ կարգավորում, որ պետք է ստուգել

1. **Ով է տեսնում էջս**․ ընկերները, ոչ թե բոլորը։
2. **Ով կարող է ինձ գրել և խմբերում ավելացնել։**
3. **Գտնվելու վայրը**․ անջատված կամ «միայն հավելվածն օգտագործելիս»։ Տանն արված լուսանկարների վրա՝ առանց տեղի նշման։
4. **Հավելվածների թույլտվությունները**․ ինչո՞ւ են լապտերին պետք կոնտակտներդ և խոսափողը։
5. **Նշումները**․ ոչ ոք քեզ լուսանկարում չի նշում առանց քո հաստատման։

Այս ստուգումն արա՛ տարին երկու անգամ․ թարմացումները կարող են փոխել կարգավորումները։

## Ի՞նչ է ասում օրենքը

- **Հայաստանում** մինչև 16 տարեկան երեխայի անձնական տվյալների մշակման համաձայնությունը տալիս է ծնողը կամ այլ օրինական ներկայացուցիչը։
- **Ռուսաստանում** մարդու լուսանկարն ընդհանուր դեպքում հրապարակում են միայն նրա համաձայնությամբ, իսկ երեխայինը՝ ծնողների։ Կան բացառություններ, օրինակ՝ հանրային միջոցառման նկարը։
- Կարող ես կայքից կամ մարդուց խնդրել, որ ջնջի տվյալներդ կամ լուսանկարդ։ Եթե մերժեն, գործի՛ր ծնողներիդ հետ։

~~~sim
sort
Ակտի՞վ հետք է, թե՞ պասիվ։
# Ակտիվ | Պասիվ
- Մեկնաբանություն տեսանյութի տակ = 1
- Քո հրապարակած լուսանկարը = 1
- Կարծիք խաղի մասին = 1
- Էջում անցկացրած ժամանակը = 2
- Հեռախոսիդ մոդելը = 2
- Մոտավոր գտնվելու վայրդ = 2
> Ակտիվ հետքն ընտրում ես խոսքերովդ, պասիվը՝ կարգավորումներովդ։
~~~

~~~sim
safety level=care
- «Փակ» էջը գաղտնի չի նշանակում․ ցանկացած ընկեր կարող է լուսանկարել էկրանը։
- Ջնջի՛ր հին հաշիվները, որոնք չես օգտագործում։ Դրանցից էլ տվյալներ կարող են արտահոսել։
~~~

## Առաջադրանքներ

1. Որոնողական կայքում փնտրի՛ր անունդ և մականունդ։ Ի՞նչ է գտնում անծանոթը։
2. Որևէ հավելվածում ստուգի՛ր այդ հինգ կարգավորումները։
3. Երեք հավելվածից հե՛տ վերցրու ավելորդ թույլտվությունները։`,
    ru: `Идёшь по свежему снегу — оставляешь след. В интернете ты тоже оставляешь след, только он не тает.

## Два вида следа

- **Активный след** — то, что публикуешь сам: посты, комментарии, фото, лайки, отзывы.
- **Пассивный след** — то, что собирают без единого твоего слова: какие страницы открыл, сколько смотрел, где примерно находишься, модель телефона, история поиска.

Из пассивного следа сервисы составляют твой **профиль** и по нему подбирают рекламу и материалы.

## Кто это прочитает?

Будущие одноклассники, тренеры, университеты, работодатели. Глупую шутку, написанную в тринадцать, в двадцать могут увидеть без контекста. Но след может и помочь: рисунки, программы, проекты и вежливые комментарии показывают тебя с лучшей стороны.

## Пять настроек, которые стоит проверить

1. **Кто видит мою страницу**: друзья, а не все.
2. **Кто может мне писать и добавлять в группы.**
3. **Геолокация**: выключена или «только при использовании». Никаких меток места на домашних фото.
4. **Разрешения приложений**: зачем фонарику твои контакты и микрофон?
5. **Отметки**: никто не отмечает тебя на фото без твоего одобрения.

Проверяй это дважды в год: обновления могут изменить настройки.

## Что говорит закон

- В **Армении** согласие на обработку личных данных ребёнка до 16 лет даёт родитель или другой законный представитель.
- В **России** фото человека, как правило, публикуют только с его согласия, а фото ребёнка — с согласия родителей. Есть исключения, например снимок публичного мероприятия.
- Можно попросить сайт или человека удалить твои данные или фото. Если отказали, действуй вместе с родителями.

~~~sim
sort
Активный след или пассивный?
# Активный | Пассивный
- Комментарий под видео = 1
- Фото, которое ты выложил = 1
- Отзыв об игре = 1
- Время, проведённое на странице = 2
- Модель твоего телефона = 2
- Примерное местоположение = 2
> Активный след выбираешь словами, пассивный — настройками.
~~~

~~~sim
safety level=care
- «Закрытый» профиль — не значит тайный: любой друг может сделать скриншот.
- Удали старые аккаунты, которыми не пользуешься. Из них тоже могут утечь данные.
~~~

## Задания

1. Поищи в поисковике своё имя и ник. Что найдёт незнакомец?
2. Пройди по пяти настройкам в одном приложении.
3. Забери лишние разрешения у трёх приложений.`,
  },
  [
    q(t("Which is part of your passive digital footprint?", "Ո՞րն է քո պասիվ թվային հետքի մաս։", "Что относится к пассивному цифровому следу?"), [t("How long you stayed on a page", "Որքան ժամանակ ես մնացել էջում", "Сколько времени ты провёл на странице"), t("A comment you wrote", "Քո գրած մեկնաբանությունը", "Комментарий, который ты написал"), t("A photo you posted", "Քո հրապարակած լուսանկարը", "Фото, которое ты выложил")], 0, t("It is collected without your doing anything.", "Այն հավաքվում է առանց քո որևէ գործողության։", "Его собирают без твоих действий.")),
    q(t("A torch app asks for your contacts and microphone. What is wisest?", "Լապտերի հավելվածը խնդրում է կոնտակտներդ և խոսափողը։ Ո՞րն է ամենախելամիտը։", "Приложение-фонарик просит контакты и микрофон. Что разумнее?"), [t("Allow everything", "Ամեն ինչ թույլ տալ", "Разрешить всё"), t("Allow only the contacts", "Թույլ տալ միայն կոնտակտները", "Разрешить только контакты"), t("Refuse or choose another app", "Մերժել կամ այլ հավելված ընտրել", "Отказать или выбрать другое приложение"), t("Give it your password too", "Գաղտնաբառդ էլ տալ", "Дать ещё и пароль")], 2, t("A torch needs only the light.", "Լապտերին միայն լույսն է պետք։", "Фонарику нужен только свет.")),
    q(t("Your account is private. What is still possible?", "Հաշիվդ փակ է։ Այնուամենայնիվ, ի՞նչն է հնարավոր։", "Твой аккаунт закрытый. Что всё равно возможно?"), [t("Nothing, it is completely secret", "Ոչինչ, այն լիովին գաղտնի է", "Ничего, он полностью тайный"), t("A friend takes a screenshot and shares it", "Ընկերդ լուսանկարի էկրանը և տարածի", "Друг сделает скриншот и поделится им"), t("Posts vanish from every phone", "Գրառումներն անհետանան բոլոր հեռախոսներից", "Посты исчезнут со всех телефонов")], 1, t("Privacy settings limit viewers but not their behaviour.", "Կարգավորումները սահմանափակում են դիտողներին, բայց ոչ նրանց վարքը։", "Настройки ограничивают зрителей, но не их поступки.")),
    q(t("In Armenia, who consents to the processing of a 13-year-old's personal data?", "Հայաստանում ո՞վ է համաձայնություն տալիս 13 տարեկանի անձնական տվյալների մշակմանը։", "Кто в Армении даёт согласие на обработку личных данных 13-летнего?"), [t("Any teacher", "Ցանկացած ուսուցիչ", "Любой учитель"), t("The owner of the site", "Կայքի տերը", "Владелец сайта"), t("Nobody needs to", "Համաձայնություն պետք չէ", "Согласие не нужно"), t("A parent or legal representative", "Ծնողը կամ օրինական ներկայացուցիչը", "Родитель или законный представитель")], 3, t("The rule covers children under 16.", "Կանոնը վերաբերում է մինչև 16 տարեկան երեխաներին։", "Правило касается детей до 16 лет.")),
  ],
);

const fakesDeepfakes = lesson(
  "fakes-and-deepfakes",
  ["Fakes and deepfakes", "Կեղծիքներ և դիփֆեյքեր", "Фейки и дипфейки"],
  {
    en: ["Check news in four steps", "Know what deepfakes can do and why the eye isn't enough", "Protect your family from a cloned voice"],
    hy: ["Լուրը ստուգել չորս քայլով", "Իմանալ, թե ինչ կարող են դիփֆեյքերը և ինչու աչքը բավական չէ", "Ընտանիքը պաշտպանել կեղծած ձայնից"],
    ru: ["Проверять новость за четыре шага", "Знать, на что способны дипфейки и почему глаз мало", "Защитить семью от поддельного голоса"],
  },
  {
    en: `A video shows a famous singer giving away cars. The face and voice are theirs. The singer never said it. A computer made a **deepfake**: a false picture, video or voice created with artificial intelligence.

## Fakes come in different kinds

- **Invented**: it never happened.
- **An old photo with a new caption**: the picture is real, the place and date aren't.
- **Cut out of context**: one sentence from a long speech.
- **Deepfake**: a person's face or voice is imitated.
- **Satire**: a joke that someone took seriously.

## Can you see a deepfake?

Sometimes: strange fingers, lips that don't match the sound, unnatural light, text with nonsense letters. But the tools get better every year, so the absence of mistakes proves **nothing**. Ask not "Does it look real?" but "**Where does it come from?**"

## Four steps

1. **Stop.** Strong anger or delight is a reason to slow down.
2. **Source.** Who published it first? Is there a real page with contacts?
3. **Compare.** Do other independent and serious sources report it?
4. **Origin.** Search by image: where and when was this photo used before?

If you aren't sure, don't share. A shared fake works for its author.

## The voice of someone you know

A short recording is enough to imitate a voice. A "cousin" calls, cries and asks for money. Hang up and dial their usual number. It also helps to agree on a **family code word** that you never write in chats.

~~~sim
safety level=care
- Never make fake intimate or humiliating pictures of anyone, even "as a joke". It does serious harm and can lead to legal trouble.
- If someone makes such a picture of you, it isn't your fault. Save the link and the messages, but don't copy or forward the picture. Tell an adult and report it to the platform and the police.
~~~

~~~sim
sort
Does it help to check, or not?
# Helps | Doesn't help
- Searching by image = 1
- Finding the first source = 1
- Comparing with other independent media = 1
- Counting likes = 2
- "A friend sent it, so it's true" = 2
- "The video looks very good" = 2
> Popular and pretty don't mean true.
~~~

## Practice

1. Take one surprising piece of news and go through the four steps.
2. Search by image for a photo from a post. What is its real date?
3. Agree on a code word with your family.`,
    hy: `Տեսանյութում հայտնի երգիչը մեքենաներ է նվիրում։ Դեմքն ու ձայնը նրանն են։ Բայց երգիչը երբեք նման բան չի ասել։ Համակարգիչը **դիփֆեյք** է ստեղծել՝ արհեստական բանականությամբ պատրաստված կեղծ նկար, տեսանյութ կամ ձայն։

## Կեղծիքը տարբեր տեսակի է լինում

- **Հորինված**․ երբեք տեղի չի ունեցել։
- **Հին լուսանկար՝ նոր մակագրությամբ**․ նկարն իսկական է, վայրն ու ամսաթիվը՝ ոչ։
- **Համատեքստից կտրված**․ մեկ նախադասություն երկար ելույթից։
- **Դիփֆեյք**․ ընդօրինակված է մարդու դեմքը կամ ձայնը։
- **Երգիծանք**․ կատակ, որը մեկը լուրջ է ընդունել։

## Հնարավո՞ր է աչքով նկատել դիփֆեյքը

Երբեմն․ տարօրինակ մատներ, ձայնին չհամապատասխանող շուրթեր, անբնական լույս, անիմաստ տառերով գրվածքներ։ Բայց գործիքները տարեցտարի լավանում են, ուստի սխալների բացակայությունը **ոչինչ** չի ապացուցում։ Հարցրո՛ւ ոչ թե «իսկական տեսք ունի՞», այլ «**որտեղի՞ց է սա**»։

## Չորս քայլ

1. **Կա՛նգ առ։** Ուժեղ բարկությունը կամ հիացմունքը պատճառ է դանդաղելու։
2. **Աղբյուրը։** Ո՞վ է առաջինը հրապարակել։ Կա՞ իսկական էջ՝ կոնտակտներով։
3. **Համեմատի՛ր։** Ուրիշ անկախ և լուրջ աղբյուրները հայտնո՞ւմ են դրա մասին։
4. **Ծագումը։** Որոնի՛ր նկարով․ որտե՞ղ և ե՞րբ է այս լուսանկարն օգտագործվել։

Եթե վստահ չես, մի՛ տարածիր։ Տարածված կեղծիքն աշխատում է իր հեղինակի օգտին։

## Ծանոթ մարդու ձայնը

Ձայնն ընդօրինակելու համար կարճ ձայնագրությունն էլ է բավական։ Զանգում է «զարմիկդ», լաց է լինում և գումար է խնդրում։ Անջատի՛ր և հավաքի՛ր նրա սովորական համարը։ Օգտակար է նաև պայմանավորվել **ընտանեկան գաղտնի բառի** շուրջ, որը երբեք չատում չեք գրում։

~~~sim
safety level=care
- Երբեք ոչ մեկի մասին կեղծ ինտիմ կամ նվաստացնող նկար մի՛ պատրաստիր, նույնիսկ «կատակի համար»։ Դա լուրջ վնաս է հասցնում և կարող է օրենքի առաջ պատասխանատվության հանգեցնել։
- Եթե քո մասին են այդպիսի նկար պատրաստել, դու մեղավոր չես։ Պահպանի՛ր հղումն ու հաղորդագրությունները, բայց նկարը մի՛ պատճենիր և մի՛ ուղարկիր ուրիշներին։ Ասա՛ մեծահասակին և բողոքե՛ք հարթակին ու ոստիկանությանը։
~~~

~~~sim
sort
Օգնո՞ւմ է ստուգել, թե՞ ոչ։
# Օգնում է | Չի օգնում
- Որոնել նկարով = 1
- Գտնել առաջին աղբյուրը = 1
- Համեմատել այլ անկախ լրատվամիջոցների հետ = 1
- Հաշվել հավանումները = 2
- «Ընկերս է ուղարկել, ուրեմն ճիշտ է» = 2
- «Տեսանյութը շատ որակյալ է» = 2
> Տարածվածն ու գեղեցիկը դեռ ճշմարիտ չեն նշանակում։
~~~

## Առաջադրանքներ

1. Վերցրո՛ւ որևէ զարմանալի լուր և անցի՛ր չորս քայլով։
2. Որևէ գրառման լուսանկարը որոնի՛ր նկարով։ Ո՞րն է դրա իրական ամսաթիվը։
3. Ընտանիքիդ հետ պայմանավորվի՛ր գաղտնի բառի շուրջ։`,
    ru: `В видео известный певец раздаёт машины. Лицо и голос — его. Но певец такого не говорил. Компьютер сделал **дипфейк**: ложную картинку, видео или голос, созданные искусственным интеллектом.

## Фейки бывают разные

- **Выдумка**: этого никогда не было.
- **Старое фото с новой подписью**: снимок настоящий, а место и дата — нет.
- **Вырвано из контекста**: одна фраза из длинной речи.
- **Дипфейк**: подделаны лицо или голос человека.
- **Сатира**: шутка, которую кто-то принял всерьёз.

## Можно ли увидеть дипфейк?

Иногда: странные пальцы, губы не совпадают со звуком, неестественный свет, надписи из бессмысленных букв. Но инструменты с каждым годом лучше, поэтому отсутствие ошибок **ничего** не доказывает. Спрашивай не «похоже ли на правду?», а «**откуда это взялось?**»

## Четыре шага

1. **Остановись.** Сильный гнев или восторг — повод притормозить.
2. **Источник.** Кто опубликовал первым? Есть ли настоящая страница с контактами?
3. **Сравни.** Сообщают ли об этом другие независимые и серьёзные источники?
4. **Происхождение.** Поищи по картинке: где и когда это фото уже появлялось?

Не уверен — не пересылай. Разосланный фейк работает на своего автора.

## Голос знакомого человека

Чтобы подделать голос, хватает короткой записи. Звонит «двоюродный брат», плачет и просит денег. Положи трубку и набери его обычный номер. Помогает и **семейное кодовое слово**, которое вы никогда не пишете в чатах.

~~~sim
safety level=care
- Никогда не делай поддельных интимных или унизительных картинок, даже «в шутку». Это причиняет серьёзный вред и может обернуться ответственностью по закону.
- Если такую картинку сделали с тобой, ты не виноват. Сохрани ссылку и переписку, но сам снимок не копируй и не пересылай. Расскажи взрослому, пожалуйтесь платформе и в полицию.
~~~

~~~sim
sort
Помогает проверить или нет?
# Помогает | Не помогает
- Поискать по картинке = 1
- Найти первый источник = 1
- Сравнить с другими независимыми СМИ = 1
- Посчитать лайки = 2
- «Прислал друг, значит, правда» = 2
- «Видео очень качественное» = 2
> Популярно и красиво — ещё не значит правдиво.
~~~

## Задания

1. Возьми одну удивительную новость и пройди четыре шага.
2. Поищи по картинке фото из какого-нибудь поста. Какая у него настоящая дата?
3. Договорись с семьёй о кодовом слове.`,
  },
  [
    q(t("A video has no visible mistakes. What does this tell you about it?", "Տեսանյութում ոչ մի տեսանելի սխալ չկա։ Ի՞նչ է դա ասում դրա մասին։", "В видео нет заметных ошибок. О чём это говорит?"), [t("It is certainly real", "Այն անկասկած իսկական է", "Оно точно настоящее"), t("It proves nothing: check the source", "Ոչինչ չի ապացուցում․ ստուգի՛ր աղբյուրը", "Ни о чём: проверь источник"), t("It was filmed by professionals", "Պրոֆեսիոնալներն են նկարահանել", "Его снимали профессионалы")], 1, t("Good deepfakes have no obvious mistakes.", "Լավ դիփֆեյքերն ակնհայտ սխալներ չունեն։", "У хороших дипфейков нет явных ошибок.")),
    q(t("A real photo of a flood ten years ago is posted as \"today\". What kind of fake is it?", "Տասը տարի առաջվա ջրհեղեղի իսկական լուսանկարը հրապարակել են որպես «այսօր»։ Կեղծիքի ո՞ր տեսակն է։", "Настоящее фото наводнения десятилетней давности выложили как «сегодня». Что это за фейк?"), [t("Deepfake", "Դիփֆեյք", "Дипфейк"), t("Satire", "Երգիծանք", "Сатира"), t("It isn't a fake", "Կեղծիք չէ", "Это не фейк"), t("An old picture with a false caption", "Հին նկար՝ կեղծ մակագրությամբ", "Старый снимок с ложной подписью")], 3, t("The picture is real, but the caption lies.", "Նկարն իսկական է, բայց մակագրությունը ստում է։", "Снимок настоящий, но подпись лжёт.")),
    q(t("A crying \"cousin\" phones from a new number and asks for money. What do you do?", "Լացող «զարմիկդ» նոր համարից զանգում է և գումար խնդրում։ Ի՞նչ ես անում։", "Плачущий «двоюродный брат» звонит с нового номера и просит денег. Что ты сделаешь?"), [t("Hang up and call the usual number", "Անջատում եմ և զանգում սովորական համարով", "Положу трубку и позвоню на обычный номер"), t("Send the money: the voice is right", "Գումարն ուղարկում եմ․ ձայնը նրանն է", "Отправлю деньги: голос же его"), t("Tell him the family code word", "Ասում եմ ընտանեկան գաղտնի բառը", "Назову семейное кодовое слово")], 0, t("A voice can be imitated from a short recording.", "Ձայնը կարելի է ընդօրինակել կարճ ձայնագրությունից։", "Голос можно подделать по короткой записи.")),
    q(t("Which is the best way to check a surprising piece of news?", "Ո՞րն է զարմանալի լուրը ստուգելու լավագույն ձևը։", "Как лучше всего проверить удивительную новость?"), [t("See how many likes it has", "Տեսնել, թե քանի հավանում ունի", "Посмотреть, сколько у неё лайков"), t("Ask the person who shared it if it's true", "Տարածողին հարցնել, թե արդյոք ճիշտ է", "Спросить того, кто переслал"), t("Look for independent sources that confirm it", "Գտնել այն հաստատող անկախ աղբյուրներ", "Найти независимые источники, которые её подтверждают")], 2, t("Independent confirmation is worth more than popularity.", "Անկախ հաստատումն ավելի արժեքավոր է, քան տարածվածությունը։", "Независимое подтверждение важнее популярности.")),
  ],
);

const algorithms = lesson(
  "algorithms",
  ["Why your feed is only yours", "Ինչու է քո հոսքը միայն քոնը", "Почему твоя лента только твоя"],
  {
    en: ["Explain how a recommendation algorithm works", "Describe a filter bubble", "Take back control of a feed"],
    hy: ["Բացատրել, թե ինչպես է աշխատում առաջարկող ալգորիթմը", "Նկարագրել տեղեկատվական պղպջակը", "Վերականգնել հոսքի նկատմամբ վերահսկողությունը"],
    ru: ["Объяснять, как работает алгоритм рекомендаций", "Описывать информационный пузырь", "Вернуть себе управление лентой"],
  },
  {
    en: `Put two phones side by side and open the same app. The videos are completely different. Nobody chose them by hand: an **algorithm** did, a set of steps that a computer follows.

## How it guesses

1. **It watches signals**: what you watched to the end, where you stopped, what you liked, skipped, searched for.
2. **It finds similar people**: those who liked the same three videos also liked a fourth.
3. **It predicts**: how likely are you to watch this one?
4. **It shows the most likely ones** and learns from your reaction.

The goal is usually to **keep you in the app longer**, because the service earns from advertising. The goal isn't your health, your marks or the truth.

## Strong feelings win

What angers, frightens or surprises gets more comments. An algorithm that looks only at reactions will show more of it. So a feed may make the world look angrier than it really is.

## The bubble

If you only see what you already agree with, a **filter bubble** forms: it seems that "everybody thinks like that". Really it is only everybody **in your feed**.

~~~sim
sort
Whom does it help: you or the app?
# Gives you control | Keeps you longer
- "Not interested" button = 1
- Clearing the watch history = 1
- Searching for a topic yourself = 1
- Autoplay = 2
- Endless feed = 2
- A streak you mustn't break = 2
> A tool you control is a help. A tool that controls you is a habit.
~~~

## Take the wheel

- Press "not interested" and unfollow what makes you feel worse.
- Look for topics yourself instead of waiting for what you are given.
- On an important question, read someone who disagrees with you and gives reasons.
- Clear your history from time to time, and switch off personalised ads if the service allows it.

~~~sim
safety level=care
- If the feed keeps showing videos about self-harm, extreme diets or violence, stop, press "not interested" and talk to an adult.
- If you feel really bad, use a help line: Armenia 0800 61 111, Russia 8-800-2000-122. In danger call 112.
~~~

## Practice

1. For ten minutes write down which topics your feed shows. Which didn't you ask for?
2. Compare feeds with a friend: three similarities and three differences.
3. Teach the algorithm: watch only one useful topic for a week. What changed?`,
    hy: `Երկու հեռախոս դի՛ր կողք կողքի և բացի՛ր նույն հավելվածը։ Տեսանյութերը բոլորովին տարբեր են։ Դրանք ոչ ոք ձեռքով չի ընտրել․ ընտրել է **ալգորիթմը**՝ քայլերի հաջորդականություն, որը կատարում է համակարգիչը։

## Ինչպե՞ս է այն գուշակում

1. **Հետևում է ազդանշաններին**․ ինչ ես նայել մինչև վերջ, որտեղ ես կանգ առել, ինչ ես հավանել, բաց թողել, որոնել։
2. **Գտնում է նման մարդկանց**․ ովքեր հավանել են նույն երեք տեսանյութը, հավանել են նաև չորրորդը։
3. **Կանխատեսում է**․ որքա՞ն հավանական է, որ կնայես սա։
4. **Ցույց է տալիս ամենահավանականները** և սովորում է քո արձագանքից։

Նպատակը սովորաբար քեզ **հավելվածում ավելի երկար պահելն** է, որովհետև ծառայությունը գովազդից է վաստակում։ Նպատակը քո առողջությունը, գնահատականները կամ ճշմարտությունը չէ։

## Հաղթում են ուժեղ զգացմունքները

Բարկացնող, վախեցնող կամ զարմացնող նյութերն ավելի շատ մեկնաբանություն են հավաքում։ Միայն արձագանքներին նայող ալգորիթմը դրանցից ավելի շատ ցույց կտա։ Այդ պատճառով հոսքում աշխարհը կարող է ավելի չար թվալ, քան իրականում է։

## Պղպջակը

Եթե տեսնում ես միայն այն, ինչի հետ արդեն համաձայն ես, առաջանում է **տեղեկատվական պղպջակ**․ թվում է, թե «բոլորն են այդպես մտածում»։ Իրականում դա միայն **քո հոսքի** բոլորն են։

~~~sim
sort
Ո՞ւմ է օգնում՝ քե՞զ, թե՞ հավելվածին։
# Վերահսկում ես դու | Քեզ երկար է պահում
- «Ինձ չի հետաքրքրում» կոճակը = 1
- Դիտումների պատմությունը ջնջելը = 1
- Թեման ինքնուրույն որոնելը = 1
- Ինքնամիացումը = 2
- Անվերջ հոսքը = 2
- Ամենօրյա շարքը, որը «չի կարելի ընդհատել» = 2
> Գործիքը, որը դու ես կառավարում, օգնություն է։ Քեզ կառավարող գործիքը սովորություն է դառնում։
~~~

## Ղեկը քո ձեռքը վերցրո՛ւ

- Սեղմի՛ր «ինձ չի հետաքրքրում» և հրաժարվի՛ր այն էջերից, որոնցից հետո քեզ վատ ես զգում։
- Թեմաները ինքդ որոնի՛ր, մի՛ սպասիր, թե ինչ կտան։
- Կարևոր հարցում կարդա՛ մեկին, ով քեզ հետ համաձայն չէ և հիմնավորում է իր միտքը։
- Ժամանակ առ ժամանակ ջնջի՛ր պատմությունը և անջատի՛ր անհատականացված գովազդը, եթե ծառայությունը թույլ է տալիս։

~~~sim
safety level=care
- Եթե հոսքը շարունակ ցույց է տալիս ինքնավնասման, ծայրահեղ դիետաների կամ բռնության տեսանյութեր, կա՛նգ առ, սեղմի՛ր «ինձ չի հետաքրքրում» և խոսի՛ր մեծահասակի հետ։
- Եթե քեզ շատ վատ ես զգում, զանգի՛ր օգնության գիծ՝ Հայաստանում՝ 0800 61 111, Ռուսաստանում՝ 8-800-2000-122։ Վտանգի դեպքում՝ 112։
~~~

## Առաջադրանքներ

1. Տասը րոպե գրի՛ առ, թե ինչ թեմաներ է ցույց տալիս հոսքդ։ Որո՞նք չէիր խնդրել։
2. Ընկերոջդ հետ համեմատե՛ք ձեր հոսքերը․ երեք նմանություն և երեք տարբերություն։
3. Սովորեցրո՛ւ ալգորիթմին․ մեկ շաբաթ դիտի՛ր միայն մեկ օգտակար թեմա։ Ի՞նչ փոխվեց։`,
    ru: `Положи рядом два телефона и открой одно и то же приложение. Видео совершенно разные. Никто не подбирал их вручную: это сделал **алгоритм** — набор шагов, которые выполняет компьютер.

## Как он угадывает

1. **Следит за сигналами**: что ты досмотрел, где остановился, что лайкнул, пропустил, искал.
2. **Находит похожих людей**: тем, кому понравились те же три видео, понравилось и четвёртое.
3. **Предсказывает**: насколько вероятно, что ты посмотришь это?
4. **Показывает самое вероятное** и учится на твоей реакции.

Цель обычно в том, чтобы **подольше удержать тебя в приложении**, потому что сервис зарабатывает на рекламе. Цель — не твоё здоровье, не оценки и не правда.

## Побеждают сильные чувства

То, что злит, пугает или удивляет, собирает больше комментариев. Алгоритм, который смотрит только на реакции, покажет этого ещё больше. Поэтому в ленте мир может казаться злее, чем он есть.

## Пузырь

Если видишь только то, с чем уже согласен, образуется **информационный пузырь**: кажется, что «так думают все». На самом деле это только все **в твоей ленте**.

~~~sim
sort
Кому это помогает: тебе или приложению?
# Даёт тебе контроль | Удерживает дольше
- Кнопка «не интересно» = 1
- Очистка истории просмотров = 1
- Самому искать тему = 1
- Автозапуск = 2
- Бесконечная лента = 2
- Серия дней, которую нельзя прервать = 2
> Инструмент, которым управляешь ты, — помощник. Инструмент, который управляет тобой, — привычка.
~~~

## Возьми руль

- Нажимай «не интересно» и отписывайся от того, после чего тебе хуже.
- Ищи темы сам, а не жди, что дадут.
- По важному вопросу прочитай того, кто с тобой не согласен и приводит доводы.
- Время от времени очищай историю и отключи персональную рекламу, если сервис позволяет.

~~~sim
safety level=care
- Если лента снова и снова показывает видео о причинении себе вреда, жёстких диетах или насилии, остановись, нажми «не интересно» и поговори со взрослым.
- Если тебе очень плохо, позвони на линию помощи: Армения — 0800 61 111, Россия — 8-800-2000-122. В опасности звони 112.
~~~

## Задания

1. Десять минут записывай, какие темы показывает лента. Какие ты не просил?
2. Сравни ленту с другом: три сходства и три различия.
3. Обучи алгоритм: неделю смотри только одну полезную тему. Что изменилось?`,
  },
  [
    q(t("What is the usual goal of a feed algorithm?", "Սովորաբար ո՞րն է հոսքի ալգորիթմի նպատակը։", "Какова обычная цель алгоритма ленты?"), [t("To keep you in the app longer", "Քեզ ավելի երկար պահել հավելվածում", "Подольше удержать тебя в приложении"), t("To improve your marks", "Բարելավել գնահատականներդ", "Улучшить твои оценки"), t("To show only true news", "Ցույց տալ միայն ճշմարիտ լուրեր", "Показывать только правдивые новости"), t("To save your battery", "Խնայել մարտկոցդ", "Беречь батарею")], 0, t("More time means more advertising income.", "Ավելի շատ ժամանակը նշանակում է գովազդից ավելի շատ եկամուտ։", "Больше времени — больше дохода от рекламы.")),
    q(t("What is a filter bubble?", "Ի՞նչ է տեղեկատվական պղպջակը։", "Что такое информационный пузырь?"), [t("A program that removes viruses", "Վիրուսներ հեռացնող ծրագիր", "Программа, удаляющая вирусы"), t("A type of password", "Գաղտնաբառի տեսակ", "Вид пароля"), t("Seeing mostly what you already agree with", "Երբ հիմնականում տեսնում ես այն, ինչի հետ արդեն համաձայն ես", "Когда видишь в основном то, с чем уже согласен")], 2, t("It makes one opinion look like everyone's.", "Այդ դեպքում մեկ կարծիքը բոլորինն է թվում։", "Из-за него одно мнение кажется общим.")),
    q(t("Why does a feed often show things that make people angry?", "Ինչո՞ւ է հոսքը հաճախ ցույց տալիս մարդկանց բարկացնող նյութեր։", "Почему лента часто показывает то, что злит людей?"), [t("The law requires it", "Օրենքն է պահանջում", "Так требует закон"), t("Angry posts get many reactions", "Բարկացնող գրառումները շատ արձագանքներ են ստանում", "Злые посты собирают много реакций"), t("Calm people don't use phones", "Հանգիստ մարդիկ հեռախոս չեն օգտագործում", "Спокойные люди не пользуются телефонами")], 1, t("The algorithm counts reactions, not kindness.", "Ալգորիթմը հաշվում է արձագանքները, ոչ թե բարությունը։", "Алгоритм считает реакции, а не доброту.")),
    q(t("Which action gives you more control of your feed?", "Ո՞ր գործողությունն է մեծացնում վերահսկողությունդ հոսքի նկատմամբ։", "Какое действие даёт тебе больше контроля над лентой?"), [t("Watching whatever comes next", "Նայել այն, ինչ հաջորդը կգա", "Смотреть всё, что идёт дальше"), t("Turning on all notifications", "Միացնել բոլոր ծանուցումները", "Включить все уведомления"), t("Commenting on what makes you angry", "Մեկնաբանել այն, ինչ բարկացնում է", "Комментировать то, что злит"), t("Pressing \"not interested\" and searching yourself", "Սեղմել «ինձ չի հետաքրքրում» և ինքնուրույն որոնել", "Нажимать «не интересно» и искать самому")], 3, t("Your signals teach the algorithm.", "Քո ազդանշանները սովորեցնում են ալգորիթմին։", "Твои сигналы обучают алгоритм.")),
  ],
);

const aiChatbots = lesson(
  "ai-chatbots",
  ["How AI chatbots work and why they err", "Ինչպես են աշխատում ԱԲ չաթբոտերը և ինչու են սխալվում", "Как работают ИИ-чат-боты и почему ошибаются"],
  {
    en: ["Explain in simple words how a chatbot makes an answer", "Check an answer before using it", "Use AI honestly in schoolwork"],
    hy: ["Պարզ բառերով բացատրել, թե ինչպես է չաթբոտը պատասխան կազմում", "Ստուգել պատասխանը՝ նախքան օգտագործելը", "ԱԲ-ն ազնվորեն օգտագործել դասերի համար"],
    ru: ["Простыми словами объяснять, как чат-бот составляет ответ", "Проверять ответ, прежде чем использовать", "Честно пользоваться ИИ в учёбе"],
  },
  {
    en: `You ask a chatbot who wrote a poem. It answers at once, politely and confidently. And wrongly. How can a machine that "knows everything" make things up?

## It continues text

A chatbot is built on a **language model**. The model has been trained on an enormous amount of text and has learned which pieces of text usually follow which. It builds an answer piece by piece, each time choosing a likely continuation:

> "In spring the trees..." → "bloom" is likely, "sing" isn't.

So "likely" and "true" often go together, but not always. The model has no feeling that it doesn't know. An invented answer that sounds convincing is called a **hallucination**. Some chatbots also search the internet, which helps, but they can still misread a page.

## Where mistakes are common

- exact quotations, names of books, links and dates;
- recent events, if it doesn't search;
- small towns, rare topics, less widely used languages;
- long calculations;
- questions with a false idea inside: "Why did Tumanyan write *War and Peace*?"

It can also repeat **unfair stereotypes** that were in its texts.

## Check in three moves

1. Find the fact in a textbook, an encyclopedia or an official site.
2. Open the link it gave: does the page exist, and does it say that?
3. Ask yourself: what would it cost me if this is wrong?

~~~sim
safety level=care
- Don't type in full names, addresses, passwords, documents, or other people's secrets and photos.
- For health, medicine, law or danger, ask an adult or a specialist. A chatbot isn't a doctor.
- A bot can sound like a friend, but it is a program. If you feel bad, talk to a person you trust.
- Many services have an age limit. Read it with your parents.
~~~

## Honest help

~~~sim
sort
Is this help or cheating?
# Help | Cheating
- "Explain fractions in another way" = 1
- "Ask me ten questions on this topic" = 1
- "Find weak places in my essay" = 1
- Handing in a text written by a bot as your own = 2
- Asking it for test answers during the test = 2
> If the thinking was done for you, you didn't learn. Follow your teacher's rules, and say where you used AI.
~~~

## Practice

1. Ask a chatbot about your town and check three facts.
2. Ask it for a book on a topic, then find out whether the book exists.
3. Write a rule for your class: when may AI be used?`,
    hy: `Չաթբոտին հարցնում ես, թե ով է գրել որևէ բանաստեղծություն։ Այն պատասխանում է միանգամից, քաղաքավարի և վստահ։ Եվ սխալ։ Ինչպե՞ս կարող է «ամեն ինչ իմացող» մեքենան հորինել։

## Այն շարունակում է տեքստը

Չաթբոտի հիմքում **լեզվական մոդելն** է։ Մոդելը սովորել է հսկայական քանակությամբ տեքստերից և գիտի, թե տեքստի որ կտորը սովորաբար որին է հաջորդում։ Պատասխանը կազմում է կտոր առ կտոր՝ ամեն անգամ ընտրելով հավանական շարունակություն․

> «Գարնանը ծառերը...» → «ծաղկում են» շարունակությունը հավանական է, «երգում են»-ը՝ ոչ։

Ուրեմն «հավանականն» ու «ճշմարիտը» հաճախ համընկնում են, բայց ոչ միշտ։ Մոդելը չի զգում, որ չգիտի։ Հորինված, բայց համոզիչ հնչող պատասխանը կոչվում է **հալյուցինացիա**։ Որոշ չաթբոտեր նաև համացանցում են որոնում, և դա օգնում է, բայց դրանք կարող են նաև էջը սխալ հասկանալ։

## Որտե՞ղ են սխալները հաճախ

- ճշգրիտ մեջբերումներ, գրքերի անուններ, հղումներ և թվականներ,
- վերջին իրադարձություններ, եթե այն չի որոնում,
- փոքր քաղաքներ, հազվադեպ թեմաներ, քիչ տարածված լեզուներ,
- երկար հաշվարկներ,
- հարցեր, որոնց մեջ սխալ միտք կա․ «Ինչո՞ւ է Թումանյանը գրել "Պատերազմ և խաղաղությունը"»։

Այն կարող է նաև կրկնել **անարդար կարծրատիպեր**, որոնք եղել են տեքստերում։

## Ստուգի՛ր երեք քայլով

1. Գտի՛ր փաստը դասագրքում, հանրագիտարանում կամ պաշտոնական կայքում։
2. Բացի՛ր տված հղումը․ էջը գոյություն ունի՞, և այնտեղ դա՞ է գրված։
3. Հարցրո՛ւ քեզ․ ի՞նչ կկորցնեմ, եթե սա սխալ է։

~~~sim
safety level=care
- Մի՛ գրիր անուն-ազգանուն, հասցե, գաղտնաբառ, փաստաթուղթ, ինչպես նաև ուրիշների գաղտնիքներն ու լուսանկարները։
- Առողջության, դեղերի, օրենքի կամ վտանգի հարցերում դիմի՛ր մեծահասակին կամ մասնագետին։ Չաթբոտը բժիշկ չէ։
- Բոտը կարող է ընկերոջ պես խոսել, բայց ծրագիր է։ Եթե քեզ վատ ես զգում, խոսի՛ր մարդու հետ, ում վստահում ես։
- Շատ ծառայություններ տարիքային սահմանափակում ունեն։ Ծնողներիդ հետ կարդա՛ այն։
~~~

## Ազնիվ օգնություն

~~~sim
sort
Օգնությո՞ւն է, թե՞ խաբեություն։
# Օգնություն | Խաբեություն
- «Կոտորակներն այլ կերպ բացատրիր» = 1
- «Այս թեմայից ինձ տասը հարց տուր» = 1
- «Գտիր շարադրությանս թույլ տեղերը» = 1
- Բոտի գրած տեքստը հանձնել որպես քոնը = 2
- Թեստի ժամանակ պատասխանները հարցնել բոտից = 2
> Եթե քո փոխարեն ուրիշն է մտածել, դու չես սովորել։ Հետևի՛ր ուսուցչիդ կանոններին և նշի՛ր, թե որտեղ ես օգտագործել ԱԲ։
~~~

## Առաջադրանքներ

1. Չաթբոտին հարցրո՛ւ քո քաղաքի կամ գյուղի մասին և ստուգի՛ր երեք փաստ։
2. Խնդրի՛ր որևէ թեմայով գիրք առաջարկել, հետո պարզի՛ր՝ այդ գիրքը գոյություն ունի՞։
3. Դասարանի համար կանոն գրի՛ր․ ե՞րբ կարելի է ԱԲ օգտագործել։`,
    ru: `Ты спрашиваешь чат-бота, кто написал стихотворение. Он отвечает сразу, вежливо и уверенно. И неверно. Как машина, которая «знает всё», может выдумывать?

## Он продолжает текст

В основе чат-бота — **языковая модель**. Её обучили на огромном количестве текстов, и она усвоила, какие кусочки текста обычно идут за какими. Ответ она строит кусочек за кусочком, каждый раз выбирая вероятное продолжение:

> «Весной деревья...» → «цветут» вероятно, «поют» — нет.

Поэтому «вероятно» и «верно» часто совпадают, но не всегда. Модель не чувствует, что чего-то не знает. Выдуманный, но убедительный ответ называют **галлюцинацией**. Некоторые чат-боты ещё и ищут в интернете — это помогает, но и страницу они могут понять неправильно.

## Где ошибки особенно часты

- точные цитаты, названия книг, ссылки и даты;
- недавние события, если бот не ищет в сети;
- маленькие города, редкие темы, менее распространённые языки;
- длинные вычисления;
- вопросы с ложной мыслью внутри: «Почему Туманян написал "Войну и мир"?»

Ещё он может повторять **несправедливые стереотипы** из своих текстов.

## Проверка в три хода

1. Найди факт в учебнике, энциклопедии или на официальном сайте.
2. Открой ссылку, которую он дал: есть ли такая страница и написано ли там это?
3. Спроси себя: чего мне будет стоить ошибка?

~~~sim
safety level=care
- Не вводи имена с фамилиями, адреса, пароли, документы, чужие тайны и фотографии.
- Если речь о здоровье, лекарствах, законе или опасности, спроси взрослого или специалиста. Чат-бот — не врач.
- Бот может говорить как друг, но это программа. Если тебе плохо, поговори с человеком, которому доверяешь.
- У многих сервисов есть возрастное ограничение. Прочитай о нём вместе с родителями.
~~~

## Честная помощь

~~~sim
sort
Это помощь или обман?
# Помощь | Обман
- «Объясни дроби по-другому» = 1
- «Задай мне десять вопросов по теме» = 1
- «Найди слабые места в моём сочинении» = 1
- Сдать написанный ботом текст как свой = 2
- Спрашивать у бота ответы во время теста = 2
> Если думали за тебя, ты не научился. Соблюдай правила учителя и пиши, где использовал ИИ.
~~~

## Задания

1. Спроси чат-бота о своём городе или селе и проверь три факта.
2. Попроси посоветовать книгу по теме, а потом выясни, существует ли она.
3. Напиши правило для класса: когда можно пользоваться ИИ?`,
  },
  [
    q(t("How does a chatbot based on a language model make an answer?", "Ինչպե՞ս է պատասխան կազմում լեզվական մոդելի վրա հիմնված չաթբոտը։", "Как составляет ответ чат-бот на основе языковой модели?"), [t("A person types it very fast", "Մարդն է շատ արագ գրում", "Его очень быстро печатает человек"), t("It copies one page of an encyclopedia", "Պատճենում է հանրագիտարանի մեկ էջը", "Копирует страницу энциклопедии"), t("It chooses likely pieces of text one after another", "Իրար հետևից ընտրում է տեքստի հավանական կտորներ", "Один за другим выбирает вероятные кусочки текста"), t("It remembers everything that is true", "Հիշում է ամեն ճշմարիտ բան", "Помнит всё, что верно")], 2, t("Likely isn't always true.", "Հավանականը միշտ չէ, որ ճշմարիտ է։", "Вероятное не всегда верно.")),
    q(t("What is a chatbot \"hallucination\"?", "Ի՞նչ է չաթբոտի «հալյուցինացիան»։", "Что такое «галлюцинация» чат-бота?"), [t("An invented answer that sounds convincing", "Հորինված պատասխան, որը համոզիչ է հնչում", "Выдуманный ответ, который звучит убедительно"), t("A colourful picture", "Գունավոր նկար", "Яркая картинка"), t("A slow connection", "Դանդաղ կապ", "Медленная связь")], 0, t("The bot sounds just as confident when it is wrong.", "Բոտը նույնքան վստահ է հնչում, երբ սխալվում է։", "Ошибаясь, бот звучит так же уверенно.")),
    q(t("Which question to a chatbot is the safest?", "Չաթբոտին ուղղված ո՞ր հարցն է ամենաապահովը։", "Какой запрос к чат-боту самый безопасный?"), [t("Here is my friend's secret, what do you think?", "Ահա ընկերոջս գաղտնիքը, ի՞նչ կասես", "Вот тайна моего друга, что скажешь?"), t("Explain photosynthesis simply", "Պարզ բացատրիր ֆոտոսինթեզը", "Объясни просто фотосинтез"), t("Here is a photo of my mother's passport", "Ահա մայրիկիս անձնագրի լուսանկարը", "Вот фото маминого паспорта")], 1, t("It contains no personal data.", "Դրա մեջ անձնական տվյալներ չկան։", "В нём нет личных данных.")),
    q(t("A bot gives you a quotation for your report. What do you do first?", "Բոտը զեկույցիդ համար մեջբերում է տալիս։ Ի՞նչ ես անում առաջինը։", "Бот дал цитату для твоего доклада. Что сделать сначала?"), [t("Put it in as it is", "Դնում եմ այնպես, ինչպես կա", "Вставить как есть"), t("Ask the bot if it is sure", "Հարցնում եմ բոտին՝ վստա՞հ է", "Спросить бота, уверен ли он"), t("Make it longer", "Երկարացնում եմ այն", "Сделать её длиннее"), t("Find it in the original source", "Գտնում եմ սկզբնաղբյուրում", "Найти её в первоисточнике")], 3, t("Exact quotations are often invented.", "Ճշգրիտ մեջբերումները հաճախ հորինված են լինում։", "Точные цитаты часто бывают выдуманы.")),
  ],
);

const copyright = lesson(
  "copyright",
  ["Whose picture is it? Copyright", "Ո՞ւմն է նկարը․ հեղինակային իրավունք", "Чья это картинка? Авторское право"],
  {
    en: ["Know what copyright protects and for how long", "Use other people's work legally", "Name a source correctly"],
    hy: ["Իմանալ, թե ինչ է պաշտպանում հեղինակային իրավունքը և որքան ժամանակ", "Օրինական օգտագործել ուրիշների գործերը", "Ճիշտ նշել աղբյուրը"],
    ru: ["Знать, что защищает авторское право и сколько оно длится", "Законно пользоваться чужими работами", "Правильно указывать источник"],
  },
  {
    en: `You drew a dragon. A week later a stranger sells T-shirts with your dragon. Unfair? The law thinks so too. **Copyright** is the author's right to decide how their work is used.

## What is protected?

Texts, music, photos, drawings, films, programs, games. Protection appears **by itself** as soon as the work is created: you don't have to register it or add the © sign. A schoolchild's work is protected in the same way as a famous artist's.

Not protected: ideas, facts and news as such. Everyone may write a story about a dragon, but not copy yours.

## "I found it in a search engine"

A search engine shows pictures, it doesn't own them. "Everybody does it" and "I'm not earning from it" aren't permission either.

## How long does it last?

In Armenia and Russia the general rule is the author's life plus **70 years** after death. Then the work passes into the **public domain**. Hovhannes Tumanyan died in 1923, so his poems may be printed freely. But a new recording, drawing or translation of them has its own author.

## What you may use

1. Your **own** work.
2. Works in the **public domain**.
3. Works with an open licence such as **Creative Commons**. Read the conditions: BY means name the author, NC means not for profit, ND means don't change it.
4. A short **quotation**, with the author and source, to explain or discuss.
5. Anything the author has **allowed**. Just ask!

A source line for a report: *Author, title, site, licence, date you opened it.*

~~~sim
sort
May you do it without asking?
# Yes | No, ask first
- Print a poem by Tumanyan in the school paper = 1
- Quote two sentences in a report and name the author = 1
- Use a CC BY photo and name the author = 1
- Put a whole new song under your public video = 2
- Upload a scanned textbook = 2
- Sell badges with someone's drawing = 2
> Naming the author is polite and often required, but by itself it isn't permission.
~~~

**Plagiarism** is passing off another person's work as your own. It is dishonest even when copyright has expired.

## Practice

1. Find three pictures with an open licence for a project and write source lines.
2. Check the licence of one song that you use in videos.
3. Decide on what conditions you would let others use your drawings.`,
    hy: `Վիշապ ես նկարել։ Մեկ շաբաթ անց անծանոթը քո վիշապով շապիկներ է վաճառում։ Անարդա՞ր է։ Օրենքն էլ է այդպես համարում։ **Հեղինակային իրավունքը** հեղինակի իրավունքն է՝ որոշելու, թե ինչպես օգտագործել իր ստեղծագործությունը։

## Ի՞նչն է պաշտպանված

Տեքստեր, երաժշտություն, լուսանկարներ, նկարներ, ֆիլմեր, ծրագրեր, խաղեր։ Պաշտպանությունն առաջանում է **ինքնաբերաբար**՝ հենց ստեղծելու պահից․ պետք չէ գրանցել կամ © նշանը դնել։ Աշակերտի գործը պաշտպանված է նույն կերպ, ինչ հայտնի նկարչինը։

Պաշտպանված չեն գաղափարները, փաստերը և լուրերն ինքնին։ Վիշապի մասին պատմություն կարող է գրել ամեն մեկը, բայց քոնը պատճենել չի կարելի։

## «Որոնողական կայքում եմ գտել»

Որոնողական կայքը նկարները ցույց է տալիս, բայց դրանց տերը չէ։ «Բոլորն են այդպես անում» և «ես դրանից չեմ վաստակում» պատճառաբանությունները նույնպես թույլտվություն չեն։

## Որքա՞ն է այն տևում

Հայաստանում և Ռուսաստանում ընդհանուր կանոնը հեղինակի կյանքն է՝ գումարած **70 տարի** մահից հետո։ Հետո ստեղծագործությունն անցնում է **հանրային սեփականության**։ Հովհաննես Թումանյանը մահացել է 1923 թվականին, ուստի նրա բանաստեղծությունները կարելի է ազատ տպել։ Բայց դրանց նոր ձայնագրությունը, նկարազարդումը կամ թարգմանությունն իր հեղինակն ունի։

## Ինչի՞ց կարող ես օգտվել

1. Քո **սեփական** գործերից։
2. **Հանրային սեփականություն** դարձած գործերից։
3. Բաց լիցենզիայով գործերից, օրինակ՝ **Creative Commons**։ Կարդա՛ պայմանները․ BY՝ նշի՛ր հեղինակին, NC՝ ոչ շահույթի համար, ND՝ մի՛ փոփոխիր։
4. Կարճ **մեջբերումից**՝ հեղինակի և աղբյուրի նշումով, բացատրելու կամ քննարկելու համար։
5. Այն ամենից, ինչ հեղինակը **թույլ է տվել**։ Պարզապես հարցրո՛ւ։

Աղբյուրի տողը զեկույցի համար՝ *հեղինակ, վերնագիր, կայք, լիցենզիա, բացելու ամսաթիվ*։

~~~sim
sort
Կարելի՞ է անել առանց հարցնելու։
# Այո | Ոչ, նախ հարցրու
- Թումանյանի բանաստեղծությունը տպել դպրոցի թերթում = 1
- Զեկույցում մեջբերել երկու նախադասություն և նշել հեղինակին = 1
- Օգտագործել CC BY լուսանկար և նշել հեղինակին = 1
- Բաց տեսանյութի տակ դնել նոր երգն ամբողջությամբ = 2
- Համացանցում տեղադրել սկանավորած դասագիրքը = 2
- Վաճառել կրծքանշաններ ուրիշի նկարով = 2
> Հեղինակին նշելը քաղաքավարի է և հաճախ պարտադիր, բայց ինքնին թույլտվություն չէ։
~~~

**Գրագողությունն** ուրիշի գործը որպես քոնը ներկայացնելն է։ Դա անազնիվ է, նույնիսկ երբ հեղինակային իրավունքի ժամկետն անցել է։

## Առաջադրանքներ

1. Նախագծի համար գտի՛ր բաց լիցենզիայով երեք նկար և գրի՛ր աղբյուրի տողերը։
2. Ստուգի՛ր տեսանյութերումդ օգտագործած մեկ երգի լիցենզիան։
3. Որոշի՛ր, թե ինչ պայմաններով ուրիշներին թույլ կտաս օգտագործել նկարներդ։`,
    ru: `Ты нарисовал дракона. Через неделю незнакомец продаёт футболки с твоим драконом. Нечестно? Закон тоже так считает. **Авторское право** — это право автора решать, как используют его работу.

## Что защищено?

Тексты, музыка, фото, рисунки, фильмы, программы, игры. Защита появляется **сама**, как только произведение создано: регистрировать его или ставить знак © не нужно. Работа школьника защищена так же, как работа известного художника.

Не защищены идеи, факты и новости как таковые. Историю про дракона может написать каждый, но не скопировать твою.

## «Я нашёл в поисковике»

Поисковик показывает картинки, но не владеет ими. «Все так делают» и «я на этом не зарабатываю» — тоже не разрешение.

## Сколько это длится?

В Армении и России общее правило — жизнь автора плюс **70 лет** после смерти. Потом произведение переходит в **общественное достояние**. Ованес Туманян умер в 1923 году, поэтому его стихи можно печатать свободно. Но у новой записи, иллюстрации или перевода есть свой автор.

## Чем можно пользоваться

1. **Своими** работами.
2. Произведениями в **общественном достоянии**.
3. Работами с открытой лицензией, например **Creative Commons**. Прочитай условия: BY — назови автора, NC — не ради прибыли, ND — не изменяй.
4. Короткой **цитатой** с автором и источником, чтобы пояснить или обсудить.
5. Всем, что автор **разрешил**. Просто спроси!

Строка источника для доклада: *автор, название, сайт, лицензия, дата, когда ты его открыл*.

~~~sim
sort
Можно ли это делать без спроса?
# Да | Нет, сначала спроси
- Напечатать стихотворение Туманяна в школьной газете = 1
- Процитировать в докладе два предложения и назвать автора = 1
- Взять фото с лицензией CC BY и назвать автора = 1
- Поставить новую песню целиком в своё открытое видео = 2
- Выложить отсканированный учебник = 2
- Продавать значки с чужим рисунком = 2
> Назвать автора вежливо и часто обязательно, но само по себе это не разрешение.
~~~

**Плагиат** — это когда чужую работу выдают за свою. Это нечестно, даже когда срок авторского права истёк.

## Задания

1. Найди для проекта три картинки с открытой лицензией и напиши строки источников.
2. Проверь лицензию одной песни, которую используешь в видео.
3. Реши, на каких условиях ты разрешил бы другим пользоваться своими рисунками.`,
  },
  [
    q(t("When does copyright in your drawing begin?", "Ե՞րբ է սկսվում քո նկարի հեղինակային իրավունքը։", "Когда возникает авторское право на твой рисунок?"), [t("When you turn 18", "Երբ դառնաս 18 տարեկան", "Когда тебе исполнится 18"), t("After you pay a fee", "Վճար կատարելուց հետո", "После оплаты пошлины"), t("When it gets 100 likes", "Երբ 100 հավանում ստանա", "Когда наберёт 100 лайков"), t("As soon as you create it", "Հենց այն ստեղծելու պահից", "Как только ты его создал")], 3, t("No registration is needed.", "Գրանցել պետք չէ։", "Регистрация не нужна.")),
    q(t("How long does copyright generally last in Armenia and Russia?", "Ընդհանուր կանոնով որքա՞ն է տևում հեղինակային իրավունքը Հայաստանում և Ռուսաստանում։", "Сколько, как правило, длится авторское право в Армении и России?"), [t("One year", "Մեկ տարի", "Один год"), t("The author's life and 70 years after", "Հեղինակի կյանքի ընթացքում և մահից 70 տարի հետո", "Жизнь автора и 70 лет после смерти"), t("Until the work is posted online", "Մինչև գործը հայտնվի համացանցում", "Пока работу не выложат в сеть")], 1, t("After that the work is in the public domain.", "Դրանից հետո գործը հանրային սեփականություն է։", "После этого произведение — общественное достояние.")),
    q(t("A photo has the licence CC BY. What must you do?", "Լուսանկարն ունի CC BY լիցենզիա։ Ի՞նչ ես պարտավոր անել։", "У фото лицензия CC BY. Что ты обязан сделать?"), [t("Name the author", "Նշել հեղինակին", "Назвать автора"), t("Pay the search engine", "Վճարել որոնողական կայքին", "Заплатить поисковику"), t("Make it black and white", "Դարձնել սև-սպիտակ", "Сделать его чёрно-белым")], 0, t("BY stands for naming the author.", "BY նշանակում է նշել հեղինակին։", "BY означает указание авторства.")),
    q(t("You copied an essay from a book and signed it with your name. What is this called?", "Գրքից շարադրություն ես արտագրել և տակը քո անունը գրել։ Ինչպե՞ս է դա կոչվում։", "Ты переписал сочинение из книги и подписал своим именем. Как это называется?"), [t("Quotation", "Մեջբերում", "Цитата"), t("Open licence", "Բաց լիցենզիա", "Открытая лицензия"), t("Plagiarism", "Գրագողություն", "Плагиат"), t("Public domain", "Հանրային սեփականություն", "Общественное достояние")], 2, t("A quotation names the author; plagiarism hides them.", "Մեջբերումը նշում է հեղինակին, գրագողությունը՝ թաքցնում։", "Цитата называет автора, а плагиат скрывает.")),
  ],
);

const cyberbullyingLaw = lesson(
  "cyberbullying-and-law",
  ["Cyberbullying: help and the law", "Կիբերբուլինգ․ օգնություն և օրենք", "Кибербуллинг: помощь и закон"],
  {
    en: ["Recognise forms of cyberbullying", "Follow a clear plan if it happens", "Know in general what the law says and who helps"],
    hy: ["Ճանաչել կիբերբուլինգի ձևերը", "Հետևել հստակ պլանի, եթե դա պատահի", "Ընդհանուր գծերով իմանալ, թե ինչ է ասում օրենքը և ով է օգնում"],
    ru: ["Узнавать формы кибербуллинга", "Действовать по чёткому плану, если это случилось", "В общих чертах знать, что говорит закон и кто помогает"],
  },
  {
    en: `School bullying ends at the gate. **Cyberbullying** comes home with you in your pocket. It is repeated, deliberate cruelty through phones and the internet, and it is not "just the internet": the pain is real.

## Its forms

- insults and threats in messages and comments;
- spreading rumours, private messages or photos;
- fake pages in somebody's name;
- shutting one person out of the class chat on purpose;
- a crowd attacking one person.

## The plan

1. **Don't answer.** The offender is waiting for a reaction.
2. **Collect evidence**: screenshots with the name, date and address of the page.
3. **Block and report** to the platform.
4. **Tell** a parent, your class teacher, a psychologist.
5. If there are threats, extortion or intimate pictures, go to the **police** with an adult.

If you are a witness, write to the target: "I saw it. I'm on your side." Silence looks like agreement.

## What the law says

There isn't one single rule "about cyberbullying" in either country. The actions themselves can be illegal.

| | Armenia | Russia |
|---|---|---|
| Insult and slander | the Civil Code protects honour and dignity; a person can go to court | insult is an administrative offence; deliberate slander can be a crime |
| Threats, extortion | police matter | police matter |
| Spreading someone's private life | police matter or a court case | can be a crime |

Responsibility depends on age and the case, and parents often answer for the harm done by younger pupils. This is a general picture and not legal advice.

~~~sim
safety level=care
- In danger, call 112.
- Armenia: child protection hotline 0800 61 111; CyberChat for problems online 055 228 811.
- Russia: children's helpline 8-800-2000-122, or 124 from a mobile, free and anonymous.
- If you are thinking of hurting yourself, tell someone right now. You are not a burden, and help exists.
~~~

~~~sim
sort
What makes it better, and what makes it worse?
# Better | Worse
- Saving screenshots = 1
- Supporting the target in private = 1
- Telling the class teacher = 1
- Answering with insults = 2
- Forwarding "to show how awful it is" = 2
- Waiting silently for months = 2
> Evidence and people on your side stop bullying. Revenge continues it.
~~~

## Practice

1. Find the "report" button in two apps you use.
2. Write a message of support in two sentences.
3. Propose a class agreement: what we do when somebody is attacked in the chat.`,
    hy: `Դպրոցական հալածանքն ավարտվում է դարպասի մոտ։ **Կիբերբուլինգը** գրպանումդ տուն է գալիս քեզ հետ։ Դա կրկնվող, դիտավորյալ դաժանություն է հեռախոսով և համացանցով, և դա «ընդամենը համացանց» չէ․ ցավն իրական է։

## Դրա ձևերը

- վիրավորանքներ և սպառնալիքներ հաղորդագրություններում ու մեկնաբանություններում,
- ասեկոսեների, անձնական նամակների կամ լուսանկարների տարածում,
- կեղծ էջեր ուրիշի անունով,
- մեկին դիտմամբ դասարանի չատից դուրս թողնելը,
- ամբոխի հարձակումը մեկի վրա։

## Պլանը

1. **Մի՛ պատասխանիր։** Վիրավորողն արձագանքի է սպասում։
2. **Հավաքի՛ր ապացույցներ**՝ սքրինշոթներ՝ անունով, ամսաթվով և էջի հասցեով։
3. **Արգելափակի՛ր և բողոքի՛ր** հարթակին։
4. **Պատմի՛ր** ծնողիդ, դասղեկիդ, հոգեբանին։
5. Եթե կան սպառնալիքներ, շորթում կամ ինտիմ նկարներ, մեծահասակի հետ դիմի՛ր **ոստիկանություն**։

Եթե վկա ես, գրի՛ր տուժողին․ «Տեսա։ Ես քո կողմից եմ»։ Լռությունը համաձայնության է նման։

## Ի՞նչ է ասում օրենքը

Երկու երկրում էլ «կիբերբուլինգի մասին» մեկ առանձին կանոն չկա։ Անօրինական կարող են լինել հենց արարքները։

| | Հայաստան | Ռուսաստան |
|---|---|---|
| Վիրավորանք և զրպարտություն | Քաղաքացիական օրենսգիրքը պաշտպանում է պատիվն ու արժանապատվությունը, մարդը կարող է դիմել դատարան | վիրավորանքը վարչական իրավախախտում է, իսկ դիտավորյալ զրպարտությունը կարող է հանցագործություն լինել |
| Սպառնալիք, շորթում | ոստիկանության գործ է | ոստիկանության գործ է |
| Ուրիշի անձնական կյանքի մասին տվյալների տարածում | ոստիկանության կամ դատարանի գործ է | կարող է հանցագործություն լինել |

Պատասխանատվությունը կախված է տարիքից և դեպքից, իսկ փոքր աշակերտների պատճառած վնասի համար հաճախ պատասխան են տալիս ծնողները։ Սա ընդհանուր պատկեր է, ոչ թե իրավաբանական խորհուրդ։

~~~sim
safety level=care
- Վտանգի դեպքում զանգի՛ր 112։
- Հայաստան․ երեխաների պաշտպանության թեժ գիծ՝ 0800 61 111, CyberChat՝ համացանցի խնդիրների համար՝ 055 228 811։
- Ռուսաստան․ մանկական վստահության հեռախոս՝ 8-800-2000-122 կամ բջջայինից՝ 124, անվճար և անանուն։
- Եթե մտածում ես քեզ վնասելու մասին, հենց հիմա ասա՛ մեկին։ Դու բեռ չես, և օգնություն կա։
~~~

~~~sim
sort
Ի՞նչն է լավացնում, և ի՞նչն է վատացնում վիճակը։
# Լավացնում է | Վատացնում է
- Պահպանել սքրինշոթները = 1
- Անձնական նամակով աջակցել տուժողին = 1
- Պատմել դասղեկին = 1
- Պատասխանել վիրավորանքով = 2
- Տարածել՝ «տեսեք, թե որքան զզվելի է» = 2
- Ամիսներով լուռ սպասել = 2
> Հալածանքը կանգնեցնում են ապացույցներն ու կողքիդ կանգնած մարդիկ։ Վրեժը շարունակում է այն։
~~~

## Առաջադրանքներ

1. Քո օգտագործած երկու հավելվածում գտի՛ր «բողոքել» կոճակը։
2. Երկու նախադասությամբ աջակցության նամակ գրի՛ր։
3. Առաջարկի՛ր պայմանավորվել ամբողջ դասարանով․ ինչ ենք անում, երբ չատում մեկի վրա հարձակվում են։`,
    ru: `Школьная травля заканчивается у ворот. **Кибербуллинг** приходит домой вместе с тобой, в кармане. Это повторяющаяся намеренная жестокость через телефон и интернет, и это не «всего лишь интернет»: боль настоящая.

## Какой он бывает

- оскорбления и угрозы в сообщениях и комментариях;
- распространение слухов, личной переписки или фото;
- поддельные страницы от чужого имени;
- когда кого-то нарочно исключают из чата класса;
- когда толпа нападает на одного.

## План

1. **Не отвечай.** Обидчик ждёт реакции.
2. **Собери доказательства**: скриншоты с именем, датой и адресом страницы.
3. **Заблокируй и пожалуйся** платформе.
4. **Расскажи** родителям, классному руководителю, психологу.
5. Если есть угрозы, вымогательство или интимные снимки, идите в **полицию** вместе со взрослым.

Если ты свидетель, напиши тому, на кого напали: «Я видел. Я на твоей стороне». Молчание похоже на согласие.

## Что говорит закон

Одного отдельного правила «о кибербуллинге» нет ни в той, ни в другой стране. Незаконными могут быть сами поступки.

| | Армения | Россия |
|---|---|---|
| Оскорбление и клевета | Гражданский кодекс защищает честь и достоинство, человек может обратиться в суд | оскорбление — административное правонарушение, а намеренная клевета может быть преступлением |
| Угрозы, вымогательство | дело полиции | дело полиции |
| Распространение сведений о чужой частной жизни | дело полиции или суда | может быть преступлением |

Ответственность зависит от возраста и обстоятельств, а за вред, причинённый младшими, часто отвечают родители. Это общая картина, а не юридическая консультация.

~~~sim
safety level=care
- В опасности звони 112.
- Армения: горячая линия защиты детей 0800 61 111; CyberChat, если проблема в сети, 055 228 811.
- Россия: детский телефон доверия 8-800-2000-122 или 124 с мобильного, бесплатно и анонимно.
- Если думаешь о том, чтобы навредить себе, скажи кому-нибудь прямо сейчас. Ты не обуза, и помощь есть.
~~~

~~~sim
sort
От чего становится лучше, а от чего хуже?
# Лучше | Хуже
- Сохранить скриншоты = 1
- Поддержать пострадавшего в личном сообщении = 1
- Рассказать классному руководителю = 1
- Ответить оскорблениями = 2
- Переслать, «чтобы все увидели, какой ужас» = 2
- Месяцами молча ждать = 2
> Травлю останавливают доказательства и люди рядом. Месть её продолжает.
~~~

## Задания

1. Найди кнопку «пожаловаться» в двух приложениях, которыми пользуешься.
2. Напиши сообщение поддержки из двух предложений.
3. Предложи договор класса: что мы делаем, когда на кого-то нападают в чате.`,
  },
  [
    q(t("Why shouldn't you answer a cyberbully with insults?", "Ինչո՞ւ չպետք է կիբերբուլինգով զբաղվողին վիրավորանքով պատասխանել։", "Почему не стоит отвечать обидчику в сети оскорблениями?"), [t("Insults cost money", "Վիրավորանքը վճարովի է", "Оскорбления платные"), t("A reaction is what the offender wants", "Վիրավորողը հենց արձագանքի է սպասում", "Обидчик как раз ждёт реакции"), t("The app will crash", "Հավելվածը կփչանա", "Приложение сломается")], 1, t("An angry reply feeds the attack and spoils your evidence.", "Չար պատասխանը սնում է հարձակումը և փչացնում ապացույցներդ։", "Злой ответ подпитывает травлю и портит твои доказательства.")),
    q(t("Which screenshot is the most useful evidence?", "Ո՞ր սքրինշոթն է ամենաօգտակար ապացույցը։", "Какой скриншот полезнее всего как доказательство?"), [t("One with only the insult cropped out", "Միայն վիրավորանքը՝ կտրված", "Только вырезанное оскорбление"), t("A blurred one", "Աղոտը", "Размытый"), t("One with a funny sticker added", "Ծիծաղելի սթիքերով զարդարվածը", "С добавленным смешным стикером"), t("One that shows the name, date and address", "Որտեղ երևում են անունը, ամսաթիվը և հասցեն", "Где видны имя, дата и адрес")], 3, t("It shows who, when and where.", "Այն ցույց է տալիս՝ ով, երբ և որտեղ։", "Он показывает, кто, когда и где.")),
    q(t("Someone threatens to publish a private photo unless they are paid. What is right?", "Մեկը սպառնում է հրապարակել անձնական լուսանկարը, եթե գումար չտան։ Ի՞նչն է ճիշտ։", "Кто-то угрожает выложить личное фото, если не заплатят. Как правильно?"), [t("Don't pay, save evidence, tell an adult and the police", "Չվճարել, պահպանել ապացույցները, ասել մեծահասակին և ոստիկանությանը", "Не платить, сохранить доказательства, сказать взрослому и полиции"), t("Pay once and forget it", "Մեկ անգամ վճարել և մոռանալ", "Заплатить один раз и забыть"), t("Send one more photo", "Եվս մեկ լուսանկար ուղարկել", "Отправить ещё одно фото")], 0, t("This is extortion; payment usually brings new demands.", "Սա շորթում է․ վճարելուց հետո սովորաբար նոր պահանջներ են գալիս։", "Это вымогательство: после оплаты обычно требуют ещё.")),
    q(t("How can a witness help the person under attack?", "Ինչպե՞ս կարող է վկան օգնել նրան, ում վրա հարձակվում են։", "Как свидетель может помочь тому, на кого напали?"), [t("Forward the post to everyone", "Գրառումն ուղարկել բոլորին", "Переслать пост всем"), t("Say nothing at all", "Ընդհանրապես ոչինչ չասել", "Совсем ничего не говорить"), t("Write words of support and tell an adult", "Աջակցության խոսք գրել և ասել մեծահասակին", "Написать слова поддержки и рассказать взрослому")], 2, t("Support breaks the feeling of being alone.", "Աջակցությունը փարատում է մենակության զգացումը։", "Поддержка снимает чувство одиночества.")),
  ],
);

export const cyberGrade8: CourseSeed = {
  subject: "cyber",
  grade: 8,
  title: t("Digital safety · Grade 8: think before you trust", "Թվային անվտանգություն · 8-րդ դասարան․ մտածի՛ր, հետո վստահի՛ր", "Цифровая безопасность · 8 класс: подумай, потом доверяй"),
  description: t(
    "An experimental course: phishing, two-factor login, privacy, deepfakes, algorithms, AI chatbots, copyright and cyberbullying.",
    "Փորձարարական դասընթաց․ ֆիշինգ, երկգործոն մուտք, գաղտնիություն, դիփֆեյքեր, ալգորիթմներ, ԱԲ չաթբոտեր, հեղինակային իրավունք և կիբերբուլինգ։",
    "Экспериментальный курс: фишинг, двухфакторный вход, приватность, дипфейки, алгоритмы, ИИ-чат-боты, авторское право и кибербуллинг.",
  ),
  curriculumNotes: {
    armenia: t(
      "Not a separate school subject. The topics support lessons on digital literacy, computer science and social studies. Laws and phone numbers were checked in December 2026.",
      "Առանձին դպրոցական առարկա չէ։ Թեմաները լրացնում են թվային գրագիտության, համակարգչային գիտության և հասարակագիտության դասերը։ Օրենքներն ու հեռախոսահամարները ստուգվել են 2026 թվականի դեկտեմբերին։",
      "Не отдельный школьный предмет. Темы дополняют уроки цифровой грамотности, информатики и обществознания. Законы и телефоны проверены в декабре 2026 года.",
    ),
    russia: t(
      "Not a separate compulsory subject here. The topics support computer science and social studies. Laws and phone numbers were checked in December 2026.",
      "Այստեղ առանձին պարտադիր առարկա չէ։ Թեմաները լրացնում են ինֆորմատիկան և հասարակագիտությունը։ Օրենքներն ու հեռախոսահամարները ստուգվել են 2026 թվականի դեկտեմբերին։",
      "Не отдельный обязательный предмет. Темы дополняют информатику и обществознание. Законы и телефоны проверены в декабре 2026 года.",
    ),
  },
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    {
      title: t("Protecting accounts", "Հաշիվների պաշտպանություն", "Защита аккаунтов"),
      summary: t("Recognise phishing, add a second lock and control your footprint.", "Ճանաչել ֆիշինգը, ավելացնել երկրորդ կողպեքը և վերահսկել թվային հետքը։", "Узнавать фишинг, добавить второй замок и управлять своим следом."),
      lessons: [phishing, twoFactor, privacyFootprint],
    },
    {
      title: t("What to believe", "Ինչին հավատալ", "Чему верить"),
      summary: t("Check fakes, understand feeds and use AI chatbots with care.", "Ստուգել կեղծիքները, հասկանալ հոսքերը և զգույշ օգտվել ԱԲ չաթբոտերից։", "Проверять фейки, понимать ленты и осторожно пользоваться ИИ-чат-ботами."),
      lessons: [fakesDeepfakes, algorithms, aiChatbots],
    },
    {
      title: t("Rights and respect", "Իրավունքներ և հարգանք", "Права и уважение"),
      summary: t("Use other people's work honestly and stop cyberbullying.", "Ազնվորեն օգտագործել ուրիշների գործերը և կանգնեցնել կիբերբուլինգը։", "Честно пользоваться чужими работами и останавливать кибербуллинг."),
      lessons: [copyright, cyberbullyingLaw],
    },
  ],
};
