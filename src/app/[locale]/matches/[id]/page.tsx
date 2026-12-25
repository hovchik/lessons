import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { MatchPlay } from "@/components/fun/matches/match-play";
import { Link, redirect } from "@/i18n/navigation";
import { getMatch } from "@/server/matches";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";
type Params = Promise<{ locale: string; id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "matches" }))("title") };
}

export default async function MatchPage({ params }: { params: Params }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await getCurrentUser();
  if (!user) redirect({ href: `/login?next=/matches/${id}`, locale });
  const [t, view] = await Promise.all([getTranslations("matches"), getMatch(user!.id, id)]);
  if (!view) notFound();
  return (
    <div className="mx-auto max-w-4xl space-y-5 subject-teal">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground"><Link href="/matches" className="inline-flex min-h-11 items-center hover:text-primary">{t("title")}</Link></nav>
      <h1 className="text-2xl font-black sm:text-4xl">{t("against", { game: t(`games.${view.game}`), name: view.other })}</h1>
      <MatchPlay key={view.id} initial={view} />
    </div>
  );
}
