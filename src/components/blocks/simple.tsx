import Image from 'next/image'

import { Accordion } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { PullQuote, Statistic } from '@/components/ui/Editorial'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { IndexList } from '@/components/ui/IndexList'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/Section'
import { ui } from '@/i18n/ui'
import { JsonLd } from '@/components/seo/JsonLd'
import { faqLd, graph } from '@/lib/seo'
import { resolveLink, type CMSLink } from '@/lib/cms'
import { cx } from '@/lib/cx'
import type { CaseStudy } from '@/payload-types'

import { mediaOf } from './media'
import { RichText } from './RichText'
import type { BlockContext, BlockOf } from './types'

const dark = (ctx: BlockContext) => (ctx.tone === 'dark' ? 'dark' : 'light')

/** Primary/secondary actions from two CMS link groups; unresolved links are dropped. */
export function Actions({ primary, secondary, ctx, size }: { primary?: CMSLink | null; secondary?: CMSLink | null; ctx: Pick<BlockContext, 'locale' | 'tone'>; size?: 'md' | 'lg' }) {
  const p = resolveLink(primary, ctx.locale)
  const s = resolveLink(secondary, ctx.locale)
  if (!p && !s) return null
  const tone = ctx.tone === 'dark' ? 'dark' : 'light'
  return (
    <div className="flex flex-wrap items-center gap-4">
      {p && (
        <Button href={p.href} newTab={p.newTab} tone={tone} size={size}>
          {p.label}
        </Button>
      )}
      {s && (
        <Button href={s.href} newTab={s.newTab} tone={tone} variant="secondary" size={size}>
          {s.label}
        </Button>
      )}
    </div>
  )
}

export function RichTextSection({ block, ctx }: { block: BlockOf<'rich-text'>; ctx: BlockContext }) {
  return (
    <div className="grid-page gap-y-10">
      <div className="col-span-full lg:col-span-4">
        {block.eyebrow && <Eyebrow index={ctx.index} tone={dark(ctx)}>{block.eyebrow}</Eyebrow>}
        {block.heading && (
          <h2 id={ctx.headingId} className="mt-6 text-h2">
            {block.heading}
          </h2>
        )}
      </div>
      <Reveal className={cx('col-span-full lg:col-start-6 lg:col-span-7', ctx.tone === 'dark' ? 'text-paper-muted' : 'text-ink-muted', block.width === 'wide' && 'text-lead')}>
        <RichText data={block.content} className={block.width === 'wide' ? 'max-w-none [&_p:first-child]:text-h3 [&_p:first-child]:font-display [&_p:first-child]:font-medium [&_p:first-child]:text-ink' : ''} />
        <div className="mt-10">
          <Actions primary={block.cta} ctx={ctx} />
        </div>
      </Reveal>
    </div>
  )
}

export function FeatureListSection({ block, ctx }: { block: BlockOf<'feature-list'>; ctx: BlockContext }) {
  const items = block.items ?? []
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} intro={block.intro} tone={dark(ctx)} />
      {block.layout === 'annotated' || block.layout === 'columns' ? (
        <ol className={cx('fcards', block.layout === 'columns' && 'fcards--plain', items.length === 4 && 'fcards--four')}>
          {items.map((item, i) => (
            <li key={item.id ?? i} className="fcard" data-rise="" style={{ '--rise-i': i } as React.CSSProperties}>
              {block.layout === 'annotated' && <span className="fcard__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
              <h3 className="fcard__t">{item.title}</h3>
              {item.description && <p className="fcard__d">{item.description}</p>}
            </li>
          ))}
        </ol>
      ) : (
        <div className="mt-16">
          <IndexList tone={dark(ctx)} items={items.map((item, i) => ({ id: item.id ?? String(i), title: item.title, description: item.description }))} />
        </div>
      )}
      {block.aside && <p className={cx('mt-12 max-w-2xl text-lead', ctx.tone === 'dark' ? 'text-paper' : 'text-ink')}>{block.aside}</p>}
    </>
  )
}

