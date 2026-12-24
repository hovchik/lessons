import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArmeniaMap } from "@/components/fun/armenia-map";
import { PLACES, REGIONS, regionAt } from "@/content/places";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/utils";
import { getPlaceLessons } from "@/server/places";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "armenia" }))("title") };
}

export default async function ArmeniaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tp, user] = await Promise.all([getTranslations("armenia"), getTranslations("play"), getCurrentUser()]);
  const lessons = await getPlaceLessons(user?.id ?? null);
  const places = PLACES.map((p) => ({
    id: p.id, emoji: p.emoji, at: p.at, region: regionAt(p.at)?.id, name: pick(p.name, locale), text: pick(p.text, locale),
    // A lesson an admin has since hidden or renamed just drops out.
    lessons: p.lessons.flatMap((ref) => {
      const l = lessons.get(ref);
      return l ? [{ href: l.href, title: pick(l.title, locale), course: pick(l.course, locale), done: l.done }] : [];
    }),
  }));
  const regions = REGIONS.map((r) => ({ id: r.id, area: r.area, name: pick(r.name, locale), centre: pick(r.centre, locale), text: pick(r.text, locale) }));
  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground"><Link href="/play" className="inline-flex min-h-11 items-center hover:text-primary">{tp("title")}</Link></nav>
      <header>
        <h1 className="text-2xl font-black sm:text-4xl">{t("title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("intro")}</p>
      </header>
      <ArmeniaMap places={places} regions={regions} signedIn={!!user} />
    </div>
  );
}
