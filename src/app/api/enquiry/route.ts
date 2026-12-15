import configPromise from '@payload-config'
import { NextResponse, type NextRequest } from 'next/server'
import { getPayload } from 'payload'

import { allowedOrigins, env } from '@/env'
import { submitEnquiry } from '@/lib/enquiry/submit'
import { mailSettings } from '@/lib/mail'

const MAX_BYTES = 20_000

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin')
  if (origin && !allowedOrigins.includes(origin)) {
    return NextResponse.json({ ok: false, message: 'Cross-origin submissions are not accepted.' }, { status: 403 })
  }
  const length = Number(req.headers.get('content-length') ?? 0)
  if (length > MAX_BYTES) return NextResponse.json({ ok: false, message: 'Submission too large.' }, { status: 413 })

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 })
  }

  try {
    const payload = await getPayload({ config: configPromise })
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip')
    const result = await submitEnquiry(body, {
      payload,
      ip: ip ?? null,
      salt: env.IP_HASH_SALT ?? 'development-salt-only',
      turnstileSecret: (await mailSettings(payload)).turnstileSecret,
    })
    const { status, ...rest } = result
    return NextResponse.json(rest, { status })
  } catch (err) {
    console.error('Enquiry submission failed', err)
    return NextResponse.json({ ok: false, message: 'We could not send your enquiry. Please email us instead.' }, { status: 500 })
  }
}
