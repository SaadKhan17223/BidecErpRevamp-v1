# BidecERP website

Corporate website and content management system for BidecERP.

One Next.js 16 application serves the public site, the CMS admin at `/admin` and the APIs, backed by PostgreSQL 16. Content is managed in [Payload CMS 3](https://payloadcms.com), which runs inside the same app.

| Status | All 10 phases complete. Deployed on Vercel (staging, `noindex`) from this repository; see [docs/launch-checklist.md](docs/launch-checklist.md) for what remains before bidecerp.com points here. |
| --- | --- |

## Quick start

```bash
cp .env.example .env              # then fill PAYLOAD_SECRET, IP_HASH_SALT (openssl rand -hex 32)
docker compose up -d              # local PostgreSQL, or point DATABASE_URL at your own
pnpm install
pnpm migrate                      # create the schema from src/migrations
pnpm dev                          # http://localhost:3000, CMS at /admin
```

Open `/admin` and create the first user; it automatically becomes **Super Admin**. Then load the site structure:

```bash
pnpm seed                         # 64 drafts (60 pages + 4 case studies from bidecerp.com), menus and redirects; publishes nothing
pnpm content                      # homepage layout and summaries (drafts)
pnpm content:pages                # every internal page (drafts)
```

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Development server. Schema changes sync to the local DB automatically. |
| `pnpm build` / `pnpm start` | Production build and server. |
| `pnpm migrate` | Apply pending migrations (run on every deploy). |
| `pnpm migrate:create <name>` | Generate a migration after changing any collection, global or block. Commit it. |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` after schema changes. |
| `pnpm seed` | Create the approved page structure as drafts and the redirect map. Safe to re-run. |
| `pnpm content` | Write the homepage layout and listing summaries (drafts). Safe to re-run. |
| `pnpm content:pages` | Write every internal page (drafts). Do not re-run once editors are working in the CMS. |
| `pnpm build:models` | Regenerate the optimised 3D model(s) in `public/models`. |
| `pnpm test` | Unit tests plus integration tests against `TEST_DATABASE_URL` (default `bidecerp_test`). |
| `pnpm bootstrap` | First-run setup on an empty database (admin + content); only when `BOOTSTRAP=true`. Runs in the Vercel build. |
| `pnpm vercel-build` | What Vercel runs: migrate, bootstrap, build. |
| `pnpm ci` | Type-check, lint, test and build — what CI runs. |

## Layout

```
src/
  access/        roles and server-side permission checks
  blocks/        page-builder block definitions (no HTML/script blocks)
  collections/   content (factory.ts, content.ts) and system collections
  fields/        shared fields: slug, SEO, links, verification, workflow
  globals/       navigation, footer, site settings
  hooks/         publish guard, verification, audit log, cache revalidation
  lib/           enquiry submission, redirects, URL paths
  migrations/    committed database migrations
  app/(site)/    public website (built from Phase 3)
  app/(payload)/ CMS admin and REST API
  app/api/enquiry, app/next/preview
  proxy.ts       trailing-slash canonicalisation and CMS redirects
scripts/        seed, content, bootstrap, 3D model build
tests/unit, tests/int
docs/
```

## Documentation

- [docs/deployment.md](docs/deployment.md) — Vercel and VPS deployment, domains, rollback, backups
- [docs/cms-guide.md](docs/cms-guide.md) — how editors and publishers use the CMS
- [docs/qa-report.md](docs/qa-report.md) — final QA results and known limitations
- [docs/launch-checklist.md](docs/launch-checklist.md) — everything to do before and after go-live
- [docs/environment.md](docs/environment.md) — every environment variable
- [docs/cms-permissions.md](docs/cms-permissions.md) — roles, publishing workflow, verification rules
- [docs/architecture.md](docs/architecture.md) — technical decisions and how requests flow
- [docs/design-system.md](docs/design-system.md) — tokens, contrast, type, layout and components
- [docs/experience.md](docs/experience.md) — opening sequence, 3D scenes, performance and accessibility rules
- [docs/content.md](docs/content.md) — what each page's content is based on and what must happen before publishing
- [docs/seo.md](docs/seo.md) — metadata, structured data, sitemap, robots and llms.txt
- [docs/performance.md](docs/performance.md) — Core Web Vitals, Lighthouse scores and the responsive sweep
