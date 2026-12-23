import type { Metadata } from "next";
import { CheckCircle2, FlaskConical } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MISSIONS } from "@/content/missions";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/utils";
import { solvedMissions } from "@/server/missions";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "missions" }))("title") };
}

export default async function MissionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, user] = await Promise.all([getTranslations("missions"), getCurrentUser()]);
  const solved = user ? await solvedMissions(user.id) : new Set<string>();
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
      <ul className="stagger grid gap-3 md:grid-cols-2">
        {MISSIONS.map((m) => (
          <li key={m.id}>
            <Link href={`/missions/${m.id}`} className="clay clay-press flex h-full items-start gap-3 p-4 sm:p-5">
              <span className="fx-chip grid size-14 shrink-0 place-items-center rounded-[18px] text-3xl shadow-clay-sm" style={{ background: "var(--s-soft)" }} aria-hidden="true">{m.emoji}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-extrabold leading-snug text-balance">{pick(m.title, locale)}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{pick(m.task, locale)}</span>
                <span className="mt-1.5 flex flex-wrap items-center gap-2 text-xs font-bold" style={{ color: "var(--s-text)" }}>
                  {t(m.subject)} · {t("grade", { grade: m.grade })}
                  {solved.has(m.id) && <span className="inline-flex items-center gap-1 text-success"><CheckCircle2 className="size-4" aria-hidden="true" />{t("solved")}</span>}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
