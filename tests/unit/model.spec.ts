import { NodeIO } from '@gltf-transform/core'
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions'
import { MeshoptDecoder } from 'meshoptimizer'
import { statSync } from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'

import { STAGES } from '@/components/experience/stages'

const file = path.resolve(import.meta.dirname, '../../public/models/development-site.glb')

describe('development-site.glb', () => {
  it('stays within the 3D asset budget', () => {
    expect(statSync(file).size).toBeLessThan(150 * 1024)
  })

  it('contains every part the lifecycle scene animates', async () => {
    await MeshoptDecoder.ready
    const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder })
    const doc = await io.read(file)
    const names = doc.getRoot().listNodes().map((n) => n.getName())
    for (const part of ['land', 'plot', 'setout', 'foundation', 'columns', 'core', 'units', 'facade', 'ring']) expect(names).toContain(part)
    expect(names.filter((n) => n.startsWith('floor_'))).toHaveLength(8)
  })

  it('covers the seven lifecycle stages in order', () => {
    expect(STAGES).toEqual(['land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting'])
  })
})
