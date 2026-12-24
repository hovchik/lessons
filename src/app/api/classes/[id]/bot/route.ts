import { NextResponse } from "next/server";
import { z } from "zod";
import { connectBot, disconnectBot, renewPass } from "@/server/bot";
import { getCurrentUser } from "@/server/user-auth";

type Params = { params: Promise<{ id: string }> };
const Body = z.union([z.object({ token: z.string().max(200) }), z.object({ renew: z.literal(true) })]);

/** The teacher connects the class's Telegram bot, or gives it a new password. */
export async function POST(req: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "token" }, { status: 400 });
  const { id } = await params;
  if ("renew" in parsed.data) {
    const ok = await renewPass(user.id, id);
    return NextResponse.json(ok ? { ok } : { error: "class" }, { status: ok ? 200 : 404 });
  }
  const res = await connectBot(user.id, id, parsed.data.token).catch(() => null);
  if (!res) {
    console.error(`class bot: could not connect the bot of class ${id}`); // not the error itself: its query holds the token
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
  return NextResponse.json(res, { status: !("error" in res) ? 200 : res.error === "class" ? 404 : 400 });
}

export async function DELETE(_req: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await disconnectBot(user.id, (await params).id))) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
