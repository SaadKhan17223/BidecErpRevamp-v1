import type { AnchorHTMLAttributes } from 'react'

/**
 * Plain document links. Every internal navigation is a full page load, so the
 * design kit's scripts (motion, moments, fragments) start cleanly on each page
 * and the browser's cross-document view transition plays between pages.
 */
export default function Link({ href, prefetch: _prefetch, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; prefetch?: boolean }) {
  return <a href={href} {...rest} />
}
