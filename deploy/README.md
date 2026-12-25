# Putting the app online

One server runs everything: the app (Next.js and the SQLite database file) and Caddy, which gets a
free HTTPS certificate, renews it by itself and compresses pages. Four scripts in this folder do
the server work:

| Script | What it does |
| --- | --- |
| `setup.sh` | Once, on a new server: updates, Docker, firewall, the app, the admin password, nightly backups |
| `update.sh` | Puts the newest version from GitHub online (backs up first) |
| `backup.sh` | Saves a checked copy of the database (runs every night by itself) |
| `restore.sh` | Puts a backup back |

## 1. Buy a server

A 4-core / 8 GB VPS in Germany, Austria or the Netherlands is plenty for a school (roughly 250
pupils clicking at once per app worker; load tests gave about 45 pages a second for each). From Armenia these are 55–75 ms away.

Give the app a server of its own. `setup.sh` changes the firewall and needs ports 80 and 443, so never
run it (or `Deploy.bat`) on a server that already hosts another site.

Recommended: **Hetzner Cloud CX33** (4 cores, 8 GB, 80 GB, 20 TB traffic). December 2026 price: €8.99
a month before VAT, plus about €0.50 for IPv4; billed by the hour, no contract. In the
[Hetzner console](https://console.hetzner.cloud) make a project, press **Add Server** and choose:

- Location: Germany or Finland
- Image: **Ubuntu 24.04**
- Type: Cost-Optimized, **CX33**
- Networking: IPv4 + IPv6
- SSH key: add yours if you have one, and you log in without a password. Without a key, Hetzner emails
  the **root password**; log in once with `ssh root@SERVER-IP` before step 3, in case it asks you to
  choose a new one.

The console shows the server's **IP address**.

If CX33 is sold out: **netcup VPS 1000 G12.5** (4 cores, 8 GB, 128 GB). December 2026 price with 19% VAT:
€14.50 a month on a 12-month contract. Choose Ubuntu 24.04, "No preference Europe" and IPv4 + IPv6;
netcup emails the IP address and root password.

## 2. Get a domain and point it at the server

**No domain yet?** Skip this step and use the server's IP address: in `Deploy.bat` press Enter at the
domain question, or run `bash setup.sh SERVER-IP`. The site opens at `https://SERVER-IP` with a valid
certificate (renewed every few days by itself). When you have a domain, do this step and run the
setup again with it. The database and passwords stay, but the IP address then stops opening the site and
pupils have to log in again and save their offline lessons again at the new address.

Buy a domain at any registrar (a `.am` domain at an Armenian registrar, or a `.com`/`.org`
anywhere). In the registrar's DNS settings add:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` (or a sub-name such as `lessons`) | the server's IPv4 address |
| AAAA (optional) | the same name | the server's IPv6 address |

Check it on your computer: `ping lessons.example.am` should show the server's address. This can
take from a few minutes to a few hours.

## 3. Run the setup script

**Windows, one click:** double-click `Deploy.bat` in the project folder. It asks for the server's IP
address, your domain and the root password (not asked if you use an SSH key), then does everything below by itself.

**By hand:** from Windows open **PowerShell** (macOS: Terminal) and log in (with the root password or your SSH key):

```sh
ssh root@SERVER-IP
```

Then, on the server, with your own domain:

```sh
curl -fsSL https://raw.githubusercontent.com/hovchik/lessons/main/deploy/setup.sh -o setup.sh
bash setup.sh lessons.example.am
```

It takes about 10 minutes. At the end it prints the site address and the **admin password**:
save it in a password manager. The admin panel is at `https://your-domain/admin`.

If the domain did not point at the server yet, the script says so and the site still starts;
Caddy gets the HTTPS certificate by itself as soon as the DNS record works.

What the script sets up:

- security updates that install every night, fail2ban against SSH password guessing, a firewall
  that only lets in SSH, HTTP and HTTPS, 2 GB of swap, small Docker logs;
- the app in `/opt/lessons`, with the web address and worker count in `.env` and the secrets in `.env.production`
  (`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `ANTHROPIC_API_KEY`). Running `setup.sh` again keeps them;
- `/etc/cron.d/lessons`: a backup every night at 03:15 Armenian time, and a weekly clean-up of old
  Docker images.

`ADMIN_SESSION_SECRET` signs every login cookie: keep it the same, or everybody is logged out.
After changing `ADMIN_PASSWORD` run `docker compose up -d`; admin sessions are then signed out. The
admin login allows 10 wrong passwords per 15 minutes from one address.

The hint tutor uses the app's own rules until `ANTHROPIC_API_KEY` is filled in (Claude is paid per use; at most
`TUTOR_DAILY_LIMIT` questions a day, 3000 by default). Edit `.env.production` and run `docker compose up -d`.

## 4. Updating to a new version

```sh
ssh root@SERVER-IP
cd /opt/lessons && ./deploy/update.sh
```

It saves `backups/lessons-<date>-<time>-before-update.db`, downloads the new code, rebuilds and restarts.
The site is offline for 30–60 seconds while the new version starts. Pupils, their progress and
lessons edited in the admin panel are kept (the course content is re-seeded on every start).

To update by itself every night when GitHub has a new version, add this line to
`/etc/cron.d/lessons` (only do this if `main` is always ready to go live):

```
30 4 * * * root cd /opt/lessons && ./deploy/update.sh --if-changed >>/var/log/lessons-update.log 2>&1
```

## 5. Backups

Every night `backup.sh` writes `/opt/lessons/backups/lessons-<date>.db` (about 25 MB), checks that
it opens, and keeps 14 days. Log: `/var/log/lessons-backup.log`. A backup on the same server does
not survive losing the server, so keep copies elsewhere too, with one or more of these:

- **Download to your computer** (PowerShell, any time; asks for the root password):
  `scp "root@SERVER-IP:/opt/lessons/backups/*.db" .`
- **Server snapshots** before big changes: Hetzner console → your server → Snapshots (netcup: SCP → your
  server → Snapshots). Hetzner's automatic **Backups** cost 20% of the server price.
- **Automatic off-site copy** with [rclone](https://rclone.org) to cloud storage (Google Drive,
  Backblaze B2, any S3 storage): `apt install rclone`, `rclone config` to add a remote (for
  example `gdrive`), then add `BACKUP_REMOTE=gdrive:lessons-backups` to `/opt/lessons/.env`. Each
  nightly backup is then copied there too, and copies older than 30 days are deleted there.

To put a backup back:

```sh
cd /opt/lessons
./deploy/restore.sh                                    # lists the backups
./deploy/restore.sh backups/lessons-2026-11-23.db
```

The current database is saved first as `lessons-<date>-<time>-before-restore.db`, so a restore can be undone.

## Everyday commands

Run these in `/opt/lessons`:

| Task | Command |
| --- | --- |
| Is it running? | `docker compose ps` |
| App log | `docker compose logs --tail 100 app` |
| Restart | `docker compose restart app` |
| Stop / start | `docker compose stop` / `docker compose up -d` |
| Disk space | `df -h /` and `docker system df` |

If the site shows an error after an update, read the app log first. To go back to the old
version: `update.sh` printed "Now running: <code>" before it updated; run
`git reset --hard <code> && docker compose up -d --build`, then `./deploy/restore.sh` with the
`before-update` backup.

## Using more cores

`WEB_CONCURRENCY` in `.env` sets how many app workers run. `setup.sh` sets it to one less than
the number of cores (3 on a 4-core server, 1 on 2 cores). After a change run `docker compose up -d`. All workers share the
database, live class quizzes included, so a pupil can land on any of them.

## Growing: more pupils than the server can handle

Get a bigger server, not a second one: the database is one file on the server's disk, so two servers
would each have their own pupils. Hetzner prices in December 2026, before VAT:

| Server | Cores / memory | Per month | Pupils clicking at once (estimate) |
| --- | --- | --- | --- |
| CX33 | 4 / 8 GB | €8.99 | 750 |
| CX43 | 8 / 16 GB | €16.49 | 1,700 |
| CX53 | 16 / 32 GB | €29.99 | 3,700 |

Only up to 3 workers were load tested; the larger numbers assume the same speed per worker. It is time
to move when `docker stats` shows the app near its limit in busy hours (100% is one core).

**On Hetzner, resize the same server** (the site is offline for a few minutes):

1. `cd /opt/lessons && ./deploy/backup.sh before-resize`, then `poweroff`.
2. In the console: your server → **Rescale**, pick the bigger type, then start the server. Choose to
   keep the current disk size: the app needs little space, a bigger disk needs its partition enlarged
   by hand, and you could not go back to a smaller type.
3. In `/opt/lessons/.env` set `WEB_CONCURRENCY` to one less than the number of cores, then run
   `docker compose up -d`.

**To move to a new server** (another provider, or the type you want can't be picked under Rescale):

1. Set up the new server as in step 3, with the same domain. It warns that the domain still points at the
   old server; that is expected.
2. On the old server run `docker compose stop caddy`, so nobody's work is lost during the move, then
   `./deploy/backup.sh move`.
3. Copy the backup and the secrets through your computer (PowerShell):

   ```sh
   scp "root@OLD-IP:/opt/lessons/backups/*-move.db" move.db
   scp root@OLD-IP:/opt/lessons/.env.production env.production
   scp move.db root@NEW-IP:/opt/lessons/move.db
   scp env.production root@NEW-IP:/opt/lessons/.env.production
   ```

4. On the new server: `cd /opt/lessons && docker compose up -d && ./deploy/wait-ready.sh && ./deploy/restore.sh move.db`.
   The old admin password works again, and pupils stay logged in.
5. Change the domain's A record (and AAAA, if you made one) to the new address, then run
   `docker compose restart caddy` on the new server so it gets its certificate. Check the site, delete
   `move.db` and `env.production` from your computer, and only then cancel the old server.
