import type { Access, FieldAccess, Where } from 'payload'

import { can, roleOf, type Capability } from './roles'

export * from './roles'

export const anyone: Access = () => true
export const nobody: Access = () => false

export const allow =
  (capability: Capability): Access =>
  ({ req: { user } }) =>
    can(user, capability)

export const allowField =
  (capability: Capability): FieldAccess =>
  ({ req: { user } }) =>
    can(user, capability)

/**
 * Public visitors only ever receive published documents. Signed-in CMS users
 * can read drafts so preview and editing work.
 */
export const publishedOrSignedIn: Access = ({ req: { user } }) => {
  if (user) return true
  return { _status: { equals: 'published' } } satisfies Where
}

/**
 * Editors, publishers and admins may update any content document; authors only
 * documents they created; SEO managers may open any document but field-level
 * access limits them to SEO fields.
 */
export const updateContent: Access = ({ req: { user } }) => {
  const role = roleOf(user)
  if (!role || !user) return false
  if (role === 'author') return { createdBy: { equals: user.id } } satisfies Where
  return can(user, 'editContent') || can(user, 'editSeo')
}

export const createContent: Access = ({ req: { user } }) => can(user, 'editContent')

export const deleteContent: Access = ({ req: { user } }) => can(user, 'publish')

/** Enquiries: admins see all; sales managers see the ones assigned to them. */
export const readEnquiries: Access = ({ req: { user } }) => {
  if (can(user, 'readAllEnquiries')) return true
  if (user && can(user, 'readAssignedEnquiries')) {
    return { assignee: { equals: user.id } } satisfies Where
  }
  return false
}
