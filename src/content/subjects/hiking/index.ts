import { r, type RelevanceMap } from "../../relevance/types";
import type { CourseSeed } from "../../types";
import { hikingGrade5 } from "./grade-5";
import { hikingGrade8 } from "./grade-8";
import { hikingGrade10 } from "./grade-10";

/** Experimental: a first day walk, map-weather-camp, and planning and leading in the mountains. */
export const hiking: CourseSeed[] = [hikingGrade5, hikingGrade8, hikingGrade10];

/** One line per unit. */
export const hikingRelevance: RelevanceMap = {
  5: [
    r("Ten minutes of planning decide whether a family walk ends with a good photo or with wet feet in the dark.", "Տասը րոպե պլանավորումից է կախված՝ ընտանեկան արշավը կավարտվի գեղեցիկ լուսանկարո՞վ, թե՞ մթության մեջ թաց ոտքերով։", "Десять минут подготовки решают, закончится ли семейная прогулка красивым фото или мокрыми ногами в темноте."),
    r("Trail marks and a group that stays together bring you home from any forest path.", "Արահետի նշանները և միասին մնացող խումբը քեզ տուն կբերեն անտառի ցանկացած արահետից։", "Метки на тропе и группа, которая держится вместе, приведут домой с любой лесной тропы."),
    r("Dilijan's forests stay beautiful only if every visitor leaves them as they were.", "Դիլիջանի անտառները գեղեցիկ են մնում միայն այն դեպքում, երբ ամեն այցելու դրանք թողնում է այնպես, ինչպես գտել է։", "Леса Дилижана остаются красивыми, только если каждый гость оставляет их такими, какими они были."),
  ],
  8: [
    r("When the phone is dead, brown lines, a needle and your own steps still tell you where you are.", "Երբ հեռախոսն անջատված է, շագանակագույն գծերը, սլաքն ու քո քայլերը դեռ կարող են ասել, թե որտեղ ես։", "Когда телефон разрядился, коричневые линии, стрелка и собственные шаги всё ещё подскажут, где ты."),
    r("Hikers who can read the sky are already drinking tea when the storm begins.", "Երկինքը կարդացող արշավականներն ամպրոպի սկսվելու պահին արդեն թեյ են խմում։", "Те, кто умеет читать небо, к началу грозы уже пьют чай."),
    r("A good place, clean water and calm behaviour turn a night in the forest from a trial into a pleasure.", "Լավ տեղը, մաքուր ջուրը և հանգիստ վարքը անտառում անցկացրած գիշերը փորձությունից վերածում են հաճույքի։", "Хорошее место, чистая вода и спокойствие превращают ночь в лесу из испытания в удовольствие."),
  ],
  10: [
    r("Any big plan, a trip, an exam or a business, is built the same way: steps, reserves and a way out.", "Ցանկացած մեծ պլան՝ ճամփորդություն, քննություն թե բիզնես, կառուցվում է նույն կերպ՝ քայլեր, պաշար և ելքի ճանապարհ։", "Любой большой план — поездка, экзамен, бизнес — строится одинаково: шаги, запас и путь отхода."),
    r("The highest point of Armenia is an hour or two from Yerevan by car, and its altitude and lightning do not forgive haste.", "Հայաստանի ամենաբարձր լեռը Երևանից մեքենայով մեկ-երկու ժամվա վրա է, իսկ նրա բարձրությունն ու կայծակը շտապողականություն չեն ներում։", "Высшая гора Армении в часе-двух езды от Еревана, а её высота и молнии не прощают спешки."),
    r("To care for people, take decisions and say «no» in time is useful in any team, not only in the mountains.", "Մարդկանց մասին հոգալը, որոշում կայացնելն ու ժամանակին «ոչ» ասելը պետք են ցանկացած թիմում, ոչ միայն լեռներում։", "Заботиться о людях, принимать решения и вовремя говорить «нет» полезно в любой команде, не только в горах."),
  ],
};
