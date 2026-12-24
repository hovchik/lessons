# Teacher Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Teachers register with their class list, follow pupils, and send messages and tasks to the site and to a password-protected Telegram bot per class.

**Architecture:** Extends the existing classes feature (`src/server/classes.ts`, `/classes`). A background loop, started from `src/instrumentation.ts` and held by one server worker at a time, polls each class's bot and delivers new posts.

**Tech Stack:** Next.js 15, drizzle + libsql (SQLite), next-intl, node:test. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-24-teacher-portal-design.md`

## Global Constraints
- No new npm dependencies; Telegram through built-in `fetch`.
- Every new text exists in `messages/en.json`, `hy.json` and `ru.json`.
- Every class route checks `ownedClass` and answers 404 to anyone else.
- The bot key never reaches the browser or a log.
- Several rows are written with `db.batch`, as in `src/server/learner.ts`.
- Limits: 200 children per class (`MAX_MEMBERS`), 2000 characters per post, 5 wrong bot passwords per chat per 15 minutes.
- Commit only if the user has asked for commits.

## Review Focus
- A parent blocks the bot: their chat is dropped, everyone else still gets the post (Task 4).
- The server restarts during a delivery: nobody already reached gets the post twice (Task 4).
- Several server workers: only one polls (Task 4).
- One bad row in the registration list: nothing is created and the row is named (Task 2).
- The bot is added to a group: it stays silent and does not accept the password there (Task 4).

---

### Task 1: Tables and class list
**Files:** Modify `src/server/db/schema.ts`, `src/server/classes.ts`; Create `drizzle/0020_*.sql` (`npm run db:generate`), `src/server/class-pupils.ts`; Test `tests/teacher.test.ts`

**Interfaces, produces:**
- `classes` gains nullable `grade`, `botToken` (unique), `botName`, `botPass`
- `class_pupils`: `id, classId (cascade), name, parentEmail, userId (nullable, set null)`; unique `(classId, userId)`
- `class_posts`: `id` integer autoincrement, `classId (cascade), kind "message"|"task", text, dueDay (nullable), createdAt`
- `bot_chats`: `classId (cascade), chatId, lastPostId, joinedAt`; key `(classId, chatId)`
- `type PupilInput = { name: string; email: string }`
- `cleanPupils(rows: PupilInput[]): { pupils: PupilInput[] } | { error: "pupil"; row: number }` (name through `cleanText`, 60 characters; valid email required)
- `listPupils(classId)`, `addPupil(ownerId, classId, input)`, `updatePupil(ownerId, classId, id, input & { userId: string | null })`, `removePupil(ownerId, classId, id)`
- `createClass(ownerId, name, grade?: number | null)`

- [ ] Write failing tests: a stranger can't add, edit, remove or read; `updatePupil` refuses a `userId` that is not a member; joining as "ani" links the only "Ani" row; two "Ani" rows link neither; leaving the class unlinks the row; deleting the class deletes its rows.
- [ ] Run `npx tsx --test tests/teacher.test.ts`; expect failures.
- [ ] Implement. `joinClass` links by name; `removeMember` sets `userId` to null.
- [ ] Run it with `tests/classes.test.ts`; expect all to pass.

### Task 2: Teacher registration
**Files:** Modify `src/app/api/auth/signup/route.ts`, `src/components/site/auth-form.tsx`, `src/server/db/schema.ts` (role comment), `messages/*.json`; Create `src/app/[locale]/signup/teacher/page.tsx`, `src/components/site/pupil-rows.tsx`, `src/server/teacher-signup.ts`; Test `tests/teacher.test.ts`

**Interfaces:**
- Consumes: `cleanPupils`, `PupilInput`
- Produces: `teacherRows(ownerId, { name, grade, pupils })` returning the class and pupil inserts, batched with the user insert; signup body gains optional `teacher: { className, grade, pupils: PupilInput[] }`; `<PupilRows value onChange errorRow />`

- [ ] Write failing tests: a valid list creates the user with role `teacher`, the class and all children; a bad email in row 2 returns `{ error: "pupil", row: 2 }` and creates no user; an empty class name returns `class_name`.
- [ ] Implement. `/signup` links to `/signup/teacher`; at least one child is required; errors keep everything typed.
- [ ] After login or registration a teacher goes to `/classes`, unless `next` is set.
- [ ] Run the tests; expect all to pass.

### Task 3: Portal, messages and tasks
**Files:** Create `src/server/class-posts.ts`, `src/components/site/class-pupils.tsx`, `src/components/site/class-posts.tsx`, `src/app/api/classes/[id]/pupils/route.ts`, `.../pupils/[pid]/route.ts`, `.../posts/route.ts`, `.../posts/[pid]/route.ts`; Modify `/classes` and `/classes/[id]` pages, `src/components/site/class-work.tsx` (`PupilWorkCard`), `src/app/api/classes/route.ts`, `CreateClassForm`, `messages/*.json`; Test `tests/teacher.test.ts`

**Interfaces, produces:**
- `addPost(ownerId, classId, { kind, text, dueDay? }, now?)`: `{ ok: true } | { error: "class" | "text" | "due" }`
- `removePost(ownerId, classId, id)`, `classPosts(classId)`, `pupilPosts(userId, now?)`

- [ ] Write failing tests: a pupil sees posts of joined classes only; a task needs a due day from today to 90 days ahead; line breaks survive; hidden characters are removed; posts older than 14 days and tasks 14 days past due disappear for pupils.
- [ ] Implement server and routes. Export and reuse `validDay` from `classwork.ts`.
- [ ] Class page: the child list with joined or not joined, a link to progress, edit, remove, and the account picker; then the post box with the note that the whole class sees it.
- [ ] `/classes` for role `teacher`: title "Teacher portal", own classes first, no join or parent-link sections.
- [ ] Run the tests; expect all to pass.

### Task 4: Class bot
**Files:** Create `src/server/bot.ts`, `src/instrumentation.ts`, `src/components/site/class-bot.tsx`, `src/app/api/classes/[id]/bot/route.ts`; Modify `src/server/rate-limit.ts` (`botPassChat: { max: 5, windowMs: 15 * MIN }`), class page, `messages/*.json`; Test `tests/bot.test.ts` with a fake Telegram

**Interfaces, produces:**
- `type Api = (token: string, method: string, body?: object) => Promise<{ ok: boolean; result?: unknown; error_code?: number; parameters?: { retry_after?: number } }>`
- `connectBot(ownerId, classId, token, api?)`: `{ name, pass } | { error: "class" | "token" | "used" | "offline" }` (checks the format, then `getMe`, then `deleteWebhook`)
- `renewPass(ownerId, classId)`, `disconnectBot(ownerId, classId)`; both delete the class's chats
- `handleUpdate(classRow, update, api)`, `deliver(api)`, `holdLease(state, now)`, `startBots()`

- [ ] Write failing tests:
  - `/start PASS`, and `/start` followed by the password in any letter case, both subscribe; a wrong password does not
  - the sixth wrong try is refused even with the right password
  - `/stop` unsubscribes; a group message gets no answer
  - a new chat gets no old posts; each later post arrives once, also after a second `deliver`
  - error 403 deletes the chat; error 429 leaves the post for the next round
  - of two lease holders only one succeeds until the lease runs out
  - a key used by another class returns `used`; a new password drops all chats
- [ ] Implement. `chat.lastPostId` moves on after each successful send, so there is no separate queue. Messages go out as plain text. The lease is an expiry time in `app_meta`, changed only if it still holds the worker's last value.
- [ ] `instrumentation.ts` starts the loop only in the Node runtime and not during `next build`.
- [ ] Class page: BotFather steps and key field; once connected, the bot link, password, number of chats, "New password", "Disconnect", "Copy invitation", "Copy parent emails". Each child row gets an "Invite" `mailto:` link.
- [ ] Run `npx tsx --test tests/bot.test.ts`; expect all to pass.

### Task 5: Whole check and README
- [ ] Run `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`; expect no errors.
- [ ] In the browser with a scratch database: register a teacher with two children, join as a pupil, send a message and a task, see both on the pupil's home page. Repeat registration at phone width.
- [ ] README: teacher registration, bot setup, and what is stored about children and parents.
- [ ] A real Telegram check needs a bot key from the user.
