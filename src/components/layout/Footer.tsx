import type { Locale } from '@/i18n/config'
import { localePrefix } from '@/i18n/config'
import { getGlobal, resolveLink, resolveLinks } from '@/lib/cms'
import { al, tl } from '@/i18n/builtin'

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
)

/**
 * The page's last screen in the kit's markup: footer.closing, row 1 the close
 * (close-type: the h2, one line and the main action as the one big button),
 * row 2 the link columns and the legal row, on the inverse ground so the white
 * logo stands on dark. The close comes from Site settings → Closing call to
 * action, the columns from the Footer global.
 */
export async function Footer({ locale }: { locale: Locale }) {
  const [footer, settings] = await Promise.all([getGlobal('footer', locale), getGlobal('site-settings', locale)])
  const columns = (footer.columns ?? [])
    .map((c) => ({ heading: c.heading, links: resolveLinks(c.links, locale) }))
    .filter((c) => c.links.length)
    .slice(0, 4)
  const legal = resolveLinks(footer.legalLinks, locale)
  const close = settings.closingCta
  const action = resolveLink(close?.link, locale)
  const contact = settings.contact
  const year = new Date().getFullYear()

  return (
    <footer className="footer closing footer--dark ground-inverse g2m" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{close?.heading || action?.label}</h2>
            {close?.body && <p>{close.body}</p>}
          </div>
          {action && (
            <a className="btn btn--primary closing__btn" href={action.href}>
              {action.label}
              <Arrow />
            </a>
          )}
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href={localePrefix(locale) || '/'} aria-label={al('BidecERP home')}>
                <img src="/brand/bidecerp-logo-white.png" alt="BidecERP" width={1167} height={208} />
              </a>
              {footer.statement && <p className="footer__lede">{footer.statement}</p>}
              {contact?.email && (
                <p className="footer__lede">
                  <a className="link" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </p>
              )}
            </div>
            {columns.map((col, i) => (
              <nav className={i === 0 ? 'span-2 start-7 footer__col' : 'span-2 footer__col'} key={col.heading} aria-label={col.heading}>
                <h3>{col.heading}</h3>
                <ul>
                  {col.links.slice(0, 8).map((l) => (
                    <li key={l.href}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="footer__legal">
            <span>
              © {year} BidecERP{' '}
              {legal.map((l) => (
                <span key={l.href}>
                  &nbsp; <a href={l.href}>{l.label}</a>
                </span>
              ))}
              &nbsp; {tl(locale, 'Product names and logos are trademarks of their owners.')}
            </span>
            <div className="socials">
              {(settings.socials ?? []).map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.platform === 'x' ? 'X' : s.platform === 'linkedin' ? 'LinkedIn' : s.platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
