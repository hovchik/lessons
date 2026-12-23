import { NextResponse } from "next/server";
import { z } from "zod";
import { answerDuel } from "@/server/duels";
import { getCurrentUser, touchLastSeen } from "@/server/user-auth";

/** One answer in a duel; the reply says whether it was right, and why. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = z.object({ index: z.number().int(), response: z.unknown() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const res = await answerDuel(user.id, (await params).id, parsed.data.index, parsed.data.response);
  if (!res) return NextResponse.json({ error: "conflict" }, { status: 409 });
  await touchLastSeen(user.id);
  return NextResponse.json(res);
}
