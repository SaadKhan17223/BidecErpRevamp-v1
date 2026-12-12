import { readFile } from 'fs/promises'
import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'
import path from 'path'

import { verifyOg } from '@/lib/og'

export const runtime = 'nodejs'

const asset = (p: string) => readFile(path.join(process.cwd(), p))

/**
 * 1200 × 630 Open Graph image: the dark cinematic surface, drafting grid, a
 * mono label, the page title and the unaltered white logo.
 */
export async function GET(req: NextRequest) {
  const t = req.nextUrl.searchParams.get('t') ?? ''
  const l = req.nextUrl.searchParams.get('l') ?? ''
  const s = req.nextUrl.searchParams.get('s') ?? ''
  if (!t || !verifyOg(t, l, s)) return new Response('Invalid image request', { status: 400 })

  const [manrope, plex, logo] = await Promise.all([
    asset('src/assets/og/manrope-latin-600-normal.woff'),
    asset('src/assets/og/ibm-plex-mono-latin-500-normal.woff'),
    asset('public/brand/bidecerp-logo-white.png'),
  ])
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`
  const size = t.length > 70 ? 56 : t.length > 40 ? 68 : 80

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#171d1a', padding: '72px 80px', position: 'relative' }}>
        {[200, 400, 600, 800, 1000].map((x) => (
          <div key={x} style={{ position: 'absolute', left: x, top: 0, bottom: 0, width: 1, background: 'rgba(247,247,242,0.07)' }} />
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: 'Plex', fontSize: 22, letterSpacing: 3, color: '#d8c6a1', textTransform: 'uppercase' }}>
          <div style={{ width: 48, height: 1, background: '#d8c6a1' }} />
          {l}
        </div>
        <div style={{ display: 'flex', fontFamily: 'Manrope', fontSize: size, lineHeight: 1.06, letterSpacing: -2, color: '#f7f7f2', maxWidth: 980 }}>{t}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={252} height={45} alt="" />
          <div style={{ width: 160, height: 2, background: '#d8c6a1' }} />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Manrope', data: manrope, weight: 600, style: 'normal' },
        { name: 'Plex', data: plex, weight: 500, style: 'normal' },
      ],
      headers: { 'cache-control': 'public, max-age=86400, s-maxage=31536000, immutable' },
    },
  )
}
