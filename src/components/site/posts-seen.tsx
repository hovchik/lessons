"use client";

import { useEffect } from "react";
import { notifyChanged } from "@/lib/live";
import { send } from "./class-actions";
import { useLiveUser } from "./live-user";

/** Sits in the full list of the teacher's messages: once the pupil has it on screen, the bell's flag goes. */
export function PostsSeen({ upTo }: { upTo: number }) {
  const latest = useLiveUser()?.posts?.latest;
  const unread = !!latest && latest.id <= upTo;
  useEffect(() => {
    if (!unread) return;
    const mark = async () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", mark);
      if ((await send("/api/me/posts", "POST", { upTo })).ok) notifyChanged();
    };
    document.addEventListener("visibilitychange", mark);
    void mark();
    return () => document.removeEventListener("visibilitychange", mark);
  }, [unread, upTo]);
  return null;
}
