'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState, type ReactNode } from 'react'

import { cx } from '@/lib/cx'

import { useTier, type Tier } from './quality'

const CanvasHost = dynamic(() => import('./CanvasHost'), { ssr: false })

/**
 * Mounts a WebGL scene progressively and never in the way of content:
 *  - the drawn poster (SVG) renders on the server and stays for poster-tier devices
 *  - the scene's code loads only when the container nears the viewport
 *  - rendering pauses when the scene is off-screen or the tab is hidden
 *  - the canvas fades in over the poster once its first frame is drawn
 * The canvas is decorative (aria-hidden); the equivalent information is in
 * the surrounding HTML.
 */
export function SceneMount({
  poster,
  className,
  render,
  eager = false,
  dpr,
  keepPoster = false,
}: {
  poster: ReactNode
  className?: string
  /** Returns the scene for the detected tier. */
  render: (tier: Tier) => ReactNode
  /** Start loading immediately (hero) instead of on approach. */
  eager?: boolean
  dpr?: [number, number]
  /** Keep the drawn poster under the canvas (it shows if WebGL draws nothing). */
  keepPoster?: boolean
}) {
  const tier = useTier()
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(eager)
  const [onScreen, setOnScreen] = useState(eager)
  const [pageVisible, setPageVisible] = useState(true)
  const [ready, setReady] = useState(false)

  // On lite devices (phones, modest hardware) an "eager" scene still waits for
  // the visitor's first scroll, touch or key press, so the 3D engine never
  // competes with the first paint and initial interactivity.
  const [engaged, setEngaged] = useState(false)
  useEffect(() => {
    if (!eager || tier !== 'lite') return
    const go = () => setEngaged(true)
    const events = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll'] as const
    events.forEach((e) => addEventListener(e, go, { once: true, passive: true }))
    return () => events.forEach((e) => removeEventListener(e, go))
  }, [eager, tier])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setOnScreen(e.isIntersecting)
        if (e.isIntersecting) setNear(true)
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(el)
    const onVis = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  const active = tier !== 'poster' && near && (!eager || tier === 'full' || engaged)
  return (
    <div ref={ref} aria-hidden="true" className={cx('relative', className)}>
      <div className={cx('absolute inset-0 transition-opacity duration-700', ready && !keepPoster && 'opacity-0')}>{poster}</div>
      {active && (
        <CanvasHost fade={!keepPoster} clear={keepPoster ? '#1e2320' : undefined} running={onScreen && pageVisible} ready={ready} onReady={() => setReady(true)} dpr={dpr ?? (tier === 'full' ? [1, 1.75] : [1, 1.25])}>
          {render(tier)}
        </CanvasHost>
      )}
    </div>
  )
}
