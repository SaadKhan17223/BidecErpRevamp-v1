import { Box, Defs, Grid, iso, Plate, Tag, type Pt } from './iso'
import { Bar, Check, Chip, dl, Frame, INK, Logo, MUTED, Panel, SAGE, SAND, T } from './ui'
import { al } from '@/i18n/builtin'

/**
 * Case studies (before and after for each project), the case-study and
 * services indexes, the Real Estate ERP page, the construction and real estate
 * industries and the About page: each its own picture.
 */

/** Before (scattered tools) and after (one system), for one project. */
function BeforeAfter({ label, before, after, logo, metric, metricLabel }: { label: string; before: string[]; after: string; logo?: [string, number]; metric?: string; metricLabel?: string }) {
  return (
    <Frame label={label}>
      <T x={60} y={64} mono size={10} fill={MUTED}>
        BEFORE
      </T>
      {before.map((b, i) => (
        <g key={b} transform={`translate(${50 + (i % 2) * 120} ${84 + Math.floor(i / 2) * 70}) rotate(${(i % 3) * 3 - 3})`}>
          <rect width="108" height="50" rx="10" fill="#f3f1ea" stroke="rgba(32,37,34,.28)" strokeDasharray="4 4" />
          <T x={54} y={30} anchor="middle" size={11} fill="#3b4440" weight={600}>
            {b}
          </T>
        </g>
      ))}
      <path d="M300 200 H350" stroke={SAND} strokeWidth="3" markerEnd="none" pathLength={100} className="vz-draw" />
      <path d="M342 192 L352 200 L342 208" stroke={SAND} strokeWidth="3" fill="none" />
      <T x={380} y={64} mono size={10} fill={MUTED}>
        AFTER
      </T>
      <g transform="translate(370 84)" className="vz-pop" style={dl(0.6)}>
        <rect width="240" height="230" rx="20" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
        {logo ? <Logo file={logo[0]} x={20} y={20} w={logo[1]} h={28} /> : <T x={20} y={42} weight={600} fill={INK} size={14}>{after}</T>}
        {before.map((b, i) => (
          <g key={b} transform={`translate(20 ${74 + i * 34})`}>
            <Check x={8} y={-4} delay={0.9 + i * 0.2} />
            <T x={26} y={0} fill="#3b4440">
              {b}
            </T>
          </g>
        ))}
      </g>
      {metric && (
        <g transform="translate(370 340)" className="vz-float">
          <rect width="240" height="84" rx="18" fill={SAGE} />
          <T x={22} y={50} size={32} weight={600} fill="#fff">
            {metric}
          </T>
          <T x={120} y={46} size={11} fill="#e2efe8">
            {metricLabel ?? ''}
          </T>
        </g>
      )}
    </Frame>
  )
}

export const CaseLogistics = () => <BeforeAfter label="Logistics provider: bookings, warehouse, fleet and invoices moved from separate tools into Odoo; 38% less process time" before={['Bookings', 'Warehouse', 'Fleet costs', 'Invoices']} after="Odoo" logo={['odoo', 84]} metric="38%" metricLabel="less process time" />
export const CaseRealEstate = () => <BeforeAfter label="Real estate group: construction, sales, collections and subcontractors joined in the Real Estate ERP; 52% faster project closures" before={['Site costs', 'Bookings', 'Collections', 'Contractors']} after="Real Estate ERP" metric="52%" metricLabel="faster closures" />
export const CaseManufacturer = () => <BeforeAfter label="Manufacturer: exports, costing sheets and two entities brought into Microsoft Dynamics 365 for one close" before={['Exports', 'Cost sheets', 'Entity A', 'Entity B']} after="Dynamics 365" logo={['dynamics', 30]} />
export const CaseDistribution = () => <BeforeAfter label="Distribution firm: phone orders, stock checks, price lists and batch invoices automated in ERPNext; 45% less manual work" before={['Phone orders', 'Stock checks', 'Price lists', 'Batch invoices']} after="ERPNext" logo={['erpnext', 110]} metric="45%" metricLabel="less manual work" />

