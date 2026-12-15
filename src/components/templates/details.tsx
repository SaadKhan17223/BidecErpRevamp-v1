import Image from 'next/image'
import Link from '@/components/ui/Link'

import { mediaOf } from '@/components/blocks/media'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { RichText } from '@/components/blocks/RichText'
import { STAGES, type Stage } from '@/components/experience/stages'
import { caseVisual, industryVisual, moduleVisual, odooVisual, platformVisual, serviceVisual } from '@/components/visuals'
import type { Crumb } from '@/components/ui/Breadcrumbs'
import { PullQuote, Statistic } from '@/components/ui/Editorial'
import { ArrowIcon } from '@/components/ui/icons'
import { Section } from '@/components/ui/Section'
import type { Locale } from '@/i18n/config'
import { localePrefix } from '@/i18n/config'
import { labels } from '@/i18n/labels'
import { ui } from '@/i18n/ui'
import { al } from '@/i18n/builtin'
import { getCollectionList, getDoc } from '@/lib/cms'
import { pathFor, type RoutableCollection } from '@/lib/paths'
import { articleLd, caseStudyLd, faqLd, graph, serviceLd, softwareLd } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { abs } from '@/lib/seo'
import type { Article, CaseStudy, Industry, OdooService, Page, Platform, RealEstateModule, Service } from '@/payload-types'

import { CheckList, Callouts, Faqs, has, MissingNotes, PageHeader, Rich, RelatedIndex, relatedCount, richHasText, Sheets, Steps, Tags } from './parts'

type Ctx = { locale: Locale; preview: boolean }
const texts = (list: Array<Record<string, unknown>> | null | undefined, key: string) => (list ?? []).map((x) => String(x[key] ?? '')).filter(Boolean)

/** The parent page of each section, for breadcrumbs (its title comes from the CMS). */
const SECTION: Partial<Record<RoutableCollection, string>> = {
  services: 'services',
  platforms: 'erp-platforms',
  'odoo-services': 'odoo',
  'real-estate-modules': 'real-estate-erp',
  industries: 'industries',
  'case-studies': 'case-studies',
  articles: 'blog',
}

async function crumbsFor(collection: RoutableCollection, title: string, { locale }: Ctx): Promise<Crumb[]> {
  const t = ui(locale)
  const home = { label: t.home, href: localePrefix(locale) || '/' }
  const parentSlug = SECTION[collection]
  if (!parentSlug) return [home, { label: title }]
  const parent = await getDoc<Page>('pages', parentSlug, locale)
  return [home, ...(parent ? [{ label: parent.title, href: pathFor('pages', parentSlug, locale) }] : []), { label: title }]
}

const Tail = async ({ layout, ctx }: { layout: Page['layout']; ctx: Ctx }) => (
  <>
    <RenderBlocks blocks={layout} locale={ctx.locale} preview={ctx.preview} />
    {/* the close lives in footer.closing */}
  </>
)

/* ------------------------------------------------------------- Service */
export async function ServiceTemplate({ doc, ctx }: { doc: Service; ctx: Ctx }) {
  const L = labels(ctx.locale)
  const path = pathFor('services', doc.slug ?? '', ctx.locale)
  const visual = serviceVisual(doc.slug)
  return (
    <>
      <JsonLd data={graph(serviceLd({ name: doc.title, description: doc.summary, path, serviceType: 'ERP services' }), faqLd(doc.faqs ?? []))} />
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      <PageHeader path={path} crumbs={await crumbsFor('services', doc.title, ctx)} locale={ctx.locale} eyebrow={L.service} title={doc.title} summary={doc.summary} meta={has(doc.audience) && <Tags items={texts(doc.audience, 'role')} />} art={visual} />
      <Sheets
        sections={[
          { id: 'problems', label: L.problemsAddressed, title: L.whatThisSolves, show: has(doc.problems), content: <Callouts items={doc.problems ?? []} /> },
          { id: 'solution', label: L.ourApproach, title: L.howWeWork, show: richHasText(doc.solution), content: <Rich data={doc.solution} lead /> },
          { id: 'deliverables', label: L.scopeDeliverables, title: L.whatYouReceive, show: has(doc.deliverables), content: <CheckList items={texts(doc.deliverables, 'deliverable')} /> },
          { id: 'process', label: L.process, title: L.howWorkRuns, show: has(doc.process), content: <Steps items={doc.process ?? []} /> },
          { id: 'platforms', label: L.supportedPlatforms, show: relatedCount(doc.platforms, ctx.preview) > 0, content: <RelatedIndex docs={doc.platforms} collection="platforms" {...ctx} /> },
          { id: 'industries', label: L.industries, title: L.whereItApplies, show: relatedCount(doc.industries, ctx.preview) > 0, content: <RelatedIndex docs={doc.industries} collection="industries" {...ctx} /> },
          { id: 'faq', label: L.questions, title: L.frequentlyAsked, show: has(doc.faqs), content: <Faqs items={doc.faqs ?? []} /> },
        ]}
      />
      <Tail layout={doc.layout} ctx={ctx} />
    </>
  )
}

