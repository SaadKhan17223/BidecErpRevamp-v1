import { describe, expect, it } from 'vitest'

import { resolvePath } from '@/lib/resolve'

describe('resolvePath', () => {
  it('resolves root slugs to pages, then services', () => {
    expect(resolvePath(['erp-implementation-services'])).toEqual({ kind: 'doc', collection: 'pages', slug: 'erp-implementation-services', candidates: ['pages', 'services'] })
  })
  it('resolves preserved live URLs under their sections', () => {
    expect(resolvePath(['odoo', 'odoo-consulting'])).toMatchObject({ collection: 'odoo-services', slug: 'odoo-consulting' })
    expect(resolvePath(['real-estate-erp', 'labor-management-software'])).toMatchObject({ collection: 'real-estate-modules' })
    expect(resolvePath(['erp-platforms', 'sap'])).toMatchObject({ collection: 'platforms' })
    expect(resolvePath(['blog', 'some-article'])).toMatchObject({ collection: 'articles' })
  })
  it('resolves blog archives', () => {
    expect(resolvePath(['blog', 'category', 'odoo'])).toEqual({ kind: 'archive', field: 'categories', slug: 'odoo' })
  })
  it('decodes Arabic slugs and rejects unknown shapes', () => {
    expect(resolvePath(['industries', '%D8%B5%D9%86%D8%A7%D8%B9%D8%A9'])).toMatchObject({ slug: 'صناعة' })
    expect(resolvePath(['unknown', 'x'])).toBeNull()
    expect(resolvePath(['a', 'b', 'c', 'd'])).toBeNull()
  })
})
