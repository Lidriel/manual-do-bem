import * as migration_20261219_182034_inicial from './20261219_182034_inicial';

export const migrations = [
  {
    up: migration_20261219_182034_inicial.up,
    down: migration_20261219_182034_inicial.down,
    name: '20261219_182034_inicial'
  },
];
