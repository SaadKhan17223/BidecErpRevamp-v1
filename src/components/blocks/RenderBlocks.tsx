import { Section } from '@/components/ui/Section'
import type { Locale } from '@/i18n/config'

import { getCollectionList } from '@/lib/cms'

import { CaseStudySection, CollectionSection, RelatedSection, relatedItems } from './collections'
import { HeroSection, ModuleExplorerSection, SceneSection } from './experience'
import {
  ComparisonSection,
  CtaSection,
  FaqSection,
  FeatureListSection,
  FullImageSection,
  ImageTextSection,
  LogoStripSection,
  ProcessSection,
  RichTextSection,
  StatisticsSection,
  TestimonialsSection,
  VideoSection,
} from './simple'
import type { BlockContext, LayoutBlock, Tone } from './types'
import { isKitBlock, KitBlock } from '@/components/kit/KitBlock'
import { ImpactStatsSection, PackagesSection, WhyPartnerSection } from './partner'

/** Blocks that default to the dark cinematic surface. */
const DARK_BY_DEFAULT = new Set(['module-explorer'])

/**
 * Renders a page-builder layout. Each block becomes one section with an
 * automatic number (01, 02 …) and an automatic surface that alternates light
 * and light-alternate, unless the editor picks one.
 */
export async function RenderBlocks({ blocks, locale, preview }: { blocks: LayoutBlock[] | null | undefined; locale: Locale; preview: boolean }) {
  // Blocks that list CMS content are left out entirely (not rendered as an
  // empty band, and not numbered) while nothing they list is published.
  // Preview keeps them so editors see the "nothing published yet" notice.
  const shown = (blocks ?? []).filter((b) => !b.hidden)
  const empty = preview ? shown.map(() => false) : await Promise.all(shown.map((b) => isEmpty(b, locale)))
  const visible = shown.filter((_, i) => !empty[i])

  // Plan numbers and surfaces first (plain loop), then render.
  // On kit pages (the homepage) sections carry no running numbers.
  const numbered = !visible.some(isKitBlock)
  const plan: Array<{ block: LayoutBlock; ctx: BlockContext; isHero: boolean; first: boolean }> = []
  let number = 0
  let alternate = false
  visible.forEach((block, i) => {
    if (isKitBlock(block)) {
      plan.push({ block, isHero: false, first: i === 0, ctx: { locale, preview, tone: 'light', index: '', headingId: `s-${block.id ?? i}` } })
      return
    }
    const isHero = block.blockType === 'hero'
    if (!isHero) number++
    let tone: Tone
    if ('tone' in block && block.tone && block.tone !== 'auto') tone = block.tone
    else if (DARK_BY_DEFAULT.has(block.blockType)) tone = 'dark'
    else if (isHero) tone = 'light'
    else {
      tone = alternate ? 'alt' : 'light'
      alternate = !alternate
    }
    plan.push({ block, isHero, first: i === 0, ctx: { locale, preview, tone, index: numbered ? String(number).padStart(2, '0') : '', headingId: `s-${block.id ?? i}` } })
  })

  return (
    <>
      {plan.map(({ block, ctx, isHero, first }) => {
        if (isKitBlock(block)) return <KitBlock key={ctx.headingId} block={block} locale={locale} preview={preview} />
        const content = renderBlock(block, ctx, first)
        if (!content) return null
        return (
          <Section key={ctx.headingId} id={block.anchor ?? undefined} tone={ctx.tone} guides={false} labelledBy={ctx.headingId} compact={isHero} className={isHero ? 'overflow-x-clip py-0! pt-8! pb-16! lg:pb-0!' : undefined}>
            {content}
          </Section>
        )
      })}
    </>
  )
}

function renderBlock(block: LayoutBlock, ctx: BlockContext, first: boolean) {
  switch (block.blockType) {
    case 'hero': return <HeroSection block={block} ctx={ctx} first={first} />
    case 'rich-text': return <RichTextSection block={block} ctx={ctx} />
    case 'image-text': return <ImageTextSection block={block} ctx={ctx} />
    case 'full-image': return <FullImageSection block={block} ctx={ctx} />
    case 'video': return <VideoSection block={block} ctx={ctx} />
    case 'scene': return <SceneSection block={block} ctx={ctx} />
    case 'feature-list': return <FeatureListSection block={block} ctx={ctx} />
    case 'statistics': return <StatisticsSection block={block} ctx={ctx} />
    case 'process': return <ProcessSection block={block} ctx={ctx} />
    case 'case-study-showcase': return <CaseStudySection block={block} ctx={ctx} />
    case 'testimonials': return <TestimonialsSection block={block} ctx={ctx} />
    case 'faq': return <FaqSection block={block} ctx={ctx} />
    case 'cta': return <CtaSection block={block} ctx={ctx} />
    case 'related': return <RelatedSection block={block} ctx={ctx} />
    case 'logo-strip': return <LogoStripSection block={block} ctx={ctx} />
    case 'module-explorer': return <ModuleExplorerSection block={block} ctx={ctx} />
    case 'comparison': return <ComparisonSection block={block} ctx={ctx} />
    case 'collection': return <CollectionSection block={block} ctx={ctx} />
    case 'impact-stats': return <ImpactStatsSection block={block} ctx={ctx} />
    case 'why-partner': return <WhyPartnerSection block={block} ctx={ctx} />
    case 'packages': return <PackagesSection block={block} ctx={ctx} />
    default: return null
  }
}

async function isEmpty(block: LayoutBlock, locale: Locale): Promise<boolean> {
  switch (block.blockType) {
    case 'collection': return (await getCollectionList(block.source, locale, block.limit ?? 12)).length === 0
    case 'case-study-showcase': return (await getCollectionList('case-studies', locale, 24)).length === 0
    case 'module-explorer': return (await getCollectionList('real-estate-modules', locale, 24)).length === 0
    case 'related': return relatedItems(block, locale).length === 0
    case 'kit-list': return (await getCollectionList(block.source, locale, block.limit ?? 10)).length === 0
    default: return false
  }
}
