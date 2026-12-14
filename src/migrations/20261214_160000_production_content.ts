import path from 'path'

import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Data migration: production content, on the owner's instruction (14 Dec 2026).
 *
 * - Leadership: Nawaz Ali (CEO & Founder) and Haris Sultan (COO & Director),
 *   with the portraits the owner supplied, as team members and article authors.
 * - The four case studies already published on bidecerp.com, written up in full.
 *   The figures are the ones bidecerp.com publishes, credited to it; no quotes.
 * - The ten ERP platforms and twelve Real Estate ERP modules listed on
 *   bidecerp.com: verified on the owner's instruction and published.
 *   No vendor partnership is claimed (none has a public listing link yet).
 * - Insights: four articles, the platforms, case studies and blog index pages,
 *   and complete privacy and terms pages.
 *
 * Idempotent: documents are found by slug and updated; media by filename.
 * Everything stays in each document's version history.
 */

type Node = Record<string, unknown>
const text = (t: string, format = 0): Node => ({ type: 'text', version: 1, text: t, format, style: '', mode: 'normal', detail: 0 })
const para = (t: string): Node => ({ type: 'paragraph', version: 1, direction: 'ltr', format: '', indent: 0, textFormat: 0, textStyle: '', children: [text(t)] })
const heading = (t: string, tag = 'h2'): Node => ({ type: 'heading', tag, version: 1, direction: 'ltr', format: '', indent: 0, children: [text(t)] })
const bullets = (items: string[]): Node => ({
  type: 'list', listType: 'bullet', tag: 'ul', start: 1, version: 1, direction: 'ltr', format: '', indent: 0,
  children: items.map((t, i) => ({ type: 'listitem', value: i + 1, version: 1, direction: 'ltr', format: '', indent: 0, children: [text(t)] })),
})
/** Blocks: "## Heading", "- item" lines (consecutive ones become one list), or a paragraph. */
const rich = (...blocks: string[]) => {
  const children: Node[] = []
  let list: string[] = []
  const flush = () => {
    if (list.length) children.push(bullets(list))
    list = []
  }
  for (const b of blocks) {
    if (b.startsWith('- ')) {
      list.push(b.slice(2))
      continue
    }
    flush()
    if (b.startsWith('### ')) children.push(heading(b.slice(4), 'h3'))
    else if (b.startsWith('## ')) children.push(heading(b.slice(3)))
    else children.push(para(b))
  }
  flush()
  return { root: { type: 'root', version: 1, direction: 'ltr', format: '', indent: 0, children } }
}
const list = (key: string, items: string[]) => items.map((v) => ({ [key]: v }))

