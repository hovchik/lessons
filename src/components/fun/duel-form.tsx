"use client";

import { Swords, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ConfirmButton, inputClass, send } from "@/components/site/class-actions";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";

type Named = { id: string; name: string };
const ERRORS = ["off", "mate", "open", "limit", "questions"];

export function DeclineButton({ id }: { id: string }) {
  const t = useTranslations("duels");
  const router = useRouter();
  return <ConfirmButton icon={X} label={t("decline")} confirm={t("declineSure")} onConfirm={async () => { await send(`/api/duels/${id}`, "DELETE"); router.refresh(); }} />;
}

/** Challenges a classmate; the pupil then plays their own five questions first. */
export function DuelForm({ classes, subjects }: { classes: (Named & { mates: Named[] })[]; subjects: Named[] }) {
  const t = useTranslations("duels");
  const router = useRouter();
  const [who, setWho] = useState("");
  const [subject, setSubject] = useState(subjects[0]?.id ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        const [classId, toId] = who.split(" ");
        const r = await send("/api/duels", "POST", { classId, toId, subjectId: subject });
        if (r.ok) return router.push(`/duels/${r.data.id as string}`);
        setBusy(false);
        setError(ERRORS.includes(r.data.error as string) ? t(`error.${r.data.error as "off"}`) : t("error.other"));
      }}
    >
      <div className="flex-1">
        <label htmlFor="duel-who" className="block text-sm font-bold">{t("who")}</label>
        <select id="duel-who" required value={who} onChange={(e) => setWho(e.target.value)} className={inputClass}>
          <option value="" disabled>{t("choose")}</option>
          {classes.map((c) => (
            <optgroup key={c.id} label={c.name}>
              {c.mates.map((m) => <option key={m.id} value={`${c.id} ${m.id}`}>{m.name}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      <div className="flex-1">
        <label htmlFor="duel-subject" className="block text-sm font-bold">{t("subject")}</label>
        <select id="duel-subject" required value={subject} onChange={(e) => setSubject(e.target.value)} className={inputClass}>
          {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      <Button type="submit" disabled={busy || !who || !subject}><Swords className="size-5" aria-hidden="true" />{t("challenge")}</Button>
      {error && <p role="alert" className="text-sm font-bold text-destructive sm:basis-full">{error}</p>}
    </form>
  );
}
