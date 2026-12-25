"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useLiveUser } from "./live-user";

/** Red flag with how many classmates' challenges wait for an answer; nothing while there are none. */
export function RequestFlag({ kind, className }: { kind?: "match" | "duel"; className?: string }) {
  const t = useTranslations("nav");
  const n = useLiveUser()?.posts?.requests.filter((r) => !kind || r.kind === kind).length ?? 0;
  if (!n) return null;
  return (
    <span key={n} className={cn("fx-pop grid min-w-5 place-items-center rounded-full bg-destructive px-1 text-[11px] font-black leading-5 text-white tabular-nums", className)}>
      <span aria-hidden="true">{n}</span>
      <span className="sr-only">{t("requests", { n })}</span>
    </span>
  );
}

/** Header link to the games, flagged with the challenges that wait. */
export function PlayNavLink() {
  const t = useTranslations("nav");
  return (
    <Link href="/play" className="inline-flex h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-bold hover:bg-muted">
      {t("play")}
      <RequestFlag />
    </Link>
  );
}
