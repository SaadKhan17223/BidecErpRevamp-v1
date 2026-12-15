'use client'

import { usePathname } from 'next/navigation'

/**
 * Switches to the same page in the other language and remembers the choice
 * (a year), so a Gulf visitor who picks English stays in English and anyone
 * who picks Arabic stays in Arabic.
 */
export function LanguageSwitch({ locale, label, ariaLabel, className = 'nav__link nav__lang' }: { locale: 'en' | 'ar'; label: string; ariaLabel: string; className?: string }) {
  const path = usePathname() || '/'
  const other = locale === 'en' ? 'ar' : 'en'
  const bare = path.replace(/^\/(ar|en)(?=\/|$)/, '') || '/'
  const href = other === 'ar' ? `/ar${bare === '/' ? '/' : bare}` : bare
  return (
    <a
      className={className}
      href={href}
      hrefLang={other}
      lang={other}
      aria-label={ariaLabel}
      onClick={() => {
        document.cookie = `bidec-locale=${other}; path=/; max-age=31536000; samesite=lax`
      }}
    >
      {label}
    </a>
  )
}
