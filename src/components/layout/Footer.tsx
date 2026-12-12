import Image from 'next/image'
import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import { ui } from '@/i18n/ui'
import { getGlobal, resolveLinks } from '@/lib/cms'

/** Footer on the dark surface. All text and links come from the CMS. */
export async function Footer({ locale }: { locale: Locale }) {
  const [footer, settings] = await Promise.all([getGlobal('footer', locale), getGlobal('site-settings', locale)])
  const t = ui(locale)
  const columns = (footer.columns ?? [])
    .map((c) => ({ heading: c.heading, links: resolveLinks(c.links, locale) }))
    .filter((c) => c.links.length)
  const legal = resolveLinks(footer.legalLinks, locale)
  const contact = settings.contact
  const year = new Date().getFullYear()

  return (
    <footer className="surface-dark relative overflow-hidden">
      <div aria-hidden="true" className="drafting-guides text-paper" />
      <div className="container-page relative py-[var(--spacing-section-sm)]">
        <div className="grid-page gap-y-12">
          <div className="col-span-full lg:col-span-5">
            <Image src="/brand/bidecerp-logo-white.png" alt="BidecERP" width={1167} height={208} sizes="180px" className="h-8 w-auto" />
            {footer.statement && <p className="mt-8 max-w-md text-lead text-paper-muted">{footer.statement}</p>}
          </div>

          {columns.length > 0 && (
            <nav aria-label={t.footerNav} className="col-span-full grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:col-span-7">
              {columns.map((col) => (
                <div key={col.heading}>
                  <h2 className="label text-champagne">{col.heading}</h2>
                  <ul className="mt-5 space-y-3">
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} target={l.newTab ? '_blank' : undefined} rel={l.external && l.newTab ? 'noopener noreferrer' : undefined} className="text-small text-paper-muted transition-colors hover:text-paper">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          )}
        </div>

        {(contact?.email || contact?.phone || contact?.address) && (
          <address className="mt-16 grid grid-cols-1 gap-6 border-t border-rule-dark pt-8 not-italic sm:grid-cols-3">
            {contact.email && (
              <div>
                <p className="label text-paper-muted">{t.email}</p>
                <a href={`mailto:${contact.email}`} className="mt-2 block font-display font-semibold text-paper hover:text-champagne">
                  {contact.email}
                </a>
              </div>
            )}
            {contact.phone && (
              <div>
                <p className="label text-paper-muted">{t.phone}</p>
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} dir="ltr" className="mt-2 block font-display font-semibold text-paper hover:text-champagne">
                  {contact.phone}
                </a>
              </div>
            )}
            {contact.address && (
              <div>
                <p className="label text-paper-muted">{t.address}</p>
                <p className="mt-2 text-small text-paper">{contact.address}</p>
              </div>
            )}
          </address>
        )}

        <div className="mt-12 flex flex-col gap-4 border-t border-rule-dark pt-6 text-small text-paper-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} BidecERP. {t.allRightsReserved}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-paper">
                  {l.label}
                </Link>
              </li>
            ))}
            {(settings.socials ?? []).map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-paper">
                  {s.platform === 'x' ? 'X' : s.platform === 'linkedin' ? 'LinkedIn' : s.platform}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
