import type { Metadata } from 'next'

import Link from '@/components/ui/Link'
import { fontVariables } from '@/fonts'

import '@/styles/globals.css'

export const metadata: Metadata = { title: 'Page not found · BidecERP', robots: { index: false } }

/** Before paint: an /ar/… address shows the Arabic half (globals.css hides the other language). */
const LANG = `try{if(/^\\/ar(\\/|$)/.test(location.pathname)){var h=document.documentElement;h.lang='ar';h.dir='rtl';document.title='الصفحة غير موجودة · BidecERP'}}catch(e){}`

/** Any URL the site does not have: the brand's 404, with a way back, in both languages. */
export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG }} />
      </head>
      <body className="nf">
        <header className="nf__bar">
          <Link href="/" aria-label="BidecERP">
            {/* eslint-disable-next-line @next/next/no-img-element -- the supplied logo, unaltered */}
            <img src="/brand/bidecerp-logo-white.png" alt="BidecERP" width={1167} height={208} />
          </Link>
        </header>
        <main className="nf__main">
          <p className="nf__code">404</p>
          <h1 className="nf__h">
            <span className="l-en">This page isn’t here.</span>
            <span className="l-ar">هذه الصفحة غير موجودة.</span>
          </h1>
          <p className="nf__p">
            <span className="l-en">The address may be mistyped, or the page has moved. Everything else is one click away.</span>
            <span className="l-ar">ربما كُتب العنوان بشكل خاطئ أو نُقلت الصفحة. وكل ما عدا ذلك على بُعد نقرة واحدة.</span>
          </p>
          <div className="nf__act">
            <Link className="nf__btn l-en" href="/">
              Go to the homepage
            </Link>
            <Link className="nf__btn l-ar" href="/ar/">
              الذهاب إلى الصفحة الرئيسية
            </Link>
            <Link className="nf__link l-en" href="/contact-us/">
              Book a consultation
            </Link>
            <Link className="nf__link l-ar" href="/ar/contact-us/">
              احجز استشارة
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
