'use client'

import { Canvas } from '@react-three/fiber'
import type { MutableRefObject } from 'react'

import { Ecosystem, type EcoTheme } from './scenes/Ecosystem'

/** The ecosystem scene in its own canvas (loaded on demand, never on the server). */
export default function EcosystemCanvas({
  progress,
  theme,
  lite,
  interactive,
  offsetX,
  offsetY,
  distance,
  onReady,
}: {
  progress: MutableRefObject<number>
  theme: EcoTheme
  lite: boolean
  interactive?: boolean
  offsetX?: number
  offsetY?: number
  distance?: number
  onReady?: () => void
}) {
  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 15.5], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => requestAnimationFrame(() => onReady?.())}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Ecosystem progress={progress} theme={theme} lite={lite} interactive={interactive} offsetX={offsetX} offsetY={offsetY} distance={distance} />
    </Canvas>
  )
}
