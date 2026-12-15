import type { CSSProperties, ReactNode } from 'react'

import { Box, C, Defs, Flow, Grid, iso, pathOf, Plate, S, SideLabel, Tag, type Pt } from './iso'
import { al, trs } from '@/i18n/builtin'

/**
 * One animated isometric scene per industry: the trade's own place (a
 * warehouse, a plant, a store, a clinic, a campus, a hotel, a fleet yard,
 * a fulfilment line) with the work moving through it. CSS-only motion.
 */
const O: Pt = [320, 270]
const dl = (s: number): CSSProperties => ({ animationDelay: `${s}s` })
const tr = (d: number, s = 0): CSSProperties => ({ ['--tx' as string]: `${(d * C).toFixed(1)}px`, ['--ty' as string]: `${(d * S).toFixed(1)}px`, animationDelay: `${s}s` }) as CSSProperties

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="vz__svg" viewBox="0 0 640 500" role="img" aria-label={al(label)}>
      <Defs />
      <ellipse cx="320" cy="300" rx="300" ry="150" fill="url(#vz-glow)" opacity=".35" />
      <Plate x={-190} y={-170} w={380} d={340} o={O} fill="#f1f5f2" stroke="rgba(102,144,124,.25)" />
      <Grid x={-190} y={-170} w={380} d={340} step={34} o={O} color="rgba(102,144,124,.12)" />
      {children}
    </svg>
  )
}

/** A road strip along x at depth y. */
function Road({ y, x0 = -190, x1 = 190, w = 40 }: { y: number; x0?: number; x1?: number; w?: number }) {
  return (
    <g>
      <Plate x={x0} y={y} w={x1 - x0} d={w} o={O} fill="#dfe6e2" stroke="none" />
      <path d={pathOf([iso(x0, y + w / 2, 0.5, O), iso(x1, y + w / 2, 0.5, O)])} stroke="#fff" strokeWidth="2" strokeDasharray="10 10" />
    </g>
  )
}

/** A small vehicle travelling along x. */
function Vehicle({ x, y, tone = 'paper', delay = 0, dist = 300, long = false }: { x: number; y: number; tone?: 'paper' | 'sage' | 'sand'; delay?: number; dist?: number; long?: boolean }) {
  return (
    <g className="vz-travel" style={{ ...tr(dist, delay), animationDuration: '6s' }}>
      <Box x={x} y={y} z={2} w={long ? 46 : 26} d={18} h={14} tone={tone} o={O} />
      <Box x={x + (long ? 46 : 26)} y={y + 2} z={2} w={12} d={14} h={10} tone="ink" o={O} />
    </g>
  )
}

