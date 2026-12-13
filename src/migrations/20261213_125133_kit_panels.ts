import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_ksteps_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_kfaq_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "__pages_v_ksteps_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_kfaq_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "services_ksteps_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_kfaq_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "__services_v_ksteps_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_kfaq_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "platforms_ksteps_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "platforms_kfaq_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "__platforms_v_ksteps_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_kfaq_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "odoo_services_ksteps_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "odoo_services_kfaq_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "__odoo_services_v_ksteps_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kfaq_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "real_estate_modules_ksteps_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "real_estate_modules_kfaq_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_ksteps_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kfaq_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "industries_ksteps_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "industries_kfaq_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "__industries_v_ksteps_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_kfaq_v_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pages_ksteps" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "pages_kfaq" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__pages_v_ksteps_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__pages_v_kfaq_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "services_ksteps" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "services_kfaq" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__services_v_ksteps_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__services_v_kfaq_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "platforms_ksteps" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "platforms_kfaq" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__platforms_v_ksteps_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__platforms_v_kfaq_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "odoo_services_ksteps" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "odoo_services_kfaq" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__odoo_services_v_ksteps_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__odoo_services_v_kfaq_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "real_estate_modules_ksteps" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "real_estate_modules_kfaq" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__real_estate_modules_v_ksteps_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__real_estate_modules_v_kfaq_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "industries_ksteps" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "industries_kfaq" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__industries_v_ksteps_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "__industries_v_kfaq_v" ADD COLUMN "panel_title" varchar;
  ALTER TABLE "pages_ksteps_panel_items" ADD CONSTRAINT "pages_ksteps_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kfaq_panel_items" ADD CONSTRAINT "pages_kfaq_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_ksteps_v_panel_items" ADD CONSTRAINT "__pages_v_ksteps_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kfaq_v_panel_items" ADD CONSTRAINT "__pages_v_kfaq_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_ksteps_panel_items" ADD CONSTRAINT "services_ksteps_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kfaq_panel_items" ADD CONSTRAINT "services_kfaq_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_ksteps_v_panel_items" ADD CONSTRAINT "__services_v_ksteps_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kfaq_v_panel_items" ADD CONSTRAINT "__services_v_kfaq_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_ksteps_panel_items" ADD CONSTRAINT "platforms_ksteps_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kfaq_panel_items" ADD CONSTRAINT "platforms_kfaq_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_ksteps_v_panel_items" ADD CONSTRAINT "__platforms_v_ksteps_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kfaq_v_panel_items" ADD CONSTRAINT "__platforms_v_kfaq_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_ksteps_panel_items" ADD CONSTRAINT "odoo_services_ksteps_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kfaq_panel_items" ADD CONSTRAINT "odoo_services_kfaq_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_ksteps_v_panel_items" ADD CONSTRAINT "__odoo_services_v_ksteps_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kfaq_v_panel_items" ADD CONSTRAINT "__odoo_services_v_kfaq_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_ksteps_panel_items" ADD CONSTRAINT "real_estate_modules_ksteps_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kfaq_panel_items" ADD CONSTRAINT "real_estate_modules_kfaq_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_ksteps_v_panel_items" ADD CONSTRAINT "__real_estate_modules_v_ksteps_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kfaq_v_panel_items" ADD CONSTRAINT "__real_estate_modules_v_kfaq_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_ksteps_panel_items" ADD CONSTRAINT "industries_ksteps_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kfaq_panel_items" ADD CONSTRAINT "industries_kfaq_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_ksteps_v_panel_items" ADD CONSTRAINT "__industries_v_ksteps_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kfaq_v_panel_items" ADD CONSTRAINT "__industries_v_kfaq_v_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_ksteps_panel_items_order_idx" ON "pages_ksteps_panel_items" USING btree ("_order");
  CREATE INDEX "pages_ksteps_panel_items_parent_id_idx" ON "pages_ksteps_panel_items" USING btree ("_parent_id");
  CREATE INDEX "pages_ksteps_panel_items_locale_idx" ON "pages_ksteps_panel_items" USING btree ("_locale");
  CREATE INDEX "pages_kfaq_panel_items_order_idx" ON "pages_kfaq_panel_items" USING btree ("_order");
  CREATE INDEX "pages_kfaq_panel_items_parent_id_idx" ON "pages_kfaq_panel_items" USING btree ("_parent_id");
  CREATE INDEX "pages_kfaq_panel_items_locale_idx" ON "pages_kfaq_panel_items" USING btree ("_locale");
  CREATE INDEX "__pages_v_ksteps_v_panel_items_order_idx" ON "__pages_v_ksteps_v_panel_items" USING btree ("_order");
  CREATE INDEX "__pages_v_ksteps_v_panel_items_parent_id_idx" ON "__pages_v_ksteps_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_ksteps_v_panel_items_locale_idx" ON "__pages_v_ksteps_v_panel_items" USING btree ("_locale");
  CREATE INDEX "__pages_v_kfaq_v_panel_items_order_idx" ON "__pages_v_kfaq_v_panel_items" USING btree ("_order");
  CREATE INDEX "__pages_v_kfaq_v_panel_items_parent_id_idx" ON "__pages_v_kfaq_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kfaq_v_panel_items_locale_idx" ON "__pages_v_kfaq_v_panel_items" USING btree ("_locale");
  CREATE INDEX "services_ksteps_panel_items_order_idx" ON "services_ksteps_panel_items" USING btree ("_order");
  CREATE INDEX "services_ksteps_panel_items_parent_id_idx" ON "services_ksteps_panel_items" USING btree ("_parent_id");
  CREATE INDEX "services_ksteps_panel_items_locale_idx" ON "services_ksteps_panel_items" USING btree ("_locale");
  CREATE INDEX "services_kfaq_panel_items_order_idx" ON "services_kfaq_panel_items" USING btree ("_order");
  CREATE INDEX "services_kfaq_panel_items_parent_id_idx" ON "services_kfaq_panel_items" USING btree ("_parent_id");
  CREATE INDEX "services_kfaq_panel_items_locale_idx" ON "services_kfaq_panel_items" USING btree ("_locale");
  CREATE INDEX "__services_v_ksteps_v_panel_items_order_idx" ON "__services_v_ksteps_v_panel_items" USING btree ("_order");
  CREATE INDEX "__services_v_ksteps_v_panel_items_parent_id_idx" ON "__services_v_ksteps_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__services_v_ksteps_v_panel_items_locale_idx" ON "__services_v_ksteps_v_panel_items" USING btree ("_locale");
  CREATE INDEX "__services_v_kfaq_v_panel_items_order_idx" ON "__services_v_kfaq_v_panel_items" USING btree ("_order");
  CREATE INDEX "__services_v_kfaq_v_panel_items_parent_id_idx" ON "__services_v_kfaq_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kfaq_v_panel_items_locale_idx" ON "__services_v_kfaq_v_panel_items" USING btree ("_locale");
  CREATE INDEX "platforms_ksteps_panel_items_order_idx" ON "platforms_ksteps_panel_items" USING btree ("_order");
  CREATE INDEX "platforms_ksteps_panel_items_parent_id_idx" ON "platforms_ksteps_panel_items" USING btree ("_parent_id");
  CREATE INDEX "platforms_ksteps_panel_items_locale_idx" ON "platforms_ksteps_panel_items" USING btree ("_locale");
  CREATE INDEX "platforms_kfaq_panel_items_order_idx" ON "platforms_kfaq_panel_items" USING btree ("_order");
  CREATE INDEX "platforms_kfaq_panel_items_parent_id_idx" ON "platforms_kfaq_panel_items" USING btree ("_parent_id");
  CREATE INDEX "platforms_kfaq_panel_items_locale_idx" ON "platforms_kfaq_panel_items" USING btree ("_locale");
  CREATE INDEX "__platforms_v_ksteps_v_panel_items_order_idx" ON "__platforms_v_ksteps_v_panel_items" USING btree ("_order");
  CREATE INDEX "__platforms_v_ksteps_v_panel_items_parent_id_idx" ON "__platforms_v_ksteps_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_ksteps_v_panel_items_locale_idx" ON "__platforms_v_ksteps_v_panel_items" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kfaq_v_panel_items_order_idx" ON "__platforms_v_kfaq_v_panel_items" USING btree ("_order");
  CREATE INDEX "__platforms_v_kfaq_v_panel_items_parent_id_idx" ON "__platforms_v_kfaq_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kfaq_v_panel_items_locale_idx" ON "__platforms_v_kfaq_v_panel_items" USING btree ("_locale");
  CREATE INDEX "odoo_services_ksteps_panel_items_order_idx" ON "odoo_services_ksteps_panel_items" USING btree ("_order");
  CREATE INDEX "odoo_services_ksteps_panel_items_parent_id_idx" ON "odoo_services_ksteps_panel_items" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_ksteps_panel_items_locale_idx" ON "odoo_services_ksteps_panel_items" USING btree ("_locale");
  CREATE INDEX "odoo_services_kfaq_panel_items_order_idx" ON "odoo_services_kfaq_panel_items" USING btree ("_order");
  CREATE INDEX "odoo_services_kfaq_panel_items_parent_id_idx" ON "odoo_services_kfaq_panel_items" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kfaq_panel_items_locale_idx" ON "odoo_services_kfaq_panel_items" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_ksteps_v_panel_items_order_idx" ON "__odoo_services_v_ksteps_v_panel_items" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_ksteps_v_panel_items_parent_id_idx" ON "__odoo_services_v_ksteps_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_ksteps_v_panel_items_locale_idx" ON "__odoo_services_v_ksteps_v_panel_items" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kfaq_v_panel_items_order_idx" ON "__odoo_services_v_kfaq_v_panel_items" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kfaq_v_panel_items_parent_id_idx" ON "__odoo_services_v_kfaq_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kfaq_v_panel_items_locale_idx" ON "__odoo_services_v_kfaq_v_panel_items" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_ksteps_panel_items_order_idx" ON "real_estate_modules_ksteps_panel_items" USING btree ("_order");
  CREATE INDEX "real_estate_modules_ksteps_panel_items_parent_id_idx" ON "real_estate_modules_ksteps_panel_items" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_ksteps_panel_items_locale_idx" ON "real_estate_modules_ksteps_panel_items" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kfaq_panel_items_order_idx" ON "real_estate_modules_kfaq_panel_items" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kfaq_panel_items_parent_id_idx" ON "real_estate_modules_kfaq_panel_items" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kfaq_panel_items_locale_idx" ON "real_estate_modules_kfaq_panel_items" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_panel_items_order_idx" ON "__real_estate_modules_v_ksteps_v_panel_items" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_panel_items_parent_id_idx" ON "__real_estate_modules_v_ksteps_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_panel_items_locale_idx" ON "__real_estate_modules_v_ksteps_v_panel_items" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_panel_items_order_idx" ON "__real_estate_modules_v_kfaq_v_panel_items" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_panel_items_parent_id_idx" ON "__real_estate_modules_v_kfaq_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_panel_items_locale_idx" ON "__real_estate_modules_v_kfaq_v_panel_items" USING btree ("_locale");
  CREATE INDEX "industries_ksteps_panel_items_order_idx" ON "industries_ksteps_panel_items" USING btree ("_order");
  CREATE INDEX "industries_ksteps_panel_items_parent_id_idx" ON "industries_ksteps_panel_items" USING btree ("_parent_id");
  CREATE INDEX "industries_ksteps_panel_items_locale_idx" ON "industries_ksteps_panel_items" USING btree ("_locale");
  CREATE INDEX "industries_kfaq_panel_items_order_idx" ON "industries_kfaq_panel_items" USING btree ("_order");
  CREATE INDEX "industries_kfaq_panel_items_parent_id_idx" ON "industries_kfaq_panel_items" USING btree ("_parent_id");
  CREATE INDEX "industries_kfaq_panel_items_locale_idx" ON "industries_kfaq_panel_items" USING btree ("_locale");
  CREATE INDEX "__industries_v_ksteps_v_panel_items_order_idx" ON "__industries_v_ksteps_v_panel_items" USING btree ("_order");
  CREATE INDEX "__industries_v_ksteps_v_panel_items_parent_id_idx" ON "__industries_v_ksteps_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_ksteps_v_panel_items_locale_idx" ON "__industries_v_ksteps_v_panel_items" USING btree ("_locale");
  CREATE INDEX "__industries_v_kfaq_v_panel_items_order_idx" ON "__industries_v_kfaq_v_panel_items" USING btree ("_order");
  CREATE INDEX "__industries_v_kfaq_v_panel_items_parent_id_idx" ON "__industries_v_kfaq_v_panel_items" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kfaq_v_panel_items_locale_idx" ON "__industries_v_kfaq_v_panel_items" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_ksteps_panel_items" CASCADE;
  DROP TABLE "pages_kfaq_panel_items" CASCADE;
  DROP TABLE "__pages_v_ksteps_v_panel_items" CASCADE;
  DROP TABLE "__pages_v_kfaq_v_panel_items" CASCADE;
  DROP TABLE "services_ksteps_panel_items" CASCADE;
  DROP TABLE "services_kfaq_panel_items" CASCADE;
  DROP TABLE "__services_v_ksteps_v_panel_items" CASCADE;
  DROP TABLE "__services_v_kfaq_v_panel_items" CASCADE;
  DROP TABLE "platforms_ksteps_panel_items" CASCADE;
  DROP TABLE "platforms_kfaq_panel_items" CASCADE;
  DROP TABLE "__platforms_v_ksteps_v_panel_items" CASCADE;
  DROP TABLE "__platforms_v_kfaq_v_panel_items" CASCADE;
  DROP TABLE "odoo_services_ksteps_panel_items" CASCADE;
  DROP TABLE "odoo_services_kfaq_panel_items" CASCADE;
  DROP TABLE "__odoo_services_v_ksteps_v_panel_items" CASCADE;
  DROP TABLE "__odoo_services_v_kfaq_v_panel_items" CASCADE;
  DROP TABLE "real_estate_modules_ksteps_panel_items" CASCADE;
  DROP TABLE "real_estate_modules_kfaq_panel_items" CASCADE;
  DROP TABLE "__real_estate_modules_v_ksteps_v_panel_items" CASCADE;
  DROP TABLE "__real_estate_modules_v_kfaq_v_panel_items" CASCADE;
  DROP TABLE "industries_ksteps_panel_items" CASCADE;
  DROP TABLE "industries_kfaq_panel_items" CASCADE;
  DROP TABLE "__industries_v_ksteps_v_panel_items" CASCADE;
  DROP TABLE "__industries_v_kfaq_v_panel_items" CASCADE;
  ALTER TABLE "pages_ksteps" DROP COLUMN "panel_title";
  ALTER TABLE "pages_kfaq" DROP COLUMN "panel_title";
  ALTER TABLE "__pages_v_ksteps_v" DROP COLUMN "panel_title";
  ALTER TABLE "__pages_v_kfaq_v" DROP COLUMN "panel_title";
  ALTER TABLE "services_ksteps" DROP COLUMN "panel_title";
  ALTER TABLE "services_kfaq" DROP COLUMN "panel_title";
  ALTER TABLE "__services_v_ksteps_v" DROP COLUMN "panel_title";
  ALTER TABLE "__services_v_kfaq_v" DROP COLUMN "panel_title";
  ALTER TABLE "platforms_ksteps" DROP COLUMN "panel_title";
  ALTER TABLE "platforms_kfaq" DROP COLUMN "panel_title";
  ALTER TABLE "__platforms_v_ksteps_v" DROP COLUMN "panel_title";
  ALTER TABLE "__platforms_v_kfaq_v" DROP COLUMN "panel_title";
  ALTER TABLE "odoo_services_ksteps" DROP COLUMN "panel_title";
  ALTER TABLE "odoo_services_kfaq" DROP COLUMN "panel_title";
  ALTER TABLE "__odoo_services_v_ksteps_v" DROP COLUMN "panel_title";
  ALTER TABLE "__odoo_services_v_kfaq_v" DROP COLUMN "panel_title";
  ALTER TABLE "real_estate_modules_ksteps" DROP COLUMN "panel_title";
  ALTER TABLE "real_estate_modules_kfaq" DROP COLUMN "panel_title";
  ALTER TABLE "__real_estate_modules_v_ksteps_v" DROP COLUMN "panel_title";
  ALTER TABLE "__real_estate_modules_v_kfaq_v" DROP COLUMN "panel_title";
  ALTER TABLE "industries_ksteps" DROP COLUMN "panel_title";
  ALTER TABLE "industries_kfaq" DROP COLUMN "panel_title";
  ALTER TABLE "__industries_v_ksteps_v" DROP COLUMN "panel_title";
  ALTER TABLE "__industries_v_kfaq_v" DROP COLUMN "panel_title";`)
}
