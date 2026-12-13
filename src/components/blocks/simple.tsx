import Image from 'next/image'

import { Accordion } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { Callout, PullQuote, Statistic } from '@/components/ui/Editorial'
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
      {block.layout === 'annotated' ? (
        <div className="relative mt-16">
          <FracturedPlan className={cx('pointer-events-none absolute inset-0 hidden h-full w-full md:block', ctx.tone === 'dark' ? 'text-paper/10' : 'text-ink/10')} />
          <ol className="relative [display:grid] gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <Reveal as="li" key={item.id ?? i} delay={(i % 3) * 90}>
                <Callout index={String(i + 1)} title={item.title} tone={dark(ctx)}>
                  {item.description}
                </Callout>
              </Reveal>
            ))}
          </ol>
        </div>
      ) : block.layout === 'columns' ? (
        <ul className="mt-16 [display:grid] gap-px bg-rule-strong md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.id ?? i} className={cx('p-8', ctx.tone === 'alt' ? 'bg-canvas-alt' : ctx.tone === 'dark' ? 'bg-cinema' : 'bg-canvas')}>
              <h3 className="text-h4">{item.title}</h3>
              {item.description && <p className="mt-3 text-small text-ink-muted">{item.description}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-16">
          <IndexList tone={dark(ctx)} items={items.map((item, i) => ({ id: item.id ?? String(i), title: item.title, description: item.description }))} />
        </div>
      )}
      {block.aside && <p className={cx('mt-12 max-w-2xl text-lead', ctx.tone === 'dark' ? 'text-paper' : 'text-ink')}>{block.aside}</p>}
    </>
  )
}

/** Decorative floor plan whose walls do not meet: the "fragmented" business. */
function FracturedPlan({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 600" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M20 20H380M420 20H780M830 20H1180M20 20V250M20 300V580M20 580H560M610 580H1180M1180 20V280M1180 330V580" />
      <path d="M400 20V200M400 260V420M800 60V300M800 350V580M20 300H300M350 300H700M760 300H1180" strokeDasharray="6 8" />
    </svg>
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
      <ol className="relative mt-20 [display:grid] gap-y-12 md:grid-cols-2 md:gap-x-8 lg:grid-cols-4 xl:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]" style={{ '--steps': steps.length } as React.CSSProperties}>
        <span aria-hidden="true" className={cx('absolute inset-x-0 top-[0.4375rem] hidden h-px xl:block', t === 'light' ? 'bg-ink' : 'bg-paper')} />
        {steps.map((step, i) => (
          <Reveal as="li" key={step.id ?? i} delay={i * 70} className="relative ps-8 xl:ps-0 xl:pt-10">
            <span aria-hidden="true" className={cx('absolute start-0 top-1 size-3.5 rotate-45 border xl:top-0', t === 'light' ? 'border-ink bg-canvas' : 'border-champagne bg-cinema')} />
            <p className={cx('label', t === 'light' ? 'text-accent-ink' : 'text-accent')}>{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 text-h4">{step.title}</h3>
            {step.description && <p className={cx('mt-2 text-small', t === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>{step.description}</p>}
          </Reveal>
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
    <div className="grid-page items-end gap-y-10 py-4">
      <div className="col-span-full lg:col-span-8">
        {block.eyebrow && <Eyebrow index={ctx.index} tone={dark(ctx)}>{block.eyebrow}</Eyebrow>}
        <h2 id={ctx.headingId} className="mt-6 text-display">
          {block.heading}
        </h2>
      </div>
      <div className="col-span-full lg:col-span-4">
        {block.body && <p className={cx('text-lead', ctx.tone === 'dark' ? 'text-paper-muted' : 'text-ink-muted')}>{block.body}</p>}
        <div className="mt-8">
          <Actions primary={block.primaryCta} secondary={block.secondaryCta} ctx={ctx} size="lg" />
        </div>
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
