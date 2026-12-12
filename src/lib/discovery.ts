import { unstable_cache } from 'next/cache'

import { getPayloadClient } from './cms'
import { pathFor, ROUTABLE, type RoutableCollection } from './paths'

export type Entry = { collection: RoutableCollection; slug: string; title: string; summary: string; updatedAt: string; path: string }

/**
 * Every published, indexable document, for sitemap.xml and llms.txt.
 * Cached and invalidated by the same tags as the pages themselves.
 */
/** True when a listing page (blog, case studies) has nothing published to list. */
export async function isEmptyListing(slug: string): Promise<boolean> {
  if (slug !== 'blog' && slug !== 'case-studies') return false
  const entries = await getPublishedEntries()
  return !entries.some((e) => e.collection === (slug === 'blog' ? 'articles' : 'case-studies'))
}

export const getPublishedEntries = unstable_cache(
  async (): Promise<Entry[]> => {
    const payload = await getPayloadClient()
    const out: Entry[] = []
    for (const collection of Object.keys(ROUTABLE) as RoutableCollection[]) {
      const res = await payload.find({
        collection,
        where: { _status: { equals: 'published' } },
        limit: 1000,
        depth: 0,
        locale: 'en',
        sort: collection === 'articles' ? '-publishedAt' : undefined,
      })
      for (const doc of res.docs as unknown as Array<Record<string, unknown>>) {
        const seo = doc.seo as { noIndex?: boolean } | undefined
        if (seo?.noIndex || doc.template === 'confirmation') continue
        const slug = String(doc.slug ?? '')
        if (!slug) continue
        out.push({
          collection,
          slug,
          title: String(doc.title ?? ''),
          summary: String(doc.summary ?? doc.excerpt ?? ''),
          updatedAt: String(doc.updatedAt ?? new Date().toISOString()),
          path: pathFor(collection, slug),
        })
      }
    }
    // Listing pages with nothing published yet are thin content: keep them out of the sitemap.
    const hasArticles = out.some((e) => e.collection === 'articles')
    const hasCases = out.some((e) => e.collection === 'case-studies')
    return out.filter((e) => !(e.collection === 'pages' && ((e.slug === 'blog' && !hasArticles) || (e.slug === 'case-studies' && !hasCases))))
  },
  ['published-entries'],
  { tags: ['sitemap', ...Object.keys(ROUTABLE)] },
)
