import { NextResponse } from "next/server";
import { z } from "zod";
import { startDuel } from "@/server/duels";
import { getCurrentUser } from "@/server/user-auth";

const Id = z.string().min(1).max(60);
const Body = z.object({ classId: Id, toId: Id, subjectId: Id });

/** A pupil challenges a classmate. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const res = await startDuel(user.id, parsed.data);
  return NextResponse.json(res, { status: "id" in res ? 200 : 400 });
}
