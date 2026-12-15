'use client'

import type { CSSProperties, ReactNode } from 'react'

import type { Stage } from '@/components/experience/stages'

import { Box, Defs, Flow, Grid, iso, pathOf, Plate, Tag, TopLabel, type Pt } from './iso'
import { al, trs } from '@/i18n/builtin'

/**
 * The development lifecycle as one site that grows with the chosen stage:
 * a surveyed plot, a drawn tower, the tower rising floor by floor under a
 * crane, units selling, a unit handed over, the building in service and the
 * company's books. Isometric SVG animated by CSS; it rests under reduced motion.
 */
const O: Pt = [320, 300]
const FLOORS = 7
const FH = 22
const X = -70
const Y = -55
const W = 130
const D = 110
const dl = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

/** A window on the tower's front-left face (the +y side). */
function winL(x: number, z: number, w = 14, h = 11): string {
  const y = Y + D
  return [iso(x, y, z, O), iso(x + w, y, z, O), iso(x + w, y, z + h, O), iso(x, y, z + h, O)].map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')
}
/** A window on the tower's front-right face (the +x side). */
function winR(y: number, z: number, d = 14, h = 11): string {
  const x = X + W
  return [iso(x, y, z, O), iso(x, y + d, z, O), iso(x, y + d, z + h, O), iso(x, y, z + h, O)].map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')
}

function Ground({ children }: { children?: ReactNode }) {
  return (
    <g>
      <Plate x={-200} y={-170} w={400} d={340} o={O} fill="#252c28" stroke="rgba(159,208,184,.18)" />
      <Grid x={-200} y={-170} w={400} d={340} step={34} o={O} color="rgba(159,208,184,.08)" />
      {/* the plot */}
      <Plate x={X - 30} y={Y - 30} w={W + 60} d={D + 60} o={O} fill="#2c3530" stroke="rgba(216,198,161,.45)" dash="5 5" />
      {children}
    </g>
  )
}

/** The tower; `floors` built, each with its windows. `lit` paints sold units. */
function Tower({ floors = FLOORS, rise = false, lit = false, glass = false }: { floors?: number; rise?: boolean; lit?: boolean; glass?: boolean }) {
  const out: ReactNode[] = []
  for (let f = 0; f < floors; f++) {
    const z = f * FH
    const cols = [0, 1, 2, 3, 4]
    const rcols = [0, 1, 2, 3]
    out.push(
      <g key={f} className={rise ? 'lv-rise' : undefined} style={rise ? dl(0.2 + f * 0.42) : undefined}>
        <Box x={X} y={Y} z={z} w={W} d={D} h={FH} tone={glass ? 'glass' : 'paper'} o={O} stroke="rgba(32,37,34,.25)" />
        {cols.map((c) => (
          <polygon key={`l${c}`} points={winL(X + 10 + c * 24, z + 6)} fill={lit && (c + f) % 3 === 0 ? '#d8c6a1' : '#9fb8ab'} className={lit && (c + f) % 3 === 0 ? 'lv-sold' : undefined} style={lit ? dl(0.3 + ((c * 3 + f * 5) % 11) * 0.28) : undefined} />
        ))}
        {rcols.map((c) => (
          <polygon key={`r${c}`} points={winR(Y + 10 + c * 25, z + 6)} fill={lit && (c + f) % 4 === 1 ? '#d8c6a1' : '#7f9b8d'} className={lit && (c + f) % 4 === 1 ? 'lv-sold' : undefined} style={lit ? dl(0.5 + ((c * 7 + f * 3) % 11) * 0.28) : undefined} />
        ))}
      </g>,
    )
  }
  return <g>{out}</g>
}

function Roof({ z }: { z: number }) {
  return <Box x={X + 30} y={Y + 25} z={z} w={40} d={36} h={14} tone="sage" o={O} />
}

