'use client'

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

import { cx } from '@/lib/cx'

/**
 * WAI-ARIA tabs with roving focus (arrow keys, Home, End), automatic
 * activation, and RTL-aware arrow direction. All panels are rendered in the
 * HTML (inactive ones `hidden`) so their content stays crawlable.
 */
export function Tabs({ label, tabs, tone = 'light' }: { label: string; tabs: Array<{ id: string; label: ReactNode; content: ReactNode }>; tone?: 'light' | 'dark' }) {
  const [active, setActive] = useState(0)
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId()

  const focus = (i: number) => {
    const next = (i + tabs.length) % tabs.length
    setActive(next)
    refs.current[next]?.focus()
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
    const fwd = rtl ? 'ArrowLeft' : 'ArrowRight'
    const back = rtl ? 'ArrowRight' : 'ArrowLeft'
    if (e.key === fwd) focus(active + 1)
    else if (e.key === back) focus(active - 1)
    else if (e.key === 'Home') focus(0)
    else if (e.key === 'End') focus(tabs.length - 1)
    else return
    e.preventDefault()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKey} className={cx('flex gap-x-8 overflow-x-auto border-b [scrollbar-width:none]', tone === 'light' ? 'border-rule-strong' : 'border-rule-dark')}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            role="tab"
            type="button"
            id={`${base}-tab-${t.id}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cx(
              'relative -mb-px shrink-0 whitespace-nowrap py-4 font-display text-[0.9375rem] font-semibold transition-colors',
              'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left rtl:after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-[var(--duration-base)]',
              'aria-selected:after:scale-x-100',
              tone === 'light' ? 'text-ink-muted aria-selected:text-ink hover:text-ink' : 'text-paper-muted aria-selected:text-paper hover:text-paper',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`${base}-panel-${t.id}`} aria-labelledby={`${base}-tab-${t.id}`} hidden={i !== active} tabIndex={0} className="pt-8">
          {t.content}
        </div>
      ))}
    </div>
  )
}
