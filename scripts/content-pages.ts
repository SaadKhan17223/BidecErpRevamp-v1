/**
 * Phase 6 content: full drafts for every internal page.
 *
 * Sources and rules
 * - Real Estate ERP modules: ONLY features, workflows, roles and FAQs that the
 *   live bidecerp.com module pages state for that module (checked 12 Dec
 *   2026). Copy that the live pages carry from other modules (HR text on the
 *   Construction page, hotel text on Subcontractors, Odoo FAQs everywhere) and
 *   all lorem ipsum are excluded. Modules stay "unverified" until BidecERP
 *   confirms them against the product.
 * - Platforms: public, general facts about each vendor's product. No partner
 *   status is claimed. Platforms stay "unverified" until BidecERP confirms it
 *   works with each one.
 * - Services, Odoo services, industries, pages: descriptions of the work, no
 *   customers, figures, certifications or guarantees.
 * Everything is saved as a draft. Run after `pnpm seed`: pnpm content:pages
 */
import { getPayload, type Payload } from 'payload'

import config from '../src/payload.config'

type Coll = 'pages' | 'services' | 'platforms' | 'odoo-services' | 'real-estate-modules' | 'industries'
type Item = { title: string; description?: string }
type Faq = { question: string; answer: string }

const rich = (...paragraphs: string[]) => ({
  root: {
    type: 'root', version: 1, direction: 'ltr', format: '', indent: 0,
    children: paragraphs.map((p) => {
      const heading = p.startsWith('## ')
      return heading
        ? { type: 'heading', tag: 'h2', version: 1, direction: 'ltr', format: '', indent: 0, children: [{ type: 'text', version: 1, text: p.slice(3), format: 0, style: '', mode: 'normal', detail: 0 }] }
        : { type: 'paragraph', version: 1, direction: 'ltr', format: '', indent: 0, textFormat: 0, textStyle: '', children: [{ type: 'text', version: 1, text: p, format: 0, style: '', mode: 'normal', detail: 0 }] }
    }),
  },
})
const list = <K extends string>(key: K, items: string[]) => items.map((v) => ({ [key]: v }) as Record<K, string>)

/* ================================================================ SERVICES */

