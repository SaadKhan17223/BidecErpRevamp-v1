import type { Field } from 'payload'
import { describe, expect, it } from 'vitest'

import { lockToContentEditors, toSlug } from '@/fields'

const fakeReq = (role: string) => ({ req: { user: { role } } }) as never

describe('toSlug', () => {
  it('creates URL-safe slugs', () => {
    expect(toSlug('ERP Support & Optimization!')).toBe('erp-support-optimization')
  })
  it('keeps Arabic characters', () => {
    expect(toSlug('تنفيذ أودو')).toBe('تنفيذ-أودو')
  })
})

describe('lockToContentEditors', () => {
  const fields: Field[] = [
    { name: 'title', type: 'text' },
    { type: 'row', fields: [{ name: 'summary', type: 'text' }] },
    { type: 'tabs', tabs: [{ label: 'A', fields: [{ name: 'body', type: 'textarea' }] }] },
    { name: 'seo', type: 'group', fields: [] },
  ]
  const locked = lockToContentEditors(fields)
  const access = (f: Field) => (f as { access?: { update?: (a: never) => boolean } }).access?.update

  it('locks top-level and nested content fields', () => {
    const title = locked[0]
    const summary = (locked[1] as { fields: Field[] }).fields[0]
    const body = (locked[2] as { tabs: Array<{ fields: Field[] }> }).tabs[0].fields[0]
    for (const f of [title, summary, body]) {
      expect(access(f)!(fakeReq('seo-manager'))).toBe(false)
      expect(access(f)!(fakeReq('editor'))).toBe(true)
      expect(access(f)!(fakeReq('author'))).toBe(true)
    }
  })
  it('leaves the SEO group to its own access rules', () => {
    expect(access(locked[3])).toBeUndefined()
  })
})
