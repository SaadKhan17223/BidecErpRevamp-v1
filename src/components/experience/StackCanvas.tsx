'use client'

import { Canvas } from '@react-three/fiber'

import { DataStack } from './scenes/DataStack'

/** The hero's data stack in its own canvas (loaded on demand, never on the server). */
export default function StackCanvas({ lite, onReady }: { lite: boolean; onReady?: () => void }) {
  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 4.4, 8.2], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => requestAnimationFrame(() => onReady?.())}
      style={{ position: 'absolute', inset: 0 }}
    >
      <DataStack lite={lite} />
    </Canvas>
  )
}
