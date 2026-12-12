/**
 * First-run setup for a new deployment. Runs during the build, after
 * migrations, and does nothing on a database that already has content.
 *
 * 1. Creates the first Super Admin from BOOTSTRAP_ADMIN_EMAIL and
 *    BOOTSTRAP_ADMIN_PASSWORD when the database has no users, so the public
 *    "create first user" screen is never left open on a live URL.
 * 2. When the database has no pages: writes the site structure and drafted
 *    content (pnpm seed, content, content:pages) and publishes the pages that
 *    need no verification or legal review (see PUBLISH below).
 *
 * Items that carry business claims (ERP platforms, Real Estate ERP modules,
 * case studies) and the legal pages stay drafts: a Publisher must verify them
 * in the CMS first. Remove the BOOTSTRAP_* variables once the site is set up.
 *
 * Usage: pnpm bootstrap  (no-op unless BOOTSTRAP=true)
 */
import { getPayload, type Payload } from 'payload'

import config from '../src/payload.config'
import { writeContent } from './content'
import { writePages } from './content-pages'
import { seed } from './seed'

type Publishable = 'pages' | 'services' | 'odoo-services' | 'industries'

/** Collections published in full, plus the individual pages that are ready. */
export const PUBLISH: { all: Publishable[]; pages: string[] } = {
  all: ['services', 'odoo-services', 'industries'],
  pages: ['home', 'services', 'odoo', 'industries', 'real-estate-erp', 'about-us', 'contact-us', 'thank-you'],
}

async function ensureAdmin(payload: Payload) {
  const { totalDocs } = await payload.count({ collection: 'users', overrideAccess: true })
  if (totalDocs > 0) return (await payload.find({ collection: 'users', where: { role: { equals: 'super-admin' } }, limit: 1, overrideAccess: true })).docs[0]
  const email = process.env.BOOTSTRAP_ADMIN_EMAIL
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD
  if (!email || !password) {
    console.warn('[bootstrap] No users and no BOOTSTRAP_ADMIN_EMAIL/PASSWORD: create the first admin at /admin immediately.')
    return undefined
  }
  const user = await payload.create({
    collection: 'users',
    overrideAccess: true,
    context: {},
    data: { email, password, name: 'Site owner', role: 'super-admin' } as never,
  })
  console.log(`[bootstrap] Created Super Admin ${email}`)
  return user
}

export async function publishReady(payload: Payload, user?: unknown) {
  let n = 0
  const publish = async (collection: Publishable, id: number | string) => {
    await payload.update({ collection, id, data: { _status: 'published' } as never, overrideAccess: true, user: user as never, context: {} })
    n++
  }
  for (const collection of PUBLISH.all) {
    const { docs } = await payload.find({ collection, draft: true, limit: 200, depth: 0, overrideAccess: true, context: {} })
    for (const doc of docs) await publish(collection, doc.id)
  }
  const { docs: pages } = await payload.find({ collection: 'pages', where: { slug: { in: PUBLISH.pages } }, draft: true, limit: 50, depth: 0, overrideAccess: true, context: {} })
  for (const doc of pages) await publish('pages', doc.id)
  return n
}

async function main() {
  if (process.env.BOOTSTRAP !== 'true') {
    console.log('[bootstrap] Skipped (BOOTSTRAP is not "true").')
    return
  }
  const payload = await getPayload({ config })
  const user = await ensureAdmin(payload)
  const { totalDocs } = await payload.count({ collection: 'pages', overrideAccess: true })
  if (totalDocs > 0) {
    console.log('[bootstrap] Content already exists; nothing to write.')
    return
  }
  const log = (m: string) => console.log(`[bootstrap] ${m}`)
  await seed(payload, log)
  await writeContent(payload, log)
  await writePages(payload, log)
  if (process.env.BOOTSTRAP_PUBLISH !== 'false') {
    log(`Published ${await publishReady(payload, user)} ready pages. Platforms, modules, case studies and legal pages remain drafts.`)
  }
}

if (process.argv[1]?.endsWith('bootstrap.ts')) {
  await main()
  process.exit(0)
}
