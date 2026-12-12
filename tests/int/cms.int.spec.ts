import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import type { User } from '@/payload-types'
import { submitEnquiry, RATE_LIMIT } from '@/lib/enquiry/submit'

/**
 * Integration tests against a real PostgreSQL database built from the
 * committed migrations. Every permission is exercised through the local API
 * with overrideAccess: false, i.e. exactly as a signed-in user's request.
 */
let payload: Payload
const users = {} as Record<'superAdmin' | 'admin' | 'publisher' | 'editor' | 'seo' | 'sales' | 'sales2' | 'author' | 'author2', User>
const ctx = { disableRevalidate: true }
const richText = (text: string) => ({
  root: { type: 'root', version: 1, direction: null, format: '', indent: 0, children: [
    { type: 'paragraph', version: 1, direction: null, format: '', indent: 0, textFormat: 0, textStyle: '', children: [{ type: 'text', version: 1, text, format: 0, style: '', mode: 'normal', detail: 0 }] },
  ] },
}) as never

const as = (user: User | null) => ({ user, overrideAccess: false as const, context: { ...ctx } })

beforeAll(async () => {
  const { default: config } = await import('@payload-config')
  payload = await getPayload({ config })
  await payload.db.dropDatabase({ adapter: payload.db as never })
  const { migrations } = await import('../../src/migrations')
  await payload.db.migrate({ migrations: migrations as never })

  const make = async (key: keyof typeof users, role: User['role']) => {
    users[key] = await payload.create({
      collection: 'users',
      data: { email: `${key}@test.local`, password: 'Passw0rd!Passw0rd', name: key, role },
      overrideAccess: true,
    })
  }
  await make('superAdmin', 'super-admin')
  await make('admin', 'admin')
  await make('publisher', 'publisher')
  await make('editor', 'editor')
  await make('seo', 'seo-manager')
  await make('sales', 'sales-manager')
  await make('sales2', 'sales-manager')
  await make('author', 'author')
  await make('author2', 'author')
})

afterAll(async () => {
  await payload?.db?.destroy?.()
})

const newService = (user: User, title = 'ERP implementation') =>
  payload.create({ collection: 'services', data: { title, summary: 'Summary', problems: [{ title: 'Silos' }] }, draft: true, ...as(user) })

