import localFont from 'next/font/local'

/**
 * Self-hosted, subset fonts (no third-party font requests at runtime).
 * Latin variable fonts cover every weight in one file each.
 */
export const manrope = localFont({
  // Latin subset only: next/font/local cannot attach unicode-range, so extra
  // subsets would all download. English copy needs nothing beyond Latin.
  src: [{ path: './manrope-latin-wght-normal.woff2', weight: '200 800', style: 'normal' }],
  variable: '--font-manrope',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'Segoe UI', 'Arial'],
  adjustFontFallback: 'Arial',
})

export const dmSans = localFont({
  // Static weights (28 KB) instead of the variable font (64 KB): body text uses 400 and 500 only.
  src: [
    { path: './dm-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './dm-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'Segoe UI', 'Arial'],
  adjustFontFallback: 'Arial',
})

export const plexMono = localFont({
  src: [
    { path: './ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-plex-mono',
  display: 'swap',
  preload: false,
  fallback: ['ui-monospace', 'Menlo', 'monospace'],
})

export const plexArabic = localFont({
  src: [
    { path: './ibm-plex-sans-arabic-arabic-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './ibm-plex-sans-arabic-arabic-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './ibm-plex-sans-arabic-arabic-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './ibm-plex-sans-arabic-arabic-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-plex-arabic',
  display: 'swap',
  preload: false,
  // No fallback faces: Latin characters on Arabic pages must fall through to
  // Manrope / DM Sans (next in the CSS stack), not to Arial.
  fallback: [],
  adjustFontFallback: false,
})

export const fontVariables = [manrope.variable, dmSans.variable, plexMono.variable, plexArabic.variable].join(' ')
