'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

import { Button } from '@/components/ui/Button'
import { ArrowIcon, ChevronIcon, CloseIcon, MenuIcon } from '@/components/ui/icons'
import type { UIStrings } from '@/i18n/ui'
import { cx } from '@/lib/cx'

export type NavChild = { label: string; href: string; description?: string | null; newTab?: boolean }
export type NavItem = NavChild & { children: NavChild[] }

type Props = {
  items: NavItem[]
  cta: NavChild | null
  homeHref: string
  locale: { current: string; showSwitch: boolean; switchLabel: string; switchAria: string }
  t: Pick<UIStrings, 'openMenu' | 'closeMenu' | 'mainNav' | 'overview'>
}

const HOVER_DELAY = 140

/**
 * Site header on the dark surface (the supplied logo is white-only).
 * Desktop: mega-menu panels open on click, keyboard or hover-intent; nothing
 * is hover-only. Mobile: full-screen dialog with focus trap and scroll lock.
 */
export function HeaderNav({ items, cta, homeHref, locale, t }: Props) {
  const [open, setOpen] = useState<number | null>(null)
  const [mobile, setMobile] = useState(false)
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const id = useId()
  const switchHref = locale.showSwitch ? alternatePath(pathname, locale.current) : null

  // Close everything on navigation (state reset during render, per React guidance).
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(null)
    setMobile(false)
  }

  const close = useCallback((returnFocus = false) => {
    setOpen((current) => {
      if (returnFocus && current !== null) triggerRefs.current[current]?.focus()
      return null
    })
  }, [])

  // Esc and outside click close the desktop panel.
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close(true)
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open, close])

  const hover = (index: number | null) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    if (hoverTimer.current) clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setOpen(index), HOVER_DELAY)
  }

  return (
    <header ref={headerRef} className="surface-dark sticky top-0 z-50" onPointerLeave={hover(null)}>
      <div className="container-page flex h-16 items-center gap-6 xl:h-[4.5rem] xl:gap-8">
        <Link href={homeHref} className="shrink-0 py-2" aria-label="BidecERP">
          <Image src="/brand/bidecerp-logo-white.png" alt="BidecERP" width={1167} height={208} priority sizes="146px" className="h-[22px] w-auto xl:h-[26px]" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label={t.mainNav} className="hidden flex-1 xl:block">
          <ul className="flex items-center gap-0.5">
            {items.map((item, i) => (
              <li key={item.href} onPointerEnter={item.children.length ? hover(i) : hover(null)}>
                {item.children.length ? (
                  <button
                    ref={(el) => {
                      triggerRefs.current[i] = el
                    }}
                    type="button"
                    aria-expanded={open === i}
                    aria-controls={`${id}-panel-${i}`}
                    onClick={() => setOpen(open === i ? null : i)}
                    className={cx(
                      'flex items-center gap-1.5 whitespace-nowrap px-3 py-2 font-display text-[0.9375rem] font-medium transition-colors',
                      open === i ? 'text-champagne' : 'text-paper hover:text-champagne',
                    )}
                  >
                    {item.label}
                    <ChevronIcon className={cx('size-3.5 transition-transform duration-[var(--duration-base)]', open === i && 'rotate-180')} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className="block whitespace-nowrap px-3 py-2 font-display text-[0.9375rem] font-medium text-paper transition-colors hover:text-champagne aria-[current=page]:text-champagne"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-4">
          {switchHref && (
            <Link href={switchHref} hrefLang={locale.current === 'en' ? 'ar' : 'en'} aria-label={locale.switchAria} className="hidden whitespace-nowrap px-2 py-2 font-display text-small text-paper-muted transition-colors hover:text-paper xl:block">
              {locale.switchLabel}
            </Link>
          )}
          {cta && (
            <span className="hidden md:block">
              <Button href={cta.href} tone="dark" className="whitespace-nowrap">
                {cta.label}
              </Button>
            </span>
          )}
          <button type="button" onClick={() => setMobile(true)} aria-label={t.openMenu} aria-expanded={mobile} aria-controls={`${id}-mobile`} className="-me-2 grid size-11 place-items-center text-paper xl:hidden">
            <MenuIcon className="size-6" />
          </button>
        </div>
      </div>

      {/* Desktop mega-menu panels */}
      <div className="hidden xl:block">
      {items.map((item, i) =>
        item.children.length ? (
          <div
            key={item.href}
            id={`${id}-panel-${i}`}
            hidden={open !== i}
            onPointerEnter={hover(i)}
            className="surface-dark absolute inset-x-0 top-full border-t border-rule-dark shadow-[0_24px_48px_-24px_rgb(0_0_0/0.5)]"
          >
            <div className="container-page grid grid-cols-12 gap-8 py-12">
              <div className="col-span-4 pe-8">
                <p className="label text-champagne">{item.label}</p>
                {item.description && <p className="mt-4 text-small text-paper-muted">{item.description}</p>}
                {!item.children.some((c) => c.href === item.href) && <Link href={item.href} className="group mt-8 inline-flex items-center gap-2 font-display font-semibold text-paper hover:text-champagne">
                  {t.overview}
                  <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>}
              </div>
              <ul className={cx('col-span-8 grid gap-x-8 border-s border-rule-dark ps-8', item.children.length > 8 ? 'grid-cols-3' : 'grid-cols-2')}>
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link href={child.href} target={child.newTab ? '_blank' : undefined} className="group block border-b border-rule-dark py-4">
                      <span className="flex items-center justify-between gap-4 font-display text-[0.9375rem] font-semibold text-paper group-hover:text-champagne">
                        {child.label}
                        <ArrowIcon className="size-4 shrink-0 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100 rtl:group-hover:-translate-x-1" />
                      </span>
                      {child.description && <span className="mt-1 block text-small text-paper-muted">{child.description}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null,
      )}
      </div>

      <MobileMenu id={`${id}-mobile`} open={mobile} onClose={() => setMobile(false)} items={items} cta={cta} switchHref={switchHref} locale={locale} t={t} homeHref={homeHref} />
    </header>
  )
}

/**
 * Same page in the other language. Slugs are shared today; Phase 6 passes
 * page-specific alternates when an Arabic slug differs.
 */
function alternatePath(pathname: string, current: string) {
  if (current === 'ar') return pathname.replace(/^\/ar(?=\/|$)/, '') || '/'
  return `/ar${pathname === '/' ? '/' : pathname}`
}

function MobileMenu({ id, open, onClose, items, cta, locale, switchHref, t, homeHref }: { id: string; open: boolean; onClose: () => void; switchHref: string | null } & Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [expanded, setExpanded] = useState<number | null>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !dialogRef.current) return
      // Focus trap
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div ref={dialogRef} id={id} role="dialog" aria-modal="true" aria-label={t.mainNav} className="surface-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto xl:hidden">
      <div className="container-page flex h-16 shrink-0 items-center justify-between">
        <Link href={homeHref} onClick={onClose} aria-label="BidecERP" className="py-2">
          <Image src="/brand/bidecerp-logo-white.png" alt="BidecERP" width={1167} height={208} sizes="124px" className="h-[22px] w-auto" />
        </Link>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t.closeMenu} className="-me-2 grid size-11 place-items-center text-paper">
          <CloseIcon className="size-6" />
        </button>
      </div>
      <nav aria-label={t.mainNav} className="container-page flex-1 pb-10 pt-6">
        <ol className="border-t border-rule-dark">
          {items.map((item, i) => (
            <li key={item.href} className="border-b border-rule-dark">
              {item.children.length ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expanded === i}
                    aria-controls={`${id}-sub-${i}`}
                    onClick={() => setExpanded(expanded === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-start font-display text-h3 font-semibold text-paper"
                  >
                    <span className="flex items-baseline gap-4">
                      <span aria-hidden="true" className="label text-accent">{String(i + 1).padStart(2, '0')}</span>
                      {item.label}
                    </span>
                    <ChevronIcon className={cx('size-5 shrink-0 transition-transform duration-[var(--duration-base)]', expanded === i && 'rotate-180')} />
                  </button>
                  <ul id={`${id}-sub-${i}`} hidden={expanded !== i} className="pb-5 ps-10">
                    {!item.children.some((c) => c.href === item.href) && (
                      <li>
                        <Link href={item.href} className="block py-2.5 font-display font-semibold text-champagne">
                          {t.overview}
                        </Link>
                      </li>
                    )}
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="block py-2.5 text-paper-muted hover:text-paper">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link href={item.href} className="flex items-baseline gap-4 py-5 font-display text-h3 font-semibold text-paper">
                  <span aria-hidden="true" className="label text-accent">{String(i + 1).padStart(2, '0')}</span>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-4">
          {cta && (
            <Button href={cta.href} tone="dark" size="lg" className="w-full">
              {cta.label}
            </Button>
          )}
          {switchHref && (
            <Link href={switchHref} hrefLang={locale.current === 'en' ? 'ar' : 'en'} aria-label={locale.switchAria} className="self-start py-2 font-display text-paper-muted hover:text-paper">
              {locale.switchLabel}
            </Link>
          )}
        </div>
      </nav>
    </div>
  )
}
