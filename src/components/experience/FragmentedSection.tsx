'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

import { Eyebrow } from '@/components/ui/Eyebrow'
import { cx } from '@/lib/cx'

import { FragmentedPoster } from './posters'
import { useTier } from './quality'
import { SceneMount } from './SceneMount'

const Fragmented = dynamic(() => import('./scenes/Fragmented'), { ssr: false })

type Step = { id?: string | null; title: string; description?: string | null }

/**
 * Scroll-told transformation from fragmented to connected operations.
 * Desktop: the scene stays in view (CSS sticky) while scrolling through the
 * section; GSAP ScrollTrigger maps scroll position to scene progress and to
 * the active step. All steps are plain HTML, readable without the scene.
 */
export function FragmentedSection({ index, eyebrow, heading, intro, steps, textAlternative, headingId }: { index: string; eyebrow?: string | null; heading?: string | null; intro?: string | null; steps: Step[]; textAlternative: string; headingId: string }) {
  const section = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const [active, setActive] = useState(0)
  const tier = useTier()

  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!section.current) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '100% 0px' })
    io.observe(section.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    // GSAP loads only when the section is within a screen of the viewport.
    if (tier === 'poster' || !near || !section.current) return
    let cleanup = () => {}
    let cancelled = false
    ;(async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      if (cancelled || !section.current) return
      gsap.registerPlugin(ScrollTrigger)
      const st = ScrollTrigger.create({
        trigger: section.current,
        start: 'top 65%',
        end: 'bottom 85%',
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress
          setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)))
        },
      })
      cleanup = () => st.kill()
    })()
    return () => {
      cancelled = true
      cleanup()
    }
  }, [tier, near, steps.length])

  const animated = tier !== 'poster'
  return (
    <div ref={section} className={cx('grid-page gap-y-10', animated && 'lg:min-h-[180vh]')}>
      <div className={cx('col-span-full lg:col-span-5', animated && 'lg:sticky lg:top-24 lg:self-start')}>
        {eyebrow && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
        {heading && (
          <h2 id={headingId} className="mt-6 text-h2">
            {heading}
          </h2>
        )}
        {intro && <p className="mt-6 text-lead text-ink-muted">{intro}</p>}
        <ol className="mt-10 border-t border-rule-strong">
          {steps.map((s, i) => (
            <li key={s.id ?? i} aria-current={animated && i === active ? 'step' : undefined} className="group/step relative border-b border-rule-strong py-5">
              {/* Active step: ink title and a drawn rule. Inactive steps stay readable (AA contrast); no fading. */}
              <span aria-hidden="true" className={cx('absolute -top-px start-0 h-0.5 bg-ink transition-[width] duration-[var(--duration-slow)] ease-[var(--ease-architect)]', animated && i === active ? 'w-full' : 'w-0')} />
              <p className="flex items-baseline gap-4">
                <span className="label text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                <span className={cx('font-display text-h4 font-semibold transition-colors', animated && i !== active ? 'lg:text-ink-muted' : 'text-ink')}>{s.title}</span>
              </p>
              {s.description && <p className="mt-2 ps-10 text-small text-ink-muted">{s.description}</p>}
            </li>
          ))}
        </ol>
        <p className="sr-only">{textAlternative}</p>
      </div>
      <div className={cx('col-span-full lg:col-span-7', animated && 'lg:sticky lg:top-20 lg:h-[calc(100svh-6rem)] lg:self-start')}>
        <SceneMount className="aspect-square w-full lg:aspect-auto lg:h-full" poster={<FragmentedPoster className="size-full" />} render={(t) => <Fragmented tier={t} progress={progress} />} />
      </div>
    </div>
  )
}
