import type { ExamSeed } from "./types";
import { armeniaExams } from "./armenia";
import { russiaExams } from "./russia";
import { skillExams } from "./skills";
import { trials } from "./trials";
import { autoTrials } from "./trials/auto";
import { courses } from "../index";

export type { ExamSeed };

/** All exams: Armenian state/unified exams, Russian ОГЭ/ЕГЭ, life-skills tests, then year-end trials for every course. */
export const exams: ExamSeed[] = [...armeniaExams, ...russiaExams, ...skillExams, ...trials, ...autoTrials(courses, trials)];
