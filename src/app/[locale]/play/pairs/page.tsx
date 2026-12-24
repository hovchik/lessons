import type { Metadata } from "next";
import { Copy } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GameHeader } from "@/components/fun/game-header";
import { PairsGame } from "@/components/fun/pairs-game";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "games" }))("pairs.name") };
}

export default async function PairsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("games");
  return (
    <div className="mx-auto max-w-3xl space-y-5 sm:space-y-6">
      <GameHeader icon={Copy} color="subject-fuchsia" title={t("pairs.name")} intro={t("pairs.intro")} back={t("back")} />
      <PairsGame />
    </div>
  );
}