/* -------------------------------------------------------- Odoo service */
export async function OdooServiceTemplate({ doc, ctx }: { doc: OdooService; ctx: Ctx }) {
  const L = labels(ctx.locale)
  const siblings = (await getCollectionList('odoo-services', ctx.locale)).filter((s) => s.slug !== doc.slug)
  const path = pathFor('odoo-services', doc.slug ?? '', ctx.locale)
  return (
    <>
      <JsonLd data={graph(serviceLd({ name: doc.title, description: doc.summary, path, serviceType: 'Odoo services' }), faqLd(doc.faqs ?? []))} />
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      <PageHeader path={path} crumbs={await crumbsFor('odoo-services', doc.title, ctx)} locale={ctx.locale} eyebrow={L.odoo} title={doc.title} summary={doc.summary} art={odooVisual(doc.slug)} />
      <Sheets
        sections={[
          { id: 'scope', label: L.scope, title: L.whatIsIncluded, show: richHasText(doc.scope), content: <Rich data={doc.scope} lead /> },
          { id: 'deliverables', label: L.deliverables, show: has(doc.deliverables), content: <CheckList items={texts(doc.deliverables, 'deliverable')} /> },
          { id: 'models', label: L.engagementModels, title: L.waysToWork, show: has(doc.engagementModels), content: <Callouts items={doc.engagementModels ?? []} /> },
          { id: 'process', label: L.process, show: has(doc.process), content: <Steps items={doc.process ?? []} /> },
          { id: 'faq', label: L.questions, title: L.frequentlyAsked, show: has(doc.faqs), content: <Faqs items={doc.faqs ?? []} /> },
          {
            id: 'more',
            label: L.otherOdoo,
            show: siblings.length > 0,
            content: <RelatedIndex docs={siblings.map((s) => s.extra)} collection="odoo-services" {...ctx} />,
          },
        ]}
      />
      <Tail layout={doc.layout} ctx={ctx} />
    </>
  )
}

/* ------------------------------------------------------------ Platform */
export async function PlatformTemplate({ doc, ctx }: { doc: Platform; ctx: Ctx }) {
  const L = labels(ctx.locale)
  const partner = doc.partnership?.status === 'verified' && doc.partnership.evidenceUrl
  const path = pathFor('platforms', doc.slug ?? '', ctx.locale)
  return (
    <>
      <JsonLd data={graph(serviceLd({ name: `${doc.title} consulting and implementation`, description: doc.summary, path, serviceType: 'ERP implementation' }), faqLd(doc.faqs ?? []))} />
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      <PageHeader
        path={path}
        crumbs={await crumbsFor('platforms', doc.title, ctx)}
        locale={ctx.locale}
        eyebrow={`${L.erpPlatform} · ${doc.vendor}`}
        title={doc.title}
        summary={doc.summary}
        art={platformVisual(doc.slug)}
        meta={
          <div className="flex flex-wrap items-center gap-4">
            {has(doc.companySize) && <Tags items={(doc.companySize ?? []).map((s) => L.sizes[s] ?? s)} />}
            {partner && (
              <a href={doc.partnership!.evidenceUrl!} target="_blank" rel="noopener noreferrer" className="label text-accent-ink underline underline-offset-4">
                {doc.partnership?.tier ? `${doc.partnership.tier} ${L.partnerSuffix}` : L.verifiedPartner} — {L.vendorListing}
              </a>
            )}
          </div>
        }
      />
      <Sheets
        sections={[
          { id: 'suitability', label: L.suitability, title: L.whoItSuits, show: richHasText(doc.suitability), content: <Rich data={doc.suitability} lead /> },
          { id: 'capabilities', label: L.capabilities, show: has(doc.capabilities), content: <Callouts items={doc.capabilities ?? []} /> },
          { id: 'modules', label: L.relevantModules, show: has(doc.modules), content: <Tags items={texts(doc.modules, 'module')} /> },
          { id: 'offering', label: L.ourRole, title: L.whatWeDo, show: richHasText(doc.offering), content: <Rich data={doc.offering} /> },
          { id: 'approach', label: L.implementationApproach, show: richHasText(doc.implementationApproach), content: <Rich data={doc.implementationApproach} /> },
          { id: 'integrations', label: L.integrations, title: L.whatItConnects, show: has(doc.integrations), content: <CheckList items={texts(doc.integrations, 'integration')} /> },
          { id: 'industries', label: L.industries, show: relatedCount(doc.industries, ctx.preview) > 0, content: <RelatedIndex docs={doc.industries} collection="industries" {...ctx} /> },
          { id: 'faq', label: L.questions, title: L.frequentlyAsked, show: has(doc.faqs), content: <Faqs items={doc.faqs ?? []} /> },
        ]}
      />
      <Tail layout={doc.layout} ctx={ctx} />
    </>
  )
}

