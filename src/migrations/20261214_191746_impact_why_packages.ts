import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_impact_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_why_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum_pages_why_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_pkgs_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_pkgs_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_impact_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_why_v_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum___pages_v_why_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_pkgs_v_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_pkgs_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_impact_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_why_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum_services_why_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_pkgs_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_pkgs_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_impact_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_why_v_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum___services_v_why_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_pkgs_v_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_pkgs_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_impact_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_why_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum_platforms_why_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_pkgs_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_pkgs_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_impact_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_why_v_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum___platforms_v_why_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_pkgs_v_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_pkgs_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_impact_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_why_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum_odoo_services_why_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_pkgs_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_pkgs_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_impact_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_why_v_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum___odoo_services_v_why_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_pkgs_v_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_pkgs_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_impact_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_why_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum_real_estate_modules_why_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_pkgs_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_pkgs_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_impact_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_why_v_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum___real_estate_modules_v_why_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_pkgs_v_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_pkgs_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_impact_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_why_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum_industries_why_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_pkgs_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_pkgs_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_impact_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_why_v_panels_picture" AS ENUM('team', 'local', 'method', 'lifecycle');
  CREATE TYPE "public"."enum___industries_v_why_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_pkgs_v_packages_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_pkgs_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TABLE "pages_impact_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_impact_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_why_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_why_panels_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_why_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum_pages_why_panels_picture" DEFAULT 'team'
  );
  
  CREATE TABLE "pages_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_why_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_pkgs_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "pages_pkgs_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum_pages_pkgs_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_pkgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_pkgs_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_impact_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_impact_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_impact_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_why_v_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_why_v_panels_figures" (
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
  
  CREATE TABLE "__pages_v_why_v_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum___pages_v_why_v_panels_picture" DEFAULT 'team',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_why_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_why_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_pkgs_v_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_pkgs_v_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum___pages_v_pkgs_v_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_pkgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_pkgs_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_impact_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "services_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_impact_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_why_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_why_panels_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "services_why_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum_services_why_panels_picture" DEFAULT 'team'
  );
  
  CREATE TABLE "services_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_why_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_pkgs_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "services_pkgs_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum_services_pkgs_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "services_pkgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_pkgs_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_impact_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_impact_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_impact_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_why_v_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_why_v_panels_figures" (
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
  
  CREATE TABLE "__services_v_why_v_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum___services_v_why_v_panels_picture" DEFAULT 'team',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_why_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_why_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_pkgs_v_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_pkgs_v_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum___services_v_pkgs_v_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_pkgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_pkgs_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_impact_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "platforms_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_impact_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_why_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "platforms_why_panels_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "platforms_why_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum_platforms_why_panels_picture" DEFAULT 'team'
  );
  
  CREATE TABLE "platforms_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_why_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_pkgs_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "platforms_pkgs_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum_platforms_pkgs_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "platforms_pkgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_pkgs_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_impact_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_impact_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_impact_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_why_v_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_why_v_panels_figures" (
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
  
  CREATE TABLE "__platforms_v_why_v_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum___platforms_v_why_v_panels_picture" DEFAULT 'team',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_why_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_why_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_pkgs_v_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_pkgs_v_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum___platforms_v_pkgs_v_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_pkgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_pkgs_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_impact_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "odoo_services_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_impact_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_why_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "odoo_services_why_panels_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "odoo_services_why_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum_odoo_services_why_panels_picture" DEFAULT 'team'
  );
  
  CREATE TABLE "odoo_services_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_why_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_pkgs_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "odoo_services_pkgs_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum_odoo_services_pkgs_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "odoo_services_pkgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_pkgs_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_impact_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_impact_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_impact_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_why_v_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_why_v_panels_figures" (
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
  
  CREATE TABLE "__odoo_services_v_why_v_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum___odoo_services_v_why_v_panels_picture" DEFAULT 'team',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_why_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_why_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_pkgs_v_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_pkgs_v_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum___odoo_services_v_pkgs_v_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_pkgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_pkgs_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_impact_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "real_estate_modules_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_impact_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_why_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "real_estate_modules_why_panels_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "real_estate_modules_why_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum_real_estate_modules_why_panels_picture" DEFAULT 'team'
  );
  
  CREATE TABLE "real_estate_modules_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_why_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_pkgs_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "real_estate_modules_pkgs_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum_real_estate_modules_pkgs_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "real_estate_modules_pkgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_pkgs_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_impact_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_impact_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_impact_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_why_v_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_why_v_panels_figures" (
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
  
  CREATE TABLE "__real_estate_modules_v_why_v_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum___real_estate_modules_v_why_v_panels_picture" DEFAULT 'team',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_why_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_why_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_pkgs_v_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_pkgs_v_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum___real_estate_modules_v_pkgs_v_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_pkgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_pkgs_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_impact_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "industries_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_impact_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_why_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "industries_why_panels_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "industries_why_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum_industries_why_panels_picture" DEFAULT 'team'
  );
  
  CREATE TABLE "industries_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_why_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_pkgs_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "industries_pkgs_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum_industries_pkgs_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "industries_pkgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_pkgs_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_impact_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_impact_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_impact_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_why_v_panels_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_why_v_panels_figures" (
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
  
  CREATE TABLE "__industries_v_why_v_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"picture" "enum___industries_v_why_v_panels_picture" DEFAULT 'team',
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_why_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"closing" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_why_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_pkgs_v_packages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_pkgs_v_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"summary" varchar,
  	"includes_title" varchar DEFAULT 'It includes',
  	"platforms_note" varchar,
  	"featured" boolean DEFAULT false,
  	"link_type" "enum___industries_v_pkgs_v_packages_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_pkgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_pkgs_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_impact_items" ADD CONSTRAINT "pages_impact_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_impact" ADD CONSTRAINT "pages_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_why_panels_labels" ADD CONSTRAINT "pages_why_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_why_panels_figures" ADD CONSTRAINT "pages_why_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_why_panels" ADD CONSTRAINT "pages_why_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_why" ADD CONSTRAINT "pages_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_pkgs_packages_includes" ADD CONSTRAINT "pages_pkgs_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_pkgs_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_pkgs_packages" ADD CONSTRAINT "pages_pkgs_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_pkgs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_pkgs" ADD CONSTRAINT "pages_pkgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_impact_v_items" ADD CONSTRAINT "__pages_v_impact_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_impact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_impact_v" ADD CONSTRAINT "__pages_v_impact_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_why_v_panels_labels" ADD CONSTRAINT "__pages_v_why_v_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_why_v_panels_figures" ADD CONSTRAINT "__pages_v_why_v_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_why_v_panels" ADD CONSTRAINT "__pages_v_why_v_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_why_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_why_v" ADD CONSTRAINT "__pages_v_why_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_pkgs_v_packages_includes" ADD CONSTRAINT "__pages_v_pkgs_v_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_pkgs_v_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_pkgs_v_packages" ADD CONSTRAINT "__pages_v_pkgs_v_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_pkgs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_pkgs_v" ADD CONSTRAINT "__pages_v_pkgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_impact_items" ADD CONSTRAINT "services_impact_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_impact" ADD CONSTRAINT "services_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_why_panels_labels" ADD CONSTRAINT "services_why_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_why_panels_figures" ADD CONSTRAINT "services_why_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_why_panels" ADD CONSTRAINT "services_why_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_why" ADD CONSTRAINT "services_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_pkgs_packages_includes" ADD CONSTRAINT "services_pkgs_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_pkgs_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_pkgs_packages" ADD CONSTRAINT "services_pkgs_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_pkgs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_pkgs" ADD CONSTRAINT "services_pkgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_impact_v_items" ADD CONSTRAINT "__services_v_impact_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_impact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_impact_v" ADD CONSTRAINT "__services_v_impact_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_why_v_panels_labels" ADD CONSTRAINT "__services_v_why_v_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_why_v_panels_figures" ADD CONSTRAINT "__services_v_why_v_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_why_v_panels" ADD CONSTRAINT "__services_v_why_v_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_why_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_why_v" ADD CONSTRAINT "__services_v_why_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_pkgs_v_packages_includes" ADD CONSTRAINT "__services_v_pkgs_v_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_pkgs_v_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_pkgs_v_packages" ADD CONSTRAINT "__services_v_pkgs_v_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_pkgs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_pkgs_v" ADD CONSTRAINT "__services_v_pkgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_impact_items" ADD CONSTRAINT "platforms_impact_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_impact" ADD CONSTRAINT "platforms_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_why_panels_labels" ADD CONSTRAINT "platforms_why_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_why_panels_figures" ADD CONSTRAINT "platforms_why_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_why_panels" ADD CONSTRAINT "platforms_why_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_why" ADD CONSTRAINT "platforms_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_pkgs_packages_includes" ADD CONSTRAINT "platforms_pkgs_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_pkgs_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_pkgs_packages" ADD CONSTRAINT "platforms_pkgs_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_pkgs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_pkgs" ADD CONSTRAINT "platforms_pkgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_impact_v_items" ADD CONSTRAINT "__platforms_v_impact_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_impact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_impact_v" ADD CONSTRAINT "__platforms_v_impact_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_why_v_panels_labels" ADD CONSTRAINT "__platforms_v_why_v_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_why_v_panels_figures" ADD CONSTRAINT "__platforms_v_why_v_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_why_v_panels" ADD CONSTRAINT "__platforms_v_why_v_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_why_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_why_v" ADD CONSTRAINT "__platforms_v_why_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_pkgs_v_packages_includes" ADD CONSTRAINT "__platforms_v_pkgs_v_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_pkgs_v_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_pkgs_v_packages" ADD CONSTRAINT "__platforms_v_pkgs_v_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_pkgs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_pkgs_v" ADD CONSTRAINT "__platforms_v_pkgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_impact_items" ADD CONSTRAINT "odoo_services_impact_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_impact" ADD CONSTRAINT "odoo_services_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_why_panels_labels" ADD CONSTRAINT "odoo_services_why_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_why_panels_figures" ADD CONSTRAINT "odoo_services_why_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_why_panels" ADD CONSTRAINT "odoo_services_why_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_why" ADD CONSTRAINT "odoo_services_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_pkgs_packages_includes" ADD CONSTRAINT "odoo_services_pkgs_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_pkgs_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_pkgs_packages" ADD CONSTRAINT "odoo_services_pkgs_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_pkgs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_pkgs" ADD CONSTRAINT "odoo_services_pkgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_impact_v_items" ADD CONSTRAINT "__odoo_services_v_impact_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_impact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_impact_v" ADD CONSTRAINT "__odoo_services_v_impact_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_why_v_panels_labels" ADD CONSTRAINT "__odoo_services_v_why_v_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_why_v_panels_figures" ADD CONSTRAINT "__odoo_services_v_why_v_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_why_v_panels" ADD CONSTRAINT "__odoo_services_v_why_v_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_why_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_why_v" ADD CONSTRAINT "__odoo_services_v_why_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_pkgs_v_packages_includes" ADD CONSTRAINT "__odoo_services_v_pkgs_v_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_pkgs_v_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_pkgs_v_packages" ADD CONSTRAINT "__odoo_services_v_pkgs_v_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_pkgs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_pkgs_v" ADD CONSTRAINT "__odoo_services_v_pkgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_impact_items" ADD CONSTRAINT "real_estate_modules_impact_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_impact" ADD CONSTRAINT "real_estate_modules_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_why_panels_labels" ADD CONSTRAINT "real_estate_modules_why_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_why_panels_figures" ADD CONSTRAINT "real_estate_modules_why_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_why_panels" ADD CONSTRAINT "real_estate_modules_why_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_why" ADD CONSTRAINT "real_estate_modules_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_pkgs_packages_includes" ADD CONSTRAINT "real_estate_modules_pkgs_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_pkgs_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_pkgs_packages" ADD CONSTRAINT "real_estate_modules_pkgs_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_pkgs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_pkgs" ADD CONSTRAINT "real_estate_modules_pkgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_impact_v_items" ADD CONSTRAINT "__real_estate_modules_v_impact_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_impact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_impact_v" ADD CONSTRAINT "__real_estate_modules_v_impact_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_why_v_panels_labels" ADD CONSTRAINT "__real_estate_modules_v_why_v_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_why_v_panels_figures" ADD CONSTRAINT "__real_estate_modules_v_why_v_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_why_v_panels" ADD CONSTRAINT "__real_estate_modules_v_why_v_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_why_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_why_v" ADD CONSTRAINT "__real_estate_modules_v_why_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_pkgs_v_packages_includes" ADD CONSTRAINT "__real_estate_modules_v_pkgs_v_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_pkgs_v_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_pkgs_v_packages" ADD CONSTRAINT "__real_estate_modules_v_pkgs_v_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_pkgs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_pkgs_v" ADD CONSTRAINT "__real_estate_modules_v_pkgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_impact_items" ADD CONSTRAINT "industries_impact_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_impact" ADD CONSTRAINT "industries_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_why_panels_labels" ADD CONSTRAINT "industries_why_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_why_panels_figures" ADD CONSTRAINT "industries_why_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_why_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_why_panels" ADD CONSTRAINT "industries_why_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_why" ADD CONSTRAINT "industries_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_pkgs_packages_includes" ADD CONSTRAINT "industries_pkgs_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_pkgs_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_pkgs_packages" ADD CONSTRAINT "industries_pkgs_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_pkgs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_pkgs" ADD CONSTRAINT "industries_pkgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_impact_v_items" ADD CONSTRAINT "__industries_v_impact_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_impact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_impact_v" ADD CONSTRAINT "__industries_v_impact_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_why_v_panels_labels" ADD CONSTRAINT "__industries_v_why_v_panels_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_why_v_panels_figures" ADD CONSTRAINT "__industries_v_why_v_panels_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_why_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_why_v_panels" ADD CONSTRAINT "__industries_v_why_v_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_why_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_why_v" ADD CONSTRAINT "__industries_v_why_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_pkgs_v_packages_includes" ADD CONSTRAINT "__industries_v_pkgs_v_packages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_pkgs_v_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_pkgs_v_packages" ADD CONSTRAINT "__industries_v_pkgs_v_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_pkgs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_pkgs_v" ADD CONSTRAINT "__industries_v_pkgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_impact_items_order_idx" ON "pages_impact_items" USING btree ("_order");
  CREATE INDEX "pages_impact_items_parent_id_idx" ON "pages_impact_items" USING btree ("_parent_id");
  CREATE INDEX "pages_impact_items_locale_idx" ON "pages_impact_items" USING btree ("_locale");
  CREATE INDEX "pages_impact_order_idx" ON "pages_impact" USING btree ("_order");
  CREATE INDEX "pages_impact_parent_id_idx" ON "pages_impact" USING btree ("_parent_id");
  CREATE INDEX "pages_impact_path_idx" ON "pages_impact" USING btree ("_path");
  CREATE INDEX "pages_impact_locale_idx" ON "pages_impact" USING btree ("_locale");
  CREATE INDEX "pages_why_panels_labels_order_idx" ON "pages_why_panels_labels" USING btree ("_order");
  CREATE INDEX "pages_why_panels_labels_parent_id_idx" ON "pages_why_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "pages_why_panels_labels_locale_idx" ON "pages_why_panels_labels" USING btree ("_locale");
  CREATE INDEX "pages_why_panels_figures_order_idx" ON "pages_why_panels_figures" USING btree ("_order");
  CREATE INDEX "pages_why_panels_figures_parent_id_idx" ON "pages_why_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "pages_why_panels_figures_locale_idx" ON "pages_why_panels_figures" USING btree ("_locale");
  CREATE INDEX "pages_why_panels_order_idx" ON "pages_why_panels" USING btree ("_order");
  CREATE INDEX "pages_why_panels_parent_id_idx" ON "pages_why_panels" USING btree ("_parent_id");
  CREATE INDEX "pages_why_panels_locale_idx" ON "pages_why_panels" USING btree ("_locale");
  CREATE INDEX "pages_why_order_idx" ON "pages_why" USING btree ("_order");
  CREATE INDEX "pages_why_parent_id_idx" ON "pages_why" USING btree ("_parent_id");
  CREATE INDEX "pages_why_path_idx" ON "pages_why" USING btree ("_path");
  CREATE INDEX "pages_why_locale_idx" ON "pages_why" USING btree ("_locale");
  CREATE INDEX "pages_pkgs_packages_includes_order_idx" ON "pages_pkgs_packages_includes" USING btree ("_order");
  CREATE INDEX "pages_pkgs_packages_includes_parent_id_idx" ON "pages_pkgs_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "pages_pkgs_packages_includes_locale_idx" ON "pages_pkgs_packages_includes" USING btree ("_locale");
  CREATE INDEX "pages_pkgs_packages_order_idx" ON "pages_pkgs_packages" USING btree ("_order");
  CREATE INDEX "pages_pkgs_packages_parent_id_idx" ON "pages_pkgs_packages" USING btree ("_parent_id");
  CREATE INDEX "pages_pkgs_packages_locale_idx" ON "pages_pkgs_packages" USING btree ("_locale");
  CREATE INDEX "pages_pkgs_order_idx" ON "pages_pkgs" USING btree ("_order");
  CREATE INDEX "pages_pkgs_parent_id_idx" ON "pages_pkgs" USING btree ("_parent_id");
  CREATE INDEX "pages_pkgs_path_idx" ON "pages_pkgs" USING btree ("_path");
  CREATE INDEX "pages_pkgs_locale_idx" ON "pages_pkgs" USING btree ("_locale");
  CREATE INDEX "__pages_v_impact_v_items_order_idx" ON "__pages_v_impact_v_items" USING btree ("_order");
  CREATE INDEX "__pages_v_impact_v_items_parent_id_idx" ON "__pages_v_impact_v_items" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_impact_v_items_locale_idx" ON "__pages_v_impact_v_items" USING btree ("_locale");
  CREATE INDEX "__pages_v_impact_v_order_idx" ON "__pages_v_impact_v" USING btree ("_order");
  CREATE INDEX "__pages_v_impact_v_parent_id_idx" ON "__pages_v_impact_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_impact_v_path_idx" ON "__pages_v_impact_v" USING btree ("_path");
  CREATE INDEX "__pages_v_impact_v_locale_idx" ON "__pages_v_impact_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_why_v_panels_labels_order_idx" ON "__pages_v_why_v_panels_labels" USING btree ("_order");
  CREATE INDEX "__pages_v_why_v_panels_labels_parent_id_idx" ON "__pages_v_why_v_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_why_v_panels_labels_locale_idx" ON "__pages_v_why_v_panels_labels" USING btree ("_locale");
  CREATE INDEX "__pages_v_why_v_panels_figures_order_idx" ON "__pages_v_why_v_panels_figures" USING btree ("_order");
  CREATE INDEX "__pages_v_why_v_panels_figures_parent_id_idx" ON "__pages_v_why_v_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_why_v_panels_figures_locale_idx" ON "__pages_v_why_v_panels_figures" USING btree ("_locale");
  CREATE INDEX "__pages_v_why_v_panels_order_idx" ON "__pages_v_why_v_panels" USING btree ("_order");
  CREATE INDEX "__pages_v_why_v_panels_parent_id_idx" ON "__pages_v_why_v_panels" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_why_v_panels_locale_idx" ON "__pages_v_why_v_panels" USING btree ("_locale");
  CREATE INDEX "__pages_v_why_v_order_idx" ON "__pages_v_why_v" USING btree ("_order");
  CREATE INDEX "__pages_v_why_v_parent_id_idx" ON "__pages_v_why_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_why_v_path_idx" ON "__pages_v_why_v" USING btree ("_path");
  CREATE INDEX "__pages_v_why_v_locale_idx" ON "__pages_v_why_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_pkgs_v_packages_includes_order_idx" ON "__pages_v_pkgs_v_packages_includes" USING btree ("_order");
  CREATE INDEX "__pages_v_pkgs_v_packages_includes_parent_id_idx" ON "__pages_v_pkgs_v_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_pkgs_v_packages_includes_locale_idx" ON "__pages_v_pkgs_v_packages_includes" USING btree ("_locale");
  CREATE INDEX "__pages_v_pkgs_v_packages_order_idx" ON "__pages_v_pkgs_v_packages" USING btree ("_order");
  CREATE INDEX "__pages_v_pkgs_v_packages_parent_id_idx" ON "__pages_v_pkgs_v_packages" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_pkgs_v_packages_locale_idx" ON "__pages_v_pkgs_v_packages" USING btree ("_locale");
  CREATE INDEX "__pages_v_pkgs_v_order_idx" ON "__pages_v_pkgs_v" USING btree ("_order");
  CREATE INDEX "__pages_v_pkgs_v_parent_id_idx" ON "__pages_v_pkgs_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_pkgs_v_path_idx" ON "__pages_v_pkgs_v" USING btree ("_path");
  CREATE INDEX "__pages_v_pkgs_v_locale_idx" ON "__pages_v_pkgs_v" USING btree ("_locale");
  CREATE INDEX "services_impact_items_order_idx" ON "services_impact_items" USING btree ("_order");
  CREATE INDEX "services_impact_items_parent_id_idx" ON "services_impact_items" USING btree ("_parent_id");
  CREATE INDEX "services_impact_items_locale_idx" ON "services_impact_items" USING btree ("_locale");
  CREATE INDEX "services_impact_order_idx" ON "services_impact" USING btree ("_order");
  CREATE INDEX "services_impact_parent_id_idx" ON "services_impact" USING btree ("_parent_id");
  CREATE INDEX "services_impact_path_idx" ON "services_impact" USING btree ("_path");
  CREATE INDEX "services_impact_locale_idx" ON "services_impact" USING btree ("_locale");
  CREATE INDEX "services_why_panels_labels_order_idx" ON "services_why_panels_labels" USING btree ("_order");
  CREATE INDEX "services_why_panels_labels_parent_id_idx" ON "services_why_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "services_why_panels_labels_locale_idx" ON "services_why_panels_labels" USING btree ("_locale");
  CREATE INDEX "services_why_panels_figures_order_idx" ON "services_why_panels_figures" USING btree ("_order");
  CREATE INDEX "services_why_panels_figures_parent_id_idx" ON "services_why_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "services_why_panels_figures_locale_idx" ON "services_why_panels_figures" USING btree ("_locale");
  CREATE INDEX "services_why_panels_order_idx" ON "services_why_panels" USING btree ("_order");
  CREATE INDEX "services_why_panels_parent_id_idx" ON "services_why_panels" USING btree ("_parent_id");
  CREATE INDEX "services_why_panels_locale_idx" ON "services_why_panels" USING btree ("_locale");
  CREATE INDEX "services_why_order_idx" ON "services_why" USING btree ("_order");
  CREATE INDEX "services_why_parent_id_idx" ON "services_why" USING btree ("_parent_id");
  CREATE INDEX "services_why_path_idx" ON "services_why" USING btree ("_path");
  CREATE INDEX "services_why_locale_idx" ON "services_why" USING btree ("_locale");
  CREATE INDEX "services_pkgs_packages_includes_order_idx" ON "services_pkgs_packages_includes" USING btree ("_order");
  CREATE INDEX "services_pkgs_packages_includes_parent_id_idx" ON "services_pkgs_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "services_pkgs_packages_includes_locale_idx" ON "services_pkgs_packages_includes" USING btree ("_locale");
  CREATE INDEX "services_pkgs_packages_order_idx" ON "services_pkgs_packages" USING btree ("_order");
  CREATE INDEX "services_pkgs_packages_parent_id_idx" ON "services_pkgs_packages" USING btree ("_parent_id");
  CREATE INDEX "services_pkgs_packages_locale_idx" ON "services_pkgs_packages" USING btree ("_locale");
  CREATE INDEX "services_pkgs_order_idx" ON "services_pkgs" USING btree ("_order");
  CREATE INDEX "services_pkgs_parent_id_idx" ON "services_pkgs" USING btree ("_parent_id");
  CREATE INDEX "services_pkgs_path_idx" ON "services_pkgs" USING btree ("_path");
  CREATE INDEX "services_pkgs_locale_idx" ON "services_pkgs" USING btree ("_locale");
  CREATE INDEX "__services_v_impact_v_items_order_idx" ON "__services_v_impact_v_items" USING btree ("_order");
  CREATE INDEX "__services_v_impact_v_items_parent_id_idx" ON "__services_v_impact_v_items" USING btree ("_parent_id");
  CREATE INDEX "__services_v_impact_v_items_locale_idx" ON "__services_v_impact_v_items" USING btree ("_locale");
  CREATE INDEX "__services_v_impact_v_order_idx" ON "__services_v_impact_v" USING btree ("_order");
  CREATE INDEX "__services_v_impact_v_parent_id_idx" ON "__services_v_impact_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_impact_v_path_idx" ON "__services_v_impact_v" USING btree ("_path");
  CREATE INDEX "__services_v_impact_v_locale_idx" ON "__services_v_impact_v" USING btree ("_locale");
  CREATE INDEX "__services_v_why_v_panels_labels_order_idx" ON "__services_v_why_v_panels_labels" USING btree ("_order");
  CREATE INDEX "__services_v_why_v_panels_labels_parent_id_idx" ON "__services_v_why_v_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "__services_v_why_v_panels_labels_locale_idx" ON "__services_v_why_v_panels_labels" USING btree ("_locale");
  CREATE INDEX "__services_v_why_v_panels_figures_order_idx" ON "__services_v_why_v_panels_figures" USING btree ("_order");
  CREATE INDEX "__services_v_why_v_panels_figures_parent_id_idx" ON "__services_v_why_v_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "__services_v_why_v_panels_figures_locale_idx" ON "__services_v_why_v_panels_figures" USING btree ("_locale");
  CREATE INDEX "__services_v_why_v_panels_order_idx" ON "__services_v_why_v_panels" USING btree ("_order");
  CREATE INDEX "__services_v_why_v_panels_parent_id_idx" ON "__services_v_why_v_panels" USING btree ("_parent_id");
  CREATE INDEX "__services_v_why_v_panels_locale_idx" ON "__services_v_why_v_panels" USING btree ("_locale");
  CREATE INDEX "__services_v_why_v_order_idx" ON "__services_v_why_v" USING btree ("_order");
  CREATE INDEX "__services_v_why_v_parent_id_idx" ON "__services_v_why_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_why_v_path_idx" ON "__services_v_why_v" USING btree ("_path");
  CREATE INDEX "__services_v_why_v_locale_idx" ON "__services_v_why_v" USING btree ("_locale");
  CREATE INDEX "__services_v_pkgs_v_packages_includes_order_idx" ON "__services_v_pkgs_v_packages_includes" USING btree ("_order");
  CREATE INDEX "__services_v_pkgs_v_packages_includes_parent_id_idx" ON "__services_v_pkgs_v_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "__services_v_pkgs_v_packages_includes_locale_idx" ON "__services_v_pkgs_v_packages_includes" USING btree ("_locale");
  CREATE INDEX "__services_v_pkgs_v_packages_order_idx" ON "__services_v_pkgs_v_packages" USING btree ("_order");
  CREATE INDEX "__services_v_pkgs_v_packages_parent_id_idx" ON "__services_v_pkgs_v_packages" USING btree ("_parent_id");
  CREATE INDEX "__services_v_pkgs_v_packages_locale_idx" ON "__services_v_pkgs_v_packages" USING btree ("_locale");
  CREATE INDEX "__services_v_pkgs_v_order_idx" ON "__services_v_pkgs_v" USING btree ("_order");
  CREATE INDEX "__services_v_pkgs_v_parent_id_idx" ON "__services_v_pkgs_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_pkgs_v_path_idx" ON "__services_v_pkgs_v" USING btree ("_path");
  CREATE INDEX "__services_v_pkgs_v_locale_idx" ON "__services_v_pkgs_v" USING btree ("_locale");
  CREATE INDEX "platforms_impact_items_order_idx" ON "platforms_impact_items" USING btree ("_order");
  CREATE INDEX "platforms_impact_items_parent_id_idx" ON "platforms_impact_items" USING btree ("_parent_id");
  CREATE INDEX "platforms_impact_items_locale_idx" ON "platforms_impact_items" USING btree ("_locale");
  CREATE INDEX "platforms_impact_order_idx" ON "platforms_impact" USING btree ("_order");
  CREATE INDEX "platforms_impact_parent_id_idx" ON "platforms_impact" USING btree ("_parent_id");
  CREATE INDEX "platforms_impact_path_idx" ON "platforms_impact" USING btree ("_path");
  CREATE INDEX "platforms_impact_locale_idx" ON "platforms_impact" USING btree ("_locale");
  CREATE INDEX "platforms_why_panels_labels_order_idx" ON "platforms_why_panels_labels" USING btree ("_order");
  CREATE INDEX "platforms_why_panels_labels_parent_id_idx" ON "platforms_why_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "platforms_why_panels_labels_locale_idx" ON "platforms_why_panels_labels" USING btree ("_locale");
  CREATE INDEX "platforms_why_panels_figures_order_idx" ON "platforms_why_panels_figures" USING btree ("_order");
  CREATE INDEX "platforms_why_panels_figures_parent_id_idx" ON "platforms_why_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "platforms_why_panels_figures_locale_idx" ON "platforms_why_panels_figures" USING btree ("_locale");
  CREATE INDEX "platforms_why_panels_order_idx" ON "platforms_why_panels" USING btree ("_order");
  CREATE INDEX "platforms_why_panels_parent_id_idx" ON "platforms_why_panels" USING btree ("_parent_id");
  CREATE INDEX "platforms_why_panels_locale_idx" ON "platforms_why_panels" USING btree ("_locale");
  CREATE INDEX "platforms_why_order_idx" ON "platforms_why" USING btree ("_order");
  CREATE INDEX "platforms_why_parent_id_idx" ON "platforms_why" USING btree ("_parent_id");
  CREATE INDEX "platforms_why_path_idx" ON "platforms_why" USING btree ("_path");
  CREATE INDEX "platforms_why_locale_idx" ON "platforms_why" USING btree ("_locale");
  CREATE INDEX "platforms_pkgs_packages_includes_order_idx" ON "platforms_pkgs_packages_includes" USING btree ("_order");
  CREATE INDEX "platforms_pkgs_packages_includes_parent_id_idx" ON "platforms_pkgs_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "platforms_pkgs_packages_includes_locale_idx" ON "platforms_pkgs_packages_includes" USING btree ("_locale");
  CREATE INDEX "platforms_pkgs_packages_order_idx" ON "platforms_pkgs_packages" USING btree ("_order");
  CREATE INDEX "platforms_pkgs_packages_parent_id_idx" ON "platforms_pkgs_packages" USING btree ("_parent_id");
  CREATE INDEX "platforms_pkgs_packages_locale_idx" ON "platforms_pkgs_packages" USING btree ("_locale");
  CREATE INDEX "platforms_pkgs_order_idx" ON "platforms_pkgs" USING btree ("_order");
  CREATE INDEX "platforms_pkgs_parent_id_idx" ON "platforms_pkgs" USING btree ("_parent_id");
  CREATE INDEX "platforms_pkgs_path_idx" ON "platforms_pkgs" USING btree ("_path");
  CREATE INDEX "platforms_pkgs_locale_idx" ON "platforms_pkgs" USING btree ("_locale");
  CREATE INDEX "__platforms_v_impact_v_items_order_idx" ON "__platforms_v_impact_v_items" USING btree ("_order");
  CREATE INDEX "__platforms_v_impact_v_items_parent_id_idx" ON "__platforms_v_impact_v_items" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_impact_v_items_locale_idx" ON "__platforms_v_impact_v_items" USING btree ("_locale");
  CREATE INDEX "__platforms_v_impact_v_order_idx" ON "__platforms_v_impact_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_impact_v_parent_id_idx" ON "__platforms_v_impact_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_impact_v_path_idx" ON "__platforms_v_impact_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_impact_v_locale_idx" ON "__platforms_v_impact_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_why_v_panels_labels_order_idx" ON "__platforms_v_why_v_panels_labels" USING btree ("_order");
  CREATE INDEX "__platforms_v_why_v_panels_labels_parent_id_idx" ON "__platforms_v_why_v_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_why_v_panels_labels_locale_idx" ON "__platforms_v_why_v_panels_labels" USING btree ("_locale");
  CREATE INDEX "__platforms_v_why_v_panels_figures_order_idx" ON "__platforms_v_why_v_panels_figures" USING btree ("_order");
  CREATE INDEX "__platforms_v_why_v_panels_figures_parent_id_idx" ON "__platforms_v_why_v_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_why_v_panels_figures_locale_idx" ON "__platforms_v_why_v_panels_figures" USING btree ("_locale");
  CREATE INDEX "__platforms_v_why_v_panels_order_idx" ON "__platforms_v_why_v_panels" USING btree ("_order");
  CREATE INDEX "__platforms_v_why_v_panels_parent_id_idx" ON "__platforms_v_why_v_panels" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_why_v_panels_locale_idx" ON "__platforms_v_why_v_panels" USING btree ("_locale");
  CREATE INDEX "__platforms_v_why_v_order_idx" ON "__platforms_v_why_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_why_v_parent_id_idx" ON "__platforms_v_why_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_why_v_path_idx" ON "__platforms_v_why_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_why_v_locale_idx" ON "__platforms_v_why_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_pkgs_v_packages_includes_order_idx" ON "__platforms_v_pkgs_v_packages_includes" USING btree ("_order");
  CREATE INDEX "__platforms_v_pkgs_v_packages_includes_parent_id_idx" ON "__platforms_v_pkgs_v_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_pkgs_v_packages_includes_locale_idx" ON "__platforms_v_pkgs_v_packages_includes" USING btree ("_locale");
  CREATE INDEX "__platforms_v_pkgs_v_packages_order_idx" ON "__platforms_v_pkgs_v_packages" USING btree ("_order");
  CREATE INDEX "__platforms_v_pkgs_v_packages_parent_id_idx" ON "__platforms_v_pkgs_v_packages" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_pkgs_v_packages_locale_idx" ON "__platforms_v_pkgs_v_packages" USING btree ("_locale");
  CREATE INDEX "__platforms_v_pkgs_v_order_idx" ON "__platforms_v_pkgs_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_pkgs_v_parent_id_idx" ON "__platforms_v_pkgs_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_pkgs_v_path_idx" ON "__platforms_v_pkgs_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_pkgs_v_locale_idx" ON "__platforms_v_pkgs_v" USING btree ("_locale");
  CREATE INDEX "odoo_services_impact_items_order_idx" ON "odoo_services_impact_items" USING btree ("_order");
  CREATE INDEX "odoo_services_impact_items_parent_id_idx" ON "odoo_services_impact_items" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_impact_items_locale_idx" ON "odoo_services_impact_items" USING btree ("_locale");
  CREATE INDEX "odoo_services_impact_order_idx" ON "odoo_services_impact" USING btree ("_order");
  CREATE INDEX "odoo_services_impact_parent_id_idx" ON "odoo_services_impact" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_impact_path_idx" ON "odoo_services_impact" USING btree ("_path");
  CREATE INDEX "odoo_services_impact_locale_idx" ON "odoo_services_impact" USING btree ("_locale");
  CREATE INDEX "odoo_services_why_panels_labels_order_idx" ON "odoo_services_why_panels_labels" USING btree ("_order");
  CREATE INDEX "odoo_services_why_panels_labels_parent_id_idx" ON "odoo_services_why_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_why_panels_labels_locale_idx" ON "odoo_services_why_panels_labels" USING btree ("_locale");
  CREATE INDEX "odoo_services_why_panels_figures_order_idx" ON "odoo_services_why_panels_figures" USING btree ("_order");
  CREATE INDEX "odoo_services_why_panels_figures_parent_id_idx" ON "odoo_services_why_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_why_panels_figures_locale_idx" ON "odoo_services_why_panels_figures" USING btree ("_locale");
  CREATE INDEX "odoo_services_why_panels_order_idx" ON "odoo_services_why_panels" USING btree ("_order");
  CREATE INDEX "odoo_services_why_panels_parent_id_idx" ON "odoo_services_why_panels" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_why_panels_locale_idx" ON "odoo_services_why_panels" USING btree ("_locale");
  CREATE INDEX "odoo_services_why_order_idx" ON "odoo_services_why" USING btree ("_order");
  CREATE INDEX "odoo_services_why_parent_id_idx" ON "odoo_services_why" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_why_path_idx" ON "odoo_services_why" USING btree ("_path");
  CREATE INDEX "odoo_services_why_locale_idx" ON "odoo_services_why" USING btree ("_locale");
  CREATE INDEX "odoo_services_pkgs_packages_includes_order_idx" ON "odoo_services_pkgs_packages_includes" USING btree ("_order");
  CREATE INDEX "odoo_services_pkgs_packages_includes_parent_id_idx" ON "odoo_services_pkgs_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_pkgs_packages_includes_locale_idx" ON "odoo_services_pkgs_packages_includes" USING btree ("_locale");
  CREATE INDEX "odoo_services_pkgs_packages_order_idx" ON "odoo_services_pkgs_packages" USING btree ("_order");
  CREATE INDEX "odoo_services_pkgs_packages_parent_id_idx" ON "odoo_services_pkgs_packages" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_pkgs_packages_locale_idx" ON "odoo_services_pkgs_packages" USING btree ("_locale");
  CREATE INDEX "odoo_services_pkgs_order_idx" ON "odoo_services_pkgs" USING btree ("_order");
  CREATE INDEX "odoo_services_pkgs_parent_id_idx" ON "odoo_services_pkgs" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_pkgs_path_idx" ON "odoo_services_pkgs" USING btree ("_path");
  CREATE INDEX "odoo_services_pkgs_locale_idx" ON "odoo_services_pkgs" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_impact_v_items_order_idx" ON "__odoo_services_v_impact_v_items" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_impact_v_items_parent_id_idx" ON "__odoo_services_v_impact_v_items" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_impact_v_items_locale_idx" ON "__odoo_services_v_impact_v_items" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_impact_v_order_idx" ON "__odoo_services_v_impact_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_impact_v_parent_id_idx" ON "__odoo_services_v_impact_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_impact_v_path_idx" ON "__odoo_services_v_impact_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_impact_v_locale_idx" ON "__odoo_services_v_impact_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_why_v_panels_labels_order_idx" ON "__odoo_services_v_why_v_panels_labels" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_why_v_panels_labels_parent_id_idx" ON "__odoo_services_v_why_v_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_why_v_panels_labels_locale_idx" ON "__odoo_services_v_why_v_panels_labels" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_why_v_panels_figures_order_idx" ON "__odoo_services_v_why_v_panels_figures" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_why_v_panels_figures_parent_id_idx" ON "__odoo_services_v_why_v_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_why_v_panels_figures_locale_idx" ON "__odoo_services_v_why_v_panels_figures" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_why_v_panels_order_idx" ON "__odoo_services_v_why_v_panels" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_why_v_panels_parent_id_idx" ON "__odoo_services_v_why_v_panels" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_why_v_panels_locale_idx" ON "__odoo_services_v_why_v_panels" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_why_v_order_idx" ON "__odoo_services_v_why_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_why_v_parent_id_idx" ON "__odoo_services_v_why_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_why_v_path_idx" ON "__odoo_services_v_why_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_why_v_locale_idx" ON "__odoo_services_v_why_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_pkgs_v_packages_includes_order_idx" ON "__odoo_services_v_pkgs_v_packages_includes" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_pkgs_v_packages_includes_parent_id_idx" ON "__odoo_services_v_pkgs_v_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_pkgs_v_packages_includes_locale_idx" ON "__odoo_services_v_pkgs_v_packages_includes" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_pkgs_v_packages_order_idx" ON "__odoo_services_v_pkgs_v_packages" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_pkgs_v_packages_parent_id_idx" ON "__odoo_services_v_pkgs_v_packages" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_pkgs_v_packages_locale_idx" ON "__odoo_services_v_pkgs_v_packages" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_pkgs_v_order_idx" ON "__odoo_services_v_pkgs_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_pkgs_v_parent_id_idx" ON "__odoo_services_v_pkgs_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_pkgs_v_path_idx" ON "__odoo_services_v_pkgs_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_pkgs_v_locale_idx" ON "__odoo_services_v_pkgs_v" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_impact_items_order_idx" ON "real_estate_modules_impact_items" USING btree ("_order");
  CREATE INDEX "real_estate_modules_impact_items_parent_id_idx" ON "real_estate_modules_impact_items" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_impact_items_locale_idx" ON "real_estate_modules_impact_items" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_impact_order_idx" ON "real_estate_modules_impact" USING btree ("_order");
  CREATE INDEX "real_estate_modules_impact_parent_id_idx" ON "real_estate_modules_impact" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_impact_path_idx" ON "real_estate_modules_impact" USING btree ("_path");
  CREATE INDEX "real_estate_modules_impact_locale_idx" ON "real_estate_modules_impact" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_why_panels_labels_order_idx" ON "real_estate_modules_why_panels_labels" USING btree ("_order");
  CREATE INDEX "real_estate_modules_why_panels_labels_parent_id_idx" ON "real_estate_modules_why_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_why_panels_labels_locale_idx" ON "real_estate_modules_why_panels_labels" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_why_panels_figures_order_idx" ON "real_estate_modules_why_panels_figures" USING btree ("_order");
  CREATE INDEX "real_estate_modules_why_panels_figures_parent_id_idx" ON "real_estate_modules_why_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_why_panels_figures_locale_idx" ON "real_estate_modules_why_panels_figures" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_why_panels_order_idx" ON "real_estate_modules_why_panels" USING btree ("_order");
  CREATE INDEX "real_estate_modules_why_panels_parent_id_idx" ON "real_estate_modules_why_panels" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_why_panels_locale_idx" ON "real_estate_modules_why_panels" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_why_order_idx" ON "real_estate_modules_why" USING btree ("_order");
  CREATE INDEX "real_estate_modules_why_parent_id_idx" ON "real_estate_modules_why" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_why_path_idx" ON "real_estate_modules_why" USING btree ("_path");
  CREATE INDEX "real_estate_modules_why_locale_idx" ON "real_estate_modules_why" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_pkgs_packages_includes_order_idx" ON "real_estate_modules_pkgs_packages_includes" USING btree ("_order");
  CREATE INDEX "real_estate_modules_pkgs_packages_includes_parent_id_idx" ON "real_estate_modules_pkgs_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_pkgs_packages_includes_locale_idx" ON "real_estate_modules_pkgs_packages_includes" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_pkgs_packages_order_idx" ON "real_estate_modules_pkgs_packages" USING btree ("_order");
  CREATE INDEX "real_estate_modules_pkgs_packages_parent_id_idx" ON "real_estate_modules_pkgs_packages" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_pkgs_packages_locale_idx" ON "real_estate_modules_pkgs_packages" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_pkgs_order_idx" ON "real_estate_modules_pkgs" USING btree ("_order");
  CREATE INDEX "real_estate_modules_pkgs_parent_id_idx" ON "real_estate_modules_pkgs" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_pkgs_path_idx" ON "real_estate_modules_pkgs" USING btree ("_path");
  CREATE INDEX "real_estate_modules_pkgs_locale_idx" ON "real_estate_modules_pkgs" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_impact_v_items_order_idx" ON "__real_estate_modules_v_impact_v_items" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_impact_v_items_parent_id_idx" ON "__real_estate_modules_v_impact_v_items" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_impact_v_items_locale_idx" ON "__real_estate_modules_v_impact_v_items" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_impact_v_order_idx" ON "__real_estate_modules_v_impact_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_impact_v_parent_id_idx" ON "__real_estate_modules_v_impact_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_impact_v_path_idx" ON "__real_estate_modules_v_impact_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_impact_v_locale_idx" ON "__real_estate_modules_v_impact_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_why_v_panels_labels_order_idx" ON "__real_estate_modules_v_why_v_panels_labels" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_why_v_panels_labels_parent_id_idx" ON "__real_estate_modules_v_why_v_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_why_v_panels_labels_locale_idx" ON "__real_estate_modules_v_why_v_panels_labels" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_why_v_panels_figures_order_idx" ON "__real_estate_modules_v_why_v_panels_figures" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_why_v_panels_figures_parent_id_idx" ON "__real_estate_modules_v_why_v_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_why_v_panels_figures_locale_idx" ON "__real_estate_modules_v_why_v_panels_figures" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_why_v_panels_order_idx" ON "__real_estate_modules_v_why_v_panels" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_why_v_panels_parent_id_idx" ON "__real_estate_modules_v_why_v_panels" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_why_v_panels_locale_idx" ON "__real_estate_modules_v_why_v_panels" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_why_v_order_idx" ON "__real_estate_modules_v_why_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_why_v_parent_id_idx" ON "__real_estate_modules_v_why_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_why_v_path_idx" ON "__real_estate_modules_v_why_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_why_v_locale_idx" ON "__real_estate_modules_v_why_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_packages_includes_order_idx" ON "__real_estate_modules_v_pkgs_v_packages_includes" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_packages_includes_parent_id_idx" ON "__real_estate_modules_v_pkgs_v_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_packages_includes_locale_idx" ON "__real_estate_modules_v_pkgs_v_packages_includes" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_packages_order_idx" ON "__real_estate_modules_v_pkgs_v_packages" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_packages_parent_id_idx" ON "__real_estate_modules_v_pkgs_v_packages" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_packages_locale_idx" ON "__real_estate_modules_v_pkgs_v_packages" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_order_idx" ON "__real_estate_modules_v_pkgs_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_parent_id_idx" ON "__real_estate_modules_v_pkgs_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_path_idx" ON "__real_estate_modules_v_pkgs_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_pkgs_v_locale_idx" ON "__real_estate_modules_v_pkgs_v" USING btree ("_locale");
  CREATE INDEX "industries_impact_items_order_idx" ON "industries_impact_items" USING btree ("_order");
  CREATE INDEX "industries_impact_items_parent_id_idx" ON "industries_impact_items" USING btree ("_parent_id");
  CREATE INDEX "industries_impact_items_locale_idx" ON "industries_impact_items" USING btree ("_locale");
  CREATE INDEX "industries_impact_order_idx" ON "industries_impact" USING btree ("_order");
  CREATE INDEX "industries_impact_parent_id_idx" ON "industries_impact" USING btree ("_parent_id");
  CREATE INDEX "industries_impact_path_idx" ON "industries_impact" USING btree ("_path");
  CREATE INDEX "industries_impact_locale_idx" ON "industries_impact" USING btree ("_locale");
  CREATE INDEX "industries_why_panels_labels_order_idx" ON "industries_why_panels_labels" USING btree ("_order");
  CREATE INDEX "industries_why_panels_labels_parent_id_idx" ON "industries_why_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "industries_why_panels_labels_locale_idx" ON "industries_why_panels_labels" USING btree ("_locale");
  CREATE INDEX "industries_why_panels_figures_order_idx" ON "industries_why_panels_figures" USING btree ("_order");
  CREATE INDEX "industries_why_panels_figures_parent_id_idx" ON "industries_why_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "industries_why_panels_figures_locale_idx" ON "industries_why_panels_figures" USING btree ("_locale");
  CREATE INDEX "industries_why_panels_order_idx" ON "industries_why_panels" USING btree ("_order");
  CREATE INDEX "industries_why_panels_parent_id_idx" ON "industries_why_panels" USING btree ("_parent_id");
  CREATE INDEX "industries_why_panels_locale_idx" ON "industries_why_panels" USING btree ("_locale");
  CREATE INDEX "industries_why_order_idx" ON "industries_why" USING btree ("_order");
  CREATE INDEX "industries_why_parent_id_idx" ON "industries_why" USING btree ("_parent_id");
  CREATE INDEX "industries_why_path_idx" ON "industries_why" USING btree ("_path");
  CREATE INDEX "industries_why_locale_idx" ON "industries_why" USING btree ("_locale");
  CREATE INDEX "industries_pkgs_packages_includes_order_idx" ON "industries_pkgs_packages_includes" USING btree ("_order");
  CREATE INDEX "industries_pkgs_packages_includes_parent_id_idx" ON "industries_pkgs_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "industries_pkgs_packages_includes_locale_idx" ON "industries_pkgs_packages_includes" USING btree ("_locale");
  CREATE INDEX "industries_pkgs_packages_order_idx" ON "industries_pkgs_packages" USING btree ("_order");
  CREATE INDEX "industries_pkgs_packages_parent_id_idx" ON "industries_pkgs_packages" USING btree ("_parent_id");
  CREATE INDEX "industries_pkgs_packages_locale_idx" ON "industries_pkgs_packages" USING btree ("_locale");
  CREATE INDEX "industries_pkgs_order_idx" ON "industries_pkgs" USING btree ("_order");
  CREATE INDEX "industries_pkgs_parent_id_idx" ON "industries_pkgs" USING btree ("_parent_id");
  CREATE INDEX "industries_pkgs_path_idx" ON "industries_pkgs" USING btree ("_path");
  CREATE INDEX "industries_pkgs_locale_idx" ON "industries_pkgs" USING btree ("_locale");
  CREATE INDEX "__industries_v_impact_v_items_order_idx" ON "__industries_v_impact_v_items" USING btree ("_order");
  CREATE INDEX "__industries_v_impact_v_items_parent_id_idx" ON "__industries_v_impact_v_items" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_impact_v_items_locale_idx" ON "__industries_v_impact_v_items" USING btree ("_locale");
  CREATE INDEX "__industries_v_impact_v_order_idx" ON "__industries_v_impact_v" USING btree ("_order");
  CREATE INDEX "__industries_v_impact_v_parent_id_idx" ON "__industries_v_impact_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_impact_v_path_idx" ON "__industries_v_impact_v" USING btree ("_path");
  CREATE INDEX "__industries_v_impact_v_locale_idx" ON "__industries_v_impact_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_why_v_panels_labels_order_idx" ON "__industries_v_why_v_panels_labels" USING btree ("_order");
  CREATE INDEX "__industries_v_why_v_panels_labels_parent_id_idx" ON "__industries_v_why_v_panels_labels" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_why_v_panels_labels_locale_idx" ON "__industries_v_why_v_panels_labels" USING btree ("_locale");
  CREATE INDEX "__industries_v_why_v_panels_figures_order_idx" ON "__industries_v_why_v_panels_figures" USING btree ("_order");
  CREATE INDEX "__industries_v_why_v_panels_figures_parent_id_idx" ON "__industries_v_why_v_panels_figures" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_why_v_panels_figures_locale_idx" ON "__industries_v_why_v_panels_figures" USING btree ("_locale");
  CREATE INDEX "__industries_v_why_v_panels_order_idx" ON "__industries_v_why_v_panels" USING btree ("_order");
  CREATE INDEX "__industries_v_why_v_panels_parent_id_idx" ON "__industries_v_why_v_panels" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_why_v_panels_locale_idx" ON "__industries_v_why_v_panels" USING btree ("_locale");
  CREATE INDEX "__industries_v_why_v_order_idx" ON "__industries_v_why_v" USING btree ("_order");
  CREATE INDEX "__industries_v_why_v_parent_id_idx" ON "__industries_v_why_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_why_v_path_idx" ON "__industries_v_why_v" USING btree ("_path");
  CREATE INDEX "__industries_v_why_v_locale_idx" ON "__industries_v_why_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_pkgs_v_packages_includes_order_idx" ON "__industries_v_pkgs_v_packages_includes" USING btree ("_order");
  CREATE INDEX "__industries_v_pkgs_v_packages_includes_parent_id_idx" ON "__industries_v_pkgs_v_packages_includes" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_pkgs_v_packages_includes_locale_idx" ON "__industries_v_pkgs_v_packages_includes" USING btree ("_locale");
  CREATE INDEX "__industries_v_pkgs_v_packages_order_idx" ON "__industries_v_pkgs_v_packages" USING btree ("_order");
  CREATE INDEX "__industries_v_pkgs_v_packages_parent_id_idx" ON "__industries_v_pkgs_v_packages" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_pkgs_v_packages_locale_idx" ON "__industries_v_pkgs_v_packages" USING btree ("_locale");
  CREATE INDEX "__industries_v_pkgs_v_order_idx" ON "__industries_v_pkgs_v" USING btree ("_order");
  CREATE INDEX "__industries_v_pkgs_v_parent_id_idx" ON "__industries_v_pkgs_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_pkgs_v_path_idx" ON "__industries_v_pkgs_v" USING btree ("_path");
  CREATE INDEX "__industries_v_pkgs_v_locale_idx" ON "__industries_v_pkgs_v" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_impact_items" CASCADE;
  DROP TABLE "pages_impact" CASCADE;
  DROP TABLE "pages_why_panels_labels" CASCADE;
  DROP TABLE "pages_why_panels_figures" CASCADE;
  DROP TABLE "pages_why_panels" CASCADE;
  DROP TABLE "pages_why" CASCADE;
  DROP TABLE "pages_pkgs_packages_includes" CASCADE;
  DROP TABLE "pages_pkgs_packages" CASCADE;
  DROP TABLE "pages_pkgs" CASCADE;
  DROP TABLE "__pages_v_impact_v_items" CASCADE;
  DROP TABLE "__pages_v_impact_v" CASCADE;
  DROP TABLE "__pages_v_why_v_panels_labels" CASCADE;
  DROP TABLE "__pages_v_why_v_panels_figures" CASCADE;
  DROP TABLE "__pages_v_why_v_panels" CASCADE;
  DROP TABLE "__pages_v_why_v" CASCADE;
  DROP TABLE "__pages_v_pkgs_v_packages_includes" CASCADE;
  DROP TABLE "__pages_v_pkgs_v_packages" CASCADE;
  DROP TABLE "__pages_v_pkgs_v" CASCADE;
  DROP TABLE "services_impact_items" CASCADE;
  DROP TABLE "services_impact" CASCADE;
  DROP TABLE "services_why_panels_labels" CASCADE;
  DROP TABLE "services_why_panels_figures" CASCADE;
  DROP TABLE "services_why_panels" CASCADE;
  DROP TABLE "services_why" CASCADE;
  DROP TABLE "services_pkgs_packages_includes" CASCADE;
  DROP TABLE "services_pkgs_packages" CASCADE;
  DROP TABLE "services_pkgs" CASCADE;
  DROP TABLE "__services_v_impact_v_items" CASCADE;
  DROP TABLE "__services_v_impact_v" CASCADE;
  DROP TABLE "__services_v_why_v_panels_labels" CASCADE;
  DROP TABLE "__services_v_why_v_panels_figures" CASCADE;
  DROP TABLE "__services_v_why_v_panels" CASCADE;
  DROP TABLE "__services_v_why_v" CASCADE;
  DROP TABLE "__services_v_pkgs_v_packages_includes" CASCADE;
  DROP TABLE "__services_v_pkgs_v_packages" CASCADE;
  DROP TABLE "__services_v_pkgs_v" CASCADE;
  DROP TABLE "platforms_impact_items" CASCADE;
  DROP TABLE "platforms_impact" CASCADE;
  DROP TABLE "platforms_why_panels_labels" CASCADE;
  DROP TABLE "platforms_why_panels_figures" CASCADE;
  DROP TABLE "platforms_why_panels" CASCADE;
  DROP TABLE "platforms_why" CASCADE;
  DROP TABLE "platforms_pkgs_packages_includes" CASCADE;
  DROP TABLE "platforms_pkgs_packages" CASCADE;
  DROP TABLE "platforms_pkgs" CASCADE;
  DROP TABLE "__platforms_v_impact_v_items" CASCADE;
  DROP TABLE "__platforms_v_impact_v" CASCADE;
  DROP TABLE "__platforms_v_why_v_panels_labels" CASCADE;
  DROP TABLE "__platforms_v_why_v_panels_figures" CASCADE;
  DROP TABLE "__platforms_v_why_v_panels" CASCADE;
  DROP TABLE "__platforms_v_why_v" CASCADE;
  DROP TABLE "__platforms_v_pkgs_v_packages_includes" CASCADE;
  DROP TABLE "__platforms_v_pkgs_v_packages" CASCADE;
  DROP TABLE "__platforms_v_pkgs_v" CASCADE;
  DROP TABLE "odoo_services_impact_items" CASCADE;
  DROP TABLE "odoo_services_impact" CASCADE;
  DROP TABLE "odoo_services_why_panels_labels" CASCADE;
  DROP TABLE "odoo_services_why_panels_figures" CASCADE;
  DROP TABLE "odoo_services_why_panels" CASCADE;
  DROP TABLE "odoo_services_why" CASCADE;
  DROP TABLE "odoo_services_pkgs_packages_includes" CASCADE;
  DROP TABLE "odoo_services_pkgs_packages" CASCADE;
  DROP TABLE "odoo_services_pkgs" CASCADE;
  DROP TABLE "__odoo_services_v_impact_v_items" CASCADE;
  DROP TABLE "__odoo_services_v_impact_v" CASCADE;
  DROP TABLE "__odoo_services_v_why_v_panels_labels" CASCADE;
  DROP TABLE "__odoo_services_v_why_v_panels_figures" CASCADE;
  DROP TABLE "__odoo_services_v_why_v_panels" CASCADE;
  DROP TABLE "__odoo_services_v_why_v" CASCADE;
  DROP TABLE "__odoo_services_v_pkgs_v_packages_includes" CASCADE;
  DROP TABLE "__odoo_services_v_pkgs_v_packages" CASCADE;
  DROP TABLE "__odoo_services_v_pkgs_v" CASCADE;
  DROP TABLE "real_estate_modules_impact_items" CASCADE;
  DROP TABLE "real_estate_modules_impact" CASCADE;
  DROP TABLE "real_estate_modules_why_panels_labels" CASCADE;
  DROP TABLE "real_estate_modules_why_panels_figures" CASCADE;
  DROP TABLE "real_estate_modules_why_panels" CASCADE;
  DROP TABLE "real_estate_modules_why" CASCADE;
  DROP TABLE "real_estate_modules_pkgs_packages_includes" CASCADE;
  DROP TABLE "real_estate_modules_pkgs_packages" CASCADE;
  DROP TABLE "real_estate_modules_pkgs" CASCADE;
  DROP TABLE "__real_estate_modules_v_impact_v_items" CASCADE;
  DROP TABLE "__real_estate_modules_v_impact_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_why_v_panels_labels" CASCADE;
  DROP TABLE "__real_estate_modules_v_why_v_panels_figures" CASCADE;
  DROP TABLE "__real_estate_modules_v_why_v_panels" CASCADE;
  DROP TABLE "__real_estate_modules_v_why_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_pkgs_v_packages_includes" CASCADE;
  DROP TABLE "__real_estate_modules_v_pkgs_v_packages" CASCADE;
  DROP TABLE "__real_estate_modules_v_pkgs_v" CASCADE;
  DROP TABLE "industries_impact_items" CASCADE;
  DROP TABLE "industries_impact" CASCADE;
  DROP TABLE "industries_why_panels_labels" CASCADE;
  DROP TABLE "industries_why_panels_figures" CASCADE;
  DROP TABLE "industries_why_panels" CASCADE;
  DROP TABLE "industries_why" CASCADE;
  DROP TABLE "industries_pkgs_packages_includes" CASCADE;
  DROP TABLE "industries_pkgs_packages" CASCADE;
  DROP TABLE "industries_pkgs" CASCADE;
  DROP TABLE "__industries_v_impact_v_items" CASCADE;
  DROP TABLE "__industries_v_impact_v" CASCADE;
  DROP TABLE "__industries_v_why_v_panels_labels" CASCADE;
  DROP TABLE "__industries_v_why_v_panels_figures" CASCADE;
  DROP TABLE "__industries_v_why_v_panels" CASCADE;
  DROP TABLE "__industries_v_why_v" CASCADE;
  DROP TABLE "__industries_v_pkgs_v_packages_includes" CASCADE;
  DROP TABLE "__industries_v_pkgs_v_packages" CASCADE;
  DROP TABLE "__industries_v_pkgs_v" CASCADE;
  DROP TYPE "public"."enum_pages_impact_tone";
  DROP TYPE "public"."enum_pages_why_panels_picture";
  DROP TYPE "public"."enum_pages_why_tone";
  DROP TYPE "public"."enum_pages_pkgs_packages_link_type";
  DROP TYPE "public"."enum_pages_pkgs_tone";
  DROP TYPE "public"."enum___pages_v_impact_v_tone";
  DROP TYPE "public"."enum___pages_v_why_v_panels_picture";
  DROP TYPE "public"."enum___pages_v_why_v_tone";
  DROP TYPE "public"."enum___pages_v_pkgs_v_packages_link_type";
  DROP TYPE "public"."enum___pages_v_pkgs_v_tone";
  DROP TYPE "public"."enum_services_impact_tone";
  DROP TYPE "public"."enum_services_why_panels_picture";
  DROP TYPE "public"."enum_services_why_tone";
  DROP TYPE "public"."enum_services_pkgs_packages_link_type";
  DROP TYPE "public"."enum_services_pkgs_tone";
  DROP TYPE "public"."enum___services_v_impact_v_tone";
  DROP TYPE "public"."enum___services_v_why_v_panels_picture";
  DROP TYPE "public"."enum___services_v_why_v_tone";
  DROP TYPE "public"."enum___services_v_pkgs_v_packages_link_type";
  DROP TYPE "public"."enum___services_v_pkgs_v_tone";
  DROP TYPE "public"."enum_platforms_impact_tone";
  DROP TYPE "public"."enum_platforms_why_panels_picture";
  DROP TYPE "public"."enum_platforms_why_tone";
  DROP TYPE "public"."enum_platforms_pkgs_packages_link_type";
  DROP TYPE "public"."enum_platforms_pkgs_tone";
  DROP TYPE "public"."enum___platforms_v_impact_v_tone";
  DROP TYPE "public"."enum___platforms_v_why_v_panels_picture";
  DROP TYPE "public"."enum___platforms_v_why_v_tone";
  DROP TYPE "public"."enum___platforms_v_pkgs_v_packages_link_type";
  DROP TYPE "public"."enum___platforms_v_pkgs_v_tone";
  DROP TYPE "public"."enum_odoo_services_impact_tone";
  DROP TYPE "public"."enum_odoo_services_why_panels_picture";
  DROP TYPE "public"."enum_odoo_services_why_tone";
  DROP TYPE "public"."enum_odoo_services_pkgs_packages_link_type";
  DROP TYPE "public"."enum_odoo_services_pkgs_tone";
  DROP TYPE "public"."enum___odoo_services_v_impact_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_why_v_panels_picture";
  DROP TYPE "public"."enum___odoo_services_v_why_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_pkgs_v_packages_link_type";
  DROP TYPE "public"."enum___odoo_services_v_pkgs_v_tone";
  DROP TYPE "public"."enum_real_estate_modules_impact_tone";
  DROP TYPE "public"."enum_real_estate_modules_why_panels_picture";
  DROP TYPE "public"."enum_real_estate_modules_why_tone";
  DROP TYPE "public"."enum_real_estate_modules_pkgs_packages_link_type";
  DROP TYPE "public"."enum_real_estate_modules_pkgs_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_impact_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_why_v_panels_picture";
  DROP TYPE "public"."enum___real_estate_modules_v_why_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_pkgs_v_packages_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_pkgs_v_tone";
  DROP TYPE "public"."enum_industries_impact_tone";
  DROP TYPE "public"."enum_industries_why_panels_picture";
  DROP TYPE "public"."enum_industries_why_tone";
  DROP TYPE "public"."enum_industries_pkgs_packages_link_type";
  DROP TYPE "public"."enum_industries_pkgs_tone";
  DROP TYPE "public"."enum___industries_v_impact_v_tone";
  DROP TYPE "public"."enum___industries_v_why_v_panels_picture";
  DROP TYPE "public"."enum___industries_v_why_v_tone";
  DROP TYPE "public"."enum___industries_v_pkgs_v_packages_link_type";
  DROP TYPE "public"."enum___industries_v_pkgs_v_tone";`)
}
