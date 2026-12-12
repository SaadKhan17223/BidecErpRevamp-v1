import { APIError, type CollectionConfig, type FieldHook, type Where } from 'payload'

import {
  allow,
  allowField,
  anyone,
  assignableRoles,
  can,
  createContent,
  nobody,
  publishedOrSignedIn,
  readEnquiries,
  ROLE_LABELS,
  roleOf,
  ROLES,
  type Role,
} from '@/access'
import { lockToContentEditors, slug, verificationGroup } from '@/fields'
import { auditChange, auditDelete, publishGuard, requireVerificationToPublish, revalidateOnChange, revalidateOnDelete, revalidateTags, setCreatedBy, stampVerification } from '@/hooks'

const audited = { afterChange: [auditChange], afterDelete: [auditDelete] }

/* ---------------------------------------------------------------- Users */
const guardRole: FieldHook = async ({ value, previousValue, operation, req, originalDoc }) => {
  const user = req.user
  if (!user) {
    // First user created through the admin "create first user" screen becomes Super Admin.
    if (operation === 'create') {
      const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true, req })
      if (totalDocs === 0) return 'super-admin'
    }
    return value // trusted local API (seed scripts)
  }
  if (operation === 'update' && value === previousValue) return value
  if (operation === 'update' && originalDoc?.id === user.id) throw new APIError('You cannot change your own role.', 403)
  if (!assignableRoles(user).includes(value as Role)) throw new APIError('You are not allowed to assign this role.', 403)
  return value
}

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { group: 'Administration', useAsTitle: 'email', defaultColumns: ['name', 'email', 'role', 'updatedAt'] },
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' },
  },
  access: {
    admin: ({ req: { user } }) => can(user, 'accessAdmin'),
    read: ({ req: { user } }) => {
      if (can(user, 'manageUsers')) return true
      if (user) return { id: { equals: user.id } } satisfies Where
      return false
    },
    create: allow('manageUsers'),
    // Admins manage everyone except Super Admins; only a Super Admin can edit another Super Admin.
    update: ({ req: { user } }): boolean | Where => {
      if (roleOf(user) === 'super-admin') return true
      if (user && can(user, 'manageUsers')) return { or: [{ role: { not_equals: 'super-admin' } } as Where, { id: { equals: user.id } } as Where] } satisfies Where
      if (user) return { id: { equals: user.id } } satisfies Where
      return false
    },
    delete: ({ req: { user } }): boolean | Where => {
      if (roleOf(user) === 'super-admin') return true
      if (can(user, 'manageUsers')) return { role: { not_equals: 'super-admin' } } satisfies Where
      return false
    },
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'author',
      saveToJWT: true,
      options: ROLES.map((value) => ({ value, label: ROLE_LABELS[value] })),
      hooks: { beforeChange: [guardRole] },
    },
  ],
  hooks: {
    beforeDelete: [
      async ({ id, req }) => {
        if (req.user?.id === id) throw new APIError('You cannot delete your own account.', 403)
      },
    ],
    ...audited,
  },
}

/* ---------------------------------------------------------------- Media */
export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Library' },
  access: { read: anyone, create: allow('manageMedia'), update: allow('manageMedia'), delete: allow('deleteMedia') },
  upload: {
    mimeTypes: ['image/*', 'video/mp4', 'video/webm', 'model/gltf-binary', 'model/gltf+json', 'application/octet-stream'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 480 },
      { name: 'card', width: 960 },
      { name: 'wide', width: 1600 },
      { name: 'full', width: 2400 },
      { name: 'og', width: 1200, height: 630, position: 'centre' },
    ],
    formatOptions: { format: 'webp', options: { quality: 82 } },
  },
  fields: [
    { name: 'alt', type: 'text', localized: true, required: true, admin: { description: 'Describe what the image shows. Use "" only for purely decorative images.' } },
    { name: 'caption', type: 'text', localized: true },
    { name: 'credit', type: 'text', admin: { description: 'Photographer or licence. Only use images BidecERP has rights to.' } },
    { name: 'kind', type: 'select', defaultValue: 'image', options: ['image', 'video', '3d-model', '3d-poster'] },
  ],
  hooks: audited,
}

