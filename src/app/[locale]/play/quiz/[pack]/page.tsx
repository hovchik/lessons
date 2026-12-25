import type { Metadata } from "next";
import { ArrowLeftRight, Atom, Globe2 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { GameHeader } from "@/components/fun/game-header";
import { PackGame } from "@/components/fun/pack-game";
import { isPackId, packGameId } from "@/lib/packs";
import { getBests } from "@/server/games";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string; pack: string }> };
const LOOK = { capitals: [Globe2, "subject-emerald"], elements: [Atom, "subject-cyan"], opposites: [ArrowLeftRight, "subject-sky"], "opposites-hy": [ArrowLeftRight, "subject-orange"], "opposites-ru": [ArrowLeftRight, "subject-violet"] } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, pack } = await params;
  if (!isPackId(pack)) return {};
  return { title: (await getTranslations({ locale, namespace: "games" }))(`packs.${pack}.name`) };
}

export default async function QuizPage({ params }: Props) {
  const { locale, pack } = await params;
  setRequestLocale(locale);
  if (!isPackId(pack)) notFound();
  const [user, t] = await Promise.all([getCurrentUser(), getTranslations("games")]);
  const bests = user ? await getBests(user.id) : {};
  const [icon, color] = LOOK[pack];
  return (
    <div className="mx-auto max-w-3xl space-y-5 sm:space-y-6">
      <GameHeader icon={icon} color={color} title={t(`packs.${pack}.name`)} intro={t(`packs.${pack}.intro`)} back={t("back")} />
      <PackGame key={pack} pack={pack} bests={{ sprint: bests[`${packGameId(pack)}:sprint`], calm: bests[`${packGameId(pack)}:calm`] }} signedIn={!!user} />
    </div>
  );
}
