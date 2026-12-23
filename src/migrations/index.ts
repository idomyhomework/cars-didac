import * as migration_20261223_164427_inicial from './20261223_164427_inicial';

export const migrations = [
  {
    up: migration_20261223_164427_inicial.up,
    down: migration_20261223_164427_inicial.down,
    name: '20261223_164427_inicial'
  },
];
