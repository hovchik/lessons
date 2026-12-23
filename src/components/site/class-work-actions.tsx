"use client";

import { CalendarPlus, Trophy, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import type { AssignmentKind } from "@/server/db/schema";
import { ConfirmButton, inputClass, send } from "./class-actions";

type Msg = { ok: boolean; text: string } | null;
const Message = ({ msg }: { msg: Msg }) => (msg ? <p role={msg.ok ? "status" : "alert"} className={`text-sm font-bold sm:basis-full ${msg.ok ? "text-success" : "text-destructive"}`}>{msg.text}</p> : null);

/** Sets one lesson or mission for one of the teacher's classes, with the day it is due. */
export function SetWorkForm({ classes, kind, refId, today, due, redo }: { classes: Array<{ id: string; name: string }>; kind: AssignmentKind; refId: string; today: string; due: string; redo?: boolean }) {
  const t = useTranslations("classwork");
  const router = useRouter();
  const id = useId();
  const [classId, setClassId] = useState(classes[0].id);
  const [day, setDay] = useState(due);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const r = await send(`/api/classes/${classId}/assignments`, "POST", { kind, refId, dueDay: day, redo });
        setBusy(false);
        const err = r.data.error;
        setMsg(r.ok ? { ok: true, text: t("set") } : { ok: false, text: err === "due" ? t("errorDue") : err === "limit" ? t("errorLimit") : t("error") });
        if (r.ok) router.refresh();
      }}
    >
      {classes.length > 1 && (
        <div className="flex-1">
          <label htmlFor={`${id}c`} className="block text-sm font-bold">{t("class")}</label>
          <select id={`${id}c`} value={classId} onChange={(e) => setClassId(e.target.value)} className={inputClass}>
            {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      )}
      <div>
        <label htmlFor={`${id}d`} className="block text-sm font-bold">{t("dueLabel")}</label>
        <input id={`${id}d`} type="date" required min={today} value={day} onChange={(e) => setDay(e.target.value)} className={inputClass} />
      </div>
      <Button type="submit" disabled={busy || !day}><CalendarPlus className="size-5" aria-hidden="true" />{t("setButton")}</Button>
      <Message msg={msg} />
    </form>
  );
}

export function RemoveWorkButton({ classId, id }: { classId: string; id: string }) {
  const t = useTranslations("classwork");
  const router = useRouter();
  return <ConfirmButton icon={X} label={t("remove")} confirm={t("removeSure")} onConfirm={async () => { await send(`/api/classes/${classId}/assignments/${id}`, "DELETE"); router.refresh(); }} />;
}

export function QuestForm({ classId, suggested }: { classId: string; suggested: number }) {
  const t = useTranslations("classwork");
  const router = useRouter();
  const [goal, setGoal] = useState(String(suggested));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const r = await send(`/api/classes/${classId}/quest`, "POST", { goal: Number(goal) });
        setBusy(false);
        setMsg(r.ok ? null : { ok: false, text: r.data.error === "goal" ? t("errorGoal") : r.data.error === "active" ? t("errorActive") : t("error") });
        if (r.ok) router.refresh();
      }}
    >
      <div>
        <label htmlFor="quest-goal" className="block text-sm font-bold">{t("goalLabel")}</label>
        <input id="quest-goal" type="number" inputMode="numeric" required min={10} max={5000} value={goal} onChange={(e) => setGoal(e.target.value)} className={inputClass} />
      </div>
      <Button type="submit" disabled={busy}><Trophy className="size-5" aria-hidden="true" />{t("startQuest")}</Button>
      <Message msg={msg} />
    </form>
  );
}
