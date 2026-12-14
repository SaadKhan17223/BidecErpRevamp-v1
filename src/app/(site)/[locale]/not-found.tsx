'use client'

import { useParams } from 'next/navigation'

import { isLocale, localePrefix } from '@/i18n/config'
import { labels } from '@/i18n/labels'

/** Unknown URLs. Language follows the URL (/ar/… shows Arabic). */
export default function NotFound() {
  const params = useParams<{ locale?: string }>()
  const locale = isLocale(params?.locale) ? params.locale : 'en'
  const L = labels(locale)
  return (
    <div className="doc">
      <section className="nf__main nf__main--in" aria-labelledby="nf-h">
        <p className="nf__code">404</p>
        <h1 id="nf-h" className="nf__h">{L.notFoundTitle}</h1>
        <p className="nf__p">{L.notFoundBody}</p>
        <div className="nf__act">
          <a className="nf__btn" href={localePrefix(locale) || '/'}>
            {L.goHome}
          </a>
        </div>
      </section>
    </div>
  )
}
