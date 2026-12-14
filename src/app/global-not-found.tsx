import type { Metadata } from 'next'

import Link from '@/components/ui/Link'
import { fontVariables } from '@/fonts'

import '@/styles/globals.css'

export const metadata: Metadata = { title: 'Page not found · BidecERP', robots: { index: false } }

/** Any URL the site does not have: the brand's 404, with a way back. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="nf">
        <header className="nf__bar">
          <Link href="/" aria-label="BidecERP home">
            {/* eslint-disable-next-line @next/next/no-img-element -- the supplied logo, unaltered */}
            <img src="/brand/bidecerp-logo-white.png" alt="BidecERP" width={1167} height={208} />
          </Link>
        </header>
        <main className="nf__main">
          <p className="nf__code">404</p>
          <h1 className="nf__h">This page isn’t here.</h1>
          <p className="nf__p">The address may be mistyped, or the page has moved. Everything else is one click away.</p>
          <div className="nf__act">
            <Link className="nf__btn" href="/">
              Go to the homepage
            </Link>
            <Link className="nf__link" href="/contact-us/">
              Book a consultation
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
