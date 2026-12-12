/**
 * Seeds the CMS with the approved site structure as DRAFTS:
 * every page in the route map exists with its preserved URL slug and a
 * "missing content" note, but nothing is published and no business claim is
 * written. Also seeds the approved legacy redirects.
 *
 * Idempotent: re-running skips documents whose slug already exists.
 * Usage: pnpm seed   (requires a first admin user to exist, or SEED_ADMIN_EMAIL + SEED_ADMIN_PASSWORD)
 */
import { getPayload, type Payload } from 'payload'

import config from '../src/payload.config'

type Routable = 'pages' | 'services' | 'platforms' | 'odoo-services' | 'real-estate-modules' | 'industries'

const NOTE = 'Content to be written and verified with BidecERP. Live-site copy was audited and is not reused as-is.'

const STRUCTURE: Record<Routable, Array<[slug: string, title: string, extra?: Record<string, unknown>]>> = {
  pages: [
    ['home', 'Home', { template: 'home' }],
    ['services', 'Services', { template: 'directory' }],
    ['erp-platforms', 'ERP platforms', { template: 'directory' }],
    ['odoo', 'Odoo', { template: 'directory' }],
    ['real-estate-erp', 'Real Estate ERP', { template: 'directory' }],
    ['industries', 'Industries', { template: 'directory' }],
    ['case-studies', 'Case studies', { template: 'directory' }],
    ['blog', 'Insights', { template: 'directory' }],
    ['about-us', 'About BidecERP', { template: 'about' }],
    ['contact-us', 'Contact', { template: 'contact' }],
    ['thank-you', 'Thank you', { template: 'confirmation' }],
    ['privacy-policy', 'Privacy policy', { template: 'legal' }],
    ['terms-and-conditions', 'Terms and conditions', { template: 'legal' }],
  ],
  services: [
    ['erp-consulting-services', 'ERP strategy and consulting'],
    ['erp-implementation-services', 'ERP implementation'],
    ['erp-customization-services', 'ERP configuration and customization'],
    ['erp-migration-services', 'ERP data migration'],
    ['erp-integration-services', 'ERP integration'],
    ['erp-training-change-management-services', 'Training and change management'],
    ['erp-support-optimization-services', 'ERP support and optimization'],
  ],
  platforms: [
    ['microsoft-dynamics-365', 'Microsoft Dynamics 365', { vendor: 'Microsoft' }],
    ['sap', 'SAP ERP', { vendor: 'SAP' }],
    ['erpnext', 'ERPNext', { vendor: 'Frappe' }],
    ['netsuite', 'NetSuite', { vendor: 'Oracle' }],
    ['oracle-erp-cloud', 'Oracle ERP Cloud', { vendor: 'Oracle' }],
    ['infor', 'Infor ERP', { vendor: 'Infor' }],
    ['odoo', 'Odoo ERP', { vendor: 'Odoo S.A.' }],
    ['acumatica', 'Acumatica', { vendor: 'Acumatica' }],
    ['ifs', 'IFS Applications', { vendor: 'IFS' }],
    ['sage-x3', 'Sage X3', { vendor: 'Sage' }],
  ],
  'odoo-services': [
    ['hire-odoo-developers', 'Hire Odoo developers'],
    ['implementation', 'Odoo implementation'],
    ['odoo-application-development', 'Odoo application development'],
    ['odoo-consulting', 'Odoo consulting'],
    ['odoo-integration', 'Odoo integration'],
    ['odoo-migration', 'Odoo migration'],
    ['odoo-support-maintenance', 'Odoo support and maintenance'],
    ['odoo-version-upgrade', 'Odoo version upgrade'],
  ],
  'real-estate-modules': [
    ['construction-management-software', 'Construction', { lifecycleStage: 'construction', order: 30 }],
    ['data-backup-security-module', 'Data backup and security', { lifecycleStage: 'cross-cutting', order: 110 }],
    ['documents-management-module', 'Document management', { lifecycleStage: 'cross-cutting', order: 100 }],
    ['finance-management-software', 'Finance', { lifecycleStage: 'cross-cutting', order: 90 }],
    ['hotel-management-software', 'Hotel management', { lifecycleStage: 'operations', order: 80 }],
    ['hr-management-software', 'HRM', { lifecycleStage: 'cross-cutting', order: 95 }],
    ['labor-management-software', 'Labor management', { lifecycleStage: 'construction', order: 40 }],
    ['project-management-software', 'Project manager portal', { lifecycleStage: 'design', order: 20 }],
    ['rental-maintenance-and-lease-management-software', 'Rental, maintenance and lease', { lifecycleStage: 'operations', order: 70 }],
    ['sales-and-crm-management-software', 'Sales and CRM', { lifecycleStage: 'sales', order: 50 }],
    ['subcontractor-management-software', 'Subcontractors', { lifecycleStage: 'construction', order: 35 }],
    ['user-management-software', 'User management', { lifecycleStage: 'cross-cutting', order: 120 }],
  ],
  industries: [
    ['real-estate-property-development', 'Real estate and property development'],
    ['construction-engineering', 'Construction and engineering'],
    ['logistics-freight', 'Logistics and freight'],
    ['manufacturing-industrial', 'Manufacturing and industrial'],
    ['retail-wholesale', 'Retail and wholesale'],
    ['healthcare', 'Healthcare'],
    ['education', 'Education'],
    ['hospitality', 'Hospitality'],
    ['automotive-fleet', 'Automotive and fleet'],
    ['ecommerce', 'E-commerce'],
  ],
}

