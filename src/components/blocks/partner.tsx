import type { CSSProperties, ReactNode } from 'react'

import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/Section'
import { resolveLink, type CMSLink } from '@/lib/cms'
import { cx } from '@/lib/cx'
import type { Platform } from '@/payload-types'

import type { BlockContext, BlockOf } from './types'
import { tl, trs } from '@/i18n/builtin'

/**
 * Three sections carried over from bidecerp.com: the Odoo track record
 * (figure cards), why clients choose BidecERP, and the three ERP packages.
 * Every word and figure comes from the CMS block; figures show only once a
 * Publisher has verified them. Each card has its own small drawn visual.
 */

const dark = (ctx: BlockContext) => (ctx.tone === 'dark' ? 'dark' : 'light')
const rise = (i: number) => ({ '--rise-i': i }) as CSSProperties

const C = { ink: '#202522', muted: '#8a938f', line: '#d9e1dc', sage: '#66907c', sageSoft: '#e7f1ec', gold: '#b48f4c', goldSoft: '#f3ead8' }

/* ------------------------------------------------------------ track record */

/** Projects closed one after another: rows tick in turn. */
function ProjectsArt() {
  return (
    <svg className="vz__svg" viewBox="0 0 220 120" aria-hidden="true">
      {[0, 1, 2, 3].map((r) => (
        <g key={r} className="imp-row" style={{ '--d': `${r * 0.45}s` } as CSSProperties}>
          <rect x="18" y={14 + r * 25} width="184" height="18" rx="6" fill="#fff" stroke={C.line} />
          <rect x="44" y={20 + r * 25} width={70 + ((r * 37) % 50)} height="6" rx="3" fill={C.line} />
          <circle className="imp-row__tick" cx="30" cy={23 + r * 25} r="6" fill={C.sage} />
          <path className="imp-row__tick" d={`M27 ${23 + r * 25}l2 2 4-4`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="168" y={19 + r * 25} width="24" height="8" rx="4" fill={C.sageSoft} />
        </g>
      ))}
    </svg>
  )
}

/** Companies joined to one practice: lines run in from each company. */
function CompaniesArt() {
  const pts = [
    [40, 26], [36, 92], [110, 16], [182, 28], [186, 94], [110, 106],
  ] as const
  return (
    <svg className="vz__svg" viewBox="0 0 220 120" aria-hidden="true">
      {pts.map(([x, y], i) => (
        <path key={`b${i}`} d={`M${x} ${y}L110 61`} stroke={C.line} strokeWidth="1.2" fill="none" />
      ))}
      {pts.map(([x, y], i) => (
        <path key={`l${i}`} className="vz-flow" style={{ animationDelay: `${i * 0.35}s` }} pathLength={100} d={`M${x} ${y}L110 61`} stroke={C.sage} strokeWidth="1.4" fill="none" />
      ))}
      {pts.map(([x, y], i) => (
        <g key={`n${i}`}>
          <rect x={x - 13} y={y - 9} width="26" height="18" rx="5" fill="#fff" stroke={C.line} />
          <rect x={x - 7} y={y - 2} width={8 + (i % 3) * 3} height="4" rx="2" fill={C.line} />
        </g>
      ))}
      <circle className="vz-ring" cx="110" cy="61" r="16" fill="none" stroke={C.sage} strokeWidth="1" />
      <circle cx="110" cy="61" r="16" fill={C.ink} />
      <path d="M104 61h12M110 55v12" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/** A dial that fills to the figure itself. */
function DialArt({ value }: { value: string }) {
  const n = Math.max(0, Math.min(100, parseFloat(value) || 0))
  return (
    <svg className="vz__svg" viewBox="0 0 220 120" aria-hidden="true">
      <path d="M50 104a60 60 0 0 1 120 0" fill="none" stroke={C.line} strokeWidth="12" strokeLinecap="round" pathLength={100} />
      <path className="imp-dial" style={{ '--to': 100 - n } as CSSProperties} d="M50 104a60 60 0 0 1 120 0" fill="none" stroke={C.sage} strokeWidth="12" strokeLinecap="round" pathLength={100} />
      {[0, 25, 50, 75, 100].map((t) => {
        const a = Math.PI * (1 - t / 100)
        return <circle key={t} cx={110 + Math.cos(a) * 76} cy={104 - Math.sin(a) * 76} r="1.8" fill={C.muted} />
      })}
      <path d="M96 96l8 8 18-18" fill="none" stroke={C.gold} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="vz-draw" pathLength={100} />
    </svg>
  )
}

/** Years along a line: one marker lights each year in turn. */
function YearsArt({ value }: { value: string }) {
  const years = Math.max(3, Math.min(8, Math.round(parseFloat(value) || 5)))
  const step = 168 / (years - 1)
  return (
    <svg className="vz__svg" viewBox="0 0 220 120" aria-hidden="true">
      <path d="M26 72H194" stroke={C.line} strokeWidth="2" />
      <path className="imp-years" d="M26 72H194" stroke={C.sage} strokeWidth="2" pathLength={100} />
      {Array.from({ length: years }, (_, i) => (
        <g key={i}>
          <rect x={26 + i * step - 7} y={72 - 16 - (i % 2) * 10 - i * 4} width="14" height={16 + (i % 2) * 10 + i * 4} rx="3" fill={i === years - 1 ? C.gold : C.sageSoft} className="vz-grow" style={{ animationDelay: `${i * 0.25}s` }} />
          <circle cx={26 + i * step} cy="72" r="4" fill="#fff" stroke={C.sage} strokeWidth="1.6" />
          <rect x={26 + i * step - 8} y="84" width="16" height="4" rx="2" fill={C.line} />
        </g>
      ))}
    </svg>
  )
}

function impactArt(i: number, value: string) {
  switch (i % 4) {
    case 0: return <ProjectsArt />
    case 1: return <CompaniesArt />
    case 2: return <DialArt value={value} />
    default: return <YearsArt value={value} />
  }
}

export function ImpactStatsSection({ block, ctx }: { block: BlockOf<'impact-stats'>; ctx: BlockContext }) {
  const items = (block.items ?? []).filter((i) => i.verified)
  if (!items.length) return null
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={ctx.index ? tl(ctx.locale, 'Track record') : ''} title={block.heading} intro={block.intro} tone={dark(ctx)} />
      <ul className={cx('imp', items.length === 3 && 'imp--three')}>
        {items.map((s, i) => (
          <li key={s.id ?? i} className="imp__card" data-rise="" style={rise(i)}>
            <div className="imp__art vz" data-rise="">
              {impactArt(i, s.value)}
            </div>
            <p className="imp__value">{s.value}</p>
            <h3 className="imp__label">{s.label}</h3>
            {s.description && <p className="imp__desc">{s.description}</p>}
          </li>
        ))}
      </ul>
    </>
  )
}

/* ------------------------------------------------------------ why choose */

type Panel = NonNullable<BlockOf<'why-partner'>['panels']>[number]

/** The team around one ERP: departments on a ring, pulses in to the core. */
function TeamArt({ labels }: { labels: string[] }) {
  const n = Math.max(labels.length, 1)
  return (
    <svg className="vz__svg" viewBox="0 0 420 260" aria-hidden="true">
      <circle cx="210" cy="130" r="92" fill="none" stroke={C.line} strokeDasharray="3 6" />
      <g className="vz-spin" style={{ animationDuration: '60s' }}>
        <circle cx="210" cy="38" r="4" fill={C.gold} />
      </g>
      {labels.map((l, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
        // wider orbit and a smaller face for long names, so the two lower labels never meet
        const x = 210 + Math.cos(a) * 150
        const y = 130 + Math.sin(a) * 92
        const long = l.length > 12
        const fs = long ? 13 : 15.5
        const w = Math.max(86, l.length * (long ? 7.6 : 9.2) + 30)
        return (
          <g key={i}>
            <path d={`M${x} ${y}L210 130`} stroke={C.line} strokeWidth="1.2" fill="none" />
            <path className="vz-flow" style={{ animationDelay: `${i * 0.5}s` }} pathLength={100} d={`M${x} ${y}L210 130`} stroke={C.sage} strokeWidth="1.4" fill="none" />
            <rect x={x - w / 2} y={y - 17} width={w} height="34" rx="17" fill="#fff" stroke={C.line} />
            <circle cx={x - w / 2 + 16} cy={y} r="4.5" fill={i % 2 ? C.gold : C.sage} />
            <text x={x - w / 2 + 28} y={y + 5} fontSize={fs} fontWeight="500" fill={C.ink} fontFamily="var(--font-text, Inter), system-ui">{trs(l)}</text>
          </g>
        )
      })}
      <circle className="vz-ring" cx="210" cy="130" r="30" fill="none" stroke={C.sage} />
      <circle cx="210" cy="130" r="30" fill={C.ink} />
      <text x="210" y="135" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" fontFamily="var(--font-display, Manrope), system-ui" letterSpacing="1">{trs('ERP')}</text>
    </svg>
  )
}

/** Local rules: a Saudi invoice whose requirements are checked one by one. */
function LocalArt({ labels }: { labels: string[] }) {
  const rows = labels.slice(0, 4)
  return (
    <svg className="vz__svg" viewBox="0 0 420 260" aria-hidden="true">
      <rect x="92" y="22" width="236" height="216" rx="14" fill="#fff" stroke={C.line} />
      <rect x="112" y="42" width="70" height="8" rx="4" fill={C.ink} />
      <text x="308" y="50" textAnchor="end" fontSize="14" fill={C.muted} fontFamily="system-ui">فاتورة</text>
      <rect x="112" y="60" width="196" height="1" fill={C.line} />
      {rows.map((l, i) => (
        <g key={i} className="why-check" style={{ '--d': `${i * 0.6}s` } as CSSProperties}>
          <rect x="112" y={76 + i * 36} width="196" height="26" rx="8" fill={C.sageSoft} opacity=".55" />
          <circle className="why-check__dot" cx="128" cy={89 + i * 36} r="8" fill={C.sage} />
          <path className="why-check__dot" d={`M124 ${89 + i * 36}l3 3 5-6`} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="144" y={94.5 + i * 36} fontSize="15" fontWeight="500" fill={C.ink} fontFamily="var(--font-text, Inter), system-ui">{trs(l)}</text>
        </g>
      ))}
      <g transform="translate(270 186)">
        <rect className="vz-float" x="0" y="0" width="44" height="44" rx="6" fill="#fff" stroke={C.ink} strokeWidth="1.2" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => ((r * 3 + c * 5) % 3 ? <rect key={`${r}${c}`} x={6 + c * 8.5} y={6 + r * 8.5} width="6" height="6" fill={C.ink} /> : null)),
        )}
      </g>
    </svg>
  )
}

