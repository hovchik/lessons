import { grade10Essays } from "./grade-10-essays";
import { grade10Poetry } from "./grade-10-poetry";
import { grade10Stories } from "./grade-10-stories";
import { grade10Tales } from "./grade-10-tales";
import { readingCourse } from "./kit";

export const readingGrade10 = readingCourse(10, { tales: grade10Tales, stories: grade10Stories, poetry: grade10Poetry, essays: grade10Essays });
