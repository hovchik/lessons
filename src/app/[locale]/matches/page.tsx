import type { Metadata } from "next";
import { ChevronRight, Gamepad2 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LearnFirst } from "@/components/fun/matches/learn-first";
import { MatchForm } from "@/components/fun/matches/match-form";
import { Link, redirect } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { classmates } from "@/server/duels";
import { myMatches, playPass } from "@/server/matches";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "matches" }))("title") };
}

export default async function MatchesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await getCurrentUser();
  if (!user) redirect({ href: "/login?next=/matches", locale });
  const u = user!;
  const [t, classes, matches, pass] = await Promise.all([getTranslations("matches"), classmates(u.id), myMatches(u.id), playPass(u.id)]);
  const open = classes.filter((c) => c.mates.length);
  return (
    <div className="mx-auto max-w-3xl space-y-6 subject-teal">
      <header className="clay p-5 sm:p-8">
        <span className="grid size-14 place-items-center rounded-[18px] text-white shadow-clay-sm" style={{ background: "var(--s)" }}><Gamepad2 className="size-7" aria-hidden="true" /></span>
        <h1 className="mt-4 text-2xl font-black sm:text-4xl">{t("title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("intro")}</p>
      </header>
      {matches.length > 0 && (
        <section aria-labelledby="my-matches" className="space-y-3">
          <h2 id="my-matches" className="text-xl font-extrabold">{t("mineTitle")}</h2>
          <ul className="space-y-3">
            {matches.map((m) => (
              <li key={m.id}>
                <Link href={`/matches/${m.id}`} className="clay-sm clay-press flex min-h-16 items-center justify-between gap-3 p-4">
                  <span className="min-w-0 font-extrabold">{t("against", { game: t(`games.${m.game}`), name: m.other })}</span>
                  <span className={cn("flex shrink-0 items-center gap-1 text-sm font-bold", m.invite ? "rounded-full bg-destructive px-3 py-1 text-white" : m.myTurn ? "text-primary" : "text-muted-foreground")}>
                    {t(m.result ?? (m.invite ? "invited" : m.myTurn ? "yourTurn" : "theirTurn"))}
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {open.length > 0 && !pass.open && <LearnFirst pass={pass} />}
      <section aria-labelledby="new-match" className="clay space-y-4 p-5 sm:p-7">
        <h2 id="new-match" className="text-xl font-extrabold">{t("new")}</h2>
        {open.length > 0 && <p className="text-sm text-muted-foreground">{t("names")}</p>}
        {open.length ? <MatchForm classes={open} open={pass.open} /> : <p className="text-muted-foreground">{classes.length ? t("noMates") : t("noClass")}</p>}
      </section>
    </div>
  );
}
