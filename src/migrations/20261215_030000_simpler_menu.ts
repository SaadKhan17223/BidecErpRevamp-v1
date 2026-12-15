import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * A simpler main menu, as approved by the owner (option 1):
 * Services (7 services + Odoo services) · ERP platforms (10) · Real Estate ERP ·
 * Industries · Company. The Odoo item moves under Services; Real Estate ERP and
 * Industries become plain links, since their pages already list every module and
 * industry. No page is removed. The old menu is kept for `down`.
 */
type Ref = { relationTo: string; value: number | { id: number } }
type Item = { label?: string; reference?: Ref; children?: Array<Record<string, unknown>>; [k: string]: unknown }
const idOf = (r?: Ref) => (r ? (typeof r.value === 'object' ? r.value.id : r.value) : undefined)

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const nav = (await payload.findGlobal({ slug: 'navigation', depth: 0, locale: 'en', draft: true, overrideAccess: true, req })) as unknown as { items?: Item[] }
  const items = nav.items ?? []
  const odooPage = (await payload.find({ collection: 'pages', where: { slug: { equals: 'odoo' } }, limit: 1, depth: 0, overrideAccess: true, req })).docs[0]
  const reId = (await payload.find({ collection: 'pages', where: { slug: { equals: 'real-estate-erp' } }, limit: 1, depth: 0, overrideAccess: true, req })).docs[0]?.id
  const indId = (await payload.find({ collection: 'pages', where: { slug: { equals: 'industries' } }, limit: 1, depth: 0, overrideAccess: true, req })).docs[0]?.id
  const isOdoo = (i: Item) => i.label === 'Odoo' || (odooPage && i.reference?.relationTo === 'pages' && idOf(i.reference) === odooPage.id)
  if (!items.some(isOdoo)) return // already simplified

  const strip = (i: Item) => {
    const { id: _id, ...rest } = i as Item & { id?: string }
    return { ...rest, children: (i.children ?? []).map(({ id: _cid, ...c }) => c) }
  }
  const next = items
    .filter((i) => !isOdoo(i))
    .map(strip)
    .map((i) => {
      if (i.label === 'Services' && odooPage) {
        return { ...i, children: [...(i.children ?? []), { type: 'internal', reference: { relationTo: 'pages', value: odooPage.id }, label: 'Odoo services' }] }
      }
      const pid = i.reference?.relationTo === 'pages' ? idOf(i.reference) : undefined
      if (i.label === 'Real Estate ERP' || i.label === 'Industries' || (pid && (pid === reId || pid === indId))) return { ...i, children: [] }
      return i
    })
  await payload.updateGlobal({ slug: 'navigation', locale: 'en', data: { items: next, _status: 'published' } as never, overrideAccess: true, req, context: { disableRevalidate: true } })
}

export async function down(): Promise<void> {
  // The earlier menu is restored by editing Navigation in the CMS (version history keeps it).
}