const SERVICES: Record<string, { audience: string[]; problems: Item[]; solution: string[]; deliverables: string[]; process: Item[]; faqs: Faq[] }> = {
  'erp-consulting-services': {
    audience: ['Owners and leadership', 'Finance and operations heads', 'IT managers'],
    problems: [
      { title: 'Unclear requirements', description: 'Departments disagree on what the new system must do, so vendor demos end up deciding.' },
      { title: 'Similar-looking platforms', description: 'Several ERPs look alike in a demo; the differences appear after go-live, when they are expensive.' },
      { title: 'Guesswork budgets', description: 'Without a defined scope, estimates are guesses and projects overrun.' },
    ],
    solution: [
      'We start by documenting how the business actually runs: processes, data, reports and the handovers between departments.',
      'From that we write requirements in business language, compare platforms against them and set out a phased roadmap with the scope, risks and resources each phase needs. The decision is made before money is committed to licences or implementation.',
    ],
    deliverables: ['Current-state process and systems review', 'Requirements specification', 'Platform comparison against your requirements', 'Phased implementation roadmap', 'Budget and resource estimate', 'Risk register'],
    process: [
      { title: 'Discovery workshops', description: 'Goals, constraints and priorities agreed with leadership.' },
      { title: 'Process and data mapping', description: 'Each department’s work and data documented as it is today.' },
      { title: 'Requirements', description: 'Must-haves separated from nice-to-haves.' },
      { title: 'Platform evaluation', description: 'Options scored against the requirements, with the reasoning shown.' },
      { title: 'Roadmap', description: 'Phases, timeline and budget presented for decision.' },
    ],
    faqs: [
      { question: 'Do we need consulting before an implementation?', answer: 'Not always. For a small, well-understood scope we can move straight to implementation. When several departments, entities or systems are involved, a short consulting phase usually prevents costly changes later.' },
      { question: 'How is the platform recommendation made?', answer: 'Each option is compared against your written requirements, and the reasoning is documented so the decision stays yours.' },
    ],
  },
  'erp-implementation-services': {
    audience: ['Businesses replacing spreadsheets or legacy software', 'Companies moving to a new ERP platform'],
    problems: [
      { title: 'Disconnected tools', description: 'Finance, sales, inventory and projects each run in a separate system.' },
      { title: 'Scope drift', description: 'Projects grow without control when decisions are not recorded and signed off.' },
      { title: 'Low adoption', description: 'Systems configured without users end up bypassed with spreadsheets.' },
    ],
    solution: [
      'Implementation follows a fixed sequence: confirm scope, design the solution, configure, migrate data, test with your users, train, and go live with support.',
      'Each stage ends with a sign-off, so decisions are made once and any change to scope is visible and agreed.',
    ],
    deliverables: ['Solution design document', 'Configured ERP modules', 'Migrated and reconciled data', 'Test scripts and user acceptance testing', 'Role-based training', 'Go-live plan and post-go-live support'],
    process: [
      { title: 'Scope confirmation', description: 'Modules, entities, integrations and data agreed.' },
      { title: 'Solution design', description: 'How each process will run in the new system.' },
      { title: 'Configuration', description: 'The system set up to the design.' },
      { title: 'Data migration', description: 'Master data and open balances loaded and reconciled.' },
      { title: 'Testing', description: 'End-to-end scenarios tested by your users.' },
      { title: 'Training and go-live', description: 'Users prepared, cut-over executed, support in place.' },
    ],
    faqs: [
      { question: 'How long does an implementation take?', answer: 'It depends on the number of modules, entities, integrations and the state of your data. A timeline is given once the scope is confirmed, not before.' },
      { question: 'Can we go live in phases?', answer: 'Yes. Many projects start with finance and core operations and add further modules afterwards.' },
    ],
  },
  'erp-customization-services': {
    audience: ['Businesses with processes standard software does not cover', 'Teams relying on workarounds'],
    problems: [
      { title: 'Work done outside the system', description: 'Approvals, calculations and documents handled in spreadsheets and email.' },
      { title: 'Over-customised systems', description: 'Heavy changes that make every upgrade a project of its own.' },
      { title: 'Missing reports and documents', description: 'Standard outputs that do not match how the business reports.' },
    ],
    solution: [
      'We configure first: workflows, approval rules, roles, fields and reports that the platform supports without code.',
      'Custom development is used only for genuine gaps, documented and built to keep upgrades manageable.',
    ],
    deliverables: ['Gap analysis', 'Workflow, approval and role configuration', 'Custom fields, reports and printed documents', 'Custom modules where needed', 'Technical documentation'],
    process: [
      { title: 'Gap analysis', description: 'What the standard system does and does not cover.' },
      { title: 'Design', description: 'Configuration or development decided per gap.' },
      { title: 'Build', description: 'Changes made in a test environment.' },
      { title: 'Test', description: 'Your users confirm each change.' },
      { title: 'Deploy', description: 'Released to production with documentation.' },
    ],
    faqs: [
      { question: 'What is the difference between configuration and customisation?', answer: 'Configuration uses settings the platform already provides. Customisation adds new code. Configuration is cheaper to maintain, so it is always the first option.' },
      { question: 'Will customisations survive upgrades?', answer: 'We design for that and document every change. The effort to carry customisations forward depends on the platform and how much was changed.' },
    ],
  },
  'erp-migration-services': {
    audience: ['Companies moving from legacy or spreadsheet systems', 'Businesses changing ERP platform'],
    problems: [
      { title: 'Inconsistent legacy data', description: 'Duplicates, missing fields and outdated records built up over years.' },
      { title: 'Lost history', description: 'Records that the business still needs left behind in the old system.' },
      { title: 'Risky cut-over', description: 'One attempt at moving data, with no rehearsal.' },
    ],
    solution: [
      'Data is profiled, cleaned and mapped field by field, then moved in trial runs before the real cut-over.',
      'Every trial is reconciled against the source system, so counts and balances are proven to match before go-live.',
    ],
    deliverables: ['Data audit', 'Field mapping', 'Cleansing rules', 'Trial migrations', 'Reconciliation reports', 'Cut-over plan'],
    process: [
      { title: 'Audit', description: 'Source data assessed for quality and volume.' },
      { title: 'Map', description: 'Each source field matched to the new system.' },
      { title: 'Cleanse', description: 'Duplicates and errors fixed at the source or in transit.' },
      { title: 'Trial runs', description: 'Migrations rehearsed in a test environment.' },
      { title: 'Reconcile and cut over', description: 'Results checked, then the final move.' },
    ],
    faqs: [
      { question: 'What data is usually migrated?', answer: 'Master data such as customers, suppliers, items and the chart of accounts, plus open transactions and balances. How much history to bring across is agreed per project.' },
      { question: 'How do we know the migration is correct?', answer: 'Each trial migration is reconciled against the source system. Counts and balances must match before the final cut-over.' },
    ],
  },
  'erp-integration-services': {
    audience: ['Businesses running several systems alongside the ERP', 'E-commerce and multi-channel operations'],
    problems: [
      { title: 'Double entry', description: 'Orders, invoices and customer details typed into more than one system.' },
      { title: 'Delayed data', description: 'Reports built from exports that are out of date by the time they are read.' },
      { title: 'Fragile connections', description: 'Integrations that fail silently, so errors are found by customers.' },
    ],
    solution: [
      'We design integrations around which system owns each piece of data, then connect systems through their APIs or, where none exists, through scheduled file exchange.',
      'Every integration includes error handling and alerts, so a failed transfer is noticed and fixed, not discovered weeks later.',
    ],
    deliverables: ['Integration architecture', 'API or file-based connectors', 'Error handling and alerts', 'Integration documentation', 'Testing with each connected system'],
    process: [
      { title: 'Map systems', description: 'Which data moves where, and which system owns it.' },
      { title: 'Design', description: 'Method, frequency and error handling chosen per flow.' },
      { title: 'Build', description: 'Connectors developed and configured.' },
      { title: 'Test', description: 'Normal and failure cases tested end to end.' },
      { title: 'Monitor', description: 'Alerts and logs in place after launch.' },
    ],
    faqs: [
      { question: 'Which systems can be integrated?', answer: 'Common examples are e-commerce platforms, payment gateways, banks, CRMs and HR or payroll tools. Feasibility depends on what each system exposes through its API.' },
      { question: 'What happens when a connected system is down?', answer: 'Transfers are queued or retried where the systems allow it, and the team is alerted so nothing is lost silently.' },
    ],
  },
  'erp-training-change-management-services': {
    audience: ['Every team using a new or changed ERP', 'Managers responsible for adoption'],
    problems: [
      { title: 'Low adoption', description: 'Staff return to spreadsheets because the new system feels slower.' },
      { title: 'Knowledge in a few heads', description: 'Only one or two people know how the system really works.' },
      { title: 'Resistance to change', description: 'Teams are told about the system rather than involved in it.' },
    ],
    solution: [
      'Training is planned by role, using your own data and processes, so people practise the work they will actually do.',
      'Key users are trained to train others, and adoption is checked after go-live so gaps are closed early.',
    ],
    deliverables: ['Training plan by role', 'Hands-on training sessions', 'User guides for your processes', 'Train-the-trainer sessions', 'Post-go-live adoption reviews'],
    process: [
      { title: 'Assess roles', description: 'Who needs to do what in the new system.' },
      { title: 'Plan', description: 'Sessions and materials prepared per role.' },
      { title: 'Train', description: 'Hands-on sessions in a training environment.' },
      { title: 'Support', description: 'Help available during the first weeks live.' },
      { title: 'Review', description: 'Usage checked and refresher sessions held.' },
    ],
    faqs: [
      { question: 'Is training done on our own processes?', answer: 'Yes. Sessions use your configured system and realistic examples from your business.' },
      { question: 'Do you provide written guides?', answer: 'Yes. Guides are written for your processes and roles, so staff can refer back to them after training.' },
    ],
  },
  'erp-support-optimization-services': {
    audience: ['Businesses with a live ERP', 'Teams that need ongoing changes and upgrades'],
    problems: [
      { title: 'Issues left unresolved', description: 'Small problems accumulate until users stop trusting the system.' },
      { title: 'A system that stops improving', description: 'The business changes but the ERP stays as it was at go-live.' },
      { title: 'Postponed upgrades', description: 'Versions fall behind until upgrading becomes a major project.' },
    ],
    solution: [
      'Support covers incidents, questions and change requests through one channel, prioritised by business impact.',
      'Regular reviews look at how the system is used and where it can be simplified, automated or upgraded.',
    ],
    deliverables: ['Support for incidents and requests', 'Bug fixing', 'Small enhancements', 'Version upgrades', 'Periodic system health reviews'],
    process: [
      { title: 'Onboard', description: 'Your system’s configuration reviewed and documented.' },
      { title: 'Prioritise', description: 'Requests triaged by business impact.' },
      { title: 'Resolve', description: 'Issues fixed and changes released.' },
      { title: 'Review', description: 'Usage and performance reviewed periodically.' },
      { title: 'Improve', description: 'Agreed optimisations and upgrades delivered.' },
    ],
    faqs: [
      { question: 'Can you support a system someone else implemented?', answer: 'Support for a system implemented by another partner starts with a review of its configuration and customisations, so the scope of support is clear from the start.' },
      { question: 'Are upgrades included?', answer: 'Upgrades are planned as part of support or as a separate project, depending on their size.' },
    ],
  },
}

/* =========================================================== ODOO SERVICES */

