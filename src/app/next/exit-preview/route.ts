import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { getSafeRedirect } from 'payload/shared'

export async function GET(req: NextRequest): Promise<Response> {
  ;(await draftMode()).disable()
  redirect(getSafeRedirect({ fallbackTo: '/', redirectTo: req.nextUrl.searchParams.get('path') ?? '/' }))
}
