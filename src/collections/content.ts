import type { CollectionBeforeChangeHook, Field } from 'payload'

import { allowField } from '@/access'
import { faqField, textList } from '@/fields'

import { contentCollection } from './factory'

const summary = (description: string): Field => ({ name: 'summary', type: 'textarea', localized: true, required: true, admin: { description } })
const titled = (name: string, label?: string, required = false): Field => ({
  name,
  label,
  type: 'array',
  localized: true,
  minRows: required ? 1 : undefined,
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
  ],
})
const rel = (name: string, relationTo: string, label?: string): Field => ({ name, label, type: 'relationship', relationTo: relationTo as never, hasMany: true })

/* ---------------------------------------------------------------- Pages */
export const Pages = contentCollection({
  slug: 'pages',
  singular: 'Page',
  plural: 'Pages',
  group: 'Website',
  description: 'Home, About, Contact, legal pages, directory pages and any new landing page.',
  pageBuilder: true,
  content: [
    { name: 'template', type: 'select', defaultValue: 'default', required: true, options: ['default', 'home', 'about', 'contact', 'directory', 'legal', 'confirmation'] },
    { name: 'summary', type: 'textarea', localized: true, admin: { description: 'One or two sentences used in listings and as the fallback meta description.' } },
  ],
})

/* ------------------------------------------------------------- Services */
export const Services = contentCollection({
  slug: 'services',
  singular: 'Service',
  plural: 'Services',
  group: 'Solutions',
  pageBuilder: true,
  content: [
    summary('What the service does, in one or two sentences.'),
    textList('audience', 'Who it serves', 'role'),
    titled('problems', 'Problems addressed', true),
    { name: 'solution', type: 'richText', localized: true },
    textList('deliverables', 'Scope and deliverables', 'deliverable'),
    titled('process', 'Process and methodology'),
    faqField,
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
  ],
  relations: [rel('platforms', 'platforms', 'Supported platforms'), rel('industries', 'industries', 'Related industries'), rel('caseStudies', 'case-studies', 'Related case studies')],
})

/* ------------------------------------------------------------ Platforms */
export const Platforms = contentCollection({
  slug: 'platforms',
  singular: 'ERP platform',
  plural: 'ERP platforms',
  group: 'Solutions',
  requiresVerification: true,
  description: 'Only platforms BidecERP has confirmed it implements can be published.',
  titleLabel: 'Platform name',
  pageBuilder: true,
  content: [
    { name: 'vendor', type: 'text', required: true },
    summary('What the platform is and who it suits.'),
    { name: 'companySize', type: 'select', hasMany: true, options: ['small', 'mid-market', 'enterprise'] },
    { name: 'suitability', type: 'richText', localized: true, admin: { description: 'Business suitability.' } },
    titled('capabilities', 'Main capabilities'),
    textList('modules', 'Relevant modules', 'module'),
    { name: 'offering', type: 'richText', localized: true, admin: { description: "BidecERP's actual service relationship to this platform." } },
    { name: 'implementationApproach', type: 'richText', localized: true },
    textList('integrations', 'Integration possibilities', 'integration'),
    faqField,
    {
      name: 'partnership',
      type: 'group',
      access: { create: allowField('verifyClaims'), update: allowField('verifyClaims') },
      admin: { description: 'Never state partner status without a public listing.' },
      fields: [
        { name: 'status', type: 'select', defaultValue: 'none', options: [{ label: 'No partnership claimed', value: 'none' }, { label: 'Verified partner', value: 'verified' }] },
        { name: 'tier', type: 'text', admin: { condition: (_, s) => s?.status === 'verified' } },
        {
          name: 'evidenceUrl',
          type: 'text',
          admin: { condition: (_, s) => s?.status === 'verified', description: "Link to the vendor's public partner directory." },
          validate: (v: unknown, { siblingData }: { siblingData: { status?: string } }) =>
            siblingData?.status !== 'verified' || (typeof v === 'string' && /^https:\/\//.test(v)) || 'A public https link to the vendor partner listing is required.',
        },
      ],
    },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
  ],
  relations: [rel('services', 'services'), rel('industries', 'industries'), rel('caseStudies', 'case-studies', 'Related projects')],
})

/* -------------------------------------------------------- Odoo services */
export const OdooServices = contentCollection({
  slug: 'odoo-services',
  singular: 'Odoo service',
  plural: 'Odoo services',
  group: 'Solutions',
  pageBuilder: true,
  content: [
    summary('What this Odoo service delivers.'),
    { name: 'scope', type: 'richText', localized: true },
    textList('deliverables', 'Deliverables', 'deliverable'),
    titled('engagementModels', 'Engagement models'),
    titled('process', 'Process'),
    faqField,
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
  ],
  relations: [rel('industries', 'industries'), rel('caseStudies', 'case-studies')],
})

/* ------------------------------------------------ Real Estate ERP modules */
export const RealEstateModules = contentCollection({
  slug: 'real-estate-modules',
  singular: 'Real Estate ERP module',
  plural: 'Real Estate ERP modules',
  group: 'Solutions',
  requiresVerification: true,
  description: 'Features must match the shipped product. Verification confirms they were checked against it.',
  titleLabel: 'Module name',
  pageBuilder: true,
  content: [
    summary('Module purpose in one or two sentences.'),
    { name: 'purpose', type: 'richText', localized: true },
    textList('userRoles', 'Intended user roles', 'role'),
    {
      name: 'workflows',
      type: 'array',
      localized: true,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'steps', type: 'array', fields: [{ name: 'step', type: 'text', required: true }] },
      ],
    },
    titled('features', 'Features', true),
    textList('inputs', 'Inputs', 'input'),
    textList('outputs', 'Outputs', 'output'),
    {
      name: 'lifecycleStage',
      type: 'select',
      required: true,
      options: ['land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting'],
      admin: { position: 'sidebar', description: 'Where the module sits in the 3D development lifecycle.' },
    },
    { name: 'sceneAnchor', type: 'text', admin: { position: 'sidebar', description: 'Id of the object in the lifecycle scene.' } },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    faqField,
  ],
  relations: [rel('dependsOn', 'real-estate-modules', 'Depends on'), rel('relatedModules', 'real-estate-modules', 'Related modules')],
})

