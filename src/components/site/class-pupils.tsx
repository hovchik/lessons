"use client";

import { CheckCircle2, Mail, Pencil, Plus, Trash2, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Button, buttonClasses } from "@/components/ui/button";
import { Link, useRouter } from "@/i18n/navigation";
import { ConfirmButton, CopyButton, inputClass, send } from "./class-actions";

type Pupil = { id: string; name: string; email: string; userId: string | null };
type Member = { userId: string; displayName: string; username: string };

/** Adds a child, or changes one: then the teacher can also choose which account of the class is the child's. */
function PupilForm({ classId, pupil, members, onDone }: { classId: string; pupil?: Pupil; members: Member[]; onDone?: () => void }) {
  const t = useTranslations("teacher");
  const router = useRouter();
  const id = useId();
  const [name, setName] = useState(pupil?.name ?? "");
  const [email, setEmail] = useState(pupil?.email ?? "");
  const [userId, setUserId] = useState(pupil?.userId ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const r = pupil ? await send(`/api/classes/${classId}/pupils/${pupil.id}`, "POST", { name, email, userId: userId || null }) : await send(`/api/classes/${classId}/pupils`, "POST", { name, email });
        setBusy(false);
        setError(r.ok ? null : r.data.error === "pupil" ? t("errorPupil") : r.data.error === "limit" ? t("errorListFull") : t("error"));
        if (!r.ok) return;
        if (!pupil) {
          setName("");
          setEmail("");
        }
        onDone?.();
        router.refresh();
      }}
    >
      <div className="flex-1">
        <label htmlFor={`${id}n`} className="block text-sm font-bold">{t("child")}</label>
        <input id={`${id}n`} required maxLength={60} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </div>
      <div className="flex-1">
        <label htmlFor={`${id}e`} className="block text-sm font-bold">{t("email")}</label>
        <input id={`${id}e`} type="email" required maxLength={200} autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
      </div>
      {pupil && (
        <div className="flex-1">
          <label htmlFor={`${id}a`} className="block text-sm font-bold">{t("account")}</label>
          <select id={`${id}a`} value={userId} onChange={(e) => setUserId(e.target.value)} className={inputClass}>
            <option value="">{t("noAccount")}</option>
            {members.map((m) => <option key={m.userId} value={m.userId}>{m.displayName} (@{m.username})</option>)}
          </select>
        </div>
      )}
      <Button type="submit" disabled={busy}>
        {!pupil && <Plus className="size-5" aria-hidden="true" />}
        {t(pupil ? "save" : "add")}
      </Button>
      {onDone && <Button type="button" variant="ghost" onClick={onDone}>{t("cancel")}</Button>}
      {error && <p role="alert" className="text-sm font-bold text-destructive sm:basis-full">{error}</p>}
    </form>
  );
}

/** The teacher's list of children: who has joined, their progress, and an invitation to the class bot for the parent. */
export function ClassPupils({ classId, code, pupils, members, invite }: { classId: string; code: string; pupils: Pupil[]; members: Member[]; invite: { subject: string; body: string } | null }) {
  const t = useTranslations("teacher");
  const router = useRouter();
  const [editing, setEditing] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const unlinked = members.filter((m) => !pupils.some((p) => p.userId === m.userId));
  const small = buttonClasses({ variant: "ghost", size: "sm", className: "px-3 text-primary" });
  const mailto = (email: string) => `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(invite!.subject)}&body=${encodeURIComponent(invite!.body.replace(/\n/g, "\r\n"))}`;
  return (
    <section aria-labelledby="list-title" className="clay space-y-4 p-5 sm:p-7">
      <h2 id="list-title" className="flex items-center gap-2 text-xl font-extrabold"><Users className="size-6 text-primary" aria-hidden="true" />{t("listTitle")}</h2>
      <p className="text-muted-foreground">{pupils.length ? t("listIntro", { code }) : t("listEmpty")}</p>
      {pupils.some((p) => !p.userId) && unlinked.length > 0 && (
        <p className="rounded-[var(--radius)] bg-amber-50 p-4 font-semibold">{t("unlinked", { names: unlinked.map((m) => `${m.displayName} (@${m.username})`).join(", ") })}</p>
      )}
      {pupils.length > 0 && (
        <>
          <ul className="divide-y divide-border/70">
            {pupils.map((p) => (
              <li key={p.id} className="py-3">
                {editing === p.id ? (
                  <PupilForm classId={classId} pupil={p} members={members} onDone={() => setEditing(null)} />
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-x-2 font-bold">
                        {p.name}
                        {p.userId ? (
                          <span className="inline-flex items-center gap-1 text-sm text-success"><CheckCircle2 className="size-4" aria-hidden="true" />{t("joined")}</span>
                        ) : (
                          <span className="text-sm font-semibold text-muted-foreground">{t(unlinked.length ? "noAccount" : "notJoined")}</span>
                        )}
                      </p>
                      <p className="break-all text-sm text-muted-foreground">{p.email}</p>
                    </div>
                    <div className="flex flex-wrap items-center">
                      {p.userId && <Link href={`/classes/${classId}/${p.userId}`} className={small}>{t("progress")}</Link>}
                      {invite && <a href={mailto(p.email)} className={small}><Mail className="size-4" aria-hidden="true" />{t("invite")}</a>}
                      <button type="button" onClick={() => setEditing(p.id)} className={small}><Pencil className="size-4" aria-hidden="true" />{t("edit")}</button>
                      <ConfirmButton icon={Trash2} label={t("delete")} confirm={t("deleteSure")} onConfirm={async () => { const r = await send(`/api/classes/${classId}/pupils/${p.id}`, "DELETE"); setFailed(!r.ok); router.refresh(); }} />
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {failed && <p role="alert" className="text-sm font-bold text-destructive">{t("error")}</p>}
          <CopyButton text={[...new Set(pupils.map((p) => p.email))].join(", ")} label={t("copyEmails")} />
        </>
      )}
      <PupilForm classId={classId} members={members} />
      <p className="text-sm text-muted-foreground">{t("childrenNote")}</p>
    </section>
  );
}
