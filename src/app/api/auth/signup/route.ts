import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { cleanText, weakPassword } from "@/lib/account";
import { createTeacher } from "@/server/class-pupils";
import { MAX_MEMBERS } from "@/server/classes";
import { getDb, schema } from "@/server/db/client";
import { clientIp, LIMITS, take, tooMany } from "@/server/rate-limit";
import {
  accountsConfigured,
  createUserToken,
  findUserByUsername,
  hashPassword,
  MIN_PASSWORD,
  newId,
  normalizeUsername,
  toPublicUser,
  USER_COOKIE,
  USERNAME_RE,
  userCookieOptions,
} from "@/server/user-auth";

const Body = z.object({
  username: z.string().max(64),
  password: z.string().max(200),
  displayName: z.string().max(200),
  grade: z.number().int().min(1).max(12).nullable().optional(),
  locale: z.enum(["en", "hy", "ru"]).optional(),
  /** From the teacher sign-up page: the first class and its children. */
  teacher: z
    .object({
      className: z.string().max(200),
      grade: z.number().int().min(1).max(12).nullable(),
      pupils: z.array(z.object({ name: z.string().max(200), email: z.string().max(300) })).min(1).max(MAX_MEMBERS),
    })
    .optional(),
});

export async function POST(req: Request) {
  if (!accountsConfigured()) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const { password, grade, locale, teacher } = parsed.data;
  const username = normalizeUsername(parsed.data.username);
  // Teachers and live-quiz hosts see this name, so it must be readable text.
  const displayName = cleanText(parsed.data.displayName, 60);
  if (!displayName) return NextResponse.json({ error: "name_required" }, { status: 400 });
  if (!USERNAME_RE.test(username)) return NextResponse.json({ error: "bad_username" }, { status: 400 });
  if (password.length < MIN_PASSWORD) return NextResponse.json({ error: "password_short" }, { status: 400 });
  const weak = weakPassword(password, username);
  if (weak) return NextResponse.json({ error: weak }, { status: 400 });
  // Both new accounts and "taken" answers count, so the form can't be used to list usernames.
  const wait = await take(`signup-ip:${clientIp(req)}`, LIMITS.signupIp);
  if (wait) return tooMany(wait);
  if (await findUserByUsername(username)) return NextResponse.json({ error: "taken" }, { status: 409 });

  const db = await getDb();
  const id = newId();
  const row = { id, username, displayName, passwordHash: await hashPassword(password), grade: grade ?? null, locale: locale ?? "en" };
  if (teacher) {
    const made = await createTeacher(row, teacher);
    if ("error" in made) return NextResponse.json(made, { status: 400 });
  } else await db.insert(schema.users).values(row).run();
  const user = (await db.select().from(schema.users).where(eq(schema.users.id, id)).get())!;
  const res = NextResponse.json({ user: toPublicUser(user) });
  res.cookies.set(USER_COOKIE, createUserToken(user), userCookieOptions(req));
  return res;
}
