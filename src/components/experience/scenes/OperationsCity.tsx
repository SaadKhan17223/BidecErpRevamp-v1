'use client'

import { type ThreeEvent, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { tlDoc } from '@/i18n/builtin'

/**
 * The homepage hero's 3D: the business as a city at night. Every block is a
 * record in one system; five district towers are the departments, and the
 * tall tower in the middle is the ERP core. After the opening film the city
 * rises out of the ground in a ripple from the core; every few seconds a wave
 * of light leaves the core and each block lifts as it passes; packets of data
 * run along the streets into the centre. The pointer is a searchlight: the
 * blocks under it rise and light up. The page scrolling away tips the city
 * into a plan view. All motion runs in the shaders (one draw for the city).
 */
export const DISTRICTS = [
  { name: 'Finance', at: [-3, -2] },
  { name: 'Sales & CRM', at: [3, -3] },
  { name: 'Projects', at: [4, 2] },
  { name: 'Inventory', at: [-1, 4] },
  { name: 'People', at: [-4, 2] },
] as const

const STEP = 0.46
const SIZE = 0.36
const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}

const CITY_VERT = /* glsl */ `
attribute float aH;
attribute float aD;
attribute float aKind;
attribute float aSeed;
uniform float uIntro;
uniform float uClock;
uniform float uRadius;
uniform vec3 uHover;
uniform float uHoverOn;
varying float vY;
varying float vSeed;
varying float vKind;
varying float vLight;
varying vec3 vN;
varying vec3 vW;
void main(){
  vec4 base = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  float rise = smoothstep(0.0, 1.0, (uIntro - aD * 0.16 - aSeed * 0.35) / 1.1);
  float pulseR = mod(uClock * 1.7, uRadius + 4.0) - 1.0;
  float wave = exp(-pow((aD - pulseR) * 1.8, 2.0));
  float hov = uHoverOn * exp(-pow(length(base.xz - uHover.xz) * 1.25, 2.0));
  float h = aH * rise * (1.0 + wave * 0.28 * step(aKind, 0.5)) + hov * 0.7 * rise;
  vec3 p = position;
  p.y *= max(h, 0.002);
  vec4 world = modelMatrix * instanceMatrix * vec4(p, 1.0);
  vY = position.y;
  vKind = aKind;
  vSeed = aSeed;
  vLight = max(wave * rise, hov * 1.2);
  vN = normalize(mat3(modelMatrix) * normal);
  vW = (instanceMatrix * vec4(p, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`

const CITY_FRAG = /* glsl */ `
uniform float uClock;
varying float vY;
varying float vSeed;
varying float vKind;
varying float vLight;
varying vec3 vN;
varying vec3 vW;
float h21(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
void main(){
  vec3 low = vec3(0.03, 0.065, 0.05);
  vec3 high = vec3(0.13, 0.24, 0.19);
  vec3 sage = vec3(0.56, 0.75, 0.66);
  vec3 gold = vec3(0.89, 0.81, 0.62);
  float top = step(0.6, vN.y);
  float side = 1.0 - top;
  float shade = 0.55 + 0.45 * max(dot(normalize(vN), normalize(vec3(0.5, 0.9, 0.35))), 0.0);
  vec3 c = mix(low, high, vY) * shade;
  // lit windows on the sides of the buildings
  vec2 cell = vec2(floor(vW.y * 11.0), floor((vW.x + vW.z) * 9.0));
  float win = step(0.62, fract(vW.y * 11.0)) * step(0.45, fract((vW.x + vW.z) * 9.0));
  float on = step(0.55, h21(cell + vSeed * 17.0));
  float twinkle = 0.6 + 0.4 * sin(uClock * (1.0 + h21(cell) * 2.0) + h21(cell.yx) * 6.28);
  win *= mix(0.25, 1.0, on) * twinkle;
  float district = step(0.5, vKind) * step(vKind, 1.5);
  float core = step(1.5, vKind);
  c += side * win * (0.12 + 0.45 * vLight + 0.25 * district + 0.35 * core) * mix(mix(sage, gold, step(0.8, h21(cell * 1.7))), gold, district);
  // roofs
  vec3 roof = mix(high * 1.2, sage * 0.55, 0.35) + sage * vLight * 0.9;
  roof = mix(roof, gold, district * 0.85);
  roof = mix(roof, vec3(0.97, 0.96, 0.9), core);
  c = mix(c, roof, top);
  // the rising light along the edges as the wave passes
  c += side * sage * vLight * smoothstep(0.4, 1.0, vY) * 0.5;
  gl_FragColor = vec4(c, 1.0);
}`

