'use client'

import dynamic from 'next/dynamic'

import { LifecyclePoster } from './posters'
import { SceneMount } from './SceneMount'
import type { Stage } from './stages'

const Lifecycle = dynamic(() => import('./scenes/Lifecycle'), { ssr: false })

/** The development-site model fixed on one lifecycle stage (module page headers). */
export function LifecycleScene({ stage, className, keepPoster, posterSrc }: { stage: Stage; className?: string; keepPoster?: boolean; posterSrc?: string }) {
  const poster = posterSrc ? <img src={posterSrc} alt="" className="size-full object-cover" /> : <LifecyclePoster className="size-full" />
  return <SceneMount eager keepPoster={keepPoster} className={className} poster={poster} render={(tier) => <Lifecycle tier={tier} stage={stage} />} />
}
