# Teacher portal and class Telegram bots: design

**Why (our reading):** teachers keep parents and pupils informed without parents needing an account.

## What was agreed
- **Teacher registration**: name, username, password, class name and grade, and a row per child with their name and parent email. The list can be edited and more classes added later.
- **Portal**: the teacher's classes in one place. Each class shows its children, who has joined, their progress, and a box to send a message or a task with a due date.
- **Delivery**: messages and tasks appear on the pupil's home page and in the class's Telegram bot.
- **One bot per class**: the teacher makes it in @BotFather and pastes its key into the class page.
- **One password per class**: `/start`, then the password, subscribes a chat. `/stop` leaves. Wrong passwords are limited.
- **Parent emails**: only the teacher sees them. A button opens a ready-written invitation in the teacher's own email app.
- Existing classes and codes keep working. Pupils link their account with the class code.

## Our calls
- The site makes the bot password (8 characters). "New password" disconnects every chat, since that is the only way to cut one person off.
- The portal is the existing `/classes` page: for teacher accounts it opens after login and shows teaching only.
- On joining, a pupil whose name matches one unlinked child on the list is linked to it. Otherwise the teacher picks the account.
- The bot answers in the Telegram user's language (hy, ru, else en) and works in private chats only.
- The server asks Telegram for updates (polling). This works on a home computer, an IP-only site and a domain alike.

## Not included
- `/progress` or any child's data in the bot, because a shared password can't tell who is asking.
- Replies from parents to the teacher, email sent by the site, admin approval of teachers, pasting a whole pupil list.

## Approaches
| Approach | Trade-off |
|---|---|
| **One bot per class, one class password (picked)** | Simple to hand out; anyone with the password can read class messages |
| One bot per class, one password per child | Could show a child's progress; more to hand out |
| One shared bot | No BotFather step; not what was asked for |

## Privacy
Children's names and parent emails are stored for the first time. Only the class owner can read them. Deleting the child's row, the class or the teacher's account deletes them. The bot key is never sent back to the browser. It is stored unencrypted in the database, so it is also in the backups.
