import { Flow } from './iso'
import { Avatar, Bar, Check, Chip, dl, Frame, INK, Label, Logo, MUTED, Panel, SAGE, SAGE_LT, SAND, SAND_LT, T } from './ui'

/**
 * Odoo pages: each service drawn as the work itself in Odoo terms — an edition
 * and apps decision, a rollout board, a module being built, an API exchange,
 * a field mapping, a version path and a support board.
 */
const APP_COLORS = ['#714b67', '#f29648', '#21b799', '#5b899e', '#e46f78', '#6c7ec8', '#9b6bbf', '#e89a3c']

/** Consulting: requirements scored against Community and Enterprise, apps recommended. */
export function OdooConsultingVisual() {
  const rows: Array<[string, boolean, boolean]> = [
    ['Multi-company accounting', true, true],
    ['ZATCA e-invoicing', true, true],
    ['Studio customisation', false, true],
    ['Mobile field service', false, true],
    ['Inventory and purchase', true, true],
  ]
  return (
    <Frame label="Odoo consulting: your requirements checked against Community and Enterprise, with the recommended apps">
      <Panel x={40} y={50} w={380} h={290} title="Requirements vs edition" meta="Fit check">
        <Logo file="odoo" x={250} y={36} w={60} h={20} />
        <T x={276} y={74} anchor="middle" size={9.5} mono fill={MUTED}>
          COMMUNITY
        </T>
        <T x={340} y={74} anchor="middle" size={9.5} mono fill={MUTED}>
          ENTERPRISE
        </T>
        {rows.map(([r, c, e], i) => (
          <g key={r} transform={`translate(18 ${104 + i * 42})`}>
            <rect x={-6} y={-20} width={356} height={32} rx="8" fill={i % 2 ? 'none' : '#f6f8f6'} />
            <T x={0} y={0}>{r}</T>
            <Check x={258} y={-4} on={c} delay={0.2 + i * 0.15} />
            <Check x={322} y={-4} on={e} delay={0.3 + i * 0.15} />
          </g>
        ))}
      </Panel>
      <Panel x={400} y={300} w={220} h={170} title="Recommended" className="vz-float">
        {['Accounting', 'Sales', 'Inventory', 'Purchase', 'Project', 'Studio'].map((a, i) => (
          <g key={a} transform={`translate(${18 + (i % 3) * 66} ${52 + Math.floor(i / 3) * 56})`} className="vz-pop" style={dl(0.8 + i * 0.12)}>
            <rect width="26" height="26" rx="8" fill={APP_COLORS[i]} />
            <T x={13} y={42} anchor="middle" size={9}>
              {a}
            </T>
          </g>
        ))}
      </Panel>
      <Label at={[160, 380]} tone="ink">Advice before licences</Label>
    </Frame>
  )
}

/** Implementation: a phased rollout board, app by app, with go-live markers. */
export function OdooImplementationVisual() {
  const phases: Array<[string, string[], number]> = [
    ['Phase 1', ['Accounting', 'Sales', 'Invoicing'], 1],
    ['Phase 2', ['Inventory', 'Purchase'], 0.7],
    ['Phase 3', ['Manufacturing', 'Project'], 0.25],
  ]
  return (
    <Frame label="Odoo implementation in phases: finance and sales live first, then inventory and purchase, then manufacturing and projects">
      {phases.map(([p, apps, v], i) => (
        <g key={p} transform={`translate(${36 + i * 196} 70)`} className="vz-pop" style={dl(0.2 + i * 0.3)}>
          <rect width="180" height="300" rx="18" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
          <T x={18} y={32} weight={600} fill={INK} size={13}>
            {p}
          </T>
          <Chip x={104} y={18} tone={v === 1 ? 'sage' : v > 0.5 ? 'sand' : 'grey'} w={60}>
            {v === 1 ? 'Live' : v > 0.5 ? 'Testing' : 'Design'}
          </Chip>
          {apps.map((a, k) => (
            <g key={a} transform={`translate(18 ${60 + k * 52})`}>
              <rect width="144" height="40" rx="10" fill="#f6f8f6" />
              <rect x="8" y="8" width="24" height="24" rx="7" fill={APP_COLORS[(i * 3 + k) % 8]} />
              <T x={42} y={25} weight={600} fill={INK} size={10.5}>
                {a}
              </T>
            </g>
          ))}
          <g transform="translate(18 262)">
            <Bar x={0} y={0} w={144} v={v} fill={v === 1 ? SAGE : SAND} delay={0.6 + i * 0.3} />
          </g>
        </g>
      ))}
      <Label at={[320, 420]} tone="sage">Key apps live early</Label>
    </Frame>
  )
}

