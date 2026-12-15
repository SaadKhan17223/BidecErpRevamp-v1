import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import type { Locale } from '@/i18n/config'
import { localePrefix } from '@/i18n/config'
import type { Config, Footer, Navigation, Page, SiteSetting } from '@/payload-types'
import { isRoutable, pathFor, ROUTABLE, type RoutableCollection } from '@/lib/paths'

export const getPayloadClient = () => getPayload({ config: configPromise })

export async function isPreview(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled
  } catch {
    return false
  }
}

type GlobalSlug = keyof Config['globals']
type GlobalMap = { navigation: Navigation; footer: Footer; 'site-settings': SiteSetting }

/** Every routable collection tag, so a renamed slug refreshes cached links. */
const LINK_TAGS = Object.keys(ROUTABLE)

/**
 * Reads a global. Visitors get the cached published version (invalidated by
 * tag on publish); preview mode reads the latest draft, including links to
 * unpublished pages, for signed-in editors only.
 */
export async function getGlobal<S extends GlobalSlug & keyof GlobalMap>(slug: S, locale: Locale): Promise<GlobalMap[S]> {
  const preview = await isPreview()
  const read = async () => {
    const payload = await getPayloadClient()
    return payload.findGlobal({ slug, locale, depth: 1, draft: preview, overrideAccess: preview, fallbackLocale: 'en' }) as Promise<GlobalMap[S]>
  }
  if (preview) return read()
  return unstable_cache(read, ['global', slug, locale], { tags: [`global:${slug}`, ...LINK_TAGS] })()
}

/* ------------------------------------------------------------------ links */

export type CMSLink = {
  type?: ('internal' | 'external') | null
  newTab?: boolean | null
  reference?: { relationTo: string; value: unknown } | null
  url?: string | null
  label?: string | null
}

export type ResolvedLink = { href: string; label: string; newTab: boolean; external: boolean }

/**
 * Turns a CMS link into a real href. Internal links resolve from the target's
 * current slug; a link to an unpublished or deleted page resolves to null and
 * is not rendered, so visitors never meet a dead link.
 */
export function resolveLink(link: CMSLink | null | undefined, locale: Locale): ResolvedLink | null {
  if (!link) return null
  const newTab = Boolean(link.newTab)
  if (link.type === 'external') {
    if (!link.url || link.url.trim() === '#') return null
    const external = /^https?:\/\//.test(link.url)
    const href = link.url.startsWith('/') ? `${localePrefix(locale)}${link.url}` : link.url
    return { href, label: link.label ?? link.url, newTab, external }
  }
  const ref = link.reference
  const doc = ref?.value
  if (!ref || !doc || typeof doc !== 'object' || !isRoutable(ref.relationTo)) return null
  const { slug, title } = doc as { slug?: string | null; title?: string | null }
  if (!slug) return null
  const path = ROUTABLE[ref.relationTo](slug)
  return { href: `${localePrefix(locale)}${path}`, label: link.label || title || slug, newTab, external: false }
}

export const resolveLinks = (links: Array<CMSLink | null | undefined> | null | undefined, locale: Locale) =>
  (links ?? []).map((l) => resolveLink(l, locale)).filter((l): l is ResolvedLink => l !== null)

/* ------------------------------------------------------------ documents */


/** Cache entries are scoped to the deployment, so content written by a build's migrations is never served stale. */
const BUILD = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || 'local'
const cached = <T,>(key: string[], tags: string[], preview: boolean, read: () => Promise<T>) =>
  preview ? read() : unstable_cache(read, [BUILD, ...key], { tags })()

/** A page by slug. Visitors get the published version; preview gets the latest draft. */
export async function getPage(slug: string, locale: Locale): Promise<Page | null> {
  const preview = await isPreview()
  return cached(['page', slug, locale], ['pages', `pages:${slug}`, ...LINK_TAGS], preview, async () => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      locale,
      fallbackLocale: 'en',
      depth: 2,
      limit: 1,
      draft: preview,
      overrideAccess: preview,
    })
    return (res.docs[0] as Page | undefined) ?? null
  })
}

export type ListItem = {
  id: string | number
  collection: RoutableCollection
  title: string
  slug: string
  href: string
  summary: string
  status: 'draft' | 'published'
  meta?: string
  extra: Record<string, unknown>
}

