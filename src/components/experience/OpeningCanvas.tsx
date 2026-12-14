'use client'

import { Canvas } from '@react-three/fiber'
import type { MutableRefObject } from 'react'

import { OpeningScene } from './scenes/OpeningScene'

/** The opening film's canvas (loaded on demand, never on the server). */
export default function OpeningCanvas({ clock, lite, onReady }: { clock: MutableRefObject<number>; lite: boolean; onReady?: () => void }) {
  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 9.5], fov: 40, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor('#0e1311')
        requestAnimationFrame(() => onReady?.())
      }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <OpeningScene clock={clock} lite={lite} />
    </Canvas>
  )
}
