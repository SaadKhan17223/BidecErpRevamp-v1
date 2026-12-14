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
  g.font = '600 88px Manrope, system-ui, sans-serif'
  g.fillText(l.name, 56, 186)
  // a small, distinct drawing per layer
  const ox = 56
  const oy = 250
  const W = 900
  const H = 320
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

const GLOW_VERT = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`
const GLOW_FRAG = /* glsl */ `
uniform vec3 uColor; uniform float uStrength; varying vec2 vUv;
void main(){ float d = length(vUv - 0.5) * 2.0; gl_FragColor = vec4(uColor, pow(max(1.0 - d, 0.0), 2.2) * uStrength); }`

/* Motes of light drifting up through the night around the stack. */
const MOTE_VERT = /* glsl */ `
attribute float aSeed;
uniform float uTime, uSize, uPixelRatio, uSpan;
varying float vSeed; varying float vLife;
void main(){
  vec3 p = position;
  float life = fract(aSeed * 7.13 + uTime * (0.02 + aSeed * 0.03));
  p.y = -uSpan * 0.5 + life * uSpan;
  p.x += sin(uTime * 0.3 + aSeed * 20.0) * 0.25;
  p.z += cos(uTime * 0.25 + aSeed * 13.0) * 0.25;
  vSeed = aSeed; vLife = life;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uSize * uPixelRatio * (0.4 + aSeed) / -mv.z;
  gl_Position = projectionMatrix * mv;
}`
const MOTE_FRAG = /* glsl */ `
varying float vSeed; varying float vLife;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * sin(vLife * 3.14159) * (0.25 + vSeed * 0.6);
  vec3 c = mix(vec3(0.62, 0.82, 0.72), vec3(0.89, 0.81, 0.62), step(0.72, vSeed));
  gl_FragColor = vec4(c, a);
}`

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
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(3.2, 2, 0.06)), [])
  const edgeMats = useRef<Array<THREE.LineBasicMaterial | null>>([])
  const pulse = useRef<THREE.Mesh>(null)
  const motesRef = useRef<THREE.Points>(null)
  const floorMat = useMemo(
    () => new THREE.ShaderMaterial({ vertexShader: GLOW_VERT, fragmentShader: GLOW_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uColor: { value: new THREE.Color('#66907c') }, uStrength: { value: 0.75 } } }),
    [],
  )
  const MOTES = lite ? 70 : 180
  const motes = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(MOTES * 3)
    const seed = new Float32Array(MOTES)
    for (let k = 0; k < MOTES; k++) {
      const r1 = Math.abs(Math.sin(k * 91.7) * 4375.85) % 1
      const r2 = Math.abs(Math.sin(k * 17.3) * 9821.13) % 1
      const a = r1 * Math.PI * 2
      const rad = 1.4 + r2 * 3.4
      pos.set([Math.cos(a) * rad, 0, Math.sin(a) * rad - 0.5], k * 3)
      seed[k] = (r1 + r2 * 0.37) % 1
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    const mat = new THREE.ShaderMaterial({
      vertexShader: MOTE_VERT,
      fragmentShader: MOTE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uSize: { value: 26 }, uPixelRatio: { value: 1.5 }, uSpan: { value: 7 } },
    })
    return new THREE.Points(geo, mat)
  }, [MOTES])
  useEffect(() => () => {
    edges.dispose()
    floorMat.dispose()
    motes.geometry.dispose()
    ;(motes.material as THREE.Material).dispose()
  }, [edges, floorMat, motes])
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
    // a pulse of data climbs the core; each layer's outline lights as it passes
    const span = N * GAP + 0.6
    const py = -span / 2 + ((t * 0.32) % 1) * span
    if (pulse.current) pulse.current.position.y = py
    edgeMats.current.forEach((m, i) => {
      if (!m) return
      const d = Math.abs(py - (i * GAP - top))
      m.opacity = (hover === i ? 0.9 : 0.28) + Math.exp(-d * 5) * 0.7
    })
    const mm = motesRef.current?.material as THREE.ShaderMaterial | undefined
    if (mm) mm.uniforms.uTime!.value = t
    if (core.current) {
      const m = core.current.material as THREE.MeshStandardMaterial
      m.emissiveIntensity = 0.6 + Math.sin(t * 2) * 0.2
    }
    if (dots.current) {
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
    state.camera.position.set(0, 4.1 * k, 8.6 * k)
    state.camera.lookAt(0, -0.2, 0)
  })

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <pointLight position={[0, 0, 0]} intensity={6} distance={7} color="#9fd0b8" />
      <primitive ref={motesRef} object={motes} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -top - 0.75, 0]} material={floorMat}>
        <planeGeometry args={[9, 9]} />
      </mesh>
      <group ref={group}>
        <mesh ref={pulse}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshBasicMaterial color="#e3cf9e" toneMapped={false} />
        </mesh>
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
              <meshStandardMaterial color="#ffffff" transparent opacity={hover === i ? 0.97 : 0.86} roughness={0.2} metalness={0.05} emissive="#66907c" emissiveIntensity={hover === i ? 0.12 : 0} />
            </mesh>
            <lineSegments rotation={[-Math.PI / 2, 0, 0]} geometry={edges}>
              <lineBasicMaterial
                ref={(m) => {
                  edgeMats.current[i] = m
                }}
                color="#9fd0b8"
                transparent
                opacity={0.3}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
              />
            </lineSegments>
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
