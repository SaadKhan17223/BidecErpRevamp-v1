import Link from '@/components/ui/Link'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { EnquiryForm, type EnquiryFormText } from '@/components/forms/EnquiryForm'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { IndexList } from '@/components/ui/IndexList'
import { Section } from '@/components/ui/Section'
import type { Locale } from '@/i18n/config'
import { localePrefix } from '@/i18n/config'
import { labels } from '@/i18n/labels'
import { ui } from '@/i18n/ui'
import { tl } from '@/i18n/builtin'
import { mailSettings } from '@/lib/mail'
import { getArticles, getDoc, getGlobal, getPayloadClient } from '@/lib/cms'
import { pathFor } from '@/lib/paths'
import { JsonLd } from '@/components/seo/JsonLd'
import { abs, graph, softwareLd } from '@/lib/seo'
import type { Article, Page } from '@/payload-types'

import { pageVisual } from '@/components/visuals'

import { MissingNotes, PageHeader } from './parts'
import { Team } from './Team'

type Ctx = { locale: Locale; preview: boolean }

const homeCrumb = (locale: Locale) => ({ label: ui(locale).home, href: localePrefix(locale) || '/' })

/**
 * Any page from the Pages collection. If its layout starts with a hero block
 * the hero is the header; otherwise a standard page header is rendered.
 */
export async function PageTemplate({ doc, ctx }: { doc: Page; ctx: Ctx }) {
  if (doc.template === 'contact') return <ContactTemplate doc={doc} ctx={ctx} />
  if (doc.template === 'confirmation') return <ConfirmationTemplate doc={doc} ctx={ctx} />
  if (doc.slug === 'blog') return <BlogTemplate doc={doc} ctx={ctx} />
  const startsWithHero = doc.layout?.[0]?.blockType === 'hero'
  const path = pathFor('pages', doc.slug ?? '', ctx.locale)
  return (
    <>
      {doc.slug === 'real-estate-erp' && <JsonLd data={graph(softwareLd({ name: 'BidecERP Real Estate ERP', description: doc.summary, path }))} />}
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      {!startsWithHero && <PageHeader path={path} crumbs={[homeCrumb(ctx.locale), { label: doc.title }]} locale={ctx.locale} title={doc.title} summary={doc.summary} art={doc.template === 'legal' ? undefined : pageVisual(doc.slug)} />}
      {doc.template === 'legal' ? (
        <Section compact>
          <div className="grid-page">
            <div className="col-span-full lg:col-start-3 lg:col-span-8">
              <RenderBlocks blocks={doc.layout} locale={ctx.locale} preview={ctx.preview} />
            </div>
          </div>
        </Section>
      ) : doc.slug === 'about-us' ? (
        <>
          <RenderBlocks blocks={(doc.layout ?? []).slice(0, 1)} locale={ctx.locale} preview={ctx.preview} />
          <Team locale={ctx.locale} />
          <RenderBlocks blocks={(doc.layout ?? []).slice(1)} locale={ctx.locale} preview={ctx.preview} />
        </>
      ) : (
        <RenderBlocks blocks={doc.layout} locale={ctx.locale} preview={ctx.preview} />
      )}
    </>
  )
}

