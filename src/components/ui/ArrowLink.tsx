import Link from '@/components/ui/Link'
import type { ReactNode } from 'react'

import { cx } from '@/lib/cx'

import { ArrowIcon } from './icons'

/** Inline text link with a drawn underline and forward arrow. */
export function ArrowLink({ href, children, className, tone = 'light' }: { href: string; children: ReactNode; className?: string; tone?: 'light' | 'dark' }) {
  return (
    <Link
      href={href}
      className={cx(
        'group/al inline-flex items-center gap-2 font-display text-[0.9375rem] font-semibold',
        tone === 'light' ? 'text-ink hover:text-accent-ink' : 'text-paper hover:text-champagne',
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-[var(--duration-base)] ease-[var(--ease-architect)] group-hover/al:bg-[length:0%_1px] rtl:bg-left">
        {children}
      </span>
      <ArrowIcon className="size-4 transition-transform duration-[var(--duration-base)] group-hover/al:translate-x-1 rtl:group-hover/al:-translate-x-1" />
    </Link>
  )
}
