"use client";

import { LogIn, UserRoundPlus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { notifyChanged } from "@/lib/live";
import { Button } from "@/components/ui/button";
import { cn, GRADES } from "@/lib/utils";
import { PupilRows, type PupilRow } from "./pupil-rows";

const ERROR_KEYS = ["wrong_credentials", "taken", "bad_username", "password_short", "password_common", "name_required", "disabled", "not_configured", "too_many", "generic"] as const;
const USERNAME_RE = /^[a-z0-9_.-]{3,24}$/;
const MIN_PASSWORD = 6;
type ErrorKey = (typeof ERROR_KEYS)[number];

const inputClass = "mt-1 h-12 w-full rounded-[12px] border border-border bg-card px-3 text-base focus-visible:outline-primary";

/** Login and sign-up form, for teachers with their first class. Posts JSON to /api/auth/* and then goes to `next`, or to the classes (teachers) or progress page. */
export function AuthForm({ mode, configured }: { mode: "login" | "signup" | "teacher"; configured: boolean }) {
  const t = useTranslations("auth");
  const tt = useTranslations("teacher");
  const tc = useTranslations("classes");
  const locale = useLocale();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [grade, setGrade] = useState<string>("");
  const [error, setError] = useState<ErrorKey | "class_name" | null>(null);
  const [errorRow, setErrorRow] = useState<number | null>(null);
  const [className, setClassName] = useState("");
  const [pupils, setPupils] = useState<PupilRow[]>([{ key: 1, name: "", email: "" }]);
  const [busy, setBusy] = useState(false);
  const isTeacher = mode === "teacher";
  const isSignup = mode !== "login";
  const Icon = isSignup ? UserRoundPlus : LogIn;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setErrorRow(null);
    if (isSignup) {
      // Check here first so the pupil sees exactly what to fix.
      if (!displayName.trim()) return setError("name_required");
      if (!USERNAME_RE.test(username.trim().toLowerCase())) return setError("bad_username");
      if (password.length < MIN_PASSWORD) return setError("password_short");
      if (isTeacher) {
        if (!className.trim()) return setError("class_name");
        const bad = pupils.findIndex((p) => !p.name.trim() || !p.email.includes("@"));
        if (bad >= 0) return setErrorRow(bad + 1);
      }
    }
    setBusy(true);
    try {
      const body = isSignup
        ? {
            username,
            password,
            displayName,
            locale,
            ...(isTeacher ? { teacher: { className, grade: grade ? Number(grade) : null, pupils: pupils.map(({ name, email }) => ({ name, email })) } } : { grade: grade ? Number(grade) : null }),
          }
        : { username, password };
      const res = await fetch(`/api/auth/${isSignup ? "signup" : "login"}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      if (res.ok) {
        const { user } = (await res.json()) as { user: { role: string } };
        // Only follow same-site relative paths (browsers read "/\evil.com" like "//evil.com").
        const target = next && next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : user.role === "teacher" ? "/classes" : "/progress";
        router.push(target);
        notifyChanged();
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string; row?: number };
      if (data.error === "pupil" && data.row) return setErrorRow(data.row);
      if (data.error === "class_name") return setError("class_name");
      const key = data.error && (ERROR_KEYS as readonly string[]).includes(data.error) ? (data.error as ErrorKey) : "generic";
      setError(key);
    } catch {
      setError("generic");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={cn("clay mx-auto w-full space-y-5 p-6 sm:p-8", isTeacher ? "max-w-2xl" : "max-w-md")} onSubmit={submit} noValidate>
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-primary text-primary-foreground shadow-clay-sm">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-2xl font-black">{isTeacher ? tt("signupTitle") : t(isSignup ? "signupTitle" : "loginTitle")}</h1>
          <p className="text-sm text-muted-foreground">{isTeacher ? tt("signupText") : t(isSignup ? "signupText" : "loginText")}</p>
        </div>
      </div>

      {!configured && <p className="rounded-[var(--radius)] bg-amber-50 p-3 text-sm font-semibold text-amber-900">{t("errors.not_configured")}</p>}

      {isSignup && (
        <div>
          <label htmlFor="displayName" className="block text-sm font-bold">{t("displayName")}</label>
          <input id="displayName" required maxLength={60} autoComplete="name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className={inputClass} />
        </div>
      )}
      <div>
        <label htmlFor="username" className="block text-sm font-bold">{t("username")}</label>
        <input
          id="username"
          required
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={inputClass}
          aria-describedby={isSignup ? "username-hint" : undefined}
        />
        {isSignup && <p id="username-hint" className="mt-1 text-xs text-muted-foreground">{t("usernameHint")}</p>}
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-bold">{t("password")}</label>
        <input
          id="password"
          type="password"
          required
          minLength={isSignup ? MIN_PASSWORD : 1}
          autoComplete={isSignup ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClass}
          aria-describedby={isSignup ? "password-hint" : undefined}
        />
        {isSignup && <p id="password-hint" className="mt-1 text-xs text-muted-foreground">{t("passwordHint")}</p>}
      </div>
      {isTeacher && (
        <>
          <h2 className="border-t border-border/70 pt-5 text-lg font-extrabold">{tt("classTitle")}</h2>
          <div>
            <label htmlFor="className" className="block text-sm font-bold">{tc("nameLabel")}</label>
            <input id="className" required maxLength={60} autoComplete="off" value={className} onChange={(e) => setClassName(e.target.value)} placeholder={tc("namePlaceholder")} className={inputClass} />
          </div>
        </>
      )}
      {isSignup && (
        <div>
          <label htmlFor="grade" className="block text-sm font-bold">{isTeacher ? tt("grade") : t("grade")}</label>
          <select id="grade" value={grade} onChange={(e) => setGrade(e.target.value)} className={inputClass}>
            <option value="">{isTeacher ? tt("gradeNone") : t("gradeOptional")}</option>
            {GRADES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
      )}

      {isTeacher && (
        <section aria-labelledby="children-title" className="space-y-3">
          <h2 id="children-title" className="text-lg font-extrabold">{tt("childrenTitle")}</h2>
          <p className="text-sm text-muted-foreground">{tt("childrenNote")}</p>
          <PupilRows rows={pupils} onChange={(rows) => { setPupils(rows); setErrorRow(null); }} errorRow={errorRow} />
        </section>
      )}

      {error && <p role="alert" className="text-sm font-semibold text-destructive">{error === "class_name" ? tt("errorClassName") : t(`errors.${error}`)}</p>}
      {errorRow && <p role="alert" className="text-sm font-semibold text-destructive">{tt("errorRow", { row: errorRow })}</p>}

      <Button type="submit" className="w-full" size="lg" disabled={busy || !configured}>
        {busy ? t("busy") : isTeacher ? tt("submit") : t(isSignup ? "submitSignup" : "submitLogin")}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {t(isSignup ? "haveAccount" : "noAccount")}{" "}
        <Link href={`${isSignup ? "/login" : "/signup"}${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-bold text-primary hover:underline">
          {t(isSignup ? "submitLogin" : "submitSignup")}
        </Link>
      </p>
      {isSignup && (
        <p className="text-center text-sm">
          <Link href={isTeacher ? "/signup" : "/signup/teacher"} className="inline-flex min-h-11 items-center font-bold text-primary hover:underline">{tt(isTeacher ? "pupilLink" : "signupLink")}</Link>
        </p>
      )}
    </form>
  );
}
