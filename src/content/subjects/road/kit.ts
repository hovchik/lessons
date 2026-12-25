import type { ChoiceQuestion } from "@/server/db/schema";
import { q, t, type CourseSeed } from "../../types";

type Tri = [en: string, hy: string, ru: string];

/** Choice question from [en, hy, ru] triples; the explanation is required here. */
export const ask = (prompt: Tri, options: Tri[], answer: number, why: Tri): ChoiceQuestion =>
  q(t(...prompt), options.map((o) => t(...o)), answer, t(...why));

/** The same for every road course: what it is and is not at school. */
export const roadCourseBase = {
  subject: "road",
  hoursPerWeek: { armenia: null, russia: null },
  curriculumNotes: {
    armenia: t(
      "Not a separate school subject. It supports lessons on safe living and class hours about the road, and follows the Armenian Traffic Rules (Government decision N 955-N) and the Law on Road Traffic Safety. It does not replace a driving school.",
      "Առանձին դպրոցական առարկա չէ։ Լրացնում է անվտանգ կենսագործունեության թեմաներն ու ճանապարհի մասին դասղեկի ժամերը և հիմնված է ՀՀ ճանապարհային երթևեկության կանոնների (Կառավարության N 955-Ն որոշում) և ճանապարհային երթևեկության անվտանգության օրենքի վրա։ Ավտոդպրոցին չի փոխարինում։",
      "Не отдельный школьный предмет. Дополняет темы безопасной жизни и классные часы о дороге, опирается на Правила дорожного движения Армении (решение Правительства N 955-Н) и закон о безопасности дорожного движения. Автошколу не заменяет.",
    ),
    russia: t(
      "Close to the transport-safety topics of OBZR. Where Russian traffic rules (PDD) differ from the Armenian ones, the lesson says so.",
      "Մոտ է ռուսական ՕԲԶՌ առարկայի տրանսպորտային անվտանգության թեմաներին։ Որտեղ Ռուսաստանի կանոնները տարբերվում են հայաստանյանից, դասը նշում է դա։",
      "Близко к темам безопасности на транспорте в курсе ОБЗР. Там, где российские ПДД отличаются от армянских, в уроке об этом сказано.",
    ),
  },
} satisfies Partial<CourseSeed>;
