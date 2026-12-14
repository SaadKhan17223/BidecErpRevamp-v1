import type { Block, Field } from 'payload'

import { allowField } from '@/access'
import { linkFields } from '@/fields'

/**
 * Controlled page-builder blocks (SRS §20.1). There is deliberately no HTML,
 * embed-code or script block: editors cannot execute arbitrary code.
 * Every block can be hidden without deleting it.
 */
const common: Field[] = [
  { name: 'eyebrow', type: 'text', localized: true, admin: { description: 'Short section label shown above the heading, e.g. "Services".' } },
  {
    name: 'tone',
    type: 'select',
    defaultValue: 'auto',
    options: [
      { label: 'Automatic', value: 'auto' },
      { label: 'Light', value: 'light' },
      { label: 'Light alternate', value: 'alt' },
      { label: 'Dark cinematic', value: 'dark' },
    ],
    admin: { description: 'Section background. Use dark sparingly.' },
  },
  { name: 'hidden', type: 'checkbox', defaultValue: false, admin: { description: 'Hide this block on the live site without deleting it.' } },
  { name: 'anchor', type: 'text', admin: { description: 'Optional in-page anchor id, e.g. "pricing".' } },
]

/** Short database names keep Postgres identifiers under 63 characters. */
const DB_NAMES: Record<string, string> = {
  hero: 'hero', 'rich-text': 'rtxt', 'image-text': 'imgtxt', 'full-image': 'fimg', video: 'video', scene: 'scene',
  'feature-list': 'feat', statistics: 'stats', process: 'proc', 'case-study-showcase': 'csshow', testimonials: 'testi',
  faq: 'faq', cta: 'cta', related: 'rel', 'logo-strip': 'logos', 'module-explorer': 'modx', comparison: 'cmp', collection: 'coll',
  'kit-hero': 'khero', 'kit-statement': 'kstate', 'kit-app': 'kapp', 'kit-features': 'kfeat', 'kit-lifecycle': 'klife',
  'kit-steps': 'ksteps', 'kit-list': 'klist', 'kit-split': 'ksplit', 'kit-faq': 'kfaq',
  'impact-stats': 'impact', 'why-partner': 'why', 'packages': 'pkgs',
}

const block = (slug: string, label: string, fields: Field[]): Block => ({
  slug,
  dbName: ({ tableName }) => `${tableName}_${DB_NAMES[slug]}`,
  labels: { singular: label, plural: `${label} blocks` },
  interfaceName: `${slug.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase())}Block`,
  fields: [...fields, ...common],
})

const verifiedField: Field = { name: 'verified', type: 'checkbox', defaultValue: false, admin: { description: 'Only figures a Publisher has verified are shown on the live site.' }, access: { create: allowField('verifyClaims'), update: allowField('verifyClaims') } }

const cta = (name = 'cta', label = 'Call to action'): Field => ({ name, label, type: 'group', fields: linkFields() })

export const HeroBlock = block('hero', 'Hero', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'summary', type: 'textarea', localized: true },
  cta('primaryCta', 'Primary action'),
  cta('secondaryCta', 'Secondary action'),
  { name: 'scene', type: 'select', options: ['none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle'], defaultValue: 'none' },
  { name: 'image', type: 'upload', relationTo: 'media' },
])

export const RichTextBlock = block('rich-text', 'Rich text', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'content', type: 'richText', localized: true, required: true },
  cta(),
  { name: 'width', type: 'select', options: ['narrow', 'regular', 'wide'], defaultValue: 'regular' },
])

export const ImageTextBlock = block('image-text', 'Image and text', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'content', type: 'richText', localized: true },
  { name: 'image', type: 'upload', relationTo: 'media', required: true },
  { name: 'imagePosition', type: 'select', options: ['left', 'right'], defaultValue: 'right' },
  cta(),
])

export const FullImageBlock = block('full-image', 'Full-width image', [
  { name: 'image', type: 'upload', relationTo: 'media', required: true },
  { name: 'caption', type: 'text', localized: true },
])

export const VideoBlock = block('video', 'Video', [
  { name: 'file', type: 'upload', relationTo: 'media', admin: { description: 'Self-hosted MP4/WebM. Or use a URL below.' } },
  { name: 'url', type: 'text', admin: { description: 'YouTube or Vimeo URL.' } },
  { name: 'poster', type: 'upload', relationTo: 'media' },
  { name: 'title', type: 'text', localized: true, required: true },
  { name: 'transcript', type: 'textarea', localized: true, admin: { description: 'Text alternative for accessibility and search.' } },
])

