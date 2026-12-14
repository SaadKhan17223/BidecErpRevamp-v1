'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import * as THREE from 'three'

/**
 * The ERP ecosystem: business departments that start scattered and unlinked,
 * then connect to one core, line up around it and exchange data.
 *
 * `progress` (a ref, 0 to 1) is the story: 0 scattered, ~0.45 linked,
 * ~0.75 assembled, 1 settled. The opening film drives it by time; the hero
 * holds it at 1 and lets the pointer tilt the system and light a department.
 */
export const DEPARTMENTS = ['Finance', 'Inventory', 'HR', 'Projects', 'Sales & CRM', 'Procurement', 'Manufacturing', 'Real estate'] as const

export type EcoTheme = 'dark' | 'light'
const PALETTE = {
  dark: { face: '#202824', edge: '#7fae98', text: '#f2f1ea', sub: '#9fb3a8', core: '#7fae98', glow: '#9fd0b8', particle: '#e3cf9e', link: '#5f8a76' },
  light: { face: '#ffffff', edge: '#66907c', text: '#202522', sub: '#5f6764', core: '#66907c', glow: '#8cc2a8', particle: '#b48f4c', link: '#9fbcae' },
} as const

/** A seeded random in 0..1 (pure, so the scene is the same on every render). */
const rand = (k: number) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** A seeded spread, so the scattered start is the same on every visit. */
function scattered(i: number): THREE.Vector3 {
  const s = Math.sin(i * 91.7) * 43758.5453
  const r = s - Math.floor(s)
  const s2 = Math.sin(i * 12.9 + 4.1) * 23421.631
  const r2 = s2 - Math.floor(s2)
  const x = (i % 2 === 0 ? -1 : 1) * (2.6 + r * 4.6)
  const y = (r2 - 0.5) * 6.2
  const z = -3.5 + r * 4
  return new THREE.Vector3(x, y, z)
}

function ringPos(i: number, n: number, radius: number): THREE.Vector3 {
  const a = (i / n) * Math.PI * 2 + Math.PI / 2
  return new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius * 0.62, Math.sin(a) * radius * 0.25)
}