const ODOO: Record<string, { scope: string[]; deliverables: string[]; engagementModels: Item[]; process: Item[]; faqs: Faq[] }> = {
  implementation: {
    scope: ['An Odoo implementation sets up the Odoo apps your business needs, such as Accounting, Sales, Purchase, Inventory, Manufacturing and HR, around your processes.', 'Work covers requirements, configuration, data migration, testing, training and go-live support.'],
    deliverables: ['Requirements and app selection', 'Configured Odoo apps', 'Migrated master data and balances', 'User acceptance testing', 'Role-based training', 'Go-live support'],
    engagementModels: [{ title: 'Fixed scope', description: 'A defined set of apps and processes delivered to an agreed plan.' }, { title: 'Phased rollout', description: 'Core apps first, further apps in later phases.' }],
    process: [{ title: 'Discover' }, { title: 'Design' }, { title: 'Configure' }, { title: 'Migrate and test' }, { title: 'Train and go live' }],
    faqs: [{ question: 'Community or Enterprise?', answer: 'Odoo Community is open source; Odoo Enterprise adds apps and features under a subscription. The right edition depends on the apps you need.' }],
  },
  'odoo-consulting': {
    scope: ['Independent advice on whether Odoo fits your business, which apps and edition you need, and how to phase the work.', 'Useful before a first implementation and when an existing Odoo system is not delivering what was expected.'],
    deliverables: ['Fit assessment', 'App and edition recommendation', 'Hosting options', 'Phased roadmap'],
    engagementModels: [{ title: 'Assessment', description: 'A short, fixed engagement ending in a written recommendation.' }, { title: 'Advisory', description: 'Ongoing advice during your own project.' }],
    process: [{ title: 'Understand the business' }, { title: 'Assess fit' }, { title: 'Recommend' }],
    faqs: [{ question: 'Can you review an Odoo system that is already live?', answer: 'Yes. A review looks at configuration, customisations and how the system is used, and recommends what to change.' }],
  },
  'odoo-application-development': {
    scope: ['Custom Odoo modules for requirements the standard apps do not cover, built on Odoo’s framework.', 'Modules are documented and structured to keep upgrades manageable.'],
    deliverables: ['Functional specification', 'Custom module source code', 'Tests', 'Technical documentation'],
    engagementModels: [{ title: 'Fixed scope', description: 'A specified module built to an agreed price.' }, { title: 'Time and materials', description: 'For evolving requirements.' }],
    process: [{ title: 'Specify' }, { title: 'Build' }, { title: 'Test' }, { title: 'Deploy' }],
    faqs: [{ question: 'Who owns custom code?', answer: 'Ownership and licensing of custom modules are agreed in the contract before development starts.' }],
  },
  'odoo-integration': {
    scope: ['Connecting Odoo with e-commerce, payment, banking, logistics and other systems so data moves without re-entry.', 'Integrations use Odoo’s external API or dedicated connectors, with error handling.'],
    deliverables: ['Integration design', 'Connectors', 'Error alerts', 'Documentation'],
    engagementModels: [{ title: 'Per integration', description: 'Each connection scoped and delivered separately.' }],
    process: [{ title: 'Map data flows' }, { title: 'Build' }, { title: 'Test' }, { title: 'Monitor' }],
    faqs: [{ question: 'Does Odoo have an API?', answer: 'Yes. Odoo exposes an external API that other systems can use to read and write records.' }],
  },
  'odoo-migration': {
    scope: ['Moving data, and where needed customisations, from another system into Odoo.', 'Data is cleaned, mapped and migrated in trial runs before the final cut-over.'],
    deliverables: ['Data audit and mapping', 'Trial migrations', 'Reconciliation', 'Cut-over plan'],
    engagementModels: [{ title: 'As part of an implementation', description: 'Migration within a full Odoo project.' }, { title: 'Standalone', description: 'Migration only, onto an Odoo system that is already configured.' }],
    process: [{ title: 'Audit' }, { title: 'Map' }, { title: 'Trial' }, { title: 'Reconcile and cut over' }],
    faqs: [{ question: 'Can historical transactions be migrated?', answer: 'Usually open items and balances are migrated in full; how much closed history to bring across is decided per project.' }],
  },
  'odoo-support-maintenance': {
    scope: ['Ongoing support for a live Odoo system: questions, incidents, fixes and small improvements.'],
    deliverables: ['Support channel', 'Bug fixing', 'Small enhancements', 'Periodic reviews'],
    engagementModels: [{ title: 'Monthly support', description: 'A set level of support each month.' }, { title: 'On demand', description: 'Support requested as needed.' }],
    process: [{ title: 'Onboard' }, { title: 'Prioritise' }, { title: 'Resolve' }, { title: 'Review' }],
    faqs: [{ question: 'Is a review needed before support starts?', answer: 'For a system implemented elsewhere, yes: a short review documents its configuration and customisations.' }],
  },
  'odoo-version-upgrade': {
    scope: ['Upgrading Odoo to a newer version, including database migration and bringing custom modules up to date.'],
    deliverables: ['Upgrade assessment', 'Migrated database', 'Updated custom modules', 'Test environment for validation', 'Production upgrade'],
    engagementModels: [{ title: 'Per upgrade', description: 'Each version upgrade scoped and delivered as a project.' }],
    process: [{ title: 'Assess' }, { title: 'Upgrade in test' }, { title: 'Validate' }, { title: 'Upgrade production' }],
    faqs: [{ question: 'How long does an Odoo upgrade take?', answer: 'It depends on the version gap and the amount of custom code. An assessment gives the estimate.' }],
  },
  'hire-odoo-developers': {
    scope: ['Odoo developers who work with your team on a project or on an ongoing basis.'],
    deliverables: ['Developers matched to your requirements', 'Work in your repository and process', 'Regular progress reporting'],
    engagementModels: [{ title: 'Dedicated developer', description: 'Full-time on your work.' }, { title: 'Part-time or hourly', description: 'For smaller or variable workloads.' }],
    process: [{ title: 'Define needs' }, { title: 'Match' }, { title: 'Onboard' }, { title: 'Deliver' }],
    faqs: [{ question: 'Can developers work in our time zone?', answer: 'Working hours and overlap are agreed at the start of each engagement.' }],
  },
}

/* =============================================================== PLATFORMS */

