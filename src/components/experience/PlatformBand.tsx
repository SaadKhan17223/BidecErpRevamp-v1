/**
 * The ERP platforms BidecERP works with (as listed on bidecerp.com), as a
 * slow logo band under the homepage hero. Logos are their owners' trademarks
 * (the footer says so). Pauses on hover; a still row under reduced motion.
 */
const LOGOS: Array<{ src: string; name: string; w: number; h: number; text?: string }> = [
  { src: 'odoo', name: 'Odoo', w: 299, h: 96 },
  { src: 'sap', name: 'SAP ERP', w: 194, h: 96 },
  { src: 'dynamics', name: 'Microsoft Dynamics 365', w: 72, h: 96, text: 'Dynamics 365' },
  { src: 'netsuite', name: 'Oracle NetSuite', w: 379, h: 96 },
  { src: 'oracle', name: 'Oracle ERP Cloud', w: 723, h: 96 },
  { src: 'erpnext', name: 'ERPNext', w: 470, h: 96 },
  { src: 'acumatica', name: 'Acumatica', w: 378, h: 96 },
  { src: 'infor', name: 'Infor ERP', w: 245, h: 96 },
  { src: 'ifs', name: 'IFS Applications', w: 207, h: 96 },
  { src: 'sage-x3', name: 'Sage X3', w: 274, h: 96 },
]

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="pband__row" aria-hidden={hidden || undefined}>
      {LOGOS.map((l) => (
        <li key={l.src} className="pband__item">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static logos */}
          <img src={`/logos/platforms/${l.src}.png`} alt={hidden ? '' : l.name} width={l.w} height={l.h} loading="lazy" decoding="async" style={{ ['--ar' as string]: l.w / l.h }} />
          {l.text && <span>{l.text}</span>}
        </li>
      ))}
    </ul>
  )
}

export function PlatformBand({ label = 'ERP platforms we implement and support' }: { label?: string }) {
  return (
    <section className="pband" aria-label={label}>
      <p className="pband__label">{label}</p>
      <div className="pband__track">
        <div className="pband__move">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  )
}
