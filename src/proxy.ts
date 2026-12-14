import { NextResponse, type NextRequest } from 'next/server'

import { loadRedirects, matchRedirect } from '@/lib/redirects'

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

  return NextResponse.rewrite(new URL(`/en${pathname}${search}`, req.url))
}

export const config = {
  matcher: ['/((?!admin|api|next|_next|brand|og|favicon.ico|robots.txt|sitemap.xml|llms.txt|models|posters|fonts|assets|logos|icon|apple-icon).*)'],
}
