import { beforeEach, describe, expect, it, vi } from 'vitest'

import { __resetRedirectCache, loadRedirects, matchRedirect, normalise, type RedirectRule } from '@/lib/redirects'

const rules: RedirectRule[] = [
  { from: '/real-estate-erp/abour-management-software/', to: '/real-estate-erp/labor-management-software/', statusCode: '301' },
  { from: '/hello-world/', statusCode: '410' },
]

describe('redirect matching', () => {
  it('matches with or without a trailing slash', () => {
    expect(matchRedirect('/real-estate-erp/abour-management-software', rules)?.to).toBe('/real-estate-erp/labor-management-software/')
    expect(matchRedirect('/hello-world/', rules)?.statusCode).toBe('410')
  })
  it('decodes percent-encoded Arabic paths', () => {
    expect(normalise('/ar/%D8%A3%D9%88%D8%AF%D9%88')).toBe('/ar/أودو/')
  })
  it('returns nothing for unknown paths', () => {
    expect(matchRedirect('/odoo/', rules)).toBeUndefined()
  })
})

describe('redirect loading', () => {
  beforeEach(() => __resetRedirectCache())
  it('caches the CMS response', async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ docs: rules })))
    await loadRedirects('http://x', fetchImpl as never)
    await loadRedirects('http://x', fetchImpl as never)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })
  it('fails open when the CMS is unreachable', async () => {
    const fetchImpl = vi.fn(async () => {
      throw new Error('down')
    })
    await expect(loadRedirects('http://x', fetchImpl as never)).resolves.toEqual([])
  })
})
