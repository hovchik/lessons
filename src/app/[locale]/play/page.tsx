import type { Metadata } from "next";
import { ArrowLeftRight, ArrowRight, Atom, Calculator, CalendarDays, Compass, Copy, FlaskConical, Gamepad2, Gem, Globe2, Grid3x3, KeyRound, Languages, Layers, LogIn, Lightbulb, MapPinned, PaintBucket, Presentation, Pyramid, Radio, Search, Swords, UserRound, type LucideIcon } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PuzzleCard } from "@/components/fun/puzzle-card";
import { RequestFlag } from "@/components/site/play-requests";
import { buttonClasses } from "@/components/ui/button";
import { CARDS } from "@/content/cards";
import { MISSIONS } from "@/content/missions";
import { packGameId } from "@/lib/packs";
import { cn } from "@/lib/utils";
import { syncCards, getAlbum } from "@/server/cards";
import { getBests } from "@/server/games";
import { myTurns, playPass } from "@/server/matches";
import { solvedMissions } from "@/server/missions";
import { getPuzzleCard } from "@/server/puzzle";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "play" });
  return { title: t("title") };
}

/** The best sprint over all games whose id starts with `prefix`, or null if none was played. */
function bestSprint(bests: Record<string, number>, prefix: string): number | null {
  const scores = Object.entries(bests)
    .filter(([k]) => k.startsWith(prefix) && k.endsWith(":sprint"))
    .map(([, v]) => v);
  return scores.length ? Math.max(...scores) : null;
}

function Tile({
  href,
  icon: Icon,
  color,
  title,
  text,
  stat,
  flag,
  children,
}: {
  href: string;
  icon: LucideIcon;
  color: string;
  title: string;
  text: string;
  stat?: string | null;
  flag?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <li className={cn("clay clay-press relative isolate flex flex-col overflow-hidden p-5 sm:p-6", color)}>
      <div className="pointer-events-none absolute -right-12 -top-12 -z-10 size-40 rounded-full opacity-50 blur-3xl" style={{ background: "var(--s-soft)" }} aria-hidden="true" />
      {/* Not positioned, so the title link's overlay covers the whole tile. */}
      <div className="flex flex-1 items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-[16px] text-white shadow-clay-sm" style={{ background: "var(--s)" }}>
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-extrabold sm:text-xl">
            {/* The whole tile is the link; extra actions below sit above it. */}
            <Link href={href} className="after:absolute after:inset-0 after:rounded-[inherit] hover:text-[var(--s-text)] focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:outline-none">
              {title}
            </Link>
            {flag}
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{text}</p>
          {stat && <p className="mt-2 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-extrabold">{stat}</p>}
        </div>
        <ArrowRight className="mt-1 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      </div>
      {children && <div className="relative z-10 mt-4 flex flex-wrap gap-2">{children}</div>}
    </li>
  );
}

const BRAIN = [["sudoku", Grid3x3, "subject-blue"], ["code", KeyRound, "subject-violet"], ["nonogram", PaintBucket, "subject-teal"], ["hanoi", Pyramid, "subject-orange"], ["nim", Gem, "subject-stone"], ["target", Calculator, "subject-rose"]] as const;

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`play-${id}`} className="space-y-3">
      <h2 id={`play-${id}`} className="text-xl font-extrabold sm:text-2xl">{title}</h2>
      <ul className="stagger grid gap-4 md:grid-cols-2">{children}</ul>
    </section>
  );
}

