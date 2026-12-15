'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

import { useTier } from './quality'

const CityCanvas = dynamic(() => import('./CityCanvas'), { ssr: false })

/**
 * The hero's interactive 3D: the business as a city at night around one ERP
 * core (see scenes/OperationsCity). A drawn still of the same city stands in
 * on the server, under reduced motion and without WebGL.
 */
export function HeroEcosystem() {
  const tier = useTier()
  const [ready, setReady] = useState(false)
  const [near, setNear] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setNear(true), { rootMargin: '200px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const live = tier !== 'poster' && near
  return (
    <div ref={box} className="eco">
      <EcoPoster className={ready ? 'eco__poster is-hidden' : 'eco__poster'} />
      {live && (
        <div className={ready ? 'eco__canvas is-ready' : 'eco__canvas'}>
          <CityCanvas lite={tier === 'lite'} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  )
}

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}

/** The same city drawn as an isometric still (computed once, no script). */
function cityBlocks() {
  const N = 6
  const out: Array<{ x: number; y: number; h: number; top: string; left: string; right: string }> = []
  const cells: Array<[number, number]> = []
  for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) if (Math.hypot(i, j) <= N + 0.3) cells.push([i, j])
  cells.sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
  for (const [i, j] of cells) {
    const core = i === 0 && j === 0
    if (!core && (i % 3 === 0 || j % 3 === 0)) continue
    const r = hash(i, j)
    const d = Math.hypot(i, j)
    const h = core ? 150 : 8 + (r * r * 0.9 + 0.1) * (16 + Math.exp(-d * 0.45) * 70)
    const gold = !core && r > 0.93
    out.push({
      x: (i - j) * 17,
      y: (i + j) * 9.8,
      h,
      top: core ? '#f4f1e6' : gold ? '#e3cf9e' : '#5f8a76',
      left: core ? '#9fd0b8' : '#1d3a2e',
      right: core ? '#6f9e88' : '#132a20',
    })
  }
  return out
}
const BLOCKS = cityBlocks()

export function EcoPoster({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-260 -230 520 420" aria-hidden="true">
      <ellipse cx="0" cy="0" rx="250" ry="140" fill="rgba(102,144,124,.12)" />
      {BLOCKS.map((b, k) => (
        <g key={k} transform={`translate(${b.x} ${b.y})`}>
          <path d={`M-12 0 L0 7 L0 ${7 - b.h} L-12 ${-b.h} Z`} fill={b.left} />
          <path d={`M12 0 L0 7 L0 ${7 - b.h} L12 ${-b.h} Z`} fill={b.right} />
          <path d={`M0 ${-7 - b.h} L12 ${-b.h} L0 ${7 - b.h} L-12 ${-b.h} Z`} fill={b.top} />
        </g>
      ))}
    </svg>
  )
}
