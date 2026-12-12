# Launch checklist

Work through this before pointing bidecerp.com at the new site. Owner in brackets.

## Content (BidecERP)

- [ ] Review the wording of every published page (services, Odoo, industries, about, contact).
- [ ] ERP platforms: confirm BidecERP actively delivers each one; verify and publish, or delete those it does not. No partner status unless there is a public listing.
- [ ] Real Estate ERP modules: check every feature against the shipped product, add screenshots, verify and publish. Then the home page's module explorer appears.
- [ ] Case studies: confirm project, figures and permission to publish; add challenge and approach; verify and publish (or keep hidden).
- [ ] About page: add founding year, team and office details if wanted.
- [ ] Site settings: confirm email, phone and address and tick *Confirmed*.
- [ ] Privacy policy and terms: complete the bracketed sections with legal advice, then publish.
- [ ] Supply a square logo mark for the favicon and app icons.

## Technical (developer)

- [ ] Remove the `BOOTSTRAP*` environment variables; change the bootstrap admin password.
- [ ] Create named accounts for each team member with the lowest role they need; no shared logins.
- [ ] Configure SMTP (`SMTP_*`, `EMAIL_FROM` with SPF/DKIM) and set notification recipients in Site settings; send a test enquiry.
- [ ] Add Cloudflare Turnstile keys.
- [ ] Add a favicon (`src/app/icon.png`, `apple-icon.png`) once the mark is supplied.
- [ ] Decide on the Vercel plan (Pro for 5-minute scheduled publishing and higher limits).
- [ ] Set up a regular database backup (see [deployment.md](deployment.md#backups)).

## Go-live (developer, with DNS access)

- [ ] Lower the DNS TTL a day before.
- [ ] Add `bidecerp.com` and `www.bidecerp.com` in Vercel; update DNS as shown; wait for TLS.
- [ ] Set `NEXT_PUBLIC_SERVER_URL=https://bidecerp.com` and `SITE_INDEXABLE=true`; redeploy.
- [ ] Check: `/robots.txt` allows crawling, `/sitemap.xml` lists bidecerp.com URLs, no `X-Robots-Tag: noindex` header.
- [ ] Open the 13 old URLs and confirm they redirect to the new pages.
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster Tools; request indexing of the home page.
- [ ] Submit a real enquiry and confirm it arrives.
- [ ] Test on a real iPhone and Android phone.

## After launch (first two weeks)

- [ ] Watch Search Console for crawl errors and 404s; add redirects for any old URLs still being requested.
- [ ] Check Core Web Vitals in Search Console once field data appears (about 28 days).
- [ ] Arabic: write translations, add an Arabic OG font, then enable *Arabic public*.
