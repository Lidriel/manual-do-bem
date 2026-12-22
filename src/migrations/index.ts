import * as migration_20261219_182034_inicial from './20261219_182034_inicial';
import * as migration_20261222_032858_artigos_e_paginas_apoio from './20261222_032858_artigos_e_paginas_apoio';

export const migrations = [
  {
    up: migration_20261219_182034_inicial.up,
    down: migration_20261219_182034_inicial.down,
    name: '20261219_182034_inicial',
  },
  {
    up: migration_20261222_032858_artigos_e_paginas_apoio.up,
    down: migration_20261222_032858_artigos_e_paginas_apoio.down,
    name: '20261222_032858_artigos_e_paginas_apoio'
  },
];
