'use client'

import dynamic from 'next/dynamic'

import { LifecyclePoster } from './posters'
import { SceneMount } from './SceneMount'
import type { Stage } from './stages'

const Lifecycle = dynamic(() => import('./scenes/Lifecycle'), { ssr: false })

/** The development-site model fixed on one lifecycle stage (module page headers). */
export function LifecycleScene({ stage, className }: { stage: Stage; className?: string }) {
  return <SceneMount eager className={className} poster={<LifecyclePoster className="size-full" />} render={(tier) => <Lifecycle tier={tier} stage={stage} />} />
}
