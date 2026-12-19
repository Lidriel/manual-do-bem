import { describe, expect, it } from 'vitest'

import { validarAmbienteMigracao } from '../scripts/ambiente-migracao.mjs'

describe('guarda de ambiente das migrações', () => {
  it('exige APP_ENV', () => {
    expect(validarAmbienteMigracao({ comando: 'migrate', env: {} })).toMatch(/APP_ENV/)
    expect(validarAmbienteMigracao({ comando: 'migrate', env: { APP_ENV: 'homolog' } })).toMatch(
      /inválido/,
    )
  })

  it('aceita o ambiente local de desenvolvimento', () => {
    expect(validarAmbienteMigracao({ comando: 'migrate', env: { APP_ENV: 'dev' } })).toBeNull()
    expect(
      validarAmbienteMigracao({ comando: 'migrate:create', env: { APP_ENV: 'dev' } }),
    ).toBeNull()
  })

  it('exige correspondência entre APP_ENV e VERCEL_ENV', () => {
    expect(
      validarAmbienteMigracao({
        comando: 'migrate',
        env: { APP_ENV: 'prod', VERCEL_ENV: 'production' },
      }),
    ).toBeNull()
    expect(
      validarAmbienteMigracao({
        comando: 'migrate',
        env: { APP_ENV: 'preview', VERCEL_ENV: 'preview' },
      }),
    ).toBeNull()
    expect(
      validarAmbienteMigracao({
        comando: 'migrate',
        env: { APP_ENV: 'preview', VERCEL_ENV: 'production' },
      }),
    ).toMatch(/não corresponde/)
    expect(
      validarAmbienteMigracao({
        comando: 'migrate',
        env: { APP_ENV: 'ci', VERCEL_ENV: 'preview' },
      }),
    ).toMatch(/ci/)
  })

  it('bloqueia criação de migração fora do ambiente local', () => {
    expect(
      validarAmbienteMigracao({
        comando: 'migrate:create',
        env: { APP_ENV: 'prod' },
      }),
    ).toMatch(/ambiente local/)
    expect(
      validarAmbienteMigracao({
        comando: 'migrate:create',
        env: { APP_ENV: 'preview' },
      }),
    ).toMatch(/ambiente local/)
    expect(
      validarAmbienteMigracao({
        comando: 'migrate:create',
        env: { APP_ENV: 'dev', VERCEL_ENV: 'development' },
      }),
    ).toMatch(/ambiente local/)
  })

  it('permite CI fora da Vercel', () => {
    expect(validarAmbienteMigracao({ comando: 'migrate', env: { APP_ENV: 'ci' } })).toBeNull()
  })
})