export function StatisticsSection({ block, ctx }: { block: BlockOf<'statistics'>; ctx: BlockContext }) {
  // Only figures a Publisher has verified are ever shown.
  const items = (block.items ?? []).filter((i) => i.verified)
  if (!items.length) return null
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} tone={dark(ctx)} />
      <div className="mt-16 [display:grid] gap-12 md:grid-cols-3">
        {items.map((s, i) => (
          <Statistic key={s.id ?? i} value={s.value} label={s.label} source={s.source} sourceLabel={ui(ctx.locale).source} tone={dark(ctx)} />
        ))}
      </div>
    </>
  )
}

/** Approach as a construction line: stages placed along one rule, like a site programme. */
export function ProcessSection({ block, ctx }: { block: BlockOf<'process'>; ctx: BlockContext }) {
  const steps = block.steps ?? []
  const t = dark(ctx)
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} intro={block.intro} tone={t} />
      <ol className="pcards" style={{ '--steps': steps.length } as React.CSSProperties}>
        {steps.map((step, i) => (
          <li key={step.id ?? i} className="pcard" data-rise="" style={{ '--rise-i': i } as React.CSSProperties}>
            <span className="pcard__dot" aria-hidden="true">{i + 1}</span>
            <h3 className="pcard__t">{step.title}</h3>
            {step.description && <p className="pcard__d">{step.description}</p>}
          </li>
        ))}
      </ol>
    </>
  )
}

export function FaqSection({ block, ctx }: { block: BlockOf<'faq'>; ctx: BlockContext }) {
  return (
    <div className="grid-page gap-y-10">
      <JsonLd data={graph(faqLd((block.items ?? []).map((f) => ({ question: f.question, answer: f.answer }))))} />
      <div className="col-span-full lg:col-span-4">
        {block.eyebrow && <Eyebrow index={ctx.index} tone={dark(ctx)}>{block.eyebrow}</Eyebrow>}
        {block.heading && <h2 id={ctx.headingId} className="mt-6 text-h2">{block.heading}</h2>}
      </div>
      <div className="col-span-full lg:col-start-6 lg:col-span-7">
        <Accordion tone={dark(ctx)} items={(block.items ?? []).map((f, i) => ({ id: f.id ?? String(i), title: f.question, content: <p>{f.answer}</p> }))} />
      </div>
    </div>
  )
}

export function CtaSection({ block, ctx }: { block: BlockOf<'cta'>; ctx: BlockContext }) {
  return (
    <div className="cta-panel" data-rise="scale">
      <div className="cta-panel__text">
        <h2 id={ctx.headingId} className="cta-panel__h">
          {block.heading}
        </h2>
        {block.body && <p className="cta-panel__p">{block.body}</p>}
      </div>
      <div className="cta-panel__act">
        <Actions primary={block.primaryCta} secondary={block.secondaryCta} ctx={{ ...ctx, tone: 'light' }} size="lg" />
      </div>
    </div>
  )
}

export function ImageTextSection({ block, ctx }: { block: BlockOf<'image-text'>; ctx: BlockContext }) {
  const img = mediaOf(block.image)
  return (
    <div className="grid-page items-center gap-y-10">
      <div className={cx('col-span-full lg:col-span-6', block.imagePosition === 'left' && 'lg:order-2 lg:col-start-7')}>
        {block.eyebrow && <Eyebrow index={ctx.index} tone={dark(ctx)}>{block.eyebrow}</Eyebrow>}
        {block.heading && <h2 id={ctx.headingId} className="mt-6 text-h2">{block.heading}</h2>}
        <RichText data={block.content} className="mt-6 text-ink-muted" />
        <div className="mt-8">
          <Actions primary={block.cta} ctx={ctx} />
        </div>
      </div>
      {img && (
        <div className={cx('col-span-full lg:col-span-6', block.imagePosition === 'left' ? 'lg:order-1' : 'lg:col-start-7')}>
          <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
        </div>
      )}
    </div>
  )
}

export function FullImageSection({ block }: { block: BlockOf<'full-image'>; ctx: BlockContext }) {
  const img = mediaOf(block.image)
  if (!img) return null
  return (
    <figure>
      <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="100vw" className="h-auto w-full" />
      {block.caption && <figcaption className="label mt-4 text-ink-muted">{block.caption}</figcaption>}
    </figure>
  )
}

