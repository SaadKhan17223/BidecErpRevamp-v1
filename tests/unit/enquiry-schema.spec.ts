import { describe, expect, it } from 'vitest'

import { enquirySchema } from '@/lib/enquiry/schema'

const valid = { fullName: 'Sara Ali', email: 'sara@example.com', company: 'Acme Developments', consent: true }

describe('enquiry schema', () => {
  it('accepts a minimal valid enquiry', () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true)
  })
  it('requires consent', () => {
    expect(enquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false)
  })
  it('rejects bad email and phone', () => {
    expect(enquirySchema.safeParse({ ...valid, email: 'nope' }).success).toBe(false)
    expect(enquirySchema.safeParse({ ...valid, phone: '<script>' }).success).toBe(false)
  })
  it('rejects external source paths and oversized text', () => {
    expect(enquirySchema.safeParse({ ...valid, sourcePath: 'https://evil.example' }).success).toBe(false)
    expect(enquirySchema.safeParse({ ...valid, objectives: 'x'.repeat(3001) }).success).toBe(false)
  })
  it('trims and drops empty optional fields', () => {
    const r = enquirySchema.parse({ ...valid, country: '   ' })
    expect(r.country).toBeUndefined()
  })
})
