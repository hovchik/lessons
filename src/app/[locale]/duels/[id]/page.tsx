import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { DuelPlay } from "@/components/fun/duel-play";
import { Link, redirect } from "@/i18n/navigation";
import { pick } from "@/lib/utils";
import { getDuel } from "@/server/duels";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";
type Params = Promise<{ locale: string; id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "duels" }))("title") };
}

export default async function DuelPage({ params }: { params: Params }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await getCurrentUser();
  if (!user) redirect({ href: `/login?next=/duels/${id}`, locale });
  const [t, view] = await Promise.all([getTranslations("duels"), getDuel(user!.id, id)]);
  if (!view) notFound();
  return (
    <div className="mx-auto max-w-3xl space-y-5 subject-rose">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground"><Link href="/duels" className="inline-flex min-h-11 items-center hover:text-primary">{t("title")}</Link></nav>
      <header>
        <p className="text-sm font-bold" style={{ color: "var(--s-text)" }}>{pick(view.subject, locale)}</p>
        <h1 className="mt-1 text-2xl font-black sm:text-4xl">{t("against", { name: view.other })}</h1>
      </header>
      <DuelPlay view={view} />
    </div>
  );
}
