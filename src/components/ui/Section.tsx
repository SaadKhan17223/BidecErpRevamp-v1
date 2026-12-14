import type { ReactNode } from 'react'

import { cx } from '@/lib/cx'

import { Eyebrow } from './Eyebrow'

type Tone = 'light' | 'alt' | 'dark'

/** Page section on one of the three surfaces, with optional drafting guides. */
export function Section({
  id,
  tone = 'light',
  guides = false,
  compact = false,
  labelledBy,
  className,
  children,
}: {
  id?: string
  tone?: Tone
  guides?: boolean
  compact?: boolean
  labelledBy?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(
        'relative isolate',
        tone === 'light' && 'surface-light',
        tone === 'alt' && 'surface-alt',
        tone === 'dark' && 'surface-dark',
        compact ? 'py-[var(--spacing-section-sm)]' : 'py-[var(--spacing-section)]',
        className,
      )}
    >
      {guides && <div aria-hidden="true" className="drafting-guides -z-10" />}
      <div className="container-page">{children}</div>
    </section>
  )
}

/** Eyebrow + heading + intro, aligned to the 12-column grid. */
export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  intro,
  tone = 'light',
  as: As = 'h2',
}: {
  id: string
  index?: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'dark'
  as?: 'h1' | 'h2'
}) {
  return (
    <header className="grid-page gap-y-6" data-rise="">
      <div className="col-span-full">
        <Eyebrow index={index} tone={tone}>{eyebrow}</Eyebrow>
      </div>
      <As id={id} className={cx('col-span-full lg:col-span-8', As === 'h1' ? 'text-h1' : 'text-h2')}>
        {title}
      </As>
      {intro && (
        <div className={cx('col-span-full text-lead md:col-span-6 lg:col-start-7 lg:col-span-5', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>{intro}</div>
      )}
    </header>
  )
}
