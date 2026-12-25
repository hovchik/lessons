import { NextResponse } from "next/server";
import { actMatch, declineMatch, getMatch, MatchAction } from "@/server/matches";
import { getCurrentUser, touchLastSeen } from "@/server/user-auth";

type Ctx = { params: Promise<{ id: string }> };
const STATUS = { gone: 404, locked: 403, refused: 409 } as const;
const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });

/** The match as this player sees it; an open page asks every few seconds. */
export async function GET(_req: Request, { params }: Ctx) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const view = await getMatch(user.id, (await params).id);
  return NextResponse.json(view ? { view } : { error: "gone" }, { status: view ? 200 : 404, headers: { "cache-control": "no-store" } });
}

/** Accept, place ships, move, offer or accept a draw, resign. */
export async function POST(req: Request, { params }: Ctx) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const parsed = MatchAction.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const res = await actMatch(user.id, (await params).id, parsed.data);
  if ("error" in res) return NextResponse.json(res, { status: STATUS[res.error] });
  await touchLastSeen(user.id);
  return NextResponse.json(res);
}

/** The challenged pupil declines. */
export async function DELETE(_req: Request, { params }: Ctx) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  if (!(await declineMatch(user.id, (await params).id))) return NextResponse.json({ error: "gone" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
