import { NextResponse } from "next/server";
import { z } from "zod";
import { canTeach, createClass } from "@/server/classes";
import { getCurrentUser } from "@/server/user-auth";

/** Opens a class, for accounts that teach. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await canTeach(user))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = z.object({ name: z.string().min(1).max(100), grade: z.number().int().min(1).max(12).nullable().optional() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "name" }, { status: 400 });
  const res = await createClass(user.id, parsed.data.name, parsed.data.grade);
  if ("error" in res) return NextResponse.json(res, { status: 400 });
  return NextResponse.json(res);
}
