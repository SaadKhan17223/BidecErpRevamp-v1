import type { ReactNode } from 'react'

import { RichText } from '@/components/blocks/RichText'
import { Actions } from '@/components/blocks/simple'
import { Accordion } from '@/components/ui/Accordion'
import { Breadcrumbs, type Crumb } from '@/components/ui/Breadcrumbs'
import { Callout, PlaceholderNotice, Tag } from '@/components/ui/Editorial'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { IndexList } from '@/components/ui/IndexList'
import { JsonLd } from '@/components/seo/JsonLd'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import type { Locale } from '@/i18n/config'
import { ui } from '@/i18n/ui'
import { getGlobal } from '@/lib/cms'
import { cx } from '@/lib/cx'
import { pathFor, type RoutableCollection } from '@/lib/paths'
import { breadcrumbLd, graph } from '@/lib/seo'

type Tone = 'light' | 'dark'

/** Page header: breadcrumb trail, technical label, title, summary, optional visual. */
export function PageHeader({
  crumbs,
  locale,
  eyebrow,
  title,
  summary,
  meta,
  aside,
  art,
  tone = 'light',
  path,
}: {
  path?: string
  crumbs: Crumb[]
  locale: Locale
  eyebrow?: string
  title: string
  summary?: string | null
  meta?: ReactNode
  aside?: ReactNode
  /** A signature visual: switches the header to the cinematic split layout. */
  art?: ReactNode
  tone?: Tone
}) {
  if (art)
    return (
      <section className="ph-feature" aria-labelledby="page-title">
        {path && <JsonLd data={graph(breadcrumbLd(crumbs, path))} />}
        <div aria-hidden="true" className="ph-feature__bg">
          <i data-parallax="0.12" />
          <i data-parallax="-0.08" />
        </div>
        <div className="container-page">
          <Breadcrumbs label={ui(locale).breadcrumb} items={crumbs} tone={tone} />
          <div className="ph-feature__grid">
            <div className="ph-feature__copy">
              {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
              <h1 id="page-title" className="mt-6 text-h1">
                {title}
              </h1>
              {summary && <p className="mt-8 max-w-2xl text-lead text-ink-muted">{summary}</p>}
              {meta && <div className="mt-10">{meta}</div>}
            </div>
            <div className="ph-feature__art vz" data-rise="scale">
              {art}
            </div>
          </div>
        </div>
      </section>
    )
  return (
    <Section tone={tone} guides compact labelledBy="page-title">
      {path && <JsonLd data={graph(breadcrumbLd(crumbs, path))} />}
      <Breadcrumbs label={ui(locale).breadcrumb} items={crumbs} tone={tone} />
      <div className={cx('grid-page mt-12 gap-y-10', Boolean(aside) && 'lg:items-end')}>
        <div className={cx('col-span-full', aside ? 'lg:col-span-6' : 'lg:col-span-9')}>
          {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
          <h1 id="page-title" className="mt-6 text-h1">
            {title}
          </h1>
          {summary && <p className={cx('mt-8 max-w-2xl text-lead', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>{summary}</p>}
          {meta && <div className="mt-10">{meta}</div>}
        </div>
        {aside && <div className="col-span-full lg:col-span-6">{aside}</div>}
      </div>
    </Section>
  )
}

/**
 * One "drawing sheet" row: label and heading on the left four columns, content
 * on the right. The repeated rhythm of detail pages.
 */
export function Sheet({ id, index, label, title, tone = 'light', children }: { id: string; index: string; label: string; title?: string; tone?: Tone | 'alt'; children: ReactNode }) {
  const dark = tone === 'dark' ? 'dark' : 'light'
  return (
    <Section tone={tone} labelledBy={`${id}-h`} compact>
      <div className="grid-page gap-y-8">
        <div className="col-span-full lg:col-span-4" data-rise="">
          <Eyebrow index={index} tone={dark}>
            {label}
          </Eyebrow>
          <h2 id={`${id}-h`} className="mt-5 text-h3">
            {title ?? label}
          </h2>
          <span aria-hidden="true" className="sheet-num" data-parallax="0.06">
            {index}
          </span>
        </div>
        <div className="col-span-full lg:col-start-6 lg:col-span-7" data-rise="" style={{ '--rise-i': 1 } as React.CSSProperties}>
          {children}
        </div>
      </div>
    </Section>
  )
}

export const has = (v: unknown): boolean => (Array.isArray(v) ? v.length > 0 : Boolean(v && (typeof v !== 'object' || Object.keys(v as object).length)))
export const richHasText = (v: unknown) => JSON.stringify(v ?? '').includes('"text":"') && !JSON.stringify(v).includes('"text":""')

/** Numbered sheet sections, skipping empty ones, so numbering stays continuous. */
export function Sheets({ sections }: { sections: Array<{ id: string; label: string; title?: string; show: boolean; tone?: Tone | 'alt'; content: ReactNode }> }) {
  // Number and alternate surfaces in a plain loop first, then render.
  const shown = sections.filter((s) => s.show)
  const tones: Array<Tone | 'alt'> = []
  let alt = false
  for (const s of shown) {
    if (s.tone) tones.push(s.tone)
    else {
      tones.push(alt ? 'alt' : 'light')
      alt = !alt
    }
  }
  return (
    <>
      {shown.map((s, i) => (
        <Sheet key={s.id} id={s.id} index={String(i + 1).padStart(2, '0')} label={s.label} title={s.title} tone={tones[i]}>
          {s.content}
        </Sheet>
      ))}
    </>
  )
}

export function Rich({ data, lead = false }: { data: unknown; lead?: boolean }) {
  return <RichText data={data} className={cx('text-ink-muted', lead && '[&_p:first-child]:text-lead [&_p:first-child]:text-ink')} />
}

export function Tags({ items, tone = 'light' }: { items: string[]; tone?: Tone }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t}>
          <Tag tone={tone}>{t}</Tag>
        </li>
      ))}
    </ul>
  )
}

