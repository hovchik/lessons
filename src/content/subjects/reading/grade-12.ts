import { readingCourse } from "./kit";
import { essays } from "./grade-12-essays";
import { poetry } from "./grade-12-poetry";
import { stories } from "./grade-12-stories";
import { tales } from "./grade-12-tales";

export const readingGrade12 = readingCourse(12, { tales, stories, poetry, essays });
