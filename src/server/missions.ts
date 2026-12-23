import { eq } from "drizzle-orm";
import { getDb, schema } from "./db/client";
import { missionById } from "@/content/missions";

/** Saves a solved experiment mission; false for a mission that does not exist. */
export async function saveMission(userId: string, missionId: string, now = new Date()) {
  if (!missionById(missionId)) return false;
  const db = await getDb();
  await db.insert(schema.missionResults).values({ userId, missionId, createdAt: now.toISOString() }).onConflictDoNothing().run();
  return true;
}

export async function solvedMissions(userId: string): Promise<Set<string>> {
  const db = await getDb();
  const r = schema.missionResults;
  return new Set((await db.select({ id: r.missionId }).from(r).where(eq(r.userId, userId)).all()).map((x) => x.id));
}
