#!/usr/bin/env node
/**
 * Wrapper das migrações do Payload.
 *
 * - Carrega .env.local e .env (sem sobrescrever variáveis já definidas pelo ambiente).
 * - Usa DATABASE_URL_DIRECT (conexão sem pool) para migrar quando disponível.
 * - Valida APP_ENV x VERCEL_ENV antes de tocar no banco.
 * - Repassa o comando para a CLI do Payload.
 */
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'

import { validarAmbienteMigracao } from './ambiente-migracao.mjs'

const COMANDOS_PERMITIDOS = new Set(['migrate', 'migrate:create', 'migrate:status'])

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

dotenv.config({ path: path.join(raiz, '.env.local'), quiet: true })
dotenv.config({ path: path.join(raiz, '.env'), quiet: true })

const [comando, ...argumentosExtras] = process.argv.slice(2)

if (!comando || !COMANDOS_PERMITIDOS.has(comando)) {
  console.error(`Uso: node scripts/db-migrate.mjs <${[...COMANDOS_PERMITIDOS].join('|')}>`)
  process.exit(1)
}

const erroAmbiente = validarAmbienteMigracao({ comando, env: process.env })
if (erroAmbiente) {
  console.error(`[db] ${erroAmbiente}`)
  process.exit(1)
}

const urlPooled = process.env.DATABASE_URL?.trim()
const urlDireta = process.env.DATABASE_URL_DIRECT?.trim()

if (!urlPooled && !urlDireta) {
  console.error(
    '[db] DATABASE_URL (pooled) não definido. Configure .env.local ou as variáveis do ambiente.',
  )
  process.exit(1)
}

if (!process.env.PAYLOAD_SECRET?.trim()) {
  console.error(
    '[db] PAYLOAD_SECRET não definido. Configure .env.local ou as variáveis do ambiente.',
  )
  process.exit(1)
}

if (urlDireta) {
  // A CLI do Payload lê DATABASE_URL; para migrações usamos a conexão direta (sem pool).
  process.env.DATABASE_URL = urlDireta
} else {
  console.warn(
    '[db] DATABASE_URL_DIRECT ausente; usando DATABASE_URL. Prefira a conexão direta para migrações.',
  )
}

const binPayload = path.join(raiz, 'node_modules', 'payload', 'bin.js')

const resultado = spawnSync(process.execPath, [binPayload, comando, ...argumentosExtras], {
  cwd: raiz,
  env: process.env,
  stdio: 'inherit',
})

if (resultado.error) {
  console.error(`[db] Falha ao executar a CLI do Payload: ${resultado.error.message}`)
  process.exit(1)
}

process.exit(resultado.status ?? 1)