/** Consent forms and other files that must never be public. */
export const PrivateDocuments: CollectionConfig = {
  slug: 'private-documents',
  admin: { group: 'Library', description: 'Testimonial consent and verification evidence. Not publicly accessible.' },
  access: { read: allow('verifyClaims'), create: allow('verifyClaims'), update: allow('verifyClaims'), delete: allow('manageSettings') },
  upload: { mimeTypes: ['application/pdf', 'image/*'] },
  fields: [{ name: 'description', type: 'text', required: true }],
  hooks: audited,
}

/* ------------------------------------------------------------ Taxonomy */
const taxonomy = (slugName: 'categories' | 'tags', singular: string, plural: string): CollectionConfig => ({
  slug: slugName,
  labels: { singular, plural },
  admin: { group: 'Insights', useAsTitle: 'title' },
  access: { read: anyone, create: createContent, update: allow('editContent'), delete: allow('publish') },
  fields: [{ name: 'title', type: 'text', required: true, localized: true }, slug(), { name: 'description', type: 'textarea', localized: true }],
  hooks: { afterChange: [revalidateOnChange, auditChange], afterDelete: [revalidateOnDelete, auditDelete] },
})
export const Categories = taxonomy('categories', 'Category', 'Categories')
export const Tags = taxonomy('tags', 'Tag', 'Tags')

export const Authors: CollectionConfig = {
  slug: 'authors',
  admin: { group: 'Insights', useAsTitle: 'title' },
  access: { read: anyone, create: allow('publish'), update: allow('editContent'), delete: allow('publish') },
  fields: [
    { name: 'title', label: 'Name', type: 'text', required: true },
    slug(),
    { name: 'role', type: 'text', localized: true },
    { name: 'bio', type: 'textarea', localized: true },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'links', type: 'array', fields: [{ name: 'label', type: 'text', required: true }, { name: 'url', type: 'text', required: true }] },
  ],
  hooks: { afterChange: [revalidateOnChange, auditChange], afterDelete: [revalidateOnDelete, auditDelete] },
}

/* --------------------------------------------------------- Team members */
export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Team member', plural: 'Team' },
  admin: { group: 'Company', useAsTitle: 'title', description: 'Real people only, with their permission. Must be verified before publishing.' },
  access: { read: publishedOrSignedIn, create: allow('editContent'), update: allow('editContent'), delete: allow('publish'), readVersions: ({ req: { user } }) => Boolean(user) },
  versions: { drafts: { schedulePublish: true }, maxPerDoc: 25 },
  fields: [
    ...lockToContentEditors([
      { name: 'title', label: 'Full name', type: 'text', required: true },
      { name: 'jobTitle', type: 'text', localized: true, required: true },
      { name: 'bio', type: 'textarea', localized: true },
      { name: 'photo', type: 'upload', relationTo: 'media' },
      { name: 'credentials', type: 'array', fields: [{ name: 'name', type: 'text', required: true }, { name: 'issuer', type: 'text', required: true }, { name: 'credentialUrl', type: 'text' }] },
      { name: 'linkedIn', type: 'text' },
      { name: 'order', type: 'number', defaultValue: 100 },
    ]),
    { name: 'createdBy', type: 'relationship', relationTo: 'users', admin: { readOnly: true, position: 'sidebar' } },
    verificationGroup,
  ],
  hooks: {
    beforeOperation: [publishGuard],
    beforeChange: [setCreatedBy, stampVerification, requireVerificationToPublish],
    afterChange: [revalidateOnChange, auditChange],
    afterDelete: [revalidateOnDelete, auditDelete],
  },
}

