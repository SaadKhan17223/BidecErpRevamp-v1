import type { MetadataRoute } from 'next'

import { abs } from '@/lib/seo'

/**
 * All crawlers, including AI search and assistant crawlers, may read the
 * public site. Admin, API, preview and internal routes are excluded.
 */
export default function robots(): MetadataRoute.Robots {
  // Staging and pre-launch deployments are closed to crawlers.
  if (process.env.SITE_INDEXABLE !== 'true' && process.env.SITE_INDEXABLE !== '1') {
    return { rules: [{ userAgent: '*', disallow: '/' }] }
  }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/next/', '/design-system/', '/ar/design-system/', '/og'] }],
    sitemap: abs('/sitemap.xml'),
  }
}