describe('publishing workflow', () => {
  it('lets editors save drafts but not publish', async () => {
    const doc = await newService(users.editor)
    expect(doc._status).toBe('draft')
    await expect(payload.update({ collection: 'services', id: doc.id, data: { _status: 'published' }, ...as(users.editor) })).rejects.toThrow(/Only Publishers/)
  })

  it('lets publishers publish, and visitors then see only published content', async () => {
    const live = await newService(users.editor, 'Live service')
    const hidden = await newService(users.editor, 'Hidden draft')
    await payload.update({ collection: 'services', id: live.id, data: { _status: 'published' }, ...as(users.publisher) })
    const visible = await payload.find({ collection: 'services', ...as(null) })
    const titles = visible.docs.map((d) => d.title)
    expect(titles).toContain('Live service')
    expect(titles).not.toContain('Hidden draft')
    expect(hidden.id).toBeDefined()
  })

  it('stops editors from unpublishing a live document', async () => {
    const doc = await newService(users.editor, 'To keep live')
    await payload.update({ collection: 'services', id: doc.id, data: { _status: 'published' }, ...as(users.publisher) })
    await expect(payload.update({ collection: 'services', id: doc.id, data: { _status: 'draft' }, ...as(users.editor) })).rejects.toThrow(/unpublish/)
    // A draft edit on a live page is fine and leaves the live version untouched.
    await payload.update({ collection: 'services', id: doc.id, data: { title: 'Edited in draft' }, draft: true, ...as(users.editor) })
    const live = await payload.findByID({ collection: 'services', id: doc.id, ...as(null) })
    expect(live.title).toBe('To keep live')
  })

  it('only lets publishers approve a review', async () => {
    const doc = await newService(users.editor, 'Review me')
    await payload.update({ collection: 'services', id: doc.id, data: { reviewStatus: 'in-review' }, draft: true, ...as(users.editor) })
    await expect(payload.update({ collection: 'services', id: doc.id, data: { reviewStatus: 'approved' }, draft: true, ...as(users.editor) })).rejects.toThrow(/approve/)
    const ok = await payload.update({ collection: 'services', id: doc.id, data: { reviewStatus: 'approved' }, draft: true, ...as(users.publisher) })
    expect(ok.reviewStatus).toBe('approved')
  })

  it('keeps revision history that can be restored', async () => {
    const doc = await newService(users.editor, 'Version one')
    await payload.update({ collection: 'services', id: doc.id, data: { title: 'Version two' }, draft: true, ...as(users.editor) })
    const versions = await payload.findVersions({ collection: 'services', where: { parent: { equals: doc.id } }, sort: 'createdAt', ...as(users.editor) })
    expect(versions.totalDocs).toBeGreaterThanOrEqual(2)
    const first = versions.docs[0]
    const restored = await payload.restoreVersion({ collection: 'services', id: first.id, draft: true, ...as(users.publisher) })
    expect(restored.title).toBe('Version one')
  })

  it('only allows publishers to queue scheduled publishing', async () => {
    const queueAccess = payload.config.jobs.access?.queue
    expect(queueAccess).toBeTypeOf('function')
    expect(await queueAccess!({ req: { user: users.editor } } as never)).toBe(false)
    expect(await queueAccess!({ req: { user: users.publisher } } as never)).toBe(true)
  })

  it('writes an audit entry when content is published', async () => {
    const doc = await newService(users.editor, 'Audited')
    await payload.update({ collection: 'services', id: doc.id, data: { _status: 'published' }, ...as(users.publisher) })
    const log = await payload.find({ collection: 'audit-log', where: { and: [{ documentId: { equals: String(doc.id) } }, { action: { equals: 'publish' } }] }, ...as(users.admin) })
    expect(log.totalDocs).toBe(1)
    await expect(payload.find({ collection: 'audit-log', ...as(users.editor) })).rejects.toThrow()
  })
})

describe('role boundaries', () => {
  it('limits authors to their own documents', async () => {
    const mine = await payload.create({ collection: 'articles', data: { title: 'Mine' }, draft: true, ...as(users.author) })
    await expect(payload.update({ collection: 'articles', id: mine.id, data: { title: 'Theirs now' }, draft: true, ...as(users.author2) })).rejects.toThrow()
    const ok = await payload.update({ collection: 'articles', id: mine.id, data: { title: 'Still mine' }, draft: true, ...as(users.author) })
    expect(ok.title).toBe('Still mine')
  })

  it('lets SEO managers change SEO fields but not body content', async () => {
    const doc = await newService(users.editor, 'Original title')
    const updated = await payload.update({
      collection: 'services',
      id: doc.id,
      data: { title: 'Hijacked', seo: { title: 'Better meta title' } },
      draft: true,
      ...as(users.seo),
    })
    expect(updated.title).toBe('Original title')
    expect(updated.seo?.title).toBe('Better meta title')
  })

  it('blocks role escalation', async () => {
    await expect(payload.update({ collection: 'users', id: users.editor.id, data: { role: 'admin' }, ...as(users.editor) })).rejects.toThrow()
    await expect(payload.update({ collection: 'users', id: users.editor.id, data: { role: 'super-admin' }, ...as(users.admin) })).rejects.toThrow(/not allowed/)
    await expect(payload.update({ collection: 'users', id: users.admin.id, data: { role: 'editor' }, ...as(users.admin) })).rejects.toThrow(/own role/)
    const ok = await payload.update({ collection: 'users', id: users.editor.id, data: { role: 'publisher' }, ...as(users.admin) })
    expect(ok.role).toBe('publisher')
    await payload.update({ collection: 'users', id: users.editor.id, data: { role: 'editor' }, overrideAccess: true })
  })

  it('stops admins editing or deleting Super Admin accounts', async () => {
    await expect(payload.update({ collection: 'users', id: users.superAdmin.id, data: { email: 'takeover@evil.example' }, ...as(users.admin) })).rejects.toThrow()
    await expect(payload.delete({ collection: 'users', id: users.superAdmin.id, ...as(users.admin) })).rejects.toThrow()
  })

  it('hides other users from non-admins', async () => {
    const seen = await payload.find({ collection: 'users', ...as(users.editor) })
    expect(seen.docs.map((d) => d.id)).toEqual([users.editor.id])
  })
})

