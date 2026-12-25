"use client";

import { useEffect, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import "./globals.css";

// Here, not in messages/: the texts there come with the layout, which this page replaces.
const TEXT = {
  en: { title: "The page did not open", text: "Check the internet connection and try again.", again: "Try again" },
  hy: { title: "Էջը չբացվեց", text: "Ստուգեք ինտերնետ կապը և նորից փորձեք։", again: "Նորից փորձել" },
  ru: { title: "Страница не открылась", text: "Проверьте интернет и попробуйте ещё раз.", again: "Попробовать ещё раз" },
};
const KEY = "lessons:reloaded-at";

/** True once in 30 seconds, so a file that is really missing does not reload the page for ever. */
function mayReload() {
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY)) < 30_000) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
    return true;
  } catch {
    return false;
  }
}

/**
 * Shown when a page breaks in the browser. A built file that did not arrive (a weak
 * connection, or an update of the site while the page was open) is cured by a reload.
 */
export default function GlobalError({ error }: { error: Error }) {
  const [lang, setLang] = useState<keyof typeof TEXT | null>(null);
  useEffect(() => {
    if (error.name === "ChunkLoadError" && mayReload()) return window.location.reload();
    const l = window.location.pathname.split("/")[1];
    setLang(l === "hy" || l === "ru" ? l : "en");
  }, [error]);
  const t = lang && TEXT[lang];
  return (
    <html lang={lang ?? undefined}>
      <body className="grid min-h-dvh place-items-center p-4">
        {t && (
          <main role="alert" className="clay max-w-lg p-8 text-center">
            <h1 className="text-2xl font-extrabold">{t.title}</h1>
            <p className="mt-2 text-muted-foreground">{t.text}</p>
            <button type="button" onClick={() => window.location.reload()} className={buttonClasses({ className: "mt-6" })}>{t.again}</button>
          </main>
        )}
      </body>
    </html>
  );
}
