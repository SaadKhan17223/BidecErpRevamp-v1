import type { Media } from '@/payload-types'

/** Normalises an upload field (id or populated doc) to something next/image can use. */
export function mediaOf(value: unknown): { src: string; alt: string; width: number; height: number } | null {
  if (!value || typeof value !== 'object') return null
  const m = value as Media
  if (!m.url) return null
  return { src: m.url, alt: m.alt ?? '', width: m.width ?? 1600, height: m.height ?? 900 }
}
