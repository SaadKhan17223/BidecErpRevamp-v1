# Environment variables

Validated at start-up by `src/env.ts`; the app refuses to start with an invalid configuration. Never commit `.env`. Only variables prefixed `NEXT_PUBLIC_` reach the browser.

| Variable | Required | Example | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SERVER_URL` | Yes | `https://bidecerp.com` | Public base URL without trailing slash. Canonical URLs, previews, CORS and CSRF. On Vercel it falls back to the project's production domain if unset. |
| `DATABASE_URL` | Yes | `postgresql://user:pass@host:5432/bidecerp` | PostgreSQL 16 connection. Use SSL (`?sslmode=require`) for hosted databases. Added automatically by the Neon integration on Vercel (`POSTGRES_URL` is accepted as a fallback). |
| `PAYLOAD_SECRET` | Yes | 64 hex chars | Signs CMS sessions. Rotating it signs everyone out. |
| `IP_HASH_SALT` | Production | 32 hex chars | Salt for the one-way hash of visitor IPs used for enquiry rate limiting. Raw IPs are never stored. |
| `CRON_SECRET` | Serverless | 48 hex chars | Bearer token a scheduler sends to `/api/payload-jobs/run`, which executes scheduled publish/unpublish. `vercel.json` configures Vercel Cron daily (Hobby plan limit); use `*/5 * * * *` on Pro. |
| `JOBS_AUTORUN` | VPS | `true` | On a long-running server, run scheduled jobs in-process every minute instead of using a cron. |
| `DB_PUSH` | No | `false` | Development only. Disables automatic schema sync so migrations can be tested locally. |
| `TURNSTILE_SECRET_KEY` | Recommended | — | Cloudflare Turnstile server key. When set, enquiries without a valid token are rejected. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | With the above | — | Turnstile site key for the form widget (Phase 6). |
| `BLOB_READ_WRITE_TOKEN` | Vercel | — | Added automatically when a Vercel Blob store is connected. Media and private documents are stored there (ignored if `S3_BUCKET` is set). |
| `S3_BUCKET` | VPS / confidential files | `bidecerp-media` | S3-compatible storage; takes precedence over Blob. With neither, files go to local disk (development or a single permanent server only). |
| `S3_REGION` | With S3 | `me-central-1` / `auto` | Bucket region (`auto` for Cloudflare R2). |
| `S3_ENDPOINT` | Non-AWS S3 | `https://<id>.r2.cloudflarestorage.com` | Custom endpoint for R2, Spaces, MinIO. |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | With S3 | — | Credentials scoped to the one bucket. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Production | `smtp.resend.com`, `465` | Outgoing mail for enquiry notifications. Empty = emails logged to console. |
| `EMAIL_FROM` | No | `website@bidecerp.com` | Sender address; must be authorised (SPF/DKIM) on the sending domain. |
| `SITE_INDEXABLE` | At launch | `true` | Unset (staging): every response is `noindex` and `robots.txt` blocks crawlers. Set to `true` only on the final domain. |
| `BOOTSTRAP` | First deploy | `true` | Enables `scripts/bootstrap.ts` during the build: creates the first admin and the initial content on an empty database. Remove afterwards. |
| `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_PASSWORD` | First deploy | — | The first Super Admin's sign-in. Change the password after first sign-in, then remove both. |
| `BOOTSTRAP_PUBLISH` | No | `false` | Set to `false` to bootstrap content as drafts only. |
| `TEST_DATABASE_URL` | Tests | `postgresql://…/bidecerp_test` | Database the integration tests wipe and rebuild. Never point this at real data. |

Notification recipients and the optional CRM webhook are set by an Administrator in **Site settings → Enquiries**, not in the environment.
