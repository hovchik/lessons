import { r, type RelevanceMap } from "../../relevance/types";
import type { CourseSeed } from "../../types";
import { firstAidGrade6 } from "./grade-6";
import { firstAidGrade9 } from "./grade-9";

/** Experimental: small injuries and the call for help, then help when life is at risk. */
export const firstAid: CourseSeed[] = [firstAidGrade6, firstAidGrade9];

/** One line per unit. */
export const firstAidRelevance: RelevanceMap = {
  6: [
    r("A clear address in the first sentence can save the ambulance several minutes.", "Առաջին նախադասությամբ ասված հստակ հասցեն կարող է շտապօգնությանը մի քանի րոպե խնայել։", "Чёткий адрес в первой же фразе может сэкономить скорой несколько минут."),
    r("Scraped knees, hot tea and a ball in the nose happen in every family, and most of it can be handled with water and calm.", "Քերծված ծունկ, տաք թեյ, քթին դիպած գնդակ․ սա պատահում է ամեն ընտանիքում, և մեծ մասի համար բավական են ջուրն ու հանգստությունը։", "Содранные коленки, горячий чай, мяч в нос бывают в каждой семье, и чаще всего хватает воды и спокойствия."),
    r("Turning someone on their side and staying near is something even a sixth-grader can do for an adult.", "Մարդուն կողքի շրջել և մոտը մնալ՝ սա նույնիսկ վեցերորդ դասարանցին կարող է անել մեծահասակի համար։", "Повернуть человека на бок и остаться рядом может даже шестиклассник, и даже для взрослого."),
  ],
  9: [
    r("When a heart stops, the people nearby act first; the ambulance needs minutes that the brain does not have.", "Երբ սիրտը կանգնում է, առաջինը գործում են կողքին եղողները․ շտապօգնությանը րոպեներ են պետք, որոնք ուղեղը չունի։", "Когда останавливается сердце, первыми действуют те, кто рядом: скорой нужны минуты, которых у мозга нет."),
    r("Your own hands are enough to stop heavy bleeding or to free a blocked throat, at a family table or on the road.", "Ընտանեկան սեղանի շուրջ թե ճանապարհին՝ քո ձեռքերը կարող են կանգնեցնել ուժեղ արյունահոսությունը կամ բացել փակված կոկորդը։", "За семейным столом или на дороге твои руки могут остановить сильное кровотечение или освободить горло."),
    r("July heat, a winter stove, a pale friend at assembly: you will recognise the danger before it grows.", "Հուլիսյան շոգ, ձմեռային վառարան, գունատված ընկեր դպրոցական հանդիսությանը․ դու կնկատես վտանգը, քանի դեռ այն չի մեծացել։", "Июльская жара, зимняя печь, побледневший друг на линейке: ты заметишь опасность раньше, чем она вырастет."),
  ],
};
