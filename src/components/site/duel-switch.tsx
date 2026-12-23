"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { send } from "./class-actions";

export function DuelSwitch({ classId, on }: { classId: string; on: boolean }) {
  const t = useTranslations("duels");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  return (
    <div className="space-y-2">
      <Button
        variant={on ? "secondary" : "primary"}
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          const r = await send(`/api/classes/${classId}/duels`, "POST", { on: !on });
          setBusy(false);
          setError(!r.ok);
          if (r.ok) router.refresh();
        }}
      >
        {t(on ? "turnOff" : "turnOn")}
      </Button>
      {error && <p role="alert" className="text-sm font-bold text-destructive">{t("error.other")}</p>}
    </div>
  );
}
