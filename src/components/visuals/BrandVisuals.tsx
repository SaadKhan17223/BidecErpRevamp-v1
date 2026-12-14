import type { CSSProperties, ReactNode } from 'react'

import { Box, Defs, Flow, Grid, iso, Plate, Tag, TopLabel, type Pt } from './iso'

/**
 * Visuals for the platform, Odoo and overview pages: the ecosystem ring as a
 * drawing, a platform's own logo on its module base, the Odoo apps switching
 * on, a development team at work and the consultation conversation.
 */
const dl = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

function Frame({ label, children, glow = true }: { label: string; children: ReactNode; glow?: boolean }) {
  return (
    <svg className="vz__svg" viewBox="0 0 640 500" role="img" aria-label={label}>
      <Defs />
      {glow && <ellipse cx="320" cy="290" rx="300" ry="160" fill="url(#vz-glow)" opacity=".35" />}
      {children}
    </svg>
  )
}

const DEPTS = ['Finance', 'Inventory', 'HR', 'Projects', 'Sales & CRM', 'Procurement', 'Manufacturing', 'Real estate']

/** The ecosystem ring, drawn: departments around one core with data running both ways. */
export function EcosystemVisual({ items = DEPTS, center = 'ERP', label }: { items?: string[]; center?: string; label?: string }) {
  const n = items.length
  const cx = 320
  const cy = 250
  return (
    <Frame label={label ?? `${items.join(', ')} connected to one ${center}`}>
      <circle cx={cx} cy={cy} r="150" fill="none" stroke="rgba(102,144,124,.25)" strokeDasharray="3 6" className="vz-spin-slow" />
      <circle cx={cx} cy={cy} r="96" fill="none" stroke="rgba(102,144,124,.18)" />
      {items.map((d, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2
        const x = cx + Math.cos(a) * 220
        const y = cy + Math.sin(a) * 160
        return <Flow key={`f${d}`} d={`M${x.toFixed(1)} ${y.toFixed(1)} L${cx} ${cy}`} delay={i * 0.3} reverse={i % 2 === 1} dur={2.4} />
      })}
      <circle cx={cx} cy={cy} r="58" fill="#66907c" />
      <circle cx={cx} cy={cy} r="58" className="vz-ring" fill="none" stroke="#66907c" />
      <text x={cx} y={cy + 7} textAnchor="middle" fontSize="20" fontWeight="600" fill="#f7f7f2" fontFamily="var(--font-display, Manrope)">
        {center}
      </text>
      {items.map((d, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2
        const x = cx + Math.cos(a) * 220
        const y = cy + Math.sin(a) * 160
        const w = d.length * 7.4 + 30
        return (
          <g key={d} className="vz-pop" style={dl(0.2 + i * 0.12)}>
            <g className="vz-float" style={dl(i * 0.5)}>
              <rect x={x - w / 2} y={y - 18} width={w} height="36" rx="10" fill="#fff" stroke="rgba(32,37,34,.1)" filter="url(#vz-shadow)" />
              <circle cx={x - w / 2 + 14} cy={y} r="4" fill="#66907c" />
              <text x={x - w / 2 + 24} y={y + 4.5} fontSize="12.5" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
                {d}
              </text>
            </g>
          </g>
        )
      })}
    </Frame>
  )
}

const LOGOS: Record<string, { file: string; w: number; h: number }> = {
  odoo: { file: 'odoo', w: 299, h: 96 },
  sap: { file: 'sap', w: 194, h: 96 },
  'microsoft-dynamics-365': { file: 'dynamics', w: 72, h: 96 },
  netsuite: { file: 'netsuite', w: 379, h: 96 },
  'oracle-erp-cloud': { file: 'oracle', w: 723, h: 96 },
  erpnext: { file: 'erpnext', w: 470, h: 96 },
  acumatica: { file: 'acumatica', w: 378, h: 96 },
  infor: { file: 'infor', w: 245, h: 96 },
  ifs: { file: 'ifs', w: 207, h: 96 },
  'sage-x3': { file: 'sage-x3', w: 274, h: 96 },
}