const SORT: Partial<Record<RoutableCollection, string>> = { articles: '-publishedAt', 'case-studies': '-updatedAt' }

/** Lists a routable collection for showcases. Only published items unless in preview. */
export async function getCollectionList(collection: Exclude<RoutableCollection, 'pages'>, locale: Locale, limit = 24): Promise<ListItem[]> {
  const preview = await isPreview()
  return cached(['list', collection, locale, String(limit)], [collection], preview, async () => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection,
      locale,
      fallbackLocale: 'en',
      depth: 1,
      limit,
      sort: SORT[collection] ?? 'order',
      draft: preview,
      overrideAccess: preview,
    })
    return res.docs.map((doc) => {
      const d = doc as unknown as Record<string, unknown> & { id: number; title: string; slug?: string | null; _status?: string }
      const slug = d.slug ?? String(d.id)
      const summary = String(d.summary ?? d.excerpt ?? '')
      let meta: string | undefined
      if (collection === 'platforms') meta = String(d.vendor ?? '')
      if (collection === 'case-studies') meta = String((d.client as { displayName?: string } | undefined)?.displayName ?? '')
      if (collection === 'articles' && d.publishedAt) meta = new Date(String(d.publishedAt)).toLocaleDateString(locale === 'ar' ? 'ar' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
      return {
        id: d.id,
        collection,
        title: d.title,
        slug,
        href: pathFor(collection, slug, locale),
        summary,
        status: d._status === 'published' ? 'published' : 'draft',
        meta,
        extra: d,
      } satisfies ListItem
    })
  })
}

/* ------------------------------------------------------- single documents */

type DocCollection = Exclude<RoutableCollection, 'pages'> | 'pages' | 'categories' | 'tags'

/** One document by slug, with relationships populated two levels deep. */
export async function getDoc<T = Record<string, unknown>>(collection: DocCollection, slug: string, locale: Locale): Promise<T | null> {
  const preview = await isPreview()
  return cached(['doc', collection, slug, locale], [collection, `${collection}:${slug}`, ...LINK_TAGS], preview, async () => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection,
      where: { slug: { equals: slug } },
      locale,
      fallbackLocale: 'en',
      depth: 2,
      limit: 1,
      draft: preview && collection !== 'categories' && collection !== 'tags',
      overrideAccess: preview,
    })
    if (res.docs[0] || locale === 'en') return (res.docs[0] as T | undefined) ?? null
    // Arabic not written yet (a new page has only its English slug): find it by the English
    // slug and show it with English as the fallback, rather than a 404.
    const en = await payload.find({ collection, where: { slug: { equals: slug } }, locale: 'en', depth: 0, limit: 1, draft: preview && collection !== 'categories' && collection !== 'tags', overrideAccess: preview, select: { slug: true } as never })
    const id = (en.docs[0] as { id?: number } | undefined)?.id
    if (!id) return null
    const doc = await payload.findByID({ collection, id, locale, fallbackLocale: 'en', depth: 2, draft: preview && collection !== 'categories' && collection !== 'tags', overrideAccess: preview, disableErrors: true })
    return (doc as T | null) ?? null
  })
}

/** Published slugs of a collection, for static generation. */
export async function publishedSlugs(collection: Exclude<RoutableCollection, 'pages'> | 'pages'): Promise<string[]> {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection, where: { _status: { equals: 'published' } }, limit: 500, depth: 0, select: { slug: true } as never })
  return res.docs.map((d) => (d as { slug?: string }).slug).filter((s): s is string => Boolean(s))
}

/** Articles filtered by category or tag slug (blog archives). */
export async function getArticles(locale: Locale, filter?: { field: 'categories' | 'tags'; id: number }) {
  const preview = await isPreview()
  return cached(['articles', locale, filter ? `${filter.field}:${filter.id}` : 'all'], ['articles', 'categories', 'tags'], preview, async () => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'articles',
      locale,
      fallbackLocale: 'en',
      depth: 1,
      limit: 100,
      sort: '-publishedAt',
      where: filter ? { [filter.field]: { in: [filter.id] } } : undefined,
      draft: preview,
      overrideAccess: preview,
    })
    return res.docs
  })
}
