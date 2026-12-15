import type { Metadata } from 'next'
import { setRenderLocale } from '@/i18n/render-locale'
import { notFound } from 'next/navigation'

import { ArticleTemplate, CaseStudyTemplate, IndustryTemplate, ModuleTemplate, OdooServiceTemplate, PlatformTemplate, ServiceTemplate } from '@/components/templates/details'
import { BlogTemplate, PageTemplate } from '@/components/templates/pages'
import { isLocale, LOCALES, type Locale } from '@/i18n/config'
import { getDoc, getGlobal, isPreview, publishedSlugs } from '@/lib/cms'
import { pathFor, type RoutableCollection } from '@/lib/paths'
import { buildMetadata } from '@/lib/seo'
import { isEmptyListing } from '@/lib/discovery'
import { resolvePath } from '@/lib/resolve'
import type { Article, CaseStudy, Category, Industry, OdooService, Page, Platform, RealEstateModule, Service, Tag } from '@/payload-types'

type Params = { params: Promise<{ locale: string; slug: string[] }> }
type AnyDoc = { title: string; slug?: string | null; summary?: string | null; excerpt?: string | null; seo?: { title?: string | null; description?: string | null; canonical?: string | null; noIndex?: boolean | null } | null; template?: string | null }

/** Unknown slugs render on request (and show the site's 404); the locale layout's `false` would skip it. */
export const dynamicParams = true

/** Pre-render every published document; anything published later renders on first request and is cached. */
export async function generateStaticParams() {
  const out: Array<{ locale: string; slug: string[] }> = []
  // Both languages share one slug per document, so every page is built in English and Arabic.
  const add = (path: string) => {
    for (const locale of LOCALES) out.push({ locale, slug: path.split('/').filter(Boolean) })
  }
  try {
    for (const c of ['pages', 'services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles'] as const) {
      for (const slug of await publishedSlugs(c)) if (!(c === 'pages' && slug === 'home')) add(pathFor(c, slug))
    }
  } catch {
    // Database not reachable at build time: pages render on demand instead.
  }
  return out
}

async function load(locale: Locale, segments: string[]): Promise<{ collection: RoutableCollection; doc: AnyDoc } | { archive: true; field: 'categories' | 'tags'; doc: Page; term: Category | Tag } | null> {
  const r = resolvePath(segments)
  if (!r) return null
  if (r.kind === 'archive') {
    const [blog, term] = await Promise.all([getDoc<Page>('pages', 'blog', locale), getDoc<Category | Tag>(r.field, r.slug, locale)])
    return blog && term ? { archive: true, field: r.field, doc: blog, term } : null
  }
  for (const collection of r.candidates ?? [r.collection]) {
    if (collection === 'pages' && r.slug === 'home') continue
    const doc = await getDoc<AnyDoc>(collection, r.slug, locale)
    if (doc) return { collection, doc }
  }
  return null
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  if (isLocale(locale)) setRenderLocale(locale)
  if (!isLocale(locale)) return {}
  const hit = await load(locale, slug)
  if (!hit) return {}
  const settings = await getGlobal('site-settings', locale)
  if ('archive' in hit) return { title: hit.term.title, robots: { index: false, follow: true } }
  const d = hit.doc as AnyDoc & { seo?: { image?: unknown } | null; coverImage?: unknown; publishedAt?: string | null; updatedAt?: string }
  return buildMetadata({
    title: d.title,
    absoluteTitle: d.seo?.title,
    description: d.seo?.description || d.summary || d.excerpt,
    path: pathFor(hit.collection, d.slug ?? '', locale),
    locale,
    settings,
    image: (d.seo?.image ?? d.coverImage) as never,
    label: LABEL[hit.collection],
    noIndex: d.seo?.noIndex || d.template === 'confirmation' || (hit.collection === 'pages' && (await isEmptyListing(d.slug ?? ''))),
    canonical: d.seo?.canonical,
    type: hit.collection === 'articles' ? 'article' : 'website',
    publishedTime: d.publishedAt,
    modifiedTime: d.updatedAt,
  })
}

/** Label printed on each page type's generated sharing image. */
const LABEL: Record<RoutableCollection, string> = {
  pages: 'BidecERP',
  services: 'ERP services',
  platforms: 'ERP platforms',
  'odoo-services': 'Odoo services',
  'real-estate-modules': 'Real Estate ERP',
  industries: 'Industries',
  'case-studies': 'Case study',
  articles: 'Insights',
}

/** Inner pages keep their own (Tailwind) layout inside .doc, out of the kit's one-section-per-screen rules. */
export default async function CatchAll(props: Params) {
  return <div className="doc">{await CatchAllInner(props)}</div>
}

async function CatchAllInner({ params }: Params) {
  const { locale, slug } = await params
  if (isLocale(locale)) setRenderLocale(locale)
  if (!isLocale(locale)) notFound()
  const [hit, preview] = await Promise.all([load(locale, slug), isPreview()])
  if (!hit) notFound()
  const ctx = { locale, preview }

  if ('archive' in hit) return <BlogTemplate doc={hit.doc} ctx={ctx} archive={{ field: hit.field, id: hit.term.id, title: hit.term.title }} />

  switch (hit.collection) {
    case 'pages': return <PageTemplate doc={hit.doc as unknown as Page} ctx={ctx} />
    case 'services': return <ServiceTemplate doc={hit.doc as unknown as Service} ctx={ctx} />
    case 'platforms': return <PlatformTemplate doc={hit.doc as unknown as Platform} ctx={ctx} />
    case 'odoo-services': return <OdooServiceTemplate doc={hit.doc as unknown as OdooService} ctx={ctx} />
    case 'real-estate-modules': return <ModuleTemplate doc={hit.doc as unknown as RealEstateModule} ctx={ctx} />
    case 'industries': return <IndustryTemplate doc={hit.doc as unknown as Industry} ctx={ctx} />
    case 'case-studies': return <CaseStudyTemplate doc={hit.doc as unknown as CaseStudy} ctx={ctx} />
    case 'articles': return <ArticleTemplate doc={hit.doc as unknown as Article} ctx={ctx} />
    default: notFound()
  }
}
