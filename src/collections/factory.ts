import type { CollectionConfig, Field } from 'payload'

import { createContent, deleteContent, publishedOrSignedIn, updateContent } from '@/access'
import { ALL_BLOCKS } from '@/blocks'
import { lockToContentEditors, placeholderNotes, seoGroup, slug, verificationGroup, workflowFields } from '@/fields'
import {
  auditChange,
  auditDelete,
  publishGuard,
  requireVerificationToPublish,
  revalidateOnChange,
  revalidateOnDelete,
  setCreatedBy,
  stampVerification,
} from '@/hooks'
import { pathFor, serverURL, type RoutableCollection } from '@/lib/paths'

type Options = {
  slug: RoutableCollection
  singular: string
  plural: string
  group: string
  description?: string
  /** Fields for the "Content" tab. `title` is added automatically. */
  content: Field[]
  /** Relationship fields for the "Relationships" tab. */
  relations?: Field[]
  /** Adds the block page builder tab. */
  pageBuilder?: boolean
  /** Claims about customers, people, products or partners must be verified before publishing. */
  requiresVerification?: boolean
  titleLabel?: string
  defaultColumns?: string[]
}

/**
 * Every public content type shares: drafts, autosave, scheduled publish,
 * version history with restore, localisation, SEO fields, review workflow,
 * server-side role checks, audit logging and cache revalidation.
 */
export const contentCollection = (o: Options): CollectionConfig => {
  const tabs = [
    { label: 'Content', fields: lockToContentEditors(o.content) },
    ...(o.pageBuilder ? [{ label: 'Page builder', fields: lockToContentEditors([{ name: 'layout', type: 'blocks', blocks: ALL_BLOCKS, localized: true } as Field]) }] : []),
    ...(o.relations?.length ? [{ label: 'Relationships', fields: lockToContentEditors(o.relations) }] : []),
    { label: 'SEO', fields: [seoGroup] },
  ]

  return {
    slug: o.slug,
    labels: { singular: o.singular, plural: o.plural },
    admin: {
      group: o.group,
      description: o.description,
      useAsTitle: 'title',
      defaultColumns: o.defaultColumns ?? ['title', 'slug', '_status', 'reviewStatus', 'updatedAt'],
      livePreview: {
        url: ({ data, locale }) => `${serverURL()}/next/preview?path=${encodeURIComponent(pathFor(o.slug, String(data?.slug ?? ''), locale?.code))}`,
      },
      preview: (doc, { locale }) => `${serverURL()}/next/preview?path=${encodeURIComponent(pathFor(o.slug, String(doc?.slug ?? ''), locale))}`,
    },
    access: {
      read: publishedOrSignedIn,
      create: createContent,
      update: updateContent,
      delete: deleteContent,
      readVersions: ({ req: { user } }) => Boolean(user),
    },
    versions: {
      drafts: { autosave: { interval: 800 }, schedulePublish: true, validate: false },
      maxPerDoc: 50,
    },
    fields: [
      ...lockToContentEditors([{ name: 'title', label: o.titleLabel ?? 'Title', type: 'text', required: true, localized: true }]),
      slug(),
      { type: 'tabs', tabs },
      ...workflowFields,
      ...(o.requiresVerification ? [verificationGroup] : []),
      placeholderNotes,
    ],
    hooks: {
      beforeOperation: [publishGuard],
      beforeChange: [setCreatedBy, ...(o.requiresVerification ? [stampVerification, requireVerificationToPublish] : [])],
      afterChange: [revalidateOnChange, auditChange],
      afterDelete: [revalidateOnDelete, auditDelete],
    },
  }
}
