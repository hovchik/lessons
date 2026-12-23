import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CharacterBuilder } from "@/components/fun/character-builder";
import { DEFAULT_LOOK } from "@/content/character";
import { Link, redirect } from "@/i18n/navigation";
import { getCharacter } from "@/server/character";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "character" }))("title") };
}

export default async function CharacterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await getCurrentUser();
  if (!user) redirect({ href: "/login?next=/character", locale });
  const [t, tp, { look, points }] = await Promise.all([getTranslations("character"), getTranslations("progress"), getCharacter(user!.id)]);
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground"><Link href="/progress" className="inline-flex min-h-11 items-center hover:text-primary">{tp("title")}</Link></nav>
      <header>
        <h1 className="text-2xl font-black sm:text-4xl">{t("title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("intro")}</p>
      </header>
      <CharacterBuilder initial={look ?? DEFAULT_LOOK} points={points} />
    </div>
  );
}