/* ------------------------------------------------- Real Estate ERP module */
export async function ModuleTemplate({ doc, ctx }: { doc: RealEstateModule; ctx: Ctx }) {
  const L = labels(ctx.locale)
  const t = ui(ctx.locale)
  const stage: Stage = STAGES.includes(doc.lifecycleStage as Stage) ? (doc.lifecycleStage as Stage) : 'cross-cutting'
  const all = await getCollectionList('real-estate-modules', ctx.locale)
  const ordered = [...all].sort((a, b) => STAGES.indexOf(a.extra.lifecycleStage as Stage) - STAGES.indexOf(b.extra.lifecycleStage as Stage) || Number(a.extra.order ?? 0) - Number(b.extra.order ?? 0))
  const i = ordered.findIndex((m) => m.slug === doc.slug)
  const prev = i > 0 ? ordered[i - 1] : null
  const next = i >= 0 && i < ordered.length - 1 ? ordered[i + 1] : null
  const path = pathFor('real-estate-modules', doc.slug ?? '', ctx.locale)
  return (
    <>
      <JsonLd data={graph(softwareLd({ name: `${doc.title} — BidecERP Real Estate ERP`, description: doc.summary, path, partOf: pathFor('pages', 'real-estate-erp', ctx.locale) }), faqLd(doc.faqs ?? []))} />
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      <PageHeader
        path={path}
        crumbs={await crumbsFor('real-estate-modules', doc.title, ctx)}
        locale={ctx.locale}
        eyebrow={`${L.realEstateErp} · ${t.stages[stage]}`}
        title={doc.title}
        summary={doc.summary}
        meta={has(doc.userRoles) && <Tags items={texts(doc.userRoles, 'role')} />}
        art={moduleVisual(doc.slug, stage)}
      />
      <Sheets
        sections={[
          { id: 'purpose', label: L.purpose, title: L.whatModuleIsFor, show: richHasText(doc.purpose), content: <Rich data={doc.purpose} lead /> },
          { id: 'features', label: L.features, title: L.whatItDoes, show: has(doc.features), content: <Callouts items={doc.features ?? []} /> },
          { id: 'workflows', label: L.workflows, title: L.howWorkMoves, show: has(doc.workflows), content: <Steps items={(doc.workflows ?? []).map((w) => ({ title: w.title, steps: w.steps }))} /> },
          {
            id: 'io',
            label: L.inputsOutputs,
            show: has(doc.inputs) || has(doc.outputs),
            content: (
              <div className="[display:grid] gap-10 md:grid-cols-2">
                <div>
                  <p className="label text-ink-muted">{L.inputs}</p>
                  <div className="mt-4"><CheckList items={texts(doc.inputs, 'input')} /></div>
                </div>
                <div>
                  <p className="label text-ink-muted">{L.outputs}</p>
                  <div className="mt-4"><CheckList items={texts(doc.outputs, 'output')} /></div>
                </div>
              </div>
            ),
          },
          { id: 'depends', label: L.connectedModules, title: L.worksWith, show: relatedCount(doc.dependsOn, ctx.preview) + relatedCount(doc.relatedModules, ctx.preview) > 0, content: <RelatedIndex docs={[...(doc.dependsOn ?? []), ...(doc.relatedModules ?? [])]} collection="real-estate-modules" {...ctx} /> },
          { id: 'faq', label: L.questions, title: L.frequentlyAsked, show: has(doc.faqs), content: <Faqs items={doc.faqs ?? []} /> },
        ]}
      />
      {(prev || next) && (
        <Section tone="alt" compact>
          <nav aria-label={t.modules} className="[display:grid] gap-px bg-rule-strong md:grid-cols-2">
            {[prev, next].map((m, k) =>
              m ? (
                <Link key={m.slug} href={m.href} className={`group bg-canvas-alt p-8 ${k === 1 ? 'md:text-end' : ''}`}>
                  <p className="label text-ink-muted">{k === 0 ? `← ${L.previousModule}` : `${L.nextModule} →`}</p>
                  <p className="mt-3 font-display text-h3 font-semibold group-hover:text-accent-ink">{m.title}</p>
                </Link>
              ) : (
                <span key={k} className="bg-canvas-alt" />
              ),
            )}
          </nav>
        </Section>
      )}
      <Tail layout={doc.layout} ctx={ctx} />
    </>
  )
}

