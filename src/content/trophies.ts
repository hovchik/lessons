import type { I18nText } from "./types";

/** What a class wins for a finished quest, in this order: ten things to know about Armenia. */
export type Trophy = { id: string; emoji: string; name: I18nText; fact: I18nText };
const t = (en: string, hy: string, ru: string): I18nText => ({ en, hy, ru });

export const TROPHIES: Trophy[] = [
  { id: "sevan", emoji: "🏞️", name: t("Lake Sevan", "Սևանա լիճ", "Озеро Севан"), fact: t("One of the largest high-mountain freshwater lakes in the world, about 1,900 m above the sea.", "Աշխարհի ամենամեծ բարձրլեռնային քաղցրահամ լճերից մեկն է՝ ծովի մակարդակից մոտ 1900 մ բարձրության վրա։", "Одно из крупнейших высокогорных пресных озёр мира, около 1900 м над уровнем моря.") },
  { id: "apricot", emoji: "🍑", name: t("The apricot", "Ծիրանը", "Абрикос"), fact: t("Its scientific name, Prunus armeniaca, means “Armenian plum”.", "Նրա գիտական անվանումը՝ Prunus armeniaca, նշանակում է «հայկական սալոր»։", "Его научное название Prunus armeniaca означает «армянская слива».") },
  { id: "duduk", emoji: "🎶", name: t("The duduk", "Դուդուկը", "Дудук"), fact: t("This soft-voiced instrument is carved from apricot wood.", "Այս մեղմ ձայնով գործիքը պատրաստում են ծիրանի փայտից։", "Этот инструмент с мягким голосом вырезают из абрикосового дерева.") },
  { id: "mouflon", emoji: "🐏", name: t("The Armenian mouflon", "Հայկական մուֆլոնը", "Армянский муфлон"), fact: t("A wild mountain sheep with great curved horns, now rare and protected.", "Մեծ, կոր եղջյուրներով վայրի լեռնային ոչխար է, այժմ հազվադեպ և պահպանվող։", "Дикий горный баран с большими изогнутыми рогами, сейчас редкий и охраняемый.") },
  { id: "areni", emoji: "👞", name: t("The Areni shoe", "Արենիի կոշիկը", "Башмак из Арени"), fact: t("A leather shoe about 5,500 years old was found in the Areni-1 cave.", "Արենի-1 քարանձավում գտել են մոտ 5500 տարեկան կաշվե կոշիկ։", "В пещере Арени-1 нашли кожаный башмак, которому около 5500 лет.") },
  { id: "tatev", emoji: "🚡", name: t("Wings of Tatev", "Տաթևի թևեր", "Крылья Татева"), fact: t("A cable car more than 5 km long that crosses the Vorotan gorge to the Tatev monastery.", "Ավելի քան 5 կմ երկարությամբ ճոպանուղի, որը Որոտանի կիրճի վրայով տանում է դեպի Տաթևի վանք։", "Канатная дорога длиной более 5 км через ущелье Воротана к монастырю Татев.") },
  { id: "matenadaran", emoji: "📜", name: t("The Matenadaran", "Մատենադարանը", "Матенадаран"), fact: t("A treasury of old manuscripts in Yerevan, one of the largest in the world.", "Հին ձեռագրերի գանձարան Երևանում՝ աշխարհի ամենամեծերից մեկը։", "Сокровищница древних рукописей в Ереване, одна из крупнейших в мире.") },
  { id: "khachkar", emoji: "🪨", name: t("Khachkars", "Խաչքարեր", "Хачкары"), fact: t("Carved cross-stones, each with its own pattern. The craft is on a UNESCO heritage list.", "Քանդակազարդ քարեր, որոնցից յուրաքանչյուրն ունի իր նախշը։ Այս արվեստը ՅՈՒՆԵՍԿՕ-ի ժառանգության ցանկում է։", "Резные камни с крестами, у каждого свой узор. Это ремесло входит в список наследия ЮНЕСКО.") },
  { id: "leopard", emoji: "🐆", name: t("The Caucasian leopard", "Կովկասյան ընձառյուծը", "Кавказский леопард"), fact: t("Only a few live in the mountains of southern Armenia; hidden cameras help to protect them.", "Հայաստանի հարավի լեռներում նրանցից քչերն են ապրում, և թաքնված տեսախցիկներն օգնում են պահպանել նրանց։", "В горах юга Армении их живёт совсем мало; скрытые камеры помогают их охранять.") },
  { id: "zorats", emoji: "🗿", name: t("Zorats Karer", "Զորաց քարեր", "Зорац-Карер"), fact: t("Rows of ancient standing stones near Sisian; some have round holes cut through them.", "Հնագույն կանգնած քարերի շարքեր Սիսիանի մոտ․ որոշների մեջ կլոր անցքեր են բացված։", "Ряды древних стоячих камней близ Сисиана; в некоторых пробиты круглые отверстия.") },
];

/** The trophy of a class's n-th finished quest (from 1). */
export const trophyOf = (n: number) => TROPHIES[(n - 1) % TROPHIES.length];
