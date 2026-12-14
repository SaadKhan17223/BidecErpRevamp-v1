import { Flow } from './iso'
import { Avatar, Bar, Check, Chip, dl, Frame, INK, Label, Logo, MUTED, Panel, SAGE, SAGE_LT, SAND, SAND_LT, T } from './ui'

/**
 * One visual per ERP platform, each built on what that platform is chosen for
 * (from its page), with the platform's own logo: Dynamics finance and supply
 * chain, SAP multi-entity consolidation, ERPNext open source, NetSuite cloud
 * subsidiaries, Oracle global operations, Infor industry processes, Odoo apps,
 * Acumatica resource licensing, IFS assets and Sage X3 accounting with stock.
 */
const LOGO: Record<string, [string, number, number]> = {
  dynamics: ['dynamics', 72, 96],
  sap: ['sap', 194, 96],
  erpnext: ['erpnext', 470, 96],
  netsuite: ['netsuite', 379, 96],
  oracle: ['oracle', 723, 96],
  infor: ['infor', 245, 96],
  odoo: ['odoo', 299, 96],
  acumatica: ['acumatica', 378, 96],
  ifs: ['ifs', 207, 96],
  sage: ['sage-x3', 274, 96],
}
function Badge({ k, x, y, h = 40, text }: { k: keyof typeof LOGO; x: number; y: number; h?: number; text?: string }) {
  const [file, w0, h0] = LOGO[k]!
  const w = Math.min(170, (w0 / h0) * h)
  const bw = w + 40 + (text ? text.length * 7 + 8 : 0)
  return (
    <g transform={`translate(${x} ${y})`} className="vz-float">
      <rect width={bw} height={h + 28} rx="16" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
      <Logo file={file} x={20} y={14} w={w} h={h} />
      {text && (
        <T x={w + 30} y={14 + h / 2 + 5} weight={600} fill={INK} size={14}>
          {text}
        </T>
      )}
    </g>
  )
}

export function DynamicsVisual() {
  const pts = [0.4, 0.5, 0.46, 0.62, 0.7, 0.66, 0.82]
  return (
    <Frame label="Microsoft Dynamics 365: finance and supply chain in one platform, from purchase to stock to the ledger">
      <Badge k="dynamics" x={40} y={40} text="Dynamics 365" />
      <Panel x={40} y={140} w={330} h={230} title="Finance" meta="Consolidated">
        <path d={pts.map((v, i) => `${i ? 'L' : 'M'}${24 + i * 46} ${200 - v * 120}`).join(' ')} pathLength={100} className="vz-draw" stroke={SAGE} strokeWidth="2.5" fill="none" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={14 + i * 46} y={200 - (0.2 + (i % 3) * 0.12) * 120} width="20" height={(0.2 + (i % 3) * 0.12) * 120} rx="4" fill={SAGE_LT} opacity=".5" />
        ))}
      </Panel>
      <Panel x={330} y={90} w={280} h={300} title="Supply chain" meta="Order to cash" className="vz-float" style={dl(0.6)}>
        {['Purchase order', 'Goods received', 'Production', 'Shipped', 'Invoiced'].map((s, i) => (
          <g key={s} transform={`translate(24 ${64 + i * 48})`}>
            {i < 4 && <path d="M8 10 V40" stroke="rgba(32,37,34,.15)" strokeWidth="2" />}
            <Check x={8} y={0} delay={0.4 + i * 0.3} />
            <T x={28} y={4} weight={600} fill={INK}>
              {s}
            </T>
          </g>
        ))}
      </Panel>
    </Frame>
  )
}

