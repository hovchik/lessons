import { BookOpen, RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { PlayPass } from "@/server/matches";

/** Shown until today's questions are answered: how many are left and where to answer them. */
export function LearnFirst({ pass }: { pass: PlayPass }) {
  const t = useTranslations("matches.pass");
  const progress = t("progress", { done: pass.done, need: pass.need });
  return (
    <section aria-labelledby="learn-first" className="clay space-y-3 p-5 sm:p-7">
      <h2 id="learn-first" className="text-xl font-extrabold">{t("title")}</h2>
      <p>{t("text", { n: pass.need - pass.done })}</p>
      <div className="flex items-center gap-3">
        <div role="progressbar" aria-label={progress} aria-valuenow={pass.done} aria-valuemin={0} aria-valuemax={pass.need} className="h-3 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${(pass.done / pass.need) * 100}%` }} />
        </div>
        <span aria-hidden="true" className="text-sm font-bold">{progress}</span>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/review" className={buttonClasses({})}><RefreshCw className="size-5" aria-hidden="true" />{t("review")}</Link>
        <Link href="/subjects" className={buttonClasses({ variant: "secondary" })}><BookOpen className="size-5" aria-hidden="true" />{t("lessons")}</Link>
      </div>
    </section>
  );
}