export const CASE_VISUALS: Record<string, () => React.JSX.Element> = {
  'logistics-provider-ksa-odoo': CaseLogistics,
  'real-estate-group-ksa-real-estate-erp': CaseRealEstate,
  'sme-manufacturer-dynamics-365': CaseManufacturer,
  'distribution-firm-erpnext': CaseDistribution,
}

/** Case-study index: the published results, as cards fanned out. */
export function CasesIndexVisual() {
  const cards: Array<[string, string, string]> = [
    ['38%', 'less process time', 'Logistics · Odoo'],
    ['52%', 'faster project closures', 'Real estate'],
    ['45%', 'less manual work', 'Distribution · ERPNext'],
  ]
  return (
    <Frame label="Results reported on BidecERP projects: 38% less process time, 52% faster project closures, 45% less manual work">
      {cards.map(([v, l, m], i) => (
        <g key={v} transform={`translate(${90 + i * 150} ${110 + (i % 2) * 40}) rotate(${-6 + i * 6})`} className="vz-pop" style={dl(0.2 + i * 0.3)}>
          <g className="vz-float" style={dl(i * 0.6)}>
            <rect width="190" height="230" rx="22" fill={i === 1 ? SAGE : '#fff'} stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
            <T x={22} y={92} size={46} weight={600} fill={i === 1 ? '#fff' : INK}>
              {v}
            </T>
            <T x={22} y={120} size={12} fill={i === 1 ? '#e2efe8' : '#3b4440'}>
              {l}
            </T>
            <T x={22} y={206} mono size={9.5} fill={i === 1 ? '#e2efe8' : MUTED}>
              {m.toUpperCase()}
            </T>
          </g>
        </g>
      ))}
    </Frame>
  )
}

/** Services index: the lifecycle as a track the project travels along. */
export function ServicesIndexVisual() {
  const stops = ['Consulting', 'Implementation', 'Customization', 'Integration', 'Migration', 'Training', 'Support']
  const d = 'M90 390 C 170 390 170 300 250 300 S 330 220 400 210 S 480 140 540 120'
  return (
    <Frame label="The seven services along one project lifecycle, from consulting to support">
      <path d={d} stroke="#e3e8e5" strokeWidth="18" fill="none" strokeLinecap="round" />
      <path d={d} pathLength={100} className="vz-draw" stroke={SAGE} strokeWidth="6" fill="none" strokeLinecap="round" />
      {stops.map((s, i) => {
        const t = i / (stops.length - 1)
        const x = 90 + t * 450
        const y = 390 - t * 270
        return (
          <g key={s} transform={`translate(${x} ${y})`} className="vz-pop" style={dl(0.3 + i * 0.25)}>
            <circle r="13" fill="#fff" stroke={i === 6 ? SAND : SAGE} strokeWidth="4" />
            <g transform={`translate(${i % 2 ? 14 : -14} ${i % 2 ? 40 : -34})`}>
              <rect x={-s.length * 3.6 - 12} y={-14} width={s.length * 7.2 + 24} height="26" rx="13" fill={i === 6 ? INK : '#fff'} stroke="rgba(32,37,34,.1)" filter="url(#vz-shadow)" />
              <T x={0} y={4} anchor="middle" weight={600} fill={i === 6 ? '#f7f7f2' : INK} size={11}>
                {s}
              </T>
            </g>
          </g>
        )
      })}
    </Frame>
  )
}

