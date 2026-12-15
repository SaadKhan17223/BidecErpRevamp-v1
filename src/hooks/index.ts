import {
  APIError,
  type CollectionAfterChangeHook,
  type CollectionAfterDeleteHook,
  type CollectionBeforeChangeHook,
  type GlobalAfterChangeHook,
} from 'payload'

export { publishGuard } from './publishGuard'

type Verifiable = { _status?: string; verification?: { status?: string | null } | null }

/**
 * Collections that make claims about customers, people or partnerships cannot be
 * published until a Publisher marks them verified (SRS §14, non-negotiable rule
 * "do not invent company information").
 */
export const requireVerificationToPublish: CollectionBeforeChangeHook = ({ data, originalDoc }) => {
  const next = data as Verifiable
  const prev = originalDoc as Verifiable | undefined
  if (next?._status !== 'published') return data
  const status = next.verification?.status ?? prev?.verification?.status
  if (status !== 'verified') {
    throw new APIError(
      'This item contains business claims that must be verified before publishing. A Publisher must set Verification to "Verified" and record the evidence.',
      400,
    )
  }
  return data
}

/** Records who created a document so Authors can be limited to their own drafts. */
export const setCreatedBy: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create' && req.user) {
    return { ...data, createdBy: req.user.id }
  }
  return data
}

/** Stamps verifier and time when verification status changes. */
export const stampVerification: CollectionBeforeChangeHook = ({ data, originalDoc, req }) => {
  const next = (data as Verifiable).verification
  const prev = (originalDoc as Verifiable | undefined)?.verification
  if (next && next.status !== prev?.status && req.user) {
    return {
      ...data,
      verification: { ...next, verifiedBy: next.status === 'verified' ? req.user.id : null, verifiedAt: next.status === 'verified' ? new Date().toISOString() : null },
    }
  }
  return data
}

const AUDITED_SKIP = new Set(['audit-log', 'payload-jobs', 'payload-locked-documents', 'payload-preferences', 'payload-migrations'])

/** Immutable audit trail of content and settings changes (SRS §28). */
export const auditChange: CollectionAfterChangeHook = async ({ collection, doc, operation, req, previousDoc }) => {
  if (AUDITED_SKIP.has(collection.slug) || req.context?.skipAudit) return doc
  const status = (doc as Verifiable)._status
  const prevStatus = (previousDoc as Verifiable | undefined)?._status
  let action: string = operation
  if (status === 'published' && prevStatus !== 'published') action = 'publish'
  else if (status === 'draft' && prevStatus === 'published') action = 'unpublish'
  await req.payload.create({
    collection: 'audit-log',
    data: {
      action,
      collectionSlug: collection.slug,
      documentId: String(doc.id),
      user: req.user?.id ?? null,
      summary: typeof doc.title === 'string' ? doc.title : typeof doc.name === 'string' ? doc.name : undefined,
    },
    overrideAccess: true,
    req,
  })
  return doc
}

export const auditDelete: CollectionAfterDeleteHook = async ({ collection, doc, req }) => {
  if (AUDITED_SKIP.has(collection.slug) || req.context?.skipAudit) return doc
  await req.payload.create({
    collection: 'audit-log',
    data: { action: 'delete', collectionSlug: collection.slug, documentId: String(doc.id), user: req.user?.id ?? null },
    overrideAccess: true,
    req,
  })
  return doc
}

/**
 * Cache invalidation. Pages are cached by tag; publishing, unpublishing or
 * deleting a document invalidates its collection tag, its own tag and the
 * sitemap. Outside the Next.js runtime (seed scripts, tests) revalidateTag is
 * unavailable, so failures are logged and ignored.
 */
export const revalidateTags = async (tags: string[], log?: (msg: string) => void) => {
  try {
    const { revalidateTag } = await import('next/cache')
    // expire: 0 — the next visit renders fresh, so an editor sees a publish at once (no stale first view)
    for (const tag of tags) revalidateTag(tag, { expire: 0 })
  } catch {
    log?.(`Skipped revalidation outside Next.js runtime: ${tags.join(', ')}`)
  }
}

const tagsFor = (slug: string, doc: { id?: unknown; slug?: unknown }) =>
  [slug, `${slug}:${String(doc.slug ?? doc.id)}`, 'sitemap']

export const revalidateOnChange: CollectionAfterChangeHook = async ({ collection, doc, previousDoc, req }) => {
  if (req.context?.disableRevalidate) return doc
  const wasOrIsPublished = (doc as Verifiable)._status === 'published' || (previousDoc as Verifiable | undefined)?._status === 'published' || !('_status' in doc)
  if (wasOrIsPublished) {
    const tags = tagsFor(collection.slug, doc)
    if (previousDoc?.slug && previousDoc.slug !== doc.slug) tags.push(`${collection.slug}:${String(previousDoc.slug)}`)
    await revalidateTags(tags, (m) => req.payload.logger.debug(m))
  }
  return doc
}

export const revalidateOnDelete: CollectionAfterDeleteHook = async ({ collection, doc, req }) => {
  if (!req.context?.disableRevalidate) await revalidateTags(tagsFor(collection.slug, doc), (m) => req.payload.logger.debug(m))
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ global, doc, req }) => {
  if (!req.context?.disableRevalidate) await revalidateTags([`global:${global.slug}`], (m) => req.payload.logger.debug(m))
  return doc
}
