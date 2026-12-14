import { Avatar, Bar, Check, Chip, dl, Frame, INK, Label, MUTED, Panel, SAGE, SAGE_LT, SAND, SAND_LT, T } from './ui'

/**
 * One product view per Real Estate ERP module, each showing that module's own
 * work: a BOQ by stage, a backup timeline, document versions, a ledger, a room
 * board, an org chart, a site attendance board, a Gantt, a lease calendar, a
 * sales pipeline, subcontractor certificates and a permission matrix.
 */

export function ConstructionModule() {
  const stages: Array<[string, number, string]> = [
    ['Foundation', 1, 'Done'],
    ['Structure', 0.86, 'On site'],
    ['MEP', 0.48, 'On site'],
    ['Finishing', 0.12, 'Planned'],
  ]
  return (
    <Frame label="Construction progress by stage with materials issued against the bill of quantities">
      <Panel x={40} y={48} w={360} h={250} title="Tower B · progress by stage" meta="BOQ">
        {stages.map(([s, v, c], i) => (
          <g key={s} transform={`translate(18 ${62 + i * 44})`}>
            <T x={0} y={0} weight={600} fill={INK}>
              {s}
            </T>
            <Chip x={252} y={-12} tone={c === 'Done' ? 'sage' : c === 'On site' ? 'sand' : 'grey'} w={70}>
              {c}
            </Chip>
            <Bar x={0} y={10} w={322} v={v} fill={i === 2 ? SAND : SAGE} delay={0.2 + i * 0.2} />
          </g>
        ))}
      </Panel>
      <Panel x={300} y={262} w={300} h={170} title="Materials issued" meta="This week" className="vz-float">
        {[
          ['Reinforcement steel', '42 t'],
          ['Ready-mix concrete', '180 m³'],
          ['Blockwork', '6,400'],
        ].map(([a, b], i) => (
          <g key={a} transform={`translate(18 ${64 + i * 32})`}>
            <rect x={-4} y={-16} width={268} height={26} rx="8" fill={i === 0 ? '#f6f8f6' : 'none'} />
            <T x={6} y={0}>{a}</T>
            <T x={256} y={0} anchor="end" weight={600} fill={INK} mono>
              {b}
            </T>
          </g>
        ))}
      </Panel>
      <Label at={[150, 360]} tone="sage">Cost checked against budget</Label>
    </Frame>
  )
}

export function BackupModule() {
  const points = [0, 1, 2, 3, 4, 5, 6]
  return (
    <Frame label="Encrypted daily backups on a timeline, each one restorable, with the latest backup verified">
      <g transform="translate(320 170)">
        <circle r="74" fill="#eef5f1" />
        <circle r="74" fill="none" stroke={SAGE} strokeDasharray="4 6" className="vz-spin-slow" />
        <path d="M0 -46 L38 -30 V4 C38 30 18 44 0 52 C-18 44 -38 30 -38 4 V-30 Z" fill={SAGE} />
        <rect x="-13" y="-6" width="26" height="22" rx="4" fill="#f7f7f2" />
        <path d="M-8 -6 V-13 a8 8 0 0 1 16 0 V-6" stroke="#f7f7f2" strokeWidth="4" fill="none" />
      </g>
      <g transform="translate(70 330)">
        <path d="M0 30 H500" stroke="rgba(32,37,34,.15)" strokeWidth="2" />
        {points.map((p) => (
          <g key={p} transform={`translate(${p * 82} 30)`} className="vz-pop" style={dl(0.2 + p * 0.18)}>
            <circle r={p === 6 ? 11 : 8} fill={p === 6 ? SAND : '#fff'} stroke={p === 6 ? 'none' : SAGE} strokeWidth="2" />
            <T x={0} y={34} anchor="middle" size={9.5} mono fill={MUTED}>
              {p === 6 ? 'TODAY' : `DAY ${p - 6}`}
            </T>
          </g>
        ))}
        <circle cx={492} cy={30} r="11" fill="none" stroke={SAND} className="vz-ring" />
      </g>
      <Panel x={420} y={60} w={190} h={120} title="Last backup" className="vz-float">
        <T x={18} y={58}>Encrypted</T>
        <Check x={160} y={54} delay={0.8} />
        <T x={18} y={82}>Integrity verified</T>
        <Check x={160} y={78} delay={1.1} />
        <T x={18} y={106}>Off-site copy</T>
        <Check x={160} y={102} delay={1.4} />
      </Panel>
      <Label at={[130, 90]} tone="ink">Restore any day</Label>
    </Frame>
  )
}

