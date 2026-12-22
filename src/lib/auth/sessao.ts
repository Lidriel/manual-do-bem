import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

/**
 * Lê a sessão do painel Payload a partir dos headers da requisição.
 * Nunca lança: falha de banco/config vira sessão nula (visitante).
 */
export async function obterUsuarioAtual() {
  try {
    const payload = await getPayload({ config })
    const cabecalhos = await headers()
    const { user } = await payload.auth({ headers: cabecalhos })
    return user ?? null
  } catch {
    return null
  }
}