export default async function PlayPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [user, t, tg, tc, tl, tr, th, tm, td, tw, ty, ta, tk, tb, tx] = await Promise.all([
    getCurrentUser(),
    getTranslations("play"),
    getTranslations("games"),
    getTranslations("cards"),
    getTranslations("live"),
    getTranslations("recap"),
    getTranslations("howto"),
    getTranslations("missions"),
    getTranslations("duels"),
    getTranslations("whatif"),
    getTranslations("mysteries"),
    getTranslations("armenia"),
    getTranslations("character"),
    getTranslations("brain"),
    getTranslations("matches"),
  ]);
  if (user) await syncCards(user.id);
  const [puzzle, bests, album, solved, pass, turns] = await Promise.all([
    getPuzzleCard(user?.id ?? null),
    user ? getBests(user.id) : Promise.resolve({} as Record<string, number>),
    user ? getAlbum(user.id) : Promise.resolve([]),
    user ? solvedMissions(user.id) : null,
    user ? playPass(user.id) : null,
    user ? myTurns(user.id) : 0,
  ]);
  const calcBest = bestSprint(bests, "calc:");
  const wordsBest = bestSprint(bests, "words:");
  const quizzes = ([["capitals", Globe2, "subject-emerald"], ["elements", Atom, "subject-cyan"], ["opposites", ArrowLeftRight, "subject-sky"], ["opposites-hy", ArrowLeftRight, "subject-orange"], ["opposites-ru", ArrowLeftRight, "subject-violet"]] as const).map(([pack, icon, color]) => ({ pack, icon, color, best: bestSprint(bests, packGameId(pack)) }));

  return (
    <div className="mx-auto max-w-4xl space-y-6 sm:space-y-8">
      <header className="clay relative overflow-hidden p-5 sm:p-8 subject-fuchsia">
        <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-50 blur-3xl" style={{ background: "var(--s-soft)" }} aria-hidden="true" />
        <div className="relative flex items-start gap-4">
          <span className="fx-pop grid size-14 shrink-0 place-items-center rounded-[20px] text-white shadow-clay-sm" style={{ background: "var(--s)" }}>
            <Gamepad2 className="size-7" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-black sm:text-3xl">{t("title")}</h1>
            <p className="mt-1 text-sm text-muted-foreground sm:text-base">{t("intro")}</p>
          </div>
        </div>
      </header>

      <PuzzleCard card={puzzle} />

      <Section id="explore" title={t("sections.explore")}>
          <Tile href="/missions" icon={FlaskConical} color="subject-cyan" title={tm("title")} text={tm("tile")} stat={solved ? tm("count", { n: solved.size, total: MISSIONS.length }) : null} />
          <Tile href="/mysteries" icon={Search} color="subject-violet" title={ty("title")} text={ty("tile")} />
          <Tile href="/whatif" icon={Lightbulb} color="subject-amber" title={tw("title")} text={tw("tile")} />
          <Tile href="/armenia" icon={MapPinned} color="subject-orange" title={ta("title")} text={ta("tile")} />
          <Tile href="/howto" icon={Compass} color="subject-sienna" title={th("title")} text={th("homeText")} />
      </Section>

      <Section id="think" title={t("sections.think")}>
          {BRAIN.map(([id, icon, color]) => <Tile key={id} href={`/play/brain/${id}`} icon={icon} color={color} title={tb(`${id}.name`)} text={tb(`${id}.intro`)} />)}
      </Section>

      <Section id="quick" title={t("sections.quick")}>
          <Tile
            href="/play/calc"
            icon={Calculator}
            color="subject-indigo"
            title={tg("calc.name")}
            text={t("calcText")}
            stat={calcBest !== null ? tg("best", { n: calcBest }) : null}
          />
          <Tile
            href="/play/words"
            icon={Languages}
            color="subject-sky"
            title={tg("words.name")}
            text={tg("words.intro")}
            stat={wordsBest !== null ? tg("best", { n: wordsBest }) : null}
          />
          {quizzes.map((q) => <Tile key={q.pack} href={`/play/quiz/${q.pack}`} icon={q.icon} color={q.color} title={tg(`packs.${q.pack}.name`)} text={tg(`packs.${q.pack}.intro`)} stat={q.best !== null ? tg("best", { n: q.best }) : null} />)}
          <Tile href="/play/pairs" icon={Copy} color="subject-fuchsia" title={tg("pairs.name")} text={tg("pairs.intro")} />
      </Section>

      <Section id="together" title={t("sections.together")}>
          {user && <Tile href="/matches" icon={Gamepad2} color="subject-teal" title={tx("title")} text={tx("tile")} stat={turns ? t("yourTurn", { n: turns }) : pass && !pass.open ? t("unlock", { done: pass.done, need: pass.need }) : null} flag={<RequestFlag kind="match" className="ml-2 inline-grid align-middle" />} />}
          {user && <Tile href="/duels" icon={Swords} color="subject-rose" title={td("title")} text={td("tile")} flag={<RequestFlag kind="duel" className="ml-2 inline-grid align-middle" />} />}
          <Tile href="/live" icon={Radio} color="subject-rose" title={tl("title")} text={t("liveText")}>
            <Link href="/live" className={buttonClasses({ size: "sm" })}>
              <LogIn className="size-4" aria-hidden="true" />
              {tl("join")}
            </Link>
            <Link href="/live/host" className={buttonClasses({ size: "sm", variant: "secondary" })}>
              <Presentation className="size-4" aria-hidden="true" />
              {tl("hostLink")}
            </Link>
          </Tile>
      </Section>

      <Section id="mine" title={t("sections.mine")}>
          <Tile
            href="/cards"
            icon={Layers}
            color="subject-violet"
            title={tc("title")}
            text={t("cardsText")}
            stat={user ? tc("count", { n: album.length, total: CARDS.length }) : null}
          />
          {user && <Tile href="/character" icon={UserRound} color="subject-indigo" title={tk("title")} text={tk("tile")} />}
          {user && <Tile href="/recap" icon={CalendarDays} color="subject-emerald" title={tr("title")} text={t("recapText")} />}
      </Section>

      <p className="text-center text-sm text-muted-foreground">{t("noRanking")}</p>
    </div>
  );
}
