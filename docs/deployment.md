# Deployment

The site is one Next.js application (public site, CMS admin at `/admin`, APIs) plus a PostgreSQL database and file storage for uploads. It deploys to **Vercel** (the configured default) or to any **VPS/container host** running Node 22.

## Vercel (configured)

Repository: `SaadKhan17223/BidecErpRevamp-v1` → Vercel project `bidecerp-revamp`. Every push to `main` deploys to production; every other branch gets a preview URL. Vercel Authentication protects the `*.vercel.app` URLs, so only signed-in members of the Vercel team can open them until a custom domain is added.

### What the build does

`vercel.json` sets the build command to `pnpm vercel-build`, which runs:

1. `payload migrate` — applies any new migrations in `src/migrations` to the production database. A failed migration fails the deploy, so the live site never runs against the wrong schema.
2. `tsx scripts/bootstrap.ts` — first-run setup, active only while `BOOTSTRAP=true` (see below). On a database that already has content it does nothing.
3. `next build` — builds and pre-renders every published page.

### Services to connect (Project → Storage)

| Service | Why | Variables it adds |
| --- | --- | --- |
| **Neon Postgres** | The CMS database | `DATABASE_URL` (plus `POSTGRES_URL` etc.) |
| **Vercel Blob** (public) | Image and file uploads; Vercel functions have no persistent disk | `BLOB_READ_WRITE_TOKEN` — tick **Add a read-write token env var to this connection** when connecting the store. New connections default to OIDC only (`BLOB_STORE_ID`), which Payload's storage adapter and browser uploads cannot use. |

When connecting Neon, enable **preview branches** if offered, so preview deployments (which also run migrations) get their own copy of the database instead of touching production.

Uploads go straight from the editor's browser to Blob, so files larger than Vercel's 4.5 MB request limit work. Blob stores are public: files in *Private documents* get unguessable names and are listed only to signed-in users, but for confidential material switch to S3 with signed URLs (`S3_*` variables; S3 takes precedence over Blob when set).

### Environment variables

Set in Project → Settings → Environment Variables. Full reference: [environment.md](environment.md).

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SERVER_URL` | `https://<production domain>` (no trailing slash). Change it when the real domain is attached, then redeploy. |
| `PAYLOAD_SECRET` | 64 random hex characters |
| `IP_HASH_SALT` | 32 random hex characters |
| `CRON_SECRET` | 48 random hex characters (Vercel sends it to the cron route automatically) |
| `SITE_INDEXABLE` | Leave **unset** until launch. While unset, every response carries `X-Robots-Tag: noindex` and `robots.txt` disallows everything, so the staging site cannot appear in Google. Set to `true` only on the final domain. |
| `BOOTSTRAP`, `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_PASSWORD` | First deploy only — delete afterwards |
| `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Recommended before launch (spam protection on the form) |
| `SMTP_*`, `EMAIL_FROM` | Needed for enquiry notification emails |

### First deploy (bootstrap)

With `BOOTSTRAP=true` the first build:

- creates the first **Super Admin** from `BOOTSTRAP_ADMIN_EMAIL` / `BOOTSTRAP_ADMIN_PASSWORD` (so the public "create first user" screen is never open on a live URL);
- writes the page structure, redirects, menus and all drafted content;
- publishes the pages that need no verification: home, services, Odoo, industries, Real Estate ERP overview, about, contact and thank-you.

ERP platforms, Real Estate ERP modules, case studies and the legal pages stay **drafts** until a Publisher verifies them (see [cms-guide.md](cms-guide.md)). Sections that list them are hidden automatically while nothing in them is published.

After the first successful deploy: sign in, change the password (Account), then delete the three `BOOTSTRAP*` variables.

### Scheduled publishing

`vercel.json` calls `/api/payload-jobs/run` with Vercel Cron. On the **Hobby** plan crons can run once a day, so it is set to `0 3 * * *` (03:00 UTC, 06:00 Riyadh): a publish scheduled for 10:00 goes live at the next daily run. On **Pro**, change the schedule to `*/5 * * * *` for five-minute precision.

### Custom domain (launch)

1. Project → Settings → Domains → add `bidecerp.com` and `www.bidecerp.com`; follow the DNS records Vercel shows (A/CNAME). Make one the primary and redirect the other.
2. Set `NEXT_PUBLIC_SERVER_URL=https://bidecerp.com` and `SITE_INDEXABLE=true`; redeploy.
3. Submit `https://bidecerp.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

The 13 legacy URL redirects from the old site are in the CMS (**Redirects**) and apply as soon as the domain points here.

### Rollback

Vercel → Deployments → pick the previous good deployment → **Instant Rollback**. Code rolls back instantly; the database does not. Migrations are additive in normal practice; if one must be reversed, run `pnpm payload migrate:down` against the production database from a trusted machine.

Content rollback is per document in the CMS (**Versions** tab → restore).

### Backups

Neon keeps point-in-time history (length depends on the Neon plan). For an independent copy, schedule `pg_dump "$DATABASE_URL" > backup.sql` from a trusted machine or a GitHub Action with the URL stored as a secret. Blob files are not versioned: keep originals of important media.

## VPS or container host

Any host with Node 22, PostgreSQL 16 and HTTPS in front works.

```bash
pnpm install --frozen-lockfile
pnpm migrate
pnpm build
JOBS_AUTORUN=true pnpm start -p 3000      # behind nginx/Caddy with TLS
```

- Use `S3_*` for uploads if the server is replaced or scaled; local disk (`/media`) is fine for a single permanent server but must be backed up.
- `JOBS_AUTORUN=true` runs scheduled publishing in-process every minute, so no cron is needed.
- Run under a process manager (systemd, PM2) and keep Postgres off the public internet.

## Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request: type-check, schema/migration drift check, lint, 58 unit and integration tests against a throwaway Postgres, and a production build. Treat a red CI run as a blocker before merging to `main`.
