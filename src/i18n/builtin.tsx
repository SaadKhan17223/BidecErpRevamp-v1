import type { ReactNode } from 'react'

import AR from './builtin-ar.json'
import type { Locale } from './config'
import { renderLocale } from './render-locale'

/**
 * Arabic for the text that is built into the design rather than typed in the
 * CMS: the drawings, the mock-ups, the opening film, the 3D tags and the
 * interface. One dictionary, English → Arabic (builtin-ar.json).
 *
 * Drawings carry both languages and the page's <html lang> shows one
 * (.l-en / .l-ar, see globals.css), so they work in server and client
 * components alike without passing the locale down.
 */
const DICT = AR as Record<string, string>

/** Dev aid: I18N_COLLECT=1 records every English string that has no Arabic yet. */
const missing: Set<string> | null = typeof window === 'undefined' && process.env.I18N_COLLECT === '1' ? new Set() : null
function note(s: string) {
  if (!missing || DICT[s] !== undefined || missing.has(s)) return
  missing.add(s)
  void import('node:fs').then((fs) => fs.appendFileSync('/tmp/i18n-missing.txt', JSON.stringify(s) + '\n'))
}

const worth = (s: string) => /[A-Za-z]{2}/.test(s)

/** The Arabic for an English string, or the English when there is none. */
export const tl = (locale: Locale, s: string) => {
  if (locale !== 'ar' || !worth(s)) return s
  note(s)
  return DICT[s] ?? s
}

/** Both languages inside SVG <text>: two tspans, one shown by the page language. */
export function trs(x: ReactNode): ReactNode {
  if (typeof x !== 'string' || !worth(x)) return x
  note(x)
  const a = DICT[x]
  if (!a) return x
  return (
    <>
      <tspan className="l-en">{x}</tspan>
      <tspan className="l-ar">{a}</tspan>
    </>
  )
}

/** Both languages in HTML, for components that do not know the page language. */
export function Tr({ children }: { children: string }) {
  if (!worth(children)) return children
  note(children)
  const a = DICT[children]
  if (!a) return children
  return (
    <>
      <span className="l-en">{children}</span>
      <span className="l-ar">{a}</span>
    </>
  )
}

/** The Arabic for a canvas or other client-side text, read from the page language. */
export const tlDoc = (s: string) => (typeof document !== 'undefined' && document.documentElement.lang === 'ar' ? (DICT[s] ?? s) : s)

/** An accessible name (aria-label) in the language of the page being rendered. */
export const al = (s: string) => tl(renderLocale(), s)
