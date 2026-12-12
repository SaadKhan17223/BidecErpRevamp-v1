# Search and AI discoverability

Everything here is generated from published CMS content and refreshed when content is published (cache tags). No ranking or AI-indexing outcome is promised: these are the technical foundations search engines and AI assistants document.

## What each page provides

| Item | Where it comes from |
| --- | --- |
| Title and description | Page SEO fields, falling back to the title and summary. Audited unique across the site |
| Canonical URL | The page's own preserved URL, or the editor's override |
| Language alternates (`hreflang`) | English ↔ Arabic pairs, added only once "Publish the Arabic site" is ticked |
| Open Graph and Twitter card | Editor-chosen image, or a branded 1200 × 630 image generated at `/og` (signed parameters, so it cannot be abused) |
| Robots | `noindex` for thank-you, editor-flagged pages and empty listing pages (blog, case studies with nothing published) |
| Breadcrumbs | Visible trail plus `BreadcrumbList` structured data |
| Semantic HTML | One `<h1>`, no skipped heading levels, landmarks, all text in server-rendered HTML (verified with JavaScript off) |

## Structured data (JSON-LD)

| Page type | Types |
| --- | --- |
| Every page | `Organization` (contact details only when "confirmed" in Site settings), `WebSite` |
| Services, Odoo services | `Service`, `FAQPage` |
| Platforms | `Service` (BidecERP's service for that platform), `FAQPage`. No partner claims |
| Real Estate ERP overview / modules | `SoftwareApplication` (module `isPartOf` the product), `FAQPage`. No prices, ratings or reviews |
| Industries | `WebPage` about the industry |
| Case studies | `Article` |
| Blog posts | `BlogPosting` with author and dates |
| Contact | `ContactPage` |
| FAQ blocks anywhere | `FAQPage` |

## Site files

- `/sitemap.xml`: every published, indexable page with last-modified date; Arabic alternates when public.
- `/robots.txt`: all crawlers, including AI search and assistant crawlers, may read the public site; admin, API, preview and internal routes are excluded. To block a specific AI crawler, add a rule in `src/app/robots.ts`.
- `/llms.txt`: a Markdown index of the published site for AI assistants (llmstxt.org proposal): site summary, then every section with links and one-line summaries.

## Audit (12 Dec 2026, production build, unrestricted pages published in a test database)

33 sitemap pages crawled anonymously: all HTTP 200, unique titles and descriptions, correct canonicals, valid JSON-LD on every page, one H1 and no skipped heading levels, sharing images served, 35 internal links checked with none broken, substantial text without JavaScript. Module, platform and case-study pages were checked the same way in preview.