const PLATFORMS: Record<string, { size: string[]; suitability: string[]; capabilities: Item[]; modules: string[]; integrations: string[]; faqs: Faq[] }> = {
  'microsoft-dynamics-365': {
    size: ['mid-market', 'enterprise'],
    suitability: ['Microsoft Dynamics 365 spans Business Central, aimed at small and mid-sized businesses, and Finance and Supply Chain Management for larger, more complex organisations.', 'It suits companies already working in Microsoft 365 that want finance, operations and supply chain in one cloud platform.'],
    capabilities: [{ title: 'Finance', description: 'General ledger, budgeting, multi-company and multi-currency accounting.' }, { title: 'Supply chain', description: 'Inventory, warehousing, procurement and planning.' }, { title: 'Microsoft ecosystem', description: 'Works with Microsoft 365, Power BI and the Power Platform.' }],
    modules: ['Finance', 'Supply Chain Management', 'Business Central', 'Project Operations'],
    integrations: ['Microsoft 365', 'Power BI', 'Power Automate', 'Azure services'],
    faqs: [{ question: 'Business Central or Finance and Supply Chain Management?', answer: 'Business Central is designed for small and mid-sized companies; Finance and Supply Chain Management targets larger organisations with complex operations.' }],
  },
  sap: {
    size: ['enterprise'],
    suitability: ['SAP S/4HANA serves large organisations with complex, multi-entity operations; SAP Business One is SAP’s product for small and mid-sized companies.'],
    capabilities: [{ title: 'Integrated finance and controlling', description: 'Financial accounting and management accounting on one data model.' }, { title: 'Logistics and manufacturing', description: 'Procurement, sales, production planning and materials management.' }, { title: 'Deployment choice', description: 'Cloud and on-premise options.' }],
    modules: ['Finance (FI/CO)', 'Materials management', 'Sales and distribution', 'Production planning'],
    integrations: ['SAP Business Technology Platform', 'Banks and payment providers', 'Third-party systems via APIs'],
    faqs: [{ question: 'Is SAP only for very large companies?', answer: 'S/4HANA targets large enterprises; SAP Business One is aimed at smaller businesses.' }],
  },
  erpnext: {
    size: ['small', 'mid-market'],
    suitability: ['ERPNext is an open-source ERP built on the Frappe framework. It suits growing businesses that want broad functionality without per-user licence fees.'],
    capabilities: [{ title: 'Open source', description: 'The software is free to use and modify; hosting and services are paid separately.' }, { title: 'Broad scope', description: 'Accounting, stock, buying, selling, manufacturing, projects and HR.' }, { title: 'Customisable', description: 'Custom fields, forms and scripts on the Frappe framework.' }],
    modules: ['Accounting', 'Stock', 'Selling and buying', 'Manufacturing', 'Projects', 'HR'],
    integrations: ['REST API', 'E-commerce platforms', 'Payment gateways'],
    faqs: [{ question: 'Can ERPNext be self-hosted?', answer: 'Yes. It can run on your own servers or on managed hosting.' }],
  },
  netsuite: {
    size: ['mid-market', 'enterprise'],
    suitability: ['NetSuite is Oracle’s cloud ERP, delivered as software-as-a-service. It suits growing companies, including those with several subsidiaries, that do not want to run their own servers.'],
    capabilities: [{ title: 'Cloud only', description: 'No servers to maintain; updates are delivered by the vendor.' }, { title: 'Multi-subsidiary', description: 'Consolidation across entities and currencies (OneWorld).' }, { title: 'Customisable', description: 'Workflows and scripting through SuiteCloud.' }],
    modules: ['Financials', 'Inventory and order management', 'CRM', 'E-commerce'],
    integrations: ['REST and SOAP web services', 'E-commerce platforms', 'Banks'],
    faqs: [{ question: 'Can NetSuite be installed on-premise?', answer: 'No. NetSuite is available only as a cloud service.' }],
  },
  'oracle-erp-cloud': {
    size: ['enterprise'],
    suitability: ['Oracle Fusion Cloud ERP is aimed at large organisations with global operations that need finance, procurement and project management in one cloud suite.'],
    capabilities: [{ title: 'Financials', description: 'Accounting, consolidation and close across entities.' }, { title: 'Procurement', description: 'Sourcing, purchasing and supplier management.' }, { title: 'Regular updates', description: 'The vendor releases updates on a regular schedule.' }],
    modules: ['Financials', 'Procurement', 'Project management', 'Risk management'],
    integrations: ['Oracle Integration Cloud', 'REST APIs'],
    faqs: [{ question: 'How is Oracle ERP Cloud different from NetSuite?', answer: 'Both are Oracle cloud products; NetSuite targets growing and mid-sized companies, while Fusion Cloud ERP targets large enterprises.' }],
  },
  infor: {
    size: ['mid-market', 'enterprise'],
    suitability: ['Infor builds industry-specific ERP suites, with a particular focus on manufacturing and distribution.'],
    capabilities: [{ title: 'Industry suites', description: 'Functionality designed for specific industries out of the box.' }, { title: 'Manufacturing depth', description: 'Production, quality and supply chain features.' }],
    modules: ['Infor CloudSuite Industrial', 'Infor M3', 'Infor LN'],
    integrations: ['Infor OS integration platform', 'APIs'],
    faqs: [{ question: 'Which Infor product fits?', answer: 'Infor offers several ERP products by industry; the choice depends on your sector and scale.' }],
  },
  odoo: {
    size: ['small', 'mid-market'],
    suitability: ['Odoo is a modular ERP made of integrated apps. Companies can start with a few apps and add more as they grow.', 'It is available as open-source Community and subscription-based Enterprise editions.'],
    capabilities: [{ title: 'Modular apps', description: 'Accounting, sales, inventory, manufacturing, HR, website and more.' }, { title: 'Two editions', description: 'Community (open source) and Enterprise (subscription).' }, { title: 'Hosting choice', description: 'Odoo Online, Odoo.sh or self-hosted.' }],
    modules: ['Accounting', 'Sales', 'Purchase', 'Inventory', 'Manufacturing', 'HR', 'Website'],
    integrations: ['External API', 'E-commerce', 'Payment providers'],
    faqs: [{ question: 'Is Odoo suitable for larger companies?', answer: 'Odoo is widely used by small and mid-sized companies; suitability for larger organisations depends on volumes, processes and the amount of customisation needed.' }],
  },
  acumatica: {
    size: ['small', 'mid-market'],
    suitability: ['Acumatica is a cloud ERP for small and mid-sized companies, licensed by resources used rather than per user.'],
    capabilities: [{ title: 'Resource-based licensing', description: 'Licensing is not tied to the number of users.' }, { title: 'Industry editions', description: 'Editions for distribution, manufacturing, construction and others.' }],
    modules: ['Financials', 'Distribution', 'Manufacturing', 'Construction', 'CRM'],
    integrations: ['REST API', 'E-commerce platforms'],
    faqs: [{ question: 'How is Acumatica licensed?', answer: 'Licensing is based on the resources and applications used, not the number of named users.' }],
  },
  ifs: {
    size: ['mid-market', 'enterprise'],
    suitability: ['IFS Cloud serves asset-intensive and project-based industries such as energy, utilities, construction and aerospace.'],
    capabilities: [{ title: 'Asset management', description: 'Maintenance and lifecycle of physical assets.' }, { title: 'Field service', description: 'Scheduling and managing service work.' }, { title: 'Projects', description: 'Project-based finance and delivery.' }],
    modules: ['Enterprise asset management', 'Field service management', 'Projects', 'Finance'],
    integrations: ['APIs', 'IoT and asset data sources'],
    faqs: [{ question: 'Is IFS only for very large companies?', answer: 'IFS focuses on organisations with significant assets, service operations or projects; company size varies.' }],
  },
  'sage-x3': {
    size: ['mid-market'],
    suitability: ['Sage X3 is a mid-market ERP that brings finance, supply chain and production together for growing companies, including multi-company and multi-currency operations.'],
    capabilities: [{ title: 'Finance', description: 'Multi-company, multi-currency accounting.' }, { title: 'Supply chain and production', description: 'Inventory, purchasing, sales and manufacturing.' }],
    modules: ['Financials', 'Supply chain', 'Production'],
    integrations: ['Web services', 'Third-party applications'],
    faqs: [{ question: 'Who is Sage X3 aimed at?', answer: 'Growing and mid-sized companies, often in manufacturing and distribution, that have outgrown entry-level accounting software.' }],
  },
}

/* ============================================ REAL ESTATE ERP MODULES */
// Only module-specific statements from the live module pages (see header).