export function DocumentsModule() {
  return (
    <Frame label="Project documents filed by unit and contract, with versions tracked and an approval stamp">
      {[0, 1, 2].map((k) => (
        <g key={k} transform={`translate(${110 + k * 18} ${70 + k * 16}) rotate(${-6 + k * 4})`} className="vz-float" style={dl(k * 0.4)}>
          <rect width="210" height="270" rx="14" fill="#fff" stroke="rgba(32,37,34,.1)" filter="url(#vz-shadow)" />
          {k === 2 && (
            <>
              <T x={20} y={36} weight={600} fill={INK} size={12}>
                Sale contract · Unit 0403
              </T>
              {[0, 1, 2, 3, 4, 5, 6].map((r) => (
                <rect key={r} x={20} y={56 + r * 22} width={170 - ((r * 37) % 60)} height="8" rx="4" fill="#eef2ef" />
              ))}
              <g transform="translate(140 226) rotate(-12)" className="vz-pop" style={dl(1.2)}>
                <rect x="-46" y="-18" width="92" height="36" rx="8" fill="none" stroke={SAGE} strokeWidth="2.5" />
                <T x={0} y={5} anchor="middle" weight={700} fill={SAGE} size={12} mono>
                  APPROVED
                </T>
              </g>
            </>
          )}
        </g>
      ))}
      <Panel x={390} y={110} w={220} h={190} title="Versions" meta="3">
        {[
          ['v3 · signed', 'Today', 'sage'],
          ['v2 · legal review', '12 Dec', 'grey'],
          ['v1 · draft', '9 Dec', 'grey'],
        ].map(([a, b, t], i) => (
          <g key={a} transform={`translate(18 ${62 + i * 40})`} className="vz-pop" style={dl(0.3 + i * 0.25)}>
            <rect x={-6} y={-18} width={196} height={30} rx="8" fill={i === 0 ? '#f3f8f5' : 'none'} />
            <T x={4} y={0} weight={i === 0 ? 600 : 400} fill={i === 0 ? INK : MUTED}>
              {a}
            </T>
            <Chip x={128} y={-12} tone={t as 'sage' | 'grey'} w={52}>
              {b}
            </Chip>
          </g>
        ))}
      </Panel>
      <Label at={[500, 360]} tone="sage">Filed by project and unit</Label>
    </Frame>
  )
}