/** Application development: a custom module's model, view and tests being built. */
export function OdooDevelopmentVisual() {
  return (
    <Frame label="A custom Odoo module being built: its data model, a form view and passing tests">
      <Panel x={40} y={50} w={260} h={280} title="bidec_booking" meta="module" dark>
        {[
          ['__manifest__.py', '#e3cf9e'],
          ['models/', '#9fd0b8'],
          ['  booking.py', '#cfdcd5'],
          ['  payment_plan.py', '#cfdcd5'],
          ['views/', '#9fd0b8'],
          ['  booking_views.xml', '#cfdcd5'],
          ['security/', '#9fd0b8'],
          ['tests/', '#9fd0b8'],
        ].map(([f, c], i) => (
          <g key={f} className="vz-pop" style={dl(0.1 + i * 0.12)}>
            <T x={20} y={62 + i * 28} mono size={10.5} fill={c}>
              {f}
            </T>
          </g>
        ))}
      </Panel>
      <Panel x={260} y={110} w={350} h={220} title="Booking form" meta="Form view" className="vz-float">
        {[
          ['Customer', 'Profile C-4471'],
          ['Unit', 'Tower B · 1204'],
          ['Payment plan', '10 / 30 / 60'],
        ].map(([a, b], i) => (
          <g key={a} transform={`translate(18 ${64 + i * 42})`}>
            <T x={0} y={0} size={9.5} fill={MUTED}>
              {a}
            </T>
            <rect x={0} y={8} width={300} height="22" rx="6" fill="#f6f8f6" />
            <T x={10} y={23}>{b}</T>
          </g>
        ))}
      </Panel>
      <Panel x={330} y={350} w={280} h={84} title="Tests" className="vz-pop" style={dl(1.6)}>
        <Chip x={18} y={44} tone="sage" w={86}>
          24 passed
        </Chip>
        <T x={116} y={57} size={10} fill={MUTED}>
          Upgrade-safe, no core edits
        </T>
      </Panel>
    </Frame>
  )
}

/** Integration: Odoo exchanging records with outside systems over APIs, logged both ways. */
export function OdooIntegrationVisual() {
  const left = ['Online store', 'Bank feed', 'Shipping carrier']
  const right = ['Payroll', 'BI dashboard', 'ZATCA']
  return (
    <Frame label="Odoo exchanging orders, payments, shipments, payroll, reports and e-invoices with outside systems over APIs">
      <g transform="translate(250 170)" className="vz-float">
        <rect width="140" height="140" rx="28" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
        <Logo file="odoo" x={25} y={48} w={90} h={30} />
        <T x={70} y={104} anchor="middle" mono size={9} fill={MUTED}>
          JSON-RPC · REST
        </T>
      </g>
      {left.map((s, i) => {
        const y = 110 + i * 110
        return (
          <g key={s}>
            <Flow d={`M170 ${y} C 210 ${y} 220 240 250 240`} delay={i * 0.4} />
            <g transform={`translate(30 ${y - 22})`}>
              <rect width="140" height="44" rx="12" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
              <T x={16} y={27} weight={600} fill={INK}>
                {s}
              </T>
            </g>
          </g>
        )
      })}
      {right.map((s, i) => {
        const y = 110 + i * 110
        return (
          <g key={s}>
            <Flow d={`M390 240 C 420 240 430 ${y} 470 ${y}`} delay={0.2 + i * 0.4} reverse />
            <g transform={`translate(470 ${y - 22})`}>
              <rect width="140" height="44" rx="12" fill={i === 2 ? '#1b211e' : '#fff'} stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
              <T x={16} y={27} weight={600} fill={i === 2 ? '#e8efe9' : INK}>
                {s}
              </T>
            </g>
          </g>
        )
      })}
      <Label at={[320, 450]} tone="sage">Every exchange logged and retried</Label>
    </Frame>
  )
}

