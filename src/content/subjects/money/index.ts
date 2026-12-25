import { r, type RelevanceMap } from "../../relevance/types";
import type { CourseSeed } from "../../types";
import { moneyGrade10 } from "./grade-10";
import { moneyGrade7 } from "./grade-7";

export const money: CourseSeed[] = [moneyGrade7, moneyGrade10];
/** One line per unit. */
export const moneyRelevance: RelevanceMap = {
  7: [
    r("The money you were given for your birthday can last a week or turn into a bicycle: the plan decides.", "Ծննդյանդ նվեր ստացած գումարը կարող է մեկ շաբաթ հերիքել կամ հեծանիվ դառնալ․ որոշում է պլանը։", "Деньги, подаренные на день рождения, могут разойтись за неделю или стать велосипедом: решает план."),
    r("Every shelf and every advert asks you to choose; a minute of counting often saves hundreds of dram or roubles.", "Ամեն դարակ և ամեն գովազդ քեզնից ընտրություն է պահանջում․ մեկ րոպե հաշվելը հաճախ հարյուրավոր դրամներ է խնայում։", "Каждая полка и каждая реклама просит выбрать; минута подсчётов часто экономит сотни рублей."),
    r("Broken headphones can be returned, and a budget shows where the money went before it runs out.", "Չաշխատող ականջակալը կարելի է վերադարձնել, իսկ բյուջեն ցույց է տալիս, թե ուր է գնում փողը, քանի դեռ չի վերջացել։", "Неисправные наушники можно вернуть, а бюджет показывает, куда уходят деньги, пока они не кончились."),
  ],
  10: [
    r("Your first card, deposit or loan is a contract: knowing the few key words saves real money.", "Առաջին քարտը, ավանդը կամ վարկը պայմանագիր է․ մի քանի գլխավոր բառ իմանալն իրական գումար է խնայում։", "Первая карта, вклад или кредит — это договор: несколько ключевых слов экономят настоящие деньги."),
    r("On your first payday you will know why the sum is smaller than in the advert and where the rest went.", "Առաջին աշխատավարձի օրը կիմանաս, թե ինչու է գումարը հայտարարությունից պակաս և ուր է գնացել մնացածը։", "В день первой зарплаты ты будешь знать, почему сумма меньше, чем в объявлении, и куда ушло остальное."),
    r("Someone will surely promise you easy money; one minute of doubt can protect your whole family's savings.", "Մի օր քեզ անպայման հեշտ փող կխոստանան․ մեկ րոպե կասկածը կարող է փրկել ամբողջ ընտանիքի խնայողությունը։", "Кто-нибудь обязательно пообещает тебе лёгкие деньги; минута сомнения может спасти сбережения всей семьи."),
  ],
};
