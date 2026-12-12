import { z } from 'zod'

/** Shared by the browser form (Phase 6) and the server. The server is the authority. */
const text = (max: number) => z.string().trim().max(max)
const optional = (max: number) => text(max).optional().transform((v) => (v ? v : undefined))

import { SOLUTION_INTERESTS } from './options'

export { SOLUTION_INTERESTS }

export const enquirySchema = z.object({
  fullName: text(120).min(2, 'Please enter your name'),
  email: z.email('Please enter a valid business email').max(200),
  phone: optional(40).refine((v) => v === undefined || /^[+()\d\s-]{6,40}$/.test(v), 'Please enter a valid phone number'),
  company: text(160).min(2, 'Please enter your company'),
  country: optional(80),
  industry: optional(80),
  currentErp: optional(80),
  users: optional(40),
  timeline: optional(60),
  solutionInterest: z.enum(SOLUTION_INTERESTS).optional(),
  objectives: optional(3000),
  kind: z.enum(['consultation', 'demo', 'general']).default('consultation'),
  consent: z.literal(true, { error: 'Please agree to the privacy policy so we can reply' }),
  sourcePath: optional(300).refine((v) => v === undefined || v.startsWith('/'), 'Invalid source'),
  locale: z.enum(['en', 'ar']).default('en'),
  utm: z.record(z.string().max(40), z.string().max(200)).optional(),
  turnstileToken: optional(4000),
  /** Honeypot: real users never see or fill this field. */
  website: z.string().max(200).optional(),
})

export type EnquiryInput = z.input<typeof enquirySchema>
export type Enquiry = z.output<typeof enquirySchema>
