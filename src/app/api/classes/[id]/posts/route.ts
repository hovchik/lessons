import { NextResponse } from "next/server";
import { z } from "zod";
import { addPost } from "@/server/class-posts";
import { getCurrentUser } from "@/server/user-auth";

const Body = z.object({ kind: z.enum(["message", "task"]), text: z.string().max(10_000), dueDay: z.string().max(10).nullable().optional() });

/** The teacher sends the class a message or a task. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "text" }, { status: 400 });
  const res = await addPost(user.id, (await params).id, parsed.data);
  return NextResponse.json(res, { status: "ok" in res ? 200 : res.error === "class" ? 404 : 400 });
}