/** A checked list of plain items, in two columns on wide screens. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="[display:grid] gap-x-8 border-t border-rule-strong md:grid-cols-2">
      {items.map((t, i) => (
        <li key={`${t}-${i}`} className="check-row flex gap-4 border-b border-rule-strong py-4" data-rise="" style={{ '--rise-i': i } as React.CSSProperties}>
          <svg aria-hidden="true" viewBox="0 0 20 20" className="check-row__tick">
            <circle cx="10" cy="10" r="9" />
            <path d="M5.8 10.4l2.7 2.7 5.7-6" pathLength={1} />
          </svg>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

export function Callouts({ items }: { items: Array<{ title: string; description?: string | null }> }) {
  return (
    <ol className="[display:grid] gap-x-8 gap-y-10 md:grid-cols-2">
      {items.map((p, i) => (
        <Reveal as="li" key={`${p.title}-${i}`} delay={(i % 2) * 80}>
          <Callout index={String(i + 1)} title={p.title} card>
            {p.description}
          </Callout>
        </Reveal>
      ))}
    </ol>
  )
}

/** Ordered steps on a vertical rule (detail pages); the homepage uses the horizontal construction line. */
export function Steps({ items }: { items: Array<{ title: string; description?: string | null; steps?: Array<{ step: string }> | null }> }) {
  return (
    <ol className="steps-rail relative border-s border-rule-strong ps-8" data-draw="">
      <span aria-hidden="true" className="steps-rail__fill" />
      {items.map((s, i) => (
        <li key={`${s.title}-${i}`} className="relative pb-10 last:pb-0" data-rise="" style={{ '--rise-i': i } as React.CSSProperties}>
          <span aria-hidden="true" className="steps-rail__node absolute -start-[2.4rem] top-1 size-3.5 rotate-45 border border-ink bg-canvas" />
          <p className="label text-accent-ink">{String(i + 1).padStart(2, '0')}</p>
          <h3 className="mt-2 text-h4">{s.title}</h3>
          {s.description && <p className="mt-2 text-ink-muted">{s.description}</p>}
          {s.steps && s.steps.length > 0 && (
            <ol className="mt-4 space-y-2">
              {s.steps.map((x, j) => (
                <li key={j} className="flex gap-3 text-small text-ink-muted">
                  <span className="label mt-0.5 text-ink-muted">{String.fromCharCode(97 + j)}</span>
                  {x.step}
                </li>
              ))}
            </ol>
          )}
        </li>
      ))}
    </ol>
  )
}

export function Faqs({ items }: { items: Array<{ id?: string | null; question: string; answer: string }> }) {
  return <Accordion name="faq" items={items.map((f, i) => ({ id: f.id ?? String(i), title: f.question, content: <p>{f.answer}</p> }))} />
}

type RelDoc = { id: number | string; title?: string | null; slug?: string | null; summary?: string | null; _status?: string | null }

/** Related documents (populated relationship field) as an index, published only unless previewing. */
export function RelatedIndex({ docs, collection, locale, preview }: { docs: unknown; collection: RoutableCollection; locale: Locale; preview: boolean }) {
  const items = (Array.isArray(docs) ? docs : [])
    .filter((d): d is RelDoc => typeof d === 'object' && d !== null && 'slug' in d)
    .filter((d) => preview || d._status === 'published')
    .map((d) => ({ id: String(d.id), title: d.title ?? '', description: d.summary ?? undefined, href: pathFor(collection, d.slug ?? '', locale) }))
  if (!items.length) return null
  return <IndexList items={items} />
}

export const relatedCount = (docs: unknown, preview: boolean) =>
  (Array.isArray(docs) ? docs : []).filter((d) => typeof d === 'object' && d && (preview || (d as RelDoc)._status === 'published')).length

/** Editor-only notes about missing content. */
export function MissingNotes({ notes, locale, preview }: { notes?: Array<{ note: string }> | null; locale: Locale; preview: boolean }) {
  if (!preview || !notes?.length) return null
  return (
    <div className="container-page pt-6">
      <PlaceholderNotice heading={ui(locale).missingContent} notes={notes.map((n) => n.note)} />
    </div>
  )
}

/** The site-wide closing call to action, edited in Site settings. */
export async function ClosingCta({ locale }: { locale: Locale }) {
  const settings = await getGlobal('site-settings', locale)
  const cta = settings.closingCta
  if (!cta?.heading) return null
  return (
    <Section tone="dark" labelledBy="closing-cta" guides>
      <div className="grid-page items-end gap-y-10">
        <div className="col-span-full lg:col-span-8">
          {cta.eyebrow && <Eyebrow tone="dark">{cta.eyebrow}</Eyebrow>}
          <h2 id="closing-cta" className="mt-6 text-h1">
            {cta.heading}
          </h2>
        </div>
        <div className="col-span-full lg:col-span-4">
          {cta.body && <p className="text-lead text-paper-muted">{cta.body}</p>}
          <div className="mt-8">
            <Actions primary={cta.link} ctx={{ locale, tone: 'dark' }} size="lg" />
          </div>
        </div>
      </div>
    </Section>
  )
}
