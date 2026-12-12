import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { getPayload } from 'payload'
import { getSafeRedirect } from 'payload/shared'

/**
 * Enables Next.js draft mode for signed-in CMS users, then redirects to the
 * requested page. Only relative paths are accepted (no open redirect).
 */
export async function GET(req: NextRequest): Promise<Response> {
  const path = req.nextUrl.searchParams.get('path')
  const safePath = path ? getSafeRedirect({ fallbackTo: '', redirectTo: path }) : ''
  if (!safePath) return new Response('A relative path is required', { status: 400 })

  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers: req.headers })
  const draft = await draftMode()
  if (!user) {
    draft.disable()
    return new Response('Sign in to the CMS to preview drafts', { status: 403 })
  }
  draft.enable()
  redirect(safePath)
}
