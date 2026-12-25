import { essays } from "./grade-5-essays";
import { poetry } from "./grade-5-poetry";
import { stories } from "./grade-5-stories";
import { tales } from "./grade-5-tales";
import { readingCourse } from "./kit";

export const readingGrade5 = readingCourse(5, { tales, stories, poetry, essays });
