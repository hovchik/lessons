import { NextResponse } from "next/server";
import { z } from "zod";
import { SLOTS, type Look } from "@/content/character";
import { saveCharacter } from "@/server/character";
import { getCurrentUser } from "@/server/user-auth";

const Body = z.object(Object.fromEntries(SLOTS.map((s) => [s, z.string().max(20)])) as Record<keyof Look, z.ZodString>);

/** Saves the pupil's character; parts they have not opened yet are refused. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const error = await saveCharacter(user.id, parsed.data);
  return error ? NextResponse.json({ error }, { status: 400 }) : NextResponse.json({ ok: true });
}
