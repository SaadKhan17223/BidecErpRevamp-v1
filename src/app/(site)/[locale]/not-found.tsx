'use client'

import { useParams } from 'next/navigation'

import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { isLocale, localePrefix } from '@/i18n/config'
import { labels } from '@/i18n/labels'

/** Unknown URLs. Language follows the URL (/ar/… shows Arabic). */
export default function NotFound() {
  const params = useParams<{ locale?: string }>()
  const locale = isLocale(params?.locale) ? params.locale : 'en'
  const L = labels(locale)
  return (
    <div className="doc">
    <section className="surface-light relative py-[var(--spacing-section)]">
      <div aria-hidden="true" className="drafting-guides" />
      <div className="container-page relative">
        <Eyebrow index="404">{L.notFoundLabel}</Eyebrow>
        <h1 className="mt-6 max-w-3xl text-h1">{L.notFoundTitle}</h1>
        <p className="mt-6 max-w-xl text-lead text-ink-muted">{L.notFoundBody}</p>
        <div className="mt-10">
          <Button href={localePrefix(locale) || '/'}>{L.goHome}</Button>
        </div>
      </div>
    </section>
    </div>
  )
}
