import { grade9Essays } from "./grade-9-essays";
import { grade9Poetry } from "./grade-9-poetry";
import { grade9Stories } from "./grade-9-stories";
import { grade9Tales } from "./grade-9-tales";
import { readingCourse } from "./kit";

export const readingGrade9 = readingCourse(9, { tales: grade9Tales, stories: grade9Stories, poetry: grade9Poetry, essays: grade9Essays });
