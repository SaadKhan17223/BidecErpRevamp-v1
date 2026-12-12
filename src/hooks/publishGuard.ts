import { APIError, type CollectionBeforeOperationHook } from 'payload'

import { can } from '@/access/roles'

/**
 * Only Publishers, Administrators and Super Admins may publish or unpublish.
 *
 * Runs in beforeOperation because only there can we see whether the write is a
 * draft save (`draft: true`) or a change to the live document. Scheduled
 * publishing runs as the user who scheduled it (Payload restores that user in
 * the job), and jobs.access.queue additionally limits scheduling to publishers.
 */
export const publishGuard: CollectionBeforeOperationHook = ({ args, operation, req }) => {
  if (operation !== 'create' && operation !== 'update' && operation !== 'updateByID') return args
  const user = req.user
  // No user: either the local API in trusted server code, or an anonymous
  // request that collection access control rejects right after this hook.
  if (!user || can(user, 'publish')) return args

  const data = (args as { data?: { _status?: string } }).data
  const isDraftWrite = Boolean((args as { draft?: boolean }).draft)
  const unpublishAll = Boolean((args as { unpublishAllLocales?: unknown }).unpublishAllLocales)

  if (data?._status === 'published') {
    throw new APIError('Only Publishers and Administrators can publish content. Save a draft and submit it for review.', 403)
  }
  if (unpublishAll || (operation !== 'create' && data?._status === 'draft' && !isDraftWrite)) {
    throw new APIError('Only Publishers and Administrators can unpublish content.', 403)
  }
  return args
}
