import type { Locale } from '@/i18n/config'
import type { Page } from '@/payload-types'

export type LayoutBlock = NonNullable<Page['layout']>[number]
export type BlockOf<T extends LayoutBlock['blockType']> = Extract<LayoutBlock, { blockType: T }>
export type Tone = 'light' | 'alt' | 'dark'

/** Everything a block renderer receives besides its own data. */
export type BlockContext = {
  locale: Locale
  preview: boolean
  /** Two-digit section number for the eyebrow, e.g. "03". */
  index: string
  tone: Tone
  /** id for the section heading (aria-labelledby). */
  headingId: string
}
