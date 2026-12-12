# Architecture

Decisions and their reasons are recorded in the Phase 1 audit and architecture plan. This file describes how the code implements them.

## Request flow

```
visitor ──► proxy.ts ──► (site) routes ──► Payload local API ──► PostgreSQL
              │  adds trailing slash (308)
              │  applies CMS redirects (301/302) and retirements (410), 60 s cache
              ▼
editor  ──► /admin (Payload) ──► collections + hooks ──► PostgreSQL
                                     │ publishGuard, verification, audit log
                                     └► revalidateTag(collection, collection:slug, sitemap)
```

- **Rendering.** Public pages will be statically generated and tagged by document (Phase 5–7). Publishing, unpublishing, deleting or a scheduled publish invalidates only the affected tags, so changes appear without a deploy.
- **Drafts.** `/next/preview?path=…` enables Next.js draft mode for signed-in CMS users only and accepts relative paths only.
- **URLs.** `src/lib/paths.ts` is the single map from collection + slug to public URL. Live URLs are preserved; English stays at the root and Arabic, when approved, lives under `/ar/`.
- **Scheduled publishing.** Payload's job queue. Serverless: Vercel Cron calls `/api/payload-jobs/run` with `CRON_SECRET`. VPS: `JOBS_AUTORUN=true`.

## Data model

18 collections and 3 globals (`src/collections`, `src/globals`):

- Content (drafts, versions, scheduling, localisation, SEO, review workflow): Pages, Services, Platforms, Odoo services, Real Estate ERP modules, Industries, Case studies, Articles.
- Supporting: Categories, Tags, Authors, Team members, Media, Private documents, Enquiries, Redirects, Users, Audit log.
- Globals: Navigation, Footer, Site settings.

The 17 page-builder blocks are in `src/blocks`. There is no block that accepts HTML or script.

## Database migrations

Development syncs the schema automatically. Every other environment uses committed migrations:

1. Change a collection, global, field or block.
2. `pnpm migrate:create <description>` and `pnpm generate:types`.
3. Commit both. CI fails if the schema and migrations disagree.
4. Deploy runs `pnpm migrate` before the new version serves traffic.

The initial migration creates about 490 tables. That is expected: Payload stores each block type, localised field and version history in its own relational table.

## Security

- All permissions are server-side; see `docs/cms-permissions.md`.
- Sessions: HTTP-only cookies, `SameSite=Lax`, `Secure` in production, 8-hour expiry, lockout after 5 failed logins for 15 minutes.
- CSRF and CORS restricted to `NEXT_PUBLIC_SERVER_URL`. GraphQL is disabled.
- Enquiries: schema validation, honeypot, optional Turnstile, same-origin check, 20 KB body limit, 3 submissions per IP per 10 minutes, IP stored only as a salted hash, original submission read-only.
- Security headers in `next.config.ts`: Content Security Policy on public pages (self-hosted everything; only Cloudflare Turnstile and the YouTube/Vimeo embed hosts allowed), HSTS over HTTPS, nosniff, frame options, referrer and permissions policy. If analytics is added later, its domain must be added to the policy.