describe('verified claims', () => {
  let n = 0
  const caseStudy = (user: User) =>
    payload.create({
      collection: 'case-studies',
      draft: true,
      ...as(user),
      data: { title: `Developer ERP rollout ${++n}`, summary: 'Rollout', challenge: richText('Disconnected finance and sales'), outcome: richText('One shared ledger'), client: { displayName: 'Real estate developer, KSA' } },
    })

  it('refuses to publish an unverified case study, even for a publisher', async () => {
    const doc = await caseStudy(users.editor)
    await expect(payload.update({ collection: 'case-studies', id: doc.id, data: { _status: 'published' }, ...as(users.publisher) })).rejects.toThrow(/verified/)
  })

  it('ignores verification set by an editor, accepts it from a publisher', async () => {
    const doc = await caseStudy(users.editor)
    const byEditor = await payload.update({ collection: 'case-studies', id: doc.id, data: { verification: { status: 'verified' } }, draft: true, ...as(users.editor) })
    expect(byEditor.verification?.status).toBe('unverified')
    const published = await payload.update({
      collection: 'case-studies',
      id: doc.id,
      data: { _status: 'published', verification: { status: 'verified', evidence: 'Signed approval email, 2026-12-01' } },
      ...as(users.publisher),
    })
    expect(published._status).toBe('published')
    expect(published.verification?.verifiedBy).toBeTruthy()
  })

  it('does not let editors claim partner status', async () => {
    const doc = await payload.create({ collection: 'platforms', draft: true, ...as(users.editor), data: { title: 'Test platform', vendor: 'Vendor', summary: 's', partnership: { status: 'verified', evidenceUrl: 'https://vendor.example/partners' } } })
    expect(doc.partnership?.status ?? 'none').toBe('none')
  })
})

describe('enquiries', () => {
  const valid = { fullName: 'Sara Ali', email: 'sara@example.com', company: 'Acme', consent: true, kind: 'consultation' }
  const deps = (ip: string) => ({ payload, ip, salt: 'test-salt-1234567890' })

  it('stores a valid enquiry without the raw IP', async () => {
    const r = await submitEnquiry(valid, deps('10.0.0.1'))
    expect(r).toEqual({ ok: true, status: 200 })
    const stored = await payload.find({ collection: 'enquiries', where: { email: { equals: 'sara@example.com' } }, overrideAccess: true })
    expect(stored.totalDocs).toBe(1)
    expect(JSON.stringify(stored.docs[0])).not.toContain('10.0.0.1')
  })

  it('returns field errors for invalid input', async () => {
    const r = await submitEnquiry({ ...valid, email: 'bad', consent: false }, deps('10.0.0.2'))
    expect(r.ok).toBe(false)
    if (!r.ok && r.status === 400) expect(Object.keys(r.errors).sort()).toEqual(['consent', 'email'])
  })

  it('silently drops honeypot submissions', async () => {
    const before = await payload.count({ collection: 'enquiries', overrideAccess: true })
    expect((await submitEnquiry({ ...valid, website: 'http://spam' }, deps('10.0.0.3'))).ok).toBe(true)
    expect((await payload.count({ collection: 'enquiries', overrideAccess: true })).totalDocs).toBe(before.totalDocs)
  })

  it('rate-limits repeated submissions from one address', async () => {
    for (let i = 0; i < RATE_LIMIT.max; i++) expect((await submitEnquiry(valid, deps('10.0.0.9'))).ok).toBe(true)
    expect((await submitEnquiry(valid, deps('10.0.0.9'))).status).toBe(429)
  })

  it('rejects direct API creation and limits sales managers to assigned leads', async () => {
    await expect(payload.create({ collection: 'enquiries', data: { ...valid } as never, ...as(null) })).rejects.toThrow()
    const all = await payload.find({ collection: 'enquiries', overrideAccess: true, limit: 2 })
    await payload.update({ collection: 'enquiries', id: all.docs[0].id, data: { assignee: users.sales.id }, overrideAccess: true })
    const forSales = await payload.find({ collection: 'enquiries', ...as(users.sales) })
    const forSales2 = await payload.find({ collection: 'enquiries', ...as(users.sales2) })
    expect(forSales.totalDocs).toBe(1)
    expect(forSales2.totalDocs).toBe(0)
    await expect(payload.find({ collection: 'enquiries', ...as(users.editor) })).rejects.toThrow()
  })

  it('keeps the original submission read-only', async () => {
    const [doc] = (await payload.find({ collection: 'enquiries', where: { assignee: { equals: users.sales.id } }, overrideAccess: true })).docs
    const updated = await payload.update({ collection: 'enquiries', id: doc.id, data: { status: 'contacted', email: 'changed@example.com' }, ...as(users.sales) })
    expect(updated.status).toBe('contacted')
    expect(updated.email).toBe('sara@example.com')
  })
})