const MODULES: Record<string, { purpose: string[]; roles: string[]; features: Item[]; workflows: Array<{ title: string; steps: string[] }>; faqs: Faq[] }> = {
  'construction-management-software': {
    purpose: ['Construction tracks building work stage by stage, from foundation to finishing, together with the materials each stage needs and uses.'],
    roles: ['Site teams', 'Project managers', 'Procurement teams', 'Finance teams', 'Operations teams', 'Management'],
    features: [
      { title: 'Construction stages', description: 'Define each phase from foundation to finishing and track progress against it.' },
      { title: 'Construction planning', description: 'Map tasks, timelines and responsibilities before work starts, with early alerts on delays.' },
      { title: 'Material requirements', description: 'Calculate the materials each stage needs before work begins.' },
      { title: 'Material receiving', description: 'Log deliveries on site and check them against orders.' },
      { title: 'Material consumption', description: 'Track usage per stage to reduce waste.' },
      { title: 'Configurable setup', description: 'Stage definitions, planning templates, material categories and consumption rules.' },
    ],
    workflows: [{ title: 'From plan to consumption', steps: ['Define stages', 'Plan tasks and responsibilities', 'Calculate material requirements', 'Receive and check deliveries', 'Record consumption per stage'] }],
    faqs: [{ question: 'Can material requirements and consumption be tracked together?', answer: 'Yes. Requirements are set per stage and consumption is recorded against them.' }],
  },
  'finance-management-software': {
    purpose: ['Finance holds the accounts, vouchers, cheques and audit trail for the whole business, with postings coming in from procurement, sales and payroll.'],
    roles: ['Finance teams', 'Accountants', 'Project managers', 'Leadership', 'Operations teams'],
    features: [
      { title: 'Chart of accounts', description: 'Accounts with name, type and status, defining where transactions post.' },
      { title: 'Vouchers', description: 'Supplier payments, site expenses and customer receipts with type, date, amount, payment method and notes.' },
      { title: 'Cheque register', description: 'Cheques issued or received, with number, bank, account, date, amount and direction.' },
      { title: 'Audit trail', description: 'A record of journal entries, vouchers, cheques and stock movements.' },
      { title: 'Automatic posting', description: 'Entries posted from procurement purchase orders, CRM unit sales and HR payroll runs.' },
      { title: 'Financial statements', description: 'Profit and loss, cash flow and balance sheet without manual assembly, with central reporting across projects and entities.' },
    ],
    workflows: [{ title: 'Bank reconciliation', steps: ['Record cheques in the register', 'Match the register against bank statements'] }],
    faqs: [{ question: 'Can several projects and entities be managed?', answer: 'Yes. Each can be controlled separately, with central reporting across them.' }],
  },
  'documents-management-module': {
    purpose: ['Document management keeps templates and documents in one organised place, with status, expiry dates, approvals and controlled access.'],
    roles: ['Developers', 'Contractors', 'Sales teams', 'Finance teams', 'Operations teams', 'Admin teams'],
    features: [
      { title: 'One document store', description: 'Templates and documents kept in one place instead of folders and email.' },
      { title: 'Ready-to-use templates', description: 'Uniform templates that reduce outdated formats.' },
      { title: 'Status and expiry', description: 'Each document shows whether it is active, pending or outdated, and when it expires.' },
      { title: 'Fast retrieval', description: 'Files organised by categories, tags, filters, modules and entities.' },
      { title: 'Approval procedures', description: 'Admins set approval steps for contracts, payments and internal requests.' },
      { title: 'Activity trail and access control', description: 'Every action recorded; access controlled by team.' },
    ],
    workflows: [
      { title: 'Create from a template', steps: ['Choose a template', 'Fill it in', 'Route for approval'] },
      { title: 'Approvals', steps: ['Submit a contract, payment or request', 'Route through defined approval steps', 'Record the decision'] },
    ],
    faqs: [{ question: 'Which document types are supported?', answer: 'Contracts, agreements, reports and internal records, among others.' }],
  },
  'hr-management-software': {
    purpose: ['HRM covers the employee lifecycle, from onboarding through attendance, leave and payroll to offboarding and end-of-service settlement.'],
    roles: ['HR teams', 'Finance teams', 'Department managers', 'Operations teams', 'Management'],
    features: [
      { title: 'Organisation setup', description: 'Departments, designations, work shifts, leave types and document categories.' },
      { title: 'Employee register', description: 'Personal, role and employment details, with secure document storage and issued assets.' },
      { title: 'Attendance and leave', description: 'Attendance by shift and location; paperless leave requests with manager approval.' },
      { title: 'Payroll', description: 'Calculated from attendance, allowances, loans and deductions, with provident fund administration.' },
      { title: 'Loans', description: 'Loan types with rules and balance tracking.' },
      { title: 'Exit', description: 'Resignation approvals, offboarding checklist and end-of-service settlement calculation.' },
    ],
    workflows: [{ title: 'Employee lifecycle', steps: ['Onboard', 'Track attendance and leave', 'Run payroll', 'Process resignation and offboarding', 'Calculate end-of-service settlement'] }],
    faqs: [{ question: 'Are payroll, loans and end-of-service settlements handled together?', answer: 'Yes, in the same module, with attendance and leave feeding payroll.' }],
  },
  'sales-and-crm-management-software': {
    purpose: ['Sales and CRM follows each deal from lead to booking, handover and resale, with one profile per customer.'],
    roles: ['Sales teams', 'Leasing teams', 'Property managers', 'Finance teams', 'Customer support', 'Marketing teams', 'Management'],
    features: [
      { title: 'Leads', description: 'Source, contact details, assigned agent, status and follow-up date.' },
      { title: 'Customers', description: 'One profile per customer with interactions, documents, history, property interest and salesperson.' },
      { title: 'Bookings', description: 'Each booking linked to a customer and unit, with purchase type, amount, date and status.' },
      { title: 'Handover', description: 'Handover steps, scheduled date and completion status.' },
      { title: 'Resales', description: 'Resale transactions managed alongside new sales.' },
      { title: 'Pipeline and reporting', description: 'A live view of every deal and reports across leads, bookings, handovers and resales.' },
    ],
    workflows: [{ title: 'Sales cycle', steps: ['Capture the lead', 'Follow up with the customer', 'Record the booking', 'Track payments', 'Complete handover', 'Manage resale'] }],
    faqs: [],
  },
  'rental-maintenance-and-lease-management-software': {
    purpose: ['Rental, maintenance and lease manages leases, rent, maintenance requests and third-party owners across residential and commercial properties.'],
    roles: ['Leasing teams', 'Maintenance teams', 'Finance teams', 'Property managers', 'Tenants', 'Owners'],
    features: [
      { title: 'Lease contracts', description: 'Digital storage searchable by terms, duration, rent and clauses; residential and commercial leases.' },
      { title: 'Expiry alerts and renewals', description: 'Alerts well before expiry start the renewal process.' },
      { title: 'Rent schedules', description: 'Generated from lease terms, with payments logged and late fees applied from payment schedules.' },
      { title: 'Maintenance work orders', description: 'Requests become work orders assigned to vendors and tracked to closure, with vendor performance tracking.' },
      { title: 'Tenant portal', description: 'Tenants pay rent, see lease details and report issues.' },
      { title: 'Owner and portfolio view', description: 'Third-party owners tracked separately; reporting on vacancy, collections, maintenance costs and expiries.' },
    ],
    workflows: [
      { title: 'Lease lifecycle', steps: ['Present', 'Sign', 'Renew', 'Terminate'] },
      { title: 'Maintenance', steps: ['Log the request', 'Convert to a work order', 'Assign a vendor', 'Track to closure'] },
    ],
    faqs: [{ question: 'Are residential and commercial leases supported?', answer: 'Yes, both.' }],
  },
  'subcontractor-management-software': {
    purpose: ['Subcontractors keeps one record per subcontractor, with trades, contract terms and bills of quantities linked to each engagement.'],
    roles: ['Procurement', 'Project management', 'Finance', 'Legal and compliance', 'Operations', 'Management'],
    features: [
      { title: 'Subcontractor profiles', description: 'Contact details, trade types, compliance documents and engagement history.' },
      { title: 'Specialisations', description: 'Subcontractors grouped by trade or area to match each scope of work.' },
      { title: 'Terms and conditions', description: 'Contract terms stored and archived for every engagement.' },
      { title: 'Bills of quantities', description: 'BOQs by project and scope, with version control, linked to the subcontractor and contract.' },
    ],
    workflows: [{ title: 'New engagement', steps: ['Find suitable subcontractors by specialisation', 'Review past terms', 'Build the BOQ', 'Track progress on site'] }],
    faqs: [],
  },
  'labor-management-software': {
    purpose: ['Labor management covers direct and contract workers: profiles, contracts, attendance, shifts and overtime.'],
    roles: ['HR and payroll teams', 'Project management', 'Finance teams', 'Legal and compliance', 'Operations teams'],
    features: [
      { title: 'Worker profiles', description: 'Personal details, trade, contract type, compliance documents and history.' },
      { title: 'Contract labour', description: 'Contract assignments, agreements and obligations, across multiple labour suppliers.' },
      { title: 'Attendance', description: 'Clock-in and clock-out, absences and exceptions.' },
      { title: 'Shifts', description: 'Schedules linked to worker profiles and project needs.' },
      { title: 'Overtime', description: 'Overtime logs, approval workflows and calculation.' },
      { title: 'Connected data', description: 'Attendance shared with HR, project and finance modules for payroll.' },
    ],
    workflows: [{ title: 'From registration to payroll', steps: ['Register the worker', 'Assign shifts', 'Record attendance', 'Approve overtime', 'Pass verified attendance to payroll'] }],
    faqs: [],
  },
  'hotel-management-software': {
    purpose: ['Hotel management runs rooms, reservations, housekeeping, guest billing and night audit for hospitality assets.'],
    roles: ['Front desk', 'Housekeeping supervisors', 'Reservations teams', 'Finance teams', 'F&B and service managers', 'Management'],
    features: [
      { title: 'Room setup', description: 'Room types, floors and bed layouts, with rates, amenities and check-in rules.' },
      { title: 'Reservation calendar', description: 'One calendar for all channels, with double-booking prevention.' },
      { title: 'Check-in and check-out', description: 'ID submission, room assignment and key handover.' },
      { title: 'Housekeeping', description: 'Rooms or floors assigned to staff, completion tracked, rooms marked ready.' },
      { title: 'Guest folio', description: 'F&B, room service, minibar, laundry and spa charges posted as they occur; seasonal and corporate rates applied.' },
      { title: 'Night audit', description: 'A guided workflow that balances transactions, closes folios and produces shift reports.' },
    ],
    workflows: [{ title: 'Guest stay', steps: ['Reserve', 'Check in', 'Post charges to the folio', 'Housekeeping', 'Check out with a complete invoice'] }],
    faqs: [{ question: 'How does night audit work?', answer: 'It is a guided workflow that balances the day’s transactions, closes folios and produces shift reports.' }],
  },
  'project-management-software': {
    purpose: ['The Project Manager Portal gives project managers one place for project status, labour contracts and materials.'],
    roles: ['Project managers', 'Developers', 'Contractors', 'Procurement teams', 'Finance teams'],
    features: [
      { title: 'Project dashboard', description: 'Status of allocated projects, units managed, on-site work, budgets, discounts and instalments.' },
      { title: 'Labour contracts', description: 'Contract, labour, schedules, budget, status and activities.' },
      { title: 'Material requirements', description: 'Requirements with planning details, items, quantities and status.' },
      { title: 'Material consumption', description: 'Consumption logs linked to their requirement.' },
    ],
    workflows: [{ title: 'Material control', steps: ['Plan requirements ahead', 'Log consumption against requirements', 'Review variances'] }],
    faqs: [{ question: 'Does the portal handle several projects?', answer: 'Yes, several projects at once.' }],
  },
  'data-backup-security-module': {
    purpose: ['Data backup and security runs in the background: regular backups, an activity trail and approval workflows.'],
    roles: ['Management', 'Finance teams', 'Operations teams', 'Compliance and admin teams', 'IT and system admins'],
    features: [
      { title: 'Regular backups', description: 'Project, financial and customer information backed up and restorable.' },
      { title: 'Activity and audit trail', description: 'Updates, approvals and changes recorded with who did what and when.' },
      { title: 'Approval workflows', description: 'Contracts, payments and internal requests routed through defined, delegable steps.' },
      { title: 'Status visibility', description: 'What is approved, pending and completed.' },
    ],
    workflows: [{ title: 'Approval routing', steps: ['Submit the request', 'Route to the right reviewers', 'Record the decision'] }],
    faqs: [{ question: 'Can data be restored after loss?', answer: 'Yes. Backed-up data can be restored so operations can continue.' }],
  },
  'user-management-software': {
    purpose: ['User management controls who can see and do what: tenants, users, roles and permissions.'],
    roles: ['System administrators', 'Property managers', 'Finance officers', 'Leasing agents'],
    features: [
      { title: 'Tenants', description: 'Separate tenant accounts, each with isolated data.' },
      { title: 'Users', description: 'Users added under each tenant, edited, and set active or inactive.' },
      { title: 'Roles', description: 'Users grouped into roles such as property manager, finance officer and leasing agent.' },
      { title: 'Role permissions', description: 'What each role can view, create, edit or delete, down to submenus.' },
      { title: 'Accountability', description: 'Each activity linked to one named user, replacing shared logins.' },
    ],
    workflows: [{ title: 'Adding a user', steps: ['Enter the user’s name', 'Assign a role', 'Access follows the role’s permissions'] }],
    faqs: [],
  },
}

