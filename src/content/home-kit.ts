/**
 * The homepage's showcase layout and the closing call to action, as CMS data.
 * Used by the data migration that switches an existing site to it, and by the
 * content script on a fresh install. Every statement comes from the live
 * bidecerp.com service and module pages (see scripts/content-pages.ts); the
 * rows in the drawn app windows are interface examples, not customer records.
 */

export type LinkRef = { type: 'internal'; reference: { relationTo: string; value: number | string } }
type Ref = (collection: string, slug: string) => Promise<LinkRef | null>

const link = async (ref: Ref, collection: string, slug: string, label: string) => {
  const r = await ref(collection, slug)
  return r ? { ...r, label } : { type: 'internal' as const, label }
}

export const CLOSING_CTA = {
  heading: 'Book a consultation',
  body: 'Tell us how your business runs today. We reply with what an ERP should, and should not, do for you.',
}

export async function homeKitLayout(ref: Ref) {
  return [
    {
      blockType: 'kit-hero',
      heading: 'Complex Operations. One Connected Intelligence.',
      lead: 'BidecERP implements Odoo and other ERP platforms for growing businesses in Saudi Arabia, and builds its own Real Estate ERP for property developers.',
      primaryCta: await link(ref, 'pages', 'contact-us', 'Book a consultation'),
      secondaryCta: await link(ref, 'pages', 'real-estate-erp', 'See the Real Estate ERP'),
      proof: 'Consulting, implementation, integration and support from one team.',
      window: {
        app: 'Real Estate ERP',
        view: 'Bookings',
        action: 'New booking',
        sidebar: [{ label: 'Leads' }, { label: 'Customers' }, { label: 'Bookings', active: true }, { label: 'Handover' }, { label: 'Resales' }],
        tabs: [{ label: 'All 128' }, { label: 'This month 14' }],
        rows: [
          { who: 'Tower B · 1204', sub: 'Cash · 12 Nov', value: 'SAR 1.24m', status: 'Booked', state: 'done' },
          { who: 'Villa 17', sub: 'Plan · 10 Nov', value: 'SAR 2.86m', status: 'Reserved', state: 'open' },
          { who: 'Tower A · 0803', sub: 'Resale · 9 Nov', value: 'SAR 0.97m', status: 'Booked', state: 'done' },
          { who: 'Tower B · 0611', sub: 'Cash · 7 Nov', value: 'SAR 1.08m', status: 'Handover', state: 'work' },
          { who: 'Townhouse 4', sub: 'Plan · 5 Nov', value: 'SAR 1.95m', status: 'Booked', state: 'done' },
          { who: 'Tower C · 1502', sub: 'Cash · 3 Nov', value: 'SAR 1.31m', status: 'Reserved', state: 'open' },
        ],
      },
      card: {
        title: 'Booking BK-2041',
        status: 'Posted',
        lines: [
          { text: 'Linked to its customer and unit', strong: 'customer and unit' },
          { text: 'Sale posted to finance', strong: 'posted to finance' },
          { text: 'Handover scheduled for 14 Dec', strong: '14 Dec' },
        ],
      },
    },
    {
      blockType: 'kit-statement',
      text: 'Most operational problems start where systems stop talking to each other: sales in one tool, projects in another, and finance rebuilding the figures by hand at month-end.',
      strong: 'stop talking to each other',
    },
    {
      blockType: 'kit-app',
      anchor: 'product',
      heading: 'Every booking, from reservation to handover',
      paragraph: 'Sales and CRM links each booking to its customer and unit, posts the sale to finance and tracks every handover step to completion.',
      link: await link(ref, 'pages', 'real-estate-erp', 'See the Real Estate ERP'),
      list: {
        app: 'Real Estate ERP',
        view: 'Bookings',
        sidebar: [
          { label: 'Leads', count: '42' },
          { label: 'Customers', count: '310' },
          { label: 'Bookings', count: '128', active: true },
          { label: 'Handover', count: '6' },
          { label: 'Resales', count: '9' },
        ],
        rows: [
          { who: 'Tower B · 1204', sub: 'Cash · 12 Nov', value: 'SAR 1.24m', status: 'Booked', state: 'done' },
          { who: 'Villa 17', sub: 'Plan · 10 Nov', value: 'SAR 2.86m', status: 'Reserved', state: 'open' },
          { who: 'Tower A · 0803', sub: 'Resale · 9 Nov', value: 'SAR 0.97m', status: 'Booked', state: 'done' },
          { who: 'Tower B · 0611', sub: 'Cash · 7 Nov', value: 'SAR 1.08m', status: 'Booked', state: 'done' },
          { who: 'Townhouse 4', sub: 'Plan · 5 Nov', value: 'SAR 1.95m', status: 'Reserved', state: 'open' },
          { who: 'Tower C · 1502', sub: 'Cash · 3 Nov', value: 'SAR 1.31m', status: 'Booked', state: 'done' },
          { who: 'Villa 09', sub: 'Plan · 1 Nov', value: 'SAR 2.42m', status: 'Booked', state: 'done' },
          { who: 'Tower A · 1110', sub: 'Resale · 30 Oct', value: 'SAR 1.02m', status: 'Reserved', state: 'open' },
          { who: 'Tower C · 0207', sub: 'Cash · 28 Oct', value: 'SAR 0.88m', status: 'Booked', state: 'done' },
          { who: 'Townhouse 11', sub: 'Plan · 26 Oct', value: 'SAR 2.05m', status: 'Booked', state: 'done' },
        ],
      },
      open: {
        title: 'Booking BK-2041',
        meta: 'Tower B · Unit 1204',
        fields: [
          { label: 'Customer', value: 'Profile C-4471' },
          { label: 'Purchase type', value: 'Cash purchase' },
          { label: 'Amount', value: 'SAR 1,240,000' },
          { label: 'Booking date', value: '12 Nov 2026' },
          { label: 'Salesperson', value: 'Sales team B' },
          { label: 'Status', value: 'Booked' },
        ],
        stepsTitle: 'Handover',
        steps: [
          { label: 'Booking confirmed', state: 'done' },
          { label: 'Sale posted to finance', state: 'done' },
          { label: 'Contract approved', meta: 'Documents', state: 'done' },
          { label: 'Handover scheduled', meta: '14 Dec', state: 'open' },
          { label: 'Handover complete', state: 'open' },
        ],
      },
    },
    {
      blockType: 'kit-features',
      anchor: 'services',
      heading: 'ERP services for every stage of a project.',
      muted: 'From the first workshop to support after go-live.',
      link: await link(ref, 'pages', 'services', 'All seven services'),
      cards: [
        {
          title: 'Writes the ERP requirements first',
          body: 'Departments agree what the system must do before platforms are compared or licences are bought.',
          link: await link(ref, 'services', 'erp-consulting-services', 'ERP consulting'),
          visual: 'checklist',
          items: [{ label: 'Process and data review' }, { label: 'Requirements specification' }, { label: 'Platform comparison' }, { label: 'Phased roadmap' }, { label: 'Budget and risk register' }],
        },
        {
          title: 'Moves spreadsheet data into the ERP',
          body: 'Data is cleaned, mapped field by field and moved in trial runs, each reconciled against the source.',
          link: await link(ref, 'services', 'erp-migration-services', 'ERP migration'),
          visual: 'diagram',
          diagram: {
            layout: 'files',
            status: '6 files reconciled',
            reading: 'Reconciling {n} of {total}',
            items: [
              { name: 'Customers.xlsx', kind: 'Excel', icon: 'excel' },
              { name: 'Items.xlsx', kind: 'Excel', icon: 'excel' },
              { name: 'Opening balances', kind: 'Excel', icon: 'excel' },
              { name: 'Suppliers.csv', kind: 'CSV export' },
              { name: 'Open invoices', kind: 'Legacy system' },
              { name: 'Stock on hand', kind: 'Legacy system' },
            ],
          },
        },
        {
          title: 'Connects the ERP to other systems',
          body: 'Each piece of data has one owner system, and a failed transfer raises an alert.',
          link: await link(ref, 'services', 'erp-integration-services', 'ERP integration'),
          visual: 'notify',
          items: [
            { label: 'Transfer failed, alert sent', meta: 'Bank file, retried at 09:14' },
            { label: 'Transfer retried', meta: 'Posted to the ledger' },
            { label: 'Daily exchange complete', meta: 'All connected systems matched' },
          ],
        },
        {
          title: 'Keeps the ERP improving after go-live',
          body: 'Incidents, questions and change requests come through one channel, prioritised by business impact.',
          link: await link(ref, 'services', 'erp-support-optimization-services', 'ERP support'),
          visual: 'checklist',
          items: [{ label: 'Incident logged' }, { label: 'Prioritised by impact' }, { label: 'Fix released' }, { label: 'Health review booked' }],
        },
      ],
    },
    {
      blockType: 'kit-lifecycle',
      anchor: 'real-estate',
      heading: 'Real Estate ERP for the whole development.',
      muted: 'Choose a stage and the site builds up to it.',
      tabs: [
        {
          label: 'Build the project',
          stage: 'construction',
          body: 'Construction tracks work stage by stage, from foundation to finishing, with the materials each stage needs and uses.',
          modules: 'Construction · Subcontractors · Labour · Project manager portal',
          link: await link(ref, 'real-estate-modules', 'construction-management-software', 'See the construction module'),
        },
        {
          label: 'Sell the units',
          stage: 'sales',
          body: 'Sales and CRM follows each deal from lead to booking, handover and resale, with one profile per customer.',
          modules: 'Sales and CRM · Documents',
          link: await link(ref, 'real-estate-modules', 'sales-and-crm-management-software', 'See Sales and CRM'),
        },
        {
          label: 'Hand over units',
          stage: 'handover',
          body: 'Handover steps, dates and completion status sit on each booking, and the sale posts to finance by itself.',
          modules: 'Sales and CRM · Finance',
        },
        {
          label: 'Run the buildings',
          stage: 'operations',
          body: 'Rental, maintenance and lease manages leases, rent schedules, work orders and third-party owners.',
          modules: 'Rental, maintenance and lease · Hotel management',
          link: await link(ref, 'real-estate-modules', 'rental-maintenance-and-lease-management-software', 'See rental and lease'),
        },
        {
          label: 'Run the company',
          stage: 'cross-cutting',
          body: 'Finance, HR, documents and user permissions run across every project and entity, with central reporting.',
          modules: 'Finance · HR · Documents · User management · Backup',
        },
      ],
    },
    {
      blockType: 'kit-steps',
      anchor: 'approach',
      heading: 'Eight steps to go-live.',
      muted: 'Each one ends with a sign-off.',
      steps: [
        { title: 'Discovery', body: 'Goals, scope and constraints agreed with your team.' },
        { title: 'Analysis', body: 'Processes and data mapped department by department.' },
        { title: 'Architecture', body: 'Platform, modules and integrations designed as one system.' },
        { title: 'Configuration', body: 'The ERP set up, and extended only where needed.' },
        { title: 'Migration', body: 'Data cleaned, moved and reconciled.' },
        { title: 'Testing', body: 'Processes tested end to end with your users.' },
        { title: 'Training', body: 'Each role prepared for its day-to-day work.' },
        { title: 'Go-live and support', body: 'Launch, stabilise and keep improving.' },
      ],
      panelTitle: 'Sign-offs',
      panelItems: [{ label: 'Scope confirmed' }, { label: 'Solution design approved' }, { label: 'Data reconciled' }, { label: 'User testing passed' }, { label: 'Go-live plan agreed' }],
    },
    {
      blockType: 'kit-list',
      anchor: 'industries',
      heading: 'ERP shaped for ten industries.',
      muted: 'Each starts from how that trade works today.',
      source: 'industries',
      limit: 10,
      link: await link(ref, 'pages', 'industries', 'See every industry'),
      transition: true,
    },
    {
      blockType: 'kit-split',
      anchor: 'odoo',
      heading: 'Odoo implementation and development',
      paragraph: 'We set up the Odoo apps a business needs, such as Accounting, Sales, Purchase, Inventory, Manufacturing and HR, around the way it already works.',
      facts: [{ text: 'Community or Enterprise, chosen by the apps you need' }, { text: 'Upgrades, integrations and custom apps' }, { text: 'Odoo developers for hire' }],
      link: await link(ref, 'pages', 'odoo', 'See Odoo services'),
      diagram: {
        layout: 'toggles',
        title: 'Odoo apps',
        icon: 'odoo',
        items: [
          { label: 'Accounting', sub: 'Invoices, payments, statements', on: true },
          { label: 'Sales', sub: 'Quotations to orders', on: true },
          { label: 'Purchase', sub: 'Requests, orders, bills', on: true },
          { label: 'Inventory', sub: 'Stock across warehouses', on: true },
          { label: 'Manufacturing', sub: 'Added in phase two', on: false },
          { label: 'HR', sub: 'Employees, leave, payroll', on: true },
        ],
      },
    },
    {
      blockType: 'kit-faq',
      anchor: 'questions',
      heading: 'Questions before an ERP project',
      muted: 'The short answers. A consultation covers your case.',
      link: await link(ref, 'pages', 'contact-us', 'Send us your question'),
      panelTitle: 'A consultation covers',
      panelItems: [{ label: 'How your processes run today' }, { label: 'What the ERP must do' }, { label: 'Which platform fits' }, { label: 'A phased roadmap' }],
      items: [
        { question: 'Do we need ERP consulting before implementation?', answer: 'Not always. A small, well-understood scope can go straight to implementation. When several departments, entities or systems are involved, a short consulting phase usually prevents costly changes later.' },
        { question: 'How is the ERP platform chosen?', answer: 'Each option is compared against your written requirements, and the reasoning is documented, so the decision stays yours.' },
        { question: 'Can our existing data move to the new ERP?', answer: 'Yes. It is profiled, cleaned and mapped field by field, then moved in trial runs and reconciled before the real cut-over.' },
        { question: 'Which Odoo edition do we need?', answer: 'Community is open source; Enterprise adds apps and features under a subscription. The right edition depends on the apps you need.' },
        { question: 'What support comes after the ERP goes live?', answer: 'Support covers incidents, questions and change requests through one channel, with regular reviews of how the system is used.' },
      ],
    },
  ]
}
