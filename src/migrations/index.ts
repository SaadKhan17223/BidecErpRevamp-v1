import * as migration_20261212_152404_initial from './20261212_152404_initial';
import * as migration_20261212_154720_closing_cta from './20261212_154720_closing_cta';
import * as migration_20261212_170037_vercel_blob from './20261212_170037_vercel_blob';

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
    name: '20261212_170037_vercel_blob'
  },
];
