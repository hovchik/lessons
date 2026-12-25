import { essays4 } from "./grade-4-essays";
import { poetry4 } from "./grade-4-poetry";
import { stories4 } from "./grade-4-stories";
import { tales4 } from "./grade-4-tales";
import { readingCourse } from "./kit";

export const readingGrade4 = readingCourse(4, { tales: tales4, stories: stories4, poetry: poetry4, essays: essays4 });
