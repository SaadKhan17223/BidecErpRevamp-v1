import path from 'path'

import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Data fix: on production the second portrait upload reused the first file
 * (both uploads shared one request), so Haris Sultan showed Nawaz Ali's photo.
 * Uploads Haris Sultan's portrait again on its own request, points his team
 * card and author profile at it and removes the wrong copy. Team cards with no
 * photo are taken off the live site (kept as drafts, nothing is deleted).
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const haris = (await payload.find({ collection: 'team-members', where: { title: { equals: 'Haris Sultan' } }, limit: 1, depth: 0, draft: true, overrideAccess: true, req })).docs[0]
  if (!haris) return
  const admin = (await payload.find({ collection: 'users', where: { role: { equals: 'super-admin' } }, limit: 1, overrideAccess: true, req })).docs[0]

  // a fresh request, so no file from an earlier upload can leak into this one
  const photo = await payload.create({
    collection: 'media',
    data: { alt: 'Haris Sultan, COO and Director of BidecERP', kind: 'image', credit: 'Supplied by BidecERP' } as never,
    filePath: path.resolve(process.cwd(), 'src/migrations/assets/haris-sultan-portrait.png'),
    overrideAccess: true,
  })
  const old = typeof haris.photo === 'object' && haris.photo ? (haris.photo as { id: number }).id : (haris.photo as number | null)
  await payload.update({ collection: 'team-members', id: haris.id, data: { photo: photo.id } as never, overrideAccess: true, user: admin, req, context: { disableRevalidate: true } })
  const author = (await payload.find({ collection: 'authors', where: { slug: { equals: 'haris-sultan' } }, limit: 1, depth: 0, overrideAccess: true, req })).docs[0]
  if (author) await payload.update({ collection: 'authors', id: author.id, data: { photo: photo.id } as never, overrideAccess: true, req, context: { disableRevalidate: true } })
  if (old && old !== photo.id) {
    const stillUsed = await payload.count({ collection: 'team-members', where: { photo: { equals: old } }, overrideAccess: true, req })
    if (!stillUsed.totalDocs) await payload.delete({ collection: 'media', id: old, overrideAccess: true, req }).catch(() => undefined)
  }

  // cards without a photo stay out of the live About page
  const { docs } = await payload.find({ collection: 'team-members', where: { photo: { exists: false } }, limit: 50, depth: 0, draft: true, overrideAccess: true, req })
  for (const m of docs) {
    if ((m as { _status?: string })._status === 'published') {
      await payload.update({ collection: 'team-members', id: m.id, data: { _status: 'draft' } as never, overrideAccess: true, user: admin, req, context: { disableRevalidate: true } })
    }
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Content change only.
}
