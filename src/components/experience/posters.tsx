/**
 * Drawn fallbacks for each scene: shown before WebGL loads, and permanently
 * for reduced motion, Save-Data or devices without WebGL2. Same composition,
 * isometric line drawing, no raster assets.
 */
const iso = (x: number, y: number, z: number): [number, number] => [400 + (x - z) * 34, 300 + (x + z) * 17 - y * 38]

const slabPath = (cx: number, cy: number, cz: number, w: number, d: number) => {
  const p = [iso(cx - w / 2, cy, cz - d / 2), iso(cx + w / 2, cy, cz - d / 2), iso(cx + w / 2, cy, cz + d / 2), iso(cx - w / 2, cy, cz + d / 2)]
  return `M${p.map((q) => q.join(' ')).join('L')}Z`
}

export function HeroPoster({ className }: { className?: string }) {
  const levels = Array.from({ length: 6 }, (_, i) => i)
  return (
    <svg viewBox="0 0 800 600" className={className} fill="none" preserveAspectRatio="xMidYMid meet">
      {levels.map((i) => (
        <path key={i} d={slabPath(Math.sin(i * 1.3) * 0.35, i * 0.95 + 0.6, Math.cos(i * 1.1) * 0.25, 5.2 - (i % 2) * 0.6, 3.6 + (i % 3) * 0.3)} fill={i === 5 ? '#d8c6a1' : '#eef0ea'} stroke="#202522" strokeOpacity="0.6" />
      ))}
      {[[-1.9, -1.3], [1.9, -1.3], [-1.9, 1.3], [1.9, 1.3]].map(([x, z], i) => {
        const [x1, y1] = iso(x, 0.4, z)
        const [x2, y2] = iso(x, 5.8, z)
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#202522" strokeWidth="1.5" />
      })}
    </svg>
  )
}

export function FragmentedPoster({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 600" className={className} fill="none">
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={slabPath(0, i * 0.72 + 1.5, 0, 4.4, 3)} fill="#eef0ea" stroke="#202522" strokeOpacity="0.65" />
      ))}
      <path d={`M${iso(-1.9, 1.6, 1.2).join(' ')}L${iso(-1.6, 3, 1.3).join(' ')}L${iso(-1.9, 4.4, 0.4).join(' ')}L${iso(-1.2, 5.9, 1.2).join(' ')}`} stroke="#202522" strokeOpacity="0.55" strokeWidth="2" />
      <path d={`M${iso(1.9, 2.3, -1.2).join(' ')}L${iso(1.7, 3.7, -0.4).join(' ')}L${iso(1.9, 5.1, -1.2).join(' ')}`} stroke="#202522" strokeOpacity="0.55" strokeWidth="2" />
    </svg>
  )
}

export function LifecyclePoster({ className }: { className?: string }) {
  const s = 0.42
  const p = (x: number, y: number, z: number) => iso(x * s, y * s, z * s)
  const box = (x: number, y: number, z: number, w: number, h: number, d: number) => {
    const top = [p(x - w / 2, y + h, z - d / 2), p(x + w / 2, y + h, z - d / 2), p(x + w / 2, y + h, z + d / 2), p(x - w / 2, y + h, z + d / 2)]
    return `M${top.map((q) => q.join(' ')).join('L')}Z`
  }
  return (
    <svg viewBox="0 0 800 600" className={className} fill="none">
      <path d={box(0, 0, 0, 26, 0, 18)} fill="#202924" stroke="#f7f7f2" strokeOpacity="0.15" />
      {Array.from({ length: 9 }, (_, f) => (
        <path key={f} d={box(0, 0.6 + f * 1.1, 0, 14, 0, 9)} fill={f === 8 ? '#d8c6a1' : 'none'} fillOpacity="0.15" stroke="#eef0ea" strokeOpacity={0.25 + f * 0.07} />
      ))}
    </svg>
  )
}
