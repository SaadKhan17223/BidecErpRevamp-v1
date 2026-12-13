import Link from '@/components/ui/Link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from '@/lib/cx'

import { ArrowIcon } from './icons'

type Variant = 'primary' | 'secondary' | 'quiet'
type Tone = 'light' | 'dark'

type Common = { variant?: Variant; tone?: Tone; arrow?: boolean; size?: 'md' | 'lg'; className?: string; children: ReactNode }
type AsLink = Common & { href: string; newTab?: boolean }
type AsButton = Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined }

const styles: Record<Tone, Record<Variant, string>> = {
  light: {
    primary: 'bg-ink text-paper hover:bg-accent-ink',
    secondary: 'text-ink shadow-[inset_0_0_0_1px_var(--color-rule-strong)] hover:shadow-[inset_0_0_0_1px_var(--color-ink)]',
    quiet: 'text-ink px-0! hover:text-accent-ink',
  },
  dark: {
    primary: 'bg-paper text-ink hover:bg-champagne',
    secondary: 'text-paper shadow-[inset_0_0_0_1px_var(--color-rule-dark)] hover:shadow-[inset_0_0_0_1px_var(--color-paper)]',
    quiet: 'text-paper px-0! hover:text-champagne',
  },
}

/**
 * Rectangular, architectural buttons. Renders a link when given `href`.
 * The arrow nudges forward on hover and focus; nothing depends on hover.
 */
export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', tone = 'light', arrow = variant !== 'secondary', size = 'md', className, children } = props
  const classes = cx(
    'group/btn inline-flex text-center items-center justify-center gap-3 rounded-[var(--radius-hair)] font-display font-semibold tracking-[-0.005em]',
    'transition-[background-color,color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-architect)]',
    'disabled:cursor-not-allowed disabled:opacity-50',
    size === 'lg' ? 'min-h-14 px-7 text-base' : 'min-h-12 px-5 text-[0.9375rem]',
    styles[tone][variant],
    className,
  )
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowIcon className="size-[18px] shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-architect)] group-hover/btn:translate-x-1 group-focus-visible/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
      )}
    </>
  )
  if (props.href !== undefined) {
    const { href, newTab } = props as AsLink
    const external = /^https?:\/\//.test(href)
    return external ? (
      <a href={href} className={classes} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={classes} target={newTab ? '_blank' : undefined}>
        {inner}
      </Link>
    )
  }
  const { variant: _v, tone: _t, arrow: _a, size: _s, className: _c, children: _ch, type = 'button', ...rest } = props as AsButton
  return (
    <button type={type} className={classes} {...rest}>
      {inner}
    </button>
  )
}
