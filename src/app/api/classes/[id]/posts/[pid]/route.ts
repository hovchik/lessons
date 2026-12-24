import { NextResponse } from "next/server";
import { removePost } from "@/server/class-posts";
import { getCurrentUser } from "@/server/user-auth";

/** The teacher takes a message or task off the site; what Telegram has delivered stays there. */
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string; pid: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, pid } = await params;
  if (!(await removePost(user.id, id, Number(pid)))) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