/* ------------------------------------------------------------------ stages */
function Land() {
  const pegs: Array<[number, number]> = [
    [X - 30, Y - 30],
    [X + W + 30, Y - 30],
    [X + W + 30, Y + D + 30],
    [X - 30, Y + D + 30],
  ]
  return (
    <Ground>
      <path d={pathOf(pegs.map(([x, y]) => iso(x, y, 0, O)), true)} pathLength={100} className="vz-draw" stroke="#d8c6a1" strokeWidth="2" fill="none" />
      {pegs.map(([x, y], i) => (
        <g key={i} className="vz-pop" style={dl(0.4 + i * 0.3)}>
          <Box x={x - 3} y={y - 3} z={0} w={6} d={6} h={18} tone="sand" o={O} />
        </g>
      ))}
      <path d={pathOf([iso(X - 30, Y + D / 2, 1, O), iso(X + W + 30, Y + D / 2, 1, O)])} stroke="rgba(216,198,161,.5)" strokeDasharray="3 5" />
      <path d={pathOf([iso(X + W / 2, Y - 30, 1, O), iso(X + W / 2, Y + D + 30, 1, O)])} stroke="rgba(216,198,161,.5)" strokeDasharray="3 5" />
      <circle cx={iso(X + W / 2, Y + D / 2, 0, O)[0]} cy={iso(X + W / 2, Y + D / 2, 0, O)[1]} r="10" className="vz-ring" fill="none" stroke="#d8c6a1" />
      <Tag at={[150, 120]}>Plot surveyed</Tag>
      <Tag at={[500, 96]} tone="sage">
        Feasibility and approvals
      </Tag>
    </Ground>
  )
}

function Design() {
  const top = FLOORS * FH
  const corners: Array<[number, number]> = [
    [X, Y],
    [X + W, Y],
    [X + W, Y + D],
    [X, Y + D],
  ]
  return (
    <Ground>
      {/* the drawn tower: edges only */}
      {[0, top].map((z) => (
        <path key={z} d={pathOf(corners.map(([x, y]) => iso(x, y, z, O)), true)} pathLength={100} className="vz-draw" stroke="#9fd0b8" strokeWidth="1.5" fill={z ? 'rgba(159,208,184,.06)' : 'none'} />
      ))}
      {corners.map(([x, y], i) => (
        <path key={i} d={pathOf([iso(x, y, 0, O), iso(x, y, top, O)])} pathLength={100} className="vz-draw" style={dl(0.2 + i * 0.15)} stroke="#9fd0b8" strokeWidth="1.5" />
      ))}
      {Array.from({ length: FLOORS - 1 }, (_, f) => (
        <path key={f} d={pathOf([iso(X, Y + D, (f + 1) * FH, O), iso(X + W, Y + D, (f + 1) * FH, O), iso(X + W, Y, (f + 1) * FH, O)])} pathLength={100} className="vz-draw" style={dl(0.6 + f * 0.12)} stroke="rgba(159,208,184,.45)" strokeDasharray="4 4" fill="none" />
      ))}
      <g transform="translate(470 250)" filter="url(#vz-shadow)" className="vz-float">
        <rect width="150" height="96" rx="10" fill="#f7f7f2" />
        <text x="14" y="24" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          {trs('Unit mix')}
        </text>
        {[
          ['1 bed', 46],
          ['2 bed', 78],
          ['3 bed', 34],
        ].map(([l, v], i) => (
          <g key={String(l)} transform={`translate(14 ${38 + i * 18})`}>
            <text y="9" fontSize="9" fill="#5f6764" fontFamily="var(--font-text)">
              {trs(l)}
            </text>
            <rect x="40" y="2" width={Number(v)} height="8" rx="4" fill="#66907c" className="vz-grow-x" style={dl(0.8 + i * 0.2)} />
          </g>
        ))}
      </g>
      <Tag at={[150, 120]} tone="sage">
        Drawings and BOQ
      </Tag>
    </Ground>
  )
}

