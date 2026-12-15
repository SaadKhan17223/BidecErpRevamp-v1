import nodemailer from 'nodemailer'
import type { Payload, PayloadRequest } from 'payload'

import { env } from '@/env'
import { unseal } from '@/lib/secret'

type Mail = { to: string | string[]; subject: string; text: string; replyTo?: string }

export type MailSettings = {
  enabled: boolean
  host?: string
  port: number
  secure: boolean
  requireTLS?: boolean
  user?: string
  pass?: string
  from?: string
  turnstileSiteKey?: string
  turnstileSecret?: string
}

/** The CMS settings (Email and contact form), with the old environment variables as a fallback. */
export async function mailSettings(payload: Payload, req?: PayloadRequest): Promise<MailSettings> {
  let s: Record<string, unknown> = {}
  try {
    s = (await payload.findGlobal({ slug: 'email-settings', depth: 0, overrideAccess: true, showHiddenFields: true, req })) as unknown as Record<string, unknown>
  } catch {
    // table not migrated yet
  }
  const str = (k: string) => (typeof s[k] === 'string' && (s[k] as string).trim() ? (s[k] as string).trim() : undefined)
  const host = str('smtpHost')
  const port = Number(s.smtpPort) || 587
  const security = str('smtpSecurity') ?? 'auto'
  const fromAddress = str('fromAddress') ?? str('smtpUser')
  const fromName = str('fromName') ?? 'BidecERP Website'
  if (host) {
    return {
      enabled: Boolean(s.enabled),
      host,
      port,
      secure: security === 'ssl' || (security === 'auto' && port === 465),
      requireTLS: security === 'starttls',
      user: str('smtpUser'),
      pass: unseal(str('smtpPassword')),
      from: fromAddress ? `"${fromName.replace(/"/g, '')}" <${fromAddress}>` : undefined,
      turnstileSiteKey: str('turnstileSiteKey') ?? env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
      turnstileSecret: unseal(str('turnstileSecretKey')) ?? env.TURNSTILE_SECRET_KEY,
    }
  }
  return {
    enabled: Boolean(env.SMTP_HOST),
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
    from: env.EMAIL_FROM ? `"BidecERP Website" <${env.EMAIL_FROM}>` : undefined,
    turnstileSiteKey: str('turnstileSiteKey') ?? env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    turnstileSecret: unseal(str('turnstileSecretKey')) ?? env.TURNSTILE_SECRET_KEY,
  }
}

/** Sends one email through the configured mailbox; throws with the server's reason when it fails. */
export async function sendMail(payload: Payload, mail: Mail, settings?: MailSettings) {
  const s = settings ?? (await mailSettings(payload))
  if (!s.host) throw new Error('No SMTP host is set (CMS → Email and contact form).')
  const transport = nodemailer.createTransport({
    host: s.host,
    port: s.port,
    secure: s.secure,
    requireTLS: Boolean(s.requireTLS),
    auth: s.user ? { user: s.user, pass: s.pass ?? '' } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  })
  await transport.sendMail({ from: s.from ?? s.user, to: mail.to, subject: mail.subject, text: mail.text, replyTo: mail.replyTo })
}
