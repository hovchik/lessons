"use client";

import { Plus, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { inputClass } from "./class-actions";

export type PupilRow = { key: number; name: string; email: string };

/** The children of a new class: a name and a parent's email per row. `errorRow` counts from 1. */
export function PupilRows({ rows, onChange, errorRow }: { rows: PupilRow[]; onChange: (rows: PupilRow[]) => void; errorRow: number | null }) {
  const t = useTranslations("teacher");
  const bad = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (errorRow) bad.current?.focus();
  }, [errorRow]);
  const set = (key: number, change: Partial<PupilRow>) => onChange(rows.map((r) => (r.key === key ? { ...r, ...change } : r)));
  return (
    <div className="space-y-3">
      {rows.map((r, i) => (
        <fieldset key={r.key} className={`rounded-[var(--radius)] border p-3 ${errorRow === i + 1 ? "border-destructive" : "border-border/70"}`}>
          <legend className="px-1 text-sm font-extrabold">{t("rowOf", { n: i + 1 })}</legend>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="flex-1 text-sm font-bold">
              {t("child")}
              <input ref={errorRow === i + 1 ? bad : undefined} aria-invalid={errorRow === i + 1 || undefined} required maxLength={60} autoComplete="off" value={r.name} onChange={(e) => set(r.key, { name: e.target.value })} className={inputClass} />
            </label>
            <label className="flex-1 text-sm font-bold">
              {t("email")}
              <input type="email" aria-invalid={errorRow === i + 1 || undefined} required maxLength={200} autoComplete="off" value={r.email} onChange={(e) => set(r.key, { email: e.target.value })} className={inputClass} />
            </label>
            {rows.length > 1 && (
              <button type="button" aria-label={t("removeRow", { n: i + 1 })} onClick={() => onChange(rows.filter((x) => x.key !== r.key))} className="grid size-12 shrink-0 place-items-center self-end rounded-xl text-muted-foreground hover:bg-muted">
                <X className="size-5" aria-hidden="true" />
              </button>
            )}
          </div>
        </fieldset>
      ))}
      {rows.length < 200 && (
        <Button type="button" variant="secondary" onClick={() => onChange([...rows, { key: Math.max(...rows.map((r) => r.key)) + 1, name: "", email: "" }])}>
          <Plus className="size-5" aria-hidden="true" />
          {t("addRow")}
        </Button>
      )}
    </div>
  );
}
