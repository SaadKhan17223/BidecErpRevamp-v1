'use client'

import { useEffect } from 'react'

/**
 * Scroll storytelling for the inner pages: `[data-rise]` blocks rise in once as
 * they enter the screen (siblings stagger through `--rise-i`), `[data-parallax]`
 * layers drift at their own speed, and `[data-draw]` rails fill with the scroll.
 * Content is visible until this runs, and under reduced motion it never hides.
 */
export function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    const seen = new WeakSet<Element>()
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const scan = () => {
      document.querySelectorAll('[data-rise]').forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        const r = el.getBoundingClientRect()
        if (r.top < innerHeight * 0.95) el.classList.add('is-in')
        else io.observe(el)
      })
    }
    scan()
    root.classList.add('rise-on')
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })

    let raf = 0
    const tick = () => {
      raf = 0
      const vh = innerHeight
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.1
        const r = (el.parentElement ?? el).getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) return
        const mid = r.top + r.height / 2 - vh / 2
        el.style.translate = `0 ${(-mid * speed).toFixed(1)}px`
      })
      document.querySelectorAll<HTMLElement>('[data-draw]').forEach((el) => {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / Math.max(1, r.height)))
        el.style.setProperty('--draw', p.toFixed(3))
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    tick()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      mo.disconnect()
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return null
}
