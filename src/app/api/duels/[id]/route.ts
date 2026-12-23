import { NextResponse } from "next/server";
import { declineDuel } from "@/server/duels";
import { getCurrentUser } from "@/server/user-auth";

/** The challenged pupil declines. */
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await declineDuel(user.id, (await params).id))) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
