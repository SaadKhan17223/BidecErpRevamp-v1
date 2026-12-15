import Link from '@/components/ui/Link'
import { caseVisual } from '@/components/visuals'

import { ArrowLink } from '@/components/ui/ArrowLink'
import { PlaceholderNotice, Tag } from '@/components/ui/Editorial'
import { ArrowIcon } from '@/components/ui/icons'
import { IndexList } from '@/components/ui/IndexList'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/Section'
import { ui } from '@/i18n/ui'
import { getCollectionList, resolveLink, type ListItem } from '@/lib/cms'
import { cx } from '@/lib/cx'
import { isRoutable } from '@/lib/paths'

import type { BlockContext, BlockOf } from './types'

const dark = (ctx: BlockContext) => (ctx.tone === 'dark' ? 'dark' : 'light')

function Empty({ ctx, what }: { ctx: BlockContext; what: string }) {
  // Visitors never see an empty section; editors see why it is empty.
  if (!ctx.preview) return null
  return (
    <div className="mt-10">
      <PlaceholderNotice heading={ui(ctx.locale).missingContent} notes={[`No ${what} yet. This section stays hidden on the live site until at least one is published.`]} />
    </div>
  )
}

/** Lists a whole collection: services, platforms, industries, modules or articles. */
export async function CollectionSection({ block, ctx }: { block: BlockOf<'collection'>; ctx: BlockContext }) {
  const items = await getCollectionList(block.source, ctx.locale, block.limit ?? 12)
  if (!items.length && !ctx.preview) return null
  const more = resolveLink(block.link, ctx.locale)
  const t = dark(ctx)

  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} intro={block.intro} tone={t} />
      {/* a list with no visible heading still needs one for screen readers (no jump from h1 to h3) */}
      {!block.heading && <h2 className="sr-only">{block.source.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())}</h2>}
      {!items.length ? (
        <Empty ctx={ctx} what={`published ${block.source.replace('-', ' ')}`} />
      ) : block.layout === 'rail' ? (
        <Rail items={items} tone={t} label={ui(ctx.locale).scrollableList} />
      ) : block.layout === 'split' ? (
        <Split items={items} tone={t} />
      ) : block.layout === 'articles' ? (
        <Articles items={items} tone={t} />
      ) : (
        <div className="mt-16">
          <IndexList tone={t} items={items.map((i) => ({ id: String(i.id), title: i.title, description: i.summary || undefined, href: i.href }))} />
        </div>
      )}
      {more && items.length > 0 && (
        <div className="mt-12">
          <ArrowLink href={more.href} tone={t}>
            {more.label}
          </ArrowLink>
        </div>
      )}
    </>
  )
}

/**
 * Horizontal rail of names set in type, grouped by nothing but order: a
 * reading line across the page. Scrolls with touch, trackpad or keyboard
 * (the list is focusable); the scrollbar is kept for discoverability.
 */