const GROUND_VERT = /* glsl */ `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`
const GROUND_FRAG = /* glsl */ `
uniform float uClock; uniform float uRadius; uniform float uIntro; uniform float uStep;
varying vec2 vP;
void main(){
  float d = length(vP);
  float edge = smoothstep(uRadius + 1.6, uRadius - 0.6, d);
  float pulseR = mod(uClock * 1.7, uRadius + 4.0) - 1.0;
  float ring = exp(-pow((d - pulseR) * 2.6, 2.0));
  vec2 g = abs(fract(vP / (uStep * 4.0) + 0.5) - 0.5);
  float street = (1.0 - smoothstep(0.0, 0.035, min(g.x, g.y)));
  float intro = smoothstep(0.0, 1.6, uIntro - d * 0.12);
  vec3 sage = vec3(0.56, 0.75, 0.66);
  vec3 c = sage * (street * 0.22 + ring * 0.55 + ring * street * 0.9) + vec3(0.9, 0.8, 0.6) * exp(-d * 1.4) * 0.35;
  float a = edge * intro * clamp(street * 0.35 + ring * 0.6 + exp(-d * 1.2) * 0.5 + 0.12, 0.0, 1.0);
  gl_FragColor = vec4(c, a);
}`

const PACKET_VERT = /* glsl */ `
attribute float aSeed; attribute float aLane; attribute float aAxis;
uniform float uClock; uniform float uRadius; uniform float uPixelRatio; uniform float uIntro;
varying float vA; varying float vSeed;
void main(){
  float s = fract(aSeed * 3.7 + uClock * (0.08 + aSeed * 0.08));
  float sgn = aSeed > 0.5 ? 1.0 : -1.0;
  float along = sgn * uRadius * (1.0 - s);
  vec3 p = aAxis > 0.5 ? vec3(along, 0.07, aLane) : vec3(aLane, 0.07, along);
  vA = sin(s * 3.14159) * smoothstep(1.5, 3.5, uIntro);
  vSeed = aSeed;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (14.0 + aSeed * 10.0) * uPixelRatio / -mv.z;
  gl_Position = projectionMatrix * mv;
}`
const PACKET_FRAG = /* glsl */ `
varying float vA; varying float vSeed;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vA;
  vec3 c = mix(vec3(0.62, 0.86, 0.74), vec3(0.95, 0.84, 0.6), step(0.6, vSeed));
  gl_FragColor = vec4(c, a);
}`

const BEAM_VERT = /* glsl */ `varying float vY; void main(){ vY = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`
const BEAM_FRAG = /* glsl */ `uniform float uClock; uniform float uOn; varying float vY;
void main(){ float a = pow(1.0 - vY, 1.6) * (0.55 + 0.25 * sin(uClock * 3.0 - vY * 12.0)) * uOn; gl_FragColor = vec4(vec3(0.85, 0.95, 0.88), a); }`