export const SceneReferenceBlock = block('scene', '3D scene', [
  { name: 'scene', type: 'select', required: true, options: ['opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle'] },
  { name: 'poster', type: 'upload', relationTo: 'media', admin: { description: 'Optional image fallback. A drawn fallback is used when empty.' } },
  { name: 'heading', type: 'text', localized: true },
  { name: 'intro', type: 'textarea', localized: true },
  {
    name: 'steps',
    type: 'array',
    localized: true,
    admin: { description: 'Narrative steps revealed as the visitor scrolls through the scene.' },
    fields: [
      { name: 'title', type: 'text', required: true },
      { name: 'description', type: 'textarea' },
    ],
  },
  { name: 'textAlternative', type: 'textarea', localized: true, required: true, admin: { description: 'What the visualisation shows, as plain text. Required: content must never live only inside 3D.' } },
])

export const FeatureListBlock = block('feature-list', 'Feature list', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'intro', type: 'textarea', localized: true },
  { name: 'layout', type: 'select', options: ['index', 'columns', 'annotated'], defaultValue: 'index' },
  { name: 'aside', type: 'textarea', localized: true, admin: { description: 'Optional closing note under the list.' } },
  { name: 'items', type: 'array', localized: true, minRows: 1, fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
  ] },
])

export const StatisticsBlock = block('statistics', 'Statistics', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'items', type: 'array', minRows: 1, admin: { description: 'Only items marked Verified by a Publisher are shown on the live site.' }, fields: [
    { name: 'value', type: 'text', required: true },
    { name: 'label', type: 'text', localized: true, required: true },
    { name: 'source', type: 'text', required: true, admin: { description: 'Where this number comes from.' } },
    { name: 'verified', type: 'checkbox', defaultValue: false, access: { create: allowField('verifyClaims'), update: allowField('verifyClaims') } },
  ] },
])

export const ProcessTimelineBlock = block('process', 'Process timeline', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'intro', type: 'textarea', localized: true },
  { name: 'steps', type: 'array', localized: true, minRows: 2, fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
  ] },
])

export const CaseStudyShowcaseBlock = block('case-study-showcase', 'Case-study showcase', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'intro', type: 'textarea', localized: true },
  cta('link', 'Link to all case studies'),
  { name: 'mode', type: 'select', options: ['latest', 'selected'], defaultValue: 'latest' },
  { name: 'caseStudies', type: 'relationship', relationTo: 'case-studies', hasMany: true, admin: { condition: (_, s) => s?.mode === 'selected' } },
  { name: 'limit', type: 'number', defaultValue: 3, min: 1, max: 24 },
])

export const TestimonialsBlock = block('testimonials', 'Testimonials', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'source', type: 'relationship', relationTo: 'case-studies', hasMany: true, required: true, admin: { description: 'Testimonials come only from case studies with recorded client consent.' } },
])

export const FaqBlock = block('faq', 'FAQ accordion', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'items', type: 'array', localized: true, minRows: 1, fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ] },
])

export const CtaBlock = block('cta', 'Call to action', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'body', type: 'textarea', localized: true },
  cta('primaryCta', 'Primary action'),
  cta('secondaryCta', 'Secondary action'),
])

export const RelatedContentBlock = block('related', 'Related content', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'items', type: 'relationship', hasMany: true, relationTo: ['services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles'] },
])

export const LogoStripBlock = block('logo-strip', 'Logo strip', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'logos', type: 'array', admin: { description: 'Client or partner logos appear only when permission is confirmed by a Publisher.' }, fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'logo', type: 'upload', relationTo: 'media', required: true },
    { name: 'permissionConfirmed', type: 'checkbox', defaultValue: false, access: { create: allowField('verifyClaims'), update: allowField('verifyClaims') } },
  ] },
])

export const ModuleExplorerBlock = block('module-explorer', 'Real Estate ERP module explorer', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'intro', type: 'textarea', localized: true },
  { name: 'modules', type: 'relationship', relationTo: 'real-estate-modules', hasMany: true, admin: { description: 'Leave empty to show all published modules in lifecycle order.' } },
])

export const ComparisonTableBlock = block('comparison', 'Comparison table', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'columns', type: 'array', localized: true, minRows: 2, maxRows: 5, fields: [{ name: 'label', type: 'text', required: true }] },
  { name: 'rows', type: 'array', localized: true, fields: [
    { name: 'label', type: 'text', required: true },
    { name: 'cells', type: 'array', fields: [{ name: 'value', type: 'text' }] },
  ] },
  { name: 'note', type: 'text', localized: true, admin: { description: 'Comparisons with competitors need a cited source.' } },
])

