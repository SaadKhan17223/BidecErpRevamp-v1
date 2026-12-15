import type { Metadata } from 'next'
import { setRenderLocale } from '@/i18n/render-locale'
import { notFound } from 'next/navigation'

import { Accordion } from '@/components/ui/Accordion'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { Callout, PlaceholderNotice, PullQuote, Statistic, Tag } from '@/components/ui/Editorial'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Checkbox, Field, Input, Select, Textarea } from '@/components/ui/Field'
import { IndexList } from '@/components/ui/IndexList'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Tabs } from '@/components/ui/Tabs'
import { isLocale } from '@/i18n/config'
import { ui } from '@/i18n/ui'
import { isPreview } from '@/lib/cms'

export const metadata: Metadata = { title: 'Design system', robots: { index: false, follow: false } }

/**
 * Internal reference for the design system: tokens, type and every core
 * component on all three surfaces. Available in development and, in
 * production, only to signed-in CMS users in preview mode. Specimen text is
 * labelled as such and is never published content.
 */
const COLOURS = [
  { name: 'Canvas', token: 'canvas', hex: '#F7F7F2', note: 'Primary background' },
  { name: 'Canvas alt', token: 'canvas-alt', hex: '#ECEDE8', note: 'Secondary background' },
  { name: 'Cinema', token: 'cinema', hex: '#171D1A', note: 'Dark sections, header, footer' },
  { name: 'Ink', token: 'ink', hex: '#202522', note: '14.5:1 on canvas' },
  { name: 'Ink muted', token: 'ink-muted', hex: '#5F6764', note: '5.4:1 — small secondary text' },
  { name: 'Ink soft', token: 'ink-soft', hex: '#737B78', note: '4.0:1 — SRS grey; large text, borders' },
  { name: 'Accent ink', token: 'accent-ink', hex: '#4E7363', note: '4.9:1 — accent text on light' },
  { name: 'Accent', token: 'accent', hex: '#729B88', note: '5.5:1 on cinema; graphics on light' },
  { name: 'Champagne', token: 'champagne', hex: '#D8C6A1', note: '10.2:1 on cinema; highlights' },
  { name: 'Rule', token: 'rule', hex: '#DFE3DC', note: 'Hairlines (decorative)' },
]

const TYPE = [
  { cls: 'text-display', name: 'Display', spec: 'Manrope 600 · 44–100px · −3.5%' },
  { cls: 'text-h1', name: 'Heading 1', spec: 'Manrope 600 · 36–68px · −3%' },
  { cls: 'text-h2', name: 'Heading 2', spec: 'Manrope 600 · 30–50px · −2.5%' },
  { cls: 'text-h3', name: 'Heading 3', spec: 'Manrope 600 · 22–30px' },
  { cls: 'text-lead', name: 'Lead', spec: 'DM Sans 400 · 18–22px · 1.5' },
  { cls: 'text-body', name: 'Body', spec: 'DM Sans 400 · 17px · 1.65' },
  { cls: 'label', name: 'Label', spec: 'IBM Plex Mono 500 · 12px · +14% · uppercase' },
]

