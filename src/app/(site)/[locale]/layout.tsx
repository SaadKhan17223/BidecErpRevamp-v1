import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import Script from 'next/script'

import '@/styles/globals.css'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { PreviewBar } from '@/components/layout/PreviewBar'
import { RevealObserver } from '@/components/ui/RevealObserver'
import { fontVariables } from '@/fonts'
import { dirOf, isLocale, LOCALES } from '@/i18n/config'
import { ui } from '@/i18n/ui'
import { getGlobal, isPreview } from '@/lib/cms'
import { serverURL } from '@/lib/paths'
import { graph, organizationLd, websiteLd } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

/**
 * Runs before first paint:
 *  - marks JS-capable browsers (scroll reveal applies only then)
 *  - the opening sequence plays once per browser session; any key, click,
 *    scroll or touch ends it, and it is marked done after 2.6 s regardless
 */
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('bidec:opening')){d.classList.add('opening-skip');return}sessionStorage.setItem('bidec:opening','1')}catch(e){d.classList.add('opening-skip');return}var ev=['keydown','pointerdown','wheel','touchstart'];function end(){d.classList.add('opening-done');ev.forEach(function(e){removeEventListener(e,end)})}ev.forEach(function(e){addEventListener(e,end,{passive:true})});setTimeout(end,2600)})()`

export const dynamicParams = false
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }))

export const viewport: Viewport = { themeColor: '#171d1a', colorScheme: 'light' }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const settings = await getGlobal('site-settings', locale)
  return {
    metadataBase: new URL(serverURL()),
    title: { default: settings.siteName, template: `%s${settings.defaultSeo?.titleSuffix ?? ' | BidecERP'}` },
    description: settings.defaultSeo?.description ?? undefined,
  }
}

/**
 * Root layout for the public site. English is served at the root and Arabic
 * under /ar (proxy.ts rewrites unprefixed paths to /en internally). Arabic is
 * only public once "Publish the Arabic site" is ticked in Site settings.
 */
export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const [settings, preview] = await Promise.all([getGlobal('site-settings', locale), isPreview()])
  if (locale === 'ar' && !settings.arabicPublic && !preview) notFound()
  const t = ui(locale)

  return (
    <html lang={locale} dir={dirOf(locale)} className={fontVariables} suppressHydrationWarning>
      <head>
        <Script id="boot" strategy="beforeInteractive">
          {BOOT}
        </Script>
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-[80] bg-champagne px-4 py-3 font-display font-semibold text-ink focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          {t.skipToContent}
        </a>
        {preview && <PreviewBar t={t} />}
        <Header locale={locale} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer locale={locale} />
        <JsonLd data={graph(organizationLd(settings), websiteLd(settings, locale))} />
        <RevealObserver />
      </body>
    </html>
  )
}