/** The method's figures as bars that fill to each verified value. */
function MethodArt({ figures }: { figures: Array<{ value: string; label: string }> }) {
  return (
    <div className="why-bars">
      {figures.map((f, i) => {
        const n = Math.max(0, Math.min(100, parseFloat(f.value) || 0))
        return (
          <div key={i} className="why-bar" style={{ '--w': `${n}%`, '--d': `${i * 0.25}s` } as CSSProperties}>
            <div className="why-bar__head">
              <span>{f.label}</span>
              <b>{f.value}</b>
            </div>
            <span className="why-bar__track">
              <i />
            </span>
          </div>
        )
      })}
    </div>
  )
}

/** The lifecycle as a road: a marker travels from the first stage to the last. */
function LifecycleArt({ labels }: { labels: string[] }) {
  const n = Math.max(labels.length, 2)
  const xs = labels.map((_, i) => 50 + (i * 320) / (n - 1))
  return (
    <svg className="vz__svg" viewBox="0 0 420 200" aria-hidden="true">
      <path d="M50 100C130 40 170 160 210 100S290 40 370 100" fill="none" stroke={C.line} strokeWidth="10" strokeLinecap="round" />
      <path className="why-road" d="M50 100C130 40 170 160 210 100S290 40 370 100" fill="none" stroke={C.sage} strokeWidth="3" strokeLinecap="round" pathLength={100} />
      {labels.map((l, i) => (
        <g key={i}>
          <circle cx={xs[i]} cy="100" r="11" fill={i === labels.length - 1 ? C.gold : '#fff'} stroke={i === labels.length - 1 ? C.gold : C.sage} strokeWidth="2.5" />
          <text x={xs[i]} y={i % 2 ? 152 : 60} textAnchor="middle" fontSize="16" fontWeight="600" fill={C.ink} fontFamily="var(--font-text, Inter), system-ui">{trs(l)}</text>
        </g>
      ))}
    </svg>
  )
}

