import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { removeDir } from "./tmp";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lessons-teacher-"));
process.env.DATABASE_PATH = path.join(dir, "test.db");
process.env.ADMIN_SESSION_SECRET ??= "test-secret";

type Modules = {
  client: typeof import("../src/server/db/client");
  classes: typeof import("../src/server/classes");
  pupils: typeof import("../src/server/class-pupils");
  posts: typeof import("../src/server/class-posts");
  signup: typeof import("../src/app/api/auth/signup/route");
};
let m: Modules;
let classId: string, code: string;

before(async () => {
  m = {
    client: await import("../src/server/db/client"),
    classes: await import("../src/server/classes"),
    pupils: await import("../src/server/class-pupils"),
    posts: await import("../src/server/class-posts"),
    signup: await import("../src/app/api/auth/signup/route"),
  };
  const db = await m.client.getDb();
  await db.insert(m.client.schema.users).values(["teacher", "other", "ani", "aram", "ani2"].map((id) => ({ id, username: id, displayName: { ani: "Ani", ani2: "ani", aram: "Aram" }[id] ?? id, passwordHash: "x" }))).run();
  const c = await m.classes.createClass("teacher", "3A", 3);
  if (!("class" in c) || !c.class) throw new Error("class not created");
  ({ id: classId, code } = c.class);
});
after(() => removeDir(dir));

const row = async (name: string) => (await m.pupils.listPupils(classId)).find((p) => p.name === name)!;
const add = (name: string, email = "parent@example.com") => m.pupils.addPupil("teacher", classId, { name, email });

test("only the owner changes the list, and every child needs a name and a real email", async () => {
  assert.deepEqual(await add("Ani"), { ok: true });
  assert.deepEqual(await add("Aram", "not an email"), { error: "pupil" });
  assert.deepEqual(await add("  "), { error: "pupil" });
  const { id } = await row("Ani");
  const input = { name: "X", email: "x@example.com" };
  assert.deepEqual(await m.pupils.addPupil("other", classId, input), { error: "class" });
  assert.deepEqual(await m.pupils.updatePupil("other", classId, id, { ...input, userId: null }), { error: "class" });
  assert.equal(await m.pupils.removePupil("other", classId, id), false);
  assert.deepEqual((await m.pupils.listPupils(classId)).map((p) => p.name), ["Ani"]);
});

test("a pupil who joins is linked to the one child of that name, and unlinked on leaving", async () => {
  await m.classes.joinClass("ani", code);
  assert.equal((await row("Ani")).userId, "ani");
  await m.classes.removeMember("ani", classId, "ani");
  assert.equal((await row("Ani")).userId, null);
  await add("ANI");
  await m.classes.joinClass("ani", code);
  assert.deepEqual((await m.pupils.listPupils(classId)).map((p) => p.userId), [null, null], "two children of one name: the teacher decides");
});

test("the teacher links accounts of the class only, and one account to one child", async () => {
  const a = await row("Ani"), b = await row("ANI");
  const set = (p: typeof a, userId: string | null) => m.pupils.updatePupil("teacher", classId, p.id, { name: p.name, email: p.email, userId });
  assert.deepEqual(await set(a, "aram"), { error: "member" });
  assert.deepEqual(await set(a, "ani"), { ok: true });
  assert.deepEqual(await set(b, "ani"), { ok: true });
  assert.equal((await row("Ani")).userId, null);
  assert.equal((await row("ANI")).userId, "ani");
});

test("a child added or renamed after the pupil joined is linked too, but an unlinked one stays so", async () => {
  await m.classes.joinClass("aram", code);
  await add("Arma");
  const p = await row("Arma");
  assert.equal(p.userId, null);
  const save = (name: string, userId: string | null) => m.pupils.updatePupil("teacher", classId, p.id, { name, email: p.email, userId });
  await save("Aram", null);
  assert.equal((await row("Aram")).userId, "aram", "renamed");
  await save("Aram", null);
  assert.equal((await row("Aram")).userId, null, "the teacher's choice");
  await m.pupils.removePupil("teacher", classId, p.id);
  await add("Aram");
  assert.equal((await row("Aram")).userId, "aram", "added");
  await m.pupils.removePupil("teacher", classId, (await row("Aram")).id);
  await m.classes.removeMember("aram", classId, "aram");
});

test("a pupil whose account has only part of the listed name is linked when it can only be them", async () => {
  await add("Aram Petrosyan");
  await m.classes.joinClass("aram", code);
  assert.equal((await row("Aram Petrosyan")).userId, "aram");
  await m.classes.removeMember("aram", classId, "aram");
  await add("Sargsyan Aram");
  await m.classes.joinClass("aram", code);
  assert.deepEqual([(await row("Aram Petrosyan")).userId, (await row("Sargsyan Aram")).userId], [null, null], "two it could be: the teacher decides");
  await m.classes.removeMember("aram", classId, "aram");
  await add("Aram");
  await m.classes.joinClass("aram", code);
  assert.equal((await row("Aram")).userId, "aram", "the exact name wins");
  for (const n of ["Aram", "Aram Petrosyan", "Sargsyan Aram"]) await m.pupils.removePupil("teacher", classId, (await row(n)).id);
  await m.classes.removeMember("aram", classId, "aram");
});

