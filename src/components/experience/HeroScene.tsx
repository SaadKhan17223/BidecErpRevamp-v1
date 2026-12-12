'use client'

import dynamic from 'next/dynamic'

import { HeroPoster } from './posters'
import { SceneMount } from './SceneMount'

const HeroSculpture = dynamic(() => import('./scenes/HeroSculpture'), { ssr: false })

export function HeroScene({ className }: { className?: string }) {
  return <SceneMount eager className={className} poster={<HeroPoster className="size-full" />} render={(tier) => <HeroSculpture tier={tier} />} />
}
