# CMS guide for editors

The CMS is at **`/admin`** on the website (for example `https://bidecerp.com/admin`). Everything visitors see — pages, menus, footer, contact details, redirects — is edited here. No code changes are needed for content.

Who can do what is in [cms-permissions.md](cms-permissions.md). In short: **Editors** write and save drafts, **Publishers** approve, verify and publish, **Admins** manage people and settings.

## Signing in and your account

- Sign in with your email and password. Use **Forgot password** if needed (requires email to be configured).
- Change your password under your account (top right). Use a password manager; accounts lock after repeated failed attempts.
- New colleagues: an Admin creates them under **Users** and gives them the lowest role that lets them do their job.

## Where things are

| Sidebar group | What is in it |
| --- | --- |
| **Website** | Pages, Navigation, Footer |
| **Solutions** | Services, ERP platforms, Odoo services, Real Estate ERP modules, Industries |
| **Proof** | Case studies |
| **Insights** | Articles, categories, tags, authors |
| **Company** | Team members |
| **Library** | Media (public images, video, 3D posters) and Private documents (consent forms, evidence) |
| **Leads** | Enquiries from the website form |
| **SEO** | Redirects |
| **Administration** | Users, Site settings, Audit log |

## Editing a page

1. Open the document. Tabs across the top: **Content**, **Page builder** (on pages), **Relationships** (where used) and **SEO**. Review status, verification and missing-content notes are in the right-hand sidebar.
2. Change text in place. Drafts **autosave**; the live page does not change until it is published.
3. Click **Preview** (or **Live preview** for a side-by-side view) to see the draft on the real site. A bar at the top of the preview reminds you it is a draft; **Exit preview** returns to the live view.
4. When ready, set **Review status → Submitted for review** in the sidebar. A Publisher then approves and publishes, or sets *Changes requested* with notes.

### Page builder

Pages are built from sections ("blocks"): hero, text, image and text, full image, video, 3D scene, feature list, statistics, process, case-study showcase, testimonials, FAQ, call to action, related links, logo strip, Real Estate module explorer, comparison and collection lists.

- **Add**: the add button at the bottom of the block list, or the + between blocks. **Reorder**: drag the handle. **Hide** a block without deleting it: tick *Hidden*.
- Section numbers (01, 02 …) and light/alternate/dark backgrounds are automatic. Override a background with *Tone* only when needed.
- Sections that list content (services, modules, case studies …) disappear by themselves while nothing in them is published, and reappear when something is.
- There are no "raw HTML" blocks by design: everything stays on-brand, accessible and safe.

### Images

- Upload under **Media**. Always fill **Alt text**: describe what the picture shows (leave it as `""` only for purely decorative images). Add **Credit** for anything not owned by BidecERP.
- Upload large originals (at least 2400 px wide for full-width images); the site creates the smaller sizes and modern formats automatically.
- Use only images BidecERP has the rights to.

### Links

Choose **Internal** to link to another page in the CMS (the link updates itself if that page's URL changes) or **External** for other websites. Internal links to unpublished pages are hidden from visitors automatically.

## Publishing (Publishers)

- **Publish**: *Publish changes*. The live page updates within seconds.
- **Schedule**: next to Publish, choose *Schedule publish* (or unpublish) and a date/time. On the current Vercel Hobby plan scheduled jobs run once a day at 06:00 Riyadh time; on Pro they run every 5 minutes.
- **Unpublish**: removes the page from the site and sitemap; the content stays as a draft.
- **Roll back**: **Versions** tab → pick a version → *Restore*. Then publish.

### Items that must be verified before publishing

ERP platforms, Real Estate ERP modules, case studies and team members cannot be published until a Publisher opens **Verification**, sets **Verified** and records the evidence (what was checked, by whom, with a link or private document). The CMS blocks publishing otherwise. The red **Missing content** panel in preview lists what each draft still needs.

Current state: platforms, the 12 modules, the 4 case studies and the privacy/terms pages are drafts waiting for this step. See [content.md](content.md) for what to check on each.

## Navigation, footer and site settings

- **Navigation** (Website): header menu groups and their links, and the header button. Publish after changes.
- **Footer**: footer columns, statement and legal links.
- **Site settings**: contact email, phone and address (tick *Confirmed* once they are correct — only then are they used in search-engine data), social links, the closing call-to-action shown at the bottom of inner pages, enquiry notification emails and optional CRM webhook, and **Arabic public** (keep off until Arabic content is written).

## Arabic content

Switch the locale (top of each document) to **العربية** and write the Arabic version of each field. Untranslated fields fall back to English. The Arabic site at `/ar/` stays hidden from visitors until **Site settings → Arabic public** is turned on; editors can always preview it.

## Enquiries

Every website enquiry is stored under **Enquiries** and (once email is configured) emailed to the addresses in Site settings. Sales Managers see enquiries assigned to them. Set **Status** and **Assignee** as you work through them. Submitted details cannot be edited, so the record stays accurate.

## Redirects

When a page's URL changes or a page is removed, add a **Redirect**: from the old path to the new page (301 permanent, 302 temporary) or mark it **410 Gone** for content removed for good. Changes apply within a minute.

## SEO tab

Each document has an SEO title (keep under 60 characters), description (under 155), optional social image, and a *No index* switch for pages that should not appear in search results. Leave the title empty to use the page title. The sitemap, structured data and social preview images are generated automatically.
