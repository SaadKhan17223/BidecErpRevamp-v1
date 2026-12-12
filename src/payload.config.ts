import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { ar } from '@payloadcms/translations/languages/ar'
import { en } from '@payloadcms/translations/languages/en'
import path from 'path'
import { buildConfig, type PayloadRequest, type Plugin } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { can } from './access'
import { CONTENT_COLLECTIONS } from './collections/content'
import { SYSTEM_COLLECTIONS } from './collections/system'
import { env } from './env'
import { GLOBALS } from './globals'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const plugins: Plugin[] = []
if (env.S3_BUCKET) {
  plugins.push(
    s3Storage({
      collections: { media: { prefix: 'media' }, 'private-documents': { prefix: 'private', signedDownloads: { shouldUseSignedURL: () => true } } },
      bucket: env.S3_BUCKET,
      config: {
        region: env.S3_REGION,
        endpoint: env.S3_ENDPOINT || undefined,
        forcePathStyle: Boolean(env.S3_ENDPOINT),
        credentials: { accessKeyId: env.S3_ACCESS_KEY_ID!, secretAccessKey: env.S3_SECRET_ACCESS_KEY! },
      },
    }),
  )
}

export default buildConfig({
  serverURL: env.NEXT_PUBLIC_SERVER_URL,
  secret: env.PAYLOAD_SECRET,
  admin: {
    user: 'users',
    meta: { titleSuffix: ' — BidecERP CMS' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [...CONTENT_COLLECTIONS, ...SYSTEM_COLLECTIONS],
  globals: GLOBALS,
  editor: lexicalEditor(),
  localization: {
    locales: [
      { code: 'en', label: 'English' },
      { code: 'ar', label: 'العربية', rtl: true },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  i18n: { supportedLanguages: { en, ar } },
  db: postgresAdapter({
    pool: { connectionString: env.DATABASE_URL },
    // Local development syncs the schema automatically; every other
    // environment applies the committed migrations in src/migrations.
    push: env.DB_PUSH === 'true' || (env.NODE_ENV === 'development' && env.DB_PUSH !== 'false'),
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  email: env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: env.EMAIL_FROM,
        defaultFromName: 'BidecERP Website',
        transportOptions: { host: env.SMTP_HOST, port: env.SMTP_PORT, secure: env.SMTP_PORT === 465, auth: { user: env.SMTP_USER, pass: env.SMTP_PASS } },
      })
    : undefined,
  cors: [env.NEXT_PUBLIC_SERVER_URL],
  csrf: [env.NEXT_PUBLIC_SERVER_URL],
  graphQL: { disable: true },
  sharp,
  plugins,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  jobs: {
    access: {
      // Scheduling a publish is itself a publishing permission.
      queue: ({ req }) => can(req.user, 'publish'),
      run: ({ req }: { req: PayloadRequest }) => {
        if (can(req.user, 'manageSettings')) return true
        return Boolean(env.CRON_SECRET) && req.headers.get('authorization') === `Bearer ${env.CRON_SECRET}`
      },
    },
    // On a long-running server (VPS) jobs run in-process every minute.
    // On serverless hosting a cron calls /api/payload-jobs/run instead.
    autoRun: env.JOBS_AUTORUN ? [{ cron: '* * * * *', queue: 'default', limit: 20 }] : undefined,
    tasks: [],
  },
})