/* ============================================================== INDUSTRIES */

const INDUSTRIES: Record<string, { challenges: Item[]; workflows: Item[]; requirements: string[]; benefits: string[] }> = {
  'real-estate-property-development': {
    challenges: [{ title: 'Long project lifecycles', description: 'Land, construction, sales and leasing run for years and across teams.' }, { title: 'Cash tied to progress', description: 'Instalments, contractor payments and costs must be matched to stages.' }, { title: 'Many parties', description: 'Buyers, tenants, contractors and owners all need accurate information.' }],
    workflows: [{ title: 'Project cost control' }, { title: 'Unit sales and instalments' }, { title: 'Leasing and maintenance' }],
    requirements: ['Project and stage-based costing', 'Unit inventory and booking', 'Instalment and payment tracking', 'Lease and rent management', 'Multi-project, multi-entity reporting'],
    benefits: ['One view of each project’s cost, sales and cash', 'Fewer disputes through shared records', 'Faster month-end across entities'],
  },
  'construction-engineering': {
    challenges: [{ title: 'Cost overruns', description: 'Costs found late, after the budget is gone.' }, { title: 'Subcontractor coordination', description: 'Scopes, claims and payments across many parties.' }, { title: 'Materials on site', description: 'Deliveries and consumption not matched to orders.' }],
    workflows: [{ title: 'Budget versus actual by project' }, { title: 'Progress claims and billing' }, { title: 'Material requests and receiving' }],
    requirements: ['Project accounting', 'Subcontract and BOQ management', 'Procurement and site inventory', 'Progress billing'],
    benefits: ['Earlier warning of overruns', 'Cleaner subcontractor payments', 'Less material waste'],
  },
  'logistics-freight': {
    challenges: [{ title: 'Many moving parts', description: 'Shipments, vehicles, warehouses and customers to coordinate.' }, { title: 'Billing accuracy', description: 'Charges missed between operations and finance.' }, { title: 'Visibility', description: 'Status spread across phone calls and spreadsheets.' }],
    workflows: [{ title: 'Shipment to invoice' }, { title: 'Fleet maintenance' }, { title: 'Warehouse operations' }],
    requirements: ['Order and shipment management', 'Fleet and maintenance tracking', 'Warehouse management', 'Automated billing from operations'],
    benefits: ['Fewer unbilled jobs', 'Better asset utilisation', 'Real-time status for customers and staff'],
  },
  'manufacturing-industrial': {
    challenges: [{ title: 'Planning', description: 'Production plans that ignore stock and capacity.' }, { title: 'Costing', description: 'Product costs estimated rather than measured.' }, { title: 'Quality', description: 'Inspection results kept outside the production record.' }],
    workflows: [{ title: 'Order to production' }, { title: 'Material planning' }, { title: 'Quality control' }],
    requirements: ['Bills of materials and routings', 'Material requirements planning', 'Shop-floor recording', 'Quality management', 'Actual costing'],
    benefits: ['Fewer stock-outs and less excess stock', 'Accurate product margins', 'Traceability from material to finished goods'],
  },
  'retail-wholesale': {
    challenges: [{ title: 'Stock across locations', description: 'Inventory split between stores, warehouses and online.' }, { title: 'Pricing', description: 'Price lists and promotions managed by hand.' }, { title: 'Reordering', description: 'Purchasing based on guesswork.' }],
    workflows: [{ title: 'Purchase to stock' }, { title: 'Order to delivery' }, { title: 'Store replenishment' }],
    requirements: ['Multi-location inventory', 'Pricing and promotions', 'Point of sale and e-commerce integration', 'Demand-based purchasing'],
    benefits: ['Fewer stock-outs', 'Consistent pricing across channels', 'Lower working capital'],
  },
  healthcare: {
    challenges: [{ title: 'Supplies', description: 'Medical consumables tracked inconsistently across departments.' }, { title: 'Billing', description: 'Administrative billing processes handled manually.' }, { title: 'Staffing', description: 'Rosters and payroll across shifts.' }],
    workflows: [{ title: 'Procurement and inventory' }, { title: 'Administrative billing' }, { title: 'Staff scheduling and payroll' }],
    requirements: ['Inventory with batch and expiry tracking', 'Procurement approvals', 'Billing and accounts receivable', 'HR and payroll'],
    benefits: ['Fewer expired and missing supplies', 'Faster billing cycles', 'Clearer administrative costs'],
  },
  education: {
    challenges: [{ title: 'Fees', description: 'Fee schedules, discounts and collections tracked by hand.' }, { title: 'Administration', description: 'Admissions and staff records spread across tools.' }, { title: 'Budgets', description: 'Departmental spending visible only at year-end.' }],
    workflows: [{ title: 'Admission to fee collection' }, { title: 'Staff and payroll' }, { title: 'Procurement' }],
    requirements: ['Student fee management', 'Admissions records', 'HR and payroll', 'Budget control'],
    benefits: ['Fewer missed collections', 'Less administrative work', 'Earlier view of spending'],
  },
  hospitality: {
    challenges: [{ title: 'Operations and finance apart', description: 'Property systems and accounting not connected.' }, { title: 'Procurement', description: 'Purchasing across outlets without central control.' }, { title: 'Group reporting', description: 'Results assembled manually across properties.' }],
    workflows: [{ title: 'Guest stay to revenue' }, { title: 'Outlet purchasing' }, { title: 'Group consolidation' }],
    requirements: ['Hotel operations or PMS integration', 'Central procurement', 'Multi-property accounting', 'Revenue reporting'],
    benefits: ['Revenue posted without re-entry', 'Controlled purchasing', 'Faster group reporting'],
  },
  'automotive-fleet': {
    challenges: [{ title: 'Maintenance', description: 'Service schedules missed or tracked on paper.' }, { title: 'Cost per vehicle', description: 'Fuel, repairs and depreciation not tied to each asset.' }, { title: 'Utilisation', description: 'Idle vehicles not visible.' }],
    workflows: [{ title: 'Preventive maintenance' }, { title: 'Fuel and expense tracking' }, { title: 'Asset lifecycle' }],
    requirements: ['Fleet and asset register', 'Maintenance scheduling', 'Cost tracking per vehicle', 'Telematics integration'],
    benefits: ['Fewer breakdowns', 'True cost per vehicle', 'Better utilisation'],
  },
  ecommerce: {
    challenges: [{ title: 'Orders everywhere', description: 'Orders arrive from several channels and marketplaces.' }, { title: 'Stock accuracy', description: 'Overselling when stock is not synchronised.' }, { title: 'Reconciliation', description: 'Payments and payouts matched by hand.' }],
    workflows: [{ title: 'Order to fulfilment' }, { title: 'Returns' }, { title: 'Payment reconciliation' }],
    requirements: ['Channel and marketplace integration', 'Real-time inventory', 'Fulfilment and shipping', 'Automated payment reconciliation'],
    benefits: ['Less overselling', 'Faster fulfilment', 'Cleaner books'],
  },
}

