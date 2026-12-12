'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense, type ReactNode } from 'react'

import { cx } from '@/lib/cx'

/** The WebGL canvas. Loaded on demand so three.js never weighs on first paint. */
export default function CanvasHost({ running, ready, onReady, dpr, children }: { running: boolean; ready: boolean; onReady: () => void; dpr: [number, number]; children: ReactNode }) {
  return (
    <Canvas
      className={cx('!absolute inset-0 transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}
      frameloop={running ? 'always' : 'never'}
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 32, near: 0.1, far: 200, position: [10, 8, 12] }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  )
}