/* ------------------------------------------------------------ Industry */
export async function IndustryTemplate({ doc, ctx }: { doc: Industry; ctx: Ctx }) {
  const L = labels(ctx.locale)
  const path = pathFor('industries', doc.slug ?? '', ctx.locale)
  return (
    <>
      <JsonLd data={graph({ '@type': 'WebPage', '@id': `${abs(path)}#page`, name: doc.title, description: doc.summary, url: abs(path), about: { '@type': 'Thing', name: doc.title } })} />
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      <PageHeader path={path} crumbs={await crumbsFor('industries', doc.title, ctx)} locale={ctx.locale} eyebrow={L.industry} title={doc.title} summary={doc.summary} art={industryVisual(doc.slug)} />
      <Sheets
        sections={[
          { id: 'challenges', label: L.challenges, title: L.whatMakesItHard, show: has(doc.challenges), content: <Callouts items={doc.challenges ?? []} /> },
          { id: 'workflows', label: L.relevantWorkflows, title: L.whereErpWorks, show: has(doc.workflows), content: <Steps items={doc.workflows ?? []} /> },
          { id: 'requirements', label: L.requirements, title: L.whatSystemHandles, show: has(doc.erpRequirements), content: <CheckList items={texts(doc.erpRequirements, 'requirement')} /> },
          { id: 'benefits', label: L.benefits, title: L.whatChanges, show: has(doc.benefits), content: <CheckList items={texts(doc.benefits, 'benefit')} /> },
          { id: 'platforms', label: L.suitablePlatforms, show: relatedCount(doc.platforms, ctx.preview) > 0, content: <RelatedIndex docs={doc.platforms} collection="platforms" {...ctx} /> },
          { id: 'services', label: L.relatedServices, show: relatedCount(doc.services, ctx.preview) > 0, content: <RelatedIndex docs={doc.services} collection="services" {...ctx} /> },
          { id: 'cases', label: L.caseStudies, show: relatedCount(doc.caseStudies, ctx.preview) > 0, content: <RelatedIndex docs={doc.caseStudies} collection="case-studies" {...ctx} /> },
        ]}
      />
      <Tail layout={doc.layout} ctx={ctx} />
    </>
  )
}

