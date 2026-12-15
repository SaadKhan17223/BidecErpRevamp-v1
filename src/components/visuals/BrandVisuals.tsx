import type { CSSProperties, ReactNode } from 'react'

import { Defs, Tag } from './iso'
import { al, trs } from '@/i18n/builtin'

/**
 * Visuals for the Odoo developers and contact pages: a development team at
 * work and the consultation conversation.
 */
const dl = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

function Frame({ label, children, glow = true }: { label: string; children: ReactNode; glow?: boolean }) {
  return (
    <svg className="vz__svg" viewBox="0 0 640 500" role="img" aria-label={al(label)}>
      <Defs />
      {glow && <ellipse cx="320" cy="290" rx="300" ry="160" fill="url(#vz-glow)" opacity=".35" />}
      {children}
    </svg>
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
          {trs('models/booking.py')}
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
          {trs('Pull request #214')}
        </text>
        {['Tests passing', 'Code reviewed', 'Deployed to staging'].map((t, i) => (
          <g key={t} transform={`translate(16 ${54 + i * 28})`} className="vz-pop" style={dl(1.2 + i * 0.5)}>
            <circle cx="8" cy="0" r="8" fill="#e2f1e8" />
            <path d="M4 0.4l2.6 2.6 5-5.2" stroke="#1f6b45" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <text x="24" y="4" fontSize="10.5" fill="#3b4440" fontFamily="var(--font-text)">
              {trs(t)}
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
          {trs('Your enquiry')}
        </text>
        <rect x="18" y="46" width="230" height="9" rx="4" fill="#eef2ef" />
        <rect x="18" y="64" width="170" height="9" rx="4" fill="#eef2ef" />
      </g>
      <g transform="translate(260 200)" className="vz-pop" style={dl(1)} filter="url(#vz-shadow)">
        <rect width="300" height="96" rx="16" fill="#66907c" />
        <text x="18" y="30" fontSize="11" fontWeight="600" fill="#f7f7f2" fontFamily="var(--font-text)">
          {trs('Reply from BidecERP')}
        </text>
        <rect x="18" y="46" width="240" height="9" rx="4" fill="rgba(255,255,255,.35)" />
        <rect x="18" y="64" width="160" height="9" rx="4" fill="rgba(255,255,255,.35)" />
      </g>
      <g transform="translate(90 320)" className="vz-pop" style={dl(1.8)} filter="url(#vz-shadow)">
        <rect width="220" height="120" rx="16" fill="#fff" stroke="rgba(32,37,34,.08)" />
        <text x="18" y="30" fontSize="11" fontWeight="600" fill="#202522" fontFamily="var(--font-text)">
          {trs('Consultation call')}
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
