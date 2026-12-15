import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '@payload-config'
import { walk } from '../../src/lib/i18n-walk'

const payload = await getPayload({ config })
const strings = new Map<string, string[]>()
const add = (s: string, where: string) => { const k = s; if (!strings.has(k)) strings.set(k, []); strings.get(k)!.push(where) }
const skipCollections = new Set(['users', 'enquiries', 'redirects', 'audit-logs', 'audit-log', 'private-documents', 'payload-preferences', 'payload-migrations', 'payload-locked-documents', 'payload-jobs', 'payload-kv', 'payload-folders'])
for (const c of payload.config.collections) {
  if (skipCollections.has(c.slug)) continue
  const res = await payload.find({ collection: c.slug as never, limit: 500, depth: 0, locale: (process.env.LOC ?? 'en') as never, draft: true, overrideAccess: true, pagination: false, fallbackLocale: false as never })
  for (const d of res.docs as Array<Record<string, unknown>>) walk(c.fields, d, (s, p) => { add(s, `${c.slug}#${d.id}:${p}`); return undefined })
  console.error(c.slug, res.docs.length)
}
for (const g of payload.config.globals) {
  const d = (await payload.findGlobal({ slug: g.slug as never, depth: 0, locale: (process.env.LOC ?? 'en') as never, draft: true, overrideAccess: true, fallbackLocale: false as never })) as Record<string, unknown>
  walk(g.fields, d, (s, p) => { add(s, `global:${g.slug}:${p}`); return undefined })
}
const list = [...strings.entries()].map(([en, where]) => ({ en, where: where.slice(0, 3) }))
fs.writeFileSync('/tmp/i18n-en.json', JSON.stringify(list, null, 1))
const words = list.reduce((n, x) => n + x.en.split(/\s+/).length, 0)
console.error('unique strings', list.length, 'words', words)
process.exit(0)
