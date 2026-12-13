/**
 * Phase 5 content: the homepage layout and the one-line summaries that the
 * homepage lists. Saved as DRAFTS (nothing is published by this script).
 *
 * Sources: the approved brief (hero headline, message and actions), the live
 * bidecerp.com site (service, platform, industry and module names; platform
 * descriptions; office location), and general descriptions of what each kind
 * of ERP service involves. No customers, figures, certifications or product
 * features beyond the module names are introduced.
 *
 * Idempotent: re-running overwrites these fields in the latest draft.
 * Run: pnpm content
 */
import { getPayload, type Payload } from 'payload'

import config from '../src/payload.config'
import { homeKitLayout } from '../src/content/home-kit'

type Routable = 'pages' | 'services' | 'platforms' | 'odoo-services' | 'real-estate-modules' | 'industries'

const SUMMARIES: Record<Exclude<Routable, 'pages'>, Record<string, string>> = {
  services: {
    'erp-consulting-services': 'Assess how the business runs today, define requirements and choose the platform and roadmap that fit.',
    'erp-implementation-services': 'Plan, configure and launch an ERP system, from requirements and data preparation to go-live.',
    'erp-customization-services': 'Adapt the ERP to your workflows: configuration first, custom development only where it is needed.',
    'erp-migration-services': 'Move master data, open transactions and history from legacy systems, validated before go-live.',
    'erp-integration-services': 'Connect the ERP with e-commerce, banking, CRM and other systems so data is entered once.',
    'erp-training-change-management-services': 'Prepare every role to work in the new system with training, guides and adoption support.',
    'erp-support-optimization-services': 'Keep the ERP running and improving after go-live: support, updates and new requirements.',
  },
  platforms: {
    'microsoft-dynamics-365': 'For mid-sized and enterprise organisations that need finance, operations and supply chain in one platform.',
    sap: 'For complex enterprises that run several entities and need extensive process automation.',
    erpnext: 'Open-source ERP for growing businesses that want flexibility and lower licensing costs.',
    netsuite: 'Cloud ERP for expanding businesses that want to avoid running their own servers.',
    'oracle-erp-cloud': 'Scalable cloud ERP for organisations with global operations.',
    infor: 'Industry-specific ERP, particularly for manufacturing and distribution.',
    odoo: 'Modular ERP for small and mid-market companies that want to start small and add applications.',
    acumatica: 'Cloud ERP with flexible, resource-based licensing.',
    ifs: 'ERP for asset-intensive industries such as energy, utilities and construction.',
    'sage-x3': 'ERP that brings accounting, reporting and operations together for mid-sized companies.',
  },
  'odoo-services': {
    'hire-odoo-developers': 'Odoo developers who join your team for a project or on an ongoing basis.',
    implementation: 'Odoo set up around your processes, from requirements to go-live.',
    'odoo-application-development': 'Custom Odoo modules for requirements the standard apps do not cover.',
    'odoo-consulting': 'Independent advice on whether and how to use Odoo, and which apps you need.',
    'odoo-integration': 'Odoo connected to the other systems your business relies on.',
    'odoo-migration': 'Data and customisations moved into Odoo from another system.',
    'odoo-support-maintenance': 'Ongoing support, fixes and small improvements for a live Odoo system.',
    'odoo-version-upgrade': 'Upgrades to newer Odoo versions, with custom modules brought along.',
  },
  'real-estate-modules': {
    'project-management-software': 'A dedicated portal for the project managers running each development.',
    'construction-management-software': 'Construction activity managed in the same system as finance, sales and leasing.',
    'subcontractor-management-software': 'Subcontractors and their work, linked to the projects they deliver.',
    'labor-management-software': 'Site labour managed alongside the construction projects it serves.',
    'sales-and-crm-management-software': 'Property sales and customer relationships in one place.',
    'rental-maintenance-and-lease-management-software': 'Leasing, rent and maintenance for properties after handover.',
    'hotel-management-software': 'Hotel operations for hospitality assets within the same platform.',
    'finance-management-software': 'Financial management connected to every project, sale and lease.',
    'hr-management-software': 'Human resources for office and site teams.',
    'documents-management-module': 'Project and property documents stored and shared in one place.',
    'data-backup-security-module': 'Backup and security controls that protect business data.',
    'user-management-software': 'User accounts and access permissions across the modules.',
  },
  industries: {
    'real-estate-property-development': 'Development projects tracked from land to handover, with sales, leasing and finance connected.',
    'construction-engineering': 'Project costs, subcontractors, materials and progress billing in one system.',
    'logistics-freight': 'Shipments, fleet, warehouses and billing connected to finance.',
    'manufacturing-industrial': 'Production planning, inventory, quality and costing on shared records.',
    'retail-wholesale': 'Stock, pricing, purchasing and sales across stores, warehouses and online channels.',
    healthcare: 'Administration, inventory, billing and staff management for healthcare providers.',
    education: 'Admissions, fees, staff and operations for schools and training providers.',
    hospitality: 'Property operations, procurement and finance for hotels and hospitality groups.',
    'automotive-fleet': 'Fleet tracking, maintenance and cost analysis for vehicles and equipment.',
    ecommerce: 'Online orders, inventory and fulfilment connected to accounting.',
  },
}


async function idOf(payload: Payload, collection: Routable, slug: string) {
  const res = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true })
  const id = res.docs[0]?.id
  if (!id) throw new Error(`${collection}/${slug} not found — run pnpm seed first`)
  return id as number
}

export async function writeContent(payload: Payload, log: (m: string) => void = console.log) {
  const ctx = () => ({ disableRevalidate: true })
  let n = 0
  for (const [collection, map] of Object.entries(SUMMARIES) as Array<[Exclude<Routable, 'pages'>, Record<string, string>]>) {
    for (const [slug, summary] of Object.entries(map)) {
      await payload.update({ collection, id: await idOf(payload, collection, slug), data: { summary } as never, draft: true, overrideAccess: true, context: ctx() })
      n++
    }
  }

  await payload.update({
    collection: 'pages',
    id: await idOf(payload, 'pages', 'home'),
    draft: true,
    overrideAccess: true,
    context: ctx(),
    data: {
      title: 'Home',
      summary: 'BidecERP plans, implements and supports ERP systems and builds a Real Estate ERP for property developers.',
      seo: {
        title: 'BidecERP — ERP consulting, implementation and Real Estate ERP',
        description: 'ERP consulting, implementation, integration and support across leading platforms, and a Real Estate ERP for property developers in Saudi Arabia.',
      },
      layout: await homeKitLayout(async (collection, slug) => ({ type: 'internal' as const, reference: { relationTo: collection, value: await idOf(payload, collection as never, slug) } })),
      contentPlaceholders: [
        { note: 'About section: add founding year, team size and office details once BidecERP confirms them.' },
        { note: 'Case studies stay hidden on the live site until at least one is verified and published.' },
      ],
    } as never,
  })
  log(`Content written: ${n} summaries and the homepage layout (drafts).`)
}

if (process.argv[1]?.endsWith('content.ts')) {
  const payload = await getPayload({ config })
  await writeContent(payload)
  process.exit(0)
}
