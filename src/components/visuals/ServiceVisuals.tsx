import type { CSSProperties, ReactNode } from 'react'

import { Box, C, Defs, Flow, Grid, iso, pathOf, Plate, S, SideLabel, Tag, TopLabel, type Pt } from './iso'
import { al, trs } from '@/i18n/builtin'

/**
 * One animated isometric illustration per service. Each draws the service's
 * own subject (labels come from its process and deliverables in the CMS
 * content), runs on CSS alone and rests under reduced motion.
 */
const O: Pt = [320, 250]
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` }) as CSSProperties

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="vz__svg" viewBox="0 0 640 500" role="img" aria-label={al(label)}>
      <Defs />
      <ellipse cx="320" cy="300" rx="300" ry="150" fill="url(#vz-glow)" opacity=".35" />
      {children}
    </svg>
  )
}

/* ---------------------------------------------------- Strategy and consulting */
export function ConsultingVisual() {
  const tiers = [
    { z: 26, label: 'Data', tone: 'mist' as const },
    { z: 78, label: 'Processes', tone: 'glass' as const },
    { z: 130, label: 'Reporting', tone: 'glass' as const },
  ]
  const road: Pt[] = [iso(-150, 120, 0, O), iso(-60, 120, 0, O), iso(-60, 40, 0, O), iso(40, 40, 0, O), iso(40, 130, 0, O), iso(150, 130, 0, O)]
  const pins = [iso(-150, 120, 0, O), iso(-60, 80, 0, O), iso(-10, 40, 0, O), iso(40, 90, 0, O), iso(150, 130, 0, O)]
  return (
    <Frame label="Blueprint of a target ERP architecture in three layers, data, processes and reporting, with a five-step roadmap from discovery to decision">
      <Plate x={-170} y={-170} w={340} d={340} o={O} fill="#f1f5f2" />
      <Grid x={-170} y={-170} w={340} d={340} step={34} o={O} />
      {/* corner rails of the stack */}
      {[
        [-70, -70],
        [70, -70],
        [-70, 70],
        [70, 70],
      ].map(([x, y], i) => (
        <path key={i} d={pathOf([iso(x!, y!, 0, O), iso(x!, y!, 144, O)])} stroke="#66907c" strokeDasharray="3 4" strokeOpacity=".6" />
      ))}
      {tiers.map((t, i) => (
        <g key={t.label} className="vz-float" style={d(i * 0.6)}>
          <Box x={-70} y={-70} z={t.z} w={140} d={140} h={12} tone={t.tone} o={O} stroke="#66907c" />
          <SideLabel x={-62} y={70} z={t.z + 3} o={O} size={8} fill="#2f6a52">
            {`0${i + 1} ${t.label.toUpperCase()}`}
          </SideLabel>
          {i === 2 && (
            <g>
              {[0, 1, 2].map((k) => (
                <Box key={k} x={-10 + k * 22} y={10} z={t.z + 12} w={14} d={30} h={10 + k * 9} tone="sage" o={O} className="vz-grow" style={d(1 + k * 0.25)} />
              ))}
            </g>
          )}
        </g>
      ))}
      <path d={pathOf(road)} pathLength={100} className="vz-draw" stroke="#b48f4c" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {pins.map((p, i) => (
        <g key={i} className="vz-pop" style={d(0.8 + i * 0.35)}>
          <circle cx={p[0]} cy={p[1]} r="11" fill="#fff" stroke="#b48f4c" strokeWidth="2" />
          <text x={p[0]} y={p[1] + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#202522" fontFamily="var(--font-mono)">
            {trs(i + 1)}
          </text>
          {i === 4 && <circle cx={p[0]} cy={p[1]} r="11" className="vz-ring" fill="none" stroke="#b48f4c" />}
        </g>
      ))}
      <Tag at={[pins[0]![0] + 6, pins[0]![1] + 32]}>Discovery</Tag>
      <Tag at={[pins[4]![0] + 10, pins[4]![1] + 32]} tone="ink">
        Roadmap
      </Tag>
      <Tag at={[548, 92]} tone="sage">
        Target architecture
      </Tag>
    </Frame>
  )
}

/* ------------------------------------------------------------- Implementation */
export function ImplementationVisual() {
  const mods = [
    ['Finance', 0, 0],
    ['Sales', 1, 0],
    ['Inventory', 2, 0],
    ['Purchase', 0, 1],
    ['HR', 1, 1],
    ['Projects', 2, 1],
  ] as const
  const cell = 64
  return (
    <Frame label="ERP modules, finance, sales, inventory, purchase, HR and projects, lowering one by one into a single platform until it goes live">
      <Box x={-130} y={-95} z={0} w={260} d={190} h={26} tone="ink" o={O} />
      <SideLabel x={-118} y={95} z={9} o={O} fill="#c9d8d0">
        ONE PLATFORM
      </SideLabel>
      {mods.map(([, cx, cy], i) => (
        <Plate key={i} x={-110 + cx * (cell + 12)} y={-75 + cy * (cell + 12)} z={26} w={cell} d={cell} o={O} fill="#2f3833" stroke="rgba(159,208,184,.5)" dash="4 4" />
      ))}
      {mods.map(([label, cx, cy], i) => {
        const x = -110 + cx * (cell + 12)
        const y = -75 + cy * (cell + 12)
        return (
          <g key={label} className="vz-drop" style={d(i * 0.55)}>
            <Box x={x} y={y} z={26} w={cell} d={cell} h={30} tone={i % 3 === 1 ? 'sage' : 'paper'} o={O} stroke="rgba(32,37,34,.22)" />
            <TopLabel x={x + 8} y={y + 22} z={56} o={O} size={11}>
              {label}
            </TopLabel>
          </g>
        )
      })}
      <g className="vz-pop vz-late" style={d(3.6)}>
        <Tag at={[520, 100]} tone="sage">
          ✓ Go-live
        </Tag>
      </g>
      <Tag at={[118, 110]}>Scope confirmed</Tag>
      <Flow d={pathOf([[158, 122], [200, 160], [236, 170]])} delay={0.4} />
      <Flow d={pathOf([[482, 112], [446, 140], [420, 168]])} delay={1.2} reverse />
    </Frame>
  )
}

/* ------------------------------------------------- Configuration and customization */
export function CustomizationVisual() {
  const rows = [0, 1, 2, 3]
  return (
    <Frame label="An ERP form being configured: fields, rules toggling on and a report template, around a turning gear">
      <Box x={-140} y={-110} z={0} w={220} d={200} h={14} tone="paper" o={O} />
      <TopLabel x={-126} y={-88} z={14} o={O} size={13}>
        Sales order form
      </TopLabel>
      {rows.map((r) => (
        <g key={r}>
          <Plate x={-126} y={-70 + r * 34} z={14} w={110} d={22} o={O} fill="#f2f5f3" stroke="rgba(32,37,34,.16)" />
          <Plate x={-126} y={-70 + r * 34} z={14} w={40 + ((r * 23) % 50)} d={22} o={O} fill="#dfe9e4" stroke="none" className="vz-fill" />
          {/* toggle */}
          <Plate x={0} y={-66 + r * 34} z={14} w={44} d={14} o={O} fill={r % 2 ? '#86ad9a' : '#d9e2dd'} stroke="none" className={r % 2 ? 'vz-tog-bg' : ''} />
          <g className={`vz-toggle${r % 2 ? ' vz-toggle--on' : ''}`} style={{ ...d(r * 0.7), ['--tx' as string]: `${(26 * C).toFixed(1)}px`, ['--ty' as string]: `${(26 * S).toFixed(1)}px` }}>
            <Box x={2} y={-64 + r * 34} z={14} w={14} d={10} h={6} tone="paper" o={O} />
          </g>
        </g>
      ))}
      {/* a custom report block slotting in */}
      <g className="vz-drop" style={d(1.2)}>
        <Box x={100} y={-40} z={0} w={70} d={90} h={46} tone="sand" o={O} />
        <TopLabel x={108} y={-18} z={46} o={O} size={11}>
          Report
        </TopLabel>
        <TopLabel x={108} y={-4} z={46} o={O} size={8} mono fill="#6b5b3a">
          TEMPLATE
        </TopLabel>
      </g>
      <g transform="translate(520 120)">
        <g className="vz-spin">
          <path
            d="M-6,-38 L6,-38 L8,-28 L17,-24 L25,-31 L33,-23 L26,-15 L30,-6 L40,-4 L40,8 L30,10 L26,19 L33,27 L25,35 L17,28 L8,32 L6,42 L-6,42 L-8,32 L-17,28 L-25,35 L-33,27 L-26,19 L-30,10 L-40,8 L-40,-4 L-30,-6 L-26,-15 L-33,-23 L-25,-31 L-17,-24 L-8,-28 Z"
            transform="translate(0 -2)"
            fill="#66907c"
          />
          <circle r="13" fill="#f7f7f2" />
        </g>
      </g>
      <Tag at={[110, 92]}>Fields</Tag>
      <Tag at={[454, 210]} tone="ink">
        Rules
      </Tag>
      <Tag at={[548, 330]} tone="sage">
        Configured, then tested
      </Tag>
    </Frame>
  )
}

/* --------------------------------------------------------------- Integration */
export function IntegrationVisual() {
  const sats = [
    { label: 'Orders', x: -170, y: -40 },
    { label: 'Invoices', x: -40, y: -170 },
    { label: 'Customers', x: 100, y: -40 },
    { label: 'Reports', x: -40, y: 100 },
  ]
  const hubTop = iso(0, 0, 90, O)
  return (
    <Frame label="Systems for orders, invoices, customers and reports connected to the ERP, with data pulsing both ways and every connection monitored">
      <Plate x={-180} y={-180} w={340} d={340} o={O} fill="#f1f5f2" stroke="rgba(102,144,124,.25)" />
      <Grid x={-180} y={-180} w={340} d={340} step={34} o={O} color="rgba(102,144,124,.14)" />
      {sats.map((s, i) => {
        const top = iso(s.x + 35, s.y + 35, 40, O)
        const mid: Pt = [(top[0] + hubTop[0]) / 2, Math.min(top[1], hubTop[1]) - 60]
        return (
          <g key={s.label}>
            <Flow d={`M${top[0].toFixed(1)} ${top[1].toFixed(1)} Q${mid[0].toFixed(1)} ${mid[1].toFixed(1)} ${hubTop[0].toFixed(1)} ${hubTop[1].toFixed(1)}`} delay={i * 0.45} reverse={i % 2 === 1} dur={2.2} />
          </g>
        )
      })}
      {sats
        .slice()
        .sort((a, b) => a.x + a.y - (b.x + b.y))
        .map((s, i) => (
          <g key={s.label}>
            <Box x={s.x} y={s.y} z={0} w={70} d={70} h={40} tone="paper" o={O} />
            <TopLabel x={s.x + 8} y={s.y + 38} z={40} o={O} size={12}>
              {s.label}
            </TopLabel>
            <circle cx={iso(s.x + 60, s.y + 12, 40, O)[0]} cy={iso(s.x + 60, s.y + 12, 40, O)[1]} r="4" fill="#3fae78" className="vz-blink" style={d(i * 0.5)} />
          </g>
        ))}
      <g>
        <Box x={-45} y={-45} z={0} w={90} d={90} h={90} tone="sage" o={O} />
        <TopLabel x={-30} y={8} z={90} o={O} size={20} fill="#16201b">
          ERP
        </TopLabel>
        <circle cx={hubTop[0]} cy={hubTop[1]} r="26" className="vz-ring" fill="none" stroke="#66907c" />
      </g>
      <Tag at={[528, 96]} tone="ink">
        API · file · scheduled
      </Tag>
      <Tag at={[112, 420]} tone="sage">
        Errors alerted, not hidden
      </Tag>
    </Frame>
  )
}

/* ------------------------------------------------------------ Data migration */
export function MigrationVisual() {
  const legacy = [0, 1, 2, 3]
  const tiles: Array<[number, number]> = []
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) tiles.push([a, b])
  return (
    <Frame label="Legacy spreadsheets and records passing through a cleanse and mapping gate into a structured, reconciled ERP data grid">
      <Plate x={-220} y={-40} w={440} d={110} o={O} fill="#eef3f0" stroke="rgba(102,144,124,.25)" />
      {/* the legacy stack: uneven sheets */}
      {legacy.map((k) => (
        <g key={k} className="vz-float" style={d(k * 0.3)}>
          <Box x={-210 + (k % 2) * 8} y={-30 + ((k * 7) % 12)} z={k * 16} w={90} d={80} h={6} tone="sand" o={O} stroke="rgba(120,95,50,.35)" />
          {k === 3 &&
            [0, 1, 2, 3].map((r) => (
              <Plate key={r} x={-200} y={-18 + r * 14} z={k * 16 + 6} w={30 + ((r * 37) % 45)} d={6} o={O} fill="#cdb98c" stroke="none" />
            ))}
        </g>
      ))}
      {/* rows travelling through the gate */}
      {[0, 1, 2].map((k) => (
        <g key={k} className="vz-travel" style={{ ...d(k * 1.1), ['--tx' as string]: `${(250 * C).toFixed(1)}px`, ['--ty' as string]: `${(250 * S).toFixed(1)}px` }}>
          <Box x={-120} y={-5 + k * 22} z={4} w={34} d={14} h={6} tone={k === 1 ? 'sand' : 'paper'} o={O} />
        </g>
      ))}
      {/* the cleanse gate */}
      <Box x={-20} y={-50} z={0} w={22} d={14} h={110} tone="ink" o={O} />
      <Box x={-20} y={72} z={0} w={22} d={14} h={110} tone="ink" o={O} />
      <Box x={-20} y={-50} z={110} w={22} d={136} h={16} tone="ink" o={O} />
      <path d={pathOf([iso(-9, -36, 104, O), iso(-9, 72, 104, O)])} stroke="#9fd0b8" strokeWidth="3" className="vz-scan" />
      {/* the reconciled grid */}
      {tiles.map(([a, b], i) => (
        <g key={i} className="vz-lit" style={d(0.6 + i * 0.22)}>
          <Box x={90 + a * 40} y={-30 + b * 40} z={0} w={32} d={32} h={14 + ((a + b) % 3) * 6} tone={i % 4 === 0 ? 'sage' : 'paper'} o={O} />
        </g>
      ))}
      <Tag at={[132, 160]}>Legacy records</Tag>
      <Tag at={[330, 62]} tone="ink">
        Cleanse · map · validate
      </Tag>
      <Tag at={[520, 380]} tone="sage">
        ✓ Reconciled
      </Tag>
    </Frame>
  )
}

/* ------------------------------------------------- Training and change management */
function Person({ at, tone = '#86ad9a', ring = 0, delay = 0 }: { at: Pt; tone?: string; ring?: number; delay?: number }) {
  const [x, y] = at
  return (
    <g className="vz-float" style={d(delay)}>
      <ellipse cx={x} cy={y + 2} rx="16" ry="7" fill="rgba(27,42,34,.12)" />
      <path d={`M${x - 14} ${y} Q${x - 14} ${y - 30} ${x} ${y - 30} Q${x + 14} ${y - 30} ${x + 14} ${y} Z`} fill={tone} />
      <circle cx={x} cy={y - 40} r="10" fill="#f1e8d4" stroke="rgba(32,37,34,.15)" />
      <g transform={`translate(${x} ${y - 68})`}>
        <circle r="11" fill="#fff" stroke="#e2eae6" strokeWidth="4" />
        <circle r="11" fill="none" stroke="#66907c" strokeWidth="4" pathLength={100} strokeDasharray={`${ring} 100`} transform="rotate(-90)" className="vz-ringfill" style={{ ...d(delay + 0.4), ['--r' as string]: ring }} />
      </g>
    </g>
  )
}

export function TrainingVisual() {
  const curve = 'M0 70 C 40 70, 55 66, 75 48 S 115 6, 160 4'
  return (
    <Frame label="A training session: people around a shared screen, each with an adoption ring filling, and an adoption curve rising after go-live">
      <Plate x={-170} y={-130} w={300} d={260} o={O} fill="#f1f5f2" stroke="rgba(102,144,124,.25)" />
      <Grid x={-170} y={-130} w={300} d={260} step={26} o={O} color="rgba(102,144,124,.14)" />
      {/* the training screen */}
      <Box x={-120} y={-110} z={0} w={170} d={8} h={120} tone="ink" o={O} />
      {[0, 1, 2, 3].map((r) => (
        <path key={r} d={pathOf([iso(-104, -102, 98 - r * 20, O), iso(-104 + 60 + ((r * 41) % 80), -102, 98 - r * 20, O)])} stroke={r === 0 ? '#9fd0b8' : '#5d6b64'} strokeWidth="5" strokeLinecap="round" className="vz-type" style={d(r * 0.4)} />
      ))}
      <Box x={-60} y={-20} z={0} w={120} d={70} h={24} tone="paper" o={O} />
      <TopLabel x={-50} y={10} z={24} o={O} size={11}>
        Your processes, your data
      </TopLabel>
      <Person at={iso(-120, 80, 0, O)} ring={92} delay={0} />
      <Person at={iso(-20, 110, 0, O)} tone="#d2bf96" ring={78} delay={0.5} />
      <Person at={iso(90, 70, 0, O)} tone="#66907c" ring={85} delay={1} />
      <Person at={iso(100, -50, 0, O)} tone="#a9c8b9" ring={64} delay={1.5} />
      {/* adoption curve card */}
      <g transform="translate(430 60)" filter="url(#vz-shadow)">
        <rect width="190" height="116" rx="12" fill="#fff" stroke="rgba(32,37,34,.1)" />
        <text x="14" y="24" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          {trs('Adoption after go-live')}
        </text>
        <g transform="translate(14 32)">
          <path d="M0 74 H162" stroke="#e2eae6" />
          <path d={curve} pathLength={100} className="vz-draw" stroke="#66907c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="160" cy="4" r="4" fill="#b48f4c" className="vz-pop" style={d(2)} />
        </g>
      </g>
      <Tag at={[110, 440]} tone="ink">
        Training by role
      </Tag>
    </Frame>
  )
}

/* ------------------------------------------------- Support and optimization */
export function SupportVisual() {
  const beat = 'M0 30 L40 30 L50 30 L58 8 L66 52 L74 30 L120 30 L128 22 L136 30 L180 30 L190 30 L198 6 L206 54 L214 30 L260 30 L268 24 L276 30 L320 30'
  const tickets = [
    { id: 'Request 1042', from: 'Open', to: 'Resolved' },
    { id: 'Request 1043', from: 'In progress', to: 'Resolved' },
    { id: 'Request 1044', from: 'Open', to: 'Prioritised' },
  ]
  return (
    <Frame label="A live health monitor for the ERP with servers running, and support requests moving from open to resolved">
      <Plate x={-150} y={-170} w={290} d={290} o={O} fill="#f1f5f2" stroke="rgba(102,144,124,.25)" />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <Box x={40 + k * 0} y={-150 + k * 52} z={0} w={60} d={40} h={96} tone="ink" o={O} />
          {[0, 1, 2, 3].map((r) => {
            const p = iso(40 + 12, -150 + k * 52 + 40, 80 - r * 20, O)
            return <circle key={r} cx={p[0] + 8} cy={p[1]} r="2.6" fill={r === 2 && k === 1 ? '#e3cf9e' : '#5fd39a'} className="vz-blink" style={d(k * 0.3 + r * 0.45)} />
          })}
        </g>
      ))}
      <Box x={-70} y={10} z={0} w={160} d={100} h={22} tone="paper" o={O} />
      <TopLabel x={-58} y={38} z={22} o={O} size={11}>
        Support desk
      </TopLabel>
      {/* the monitor card */}
      <g transform="translate(22 34)" filter="url(#vz-shadow)">
        <rect width="320" height="132" rx="14" fill="#1b211e" />
        <text x="16" y="26" fontSize="11" fontWeight="600" fill="#e8efe9" fontFamily="var(--font-text)">
          {trs('System health')}
        </text>
        <circle cx="300" cy="22" r="4" fill="#5fd39a" className="vz-blink" />
        <svg x="0" y="44" width="320" height="70" viewBox="0 0 160 60" preserveAspectRatio="none">
          <g className="vz-scroll">
            <path d={beat} stroke="#9fd0b8" strokeWidth="1.6" fill="none" />
            <path d={beat} transform="translate(320 0)" stroke="#9fd0b8" strokeWidth="1.6" fill="none" />
          </g>
        </svg>
      </g>
      {tickets.map((t, i) => (
        <g key={t.id} transform={`translate(${22 + i * 16} ${290 + i * 60})`} className="vz-float" style={d(i * 0.5)}>
          <g filter="url(#vz-shadow)">
            <rect width="220" height="48" rx="10" fill="#fff" stroke="rgba(32,37,34,.1)" />
          </g>
          <text x="14" y="29" fontSize="12" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
            {trs(t.id)}
          </text>
          <g className="vz-swap" style={d(i * 1.2)}>
            <g className="vz-swap__a">
              <rect x="122" y="14" width="86" height="20" rx="10" fill="#f6ecd5" />
              <text x="165" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#8a6a2c" fontFamily="var(--font-text)">
                {trs(t.from)}
              </text>
            </g>
            <g className="vz-swap__b">
              <rect x="122" y="14" width="86" height="20" rx="10" fill="#e2f1e8" />
              <text x="165" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1f6b45" fontFamily="var(--font-text)">
                {trs(t.to)}
              </text>
            </g>
          </g>
        </g>
      ))}
      <Tag at={[520, 452]} tone="sage">
        Monitored after go-live
      </Tag>
    </Frame>
  )
}

const BY_KEY: Array<[RegExp, () => React.JSX.Element]> = [
  [/consult|strategy/, ConsultingVisual],
  [/implement/, ImplementationVisual],
  [/custom|config/, CustomizationVisual],
  [/integrat/, IntegrationVisual],
  [/migrat/, MigrationVisual],
  [/train|change/, TrainingVisual],
  [/support|optimi/, SupportVisual],
]

/** The visual for a service slug, drawn (undefined if none fits). */
export function serviceVisual(slug: string | null | undefined) {
  const hit = BY_KEY.find(([re]) => re.test(slug ?? ''))
  return hit ? hit[1]() : undefined
}
