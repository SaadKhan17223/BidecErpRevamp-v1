import Image from 'next/image'

/**
 * Opening brand sequence (≤ 2.4 s, once per browser session).
 *
 * Pure CSS on purpose: it starts with the first paint, needs no JavaScript
 * bundle, and can never block the page. The boot script in the root layout
 * skips it on repeat visits and ends it early on any input. The overlay ignores pointer input
 * (clicks reach the page beneath), any key, click, scroll or touch ends it
 * immediately, and reduced-motion users never see it. The page's HTML is
 * fully rendered underneath from the first byte. As the overlay lifts, the
 * hero's 3D structure is already assembling behind it.
 */
export function Opening() {
  return (
    <>
      <div aria-hidden="true" className="opening">
        <svg className="opening__grid" viewBox="0 0 1200 800" preserveAspectRatio="none" fill="none">
          {[150, 350, 600, 850, 1050].map((x, i) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="800" style={{ animationDelay: `${i * 60}ms` }} />
          ))}
          {[220, 400, 580].map((y, i) => (
            <line key={`h${y}`} x1="0" y1={y} x2="1200" y2={y} style={{ animationDelay: `${200 + i * 80}ms` }} />
          ))}
        </svg>
        <div className="opening__mark">
          <Image src="/brand/bidecerp-logo-white.png" alt="" width={1167} height={208} priority sizes="(min-width: 768px) 360px, 60vw" className="h-auto w-full" />
          <span className="opening__rule" />
        </div>
      </div>
    </>
  )
}
