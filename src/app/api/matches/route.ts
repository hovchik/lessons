import { NextResponse } from "next/server";
import { NewMatch, startMatch } from "@/server/matches";
import { getCurrentUser } from "@/server/user-auth";

/** A pupil invites a classmate to a game. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = NewMatch.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const res = await startMatch(user.id, parsed.data);
  return NextResponse.json(res, { status: "id" in res ? 200 : 400 });
}
