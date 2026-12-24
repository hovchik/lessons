import { after, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { removeDir } from "./tmp";
import { CAREERS, careersFor } from "../src/content/careers";
import { CHARACTER, DEFAULT_LOOK, lookProblem } from "../src/content/character";
import { inside, PLACES, REGIONS, regionAt } from "../src/content/places";
import { REGION_SHAPES, SEVAN } from "../src/content/armenia-geo";
import { courses, subjects } from "../src/content";
import { blockText, sayMath, sentences } from "../src/lib/speech";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lessons-explore-"));
process.env.DATABASE_PATH = path.join(dir, "test.db");
after(() => removeDir(dir));
const LANGS = ["en", "hy", "ru"] as const;
const full = (x: Record<string, string>, where: string) => LANGS.forEach((l) => assert.ok(x[l]?.trim(), `${where}: ${l}`));

test("the map: 20 places inside the country, each linked to lessons that exist", () => {
  assert.equal(PLACES.length, 20);
  assert.equal(new Set(PLACES.map((p) => p.id)).size, 20);
  const lessons = new Set(courses.flatMap((c) => c.units.flatMap((u) => u.lessons.map((l) => `${c.subject}-${c.grade}/${l.slug}`))));
  for (const p of PLACES) {
    full(p.name, p.id);
    full(p.text, p.id);
    assert.ok(regionAt(p.at), `${p.id} is inside`);
    assert.ok(p.lessons.length >= 2, p.id);
    for (const l of p.lessons) assert.ok(lessons.has(l), `${p.id}: ${l}`);
    for (const q of PLACES) if (q !== p) assert.ok(Math.hypot((p.at[0] - q.at[0]) * 0.765, p.at[1] - q.at[1]) > 0.06, `${p.id} and ${q.id} can be told apart`);
  }
  assert.ok(!regionAt([44.3, 39.7]), "Mount Ararat is across the border");
  assert.ok(inside([45.35, 40.35], SEVAN));
  assert.deepEqual(REGIONS.map((r) => r.id).sort(), Object.keys(REGION_SHAPES).sort());
  for (const r of REGIONS) for (const k of ["name", "centre", "text"] as const) full(r[k], r.id);
  const where = (id: string) => regionAt(PLACES.find((p) => p.id === id)!.at)?.id;
  assert.deepEqual(["gyumri", "dilijan", "sevan", "yerevan", "tatev", "garni"].map(where), ["shirak", "tavush", "gegharkunik", "yerevan", "syunik", "kotayk"]);
});

test("careers: every school subject leads to 3 to 6 of them, and their subjects exist", () => {
  const ids = new Set(subjects.map((s) => s.id));
  for (const c of CAREERS) {
    full(c.name, c.id);
    full(c.text, c.id);
    assert.ok(c.subjects.length >= 2 && c.subjects.every((s) => ids.has(s)), c.id);
  }
  for (const s of ids) if (s !== "howto") assert.ok(careersFor(s).length >= 3 && careersFor(s).length <= 6, `${s}: ${careersFor(s).length}`);
});

test("read aloud: whole sentences, plain formulas read, hard ones named", () => {
  assert.deepEqual(sentences("It is 3.5 kg. Is it? Yes!"), ["It is 3.5 kg.", "Is it?", "Yes!"]);
  assert.deepEqual(sentences("Սա դաս է։ Կարդա՛։"), ["Սա դաս է։", "Կարդա՛։"]);
  assert.deepEqual(sentences("  "), []);
  const long = sentences(`${"word ".repeat(80)}end.`);
  assert.ok(long.length > 1 && long.every((s) => s.length <= 220));
  assert.equal(long.join(" "), `${"word ".repeat(80)}end.`);
  assert.equal(sayMath("F = ma", "formula"), "F = ma");
  assert.equal(sayMath("5\\,\\text{kg}", "formula"), "5 kg");
  assert.equal(sayMath("a^2 + b^2", "formula"), "a² + b²");
  assert.equal(sayMath("3{,}5 \\cdot 2", "formula"), "3,5 × 2");
  assert.equal(sayMath("Q = cm\\Delta t", "formula"), "Q = cmΔt");
  assert.equal(sayMath("\\frac{1}{2}", "formula"), "formula", "never “12” for one half");
  assert.equal(blockText(" 🔎 a\n  b 12"), "a b 12");
});

test("character: free parts for everyone, the rest by points, and points are not spent", () => {
  assert.equal(lookProblem(DEFAULT_LOOK, 0), null);
  for (const [slot, options] of Object.entries(CHARACTER)) {
    assert.ok(options.some((o) => !o.points), `${slot} has a free part`);
    assert.equal(new Set(options.map((o) => o.id)).size, options.length);
    options.forEach((o) => full(o.name, `${slot}.${o.id}`));
  }
  const dear = { ...DEFAULT_LOOK, hat: "crown" };
  assert.equal(lookProblem(dear, 899), "locked");
  assert.equal(lookProblem(dear, 900), null);
  assert.equal(lookProblem(dear, 0, dear), null, "what is already worn stays");
  assert.equal(lookProblem({ ...DEFAULT_LOOK, hat: "nope" }, 9999), "invalid");
});

test("character: saved for the pupil, checked against their own points", async () => {
  const { getDb, schema } = await import("../src/server/db/client");
  const { getCharacter, saveCharacter } = await import("../src/server/character");
  const db = await getDb();
  await db.insert(schema.users).values({ id: "ani", username: "ani", displayName: "Ani", passwordHash: "x" }).run();
  assert.deepEqual(await getCharacter("ani"), { look: null, points: 0 });
  assert.equal(await saveCharacter("ani", { ...DEFAULT_LOOK, hat: "cap" }), "locked");
  assert.equal(await saveCharacter("ani", { ...DEFAULT_LOOK, hair: "curly" }), null);
  assert.equal((await getCharacter("ani")).look?.hair, "curly");
});
