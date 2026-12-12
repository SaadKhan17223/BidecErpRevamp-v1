'use client'

import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

import type { Tier } from '../quality'
import { Pathways } from './Pathways'
import { ContactShadow, easeInOut, seeded, Slab } from './shared'

const COUNT = 7

/**
 * Fragmented → connected. `progress` (0–1, driven by scroll) moves seven
 * scattered, misaligned department slabs onto one grid, then draws the
 * pathways that connect them.
 */
export default function Fragmented({ progress, tier }: { progress: { current: number }; tier: Tier }) {
  const slabs = useRef<Array<THREE.Group | null>>([])
  const group = useRef<THREE.Group>(null)
  const reveal = useRef(0)
  const smooth = useRef(0)

  const states = useMemo(() => {
    const rnd = seeded(7)
    return Array.from({ length: COUNT }, (_, i) => {
      const angle = (i / COUNT) * Math.PI * 2 + rnd() * 0.6
      const radius = 4.5 + rnd() * 2.5
      return {
        from: { pos: new THREE.Vector3(Math.cos(angle) * radius, rnd() * 3.5 - 0.5, Math.sin(angle) * radius), rot: new THREE.Euler(rnd() * 0.9 - 0.45, rnd() * Math.PI, rnd() * 0.6 - 0.3) },
        to: { pos: new THREE.Vector3(0, i * 0.72, 0), rot: new THREE.Euler(0, 0, 0) },
        size: [4.4, 0.14, 3] as [number, number, number],
      }
    })
  }, [])

  const routes = useMemo(() => {
    const p = (lvl: number, x: number, z: number) => new THREE.Vector3(x, lvl * 0.72 + 0.09, z)
    return [
      [p(0, -1.9, 1.2), p(2, -1.6, 1.3), p(4, -1.9, 0.4), p(6, -1.2, 1.2)],
      [p(1, 1.9, -1.2), p(3, 1.7, -0.4), p(5, 1.9, -1.2)],
      [p(0, 1.2, 1.3), p(3, 0, 1.4), p(6, 1.5, 1.1)],
    ]
  }, [])

  const tmpQ = useMemo(() => new THREE.Quaternion(), [])
  const qa = useMemo(() => new THREE.Quaternion(), [])
  const qb = useMemo(() => new THREE.Quaternion(), [])

  useFrame((_, delta) => {
    // Ease toward the scroll position so fast scrolling still looks continuous.
    smooth.current += (progress.current - smooth.current) * Math.min(1, delta * 6)
    const p = smooth.current
    states.forEach((s, i) => {
      const g = slabs.current[i]
      if (!g) return
      const local = easeInOut((p * 1.35 - i * 0.05) / 1.0)
      g.position.lerpVectors(s.from.pos, s.to.pos, local)
      qa.setFromEuler(s.from.rot)
      qb.setFromEuler(s.to.rot)
      tmpQ.slerpQuaternions(qa, qb, local)
      g.quaternion.copy(tmpQ)
    })
    reveal.current = Math.max(0, Math.min(1, (p - 0.62) / 0.33))
    if (group.current) group.current.rotation.y = -0.5 + p * 0.9
  })

  return (
    <>
      <hemisphereLight args={['#ffffff', '#dfe3dc', 2.2]} />
      <directionalLight position={[6, 10, 4]} intensity={1.1} />
      <group ref={group} position={[0, -1.8, 0]}>
        {states.map((s, i) => (
          <group key={i} ref={(g) => { slabs.current[i] = g }}>
            <Slab size={s.size} edgeOpacity={0.65} />
          </group>
        ))}
        <Pathways routes={routes} reveal={reveal} pulses={tier === 'full' ? 2 : 1} />
        <ContactShadow radius={5} opacity={0.18} y={-0.15} />
      </group>
    </>
  )
}