/* ================================================================== WRITE */

async function find(payload: Payload, collection: Coll, slug: string) {
  const res = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true })
  if (!res.docs[0]) throw new Error(`${collection}/${slug} missing — run pnpm seed`)
  return res.docs[0].id as number
}

async function save(payload: Payload, collection: Coll, slug: string, data: Record<string, unknown>) {
  // Seed notes ("content to be written") are replaced; pages that still need input set their own.
  if (!('contentPlaceholders' in data)) data = { ...data, contentPlaceholders: [] }
  await payload.update({ collection, id: await find(payload, collection, slug), data: data as never, draft: true, overrideAccess: true, context: { disableRevalidate: true } })
}

export async function writePages(payload: Payload, log: (m: string) => void = console.log) {
  for (const [slug, s] of Object.entries(SERVICES)) {
    await save(payload, 'services', slug, {
      audience: list('role', s.audience), problems: s.problems, solution: rich(...s.solution), deliverables: list('deliverable', s.deliverables), process: s.process, faqs: s.faqs,
      contentPlaceholders: [],
    })
  }
  for (const [slug, s] of Object.entries(ODOO)) {
    await save(payload, 'odoo-services', slug, { scope: rich(...s.scope), deliverables: list('deliverable', s.deliverables), engagementModels: s.engagementModels, process: s.process, faqs: s.faqs, contentPlaceholders: [] })
  }
  for (const [slug, p] of Object.entries(PLATFORMS)) {
    await save(payload, 'platforms', slug, {
      companySize: p.size, suitability: rich(...p.suitability), capabilities: p.capabilities, modules: list('module', p.modules), integrations: list('integration', p.integrations), faqs: p.faqs,
      offering: rich('BidecERP provides consulting, implementation, integration and support for this platform, from requirements through go-live and beyond.'),
      implementationApproach: rich('Projects follow our standard approach: discovery, design, configuration, data migration, testing, training and go-live, adapted to the platform’s own tools and release cycle.'),
      contentPlaceholders: [{ note: 'Confirm that BidecERP actively delivers this platform before verifying. Add any real partnership only with a public vendor listing link.' }],
    })
  }
  for (const [slug, m] of Object.entries(MODULES)) {
    await save(payload, 'real-estate-modules', slug, {
      purpose: rich(...m.purpose), userRoles: list('role', m.roles), features: m.features, workflows: m.workflows.map((w) => ({ title: w.title, steps: list('step', w.steps) })), faqs: m.faqs,
      contentPlaceholders: [{ note: 'Drawn only from statements on the live module page (12 Dec 2026), with other modules’ copy and placeholder text removed. Check every feature against the shipped product before verifying. Add product screenshots when available.' }],
    })
  }
  for (const [slug, i] of Object.entries(INDUSTRIES)) {
    await save(payload, 'industries', slug, { challenges: i.challenges, workflows: i.workflows, erpRequirements: list('requirement', i.requirements), benefits: list('benefit', i.benefits), contentPlaceholders: [] })
  }

  // Pages
  const ref = async (collection: Coll, slug: string, label: string) => ({ type: 'internal' as const, reference: { relationTo: collection, value: await find(payload, collection, slug) }, label })
  const contact = await ref('pages', 'contact-us', 'Book a consultation')

  await save(payload, 'pages', 'services', {
    summary: 'ERP services across the whole lifecycle: choosing a system, implementing it, connecting it, training your people and supporting it after go-live.',
    layout: [
      { blockType: 'collection', source: 'services', layout: 'index', eyebrow: 'Services', heading: 'Seven services, one lifecycle.' },
      { blockType: 'feature-list', eyebrow: 'How we work', heading: 'The same principles on every project.', layout: 'columns', items: [
        { title: 'Process before software', description: 'We document how your business runs before configuring anything.' },
        { title: 'Configuration before code', description: 'Custom development only where the platform cannot do the job.' },
        { title: 'Decisions on record', description: 'Every stage ends with a sign-off, so scope stays under control.' },
      ] },
      { blockType: 'cta', heading: 'Not sure where to start?', body: 'A first conversation is enough to tell whether you need consulting, implementation or support.', primaryCta: contact },
    ],
  })
  await save(payload, 'pages', 'erp-platforms', {
    summary: 'We work across leading ERP platforms. The right one depends on your size, industry, processes and plans, not on the brand.',
    layout: [
      { blockType: 'collection', source: 'platforms', layout: 'index', eyebrow: 'Platforms', heading: 'The platforms we work with.' },
      { blockType: 'feature-list', eyebrow: 'Choosing a platform', heading: 'How a recommendation is made.', layout: 'annotated', items: [
        { title: 'Your requirements first', description: 'Written requirements, agreed with each department.' },
        { title: 'Fit, not features', description: 'How well each platform supports your actual processes.' },
        { title: 'Total cost', description: 'Licences, hosting, implementation and support over time.' },
        { title: 'Room to grow', description: 'Entities, volumes and modules you will need later.' },
      ] },
      { blockType: 'cta', heading: 'Get a recommendation for your business.', primaryCta: contact },
    ],
    contentPlaceholders: [{ note: 'Platform pages stay unpublished until BidecERP confirms which platforms it actively delivers.' }],
  })
  await save(payload, 'pages', 'odoo', {
    summary: 'Odoo consulting, implementation, development, integration, migration, upgrades and support.',
    layout: [
      { blockType: 'collection', source: 'odoo-services', layout: 'index', eyebrow: 'Odoo services', heading: 'Everything an Odoo system needs.' },
      { blockType: 'feature-list', eyebrow: 'Why Odoo', heading: 'A modular ERP that grows with you.', layout: 'columns', items: [
        { title: 'Start small', description: 'Begin with the apps you need now and add more later.' },
        { title: 'Integrated apps', description: 'Accounting, sales, inventory, manufacturing and HR share one database.' },
        { title: 'Open source core', description: 'A Community edition alongside the subscription Enterprise edition.' },
      ] },
      { blockType: 'cta', heading: 'Talk to us about Odoo.', primaryCta: contact },
    ],
  })
  await save(payload, 'pages', 'real-estate-erp', {
    summary: 'BidecERP’s Real Estate ERP brings property management, sales, finance, project tracking and reporting together in one system for property developers.',
    layout: [
      { blockType: 'module-explorer', eyebrow: 'Modules', heading: 'Twelve modules across the development lifecycle.', intro: 'Select a module to see where it sits in a project.' },
      { blockType: 'feature-list', eyebrow: 'Built for developers', heading: 'Operational, not just CRM.', layout: 'annotated', items: [
        { title: 'One system', description: 'Property management, sales, finance, project tracking and reporting together.' },
        { title: 'Bookings to recovery', description: 'Covers bookings, financial tracking, project management and recovery.' },
        { title: 'Many projects and entities', description: 'Each managed independently, with central reporting.' },
        { title: 'Connects outward', description: 'Can replace existing tools or integrate with external systems where needed.' },
      ] },
      { blockType: 'process', eyebrow: 'Rollout', heading: 'Five steps to go-live.', intro: 'Implementation is phased, so key parts can go live early.', steps: [
        { title: 'Understand your process' }, { title: 'Configure the modules' }, { title: 'Connect your systems' }, { title: 'Test end to end' }, { title: 'Go live with support' },
      ] },
      { blockType: 'faq', eyebrow: 'Questions', heading: 'About the Real Estate ERP', items: [
        { question: 'What is a real estate ERP?', answer: 'A central system that combines property management, sales, finance, project tracking and reporting.' },
        { question: 'Can it manage several projects and companies?', answer: 'Yes. Projects, companies and business units are controlled independently, with central reporting.' },
        { question: 'How long does implementation take?', answer: 'It depends on the size and complexity of the business. Implementation is phased so that key sections can go live early.' },
      ] },
      { blockType: 'cta', heading: 'See the Real Estate ERP for your projects.', primaryCta: await ref('pages', 'contact-us', 'Request a demo') },
    ],
    contentPlaceholders: [{ note: 'Statements on this page come from the live Real Estate ERP pages. Confirm them, and add product screenshots, before publishing.' }],
  })
  await save(payload, 'pages', 'industries', {
    summary: 'ERP shaped around how each industry works: its processes, its data and its reporting.',
    layout: [{ blockType: 'collection', source: 'industries', layout: 'split', eyebrow: 'Industries', heading: 'Ten industries.' }, { blockType: 'cta', heading: 'Your industry, your processes.', primaryCta: contact }],
  })
  await save(payload, 'pages', 'case-studies', {
    summary: 'Client projects, described with our clients’ permission.',
    layout: [{ blockType: 'case-study-showcase', heading: 'Projects', mode: 'latest', limit: 24 }],
  })
  await save(payload, 'pages', 'blog', { summary: 'Notes on ERP selection, implementation and day-to-day use.' })
  await save(payload, 'pages', 'about-us', {
    summary: 'BidecERP is an ERP company based in Saudi Arabia. We implement and support leading ERP platforms and build our own Real Estate ERP for property developers.',
    layout: [
      { blockType: 'rich-text', eyebrow: 'Who we are', heading: 'ERP that starts with how you operate.', width: 'wide', content: rich('We help businesses replace disconnected tools with one system that every department works in.', 'Our work covers the full lifecycle: consulting, implementation, customisation, data migration, integration, training and support, across several ERP platforms and our own Real Estate ERP.') },
      { blockType: 'feature-list', eyebrow: 'Principles', heading: 'How we work.', layout: 'annotated', items: [
        { title: 'Process before software', description: 'Understand the business first.' },
        { title: 'Plain language', description: 'Requirements and decisions written so everyone can follow them.' },
        { title: 'Configuration before code', description: 'Simpler systems that are easier to upgrade.' },
        { title: 'Honest advice', description: 'Including when an ERP is not the answer.' },
      ] },
      { blockType: 'cta', heading: 'Let’s talk about your business.', primaryCta: contact },
    ],
    contentPlaceholders: [{ note: 'Add the company’s founding year, history, leadership and team (Team collection) once confirmed. Nothing about them has been written.' }],
  })
  await save(payload, 'pages', 'contact-us', {
    title: 'Book a consultation',
    summary: 'Tell us about your business and what you want to change. We will reply by email to arrange a conversation.',
  })
  await save(payload, 'pages', 'thank-you', {
    title: 'Thank you. Your enquiry has been received.',
    summary: 'We will reply by email to the address you gave us.',
    seo: { noIndex: true },
  })
  await save(payload, 'pages', 'privacy-policy', {
    summary: 'How this website collects and uses personal information.',
    layout: [{ blockType: 'rich-text', content: rich(
      '## What we collect',
      'When you submit the enquiry form we collect the details you enter: name, business email, company and any optional information you choose to give, such as phone number, country, industry, current software, number of users, timeline and objectives.',
      'To prevent abuse we store a one-way, salted hash of your IP address with the enquiry. We do not store the IP address itself.',
      '## How we use it',
      'We use enquiry details only to respond to your enquiry and to discuss the services you asked about.',
      '## Cookies and storage',
      'The public website does not set advertising or analytics cookies. It uses your browser’s session storage to remember that you have already seen the opening animation. CMS users receive a sign-in cookie.',
      '## Retention and your rights',
      '[To be completed by BidecERP: retention period, legal basis under applicable law, how to request access, correction or deletion, and the contact for privacy requests.]',
      '## Who we are',
      '[To be completed by BidecERP: legal entity name, commercial registration number and registered address.]',
    ) }],
    contentPlaceholders: [{ note: 'Legal review required before publishing. The factual sections describe what this website actually does; the bracketed sections must be completed by BidecERP.' }],
  })
  await save(payload, 'pages', 'terms-and-conditions', {
    summary: 'Terms for using this website.',
    layout: [{ blockType: 'rich-text', content: rich(
      '## Use of this website',
      'This website provides information about BidecERP’s services and products. Information is general and does not form an offer or contract.',
      '## Intellectual property',
      'Content, the BidecERP name and logo belong to BidecERP unless stated otherwise. Product and platform names belong to their respective owners.',
      '## Governing law and contact',
      '[To be completed by BidecERP: governing law, jurisdiction, legal entity name and contact details.]',
    ) }],
    contentPlaceholders: [{ note: 'Legal review required before publishing.' }],
  })

  await payload.updateGlobal({
    slug: 'site-settings',
    overrideAccess: true,
    context: { disableRevalidate: true },
    data: { closingCta: { eyebrow: 'Consultation', heading: 'Let’s talk about how your business runs.', body: 'Tell us what you want to change. We will come back with an honest view of what an ERP should, and should not, do for you.', link: contact } } as never,
  })
  log('Phase 6 content written (all drafts).')
}

if (process.argv[1]?.endsWith('content-pages.ts')) {
  const payload = await getPayload({ config })
  await writePages(payload)
  process.exit(0)
}
