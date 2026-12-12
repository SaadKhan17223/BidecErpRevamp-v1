import type { ReactNode } from 'react'

import { cx } from '@/lib/cx'

/**
 * Accessible accordion built on native <details>/<summary>: works without
 * JavaScript, is keyboard operable, and its content stays in the HTML for
 * search engines and assistive technology.
 */
export function Accordion({ items, tone = 'light', name }: { items: Array<{ id: string; title: ReactNode; content: ReactNode }>; tone?: 'light' | 'dark'; name?: string }) {
  return (
    <div className={cx('border-t', tone === 'light' ? 'border-rule-strong' : 'border-rule-dark')}>
      {items.map((item) => (
        <details key={item.id} name={name} className={cx('group border-b', tone === 'light' ? 'border-rule-strong' : 'border-rule-dark')}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-display text-h4 font-semibold [&::-webkit-details-marker]:hidden">
            <span>{item.title}</span>
            <span aria-hidden="true" className="relative mt-1.5 size-4 shrink-0">
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-[var(--duration-base)] ease-[var(--ease-architect)] group-open:scale-y-0" />
            </span>
          </summary>
          <div className={cx('max-w-[var(--container-prose)] pb-8', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>{item.content}</div>
        </details>
      ))}
    </div>
  )
}
