import type { Metadata } from "next";
import { ChevronRight, Swords } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DeclineButton, DuelForm } from "@/components/fun/duel-form";
import { Link, redirect } from "@/i18n/navigation";
import { cn, pick } from "@/lib/utils";
import { classmates, duelSubjects, myDuels } from "@/server/duels";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "duels" }))("title") };
}

export default async function DuelsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await getCurrentUser();
  if (!user) redirect({ href: "/login?next=/duels", locale });
  const u = user!;
  const [t, classes, subjects, duels] = await Promise.all([getTranslations("duels"), classmates(u.id), duelSubjects(u.grade), myDuels(u.id)]);
  const open = classes.filter((c) => c.mates.length);
  return (
    <div className="mx-auto max-w-3xl space-y-6 subject-rose">
      <header className="clay p-5 sm:p-8">
        <span className="grid size-14 place-items-center rounded-[18px] text-white shadow-clay-sm" style={{ background: "var(--s)" }}><Swords className="size-7" aria-hidden="true" /></span>
        <h1 className="mt-4 text-2xl font-black sm:text-4xl">{t("title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("intro")}</p>
      </header>
      <section aria-labelledby="new-duel" className="clay space-y-4 p-5 sm:p-7">
        <h2 id="new-duel" className="text-xl font-extrabold">{t("new")}</h2>
        {open.length > 0 && <p className="text-sm text-muted-foreground">{t("names")}</p>}
        {open.length ? <DuelForm classes={open} subjects={subjects.map((s) => ({ id: s.id, name: pick(s.name, locale) }))} /> : <p className="text-muted-foreground">{classes.length ? t("noMates") : t("noClass")}</p>}
      </section>
      {duels.length > 0 && (
        <section aria-labelledby="my-duels" className="space-y-3">
          <h2 id="my-duels" className="text-xl font-extrabold">{t("mineTitle")}</h2>
          <ul className="space-y-3">
            {duels.map((d) => (
              <li key={d.id}>
                <Link href={`/duels/${d.id}`} className="clay-sm clay-press flex min-h-16 items-center justify-between gap-3 p-4">
                  <span className="min-w-0">
                    <span className="block font-extrabold">{t("against", { name: d.other })}</span>
                    <span className="block text-sm text-muted-foreground">{pick(d.subject, locale)}{d.result ? ` · ${d.result.mine} : ${d.result.theirs}` : ""}</span>
                  </span>
                  <span className={cn("flex shrink-0 items-center gap-1 text-sm font-bold", d.invite ? "rounded-full bg-destructive px-3 py-1 text-white" : d.state === "play" ? "text-primary" : "text-muted-foreground")}>
                    {d.result ? t(d.result.mine > d.result.theirs ? "won" : d.result.mine < d.result.theirs ? "lost" : "draw") : t(d.invite ? "invited" : d.state === "play" ? "yourTurn" : "theirTurn")}
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </span>
                </Link>
                {d.state === "play" && !d.iStarted && <DeclineButton id={d.id} />}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
