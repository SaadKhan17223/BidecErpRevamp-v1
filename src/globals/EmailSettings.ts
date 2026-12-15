import type { Field, GlobalAfterChangeHook, GlobalConfig, PayloadRequest } from 'payload'

import { allow, allowField } from '@/access'
import { seal } from '@/lib/secret'

/**
 * Email and the contact form, managed in the CMS (Administration → Email and
 * contact form). Works with any SMTP mailbox: Gmail or Google Workspace with an
 * app password, Microsoft 365, Zoho Mail, Hostinger email, Brevo's free tier.
 * Spam protection is Cloudflare Turnstile (free). Secrets are write-only: they
 * are encrypted when saved and never shown again.
 */
export const SECRET_FIELDS = ['smtpPassword', 'turnstileSecretKey'] as const

/** "Send a test email when I save": sends one and records the result on the screen. */
const sendTest: GlobalAfterChangeHook = async ({ doc, req }) => {
  if (!doc.sendTest || req.context?.emailTest) return doc
  const { sendMail } = await import('@/lib/mail')
  const to = doc.testTo || req.user?.email
  let result: string
  try {
    const { mailSettings } = await import('@/lib/mail')
    await sendMail(req.payload, { to, subject: 'BidecERP website: test email', text: 'This test was sent from the CMS (Email and contact form). If you can read it, the mailbox settings work.' }, await mailSettings(req.payload, req))
    result = `Sent to ${to} at ${new Date().toISOString().replace('T', ' ').slice(0, 16)} UTC`
  } catch (e) {
    result = `Failed at ${new Date().toISOString().replace('T', ' ').slice(0, 16)} UTC: ${(e as Error).message}`.slice(0, 480)
  }
  await req.payload.updateGlobal({ slug: 'email-settings', data: { sendTest: false, lastTest: result }, overrideAccess: true, req, context: { emailTest: true, skipAudit: true } })
  return { ...doc, sendTest: false, lastTest: result }
}

/** The sealed value already stored (hidden fields are not in originalDoc). */
async function stored(req: PayloadRequest, name: string): Promise<string | null> {
  const g = (await req.payload.findGlobal({ slug: 'email-settings', depth: 0, overrideAccess: true, showHiddenFields: true, req })) as unknown as Record<string, unknown>
  return typeof g[name] === 'string' && g[name] ? (g[name] as string) : null
}
const typedOf = (siblingData: Record<string, unknown>, name: string) => (typeof siblingData[`${name}New`] === 'string' ? (siblingData[`${name}New`] as string).trim() : '')

/** A write-only secret: typed into "New …", sealed into a hidden field, never sent back to the browser. */
const secret = (name: (typeof SECRET_FIELDS)[number], label: string, description: string): Field[] => [
  {
    name,
    type: 'text',
    hidden: true,
    hooks: {
      beforeChange: [
        async ({ siblingData, req }) => {
          if (siblingData[`${name}Clear`]) return null
          const typed = typedOf(siblingData, name)
          return typed ? seal(typed) : stored(req, name)
        },
      ],
    },
  },
  {
    name: `${name}Set`,
    label: `${label} saved`,
    type: 'checkbox',
    admin: { readOnly: true, description: 'Ticked when a value is stored (it is never shown).' },
    hooks: { beforeChange: [async ({ siblingData, req }) => !siblingData[`${name}Clear`] && Boolean(typedOf(siblingData, name) || (await stored(req, name)))] },
  },
  { name: `${name}New`, label: `New ${label.charAt(0).toLowerCase() + label.slice(1)}`, type: 'text', admin: { description, autoComplete: 'off' }, hooks: { beforeChange: [() => ''] } },
  { name: `${name}Clear`, label: `Remove the saved ${label.charAt(0).toLowerCase() + label.slice(1)}`, type: 'checkbox', hooks: { beforeChange: [() => false] } },
]

export const EmailSettings: GlobalConfig = {
  slug: 'email-settings',
  label: 'Email and contact form',
  admin: { group: 'Administration', description: 'Where contact-form enquiries are emailed, the mailbox that sends them, the reply visitors receive and the spam check. Recipients are set in Site settings → Enquiries.' },
  access: { read: allow('manageSettings'), update: allow('manageSettings') },
  hooks: { afterChange: [sendTest] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Mailbox (SMTP)',
          fields: [
            { name: 'enabled', label: 'Send emails', type: 'checkbox', defaultValue: false, admin: { description: 'Off: enquiries are still saved in Enquiries, but no email is sent.' } },
            {
              type: 'row',
              fields: [
                { name: 'smtpHost', label: 'SMTP host', type: 'text', admin: { width: '50%', description: 'e.g. smtp.gmail.com, smtp.office365.com, smtp.zoho.com, smtp.hostinger.com, smtp-relay.brevo.com' } },
                { name: 'smtpPort', label: 'Port', type: 'number', defaultValue: 587, admin: { width: '25%', description: '587 (STARTTLS) or 465 (SSL)' } },
                {
                  name: 'smtpSecurity',
                  label: 'Security',
                  type: 'select',
                  defaultValue: 'auto',
                  options: [
                    { label: 'Automatic (465 = SSL, otherwise STARTTLS)', value: 'auto' },
                    { label: 'SSL/TLS', value: 'ssl' },
                    { label: 'STARTTLS', value: 'starttls' },
                  ],
                  admin: { width: '25%' },
                },
              ],
            },
            { name: 'smtpUser', label: 'SMTP username', type: 'text', admin: { description: 'Usually the full mailbox address.', autoComplete: 'off' } },
            ...secret('smtpPassword', 'SMTP password', 'Type to set or change it. For Gmail and Microsoft 365 use an app password. Leave empty to keep the saved one.'),
            {
              type: 'row',
              fields: [
                { name: 'fromName', label: 'Sender name', type: 'text', defaultValue: 'BidecERP Website', admin: { width: '50%' } },
                { name: 'fromAddress', label: 'Sender address', type: 'email', admin: { width: '50%', description: 'Must be the mailbox above or an alias it may send as.' } },
              ],
            },
          ],
        },
        {
          label: 'Reply to visitors',
          fields: [
            { name: 'autoReply', label: 'Email visitors a confirmation', type: 'checkbox', defaultValue: true },
            { name: 'autoReplySubject', label: 'Subject', type: 'text', localized: true, defaultValue: 'We received your enquiry' },
            {
              name: 'autoReplyBody',
              label: 'Message',
              type: 'textarea',
              localized: true,
              defaultValue: 'Thank you for contacting BidecERP. Our team will reply by email within one working day.',
              admin: { description: '{name} is replaced with the visitor’s name. Write it in each language (switch the language at the top).' },
            },
          ],
        },
        {
          label: 'Spam check',
          fields: [
            { name: 'turnstileSiteKey', label: 'Cloudflare Turnstile site key', type: 'text', admin: { description: 'Free at dash.cloudflare.com → Turnstile → Add site. Leave empty to turn the check off (the hidden honeypot and rate limit still apply).' } },
            ...secret('turnstileSecretKey', 'Turnstile secret key', 'From the same Turnstile widget. Leave empty to keep the saved one.'),
          ],
        },
        {
          label: 'Test',
          fields: [
            { name: 'testTo', label: 'Send the test to', type: 'email', admin: { description: 'Empty: your own CMS email.' } },
            { name: 'sendTest', label: 'Send a test email when I save', type: 'checkbox', defaultValue: false },
            { name: 'lastTest', label: 'Last test', type: 'text', access: { update: allowField('manageSettings') }, admin: { readOnly: true } },
          ],
        },
      ],
    },
  ],
}