/* ---------------------------------------------------------- Case study */
export async function CaseStudyTemplate({ doc, ctx }: { doc: CaseStudy; ctx: Ctx }) {
  const L = labels(ctx.locale)
  const t = ui(ctx.locale)
  const industry = typeof doc.industry === 'object' && doc.industry ? doc.industry.title : null
  const platforms = (doc.platforms ?? []).flatMap((p) => (typeof p === 'object' && p ? [p.title] : []))
  const quote = doc.testimonial?.consentConfirmed && doc.testimonial.quote && doc.testimonial.name ? doc.testimonial : null
  const cover = mediaOf(doc.coverImage)
  const path = pathFor('case-studies', doc.slug ?? '', ctx.locale)
  return (
    <>
      <JsonLd data={graph(caseStudyLd({ headline: doc.title, description: doc.summary, path, about: [...(industry ? [industry] : []), ...platforms] }))} />
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      <PageHeader
        path={path}
        crumbs={await crumbsFor('case-studies', doc.title, ctx)}
        locale={ctx.locale}
        eyebrow={doc.client?.displayName ?? undefined}
        title={doc.title}
        summary={doc.summary}
        meta={<Tags items={[...(industry ? [industry] : []), ...platforms, ...(doc.client?.location ? [doc.client.location] : [])]} />}
        art={caseVisual(doc.slug)}
      />
      {cover && (
        <div className="container-page">
          <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="100vw" className="h-auto w-full" />
        </div>
      )}
      {has(doc.metrics) && (
        <Section tone="dark" compact>
          <div className="[display:grid] gap-12 md:grid-cols-3">
            {(doc.metrics ?? []).map((m) => (
              <Statistic key={m.id ?? m.value} tone="dark" value={m.value} label={m.label} source={m.source ? al(m.source) : m.source} sourceLabel={t.source} />
            ))}
          </div>
        </Section>
      )}
      <Sheets
        sections={[
          { id: 'challenge', label: L.businessChallenge, title: L.startingPoint, show: richHasText(doc.challenge), content: <Rich data={doc.challenge} lead /> },
          { id: 'problems', label: L.operationalProblems, show: has(doc.existingProblems), content: <CheckList items={texts(doc.existingProblems, 'problem')} /> },
          { id: 'architecture', label: L.architecture, title: L.proposedSystem, show: richHasText(doc.architecture), content: <Rich data={doc.architecture} /> },
          { id: 'approach', label: L.implementation, title: L.howDelivered, show: richHasText(doc.approach), content: <Rich data={doc.approach} /> },
          { id: 'tech', label: L.technology, show: platforms.length > 0 || has(doc.otherTechnology) || has(doc.integrations), content: <Tags items={[...platforms, ...texts(doc.otherTechnology, 'technology'), ...texts(doc.integrations, 'integration')]} /> },
          { id: 'outcome', label: L.outcome, title: L.whatChanged, show: richHasText(doc.outcome), content: <Rich data={doc.outcome} lead /> },
        ]}
      />
      {quote && (
        <Section tone="alt">
          <PullQuote quote={quote.quote!} name={quote.name!} role={quote.role ?? undefined} />
        </Section>
      )}
      {/* the close lives in footer.closing */}
    </>
  )
}

/* ------------------------------------------------------------- Article */
export async function ArticleTemplate({ doc, ctx }: { doc: Article; ctx: Ctx }) {
  const L = labels(ctx.locale)
  const authors = (doc.authors ?? []).flatMap((a) => (typeof a === 'object' && a ? [a.title] : []))
  const categories = (doc.categories ?? []).flatMap((c) => (typeof c === 'object' && c ? [c] : []))
  const date = doc.publishedAt ? new Date(doc.publishedAt).toLocaleDateString(ctx.locale === 'ar' ? 'ar' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : null
  const cover = mediaOf(doc.coverImage)
  const path = pathFor('articles', doc.slug ?? '', ctx.locale)
  return (
    <>
      <JsonLd data={graph(articleLd({ headline: doc.title, description: doc.excerpt, path, datePublished: doc.publishedAt, dateModified: doc.updatedAt, authors, image: cover ? abs(cover.src) : undefined }))} />
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      <PageHeader
        path={path}
        crumbs={await crumbsFor('articles', doc.title, ctx)}
        locale={ctx.locale}
        eyebrow={categories.map((c) => c.title).join(' · ') || undefined}
        title={doc.title}
        summary={doc.excerpt}
        meta={
          <p className="label text-ink-muted">
            {[date && <time key="d" dateTime={doc.publishedAt ?? undefined}>{date}</time>, authors.length ? authors.map((a) => al(a)).join(ctx.locale === 'ar' ? '، ' : ', ') : null, doc.readingMinutes ? `${doc.readingMinutes} ${L.minRead}` : null]
              .filter(Boolean)
              .reduce<React.ReactNode[]>((acc, x, i) => (i ? [...acc, ' · ', x] : [x]), [])}
          </p>
        }
      />
      <Section compact>
        <article className="grid-page">
          <div className="col-span-full lg:col-start-3 lg:col-span-8">
            {cover && <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(min-width: 1024px) 66vw, 100vw" className="mb-12 h-auto w-full" priority />}
            <RichText data={doc.body} className="text-[1.125rem] [&_p]:leading-[1.75]" />
          </div>
        </article>
      </Section>
      {categories.length > 0 && (
        <Section tone="alt" compact>
          <ul className="flex flex-wrap gap-3">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`${localePrefix(ctx.locale)}/blog/category/${c.slug}/`} className="label inline-flex items-center gap-2 border border-rule-strong px-3 py-2 hover:border-ink">
                  {c.title} <ArrowIcon className="size-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
      {/* the close lives in footer.closing */}
    </>
  )
}
