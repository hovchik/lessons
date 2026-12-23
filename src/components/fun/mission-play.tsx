"use client";

import { Lightbulb, PartyPopper } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { SimBlock } from "@/components/sim/sim-block";
import { SimReport } from "@/components/sim/kit";
import { NotSaved } from "@/components/site/not-saved";
import { Button, buttonClasses } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { missionById, type SimValues } from "@/content/missions";
import { Link } from "@/i18n/navigation";
import type { ArtLang } from "@/lib/art/spec";
import { notifyChanged } from "@/lib/live";
import { postOrQueue } from "@/lib/outbox";
import { pick } from "@/lib/utils";

/** The simulation with a goal: it watches the values the simulation reports and saves the first success. */
export function MissionPlay({ id, signedIn, next }: { id: string; signedIn: boolean; next: string | null }) {
  const t = useTranslations("missions");
  const locale = useLocale();
  const mission = missionById(id)!;
  const [won, setWon] = useState(false);
  const [failed, setFailed] = useState(false);
  const [hint, setHint] = useState(false);
  const watch = useCallback((v: SimValues) => { if (missionById(id)!.solved(v)) setWon(true); }, [id]);
  const save = useCallback(async () => {
    setFailed(false);
    const res = await postOrQueue("/api/missions/done", { missionId: id });
    if (res === "queued") return;
    if (res.ok) notifyChanged();
    else setFailed(true);
  }, [id]);
  useEffect(() => { if (won && signedIn) void save(); }, [won, signedIn, save]);

  return (
    <div className="space-y-4">
      <SimReport value={watch}>
        <SimBlock source={mission.sim} lang={locale as ArtLang} />
      </SimReport>
      {/* Below the experiment: next to the sliders, so it is in sight on a phone. */}
      <div role="status">
        {won && (
          <div className="fx-in relative rounded-[var(--radius)] border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 sm:p-5">
            <Confetti />
            <p className="flex items-center gap-2 text-lg font-black"><PartyPopper className="size-6 shrink-0" aria-hidden="true" />{t("won")}</p>
            <p className="mt-1">{pick(mission.why, locale)}</p>
            {!signedIn && <p className="mt-2 text-sm font-semibold">{t("signIn")}</p>}
            {failed && <NotSaved text={t("notSaved")} retry={t("saveAgain")} onRetry={save} />}
            {next && <Link href={`/missions/${next}`} className={buttonClasses({ size: "sm", className: "mt-3" })}>{t("next")}</Link>}
          </div>
        )}
      </div>
      {won ? null : hint ? (
        <p className="fx-in flex items-start gap-2 rounded-[var(--radius)] bg-amber-50 p-4 font-semibold text-amber-900">
          <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden="true" />{pick(mission.hint, locale)}
        </p>
      ) : (
        <Button variant="secondary" onClick={() => setHint(true)}><Lightbulb className="size-5" aria-hidden="true" />{t("showHint")}</Button>
      )}
    </div>
  );
}
