import { t, type CourseSeed, type LessonSeed } from "../../types";
import { hyOrdinal } from "@/lib/utils";

/**
 * The reading library: every grade has the same four shelves (tales, stories, poetry, essays), and each
 * lesson is one work with a few questions. Works are out of copyright (or folk), retold or translated
 * for this app; verse is quoted only in its original language and only from authors long out of copyright.
 */
export type Shelves = { tales: LessonSeed[]; stories: LessonSeed[]; poetry: LessonSeed[]; essays: LessonSeed[] };

/** Verse for a lesson body: keeps the line breaks that Markdown would join. */
export const verse = (s: string) =>
  s.trim().split("\n").map((l, i, all) => (l.trim() && all[i + 1]?.trim() ? `> ${l.trim()}\\` : l.trim() ? `> ${l.trim()}` : ">")).join("\n");

export const readingCourse = (grade: number, s: Shelves): CourseSeed => ({
  subject: "reading",
  grade,
  title: t(`Reading · Grade ${grade}`, `Ընթերցանություն · ${hyOrdinal(grade)} դասարան`, `Чтение · ${grade} класс`),
  description: t(
    "Fairy tales, stories, poems and essays by Armenian and world authors, each with questions to think about.",
    "Հայ և համաշխարհային հեղինակների հեքիաթներ, պատմվածքներ, բանաստեղծություններ և էսսեներ՝ մտածելու հարցերով։",
    "Сказки, рассказы, стихи и эссе армянских и мировых авторов с вопросами для размышления.",
  ),
  curriculumNotes: {
    armenia: t("Extra reading next to the Armenian language and literature lessons.", "Լրացուցիչ ընթերցանություն մայրենիի և գրականության դասերի կողքին։", "Дополнительное чтение к урокам армянского языка и литературы."),
    russia: t("Close to literary reading (grades 1–4) and literature (from grade 5).", "Մոտ է գրական ընթերցանության (1–4-րդ դասարաններ) և գրականության (5-րդ դասարանից) դասերին։", "Близко к литературному чтению (1–4 классы) и литературе (с 5 класса)."),
  },
  hoursPerWeek: { armenia: null, russia: null },
  units: [
    { title: t("Fairy tales and legends", "Հեքիաթներ և լեգենդներ", "Сказки и легенды"), summary: t("Tales people have told for hundreds of years.", "Պատմություններ, որոնք մարդիկ պատմել են հարյուրավոր տարիներ։", "Истории, которые люди рассказывают сотни лет."), lessons: s.tales },
    { title: t("Stories", "Պատմվածքներ", "Рассказы"), summary: t("Short prose by great writers.", "Մեծ գրողների կարճ արձակը։", "Короткая проза больших писателей."), lessons: s.stories },
    { title: t("Poetry", "Պոեզիա", "Поэзия"), summary: t("Poems to read aloud and remember.", "Բանաստեղծություններ՝ բարձրաձայն կարդալու և հիշելու համար։", "Стихи, чтобы читать вслух и запоминать."), lessons: s.poetry },
    { title: t("Essays and thoughts", "Էսսեներ և խոհեր", "Эссе и размышления"), summary: t("Writers thinking aloud about life, nature and people.", "Գրողները խորհում են կյանքի, բնության և մարդկանց մասին։", "Писатели размышляют о жизни, природе и людях."), lessons: s.essays },
  ],
});
