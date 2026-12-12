import { z } from 'zod'

/**
 * Environment is validated once at start-up so a misconfigured deployment fails
 * loudly instead of serving a broken site. Documented in .env.example and
 * docs/environment.md.
 */
const bool = z
  .string()
  .optional()
  .transform((v) => v === 'true' || v === '1')

// On Vercel, fall back to the project's production domain when the public URL
// is not set explicitly, and accept the database URL under Vercel/Neon's names.
if (!process.env.NEXT_PUBLIC_SERVER_URL && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.NEXT_PUBLIC_SERVER_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
}
if (!process.env.DATABASE_URL && process.env.POSTGRES_URL) process.env.DATABASE_URL = process.env.POSTGRES_URL
// node-postgres already treats sslmode=require as verify-full and warns about it; say so explicitly.
if (process.env.DATABASE_URL?.includes('sslmode=require')) {
  process.env.DATABASE_URL = process.env.DATABASE_URL.replace('sslmode=require', 'sslmode=verify-full')
}

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_SERVER_URL: z.url().default('http://localhost:3000'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  PAYLOAD_SECRET: z.string().min(32, 'PAYLOAD_SECRET must be at least 32 characters'),
  DB_PUSH: z.string().optional(),
  CRON_SECRET: z.string().min(24).optional(),
  JOBS_AUTORUN: bool,
  IP_HASH_SALT: z.string().min(16).optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional(),
  S3_BUCKET: z.string().optional(),
  S3_REGION: z.string().default('auto'),
  S3_ENDPOINT: z.string().optional(),
  S3_ACCESS_KEY_ID: z.string().optional(),
  S3_SECRET_ACCESS_KEY: z.string().optional(),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().default(587),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  EMAIL_FROM: z.string().default('website@bidecerp.com'),
  BLOB_READ_WRITE_TOKEN: z.string().optional(),
  VERCEL_URL: z.string().optional(),
  VERCEL_BRANCH_URL: z.string().optional(),
  /** Search engines may index the site only when this is true (set at launch on the real domain). */
  SITE_INDEXABLE: bool,
})

const parsed = schema.safeParse(process.env)

if (!parsed.success) {
  const issues = parsed.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n')
  throw new Error(`Invalid environment configuration:\n${issues}`)
}

if (parsed.data.S3_BUCKET && (!parsed.data.S3_ACCESS_KEY_ID || !parsed.data.S3_SECRET_ACCESS_KEY)) {
  throw new Error('S3_BUCKET is set but S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY are missing')
}

if (parsed.data.NODE_ENV === 'production' && !parsed.data.IP_HASH_SALT) {
  throw new Error('IP_HASH_SALT is required in production')
}

export const env = parsed.data

/** Origins allowed to call the CMS and the enquiry endpoint: the public URL plus this deployment's own Vercel URLs. */
export const allowedOrigins = [
  ...new Set([
    new URL(env.NEXT_PUBLIC_SERVER_URL).origin,
    ...(env.VERCEL_URL ? [`https://${env.VERCEL_URL}`] : []),
    ...(env.VERCEL_BRANCH_URL ? [`https://${env.VERCEL_BRANCH_URL}`] : []),
  ]),
]