export const CollectionShowcaseBlock = block('collection', 'Collection showcase', [
  { name: 'heading', type: 'text', localized: true },
  { name: 'intro', type: 'textarea', localized: true },
  {
    name: 'source',
    type: 'select',
    required: true,
    options: [
      { label: 'Services', value: 'services' },
      { label: 'ERP platforms', value: 'platforms' },
      { label: 'Odoo services', value: 'odoo-services' },
      { label: 'Real Estate ERP modules', value: 'real-estate-modules' },
      { label: 'Industries', value: 'industries' },
      { label: 'Case studies', value: 'case-studies' },
      { label: 'Articles', value: 'articles' },
    ],
    admin: { description: 'Published items are listed automatically, in their set order.' },
  },
  { name: 'layout', type: 'select', defaultValue: 'index', options: [{ label: 'Numbered index', value: 'index' }, { label: 'Horizontal rail', value: 'rail' }, { label: 'Typographic split', value: 'split' }, { label: 'Article list', value: 'articles' }] },
  { name: 'limit', type: 'number', defaultValue: 12, min: 1, max: 24 },
  cta('link', 'Link to the full list'),
])

/* ---------------------------------------------------------------------------
   Showcase blocks (the design kit's sections). Each is exactly one or two
   screens tall on the live site, with its picture drawn from the fields below:
   app windows and diagrams are live HTML, never screenshots, so every word in
   them is edited here. Diagrams take a small JSON spec (see docs/cms-guide.md).
   --------------------------------------------------------------------------- */

const kitCommon: Field[] = [
  { name: 'hidden', type: 'checkbox', defaultValue: false, admin: { description: 'Hide this block on the live site without deleting it.' } },
  { name: 'anchor', type: 'text', admin: { description: 'Optional in-page anchor id, e.g. "services".' } },
]

const kitBlock = (slug: string, label: string, fields: Field[]): Block => ({
  slug,
  dbName: ({ tableName }) => `${tableName}_${DB_NAMES[slug]}`,
  labels: { singular: label, plural: `${label} blocks` },
  interfaceName: `${slug.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase())}Block`,
  fields: [...fields, ...kitCommon],
})

const STATUS = [
  { label: 'Open (waiting)', value: 'open' },
  { label: 'In progress', value: 'work' },
  { label: 'Done', value: 'done' },
]

/** An app window: the product's list pane, written as data. */
const windowFields = (name: string, label: string): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    { name: 'app', type: 'text', localized: true, admin: { description: 'Breadcrumb, e.g. "Real Estate ERP".' } },
    { name: 'view', type: 'text', localized: true, admin: { description: 'The open view, e.g. "Bookings".' } },
    { name: 'action', type: 'text', localized: true, admin: { description: 'The window\'s button, e.g. "New booking".' } },
    { name: 'sidebar', type: 'array', localized: true, maxRows: 8, fields: [
      { name: 'label', type: 'text', required: true },
      { name: 'count', type: 'text' },
      { name: 'active', type: 'checkbox' },
    ] },
    { name: 'tabs', type: 'array', localized: true, maxRows: 4, fields: [{ name: 'label', type: 'text', required: true }] },
    { name: 'rows', type: 'array', localized: true, minRows: 3, maxRows: 14, fields: [
      { name: 'who', type: 'text', required: true, admin: { description: 'The record, e.g. "Tower B · 1204". No real customer names.' } },
      { name: 'sub', type: 'text', admin: { description: 'Its detail, e.g. "Cash purchase · SAR 1,240,000".' } },
      { name: 'value', type: 'text' },
      { name: 'status', type: 'text', required: true, admin: { description: 'The chip, e.g. "Booked".' } },
      { name: 'state', type: 'select', options: STATUS, defaultValue: 'done' },
    ] },
  ],
})

export const KitHeroBlock = kitBlock('kit-hero', 'Showcase hero', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'lead', type: 'textarea', localized: true, admin: { description: '15 to 30 words: what BidecERP does and for whom.' } },
  cta('primaryCta', 'Primary action'),
  cta('secondaryCta', 'Secondary action'),
  { name: 'proof', type: 'text', localized: true, admin: { description: 'One small grey fact line under the buttons.' } },
  { name: 'facts', type: 'array', localized: true, maxRows: 4, admin: { description: 'Figures along the bottom of the hero. Each needs a source and a Publisher’s verification.' }, fields: [
    { name: 'value', type: 'text', required: true, admin: { description: 'e.g. 73+ or 98%' } },
    { name: 'label', type: 'text', required: true },
    { name: 'source', type: 'text', required: true },
    verifiedField,
  ] },
  windowFields('window', 'Product window'),
  { name: 'card', label: 'Result card', type: 'group', fields: [
    { name: 'title', type: 'text', localized: true },
    { name: 'status', type: 'text', localized: true, admin: { description: 'The chip that appears last, e.g. "Posted".' } },
    { name: 'lines', type: 'array', localized: true, maxRows: 3, fields: [
      { name: 'text', type: 'text', required: true },
      { name: 'strong', type: 'text', admin: { description: 'The words in the line set in bold.' } },
    ] },
  ] },
])

