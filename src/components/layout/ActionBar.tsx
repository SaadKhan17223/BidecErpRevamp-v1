import type { Locale } from '@/i18n/config'
import { getGlobal, resolveLink } from '@/lib/cms'
import { al } from '@/i18n/builtin'

/** The kit's phone bar (nav.actionbar): the main action, word for word as in the nav. */
export async function ActionBar({ locale }: { locale: Locale }) {
  const nav = await getGlobal('navigation', locale)
  const cta = resolveLink(nav.primaryCta, locale)
  if (!cta) return null
  return (
    <nav className="actionbar" aria-label={al('Quick actions')}>
      <a className="btn btn--primary" href={cta.href}>
        {cta.label}
      </a>
    </nav>
  )
}
