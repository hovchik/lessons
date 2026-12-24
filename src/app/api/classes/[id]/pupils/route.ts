import { NextResponse } from "next/server";
import { z } from "zod";
import { addPupil } from "@/server/class-pupils";
import { getCurrentUser } from "@/server/user-auth";

/** The teacher adds a child to the class list. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = z.object({ name: z.string().max(200), email: z.string().max(300) }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "pupil" }, { status: 400 });
  const res = await addPupil(user.id, (await params).id, parsed.data);
  return NextResponse.json(res, { status: "ok" in res ? 200 : res.error === "class" ? 404 : 400 });
}
