'use client'

import { useEffect, useRef, useState } from 'react'

import { STAGES, type Stage } from '@/components/experience/stages'
import { LifecycleVisual } from '@/components/visuals/LifecycleVisual'

/**
 * The development site inside the lifecycle
 * frame (an animated isometric drawing). It follows the section's tabs (system.js switches aria-selected on a
 * click or an arrow key): each stage builds the site up to that point and the
 * camera settles on it. Poster first; a still under reduced motion, on phones
 * and without WebGL (SceneMount).
 */
export function KitLifecycle({ first }: { first: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState<Stage>(asStage(first))

  useEffect(() => {
    const list = ref.current?.closest('section')?.querySelector('[data-life-tabs]')
    if (!list) return
    const read = () => {
      const on = list.querySelector('[role="tab"][aria-selected="true"]') as HTMLElement | null
      if (on?.dataset.stage) setStage(asStage(on.dataset.stage))
    }
    const mo = new MutationObserver(read)
    mo.observe(list, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] })
    return () => mo.disconnect()
  }, [])

  return (
    <div ref={ref} className="life__stage">
      <LifecycleVisual stage={stage} className="life__canvas" />
    </div>
  )
}

function asStage(s: string): Stage {
  return (STAGES as readonly string[]).includes(s) ? (s as Stage) : 'construction'
}
