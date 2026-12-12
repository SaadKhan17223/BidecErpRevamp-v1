'use client'

import { useSyncExternalStore } from 'react'

export type Tier = 'full' | 'lite' | 'poster'

let cached: Tier | null = null

/**
 * Chooses how much 3D a device gets:
 *  - poster: reduced motion, no WebGL2, Save-Data, or very low memory
 *  - lite:   small screens or modest hardware (fewer objects, lower pixel ratio)
 *  - full:   everything else
 */
export function detectTier(): Tier {
  if (cached) return cached
  if (typeof window === 'undefined') return 'poster'
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let webgl2 = false
  try {
    webgl2 = Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    webgl2 = false
  }
  const memory = nav.deviceMemory ?? 8
  const cores = nav.hardwareConcurrency ?? 8
  if (reduced || !webgl2 || nav.connection?.saveData || memory < 2) cached = 'poster'
  else if (window.innerWidth < 768 || memory < 4 || cores < 4) cached = 'lite'
  else cached = 'full'
  return cached
}

const subscribe = () => () => {}
/** Hydration-safe: the server and first client render always see "poster". */
export const useTier = (): Tier => useSyncExternalStore(subscribe, detectTier, () => 'poster')
