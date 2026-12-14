import type { Stage } from '@/components/experience/stages'

import { ContactVisual, DevelopersVisual } from './BrandVisuals'
import { INDUSTRY_VISUALS, SkylineVisual } from './IndustryVisuals'
import { MODULE_VISUALS } from './ModuleVisuals'
import { OdooConsultingVisual, OdooDevelopmentVisual, OdooImplementationVisual, OdooIntegrationVisual, OdooMigrationVisual, OdooOverviewVisual, OdooSupportVisual, OdooUpgradeVisual } from './OdooVisuals'
import { PLATFORM_VISUALS, PlatformsIndexVisual } from './PlatformVisuals'
import { serviceVisual } from './ServiceVisuals'
import { BridgeVisual, CASE_VISUALS, CasesIndexVisual, JourneyVisual, MasterPlanVisual, ServicesIndexVisual, StackingPlanVisual } from './StoryVisuals'

/**
 * The signature visual of each page, chosen by collection and slug. Every page
 * has its own: no visual is shared between two pages. Undefined: a plain header.
 */
export function industryVisual(slug: string | null | undefined) {
  const s = slug ?? ''
  if (/construction/.test(s)) return <BridgeVisual />
  if (/real-estate|property/.test(s)) return <MasterPlanVisual />
  const hit = INDUSTRY_VISUALS.find(([re]) => re.test(s))
  return hit ? hit[1]() : undefined
}

const ODOO: Array<[RegExp, () => React.JSX.Element]> = [
  [/hire|developer/, DevelopersVisual],
  [/application|development/, OdooDevelopmentVisual],
  [/upgrade/, OdooUpgradeVisual],
  [/migration/, OdooMigrationVisual],
  [/integration/, OdooIntegrationVisual],
  [/support|maintenance/, OdooSupportVisual],
  [/consult/, OdooConsultingVisual],
  [/implement/, OdooImplementationVisual],
]
export function odooVisual(slug: string | null | undefined) {
  const hit = ODOO.find(([re]) => re.test(slug ?? ''))
  return hit ? hit[1]() : undefined
}

export function platformVisual(slug: string | null | undefined) {
  const V = PLATFORM_VISUALS[slug ?? '']
  return V ? <V /> : undefined
}

export function moduleVisual(slug: string | null | undefined, stage?: Stage) {
  void stage
  const V = MODULE_VISUALS[slug ?? '']
  return V ? <V /> : undefined
}

export function caseVisual(slug: string | null | undefined) {
  const V = CASE_VISUALS[slug ?? '']
  return V ? <V /> : undefined
}

export function pageVisual(slug: string | null | undefined) {
  switch (slug) {
    case 'services':
      return <ServicesIndexVisual />
    case 'odoo':
      return <OdooOverviewVisual />
    case 'real-estate-erp':
      return <StackingPlanVisual />
    case 'industries':
      return <SkylineVisual />
    case 'erp-platforms':
      return <PlatformsIndexVisual />
    case 'case-studies':
      return <CasesIndexVisual />
    case 'about-us':
      return <JourneyVisual />
    case 'contact-us':
      return <ContactVisual />
    default:
      return undefined
  }
}

export { serviceVisual }