function panelArt(p: Panel): ReactNode {
  const labels = (p.labels ?? []).map((l) => l.label)
  switch (p.picture) {
    case 'team': return <TeamArt labels={labels} />
    case 'local': return <LocalArt labels={labels} />
    case 'method': return <MethodArt figures={(p.figures ?? []).filter((f) => f.verified)} />
    case 'lifecycle': return <LifecycleArt labels={labels} />
    default: return null
  }
}

export function WhyPartnerSection({ block, ctx }: { block: BlockOf<'why-partner'>; ctx: BlockContext }) {
  const panels = block.panels ?? []
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={ctx.index ? tl(ctx.locale, 'Why BidecERP') : ''} title={block.heading} intro={block.intro} tone={dark(ctx)} />
      <ul className="why">
        {panels.map((p, i) => (
          <li key={p.id ?? i} className={cx('why__panel', `why__panel--${p.picture}`)} data-rise="" style={rise(i)}>
            <div className="why__text">
              <h3 className="why__t">{p.title}</h3>
              {p.text && <p className="why__d">{p.text}</p>}
            </div>
            <div className="why__art vz" data-rise="">
              {panelArt(p)}
            </div>
          </li>
        ))}
      </ul>
      {block.closing && (
        <p className="why__closing" data-rise="">
          {block.closing}
        </p>
      )}
    </>
  )
}

