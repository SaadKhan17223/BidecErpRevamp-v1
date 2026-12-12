import { getGlobal, getPage } from '@/lib/cms'
import { getPublishedEntries, type Entry } from '@/lib/discovery'
import type { RoutableCollection } from '@/lib/paths'
import { abs } from '@/lib/seo'

export const revalidate = 3600

const SECTIONS: Array<[RoutableCollection, string]> = [
  ['services', 'Services'],
  ['real-estate-modules', 'Real Estate ERP modules'],
  ['odoo-services', 'Odoo services'],
  ['platforms', 'ERP platforms'],
  ['industries', 'Industries'],
  ['case-studies', 'Case studies'],
  ['articles', 'Insights'],
  ['pages', 'Company'],
]

/**
 * /llms.txt: a plain Markdown index of the site for AI assistants and agents,
 * following the llms.txt proposal (llmstxt.org). Built only from published
 * pages; the same facts as the HTML, in a form that is cheap to read.
 */
export async function GET() {
  const [entries, settings, home] = await Promise.all([getPublishedEntries(), getGlobal('site-settings', 'en'), getPage('home', 'en')])
  const line = (e: Entry) => `- [${e.title}](${abs(e.path)})${e.summary ? `: ${e.summary.replace(/\s+/g, ' ')}` : ''}`
  const body = [
    `# ${settings.siteName}`,
    '',
    `> ${(home?.summary || settings.defaultSeo?.description || 'ERP consulting, implementation and support, and a Real Estate ERP for property developers.').replace(/\s+/g, ' ')}`,
    '',
    ...SECTIONS.flatMap(([collection, heading]) => {
      const items = entries.filter((e) => e.collection === collection && e.path !== '/')
      return items.length ? [`## ${heading}`, '', ...items.map(line), ''] : []
    }),
    settings.contact?.confirmed && settings.contact.email ? `Contact: ${settings.contact.email}` : '',
  ]
    .join('\n')
    .trim()
  return new Response(`${body}\n`, { headers: { 'content-type': 'text/markdown; charset=utf-8' } })
}