/** Migration into Odoo: source fields mapped to Odoo fields, rows validated. */
export function OdooMigrationVisual() {
  const map: Array<[string, string]> = [
    ['CUST_NAME', 'res.partner · name'],
    ['VAT_NO', 'res.partner · vat'],
    ['ITEM_CODE', 'product · default_code'],
    ['OPEN_BAL', 'account.move · amount'],
    ['WH_QTY', 'stock.quant · quantity'],
  ]
  return (
    <Frame label="Migrating into Odoo: fields from the old system mapped one by one to Odoo fields, each row validated">
      <Panel x={30} y={60} w={200} h={300} title="Old system" meta="CSV">
        {map.map(([a], i) => (
          <g key={a} transform={`translate(16 ${66 + i * 50})`}>
            <rect width="168" height="34" rx="8" fill="#f6ecd5" />
            <T x={12} y={22} mono size={10} fill="#6b5b3a">
              {a}
            </T>
          </g>
        ))}
      </Panel>
      <Panel x={400} y={60} w={210} h={300} title="Odoo" meta="v18">
        {map.map(([, b], i) => (
          <g key={b} transform={`translate(16 ${66 + i * 50})`} className="vz-pop" style={dl(0.6 + i * 0.25)}>
            <rect width="178" height="34" rx="8" fill="#e8f1ec" />
            <T x={12} y={22} mono size={9.5} fill="#2f6a52">
              {b}
            </T>
          </g>
        ))}
      </Panel>
      {map.map((_, i) => (
        <path key={i} d={`M214 ${143 + i * 50} C 300 ${143 + i * 50} 320 ${143 + i * 50} 416 ${143 + i * 50}`} pathLength={100} className="vz-draw" style={dl(0.4 + i * 0.25)} stroke={i === 3 ? SAND : SAGE} strokeWidth="2" fill="none" />
      ))}
      <Label at={[320, 420]} tone="ink">Trial runs, then reconcile</Label>
    </Frame>
  )
}

/** Version upgrade: the path from an older version to the current one, modules checked at each step. */
export function OdooUpgradeVisual() {
  const steps = ['v15', 'v16', 'v17', 'v18']
  return (
    <Frame label="An Odoo version upgrade from 15 to 18, step by step, with custom modules checked at each version">
      {steps.map((v, i) => {
        const x = 70 + i * 150
        const y = 330 - i * 70
        return (
          <g key={v} className="vz-pop" style={dl(0.2 + i * 0.35)}>
            <rect x={x - 50} y={y} width="120" height={440 - y} rx="14" fill={i === 3 ? SAGE : i === 0 ? '#e3e8e5' : SAGE_LT} opacity={i === 3 ? 1 : 0.85} />
            <T x={x + 10} y={y + 34} anchor="middle" size={22} weight={600} fill={i === 3 ? '#fff' : INK}>
              {v}
            </T>
            {i > 0 && i < 3 && (
              <T x={x + 10} y={y + 56} anchor="middle" mono size={9} fill={MUTED}>
                TEST DB
              </T>
            )}
          </g>
        )
      })}
      <path d="M90 320 L240 250 L390 180 L540 110" pathLength={100} className="vz-draw" stroke={SAND} strokeWidth="3" strokeDasharray="1 0" fill="none" />
      <Panel x={40} y={50} w={250} h={150} title="Custom modules" meta="12" className="vz-float">
        {[
          ['Ported to v18', 0.4],
          ['Data migrated', 0.8],
          ['Users re-tested', 1.2],
        ].map(([a, d], i) => (
          <g key={String(a)} transform={`translate(18 ${60 + i * 30})`}>
            <Check x={8} y={-4} delay={Number(d)} />
            <T x={26} y={0}>{String(a)}</T>
          </g>
        ))}
      </Panel>
    </Frame>
  )
}

