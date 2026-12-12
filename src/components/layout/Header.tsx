import { localePrefix, type Locale } from '@/i18n/config'
import { ui } from '@/i18n/ui'
import { getGlobal, isPreview, resolveLink } from '@/lib/cms'

import { HeaderNav, type NavItem } from './HeaderNav'

/** Fetches navigation from the CMS and hands resolved links to the client nav. */
export async function Header({ locale }: { locale: Locale }) {
  const [nav, settings, preview] = await Promise.all([getGlobal('navigation', locale), getGlobal('site-settings', locale), isPreview()])
  const t = ui(locale)

  const items: NavItem[] = (nav.items ?? []).flatMap((item) => {
    const link = resolveLink(item, locale)
    if (!link) return []
    const children = (item.children ?? []).flatMap((c) => {
      const l = resolveLink(c, locale)
      return l ? [{ label: l.label, href: l.href, newTab: l.newTab, description: c.description }] : []
    })
    return [{ label: link.label, href: link.href, newTab: link.newTab, description: item.description, children }]
  })
  const cta = resolveLink(nav.primaryCta, locale)
  const arabicVisible = Boolean(settings.arabicPublic) || preview

  return (
    <HeaderNav
      items={items}
      cta={cta && { label: cta.label, href: cta.href }}
      homeHref={localePrefix(locale) || '/'}
      locale={{ current: locale, showSwitch: arabicVisible, switchLabel: t.switchLanguage, switchAria: t.switchLanguageLabel }}
      t={t}
    />
  )
}
