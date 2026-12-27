import * as migration_20261223_164427_inicial from './20261223_164427_inicial';
import * as migration_20261227_134051_carta_foto from './20261227_134051_carta_foto';

export const migrations = [
  {
    up: migration_20261223_164427_inicial.up,
    down: migration_20261223_164427_inicial.down,
    name: '20261223_164427_inicial',
  },
  {
    up: migration_20261227_134051_carta_foto.up,
    down: migration_20261227_134051_carta_foto.down,
    name: '20261227_134051_carta_foto'
  },
];
