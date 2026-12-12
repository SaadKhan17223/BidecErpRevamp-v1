import { cx } from '@/lib/cx'

/**
 * Technical section label: an index number, a hairline and a name, set in
 * IBM Plex Mono. Like a drawing-sheet reference: "02 ── Business challenges".
 */
export function Eyebrow({ index, children, tone = 'light', className }: { index?: string; children: React.ReactNode; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <p className={cx('label flex items-center gap-3', tone === 'light' ? 'text-ink-muted' : 'text-champagne', className)}>
      {index && <span aria-hidden="true" className={tone === 'light' ? 'text-accent-ink' : 'text-accent'}>{index}</span>}
      {index && <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />}
      <span>{children}</span>
    </p>
  )
}