export default async function DesignSystemPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (isLocale(locale)) setRenderLocale(locale)
  if (!isLocale(locale)) notFound()
  if (process.env.NODE_ENV === 'production' && !(await isPreview())) notFound()
  const t = ui(locale)
  const ar = locale === 'ar'
  const specimen = ar
    ? { title: 'عمليات معقدة. ذكاء واحد متصل.', body: 'نص تجريبي لعرض الخطوط والمسافات في الصفحات العربية.' }
    : { title: 'Complex operations. One connected intelligence.', body: 'Specimen text showing how body copy sits on the grid, with a comfortable measure of around sixty-eight characters per line.' }

  const indexItems = ['Discovery', 'Architecture', 'Configuration', 'Migration'].map((title, i) => ({
    id: title,
    title,
    description: 'Specimen description for an editorial index row.',
    href: i < 3 ? '/design-system/' : undefined,
  }))

  return (
    <>
      <Section guides labelledBy="ds-title" compact>
        <Breadcrumbs label={t.breadcrumb} items={[{ label: t.home, href: '/' }, { label: 'Design system' }]} />
        <div className="mt-10">
          <SectionHeading id="ds-title" as="h1" index="DS" eyebrow="Reference · v1.0" title="Architecture of Intelligence design system" intro="Tokens, type and core components. Every example on this page is rendered from the production components." />
        </div>
      </Section>

      {/* Colour */}
      <Section tone="alt" compact labelledBy="ds-colour">
        <SectionHeading id="ds-colour" index="01" eyebrow="Colour" title="Light canvas, one cinematic dark, two accents." />
        <ul className="mt-12 [display:grid] grid-cols-2 gap-px bg-rule-strong md:grid-cols-5">
          {COLOURS.map((c) => (
            <li key={c.token} className="bg-canvas-alt">
              <div className="h-24 border-b border-rule-strong" style={{ background: c.hex }} />
              <div className="p-4">
                <p className="font-display font-semibold">{c.name}</p>
                <p className="label mt-1 text-ink-muted">{c.hex}</p>
                <p className="mt-2 text-small text-ink-muted">{c.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Type */}
      <Section compact labelledBy="ds-type">
        <SectionHeading id="ds-type" index="02" eyebrow="Typography" title="Manrope, DM Sans, IBM Plex Mono." intro={ar ? 'IBM Plex Sans Arabic للنصوص العربية.' : 'IBM Plex Sans Arabic replaces Manrope and DM Sans on Arabic pages.'} />
        <ol className="mt-12 border-t border-rule-strong">
          {TYPE.map((s) => (
            <li key={s.cls} className="grid-page items-baseline gap-y-3 border-b border-rule-strong py-8">
              <div className="col-span-full lg:col-span-3">
                <p className="font-display font-semibold">{s.name}</p>
                <p className="label mt-1 text-ink-muted">{s.spec}</p>
              </div>
              <p className={`col-span-full lg:col-span-9 ${s.cls} ${s.cls.startsWith('text-d') || s.cls.startsWith('text-h') ? 'font-display font-semibold' : ''}`}>
                {s.cls === 'label' ? 'Section 04 — ERP platforms' : s.cls === 'text-body' || s.cls === 'text-lead' ? specimen.body : specimen.title}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Actions */}
      <Section tone="alt" compact labelledBy="ds-actions">
        <SectionHeading id="ds-actions" index="03" eyebrow="Actions" title="Rectangular buttons, drawn links." />
        <div className="mt-12 [display:grid] gap-px bg-rule-strong md:grid-cols-2">
          <div className="flex flex-wrap items-center gap-6 bg-canvas p-8">
            <Button href="/design-system/">Book a consultation</Button>
            <Button href="/design-system/" variant="secondary">
              Explore our solutions
            </Button>
            <ArrowLink href="/design-system/">Read the case study</ArrowLink>
            <Button disabled>Disabled</Button>
          </div>
          <div className="surface-dark flex flex-wrap items-center gap-6 p-8">
            <Button href="/design-system/" tone="dark">
              Book a consultation
            </Button>
            <Button href="/design-system/" tone="dark" variant="secondary">
              Explore our solutions
            </Button>
            <ArrowLink href="/design-system/" tone="dark">
              Read the case study
            </ArrowLink>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Tag>Odoo</Tag>
          <Tag>Real Estate ERP</Tag>
          <Tag>Integration</Tag>
        </div>
      </Section>

      {/* Editorial */}
      <Section compact labelledBy="ds-editorial">
        <SectionHeading id="ds-editorial" index="04" eyebrow="Editorial components" title="Indexes and annotations instead of cards." />
        <div className="mt-12">
          <IndexList items={indexItems} />
        </div>
        <div className="mt-16 [display:grid] gap-12 md:grid-cols-3">
          <Callout index="1" title="Disconnected departments">
            Specimen: finance, sales and operations each keep their own version of the truth.
          </Callout>
          <Callout index="2" title="Manual reconciliation">
            Specimen: teams re-key the same data between systems every week.
          </Callout>
          <Callout index="3" title="Late decisions">
            Specimen: reports arrive after the decision they were meant to inform.
          </Callout>
        </div>
      </Section>

      <Section tone="dark" compact guides labelledBy="ds-dark">
        <SectionHeading id="ds-dark" index="05" tone="dark" eyebrow="Cinematic surface" title="Dark sections are used sparingly, for emphasis." intro="Specimen statistic and quote. On the live site both require a verified source." />
        <div className="mt-12 [display:grid] gap-12 md:grid-cols-2">
          <Statistic tone="dark" value="00%" label="Specimen figure" source="Example only, not a real result" sourceLabel={t.source} />
          <PullQuote tone="dark" quote="Specimen quotation used to show the type treatment." name="Name Surname" role="Role, Company" />
        </div>
        <div className="mt-16">
          <IndexList tone="dark" items={indexItems.slice(0, 3)} />
        </div>
      </Section>

      {/* Disclosure */}
      <Section compact labelledBy="ds-disclosure">
        <SectionHeading id="ds-disclosure" index="06" eyebrow="Disclosure" title="Accordion and tabs." />
        <div className="mt-12 [display:grid] gap-16 lg:grid-cols-2">
          <Accordion
            name="ds-faq"
            items={[
              { id: 'a', title: 'How long does an ERP implementation take?', content: <p>Specimen answer. Real answers are written per service in the CMS.</p> },
              { id: 'b', title: 'Can you migrate data from our current system?', content: <p>Specimen answer.</p> },
              { id: 'c', title: 'Do you provide support after go-live?', content: <p>Specimen answer.</p> },
            ]}
          />
          <Tabs
            label="Specimen tabs"
            tabs={[
              { id: 'purpose', label: 'Purpose', content: <p className="text-ink-muted">Specimen panel one.</p> },
              { id: 'workflows', label: 'Workflows', content: <p className="text-ink-muted">Specimen panel two.</p> },
              { id: 'roles', label: 'User roles', content: <p className="text-ink-muted">Specimen panel three.</p> },
            ]}
          />
        </div>
      </Section>

      {/* Forms */}
      <Section tone="alt" compact labelledBy="ds-forms">
        <SectionHeading id="ds-forms" index="07" eyebrow="Forms" title="Labelled fields with visible errors." />
        <form className="mt-12 [display:grid] max-w-3xl gap-6 md:grid-cols-2" action="#" aria-label="Specimen form">
          <Field id="ds-name" label="Full name" required requiredText={t.required} optionalText={t.optional}>
            <Input autoComplete="name" />
          </Field>
          <Field id="ds-email" label="Business email" required error="Please enter a valid business email" requiredText={t.required} optionalText={t.optional}>
            <Input type="email" autoComplete="email" defaultValue="name@" />
          </Field>
          <Field id="ds-interest" label="Solution of interest" requiredText={t.required} optionalText={t.optional}>
            <Select defaultValue="">
              <option value="" disabled>
                Select one
              </option>
              <option>Odoo</option>
              <option>Real Estate ERP</option>
            </Select>
          </Field>
          <Field id="ds-users" label="Estimated users" hint="An approximate number is fine." requiredText={t.required} optionalText={t.optional}>
            <Input inputMode="numeric" />
          </Field>
          <div className="md:col-span-2">
            <Field id="ds-goals" label="Business objectives" requiredText={t.required} optionalText={t.optional}>
              <Textarea />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Checkbox id="ds-consent" label="I agree to the privacy policy." />
          </div>
        </form>
      </Section>

      <Section compact labelledBy="ds-states">
        <SectionHeading id="ds-states" index="08" eyebrow="Editor-only states" title="Missing content is visible only in preview." />
        <div className="mt-10 max-w-2xl">
          <Eyebrow>Placeholder notice</Eyebrow>
          <div className="mt-4">
            <PlaceholderNotice heading={t.missingContent} notes={['Specimen: client permission for this case study.', 'Specimen: verified outcome figure and its source.']} />
          </div>
        </div>
      </Section>
    </>
  )
}
