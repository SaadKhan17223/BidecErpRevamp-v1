# Content status and sources

The scripts write everything below as **drafts**. On the first Vercel deploy, `scripts/bootstrap.ts` publishes the areas that need no verification (homepage, services, Odoo, industries, Real Estate ERP overview, about, contact, thank-you). Everything marked "verification required" or "legal review required" stays a draft until a Publisher records evidence or the text is approved.

| Area | Pages | Source of the text | Before publishing |
| --- | --- | --- | --- |
| Homepage | 1 | Approved brief (hero copy), live site facts | Publish once the sections it lists are published |
| Services | 7 + overview | Written descriptions of each service; no customers, figures or guarantees | Review wording; publish |
| Odoo | 8 + hub | Written descriptions; general Odoo facts (editions, apps, API) | Review; publish |
| ERP platforms | 10 + directory | General public facts about each vendor's product | **Verification required**: confirm BidecERP actively delivers each platform. No partner status is claimed |
| Real Estate ERP modules | 12 + overview | **Only** statements from the live module pages (12 Dec 2026). Content copied from other modules (e.g. HR text on Construction, hotel text on Subcontractors), all Odoo FAQs and all lorem ipsum were removed | **Verification required**: check every feature against the shipped product; add screenshots |
| Industries | 10 + directory | Written descriptions of typical industry needs | Review; publish |
| Case studies | 4 + directory | Only the facts on the live homepage, anonymised as there; figures labelled client-reported | **Verification required**: confirm project, figure and permission; add challenge, architecture and approach |
| About | 1 | Facts from the live site only (location, what the company does) | Add history, leadership and team |
| Contact, thank-you | 2 | Written | Publish |
| Privacy policy, terms | 2 | Factual description of what this website does with data; legal sections left as bracketed placeholders | **Legal review required** |
| Blog | listing | No articles exist (the live blog holds only theme demo posts) | Write articles |

Every draft with missing information shows a red "Missing content" panel in preview, listing exactly what is needed. Visitors never see it.

## Regenerating content

`pnpm seed` creates the structure, `pnpm content` writes the homepage and summaries, `pnpm content:pages` writes the internal pages. All three are idempotent and write drafts only. Once editors start working in the CMS, do not re-run the content scripts on that database: they overwrite the fields they manage.
