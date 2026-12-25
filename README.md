# Lessons · Grades 1–12 learning platform

A trilingual (English · Հայերեն · Русский) web app with complete course outlines for grades 1–12 in
Mathematics, Algebra, Geometry, Physics, Drawing, Armenian, Russian and English, built on both the
Armenian state curriculum and the Russian ФГОС curriculum. It ships with a public site for pupils and an
admin panel for editing, publishing and generating lessons with Claude.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript) · **Tailwind CSS 4** · lucide-react icons
- **SQLite** via libsql (prebuilt for Windows, macOS and Linux, no compiler needed) + **Drizzle ORM** (schema in `src/server/db/schema.ts`, migrations in `drizzle/`)
- **next-intl** for the three UI languages (`messages/{en,hy,ru}.json`, routes prefixed `/en`, `/hy`, `/ru`)
- Lesson bodies are Markdown with GFM tables and KaTeX math
- **@anthropic-ai/sdk** for lesson generation (admin button and bulk script)

## One-click start

Double-click the runner for your system (Node.js 20+ must be installed, from <https://nodejs.org>):

| System | File |
|---|---|
| macOS | `Start.command` (first time: right-click → Open if Gatekeeper asks) |
| Windows | `Start.bat` |
| Linux | `start.sh` (or `./start.sh` in a terminal) |

It installs dependencies, creates `.env.local` (asks for an admin password, or generates one and prints
it), seeds the database, builds the app and starts it at <http://localhost:3000>, then opens your browser.
Every start first gets the latest version with `git pull` (in a git checkout) and stops a copy of the
app that is still running from an earlier start, so you always see the newest version. Later starts skip
the steps that are already done, but after an update they reinstall dependencies if `package-lock.json`
changed, re-seed the database if the course content changed (pupils, progress and admin edits are kept)
and rebuild the app if the code changed. Options: `node start.mjs --dev` for the development server,
`node start.mjs --rebuild` to force a fresh build, `node start.mjs --no-pull` to skip the update,
`PORT=4000` to change the port.

## Manual start

```bash
npm install
cp .env.example .env.local     # set ADMIN_PASSWORD and ADMIN_SESSION_SECRET
npm run db:seed                # creates data/lessons.db and loads all courses
npm run dev                    # http://localhost:3000/en  (or /hy, /ru)
```

Admin panel: <http://localhost:3000/admin> (password from `ADMIN_PASSWORD`).

## Deploying to a server

On Windows, double-click `Deploy.bat` to install the app on a new Ubuntu server (it asks for the
server's IP address and your domain). By hand,
`docker compose up -d --build` runs the app behind Caddy (automatic HTTPS) with the database in a
Docker volume. Step-by-step setup, backups, updates and sizing: [deploy/README.md](deploy/README.md).

## Student accounts and progress

Pupils create their own account at `/en/signup` (username + password, optional grade; no email). Signed-in
pupils get:

- quiz results saved automatically when they finish a lesson quiz (best and latest score, attempt count);
- a **Mark as done** button on every lesson, and completed ticks on the course outline;
- **My progress** (`/en/progress`, also in the phone tab bar): lessons completed, average score, per-subject
  and per-grade progress bars and recent activity, in all three languages.

Admins see every account under **Users** in the admin panel: progress per course, recent attempts, and
actions to rename, change grade, reset the password, disable or delete an account. Student sessions are
signed with the same `ADMIN_SESSION_SECRET`; passwords are stored as scrypt hashes.

Pupils manage their own account under **Account and safety** (`/en/account`, linked from My progress): a new
password, signing out every other device, and deleting the account with all its progress. Each asks for the
current password. Passwords that are easy to guess (`123456`, `qwerty`, the username plus a year) are refused.

Progress data lives in three tables: `users`, `lesson_progress` (one summary row per user and lesson) and
`attempts` (an append-only log with `kind` = `quiz` today, so exams can record `kind` = `exam` later without
a schema change; see `src/server/progress.ts`).

## Content

| Subject | Grades | Source file |
|---|---|---|
| Mathematics | 1–6 | `src/content/subjects/math.ts` |
| Algebra | 7–12 | `src/content/subjects/algebra.ts` |
| Geometry | 7–12 | `src/content/subjects/geometry.ts` |
| Physics | 7–12 | `src/content/subjects/physics.ts` |
| Drawing & Art | 1–7 | `src/content/subjects/drawing.ts` |
| Armenian | 1–12 | `src/content/subjects/armenian.ts` |
| Russian | 1–12 | `src/content/subjects/russian.ts` |
| English | 2–12 | `src/content/subjects/english.ts` |
| Reading (tales, stories, poems, essays) | 1–12 | `src/content/subjects/reading/` |
| Road rules, Hiking, First aid, Money, Digital safety | some grades | `src/content/subjects/{road,hiking,first-aid,money,cyber}/` |

The other subjects are in the same folder. The life-skills subjects have their own exams in
`src/content/exams/skills/`, marked passed or not passed.

Every course has trilingual units, lesson titles and **curriculum notes** that explain how the grade maps
onto the Armenian and Russian programmes (hours per week, when a subject starts, exam years, naming
differences). A sample of lessons carries a full trilingual body, objectives and a quiz; the rest are
outlines shown as "Coming soon" until they are written in the admin panel or generated with Claude.

`npm run db:seed` is idempotent: it upserts everything from `src/content` but never overwrites lessons
that were edited in the admin panel or generated by Claude.

### Tips & tricks

Every course also carries a handful of **tips and tricks that are not part of the standard programme**:
mental-math shortcuts, memory aids, problem-solving habits, language hacks, exam strategy and study habits.
They live in `src/content/tips/<subject>.ts` (one `tip(subject, grade, slug, category, [en, hy, ru], {en, hy, ru})`
per tip), are seeded into the `tips` table, and appear as collapsible cards at the bottom of each course page.
Admins can edit, reorder, unpublish, delete or add tips under **Admin → Tips** or on the course page in the admin
panel; tips edited, reordered or deleted there are kept as they are on the next seed (delete is a soft delete, restorable from the editor). `npm run content:check` validates tips too (course exists,
unique slug, three languages, KaTeX formulas, plain-text titles).

## Generating lessons with Claude

Set `ANTHROPIC_API_KEY` in `.env.local`, then either press **Generate with Claude** on any lesson in the
admin panel, or run the bulk script:

```bash
npm run generate -- --course math-1          # all empty lessons of one course
npm run generate -- --subject physics --grade 7
npm run generate -- --lesson algebra-7-identities --force
npm run generate -- --limit 25               # first 25 empty lessons overall
```

Generated lessons are stored with `source = "claude"` and published automatically by the script; lessons
generated from the admin panel stay in draft until you review and publish them. The model defaults to
`claude-opus-5-5` and can be changed with `CLAUDE_MODEL`.

## Hint tutor and quiz explanations

Signed-in pupils can ask for a hint on the second try of a quiz question (a nudge, then a bigger step; a
hint never names the answer) and, for questions without a written explanation, ask why their answer was
wrong. Without a key the app answers from its own rules and the lesson text (`src/lib/rule-tutor.ts`). With
`ANTHROPIC_API_KEY` set, Claude answers, and the rules step in when it can't. Claude's hints are stored in the database, so each wrong answer to a
question is sent to Claude once. `TUTOR=off` switches it off, `TUTOR_MODEL` picks the model and
`TUTOR_DAILY_LIMIT` (default 3000) caps the calls per day; each pupil can make 40 an hour.

Most quiz questions have no written explanation. This script writes them in three languages with Claude,
through the Batches API at half price, into `src/content/explanations/<subject>.json`:

```bash
npm run explain -- --dry-run                     # how many are missing, and a rough cost
npm run explain -- --subject physics --grade 7   # one course
npm run explain                                  # all of them (resumable: run it again after stopping)
```

Read the new files over, then `npm run content:check && npm run db:seed`.

## Classes, parents and offline use

- **Classes** (`/classes`): a teacher account opens a class and gives pupils its 6-letter code. The class page
  shows each pupil's last 7 days and the questions several of them got wrong, with a report per pupil.
  Pupils can leave; the teacher can remove a pupil or delete the class.
- **Teachers** register at `/signup/teacher` with their first class, its children and a parent's email for each
  child; after login they land on `/classes`, which is their portal. The class page has the list of children (who
  has joined, their progress, an invitation to the parent) and a box for messages and tasks to the whole class.
  A new message or task reaches pupils' open pages within about 5 seconds: a card, and a red count on the bell in the
  header until they open `/classes`.
  Pupils join with the class code; an account with the same name as a child on the list is linked to it.
- **Class bot**: each class can have its own Telegram bot. The teacher makes it in @BotFather (`/newbot`) and pastes
  its token on the class page. Parents and pupils send the bot `/start` and the class's bot password, then get
  every new message and task; `/stop` ends it. "New password" disconnects everyone, to shut one person out.
  The server asks Telegram for news itself (`src/server/bot.ts`), so it needs to reach `api.telegram.org`, but
  no domain or open port.
- **What is stored about families**: children's names and parent emails (`class_pupils`, shown only to the class's
  teacher) and Telegram chat numbers (`bot_chats`). Deleting the class or the teacher's account deletes them.
  Bot tokens are in the database unencrypted, so backups hold them too: keep backups private.
- **Parent link**: on the same page a pupil can make a read-only link to their progress for a parent.
  Making a new one or turning it off stops the old one.
- **Offline**: a service worker (`public/sw.js`, production builds only) keeps every lesson that was opened,
  and "Save for offline" on a course page stores all its lessons. Quiz results finished offline are kept in
  the browser and sent when the connection is back. After changing what `sw.js` caches, raise its `VERSION`
  (that empties the saved pages, so leave it alone for changes that do not touch the caches).

## Games

- **Alone** (`/play`): quick maths, words, capitals, elements, opposites in three languages, logic games
  (`src/lib/brain/`), experiment missions (`src/content/missions/`) and mystery stories (`src/content/mysteries/`).
- **With a classmate** (`/matches`): chess, sea battle, four and five in a row, one move at a time. They follow
  the class's duels switch: the teacher turns both on or off, and turning it off deletes the class's matches.
  Chess is always open; the other three open after 5 answered questions that day (UTC). A match ends 14 days
  after its last move. Rules are in `src/lib/matches/`, the server side in `src/server/matches.ts`.

## Class schedule and reminders

- **Schedule** (`/schedule`): every account keeps its own weekly timetable: classes with a day, start and end
  time, one of the app's subjects or a free name, a room and a note. The home page shows today's classes.
- **Reminders**: "remind me N minutes before" on a class, plus the pupil's own reminders (on chosen weekdays
  or once on a date). Times are wall-clock times with no time zone; the browser decides when one is due
  (`src/components/site/reminder-watcher.tsx`, in the site layout), shows a card on whatever page is open and,
  if the pupil allowed notifications and the tab is in the background, a system notification. Browsers only
  offer notifications on https or localhost, and nothing fires while the app is closed: for that the page
  has "Add to calendar", a `.ics` file (`/api/schedule/calendar`) with the classes and their alarms.