export function SapVisual() {
  const ents = ['KSA entity', 'UAE entity', 'Holding']
  return (
    <Frame label="SAP: several legal entities with their own books, consolidated into one group view">
      <Badge k="sap" x={240} y={34} h={44} />
      {ents.map((e, i) => (
        <g key={e} transform={`translate(${40 + i * 196} 250)`} className="vz-pop" style={dl(0.3 + i * 0.2)}>
          <rect width="176" height="150" rx="16" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
          <T x={18} y={30} weight={600} fill={INK} size={12}>
            {e}
          </T>
          {['Revenue', 'Costs', 'Intercompany'].map((r, k) => (
            <g key={r} transform={`translate(18 ${56 + k * 30})`}>
              <T x={0} y={0} size={9.5} fill={MUTED}>
                {r}
              </T>
              <Bar x={0} y={6} w={140} v={0.35 + ((i + k) % 3) * 0.2} fill={k === 2 ? SAND : SAGE} delay={0.5 + k * 0.15} />
            </g>
          ))}
        </g>
      ))}
      {ents.map((_, i) => (
        <Flow key={i} d={`M${128 + i * 196} 250 C ${128 + i * 196} 200 320 190 320 150`} delay={i * 0.4} reverse />
      ))}
      <g transform="translate(250 112)" className="vz-float">
        <rect width="140" height="40" rx="20" fill={INK} />
        <T x={70} y={25} anchor="middle" weight={600} fill="#f7f7f2">
          Group consolidation
        </T>
      </g>
    </Frame>
  )
}

export function ErpnextVisual() {
  const commits = [0, 1, 2, 3, 4, 5]
  return (
    <Frame label="ERPNext: an open-source core with your own apps branching from it and merging back cleanly">
      <Badge k="erpnext" x={40} y={40} h={34} />
      <g transform="translate(60 190)">
        <path d="M0 60 H520" stroke={SAGE} strokeWidth="4" strokeLinecap="round" />
        <path d="M120 60 C 160 60 160 0 200 0 H340 C 380 0 380 60 420 60" stroke={SAND} strokeWidth="4" fill="none" strokeLinecap="round" pathLength={100} className="vz-draw" />
        {commits.map((c) => (
          <circle key={c} cx={c * 100 + 20} cy="60" r="10" fill="#fff" stroke={SAGE} strokeWidth="3" className="vz-pop" style={dl(0.2 + c * 0.2)} />
        ))}
        {[220, 280, 330].map((x, i) => (
          <circle key={x} cx={x} cy="0" r="9" fill="#fff" stroke={SAND} strokeWidth="3" className="vz-pop" style={dl(1 + i * 0.25)} />
        ))}
        <T x={0} y={100} mono size={10} fill={MUTED}>
          FRAPPE CORE · OPEN SOURCE
        </T>
        <T x={200} y={-22} mono size={10} fill="#8a6a2c">
          YOUR CUSTOM APP
        </T>
      </g>
      <Panel x={380} y={330} w={230} h={100} title="Licence fee" className="vz-float">
        <T x={18} y={66} size={20} weight={600} fill={INK}>
          None
        </T>
        <T x={90} y={66} fill={MUTED}>open-source core</T>
      </Panel>
    </Frame>
  )
}

export function NetsuiteVisual() {
  const subs: Array<[number, number, string]> = [
    [110, 330, 'Riyadh'],
    [300, 380, 'Dubai'],
    [500, 320, 'Cairo'],
  ]
  return (
    <Frame label="NetSuite: one cloud account running several subsidiaries, with no servers to maintain">
      <Badge k="netsuite" x={210} y={36} h={36} />
      <g transform="translate(320 200)" className="vz-float">
        <path d="M-120 40 C-170 40 -170 -30 -110 -30 C-100 -80 -20 -90 0 -50 C 30 -90 110 -70 100 -20 C 160 -20 160 40 110 40 Z" fill="#fff" stroke="rgba(32,37,34,.1)" filter="url(#vz-shadow)" />
        <T x={-20} y={8} anchor="middle" weight={600} fill={INK} size={13}>
          One cloud account
        </T>
      </g>
      {subs.map(([x, y, n], i) => (
        <g key={n}>
          <Flow d={`M320 240 C 320 280 ${x} ${y - 70} ${x} ${y - 26}`} delay={i * 0.4} />
          <g transform={`translate(${x - 62} ${y - 26})`} className="vz-pop" style={dl(0.4 + i * 0.2)}>
            <rect width="124" height="52" rx="14" fill={i === 0 ? SAGE : '#fff'} stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
            <T x={62} y={23} anchor="middle" weight={600} fill={i === 0 ? '#fff' : INK}>
              {n}
            </T>
            <T x={62} y={39} anchor="middle" mono size={8.5} fill={i === 0 ? '#e2efe8' : MUTED}>
              SUBSIDIARY
            </T>
          </g>
        </g>
      ))}
    </Frame>
  )
}