export function FinanceModule() {
  const pts = [0.3, 0.42, 0.38, 0.55, 0.5, 0.68, 0.74, 0.7, 0.86]
  const path = pts.map((v, i) => `${i ? 'L' : 'M'}${20 + i * 40} ${150 - v * 120}`).join(' ')
  return (
    <Frame label="Project ledgers with journal entries posting and a cash flow chart across projects">
      <Panel x={40} y={60} w={370} h={210} title="Cash flow · all projects" meta="SAR">
        <g transform="translate(0 30)">
          {[0, 1, 2].map((r) => (
            <path key={r} d={`M20 ${30 + r * 50} H350`} stroke="#eef2ef" />
          ))}
          <path d={`${path} L340 150 L20 150 Z`} fill="rgba(102,144,124,.12)" />
          <path d={path} pathLength={100} className="vz-draw" stroke={SAGE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx={340} cy={150 - 0.86 * 120} r="5" fill={SAND} className="vz-pop" style={dl(2.2)} />
        </g>
      </Panel>
      <Panel x={260} y={240} w={350} h={190} title="Journal" meta="Posted" dark>
        {[
          ['Collections · Tower B', '+ 1,240,000'],
          ['Subcontractor certificate 07', '− 386,500'],
          ['Retention released', '+ 42,000'],
          ['VAT payable', '− 61,800'],
        ].map(([a, b], i) => (
          <g key={a} transform={`translate(18 ${60 + i * 30})`} className="vz-pop" style={dl(0.4 + i * 0.3)}>
            <T x={0} y={0} fill="#cfdcd5">
              {a}
            </T>
            <T x={314} y={0} anchor="end" mono fill={b!.startsWith('+') ? '#9fd0b8' : '#e3cf9e'}>
              {b}
            </T>
          </g>
        ))}
      </Panel>
      <Label at={[140, 320]} tone="ink">One ledger per project</Label>
    </Frame>
  )
}

export function HotelModule() {
  const status = ['in', 'in', 'clean', 'free', 'in', 'out', 'in', 'free', 'in', 'clean', 'in', 'in', 'free', 'in', 'out', 'in', 'in', 'clean', 'in', 'free']
  const col: Record<string, string> = { in: SAGE, free: '#dfe9e4', clean: SAND, out: '#d77a6e' }
  return (
    <Frame label="A hotel room board by floor showing occupied, free, cleaning and check-out rooms, with tonight's occupancy">
      <Panel x={40} y={50} w={390} h={300} title="Room board" meta="Floors 1–4">
        {status.map((s, i) => {
          const c = i % 5
          const r = Math.floor(i / 5)
          return (
            <g key={i} transform={`translate(${22 + c * 72} ${52 + r * 60})`}>
              <rect width="60" height="48" rx="10" fill={col[s]} className={s === 'clean' ? 'vz-blink' : undefined} style={dl(i * 0.1)} />
              <T x={8} y={18} size={10} weight={600} fill={s === 'free' ? INK : '#fff'} mono>
                {`${r + 1}0${c + 1}`}
              </T>
            </g>
          )
        })}
      </Panel>
      <Panel x={380} y={270} w={230} h={160} title="Tonight" className="vz-float">
        <T x={18} y={66} size={30} weight={600} fill={INK}>
          78%
        </T>
        <T x={18} y={88} fill={MUTED}>occupancy</T>
        <g transform="translate(18 108)">
          {[
            ['Occupied', SAGE],
            ['Cleaning', SAND],
            ['Check-out', '#d77a6e'],
          ].map(([a, c], i) => (
            <g key={a} transform={`translate(${i * 66} 0)`}>
              <rect width="10" height="10" rx="3" fill={c} />
              <T x={14} y={9} size={9.5}>
                {a}
              </T>
            </g>
          ))}
        </g>
      </Panel>
    </Frame>
  )
}

export function HrModule() {
  return (
    <Frame label="An organisation chart for office and site teams and a payroll run completing">
      <g transform="translate(40 60)">
        <path d="M180 56 V86 M60 86 H300 M60 86 V112 M180 86 V112 M300 86 V112 M180 160 V186 M120 186 H240 M120 186 V206 M240 186 V206" stroke="rgba(32,37,34,.2)" strokeWidth="1.5" fill="none" />
        {[
          [180, 30, 'Managing director', 0],
          [60, 136, 'Finance', 1],
          [180, 136, 'Projects', 2],
          [300, 136, 'Sales', 3],
          [120, 230, 'Site A', 4],
          [240, 230, 'Site B', 0],
        ].map(([x, y, t, i], k) => (
          <g key={k} transform={`translate(${x} ${y})`} className="vz-pop" style={dl(0.2 + k * 0.15)}>
            <rect x={-52} y={-24} width={104} height={48} rx="12" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
            <Avatar x={-30} y={0} i={Number(i)} r={11} />
            <T x={-14} y={4} size={10} weight={600} fill={INK}>
              {String(t)}
            </T>
          </g>
        ))}
      </g>
      <Panel x={400} y={200} w={210} h={200} title="Payroll · December" meta="Run" className="vz-float">
        {[
          ['Attendance imported', 0.3],
          ['Allowances applied', 0.8],
          ['GOSI calculated', 1.3],
          ['WPS file ready', 1.8],
        ].map(([a, d], i) => (
          <g key={String(a)} transform={`translate(18 ${60 + i * 32})`}>
            <Check x={8} y={-4} delay={Number(d)} />
            <T x={26} y={0}>{String(a)}</T>
          </g>
        ))}
      </Panel>
    </Frame>
  )
}

export function LaborModule() {
  const rows: Array<[string, number[]]> = [
    ['Crew A · steel', [1, 1, 1, 1, 0, 1, 1]],
    ['Crew B · masonry', [1, 1, 0, 1, 1, 1, 1]],
    ['Crew C · MEP', [1, 1, 1, 1, 1, 0, 1]],
    ['Crew D · finishing', [0, 1, 1, 1, 1, 1, 1]],
  ]
  return (
    <Frame label="Site labour attendance by crew for the week, with hours and cost posted to the project">
      <Panel x={40} y={60} w={420} h={250} title="Site attendance · Tower B" meta="Week 50">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <T key={i} x={200 + i * 30} y={56} anchor="middle" mono size={9} fill={MUTED}>
            {d}
          </T>
        ))}
        {rows.map(([n, days], r) => (
          <g key={n} transform={`translate(18 ${84 + r * 44})`}>
            <Avatar x={10} y={-4} i={r} r={10} />
            <T x={28} y={0} weight={600} fill={INK}>
              {n}
            </T>
            {days.map((v, i) => (
              <rect key={i} x={170 + i * 30} y={-14} width="22" height="22" rx="6" fill={v ? SAGE : '#f1e3e0'} className="vz-pop" style={dl(0.1 + (r * 7 + i) * 0.04)} />
            ))}
          </g>
        ))}
      </Panel>
      <Panel x={390} y={270} w={220} h={150} title="Labour cost posted" className="vz-float">
        <T x={18} y={70} size={26} weight={600} fill={INK}>
          1,326 h
        </T>
        <T x={18} y={92} fill={MUTED}>to project cost code 03-200</T>
        <Bar x={18} y={112} w={184} v={0.72} fill={SAND} delay={0.6} />
      </Panel>
    </Frame>
  )
}

