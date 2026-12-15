'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'

import { detectTier } from './quality'
import { FILM } from './scenes/OpeningScene'
import { al } from '@/i18n/builtin'

const OpeningCanvas = dynamic(() => import('./OpeningCanvas'), { ssr: false })

/** Runs before first paint: skips the film when it already played in this tab session and the page was not reloaded. */
const GATE = `try{var k='bidec-film',n=(performance.getEntriesByType('navigation')[0]||{}).type;if(sessionStorage.getItem(k)&&n!=='reload'){document.documentElement.classList.add('film-skip')}else{sessionStorage.setItem(k,'1')}}catch(e){}`

/** The departments that start apart, as words in the dark (positions in % of the screen). */
const WORDS: Array<[string, number, number]> = [
  ['Finance', 16, 24],
  ['Inventory', 74, 18],
  ['Sales & CRM', 82, 52],
  ['Projects', 12, 62],
  ['HR', 58, 78],
  ['Procurement', 30, 84],
  ['Manufacturing', 64, 32],
  ['Real estate', 36, 40],
]

type Act = 'scatter' | 'gather' | 'reveal' | 'open'
const actAt = (t: number): Act => (t < FILM.gather[0] ? 'scatter' : t < FILM.reveal ? 'gather' : t < FILM.open ? 'reveal' : 'open')

/**
 * The homepage's opening film (~7.5 s): once per browser session, and again
 * whenever the page is reloaded; not when the visitor returns to the homepage
 * from another page in the same session.
 *
 * Three acts in a letterboxed frame: departments drift apart in the dark;
 * they are drawn to the centre as thousands of particles gather into one
 * living core; the logo and the line arrive under a light sweep. An iris then
 * opens from the core onto the homepage. Skip or Esc ends it at once; reduced
 * motion never plays it; without JavaScript a CSS fallback lifts it.
 */
export function OpeningFilm() {
  const clock = useRef(0)
  const [state, setState] = useState<'play' | 'skipping' | 'gone'>('play')
  const [act, setAct] = useState<Act>('scatter')
  const [lite, setLite] = useState(false)
  const [ready, setReady] = useState(false)
  const start = useRef<number | null>(null)

  const finish = useCallback(() => {
    document.documentElement.classList.remove('film-on')
    document.documentElement.classList.add('film-done')
    setState('gone')
  }, [])
  const skip = useCallback(() => setState((s) => (s === 'play' ? 'skipping' : s)), [])

  useEffect(() => {
    const tier = detectTier()
    if (tier === 'poster' || document.documentElement.classList.contains('film-skip')) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the tier is only known in the browser
      setState('gone')
      return
    }
    setLite(tier === 'lite')
    document.documentElement.classList.add('film-on')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && skip()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('film-on')
    }
  }, [skip])

  // the film's clock starts on the scene's first frame
  useEffect(() => {
    if (!ready || state !== 'play') return
    let raf = 0
    let last: Act = 'scatter'
    const tick = (now: number) => {
      if (start.current === null) start.current = now
      const t = (now - start.current) / 1000
      clock.current = t
      const a = actAt(t)
      if (a !== last) {
        last = a
        setAct(a)
      }
      if (t >= FILM.end) finish()
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ready, state, finish])

  // a device that cannot draw the scene in time steps aside
  useEffect(() => {
    if (ready || state !== 'play') return
    const id = setTimeout(skip, 2800)
    return () => clearTimeout(id)
  }, [ready, state, skip])

  useEffect(() => {
    if (state !== 'skipping') return
    const id = setTimeout(finish, 600)
    return () => clearTimeout(id)
  }, [state, finish])

  if (state === 'gone') return null
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: GATE }} />
      <div className={state === 'skipping' ? 'film is-skipping' : 'film'} data-act={act} data-ready={ready ? '' : undefined} role="dialog" aria-modal="false" aria-label={al('BidecERP opening film')}>
        <div className="film__stage" aria-hidden="true">
          <OpeningCanvas clock={clock} lite={lite} onReady={() => setReady(true)} />
        </div>
        <ul className="film__words" aria-hidden="true">
          {WORDS.map(([w, x, y], i) => (
            <li key={w} style={{ ['--x' as string]: `${x}%`, ['--y' as string]: `${y}%`, ['--i' as string]: i }}>
              {al(w)}
            </li>
          ))}
        </ul>
        <div className="film__shade" aria-hidden="true" />
        <div className="film__bars" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="film__copy" aria-live="polite">
          <p className="film__line film__line--1">{al('Finance, sales, stock and projects, each in its own system.')}</p>
          <p className="film__line film__line--2">{al('BidecERP brings them into one.')}</p>
        </div>
        <div className="film__title">
          <img src="/brand/bidecerp-logo-white.png" alt="BidecERP" width={1167} height={208} className="film__logo" />
          <p className="film__headline">
            <span>{al('Complex Operations.')}</span> <span>{al('One Connected Intelligence.')}</span>
          </p>
        </div>
        <div className="film__ui">
          <div className="film__progress" aria-hidden="true">
            <i style={{ animationDuration: `${FILM.end}s` }} />
          </div>
          <button type="button" className="film__skip" onClick={skip}>
            {al('Skip intro')}
          </button>
        </div>
      </div>
    </>
  )
}