/* ------------------------------------------------------------ packages */

const LOGO: Record<string, string> = { 'microsoft-dynamics-365': 'dynamics', 'oracle-erp-cloud': 'oracle' }
const logoOf = (p: Platform) => `/logos/platforms/${LOGO[p.slug] ?? p.slug}.png`

/** Tiers as stacked layers: one, two or three, the top one lifting. */
function TierArt({ level }: { level: number }) {
  return (
    <svg className="vz__svg" viewBox="0 0 120 84" aria-hidden="true">
      {Array.from({ length: level }, (_, i) => {
        const y = 58 - i * 16
        const top = i === level - 1
        return (
          <g key={i} className={top ? 'pkg-top' : undefined}>
            <path d={`M60 ${y - 14}L104 ${y}L60 ${y + 14}L16 ${y}Z`} fill={top ? C.sage : i ? '#cfe0d6' : C.sageSoft} stroke={top ? C.sage : '#b9cdc1'} strokeWidth="1" />
          </g>
        )
      })}
    </svg>
  )
}

export function PackagesSection({ block, ctx }: { block: BlockOf<'packages'>; ctx: BlockContext }) {
  const pkgs = block.packages ?? []
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={ctx.index ? tl(ctx.locale, 'Packages') : ''} title={block.heading} intro={block.intro} tone={dark(ctx)} />
      <ul className={cx('pkg', pkgs.length === 2 && 'pkg--two')}>
        {pkgs.map((p, i) => {
          const l = resolveLink(p.link as CMSLink, ctx.locale)
          const platforms = (p.platforms ?? []).filter((x): x is Platform => typeof x === 'object' && x !== null)
          return (
            <li key={p.id ?? i} className={cx('pkg__card', p.featured && 'is-featured')} data-rise="" style={rise(i)}>
              <div className="pkg__head">
                <div className="pkg__art vz" data-rise="">
                  <TierArt level={Math.min(i + 1, 4)} />
                </div>
                <h3 className="pkg__name">{p.name}</h3>
              </div>
              <p className="pkg__sum">{p.summary}</p>
              {l && (
                <div className="pkg__cta">
                  <Button href={l.href} newTab={l.newTab} tone="light" variant={p.featured ? 'primary' : 'secondary'}>
                    {l.label}
                  </Button>
                </div>
              )}
              {(p.includes ?? []).length > 0 && (
                <>
                  <p className="pkg__inc">{p.includesTitle || 'It includes'}</p>
                  <ul className="pkg__list">
                    {(p.includes ?? []).map((it, j) => (
                      <li key={it.id ?? j}>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m4 8.4 2.6 2.6L12 5.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {it.item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {platforms.length > 0 && (
                <div className="pkg__plat">
                  <ul className="pkg__logos">
                    {platforms.map((pl) => (
                      <li key={pl.id}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- small static logos */}
                        <img src={logoOf(pl)} alt={pl.title} loading="lazy" decoding="async" />
                        {pl.slug === 'microsoft-dynamics-365' && <span aria-hidden="true">Dynamics 365</span>}
                      </li>
                    ))}
                  </ul>
                  {p.platformsNote && <p className="pkg__note">{p.platformsNote}</p>}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}
