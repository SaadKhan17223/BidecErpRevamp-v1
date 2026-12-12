# QA report

Final pass, 12 December 2026, on a production build against a freshly bootstrapped database (the same steps the Vercel build runs: migrate → bootstrap → build). Detailed performance figures are in [performance.md](performance.md).

## Summary

| Area | Result |
| --- | --- |
| Automated tests | 58 / 58 pass (unit + integration against PostgreSQL) |
| Type-check, lint | Clean |
| Fresh-install rehearsal | Migrations, admin creation, structure + content, 33 pages published, build: all succeed in about one minute |
| Published pages | 32 URLs in the sitemap, all 200 |
| Internal links | 37 distinct links across all published pages; none broken; links to unpublished pages are not rendered |
| Responsive | 158 page loads (English 20 pages × 7 widths from 360 to 1920 px, Arabic 6 × 3): no horizontal scroll, clipped text, overlaps or console errors |
| Accessibility | axe-core: no violations; Lighthouse accessibility 100 on all tested pages |
| Performance | Mobile LCP 1.5–1.7 s, CLS ≤ 0.001, desktop 97–100 |
| SEO | Lighthouse SEO 100; valid JSON-LD; canonical, hreflang and sitemap verified; content readable without JavaScript |
| Security | CSP and security headers on the site; CMS permissions enforced server-side; enquiry endpoint rate-limited, same-origin and size-limited; staging is `noindex` |

## What was tested

### CMS and permissions (integration tests)

- Each of the 7 roles can do exactly what [cms-permissions.md](cms-permissions.md) says and nothing more, including through the API.
- Editors cannot publish or unpublish; only Publishers can approve reviews and queue scheduled publishing.
- Platforms, modules, case studies and team members cannot be published without verification.
- Authors see and edit only their own drafts; Sales Managers only their assigned enquiries.
- Admins cannot edit or delete Super Admins; nobody can change their own role.
- Versions restore correctly; publishing writes an audit entry; anonymous users never receive drafts.
- Enquiries: schema validation, honeypot, rate limit, read-only submissions.

### Public site

- Every template renders: home, directories, service, Odoo service, platform, module, industry, case study, article, about, contact, thank-you, legal, 404 (English and Arabic).
- Preview mode shows drafts and the "Missing content" panel; visitors never see either.
- Sections that list content hide themselves when nothing in them is published (verified on the home and Real Estate ERP pages of the fresh install).
- Enquiry form: client and server validation, success redirect, stored record, notification path.
- Redirects: the 13 legacy URLs, trailing-slash canonicalisation, 410 handling.
- The opening sequence plays once per session and is skipped with reduced motion; 3D scenes fall back to drawn posters without WebGL.
- First-run safety: with an admin already created, `/admin/create-first-user` redirects to sign-in.

## Known limitations

| Item | Impact | Resolution |
| --- | --- | --- |
| No favicon | Browser tab shows a default icon; Best Practices 96 | Supply a square logo mark |
| Platforms, 12 modules, 4 case studies are drafts | Their pages and the module explorer / case-study sections are hidden | Publisher verifies each item in the CMS |
| Privacy policy and terms are drafts with placeholders | Not linked from the form or footer until published | Legal review |
| Arabic content not written | `/ar/` stays hidden (interface is ready and tested) | Write translations, then enable *Arabic public* |
| Arabic social-preview images use the Latin font | Arabic titles would render incorrectly in OG images | Add an Arabic font file to `src/assets/og` before enabling Arabic |
| Scheduled publishing runs daily on Vercel Hobby | Scheduled items go live at the next 06:00 Riyadh run | Pro plan for 5-minute precision |
| Email and Turnstile not configured | Enquiries are stored but not emailed; no bot challenge (honeypot and rate limit still apply) | Set `SMTP_*` and Turnstile keys |
| Blob storage is public | Private documents rely on unguessable URLs | Use S3 with signed URLs for confidential files |

## Not tested here

- Real-device testing on iOS Safari and Android Chrome (emulated widths and touch were tested in Chromium only).
- Load testing beyond single-user measurements.
- Email delivery (no SMTP credentials).
- The production domain's DNS, TLS and Search Console setup (see [launch-checklist.md](launch-checklist.md)).
