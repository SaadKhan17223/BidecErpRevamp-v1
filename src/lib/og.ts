import { createHmac, timingSafeEqual } from 'crypto'

/**
 * Social-sharing images are generated at /og from a title and label. The
 * parameters are signed so the endpoint cannot be used to render arbitrary
 * text under the BidecERP name.
 */
const key = () => `og:${process.env.PAYLOAD_SECRET ?? 'dev'}`

export const signOg = (title: string, label: string) => createHmac('sha256', key()).update(`${title}\n${label}`).digest('base64url').slice(0, 22)

export const verifyOg = (title: string, label: string, sig: string) => {
  const expected = Buffer.from(signOg(title, label))
  const given = Buffer.from(sig)
  return expected.length === given.length && timingSafeEqual(expected, given)
}

export const ogPath = (title: string, label = 'BidecERP') =>
  `/og?${new URLSearchParams({ t: title.slice(0, 140), l: label.slice(0, 60), s: signOg(title.slice(0, 140), label.slice(0, 60)) }).toString()}`
