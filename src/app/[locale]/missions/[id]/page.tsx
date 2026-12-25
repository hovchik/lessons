import type { Metadata } from "next";
import { BookOpen, CheckCircle2, Target } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { MissionPlay } from "@/components/fun/mission-play";
import { SetWorkCard } from "@/components/site/class-work";
import { MISSIONS, missionById } from "@/content/missions";
import { subjects } from "@/content/subjects";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/utils";
import { solvedMissions } from "@/server/missions";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";
type Params = Promise<{ locale: string; id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, id } = await params;
  const m = missionById(id);
  return m ? { title: pick(m.title, locale) } : {};
}

export default async function MissionPage({ params }: { params: Params }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const mission = missionById(id);
  if (!mission) notFound();
  const [t, user] = await Promise.all([getTranslations("missions"), getCurrentUser()]);
  const solved = user ? await solvedMissions(user.id) : new Set<string>();
  const rest = MISSIONS.slice(MISSIONS.indexOf(mission) + 1);
  const next = (rest.find((m) => !solved.has(m.id)) ?? rest[0])?.id ?? null;
  return (
    <div className="mx-auto max-w-3xl space-y-5 subject-cyan">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground">
        <Link href={`/missions?grade=${mission.grade}`} className="inline-flex min-h-11 items-center hover:text-primary">{t("title")}</Link>
      </nav>
      <header>
        <p className="text-sm font-bold" style={{ color: "var(--s-text)" }}>{pick(subjects.find((s) => s.id === mission.subject)?.name, locale)} · {t("grade", { grade: mission.grade })}</p>
        <h1 className="mt-1 flex flex-wrap items-center gap-x-3 text-2xl font-black text-balance sm:text-4xl">
          <span aria-hidden="true">{mission.emoji}</span>{pick(mission.title, locale)}
          {solved.has(id) && <span className="inline-flex items-center gap-1 text-sm font-bold text-success"><CheckCircle2 className="size-5" aria-hidden="true" />{t("solved")}</span>}
        </h1>
      </header>
      <p className="clay-sm flex items-start gap-3 p-4 text-lg font-bold sm:p-5" style={{ background: "var(--s-soft)" }}>
        <Target className="mt-0.5 size-6 shrink-0" style={{ color: "var(--s-text)" }} aria-hidden="true" />{pick(mission.task, locale)}
      </p>
      {/* A new mission starts from scratch. */}
      <div className="clay p-4 sm:p-6"><MissionPlay key={id} id={id} signedIn={!!user} next={next} /></div>
      <Link href={`/${mission.subject}/${mission.grade}/${mission.lesson}`} className="inline-flex min-h-11 items-center gap-2 font-bold text-primary hover:underline">
        <BookOpen className="size-5" aria-hidden="true" />{t("lesson")}
      </Link>
      {user && <SetWorkCard userId={user.id} kind="mission" refId={id} />}
    </div>
  );
}
