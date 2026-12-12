import type { MetadataRoute } from 'next'

import { abs } from '@/lib/seo'

/**
 * All crawlers, including AI search and assistant crawlers, may read the
 * public site. Admin, API, preview and internal routes are excluded.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/next/', '/design-system/', '/ar/design-system/', '/og'] }],
    sitemap: abs('/sitemap.xml'),
  }
}
