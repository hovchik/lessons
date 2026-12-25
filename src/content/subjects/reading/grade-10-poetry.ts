import { lesson, match, q, t } from "../../types";
import { verse } from "./kit";

const shelley = verse(`I met a traveller from an antique land,
Who said—"Two vast and trunkless legs of stone
Stand in the desert.... Near them, on the sand,
Half sunk a shattered visage lies, whose frown,
And wrinkled lip, and sneer of cold command,
Tell that its sculptor well those passions read
Which yet survive, stamped on these lifeless things,
The hand that mocked them, and the heart that fed;
And on the pedestal, these words appear:
My name is Ozymandias, King of Kings;
Look on my Works, ye Mighty, and despair!
Nothing beside remains. Round the decay
Of that colossal Wreck, boundless and bare
The lone and level sands stretch far away."`);

const tyutchev = verse(`Молчи, скрывайся и таи
И чувства и мечты свои —
Пускай в душевной глубине
Встают и заходят оне
Безмолвно, как звезды в ночи, —
Любуйся ими — и молчи.

Как сердцу высказать себя?
Другому как понять тебя?
Поймёт ли он, чем ты живёшь?
Мысль изреченная есть ложь.
Взрывая, возмутишь ключи, —
Питайся ими — и молчи.

Лишь жить в себе самом умей —
Есть целый мир в душе твоей
Таинственно-волшебных дум;
Их оглушит наружный шум,
Дневные разгонят лучи, —
Внимай их пенью — и молчи!..`);

const siamanto = verse(`Ավա՜ղ, ապարանքի մը պես մեծ էիր և շքեղ,
Ու ես՝ երդիքներուդ սպիտակ կատարեն,
Աստղածորան գիշերներու լույսին հետ,
Վարեն, ահեղավազ Եփրատին կ՚ունկնդրեի…

Արցունքո՜վ, արցունքո՜վ լսեցի, որ ավերակ առ ավերակ
Քու լայնանիստ պատերդ իրարու վրա կործանեցին,
Սարսափի օր մը, կոտորածի օր մը, օր մը արյունի…
Զքեզ եզերող պարտեզիդ ծաղիկներուն վրա։

Ու մոխրացա՜վ այն սենյակը կապույտ,
Որուն որմերուն ետև և գորգերուն վրա
Իմ երջանիկ մանկությունս կը հրճվեր,
Եվ կյանքս կ՚աճեր, և հոգիս իր թևերը կ՚առներ…

Փշրեցա՞վ, ուրեմն, այն հայելին ոսկեծիր,
Որուն եթերային խորության մեջ
Երազներս, հույսերս, սերերս և կամքս կարմիր,
Տարիներով, մտածումիս հետ, ցոլացին…

Ու բակին մեջ երգող աղբյուրը մեռա՞վ,
Ու կոտրեցա՞ն պարտեզիս ուռին ու թթենին,
Եվ այն առվակը, որ ծառերուն մեջեն կը հոսեր,
Ցամքեցա՞վ, ըսե՛, ո՞ւր է, ցամքեցա՞վ, ցամքեցա՞վ…

Օ՜, այն վանդակին կ՚երազեմ հաճախ,
Որուն մեջ գորշագույն կաքավս, առավոտուն,
Արևածագին հետ և վարդի թուփերուն դիմաց,
Զարթնումի ժամուս՝ հստակորեն կը կարգճեր…

Հայրենի՜ տուն, հավատա՛, որ մահես հետո,
Քու ավերակներուդ սևին վրա իմ հոգիս
Պիտի գա, որպես տատրակ մը տարագիր,
Իր դժբախտի երգն և արցունքը լալու…

Բայց ո՜վ պիտի բերե, ո՜վ պիտի բերե, ըսե՛,
Քու սրբազան մոխիրեդ ափ մը մոխիր,
Մահվանս օրը, իմ տրտում դագաղիս մեջ,
Հայրենիքս երգողի իմ աճյունին խառնելու…`);

