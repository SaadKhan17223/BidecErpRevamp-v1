import type { Stage } from '@/components/experience/stages'

import { ContactVisual, DevelopersVisual, EcosystemVisual, OdooAppsVisual, PlatformVisual } from './BrandVisuals'
import { INDUSTRY_VISUALS, SkylineVisual } from './IndustryVisuals'
import { LifecycleVisual } from './LifecycleVisual'
import { ConsultingVisual, CustomizationVisual, ImplementationVisual, IntegrationVisual, MigrationVisual, serviceVisual, SupportVisual } from './ServiceVisuals'

/** The signature visual of each page, chosen by collection and slug. Undefined: a plain header. */
const site = (stage: Stage) => <LifecycleVisual stage={stage} className="lv--fill" />

export function industryVisual(slug: string | null | undefined) {
  const s = slug ?? ''
  if (/construction/.test(s)) return site('construction')
  if (/real-estate|property/.test(s)) return site('sales')
  const hit = INDUSTRY_VISUALS.find(([re]) => re.test(s))
  return hit ? hit[1]() : <SkylineVisual />
}

export function odooVisual(slug: string | null | undefined) {
  const s = slug ?? ''
  if (/hire|developer/.test(s)) return <DevelopersVisual />
  if (/application|development/.test(s)) return <CustomizationVisual />
  if (/upgrade|migration/.test(s)) return <MigrationVisual />
  if (/integration/.test(s)) return <IntegrationVisual />
  if (/support|maintenance/.test(s)) return <SupportVisual />
  if (/consult/.test(s)) return <ConsultingVisual />
  if (/implement/.test(s)) return <ImplementationVisual />
  return <OdooAppsVisual />
}

export function platformVisual(slug: string | null | undefined, name: string) {
  return <PlatformVisual slug={slug ?? ''} name={name} />
}

export function moduleVisual(stage: Stage) {
  return site(stage)
}

export function pageVisual(slug: string | null | undefined) {
  switch (slug) {
    case 'services':
      return <EcosystemVisual center="Your ERP" items={['Consulting', 'Implementation', 'Customization', 'Integration', 'Data migration', 'Training', 'Support']} />
    case 'odoo':
      return <OdooAppsVisual />
    case 'real-estate-erp':
      return site('construction')
    case 'industries':
      return <SkylineVisual />
    case 'erp-platforms':
      return <EcosystemVisual center="One team" items={['Odoo', 'SAP', 'Dynamics 365', 'NetSuite', 'Oracle', 'ERPNext', 'Acumatica', 'Sage X3']} />
    case 'about-us':
    case 'case-studies':
      return <EcosystemVisual />
    case 'contact-us':
      return <ContactVisual />
    default:
      return undefined
  }
}

export { serviceVisual }
