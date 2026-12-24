import type { I18nText } from "../types";

/**
 * Quick quizzes: a question and four answers, three of them taken from other items of the same
 * group, so the wrong ones are always believable. Scores are saved as `quiz:<id>`.
 */
export type PackItem = { q: I18nText; a: I18nText; group: string; /** Shown with the answer. */ note?: I18nText };
export const PACK_IDS = ["capitals", "elements", "opposites"] as const;
export type PackId = (typeof PACK_IDS)[number];

const t = (en: string, hy: string, ru: string): I18nText => ({ en, hy, ru });
const same = (x: string) => t(x, x, x);
const country = (group: string, q: I18nText, a: I18nText): PackItem => ({ group, q, a });
const element = (symbol: string, en: string, hy: string, ru: string): PackItem => ({ group: "elements", q: same(symbol), a: t(en, hy, ru) });
/** Both words are English in every language; the note translates them. */
const pair = (group: string, q: string, a: string, hy: string, ru: string): PackItem => ({ group, q: same(q), a: same(a), note: t(`${q} – ${a}`, hy, ru) });

export const PACKS: Record<PackId, PackItem[]> = {
  capitals: [
    country("europe", t("France", "Ֆրանսիա", "Франция"), t("Paris", "Փարիզ", "Париж")),
    country("europe", t("Germany", "Գերմանիա", "Германия"), t("Berlin", "Բեռլին", "Берлин")),
    country("europe", t("Italy", "Իտալիա", "Италия"), t("Rome", "Հռոմ", "Рим")),
    country("europe", t("Spain", "Իսպանիա", "Испания"), t("Madrid", "Մադրիդ", "Мадрид")),
    country("europe", t("Greece", "Հունաստան", "Греция"), t("Athens", "Աթենք", "Афины")),
    country("europe", t("Poland", "Լեհաստան", "Польша"), t("Warsaw", "Վարշավա", "Варшава")),
    country("europe", t("United Kingdom", "Միացյալ Թագավորություն", "Великобритания"), t("London", "Լոնդոն", "Лондон")),
    country("europe", t("Portugal", "Պորտուգալիա", "Португалия"), t("Lisbon", "Լիսաբոն", "Лиссабон")),
    country("europe", t("Austria", "Ավստրիա", "Австрия"), t("Vienna", "Վիեննա", "Вена")),
    country("europe", t("Norway", "Նորվեգիա", "Норвегия"), t("Oslo", "Օսլո", "Осло")),
    country("europe", t("Sweden", "Շվեդիա", "Швеция"), t("Stockholm", "Ստոկհոլմ", "Стокгольм")),
    country("europe", t("Czechia", "Չեխիա", "Чехия"), t("Prague", "Պրահա", "Прага")),
    country("europe", t("Hungary", "Հունգարիա", "Венгрия"), t("Budapest", "Բուդապեշտ", "Будапешт")),
    country("europe", t("Russia", "Ռուսաստան", "Россия"), t("Moscow", "Մոսկվա", "Москва")),
    country("asia", t("Armenia", "Հայաստան", "Армения"), t("Yerevan", "Երևան", "Ереван")),
    country("asia", t("Georgia", "Վրաստան", "Грузия"), t("Tbilisi", "Թբիլիսի", "Тбилиси")),
    country("asia", t("Iran", "Իրան", "Иран"), t("Tehran", "Թեհրան", "Тегеран")),
    country("asia", t("Lebanon", "Լիբանան", "Ливан"), t("Beirut", "Բեյրութ", "Бейрут")),
    country("asia", t("Iraq", "Իրաք", "Ирак"), t("Baghdad", "Բաղդադ", "Багдад")),
    country("asia", t("Turkey", "Թուրքիա", "Турция"), t("Ankara", "Անկարա", "Анкара")),
    country("asia", t("Japan", "Ճապոնիա", "Япония"), t("Tokyo", "Տոկիո", "Токио")),
    country("asia", t("China", "Չինաստան", "Китай"), t("Beijing", "Պեկին", "Пекин")),
    country("asia", t("India", "Հնդկաստան", "Индия"), t("New Delhi", "Նյու Դելի", "Нью-Дели")),
    country("asia", t("South Korea", "Հարավային Կորեա", "Южная Корея"), t("Seoul", "Սեուլ", "Сеул")),
    country("asia", t("Thailand", "Թաիլանդ", "Таиланд"), t("Bangkok", "Բանգկոկ", "Бангкок")),
    country("americas", t("United States", "ԱՄՆ", "США"), t("Washington", "Վաշինգտոն", "Вашингтон")),
    country("americas", t("Canada", "Կանադա", "Канада"), t("Ottawa", "Օտտավա", "Оттава")),
    country("americas", t("Brazil", "Բրազիլիա", "Бразилия"), t("Brasília", "Բրազիլիա քաղաքը", "город Бразилиа")),
    country("americas", t("Argentina", "Արգենտինա", "Аргентина"), t("Buenos Aires", "Բուենոս Այրես", "Буэнос-Айрес")),
    country("americas", t("Chile", "Չիլի", "Чили"), t("Santiago", "Սանտյագո", "Сантьяго")),
    country("americas", t("Peru", "Պերու", "Перу"), t("Lima", "Լիմա", "Лима")),
    country("americas", t("Cuba", "Կուբա", "Куба"), t("Havana", "Հավանա", "Гавана")),
    country("americas", t("Colombia", "Կոլումբիա", "Колумбия"), t("Bogotá", "Բոգոտա", "Богота")),
    country("africa", t("Egypt", "Եգիպտոս", "Египет"), t("Cairo", "Կահիրե", "Каир")),
    country("africa", t("Ethiopia", "Եթովպիա", "Эфиопия"), t("Addis Ababa", "Ադիս Աբեբա", "Аддис-Абеба")),
    country("africa", t("Kenya", "Քենիա", "Кения"), t("Nairobi", "Նայրոբի", "Найроби")),
    country("africa", t("Morocco", "Մարոկկո", "Марокко"), t("Rabat", "Ռաբաթ", "Рабат")),
    country("africa", t("Nigeria", "Նիգերիա", "Нигерия"), t("Abuja", "Աբուջա", "Абуджа")),
    country("africa", t("Ghana", "Գանա", "Гана"), t("Accra", "Ակրա", "Аккра")),
    country("africa", t("Senegal", "Սենեգալ", "Сенегал"), t("Dakar", "Դաքար", "Дакар")),
  ],
  elements: [
    element("H", "hydrogen", "ջրածին", "водород"), element("He", "helium", "հելիում", "гелий"), element("Li", "lithium", "լիթիում", "литий"),
    element("Be", "beryllium", "բերիլիում", "бериллий"), element("B", "boron", "բոր", "бор"), element("C", "carbon", "ածխածին", "углерод"),
    element("N", "nitrogen", "ազոտ", "азот"), element("O", "oxygen", "թթվածին", "кислород"), element("F", "fluorine", "ֆտոր", "фтор"),
    element("Ne", "neon", "նեոն", "неон"), element("Na", "sodium", "նատրիում", "натрий"), element("Mg", "magnesium", "մագնեզիում", "магний"),
    element("Al", "aluminium", "ալյումին", "алюминий"), element("Si", "silicon", "սիլիցիում", "кремний"), element("P", "phosphorus", "ֆոսֆոր", "фосфор"),
    element("S", "sulfur", "ծծումբ", "сера"), element("Cl", "chlorine", "քլոր", "хлор"), element("Ar", "argon", "արգոն", "аргон"),
    element("K", "potassium", "կալիում", "калий"), element("Ca", "calcium", "կալցիում", "кальций"), element("Fe", "iron", "երկաթ", "железо"),
    element("Cu", "copper", "պղինձ", "медь"), element("Zn", "zinc", "ցինկ", "цинк"), element("Br", "bromine", "բրոմ", "бром"),
    element("Ag", "silver", "արծաթ", "серебро"), element("Sn", "tin", "անագ", "олово"), element("I", "iodine", "յոդ", "иод"),
    element("Au", "gold", "ոսկի", "золото"), element("Hg", "mercury", "սնդիկ", "ртуть"), element("Pb", "lead", "կապար", "свинец"),
  ],
  opposites: [
    pair("adjectives", "big", "small", "մեծ – փոքր", "большой – маленький"), pair("adjectives", "hot", "cold", "տաք – սառը", "горячий – холодный"),
    pair("adjectives", "long", "short", "երկար – կարճ", "длинный – короткий"), pair("adjectives", "old", "new", "հին – նոր", "старый – новый"),
    pair("adjectives", "fast", "slow", "արագ – դանդաղ", "быстрый – медленный"), pair("adjectives", "happy", "sad", "ուրախ – տխուր", "весёлый – грустный"),
    pair("adjectives", "full", "empty", "լի – դատարկ", "полный – пустой"), pair("adjectives", "heavy", "light", "ծանր – թեթև", "тяжёлый – лёгкий"),
    pair("adjectives", "clean", "dirty", "մաքուր – կեղտոտ", "чистый – грязный"), pair("adjectives", "strong", "weak", "ուժեղ – թույլ", "сильный – слабый"),
    pair("adjectives", "rich", "poor", "հարուստ – աղքատ", "богатый – бедный"), pair("adjectives", "wet", "dry", "թաց – չոր", "мокрый – сухой"),
    pair("adjectives", "loud", "quiet", "բարձր (ձայն) – հանդարտ", "громкий – тихий"), pair("adjectives", "hard", "soft", "կոշտ – փափուկ", "твёрдый – мягкий"),
    pair("adjectives", "expensive", "cheap", "թանկ – էժան", "дорогой – дешёвый"),
    pair("where-when", "up", "down", "վերև – ներքև", "вверх – вниз"), pair("where-when", "left", "right", "ձախ – աջ", "лево – право"),
    pair("where-when", "early", "late", "շուտ – ուշ", "рано – поздно"), pair("where-when", "near", "far", "մոտ – հեռու", "близко – далеко"),
    pair("where-when", "always", "never", "միշտ – երբեք", "всегда – никогда"), pair("where-when", "before", "after", "առաջ – հետո", "до – после"),
    pair("where-when", "inside", "outside", "ներսում – դրսում", "внутри – снаружи"),
    pair("verbs", "buy", "sell", "գնել – վաճառել", "покупать – продавать"), pair("verbs", "push", "pull", "հրել – քաշել", "толкать – тянуть"),
    pair("verbs", "win", "lose", "հաղթել – պարտվել", "выигрывать – проигрывать"), pair("verbs", "begin", "finish", "սկսել – ավարտել", "начинать – заканчивать"),
    pair("verbs", "remember", "forget", "հիշել – մոռանալ", "помнить – забывать"), pair("verbs", "ask", "answer", "հարցնել – պատասխանել", "спрашивать – отвечать"),
    pair("verbs", "laugh", "cry", "ծիծաղել – լացել", "смеяться – плакать"),
  ],
};
