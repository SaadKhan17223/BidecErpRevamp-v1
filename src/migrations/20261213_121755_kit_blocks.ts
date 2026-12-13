import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_khero_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_pages_khero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_khero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_kapp_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_pages_kapp_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_pages_kapp_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_kfeat_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_kfeat_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum_pages_kfeat_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_klife_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum_pages_klife_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_klist_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum_pages_klist_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_ksplit_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_kfaq_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_khero_v_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___pages_v_khero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_khero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_kapp_v_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___pages_v_kapp_v_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___pages_v_kapp_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_kfeat_v_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_kfeat_v_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum___pages_v_kfeat_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_klife_v_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum___pages_v_klife_v_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_klist_v_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum___pages_v_klist_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_ksplit_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_kfaq_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_khero_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_services_khero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_khero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_kapp_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_services_kapp_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_services_kapp_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_kfeat_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_kfeat_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum_services_kfeat_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_klife_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum_services_klife_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_klist_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum_services_klist_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_ksplit_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_kfaq_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_khero_v_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___services_v_khero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_khero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_kapp_v_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___services_v_kapp_v_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___services_v_kapp_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_kfeat_v_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_kfeat_v_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum___services_v_kfeat_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_klife_v_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum___services_v_klife_v_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_klist_v_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum___services_v_klist_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_ksplit_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_kfaq_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_khero_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_platforms_khero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_khero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_kapp_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_platforms_kapp_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_platforms_kapp_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_kfeat_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_kfeat_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum_platforms_kfeat_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_klife_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum_platforms_klife_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_klist_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum_platforms_klist_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_ksplit_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_kfaq_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_khero_v_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___platforms_v_khero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_khero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_kapp_v_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___platforms_v_kapp_v_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___platforms_v_kapp_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_kfeat_v_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_kfeat_v_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum___platforms_v_kfeat_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_klife_v_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum___platforms_v_klife_v_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_klist_v_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum___platforms_v_klist_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_ksplit_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_kfaq_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_khero_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_odoo_services_khero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_khero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_kapp_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_odoo_services_kapp_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_odoo_services_kapp_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_kfeat_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_kfeat_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum_odoo_services_kfeat_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_klife_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum_odoo_services_klife_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_klist_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum_odoo_services_klist_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_ksplit_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_kfaq_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_khero_v_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___odoo_services_v_khero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_khero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_kapp_v_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___odoo_services_v_kapp_v_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___odoo_services_v_kapp_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_kfeat_v_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_kfeat_v_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum___odoo_services_v_kfeat_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_klife_v_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum___odoo_services_v_klife_v_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_klist_v_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum___odoo_services_v_klist_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_ksplit_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_kfaq_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_khero_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_real_estate_modules_khero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_khero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_kapp_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_real_estate_modules_kapp_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_real_estate_modules_kapp_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_kfeat_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_kfeat_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum_real_estate_modules_kfeat_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_klife_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum_real_estate_modules_klife_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_klist_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum_real_estate_modules_klist_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_ksplit_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_kfaq_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_khero_v_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___real_estate_modules_v_khero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_khero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_kapp_v_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___real_estate_modules_v_kapp_v_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___real_estate_modules_v_kapp_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_kfeat_v_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_kfeat_v_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum___real_estate_modules_v_kfeat_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_klife_v_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum___real_estate_modules_v_klife_v_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_klist_v_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum___real_estate_modules_v_klist_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_ksplit_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_kfaq_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_khero_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_industries_khero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_khero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_kapp_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_industries_kapp_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum_industries_kapp_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_kfeat_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_kfeat_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum_industries_kfeat_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_klife_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum_industries_klife_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_klist_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum_industries_klist_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_ksplit_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_kfaq_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_khero_v_window_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___industries_v_khero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_khero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_kapp_v_list_rows_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___industries_v_kapp_v_open_steps_state" AS ENUM('open', 'work', 'done');
  CREATE TYPE "public"."enum___industries_v_kapp_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_kfeat_v_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_kfeat_v_cards_visual" AS ENUM('checklist', 'notify', 'diagram');
  CREATE TYPE "public"."enum___industries_v_kfeat_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_klife_v_tabs_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum___industries_v_klife_v_tabs_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_klist_v_source" AS ENUM('industries', 'services', 'odoo-services');
  CREATE TYPE "public"."enum___industries_v_klist_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_ksplit_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_kfaq_v_link_type" AS ENUM('internal', 'external');
  CREATE TABLE "pages_khero_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "pages_khero_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_khero_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_pages_khero_window_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "pages_khero_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar
  );
  
  CREATE TABLE "pages_khero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum_pages_khero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_pages_khero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_kstate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_kapp_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "pages_kapp_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_kapp_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_pages_kapp_list_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "pages_kapp_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "pages_kapp_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum_pages_kapp_open_steps_state" DEFAULT 'done'
  );
  
  CREATE TABLE "pages_kapp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_pages_kapp_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_kfeat_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "pages_kfeat_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum_pages_kfeat_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum_pages_kfeat_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb
  );
  
  CREATE TABLE "pages_kfeat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_pages_kfeat_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_klife_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum_pages_klife_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum_pages_klife_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_klife" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_ksteps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "pages_ksteps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_klist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum_pages_klist_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum_pages_klist_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_ksplit_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_ksplit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_pages_ksplit_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_kfaq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "pages_kfaq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_pages_kfaq_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_khero_v_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_khero_v_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_khero_v_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___pages_v_khero_v_window_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_khero_v_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_khero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum___pages_v_khero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___pages_v_khero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_kstate_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_kapp_v_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_kapp_v_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_kapp_v_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___pages_v_kapp_v_list_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_kapp_v_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_kapp_v_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum___pages_v_kapp_v_open_steps_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_kapp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___pages_v_kapp_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_kfeat_v_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_kfeat_v_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum___pages_v_kfeat_v_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum___pages_v_kfeat_v_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_kfeat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___pages_v_kfeat_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_klife_v_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum___pages_v_klife_v_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum___pages_v_klife_v_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_klife_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_ksteps_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_ksteps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_klist_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum___pages_v_klist_v_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum___pages_v_klist_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_ksplit_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_ksplit_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___pages_v_ksplit_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_kfaq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_kfaq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___pages_v_kfaq_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_khero_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "services_khero_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_khero_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_services_khero_window_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "services_khero_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar
  );
  
  CREATE TABLE "services_khero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum_services_khero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_services_khero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_kstate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_kapp_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "services_kapp_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_kapp_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_services_kapp_list_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "services_kapp_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "services_kapp_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum_services_kapp_open_steps_state" DEFAULT 'done'
  );
  
  CREATE TABLE "services_kapp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_services_kapp_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_kfeat_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "services_kfeat_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum_services_kfeat_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum_services_kfeat_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb
  );
  
  CREATE TABLE "services_kfeat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_services_kfeat_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_klife_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum_services_klife_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum_services_klife_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "services_klife" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_ksteps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "services_ksteps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_klist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum_services_klist_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum_services_klist_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_ksplit_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "services_ksplit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_services_ksplit_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_kfaq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "services_kfaq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_services_kfaq_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_khero_v_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_khero_v_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_khero_v_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___services_v_khero_v_window_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_khero_v_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_khero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum___services_v_khero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___services_v_khero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_kstate_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_kapp_v_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_kapp_v_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_kapp_v_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___services_v_kapp_v_list_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_kapp_v_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_kapp_v_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum___services_v_kapp_v_open_steps_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_kapp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___services_v_kapp_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_kfeat_v_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_kfeat_v_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum___services_v_kfeat_v_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum___services_v_kfeat_v_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_kfeat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___services_v_kfeat_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_klife_v_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum___services_v_klife_v_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum___services_v_klife_v_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_klife_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_ksteps_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_ksteps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_klist_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum___services_v_klist_v_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum___services_v_klist_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_ksplit_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_ksplit_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___services_v_ksplit_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_kfaq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_kfaq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___services_v_kfaq_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_khero_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "platforms_khero_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "platforms_khero_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_platforms_khero_window_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "platforms_khero_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar
  );
  
  CREATE TABLE "platforms_khero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum_platforms_khero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_platforms_khero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_kstate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_kapp_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "platforms_kapp_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "platforms_kapp_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_platforms_kapp_list_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "platforms_kapp_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "platforms_kapp_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum_platforms_kapp_open_steps_state" DEFAULT 'done'
  );
  
  CREATE TABLE "platforms_kapp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_platforms_kapp_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_kfeat_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "platforms_kfeat_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum_platforms_kfeat_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum_platforms_kfeat_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb
  );
  
  CREATE TABLE "platforms_kfeat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_platforms_kfeat_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_klife_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum_platforms_klife_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum_platforms_klife_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "platforms_klife" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_ksteps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "platforms_ksteps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_klist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum_platforms_klist_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum_platforms_klist_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_ksplit_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "platforms_ksplit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_platforms_ksplit_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_kfaq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "platforms_kfaq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_platforms_kfaq_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_khero_v_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_khero_v_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_khero_v_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___platforms_v_khero_v_window_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_khero_v_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_khero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum___platforms_v_khero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___platforms_v_khero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_kstate_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_kapp_v_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_kapp_v_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_kapp_v_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___platforms_v_kapp_v_list_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_kapp_v_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_kapp_v_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum___platforms_v_kapp_v_open_steps_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_kapp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___platforms_v_kapp_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_kfeat_v_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_kfeat_v_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum___platforms_v_kfeat_v_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum___platforms_v_kfeat_v_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_kfeat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___platforms_v_kfeat_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_klife_v_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum___platforms_v_klife_v_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum___platforms_v_klife_v_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_klife_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_ksteps_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_ksteps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_klist_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum___platforms_v_klist_v_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum___platforms_v_klist_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_ksplit_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_ksplit_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___platforms_v_ksplit_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_kfaq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_kfaq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___platforms_v_kfaq_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_khero_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "odoo_services_khero_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "odoo_services_khero_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_odoo_services_khero_window_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "odoo_services_khero_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar
  );
  
  CREATE TABLE "odoo_services_khero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum_odoo_services_khero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_odoo_services_khero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_kstate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_kapp_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "odoo_services_kapp_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "odoo_services_kapp_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_odoo_services_kapp_list_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "odoo_services_kapp_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "odoo_services_kapp_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum_odoo_services_kapp_open_steps_state" DEFAULT 'done'
  );
  
  CREATE TABLE "odoo_services_kapp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_odoo_services_kapp_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_kfeat_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "odoo_services_kfeat_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum_odoo_services_kfeat_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum_odoo_services_kfeat_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb
  );
  
  CREATE TABLE "odoo_services_kfeat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_odoo_services_kfeat_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_klife_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum_odoo_services_klife_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum_odoo_services_klife_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "odoo_services_klife" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_ksteps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "odoo_services_ksteps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_klist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum_odoo_services_klist_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum_odoo_services_klist_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_ksplit_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "odoo_services_ksplit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_odoo_services_ksplit_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_kfaq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "odoo_services_kfaq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_odoo_services_kfaq_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_khero_v_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_khero_v_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_khero_v_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___odoo_services_v_khero_v_window_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_khero_v_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_khero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum___odoo_services_v_khero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___odoo_services_v_khero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kstate_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kapp_v_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kapp_v_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kapp_v_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___odoo_services_v_kapp_v_list_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kapp_v_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kapp_v_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum___odoo_services_v_kapp_v_open_steps_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kapp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___odoo_services_v_kapp_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kfeat_v_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kfeat_v_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum___odoo_services_v_kfeat_v_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum___odoo_services_v_kfeat_v_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kfeat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___odoo_services_v_kfeat_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_klife_v_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum___odoo_services_v_klife_v_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum___odoo_services_v_klife_v_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_klife_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_ksteps_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_ksteps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_klist_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum___odoo_services_v_klist_v_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum___odoo_services_v_klist_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_ksplit_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_ksplit_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___odoo_services_v_ksplit_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kfaq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_kfaq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___odoo_services_v_kfaq_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_khero_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "real_estate_modules_khero_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "real_estate_modules_khero_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_real_estate_modules_khero_window_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "real_estate_modules_khero_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar
  );
  
  CREATE TABLE "real_estate_modules_khero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum_real_estate_modules_khero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_real_estate_modules_khero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_kstate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_kapp_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "real_estate_modules_kapp_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "real_estate_modules_kapp_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_real_estate_modules_kapp_list_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "real_estate_modules_kapp_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "real_estate_modules_kapp_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum_real_estate_modules_kapp_open_steps_state" DEFAULT 'done'
  );
  
  CREATE TABLE "real_estate_modules_kapp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_real_estate_modules_kapp_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_kfeat_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "real_estate_modules_kfeat_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum_real_estate_modules_kfeat_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum_real_estate_modules_kfeat_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb
  );
  
  CREATE TABLE "real_estate_modules_kfeat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_real_estate_modules_kfeat_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_klife_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum_real_estate_modules_klife_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum_real_estate_modules_klife_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "real_estate_modules_klife" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_ksteps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "real_estate_modules_ksteps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_klist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum_real_estate_modules_klist_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum_real_estate_modules_klist_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_ksplit_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "real_estate_modules_ksplit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_real_estate_modules_ksplit_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_kfaq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "real_estate_modules_kfaq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_real_estate_modules_kfaq_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_khero_v_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_khero_v_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_khero_v_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___real_estate_modules_v_khero_v_window_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_khero_v_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_khero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum___real_estate_modules_v_khero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___real_estate_modules_v_khero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kstate_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kapp_v_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kapp_v_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kapp_v_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___real_estate_modules_v_kapp_v_list_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kapp_v_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kapp_v_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum___real_estate_modules_v_kapp_v_open_steps_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kapp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___real_estate_modules_v_kapp_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kfeat_v_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kfeat_v_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum___real_estate_modules_v_kfeat_v_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum___real_estate_modules_v_kfeat_v_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kfeat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___real_estate_modules_v_kfeat_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_klife_v_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum___real_estate_modules_v_klife_v_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum___real_estate_modules_v_klife_v_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_klife_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_ksteps_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_ksteps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_klist_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum___real_estate_modules_v_klist_v_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum___real_estate_modules_v_klist_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_ksplit_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_ksplit_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___real_estate_modules_v_ksplit_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kfaq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_kfaq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___real_estate_modules_v_kfaq_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_khero_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "industries_khero_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "industries_khero_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_industries_khero_window_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "industries_khero_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar
  );
  
  CREATE TABLE "industries_khero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum_industries_khero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_industries_khero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_kstate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_kapp_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean
  );
  
  CREATE TABLE "industries_kapp_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "industries_kapp_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum_industries_kapp_list_rows_state" DEFAULT 'done'
  );
  
  CREATE TABLE "industries_kapp_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "industries_kapp_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum_industries_kapp_open_steps_state" DEFAULT 'done'
  );
  
  CREATE TABLE "industries_kapp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_industries_kapp_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_kfeat_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "industries_kfeat_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum_industries_kfeat_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum_industries_kfeat_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb
  );
  
  CREATE TABLE "industries_kfeat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_industries_kfeat_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_klife_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum_industries_klife_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum_industries_klife_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "industries_klife" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_ksteps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "industries_ksteps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_klist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum_industries_klist_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum_industries_klist_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_ksplit_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "industries_ksplit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum_industries_ksplit_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_kfaq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "industries_kfaq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum_industries_kfaq_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_khero_v_window_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_khero_v_window_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_khero_v_window_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___industries_v_khero_v_window_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_khero_v_card_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_khero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_type" "enum___industries_v_khero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___industries_v_khero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"proof" varchar,
  	"window_app" varchar,
  	"window_view" varchar,
  	"window_action" varchar,
  	"card_title" varchar,
  	"card_status" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_kstate_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"strong" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_kapp_v_list_sidebar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"active" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_kapp_v_list_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_kapp_v_list_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" varchar,
  	"sub" varchar,
  	"value" varchar,
  	"status" varchar,
  	"state" "enum___industries_v_kapp_v_list_rows_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_kapp_v_open_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_kapp_v_open_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"state" "enum___industries_v_kapp_v_open_steps_state" DEFAULT 'done',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_kapp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___industries_v_kapp_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"list_app" varchar,
  	"list_view" varchar,
  	"list_action" varchar,
  	"open_title" varchar,
  	"open_meta" varchar,
  	"open_steps_title" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_kfeat_v_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_kfeat_v_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"link_type" "enum___industries_v_kfeat_v_cards_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"visual" "enum___industries_v_kfeat_v_cards_visual" DEFAULT 'checklist',
  	"diagram" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_kfeat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___industries_v_kfeat_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_klife_v_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"stage" "enum___industries_v_klife_v_tabs_stage",
  	"body" varchar,
  	"modules" varchar,
  	"link_type" "enum___industries_v_klife_v_tabs_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_klife_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_ksteps_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_ksteps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_klist_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"source" "enum___industries_v_klist_v_source",
  	"limit" numeric DEFAULT 10,
  	"link_type" "enum___industries_v_klist_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"transition" boolean DEFAULT true,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_ksplit_v_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_ksplit_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"paragraph" varchar,
  	"link_type" "enum___industries_v_ksplit_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"diagram" jsonb,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_kfaq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_kfaq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"muted" varchar,
  	"link_type" "enum___industries_v_kfaq_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_khero_window_sidebar" ADD CONSTRAINT "pages_khero_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_khero_window_tabs" ADD CONSTRAINT "pages_khero_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_khero_window_rows" ADD CONSTRAINT "pages_khero_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_khero_card_lines" ADD CONSTRAINT "pages_khero_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_khero" ADD CONSTRAINT "pages_khero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kstate" ADD CONSTRAINT "pages_kstate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kapp_list_sidebar" ADD CONSTRAINT "pages_kapp_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kapp_list_tabs" ADD CONSTRAINT "pages_kapp_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kapp_list_rows" ADD CONSTRAINT "pages_kapp_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kapp_open_fields" ADD CONSTRAINT "pages_kapp_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kapp_open_steps" ADD CONSTRAINT "pages_kapp_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kapp" ADD CONSTRAINT "pages_kapp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kfeat_cards_items" ADD CONSTRAINT "pages_kfeat_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_kfeat_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kfeat_cards" ADD CONSTRAINT "pages_kfeat_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_kfeat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kfeat" ADD CONSTRAINT "pages_kfeat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_klife_tabs" ADD CONSTRAINT "pages_klife_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_klife"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_klife" ADD CONSTRAINT "pages_klife_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_ksteps_steps" ADD CONSTRAINT "pages_ksteps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_ksteps" ADD CONSTRAINT "pages_ksteps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_klist" ADD CONSTRAINT "pages_klist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_ksplit_facts" ADD CONSTRAINT "pages_ksplit_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_ksplit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_ksplit" ADD CONSTRAINT "pages_ksplit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kfaq_items" ADD CONSTRAINT "pages_kfaq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_kfaq" ADD CONSTRAINT "pages_kfaq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_khero_v_window_sidebar" ADD CONSTRAINT "__pages_v_khero_v_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_khero_v_window_tabs" ADD CONSTRAINT "__pages_v_khero_v_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_khero_v_window_rows" ADD CONSTRAINT "__pages_v_khero_v_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_khero_v_card_lines" ADD CONSTRAINT "__pages_v_khero_v_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_khero_v" ADD CONSTRAINT "__pages_v_khero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kstate_v" ADD CONSTRAINT "__pages_v_kstate_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kapp_v_list_sidebar" ADD CONSTRAINT "__pages_v_kapp_v_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kapp_v_list_tabs" ADD CONSTRAINT "__pages_v_kapp_v_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kapp_v_list_rows" ADD CONSTRAINT "__pages_v_kapp_v_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kapp_v_open_fields" ADD CONSTRAINT "__pages_v_kapp_v_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kapp_v_open_steps" ADD CONSTRAINT "__pages_v_kapp_v_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kapp_v" ADD CONSTRAINT "__pages_v_kapp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kfeat_v_cards_items" ADD CONSTRAINT "__pages_v_kfeat_v_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_kfeat_v_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kfeat_v_cards" ADD CONSTRAINT "__pages_v_kfeat_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_kfeat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kfeat_v" ADD CONSTRAINT "__pages_v_kfeat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_klife_v_tabs" ADD CONSTRAINT "__pages_v_klife_v_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_klife_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_klife_v" ADD CONSTRAINT "__pages_v_klife_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_ksteps_v_steps" ADD CONSTRAINT "__pages_v_ksteps_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_ksteps_v" ADD CONSTRAINT "__pages_v_ksteps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_klist_v" ADD CONSTRAINT "__pages_v_klist_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_ksplit_v_facts" ADD CONSTRAINT "__pages_v_ksplit_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_ksplit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_ksplit_v" ADD CONSTRAINT "__pages_v_ksplit_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kfaq_v_items" ADD CONSTRAINT "__pages_v_kfaq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_kfaq_v" ADD CONSTRAINT "__pages_v_kfaq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_khero_window_sidebar" ADD CONSTRAINT "services_khero_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_khero_window_tabs" ADD CONSTRAINT "services_khero_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_khero_window_rows" ADD CONSTRAINT "services_khero_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_khero_card_lines" ADD CONSTRAINT "services_khero_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_khero" ADD CONSTRAINT "services_khero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kstate" ADD CONSTRAINT "services_kstate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kapp_list_sidebar" ADD CONSTRAINT "services_kapp_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kapp_list_tabs" ADD CONSTRAINT "services_kapp_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kapp_list_rows" ADD CONSTRAINT "services_kapp_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kapp_open_fields" ADD CONSTRAINT "services_kapp_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kapp_open_steps" ADD CONSTRAINT "services_kapp_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kapp" ADD CONSTRAINT "services_kapp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kfeat_cards_items" ADD CONSTRAINT "services_kfeat_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_kfeat_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kfeat_cards" ADD CONSTRAINT "services_kfeat_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_kfeat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kfeat" ADD CONSTRAINT "services_kfeat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_klife_tabs" ADD CONSTRAINT "services_klife_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_klife"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_klife" ADD CONSTRAINT "services_klife_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_ksteps_steps" ADD CONSTRAINT "services_ksteps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_ksteps" ADD CONSTRAINT "services_ksteps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_klist" ADD CONSTRAINT "services_klist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_ksplit_facts" ADD CONSTRAINT "services_ksplit_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_ksplit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_ksplit" ADD CONSTRAINT "services_ksplit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kfaq_items" ADD CONSTRAINT "services_kfaq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_kfaq" ADD CONSTRAINT "services_kfaq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_khero_v_window_sidebar" ADD CONSTRAINT "__services_v_khero_v_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_khero_v_window_tabs" ADD CONSTRAINT "__services_v_khero_v_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_khero_v_window_rows" ADD CONSTRAINT "__services_v_khero_v_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_khero_v_card_lines" ADD CONSTRAINT "__services_v_khero_v_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_khero_v" ADD CONSTRAINT "__services_v_khero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kstate_v" ADD CONSTRAINT "__services_v_kstate_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kapp_v_list_sidebar" ADD CONSTRAINT "__services_v_kapp_v_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kapp_v_list_tabs" ADD CONSTRAINT "__services_v_kapp_v_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kapp_v_list_rows" ADD CONSTRAINT "__services_v_kapp_v_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kapp_v_open_fields" ADD CONSTRAINT "__services_v_kapp_v_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kapp_v_open_steps" ADD CONSTRAINT "__services_v_kapp_v_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kapp_v" ADD CONSTRAINT "__services_v_kapp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kfeat_v_cards_items" ADD CONSTRAINT "__services_v_kfeat_v_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_kfeat_v_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kfeat_v_cards" ADD CONSTRAINT "__services_v_kfeat_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_kfeat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kfeat_v" ADD CONSTRAINT "__services_v_kfeat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_klife_v_tabs" ADD CONSTRAINT "__services_v_klife_v_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_klife_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_klife_v" ADD CONSTRAINT "__services_v_klife_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_ksteps_v_steps" ADD CONSTRAINT "__services_v_ksteps_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_ksteps_v" ADD CONSTRAINT "__services_v_ksteps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_klist_v" ADD CONSTRAINT "__services_v_klist_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_ksplit_v_facts" ADD CONSTRAINT "__services_v_ksplit_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_ksplit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_ksplit_v" ADD CONSTRAINT "__services_v_ksplit_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kfaq_v_items" ADD CONSTRAINT "__services_v_kfaq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_kfaq_v" ADD CONSTRAINT "__services_v_kfaq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_khero_window_sidebar" ADD CONSTRAINT "platforms_khero_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_khero_window_tabs" ADD CONSTRAINT "platforms_khero_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_khero_window_rows" ADD CONSTRAINT "platforms_khero_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_khero_card_lines" ADD CONSTRAINT "platforms_khero_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_khero" ADD CONSTRAINT "platforms_khero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kstate" ADD CONSTRAINT "platforms_kstate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kapp_list_sidebar" ADD CONSTRAINT "platforms_kapp_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kapp_list_tabs" ADD CONSTRAINT "platforms_kapp_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kapp_list_rows" ADD CONSTRAINT "platforms_kapp_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kapp_open_fields" ADD CONSTRAINT "platforms_kapp_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kapp_open_steps" ADD CONSTRAINT "platforms_kapp_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kapp" ADD CONSTRAINT "platforms_kapp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kfeat_cards_items" ADD CONSTRAINT "platforms_kfeat_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_kfeat_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kfeat_cards" ADD CONSTRAINT "platforms_kfeat_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_kfeat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kfeat" ADD CONSTRAINT "platforms_kfeat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_klife_tabs" ADD CONSTRAINT "platforms_klife_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_klife"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_klife" ADD CONSTRAINT "platforms_klife_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_ksteps_steps" ADD CONSTRAINT "platforms_ksteps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_ksteps" ADD CONSTRAINT "platforms_ksteps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_klist" ADD CONSTRAINT "platforms_klist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_ksplit_facts" ADD CONSTRAINT "platforms_ksplit_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_ksplit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_ksplit" ADD CONSTRAINT "platforms_ksplit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kfaq_items" ADD CONSTRAINT "platforms_kfaq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_kfaq" ADD CONSTRAINT "platforms_kfaq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_khero_v_window_sidebar" ADD CONSTRAINT "__platforms_v_khero_v_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_khero_v_window_tabs" ADD CONSTRAINT "__platforms_v_khero_v_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_khero_v_window_rows" ADD CONSTRAINT "__platforms_v_khero_v_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_khero_v_card_lines" ADD CONSTRAINT "__platforms_v_khero_v_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_khero_v" ADD CONSTRAINT "__platforms_v_khero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kstate_v" ADD CONSTRAINT "__platforms_v_kstate_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kapp_v_list_sidebar" ADD CONSTRAINT "__platforms_v_kapp_v_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kapp_v_list_tabs" ADD CONSTRAINT "__platforms_v_kapp_v_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kapp_v_list_rows" ADD CONSTRAINT "__platforms_v_kapp_v_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kapp_v_open_fields" ADD CONSTRAINT "__platforms_v_kapp_v_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kapp_v_open_steps" ADD CONSTRAINT "__platforms_v_kapp_v_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kapp_v" ADD CONSTRAINT "__platforms_v_kapp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kfeat_v_cards_items" ADD CONSTRAINT "__platforms_v_kfeat_v_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_kfeat_v_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kfeat_v_cards" ADD CONSTRAINT "__platforms_v_kfeat_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_kfeat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kfeat_v" ADD CONSTRAINT "__platforms_v_kfeat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_klife_v_tabs" ADD CONSTRAINT "__platforms_v_klife_v_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_klife_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_klife_v" ADD CONSTRAINT "__platforms_v_klife_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_ksteps_v_steps" ADD CONSTRAINT "__platforms_v_ksteps_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_ksteps_v" ADD CONSTRAINT "__platforms_v_ksteps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_klist_v" ADD CONSTRAINT "__platforms_v_klist_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_ksplit_v_facts" ADD CONSTRAINT "__platforms_v_ksplit_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_ksplit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_ksplit_v" ADD CONSTRAINT "__platforms_v_ksplit_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kfaq_v_items" ADD CONSTRAINT "__platforms_v_kfaq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_kfaq_v" ADD CONSTRAINT "__platforms_v_kfaq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_khero_window_sidebar" ADD CONSTRAINT "odoo_services_khero_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_khero_window_tabs" ADD CONSTRAINT "odoo_services_khero_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_khero_window_rows" ADD CONSTRAINT "odoo_services_khero_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_khero_card_lines" ADD CONSTRAINT "odoo_services_khero_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_khero" ADD CONSTRAINT "odoo_services_khero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kstate" ADD CONSTRAINT "odoo_services_kstate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kapp_list_sidebar" ADD CONSTRAINT "odoo_services_kapp_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kapp_list_tabs" ADD CONSTRAINT "odoo_services_kapp_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kapp_list_rows" ADD CONSTRAINT "odoo_services_kapp_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kapp_open_fields" ADD CONSTRAINT "odoo_services_kapp_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kapp_open_steps" ADD CONSTRAINT "odoo_services_kapp_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kapp" ADD CONSTRAINT "odoo_services_kapp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kfeat_cards_items" ADD CONSTRAINT "odoo_services_kfeat_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_kfeat_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kfeat_cards" ADD CONSTRAINT "odoo_services_kfeat_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_kfeat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kfeat" ADD CONSTRAINT "odoo_services_kfeat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_klife_tabs" ADD CONSTRAINT "odoo_services_klife_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_klife"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_klife" ADD CONSTRAINT "odoo_services_klife_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_ksteps_steps" ADD CONSTRAINT "odoo_services_ksteps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_ksteps" ADD CONSTRAINT "odoo_services_ksteps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_klist" ADD CONSTRAINT "odoo_services_klist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_ksplit_facts" ADD CONSTRAINT "odoo_services_ksplit_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_ksplit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_ksplit" ADD CONSTRAINT "odoo_services_ksplit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kfaq_items" ADD CONSTRAINT "odoo_services_kfaq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_kfaq" ADD CONSTRAINT "odoo_services_kfaq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_khero_v_window_sidebar" ADD CONSTRAINT "__odoo_services_v_khero_v_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_khero_v_window_tabs" ADD CONSTRAINT "__odoo_services_v_khero_v_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_khero_v_window_rows" ADD CONSTRAINT "__odoo_services_v_khero_v_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_khero_v_card_lines" ADD CONSTRAINT "__odoo_services_v_khero_v_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_khero_v" ADD CONSTRAINT "__odoo_services_v_khero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kstate_v" ADD CONSTRAINT "__odoo_services_v_kstate_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kapp_v_list_sidebar" ADD CONSTRAINT "__odoo_services_v_kapp_v_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kapp_v_list_tabs" ADD CONSTRAINT "__odoo_services_v_kapp_v_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kapp_v_list_rows" ADD CONSTRAINT "__odoo_services_v_kapp_v_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kapp_v_open_fields" ADD CONSTRAINT "__odoo_services_v_kapp_v_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kapp_v_open_steps" ADD CONSTRAINT "__odoo_services_v_kapp_v_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kapp_v" ADD CONSTRAINT "__odoo_services_v_kapp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kfeat_v_cards_items" ADD CONSTRAINT "__odoo_services_v_kfeat_v_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_kfeat_v_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kfeat_v_cards" ADD CONSTRAINT "__odoo_services_v_kfeat_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_kfeat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kfeat_v" ADD CONSTRAINT "__odoo_services_v_kfeat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_klife_v_tabs" ADD CONSTRAINT "__odoo_services_v_klife_v_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_klife_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_klife_v" ADD CONSTRAINT "__odoo_services_v_klife_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_ksteps_v_steps" ADD CONSTRAINT "__odoo_services_v_ksteps_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_ksteps_v" ADD CONSTRAINT "__odoo_services_v_ksteps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_klist_v" ADD CONSTRAINT "__odoo_services_v_klist_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_ksplit_v_facts" ADD CONSTRAINT "__odoo_services_v_ksplit_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_ksplit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_ksplit_v" ADD CONSTRAINT "__odoo_services_v_ksplit_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kfaq_v_items" ADD CONSTRAINT "__odoo_services_v_kfaq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_kfaq_v" ADD CONSTRAINT "__odoo_services_v_kfaq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_khero_window_sidebar" ADD CONSTRAINT "real_estate_modules_khero_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_khero_window_tabs" ADD CONSTRAINT "real_estate_modules_khero_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_khero_window_rows" ADD CONSTRAINT "real_estate_modules_khero_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_khero_card_lines" ADD CONSTRAINT "real_estate_modules_khero_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_khero" ADD CONSTRAINT "real_estate_modules_khero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kstate" ADD CONSTRAINT "real_estate_modules_kstate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kapp_list_sidebar" ADD CONSTRAINT "real_estate_modules_kapp_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kapp_list_tabs" ADD CONSTRAINT "real_estate_modules_kapp_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kapp_list_rows" ADD CONSTRAINT "real_estate_modules_kapp_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kapp_open_fields" ADD CONSTRAINT "real_estate_modules_kapp_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kapp_open_steps" ADD CONSTRAINT "real_estate_modules_kapp_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kapp" ADD CONSTRAINT "real_estate_modules_kapp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kfeat_cards_items" ADD CONSTRAINT "real_estate_modules_kfeat_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_kfeat_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kfeat_cards" ADD CONSTRAINT "real_estate_modules_kfeat_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_kfeat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kfeat" ADD CONSTRAINT "real_estate_modules_kfeat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_klife_tabs" ADD CONSTRAINT "real_estate_modules_klife_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_klife"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_klife" ADD CONSTRAINT "real_estate_modules_klife_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_ksteps_steps" ADD CONSTRAINT "real_estate_modules_ksteps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_ksteps" ADD CONSTRAINT "real_estate_modules_ksteps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_klist" ADD CONSTRAINT "real_estate_modules_klist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_ksplit_facts" ADD CONSTRAINT "real_estate_modules_ksplit_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_ksplit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_ksplit" ADD CONSTRAINT "real_estate_modules_ksplit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kfaq_items" ADD CONSTRAINT "real_estate_modules_kfaq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_kfaq" ADD CONSTRAINT "real_estate_modules_kfaq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_khero_v_window_sidebar" ADD CONSTRAINT "__real_estate_modules_v_khero_v_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_khero_v_window_tabs" ADD CONSTRAINT "__real_estate_modules_v_khero_v_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_khero_v_window_rows" ADD CONSTRAINT "__real_estate_modules_v_khero_v_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_khero_v_card_lines" ADD CONSTRAINT "__real_estate_modules_v_khero_v_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_khero_v" ADD CONSTRAINT "__real_estate_modules_v_khero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kstate_v" ADD CONSTRAINT "__real_estate_modules_v_kstate_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kapp_v_list_sidebar" ADD CONSTRAINT "__real_estate_modules_v_kapp_v_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kapp_v_list_tabs" ADD CONSTRAINT "__real_estate_modules_v_kapp_v_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kapp_v_list_rows" ADD CONSTRAINT "__real_estate_modules_v_kapp_v_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kapp_v_open_fields" ADD CONSTRAINT "__real_estate_modules_v_kapp_v_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kapp_v_open_steps" ADD CONSTRAINT "__real_estate_modules_v_kapp_v_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kapp_v" ADD CONSTRAINT "__real_estate_modules_v_kapp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kfeat_v_cards_items" ADD CONSTRAINT "__real_estate_modules_v_kfeat_v_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_kfeat_v_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kfeat_v_cards" ADD CONSTRAINT "__real_estate_modules_v_kfeat_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_kfeat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kfeat_v" ADD CONSTRAINT "__real_estate_modules_v_kfeat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_klife_v_tabs" ADD CONSTRAINT "__real_estate_modules_v_klife_v_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_klife_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_klife_v" ADD CONSTRAINT "__real_estate_modules_v_klife_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_ksteps_v_steps" ADD CONSTRAINT "__real_estate_modules_v_ksteps_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_ksteps_v" ADD CONSTRAINT "__real_estate_modules_v_ksteps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_klist_v" ADD CONSTRAINT "__real_estate_modules_v_klist_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_ksplit_v_facts" ADD CONSTRAINT "__real_estate_modules_v_ksplit_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_ksplit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_ksplit_v" ADD CONSTRAINT "__real_estate_modules_v_ksplit_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kfaq_v_items" ADD CONSTRAINT "__real_estate_modules_v_kfaq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_kfaq_v" ADD CONSTRAINT "__real_estate_modules_v_kfaq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_khero_window_sidebar" ADD CONSTRAINT "industries_khero_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_khero_window_tabs" ADD CONSTRAINT "industries_khero_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_khero_window_rows" ADD CONSTRAINT "industries_khero_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_khero_card_lines" ADD CONSTRAINT "industries_khero_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_khero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_khero" ADD CONSTRAINT "industries_khero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kstate" ADD CONSTRAINT "industries_kstate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kapp_list_sidebar" ADD CONSTRAINT "industries_kapp_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kapp_list_tabs" ADD CONSTRAINT "industries_kapp_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kapp_list_rows" ADD CONSTRAINT "industries_kapp_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kapp_open_fields" ADD CONSTRAINT "industries_kapp_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kapp_open_steps" ADD CONSTRAINT "industries_kapp_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_kapp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kapp" ADD CONSTRAINT "industries_kapp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kfeat_cards_items" ADD CONSTRAINT "industries_kfeat_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_kfeat_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kfeat_cards" ADD CONSTRAINT "industries_kfeat_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_kfeat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kfeat" ADD CONSTRAINT "industries_kfeat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_klife_tabs" ADD CONSTRAINT "industries_klife_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_klife"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_klife" ADD CONSTRAINT "industries_klife_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_ksteps_steps" ADD CONSTRAINT "industries_ksteps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_ksteps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_ksteps" ADD CONSTRAINT "industries_ksteps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_klist" ADD CONSTRAINT "industries_klist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_ksplit_facts" ADD CONSTRAINT "industries_ksplit_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_ksplit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_ksplit" ADD CONSTRAINT "industries_ksplit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kfaq_items" ADD CONSTRAINT "industries_kfaq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_kfaq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_kfaq" ADD CONSTRAINT "industries_kfaq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_khero_v_window_sidebar" ADD CONSTRAINT "__industries_v_khero_v_window_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_khero_v_window_tabs" ADD CONSTRAINT "__industries_v_khero_v_window_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_khero_v_window_rows" ADD CONSTRAINT "__industries_v_khero_v_window_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_khero_v_card_lines" ADD CONSTRAINT "__industries_v_khero_v_card_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_khero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_khero_v" ADD CONSTRAINT "__industries_v_khero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kstate_v" ADD CONSTRAINT "__industries_v_kstate_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kapp_v_list_sidebar" ADD CONSTRAINT "__industries_v_kapp_v_list_sidebar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kapp_v_list_tabs" ADD CONSTRAINT "__industries_v_kapp_v_list_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kapp_v_list_rows" ADD CONSTRAINT "__industries_v_kapp_v_list_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kapp_v_open_fields" ADD CONSTRAINT "__industries_v_kapp_v_open_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kapp_v_open_steps" ADD CONSTRAINT "__industries_v_kapp_v_open_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_kapp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kapp_v" ADD CONSTRAINT "__industries_v_kapp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kfeat_v_cards_items" ADD CONSTRAINT "__industries_v_kfeat_v_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_kfeat_v_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kfeat_v_cards" ADD CONSTRAINT "__industries_v_kfeat_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_kfeat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kfeat_v" ADD CONSTRAINT "__industries_v_kfeat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_klife_v_tabs" ADD CONSTRAINT "__industries_v_klife_v_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_klife_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_klife_v" ADD CONSTRAINT "__industries_v_klife_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_ksteps_v_steps" ADD CONSTRAINT "__industries_v_ksteps_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_ksteps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_ksteps_v" ADD CONSTRAINT "__industries_v_ksteps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_klist_v" ADD CONSTRAINT "__industries_v_klist_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_ksplit_v_facts" ADD CONSTRAINT "__industries_v_ksplit_v_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_ksplit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_ksplit_v" ADD CONSTRAINT "__industries_v_ksplit_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kfaq_v_items" ADD CONSTRAINT "__industries_v_kfaq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_kfaq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_kfaq_v" ADD CONSTRAINT "__industries_v_kfaq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_khero_window_sidebar_order_idx" ON "pages_khero_window_sidebar" USING btree ("_order");
  CREATE INDEX "pages_khero_window_sidebar_parent_id_idx" ON "pages_khero_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "pages_khero_window_sidebar_locale_idx" ON "pages_khero_window_sidebar" USING btree ("_locale");
  CREATE INDEX "pages_khero_window_tabs_order_idx" ON "pages_khero_window_tabs" USING btree ("_order");
  CREATE INDEX "pages_khero_window_tabs_parent_id_idx" ON "pages_khero_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_khero_window_tabs_locale_idx" ON "pages_khero_window_tabs" USING btree ("_locale");
  CREATE INDEX "pages_khero_window_rows_order_idx" ON "pages_khero_window_rows" USING btree ("_order");
  CREATE INDEX "pages_khero_window_rows_parent_id_idx" ON "pages_khero_window_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_khero_window_rows_locale_idx" ON "pages_khero_window_rows" USING btree ("_locale");
  CREATE INDEX "pages_khero_card_lines_order_idx" ON "pages_khero_card_lines" USING btree ("_order");
  CREATE INDEX "pages_khero_card_lines_parent_id_idx" ON "pages_khero_card_lines" USING btree ("_parent_id");
  CREATE INDEX "pages_khero_card_lines_locale_idx" ON "pages_khero_card_lines" USING btree ("_locale");
  CREATE INDEX "pages_khero_order_idx" ON "pages_khero" USING btree ("_order");
  CREATE INDEX "pages_khero_parent_id_idx" ON "pages_khero" USING btree ("_parent_id");
  CREATE INDEX "pages_khero_path_idx" ON "pages_khero" USING btree ("_path");
  CREATE INDEX "pages_khero_locale_idx" ON "pages_khero" USING btree ("_locale");
  CREATE INDEX "pages_kstate_order_idx" ON "pages_kstate" USING btree ("_order");
  CREATE INDEX "pages_kstate_parent_id_idx" ON "pages_kstate" USING btree ("_parent_id");
  CREATE INDEX "pages_kstate_path_idx" ON "pages_kstate" USING btree ("_path");
  CREATE INDEX "pages_kstate_locale_idx" ON "pages_kstate" USING btree ("_locale");
  CREATE INDEX "pages_kapp_list_sidebar_order_idx" ON "pages_kapp_list_sidebar" USING btree ("_order");
  CREATE INDEX "pages_kapp_list_sidebar_parent_id_idx" ON "pages_kapp_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "pages_kapp_list_sidebar_locale_idx" ON "pages_kapp_list_sidebar" USING btree ("_locale");
  CREATE INDEX "pages_kapp_list_tabs_order_idx" ON "pages_kapp_list_tabs" USING btree ("_order");
  CREATE INDEX "pages_kapp_list_tabs_parent_id_idx" ON "pages_kapp_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_kapp_list_tabs_locale_idx" ON "pages_kapp_list_tabs" USING btree ("_locale");
  CREATE INDEX "pages_kapp_list_rows_order_idx" ON "pages_kapp_list_rows" USING btree ("_order");
  CREATE INDEX "pages_kapp_list_rows_parent_id_idx" ON "pages_kapp_list_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_kapp_list_rows_locale_idx" ON "pages_kapp_list_rows" USING btree ("_locale");
  CREATE INDEX "pages_kapp_open_fields_order_idx" ON "pages_kapp_open_fields" USING btree ("_order");
  CREATE INDEX "pages_kapp_open_fields_parent_id_idx" ON "pages_kapp_open_fields" USING btree ("_parent_id");
  CREATE INDEX "pages_kapp_open_fields_locale_idx" ON "pages_kapp_open_fields" USING btree ("_locale");
  CREATE INDEX "pages_kapp_open_steps_order_idx" ON "pages_kapp_open_steps" USING btree ("_order");
  CREATE INDEX "pages_kapp_open_steps_parent_id_idx" ON "pages_kapp_open_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_kapp_open_steps_locale_idx" ON "pages_kapp_open_steps" USING btree ("_locale");
  CREATE INDEX "pages_kapp_order_idx" ON "pages_kapp" USING btree ("_order");
  CREATE INDEX "pages_kapp_parent_id_idx" ON "pages_kapp" USING btree ("_parent_id");
  CREATE INDEX "pages_kapp_path_idx" ON "pages_kapp" USING btree ("_path");
  CREATE INDEX "pages_kapp_locale_idx" ON "pages_kapp" USING btree ("_locale");
  CREATE INDEX "pages_kfeat_cards_items_order_idx" ON "pages_kfeat_cards_items" USING btree ("_order");
  CREATE INDEX "pages_kfeat_cards_items_parent_id_idx" ON "pages_kfeat_cards_items" USING btree ("_parent_id");
  CREATE INDEX "pages_kfeat_cards_items_locale_idx" ON "pages_kfeat_cards_items" USING btree ("_locale");
  CREATE INDEX "pages_kfeat_cards_order_idx" ON "pages_kfeat_cards" USING btree ("_order");
  CREATE INDEX "pages_kfeat_cards_parent_id_idx" ON "pages_kfeat_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_kfeat_cards_locale_idx" ON "pages_kfeat_cards" USING btree ("_locale");
  CREATE INDEX "pages_kfeat_order_idx" ON "pages_kfeat" USING btree ("_order");
  CREATE INDEX "pages_kfeat_parent_id_idx" ON "pages_kfeat" USING btree ("_parent_id");
  CREATE INDEX "pages_kfeat_path_idx" ON "pages_kfeat" USING btree ("_path");
  CREATE INDEX "pages_kfeat_locale_idx" ON "pages_kfeat" USING btree ("_locale");
  CREATE INDEX "pages_klife_tabs_order_idx" ON "pages_klife_tabs" USING btree ("_order");
  CREATE INDEX "pages_klife_tabs_parent_id_idx" ON "pages_klife_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_klife_tabs_locale_idx" ON "pages_klife_tabs" USING btree ("_locale");
  CREATE INDEX "pages_klife_order_idx" ON "pages_klife" USING btree ("_order");
  CREATE INDEX "pages_klife_parent_id_idx" ON "pages_klife" USING btree ("_parent_id");
  CREATE INDEX "pages_klife_path_idx" ON "pages_klife" USING btree ("_path");
  CREATE INDEX "pages_klife_locale_idx" ON "pages_klife" USING btree ("_locale");
  CREATE INDEX "pages_ksteps_steps_order_idx" ON "pages_ksteps_steps" USING btree ("_order");
  CREATE INDEX "pages_ksteps_steps_parent_id_idx" ON "pages_ksteps_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_ksteps_steps_locale_idx" ON "pages_ksteps_steps" USING btree ("_locale");
  CREATE INDEX "pages_ksteps_order_idx" ON "pages_ksteps" USING btree ("_order");
  CREATE INDEX "pages_ksteps_parent_id_idx" ON "pages_ksteps" USING btree ("_parent_id");
  CREATE INDEX "pages_ksteps_path_idx" ON "pages_ksteps" USING btree ("_path");
  CREATE INDEX "pages_ksteps_locale_idx" ON "pages_ksteps" USING btree ("_locale");
  CREATE INDEX "pages_klist_order_idx" ON "pages_klist" USING btree ("_order");
  CREATE INDEX "pages_klist_parent_id_idx" ON "pages_klist" USING btree ("_parent_id");
  CREATE INDEX "pages_klist_path_idx" ON "pages_klist" USING btree ("_path");
  CREATE INDEX "pages_klist_locale_idx" ON "pages_klist" USING btree ("_locale");
  CREATE INDEX "pages_ksplit_facts_order_idx" ON "pages_ksplit_facts" USING btree ("_order");
  CREATE INDEX "pages_ksplit_facts_parent_id_idx" ON "pages_ksplit_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_ksplit_facts_locale_idx" ON "pages_ksplit_facts" USING btree ("_locale");
  CREATE INDEX "pages_ksplit_order_idx" ON "pages_ksplit" USING btree ("_order");
  CREATE INDEX "pages_ksplit_parent_id_idx" ON "pages_ksplit" USING btree ("_parent_id");
  CREATE INDEX "pages_ksplit_path_idx" ON "pages_ksplit" USING btree ("_path");
  CREATE INDEX "pages_ksplit_locale_idx" ON "pages_ksplit" USING btree ("_locale");
  CREATE INDEX "pages_kfaq_items_order_idx" ON "pages_kfaq_items" USING btree ("_order");
  CREATE INDEX "pages_kfaq_items_parent_id_idx" ON "pages_kfaq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_kfaq_items_locale_idx" ON "pages_kfaq_items" USING btree ("_locale");
  CREATE INDEX "pages_kfaq_order_idx" ON "pages_kfaq" USING btree ("_order");
  CREATE INDEX "pages_kfaq_parent_id_idx" ON "pages_kfaq" USING btree ("_parent_id");
  CREATE INDEX "pages_kfaq_path_idx" ON "pages_kfaq" USING btree ("_path");
  CREATE INDEX "pages_kfaq_locale_idx" ON "pages_kfaq" USING btree ("_locale");
  CREATE INDEX "__pages_v_khero_v_window_sidebar_order_idx" ON "__pages_v_khero_v_window_sidebar" USING btree ("_order");
  CREATE INDEX "__pages_v_khero_v_window_sidebar_parent_id_idx" ON "__pages_v_khero_v_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_khero_v_window_sidebar_locale_idx" ON "__pages_v_khero_v_window_sidebar" USING btree ("_locale");
  CREATE INDEX "__pages_v_khero_v_window_tabs_order_idx" ON "__pages_v_khero_v_window_tabs" USING btree ("_order");
  CREATE INDEX "__pages_v_khero_v_window_tabs_parent_id_idx" ON "__pages_v_khero_v_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_khero_v_window_tabs_locale_idx" ON "__pages_v_khero_v_window_tabs" USING btree ("_locale");
  CREATE INDEX "__pages_v_khero_v_window_rows_order_idx" ON "__pages_v_khero_v_window_rows" USING btree ("_order");
  CREATE INDEX "__pages_v_khero_v_window_rows_parent_id_idx" ON "__pages_v_khero_v_window_rows" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_khero_v_window_rows_locale_idx" ON "__pages_v_khero_v_window_rows" USING btree ("_locale");
  CREATE INDEX "__pages_v_khero_v_card_lines_order_idx" ON "__pages_v_khero_v_card_lines" USING btree ("_order");
  CREATE INDEX "__pages_v_khero_v_card_lines_parent_id_idx" ON "__pages_v_khero_v_card_lines" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_khero_v_card_lines_locale_idx" ON "__pages_v_khero_v_card_lines" USING btree ("_locale");
  CREATE INDEX "__pages_v_khero_v_order_idx" ON "__pages_v_khero_v" USING btree ("_order");
  CREATE INDEX "__pages_v_khero_v_parent_id_idx" ON "__pages_v_khero_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_khero_v_path_idx" ON "__pages_v_khero_v" USING btree ("_path");
  CREATE INDEX "__pages_v_khero_v_locale_idx" ON "__pages_v_khero_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_kstate_v_order_idx" ON "__pages_v_kstate_v" USING btree ("_order");
  CREATE INDEX "__pages_v_kstate_v_parent_id_idx" ON "__pages_v_kstate_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kstate_v_path_idx" ON "__pages_v_kstate_v" USING btree ("_path");
  CREATE INDEX "__pages_v_kstate_v_locale_idx" ON "__pages_v_kstate_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_kapp_v_list_sidebar_order_idx" ON "__pages_v_kapp_v_list_sidebar" USING btree ("_order");
  CREATE INDEX "__pages_v_kapp_v_list_sidebar_parent_id_idx" ON "__pages_v_kapp_v_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kapp_v_list_sidebar_locale_idx" ON "__pages_v_kapp_v_list_sidebar" USING btree ("_locale");
  CREATE INDEX "__pages_v_kapp_v_list_tabs_order_idx" ON "__pages_v_kapp_v_list_tabs" USING btree ("_order");
  CREATE INDEX "__pages_v_kapp_v_list_tabs_parent_id_idx" ON "__pages_v_kapp_v_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kapp_v_list_tabs_locale_idx" ON "__pages_v_kapp_v_list_tabs" USING btree ("_locale");
  CREATE INDEX "__pages_v_kapp_v_list_rows_order_idx" ON "__pages_v_kapp_v_list_rows" USING btree ("_order");
  CREATE INDEX "__pages_v_kapp_v_list_rows_parent_id_idx" ON "__pages_v_kapp_v_list_rows" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kapp_v_list_rows_locale_idx" ON "__pages_v_kapp_v_list_rows" USING btree ("_locale");
  CREATE INDEX "__pages_v_kapp_v_open_fields_order_idx" ON "__pages_v_kapp_v_open_fields" USING btree ("_order");
  CREATE INDEX "__pages_v_kapp_v_open_fields_parent_id_idx" ON "__pages_v_kapp_v_open_fields" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kapp_v_open_fields_locale_idx" ON "__pages_v_kapp_v_open_fields" USING btree ("_locale");
  CREATE INDEX "__pages_v_kapp_v_open_steps_order_idx" ON "__pages_v_kapp_v_open_steps" USING btree ("_order");
  CREATE INDEX "__pages_v_kapp_v_open_steps_parent_id_idx" ON "__pages_v_kapp_v_open_steps" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kapp_v_open_steps_locale_idx" ON "__pages_v_kapp_v_open_steps" USING btree ("_locale");
  CREATE INDEX "__pages_v_kapp_v_order_idx" ON "__pages_v_kapp_v" USING btree ("_order");
  CREATE INDEX "__pages_v_kapp_v_parent_id_idx" ON "__pages_v_kapp_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kapp_v_path_idx" ON "__pages_v_kapp_v" USING btree ("_path");
  CREATE INDEX "__pages_v_kapp_v_locale_idx" ON "__pages_v_kapp_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_kfeat_v_cards_items_order_idx" ON "__pages_v_kfeat_v_cards_items" USING btree ("_order");
  CREATE INDEX "__pages_v_kfeat_v_cards_items_parent_id_idx" ON "__pages_v_kfeat_v_cards_items" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kfeat_v_cards_items_locale_idx" ON "__pages_v_kfeat_v_cards_items" USING btree ("_locale");
  CREATE INDEX "__pages_v_kfeat_v_cards_order_idx" ON "__pages_v_kfeat_v_cards" USING btree ("_order");
  CREATE INDEX "__pages_v_kfeat_v_cards_parent_id_idx" ON "__pages_v_kfeat_v_cards" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kfeat_v_cards_locale_idx" ON "__pages_v_kfeat_v_cards" USING btree ("_locale");
  CREATE INDEX "__pages_v_kfeat_v_order_idx" ON "__pages_v_kfeat_v" USING btree ("_order");
  CREATE INDEX "__pages_v_kfeat_v_parent_id_idx" ON "__pages_v_kfeat_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kfeat_v_path_idx" ON "__pages_v_kfeat_v" USING btree ("_path");
  CREATE INDEX "__pages_v_kfeat_v_locale_idx" ON "__pages_v_kfeat_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_klife_v_tabs_order_idx" ON "__pages_v_klife_v_tabs" USING btree ("_order");
  CREATE INDEX "__pages_v_klife_v_tabs_parent_id_idx" ON "__pages_v_klife_v_tabs" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_klife_v_tabs_locale_idx" ON "__pages_v_klife_v_tabs" USING btree ("_locale");
  CREATE INDEX "__pages_v_klife_v_order_idx" ON "__pages_v_klife_v" USING btree ("_order");
  CREATE INDEX "__pages_v_klife_v_parent_id_idx" ON "__pages_v_klife_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_klife_v_path_idx" ON "__pages_v_klife_v" USING btree ("_path");
  CREATE INDEX "__pages_v_klife_v_locale_idx" ON "__pages_v_klife_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_ksteps_v_steps_order_idx" ON "__pages_v_ksteps_v_steps" USING btree ("_order");
  CREATE INDEX "__pages_v_ksteps_v_steps_parent_id_idx" ON "__pages_v_ksteps_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_ksteps_v_steps_locale_idx" ON "__pages_v_ksteps_v_steps" USING btree ("_locale");
  CREATE INDEX "__pages_v_ksteps_v_order_idx" ON "__pages_v_ksteps_v" USING btree ("_order");
  CREATE INDEX "__pages_v_ksteps_v_parent_id_idx" ON "__pages_v_ksteps_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_ksteps_v_path_idx" ON "__pages_v_ksteps_v" USING btree ("_path");
  CREATE INDEX "__pages_v_ksteps_v_locale_idx" ON "__pages_v_ksteps_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_klist_v_order_idx" ON "__pages_v_klist_v" USING btree ("_order");
  CREATE INDEX "__pages_v_klist_v_parent_id_idx" ON "__pages_v_klist_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_klist_v_path_idx" ON "__pages_v_klist_v" USING btree ("_path");
  CREATE INDEX "__pages_v_klist_v_locale_idx" ON "__pages_v_klist_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_ksplit_v_facts_order_idx" ON "__pages_v_ksplit_v_facts" USING btree ("_order");
  CREATE INDEX "__pages_v_ksplit_v_facts_parent_id_idx" ON "__pages_v_ksplit_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_ksplit_v_facts_locale_idx" ON "__pages_v_ksplit_v_facts" USING btree ("_locale");
  CREATE INDEX "__pages_v_ksplit_v_order_idx" ON "__pages_v_ksplit_v" USING btree ("_order");
  CREATE INDEX "__pages_v_ksplit_v_parent_id_idx" ON "__pages_v_ksplit_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_ksplit_v_path_idx" ON "__pages_v_ksplit_v" USING btree ("_path");
  CREATE INDEX "__pages_v_ksplit_v_locale_idx" ON "__pages_v_ksplit_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_kfaq_v_items_order_idx" ON "__pages_v_kfaq_v_items" USING btree ("_order");
  CREATE INDEX "__pages_v_kfaq_v_items_parent_id_idx" ON "__pages_v_kfaq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kfaq_v_items_locale_idx" ON "__pages_v_kfaq_v_items" USING btree ("_locale");
  CREATE INDEX "__pages_v_kfaq_v_order_idx" ON "__pages_v_kfaq_v" USING btree ("_order");
  CREATE INDEX "__pages_v_kfaq_v_parent_id_idx" ON "__pages_v_kfaq_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_kfaq_v_path_idx" ON "__pages_v_kfaq_v" USING btree ("_path");
  CREATE INDEX "__pages_v_kfaq_v_locale_idx" ON "__pages_v_kfaq_v" USING btree ("_locale");
  CREATE INDEX "services_khero_window_sidebar_order_idx" ON "services_khero_window_sidebar" USING btree ("_order");
  CREATE INDEX "services_khero_window_sidebar_parent_id_idx" ON "services_khero_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "services_khero_window_sidebar_locale_idx" ON "services_khero_window_sidebar" USING btree ("_locale");
  CREATE INDEX "services_khero_window_tabs_order_idx" ON "services_khero_window_tabs" USING btree ("_order");
  CREATE INDEX "services_khero_window_tabs_parent_id_idx" ON "services_khero_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "services_khero_window_tabs_locale_idx" ON "services_khero_window_tabs" USING btree ("_locale");
  CREATE INDEX "services_khero_window_rows_order_idx" ON "services_khero_window_rows" USING btree ("_order");
  CREATE INDEX "services_khero_window_rows_parent_id_idx" ON "services_khero_window_rows" USING btree ("_parent_id");
  CREATE INDEX "services_khero_window_rows_locale_idx" ON "services_khero_window_rows" USING btree ("_locale");
  CREATE INDEX "services_khero_card_lines_order_idx" ON "services_khero_card_lines" USING btree ("_order");
  CREATE INDEX "services_khero_card_lines_parent_id_idx" ON "services_khero_card_lines" USING btree ("_parent_id");
  CREATE INDEX "services_khero_card_lines_locale_idx" ON "services_khero_card_lines" USING btree ("_locale");
  CREATE INDEX "services_khero_order_idx" ON "services_khero" USING btree ("_order");
  CREATE INDEX "services_khero_parent_id_idx" ON "services_khero" USING btree ("_parent_id");
  CREATE INDEX "services_khero_path_idx" ON "services_khero" USING btree ("_path");
  CREATE INDEX "services_khero_locale_idx" ON "services_khero" USING btree ("_locale");
  CREATE INDEX "services_kstate_order_idx" ON "services_kstate" USING btree ("_order");
  CREATE INDEX "services_kstate_parent_id_idx" ON "services_kstate" USING btree ("_parent_id");
  CREATE INDEX "services_kstate_path_idx" ON "services_kstate" USING btree ("_path");
  CREATE INDEX "services_kstate_locale_idx" ON "services_kstate" USING btree ("_locale");
  CREATE INDEX "services_kapp_list_sidebar_order_idx" ON "services_kapp_list_sidebar" USING btree ("_order");
  CREATE INDEX "services_kapp_list_sidebar_parent_id_idx" ON "services_kapp_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "services_kapp_list_sidebar_locale_idx" ON "services_kapp_list_sidebar" USING btree ("_locale");
  CREATE INDEX "services_kapp_list_tabs_order_idx" ON "services_kapp_list_tabs" USING btree ("_order");
  CREATE INDEX "services_kapp_list_tabs_parent_id_idx" ON "services_kapp_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "services_kapp_list_tabs_locale_idx" ON "services_kapp_list_tabs" USING btree ("_locale");
  CREATE INDEX "services_kapp_list_rows_order_idx" ON "services_kapp_list_rows" USING btree ("_order");
  CREATE INDEX "services_kapp_list_rows_parent_id_idx" ON "services_kapp_list_rows" USING btree ("_parent_id");
  CREATE INDEX "services_kapp_list_rows_locale_idx" ON "services_kapp_list_rows" USING btree ("_locale");
  CREATE INDEX "services_kapp_open_fields_order_idx" ON "services_kapp_open_fields" USING btree ("_order");
  CREATE INDEX "services_kapp_open_fields_parent_id_idx" ON "services_kapp_open_fields" USING btree ("_parent_id");
  CREATE INDEX "services_kapp_open_fields_locale_idx" ON "services_kapp_open_fields" USING btree ("_locale");
  CREATE INDEX "services_kapp_open_steps_order_idx" ON "services_kapp_open_steps" USING btree ("_order");
  CREATE INDEX "services_kapp_open_steps_parent_id_idx" ON "services_kapp_open_steps" USING btree ("_parent_id");
  CREATE INDEX "services_kapp_open_steps_locale_idx" ON "services_kapp_open_steps" USING btree ("_locale");
  CREATE INDEX "services_kapp_order_idx" ON "services_kapp" USING btree ("_order");
  CREATE INDEX "services_kapp_parent_id_idx" ON "services_kapp" USING btree ("_parent_id");
  CREATE INDEX "services_kapp_path_idx" ON "services_kapp" USING btree ("_path");
  CREATE INDEX "services_kapp_locale_idx" ON "services_kapp" USING btree ("_locale");
  CREATE INDEX "services_kfeat_cards_items_order_idx" ON "services_kfeat_cards_items" USING btree ("_order");
  CREATE INDEX "services_kfeat_cards_items_parent_id_idx" ON "services_kfeat_cards_items" USING btree ("_parent_id");
  CREATE INDEX "services_kfeat_cards_items_locale_idx" ON "services_kfeat_cards_items" USING btree ("_locale");
  CREATE INDEX "services_kfeat_cards_order_idx" ON "services_kfeat_cards" USING btree ("_order");
  CREATE INDEX "services_kfeat_cards_parent_id_idx" ON "services_kfeat_cards" USING btree ("_parent_id");
  CREATE INDEX "services_kfeat_cards_locale_idx" ON "services_kfeat_cards" USING btree ("_locale");
  CREATE INDEX "services_kfeat_order_idx" ON "services_kfeat" USING btree ("_order");
  CREATE INDEX "services_kfeat_parent_id_idx" ON "services_kfeat" USING btree ("_parent_id");
  CREATE INDEX "services_kfeat_path_idx" ON "services_kfeat" USING btree ("_path");
  CREATE INDEX "services_kfeat_locale_idx" ON "services_kfeat" USING btree ("_locale");
  CREATE INDEX "services_klife_tabs_order_idx" ON "services_klife_tabs" USING btree ("_order");
  CREATE INDEX "services_klife_tabs_parent_id_idx" ON "services_klife_tabs" USING btree ("_parent_id");
  CREATE INDEX "services_klife_tabs_locale_idx" ON "services_klife_tabs" USING btree ("_locale");
  CREATE INDEX "services_klife_order_idx" ON "services_klife" USING btree ("_order");
  CREATE INDEX "services_klife_parent_id_idx" ON "services_klife" USING btree ("_parent_id");
  CREATE INDEX "services_klife_path_idx" ON "services_klife" USING btree ("_path");
  CREATE INDEX "services_klife_locale_idx" ON "services_klife" USING btree ("_locale");
  CREATE INDEX "services_ksteps_steps_order_idx" ON "services_ksteps_steps" USING btree ("_order");
  CREATE INDEX "services_ksteps_steps_parent_id_idx" ON "services_ksteps_steps" USING btree ("_parent_id");
  CREATE INDEX "services_ksteps_steps_locale_idx" ON "services_ksteps_steps" USING btree ("_locale");
  CREATE INDEX "services_ksteps_order_idx" ON "services_ksteps" USING btree ("_order");
  CREATE INDEX "services_ksteps_parent_id_idx" ON "services_ksteps" USING btree ("_parent_id");
  CREATE INDEX "services_ksteps_path_idx" ON "services_ksteps" USING btree ("_path");
  CREATE INDEX "services_ksteps_locale_idx" ON "services_ksteps" USING btree ("_locale");
  CREATE INDEX "services_klist_order_idx" ON "services_klist" USING btree ("_order");
  CREATE INDEX "services_klist_parent_id_idx" ON "services_klist" USING btree ("_parent_id");
  CREATE INDEX "services_klist_path_idx" ON "services_klist" USING btree ("_path");
  CREATE INDEX "services_klist_locale_idx" ON "services_klist" USING btree ("_locale");
  CREATE INDEX "services_ksplit_facts_order_idx" ON "services_ksplit_facts" USING btree ("_order");
  CREATE INDEX "services_ksplit_facts_parent_id_idx" ON "services_ksplit_facts" USING btree ("_parent_id");
  CREATE INDEX "services_ksplit_facts_locale_idx" ON "services_ksplit_facts" USING btree ("_locale");
  CREATE INDEX "services_ksplit_order_idx" ON "services_ksplit" USING btree ("_order");
  CREATE INDEX "services_ksplit_parent_id_idx" ON "services_ksplit" USING btree ("_parent_id");
  CREATE INDEX "services_ksplit_path_idx" ON "services_ksplit" USING btree ("_path");
  CREATE INDEX "services_ksplit_locale_idx" ON "services_ksplit" USING btree ("_locale");
  CREATE INDEX "services_kfaq_items_order_idx" ON "services_kfaq_items" USING btree ("_order");
  CREATE INDEX "services_kfaq_items_parent_id_idx" ON "services_kfaq_items" USING btree ("_parent_id");
  CREATE INDEX "services_kfaq_items_locale_idx" ON "services_kfaq_items" USING btree ("_locale");
  CREATE INDEX "services_kfaq_order_idx" ON "services_kfaq" USING btree ("_order");
  CREATE INDEX "services_kfaq_parent_id_idx" ON "services_kfaq" USING btree ("_parent_id");
  CREATE INDEX "services_kfaq_path_idx" ON "services_kfaq" USING btree ("_path");
  CREATE INDEX "services_kfaq_locale_idx" ON "services_kfaq" USING btree ("_locale");
  CREATE INDEX "__services_v_khero_v_window_sidebar_order_idx" ON "__services_v_khero_v_window_sidebar" USING btree ("_order");
  CREATE INDEX "__services_v_khero_v_window_sidebar_parent_id_idx" ON "__services_v_khero_v_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__services_v_khero_v_window_sidebar_locale_idx" ON "__services_v_khero_v_window_sidebar" USING btree ("_locale");
  CREATE INDEX "__services_v_khero_v_window_tabs_order_idx" ON "__services_v_khero_v_window_tabs" USING btree ("_order");
  CREATE INDEX "__services_v_khero_v_window_tabs_parent_id_idx" ON "__services_v_khero_v_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "__services_v_khero_v_window_tabs_locale_idx" ON "__services_v_khero_v_window_tabs" USING btree ("_locale");
  CREATE INDEX "__services_v_khero_v_window_rows_order_idx" ON "__services_v_khero_v_window_rows" USING btree ("_order");
  CREATE INDEX "__services_v_khero_v_window_rows_parent_id_idx" ON "__services_v_khero_v_window_rows" USING btree ("_parent_id");
  CREATE INDEX "__services_v_khero_v_window_rows_locale_idx" ON "__services_v_khero_v_window_rows" USING btree ("_locale");
  CREATE INDEX "__services_v_khero_v_card_lines_order_idx" ON "__services_v_khero_v_card_lines" USING btree ("_order");
  CREATE INDEX "__services_v_khero_v_card_lines_parent_id_idx" ON "__services_v_khero_v_card_lines" USING btree ("_parent_id");
  CREATE INDEX "__services_v_khero_v_card_lines_locale_idx" ON "__services_v_khero_v_card_lines" USING btree ("_locale");
  CREATE INDEX "__services_v_khero_v_order_idx" ON "__services_v_khero_v" USING btree ("_order");
  CREATE INDEX "__services_v_khero_v_parent_id_idx" ON "__services_v_khero_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_khero_v_path_idx" ON "__services_v_khero_v" USING btree ("_path");
  CREATE INDEX "__services_v_khero_v_locale_idx" ON "__services_v_khero_v" USING btree ("_locale");
  CREATE INDEX "__services_v_kstate_v_order_idx" ON "__services_v_kstate_v" USING btree ("_order");
  CREATE INDEX "__services_v_kstate_v_parent_id_idx" ON "__services_v_kstate_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kstate_v_path_idx" ON "__services_v_kstate_v" USING btree ("_path");
  CREATE INDEX "__services_v_kstate_v_locale_idx" ON "__services_v_kstate_v" USING btree ("_locale");
  CREATE INDEX "__services_v_kapp_v_list_sidebar_order_idx" ON "__services_v_kapp_v_list_sidebar" USING btree ("_order");
  CREATE INDEX "__services_v_kapp_v_list_sidebar_parent_id_idx" ON "__services_v_kapp_v_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kapp_v_list_sidebar_locale_idx" ON "__services_v_kapp_v_list_sidebar" USING btree ("_locale");
  CREATE INDEX "__services_v_kapp_v_list_tabs_order_idx" ON "__services_v_kapp_v_list_tabs" USING btree ("_order");
  CREATE INDEX "__services_v_kapp_v_list_tabs_parent_id_idx" ON "__services_v_kapp_v_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kapp_v_list_tabs_locale_idx" ON "__services_v_kapp_v_list_tabs" USING btree ("_locale");
  CREATE INDEX "__services_v_kapp_v_list_rows_order_idx" ON "__services_v_kapp_v_list_rows" USING btree ("_order");
  CREATE INDEX "__services_v_kapp_v_list_rows_parent_id_idx" ON "__services_v_kapp_v_list_rows" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kapp_v_list_rows_locale_idx" ON "__services_v_kapp_v_list_rows" USING btree ("_locale");
  CREATE INDEX "__services_v_kapp_v_open_fields_order_idx" ON "__services_v_kapp_v_open_fields" USING btree ("_order");
  CREATE INDEX "__services_v_kapp_v_open_fields_parent_id_idx" ON "__services_v_kapp_v_open_fields" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kapp_v_open_fields_locale_idx" ON "__services_v_kapp_v_open_fields" USING btree ("_locale");
  CREATE INDEX "__services_v_kapp_v_open_steps_order_idx" ON "__services_v_kapp_v_open_steps" USING btree ("_order");
  CREATE INDEX "__services_v_kapp_v_open_steps_parent_id_idx" ON "__services_v_kapp_v_open_steps" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kapp_v_open_steps_locale_idx" ON "__services_v_kapp_v_open_steps" USING btree ("_locale");
  CREATE INDEX "__services_v_kapp_v_order_idx" ON "__services_v_kapp_v" USING btree ("_order");
  CREATE INDEX "__services_v_kapp_v_parent_id_idx" ON "__services_v_kapp_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kapp_v_path_idx" ON "__services_v_kapp_v" USING btree ("_path");
  CREATE INDEX "__services_v_kapp_v_locale_idx" ON "__services_v_kapp_v" USING btree ("_locale");
  CREATE INDEX "__services_v_kfeat_v_cards_items_order_idx" ON "__services_v_kfeat_v_cards_items" USING btree ("_order");
  CREATE INDEX "__services_v_kfeat_v_cards_items_parent_id_idx" ON "__services_v_kfeat_v_cards_items" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kfeat_v_cards_items_locale_idx" ON "__services_v_kfeat_v_cards_items" USING btree ("_locale");
  CREATE INDEX "__services_v_kfeat_v_cards_order_idx" ON "__services_v_kfeat_v_cards" USING btree ("_order");
  CREATE INDEX "__services_v_kfeat_v_cards_parent_id_idx" ON "__services_v_kfeat_v_cards" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kfeat_v_cards_locale_idx" ON "__services_v_kfeat_v_cards" USING btree ("_locale");
  CREATE INDEX "__services_v_kfeat_v_order_idx" ON "__services_v_kfeat_v" USING btree ("_order");
  CREATE INDEX "__services_v_kfeat_v_parent_id_idx" ON "__services_v_kfeat_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kfeat_v_path_idx" ON "__services_v_kfeat_v" USING btree ("_path");
  CREATE INDEX "__services_v_kfeat_v_locale_idx" ON "__services_v_kfeat_v" USING btree ("_locale");
  CREATE INDEX "__services_v_klife_v_tabs_order_idx" ON "__services_v_klife_v_tabs" USING btree ("_order");
  CREATE INDEX "__services_v_klife_v_tabs_parent_id_idx" ON "__services_v_klife_v_tabs" USING btree ("_parent_id");
  CREATE INDEX "__services_v_klife_v_tabs_locale_idx" ON "__services_v_klife_v_tabs" USING btree ("_locale");
  CREATE INDEX "__services_v_klife_v_order_idx" ON "__services_v_klife_v" USING btree ("_order");
  CREATE INDEX "__services_v_klife_v_parent_id_idx" ON "__services_v_klife_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_klife_v_path_idx" ON "__services_v_klife_v" USING btree ("_path");
  CREATE INDEX "__services_v_klife_v_locale_idx" ON "__services_v_klife_v" USING btree ("_locale");
  CREATE INDEX "__services_v_ksteps_v_steps_order_idx" ON "__services_v_ksteps_v_steps" USING btree ("_order");
  CREATE INDEX "__services_v_ksteps_v_steps_parent_id_idx" ON "__services_v_ksteps_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__services_v_ksteps_v_steps_locale_idx" ON "__services_v_ksteps_v_steps" USING btree ("_locale");
  CREATE INDEX "__services_v_ksteps_v_order_idx" ON "__services_v_ksteps_v" USING btree ("_order");
  CREATE INDEX "__services_v_ksteps_v_parent_id_idx" ON "__services_v_ksteps_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_ksteps_v_path_idx" ON "__services_v_ksteps_v" USING btree ("_path");
  CREATE INDEX "__services_v_ksteps_v_locale_idx" ON "__services_v_ksteps_v" USING btree ("_locale");
  CREATE INDEX "__services_v_klist_v_order_idx" ON "__services_v_klist_v" USING btree ("_order");
  CREATE INDEX "__services_v_klist_v_parent_id_idx" ON "__services_v_klist_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_klist_v_path_idx" ON "__services_v_klist_v" USING btree ("_path");
  CREATE INDEX "__services_v_klist_v_locale_idx" ON "__services_v_klist_v" USING btree ("_locale");
  CREATE INDEX "__services_v_ksplit_v_facts_order_idx" ON "__services_v_ksplit_v_facts" USING btree ("_order");
  CREATE INDEX "__services_v_ksplit_v_facts_parent_id_idx" ON "__services_v_ksplit_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__services_v_ksplit_v_facts_locale_idx" ON "__services_v_ksplit_v_facts" USING btree ("_locale");
  CREATE INDEX "__services_v_ksplit_v_order_idx" ON "__services_v_ksplit_v" USING btree ("_order");
  CREATE INDEX "__services_v_ksplit_v_parent_id_idx" ON "__services_v_ksplit_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_ksplit_v_path_idx" ON "__services_v_ksplit_v" USING btree ("_path");
  CREATE INDEX "__services_v_ksplit_v_locale_idx" ON "__services_v_ksplit_v" USING btree ("_locale");
  CREATE INDEX "__services_v_kfaq_v_items_order_idx" ON "__services_v_kfaq_v_items" USING btree ("_order");
  CREATE INDEX "__services_v_kfaq_v_items_parent_id_idx" ON "__services_v_kfaq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kfaq_v_items_locale_idx" ON "__services_v_kfaq_v_items" USING btree ("_locale");
  CREATE INDEX "__services_v_kfaq_v_order_idx" ON "__services_v_kfaq_v" USING btree ("_order");
  CREATE INDEX "__services_v_kfaq_v_parent_id_idx" ON "__services_v_kfaq_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_kfaq_v_path_idx" ON "__services_v_kfaq_v" USING btree ("_path");
  CREATE INDEX "__services_v_kfaq_v_locale_idx" ON "__services_v_kfaq_v" USING btree ("_locale");
  CREATE INDEX "platforms_khero_window_sidebar_order_idx" ON "platforms_khero_window_sidebar" USING btree ("_order");
  CREATE INDEX "platforms_khero_window_sidebar_parent_id_idx" ON "platforms_khero_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "platforms_khero_window_sidebar_locale_idx" ON "platforms_khero_window_sidebar" USING btree ("_locale");
  CREATE INDEX "platforms_khero_window_tabs_order_idx" ON "platforms_khero_window_tabs" USING btree ("_order");
  CREATE INDEX "platforms_khero_window_tabs_parent_id_idx" ON "platforms_khero_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "platforms_khero_window_tabs_locale_idx" ON "platforms_khero_window_tabs" USING btree ("_locale");
  CREATE INDEX "platforms_khero_window_rows_order_idx" ON "platforms_khero_window_rows" USING btree ("_order");
  CREATE INDEX "platforms_khero_window_rows_parent_id_idx" ON "platforms_khero_window_rows" USING btree ("_parent_id");
  CREATE INDEX "platforms_khero_window_rows_locale_idx" ON "platforms_khero_window_rows" USING btree ("_locale");
  CREATE INDEX "platforms_khero_card_lines_order_idx" ON "platforms_khero_card_lines" USING btree ("_order");
  CREATE INDEX "platforms_khero_card_lines_parent_id_idx" ON "platforms_khero_card_lines" USING btree ("_parent_id");
  CREATE INDEX "platforms_khero_card_lines_locale_idx" ON "platforms_khero_card_lines" USING btree ("_locale");
  CREATE INDEX "platforms_khero_order_idx" ON "platforms_khero" USING btree ("_order");
  CREATE INDEX "platforms_khero_parent_id_idx" ON "platforms_khero" USING btree ("_parent_id");
  CREATE INDEX "platforms_khero_path_idx" ON "platforms_khero" USING btree ("_path");
  CREATE INDEX "platforms_khero_locale_idx" ON "platforms_khero" USING btree ("_locale");
  CREATE INDEX "platforms_kstate_order_idx" ON "platforms_kstate" USING btree ("_order");
  CREATE INDEX "platforms_kstate_parent_id_idx" ON "platforms_kstate" USING btree ("_parent_id");
  CREATE INDEX "platforms_kstate_path_idx" ON "platforms_kstate" USING btree ("_path");
  CREATE INDEX "platforms_kstate_locale_idx" ON "platforms_kstate" USING btree ("_locale");
  CREATE INDEX "platforms_kapp_list_sidebar_order_idx" ON "platforms_kapp_list_sidebar" USING btree ("_order");
  CREATE INDEX "platforms_kapp_list_sidebar_parent_id_idx" ON "platforms_kapp_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "platforms_kapp_list_sidebar_locale_idx" ON "platforms_kapp_list_sidebar" USING btree ("_locale");
  CREATE INDEX "platforms_kapp_list_tabs_order_idx" ON "platforms_kapp_list_tabs" USING btree ("_order");
  CREATE INDEX "platforms_kapp_list_tabs_parent_id_idx" ON "platforms_kapp_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "platforms_kapp_list_tabs_locale_idx" ON "platforms_kapp_list_tabs" USING btree ("_locale");
  CREATE INDEX "platforms_kapp_list_rows_order_idx" ON "platforms_kapp_list_rows" USING btree ("_order");
  CREATE INDEX "platforms_kapp_list_rows_parent_id_idx" ON "platforms_kapp_list_rows" USING btree ("_parent_id");
  CREATE INDEX "platforms_kapp_list_rows_locale_idx" ON "platforms_kapp_list_rows" USING btree ("_locale");
  CREATE INDEX "platforms_kapp_open_fields_order_idx" ON "platforms_kapp_open_fields" USING btree ("_order");
  CREATE INDEX "platforms_kapp_open_fields_parent_id_idx" ON "platforms_kapp_open_fields" USING btree ("_parent_id");
  CREATE INDEX "platforms_kapp_open_fields_locale_idx" ON "platforms_kapp_open_fields" USING btree ("_locale");
  CREATE INDEX "platforms_kapp_open_steps_order_idx" ON "platforms_kapp_open_steps" USING btree ("_order");
  CREATE INDEX "platforms_kapp_open_steps_parent_id_idx" ON "platforms_kapp_open_steps" USING btree ("_parent_id");
  CREATE INDEX "platforms_kapp_open_steps_locale_idx" ON "platforms_kapp_open_steps" USING btree ("_locale");
  CREATE INDEX "platforms_kapp_order_idx" ON "platforms_kapp" USING btree ("_order");
  CREATE INDEX "platforms_kapp_parent_id_idx" ON "platforms_kapp" USING btree ("_parent_id");
  CREATE INDEX "platforms_kapp_path_idx" ON "platforms_kapp" USING btree ("_path");
  CREATE INDEX "platforms_kapp_locale_idx" ON "platforms_kapp" USING btree ("_locale");
  CREATE INDEX "platforms_kfeat_cards_items_order_idx" ON "platforms_kfeat_cards_items" USING btree ("_order");
  CREATE INDEX "platforms_kfeat_cards_items_parent_id_idx" ON "platforms_kfeat_cards_items" USING btree ("_parent_id");
  CREATE INDEX "platforms_kfeat_cards_items_locale_idx" ON "platforms_kfeat_cards_items" USING btree ("_locale");
  CREATE INDEX "platforms_kfeat_cards_order_idx" ON "platforms_kfeat_cards" USING btree ("_order");
  CREATE INDEX "platforms_kfeat_cards_parent_id_idx" ON "platforms_kfeat_cards" USING btree ("_parent_id");
  CREATE INDEX "platforms_kfeat_cards_locale_idx" ON "platforms_kfeat_cards" USING btree ("_locale");
  CREATE INDEX "platforms_kfeat_order_idx" ON "platforms_kfeat" USING btree ("_order");
  CREATE INDEX "platforms_kfeat_parent_id_idx" ON "platforms_kfeat" USING btree ("_parent_id");
  CREATE INDEX "platforms_kfeat_path_idx" ON "platforms_kfeat" USING btree ("_path");
  CREATE INDEX "platforms_kfeat_locale_idx" ON "platforms_kfeat" USING btree ("_locale");
  CREATE INDEX "platforms_klife_tabs_order_idx" ON "platforms_klife_tabs" USING btree ("_order");
  CREATE INDEX "platforms_klife_tabs_parent_id_idx" ON "platforms_klife_tabs" USING btree ("_parent_id");
  CREATE INDEX "platforms_klife_tabs_locale_idx" ON "platforms_klife_tabs" USING btree ("_locale");
  CREATE INDEX "platforms_klife_order_idx" ON "platforms_klife" USING btree ("_order");
  CREATE INDEX "platforms_klife_parent_id_idx" ON "platforms_klife" USING btree ("_parent_id");
  CREATE INDEX "platforms_klife_path_idx" ON "platforms_klife" USING btree ("_path");
  CREATE INDEX "platforms_klife_locale_idx" ON "platforms_klife" USING btree ("_locale");
  CREATE INDEX "platforms_ksteps_steps_order_idx" ON "platforms_ksteps_steps" USING btree ("_order");
  CREATE INDEX "platforms_ksteps_steps_parent_id_idx" ON "platforms_ksteps_steps" USING btree ("_parent_id");
  CREATE INDEX "platforms_ksteps_steps_locale_idx" ON "platforms_ksteps_steps" USING btree ("_locale");
  CREATE INDEX "platforms_ksteps_order_idx" ON "platforms_ksteps" USING btree ("_order");
  CREATE INDEX "platforms_ksteps_parent_id_idx" ON "platforms_ksteps" USING btree ("_parent_id");
  CREATE INDEX "platforms_ksteps_path_idx" ON "platforms_ksteps" USING btree ("_path");
  CREATE INDEX "platforms_ksteps_locale_idx" ON "platforms_ksteps" USING btree ("_locale");
  CREATE INDEX "platforms_klist_order_idx" ON "platforms_klist" USING btree ("_order");
  CREATE INDEX "platforms_klist_parent_id_idx" ON "platforms_klist" USING btree ("_parent_id");
  CREATE INDEX "platforms_klist_path_idx" ON "platforms_klist" USING btree ("_path");
  CREATE INDEX "platforms_klist_locale_idx" ON "platforms_klist" USING btree ("_locale");
  CREATE INDEX "platforms_ksplit_facts_order_idx" ON "platforms_ksplit_facts" USING btree ("_order");
  CREATE INDEX "platforms_ksplit_facts_parent_id_idx" ON "platforms_ksplit_facts" USING btree ("_parent_id");
  CREATE INDEX "platforms_ksplit_facts_locale_idx" ON "platforms_ksplit_facts" USING btree ("_locale");
  CREATE INDEX "platforms_ksplit_order_idx" ON "platforms_ksplit" USING btree ("_order");
  CREATE INDEX "platforms_ksplit_parent_id_idx" ON "platforms_ksplit" USING btree ("_parent_id");
  CREATE INDEX "platforms_ksplit_path_idx" ON "platforms_ksplit" USING btree ("_path");
  CREATE INDEX "platforms_ksplit_locale_idx" ON "platforms_ksplit" USING btree ("_locale");
  CREATE INDEX "platforms_kfaq_items_order_idx" ON "platforms_kfaq_items" USING btree ("_order");
  CREATE INDEX "platforms_kfaq_items_parent_id_idx" ON "platforms_kfaq_items" USING btree ("_parent_id");
  CREATE INDEX "platforms_kfaq_items_locale_idx" ON "platforms_kfaq_items" USING btree ("_locale");
  CREATE INDEX "platforms_kfaq_order_idx" ON "platforms_kfaq" USING btree ("_order");
  CREATE INDEX "platforms_kfaq_parent_id_idx" ON "platforms_kfaq" USING btree ("_parent_id");
  CREATE INDEX "platforms_kfaq_path_idx" ON "platforms_kfaq" USING btree ("_path");
  CREATE INDEX "platforms_kfaq_locale_idx" ON "platforms_kfaq" USING btree ("_locale");
  CREATE INDEX "__platforms_v_khero_v_window_sidebar_order_idx" ON "__platforms_v_khero_v_window_sidebar" USING btree ("_order");
  CREATE INDEX "__platforms_v_khero_v_window_sidebar_parent_id_idx" ON "__platforms_v_khero_v_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_khero_v_window_sidebar_locale_idx" ON "__platforms_v_khero_v_window_sidebar" USING btree ("_locale");
  CREATE INDEX "__platforms_v_khero_v_window_tabs_order_idx" ON "__platforms_v_khero_v_window_tabs" USING btree ("_order");
  CREATE INDEX "__platforms_v_khero_v_window_tabs_parent_id_idx" ON "__platforms_v_khero_v_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_khero_v_window_tabs_locale_idx" ON "__platforms_v_khero_v_window_tabs" USING btree ("_locale");
  CREATE INDEX "__platforms_v_khero_v_window_rows_order_idx" ON "__platforms_v_khero_v_window_rows" USING btree ("_order");
  CREATE INDEX "__platforms_v_khero_v_window_rows_parent_id_idx" ON "__platforms_v_khero_v_window_rows" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_khero_v_window_rows_locale_idx" ON "__platforms_v_khero_v_window_rows" USING btree ("_locale");
  CREATE INDEX "__platforms_v_khero_v_card_lines_order_idx" ON "__platforms_v_khero_v_card_lines" USING btree ("_order");
  CREATE INDEX "__platforms_v_khero_v_card_lines_parent_id_idx" ON "__platforms_v_khero_v_card_lines" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_khero_v_card_lines_locale_idx" ON "__platforms_v_khero_v_card_lines" USING btree ("_locale");
  CREATE INDEX "__platforms_v_khero_v_order_idx" ON "__platforms_v_khero_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_khero_v_parent_id_idx" ON "__platforms_v_khero_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_khero_v_path_idx" ON "__platforms_v_khero_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_khero_v_locale_idx" ON "__platforms_v_khero_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kstate_v_order_idx" ON "__platforms_v_kstate_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_kstate_v_parent_id_idx" ON "__platforms_v_kstate_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kstate_v_path_idx" ON "__platforms_v_kstate_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_kstate_v_locale_idx" ON "__platforms_v_kstate_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kapp_v_list_sidebar_order_idx" ON "__platforms_v_kapp_v_list_sidebar" USING btree ("_order");
  CREATE INDEX "__platforms_v_kapp_v_list_sidebar_parent_id_idx" ON "__platforms_v_kapp_v_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kapp_v_list_sidebar_locale_idx" ON "__platforms_v_kapp_v_list_sidebar" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kapp_v_list_tabs_order_idx" ON "__platforms_v_kapp_v_list_tabs" USING btree ("_order");
  CREATE INDEX "__platforms_v_kapp_v_list_tabs_parent_id_idx" ON "__platforms_v_kapp_v_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kapp_v_list_tabs_locale_idx" ON "__platforms_v_kapp_v_list_tabs" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kapp_v_list_rows_order_idx" ON "__platforms_v_kapp_v_list_rows" USING btree ("_order");
  CREATE INDEX "__platforms_v_kapp_v_list_rows_parent_id_idx" ON "__platforms_v_kapp_v_list_rows" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kapp_v_list_rows_locale_idx" ON "__platforms_v_kapp_v_list_rows" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kapp_v_open_fields_order_idx" ON "__platforms_v_kapp_v_open_fields" USING btree ("_order");
  CREATE INDEX "__platforms_v_kapp_v_open_fields_parent_id_idx" ON "__platforms_v_kapp_v_open_fields" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kapp_v_open_fields_locale_idx" ON "__platforms_v_kapp_v_open_fields" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kapp_v_open_steps_order_idx" ON "__platforms_v_kapp_v_open_steps" USING btree ("_order");
  CREATE INDEX "__platforms_v_kapp_v_open_steps_parent_id_idx" ON "__platforms_v_kapp_v_open_steps" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kapp_v_open_steps_locale_idx" ON "__platforms_v_kapp_v_open_steps" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kapp_v_order_idx" ON "__platforms_v_kapp_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_kapp_v_parent_id_idx" ON "__platforms_v_kapp_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kapp_v_path_idx" ON "__platforms_v_kapp_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_kapp_v_locale_idx" ON "__platforms_v_kapp_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kfeat_v_cards_items_order_idx" ON "__platforms_v_kfeat_v_cards_items" USING btree ("_order");
  CREATE INDEX "__platforms_v_kfeat_v_cards_items_parent_id_idx" ON "__platforms_v_kfeat_v_cards_items" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kfeat_v_cards_items_locale_idx" ON "__platforms_v_kfeat_v_cards_items" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kfeat_v_cards_order_idx" ON "__platforms_v_kfeat_v_cards" USING btree ("_order");
  CREATE INDEX "__platforms_v_kfeat_v_cards_parent_id_idx" ON "__platforms_v_kfeat_v_cards" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kfeat_v_cards_locale_idx" ON "__platforms_v_kfeat_v_cards" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kfeat_v_order_idx" ON "__platforms_v_kfeat_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_kfeat_v_parent_id_idx" ON "__platforms_v_kfeat_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kfeat_v_path_idx" ON "__platforms_v_kfeat_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_kfeat_v_locale_idx" ON "__platforms_v_kfeat_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_klife_v_tabs_order_idx" ON "__platforms_v_klife_v_tabs" USING btree ("_order");
  CREATE INDEX "__platforms_v_klife_v_tabs_parent_id_idx" ON "__platforms_v_klife_v_tabs" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_klife_v_tabs_locale_idx" ON "__platforms_v_klife_v_tabs" USING btree ("_locale");
  CREATE INDEX "__platforms_v_klife_v_order_idx" ON "__platforms_v_klife_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_klife_v_parent_id_idx" ON "__platforms_v_klife_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_klife_v_path_idx" ON "__platforms_v_klife_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_klife_v_locale_idx" ON "__platforms_v_klife_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_ksteps_v_steps_order_idx" ON "__platforms_v_ksteps_v_steps" USING btree ("_order");
  CREATE INDEX "__platforms_v_ksteps_v_steps_parent_id_idx" ON "__platforms_v_ksteps_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_ksteps_v_steps_locale_idx" ON "__platforms_v_ksteps_v_steps" USING btree ("_locale");
  CREATE INDEX "__platforms_v_ksteps_v_order_idx" ON "__platforms_v_ksteps_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_ksteps_v_parent_id_idx" ON "__platforms_v_ksteps_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_ksteps_v_path_idx" ON "__platforms_v_ksteps_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_ksteps_v_locale_idx" ON "__platforms_v_ksteps_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_klist_v_order_idx" ON "__platforms_v_klist_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_klist_v_parent_id_idx" ON "__platforms_v_klist_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_klist_v_path_idx" ON "__platforms_v_klist_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_klist_v_locale_idx" ON "__platforms_v_klist_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_ksplit_v_facts_order_idx" ON "__platforms_v_ksplit_v_facts" USING btree ("_order");
  CREATE INDEX "__platforms_v_ksplit_v_facts_parent_id_idx" ON "__platforms_v_ksplit_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_ksplit_v_facts_locale_idx" ON "__platforms_v_ksplit_v_facts" USING btree ("_locale");
  CREATE INDEX "__platforms_v_ksplit_v_order_idx" ON "__platforms_v_ksplit_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_ksplit_v_parent_id_idx" ON "__platforms_v_ksplit_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_ksplit_v_path_idx" ON "__platforms_v_ksplit_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_ksplit_v_locale_idx" ON "__platforms_v_ksplit_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kfaq_v_items_order_idx" ON "__platforms_v_kfaq_v_items" USING btree ("_order");
  CREATE INDEX "__platforms_v_kfaq_v_items_parent_id_idx" ON "__platforms_v_kfaq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kfaq_v_items_locale_idx" ON "__platforms_v_kfaq_v_items" USING btree ("_locale");
  CREATE INDEX "__platforms_v_kfaq_v_order_idx" ON "__platforms_v_kfaq_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_kfaq_v_parent_id_idx" ON "__platforms_v_kfaq_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_kfaq_v_path_idx" ON "__platforms_v_kfaq_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_kfaq_v_locale_idx" ON "__platforms_v_kfaq_v" USING btree ("_locale");
  CREATE INDEX "odoo_services_khero_window_sidebar_order_idx" ON "odoo_services_khero_window_sidebar" USING btree ("_order");
  CREATE INDEX "odoo_services_khero_window_sidebar_parent_id_idx" ON "odoo_services_khero_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_khero_window_sidebar_locale_idx" ON "odoo_services_khero_window_sidebar" USING btree ("_locale");
  CREATE INDEX "odoo_services_khero_window_tabs_order_idx" ON "odoo_services_khero_window_tabs" USING btree ("_order");
  CREATE INDEX "odoo_services_khero_window_tabs_parent_id_idx" ON "odoo_services_khero_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_khero_window_tabs_locale_idx" ON "odoo_services_khero_window_tabs" USING btree ("_locale");
  CREATE INDEX "odoo_services_khero_window_rows_order_idx" ON "odoo_services_khero_window_rows" USING btree ("_order");
  CREATE INDEX "odoo_services_khero_window_rows_parent_id_idx" ON "odoo_services_khero_window_rows" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_khero_window_rows_locale_idx" ON "odoo_services_khero_window_rows" USING btree ("_locale");
  CREATE INDEX "odoo_services_khero_card_lines_order_idx" ON "odoo_services_khero_card_lines" USING btree ("_order");
  CREATE INDEX "odoo_services_khero_card_lines_parent_id_idx" ON "odoo_services_khero_card_lines" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_khero_card_lines_locale_idx" ON "odoo_services_khero_card_lines" USING btree ("_locale");
  CREATE INDEX "odoo_services_khero_order_idx" ON "odoo_services_khero" USING btree ("_order");
  CREATE INDEX "odoo_services_khero_parent_id_idx" ON "odoo_services_khero" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_khero_path_idx" ON "odoo_services_khero" USING btree ("_path");
  CREATE INDEX "odoo_services_khero_locale_idx" ON "odoo_services_khero" USING btree ("_locale");
  CREATE INDEX "odoo_services_kstate_order_idx" ON "odoo_services_kstate" USING btree ("_order");
  CREATE INDEX "odoo_services_kstate_parent_id_idx" ON "odoo_services_kstate" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kstate_path_idx" ON "odoo_services_kstate" USING btree ("_path");
  CREATE INDEX "odoo_services_kstate_locale_idx" ON "odoo_services_kstate" USING btree ("_locale");
  CREATE INDEX "odoo_services_kapp_list_sidebar_order_idx" ON "odoo_services_kapp_list_sidebar" USING btree ("_order");
  CREATE INDEX "odoo_services_kapp_list_sidebar_parent_id_idx" ON "odoo_services_kapp_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kapp_list_sidebar_locale_idx" ON "odoo_services_kapp_list_sidebar" USING btree ("_locale");
  CREATE INDEX "odoo_services_kapp_list_tabs_order_idx" ON "odoo_services_kapp_list_tabs" USING btree ("_order");
  CREATE INDEX "odoo_services_kapp_list_tabs_parent_id_idx" ON "odoo_services_kapp_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kapp_list_tabs_locale_idx" ON "odoo_services_kapp_list_tabs" USING btree ("_locale");
  CREATE INDEX "odoo_services_kapp_list_rows_order_idx" ON "odoo_services_kapp_list_rows" USING btree ("_order");
  CREATE INDEX "odoo_services_kapp_list_rows_parent_id_idx" ON "odoo_services_kapp_list_rows" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kapp_list_rows_locale_idx" ON "odoo_services_kapp_list_rows" USING btree ("_locale");
  CREATE INDEX "odoo_services_kapp_open_fields_order_idx" ON "odoo_services_kapp_open_fields" USING btree ("_order");
  CREATE INDEX "odoo_services_kapp_open_fields_parent_id_idx" ON "odoo_services_kapp_open_fields" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kapp_open_fields_locale_idx" ON "odoo_services_kapp_open_fields" USING btree ("_locale");
  CREATE INDEX "odoo_services_kapp_open_steps_order_idx" ON "odoo_services_kapp_open_steps" USING btree ("_order");
  CREATE INDEX "odoo_services_kapp_open_steps_parent_id_idx" ON "odoo_services_kapp_open_steps" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kapp_open_steps_locale_idx" ON "odoo_services_kapp_open_steps" USING btree ("_locale");
  CREATE INDEX "odoo_services_kapp_order_idx" ON "odoo_services_kapp" USING btree ("_order");
  CREATE INDEX "odoo_services_kapp_parent_id_idx" ON "odoo_services_kapp" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kapp_path_idx" ON "odoo_services_kapp" USING btree ("_path");
  CREATE INDEX "odoo_services_kapp_locale_idx" ON "odoo_services_kapp" USING btree ("_locale");
  CREATE INDEX "odoo_services_kfeat_cards_items_order_idx" ON "odoo_services_kfeat_cards_items" USING btree ("_order");
  CREATE INDEX "odoo_services_kfeat_cards_items_parent_id_idx" ON "odoo_services_kfeat_cards_items" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kfeat_cards_items_locale_idx" ON "odoo_services_kfeat_cards_items" USING btree ("_locale");
  CREATE INDEX "odoo_services_kfeat_cards_order_idx" ON "odoo_services_kfeat_cards" USING btree ("_order");
  CREATE INDEX "odoo_services_kfeat_cards_parent_id_idx" ON "odoo_services_kfeat_cards" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kfeat_cards_locale_idx" ON "odoo_services_kfeat_cards" USING btree ("_locale");
  CREATE INDEX "odoo_services_kfeat_order_idx" ON "odoo_services_kfeat" USING btree ("_order");
  CREATE INDEX "odoo_services_kfeat_parent_id_idx" ON "odoo_services_kfeat" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kfeat_path_idx" ON "odoo_services_kfeat" USING btree ("_path");
  CREATE INDEX "odoo_services_kfeat_locale_idx" ON "odoo_services_kfeat" USING btree ("_locale");
  CREATE INDEX "odoo_services_klife_tabs_order_idx" ON "odoo_services_klife_tabs" USING btree ("_order");
  CREATE INDEX "odoo_services_klife_tabs_parent_id_idx" ON "odoo_services_klife_tabs" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_klife_tabs_locale_idx" ON "odoo_services_klife_tabs" USING btree ("_locale");
  CREATE INDEX "odoo_services_klife_order_idx" ON "odoo_services_klife" USING btree ("_order");
  CREATE INDEX "odoo_services_klife_parent_id_idx" ON "odoo_services_klife" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_klife_path_idx" ON "odoo_services_klife" USING btree ("_path");
  CREATE INDEX "odoo_services_klife_locale_idx" ON "odoo_services_klife" USING btree ("_locale");
  CREATE INDEX "odoo_services_ksteps_steps_order_idx" ON "odoo_services_ksteps_steps" USING btree ("_order");
  CREATE INDEX "odoo_services_ksteps_steps_parent_id_idx" ON "odoo_services_ksteps_steps" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_ksteps_steps_locale_idx" ON "odoo_services_ksteps_steps" USING btree ("_locale");
  CREATE INDEX "odoo_services_ksteps_order_idx" ON "odoo_services_ksteps" USING btree ("_order");
  CREATE INDEX "odoo_services_ksteps_parent_id_idx" ON "odoo_services_ksteps" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_ksteps_path_idx" ON "odoo_services_ksteps" USING btree ("_path");
  CREATE INDEX "odoo_services_ksteps_locale_idx" ON "odoo_services_ksteps" USING btree ("_locale");
  CREATE INDEX "odoo_services_klist_order_idx" ON "odoo_services_klist" USING btree ("_order");
  CREATE INDEX "odoo_services_klist_parent_id_idx" ON "odoo_services_klist" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_klist_path_idx" ON "odoo_services_klist" USING btree ("_path");
  CREATE INDEX "odoo_services_klist_locale_idx" ON "odoo_services_klist" USING btree ("_locale");
  CREATE INDEX "odoo_services_ksplit_facts_order_idx" ON "odoo_services_ksplit_facts" USING btree ("_order");
  CREATE INDEX "odoo_services_ksplit_facts_parent_id_idx" ON "odoo_services_ksplit_facts" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_ksplit_facts_locale_idx" ON "odoo_services_ksplit_facts" USING btree ("_locale");
  CREATE INDEX "odoo_services_ksplit_order_idx" ON "odoo_services_ksplit" USING btree ("_order");
  CREATE INDEX "odoo_services_ksplit_parent_id_idx" ON "odoo_services_ksplit" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_ksplit_path_idx" ON "odoo_services_ksplit" USING btree ("_path");
  CREATE INDEX "odoo_services_ksplit_locale_idx" ON "odoo_services_ksplit" USING btree ("_locale");
  CREATE INDEX "odoo_services_kfaq_items_order_idx" ON "odoo_services_kfaq_items" USING btree ("_order");
  CREATE INDEX "odoo_services_kfaq_items_parent_id_idx" ON "odoo_services_kfaq_items" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kfaq_items_locale_idx" ON "odoo_services_kfaq_items" USING btree ("_locale");
  CREATE INDEX "odoo_services_kfaq_order_idx" ON "odoo_services_kfaq" USING btree ("_order");
  CREATE INDEX "odoo_services_kfaq_parent_id_idx" ON "odoo_services_kfaq" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_kfaq_path_idx" ON "odoo_services_kfaq" USING btree ("_path");
  CREATE INDEX "odoo_services_kfaq_locale_idx" ON "odoo_services_kfaq" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_khero_v_window_sidebar_order_idx" ON "__odoo_services_v_khero_v_window_sidebar" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_khero_v_window_sidebar_parent_id_idx" ON "__odoo_services_v_khero_v_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_khero_v_window_sidebar_locale_idx" ON "__odoo_services_v_khero_v_window_sidebar" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_khero_v_window_tabs_order_idx" ON "__odoo_services_v_khero_v_window_tabs" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_khero_v_window_tabs_parent_id_idx" ON "__odoo_services_v_khero_v_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_khero_v_window_tabs_locale_idx" ON "__odoo_services_v_khero_v_window_tabs" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_khero_v_window_rows_order_idx" ON "__odoo_services_v_khero_v_window_rows" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_khero_v_window_rows_parent_id_idx" ON "__odoo_services_v_khero_v_window_rows" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_khero_v_window_rows_locale_idx" ON "__odoo_services_v_khero_v_window_rows" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_khero_v_card_lines_order_idx" ON "__odoo_services_v_khero_v_card_lines" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_khero_v_card_lines_parent_id_idx" ON "__odoo_services_v_khero_v_card_lines" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_khero_v_card_lines_locale_idx" ON "__odoo_services_v_khero_v_card_lines" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_khero_v_order_idx" ON "__odoo_services_v_khero_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_khero_v_parent_id_idx" ON "__odoo_services_v_khero_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_khero_v_path_idx" ON "__odoo_services_v_khero_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_khero_v_locale_idx" ON "__odoo_services_v_khero_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kstate_v_order_idx" ON "__odoo_services_v_kstate_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kstate_v_parent_id_idx" ON "__odoo_services_v_kstate_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kstate_v_path_idx" ON "__odoo_services_v_kstate_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_kstate_v_locale_idx" ON "__odoo_services_v_kstate_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kapp_v_list_sidebar_order_idx" ON "__odoo_services_v_kapp_v_list_sidebar" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kapp_v_list_sidebar_parent_id_idx" ON "__odoo_services_v_kapp_v_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kapp_v_list_sidebar_locale_idx" ON "__odoo_services_v_kapp_v_list_sidebar" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kapp_v_list_tabs_order_idx" ON "__odoo_services_v_kapp_v_list_tabs" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kapp_v_list_tabs_parent_id_idx" ON "__odoo_services_v_kapp_v_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kapp_v_list_tabs_locale_idx" ON "__odoo_services_v_kapp_v_list_tabs" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kapp_v_list_rows_order_idx" ON "__odoo_services_v_kapp_v_list_rows" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kapp_v_list_rows_parent_id_idx" ON "__odoo_services_v_kapp_v_list_rows" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kapp_v_list_rows_locale_idx" ON "__odoo_services_v_kapp_v_list_rows" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kapp_v_open_fields_order_idx" ON "__odoo_services_v_kapp_v_open_fields" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kapp_v_open_fields_parent_id_idx" ON "__odoo_services_v_kapp_v_open_fields" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kapp_v_open_fields_locale_idx" ON "__odoo_services_v_kapp_v_open_fields" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kapp_v_open_steps_order_idx" ON "__odoo_services_v_kapp_v_open_steps" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kapp_v_open_steps_parent_id_idx" ON "__odoo_services_v_kapp_v_open_steps" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kapp_v_open_steps_locale_idx" ON "__odoo_services_v_kapp_v_open_steps" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kapp_v_order_idx" ON "__odoo_services_v_kapp_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kapp_v_parent_id_idx" ON "__odoo_services_v_kapp_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kapp_v_path_idx" ON "__odoo_services_v_kapp_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_kapp_v_locale_idx" ON "__odoo_services_v_kapp_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kfeat_v_cards_items_order_idx" ON "__odoo_services_v_kfeat_v_cards_items" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kfeat_v_cards_items_parent_id_idx" ON "__odoo_services_v_kfeat_v_cards_items" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kfeat_v_cards_items_locale_idx" ON "__odoo_services_v_kfeat_v_cards_items" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kfeat_v_cards_order_idx" ON "__odoo_services_v_kfeat_v_cards" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kfeat_v_cards_parent_id_idx" ON "__odoo_services_v_kfeat_v_cards" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kfeat_v_cards_locale_idx" ON "__odoo_services_v_kfeat_v_cards" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kfeat_v_order_idx" ON "__odoo_services_v_kfeat_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kfeat_v_parent_id_idx" ON "__odoo_services_v_kfeat_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kfeat_v_path_idx" ON "__odoo_services_v_kfeat_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_kfeat_v_locale_idx" ON "__odoo_services_v_kfeat_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_klife_v_tabs_order_idx" ON "__odoo_services_v_klife_v_tabs" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_klife_v_tabs_parent_id_idx" ON "__odoo_services_v_klife_v_tabs" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_klife_v_tabs_locale_idx" ON "__odoo_services_v_klife_v_tabs" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_klife_v_order_idx" ON "__odoo_services_v_klife_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_klife_v_parent_id_idx" ON "__odoo_services_v_klife_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_klife_v_path_idx" ON "__odoo_services_v_klife_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_klife_v_locale_idx" ON "__odoo_services_v_klife_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_ksteps_v_steps_order_idx" ON "__odoo_services_v_ksteps_v_steps" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_ksteps_v_steps_parent_id_idx" ON "__odoo_services_v_ksteps_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_ksteps_v_steps_locale_idx" ON "__odoo_services_v_ksteps_v_steps" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_ksteps_v_order_idx" ON "__odoo_services_v_ksteps_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_ksteps_v_parent_id_idx" ON "__odoo_services_v_ksteps_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_ksteps_v_path_idx" ON "__odoo_services_v_ksteps_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_ksteps_v_locale_idx" ON "__odoo_services_v_ksteps_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_klist_v_order_idx" ON "__odoo_services_v_klist_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_klist_v_parent_id_idx" ON "__odoo_services_v_klist_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_klist_v_path_idx" ON "__odoo_services_v_klist_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_klist_v_locale_idx" ON "__odoo_services_v_klist_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_ksplit_v_facts_order_idx" ON "__odoo_services_v_ksplit_v_facts" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_ksplit_v_facts_parent_id_idx" ON "__odoo_services_v_ksplit_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_ksplit_v_facts_locale_idx" ON "__odoo_services_v_ksplit_v_facts" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_ksplit_v_order_idx" ON "__odoo_services_v_ksplit_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_ksplit_v_parent_id_idx" ON "__odoo_services_v_ksplit_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_ksplit_v_path_idx" ON "__odoo_services_v_ksplit_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_ksplit_v_locale_idx" ON "__odoo_services_v_ksplit_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kfaq_v_items_order_idx" ON "__odoo_services_v_kfaq_v_items" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kfaq_v_items_parent_id_idx" ON "__odoo_services_v_kfaq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kfaq_v_items_locale_idx" ON "__odoo_services_v_kfaq_v_items" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_kfaq_v_order_idx" ON "__odoo_services_v_kfaq_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_kfaq_v_parent_id_idx" ON "__odoo_services_v_kfaq_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_kfaq_v_path_idx" ON "__odoo_services_v_kfaq_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_kfaq_v_locale_idx" ON "__odoo_services_v_kfaq_v" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_khero_window_sidebar_order_idx" ON "real_estate_modules_khero_window_sidebar" USING btree ("_order");
  CREATE INDEX "real_estate_modules_khero_window_sidebar_parent_id_idx" ON "real_estate_modules_khero_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_khero_window_sidebar_locale_idx" ON "real_estate_modules_khero_window_sidebar" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_khero_window_tabs_order_idx" ON "real_estate_modules_khero_window_tabs" USING btree ("_order");
  CREATE INDEX "real_estate_modules_khero_window_tabs_parent_id_idx" ON "real_estate_modules_khero_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_khero_window_tabs_locale_idx" ON "real_estate_modules_khero_window_tabs" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_khero_window_rows_order_idx" ON "real_estate_modules_khero_window_rows" USING btree ("_order");
  CREATE INDEX "real_estate_modules_khero_window_rows_parent_id_idx" ON "real_estate_modules_khero_window_rows" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_khero_window_rows_locale_idx" ON "real_estate_modules_khero_window_rows" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_khero_card_lines_order_idx" ON "real_estate_modules_khero_card_lines" USING btree ("_order");
  CREATE INDEX "real_estate_modules_khero_card_lines_parent_id_idx" ON "real_estate_modules_khero_card_lines" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_khero_card_lines_locale_idx" ON "real_estate_modules_khero_card_lines" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_khero_order_idx" ON "real_estate_modules_khero" USING btree ("_order");
  CREATE INDEX "real_estate_modules_khero_parent_id_idx" ON "real_estate_modules_khero" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_khero_path_idx" ON "real_estate_modules_khero" USING btree ("_path");
  CREATE INDEX "real_estate_modules_khero_locale_idx" ON "real_estate_modules_khero" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kstate_order_idx" ON "real_estate_modules_kstate" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kstate_parent_id_idx" ON "real_estate_modules_kstate" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kstate_path_idx" ON "real_estate_modules_kstate" USING btree ("_path");
  CREATE INDEX "real_estate_modules_kstate_locale_idx" ON "real_estate_modules_kstate" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kapp_list_sidebar_order_idx" ON "real_estate_modules_kapp_list_sidebar" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kapp_list_sidebar_parent_id_idx" ON "real_estate_modules_kapp_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kapp_list_sidebar_locale_idx" ON "real_estate_modules_kapp_list_sidebar" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kapp_list_tabs_order_idx" ON "real_estate_modules_kapp_list_tabs" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kapp_list_tabs_parent_id_idx" ON "real_estate_modules_kapp_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kapp_list_tabs_locale_idx" ON "real_estate_modules_kapp_list_tabs" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kapp_list_rows_order_idx" ON "real_estate_modules_kapp_list_rows" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kapp_list_rows_parent_id_idx" ON "real_estate_modules_kapp_list_rows" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kapp_list_rows_locale_idx" ON "real_estate_modules_kapp_list_rows" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kapp_open_fields_order_idx" ON "real_estate_modules_kapp_open_fields" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kapp_open_fields_parent_id_idx" ON "real_estate_modules_kapp_open_fields" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kapp_open_fields_locale_idx" ON "real_estate_modules_kapp_open_fields" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kapp_open_steps_order_idx" ON "real_estate_modules_kapp_open_steps" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kapp_open_steps_parent_id_idx" ON "real_estate_modules_kapp_open_steps" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kapp_open_steps_locale_idx" ON "real_estate_modules_kapp_open_steps" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kapp_order_idx" ON "real_estate_modules_kapp" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kapp_parent_id_idx" ON "real_estate_modules_kapp" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kapp_path_idx" ON "real_estate_modules_kapp" USING btree ("_path");
  CREATE INDEX "real_estate_modules_kapp_locale_idx" ON "real_estate_modules_kapp" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kfeat_cards_items_order_idx" ON "real_estate_modules_kfeat_cards_items" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kfeat_cards_items_parent_id_idx" ON "real_estate_modules_kfeat_cards_items" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kfeat_cards_items_locale_idx" ON "real_estate_modules_kfeat_cards_items" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kfeat_cards_order_idx" ON "real_estate_modules_kfeat_cards" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kfeat_cards_parent_id_idx" ON "real_estate_modules_kfeat_cards" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kfeat_cards_locale_idx" ON "real_estate_modules_kfeat_cards" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kfeat_order_idx" ON "real_estate_modules_kfeat" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kfeat_parent_id_idx" ON "real_estate_modules_kfeat" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kfeat_path_idx" ON "real_estate_modules_kfeat" USING btree ("_path");
  CREATE INDEX "real_estate_modules_kfeat_locale_idx" ON "real_estate_modules_kfeat" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_klife_tabs_order_idx" ON "real_estate_modules_klife_tabs" USING btree ("_order");
  CREATE INDEX "real_estate_modules_klife_tabs_parent_id_idx" ON "real_estate_modules_klife_tabs" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_klife_tabs_locale_idx" ON "real_estate_modules_klife_tabs" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_klife_order_idx" ON "real_estate_modules_klife" USING btree ("_order");
  CREATE INDEX "real_estate_modules_klife_parent_id_idx" ON "real_estate_modules_klife" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_klife_path_idx" ON "real_estate_modules_klife" USING btree ("_path");
  CREATE INDEX "real_estate_modules_klife_locale_idx" ON "real_estate_modules_klife" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_ksteps_steps_order_idx" ON "real_estate_modules_ksteps_steps" USING btree ("_order");
  CREATE INDEX "real_estate_modules_ksteps_steps_parent_id_idx" ON "real_estate_modules_ksteps_steps" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_ksteps_steps_locale_idx" ON "real_estate_modules_ksteps_steps" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_ksteps_order_idx" ON "real_estate_modules_ksteps" USING btree ("_order");
  CREATE INDEX "real_estate_modules_ksteps_parent_id_idx" ON "real_estate_modules_ksteps" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_ksteps_path_idx" ON "real_estate_modules_ksteps" USING btree ("_path");
  CREATE INDEX "real_estate_modules_ksteps_locale_idx" ON "real_estate_modules_ksteps" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_klist_order_idx" ON "real_estate_modules_klist" USING btree ("_order");
  CREATE INDEX "real_estate_modules_klist_parent_id_idx" ON "real_estate_modules_klist" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_klist_path_idx" ON "real_estate_modules_klist" USING btree ("_path");
  CREATE INDEX "real_estate_modules_klist_locale_idx" ON "real_estate_modules_klist" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_ksplit_facts_order_idx" ON "real_estate_modules_ksplit_facts" USING btree ("_order");
  CREATE INDEX "real_estate_modules_ksplit_facts_parent_id_idx" ON "real_estate_modules_ksplit_facts" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_ksplit_facts_locale_idx" ON "real_estate_modules_ksplit_facts" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_ksplit_order_idx" ON "real_estate_modules_ksplit" USING btree ("_order");
  CREATE INDEX "real_estate_modules_ksplit_parent_id_idx" ON "real_estate_modules_ksplit" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_ksplit_path_idx" ON "real_estate_modules_ksplit" USING btree ("_path");
  CREATE INDEX "real_estate_modules_ksplit_locale_idx" ON "real_estate_modules_ksplit" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kfaq_items_order_idx" ON "real_estate_modules_kfaq_items" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kfaq_items_parent_id_idx" ON "real_estate_modules_kfaq_items" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kfaq_items_locale_idx" ON "real_estate_modules_kfaq_items" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_kfaq_order_idx" ON "real_estate_modules_kfaq" USING btree ("_order");
  CREATE INDEX "real_estate_modules_kfaq_parent_id_idx" ON "real_estate_modules_kfaq" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_kfaq_path_idx" ON "real_estate_modules_kfaq" USING btree ("_path");
  CREATE INDEX "real_estate_modules_kfaq_locale_idx" ON "real_estate_modules_kfaq" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_khero_v_window_sidebar_order_idx" ON "__real_estate_modules_v_khero_v_window_sidebar" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_khero_v_window_sidebar_parent_id_idx" ON "__real_estate_modules_v_khero_v_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_khero_v_window_sidebar_locale_idx" ON "__real_estate_modules_v_khero_v_window_sidebar" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_khero_v_window_tabs_order_idx" ON "__real_estate_modules_v_khero_v_window_tabs" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_khero_v_window_tabs_parent_id_idx" ON "__real_estate_modules_v_khero_v_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_khero_v_window_tabs_locale_idx" ON "__real_estate_modules_v_khero_v_window_tabs" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_khero_v_window_rows_order_idx" ON "__real_estate_modules_v_khero_v_window_rows" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_khero_v_window_rows_parent_id_idx" ON "__real_estate_modules_v_khero_v_window_rows" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_khero_v_window_rows_locale_idx" ON "__real_estate_modules_v_khero_v_window_rows" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_khero_v_card_lines_order_idx" ON "__real_estate_modules_v_khero_v_card_lines" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_khero_v_card_lines_parent_id_idx" ON "__real_estate_modules_v_khero_v_card_lines" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_khero_v_card_lines_locale_idx" ON "__real_estate_modules_v_khero_v_card_lines" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_khero_v_order_idx" ON "__real_estate_modules_v_khero_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_khero_v_parent_id_idx" ON "__real_estate_modules_v_khero_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_khero_v_path_idx" ON "__real_estate_modules_v_khero_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_khero_v_locale_idx" ON "__real_estate_modules_v_khero_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kstate_v_order_idx" ON "__real_estate_modules_v_kstate_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kstate_v_parent_id_idx" ON "__real_estate_modules_v_kstate_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kstate_v_path_idx" ON "__real_estate_modules_v_kstate_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_kstate_v_locale_idx" ON "__real_estate_modules_v_kstate_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kapp_v_list_sidebar_order_idx" ON "__real_estate_modules_v_kapp_v_list_sidebar" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kapp_v_list_sidebar_parent_id_idx" ON "__real_estate_modules_v_kapp_v_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kapp_v_list_sidebar_locale_idx" ON "__real_estate_modules_v_kapp_v_list_sidebar" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kapp_v_list_tabs_order_idx" ON "__real_estate_modules_v_kapp_v_list_tabs" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kapp_v_list_tabs_parent_id_idx" ON "__real_estate_modules_v_kapp_v_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kapp_v_list_tabs_locale_idx" ON "__real_estate_modules_v_kapp_v_list_tabs" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kapp_v_list_rows_order_idx" ON "__real_estate_modules_v_kapp_v_list_rows" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kapp_v_list_rows_parent_id_idx" ON "__real_estate_modules_v_kapp_v_list_rows" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kapp_v_list_rows_locale_idx" ON "__real_estate_modules_v_kapp_v_list_rows" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kapp_v_open_fields_order_idx" ON "__real_estate_modules_v_kapp_v_open_fields" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kapp_v_open_fields_parent_id_idx" ON "__real_estate_modules_v_kapp_v_open_fields" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kapp_v_open_fields_locale_idx" ON "__real_estate_modules_v_kapp_v_open_fields" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kapp_v_open_steps_order_idx" ON "__real_estate_modules_v_kapp_v_open_steps" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kapp_v_open_steps_parent_id_idx" ON "__real_estate_modules_v_kapp_v_open_steps" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kapp_v_open_steps_locale_idx" ON "__real_estate_modules_v_kapp_v_open_steps" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kapp_v_order_idx" ON "__real_estate_modules_v_kapp_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kapp_v_parent_id_idx" ON "__real_estate_modules_v_kapp_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kapp_v_path_idx" ON "__real_estate_modules_v_kapp_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_kapp_v_locale_idx" ON "__real_estate_modules_v_kapp_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_cards_items_order_idx" ON "__real_estate_modules_v_kfeat_v_cards_items" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_cards_items_parent_id_idx" ON "__real_estate_modules_v_kfeat_v_cards_items" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_cards_items_locale_idx" ON "__real_estate_modules_v_kfeat_v_cards_items" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_cards_order_idx" ON "__real_estate_modules_v_kfeat_v_cards" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_cards_parent_id_idx" ON "__real_estate_modules_v_kfeat_v_cards" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_cards_locale_idx" ON "__real_estate_modules_v_kfeat_v_cards" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_order_idx" ON "__real_estate_modules_v_kfeat_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_parent_id_idx" ON "__real_estate_modules_v_kfeat_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_path_idx" ON "__real_estate_modules_v_kfeat_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_kfeat_v_locale_idx" ON "__real_estate_modules_v_kfeat_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_klife_v_tabs_order_idx" ON "__real_estate_modules_v_klife_v_tabs" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_klife_v_tabs_parent_id_idx" ON "__real_estate_modules_v_klife_v_tabs" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_klife_v_tabs_locale_idx" ON "__real_estate_modules_v_klife_v_tabs" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_klife_v_order_idx" ON "__real_estate_modules_v_klife_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_klife_v_parent_id_idx" ON "__real_estate_modules_v_klife_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_klife_v_path_idx" ON "__real_estate_modules_v_klife_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_klife_v_locale_idx" ON "__real_estate_modules_v_klife_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_steps_order_idx" ON "__real_estate_modules_v_ksteps_v_steps" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_steps_parent_id_idx" ON "__real_estate_modules_v_ksteps_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_steps_locale_idx" ON "__real_estate_modules_v_ksteps_v_steps" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_order_idx" ON "__real_estate_modules_v_ksteps_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_parent_id_idx" ON "__real_estate_modules_v_ksteps_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_path_idx" ON "__real_estate_modules_v_ksteps_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_ksteps_v_locale_idx" ON "__real_estate_modules_v_ksteps_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_klist_v_order_idx" ON "__real_estate_modules_v_klist_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_klist_v_parent_id_idx" ON "__real_estate_modules_v_klist_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_klist_v_path_idx" ON "__real_estate_modules_v_klist_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_klist_v_locale_idx" ON "__real_estate_modules_v_klist_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_ksplit_v_facts_order_idx" ON "__real_estate_modules_v_ksplit_v_facts" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_ksplit_v_facts_parent_id_idx" ON "__real_estate_modules_v_ksplit_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_ksplit_v_facts_locale_idx" ON "__real_estate_modules_v_ksplit_v_facts" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_ksplit_v_order_idx" ON "__real_estate_modules_v_ksplit_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_ksplit_v_parent_id_idx" ON "__real_estate_modules_v_ksplit_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_ksplit_v_path_idx" ON "__real_estate_modules_v_ksplit_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_ksplit_v_locale_idx" ON "__real_estate_modules_v_ksplit_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_items_order_idx" ON "__real_estate_modules_v_kfaq_v_items" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_items_parent_id_idx" ON "__real_estate_modules_v_kfaq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_items_locale_idx" ON "__real_estate_modules_v_kfaq_v_items" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_order_idx" ON "__real_estate_modules_v_kfaq_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_parent_id_idx" ON "__real_estate_modules_v_kfaq_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_path_idx" ON "__real_estate_modules_v_kfaq_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_kfaq_v_locale_idx" ON "__real_estate_modules_v_kfaq_v" USING btree ("_locale");
  CREATE INDEX "industries_khero_window_sidebar_order_idx" ON "industries_khero_window_sidebar" USING btree ("_order");
  CREATE INDEX "industries_khero_window_sidebar_parent_id_idx" ON "industries_khero_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "industries_khero_window_sidebar_locale_idx" ON "industries_khero_window_sidebar" USING btree ("_locale");
  CREATE INDEX "industries_khero_window_tabs_order_idx" ON "industries_khero_window_tabs" USING btree ("_order");
  CREATE INDEX "industries_khero_window_tabs_parent_id_idx" ON "industries_khero_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "industries_khero_window_tabs_locale_idx" ON "industries_khero_window_tabs" USING btree ("_locale");
  CREATE INDEX "industries_khero_window_rows_order_idx" ON "industries_khero_window_rows" USING btree ("_order");
  CREATE INDEX "industries_khero_window_rows_parent_id_idx" ON "industries_khero_window_rows" USING btree ("_parent_id");
  CREATE INDEX "industries_khero_window_rows_locale_idx" ON "industries_khero_window_rows" USING btree ("_locale");
  CREATE INDEX "industries_khero_card_lines_order_idx" ON "industries_khero_card_lines" USING btree ("_order");
  CREATE INDEX "industries_khero_card_lines_parent_id_idx" ON "industries_khero_card_lines" USING btree ("_parent_id");
  CREATE INDEX "industries_khero_card_lines_locale_idx" ON "industries_khero_card_lines" USING btree ("_locale");
  CREATE INDEX "industries_khero_order_idx" ON "industries_khero" USING btree ("_order");
  CREATE INDEX "industries_khero_parent_id_idx" ON "industries_khero" USING btree ("_parent_id");
  CREATE INDEX "industries_khero_path_idx" ON "industries_khero" USING btree ("_path");
  CREATE INDEX "industries_khero_locale_idx" ON "industries_khero" USING btree ("_locale");
  CREATE INDEX "industries_kstate_order_idx" ON "industries_kstate" USING btree ("_order");
  CREATE INDEX "industries_kstate_parent_id_idx" ON "industries_kstate" USING btree ("_parent_id");
  CREATE INDEX "industries_kstate_path_idx" ON "industries_kstate" USING btree ("_path");
  CREATE INDEX "industries_kstate_locale_idx" ON "industries_kstate" USING btree ("_locale");
  CREATE INDEX "industries_kapp_list_sidebar_order_idx" ON "industries_kapp_list_sidebar" USING btree ("_order");
  CREATE INDEX "industries_kapp_list_sidebar_parent_id_idx" ON "industries_kapp_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "industries_kapp_list_sidebar_locale_idx" ON "industries_kapp_list_sidebar" USING btree ("_locale");
  CREATE INDEX "industries_kapp_list_tabs_order_idx" ON "industries_kapp_list_tabs" USING btree ("_order");
  CREATE INDEX "industries_kapp_list_tabs_parent_id_idx" ON "industries_kapp_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "industries_kapp_list_tabs_locale_idx" ON "industries_kapp_list_tabs" USING btree ("_locale");
  CREATE INDEX "industries_kapp_list_rows_order_idx" ON "industries_kapp_list_rows" USING btree ("_order");
  CREATE INDEX "industries_kapp_list_rows_parent_id_idx" ON "industries_kapp_list_rows" USING btree ("_parent_id");
  CREATE INDEX "industries_kapp_list_rows_locale_idx" ON "industries_kapp_list_rows" USING btree ("_locale");
  CREATE INDEX "industries_kapp_open_fields_order_idx" ON "industries_kapp_open_fields" USING btree ("_order");
  CREATE INDEX "industries_kapp_open_fields_parent_id_idx" ON "industries_kapp_open_fields" USING btree ("_parent_id");
  CREATE INDEX "industries_kapp_open_fields_locale_idx" ON "industries_kapp_open_fields" USING btree ("_locale");
  CREATE INDEX "industries_kapp_open_steps_order_idx" ON "industries_kapp_open_steps" USING btree ("_order");
  CREATE INDEX "industries_kapp_open_steps_parent_id_idx" ON "industries_kapp_open_steps" USING btree ("_parent_id");
  CREATE INDEX "industries_kapp_open_steps_locale_idx" ON "industries_kapp_open_steps" USING btree ("_locale");
  CREATE INDEX "industries_kapp_order_idx" ON "industries_kapp" USING btree ("_order");
  CREATE INDEX "industries_kapp_parent_id_idx" ON "industries_kapp" USING btree ("_parent_id");
  CREATE INDEX "industries_kapp_path_idx" ON "industries_kapp" USING btree ("_path");
  CREATE INDEX "industries_kapp_locale_idx" ON "industries_kapp" USING btree ("_locale");
  CREATE INDEX "industries_kfeat_cards_items_order_idx" ON "industries_kfeat_cards_items" USING btree ("_order");
  CREATE INDEX "industries_kfeat_cards_items_parent_id_idx" ON "industries_kfeat_cards_items" USING btree ("_parent_id");
  CREATE INDEX "industries_kfeat_cards_items_locale_idx" ON "industries_kfeat_cards_items" USING btree ("_locale");
  CREATE INDEX "industries_kfeat_cards_order_idx" ON "industries_kfeat_cards" USING btree ("_order");
  CREATE INDEX "industries_kfeat_cards_parent_id_idx" ON "industries_kfeat_cards" USING btree ("_parent_id");
  CREATE INDEX "industries_kfeat_cards_locale_idx" ON "industries_kfeat_cards" USING btree ("_locale");
  CREATE INDEX "industries_kfeat_order_idx" ON "industries_kfeat" USING btree ("_order");
  CREATE INDEX "industries_kfeat_parent_id_idx" ON "industries_kfeat" USING btree ("_parent_id");
  CREATE INDEX "industries_kfeat_path_idx" ON "industries_kfeat" USING btree ("_path");
  CREATE INDEX "industries_kfeat_locale_idx" ON "industries_kfeat" USING btree ("_locale");
  CREATE INDEX "industries_klife_tabs_order_idx" ON "industries_klife_tabs" USING btree ("_order");
  CREATE INDEX "industries_klife_tabs_parent_id_idx" ON "industries_klife_tabs" USING btree ("_parent_id");
  CREATE INDEX "industries_klife_tabs_locale_idx" ON "industries_klife_tabs" USING btree ("_locale");
  CREATE INDEX "industries_klife_order_idx" ON "industries_klife" USING btree ("_order");
  CREATE INDEX "industries_klife_parent_id_idx" ON "industries_klife" USING btree ("_parent_id");
  CREATE INDEX "industries_klife_path_idx" ON "industries_klife" USING btree ("_path");
  CREATE INDEX "industries_klife_locale_idx" ON "industries_klife" USING btree ("_locale");
  CREATE INDEX "industries_ksteps_steps_order_idx" ON "industries_ksteps_steps" USING btree ("_order");
  CREATE INDEX "industries_ksteps_steps_parent_id_idx" ON "industries_ksteps_steps" USING btree ("_parent_id");
  CREATE INDEX "industries_ksteps_steps_locale_idx" ON "industries_ksteps_steps" USING btree ("_locale");
  CREATE INDEX "industries_ksteps_order_idx" ON "industries_ksteps" USING btree ("_order");
  CREATE INDEX "industries_ksteps_parent_id_idx" ON "industries_ksteps" USING btree ("_parent_id");
  CREATE INDEX "industries_ksteps_path_idx" ON "industries_ksteps" USING btree ("_path");
  CREATE INDEX "industries_ksteps_locale_idx" ON "industries_ksteps" USING btree ("_locale");
  CREATE INDEX "industries_klist_order_idx" ON "industries_klist" USING btree ("_order");
  CREATE INDEX "industries_klist_parent_id_idx" ON "industries_klist" USING btree ("_parent_id");
  CREATE INDEX "industries_klist_path_idx" ON "industries_klist" USING btree ("_path");
  CREATE INDEX "industries_klist_locale_idx" ON "industries_klist" USING btree ("_locale");
  CREATE INDEX "industries_ksplit_facts_order_idx" ON "industries_ksplit_facts" USING btree ("_order");
  CREATE INDEX "industries_ksplit_facts_parent_id_idx" ON "industries_ksplit_facts" USING btree ("_parent_id");
  CREATE INDEX "industries_ksplit_facts_locale_idx" ON "industries_ksplit_facts" USING btree ("_locale");
  CREATE INDEX "industries_ksplit_order_idx" ON "industries_ksplit" USING btree ("_order");
  CREATE INDEX "industries_ksplit_parent_id_idx" ON "industries_ksplit" USING btree ("_parent_id");
  CREATE INDEX "industries_ksplit_path_idx" ON "industries_ksplit" USING btree ("_path");
  CREATE INDEX "industries_ksplit_locale_idx" ON "industries_ksplit" USING btree ("_locale");
  CREATE INDEX "industries_kfaq_items_order_idx" ON "industries_kfaq_items" USING btree ("_order");
  CREATE INDEX "industries_kfaq_items_parent_id_idx" ON "industries_kfaq_items" USING btree ("_parent_id");
  CREATE INDEX "industries_kfaq_items_locale_idx" ON "industries_kfaq_items" USING btree ("_locale");
  CREATE INDEX "industries_kfaq_order_idx" ON "industries_kfaq" USING btree ("_order");
  CREATE INDEX "industries_kfaq_parent_id_idx" ON "industries_kfaq" USING btree ("_parent_id");
  CREATE INDEX "industries_kfaq_path_idx" ON "industries_kfaq" USING btree ("_path");
  CREATE INDEX "industries_kfaq_locale_idx" ON "industries_kfaq" USING btree ("_locale");
  CREATE INDEX "__industries_v_khero_v_window_sidebar_order_idx" ON "__industries_v_khero_v_window_sidebar" USING btree ("_order");
  CREATE INDEX "__industries_v_khero_v_window_sidebar_parent_id_idx" ON "__industries_v_khero_v_window_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_khero_v_window_sidebar_locale_idx" ON "__industries_v_khero_v_window_sidebar" USING btree ("_locale");
  CREATE INDEX "__industries_v_khero_v_window_tabs_order_idx" ON "__industries_v_khero_v_window_tabs" USING btree ("_order");
  CREATE INDEX "__industries_v_khero_v_window_tabs_parent_id_idx" ON "__industries_v_khero_v_window_tabs" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_khero_v_window_tabs_locale_idx" ON "__industries_v_khero_v_window_tabs" USING btree ("_locale");
  CREATE INDEX "__industries_v_khero_v_window_rows_order_idx" ON "__industries_v_khero_v_window_rows" USING btree ("_order");
  CREATE INDEX "__industries_v_khero_v_window_rows_parent_id_idx" ON "__industries_v_khero_v_window_rows" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_khero_v_window_rows_locale_idx" ON "__industries_v_khero_v_window_rows" USING btree ("_locale");
  CREATE INDEX "__industries_v_khero_v_card_lines_order_idx" ON "__industries_v_khero_v_card_lines" USING btree ("_order");
  CREATE INDEX "__industries_v_khero_v_card_lines_parent_id_idx" ON "__industries_v_khero_v_card_lines" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_khero_v_card_lines_locale_idx" ON "__industries_v_khero_v_card_lines" USING btree ("_locale");
  CREATE INDEX "__industries_v_khero_v_order_idx" ON "__industries_v_khero_v" USING btree ("_order");
  CREATE INDEX "__industries_v_khero_v_parent_id_idx" ON "__industries_v_khero_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_khero_v_path_idx" ON "__industries_v_khero_v" USING btree ("_path");
  CREATE INDEX "__industries_v_khero_v_locale_idx" ON "__industries_v_khero_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_kstate_v_order_idx" ON "__industries_v_kstate_v" USING btree ("_order");
  CREATE INDEX "__industries_v_kstate_v_parent_id_idx" ON "__industries_v_kstate_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kstate_v_path_idx" ON "__industries_v_kstate_v" USING btree ("_path");
  CREATE INDEX "__industries_v_kstate_v_locale_idx" ON "__industries_v_kstate_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_kapp_v_list_sidebar_order_idx" ON "__industries_v_kapp_v_list_sidebar" USING btree ("_order");
  CREATE INDEX "__industries_v_kapp_v_list_sidebar_parent_id_idx" ON "__industries_v_kapp_v_list_sidebar" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kapp_v_list_sidebar_locale_idx" ON "__industries_v_kapp_v_list_sidebar" USING btree ("_locale");
  CREATE INDEX "__industries_v_kapp_v_list_tabs_order_idx" ON "__industries_v_kapp_v_list_tabs" USING btree ("_order");
  CREATE INDEX "__industries_v_kapp_v_list_tabs_parent_id_idx" ON "__industries_v_kapp_v_list_tabs" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kapp_v_list_tabs_locale_idx" ON "__industries_v_kapp_v_list_tabs" USING btree ("_locale");
  CREATE INDEX "__industries_v_kapp_v_list_rows_order_idx" ON "__industries_v_kapp_v_list_rows" USING btree ("_order");
  CREATE INDEX "__industries_v_kapp_v_list_rows_parent_id_idx" ON "__industries_v_kapp_v_list_rows" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kapp_v_list_rows_locale_idx" ON "__industries_v_kapp_v_list_rows" USING btree ("_locale");
  CREATE INDEX "__industries_v_kapp_v_open_fields_order_idx" ON "__industries_v_kapp_v_open_fields" USING btree ("_order");
  CREATE INDEX "__industries_v_kapp_v_open_fields_parent_id_idx" ON "__industries_v_kapp_v_open_fields" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kapp_v_open_fields_locale_idx" ON "__industries_v_kapp_v_open_fields" USING btree ("_locale");
  CREATE INDEX "__industries_v_kapp_v_open_steps_order_idx" ON "__industries_v_kapp_v_open_steps" USING btree ("_order");
  CREATE INDEX "__industries_v_kapp_v_open_steps_parent_id_idx" ON "__industries_v_kapp_v_open_steps" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kapp_v_open_steps_locale_idx" ON "__industries_v_kapp_v_open_steps" USING btree ("_locale");
  CREATE INDEX "__industries_v_kapp_v_order_idx" ON "__industries_v_kapp_v" USING btree ("_order");
  CREATE INDEX "__industries_v_kapp_v_parent_id_idx" ON "__industries_v_kapp_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kapp_v_path_idx" ON "__industries_v_kapp_v" USING btree ("_path");
  CREATE INDEX "__industries_v_kapp_v_locale_idx" ON "__industries_v_kapp_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_kfeat_v_cards_items_order_idx" ON "__industries_v_kfeat_v_cards_items" USING btree ("_order");
  CREATE INDEX "__industries_v_kfeat_v_cards_items_parent_id_idx" ON "__industries_v_kfeat_v_cards_items" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kfeat_v_cards_items_locale_idx" ON "__industries_v_kfeat_v_cards_items" USING btree ("_locale");
  CREATE INDEX "__industries_v_kfeat_v_cards_order_idx" ON "__industries_v_kfeat_v_cards" USING btree ("_order");
  CREATE INDEX "__industries_v_kfeat_v_cards_parent_id_idx" ON "__industries_v_kfeat_v_cards" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kfeat_v_cards_locale_idx" ON "__industries_v_kfeat_v_cards" USING btree ("_locale");
  CREATE INDEX "__industries_v_kfeat_v_order_idx" ON "__industries_v_kfeat_v" USING btree ("_order");
  CREATE INDEX "__industries_v_kfeat_v_parent_id_idx" ON "__industries_v_kfeat_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kfeat_v_path_idx" ON "__industries_v_kfeat_v" USING btree ("_path");
  CREATE INDEX "__industries_v_kfeat_v_locale_idx" ON "__industries_v_kfeat_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_klife_v_tabs_order_idx" ON "__industries_v_klife_v_tabs" USING btree ("_order");
  CREATE INDEX "__industries_v_klife_v_tabs_parent_id_idx" ON "__industries_v_klife_v_tabs" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_klife_v_tabs_locale_idx" ON "__industries_v_klife_v_tabs" USING btree ("_locale");
  CREATE INDEX "__industries_v_klife_v_order_idx" ON "__industries_v_klife_v" USING btree ("_order");
  CREATE INDEX "__industries_v_klife_v_parent_id_idx" ON "__industries_v_klife_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_klife_v_path_idx" ON "__industries_v_klife_v" USING btree ("_path");
  CREATE INDEX "__industries_v_klife_v_locale_idx" ON "__industries_v_klife_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_ksteps_v_steps_order_idx" ON "__industries_v_ksteps_v_steps" USING btree ("_order");
  CREATE INDEX "__industries_v_ksteps_v_steps_parent_id_idx" ON "__industries_v_ksteps_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_ksteps_v_steps_locale_idx" ON "__industries_v_ksteps_v_steps" USING btree ("_locale");
  CREATE INDEX "__industries_v_ksteps_v_order_idx" ON "__industries_v_ksteps_v" USING btree ("_order");
  CREATE INDEX "__industries_v_ksteps_v_parent_id_idx" ON "__industries_v_ksteps_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_ksteps_v_path_idx" ON "__industries_v_ksteps_v" USING btree ("_path");
  CREATE INDEX "__industries_v_ksteps_v_locale_idx" ON "__industries_v_ksteps_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_klist_v_order_idx" ON "__industries_v_klist_v" USING btree ("_order");
  CREATE INDEX "__industries_v_klist_v_parent_id_idx" ON "__industries_v_klist_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_klist_v_path_idx" ON "__industries_v_klist_v" USING btree ("_path");
  CREATE INDEX "__industries_v_klist_v_locale_idx" ON "__industries_v_klist_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_ksplit_v_facts_order_idx" ON "__industries_v_ksplit_v_facts" USING btree ("_order");
  CREATE INDEX "__industries_v_ksplit_v_facts_parent_id_idx" ON "__industries_v_ksplit_v_facts" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_ksplit_v_facts_locale_idx" ON "__industries_v_ksplit_v_facts" USING btree ("_locale");
  CREATE INDEX "__industries_v_ksplit_v_order_idx" ON "__industries_v_ksplit_v" USING btree ("_order");
  CREATE INDEX "__industries_v_ksplit_v_parent_id_idx" ON "__industries_v_ksplit_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_ksplit_v_path_idx" ON "__industries_v_ksplit_v" USING btree ("_path");
  CREATE INDEX "__industries_v_ksplit_v_locale_idx" ON "__industries_v_ksplit_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_kfaq_v_items_order_idx" ON "__industries_v_kfaq_v_items" USING btree ("_order");
  CREATE INDEX "__industries_v_kfaq_v_items_parent_id_idx" ON "__industries_v_kfaq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kfaq_v_items_locale_idx" ON "__industries_v_kfaq_v_items" USING btree ("_locale");
  CREATE INDEX "__industries_v_kfaq_v_order_idx" ON "__industries_v_kfaq_v" USING btree ("_order");
  CREATE INDEX "__industries_v_kfaq_v_parent_id_idx" ON "__industries_v_kfaq_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_kfaq_v_path_idx" ON "__industries_v_kfaq_v" USING btree ("_path");
  CREATE INDEX "__industries_v_kfaq_v_locale_idx" ON "__industries_v_kfaq_v" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_khero_window_sidebar" CASCADE;
  DROP TABLE "pages_khero_window_tabs" CASCADE;
  DROP TABLE "pages_khero_window_rows" CASCADE;
  DROP TABLE "pages_khero_card_lines" CASCADE;
  DROP TABLE "pages_khero" CASCADE;
  DROP TABLE "pages_kstate" CASCADE;
  DROP TABLE "pages_kapp_list_sidebar" CASCADE;
  DROP TABLE "pages_kapp_list_tabs" CASCADE;
  DROP TABLE "pages_kapp_list_rows" CASCADE;
  DROP TABLE "pages_kapp_open_fields" CASCADE;
  DROP TABLE "pages_kapp_open_steps" CASCADE;
  DROP TABLE "pages_kapp" CASCADE;
  DROP TABLE "pages_kfeat_cards_items" CASCADE;
  DROP TABLE "pages_kfeat_cards" CASCADE;
  DROP TABLE "pages_kfeat" CASCADE;
  DROP TABLE "pages_klife_tabs" CASCADE;
  DROP TABLE "pages_klife" CASCADE;
  DROP TABLE "pages_ksteps_steps" CASCADE;
  DROP TABLE "pages_ksteps" CASCADE;
  DROP TABLE "pages_klist" CASCADE;
  DROP TABLE "pages_ksplit_facts" CASCADE;
  DROP TABLE "pages_ksplit" CASCADE;
  DROP TABLE "pages_kfaq_items" CASCADE;
  DROP TABLE "pages_kfaq" CASCADE;
  DROP TABLE "__pages_v_khero_v_window_sidebar" CASCADE;
  DROP TABLE "__pages_v_khero_v_window_tabs" CASCADE;
  DROP TABLE "__pages_v_khero_v_window_rows" CASCADE;
  DROP TABLE "__pages_v_khero_v_card_lines" CASCADE;
  DROP TABLE "__pages_v_khero_v" CASCADE;
  DROP TABLE "__pages_v_kstate_v" CASCADE;
  DROP TABLE "__pages_v_kapp_v_list_sidebar" CASCADE;
  DROP TABLE "__pages_v_kapp_v_list_tabs" CASCADE;
  DROP TABLE "__pages_v_kapp_v_list_rows" CASCADE;
  DROP TABLE "__pages_v_kapp_v_open_fields" CASCADE;
  DROP TABLE "__pages_v_kapp_v_open_steps" CASCADE;
  DROP TABLE "__pages_v_kapp_v" CASCADE;
  DROP TABLE "__pages_v_kfeat_v_cards_items" CASCADE;
  DROP TABLE "__pages_v_kfeat_v_cards" CASCADE;
  DROP TABLE "__pages_v_kfeat_v" CASCADE;
  DROP TABLE "__pages_v_klife_v_tabs" CASCADE;
  DROP TABLE "__pages_v_klife_v" CASCADE;
  DROP TABLE "__pages_v_ksteps_v_steps" CASCADE;
  DROP TABLE "__pages_v_ksteps_v" CASCADE;
  DROP TABLE "__pages_v_klist_v" CASCADE;
  DROP TABLE "__pages_v_ksplit_v_facts" CASCADE;
  DROP TABLE "__pages_v_ksplit_v" CASCADE;
  DROP TABLE "__pages_v_kfaq_v_items" CASCADE;
  DROP TABLE "__pages_v_kfaq_v" CASCADE;
  DROP TABLE "services_khero_window_sidebar" CASCADE;
  DROP TABLE "services_khero_window_tabs" CASCADE;
  DROP TABLE "services_khero_window_rows" CASCADE;
  DROP TABLE "services_khero_card_lines" CASCADE;
  DROP TABLE "services_khero" CASCADE;
  DROP TABLE "services_kstate" CASCADE;
  DROP TABLE "services_kapp_list_sidebar" CASCADE;
  DROP TABLE "services_kapp_list_tabs" CASCADE;
  DROP TABLE "services_kapp_list_rows" CASCADE;
  DROP TABLE "services_kapp_open_fields" CASCADE;
  DROP TABLE "services_kapp_open_steps" CASCADE;
  DROP TABLE "services_kapp" CASCADE;
  DROP TABLE "services_kfeat_cards_items" CASCADE;
  DROP TABLE "services_kfeat_cards" CASCADE;
  DROP TABLE "services_kfeat" CASCADE;
  DROP TABLE "services_klife_tabs" CASCADE;
  DROP TABLE "services_klife" CASCADE;
  DROP TABLE "services_ksteps_steps" CASCADE;
  DROP TABLE "services_ksteps" CASCADE;
  DROP TABLE "services_klist" CASCADE;
  DROP TABLE "services_ksplit_facts" CASCADE;
  DROP TABLE "services_ksplit" CASCADE;
  DROP TABLE "services_kfaq_items" CASCADE;
  DROP TABLE "services_kfaq" CASCADE;
  DROP TABLE "__services_v_khero_v_window_sidebar" CASCADE;
  DROP TABLE "__services_v_khero_v_window_tabs" CASCADE;
  DROP TABLE "__services_v_khero_v_window_rows" CASCADE;
  DROP TABLE "__services_v_khero_v_card_lines" CASCADE;
  DROP TABLE "__services_v_khero_v" CASCADE;
  DROP TABLE "__services_v_kstate_v" CASCADE;
  DROP TABLE "__services_v_kapp_v_list_sidebar" CASCADE;
  DROP TABLE "__services_v_kapp_v_list_tabs" CASCADE;
  DROP TABLE "__services_v_kapp_v_list_rows" CASCADE;
  DROP TABLE "__services_v_kapp_v_open_fields" CASCADE;
  DROP TABLE "__services_v_kapp_v_open_steps" CASCADE;
  DROP TABLE "__services_v_kapp_v" CASCADE;
  DROP TABLE "__services_v_kfeat_v_cards_items" CASCADE;
  DROP TABLE "__services_v_kfeat_v_cards" CASCADE;
  DROP TABLE "__services_v_kfeat_v" CASCADE;
  DROP TABLE "__services_v_klife_v_tabs" CASCADE;
  DROP TABLE "__services_v_klife_v" CASCADE;
  DROP TABLE "__services_v_ksteps_v_steps" CASCADE;
  DROP TABLE "__services_v_ksteps_v" CASCADE;
  DROP TABLE "__services_v_klist_v" CASCADE;
  DROP TABLE "__services_v_ksplit_v_facts" CASCADE;
  DROP TABLE "__services_v_ksplit_v" CASCADE;
  DROP TABLE "__services_v_kfaq_v_items" CASCADE;
  DROP TABLE "__services_v_kfaq_v" CASCADE;
  DROP TABLE "platforms_khero_window_sidebar" CASCADE;
  DROP TABLE "platforms_khero_window_tabs" CASCADE;
  DROP TABLE "platforms_khero_window_rows" CASCADE;
  DROP TABLE "platforms_khero_card_lines" CASCADE;
  DROP TABLE "platforms_khero" CASCADE;
  DROP TABLE "platforms_kstate" CASCADE;
  DROP TABLE "platforms_kapp_list_sidebar" CASCADE;
  DROP TABLE "platforms_kapp_list_tabs" CASCADE;
  DROP TABLE "platforms_kapp_list_rows" CASCADE;
  DROP TABLE "platforms_kapp_open_fields" CASCADE;
  DROP TABLE "platforms_kapp_open_steps" CASCADE;
  DROP TABLE "platforms_kapp" CASCADE;
  DROP TABLE "platforms_kfeat_cards_items" CASCADE;
  DROP TABLE "platforms_kfeat_cards" CASCADE;
  DROP TABLE "platforms_kfeat" CASCADE;
  DROP TABLE "platforms_klife_tabs" CASCADE;
  DROP TABLE "platforms_klife" CASCADE;
  DROP TABLE "platforms_ksteps_steps" CASCADE;
  DROP TABLE "platforms_ksteps" CASCADE;
  DROP TABLE "platforms_klist" CASCADE;
  DROP TABLE "platforms_ksplit_facts" CASCADE;
  DROP TABLE "platforms_ksplit" CASCADE;
  DROP TABLE "platforms_kfaq_items" CASCADE;
  DROP TABLE "platforms_kfaq" CASCADE;
  DROP TABLE "__platforms_v_khero_v_window_sidebar" CASCADE;
  DROP TABLE "__platforms_v_khero_v_window_tabs" CASCADE;
  DROP TABLE "__platforms_v_khero_v_window_rows" CASCADE;
  DROP TABLE "__platforms_v_khero_v_card_lines" CASCADE;
  DROP TABLE "__platforms_v_khero_v" CASCADE;
  DROP TABLE "__platforms_v_kstate_v" CASCADE;
  DROP TABLE "__platforms_v_kapp_v_list_sidebar" CASCADE;
  DROP TABLE "__platforms_v_kapp_v_list_tabs" CASCADE;
  DROP TABLE "__platforms_v_kapp_v_list_rows" CASCADE;
  DROP TABLE "__platforms_v_kapp_v_open_fields" CASCADE;
  DROP TABLE "__platforms_v_kapp_v_open_steps" CASCADE;
  DROP TABLE "__platforms_v_kapp_v" CASCADE;
  DROP TABLE "__platforms_v_kfeat_v_cards_items" CASCADE;
  DROP TABLE "__platforms_v_kfeat_v_cards" CASCADE;
  DROP TABLE "__platforms_v_kfeat_v" CASCADE;
  DROP TABLE "__platforms_v_klife_v_tabs" CASCADE;
  DROP TABLE "__platforms_v_klife_v" CASCADE;
  DROP TABLE "__platforms_v_ksteps_v_steps" CASCADE;
  DROP TABLE "__platforms_v_ksteps_v" CASCADE;
  DROP TABLE "__platforms_v_klist_v" CASCADE;
  DROP TABLE "__platforms_v_ksplit_v_facts" CASCADE;
  DROP TABLE "__platforms_v_ksplit_v" CASCADE;
  DROP TABLE "__platforms_v_kfaq_v_items" CASCADE;
  DROP TABLE "__platforms_v_kfaq_v" CASCADE;
  DROP TABLE "odoo_services_khero_window_sidebar" CASCADE;
  DROP TABLE "odoo_services_khero_window_tabs" CASCADE;
  DROP TABLE "odoo_services_khero_window_rows" CASCADE;
  DROP TABLE "odoo_services_khero_card_lines" CASCADE;
  DROP TABLE "odoo_services_khero" CASCADE;
  DROP TABLE "odoo_services_kstate" CASCADE;
  DROP TABLE "odoo_services_kapp_list_sidebar" CASCADE;
  DROP TABLE "odoo_services_kapp_list_tabs" CASCADE;
  DROP TABLE "odoo_services_kapp_list_rows" CASCADE;
  DROP TABLE "odoo_services_kapp_open_fields" CASCADE;
  DROP TABLE "odoo_services_kapp_open_steps" CASCADE;
  DROP TABLE "odoo_services_kapp" CASCADE;
  DROP TABLE "odoo_services_kfeat_cards_items" CASCADE;
  DROP TABLE "odoo_services_kfeat_cards" CASCADE;
  DROP TABLE "odoo_services_kfeat" CASCADE;
  DROP TABLE "odoo_services_klife_tabs" CASCADE;
  DROP TABLE "odoo_services_klife" CASCADE;
  DROP TABLE "odoo_services_ksteps_steps" CASCADE;
  DROP TABLE "odoo_services_ksteps" CASCADE;
  DROP TABLE "odoo_services_klist" CASCADE;
  DROP TABLE "odoo_services_ksplit_facts" CASCADE;
  DROP TABLE "odoo_services_ksplit" CASCADE;
  DROP TABLE "odoo_services_kfaq_items" CASCADE;
  DROP TABLE "odoo_services_kfaq" CASCADE;
  DROP TABLE "__odoo_services_v_khero_v_window_sidebar" CASCADE;
  DROP TABLE "__odoo_services_v_khero_v_window_tabs" CASCADE;
  DROP TABLE "__odoo_services_v_khero_v_window_rows" CASCADE;
  DROP TABLE "__odoo_services_v_khero_v_card_lines" CASCADE;
  DROP TABLE "__odoo_services_v_khero_v" CASCADE;
  DROP TABLE "__odoo_services_v_kstate_v" CASCADE;
  DROP TABLE "__odoo_services_v_kapp_v_list_sidebar" CASCADE;
  DROP TABLE "__odoo_services_v_kapp_v_list_tabs" CASCADE;
  DROP TABLE "__odoo_services_v_kapp_v_list_rows" CASCADE;
  DROP TABLE "__odoo_services_v_kapp_v_open_fields" CASCADE;
  DROP TABLE "__odoo_services_v_kapp_v_open_steps" CASCADE;
  DROP TABLE "__odoo_services_v_kapp_v" CASCADE;
  DROP TABLE "__odoo_services_v_kfeat_v_cards_items" CASCADE;
  DROP TABLE "__odoo_services_v_kfeat_v_cards" CASCADE;
  DROP TABLE "__odoo_services_v_kfeat_v" CASCADE;
  DROP TABLE "__odoo_services_v_klife_v_tabs" CASCADE;
  DROP TABLE "__odoo_services_v_klife_v" CASCADE;
  DROP TABLE "__odoo_services_v_ksteps_v_steps" CASCADE;
  DROP TABLE "__odoo_services_v_ksteps_v" CASCADE;
  DROP TABLE "__odoo_services_v_klist_v" CASCADE;
  DROP TABLE "__odoo_services_v_ksplit_v_facts" CASCADE;
  DROP TABLE "__odoo_services_v_ksplit_v" CASCADE;
  DROP TABLE "__odoo_services_v_kfaq_v_items" CASCADE;
  DROP TABLE "__odoo_services_v_kfaq_v" CASCADE;
  DROP TABLE "real_estate_modules_khero_window_sidebar" CASCADE;
  DROP TABLE "real_estate_modules_khero_window_tabs" CASCADE;
  DROP TABLE "real_estate_modules_khero_window_rows" CASCADE;
  DROP TABLE "real_estate_modules_khero_card_lines" CASCADE;
  DROP TABLE "real_estate_modules_khero" CASCADE;
  DROP TABLE "real_estate_modules_kstate" CASCADE;
  DROP TABLE "real_estate_modules_kapp_list_sidebar" CASCADE;
  DROP TABLE "real_estate_modules_kapp_list_tabs" CASCADE;
  DROP TABLE "real_estate_modules_kapp_list_rows" CASCADE;
  DROP TABLE "real_estate_modules_kapp_open_fields" CASCADE;
  DROP TABLE "real_estate_modules_kapp_open_steps" CASCADE;
  DROP TABLE "real_estate_modules_kapp" CASCADE;
  DROP TABLE "real_estate_modules_kfeat_cards_items" CASCADE;
  DROP TABLE "real_estate_modules_kfeat_cards" CASCADE;
  DROP TABLE "real_estate_modules_kfeat" CASCADE;
  DROP TABLE "real_estate_modules_klife_tabs" CASCADE;
  DROP TABLE "real_estate_modules_klife" CASCADE;
  DROP TABLE "real_estate_modules_ksteps_steps" CASCADE;
  DROP TABLE "real_estate_modules_ksteps" CASCADE;
  DROP TABLE "real_estate_modules_klist" CASCADE;
  DROP TABLE "real_estate_modules_ksplit_facts" CASCADE;
  DROP TABLE "real_estate_modules_ksplit" CASCADE;
  DROP TABLE "real_estate_modules_kfaq_items" CASCADE;
  DROP TABLE "real_estate_modules_kfaq" CASCADE;
  DROP TABLE "__real_estate_modules_v_khero_v_window_sidebar" CASCADE;
  DROP TABLE "__real_estate_modules_v_khero_v_window_tabs" CASCADE;
  DROP TABLE "__real_estate_modules_v_khero_v_window_rows" CASCADE;
  DROP TABLE "__real_estate_modules_v_khero_v_card_lines" CASCADE;
  DROP TABLE "__real_estate_modules_v_khero_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_kstate_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_kapp_v_list_sidebar" CASCADE;
  DROP TABLE "__real_estate_modules_v_kapp_v_list_tabs" CASCADE;
  DROP TABLE "__real_estate_modules_v_kapp_v_list_rows" CASCADE;
  DROP TABLE "__real_estate_modules_v_kapp_v_open_fields" CASCADE;
  DROP TABLE "__real_estate_modules_v_kapp_v_open_steps" CASCADE;
  DROP TABLE "__real_estate_modules_v_kapp_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_kfeat_v_cards_items" CASCADE;
  DROP TABLE "__real_estate_modules_v_kfeat_v_cards" CASCADE;
  DROP TABLE "__real_estate_modules_v_kfeat_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_klife_v_tabs" CASCADE;
  DROP TABLE "__real_estate_modules_v_klife_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_ksteps_v_steps" CASCADE;
  DROP TABLE "__real_estate_modules_v_ksteps_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_klist_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_ksplit_v_facts" CASCADE;
  DROP TABLE "__real_estate_modules_v_ksplit_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_kfaq_v_items" CASCADE;
  DROP TABLE "__real_estate_modules_v_kfaq_v" CASCADE;
  DROP TABLE "industries_khero_window_sidebar" CASCADE;
  DROP TABLE "industries_khero_window_tabs" CASCADE;
  DROP TABLE "industries_khero_window_rows" CASCADE;
  DROP TABLE "industries_khero_card_lines" CASCADE;
  DROP TABLE "industries_khero" CASCADE;
  DROP TABLE "industries_kstate" CASCADE;
  DROP TABLE "industries_kapp_list_sidebar" CASCADE;
  DROP TABLE "industries_kapp_list_tabs" CASCADE;
  DROP TABLE "industries_kapp_list_rows" CASCADE;
  DROP TABLE "industries_kapp_open_fields" CASCADE;
  DROP TABLE "industries_kapp_open_steps" CASCADE;
  DROP TABLE "industries_kapp" CASCADE;
  DROP TABLE "industries_kfeat_cards_items" CASCADE;
  DROP TABLE "industries_kfeat_cards" CASCADE;
  DROP TABLE "industries_kfeat" CASCADE;
  DROP TABLE "industries_klife_tabs" CASCADE;
  DROP TABLE "industries_klife" CASCADE;
  DROP TABLE "industries_ksteps_steps" CASCADE;
  DROP TABLE "industries_ksteps" CASCADE;
  DROP TABLE "industries_klist" CASCADE;
  DROP TABLE "industries_ksplit_facts" CASCADE;
  DROP TABLE "industries_ksplit" CASCADE;
  DROP TABLE "industries_kfaq_items" CASCADE;
  DROP TABLE "industries_kfaq" CASCADE;
  DROP TABLE "__industries_v_khero_v_window_sidebar" CASCADE;
  DROP TABLE "__industries_v_khero_v_window_tabs" CASCADE;
  DROP TABLE "__industries_v_khero_v_window_rows" CASCADE;
  DROP TABLE "__industries_v_khero_v_card_lines" CASCADE;
  DROP TABLE "__industries_v_khero_v" CASCADE;
  DROP TABLE "__industries_v_kstate_v" CASCADE;
  DROP TABLE "__industries_v_kapp_v_list_sidebar" CASCADE;
  DROP TABLE "__industries_v_kapp_v_list_tabs" CASCADE;
  DROP TABLE "__industries_v_kapp_v_list_rows" CASCADE;
  DROP TABLE "__industries_v_kapp_v_open_fields" CASCADE;
  DROP TABLE "__industries_v_kapp_v_open_steps" CASCADE;
  DROP TABLE "__industries_v_kapp_v" CASCADE;
  DROP TABLE "__industries_v_kfeat_v_cards_items" CASCADE;
  DROP TABLE "__industries_v_kfeat_v_cards" CASCADE;
  DROP TABLE "__industries_v_kfeat_v" CASCADE;
  DROP TABLE "__industries_v_klife_v_tabs" CASCADE;
  DROP TABLE "__industries_v_klife_v" CASCADE;
  DROP TABLE "__industries_v_ksteps_v_steps" CASCADE;
  DROP TABLE "__industries_v_ksteps_v" CASCADE;
  DROP TABLE "__industries_v_klist_v" CASCADE;
  DROP TABLE "__industries_v_ksplit_v_facts" CASCADE;
  DROP TABLE "__industries_v_ksplit_v" CASCADE;
  DROP TABLE "__industries_v_kfaq_v_items" CASCADE;
  DROP TABLE "__industries_v_kfaq_v" CASCADE;
  DROP TYPE "public"."enum_pages_khero_window_rows_state";
  DROP TYPE "public"."enum_pages_khero_primary_cta_type";
  DROP TYPE "public"."enum_pages_khero_secondary_cta_type";
  DROP TYPE "public"."enum_pages_kapp_list_rows_state";
  DROP TYPE "public"."enum_pages_kapp_open_steps_state";
  DROP TYPE "public"."enum_pages_kapp_link_type";
  DROP TYPE "public"."enum_pages_kfeat_cards_link_type";
  DROP TYPE "public"."enum_pages_kfeat_cards_visual";
  DROP TYPE "public"."enum_pages_kfeat_link_type";
  DROP TYPE "public"."enum_pages_klife_tabs_stage";
  DROP TYPE "public"."enum_pages_klife_tabs_link_type";
  DROP TYPE "public"."enum_pages_klist_source";
  DROP TYPE "public"."enum_pages_klist_link_type";
  DROP TYPE "public"."enum_pages_ksplit_link_type";
  DROP TYPE "public"."enum_pages_kfaq_link_type";
  DROP TYPE "public"."enum___pages_v_khero_v_window_rows_state";
  DROP TYPE "public"."enum___pages_v_khero_v_primary_cta_type";
  DROP TYPE "public"."enum___pages_v_khero_v_secondary_cta_type";
  DROP TYPE "public"."enum___pages_v_kapp_v_list_rows_state";
  DROP TYPE "public"."enum___pages_v_kapp_v_open_steps_state";
  DROP TYPE "public"."enum___pages_v_kapp_v_link_type";
  DROP TYPE "public"."enum___pages_v_kfeat_v_cards_link_type";
  DROP TYPE "public"."enum___pages_v_kfeat_v_cards_visual";
  DROP TYPE "public"."enum___pages_v_kfeat_v_link_type";
  DROP TYPE "public"."enum___pages_v_klife_v_tabs_stage";
  DROP TYPE "public"."enum___pages_v_klife_v_tabs_link_type";
  DROP TYPE "public"."enum___pages_v_klist_v_source";
  DROP TYPE "public"."enum___pages_v_klist_v_link_type";
  DROP TYPE "public"."enum___pages_v_ksplit_v_link_type";
  DROP TYPE "public"."enum___pages_v_kfaq_v_link_type";
  DROP TYPE "public"."enum_services_khero_window_rows_state";
  DROP TYPE "public"."enum_services_khero_primary_cta_type";
  DROP TYPE "public"."enum_services_khero_secondary_cta_type";
  DROP TYPE "public"."enum_services_kapp_list_rows_state";
  DROP TYPE "public"."enum_services_kapp_open_steps_state";
  DROP TYPE "public"."enum_services_kapp_link_type";
  DROP TYPE "public"."enum_services_kfeat_cards_link_type";
  DROP TYPE "public"."enum_services_kfeat_cards_visual";
  DROP TYPE "public"."enum_services_kfeat_link_type";
  DROP TYPE "public"."enum_services_klife_tabs_stage";
  DROP TYPE "public"."enum_services_klife_tabs_link_type";
  DROP TYPE "public"."enum_services_klist_source";
  DROP TYPE "public"."enum_services_klist_link_type";
  DROP TYPE "public"."enum_services_ksplit_link_type";
  DROP TYPE "public"."enum_services_kfaq_link_type";
  DROP TYPE "public"."enum___services_v_khero_v_window_rows_state";
  DROP TYPE "public"."enum___services_v_khero_v_primary_cta_type";
  DROP TYPE "public"."enum___services_v_khero_v_secondary_cta_type";
  DROP TYPE "public"."enum___services_v_kapp_v_list_rows_state";
  DROP TYPE "public"."enum___services_v_kapp_v_open_steps_state";
  DROP TYPE "public"."enum___services_v_kapp_v_link_type";
  DROP TYPE "public"."enum___services_v_kfeat_v_cards_link_type";
  DROP TYPE "public"."enum___services_v_kfeat_v_cards_visual";
  DROP TYPE "public"."enum___services_v_kfeat_v_link_type";
  DROP TYPE "public"."enum___services_v_klife_v_tabs_stage";
  DROP TYPE "public"."enum___services_v_klife_v_tabs_link_type";
  DROP TYPE "public"."enum___services_v_klist_v_source";
  DROP TYPE "public"."enum___services_v_klist_v_link_type";
  DROP TYPE "public"."enum___services_v_ksplit_v_link_type";
  DROP TYPE "public"."enum___services_v_kfaq_v_link_type";
  DROP TYPE "public"."enum_platforms_khero_window_rows_state";
  DROP TYPE "public"."enum_platforms_khero_primary_cta_type";
  DROP TYPE "public"."enum_platforms_khero_secondary_cta_type";
  DROP TYPE "public"."enum_platforms_kapp_list_rows_state";
  DROP TYPE "public"."enum_platforms_kapp_open_steps_state";
  DROP TYPE "public"."enum_platforms_kapp_link_type";
  DROP TYPE "public"."enum_platforms_kfeat_cards_link_type";
  DROP TYPE "public"."enum_platforms_kfeat_cards_visual";
  DROP TYPE "public"."enum_platforms_kfeat_link_type";
  DROP TYPE "public"."enum_platforms_klife_tabs_stage";
  DROP TYPE "public"."enum_platforms_klife_tabs_link_type";
  DROP TYPE "public"."enum_platforms_klist_source";
  DROP TYPE "public"."enum_platforms_klist_link_type";
  DROP TYPE "public"."enum_platforms_ksplit_link_type";
  DROP TYPE "public"."enum_platforms_kfaq_link_type";
  DROP TYPE "public"."enum___platforms_v_khero_v_window_rows_state";
  DROP TYPE "public"."enum___platforms_v_khero_v_primary_cta_type";
  DROP TYPE "public"."enum___platforms_v_khero_v_secondary_cta_type";
  DROP TYPE "public"."enum___platforms_v_kapp_v_list_rows_state";
  DROP TYPE "public"."enum___platforms_v_kapp_v_open_steps_state";
  DROP TYPE "public"."enum___platforms_v_kapp_v_link_type";
  DROP TYPE "public"."enum___platforms_v_kfeat_v_cards_link_type";
  DROP TYPE "public"."enum___platforms_v_kfeat_v_cards_visual";
  DROP TYPE "public"."enum___platforms_v_kfeat_v_link_type";
  DROP TYPE "public"."enum___platforms_v_klife_v_tabs_stage";
  DROP TYPE "public"."enum___platforms_v_klife_v_tabs_link_type";
  DROP TYPE "public"."enum___platforms_v_klist_v_source";
  DROP TYPE "public"."enum___platforms_v_klist_v_link_type";
  DROP TYPE "public"."enum___platforms_v_ksplit_v_link_type";
  DROP TYPE "public"."enum___platforms_v_kfaq_v_link_type";
  DROP TYPE "public"."enum_odoo_services_khero_window_rows_state";
  DROP TYPE "public"."enum_odoo_services_khero_primary_cta_type";
  DROP TYPE "public"."enum_odoo_services_khero_secondary_cta_type";
  DROP TYPE "public"."enum_odoo_services_kapp_list_rows_state";
  DROP TYPE "public"."enum_odoo_services_kapp_open_steps_state";
  DROP TYPE "public"."enum_odoo_services_kapp_link_type";
  DROP TYPE "public"."enum_odoo_services_kfeat_cards_link_type";
  DROP TYPE "public"."enum_odoo_services_kfeat_cards_visual";
  DROP TYPE "public"."enum_odoo_services_kfeat_link_type";
  DROP TYPE "public"."enum_odoo_services_klife_tabs_stage";
  DROP TYPE "public"."enum_odoo_services_klife_tabs_link_type";
  DROP TYPE "public"."enum_odoo_services_klist_source";
  DROP TYPE "public"."enum_odoo_services_klist_link_type";
  DROP TYPE "public"."enum_odoo_services_ksplit_link_type";
  DROP TYPE "public"."enum_odoo_services_kfaq_link_type";
  DROP TYPE "public"."enum___odoo_services_v_khero_v_window_rows_state";
  DROP TYPE "public"."enum___odoo_services_v_khero_v_primary_cta_type";
  DROP TYPE "public"."enum___odoo_services_v_khero_v_secondary_cta_type";
  DROP TYPE "public"."enum___odoo_services_v_kapp_v_list_rows_state";
  DROP TYPE "public"."enum___odoo_services_v_kapp_v_open_steps_state";
  DROP TYPE "public"."enum___odoo_services_v_kapp_v_link_type";
  DROP TYPE "public"."enum___odoo_services_v_kfeat_v_cards_link_type";
  DROP TYPE "public"."enum___odoo_services_v_kfeat_v_cards_visual";
  DROP TYPE "public"."enum___odoo_services_v_kfeat_v_link_type";
  DROP TYPE "public"."enum___odoo_services_v_klife_v_tabs_stage";
  DROP TYPE "public"."enum___odoo_services_v_klife_v_tabs_link_type";
  DROP TYPE "public"."enum___odoo_services_v_klist_v_source";
  DROP TYPE "public"."enum___odoo_services_v_klist_v_link_type";
  DROP TYPE "public"."enum___odoo_services_v_ksplit_v_link_type";
  DROP TYPE "public"."enum___odoo_services_v_kfaq_v_link_type";
  DROP TYPE "public"."enum_real_estate_modules_khero_window_rows_state";
  DROP TYPE "public"."enum_real_estate_modules_khero_primary_cta_type";
  DROP TYPE "public"."enum_real_estate_modules_khero_secondary_cta_type";
  DROP TYPE "public"."enum_real_estate_modules_kapp_list_rows_state";
  DROP TYPE "public"."enum_real_estate_modules_kapp_open_steps_state";
  DROP TYPE "public"."enum_real_estate_modules_kapp_link_type";
  DROP TYPE "public"."enum_real_estate_modules_kfeat_cards_link_type";
  DROP TYPE "public"."enum_real_estate_modules_kfeat_cards_visual";
  DROP TYPE "public"."enum_real_estate_modules_kfeat_link_type";
  DROP TYPE "public"."enum_real_estate_modules_klife_tabs_stage";
  DROP TYPE "public"."enum_real_estate_modules_klife_tabs_link_type";
  DROP TYPE "public"."enum_real_estate_modules_klist_source";
  DROP TYPE "public"."enum_real_estate_modules_klist_link_type";
  DROP TYPE "public"."enum_real_estate_modules_ksplit_link_type";
  DROP TYPE "public"."enum_real_estate_modules_kfaq_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_khero_v_window_rows_state";
  DROP TYPE "public"."enum___real_estate_modules_v_khero_v_primary_cta_type";
  DROP TYPE "public"."enum___real_estate_modules_v_khero_v_secondary_cta_type";
  DROP TYPE "public"."enum___real_estate_modules_v_kapp_v_list_rows_state";
  DROP TYPE "public"."enum___real_estate_modules_v_kapp_v_open_steps_state";
  DROP TYPE "public"."enum___real_estate_modules_v_kapp_v_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_kfeat_v_cards_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_kfeat_v_cards_visual";
  DROP TYPE "public"."enum___real_estate_modules_v_kfeat_v_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_klife_v_tabs_stage";
  DROP TYPE "public"."enum___real_estate_modules_v_klife_v_tabs_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_klist_v_source";
  DROP TYPE "public"."enum___real_estate_modules_v_klist_v_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_ksplit_v_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_kfaq_v_link_type";
  DROP TYPE "public"."enum_industries_khero_window_rows_state";
  DROP TYPE "public"."enum_industries_khero_primary_cta_type";
  DROP TYPE "public"."enum_industries_khero_secondary_cta_type";
  DROP TYPE "public"."enum_industries_kapp_list_rows_state";
  DROP TYPE "public"."enum_industries_kapp_open_steps_state";
  DROP TYPE "public"."enum_industries_kapp_link_type";
  DROP TYPE "public"."enum_industries_kfeat_cards_link_type";
  DROP TYPE "public"."enum_industries_kfeat_cards_visual";
  DROP TYPE "public"."enum_industries_kfeat_link_type";
  DROP TYPE "public"."enum_industries_klife_tabs_stage";
  DROP TYPE "public"."enum_industries_klife_tabs_link_type";
  DROP TYPE "public"."enum_industries_klist_source";
  DROP TYPE "public"."enum_industries_klist_link_type";
  DROP TYPE "public"."enum_industries_ksplit_link_type";
  DROP TYPE "public"."enum_industries_kfaq_link_type";
  DROP TYPE "public"."enum___industries_v_khero_v_window_rows_state";
  DROP TYPE "public"."enum___industries_v_khero_v_primary_cta_type";
  DROP TYPE "public"."enum___industries_v_khero_v_secondary_cta_type";
  DROP TYPE "public"."enum___industries_v_kapp_v_list_rows_state";
  DROP TYPE "public"."enum___industries_v_kapp_v_open_steps_state";
  DROP TYPE "public"."enum___industries_v_kapp_v_link_type";
  DROP TYPE "public"."enum___industries_v_kfeat_v_cards_link_type";
  DROP TYPE "public"."enum___industries_v_kfeat_v_cards_visual";
  DROP TYPE "public"."enum___industries_v_kfeat_v_link_type";
  DROP TYPE "public"."enum___industries_v_klife_v_tabs_stage";
  DROP TYPE "public"."enum___industries_v_klife_v_tabs_link_type";
  DROP TYPE "public"."enum___industries_v_klist_v_source";
  DROP TYPE "public"."enum___industries_v_klist_v_link_type";
  DROP TYPE "public"."enum___industries_v_ksplit_v_link_type";
  DROP TYPE "public"."enum___industries_v_kfaq_v_link_type";`)
}
