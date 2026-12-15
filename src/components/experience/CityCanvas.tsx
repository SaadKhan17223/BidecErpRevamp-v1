'use client'

import { Canvas } from '@react-three/fiber'

import { OperationsCity } from './scenes/OperationsCity'

/** The hero's city in its own canvas (loaded on demand, never on the server). */
export default function CityCanvas({ lite, onReady }: { lite: boolean; onReady?: () => void }) {
  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 9, 0.01], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => requestAnimationFrame(() => onReady?.())}
      style={{ position: 'absolute', inset: 0 }}
    >
      <OperationsCity lite={lite} />
    </Canvas>
  )
}
