import { eq } from "drizzle-orm";
import { lookProblem, type Look } from "@/content/character";
import { getDb, schema } from "./db/client";
import { pointsByDay } from "./motivation";

/** The pupil's character and all the points they have earned, which open its parts. */
export async function getCharacter(userId: string): Promise<{ look: Look | null; points: number }> {
  const db = await getDb();
  const [row, days] = await Promise.all([
    db.select({ look: schema.users.character }).from(schema.users).where(eq(schema.users.id, userId)).get(),
    pointsByDay(userId),
  ]);
  return { look: row?.look ?? null, points: [...days.values()].reduce((a, b) => a + b, 0) };
}

/** Saves the character, or says why not. */
export async function saveCharacter(userId: string, look: Look): Promise<"invalid" | "locked" | null> {
  const now = await getCharacter(userId);
  const problem = lookProblem(look, now.points, now.look);
  if (problem) return problem;
  await (await getDb()).update(schema.users).set({ character: look }).where(eq(schema.users.id, userId)).run();
  return null;
}