/** Support and maintenance: a support board with requests moving to done within SLA. */
export function OdooSupportVisual() {
  const cols: Array<[string, string[], 'sand' | 'blue' | 'sage']> = [
    ['New', ['Invoice layout', 'Access request'], 'sand'],
    ['In progress', ['Stock valuation fix'], 'blue'],
    ['Done', ['Report export', 'User onboarding', 'Bank sync'], 'sage'],
  ]
  return (
    <Frame label="An Odoo support board with requests moving from new to done, and response times within the service level">
      {cols.map(([c, cards, tone], i) => (
        <g key={c} transform={`translate(${36 + i * 196} 60)`}>
          <rect width="180" height="300" rx="16" fill="#f1f4f1" />
          <T x={16} y={28} weight={600} fill={INK}>
            {c}
          </T>
          {cards.map((t, k) => (
            <g key={t} transform={`translate(12 ${46 + k * 74})`} className="vz-pop" style={dl(0.2 + (i * 3 + k) * 0.12)}>
              <rect width="156" height="62" rx="12" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
              <T x={14} y={26} weight={600} fill={INK} size={10.5}>
                {t}
              </T>
              <Chip x={14} y={34} tone={tone} w={64}>
                {tone === 'sage' ? 'Resolved' : tone === 'blue' ? 'Working' : 'Triaged'}
              </Chip>
              <Avatar x={136} y={42} i={i + k} r={9} />
            </g>
          ))}
        </g>
      ))}
      <Panel x={380} y={380} w={230} h={70} title="Response time" className="vz-float">
        <Bar x={18} y={44} w={194} v={0.9} fill={SAGE} delay={0.6} />
      </Panel>
      <Label at={[130, 410]} tone="ink">One channel for every request</Label>
    </Frame>
  )
}

/** The Odoo index: one database, many apps, on desktop and phone. */
export function OdooOverviewVisual() {
  return (
    <Frame label="Odoo on desktop and phone: one database behind every app">
      <g transform="translate(40 70)" className="vz-float">
        <rect width="420" height="270" rx="16" fill="#1b211e" filter="url(#vz-shadow)" />
        <rect x="10" y="10" width="400" height="236" rx="10" fill="#f7f7f2" />
        <Logo file="odoo" x={24} y={22} w={64} h={22} />
        {APP_COLORS.map((c, i) => (
          <g key={c} transform={`translate(${36 + (i % 4) * 92} ${70 + Math.floor(i / 4) * 86})`} className="vz-pop" style={dl(0.2 + i * 0.1)}>
            <rect width="56" height="56" rx="14" fill={c} />
          </g>
        ))}
        <rect x="150" y="270" width="120" height="14" rx="4" fill="#2b3430" />
      </g>
      <g transform="translate(470 130)" className="vz-float" style={dl(1)}>
        <rect width="130" height="250" rx="22" fill="#1b211e" filter="url(#vz-shadow)" />
        <rect x="8" y="12" width="114" height="226" rx="16" fill="#f7f7f2" />
        <T x={20} y={42} weight={600} fill={INK} size={11}>
          Approvals
        </T>
        {[0, 1, 2].map((k) => (
          <g key={k} transform={`translate(18 ${60 + k * 52})`}>
            <rect width="94" height="42" rx="10" fill="#fff" stroke="rgba(32,37,34,.08)" />
            <rect x="10" y="10" width={50 - k * 8} height="7" rx="3.5" fill={SAND_LT} />
            <Check x={78} y={21} delay={0.8 + k * 0.4} />
          </g>
        ))}
      </g>
      <Label at={[250, 420]} tone="sage">Start small, add apps later</Label>
    </Frame>
  )
}
