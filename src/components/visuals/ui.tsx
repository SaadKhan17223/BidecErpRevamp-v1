import type { CSSProperties, ReactNode } from 'react'

import { Defs } from './iso'
import { al, trs } from '@/i18n/builtin'

/** A small 2D kit for the product-style visuals: frames, panels, bars, chips. */
export const dl = (s: number): CSSProperties => ({ animationDelay: `${s}s` })
export const INK = '#202522'
export const MUTED = '#5f6764'
export const SAGE = '#66907c'
export const SAGE_LT = '#9fbcae'
export const SAND = '#b48f4c'
export const SAND_LT = '#e9dcc0'
export const LINE = 'rgba(32,37,34,.08)'
const FONT = 'var(--font-text, Manrope), system-ui'
const MONO = 'var(--font-mono, ui-monospace)'

export function Frame({ label, children, glow = true }: { label: string; children: ReactNode; glow?: boolean }) {
  return (
    <svg className="vz__svg" viewBox="0 0 640 500" role="img" aria-label={al(label)}>
      <Defs />
      {glow && <ellipse cx="320" cy="290" rx="300" ry="170" fill="url(#vz-glow)" opacity=".3" />}
      {children}
    </svg>
  )
}

export function Panel({ x, y, w, h, title, meta, dark = false, children, className, style }: { x: number; y: number; w: number; h: number; title?: string; meta?: string; dark?: boolean; children?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <g transform={`translate(${x} ${y})`} className={className} style={style}>
      <rect width={w} height={h} rx="16" fill={dark ? '#1b211e' : '#fff'} stroke={dark ? 'none' : LINE} filter="url(#vz-shadow)" />
      {title && (
        <text x="18" y="28" fontSize="12" fontWeight="600" fill={dark ? '#e8efe9' : INK} fontFamily={FONT}>
          {trs(title)}
        </text>
      )}
      {meta && (
        <text x={w - 18} y="28" textAnchor="end" fontSize="10" fill={dark ? '#9fb3a8' : MUTED} fontFamily={MONO}>
          {trs(meta)}
        </text>
      )}
      {children}
    </g>
  )
}

export function T({ x, y, children, size = 10.5, fill = '#3b4440', weight = 400, anchor, mono = false }: { x: number; y: number; children: ReactNode; size?: number; fill?: string; weight?: number; anchor?: 'start' | 'middle' | 'end'; mono?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor} fontFamily={mono ? MONO : FONT} letterSpacing={mono ? '.04em' : undefined}>
      {trs(children)}
    </text>
  )
}

export function Chip({ x, y, children, tone = 'sage', w }: { x: number; y: number; children: string; tone?: 'sage' | 'sand' | 'blue' | 'red' | 'grey'; w?: number }) {
  const c = { sage: ['#e2f1e8', '#1f6b45'], sand: ['#f6ecd5', '#8a6a2c'], blue: ['#e6eef6', '#23507a'], red: ['#fbe6e3', '#a3271b'], grey: ['#eef0ee', '#4a524e'] }[tone]
  const width = w ?? children.length * 6 + 18
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height="18" rx="9" fill={c[0]} />
      <text x={width / 2} y="12.5" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={c[1]} fontFamily={FONT}>
        {trs(children)}
      </text>
    </g>
  )
}

/** A horizontal bar that fills from the left when the visual comes into view. */
export function Bar({ x, y, w, v, h = 8, fill = SAGE, track = '#eef2ef', delay = 0 }: { x: number; y: number; w: number; v: number; h?: number; fill?: string; track?: string; delay?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={track} />
      <rect x={x} y={y} width={Math.max(h, w * v)} height={h} rx={h / 2} fill={fill} className="vz-grow-x" style={dl(delay)} />
    </g>
  )
}

export function Check({ x, y, delay = 0, on = true }: { x: number; y: number; delay?: number; on?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} className={on ? 'vz-pop' : undefined} style={dl(delay)}>
      <circle r="8" fill={on ? '#e2f1e8' : '#f1f3f1'} stroke={on ? 'none' : 'rgba(32,37,34,.15)'} />
      {on && <path d="M-3.6 0.3l2.5 2.5 4.8-5" stroke="#1f6b45" strokeWidth="1.8" fill="none" strokeLinecap="round" />}
    </g>
  )
}

export function Avatar({ x, y, i = 0, r = 12 }: { x: number; y: number; i?: number; r?: number }) {
  const tones = ['#dfe8e2', '#e9e4d6', '#e3e6ea', '#efe6dc', '#e4ebe7']
  const inks = ['#2f6a52', '#8a6a2c', '#23507a', '#7a4b2c', '#3b4440']
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={tones[i % 5]} />
      <circle cy={-r * 0.22} r={r * 0.34} fill={inks[i % 5]} opacity=".55" />
      <path d={`M${-r * 0.62} ${r * 0.62} Q0 ${r * 0.05} ${r * 0.62} ${r * 0.62}`} fill={inks[i % 5]} opacity=".55" />
    </g>
  )
}

export function Logo({ file, x, y, h, w }: { file: string; x: number; y: number; h: number; w: number }) {
  return <image href={`/logos/platforms/${file}.png`} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid meet" />
}

export function Label({ at, children, tone = 'paper' }: { at: [number, number]; children: string; tone?: 'paper' | 'ink' | 'sage' }) {
  const width = children.length * 6.6 + 24
  const bg = tone === 'ink' ? INK : tone === 'sage' ? SAGE : '#fff'
  const fg = tone === 'paper' ? INK : '#f7f7f2'
  return (
    <g transform={`translate(${at[0] - width / 2} ${at[1] - 12})`}>
      <rect width={width} height="24" rx="12" fill={bg} stroke={tone === 'paper' ? 'rgba(32,37,34,.12)' : 'none'} filter="url(#vz-shadow)" />
      <text x={width / 2} y="16" textAnchor="middle" fontSize="11" fontWeight="600" fill={fg} fontFamily={FONT}>
        {trs(children)}
      </text>
    </g>
  )
}
