import type { Metadata } from "next";
import { Search } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { mysteryGroups } from "@/content/mysteries";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/utils";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "mysteries" }))("title") };
}

export default async function MysteriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [user, t] = await Promise.all([getCurrentUser(), getTranslations("mysteries")]);
  return (
    <div className="mx-auto max-w-3xl space-y-6 subject-violet">
      <header className="clay p-5 sm:p-8">
        <span className="grid size-14 place-items-center rounded-[18px] text-white shadow-clay-sm" style={{ background: "var(--s)" }}><Search className="size-7" aria-hidden="true" /></span>
        <h1 className="mt-4 text-2xl font-black sm:text-4xl">{t("title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("intro")}</p>
      </header>
      {mysteryGroups(user?.grade).map((g) => (
        <section key={g.key} aria-labelledby={`mysteries-${g.key}`} className="space-y-3">
          <h2 id={`mysteries-${g.key}`} className="text-xl font-black">{t(g.key)}</h2>
          <ul className="stagger space-y-3">
            {g.stories.map((m) => (
              <li key={m.id}>
                <Link href={`/mysteries/${m.id}`} className="clay clay-press flex items-start gap-4 p-5">
                  <span className="fx-chip grid size-14 shrink-0 place-items-center rounded-[18px] text-3xl shadow-clay-sm" style={{ background: "var(--s-soft)" }} aria-hidden="true">{m.emoji}</span>
                  <span className="min-w-0">
                    <span className="block text-lg font-extrabold">{pick(m.title, locale)}</span>
                    <span className="block text-xs font-bold" style={{ color: "var(--s-text)" }}>{t("grades", { grades: m.grades })}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{pick(m.intro, locale)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