const FORM_TEXT: Record<Locale, EnquiryFormText> = {
  en: {
    labels: { fullName: 'Full name', email: 'Business email', phone: 'Phone', company: 'Company', country: 'Country', industry: 'Industry', currentErp: 'Current ERP or software', users: 'Estimated users', timeline: 'Timeline', solutionInterest: 'Solution of interest', objectives: 'What would you like to achieve?' },
    interests: { 'erp-consulting': 'ERP consulting', 'erp-implementation': 'ERP implementation', odoo: 'Odoo', 'real-estate-erp': 'Real Estate ERP', integration: 'Integration', migration: 'Data migration', support: 'Support and optimisation', other: 'Something else' },
    consent: null,
    submit: 'Book a consultation',
    sending: 'Sending…',
    required: 'Required',
    optional: 'Optional',
    select: 'Select one',
    errorSummary: 'Please check the highlighted fields.',
    genericError: 'We could not send your enquiry. Please try again or email us.',
  },
  ar: {
    labels: { fullName: 'الاسم الكامل', email: 'البريد الإلكتروني للعمل', phone: 'الهاتف', company: 'الشركة', country: 'الدولة', industry: 'القطاع', currentErp: 'نظام ERP أو البرنامج الحالي', users: 'عدد المستخدمين التقريبي', timeline: 'الإطار الزمني', solutionInterest: 'الحل المطلوب', objectives: 'ما الذي تريد تحقيقه؟' },
    interests: { 'erp-consulting': 'استشارات ERP', 'erp-implementation': 'تطبيق ERP', odoo: 'Odoo', 'real-estate-erp': 'نظام ERP العقاري', integration: 'التكامل', migration: 'ترحيل البيانات', support: 'الدعم والتحسين', other: 'أخرى' },
    consent: null,
    submit: 'احجز استشارة',
    sending: 'جارٍ الإرسال…',
    required: 'مطلوب',
    optional: 'اختياري',
    select: 'اختر',
    errorSummary: 'يرجى مراجعة الحقول المحددة.',
    genericError: 'تعذر إرسال طلبك. يرجى المحاولة مرة أخرى أو مراسلتنا بالبريد الإلكتروني.',
  },
}

/** Contact: the enquiry form beside the confirmed contact details. */
export async function ContactTemplate({ doc, ctx }: { doc: Page; ctx: Ctx }) {
  const t = ui(ctx.locale)
  const settings = await getGlobal('site-settings', ctx.locale)
  const c = settings.contact
  const privacy = pathFor('pages', 'privacy-policy', ctx.locale)
  // Link the policy only once it is published, so the form never points at a missing page.
  const hasPolicy = Boolean(await getDoc('pages', 'privacy-policy', ctx.locale))
  const policyAr = hasPolicy ? <Link className="underline" href={privacy}>سياسة الخصوصية</Link> : 'سياسة الخصوصية'
  const policyEn = hasPolicy ? <Link className="underline underline-offset-2" href={privacy}>privacy policy</Link> : 'privacy policy'
  const text = {
    ...FORM_TEXT[ctx.locale],
    consent: ctx.locale === 'ar' ? <>أوافق على معالجة بياناتي للرد على طلبي وفق {policyAr}.</> : <>I agree that BidecERP may use these details to respond to my enquiry, as described in the {policyEn}.</>,
  }
  return (
    <>
      <JsonLd data={graph({ '@type': 'ContactPage', '@id': `${abs(pathFor('pages', 'contact-us', ctx.locale))}#page`, name: doc.title, url: abs(pathFor('pages', 'contact-us', ctx.locale)), about: { '@id': abs('/#organization') } })} />
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      <PageHeader path={pathFor('pages', 'contact-us', ctx.locale)} crumbs={[homeCrumb(ctx.locale), { label: doc.title }]} locale={ctx.locale} art={pageVisual('contact-us')} eyebrow={t.contact} title={doc.title} summary={doc.summary} />
      <Section tone="alt" labelledBy="form-title">
        <div className="grid-page gap-y-12">
          <div className="enq-wrap col-span-full lg:col-span-7" data-page="contact">
            <h2 id="form-title" className="sr-only">{FORM_TEXT[ctx.locale].submit}</h2>
            <EnquiryForm text={text} thankYouHref={pathFor('pages', 'thank-you', ctx.locale)} locale={ctx.locale} turnstileSiteKey={(await mailSettings(await getPayloadClient())).turnstileSiteKey} />
          </div>
          <aside className="enq-aside col-span-full lg:col-start-9 lg:col-span-4">
            <address className="not-italic">
              <dl className="space-y-8 border-t border-ink pt-8">
                {c?.email && (
                  <div>
                    <dt className="label text-ink-muted">{t.email}</dt>
                    <dd className="mt-2"><a className="font-display text-h4 font-semibold hover:text-accent-ink" href={`mailto:${c.email}`}>{c.email}</a></dd>
                  </div>
                )}
                {c?.phone && (
                  <div>
                    <dt className="label text-ink-muted">{t.phone}</dt>
                    <dd className="mt-2"><a dir="ltr" className="font-display text-h4 font-semibold hover:text-accent-ink" href={`tel:${c.phone.replace(/[^+\d]/g, '')}`}>{c.phone}</a></dd>
                  </div>
                )}
                {c?.address && (
                  <div>
                    <dt className="label text-ink-muted">{t.address}</dt>
                    <dd className="mt-2 text-ink-muted">{c.address}</dd>
                  </div>
                )}
              </dl>
            </address>
          </aside>
        </div>
      </Section>
      <RenderBlocks blocks={doc.layout} locale={ctx.locale} preview={ctx.preview} />
    </>
  )
}

