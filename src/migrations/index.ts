import * as migration_20261212_152404_initial from './20261212_152404_initial';
import * as migration_20261212_154720_closing_cta from './20261212_154720_closing_cta';
import * as migration_20261212_170037_vercel_blob from './20261212_170037_vercel_blob';
import * as migration_20261213_121755_kit_blocks from './20261213_121755_kit_blocks';
import * as migration_20261213_125133_kit_panels from './20261213_125133_kit_panels';
import * as migration_20261213_125200_home_showcase from './20261213_125200_home_showcase';
import * as migration_20261214_160000_production_content from './20261214_160000_production_content';
import * as migration_20261214_170000_team_fix from './20261214_170000_team_fix';
import * as migration_20261214_191746_impact_why_packages from './20261214_191746_impact_why_packages';
import * as migration_20261214_192956_hero_facts from './20261214_192956_hero_facts';
import * as migration_20261215_010000_partner_sections from './20261215_010000_partner_sections';
import * as migration_20261215_020000_hero_facts_data from './20261215_020000_hero_facts_data';
import * as migration_20261215_030000_simpler_menu from './20261215_030000_simpler_menu';
import * as migration_20261215_040000_arabic_content from './20261215_040000_arabic_content';
import * as migration_20261215_160945_email_settings from './20261215_160945_email_settings';
import * as migration_20261215_170000_arabic_content_refresh from './20261215_170000_arabic_content_refresh';

export const migrations = [
  {
    up: migration_20261212_152404_initial.up,
    down: migration_20261212_152404_initial.down,
    name: '20261212_152404_initial',
  },
  {
    up: migration_20261212_154720_closing_cta.up,
    down: migration_20261212_154720_closing_cta.down,
    name: '20261212_154720_closing_cta',
  },
  {
    up: migration_20261212_170037_vercel_blob.up,
    down: migration_20261212_170037_vercel_blob.down,
    name: '20261212_170037_vercel_blob',
  },
  {
    up: migration_20261213_121755_kit_blocks.up,
    down: migration_20261213_121755_kit_blocks.down,
    name: '20261213_121755_kit_blocks',
  },
  {
    up: migration_20261213_125133_kit_panels.up,
    down: migration_20261213_125133_kit_panels.down,
    name: '20261213_125133_kit_panels',
  },
  {
    up: migration_20261213_125200_home_showcase.up,
    down: migration_20261213_125200_home_showcase.down,
    name: '20261213_125200_home_showcase',
  },
  {
    up: migration_20261214_160000_production_content.up,
    down: migration_20261214_160000_production_content.down,
    name: '20261214_160000_production_content',
  },
  {
    up: migration_20261214_170000_team_fix.up,
    down: migration_20261214_170000_team_fix.down,
    name: '20261214_170000_team_fix',
  },
  {
    up: migration_20261214_191746_impact_why_packages.up,
    down: migration_20261214_191746_impact_why_packages.down,
    name: '20261214_191746_impact_why_packages',
  },
  {
    up: migration_20261214_192956_hero_facts.up,
    down: migration_20261214_192956_hero_facts.down,
    name: '20261214_192956_hero_facts',
  },
  {
    up: migration_20261215_010000_partner_sections.up,
    down: migration_20261215_010000_partner_sections.down,
    name: '20261215_010000_partner_sections',
  },
  {
    up: migration_20261215_020000_hero_facts_data.up,
    down: migration_20261215_020000_hero_facts_data.down,
    name: '20261215_020000_hero_facts_data',
  },
  {
    up: migration_20261215_030000_simpler_menu.up,
    down: migration_20261215_030000_simpler_menu.down,
    name: '20261215_030000_simpler_menu',
  },
  {
    up: migration_20261215_040000_arabic_content.up,
    down: migration_20261215_040000_arabic_content.down,
    name: '20261215_040000_arabic_content',
  },
  {
    up: migration_20261215_160945_email_settings.up,
    down: migration_20261215_160945_email_settings.down,
    name: '20261215_160945_email_settings'
  },
  {
    up: migration_20261215_170000_arabic_content_refresh.up,
    down: migration_20261215_170000_arabic_content_refresh.down,
    name: '20261215_170000_arabic_content_refresh',
  },
];
