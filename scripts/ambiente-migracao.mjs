/**
 * Guarda de ambiente para comandos de migração.
 * Função pura para facilitar testes; não acessa banco nem processo.
 */

export const AMBIENTES = ['dev', 'preview', 'prod', 'ci']

const MAPA_VERCEL = {
  production: 'prod',
  preview: 'preview',
  development: 'dev',
}

/**
 * @param {{ comando: string, env: Record<string, string | undefined> }} entrada
 * @returns {string | null} mensagem de erro, ou null se o ambiente está coerente
 */
export function validarAmbienteMigracao({ comando, env }) {
  const appEnv = env.APP_ENV?.trim()
  const vercelEnv = env.VERCEL_ENV?.trim()

  if (!appEnv) {
    return 'APP_ENV não definido. Use dev (local), preview (Vercel Preview), prod (Vercel Production) ou ci (CI).'
  }

  if (!AMBIENTES.includes(appEnv)) {
    return `APP_ENV inválido: "${appEnv}". Valores aceitos: ${AMBIENTES.join(', ')}.`
  }

  if (vercelEnv) {
    const esperado = MAPA_VERCEL[vercelEnv]
    if (!esperado) {
      return `VERCEL_ENV desconhecido: "${vercelEnv}".`
    }
    if (appEnv === 'ci') {
      return 'APP_ENV=ci não pode ser usado em builds da Vercel.'
    }
    if (appEnv !== esperado) {
      return `APP_ENV="${appEnv}" não corresponde a VERCEL_ENV="${vercelEnv}" (esperado "${esperado}"). Verifique as variáveis do ambiente na Vercel.`
    }
  }

  if (
    comando === 'migrate:create' &&
    (appEnv === 'prod' || appEnv === 'preview' || Boolean(vercelEnv))
  ) {
    return 'Novas migrações devem ser criadas apenas no ambiente local (APP_ENV=dev).'
  }

  return null
}