const signup = async (body: object) => {
  const res = await m.signup.POST(new Request("http://x/api/auth/signup", { method: "POST", body: JSON.stringify({ password: "three small cats", displayName: "Ms Teacher", ...body }) }));
  return { status: res.status, body: await res.json() };
};
const kids = (...emails: string[]) => emails.map((email, i) => ({ name: `Child ${i + 1}`, email }));
const userRow = async (username: string) => {
  const db = await m.client.getDb();
  return (await db.select().from(m.client.schema.users).all()).find((u) => u.username === username);
};

test("teacher sign-up makes the account, the class and the children together", async () => {
  const r = await signup({ username: "ms.good", teacher: { className: "5B", grade: 5, pupils: kids("a@example.com", "b@example.com") } });
  assert.equal(r.status, 200);
  const u = await userRow("ms.good");
  assert.equal(u?.role, "teacher");
  const [c] = await m.classes.ownClasses(u!.id);
  assert.deepEqual([c.name, c.grade], ["5B", 5]);
  assert.deepEqual((await m.pupils.listPupils(c.id)).map((p) => p.email), ["a@example.com", "b@example.com"]);
});

test("a mistake in the teacher form names the row and creates nothing", async () => {
  const bad = await signup({ username: "ms.bad", teacher: { className: "5B", grade: 5, pupils: kids("a@example.com", "nope") } });
  assert.deepEqual([bad.status, bad.body], [400, { error: "pupil", row: 2 }]);
  assert.equal((await signup({ username: "ms.bad", teacher: { className: " ", grade: 5, pupils: kids("a@example.com") } })).body.error, "class_name");
  assert.equal((await signup({ username: "ms.bad", teacher: { className: "5B", grade: 5, pupils: [] } })).status, 400);
  assert.equal(await userRow("ms.bad"), undefined);
});

test("the ordinary sign-up can't ask for a role", async () => {
  await signup({ username: "pupil.one", role: "teacher" });
  assert.equal((await userRow("pupil.one"))?.role, "student");
});

test("posts keep their lines, lose hidden characters, and a task needs a day within reach", async () => {
  const now = new Date("2026-03-10T10:00:00Z");
  const post = (p: Parameters<typeof m.posts.addPost>[2], who = "teacher") => m.posts.addPost(who, classId, p, now);
  assert.deepEqual(await post({ kind: "message", text: "Hi\u202e all\r\n\r\nBring  paint" }), { ok: true });
  assert.equal((await m.posts.classPosts(classId))[0].text, "Hi all\n\nBring paint");
  assert.deepEqual(await post({ kind: "message", text: " \n " }), { error: "text" });
  assert.deepEqual(await post({ kind: "message", text: "a".repeat(2001) }), { error: "text" });
  assert.deepEqual(await post({ kind: "message", text: "Hi" }, "other"), { error: "class" });
  for (const dueDay of [undefined, "2026-03-09", "2026-06-09", "2026-02-30"]) assert.deepEqual(await post({ kind: "task", text: "Read", dueDay }), { error: "due" });
  assert.deepEqual(await post({ kind: "task", text: "Read page 12", dueDay: "2026-04-20" }), { ok: true });
});

test("pupils see their own classes' posts until they are old", async () => {
  const seen = async (id: string, day: string) => (await m.posts.pupilPosts(id, new Date(`${day}T10:00:00Z`))).map((p) => p.text.split("\n")[0]);
  assert.deepEqual(await seen("ani", "2026-03-11"), ["Read page 12", "Hi all"]);
  assert.deepEqual(await seen("aram", "2026-03-11"), [], "not in the class");
  assert.deepEqual(await seen("ani", "2026-04-20"), ["Read page 12"]);
  assert.deepEqual(await seen("ani", "2026-05-05"), []);
  const [post] = await m.posts.classPosts(classId);
  assert.equal(await m.posts.removePost("other", classId, post.id), false);
  assert.equal(await m.posts.removePost("teacher", classId, post.id), true);
});

test("a new post counts as unread for the class until the pupil has seen it", async () => {
  const now = new Date("2026-03-12T10:00:00Z");
  const news = (id: string) => m.posts.postNews(id, now);
  assert.equal(await news("aram"), null, "in no class: no bell");
  await m.posts.markPostsSeen("ani", (await news("ani"))!.latest!.id);
  assert.deepEqual(await news("ani"), { unread: 0, latest: null, duels: 0, requests: [] });
  await m.posts.addPost("teacher", classId, { kind: "message", text: "One" }, now);
  await m.posts.addPost("teacher", classId, { kind: "message", text: "Two" }, now);
  const { unread, latest } = (await news("ani"))!;
  assert.deepEqual([unread, latest?.text, latest?.className], [2, "Two", "3A"]);
  await m.posts.markPostsSeen("ani", latest!.id);
  await m.posts.markPostsSeen("ani", latest!.id - 1);
  assert.equal((await news("ani"))!.unread, 0, "a late, older mark changes nothing");
});

test("deleting the class deletes the children and the posts", async () => {
  await m.classes.deleteClass("teacher", classId);
  assert.deepEqual(await m.pupils.listPupils(classId), []);
  assert.deepEqual(await m.posts.classPosts(classId), []);
});
