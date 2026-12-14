import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Brings three sections from bidecerp.com into the new site, with the copy and
 * figures exactly as published there (approved by the owner to use as they are):
 * - Odoo page: "Odoo Partners with Real Business Impact" (four figure cards)
 * - Home: "Why Choose BidecERP as Your ERP Partner" (four panels)
 * - Home: "Our ERP Packages" (three packages with their platforms)
 * Each is a CMS block, so editors can change, hide or remove it.
 */
const SOURCE = 'Published by BidecERP on bidecerp.com'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const ctx = { disableRevalidate: true }
  const admin = (await payload.find({ collection: 'users', where: { role: { equals: 'super-admin' } }, limit: 1, overrideAccess: true, req })).docs[0]
  const page = async (slug: string) => (await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true, req })).docs[0]
  const platform = async (slug: string) => (await payload.find({ collection: 'platforms', where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true, req })).docs[0]?.id
  const platforms = async (slugs: string[]) => (await Promise.all(slugs.map(platform))).filter((x): x is number => typeof x === 'number')
  const contact = (await page('contact-us'))?.id
  const getStarted = contact ? { type: 'internal', reference: { relationTo: 'pages', value: contact }, label: 'Get Started' } : undefined

  const impact = {
    blockType: 'impact-stats',
    heading: 'Odoo Partners with Real Business Impact',
    intro: 'Clients choose BidecERP since they look for an Odoo partner who can think from a business point of view and not only from a technical one.',
    items: [
      { value: '73+', label: 'Odoo Implementations Completed', description: 'Successful Odoo implementations in various industries.', source: SOURCE, verified: true },
      { value: '50+', label: 'Companies Served', description: 'Strong relationships are built based on results.', source: SOURCE, verified: true },
      { value: '98%', label: 'Client Satisfaction', description: 'Our clients come back to us for upgrade, integration, and support services.', source: SOURCE, verified: true },
      { value: '5+', label: 'Years of Odoo Implementation Experience', description: 'Odoo expertise and proven implementation approach.', source: SOURCE, verified: true },
    ],
  }

  const why = {
    blockType: 'why-partner',
    heading: 'Why Choose BidecERP as Your ERP Partner',
    intro: 'BidecERP is a certified, experienced and results-driven ERP advisor and implementation partner in Saudi Arabia.',
    panels: [
      { title: 'Dedicated team of ERP professionals', picture: 'team', labels: ['Operations', 'Analytics', 'Human Capital', 'Supply Chain', 'Financials'].map((label) => ({ label })) },
      { title: 'Local market understanding (KSA regulations)', text: 'Arabic localization and VAT/ZATCA readiness.', picture: 'local', labels: ['Arabic localization', 'VAT', 'ZATCA e-invoicing'].map((label) => ({ label })) },
      { title: 'Proven ERP implementation methodology', text: 'Discovery, design, configuration, testing, training, deployment and optimization.', picture: 'method', figures: [
        { value: '99%', label: 'Efficiency Boost', source: SOURCE, verified: true },
        { value: '85%', label: 'Operational Efficiency Boost', source: SOURCE, verified: true },
        { value: '70%', label: 'Faster Deployment Speed', source: SOURCE, verified: true },
      ] },
      { title: 'Full lifecycle support: pre‑sales → deployment → success.', picture: 'lifecycle', labels: ['Pre-sales', 'Deployment', 'Success'].map((label) => ({ label })) },
    ],
    closing: 'We do more than install software; we deliver measurable success.',
  }

  const packages = {
    blockType: 'packages',
    heading: 'Our ERP Packages',
    packages: [
      {
        name: 'Foundation Deployment Suite',
        summary: 'This package is designed for growing businesses seeking a structured ERP system with fast deployment and defined timelines. It is ideal for SMEs.',
        includesTitle: 'It includes core modules such as',
        includes: ['Core Finance', 'Inventory Management', 'Customer Relationship Management (CRM)', 'Data Migration', 'User Training'].map((item) => ({ item })),
        platforms: await platforms(['erpnext', 'odoo']),
        platformsNote: 'These platforms suit businesses needing essential ERP functions such as finance, inventory, and CRM, with straightforward implementation and quick setup.',
        link: getStarted,
      },
      {
        name: 'Growth Acceleration Suite',
        summary: 'This package is tailored for mid-market enterprises seeking advanced ERP capabilities.',
        includesTitle: 'It includes',
        includes: ['HR Management', 'Procurement Solutions', 'Analytics Dashboards', 'Integration Services', 'Change Management Programs'].map((item) => ({ item })),
        platforms: await platforms(['microsoft-dynamics-365', 'acumatica', 'netsuite']),
        platformsNote: 'These platforms are designed for businesses aiming to accelerate growth and improve operational efficiency, offering features such as HR management, analytics, and integrations for complex operations.',
        featured: true,
        link: getStarted,
      },
      {
        name: 'Enterprise Transformation Suite',
        summary: 'This package is designed for large enterprises seeking a comprehensive ERP system with advanced features to support long-term transformation.',
        includesTitle: 'It includes',
        includes: ['Multi-Entity Architecture', 'Advanced Automation', 'Compliance Alignment', 'High Availability Deployment', 'Long-Term Support Services'].map((item) => ({ item })),
        platforms: await platforms(['ifs', 'sap', 'oracle-erp-cloud', 'sage-x3']),
        platformsNote: 'These platforms are designed for large enterprises seeking customizable, scalable ERP systems with advanced automation, compliance, and multi-entity support for enterprise-wide transformation.',
        link: getStarted,
      },
    ],
  }

  const insert = async (slug: string, add: Array<{ block: Record<string, unknown>; before: string[] }>) => {
    const p = await page(slug)
    if (!p) return
    const layout = [...((p.layout ?? []) as Array<{ blockType: string }>)]
    for (const { block, before } of add) {
      if (layout.some((b) => b.blockType === block.blockType)) continue
      const at = layout.findIndex((b) => before.includes(b.blockType))
      layout.splice(at === -1 ? layout.length : at, 0, block as never)
    }
    await payload.update({ collection: 'pages', id: p.id, data: { layout, _status: 'published' } as never, overrideAccess: true, user: admin, req, context: ctx })
  }

  // Home: why choose after the steps, packages before the questions.
  await insert('home', [
    { block: why, before: ['kit-list', 'kit-split', 'kit-faq'] },
    { block: packages, before: ['kit-faq'] },
  ])
  // Odoo: the track record after the services list, before the closing call.
  await insert('odoo', [{ block: impact, before: ['feature-list', 'cta'] }])
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  for (const slug of ['home', 'odoo']) {
    const p = (await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true, req })).docs[0]
    if (!p) continue
    const layout = ((p.layout ?? []) as Array<{ blockType: string }>).filter((b) => !['impact-stats', 'why-partner', 'packages'].includes(b.blockType))
    await payload.update({ collection: 'pages', id: p.id, data: { layout } as never, overrideAccess: true, req, context: { disableRevalidate: true } })
  }
}