export function ProjectPortalModule() {
  const tasks: Array<[string, number, number, boolean]> = [
    ['Design approval', 0, 0.22, false],
    ['Permits', 0.15, 0.38, false],
    ['Piling', 0.32, 0.55, true],
    ['Superstructure', 0.5, 0.86, true],
    ['Fit-out', 0.78, 1, false],
  ]
  return (
    <Frame label="The project manager portal with a Gantt schedule, the critical path highlighted and today's marker moving">
      <Panel x={40} y={60} w={560} h={300} title="Project manager portal · Tower B" meta="Schedule">
        {tasks.map(([n, a, b, crit], i) => (
          <g key={n} transform={`translate(18 ${76 + i * 46})`}>
            <T x={0} y={4} weight={600} fill={INK}>
              {n}
            </T>
            <rect x={130 + a * 390} y={-10} width={(b - a) * 390} height="22" rx="8" fill={crit ? SAND : SAGE_LT} className="vz-grow-x" style={dl(0.2 + i * 0.2)} />
          </g>
        ))}
        <g className="lv-today">
          <path d="M330 50 V290" stroke={SAGE} strokeWidth="2" strokeDasharray="4 4" />
          <rect x="304" y="40" width="52" height="18" rx="9" fill={SAGE} />
          <T x={330} y={53} anchor="middle" size={9} weight={600} fill="#fff">
            Today
          </T>
        </g>
      </Panel>
      <Label at={[480, 420]} tone="ink">Critical path in gold</Label>
    </Frame>
  )
}

