"use client";

import { Bot, KeyRound, Unplug } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { ConfirmButton, CopyButton, inputClass, send } from "./class-actions";

/** The class's Telegram bot: how to make and connect it, then its password and invitation. */
export function ClassBot({ classId, bot, invite }: { classId: string; bot: { name: string; pass: string; chats: number; down: boolean } | null; invite: string | null }) {
  const t = useTranslations("teacher");
  const router = useRouter();
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const url = `/api/classes/${classId}/bot`;
  const act = async (method: "POST" | "DELETE", body?: unknown) => {
    const r = await send(url, method, body);
    setError(r.ok ? null : t("error"));
    router.refresh();
  };
  return (
    <section aria-labelledby="bot-title" className="clay space-y-4 p-5 sm:p-7">
      <h2 id="bot-title" className="flex items-center gap-2 text-xl font-extrabold"><Bot className="size-6 text-primary" aria-hidden="true" />{t("botTitle")}</h2>
      <p className="text-muted-foreground">{t("botIntro")}</p>
      {bot ? (
        <>
          {bot.down && <p role="alert" className="rounded-[var(--radius)] bg-red-50 p-3 text-sm font-bold text-destructive">{t("botDown")}</p>}
          <div className="rounded-[var(--radius)] bg-muted p-4">
            <a href={`https://t.me/${bot.name}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center break-all font-bold text-primary hover:underline">@{bot.name}</a>
            <p className="text-sm font-bold">{t("botPass")}</p>
            <p className="font-mono text-2xl font-black tracking-[0.2em]">{bot.pass}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("botChats", { n: bot.chats })}</p>
          </div>
          <div className="flex flex-wrap gap-1">
            {invite && <CopyButton text={invite} label={t("copyInvite")} />}
            <ConfirmButton icon={KeyRound} label={t("botRenew")} confirm={t("botRenewSure")} onConfirm={() => act("POST", { renew: true })} />
            <ConfirmButton icon={Unplug} label={t("botOff")} confirm={t("botOffSure")} onConfirm={() => act("DELETE")} />
          </div>
        </>
      ) : (
        <>
          <ol className="list-decimal space-y-1 pl-5">
            <li>{t("botStep1")}</li>
            <li>{t("botStep2")}</li>
            <li>{t("botStep3")}</li>
          </ol>
          <form
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              const r = await send(url, "POST", { token });
              setBusy(false);
              const err = r.data.error;
              setError(r.ok ? null : err === "token" ? t("errorToken") : err === "used" ? t("errorUsed") : err === "offline" ? t("errorOffline") : t("error"));
              if (!r.ok) return;
              setToken("");
              router.refresh();
            }}
          >
            <div className="flex-1">
              <label htmlFor="bot-token" className="block text-sm font-bold">{t("botToken")}</label>
              <input id="bot-token" type="password" required maxLength={200} autoComplete="off" spellCheck={false} value={token} onChange={(e) => setToken(e.target.value)} className={inputClass} />
            </div>
            <Button type="submit" disabled={busy || !token.trim()}>{t("botConnect")}</Button>
          </form>
        </>
      )}
      {error && <p role="alert" className="text-sm font-bold text-destructive">{error}</p>}
    </section>
  );
}
