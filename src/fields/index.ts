import { APIError, slugField, type Field, type FieldHook, type GroupField, type RowField } from 'payload'

import { allowField, can } from '@/access'

/** Unicode-aware slugify so Arabic slugs survive (the live site uses them). */
export const toSlug = (value: unknown): string =>
  String(value ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120)

export const slug = (useAsSlug = 'title'): RowField =>
  slugField({
    useAsSlug,
    localized: true,
    position: 'sidebar',
    slugify: ({ valueToSlugify }) => toSlug(valueToSlugify),
  })

/**
 * SEO group. Editable by SEO Managers even though they cannot touch body
 * content (field-level access below).
 */
export const seoGroup: GroupField = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  access: { update: allowField('editSeo'), create: allowField('editSeo') },
  admin: { description: 'Leave blank to fall back to the page title and summary.' },
  fields: [
    { name: 'title', type: 'text', localized: true, maxLength: 70 },
    { name: 'description', type: 'textarea', localized: true, maxLength: 170 },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Open Graph image, 1200 × 630.' } },
    { name: 'canonical', type: 'text', admin: { description: 'Absolute URL. Only set when this page duplicates another.' } },
    { name: 'noIndex', type: 'checkbox', defaultValue: false },
  ],
}

/** Internal-or-external link used by navigation, CTAs and blocks. */
export const linkFields = (opts: { required?: boolean } = {}): Field[] => [
  {
    type: 'row',
    fields: [
      { name: 'type', type: 'radio', defaultValue: 'internal', options: [{ label: 'Internal page', value: 'internal' }, { label: 'URL', value: 'external' }], admin: { layout: 'horizontal' } },
      { name: 'newTab', type: 'checkbox', label: 'Open in new tab' },
    ],
  },
  {
    name: 'reference',
    type: 'relationship',
    relationTo: ['pages', 'services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles'],
    required: opts.required,
    admin: { condition: (_, s) => s?.type !== 'external' },
  },
  {
    name: 'url',
    type: 'text',
    required: opts.required,
    admin: { condition: (_, s) => s?.type === 'external' },
    validate: (value: unknown, { siblingData }: { siblingData: { type?: string } }) => {
      if (siblingData?.type !== 'external') return true
      if (typeof value !== 'string' || !/^(https?:\/\/|mailto:|tel:|\/)/.test(value)) return 'Enter a full URL, a site path starting with /, mailto: or tel:'
      if (value.trim() === '#') return 'Placeholder links are not allowed'
      return true
    },
  },
  {
    name: 'label',
    type: 'text',
    localized: true,
    admin: { description: 'Optional for internal pages: defaults to the page title.' },
    validate: (value: unknown, { siblingData }: { siblingData: { type?: string } }) =>
      !opts.required || siblingData?.type !== 'external' || (typeof value === 'string' && value.trim().length > 0) || 'A label is required for URL links.',
  },
]

/** Evidence trail for anything that makes a business claim. */
export const verificationGroup: GroupField = {
  name: 'verification',
  type: 'group',
  admin: { position: 'sidebar', description: 'Required before publishing. Only Publishers and Administrators can verify.' },
  access: { update: allowField('verifyClaims'), create: allowField('verifyClaims') },
  fields: [
    { name: 'status', type: 'select', defaultValue: 'unverified', required: true, options: [{ label: 'Unverified', value: 'unverified' }, { label: 'Verified', value: 'verified' }] },
    { name: 'evidence', type: 'textarea', admin: { description: 'Where the claim was confirmed: document, email, URL, approver.' } },
    { name: 'verifiedBy', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
    { name: 'verifiedAt', type: 'date', admin: { readOnly: true } },
  ],
}

const guardReviewStatus: FieldHook = ({ value, previousValue, req }) => {
  if (value !== previousValue && (value === 'approved' || value === 'changes-requested') && req.user && !can(req.user, 'publish')) {
    throw new APIError('Only Publishers and Administrators can approve or request changes.', 403)
  }
  return value
}

/** Review step (SRS §20.2) and ownership for Author-level access. */
export const workflowFields: Field[] = [
  {
    name: 'reviewStatus',
    type: 'select',
    defaultValue: 'draft',
    options: [
      { label: 'Draft', value: 'draft' },
      { label: 'Submitted for review', value: 'in-review' },
      { label: 'Changes requested', value: 'changes-requested' },
      { label: 'Approved', value: 'approved' },
    ],
    admin: { position: 'sidebar' },
    hooks: { beforeChange: [guardReviewStatus] },
  },
  { name: 'reviewNotes', type: 'textarea', admin: { position: 'sidebar' } },
  { name: 'createdBy', type: 'relationship', relationTo: 'users', admin: { position: 'sidebar', readOnly: true } },
]

/**
 * Notes for missing business content. Shown to signed-in users in preview,
 * never to visitors (SRS §14: "clearly identified content placeholder").
 */
export const placeholderNotes: Field = {
  name: 'contentPlaceholders',
  type: 'array',
  label: 'Missing content (admin only)',
  admin: { position: 'sidebar', description: 'List content still needed from BidecERP. Never published.' },
  fields: [{ name: 'note', type: 'text', required: true }],
}

export const faqField: Field = {
  name: 'faqs',
  type: 'array',
  localized: true,
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
}

export const textList = (name: string, label?: string, itemLabel = 'item'): Field => ({
  name,
  label,
  type: 'array',
  localized: true,
  fields: [{ name: itemLabel, type: 'text', required: true }],
})

const SEO_NAMES = new Set(['seo', 'slug', 'generateSlug'])
const SYSTEM_NAMES = new Set(['verification', 'reviewStatus', 'reviewNotes', 'createdBy'])

/**
 * Adds server-side field access so roles outside "editContent" (SEO Manager,
 * Sales Manager) cannot change body content even though they can open the
 * document. Recurses through presentational containers (rows, tabs,
 * collapsibles) which cannot carry access themselves.
 */
export const lockToContentEditors = (fields: Field[]): Field[] =>
  fields.map((field): Field => {
    if (field.type === 'row' || field.type === 'collapsible') return { ...field, fields: lockToContentEditors(field.fields) }
    if (field.type === 'tabs') return { ...field, tabs: field.tabs.map((tab) => ({ ...tab, fields: lockToContentEditors(tab.fields) })) }
    if (!('name' in field) || SEO_NAMES.has(field.name) || SYSTEM_NAMES.has(field.name) || field.type === 'ui') return field
    if ('access' in field && field.access) return field
    return { ...field, access: { create: allowField('editContent'), update: allowField('editContent') } } as Field
  })
