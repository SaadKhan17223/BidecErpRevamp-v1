/**
 * The hero's night ground: a slow aurora of the brand's sage and champagne,
 * and a field of contour lines, like a survey of terrain, drawn once on the
 * server (deterministic, no script) and drifting very slowly in CSS.
 */
function contours() {
  const out: string[] = []
  const cx = 820
  const cy = 300
  for (let r = 0; r < 16; r++) {
    const base = 70 + r * 44
    const pts: string[] = []
    const N = 96
    for (let k = 0; k <= N; k++) {
      const a = (k / N) * Math.PI * 2
      const wobble =
        Math.sin(a * 3 + r * 0.55) * (10 + r * 2.2) +
        Math.sin(a * 5 - r * 0.8) * (6 + r * 1.1) +
        Math.cos(a * 2 + r * 0.3) * (14 + r * 3)
      const rad = base + wobble
      pts.push(`${(cx + Math.cos(a) * rad * 1.35).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`)
    }
    out.push(`M${pts.join('L')}Z`)
  }
  return out
}

const PATHS = contours()

export function HeroGround() {
  return (
    <div className="hn-ground" aria-hidden="true">
      <i className="hn-aurora hn-aurora--a" />
      <i className="hn-aurora hn-aurora--b" />
      <i className="hn-aurora hn-aurora--c" />
      <svg className="hn-contours" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {PATHS.map((d, i) => (
          <path key={i} d={d} className={i % 5 === 4 ? 'is-index' : undefined} />
        ))}
      </svg>
    </div>
  )
}