export function RentalModule() {
  return (
    <Frame label="A lease calendar with renewals coming up, rent invoices due and a maintenance request being assigned">
      <Panel x={40} y={50} w={330} h={270} title="Leases · January" meta="Renewals">
        {Array.from({ length: 35 }, (_, i) => {
          const c = i % 7
          const r = Math.floor(i / 7)
          const mark = [8, 15, 22].includes(i) ? SAND : [3, 19].includes(i) ? SAGE : null
          return (
            <g key={i} transform={`translate(${20 + c * 42} ${48 + r * 42})`}>
              <rect width="34" height="34" rx="8" fill={mark ?? '#f4f6f4'} className={mark ? 'vz-pop' : undefined} style={dl(0.2 + i * 0.03)} />
              <T x={6} y={14} size={9} mono fill={mark ? '#fff' : MUTED}>
                {String(i + 1)}
              </T>
            </g>
          )
        })}
      </Panel>
      <Panel x={330} y={100} w={280} h={130} title="Rent due" className="vz-float">
        {[
          ['Shop 4 · Q1 rent', 'Due 8 Jan', 'sand'],
          ['Apt 1203 · Jan', 'Paid', 'sage'],
        ].map(([a, b, t], i) => (
          <g key={a} transform={`translate(18 ${62 + i * 34})`}>
            <T x={0} y={0}>{a}</T>
            <Chip x={170} y={-12} tone={t as 'sand' | 'sage'} w={74}>
              {b}
            </Chip>
          </g>
        ))}
      </Panel>
      <Panel x={300} y={262} w={310} h={150} title="Maintenance request" meta="#311" dark className="vz-float" style={dl(0.8)}>
        <T x={18} y={62} fill="#cfdcd5">AC not cooling · Apt 0611</T>
        <g className="vz-swap" style={dl(0.6)}>
          <g className="vz-swap__a">
            <Chip x={18} y={84} tone="sand" w={72}>
              Open
            </Chip>
          </g>
          <g className="vz-swap__b">
            <Chip x={18} y={84} tone="sage" w={130}>
              Assigned · technician
            </Chip>
          </g>
        </g>
      </Panel>
    </Frame>
  )
}

export function SalesCrmModule() {
  const cols: Array<[string, string[]]> = [
    ['Lead', ['Villa enquiry', 'Walk-in']],
    ['Viewing', ['Tower A visit']],
    ['Reserved', ['Unit 0803']],
    ['Booked', ['Unit 1204', 'Villa 17']],
  ]
  return (
    <Frame label="A property sales pipeline from lead to booking, with a reservation moving into booked">
      {cols.map(([c, cards], i) => (
        <g key={c} transform={`translate(${30 + i * 148} 70)`}>
          <rect width="136" height="300" rx="16" fill="#f1f4f1" />
          <T x={14} y={26} weight={600} fill={INK}>
            {c}
          </T>
          <T x={122} y={26} anchor="end" mono size={9} fill={MUTED}>
            {String(cards.length)}
          </T>
          {cards.map((t, k) => (
            <g key={t} transform={`translate(10 ${44 + k * 70})`} className="vz-pop" style={dl(0.2 + (i + k) * 0.15)}>
              <rect width="116" height="58" rx="12" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
              <T x={12} y={24} weight={600} fill={INK} size={10.5}>
                {t}
              </T>
              <rect x="12" y="34" width={50 + k * 14} height="7" rx="3.5" fill={i === 3 ? SAGE_LT : SAND_LT} />
            </g>
          ))}
        </g>
      ))}
      <g className="lv-move">
        <rect x="336" y="184" width="116" height="58" rx="12" fill="#fff" stroke={SAGE} strokeWidth="2" filter="url(#vz-shadow)" />
        <T x={348} y={208} weight={600} fill={INK} size={10.5}>
          Unit 0611
        </T>
        <Chip x={348} y={216} tone="sage" w={60}>
          Booked
        </Chip>
      </g>
      <Label at={[320, 420]} tone="sage">Booking posts the sale to finance</Label>
    </Frame>
  )
}

