'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense, type ReactNode } from 'react'

import { cx } from '@/lib/cx'

/** The WebGL canvas. Loaded on demand so three.js never weighs on first paint. */
export default function CanvasHost({
  running,
  ready,
  onReady,
  dpr,
  children,
  fade = true,
  clear,
}: {
  running: boolean
  ready: boolean
  onReady: () => void
  dpr: [number, number]
  children: ReactNode
  /** Fade the canvas in over its poster (off when the poster stays underneath). */
  fade?: boolean
  /** An opaque clear colour, so a poster kept underneath never shows through. */
  clear?: string
}) {
  return (
    <Canvas
      className={cx('!absolute inset-0', fade && 'transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}
      frameloop={running ? 'always' : 'never'}
      dpr={dpr}
      gl={{ antialias: true, alpha: !clear, powerPreference: 'high-performance' }}
      camera={{ fov: 32, near: 0.1, far: 200, position: [10, 8, 12] }}
      onCreated={({ gl }) => {
        if (clear) gl.setClearColor(clear, 1)
        requestAnimationFrame(onReady)
      }}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  )
}
