'use client'

import { createContext, type ReactNode } from 'react'

import type { Locale } from './config'

/** The page's language for client components (and their server render). */
export const LocaleContext = createContext<Locale | null>(null)

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}
