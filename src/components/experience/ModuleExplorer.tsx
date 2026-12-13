'use client'

import dynamic from 'next/dynamic'
import Link from '@/components/ui/Link'
import { LazyMotion, m as Motion, useReducedMotion } from 'motion/react'

// Animation features load on demand, keeping Motion's core out of every page's bundle.
const motionFeatures = () => import('motion/react').then((mod) => mod.domAnimation)
import { useId, useRef, useState, type KeyboardEvent } from 'react'

import { ArrowIcon } from '@/components/ui/icons'
import { cx } from '@/lib/cx'

import { LifecyclePoster } from './posters'
import { SceneMount } from './SceneMount'
import type { Stage } from './stages'

const Lifecycle = dynamic(() => import('./scenes/Lifecycle'), { ssr: false })

export type ExplorerModule = { id: string; title: string; summary: string; href: string; stage: Stage }

/**
 * Real Estate ERP module explorer. A vertical WAI-ARIA tablist selects a
 * module; the 3D development site moves to the module's lifecycle stage and
 * the panel shows what the module covers. Every module's panel is in the HTML.
 */
export function ModuleExplorer({ modules, labels }: { modules: ExplorerModule[]; labels: { modules: string; open: string; stage: string; stages: Record<string, string> } }) {
  // Open on the first construction-stage module: the most complete view of the site.
  const [active, setActive] = useState(() => Math.max(0, modules.findIndex((m) => m.stage === 'construction')))
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId()
  const reduce = useReducedMotion()
  const current = modules[active]

  const focus = (i: number) => {
    const n = (i + modules.length) % modules.length
    setActive(n)
    tabs.current[n]?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') focus(active + 1)
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') focus(active - 1)
    else if (e.key === 'Home') focus(0)
    else if (e.key === 'End') focus(modules.length - 1)
    else return
    e.preventDefault()
  }

  return (
    <LazyMotion features={motionFeatures} strict>
    <div className="grid-page gap-y-10">
      <div className="col-span-full lg:col-span-4">
        <div role="tablist" aria-label={labels.modules} aria-orientation="vertical" onKeyDown={onKey} className="border-t border-rule-dark max-lg:flex max-lg:overflow-x-auto max-lg:border-t-0 max-lg:[scrollbar-width:none]">
          {modules.map((m, i) => (
            <button
              key={m.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              type="button"
              id={`${base}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={cx(
                'group flex w-full items-baseline gap-4 border-rule-dark py-3.5 text-start transition-colors max-lg:w-auto max-lg:shrink-0 max-lg:border-b-2 max-lg:px-3 lg:border-b',
                i === active ? 'text-paper max-lg:border-champagne' : 'text-paper-muted hover:text-paper max-lg:border-transparent',
              )}
            >
              <span aria-hidden="true" className={cx('label max-lg:hidden', i === active ? 'text-champagne' : 'text-accent')}>{String(i + 1).padStart(2, '0')}</span>
              <span className="whitespace-nowrap font-display font-semibold lg:whitespace-normal">{m.title}</span>
              <span aria-hidden="true" className={cx('ms-auto h-px w-6 bg-champagne transition-transform duration-[var(--duration-base)] max-lg:hidden', i === active ? 'scale-x-100' : 'scale-x-0')} />
            </button>
          ))}
        </div>
      </div>

      <div className="col-span-full lg:col-span-8">
        <SceneMount className="aspect-[4/3] w-full lg:aspect-[16/10]" poster={<LifecyclePoster className="size-full" />} render={(t) => <Lifecycle tier={t} stage={current.stage} />} />
        <div className="relative mt-8 min-h-48">
          {modules.map((m, i) => (
            <div key={m.id} role="tabpanel" id={`${base}-panel-${i}`} aria-labelledby={`${base}-tab-${i}`} hidden={i !== active} tabIndex={0}>
              {/* Content is always in the HTML (crawlable); only the active panel animates in. */}
              <Motion.div key={i === active ? `on-${m.id}` : m.id} initial={i === active && !reduce ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="[display:grid] gap-6 md:grid-cols-[1fr_auto] md:items-end">
                    <div>
                      <p className="label text-champagne">
                        {labels.stage}: {labels.stages[m.stage] ?? m.stage}
                      </p>
                      <h3 className="mt-3 text-h3 text-paper">{m.title}</h3>
                      {m.summary && <p className="mt-3 max-w-xl text-paper-muted">{m.summary}</p>}
                    </div>
                    <Link href={m.href} className="group inline-flex items-center gap-2 font-display font-semibold text-paper hover:text-champagne">
                      {labels.open}
                      <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </Link>
              </Motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </LazyMotion>
  )
}
