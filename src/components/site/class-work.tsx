import { AlertTriangle, CalendarPlus, CheckCircle2, ClipboardList, Megaphone, RotateCcw, Swords, Trophy as TrophyIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PostsSeen } from "./posts-seen";
import { QuestForm, RemoveWorkButton, SetWorkForm } from "./class-work-actions";
import type { Trophy } from "@/content/trophies";
import { Link } from "@/i18n/navigation";
import { addDays, isoDay } from "@/lib/exam-plan";
import { cn, pick } from "@/lib/utils";
import { pupilPosts } from "@/server/class-posts";
import { ownClasses } from "@/server/classes";
import { classTrophies, classWork, getQuest, pupilWork, teachAgain, type Quest } from "@/server/classwork";
import { myDuels } from "@/server/duels";
import type { AssignmentKind } from "@/server/db/schema";

/** Shows a YYYY-MM-DD day (UTC) as a short date. */
const dayFormat = (locale: string) => {
  const f = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" });
  return (day: string) => f.format(new Date(`${day}T00:00:00Z`));
};
const DUE_IN = 7;

async function QuestBar({ quest, label }: { quest: Omit<Quest, "progress"> & { progress: number | null }; label: string }) {
  const [t, l] = await Promise.all([getTranslations("classwork"), getLocale()]);
  const until = quest.state === "done" ? t("questDone") : quest.state === "over" ? t("questOver") : t("until", { day: dayFormat(l)(quest.endDay) });
  if (quest.progress === null) return <p className="text-sm font-bold">{t("goalOf", { goal: quest.goal })} · {until}</p>;
  const pct = Math.min(100, Math.floor((quest.progress / quest.goal) * 100));
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm font-bold">
        <span className="tabular-nums">{t("progress", { n: quest.progress, goal: quest.goal })}</span>
        <span className="text-muted-foreground">{until}</span>
      </div>
      <div className="mt-1.5 h-4 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={quest.goal} aria-valuenow={quest.progress}>
        <div className={cn("h-full rounded-full transition-[width] duration-700", quest.state === "done" ? "bg-emerald-500" : "bg-amber-500")} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

async function Trophies({ trophies }: { trophies: Trophy[] }) {
  const [t, l] = await Promise.all([getTranslations("classwork"), getLocale()]);
  if (!trophies.length) return null;
  const last = trophies[trophies.length - 1];
  return (
    <div className="rounded-[var(--radius)] bg-amber-50 p-4 text-amber-950">
      <p className="text-sm font-extrabold">{t("trophies", { n: trophies.length })}</p>
      <p className="mt-1 flex flex-wrap gap-1 text-2xl" aria-hidden="true">{trophies.map((x, i) => <span key={i}>{x.emoji}</span>)}</p>
      <p className="mt-1 text-sm"><b>{pick(last.name, l)}.</b> {pick(last.fact, l)}</p>
    </div>
  );
}

/** On a lesson or mission page: lets a teacher set it for a class. Nothing for anyone without a class. */
export async function SetWorkCard({ userId, kind, refId }: { userId: string; kind: AssignmentKind; refId: string }) {
  const classes = await ownClasses(userId);
  if (!classes.length) return null;
  const t = await getTranslations("classwork");
  const today = isoDay(new Date());
  return (
    <section aria-labelledby="set-work" className="clay space-y-3 p-5">
      <h2 id="set-work" className="flex items-center gap-2 text-lg font-extrabold"><CalendarPlus className="size-5 text-primary" aria-hidden="true" />{t("setTitle")}</h2>
      <SetWorkForm classes={classes.map((c) => ({ id: c.id, name: c.name }))} kind={kind} refId={refId} today={today} due={addDays(today, DUE_IN)} />
    </section>
  );
}

const POSTS_AT_HOME = 5;

/** The teacher's messages and tasks, as a pupil sees them. */
async function PupilPosts({ posts, all }: { posts: Awaited<ReturnType<typeof pupilPosts>>; all: boolean }) {
  if (!posts.length) return null;
  const [t, l] = await Promise.all([getTranslations("teacher"), getLocale()]);
  const date = dayFormat(l);
  return (
    <div className="space-y-2">
      {all && <PostsSeen upTo={posts[0].id} />}
      <h3 className="flex items-center gap-2 font-extrabold"><Megaphone className="size-5 text-primary" aria-hidden="true" />{t("pupilTitle")}</h3>
      <ul className="divide-y divide-border/70">
        {posts.slice(0, all ? undefined : POSTS_AT_HOME).map((p) => (
          <li key={p.id} className="py-3">
            <p className="text-sm font-semibold text-muted-foreground">{p.className} · {date(p.createdAt.slice(0, 10))}{p.dueDay && <> · <b className="text-foreground">{t("task")}, {t("until", { day: date(p.dueDay) })}</b></>}</p>
            <p className="whitespace-pre-line break-words">{p.text}</p>
          </li>
        ))}
      </ul>
      {!all && posts.length > POSTS_AT_HOME && <Link href="/classes" className="inline-flex min-h-11 items-center font-bold text-primary hover:underline">{t("allPosts")}</Link>}
    </div>
  );
}

/** The pupil's card: what the teacher wrote and set, and how the class quest is going. */
export async function PupilWorkCard({ userId, allPosts = false }: { userId: string; allPosts?: boolean }) {
  const [{ classes, todo }, duels, posts] = await Promise.all([pupilWork(userId), myDuels(userId), pupilPosts(userId)]);
  const invites = duels.filter((d) => d.state === "play").length;
  const shown = classes.filter((c) => c.quest || c.trophies.length);
  if (!shown.length && !todo.length && !invites && !posts.length) return null;
  const [t, td, l] = await Promise.all([getTranslations("classwork"), getTranslations("duels"), getLocale()]);
  const date = dayFormat(l);
  return (
    <section aria-labelledby="class-work" className="clay space-y-5 p-5 sm:p-7">
      <h2 id="class-work" className="flex items-center gap-2 text-xl font-extrabold"><ClipboardList className="size-6 text-primary" aria-hidden="true" />{t("pupilTitle")}</h2>
      <PupilPosts posts={posts} all={allPosts} />
      {/* No names here: the home page is kept for offline use, also on a shared device. */}
      {invites > 0 && (
        <Link href="/duels" className="flex min-h-12 items-center gap-2 rounded-[var(--radius)] bg-rose-50 px-4 py-2 font-bold text-rose-900 hover:underline">
          <Swords className="size-5 shrink-0" aria-hidden="true" />{td("invites", { n: invites })}
        </Link>
      )}
      {todo.length > 0 && (
        <ul className="divide-y divide-border/70">
          {todo.map((w) => (
            <li key={w.id}>
              <Link href={w.href} className="flex min-h-14 flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 hover:text-primary">
                <span className="min-w-0"><span className="block font-bold">{pick(w.title, l)}</span><span className="block text-sm text-muted-foreground">{w.className} · {t(w.redo ? "redo" : w.kind)}</span></span>
                <span className={cn("shrink-0 rounded-full px-3 py-1 text-sm font-bold", w.late ? "bg-red-50 text-destructive" : "bg-muted")}>{w.late ? t("late") : t("until", { day: date(w.dueDay) })}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {shown.map((c) => (
        <div key={c.id} className="space-y-3">
          <h3 className="flex items-center gap-2 font-extrabold"><TrophyIcon className="size-5 text-amber-600" aria-hidden="true" />{t("questOf", { name: c.name })}</h3>
          {c.quest && (
            <>
              <QuestBar quest={c.quest} label={t("questOf", { name: c.name })} />
              <p className="text-sm text-muted-foreground">{c.mine > 0 ? t("mine", { n: c.mine }) : c.quest.state === "active" ? t("mineNone") : null}</p>
            </>
          )}
          <Trophies trophies={c.trophies} />
        </div>
      ))}
    </section>
  );
}

/** The teacher's tools on the class page: the quest, the set work, and what to teach again. */
export async function TeacherWork({ classId, className, pupils }: { classId: string; className: string; pupils: number }) {
  const [t, l, quest, trophies, work, again] = await Promise.all([getTranslations("classwork"), getLocale(), getQuest(classId), classTrophies(classId), classWork(classId), teachAgain(classId)]);
  const date = dayFormat(l);
  const today = isoDay(new Date());
  return (
    <>
      <section aria-labelledby="quest-title" className="clay space-y-4 p-5 sm:p-7">
        <h2 id="quest-title" className="flex items-center gap-2 text-xl font-extrabold"><TrophyIcon className="size-6 text-amber-600" aria-hidden="true" />{t("questTitle")}</h2>
        <p className="text-muted-foreground">{t("questIntro")}</p>
        {quest && <QuestBar quest={quest} label={t("questTitle")} />}
        {quest?.state !== "active" && (quest?.wonToday ? <p className="text-sm font-semibold">{t("nextTomorrow")}</p> : <QuestForm classId={classId} suggested={Math.max(20, Math.min(5000, pupils * 15))} />)}
        <Trophies trophies={trophies} />
      </section>

      <section aria-labelledby="again-title" className="clay space-y-4 p-5 sm:p-7">
        <h2 id="again-title" className="flex items-center gap-2 text-xl font-extrabold"><RotateCcw className="size-6 text-primary" aria-hidden="true" />{t("againTitle")}</h2>
        <p className="text-muted-foreground">{again.length ? t("againIntro") : t("againNone")}</p>
        {again.length > 0 && (
          <ul className="divide-y divide-border/70">
            {again.map((r) => (
              <li key={r.lessonId} className="space-y-2 py-4">
                <Link href={r.href} className="inline-flex min-h-11 items-center font-bold text-primary hover:underline">{pick(r.title, l)}</Link>
                <p className="flex items-center gap-1.5 text-sm font-semibold"><AlertTriangle className="size-4 shrink-0 text-amber-600" aria-hidden="true" />{t("againLine", { n: r.struggling, tried: r.tried, pct: Math.round(r.right * 100) })}</p>
                <SetWorkForm classes={[{ id: classId, name: className }]} kind="lesson" refId={r.lessonId} today={today} due={addDays(today, DUE_IN)} redo />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="work-title" className="clay space-y-4 p-5 sm:p-7">
        <h2 id="work-title" className="flex items-center gap-2 text-xl font-extrabold"><ClipboardList className="size-6 text-primary" aria-hidden="true" />{t("workTitle")}</h2>
        <p className="text-muted-foreground">{t("workIntro")} <Link href="/missions" className="font-bold text-primary hover:underline">{t("toMissions")}</Link></p>
        {work.length > 0 && (
          <ul className="divide-y divide-border/70">
            {work.map((w) => (
              <li key={w.id} className="py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="min-w-0"><Link href={w.href} className="font-bold text-primary hover:underline">{pick(w.title, l)}</Link><span className="block text-sm text-muted-foreground">{t(w.redo ? "redo" : w.kind)} · {t("until", { day: date(w.dueDay) })}</span></span>
                  <span className="inline-flex items-center gap-1 text-sm font-extrabold tabular-nums"><CheckCircle2 className="size-4 text-success" aria-hidden="true" />{t("doneOf", { n: w.done.length, total: w.done.length + w.left.length })}</span>
                </div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  {w.left.length > 0 ? (
                    <details className="min-w-0 flex-1 text-sm"><summary className="flex min-h-11 cursor-pointer items-center font-bold">{t("notYet", { n: w.left.length })}</summary><p className="pb-2 text-muted-foreground">{w.left.map((p) => p.displayName).join(", ")}</p></details>
                  ) : <span />}
                  <RemoveWorkButton classId={classId} id={w.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
