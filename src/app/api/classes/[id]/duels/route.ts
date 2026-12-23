import { NextResponse } from "next/server";
import { z } from "zod";
import { setDuels } from "@/server/classes";
import { getCurrentUser } from "@/server/user-auth";

/** The teacher lets the class duel, or stops it. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = z.object({ on: z.boolean() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (!(await setDuels(user.id, (await params).id, parsed.data.on))) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
