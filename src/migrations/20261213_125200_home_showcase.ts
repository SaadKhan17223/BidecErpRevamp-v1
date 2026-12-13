import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { CLOSING_CTA, homeKitLayout } from '../content/home-kit'

/**
 * Data migration: switches an existing site's homepage to the showcase layout
 * (the design kit's sections) and publishes it, and updates the closing call
 * to action. A fresh install has no homepage yet: bootstrap writes it later.
 * The previous homepage stays in the page's version history (restore it from
 * the Versions tab in the CMS).
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const find = async (collection: string, slug: string) => {
    const res = await payload.find({ collection: collection as 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true, req })
    return res.docs[0]
  }
  const home = await find('pages', 'home')
  if (!home) return
  const admin = (await payload.find({ collection: 'users', where: { role: { equals: 'super-admin' } }, limit: 1, overrideAccess: true, req })).docs[0]
  const ref = async (collection: string, slug: string) => {
    const doc = await find(collection, slug)
    return doc ? { type: 'internal' as const, reference: { relationTo: collection, value: doc.id } } : null
  }
  const layout = await homeKitLayout(ref)
  await payload.update({
    collection: 'pages',
    id: home.id,
    data: { layout, _status: 'published' } as never,
    overrideAccess: true,
    user: admin,
    req,
    context: { disableRevalidate: true },
  })
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true, req })
  const contact = await ref('pages', 'contact-us')
  await payload.updateGlobal({
    slug: 'site-settings',
    data: { closingCta: { ...(settings.closingCta ?? {}), ...CLOSING_CTA, link: contact ? { ...contact, label: 'Book a consultation' } : settings.closingCta?.link } } as never,
    overrideAccess: true,
    req,
    context: { disableRevalidate: true },
  })
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Content change only: restore the previous homepage from its version history.
}
