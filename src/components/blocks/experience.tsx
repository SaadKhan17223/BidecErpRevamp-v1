import Image from 'next/image'

import { FragmentedSection } from '@/components/experience/FragmentedSection'
import { HeroScene } from '@/components/experience/HeroScene'
import { ModuleExplorer, type ExplorerModule } from '@/components/experience/ModuleExplorer'
import { STAGES, type Stage } from '@/components/experience/stages'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { PlaceholderNotice } from '@/components/ui/Editorial'
import { SectionHeading } from '@/components/ui/Section'
import { ui } from '@/i18n/ui'
import { getCollectionList } from '@/lib/cms'
import { cx } from '@/lib/cx'

import { mediaOf } from './media'
import { Actions } from './simple'
import type { BlockContext, BlockOf } from './types'

/**
 * Immersive hero. The headline, message and actions are server-rendered HTML
 * (the LCP element is the headline, never the canvas); the 3D structure sits
 * beside it and loads progressively.
 */
export function HeroSection({ block, ctx, first }: { block: BlockOf<'hero'>; ctx: BlockContext; first: boolean }) {
  const img = mediaOf(block.image)
  const HeadingTag = first ? 'h1' : 'h2'
  const withScene = block.scene === 'hero-sculpture'
  return (
    <div className={cx('grid-page relative gap-y-8', withScene && 'min-h-[calc(100svh-4rem)] items-end xl:min-h-[calc(100svh-4.5rem)]')}>
      {withScene && <HeroScene className="order-2 col-span-full -mx-[var(--spacing-gutter)] aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:end-[-3vw] lg:start-[36%] lg:order-none lg:mx-0 lg:aspect-auto" />}
      <div className={cx('relative col-span-full', withScene ? 'lg:col-span-7 lg:pb-[8vh]' : 'lg:col-span-9')}>
        {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
        <HeadingTag id={ctx.headingId} className={cx('mt-6 font-display font-semibold', withScene ? 'text-[clamp(2.5rem,1.6rem+3vw,4.75rem)] leading-[1.02] tracking-[-0.035em] lg:max-w-[16ch]' : 'text-display')}>
          {block.heading}
        </HeadingTag>
        {block.summary && <p className="mt-8 max-w-xl text-lead text-ink-muted">{block.summary}</p>}
        <div className="mt-10">
          <Actions primary={block.primaryCta} secondary={block.secondaryCta} ctx={ctx} size="lg" />
        </div>
      </div>
      {!withScene && img && (
        <div className="col-span-full">
          <Image src={img.src} alt={img.alt} width={img.width} height={img.height} priority={first} sizes="100vw" className="h-auto w-full" />
        </div>
      )}
    </div>
  )
}

export function SceneSection({ block, ctx }: { block: BlockOf<'scene'>; ctx: BlockContext }) {
  if (block.scene === 'fragmented-connected') {
    return <FragmentedSection index={ctx.index} eyebrow={block.eyebrow} heading={block.heading} intro={block.intro} steps={block.steps ?? []} textAlternative={block.textAlternative} headingId={ctx.headingId} />
  }
  // Other scenes are placed by their own page templates (Phase 6).
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} intro={block.intro ?? block.textAlternative} tone={ctx.tone === 'dark' ? 'dark' : 'light'} />
    </>
  )
}

/** Real Estate ERP showcase: the module list drives the 3D development site. */
export async function ModuleExplorerSection({ block, ctx }: { block: BlockOf<'module-explorer'>; ctx: BlockContext }) {
  const t = ui(ctx.locale)
  let items = await getCollectionList('real-estate-modules', ctx.locale, 24)
  if (block.modules?.length) {
    const ids = new Set(block.modules.map((m) => (typeof m === 'object' ? m.id : m)))
    items = items.filter((i) => ids.has(i.id as number))
  }
  if (!items.length && !ctx.preview) return null
  const stageOf = (s: unknown): Stage => (STAGES.includes(s as Stage) ? (s as Stage) : 'cross-cutting')
  const modules: ExplorerModule[] = items
    .map((i) => ({ id: String(i.id), title: i.title, summary: i.summary, href: i.href, stage: stageOf(i.extra.lifecycleStage), order: Number(i.extra.order ?? 100) }))
    .sort((a, b) => STAGES.indexOf(a.stage) - STAGES.indexOf(b.stage) || a.order - b.order)
  return (
    <>
      <SectionHeading id={ctx.headingId} index={ctx.index} eyebrow={block.eyebrow ?? ''} title={block.heading} intro={block.intro} tone="dark" />
      {modules.length ? (
        <div className="mt-16">
          <ModuleExplorer modules={modules} labels={{ modules: t.modules, open: t.openModule, stage: t.stage, stages: t.stages }} />
        </div>
      ) : (
        <div className="mt-10">
          <PlaceholderNotice heading={t.missingContent} notes={['No published Real Estate ERP modules yet.']} />
        </div>
      )}
    </>
  )
}
