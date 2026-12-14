import type { ReactNode } from 'react'

import { cx } from '@/lib/cx'

/** Annotated callout: a numbered note joined to its subject by a leader line. */
export function Callout({ index, title, children, tone = 'light', card = false }: { index: string; title: string; children?: ReactNode; tone?: 'light' | 'dark'; card?: boolean }) {
  return (
    <div className={cx('relative ps-10', card && 'depth-card')}>
      <span aria-hidden="true" className={cx('absolute start-0 top-1 [display:grid] size-6 place-items-center rounded-full border font-mono text-[0.6875rem]', tone === 'light' ? 'border-ink text-ink' : 'border-champagne text-champagne')}>
        {index}
      </span>
      <span aria-hidden="true" className={cx('absolute start-3 top-8 bottom-0 w-px', tone === 'light' ? 'bg-rule-strong' : 'bg-rule-dark')} />
      <h3 className="font-display text-h4 font-semibold">{title}</h3>
      {children && <div className={cx('mt-2 text-small', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>{children}</div>}
    </div>
  )
}

/** A single verified figure with its label and source (sources are mandatory). */
export function Statistic({ value, label, source, sourceLabel = 'Source', tone = 'light' }: { value: string; label: string; source: string; sourceLabel?: string; tone?: 'light' | 'dark' }) {
  return (
    <figure className={cx('border-t pt-6', tone === 'light' ? 'border-ink' : 'border-paper')}>
      <p className="font-display text-display font-semibold tabular-nums">{value}</p>
      <figcaption>
        <p className="mt-3 font-display text-h4 font-semibold">{label}</p>
        <p className={cx('label mt-4', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>
          {sourceLabel}: {source}
        </p>
      </figcaption>
    </figure>
  )
}

export function PullQuote({ quote, name, role, tone = 'light' }: { quote: string; name: string; role?: string; tone?: 'light' | 'dark' }) {
  return (
    <figure className="max-w-4xl">
      <blockquote className="font-display text-h2 font-medium">
        <p>
          <span aria-hidden="true" className={tone === 'light' ? 'text-accent-ink' : 'text-accent'}>“</span>
          {quote}
          <span aria-hidden="true" className={tone === 'light' ? 'text-accent-ink' : 'text-accent'}>”</span>
        </p>
      </blockquote>
      <figcaption className={cx('label mt-8', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>
        {name}
        {role && <span> — {role}</span>}
      </figcaption>
    </figure>
  )
}

export function Tag({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return <span className={cx('tag-pill inline-flex items-center rounded-full px-3 py-1.5 text-[13px] font-medium leading-none', tone === 'light' ? 'bg-[#e8efea] text-[#2f4a3d]' : 'bg-white/10 text-paper-muted')}>{children}</span>
}

/** Shown only to signed-in CMS users in preview: content still to be supplied. */
export function PlaceholderNotice({ notes, heading }: { notes: string[]; heading: string }) {
  if (!notes.length) return null
  return (
    <aside className="border border-dashed border-[#9b3b2f] bg-[#9b3b2f0d] p-5 text-small text-ink">
      <p className="label text-[#9b3b2f]">{heading}</p>
      <ul className="mt-3 list-disc space-y-1 ps-5">
        {notes.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>
    </aside>
  )
}
