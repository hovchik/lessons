import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WhatIfPlay } from "@/components/fun/whatif-play";
import { whatIfOf } from "@/content/whatif";
import { Link } from "@/i18n/navigation";
import { addDays, isoDay } from "@/lib/exam-plan";
import { pick } from "@/lib/utils";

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
  const earlier = Array.from({ length: 14 }, (_, i) => addDays(day, -i - 1)).map((d) => ({ day: d, item: whatIfOf(d) }));
  return (
    <div className="mx-auto max-w-3xl space-y-5 subject-amber">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground"><Link href="/play" className="inline-flex min-h-11 items-center hover:text-primary">{t("play")}</Link></nav>
      <header className="flex items-center gap-4">
        <span className="fx-pop grid size-16 shrink-0 place-items-center rounded-[20px] text-4xl shadow-clay-sm" style={{ background: "var(--s-soft)" }} aria-hidden="true">{item.emoji}</span>
        <div><h1 className="text-2xl font-black sm:text-4xl">{t("title")}</h1><p className="mt-1 text-muted-foreground">{t("intro")}</p></div>
      </header>
      <WhatIfPlay key={day} item={item} day={day} today />
      <section aria-labelledby="earlier" className="space-y-3">
        <h2 id="earlier" className="text-xl font-black">{t("earlier")}</h2>
        {earlier.map((e) => (
          <details key={e.day} className="clay-sm">
            <summary className="flex min-h-14 cursor-pointer items-center gap-3 px-4 py-3 font-extrabold"><span className="text-2xl" aria-hidden="true">{e.item.emoji}</span>{pick(e.item.question, locale)}</summary>
            <WhatIfPlay item={e.item} day={e.day} />
          </details>
        ))}
      </section>
    </div>
  );
}
