/**
 * Public URL for every routable collection. Used by previews, the sitemap,
 * internal links and canonical URLs so a slug change only lives in one place.
 * Patterns follow the approved URL strategy: live slugs are preserved.
 */
export const ROUTABLE = {
  pages: (slug: string) => (slug === 'home' ? '/' : `/${slug}/`),
  services: (slug: string) => `/${slug}/`,
  platforms: (slug: string) => `/erp-platforms/${slug}/`,
  'odoo-services': (slug: string) => `/odoo/${slug}/`,
  'real-estate-modules': (slug: string) => `/real-estate-erp/${slug}/`,
  industries: (slug: string) => `/industries/${slug}/`,
  'case-studies': (slug: string) => `/case-studies/${slug}/`,
  articles: (slug: string) => `/blog/${slug}/`,
} as const

export type RoutableCollection = keyof typeof ROUTABLE

export const isRoutable = (slug: string): slug is RoutableCollection => slug in ROUTABLE

export const pathFor = (collection: RoutableCollection, slug: string, locale: string = 'en'): string => {
  const path = ROUTABLE[collection](slug)
  return locale === 'en' ? path : `/${locale}${path === '/' ? '/' : path}`
}

export const serverURL = (): string =>
  (process.env.NEXT_PUBLIC_SERVER_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')).replace(/\/$/, '')