/** A platform: its own logo on a base, with the business modules it runs connecting in. */
export function PlatformVisual({ slug, name }: { slug: string; name: string }) {
  const O: Pt = [320, 300]
  const logo = LOGOS[slug]
  const mods = ['Finance', 'Sales', 'Inventory', 'Purchasing', 'HR', 'Projects']
  const top = iso(0, 0, 40, O)
  const lw = logo ? Math.min(200, (logo.w / logo.h) * 54) : 0
  return (
    <Frame label={`${name}: finance, sales, inventory, purchasing, HR and projects modules on one platform`}>
      <Plate x={-200} y={-180} w={400} d={360} o={O} fill="#f1f5f2" stroke="rgba(102,144,124,.25)" />
      <Grid x={-200} y={-180} w={400} d={360} step={36} o={O} color="rgba(102,144,124,.12)" />
      {mods.map((m, i) => {
        const a = (i / mods.length) * Math.PI * 2
        const x = Math.cos(a) * 150 - 24
        const y = Math.sin(a) * 150 - 20
        const p = iso(x + 24, y + 20, 26, O)
        return (
          <g key={m}>
            <Flow d={`M${p[0].toFixed(1)} ${p[1].toFixed(1)} L${top[0].toFixed(1)} ${top[1].toFixed(1)}`} delay={i * 0.35} reverse={i % 2 === 0} />
          </g>
        )
      })}
      {mods
        .map((m, i) => ({ m, i, a: (i / mods.length) * Math.PI * 2 }))
        .sort((p, q) => Math.cos(p.a) + Math.sin(p.a) - (Math.cos(q.a) + Math.sin(q.a)))
        .map(({ m, i, a }) => {
          const x = Math.cos(a) * 150 - 24
          const y = Math.sin(a) * 150 - 20
          return (
            <g key={m} className="vz-pop" style={dl(0.3 + i * 0.15)}>
              <Box x={x} y={y} z={0} w={48} d={40} h={26} tone={i % 3 === 0 ? 'sage' : 'paper'} o={O} />
              <TopLabel x={x + 5} y={y + 26} z={26} o={O} size={9.5}>
                {m}
              </TopLabel>
            </g>
          )
        })}
      <Box x={-60} y={-60} z={0} w={120} d={120} h={40} tone="ink" o={O} />
      <path d={`M${top[0].toFixed(1)} ${top[1].toFixed(1)} Q ${top[0] + 120} ${top[1] - 40} ${470} ${112}`} stroke="#66907c" strokeDasharray="3 4" fill="none" />
      <g className="vz-float">
        <rect x={470 - (lw + 48) / 2} y="28" width={lw + 48} height="84" rx="18" fill="#fff" stroke="rgba(32,37,34,.08)" filter="url(#vz-shadow)" />
        {logo ? (
          <image href={`/logos/platforms/${logo.file}.png`} x={470 - lw / 2} y="43" width={lw} height="54" preserveAspectRatio="xMidYMid meet" />
        ) : (
          <text x="470" y="78" textAnchor="middle" fontSize="22" fontWeight="600" fill="#202522" fontFamily="var(--font-display)">
            {name}
          </text>
        )}
      </g>
      <Tag at={[520, 460]} tone="sage">
        Configured to how you work
      </Tag>
    </Frame>
  )
}

/** The Odoo apps a business needs, switching on one by one. */
export function OdooAppsVisual({ highlight }: { highlight?: string }) {
  const apps = ['Accounting', 'Sales', 'Inventory', 'Purchase', 'Manufacturing', 'Project', 'Employees', 'CRM', 'Website']
  const colors = ['#714b67', '#f29648', '#21b799', '#5b899e', '#e46f78', '#6c7ec8', '#9b6bbf', '#e89a3c', '#3aadaa']
  return (
    <Frame label={`Odoo apps switching on for the business: ${apps.join(', ')}`}>
      <g transform="translate(150 62)" filter="url(#vz-shadow)">
        <rect width="340" height="380" rx="22" fill="#fff" stroke="rgba(32,37,34,.08)" />
        <image href="/logos/platforms/odoo.png" x="24" y="22" width="80" height="26" preserveAspectRatio="xMinYMid meet" />
        <text x="316" y="40" textAnchor="end" fontSize="11" fill="#5f6764" fontFamily="var(--font-mono)">
          APPS
        </text>
        {apps.map((a, i) => {
          const c = i % 3
          const r = Math.floor(i / 3)
          const x = 24 + c * 102
          const y = 72 + r * 100
          const on = a === highlight
          return (
            <g key={a} transform={`translate(${x} ${y})`} className="vz-pop" style={dl(0.2 + i * 0.18)}>
              <rect width="88" height="86" rx="14" fill={on ? '#eef5f1' : '#f6f7f4'} stroke={on ? '#66907c' : 'rgba(32,37,34,.06)'} strokeWidth={on ? 2 : 1} />
              <rect x="26" y="12" width="36" height="36" rx="10" fill={colors[i]} className={on ? 'vz-blink' : undefined} />
              <text x="44" y="68" textAnchor="middle" fontSize="10" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
                {a}
              </text>
            </g>
          )
        })}
      </g>
      <Tag at={[520, 466]} tone="sage">
        Start with the apps you need
      </Tag>
    </Frame>
  )
}

