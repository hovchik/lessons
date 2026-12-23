import { getLocale, getTranslations } from "next-intl/server";
import { careersFor } from "@/content/careers";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/utils";
import { getCourses } from "@/server/queries";

/** "Where this can lead": jobs that grow from this subject, with links to the other subjects they need in the same grade. */
export async function Careers({ subject, grade }: { subject: string; grade: number }) {
  const careers = careersFor(subject);
  if (!careers.length) return null;
  const [t, l, courses] = await Promise.all([getTranslations("careers"), getLocale(), getCourses({ grade })]);
  const names = new Map(courses.map((c) => [c.subject.id, pick(c.subject.name, l)]));
  return (
    <section aria-labelledby="careers-title" className="space-y-4">
      <div>
        <h2 id="careers-title" className="text-xl font-extrabold sm:text-2xl">{t("title")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t("intro")}</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {careers.map((c) => {
          const others = c.subjects.filter((s) => s !== subject && names.has(s));
          return (
            <li key={c.id} className="clay-sm flex flex-col p-4">
              <h3 className="flex items-center gap-2 font-extrabold"><span className="text-2xl" aria-hidden="true">{c.emoji}</span>{pick(c.name, l)}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{pick(c.text, l)}</p>
              {others.length > 0 && (
                <p className="mt-2 flex flex-wrap items-center gap-x-3 text-sm">
                  <span className="text-muted-foreground">{t("also")}</span>
                  {others.map((s) => <Link key={s} href={`/${s}/${grade}`} className="inline-flex min-h-11 items-center font-bold text-primary hover:underline">{names.get(s)}</Link>)}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
