import { essays } from "./grade-7-essays";
import { poetry } from "./grade-7-poetry";
import { stories } from "./grade-7-stories";
import { tales } from "./grade-7-tales";
import { readingCourse } from "./kit";

export const readingGrade7 = readingCourse(7, { tales, stories, poetry, essays });
