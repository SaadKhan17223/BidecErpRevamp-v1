import Link from '@/components/ui/Link'

import { cx } from '@/lib/cx'

export type Crumb = { label: string; href?: string }

/** Visible breadcrumb trail. Structured data is added in Phase 8. */
export function Breadcrumbs({ items, label, tone = 'light' }: { items: Crumb[]; label: string; tone?: 'light' | 'dark' }) {
  return (
    <nav aria-label={label}>
      <ol className={cx('label flex flex-wrap items-center gap-x-3 gap-y-1', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={`${c.label}-${i}`} className="flex items-center gap-3">
              {c.href && !last ? (
                <Link href={c.href} className={cx('inline-flex min-h-6 items-center underline-offset-4 hover:underline', tone === 'light' ? 'hover:text-ink' : 'hover:text-paper')}>
                  {c.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={cx('inline-flex min-h-6 items-center', tone === 'light' ? 'text-ink' : 'text-paper')}>
                  {c.label}
                </span>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
