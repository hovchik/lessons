import { NextResponse } from "next/server";
import { removeWork } from "@/server/classwork";
import { getCurrentUser } from "@/server/user-auth";

/** The teacher takes set work back; what pupils finished stays theirs. */
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string; aid: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, aid } = await params;
  if (!(await removeWork(user.id, id, aid))) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