export function OracleVisual() {
  const cur = ['SAR', 'USD', 'EUR', 'AED', 'GBP']
  return (
    <Frame label="Oracle ERP Cloud: global operations in many currencies and ledgers on one scalable platform">
      <Badge k="oracle" x={40} y={40} h={26} />
      <g transform="translate(320 270)">
        <circle r="130" fill="#eef5f1" />
        <ellipse rx="130" ry="46" fill="none" stroke={SAGE_LT} />
        <ellipse rx="46" ry="130" fill="none" stroke={SAGE_LT} />
        <ellipse rx="96" ry="130" fill="none" stroke={SAGE_LT} />
        <path d="M-130 0 H130" stroke={SAGE_LT} />
        <g className="vz-spin-slow">
          {cur.map((c, i) => {
            const a = (i / cur.length) * Math.PI * 2
            return (
              <g key={c} transform={`translate(${Math.cos(a) * 170} ${Math.sin(a) * 120})`}>
                <circle r="26" fill={i === 0 ? SAND : '#fff'} stroke="rgba(32,37,34,.1)" filter="url(#vz-shadow)" />
                <T x={0} y={4} anchor="middle" mono weight={600} fill={i === 0 ? '#fff' : INK} size={11}>
                  {c}
                </T>
              </g>
            )
          })}
        </g>
      </g>
      <Label at={[520, 60]} tone="ink">One global ledger</Label>
    </Frame>
  )
}

export function InforVisual() {
  return (
    <Frame label="Infor ERP: industry processes for manufacturing and distribution, from production line to warehouse">
      <Badge k="infor" x={40} y={40} h={34} />
      <Panel x={40} y={150} w={560} h={150} title="Production line" meta="Line 2">
        <path d="M30 100 H530" stroke="#2b3430" strokeWidth="14" strokeLinecap="round" />
        {[0, 1, 2, 3].map((k) => (
          <g key={k} className="vz-travel" style={{ ['--tx' as string]: '460px', ['--ty' as string]: '0px', animationDelay: `${k * 1.2}s`, animationDuration: '4.8s' }}>
            <rect x={30} y={76} width="30" height="22" rx="4" fill={k % 2 ? SAND : SAGE} />
          </g>
        ))}
        {[160, 300, 440].map((x, i) => (
          <g key={x}>
            <rect x={x - 22} y={44} width="44" height="30" rx="6" fill="#e3e8e5" />
            <T x={x} y={64} anchor="middle" mono size={8.5} fill={MUTED}>
              {['CUT', 'ASSEMBLE', 'QC'][i]}
            </T>
          </g>
        ))}
      </Panel>
      <Panel x={330} y={320} w={270} h={110} title="Distribution" className="vz-float">
        <T x={18} y={62}>Orders allocated</T>
        <Bar x={18} y={72} w={234} v={0.8} delay={0.6} />
        <T x={18} y={98} size={9.5} fill={MUTED}>
          Lot and serial traced
        </T>
      </Panel>
    </Frame>
  )
}

