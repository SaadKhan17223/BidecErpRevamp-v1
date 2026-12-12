'use client'

import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

import { COLORS } from './shared'

/**
 * Data pathways between points: thin tubes with small pulses travelling along
 * them. `reveal` (0–1) draws the pathways in; pulses appear once revealed.
 */
export function Pathways({ routes, reveal = 1, pulses = 2, speed = 0.12, dark = false }: { routes: THREE.Vector3[][]; reveal?: number | { current: number }; pulses?: number; speed?: number; dark?: boolean }) {
  const curves = useMemo(() => routes.map((pts) => new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.2)), [routes])
  const tubes = useMemo(() => curves.map((c) => new THREE.TubeGeometry(c, 64, 0.018, 6, false)), [curves])
  const tubeRefs = useRef<Array<THREE.Mesh | null>>([])
  const pulseRefs = useRef<Array<THREE.Mesh | null>>([])

  useFrame(({ clock }) => {
    const r = typeof reveal === 'number' ? reveal : reveal.current
    tubes.forEach((tube, i) => {
      const mesh = tubeRefs.current[i]
      if (!mesh) return
      // Draw each tube progressively by limiting its index range.
      const count = tube.index!.count
      const local = Math.min(Math.max(r * 1.25 - i * (0.25 / Math.max(tubes.length, 1)), 0), 1)
      mesh.geometry.setDrawRange(0, Math.floor((count * local) / 6) * 6)
    })
    const time = clock.getElapsedTime()
    curves.forEach((curve, i) => {
      for (let p = 0; p < pulses; p++) {
        const mesh = pulseRefs.current[i * pulses + p]
        if (!mesh) continue
        const u = (time * speed + p / pulses + i * 0.17) % 1
        mesh.position.copy(curve.getPointAt(u))
        mesh.visible = r > 0.98
      }
    })
  })

  return (
    <group>
      {tubes.map((geo, i) => (
        <mesh key={`t${i}`} geometry={geo} ref={(m) => { tubeRefs.current[i] = m }}>
          <meshBasicMaterial color={dark ? COLORS.accent : COLORS.ink} transparent opacity={dark ? 0.9 : 0.55} />
        </mesh>
      ))}
      {curves.flatMap((_, i) =>
        Array.from({ length: pulses }, (_, p) => (
          <mesh key={`p${i}-${p}`} ref={(m) => { pulseRefs.current[i * pulses + p] = m }}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshBasicMaterial color={COLORS.champagne} />
          </mesh>
        )),
      )}
    </group>
  )
}
