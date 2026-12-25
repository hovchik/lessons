import { essays3 } from "./grade-3-essays";
import { poetry3 } from "./grade-3-poetry";
import { stories3 } from "./grade-3-stories";
import { tales3 } from "./grade-3-tales";
import { readingCourse } from "./kit";

export const readingGrade3 = readingCourse(3, { tales: tales3, stories: stories3, poetry: poetry3, essays: essays3 });
