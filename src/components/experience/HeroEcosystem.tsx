'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

import { useTier } from './quality'
import { DEPARTMENTS } from './scenes/Ecosystem'

const EcosystemCanvas = dynamic(() => import('./EcosystemCanvas'), { ssr: false })

/**
 * The hero's interactive ERP ecosystem: the film's last frame, alive. The
 * departments circle one core and trade data; the pointer tilts the system
 * and lights the department under it. A drawn still stands in on the server,
 * under reduced motion and without WebGL.
 */
export function HeroEcosystem() {
  const tier = useTier()
  const progress = useRef(1)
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
          <EcosystemCanvas progress={progress} theme="light" lite={tier === 'lite'} interactive offsetY={-0.55} distance={1.22} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  )
}

/** The drawn still: the same ring of departments around the core. */
export function EcoPoster({ className }: { className?: string }) {
  const n = DEPARTMENTS.length
  return (
    <svg className={className} viewBox="-300 -200 600 400" aria-hidden="true">
      <defs>
        <radialGradient id="eco-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#9fd0b8" />
          <stop offset="1" stopColor="#66907c" />
        </radialGradient>
      </defs>
      {DEPARTMENTS.map((d, i) => {
        const a = (i / n) * Math.PI * 2 + Math.PI / 2
        const x = Math.cos(a) * 205
        const y = Math.sin(a) * 125
        return (
          <g key={d}>
            <path d={`M${x},${y} Q${x / 2},${y / 2 - 30} 0,0`} fill="none" stroke="#9fbcae" strokeWidth="1.5" />
            <rect x={x - 52} y={y - 22} width="104" height="44" fill="#fff" stroke="#66907c" strokeWidth="1.5" />
            <text x={x} y={y + 5} textAnchor="middle" fontSize="13" fontWeight="600" fill="#202522" fontFamily="Manrope, system-ui">
              {d}
            </text>
          </g>
        )
      })}
      <circle r="44" fill="url(#eco-core)" />
      <circle r="62" fill="none" stroke="#66907c" strokeOpacity=".5" strokeDasharray="4 6" />
    </svg>
  )
}
