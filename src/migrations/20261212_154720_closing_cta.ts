import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_closing_cta_link_type" AS ENUM('internal', 'external');
  CREATE TABLE "site_settings_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  ALTER TABLE "site_settings" ADD COLUMN "closing_cta_link_type" "enum_site_settings_closing_cta_link_type" DEFAULT 'internal';
  ALTER TABLE "site_settings" ADD COLUMN "closing_cta_link_new_tab" boolean;
  ALTER TABLE "site_settings" ADD COLUMN "closing_cta_link_url" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "closing_cta_eyebrow" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "closing_cta_heading" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "closing_cta_body" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "closing_cta_link_label" varchar;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_rels_order_idx" ON "site_settings_rels" USING btree ("order");
  CREATE INDEX "site_settings_rels_parent_idx" ON "site_settings_rels" USING btree ("parent_id");
  CREATE INDEX "site_settings_rels_path_idx" ON "site_settings_rels" USING btree ("path");
  CREATE INDEX "site_settings_rels_pages_id_idx" ON "site_settings_rels" USING btree ("pages_id");
  CREATE INDEX "site_settings_rels_services_id_idx" ON "site_settings_rels" USING btree ("services_id");
  CREATE INDEX "site_settings_rels_platforms_id_idx" ON "site_settings_rels" USING btree ("platforms_id");
  CREATE INDEX "site_settings_rels_odoo_services_id_idx" ON "site_settings_rels" USING btree ("odoo_services_id");
  CREATE INDEX "site_settings_rels_real_estate_modules_id_idx" ON "site_settings_rels" USING btree ("real_estate_modules_id");
  CREATE INDEX "site_settings_rels_industries_id_idx" ON "site_settings_rels" USING btree ("industries_id");
  CREATE INDEX "site_settings_rels_case_studies_id_idx" ON "site_settings_rels" USING btree ("case_studies_id");
  CREATE INDEX "site_settings_rels_articles_id_idx" ON "site_settings_rels" USING btree ("articles_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings_rels" CASCADE;
  ALTER TABLE "site_settings" DROP COLUMN "closing_cta_link_type";
  ALTER TABLE "site_settings" DROP COLUMN "closing_cta_link_new_tab";
  ALTER TABLE "site_settings" DROP COLUMN "closing_cta_link_url";
  ALTER TABLE "site_settings_locales" DROP COLUMN "closing_cta_eyebrow";
  ALTER TABLE "site_settings_locales" DROP COLUMN "closing_cta_heading";
  ALTER TABLE "site_settings_locales" DROP COLUMN "closing_cta_body";
  ALTER TABLE "site_settings_locales" DROP COLUMN "closing_cta_link_label";
  DROP TYPE "public"."enum_site_settings_closing_cta_link_type";`)
}
