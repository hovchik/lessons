import type { TipSeed } from "./types";
import { mathTips } from "./math";
import { algebraTips } from "./algebra";
import { geometryTips } from "./geometry";
import { physicsTips } from "./physics";
import { armenianTips } from "./armenian";
import { russianTips } from "./russian";
import { englishTips } from "./english";
import { drawingTips } from "./drawing";
import { TIP_LESSONS } from "./links";
import { lessonTricks } from "./lessons";
import { chemistryTips } from "./chemistry";
import { biologyTips } from "./biology";
import { geographyTips } from "./geography";
import { informaticsTips } from "./informatics";
import { scienceTips } from "./science";
import { technologyTips } from "./technology";
import { armenianHistoryTips } from "./armenian-history";
import { worldHistoryTips } from "./world-history";
import { churchHistoryTips } from "./church-history";
import { socialStudiesTips } from "./social-studies";
import { musicTips } from "./music";
import { chessTips } from "./chess";

const courseTips: TipSeed[] = [...mathTips, ...algebraTips, ...geometryTips, ...physicsTips, ...armenianTips, ...russianTips, ...englishTips, ...drawingTips,
  ...chemistryTips, ...biologyTips, ...geographyTips, ...informaticsTips, ...scienceTips, ...technologyTips,
  ...armenianHistoryTips, ...worldHistoryTips, ...churchHistoryTips, ...socialStudiesTips, ...musicTips, ...chessTips,
].map(
  (tp) => {
    const lesson = TIP_LESSONS[`${tp.subject}-${tp.grade}/${tp.slug}`];
    return lesson ? { ...tp, lesson } : tp;
  },
);

/** Course tips first, then the tricks written for single lessons (src/content/tips/lessons). */
export const tips: TipSeed[] = [...courseTips, ...lessonTricks];