export function OdooPlatformVisual() {
  const layers = ['Accounting', 'Sales', 'Inventory', 'Manufacturing', 'Website']
  const colors = ['#714b67', '#f29648', '#21b799', '#e46f78', '#3aadaa']
  return (
    <Frame label="Odoo: start with a few apps and add more over time, all on one database">
      <Badge k="odoo" x={40} y={40} h={34} />
      <g transform="translate(320 400)">
        <ellipse rx="190" ry="34" fill="rgba(27,42,34,.08)" />
        {layers.map((l, i) => (
          <g key={l} transform={`translate(0 ${-30 - i * 56})`} className="vz-drop" style={dl(i * 0.6)}>
            <path d="M0 -30 L170 0 L0 30 L-170 0 Z" fill="#fff" stroke="rgba(32,37,34,.12)" filter="url(#vz-shadow)" />
            <rect x="-120" y="-9" width="18" height="18" rx="5" fill={colors[i]} />
            <T x={-94} y={4} weight={600} fill={INK} size={12}>
              {l}
            </T>
          </g>
        ))}
      </g>
      <Label at={[520, 120]} tone="sage">One database</Label>
    </Frame>
  )
}

export function AcumaticaVisual() {
  return (
    <Frame label="Acumatica: licensing by resources used, so adding users does not add licence cost">
      <Badge k="acumatica" x={40} y={40} h={32} />
      <Panel x={40} y={140} w={300} h={260} title="Users" meta="Unlimited">
        {Array.from({ length: 20 }, (_, i) => (
          <g key={i} className="vz-pop" style={dl(0.1 + i * 0.07)}>
            <Avatar x={40 + (i % 5) * 54} y={74 + Math.floor(i / 5) * 54} i={i} r={18} />
          </g>
        ))}
      </Panel>
      <Panel x={370} y={180} w={240} h={180} title="Licence by resources" className="vz-float">
        <g transform="translate(120 110)">
          <circle r="48" fill="none" stroke="#eef2ef" strokeWidth="14" />
          <circle r="48" fill="none" stroke={SAGE} strokeWidth="14" pathLength={100} strokeDasharray="42 100" transform="rotate(-90)" className="vz-ringfill" />
          <T x={0} y={6} anchor="middle" size={18} weight={600} fill={INK}>
            42%
          </T>
        </g>
        <T x={120} y={176} anchor="middle" size={9.5} fill={MUTED}>
          of capacity used
        </T>
      </Panel>
    </Frame>
  )
}

export function IfsVisual() {
  return (
    <Frame label="IFS Applications: asset-intensive operations, with equipment health and maintenance work orders">
      <Badge k="ifs" x={40} y={40} h={40} />
      <g transform="translate(180 300)">
        <rect x="-8" y="-150" width="16" height="190" rx="4" fill="#cfdcd5" />
        <g className="vz-spin">
          {[0, 120, 240].map((a) => (
            <path key={a} d="M0 0 C 10 -30 8 -80 0 -110 C -8 -80 -10 -30 0 0 Z" fill="#b9cdc3" stroke="#66907c" transform={`translate(0 -150) rotate(${a})`} />
          ))}
        </g>
        <circle cy="-150" r="9" fill={SAGE} />
        <rect x="-60" y="40" width="120" height="14" rx="7" fill="#e3e8e5" />
      </g>
      <Panel x={330} y={120} w={280} h={280} title="Asset T-07" meta="Wind turbine">
        <T x={18} y={66} size={9.5} fill={MUTED}>
          Health
        </T>
        <Bar x={18} y={76} w={244} v={0.82} delay={0.4} />
        <T x={18} y={112} size={9.5} fill={MUTED}>
          Next service
        </T>
        <T x={18} y={130} weight={600} fill={INK}>
          In 14 days
        </T>
        {[
          ['Inspect gearbox', 'Planned', 'grey'],
          ['Replace sensor', 'Assigned', 'blue'],
          ['Blade check', 'Done', 'sage'],
        ].map(([a, b, t], i) => (
          <g key={a} transform={`translate(18 ${170 + i * 34})`}>
            <T x={0} y={0}>{a}</T>
            <Chip x={170} y={-12} tone={t as 'grey' | 'blue' | 'sage'} w={72}>
              {b}
            </Chip>
          </g>
        ))}
      </Panel>
    </Frame>
  )
}