function Rail({ items, tone, label }: { items: ListItem[]; tone: 'light' | 'dark'; label: string }) {
  return (
    <div className="relative mt-16 -me-[var(--spacing-gutter)]">
      <ul tabIndex={0} aria-label={label} className={cx('flex snap-x snap-mandatory overflow-x-auto border-y pb-px [scrollbar-color:var(--color-rule-strong)_transparent] [scrollbar-width:thin] focus-visible:outline-offset-4', tone === 'light' ? 'border-rule-strong' : 'border-rule-dark')}>
        {items.map((item, i) => (
          <li key={item.id} className={cx('w-[78vw] shrink-0 snap-start border-e sm:w-[22rem]', tone === 'light' ? 'border-rule-strong' : 'border-rule-dark')}>
            <Link href={item.href} className="group flex h-full min-h-72 flex-col justify-between gap-10 p-7">
              <div>
                <p className={cx('label', tone === 'light' ? 'text-accent-ink' : 'text-accent')}>
                  {String(i + 1).padStart(2, '0')}
                  {item.meta && <span className={tone === 'light' ? 'text-ink-muted' : 'text-paper-muted'}> · {item.meta}</span>}
                </p>
                <h3 className="mt-6 text-h3">{item.title}</h3>
              </div>
              <div>
                {item.summary && <p className={cx('text-small', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>{item.summary}</p>}
                <ArrowIcon className="mt-6 size-6 transition-transform group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 rtl:group-hover:-translate-x-1.5" />
              </div>
            </Link>
          </li>
        ))}
        <li aria-hidden="true" className="w-[var(--spacing-gutter)] shrink-0 bg-transparent" />
      </ul>
    </div>
  )
}

/** Large typographic list; the summary for the focused or hovered row shows alongside on desktop. */
function Split({ items, tone }: { items: ListItem[]; tone: 'light' | 'dark' }) {
  return (
    <ol className="mt-16 columns-1 gap-x-8 md:columns-2">
      {items.map((item, i) => (
        <Reveal as="li" key={item.id} delay={(i % 4) * 60} className="break-inside-avoid">
          <Link href={item.href} className={cx('group [display:grid] grid-cols-[2.5rem_1fr] items-baseline border-b py-5', tone === 'light' ? 'border-rule-strong' : 'border-rule-dark')}>
            <span aria-hidden="true" className={cx('label', tone === 'light' ? 'text-accent-ink' : 'text-accent')}>{String(i + 1).padStart(2, '0')}</span>
            <span>
              <span className="flex items-center justify-between gap-4 font-display text-h3 font-semibold">
                {item.title}
                <ArrowIcon className="size-5 shrink-0 opacity-40 transition-all group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100 rtl:group-hover:-translate-x-1" />
              </span>
              {item.summary && <span className={cx('mt-2 block text-small', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>{item.summary}</span>}
            </span>
          </Link>
        </Reveal>
      ))}
    </ol>
  )
}

function Articles({ items, tone }: { items: ListItem[]; tone: 'light' | 'dark' }) {
  const [lead, ...rest] = items
  return (
    <div className="mt-16 [display:grid] gap-12 lg:grid-cols-12">
      <Link href={lead.href} className="group lg:col-span-7">
        {lead.meta && <p className="label text-ink-muted">{lead.meta}</p>}
        <h3 className="mt-4 text-h2 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-8">{lead.title}</h3>
        {lead.summary && <p className="mt-4 max-w-xl text-lead text-ink-muted">{lead.summary}</p>}
      </Link>
      <ul className={cx('border-t lg:col-span-5', tone === 'light' ? 'border-rule-strong' : 'border-rule-dark')}>
        {rest.slice(0, 4).map((a) => (
          <li key={a.id} className={cx('border-b', tone === 'light' ? 'border-rule-strong' : 'border-rule-dark')}>
            <Link href={a.href} className="group block py-5">
              {a.meta && <p className="label text-ink-muted">{a.meta}</p>}
              <p className="mt-2 font-display text-h4 font-semibold group-hover:text-accent-ink">{a.title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Case studies as project sheets: client, platform tags, outcome and only
 * sourced figures. Unverified drafts can appear in preview, never live.
 */
export async function CaseStudySection({ block, ctx }: { block: BlockOf<'case-study-showcase'>; ctx: BlockContext }) {
  let items = await getCollectionList('case-studies', ctx.locale, 24)
  if (block.mode === 'selected' && block.caseStudies?.length) {
    const ids = new Set(block.caseStudies.map((c) => (typeof c === 'object' ? c.id : c)))
    items = items.filter((i) => ids.has(i.id as number))
  }
  items = items.slice(0, block.limit ?? 3)
  if (!items.length && !ctx.preview) return null
  const more = resolveLink(block.link, ctx.locale)
  const t = dark(ctx)
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} intro={block.intro} tone={t} />
      {!items.length && <Empty ctx={ctx} what="verified case studies" />}
      <ol className="ccards">
        {items.map((cs, i) => {
          const d = cs.extra as { metrics?: Array<{ value: string; label: string }>; platforms?: unknown[]; industry?: unknown; verification?: { status?: string } }
          const platforms = (d.platforms ?? []).flatMap((p) => (p && typeof p === 'object' && 'title' in p ? [String((p as { title: string }).title)] : []))
          const industry = d.industry && typeof d.industry === 'object' && 'title' in d.industry ? String((d.industry as { title: string }).title) : null
          const metric = d.metrics?.[0]
          const visual = caseVisual(cs.slug)
          return (
            <li key={cs.id} className="ccard" data-rise="" style={{ '--rise-i': i } as React.CSSProperties}>
              <Link href={cs.href} className="ccard__link">
                {visual && (
                  <div className="ccard__art vz" aria-hidden="true" data-rise="">
                    {visual}
                  </div>
                )}
                <div className="ccard__body">
                  {ctx.preview && d.verification?.status !== 'verified' && <span className="label text-[#9b3b2f]">{ui(ctx.locale).unverifiedDraft}</span>}
                  <p className="ccard__meta">{cs.meta}</p>
                  <h3 className="ccard__t">{cs.title}</h3>
                  {metric ? (
                    <p className="ccard__metric">
                      <b>{metric.value}</b> {metric.label}
                    </p>
                  ) : (
                    cs.summary && <p className="ccard__d">{cs.summary}</p>
                  )}
                  <div className="ccard__tags">
                    {industry && <Tag tone="light">{industry}</Tag>}
                    {platforms.map((p) => (
                      <Tag key={p} tone="light">
                        {p}
                      </Tag>
                    ))}
                  </div>
                </div>
              </Link>
            </li>
          )
        })}
      </ol>
      {more && items.length > 0 && (
        <div className="mt-12">
          <ArrowLink href={more.href} tone={t}>
            {more.label}
          </ArrowLink>
        </div>
      )}
    </>
  )
}

export function relatedItems(block: BlockOf<'related'>, locale: BlockContext['locale']) {
  return (block.items ?? []).flatMap((ref) => {
    const doc = ref.value
    if (!doc || typeof doc !== 'object' || !isRoutable(ref.relationTo)) return []
    const link = resolveLink({ type: 'internal', reference: ref }, locale)
    return link ? [{ id: `${ref.relationTo}-${(doc as { id: number }).id}`, title: link.label, href: link.href, description: (doc as { summary?: string }).summary }] : []
  })
}

export function RelatedSection({ block, ctx }: { block: BlockOf<'related'>; ctx: BlockContext }) {
  const items = relatedItems(block, ctx.locale)
  if (!items.length) return null
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} tone={dark(ctx)} />
      <div className="mt-12">
        <IndexList tone={dark(ctx)} items={items} />
      </div>
    </>
  )
}
