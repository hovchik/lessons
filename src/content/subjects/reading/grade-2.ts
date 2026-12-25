import { readingCourse } from "./kit";
import { tales } from "./grade-2-tales";
import { stories } from "./grade-2-stories";
import { poetry } from "./grade-2-poetry";
import { essays } from "./grade-2-essays";

export const readingGrade2 = readingCourse(2, { tales, stories, poetry, essays });