export function SageX3Visual() {
  return (
    <Frame label="Sage X3: accounting, stock and reporting together for a mid-sized company">
      <Badge k="sage" x={40} y={40} h={36} />
      <Panel x={40} y={150} w={280} h={250} title="General ledger" meta="December">
        {[
          ['Sales', '+ 820,400', SAGE],
          ['Cost of goods', '− 512,300', SAND],
          ['Stock adjustment', '− 8,100', SAND],
          ['Gross margin', '300,000', INK],
        ].map(([a, b, c], i) => (
          <g key={a} transform={`translate(18 ${64 + i * 42})`} className="vz-pop" style={dl(0.2 + i * 0.25)}>
            <T x={0} y={0} weight={i === 3 ? 600 : 400} fill={i === 3 ? INK : '#3b4440'}>
              {a}
            </T>
            <T x={244} y={0} anchor="end" mono fill={c}>
              {b}
            </T>
            {i === 2 && <path d="M0 14 H244" stroke="rgba(32,37,34,.15)" />}
          </g>
        ))}
      </Panel>
      <Panel x={340} y={110} w={270} h={250} title="Stock by warehouse" className="vz-float">
        {[
          ['Main', 0.82],
          ['Jeddah', 0.56],
          ['Dammam', 0.38],
        ].map(([a, v], i) => (
          <g key={String(a)} transform={`translate(18 ${70 + i * 54})`}>
            <T x={0} y={0} weight={600} fill={INK}>
              {String(a)}
            </T>
            <Bar x={0} y={10} w={234} v={Number(v)} h={12} fill={i === 0 ? SAGE : SAGE_LT} delay={0.4 + i * 0.2} />
          </g>
        ))}
        <rect x="18" y="226" width="80" height="8" rx="4" fill={SAND_LT} />
      </Panel>
    </Frame>
  )
}

/** The platforms index: the ten real logos arranged around one team. */
export function PlatformsIndexVisual() {
  const keys = Object.keys(LOGO) as Array<keyof typeof LOGO>
  return (
    <Frame label="The ten ERP platforms BidecERP works with, arranged around one team">
      <g transform="translate(320 250)">
        <circle r="64" fill={SAGE} />
        <circle r="64" fill="none" stroke={SAGE} className="vz-ring" />
        <T x={0} y={-2} anchor="middle" weight={600} fill="#fff" size={15}>
          One team
        </T>
        <T x={0} y={16} anchor="middle" mono size={9} fill="#e2efe8">
          TEN PLATFORMS
        </T>
        {keys.map((k, i) => {
          const a = (i / keys.length) * Math.PI * 2 - Math.PI / 2
          const x = Math.cos(a) * 232
          const y = Math.sin(a) * 178
          const [file, w0, h0] = LOGO[k]!
          const h = k === 'oracle' ? 14 : 24
          const w = Math.min(92, (w0 / h0) * h)
          return (
            <g key={k} transform={`translate(${x} ${y})`} className="vz-pop" style={dl(0.1 + i * 0.1)}>
              <g className="vz-float" style={dl(i * 0.4)}>
                <rect x={-58} y={-24} width="116" height="48" rx="14" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
                <Logo file={file} x={-w / 2} y={-h / 2} w={w} h={h} />
              </g>
            </g>
          )
        })}
      </g>
    </Frame>
  )
}

export const PLATFORM_VISUALS: Record<string, () => React.JSX.Element> = {
  'microsoft-dynamics-365': DynamicsVisual,
  sap: SapVisual,
  erpnext: ErpnextVisual,
  netsuite: NetsuiteVisual,
  'oracle-erp-cloud': OracleVisual,
  infor: InforVisual,
  odoo: OdooPlatformVisual,
  acumatica: AcumaticaVisual,
  ifs: IfsVisual,
  'sage-x3': SageX3Visual,
}
