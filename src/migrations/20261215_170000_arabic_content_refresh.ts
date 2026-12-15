import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { up as fillArabic } from './20261215_040000_arabic_content'

/**
 * Runs the Arabic fill again with its later additions: the mock-ups' figures,
 * chips and sources, the JSON specs of the drawings, and the design's own
 * dictionary. English is not touched; Arabic is copied afresh from English.
 */
export async function up(args: MigrateUpArgs): Promise<void> {
  await fillArabic(args)
  // the visitor's confirmation email in Arabic
  await args.payload.updateGlobal({
    slug: 'email-settings',
    locale: 'ar',
    data: { autoReplySubject: 'استلمنا طلبك', autoReplyBody: 'شكرًا لتواصلك مع BidecERP يا {name}. سيرد عليك فريقنا عبر البريد الإلكتروني خلال يوم عمل واحد.' },
    overrideAccess: true,
    req: args.req,
    context: { skipAudit: true },
  })
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
