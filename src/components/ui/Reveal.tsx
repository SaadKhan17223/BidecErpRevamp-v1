import type { ReactNode } from 'react'

import { cx } from '@/lib/cx'

/**
 * Marks content for a one-time rise-and-fade as it enters the viewport. The
 * effect is CSS-only and applied by RevealObserver; without JavaScript, or
 * with reduced motion, content is simply visible.
 */
export function Reveal({ children, className, delay = 0, as: As = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'span' }) {
  return (
    <As data-reveal="" style={delay ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined} className={cx(className)}>
      {children}
    </As>
  )
}
