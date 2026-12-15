import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import fs from 'node:fs'
import path from 'node:path'

import { walkForCopy } from '../lib/i18n-walk'

/**
 * Fills the Arabic side of every CMS record. Each record's English is copied,
 * every per-language text is swapped for its Arabic (assets/ar-content.json,
 * written for BidecERP and approved for use) and saved with locale "ar".
 * English is not touched. A text with no Arabic yet stays English and is
 * listed in the log, so an editor can translate it in the CMS.
 */
const SKIP = new Set(['users', 'enquiries', 'redirects', 'audit-log', 'audit-logs', 'private-documents', 'payload-preferences', 'payload-migrations', 'payload-locked-documents', 'payload-jobs', 'payload-kv', 'payload-folders'])

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const read = (f: string) => JSON.parse(fs.readFileSync(path.resolve(process.cwd(), f), 'utf8')) as Record<string, string>
  // the CMS texts, then the design's own words (the mock-ups' figures and chips are typed in the CMS too)
  const AR = { ...read('src/i18n/builtin-ar.json'), ...read('src/migrations/assets/ar-content.json') }
  const admin = (await payload.find({ collection: 'users', where: { role: { equals: 'super-admin' } }, limit: 1, overrideAccess: true, req })).docs[0]
  const missing = new Set<string>()
  const visit = (s: string) => {
    if (!/[A-Za-z]{2}/.test(s)) return undefined
    const a = AR[s]
    if (a === undefined && !/^[A-Z0-9 ._#/-]+$/.test(s)) missing.add(s)
    return a
  }
  const ctx = { disableRevalidate: true, skipAudit: true }

  for (const c of payload.config.collections) {
    if (SKIP.has(c.slug)) continue
    const docs = (await payload.find({ collection: c.slug as never, limit: 1000, depth: 0, locale: 'en', draft: true, overrideAccess: true, pagination: false, req })).docs as Array<Record<string, unknown>>
    for (const d of docs) {
      const { id, createdAt: _c, updatedAt: _u, ...rest } = d
      const data = walkForCopy(c.fields, rest, visit) as Record<string, unknown>
      const drafts = Boolean(c.versions && typeof c.versions === 'object' && c.versions.drafts)
      if (drafts) data._status = 'published'
      try {
        await payload.update({ collection: c.slug as never, id: id as number, locale: 'ar', data: data as never, overrideAccess: true, user: admin, req, context: ctx })
      } catch (e) {
        payload.logger.warn(`arabic: ${c.slug} #${String(id)} not updated: ${(e as Error).message}`)
      }
    }
  }
  // the globals that exist at this point in the migration history (later ones have no table yet)
  for (const g of payload.config.globals.filter((x) => ['navigation', 'footer', 'site-settings'].includes(x.slug))) {
    const d = (await payload.findGlobal({ slug: g.slug as never, depth: 0, locale: 'en', draft: true, overrideAccess: true, req })) as Record<string, unknown>
    const { id: _id, createdAt: _c, updatedAt: _u, globalType: _g, ...rest } = d
    const data = walkForCopy(g.fields, rest, visit) as Record<string, unknown>
    if (g.versions && typeof g.versions === 'object' && g.versions.drafts) data._status = 'published'
    try {
      await payload.updateGlobal({ slug: g.slug as never, locale: 'ar', data: data as never, overrideAccess: true, req, context: ctx })
    } catch (e) {
      // an empty database (a fresh install) has no content to translate yet
      payload.logger.warn(`arabic: global ${g.slug} not updated: ${(e as Error).message}`)
    }
  }
  // The Arabic site goes public with its content.
  await payload.updateGlobal({ slug: 'site-settings', data: { arabicPublic: true } as never, overrideAccess: true, req, context: ctx })
  if (missing.size) payload.logger.warn(`arabic: ${missing.size} texts kept in English, translate them in the CMS: ${JSON.stringify([...missing].slice(0, 50))}`)
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.updateGlobal({ slug: 'site-settings', data: { arabicPublic: false } as never, overrideAccess: true, req })
}
