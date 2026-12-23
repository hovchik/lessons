import { NextResponse } from "next/server";
import { z } from "zod";
import { saveMission } from "@/server/missions";
import { getCurrentUser, touchLastSeen } from "@/server/user-auth";

/** The pupil solved an experiment mission. The simulation judged it, so this is a tick and no points. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = z.object({ missionId: z.string().min(1).max(60) }).safeParse(await req.json().catch(() => null));
  if (!parsed.success || !(await saveMission(user.id, parsed.data.missionId))) return NextResponse.json({ error: "invalid" }, { status: 400 });
  await touchLastSeen(user.id);
  return NextResponse.json({ ok: true });
}
