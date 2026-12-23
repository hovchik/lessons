import { NextResponse } from "next/server";
import { z } from "zod";
import { setWork } from "@/server/classwork";
import { getCurrentUser } from "@/server/user-auth";

const Body = z.object({ kind: z.enum(["lesson", "mission"]), refId: z.string().min(1).max(200), dueDay: z.string().max(10), redo: z.boolean().optional() });

/** The teacher sets a lesson or an experiment mission for the class. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const res = await setWork(user.id, (await params).id, parsed.data);
  return NextResponse.json(res, { status: "ok" in res ? 200 : res.error === "class" ? 404 : 400 });
}
