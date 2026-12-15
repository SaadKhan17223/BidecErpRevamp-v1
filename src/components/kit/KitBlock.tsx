import type { CSSProperties, ReactNode } from 'react'

import type { BlockOf, LayoutBlock } from '@/components/blocks/types'
import type { Locale } from '@/i18n/config'
import { getCollectionList, resolveLink } from '@/lib/cms'

import { HeroEcosystem } from '@/components/experience/HeroEcosystem'
import { HeroGround } from '@/components/experience/HeroGround'

import { KitLifecycle } from './KitLifecycle'
import { renderLocale } from '@/i18n/render-locale'
import { al } from '@/i18n/builtin'

/**
 * The homepage's showcase sections, written in the design kit's markup
 * (tasteskill: system.css, cards.css, the ui fragments, diagrams, moments).
 * Each is a direct child of <main>, exactly one or two screens tall, its h2
 * first. Every word, row and diagram label comes from the CMS block.
 */
type KitType = 'kit-hero' | 'kit-statement' | 'kit-app' | 'kit-features' | 'kit-lifecycle' | 'kit-steps' | 'kit-list' | 'kit-split' | 'kit-faq'
export type KitLayoutBlock = BlockOf<KitType>

export const isKitBlock = (b: LayoutBlock): b is KitLayoutBlock => b.blockType.startsWith('kit-')

type Ctx = { locale: Locale; preview: boolean }
type Win = NonNullable<BlockOf<'kit-hero'>['window']>
type Cta = { label?: string | null; type?: string | null } & Record<string, unknown>

const css = (vars: Record<string, string | number>) => vars as CSSProperties
const idOf = (b: KitLayoutBlock, fallback: string) => b.anchor || fallback

export async function KitBlock({ block, locale, preview }: { block: KitLayoutBlock; locale: Locale; preview: boolean }) {
  const ctx = { locale, preview }
  switch (block.blockType) {
    case 'kit-hero': return <Hero b={block} ctx={ctx} />
    case 'kit-statement': return <Statement b={block} />
    case 'kit-app': return <AppFrame b={block} ctx={ctx} />
    case 'kit-features': return <Features b={block} ctx={ctx} />
    case 'kit-lifecycle': return <Lifecycle b={block} ctx={ctx} />
    case 'kit-steps': return <Steps b={block} />
    case 'kit-list': return <List b={block} ctx={ctx} />
    case 'kit-split': return <Split b={block} ctx={ctx} />
    case 'kit-faq': return <Faq b={block} ctx={ctx} />
    default: return null
  }
}

/* ------------------------------------------------------------------ parts */

export const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
)

function link(cta: Cta | null | undefined, locale: Locale) {
  return cta ? resolveLink(cta as never, locale) : null
}

function Heading({ id, text, muted, as: Tag = 'h2' }: { id: string; text: string; muted?: string | null; as?: 'h2' | 'h3' }) {
  return (
    <Tag id={id}>
      {text}
      {muted ? (
        <>
          {' '}
          <span className="muted">{muted}</span>
        </>
      ) : null}
    </Tag>
  )
}

/** A diagram card: the spec goes in a JSON script inside the .dg (labels may hold apostrophes). */
function Diagram({ spec, still }: { spec: unknown; still?: boolean }) {
  if (!spec || typeof spec !== 'object') return null
  const json = JSON.stringify(spec).replace(/</g, '\\u003c')
  return (
    <div className="dg" data-diagram="" {...(still ? { 'data-dg-still': '' } : {})}>
      <script type="application/json" dangerouslySetInnerHTML={{ __html: json }} />
    </div>
  )
}

const initials = (s: string) =>
  s
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('')

type FileSpec = { layout: 'files'; status?: string; reading?: string; items?: Array<{ name: string; kind?: string; icon?: string }> }
type ToggleSpec = { layout: 'toggles'; title?: string; icon?: string; count?: string; items?: Array<{ label: string; sub?: string; on?: boolean }> }
const CHECK = (
  <span className="ui-file__check">
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m4.5 8.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
)

