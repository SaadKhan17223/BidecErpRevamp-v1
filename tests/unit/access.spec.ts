import { describe, expect, it } from 'vitest'

import { assignableRoles, can, CAPABILITIES, ROLES } from '@/access/roles'

const u = (role: string) => ({ role })

describe('role capabilities', () => {
  it('only publishers and admins can publish', () => {
    expect(ROLES.filter((r) => can(u(r), 'publish'))).toEqual(['super-admin', 'admin', 'publisher'])
  })
  it('SEO managers can edit SEO but not content', () => {
    expect(can(u('seo-manager'), 'editSeo')).toBe(true)
    expect(can(u('seo-manager'), 'editContent')).toBe(false)
    expect(can(u('seo-manager'), 'manageRedirects')).toBe(true)
  })
  it('sales managers only see assigned enquiries', () => {
    expect(can(u('sales-manager'), 'readAllEnquiries')).toBe(false)
    expect(can(u('sales-manager'), 'readAssignedEnquiries')).toBe(true)
    expect(can(u('sales-manager'), 'editContent')).toBe(false)
  })
  it('anonymous and unknown roles get nothing', () => {
    for (const cap of Object.keys(CAPABILITIES) as Array<keyof typeof CAPABILITIES>) {
      expect(can(null, cap)).toBe(false)
      expect(can(u('hacker'), cap)).toBe(false)
    }
  })
  it('prevents privilege escalation', () => {
    expect(assignableRoles(u('admin'))).not.toContain('super-admin')
    expect(assignableRoles(u('super-admin'))).toContain('super-admin')
    expect(assignableRoles(u('editor'))).toEqual([])
  })
})