describe('content seed', () => {
  it('creates the full route map as drafts with preserved slugs', async () => {
    const { seed } = await import('../../scripts/seed')
    await seed(payload, () => {})
    const modules = await payload.find({ collection: 'real-estate-modules', draft: true, limit: 50, overrideAccess: true })
    expect(modules.totalDocs).toBe(12)
    expect(modules.docs.map((m) => m.slug)).toContain('labor-management-software')
    expect((await payload.find({ collection: 'real-estate-modules', ...as(null) })).totalDocs).toBe(0)
    const redirect = await payload.find({ collection: 'redirects', where: { from: { equals: '/real-estate-erp/abour-management-software/' } }, ...as(null) })
    expect(redirect.docs[0]?.to).toBe('/real-estate-erp/labor-management-software/')
  })

  it('writes all page content as drafts that pass schema validation', async () => {
    const { writeContent } = await import('../../scripts/content')
    const { writePages } = await import('../../scripts/content-pages')
    await writeContent(payload, () => {})
    await writePages(payload, () => {})
    const service = await payload.find({ collection: 'services', where: { slug: { equals: 'erp-implementation-services' } }, draft: true, overrideAccess: true })
    expect(service.docs[0].deliverables?.length).toBeGreaterThan(3)
    const mod = await payload.find({ collection: 'real-estate-modules', where: { slug: { equals: 'construction-management-software' } }, draft: true, overrideAccess: true })
    expect(mod.docs[0].features?.map((f) => f.title)).toContain('Material receiving')
    // Nothing written by the scripts became public (earlier tests publish their own services).
    for (const c of ['pages', 'platforms', 'real-estate-modules', 'industries', 'odoo-services'] as const) {
      expect((await payload.find({ collection: c, ...as(null) })).totalDocs).toBe(0)
    }
    expect((await payload.find({ collection: 'services', where: { slug: { like: '-services' } }, ...as(null) })).totalDocs).toBe(0)
    expect((await payload.find({ collection: 'case-studies', where: { slug: { equals: 'logistics-provider-ksa-odoo' } }, ...as(null) })).totalDocs).toBe(0)
  })

  it('lets a publisher publish a service with complete content', async () => {
    const [doc] = (await payload.find({ collection: 'services', where: { slug: { equals: 'erp-implementation-services' } }, draft: true, overrideAccess: true })).docs
    const published = await payload.update({ collection: 'services', id: doc.id, data: { _status: 'published' }, ...as(users.publisher) })
    expect(published._status).toBe('published')
    expect((await payload.find({ collection: 'services', where: { slug: { equals: 'erp-implementation-services' } }, ...as(null) })).totalDocs).toBe(1)
  })
})
