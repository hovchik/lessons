import type { I18nText } from "../../types";
import { rows, type PackItem } from "./item";

/** The 193 members of the United Nations and its two observer states: country and capital, each in English | Armenian | Russian. */
const RAW = `
# europe-west
France|Ֆրանսիա|Франция|Paris|Փարիզ|Париж
Germany|Գերմանիա|Германия|Berlin|Բեռլին|Берлин
Belgium|Բելգիա|Бельгия|Brussels|Բրյուսել|Брюссель
Netherlands|Նիդերլանդներ|Нидерланды|Amsterdam|Ամստերդամ|Амстердам
Luxembourg|Լյուքսեմբուրգ|Люксембург|Luxembourg|Լյուքսեմբուրգ|Люксембург
Switzerland|Շվեյցարիա|Швейцария|Bern|Բեռն|Берн
Austria|Ավստրիա|Австрия|Vienna|Վիեննա|Вена
Liechtenstein|Լիխտենշտայն|Лихтенштейн|Vaduz|Վադուց|Вадуц
Monaco|Մոնակո|Монако|Monaco|Մոնակո|Монако
United Kingdom|Միացյալ Թագավորություն|Великобритания|London|Լոնդոն|Лондон
Ireland|Իռլանդիա|Ирландия|Dublin|Դուբլին|Дублин
Iceland|Իսլանդիա|Исландия|Reykjavik|Ռեյկյավիկ|Рейкьявик
Norway|Նորվեգիա|Норвегия|Oslo|Օսլո|Осло
Sweden|Շվեդիա|Швеция|Stockholm|Ստոկհոլմ|Стокгольм
Denmark|Դանիա|Дания|Copenhagen|Կոպենհագեն|Копенгаген
Finland|Ֆինլանդիա|Финляндия|Helsinki|Հելսինկի|Хельсинки
Spain|Իսպանիա|Испания|Madrid|Մադրիդ|Мадрид
Portugal|Պորտուգալիա|Португалия|Lisbon|Լիսաբոն|Лиссабон
Andorra|Անդորրա|Андорра|Andorra la Vella|Անդորրա լա Վելյա|Андорра-ла-Велья
Italy|Իտալիա|Италия|Rome|Հռոմ|Рим
San Marino|Սան Մարինո|Сан-Марино|San Marino|Սան Մարինո|Сан-Марино
Vatican City|Վատիկան|Ватикан|Vatican City|Վատիկան|Ватикан
Malta|Մալթա|Мальта|Valletta|Վալետա|Валлетта
# europe-east
Poland|Լեհաստան|Польша|Warsaw|Վարշավա|Варшава
Czechia|Չեխիա|Чехия|Prague|Պրահա|Прага
Slovakia|Սլովակիա|Словакия|Bratislava|Բրատիսլավա|Братислава
Hungary|Հունգարիա|Венгрия|Budapest|Բուդապեշտ|Будапешт
Slovenia|Սլովենիա|Словения|Ljubljana|Լյուբլյանա|Любляна
Croatia|Խորվաթիա|Хорватия|Zagreb|Զագրեբ|Загреб
Bosnia and Herzegovina|Բոսնիա և Հերցեգովինա|Босния и Герцеговина|Sarajevo|Սարաևո|Сараево
Serbia|Սերբիա|Сербия|Belgrade|Բելգրադ|Белград
Montenegro|Չեռնոգորիա|Черногория|Podgorica|Պոդգորիցա|Подгорица
North Macedonia|Հյուսիսային Մակեդոնիա|Северная Македония|Skopje|Սկոպյե|Скопье
Albania|Ալբանիա|Албания|Tirana|Տիրանա|Тирана
Greece|Հունաստան|Греция|Athens|Աթենք|Афины
Bulgaria|Բուլղարիա|Болгария|Sofia|Սոֆիա|София
Romania|Ռումինիա|Румыния|Bucharest|Բուխարեստ|Бухарест
Moldova|Մոլդովա|Молдова|Chișinău|Քիշնև|Кишинёв
Ukraine|Ուկրաինա|Украина|Kyiv|Կիև|Киев
Belarus|Բելառուս|Беларусь|Minsk|Մինսկ|Минск
Lithuania|Լիտվա|Литва|Vilnius|Վիլնյուս|Вильнюс
Latvia|Լատվիա|Латвия|Riga|Ռիգա|Рига
Estonia|Էստոնիա|Эстония|Tallinn|Տալլին|Таллин
Russia|Ռուսաստան|Россия|Moscow|Մոսկվա|Москва
# asia-west
Armenia|Հայաստան|Армения|Yerevan|Երևան|Ереван
Georgia|Վրաստան|Грузия|Tbilisi|Թբիլիսի|Тбилиси
Azerbaijan|Ադրբեջան|Азербайджан|Baku|Բաքու|Баку
Turkey|Թուրքիա|Турция|Ankara|Անկարա|Анкара
Cyprus|Կիպրոս|Кипр|Nicosia|Նիկոսիա|Никосия
Syria|Սիրիա|Сирия|Damascus|Դամասկոս|Дамаск
Lebanon|Լիբանան|Ливан|Beirut|Բեյրութ|Бейрут
Israel|Իսրայել|Израиль|Jerusalem|Երուսաղեմ|Иерусалим
Palestine|Պաղեստին|Палестина|Ramallah|Ռամալա|Рамалла
Jordan|Հորդանան|Иордания|Amman|Ամման|Амман
Iraq|Իրաք|Ирак|Baghdad|Բաղդադ|Багдад
Iran|Իրան|Иран|Tehran|Թեհրան|Тегеран
Kuwait|Քուվեյթ|Кувейт|Kuwait City|Էլ Քուվեյթ|Эль-Кувейт
Saudi Arabia|Սաուդյան Արաբիա|Саудовская Аравия|Riyadh|Էր Ռիադ|Эр-Рияд
Bahrain|Բահրեյն|Бахрейн|Manama|Մանամա|Манама
Qatar|Կատար|Катар|Doha|Դոհա|Доха
United Arab Emirates|ԱՄԷ|ОАЭ|Abu Dhabi|Աբու Դաբի|Абу-Даби
Oman|Օման|Оман|Muscat|Մասկատ|Маскат
Yemen|Եմեն|Йемен|Sanaa|Սանաա|Сана
# asia-south
Kazakhstan|Ղազախստան|Казахстан|Astana|Աստանա|Астана
Uzbekistan|Ուզբեկստան|Узбекистан|Tashkent|Տաշքենդ|Ташкент
Turkmenistan|Թուրքմենստան|Туркменистан|Ashgabat|Աշխաբադ|Ашхабад
Kyrgyzstan|Ղրղզստան|Кыргызстан|Bishkek|Բիշքեկ|Бишкек
Tajikistan|Տաջիկստան|Таджикистан|Dushanbe|Դուշանբե|Душанбе
Afghanistan|Աֆղանստան|Афганистан|Kabul|Քաբուլ|Кабул
Pakistan|Պակիստան|Пакистан|Islamabad|Իսլամաբադ|Исламабад
India|Հնդկաստան|Индия|New Delhi|Նյու Դելի|Нью-Дели
Nepal|Նեպալ|Непал|Kathmandu|Կատմանդու|Катманду
Bhutan|Բութան|Бутан|Thimphu|Թհիմփհու|Тхимпху
Bangladesh|Բանգլադեշ|Бангладеш|Dhaka|Դաքքա|Дакка
Sri Lanka|Շրի Լանկա|Шри-Ланка|Sri Jayawardenepura Kotte|Շրի Ջայավարդենեպուրա Կոտտե|Шри-Джаяварденепура-Котте
Maldives|Մալդիվներ|Мальдивы|Malé|Մալե|Мале
# asia-east
China|Չինաստան|Китай|Beijing|Պեկին|Пекин
Mongolia|Մոնղոլիա|Монголия|Ulaanbaatar|Ուլան Բատոր|Улан-Батор
North Korea|Հյուսիսային Կորեա|Северная Корея|Pyongyang|Փհենյան|Пхеньян
South Korea|Հարավային Կորեա|Южная Корея|Seoul|Սեուլ|Сеул
Japan|Ճապոնիա|Япония|Tokyo|Տոկիո|Токио
Myanmar|Մյանմա|Мьянма|Naypyidaw|Նայպյիդաու|Нейпьидо
Thailand|Թաիլանդ|Таиланд|Bangkok|Բանգկոկ|Бангкок
Laos|Լաոս|Лаос|Vientiane|Վիենտյան|Вьентьян
Cambodia|Կամբոջա|Камбоджа|Phnom Penh|Պնոմպեն|Пномпень
Vietnam|Վիետնամ|Вьетнам|Hanoi|Հանոյ|Ханой
Malaysia|Մալայզիա|Малайзия|Kuala Lumpur|Կուալա Լումպուր|Куала-Лумпур
Singapore|Սինգապուր|Сингапур|Singapore|Սինգապուր|Сингапур
Indonesia|Ինդոնեզիա|Индонезия|Jakarta|Ջակարտա|Джакарта
Philippines|Ֆիլիպիններ|Филиппины|Manila|Մանիլա|Манила
Brunei|Բրունեյ|Бруней|Bandar Seri Begawan|Բանդար Սերի Բեգավան|Бандар-Сери-Бегаван
Timor-Leste|Արևելյան Թիմոր|Восточный Тимор|Dili|Դիլի|Дили
# america-north
United States|ԱՄՆ|США|Washington|Վաշինգտոն|Вашингтон
Canada|Կանադա|Канада|Ottawa|Օտտավա|Оттава
Mexico|Մեքսիկա|Мексика|Mexico City|Մեխիկո|Мехико
Guatemala|Գվատեմալա|Гватемала|Guatemala City|Գվատեմալա|Гватемала
Belize|Բելիզ|Белиз|Belmopan|Բելմոպան|Бельмопан
El Salvador|Սալվադոր|Сальвадор|San Salvador|Սան Սալվադոր|Сан-Сальвадор
Honduras|Հոնդուրաս|Гондурас|Tegucigalpa|Տեգուսիգալպա|Тегусигальпа
Nicaragua|Նիկարագուա|Никарагуа|Managua|Մանագուա|Манагуа
Costa Rica|Կոստա Ռիկա|Коста-Рика|San José|Սան Խոսե|Сан-Хосе
Panama|Պանամա|Панама|Panama City|Պանամա|Панама
# caribbean
Cuba|Կուբա|Куба|Havana|Հավանա|Гавана
Jamaica|Ճամայկա|Ямайка|Kingston|Քինգսթոն|Кингстон
Haiti|Հայիթի|Гаити|Port-au-Prince|Պորտ-օ-Պրենս|Порт-о-Пренс
Dominican Republic|Դոմինիկյան Հանրապետություն|Доминиканская Республика|Santo Domingo|Սանտո Դոմինգո|Санто-Доминго
Bahamas|Բահամյան կղզիներ|Багамские Острова|Nassau|Նասաու|Нассау
Antigua and Barbuda|Անտիգուա և Բարբուդա|Антигуа и Барбуда|St John’s|Սենթ Ջոնս|Сент-Джонс
Saint Kitts and Nevis|Սենթ Քիթս և Նևիս|Сент-Китс и Невис|Basseterre|Բաստեր|Бастер
Dominica|Դոմինիկա|Доминика|Roseau|Ռոզո|Розо
Saint Lucia|Սենթ Լյուսիա|Сент-Люсия|Castries|Կաստրի|Кастри
Saint Vincent and the Grenadines|Սենթ Վինսենթ և Գրենադիններ|Сент-Винсент и Гренадины|Kingstown|Քինգսթաուն|Кингстаун
Barbados|Բարբադոս|Барбадос|Bridgetown|Բրիջթաուն|Бриджтаун
Grenada|Գրենադա|Гренада|St George’s|Սենթ Ջորջես|Сент-Джорджес
Trinidad and Tobago|Տրինիդադ և Տոբագո|Тринидад и Тобаго|Port of Spain|Պորտ օֆ Սփեյն|Порт-оф-Спейн
# america-south
Colombia|Կոլումբիա|Колумбия|Bogotá|Բոգոտա|Богота
Venezuela|Վենեսուելա|Венесуэла|Caracas|Կարակաս|Каракас
Guyana|Գայանա|Гайана|Georgetown|Ջորջթաուն|Джорджтаун
Suriname|Սուրինամ|Суринам|Paramaribo|Պարամարիբո|Парамарибо
Ecuador|Էկվադոր|Эквадор|Quito|Կիտո|Кито
Peru|Պերու|Перу|Lima|Լիմա|Лима
Brazil|Բրազիլիա|Бразилия|Brasília|Բրազիլիա|Бразилиа
Bolivia|Բոլիվիա|Боливия|Sucre|Սուկրե|Сукре
Paraguay|Պարագվայ|Парагвай|Asunción|Ասունսյոն|Асунсьон
Uruguay|Ուրուգվայ|Уругвай|Montevideo|Մոնտեվիդեո|Монтевидео
Argentina|Արգենտինա|Аргентина|Buenos Aires|Բուենոս Այրես|Буэнос-Айрес
Chile|Չիլի|Чили|Santiago|Սանտյագո|Сантьяго
# africa-north-west
Morocco|Մարոկկո|Марокко|Rabat|Ռաբաթ|Рабат
Algeria|Ալժիր|Алжир|Algiers|Ալժիր|Алжир
Tunisia|Թունիս|Тунис|Tunis|Թունիս|Тунис
Libya|Լիբիա|Ливия|Tripoli|Տրիպոլի|Триполи
Egypt|Եգիպտոս|Египет|Cairo|Կահիրե|Каир
Mauritania|Մավրիտանիա|Мавритания|Nouakchott|Նուակշոտ|Нуакшот
Mali|Մալի|Мали|Bamako|Բամակո|Бамако
Niger|Նիգեր|Нигер|Niamey|Նիամեյ|Ниамей
Senegal|Սենեգալ|Сенегал|Dakar|Դակար|Дакар
Gambia|Գամբիա|Гамбия|Banjul|Բանջուլ|Банжул
Guinea-Bissau|Գվինեա-Բիսաու|Гвинея-Бисау|Bissau|Բիսաու|Бисау
Guinea|Գվինեա|Гвинея|Conakry|Կոնակրի|Конакри
Sierra Leone|Սիերա Լեոնե|Сьерра-Леоне|Freetown|Ֆրիթաուն|Фритаун
Liberia|Լիբերիա|Либерия|Monrovia|Մոնրովիա|Монровия
Côte d’Ivoire|Կոտ դ’Իվուար|Кот-д’Ивуар|Yamoussoukro|Յամուսուկրո|Ямусукро
Ghana|Գանա|Гана|Accra|Աքրա|Аккра
Togo|Տոգո|Того|Lomé|Լոմե|Ломе
Benin|Բենին|Бенин|Porto-Novo|Պորտո Նովո|Порто-Ново
Burkina Faso|Բուրկինա Ֆասո|Буркина-Фасо|Ouagadougou|Ուագադուգու|Уагадугу
Nigeria|Նիգերիա|Нигерия|Abuja|Աբուջա|Абуджа
Cabo Verde|Կաբո Վերդե|Кабо-Верде|Praia|Պրայա|Прая
# africa-east
Sudan|Սուդան|Судан|Khartoum|Խարթում|Хартум
South Sudan|Հարավային Սուդան|Южный Судан|Juba|Ջուբա|Джуба
Ethiopia|Եթովպիա|Эфиопия|Addis Ababa|Ադիս Աբեբա|Аддис-Абеба
Eritrea|Էրիթրեա|Эритрея|Asmara|Ասմարա|Асмара
Djibouti|Ջիբութի|Джибути|Djibouti|Ջիբութի|Джибути
Somalia|Սոմալի|Сомали|Mogadishu|Մոգադիշո|Могадишо
Kenya|Քենիա|Кения|Nairobi|Նայրոբի|Найроби
Uganda|Ուգանդա|Уганда|Kampala|Կամպալա|Кампала
Tanzania|Տանզանիա|Танзания|Dodoma|Դոդոմա|Додома
Rwanda|Ռուանդա|Руанда|Kigali|Կիգալի|Кигали
Burundi|Բուրունդի|Бурунди|Gitega|Գիտեգա|Гитега
Madagascar|Մադագասկար|Мадагаскар|Antananarivo|Անտանանարիվու|Антананариву
Comoros|Կոմորյան կղզիներ|Коморы|Moroni|Մորոնի|Морони
Seychelles|Սեյշելյան կղզիներ|Сейшельские Острова|Victoria|Վիկտորիա|Виктория
Mauritius|Մավրիկիոս|Маврикий|Port Louis|Պորտ Լուի|Порт-Луи
# africa-south
Chad|Չադ|Чад|N’Djamena|Նջամենա|Нджамена
Cameroon|Կամերուն|Камерун|Yaoundé|Յաունդե|Яунде
Central African Republic|Կենտրոնաաֆրիկյան Հանրապետություն|Центральноафриканская Республика|Bangui|Բանգի|Банги
Equatorial Guinea|Հասարակածային Գվինեա|Экваториальная Гвинея|Ciudad de la Paz|Սյուդադ դե լա Պաս|Сьюдад-де-ла-Пас
Gabon|Գաբոն|Габон|Libreville|Լիբրևիլ|Либревиль
Republic of the Congo|Կոնգոյի Հանրապետություն|Республика Конго|Brazzaville|Բրազավիլ|Браззавиль
DR Congo|Կոնգոյի Դեմոկրատական Հանրապետություն|ДР Конго|Kinshasa|Կինշասա|Киншаса
São Tomé and Príncipe|Սան Տոմե և Պրինսիպի|Сан-Томе и Принсипи|São Tomé|Սան Տոմե|Сан-Томе
Angola|Անգոլա|Ангола|Luanda|Լուանդա|Луанда
Zambia|Զամբիա|Замбия|Lusaka|Լուսակա|Лусака
Zimbabwe|Զիմբաբվե|Зимбабве|Harare|Հարարե|Хараре
Malawi|Մալավի|Малави|Lilongwe|Լիլոնգվե|Лилонгве
Mozambique|Մոզամբիկ|Мозамбик|Maputo|Մապուտու|Мапуту
Botswana|Բոտսվանա|Ботсвана|Gaborone|Գաբորոնե|Габороне
Namibia|Նամիբիա|Намибия|Windhoek|Վինդհուկ|Виндхук
South Africa|Հարավաֆրիկյան Հանրապետություն|ЮАР|Pretoria|Պրետորիա|Претория
Lesotho|Լեսոթո|Лесото|Maseru|Մասերու|Масеру
Eswatini|Էսվատինի|Эсватини|Mbabane|Մբաբանե|Мбабане
# oceania
Australia|Ավստրալիա|Австралия|Canberra|Կանբերրա|Канберра
New Zealand|Նոր Զելանդիա|Новая Зеландия|Wellington|Վելինգտոն|Веллингтон
Fiji|Ֆիջի|Фиджи|Suva|Սուվա|Сува
Papua New Guinea|Պապուա Նոր Գվինեա|Папуа – Новая Гвинея|Port Moresby|Պորտ Մորսբի|Порт-Морсби
Solomon Islands|Սողոմոնյան կղզիներ|Соломоновы Острова|Honiara|Հոնիարա|Хониара
Vanuatu|Վանուատու|Вануату|Port Vila|Պորտ Վիլա|Порт-Вила
Samoa|Սամոա|Самоа|Apia|Ապիա|Апиа
Tonga|Տոնգա|Тонга|Nuku’alofa|Նուկուալոֆա|Нукуалофа
Tuvalu|Տուվալու|Тувалу|Funafuti|Ֆունաֆուտի|Фунафути
Kiribati|Կիրիբատի|Кирибати|South Tarawa|Հարավային Տարավա|Южная Тарава
Nauru|Նաուրու|Науру|Yaren|Յարեն|Ярен
Palau|Պալաու|Палау|Ngerulmud|Նգերուլմուդ|Нгерулмуд
Marshall Islands|Մարշալյան կղզիներ|Маршалловы Острова|Majuro|Մաջուրո|Маджуро
Micronesia|Միկրոնեզիա|Микронезия|Palikir|Պալիկիր|Паликир
`;

