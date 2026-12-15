import type { CSSProperties, ReactNode } from 'react'
import { trs } from '@/i18n/builtin'

/**
 * A tiny isometric kit for the service and module visuals: plain SVG, drawn
 * on the server, animated with CSS (visuals.css) so it costs no JavaScript.
 * x runs down-right, y down-left, z up.
 */
export const C = Math.cos(Math.PI / 6)
export const S = 0.5

export type Pt = [number, number]
export const iso = (x: number, y: number, z = 0, o: Pt = [320, 150]): Pt => [o[0] + (x - y) * C, o[1] + (x + y) * S - z]
const pts = (list: Pt[]) => list.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ')
export const pathOf = (list: Pt[], close = false) => `M${list.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(' L')}${close ? ' Z' : ''}`

export type Tone = 'paper' | 'sage' | 'ink' | 'sand' | 'mist' | 'glass'
const TONES: Record<Tone, [string, string, string]> = {
  paper: ['#ffffff', '#eef2ef', '#dde6e1'],
  mist: ['#f3f6f4', '#e2eae6', '#cfdcd5'],
  sage: ['#a9c8b9', '#86ad9a', '#66907c'],
  ink: ['#36413b', '#262e2a', '#1b211e'],
  sand: ['#f1e8d4', '#e4d6b6', '#d2bf96'],
  glass: ['rgba(255,255,255,.72)', 'rgba(236,242,239,.6)', 'rgba(214,226,220,.6)'],
}

type BoxProps = { x: number; y: number; z?: number; w: number; d: number; h: number; tone?: Tone; o?: Pt; stroke?: string; className?: string; style?: CSSProperties; children?: ReactNode }

/** A box: top, front-left and front-right faces. Children are drawn on its top face. */
export function Box({ x, y, z = 0, w, d, h, tone = 'paper', o, stroke = 'rgba(32,37,34,.18)', className, style, children }: BoxProps) {
  const [top, left, right] = TONES[tone]
  const P = (a: number, b: number, c: number) => iso(a, b, c, o)
  return (
    <g className={className} style={style}>
      <polygon points={pts([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={left} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      <polygon points={pts([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)])} fill={right} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      <polygon points={pts([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={top} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      {children}
    </g>
  )
}

/** A flat plate (a face lying on z), e.g. a ground or a sheet. */
export function Plate({ x, y, z = 0, w, d, fill = '#eef3f0', stroke = 'rgba(102,144,124,.35)', o, className, dash }: { x: number; y: number; z?: number; w: number; d: number; fill?: string; stroke?: string; o?: Pt; className?: string; dash?: string }) {
  const P = (a: number, b: number) => iso(a, b, z, o)
  return <polygon className={className} points={pts([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)])} fill={fill} stroke={stroke} strokeDasharray={dash} strokeLinejoin="round" />
}

/** A grid of lines on the ground plane. */
export function Grid({ x, y, w, d, step = 20, z = 0, o, color = 'rgba(102,144,124,.22)' }: { x: number; y: number; w: number; d: number; step?: number; z?: number; o?: Pt; color?: string }) {
  const lines: string[] = []
  for (let a = x; a <= x + w + 0.1; a += step) lines.push(pathOf([iso(a, y, z, o), iso(a, y + d, z, o)]))
  for (let b = y; b <= y + d + 0.1; b += step) lines.push(pathOf([iso(x, b, z, o), iso(x + w, b, z, o)]))
  return <path d={lines.join(' ')} stroke={color} strokeWidth="1" fill="none" />
}

/** Text laid on a top face, running along x. */
export function TopLabel({ x, y, z, children, size = 11, o, weight = 600, fill = '#202522', mono = false }: { x: number; y: number; z: number; children: ReactNode; size?: number; o?: Pt; weight?: number; fill?: string; mono?: boolean }) {
  const [tx, ty] = iso(x, y, z, o)
  return (
    <text transform={`matrix(${C} ${S} ${-C} ${S} ${tx.toFixed(1)} ${ty.toFixed(1)})`} fontSize={size} fontWeight={weight} fill={fill} fontFamily={mono ? 'var(--font-mono, ui-monospace)' : 'var(--font-text, Manrope), system-ui'} letterSpacing={mono ? '.06em' : '-.01em'}>
      {trs(children)}
    </text>
  )
}

/** Text on the front-left face (the +y side), running along x. */
export function SideLabel({ x, y, z, children, size = 10, o, fill = '#3b4440' }: { x: number; y: number; z: number; children: ReactNode; size?: number; o?: Pt; fill?: string }) {
  const [tx, ty] = iso(x, y, z, o)
  return (
    <text transform={`matrix(${C} ${S} 0 1 ${tx.toFixed(1)} ${ty.toFixed(1)})`} fontSize={size} fontWeight={600} fill={fill} fontFamily="var(--font-mono, ui-monospace)" letterSpacing=".08em">
      {trs(children)}
    </text>
  )
}

/** A flat, screen-facing tag (kept upright for legibility). */
export function Tag({ at, children, tone = 'paper', w = 0 }: { at: Pt; children: string; tone?: 'paper' | 'ink' | 'sage'; w?: number }) {
  const width = w || children.length * 6.6 + 22
  const bg = tone === 'ink' ? '#202522' : tone === 'sage' ? '#66907c' : '#ffffff'
  const fg = tone === 'paper' ? '#202522' : '#f7f7f2'
  return (
    <g transform={`translate(${at[0] - width / 2} ${at[1] - 12})`}>
      <rect width={width} height="24" rx="12" fill={bg} stroke={tone === 'paper' ? 'rgba(32,37,34,.12)' : 'none'} filter="url(#vz-shadow)" />
      <text x={width / 2} y="16" textAnchor="middle" fontSize="11" fontWeight="600" fill={fg} fontFamily="var(--font-text, Manrope), system-ui">
        {trs(children)}
      </text>
    </g>
  )
}

/**
 * Shared defs every visual uses (shadow, glows), rendered once per page by
 * <VisualDefs /> in the layout. A copy per drawing gave the page many elements
 * with the same id, and the first one could sit in a hidden menu; on phones the
 * browser then dropped every shape that pointed at it.
 */
export function Defs() {
  return null
}

export function VisualDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
      <filter id="vz-shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#1b2a22" floodOpacity=".14" />
      </filter>
      <radialGradient id="vz-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#9fd0b8" stopOpacity=".9" />
        <stop offset="1" stopColor="#9fd0b8" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="vz-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="1" stopColor="#dfe9e4" stopOpacity=".55" />
      </linearGradient>
      </defs>
    </svg>
  )
}

/** A line with a travelling pulse (path length normalised to 100). */
export function Flow({ d, color = '#66907c', pulse = '#b48f4c', delay = 0, dur = 2.6, width = 1.5, reverse = false }: { d: string; color?: string; pulse?: string; delay?: number; dur?: number; width?: number; reverse?: boolean }) {
  return (
    <g>
      <path d={d} pathLength={100} stroke={color} strokeOpacity=".55" strokeWidth={width} fill="none" strokeDasharray="2 3" />
      <path d={d} pathLength={100} className={reverse ? 'vz-flow vz-flow--rev' : 'vz-flow'} style={{ animationDelay: `${delay}s`, animationDuration: `${dur}s` }} stroke={pulse} strokeWidth={width + 2.5} strokeLinecap="round" fill="none" />
    </g>
  )
}
