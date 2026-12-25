import { readingCourse } from "./kit";
import { essays } from "./grade-11-essays";
import { poetry } from "./grade-11-poetry";
import { stories } from "./grade-11-stories";
import { tales } from "./grade-11-tales";

export const readingGrade11 = readingCourse(11, { tales, stories, poetry, essays });