/** The kit's `files` fragment: each file read in turn and checked (real file marks). */
function FilesFragment({ spec }: { spec: FileSpec }) {
  return (
    <div className="ui ui-files" data-ui="files" data-reading={al(spec.reading ?? 'Reconciling {n} of {total}')}>
      <div className="ui-files__status">
        <span className="ui-dot" />
        <span data-files-status="">{spec.status}</span>
      </div>
      <ul className="ui-files__grid">
        {(spec.items ?? []).map((f, i) => (
          <li className="ui-file is-done" key={i}>
            <span className="ui-file__icon">
              {f.icon ? (
                <img src={`/assets/icons/${f.icon}.svg`} alt="" />
              ) : (
                <svg className="ui-file__glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.25 2.75h8L18.75 7.25v14H6.25z" />
                  <path d="M14 2.75v4.75h4.75M9 12.5h6.5M9 15.5h6.5M9 18.5h4" />
                </svg>
              )}
            </span>
            <span className="ui-file__name">{f.name}</span>
            <span className="ui-file__kind">{f.kind}</span>
            <span className="ui-file__bar">
              <i />
            </span>
            {CHECK}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** The kit's `toggles` fragment: a titled list of switches. */
function TogglesFragment({ spec }: { spec: ToggleSpec }) {
  const on = (spec.items ?? []).filter((t) => t.on).length
  return (
    <div className="ui ui-panel ui-toggles" data-ui="toggles">
      <div className="ui-head">
        {spec.icon ? <img className="ui-toggles__logo" src={`/assets/icons/${spec.icon}.svg`} alt="" /> : null}
        <div className="ui-title">{spec.title}</div>
        <span className="ui-spacer" />
        <div className="ui-meta" data-tg-count="">
          {spec.count ? al(spec.count) : renderLocale() === 'ar' ? `${on} من ${(spec.items ?? []).length} مفعّلة` : `${on} of ${(spec.items ?? []).length} on`}
        </div>
      </div>
      <ul className="ui-toggles__list">
        {(spec.items ?? []).map((t, i) => (
          <li className="ui-tg" key={i}>
            <span className="ui-tg__text">
              <span className="ui-tg__label">{t.label}</span>
              {t.sub && <span className="ui-tg__sub">{t.sub}</span>}
            </span>
            <span className={t.on ? 'ui-switch is-on' : 'ui-switch'} role="presentation">
              <i />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** A diagram field: a kit diagram spec, or one of the two fragment specs above. */
function SpecVisual({ spec, loop, place }: { spec: unknown; loop?: boolean; place?: 'card' | 'frame' }) {
  const s = (spec ?? {}) as { layout?: string }
  if (s.layout === 'files' || s.layout === 'toggles') {
    const vars: Record<string, string> =
      s.layout === 'files'
        ? { '--w': '520px', '--ax': '32px', '--ay': '40px', '--ay-sm': '16px' }
        : { '--fit-max': '400px', '--ax': place === 'frame' ? 'max(32px, 50% - 200px)' : 'max(24px, 50% - 200px)', '--ay': '56px', '--ay-sm': '24px' }
    return (
      <div className={s.layout === 'files' ? 'stage stage--fade-br' : 'stage stage--fade-b'}>
        <div className={s.layout === 'files' ? 'at-corner wide' : 'at-rise fit'} style={css(vars)} {...(loop ? { 'data-ui-loop': '' } : { 'data-ui-still': '' })}>
          {s.layout === 'files' ? <FilesFragment spec={s as FileSpec} /> : <TogglesFragment spec={s as ToggleSpec} />}
        </div>
      </div>
    )
  }
  return <Diagram spec={spec} still />
}

/** The kit's `window` fragment, rewritten to the product's own records. */
function WindowFragment({ w, compact }: { w: Win; compact?: boolean }) {
  const states = { open: al('Reserved'), work: al('Processing'), done: al('Booked') }
  const openWord = w.rows?.find((r) => r.state === 'open')?.status ?? states.open
  const doneWord = w.rows?.find((r) => r.state === 'done')?.status ?? states.done
  return (
    <div className="ui ui-panel ui-win" data-ui="window" data-open={openWord} data-work={states.work} data-done={doneWord} {...(compact ? { 'data-ui-opts': '{"compact":true}' } : {})}>
      <div className="ui-win__bar">
        <span className="ui-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ui-win__crumb">
          {w.app} <i>/</i> <b>{w.view}</b>
        </span>
        <span className="ui-spacer" />
        <span className="ui-win__search" aria-hidden="true">
          <svg className="ui-icon" viewBox="0 0 16 16">
            <circle cx="7" cy="7" r="4.5" />
            <path d="m10.5 10.5 3 3" />
          </svg>
          <span className="ui-win__ph">{al('Search')}</span>
          <span className="ui-kbd">/</span>
        </span>
      </div>
      <div className="ui-win__body">
        <nav className="ui-win__side" aria-hidden="true">
          {(w.sidebar ?? []).map((s, i) => (
            <span className={s.active ? 'ui-win__nav is-on' : 'ui-win__nav'} key={i}>
              <span className="ui-win__hash">#</span>
              {s.label}
              {s.count ? <em>{s.count}</em> : null}
            </span>
          ))}
        </nav>
        <div className="ui-win__main">
          <div className="ui-win__cols" aria-hidden="true">
            <span>Unit</span>
            <span>Booking</span>
            <span>Status</span>
            <span>Value</span>
          </div>
          <ul className="ui-win__rows">
            {(w.rows ?? []).map((r, i) => (
              <li className="ui-win__row" data-row="" key={i}>
                <span className="ui-avatar" data-tone={(i % 5) + 1}>
                  {initials(r.who)}
                </span>
                <span className="ui-win__who">{r.who}</span>
                <span className="ui-win__sub">{r.sub}</span>
                <span className={r.state === 'done' ? 'ui-win__st is-done' : r.state === 'work' ? 'ui-win__st is-you' : 'ui-win__st'} data-st="">
                  {r.status}
                </span>
                <span className="ui-win__age">{r.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

const Tick = () => (
  <span className="ui-check__box">
    <svg viewBox="0 0 16 16">
      <path d="m4.5 8.2 2.3 2.3 4.7-5" />
    </svg>
  </span>
)

function Checklist({ title, items }: { title: string; items: Array<{ label: string; done?: boolean }> }) {
  const done = items.filter((i) => i.done).length
  return (
    <div className="ui ui-panel ui-checks" data-ui="checklist">
      <div className="ui-checks__head">
        <div className="ui-title">{title}</div>
        <span className="ui-spacer" />
        <div className="ui-meta" data-checks-count="">
          {done} {al('of')} {items.length}
        </div>
      </div>
      <div className="ui-checks__bar">
        <i data-checks-bar="" style={css({ '--k': items.length ? done / items.length : 0 })} />
      </div>
      <ul className="ui-checks__list">
        {items.map((it, i) => (
          <li className={it.done ? 'ui-check is-done' : 'ui-check'} key={i}>
            <Tick />
            <span className="ui-check__label">{it.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Notify({ items }: { items: Array<{ label: string; meta?: string | null }> }) {
  return (
    <div className="ui ui-notify" data-ui="notify">
      <ul className="ui-notify__list" data-notify-list="">
        {items.map((n, i) => (
          <li className="ui-note" key={i}>
            <span className="ui-note__ico">
              <svg className="ui-icon" viewBox="0 0 16 16">
                <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
              </svg>
            </span>
            <span className="ui-note__text">
              <span className="ui-note__title">{n.label}</span>
              {n.meta && <span className="ui-note__body">{n.meta}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ------------------------------------------------------------------ hero (collage) */

function Hero({ b, ctx }: { b: BlockOf<'kit-hero'>; ctx: Ctx }) {
  const primary = link(b.primaryCta as Cta, ctx.locale)
  const secondary = link(b.secondaryCta as Cta, ctx.locale)
  const w = b.window ?? {}
  const rows = (w.rows ?? []).slice(0, 7)
  // the heading in its sentences, each rising out of its own mask
  const lines = (b.heading ?? '').split(/(?<=[.!?])\s+/).filter(Boolean)
  const facts = (b.facts ?? []).filter((f) => f.verified)
  return (
    <section className="hero hero--collage hero--night" data-enter="" aria-labelledby="hero-h" id={b.anchor || undefined}>
      <HeroGround />
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h" className="hn-title">
              {lines.map((line, i) => (
                <span key={i} className={i === lines.length - 1 && lines.length > 1 ? 'hn-line hn-line--lit' : 'hn-line'} style={css({ '--i': i })}>
                  <span>{line}</span>{' '}
                </span>
              ))}
            </h1>
            {b.lead && <p className="hero__lead">{b.lead}</p>}
            <div className="btn-row">
              {primary && (
                <a className="btn btn--primary" href={primary.href}>
                  {primary.label}
                </a>
              )}
              {secondary && (
                <a className="btn btn--secondary" href={secondary.href}>
                  {secondary.label}
                </a>
              )}
            </div>
            {b.proof && <p className="hero__proof">{b.proof}</p>}
          </div>
          <div className="hero__art hero__art--eco span-6 start-7" role="img" aria-label={`${al('The BidecERP ecosystem: Finance, Inventory, HR, Projects, Sales and CRM, Procurement, Manufacturing and Real estate around one core.')} ${w.app ?? ''} ${w.view ?? ''}: ${rows.map((r) => `${r.who} ${r.status}`).join(', ')}`}>
            <HeroEcosystem />
            <div className="hero-panel d-win" aria-hidden="true" data-parallax="0.06">
              <div className="d-win__bar">
                <span className="d-win__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>
                  {w.app} · {w.view}
                </span>
              </div>
              <div className="d-rows">
                {rows.slice(0, 3).map((r, i) => (
                  <div className="d-row" key={i}>
                    <span className="d-thumb" data-tone={(i % 5) + 1}>
                      {initials(r.who)}
                    </span>
                    <div>
                      <b>{r.who}</b>
                      <small>{r.sub}</small>
                    </div>
                    <span className={r.state === 'open' ? 'd-chip d-chip--low' : r.state === 'work' ? 'd-chip d-chip--work' : 'd-chip'}>{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
            {b.card?.title && (
              <div className="ly-piece ly-piece--note d-card" aria-hidden="true" data-ly-steps="700">
                <div className="d-card__row">
                  <b className="d-card__title">{b.card.title}</b>
                  {b.card.status && (
                    <span className="d-chip" data-step="" data-step-at="4">
                      {b.card.status}
                    </span>
                  )}
                </div>
                {(b.card.lines ?? []).map((l, i) => (
                  <div className="d-note__line" data-step="" key={i}>
                    <i>✓</i>
                    <span>{emphasise(l.text, l.strong)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {facts.length > 0 && (
          <ul className="hero-strip hn-facts">
            {facts.map((f, i) => (
              <li key={f.id ?? i} style={css({ '--i': i })}>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

function emphasise(text: string, strong?: string | null): ReactNode {
  if (!strong || !text.includes(strong)) return text
  const [a, ...rest] = text.split(strong)
  return (
    <>
      {a}
      <b>{strong}</b>
      {rest.join(strong)}
    </>
  )
}

/* ------------------------------------------------------------------ statement (word-highlight) */

function Statement({ b }: { b: BlockOf<'kit-statement'> }) {
  const id = idOf(b, 'statement')
  return (
    <section className="section statement" id={id} data-moment="word-highlight" aria-label={b.label || al('Statement')}>
      <div className="wrap">
        {b.label && <p className="t-label">{b.label}</p>}
        <p className="mo-wh__text">
          <Strong text={b.text} strong={b.strong} />
        </p>
      </div>
    </section>
  )
}

function Strong({ text, strong }: { text: string; strong?: string | null }) {
  if (!strong || !text.includes(strong)) return <>{text}</>
  const [a, ...rest] = text.split(strong)
  return (
    <>
      {a}
      <strong>{strong}</strong>
      {rest.join(strong)}
    </>
  )
}

/* ------------------------------------------------------------------ app-frame */

function AppFrame({ b, ctx }: { b: BlockOf<'kit-app'>; ctx: Ctx }) {
  const id = idOf(b, 'product')
  const l = link(b.link as Cta, ctx.locale)
  const o = b.open ?? {}
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="grid">
          <div className="span-5">
            <h2 id={`${id}-h`}>{b.heading}</h2>
          </div>
          <div className="span-6 start-7 stack-4">
            {b.paragraph && <p className="t-lead">{b.paragraph}</p>}
            {l && (
              <a className="link" href={l.href}>
                {l.label}
              </a>
            )}
          </div>
        </div>
        <div className="ui app fill" role="img" aria-label={`${b.list?.app ?? ''}: ${b.list?.view ?? ''} ${al('list beside')} ${o.title ?? al('the open record')}`} data-ui-pause-host="">
          <div className="app__pane app__pane--list">{b.list && <WindowFragment w={b.list} />}</div>
          <div className="app__pane app__pane--open" data-ui-loop="">
            <div className="ui ui-panel app-record">
              <div className="app-record__head">
                <div>
                  <div className="ui-title">{o.title}</div>
                  {o.meta && <div className="ui-meta">{o.meta}</div>}
                </div>
              </div>
              <dl className="app-record__fields">
                {(o.fields ?? []).map((f, i) => (
                  <div key={i}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Checklist title={o.stepsTitle ?? ''} items={(o.steps ?? []).map((s) => ({ label: s.meta ? `${s.label} · ${s.meta}` : s.label, done: s.state === 'done' }))} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ features (2 x 2) */

function Features({ b, ctx }: { b: BlockOf<'kit-features'>; ctx: Ctx }) {
  const id = idOf(b, 'services')
  const l = link(b.link as Cta, ctx.locale)
  const cards = (b.cards ?? []).slice(0, 4)
  const rows = [cards.slice(0, 2), cards.slice(2, 4)].filter((r) => r.length)
  const card = (c: (typeof cards)[number], i: number) => {
    const cl = link(c.link as Cta, ctx.locale)
    // one loop per card group: the first fragment loops, the rest hold still and play under the pointer;
    // diagrams in the same group hold still too (never two loops on one screen)
    const loop = i === 0
    const visual =
      c.visual === 'diagram' ? (
        <SpecVisual spec={c.diagram} loop={loop} />
      ) : (
        <div className="stage stage--fade-b">
          <div
            className="at-rise fit"
            style={css(c.visual === 'notify' ? { '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '48px', '--ay-sm': '16px' } : { '--fit-max': '340px', '--ax': 'max(24px, 50% - 170px)', '--ay': '40px', '--ay-sm': '16px' })}
            {...(loop ? { 'data-ui-loop': '' } : { 'data-ui-still': '' })}
          >
            {c.visual === 'notify' ? <Notify items={c.items ?? []} /> : <Checklist title={cl?.label ?? c.title} items={(c.items ?? []).map((it, k) => ({ label: it.label, done: k < Math.ceil((c.items ?? []).length / 2) }))} />}
          </div>
        </div>
      )
    const body = (
      <>
        <h3>{c.title}</h3>
        <p>{c.body}</p>
        <div className="panel">{visual}</div>
      </>
    )
    return cl ? (
      <a className="card card--row card--open span-6" href={cl.href} key={i} aria-label={`${c.title}: ${cl.label}`}>
        {body}
      </a>
    ) : (
      <article className="card card--row card--open span-6 m-nolift" key={i}>
        {body}
      </article>
    )
  }
  return (
    <section className={rows.length > 1 ? 'section g2' : 'section'} id={id} aria-labelledby={`${id}-h`} style={css({ '--hm': 2 })}>
      <div className="wrap">
        <div className="group">
          <div className="section-head section-head--row">
            <div>
              <Heading id={`${id}-h`} text={b.heading} muted={b.muted} />
            </div>
            {l && (
              <a className="link" href={l.href}>
                {l.label}
              </a>
            )}
          </div>
          <div className="grid">{rows[0]!.map((c, i) => card(c, i))}</div>
        </div>
        {rows[1] && <div className="grid">{rows[1].map((c, i) => card(c, i + 2))}</div>}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ lifecycle (tabs-tour + 3D) */

function Lifecycle({ b, ctx }: { b: BlockOf<'kit-lifecycle'>; ctx: Ctx }) {
  const id = idOf(b, 'real-estate')
  const tabs = (b.tabs ?? []).slice(0, 6).map((t, i) => ({ ...t, key: `${id}-tab-${i}`, href: link(t.link as Cta, ctx.locale) }))
  return (
    <section className="section ground-inverse" id={id} aria-labelledby={`${id}-h`} style={css({ '--hm': 2 })}>
      <div className="wrap">
        <div className="grid">
          <div className="span-5 life__text">
            <div className="section-head">
              <Heading id={`${id}-h`} text={b.heading} muted={b.muted} />
            </div>
            <div className="tabs" role="tablist" aria-label={b.heading} data-life-tabs="">
              {tabs.map((t, i) => (
                <button className="tab" role="tab" type="button" id={`${t.key}-b`} aria-controls={t.key} aria-selected={i === 0 ? 'true' : 'false'} tabIndex={i === 0 ? 0 : -1} data-stage={t.stage} key={t.key}>
                  {t.label}
                </button>
              ))}
            </div>
            <div className="life__panels">
              {tabs.map((t, i) => (
                <div role="tabpanel" id={t.key} aria-labelledby={`${t.key}-b`} hidden={i !== 0} className="life__panel stack-4" key={t.key}>
                  <p className="t-lead">{t.body}</p>
                  {t.modules && <p className="t-small muted">{t.modules}</p>}
                  {t.href && (
                    <a className="link" href={t.href.href}>
                      {t.href.label}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="frame frame--split span-6 start-7 life__frame" data-visual="" role="img" aria-label={al('A development site that builds up stage by stage as each tab is chosen')}>
            <KitLifecycle first={tabs[0]?.stage ?? 'construction'} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ steps with a timeline */

function Steps({ b }: { b: BlockOf<'kit-steps'> }) {
  const id = idOf(b, 'approach')
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`} style={css({ '--hm': 2 })}>
      <div className="wrap">
        <div className="section-head">
          <Heading id={`${id}-h`} text={b.heading} muted={b.muted} />
        </div>
        <div className="grid grid--top">
          <ol className="rows span-5 steps-list">
            {(b.steps ?? []).map((s, i) => (
              <li key={i}>
                <span className="rows__name">
                  <span className="steps-list__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.title}
                </span>
                {s.body && <p className="muted steps-list__body">{s.body}</p>}
              </li>
            ))}
          </ol>
          {(b.panelItems ?? []).length > 0 ? (
            <div className="panel span-6 start-7 steps-panel">
              <div className="stage stage--fade-b">
                <div className="at-rise fit" style={css({ '--fit-max': '360px', '--ax': 'max(24px, 50% - 180px)', '--ay': '56px', '--ay-sm': '24px' })} data-ui-loop="">
                  <Checklist title={b.panelTitle ?? ''} items={(b.panelItems ?? []).map((it, k) => ({ label: it.label, done: k < 2 }))} />
                </div>
              </div>
            </div>
          ) : (
            Boolean(b.diagram) && (
              <div className="panel span-6 start-7 steps-panel">
                <Diagram spec={b.diagram} />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ linked list (line-carries-colour) */

async function List({ b, ctx }: { b: BlockOf<'kit-list'>; ctx: Ctx }) {
  const id = idOf(b, b.source)
  const items = await getCollectionList(b.source, ctx.locale, b.limit ?? 10)
  const l = link(b.link as Cta, ctx.locale)
  const half = Math.ceil(items.length / 2)
  const cols = [items.slice(0, half), items.slice(half)]
  return (
    <section className="section ground-surface" id={id} aria-labelledby={`${id}-h`} style={css({ '--hm': 2 })}>
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <Heading id={`${id}-h`} text={b.heading} muted={b.muted} />
          </div>
          {l && (
            <a className="link" href={l.href}>
              {l.label}
            </a>
          )}
        </div>
        <div className="grid grid--top">
          {cols.map((col, k) => (
            <ul className="rows span-6 kit-list" key={k}>
              {col.map((it) => (
                <li key={it.id}>
                  <a className="rows__name link" href={it.href}>
                    {it.title}
                  </a>
                  {it.summary && <p className="muted">{firstSentence(it.summary)}</p>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}

const firstSentence = (s: string) => {
  const m = s.match(/^(.{20,140}?[.!?])(\s|$)/)
  return m ? m[1] : s.slice(0, 140)
}

/* ------------------------------------------------------------------ split with a diagram */

function Split({ b, ctx }: { b: BlockOf<'kit-split'>; ctx: Ctx }) {
  const id = idOf(b, 'odoo')
  const l = link(b.link as Cta, ctx.locale)
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-4 split-text">
            <h2 id={`${id}-h`}>{b.heading}</h2>
            {b.paragraph && <p className="t-lead">{b.paragraph}</p>}
            {(b.facts ?? []).length > 0 && (
              <ul className="split-facts">
                {(b.facts ?? []).map((f, i) => (
                  <li key={i}>{f.text}</li>
                ))}
              </ul>
            )}
            {l && (
              <a className="link" href={l.href}>
                {l.label}
              </a>
            )}
          </div>
          <div className="frame frame--split frame--lit span-6 start-7 split-frame">
            <SpecVisual spec={b.diagram} loop place="frame" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ FAQ */

function Faq({ b, ctx }: { b: BlockOf<'kit-faq'>; ctx: Ctx }) {
  const id = idOf(b, 'questions')
  const l = link(b.link as Cta, ctx.locale)
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`} style={css({ '--hm': 2 })}>
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-4">
            <h2 id={`${id}-h`}>{b.heading}</h2>
            {b.muted && <p className="t-lead">{b.muted}</p>}
            {l && (
              <a className="link" href={l.href}>
                {l.label}
              </a>
            )}
            {(b.panelItems ?? []).length > 0 && (
              <div className="panel faq-panel">
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={css({ '--fit-max': '340px', '--ax': 'max(24px, 50% - 170px)', '--ay': '40px', '--ay-sm': '24px' })} data-ui-still="">
                    <Checklist title={b.panelTitle ?? ''} items={(b.panelItems ?? []).map((it) => ({ label: it.label, done: false }))} />
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="faq span-6 start-7">
            {(b.items ?? []).map((q, i) => (
              <div className="faq__item" key={i}>
                <h3>{q.question}</h3>
                <p>{q.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