/** Minimal Lexical rich-text value from plain paragraphs. */
const rich = (...paragraphs: string[]) => ({
  root: {
    type: 'root', version: 1, direction: 'ltr', format: '', indent: 0,
    children: paragraphs.map((text) => ({
      type: 'paragraph', version: 1, direction: 'ltr', format: '', indent: 0, textFormat: 0, textStyle: '',
      children: [{ type: 'text', version: 1, text, format: 0, style: '', mode: 'normal', detail: 0 }],
    })),
  },
})

const LIVE_SOURCE = 'Published on the bidecerp.com homepage (checked 12 Dec 2026). Client-reported figure; not yet independently confirmed.'
const CASE_NOTE = 'Only facts already published on bidecerp.com are used. Before publishing, BidecERP must confirm the project, the figure and permission to describe it, then add the challenge, architecture and approach. No testimonial: named quotes need written consent.'

/**
 * The four projects already shown on the live homepage, anonymised as they are
 * there. Nothing is added beyond the published facts; they stay unverified
 * drafts until BidecERP confirms them, so they cannot be published by accident.
 */
const CASE_STUDIES = [
  {
    slug: 'logistics-provider-ksa-odoo',
    title: 'Odoo for a logistics provider in Saudi Arabia',
    client: { displayName: 'Logistics provider, KSA', anonymised: true, location: 'Saudi Arabia' },
    industry: 'logistics-freight',
    platforms: ['odoo'],
    summary: 'An Odoo implementation for a Saudi logistics provider, which reported a 38% reduction in process time.',
    outcome: ['The client reported a 38% reduction in process time, with improved operational efficiency and customer satisfaction.'],
    metrics: [{ value: '38%', label: 'reduction in process time', source: LIVE_SOURCE }],
  },
  {
    slug: 'real-estate-group-ksa-real-estate-erp',
    title: 'Real Estate ERP for a real estate group in Saudi Arabia',
    client: { displayName: 'Real estate group, KSA', anonymised: true, location: 'Saudi Arabia' },
    industry: 'real-estate-property-development',
    platforms: [],
    summary: 'A BidecERP Real Estate ERP rollout for a Saudi real estate group, which reported 52% faster project closures.',
    outcome: ['The client reported 52% faster project closures and improved profitability.'],
    metrics: [{ value: '52%', label: 'faster project closures', source: LIVE_SOURCE }],
  },
  {
    slug: 'sme-manufacturer-dynamics-365',
    title: 'Microsoft Dynamics 365 for a manufacturer',
    client: { displayName: 'Small and mid-sized manufacturer', anonymised: true },
    industry: 'manufacturing-industrial',
    platforms: ['microsoft-dynamics-365'],
    summary: 'Microsoft Dynamics 365 used to centralise finance and reporting for a manufacturer.',
    outcome: ['Finance and reporting were centralised in one system, which the client reported improved data accuracy and decision-making.'],
    metrics: [],
  },
  {
    slug: 'distribution-firm-erpnext',
    title: 'ERPNext for a distribution firm',
    client: { displayName: 'Distribution firm', anonymised: true },
    industry: 'retail-wholesale',
    platforms: ['erpnext'],
    summary: 'An ERPNext implementation for a distribution firm, which reported a 45% reduction in manual workload.',
    outcome: ['The client reported a 45% reduction in manual workload, freeing staff for higher-value work.'],
    metrics: [{ value: '45%', label: 'reduction in manual workload', source: LIVE_SOURCE }],
  },
]