const t = (en: string, hy: string, ru: string): I18nText => ({ en, hy, ru });

/** Where one city is not the whole story: the facts only, no side taken. */
const NOTES: Record<string, I18nText> = {
  Netherlands: t("the government works in The Hague", "կառավարությունն աշխատում է Հաագայում", "правительство работает в Гааге"),
  Switzerland: t("officially the federal city", "պաշտոնապես՝ դաշնային քաղաք", "официально – федеральный город"),
  Israel: t("the seat of government; the status of the city is disputed", "կառավարության նստավայրը. քաղաքի կարգավիճակը վիճելի է", "здесь находится правительство; статус города оспаривается"),
  Palestine: t("the seat of government; East Jerusalem is the declared capital, and its status is disputed", "կառավարության նստավայրը. հռչակված մայրաքաղաքն Արևելյան Երուսաղեմն է, որի կարգավիճակը վիճելի է", "здесь находится правительство; провозглашённая столица – Восточный Иерусалим, его статус оспаривается"),
  Yemen: t("the capital by the constitution; the government works in Aden", "մայրաքաղաքն ըստ սահմանադրության. կառավարությունն աշխատում է Ադենում", "столица по конституции; правительство работает в Адене"),
  "Sri Lanka": t("parliament sits here; Colombo is the largest city", "այստեղ է խորհրդարանը. ամենամեծ քաղաքը Կոլոմբոն է", "здесь заседает парламент; самый большой город – Коломбо"),
  Malaysia: t("the government works in Putrajaya", "կառավարությունն աշխատում է Պուտրաջայայում", "правительство работает в Путраджае"),
  Indonesia: t("a new capital, Nusantara, is being built", "կառուցվում է նոր մայրաքաղաքը՝ Նուսանտարան", "строится новая столица – Нусантара"),
  Bolivia: t("the capital by the constitution; the government works in La Paz", "մայրաքաղաքն ըստ սահմանադրության. կառավարությունն աշխատում է Լա Պասում", "столица по конституции; правительство работает в Ла-Пасе"),
  "Côte d’Ivoire": t("the official capital; the largest city is Abidjan", "պաշտոնական մայրաքաղաքը. ամենամեծ քաղաքն Աբիջանն է", "официальная столица; самый большой город – Абиджан"),
  Benin: t("the official capital; the government works in Cotonou", "պաշտոնական մայրաքաղաքը. կառավարությունն աշխատում է Կոտոնուում", "официальная столица; правительство работает в Котону"),
  Burundi: t("the capital since 2019; before that it was Bujumbura", "մայրաքաղաք է 2019 թվականից. մինչ այդ Բուժումբուրան էր", "столица с 2019 года; раньше была Бужумбура"),
  "Equatorial Guinea": t("the capital since 2026; before that it was Malabo", "մայրաքաղաք է 2026 թվականից. մինչ այդ Մալաբոն էր", "столица с 2026 года; раньше была Малабо"),
  "South Africa": t("the government; parliament is in Cape Town, the appeal court in Bloemfontein", "կառավարությունը. խորհրդարանը Քեյփթաունում է, վերաքննիչ դատարանը՝ Բլումֆոնտեյնում", "правительство; парламент – в Кейптауне, апелляционный суд – в Блумфонтейне"),
  Eswatini: t("the government; the king and parliament are in Lobamba", "կառավարությունը. թագավորն ու խորհրդարանը Լոբամբայում են", "правительство; король и парламент – в Лобамбе"),
  Nauru: t("no official capital; the government works in the district of Yaren", "պաշտոնական մայրաքաղաք չկա. կառավարությունն աշխատում է Յարեն շրջանում", "официальной столицы нет; правительство работает в округе Ярен"),
};

export const CAPITALS: PackItem[] = rows(RAW).map(({ group, cells: [en, hy, ru, aEn, aHy, aRu] }) => ({ group, q: t(en, hy, ru), a: t(aEn, aHy, aRu), note: NOTES[en] }));
