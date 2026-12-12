import type { RoutableCollection } from './paths'

/** Maps a URL (as path segments) to the collection and slug that own it. */
export type Resolved =
  | { kind: 'doc'; collection: RoutableCollection; slug: string; candidates?: RoutableCollection[] }
  | { kind: 'archive'; field: 'categories' | 'tags'; slug: string }

const PREFIX: Record<string, Exclude<RoutableCollection, 'pages' | 'services'>> = {
  'erp-platforms': 'platforms',
  odoo: 'odoo-services',
  'real-estate-erp': 'real-estate-modules',
  industries: 'industries',
  'case-studies': 'case-studies',
  blog: 'articles',
}

export function resolvePath(segments: string[]): Resolved | null {
  const parts = segments.map((s) => decodeURIComponent(s)).filter(Boolean)
  if (parts.length === 1) {
    // Root-level: a Page (about-us, contact-us, directories…) or a Service
    // (live URLs such as /erp-implementation-services/ are preserved).
    return { kind: 'doc', collection: 'pages', slug: parts[0], candidates: ['pages', 'services'] }
  }
  if (parts.length === 2 && PREFIX[parts[0]]) return { kind: 'doc', collection: PREFIX[parts[0]], slug: parts[1] }
  if (parts.length === 3 && parts[0] === 'blog' && (parts[1] === 'category' || parts[1] === 'tag')) {
    return { kind: 'archive', field: parts[1] === 'category' ? 'categories' : 'tags', slug: parts[2] }
  }
  return null
}
