import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const https = (process.env.NEXT_PUBLIC_SERVER_URL ?? '').startsWith('https:') || Boolean(process.env.VERCEL)
// Until launch (SITE_INDEXABLE=true on the real domain) every response asks search engines not to index it.
const indexable = process.env.SITE_INDEXABLE === 'true' || process.env.SITE_INDEXABLE === '1'

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  ...(indexable ? [] : [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]),
  // HSTS only means something over HTTPS; sending it on http://localhost makes browsers add an internal redirect.
  ...(https ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }] : []),
]

/**
 * Content Security Policy for the public site (the CMS admin keeps Payload's
 * defaults). 'wasm-unsafe-eval' lets the meshopt decoder for the 3D model run;
 * Cloudflare Turnstile and the two video hosts are the only third parties.
 * 'unsafe-inline' for scripts is needed by statically generated Next.js pages
 * (nonces would force every page to render dynamically).
 */
const dev = process.env.NODE_ENV !== 'production'
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://challenges.cloudflare.com${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://challenges.cloudflare.com",
  'frame-src https://challenges.cloudflare.com https://www.youtube-nocookie.com https://player.vimeo.com',
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(https ? ['upgrade-insecure-requests'] : []),
].join('; ')

const nextConfig: NextConfig = {
  // Public URLs end in a slash (matches the live site). The proxy adds the
  // slash for pages only, so Payload's /api and /admin routes are untouched.
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  devIndicators: false,
  // Inline the (small) stylesheet into the HTML so it does not block first paint.
  experimental: { inlineCss: false, globalNotFound: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/brand/**' }],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/((?!admin|api).*)', headers: [{ key: 'Content-Security-Policy', value: csp }] },
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: { root: path.resolve(dirname) },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
