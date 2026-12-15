import type { Metadata } from 'next'
import { setRenderLocale } from '@/i18n/render-locale'
import { notFound } from 'next/navigation'

import { OpeningFilm } from '@/components/experience/OpeningFilm'
import { PlatformBand } from '@/components/experience/PlatformBand'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { PlaceholderNotice } from '@/components/ui/Editorial'
import { isLocale } from '@/i18n/config'
import { ui } from '@/i18n/ui'
import { getGlobal, getPage, isPreview } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (isLocale(locale)) setRenderLocale(locale)
  if (!isLocale(locale)) return {}
  const [page, settings] = await Promise.all([getPage('home', locale), getGlobal('site-settings', locale)])
  if (!page) return {}
  return buildMetadata({
    title: page.title,
    absoluteTitle: page.seo?.title || `${settings.siteName} — ${page.title}`,
    description: page.seo?.description || page.summary,
    path: locale === 'en' ? '/' : '/ar/',
    locale,
    settings,
    image: page.seo?.image,
    label: 'ERP consulting and Real Estate ERP',
    noIndex: page.seo?.noIndex,
    canonical: page.seo?.canonical,
  })
}

/** Homepage: the CMS page-builder layout of the "home" page (the showcase sections). */
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (isLocale(locale)) setRenderLocale(locale)
  if (!isLocale(locale)) notFound()
  const [page, preview] = await Promise.all([getPage('home', locale), isPreview()])
  if (!page) notFound()
  const notes = preview ? (page.contentPlaceholders ?? []).map((n) => n.note) : []
  return (
    <>
      {!preview && <OpeningFilm />}
      {notes.length > 0 && (
        <div className="container-page pt-6">
          <PlaceholderNotice heading={ui(locale).missingContent} notes={notes} />
        </div>
      )}
      <RenderBlocks blocks={(page.layout ?? []).slice(0, 1)} locale={locale} preview={preview} />
      {locale === 'en' && <PlatformBand />}
      <RenderBlocks blocks={(page.layout ?? []).slice(1)} locale={locale} preview={preview} />
    </>
  )
}
