import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_pages_coll_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum_pages_coll_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum_pages_coll_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_coll_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_hero_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_pages_hero_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_rtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_rtxt_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum_pages_rtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_imgtxt_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_imgtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_imgtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_fimg_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_video_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_scene_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_pages_scene_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_feat_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum_pages_feat_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_stats_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_proc_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_csshow_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_csshow_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum_pages_csshow_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_testi_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_faq_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_cta_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_cta_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_cta_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_rel_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_logos_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_modx_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_cmp_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_pages_template" AS ENUM('default', 'home', 'about', 'contact', 'directory', 'legal', 'confirmation');
  CREATE TYPE "public"."enum_pages_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum___pages_v_coll_v_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum___pages_v_coll_v_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum___pages_v_coll_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_coll_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_hero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_hero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_hero_v_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___pages_v_hero_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_rtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_rtxt_v_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum___pages_v_rtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_imgtxt_v_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum___pages_v_imgtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_imgtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_fimg_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_video_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_scene_v_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___pages_v_scene_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_feat_v_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum___pages_v_feat_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_stats_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_proc_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_csshow_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_csshow_v_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum___pages_v_csshow_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_testi_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_faq_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_cta_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_cta_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_cta_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_rel_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_logos_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_modx_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___pages_v_cmp_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum__pages_v_version_template" AS ENUM('default', 'home', 'about', 'contact', 'directory', 'legal', 'confirmation');
  CREATE TYPE "public"."enum__pages_v_version_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_services_coll_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum_services_coll_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum_services_coll_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_coll_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_hero_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_services_hero_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_rtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_rtxt_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum_services_rtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_imgtxt_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_services_imgtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_imgtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_fimg_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_video_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_scene_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_services_scene_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_feat_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum_services_feat_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_stats_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_proc_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_csshow_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_csshow_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum_services_csshow_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_testi_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_faq_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_cta_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_cta_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_services_cta_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_rel_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_logos_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_modx_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_cmp_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_services_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum___services_v_coll_v_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum___services_v_coll_v_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum___services_v_coll_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_coll_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_hero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_hero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_hero_v_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___services_v_hero_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_rtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_rtxt_v_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum___services_v_rtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_imgtxt_v_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum___services_v_imgtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_imgtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_fimg_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_video_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_scene_v_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___services_v_scene_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_feat_v_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum___services_v_feat_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_stats_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_proc_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_csshow_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_csshow_v_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum___services_v_csshow_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_testi_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_faq_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_cta_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_cta_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___services_v_cta_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_rel_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_logos_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_modx_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___services_v_cmp_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum__services_v_version_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_platforms_company_size" AS ENUM('small', 'mid-market', 'enterprise');
  CREATE TYPE "public"."enum_platforms_coll_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum_platforms_coll_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum_platforms_coll_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_coll_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_hero_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_platforms_hero_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_rtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_rtxt_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum_platforms_rtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_imgtxt_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_platforms_imgtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_imgtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_fimg_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_video_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_scene_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_platforms_scene_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_feat_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum_platforms_feat_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_stats_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_proc_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_csshow_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_csshow_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum_platforms_csshow_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_testi_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_faq_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_cta_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_cta_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_platforms_cta_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_rel_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_logos_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_modx_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_cmp_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_platforms_partnership_status" AS ENUM('none', 'verified');
  CREATE TYPE "public"."enum_platforms_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum_platforms_verification_status" AS ENUM('unverified', 'verified');
  CREATE TYPE "public"."enum_platforms_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__platforms_v_version_company_size" AS ENUM('small', 'mid-market', 'enterprise');
  CREATE TYPE "public"."enum___platforms_v_coll_v_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum___platforms_v_coll_v_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum___platforms_v_coll_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_coll_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_hero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_hero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_hero_v_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___platforms_v_hero_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_rtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_rtxt_v_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum___platforms_v_rtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_imgtxt_v_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum___platforms_v_imgtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_imgtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_fimg_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_video_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_scene_v_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___platforms_v_scene_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_feat_v_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum___platforms_v_feat_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_stats_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_proc_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_csshow_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_csshow_v_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum___platforms_v_csshow_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_testi_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_faq_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_cta_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_cta_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___platforms_v_cta_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_rel_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_logos_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_modx_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___platforms_v_cmp_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum__platforms_v_version_partnership_status" AS ENUM('none', 'verified');
  CREATE TYPE "public"."enum__platforms_v_version_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum__platforms_v_version_verification_status" AS ENUM('unverified', 'verified');
  CREATE TYPE "public"."enum__platforms_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__platforms_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_odoo_services_coll_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum_odoo_services_coll_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum_odoo_services_coll_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_coll_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_hero_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_odoo_services_hero_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_rtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_rtxt_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum_odoo_services_rtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_imgtxt_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_odoo_services_imgtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_imgtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_fimg_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_video_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_scene_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_odoo_services_scene_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_feat_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum_odoo_services_feat_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_stats_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_proc_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_csshow_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_csshow_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum_odoo_services_csshow_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_testi_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_faq_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_cta_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_cta_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_odoo_services_cta_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_rel_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_logos_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_modx_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_cmp_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_odoo_services_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum_odoo_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum___odoo_services_v_coll_v_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum___odoo_services_v_coll_v_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum___odoo_services_v_coll_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_coll_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_hero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_hero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_hero_v_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___odoo_services_v_hero_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_rtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_rtxt_v_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum___odoo_services_v_rtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_imgtxt_v_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum___odoo_services_v_imgtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_imgtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_fimg_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_video_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_scene_v_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___odoo_services_v_scene_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_feat_v_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum___odoo_services_v_feat_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_stats_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_proc_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_csshow_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_csshow_v_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum___odoo_services_v_csshow_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_testi_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_faq_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_cta_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_cta_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___odoo_services_v_cta_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_rel_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_logos_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_modx_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___odoo_services_v_cmp_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum__odoo_services_v_version_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum__odoo_services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__odoo_services_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_real_estate_modules_coll_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum_real_estate_modules_coll_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum_real_estate_modules_coll_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_coll_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_hero_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_real_estate_modules_hero_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_rtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_rtxt_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum_real_estate_modules_rtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_imgtxt_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_real_estate_modules_imgtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_imgtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_fimg_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_video_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_scene_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_real_estate_modules_scene_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_feat_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum_real_estate_modules_feat_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_stats_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_proc_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_csshow_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_csshow_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum_real_estate_modules_csshow_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_testi_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_faq_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_cta_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_cta_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_real_estate_modules_cta_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_rel_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_logos_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_modx_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_cmp_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_real_estate_modules_lifecycle_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum_real_estate_modules_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum_real_estate_modules_verification_status" AS ENUM('unverified', 'verified');
  CREATE TYPE "public"."enum_real_estate_modules_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum___real_estate_modules_v_coll_v_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum___real_estate_modules_v_coll_v_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum___real_estate_modules_v_coll_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_coll_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_hero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_hero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_hero_v_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___real_estate_modules_v_hero_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_rtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_rtxt_v_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum___real_estate_modules_v_rtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_imgtxt_v_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum___real_estate_modules_v_imgtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_imgtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_fimg_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_video_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_scene_v_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___real_estate_modules_v_scene_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_feat_v_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum___real_estate_modules_v_feat_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_stats_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_proc_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_csshow_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_csshow_v_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum___real_estate_modules_v_csshow_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_testi_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_faq_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_cta_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_cta_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___real_estate_modules_v_cta_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_rel_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_logos_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_modx_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___real_estate_modules_v_cmp_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum__real_estate_modules_v_version_lifecycle_stage" AS ENUM('land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting');
  CREATE TYPE "public"."enum__real_estate_modules_v_version_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum__real_estate_modules_v_version_verification_status" AS ENUM('unverified', 'verified');
  CREATE TYPE "public"."enum__real_estate_modules_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__real_estate_modules_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_industries_coll_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum_industries_coll_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum_industries_coll_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_coll_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_hero_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_industries_hero_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_rtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_rtxt_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum_industries_rtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_imgtxt_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_industries_imgtxt_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_imgtxt_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_fimg_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_video_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_scene_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum_industries_scene_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_feat_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum_industries_feat_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_stats_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_proc_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_csshow_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_csshow_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum_industries_csshow_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_testi_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_faq_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_cta_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_cta_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_industries_cta_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_rel_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_logos_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_modx_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_cmp_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum_industries_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum_industries_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum___industries_v_coll_v_source" AS ENUM('services', 'platforms', 'odoo-services', 'real-estate-modules', 'industries', 'case-studies', 'articles');
  CREATE TYPE "public"."enum___industries_v_coll_v_layout" AS ENUM('index', 'rail', 'split', 'articles');
  CREATE TYPE "public"."enum___industries_v_coll_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_coll_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_hero_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_hero_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_hero_v_scene" AS ENUM('none', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___industries_v_hero_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_rtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_rtxt_v_width" AS ENUM('narrow', 'regular', 'wide');
  CREATE TYPE "public"."enum___industries_v_rtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_imgtxt_v_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum___industries_v_imgtxt_v_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_imgtxt_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_fimg_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_video_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_scene_v_scene" AS ENUM('opening', 'hero-sculpture', 'fragmented-connected', 'ecosystem', 'real-estate-lifecycle');
  CREATE TYPE "public"."enum___industries_v_scene_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_feat_v_layout" AS ENUM('index', 'columns', 'annotated');
  CREATE TYPE "public"."enum___industries_v_feat_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_stats_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_proc_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_csshow_v_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_csshow_v_mode" AS ENUM('latest', 'selected');
  CREATE TYPE "public"."enum___industries_v_csshow_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_testi_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_faq_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_cta_v_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_cta_v_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___industries_v_cta_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_rel_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_logos_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_modx_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum___industries_v_cmp_v_tone" AS ENUM('auto', 'light', 'alt', 'dark');
  CREATE TYPE "public"."enum__industries_v_version_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum__industries_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__industries_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_case_studies_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum_case_studies_verification_status" AS ENUM('unverified', 'verified');
  CREATE TYPE "public"."enum_case_studies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__case_studies_v_version_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum__case_studies_v_version_verification_status" AS ENUM('unverified', 'verified');
  CREATE TYPE "public"."enum__case_studies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__case_studies_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_articles_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_version_review_status" AS ENUM('draft', 'in-review', 'changes-requested', 'approved');
  CREATE TYPE "public"."enum__articles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_users_role" AS ENUM('super-admin', 'admin', 'publisher', 'editor', 'seo-manager', 'sales-manager', 'author');
  CREATE TYPE "public"."enum_media_kind" AS ENUM('image', 'video', '3d-model', '3d-poster');
  CREATE TYPE "public"."enum_team_members_verification_status" AS ENUM('unverified', 'verified');
  CREATE TYPE "public"."enum_team_members_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__team_members_v_version_verification_status" AS ENUM('unverified', 'verified');
  CREATE TYPE "public"."enum__team_members_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__team_members_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_enquiries_status" AS ENUM('new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'spam');
  CREATE TYPE "public"."enum_enquiries_kind" AS ENUM('consultation', 'demo', 'general');
  CREATE TYPE "public"."enum_redirects_status_code" AS ENUM('301', '302', '410');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_navigation_items_children_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_navigation_items_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_navigation_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_navigation_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__navigation_v_version_items_children_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__navigation_v_version_items_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__navigation_v_version_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__navigation_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__navigation_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_footer_columns_links_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_footer_legal_links_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_footer_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__footer_v_version_columns_links_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__footer_v_version_legal_links_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__footer_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__footer_v_published_locale" AS ENUM('en', 'ar');
  CREATE TYPE "public"."enum_site_settings_socials_platform" AS ENUM('linkedin', 'x', 'facebook', 'instagram', 'youtube');
  CREATE TABLE "pages_coll" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum_pages_coll_source",
  	"layout" "enum_pages_coll_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum_pages_coll_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_coll_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum_pages_hero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_pages_hero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum_pages_hero_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum_pages_hero_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_rtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum_pages_rtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum_pages_rtxt_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum_pages_rtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_imgtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_pages_imgtxt_image_position" DEFAULT 'right',
  	"cta_type" "enum_pages_imgtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_imgtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_fimg" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_fimg_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_video_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_scene_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_scene" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scene" "enum_pages_scene_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_scene_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_feat_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_feat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum_pages_feat_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_feat_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_stats_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_proc_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_proc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_proc_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_csshow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum_pages_csshow_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum_pages_csshow_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum_pages_csshow_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_testi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_testi_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "pages_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_faq_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum_pages_cta_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_pages_cta_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_cta_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_rel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_rel_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_logos_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_modx" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_modx_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_cmp_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_cmp_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "pages_cmp_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_cmp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_pages_cmp_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"template" "enum_pages_template" DEFAULT 'default',
  	"seo_image_id" integer,
  	"seo_canonical" varchar,
  	"seo_no_index" boolean DEFAULT false,
  	"review_status" "enum_pages_review_status" DEFAULT 'draft',
  	"review_notes" varchar,
  	"created_by_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"summary" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "__pages_v_coll_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum___pages_v_coll_v_source",
  	"layout" "enum___pages_v_coll_v_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum___pages_v_coll_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_coll_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_hero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum___pages_v_hero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___pages_v_hero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum___pages_v_hero_v_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_hero_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_rtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum___pages_v_rtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum___pages_v_rtxt_v_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_rtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_imgtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum___pages_v_imgtxt_v_image_position" DEFAULT 'right',
  	"cta_type" "enum___pages_v_imgtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_imgtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_fimg_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_fimg_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_video_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_video_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_scene_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_scene_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scene" "enum___pages_v_scene_v_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_scene_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_feat_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_feat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum___pages_v_feat_v_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_feat_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_stats_v_items" (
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
  
  CREATE TABLE "__pages_v_stats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_stats_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_proc_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_proc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_proc_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_csshow_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum___pages_v_csshow_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum___pages_v_csshow_v_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_csshow_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_testi_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_testi_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_faq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_faq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_faq_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_cta_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum___pages_v_cta_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___pages_v_cta_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_cta_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_rel_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_rel_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_logos_v_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_logos_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_logos_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_modx_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_modx_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_cmp_v_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_cmp_v_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_cmp_v_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_cmp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___pages_v_cmp_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_version_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_template" "enum__pages_v_version_template" DEFAULT 'default',
  	"version_seo_image_id" integer,
  	"version_seo_canonical" varchar,
  	"version_seo_no_index" boolean DEFAULT false,
  	"version_review_status" "enum__pages_v_version_review_status" DEFAULT 'draft',
  	"version_review_notes" varchar,
  	"version_created_by_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "services_audience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar
  );
  
  CREATE TABLE "services_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "services_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"deliverable" varchar
  );
  
  CREATE TABLE "services_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "services_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "services_coll" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum_services_coll_source",
  	"layout" "enum_services_coll_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum_services_coll_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_coll_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum_services_hero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_services_hero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum_services_hero_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum_services_hero_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_rtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum_services_rtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum_services_rtxt_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum_services_rtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_imgtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_services_imgtxt_image_position" DEFAULT 'right',
  	"cta_type" "enum_services_imgtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_imgtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_fimg" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_fimg_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_video_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_scene_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "services_scene" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scene" "enum_services_scene_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_scene_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_feat_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "services_feat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum_services_feat_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_feat_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "services_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_stats_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_proc_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "services_proc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_proc_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_csshow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum_services_csshow_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum_services_csshow_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum_services_csshow_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_testi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_testi_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "services_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_faq_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum_services_cta_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_services_cta_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_cta_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_rel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_rel_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false
  );
  
  CREATE TABLE "services_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_logos_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_modx" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_modx_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_cmp_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_cmp_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "services_cmp_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_cmp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_services_cmp_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" numeric DEFAULT 100,
  	"seo_image_id" integer,
  	"seo_canonical" varchar,
  	"seo_no_index" boolean DEFAULT false,
  	"review_status" "enum_services_review_status" DEFAULT 'draft',
  	"review_notes" varchar,
  	"created_by_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_services_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "services_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"summary" varchar,
  	"solution" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "_services_v_version_audience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"deliverable" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_coll_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum___services_v_coll_v_source",
  	"layout" "enum___services_v_coll_v_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum___services_v_coll_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_coll_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_hero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum___services_v_hero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___services_v_hero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum___services_v_hero_v_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_hero_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_rtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum___services_v_rtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum___services_v_rtxt_v_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum___services_v_rtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_imgtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum___services_v_imgtxt_v_image_position" DEFAULT 'right',
  	"cta_type" "enum___services_v_imgtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_imgtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_fimg_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_fimg_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_video_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_video_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_scene_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_scene_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scene" "enum___services_v_scene_v_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_scene_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_feat_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_feat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum___services_v_feat_v_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_feat_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_stats_v_items" (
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
  
  CREATE TABLE "__services_v_stats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_stats_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_proc_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_proc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_proc_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_csshow_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum___services_v_csshow_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum___services_v_csshow_v_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_csshow_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_testi_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_testi_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_faq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_faq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_faq_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_cta_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum___services_v_cta_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___services_v_cta_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_cta_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_rel_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_rel_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_logos_v_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_logos_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_logos_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_modx_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_modx_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__services_v_cmp_v_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_cmp_v_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_cmp_v_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__services_v_cmp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___services_v_cmp_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_version_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_order" numeric DEFAULT 100,
  	"version_seo_image_id" integer,
  	"version_seo_canonical" varchar,
  	"version_seo_no_index" boolean DEFAULT false,
  	"version_review_status" "enum__services_v_version_review_status" DEFAULT 'draft',
  	"version_review_notes" varchar,
  	"version_created_by_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__services_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_services_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_solution" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "platforms_company_size" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_platforms_company_size",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "platforms_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "platforms_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"module" varchar
  );
  
  CREATE TABLE "platforms_integrations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"integration" varchar
  );
  
  CREATE TABLE "platforms_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "platforms_coll" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum_platforms_coll_source",
  	"layout" "enum_platforms_coll_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum_platforms_coll_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_coll_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum_platforms_hero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_platforms_hero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum_platforms_hero_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_hero_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_rtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum_platforms_rtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum_platforms_rtxt_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum_platforms_rtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_imgtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_platforms_imgtxt_image_position" DEFAULT 'right',
  	"cta_type" "enum_platforms_imgtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_imgtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_fimg" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_fimg_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_video_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_scene_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "platforms_scene" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scene" "enum_platforms_scene_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_scene_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_feat_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "platforms_feat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum_platforms_feat_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_feat_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "platforms_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_stats_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_proc_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "platforms_proc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_proc_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_csshow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum_platforms_csshow_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum_platforms_csshow_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_csshow_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_testi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_testi_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "platforms_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_faq_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum_platforms_cta_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_platforms_cta_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_cta_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_rel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_rel_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false
  );
  
  CREATE TABLE "platforms_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_logos_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_modx" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_modx_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_cmp_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "platforms_cmp_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "platforms_cmp_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "platforms_cmp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_platforms_cmp_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "platforms_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "platforms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"vendor" varchar,
  	"partnership_status" "enum_platforms_partnership_status" DEFAULT 'none',
  	"partnership_tier" varchar,
  	"partnership_evidence_url" varchar,
  	"order" numeric DEFAULT 100,
  	"seo_image_id" integer,
  	"seo_canonical" varchar,
  	"seo_no_index" boolean DEFAULT false,
  	"review_status" "enum_platforms_review_status" DEFAULT 'draft',
  	"review_notes" varchar,
  	"created_by_id" integer,
  	"verification_status" "enum_platforms_verification_status" DEFAULT 'unverified',
  	"verification_evidence" varchar,
  	"verification_verified_by_id" integer,
  	"verification_verified_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_platforms_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "platforms_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"summary" varchar,
  	"suitability" jsonb,
  	"offering" jsonb,
  	"implementation_approach" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "platforms_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "_platforms_v_version_company_size" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__platforms_v_version_company_size",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_platforms_v_version_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_platforms_v_version_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"module" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_platforms_v_version_integrations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"integration" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_platforms_v_version_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_coll_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum___platforms_v_coll_v_source",
  	"layout" "enum___platforms_v_coll_v_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum___platforms_v_coll_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_coll_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_hero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum___platforms_v_hero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___platforms_v_hero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum___platforms_v_hero_v_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_hero_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_rtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum___platforms_v_rtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum___platforms_v_rtxt_v_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_rtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_imgtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum___platforms_v_imgtxt_v_image_position" DEFAULT 'right',
  	"cta_type" "enum___platforms_v_imgtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_imgtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_fimg_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_fimg_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_video_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_video_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_scene_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_scene_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scene" "enum___platforms_v_scene_v_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_scene_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_feat_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_feat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum___platforms_v_feat_v_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_feat_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_stats_v_items" (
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
  
  CREATE TABLE "__platforms_v_stats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_stats_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_proc_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_proc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_proc_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_csshow_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum___platforms_v_csshow_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum___platforms_v_csshow_v_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_csshow_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_testi_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_testi_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_faq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_faq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_faq_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_cta_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum___platforms_v_cta_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___platforms_v_cta_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_cta_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_rel_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_rel_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_logos_v_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_logos_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_logos_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_modx_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_modx_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__platforms_v_cmp_v_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_cmp_v_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_cmp_v_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__platforms_v_cmp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___platforms_v_cmp_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_platforms_v_version_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_platforms_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_vendor" varchar,
  	"version_partnership_status" "enum__platforms_v_version_partnership_status" DEFAULT 'none',
  	"version_partnership_tier" varchar,
  	"version_partnership_evidence_url" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_seo_image_id" integer,
  	"version_seo_canonical" varchar,
  	"version_seo_no_index" boolean DEFAULT false,
  	"version_review_status" "enum__platforms_v_version_review_status" DEFAULT 'draft',
  	"version_review_notes" varchar,
  	"version_created_by_id" integer,
  	"version_verification_status" "enum__platforms_v_version_verification_status" DEFAULT 'unverified',
  	"version_verification_evidence" varchar,
  	"version_verification_verified_by_id" integer,
  	"version_verification_verified_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__platforms_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__platforms_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_platforms_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_suitability" jsonb,
  	"version_offering" jsonb,
  	"version_implementation_approach" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_platforms_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "odoo_services_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"deliverable" varchar
  );
  
  CREATE TABLE "odoo_services_engagement_models" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "odoo_services_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "odoo_services_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "odoo_services_coll" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum_odoo_services_coll_source",
  	"layout" "enum_odoo_services_coll_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum_odoo_services_coll_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_coll_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum_odoo_services_hero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_odoo_services_hero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum_odoo_services_hero_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_hero_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_rtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum_odoo_services_rtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum_odoo_services_rtxt_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_rtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_imgtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_odoo_services_imgtxt_image_position" DEFAULT 'right',
  	"cta_type" "enum_odoo_services_imgtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_imgtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_fimg" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_fimg_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_video_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_scene_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "odoo_services_scene" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scene" "enum_odoo_services_scene_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_scene_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_feat_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "odoo_services_feat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum_odoo_services_feat_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_feat_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "odoo_services_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_stats_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_proc_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "odoo_services_proc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_proc_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_csshow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum_odoo_services_csshow_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum_odoo_services_csshow_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_csshow_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_testi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_testi_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "odoo_services_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_faq_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum_odoo_services_cta_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_odoo_services_cta_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_cta_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_rel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_rel_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false
  );
  
  CREATE TABLE "odoo_services_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_logos_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_modx" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_modx_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_cmp_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "odoo_services_cmp_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "odoo_services_cmp_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "odoo_services_cmp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_odoo_services_cmp_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "odoo_services_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "odoo_services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" numeric DEFAULT 100,
  	"seo_image_id" integer,
  	"seo_canonical" varchar,
  	"seo_no_index" boolean DEFAULT false,
  	"review_status" "enum_odoo_services_review_status" DEFAULT 'draft',
  	"review_notes" varchar,
  	"created_by_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_odoo_services_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "odoo_services_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"summary" varchar,
  	"scope" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "odoo_services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "_odoo_services_v_version_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"deliverable" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_odoo_services_v_version_engagement_models" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_odoo_services_v_version_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_odoo_services_v_version_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_coll_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum___odoo_services_v_coll_v_source",
  	"layout" "enum___odoo_services_v_coll_v_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum___odoo_services_v_coll_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_coll_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_hero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum___odoo_services_v_hero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___odoo_services_v_hero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum___odoo_services_v_hero_v_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_hero_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_rtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum___odoo_services_v_rtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum___odoo_services_v_rtxt_v_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_rtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_imgtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum___odoo_services_v_imgtxt_v_image_position" DEFAULT 'right',
  	"cta_type" "enum___odoo_services_v_imgtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_imgtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_fimg_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_fimg_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_video_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_video_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_scene_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_scene_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scene" "enum___odoo_services_v_scene_v_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_scene_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_feat_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_feat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum___odoo_services_v_feat_v_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_feat_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_stats_v_items" (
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
  
  CREATE TABLE "__odoo_services_v_stats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_stats_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_proc_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_proc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_proc_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_csshow_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum___odoo_services_v_csshow_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum___odoo_services_v_csshow_v_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_csshow_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_testi_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_testi_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_faq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_faq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_faq_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_cta_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum___odoo_services_v_cta_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___odoo_services_v_cta_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_cta_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_rel_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_rel_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_logos_v_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_logos_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_logos_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_modx_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_modx_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__odoo_services_v_cmp_v_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_cmp_v_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_cmp_v_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__odoo_services_v_cmp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___odoo_services_v_cmp_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_odoo_services_v_version_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_odoo_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_order" numeric DEFAULT 100,
  	"version_seo_image_id" integer,
  	"version_seo_canonical" varchar,
  	"version_seo_no_index" boolean DEFAULT false,
  	"version_review_status" "enum__odoo_services_v_version_review_status" DEFAULT 'draft',
  	"version_review_notes" varchar,
  	"version_created_by_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__odoo_services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__odoo_services_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_odoo_services_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_scope" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_odoo_services_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "real_estate_modules_user_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar
  );
  
  CREATE TABLE "real_estate_modules_workflows_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step" varchar
  );
  
  CREATE TABLE "real_estate_modules_workflows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "real_estate_modules_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "real_estate_modules_inputs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"input" varchar
  );
  
  CREATE TABLE "real_estate_modules_outputs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"output" varchar
  );
  
  CREATE TABLE "real_estate_modules_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "real_estate_modules_coll" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum_real_estate_modules_coll_source",
  	"layout" "enum_real_estate_modules_coll_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum_real_estate_modules_coll_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_coll_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum_real_estate_modules_hero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_real_estate_modules_hero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum_real_estate_modules_hero_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_hero_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_rtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum_real_estate_modules_rtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum_real_estate_modules_rtxt_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_rtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_imgtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_real_estate_modules_imgtxt_image_position" DEFAULT 'right',
  	"cta_type" "enum_real_estate_modules_imgtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_imgtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_fimg" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_fimg_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_video_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_scene_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "real_estate_modules_scene" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scene" "enum_real_estate_modules_scene_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_scene_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_feat_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "real_estate_modules_feat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum_real_estate_modules_feat_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_feat_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "real_estate_modules_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_stats_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_proc_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "real_estate_modules_proc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_proc_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_csshow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum_real_estate_modules_csshow_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum_real_estate_modules_csshow_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_csshow_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_testi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_testi_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "real_estate_modules_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_faq_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum_real_estate_modules_cta_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_real_estate_modules_cta_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_cta_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_rel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_rel_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false
  );
  
  CREATE TABLE "real_estate_modules_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_logos_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_modx" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_modx_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_cmp_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "real_estate_modules_cmp_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "real_estate_modules_cmp_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "real_estate_modules_cmp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_real_estate_modules_cmp_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "real_estate_modules_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "real_estate_modules" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"lifecycle_stage" "enum_real_estate_modules_lifecycle_stage",
  	"scene_anchor" varchar,
  	"order" numeric DEFAULT 100,
  	"seo_image_id" integer,
  	"seo_canonical" varchar,
  	"seo_no_index" boolean DEFAULT false,
  	"review_status" "enum_real_estate_modules_review_status" DEFAULT 'draft',
  	"review_notes" varchar,
  	"created_by_id" integer,
  	"verification_status" "enum_real_estate_modules_verification_status" DEFAULT 'unverified',
  	"verification_evidence" varchar,
  	"verification_verified_by_id" integer,
  	"verification_verified_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_real_estate_modules_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "real_estate_modules_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"summary" varchar,
  	"purpose" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "real_estate_modules_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "_real_estate_modules_v_version_user_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_real_estate_modules_v_version_workflows_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"step" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_real_estate_modules_v_version_workflows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_real_estate_modules_v_version_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_real_estate_modules_v_version_inputs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_real_estate_modules_v_version_outputs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"output" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_real_estate_modules_v_version_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_coll_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum___real_estate_modules_v_coll_v_source",
  	"layout" "enum___real_estate_modules_v_coll_v_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum___real_estate_modules_v_coll_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_coll_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_hero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum___real_estate_modules_v_hero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___real_estate_modules_v_hero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum___real_estate_modules_v_hero_v_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_hero_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_rtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum___real_estate_modules_v_rtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum___real_estate_modules_v_rtxt_v_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_rtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_imgtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum___real_estate_modules_v_imgtxt_v_image_position" DEFAULT 'right',
  	"cta_type" "enum___real_estate_modules_v_imgtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_imgtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_fimg_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_fimg_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_video_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_video_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_scene_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_scene_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scene" "enum___real_estate_modules_v_scene_v_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_scene_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_feat_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_feat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum___real_estate_modules_v_feat_v_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_feat_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_stats_v_items" (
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
  
  CREATE TABLE "__real_estate_modules_v_stats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_stats_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_proc_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_proc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_proc_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_csshow_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum___real_estate_modules_v_csshow_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum___real_estate_modules_v_csshow_v_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_csshow_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_testi_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_testi_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_faq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_faq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_faq_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_cta_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum___real_estate_modules_v_cta_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___real_estate_modules_v_cta_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_cta_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_rel_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_rel_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_logos_v_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_logos_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_logos_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_modx_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_modx_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_cmp_v_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_cmp_v_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_cmp_v_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__real_estate_modules_v_cmp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___real_estate_modules_v_cmp_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_real_estate_modules_v_version_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_real_estate_modules_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_lifecycle_stage" "enum__real_estate_modules_v_version_lifecycle_stage",
  	"version_scene_anchor" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_seo_image_id" integer,
  	"version_seo_canonical" varchar,
  	"version_seo_no_index" boolean DEFAULT false,
  	"version_review_status" "enum__real_estate_modules_v_version_review_status" DEFAULT 'draft',
  	"version_review_notes" varchar,
  	"version_created_by_id" integer,
  	"version_verification_status" "enum__real_estate_modules_v_version_verification_status" DEFAULT 'unverified',
  	"version_verification_evidence" varchar,
  	"version_verification_verified_by_id" integer,
  	"version_verification_verified_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__real_estate_modules_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__real_estate_modules_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_real_estate_modules_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_purpose" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_real_estate_modules_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "industries_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "industries_workflows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "industries_erp_requirements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"requirement" varchar
  );
  
  CREATE TABLE "industries_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"benefit" varchar
  );
  
  CREATE TABLE "industries_coll" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum_industries_coll_source",
  	"layout" "enum_industries_coll_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum_industries_coll_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_coll_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum_industries_hero_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_industries_hero_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum_industries_hero_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum_industries_hero_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_rtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum_industries_rtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum_industries_rtxt_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum_industries_rtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_imgtxt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_industries_imgtxt_image_position" DEFAULT 'right',
  	"cta_type" "enum_industries_imgtxt_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_imgtxt_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_fimg" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_fimg_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_video_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_scene_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "industries_scene" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scene" "enum_industries_scene_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_scene_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_feat_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "industries_feat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum_industries_feat_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_feat_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "industries_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_stats_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_proc_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "industries_proc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_proc_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_csshow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum_industries_csshow_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum_industries_csshow_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum_industries_csshow_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_testi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_testi_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "industries_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_faq_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum_industries_cta_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_industries_cta_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_cta_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_rel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_rel_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false
  );
  
  CREATE TABLE "industries_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_logos_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_modx" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_modx_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_cmp_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "industries_cmp_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "industries_cmp_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "industries_cmp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum_industries_cmp_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "industries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"order" numeric DEFAULT 100,
  	"seo_image_id" integer,
  	"seo_canonical" varchar,
  	"seo_no_index" boolean DEFAULT false,
  	"review_status" "enum_industries_review_status" DEFAULT 'draft',
  	"review_notes" varchar,
  	"created_by_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_industries_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "industries_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"summary" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "industries_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "_industries_v_version_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_industries_v_version_workflows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_industries_v_version_erp_requirements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"requirement" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_industries_v_version_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"benefit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_coll_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum___industries_v_coll_v_source",
  	"layout" "enum___industries_v_coll_v_layout" DEFAULT 'index',
  	"limit" numeric DEFAULT 12,
  	"link_type" "enum___industries_v_coll_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_coll_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_hero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"summary" varchar,
  	"primary_cta_type" "enum___industries_v_hero_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___industries_v_hero_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"scene" "enum___industries_v_hero_v_scene" DEFAULT 'none',
  	"image_id" integer,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_hero_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_rtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"cta_type" "enum___industries_v_rtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"width" "enum___industries_v_rtxt_v_width" DEFAULT 'regular',
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_rtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_imgtxt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum___industries_v_imgtxt_v_image_position" DEFAULT 'right',
  	"cta_type" "enum___industries_v_imgtxt_v_cta_type" DEFAULT 'internal',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_imgtxt_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_fimg_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_fimg_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_video_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"transcript" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_video_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_scene_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_scene_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scene" "enum___industries_v_scene_v_scene",
  	"poster_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"text_alternative" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_scene_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_feat_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_feat_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum___industries_v_feat_v_layout" DEFAULT 'index',
  	"aside" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_feat_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_stats_v_items" (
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
  
  CREATE TABLE "__industries_v_stats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_stats_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_proc_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_proc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_proc_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_csshow_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"link_type" "enum___industries_v_csshow_v_link_type" DEFAULT 'internal',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"mode" "enum___industries_v_csshow_v_mode" DEFAULT 'latest',
  	"limit" numeric DEFAULT 3,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_csshow_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_testi_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_testi_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_faq_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_faq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_faq_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_cta_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_type" "enum___industries_v_cta_v_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum___industries_v_cta_v_secondary_cta_type" DEFAULT 'internal',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_cta_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_rel_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_rel_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_logos_v_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"permission_confirmed" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_logos_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_logos_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_modx_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_modx_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "__industries_v_cmp_v_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_cmp_v_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_cmp_v_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__industries_v_cmp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"note" varchar,
  	"eyebrow" varchar,
  	"tone" "enum___industries_v_cmp_v_tone" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_industries_v_version_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_industries_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 100,
  	"version_seo_image_id" integer,
  	"version_seo_canonical" varchar,
  	"version_seo_no_index" boolean DEFAULT false,
  	"version_review_status" "enum__industries_v_version_review_status" DEFAULT 'draft',
  	"version_review_notes" varchar,
  	"version_created_by_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__industries_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__industries_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_industries_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_industries_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"odoo_services_id" integer,
  	"real_estate_modules_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "case_studies_existing_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"problem" varchar
  );
  
  CREATE TABLE "case_studies_other_technology" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"technology" varchar
  );
  
  CREATE TABLE "case_studies_integrations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"integration" varchar
  );
  
  CREATE TABLE "case_studies_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source" varchar
  );
  
  CREATE TABLE "case_studies_metrics_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "case_studies_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "case_studies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"client_anonymised" boolean DEFAULT true,
  	"client_logo_id" integer,
  	"industry_id" integer,
  	"testimonial_name" varchar,
  	"testimonial_consent_record_id" integer,
  	"testimonial_consent_confirmed" boolean DEFAULT false,
  	"cover_image_id" integer,
  	"featured" boolean DEFAULT false,
  	"seo_image_id" integer,
  	"seo_canonical" varchar,
  	"seo_no_index" boolean DEFAULT false,
  	"review_status" "enum_case_studies_review_status" DEFAULT 'draft',
  	"review_notes" varchar,
  	"created_by_id" integer,
  	"verification_status" "enum_case_studies_verification_status" DEFAULT 'unverified',
  	"verification_evidence" varchar,
  	"verification_verified_by_id" integer,
  	"verification_verified_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_case_studies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "case_studies_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"client_display_name" varchar,
  	"client_location" varchar,
  	"summary" varchar,
  	"challenge" jsonb,
  	"architecture" jsonb,
  	"approach" jsonb,
  	"outcome" jsonb,
  	"testimonial_quote" varchar,
  	"testimonial_role" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "case_studies_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer,
  	"services_id" integer
  );
  
  CREATE TABLE "_case_studies_v_version_existing_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"problem" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_other_technology" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"technology" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_integrations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"integration" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_metrics_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_case_studies_v_version_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_client_anonymised" boolean DEFAULT true,
  	"version_client_logo_id" integer,
  	"version_industry_id" integer,
  	"version_testimonial_name" varchar,
  	"version_testimonial_consent_record_id" integer,
  	"version_testimonial_consent_confirmed" boolean DEFAULT false,
  	"version_cover_image_id" integer,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_image_id" integer,
  	"version_seo_canonical" varchar,
  	"version_seo_no_index" boolean DEFAULT false,
  	"version_review_status" "enum__case_studies_v_version_review_status" DEFAULT 'draft',
  	"version_review_notes" varchar,
  	"version_created_by_id" integer,
  	"version_verification_status" "enum__case_studies_v_version_verification_status" DEFAULT 'unverified',
  	"version_verification_evidence" varchar,
  	"version_verification_verified_by_id" integer,
  	"version_verification_verified_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__case_studies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__case_studies_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_case_studies_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_client_display_name" varchar,
  	"version_client_location" varchar,
  	"version_summary" varchar,
  	"version_challenge" jsonb,
  	"version_architecture" jsonb,
  	"version_approach" jsonb,
  	"version_outcome" jsonb,
  	"version_testimonial_quote" varchar,
  	"version_testimonial_role" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_case_studies_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer,
  	"services_id" integer
  );
  
  CREATE TABLE "articles_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cover_image_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"reading_minutes" numeric,
  	"featured" boolean DEFAULT false,
  	"seo_image_id" integer,
  	"seo_canonical" varchar,
  	"seo_no_index" boolean DEFAULT false,
  	"review_status" "enum_articles_review_status" DEFAULT 'draft',
  	"review_notes" varchar,
  	"created_by_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_articles_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "articles_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"excerpt" varchar,
  	"body" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "articles_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"authors_id" integer,
  	"categories_id" integer,
  	"tags_id" integer,
  	"articles_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "_articles_v_version_content_placeholders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_cover_image_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_reading_minutes" numeric,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_image_id" integer,
  	"version_seo_canonical" varchar,
  	"version_seo_no_index" boolean DEFAULT false,
  	"version_review_status" "enum__articles_v_version_review_status" DEFAULT 'draft',
  	"version_review_notes" varchar,
  	"version_created_by_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__articles_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__articles_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_articles_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_excerpt" varchar,
  	"version_body" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"authors_id" integer,
  	"categories_id" integer,
  	"tags_id" integer,
  	"articles_id" integer,
  	"services_id" integer,
  	"platforms_id" integer,
  	"industries_id" integer,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'author' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"credit" varchar,
  	"kind" "enum_media_kind" DEFAULT 'image',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumb_url" varchar,
  	"sizes_thumb_width" numeric,
  	"sizes_thumb_height" numeric,
  	"sizes_thumb_mime_type" varchar,
  	"sizes_thumb_filesize" numeric,
  	"sizes_thumb_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_wide_url" varchar,
  	"sizes_wide_width" numeric,
  	"sizes_wide_height" numeric,
  	"sizes_wide_mime_type" varchar,
  	"sizes_wide_filesize" numeric,
  	"sizes_wide_filename" varchar,
  	"sizes_full_url" varchar,
  	"sizes_full_width" numeric,
  	"sizes_full_height" numeric,
  	"sizes_full_mime_type" varchar,
  	"sizes_full_filesize" numeric,
  	"sizes_full_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "private_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"description" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "categories_locales" (
  	"title" varchar NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tags_locales" (
  	"title" varchar NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "authors_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "authors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"photo_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "authors_locales" (
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"role" varchar,
  	"bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "team_members_credentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"issuer" varchar,
  	"credential_url" varchar
  );
  
  CREATE TABLE "team_members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"photo_id" integer,
  	"linked_in" varchar,
  	"order" numeric DEFAULT 100,
  	"created_by_id" integer,
  	"verification_status" "enum_team_members_verification_status" DEFAULT 'unverified',
  	"verification_evidence" varchar,
  	"verification_verified_by_id" integer,
  	"verification_verified_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_team_members_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "team_members_locales" (
  	"job_title" varchar,
  	"bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_team_members_v_version_credentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"issuer" varchar,
  	"credential_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_team_members_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_photo_id" integer,
  	"version_linked_in" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_created_by_id" integer,
  	"version_verification_status" "enum__team_members_v_version_verification_status" DEFAULT 'unverified',
  	"version_verification_evidence" varchar,
  	"version_verification_verified_by_id" integer,
  	"version_verification_verified_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__team_members_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__team_members_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_team_members_v_locales" (
  	"version_job_title" varchar,
  	"version_bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "enquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_enquiries_status" DEFAULT 'new' NOT NULL,
  	"assignee_id" integer,
  	"internal_notes" varchar,
  	"full_name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"company" varchar NOT NULL,
  	"country" varchar,
  	"industry" varchar,
  	"current_erp" varchar,
  	"users" varchar,
  	"timeline" varchar,
  	"solution_interest" varchar,
  	"objectives" varchar,
  	"consent" boolean DEFAULT false NOT NULL,
  	"kind" "enum_enquiries_kind" DEFAULT 'consultation',
  	"source_path" varchar,
  	"locale" varchar,
  	"utm" jsonb,
  	"ip_hash" varchar,
  	"notified" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"status_code" "enum_redirects_status_code" DEFAULT '301' NOT NULL,
  	"to" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "audit_log" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"action" varchar NOT NULL,
  	"collection_slug" varchar NOT NULL,
  	"document_id" varchar NOT NULL,
  	"summary" varchar,
  	"user_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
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
  	"articles_id" integer,
  	"users_id" integer,
  	"media_id" integer,
  	"private_documents_id" integer,
  	"categories_id" integer,
  	"tags_id" integer,
  	"authors_id" integer,
  	"team_members_id" integer,
  	"enquiries_id" integer,
  	"redirects_id" integer,
  	"audit_log_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "navigation_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_navigation_items_children_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar
  );
  
  CREATE TABLE "navigation_items_children_locales" (
  	"label" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_navigation_items_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar
  );
  
  CREATE TABLE "navigation_items_locales" (
  	"label" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"primary_cta_type" "enum_navigation_primary_cta_type" DEFAULT 'internal',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"_status" "enum_navigation_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "navigation_locales" (
  	"primary_cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "navigation_rels" (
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
  
  CREATE TABLE "_navigation_v_version_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__navigation_v_version_items_children_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_items_children_locales" (
  	"label" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__navigation_v_version_items_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_items_locales" (
  	"label" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_primary_cta_type" "enum__navigation_v_version_primary_cta_type" DEFAULT 'internal',
  	"version_primary_cta_new_tab" boolean,
  	"version_primary_cta_url" varchar,
  	"version__status" "enum__navigation_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__navigation_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_navigation_v_locales" (
  	"version_primary_cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v_rels" (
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
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_footer_columns_links_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar
  );
  
  CREATE TABLE "footer_columns_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "footer_columns_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_footer_legal_links_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar
  );
  
  CREATE TABLE "footer_legal_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_footer_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_locales" (
  	"statement" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "footer_rels" (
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
  
  CREATE TABLE "_footer_v_version_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__footer_v_version_columns_links_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_columns_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_version_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_columns_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_version_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__footer_v_version_legal_links_type" DEFAULT 'internal',
  	"new_tab" boolean,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_legal_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__footer_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__footer_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_footer_v_locales" (
  	"version_statement" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_rels" (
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
  
  CREATE TABLE "site_settings_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_settings_socials_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_enquiries_notify_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'BidecERP' NOT NULL,
  	"arabic_public" boolean DEFAULT false,
  	"logos_on_dark_id" integer,
  	"logos_on_light_id" integer,
  	"contact_email" varchar,
  	"contact_phone" varchar,
  	"contact_whatsapp" varchar,
  	"contact_map_url" varchar,
  	"contact_confirmed" boolean DEFAULT false,
  	"enquiries_crm_webhook_url" varchar,
  	"analytics_ga4_measurement_id" varchar,
  	"analytics_plausible_domain" varchar,
  	"default_seo_title_suffix" varchar DEFAULT ' | BidecERP',
  	"default_seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"tagline" varchar,
  	"contact_address" varchar,
  	"default_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_coll" ADD CONSTRAINT "pages_coll_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_hero" ADD CONSTRAINT "pages_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_hero" ADD CONSTRAINT "pages_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rtxt" ADD CONSTRAINT "pages_rtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_imgtxt" ADD CONSTRAINT "pages_imgtxt_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_imgtxt" ADD CONSTRAINT "pages_imgtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_fimg" ADD CONSTRAINT "pages_fimg_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_fimg" ADD CONSTRAINT "pages_fimg_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_video" ADD CONSTRAINT "pages_video_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_video" ADD CONSTRAINT "pages_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_video" ADD CONSTRAINT "pages_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_scene_steps" ADD CONSTRAINT "pages_scene_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_scene"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_scene" ADD CONSTRAINT "pages_scene_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_scene" ADD CONSTRAINT "pages_scene_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_feat_items" ADD CONSTRAINT "pages_feat_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_feat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_feat" ADD CONSTRAINT "pages_feat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_stats_items" ADD CONSTRAINT "pages_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_stats" ADD CONSTRAINT "pages_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_proc_steps" ADD CONSTRAINT "pages_proc_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_proc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_proc" ADD CONSTRAINT "pages_proc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_csshow" ADD CONSTRAINT "pages_csshow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_testi" ADD CONSTRAINT "pages_testi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_faq_items" ADD CONSTRAINT "pages_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_faq" ADD CONSTRAINT "pages_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_cta" ADD CONSTRAINT "pages_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rel" ADD CONSTRAINT "pages_rel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_logos_logos" ADD CONSTRAINT "pages_logos_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_logos_logos" ADD CONSTRAINT "pages_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_logos" ADD CONSTRAINT "pages_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_modx" ADD CONSTRAINT "pages_modx_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_cmp_columns" ADD CONSTRAINT "pages_cmp_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_cmp_rows_cells" ADD CONSTRAINT "pages_cmp_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_cmp_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_cmp_rows" ADD CONSTRAINT "pages_cmp_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_cmp" ADD CONSTRAINT "pages_cmp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_content_placeholders" ADD CONSTRAINT "pages_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_coll_v" ADD CONSTRAINT "__pages_v_coll_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_hero_v" ADD CONSTRAINT "__pages_v_hero_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__pages_v_hero_v" ADD CONSTRAINT "__pages_v_hero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_rtxt_v" ADD CONSTRAINT "__pages_v_rtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_imgtxt_v" ADD CONSTRAINT "__pages_v_imgtxt_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__pages_v_imgtxt_v" ADD CONSTRAINT "__pages_v_imgtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_fimg_v" ADD CONSTRAINT "__pages_v_fimg_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__pages_v_fimg_v" ADD CONSTRAINT "__pages_v_fimg_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_video_v" ADD CONSTRAINT "__pages_v_video_v_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__pages_v_video_v" ADD CONSTRAINT "__pages_v_video_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__pages_v_video_v" ADD CONSTRAINT "__pages_v_video_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_scene_v_steps" ADD CONSTRAINT "__pages_v_scene_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_scene_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_scene_v" ADD CONSTRAINT "__pages_v_scene_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__pages_v_scene_v" ADD CONSTRAINT "__pages_v_scene_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_feat_v_items" ADD CONSTRAINT "__pages_v_feat_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_feat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_feat_v" ADD CONSTRAINT "__pages_v_feat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_stats_v_items" ADD CONSTRAINT "__pages_v_stats_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_stats_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_stats_v" ADD CONSTRAINT "__pages_v_stats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_proc_v_steps" ADD CONSTRAINT "__pages_v_proc_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_proc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_proc_v" ADD CONSTRAINT "__pages_v_proc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_csshow_v" ADD CONSTRAINT "__pages_v_csshow_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_testi_v" ADD CONSTRAINT "__pages_v_testi_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_faq_v_items" ADD CONSTRAINT "__pages_v_faq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_faq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_faq_v" ADD CONSTRAINT "__pages_v_faq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_cta_v" ADD CONSTRAINT "__pages_v_cta_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_rel_v" ADD CONSTRAINT "__pages_v_rel_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_logos_v_logos" ADD CONSTRAINT "__pages_v_logos_v_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__pages_v_logos_v_logos" ADD CONSTRAINT "__pages_v_logos_v_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_logos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_logos_v" ADD CONSTRAINT "__pages_v_logos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_modx_v" ADD CONSTRAINT "__pages_v_modx_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_cmp_v_columns" ADD CONSTRAINT "__pages_v_cmp_v_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_cmp_v_rows_cells" ADD CONSTRAINT "__pages_v_cmp_v_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_cmp_v_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_cmp_v_rows" ADD CONSTRAINT "__pages_v_cmp_v_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_cmp_v" ADD CONSTRAINT "__pages_v_cmp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_content_placeholders" ADD CONSTRAINT "_pages_v_version_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_audience" ADD CONSTRAINT "services_audience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_problems" ADD CONSTRAINT "services_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_deliverables" ADD CONSTRAINT "services_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_process" ADD CONSTRAINT "services_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faqs" ADD CONSTRAINT "services_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_coll" ADD CONSTRAINT "services_coll_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_hero" ADD CONSTRAINT "services_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_hero" ADD CONSTRAINT "services_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rtxt" ADD CONSTRAINT "services_rtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_imgtxt" ADD CONSTRAINT "services_imgtxt_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_imgtxt" ADD CONSTRAINT "services_imgtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_fimg" ADD CONSTRAINT "services_fimg_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_fimg" ADD CONSTRAINT "services_fimg_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_video" ADD CONSTRAINT "services_video_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_video" ADD CONSTRAINT "services_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_video" ADD CONSTRAINT "services_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_scene_steps" ADD CONSTRAINT "services_scene_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_scene"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_scene" ADD CONSTRAINT "services_scene_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_scene" ADD CONSTRAINT "services_scene_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_feat_items" ADD CONSTRAINT "services_feat_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_feat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_feat" ADD CONSTRAINT "services_feat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_stats_items" ADD CONSTRAINT "services_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_stats" ADD CONSTRAINT "services_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_proc_steps" ADD CONSTRAINT "services_proc_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_proc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_proc" ADD CONSTRAINT "services_proc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_csshow" ADD CONSTRAINT "services_csshow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_testi" ADD CONSTRAINT "services_testi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faq_items" ADD CONSTRAINT "services_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faq" ADD CONSTRAINT "services_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_cta" ADD CONSTRAINT "services_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rel" ADD CONSTRAINT "services_rel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_logos_logos" ADD CONSTRAINT "services_logos_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_logos_logos" ADD CONSTRAINT "services_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_logos" ADD CONSTRAINT "services_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_modx" ADD CONSTRAINT "services_modx_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_cmp_columns" ADD CONSTRAINT "services_cmp_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_cmp_rows_cells" ADD CONSTRAINT "services_cmp_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_cmp_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_cmp_rows" ADD CONSTRAINT "services_cmp_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_cmp" ADD CONSTRAINT "services_cmp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_content_placeholders" ADD CONSTRAINT "services_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_audience" ADD CONSTRAINT "_services_v_version_audience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_problems" ADD CONSTRAINT "_services_v_version_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_deliverables" ADD CONSTRAINT "_services_v_version_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_process" ADD CONSTRAINT "_services_v_version_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_faqs" ADD CONSTRAINT "_services_v_version_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_coll_v" ADD CONSTRAINT "__services_v_coll_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_hero_v" ADD CONSTRAINT "__services_v_hero_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__services_v_hero_v" ADD CONSTRAINT "__services_v_hero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_rtxt_v" ADD CONSTRAINT "__services_v_rtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_imgtxt_v" ADD CONSTRAINT "__services_v_imgtxt_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__services_v_imgtxt_v" ADD CONSTRAINT "__services_v_imgtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_fimg_v" ADD CONSTRAINT "__services_v_fimg_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__services_v_fimg_v" ADD CONSTRAINT "__services_v_fimg_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_video_v" ADD CONSTRAINT "__services_v_video_v_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__services_v_video_v" ADD CONSTRAINT "__services_v_video_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__services_v_video_v" ADD CONSTRAINT "__services_v_video_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_scene_v_steps" ADD CONSTRAINT "__services_v_scene_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_scene_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_scene_v" ADD CONSTRAINT "__services_v_scene_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__services_v_scene_v" ADD CONSTRAINT "__services_v_scene_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_feat_v_items" ADD CONSTRAINT "__services_v_feat_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_feat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_feat_v" ADD CONSTRAINT "__services_v_feat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_stats_v_items" ADD CONSTRAINT "__services_v_stats_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_stats_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_stats_v" ADD CONSTRAINT "__services_v_stats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_proc_v_steps" ADD CONSTRAINT "__services_v_proc_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_proc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_proc_v" ADD CONSTRAINT "__services_v_proc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_csshow_v" ADD CONSTRAINT "__services_v_csshow_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_testi_v" ADD CONSTRAINT "__services_v_testi_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_faq_v_items" ADD CONSTRAINT "__services_v_faq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_faq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_faq_v" ADD CONSTRAINT "__services_v_faq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_cta_v" ADD CONSTRAINT "__services_v_cta_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_rel_v" ADD CONSTRAINT "__services_v_rel_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_logos_v_logos" ADD CONSTRAINT "__services_v_logos_v_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__services_v_logos_v_logos" ADD CONSTRAINT "__services_v_logos_v_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_logos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_logos_v" ADD CONSTRAINT "__services_v_logos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_modx_v" ADD CONSTRAINT "__services_v_modx_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_cmp_v_columns" ADD CONSTRAINT "__services_v_cmp_v_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_cmp_v_rows_cells" ADD CONSTRAINT "__services_v_cmp_v_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_cmp_v_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_cmp_v_rows" ADD CONSTRAINT "__services_v_cmp_v_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__services_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__services_v_cmp_v" ADD CONSTRAINT "__services_v_cmp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_content_placeholders" ADD CONSTRAINT "_services_v_version_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_locales" ADD CONSTRAINT "_services_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_company_size" ADD CONSTRAINT "platforms_company_size_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_capabilities" ADD CONSTRAINT "platforms_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_modules" ADD CONSTRAINT "platforms_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_integrations" ADD CONSTRAINT "platforms_integrations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_faqs" ADD CONSTRAINT "platforms_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_coll" ADD CONSTRAINT "platforms_coll_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_hero" ADD CONSTRAINT "platforms_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_hero" ADD CONSTRAINT "platforms_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rtxt" ADD CONSTRAINT "platforms_rtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_imgtxt" ADD CONSTRAINT "platforms_imgtxt_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_imgtxt" ADD CONSTRAINT "platforms_imgtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_fimg" ADD CONSTRAINT "platforms_fimg_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_fimg" ADD CONSTRAINT "platforms_fimg_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_video" ADD CONSTRAINT "platforms_video_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_video" ADD CONSTRAINT "platforms_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_video" ADD CONSTRAINT "platforms_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_scene_steps" ADD CONSTRAINT "platforms_scene_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_scene"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_scene" ADD CONSTRAINT "platforms_scene_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_scene" ADD CONSTRAINT "platforms_scene_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_feat_items" ADD CONSTRAINT "platforms_feat_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_feat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_feat" ADD CONSTRAINT "platforms_feat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_stats_items" ADD CONSTRAINT "platforms_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_stats" ADD CONSTRAINT "platforms_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_proc_steps" ADD CONSTRAINT "platforms_proc_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_proc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_proc" ADD CONSTRAINT "platforms_proc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_csshow" ADD CONSTRAINT "platforms_csshow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_testi" ADD CONSTRAINT "platforms_testi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_faq_items" ADD CONSTRAINT "platforms_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_faq" ADD CONSTRAINT "platforms_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_cta" ADD CONSTRAINT "platforms_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rel" ADD CONSTRAINT "platforms_rel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_logos_logos" ADD CONSTRAINT "platforms_logos_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_logos_logos" ADD CONSTRAINT "platforms_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_logos" ADD CONSTRAINT "platforms_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_modx" ADD CONSTRAINT "platforms_modx_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_cmp_columns" ADD CONSTRAINT "platforms_cmp_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_cmp_rows_cells" ADD CONSTRAINT "platforms_cmp_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_cmp_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_cmp_rows" ADD CONSTRAINT "platforms_cmp_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_cmp" ADD CONSTRAINT "platforms_cmp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_content_placeholders" ADD CONSTRAINT "platforms_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms" ADD CONSTRAINT "platforms_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms" ADD CONSTRAINT "platforms_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms" ADD CONSTRAINT "platforms_verification_verified_by_id_users_id_fk" FOREIGN KEY ("verification_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_locales" ADD CONSTRAINT "platforms_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_company_size" ADD CONSTRAINT "_platforms_v_version_company_size_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_capabilities" ADD CONSTRAINT "_platforms_v_version_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_modules" ADD CONSTRAINT "_platforms_v_version_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_integrations" ADD CONSTRAINT "_platforms_v_version_integrations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_faqs" ADD CONSTRAINT "_platforms_v_version_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_coll_v" ADD CONSTRAINT "__platforms_v_coll_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_hero_v" ADD CONSTRAINT "__platforms_v_hero_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__platforms_v_hero_v" ADD CONSTRAINT "__platforms_v_hero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_rtxt_v" ADD CONSTRAINT "__platforms_v_rtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_imgtxt_v" ADD CONSTRAINT "__platforms_v_imgtxt_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__platforms_v_imgtxt_v" ADD CONSTRAINT "__platforms_v_imgtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_fimg_v" ADD CONSTRAINT "__platforms_v_fimg_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__platforms_v_fimg_v" ADD CONSTRAINT "__platforms_v_fimg_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_video_v" ADD CONSTRAINT "__platforms_v_video_v_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__platforms_v_video_v" ADD CONSTRAINT "__platforms_v_video_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__platforms_v_video_v" ADD CONSTRAINT "__platforms_v_video_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_scene_v_steps" ADD CONSTRAINT "__platforms_v_scene_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_scene_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_scene_v" ADD CONSTRAINT "__platforms_v_scene_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__platforms_v_scene_v" ADD CONSTRAINT "__platforms_v_scene_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_feat_v_items" ADD CONSTRAINT "__platforms_v_feat_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_feat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_feat_v" ADD CONSTRAINT "__platforms_v_feat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_stats_v_items" ADD CONSTRAINT "__platforms_v_stats_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_stats_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_stats_v" ADD CONSTRAINT "__platforms_v_stats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_proc_v_steps" ADD CONSTRAINT "__platforms_v_proc_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_proc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_proc_v" ADD CONSTRAINT "__platforms_v_proc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_csshow_v" ADD CONSTRAINT "__platforms_v_csshow_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_testi_v" ADD CONSTRAINT "__platforms_v_testi_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_faq_v_items" ADD CONSTRAINT "__platforms_v_faq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_faq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_faq_v" ADD CONSTRAINT "__platforms_v_faq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_cta_v" ADD CONSTRAINT "__platforms_v_cta_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_rel_v" ADD CONSTRAINT "__platforms_v_rel_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_logos_v_logos" ADD CONSTRAINT "__platforms_v_logos_v_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__platforms_v_logos_v_logos" ADD CONSTRAINT "__platforms_v_logos_v_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_logos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_logos_v" ADD CONSTRAINT "__platforms_v_logos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_modx_v" ADD CONSTRAINT "__platforms_v_modx_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_cmp_v_columns" ADD CONSTRAINT "__platforms_v_cmp_v_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_cmp_v_rows_cells" ADD CONSTRAINT "__platforms_v_cmp_v_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_cmp_v_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_cmp_v_rows" ADD CONSTRAINT "__platforms_v_cmp_v_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__platforms_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__platforms_v_cmp_v" ADD CONSTRAINT "__platforms_v_cmp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_content_placeholders" ADD CONSTRAINT "_platforms_v_version_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v" ADD CONSTRAINT "_platforms_v_parent_id_platforms_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."platforms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v" ADD CONSTRAINT "_platforms_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v" ADD CONSTRAINT "_platforms_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v" ADD CONSTRAINT "_platforms_v_version_verification_verified_by_id_users_id_fk" FOREIGN KEY ("version_verification_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v_locales" ADD CONSTRAINT "_platforms_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_deliverables" ADD CONSTRAINT "odoo_services_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_engagement_models" ADD CONSTRAINT "odoo_services_engagement_models_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_process" ADD CONSTRAINT "odoo_services_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_faqs" ADD CONSTRAINT "odoo_services_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_coll" ADD CONSTRAINT "odoo_services_coll_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_hero" ADD CONSTRAINT "odoo_services_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "odoo_services_hero" ADD CONSTRAINT "odoo_services_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rtxt" ADD CONSTRAINT "odoo_services_rtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_imgtxt" ADD CONSTRAINT "odoo_services_imgtxt_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "odoo_services_imgtxt" ADD CONSTRAINT "odoo_services_imgtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_fimg" ADD CONSTRAINT "odoo_services_fimg_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "odoo_services_fimg" ADD CONSTRAINT "odoo_services_fimg_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_video" ADD CONSTRAINT "odoo_services_video_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "odoo_services_video" ADD CONSTRAINT "odoo_services_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "odoo_services_video" ADD CONSTRAINT "odoo_services_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_scene_steps" ADD CONSTRAINT "odoo_services_scene_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_scene"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_scene" ADD CONSTRAINT "odoo_services_scene_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "odoo_services_scene" ADD CONSTRAINT "odoo_services_scene_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_feat_items" ADD CONSTRAINT "odoo_services_feat_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_feat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_feat" ADD CONSTRAINT "odoo_services_feat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_stats_items" ADD CONSTRAINT "odoo_services_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_stats" ADD CONSTRAINT "odoo_services_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_proc_steps" ADD CONSTRAINT "odoo_services_proc_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_proc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_proc" ADD CONSTRAINT "odoo_services_proc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_csshow" ADD CONSTRAINT "odoo_services_csshow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_testi" ADD CONSTRAINT "odoo_services_testi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_faq_items" ADD CONSTRAINT "odoo_services_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_faq" ADD CONSTRAINT "odoo_services_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_cta" ADD CONSTRAINT "odoo_services_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rel" ADD CONSTRAINT "odoo_services_rel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_logos_logos" ADD CONSTRAINT "odoo_services_logos_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "odoo_services_logos_logos" ADD CONSTRAINT "odoo_services_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_logos" ADD CONSTRAINT "odoo_services_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_modx" ADD CONSTRAINT "odoo_services_modx_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_cmp_columns" ADD CONSTRAINT "odoo_services_cmp_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_cmp_rows_cells" ADD CONSTRAINT "odoo_services_cmp_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_cmp_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_cmp_rows" ADD CONSTRAINT "odoo_services_cmp_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_cmp" ADD CONSTRAINT "odoo_services_cmp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_content_placeholders" ADD CONSTRAINT "odoo_services_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services" ADD CONSTRAINT "odoo_services_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "odoo_services" ADD CONSTRAINT "odoo_services_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "odoo_services_locales" ADD CONSTRAINT "odoo_services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rels" ADD CONSTRAINT "odoo_services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rels" ADD CONSTRAINT "odoo_services_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rels" ADD CONSTRAINT "odoo_services_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rels" ADD CONSTRAINT "odoo_services_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rels" ADD CONSTRAINT "odoo_services_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rels" ADD CONSTRAINT "odoo_services_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rels" ADD CONSTRAINT "odoo_services_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rels" ADD CONSTRAINT "odoo_services_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "odoo_services_rels" ADD CONSTRAINT "odoo_services_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_version_deliverables" ADD CONSTRAINT "_odoo_services_v_version_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_version_engagement_models" ADD CONSTRAINT "_odoo_services_v_version_engagement_models_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_version_process" ADD CONSTRAINT "_odoo_services_v_version_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_version_faqs" ADD CONSTRAINT "_odoo_services_v_version_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_coll_v" ADD CONSTRAINT "__odoo_services_v_coll_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_hero_v" ADD CONSTRAINT "__odoo_services_v_hero_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_hero_v" ADD CONSTRAINT "__odoo_services_v_hero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_rtxt_v" ADD CONSTRAINT "__odoo_services_v_rtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_imgtxt_v" ADD CONSTRAINT "__odoo_services_v_imgtxt_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_imgtxt_v" ADD CONSTRAINT "__odoo_services_v_imgtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_fimg_v" ADD CONSTRAINT "__odoo_services_v_fimg_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_fimg_v" ADD CONSTRAINT "__odoo_services_v_fimg_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_video_v" ADD CONSTRAINT "__odoo_services_v_video_v_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_video_v" ADD CONSTRAINT "__odoo_services_v_video_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_video_v" ADD CONSTRAINT "__odoo_services_v_video_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_scene_v_steps" ADD CONSTRAINT "__odoo_services_v_scene_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_scene_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_scene_v" ADD CONSTRAINT "__odoo_services_v_scene_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_scene_v" ADD CONSTRAINT "__odoo_services_v_scene_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_feat_v_items" ADD CONSTRAINT "__odoo_services_v_feat_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_feat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_feat_v" ADD CONSTRAINT "__odoo_services_v_feat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_stats_v_items" ADD CONSTRAINT "__odoo_services_v_stats_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_stats_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_stats_v" ADD CONSTRAINT "__odoo_services_v_stats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_proc_v_steps" ADD CONSTRAINT "__odoo_services_v_proc_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_proc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_proc_v" ADD CONSTRAINT "__odoo_services_v_proc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_csshow_v" ADD CONSTRAINT "__odoo_services_v_csshow_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_testi_v" ADD CONSTRAINT "__odoo_services_v_testi_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_faq_v_items" ADD CONSTRAINT "__odoo_services_v_faq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_faq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_faq_v" ADD CONSTRAINT "__odoo_services_v_faq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_cta_v" ADD CONSTRAINT "__odoo_services_v_cta_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_rel_v" ADD CONSTRAINT "__odoo_services_v_rel_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_logos_v_logos" ADD CONSTRAINT "__odoo_services_v_logos_v_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_logos_v_logos" ADD CONSTRAINT "__odoo_services_v_logos_v_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_logos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_logos_v" ADD CONSTRAINT "__odoo_services_v_logos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_modx_v" ADD CONSTRAINT "__odoo_services_v_modx_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_cmp_v_columns" ADD CONSTRAINT "__odoo_services_v_cmp_v_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_cmp_v_rows_cells" ADD CONSTRAINT "__odoo_services_v_cmp_v_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_cmp_v_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_cmp_v_rows" ADD CONSTRAINT "__odoo_services_v_cmp_v_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__odoo_services_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__odoo_services_v_cmp_v" ADD CONSTRAINT "__odoo_services_v_cmp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_version_content_placeholders" ADD CONSTRAINT "_odoo_services_v_version_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v" ADD CONSTRAINT "_odoo_services_v_parent_id_odoo_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."odoo_services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_odoo_services_v" ADD CONSTRAINT "_odoo_services_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_odoo_services_v" ADD CONSTRAINT "_odoo_services_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_locales" ADD CONSTRAINT "_odoo_services_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_rels" ADD CONSTRAINT "_odoo_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_odoo_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_rels" ADD CONSTRAINT "_odoo_services_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_rels" ADD CONSTRAINT "_odoo_services_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_rels" ADD CONSTRAINT "_odoo_services_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_rels" ADD CONSTRAINT "_odoo_services_v_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_rels" ADD CONSTRAINT "_odoo_services_v_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_rels" ADD CONSTRAINT "_odoo_services_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_rels" ADD CONSTRAINT "_odoo_services_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_odoo_services_v_rels" ADD CONSTRAINT "_odoo_services_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_user_roles" ADD CONSTRAINT "real_estate_modules_user_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_workflows_steps" ADD CONSTRAINT "real_estate_modules_workflows_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_workflows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_workflows" ADD CONSTRAINT "real_estate_modules_workflows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_features" ADD CONSTRAINT "real_estate_modules_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_inputs" ADD CONSTRAINT "real_estate_modules_inputs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_outputs" ADD CONSTRAINT "real_estate_modules_outputs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_faqs" ADD CONSTRAINT "real_estate_modules_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_coll" ADD CONSTRAINT "real_estate_modules_coll_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_hero" ADD CONSTRAINT "real_estate_modules_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules_hero" ADD CONSTRAINT "real_estate_modules_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rtxt" ADD CONSTRAINT "real_estate_modules_rtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_imgtxt" ADD CONSTRAINT "real_estate_modules_imgtxt_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules_imgtxt" ADD CONSTRAINT "real_estate_modules_imgtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_fimg" ADD CONSTRAINT "real_estate_modules_fimg_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules_fimg" ADD CONSTRAINT "real_estate_modules_fimg_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_video" ADD CONSTRAINT "real_estate_modules_video_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules_video" ADD CONSTRAINT "real_estate_modules_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules_video" ADD CONSTRAINT "real_estate_modules_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_scene_steps" ADD CONSTRAINT "real_estate_modules_scene_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_scene"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_scene" ADD CONSTRAINT "real_estate_modules_scene_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules_scene" ADD CONSTRAINT "real_estate_modules_scene_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_feat_items" ADD CONSTRAINT "real_estate_modules_feat_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_feat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_feat" ADD CONSTRAINT "real_estate_modules_feat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_stats_items" ADD CONSTRAINT "real_estate_modules_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_stats" ADD CONSTRAINT "real_estate_modules_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_proc_steps" ADD CONSTRAINT "real_estate_modules_proc_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_proc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_proc" ADD CONSTRAINT "real_estate_modules_proc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_csshow" ADD CONSTRAINT "real_estate_modules_csshow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_testi" ADD CONSTRAINT "real_estate_modules_testi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_faq_items" ADD CONSTRAINT "real_estate_modules_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_faq" ADD CONSTRAINT "real_estate_modules_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_cta" ADD CONSTRAINT "real_estate_modules_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rel" ADD CONSTRAINT "real_estate_modules_rel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_logos_logos" ADD CONSTRAINT "real_estate_modules_logos_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules_logos_logos" ADD CONSTRAINT "real_estate_modules_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_logos" ADD CONSTRAINT "real_estate_modules_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_modx" ADD CONSTRAINT "real_estate_modules_modx_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_cmp_columns" ADD CONSTRAINT "real_estate_modules_cmp_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_cmp_rows_cells" ADD CONSTRAINT "real_estate_modules_cmp_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_cmp_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_cmp_rows" ADD CONSTRAINT "real_estate_modules_cmp_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_cmp" ADD CONSTRAINT "real_estate_modules_cmp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_content_placeholders" ADD CONSTRAINT "real_estate_modules_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules" ADD CONSTRAINT "real_estate_modules_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules" ADD CONSTRAINT "real_estate_modules_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules" ADD CONSTRAINT "real_estate_modules_verification_verified_by_id_users_id_fk" FOREIGN KEY ("verification_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "real_estate_modules_locales" ADD CONSTRAINT "real_estate_modules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rels" ADD CONSTRAINT "real_estate_modules_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rels" ADD CONSTRAINT "real_estate_modules_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rels" ADD CONSTRAINT "real_estate_modules_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rels" ADD CONSTRAINT "real_estate_modules_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rels" ADD CONSTRAINT "real_estate_modules_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rels" ADD CONSTRAINT "real_estate_modules_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rels" ADD CONSTRAINT "real_estate_modules_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rels" ADD CONSTRAINT "real_estate_modules_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "real_estate_modules_rels" ADD CONSTRAINT "real_estate_modules_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_version_user_roles" ADD CONSTRAINT "_real_estate_modules_v_version_user_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_version_workflows_steps" ADD CONSTRAINT "_real_estate_modules_v_version_workflows_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v_version_workflows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_version_workflows" ADD CONSTRAINT "_real_estate_modules_v_version_workflows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_version_features" ADD CONSTRAINT "_real_estate_modules_v_version_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_version_inputs" ADD CONSTRAINT "_real_estate_modules_v_version_inputs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_version_outputs" ADD CONSTRAINT "_real_estate_modules_v_version_outputs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_version_faqs" ADD CONSTRAINT "_real_estate_modules_v_version_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_coll_v" ADD CONSTRAINT "__real_estate_modules_v_coll_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_hero_v" ADD CONSTRAINT "__real_estate_modules_v_hero_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_hero_v" ADD CONSTRAINT "__real_estate_modules_v_hero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_rtxt_v" ADD CONSTRAINT "__real_estate_modules_v_rtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_imgtxt_v" ADD CONSTRAINT "__real_estate_modules_v_imgtxt_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_imgtxt_v" ADD CONSTRAINT "__real_estate_modules_v_imgtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_fimg_v" ADD CONSTRAINT "__real_estate_modules_v_fimg_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_fimg_v" ADD CONSTRAINT "__real_estate_modules_v_fimg_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_video_v" ADD CONSTRAINT "__real_estate_modules_v_video_v_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_video_v" ADD CONSTRAINT "__real_estate_modules_v_video_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_video_v" ADD CONSTRAINT "__real_estate_modules_v_video_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_scene_v_steps" ADD CONSTRAINT "__real_estate_modules_v_scene_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_scene_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_scene_v" ADD CONSTRAINT "__real_estate_modules_v_scene_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_scene_v" ADD CONSTRAINT "__real_estate_modules_v_scene_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_feat_v_items" ADD CONSTRAINT "__real_estate_modules_v_feat_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_feat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_feat_v" ADD CONSTRAINT "__real_estate_modules_v_feat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_stats_v_items" ADD CONSTRAINT "__real_estate_modules_v_stats_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_stats_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_stats_v" ADD CONSTRAINT "__real_estate_modules_v_stats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_proc_v_steps" ADD CONSTRAINT "__real_estate_modules_v_proc_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_proc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_proc_v" ADD CONSTRAINT "__real_estate_modules_v_proc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_csshow_v" ADD CONSTRAINT "__real_estate_modules_v_csshow_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_testi_v" ADD CONSTRAINT "__real_estate_modules_v_testi_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_faq_v_items" ADD CONSTRAINT "__real_estate_modules_v_faq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_faq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_faq_v" ADD CONSTRAINT "__real_estate_modules_v_faq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_cta_v" ADD CONSTRAINT "__real_estate_modules_v_cta_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_rel_v" ADD CONSTRAINT "__real_estate_modules_v_rel_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_logos_v_logos" ADD CONSTRAINT "__real_estate_modules_v_logos_v_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_logos_v_logos" ADD CONSTRAINT "__real_estate_modules_v_logos_v_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_logos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_logos_v" ADD CONSTRAINT "__real_estate_modules_v_logos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_modx_v" ADD CONSTRAINT "__real_estate_modules_v_modx_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_cmp_v_columns" ADD CONSTRAINT "__real_estate_modules_v_cmp_v_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_cmp_v_rows_cells" ADD CONSTRAINT "__real_estate_modules_v_cmp_v_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_cmp_v_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_cmp_v_rows" ADD CONSTRAINT "__real_estate_modules_v_cmp_v_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__real_estate_modules_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__real_estate_modules_v_cmp_v" ADD CONSTRAINT "__real_estate_modules_v_cmp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_version_content_placeholders" ADD CONSTRAINT "_real_estate_modules_v_version_content_placeholders_3db1f613_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v" ADD CONSTRAINT "_real_estate_modules_v_parent_id_real_estate_modules_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v" ADD CONSTRAINT "_real_estate_modules_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v" ADD CONSTRAINT "_real_estate_modules_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v" ADD CONSTRAINT "_real_estate_modules_v_version_verification_verifie_7ba458f5_fk" FOREIGN KEY ("version_verification_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_locales" ADD CONSTRAINT "_real_estate_modules_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_rels" ADD CONSTRAINT "_real_estate_modules_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_real_estate_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_rels" ADD CONSTRAINT "_real_estate_modules_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_rels" ADD CONSTRAINT "_real_estate_modules_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_rels" ADD CONSTRAINT "_real_estate_modules_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_rels" ADD CONSTRAINT "_real_estate_modules_v_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_rels" ADD CONSTRAINT "_real_estate_modules_v_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_rels" ADD CONSTRAINT "_real_estate_modules_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_rels" ADD CONSTRAINT "_real_estate_modules_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_real_estate_modules_v_rels" ADD CONSTRAINT "_real_estate_modules_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_challenges" ADD CONSTRAINT "industries_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_workflows" ADD CONSTRAINT "industries_workflows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_erp_requirements" ADD CONSTRAINT "industries_erp_requirements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_benefits" ADD CONSTRAINT "industries_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_coll" ADD CONSTRAINT "industries_coll_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_hero" ADD CONSTRAINT "industries_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_hero" ADD CONSTRAINT "industries_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rtxt" ADD CONSTRAINT "industries_rtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_imgtxt" ADD CONSTRAINT "industries_imgtxt_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_imgtxt" ADD CONSTRAINT "industries_imgtxt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_fimg" ADD CONSTRAINT "industries_fimg_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_fimg" ADD CONSTRAINT "industries_fimg_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_video" ADD CONSTRAINT "industries_video_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_video" ADD CONSTRAINT "industries_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_video" ADD CONSTRAINT "industries_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_scene_steps" ADD CONSTRAINT "industries_scene_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_scene"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_scene" ADD CONSTRAINT "industries_scene_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_scene" ADD CONSTRAINT "industries_scene_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_feat_items" ADD CONSTRAINT "industries_feat_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_feat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_feat" ADD CONSTRAINT "industries_feat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_stats_items" ADD CONSTRAINT "industries_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_stats" ADD CONSTRAINT "industries_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_proc_steps" ADD CONSTRAINT "industries_proc_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_proc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_proc" ADD CONSTRAINT "industries_proc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_csshow" ADD CONSTRAINT "industries_csshow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_testi" ADD CONSTRAINT "industries_testi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_faq_items" ADD CONSTRAINT "industries_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_faq" ADD CONSTRAINT "industries_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_cta" ADD CONSTRAINT "industries_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rel" ADD CONSTRAINT "industries_rel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_logos_logos" ADD CONSTRAINT "industries_logos_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_logos_logos" ADD CONSTRAINT "industries_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_logos" ADD CONSTRAINT "industries_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_modx" ADD CONSTRAINT "industries_modx_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_cmp_columns" ADD CONSTRAINT "industries_cmp_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_cmp_rows_cells" ADD CONSTRAINT "industries_cmp_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_cmp_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_cmp_rows" ADD CONSTRAINT "industries_cmp_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries_cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_cmp" ADD CONSTRAINT "industries_cmp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_content_placeholders" ADD CONSTRAINT "industries_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries" ADD CONSTRAINT "industries_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries" ADD CONSTRAINT "industries_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries" ADD CONSTRAINT "industries_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_locales" ADD CONSTRAINT "industries_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_version_challenges" ADD CONSTRAINT "_industries_v_version_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_version_workflows" ADD CONSTRAINT "_industries_v_version_workflows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_version_erp_requirements" ADD CONSTRAINT "_industries_v_version_erp_requirements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_version_benefits" ADD CONSTRAINT "_industries_v_version_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_coll_v" ADD CONSTRAINT "__industries_v_coll_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_hero_v" ADD CONSTRAINT "__industries_v_hero_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__industries_v_hero_v" ADD CONSTRAINT "__industries_v_hero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_rtxt_v" ADD CONSTRAINT "__industries_v_rtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_imgtxt_v" ADD CONSTRAINT "__industries_v_imgtxt_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__industries_v_imgtxt_v" ADD CONSTRAINT "__industries_v_imgtxt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_fimg_v" ADD CONSTRAINT "__industries_v_fimg_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__industries_v_fimg_v" ADD CONSTRAINT "__industries_v_fimg_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_video_v" ADD CONSTRAINT "__industries_v_video_v_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__industries_v_video_v" ADD CONSTRAINT "__industries_v_video_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__industries_v_video_v" ADD CONSTRAINT "__industries_v_video_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_scene_v_steps" ADD CONSTRAINT "__industries_v_scene_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_scene_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_scene_v" ADD CONSTRAINT "__industries_v_scene_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__industries_v_scene_v" ADD CONSTRAINT "__industries_v_scene_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_feat_v_items" ADD CONSTRAINT "__industries_v_feat_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_feat_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_feat_v" ADD CONSTRAINT "__industries_v_feat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_stats_v_items" ADD CONSTRAINT "__industries_v_stats_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_stats_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_stats_v" ADD CONSTRAINT "__industries_v_stats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_proc_v_steps" ADD CONSTRAINT "__industries_v_proc_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_proc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_proc_v" ADD CONSTRAINT "__industries_v_proc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_csshow_v" ADD CONSTRAINT "__industries_v_csshow_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_testi_v" ADD CONSTRAINT "__industries_v_testi_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_faq_v_items" ADD CONSTRAINT "__industries_v_faq_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_faq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_faq_v" ADD CONSTRAINT "__industries_v_faq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_cta_v" ADD CONSTRAINT "__industries_v_cta_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_rel_v" ADD CONSTRAINT "__industries_v_rel_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_logos_v_logos" ADD CONSTRAINT "__industries_v_logos_v_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__industries_v_logos_v_logos" ADD CONSTRAINT "__industries_v_logos_v_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_logos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_logos_v" ADD CONSTRAINT "__industries_v_logos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_modx_v" ADD CONSTRAINT "__industries_v_modx_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_cmp_v_columns" ADD CONSTRAINT "__industries_v_cmp_v_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_cmp_v_rows_cells" ADD CONSTRAINT "__industries_v_cmp_v_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_cmp_v_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_cmp_v_rows" ADD CONSTRAINT "__industries_v_cmp_v_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__industries_v_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__industries_v_cmp_v" ADD CONSTRAINT "__industries_v_cmp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_version_content_placeholders" ADD CONSTRAINT "_industries_v_version_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_parent_id_industries_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v_locales" ADD CONSTRAINT "_industries_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_existing_problems" ADD CONSTRAINT "case_studies_existing_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_other_technology" ADD CONSTRAINT "case_studies_other_technology_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_integrations" ADD CONSTRAINT "case_studies_integrations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_metrics" ADD CONSTRAINT "case_studies_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_metrics_locales" ADD CONSTRAINT "case_studies_metrics_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_metrics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_content_placeholders" ADD CONSTRAINT "case_studies_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_client_logo_id_media_id_fk" FOREIGN KEY ("client_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_industry_id_industries_id_fk" FOREIGN KEY ("industry_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_verification_verified_by_id_users_id_fk" FOREIGN KEY ("verification_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_testimonial_consent_record_id_private__5fdc56b1_fk" FOREIGN KEY ("testimonial_consent_record_id") REFERENCES "public"."private_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_locales" ADD CONSTRAINT "case_studies_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_existing_problems" ADD CONSTRAINT "_case_studies_v_version_existing_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_other_technology" ADD CONSTRAINT "_case_studies_v_version_other_technology_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_integrations" ADD CONSTRAINT "_case_studies_v_version_integrations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_metrics" ADD CONSTRAINT "_case_studies_v_version_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_metrics_locales" ADD CONSTRAINT "_case_studies_v_version_metrics_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_version_metrics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_content_placeholders" ADD CONSTRAINT "_case_studies_v_version_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_parent_id_case_studies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_client_logo_id_media_id_fk" FOREIGN KEY ("version_client_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_industry_id_industries_id_fk" FOREIGN KEY ("version_industry_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_verification_verified_by_id_users_id_fk" FOREIGN KEY ("version_verification_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_testimonial_consent_record__80792fe4_fk" FOREIGN KEY ("version_testimonial_consent_record_id") REFERENCES "public"."private_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_locales" ADD CONSTRAINT "_case_studies_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_content_placeholders" ADD CONSTRAINT "articles_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_locales" ADD CONSTRAINT "articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_version_content_placeholders" ADD CONSTRAINT "_articles_v_version_content_placeholders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_parent_id_articles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_locales" ADD CONSTRAINT "_articles_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_locales" ADD CONSTRAINT "categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_locales" ADD CONSTRAINT "tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors_links" ADD CONSTRAINT "authors_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors" ADD CONSTRAINT "authors_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "authors_locales" ADD CONSTRAINT "authors_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_credentials" ADD CONSTRAINT "team_members_credentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_verification_verified_by_id_users_id_fk" FOREIGN KEY ("verification_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members_locales" ADD CONSTRAINT "team_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_version_credentials" ADD CONSTRAINT "_team_members_v_version_credentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_parent_id_team_members_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_version_verification_verified_by_id_users_id_fk" FOREIGN KEY ("version_verification_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v_locales" ADD CONSTRAINT "_team_members_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_assignee_id_users_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "audit_log" ADD CONSTRAINT "audit_log_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_private_documents_fk" FOREIGN KEY ("private_documents_id") REFERENCES "public"."private_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_members_fk" FOREIGN KEY ("team_members_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_enquiries_fk" FOREIGN KEY ("enquiries_id") REFERENCES "public"."enquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_audit_log_fk" FOREIGN KEY ("audit_log_id") REFERENCES "public"."audit_log"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_children" ADD CONSTRAINT "navigation_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_children_locales" ADD CONSTRAINT "navigation_items_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_locales" ADD CONSTRAINT "navigation_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_locales" ADD CONSTRAINT "navigation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_items_children" ADD CONSTRAINT "_navigation_v_version_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_items_children_locales" ADD CONSTRAINT "_navigation_v_version_items_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_items_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_items" ADD CONSTRAINT "_navigation_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_items_locales" ADD CONSTRAINT "_navigation_v_version_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_locales" ADD CONSTRAINT "_navigation_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links_locales" ADD CONSTRAINT "footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_locales" ADD CONSTRAINT "footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links_locales" ADD CONSTRAINT "footer_legal_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_legal_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns_links" ADD CONSTRAINT "_footer_v_version_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns_links_locales" ADD CONSTRAINT "_footer_v_version_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns" ADD CONSTRAINT "_footer_v_version_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns_locales" ADD CONSTRAINT "_footer_v_version_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_legal_links" ADD CONSTRAINT "_footer_v_version_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_legal_links_locales" ADD CONSTRAINT "_footer_v_version_legal_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_legal_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_locales" ADD CONSTRAINT "_footer_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_odoo_services_fk" FOREIGN KEY ("odoo_services_id") REFERENCES "public"."odoo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_real_estate_modules_fk" FOREIGN KEY ("real_estate_modules_id") REFERENCES "public"."real_estate_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_socials" ADD CONSTRAINT "site_settings_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_enquiries_notify_emails" ADD CONSTRAINT "site_settings_enquiries_notify_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logos_on_dark_id_media_id_fk" FOREIGN KEY ("logos_on_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logos_on_light_id_media_id_fk" FOREIGN KEY ("logos_on_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_seo_image_id_media_id_fk" FOREIGN KEY ("default_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_coll_order_idx" ON "pages_coll" USING btree ("_order");
  CREATE INDEX "pages_coll_parent_id_idx" ON "pages_coll" USING btree ("_parent_id");
  CREATE INDEX "pages_coll_path_idx" ON "pages_coll" USING btree ("_path");
  CREATE INDEX "pages_coll_locale_idx" ON "pages_coll" USING btree ("_locale");
  CREATE INDEX "pages_hero_order_idx" ON "pages_hero" USING btree ("_order");
  CREATE INDEX "pages_hero_parent_id_idx" ON "pages_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_hero_path_idx" ON "pages_hero" USING btree ("_path");
  CREATE INDEX "pages_hero_locale_idx" ON "pages_hero" USING btree ("_locale");
  CREATE INDEX "pages_hero_image_idx" ON "pages_hero" USING btree ("image_id");
  CREATE INDEX "pages_rtxt_order_idx" ON "pages_rtxt" USING btree ("_order");
  CREATE INDEX "pages_rtxt_parent_id_idx" ON "pages_rtxt" USING btree ("_parent_id");
  CREATE INDEX "pages_rtxt_path_idx" ON "pages_rtxt" USING btree ("_path");
  CREATE INDEX "pages_rtxt_locale_idx" ON "pages_rtxt" USING btree ("_locale");
  CREATE INDEX "pages_imgtxt_order_idx" ON "pages_imgtxt" USING btree ("_order");
  CREATE INDEX "pages_imgtxt_parent_id_idx" ON "pages_imgtxt" USING btree ("_parent_id");
  CREATE INDEX "pages_imgtxt_path_idx" ON "pages_imgtxt" USING btree ("_path");
  CREATE INDEX "pages_imgtxt_locale_idx" ON "pages_imgtxt" USING btree ("_locale");
  CREATE INDEX "pages_imgtxt_image_idx" ON "pages_imgtxt" USING btree ("image_id");
  CREATE INDEX "pages_fimg_order_idx" ON "pages_fimg" USING btree ("_order");
  CREATE INDEX "pages_fimg_parent_id_idx" ON "pages_fimg" USING btree ("_parent_id");
  CREATE INDEX "pages_fimg_path_idx" ON "pages_fimg" USING btree ("_path");
  CREATE INDEX "pages_fimg_locale_idx" ON "pages_fimg" USING btree ("_locale");
  CREATE INDEX "pages_fimg_image_idx" ON "pages_fimg" USING btree ("image_id");
  CREATE INDEX "pages_video_order_idx" ON "pages_video" USING btree ("_order");
  CREATE INDEX "pages_video_parent_id_idx" ON "pages_video" USING btree ("_parent_id");
  CREATE INDEX "pages_video_path_idx" ON "pages_video" USING btree ("_path");
  CREATE INDEX "pages_video_locale_idx" ON "pages_video" USING btree ("_locale");
  CREATE INDEX "pages_video_file_idx" ON "pages_video" USING btree ("file_id");
  CREATE INDEX "pages_video_poster_idx" ON "pages_video" USING btree ("poster_id");
  CREATE INDEX "pages_scene_steps_order_idx" ON "pages_scene_steps" USING btree ("_order");
  CREATE INDEX "pages_scene_steps_parent_id_idx" ON "pages_scene_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_scene_steps_locale_idx" ON "pages_scene_steps" USING btree ("_locale");
  CREATE INDEX "pages_scene_order_idx" ON "pages_scene" USING btree ("_order");
  CREATE INDEX "pages_scene_parent_id_idx" ON "pages_scene" USING btree ("_parent_id");
  CREATE INDEX "pages_scene_path_idx" ON "pages_scene" USING btree ("_path");
  CREATE INDEX "pages_scene_locale_idx" ON "pages_scene" USING btree ("_locale");
  CREATE INDEX "pages_scene_poster_idx" ON "pages_scene" USING btree ("poster_id");
  CREATE INDEX "pages_feat_items_order_idx" ON "pages_feat_items" USING btree ("_order");
  CREATE INDEX "pages_feat_items_parent_id_idx" ON "pages_feat_items" USING btree ("_parent_id");
  CREATE INDEX "pages_feat_items_locale_idx" ON "pages_feat_items" USING btree ("_locale");
  CREATE INDEX "pages_feat_order_idx" ON "pages_feat" USING btree ("_order");
  CREATE INDEX "pages_feat_parent_id_idx" ON "pages_feat" USING btree ("_parent_id");
  CREATE INDEX "pages_feat_path_idx" ON "pages_feat" USING btree ("_path");
  CREATE INDEX "pages_feat_locale_idx" ON "pages_feat" USING btree ("_locale");
  CREATE INDEX "pages_stats_items_order_idx" ON "pages_stats_items" USING btree ("_order");
  CREATE INDEX "pages_stats_items_parent_id_idx" ON "pages_stats_items" USING btree ("_parent_id");
  CREATE INDEX "pages_stats_items_locale_idx" ON "pages_stats_items" USING btree ("_locale");
  CREATE INDEX "pages_stats_order_idx" ON "pages_stats" USING btree ("_order");
  CREATE INDEX "pages_stats_parent_id_idx" ON "pages_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_stats_path_idx" ON "pages_stats" USING btree ("_path");
  CREATE INDEX "pages_stats_locale_idx" ON "pages_stats" USING btree ("_locale");
  CREATE INDEX "pages_proc_steps_order_idx" ON "pages_proc_steps" USING btree ("_order");
  CREATE INDEX "pages_proc_steps_parent_id_idx" ON "pages_proc_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_proc_steps_locale_idx" ON "pages_proc_steps" USING btree ("_locale");
  CREATE INDEX "pages_proc_order_idx" ON "pages_proc" USING btree ("_order");
  CREATE INDEX "pages_proc_parent_id_idx" ON "pages_proc" USING btree ("_parent_id");
  CREATE INDEX "pages_proc_path_idx" ON "pages_proc" USING btree ("_path");
  CREATE INDEX "pages_proc_locale_idx" ON "pages_proc" USING btree ("_locale");
  CREATE INDEX "pages_csshow_order_idx" ON "pages_csshow" USING btree ("_order");
  CREATE INDEX "pages_csshow_parent_id_idx" ON "pages_csshow" USING btree ("_parent_id");
  CREATE INDEX "pages_csshow_path_idx" ON "pages_csshow" USING btree ("_path");
  CREATE INDEX "pages_csshow_locale_idx" ON "pages_csshow" USING btree ("_locale");
  CREATE INDEX "pages_testi_order_idx" ON "pages_testi" USING btree ("_order");
  CREATE INDEX "pages_testi_parent_id_idx" ON "pages_testi" USING btree ("_parent_id");
  CREATE INDEX "pages_testi_path_idx" ON "pages_testi" USING btree ("_path");
  CREATE INDEX "pages_testi_locale_idx" ON "pages_testi" USING btree ("_locale");
  CREATE INDEX "pages_faq_items_order_idx" ON "pages_faq_items" USING btree ("_order");
  CREATE INDEX "pages_faq_items_parent_id_idx" ON "pages_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_faq_items_locale_idx" ON "pages_faq_items" USING btree ("_locale");
  CREATE INDEX "pages_faq_order_idx" ON "pages_faq" USING btree ("_order");
  CREATE INDEX "pages_faq_parent_id_idx" ON "pages_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_faq_path_idx" ON "pages_faq" USING btree ("_path");
  CREATE INDEX "pages_faq_locale_idx" ON "pages_faq" USING btree ("_locale");
  CREATE INDEX "pages_cta_order_idx" ON "pages_cta" USING btree ("_order");
  CREATE INDEX "pages_cta_parent_id_idx" ON "pages_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_cta_path_idx" ON "pages_cta" USING btree ("_path");
  CREATE INDEX "pages_cta_locale_idx" ON "pages_cta" USING btree ("_locale");
  CREATE INDEX "pages_rel_order_idx" ON "pages_rel" USING btree ("_order");
  CREATE INDEX "pages_rel_parent_id_idx" ON "pages_rel" USING btree ("_parent_id");
  CREATE INDEX "pages_rel_path_idx" ON "pages_rel" USING btree ("_path");
  CREATE INDEX "pages_rel_locale_idx" ON "pages_rel" USING btree ("_locale");
  CREATE INDEX "pages_logos_logos_order_idx" ON "pages_logos_logos" USING btree ("_order");
  CREATE INDEX "pages_logos_logos_parent_id_idx" ON "pages_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_logos_logos_locale_idx" ON "pages_logos_logos" USING btree ("_locale");
  CREATE INDEX "pages_logos_logos_logo_idx" ON "pages_logos_logos" USING btree ("logo_id");
  CREATE INDEX "pages_logos_order_idx" ON "pages_logos" USING btree ("_order");
  CREATE INDEX "pages_logos_parent_id_idx" ON "pages_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_logos_path_idx" ON "pages_logos" USING btree ("_path");
  CREATE INDEX "pages_logos_locale_idx" ON "pages_logos" USING btree ("_locale");
  CREATE INDEX "pages_modx_order_idx" ON "pages_modx" USING btree ("_order");
  CREATE INDEX "pages_modx_parent_id_idx" ON "pages_modx" USING btree ("_parent_id");
  CREATE INDEX "pages_modx_path_idx" ON "pages_modx" USING btree ("_path");
  CREATE INDEX "pages_modx_locale_idx" ON "pages_modx" USING btree ("_locale");
  CREATE INDEX "pages_cmp_columns_order_idx" ON "pages_cmp_columns" USING btree ("_order");
  CREATE INDEX "pages_cmp_columns_parent_id_idx" ON "pages_cmp_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_cmp_columns_locale_idx" ON "pages_cmp_columns" USING btree ("_locale");
  CREATE INDEX "pages_cmp_rows_cells_order_idx" ON "pages_cmp_rows_cells" USING btree ("_order");
  CREATE INDEX "pages_cmp_rows_cells_parent_id_idx" ON "pages_cmp_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "pages_cmp_rows_cells_locale_idx" ON "pages_cmp_rows_cells" USING btree ("_locale");
  CREATE INDEX "pages_cmp_rows_order_idx" ON "pages_cmp_rows" USING btree ("_order");
  CREATE INDEX "pages_cmp_rows_parent_id_idx" ON "pages_cmp_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_cmp_rows_locale_idx" ON "pages_cmp_rows" USING btree ("_locale");
  CREATE INDEX "pages_cmp_order_idx" ON "pages_cmp" USING btree ("_order");
  CREATE INDEX "pages_cmp_parent_id_idx" ON "pages_cmp" USING btree ("_parent_id");
  CREATE INDEX "pages_cmp_path_idx" ON "pages_cmp" USING btree ("_path");
  CREATE INDEX "pages_cmp_locale_idx" ON "pages_cmp" USING btree ("_locale");
  CREATE INDEX "pages_content_placeholders_order_idx" ON "pages_content_placeholders" USING btree ("_order");
  CREATE INDEX "pages_content_placeholders_parent_id_idx" ON "pages_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "pages_seo_seo_image_idx" ON "pages" USING btree ("seo_image_id");
  CREATE INDEX "pages_created_by_idx" ON "pages" USING btree ("created_by_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_locale_idx" ON "pages_rels" USING btree ("locale");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id","locale");
  CREATE INDEX "pages_rels_services_id_idx" ON "pages_rels" USING btree ("services_id","locale");
  CREATE INDEX "pages_rels_platforms_id_idx" ON "pages_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "pages_rels_odoo_services_id_idx" ON "pages_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "pages_rels_real_estate_modules_id_idx" ON "pages_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "pages_rels_industries_id_idx" ON "pages_rels" USING btree ("industries_id","locale");
  CREATE INDEX "pages_rels_case_studies_id_idx" ON "pages_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "pages_rels_articles_id_idx" ON "pages_rels" USING btree ("articles_id","locale");
  CREATE INDEX "__pages_v_coll_v_order_idx" ON "__pages_v_coll_v" USING btree ("_order");
  CREATE INDEX "__pages_v_coll_v_parent_id_idx" ON "__pages_v_coll_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_coll_v_path_idx" ON "__pages_v_coll_v" USING btree ("_path");
  CREATE INDEX "__pages_v_coll_v_locale_idx" ON "__pages_v_coll_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_hero_v_order_idx" ON "__pages_v_hero_v" USING btree ("_order");
  CREATE INDEX "__pages_v_hero_v_parent_id_idx" ON "__pages_v_hero_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_hero_v_path_idx" ON "__pages_v_hero_v" USING btree ("_path");
  CREATE INDEX "__pages_v_hero_v_locale_idx" ON "__pages_v_hero_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_hero_v_image_idx" ON "__pages_v_hero_v" USING btree ("image_id");
  CREATE INDEX "__pages_v_rtxt_v_order_idx" ON "__pages_v_rtxt_v" USING btree ("_order");
  CREATE INDEX "__pages_v_rtxt_v_parent_id_idx" ON "__pages_v_rtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_rtxt_v_path_idx" ON "__pages_v_rtxt_v" USING btree ("_path");
  CREATE INDEX "__pages_v_rtxt_v_locale_idx" ON "__pages_v_rtxt_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_imgtxt_v_order_idx" ON "__pages_v_imgtxt_v" USING btree ("_order");
  CREATE INDEX "__pages_v_imgtxt_v_parent_id_idx" ON "__pages_v_imgtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_imgtxt_v_path_idx" ON "__pages_v_imgtxt_v" USING btree ("_path");
  CREATE INDEX "__pages_v_imgtxt_v_locale_idx" ON "__pages_v_imgtxt_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_imgtxt_v_image_idx" ON "__pages_v_imgtxt_v" USING btree ("image_id");
  CREATE INDEX "__pages_v_fimg_v_order_idx" ON "__pages_v_fimg_v" USING btree ("_order");
  CREATE INDEX "__pages_v_fimg_v_parent_id_idx" ON "__pages_v_fimg_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_fimg_v_path_idx" ON "__pages_v_fimg_v" USING btree ("_path");
  CREATE INDEX "__pages_v_fimg_v_locale_idx" ON "__pages_v_fimg_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_fimg_v_image_idx" ON "__pages_v_fimg_v" USING btree ("image_id");
  CREATE INDEX "__pages_v_video_v_order_idx" ON "__pages_v_video_v" USING btree ("_order");
  CREATE INDEX "__pages_v_video_v_parent_id_idx" ON "__pages_v_video_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_video_v_path_idx" ON "__pages_v_video_v" USING btree ("_path");
  CREATE INDEX "__pages_v_video_v_locale_idx" ON "__pages_v_video_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_video_v_file_idx" ON "__pages_v_video_v" USING btree ("file_id");
  CREATE INDEX "__pages_v_video_v_poster_idx" ON "__pages_v_video_v" USING btree ("poster_id");
  CREATE INDEX "__pages_v_scene_v_steps_order_idx" ON "__pages_v_scene_v_steps" USING btree ("_order");
  CREATE INDEX "__pages_v_scene_v_steps_parent_id_idx" ON "__pages_v_scene_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_scene_v_steps_locale_idx" ON "__pages_v_scene_v_steps" USING btree ("_locale");
  CREATE INDEX "__pages_v_scene_v_order_idx" ON "__pages_v_scene_v" USING btree ("_order");
  CREATE INDEX "__pages_v_scene_v_parent_id_idx" ON "__pages_v_scene_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_scene_v_path_idx" ON "__pages_v_scene_v" USING btree ("_path");
  CREATE INDEX "__pages_v_scene_v_locale_idx" ON "__pages_v_scene_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_scene_v_poster_idx" ON "__pages_v_scene_v" USING btree ("poster_id");
  CREATE INDEX "__pages_v_feat_v_items_order_idx" ON "__pages_v_feat_v_items" USING btree ("_order");
  CREATE INDEX "__pages_v_feat_v_items_parent_id_idx" ON "__pages_v_feat_v_items" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_feat_v_items_locale_idx" ON "__pages_v_feat_v_items" USING btree ("_locale");
  CREATE INDEX "__pages_v_feat_v_order_idx" ON "__pages_v_feat_v" USING btree ("_order");
  CREATE INDEX "__pages_v_feat_v_parent_id_idx" ON "__pages_v_feat_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_feat_v_path_idx" ON "__pages_v_feat_v" USING btree ("_path");
  CREATE INDEX "__pages_v_feat_v_locale_idx" ON "__pages_v_feat_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_stats_v_items_order_idx" ON "__pages_v_stats_v_items" USING btree ("_order");
  CREATE INDEX "__pages_v_stats_v_items_parent_id_idx" ON "__pages_v_stats_v_items" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_stats_v_items_locale_idx" ON "__pages_v_stats_v_items" USING btree ("_locale");
  CREATE INDEX "__pages_v_stats_v_order_idx" ON "__pages_v_stats_v" USING btree ("_order");
  CREATE INDEX "__pages_v_stats_v_parent_id_idx" ON "__pages_v_stats_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_stats_v_path_idx" ON "__pages_v_stats_v" USING btree ("_path");
  CREATE INDEX "__pages_v_stats_v_locale_idx" ON "__pages_v_stats_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_proc_v_steps_order_idx" ON "__pages_v_proc_v_steps" USING btree ("_order");
  CREATE INDEX "__pages_v_proc_v_steps_parent_id_idx" ON "__pages_v_proc_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_proc_v_steps_locale_idx" ON "__pages_v_proc_v_steps" USING btree ("_locale");
  CREATE INDEX "__pages_v_proc_v_order_idx" ON "__pages_v_proc_v" USING btree ("_order");
  CREATE INDEX "__pages_v_proc_v_parent_id_idx" ON "__pages_v_proc_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_proc_v_path_idx" ON "__pages_v_proc_v" USING btree ("_path");
  CREATE INDEX "__pages_v_proc_v_locale_idx" ON "__pages_v_proc_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_csshow_v_order_idx" ON "__pages_v_csshow_v" USING btree ("_order");
  CREATE INDEX "__pages_v_csshow_v_parent_id_idx" ON "__pages_v_csshow_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_csshow_v_path_idx" ON "__pages_v_csshow_v" USING btree ("_path");
  CREATE INDEX "__pages_v_csshow_v_locale_idx" ON "__pages_v_csshow_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_testi_v_order_idx" ON "__pages_v_testi_v" USING btree ("_order");
  CREATE INDEX "__pages_v_testi_v_parent_id_idx" ON "__pages_v_testi_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_testi_v_path_idx" ON "__pages_v_testi_v" USING btree ("_path");
  CREATE INDEX "__pages_v_testi_v_locale_idx" ON "__pages_v_testi_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_faq_v_items_order_idx" ON "__pages_v_faq_v_items" USING btree ("_order");
  CREATE INDEX "__pages_v_faq_v_items_parent_id_idx" ON "__pages_v_faq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_faq_v_items_locale_idx" ON "__pages_v_faq_v_items" USING btree ("_locale");
  CREATE INDEX "__pages_v_faq_v_order_idx" ON "__pages_v_faq_v" USING btree ("_order");
  CREATE INDEX "__pages_v_faq_v_parent_id_idx" ON "__pages_v_faq_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_faq_v_path_idx" ON "__pages_v_faq_v" USING btree ("_path");
  CREATE INDEX "__pages_v_faq_v_locale_idx" ON "__pages_v_faq_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_cta_v_order_idx" ON "__pages_v_cta_v" USING btree ("_order");
  CREATE INDEX "__pages_v_cta_v_parent_id_idx" ON "__pages_v_cta_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_cta_v_path_idx" ON "__pages_v_cta_v" USING btree ("_path");
  CREATE INDEX "__pages_v_cta_v_locale_idx" ON "__pages_v_cta_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_rel_v_order_idx" ON "__pages_v_rel_v" USING btree ("_order");
  CREATE INDEX "__pages_v_rel_v_parent_id_idx" ON "__pages_v_rel_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_rel_v_path_idx" ON "__pages_v_rel_v" USING btree ("_path");
  CREATE INDEX "__pages_v_rel_v_locale_idx" ON "__pages_v_rel_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_logos_v_logos_order_idx" ON "__pages_v_logos_v_logos" USING btree ("_order");
  CREATE INDEX "__pages_v_logos_v_logos_parent_id_idx" ON "__pages_v_logos_v_logos" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_logos_v_logos_locale_idx" ON "__pages_v_logos_v_logos" USING btree ("_locale");
  CREATE INDEX "__pages_v_logos_v_logos_logo_idx" ON "__pages_v_logos_v_logos" USING btree ("logo_id");
  CREATE INDEX "__pages_v_logos_v_order_idx" ON "__pages_v_logos_v" USING btree ("_order");
  CREATE INDEX "__pages_v_logos_v_parent_id_idx" ON "__pages_v_logos_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_logos_v_path_idx" ON "__pages_v_logos_v" USING btree ("_path");
  CREATE INDEX "__pages_v_logos_v_locale_idx" ON "__pages_v_logos_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_modx_v_order_idx" ON "__pages_v_modx_v" USING btree ("_order");
  CREATE INDEX "__pages_v_modx_v_parent_id_idx" ON "__pages_v_modx_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_modx_v_path_idx" ON "__pages_v_modx_v" USING btree ("_path");
  CREATE INDEX "__pages_v_modx_v_locale_idx" ON "__pages_v_modx_v" USING btree ("_locale");
  CREATE INDEX "__pages_v_cmp_v_columns_order_idx" ON "__pages_v_cmp_v_columns" USING btree ("_order");
  CREATE INDEX "__pages_v_cmp_v_columns_parent_id_idx" ON "__pages_v_cmp_v_columns" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_cmp_v_columns_locale_idx" ON "__pages_v_cmp_v_columns" USING btree ("_locale");
  CREATE INDEX "__pages_v_cmp_v_rows_cells_order_idx" ON "__pages_v_cmp_v_rows_cells" USING btree ("_order");
  CREATE INDEX "__pages_v_cmp_v_rows_cells_parent_id_idx" ON "__pages_v_cmp_v_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_cmp_v_rows_cells_locale_idx" ON "__pages_v_cmp_v_rows_cells" USING btree ("_locale");
  CREATE INDEX "__pages_v_cmp_v_rows_order_idx" ON "__pages_v_cmp_v_rows" USING btree ("_order");
  CREATE INDEX "__pages_v_cmp_v_rows_parent_id_idx" ON "__pages_v_cmp_v_rows" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_cmp_v_rows_locale_idx" ON "__pages_v_cmp_v_rows" USING btree ("_locale");
  CREATE INDEX "__pages_v_cmp_v_order_idx" ON "__pages_v_cmp_v" USING btree ("_order");
  CREATE INDEX "__pages_v_cmp_v_parent_id_idx" ON "__pages_v_cmp_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_cmp_v_path_idx" ON "__pages_v_cmp_v" USING btree ("_path");
  CREATE INDEX "__pages_v_cmp_v_locale_idx" ON "__pages_v_cmp_v" USING btree ("_locale");
  CREATE INDEX "_pages_v_version_content_placeholders_order_idx" ON "_pages_v_version_content_placeholders" USING btree ("_order");
  CREATE INDEX "_pages_v_version_content_placeholders_parent_id_idx" ON "_pages_v_version_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_seo_version_seo_image_idx" ON "_pages_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_pages_v_version_version_created_by_idx" ON "_pages_v" USING btree ("version_created_by_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_locale_idx" ON "_pages_v_rels" USING btree ("locale");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id","locale");
  CREATE INDEX "_pages_v_rels_services_id_idx" ON "_pages_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_pages_v_rels_platforms_id_idx" ON "_pages_v_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "_pages_v_rels_odoo_services_id_idx" ON "_pages_v_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "_pages_v_rels_real_estate_modules_id_idx" ON "_pages_v_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "_pages_v_rels_industries_id_idx" ON "_pages_v_rels" USING btree ("industries_id","locale");
  CREATE INDEX "_pages_v_rels_case_studies_id_idx" ON "_pages_v_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "_pages_v_rels_articles_id_idx" ON "_pages_v_rels" USING btree ("articles_id","locale");
  CREATE INDEX "services_audience_order_idx" ON "services_audience" USING btree ("_order");
  CREATE INDEX "services_audience_parent_id_idx" ON "services_audience" USING btree ("_parent_id");
  CREATE INDEX "services_audience_locale_idx" ON "services_audience" USING btree ("_locale");
  CREATE INDEX "services_problems_order_idx" ON "services_problems" USING btree ("_order");
  CREATE INDEX "services_problems_parent_id_idx" ON "services_problems" USING btree ("_parent_id");
  CREATE INDEX "services_problems_locale_idx" ON "services_problems" USING btree ("_locale");
  CREATE INDEX "services_deliverables_order_idx" ON "services_deliverables" USING btree ("_order");
  CREATE INDEX "services_deliverables_parent_id_idx" ON "services_deliverables" USING btree ("_parent_id");
  CREATE INDEX "services_deliverables_locale_idx" ON "services_deliverables" USING btree ("_locale");
  CREATE INDEX "services_process_order_idx" ON "services_process" USING btree ("_order");
  CREATE INDEX "services_process_parent_id_idx" ON "services_process" USING btree ("_parent_id");
  CREATE INDEX "services_process_locale_idx" ON "services_process" USING btree ("_locale");
  CREATE INDEX "services_faqs_order_idx" ON "services_faqs" USING btree ("_order");
  CREATE INDEX "services_faqs_parent_id_idx" ON "services_faqs" USING btree ("_parent_id");
  CREATE INDEX "services_faqs_locale_idx" ON "services_faqs" USING btree ("_locale");
  CREATE INDEX "services_coll_order_idx" ON "services_coll" USING btree ("_order");
  CREATE INDEX "services_coll_parent_id_idx" ON "services_coll" USING btree ("_parent_id");
  CREATE INDEX "services_coll_path_idx" ON "services_coll" USING btree ("_path");
  CREATE INDEX "services_coll_locale_idx" ON "services_coll" USING btree ("_locale");
  CREATE INDEX "services_hero_order_idx" ON "services_hero" USING btree ("_order");
  CREATE INDEX "services_hero_parent_id_idx" ON "services_hero" USING btree ("_parent_id");
  CREATE INDEX "services_hero_path_idx" ON "services_hero" USING btree ("_path");
  CREATE INDEX "services_hero_locale_idx" ON "services_hero" USING btree ("_locale");
  CREATE INDEX "services_hero_image_idx" ON "services_hero" USING btree ("image_id");
  CREATE INDEX "services_rtxt_order_idx" ON "services_rtxt" USING btree ("_order");
  CREATE INDEX "services_rtxt_parent_id_idx" ON "services_rtxt" USING btree ("_parent_id");
  CREATE INDEX "services_rtxt_path_idx" ON "services_rtxt" USING btree ("_path");
  CREATE INDEX "services_rtxt_locale_idx" ON "services_rtxt" USING btree ("_locale");
  CREATE INDEX "services_imgtxt_order_idx" ON "services_imgtxt" USING btree ("_order");
  CREATE INDEX "services_imgtxt_parent_id_idx" ON "services_imgtxt" USING btree ("_parent_id");
  CREATE INDEX "services_imgtxt_path_idx" ON "services_imgtxt" USING btree ("_path");
  CREATE INDEX "services_imgtxt_locale_idx" ON "services_imgtxt" USING btree ("_locale");
  CREATE INDEX "services_imgtxt_image_idx" ON "services_imgtxt" USING btree ("image_id");
  CREATE INDEX "services_fimg_order_idx" ON "services_fimg" USING btree ("_order");
  CREATE INDEX "services_fimg_parent_id_idx" ON "services_fimg" USING btree ("_parent_id");
  CREATE INDEX "services_fimg_path_idx" ON "services_fimg" USING btree ("_path");
  CREATE INDEX "services_fimg_locale_idx" ON "services_fimg" USING btree ("_locale");
  CREATE INDEX "services_fimg_image_idx" ON "services_fimg" USING btree ("image_id");
  CREATE INDEX "services_video_order_idx" ON "services_video" USING btree ("_order");
  CREATE INDEX "services_video_parent_id_idx" ON "services_video" USING btree ("_parent_id");
  CREATE INDEX "services_video_path_idx" ON "services_video" USING btree ("_path");
  CREATE INDEX "services_video_locale_idx" ON "services_video" USING btree ("_locale");
  CREATE INDEX "services_video_file_idx" ON "services_video" USING btree ("file_id");
  CREATE INDEX "services_video_poster_idx" ON "services_video" USING btree ("poster_id");
  CREATE INDEX "services_scene_steps_order_idx" ON "services_scene_steps" USING btree ("_order");
  CREATE INDEX "services_scene_steps_parent_id_idx" ON "services_scene_steps" USING btree ("_parent_id");
  CREATE INDEX "services_scene_steps_locale_idx" ON "services_scene_steps" USING btree ("_locale");
  CREATE INDEX "services_scene_order_idx" ON "services_scene" USING btree ("_order");
  CREATE INDEX "services_scene_parent_id_idx" ON "services_scene" USING btree ("_parent_id");
  CREATE INDEX "services_scene_path_idx" ON "services_scene" USING btree ("_path");
  CREATE INDEX "services_scene_locale_idx" ON "services_scene" USING btree ("_locale");
  CREATE INDEX "services_scene_poster_idx" ON "services_scene" USING btree ("poster_id");
  CREATE INDEX "services_feat_items_order_idx" ON "services_feat_items" USING btree ("_order");
  CREATE INDEX "services_feat_items_parent_id_idx" ON "services_feat_items" USING btree ("_parent_id");
  CREATE INDEX "services_feat_items_locale_idx" ON "services_feat_items" USING btree ("_locale");
  CREATE INDEX "services_feat_order_idx" ON "services_feat" USING btree ("_order");
  CREATE INDEX "services_feat_parent_id_idx" ON "services_feat" USING btree ("_parent_id");
  CREATE INDEX "services_feat_path_idx" ON "services_feat" USING btree ("_path");
  CREATE INDEX "services_feat_locale_idx" ON "services_feat" USING btree ("_locale");
  CREATE INDEX "services_stats_items_order_idx" ON "services_stats_items" USING btree ("_order");
  CREATE INDEX "services_stats_items_parent_id_idx" ON "services_stats_items" USING btree ("_parent_id");
  CREATE INDEX "services_stats_items_locale_idx" ON "services_stats_items" USING btree ("_locale");
  CREATE INDEX "services_stats_order_idx" ON "services_stats" USING btree ("_order");
  CREATE INDEX "services_stats_parent_id_idx" ON "services_stats" USING btree ("_parent_id");
  CREATE INDEX "services_stats_path_idx" ON "services_stats" USING btree ("_path");
  CREATE INDEX "services_stats_locale_idx" ON "services_stats" USING btree ("_locale");
  CREATE INDEX "services_proc_steps_order_idx" ON "services_proc_steps" USING btree ("_order");
  CREATE INDEX "services_proc_steps_parent_id_idx" ON "services_proc_steps" USING btree ("_parent_id");
  CREATE INDEX "services_proc_steps_locale_idx" ON "services_proc_steps" USING btree ("_locale");
  CREATE INDEX "services_proc_order_idx" ON "services_proc" USING btree ("_order");
  CREATE INDEX "services_proc_parent_id_idx" ON "services_proc" USING btree ("_parent_id");
  CREATE INDEX "services_proc_path_idx" ON "services_proc" USING btree ("_path");
  CREATE INDEX "services_proc_locale_idx" ON "services_proc" USING btree ("_locale");
  CREATE INDEX "services_csshow_order_idx" ON "services_csshow" USING btree ("_order");
  CREATE INDEX "services_csshow_parent_id_idx" ON "services_csshow" USING btree ("_parent_id");
  CREATE INDEX "services_csshow_path_idx" ON "services_csshow" USING btree ("_path");
  CREATE INDEX "services_csshow_locale_idx" ON "services_csshow" USING btree ("_locale");
  CREATE INDEX "services_testi_order_idx" ON "services_testi" USING btree ("_order");
  CREATE INDEX "services_testi_parent_id_idx" ON "services_testi" USING btree ("_parent_id");
  CREATE INDEX "services_testi_path_idx" ON "services_testi" USING btree ("_path");
  CREATE INDEX "services_testi_locale_idx" ON "services_testi" USING btree ("_locale");
  CREATE INDEX "services_faq_items_order_idx" ON "services_faq_items" USING btree ("_order");
  CREATE INDEX "services_faq_items_parent_id_idx" ON "services_faq_items" USING btree ("_parent_id");
  CREATE INDEX "services_faq_items_locale_idx" ON "services_faq_items" USING btree ("_locale");
  CREATE INDEX "services_faq_order_idx" ON "services_faq" USING btree ("_order");
  CREATE INDEX "services_faq_parent_id_idx" ON "services_faq" USING btree ("_parent_id");
  CREATE INDEX "services_faq_path_idx" ON "services_faq" USING btree ("_path");
  CREATE INDEX "services_faq_locale_idx" ON "services_faq" USING btree ("_locale");
  CREATE INDEX "services_cta_order_idx" ON "services_cta" USING btree ("_order");
  CREATE INDEX "services_cta_parent_id_idx" ON "services_cta" USING btree ("_parent_id");
  CREATE INDEX "services_cta_path_idx" ON "services_cta" USING btree ("_path");
  CREATE INDEX "services_cta_locale_idx" ON "services_cta" USING btree ("_locale");
  CREATE INDEX "services_rel_order_idx" ON "services_rel" USING btree ("_order");
  CREATE INDEX "services_rel_parent_id_idx" ON "services_rel" USING btree ("_parent_id");
  CREATE INDEX "services_rel_path_idx" ON "services_rel" USING btree ("_path");
  CREATE INDEX "services_rel_locale_idx" ON "services_rel" USING btree ("_locale");
  CREATE INDEX "services_logos_logos_order_idx" ON "services_logos_logos" USING btree ("_order");
  CREATE INDEX "services_logos_logos_parent_id_idx" ON "services_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "services_logos_logos_locale_idx" ON "services_logos_logos" USING btree ("_locale");
  CREATE INDEX "services_logos_logos_logo_idx" ON "services_logos_logos" USING btree ("logo_id");
  CREATE INDEX "services_logos_order_idx" ON "services_logos" USING btree ("_order");
  CREATE INDEX "services_logos_parent_id_idx" ON "services_logos" USING btree ("_parent_id");
  CREATE INDEX "services_logos_path_idx" ON "services_logos" USING btree ("_path");
  CREATE INDEX "services_logos_locale_idx" ON "services_logos" USING btree ("_locale");
  CREATE INDEX "services_modx_order_idx" ON "services_modx" USING btree ("_order");
  CREATE INDEX "services_modx_parent_id_idx" ON "services_modx" USING btree ("_parent_id");
  CREATE INDEX "services_modx_path_idx" ON "services_modx" USING btree ("_path");
  CREATE INDEX "services_modx_locale_idx" ON "services_modx" USING btree ("_locale");
  CREATE INDEX "services_cmp_columns_order_idx" ON "services_cmp_columns" USING btree ("_order");
  CREATE INDEX "services_cmp_columns_parent_id_idx" ON "services_cmp_columns" USING btree ("_parent_id");
  CREATE INDEX "services_cmp_columns_locale_idx" ON "services_cmp_columns" USING btree ("_locale");
  CREATE INDEX "services_cmp_rows_cells_order_idx" ON "services_cmp_rows_cells" USING btree ("_order");
  CREATE INDEX "services_cmp_rows_cells_parent_id_idx" ON "services_cmp_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "services_cmp_rows_cells_locale_idx" ON "services_cmp_rows_cells" USING btree ("_locale");
  CREATE INDEX "services_cmp_rows_order_idx" ON "services_cmp_rows" USING btree ("_order");
  CREATE INDEX "services_cmp_rows_parent_id_idx" ON "services_cmp_rows" USING btree ("_parent_id");
  CREATE INDEX "services_cmp_rows_locale_idx" ON "services_cmp_rows" USING btree ("_locale");
  CREATE INDEX "services_cmp_order_idx" ON "services_cmp" USING btree ("_order");
  CREATE INDEX "services_cmp_parent_id_idx" ON "services_cmp" USING btree ("_parent_id");
  CREATE INDEX "services_cmp_path_idx" ON "services_cmp" USING btree ("_path");
  CREATE INDEX "services_cmp_locale_idx" ON "services_cmp" USING btree ("_locale");
  CREATE INDEX "services_content_placeholders_order_idx" ON "services_content_placeholders" USING btree ("_order");
  CREATE INDEX "services_content_placeholders_parent_id_idx" ON "services_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "services_seo_seo_image_idx" ON "services" USING btree ("seo_image_id");
  CREATE INDEX "services_created_by_idx" ON "services" USING btree ("created_by_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "services_locales_locale_parent_id_unique" ON "services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_locales_parent_id_idx" ON "services_locales" USING btree ("_parent_id");
  CREATE INDEX "services_rels_order_idx" ON "services_rels" USING btree ("order");
  CREATE INDEX "services_rels_parent_idx" ON "services_rels" USING btree ("parent_id");
  CREATE INDEX "services_rels_path_idx" ON "services_rels" USING btree ("path");
  CREATE INDEX "services_rels_locale_idx" ON "services_rels" USING btree ("locale");
  CREATE INDEX "services_rels_pages_id_idx" ON "services_rels" USING btree ("pages_id","locale");
  CREATE INDEX "services_rels_services_id_idx" ON "services_rels" USING btree ("services_id","locale");
  CREATE INDEX "services_rels_platforms_id_idx" ON "services_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "services_rels_odoo_services_id_idx" ON "services_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "services_rels_real_estate_modules_id_idx" ON "services_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "services_rels_industries_id_idx" ON "services_rels" USING btree ("industries_id","locale");
  CREATE INDEX "services_rels_case_studies_id_idx" ON "services_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "services_rels_articles_id_idx" ON "services_rels" USING btree ("articles_id","locale");
  CREATE INDEX "_services_v_version_audience_order_idx" ON "_services_v_version_audience" USING btree ("_order");
  CREATE INDEX "_services_v_version_audience_parent_id_idx" ON "_services_v_version_audience" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_audience_locale_idx" ON "_services_v_version_audience" USING btree ("_locale");
  CREATE INDEX "_services_v_version_problems_order_idx" ON "_services_v_version_problems" USING btree ("_order");
  CREATE INDEX "_services_v_version_problems_parent_id_idx" ON "_services_v_version_problems" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_problems_locale_idx" ON "_services_v_version_problems" USING btree ("_locale");
  CREATE INDEX "_services_v_version_deliverables_order_idx" ON "_services_v_version_deliverables" USING btree ("_order");
  CREATE INDEX "_services_v_version_deliverables_parent_id_idx" ON "_services_v_version_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_deliverables_locale_idx" ON "_services_v_version_deliverables" USING btree ("_locale");
  CREATE INDEX "_services_v_version_process_order_idx" ON "_services_v_version_process" USING btree ("_order");
  CREATE INDEX "_services_v_version_process_parent_id_idx" ON "_services_v_version_process" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_process_locale_idx" ON "_services_v_version_process" USING btree ("_locale");
  CREATE INDEX "_services_v_version_faqs_order_idx" ON "_services_v_version_faqs" USING btree ("_order");
  CREATE INDEX "_services_v_version_faqs_parent_id_idx" ON "_services_v_version_faqs" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_faqs_locale_idx" ON "_services_v_version_faqs" USING btree ("_locale");
  CREATE INDEX "__services_v_coll_v_order_idx" ON "__services_v_coll_v" USING btree ("_order");
  CREATE INDEX "__services_v_coll_v_parent_id_idx" ON "__services_v_coll_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_coll_v_path_idx" ON "__services_v_coll_v" USING btree ("_path");
  CREATE INDEX "__services_v_coll_v_locale_idx" ON "__services_v_coll_v" USING btree ("_locale");
  CREATE INDEX "__services_v_hero_v_order_idx" ON "__services_v_hero_v" USING btree ("_order");
  CREATE INDEX "__services_v_hero_v_parent_id_idx" ON "__services_v_hero_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_hero_v_path_idx" ON "__services_v_hero_v" USING btree ("_path");
  CREATE INDEX "__services_v_hero_v_locale_idx" ON "__services_v_hero_v" USING btree ("_locale");
  CREATE INDEX "__services_v_hero_v_image_idx" ON "__services_v_hero_v" USING btree ("image_id");
  CREATE INDEX "__services_v_rtxt_v_order_idx" ON "__services_v_rtxt_v" USING btree ("_order");
  CREATE INDEX "__services_v_rtxt_v_parent_id_idx" ON "__services_v_rtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_rtxt_v_path_idx" ON "__services_v_rtxt_v" USING btree ("_path");
  CREATE INDEX "__services_v_rtxt_v_locale_idx" ON "__services_v_rtxt_v" USING btree ("_locale");
  CREATE INDEX "__services_v_imgtxt_v_order_idx" ON "__services_v_imgtxt_v" USING btree ("_order");
  CREATE INDEX "__services_v_imgtxt_v_parent_id_idx" ON "__services_v_imgtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_imgtxt_v_path_idx" ON "__services_v_imgtxt_v" USING btree ("_path");
  CREATE INDEX "__services_v_imgtxt_v_locale_idx" ON "__services_v_imgtxt_v" USING btree ("_locale");
  CREATE INDEX "__services_v_imgtxt_v_image_idx" ON "__services_v_imgtxt_v" USING btree ("image_id");
  CREATE INDEX "__services_v_fimg_v_order_idx" ON "__services_v_fimg_v" USING btree ("_order");
  CREATE INDEX "__services_v_fimg_v_parent_id_idx" ON "__services_v_fimg_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_fimg_v_path_idx" ON "__services_v_fimg_v" USING btree ("_path");
  CREATE INDEX "__services_v_fimg_v_locale_idx" ON "__services_v_fimg_v" USING btree ("_locale");
  CREATE INDEX "__services_v_fimg_v_image_idx" ON "__services_v_fimg_v" USING btree ("image_id");
  CREATE INDEX "__services_v_video_v_order_idx" ON "__services_v_video_v" USING btree ("_order");
  CREATE INDEX "__services_v_video_v_parent_id_idx" ON "__services_v_video_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_video_v_path_idx" ON "__services_v_video_v" USING btree ("_path");
  CREATE INDEX "__services_v_video_v_locale_idx" ON "__services_v_video_v" USING btree ("_locale");
  CREATE INDEX "__services_v_video_v_file_idx" ON "__services_v_video_v" USING btree ("file_id");
  CREATE INDEX "__services_v_video_v_poster_idx" ON "__services_v_video_v" USING btree ("poster_id");
  CREATE INDEX "__services_v_scene_v_steps_order_idx" ON "__services_v_scene_v_steps" USING btree ("_order");
  CREATE INDEX "__services_v_scene_v_steps_parent_id_idx" ON "__services_v_scene_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__services_v_scene_v_steps_locale_idx" ON "__services_v_scene_v_steps" USING btree ("_locale");
  CREATE INDEX "__services_v_scene_v_order_idx" ON "__services_v_scene_v" USING btree ("_order");
  CREATE INDEX "__services_v_scene_v_parent_id_idx" ON "__services_v_scene_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_scene_v_path_idx" ON "__services_v_scene_v" USING btree ("_path");
  CREATE INDEX "__services_v_scene_v_locale_idx" ON "__services_v_scene_v" USING btree ("_locale");
  CREATE INDEX "__services_v_scene_v_poster_idx" ON "__services_v_scene_v" USING btree ("poster_id");
  CREATE INDEX "__services_v_feat_v_items_order_idx" ON "__services_v_feat_v_items" USING btree ("_order");
  CREATE INDEX "__services_v_feat_v_items_parent_id_idx" ON "__services_v_feat_v_items" USING btree ("_parent_id");
  CREATE INDEX "__services_v_feat_v_items_locale_idx" ON "__services_v_feat_v_items" USING btree ("_locale");
  CREATE INDEX "__services_v_feat_v_order_idx" ON "__services_v_feat_v" USING btree ("_order");
  CREATE INDEX "__services_v_feat_v_parent_id_idx" ON "__services_v_feat_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_feat_v_path_idx" ON "__services_v_feat_v" USING btree ("_path");
  CREATE INDEX "__services_v_feat_v_locale_idx" ON "__services_v_feat_v" USING btree ("_locale");
  CREATE INDEX "__services_v_stats_v_items_order_idx" ON "__services_v_stats_v_items" USING btree ("_order");
  CREATE INDEX "__services_v_stats_v_items_parent_id_idx" ON "__services_v_stats_v_items" USING btree ("_parent_id");
  CREATE INDEX "__services_v_stats_v_items_locale_idx" ON "__services_v_stats_v_items" USING btree ("_locale");
  CREATE INDEX "__services_v_stats_v_order_idx" ON "__services_v_stats_v" USING btree ("_order");
  CREATE INDEX "__services_v_stats_v_parent_id_idx" ON "__services_v_stats_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_stats_v_path_idx" ON "__services_v_stats_v" USING btree ("_path");
  CREATE INDEX "__services_v_stats_v_locale_idx" ON "__services_v_stats_v" USING btree ("_locale");
  CREATE INDEX "__services_v_proc_v_steps_order_idx" ON "__services_v_proc_v_steps" USING btree ("_order");
  CREATE INDEX "__services_v_proc_v_steps_parent_id_idx" ON "__services_v_proc_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__services_v_proc_v_steps_locale_idx" ON "__services_v_proc_v_steps" USING btree ("_locale");
  CREATE INDEX "__services_v_proc_v_order_idx" ON "__services_v_proc_v" USING btree ("_order");
  CREATE INDEX "__services_v_proc_v_parent_id_idx" ON "__services_v_proc_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_proc_v_path_idx" ON "__services_v_proc_v" USING btree ("_path");
  CREATE INDEX "__services_v_proc_v_locale_idx" ON "__services_v_proc_v" USING btree ("_locale");
  CREATE INDEX "__services_v_csshow_v_order_idx" ON "__services_v_csshow_v" USING btree ("_order");
  CREATE INDEX "__services_v_csshow_v_parent_id_idx" ON "__services_v_csshow_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_csshow_v_path_idx" ON "__services_v_csshow_v" USING btree ("_path");
  CREATE INDEX "__services_v_csshow_v_locale_idx" ON "__services_v_csshow_v" USING btree ("_locale");
  CREATE INDEX "__services_v_testi_v_order_idx" ON "__services_v_testi_v" USING btree ("_order");
  CREATE INDEX "__services_v_testi_v_parent_id_idx" ON "__services_v_testi_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_testi_v_path_idx" ON "__services_v_testi_v" USING btree ("_path");
  CREATE INDEX "__services_v_testi_v_locale_idx" ON "__services_v_testi_v" USING btree ("_locale");
  CREATE INDEX "__services_v_faq_v_items_order_idx" ON "__services_v_faq_v_items" USING btree ("_order");
  CREATE INDEX "__services_v_faq_v_items_parent_id_idx" ON "__services_v_faq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__services_v_faq_v_items_locale_idx" ON "__services_v_faq_v_items" USING btree ("_locale");
  CREATE INDEX "__services_v_faq_v_order_idx" ON "__services_v_faq_v" USING btree ("_order");
  CREATE INDEX "__services_v_faq_v_parent_id_idx" ON "__services_v_faq_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_faq_v_path_idx" ON "__services_v_faq_v" USING btree ("_path");
  CREATE INDEX "__services_v_faq_v_locale_idx" ON "__services_v_faq_v" USING btree ("_locale");
  CREATE INDEX "__services_v_cta_v_order_idx" ON "__services_v_cta_v" USING btree ("_order");
  CREATE INDEX "__services_v_cta_v_parent_id_idx" ON "__services_v_cta_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_cta_v_path_idx" ON "__services_v_cta_v" USING btree ("_path");
  CREATE INDEX "__services_v_cta_v_locale_idx" ON "__services_v_cta_v" USING btree ("_locale");
  CREATE INDEX "__services_v_rel_v_order_idx" ON "__services_v_rel_v" USING btree ("_order");
  CREATE INDEX "__services_v_rel_v_parent_id_idx" ON "__services_v_rel_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_rel_v_path_idx" ON "__services_v_rel_v" USING btree ("_path");
  CREATE INDEX "__services_v_rel_v_locale_idx" ON "__services_v_rel_v" USING btree ("_locale");
  CREATE INDEX "__services_v_logos_v_logos_order_idx" ON "__services_v_logos_v_logos" USING btree ("_order");
  CREATE INDEX "__services_v_logos_v_logos_parent_id_idx" ON "__services_v_logos_v_logos" USING btree ("_parent_id");
  CREATE INDEX "__services_v_logos_v_logos_locale_idx" ON "__services_v_logos_v_logos" USING btree ("_locale");
  CREATE INDEX "__services_v_logos_v_logos_logo_idx" ON "__services_v_logos_v_logos" USING btree ("logo_id");
  CREATE INDEX "__services_v_logos_v_order_idx" ON "__services_v_logos_v" USING btree ("_order");
  CREATE INDEX "__services_v_logos_v_parent_id_idx" ON "__services_v_logos_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_logos_v_path_idx" ON "__services_v_logos_v" USING btree ("_path");
  CREATE INDEX "__services_v_logos_v_locale_idx" ON "__services_v_logos_v" USING btree ("_locale");
  CREATE INDEX "__services_v_modx_v_order_idx" ON "__services_v_modx_v" USING btree ("_order");
  CREATE INDEX "__services_v_modx_v_parent_id_idx" ON "__services_v_modx_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_modx_v_path_idx" ON "__services_v_modx_v" USING btree ("_path");
  CREATE INDEX "__services_v_modx_v_locale_idx" ON "__services_v_modx_v" USING btree ("_locale");
  CREATE INDEX "__services_v_cmp_v_columns_order_idx" ON "__services_v_cmp_v_columns" USING btree ("_order");
  CREATE INDEX "__services_v_cmp_v_columns_parent_id_idx" ON "__services_v_cmp_v_columns" USING btree ("_parent_id");
  CREATE INDEX "__services_v_cmp_v_columns_locale_idx" ON "__services_v_cmp_v_columns" USING btree ("_locale");
  CREATE INDEX "__services_v_cmp_v_rows_cells_order_idx" ON "__services_v_cmp_v_rows_cells" USING btree ("_order");
  CREATE INDEX "__services_v_cmp_v_rows_cells_parent_id_idx" ON "__services_v_cmp_v_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "__services_v_cmp_v_rows_cells_locale_idx" ON "__services_v_cmp_v_rows_cells" USING btree ("_locale");
  CREATE INDEX "__services_v_cmp_v_rows_order_idx" ON "__services_v_cmp_v_rows" USING btree ("_order");
  CREATE INDEX "__services_v_cmp_v_rows_parent_id_idx" ON "__services_v_cmp_v_rows" USING btree ("_parent_id");
  CREATE INDEX "__services_v_cmp_v_rows_locale_idx" ON "__services_v_cmp_v_rows" USING btree ("_locale");
  CREATE INDEX "__services_v_cmp_v_order_idx" ON "__services_v_cmp_v" USING btree ("_order");
  CREATE INDEX "__services_v_cmp_v_parent_id_idx" ON "__services_v_cmp_v" USING btree ("_parent_id");
  CREATE INDEX "__services_v_cmp_v_path_idx" ON "__services_v_cmp_v" USING btree ("_path");
  CREATE INDEX "__services_v_cmp_v_locale_idx" ON "__services_v_cmp_v" USING btree ("_locale");
  CREATE INDEX "_services_v_version_content_placeholders_order_idx" ON "_services_v_version_content_placeholders" USING btree ("_order");
  CREATE INDEX "_services_v_version_content_placeholders_parent_id_idx" ON "_services_v_version_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_seo_version_seo_image_idx" ON "_services_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_services_v_version_version_created_by_idx" ON "_services_v" USING btree ("version_created_by_id");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_snapshot_idx" ON "_services_v" USING btree ("snapshot");
  CREATE INDEX "_services_v_published_locale_idx" ON "_services_v" USING btree ("published_locale");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE INDEX "_services_v_autosave_idx" ON "_services_v" USING btree ("autosave");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_services_v_locales_locale_parent_id_unique" ON "_services_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_locales_parent_id_idx" ON "_services_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_rels_order_idx" ON "_services_v_rels" USING btree ("order");
  CREATE INDEX "_services_v_rels_parent_idx" ON "_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_services_v_rels_path_idx" ON "_services_v_rels" USING btree ("path");
  CREATE INDEX "_services_v_rels_locale_idx" ON "_services_v_rels" USING btree ("locale");
  CREATE INDEX "_services_v_rels_pages_id_idx" ON "_services_v_rels" USING btree ("pages_id","locale");
  CREATE INDEX "_services_v_rels_services_id_idx" ON "_services_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_services_v_rels_platforms_id_idx" ON "_services_v_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "_services_v_rels_odoo_services_id_idx" ON "_services_v_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "_services_v_rels_real_estate_modules_id_idx" ON "_services_v_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "_services_v_rels_industries_id_idx" ON "_services_v_rels" USING btree ("industries_id","locale");
  CREATE INDEX "_services_v_rels_case_studies_id_idx" ON "_services_v_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "_services_v_rels_articles_id_idx" ON "_services_v_rels" USING btree ("articles_id","locale");
  CREATE INDEX "platforms_company_size_order_idx" ON "platforms_company_size" USING btree ("order");
  CREATE INDEX "platforms_company_size_parent_idx" ON "platforms_company_size" USING btree ("parent_id");
  CREATE INDEX "platforms_capabilities_order_idx" ON "platforms_capabilities" USING btree ("_order");
  CREATE INDEX "platforms_capabilities_parent_id_idx" ON "platforms_capabilities" USING btree ("_parent_id");
  CREATE INDEX "platforms_capabilities_locale_idx" ON "platforms_capabilities" USING btree ("_locale");
  CREATE INDEX "platforms_modules_order_idx" ON "platforms_modules" USING btree ("_order");
  CREATE INDEX "platforms_modules_parent_id_idx" ON "platforms_modules" USING btree ("_parent_id");
  CREATE INDEX "platforms_modules_locale_idx" ON "platforms_modules" USING btree ("_locale");
  CREATE INDEX "platforms_integrations_order_idx" ON "platforms_integrations" USING btree ("_order");
  CREATE INDEX "platforms_integrations_parent_id_idx" ON "platforms_integrations" USING btree ("_parent_id");
  CREATE INDEX "platforms_integrations_locale_idx" ON "platforms_integrations" USING btree ("_locale");
  CREATE INDEX "platforms_faqs_order_idx" ON "platforms_faqs" USING btree ("_order");
  CREATE INDEX "platforms_faqs_parent_id_idx" ON "platforms_faqs" USING btree ("_parent_id");
  CREATE INDEX "platforms_faqs_locale_idx" ON "platforms_faqs" USING btree ("_locale");
  CREATE INDEX "platforms_coll_order_idx" ON "platforms_coll" USING btree ("_order");
  CREATE INDEX "platforms_coll_parent_id_idx" ON "platforms_coll" USING btree ("_parent_id");
  CREATE INDEX "platforms_coll_path_idx" ON "platforms_coll" USING btree ("_path");
  CREATE INDEX "platforms_coll_locale_idx" ON "platforms_coll" USING btree ("_locale");
  CREATE INDEX "platforms_hero_order_idx" ON "platforms_hero" USING btree ("_order");
  CREATE INDEX "platforms_hero_parent_id_idx" ON "platforms_hero" USING btree ("_parent_id");
  CREATE INDEX "platforms_hero_path_idx" ON "platforms_hero" USING btree ("_path");
  CREATE INDEX "platforms_hero_locale_idx" ON "platforms_hero" USING btree ("_locale");
  CREATE INDEX "platforms_hero_image_idx" ON "platforms_hero" USING btree ("image_id");
  CREATE INDEX "platforms_rtxt_order_idx" ON "platforms_rtxt" USING btree ("_order");
  CREATE INDEX "platforms_rtxt_parent_id_idx" ON "platforms_rtxt" USING btree ("_parent_id");
  CREATE INDEX "platforms_rtxt_path_idx" ON "platforms_rtxt" USING btree ("_path");
  CREATE INDEX "platforms_rtxt_locale_idx" ON "platforms_rtxt" USING btree ("_locale");
  CREATE INDEX "platforms_imgtxt_order_idx" ON "platforms_imgtxt" USING btree ("_order");
  CREATE INDEX "platforms_imgtxt_parent_id_idx" ON "platforms_imgtxt" USING btree ("_parent_id");
  CREATE INDEX "platforms_imgtxt_path_idx" ON "platforms_imgtxt" USING btree ("_path");
  CREATE INDEX "platforms_imgtxt_locale_idx" ON "platforms_imgtxt" USING btree ("_locale");
  CREATE INDEX "platforms_imgtxt_image_idx" ON "platforms_imgtxt" USING btree ("image_id");
  CREATE INDEX "platforms_fimg_order_idx" ON "platforms_fimg" USING btree ("_order");
  CREATE INDEX "platforms_fimg_parent_id_idx" ON "platforms_fimg" USING btree ("_parent_id");
  CREATE INDEX "platforms_fimg_path_idx" ON "platforms_fimg" USING btree ("_path");
  CREATE INDEX "platforms_fimg_locale_idx" ON "platforms_fimg" USING btree ("_locale");
  CREATE INDEX "platforms_fimg_image_idx" ON "platforms_fimg" USING btree ("image_id");
  CREATE INDEX "platforms_video_order_idx" ON "platforms_video" USING btree ("_order");
  CREATE INDEX "platforms_video_parent_id_idx" ON "platforms_video" USING btree ("_parent_id");
  CREATE INDEX "platforms_video_path_idx" ON "platforms_video" USING btree ("_path");
  CREATE INDEX "platforms_video_locale_idx" ON "platforms_video" USING btree ("_locale");
  CREATE INDEX "platforms_video_file_idx" ON "platforms_video" USING btree ("file_id");
  CREATE INDEX "platforms_video_poster_idx" ON "platforms_video" USING btree ("poster_id");
  CREATE INDEX "platforms_scene_steps_order_idx" ON "platforms_scene_steps" USING btree ("_order");
  CREATE INDEX "platforms_scene_steps_parent_id_idx" ON "platforms_scene_steps" USING btree ("_parent_id");
  CREATE INDEX "platforms_scene_steps_locale_idx" ON "platforms_scene_steps" USING btree ("_locale");
  CREATE INDEX "platforms_scene_order_idx" ON "platforms_scene" USING btree ("_order");
  CREATE INDEX "platforms_scene_parent_id_idx" ON "platforms_scene" USING btree ("_parent_id");
  CREATE INDEX "platforms_scene_path_idx" ON "platforms_scene" USING btree ("_path");
  CREATE INDEX "platforms_scene_locale_idx" ON "platforms_scene" USING btree ("_locale");
  CREATE INDEX "platforms_scene_poster_idx" ON "platforms_scene" USING btree ("poster_id");
  CREATE INDEX "platforms_feat_items_order_idx" ON "platforms_feat_items" USING btree ("_order");
  CREATE INDEX "platforms_feat_items_parent_id_idx" ON "platforms_feat_items" USING btree ("_parent_id");
  CREATE INDEX "platforms_feat_items_locale_idx" ON "platforms_feat_items" USING btree ("_locale");
  CREATE INDEX "platforms_feat_order_idx" ON "platforms_feat" USING btree ("_order");
  CREATE INDEX "platforms_feat_parent_id_idx" ON "platforms_feat" USING btree ("_parent_id");
  CREATE INDEX "platforms_feat_path_idx" ON "platforms_feat" USING btree ("_path");
  CREATE INDEX "platforms_feat_locale_idx" ON "platforms_feat" USING btree ("_locale");
  CREATE INDEX "platforms_stats_items_order_idx" ON "platforms_stats_items" USING btree ("_order");
  CREATE INDEX "platforms_stats_items_parent_id_idx" ON "platforms_stats_items" USING btree ("_parent_id");
  CREATE INDEX "platforms_stats_items_locale_idx" ON "platforms_stats_items" USING btree ("_locale");
  CREATE INDEX "platforms_stats_order_idx" ON "platforms_stats" USING btree ("_order");
  CREATE INDEX "platforms_stats_parent_id_idx" ON "platforms_stats" USING btree ("_parent_id");
  CREATE INDEX "platforms_stats_path_idx" ON "platforms_stats" USING btree ("_path");
  CREATE INDEX "platforms_stats_locale_idx" ON "platforms_stats" USING btree ("_locale");
  CREATE INDEX "platforms_proc_steps_order_idx" ON "platforms_proc_steps" USING btree ("_order");
  CREATE INDEX "platforms_proc_steps_parent_id_idx" ON "platforms_proc_steps" USING btree ("_parent_id");
  CREATE INDEX "platforms_proc_steps_locale_idx" ON "platforms_proc_steps" USING btree ("_locale");
  CREATE INDEX "platforms_proc_order_idx" ON "platforms_proc" USING btree ("_order");
  CREATE INDEX "platforms_proc_parent_id_idx" ON "platforms_proc" USING btree ("_parent_id");
  CREATE INDEX "platforms_proc_path_idx" ON "platforms_proc" USING btree ("_path");
  CREATE INDEX "platforms_proc_locale_idx" ON "platforms_proc" USING btree ("_locale");
  CREATE INDEX "platforms_csshow_order_idx" ON "platforms_csshow" USING btree ("_order");
  CREATE INDEX "platforms_csshow_parent_id_idx" ON "platforms_csshow" USING btree ("_parent_id");
  CREATE INDEX "platforms_csshow_path_idx" ON "platforms_csshow" USING btree ("_path");
  CREATE INDEX "platforms_csshow_locale_idx" ON "platforms_csshow" USING btree ("_locale");
  CREATE INDEX "platforms_testi_order_idx" ON "platforms_testi" USING btree ("_order");
  CREATE INDEX "platforms_testi_parent_id_idx" ON "platforms_testi" USING btree ("_parent_id");
  CREATE INDEX "platforms_testi_path_idx" ON "platforms_testi" USING btree ("_path");
  CREATE INDEX "platforms_testi_locale_idx" ON "platforms_testi" USING btree ("_locale");
  CREATE INDEX "platforms_faq_items_order_idx" ON "platforms_faq_items" USING btree ("_order");
  CREATE INDEX "platforms_faq_items_parent_id_idx" ON "platforms_faq_items" USING btree ("_parent_id");
  CREATE INDEX "platforms_faq_items_locale_idx" ON "platforms_faq_items" USING btree ("_locale");
  CREATE INDEX "platforms_faq_order_idx" ON "platforms_faq" USING btree ("_order");
  CREATE INDEX "platforms_faq_parent_id_idx" ON "platforms_faq" USING btree ("_parent_id");
  CREATE INDEX "platforms_faq_path_idx" ON "platforms_faq" USING btree ("_path");
  CREATE INDEX "platforms_faq_locale_idx" ON "platforms_faq" USING btree ("_locale");
  CREATE INDEX "platforms_cta_order_idx" ON "platforms_cta" USING btree ("_order");
  CREATE INDEX "platforms_cta_parent_id_idx" ON "platforms_cta" USING btree ("_parent_id");
  CREATE INDEX "platforms_cta_path_idx" ON "platforms_cta" USING btree ("_path");
  CREATE INDEX "platforms_cta_locale_idx" ON "platforms_cta" USING btree ("_locale");
  CREATE INDEX "platforms_rel_order_idx" ON "platforms_rel" USING btree ("_order");
  CREATE INDEX "platforms_rel_parent_id_idx" ON "platforms_rel" USING btree ("_parent_id");
  CREATE INDEX "platforms_rel_path_idx" ON "platforms_rel" USING btree ("_path");
  CREATE INDEX "platforms_rel_locale_idx" ON "platforms_rel" USING btree ("_locale");
  CREATE INDEX "platforms_logos_logos_order_idx" ON "platforms_logos_logos" USING btree ("_order");
  CREATE INDEX "platforms_logos_logos_parent_id_idx" ON "platforms_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "platforms_logos_logos_locale_idx" ON "platforms_logos_logos" USING btree ("_locale");
  CREATE INDEX "platforms_logos_logos_logo_idx" ON "platforms_logos_logos" USING btree ("logo_id");
  CREATE INDEX "platforms_logos_order_idx" ON "platforms_logos" USING btree ("_order");
  CREATE INDEX "platforms_logos_parent_id_idx" ON "platforms_logos" USING btree ("_parent_id");
  CREATE INDEX "platforms_logos_path_idx" ON "platforms_logos" USING btree ("_path");
  CREATE INDEX "platforms_logos_locale_idx" ON "platforms_logos" USING btree ("_locale");
  CREATE INDEX "platforms_modx_order_idx" ON "platforms_modx" USING btree ("_order");
  CREATE INDEX "platforms_modx_parent_id_idx" ON "platforms_modx" USING btree ("_parent_id");
  CREATE INDEX "platforms_modx_path_idx" ON "platforms_modx" USING btree ("_path");
  CREATE INDEX "platforms_modx_locale_idx" ON "platforms_modx" USING btree ("_locale");
  CREATE INDEX "platforms_cmp_columns_order_idx" ON "platforms_cmp_columns" USING btree ("_order");
  CREATE INDEX "platforms_cmp_columns_parent_id_idx" ON "platforms_cmp_columns" USING btree ("_parent_id");
  CREATE INDEX "platforms_cmp_columns_locale_idx" ON "platforms_cmp_columns" USING btree ("_locale");
  CREATE INDEX "platforms_cmp_rows_cells_order_idx" ON "platforms_cmp_rows_cells" USING btree ("_order");
  CREATE INDEX "platforms_cmp_rows_cells_parent_id_idx" ON "platforms_cmp_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "platforms_cmp_rows_cells_locale_idx" ON "platforms_cmp_rows_cells" USING btree ("_locale");
  CREATE INDEX "platforms_cmp_rows_order_idx" ON "platforms_cmp_rows" USING btree ("_order");
  CREATE INDEX "platforms_cmp_rows_parent_id_idx" ON "platforms_cmp_rows" USING btree ("_parent_id");
  CREATE INDEX "platforms_cmp_rows_locale_idx" ON "platforms_cmp_rows" USING btree ("_locale");
  CREATE INDEX "platforms_cmp_order_idx" ON "platforms_cmp" USING btree ("_order");
  CREATE INDEX "platforms_cmp_parent_id_idx" ON "platforms_cmp" USING btree ("_parent_id");
  CREATE INDEX "platforms_cmp_path_idx" ON "platforms_cmp" USING btree ("_path");
  CREATE INDEX "platforms_cmp_locale_idx" ON "platforms_cmp" USING btree ("_locale");
  CREATE INDEX "platforms_content_placeholders_order_idx" ON "platforms_content_placeholders" USING btree ("_order");
  CREATE INDEX "platforms_content_placeholders_parent_id_idx" ON "platforms_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "platforms_seo_seo_image_idx" ON "platforms" USING btree ("seo_image_id");
  CREATE INDEX "platforms_created_by_idx" ON "platforms" USING btree ("created_by_id");
  CREATE INDEX "platforms_verification_verification_verified_by_idx" ON "platforms" USING btree ("verification_verified_by_id");
  CREATE INDEX "platforms_updated_at_idx" ON "platforms" USING btree ("updated_at");
  CREATE INDEX "platforms_created_at_idx" ON "platforms" USING btree ("created_at");
  CREATE INDEX "platforms__status_idx" ON "platforms" USING btree ("_status");
  CREATE UNIQUE INDEX "platforms_slug_idx" ON "platforms_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "platforms_locales_locale_parent_id_unique" ON "platforms_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "platforms_locales_parent_id_idx" ON "platforms_locales" USING btree ("_parent_id");
  CREATE INDEX "platforms_rels_order_idx" ON "platforms_rels" USING btree ("order");
  CREATE INDEX "platforms_rels_parent_idx" ON "platforms_rels" USING btree ("parent_id");
  CREATE INDEX "platforms_rels_path_idx" ON "platforms_rels" USING btree ("path");
  CREATE INDEX "platforms_rels_locale_idx" ON "platforms_rels" USING btree ("locale");
  CREATE INDEX "platforms_rels_pages_id_idx" ON "platforms_rels" USING btree ("pages_id","locale");
  CREATE INDEX "platforms_rels_services_id_idx" ON "platforms_rels" USING btree ("services_id","locale");
  CREATE INDEX "platforms_rels_platforms_id_idx" ON "platforms_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "platforms_rels_odoo_services_id_idx" ON "platforms_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "platforms_rels_real_estate_modules_id_idx" ON "platforms_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "platforms_rels_industries_id_idx" ON "platforms_rels" USING btree ("industries_id","locale");
  CREATE INDEX "platforms_rels_case_studies_id_idx" ON "platforms_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "platforms_rels_articles_id_idx" ON "platforms_rels" USING btree ("articles_id","locale");
  CREATE INDEX "_platforms_v_version_company_size_order_idx" ON "_platforms_v_version_company_size" USING btree ("order");
  CREATE INDEX "_platforms_v_version_company_size_parent_idx" ON "_platforms_v_version_company_size" USING btree ("parent_id");
  CREATE INDEX "_platforms_v_version_capabilities_order_idx" ON "_platforms_v_version_capabilities" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_capabilities_parent_id_idx" ON "_platforms_v_version_capabilities" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_version_capabilities_locale_idx" ON "_platforms_v_version_capabilities" USING btree ("_locale");
  CREATE INDEX "_platforms_v_version_modules_order_idx" ON "_platforms_v_version_modules" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_modules_parent_id_idx" ON "_platforms_v_version_modules" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_version_modules_locale_idx" ON "_platforms_v_version_modules" USING btree ("_locale");
  CREATE INDEX "_platforms_v_version_integrations_order_idx" ON "_platforms_v_version_integrations" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_integrations_parent_id_idx" ON "_platforms_v_version_integrations" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_version_integrations_locale_idx" ON "_platforms_v_version_integrations" USING btree ("_locale");
  CREATE INDEX "_platforms_v_version_faqs_order_idx" ON "_platforms_v_version_faqs" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_faqs_parent_id_idx" ON "_platforms_v_version_faqs" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_version_faqs_locale_idx" ON "_platforms_v_version_faqs" USING btree ("_locale");
  CREATE INDEX "__platforms_v_coll_v_order_idx" ON "__platforms_v_coll_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_coll_v_parent_id_idx" ON "__platforms_v_coll_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_coll_v_path_idx" ON "__platforms_v_coll_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_coll_v_locale_idx" ON "__platforms_v_coll_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_hero_v_order_idx" ON "__platforms_v_hero_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_hero_v_parent_id_idx" ON "__platforms_v_hero_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_hero_v_path_idx" ON "__platforms_v_hero_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_hero_v_locale_idx" ON "__platforms_v_hero_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_hero_v_image_idx" ON "__platforms_v_hero_v" USING btree ("image_id");
  CREATE INDEX "__platforms_v_rtxt_v_order_idx" ON "__platforms_v_rtxt_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_rtxt_v_parent_id_idx" ON "__platforms_v_rtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_rtxt_v_path_idx" ON "__platforms_v_rtxt_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_rtxt_v_locale_idx" ON "__platforms_v_rtxt_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_imgtxt_v_order_idx" ON "__platforms_v_imgtxt_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_imgtxt_v_parent_id_idx" ON "__platforms_v_imgtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_imgtxt_v_path_idx" ON "__platforms_v_imgtxt_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_imgtxt_v_locale_idx" ON "__platforms_v_imgtxt_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_imgtxt_v_image_idx" ON "__platforms_v_imgtxt_v" USING btree ("image_id");
  CREATE INDEX "__platforms_v_fimg_v_order_idx" ON "__platforms_v_fimg_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_fimg_v_parent_id_idx" ON "__platforms_v_fimg_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_fimg_v_path_idx" ON "__platforms_v_fimg_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_fimg_v_locale_idx" ON "__platforms_v_fimg_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_fimg_v_image_idx" ON "__platforms_v_fimg_v" USING btree ("image_id");
  CREATE INDEX "__platforms_v_video_v_order_idx" ON "__platforms_v_video_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_video_v_parent_id_idx" ON "__platforms_v_video_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_video_v_path_idx" ON "__platforms_v_video_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_video_v_locale_idx" ON "__platforms_v_video_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_video_v_file_idx" ON "__platforms_v_video_v" USING btree ("file_id");
  CREATE INDEX "__platforms_v_video_v_poster_idx" ON "__platforms_v_video_v" USING btree ("poster_id");
  CREATE INDEX "__platforms_v_scene_v_steps_order_idx" ON "__platforms_v_scene_v_steps" USING btree ("_order");
  CREATE INDEX "__platforms_v_scene_v_steps_parent_id_idx" ON "__platforms_v_scene_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_scene_v_steps_locale_idx" ON "__platforms_v_scene_v_steps" USING btree ("_locale");
  CREATE INDEX "__platforms_v_scene_v_order_idx" ON "__platforms_v_scene_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_scene_v_parent_id_idx" ON "__platforms_v_scene_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_scene_v_path_idx" ON "__platforms_v_scene_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_scene_v_locale_idx" ON "__platforms_v_scene_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_scene_v_poster_idx" ON "__platforms_v_scene_v" USING btree ("poster_id");
  CREATE INDEX "__platforms_v_feat_v_items_order_idx" ON "__platforms_v_feat_v_items" USING btree ("_order");
  CREATE INDEX "__platforms_v_feat_v_items_parent_id_idx" ON "__platforms_v_feat_v_items" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_feat_v_items_locale_idx" ON "__platforms_v_feat_v_items" USING btree ("_locale");
  CREATE INDEX "__platforms_v_feat_v_order_idx" ON "__platforms_v_feat_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_feat_v_parent_id_idx" ON "__platforms_v_feat_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_feat_v_path_idx" ON "__platforms_v_feat_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_feat_v_locale_idx" ON "__platforms_v_feat_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_stats_v_items_order_idx" ON "__platforms_v_stats_v_items" USING btree ("_order");
  CREATE INDEX "__platforms_v_stats_v_items_parent_id_idx" ON "__platforms_v_stats_v_items" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_stats_v_items_locale_idx" ON "__platforms_v_stats_v_items" USING btree ("_locale");
  CREATE INDEX "__platforms_v_stats_v_order_idx" ON "__platforms_v_stats_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_stats_v_parent_id_idx" ON "__platforms_v_stats_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_stats_v_path_idx" ON "__platforms_v_stats_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_stats_v_locale_idx" ON "__platforms_v_stats_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_proc_v_steps_order_idx" ON "__platforms_v_proc_v_steps" USING btree ("_order");
  CREATE INDEX "__platforms_v_proc_v_steps_parent_id_idx" ON "__platforms_v_proc_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_proc_v_steps_locale_idx" ON "__platforms_v_proc_v_steps" USING btree ("_locale");
  CREATE INDEX "__platforms_v_proc_v_order_idx" ON "__platforms_v_proc_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_proc_v_parent_id_idx" ON "__platforms_v_proc_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_proc_v_path_idx" ON "__platforms_v_proc_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_proc_v_locale_idx" ON "__platforms_v_proc_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_csshow_v_order_idx" ON "__platforms_v_csshow_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_csshow_v_parent_id_idx" ON "__platforms_v_csshow_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_csshow_v_path_idx" ON "__platforms_v_csshow_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_csshow_v_locale_idx" ON "__platforms_v_csshow_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_testi_v_order_idx" ON "__platforms_v_testi_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_testi_v_parent_id_idx" ON "__platforms_v_testi_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_testi_v_path_idx" ON "__platforms_v_testi_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_testi_v_locale_idx" ON "__platforms_v_testi_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_faq_v_items_order_idx" ON "__platforms_v_faq_v_items" USING btree ("_order");
  CREATE INDEX "__platforms_v_faq_v_items_parent_id_idx" ON "__platforms_v_faq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_faq_v_items_locale_idx" ON "__platforms_v_faq_v_items" USING btree ("_locale");
  CREATE INDEX "__platforms_v_faq_v_order_idx" ON "__platforms_v_faq_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_faq_v_parent_id_idx" ON "__platforms_v_faq_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_faq_v_path_idx" ON "__platforms_v_faq_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_faq_v_locale_idx" ON "__platforms_v_faq_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_cta_v_order_idx" ON "__platforms_v_cta_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_cta_v_parent_id_idx" ON "__platforms_v_cta_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_cta_v_path_idx" ON "__platforms_v_cta_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_cta_v_locale_idx" ON "__platforms_v_cta_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_rel_v_order_idx" ON "__platforms_v_rel_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_rel_v_parent_id_idx" ON "__platforms_v_rel_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_rel_v_path_idx" ON "__platforms_v_rel_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_rel_v_locale_idx" ON "__platforms_v_rel_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_logos_v_logos_order_idx" ON "__platforms_v_logos_v_logos" USING btree ("_order");
  CREATE INDEX "__platforms_v_logos_v_logos_parent_id_idx" ON "__platforms_v_logos_v_logos" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_logos_v_logos_locale_idx" ON "__platforms_v_logos_v_logos" USING btree ("_locale");
  CREATE INDEX "__platforms_v_logos_v_logos_logo_idx" ON "__platforms_v_logos_v_logos" USING btree ("logo_id");
  CREATE INDEX "__platforms_v_logos_v_order_idx" ON "__platforms_v_logos_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_logos_v_parent_id_idx" ON "__platforms_v_logos_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_logos_v_path_idx" ON "__platforms_v_logos_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_logos_v_locale_idx" ON "__platforms_v_logos_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_modx_v_order_idx" ON "__platforms_v_modx_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_modx_v_parent_id_idx" ON "__platforms_v_modx_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_modx_v_path_idx" ON "__platforms_v_modx_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_modx_v_locale_idx" ON "__platforms_v_modx_v" USING btree ("_locale");
  CREATE INDEX "__platforms_v_cmp_v_columns_order_idx" ON "__platforms_v_cmp_v_columns" USING btree ("_order");
  CREATE INDEX "__platforms_v_cmp_v_columns_parent_id_idx" ON "__platforms_v_cmp_v_columns" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_cmp_v_columns_locale_idx" ON "__platforms_v_cmp_v_columns" USING btree ("_locale");
  CREATE INDEX "__platforms_v_cmp_v_rows_cells_order_idx" ON "__platforms_v_cmp_v_rows_cells" USING btree ("_order");
  CREATE INDEX "__platforms_v_cmp_v_rows_cells_parent_id_idx" ON "__platforms_v_cmp_v_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_cmp_v_rows_cells_locale_idx" ON "__platforms_v_cmp_v_rows_cells" USING btree ("_locale");
  CREATE INDEX "__platforms_v_cmp_v_rows_order_idx" ON "__platforms_v_cmp_v_rows" USING btree ("_order");
  CREATE INDEX "__platforms_v_cmp_v_rows_parent_id_idx" ON "__platforms_v_cmp_v_rows" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_cmp_v_rows_locale_idx" ON "__platforms_v_cmp_v_rows" USING btree ("_locale");
  CREATE INDEX "__platforms_v_cmp_v_order_idx" ON "__platforms_v_cmp_v" USING btree ("_order");
  CREATE INDEX "__platforms_v_cmp_v_parent_id_idx" ON "__platforms_v_cmp_v" USING btree ("_parent_id");
  CREATE INDEX "__platforms_v_cmp_v_path_idx" ON "__platforms_v_cmp_v" USING btree ("_path");
  CREATE INDEX "__platforms_v_cmp_v_locale_idx" ON "__platforms_v_cmp_v" USING btree ("_locale");
  CREATE INDEX "_platforms_v_version_content_placeholders_order_idx" ON "_platforms_v_version_content_placeholders" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_content_placeholders_parent_id_idx" ON "_platforms_v_version_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_parent_idx" ON "_platforms_v" USING btree ("parent_id");
  CREATE INDEX "_platforms_v_version_seo_version_seo_image_idx" ON "_platforms_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_platforms_v_version_version_created_by_idx" ON "_platforms_v" USING btree ("version_created_by_id");
  CREATE INDEX "_platforms_v_version_verification_version_verification_v_idx" ON "_platforms_v" USING btree ("version_verification_verified_by_id");
  CREATE INDEX "_platforms_v_version_version_updated_at_idx" ON "_platforms_v" USING btree ("version_updated_at");
  CREATE INDEX "_platforms_v_version_version_created_at_idx" ON "_platforms_v" USING btree ("version_created_at");
  CREATE INDEX "_platforms_v_version_version__status_idx" ON "_platforms_v" USING btree ("version__status");
  CREATE INDEX "_platforms_v_created_at_idx" ON "_platforms_v" USING btree ("created_at");
  CREATE INDEX "_platforms_v_updated_at_idx" ON "_platforms_v" USING btree ("updated_at");
  CREATE INDEX "_platforms_v_snapshot_idx" ON "_platforms_v" USING btree ("snapshot");
  CREATE INDEX "_platforms_v_published_locale_idx" ON "_platforms_v" USING btree ("published_locale");
  CREATE INDEX "_platforms_v_latest_idx" ON "_platforms_v" USING btree ("latest");
  CREATE INDEX "_platforms_v_autosave_idx" ON "_platforms_v" USING btree ("autosave");
  CREATE INDEX "_platforms_v_version_version_slug_idx" ON "_platforms_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_platforms_v_locales_locale_parent_id_unique" ON "_platforms_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_platforms_v_locales_parent_id_idx" ON "_platforms_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_rels_order_idx" ON "_platforms_v_rels" USING btree ("order");
  CREATE INDEX "_platforms_v_rels_parent_idx" ON "_platforms_v_rels" USING btree ("parent_id");
  CREATE INDEX "_platforms_v_rels_path_idx" ON "_platforms_v_rels" USING btree ("path");
  CREATE INDEX "_platforms_v_rels_locale_idx" ON "_platforms_v_rels" USING btree ("locale");
  CREATE INDEX "_platforms_v_rels_pages_id_idx" ON "_platforms_v_rels" USING btree ("pages_id","locale");
  CREATE INDEX "_platforms_v_rels_services_id_idx" ON "_platforms_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_platforms_v_rels_platforms_id_idx" ON "_platforms_v_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "_platforms_v_rels_odoo_services_id_idx" ON "_platforms_v_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "_platforms_v_rels_real_estate_modules_id_idx" ON "_platforms_v_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "_platforms_v_rels_industries_id_idx" ON "_platforms_v_rels" USING btree ("industries_id","locale");
  CREATE INDEX "_platforms_v_rels_case_studies_id_idx" ON "_platforms_v_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "_platforms_v_rels_articles_id_idx" ON "_platforms_v_rels" USING btree ("articles_id","locale");
  CREATE INDEX "odoo_services_deliverables_order_idx" ON "odoo_services_deliverables" USING btree ("_order");
  CREATE INDEX "odoo_services_deliverables_parent_id_idx" ON "odoo_services_deliverables" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_deliverables_locale_idx" ON "odoo_services_deliverables" USING btree ("_locale");
  CREATE INDEX "odoo_services_engagement_models_order_idx" ON "odoo_services_engagement_models" USING btree ("_order");
  CREATE INDEX "odoo_services_engagement_models_parent_id_idx" ON "odoo_services_engagement_models" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_engagement_models_locale_idx" ON "odoo_services_engagement_models" USING btree ("_locale");
  CREATE INDEX "odoo_services_process_order_idx" ON "odoo_services_process" USING btree ("_order");
  CREATE INDEX "odoo_services_process_parent_id_idx" ON "odoo_services_process" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_process_locale_idx" ON "odoo_services_process" USING btree ("_locale");
  CREATE INDEX "odoo_services_faqs_order_idx" ON "odoo_services_faqs" USING btree ("_order");
  CREATE INDEX "odoo_services_faqs_parent_id_idx" ON "odoo_services_faqs" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_faqs_locale_idx" ON "odoo_services_faqs" USING btree ("_locale");
  CREATE INDEX "odoo_services_coll_order_idx" ON "odoo_services_coll" USING btree ("_order");
  CREATE INDEX "odoo_services_coll_parent_id_idx" ON "odoo_services_coll" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_coll_path_idx" ON "odoo_services_coll" USING btree ("_path");
  CREATE INDEX "odoo_services_coll_locale_idx" ON "odoo_services_coll" USING btree ("_locale");
  CREATE INDEX "odoo_services_hero_order_idx" ON "odoo_services_hero" USING btree ("_order");
  CREATE INDEX "odoo_services_hero_parent_id_idx" ON "odoo_services_hero" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_hero_path_idx" ON "odoo_services_hero" USING btree ("_path");
  CREATE INDEX "odoo_services_hero_locale_idx" ON "odoo_services_hero" USING btree ("_locale");
  CREATE INDEX "odoo_services_hero_image_idx" ON "odoo_services_hero" USING btree ("image_id");
  CREATE INDEX "odoo_services_rtxt_order_idx" ON "odoo_services_rtxt" USING btree ("_order");
  CREATE INDEX "odoo_services_rtxt_parent_id_idx" ON "odoo_services_rtxt" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_rtxt_path_idx" ON "odoo_services_rtxt" USING btree ("_path");
  CREATE INDEX "odoo_services_rtxt_locale_idx" ON "odoo_services_rtxt" USING btree ("_locale");
  CREATE INDEX "odoo_services_imgtxt_order_idx" ON "odoo_services_imgtxt" USING btree ("_order");
  CREATE INDEX "odoo_services_imgtxt_parent_id_idx" ON "odoo_services_imgtxt" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_imgtxt_path_idx" ON "odoo_services_imgtxt" USING btree ("_path");
  CREATE INDEX "odoo_services_imgtxt_locale_idx" ON "odoo_services_imgtxt" USING btree ("_locale");
  CREATE INDEX "odoo_services_imgtxt_image_idx" ON "odoo_services_imgtxt" USING btree ("image_id");
  CREATE INDEX "odoo_services_fimg_order_idx" ON "odoo_services_fimg" USING btree ("_order");
  CREATE INDEX "odoo_services_fimg_parent_id_idx" ON "odoo_services_fimg" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_fimg_path_idx" ON "odoo_services_fimg" USING btree ("_path");
  CREATE INDEX "odoo_services_fimg_locale_idx" ON "odoo_services_fimg" USING btree ("_locale");
  CREATE INDEX "odoo_services_fimg_image_idx" ON "odoo_services_fimg" USING btree ("image_id");
  CREATE INDEX "odoo_services_video_order_idx" ON "odoo_services_video" USING btree ("_order");
  CREATE INDEX "odoo_services_video_parent_id_idx" ON "odoo_services_video" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_video_path_idx" ON "odoo_services_video" USING btree ("_path");
  CREATE INDEX "odoo_services_video_locale_idx" ON "odoo_services_video" USING btree ("_locale");
  CREATE INDEX "odoo_services_video_file_idx" ON "odoo_services_video" USING btree ("file_id");
  CREATE INDEX "odoo_services_video_poster_idx" ON "odoo_services_video" USING btree ("poster_id");
  CREATE INDEX "odoo_services_scene_steps_order_idx" ON "odoo_services_scene_steps" USING btree ("_order");
  CREATE INDEX "odoo_services_scene_steps_parent_id_idx" ON "odoo_services_scene_steps" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_scene_steps_locale_idx" ON "odoo_services_scene_steps" USING btree ("_locale");
  CREATE INDEX "odoo_services_scene_order_idx" ON "odoo_services_scene" USING btree ("_order");
  CREATE INDEX "odoo_services_scene_parent_id_idx" ON "odoo_services_scene" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_scene_path_idx" ON "odoo_services_scene" USING btree ("_path");
  CREATE INDEX "odoo_services_scene_locale_idx" ON "odoo_services_scene" USING btree ("_locale");
  CREATE INDEX "odoo_services_scene_poster_idx" ON "odoo_services_scene" USING btree ("poster_id");
  CREATE INDEX "odoo_services_feat_items_order_idx" ON "odoo_services_feat_items" USING btree ("_order");
  CREATE INDEX "odoo_services_feat_items_parent_id_idx" ON "odoo_services_feat_items" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_feat_items_locale_idx" ON "odoo_services_feat_items" USING btree ("_locale");
  CREATE INDEX "odoo_services_feat_order_idx" ON "odoo_services_feat" USING btree ("_order");
  CREATE INDEX "odoo_services_feat_parent_id_idx" ON "odoo_services_feat" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_feat_path_idx" ON "odoo_services_feat" USING btree ("_path");
  CREATE INDEX "odoo_services_feat_locale_idx" ON "odoo_services_feat" USING btree ("_locale");
  CREATE INDEX "odoo_services_stats_items_order_idx" ON "odoo_services_stats_items" USING btree ("_order");
  CREATE INDEX "odoo_services_stats_items_parent_id_idx" ON "odoo_services_stats_items" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_stats_items_locale_idx" ON "odoo_services_stats_items" USING btree ("_locale");
  CREATE INDEX "odoo_services_stats_order_idx" ON "odoo_services_stats" USING btree ("_order");
  CREATE INDEX "odoo_services_stats_parent_id_idx" ON "odoo_services_stats" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_stats_path_idx" ON "odoo_services_stats" USING btree ("_path");
  CREATE INDEX "odoo_services_stats_locale_idx" ON "odoo_services_stats" USING btree ("_locale");
  CREATE INDEX "odoo_services_proc_steps_order_idx" ON "odoo_services_proc_steps" USING btree ("_order");
  CREATE INDEX "odoo_services_proc_steps_parent_id_idx" ON "odoo_services_proc_steps" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_proc_steps_locale_idx" ON "odoo_services_proc_steps" USING btree ("_locale");
  CREATE INDEX "odoo_services_proc_order_idx" ON "odoo_services_proc" USING btree ("_order");
  CREATE INDEX "odoo_services_proc_parent_id_idx" ON "odoo_services_proc" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_proc_path_idx" ON "odoo_services_proc" USING btree ("_path");
  CREATE INDEX "odoo_services_proc_locale_idx" ON "odoo_services_proc" USING btree ("_locale");
  CREATE INDEX "odoo_services_csshow_order_idx" ON "odoo_services_csshow" USING btree ("_order");
  CREATE INDEX "odoo_services_csshow_parent_id_idx" ON "odoo_services_csshow" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_csshow_path_idx" ON "odoo_services_csshow" USING btree ("_path");
  CREATE INDEX "odoo_services_csshow_locale_idx" ON "odoo_services_csshow" USING btree ("_locale");
  CREATE INDEX "odoo_services_testi_order_idx" ON "odoo_services_testi" USING btree ("_order");
  CREATE INDEX "odoo_services_testi_parent_id_idx" ON "odoo_services_testi" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_testi_path_idx" ON "odoo_services_testi" USING btree ("_path");
  CREATE INDEX "odoo_services_testi_locale_idx" ON "odoo_services_testi" USING btree ("_locale");
  CREATE INDEX "odoo_services_faq_items_order_idx" ON "odoo_services_faq_items" USING btree ("_order");
  CREATE INDEX "odoo_services_faq_items_parent_id_idx" ON "odoo_services_faq_items" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_faq_items_locale_idx" ON "odoo_services_faq_items" USING btree ("_locale");
  CREATE INDEX "odoo_services_faq_order_idx" ON "odoo_services_faq" USING btree ("_order");
  CREATE INDEX "odoo_services_faq_parent_id_idx" ON "odoo_services_faq" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_faq_path_idx" ON "odoo_services_faq" USING btree ("_path");
  CREATE INDEX "odoo_services_faq_locale_idx" ON "odoo_services_faq" USING btree ("_locale");
  CREATE INDEX "odoo_services_cta_order_idx" ON "odoo_services_cta" USING btree ("_order");
  CREATE INDEX "odoo_services_cta_parent_id_idx" ON "odoo_services_cta" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_cta_path_idx" ON "odoo_services_cta" USING btree ("_path");
  CREATE INDEX "odoo_services_cta_locale_idx" ON "odoo_services_cta" USING btree ("_locale");
  CREATE INDEX "odoo_services_rel_order_idx" ON "odoo_services_rel" USING btree ("_order");
  CREATE INDEX "odoo_services_rel_parent_id_idx" ON "odoo_services_rel" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_rel_path_idx" ON "odoo_services_rel" USING btree ("_path");
  CREATE INDEX "odoo_services_rel_locale_idx" ON "odoo_services_rel" USING btree ("_locale");
  CREATE INDEX "odoo_services_logos_logos_order_idx" ON "odoo_services_logos_logos" USING btree ("_order");
  CREATE INDEX "odoo_services_logos_logos_parent_id_idx" ON "odoo_services_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_logos_logos_locale_idx" ON "odoo_services_logos_logos" USING btree ("_locale");
  CREATE INDEX "odoo_services_logos_logos_logo_idx" ON "odoo_services_logos_logos" USING btree ("logo_id");
  CREATE INDEX "odoo_services_logos_order_idx" ON "odoo_services_logos" USING btree ("_order");
  CREATE INDEX "odoo_services_logos_parent_id_idx" ON "odoo_services_logos" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_logos_path_idx" ON "odoo_services_logos" USING btree ("_path");
  CREATE INDEX "odoo_services_logos_locale_idx" ON "odoo_services_logos" USING btree ("_locale");
  CREATE INDEX "odoo_services_modx_order_idx" ON "odoo_services_modx" USING btree ("_order");
  CREATE INDEX "odoo_services_modx_parent_id_idx" ON "odoo_services_modx" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_modx_path_idx" ON "odoo_services_modx" USING btree ("_path");
  CREATE INDEX "odoo_services_modx_locale_idx" ON "odoo_services_modx" USING btree ("_locale");
  CREATE INDEX "odoo_services_cmp_columns_order_idx" ON "odoo_services_cmp_columns" USING btree ("_order");
  CREATE INDEX "odoo_services_cmp_columns_parent_id_idx" ON "odoo_services_cmp_columns" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_cmp_columns_locale_idx" ON "odoo_services_cmp_columns" USING btree ("_locale");
  CREATE INDEX "odoo_services_cmp_rows_cells_order_idx" ON "odoo_services_cmp_rows_cells" USING btree ("_order");
  CREATE INDEX "odoo_services_cmp_rows_cells_parent_id_idx" ON "odoo_services_cmp_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_cmp_rows_cells_locale_idx" ON "odoo_services_cmp_rows_cells" USING btree ("_locale");
  CREATE INDEX "odoo_services_cmp_rows_order_idx" ON "odoo_services_cmp_rows" USING btree ("_order");
  CREATE INDEX "odoo_services_cmp_rows_parent_id_idx" ON "odoo_services_cmp_rows" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_cmp_rows_locale_idx" ON "odoo_services_cmp_rows" USING btree ("_locale");
  CREATE INDEX "odoo_services_cmp_order_idx" ON "odoo_services_cmp" USING btree ("_order");
  CREATE INDEX "odoo_services_cmp_parent_id_idx" ON "odoo_services_cmp" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_cmp_path_idx" ON "odoo_services_cmp" USING btree ("_path");
  CREATE INDEX "odoo_services_cmp_locale_idx" ON "odoo_services_cmp" USING btree ("_locale");
  CREATE INDEX "odoo_services_content_placeholders_order_idx" ON "odoo_services_content_placeholders" USING btree ("_order");
  CREATE INDEX "odoo_services_content_placeholders_parent_id_idx" ON "odoo_services_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_seo_seo_image_idx" ON "odoo_services" USING btree ("seo_image_id");
  CREATE INDEX "odoo_services_created_by_idx" ON "odoo_services" USING btree ("created_by_id");
  CREATE INDEX "odoo_services_updated_at_idx" ON "odoo_services" USING btree ("updated_at");
  CREATE INDEX "odoo_services_created_at_idx" ON "odoo_services" USING btree ("created_at");
  CREATE INDEX "odoo_services__status_idx" ON "odoo_services" USING btree ("_status");
  CREATE UNIQUE INDEX "odoo_services_slug_idx" ON "odoo_services_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "odoo_services_locales_locale_parent_id_unique" ON "odoo_services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "odoo_services_locales_parent_id_idx" ON "odoo_services_locales" USING btree ("_parent_id");
  CREATE INDEX "odoo_services_rels_order_idx" ON "odoo_services_rels" USING btree ("order");
  CREATE INDEX "odoo_services_rels_parent_idx" ON "odoo_services_rels" USING btree ("parent_id");
  CREATE INDEX "odoo_services_rels_path_idx" ON "odoo_services_rels" USING btree ("path");
  CREATE INDEX "odoo_services_rels_locale_idx" ON "odoo_services_rels" USING btree ("locale");
  CREATE INDEX "odoo_services_rels_pages_id_idx" ON "odoo_services_rels" USING btree ("pages_id","locale");
  CREATE INDEX "odoo_services_rels_services_id_idx" ON "odoo_services_rels" USING btree ("services_id","locale");
  CREATE INDEX "odoo_services_rels_platforms_id_idx" ON "odoo_services_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "odoo_services_rels_odoo_services_id_idx" ON "odoo_services_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "odoo_services_rels_real_estate_modules_id_idx" ON "odoo_services_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "odoo_services_rels_industries_id_idx" ON "odoo_services_rels" USING btree ("industries_id","locale");
  CREATE INDEX "odoo_services_rels_case_studies_id_idx" ON "odoo_services_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "odoo_services_rels_articles_id_idx" ON "odoo_services_rels" USING btree ("articles_id","locale");
  CREATE INDEX "_odoo_services_v_version_deliverables_order_idx" ON "_odoo_services_v_version_deliverables" USING btree ("_order");
  CREATE INDEX "_odoo_services_v_version_deliverables_parent_id_idx" ON "_odoo_services_v_version_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_odoo_services_v_version_deliverables_locale_idx" ON "_odoo_services_v_version_deliverables" USING btree ("_locale");
  CREATE INDEX "_odoo_services_v_version_engagement_models_order_idx" ON "_odoo_services_v_version_engagement_models" USING btree ("_order");
  CREATE INDEX "_odoo_services_v_version_engagement_models_parent_id_idx" ON "_odoo_services_v_version_engagement_models" USING btree ("_parent_id");
  CREATE INDEX "_odoo_services_v_version_engagement_models_locale_idx" ON "_odoo_services_v_version_engagement_models" USING btree ("_locale");
  CREATE INDEX "_odoo_services_v_version_process_order_idx" ON "_odoo_services_v_version_process" USING btree ("_order");
  CREATE INDEX "_odoo_services_v_version_process_parent_id_idx" ON "_odoo_services_v_version_process" USING btree ("_parent_id");
  CREATE INDEX "_odoo_services_v_version_process_locale_idx" ON "_odoo_services_v_version_process" USING btree ("_locale");
  CREATE INDEX "_odoo_services_v_version_faqs_order_idx" ON "_odoo_services_v_version_faqs" USING btree ("_order");
  CREATE INDEX "_odoo_services_v_version_faqs_parent_id_idx" ON "_odoo_services_v_version_faqs" USING btree ("_parent_id");
  CREATE INDEX "_odoo_services_v_version_faqs_locale_idx" ON "_odoo_services_v_version_faqs" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_coll_v_order_idx" ON "__odoo_services_v_coll_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_coll_v_parent_id_idx" ON "__odoo_services_v_coll_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_coll_v_path_idx" ON "__odoo_services_v_coll_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_coll_v_locale_idx" ON "__odoo_services_v_coll_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_hero_v_order_idx" ON "__odoo_services_v_hero_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_hero_v_parent_id_idx" ON "__odoo_services_v_hero_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_hero_v_path_idx" ON "__odoo_services_v_hero_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_hero_v_locale_idx" ON "__odoo_services_v_hero_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_hero_v_image_idx" ON "__odoo_services_v_hero_v" USING btree ("image_id");
  CREATE INDEX "__odoo_services_v_rtxt_v_order_idx" ON "__odoo_services_v_rtxt_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_rtxt_v_parent_id_idx" ON "__odoo_services_v_rtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_rtxt_v_path_idx" ON "__odoo_services_v_rtxt_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_rtxt_v_locale_idx" ON "__odoo_services_v_rtxt_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_imgtxt_v_order_idx" ON "__odoo_services_v_imgtxt_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_imgtxt_v_parent_id_idx" ON "__odoo_services_v_imgtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_imgtxt_v_path_idx" ON "__odoo_services_v_imgtxt_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_imgtxt_v_locale_idx" ON "__odoo_services_v_imgtxt_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_imgtxt_v_image_idx" ON "__odoo_services_v_imgtxt_v" USING btree ("image_id");
  CREATE INDEX "__odoo_services_v_fimg_v_order_idx" ON "__odoo_services_v_fimg_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_fimg_v_parent_id_idx" ON "__odoo_services_v_fimg_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_fimg_v_path_idx" ON "__odoo_services_v_fimg_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_fimg_v_locale_idx" ON "__odoo_services_v_fimg_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_fimg_v_image_idx" ON "__odoo_services_v_fimg_v" USING btree ("image_id");
  CREATE INDEX "__odoo_services_v_video_v_order_idx" ON "__odoo_services_v_video_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_video_v_parent_id_idx" ON "__odoo_services_v_video_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_video_v_path_idx" ON "__odoo_services_v_video_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_video_v_locale_idx" ON "__odoo_services_v_video_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_video_v_file_idx" ON "__odoo_services_v_video_v" USING btree ("file_id");
  CREATE INDEX "__odoo_services_v_video_v_poster_idx" ON "__odoo_services_v_video_v" USING btree ("poster_id");
  CREATE INDEX "__odoo_services_v_scene_v_steps_order_idx" ON "__odoo_services_v_scene_v_steps" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_scene_v_steps_parent_id_idx" ON "__odoo_services_v_scene_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_scene_v_steps_locale_idx" ON "__odoo_services_v_scene_v_steps" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_scene_v_order_idx" ON "__odoo_services_v_scene_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_scene_v_parent_id_idx" ON "__odoo_services_v_scene_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_scene_v_path_idx" ON "__odoo_services_v_scene_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_scene_v_locale_idx" ON "__odoo_services_v_scene_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_scene_v_poster_idx" ON "__odoo_services_v_scene_v" USING btree ("poster_id");
  CREATE INDEX "__odoo_services_v_feat_v_items_order_idx" ON "__odoo_services_v_feat_v_items" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_feat_v_items_parent_id_idx" ON "__odoo_services_v_feat_v_items" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_feat_v_items_locale_idx" ON "__odoo_services_v_feat_v_items" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_feat_v_order_idx" ON "__odoo_services_v_feat_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_feat_v_parent_id_idx" ON "__odoo_services_v_feat_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_feat_v_path_idx" ON "__odoo_services_v_feat_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_feat_v_locale_idx" ON "__odoo_services_v_feat_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_stats_v_items_order_idx" ON "__odoo_services_v_stats_v_items" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_stats_v_items_parent_id_idx" ON "__odoo_services_v_stats_v_items" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_stats_v_items_locale_idx" ON "__odoo_services_v_stats_v_items" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_stats_v_order_idx" ON "__odoo_services_v_stats_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_stats_v_parent_id_idx" ON "__odoo_services_v_stats_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_stats_v_path_idx" ON "__odoo_services_v_stats_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_stats_v_locale_idx" ON "__odoo_services_v_stats_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_proc_v_steps_order_idx" ON "__odoo_services_v_proc_v_steps" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_proc_v_steps_parent_id_idx" ON "__odoo_services_v_proc_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_proc_v_steps_locale_idx" ON "__odoo_services_v_proc_v_steps" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_proc_v_order_idx" ON "__odoo_services_v_proc_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_proc_v_parent_id_idx" ON "__odoo_services_v_proc_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_proc_v_path_idx" ON "__odoo_services_v_proc_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_proc_v_locale_idx" ON "__odoo_services_v_proc_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_csshow_v_order_idx" ON "__odoo_services_v_csshow_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_csshow_v_parent_id_idx" ON "__odoo_services_v_csshow_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_csshow_v_path_idx" ON "__odoo_services_v_csshow_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_csshow_v_locale_idx" ON "__odoo_services_v_csshow_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_testi_v_order_idx" ON "__odoo_services_v_testi_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_testi_v_parent_id_idx" ON "__odoo_services_v_testi_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_testi_v_path_idx" ON "__odoo_services_v_testi_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_testi_v_locale_idx" ON "__odoo_services_v_testi_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_faq_v_items_order_idx" ON "__odoo_services_v_faq_v_items" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_faq_v_items_parent_id_idx" ON "__odoo_services_v_faq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_faq_v_items_locale_idx" ON "__odoo_services_v_faq_v_items" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_faq_v_order_idx" ON "__odoo_services_v_faq_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_faq_v_parent_id_idx" ON "__odoo_services_v_faq_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_faq_v_path_idx" ON "__odoo_services_v_faq_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_faq_v_locale_idx" ON "__odoo_services_v_faq_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_cta_v_order_idx" ON "__odoo_services_v_cta_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_cta_v_parent_id_idx" ON "__odoo_services_v_cta_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_cta_v_path_idx" ON "__odoo_services_v_cta_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_cta_v_locale_idx" ON "__odoo_services_v_cta_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_rel_v_order_idx" ON "__odoo_services_v_rel_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_rel_v_parent_id_idx" ON "__odoo_services_v_rel_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_rel_v_path_idx" ON "__odoo_services_v_rel_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_rel_v_locale_idx" ON "__odoo_services_v_rel_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_logos_v_logos_order_idx" ON "__odoo_services_v_logos_v_logos" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_logos_v_logos_parent_id_idx" ON "__odoo_services_v_logos_v_logos" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_logos_v_logos_locale_idx" ON "__odoo_services_v_logos_v_logos" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_logos_v_logos_logo_idx" ON "__odoo_services_v_logos_v_logos" USING btree ("logo_id");
  CREATE INDEX "__odoo_services_v_logos_v_order_idx" ON "__odoo_services_v_logos_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_logos_v_parent_id_idx" ON "__odoo_services_v_logos_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_logos_v_path_idx" ON "__odoo_services_v_logos_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_logos_v_locale_idx" ON "__odoo_services_v_logos_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_modx_v_order_idx" ON "__odoo_services_v_modx_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_modx_v_parent_id_idx" ON "__odoo_services_v_modx_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_modx_v_path_idx" ON "__odoo_services_v_modx_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_modx_v_locale_idx" ON "__odoo_services_v_modx_v" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_cmp_v_columns_order_idx" ON "__odoo_services_v_cmp_v_columns" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_cmp_v_columns_parent_id_idx" ON "__odoo_services_v_cmp_v_columns" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_cmp_v_columns_locale_idx" ON "__odoo_services_v_cmp_v_columns" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_cmp_v_rows_cells_order_idx" ON "__odoo_services_v_cmp_v_rows_cells" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_cmp_v_rows_cells_parent_id_idx" ON "__odoo_services_v_cmp_v_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_cmp_v_rows_cells_locale_idx" ON "__odoo_services_v_cmp_v_rows_cells" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_cmp_v_rows_order_idx" ON "__odoo_services_v_cmp_v_rows" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_cmp_v_rows_parent_id_idx" ON "__odoo_services_v_cmp_v_rows" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_cmp_v_rows_locale_idx" ON "__odoo_services_v_cmp_v_rows" USING btree ("_locale");
  CREATE INDEX "__odoo_services_v_cmp_v_order_idx" ON "__odoo_services_v_cmp_v" USING btree ("_order");
  CREATE INDEX "__odoo_services_v_cmp_v_parent_id_idx" ON "__odoo_services_v_cmp_v" USING btree ("_parent_id");
  CREATE INDEX "__odoo_services_v_cmp_v_path_idx" ON "__odoo_services_v_cmp_v" USING btree ("_path");
  CREATE INDEX "__odoo_services_v_cmp_v_locale_idx" ON "__odoo_services_v_cmp_v" USING btree ("_locale");
  CREATE INDEX "_odoo_services_v_version_content_placeholders_order_idx" ON "_odoo_services_v_version_content_placeholders" USING btree ("_order");
  CREATE INDEX "_odoo_services_v_version_content_placeholders_parent_id_idx" ON "_odoo_services_v_version_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "_odoo_services_v_parent_idx" ON "_odoo_services_v" USING btree ("parent_id");
  CREATE INDEX "_odoo_services_v_version_seo_version_seo_image_idx" ON "_odoo_services_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_odoo_services_v_version_version_created_by_idx" ON "_odoo_services_v" USING btree ("version_created_by_id");
  CREATE INDEX "_odoo_services_v_version_version_updated_at_idx" ON "_odoo_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_odoo_services_v_version_version_created_at_idx" ON "_odoo_services_v" USING btree ("version_created_at");
  CREATE INDEX "_odoo_services_v_version_version__status_idx" ON "_odoo_services_v" USING btree ("version__status");
  CREATE INDEX "_odoo_services_v_created_at_idx" ON "_odoo_services_v" USING btree ("created_at");
  CREATE INDEX "_odoo_services_v_updated_at_idx" ON "_odoo_services_v" USING btree ("updated_at");
  CREATE INDEX "_odoo_services_v_snapshot_idx" ON "_odoo_services_v" USING btree ("snapshot");
  CREATE INDEX "_odoo_services_v_published_locale_idx" ON "_odoo_services_v" USING btree ("published_locale");
  CREATE INDEX "_odoo_services_v_latest_idx" ON "_odoo_services_v" USING btree ("latest");
  CREATE INDEX "_odoo_services_v_autosave_idx" ON "_odoo_services_v" USING btree ("autosave");
  CREATE INDEX "_odoo_services_v_version_version_slug_idx" ON "_odoo_services_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_odoo_services_v_locales_locale_parent_id_unique" ON "_odoo_services_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_odoo_services_v_locales_parent_id_idx" ON "_odoo_services_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_odoo_services_v_rels_order_idx" ON "_odoo_services_v_rels" USING btree ("order");
  CREATE INDEX "_odoo_services_v_rels_parent_idx" ON "_odoo_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_odoo_services_v_rels_path_idx" ON "_odoo_services_v_rels" USING btree ("path");
  CREATE INDEX "_odoo_services_v_rels_locale_idx" ON "_odoo_services_v_rels" USING btree ("locale");
  CREATE INDEX "_odoo_services_v_rels_pages_id_idx" ON "_odoo_services_v_rels" USING btree ("pages_id","locale");
  CREATE INDEX "_odoo_services_v_rels_services_id_idx" ON "_odoo_services_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_odoo_services_v_rels_platforms_id_idx" ON "_odoo_services_v_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "_odoo_services_v_rels_odoo_services_id_idx" ON "_odoo_services_v_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "_odoo_services_v_rels_real_estate_modules_id_idx" ON "_odoo_services_v_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "_odoo_services_v_rels_industries_id_idx" ON "_odoo_services_v_rels" USING btree ("industries_id","locale");
  CREATE INDEX "_odoo_services_v_rels_case_studies_id_idx" ON "_odoo_services_v_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "_odoo_services_v_rels_articles_id_idx" ON "_odoo_services_v_rels" USING btree ("articles_id","locale");
  CREATE INDEX "real_estate_modules_user_roles_order_idx" ON "real_estate_modules_user_roles" USING btree ("_order");
  CREATE INDEX "real_estate_modules_user_roles_parent_id_idx" ON "real_estate_modules_user_roles" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_user_roles_locale_idx" ON "real_estate_modules_user_roles" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_workflows_steps_order_idx" ON "real_estate_modules_workflows_steps" USING btree ("_order");
  CREATE INDEX "real_estate_modules_workflows_steps_parent_id_idx" ON "real_estate_modules_workflows_steps" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_workflows_steps_locale_idx" ON "real_estate_modules_workflows_steps" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_workflows_order_idx" ON "real_estate_modules_workflows" USING btree ("_order");
  CREATE INDEX "real_estate_modules_workflows_parent_id_idx" ON "real_estate_modules_workflows" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_workflows_locale_idx" ON "real_estate_modules_workflows" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_features_order_idx" ON "real_estate_modules_features" USING btree ("_order");
  CREATE INDEX "real_estate_modules_features_parent_id_idx" ON "real_estate_modules_features" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_features_locale_idx" ON "real_estate_modules_features" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_inputs_order_idx" ON "real_estate_modules_inputs" USING btree ("_order");
  CREATE INDEX "real_estate_modules_inputs_parent_id_idx" ON "real_estate_modules_inputs" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_inputs_locale_idx" ON "real_estate_modules_inputs" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_outputs_order_idx" ON "real_estate_modules_outputs" USING btree ("_order");
  CREATE INDEX "real_estate_modules_outputs_parent_id_idx" ON "real_estate_modules_outputs" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_outputs_locale_idx" ON "real_estate_modules_outputs" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_faqs_order_idx" ON "real_estate_modules_faqs" USING btree ("_order");
  CREATE INDEX "real_estate_modules_faqs_parent_id_idx" ON "real_estate_modules_faqs" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_faqs_locale_idx" ON "real_estate_modules_faqs" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_coll_order_idx" ON "real_estate_modules_coll" USING btree ("_order");
  CREATE INDEX "real_estate_modules_coll_parent_id_idx" ON "real_estate_modules_coll" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_coll_path_idx" ON "real_estate_modules_coll" USING btree ("_path");
  CREATE INDEX "real_estate_modules_coll_locale_idx" ON "real_estate_modules_coll" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_hero_order_idx" ON "real_estate_modules_hero" USING btree ("_order");
  CREATE INDEX "real_estate_modules_hero_parent_id_idx" ON "real_estate_modules_hero" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_hero_path_idx" ON "real_estate_modules_hero" USING btree ("_path");
  CREATE INDEX "real_estate_modules_hero_locale_idx" ON "real_estate_modules_hero" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_hero_image_idx" ON "real_estate_modules_hero" USING btree ("image_id");
  CREATE INDEX "real_estate_modules_rtxt_order_idx" ON "real_estate_modules_rtxt" USING btree ("_order");
  CREATE INDEX "real_estate_modules_rtxt_parent_id_idx" ON "real_estate_modules_rtxt" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_rtxt_path_idx" ON "real_estate_modules_rtxt" USING btree ("_path");
  CREATE INDEX "real_estate_modules_rtxt_locale_idx" ON "real_estate_modules_rtxt" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_imgtxt_order_idx" ON "real_estate_modules_imgtxt" USING btree ("_order");
  CREATE INDEX "real_estate_modules_imgtxt_parent_id_idx" ON "real_estate_modules_imgtxt" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_imgtxt_path_idx" ON "real_estate_modules_imgtxt" USING btree ("_path");
  CREATE INDEX "real_estate_modules_imgtxt_locale_idx" ON "real_estate_modules_imgtxt" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_imgtxt_image_idx" ON "real_estate_modules_imgtxt" USING btree ("image_id");
  CREATE INDEX "real_estate_modules_fimg_order_idx" ON "real_estate_modules_fimg" USING btree ("_order");
  CREATE INDEX "real_estate_modules_fimg_parent_id_idx" ON "real_estate_modules_fimg" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_fimg_path_idx" ON "real_estate_modules_fimg" USING btree ("_path");
  CREATE INDEX "real_estate_modules_fimg_locale_idx" ON "real_estate_modules_fimg" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_fimg_image_idx" ON "real_estate_modules_fimg" USING btree ("image_id");
  CREATE INDEX "real_estate_modules_video_order_idx" ON "real_estate_modules_video" USING btree ("_order");
  CREATE INDEX "real_estate_modules_video_parent_id_idx" ON "real_estate_modules_video" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_video_path_idx" ON "real_estate_modules_video" USING btree ("_path");
  CREATE INDEX "real_estate_modules_video_locale_idx" ON "real_estate_modules_video" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_video_file_idx" ON "real_estate_modules_video" USING btree ("file_id");
  CREATE INDEX "real_estate_modules_video_poster_idx" ON "real_estate_modules_video" USING btree ("poster_id");
  CREATE INDEX "real_estate_modules_scene_steps_order_idx" ON "real_estate_modules_scene_steps" USING btree ("_order");
  CREATE INDEX "real_estate_modules_scene_steps_parent_id_idx" ON "real_estate_modules_scene_steps" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_scene_steps_locale_idx" ON "real_estate_modules_scene_steps" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_scene_order_idx" ON "real_estate_modules_scene" USING btree ("_order");
  CREATE INDEX "real_estate_modules_scene_parent_id_idx" ON "real_estate_modules_scene" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_scene_path_idx" ON "real_estate_modules_scene" USING btree ("_path");
  CREATE INDEX "real_estate_modules_scene_locale_idx" ON "real_estate_modules_scene" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_scene_poster_idx" ON "real_estate_modules_scene" USING btree ("poster_id");
  CREATE INDEX "real_estate_modules_feat_items_order_idx" ON "real_estate_modules_feat_items" USING btree ("_order");
  CREATE INDEX "real_estate_modules_feat_items_parent_id_idx" ON "real_estate_modules_feat_items" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_feat_items_locale_idx" ON "real_estate_modules_feat_items" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_feat_order_idx" ON "real_estate_modules_feat" USING btree ("_order");
  CREATE INDEX "real_estate_modules_feat_parent_id_idx" ON "real_estate_modules_feat" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_feat_path_idx" ON "real_estate_modules_feat" USING btree ("_path");
  CREATE INDEX "real_estate_modules_feat_locale_idx" ON "real_estate_modules_feat" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_stats_items_order_idx" ON "real_estate_modules_stats_items" USING btree ("_order");
  CREATE INDEX "real_estate_modules_stats_items_parent_id_idx" ON "real_estate_modules_stats_items" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_stats_items_locale_idx" ON "real_estate_modules_stats_items" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_stats_order_idx" ON "real_estate_modules_stats" USING btree ("_order");
  CREATE INDEX "real_estate_modules_stats_parent_id_idx" ON "real_estate_modules_stats" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_stats_path_idx" ON "real_estate_modules_stats" USING btree ("_path");
  CREATE INDEX "real_estate_modules_stats_locale_idx" ON "real_estate_modules_stats" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_proc_steps_order_idx" ON "real_estate_modules_proc_steps" USING btree ("_order");
  CREATE INDEX "real_estate_modules_proc_steps_parent_id_idx" ON "real_estate_modules_proc_steps" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_proc_steps_locale_idx" ON "real_estate_modules_proc_steps" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_proc_order_idx" ON "real_estate_modules_proc" USING btree ("_order");
  CREATE INDEX "real_estate_modules_proc_parent_id_idx" ON "real_estate_modules_proc" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_proc_path_idx" ON "real_estate_modules_proc" USING btree ("_path");
  CREATE INDEX "real_estate_modules_proc_locale_idx" ON "real_estate_modules_proc" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_csshow_order_idx" ON "real_estate_modules_csshow" USING btree ("_order");
  CREATE INDEX "real_estate_modules_csshow_parent_id_idx" ON "real_estate_modules_csshow" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_csshow_path_idx" ON "real_estate_modules_csshow" USING btree ("_path");
  CREATE INDEX "real_estate_modules_csshow_locale_idx" ON "real_estate_modules_csshow" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_testi_order_idx" ON "real_estate_modules_testi" USING btree ("_order");
  CREATE INDEX "real_estate_modules_testi_parent_id_idx" ON "real_estate_modules_testi" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_testi_path_idx" ON "real_estate_modules_testi" USING btree ("_path");
  CREATE INDEX "real_estate_modules_testi_locale_idx" ON "real_estate_modules_testi" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_faq_items_order_idx" ON "real_estate_modules_faq_items" USING btree ("_order");
  CREATE INDEX "real_estate_modules_faq_items_parent_id_idx" ON "real_estate_modules_faq_items" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_faq_items_locale_idx" ON "real_estate_modules_faq_items" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_faq_order_idx" ON "real_estate_modules_faq" USING btree ("_order");
  CREATE INDEX "real_estate_modules_faq_parent_id_idx" ON "real_estate_modules_faq" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_faq_path_idx" ON "real_estate_modules_faq" USING btree ("_path");
  CREATE INDEX "real_estate_modules_faq_locale_idx" ON "real_estate_modules_faq" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_cta_order_idx" ON "real_estate_modules_cta" USING btree ("_order");
  CREATE INDEX "real_estate_modules_cta_parent_id_idx" ON "real_estate_modules_cta" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_cta_path_idx" ON "real_estate_modules_cta" USING btree ("_path");
  CREATE INDEX "real_estate_modules_cta_locale_idx" ON "real_estate_modules_cta" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_rel_order_idx" ON "real_estate_modules_rel" USING btree ("_order");
  CREATE INDEX "real_estate_modules_rel_parent_id_idx" ON "real_estate_modules_rel" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_rel_path_idx" ON "real_estate_modules_rel" USING btree ("_path");
  CREATE INDEX "real_estate_modules_rel_locale_idx" ON "real_estate_modules_rel" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_logos_logos_order_idx" ON "real_estate_modules_logos_logos" USING btree ("_order");
  CREATE INDEX "real_estate_modules_logos_logos_parent_id_idx" ON "real_estate_modules_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_logos_logos_locale_idx" ON "real_estate_modules_logos_logos" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_logos_logos_logo_idx" ON "real_estate_modules_logos_logos" USING btree ("logo_id");
  CREATE INDEX "real_estate_modules_logos_order_idx" ON "real_estate_modules_logos" USING btree ("_order");
  CREATE INDEX "real_estate_modules_logos_parent_id_idx" ON "real_estate_modules_logos" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_logos_path_idx" ON "real_estate_modules_logos" USING btree ("_path");
  CREATE INDEX "real_estate_modules_logos_locale_idx" ON "real_estate_modules_logos" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_modx_order_idx" ON "real_estate_modules_modx" USING btree ("_order");
  CREATE INDEX "real_estate_modules_modx_parent_id_idx" ON "real_estate_modules_modx" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_modx_path_idx" ON "real_estate_modules_modx" USING btree ("_path");
  CREATE INDEX "real_estate_modules_modx_locale_idx" ON "real_estate_modules_modx" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_cmp_columns_order_idx" ON "real_estate_modules_cmp_columns" USING btree ("_order");
  CREATE INDEX "real_estate_modules_cmp_columns_parent_id_idx" ON "real_estate_modules_cmp_columns" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_cmp_columns_locale_idx" ON "real_estate_modules_cmp_columns" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_cmp_rows_cells_order_idx" ON "real_estate_modules_cmp_rows_cells" USING btree ("_order");
  CREATE INDEX "real_estate_modules_cmp_rows_cells_parent_id_idx" ON "real_estate_modules_cmp_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_cmp_rows_cells_locale_idx" ON "real_estate_modules_cmp_rows_cells" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_cmp_rows_order_idx" ON "real_estate_modules_cmp_rows" USING btree ("_order");
  CREATE INDEX "real_estate_modules_cmp_rows_parent_id_idx" ON "real_estate_modules_cmp_rows" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_cmp_rows_locale_idx" ON "real_estate_modules_cmp_rows" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_cmp_order_idx" ON "real_estate_modules_cmp" USING btree ("_order");
  CREATE INDEX "real_estate_modules_cmp_parent_id_idx" ON "real_estate_modules_cmp" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_cmp_path_idx" ON "real_estate_modules_cmp" USING btree ("_path");
  CREATE INDEX "real_estate_modules_cmp_locale_idx" ON "real_estate_modules_cmp" USING btree ("_locale");
  CREATE INDEX "real_estate_modules_content_placeholders_order_idx" ON "real_estate_modules_content_placeholders" USING btree ("_order");
  CREATE INDEX "real_estate_modules_content_placeholders_parent_id_idx" ON "real_estate_modules_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_seo_seo_image_idx" ON "real_estate_modules" USING btree ("seo_image_id");
  CREATE INDEX "real_estate_modules_created_by_idx" ON "real_estate_modules" USING btree ("created_by_id");
  CREATE INDEX "real_estate_modules_verification_verification_verified_b_idx" ON "real_estate_modules" USING btree ("verification_verified_by_id");
  CREATE INDEX "real_estate_modules_updated_at_idx" ON "real_estate_modules" USING btree ("updated_at");
  CREATE INDEX "real_estate_modules_created_at_idx" ON "real_estate_modules" USING btree ("created_at");
  CREATE INDEX "real_estate_modules__status_idx" ON "real_estate_modules" USING btree ("_status");
  CREATE UNIQUE INDEX "real_estate_modules_slug_idx" ON "real_estate_modules_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "real_estate_modules_locales_locale_parent_id_unique" ON "real_estate_modules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "real_estate_modules_locales_parent_id_idx" ON "real_estate_modules_locales" USING btree ("_parent_id");
  CREATE INDEX "real_estate_modules_rels_order_idx" ON "real_estate_modules_rels" USING btree ("order");
  CREATE INDEX "real_estate_modules_rels_parent_idx" ON "real_estate_modules_rels" USING btree ("parent_id");
  CREATE INDEX "real_estate_modules_rels_path_idx" ON "real_estate_modules_rels" USING btree ("path");
  CREATE INDEX "real_estate_modules_rels_locale_idx" ON "real_estate_modules_rels" USING btree ("locale");
  CREATE INDEX "real_estate_modules_rels_pages_id_idx" ON "real_estate_modules_rels" USING btree ("pages_id","locale");
  CREATE INDEX "real_estate_modules_rels_services_id_idx" ON "real_estate_modules_rels" USING btree ("services_id","locale");
  CREATE INDEX "real_estate_modules_rels_platforms_id_idx" ON "real_estate_modules_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "real_estate_modules_rels_odoo_services_id_idx" ON "real_estate_modules_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "real_estate_modules_rels_real_estate_modules_id_idx" ON "real_estate_modules_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "real_estate_modules_rels_industries_id_idx" ON "real_estate_modules_rels" USING btree ("industries_id","locale");
  CREATE INDEX "real_estate_modules_rels_case_studies_id_idx" ON "real_estate_modules_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "real_estate_modules_rels_articles_id_idx" ON "real_estate_modules_rels" USING btree ("articles_id","locale");
  CREATE INDEX "_real_estate_modules_v_version_user_roles_order_idx" ON "_real_estate_modules_v_version_user_roles" USING btree ("_order");
  CREATE INDEX "_real_estate_modules_v_version_user_roles_parent_id_idx" ON "_real_estate_modules_v_version_user_roles" USING btree ("_parent_id");
  CREATE INDEX "_real_estate_modules_v_version_user_roles_locale_idx" ON "_real_estate_modules_v_version_user_roles" USING btree ("_locale");
  CREATE INDEX "_real_estate_modules_v_version_workflows_steps_order_idx" ON "_real_estate_modules_v_version_workflows_steps" USING btree ("_order");
  CREATE INDEX "_real_estate_modules_v_version_workflows_steps_parent_id_idx" ON "_real_estate_modules_v_version_workflows_steps" USING btree ("_parent_id");
  CREATE INDEX "_real_estate_modules_v_version_workflows_steps_locale_idx" ON "_real_estate_modules_v_version_workflows_steps" USING btree ("_locale");
  CREATE INDEX "_real_estate_modules_v_version_workflows_order_idx" ON "_real_estate_modules_v_version_workflows" USING btree ("_order");
  CREATE INDEX "_real_estate_modules_v_version_workflows_parent_id_idx" ON "_real_estate_modules_v_version_workflows" USING btree ("_parent_id");
  CREATE INDEX "_real_estate_modules_v_version_workflows_locale_idx" ON "_real_estate_modules_v_version_workflows" USING btree ("_locale");
  CREATE INDEX "_real_estate_modules_v_version_features_order_idx" ON "_real_estate_modules_v_version_features" USING btree ("_order");
  CREATE INDEX "_real_estate_modules_v_version_features_parent_id_idx" ON "_real_estate_modules_v_version_features" USING btree ("_parent_id");
  CREATE INDEX "_real_estate_modules_v_version_features_locale_idx" ON "_real_estate_modules_v_version_features" USING btree ("_locale");
  CREATE INDEX "_real_estate_modules_v_version_inputs_order_idx" ON "_real_estate_modules_v_version_inputs" USING btree ("_order");
  CREATE INDEX "_real_estate_modules_v_version_inputs_parent_id_idx" ON "_real_estate_modules_v_version_inputs" USING btree ("_parent_id");
  CREATE INDEX "_real_estate_modules_v_version_inputs_locale_idx" ON "_real_estate_modules_v_version_inputs" USING btree ("_locale");
  CREATE INDEX "_real_estate_modules_v_version_outputs_order_idx" ON "_real_estate_modules_v_version_outputs" USING btree ("_order");
  CREATE INDEX "_real_estate_modules_v_version_outputs_parent_id_idx" ON "_real_estate_modules_v_version_outputs" USING btree ("_parent_id");
  CREATE INDEX "_real_estate_modules_v_version_outputs_locale_idx" ON "_real_estate_modules_v_version_outputs" USING btree ("_locale");
  CREATE INDEX "_real_estate_modules_v_version_faqs_order_idx" ON "_real_estate_modules_v_version_faqs" USING btree ("_order");
  CREATE INDEX "_real_estate_modules_v_version_faqs_parent_id_idx" ON "_real_estate_modules_v_version_faqs" USING btree ("_parent_id");
  CREATE INDEX "_real_estate_modules_v_version_faqs_locale_idx" ON "_real_estate_modules_v_version_faqs" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_coll_v_order_idx" ON "__real_estate_modules_v_coll_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_coll_v_parent_id_idx" ON "__real_estate_modules_v_coll_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_coll_v_path_idx" ON "__real_estate_modules_v_coll_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_coll_v_locale_idx" ON "__real_estate_modules_v_coll_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_hero_v_order_idx" ON "__real_estate_modules_v_hero_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_hero_v_parent_id_idx" ON "__real_estate_modules_v_hero_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_hero_v_path_idx" ON "__real_estate_modules_v_hero_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_hero_v_locale_idx" ON "__real_estate_modules_v_hero_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_hero_v_image_idx" ON "__real_estate_modules_v_hero_v" USING btree ("image_id");
  CREATE INDEX "__real_estate_modules_v_rtxt_v_order_idx" ON "__real_estate_modules_v_rtxt_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_rtxt_v_parent_id_idx" ON "__real_estate_modules_v_rtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_rtxt_v_path_idx" ON "__real_estate_modules_v_rtxt_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_rtxt_v_locale_idx" ON "__real_estate_modules_v_rtxt_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_imgtxt_v_order_idx" ON "__real_estate_modules_v_imgtxt_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_imgtxt_v_parent_id_idx" ON "__real_estate_modules_v_imgtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_imgtxt_v_path_idx" ON "__real_estate_modules_v_imgtxt_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_imgtxt_v_locale_idx" ON "__real_estate_modules_v_imgtxt_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_imgtxt_v_image_idx" ON "__real_estate_modules_v_imgtxt_v" USING btree ("image_id");
  CREATE INDEX "__real_estate_modules_v_fimg_v_order_idx" ON "__real_estate_modules_v_fimg_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_fimg_v_parent_id_idx" ON "__real_estate_modules_v_fimg_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_fimg_v_path_idx" ON "__real_estate_modules_v_fimg_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_fimg_v_locale_idx" ON "__real_estate_modules_v_fimg_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_fimg_v_image_idx" ON "__real_estate_modules_v_fimg_v" USING btree ("image_id");
  CREATE INDEX "__real_estate_modules_v_video_v_order_idx" ON "__real_estate_modules_v_video_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_video_v_parent_id_idx" ON "__real_estate_modules_v_video_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_video_v_path_idx" ON "__real_estate_modules_v_video_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_video_v_locale_idx" ON "__real_estate_modules_v_video_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_video_v_file_idx" ON "__real_estate_modules_v_video_v" USING btree ("file_id");
  CREATE INDEX "__real_estate_modules_v_video_v_poster_idx" ON "__real_estate_modules_v_video_v" USING btree ("poster_id");
  CREATE INDEX "__real_estate_modules_v_scene_v_steps_order_idx" ON "__real_estate_modules_v_scene_v_steps" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_scene_v_steps_parent_id_idx" ON "__real_estate_modules_v_scene_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_scene_v_steps_locale_idx" ON "__real_estate_modules_v_scene_v_steps" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_scene_v_order_idx" ON "__real_estate_modules_v_scene_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_scene_v_parent_id_idx" ON "__real_estate_modules_v_scene_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_scene_v_path_idx" ON "__real_estate_modules_v_scene_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_scene_v_locale_idx" ON "__real_estate_modules_v_scene_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_scene_v_poster_idx" ON "__real_estate_modules_v_scene_v" USING btree ("poster_id");
  CREATE INDEX "__real_estate_modules_v_feat_v_items_order_idx" ON "__real_estate_modules_v_feat_v_items" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_feat_v_items_parent_id_idx" ON "__real_estate_modules_v_feat_v_items" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_feat_v_items_locale_idx" ON "__real_estate_modules_v_feat_v_items" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_feat_v_order_idx" ON "__real_estate_modules_v_feat_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_feat_v_parent_id_idx" ON "__real_estate_modules_v_feat_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_feat_v_path_idx" ON "__real_estate_modules_v_feat_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_feat_v_locale_idx" ON "__real_estate_modules_v_feat_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_stats_v_items_order_idx" ON "__real_estate_modules_v_stats_v_items" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_stats_v_items_parent_id_idx" ON "__real_estate_modules_v_stats_v_items" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_stats_v_items_locale_idx" ON "__real_estate_modules_v_stats_v_items" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_stats_v_order_idx" ON "__real_estate_modules_v_stats_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_stats_v_parent_id_idx" ON "__real_estate_modules_v_stats_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_stats_v_path_idx" ON "__real_estate_modules_v_stats_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_stats_v_locale_idx" ON "__real_estate_modules_v_stats_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_proc_v_steps_order_idx" ON "__real_estate_modules_v_proc_v_steps" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_proc_v_steps_parent_id_idx" ON "__real_estate_modules_v_proc_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_proc_v_steps_locale_idx" ON "__real_estate_modules_v_proc_v_steps" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_proc_v_order_idx" ON "__real_estate_modules_v_proc_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_proc_v_parent_id_idx" ON "__real_estate_modules_v_proc_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_proc_v_path_idx" ON "__real_estate_modules_v_proc_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_proc_v_locale_idx" ON "__real_estate_modules_v_proc_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_csshow_v_order_idx" ON "__real_estate_modules_v_csshow_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_csshow_v_parent_id_idx" ON "__real_estate_modules_v_csshow_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_csshow_v_path_idx" ON "__real_estate_modules_v_csshow_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_csshow_v_locale_idx" ON "__real_estate_modules_v_csshow_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_testi_v_order_idx" ON "__real_estate_modules_v_testi_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_testi_v_parent_id_idx" ON "__real_estate_modules_v_testi_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_testi_v_path_idx" ON "__real_estate_modules_v_testi_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_testi_v_locale_idx" ON "__real_estate_modules_v_testi_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_faq_v_items_order_idx" ON "__real_estate_modules_v_faq_v_items" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_faq_v_items_parent_id_idx" ON "__real_estate_modules_v_faq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_faq_v_items_locale_idx" ON "__real_estate_modules_v_faq_v_items" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_faq_v_order_idx" ON "__real_estate_modules_v_faq_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_faq_v_parent_id_idx" ON "__real_estate_modules_v_faq_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_faq_v_path_idx" ON "__real_estate_modules_v_faq_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_faq_v_locale_idx" ON "__real_estate_modules_v_faq_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_cta_v_order_idx" ON "__real_estate_modules_v_cta_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_cta_v_parent_id_idx" ON "__real_estate_modules_v_cta_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_cta_v_path_idx" ON "__real_estate_modules_v_cta_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_cta_v_locale_idx" ON "__real_estate_modules_v_cta_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_rel_v_order_idx" ON "__real_estate_modules_v_rel_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_rel_v_parent_id_idx" ON "__real_estate_modules_v_rel_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_rel_v_path_idx" ON "__real_estate_modules_v_rel_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_rel_v_locale_idx" ON "__real_estate_modules_v_rel_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_logos_v_logos_order_idx" ON "__real_estate_modules_v_logos_v_logos" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_logos_v_logos_parent_id_idx" ON "__real_estate_modules_v_logos_v_logos" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_logos_v_logos_locale_idx" ON "__real_estate_modules_v_logos_v_logos" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_logos_v_logos_logo_idx" ON "__real_estate_modules_v_logos_v_logos" USING btree ("logo_id");
  CREATE INDEX "__real_estate_modules_v_logos_v_order_idx" ON "__real_estate_modules_v_logos_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_logos_v_parent_id_idx" ON "__real_estate_modules_v_logos_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_logos_v_path_idx" ON "__real_estate_modules_v_logos_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_logos_v_locale_idx" ON "__real_estate_modules_v_logos_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_modx_v_order_idx" ON "__real_estate_modules_v_modx_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_modx_v_parent_id_idx" ON "__real_estate_modules_v_modx_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_modx_v_path_idx" ON "__real_estate_modules_v_modx_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_modx_v_locale_idx" ON "__real_estate_modules_v_modx_v" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_cmp_v_columns_order_idx" ON "__real_estate_modules_v_cmp_v_columns" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_cmp_v_columns_parent_id_idx" ON "__real_estate_modules_v_cmp_v_columns" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_cmp_v_columns_locale_idx" ON "__real_estate_modules_v_cmp_v_columns" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_cmp_v_rows_cells_order_idx" ON "__real_estate_modules_v_cmp_v_rows_cells" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_cmp_v_rows_cells_parent_id_idx" ON "__real_estate_modules_v_cmp_v_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_cmp_v_rows_cells_locale_idx" ON "__real_estate_modules_v_cmp_v_rows_cells" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_cmp_v_rows_order_idx" ON "__real_estate_modules_v_cmp_v_rows" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_cmp_v_rows_parent_id_idx" ON "__real_estate_modules_v_cmp_v_rows" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_cmp_v_rows_locale_idx" ON "__real_estate_modules_v_cmp_v_rows" USING btree ("_locale");
  CREATE INDEX "__real_estate_modules_v_cmp_v_order_idx" ON "__real_estate_modules_v_cmp_v" USING btree ("_order");
  CREATE INDEX "__real_estate_modules_v_cmp_v_parent_id_idx" ON "__real_estate_modules_v_cmp_v" USING btree ("_parent_id");
  CREATE INDEX "__real_estate_modules_v_cmp_v_path_idx" ON "__real_estate_modules_v_cmp_v" USING btree ("_path");
  CREATE INDEX "__real_estate_modules_v_cmp_v_locale_idx" ON "__real_estate_modules_v_cmp_v" USING btree ("_locale");
  CREATE INDEX "_real_estate_modules_v_version_content_placeholders_order_idx" ON "_real_estate_modules_v_version_content_placeholders" USING btree ("_order");
  CREATE INDEX "_real_estate_modules_v_version_content_placeholder_068fa237_idx" ON "_real_estate_modules_v_version_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "_real_estate_modules_v_parent_idx" ON "_real_estate_modules_v" USING btree ("parent_id");
  CREATE INDEX "_real_estate_modules_v_version_seo_version_seo_image_idx" ON "_real_estate_modules_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_real_estate_modules_v_version_version_created_by_idx" ON "_real_estate_modules_v" USING btree ("version_created_by_id");
  CREATE INDEX "_real_estate_modules_v_version_verification_version_veri_idx" ON "_real_estate_modules_v" USING btree ("version_verification_verified_by_id");
  CREATE INDEX "_real_estate_modules_v_version_version_updated_at_idx" ON "_real_estate_modules_v" USING btree ("version_updated_at");
  CREATE INDEX "_real_estate_modules_v_version_version_created_at_idx" ON "_real_estate_modules_v" USING btree ("version_created_at");
  CREATE INDEX "_real_estate_modules_v_version_version__status_idx" ON "_real_estate_modules_v" USING btree ("version__status");
  CREATE INDEX "_real_estate_modules_v_created_at_idx" ON "_real_estate_modules_v" USING btree ("created_at");
  CREATE INDEX "_real_estate_modules_v_updated_at_idx" ON "_real_estate_modules_v" USING btree ("updated_at");
  CREATE INDEX "_real_estate_modules_v_snapshot_idx" ON "_real_estate_modules_v" USING btree ("snapshot");
  CREATE INDEX "_real_estate_modules_v_published_locale_idx" ON "_real_estate_modules_v" USING btree ("published_locale");
  CREATE INDEX "_real_estate_modules_v_latest_idx" ON "_real_estate_modules_v" USING btree ("latest");
  CREATE INDEX "_real_estate_modules_v_autosave_idx" ON "_real_estate_modules_v" USING btree ("autosave");
  CREATE INDEX "_real_estate_modules_v_version_version_slug_idx" ON "_real_estate_modules_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_real_estate_modules_v_locales_locale_parent_id_unique" ON "_real_estate_modules_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_real_estate_modules_v_locales_parent_id_idx" ON "_real_estate_modules_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_real_estate_modules_v_rels_order_idx" ON "_real_estate_modules_v_rels" USING btree ("order");
  CREATE INDEX "_real_estate_modules_v_rels_parent_idx" ON "_real_estate_modules_v_rels" USING btree ("parent_id");
  CREATE INDEX "_real_estate_modules_v_rels_path_idx" ON "_real_estate_modules_v_rels" USING btree ("path");
  CREATE INDEX "_real_estate_modules_v_rels_locale_idx" ON "_real_estate_modules_v_rels" USING btree ("locale");
  CREATE INDEX "_real_estate_modules_v_rels_pages_id_idx" ON "_real_estate_modules_v_rels" USING btree ("pages_id","locale");
  CREATE INDEX "_real_estate_modules_v_rels_services_id_idx" ON "_real_estate_modules_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_real_estate_modules_v_rels_platforms_id_idx" ON "_real_estate_modules_v_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "_real_estate_modules_v_rels_odoo_services_id_idx" ON "_real_estate_modules_v_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "_real_estate_modules_v_rels_real_estate_modules_id_idx" ON "_real_estate_modules_v_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "_real_estate_modules_v_rels_industries_id_idx" ON "_real_estate_modules_v_rels" USING btree ("industries_id","locale");
  CREATE INDEX "_real_estate_modules_v_rels_case_studies_id_idx" ON "_real_estate_modules_v_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "_real_estate_modules_v_rels_articles_id_idx" ON "_real_estate_modules_v_rels" USING btree ("articles_id","locale");
  CREATE INDEX "industries_challenges_order_idx" ON "industries_challenges" USING btree ("_order");
  CREATE INDEX "industries_challenges_parent_id_idx" ON "industries_challenges" USING btree ("_parent_id");
  CREATE INDEX "industries_challenges_locale_idx" ON "industries_challenges" USING btree ("_locale");
  CREATE INDEX "industries_workflows_order_idx" ON "industries_workflows" USING btree ("_order");
  CREATE INDEX "industries_workflows_parent_id_idx" ON "industries_workflows" USING btree ("_parent_id");
  CREATE INDEX "industries_workflows_locale_idx" ON "industries_workflows" USING btree ("_locale");
  CREATE INDEX "industries_erp_requirements_order_idx" ON "industries_erp_requirements" USING btree ("_order");
  CREATE INDEX "industries_erp_requirements_parent_id_idx" ON "industries_erp_requirements" USING btree ("_parent_id");
  CREATE INDEX "industries_erp_requirements_locale_idx" ON "industries_erp_requirements" USING btree ("_locale");
  CREATE INDEX "industries_benefits_order_idx" ON "industries_benefits" USING btree ("_order");
  CREATE INDEX "industries_benefits_parent_id_idx" ON "industries_benefits" USING btree ("_parent_id");
  CREATE INDEX "industries_benefits_locale_idx" ON "industries_benefits" USING btree ("_locale");
  CREATE INDEX "industries_coll_order_idx" ON "industries_coll" USING btree ("_order");
  CREATE INDEX "industries_coll_parent_id_idx" ON "industries_coll" USING btree ("_parent_id");
  CREATE INDEX "industries_coll_path_idx" ON "industries_coll" USING btree ("_path");
  CREATE INDEX "industries_coll_locale_idx" ON "industries_coll" USING btree ("_locale");
  CREATE INDEX "industries_hero_order_idx" ON "industries_hero" USING btree ("_order");
  CREATE INDEX "industries_hero_parent_id_idx" ON "industries_hero" USING btree ("_parent_id");
  CREATE INDEX "industries_hero_path_idx" ON "industries_hero" USING btree ("_path");
  CREATE INDEX "industries_hero_locale_idx" ON "industries_hero" USING btree ("_locale");
  CREATE INDEX "industries_hero_image_idx" ON "industries_hero" USING btree ("image_id");
  CREATE INDEX "industries_rtxt_order_idx" ON "industries_rtxt" USING btree ("_order");
  CREATE INDEX "industries_rtxt_parent_id_idx" ON "industries_rtxt" USING btree ("_parent_id");
  CREATE INDEX "industries_rtxt_path_idx" ON "industries_rtxt" USING btree ("_path");
  CREATE INDEX "industries_rtxt_locale_idx" ON "industries_rtxt" USING btree ("_locale");
  CREATE INDEX "industries_imgtxt_order_idx" ON "industries_imgtxt" USING btree ("_order");
  CREATE INDEX "industries_imgtxt_parent_id_idx" ON "industries_imgtxt" USING btree ("_parent_id");
  CREATE INDEX "industries_imgtxt_path_idx" ON "industries_imgtxt" USING btree ("_path");
  CREATE INDEX "industries_imgtxt_locale_idx" ON "industries_imgtxt" USING btree ("_locale");
  CREATE INDEX "industries_imgtxt_image_idx" ON "industries_imgtxt" USING btree ("image_id");
  CREATE INDEX "industries_fimg_order_idx" ON "industries_fimg" USING btree ("_order");
  CREATE INDEX "industries_fimg_parent_id_idx" ON "industries_fimg" USING btree ("_parent_id");
  CREATE INDEX "industries_fimg_path_idx" ON "industries_fimg" USING btree ("_path");
  CREATE INDEX "industries_fimg_locale_idx" ON "industries_fimg" USING btree ("_locale");
  CREATE INDEX "industries_fimg_image_idx" ON "industries_fimg" USING btree ("image_id");
  CREATE INDEX "industries_video_order_idx" ON "industries_video" USING btree ("_order");
  CREATE INDEX "industries_video_parent_id_idx" ON "industries_video" USING btree ("_parent_id");
  CREATE INDEX "industries_video_path_idx" ON "industries_video" USING btree ("_path");
  CREATE INDEX "industries_video_locale_idx" ON "industries_video" USING btree ("_locale");
  CREATE INDEX "industries_video_file_idx" ON "industries_video" USING btree ("file_id");
  CREATE INDEX "industries_video_poster_idx" ON "industries_video" USING btree ("poster_id");
  CREATE INDEX "industries_scene_steps_order_idx" ON "industries_scene_steps" USING btree ("_order");
  CREATE INDEX "industries_scene_steps_parent_id_idx" ON "industries_scene_steps" USING btree ("_parent_id");
  CREATE INDEX "industries_scene_steps_locale_idx" ON "industries_scene_steps" USING btree ("_locale");
  CREATE INDEX "industries_scene_order_idx" ON "industries_scene" USING btree ("_order");
  CREATE INDEX "industries_scene_parent_id_idx" ON "industries_scene" USING btree ("_parent_id");
  CREATE INDEX "industries_scene_path_idx" ON "industries_scene" USING btree ("_path");
  CREATE INDEX "industries_scene_locale_idx" ON "industries_scene" USING btree ("_locale");
  CREATE INDEX "industries_scene_poster_idx" ON "industries_scene" USING btree ("poster_id");
  CREATE INDEX "industries_feat_items_order_idx" ON "industries_feat_items" USING btree ("_order");
  CREATE INDEX "industries_feat_items_parent_id_idx" ON "industries_feat_items" USING btree ("_parent_id");
  CREATE INDEX "industries_feat_items_locale_idx" ON "industries_feat_items" USING btree ("_locale");
  CREATE INDEX "industries_feat_order_idx" ON "industries_feat" USING btree ("_order");
  CREATE INDEX "industries_feat_parent_id_idx" ON "industries_feat" USING btree ("_parent_id");
  CREATE INDEX "industries_feat_path_idx" ON "industries_feat" USING btree ("_path");
  CREATE INDEX "industries_feat_locale_idx" ON "industries_feat" USING btree ("_locale");
  CREATE INDEX "industries_stats_items_order_idx" ON "industries_stats_items" USING btree ("_order");
  CREATE INDEX "industries_stats_items_parent_id_idx" ON "industries_stats_items" USING btree ("_parent_id");
  CREATE INDEX "industries_stats_items_locale_idx" ON "industries_stats_items" USING btree ("_locale");
  CREATE INDEX "industries_stats_order_idx" ON "industries_stats" USING btree ("_order");
  CREATE INDEX "industries_stats_parent_id_idx" ON "industries_stats" USING btree ("_parent_id");
  CREATE INDEX "industries_stats_path_idx" ON "industries_stats" USING btree ("_path");
  CREATE INDEX "industries_stats_locale_idx" ON "industries_stats" USING btree ("_locale");
  CREATE INDEX "industries_proc_steps_order_idx" ON "industries_proc_steps" USING btree ("_order");
  CREATE INDEX "industries_proc_steps_parent_id_idx" ON "industries_proc_steps" USING btree ("_parent_id");
  CREATE INDEX "industries_proc_steps_locale_idx" ON "industries_proc_steps" USING btree ("_locale");
  CREATE INDEX "industries_proc_order_idx" ON "industries_proc" USING btree ("_order");
  CREATE INDEX "industries_proc_parent_id_idx" ON "industries_proc" USING btree ("_parent_id");
  CREATE INDEX "industries_proc_path_idx" ON "industries_proc" USING btree ("_path");
  CREATE INDEX "industries_proc_locale_idx" ON "industries_proc" USING btree ("_locale");
  CREATE INDEX "industries_csshow_order_idx" ON "industries_csshow" USING btree ("_order");
  CREATE INDEX "industries_csshow_parent_id_idx" ON "industries_csshow" USING btree ("_parent_id");
  CREATE INDEX "industries_csshow_path_idx" ON "industries_csshow" USING btree ("_path");
  CREATE INDEX "industries_csshow_locale_idx" ON "industries_csshow" USING btree ("_locale");
  CREATE INDEX "industries_testi_order_idx" ON "industries_testi" USING btree ("_order");
  CREATE INDEX "industries_testi_parent_id_idx" ON "industries_testi" USING btree ("_parent_id");
  CREATE INDEX "industries_testi_path_idx" ON "industries_testi" USING btree ("_path");
  CREATE INDEX "industries_testi_locale_idx" ON "industries_testi" USING btree ("_locale");
  CREATE INDEX "industries_faq_items_order_idx" ON "industries_faq_items" USING btree ("_order");
  CREATE INDEX "industries_faq_items_parent_id_idx" ON "industries_faq_items" USING btree ("_parent_id");
  CREATE INDEX "industries_faq_items_locale_idx" ON "industries_faq_items" USING btree ("_locale");
  CREATE INDEX "industries_faq_order_idx" ON "industries_faq" USING btree ("_order");
  CREATE INDEX "industries_faq_parent_id_idx" ON "industries_faq" USING btree ("_parent_id");
  CREATE INDEX "industries_faq_path_idx" ON "industries_faq" USING btree ("_path");
  CREATE INDEX "industries_faq_locale_idx" ON "industries_faq" USING btree ("_locale");
  CREATE INDEX "industries_cta_order_idx" ON "industries_cta" USING btree ("_order");
  CREATE INDEX "industries_cta_parent_id_idx" ON "industries_cta" USING btree ("_parent_id");
  CREATE INDEX "industries_cta_path_idx" ON "industries_cta" USING btree ("_path");
  CREATE INDEX "industries_cta_locale_idx" ON "industries_cta" USING btree ("_locale");
  CREATE INDEX "industries_rel_order_idx" ON "industries_rel" USING btree ("_order");
  CREATE INDEX "industries_rel_parent_id_idx" ON "industries_rel" USING btree ("_parent_id");
  CREATE INDEX "industries_rel_path_idx" ON "industries_rel" USING btree ("_path");
  CREATE INDEX "industries_rel_locale_idx" ON "industries_rel" USING btree ("_locale");
  CREATE INDEX "industries_logos_logos_order_idx" ON "industries_logos_logos" USING btree ("_order");
  CREATE INDEX "industries_logos_logos_parent_id_idx" ON "industries_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "industries_logos_logos_locale_idx" ON "industries_logos_logos" USING btree ("_locale");
  CREATE INDEX "industries_logos_logos_logo_idx" ON "industries_logos_logos" USING btree ("logo_id");
  CREATE INDEX "industries_logos_order_idx" ON "industries_logos" USING btree ("_order");
  CREATE INDEX "industries_logos_parent_id_idx" ON "industries_logos" USING btree ("_parent_id");
  CREATE INDEX "industries_logos_path_idx" ON "industries_logos" USING btree ("_path");
  CREATE INDEX "industries_logos_locale_idx" ON "industries_logos" USING btree ("_locale");
  CREATE INDEX "industries_modx_order_idx" ON "industries_modx" USING btree ("_order");
  CREATE INDEX "industries_modx_parent_id_idx" ON "industries_modx" USING btree ("_parent_id");
  CREATE INDEX "industries_modx_path_idx" ON "industries_modx" USING btree ("_path");
  CREATE INDEX "industries_modx_locale_idx" ON "industries_modx" USING btree ("_locale");
  CREATE INDEX "industries_cmp_columns_order_idx" ON "industries_cmp_columns" USING btree ("_order");
  CREATE INDEX "industries_cmp_columns_parent_id_idx" ON "industries_cmp_columns" USING btree ("_parent_id");
  CREATE INDEX "industries_cmp_columns_locale_idx" ON "industries_cmp_columns" USING btree ("_locale");
  CREATE INDEX "industries_cmp_rows_cells_order_idx" ON "industries_cmp_rows_cells" USING btree ("_order");
  CREATE INDEX "industries_cmp_rows_cells_parent_id_idx" ON "industries_cmp_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "industries_cmp_rows_cells_locale_idx" ON "industries_cmp_rows_cells" USING btree ("_locale");
  CREATE INDEX "industries_cmp_rows_order_idx" ON "industries_cmp_rows" USING btree ("_order");
  CREATE INDEX "industries_cmp_rows_parent_id_idx" ON "industries_cmp_rows" USING btree ("_parent_id");
  CREATE INDEX "industries_cmp_rows_locale_idx" ON "industries_cmp_rows" USING btree ("_locale");
  CREATE INDEX "industries_cmp_order_idx" ON "industries_cmp" USING btree ("_order");
  CREATE INDEX "industries_cmp_parent_id_idx" ON "industries_cmp" USING btree ("_parent_id");
  CREATE INDEX "industries_cmp_path_idx" ON "industries_cmp" USING btree ("_path");
  CREATE INDEX "industries_cmp_locale_idx" ON "industries_cmp" USING btree ("_locale");
  CREATE INDEX "industries_content_placeholders_order_idx" ON "industries_content_placeholders" USING btree ("_order");
  CREATE INDEX "industries_content_placeholders_parent_id_idx" ON "industries_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "industries_image_idx" ON "industries" USING btree ("image_id");
  CREATE INDEX "industries_seo_seo_image_idx" ON "industries" USING btree ("seo_image_id");
  CREATE INDEX "industries_created_by_idx" ON "industries" USING btree ("created_by_id");
  CREATE INDEX "industries_updated_at_idx" ON "industries" USING btree ("updated_at");
  CREATE INDEX "industries_created_at_idx" ON "industries" USING btree ("created_at");
  CREATE INDEX "industries__status_idx" ON "industries" USING btree ("_status");
  CREATE UNIQUE INDEX "industries_slug_idx" ON "industries_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "industries_locales_locale_parent_id_unique" ON "industries_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "industries_locales_parent_id_idx" ON "industries_locales" USING btree ("_parent_id");
  CREATE INDEX "industries_rels_order_idx" ON "industries_rels" USING btree ("order");
  CREATE INDEX "industries_rels_parent_idx" ON "industries_rels" USING btree ("parent_id");
  CREATE INDEX "industries_rels_path_idx" ON "industries_rels" USING btree ("path");
  CREATE INDEX "industries_rels_locale_idx" ON "industries_rels" USING btree ("locale");
  CREATE INDEX "industries_rels_pages_id_idx" ON "industries_rels" USING btree ("pages_id","locale");
  CREATE INDEX "industries_rels_services_id_idx" ON "industries_rels" USING btree ("services_id","locale");
  CREATE INDEX "industries_rels_platforms_id_idx" ON "industries_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "industries_rels_odoo_services_id_idx" ON "industries_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "industries_rels_real_estate_modules_id_idx" ON "industries_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "industries_rels_industries_id_idx" ON "industries_rels" USING btree ("industries_id","locale");
  CREATE INDEX "industries_rels_case_studies_id_idx" ON "industries_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "industries_rels_articles_id_idx" ON "industries_rels" USING btree ("articles_id","locale");
  CREATE INDEX "_industries_v_version_challenges_order_idx" ON "_industries_v_version_challenges" USING btree ("_order");
  CREATE INDEX "_industries_v_version_challenges_parent_id_idx" ON "_industries_v_version_challenges" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_version_challenges_locale_idx" ON "_industries_v_version_challenges" USING btree ("_locale");
  CREATE INDEX "_industries_v_version_workflows_order_idx" ON "_industries_v_version_workflows" USING btree ("_order");
  CREATE INDEX "_industries_v_version_workflows_parent_id_idx" ON "_industries_v_version_workflows" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_version_workflows_locale_idx" ON "_industries_v_version_workflows" USING btree ("_locale");
  CREATE INDEX "_industries_v_version_erp_requirements_order_idx" ON "_industries_v_version_erp_requirements" USING btree ("_order");
  CREATE INDEX "_industries_v_version_erp_requirements_parent_id_idx" ON "_industries_v_version_erp_requirements" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_version_erp_requirements_locale_idx" ON "_industries_v_version_erp_requirements" USING btree ("_locale");
  CREATE INDEX "_industries_v_version_benefits_order_idx" ON "_industries_v_version_benefits" USING btree ("_order");
  CREATE INDEX "_industries_v_version_benefits_parent_id_idx" ON "_industries_v_version_benefits" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_version_benefits_locale_idx" ON "_industries_v_version_benefits" USING btree ("_locale");
  CREATE INDEX "__industries_v_coll_v_order_idx" ON "__industries_v_coll_v" USING btree ("_order");
  CREATE INDEX "__industries_v_coll_v_parent_id_idx" ON "__industries_v_coll_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_coll_v_path_idx" ON "__industries_v_coll_v" USING btree ("_path");
  CREATE INDEX "__industries_v_coll_v_locale_idx" ON "__industries_v_coll_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_hero_v_order_idx" ON "__industries_v_hero_v" USING btree ("_order");
  CREATE INDEX "__industries_v_hero_v_parent_id_idx" ON "__industries_v_hero_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_hero_v_path_idx" ON "__industries_v_hero_v" USING btree ("_path");
  CREATE INDEX "__industries_v_hero_v_locale_idx" ON "__industries_v_hero_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_hero_v_image_idx" ON "__industries_v_hero_v" USING btree ("image_id");
  CREATE INDEX "__industries_v_rtxt_v_order_idx" ON "__industries_v_rtxt_v" USING btree ("_order");
  CREATE INDEX "__industries_v_rtxt_v_parent_id_idx" ON "__industries_v_rtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_rtxt_v_path_idx" ON "__industries_v_rtxt_v" USING btree ("_path");
  CREATE INDEX "__industries_v_rtxt_v_locale_idx" ON "__industries_v_rtxt_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_imgtxt_v_order_idx" ON "__industries_v_imgtxt_v" USING btree ("_order");
  CREATE INDEX "__industries_v_imgtxt_v_parent_id_idx" ON "__industries_v_imgtxt_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_imgtxt_v_path_idx" ON "__industries_v_imgtxt_v" USING btree ("_path");
  CREATE INDEX "__industries_v_imgtxt_v_locale_idx" ON "__industries_v_imgtxt_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_imgtxt_v_image_idx" ON "__industries_v_imgtxt_v" USING btree ("image_id");
  CREATE INDEX "__industries_v_fimg_v_order_idx" ON "__industries_v_fimg_v" USING btree ("_order");
  CREATE INDEX "__industries_v_fimg_v_parent_id_idx" ON "__industries_v_fimg_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_fimg_v_path_idx" ON "__industries_v_fimg_v" USING btree ("_path");
  CREATE INDEX "__industries_v_fimg_v_locale_idx" ON "__industries_v_fimg_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_fimg_v_image_idx" ON "__industries_v_fimg_v" USING btree ("image_id");
  CREATE INDEX "__industries_v_video_v_order_idx" ON "__industries_v_video_v" USING btree ("_order");
  CREATE INDEX "__industries_v_video_v_parent_id_idx" ON "__industries_v_video_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_video_v_path_idx" ON "__industries_v_video_v" USING btree ("_path");
  CREATE INDEX "__industries_v_video_v_locale_idx" ON "__industries_v_video_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_video_v_file_idx" ON "__industries_v_video_v" USING btree ("file_id");
  CREATE INDEX "__industries_v_video_v_poster_idx" ON "__industries_v_video_v" USING btree ("poster_id");
  CREATE INDEX "__industries_v_scene_v_steps_order_idx" ON "__industries_v_scene_v_steps" USING btree ("_order");
  CREATE INDEX "__industries_v_scene_v_steps_parent_id_idx" ON "__industries_v_scene_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_scene_v_steps_locale_idx" ON "__industries_v_scene_v_steps" USING btree ("_locale");
  CREATE INDEX "__industries_v_scene_v_order_idx" ON "__industries_v_scene_v" USING btree ("_order");
  CREATE INDEX "__industries_v_scene_v_parent_id_idx" ON "__industries_v_scene_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_scene_v_path_idx" ON "__industries_v_scene_v" USING btree ("_path");
  CREATE INDEX "__industries_v_scene_v_locale_idx" ON "__industries_v_scene_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_scene_v_poster_idx" ON "__industries_v_scene_v" USING btree ("poster_id");
  CREATE INDEX "__industries_v_feat_v_items_order_idx" ON "__industries_v_feat_v_items" USING btree ("_order");
  CREATE INDEX "__industries_v_feat_v_items_parent_id_idx" ON "__industries_v_feat_v_items" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_feat_v_items_locale_idx" ON "__industries_v_feat_v_items" USING btree ("_locale");
  CREATE INDEX "__industries_v_feat_v_order_idx" ON "__industries_v_feat_v" USING btree ("_order");
  CREATE INDEX "__industries_v_feat_v_parent_id_idx" ON "__industries_v_feat_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_feat_v_path_idx" ON "__industries_v_feat_v" USING btree ("_path");
  CREATE INDEX "__industries_v_feat_v_locale_idx" ON "__industries_v_feat_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_stats_v_items_order_idx" ON "__industries_v_stats_v_items" USING btree ("_order");
  CREATE INDEX "__industries_v_stats_v_items_parent_id_idx" ON "__industries_v_stats_v_items" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_stats_v_items_locale_idx" ON "__industries_v_stats_v_items" USING btree ("_locale");
  CREATE INDEX "__industries_v_stats_v_order_idx" ON "__industries_v_stats_v" USING btree ("_order");
  CREATE INDEX "__industries_v_stats_v_parent_id_idx" ON "__industries_v_stats_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_stats_v_path_idx" ON "__industries_v_stats_v" USING btree ("_path");
  CREATE INDEX "__industries_v_stats_v_locale_idx" ON "__industries_v_stats_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_proc_v_steps_order_idx" ON "__industries_v_proc_v_steps" USING btree ("_order");
  CREATE INDEX "__industries_v_proc_v_steps_parent_id_idx" ON "__industries_v_proc_v_steps" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_proc_v_steps_locale_idx" ON "__industries_v_proc_v_steps" USING btree ("_locale");
  CREATE INDEX "__industries_v_proc_v_order_idx" ON "__industries_v_proc_v" USING btree ("_order");
  CREATE INDEX "__industries_v_proc_v_parent_id_idx" ON "__industries_v_proc_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_proc_v_path_idx" ON "__industries_v_proc_v" USING btree ("_path");
  CREATE INDEX "__industries_v_proc_v_locale_idx" ON "__industries_v_proc_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_csshow_v_order_idx" ON "__industries_v_csshow_v" USING btree ("_order");
  CREATE INDEX "__industries_v_csshow_v_parent_id_idx" ON "__industries_v_csshow_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_csshow_v_path_idx" ON "__industries_v_csshow_v" USING btree ("_path");
  CREATE INDEX "__industries_v_csshow_v_locale_idx" ON "__industries_v_csshow_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_testi_v_order_idx" ON "__industries_v_testi_v" USING btree ("_order");
  CREATE INDEX "__industries_v_testi_v_parent_id_idx" ON "__industries_v_testi_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_testi_v_path_idx" ON "__industries_v_testi_v" USING btree ("_path");
  CREATE INDEX "__industries_v_testi_v_locale_idx" ON "__industries_v_testi_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_faq_v_items_order_idx" ON "__industries_v_faq_v_items" USING btree ("_order");
  CREATE INDEX "__industries_v_faq_v_items_parent_id_idx" ON "__industries_v_faq_v_items" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_faq_v_items_locale_idx" ON "__industries_v_faq_v_items" USING btree ("_locale");
  CREATE INDEX "__industries_v_faq_v_order_idx" ON "__industries_v_faq_v" USING btree ("_order");
  CREATE INDEX "__industries_v_faq_v_parent_id_idx" ON "__industries_v_faq_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_faq_v_path_idx" ON "__industries_v_faq_v" USING btree ("_path");
  CREATE INDEX "__industries_v_faq_v_locale_idx" ON "__industries_v_faq_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_cta_v_order_idx" ON "__industries_v_cta_v" USING btree ("_order");
  CREATE INDEX "__industries_v_cta_v_parent_id_idx" ON "__industries_v_cta_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_cta_v_path_idx" ON "__industries_v_cta_v" USING btree ("_path");
  CREATE INDEX "__industries_v_cta_v_locale_idx" ON "__industries_v_cta_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_rel_v_order_idx" ON "__industries_v_rel_v" USING btree ("_order");
  CREATE INDEX "__industries_v_rel_v_parent_id_idx" ON "__industries_v_rel_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_rel_v_path_idx" ON "__industries_v_rel_v" USING btree ("_path");
  CREATE INDEX "__industries_v_rel_v_locale_idx" ON "__industries_v_rel_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_logos_v_logos_order_idx" ON "__industries_v_logos_v_logos" USING btree ("_order");
  CREATE INDEX "__industries_v_logos_v_logos_parent_id_idx" ON "__industries_v_logos_v_logos" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_logos_v_logos_locale_idx" ON "__industries_v_logos_v_logos" USING btree ("_locale");
  CREATE INDEX "__industries_v_logos_v_logos_logo_idx" ON "__industries_v_logos_v_logos" USING btree ("logo_id");
  CREATE INDEX "__industries_v_logos_v_order_idx" ON "__industries_v_logos_v" USING btree ("_order");
  CREATE INDEX "__industries_v_logos_v_parent_id_idx" ON "__industries_v_logos_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_logos_v_path_idx" ON "__industries_v_logos_v" USING btree ("_path");
  CREATE INDEX "__industries_v_logos_v_locale_idx" ON "__industries_v_logos_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_modx_v_order_idx" ON "__industries_v_modx_v" USING btree ("_order");
  CREATE INDEX "__industries_v_modx_v_parent_id_idx" ON "__industries_v_modx_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_modx_v_path_idx" ON "__industries_v_modx_v" USING btree ("_path");
  CREATE INDEX "__industries_v_modx_v_locale_idx" ON "__industries_v_modx_v" USING btree ("_locale");
  CREATE INDEX "__industries_v_cmp_v_columns_order_idx" ON "__industries_v_cmp_v_columns" USING btree ("_order");
  CREATE INDEX "__industries_v_cmp_v_columns_parent_id_idx" ON "__industries_v_cmp_v_columns" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_cmp_v_columns_locale_idx" ON "__industries_v_cmp_v_columns" USING btree ("_locale");
  CREATE INDEX "__industries_v_cmp_v_rows_cells_order_idx" ON "__industries_v_cmp_v_rows_cells" USING btree ("_order");
  CREATE INDEX "__industries_v_cmp_v_rows_cells_parent_id_idx" ON "__industries_v_cmp_v_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_cmp_v_rows_cells_locale_idx" ON "__industries_v_cmp_v_rows_cells" USING btree ("_locale");
  CREATE INDEX "__industries_v_cmp_v_rows_order_idx" ON "__industries_v_cmp_v_rows" USING btree ("_order");
  CREATE INDEX "__industries_v_cmp_v_rows_parent_id_idx" ON "__industries_v_cmp_v_rows" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_cmp_v_rows_locale_idx" ON "__industries_v_cmp_v_rows" USING btree ("_locale");
  CREATE INDEX "__industries_v_cmp_v_order_idx" ON "__industries_v_cmp_v" USING btree ("_order");
  CREATE INDEX "__industries_v_cmp_v_parent_id_idx" ON "__industries_v_cmp_v" USING btree ("_parent_id");
  CREATE INDEX "__industries_v_cmp_v_path_idx" ON "__industries_v_cmp_v" USING btree ("_path");
  CREATE INDEX "__industries_v_cmp_v_locale_idx" ON "__industries_v_cmp_v" USING btree ("_locale");
  CREATE INDEX "_industries_v_version_content_placeholders_order_idx" ON "_industries_v_version_content_placeholders" USING btree ("_order");
  CREATE INDEX "_industries_v_version_content_placeholders_parent_id_idx" ON "_industries_v_version_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_parent_idx" ON "_industries_v" USING btree ("parent_id");
  CREATE INDEX "_industries_v_version_version_image_idx" ON "_industries_v" USING btree ("version_image_id");
  CREATE INDEX "_industries_v_version_seo_version_seo_image_idx" ON "_industries_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_industries_v_version_version_created_by_idx" ON "_industries_v" USING btree ("version_created_by_id");
  CREATE INDEX "_industries_v_version_version_updated_at_idx" ON "_industries_v" USING btree ("version_updated_at");
  CREATE INDEX "_industries_v_version_version_created_at_idx" ON "_industries_v" USING btree ("version_created_at");
  CREATE INDEX "_industries_v_version_version__status_idx" ON "_industries_v" USING btree ("version__status");
  CREATE INDEX "_industries_v_created_at_idx" ON "_industries_v" USING btree ("created_at");
  CREATE INDEX "_industries_v_updated_at_idx" ON "_industries_v" USING btree ("updated_at");
  CREATE INDEX "_industries_v_snapshot_idx" ON "_industries_v" USING btree ("snapshot");
  CREATE INDEX "_industries_v_published_locale_idx" ON "_industries_v" USING btree ("published_locale");
  CREATE INDEX "_industries_v_latest_idx" ON "_industries_v" USING btree ("latest");
  CREATE INDEX "_industries_v_autosave_idx" ON "_industries_v" USING btree ("autosave");
  CREATE INDEX "_industries_v_version_version_slug_idx" ON "_industries_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_industries_v_locales_locale_parent_id_unique" ON "_industries_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_industries_v_locales_parent_id_idx" ON "_industries_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_rels_order_idx" ON "_industries_v_rels" USING btree ("order");
  CREATE INDEX "_industries_v_rels_parent_idx" ON "_industries_v_rels" USING btree ("parent_id");
  CREATE INDEX "_industries_v_rels_path_idx" ON "_industries_v_rels" USING btree ("path");
  CREATE INDEX "_industries_v_rels_locale_idx" ON "_industries_v_rels" USING btree ("locale");
  CREATE INDEX "_industries_v_rels_pages_id_idx" ON "_industries_v_rels" USING btree ("pages_id","locale");
  CREATE INDEX "_industries_v_rels_services_id_idx" ON "_industries_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_industries_v_rels_platforms_id_idx" ON "_industries_v_rels" USING btree ("platforms_id","locale");
  CREATE INDEX "_industries_v_rels_odoo_services_id_idx" ON "_industries_v_rels" USING btree ("odoo_services_id","locale");
  CREATE INDEX "_industries_v_rels_real_estate_modules_id_idx" ON "_industries_v_rels" USING btree ("real_estate_modules_id","locale");
  CREATE INDEX "_industries_v_rels_industries_id_idx" ON "_industries_v_rels" USING btree ("industries_id","locale");
  CREATE INDEX "_industries_v_rels_case_studies_id_idx" ON "_industries_v_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "_industries_v_rels_articles_id_idx" ON "_industries_v_rels" USING btree ("articles_id","locale");
  CREATE INDEX "case_studies_existing_problems_order_idx" ON "case_studies_existing_problems" USING btree ("_order");
  CREATE INDEX "case_studies_existing_problems_parent_id_idx" ON "case_studies_existing_problems" USING btree ("_parent_id");
  CREATE INDEX "case_studies_existing_problems_locale_idx" ON "case_studies_existing_problems" USING btree ("_locale");
  CREATE INDEX "case_studies_other_technology_order_idx" ON "case_studies_other_technology" USING btree ("_order");
  CREATE INDEX "case_studies_other_technology_parent_id_idx" ON "case_studies_other_technology" USING btree ("_parent_id");
  CREATE INDEX "case_studies_other_technology_locale_idx" ON "case_studies_other_technology" USING btree ("_locale");
  CREATE INDEX "case_studies_integrations_order_idx" ON "case_studies_integrations" USING btree ("_order");
  CREATE INDEX "case_studies_integrations_parent_id_idx" ON "case_studies_integrations" USING btree ("_parent_id");
  CREATE INDEX "case_studies_integrations_locale_idx" ON "case_studies_integrations" USING btree ("_locale");
  CREATE INDEX "case_studies_metrics_order_idx" ON "case_studies_metrics" USING btree ("_order");
  CREATE INDEX "case_studies_metrics_parent_id_idx" ON "case_studies_metrics" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "case_studies_metrics_locales_locale_parent_id_unique" ON "case_studies_metrics_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "case_studies_metrics_locales_parent_id_idx" ON "case_studies_metrics_locales" USING btree ("_parent_id");
  CREATE INDEX "case_studies_content_placeholders_order_idx" ON "case_studies_content_placeholders" USING btree ("_order");
  CREATE INDEX "case_studies_content_placeholders_parent_id_idx" ON "case_studies_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "case_studies_client_client_logo_idx" ON "case_studies" USING btree ("client_logo_id");
  CREATE INDEX "case_studies_industry_idx" ON "case_studies" USING btree ("industry_id");
  CREATE INDEX "case_studies_testimonial_testimonial_consent_record_idx" ON "case_studies" USING btree ("testimonial_consent_record_id");
  CREATE INDEX "case_studies_cover_image_idx" ON "case_studies" USING btree ("cover_image_id");
  CREATE INDEX "case_studies_seo_seo_image_idx" ON "case_studies" USING btree ("seo_image_id");
  CREATE INDEX "case_studies_created_by_idx" ON "case_studies" USING btree ("created_by_id");
  CREATE INDEX "case_studies_verification_verification_verified_by_idx" ON "case_studies" USING btree ("verification_verified_by_id");
  CREATE INDEX "case_studies_updated_at_idx" ON "case_studies" USING btree ("updated_at");
  CREATE INDEX "case_studies_created_at_idx" ON "case_studies" USING btree ("created_at");
  CREATE INDEX "case_studies__status_idx" ON "case_studies" USING btree ("_status");
  CREATE UNIQUE INDEX "case_studies_slug_idx" ON "case_studies_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "case_studies_locales_locale_parent_id_unique" ON "case_studies_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "case_studies_locales_parent_id_idx" ON "case_studies_locales" USING btree ("_parent_id");
  CREATE INDEX "case_studies_rels_order_idx" ON "case_studies_rels" USING btree ("order");
  CREATE INDEX "case_studies_rels_parent_idx" ON "case_studies_rels" USING btree ("parent_id");
  CREATE INDEX "case_studies_rels_path_idx" ON "case_studies_rels" USING btree ("path");
  CREATE INDEX "case_studies_rels_platforms_id_idx" ON "case_studies_rels" USING btree ("platforms_id");
  CREATE INDEX "case_studies_rels_services_id_idx" ON "case_studies_rels" USING btree ("services_id");
  CREATE INDEX "_case_studies_v_version_existing_problems_order_idx" ON "_case_studies_v_version_existing_problems" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_existing_problems_parent_id_idx" ON "_case_studies_v_version_existing_problems" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_existing_problems_locale_idx" ON "_case_studies_v_version_existing_problems" USING btree ("_locale");
  CREATE INDEX "_case_studies_v_version_other_technology_order_idx" ON "_case_studies_v_version_other_technology" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_other_technology_parent_id_idx" ON "_case_studies_v_version_other_technology" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_other_technology_locale_idx" ON "_case_studies_v_version_other_technology" USING btree ("_locale");
  CREATE INDEX "_case_studies_v_version_integrations_order_idx" ON "_case_studies_v_version_integrations" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_integrations_parent_id_idx" ON "_case_studies_v_version_integrations" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_integrations_locale_idx" ON "_case_studies_v_version_integrations" USING btree ("_locale");
  CREATE INDEX "_case_studies_v_version_metrics_order_idx" ON "_case_studies_v_version_metrics" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_metrics_parent_id_idx" ON "_case_studies_v_version_metrics" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_case_studies_v_version_metrics_locales_locale_parent_id_uni" ON "_case_studies_v_version_metrics_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_case_studies_v_version_metrics_locales_parent_id_idx" ON "_case_studies_v_version_metrics_locales" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_content_placeholders_order_idx" ON "_case_studies_v_version_content_placeholders" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_content_placeholders_parent_id_idx" ON "_case_studies_v_version_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_parent_idx" ON "_case_studies_v" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_version_client_version_client_logo_idx" ON "_case_studies_v" USING btree ("version_client_logo_id");
  CREATE INDEX "_case_studies_v_version_version_industry_idx" ON "_case_studies_v" USING btree ("version_industry_id");
  CREATE INDEX "_case_studies_v_version_testimonial_version_testimonial__idx" ON "_case_studies_v" USING btree ("version_testimonial_consent_record_id");
  CREATE INDEX "_case_studies_v_version_version_cover_image_idx" ON "_case_studies_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_case_studies_v_version_seo_version_seo_image_idx" ON "_case_studies_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_case_studies_v_version_version_created_by_idx" ON "_case_studies_v" USING btree ("version_created_by_id");
  CREATE INDEX "_case_studies_v_version_verification_version_verificatio_idx" ON "_case_studies_v" USING btree ("version_verification_verified_by_id");
  CREATE INDEX "_case_studies_v_version_version_updated_at_idx" ON "_case_studies_v" USING btree ("version_updated_at");
  CREATE INDEX "_case_studies_v_version_version_created_at_idx" ON "_case_studies_v" USING btree ("version_created_at");
  CREATE INDEX "_case_studies_v_version_version__status_idx" ON "_case_studies_v" USING btree ("version__status");
  CREATE INDEX "_case_studies_v_created_at_idx" ON "_case_studies_v" USING btree ("created_at");
  CREATE INDEX "_case_studies_v_updated_at_idx" ON "_case_studies_v" USING btree ("updated_at");
  CREATE INDEX "_case_studies_v_snapshot_idx" ON "_case_studies_v" USING btree ("snapshot");
  CREATE INDEX "_case_studies_v_published_locale_idx" ON "_case_studies_v" USING btree ("published_locale");
  CREATE INDEX "_case_studies_v_latest_idx" ON "_case_studies_v" USING btree ("latest");
  CREATE INDEX "_case_studies_v_autosave_idx" ON "_case_studies_v" USING btree ("autosave");
  CREATE INDEX "_case_studies_v_version_version_slug_idx" ON "_case_studies_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_case_studies_v_locales_locale_parent_id_unique" ON "_case_studies_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_case_studies_v_locales_parent_id_idx" ON "_case_studies_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_rels_order_idx" ON "_case_studies_v_rels" USING btree ("order");
  CREATE INDEX "_case_studies_v_rels_parent_idx" ON "_case_studies_v_rels" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_rels_path_idx" ON "_case_studies_v_rels" USING btree ("path");
  CREATE INDEX "_case_studies_v_rels_platforms_id_idx" ON "_case_studies_v_rels" USING btree ("platforms_id");
  CREATE INDEX "_case_studies_v_rels_services_id_idx" ON "_case_studies_v_rels" USING btree ("services_id");
  CREATE INDEX "articles_content_placeholders_order_idx" ON "articles_content_placeholders" USING btree ("_order");
  CREATE INDEX "articles_content_placeholders_parent_id_idx" ON "articles_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "articles_cover_image_idx" ON "articles" USING btree ("cover_image_id");
  CREATE INDEX "articles_seo_seo_image_idx" ON "articles" USING btree ("seo_image_id");
  CREATE INDEX "articles_created_by_idx" ON "articles" USING btree ("created_by_id");
  CREATE INDEX "articles_updated_at_idx" ON "articles" USING btree ("updated_at");
  CREATE INDEX "articles_created_at_idx" ON "articles" USING btree ("created_at");
  CREATE INDEX "articles__status_idx" ON "articles" USING btree ("_status");
  CREATE UNIQUE INDEX "articles_slug_idx" ON "articles_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "articles_locales_locale_parent_id_unique" ON "articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_locales_parent_id_idx" ON "articles_locales" USING btree ("_parent_id");
  CREATE INDEX "articles_rels_order_idx" ON "articles_rels" USING btree ("order");
  CREATE INDEX "articles_rels_parent_idx" ON "articles_rels" USING btree ("parent_id");
  CREATE INDEX "articles_rels_path_idx" ON "articles_rels" USING btree ("path");
  CREATE INDEX "articles_rels_authors_id_idx" ON "articles_rels" USING btree ("authors_id");
  CREATE INDEX "articles_rels_categories_id_idx" ON "articles_rels" USING btree ("categories_id");
  CREATE INDEX "articles_rels_tags_id_idx" ON "articles_rels" USING btree ("tags_id");
  CREATE INDEX "articles_rels_articles_id_idx" ON "articles_rels" USING btree ("articles_id");
  CREATE INDEX "articles_rels_services_id_idx" ON "articles_rels" USING btree ("services_id");
  CREATE INDEX "articles_rels_platforms_id_idx" ON "articles_rels" USING btree ("platforms_id");
  CREATE INDEX "articles_rels_industries_id_idx" ON "articles_rels" USING btree ("industries_id");
  CREATE INDEX "articles_rels_case_studies_id_idx" ON "articles_rels" USING btree ("case_studies_id");
  CREATE INDEX "_articles_v_version_content_placeholders_order_idx" ON "_articles_v_version_content_placeholders" USING btree ("_order");
  CREATE INDEX "_articles_v_version_content_placeholders_parent_id_idx" ON "_articles_v_version_content_placeholders" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_parent_idx" ON "_articles_v" USING btree ("parent_id");
  CREATE INDEX "_articles_v_version_version_cover_image_idx" ON "_articles_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_articles_v_version_seo_version_seo_image_idx" ON "_articles_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_articles_v_version_version_created_by_idx" ON "_articles_v" USING btree ("version_created_by_id");
  CREATE INDEX "_articles_v_version_version_updated_at_idx" ON "_articles_v" USING btree ("version_updated_at");
  CREATE INDEX "_articles_v_version_version_created_at_idx" ON "_articles_v" USING btree ("version_created_at");
  CREATE INDEX "_articles_v_version_version__status_idx" ON "_articles_v" USING btree ("version__status");
  CREATE INDEX "_articles_v_created_at_idx" ON "_articles_v" USING btree ("created_at");
  CREATE INDEX "_articles_v_updated_at_idx" ON "_articles_v" USING btree ("updated_at");
  CREATE INDEX "_articles_v_snapshot_idx" ON "_articles_v" USING btree ("snapshot");
  CREATE INDEX "_articles_v_published_locale_idx" ON "_articles_v" USING btree ("published_locale");
  CREATE INDEX "_articles_v_latest_idx" ON "_articles_v" USING btree ("latest");
  CREATE INDEX "_articles_v_autosave_idx" ON "_articles_v" USING btree ("autosave");
  CREATE INDEX "_articles_v_version_version_slug_idx" ON "_articles_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_articles_v_locales_locale_parent_id_unique" ON "_articles_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_locales_parent_id_idx" ON "_articles_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_rels_order_idx" ON "_articles_v_rels" USING btree ("order");
  CREATE INDEX "_articles_v_rels_parent_idx" ON "_articles_v_rels" USING btree ("parent_id");
  CREATE INDEX "_articles_v_rels_path_idx" ON "_articles_v_rels" USING btree ("path");
  CREATE INDEX "_articles_v_rels_authors_id_idx" ON "_articles_v_rels" USING btree ("authors_id");
  CREATE INDEX "_articles_v_rels_categories_id_idx" ON "_articles_v_rels" USING btree ("categories_id");
  CREATE INDEX "_articles_v_rels_tags_id_idx" ON "_articles_v_rels" USING btree ("tags_id");
  CREATE INDEX "_articles_v_rels_articles_id_idx" ON "_articles_v_rels" USING btree ("articles_id");
  CREATE INDEX "_articles_v_rels_services_id_idx" ON "_articles_v_rels" USING btree ("services_id");
  CREATE INDEX "_articles_v_rels_platforms_id_idx" ON "_articles_v_rels" USING btree ("platforms_id");
  CREATE INDEX "_articles_v_rels_industries_id_idx" ON "_articles_v_rels" USING btree ("industries_id");
  CREATE INDEX "_articles_v_rels_case_studies_id_idx" ON "_articles_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumb_sizes_thumb_filename_idx" ON "media" USING btree ("sizes_thumb_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_wide_sizes_wide_filename_idx" ON "media" USING btree ("sizes_wide_filename");
  CREATE INDEX "media_sizes_full_sizes_full_filename_idx" ON "media" USING btree ("sizes_full_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "private_documents_updated_at_idx" ON "private_documents" USING btree ("updated_at");
  CREATE INDEX "private_documents_created_at_idx" ON "private_documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "private_documents_filename_idx" ON "private_documents" USING btree ("filename");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "categories_locales_locale_parent_id_unique" ON "categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "categories_locales_parent_id_idx" ON "categories_locales" USING btree ("_parent_id");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE UNIQUE INDEX "tags_slug_idx" ON "tags_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "tags_locales_locale_parent_id_unique" ON "tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "tags_locales_parent_id_idx" ON "tags_locales" USING btree ("_parent_id");
  CREATE INDEX "authors_links_order_idx" ON "authors_links" USING btree ("_order");
  CREATE INDEX "authors_links_parent_id_idx" ON "authors_links" USING btree ("_parent_id");
  CREATE INDEX "authors_photo_idx" ON "authors" USING btree ("photo_id");
  CREATE INDEX "authors_updated_at_idx" ON "authors" USING btree ("updated_at");
  CREATE INDEX "authors_created_at_idx" ON "authors" USING btree ("created_at");
  CREATE UNIQUE INDEX "authors_slug_idx" ON "authors_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "authors_locales_locale_parent_id_unique" ON "authors_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "authors_locales_parent_id_idx" ON "authors_locales" USING btree ("_parent_id");
  CREATE INDEX "team_members_credentials_order_idx" ON "team_members_credentials" USING btree ("_order");
  CREATE INDEX "team_members_credentials_parent_id_idx" ON "team_members_credentials" USING btree ("_parent_id");
  CREATE INDEX "team_members_photo_idx" ON "team_members" USING btree ("photo_id");
  CREATE INDEX "team_members_created_by_idx" ON "team_members" USING btree ("created_by_id");
  CREATE INDEX "team_members_verification_verification_verified_by_idx" ON "team_members" USING btree ("verification_verified_by_id");
  CREATE INDEX "team_members_updated_at_idx" ON "team_members" USING btree ("updated_at");
  CREATE INDEX "team_members_created_at_idx" ON "team_members" USING btree ("created_at");
  CREATE INDEX "team_members__status_idx" ON "team_members" USING btree ("_status");
  CREATE UNIQUE INDEX "team_members_locales_locale_parent_id_unique" ON "team_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "team_members_locales_parent_id_idx" ON "team_members_locales" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_version_credentials_order_idx" ON "_team_members_v_version_credentials" USING btree ("_order");
  CREATE INDEX "_team_members_v_version_credentials_parent_id_idx" ON "_team_members_v_version_credentials" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_parent_idx" ON "_team_members_v" USING btree ("parent_id");
  CREATE INDEX "_team_members_v_version_version_photo_idx" ON "_team_members_v" USING btree ("version_photo_id");
  CREATE INDEX "_team_members_v_version_version_created_by_idx" ON "_team_members_v" USING btree ("version_created_by_id");
  CREATE INDEX "_team_members_v_version_verification_version_verificatio_idx" ON "_team_members_v" USING btree ("version_verification_verified_by_id");
  CREATE INDEX "_team_members_v_version_version_updated_at_idx" ON "_team_members_v" USING btree ("version_updated_at");
  CREATE INDEX "_team_members_v_version_version_created_at_idx" ON "_team_members_v" USING btree ("version_created_at");
  CREATE INDEX "_team_members_v_version_version__status_idx" ON "_team_members_v" USING btree ("version__status");
  CREATE INDEX "_team_members_v_created_at_idx" ON "_team_members_v" USING btree ("created_at");
  CREATE INDEX "_team_members_v_updated_at_idx" ON "_team_members_v" USING btree ("updated_at");
  CREATE INDEX "_team_members_v_snapshot_idx" ON "_team_members_v" USING btree ("snapshot");
  CREATE INDEX "_team_members_v_published_locale_idx" ON "_team_members_v" USING btree ("published_locale");
  CREATE INDEX "_team_members_v_latest_idx" ON "_team_members_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_team_members_v_locales_locale_parent_id_unique" ON "_team_members_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_team_members_v_locales_parent_id_idx" ON "_team_members_v_locales" USING btree ("_parent_id");
  CREATE INDEX "enquiries_assignee_idx" ON "enquiries" USING btree ("assignee_id");
  CREATE INDEX "enquiries_ip_hash_idx" ON "enquiries" USING btree ("ip_hash");
  CREATE INDEX "enquiries_updated_at_idx" ON "enquiries" USING btree ("updated_at");
  CREATE INDEX "enquiries_created_at_idx" ON "enquiries" USING btree ("created_at");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "audit_log_action_idx" ON "audit_log" USING btree ("action");
  CREATE INDEX "audit_log_collection_slug_idx" ON "audit_log" USING btree ("collection_slug");
  CREATE INDEX "audit_log_user_idx" ON "audit_log" USING btree ("user_id");
  CREATE INDEX "audit_log_updated_at_idx" ON "audit_log" USING btree ("updated_at");
  CREATE INDEX "audit_log_created_at_idx" ON "audit_log" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_platforms_id_idx" ON "payload_locked_documents_rels" USING btree ("platforms_id");
  CREATE INDEX "payload_locked_documents_rels_odoo_services_id_idx" ON "payload_locked_documents_rels" USING btree ("odoo_services_id");
  CREATE INDEX "payload_locked_documents_rels_real_estate_modules_id_idx" ON "payload_locked_documents_rels" USING btree ("real_estate_modules_id");
  CREATE INDEX "payload_locked_documents_rels_industries_id_idx" ON "payload_locked_documents_rels" USING btree ("industries_id");
  CREATE INDEX "payload_locked_documents_rels_case_studies_id_idx" ON "payload_locked_documents_rels" USING btree ("case_studies_id");
  CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("articles_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_private_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("private_documents_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_authors_id_idx" ON "payload_locked_documents_rels" USING btree ("authors_id");
  CREATE INDEX "payload_locked_documents_rels_team_members_id_idx" ON "payload_locked_documents_rels" USING btree ("team_members_id");
  CREATE INDEX "payload_locked_documents_rels_enquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("enquiries_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_audit_log_id_idx" ON "payload_locked_documents_rels" USING btree ("audit_log_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "navigation_items_children_order_idx" ON "navigation_items_children" USING btree ("_order");
  CREATE INDEX "navigation_items_children_parent_id_idx" ON "navigation_items_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_items_children_locales_locale_parent_id_unique" ON "navigation_items_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_items_children_locales_parent_id_idx" ON "navigation_items_children_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_items_locales_locale_parent_id_unique" ON "navigation_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_items_locales_parent_id_idx" ON "navigation_items_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation__status_idx" ON "navigation" USING btree ("_status");
  CREATE UNIQUE INDEX "navigation_locales_locale_parent_id_unique" ON "navigation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_locales_parent_id_idx" ON "navigation_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_rels_order_idx" ON "navigation_rels" USING btree ("order");
  CREATE INDEX "navigation_rels_parent_idx" ON "navigation_rels" USING btree ("parent_id");
  CREATE INDEX "navigation_rels_path_idx" ON "navigation_rels" USING btree ("path");
  CREATE INDEX "navigation_rels_pages_id_idx" ON "navigation_rels" USING btree ("pages_id");
  CREATE INDEX "navigation_rels_services_id_idx" ON "navigation_rels" USING btree ("services_id");
  CREATE INDEX "navigation_rels_platforms_id_idx" ON "navigation_rels" USING btree ("platforms_id");
  CREATE INDEX "navigation_rels_odoo_services_id_idx" ON "navigation_rels" USING btree ("odoo_services_id");
  CREATE INDEX "navigation_rels_real_estate_modules_id_idx" ON "navigation_rels" USING btree ("real_estate_modules_id");
  CREATE INDEX "navigation_rels_industries_id_idx" ON "navigation_rels" USING btree ("industries_id");
  CREATE INDEX "navigation_rels_case_studies_id_idx" ON "navigation_rels" USING btree ("case_studies_id");
  CREATE INDEX "navigation_rels_articles_id_idx" ON "navigation_rels" USING btree ("articles_id");
  CREATE INDEX "_navigation_v_version_items_children_order_idx" ON "_navigation_v_version_items_children" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_items_children_parent_id_idx" ON "_navigation_v_version_items_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_items_children_locales_locale_parent_i" ON "_navigation_v_version_items_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_items_children_locales_parent_id_idx" ON "_navigation_v_version_items_children_locales" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_items_order_idx" ON "_navigation_v_version_items" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_items_parent_id_idx" ON "_navigation_v_version_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_items_locales_locale_parent_id_unique" ON "_navigation_v_version_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_items_locales_parent_id_idx" ON "_navigation_v_version_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_version__status_idx" ON "_navigation_v" USING btree ("version__status");
  CREATE INDEX "_navigation_v_created_at_idx" ON "_navigation_v" USING btree ("created_at");
  CREATE INDEX "_navigation_v_updated_at_idx" ON "_navigation_v" USING btree ("updated_at");
  CREATE INDEX "_navigation_v_snapshot_idx" ON "_navigation_v" USING btree ("snapshot");
  CREATE INDEX "_navigation_v_published_locale_idx" ON "_navigation_v" USING btree ("published_locale");
  CREATE INDEX "_navigation_v_latest_idx" ON "_navigation_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_navigation_v_locales_locale_parent_id_unique" ON "_navigation_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_locales_parent_id_idx" ON "_navigation_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_rels_order_idx" ON "_navigation_v_rels" USING btree ("order");
  CREATE INDEX "_navigation_v_rels_parent_idx" ON "_navigation_v_rels" USING btree ("parent_id");
  CREATE INDEX "_navigation_v_rels_path_idx" ON "_navigation_v_rels" USING btree ("path");
  CREATE INDEX "_navigation_v_rels_pages_id_idx" ON "_navigation_v_rels" USING btree ("pages_id");
  CREATE INDEX "_navigation_v_rels_services_id_idx" ON "_navigation_v_rels" USING btree ("services_id");
  CREATE INDEX "_navigation_v_rels_platforms_id_idx" ON "_navigation_v_rels" USING btree ("platforms_id");
  CREATE INDEX "_navigation_v_rels_odoo_services_id_idx" ON "_navigation_v_rels" USING btree ("odoo_services_id");
  CREATE INDEX "_navigation_v_rels_real_estate_modules_id_idx" ON "_navigation_v_rels" USING btree ("real_estate_modules_id");
  CREATE INDEX "_navigation_v_rels_industries_id_idx" ON "_navigation_v_rels" USING btree ("industries_id");
  CREATE INDEX "_navigation_v_rels_case_studies_id_idx" ON "_navigation_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "_navigation_v_rels_articles_id_idx" ON "_navigation_v_rels" USING btree ("articles_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_links_locales_locale_parent_id_unique" ON "footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_links_locales_parent_id_idx" ON "footer_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_locales_locale_parent_id_unique" ON "footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_locales_parent_id_idx" ON "footer_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_legal_links_locales_locale_parent_id_unique" ON "footer_legal_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_legal_links_locales_parent_id_idx" ON "footer_legal_links_locales" USING btree ("_parent_id");
  CREATE INDEX "footer__status_idx" ON "footer" USING btree ("_status");
  CREATE UNIQUE INDEX "footer_locales_locale_parent_id_unique" ON "footer_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_locales_parent_id_idx" ON "footer_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "footer_rels_services_id_idx" ON "footer_rels" USING btree ("services_id");
  CREATE INDEX "footer_rels_platforms_id_idx" ON "footer_rels" USING btree ("platforms_id");
  CREATE INDEX "footer_rels_odoo_services_id_idx" ON "footer_rels" USING btree ("odoo_services_id");
  CREATE INDEX "footer_rels_real_estate_modules_id_idx" ON "footer_rels" USING btree ("real_estate_modules_id");
  CREATE INDEX "footer_rels_industries_id_idx" ON "footer_rels" USING btree ("industries_id");
  CREATE INDEX "footer_rels_case_studies_id_idx" ON "footer_rels" USING btree ("case_studies_id");
  CREATE INDEX "footer_rels_articles_id_idx" ON "footer_rels" USING btree ("articles_id");
  CREATE INDEX "_footer_v_version_columns_links_order_idx" ON "_footer_v_version_columns_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_columns_links_parent_id_idx" ON "_footer_v_version_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_columns_links_locales_locale_parent_id_uni" ON "_footer_v_version_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_columns_links_locales_parent_id_idx" ON "_footer_v_version_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_columns_order_idx" ON "_footer_v_version_columns" USING btree ("_order");
  CREATE INDEX "_footer_v_version_columns_parent_id_idx" ON "_footer_v_version_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_columns_locales_locale_parent_id_unique" ON "_footer_v_version_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_columns_locales_parent_id_idx" ON "_footer_v_version_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_legal_links_order_idx" ON "_footer_v_version_legal_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_legal_links_parent_id_idx" ON "_footer_v_version_legal_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_legal_links_locales_locale_parent_id_uniqu" ON "_footer_v_version_legal_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_legal_links_locales_parent_id_idx" ON "_footer_v_version_legal_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_version__status_idx" ON "_footer_v" USING btree ("version__status");
  CREATE INDEX "_footer_v_created_at_idx" ON "_footer_v" USING btree ("created_at");
  CREATE INDEX "_footer_v_updated_at_idx" ON "_footer_v" USING btree ("updated_at");
  CREATE INDEX "_footer_v_snapshot_idx" ON "_footer_v" USING btree ("snapshot");
  CREATE INDEX "_footer_v_published_locale_idx" ON "_footer_v" USING btree ("published_locale");
  CREATE INDEX "_footer_v_latest_idx" ON "_footer_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_footer_v_locales_locale_parent_id_unique" ON "_footer_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_locales_parent_id_idx" ON "_footer_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_rels_order_idx" ON "_footer_v_rels" USING btree ("order");
  CREATE INDEX "_footer_v_rels_parent_idx" ON "_footer_v_rels" USING btree ("parent_id");
  CREATE INDEX "_footer_v_rels_path_idx" ON "_footer_v_rels" USING btree ("path");
  CREATE INDEX "_footer_v_rels_pages_id_idx" ON "_footer_v_rels" USING btree ("pages_id");
  CREATE INDEX "_footer_v_rels_services_id_idx" ON "_footer_v_rels" USING btree ("services_id");
  CREATE INDEX "_footer_v_rels_platforms_id_idx" ON "_footer_v_rels" USING btree ("platforms_id");
  CREATE INDEX "_footer_v_rels_odoo_services_id_idx" ON "_footer_v_rels" USING btree ("odoo_services_id");
  CREATE INDEX "_footer_v_rels_real_estate_modules_id_idx" ON "_footer_v_rels" USING btree ("real_estate_modules_id");
  CREATE INDEX "_footer_v_rels_industries_id_idx" ON "_footer_v_rels" USING btree ("industries_id");
  CREATE INDEX "_footer_v_rels_case_studies_id_idx" ON "_footer_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "_footer_v_rels_articles_id_idx" ON "_footer_v_rels" USING btree ("articles_id");
  CREATE INDEX "site_settings_socials_order_idx" ON "site_settings_socials" USING btree ("_order");
  CREATE INDEX "site_settings_socials_parent_id_idx" ON "site_settings_socials" USING btree ("_parent_id");
  CREATE INDEX "site_settings_enquiries_notify_emails_order_idx" ON "site_settings_enquiries_notify_emails" USING btree ("_order");
  CREATE INDEX "site_settings_enquiries_notify_emails_parent_id_idx" ON "site_settings_enquiries_notify_emails" USING btree ("_parent_id");
  CREATE INDEX "site_settings_logos_logos_on_dark_idx" ON "site_settings" USING btree ("logos_on_dark_id");
  CREATE INDEX "site_settings_logos_logos_on_light_idx" ON "site_settings" USING btree ("logos_on_light_id");
  CREATE INDEX "site_settings_default_seo_default_seo_image_idx" ON "site_settings" USING btree ("default_seo_image_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_coll" CASCADE;
  DROP TABLE "pages_hero" CASCADE;
  DROP TABLE "pages_rtxt" CASCADE;
  DROP TABLE "pages_imgtxt" CASCADE;
  DROP TABLE "pages_fimg" CASCADE;
  DROP TABLE "pages_video" CASCADE;
  DROP TABLE "pages_scene_steps" CASCADE;
  DROP TABLE "pages_scene" CASCADE;
  DROP TABLE "pages_feat_items" CASCADE;
  DROP TABLE "pages_feat" CASCADE;
  DROP TABLE "pages_stats_items" CASCADE;
  DROP TABLE "pages_stats" CASCADE;
  DROP TABLE "pages_proc_steps" CASCADE;
  DROP TABLE "pages_proc" CASCADE;
  DROP TABLE "pages_csshow" CASCADE;
  DROP TABLE "pages_testi" CASCADE;
  DROP TABLE "pages_faq_items" CASCADE;
  DROP TABLE "pages_faq" CASCADE;
  DROP TABLE "pages_cta" CASCADE;
  DROP TABLE "pages_rel" CASCADE;
  DROP TABLE "pages_logos_logos" CASCADE;
  DROP TABLE "pages_logos" CASCADE;
  DROP TABLE "pages_modx" CASCADE;
  DROP TABLE "pages_cmp_columns" CASCADE;
  DROP TABLE "pages_cmp_rows_cells" CASCADE;
  DROP TABLE "pages_cmp_rows" CASCADE;
  DROP TABLE "pages_cmp" CASCADE;
  DROP TABLE "pages_content_placeholders" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "__pages_v_coll_v" CASCADE;
  DROP TABLE "__pages_v_hero_v" CASCADE;
  DROP TABLE "__pages_v_rtxt_v" CASCADE;
  DROP TABLE "__pages_v_imgtxt_v" CASCADE;
  DROP TABLE "__pages_v_fimg_v" CASCADE;
  DROP TABLE "__pages_v_video_v" CASCADE;
  DROP TABLE "__pages_v_scene_v_steps" CASCADE;
  DROP TABLE "__pages_v_scene_v" CASCADE;
  DROP TABLE "__pages_v_feat_v_items" CASCADE;
  DROP TABLE "__pages_v_feat_v" CASCADE;
  DROP TABLE "__pages_v_stats_v_items" CASCADE;
  DROP TABLE "__pages_v_stats_v" CASCADE;
  DROP TABLE "__pages_v_proc_v_steps" CASCADE;
  DROP TABLE "__pages_v_proc_v" CASCADE;
  DROP TABLE "__pages_v_csshow_v" CASCADE;
  DROP TABLE "__pages_v_testi_v" CASCADE;
  DROP TABLE "__pages_v_faq_v_items" CASCADE;
  DROP TABLE "__pages_v_faq_v" CASCADE;
  DROP TABLE "__pages_v_cta_v" CASCADE;
  DROP TABLE "__pages_v_rel_v" CASCADE;
  DROP TABLE "__pages_v_logos_v_logos" CASCADE;
  DROP TABLE "__pages_v_logos_v" CASCADE;
  DROP TABLE "__pages_v_modx_v" CASCADE;
  DROP TABLE "__pages_v_cmp_v_columns" CASCADE;
  DROP TABLE "__pages_v_cmp_v_rows_cells" CASCADE;
  DROP TABLE "__pages_v_cmp_v_rows" CASCADE;
  DROP TABLE "__pages_v_cmp_v" CASCADE;
  DROP TABLE "_pages_v_version_content_placeholders" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "services_audience" CASCADE;
  DROP TABLE "services_problems" CASCADE;
  DROP TABLE "services_deliverables" CASCADE;
  DROP TABLE "services_process" CASCADE;
  DROP TABLE "services_faqs" CASCADE;
  DROP TABLE "services_coll" CASCADE;
  DROP TABLE "services_hero" CASCADE;
  DROP TABLE "services_rtxt" CASCADE;
  DROP TABLE "services_imgtxt" CASCADE;
  DROP TABLE "services_fimg" CASCADE;
  DROP TABLE "services_video" CASCADE;
  DROP TABLE "services_scene_steps" CASCADE;
  DROP TABLE "services_scene" CASCADE;
  DROP TABLE "services_feat_items" CASCADE;
  DROP TABLE "services_feat" CASCADE;
  DROP TABLE "services_stats_items" CASCADE;
  DROP TABLE "services_stats" CASCADE;
  DROP TABLE "services_proc_steps" CASCADE;
  DROP TABLE "services_proc" CASCADE;
  DROP TABLE "services_csshow" CASCADE;
  DROP TABLE "services_testi" CASCADE;
  DROP TABLE "services_faq_items" CASCADE;
  DROP TABLE "services_faq" CASCADE;
  DROP TABLE "services_cta" CASCADE;
  DROP TABLE "services_rel" CASCADE;
  DROP TABLE "services_logos_logos" CASCADE;
  DROP TABLE "services_logos" CASCADE;
  DROP TABLE "services_modx" CASCADE;
  DROP TABLE "services_cmp_columns" CASCADE;
  DROP TABLE "services_cmp_rows_cells" CASCADE;
  DROP TABLE "services_cmp_rows" CASCADE;
  DROP TABLE "services_cmp" CASCADE;
  DROP TABLE "services_content_placeholders" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_locales" CASCADE;
  DROP TABLE "services_rels" CASCADE;
  DROP TABLE "_services_v_version_audience" CASCADE;
  DROP TABLE "_services_v_version_problems" CASCADE;
  DROP TABLE "_services_v_version_deliverables" CASCADE;
  DROP TABLE "_services_v_version_process" CASCADE;
  DROP TABLE "_services_v_version_faqs" CASCADE;
  DROP TABLE "__services_v_coll_v" CASCADE;
  DROP TABLE "__services_v_hero_v" CASCADE;
  DROP TABLE "__services_v_rtxt_v" CASCADE;
  DROP TABLE "__services_v_imgtxt_v" CASCADE;
  DROP TABLE "__services_v_fimg_v" CASCADE;
  DROP TABLE "__services_v_video_v" CASCADE;
  DROP TABLE "__services_v_scene_v_steps" CASCADE;
  DROP TABLE "__services_v_scene_v" CASCADE;
  DROP TABLE "__services_v_feat_v_items" CASCADE;
  DROP TABLE "__services_v_feat_v" CASCADE;
  DROP TABLE "__services_v_stats_v_items" CASCADE;
  DROP TABLE "__services_v_stats_v" CASCADE;
  DROP TABLE "__services_v_proc_v_steps" CASCADE;
  DROP TABLE "__services_v_proc_v" CASCADE;
  DROP TABLE "__services_v_csshow_v" CASCADE;
  DROP TABLE "__services_v_testi_v" CASCADE;
  DROP TABLE "__services_v_faq_v_items" CASCADE;
  DROP TABLE "__services_v_faq_v" CASCADE;
  DROP TABLE "__services_v_cta_v" CASCADE;
  DROP TABLE "__services_v_rel_v" CASCADE;
  DROP TABLE "__services_v_logos_v_logos" CASCADE;
  DROP TABLE "__services_v_logos_v" CASCADE;
  DROP TABLE "__services_v_modx_v" CASCADE;
  DROP TABLE "__services_v_cmp_v_columns" CASCADE;
  DROP TABLE "__services_v_cmp_v_rows_cells" CASCADE;
  DROP TABLE "__services_v_cmp_v_rows" CASCADE;
  DROP TABLE "__services_v_cmp_v" CASCADE;
  DROP TABLE "_services_v_version_content_placeholders" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_locales" CASCADE;
  DROP TABLE "_services_v_rels" CASCADE;
  DROP TABLE "platforms_company_size" CASCADE;
  DROP TABLE "platforms_capabilities" CASCADE;
  DROP TABLE "platforms_modules" CASCADE;
  DROP TABLE "platforms_integrations" CASCADE;
  DROP TABLE "platforms_faqs" CASCADE;
  DROP TABLE "platforms_coll" CASCADE;
  DROP TABLE "platforms_hero" CASCADE;
  DROP TABLE "platforms_rtxt" CASCADE;
  DROP TABLE "platforms_imgtxt" CASCADE;
  DROP TABLE "platforms_fimg" CASCADE;
  DROP TABLE "platforms_video" CASCADE;
  DROP TABLE "platforms_scene_steps" CASCADE;
  DROP TABLE "platforms_scene" CASCADE;
  DROP TABLE "platforms_feat_items" CASCADE;
  DROP TABLE "platforms_feat" CASCADE;
  DROP TABLE "platforms_stats_items" CASCADE;
  DROP TABLE "platforms_stats" CASCADE;
  DROP TABLE "platforms_proc_steps" CASCADE;
  DROP TABLE "platforms_proc" CASCADE;
  DROP TABLE "platforms_csshow" CASCADE;
  DROP TABLE "platforms_testi" CASCADE;
  DROP TABLE "platforms_faq_items" CASCADE;
  DROP TABLE "platforms_faq" CASCADE;
  DROP TABLE "platforms_cta" CASCADE;
  DROP TABLE "platforms_rel" CASCADE;
  DROP TABLE "platforms_logos_logos" CASCADE;
  DROP TABLE "platforms_logos" CASCADE;
  DROP TABLE "platforms_modx" CASCADE;
  DROP TABLE "platforms_cmp_columns" CASCADE;
  DROP TABLE "platforms_cmp_rows_cells" CASCADE;
  DROP TABLE "platforms_cmp_rows" CASCADE;
  DROP TABLE "platforms_cmp" CASCADE;
  DROP TABLE "platforms_content_placeholders" CASCADE;
  DROP TABLE "platforms" CASCADE;
  DROP TABLE "platforms_locales" CASCADE;
  DROP TABLE "platforms_rels" CASCADE;
  DROP TABLE "_platforms_v_version_company_size" CASCADE;
  DROP TABLE "_platforms_v_version_capabilities" CASCADE;
  DROP TABLE "_platforms_v_version_modules" CASCADE;
  DROP TABLE "_platforms_v_version_integrations" CASCADE;
  DROP TABLE "_platforms_v_version_faqs" CASCADE;
  DROP TABLE "__platforms_v_coll_v" CASCADE;
  DROP TABLE "__platforms_v_hero_v" CASCADE;
  DROP TABLE "__platforms_v_rtxt_v" CASCADE;
  DROP TABLE "__platforms_v_imgtxt_v" CASCADE;
  DROP TABLE "__platforms_v_fimg_v" CASCADE;
  DROP TABLE "__platforms_v_video_v" CASCADE;
  DROP TABLE "__platforms_v_scene_v_steps" CASCADE;
  DROP TABLE "__platforms_v_scene_v" CASCADE;
  DROP TABLE "__platforms_v_feat_v_items" CASCADE;
  DROP TABLE "__platforms_v_feat_v" CASCADE;
  DROP TABLE "__platforms_v_stats_v_items" CASCADE;
  DROP TABLE "__platforms_v_stats_v" CASCADE;
  DROP TABLE "__platforms_v_proc_v_steps" CASCADE;
  DROP TABLE "__platforms_v_proc_v" CASCADE;
  DROP TABLE "__platforms_v_csshow_v" CASCADE;
  DROP TABLE "__platforms_v_testi_v" CASCADE;
  DROP TABLE "__platforms_v_faq_v_items" CASCADE;
  DROP TABLE "__platforms_v_faq_v" CASCADE;
  DROP TABLE "__platforms_v_cta_v" CASCADE;
  DROP TABLE "__platforms_v_rel_v" CASCADE;
  DROP TABLE "__platforms_v_logos_v_logos" CASCADE;
  DROP TABLE "__platforms_v_logos_v" CASCADE;
  DROP TABLE "__platforms_v_modx_v" CASCADE;
  DROP TABLE "__platforms_v_cmp_v_columns" CASCADE;
  DROP TABLE "__platforms_v_cmp_v_rows_cells" CASCADE;
  DROP TABLE "__platforms_v_cmp_v_rows" CASCADE;
  DROP TABLE "__platforms_v_cmp_v" CASCADE;
  DROP TABLE "_platforms_v_version_content_placeholders" CASCADE;
  DROP TABLE "_platforms_v" CASCADE;
  DROP TABLE "_platforms_v_locales" CASCADE;
  DROP TABLE "_platforms_v_rels" CASCADE;
  DROP TABLE "odoo_services_deliverables" CASCADE;
  DROP TABLE "odoo_services_engagement_models" CASCADE;
  DROP TABLE "odoo_services_process" CASCADE;
  DROP TABLE "odoo_services_faqs" CASCADE;
  DROP TABLE "odoo_services_coll" CASCADE;
  DROP TABLE "odoo_services_hero" CASCADE;
  DROP TABLE "odoo_services_rtxt" CASCADE;
  DROP TABLE "odoo_services_imgtxt" CASCADE;
  DROP TABLE "odoo_services_fimg" CASCADE;
  DROP TABLE "odoo_services_video" CASCADE;
  DROP TABLE "odoo_services_scene_steps" CASCADE;
  DROP TABLE "odoo_services_scene" CASCADE;
  DROP TABLE "odoo_services_feat_items" CASCADE;
  DROP TABLE "odoo_services_feat" CASCADE;
  DROP TABLE "odoo_services_stats_items" CASCADE;
  DROP TABLE "odoo_services_stats" CASCADE;
  DROP TABLE "odoo_services_proc_steps" CASCADE;
  DROP TABLE "odoo_services_proc" CASCADE;
  DROP TABLE "odoo_services_csshow" CASCADE;
  DROP TABLE "odoo_services_testi" CASCADE;
  DROP TABLE "odoo_services_faq_items" CASCADE;
  DROP TABLE "odoo_services_faq" CASCADE;
  DROP TABLE "odoo_services_cta" CASCADE;
  DROP TABLE "odoo_services_rel" CASCADE;
  DROP TABLE "odoo_services_logos_logos" CASCADE;
  DROP TABLE "odoo_services_logos" CASCADE;
  DROP TABLE "odoo_services_modx" CASCADE;
  DROP TABLE "odoo_services_cmp_columns" CASCADE;
  DROP TABLE "odoo_services_cmp_rows_cells" CASCADE;
  DROP TABLE "odoo_services_cmp_rows" CASCADE;
  DROP TABLE "odoo_services_cmp" CASCADE;
  DROP TABLE "odoo_services_content_placeholders" CASCADE;
  DROP TABLE "odoo_services" CASCADE;
  DROP TABLE "odoo_services_locales" CASCADE;
  DROP TABLE "odoo_services_rels" CASCADE;
  DROP TABLE "_odoo_services_v_version_deliverables" CASCADE;
  DROP TABLE "_odoo_services_v_version_engagement_models" CASCADE;
  DROP TABLE "_odoo_services_v_version_process" CASCADE;
  DROP TABLE "_odoo_services_v_version_faqs" CASCADE;
  DROP TABLE "__odoo_services_v_coll_v" CASCADE;
  DROP TABLE "__odoo_services_v_hero_v" CASCADE;
  DROP TABLE "__odoo_services_v_rtxt_v" CASCADE;
  DROP TABLE "__odoo_services_v_imgtxt_v" CASCADE;
  DROP TABLE "__odoo_services_v_fimg_v" CASCADE;
  DROP TABLE "__odoo_services_v_video_v" CASCADE;
  DROP TABLE "__odoo_services_v_scene_v_steps" CASCADE;
  DROP TABLE "__odoo_services_v_scene_v" CASCADE;
  DROP TABLE "__odoo_services_v_feat_v_items" CASCADE;
  DROP TABLE "__odoo_services_v_feat_v" CASCADE;
  DROP TABLE "__odoo_services_v_stats_v_items" CASCADE;
  DROP TABLE "__odoo_services_v_stats_v" CASCADE;
  DROP TABLE "__odoo_services_v_proc_v_steps" CASCADE;
  DROP TABLE "__odoo_services_v_proc_v" CASCADE;
  DROP TABLE "__odoo_services_v_csshow_v" CASCADE;
  DROP TABLE "__odoo_services_v_testi_v" CASCADE;
  DROP TABLE "__odoo_services_v_faq_v_items" CASCADE;
  DROP TABLE "__odoo_services_v_faq_v" CASCADE;
  DROP TABLE "__odoo_services_v_cta_v" CASCADE;
  DROP TABLE "__odoo_services_v_rel_v" CASCADE;
  DROP TABLE "__odoo_services_v_logos_v_logos" CASCADE;
  DROP TABLE "__odoo_services_v_logos_v" CASCADE;
  DROP TABLE "__odoo_services_v_modx_v" CASCADE;
  DROP TABLE "__odoo_services_v_cmp_v_columns" CASCADE;
  DROP TABLE "__odoo_services_v_cmp_v_rows_cells" CASCADE;
  DROP TABLE "__odoo_services_v_cmp_v_rows" CASCADE;
  DROP TABLE "__odoo_services_v_cmp_v" CASCADE;
  DROP TABLE "_odoo_services_v_version_content_placeholders" CASCADE;
  DROP TABLE "_odoo_services_v" CASCADE;
  DROP TABLE "_odoo_services_v_locales" CASCADE;
  DROP TABLE "_odoo_services_v_rels" CASCADE;
  DROP TABLE "real_estate_modules_user_roles" CASCADE;
  DROP TABLE "real_estate_modules_workflows_steps" CASCADE;
  DROP TABLE "real_estate_modules_workflows" CASCADE;
  DROP TABLE "real_estate_modules_features" CASCADE;
  DROP TABLE "real_estate_modules_inputs" CASCADE;
  DROP TABLE "real_estate_modules_outputs" CASCADE;
  DROP TABLE "real_estate_modules_faqs" CASCADE;
  DROP TABLE "real_estate_modules_coll" CASCADE;
  DROP TABLE "real_estate_modules_hero" CASCADE;
  DROP TABLE "real_estate_modules_rtxt" CASCADE;
  DROP TABLE "real_estate_modules_imgtxt" CASCADE;
  DROP TABLE "real_estate_modules_fimg" CASCADE;
  DROP TABLE "real_estate_modules_video" CASCADE;
  DROP TABLE "real_estate_modules_scene_steps" CASCADE;
  DROP TABLE "real_estate_modules_scene" CASCADE;
  DROP TABLE "real_estate_modules_feat_items" CASCADE;
  DROP TABLE "real_estate_modules_feat" CASCADE;
  DROP TABLE "real_estate_modules_stats_items" CASCADE;
  DROP TABLE "real_estate_modules_stats" CASCADE;
  DROP TABLE "real_estate_modules_proc_steps" CASCADE;
  DROP TABLE "real_estate_modules_proc" CASCADE;
  DROP TABLE "real_estate_modules_csshow" CASCADE;
  DROP TABLE "real_estate_modules_testi" CASCADE;
  DROP TABLE "real_estate_modules_faq_items" CASCADE;
  DROP TABLE "real_estate_modules_faq" CASCADE;
  DROP TABLE "real_estate_modules_cta" CASCADE;
  DROP TABLE "real_estate_modules_rel" CASCADE;
  DROP TABLE "real_estate_modules_logos_logos" CASCADE;
  DROP TABLE "real_estate_modules_logos" CASCADE;
  DROP TABLE "real_estate_modules_modx" CASCADE;
  DROP TABLE "real_estate_modules_cmp_columns" CASCADE;
  DROP TABLE "real_estate_modules_cmp_rows_cells" CASCADE;
  DROP TABLE "real_estate_modules_cmp_rows" CASCADE;
  DROP TABLE "real_estate_modules_cmp" CASCADE;
  DROP TABLE "real_estate_modules_content_placeholders" CASCADE;
  DROP TABLE "real_estate_modules" CASCADE;
  DROP TABLE "real_estate_modules_locales" CASCADE;
  DROP TABLE "real_estate_modules_rels" CASCADE;
  DROP TABLE "_real_estate_modules_v_version_user_roles" CASCADE;
  DROP TABLE "_real_estate_modules_v_version_workflows_steps" CASCADE;
  DROP TABLE "_real_estate_modules_v_version_workflows" CASCADE;
  DROP TABLE "_real_estate_modules_v_version_features" CASCADE;
  DROP TABLE "_real_estate_modules_v_version_inputs" CASCADE;
  DROP TABLE "_real_estate_modules_v_version_outputs" CASCADE;
  DROP TABLE "_real_estate_modules_v_version_faqs" CASCADE;
  DROP TABLE "__real_estate_modules_v_coll_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_hero_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_rtxt_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_imgtxt_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_fimg_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_video_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_scene_v_steps" CASCADE;
  DROP TABLE "__real_estate_modules_v_scene_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_feat_v_items" CASCADE;
  DROP TABLE "__real_estate_modules_v_feat_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_stats_v_items" CASCADE;
  DROP TABLE "__real_estate_modules_v_stats_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_proc_v_steps" CASCADE;
  DROP TABLE "__real_estate_modules_v_proc_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_csshow_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_testi_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_faq_v_items" CASCADE;
  DROP TABLE "__real_estate_modules_v_faq_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_cta_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_rel_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_logos_v_logos" CASCADE;
  DROP TABLE "__real_estate_modules_v_logos_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_modx_v" CASCADE;
  DROP TABLE "__real_estate_modules_v_cmp_v_columns" CASCADE;
  DROP TABLE "__real_estate_modules_v_cmp_v_rows_cells" CASCADE;
  DROP TABLE "__real_estate_modules_v_cmp_v_rows" CASCADE;
  DROP TABLE "__real_estate_modules_v_cmp_v" CASCADE;
  DROP TABLE "_real_estate_modules_v_version_content_placeholders" CASCADE;
  DROP TABLE "_real_estate_modules_v" CASCADE;
  DROP TABLE "_real_estate_modules_v_locales" CASCADE;
  DROP TABLE "_real_estate_modules_v_rels" CASCADE;
  DROP TABLE "industries_challenges" CASCADE;
  DROP TABLE "industries_workflows" CASCADE;
  DROP TABLE "industries_erp_requirements" CASCADE;
  DROP TABLE "industries_benefits" CASCADE;
  DROP TABLE "industries_coll" CASCADE;
  DROP TABLE "industries_hero" CASCADE;
  DROP TABLE "industries_rtxt" CASCADE;
  DROP TABLE "industries_imgtxt" CASCADE;
  DROP TABLE "industries_fimg" CASCADE;
  DROP TABLE "industries_video" CASCADE;
  DROP TABLE "industries_scene_steps" CASCADE;
  DROP TABLE "industries_scene" CASCADE;
  DROP TABLE "industries_feat_items" CASCADE;
  DROP TABLE "industries_feat" CASCADE;
  DROP TABLE "industries_stats_items" CASCADE;
  DROP TABLE "industries_stats" CASCADE;
  DROP TABLE "industries_proc_steps" CASCADE;
  DROP TABLE "industries_proc" CASCADE;
  DROP TABLE "industries_csshow" CASCADE;
  DROP TABLE "industries_testi" CASCADE;
  DROP TABLE "industries_faq_items" CASCADE;
  DROP TABLE "industries_faq" CASCADE;
  DROP TABLE "industries_cta" CASCADE;
  DROP TABLE "industries_rel" CASCADE;
  DROP TABLE "industries_logos_logos" CASCADE;
  DROP TABLE "industries_logos" CASCADE;
  DROP TABLE "industries_modx" CASCADE;
  DROP TABLE "industries_cmp_columns" CASCADE;
  DROP TABLE "industries_cmp_rows_cells" CASCADE;
  DROP TABLE "industries_cmp_rows" CASCADE;
  DROP TABLE "industries_cmp" CASCADE;
  DROP TABLE "industries_content_placeholders" CASCADE;
  DROP TABLE "industries" CASCADE;
  DROP TABLE "industries_locales" CASCADE;
  DROP TABLE "industries_rels" CASCADE;
  DROP TABLE "_industries_v_version_challenges" CASCADE;
  DROP TABLE "_industries_v_version_workflows" CASCADE;
  DROP TABLE "_industries_v_version_erp_requirements" CASCADE;
  DROP TABLE "_industries_v_version_benefits" CASCADE;
  DROP TABLE "__industries_v_coll_v" CASCADE;
  DROP TABLE "__industries_v_hero_v" CASCADE;
  DROP TABLE "__industries_v_rtxt_v" CASCADE;
  DROP TABLE "__industries_v_imgtxt_v" CASCADE;
  DROP TABLE "__industries_v_fimg_v" CASCADE;
  DROP TABLE "__industries_v_video_v" CASCADE;
  DROP TABLE "__industries_v_scene_v_steps" CASCADE;
  DROP TABLE "__industries_v_scene_v" CASCADE;
  DROP TABLE "__industries_v_feat_v_items" CASCADE;
  DROP TABLE "__industries_v_feat_v" CASCADE;
  DROP TABLE "__industries_v_stats_v_items" CASCADE;
  DROP TABLE "__industries_v_stats_v" CASCADE;
  DROP TABLE "__industries_v_proc_v_steps" CASCADE;
  DROP TABLE "__industries_v_proc_v" CASCADE;
  DROP TABLE "__industries_v_csshow_v" CASCADE;
  DROP TABLE "__industries_v_testi_v" CASCADE;
  DROP TABLE "__industries_v_faq_v_items" CASCADE;
  DROP TABLE "__industries_v_faq_v" CASCADE;
  DROP TABLE "__industries_v_cta_v" CASCADE;
  DROP TABLE "__industries_v_rel_v" CASCADE;
  DROP TABLE "__industries_v_logos_v_logos" CASCADE;
  DROP TABLE "__industries_v_logos_v" CASCADE;
  DROP TABLE "__industries_v_modx_v" CASCADE;
  DROP TABLE "__industries_v_cmp_v_columns" CASCADE;
  DROP TABLE "__industries_v_cmp_v_rows_cells" CASCADE;
  DROP TABLE "__industries_v_cmp_v_rows" CASCADE;
  DROP TABLE "__industries_v_cmp_v" CASCADE;
  DROP TABLE "_industries_v_version_content_placeholders" CASCADE;
  DROP TABLE "_industries_v" CASCADE;
  DROP TABLE "_industries_v_locales" CASCADE;
  DROP TABLE "_industries_v_rels" CASCADE;
  DROP TABLE "case_studies_existing_problems" CASCADE;
  DROP TABLE "case_studies_other_technology" CASCADE;
  DROP TABLE "case_studies_integrations" CASCADE;
  DROP TABLE "case_studies_metrics" CASCADE;
  DROP TABLE "case_studies_metrics_locales" CASCADE;
  DROP TABLE "case_studies_content_placeholders" CASCADE;
  DROP TABLE "case_studies" CASCADE;
  DROP TABLE "case_studies_locales" CASCADE;
  DROP TABLE "case_studies_rels" CASCADE;
  DROP TABLE "_case_studies_v_version_existing_problems" CASCADE;
  DROP TABLE "_case_studies_v_version_other_technology" CASCADE;
  DROP TABLE "_case_studies_v_version_integrations" CASCADE;
  DROP TABLE "_case_studies_v_version_metrics" CASCADE;
  DROP TABLE "_case_studies_v_version_metrics_locales" CASCADE;
  DROP TABLE "_case_studies_v_version_content_placeholders" CASCADE;
  DROP TABLE "_case_studies_v" CASCADE;
  DROP TABLE "_case_studies_v_locales" CASCADE;
  DROP TABLE "_case_studies_v_rels" CASCADE;
  DROP TABLE "articles_content_placeholders" CASCADE;
  DROP TABLE "articles" CASCADE;
  DROP TABLE "articles_locales" CASCADE;
  DROP TABLE "articles_rels" CASCADE;
  DROP TABLE "_articles_v_version_content_placeholders" CASCADE;
  DROP TABLE "_articles_v" CASCADE;
  DROP TABLE "_articles_v_locales" CASCADE;
  DROP TABLE "_articles_v_rels" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "private_documents" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "categories_locales" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "tags_locales" CASCADE;
  DROP TABLE "authors_links" CASCADE;
  DROP TABLE "authors" CASCADE;
  DROP TABLE "authors_locales" CASCADE;
  DROP TABLE "team_members_credentials" CASCADE;
  DROP TABLE "team_members" CASCADE;
  DROP TABLE "team_members_locales" CASCADE;
  DROP TABLE "_team_members_v_version_credentials" CASCADE;
  DROP TABLE "_team_members_v" CASCADE;
  DROP TABLE "_team_members_v_locales" CASCADE;
  DROP TABLE "enquiries" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "audit_log" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "navigation_items_children" CASCADE;
  DROP TABLE "navigation_items_children_locales" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation_items_locales" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "navigation_locales" CASCADE;
  DROP TABLE "navigation_rels" CASCADE;
  DROP TABLE "_navigation_v_version_items_children" CASCADE;
  DROP TABLE "_navigation_v_version_items_children_locales" CASCADE;
  DROP TABLE "_navigation_v_version_items" CASCADE;
  DROP TABLE "_navigation_v_version_items_locales" CASCADE;
  DROP TABLE "_navigation_v" CASCADE;
  DROP TABLE "_navigation_v_locales" CASCADE;
  DROP TABLE "_navigation_v_rels" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns_links_locales" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_columns_locales" CASCADE;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer_legal_links_locales" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_locales" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "_footer_v_version_columns_links" CASCADE;
  DROP TABLE "_footer_v_version_columns_links_locales" CASCADE;
  DROP TABLE "_footer_v_version_columns" CASCADE;
  DROP TABLE "_footer_v_version_columns_locales" CASCADE;
  DROP TABLE "_footer_v_version_legal_links" CASCADE;
  DROP TABLE "_footer_v_version_legal_links_locales" CASCADE;
  DROP TABLE "_footer_v" CASCADE;
  DROP TABLE "_footer_v_locales" CASCADE;
  DROP TABLE "_footer_v_rels" CASCADE;
  DROP TABLE "site_settings_socials" CASCADE;
  DROP TABLE "site_settings_enquiries_notify_emails" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_pages_coll_source";
  DROP TYPE "public"."enum_pages_coll_layout";
  DROP TYPE "public"."enum_pages_coll_link_type";
  DROP TYPE "public"."enum_pages_coll_tone";
  DROP TYPE "public"."enum_pages_hero_primary_cta_type";
  DROP TYPE "public"."enum_pages_hero_secondary_cta_type";
  DROP TYPE "public"."enum_pages_hero_scene";
  DROP TYPE "public"."enum_pages_hero_tone";
  DROP TYPE "public"."enum_pages_rtxt_cta_type";
  DROP TYPE "public"."enum_pages_rtxt_width";
  DROP TYPE "public"."enum_pages_rtxt_tone";
  DROP TYPE "public"."enum_pages_imgtxt_image_position";
  DROP TYPE "public"."enum_pages_imgtxt_cta_type";
  DROP TYPE "public"."enum_pages_imgtxt_tone";
  DROP TYPE "public"."enum_pages_fimg_tone";
  DROP TYPE "public"."enum_pages_video_tone";
  DROP TYPE "public"."enum_pages_scene_scene";
  DROP TYPE "public"."enum_pages_scene_tone";
  DROP TYPE "public"."enum_pages_feat_layout";
  DROP TYPE "public"."enum_pages_feat_tone";
  DROP TYPE "public"."enum_pages_stats_tone";
  DROP TYPE "public"."enum_pages_proc_tone";
  DROP TYPE "public"."enum_pages_csshow_link_type";
  DROP TYPE "public"."enum_pages_csshow_mode";
  DROP TYPE "public"."enum_pages_csshow_tone";
  DROP TYPE "public"."enum_pages_testi_tone";
  DROP TYPE "public"."enum_pages_faq_tone";
  DROP TYPE "public"."enum_pages_cta_primary_cta_type";
  DROP TYPE "public"."enum_pages_cta_secondary_cta_type";
  DROP TYPE "public"."enum_pages_cta_tone";
  DROP TYPE "public"."enum_pages_rel_tone";
  DROP TYPE "public"."enum_pages_logos_tone";
  DROP TYPE "public"."enum_pages_modx_tone";
  DROP TYPE "public"."enum_pages_cmp_tone";
  DROP TYPE "public"."enum_pages_template";
  DROP TYPE "public"."enum_pages_review_status";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum___pages_v_coll_v_source";
  DROP TYPE "public"."enum___pages_v_coll_v_layout";
  DROP TYPE "public"."enum___pages_v_coll_v_link_type";
  DROP TYPE "public"."enum___pages_v_coll_v_tone";
  DROP TYPE "public"."enum___pages_v_hero_v_primary_cta_type";
  DROP TYPE "public"."enum___pages_v_hero_v_secondary_cta_type";
  DROP TYPE "public"."enum___pages_v_hero_v_scene";
  DROP TYPE "public"."enum___pages_v_hero_v_tone";
  DROP TYPE "public"."enum___pages_v_rtxt_v_cta_type";
  DROP TYPE "public"."enum___pages_v_rtxt_v_width";
  DROP TYPE "public"."enum___pages_v_rtxt_v_tone";
  DROP TYPE "public"."enum___pages_v_imgtxt_v_image_position";
  DROP TYPE "public"."enum___pages_v_imgtxt_v_cta_type";
  DROP TYPE "public"."enum___pages_v_imgtxt_v_tone";
  DROP TYPE "public"."enum___pages_v_fimg_v_tone";
  DROP TYPE "public"."enum___pages_v_video_v_tone";
  DROP TYPE "public"."enum___pages_v_scene_v_scene";
  DROP TYPE "public"."enum___pages_v_scene_v_tone";
  DROP TYPE "public"."enum___pages_v_feat_v_layout";
  DROP TYPE "public"."enum___pages_v_feat_v_tone";
  DROP TYPE "public"."enum___pages_v_stats_v_tone";
  DROP TYPE "public"."enum___pages_v_proc_v_tone";
  DROP TYPE "public"."enum___pages_v_csshow_v_link_type";
  DROP TYPE "public"."enum___pages_v_csshow_v_mode";
  DROP TYPE "public"."enum___pages_v_csshow_v_tone";
  DROP TYPE "public"."enum___pages_v_testi_v_tone";
  DROP TYPE "public"."enum___pages_v_faq_v_tone";
  DROP TYPE "public"."enum___pages_v_cta_v_primary_cta_type";
  DROP TYPE "public"."enum___pages_v_cta_v_secondary_cta_type";
  DROP TYPE "public"."enum___pages_v_cta_v_tone";
  DROP TYPE "public"."enum___pages_v_rel_v_tone";
  DROP TYPE "public"."enum___pages_v_logos_v_tone";
  DROP TYPE "public"."enum___pages_v_modx_v_tone";
  DROP TYPE "public"."enum___pages_v_cmp_v_tone";
  DROP TYPE "public"."enum__pages_v_version_template";
  DROP TYPE "public"."enum__pages_v_version_review_status";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_services_coll_source";
  DROP TYPE "public"."enum_services_coll_layout";
  DROP TYPE "public"."enum_services_coll_link_type";
  DROP TYPE "public"."enum_services_coll_tone";
  DROP TYPE "public"."enum_services_hero_primary_cta_type";
  DROP TYPE "public"."enum_services_hero_secondary_cta_type";
  DROP TYPE "public"."enum_services_hero_scene";
  DROP TYPE "public"."enum_services_hero_tone";
  DROP TYPE "public"."enum_services_rtxt_cta_type";
  DROP TYPE "public"."enum_services_rtxt_width";
  DROP TYPE "public"."enum_services_rtxt_tone";
  DROP TYPE "public"."enum_services_imgtxt_image_position";
  DROP TYPE "public"."enum_services_imgtxt_cta_type";
  DROP TYPE "public"."enum_services_imgtxt_tone";
  DROP TYPE "public"."enum_services_fimg_tone";
  DROP TYPE "public"."enum_services_video_tone";
  DROP TYPE "public"."enum_services_scene_scene";
  DROP TYPE "public"."enum_services_scene_tone";
  DROP TYPE "public"."enum_services_feat_layout";
  DROP TYPE "public"."enum_services_feat_tone";
  DROP TYPE "public"."enum_services_stats_tone";
  DROP TYPE "public"."enum_services_proc_tone";
  DROP TYPE "public"."enum_services_csshow_link_type";
  DROP TYPE "public"."enum_services_csshow_mode";
  DROP TYPE "public"."enum_services_csshow_tone";
  DROP TYPE "public"."enum_services_testi_tone";
  DROP TYPE "public"."enum_services_faq_tone";
  DROP TYPE "public"."enum_services_cta_primary_cta_type";
  DROP TYPE "public"."enum_services_cta_secondary_cta_type";
  DROP TYPE "public"."enum_services_cta_tone";
  DROP TYPE "public"."enum_services_rel_tone";
  DROP TYPE "public"."enum_services_logos_tone";
  DROP TYPE "public"."enum_services_modx_tone";
  DROP TYPE "public"."enum_services_cmp_tone";
  DROP TYPE "public"."enum_services_review_status";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum___services_v_coll_v_source";
  DROP TYPE "public"."enum___services_v_coll_v_layout";
  DROP TYPE "public"."enum___services_v_coll_v_link_type";
  DROP TYPE "public"."enum___services_v_coll_v_tone";
  DROP TYPE "public"."enum___services_v_hero_v_primary_cta_type";
  DROP TYPE "public"."enum___services_v_hero_v_secondary_cta_type";
  DROP TYPE "public"."enum___services_v_hero_v_scene";
  DROP TYPE "public"."enum___services_v_hero_v_tone";
  DROP TYPE "public"."enum___services_v_rtxt_v_cta_type";
  DROP TYPE "public"."enum___services_v_rtxt_v_width";
  DROP TYPE "public"."enum___services_v_rtxt_v_tone";
  DROP TYPE "public"."enum___services_v_imgtxt_v_image_position";
  DROP TYPE "public"."enum___services_v_imgtxt_v_cta_type";
  DROP TYPE "public"."enum___services_v_imgtxt_v_tone";
  DROP TYPE "public"."enum___services_v_fimg_v_tone";
  DROP TYPE "public"."enum___services_v_video_v_tone";
  DROP TYPE "public"."enum___services_v_scene_v_scene";
  DROP TYPE "public"."enum___services_v_scene_v_tone";
  DROP TYPE "public"."enum___services_v_feat_v_layout";
  DROP TYPE "public"."enum___services_v_feat_v_tone";
  DROP TYPE "public"."enum___services_v_stats_v_tone";
  DROP TYPE "public"."enum___services_v_proc_v_tone";
  DROP TYPE "public"."enum___services_v_csshow_v_link_type";
  DROP TYPE "public"."enum___services_v_csshow_v_mode";
  DROP TYPE "public"."enum___services_v_csshow_v_tone";
  DROP TYPE "public"."enum___services_v_testi_v_tone";
  DROP TYPE "public"."enum___services_v_faq_v_tone";
  DROP TYPE "public"."enum___services_v_cta_v_primary_cta_type";
  DROP TYPE "public"."enum___services_v_cta_v_secondary_cta_type";
  DROP TYPE "public"."enum___services_v_cta_v_tone";
  DROP TYPE "public"."enum___services_v_rel_v_tone";
  DROP TYPE "public"."enum___services_v_logos_v_tone";
  DROP TYPE "public"."enum___services_v_modx_v_tone";
  DROP TYPE "public"."enum___services_v_cmp_v_tone";
  DROP TYPE "public"."enum__services_v_version_review_status";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum__services_v_published_locale";
  DROP TYPE "public"."enum_platforms_company_size";
  DROP TYPE "public"."enum_platforms_coll_source";
  DROP TYPE "public"."enum_platforms_coll_layout";
  DROP TYPE "public"."enum_platforms_coll_link_type";
  DROP TYPE "public"."enum_platforms_coll_tone";
  DROP TYPE "public"."enum_platforms_hero_primary_cta_type";
  DROP TYPE "public"."enum_platforms_hero_secondary_cta_type";
  DROP TYPE "public"."enum_platforms_hero_scene";
  DROP TYPE "public"."enum_platforms_hero_tone";
  DROP TYPE "public"."enum_platforms_rtxt_cta_type";
  DROP TYPE "public"."enum_platforms_rtxt_width";
  DROP TYPE "public"."enum_platforms_rtxt_tone";
  DROP TYPE "public"."enum_platforms_imgtxt_image_position";
  DROP TYPE "public"."enum_platforms_imgtxt_cta_type";
  DROP TYPE "public"."enum_platforms_imgtxt_tone";
  DROP TYPE "public"."enum_platforms_fimg_tone";
  DROP TYPE "public"."enum_platforms_video_tone";
  DROP TYPE "public"."enum_platforms_scene_scene";
  DROP TYPE "public"."enum_platforms_scene_tone";
  DROP TYPE "public"."enum_platforms_feat_layout";
  DROP TYPE "public"."enum_platforms_feat_tone";
  DROP TYPE "public"."enum_platforms_stats_tone";
  DROP TYPE "public"."enum_platforms_proc_tone";
  DROP TYPE "public"."enum_platforms_csshow_link_type";
  DROP TYPE "public"."enum_platforms_csshow_mode";
  DROP TYPE "public"."enum_platforms_csshow_tone";
  DROP TYPE "public"."enum_platforms_testi_tone";
  DROP TYPE "public"."enum_platforms_faq_tone";
  DROP TYPE "public"."enum_platforms_cta_primary_cta_type";
  DROP TYPE "public"."enum_platforms_cta_secondary_cta_type";
  DROP TYPE "public"."enum_platforms_cta_tone";
  DROP TYPE "public"."enum_platforms_rel_tone";
  DROP TYPE "public"."enum_platforms_logos_tone";
  DROP TYPE "public"."enum_platforms_modx_tone";
  DROP TYPE "public"."enum_platforms_cmp_tone";
  DROP TYPE "public"."enum_platforms_partnership_status";
  DROP TYPE "public"."enum_platforms_review_status";
  DROP TYPE "public"."enum_platforms_verification_status";
  DROP TYPE "public"."enum_platforms_status";
  DROP TYPE "public"."enum__platforms_v_version_company_size";
  DROP TYPE "public"."enum___platforms_v_coll_v_source";
  DROP TYPE "public"."enum___platforms_v_coll_v_layout";
  DROP TYPE "public"."enum___platforms_v_coll_v_link_type";
  DROP TYPE "public"."enum___platforms_v_coll_v_tone";
  DROP TYPE "public"."enum___platforms_v_hero_v_primary_cta_type";
  DROP TYPE "public"."enum___platforms_v_hero_v_secondary_cta_type";
  DROP TYPE "public"."enum___platforms_v_hero_v_scene";
  DROP TYPE "public"."enum___platforms_v_hero_v_tone";
  DROP TYPE "public"."enum___platforms_v_rtxt_v_cta_type";
  DROP TYPE "public"."enum___platforms_v_rtxt_v_width";
  DROP TYPE "public"."enum___platforms_v_rtxt_v_tone";
  DROP TYPE "public"."enum___platforms_v_imgtxt_v_image_position";
  DROP TYPE "public"."enum___platforms_v_imgtxt_v_cta_type";
  DROP TYPE "public"."enum___platforms_v_imgtxt_v_tone";
  DROP TYPE "public"."enum___platforms_v_fimg_v_tone";
  DROP TYPE "public"."enum___platforms_v_video_v_tone";
  DROP TYPE "public"."enum___platforms_v_scene_v_scene";
  DROP TYPE "public"."enum___platforms_v_scene_v_tone";
  DROP TYPE "public"."enum___platforms_v_feat_v_layout";
  DROP TYPE "public"."enum___platforms_v_feat_v_tone";
  DROP TYPE "public"."enum___platforms_v_stats_v_tone";
  DROP TYPE "public"."enum___platforms_v_proc_v_tone";
  DROP TYPE "public"."enum___platforms_v_csshow_v_link_type";
  DROP TYPE "public"."enum___platforms_v_csshow_v_mode";
  DROP TYPE "public"."enum___platforms_v_csshow_v_tone";
  DROP TYPE "public"."enum___platforms_v_testi_v_tone";
  DROP TYPE "public"."enum___platforms_v_faq_v_tone";
  DROP TYPE "public"."enum___platforms_v_cta_v_primary_cta_type";
  DROP TYPE "public"."enum___platforms_v_cta_v_secondary_cta_type";
  DROP TYPE "public"."enum___platforms_v_cta_v_tone";
  DROP TYPE "public"."enum___platforms_v_rel_v_tone";
  DROP TYPE "public"."enum___platforms_v_logos_v_tone";
  DROP TYPE "public"."enum___platforms_v_modx_v_tone";
  DROP TYPE "public"."enum___platforms_v_cmp_v_tone";
  DROP TYPE "public"."enum__platforms_v_version_partnership_status";
  DROP TYPE "public"."enum__platforms_v_version_review_status";
  DROP TYPE "public"."enum__platforms_v_version_verification_status";
  DROP TYPE "public"."enum__platforms_v_version_status";
  DROP TYPE "public"."enum__platforms_v_published_locale";
  DROP TYPE "public"."enum_odoo_services_coll_source";
  DROP TYPE "public"."enum_odoo_services_coll_layout";
  DROP TYPE "public"."enum_odoo_services_coll_link_type";
  DROP TYPE "public"."enum_odoo_services_coll_tone";
  DROP TYPE "public"."enum_odoo_services_hero_primary_cta_type";
  DROP TYPE "public"."enum_odoo_services_hero_secondary_cta_type";
  DROP TYPE "public"."enum_odoo_services_hero_scene";
  DROP TYPE "public"."enum_odoo_services_hero_tone";
  DROP TYPE "public"."enum_odoo_services_rtxt_cta_type";
  DROP TYPE "public"."enum_odoo_services_rtxt_width";
  DROP TYPE "public"."enum_odoo_services_rtxt_tone";
  DROP TYPE "public"."enum_odoo_services_imgtxt_image_position";
  DROP TYPE "public"."enum_odoo_services_imgtxt_cta_type";
  DROP TYPE "public"."enum_odoo_services_imgtxt_tone";
  DROP TYPE "public"."enum_odoo_services_fimg_tone";
  DROP TYPE "public"."enum_odoo_services_video_tone";
  DROP TYPE "public"."enum_odoo_services_scene_scene";
  DROP TYPE "public"."enum_odoo_services_scene_tone";
  DROP TYPE "public"."enum_odoo_services_feat_layout";
  DROP TYPE "public"."enum_odoo_services_feat_tone";
  DROP TYPE "public"."enum_odoo_services_stats_tone";
  DROP TYPE "public"."enum_odoo_services_proc_tone";
  DROP TYPE "public"."enum_odoo_services_csshow_link_type";
  DROP TYPE "public"."enum_odoo_services_csshow_mode";
  DROP TYPE "public"."enum_odoo_services_csshow_tone";
  DROP TYPE "public"."enum_odoo_services_testi_tone";
  DROP TYPE "public"."enum_odoo_services_faq_tone";
  DROP TYPE "public"."enum_odoo_services_cta_primary_cta_type";
  DROP TYPE "public"."enum_odoo_services_cta_secondary_cta_type";
  DROP TYPE "public"."enum_odoo_services_cta_tone";
  DROP TYPE "public"."enum_odoo_services_rel_tone";
  DROP TYPE "public"."enum_odoo_services_logos_tone";
  DROP TYPE "public"."enum_odoo_services_modx_tone";
  DROP TYPE "public"."enum_odoo_services_cmp_tone";
  DROP TYPE "public"."enum_odoo_services_review_status";
  DROP TYPE "public"."enum_odoo_services_status";
  DROP TYPE "public"."enum___odoo_services_v_coll_v_source";
  DROP TYPE "public"."enum___odoo_services_v_coll_v_layout";
  DROP TYPE "public"."enum___odoo_services_v_coll_v_link_type";
  DROP TYPE "public"."enum___odoo_services_v_coll_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_hero_v_primary_cta_type";
  DROP TYPE "public"."enum___odoo_services_v_hero_v_secondary_cta_type";
  DROP TYPE "public"."enum___odoo_services_v_hero_v_scene";
  DROP TYPE "public"."enum___odoo_services_v_hero_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_rtxt_v_cta_type";
  DROP TYPE "public"."enum___odoo_services_v_rtxt_v_width";
  DROP TYPE "public"."enum___odoo_services_v_rtxt_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_imgtxt_v_image_position";
  DROP TYPE "public"."enum___odoo_services_v_imgtxt_v_cta_type";
  DROP TYPE "public"."enum___odoo_services_v_imgtxt_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_fimg_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_video_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_scene_v_scene";
  DROP TYPE "public"."enum___odoo_services_v_scene_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_feat_v_layout";
  DROP TYPE "public"."enum___odoo_services_v_feat_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_stats_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_proc_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_csshow_v_link_type";
  DROP TYPE "public"."enum___odoo_services_v_csshow_v_mode";
  DROP TYPE "public"."enum___odoo_services_v_csshow_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_testi_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_faq_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_cta_v_primary_cta_type";
  DROP TYPE "public"."enum___odoo_services_v_cta_v_secondary_cta_type";
  DROP TYPE "public"."enum___odoo_services_v_cta_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_rel_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_logos_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_modx_v_tone";
  DROP TYPE "public"."enum___odoo_services_v_cmp_v_tone";
  DROP TYPE "public"."enum__odoo_services_v_version_review_status";
  DROP TYPE "public"."enum__odoo_services_v_version_status";
  DROP TYPE "public"."enum__odoo_services_v_published_locale";
  DROP TYPE "public"."enum_real_estate_modules_coll_source";
  DROP TYPE "public"."enum_real_estate_modules_coll_layout";
  DROP TYPE "public"."enum_real_estate_modules_coll_link_type";
  DROP TYPE "public"."enum_real_estate_modules_coll_tone";
  DROP TYPE "public"."enum_real_estate_modules_hero_primary_cta_type";
  DROP TYPE "public"."enum_real_estate_modules_hero_secondary_cta_type";
  DROP TYPE "public"."enum_real_estate_modules_hero_scene";
  DROP TYPE "public"."enum_real_estate_modules_hero_tone";
  DROP TYPE "public"."enum_real_estate_modules_rtxt_cta_type";
  DROP TYPE "public"."enum_real_estate_modules_rtxt_width";
  DROP TYPE "public"."enum_real_estate_modules_rtxt_tone";
  DROP TYPE "public"."enum_real_estate_modules_imgtxt_image_position";
  DROP TYPE "public"."enum_real_estate_modules_imgtxt_cta_type";
  DROP TYPE "public"."enum_real_estate_modules_imgtxt_tone";
  DROP TYPE "public"."enum_real_estate_modules_fimg_tone";
  DROP TYPE "public"."enum_real_estate_modules_video_tone";
  DROP TYPE "public"."enum_real_estate_modules_scene_scene";
  DROP TYPE "public"."enum_real_estate_modules_scene_tone";
  DROP TYPE "public"."enum_real_estate_modules_feat_layout";
  DROP TYPE "public"."enum_real_estate_modules_feat_tone";
  DROP TYPE "public"."enum_real_estate_modules_stats_tone";
  DROP TYPE "public"."enum_real_estate_modules_proc_tone";
  DROP TYPE "public"."enum_real_estate_modules_csshow_link_type";
  DROP TYPE "public"."enum_real_estate_modules_csshow_mode";
  DROP TYPE "public"."enum_real_estate_modules_csshow_tone";
  DROP TYPE "public"."enum_real_estate_modules_testi_tone";
  DROP TYPE "public"."enum_real_estate_modules_faq_tone";
  DROP TYPE "public"."enum_real_estate_modules_cta_primary_cta_type";
  DROP TYPE "public"."enum_real_estate_modules_cta_secondary_cta_type";
  DROP TYPE "public"."enum_real_estate_modules_cta_tone";
  DROP TYPE "public"."enum_real_estate_modules_rel_tone";
  DROP TYPE "public"."enum_real_estate_modules_logos_tone";
  DROP TYPE "public"."enum_real_estate_modules_modx_tone";
  DROP TYPE "public"."enum_real_estate_modules_cmp_tone";
  DROP TYPE "public"."enum_real_estate_modules_lifecycle_stage";
  DROP TYPE "public"."enum_real_estate_modules_review_status";
  DROP TYPE "public"."enum_real_estate_modules_verification_status";
  DROP TYPE "public"."enum_real_estate_modules_status";
  DROP TYPE "public"."enum___real_estate_modules_v_coll_v_source";
  DROP TYPE "public"."enum___real_estate_modules_v_coll_v_layout";
  DROP TYPE "public"."enum___real_estate_modules_v_coll_v_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_coll_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_hero_v_primary_cta_type";
  DROP TYPE "public"."enum___real_estate_modules_v_hero_v_secondary_cta_type";
  DROP TYPE "public"."enum___real_estate_modules_v_hero_v_scene";
  DROP TYPE "public"."enum___real_estate_modules_v_hero_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_rtxt_v_cta_type";
  DROP TYPE "public"."enum___real_estate_modules_v_rtxt_v_width";
  DROP TYPE "public"."enum___real_estate_modules_v_rtxt_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_imgtxt_v_image_position";
  DROP TYPE "public"."enum___real_estate_modules_v_imgtxt_v_cta_type";
  DROP TYPE "public"."enum___real_estate_modules_v_imgtxt_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_fimg_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_video_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_scene_v_scene";
  DROP TYPE "public"."enum___real_estate_modules_v_scene_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_feat_v_layout";
  DROP TYPE "public"."enum___real_estate_modules_v_feat_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_stats_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_proc_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_csshow_v_link_type";
  DROP TYPE "public"."enum___real_estate_modules_v_csshow_v_mode";
  DROP TYPE "public"."enum___real_estate_modules_v_csshow_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_testi_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_faq_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_cta_v_primary_cta_type";
  DROP TYPE "public"."enum___real_estate_modules_v_cta_v_secondary_cta_type";
  DROP TYPE "public"."enum___real_estate_modules_v_cta_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_rel_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_logos_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_modx_v_tone";
  DROP TYPE "public"."enum___real_estate_modules_v_cmp_v_tone";
  DROP TYPE "public"."enum__real_estate_modules_v_version_lifecycle_stage";
  DROP TYPE "public"."enum__real_estate_modules_v_version_review_status";
  DROP TYPE "public"."enum__real_estate_modules_v_version_verification_status";
  DROP TYPE "public"."enum__real_estate_modules_v_version_status";
  DROP TYPE "public"."enum__real_estate_modules_v_published_locale";
  DROP TYPE "public"."enum_industries_coll_source";
  DROP TYPE "public"."enum_industries_coll_layout";
  DROP TYPE "public"."enum_industries_coll_link_type";
  DROP TYPE "public"."enum_industries_coll_tone";
  DROP TYPE "public"."enum_industries_hero_primary_cta_type";
  DROP TYPE "public"."enum_industries_hero_secondary_cta_type";
  DROP TYPE "public"."enum_industries_hero_scene";
  DROP TYPE "public"."enum_industries_hero_tone";
  DROP TYPE "public"."enum_industries_rtxt_cta_type";
  DROP TYPE "public"."enum_industries_rtxt_width";
  DROP TYPE "public"."enum_industries_rtxt_tone";
  DROP TYPE "public"."enum_industries_imgtxt_image_position";
  DROP TYPE "public"."enum_industries_imgtxt_cta_type";
  DROP TYPE "public"."enum_industries_imgtxt_tone";
  DROP TYPE "public"."enum_industries_fimg_tone";
  DROP TYPE "public"."enum_industries_video_tone";
  DROP TYPE "public"."enum_industries_scene_scene";
  DROP TYPE "public"."enum_industries_scene_tone";
  DROP TYPE "public"."enum_industries_feat_layout";
  DROP TYPE "public"."enum_industries_feat_tone";
  DROP TYPE "public"."enum_industries_stats_tone";
  DROP TYPE "public"."enum_industries_proc_tone";
  DROP TYPE "public"."enum_industries_csshow_link_type";
  DROP TYPE "public"."enum_industries_csshow_mode";
  DROP TYPE "public"."enum_industries_csshow_tone";
  DROP TYPE "public"."enum_industries_testi_tone";
  DROP TYPE "public"."enum_industries_faq_tone";
  DROP TYPE "public"."enum_industries_cta_primary_cta_type";
  DROP TYPE "public"."enum_industries_cta_secondary_cta_type";
  DROP TYPE "public"."enum_industries_cta_tone";
  DROP TYPE "public"."enum_industries_rel_tone";
  DROP TYPE "public"."enum_industries_logos_tone";
  DROP TYPE "public"."enum_industries_modx_tone";
  DROP TYPE "public"."enum_industries_cmp_tone";
  DROP TYPE "public"."enum_industries_review_status";
  DROP TYPE "public"."enum_industries_status";
  DROP TYPE "public"."enum___industries_v_coll_v_source";
  DROP TYPE "public"."enum___industries_v_coll_v_layout";
  DROP TYPE "public"."enum___industries_v_coll_v_link_type";
  DROP TYPE "public"."enum___industries_v_coll_v_tone";
  DROP TYPE "public"."enum___industries_v_hero_v_primary_cta_type";
  DROP TYPE "public"."enum___industries_v_hero_v_secondary_cta_type";
  DROP TYPE "public"."enum___industries_v_hero_v_scene";
  DROP TYPE "public"."enum___industries_v_hero_v_tone";
  DROP TYPE "public"."enum___industries_v_rtxt_v_cta_type";
  DROP TYPE "public"."enum___industries_v_rtxt_v_width";
  DROP TYPE "public"."enum___industries_v_rtxt_v_tone";
  DROP TYPE "public"."enum___industries_v_imgtxt_v_image_position";
  DROP TYPE "public"."enum___industries_v_imgtxt_v_cta_type";
  DROP TYPE "public"."enum___industries_v_imgtxt_v_tone";
  DROP TYPE "public"."enum___industries_v_fimg_v_tone";
  DROP TYPE "public"."enum___industries_v_video_v_tone";
  DROP TYPE "public"."enum___industries_v_scene_v_scene";
  DROP TYPE "public"."enum___industries_v_scene_v_tone";
  DROP TYPE "public"."enum___industries_v_feat_v_layout";
  DROP TYPE "public"."enum___industries_v_feat_v_tone";
  DROP TYPE "public"."enum___industries_v_stats_v_tone";
  DROP TYPE "public"."enum___industries_v_proc_v_tone";
  DROP TYPE "public"."enum___industries_v_csshow_v_link_type";
  DROP TYPE "public"."enum___industries_v_csshow_v_mode";
  DROP TYPE "public"."enum___industries_v_csshow_v_tone";
  DROP TYPE "public"."enum___industries_v_testi_v_tone";
  DROP TYPE "public"."enum___industries_v_faq_v_tone";
  DROP TYPE "public"."enum___industries_v_cta_v_primary_cta_type";
  DROP TYPE "public"."enum___industries_v_cta_v_secondary_cta_type";
  DROP TYPE "public"."enum___industries_v_cta_v_tone";
  DROP TYPE "public"."enum___industries_v_rel_v_tone";
  DROP TYPE "public"."enum___industries_v_logos_v_tone";
  DROP TYPE "public"."enum___industries_v_modx_v_tone";
  DROP TYPE "public"."enum___industries_v_cmp_v_tone";
  DROP TYPE "public"."enum__industries_v_version_review_status";
  DROP TYPE "public"."enum__industries_v_version_status";
  DROP TYPE "public"."enum__industries_v_published_locale";
  DROP TYPE "public"."enum_case_studies_review_status";
  DROP TYPE "public"."enum_case_studies_verification_status";
  DROP TYPE "public"."enum_case_studies_status";
  DROP TYPE "public"."enum__case_studies_v_version_review_status";
  DROP TYPE "public"."enum__case_studies_v_version_verification_status";
  DROP TYPE "public"."enum__case_studies_v_version_status";
  DROP TYPE "public"."enum__case_studies_v_published_locale";
  DROP TYPE "public"."enum_articles_review_status";
  DROP TYPE "public"."enum_articles_status";
  DROP TYPE "public"."enum__articles_v_version_review_status";
  DROP TYPE "public"."enum__articles_v_version_status";
  DROP TYPE "public"."enum__articles_v_published_locale";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_media_kind";
  DROP TYPE "public"."enum_team_members_verification_status";
  DROP TYPE "public"."enum_team_members_status";
  DROP TYPE "public"."enum__team_members_v_version_verification_status";
  DROP TYPE "public"."enum__team_members_v_version_status";
  DROP TYPE "public"."enum__team_members_v_published_locale";
  DROP TYPE "public"."enum_enquiries_status";
  DROP TYPE "public"."enum_enquiries_kind";
  DROP TYPE "public"."enum_redirects_status_code";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_navigation_items_children_type";
  DROP TYPE "public"."enum_navigation_items_type";
  DROP TYPE "public"."enum_navigation_primary_cta_type";
  DROP TYPE "public"."enum_navigation_status";
  DROP TYPE "public"."enum__navigation_v_version_items_children_type";
  DROP TYPE "public"."enum__navigation_v_version_items_type";
  DROP TYPE "public"."enum__navigation_v_version_primary_cta_type";
  DROP TYPE "public"."enum__navigation_v_version_status";
  DROP TYPE "public"."enum__navigation_v_published_locale";
  DROP TYPE "public"."enum_footer_columns_links_type";
  DROP TYPE "public"."enum_footer_legal_links_type";
  DROP TYPE "public"."enum_footer_status";
  DROP TYPE "public"."enum__footer_v_version_columns_links_type";
  DROP TYPE "public"."enum__footer_v_version_legal_links_type";
  DROP TYPE "public"."enum__footer_v_version_status";
  DROP TYPE "public"."enum__footer_v_published_locale";
  DROP TYPE "public"."enum_site_settings_socials_platform";`)
}
