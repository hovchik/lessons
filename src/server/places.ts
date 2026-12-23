import { and, eq, inArray, isNotNull } from "drizzle-orm";
import { PLACES } from "@/content/places";
import { getDb, schema } from "./db/client";
import type { I18nText } from "./db/schema";

/** The published lessons of the map's places by `course/slug`, with the ones this pupil has finished. */
export async function getPlaceLessons(userId: string | null) {
  const db = await getDb();
  const l = schema.lessons, c = schema.courses, lp = schema.lessonProgress;
  const refs = new Set(PLACES.flatMap((p) => p.lessons));
  const slugs = [...refs].map((r) => r.split("/")[1]);
  const rows = await db
    .select({ id: l.id, slug: l.slug, title: l.title, courseId: c.id, course: c.title, subjectId: c.subjectId, grade: c.grade })
    .from(l)
    .innerJoin(c, eq(c.id, l.courseId))
    .where(and(inArray(l.slug, slugs), eq(l.status, "published"), eq(c.published, true)))
    .all();
  const found = rows.filter((r) => refs.has(`${r.courseId}/${r.slug}`));
  const done = new Set(
    userId ? (await db.select({ id: lp.lessonId }).from(lp).where(and(eq(lp.userId, userId), isNotNull(lp.completedAt), inArray(lp.lessonId, found.map((r) => r.id)))).all()).map((r) => r.id) : [],
  );
  return new Map<string, { href: string; title: I18nText; course: I18nText; done: boolean }>(
    found.map((r) => [`${r.courseId}/${r.slug}`, { href: `/${r.subjectId}/${r.grade}/${r.slug}`, title: r.title, course: r.course, done: done.has(r.id) }]),
  );
}