export function SubcontractorModule() {
  return (
    <Frame label="Subcontract value against certified work and payments, with retention held and a new certificate approved">
      <Panel x={40} y={50} w={360} h={250} title="Subcontract · MEP works" meta="SC-014">
        {[
          ['Contract value', 1, SAGE_LT, '4,200,000'],
          ['Certified to date', 0.62, SAGE, '2,604,000'],
          ['Paid', 0.55, SAND, '2,310,000'],
          ['Retention held (10%)', 0.06, '#d77a6e', '260,400'],
        ].map(([a, v, c, n], i) => (
          <g key={String(a)} transform={`translate(18 ${64 + i * 44})`}>
            <T x={0} y={0} fill={INK} weight={600}>
              {String(a)}
            </T>
            <T x={322} y={0} anchor="end" mono size={10} fill={MUTED}>
              {String(n)}
            </T>
            <Bar x={0} y={10} w={322} v={Number(v)} fill={String(c)} delay={0.2 + i * 0.25} />
          </g>
        ))}
      </Panel>
      <Panel x={340} y={250} w={270} h={170} title="Certificate 07" dark className="vz-float">
        <T x={18} y={60} fill="#cfdcd5">Progress checked on site</T>
        <Check x={234} y={56} delay={0.8} />
        <T x={18} y={88} fill="#cfdcd5">Against approved BOQ</T>
        <Check x={234} y={84} delay={1.2} />
        <T x={18} y={116} fill="#cfdcd5">Approved for payment</T>
        <Check x={234} y={112} delay={1.6} />
        <T x={18} y={148} mono fill="#e3cf9e" size={11}>
          386,500 SAR
        </T>
      </Panel>
    </Frame>
  )
}

export function UserModule() {
  const roles = ['Admin', 'Finance', 'Sales', 'Site PM']
  const perms = ['Projects', 'Sales', 'Finance', 'Reports', 'Settings']
  const grid = [
    [1, 1, 1, 1, 1],
    [1, 0, 1, 1, 0],
    [1, 1, 0, 1, 0],
    [1, 0, 0, 1, 0],
  ]
  return (
    <Frame label="A permission matrix of roles against modules, with access switching on and a sign-in protected by two-factor">
      <Panel x={40} y={60} w={420} h={260} title="Roles and permissions" meta="4 roles">
        {perms.map((p, i) => (
          <T key={p} x={160 + i * 56} y={62} anchor="middle" size={9.5} fill={MUTED}>
            {p}
          </T>
        ))}
        {roles.map((r, ri) => (
          <g key={r} transform={`translate(18 ${92 + ri * 46})`}>
            <Avatar x={10} y={-4} i={ri} r={11} />
            <T x={28} y={0} weight={600} fill={INK}>
              {r}
            </T>
            {grid[ri]!.map((v, ci) => (
              <g key={ci} transform={`translate(${126 + ci * 56} -12)`}>
                <rect width="32" height="18" rx="9" fill={v ? SAGE : '#e3e8e5'} />
                <circle cx={v ? 23 : 9} cy="9" r="6.5" fill="#fff" className={v ? 'vz-pop' : undefined} style={dl(0.2 + (ri * 5 + ci) * 0.05)} />
              </g>
            ))}
          </g>
        ))}
      </Panel>
      <Panel x={400} y={260} w={210} h={160} title="Sign-in" dark className="vz-float">
        <T x={18} y={62} fill="#cfdcd5">Two-factor code</T>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={18 + i * 29} y={76} width="23" height="30" rx="6" fill="#2b3430" stroke={i < 4 ? '#9fd0b8' : 'none'} className={i < 4 ? 'vz-pop' : undefined} style={dl(0.4 + i * 0.2)} />
        ))}
        <T x={18} y={134} fill="#9fd0b8" size={10}>
          Every change logged
        </T>
      </Panel>
    </Frame>
  )
}

export const MODULE_VISUALS: Record<string, () => React.JSX.Element> = {
  'construction-management-software': ConstructionModule,
  'data-backup-security-module': BackupModule,
  'documents-management-module': DocumentsModule,
  'finance-management-software': FinanceModule,
  'hotel-management-software': HotelModule,
  'hr-management-software': HrModule,
  'labor-management-software': LaborModule,
  'project-management-software': ProjectPortalModule,
  'rental-maintenance-and-lease-management-software': RentalModule,
  'sales-and-crm-management-software': SalesCrmModule,
  'subcontractor-management-software': SubcontractorModule,
  'user-management-software': UserModule,
}
