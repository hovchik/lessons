import { ArrowRight, Signpost } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { SubjectIcon } from "@/components/ui/subject-icon";
import { Link } from "@/i18n/navigation";
import { cn, pick } from "@/lib/utils";
import type { I18nText } from "@/server/db/schema";
import { nextSteps } from "@/server/next-steps";

type Props = { user: { id: string; grade: number | null }; subjects: { id: string; name: I18nText; color: string; icon: string }[] };

/** One to three things worth doing now, each with its reason. */
export async function NextStepsCard({ user, subjects }: Props) {
  const steps = await nextSteps(user);
  if (!steps.length) return null;
  const [t, l] = await Promise.all([getTranslations(), getLocale()]);
  return (
    <section aria-labelledby="next-title" className="clay p-5 sm:p-7">
      <h2 id="next-title" className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl">
        <Signpost className="size-6 shrink-0 text-primary" aria-hidden="true" />
        {t("next.title")}
      </h2>
      <ol className="mt-3 divide-y divide-border/70">
        {steps.map((s) => {
          const subject = subjects.find((x) => x.id === s.subjectId);
          return (
            <li key={s.href} className={cn(subject && `subject-${subject.color}`)}>
              <Link href={s.href} className="flex min-h-14 items-center gap-3 py-3 hover:text-primary">
                {subject && (
                  <span className="grid size-11 shrink-0 place-items-center rounded-[14px] text-white shadow-clay-sm" style={{ background: "var(--s)" }}>
                    <SubjectIcon name={subject.icon} className="size-6" />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-muted-foreground">{subject && `${pick(subject.name, l)} · `}{t("grade.title", { grade: s.grade })}</span>
                  <span className="block font-extrabold">{pick(s.title, l)}</span>
                  <span className="block text-sm text-muted-foreground">{t(`next.${s.reason}`, { percent: s.percent ?? 0, lesson: pick(s.lesson, l), grade: s.grade })}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