function labelTexture(text: string, sub: string, p: (typeof PALETTE)[EcoTheme]) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 256
  const g = c.getContext('2d')!
  g.fillStyle = p.face
  g.fillRect(0, 0, 512, 256)
  g.strokeStyle = p.edge
  g.lineWidth = 6
  g.strokeRect(3, 3, 506, 250)
  g.fillStyle = p.edge
  g.beginPath()
  g.arc(56, 72, 14, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = p.text
  g.font = '600 62px Manrope, system-ui, sans-serif'
  g.textBaseline = 'middle'
  g.fillText(text, 40, 150)
  g.fillStyle = p.sub
  g.font = '500 30px "IBM Plex Mono", ui-monospace, monospace'
  g.fillText(sub, 90, 74)
  const tex = new THREE.CanvasTexture(c)
  tex.anisotropy = 4
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

const SUBS = ['LEDGER', 'STOCK', 'PEOPLE', 'DELIVERY', 'PIPELINE', 'SUPPLY', 'PRODUCTION', 'PROPERTY']

type Props = {
  progress: MutableRefObject<number>
  theme?: EcoTheme
  lite?: boolean
  interactive?: boolean
  /** Shift the whole system sideways (the hero leaves room for its words). */
  offsetX?: number
  offsetY?: number
  /** Camera distance multiplier. */
  distance?: number
}

export function Ecosystem({ progress, theme = 'dark', lite = false, interactive = false, offsetX = 0, offsetY = 0, distance = 1 }: Props) {
  const pal = PALETTE[theme]
  const n = DEPARTMENTS.length
  const group = useRef<THREE.Group>(null)
  const nodes = useRef<Array<THREE.Group | null>>([])
  const core = useRef<THREE.Group>(null)
  const coreGlow = useRef<THREE.MeshStandardMaterial>(null)
  const [hover, setHover] = useState<number | null>(null)
  const { pointer } = useThree()

  const starts = useMemo(() => DEPARTMENTS.map((_, i) => scattered(i)), [])
  const spins = useMemo(() => DEPARTMENTS.map((_, i) => new THREE.Euler((i % 3) * 0.4 - 0.4, (i % 4) * 0.5 - 0.7, (i % 2) * 0.3)), [])
  const textures = useMemo(() => DEPARTMENTS.map((d, i) => labelTexture(d, SUBS[i]!, pal)), [pal])
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures])

  // links: one curve per department, node to core, redrawn as nodes move
  const SEG = 40
  const links = useMemo(
    () =>
      DEPARTMENTS.map(() => {
        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((SEG + 1) * 3), 3))
        const mat = new THREE.LineBasicMaterial({ color: pal.link, transparent: true, opacity: 0 })
        return new THREE.Line(geo, mat)
      }),
    [pal],
  )
  const curves = useMemo(() => DEPARTMENTS.map(() => new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3())), [])

  // data particles riding the links
  const PER = lite ? 5 : 12
  const particles = useRef<THREE.InstancedMesh>(null)
  const seeds = useMemo(() => Array.from({ length: n * PER }, (_, k) => ({ node: Math.floor(k / PER), t: (k % PER) / PER + rand(k) * 0.05, speed: 0.16 + rand(k + 999) * 0.1, out: k % 3 === 0 })), [n, PER])
  // the scattered start: loose fragments drifting with nowhere to go
  const DUST = lite ? 40 : 110
  const dust = useRef<THREE.InstancedMesh>(null)
  const dustSeeds = useMemo(() => Array.from({ length: DUST }, (_, k) => ({ p: new THREE.Vector3((rand(k * 3) - 0.5) * 18, (rand(k * 3 + 1) - 0.5) * 10, (rand(k * 3 + 2) - 0.5) * 8), v: new THREE.Vector3((rand(k * 7) - 0.5) * 0.6, (rand(k * 7 + 1) - 0.5) * 0.4, (rand(k * 7 + 2) - 0.5) * 0.3) })), [DUST])

  const tmp = useMemo(() => new THREE.Object3D(), [])
  const pos = useMemo(() => new THREE.Vector3(), [])
  const ctrl = useMemo(() => new THREE.Vector3(), [])
  const origin = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, dt) => {
    const p = progress.current
    const t = state.clock.elapsedTime
    const assemble = smooth(0.22, 0.72, p)
    const linked = smooth(0.3, 0.62, p)
    const lit = smooth(0.55, 0.9, p)

    // the whole system turns slowly once assembled; the pointer tilts it in the hero
    if (group.current) {
      const targetX = interactive ? pointer.y * -0.18 : 0
      const targetY = interactive ? pointer.x * 0.32 : 0
      group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, dt * 3)
      group.current.rotation.y += (targetY + Math.sin(t * 0.15) * 0.08 * lit - group.current.rotation.y) * Math.min(1, dt * 3)
    }
    const orbit = t * 0.06 * lit
    // narrow screens: the ring narrows rather than the whole system shrinking
    const aspect = state.size.width / Math.max(1, state.size.height)
    const squeeze = Math.min(1, Math.max(0.55, aspect / 1.25))

    nodes.current.forEach((g, i) => {
      if (!g) return
      const ring = ringPos(i, n, 4.3)
      const a = (i / n) * Math.PI * 2 + Math.PI / 2 + orbit
      ring.set(Math.cos(a) * 4.3 * squeeze, Math.sin(a) * 4.3 * 0.62, Math.sin(a) * 4.3 * 0.25)
      const drift = (1 - assemble) * 0.35
      pos.copy(starts[i]!)
      pos.x *= squeeze
      pos.lerp(ring, assemble)
      pos.x += Math.sin(t * 0.7 + i) * drift
      pos.y += Math.cos(t * 0.5 + i * 2) * drift
      g.position.copy(pos)
      const sp = spins[i]!
      g.rotation.set(sp.x * (1 - assemble), sp.y * (1 - assemble), sp.z * (1 - assemble))
      const s = (hover === i ? 1.12 : 1) * (0.86 + 0.14 * assemble)
      g.scale.lerp(new THREE.Vector3(s, s, s), Math.min(1, dt * 8))
      // its link to the core
      const curve = curves[i]!
      curve.v0.copy(pos)
      ctrl.copy(pos).multiplyScalar(0.5)
      ctrl.z += 1.6
      curve.v1.copy(ctrl)
      curve.v2.copy(origin)
      const line = links[i]!
      const arr = (line.geometry.getAttribute('position') as THREE.BufferAttribute).array as Float32Array
      for (let k = 0; k <= SEG; k++) {
        curve.getPoint(k / SEG, tmp.position)
        arr[k * 3] = tmp.position.x
        arr[k * 3 + 1] = tmp.position.y
        arr[k * 3 + 2] = tmp.position.z
      }
      line.geometry.getAttribute('position').needsUpdate = true
      line.geometry.setDrawRange(0, Math.max(0, Math.floor((SEG + 1) * linked)))
      ;(line.material as THREE.LineBasicMaterial).opacity = (hover === null || hover === i ? 0.85 : 0.35) * linked
    })

    if (core.current) {
      const s = 0.25 + 0.75 * lit
      core.current.scale.setScalar(s)
      core.current.rotation.y += dt * (0.25 + lit * 0.35)
      core.current.rotation.x = Math.sin(t * 0.3) * 0.2
    }
    if (coreGlow.current) coreGlow.current.emissiveIntensity = 0.15 + lit * (0.9 + Math.sin(t * 2.2) * 0.15)

    if (particles.current) {
      seeds.forEach((s, k) => {
        const phase = (s.t + t * s.speed * (hover === s.node ? 1.8 : 1)) % 1
        const u = s.out ? 1 - phase : phase
        curves[s.node]!.getPoint(u, tmp.position)
        const vis = linked > 0.6 ? 1 : 0
        tmp.scale.setScalar(vis * (0.03 + 0.025 * Math.sin(u * Math.PI)))
        tmp.updateMatrix()
        particles.current!.setMatrixAt(k, tmp.matrix)
      })
      particles.current.instanceMatrix.needsUpdate = true
    }
    if (dust.current) {
      const chaos = 1 - assemble
      dustSeeds.forEach((d, k) => {
        tmp.position.set(d.p.x + Math.sin(t * d.v.x * 2 + k) * 1.2, d.p.y + Math.cos(t * d.v.y * 2 + k) * 0.8, d.p.z).multiplyScalar(1 - 0.7 * assemble)
        tmp.scale.setScalar(0.035 * chaos + 0.012)
        tmp.updateMatrix()
        dust.current!.setMatrixAt(k, tmp.matrix)
      })
      dust.current.instanceMatrix.needsUpdate = true
    }

    // the camera eases in as the system assembles
    const extent = 4.3 * squeeze + 1.15
    const fit = Math.max(1, extent / (0.344 * aspect) / 12.3) * distance
    const z = (15.5 - 3.2 * assemble) * fit
    const cam = state.camera
    cam.position.z += (z - cam.position.z) * Math.min(1, dt * 2)
    cam.lookAt(0, 0, 0)
  })

  return (
    <group position={[offsetX, offsetY, 0]}>
      <ambientLight intensity={theme === 'dark' ? 0.55 : 1.1} />
      <directionalLight position={[4, 6, 8]} intensity={theme === 'dark' ? 1.2 : 1.4} />
      <pointLight position={[0, 0, 2]} intensity={theme === 'dark' ? 6 : 3} distance={9} color={pal.glow} />
      <group ref={group}>
        {links.map((l, i) => (
          <primitive object={l} key={`l${i}`} />
        ))}
        {DEPARTMENTS.map((d, i) => (
          <group
            key={d}
            ref={(el) => {
              nodes.current[i] = el
            }}
            onPointerOver={interactive ? (e) => (e.stopPropagation(), setHover(i)) : undefined}
            onPointerOut={interactive ? () => setHover((h) => (h === i ? null : h)) : undefined}
          >
            <mesh>
              <boxGeometry args={[1.9, 0.95, 0.14]} />
              <meshStandardMaterial color={pal.face} roughness={0.55} metalness={0.05} emissive={pal.edge} emissiveIntensity={hover === i ? 0.35 : 0.02} />
            </mesh>
            <mesh position={[0, 0, 0.071]}>
              <planeGeometry args={[1.9, 0.95]} />
              <meshBasicMaterial map={textures[i]} toneMapped={false} />
            </mesh>
          </group>
        ))}
        <group ref={core}>
          <mesh>
            <icosahedronGeometry args={[1.15, 1]} />
            <meshStandardMaterial color={pal.core} wireframe transparent opacity={0.55} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.62, 32, 32]} />
            <meshStandardMaterial ref={coreGlow} color={pal.core} emissive={pal.glow} emissiveIntensity={0.2} roughness={0.3} />
          </mesh>
        </group>
        <instancedMesh ref={particles} args={[undefined, undefined, n * PER]} frustumCulled={false}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color={pal.particle} toneMapped={false} />
        </instancedMesh>
        <instancedMesh ref={dust} args={[undefined, undefined, DUST]} frustumCulled={false}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color={pal.link} transparent opacity={0.7} />
        </instancedMesh>
      </group>
    </group>
  )
}
