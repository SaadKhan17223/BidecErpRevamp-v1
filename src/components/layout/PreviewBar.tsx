import type { UIStrings } from '@/i18n/ui'

/** Visible only in draft mode, so editors never confuse drafts with the live site. */
export function PreviewBar({ t }: { t: Pick<UIStrings, 'previewNotice' | 'exitPreview'> }) {
  return (
    <div role="status" className="bg-champagne text-ink">
      <div className="container-page flex min-h-10 items-center justify-between gap-4 py-2 text-small">
        <p className="font-display font-semibold">{t.previewNotice}</p>
        {/* A plain anchor on purpose: the exit route is a server route handler, not a page. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/next/exit-preview" className="inline-flex min-h-6 items-center underline underline-offset-4">
          {t.exitPreview}
        </a>
      </div>
    </div>
  )
}