/** Thank-you page after an enquiry. Not indexed. */
export async function ConfirmationTemplate({ doc, ctx }: { doc: Page; ctx: Ctx }) {
  return (
    <>
      <Section guides labelledBy="page-title">
        <Eyebrow index="✓">{ui(ctx.locale).contact}</Eyebrow>
        <h1 id="page-title" className="mt-6 max-w-3xl text-h1">{doc.title}</h1>
        {doc.summary && <p className="mt-6 max-w-xl text-lead text-ink-muted">{doc.summary}</p>}
        <div className="mt-10">
          <Button href={localePrefix(ctx.locale) || '/'} variant="secondary">{ui(ctx.locale).home}</Button>
        </div>
      </Section>
      <RenderBlocks blocks={doc.layout} locale={ctx.locale} preview={ctx.preview} />
    </>
  )
}

/** Blog index, and category / tag archives. */
export async function BlogTemplate({ doc, ctx, archive }: { doc: Page; ctx: Ctx; archive?: { field: 'categories' | 'tags'; id: number; title: string } }) {
  const L = labels(ctx.locale)
  const articles = (await getArticles(ctx.locale, archive ? { field: archive.field, id: archive.id } : undefined)) as Article[]
  const payload = await getPayloadClient()
  const categories = (await payload.find({ collection: 'categories', locale: ctx.locale, limit: 50, depth: 0 })).docs
  const blogHref = pathFor('pages', 'blog', ctx.locale)
  const crumbs = archive ? [homeCrumb(ctx.locale), { label: doc.title, href: blogHref }, { label: archive.title }] : [homeCrumb(ctx.locale), { label: doc.title }]
  return (
    <>
      <MissingNotes notes={doc.contentPlaceholders} {...ctx} />
      <PageHeader path={archive ? undefined : blogHref} crumbs={crumbs} locale={ctx.locale} title={archive ? archive.title : doc.title} summary={archive ? undefined : doc.summary} />
      {categories.length > 0 && (
        <div className="container-page">
          <nav aria-label={L.categories} className="flex flex-wrap gap-2 border-b border-rule-strong pb-6">
            <Link href={blogHref} aria-current={!archive ? 'page' : undefined} className="label border border-rule-strong px-3 py-2 aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-paper">{L.all}</Link>
            {categories.map((c) => (
              <Link key={c.id} href={`${blogHref}category/${c.slug}/`} aria-current={archive?.id === c.id ? 'page' : undefined} className="label border border-rule-strong px-3 py-2 aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-paper">
                {c.title}
              </Link>
            ))}
          </nav>
        </div>
      )}
      <Section compact>
        <h2 className="sr-only">{tl(ctx.locale, 'Articles')}</h2>
        {articles.length ? (
          <IndexList
            items={articles.map((a) => ({
              id: String(a.id),
              title: a.title,
              description: (
                <>
                  {a.publishedAt && <span className="label block text-ink-muted">{new Date(a.publishedAt).toLocaleDateString(ctx.locale === 'ar' ? 'ar' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>}
                  <span className="mt-2 block">{a.excerpt}</span>
                </>
              ),
              href: pathFor('articles', a.slug ?? '', ctx.locale),
            }))}
          />
        ) : (
          <p className="max-w-xl text-lead text-ink-muted">{L.noArticles}</p>
        )}
      </Section>
      {!archive && <RenderBlocks blocks={doc.layout} locale={ctx.locale} preview={ctx.preview} />}
    </>
  )
}
