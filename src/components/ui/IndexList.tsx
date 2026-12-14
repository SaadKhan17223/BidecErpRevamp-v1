import Link from '@/components/ui/Link'
import type { ReactNode } from 'react'

import { cx } from '@/lib/cx'

import { ArrowIcon } from './icons'

export type IndexItem = { id: string; title: string; description?: ReactNode; href?: string; meta?: string }

/**
 * Editorial index: numbered rows separated by hairlines, instead of cards.
 * The whole row is the link target; the arrow and accent rule respond to
 * hover and keyboard focus, and are always visible on touch screens.
 */
export function IndexList({ items, tone = 'light', start = 1 }: { items: IndexItem[]; tone?: 'light' | 'dark'; start?: number }) {
  const line = tone === 'light' ? 'border-rule-strong' : 'border-rule-dark'
  return (
    <ol className={cx('border-t', line)}>
      {items.map((item, i) => {
        const number = String(i + start).padStart(2, '0')
        const body = (
          <div className="grid-page items-baseline gap-y-2 py-7 md:py-9">
            <span aria-hidden="true" className={cx('label col-span-1', tone === 'light' ? 'text-accent-ink' : 'text-accent')}>
              {number}
            </span>
            <h3 className="col-span-3 font-display text-h3 font-semibold md:col-span-4 lg:col-span-5">{item.title}</h3>
            {item.description && (
              <div className={cx('col-span-full text-small md:col-span-3 md:col-start-6 lg:col-span-4 lg:col-start-7', tone === 'light' ? 'text-ink-muted' : 'text-paper-muted')}>
                {item.description}
              </div>
            )}
            {item.href && (
              <span aria-hidden="true" className="col-span-full flex justify-start md:col-span-1 md:col-start-8 md:justify-end lg:col-start-12">
                <ArrowIcon className="size-6 transition-transform duration-[var(--duration-base)] ease-[var(--ease-architect)] pointer-fine:opacity-40 pointer-fine:group-hover/row:translate-x-1.5 pointer-fine:group-hover/row:opacity-100 pointer-fine:group-focus-visible/row:opacity-100 rtl:pointer-fine:group-hover/row:-translate-x-1.5" />
              </span>
            )}
          </div>
        )
        return (
          <li key={item.id} className={cx('index-row relative border-b', line)} data-rise="" style={{ '--rise-i': i % 8 } as React.CSSProperties}>
            {item.href ? (
              <Link href={item.href} className="group/row block focus-visible:outline-offset-[-2px]">
                <span aria-hidden="true" className={cx('absolute inset-x-0 -bottom-px h-px origin-left rtl:origin-right scale-x-0 transition-transform duration-[var(--duration-slow)] ease-[var(--ease-architect)] group-hover/row:scale-x-100 group-focus-visible/row:scale-x-100', tone === 'light' ? 'bg-ink' : 'bg-champagne')} />
                {body}
              </Link>
            ) : (
              body
            )}
          </li>
        )
      })}
    </ol>
  )
}
