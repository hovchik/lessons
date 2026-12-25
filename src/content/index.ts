import type { CourseSeed } from "./types";
import { subjects } from "./subjects";
import { math } from "./subjects/math";
import { algebra } from "./subjects/algebra";
import { geometry } from "./subjects/geometry";
import { physics } from "./subjects/physics";
import { drawing } from "./subjects/drawing";
import { armenian } from "./subjects/armenian";
import { russian } from "./subjects/russian";
import { english } from "./subjects/english";
import { chemistry } from "./subjects/chemistry";
import { biology } from "./subjects/biology";
import { geography } from "./subjects/geography";
import { armenianHistory } from "./subjects/armenian-history";
import { worldHistory } from "./subjects/world-history";
import { informatics } from "./subjects/informatics";
import { socialStudies } from "./subjects/social-studies";
import { science } from "./subjects/science";
import { churchHistory } from "./subjects/church-history";
import { music } from "./subjects/music";
import { technology } from "./subjects/technology";
import { chess } from "./subjects/chess";
import { astronomy } from "./subjects/astronomy";
import { howto } from "./subjects/howto";
import { reading } from "./subjects/reading";
import { road } from "./subjects/road";
import { hiking } from "./subjects/hiking";
import { firstAid } from "./subjects/first-aid";
import { money } from "./subjects/money";
import { cyber } from "./subjects/cyber";
import { withVisuals } from "./visuals";
import { withTheory } from "./theory";
import { withQuestions } from "./questions";
import { withWorked } from "./worked";
import { withExplanations } from "./explanations";

export { subjects };

export const courses: CourseSeed[] = withExplanations(withQuestions(withWorked(withTheory(withVisuals([
  ...math,
  ...algebra,
  ...geometry,
  ...physics,
  ...drawing,
  ...armenian,
  ...russian,
  ...english,
  ...chemistry,
  ...biology,
  ...geography,
  ...armenianHistory,
  ...worldHistory,
  ...informatics,
  ...socialStudies,
  ...science,
  ...churchHistory,
  ...music,
  ...technology,
  ...chess,
  ...astronomy,
  ...howto,
  ...reading,
  ...road,
  ...hiking,
  ...firstAid,
  ...money,
  ...cyber,
])))));

export const courseId = (subject: string, grade: number) => `${subject}-${grade}`;
