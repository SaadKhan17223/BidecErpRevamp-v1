/**
 * Role model from SRS §20.3. Roles are stored on the user record and every
 * permission check below runs on the server inside Payload access functions
 * or hooks — the admin UI hiding a button is never the only protection.
 */
export const ROLES = [
  'super-admin',
  'admin',
  'publisher',
  'editor',
  'seo-manager',
  'sales-manager',
  'author',
] as const

export type Role = (typeof ROLES)[number]

export const ROLE_LABELS: Record<Role, string> = {
  'super-admin': 'Super Admin',
  admin: 'Administrator',
  publisher: 'Publisher',
  editor: 'Editor',
  'seo-manager': 'SEO Manager',
  'sales-manager': 'Sales Manager',
  author: 'Author',
}

/** Who may do what. Each list is the complete set of roles allowed. */
export const CAPABILITIES = {
  manageUsers: ['super-admin', 'admin'],
  manageSettings: ['super-admin', 'admin'],
  editContent: ['super-admin', 'admin', 'publisher', 'editor', 'author'],
  editSeo: ['super-admin', 'admin', 'publisher', 'editor', 'seo-manager'],
  publish: ['super-admin', 'admin', 'publisher'],
  verifyClaims: ['super-admin', 'admin', 'publisher'],
  manageRedirects: ['super-admin', 'admin', 'seo-manager'],
  manageMedia: ['super-admin', 'admin', 'publisher', 'editor', 'author'],
  deleteMedia: ['super-admin', 'admin', 'publisher', 'editor'],
  readAllEnquiries: ['super-admin', 'admin'],
  readAssignedEnquiries: ['sales-manager'],
  manageNavigation: ['super-admin', 'admin', 'publisher'],
  readAudit: ['super-admin', 'admin'],
  accessAdmin: ROLES,
} as const satisfies Record<string, readonly Role[]>

export type Capability = keyof typeof CAPABILITIES

type MaybeUser = { role?: string | null } | null | undefined

export const isRole = (value: unknown): value is Role =>
  typeof value === 'string' && (ROLES as readonly string[]).includes(value)

export const roleOf = (user: MaybeUser): Role | null => (isRole(user?.role) ? user.role : null)

export const can = (user: MaybeUser, capability: Capability): boolean => {
  const role = roleOf(user)
  return role !== null && (CAPABILITIES[capability] as readonly Role[]).includes(role)
}

/** Roles a given user is allowed to assign to others (no privilege escalation). */
export const assignableRoles = (user: MaybeUser): Role[] => {
  const role = roleOf(user)
  if (role === 'super-admin') return [...ROLES]
  if (role === 'admin') return ROLES.filter((r) => r !== 'super-admin')
  return []
}
