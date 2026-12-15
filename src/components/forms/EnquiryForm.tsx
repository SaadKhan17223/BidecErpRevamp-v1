'use client'

import Script from 'next/script'
import { useRouter } from 'next/navigation'
import { useRef, useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/Button'
import { Checkbox, Field, Input, Select, Textarea } from '@/components/ui/Field'
import { SOLUTION_INTERESTS } from '@/lib/enquiry/options'

export type EnquiryFormText = {
  labels: Record<'fullName' | 'email' | 'phone' | 'company' | 'country' | 'industry' | 'currentErp' | 'users' | 'timeline' | 'solutionInterest' | 'objectives', string>
  interests: Record<(typeof SOLUTION_INTERESTS)[number], string>
  consent: React.ReactNode
  submit: string
  sending: string
  required: string
  optional: string
  select: string
  errorSummary: string
  genericError: string
}

/**
 * Consultation / demo enquiry form. Native HTML validation is kept as a first
 * line; the server (/api/enquiry) is the authority and its field errors are
 * shown inline and announced. On success the visitor goes to the thank-you
 * page. A hidden honeypot field catches simple bots; Turnstile runs when a
 * site key is configured.
 */
export function EnquiryForm({ text, thankYouHref, kind = 'consultation', locale, turnstileSiteKey }: { text: EnquiryFormText; thankYouHref: string; kind?: 'consultation' | 'demo' | 'general'; locale: string; turnstileSiteKey?: string }) {
  const router = useRouter()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [message, setMessage] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const summary = useRef<HTMLDivElement>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    setMessage(null)
    const data = new FormData(e.currentTarget)
    const params = new URLSearchParams(window.location.search)
    const utm = Object.fromEntries([...params.entries()].filter(([k]) => k.startsWith('utm_')))
    const body = {
      ...Object.fromEntries([...data.entries()].filter(([k]) => k !== 'cf-turnstile-response' && k !== 'consent').map(([k, v]) => [k, String(v)])),
      consent: data.get('consent') === 'on',
      kind,
      locale,
      sourcePath: window.location.pathname,
      utm: Object.keys(utm).length ? utm : undefined,
      turnstileToken: data.get('cf-turnstile-response') ? String(data.get('cf-turnstile-response')) : undefined,
      solutionInterest: data.get('solutionInterest') || undefined,
    }
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string>; message?: string }
      if (res.ok && json.ok) {
        router.push(thankYouHref)
        return
      }
      if (json.errors) {
        setErrors(json.errors)
        setMessage(text.errorSummary)
        requestAnimationFrame(() => {
          summary.current?.focus()
        })
      } else setMessage(json.message ?? text.genericError)
    } catch {
      setMessage(text.genericError)
    } finally {
      setSending(false)
    }
  }

  const f = (name: keyof EnquiryFormText['labels'], el: React.ReactElement<Record<string, unknown>>, required = false) => (
    <Field id={`enq-${name}`} label={text.labels[name]} error={errors[name]} required={required} requiredText={text.required} optionalText={text.optional}>
      {el}
    </Field>
  )

  return (
    <form onSubmit={onSubmit} noValidate className="enq-form [display:grid] gap-6 md:grid-cols-2" aria-describedby={message ? 'enq-summary' : undefined}>
      <div ref={summary} id="enq-summary" tabIndex={-1} role="alert" className={message ? 'border-s-2 border-[#9b3b2f] bg-[#9b3b2f0d] p-4 text-small text-ink md:col-span-2' : 'sr-only'}>
        {message}
      </div>
      {f('fullName', <Input name="fullName" autoComplete="name" />, true)}
      {f('email', <Input name="email" type="email" autoComplete="email" />, true)}
      {f('company', <Input name="company" autoComplete="organization" />, true)}
      {f('phone', <Input name="phone" type="tel" autoComplete="tel" dir="ltr" />)}
      {f('country', <Input name="country" autoComplete="country-name" />)}
      {f('industry', <Input name="industry" />)}
      {f('currentErp', <Input name="currentErp" />)}
      {f('users', <Input name="users" inputMode="numeric" />)}
      {f('timeline', <Input name="timeline" />)}
      {f(
        'solutionInterest',
        <Select name="solutionInterest" defaultValue="">
          <option value="">{text.select}</option>
          {SOLUTION_INTERESTS.map((v) => (
            <option key={v} value={v}>
              {text.interests[v]}
            </option>
          ))}
        </Select>,
      )}
      <div className="md:col-span-2">{f('objectives', <Textarea name="objectives" rows={5} />)}</div>
      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)] opacity-0">
        <label htmlFor="enq-website">{locale === 'ar' ? 'الموقع الإلكتروني' : 'Website'}</label>
        <input id="enq-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="md:col-span-2">
        <Checkbox id="enq-consent" name="consent" label={text.consent} error={errors.consent} required />
      </div>
      {turnstileSiteKey && (
        <div className="md:col-span-2">
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-language={locale} />
        </div>
      )}
      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={sending}>
          {sending ? text.sending : text.submit}
        </Button>
      </div>
    </form>
  )
}
