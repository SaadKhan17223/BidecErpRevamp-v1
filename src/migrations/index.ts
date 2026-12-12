import * as migration_20261212_152404_initial from './20261212_152404_initial';
import * as migration_20261212_154720_closing_cta from './20261212_154720_closing_cta';

export const migrations = [
  {
    up: migration_20261212_152404_initial.up,
    down: migration_20261212_152404_initial.down,
    name: '20261212_152404_initial',
  },
  {
    up: migration_20261212_154720_closing_cta.up,
    down: migration_20261212_154720_closing_cta.down,
    name: '20261212_154720_closing_cta'
  },
];
