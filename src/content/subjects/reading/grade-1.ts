import { readingCourse } from "./kit";
import { tales } from "./grade-1-tales";
import { stories } from "./grade-1-stories";
import { poetry } from "./grade-1-poetry";
import { essays } from "./grade-1-essays";

export const readingGrade1 = readingCourse(1, { tales, stories, poetry, essays });
