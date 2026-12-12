import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { JsonLd } from '@/components/seo/JsonLd'
import { ogPath, signOg, verifyOg } from '@/lib/og'
import { alternatePath, breadcrumbLd, buildMetadata, faqLd, organizationLd } from '@/lib/seo'
import type { SiteSetting } from '@/payload-types'

const settings = (over: Partial<SiteSetting> = {}) => ({ id: 1, siteName: 'BidecERP', arabicPublic: false, contact: { email: 'hi@bidecerp.com', phone: '+966 55 000 0000', confirmed: false }, ...over }) as SiteSetting

describe('metadata', () => {
  it('sets canonical, Open Graph and a signed generated image', () => {
    const m = buildMetadata({ title: 'ERP implementation', description: 'Plan, configure and launch.', path: '/erp-implementation-services/', locale: 'en', settings: settings(), label: 'ERP services' })
    expect(m.alternates?.canonical).toBe('http://localhost:3000/erp-implementation-services/')
    const img = (m.openGraph?.images as Array<{ url: string }>)[0].url
    expect(img).toContain('/og?')
    expect(m.alternates?.languages).toBeUndefined()
  })
  it('adds hreflang pairs only when the Arabic site is public', () => {
    const m = buildMetadata({ title: 'Odoo', path: '/odoo/', locale: 'en', settings: settings({ arabicPublic: true }) })
    expect(m.alternates?.languages).toEqual({ en: 'http://localhost:3000/odoo/', ar: 'http://localhost:3000/ar/odoo/', 'x-default': 'http://localhost:3000/odoo/' })
    expect(alternatePath('/ar/odoo/', 'ar')).toBe('/odoo/')
  })
  it('honours editor noindex and canonical overrides', () => {
    const m = buildMetadata({ title: 'T', path: '/t/', locale: 'en', settings: settings(), noIndex: true, canonical: 'https://example.com/x/' })
    expect(m.robots).toEqual({ index: false, follow: true })
    expect(m.alternates?.canonical).toBe('https://example.com/x/')
  })
})

describe('structured data', () => {
  it('omits unconfirmed contact details from the organisation', () => {
    expect(organizationLd(settings())).not.toHaveProperty('email')
    expect(organizationLd(settings({ contact: { email: 'hi@bidecerp.com', confirmed: true } }))).toHaveProperty('email', 'hi@bidecerp.com')
  })
  it('builds breadcrumbs with absolute URLs', () => {
    const b = breadcrumbLd([{ label: 'Home', href: '/' }, { label: 'Odoo' }], '/odoo/') as { itemListElement: Array<{ item: string }> }
    expect(b.itemListElement.map((i) => i.item)).toEqual(['http://localhost:3000/', 'http://localhost:3000/odoo/'])
  })
  it('skips empty FAQ lists', () => {
    expect(faqLd([])).toBeNull()
  })
  it('cannot be broken out of by content', () => {
    const html = renderToStaticMarkup(JsonLd({ data: { name: '</script><script>alert(1)</script>' } }))
    expect(html).not.toContain('</script><script>')
  })
})

describe('sharing image signatures', () => {
  it('accepts only signed parameters', () => {
    const url = new URL(ogPath('ERP implementation', 'ERP services'), 'http://x')
    expect(verifyOg(url.searchParams.get('t')!, url.searchParams.get('l')!, url.searchParams.get('s')!)).toBe(true)
    expect(verifyOg('Something else', 'ERP services', signOg('ERP implementation', 'ERP services'))).toBe(false)
    expect(verifyOg('x', 'y', 'short')).toBe(false)
  })
})
