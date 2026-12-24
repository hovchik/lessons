"use client";

import { Megaphone, Send, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { ConfirmButton, inputClass, send } from "./class-actions";

type Shown = { id: number; kind: "message" | "task"; text: string; date: string; due: string | null };

/** The teacher writes to the whole class: a message, or a task with a day. */
export function ClassPosts({ classId, posts, today, due }: { classId: string; posts: Shown[]; today: string; due: string }) {
  const t = useTranslations("teacher");
  const router = useRouter();
  const [kind, setKind] = useState<Shown["kind"]>("message");
  const [text, setText] = useState("");
  const [day, setDay] = useState(due);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  return (
    <section aria-labelledby="posts-title" className="clay space-y-4 p-5 sm:p-7">
      <h2 id="posts-title" className="flex items-center gap-2 text-xl font-extrabold"><Megaphone className="size-6 text-primary" aria-hidden="true" />{t("postTitle")}</h2>
      <p className="text-muted-foreground">{t("postIntro")}</p>
      <form
        className="space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const r = await send(`/api/classes/${classId}/posts`, "POST", { kind, text, dueDay: kind === "task" ? day : null });
          setBusy(false);
          setMsg(r.ok ? { ok: true, text: t("sent") } : { ok: false, text: r.data.error === "text" ? t("errorText") : r.data.error === "due" ? t("errorDue") : t("error") });
          if (!r.ok) return;
          setText("");
          router.refresh();
        }}
      >
        <div className="flex flex-wrap gap-x-5">
          {(["message", "task"] as const).map((k) => (
            <label key={k} className="inline-flex min-h-11 items-center gap-2 font-bold">
              <input type="radio" name="post-kind" checked={kind === k} onChange={() => setKind(k)} className="size-5 accent-primary" />
              {t(k)}
            </label>
          ))}
        </div>
        <div>
          <label htmlFor="post-text" className="block text-sm font-bold">{t("text")}</label>
          <textarea id="post-text" required maxLength={2000} rows={4} value={text} onChange={(e) => setText(e.target.value)} className={`${inputClass} h-auto py-2`} />
        </div>
        {kind === "task" && (
          <div>
            <label htmlFor="post-due" className="block text-sm font-bold">{t("due")}</label>
            <input id="post-due" type="date" required min={today} value={day} onChange={(e) => setDay(e.target.value)} className={`${inputClass} sm:w-auto`} />
          </div>
        )}
        <Button type="submit" disabled={busy || !text.trim()}><Send className="size-5" aria-hidden="true" />{t("send")}</Button>
        {msg && <p role={msg.ok ? "status" : "alert"} className={`text-sm font-bold ${msg.ok ? "text-success" : "text-destructive"}`}>{msg.text}</p>}
      </form>
      {posts.length > 0 && (
        <>
          <ul className="divide-y divide-border/70 border-t border-border/70">
            {posts.map((p) => (
              <li key={p.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-muted-foreground">{p.date} · {t(p.kind)}{p.due && ` · ${t("until", { day: p.due })}`}</p>
                  <p className="whitespace-pre-line break-words">{p.text}</p>
                </div>
                <ConfirmButton icon={Trash2} label={t("takeBack")} confirm={t("takeBackSure")} onConfirm={async () => { const r = await send(`/api/classes/${classId}/posts/${p.id}`, "DELETE"); setMsg(r.ok ? null : { ok: false, text: t("error") }); router.refresh(); }} />
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">{t("takeBackNote")}</p>
        </>
      )}
    </section>
  );
}