/** A department's name on a small dark-glass tag that floats over its tower. */
function tagTexture(english: string) {
  const ar = document.documentElement.lang === 'ar'
  const name = tlDoc(english)
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 128
  const g = c.getContext('2d')!
  // the page's own face, so Arabic tags use the Arabic font
  const face = getComputedStyle(document.body).fontFamily || 'system-ui, sans-serif'
  if (ar) g.direction = 'rtl'
  // the longest names (Arabic runs longer) step down until the tag fits
  let px = 52
  do g.font = `600 ${px}px ${face}`
  while (g.measureText(name).width > 390 && (px -= 2) > 30)
  const w = Math.min(500, g.measureText(name).width + 110)
  const x = (512 - w) / 2
  g.fillStyle = 'rgba(14,28,22,0.82)'
  g.beginPath()
  g.roundRect(x, 14, w, 100, 50)
  g.fill()
  g.strokeStyle = 'rgba(159,208,184,0.55)'
  g.lineWidth = 3
  g.stroke()
  g.fillStyle = '#e3cf9e'
  g.beginPath()
  g.arc(ar ? x + w - 46 : x + 46, 64, 11, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = '#f4f3ec'
  g.textBaseline = 'middle'
  g.textAlign = ar ? 'right' : 'left'
  g.fillText(name, ar ? x + w - 72 : x + 72, 66)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

export function OperationsCity({ lite = false }: { lite?: boolean }) {
  const { size, gl } = useThree()
  const N = lite ? 8 : 11 // cells from the centre to the edge
  const RADIUS = N * STEP

  const city = useMemo(() => {
    const cells: Array<{ x: number; z: number; h: number; d: number; kind: number; seed: number }> = []
    const districtAt = new Map<string, number>(DISTRICTS.map((d, i) => [`${d.at[0]},${d.at[1]}`, i]))
    for (let i = -N; i <= N; i++)
      for (let j = -N; j <= N; j++) {
        const x = i * STEP
        const z = j * STEP
        const d = Math.hypot(x, z)
        if (d > RADIUS) continue
        const isCore = i === 0 && j === 0
        const district = districtAt.has(`${i},${j}`)
        if (!isCore && !district && (i % 4 === 0 || j % 4 === 0)) continue // streets
        const r = hash(i, j)
        if (!isCore && !district && r < 0.12) continue // open lots
        const downtown = Math.exp(-d * 0.5)
        const h = isCore ? 3.1 : district ? 1.5 + r * 0.5 : 0.08 + (r * r * 0.9 + 0.1) * (0.25 + downtown * 1.3)
        cells.push({ x, z, h, d, kind: isCore ? 2 : district ? 1 : 0, seed: r })
      }
    const geo = new THREE.BoxGeometry(SIZE, 1, SIZE)
    geo.translate(0, 0.5, 0)
    const n = cells.length
    const aH = new Float32Array(n)
    const aD = new Float32Array(n)
    const aKind = new Float32Array(n)
    const aSeed = new Float32Array(n)
    cells.forEach((c, k) => {
      aH[k] = c.h
      aD[k] = c.d
      aKind[k] = c.kind
      aSeed[k] = c.seed
    })
    geo.setAttribute('aH', new THREE.InstancedBufferAttribute(aH, 1))
    geo.setAttribute('aD', new THREE.InstancedBufferAttribute(aD, 1))
    geo.setAttribute('aKind', new THREE.InstancedBufferAttribute(aKind, 1))
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(aSeed, 1))
    const uniforms = {
      uIntro: { value: 0 },
      uClock: { value: 0 },
      uRadius: { value: RADIUS },
      uHover: { value: new THREE.Vector3(99, 0, 99) },
      uHoverOn: { value: 0 },
      uStep: { value: STEP },
      uPixelRatio: { value: 1 },
      uOn: { value: 0 },
    }
    const mat = new THREE.ShaderMaterial({ vertexShader: CITY_VERT, fragmentShader: CITY_FRAG, uniforms })
    const mesh = new THREE.InstancedMesh(geo, mat, n)
    const m = new THREE.Matrix4()
    cells.forEach((c, k) => mesh.setMatrixAt(k, m.makeTranslation(c.x, 0, c.z)))
    mesh.instanceMatrix.needsUpdate = true
    mesh.frustumCulled = false

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(RADIUS + 1.8, 96),
      new THREE.ShaderMaterial({ vertexShader: GROUND_VERT, fragmentShader: GROUND_FRAG, uniforms, transparent: true, depthWrite: false }),
    )
    ground.rotation.x = -Math.PI / 2

    // packets on the street lanes, running in to the core
    const P = lite ? 48 : 120
    const pg = new THREE.BufferGeometry()
    const lanes = [] as number[]
    for (let k = -N; k <= N; k++) if (k % 4 === 0) lanes.push(k * STEP)
    const pSeed = new Float32Array(P)
    const pLane = new Float32Array(P)
    const pAxis = new Float32Array(P)
    for (let k = 0; k < P; k++) {
      pSeed[k] = hash(k, 7.3)
      pLane[k] = lanes[Math.floor(hash(k, 1.9) * lanes.length)] ?? 0
      pAxis[k] = hash(k, 4.1) > 0.5 ? 1 : 0
    }
    pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P * 3), 3))
    pg.setAttribute('aSeed', new THREE.BufferAttribute(pSeed, 1))
    pg.setAttribute('aLane', new THREE.BufferAttribute(pLane, 1))
    pg.setAttribute('aAxis', new THREE.BufferAttribute(pAxis, 1))
    const packets = new THREE.Points(
      pg,
      new THREE.ShaderMaterial({ vertexShader: PACKET_VERT, fragmentShader: PACKET_FRAG, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
    )
    packets.frustumCulled = false

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.15, 5, 24, 1, true),
      new THREE.ShaderMaterial({ vertexShader: BEAM_VERT, fragmentShader: BEAM_FRAG, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }),
    )
    beam.position.y = 3.12 + 2.5

    const gc = document.createElement('canvas')
    gc.width = gc.height = 128
    const gx = gc.getContext('2d')!
    const grd = gx.createRadialGradient(64, 64, 0, 64, 64, 64)
    grd.addColorStop(0, 'rgba(240,250,244,1)')
    grd.addColorStop(0.25, 'rgba(159,208,184,.55)')
    grd.addColorStop(1, 'rgba(159,208,184,0)')
    gx.fillStyle = grd
    gx.fillRect(0, 0, 128, 128)
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }))
    glow.position.y = 3.15
    glow.scale.set(2.2, 2.2, 1)

    const tags = DISTRICTS.map((d, i) => {
      const cell = cells.find((c) => c.kind === 1 && Math.abs(c.x - d.at[0] * STEP) < 1e-6 && Math.abs(c.z - d.at[1] * STEP) < 1e-6)
      const map = tagTexture(d.name)
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, depthTest: false, opacity: 0 }))
      sprite.position.set(d.at[0] * STEP, (cell?.h ?? 1.6) + 0.42, d.at[1] * STEP)
      sprite.scale.set(1.6, 0.4, 1)
      sprite.renderOrder = 10
      sprite.userData.delay = 1.6 + i * 0.18
      return sprite
    })
    return { mesh, ground, packets, beam, glow, tags, uniforms }
  }, [N, RADIUS, lite])

  useEffect(
    () => () => {
      ;[city.mesh, city.ground, city.packets, city.beam].forEach((o) => {
        o.geometry.dispose()
        ;(o.material as THREE.Material).dispose()
      })
      city.glow.material.map?.dispose()
      city.glow.material.dispose()
      city.tags.forEach((s) => {
        s.material.map?.dispose()
        s.material.dispose()
      })
    },
    [city],
  )

  const group = useRef<THREE.Group>(null)
  const cityRef = useRef<THREE.InstancedMesh>(null)
  const start = useRef<number | null>(null)
  const hover = useRef({ on: 0, target: 0, point: new THREE.Vector3(99, 0, 99) })
  const look = useMemo(() => new THREE.Vector3(0, 0.85, 0), [])
  const local = useRef(new THREE.Vector3())
  const parts = useRef(city)
  useEffect(() => {
    parts.current = city
  }, [city])

  useFrame((state, dt) => {
    const u = (cityRef.current?.material as THREE.ShaderMaterial | undefined)?.uniforms
    if (!u) return
    const t = state.clock.elapsedTime
    // hold the city in the ground while the opening film plays
    if (start.current === null) {
      if (!document.documentElement.classList.contains('film-on')) start.current = t
    }
    const intro = start.current === null ? 0 : t - start.current
    u.uIntro!.value = intro
    u.uClock!.value = Math.max(0, intro - 2.2)
    u.uPixelRatio!.value = gl.getPixelRatio()
    u.uOn!.value = Math.min(1, Math.max(0, (intro - 1.2) / 1.2))
    const h = hover.current
    h.on += (h.target - h.on) * Math.min(1, dt * 5)
    u.uHoverOn!.value = h.on
    ;(u.uHover!.value as THREE.Vector3).copy(h.point)

    const live = parts.current
    live.glow.material.opacity = (u.uOn!.value as number) * (0.75 + Math.sin(t * 2.4) * 0.15)
    const tagScale = size.width < 560 ? 1.55 : 1
    live.tags.forEach((s) => {
      s.scale.set(1.6 * tagScale, 0.4 * tagScale, 1)
      s.material.opacity = Math.min(1, Math.max(0, (intro - (s.userData.delay as number)) / 0.6))
    })

    // the camera comes down from overhead onto the city, then breathes
    const k = size.width / size.height < 0.9 ? 1.45 : size.width / size.height < 1.25 ? 1.18 : 1
    const e = 1 - Math.pow(1 - Math.min(1, intro / 3.2), 3)
    const hero = document.querySelector('.hero--night') as HTMLElement | null
    const scroll = hero ? Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight))) : 0
    const az = 0.72 + state.pointer.x * 0.16 + Math.sin(t * 0.07) * 0.08
    const dist = THREE.MathUtils.lerp(5.5, 11.2, e) * k
    const elev = THREE.MathUtils.lerp(1.45, 0.62, e) - state.pointer.y * 0.06 + scroll * 0.75
    state.camera.position.set(Math.sin(az) * Math.cos(elev) * dist, Math.sin(elev) * dist, Math.cos(az) * Math.cos(elev) * dist)
    state.camera.lookAt(look)
    if (group.current) group.current.position.y = -scroll * 0.8
  })

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!group.current) return
    local.current.copy(e.point)
    group.current.worldToLocal(local.current)
    hover.current.point.copy(local.current)
    hover.current.target = 1
  }

  return (
    <group ref={group} position={[0, -0.6, 0]}>
      <primitive object={city.ground} onPointerMove={onMove} onPointerOut={() => (hover.current.target = 0)} />
      <primitive ref={cityRef} object={city.mesh} onPointerMove={onMove} onPointerOut={() => (hover.current.target = 0)} />
      <primitive object={city.packets} />
      <primitive object={city.beam} />
      <primitive object={city.glow} />
      {city.tags.map((s, i) => (
        <primitive key={i} object={s} />
      ))}
    </group>
  )
}
