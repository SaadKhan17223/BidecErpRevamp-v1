'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'

import { detectTier } from './quality'

const EcosystemCanvas = dynamic(() => import('./EcosystemCanvas'), { ssr: false })

/** The film's timeline, in seconds. */
const LENGTH = 5.6
const CAPTIONS = [
  { at: 0, line: 'Finance. Inventory. HR. Projects. Sales.', sub: 'Every department running on its own.' },
  { at: 1.9, line: 'Connected to one platform,', sub: 'the same data reaching every team.' },
  { at: 3.6, line: 'One connected intelligence.', sub: 'BidecERP' },
]

/** Runs before first paint: skips the film when it already played in this tab session and the page was not reloaded. */
const GATE = `try{var k='bidec-film',n=(performance.getEntriesByType('navigation')[0]||{}).type;if(sessionStorage.getItem(k)&&n!=='reload'){document.documentElement.classList.add('film-skip')}else{sessionStorage.setItem(k,'1')}}catch(e){}`

/**
 * The homepage's opening film (~5.6 s): once per browser session, and again
 * whenever the page is reloaded; not when the visitor returns to the homepage
 * from another page in the same session.
 * Disconnected departments drift apart, link to one core, line up around it
 * and start exchanging data; then the film lifts away into the homepage.
 * Skip ends it at once; Esc too. Reduced motion never plays it, and without
 * JavaScript a CSS fallback lifts it after a few seconds.
 */
export function OpeningFilm() {
  const progress = useRef(0)
  const [state, setState] = useState<'play' | 'leaving' | 'gone'>('play')
  const [caption, setCaption] = useState(0)
  const [lite, setLite] = useState(false)
  const [ready, setReady] = useState(false)
  const start = useRef<number | null>(null)

  const leave = useCallback(() => setState((s) => (s === 'play' ? 'leaving' : s)), [])

  useEffect(() => {
    const tier = detectTier()
    if (tier === 'poster' || document.documentElement.classList.contains('film-skip')) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the tier is only known in the browser
      setState('gone')
      return
    }
    setLite(tier === 'lite')
    document.documentElement.classList.add('film-on')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && leave()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('film-on')
    }
  }, [leave])

  // the clock starts when the first frame of the scene is on screen
  useEffect(() => {
    if (!ready || state !== 'play') return
    let raf = 0
    const tick = (now: number) => {
      if (start.current === null) start.current = now
      const t = (now - start.current) / 1000
      progress.current = Math.min(1, t / (LENGTH - 0.9))
      let c = 0
      CAPTIONS.forEach((cap, i) => {
        if (t >= cap.at) c = i
      })
      setCaption(c)
      if (t >= LENGTH) leave()
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ready, state, leave])

  // without a scene after 2.5 s (slow device), the film steps aside
  useEffect(() => {
    if (ready) return
    const id = setTimeout(() => !ready && leave(), 2500)
    return () => clearTimeout(id)
  }, [ready, leave])

  useEffect(() => {
    if (state !== 'leaving') return
    document.documentElement.classList.remove('film-on')
    document.documentElement.classList.add('film-done')
    const id = setTimeout(() => setState('gone'), 900)
    return () => clearTimeout(id)
  }, [state])

  if (state === 'gone') return null
  const cap = CAPTIONS[caption]!
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: GATE }} />
      <div className={state === 'leaving' ? 'film is-leaving' : 'film'} role="dialog" aria-modal="false" aria-label="BidecERP opening film">
      <div className="film__stage" aria-hidden="true">
        <EcosystemCanvas progress={progress} theme="dark" lite={lite} offsetY={0.7} distance={1.12} onReady={() => setReady(true)} />
      </div>
      <div className="film__vignette" aria-hidden="true" />
      <div className="film__copy" aria-live="polite">
        <p className="film__line" key={`l${caption}`}>
          {cap.line}
        </p>
        <p className="film__sub" key={`s${caption}`}>
          {caption === CAPTIONS.length - 1 ? <img src="/brand/bidecerp-logo-white.png" alt="BidecERP" width={1167} height={208} className="film__logo" /> : cap.sub}
        </p>
      </div>
      <div className="film__bar" aria-hidden="true">
        <i style={{ animationDuration: `${LENGTH}s`, animationPlayState: ready ? 'running' : 'paused' }} />
      </div>
      <button type="button" className="film__skip" onClick={leave}>
        Skip intro
      </button>
      </div>
    </>
  )
}