/* ----------------------------------------------------------- Industries */
export const Industries = contentCollection({
  slug: 'industries',
  singular: 'Industry',
  plural: 'Industries',
  group: 'Solutions',
  pageBuilder: true,
  content: [
    summary('The industry and what BidecERP does for it.'),
    titled('challenges', 'Industry challenges', true),
    titled('workflows', 'Relevant workflows'),
    textList('erpRequirements', 'ERP requirements', 'requirement'),
    textList('benefits', 'Business benefits', 'benefit'),
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
  ],
  relations: [rel('platforms', 'platforms', 'Suitable platforms'), rel('services', 'services', 'Related services'), rel('caseStudies', 'case-studies')],
})

/* --------------------------------------------------------- Case studies */
export const CaseStudies = contentCollection({
  slug: 'case-studies',
  singular: 'Case study',
  plural: 'Case studies',
  group: 'Proof',
  requiresVerification: true,
  description: 'Real, permitted projects only. Cannot be published until verified.',
  content: [
    {
      name: 'client',
      type: 'group',
      fields: [
        { name: 'displayName', type: 'text', localized: true, required: true, admin: { description: 'Client name, or an approved anonymised description such as "Real estate developer, KSA".' } },
        { name: 'anonymised', type: 'checkbox', defaultValue: true },
        { name: 'location', type: 'text', localized: true },
        { name: 'logo', type: 'upload', relationTo: 'media', admin: { condition: (_, s) => !s?.anonymised } },
      ],
    },
    { name: 'industry', type: 'relationship', relationTo: 'industries' },
    summary('One-sentence summary of the project.'),
    { name: 'challenge', type: 'richText', localized: true, required: true },
    textList('existingProblems', 'Existing operational problems', 'problem'),
    { name: 'architecture', type: 'richText', localized: true, admin: { description: 'Proposed architecture.' } },
    { name: 'approach', type: 'richText', localized: true, admin: { description: 'Implementation approach and scope.' } },
    textList('otherTechnology', 'Other technology used', 'technology'),
    textList('integrations', 'Integrations', 'integration'),
    { name: 'outcome', type: 'richText', localized: true, required: true, admin: { description: 'Honest qualitative outcome if no verified numbers exist.' } },
    {
      name: 'metrics',
      type: 'array',
      admin: { description: 'Verified results only. Each needs a source.' },
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', localized: true, required: true },
        { name: 'source', type: 'text', required: true },
      ],
    },
    {
      name: 'testimonial',
      type: 'group',
      fields: [
        { name: 'quote', type: 'textarea', localized: true },
        { name: 'name', type: 'text' },
        { name: 'role', type: 'text', localized: true },
        { name: 'consentRecord', type: 'upload', relationTo: 'private-documents', admin: { description: 'Signed consent. Stored privately.' } },
        {
          name: 'consentConfirmed',
          type: 'checkbox',
          defaultValue: false,
          access: { create: allowField('verifyClaims'), update: allowField('verifyClaims') },
          admin: { description: 'The testimonial is only shown when this is ticked.' },
        },
      ],
    },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
  relations: [rel('platforms', 'platforms', 'Platforms used'), rel('services', 'services', 'Services delivered')],
})

/* ------------------------------------------------------------- Articles */
const readingTime: CollectionBeforeChangeHook = ({ data }) => {
  // Lexical stores visible words in `text` properties of its JSON nodes.
  const json = JSON.stringify(data?.body ?? {})
  const words = [...json.matchAll(/"text":"((?:[^"\\]|\\.)*)"/g)].reduce((n, m) => n + m[1].split(/\s+/).filter(Boolean).length, 0)
  return { ...data, readingMinutes: Math.max(1, Math.round(words / 220)) }
}

const ArticlesBase = contentCollection({
  slug: 'articles',
  singular: 'Article',
  plural: 'Articles',
  group: 'Insights',
  defaultColumns: ['title', 'publishedAt', '_status', 'reviewStatus'],
  content: [
    { name: 'excerpt', type: 'textarea', localized: true, required: true },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    { name: 'body', type: 'richText', localized: true, required: true },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    { name: 'readingMinutes', type: 'number', admin: { position: 'sidebar', readOnly: true } },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
  relations: [
    { name: 'authors', type: 'relationship', relationTo: 'authors', hasMany: true, required: true },
    { name: 'categories', type: 'relationship', relationTo: 'categories', hasMany: true },
    { name: 'tags', type: 'relationship', relationTo: 'tags', hasMany: true },
    { name: 'related', type: 'relationship', relationTo: ['articles', 'services', 'platforms', 'industries', 'case-studies'], hasMany: true },
  ],
})

export const Articles = {
  ...ArticlesBase,
  hooks: {
    ...ArticlesBase.hooks,
    beforeChange: [
      ...(ArticlesBase.hooks?.beforeChange ?? []),
      readingTime,
      (({ data }) => (data?._status === 'published' && !data.publishedAt ? { ...data, publishedAt: new Date().toISOString() } : data)) as CollectionBeforeChangeHook,
    ],
  },
}

export const CONTENT_COLLECTIONS = [Pages, Services, Platforms, OdooServices, RealEstateModules, Industries, CaseStudies, Articles]