/** Real Estate ERP page: a tower's stacking plan with every unit's status. */
export function StackingPlanVisual() {
  const floors = 9
  const units = 6
  const s = (f: number, u: number) => ((f * 7 + u * 5) % 11 < 5 ? 'sold' : (f * 3 + u) % 7 === 0 ? 'reserved' : 'free')
  const col = { sold: SAGE, reserved: SAND, free: '#e8eeea' }
  return (
    <Frame label="A tower's stacking plan in the Real Estate ERP: every unit by floor, sold, reserved or available">
      <Panel x={40} y={40} w={380} h={420} title="Tower B · stacking plan" meta="54 units">
        {Array.from({ length: floors }, (_, f) => (
          <g key={f} transform={`translate(18 ${62 + (floors - 1 - f) * 38})`}>
            <T x={0} y={20} mono size={9} fill={MUTED}>
              {`F${f + 1}`}
            </T>
            {Array.from({ length: units }, (_, u) => {
              const st = s(f, u)
              return <rect key={u} x={30 + u * 52} y={4} width="46" height="28" rx="6" fill={col[st]} className={st === 'reserved' ? 'vz-blink' : 'vz-pop'} style={dl(0.05 * (f * units + u))} />
            })}
          </g>
        ))}
      </Panel>
      <Panel x={400} y={140} w={210} h={200} title="Availability" className="vz-float">
        {[
          ['Sold', SAGE, 0.56],
          ['Reserved', SAND, 0.11],
          ['Available', '#cfdcd5', 0.33],
        ].map(([a, c, v], i) => (
          <g key={String(a)} transform={`translate(18 ${62 + i * 42})`}>
            <rect width="10" height="10" rx="3" fill={String(c)} />
            <T x={18} y={9}>{String(a)}</T>
            <Bar x={0} y={18} w={174} v={Number(v)} fill={String(c)} delay={0.5 + i * 0.2} />
          </g>
        ))}
      </Panel>
    </Frame>
  )
}

/** Construction and engineering: a bridge being built span by span, with progress billing. */
export function BridgeVisual() {
  const O: Pt = [320, 290]
  return (
    <svg className="vz__svg" viewBox="0 0 640 500" role="img" aria-label={al('An infrastructure project being built span by span, with progress billed against each completed stage')}>
      <Defs />
      <ellipse cx="320" cy="300" rx="300" ry="150" fill="url(#vz-glow)" opacity=".35" />
      <Plate x={-220} y={-80} w={440} d={160} o={O} fill="#cfe1ea" stroke="none" />
      <Grid x={-220} y={-80} w={440} d={160} step={40} o={O} color="rgba(255,255,255,.45)" />
      {[-160, -60, 40, 140].map((x, i) => (
        <g key={x} className="vz-grow" style={dl(0.2 + i * 0.3)}>
          <Box x={x} y={-10} z={0} w={18} d={20} h={70} tone="mist" o={O} />
        </g>
      ))}
      {[0, 1, 2].map((k) => (
        <g key={k} className="vz-drop" style={dl(1 + k * 0.7)}>
          <Box x={-160 + k * 100} y={-14} z={70} w={118} d={28} h={10} tone={k === 2 ? 'sand' : 'paper'} o={O} />
        </g>
      ))}
      <path d={`M${iso(140, 0, 70, O).join(' ')} L${iso(200, 0, 70, O).join(' ')}`} stroke={SAND} strokeWidth="2" strokeDasharray="4 4" />
      <g transform="translate(400 40)" filter="url(#vz-shadow)" className="vz-float">
        <rect width="210" height="150" rx="14" fill="#fff" stroke="rgba(32,37,34,.08)" />
        <T x={16} y={28} weight={600} fill={INK} size={12}>
          Progress billing
        </T>
        {[
          ['Piers', 'Billed', 'sage'],
          ['Span 1–2', 'Billed', 'sage'],
          ['Span 3', 'Certifying', 'sand'],
        ].map(([a, b, t], i) => (
          <g key={a} transform={`translate(16 ${58 + i * 30})`}>
            <T x={0} y={0}>{a}</T>
            <Chip x={110} y={-12} tone={t as 'sage' | 'sand'} w={76}>
              {b}
            </Chip>
          </g>
        ))}
      </g>
      <Tag at={[140, 450]} tone="ink">
        Costs, subcontractors and billing in one
      </Tag>
    </svg>
  )
}

