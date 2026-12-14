'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

import { useTier } from './quality'
import { LAYERS } from './scenes/DataStack'

const StackCanvas = dynamic(() => import('./StackCanvas'), { ssr: false })

/**
 * The hero's interactive 3D: the business as a stack of department layers
 * around one data core; the pointer tilts the stack and lifts the layer
 * under it. A drawn still stands in on the server,
 * under reduced motion and without WebGL.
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
          <StackCanvas lite={tier === 'lite'} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  )
}

/** The drawn still: the same stack of department layers around one core. */
export function EcoPoster({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-300 -230 600 460" aria-hidden="true">
      <rect x="-4" y="-200" width="8" height="380" rx="4" fill="#9fd0b8" />
      {LAYERS.map((l, i) => {
        const y = 130 - i * 70
        return (
          <g key={l.name} transform={`translate(0 ${y})`}>
            <path d="M0 -62 L190 0 L0 62 L-190 0 Z" fill="rgba(255,255,255,.82)" stroke="#9fbcae" strokeWidth="1.5" />
            <text x="-120" y="6" fontSize="16" fontWeight="600" fill="#202522" fontFamily="Manrope, system-ui" transform="rotate(18 -120 6) skewX(-30)">
              {l.name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
