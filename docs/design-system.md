# Design system

Reference page: `/design-system/` (development, or production in CMS preview). Source: `src/styles/globals.css`, `src/components/ui`, `src/components/layout`.

## Principles

- **Drafting, not cards.** Hairline rules, numbered indexes, annotated callouts and mono labels replace rounded cards and gradients.
- **Light first, dark for emphasis.** The canvas is `#F7F7F2`; `#171D1A` is used for the header, footer and selected cinematic sections.
- **The logo is never altered.** The supplied logo is white-only, so it always sits on `#171D1A` (header, footer, opening scene). If an approved dark version is supplied later, add it in Site settings → Logos.
- **Nothing depends on hover.** Every hover effect also appears on keyboard focus, and touch devices see the resting state.

## Colour and contrast

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| `canvas` / `canvas-alt` / `cinema` | #F7F7F2 / #ECEDE8 / #171D1A | Surfaces | — |
| `ink` | #202522 | Text on light | 14.5:1 |
| `ink-muted` | #5F6764 | Small secondary text | 5.4:1 (4.9 on alt) |
| `ink-soft` | #737B78 | SRS grey: large text, form borders | 4.0:1 |
| `accent-ink` | #4E7363 | Accent text and links on light | 4.9:1 |
| `accent` | #729B88 | Graphics; text on dark only | 5.5:1 on cinema |
| `champagne` | #D8C6A1 | Highlights on dark | 10.2:1 on cinema |
| `paper` / `paper-muted` | #F7F7F2 / #9AA39F | Text on dark | 15.9 / 6.6:1 |

`ink-muted` and `accent-ink` were added because the SRS secondary grey and accent green are below the WCAG AA 4.5:1 minimum for small text on the light canvas.

## Type

Manrope (headings, interface), DM Sans (body), IBM Plex Mono (labels), IBM Plex Sans Arabic (all Arabic text). All are self-hosted. Sizes are fluid between 360px and 1440px: `text-display`, `text-h1`–`text-h4`, `text-lead`, `text-body`, `text-small`, `.label`.

## Layout

- `container-page`: max 1440px with fluid gutters. `grid-page`: 4, 8 and 12 columns at under 768, 768 and 1024px.
- Section rhythm: `--spacing-section` (80–176px) and `--spacing-section-sm`.
- Header: full desktop navigation from 1280px; below that a full-screen menu. The call-to-action button stays in the header from 768px.
- RTL: logical properties (`ms-`, `ps-`, `start-`) throughout; arrows flip automatically.

## Components

`Button`, `ArrowLink`, `Eyebrow`, `Section` / `SectionHeading`, `IndexList`, `Callout`, `Statistic` (source required), `PullQuote`, `Tag`, `Accordion` (native `<details>`), `Tabs` (WAI-ARIA, arrow keys), `Field` / `Input` / `Textarea` / `Select` / `Checkbox`, `Breadcrumbs`, `PlaceholderNotice` (preview only), `Header` / `HeaderNav` (mega-menu, mobile dialog), `Footer`, `PreviewBar`.
