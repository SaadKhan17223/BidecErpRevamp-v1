'use client'

import { useFrame, useLoader, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

import type { Tier } from '../quality'
import type { Stage } from '../stages'
import { COLORS } from './shared'


/** Which model parts are present at each stage (cumulative development). */
const VISIBLE: Record<Stage, string[]> = {
  'land-and-planning': ['land', 'plot'],
  design: ['land', 'plot', 'setout'],
  construction: ['land', 'plot', 'setout', 'foundation', 'columns', 'core', 'floors'],
  sales: ['land', 'plot', 'foundation', 'columns', 'core', 'floors', 'units'],
  handover: ['land', 'plot', 'foundation', 'columns', 'core', 'floors', 'units', 'facade'],
  operations: ['land', 'plot', 'foundation', 'columns', 'core', 'floors', 'units', 'facade'],
  'cross-cutting': ['land', 'plot', 'foundation', 'columns', 'core', 'floors', 'units', 'facade', 'ring'],
}

const CAMERA: Record<Stage, [number, number, number]> = {
  'land-and-planning': [4, 40, 22],
  design: [14, 34, 26],
  construction: [28, 16, 30],
  sales: [26, 13, 32],
  handover: [-28, 15, 30],
  operations: [-30, 12, 26],
  'cross-cutting': [2, 44, 30],
}

/**
 * Real Estate ERP lifecycle: an optimised GLB development site that is built
 * up stage by stage. Selecting a module moves the camera to its stage and
 * reveals the parts of the project that module works on.
 */
export default function Lifecycle({ stage, tier }: { stage: Stage; tier: Tier }) {
  const gltf = useLoader(GLTFLoader, '/models/development-site.glb', (loader) => {
    ;(loader as GLTFLoader).setMeshoptDecoder(MeshoptDecoder)
  })
  const { camera } = useThree()
  const camTarget = useRef(new THREE.Vector3(...CAMERA[stage]))
  const lookAt = useMemo(() => new THREE.Vector3(0, 3, 0), [])
  const scene = useMemo(() => gltf.scene.clone(true), [gltf])

  // Dark-surface materials, set once.
  useEffect(() => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh
      if (!m.isMesh) return
      const name = m.name
      if (name === 'land') m.material = new THREE.MeshStandardMaterial({ color: '#202924', roughness: 1 })
      else if (name === 'plot' || name === 'setout') m.material = new THREE.MeshBasicMaterial({ color: COLORS.paper, transparent: true, opacity: name === 'plot' ? 0.12 : 0.7 })
      else if (name === 'units') m.material = new THREE.MeshStandardMaterial({ color: COLORS.accent, roughness: 0.8, emissive: COLORS.champagne, emissiveIntensity: 0 })
      else if (name === 'facade') m.material = new THREE.MeshStandardMaterial({ color: COLORS.champagne, transparent: true, opacity: 0.16, roughness: 0.3, depthWrite: false })
      else if (name === 'ring') m.material = new THREE.MeshBasicMaterial({ color: COLORS.champagne })
      else m.material = new THREE.MeshStandardMaterial({ color: name === 'core' || name === 'foundation' ? '#c9cfc7' : '#eef0ea', roughness: 0.85 })
      m.scale.y = 0.001
    })
  }, [scene])

  useEffect(() => {
    camTarget.current.set(...CAMERA[stage])
  }, [stage])

  useFrame((_, delta) => {
    const k = Math.min(1, delta * 2.2)
    camera.position.lerp(camTarget.current, k * 0.8)
    camera.lookAt(lookAt)
    const visible = new Set(VISIBLE[stage])
    scene.traverse((o) => {
      const m = o as THREE.Mesh
      if (!m.isMesh) return
      const group = m.name.startsWith('floor_') ? 'floors' : m.name
      let target = visible.has(group) ? 1 : 0.001
      // Floors rise one after another.
      if (group === 'floors' && visible.has('floors')) {
        const n = Number(m.name.slice(6))
        target = m.scale.y > 0.5 || n === 1 || isFloorBelowDone(scene, n) ? 1 : 0.001
      }
      m.scale.y += (target - m.scale.y) * k
      m.visible = m.scale.y > 0.01
      if (m.name === 'units') {
        const mat = m.material as THREE.MeshStandardMaterial
        const glow = stage === 'operations' || stage === 'sales' ? 0.55 : 0
        mat.emissiveIntensity += (glow - mat.emissiveIntensity) * k
      }
    })
  })

  return (
    <>
      <hemisphereLight args={['#ffffff', '#1f2723', 1.4]} />
      <directionalLight position={[10, 18, 8]} intensity={tier === 'full' ? 2 : 1.6} />
      <primitive object={scene} />
    </>
  )
}

const isFloorBelowDone = (scene: THREE.Object3D, n: number) => {
  const below = scene.getObjectByName(`floor_${String(n - 1).padStart(2, '0')}`)
  return Boolean(below && below.scale.y > 0.85)
}