/** Real estate and property development: a master plan of plots, villas and towers selling. */
export function MasterPlanVisual() {
  const O: Pt = [320, 250]
  const villas: Array<[number, number, string]> = []
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) villas.push([-180 + c * 46, -40 + r * 46, (r * 4 + c) % 3 === 0 ? 'sand' : (r * 4 + c) % 4 === 1 ? 'sage' : 'paper'])
  return (
    <svg className="vz__svg" viewBox="0 0 640 500" role="img" aria-label={al('A community master plan with villas and towers, each plot shown as sold, reserved or available')}>
      <Defs />
      <ellipse cx="320" cy="300" rx="300" ry="150" fill="url(#vz-glow)" opacity=".35" />
      <Plate x={-200} y={-170} w={400} d={340} o={O} fill="#eef3ef" stroke="rgba(102,144,124,.25)" />
      <Plate x={-200} y={-90} w={400} d={30} o={O} fill="#dfe6e2" stroke="none" />
      <Plate x={-30} y={-170} w={30} d={340} o={O} fill="#dfe6e2" stroke="none" />
      {villas.map(([x, y, t], i) => (
        <g key={i} className="vz-pop" style={dl(0.1 + i * 0.08)}>
          <Box x={x} y={y} z={0} w={32} d={32} h={18} tone={t as 'sand' | 'sage' | 'paper'} o={O} />
        </g>
      ))}
      {[
        [40, -150, 120],
        [110, -150, 90],
        [40, -40, 70],
        [120, -30, 100],
      ].map(([x, y, h], i) => (
        <g key={i} className="vz-grow" style={dl(0.6 + i * 0.2)}>
          <Box x={x!} y={y!} z={0} w={46} d={46} h={h!} tone={i === 1 ? 'sage' : 'paper'} o={O} />
        </g>
      ))}
      <Panel x={426} y={330} w={190} h={110} title="Phase 1 sales" className="vz-float">
        <Bar x={18} y={50} w={154} v={0.64} fill={SAND} delay={0.6} />
        <T x={18} y={84} size={10} fill={MUTED}>
          Plots, villas and towers
        </T>
      </Panel>
      <Tag at={[130, 60]} tone="sage">
        Land to handover in one system
      </Tag>
    </svg>
  )
}

/** About: the company's journey, from one mission to a full ERP practice. */
export function JourneyVisual() {
  const steps: Array<[string, string]> = [
    ['Mission', 'Simplify operations'],
    ['Platforms', 'Odoo, Dynamics, ERPNext'],
    ['Product', 'Real Estate ERP'],
    ['Today', 'Consulting to support'],
  ]
  return (
    <Frame label="BidecERP's journey: a mission to simplify operations, then several ERP platforms, then its own Real Estate ERP, now the full lifecycle">
      <path d="M70 400 C 200 400 180 250 320 250 S 460 110 580 100" stroke="#e3e8e5" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M70 400 C 200 400 180 250 320 250 S 460 110 580 100" pathLength={100} className="vz-draw" stroke={SAGE} strokeWidth="5" fill="none" strokeLinecap="round" />
      {steps.map(([a, b], i) => {
        const pts: Array<[number, number]> = [
          [70, 400],
          [235, 300],
          [400, 200],
          [580, 100],
        ]
        const [x, y] = pts[i]!
        return (
          <g key={a} transform={`translate(${x} ${y})`} className="vz-pop" style={dl(0.4 + i * 0.4)}>
            <circle r="12" fill={i === 3 ? SAND : '#fff'} stroke={SAGE} strokeWidth="4" />
            <g transform={`translate(${i === 3 ? -190 : -20} ${i === 3 ? -84 : -86})`}>
              <rect width="170" height="58" rx="14" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
              <T x={16} y={24} weight={600} fill={INK} size={12}>
                {a}
              </T>
              <T x={16} y={43} size={10} fill={MUTED}>
                {b}
              </T>
            </g>
          </g>
        )
      })}
      <g transform="translate(60 60)">
        <rect width="210" height="34" rx="17" fill="#fff" stroke="rgba(32,37,34,.1)" filter="url(#vz-shadow)" />
        <circle cx="20" cy="17" r="5" fill={SAND} />
        <T x={34} y={22} size={11} weight={600} fill={INK}>
          Madinah, Saudi Arabia
        </T>
      </g>
    </Frame>
  )
}