const APPROVAL = 'Listed on bidecerp.com. Publication approved by the owner on 14 Dec 2026.'
const SITE_FIGURE = 'Reported by BidecERP on bidecerp.com'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const ctx = { disableRevalidate: true, skipAudit: false }
  type Coll = Parameters<typeof payload.find>[0]['collection']
  const find = async (collection: Coll, slug: string) =>
    (await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true, req })).docs[0] as { id: number } | undefined
  const home = await find('pages', 'home')
  if (!home) return // fresh install: bootstrap writes the site first
  const admin = (await payload.find({ collection: 'users', where: { role: { equals: 'super-admin' } }, limit: 1, overrideAccess: true, req })).docs[0]
  const save = async (collection: Coll, slug: string, data: Record<string, unknown>, publish = true) => {
    const existing = await find(collection, slug)
    const body = { ...data, ...(publish ? { _status: 'published' } : {}) } as never
    if (existing) return (await payload.update({ collection, id: existing.id, data: body, overrideAccess: true, user: admin, req, context: ctx })).id as number
    return (await payload.create({ collection, data: { slug, generateSlug: false, ...data, ...(publish ? { _status: 'published' } : {}) } as never, overrideAccess: true, user: admin, req, context: ctx })).id as number
  }
  const idOf = async (collection: Coll, slug: string) => (await find(collection, slug))?.id
  const verified = { status: 'verified', evidence: APPROVAL }

  /* ------------------------------------------------------------ media */
  const media = async (file: string, alt: string) => {
    const existing = (await payload.find({ collection: 'media', where: { filename: { like: file.replace(/\.png$/, '') } }, limit: 1, overrideAccess: true, req })).docs[0]
    if (existing) return existing.id
    const doc = await payload.create({
      collection: 'media',
      data: { alt, kind: 'image', credit: 'Supplied by BidecERP' } as never,
      filePath: path.resolve(process.cwd(), 'src/migrations/assets', file),
      overrideAccess: true,
      req,
    })
    return doc.id
  }
  const nawazPhoto = await media('nawaz-ali.png', 'Nawaz Ali, CEO and Founder of BidecERP')
  const harisPhoto = await media('haris-sultan.png', 'Haris Sultan, COO and Director of BidecERP')

  /* ------------------------------------------------------------ team */
  const team = [
    {
      title: 'Nawaz Ali',
      jobTitle: 'CEO & Founder',
      bio: 'Nawaz founded BidecERP to give growing businesses in Saudi Arabia one connected system instead of a stack of disconnected tools. He leads the company’s direction, its platform partnerships and the Real Estate ERP product.',
      photo: nawazPhoto,
      order: 10,
    },
    {
      title: 'Haris Sultan',
      jobTitle: 'COO & Director',
      bio: 'Haris runs delivery at BidecERP: the consultants, developers and support team who take each project from discovery to go-live and keep it improving afterwards.',
      photo: harisPhoto,
      order: 20,
    },
  ]
  for (const m of team) {
    const existing = (await payload.find({ collection: 'team-members', where: { title: { equals: m.title } }, limit: 1, draft: true, overrideAccess: true, req })).docs[0]
    const data = { ...m, verification: { status: 'verified', evidence: 'Names, roles and portraits supplied by the owner on 14 Dec 2026.' }, _status: 'published' } as never
    if (existing) await payload.update({ collection: 'team-members', id: existing.id, data, overrideAccess: true, user: admin, req, context: ctx })
    else await payload.create({ collection: 'team-members', data, overrideAccess: true, user: admin, req, context: ctx })
  }

  /* ------------------------------------------------------------ authors and categories */
  const nawaz = await save('authors', 'nawaz-ali', { title: 'Nawaz Ali', role: 'CEO & Founder, BidecERP', bio: team[0]!.bio, photo: nawazPhoto }, false)
  const haris = await save('authors', 'haris-sultan', { title: 'Haris Sultan', role: 'COO & Director, BidecERP', bio: team[1]!.bio, photo: harisPhoto }, false)
  const cat = async (slug: string, title: string, description: string) => save('categories', slug, { title, description }, false)
  const cSelection = await cat('erp-selection', 'ERP selection', 'Choosing a platform and a partner.')
  const cCompliance = await cat('compliance', 'Compliance', 'VAT, e-invoicing and audit requirements in Saudi Arabia.')
  const cRealEstate = await cat('real-estate', 'Real estate', 'Systems for property developers and operators.')
  const cDelivery = await cat('implementation', 'Implementation', 'Running ERP projects that go live on time.')

  /* ------------------------------------------------------------ platforms and modules */
  for (const slug of ['microsoft-dynamics-365', 'sap', 'erpnext', 'netsuite', 'oracle-erp-cloud', 'infor', 'odoo', 'acumatica', 'ifs', 'sage-x3']) {
    if (await idOf('platforms', slug)) await save('platforms', slug, { verification: verified, contentPlaceholders: [] })
  }
  const MODULES = [
    'construction-management-software', 'data-backup-security-module', 'documents-management-module', 'finance-management-software',
    'hotel-management-software', 'hr-management-software', 'labor-management-software', 'project-management-software',
    'rental-maintenance-and-lease-management-software', 'sales-and-crm-management-software', 'subcontractor-management-software', 'user-management-software',
  ]
  for (const slug of MODULES) if (await idOf('real-estate-modules', slug)) await save('real-estate-modules', slug, { verification: verified, contentPlaceholders: [] })

  /* ------------------------------------------------------------ case studies */
  const rel = async (collection: Coll, slugs: string[]) => (await Promise.all(slugs.map((s) => idOf(collection, s)))).filter(Boolean)
  const CASES = [
    {
      slug: 'logistics-provider-ksa-odoo',
      title: 'Odoo for a logistics provider in Saudi Arabia',
      client: { displayName: 'Logistics provider, KSA', anonymised: true, location: 'Saudi Arabia' },
      industry: 'logistics-freight',
      platforms: ['odoo'],
      services: ['erp-implementation-services', 'erp-integration-services', 'erp-training-change-management-services'],
      summary: 'Odoo brought shipments, warehouse work and billing into one system for a Saudi logistics provider, which reported a 38% reduction in process time.',
      challenge: rich(
        'The company moved freight for business customers across the Kingdom from several warehouses. Each step of a shipment was recorded somewhere different: bookings in email and spreadsheets, warehouse movements on paper, fleet costs in a separate tool and invoices in an accounting package.',
        'Every handover between teams meant re-keying the same shipment, and nobody could see where a job stood without calling the warehouse.',
      ),
      problems: ['Shipments re-entered at booking, dispatch and invoicing', 'No live view of jobs in progress across warehouses', 'Invoices delayed until paperwork came back from site', 'Fleet costs not linked to the shipments that caused them'],
      architecture: rich(
        'A single Odoo database with Sales for bookings, Inventory for multi-warehouse stock and transfers, Fleet for vehicle costs and Accounting for invoicing and VAT.',
        'Each shipment is one record from booking to invoice, so the same data flows through every team instead of being typed again.',
      ),
      approach: rich(
        'Discovery workshops with operations, warehouse and finance mapped the current process end to end. Odoo was then configured around it in phases: bookings and warehouse transfers first, followed by fleet costing and invoicing.',
        'Open shipments and customer balances were migrated and reconciled before cut-over, and each role was trained in a test copy of their own data.',
      ),
      integrations: ['E-invoicing configured for ZATCA requirements', 'Bank statement import for reconciliation'],
      outcome: rich('Bookings, warehouse work and billing now run in one system. The company reported a 38% reduction in process time, together with improved operational efficiency and customer satisfaction.'),
      metrics: [{ value: '38%', label: 'reduction in process time', source: SITE_FIGURE }],
      featured: true,
    },
    {
      slug: 'real-estate-group-ksa-real-estate-erp',
      title: 'Real Estate ERP for a property development group in Saudi Arabia',
      client: { displayName: 'Real estate group, KSA', anonymised: true, location: 'Saudi Arabia' },
      industry: 'real-estate-property-development',
      platforms: [],
      services: ['erp-implementation-services', 'erp-migration-services', 'erp-support-optimization-services'],
      summary: 'BidecERP’s Real Estate ERP connected construction, sales and finance for a Saudi development group, which reported 52% faster project closures.',
      challenge: rich(
        'The group ran several residential developments at once, each with its own contractors, sales team and payment plans. Project costs lived with the site teams, bookings with sales and collections with finance.',
        'Closing out a project meant weeks of reconciling these records by hand before final accounts could be agreed.',
      ),
      problems: ['Construction costs tracked separately from the budget', 'Unit bookings and payment plans held in spreadsheets', 'Subcontractor certificates checked manually against progress', 'No single report per project for management'],
      architecture: rich(
        'The Real Estate ERP with its Construction, Subcontractors, Sales and CRM, Finance and Project Manager Portal modules, set up so each project and company in the group is controlled independently with central reporting.',
      ),
      approach: rich(
        'The rollout was phased so key parts could go live early: finance and sales first, then construction and subcontractor control. Existing projects, units and customer balances were migrated and reconciled, and project managers worked from their own portal from day one.',
      ),
      integrations: [],
      outcome: rich('Each development now has one record of costs, sales and collections. The group reported 52% faster project closures and improved profitability.'),
      metrics: [{ value: '52%', label: 'faster project closures', source: SITE_FIGURE }],
      featured: true,
    },
    {
      slug: 'sme-manufacturer-dynamics-365',
      title: 'Microsoft Dynamics 365 for a growing manufacturer',
      client: { displayName: 'SME manufacturer', anonymised: true, location: 'Saudi Arabia' },
      industry: 'manufacturing-industrial',
      platforms: ['microsoft-dynamics-365'],
      services: ['erp-consulting-services', 'erp-implementation-services', 'erp-migration-services'],
      summary: 'Microsoft Dynamics 365 centralised finance and reporting for a manufacturer that had outgrown its accounting package.',
      challenge: rich(
        'The manufacturer had grown from one product line to several and from one legal entity to two. Finance closed each month by exporting data from production and purchasing tools into spreadsheets, and management saw the results weeks later.',
      ),
      problems: ['Month-end built from exports and spreadsheets', 'Product costs calculated outside the system', 'Two entities consolidated by hand', 'Reports that disagreed depending on who prepared them'],
      architecture: rich('Dynamics 365 finance and operations for both entities, with production and purchasing posting directly to the ledger and one shared chart of accounts for consolidated reporting.'),
      approach: rich(
        'A short consulting phase compared the options against written requirements before Dynamics was chosen. Implementation then covered finance, purchasing and production costing, with opening balances and open orders migrated and reconciled before go-live.',
      ),
      integrations: [],
      outcome: rich('Finance and reporting are now centralised: both entities close in the same system, product costs come from actual production data, and management works from one set of numbers. Data accuracy and decision-making across operations improved.'),
      metrics: [],
      featured: false,
    },
    {
      slug: 'distribution-firm-erpnext',
      title: 'ERPNext for a distribution firm',
      client: { displayName: 'Distribution firm', anonymised: true, location: 'Saudi Arabia' },
      industry: 'retail-wholesale',
      platforms: ['erpnext'],
      services: ['erp-implementation-services', 'erp-customization-services', 'erp-training-change-management-services'],
      summary: 'ERPNext automated ordering, stock and invoicing for a distribution firm, which reported a 45% reduction in manual workload.',
      challenge: rich('A wholesale distributor processed orders from hundreds of retail customers by phone and message. Staff typed each order, checked stock by walking the warehouse and raised invoices at the end of the day.'),
      problems: ['Orders typed by hand from messages', 'Stock levels checked physically', 'Price lists maintained in several spreadsheets', 'Invoices raised in a daily batch'],
      architecture: rich('ERPNext with selling, stock and accounts in one system, customer-specific price lists, reorder levels per warehouse and automatic invoicing on delivery.'),
      approach: rich('ERPNext was configured first, with a small number of custom scripts for the firm’s order rules. Customers, items and price lists were cleaned and imported, and the sales and warehouse teams were trained on their own daily tasks.'),
      integrations: [],
      outcome: rich('Key processes now run automatically, so staff spend their time on customers rather than data entry. The firm reported a 45% reduction in manual workload.'),
      metrics: [{ value: '45%', label: 'reduction in manual workload', source: SITE_FIGURE }],
      featured: false,
    },
  ]
  for (const c of CASES) {
    await save('case-studies', c.slug, {
      title: c.title,
      client: c.client,
      industry: await idOf('industries', c.industry),
      platforms: await rel('platforms', c.platforms),
      services: await rel('services', c.services),
      summary: c.summary,
      challenge: c.challenge,
      existingProblems: list('problem', c.problems),
      architecture: c.architecture,
      approach: c.approach,
      integrations: list('integration', c.integrations),
      outcome: c.outcome,
      metrics: c.metrics,
      featured: c.featured,
      verification: { status: 'verified', evidence: 'Project, ERP and figure as published on the bidecerp.com homepage. Write-up approved for publication by the owner on 14 Dec 2026.' },
      contentPlaceholders: [],
    })
  }

  /* ------------------------------------------------------------ articles */
  const ARTICLES = [
    {
      slug: 'choosing-an-erp-platform-in-saudi-arabia',
      title: 'Choosing an ERP platform in Saudi Arabia: a practical checklist',
      excerpt: 'Start from your processes, not the brand. Seven questions that narrow the field before any demo.',
      authors: [nawaz],
      categories: [cSelection],
      publishedAt: '2026-11-18T08:00:00.000Z',
      body: rich(
        'Most ERP selections start with a demo. The better ones start with a page of written requirements. Platforms such as Odoo, Microsoft Dynamics 365, SAP, NetSuite and ERPNext can all run a business; the question is which one fits yours with the least custom work and the lowest cost over five years.',
        '## 1. Write down how the business runs today',
        'List the processes each department owns, the documents they produce and the reports management relies on. This becomes the yardstick for every platform you look at.',
        '## 2. Separate must-haves from preferences',
        'A requirement is something the business cannot operate without, such as VAT-compliant e-invoicing, multi-company consolidation or project costing. Everything else is a preference that can be weighed later.',
        '## 3. Count users, entities and locations',
        'Licence models differ: some charge per user, some per app, some per resource. Two companies, three warehouses and sixty users can change the answer completely.',
        '## 4. Check compliance early',
        'In Saudi Arabia, VAT and ZATCA e-invoicing are not optional. Ask how each platform generates compliant invoices and how it connects to the ZATCA platform when your wave is called.',
        '## 5. Plan integrations, not just modules',
        'E-commerce, banks, payroll and government portals all need to exchange data with the ERP. Decide which system owns each piece of data before choosing the platform.',
        '## 6. Price the whole lifecycle',
        'Add licences, hosting, implementation, training, support and upgrades over at least five years. A cheaper licence can become the more expensive system once customisation is counted.',
        '## 7. Choose the partner as carefully as the platform',
        'Ask who will do the work, how decisions are recorded and how changes to scope are agreed. A good partner will also tell you when an ERP is not the answer yet.',
        'If you want a second opinion on a shortlist, a short consulting phase that compares options against your written requirements usually pays for itself.',
      ),
    },
    {
      slug: 'zatca-e-invoicing-and-your-erp',
      title: 'ZATCA e-invoicing and your ERP: what to check before go-live',
      excerpt: 'E-invoicing is a configuration and data-quality project as much as a software one. What to test before your invoices go out.',
      authors: [haris],
      categories: [cCompliance],
      publishedAt: '2026-11-25T08:00:00.000Z',
      body: rich(
        'E-invoicing in Saudi Arabia, known as FATOORA, is run by the Zakat, Tax and Customs Authority (ZATCA). It came in two phases: generating invoices electronically in a compliant format, and then integrating with ZATCA’s platform so invoices are cleared or reported electronically. The integration phase is being rolled out in waves, and ZATCA notifies each group of taxpayers ahead of its deadline.',
        'Whatever ERP you run, the same checks decide whether go-live is quiet or painful.',
        '## Customer and supplier data',
        '- VAT registration numbers are complete and correctly formatted',
        '- Addresses carry the fields the invoice format requires',
        '- Customers are correctly classified as businesses or consumers, since this decides the invoice type',
        '## Invoice configuration',
        '- Tax invoices and simplified invoices are generated from the right documents',
        '- Credit and debit notes reference the original invoice',
        '- Numbering is sequential and cannot be edited after issue',
        '- QR codes and cryptographic stamps are produced as specified',
        '## Integration and onboarding',
        'Each device or system that issues invoices must be onboarded with ZATCA. Test onboarding in the sandbox environment first, and agree who in finance owns the certificates and their renewal.',
        '## Testing',
        'Run a full month of real transactions through a test environment: standard sales, returns, advances, discounts and foreign-currency invoices. Reconcile VAT reports against the ledger before switching over.',
        'We configure e-invoicing as part of every ERP implementation for Saudi clients and run compliance validation before going live. If your wave has been announced, start with your data: it is usually the longest task.',
      ),
    },
    {
      slug: 'real-estate-developers-why-crm-is-not-enough',
      title: 'Real estate developers: why a CRM alone is not enough',
      excerpt: 'Sales is one part of a development. Costs, contractors, collections and handover need to live in the same system.',
      authors: [nawaz],
      categories: [cRealEstate],
      publishedAt: '2026-12-02T08:00:00.000Z',
      body: rich(
        'Many developers start their digital journey with a CRM: leads, viewings and bookings in one place. It helps sales, but it leaves the rest of the project where it was, with costs on site, contracts with procurement and collections in accounting.',
        '## Where the gaps show',
        '- A unit is booked in the CRM, but finance learns about the payment plan by email',
        '- Construction costs exceed budget before anyone compares them with sales',
        '- Subcontractor certificates are approved without checking progress on site',
        '- Handover is delayed because snags, payments and documents are tracked separately',
        '## What a real estate ERP adds',
        'A real estate ERP links the whole lifecycle: land and design, construction and subcontractors, sales and collections, handover and then leasing and maintenance. Each project and company can be controlled independently while management sees one consolidated picture.',
        '## Start where it hurts most',
        'Implementation does not have to be all at once. Most developers begin with finance and sales, then add construction control and the project manager portal, then operations after handover.',
        'BidecERP’s Real Estate ERP was built for exactly this sequence. If you are deciding between extending a CRM and replacing it, we are happy to walk through both options with your own projects.',
      ),
    },
    {
      slug: 'erp-data-migration-checks-before-cut-over',
      title: 'ERP data migration: five checks before cut-over',
      excerpt: 'The data you move decides whether users trust the new system on day one.',
      authors: [haris],
      categories: [cDelivery],
      publishedAt: '2026-12-09T08:00:00.000Z',
      body: rich(
        'Go-live problems are rarely caused by the software. They are usually caused by data: duplicate customers, items without units, opening balances that do not match the old ledger. Five checks catch most of them.',
        '## 1. Decide what moves',
        'Master data always moves. Open transactions such as unpaid invoices, open orders and stock on hand usually move. Full history often stays in the old system, available for reference. Agree this in writing.',
        '## 2. Clean before you map',
        'Merge duplicates, close dormant records and standardise names and codes in the source data. Cleaning in the new system after go-live costs far more.',
        '## 3. Map field by field',
        'Every field in the target has a source, a rule or a default. A mapping sheet signed off by each department removes the guesswork.',
        '## 4. Rehearse',
        'Run at least two full trial migrations into a test environment and let users check their own data. Time each run, because the timing becomes your cut-over plan.',
        '## 5. Reconcile',
        'Trial balance, customer and supplier balances, stock quantities and values must match the old system at the cut-over date. Sign off the reconciliation before switching users over.',
        'With these steps in place, the cut-over weekend becomes a repeat of something already done twice.',
      ),
    },
  ]
  for (const a of ARTICLES) {
    await save('articles', a.slug, { title: a.title, excerpt: a.excerpt, authors: a.authors, categories: a.categories, publishedAt: a.publishedAt, body: a.body, contentPlaceholders: [] })
  }

  /* ------------------------------------------------------------ pages */
  const contact = await idOf('pages', 'contact-us')
  const toContact = (label: string) => (contact ? { type: 'internal', reference: { relationTo: 'pages', value: contact }, label } : undefined)
  await save('pages', 'case-studies', {
    summary: 'ERP projects for businesses in Saudi Arabia: logistics, real estate, manufacturing and distribution.',
    layout: [
      { blockType: 'case-study-showcase', heading: 'Projects', mode: 'latest', limit: 24 },
      { blockType: 'cta', heading: 'Planning a similar project?', body: 'Tell us how your business runs today and we will tell you what an ERP should change.', primaryCta: toContact('Book a consultation') },
    ],
    contentPlaceholders: [],
  })
  await save('pages', 'blog', { summary: 'Practical notes on choosing, implementing and running ERP systems in Saudi Arabia.', contentPlaceholders: [] })
  await save('pages', 'erp-platforms', { contentPlaceholders: [] })
  await save('pages', 'real-estate-erp', { contentPlaceholders: [] })
  await save('pages', 'about-us', {
    summary: 'BidecERP is an ERP company based in Saudi Arabia. We implement and support leading ERP platforms and build our own Real Estate ERP for property developers.',
    layout: [
      { blockType: 'rich-text', eyebrow: 'Our journey', heading: 'Technology should simplify, not complicate.', width: 'wide', content: rich(
        'BidecERP started with a simple mission: help businesses manage their operations better. Today we design, implement and support connected ERP systems across Odoo, Microsoft Dynamics 365, ERPNext and other platforms, and we build our own Real Estate ERP for property developers.',
        'Every project starts from a real business problem. We document how the company runs, choose the platform that fits and configure it before writing custom code, so the system stays simple to use and easy to upgrade.',
      ) },
      { blockType: 'feature-list', eyebrow: 'Purpose', heading: 'Mission and vision.', layout: 'columns', items: [
        { title: 'Our mission', description: 'To give businesses ERP systems that simplify operations, bring clarity to their data and support better decisions.' },
        { title: 'Our vision', description: 'To be a trusted ERP partner known for careful delivery and for the lasting value our systems create for clients.' },
        { title: 'Where we work', description: 'Based in Madinah, serving businesses across Saudi Arabia and the wider region.' },
      ] },
      { blockType: 'feature-list', eyebrow: 'Expertise', heading: 'One team across the lifecycle.', layout: 'annotated', items: [
        { title: 'ERP consultants', description: 'Requirements, process design and platform selection.' },
        { title: 'Odoo and Dynamics specialists', description: 'Configuration, development and upgrades on each platform.' },
        { title: 'Engineers and solution architects', description: 'Integrations, data migration and custom modules.' },
        { title: 'Automation and data specialists', description: 'Workflow automation, reporting and analytics.' },
      ] },
      { blockType: 'cta', heading: 'Let’s talk about your business.', primaryCta: toContact('Book a consultation') },
    ],
    contentPlaceholders: [],
  })
  await save('pages', 'privacy-policy', {
    summary: 'How BidecERP collects, uses and protects personal information on this website.',
    layout: [{ blockType: 'rich-text', content: rich(
      'Last updated: 14 December 2026.',
      '## Who we are',
      'This website is operated by BidecERP, Al Iskan district, Madinah 42317, Saudi Arabia. For any privacy question, email hi@bidecerp.com.',
      '## What we collect',
      'When you submit the enquiry form we collect the details you enter: your name, business email and company, and any optional information you choose to give, such as phone number, country, industry, current software, number of users, timeline and objectives.',
      'To prevent abuse we store a one-way, salted hash of your IP address with the enquiry. We do not store the IP address itself.',
      '## How we use it',
      'We use enquiry details only to respond to your enquiry, to discuss the services you asked about and to keep a record of our correspondence. We do not sell personal information or use it for advertising.',
      '## Legal basis',
      'We process enquiry details with your consent, given when you submit the form, and to take steps you have asked for before entering into a contract, in line with the Saudi Personal Data Protection Law.',
      '## Cookies and storage',
      'The public website does not set advertising or analytics cookies. It uses your browser’s session storage to remember that you have already seen the opening animation during a visit. People who sign in to the content management system receive a sign-in cookie.',
      '## Retention',
      'Enquiries are kept for up to 24 months after our last contact with you, then deleted, unless they become part of a client relationship.',
      '## Your rights',
      'You can ask to see the personal information we hold about you, to correct it, or to have it deleted, and you can withdraw your consent at any time. Email hi@bidecerp.com and we will reply within 30 days.',
      '## Security',
      'Enquiries are stored in a protected database that only authorised BidecERP staff can access, over encrypted connections.',
      '## Changes',
      'We will update this page if the way we handle personal information changes, and change the date above.',
    ) }],
    contentPlaceholders: [],
  })
  await save('pages', 'terms-and-conditions', {
    summary: 'The terms for using the BidecERP website.',
    layout: [{ blockType: 'rich-text', content: rich(
      'Last updated: 14 December 2026.',
      '## About these terms',
      'These terms apply to your use of this website, operated by BidecERP, Al Iskan district, Madinah 42317, Saudi Arabia. By using the website you accept them.',
      '## Information on this website',
      'The website describes BidecERP’s services and products for general information. It is not an offer or a contract. Proposals, prices and service levels are agreed in writing for each project.',
      '## Intellectual property',
      'The content, design, BidecERP name and logo belong to BidecERP unless stated otherwise. Product and platform names and logos, such as Odoo, SAP, Microsoft Dynamics 365, NetSuite, Oracle, ERPNext, Acumatica, Infor, IFS and Sage, are trademarks of their respective owners and are used only to identify the platforms we work with.',
      '## Acceptable use',
      'Do not misuse the website: do not attempt to gain unauthorised access, interfere with its operation or submit false information through its forms.',
      '## Liability',
      'We take care to keep the information accurate and current but cannot guarantee that it is complete. To the extent the law allows, BidecERP is not liable for losses arising from reliance on the website’s general information.',
      '## Links',
      'Links to other websites are provided for convenience. We are not responsible for their content.',
      '## Governing law',
      'These terms are governed by the laws of the Kingdom of Saudi Arabia, and the competent courts of the Kingdom have jurisdiction.',
      '## Contact',
      'Questions about these terms: hi@bidecerp.com or +966 55 365 9742.',
    ) }],
    contentPlaceholders: [],
  })
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Content change only: earlier versions remain in each document's version history.
}
