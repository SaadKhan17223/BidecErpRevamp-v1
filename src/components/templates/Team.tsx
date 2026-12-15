import Image from 'next/image'

import { mediaOf } from '@/components/blocks/media'
import { tl } from '@/i18n/builtin'
import type { Locale } from '@/i18n/config'
import { getPayloadClient, isPreview } from '@/lib/cms'
import type { TeamMember } from '@/payload-types'

/** The leadership team (Team collection), as portrait cards on the About page. */
export async function Team({ locale }: { locale: Locale }) {
  const preview = await isPreview()
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'team-members', locale, fallbackLocale: 'en', depth: 1, sort: 'order', limit: 12, draft: preview, overrideAccess: preview })
  // a card shows only once its portrait is uploaded in the CMS: no empty photo frames
  const people = (docs as TeamMember[]).filter((p) => mediaOf(p.photo))
  if (!people.length) return null
  const ar = locale === 'ar'
  return (
    <section className="team" aria-labelledby="team-h">
      <div className="container-page">
        <p className="team__eyebrow" data-rise="">{ar ? 'القيادة' : 'Leadership'}</p>
        <h2 id="team-h" className="team__h" data-rise="">
          {ar ? 'الفريق الذي يقود BidecERP.' : 'The people behind BidecERP.'}
        </h2>
        <ul className="team__grid">
          {people.map((p, i) => {
            const photo = mediaOf(p.photo)
            return (
              <li key={p.id} className="team__card" data-rise="" style={{ '--rise-i': i } as React.CSSProperties}>
                <div className="team__photo">
                  <span className="team__ground" aria-hidden="true" />
                  {photo && <Image src={photo.src} alt={photo.alt || tl(locale, p.title)} width={photo.width} height={photo.height} sizes="(min-width: 1024px) 34vw, 90vw" className="team__img" unoptimized />}
                </div>
                <div className="team__text">
                  <h3 className="team__name">{tl(locale, p.title)}</h3>
                  <p className="team__role">{p.jobTitle}</p>
                  {p.bio && <p className="team__bio">{p.bio}</p>}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
