'use client'

import { useMemo } from 'react'
import * as THREE from 'three'

export const COLORS = {
  ink: new THREE.Color('#202522'),
  slab: new THREE.Color('#eef0ea'),
  slabDark: new THREE.Color('#2a332e'),
  accent: new THREE.Color('#729b88'),
  champagne: new THREE.Color('#d8c6a1'),
  paper: new THREE.Color('#f7f7f2'),
}

/** A floor slab: a solid plate with hairline edges, the basic unit of every scene. */
export function Slab({
  size,
  dark = false,
  edgeOpacity = 0.55,
  accent = false,
}: {
  size: [number, number, number]
  dark?: boolean
  edgeOpacity?: number
  accent?: boolean
}) {
  const geometry = useMemo(() => new THREE.BoxGeometry(...size), [size])
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry])
  return (
    <group>
      <mesh geometry={geometry}>
        {/* A little emissive keeps the off-white slabs reading as paper, not grey, on the light canvas. */}
        <meshStandardMaterial color={accent ? COLORS.champagne : dark ? COLORS.slabDark : COLORS.slab} emissive={accent ? COLORS.champagne : COLORS.slab} emissiveIntensity={dark ? 0 : 0.42} roughness={0.9} metalness={0} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={dark ? COLORS.paper : COLORS.ink} transparent opacity={edgeOpacity} />
      </lineSegments>
    </group>
  )
}

/** Soft circular shadow under a structure, without the cost of real-time shadows. */
export function ContactShadow({ radius = 6, opacity = 0.22, y = -0.01 }: { radius?: number; opacity?: number; y?: number }) {
  const texture = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')!
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    grad.addColorStop(0, 'rgba(32,37,34,1)')
    grad.addColorStop(1, 'rgba(32,37,34,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 128, 128)
    return new THREE.CanvasTexture(c)
  }, [])
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={y}>
      <planeGeometry args={[radius * 2, radius * 2]} />
      <meshBasicMaterial map={texture} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  )
}

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3)
export const easeInOut = (t: number) => {
  const x = Math.min(Math.max(t, 0), 1)
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

/** Seeded pseudo-random numbers so scattered layouts are identical on every load. */
export const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}
