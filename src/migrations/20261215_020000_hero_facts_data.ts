import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/** The homepage hero's figures, as published on bidecerp.com (approved by the owner). */
const SOURCE = 'Published by BidecERP on bidecerp.com'
const FACTS = [
  { value: '73+', label: 'Odoo implementations completed', source: SOURCE, verified: true },
  { value: '50+', label: 'Companies served', source: SOURCE, verified: true },
  { value: '98%', label: 'Client satisfaction', source: SOURCE, verified: true },
  { value: '5+', label: 'Years of Odoo implementation', source: SOURCE, verified: true },
]

async function setFacts({ payload, req }: MigrateUpArgs, facts: typeof FACTS | []) {
  const admin = (await payload.find({ collection: 'users', where: { role: { equals: 'super-admin' } }, limit: 1, overrideAccess: true, req })).docs[0]
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1, depth: 0, draft: true, overrideAccess: true, req })).docs[0]
  if (!home) return
  const layout = ((home.layout ?? []) as unknown as Array<Record<string, unknown>>).map((b) => (b.blockType === 'kit-hero' ? { ...b, facts } : b))
  await payload.update({ collection: 'pages', id: home.id, data: { layout, _status: 'published' } as never, overrideAccess: true, user: admin, req, context: { disableRevalidate: true } })
}

export async function up(args: MigrateUpArgs): Promise<void> {
  await setFacts(args, FACTS)
}

export async function down(args: MigrateDownArgs): Promise<void> {
  await setFacts(args as unknown as MigrateUpArgs, [])
}
