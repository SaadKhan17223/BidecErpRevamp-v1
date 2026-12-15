import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_email_settings_smtp_security" AS ENUM('auto', 'ssl', 'starttls');
  CREATE TABLE "email_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT false,
  	"smtp_host" varchar,
  	"smtp_port" numeric DEFAULT 587,
  	"smtp_security" "enum_email_settings_smtp_security" DEFAULT 'auto',
  	"smtp_user" varchar,
  	"smtp_password" varchar,
  	"smtp_password_set" boolean,
  	"smtp_password_new" varchar,
  	"smtp_password_clear" boolean,
  	"from_name" varchar DEFAULT 'BidecERP Website',
  	"from_address" varchar,
  	"auto_reply" boolean DEFAULT true,
  	"turnstile_site_key" varchar,
  	"turnstile_secret_key" varchar,
  	"turnstile_secret_key_set" boolean,
  	"turnstile_secret_key_new" varchar,
  	"turnstile_secret_key_clear" boolean,
  	"test_to" varchar,
  	"send_test" boolean DEFAULT false,
  	"last_test" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "email_settings_locales" (
  	"auto_reply_subject" varchar DEFAULT 'We received your enquiry',
  	"auto_reply_body" varchar DEFAULT 'Thank you for contacting BidecERP. Our team will reply by email within one working day.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "email_settings_locales" ADD CONSTRAINT "email_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."email_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "email_settings_locales_locale_parent_id_unique" ON "email_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "email_settings_locales_parent_id_idx" ON "email_settings_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "email_settings" CASCADE;
  DROP TABLE "email_settings_locales" CASCADE;
  DROP TYPE "public"."enum_email_settings_smtp_security";`)
}
