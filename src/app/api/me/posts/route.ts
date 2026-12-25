import { NextResponse } from "next/server";
import { z } from "zod";
import { markPostsSeen, postNews } from "@/server/class-posts";
import { getCurrentUser } from "@/server/user-auth";

export const dynamic = "force-dynamic";

/** The teacher's new messages and classmates' challenges for the header's flags; asked every few seconds, so it reads nothing else. */
export async function GET() {
  const user = await getCurrentUser();
  const posts = user ? await postNews(user.id) : null;
  return NextResponse.json({ posts }, { headers: { "cache-control": "no-store" } });
}

const Body = z.object({ upTo: z.number().int().positive() });

/** The pupil has the list open, up to this post. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  await markPostsSeen(user.id, parsed.data.upTo);
  return NextResponse.json({ ok: true });
}
