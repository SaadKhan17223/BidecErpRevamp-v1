import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'crypto'

/**
 * Secrets typed into the CMS (SMTP password, spam-check secret key) are kept
 * encrypted in the database with a key made from PAYLOAD_SECRET, so a database
 * dump or backup never holds them in plain text. Moving the database to another
 * server needs the same PAYLOAD_SECRET, or the secrets are typed in again.
 */
const key = () => createHash('sha256').update(`bidec-cms-secret:${process.env.PAYLOAD_SECRET ?? ''}`).digest()

export function seal(plain: string): string {
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', key(), iv)
  const data = Buffer.concat([c.update(plain, 'utf8'), c.final()])
  return ['v1', iv.toString('base64'), c.getAuthTag().toString('base64'), data.toString('base64')].join('.')
}

export function unseal(sealed: string | null | undefined): string | undefined {
  if (!sealed) return undefined
  const [v, iv, tag, data] = sealed.split('.')
  if (v !== 'v1' || !iv || !tag || !data) return undefined
  try {
    const d = createDecipheriv('aes-256-gcm', key(), Buffer.from(iv, 'base64'))
    d.setAuthTag(Buffer.from(tag, 'base64'))
    return Buffer.concat([d.update(Buffer.from(data, 'base64')), d.final()]).toString('utf8')
  } catch {
    // sealed with another PAYLOAD_SECRET
    return undefined
  }
}
