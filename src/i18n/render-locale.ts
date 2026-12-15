import { cache, use } from 'react'

import type { Locale } from './config'
import { LocaleContext } from './LocaleContext'

/**
 * The language of the page being rendered, for code that is not handed the
 * locale (the drawings' accessible names). Server components read a
 * per-request value set by the locale layout and pages (React cache); client
 * components read LocaleContext. Called during render only.
 */
const store = cache(() => ({ locale: null as Locale | null }))

export function setRenderLocale(locale: Locale) {
  store().locale = locale
}

export function renderLocale(): Locale {
  const fromServer = store().locale
  if (fromServer) return fromServer
  // In a server component LocaleContext is only a client reference: nothing to read.
  const isContext = (LocaleContext as unknown as { $$typeof?: symbol }).$$typeof === Symbol.for('react.context')
  // `use` may be called conditionally; this runs during a client component's render.
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const fromContext = isContext ? use(LocaleContext) : null
  if (fromContext) return fromContext
  return 'en'
}
