import { essays } from "./grade-8-essays";
import { poetry } from "./grade-8-poetry";
import { stories } from "./grade-8-stories";
import { tales } from "./grade-8-tales";
import { readingCourse } from "./kit";

export const readingGrade8 = readingCourse(8, { tales, stories, poetry, essays });