function Construction() {
  const built = 5
  const mast: Pt = [X + W + 40, Y - 20]
  const mastTop = iso(mast[0], mast[1], 230, O)
  const jibEnd = iso(X + 20, Y + 10, 230, O)
  const counter = iso(mast[0] + 50, mast[1] - 10, 230, O)
  const hook: Pt = [mastTop[0] + (jibEnd[0] - mastTop[0]) * 0.6, mastTop[1] + (jibEnd[1] - mastTop[1]) * 0.6]
  return (
    <Ground>
      <Tower floors={built} rise />
      {/* the next floor's frame */}
      <path d={pathOf([iso(X, Y + D, built * FH, O), iso(X, Y + D, (built + 1) * FH, O), iso(X + W, Y + D, (built + 1) * FH, O), iso(X + W, Y + D, built * FH, O)])} stroke="#d8c6a1" strokeDasharray="4 4" fill="none" className="vz-blink" />
      {/* tower crane */}
      <Box x={mast[0] - 6} y={mast[1] - 6} z={0} w={12} d={12} h={230} tone="sand" o={O} />
      <path d={pathOf([counter, mastTop, jibEnd])} stroke="#d8c6a1" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={pathOf([counter, iso(mast[0], mast[1], 262, O), jibEnd])} stroke="#d8c6a1" strokeWidth="1.2" fill="none" />
      <rect x={counter[0] - 10} y={counter[1] - 2} width="20" height="12" fill="#8a7a58" />
      <path d={`M${hook[0]} ${hook[1]} v70`} stroke="#d8c6a1" strokeWidth="1" />
      <g className="lv-hoist">
        <path d={`M${hook[0]} ${hook[1] + 70} v24`} stroke="#d8c6a1" strokeWidth="1" />
        <rect x={hook[0] - 16} y={hook[1] + 94} width="32" height="10" fill="#66907c" />
      </g>
      <Tag at={[140, 110]}>{al('of') === 'من' ? `الطابق ${built + 1} من ${FLOORS + 1}` : `Floor ${built + 1} of ${FLOORS + 1}`}</Tag>
      <Tag at={[520, 420]} tone="sage">
        Materials issued to site
      </Tag>
    </Ground>
  )
}

function Sales() {
  return (
    <Ground>
      <Tower lit />
      <Roof z={FLOORS * FH} />
      <g className="vz-pop" style={dl(0.8)}>
        <Tag at={[150, 150]} tone="sage">
          ● Booked
        </Tag>
      </g>
      <g className="vz-pop" style={dl(1.4)}>
        <Tag at={[520, 140]}>● Reserved</Tag>
      </g>
      <g transform="translate(456 300)" filter="url(#vz-shadow)" className="vz-float">
        <rect width="164" height="70" rx="10" fill="#f7f7f2" />
        <text x="14" y="24" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          {trs('Units sold')}
        </text>
        <rect x="14" y="38" width="136" height="8" rx="4" fill="#e2eae6" />
        <rect x="14" y="38" width="88" height="8" rx="4" fill="#b48f4c" className="vz-grow-x" style={dl(0.6)} />
      </g>
    </Ground>
  )
}

function Handover() {
  const unit = winL(X + 10 + 2 * 24, 3 * FH + 6)
  const at = iso(X + 10 + 2 * 24 + 7, Y + D, 3 * FH + 12, O)
  return (
    <Ground>
      <Tower />
      <Roof z={FLOORS * FH} />
      <polygon points={unit} fill="#d8c6a1" className="vz-blink" />
      <circle cx={at[0]} cy={at[1]} r="9" fill="none" stroke="#d8c6a1" className="vz-ring" />
      <path d={`M${at[0]} ${at[1]} C ${at[0] - 60} ${at[1] - 10}, ${110} ${at[1] - 40}, 96 ${at[1] - 70}`} pathLength={100} className="vz-draw" stroke="#d8c6a1" strokeDasharray="3 4" fill="none" />
      <g transform={`translate(24 ${at[1] - 170})`} filter="url(#vz-shadow)">
        <rect width="176" height="112" rx="12" fill="#f7f7f2" />
        <text x="14" y="24" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          {trs('Unit 0403 handover')}
        </text>
        {['Snags closed', 'Payments cleared', 'Keys issued'].map((t, i) => (
          <g key={t} transform={`translate(14 ${42 + i * 22})`} className="vz-pop" style={dl(0.6 + i * 0.5)}>
            <circle cx="7" cy="0" r="7" fill="#e2f1e8" />
            <path d="M3.5 0.2l2.4 2.4 4.4-4.6" stroke="#1f6b45" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <text x="22" y="4" fontSize="10" fill="#3b4440" fontFamily="var(--font-text)">
              {trs(t)}
            </text>
          </g>
        ))}
      </g>
    </Ground>
  )
}

