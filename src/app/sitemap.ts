import type { MetadataRoute } from 'next'

import { getGlobal } from '@/lib/cms'
import { getPublishedEntries } from '@/lib/discovery'
import { abs, alternatePath } from '@/lib/seo'

const PRIORITY: Record<string, number> = { pages: 0.8, services: 0.8, 'real-estate-modules': 0.7, platforms: 0.7, 'odoo-services': 0.7, industries: 0.6, 'case-studies': 0.6, articles: 0.5 }

/** XML sitemap of published, indexable pages; regenerated when content is published. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [entries, settings] = await Promise.all([getPublishedEntries(), getGlobal('site-settings', 'en')])
  return entries.map((e) => ({
    url: abs(e.path),
    lastModified: e.updatedAt,
    priority: e.path === '/' ? 1 : PRIORITY[e.collection],
    alternates: settings.arabicPublic ? { languages: { en: abs(e.path), ar: abs(alternatePath(e.path, 'en')) } } : undefined,
  }))
}
