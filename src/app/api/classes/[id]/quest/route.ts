import { NextResponse } from "next/server";
import { z } from "zod";
import { startQuest } from "@/server/classwork";
import { getCurrentUser } from "@/server/user-auth";

/** The teacher starts a week's quest for the class. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = z.object({ goal: z.number().int() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "goal" }, { status: 400 });
  const res = await startQuest(user.id, (await params).id, parsed.data.goal);
  return NextResponse.json(res, { status: "ok" in res ? 200 : res.error === "class" ? 404 : 400 });
}
