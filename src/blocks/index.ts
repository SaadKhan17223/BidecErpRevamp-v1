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
}

const block = (slug: string, label: string, fields: Field[]): Block => ({
  slug,
  dbName: ({ tableName }) => `${tableName}_${DB_NAMES[slug]}`,
  labels: { singular: label, plural: `${label} blocks` },
  interfaceName: `${slug.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase())}Block`,
  fields: [...fields, ...common],
})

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

export const ALL_BLOCKS: Block[] = [
  CollectionShowcaseBlock,
  HeroBlock, RichTextBlock, ImageTextBlock, FullImageBlock, VideoBlock, SceneReferenceBlock, FeatureListBlock,
  StatisticsBlock, ProcessTimelineBlock, CaseStudyShowcaseBlock, TestimonialsBlock, FaqBlock, CtaBlock,
  RelatedContentBlock, LogoStripBlock, ModuleExplorerBlock, ComparisonTableBlock,
]
