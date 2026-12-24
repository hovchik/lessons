import { and, asc, eq, ne, sql } from "drizzle-orm";
import { z } from "zod";
import { cleanText } from "@/lib/account";
import { linkByName, MAX_MEMBERS, newCode, ownedClass } from "./classes";
import { getDb, schema } from "./db/client";
import { newId } from "./user-auth";

/** The teacher's own list of children and parent emails. Only the class owner reads or changes it. */

export type PupilInput = { name: string; email: string };
const Email = z.email().max(200);

/** The rows as they will be stored, or the first one (from 1) that lacks a readable name or a valid email. */
export function cleanPupils(rows: PupilInput[]): { pupils: PupilInput[] } | { error: "pupil"; row: number } {
  const pupils = rows.map((r) => ({ name: cleanText(r.name, 60), email: r.email.trim() }));
  const bad = pupils.findIndex((p) => !p.name || !Email.safeParse(p.email).success);
  return bad < 0 ? { pupils } : { error: "pupil", row: bad + 1 };
}

type NewUser = typeof schema.users.$inferInsert;
export type TeacherInfo = { className: string; grade: number | null; pupils: PupilInput[] };

/** Makes a teacher's account with the first class and its children: all of it or, on any mistake, nothing. */
export async function createTeacher(user: NewUser, info: TeacherInfo): Promise<{ ok: true } | { error: "class_name" } | { error: "pupil"; row: number }> {
  const name = cleanText(info.className, 60);
  if (!name) return { error: "class_name" };
  const checked = cleanPupils(info.pupils);
  if ("error" in checked) return checked;
  const db = await getDb();
  const classId = newId();
  await db.batch([
    db.insert(schema.users).values({ ...user, role: "teacher" }),
    db.insert(schema.classes).values({ id: classId, ownerId: user.id, name, grade: info.grade, code: newCode() }),
    ...checked.pupils.map((p) => db.insert(schema.classPupils).values({ id: newId(), classId, name: p.name, parentEmail: p.email })),
  ]);
  return { ok: true };
}

/** The list with each child's linked account. The caller has checked that the class is the teacher's. */
export async function listPupils(classId: string) {
  const db = await getDb();
  const cp = schema.classPupils;
  return db.select({ id: cp.id, name: cp.name, email: cp.parentEmail, userId: cp.userId }).from(cp).where(eq(cp.classId, classId)).orderBy(asc(cp.name)).all();
}

export async function addPupil(ownerId: string, classId: string, input: PupilInput): Promise<{ ok: true } | { error: "class" | "pupil" | "limit" }> {
  if (!(await ownedClass(ownerId, classId))) return { error: "class" };
  const checked = cleanPupils([input]);
  if ("error" in checked) return { error: "pupil" };
  const db = await getDb();
  const cp = schema.classPupils;
  const n = await db.select({ n: sql<number>`count(*)` }).from(cp).where(eq(cp.classId, classId)).get();
  if (Number(n?.n ?? 0) >= MAX_MEMBERS) return { error: "limit" };
  const [p] = checked.pupils;
  await db.insert(cp).values({ id: newId(), classId, name: p.name, parentEmail: p.email }).run();
  await linkByName(classId, p.name);
  return { ok: true };
}

/** Changes a child's row and which account of the class is theirs; an account linked to another child moves over. */
export async function updatePupil(ownerId: string, classId: string, id: string, input: PupilInput & { userId: string | null }): Promise<{ ok: true } | { error: "class" | "pupil" | "member" }> {
  if (!(await ownedClass(ownerId, classId))) return { error: "class" };
  const checked = cleanPupils([input]);
  if ("error" in checked) return { error: "pupil" };
  const db = await getDb();
  const cp = schema.classPupils, cm = schema.classMembers;
  const { userId } = input;
  if (userId && !(await db.select({ id: cm.userId }).from(cm).where(and(eq(cm.classId, classId), eq(cm.userId, userId))).get())) return { error: "member" };
  const [p] = checked.pupils;
  const mine = and(eq(cp.id, id), eq(cp.classId, classId));
  const old = await db.select({ name: cp.name }).from(cp).where(mine).get();
  if (!old) return { error: "class" };
  const change = db.update(cp).set({ name: p.name, parentEmail: p.email, userId }).where(mine);
  if (userId) await db.batch([db.update(cp).set({ userId: null }).where(and(eq(cp.classId, classId), eq(cp.userId, userId), ne(cp.id, id))), change]);
  else {
    await change.run();
    if (old.name !== p.name) await linkByName(classId, p.name); // the same name: the teacher unlinked it on purpose
  }
  return { ok: true };
}

export async function removePupil(ownerId: string, classId: string, id: string) {
  if (!(await ownedClass(ownerId, classId))) return false;
  const db = await getDb();
  const cp = schema.classPupils;
  return (await db.delete(cp).where(and(eq(cp.id, id), eq(cp.classId, classId))).run()).rowsAffected > 0;
}