/** Developers at work: two desks, code being written and a module shipping. */
export function DevelopersVisual() {
  const lines = [70, 110, 52, 90, 130, 64]
  return (
    <Frame label="Odoo developers at their desks writing a custom module that passes review and ships">
      <g transform="translate(60 70)" filter="url(#vz-shadow)">
        <rect width="300" height="230" rx="16" fill="#1b211e" />
        <circle cx="20" cy="20" r="5" fill="#e46f78" />
        <circle cx="36" cy="20" r="5" fill="#e8c35a" />
        <circle cx="52" cy="20" r="5" fill="#5fd39a" />
        <text x="76" y="24" fontSize="10" fill="#9fb3a8" fontFamily="var(--font-mono)">
          models/booking.py
        </text>
        {lines.map((w, i) => (
          <g key={i} transform={`translate(${20 + (i % 3 === 1 ? 20 : 0)} ${50 + i * 26})`}>
            <rect width="18" height="8" rx="3" fill="#3a4540" />
            <rect x="26" width={w} height="8" rx="3" fill={i % 2 ? '#9fd0b8' : '#d8c6a1'} className="vz-type-in" style={dl(0.3 + i * 0.35)} />
          </g>
        ))}
      </g>
      <g transform="translate(390 120)" className="vz-float" filter="url(#vz-shadow)">
        <rect width="210" height="150" rx="14" fill="#fff" stroke="rgba(32,37,34,.08)" />
        <text x="16" y="26" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          Pull request #214
        </text>
        {['Tests passing', 'Code reviewed', 'Deployed to staging'].map((t, i) => (
          <g key={t} transform={`translate(16 ${54 + i * 28})`} className="vz-pop" style={dl(1.2 + i * 0.5)}>
            <circle cx="8" cy="0" r="8" fill="#e2f1e8" />
            <path d="M4 0.4l2.6 2.6 5-5.2" stroke="#1f6b45" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <text x="24" y="4" fontSize="10.5" fill="#3b4440" fontFamily="var(--font-text)">
              {t}
            </text>
          </g>
        ))}
      </g>
      <Tag at={[210, 350]} tone="ink">
        Your team, extended
      </Tag>
      <Tag at={[500, 320]} tone="sage">
        Odoo-standard code
      </Tag>
    </Frame>
  )
}

/** The consultation: a message, a reply and a meeting booked. */
export function ContactVisual() {
  return (
    <Frame label="A consultation request answered by email and a call booked on the calendar">
      <g transform="translate(70 70)" className="vz-pop" style={dl(0.2)} filter="url(#vz-shadow)">
        <rect width="290" height="96" rx="16" fill="#fff" stroke="rgba(32,37,34,.08)" />
        <text x="18" y="30" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          Your enquiry
        </text>
        <rect x="18" y="46" width="230" height="9" rx="4" fill="#eef2ef" />
        <rect x="18" y="64" width="170" height="9" rx="4" fill="#eef2ef" />
      </g>
      <g transform="translate(260 200)" className="vz-pop" style={dl(1)} filter="url(#vz-shadow)">
        <rect width="300" height="96" rx="16" fill="#66907c" />
        <text x="18" y="30" fontSize="11" fontWeight="600" fill="#f7f7f2" fontFamily="var(--font-text)">
          Reply from BidecERP
        </text>
        <rect x="18" y="46" width="240" height="9" rx="4" fill="rgba(255,255,255,.35)" />
        <rect x="18" y="64" width="160" height="9" rx="4" fill="rgba(255,255,255,.35)" />
      </g>
      <g transform="translate(90 320)" className="vz-pop" style={dl(1.8)} filter="url(#vz-shadow)">
        <rect width="220" height="120" rx="16" fill="#fff" stroke="rgba(32,37,34,.08)" />
        <text x="18" y="30" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          Consultation call
        </text>
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={18 + (i % 7) * 27} y={46 + Math.floor(i / 7) * 30} width="20" height="20" rx="5" fill={i === 9 ? '#b48f4c' : '#eef2ef'} className={i === 9 ? 'vz-blink' : undefined} />
        ))}
      </g>
      <Tag at={[480, 380]} tone="ink">
        No obligation, plain answers
      </Tag>
    </Frame>
  )
}