/* ------------------------------------------------------------ Enquiries */
export const ENQUIRY_STATUSES = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'spam'] as const

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: { group: 'Leads', useAsTitle: 'fullName', defaultColumns: ['fullName', 'company', 'solutionInterest', 'status', 'assignee', 'createdAt'] },
  access: {
    // Public submissions go through /api/enquiry (validated, rate limited). Direct REST create is closed.
    create: nobody,
    read: readEnquiries,
    update: readEnquiries,
    delete: allow('readAllEnquiries'),
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'status', type: 'select', defaultValue: 'new', required: true, options: [...ENQUIRY_STATUSES] },
        { name: 'assignee', type: 'relationship', relationTo: 'users', access: { update: allowField('readAllEnquiries') }, filterOptions: { role: { in: ['sales-manager', 'admin', 'super-admin'] } } },
      ],
    },
    { name: 'internalNotes', type: 'textarea' },
    {
      type: 'collapsible',
      label: 'Submission',
      fields: [
        { name: 'fullName', type: 'text', required: true, access: { update: () => false } },
        { name: 'email', type: 'email', required: true, access: { update: () => false } },
        { name: 'phone', type: 'text', access: { update: () => false } },
        { name: 'company', type: 'text', required: true, access: { update: () => false } },
        { name: 'country', type: 'text', access: { update: () => false } },
        { name: 'industry', type: 'text', access: { update: () => false } },
        { name: 'currentErp', type: 'text', access: { update: () => false } },
        { name: 'users', type: 'text', label: 'Estimated users', access: { update: () => false } },
        { name: 'timeline', type: 'text', access: { update: () => false } },
        { name: 'solutionInterest', type: 'text', access: { update: () => false } },
        { name: 'objectives', type: 'textarea', access: { update: () => false } },
        { name: 'consent', type: 'checkbox', required: true, access: { update: () => false } },
        { name: 'kind', type: 'select', defaultValue: 'consultation', options: ['consultation', 'demo', 'general'], access: { update: () => false } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Source',
      admin: { initCollapsed: true },
      fields: [
        { name: 'sourcePath', type: 'text', access: { update: () => false } },
        { name: 'locale', type: 'text', access: { update: () => false } },
        { name: 'utm', type: 'json', access: { update: () => false } },
        { name: 'ipHash', type: 'text', index: true, admin: { description: 'Salted hash for rate limiting; the IP itself is not stored.' }, access: { read: allowField('manageSettings'), update: () => false } },
        { name: 'notified', type: 'checkbox', defaultValue: false, access: { update: () => false } },
      ],
    },
  ],
  hooks: audited,
}

/* ------------------------------------------------------------ Redirects */
const normalisePath = (v: unknown) => {
  if (typeof v !== 'string') return v
  try {
    const url = new URL(v, 'https://x.invalid')
    let p = decodeURI(url.pathname)
    if (!p.endsWith('/')) p += '/'
    return p
  } catch {
    return v
  }
}

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  admin: { group: 'SEO', useAsTitle: 'from', defaultColumns: ['from', 'to', 'statusCode', 'updatedAt'] },
  access: { read: anyone, create: allow('manageRedirects'), update: allow('manageRedirects'), delete: allow('manageRedirects') },
  fields: [
    {
      name: 'from',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'Old path, e.g. /real-estate-erp/abour-management-software/' },
      hooks: { beforeValidate: [({ value }) => normalisePath(value)] },
      validate: (v: unknown) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('/admin') && !v.startsWith('/api') ? true : 'Must be a site path starting with /, outside /admin and /api.'),
    },
    { name: 'statusCode', type: 'select', required: true, defaultValue: '301', options: [{ label: '301 Permanent', value: '301' }, { label: '302 Temporary', value: '302' }, { label: '410 Gone', value: '410' }] },
    {
      name: 'to',
      type: 'text',
      admin: { condition: (_, s) => s?.statusCode !== '410', description: 'New path (/odoo/) or full URL.' },
      validate: (v: unknown, { siblingData }: { siblingData: { statusCode?: string; from?: string } }) => {
        if (siblingData?.statusCode === '410') return true
        if (typeof v !== 'string' || !/^(\/|https:\/\/)/.test(v)) return 'Enter a path starting with / or an https URL.'
        if (normalisePath(v) === siblingData?.from) return 'A redirect cannot point to itself.'
        return true
      },
    },
  ],
  hooks: {
    afterChange: [async ({ doc, req }) => { await revalidateTags(['redirects']); req.payload.logger.debug('redirects revalidated'); return doc }, auditChange],
    afterDelete: [async ({ doc }) => { await revalidateTags(['redirects']); return doc }, auditDelete],
  },
}

/* ------------------------------------------------------------ Audit log */
export const AuditLog: CollectionConfig = {
  slug: 'audit-log',
  admin: { group: 'Administration', useAsTitle: 'summary', defaultColumns: ['createdAt', 'action', 'collectionSlug', 'summary', 'user'] },
  access: { read: allow('readAudit'), create: nobody, update: nobody, delete: nobody },
  fields: [
    { name: 'action', type: 'text', required: true, index: true },
    { name: 'collectionSlug', type: 'text', required: true, index: true },
    { name: 'documentId', type: 'text', required: true },
    { name: 'summary', type: 'text' },
    { name: 'user', type: 'relationship', relationTo: 'users' },
  ],
}

export const SYSTEM_COLLECTIONS = [Users, Media, PrivateDocuments, Categories, Tags, Authors, TeamMembers, Enquiries, Redirects, AuditLog]
