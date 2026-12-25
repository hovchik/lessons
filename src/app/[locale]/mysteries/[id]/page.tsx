import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { MysteryPlay } from "@/components/fun/mystery-play";
import { mysteryById } from "@/content/mysteries";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/utils";

type Params = Promise<{ locale: string; id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, id } = await params;
  const m = mysteryById(id);
  return m ? { title: pick(m.title, locale) } : {};
}

export default async function MysteryPage({ params }: { params: Params }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const m = mysteryById(id);
  if (!m) notFound();
  const t = await getTranslations("mysteries");
  return (
    <div className="mx-auto max-w-5xl space-y-5 subject-violet">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground"><Link href="/mysteries" className="inline-flex min-h-11 items-center hover:text-primary">{t("title")}</Link></nav>
      <h1 className="flex items-center gap-3 text-2xl font-black sm:text-4xl"><span aria-hidden="true">{m.emoji}</span>{pick(m.title, locale)}</h1>
      <MysteryPlay key={id} story={m} />
    </div>
  );
}
