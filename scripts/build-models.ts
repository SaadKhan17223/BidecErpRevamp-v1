/**
 * Builds the optimised GLB model for the Real Estate ERP lifecycle scene.
 *
 * The model is generated from parameters (not hand-modelled) so it stays tiny
 * and every part has a stable name the scene can animate by lifecycle stage:
 *
 *   land        site plate and plot lines              (land and planning)
 *   setout      ghost outline of the building           (design)
 *   foundation  raft slab                               (construction)
 *   columns     structural frame                        (construction)
 *   floor_01…08 floor plates                            (construction)
 *   core        stair and lift core                     (construction)
 *   units       apartment volumes                       (sales, operations)
 *   facade      glazed envelope                         (handover)
 *   ring        site boundary for cross-cutting modules (finance, HR, data…)
 *
 * Output: public/models/development-site.glb (meshopt-compressed, quantised).
 * Run: pnpm build:models
 */
import { Document, NodeIO, type Material, type Mesh } from '@gltf-transform/core'
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions'
import { meshopt, prune, dedup, weld } from '@gltf-transform/functions'
import { MeshoptEncoder } from 'meshoptimizer'
import { mkdirSync } from 'fs'
import path from 'path'

type Box = { x: number; y: number; z: number; w: number; h: number; d: number }

/** Positions, normals and indices for a set of axis-aligned boxes merged into one mesh. */
function boxes(list: Box[]) {
  const pos: number[] = []
  const nor: number[] = []
  const idx: number[] = []
  const faces: Array<[number[], number[][]]> = [
    [[1, 0, 0], [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]]],
    [[-1, 0, 0], [[-1, -1, 1], [-1, 1, 1], [-1, 1, -1], [-1, -1, -1]]],
    [[0, 1, 0], [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]]],
    [[0, -1, 0], [[-1, -1, 1], [-1, -1, -1], [1, -1, -1], [1, -1, 1]]],
    [[0, 0, 1], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]],
    [[0, 0, -1], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]]],
  ]
  for (const b of list) {
    for (const [n, corners] of faces) {
      const start = pos.length / 3
      for (const c of corners) {
        pos.push(b.x + (c[0] * b.w) / 2, b.y + (c[1] * b.h) / 2, b.z + (c[2] * b.d) / 2)
        nor.push(...n)
      }
      idx.push(start, start + 1, start + 2, start, start + 2, start + 3)
    }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) }
}

const doc = new Document()
const buffer = doc.createBuffer()
const scene = doc.createScene('development-site')

const material = (name: string, color: [number, number, number], alpha = 1): Material =>
  doc
    .createMaterial(name)
    .setBaseColorFactor([...color, alpha])
    .setRoughnessFactor(0.85)
    .setMetallicFactor(0)
    .setAlphaMode(alpha < 1 ? 'BLEND' : 'OPAQUE')

const M = {
  land: material('land', [0.86, 0.87, 0.84]),
  structure: material('structure', [0.93, 0.94, 0.91]),
  core: material('core', [0.8, 0.82, 0.79]),
  unit: material('unit', [0.45, 0.61, 0.53]),
  glass: material('glass', [0.85, 0.78, 0.63], 0.18),
  line: material('line', [0.13, 0.15, 0.13]),
}

const mesh = (name: string, list: Box[], mat: Material): Mesh => {
  const g = boxes(list)
  const prim = doc
    .createPrimitive()
    .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(g.pos).setBuffer(buffer))
    .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(g.nor).setBuffer(buffer))
    .setIndices(doc.createAccessor().setType('SCALAR').setArray(g.idx).setBuffer(buffer))
    .setMaterial(mat)
  return doc.createMesh(name).addPrimitive(prim)
}

const add = (name: string, list: Box[], mat: Material) => scene.addChild(doc.createNode(name).setMesh(mesh(name, list, mat)))

// Dimensions (metres-ish, scene units)
const W = 14, D = 9, FLOORS = 8, STOREY = 1.1, BASE = 0.6

// Land: plate plus thin plot lines
add('land', [{ x: 0, y: -0.06, z: 0, w: 26, h: 0.12, d: 18 }], M.land)
const plot: Box[] = []
for (let i = -12; i <= 12; i += 3) plot.push({ x: i, y: 0.01, z: 0, w: 0.03, h: 0.01, d: 18 })
for (let k = -8; k <= 8; k += 4) plot.push({ x: 0, y: 0.01, z: k, w: 26, h: 0.01, d: 0.03 })
add('plot', plot, M.line)

// Set-out: building outline at ground level (design stage)
const t = 0.06
add('setout', [
  { x: 0, y: 0.03, z: -D / 2, w: W, h: 0.04, d: t },
  { x: 0, y: 0.03, z: D / 2, w: W, h: 0.04, d: t },
  { x: -W / 2, y: 0.03, z: 0, w: t, h: 0.04, d: D },
  { x: W / 2, y: 0.03, z: 0, w: t, h: 0.04, d: D },
], M.line)

add('foundation', [{ x: 0, y: BASE / 2, z: 0, w: W + 0.8, h: BASE, d: D + 0.8 }], M.core)

const height = FLOORS * STOREY
const cols: Box[] = []
for (const x of [-W / 2 + 0.3, -W / 6, W / 6, W / 2 - 0.3]) for (const z of [-D / 2 + 0.3, 0, D / 2 - 0.3]) cols.push({ x, y: BASE + height / 2, z, w: 0.22, h: height, d: 0.22 })
add('columns', cols, M.structure)

for (let f = 0; f < FLOORS; f++) {
  add(`floor_${String(f + 1).padStart(2, '0')}`, [{ x: 0, y: BASE + (f + 1) * STOREY - 0.1, z: 0, w: W, h: 0.2, d: D }], M.structure)
}

add('core', [{ x: 0, y: BASE + (height + 0.6) / 2, z: 0, w: 2.4, h: height + 0.6, d: 2.4 }], M.core)

const units: Box[] = []
for (let f = 0; f < FLOORS; f++) {
  for (const x of [-4.6, -1.9, 1.9, 4.6]) for (const z of [-2.6, 2.6]) units.push({ x, y: BASE + f * STOREY + 0.5, z, w: 2.2, h: 0.75, d: 2.6 })
}
add('units', units, M.unit)

add('facade', [{ x: 0, y: BASE + height / 2, z: 0, w: W + 0.2, h: height, d: D + 0.2 }], M.glass)

const ring: Box[] = [
  { x: 0, y: 0.02, z: -8.4, w: 25, h: 0.03, d: 0.12 },
  { x: 0, y: 0.02, z: 8.4, w: 25, h: 0.03, d: 0.12 },
  { x: -12.4, y: 0.02, z: 0, w: 0.12, h: 0.03, d: 16.9 },
  { x: 12.4, y: 0.02, z: 0, w: 0.12, h: 0.03, d: 16.9 },
]
add('ring', ring, M.unit)

await MeshoptEncoder.ready
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
await doc.transform(weld(), dedup(), prune(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }))

const out = path.resolve(import.meta.dirname, '../public/models/development-site.glb')
mkdirSync(path.dirname(out), { recursive: true })
await io.write(out, doc)
console.log(`Wrote ${out}`)