const REDIRECTS: Array<{ from: string; to?: string; statusCode: '301' | '410' }> = [
  { from: '/real-estate-erp/abour-management-software/', to: '/real-estate-erp/labor-management-software/', statusCode: '301' },
  { from: '/erp-maintenance-and-support-services/', to: '/erp-support-optimization-services/', statusCode: '301' },
  ...['/hello-world/', '/first-page/', '/second-page/', '/third-page/', '/forth-page/'].map((from) => ({ from, statusCode: '410' as const })),
  ...[
    'meet-our-team-the-heart-of-our-brand',
    'overcoming-common-challenges-in-the-industry',
    'the-inspiring-story-behind-our-brand',
    'choosing-the-perfect-solution-for-every-problem',
    'how-our-process-or-experience-ensures-success',
    'celebrating-our-customers-success-stories-with-our-brand',
  ].map((s) => ({ from: `/ar/${s}/`, statusCode: '410' as const })),
]

export async function seed(payload: Payload, log: (m: string) => void = console.log) {
  let created = 0
  for (const [collection, items] of Object.entries(STRUCTURE) as Array<[Routable, (typeof STRUCTURE)[Routable]]>) {
    for (const [slug, title, extra] of items) {
      const existing = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true })
      if (existing.totalDocs) continue
      await payload.create({
        collection,
        draft: true,
        overrideAccess: true,
        context: { disableRevalidate: true },
        data: { title, slug, generateSlug: false, _status: 'draft', order: (items.findIndex(([s]) => s === slug) + 1) * 10, contentPlaceholders: [{ note: NOTE }], ...extra } as never,
      })
      created++
    }
  }
  const idOf = async (collection: 'industries' | 'platforms', slug: string) =>
    (await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true })).docs[0]?.id
  for (const cs of CASE_STUDIES) {
    const existing = await payload.find({ collection: 'case-studies', where: { slug: { equals: cs.slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true })
    if (existing.totalDocs) continue
    const platforms = (await Promise.all(cs.platforms.map((p) => idOf('platforms', p)))).filter(Boolean)
    await payload.create({
      collection: 'case-studies',
      draft: true,
      overrideAccess: true,
      context: { disableRevalidate: true },
      data: {
        title: cs.title, slug: cs.slug, generateSlug: false, _status: 'draft',
        client: cs.client, industry: await idOf('industries', cs.industry), platforms,
        summary: cs.summary, outcome: rich(...cs.outcome), metrics: cs.metrics,
        verification: { status: 'unverified', evidence: 'Source: bidecerp.com homepage. Awaiting confirmation from BidecERP.' },
        contentPlaceholders: [{ note: CASE_NOTE }],
      } as never,
    })
    created++
  }
  for (const r of REDIRECTS) {
    const existing = await payload.find({ collection: 'redirects', where: { from: { equals: r.from } }, limit: 1, overrideAccess: true })
    if (!existing.totalDocs) await payload.create({ collection: 'redirects', data: r, overrideAccess: true, context: { disableRevalidate: true } })
  }
  await seedNavigation(payload)
  await payload.updateGlobal({
    slug: 'site-settings',
    overrideAccess: true,
    context: { disableRevalidate: true },
    data: {
      siteName: 'BidecERP',
      // From the live contact page, 12 Dec 2026. Left unconfirmed until the business approves them.
      contact: { email: 'hi@bidecerp.com', phone: '+966 55 365 9742', address: 'Al Iskan district, Madinah 42317, Saudi Arabia', confirmed: false },
    },
  })
  log(`Seed complete: ${created} draft documents created, ${REDIRECTS.length} redirects ensured.`)
}

type Ref = { relationTo: Routable; value: number }
const internal = (ref: Ref, label?: string, description?: string) => ({ type: 'internal' as const, reference: ref, label, ...(description ? { description } : {}) })

/** Builds the header and footer from the seeded documents, linked by reference so slug changes follow. */
async function seedNavigation(payload: Payload) {
  const all = async (collection: Routable) =>
    (await payload.find({ collection, limit: 100, depth: 0, draft: true, overrideAccess: true, sort: 'order' })).docs as Array<{ id: number; slug?: string | null; title: string }>
  const by = async (collection: Routable, slug: string): Promise<Ref> => {
    const doc = (await all(collection)).find((d) => d.slug === slug)
    if (!doc) throw new Error(`Seed navigation: ${collection}/${slug} missing`)
    return { relationTo: collection, value: doc.id }
  }
  const children = async (collection: Routable) => (await all(collection)).map((d) => internal({ relationTo: collection, value: d.id }, d.title))

  const nav = await payload.findGlobal({ slug: 'navigation', depth: 0, overrideAccess: true })
  if (!nav.items?.length) {
    await payload.updateGlobal({
      slug: 'navigation',
      overrideAccess: true,
      context: { disableRevalidate: true },
      data: {
        _status: 'published',
        items: [
          { ...internal(await by('pages', 'services'), 'Services', 'Consulting, implementation, integration and support across the ERP lifecycle.'), children: await children('services') },
          { ...internal(await by('pages', 'erp-platforms'), 'ERP platforms', 'The ERP platforms BidecERP works with, and how to choose between them.'), children: await children('platforms') },
          { ...internal(await by('pages', 'odoo'), 'Odoo', 'Odoo consulting, implementation, development, integration and support.'), children: await children('odoo-services') },
          { ...internal(await by('pages', 'real-estate-erp'), 'Real Estate ERP', 'One system for the property lifecycle, from construction to lease.'), children: await children('real-estate-modules') },
          { ...internal(await by('pages', 'industries'), 'Industries', 'How ERP is shaped around the way each industry works.'), children: await children('industries') },
          {
            ...internal(await by('pages', 'about-us'), 'Company', 'Who BidecERP is, the projects behind the work, and what the team writes.'),
            children: [internal(await by('pages', 'about-us'), 'About BidecERP'), internal(await by('pages', 'case-studies'), 'Case studies'), internal(await by('pages', 'blog'), 'Insights')],
          },
        ],
        primaryCta: internal(await by('pages', 'contact-us'), 'Book a consultation'),
      } as never,
    })
  }

  const footer = await payload.findGlobal({ slug: 'footer', depth: 0, overrideAccess: true })
  if (!footer.columns?.length) {
    await payload.updateGlobal({
      slug: 'footer',
      overrideAccess: true,
      context: { disableRevalidate: true },
      data: {
        _status: 'published',
        statement: 'BidecERP plans, implements and supports ERP systems that connect finance, operations, projects and people in one working system.',
        columns: [
          { heading: 'Services', links: await children('services') },
          { heading: 'Solutions', links: [internal(await by('pages', 'real-estate-erp'), 'Real Estate ERP'), internal(await by('pages', 'odoo'), 'Odoo'), internal(await by('pages', 'erp-platforms'), 'ERP platforms'), internal(await by('pages', 'industries'), 'Industries')] },
          { heading: 'Company', links: [internal(await by('pages', 'about-us'), 'About'), internal(await by('pages', 'case-studies'), 'Case studies'), internal(await by('pages', 'blog'), 'Insights'), internal(await by('pages', 'contact-us'), 'Contact')] },
        ],
        legalLinks: [internal(await by('pages', 'privacy-policy'), 'Privacy policy'), internal(await by('pages', 'terms-and-conditions'), 'Terms and conditions')],
      } as never,
    })
  }
}

if (process.argv[1]?.endsWith('seed.ts')) {
  const payload = await getPayload({ config })
  await seed(payload)
  process.exit(0)
}
