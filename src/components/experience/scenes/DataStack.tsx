'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * The homepage hero's 3D: the business as a stack of glass layers, each one a
 * live view of a department (finance, sales, projects, inventory, people),
 * with data rising through one shared core. The pointer tilts the stack; the
 * layer under it lifts and brightens. Different from the opening film's ring.
 */
export const LAYERS = [
  { name: 'Insights', sub: 'ONE REPORT', kind: 'line' },
  { name: 'Finance', sub: 'LEDGER', kind: 'bars' },
  { name: 'Sales & CRM', sub: 'PIPELINE', kind: 'funnel' },
  { name: 'Projects', sub: 'SCHEDULE', kind: 'gantt' },
  { name: 'Inventory', sub: 'STOCK', kind: 'grid' },
] as const

function layerTexture(l: (typeof LAYERS)[number], i: number) {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 640
  const g = c.getContext('2d')!
  g.fillStyle = 'rgba(255,255,255,0.9)'
  g.beginPath()
  g.roundRect(8, 8, 1008, 624, 44)
  g.fill()
  g.strokeStyle = 'rgba(102,144,124,0.55)'
  g.lineWidth = 4
  g.stroke()
  g.fillStyle = '#66907c'
  g.beginPath()
  g.arc(70, 74, 14, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = '#5f6764'
  g.font = '500 30px "IBM Plex Mono", ui-monospace, monospace'
  g.fillText(l.sub, 100, 84)
  g.fillStyle = '#202522'
  g.font = '600 64px Manrope, system-ui, sans-serif'
  g.fillText(l.name, 56, 170)
  // a small, distinct drawing per layer
  const ox = 56
  const oy = 230
  const W = 900
  const H = 340
  g.lineWidth = 6
  g.lineCap = 'round'
  if (l.kind === 'bars') {
    ;[0.45, 0.7, 0.55, 0.85, 0.6, 0.95, 0.75].forEach((v, k) => {
      g.fillStyle = k === 5 ? '#b48f4c' : '#9fbcae'
      g.beginPath()
      g.roundRect(ox + k * 128, oy + H - v * H, 84, v * H, 12)
      g.fill()
    })
  } else if (l.kind === 'line') {
    g.strokeStyle = '#66907c'
    g.beginPath()
    ;[0.2, 0.35, 0.3, 0.5, 0.48, 0.7, 0.66, 0.88].forEach((v, k) => {
      const x = ox + (k / 7) * W
      const y = oy + H - v * H
      if (k) g.lineTo(x, y)
      else g.moveTo(x, y)
    })
    g.stroke()
    g.fillStyle = '#b48f4c'
    g.beginPath()
    g.arc(ox + W, oy + H - 0.88 * H, 16, 0, Math.PI * 2)
    g.fill()
  } else if (l.kind === 'funnel') {
    ;[1, 0.78, 0.56, 0.36].forEach((v, k) => {
      g.fillStyle = k === 3 ? '#b48f4c' : `rgba(102,144,124,${0.35 + k * 0.15})`
      const w = W * v
      g.beginPath()
      g.roundRect(ox + (W - w) / 2, oy + k * 88, w, 66, 18)
      g.fill()
    })
  } else if (l.kind === 'gantt') {
    ;[
      [0, 0.35],
      [0.2, 0.55],
      [0.45, 0.75],
      [0.6, 0.95],
    ].forEach(([a, b], k) => {
      g.fillStyle = k === 2 ? '#b48f4c' : '#9fbcae'
      g.beginPath()
      g.roundRect(ox + a! * W, oy + k * 86, (b! - a!) * W, 54, 14)
      g.fill()
    })
  } else {
    for (let r = 0; r < 3; r++)
      for (let k = 0; k < 8; k++) {
        g.fillStyle = (r * 8 + k) % 5 === 0 ? '#b48f4c' : (r + k) % 2 ? '#cfdcd5' : '#9fbcae'
        g.beginPath()
        g.roundRect(ox + k * 114, oy + r * 114, 92, 92, 14)
        g.fill()
      }
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  void i
  return tex
}

export function DataStack({ lite = false }: { lite?: boolean }) {
  const group = useRef<THREE.Group>(null)
  const layers = useRef<Array<THREE.Group | null>>([])
  const core = useRef<THREE.Mesh>(null)
  const [hover, setHover] = useState<number | null>(null)
  const { pointer } = useThree()
  const textures = useMemo(() => LAYERS.map((l, i) => layerTexture(l, i)), [])
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures])

  const GAP = 1.05
  const N = LAYERS.length
  const COUNT = lite ? 40 : 110
  const dots = useRef<THREE.InstancedMesh>(null)
  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, k) => {
        const a = Math.sin(k * 12.9898) * 43758.5453
        const b = Math.sin(k * 78.233) * 12345.678
        const r1 = a - Math.floor(a)
        const r2 = b - Math.floor(b)
        return { angle: r1 * Math.PI * 2, radius: 0.2 + r2 * 0.55, speed: 0.35 + r1 * 0.5, phase: r2 }
      }),
    [COUNT],
  )
  const tmp = useMemo(() => new THREE.Object3D(), [])
  const top = ((N - 1) * GAP) / 2

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      const tx = pointer.y * -0.1
      const ty = 0.62 + pointer.x * 0.3 + Math.sin(t * 0.25) * 0.05
      group.current.rotation.x += (tx - group.current.rotation.x) * Math.min(1, dt * 3)
      group.current.rotation.y += (ty - group.current.rotation.y) * Math.min(1, dt * 3)
    }
    layers.current.forEach((g, i) => {
      if (!g) return
      const base = i * GAP - top
      const lift = hover === i ? 0.32 : 0
      const breathe = Math.sin(t * 0.8 + i * 0.9) * 0.05
      g.position.y += (base + lift + breathe - g.position.y) * Math.min(1, dt * 6)
    })
    if (core.current) {
      const m = core.current.material as THREE.MeshStandardMaterial
      m.emissiveIntensity = 0.6 + Math.sin(t * 2) * 0.2
    }
    if (dots.current) {
      const span = N * GAP + 0.6
      seeds.forEach((s, k) => {
        const p = (s.phase + t * s.speed * 0.25) % 1
        const a = s.angle + t * 0.4
        tmp.position.set(Math.cos(a) * s.radius, -span / 2 + p * span, Math.sin(a) * s.radius)
        tmp.scale.setScalar(0.035 * Math.sin(p * Math.PI))
        tmp.updateMatrix()
        dots.current!.setMatrixAt(k, tmp.matrix)
      })
      dots.current.instanceMatrix.needsUpdate = true
    }
    const aspect = state.size.width / Math.max(1, state.size.height)
    const k = Math.max(1, 1.25 / aspect)
    state.camera.position.set(0, 4.4 * k, 9.4 * k)
    state.camera.lookAt(0, -0.2, 0)
  })

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 6, 5]} intensity={1.1} />
      <pointLight position={[0, 0, 0]} intensity={4} distance={6} color="#9fd0b8" />
      <group ref={group}>
        <mesh ref={core}>
          <cylinderGeometry args={[0.09, 0.09, N * GAP + 0.6, 24]} />
          <meshStandardMaterial color="#9fd0b8" emissive="#66907c" emissiveIntensity={0.6} transparent opacity={0.85} />
        </mesh>
        <instancedMesh ref={dots} args={[undefined, undefined, COUNT]} frustumCulled={false}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color="#b48f4c" toneMapped={false} />
        </instancedMesh>
        {LAYERS.map((l, i) => (
          <group
            key={l.name}
            ref={(el) => {
              layers.current[i] = el
            }}
            position={[0, i * GAP - top, 0]}
            onPointerOver={(e) => (e.stopPropagation(), setHover(i))}
            onPointerOut={() => setHover((h) => (h === i ? null : h))}
          >
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <boxGeometry args={[3.2, 2, 0.06]} />
              <meshStandardMaterial color="#ffffff" transparent opacity={hover === i ? 0.95 : 0.72} roughness={0.2} metalness={0.05} emissive="#66907c" emissiveIntensity={hover === i ? 0.12 : 0} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.032, 0]}>
              <planeGeometry args={[3.2, 2]} />
              <meshBasicMaterial map={textures[i]} transparent toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  )
}
