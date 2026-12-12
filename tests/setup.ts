// Tests run against a dedicated database (never the development one).
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL ?? 'postgresql://bidec:bidec@localhost:5432/bidecerp_test'
process.env.PAYLOAD_SECRET ??= 'test-secret-that-is-at-least-32-characters-long'
process.env.IP_HASH_SALT ??= 'test-salt-1234567890'
process.env.NEXT_PUBLIC_SERVER_URL ??= 'http://localhost:3000'
process.env.DB_PUSH = 'false'
delete process.env.TURNSTILE_SECRET_KEY
delete process.env.S3_BUCKET
delete process.env.SMTP_HOST
