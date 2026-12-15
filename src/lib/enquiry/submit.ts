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

/** The visitor's language for the form's messages (the schema's words are English). */
const AR: Record<string, string> = {
  'Please enter your name': 'يرجى إدخال اسمك',
  'Please enter a valid business email': 'يرجى إدخال بريد إلكتروني صحيح للعمل',
  'Please enter a valid phone number': 'يرجى إدخال رقم هاتف صحيح',
  'Please enter your company': 'يرجى إدخال اسم شركتك',
  'Please agree to the privacy policy so we can reply': 'يرجى الموافقة على سياسة الخصوصية لنتمكن من الرد عليك',
  'Spam check failed. Please reload the page and try again.': 'لم يجتز الطلب فحص الحماية. يرجى إعادة تحميل الصفحة والمحاولة مرة أخرى.',
  'Too many submissions. Please try again in a few minutes or email us.': 'عدد كبير من الطلبات. يرجى المحاولة بعد بضع دقائق أو مراسلتنا بالبريد الإلكتروني.',
}
export const say = (raw: unknown, msg: string) => ((raw as { locale?: unknown } | null)?.locale === 'ar' ? (AR[msg] ?? 'يرجى مراجعة هذا الحقل') : msg)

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
    for (const issue of parsed.error.issues) errors[String(issue.path[0] ?? 'form')] ??= say(raw, issue.message)
    return { ok: false, status: 400, errors }
  }
  const data = parsed.data

  // Honeypot filled: pretend success so bots learn nothing, store nothing.
  if (data.website) return { ok: true, status: 200 }

  const fetchImpl = deps.fetchImpl ?? fetch
  if (deps.turnstileSecret && !(await verifyTurnstile(data.turnstileToken, deps.turnstileSecret, deps.ip, fetchImpl))) {
    return { ok: false, status: 403, message: say(raw, 'Spam check failed. Please reload the page and try again.') }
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
      return { ok: false, status: 429, message: say(raw, 'Too many submissions. Please try again in a few minutes or email us.') }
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
  const summary = ['fullName', 'email', 'phone', 'company', 'country', 'industry', 'currentErp', 'users', 'timeline', 'solutionInterest', 'kind', 'objectives', 'sourcePath', 'locale']
    .map((k) => `${k}: ${doc[k] ?? '—'}`)
    .join('\n')
  let delivered = false
  const { mailSettings, sendMail } = await import('@/lib/mail')
  const mail = await mailSettings(payload)
  if (mail.enabled && recipients.length) {
    try {
      await sendMail(payload, { to: recipients, subject: `New ${doc.kind} enquiry: ${doc.company}`, text: summary, replyTo: String(doc.email ?? '') || undefined }, mail)
      delivered = true
    } catch (err) {
      payload.logger.error({ err }, 'Enquiry email failed; enquiry is stored and flagged notified=false')
    }
    // the visitor's confirmation, in the language they wrote in
    try {
      const locale = doc.locale === 'ar' ? 'ar' : 'en'
      const reply = (await payload.findGlobal({ slug: 'email-settings', depth: 0, locale, overrideAccess: true })) as unknown as Record<string, unknown>
      if (reply.autoReply && doc.email) {
        const body = String(reply.autoReplyBody ?? '').replaceAll('{name}', String(doc.fullName ?? ''))
        await sendMail(payload, { to: String(doc.email), subject: String(reply.autoReplySubject ?? 'BidecERP'), text: body, replyTo: recipients[0] }, mail)
      }
    } catch (err) {
      payload.logger.warn({ err }, 'Enquiry confirmation to the visitor failed')
    }
  }
  if (webhook && /^https:\/\//.test(webhook)) {
    try {
      const res = await fetchImpl(webhook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: doc.id, ...doc, ipHash: undefined }) })
      delivered = delivered || res.ok
    } catch (err) {
      payload.logger.error({ err }, 'Enquiry webhook failed')
    }
  }
  return delivered
}