export const KitStatementBlock = kitBlock('kit-statement', 'Statement (lights up on scroll)', [
  { name: 'label', type: 'text', localized: true },
  { name: 'text', type: 'textarea', localized: true, required: true, admin: { description: 'One statement of 12 to 40 words.' } },
  { name: 'strong', type: 'text', localized: true, admin: { description: 'Words inside the statement that turn to the accent colour.' } },
])

export const KitAppBlock = kitBlock('kit-app', 'Product window (list and open record)', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'paragraph', type: 'textarea', localized: true },
  cta('link', 'Link'),
  windowFields('list', 'List pane'),
  { name: 'open', label: 'Open record', type: 'group', fields: [
    { name: 'title', type: 'text', localized: true },
    { name: 'meta', type: 'text', localized: true },
    { name: 'fields', type: 'array', localized: true, maxRows: 8, fields: [
      { name: 'label', type: 'text', required: true },
      { name: 'value', type: 'text', required: true },
    ] },
    { name: 'stepsTitle', type: 'text', localized: true },
    { name: 'steps', type: 'array', localized: true, maxRows: 8, fields: [
      { name: 'label', type: 'text', required: true },
      { name: 'meta', type: 'text' },
      { name: 'state', type: 'select', options: STATUS, defaultValue: 'done' },
    ] },
  ] },
])

export const KitFeaturesBlock = kitBlock('kit-features', 'Feature cards (2 x 2)', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'muted', type: 'text', localized: true, admin: { description: 'A second sentence of the heading, set in grey.' } },
  cta('link', 'Link beside the heading'),
  { name: 'cards', type: 'array', localized: true, minRows: 2, maxRows: 4, fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'A verb and an object, e.g. "Writes the requirements first".' } },
    { name: 'body', type: 'textarea', required: true },
    cta('link', 'Card link'),
    { name: 'visual', type: 'select', defaultValue: 'checklist', options: [
      { label: 'Checklist', value: 'checklist' },
      { label: 'Notifications', value: 'notify' },
      { label: 'Diagram', value: 'diagram' },
    ] },
    { name: 'items', type: 'array', maxRows: 6, admin: { description: 'Checklist rows or notifications.' }, fields: [
      { name: 'label', type: 'text', required: true },
      { name: 'meta', type: 'text' },
    ] },
    { name: 'diagram', type: 'json', admin: { description: 'Diagram spec (layout, labels, icons). See docs/cms-guide.md.' } },
  ] },
])

export const KitLifecycleBlock = kitBlock('kit-lifecycle', 'Real Estate lifecycle (3D)', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'muted', type: 'text', localized: true },
  { name: 'tabs', type: 'array', localized: true, minRows: 3, maxRows: 6, fields: [
    { name: 'label', type: 'text', required: true, admin: { description: 'A verb and an object, 2 or 3 words.' } },
    { name: 'stage', type: 'select', required: true, options: ['land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting'] },
    { name: 'body', type: 'textarea', required: true },
    { name: 'modules', type: 'text', admin: { description: 'The modules involved, comma separated.' } },
    cta('link', 'Link'),
  ] },
])

export const KitStepsBlock = kitBlock('kit-steps', 'Steps with a timeline', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'muted', type: 'text', localized: true },
  { name: 'steps', type: 'array', localized: true, minRows: 3, maxRows: 8, fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'body', type: 'text' },
  ] },
  { name: 'panelTitle', type: 'text', localized: true, admin: { description: 'The checklist beside the text: its title.' } },
  { name: 'panelItems', type: 'array', localized: true, maxRows: 6, fields: [{ name: 'label', type: 'text', required: true }] },
  { name: 'diagram', type: 'json', admin: { description: 'Optional diagram beside the steps (used when there is no checklist).' } },
])

