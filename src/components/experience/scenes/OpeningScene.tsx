'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'

/**
 * The opening film's 3D: a field of data particles that drift apart, then
 * converge into one living core (a noise-displaced, twisted sphere after the
 * Codrops "Twisted Colorful Spheres" technique by Mario Carrillo, reimplemented
 * in the brand palette), circled by orbit rings that draw themselves in.
 *
 * `clock` is the film's time in seconds, driven by the overlay, so the scene
 * and the captions stay in step. The shaders are unlit by design.
 */

/* Classic periodic Perlin noise (Stefan Gustavson, MIT) and a Y rotation. */
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x - floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314*r;}
vec3 fade(vec3 t){return t*t*t*(t*(t*6.0-15.0)+10.0);}
float pnoise(vec3 P, vec3 rep){
  vec3 Pi0 = mod(floor(P), rep); vec3 Pi1 = mod(Pi0 + vec3(1.0), rep);
  Pi0 = mod289(Pi0); Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); vec3 Pf1 = Pf0 - vec3(1.0);
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x); vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz; vec4 iz1 = Pi1.zzzz;
  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0); vec4 ixy1 = permute(ixy + iz1);
  vec4 gx0 = ixy0 * (1.0/7.0); vec4 gy0 = fract(floor(gx0) * (1.0/7.0)) - 0.5; gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0); vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5); gy0 -= sz0 * (step(0.0, gy0) - 0.5);
  vec4 gx1 = ixy1 * (1.0/7.0); vec4 gy1 = fract(floor(gx1) * (1.0/7.0)) - 0.5; gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1); vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5); gy1 -= sz1 * (step(0.0, gy1) - 0.5);
  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x); vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z); vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x); vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z); vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);
  vec4 norm0 = taylorInvSqrt(vec4(dot(g000,g000), dot(g010,g010), dot(g100,g100), dot(g110,g110)));
  g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001,g001), dot(g011,g011), dot(g101,g101), dot(g111,g111)));
  g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;
  float n000 = dot(g000, Pf0); float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z)); float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z)); float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz)); float n111 = dot(g111, Pf1);
  vec3 f = fade(Pf0);
  vec4 n_z = mix(vec4(n000,n100,n010,n110), vec4(n001,n101,n011,n111), f.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, f.y);
  return 2.2 * mix(n_yz.x, n_yz.y, f.x);
}
vec3 rotateY(vec3 v, float a){ float s = sin(a), c = cos(a); return vec3(c*v.x + s*v.z, v.y, -s*v.x + c*v.z); }
`

const CORE_VERT = /* glsl */ `
uniform float uTime, uSpeed, uNoiseDensity, uNoiseStrength, uFrequency, uAmplitude;
varying float vDistort;
varying vec3 vNormal;
varying vec3 vView;
${NOISE}
void main(){
  float t = uTime * uSpeed;
  float distortion = pnoise(normal + t, vec3(10.0) * uNoiseDensity) * uNoiseStrength;
  vec3 pos = position + normal * distortion;
  float angle = sin(uv.y * uFrequency + t) * uAmplitude;
  pos = rotateY(pos, angle);
  vDistort = distortion;
  vNormal = normalize(normalMatrix * rotateY(normal, angle));
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`

const CORE_FRAG = /* glsl */ `
uniform float uIntensity, uOpacity;
uniform vec3 uBrightness, uContrast, uOscillation, uPhase, uRim;
varying float vDistort;
varying vec3 vNormal;
varying vec3 vView;
vec3 cosPalette(float t, vec3 a, vec3 b, vec3 c, vec3 d){ return a + b * cos(6.28318 * (c * t + d)); }
void main(){
  vec3 color = cosPalette(vDistort * uIntensity, uBrightness, uContrast, uOscillation, uPhase);
  float rim = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 2.4);
  color += uRim * rim * 0.85 + uRim * smoothstep(0.15, 0.45, vDistort) * 0.18;
  gl_FragColor = vec4(color, uOpacity);
}`

const DUST_VERT = /* glsl */ `
attribute vec3 aStart;
attribute vec3 aEnd;
attribute float aSeed;
uniform float uTime, uGather, uSize, uPixelRatio;
varying float vMix;
varying float vSeed;
${NOISE}
void main(){
  float g = smoothstep(aSeed * 0.45, aSeed * 0.45 + 0.55, uGather);
  vec3 drift = aStart + vec3(sin(uTime * 0.21 + aSeed * 40.0), cos(uTime * 0.17 + aSeed * 31.0), sin(uTime * 0.13 + aSeed * 17.0)) * 0.35;
  vec3 shell = rotateY(aEnd * (1.0 + 0.05 * sin(uTime * 2.0 + aSeed * 30.0)), uTime * (0.18 + aSeed * 0.25));
  vec3 pos = mix(drift, shell, g);
  vMix = g;
  vSeed = aSeed;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = uSize * uPixelRatio * (0.45 + aSeed) * (1.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}`

const DUST_FRAG = /* glsl */ `
uniform vec3 uColorA, uColorB;
uniform float uFade;
varying float vMix;
varying float vSeed;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 c = mix(uColorA, uColorB, clamp(vMix * 0.8 + vSeed * 0.3, 0.0, 1.0));
  gl_FragColor = vec4(c, a * uFade * (0.35 + vSeed * 0.65));
}`

const GLOW_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uStrength;
varying vec2 vUv;
void main(){
  float d = length(vUv - 0.5) * 2.0;
  float a = pow(max(1.0 - d, 0.0), 2.6) * uStrength;
  gl_FragColor = vec4(uColor, a);
}`
const GLOW_VERT = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`

const ease = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Timeline, seconds: scatter 0–2.4, gather 2.4–4.6, core 3.0–4.8, hold 4.8–6.6, open 6.6+. */
export const FILM = { gather: [2.4, 4.6], core: [3.0, 4.8], reveal: 4.6, open: 6.6, end: 7.5 } as const

export function OpeningScene({ clock, lite = false }: { clock: MutableRefObject<number>; lite?: boolean }) {
  const { gl, size } = useThree()
  const core = useRef<THREE.Mesh>(null)
  const glow = useRef<THREE.Mesh>(null)
  const rings = useRef<THREE.Group>(null)
  const points = useRef<THREE.Points>(null)
  const COUNT = lite ? 1600 : 4200
  const SEG = lite ? 72 : 160

  const dust = useMemo(() => {
    const start = new Float32Array(COUNT * 3)
    const end = new Float32Array(COUNT * 3)
    const seed = new Float32Array(COUNT)
    const rnd = (k: number) => {
      const x = Math.sin(k * 127.1 + 311.7) * 43758.5453
      return x - Math.floor(x)
    }
    for (let i = 0; i < COUNT; i++) {
      // scattered: a wide, shallow volume in front of the camera
      start[i * 3] = (rnd(i * 3) - 0.5) * 16
      start[i * 3 + 1] = (rnd(i * 3 + 1) - 0.5) * 9
      start[i * 3 + 2] = (rnd(i * 3 + 2) - 0.5) * 8 - 1
      // gathered: a shell just outside the core (Fibonacci sphere)
      const y = 1 - (i / (COUNT - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = i * 2.399963
      const R = 1.35 + rnd(i * 7) * 0.5
      end[i * 3] = Math.cos(th) * r * R
      end[i * 3 + 1] = y * R
      end[i * 3 + 2] = Math.sin(th) * r * R
      seed[i] = rnd(i * 13)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(start.slice(), 3))
    geo.setAttribute('aStart', new THREE.BufferAttribute(start, 3))
    geo.setAttribute('aEnd', new THREE.BufferAttribute(end, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    const mat = new THREE.ShaderMaterial({
      vertexShader: DUST_VERT,
      fragmentShader: DUST_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uGather: { value: 0 },
        uSize: { value: 34 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        uColorA: { value: new THREE.Color('#5f8a76') },
        uColorB: { value: new THREE.Color('#e3cf9e') },
        uFade: { value: 0 },
      },
    })
    return new THREE.Points(geo, mat)
  }, [COUNT, gl])

  const coreMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: CORE_VERT,
        fragmentShader: CORE_FRAG,
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
          uSpeed: { value: 0.22 },
          uNoiseDensity: { value: 1.4 },
          uNoiseStrength: { value: 0.32 },
          uFrequency: { value: 2.6 },
          uAmplitude: { value: 4.2 },
          uIntensity: { value: 5.5 },
          uOpacity: { value: 0 },
          uBrightness: { value: new THREE.Vector3(0.13, 0.2, 0.17) },
          uContrast: { value: new THREE.Vector3(0.11, 0.15, 0.12) },
          uOscillation: { value: new THREE.Vector3(1.0, 1.0, 1.0) },
          uPhase: { value: new THREE.Vector3(0.0, 0.05, 0.12) },
          uRim: { value: new THREE.Vector3(0.89, 0.81, 0.62) },
        },
      }),
    [],
  )
  const glowMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: GLOW_VERT,
        fragmentShader: GLOW_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uColor: { value: new THREE.Color('#9fd0b8') }, uStrength: { value: 0 } },
      }),
    [],
  )

  // three thin orbit rings, each drawn progressively
  const ringLines = useMemo(() => {
    const out: THREE.Line[] = []
    const tilts: Array<[number, number, number]> = [
      [1.15, 0.0, 0.2],
      [1.35, 0.6, -0.3],
      [1.6, -0.5, 0.1],
    ]
    tilts.forEach(([r, rx, rz], i) => {
      const pts: THREE.Vector3[] = []
      for (let k = 0; k <= 180; k++) {
        const a = (k / 180) * Math.PI * 2
        pts.push(new THREE.Vector3(Math.cos(a) * r * 1.3, 0, Math.sin(a) * r * 1.3))
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts)
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: i === 1 ? '#e3cf9e' : '#9fd0b8', transparent: true, opacity: 0 }))
      line.rotation.set(rx + Math.PI / 2.4, 0, rz)
      out.push(line)
    })
    return out
  }, [])

  useFrame((state) => {
    const t = clock.current
    const aspect = size.width / Math.max(1, size.height)
    const fit = Math.max(1, 1.2 / aspect)

    // dust: fades in, drifts, then gathers into a shell around the core
    if (points.current) {
      const dm = points.current.material as THREE.ShaderMaterial
      dm.uniforms.uTime!.value = state.clock.elapsedTime
      dm.uniforms.uGather!.value = ease(FILM.gather[0], FILM.gather[1], t)
      dm.uniforms.uFade!.value = ease(0.1, 1.2, t) * (1 - ease(FILM.open, FILM.end, t) * 0.6)
      points.current.position.y = ease(FILM.reveal - 0.2, FILM.reveal + 0.9, t) * 0.95
    }

    // the core grows out of the gathering light
    const grow = ease(FILM.core[0], FILM.core[1], t)
    const open = ease(FILM.open, FILM.end, t)
    if (core.current) {
      const cm = core.current.material as THREE.ShaderMaterial
      cm.uniforms.uTime!.value = state.clock.elapsedTime
      cm.uniforms.uOpacity!.value = grow
      cm.uniforms.uNoiseStrength!.value = 0.42 - grow * 0.22
      const lift = ease(FILM.reveal - 0.2, FILM.reveal + 0.9, t)
      core.current.scale.setScalar((0.2 + grow * 0.8) * (1 - lift * 0.32))
      core.current.position.y = lift * 0.95
      core.current.rotation.y += 0.004
    }
    if (glow.current) {
      ;(glow.current.material as THREE.ShaderMaterial).uniforms.uStrength!.value = grow * (0.55 + Math.sin(state.clock.elapsedTime * 2.2) * 0.08) + open * 0.6
      glow.current.scale.setScalar(5.5 + open * 6)
      glow.current.position.y = ease(FILM.reveal - 0.2, FILM.reveal + 0.9, t) * 0.95
    }

    // rings draw themselves in after the core forms
    if (rings.current) {
      rings.current.children.forEach((child, i) => {
        const l = child as THREE.Line
        const p = ease(FILM.core[0] + 0.4 + i * 0.25, FILM.core[1] + 0.6 + i * 0.25, t)
        l.geometry.setDrawRange(0, Math.floor(181 * p))
        ;(l.material as THREE.LineBasicMaterial).opacity = p * 0.32 * (1 - open)
      })
      rings.current.rotation.y = state.clock.elapsedTime * 0.12
      rings.current.position.y = ease(FILM.reveal - 0.2, FILM.reveal + 0.9, t) * 0.95
      rings.current.scale.setScalar(1 - ease(FILM.reveal - 0.2, FILM.reveal + 0.9, t) * 0.25)
    }

    // camera: a slow push in, a touch of drift
    const z = (9.5 - ease(0, FILM.reveal, t) * 3.2 - open * 1.2) * fit
    state.camera.position.set(Math.sin(state.clock.elapsedTime * 0.15) * 0.25, Math.cos(state.clock.elapsedTime * 0.11) * 0.18 + 0.1, z)
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <primitive ref={points} object={dust} />
      <mesh ref={glow} position={[0, 0, -0.6]}>
        <planeGeometry args={[1, 1]} />
        <primitive object={glowMat} attach="material" />
      </mesh>
      <mesh ref={core}>
        <sphereGeometry args={[1, SEG, SEG]} />
        <primitive object={coreMat} attach="material" />
      </mesh>
      <group ref={rings}>
        {ringLines.map((l, i) => (
          <primitive key={i} object={l} />
        ))}
      </group>
    </>
  )
}