export const grade10Poetry = [
  lesson(
    "ozymandias-shelley",
    ["Ozymandias — Percy Bysshe Shelley", "Օզիմանդիաս — Պերսի Բիշի Շելլի", "Озимандия — Перси Биши Шелли"],
    {
      en: ["Untangle the voices in the poem: poet, traveller, king", "Explain the irony of the inscription", "Discuss what outlives power"],
      hy: ["Տարբերել բանաստեղծության ձայները՝ բանաստեղծ, ճամփորդ, արքա", "Բացատրել արձանագրության հեգնանքը", "Քննարկել, թե ինչն է ապրում իշխանությունից երկար"],
      ru: ["Различить голоса в стихотворении: поэт, путник, царь", "Объяснить иронию надписи", "Обсудить, что переживает власть"],
    },
    {
      en: `Percy Bysshe Shelley (1792–1822), an English Romantic poet, published this sonnet in January 1818. "Ozymandias" is the Greek name of the Egyptian pharaoh Ramesses II, who ruled in the 13th century BC. Shelley wrote it in friendly competition with his friend Horace Smith, who produced a sonnet on the same subject. This is the full original text.

## Ozymandias

${shelley}

## In plain words

I met a man who had come from an ancient country. He told me that in the desert there stand two enormous legs of stone, without a body. Near them, half buried in sand, lies the broken face. By its frown and its cold, commanding sneer you can see that the sculptor understood his master's passions perfectly. Those passions have outlived both the hand of the artist who copied (and mocked) them and the heart of the king which fed them. On the pedestal are the words: "My name is Ozymandias, King of Kings; look at my works, you mighty ones, and despair!" Nothing else is left. Around the giant ruin the empty, level sand stretches away without end.

## Reading it closely

**A voice inside a voice inside a voice.** Shelley does not say "I saw". He says that he met a traveller, who saw a statue, on which a king had some words cut. The proud command reaches us at third hand, like a rumour. Once a whole people trembled at that voice; now it is something a stranger remembers on the road. The very construction of the poem shows how far away the king has gone.

**The inscription that changed its meaning.** "Look on my Works, ye Mighty, and despair!" The king meant: you will never build anything as great as this, so despair. We look round for the works, and there is only sand. And the sentence does not become false! It becomes true in another way. The mighty really should despair, because this is what will happen to their works too. Not one letter in the inscription has changed. Time has changed it. This is **irony** of the finest kind: the king himself says the opposite of what he wanted.

**Who has won?** Look at the sculptor. He was a servant; his name is not mentioned. But he "well those passions read". He saw the coldness and vanity in his master's face and dared to carve them. The word *mocked* in Shelley's time meant two things, "imitated" and "ridiculed", and here it means both. The king thought that he was ordering a monument to his greatness, and what he got was a portrait of his pride. The empire has vanished; the artist's judgement stands. And then, over the sculptor's work, came one more artist, with fourteen lines and no stone at all.

**The end.** After the shouted line comes a very short sentence: "Nothing beside remains." Then the poem slows down and grows wide. Listen to the pairs of words that begin with the same sound: *boundless and bare*, *lone and level*, *sands stretch*. The voice moves over them as the eye moves over a plain where there is nothing to stop it.

**A poem of its own time.** When Shelley wrote, Napoleon, before whom all the kings of Europe had bowed, was a prisoner on a small island. Shelley hated tyrants, and hoped. The poem does not say that every human work is useless. It says something about works that are made in order to frighten others.

## Words to know

- **trunkless** — without a body (trunk).
- **visage** — face.
- **sneer** — a scornful smile.
- **colossal** — gigantic; from *colossus*, a huge statue.

## Think about it

- What has survived from Ozymandias, and thanks to whom?
- Which "works" of our own time might look like this in three thousand years? Which might not?`,
      hy: `Անգլիացի ռոմանտիկ բանաստեղծ Պերսի Բիշի Շելլին (1792–1822) այս սոնետը տպագրել է 1818 թվականի հունվարին։ «Օզիմանդիասը» եգիպտական փարավոն Ռամզես Երկրորդի հունական անունն է. նա իշխել է մ. թ. ա. 13-րդ դարում։ Շելլին սոնետը գրել է ընկերոջ՝ Հորաս Սմիթի հետ բարեկամական մրցության մեջ, և սա էլ նույն նյութով իր սոնետն է գրել։

## Բնագիրը

${shelley}

## Թարգմանություն

*Անհանգ, բնագրին մոտ թարգմանություն՝ արված այս հավելվածի համար։*

${verse(`Հանդիպեցի մի ճամփորդի հնամենի երկրից,
Որն ասաց. «Անապատում կանգնած են քարե
Երկու հսկա ոտք՝ առանց իրանի... Մոտը, ավազի մեջ,
Կիսով չափ թաղված, ընկած է ջարդված մի դեմք,
Որի խոժոռ հոնքը, կնճռոտ շուրթն ու սառը հրամայողի քմծիծաղն
Ասում են, որ քանդակագործը լավ է կարդացել այն կրքերը,
Որոնք, այս անկենդան քարերին դրոշմված, դեռ ապրում են՝
Ապրելով ավելի երկար, քան դրանք ծաղրող ձեռքն ու սնող սիրտը։
Եվ պատվանդանին այս խոսքերն են երևում.
"Անունս Օզիմանդիաս է, արքա արքաների.
Նայե՛ք իմ գործերին, հզորնե՛ր, և հուսահատվե՛ք"։
Ուրիշ ոչինչ չի մնացել։ Այդ վիթխարի ավերակի
Փլվածքի շուրջը, անսահման ու մերկ,
Միայնակ, հարթ ավազներն են ձգվում հեռուն»։`)}

## Կարդանք ուշադիր

**Ձայն՝ ձայնի մեջ, ձայնի մեջ։** Շելլին չի ասում «տեսա»։ Ասում է, որ հանդիպեց մի ճամփորդի, որը տեսել էր մի արձան, որի վրա մի արքա խոսք էր փորագրել տվել։ Հպարտ հրամանը մեզ է հասնում երրորդ բերանից, ինչպես լուր։ Մի ժամանակ այդ ձայնից մի ամբողջ ժողովուրդ էր դողում, իսկ հիմա դա մի բան է, որ օտարականը հիշում է ճանապարհին։ Հենց բանաստեղծության կառուցվածքն է ցույց տալիս, թե որքան հեռու է գնացել արքան։

**Իմաստը փոխած արձանագրությունը։** «Նայե՛ք իմ գործերին, հզորնե՛ր, և հուսահատվե՛ք»։ Արքան ուզում էր ասել՝ դուք երբեք այսպիսի բան չեք կառուցի, ուրեմն հուսահատվեք։ Մենք աչքերով փնտրում ենք այդ գործերը, իսկ շուրջը միայն ավազ է։ Եվ խոսքը սուտ չի՛ դառնում։ Ճիշտ է դառնում ուրիշ ձևով։ Հզորներն իսկապես պետք է հուսահատվեն, որովհետև իրենց գործերին էլ նույնն է սպասում։ Արձանագրության ոչ մի տառ չի փոխվել։ Ժամանակն է փոխել այն։ Սա ամենանուրբ **հեգնանքն** է. արքան ինքն է ասում իր ուզածի հակառակը։

**Ո՞վ է հաղթել։** Նայիր քանդակագործին։ Ծառա էր. անունը չի հիշատակվում։ Բայց «լավ է կարդացել այն կրքերը»։ Տիրոջ դեմքին տեսավ սառնությունն ու սնապարծությունը և համարձակվեց քանդակել դրանք։ Անգլերեն *mocked* բառը Շելլիի օրոք երկու բան էր նշանակում՝ «ընդօրինակեց» և «ծաղրեց», և այստեղ երկուսն էլ կան։ Արքան կարծում էր, թե պատվիրում է իր մեծության հուշարձանը, իսկ ստացավ իր գոռոզության դիմանկարը։ Կայսրությունն անհետացել է, արվեստագետի դատավճիռը կանգուն է։ Իսկ հետո եկավ մի արվեստագետ էլ՝ տասնչորս տողով և առանց որևէ քարի։

**Վերջը։** Գոռացող տողից հետո մի շատ կարճ նախադասություն է գալիս. «Ուրիշ ոչինչ չի մնացել»։ Հետո բանաստեղծությունը դանդաղում ու լայնանում է։ Բնագրում լսիր նույն հնչյունով սկսվող բառազույգերը՝ *boundless and bare*, *lone and level*, *sands stretch*։ Ձայնը դրանց վրայով գնում է այնպես, ինչպես հայացքն է գնում հարթավայրով, ուր կանգնելու տեղ չկա։

**Իր ժամանակի բանաստեղծությունը։** Երբ Շելլին գրում էր սա, Նապոլեոնը, որի առաջ խոնարհվել էին Եվրոպայի արքաները, գերի էր մի փոքրիկ կղզում։ Շելլին ատում էր բռնակալներին և հույս ուներ։ Բանաստեղծությունը չի ասում, թե մարդու ամեն գործ իզուր է։ Այն խոսում է այն գործերի մասին, որոնք արվում են ուրիշներին վախեցնելու համար։

## Բառարան

- **իրան** — մարմնի միջին մասը՝ առանց գլխի ու վերջույթների։
- **պատվանդան** — արձանի հիմք։
- **քմծիծաղ** — արհամարհական ժպիտ։
- **սոնետ** — տասնչորս տողանոց բանաստեղծություն։

## Մտածի՛ր

- Ի՞նչ է մնացել Օզիմանդիասից և ո՞ւմ շնորհիվ։
- Մեր ժամանակի ո՞ր «գործերը» երեք հազար տարի հետո այսպիսին կլինեն, և որո՞նք՝ ոչ։`,
      ru: `Английский поэт-романтик Перси Биши Шелли (1792–1822) напечатал этот сонет в январе 1818 года. «Озимандия» — греческое имя египетского фараона Рамсеса II, правившего в XIII веке до н. э. Шелли написал сонет в дружеском состязании с Хорасом Смитом, который сочинил свой на ту же тему.

## Оригинал

${shelley}

## Перевод

*Близкий к оригиналу перевод без рифмы, сделан для этого приложения.*

${verse(`Я встретил путника из древней страны,
Он сказал: «Две огромные каменные ноги без туловища
Стоят в пустыне... Рядом, на песке,
Лежит, наполовину утонув, разбитое лицо; его нахмуренный лоб,
И складка губ, и усмешка холодной власти
Говорят, что ваятель хорошо прочёл те страсти,
Что, отпечатанные на безжизненном камне, ещё живут,
Пережив и руку, что их передразнила, и сердце, что их питало.
А на подножии видны слова:
"Моё имя Озимандия, я царь царей.
Взгляните на мои дела, могучие, и отчайтесь!"
Больше ничего не осталось. Вокруг останков
Этой гигантской развалины, безбрежные и голые,
Одинокие ровные пески уходят вдаль».`)}

## Читаем внимательно

**Голос внутри голоса внутри голоса.** Шелли не говорит «я видел». Он говорит, что встретил путника, который видел статую, на которой царь велел высечь слова. Гордый приказ доходит до нас из третьих уст, как слух. Когда-то от этого голоса трепетал целый народ; теперь это то, что вспоминает по дороге чужестранец. Само построение стихотворения показывает, как далеко ушёл царь.

**Надпись, которая сменила смысл.** «Взгляните на мои дела, могучие, и отчайтесь!» Царь хотел сказать: вам никогда не построить ничего подобного, так отчайтесь. Мы ищем эти дела глазами, а кругом один песок. И фраза не становится ложью! Она становится правдой по-другому. Могучим и вправду есть от чего прийти в отчаяние, потому что с их делами будет то же самое. В надписи не изменилась ни одна буква. Изменило её время. Это **ирония** самой тонкой работы: царь сам говорит противоположное тому, что хотел.

**Кто победил?** Посмотри на ваятеля. Он был слугой, имени его нам не называют. Но он «хорошо прочёл те страсти». Он увидел в лице господина холод и тщеславие и посмел их высечь. Английское слово *mocked* во времена Шелли значило и «подражал», и «высмеивал», и здесь в нём оба смысла. Царь думал, что заказывает памятник своему величию, а получил портрет своей гордыни. Империя исчезла; приговор художника стоит. А потом, поверх работы ваятеля, пришёл ещё один художник — с четырнадцатью строками и без всякого камня.

**Конец.** После громкой строки идёт совсем короткая фраза: «Больше ничего не осталось». Затем стихотворение замедляется и делается широким. Послушай в оригинале пары слов, которые начинаются одинаково: *boundless and bare*, *lone and level*, *sands stretch*. Голос идёт по ним, как взгляд по равнине, где не на чем остановиться.

**Стихотворение своего времени.** Когда Шелли писал его, Наполеон, перед которым склонялись короли Европы, был пленником на маленьком острове. Шелли ненавидел тиранов и надеялся. Стихотворение не говорит, что всякий человеческий труд напрасен. Оно говорит о делах, которые совершают, чтобы внушать страх.

## Слова

- **ваятель** — скульптор.
- **тщеславие** — жадность к славе и похвалам.
- **подножие** — здесь: основание статуи.
- **сонет** — стихотворение из четырнадцати строк.

## Подумай

- Что уцелело от Озимандии и благодаря кому?
- Какие «дела» нашего времени через три тысячи лет будут выглядеть так же? А какие нет?`,
    },
    [
      q(
        t("In Shelley's 'Ozymandias', why is the king's inscription ironic for us?", "Շելլիի «Օզիմանդիաս» սոնետում ինչո՞ւ է արքայի արձանագրությունը մեզ համար հեգնական հնչում։", "Почему в сонете Шелли «Озимандия» надпись царя звучит для нас иронически?"),
        [
          t("It boasts of great works, but only sand is left around it", "Պարծենում է մեծ գործերով, իսկ շուրջը միայն ավազ է մնացել", "Она хвалится великими делами, а вокруг остался один песок"),
          t("It is written with mistakes", "Սխալներով է գրված", "Она написана с ошибками"),
          t("The king wrote it as a joke", "Արքան կատակով է գրել", "Царь написал её в шутку"),
        ],
        0,
        t("The words are the same, but time has turned a threat into a warning about pride.", "Խոսքերը նույնն են, բայց ժամանակը սպառնալիքը դարձրել է գոռոզության մասին զգուշացում։", "Слова те же, но время превратило угрозу в предостережение о гордыне."),
      ),
      q(
        t("In 'Ozymandias', what did the sculptor manage to do?", "«Օզիմանդիաս» սոնետում ի՞նչ է հաջողվել քանդակագործին։", "Что удалось ваятелю в сонете «Озимандия»?"),
        [
          t("To hide his own name on the stone", "Քարի վրա թաքցնել իր անունը", "Спрятать на камне своё имя"),
          t("To make the king look kind", "Արքային բարի պատկերել", "Изобразить царя добрым"),
          t("To build an unbreakable statue", "Անկործան արձան կերտել", "Создать нерушимую статую"),
          t("To show the king's cold pride for all time", "Բոլոր ժամանակների համար ցույց տալ արքայի սառը գոռոզությունը", "Навсегда показать холодную гордыню царя"),
        ],
        3,
        t("He 'well those passions read': the portrait turned into a verdict.", "Նա «լավ է կարդացել այն կրքերը». դիմանկարը դատավճիռ է դարձել։", "Он «хорошо прочёл те страсти»: портрет стал приговором."),
      ),
      q(
        t("Why does Shelley let a traveller tell the story in 'Ozymandias'?", "Ինչո՞ւ է Շելլին «Օզիմանդիասում» խոսքը տալիս ճամփորդին։", "Зачем Шелли в «Озимандии» передаёт рассказ путнику?"),
        [
          t("He wants to advertise travel", "Ուզում է ճամփորդություն գովազդել", "Он хочет расхвалить путешествия"),
          t("The mighty king becomes a distant rumour, heard at third hand", "Հզոր արքան դառնում է հեռավոր լուր՝ երրորդ բերանից լսված", "Могучий царь становится далёким слухом из третьих уст"),
          t("The traveller is Ozymandias himself", "Ճամփորդը հենց Օզիմանդիասն է", "Путник и есть Озимандия"),
        ],
        1,
        t("Each new teller puts one more step between us and the king's power.", "Ամեն նոր պատմող մի քայլով էլ է հեռացնում մեզ արքայի իշխանությունից։", "Каждый новый рассказчик ещё на шаг отдаляет нас от власти царя."),
      ),
      match(
        t("In 'Ozymandias', match each thing with what has become of it.", "«Օզիմանդիասում» ամեն բան զուգակցի՛ր իր ճակատագրի հետ։", "Соедини предметы сонета «Озимандия» с их судьбой."),
        [
          [t("the king's works", "արքայի գործերը", "дела царя"), t("have disappeared completely", "լիովին անհետացել են", "исчезли без следа")],
          [t("the statue's face", "արձանի դեմքը", "лицо статуи"), t("lies broken in the sand", "ջարդված ընկած է ավազին", "лежит разбитым на песке")],
          [t("the sculptor's insight", "քանդակագործի խորաթափանցությունը", "проницательность ваятеля"), t("still speaks to us", "դեռ խոսում է մեզ հետ", "всё ещё говорит с нами")],
        ],
        t("Power has gone, and what remains is an artist's truth about it.", "Իշխանությունն անցել է, մնացել է արվեստագետի ճշմարտությունը դրա մասին։", "Власть ушла, осталась правда художника о ней."),
      ),
    ],
    15,
  ),
  lesson(
    "silentium-tyutchev",
    ["Silentium! — Fyodor Tyutchev", "Silentium! (Լռությո՛ւն) — Ֆյոդոր Տյուտչև", "Silentium! — Фёдор Тютчев"],
    {
      en: ["Understand why the poet asks for silence", "Follow the images of stars and springs", "Argue with the line 'A thought once spoken is a lie'"],
      hy: ["Հասկանալ, թե ինչու է բանաստեղծը լռություն խնդրում", "Հետևել աստղերի և ակունքների պատկերներին", "Վիճել «Ասված միտքը սուտ է» տողի հետ"],
      ru: ["Понять, почему поэт просит о молчании", "Проследить образы звёзд и ключей", "Поспорить со строкой «Мысль изреченная есть ложь»"],
    },
    {
      en: `Fyodor Tyutchev (1803–1873), a Russian poet and diplomat, lived for more than twenty years abroad, mostly in Munich. He wrote *Silentium!* around 1830; it was first printed in 1833. The title is a Latin word, a call for silence.

## The original

${tyutchev}

## Translation

*An unrhymed, close translation made for this app.*

${verse(`Be silent, hide yourself and keep
Your feelings and your dreams concealed;
Let them in the depths of your soul
Rise and go down
Without a word, like stars at night:
Admire them, and be silent.

How can the heart express itself?
How can another understand you?
Will he grasp what you live by?
A thought once spoken is a lie.
Digging, you will cloud the springs:
Drink from them, and be silent.

Only know how to live within yourself:
There is a whole world in your soul
Of mysterious, magical thoughts;
The noise outside will deafen them,
The rays of day will scatter them:
Listen to their singing, and be silent!..`)}

## Reading it closely

**A poem against speaking.** Here is a paradox to begin with. A poet, a man whose business is words, uses eighteen lines to persuade us not to use words. Three stanzas, and each of them closes with the same order: *and be silent*. Like a finger put to the lips three times.

But look at what comes just before each order: *admire*, *drink*, *listen*. This is not the silence of an empty room. Something is going on in it all the time.

**Stars and springs.** Tyutchev does not argue; he shows. In the first stanza our feelings are stars. They rise and set in the depth of the soul by a law of their own, and they do not need anyone's permission, or anyone's applause. In the second they are springs of water. If you begin digging to show somebody how clear your spring is, you will stir up mud, and it will no longer be clear. In the third they are a quiet singing, which noise drowns; and dreams, which daylight drives away, just as the stars go out in the morning. So the last stanza goes back to the first, and the circle is closed.

**The famous line.** "A thought once spoken is a lie." Is it true? Surely you know how this happens. Something important has happened to you; you begin to tell it; and you hear yourself saying "it was great" or "it was awful". The words are not false, but the thing itself has slipped away. Words are common property; everybody uses them. What we have felt happened only to us. Something is always lost on the way.

And yet Tyutchev did say it, and we did understand. That is the riddle of the poem: if the line is completely true, then it is a lie too, since it has been spoken. The poet seems to know this. Perhaps he is not forbidding all words; perhaps he wants us to feel their weight.

**A stumble in the rhythm.** The Russian poem moves in an even iambic step, but in several lines (*Встают и заходят оне*; *Безмолвно, как звезды в ночи*; *Дневные разгонят лучи*) the step suddenly changes, as if the breath had caught. Later an editor "corrected" some of these lines and made them smooth. The poem lost its shiver, and readers returned to what Tyutchev had written.

**To whom is he speaking?** The poem has no "I". There is only *you*. Perhaps he is speaking to us; more probably to himself, late at night, after a day full of clever conversation in drawing rooms where, people said, no one talked better than he.

We live in a time when everything can be told to everyone at once. Tyutchev's advice may seem strange. But it is worth trying for one evening: to feel something and not to report it to anybody, only to look at how it rises, like a star.

## Words to know

- **conceal** — to hide.
- **paradox** — a statement that seems to contradict itself and yet makes sense.
- **iambic** — a rhythm in which a weak beat is followed by a strong one.
- **diplomat** — a person who represents a country abroad.

## Think about it

- Do you agree that a thought once spoken is a lie? Give an example for and an example against.
- Is there something in you that you would not like to put into words? You need not say what it is.`,
      hy: `Ռուս բանաստեղծ և դիվանագետ Ֆյոդոր Տյուտչևը (1803–1873) ավելի քան քսան տարի ապրել է արտասահմանում, հիմնականում՝ Մյունխենում։ «Silentium!»-ը գրել է 1830 թվականի շուրջը, առաջին անգամ տպագրվել է 1833-ին։ Վերնագիրը լատիներեն է և լռության կոչ է։

## Բնագիրը

${tyutchev}

## Թարգմանություն

*Անհանգ, բնագրին մոտ թարգմանություն՝ արված այս հավելվածի համար։*

${verse(`Լռի՛ր, թաքնվի՛ր և գաղտնի պահիր
Զգացումներդ ու երազներդ.
Թող հոգուդ խորքում
Նրանք ծագեն ու մայր մտնեն
Անխոս, ինչպես աստղերը գիշերում.
Հիացի՛ր նրանցով և լռի՛ր։

Սիրտն ինչպե՞ս իրեն արտահայտի։
Ուրիշն ինչպե՞ս քեզ հասկանա։
Կըմբռնի՞, թե ինչով ես ապրում։
Ասված միտքը սուտ է։
Փորելով՝ ակունքները կպղտորես.
Սնվի՛ր նրանցով և լռի՛ր։

Միայն ինքդ քո մեջ ապրել իմացիր.
Մի ամբողջ աշխարհ կա քո հոգում՝
Խորհրդավոր ու կախարդական խոհերի.
Նրանց կխլացնի դրսի աղմուկը,
Կցրեն օրվա շողերը.
Ունկնդրի՛ր նրանց երգին և լռի՛ր։`)}

## Կարդանք ուշադիր

**Խոսելու դեմ գրված բանաստեղծություն։** Սկսենք պարադոքսից։ Բանաստեղծը՝ մարդ, որի գործը խոսքն է, տասնութ տող է ծախսում, որ համոզի մեզ խոսք չգործածել։ Երեք տուն, և ամեն մեկն ավարտվում է նույն հրամանով՝ *և լռի՛ր*։ Ասես երեք անգամ մատը դնում է շուրթերին։

Բայց տես, թե ինչ կա ամեն հրամանից անմիջապես առաջ՝ *հիացի՛ր*, *սնվի՛ր*, *ունկնդրի՛ր*։ Սա դատարկ սենյակի լռություն չէ։ Նրա մեջ անընդհատ մի բան է կատարվում։

**Աստղեր և ակունքներ։** Տյուտչևը չի ապացուցում, ցույց է տալիս։ Առաջին տանը մեր զգացումներն աստղեր են։ Հոգու խորքում ծագում ու մայր են մտնում իրենց օրենքով, և պետք չէ ո՛չ մեկի թույլտվությունը, ո՛չ ծափը։ Երկրորդում ջրի ակունքներ են։ Եթե սկսես փորել, որ ցույց տաս ուրիշին, թե որքան վճիտ է քո ակունքը, տիղմը կբարձրանա, և այլևս վճիտ չի լինի։ Երրորդում նրանք մեղմ երգ են, որը աղմուկը խլացնում է, և երազ, որը ցերեկվա լույսը ցրում է, ինչպես առավոտյան աստղերն են մարում։ Այսպես վերջին տունը վերադառնում է առաջինին, և շրջանը փակվում է։

**Հայտնի տողը։** «Ասված միտքը սուտ է»։ Ճի՞շտ է։ Երևի գիտես, թե ինչպես է դա լինում։ Քեզ հետ մի կարևոր բան է պատահել, սկսում ես պատմել և լսում ես, որ ասում ես՝ «հրաշալի էր» կամ «սարսափելի էր»։ Խոսքերը սուտ չեն, բայց բուն բանը սահել ու գնացել է։ Բառերն ընդհանուր սեփականություն են, բոլորն են գործածում, իսկ զգացածդ միայն քեզ հետ է եղել։ Ճանապարհին միշտ մի բան կորչում է։

Եվ այնուամենայնիվ, Տյուտչևն ասաց, և մենք հասկացանք։ Սա է բանաստեղծության հանելուկը. եթե տողը լիովին ճիշտ է, ուրեմն ինքն էլ սուտ է, քանի որ ասված է։ Բանաստեղծը կարծես գիտի դա։ Գուցե նա բոլոր խոսքերը չի արգելում, այլ ուզում է, որ զգանք դրանց կշիռը։

**Սայթաքող ռիթմը։** Ռուսերեն բանաստեղծությունը հավասար յամբական քայլով է գնում, բայց մի քանի տողում (*Встают и заходят оне*, *Безмолвно, как звезды в ночи*, *Дневные разгонят лучи*) քայլը հանկարծ փոխվում է, ասես շունչը կտրվել է։ Հետագայում մի խմբագիր «ուղղել» էր այդ տողերից մի քանիսը և հարթեցրել։ Բանաստեղծությունը կորցրեց դողը, և ընթերցողները վերադարձան Տյուտչևի գրածին։

**Ո՞ւմ է ասում։** Բանաստեղծության մեջ «ես» չկա։ Միայն *դու* կա։ Գուցե մեզ է ասում, բայց ավելի հավանական է՝ ինքն իրեն, ուշ գիշերին, սալոնների խելացի զրույցներով լի օրից հետո, որտեղ, ասում են, նրանից լավ խոսող չկար։

Մենք ապրում ենք մի ժամանակ, երբ ամեն ինչ կարելի է միանգամից բոլորին պատմել։ Տյուտչևի խորհուրդը կարող է տարօրինակ թվալ։ Բայց արժե մի երեկո փորձել. մի բան զգալ և ոչ ոքի չզեկուցել, միայն նայել, թե ինչպես է այն ծագում աստղի պես։

## Բառարան

- **ակունք** — տեղ, որտեղից ջուրը դուրս է գալիս հողից։
- **պղտորել** — վճիտը կեղտոտել, խառնել։
- **պարադոքս** — միտք, որը կարծես ինքն իրեն հակասում է, բայց իմաստ ունի։
- **յամբ** — ոտանավորի ռիթմ. անշեշտ վանկին հաջորդում է շեշտվածը։

## Մտածի՛ր

- Համաձա՞յն ես, որ ասված միտքը սուտ է։ Մեկական օրինակ բեր՝ կողմ և դեմ։
- Քո մեջ կա՞ մի բան, որը չէիր ուզենա խոսքի վերածել։ Պարտադիր չէ ասել, թե ինչ է։`,
      ru: `Фёдор Иванович Тютчев (1803–1873), поэт и дипломат, больше двадцати лет прожил за границей, главным образом в Мюнхене. «Silentium!» он написал около 1830 года, впервые стихотворение напечатано в 1833-м. Заглавие — латинское слово, призыв к молчанию.

## Стихотворение

${tyutchev}

## Читаем внимательно

**Стихи против слов.** Начнём с парадокса. Поэт, человек, чьё дело — слова, тратит восемнадцать строк на то, чтобы убедить нас словами не пользоваться. Три строфы, и каждая кончается одним приказом: *и молчи*. Будто трижды приложил палец к губам.

Но посмотри, что стоит перед каждым приказом: *любуйся*, *питайся*, *внимай*. Это не тишина пустой комнаты. В ней всё время что-то происходит.

**Звёзды и ключи.** Тютчев не доказывает, а показывает. В первой строфе наши чувства — звёзды. Они встают и заходят в глубине души по собственному закону, и им не нужно ни чужого разрешения, ни чужих аплодисментов. Во второй это ключи, то есть подземные родники. Если начнёшь рыть, чтобы показать другому, как чист твой родник, поднимешь муть, и чистым он уже не будет. В третьей — тихое пение, которое заглушает шум, и сны, которые разгоняет дневной свет, как гаснут утром звёзды. Так последняя строфа возвращается к первой, и круг замыкается.

**Знаменитая строка.** «Мысль изреченная есть ложь». Правда ли это? Ты наверняка знаешь, как это бывает. С тобой случилось что-то важное, ты начинаешь рассказывать и слышишь, что говоришь «было здорово» или «было ужасно». Слова не лживы, но само главное ускользнуло. Слова — общее имущество, ими пользуются все, а то, что ты почувствовал, случилось только с тобой. По дороге всегда что-то теряется.

И всё-таки Тютчев это сказал, а мы поняли. Вот загадка стихотворения: если строка совершенно верна, то и она ложь, ведь она изречена. Поэт, кажется, это знает. Может быть, он не запрещает всякое слово, а хочет, чтобы мы почувствовали его вес.

**Ритм спотыкается.** Стихотворение идёт ровным ямбом, но в нескольких строках («Встают и заходят оне», «Безмолвно, как звезды в ночи», «Дневные разгонят лучи») шаг вдруг меняется, словно перехватило дыхание. Чтобы это услышать, читай слово «звезды» с ударением на последнем слоге: «звезды́». Позже один из редакторов «исправил» некоторые такие строки и сделал их гладкими. Стихотворение потеряло дрожь, и читатели вернулись к тому, что написал поэт.

**Старые слова.** «Оне» — старинная форма слова «они» (о чувствах и мечтах). «Изреченная» — высказанная вслух. «Возмутишь» — здесь не «рассердишь», а «замутишь», поднимешь муть. «Внимай» — слушай внимательно.

**Кому он это говорит?** В стихотворении нет «я». Есть только *ты*. Может быть, он обращается к нам, но скорее к самому себе, поздно ночью, после дня умных разговоров в гостиных, где, как вспоминали современники, лучше него не говорил никто.

Мы живём во времена, когда всё можно сразу рассказать всем. Совет Тютчева может показаться странным. Но стоит попробовать хотя бы на один вечер: почувствовать что-то и никому об этом не сообщать, только смотреть, как оно восходит, словно звезда.

## Слова

- **таить** — скрывать, держать в тайне.
- **ключ** — здесь: родник.
- **парадокс** — мысль, которая как будто противоречит себе и всё же имеет смысл.
- **ямб** — стихотворный размер: за безударным слогом следует ударный.

## Подумай

- Согласен ли ты, что высказанная мысль — ложь? Приведи пример за и пример против.
- Есть ли в тебе что-то, что не хочется превращать в слова? Говорить, что именно, не обязательно.`,
    },
    [
      q(
        t("In Tyutchev's 'Silentium!', what happens if you 'dig' in the springs of the soul?", "Տյուտչևի «Silentium!» բանաստեղծության մեջ ի՞նչ է պատահում, եթե «փորում» ես հոգու ակունքները։", "Что, по Тютчеву («Silentium!»), случится, если «взрывать» ключи души?"),
        [
          t("You will find treasure", "Գանձ կգտնես", "Найдёшь клад"),
          t("They become deeper", "Կխորանան", "Они станут глубже"),
          t("They become cloudy: explaining spoils the feeling", "Կպղտորվեն. բացատրելը փչացնում է զգացումը", "Они замутятся: объяснение портит чувство"),
        ],
        2,
        t("The image says that what is clear within grows muddy when dragged out for show.", "Պատկերն ասում է, որ ներսում վճիտը պղտորվում է, երբ դուրս ես հանում ցուցադրելու։", "Образ говорит: ясное внутри мутнеет, когда его вытаскивают напоказ."),
      ),
      q(
        t("What does the line 'A thought once spoken is a lie' in Tyutchev's 'Silentium!' mean?", "Ի՞նչ է նշանակում «Ասված միտքը սուտ է» տողը Տյուտչևի «Silentium!»-ում։", "Что значит строка «Мысль изреченная есть ложь» в «Silentium!» Тютчева?"),
        [
          t("All people deceive on purpose", "Բոլոր մարդիկ դիտմամբ խաբում են", "Все люди нарочно обманывают"),
          t("Words can never carry a feeling whole to another person", "Բառերը երբեք զգացումն ամբողջությամբ ուրիշին չեն հասցնում", "Слова никогда не донесут чувство до другого целиком"),
          t("One must speak only Latin", "Պետք է միայն լատիներեն խոսել", "Говорить надо только на латыни"),
          t("Thinking is harmful", "Մտածելը վնասակար է", "Думать вредно"),
        ],
        1,
        t("Words are common to all, but the experience belongs to one person only.", "Բառերը բոլորինն են, իսկ ապրածը՝ միայն մեկինը։", "Слова общие, а пережитое принадлежит одному."),
      ),
      q(
        t("What kind of silence does Tyutchev call for in 'Silentium!'?", "Ինչպիսի՞ լռության է կոչում Տյուտչևը «Silentium!»-ում։", "К какому молчанию призывает Тютчев в «Silentium!»?"),
        [
          t("A full one, in which you admire and listen to your inner world", "Լի լռության, երբ հիանում ես քո ներաշխարհով և ունկնդրում նրան", "К наполненному, когда любуешься своим внутренним миром и слушаешь его"),
          t("An offended one, to punish other people", "Նեղացած լռության՝ ուրիշներին պատժելու համար", "К обиженному, чтобы наказать других"),
          t("An empty one, without feelings", "Դատարկ լռության՝ առանց զգացումների", "К пустому, без чувств"),
        ],
        0,
        t("Before every 'be silent' stands an action: admire, drink, listen.", "Ամեն «լռի՛ր»-ից առաջ մի գործողություն կա՝ հիացի՛ր, սնվի՛ր, ունկնդրի՛ր։", "Перед каждым «молчи» стоит действие: любуйся, питайся, внимай."),
      ),
      q(
        t("What is paradoxical about Tyutchev's 'Silentium!'?", "Ի՞նչն է պարադոքսալ Տյուտչևի «Silentium!»-ում։", "В чём парадокс «Silentium!» Тютчева?"),
        [
          t("It has a Latin title and Russian text", "Վերնագիրը լատիներեն է, տեքստը՝ ռուսերեն", "Заглавие латинское, а текст русский"),
          t("It has three stanzas", "Երեք տուն ունի", "В нём три строфы"),
          t("It describes both stars and springs", "Նկարագրում է և՛ աստղեր, և՛ ակունքներ", "В нём есть и звёзды, и ключи"),
          t("The poet uses words to say that words cannot express us", "Բանաստեղծը խոսքով է ասում, որ խոսքը չի կարող մեզ արտահայտել", "Поэт словами говорит, что слова не могут нас выразить"),
        ],
        3,
        t("If a spoken thought is a lie, what about this very line? The poem leaves us with the question.", "Եթե ասված միտքը սուտ է, ապա ի՞նչ ասենք հենց այդ տողի մասին։ Հարցը մնում է մեզ։", "Если изреченная мысль — ложь, то как быть с самой этой строкой? Вопрос остаётся нам."),
      ),
    ],
    15,
  ),
  lesson(
    "handful-of-ash-siamanto",
    ["A Handful of Ash — Siamanto", "Ափ մը մոխիր, հայրենի՜ տուն — Սիամանթո", "Горсть пепла — Сиаманто"],
    {
      en: ["Read a lament for a lost home", "Notice how concrete things carry grief", "Interpret the request for a handful of ash"],
      hy: ["Կարդալ կորած հայրենի տան ողբը", "Նկատել, թե ինչպես են առարկաները վիշտ կրում", "Մեկնաբանել մի ափ մոխրի խնդրանքը"],
      ru: ["Прочитать плач о потерянном доме", "Заметить, как простые вещи несут горе", "Истолковать просьбу о горсти пепла"],
    },
    {
      en: `Siamanto was the pen name of Atom Yarjanian (1878–1915), a Western Armenian poet born in the town of Akn on the Euphrates. He left home as a boy and lived in Constantinople and in Europe. In 1895 and 1896, massacres swept over Armenian towns, Akn among them. This poem, "A handful of ash, my native home", belongs to his book *Torches of Agony and Hope*. In 1915 he was arrested in Constantinople and killed in the Armenian Genocide.

## Translation

*An unrhymed, close translation made for this app.*

${verse(`Alas! You were great and splendid as a palace,
And from the white summit of your roofs,
With the light of nights that poured down stars,
I listened to the Euphrates rushing terribly below.

With tears, with tears I heard that, ruin upon ruin,
Your broad walls had come crashing down on one another,
On a day of terror, a day of slaughter, a day of blood,
Over the flowers of the garden that bordered you.

And to ashes turned that blue room
Behind whose walls and upon whose carpets
My happy childhood rejoiced,
And my life grew, and my soul put on its wings.

Is it shattered, then, that gold-rimmed mirror
In whose ethereal depth
My dreams, my hopes, my loves and my red will
Were reflected for years, together with my thoughts?

And the spring that sang in the yard, is it dead?
And are they broken, my garden's willow and mulberry tree?
And the brook that used to flow between the trees,
Has it dried? Tell me, where is it? Has it dried? Has it dried?

Oh, often I dream of that cage
In which my grey partridge, in the mornings,
With the sunrise and before the rose bushes,
At my waking hour would clearly sing.

My native home, believe that after my death,
Upon the black of your ruins, my soul
Will come, like a turtle dove in exile,
To weep its song of misfortune and its tears.

But who will bring, who will bring, tell me,
A handful of ash from your sacred ashes,
On the day of my death, into my sorrowful coffin,
To mix it with the dust of me, singer of my homeland?`)}

## The first stanza in the original

${siamanto.split("\n>\n")[0]}

*Read aloud:* "Avagh, aparanki mə bes medz eyir yev shkegh…" (Western Armenian pronunciation, roughly).

## Reading it closely

**Speaking to a house.** The poet does not tell us *about* a house. He speaks *to* it: "you were", "your walls", "tell me", "believe". So people speak to a person who has died. The house does not reply, and with every stanza that silence is heard more clearly.

**From the great to the small.** At the beginning all is large: a palace, white roofs, a river, stars. Then the walls fall, and the poet goes in, as it were, through the ruins, from room to room. The blue room. The carpets. A mirror with a gold rim. The yard, the willow, the mulberry tree, the brook. And finally a cage with a grey partridge. The smaller the thing, the sharper the pain. Of the slaughter he says only one line; but he asks three times about the little brook: *has it dried, has it dried, has it dried?*

We understand why. Nobody can picture the grief of a whole people at once. Everyone can picture a bird that used to wake a boy in the mornings.

**Questions without answers.** He was not there on that day. He only *heard*. That is an exile's special torment: in his memory everything is still in its place, and his mind has to destroy it over again, one object after another. Is the mirror shattered too? And the spring? As long as he is asking, there is still a grain of hope in the question.

**A handful.** At the end he asks for nothing big: neither revenge, nor the return of the palace. Only a handful of ash. The ash of the house is to be mixed with the ash of the man, so that they may at last be together. But this modest request too ends in a question: *who will bring it?* He knows that perhaps there is no one left.

What happened later no reader can forget. The poet has no known grave. Nobody could lay the ash in his coffin, for there was no coffin. What remains is the poem; and every time someone reads it aloud, the blue room is there again for a minute, and the partridge sings.

## Words to know

- **lament** — a song or poem of grief.
- **ethereal** — light and airy, as if not of this earth.
- **exile** — life far from one's homeland, against one's will.
- **mulberry** — a tree with sweet berries; silkworms feed on its leaves.

## Think about it

- If you had to describe your home through five objects, which would you choose?
- Why does the poet ask three times about the brook and not about the palace?`,
      hy: `Սիամանթոն Ատոմ Յարճանյանի (1878–1915) գրչանունն է։ Արևմտահայ բանաստեղծը ծնվել է Եփրատի ափին գտնվող Ակն քաղաքում, պատանի հասակում հեռացել է տնից, ապրել Կոստանդնուպոլսում և Եվրոպայում։ 1895–1896 թվականներին հայկական քաղաքներում, այդ թվում՝ Ակնում, կոտորածներ եղան։ Այս բանաստեղծությունը «Հոգեվարքի և հույսի ջահեր» գրքից է։ 1915-ին Սիամանթոն ձերբակալվեց Կոստանդնուպոլսում և սպանվեց Հայոց ցեղասպանության ժամանակ։

## Ափ մը մոխիր, հայրենի՜ տուն

*Արևմտահայերեն բնագիրը՝ նոր ուղղագրությամբ։*

${siamanto}

## Եթե արևմտահայերենը դժվար է

- **ապարանքի մը պես** — մի ապարանքի պես.
- **երդիք** — կտուրի բացվածք, այստեղ՝ տանիք.
- **կ՚ունկնդրեի** — ունկնդրում էի.
- **զքեզ եզերող** — քեզ եզերող, շրջապատող.
- **որուն որմերուն ետև** — որի պատերի հետևում.
- **փշրեցա՞վ, մեռա՞վ, ցամքեցա՞վ** — փշրվե՞ց, մեռա՞վ, ցամաքե՞ց.
- **կը կարգճեր** — կչկչում էր (կաքավի ձայնի մասին).
- **մահես հետո** — իմ մահից հետո.
- **ո՜վ պիտի բերե** — ո՜վ կբերի։

## Կարդանք ուշադիր

**Խոսել տան հետ։** Բանաստեղծը տան *մասին* չի պատմում։ Նա խոսում է տան *հետ*՝ «մեծ էիր», «քու պատերդ», «ըսե՛», «հավատա՛»։ Այդպես խոսում են մեռած մարդու հետ։ Տունը չի պատասխանում, և տնից տուն այդ լռությունն ավելի պարզ է լսվում։

**Մեծից փոքր։** Սկզբում ամեն ինչ մեծ է՝ ապարանք, սպիտակ երդիքներ, գետ, աստղեր։ Հետո պատերը փլվում են, և բանաստեղծը կարծես մտնում է ավերակների միջով ու գնում սենյակից սենյակ։ Կապույտ սենյակը։ Գորգերը։ Ոսկեծիր հայելին։ Բակը, ուռենին, թթենին, առվակը։ Եվ վերջապես մի վանդակ՝ գորշ կաքավով։ Որքան փոքր է բանը, այնքան սուր է ցավը։ Կոտորածին ընդամենը մեկ տող է հատկացնում, իսկ փոքրիկ առվակի մասին երեք անգամ է հարցնում՝ *ցամքեցա՞վ, ցամքեցա՞վ, ցամքեցա՞վ*։

Հասկանալի է՝ ինչու։ Մի ամբողջ ժողովրդի վիշտը ոչ ոք չի կարող միանգամից պատկերացնել։ Իսկ թռչնին, որն առավոտները տղային էր արթնացնում, կարող է պատկերացնել ամեն մեկը։

**Հարցեր՝ առանց պատասխանի։** Այդ օրը նա այնտեղ չէր։ Նա միայն *լսել է*։ Սա տարագրի առանձնահատուկ տանջանքն է. հիշողության մեջ ամեն ինչ դեռ իր տեղում է, և միտքը ստիպված է նորից կործանել դրանք՝ մեկը մյուսի հետևից։ Հայելի՞ն էլ է փշրվել։ Աղբյո՞ւրն էլ։ Քանի դեռ հարցնում է, հարցի մեջ հույսի մի հատիկ կա։

**Մի ափ։** Վերջում մեծ բան չի խնդրում՝ ո՛չ վրեժ, ո՛չ ապարանքի վերադարձ։ Միայն մի ափ մոխիր։ Տան մոխիրը պիտի խառնվի մարդու աճյունին, որ վերջապես միասին լինեն։ Բայց այս համեստ խնդրանքն էլ է հարցով ավարտվում՝ *ո՞վ պիտի բերե*։ Նա գիտի, որ գուցե այլևս մարդ չի մնացել։

Հետո եղածը ոչ մի ընթերցող չի կարող մոռանալ։ Բանաստեղծի գերեզմանը հայտնի չէ։ Ոչ ոք չէր կարող մոխիրը դնել նրա դագաղի մեջ, որովհետև դագաղ չեղավ։ Մնաց բանաստեղծությունը։ Եվ ամեն անգամ, երբ մեկը բարձրաձայն կարդում է այն, կապույտ սենյակը մի րոպեով նորից կա, և կաքավը երգում է։

## Բառարան

- **ողբ** — վշտի երգ կամ բանաստեղծություն։
- **տարագիր** — հայրենիքից վտարված, հեռացած մարդ։
- **աճյուն** — մեռած մարդու մարմնի մնացորդը, մոխիրը։
- **տատրակ** — աղավնազգի փոքր թռչուն։

## Մտածի՛ր

- Եթե քո տունը պետք է նկարագրեիր հինգ առարկայով, որո՞նք կընտրեիր։
- Ինչո՞ւ է բանաստեղծը երեք անգամ հարցնում առվակի, ոչ թե ապարանքի մասին։`,
      ru: `Сиаманто — псевдоним Атома Ярджаняна (1878–1915), западноармянского поэта, родившегося в городе Акн на Евфрате. Подростком он уехал из дома, жил в Константинополе и в Европе. В 1895–1896 годах по армянским городам, в том числе и по Акну, прокатились погромы. Это стихотворение, «Горсть пепла, родной дом», входит в книгу «Факелы агонии и надежды». В 1915 году Сиаманто арестовали в Константинополе и убили во время Геноцида армян.

## Перевод

*Близкий к оригиналу перевод без рифмы, сделан для этого приложения.*

${verse(`Увы! Ты был велик и пышен, как дворец,
И я с белой вершины твоих крыш,
При свете ночей, струящих звёзды,
Слушал, как внизу грозно мчится Евфрат…

Со слезами, со слезами я услышал, что руина за руиной
Твои широкие стены рухнули друг на друга
В день ужаса, в день резни, в день крови…
На цветы сада, что тебя окаймлял.

И стала пеплом та синяя комната,
За стенами которой и на коврах которой
Ликовало моё счастливое детство,
И росла моя жизнь, и душа обретала крылья…

Значит, разбилось то зеркало с золотым ободом,
В чьей воздушной глубине
Мои мечты, надежды, любови и красная воля
Годами отражались вместе с моими думами?..

И родник, певший во дворе, умер?
И сломаны ива и тутовник моего сада?
И ручей, что бежал между деревьев,
Высох? Скажи, где он? Высох? Высох?..

О, часто мне снится та клетка,
В которой моя серая куропатка по утрам,
С восходом солнца, перед кустами роз,
В час моего пробуждения звонко клохтала…

Родной дом, верь, что после моей смерти
На черноту твоих развалин моя душа
Прилетит, как горлица-изгнанница,
Выплакать свою песнь несчастья и слёзы…

Но кто принесёт, кто принесёт, скажи,
Из твоего священного пепла горсть пепла
В день моей смерти в мой печальный гроб,
Чтобы смешать с моим прахом, прахом певца родины?..`)}

## Первая строфа в оригинале

${siamanto.split("\n>\n")[0]}

## Читаем внимательно

**Говорить с домом.** Поэт не рассказывает *о* доме. Он говорит *с* домом: «ты был», «твои стены», «скажи», «верь». Так говорят с умершим. Дом не отвечает, и от строфы к строфе это молчание слышнее.

**От большого к малому.** Вначале всё велико: дворец, белые крыши, река, звёзды. Потом стены падают, и поэт словно входит через развалины и идёт из комнаты в комнату. Синяя комната. Ковры. Зеркало с золотым ободом. Двор, ива, тутовник, ручей. И наконец клетка с серой куропаткой. Чем меньше вещь, тем острее боль. О резне сказана всего одна строка, а о маленьком ручье он спрашивает трижды: *высох? высох? высох?*

Понятно почему. Горя целого народа никто не может представить сразу. А птицу, которая будила мальчика по утрам, представит каждый.

**Вопросы без ответа.** В тот день его там не было. Он только *услышал*. Это особая мука изгнанника: в памяти всё ещё стоит на своих местах, и мысли приходится разрушать это заново, вещь за вещью. Зеркало тоже разбилось? И родник? Пока он спрашивает, в вопросе остаётся зёрнышко надежды.

**Горсть.** В конце он не просит ничего большого: ни мести, ни возвращения дворца. Только горсть пепла. Пепел дома должен смешаться с прахом человека, чтобы они наконец были вместе. Но и эта скромная просьба кончается вопросом: *кто принесёт?* Он знает, что, быть может, никого уже не осталось.

Того, что было потом, не может забыть ни один читатель. Могила поэта неизвестна. Никто не мог положить пепел в его гроб, потому что гроба не было. Осталось стихотворение. И каждый раз, когда кто-нибудь читает его вслух, синяя комната на минуту снова есть и куропатка поёт.

## Слова

- **плач** — здесь: песня или стихотворение, выражающее горе.
- **изгнанник** — тот, кто вынужден жить вдали от родины.
- **прах** — то, что остаётся от человека после смерти.
- **тутовник** — дерево со сладкими ягодами; его листьями кормят шелкопряда.

## Подумай

- Если бы нужно было описать твой дом пятью предметами, какие бы ты выбрал?
- Почему поэт трижды спрашивает о ручье, а не о дворце?`,
    },
    [
      q(
        t("In Siamanto's 'A Handful of Ash', how does the poet learn that his home has been destroyed?", "Սիամանթոյի «Ափ մը մոխիր, հայրենի՜ տուն» բանաստեղծության մեջ բանաստեղծն ինչպե՞ս է իմանում, որ տունը կործանվել է։", "Как в «Горсти пепла» Сиаманто поэт узнаёт, что его дом разрушен?"),
        [
          t("He sees it with his own eyes", "Սեփական աչքերով է տեսնում", "Видит своими глазами"),
          t("He hears of it from far away, in exile", "Լսում է հեռվից՝ տարագրության մեջ", "Слышит об этом издалека, на чужбине"),
          t("He destroys it himself", "Ինքն է քանդում", "Сам его разрушает"),
        ],
        1,
        t("'With tears I heard': he can only imagine the ruins and ask questions.", "«Արցունքով լսեցի». նա կարող է միայն պատկերացնել ավերակներն ու հարցեր տալ։", "«Со слезами я услышал»: он может лишь представлять развалины и спрашивать."),
      ),
      q(
        t("Why does Siamanto speak of a mirror, a brook and a partridge in 'A Handful of Ash'?", "Ինչո՞ւ է Սիամանթոն «Ափ մը մոխիր» բանաստեղծության մեջ խոսում հայելու, առվակի ու կաքավի մասին։", "Почему Сиаманто в «Горсти пепла» говорит о зеркале, ручье и куропатке?"),
        [
          t("He is making a list for a sale", "Վաճառքի ցուցակ է կազմում", "Составляет список на продажу"),
          t("He wants to show that he was rich", "Ուզում է ցույց տալ, որ հարուստ էր", "Хочет показать, что был богат"),
          t("Through small, living things a great loss can be felt", "Փոքր, կենդանի բաների միջոցով զգալի է դառնում մեծ կորուստը", "Через малое и живое можно почувствовать огромную потерю"),
          t("He is describing a museum", "Թանգարան է նկարագրում", "Описывает музей"),
        ],
        2,
        t("The grief of a whole people is made visible through one child's morning.", "Մի ամբողջ ժողովրդի վիշտը տեսանելի է դառնում մի երեխայի առավոտով։", "Горе целого народа становится видимым через утро одного ребёнка."),
      ),
      q(
        t("In Siamanto's 'A Handful of Ash', what does the wish for ash from the old home in his coffin mean?", "Ի՞նչ է նշանակում Սիամանթոյի «Ափ մը մոխիր, հայրենի՜ տուն» գործում դագաղի մեջ հայրենի տան մոխիրն ունենալու ցանկությունը։", "Что означает в «Горсти пепла» Сиаманто желание получить в гроб пепел родного дома?"),
        [
          t("To be united with his home at least after death", "Գոնե մահից հետո միանալ հայրենի տանը", "Хотя бы после смерти соединиться с родным домом"),
          t("To take revenge", "Վրեժ լուծել", "Отомстить"),
          t("To become famous", "Հռչակավոր դառնալ", "Прославиться"),
        ],
        0,
        t("The ash of the house and the dust of its singer would become one.", "Տան մոխիրն ու նրա երգչի աճյունը մեկ կդառնան։", "Пепел дома и прах его певца станут одним."),
      ),
      match(
        t("Match the images of Siamanto's 'A Handful of Ash' with what they hold.", "Սիամանթոյի «Ափ մը մոխիր» բանաստեղծության պատկերները զուգակցի՛ր իրենց իմաստի հետ։", "Соедини образы «Горсти пепла» Сиаманто с тем, что они хранят."),
        [
          [t("the blue room", "կապույտ սենյակը", "синяя комната"), t("a happy childhood", "երջանիկ մանկություն", "счастливое детство")],
          [t("the gold-rimmed mirror", "ոսկեծիր հայելին", "зеркало с золотым ободом"), t("dreams and hopes", "երազներ և հույսեր", "мечты и надежды")],
          [t("the turtle dove", "տատրակը", "горлица"), t("the exile's soul coming back", "տարագրի վերադարձող հոգին", "возвращающаяся душа изгнанника")],
        ],
        t("Each thing is a small house for a part of his life.", "Ամեն առարկան նրա կյանքի մի մասի փոքրիկ տունն է։", "Каждая вещь — маленький дом для части его жизни."),
      ),
    ],
    15,
  ),
];
