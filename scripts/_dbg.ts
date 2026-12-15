import config from '@payload-config'
import { getPayload } from 'payload'
const payload = await getPayload({ config })
const d = await payload.create({ collection: 'pages', data: { title: 'QA new page', slug: 'qa-new-page', _status: 'published', layout: [] } as never, overrideAccess: true, context: { disableRevalidate: true } })
console.log('created', d.id)
process.exit(0)
