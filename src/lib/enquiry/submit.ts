import { createHash } from 'crypto'
import type { Payload } from 'payload'

import { enquirySchema } from './schema'

export const RATE_LIMIT = { windowMinutes: 10, max: 3 } as const

export type SubmitResult =
  | { ok: true; status: 200 }
  | { ok: false; status: 400; errors: Record<string, string> }
  | { ok: false; status: 403 | 429 | 500; message: string }

type Deps = {
  payload: Payload
  ip: string | null
  salt: string
  turnstileSecret?: string
  fetchImpl?: typeof fetch
}

export const hashIp = (ip: string, salt: string) => createHash('sha256').update(`${salt}:${ip}`).digest('hex')

const verifyTurnstile = async (token: string | undefined, secret: string, ip: string | null, fetchImpl: typeof fetch) => {
  if (!token) return false
  const body = new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) })
  const res = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
  if (!res.ok) return false
  const json = (await res.json()) as { success?: boolean }
  return json.success === true
}

/**
 * Validates, spam-checks, rate-limits and stores an enquiry, then notifies the
 * sales inbox and optional CRM webhook. Notification failures never lose the
 * enquiry: it is stored first and flagged `notified: false` for follow-up.
 */
export async function submitEnquiry(raw: unknown, deps: Deps): Promise<SubmitResult> {
  const parsed = enquirySchema.safeParse(raw)
  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const issue of parsed.error.issues) errors[String(issue.path[0] ?? 'form')] ??= issue.message
    return { ok: false, status: 400, errors }
  }
  const data = parsed.data

  // Honeypot filled: pretend success so bots learn nothing, store nothing.
  if (data.website) return { ok: true, status: 200 }

  const fetchImpl = deps.fetchImpl ?? fetch
  if (deps.turnstileSecret && !(await verifyTurnstile(data.turnstileToken, deps.turnstileSecret, deps.ip, fetchImpl))) {
    return { ok: false, status: 403, message: 'Spam check failed. Please reload the page and try again.' }
  }

  const ipHash = deps.ip ? hashIp(deps.ip, deps.salt) : null
  if (ipHash) {
    const since = new Date(Date.now() - RATE_LIMIT.windowMinutes * 60_000).toISOString()
    const { totalDocs } = await deps.payload.count({
      collection: 'enquiries',
      where: { and: [{ ipHash: { equals: ipHash } }, { createdAt: { greater_than: since } }] },
      overrideAccess: true,
    })
    if (totalDocs >= RATE_LIMIT.max) {
      return { ok: false, status: 429, message: 'Too many submissions. Please try again in a few minutes or email us.' }
    }
  }

  const { website: _hp, turnstileToken: _t, ...fields } = data
  const doc = await deps.payload.create({
    collection: 'enquiries',
    data: { ...fields, ipHash, status: 'new', notified: false },
    overrideAccess: true,
  })

  const notified = await notify(deps.payload, doc as unknown as Record<string, unknown>, fetchImpl)
  if (notified) {
    await deps.payload.update({ collection: 'enquiries', id: doc.id, data: { notified: true }, overrideAccess: true, context: { skipAudit: true } })
  }
  return { ok: true, status: 200 }
}

async function notify(payload: Payload, doc: Record<string, unknown>, fetchImpl: typeof fetch): Promise<boolean> {
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })
  const recipients = (settings.enquiries?.notifyEmails ?? []).map((r) => r.email).filter(Boolean)
  const webhook = settings.enquiries?.crmWebhookUrl
  const summary = ['fullName', 'email', 'phone', 'company', 'country', 'industry', 'currentErp', 'users', 'timeline', 'solutionInterest', 'kind', 'objectives', 'sourcePath']
    .map((k) => `${k}: ${doc[k] ?? '—'}`)
    .join('\n')
  let delivered = false
  try {
    if (recipients.length && payload.email) {
      await payload.sendEmail({ to: recipients, subject: `New ${doc.kind} enquiry: ${doc.company}`, text: summary })
      delivered = true
    }
    if (webhook && /^https:\/\//.test(webhook)) {
      const res = await fetchImpl(webhook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: doc.id, ...doc, ipHash: undefined }) })
      delivered = delivered || res.ok
    }
  } catch (err) {
    payload.logger.error({ err }, 'Enquiry notification failed; enquiry is stored and flagged notified=false')
  }
  return delivered
}