export function VideoSection({ block, ctx }: { block: BlockOf<'video'>; ctx: BlockContext }) {
  const file = mediaOf(block.file)
  const poster = mediaOf(block.poster)
  const embed = block.url ? toEmbed(block.url) : null
  return (
    <figure>
      {block.eyebrow && <Eyebrow index={ctx.index} tone={dark(ctx)}>{block.eyebrow}</Eyebrow>}
      <h2 id={ctx.headingId} className="mt-6 text-h3">{block.title}</h2>
      <div className="mt-8 aspect-video bg-cinema">
        {file ? (
          <video controls preload="none" poster={poster?.src} className="size-full">
            <source src={file.src} />
          </video>
        ) : embed ? (
          <iframe src={embed} title={block.title} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen className="size-full" />
        ) : null}
      </div>
      {block.transcript && (
        <details className="mt-4">
          <summary className="label cursor-pointer text-ink-muted">{ui(ctx.locale).transcript}</summary>
          <p className="mt-3 max-w-[var(--container-prose)] text-small text-ink-muted">{block.transcript}</p>
        </details>
      )}
    </figure>
  )
}

const toEmbed = (url: string) => {
  const yt = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/)
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`
  const vimeo = url.match(/vimeo\.com\/(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?dnt=1`
  return null
}

export function TestimonialsSection({ block, ctx }: { block: BlockOf<'testimonials'>; ctx: BlockContext }) {
  // Only quotes with recorded consent, from verified, published case studies.
  const quotes = (block.source ?? [])
    .filter((c): c is CaseStudy => typeof c === 'object' && c !== null)
    .filter((c) => c.testimonial?.consentConfirmed && c.testimonial.quote && c.testimonial.name && (ctx.preview || c._status === 'published'))
  if (!quotes.length) return null
  return (
    <>
      {block.heading && <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} tone={dark(ctx)} />}
      <div className="mt-16 space-y-20">
        {quotes.map((c) => (
          <PullQuote key={c.id} quote={c.testimonial!.quote!} name={c.testimonial!.name!} role={c.testimonial?.role ?? undefined} tone={dark(ctx)} />
        ))}
      </div>
    </>
  )
}

export function LogoStripSection({ block }: { block: BlockOf<'logo-strip'>; ctx: BlockContext }) {
  const logos = (block.logos ?? []).filter((l) => l.permissionConfirmed).map((l) => ({ ...l, img: mediaOf(l.logo) }))
  if (!logos.length) return null
  return (
    <div>
      {block.heading && <p className="label text-ink-muted">{block.heading}</p>}
      <ul className="mt-8 flex flex-wrap items-center gap-x-12 gap-y-8">
        {logos.map((l) => l.img && (
          <li key={l.id ?? l.name}>
            <Image src={l.img.src} alt={l.name} width={l.img.width} height={l.img.height} className="h-8 w-auto opacity-80 grayscale" sizes="160px" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ComparisonSection({ block, ctx }: { block: BlockOf<'comparison'>; ctx: BlockContext }) {
  const cols = block.columns ?? []
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} tone={dark(ctx)} />
      <div className="mt-12 overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-start text-small">
          <thead>
            <tr className="border-b border-ink">
              <th scope="col" className="label py-4 pe-6 text-start text-ink-muted">
                <span className="sr-only">{ui(ctx.locale).criterion}</span>
              </th>
              {cols.map((c, i) => (
                <th key={c.id ?? i} scope="col" className="py-4 pe-6 text-start font-display font-semibold">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(block.rows ?? []).map((r, i) => (
              <tr key={r.id ?? i} className="border-b border-rule-strong">
                <th scope="row" className="py-4 pe-6 text-start font-display font-semibold">{r.label}</th>
                {(r.cells ?? []).map((cell, j) => (
                  <td key={cell.id ?? j} className="py-4 pe-6 text-ink-muted">{cell.value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note && <p className="label mt-4 text-ink-muted">{block.note}</p>}
    </>
  )
}
