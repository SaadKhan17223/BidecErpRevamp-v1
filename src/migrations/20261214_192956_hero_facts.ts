import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_khero_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "__pages_v_khero_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "services_khero_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "__services_v_khero_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "platforms_khero_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "__platforms_v_khero_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "odoo_services_khero_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "__odoo_services_v_khero_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "real_estate_modules_khero_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "__real_estate_modules_v_khero_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "industries_khero_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "__industries_v_khero_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pages_khero_facts" ADD CONSTRAINT "pages_khero_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_khero_v_facts" ADD CONSTRAINT "__pages_v_khero_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_khero_facts" ADD CONSTRAINT "services_khero_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_khero_v_facts" ADD CONSTRAINT "__services_v_khero_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_khero_facts" ADD CONSTRAINT "platforms_khero_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_khero_v_facts" ADD CONSTRAINT "__platforms_v_khero_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_khero_facts" ADD CONSTRAINT "odoo_services_khero_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_khero_v_facts" ADD CONSTRAINT "__odoo_services_v_khero_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_khero_facts" ADD CONSTRAINT "real_estate_modules_khero_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_khero_v_facts" ADD CONSTRAINT "__real_estate_modules_v_khero_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_khero_facts" ADD CONSTRAINT "industries_khero_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_khero_v_facts" ADD CONSTRAINT "__industries_v_khero_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_khero_facts_order_idx" ON "pages_khero_facts" USING btree ("_order");
  CREATE INDEX "pages_khero_facts_parent_id_idx" ON "pages_khero_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_khero_facts_locale_idx" ON "pages_khero_facts" USING btree ("_locale");
  CREATE INDEX "__pages_v_khero_v_facts_order_idx" ON "__pages_v_khero_v_facts" USING btree ("_order");
  CREATE INDEX "__pages_v_khero_v_facts_parent_id_idx" ON "__pages_v_khero_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_khero_v_facts_locale_idx" ON "__pages_v_khero_v_facts" USING btree ("_locale");
  CREATE INDEX "services_khero_facts_order_idx" ON "services_khero_facts" USING btree ("_order");
  CREATE INDEX "services_khero_facts_parent_id_idx" ON "services_khero_facts" USING btree ("_parent_id");
  CREATE INDEX "services_khero_facts_locale_idx" ON "services_khero_facts" USING btree ("_locale");
  CREATE INDEX "__services_v_khero_v_facts_order_idx" ON "__services_v_khero_v_facts" USING btree ("_order");
  CREATE INDEX "__services_v_khero_v_facts_parent_id_idx" ON "__services_v_khero_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__services_v_khero_v_facts_locale_idx" ON "__services_v_khero_v_facts" USING btree ("_locale");
  CREATE INDEX "platforms_khero_facts_order_idx" ON "platforms_khero_facts" USING btree ("_order");
  CREATE INDEX "platforms_khero_facts_parent_id_idx" ON "platforms_khero_facts" USING btree ("_parent_id");
  CREATE INDEX "platforms_khero_facts_locale_idx" ON "platforms_khero_facts" USING btree ("_locale");
  CREATE INDEX "__platforms_v_khero_v_facts_order_idx" ON "__platforms_v_khero_v_facts" USING btree ("_order");
  CREATE INDEX "__platforms_v_khero_v_facts_parent_id_idx" ON "__platforms_v_khero_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_khero_v_facts_locale_idx" ON "__platforms_v_khero_v_facts" USING btree ("_locale");
  CREATE INDEX "odoo_services_khero_facts_order_idx" ON "odoo_services_khero_facts" USING btree ("_order");
  CREATE INDEX "odoo_services_khero_facts_parent_id_idx" ON "odoo_services_khero_facts" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_khero_facts_locale_idx" ON "odoo_services_khero_facts" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_khero_v_facts_order_idx" ON "__odoo_services_v_khero_v_facts" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_khero_v_facts_parent_id_idx" ON "__odoo_services_v_khero_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_khero_v_facts_locale_idx" ON "__odoo_services_v_khero_v_facts" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_khero_facts_order_idx" ON "real_estate_modules_khero_facts" USING btree ("_order");
  CREATE INDEX "real_estate_modules_khero_facts_parent_id_idx" ON "real_estate_modules_khero_facts" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_khero_facts_locale_idx" ON "real_estate_modules_khero_facts" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_khero_v_facts_order_idx" ON "__real_estate_modules_v_khero_v_facts" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_khero_v_facts_parent_id_idx" ON "__real_estate_modules_v_khero_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_khero_v_facts_locale_idx" ON "__real_estate_modules_v_khero_v_facts" USING btree ("_locale");
  CREATE INDEX "industries_khero_facts_order_idx" ON "industries_khero_facts" USING btree ("_order");
  CREATE INDEX "industries_khero_facts_parent_id_idx" ON "industries_khero_facts" USING btree ("_parent_id");
  CREATE INDEX "industries_khero_facts_locale_idx" ON "industries_khero_facts" USING btree ("_locale");
  CREATE INDEX "__industries_v_khero_v_facts_order_idx" ON "__industries_v_khero_v_facts" USING btree ("_order");
  CREATE INDEX "__industries_v_khero_v_facts_parent_id_idx" ON "__industries_v_khero_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_khero_v_facts_locale_idx" ON "__industries_v_khero_v_facts" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_khero_facts" CASCADE;
  DROP TABLE "__pages_v_khero_v_facts" CASCADE;
  DROP TABLE "services_khero_facts" CASCADE;
  DROP TABLE "__services_v_khero_v_facts" CASCADE;
  DROP TABLE "platforms_khero_facts" CASCADE;
  DROP TABLE "__platforms_v_khero_v_facts" CASCADE;
  DROP TABLE "odoo_services_khero_facts" CASCADE;
  DROP TABLE "__odoo_services_v_khero_v_facts" CASCADE;
  DROP TABLE "real_estate_modules_khero_facts" CASCADE;
  DROP TABLE "__real_estate_modules_v_khero_v_facts" CASCADE;
  DROP TABLE "industries_khero_facts" CASCADE;
  DROP TABLE "__industries_v_khero_v_facts" CASCADE;`)
}
