import { and, desc, eq, gte, sql } from "drizzle-orm";
import { getDb, schema } from "./db/client";
import type { I18nText } from "./db/schema";
import { weakPrerequisites } from "./mastery";
import { getCourse, getCourses } from "./queries";

/**
 * "What to do next" on the home page: up to three steps worked out from the
 * pupil's own lessons. Questions due today have their own card (ReviewCard),
 * so they are not repeated here.
 */

const REASONS = ["weak", "low", "started", "next", "first"] as const;
export type NextStep = {
  reason: (typeof REASONS)[number];
  href: string;
  title: I18nText;
  subjectId: string;
  grade: number;
  /** low: the last score. */
  percent?: number;
  /** weak: the lesson that went badly. */
  lesson?: I18nText;
};

/** Below this share of right answers a lesson is worth doing again. */
const LOW = 0.6;
const STARTED_MS = 14 * 24 * 60 * 60 * 1000;

/** The most useful first, each page once, three at most. */
export function rankSteps(steps: NextStep[]): NextStep[] {
  const seen = new Set<string>();
  return [...steps]
    .sort((a, b) => REASONS.indexOf(a.reason) - REASONS.indexOf(b.reason))
    .filter((s) => !seen.has(s.href) && seen.add(s.href))
    .slice(0, 3);
}

const lessonHref = (c: { subjectId: string; grade: number; slug: string }) => `/${c.subjectId}/${c.grade}/${c.slug}`;

async function outline(subjectId: string, grade: number) {
  return ((await getCourse(subjectId, grade))?.units ?? []).flatMap((u) => u.lessons).filter((l) => l.status === "published");
}

export async function nextSteps(user: { id: string; grade: number | null }, now = new Date()): Promise<NextStep[]> {
  const db = await getDb();
  const { lessonProgress: lp, lessons: l, courses: c, lessonSkills: ls, answerEvents: ae } = schema;
  const lesson = { id: l.id, slug: l.slug, title: l.title, subjectId: c.subjectId, grade: c.grade };
  const [done, checked] = await Promise.all([
    db
      .select({ ...lesson, completedAt: lp.completedAt, score: lp.lastScore, total: lp.lastTotal, skillId: ls.skillId })
      .from(lp)
      .innerJoin(l, eq(l.id, lp.lessonId))
      .innerJoin(c, eq(c.id, l.courseId))
      .leftJoin(ls, eq(ls.lessonId, l.id))
      .where(and(eq(lp.userId, user.id), eq(l.status, "published")))
      .orderBy(desc(lp.updatedAt))
      .all(),
    // Lessons read as far as a quick check, which leaves an answer but no progress row.
    db
      .select(lesson)
      .from(ae)
      .innerJoin(l, eq(l.id, ae.refId))
      .innerJoin(c, eq(c.id, l.courseId))
      .where(and(eq(ae.userId, user.id), eq(ae.source, "check"), gte(ae.createdAt, new Date(now.getTime() - STARTED_MS).toISOString()), eq(l.status, "published")))
      .groupBy(l.id)
      .orderBy(desc(sql`max(${ae.createdAt})`))
      .limit(20)
      .all(),
  ]);
  const steps: NextStep[] = [];
  const add = (reason: NextStep["reason"], x: { slug: string; title: I18nText; subjectId: string; grade: number }, more: Partial<NextStep> = {}) =>
    steps.push({ reason, href: lessonHref(x), title: x.title, subjectId: x.subjectId, grade: x.grade, ...more });

  const low = done.find((r) => r.total && (r.score ?? 0) / r.total < LOW);
  if (low) {
    add("low", low, { percent: Math.round(((low.score ?? 0) / low.total!) * 100) });
    const weak = low.skillId ? await weakPrerequisites(user.id, low.skillId) : [];
    // A unit the pupil has tried and not got hold of says more than one never met here.
    const unit = weak.find((w) => w.level !== "none") ?? weak[0];
    if (unit) steps.push({ reason: "weak", href: unit.href, title: unit.title, subjectId: unit.subjectId, grade: unit.grade, lesson: low.title });
  }

  const known = new Set(done.map((r) => r.id));
  const started = checked.find((r) => !known.has(r.id));
  if (started) add("started", started);

  const completed = new Set(done.filter((r) => r.completedAt).map((r) => r.id));
  const last = done[0] ?? started;
  if (last) {
    const all = await outline(last.subjectId, last.grade);
    const at = all.findIndex((x) => x.id === last.id);
    const next = [...all.slice(at + 1), ...all.slice(0, at)].find((x) => !completed.has(x.id));
    if (next) add("next", { ...next, subjectId: last.subjectId, grade: last.grade });
  }

  if (!steps.length && user.grade) {
    for (const { course, readyCount } of await getCourses({ grade: user.grade })) {
      const first = readyCount ? (await outline(course.subjectId, course.grade)).find((x) => !completed.has(x.id)) : undefined;
      if (!first) continue;
      add("first", { ...first, subjectId: course.subjectId, grade: course.grade });
      break;
    }
  }
  return rankSteps(steps);
}
