import { localePrefix, type Locale } from '@/i18n/config'
import { ui } from '@/i18n/ui'
import { getGlobal, isPreview, resolveLink } from '@/lib/cms'
import { pageVisual } from '@/components/visuals'

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/**
 * The site header in the design kit's markup (nav-mega on the inverse ground,
 * so the white BidecERP logo stands on dark). Every word, link and grey line
 * comes from the Navigation global; system.js adds the phone sheet, Esc and
 * aria-expanded, so this stays a server component with no script of its own.
 */
export async function Header({ locale }: { locale: Locale }) {
  const [nav, settings, preview] = await Promise.all([getGlobal('navigation', locale), getGlobal('site-settings', locale), isPreview()])
  const t = ui(locale)
  const home = localePrefix(locale) || '/'

  const items = (nav.items ?? []).flatMap((item) => {
    const link = resolveLink(item, locale)
    if (!link) return []
    const children = (item.children ?? []).flatMap((c) => {
      const l = resolveLink(c, locale)
      return l ? [{ label: l.label, href: l.href, description: c.description ?? '' }] : []
    })
    return [{ label: link.label, href: link.href, description: item.description ?? '', children }]
  })
  const cta = resolveLink(nav.primaryCta, locale)
  const arabicVisible = Boolean(settings.arabicPublic) || preview
  const otherLocale = locale === 'en' ? 'ar' : 'en'

  return (
    <header className="nav nav--tone">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          {t.skipToContent}
        </a>
        <a className="nav__logo" href={home} aria-label="BidecERP home">
          {/* The supplied logo, unaltered; white artwork, so it only sits on dark grounds. */}
          <img src="/brand/bidecerp-logo-white.png" alt="BidecERP" width={1167} height={208} />
        </a>
        <nav className="nav__links" aria-label={t.mainNav}>
          {items.map((item) => (
            <div className="nav__item" key={item.href}>
              <a className="nav__link" href={item.href}>
                {item.label}
                {item.children.length > 0 && <Chev />}
              </a>
              {item.children.length > 0 && (
                <div className="nav__menu">
                  <div className="wrap grid">
                    {chunk(item.children, Math.ceil(item.children.length / Math.min(3, Math.ceil(item.children.length / 4)))).map((col, i) => (
                      <div className="menu-col span-3" key={i}>
                        {i === 0 && <p className="t-label">{item.label}</p>}
                        {i > 0 && <p className="t-label" aria-hidden="true">&nbsp;</p>}
                        {col.map((c) => (
                          <a href={c.href} key={c.href}>
                            {c.label}
                            {c.description && <span>{c.description}</span>}
                          </a>
                        ))}
                      </div>
                    ))}
                    <a className="menu-card span-3 start-10" href={item.href}>
                      <div className="menu-card__art vz is-in" aria-hidden="true">
                        {pageVisual(item.href.split('/').filter((x) => x && x !== 'ar').pop())}
                      </div>
                      <span className="t-card">{item.label}</span>
                      {item.description && <span className="t-small muted">{item.description}</span>}
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          {arabicVisible && (
            <a className="nav__link" href={localePrefix(otherLocale) || '/'} hrefLang={otherLocale} lang={otherLocale} aria-label={t.switchLanguageLabel}>
              {t.switchLanguage}
            </a>
          )}
          {cta && (
            <a className="btn btn--primary" href={cta.href}>
              {cta.label}
            </a>
          )}
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label={t.openMenu}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  )
}

function chunk<T>(list: T[], size: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < list.length; i += Math.max(1, size)) out.push(list.slice(i, i + size))
  return out.slice(0, 3)
}
