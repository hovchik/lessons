import assert from "node:assert/strict";
import { test } from "node:test";
import { MYSTERIES, mysteryById, mysteryGroups } from "../src/content/mysteries";
import { questionProblems } from "../src/content/questions/validate";
import { displayForm, isRight } from "../src/lib/questions";

const LANGS = ["en", "hy", "ru"] as const;

test("every mystery is complete in all three languages and its questions are sound", () => {
  assert.equal(new Set(MYSTERIES.map((m) => m.id)).size, MYSTERIES.length);
  for (const m of MYSTERIES) {
    assert.match(m.grades, /^\d+–\d+$/, m.id);
    assert.ok(m.steps.length >= 4 && m.steps.length <= 6, `${m.id} steps`);
    for (const l of LANGS) for (const [what, x] of Object.entries({ title: m.title, intro: m.intro, ending: m.ending })) assert.ok(x[l].trim(), `${m.id} ${what} ${l}`);
    m.steps.forEach((s, i) => {
      assert.deepEqual(questionProblems(s.q, LANGS), [], `${m.id} ${i}`);
      for (const l of LANGS) assert.ok(s.text[l].trim() && s.hint[l].trim() && s.clue[l].trim(), `${m.id} ${i} ${l}`);
      if (!s.q.kind || s.q.kind === "choice") for (const l of LANGS) assert.equal(new Set(s.q.options.map((o) => o[l])).size, s.q.options.length, `${m.id} ${i} options`);
      const { key } = displayForm(s.q, `${m.id}#${i}`);
      for (const l of LANGS) {
        const answer = key.kind === "number" ? String(key.answer) : key.kind === "gap" ? key.accepted.map((a) => a[l].split("|")[0]) : key.answer;
        assert.ok(isRight(key, answer), `${m.id} ${i} ${l} answer`);
      }
    });
  }
});

test("Armenian words have no Latin or Cyrillic letters in them", () => {
  const texts = (x: unknown): string[] => (x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => (k === "hy" ? [v as string] : texts(v))) : []);
  for (const m of MYSTERIES) for (const s of texts(m)) assert.doesNotMatch(s, /[Ա-Ֆա-և][a-zа-яё]|[a-zа-яё][Ա-Ֆա-և]|[а-яё]/i, `${m.id}: ${s}`);
});

test("every grade band has at least two stories, the ids pupils have progress for are kept", () => {
  for (const band of ["1–2", "2–4", "3–5", "5–7", "6–8", "7–9", "8–10", "9–11", "10–12"]) assert.ok(MYSTERIES.filter((m) => m.grades === band).length >= 2, band);
  for (const id of ["gata", "crystal", "forgery", "garden", "library", "spring", "attic", "medal", "traveller", "bracelets"]) assert.ok(mysteryById(id), id);
});

test("the list shows every story once, the pupil's grade first", () => {
  for (const grade of [undefined, null, ...Array.from({ length: 12 }, (_, i) => i + 1)]) {
    const groups = mysteryGroups(grade);
    assert.deepEqual(groups.flatMap((g) => g.stories.map((m) => m.id)).sort(), MYSTERIES.map((m) => m.id).sort());
    assert.equal(groups[0].key, grade ? "mine" : "young");
  }
  assert.deepEqual(mysteryGroups(1)[0].stories.map((m) => m.grades), ["1–2", "1–2", "1–2"]);
});