function Operations() {
  const pts: Array<[number, number, number]> = [
    [X + 20, Y + D, 2 * FH + 10],
    [X + 90, Y + D, 5 * FH + 10],
    [X + W, Y + 40, 4 * FH + 10],
  ]
  return (
    <Ground>
      <Tower glass />
      <Roof z={FLOORS * FH} />
      {pts.map(([x, y, z], i) => {
        const p = iso(x, y, z, O)
        return (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r="6" fill="#d8c6a1" className="vz-blink" style={dl(i * 0.6)} />
            <circle cx={p[0]} cy={p[1]} r="6" fill="none" stroke="#d8c6a1" className="vz-ring" style={dl(i * 0.6)} />
          </g>
        )
      })}
      <g transform="translate(440 70)" filter="url(#vz-shadow)">
        <rect width="180" height="118" rx="12" fill="#f7f7f2" />
        <text x="14" y="24" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          {trs('Service requests')}
        </text>
        {[
          ['Lift, Tower B', 'Open'],
          ['AC, unit 0611', 'Assigned'],
          ['Leak, unit 0207', 'Done'],
        ].map(([a, b], i) => (
          <g key={a} transform={`translate(14 ${44 + i * 24})`}>
            <text y="4" fontSize="10" fill="#3b4440" fontFamily="var(--font-text)">
              {trs(a)}
            </text>
            <rect x="100" y="-8" width="56" height="16" rx="8" fill={i === 2 ? '#e2f1e8' : i === 1 ? '#e6eef6' : '#f6ecd5'} />
            <text x="128" y="3.5" textAnchor="middle" fontSize="9" fontWeight="600" fill={i === 2 ? '#1f6b45' : i === 1 ? '#23507a' : '#8a6a2c'} fontFamily="var(--font-text)">
              {trs(b)}
            </text>
          </g>
        ))}
      </g>
      <Tag at={[130, 430]} tone="sage">
        Leases, rent and maintenance
      </Tag>
    </Ground>
  )
}

function Company() {
  const hub = iso(160, -40, 40, O)
  const towerTop = iso(X + W / 2, Y + D / 2, FLOORS * FH, O)
  return (
    <Ground>
      <Tower glass />
      <Roof z={FLOORS * FH} />
      <Box x={130} y={-70} z={0} w={60} d={60} h={40} tone="sage" o={O} />
      <TopLabel x={136} y={-38} z={40} o={O} size={10} fill="#16201b">
        Finance
      </TopLabel>
      <Flow d={`M${towerTop[0].toFixed(1)} ${towerTop[1].toFixed(1)} Q ${((towerTop[0] + hub[0]) / 2 + 60).toFixed(1)} ${(Math.min(towerTop[1], hub[1]) - 20).toFixed(1)} ${hub[0].toFixed(1)} ${hub[1].toFixed(1)}`} color="#9fd0b8" pulse="#d8c6a1" dur={2} />
      <g transform="translate(24 60)" filter="url(#vz-shadow)">
        <rect width="190" height="120" rx="12" fill="#f7f7f2" />
        <text x="14" y="24" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          {trs('Project cost vs budget')}
        </text>
        {[62, 88, 74, 96, 80].map((v, i) => (
          <g key={i}>
            <rect x={18 + i * 32} y={108 - v * 0.7} width="14" height={v * 0.7} rx="3" fill="#cfdcd5" />
            <rect x={18 + i * 32} y={108 - v * 0.6} width="14" height={v * 0.6} rx="3" fill="#66907c" className="vz-grow" style={dl(0.3 + i * 0.15)} />
          </g>
        ))}
      </g>
      <Tag at={[500, 470]}>One ledger for every project</Tag>
    </Ground>
  )
}

const SCENES: Record<Stage, { label: string; draw: () => React.JSX.Element }> = {
  'land-and-planning': { label: 'A surveyed plot with its boundary pegs, ready for feasibility and approvals', draw: Land },
  design: { label: 'The tower drawn as a wireframe beside its unit mix', draw: Design },
  construction: { label: 'The tower rising floor by floor under a crane, materials issued to site', draw: Construction },
  sales: { label: 'The finished tower with units lighting up as they are booked and reserved', draw: Sales },
  handover: { label: 'One unit highlighted and its handover checklist completing', draw: Handover },
  operations: { label: 'The building in service with maintenance requests across its units', draw: Operations },
  'cross-cutting': { label: 'Every project feeding one company ledger, cost tracked against budget', draw: Company },
}

export function LifecycleVisual({ stage, className }: { stage: Stage; className?: string }) {
  const scene = SCENES[stage] ?? SCENES.construction
  const Draw = scene.draw
  return (
    <div className={className ? `lv ${className}` : 'lv'}>
      <svg key={stage} className="lv__svg" viewBox="0 0 640 520" role="img" aria-label={al(scene.label)}>
        <Defs />
        <ellipse cx="320" cy="320" rx="320" ry="170" fill="url(#vz-glow)" opacity=".16" />
        <Draw />
      </svg>
    </div>
  )
}

