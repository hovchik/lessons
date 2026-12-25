import type { Metadata } from "next";
import { CheckCircle2, FlaskConical } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MISSIONS } from "@/content/missions";
import { subjects } from "@/content/subjects";
import { Link } from "@/i18n/navigation";
import { cn, pick } from "@/lib/utils";
import { solvedMissions } from "@/server/missions";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "missions" }))("title") };
}

const GRADES_WITH_MISSIONS = [...new Set(MISSIONS.map((m) => m.grade))];

export default async function MissionsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ grade?: string }> }) {
  const [{ locale }, { grade: asked }] = await Promise.all([params, searchParams]);
  setRequestLocale(locale);
  const [t, user] = await Promise.all([getTranslations("missions"), getCurrentUser()]);
  const solved = user ? await solvedMissions(user.id) : new Set<string>();
  // The pupil's own grade by default; ?grade=all, a guest or a grade without missions sees everything.
  const wanted = asked ? Number(asked) : user?.grade;
  const grade = GRADES_WITH_MISSIONS.find((g) => g === wanted) ?? null;
  const chip = (href: string, on: boolean, label: string, name?: string) => (
    <Link key={href} href={href} scroll={false} aria-current={on ? "page" : undefined} aria-label={name} className={cn("clay-sm clay-press grid min-h-12 min-w-12 place-items-center px-3 text-lg font-black", on && "bg-primary text-primary-foreground")}>{label}</Link>
  );
  return (
    <div className="mx-auto max-w-4xl space-y-6 subject-cyan">
      <header className="clay p-5 sm:p-8">
        <span className="grid size-14 place-items-center rounded-[18px] text-white shadow-clay-sm" style={{ background: "var(--s)" }}>
          <FlaskConical className="size-7" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-2xl font-black sm:text-4xl">{t("title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("intro")}</p>
        {user && <p className="mt-3 inline-flex rounded-full bg-muted px-3 py-1 text-sm font-extrabold">{t("count", { n: MISSIONS.filter((m) => solved.has(m.id)).length, total: MISSIONS.length })}</p>}
      </header>
      <nav aria-label={t("pickGrade")} className="flex flex-wrap gap-2">
        {chip("/missions?grade=all", grade === null, t("allGrades"))}
        {GRADES_WITH_MISSIONS.map((g) => chip(`/missions?grade=${g}`, g === grade, String(g), t("grade", { grade: g })))}
      </nav>
      {(grade ? [grade] : GRADES_WITH_MISSIONS).map((g) => (
        <section key={g} className="space-y-3">
          <h2 className="text-xl font-black">{t("grade", { grade: g })}</h2>
          <ul className="stagger grid gap-3 md:grid-cols-2">
            {MISSIONS.filter((m) => m.grade === g).map((m) => {
              const subject = subjects.find((s) => s.id === m.subject)!;
              return (
                <li key={m.id} className={`subject-${subject.color}`}>
                  <Link href={`/missions/${m.id}`} className="clay clay-press flex h-full items-start gap-3 p-4 sm:p-5">
                    <span className="fx-chip grid size-14 shrink-0 place-items-center rounded-[18px] text-3xl shadow-clay-sm" style={{ background: "var(--s-soft)" }} aria-hidden="true">{m.emoji}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-snug text-balance">{pick(m.title, locale)}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{pick(m.task, locale)}</span>
                      <span className="mt-1.5 flex flex-wrap items-center gap-2 text-xs font-bold" style={{ color: "var(--s-text)" }}>
                        {pick(subject.name, locale)}
                        {solved.has(m.id) && <span className="inline-flex items-center gap-1 text-success"><CheckCircle2 className="size-4" aria-hidden="true" />{t("solved")}</span>}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
