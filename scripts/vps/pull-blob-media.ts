/**
 * Copies every uploaded file from Vercel Blob to this server's disk, for the
 * move from Vercel to the VPS. Run once on the VPS, after the database has
 * been restored and before BLOB_READ_WRITE_TOKEN is removed from .env:
 *
 *   BLOB_READ_WRITE_TOKEN=vercel_blob_rw_... pnpm tsx --env-file=.env scripts/vps/pull-blob-media.ts
 *
 * Files land where Payload's local storage reads them (./media and
 * ./private-documents), under the same names the database already holds, so
 * no record changes. Files already on disk are skipped; run it again to resume.
 */
import fs from 'node:fs'
import path from 'node:path'

import config from '@payload-config'
import { getPayload } from 'payload'

const token = process.env.BLOB_READ_WRITE_TOKEN ?? ''
const storeId = token.match(/^vercel_blob_rw_([a-z\d]+)_[a-z\d]+$/i)?.[1]?.toLowerCase()
if (!storeId) throw new Error('Set BLOB_READ_WRITE_TOKEN (the Vercel Blob read-write token) for this run.')
const base = `https://${storeId}.public.blob.vercel-storage.com`

const TABLES: Array<{ table: string; dir: string; sizes: string[] }> = [
  { table: 'media', dir: 'media', sizes: ['thumb', 'card', 'wide', 'full', 'og'] },
  { table: 'private_documents', dir: 'private-documents', sizes: [] },
]

const payload = await getPayload({ config })
const query = async (sql: string) => ((await payload.db.drizzle.execute(sql)) as unknown as { rows: Array<Record<string, string | null>> }).rows
let copied = 0
let skipped = 0
const failed: string[] = []

for (const t of TABLES) {
  const cols = ['filename', 'prefix', ...t.sizes.map((s) => `sizes_${s}_filename`)]
  const rows = await query(`select ${cols.join(', ')} from ${t.table}`)
  const out = path.resolve(process.cwd(), t.dir)
  fs.mkdirSync(out, { recursive: true })
  for (const row of rows) {
    const prefix = row.prefix ?? ''
    const names = [row.filename, ...t.sizes.map((s) => row[`sizes_${s}_filename`])].filter((n): n is string => Boolean(n))
    for (const name of names) {
      const dest = path.join(out, name)
      if (fs.existsSync(dest)) {
        skipped++
        continue
      }
      const url = `${base}/${prefix ? `${prefix}/` : ''}${encodeURIComponent(name)}`
      const res = await fetch(url)
      if (!res.ok) {
        failed.push(`${res.status} ${url}`)
        continue
      }
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
      copied++
    }
  }
}
console.log(`Copied ${copied} files, ${skipped} already here, ${failed.length} failed.`)
if (failed.length) {
  console.log(failed.join('\n'))
  process.exit(1)
}
process.exit(0)