export const KitListBlock = kitBlock('kit-list', 'Linked list from a collection', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'muted', type: 'text', localized: true },
  { name: 'source', type: 'select', required: true, options: [
    { label: 'Industries', value: 'industries' },
    { label: 'Services', value: 'services' },
    { label: 'Odoo services', value: 'odoo-services' },
  ] },
  { name: 'limit', type: 'number', defaultValue: 10, min: 2, max: 12 },
  cta('link', 'Link beside the heading'),
  { name: 'transition', type: 'checkbox', defaultValue: true, admin: { description: 'Change the ground with the climbing accent line as the section arrives.' } },
])

export const KitSplitBlock = kitBlock('kit-split', 'Text beside a diagram', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'paragraph', type: 'textarea', localized: true },
  { name: 'facts', type: 'array', localized: true, maxRows: 3, fields: [{ name: 'text', type: 'text', required: true }] },
  cta('link', 'Link'),
  { name: 'diagram', type: 'json', required: true },
])

export const KitFaqBlock = kitBlock('kit-faq', 'Questions (all answers open)', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'muted', type: 'text', localized: true },
  cta('link', 'Link under the heading'),
  { name: 'items', type: 'array', localized: true, minRows: 3, maxRows: 8, fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ] },
  { name: 'panelTitle', type: 'text', localized: true, admin: { description: 'The checklist beside the text: its title.' } },
  { name: 'panelItems', type: 'array', localized: true, maxRows: 6, fields: [{ name: 'label', type: 'text', required: true }] },
])


export const ImpactStatsBlock = block('impact-stats', 'Track record (figure cards)', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'intro', type: 'textarea', localized: true },
  { name: 'items', type: 'array', minRows: 1, maxRows: 4, admin: { description: 'Up to four figures. Each needs a source and a Publisher’s verification.' }, fields: [
    { name: 'value', type: 'text', required: true, admin: { description: 'The figure as shown, e.g. 73+ or 98%.' } },
    { name: 'label', type: 'text', localized: true, required: true },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'source', type: 'text', required: true, admin: { description: 'Where this number comes from.' } },
    verifiedField,
  ] },
])

export const WhyPartnerBlock = block('why-partner', 'Why choose us (panels)', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'intro', type: 'textarea', localized: true },
  { name: 'panels', type: 'array', localized: true, minRows: 1, maxRows: 4, fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    { name: 'picture', type: 'select', required: true, defaultValue: 'team', options: [
      { label: 'Team around the ERP (labels below)', value: 'team' },
      { label: 'Local rules (labels below)', value: 'local' },
      { label: 'Method figures (figures below)', value: 'method' },
      { label: 'Lifecycle (labels below, in order)', value: 'lifecycle' },
    ] },
    { name: 'labels', type: 'array', maxRows: 6, fields: [{ name: 'label', type: 'text', required: true }] },
    { name: 'figures', type: 'array', maxRows: 3, admin: { description: 'For the Method picture. Each needs a source and a Publisher’s verification.' }, fields: [
      { name: 'value', type: 'text', required: true },
      { name: 'label', type: 'text', required: true },
      { name: 'source', type: 'text', required: true },
      verifiedField,
    ] },
  ] },
  { name: 'closing', type: 'text', localized: true, admin: { description: 'One line under the panels.' } },
])

export const PackagesBlock = block('packages', 'Packages', [
  { name: 'heading', type: 'text', localized: true, required: true },
  { name: 'intro', type: 'textarea', localized: true },
  { name: 'packages', type: 'array', localized: true, minRows: 1, maxRows: 4, fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'includesTitle', type: 'text', defaultValue: 'It includes' },
    { name: 'includes', type: 'array', maxRows: 8, fields: [{ name: 'item', type: 'text', required: true }] },
    { name: 'platforms', type: 'relationship', relationTo: 'platforms', hasMany: true, admin: { description: 'Platforms supported (their logos are shown).' } },
    { name: 'platformsNote', type: 'textarea' },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { description: 'Highlight this package.' } },
    cta('link', 'Button'),
  ] },
])

export const ALL_BLOCKS: Block[] = [
  CollectionShowcaseBlock,
  HeroBlock, RichTextBlock, ImageTextBlock, FullImageBlock, VideoBlock, SceneReferenceBlock, FeatureListBlock,
  StatisticsBlock, ProcessTimelineBlock, CaseStudyShowcaseBlock, TestimonialsBlock, FaqBlock, CtaBlock,
  RelatedContentBlock, LogoStripBlock, ModuleExplorerBlock, ComparisonTableBlock,
  KitHeroBlock, KitStatementBlock, KitAppBlock, KitFeaturesBlock, KitLifecycleBlock, KitStepsBlock, KitListBlock, KitSplitBlock, KitFaqBlock,
  ImpactStatsBlock, WhyPartnerBlock, PackagesBlock,
]