- **Privacy**: the tables `schedule_entries` and `reminders` are only read and written with the signed-in
  user's id (`src/server/schedule.ts`); an account has at most 100 classes and 60 reminders, and deleting the
  account deletes them.

## Project layout

```
src/app/[locale]/            public site (home, grade, subjects, course, lesson, login, signup, progress)
src/app/admin/               admin panel (login, dashboard, courses, lesson editor, tips, users)
src/app/api/admin/           JSON API used by the admin panel
src/app/api/auth|progress/   student sign-up / login and progress recording
src/components/site|admin|ui UI components (Claymorphism design tokens in src/app/globals.css)
src/content/                 seed content (TypeScript) and helpers; src/content/tips/ holds tips & tricks
src/server/                  database client, queries, admin auth, student auth + progress, Claude generation
scripts/seed.ts              npm run db:seed
scripts/generate.ts          npm run generate
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | development server |
| `npm run build` / `npm start` | production build and server (`PORT` picks the port; set `TRUST_PROXY=1` behind your own reverse proxy, so log-in limits see real addresses) |
| `npm run db:seed` | load or refresh content into SQLite |
| `npm run db:generate` | regenerate Drizzle migrations after a schema change |
| `npm run generate` | bulk lesson generation with Claude |
| `npm run lint` | ESLint |
