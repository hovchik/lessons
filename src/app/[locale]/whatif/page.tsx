import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WhatIfPlay } from "@/components/fun/whatif-play";
import { whatIfOf } from "@/content/whatif";
import { Link } from "@/i18n/navigation";
import { isoDay } from "@/lib/exam-plan";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "whatif" }))("title") };
}

export default async function WhatIfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("whatif");
  const day = isoDay(new Date());
  const item = whatIfOf(day);
  return (
    <div className="mx-auto max-w-3xl space-y-5 subject-amber">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground"><Link href="/play" className="inline-flex min-h-11 items-center hover:text-primary">{t("play")}</Link></nav>
      <header className="flex items-center gap-4">
        <span className="fx-pop grid size-16 shrink-0 place-items-center rounded-[20px] text-4xl shadow-clay-sm" style={{ background: "var(--s-soft)" }} aria-hidden="true">{item.emoji}</span>
        <div><h1 className="text-2xl font-black sm:text-4xl">{t("title")}</h1><p className="mt-1 text-muted-foreground">{t("intro")}</p></div>
      </header>
      <WhatIfPlay key={day} item={item} day={day} />
    </div>
  );
}
