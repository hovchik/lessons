"use client";

import { useEffect } from "react";
import { notifyChanged } from "@/lib/live";
import { dropOutbox, flushOutbox, pendingCount } from "@/lib/outbox";

const OWNER = "lessons-device-owner";

function clearPages() {
  try {
    navigator.serviceWorker?.controller?.postMessage({ type: "clear-pages" });
  } catch {
    // No service worker: nothing kept.
  }
}

/**
 * Registers the service worker (public/sw.js) and sends answers kept while offline. Renders nothing.
 *
 * Pages kept offline show the account they were opened with, and waiting answers belong to it.
 * When another account (or nobody) is signed in now, without a log-out on this device in between
 * (the cookie ran out, or the password was changed elsewhere), the pages are forgotten first, and
 * the answers too once it is another account.
 */
export function OfflineSupport({ userId }: { userId: string | null }) {
  useEffect(() => {
    // Offline the page may itself come from the cache, so only a page from the server decides.
    if (!navigator.onLine) return;
    let owner: string | null = null;
    try {
      owner = localStorage.getItem(OWNER);
      if (userId) localStorage.setItem(OWNER, userId);
      else if (!pendingCount()) localStorage.removeItem(OWNER);
    } catch {
      return;
    }
    if (owner && owner !== userId) {
      clearPages();
      // Signed out: the answers wait, in case the same pupil logs in again.
      if (userId) dropOutbox();
    }
  }, [userId]);

  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const flush = () =>
      flushOutbox().then((n) => {
        if (n > 0) notifyChanged();
      });
    flush();
    window.addEventListener("online", flush);
    return () => window.removeEventListener("online", flush);
  }, [userId]); // again after a log-in: answers may have waited for it
  return null;
}

/** Forgets the answers still waiting and the pages kept for offline use, so the next person on this device sees neither. */
export function leaveOffline() {
  dropOutbox();
  clearPages();
}

/** Sends the answers still waiting and logs out. False when that failed: still signed in, and nothing is forgotten. */
export async function logOut(): Promise<boolean> {
  await flushOutbox();
  const ok = await fetch("/api/auth/logout", { method: "POST" }).then((r) => r.ok, () => false);
  if (ok) leaveOffline();
  return ok;
}
