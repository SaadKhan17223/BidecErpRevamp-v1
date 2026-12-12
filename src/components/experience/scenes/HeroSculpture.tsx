'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

import type { Tier } from '../quality'
import { Pathways } from './Pathways'
import { ContactShadow, easeInOut, easeOutCubic, Slab } from './shared'

const LEVELS = 6
const GAP = 0.95
const INTRO = 2.4 // seconds: plan view → elevation, slabs rise into place

/**
 * Hero: "the connected enterprise". Six department floors stacked into one
 * structure, held by four columns and joined by data pathways. On load the
 * camera moves from a plan view to an elevation while the floors rise.
 */
export default function HeroSculpture({ tier }: { tier: Tier }) {
  const group = useRef<THREE.Group>(null)
  const slabs = useRef<Array<THREE.Group | null>>([])
  const reveal = useRef(0)
  const { camera, pointer } = useThree()
  const start = useRef<number | null>(null)

  const layout = useMemo(
    () =>
      Array.from({ length: LEVELS }, (_, i) => ({
        y: i * GAP,
        rot: (i - LEVELS / 2) * 0.07,
        x: Math.sin(i * 1.3) * 0.35,
        z: Math.cos(i * 1.1) * 0.25,
        size: [5.2 - (i % 2) * 0.6, 0.16, 3.6 + (i % 3) * 0.3] as [number, number, number],
      })),
    [],
  )

  const routes = useMemo(() => {
    const p = (lvl: number, x: number, z: number) => new THREE.Vector3(layout[lvl].x + x, layout[lvl].y + 0.1, layout[lvl].z + z)
    return [
      [p(0, -2.2, 1.4), p(1, -1.4, 1.6), p(2, -2, 0.6), p(4, -1.6, 1.2), p(5, -0.4, 1.3)],
      [p(0, 2.2, -1.2), p(2, 2.3, -0.6), p(3, 1.2, -1.6), p(5, 2, -0.8)],
      [p(1, 0.4, -1.6), p(2, 0, 1.6), p(3, -1.2, 0.2), p(4, 0.8, 1.4)],
      ...(tier === 'full' ? [[p(0, 0, 0), p(1, 1.8, 0.6), p(3, 2.1, 1.2), p(4, -0.6, -1.4)]] : []),
    ]
  }, [layout, tier])

  const from = useMemo(() => new THREE.Vector3(0.01, 17, 0.6), [])
  const to = useMemo(() => new THREE.Vector3(12.5, 7.6, 14.5), [])
  const target = useMemo(() => new THREE.Vector3(0, 2.2, 0), [])

  useFrame(({ clock }, delta) => {
    if (start.current === null) start.current = clock.getElapsedTime()
    const t = (clock.getElapsedTime() - start.current) / INTRO
    const k = easeInOut(t)
    camera.position.lerpVectors(from, to, k)
    camera.lookAt(target)

    slabs.current.forEach((s, i) => {
      if (!s) return
      const local = easeOutCubic(t * 1.4 - i * 0.08)
      s.position.y = layout[i].y * local
      s.rotation.y = layout[i].rot * local
    })
    reveal.current = Math.max(0, Math.min(1, (t - 0.65) * 1.6))

    if (group.current) {
      // Pointer parallax plus a very slow idle turn once the intro is over.
      const idle = t > 1 ? (clock.getElapsedTime() - start.current - INTRO) * 0.035 : 0
      const targetY = idle + pointer.x * 0.18
      group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 2.5)
      group.current.rotation.x += (-pointer.y * 0.05 - group.current.rotation.x) * Math.min(1, delta * 2.5)
    }
  })

  const columnHeight = (LEVELS - 1) * GAP + 0.6
  return (
    <>
      <hemisphereLight args={['#ffffff', '#dfe3dc', 2.2]} />
      <directionalLight position={[6, 10, 4]} intensity={1.2} />
      <group ref={group}>
        {layout.map((l, i) => (
          <group key={i} ref={(g) => { slabs.current[i] = g }} position={[l.x, 0, l.z]}>
            <Slab size={l.size} accent={i === LEVELS - 1} edgeOpacity={0.6} />
          </group>
        ))}
        {[[-1.9, -1.3], [1.9, -1.3], [-1.9, 1.3], [1.9, 1.3]].map(([x, z], i) => (
          <mesh key={i} position={[x, columnHeight / 2 - 0.2, z]}>
            <boxGeometry args={[0.035, columnHeight, 0.035]} />
            <meshBasicMaterial color="#202522" transparent opacity={0.7} />
          </mesh>
        ))}
        <Pathways routes={routes} reveal={reveal} pulses={tier === 'full' ? 2 : 1} />
        <ContactShadow radius={5.5} opacity={0.2} y={-0.12} />
      </group>
    </>
  )
}
