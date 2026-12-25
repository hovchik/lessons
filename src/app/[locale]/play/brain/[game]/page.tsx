import type { Metadata } from "next";
import { Calculator, Gem, Grid3x3, KeyRound, PaintBucket, Pyramid } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { BrainPlay } from "@/components/fun/brain/brain-play";
import { GameHeader } from "@/components/fun/game-header";
import { isBrainGame, levelFor } from "@/lib/brain";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string; game: string }> };
const LOOK = {
  sudoku: [Grid3x3, "subject-blue"],
  code: [KeyRound, "subject-violet"],
  nonogram: [PaintBucket, "subject-teal"],
  hanoi: [Pyramid, "subject-orange"],
  nim: [Gem, "subject-stone"],
  target: [Calculator, "subject-rose"],
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, game } = await params;
  if (!isBrainGame(game)) return {};
  return { title: (await getTranslations({ locale, namespace: "brain" }))(`${game}.name`) };
}

export default async function BrainPage({ params }: Props) {
  const { locale, game } = await params;
  setRequestLocale(locale);
  if (!isBrainGame(game)) notFound();
  const [user, t] = await Promise.all([getCurrentUser(), getTranslations("brain")]);
  const [icon, color] = LOOK[game];
  return (
    <div className="mx-auto max-w-3xl space-y-5 sm:space-y-6">
      <GameHeader icon={icon} color={color} title={t(`${game}.name`)} intro={t(`${game}.intro`)} back={t("back")} />
      <BrainPlay key={game} game={game} level={levelFor(user?.grade)} />
    </div>
  );
}
