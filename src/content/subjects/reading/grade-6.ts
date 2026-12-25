import { essays } from "./grade-6-essays";
import { poetry } from "./grade-6-poetry";
import { stories } from "./grade-6-stories";
import { tales } from "./grade-6-tales";
import { readingCourse } from "./kit";

export const readingGrade6 = readingCourse(6, { tales, stories, poetry, essays });
