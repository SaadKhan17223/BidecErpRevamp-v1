import { NextResponse, type NextRequest } from 'next/server'

import { loadRedirects, matchRedirect } from '@/lib/redirects'

/** Visitors from the Gulf (GCC) see Arabic first. */
const ARABIC_FIRST = new Set(['SA', 'AE', 'QA', 'KW', 'BH', 'OM'])
/** The visitor's own choice of language, set by the language switch. */
export const LOCALE_COOKIE = 'bidec-locale'
const BOTS = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|linkedin|embedly|preview|lighthouse/i

/**
 * Where the visitor is: the edge or proxy in front of the site tells us.
 * Vercel sends x-vercel-ip-country; Cloudflare (recommended in front of the
 * VPS) sends cf-ipcountry; an Nginx GeoIP2 module can send x-country-code.
 */
function countryOf(req: NextRequest) {
  return (req.headers.get('x-vercel-ip-country') ?? req.headers.get('cf-ipcountry') ?? req.headers.get('x-country-code') ?? '').toUpperCase()
}

/** First visit only: a Gulf visitor, or a browser set to Arabic, starts in Arabic. */
function prefersArabic(req: NextRequest) {
  const chosen = req.cookies.get(LOCALE_COOKIE)?.value
  if (chosen === 'en' || chosen === 'ar') return chosen === 'ar'
  if (BOTS.test(req.headers.get('user-agent') ?? '')) return false // search engines index both languages as they are
  const country = countryOf(req)
  if (country) return ARABIC_FIRST.has(country)
  return /^ar\b/i.test(req.headers.get('accept-language') ?? '')
}

/**
 * Runs before every public page request:
 * 1. canonical trailing slash (308)
 * 2. CMS-managed redirects (301/302) and retirements (410)
 * 3. locale routing: English lives at the root and is rewritten internally to
 *    /en; Arabic lives under /ar; a direct /en/… URL redirects to the root.
 */
export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl

  // Canonical page URLs end with "/" (files such as /robots.txt do not).
  if (!pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname)) {
    // Built from req.url: NextURL re-formats the pathname and would drop the slash.
    return NextResponse.redirect(new URL(`${pathname}/${search}`, req.url), 308)
  }

  const rule = matchRedirect(pathname, await loadRedirects(req.nextUrl.origin))
  if (rule) {
    if (rule.statusCode === '410') {
      return new NextResponse('This page has been permanently removed.', { status: 410, headers: { 'content-type': 'text/plain; charset=utf-8' } })
    }
    return NextResponse.redirect(new URL(rule.to ?? '/', req.url), rule.statusCode === '302' ? 302 : 301)
  }

  if (pathname === '/en/' || pathname.startsWith('/en/')) {
    return NextResponse.redirect(new URL(`${pathname.slice(3) || '/'}${search}`, req.url), 308)
  }
  if (pathname === '/ar/' || pathname.startsWith('/ar/')) return NextResponse.next()

  // An English address asked for by someone who reads Arabic first (and has
  // not chosen English): send them to the same page in Arabic.
  if (req.method === 'GET' && !req.nextUrl.searchParams.has('lang') && prefersArabic(req)) {
    const res = NextResponse.redirect(new URL(`/ar${pathname}${search}`, req.url), 307)
    res.headers.set('vary', 'cookie, accept-language')
    return res
  }

  return NextResponse.rewrite(new URL(`/en${pathname}${search}`, req.url))
}

export const config = {
  matcher: ['/((?!admin|api|next|_next|brand|og|favicon.ico|robots.txt|sitemap.xml|llms.txt|models|posters|fonts|assets|logos|icon|apple-icon).*)'],
}
