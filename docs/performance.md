# Responsiveness and performance report

Production build, 12 December 2026. Unrestricted pages published in a test database so they could be measured anonymously, as visitors and crawlers see them.

## Core Web Vitals targets

| Metric | Target | Mobile (applied throttling) | Desktop |
| --- | --- | --- | --- |
| Largest Contentful Paint | ≤ 2.5 s | 1.5–1.7 s | 0.6–0.7 s |
| Cumulative Layout Shift | ≤ 0.1 | 0–0.001 | 0 |
| Interaction (INP proxy: Total Blocking Time) | ≤ 200 ms INP | TBT 120–290 ms; measured INP 56 ms (menu open) | TBT 0 ms |

Mobile = Lighthouse 12 mobile profile: 4× CPU slowdown, 1.6 Mbps, 150 ms RTT, applied by the browser (`--throttling-method=devtools`).

## Lighthouse scores

| Page | Mobile perf (applied) | Mobile perf (simulated) | Desktop perf | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- | --- | --- |
| Home (opening + 3D) | 91 | 92 | 97 | 100 | 96 | 100 |
| ERP implementation (service) | 99 | 94 | 100 | 100 | 96 | 100 |
| Real Estate ERP overview | 98 | 93 | 100 | 100 | 96 | 100 |
| Industry: Healthcare | 98 | 95 | 100 | 100 | 96 | 100 |
| Contact | 97 | 95 | 100 | 100 | 96 | 100 |

**Simulated vs applied.** Lighthouse's default "simulated" mode estimates mobile timings and reports 2.9–3.2 s LCP here. Most of the gap is an artefact of testing on `http://localhost`: Chrome's HTTPS-Upgrades feature first tries `https://`, and the simulation charges that internal redirect about 600 ms. It cannot occur on the live HTTPS site. Applied throttling measures what the throttled browser actually did.

**Best practices 96** is the missing favicon (a 404 in the console). It is resolved once a square logo mark is supplied.

**Home Speed Index (3.9 s mobile)** reflects the 2.4 s opening sequence covering the page by design. LCP, CLS and interaction are unaffected, and the sequence is skipped on repeat visits and for reduced motion.

## Improvements made in this phase

| Change | Effect |
| --- | --- |
| On phones and modest hardware, the hero's 3D engine loads after the first scroll, touch or key press (drawn poster until then) | Home mobile TBT 1,320 ms → ~100–290 ms; simulated score 65 → 92 |
| Enquiry-form options moved out of the validation module | Removed ~35 KB of zod from every page's bundle |
| Motion loaded lazily (`LazyMotion`) | Animation features load only where used |
| GSAP loaded only when the scroll story is within one screen | No scroll library on first load |
| DM Sans switched from the 64 KB variable font to two static weights (28 KB) | −36 KB of fonts on every page |
| Stylesheet inlined into the HTML | No render-blocking CSS request |
| HSTS sent only over HTTPS | Correct header behaviour; no local redirect |

Checked and rejected: `font-display: optional` made no measurable difference to LCP, so `swap` was kept to protect brand typography.

## Responsive sweep

Every page type at 360, 390, 430, 768, 1024, 1366 and 1920 px, plus Arabic (right-to-left) at 360, 768 and 1366 px: **158 page loads, zero findings** for horizontal overflow, clipped text, text below 12 px, touch targets below 24 × 24 px (WCAG 2.5.8; inline text links exempt), JavaScript errors and Content-Security-Policy violations. Breadcrumb links, the consent checkbox and the preview link were enlarged to meet the target size during the sweep.

## Bundle

About 192 KB of JavaScript transferred per page (framework, router, CMS-driven navigation and components). three.js and React Three Fiber (~240 KB) load only for pages with 3D, after the content is visible.
