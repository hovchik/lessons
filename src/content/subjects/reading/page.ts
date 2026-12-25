/** Lesson bodies of grades 7 and 8: the same four headings in each language. */
const page =
  (author: string, text: string, words: string, think: string) =>
  (about: string, body: string, terms: string[], questions: string[]) =>
    [`## ${author}`, about, `## ${text}`, body.trim(), `## ${words}`, terms.map((x) => `- ${x}`).join("\n"), `## ${think}`, questions.map((x) => `- ${x}`).join("\n")].join("\n\n");

export const en = page("Where it comes from", "Read", "Words to know", "Think about it");
export const hy = page("Որտեղից է գալիս", "Կարդա՛", "Բառարան", "Մտածի՛ր");
export const ru = page("Откуда это произведение", "Читаем", "Словарик", "Подумай");
