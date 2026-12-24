import { NextResponse } from "next/server";
import { z } from "zod";
import { removePupil, updatePupil } from "@/server/class-pupils";
import { getCurrentUser } from "@/server/user-auth";

type Params = { params: Promise<{ id: string; pid: string }> };

/** The teacher changes a child's name, parent email or linked account. */
export async function POST(req: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = z.object({ name: z.string().max(200), email: z.string().max(300), userId: z.string().max(100).nullable() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "pupil" }, { status: 400 });
  const { id, pid } = await params;
  const res = await updatePupil(user.id, id, pid, parsed.data);
  return NextResponse.json(res, { status: "ok" in res ? 200 : res.error === "class" ? 404 : 400 });
}

/** Takes a child off the list; an account that joined stays in the class. */
export async function DELETE(_req: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, pid } = await params;
  if (!(await removePupil(user.id, id, pid))) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
