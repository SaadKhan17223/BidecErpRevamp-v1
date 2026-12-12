import type { Metadata } from 'next'

import type { Locale } from '@/i18n/config'
import type { SiteSetting } from '@/payload-types'

import { ogPath } from './og'
import { serverURL } from './paths'

type Media = { url?: string | null; width?: number | null; height?: number | null; alt?: string | null } | number | null | undefined

/** Absolute URL for a site path. */
export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${serverURL()}${path.startsWith('/') ? path : `/${path}`}`)

/** The other-language URL for a path (English at the root, Arabic under /ar). */
export const alternatePath = (path: string, locale: Locale) => (locale === 'ar' ? path.replace(/^\/ar(?=\/)/, '') || '/' : `/ar${path}`)

/**
 * One place for page metadata: title, description, canonical, language
 * alternates (only once the Arabic site is public), Open Graph and Twitter.
 * Without an editor-chosen image, a branded image is generated from the title.
 */
export function buildMetadata({
  title,
  absoluteTitle,
  description,
  path,
  locale,
  settings,
  image,
  label,
  noIndex,
  canonical,
  type = 'website',
  publishedTime,
  modifiedTime,
}: {
  title: string
  absoluteTitle?: string | null
  description?: string | null
  path: string
  locale: Locale
  settings: SiteSetting
  image?: Media
  label?: string
  noIndex?: boolean | null
  canonical?: string | null
  type?: 'website' | 'article'
  publishedTime?: string | null
  modifiedTime?: string | null
}): Metadata {
  const url = abs(path)
  const desc = description || settings.defaultSeo?.description || undefined
  const picked = typeof image === 'object' && image?.url ? image : typeof settings.defaultSeo?.image === 'object' ? settings.defaultSeo.image : null
  const og = picked?.url
    ? { url: abs(picked.url), width: picked.width ?? 1200, height: picked.height ?? 630, alt: picked.alt ?? title }
    : { url: abs(ogPath(absoluteTitle || title, label ?? settings.siteName)), width: 1200, height: 630, alt: absoluteTitle || title }
  const languages = settings.arabicPublic
    ? { en: abs(locale === 'en' ? path : alternatePath(path, 'ar')), ar: abs(locale === 'ar' ? path : alternatePath(path, 'en')), 'x-default': abs(locale === 'en' ? path : alternatePath(path, 'ar')) }
    : undefined
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description: desc,
    alternates: { canonical: canonical || url, languages },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url,
      siteName: settings.siteName,
      title: absoluteTitle || title,
      description: desc,
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      images: [og],
      ...(type === 'article' ? { publishedTime: publishedTime ?? undefined, modifiedTime: modifiedTime ?? undefined } : {}),
    },
    twitter: { card: 'summary_large_image', title: absoluteTitle || title, description: desc, images: [og.url] },
  }
}

/* ------------------------------------------------------------- JSON-LD */

type Json = Record<string, unknown>

const ORG_ID = () => abs('/#organization')

/**
 * The organisation. Contact details are included only when an administrator
 * has ticked "confirmed" in Site settings, so unverified details never reach
 * search engines as structured facts.
 */
export function organizationLd(settings: SiteSetting): Json {
  const c = settings.contact
  const confirmed = Boolean(c?.confirmed)
  return {
    '@type': 'Organization',
    '@id': ORG_ID(),
    name: settings.siteName,
    url: abs('/'),
    logo: abs('/brand/bidecerp-logo-white.png'),
    ...(confirmed && c?.email ? { email: c.email } : {}),
    ...(confirmed && c?.phone ? { telephone: c.phone } : {}),
    ...(confirmed && c?.address ? { address: { '@type': 'PostalAddress', streetAddress: c.address } } : {}),
    ...((settings.socials ?? []).length ? { sameAs: (settings.socials ?? []).map((s) => s.url) } : {}),
  }
}

export const websiteLd = (settings: SiteSetting, locale: Locale): Json => ({
  '@type': 'WebSite',
  '@id': abs('/#website'),
  url: abs('/'),
  name: settings.siteName,
  inLanguage: locale,
  publisher: { '@id': ORG_ID() },
})

export const breadcrumbLd = (items: Array<{ label: string; href?: string }>, currentPath: string): Json => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: abs(c.href ?? currentPath) })),
})

export const serviceLd = ({ name, description, path, serviceType }: { name: string; description?: string | null; path: string; serviceType?: string }): Json => ({
  '@type': 'Service',
  '@id': `${abs(path)}#service`,
  name,
  description: description ?? undefined,
  url: abs(path),
  serviceType,
  provider: { '@id': ORG_ID() },
})

/** The Real Estate ERP product and its modules. No ratings, prices or reviews are asserted. */
export const softwareLd = ({ name, description, path, partOf }: { name: string; description?: string | null; path: string; partOf?: string }): Json => ({
  '@type': 'SoftwareApplication',
  '@id': `${abs(path)}#software`,
  name,
  description: description ?? undefined,
  url: abs(path),
  applicationCategory: 'BusinessApplication',
  publisher: { '@id': ORG_ID() },
  ...(partOf ? { isPartOf: { '@id': `${abs(partOf)}#software` } } : {}),
})

export const articleLd = (a: { headline: string; description?: string | null; path: string; datePublished?: string | null; dateModified?: string | null; authors: string[]; image?: string }): Json => ({
  '@type': 'BlogPosting',
  '@id': `${abs(a.path)}#article`,
  headline: a.headline,
  description: a.description ?? undefined,
  url: abs(a.path),
  mainEntityOfPage: abs(a.path),
  datePublished: a.datePublished ?? undefined,
  dateModified: a.dateModified ?? a.datePublished ?? undefined,
  author: a.authors.map((name) => ({ '@type': 'Person', name })),
  publisher: { '@id': ORG_ID() },
  image: a.image,
})

/** Case study: an article about a project, attributed to the organisation. */
export const caseStudyLd = (c: { headline: string; description?: string | null; path: string; about?: string[] }): Json => ({
  '@type': 'Article',
  '@id': `${abs(c.path)}#case-study`,
  headline: c.headline,
  description: c.description ?? undefined,
  url: abs(c.path),
  author: { '@id': ORG_ID() },
  publisher: { '@id': ORG_ID() },
  about: c.about?.map((name) => ({ '@type': 'Thing', name })),
})

export const faqLd = (items: Array<{ question: string; answer: string }>): Json | null =>
  items.length ? { '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) } : null

export const collectionPageLd = ({ name, description, path, items }: { name: string; description?: string | null; path: string; items: Array<{ name: string; path: string }> }): Json => ({
  '@type': 'CollectionPage',
  '@id': `${abs(path)}#page`,
  name,
  description: description ?? undefined,
  url: abs(path),
  mainEntity: { '@type': 'ItemList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.path) })) },
})

/** Wraps nodes in one @graph document. */
export const graph = (...nodes: Array<Json | null | undefined | false>) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) })
