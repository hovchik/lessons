import type { ExamSeed } from "../types";
import { cyberExams } from "./cyber";
import { firstAidExams } from "./first-aid";
import { hikingExams } from "./hiking";
import { moneyExams } from "./money";
import { roadExams } from "./road";

/** Final tests of the life-skills subjects: pass or not, no school mark. */
export const skillExams: ExamSeed[] = [...roadExams, ...hikingExams, ...firstAidExams, ...moneyExams, ...cyberExams];