function Card({ at, title, rows, w = 170 }: { at: Pt; title: string; rows: Array<[string, string?]>; w?: number }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]})`} filter="url(#vz-shadow)" className="vz-float">
      <rect width={w} height={34 + rows.length * 22} rx="12" fill="#fff" stroke="rgba(32,37,34,.08)" />
      <text x="14" y="23" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
        {trs(title)}
      </text>
      {rows.map(([a, b], i) => (
        <g key={a} transform={`translate(14 ${44 + i * 22})`}>
          <text y="0" fontSize="10" fill="#3b4440" fontFamily="var(--font-text)">
            {trs(a)}
          </text>
          {b && (
            <text x={w - 28} y="0" textAnchor="end" fontSize="10" fontWeight="600" fill="#2f6a52" fontFamily="var(--font-text)">
              {trs(b)}
            </text>
          )}
        </g>
      ))}
    </g>
  )
}

/* ---------------------------------------------------------------- scenes */
export function LogisticsVisual() {
  return (
    <Frame label="A warehouse with pallets on its dock and trucks leaving along the road, each shipment tracked to billing">
      <Road y={70} />
      <Box x={-150} y={-140} z={0} w={200} d={150} h={70} tone="paper" o={O} />
      <Box x={-150} y={-140} z={70} w={200} d={150} h={8} tone="sage" o={O} />
      <SideLabel x={-140} y={10} z={52} o={O} size={11} fill="#2f6a52">
        WAREHOUSE 2
      </SideLabel>
      {[0, 1, 2].map((k) => (
        <polygon key={k} points={[iso(-120 + k * 55, 10, 0, O), iso(-82 + k * 55, 10, 0, O), iso(-82 + k * 55, 10, 36, O), iso(-120 + k * 55, 10, 36, O)].map((p) => p.join(',')).join(' ')} fill="#2c3530" />
      ))}
      {[0, 1, 2, 3].map((k) => (
        <g key={k} className="vz-pop" style={dl(0.3 + k * 0.25)}>
          <Box x={80 + (k % 2) * 34} y={-110 + Math.floor(k / 2) * 34} z={0} w={26} d={26} h={22} tone="sand" o={O} />
        </g>
      ))}
      <Vehicle x={-190} y={80} delay={0} long />
      <Vehicle x={-190} y={80} delay={3} tone="sage" long />
      <Card at={[440, 40]} title="Shipment SH-118" rows={[['Picked', '✓'], ['Dispatched', '✓'], ['Invoiced', '✓']]} />
      <Tag at={[130, 440]} tone="sage">
        Fleet, warehouse and billing in one
      </Tag>
    </Frame>
  )
}

export function ManufacturingVisual() {
  return (
    <Frame label="A production plant with a conveyor carrying parts through quality checks into finished stock">
      <Box x={-160} y={-130} z={0} w={176} d={120} h={70} tone="paper" o={O} />
      <Box x={-160} y={-130} z={70} w={176} d={120} h={8} tone="sage" o={O} />
      {[-140, -90].map((x) => (
        <Box key={x} x={x} y={-110} z={78} w={30} d={30} h={14} tone="mist" o={O} />
      ))}
      <Box x={40} y={-140} z={0} w={22} d={22} h={140} tone="mist" o={O} />
      <g className="vz-smoke">
        <circle cx={iso(51, -129, 150, O)[0]} cy={iso(51, -129, 150, O)[1]} r="10" fill="#e2eae6" />
        <circle cx={iso(51, -129, 168, O)[0] + 10} cy={iso(51, -129, 168, O)[1]} r="14" fill="#eef2ef" />
      </g>
      {/* conveyor */}
      <Box x={-160} y={30} z={0} w={330} d={26} h={10} tone="ink" o={O} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k} className="vz-travel" style={{ ...tr(300, k * 1.5), animationDuration: '6s' }}>
          <Box x={-160} y={34} z={10} w={18} d={18} h={14} tone={k % 2 ? 'sand' : 'sage'} o={O} />
        </g>
      ))}
      <Box x={20} y={20} z={0} w={10} d={46} h={56} tone="sage" o={O} />
      <Box x={20} y={20} z={56} w={10} d={46} h={6} tone="sage" o={O} />
      <path d={pathOf([iso(25, 43, 50, O), iso(25, 43, 24, O)])} stroke="#3fae78" strokeWidth="3" className="vz-scan" />
      <Card at={[440, 60]} title="Work order WO-207" rows={[['Materials', 'issued'], ['Quality check', 'passed'], ['Unit cost', 'posted']]} />
      <Tag at={[140, 440]} tone="ink">
        Planning, quality and costing
      </Tag>
    </Frame>
  )
}

export function RetailVisual() {
  return (
    <Frame label="A row of stores sharing one stock count, with shelves restocking and sales flowing to the ledger">
      {[0, 1].map((k) => (
        <g key={k}>
          <Box x={-170 + k * 130} y={-120} z={0} w={110} d={90} h={64} tone="paper" o={O} />
          <path d={pathOf([iso(-170 + k * 130, -30, 50, O), iso(-60 + k * 130, -30, 50, O), iso(-60 + k * 130, -16, 40, O), iso(-170 + k * 130, -16, 40, O)], true)} fill={k ? '#d8c6a1' : '#86ad9a'} />
          <SideLabel x={-160 + k * 130} y={-30} z={20} o={O} size={10} fill="#2f6a52">
            {`STORE 0${k + 1}`}
          </SideLabel>
        </g>
      ))}
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <g key={`${r}${c}`} className="vz-lit" style={dl(0.2 + (r * 4 + c) * 0.18)}>
            <Box x={110 + c * 16} y={-30 + r * 30} z={0} w={12} d={20} h={14 + ((r + c) % 3) * 6} tone={(r + c) % 2 ? 'sand' : 'sage'} o={O} />
          </g>
        )),
      )}
      <Flow d={`M${iso(-115, -75, 64, O).join(' ')} Q 300 60 ${iso(136, 0, 30, O).join(' ')}`} delay={0.2} />
      <Flow d={`M${iso(15, -75, 64, O).join(' ')} Q 360 80 ${iso(136, 0, 30, O).join(' ')}`} delay={1.1} />
      <Card at={[24, 330]} title="Stock across stores" rows={[['Store 01', '142'], ['Store 02', '97'], ['Warehouse', '1,240']]} />
      <Tag at={[520, 430]} tone="sage">
        Prices and stock in sync
      </Tag>
    </Frame>
  )
}

export function HealthcareVisual() {
  const cross = iso(-60, 40, 104, O)
  return (
    <Frame label="A clinic building with its departments, staff rota and supplies tracked in one system">
      <Box x={-140} y={-100} z={0} w={160} d={140} h={96} tone="paper" o={O} />
      <Box x={20} y={-60} z={0} w={90} d={100} h={56} tone="mist" o={O} />
      <g transform={`translate(${cross[0]} ${cross[1] - 14})`}>
        <rect x="-16" y="-6" width="32" height="12" rx="2" fill="#66907c" />
        <rect x="-6" y="-16" width="12" height="32" rx="2" fill="#66907c" />
      </g>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <polygon key={`${r}${c}`} points={[iso(-130 + c * 30, 40, 16 + r * 26, O), iso(-112 + c * 30, 40, 16 + r * 26, O), iso(-112 + c * 30, 40, 30 + r * 26, O), iso(-130 + c * 30, 40, 30 + r * 26, O)].map((p) => p.join(',')).join(' ')} fill={(r + c) % 4 === 0 ? '#d8c6a1' : '#9fb8ab'} className={(r + c) % 4 === 0 ? 'vz-blink' : undefined} style={dl(c * 0.3)} />
        )),
      )}
      <circle cx={cross[0]} cy={cross[1] - 14} r="24" className="vz-ring" fill="none" stroke="#66907c" />
      <Card at={[430, 50]} title="Today" rows={[['Appointments', '86'], ['Staff on shift', '42'], ['Low stock items', '3']]} />
      <Tag at={[140, 440]} tone="ink">
        Billing, staff and inventory
      </Tag>
    </Frame>
  )
}

function Student({ at, tone, delay }: { at: Pt; tone: string; delay: number }) {
  return (
    <g className="vz-float" style={dl(delay)}>
      <ellipse cx={at[0]} cy={at[1] + 2} rx="11" ry="5" fill="rgba(27,42,34,.12)" />
      <path d={`M${at[0] - 9} ${at[1]} Q${at[0] - 9} ${at[1] - 20} ${at[0]} ${at[1] - 20} Q${at[0] + 9} ${at[1] - 20} ${at[0] + 9} ${at[1]} Z`} fill={tone} />
      <circle cx={at[0]} cy={at[1] - 27} r="7" fill="#f1e8d4" />
    </g>
  )
}

export function EducationVisual() {
  const flag = iso(-30, -90, 110, O)
  return (
    <Frame label="A campus with its main building and students arriving, admissions and fees tracked">
      <Box x={-150} y={-120} z={0} w={240} d={90} h={70} tone="paper" o={O} />
      <path d={pathOf([iso(-150, -75, 70, O), iso(90, -75, 70, O), iso(90, -75, 100, O), iso(-150, -75, 100, O)], true)} fill="none" />
      <Box x={-60} y={-110} z={70} w={60} d={70} h={30} tone="sage" o={O} />
      <path d={`M${flag[0]} ${flag[1]} v-46`} stroke="#3b4440" strokeWidth="2" />
      <path d={`M${flag[0]} ${flag[1] - 46} l26 7 l-26 7 z`} fill="#b48f4c" className="vz-wave" />
      <Plate x={-60} y={-30} w={60} d={160} o={O} fill="#e3d4b3" stroke="none" />
      {[
        [-40, 60, '#86ad9a'],
        [-10, 100, '#d2bf96'],
        [40, 30, '#66907c'],
        [-90, 40, '#a9c8b9'],
        [70, 80, '#86ad9a'],
      ].map(([x, y, t], i) => (
        <Student key={i} at={iso(Number(x), Number(y), 0, O)} tone={String(t)} delay={i * 0.4} />
      ))}
      <Card at={[440, 60]} title="Term 2" rows={[['Admissions', 'open'], ['Fees collected', '84%'], ['Timetables', 'set']]} />
      <Tag at={[140, 440]} tone="sage">
        Admissions, fees and staff
      </Tag>
    </Frame>
  )
}

export function HospitalityVisual() {
  return (
    <Frame label="A hotel tower with rooms lighting up as they are booked, and housekeeping and purchasing tracked">
      <Box x={-110} y={-90} z={0} w={130} d={100} h={180} tone="paper" o={O} />
      <Box x={-110} y={-90} z={180} w={130} d={100} h={8} tone="sage" o={O} />
      {Array.from({ length: 7 }, (_, r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <polygon key={`${r}${c}`} points={[iso(-100 + c * 24, 10, 12 + r * 24, O), iso(-86 + c * 24, 10, 12 + r * 24, O), iso(-86 + c * 24, 10, 26 + r * 24, O), iso(-100 + c * 24, 10, 26 + r * 24, O)].map((p) => p.join(',')).join(' ')} fill="#9fb8ab" className={(r * 5 + c) % 3 === 0 ? 'lv-sold' : undefined} style={dl(((r * 5 + c) % 9) * 0.4)} />
        )),
      )}
      <Plate x={40} y={-60} w={110} d={80} o={O} fill="#bcd8e4" stroke="rgba(32,37,34,.15)" />
      <Card at={[430, 70]} title="Tonight" rows={[['Occupancy', '78%'], ['Rooms to clean', '12'], ['Purchase orders', '4']]} />
      <Tag at={[140, 440]} tone="ink">
        Rooms, housekeeping and purchasing
      </Tag>
    </Frame>
  )
}

export function FleetVisual() {
  return (
    <Frame label="A fleet of vehicles on the road and one in the service bay, with maintenance and costs tracked per vehicle">
      <Road y={10} w={50} />
      <Vehicle x={-190} y={22} delay={0} />
      <Vehicle x={-190} y={22} delay={2} tone="sage" />
      <Vehicle x={-190} y={22} delay={4} tone="sand" />
      <Box x={-150} y={-140} z={0} w={120} d={110} h={60} tone="paper" o={O} />
      <path d={pathOf([iso(-30, -120, 0, O), iso(-30, -50, 0, O), iso(-30, -50, 44, O), iso(-30, -120, 44, O)], true)} fill="#2c3530" />
      <SideLabel x={-140} y={-30} z={40} o={O} size={10} fill="#2f6a52">
        SERVICE BAY
      </SideLabel>
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <Box x={30 + k * 44} y={-120} z={0} w={26} d={18} h={14} tone="paper" o={O} />
          <Box x={56 + k * 44} y={-118} z={0} w={10} d={14} h={10} tone="ink" o={O} />
        </g>
      ))}
      <Card at={[440, 300]} title="Vehicle KSA-4471" rows={[['Next service', '12 Jan'], ['Fuel this month', 'logged'], ['Cost per km', 'tracked']]} />
      <Tag at={[130, 80]} tone="sage">
        Maintenance and cost per vehicle
      </Tag>
    </Frame>
  )
}

export function EcommerceVisual() {
  return (
    <Frame label="Online orders arriving, parcels packed on a fulfilment line and shipped, each posted to accounting">
      <Box x={-160} y={-40} z={0} w={300} d={30} h={10} tone="ink" o={O} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k} className="vz-travel" style={{ ...tr(260, k * 1.4), animationDuration: '5.6s' }}>
          <Box x={-160} y={-36} z={10} w={22} d={20} h={16} tone="sand" o={O} />
        </g>
      ))}
      <Box x={110} y={-120} z={0} w={70} d={60} h={50} tone="paper" o={O} />
      <SideLabel x={116} y={-60} z={30} o={O} size={9} fill="#2f6a52">
        DISPATCH
      </SideLabel>
      <Vehicle x={-60} y={60} delay={0.5} tone="sage" dist={240} long />
      {/* the order arriving on a phone */}
      <g transform="translate(34 40)" filter="url(#vz-shadow)" className="vz-float">
        <rect width="120" height="200" rx="20" fill="#202522" />
        <rect x="8" y="10" width="104" height="180" rx="14" fill="#f7f7f2" />
        <text x="20" y="38" fontSize="10" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          {trs('New order')}
        </text>
        <text x="20" y="54" fontSize="9" fill="#5f6764" fontFamily="var(--font-mono)">
          #10482
        </text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x="20" y={70 + i * 26} width={80 - i * 14} height="14" rx="4" fill={i === 0 ? '#dfe9e4' : '#eef2ef'} />
        ))}
        <rect x="20" y="152" width="80" height="22" rx="11" fill="#66907c" className="vz-blink" />
      </g>
      <Card at={[440, 330]} title="Order #10482" rows={[['Paid', '✓'], ['Packed', '✓'], ['Posted to ledger', '✓']]} w={160} />
      <Tag at={[520, 70]} tone="ink">
        Store, stock and accounting linked
      </Tag>
    </Frame>
  )
}

export function SkylineVisual() {
  const blocks: Array<[number, number, number, 'paper' | 'sage' | 'mist' | 'sand']> = [
    [-160, -120, 70, 'paper'],
    [-90, -140, 130, 'mist'],
    [-20, -110, 90, 'paper'],
    [50, -140, 160, 'sage'],
    [-150, -20, 50, 'sand'],
    [-70, -10, 100, 'paper'],
    [10, 0, 60, 'mist'],
    [80, -30, 110, 'paper'],
  ]
  return (
    <Frame label="A district of buildings for different trades, each lit as its industry comes online">
      {blocks.map(([x, y, h, t], i) => (
        <g key={i} className="vz-grow" style={dl(i * 0.25)}>
          <Box x={x} y={y} z={0} w={54} d={54} h={h} tone={t} o={O} />
        </g>
      ))}
      <Flow d={`M${iso(-63, -113, 130, O).join(' ')} Q 330 -10 ${iso(77, -113, 160, O).join(' ')}`} delay={0.4} />
      <Flow d={`M${iso(-43, 17, 100, O).join(' ')} Q 380 120 ${iso(107, -3, 110, O).join(' ')}`} delay={1.2} />
      <Tag at={[120, 420]} tone="sage">
        Ten industries, one way of working
      </Tag>
    </Frame>
  )
}

/** Labels for a quick check by slug. */
export const INDUSTRY_VISUALS: Array<[RegExp, () => React.JSX.Element]> = [
  [/logistic|freight/, LogisticsVisual],
  [/manufactur|industrial/, ManufacturingVisual],
  [/retail|wholesale/, RetailVisual],
  [/health/, HealthcareVisual],
  [/educat/, EducationVisual],
  [/hospital|hotel/, HospitalityVisual],
  [/automotive|fleet/, FleetVisual],
  [/commerce/, EcommerceVisual],
]

