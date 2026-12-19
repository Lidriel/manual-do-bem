import type { EventoRevalidacao } from './eventos'

export const TIMEOUT_REVALIDACAO_MS = 3000

export type VariaveisAmbiente = Record<string, string | undefined>

type OpcoesRevalidacao = {
  env?: VariaveisAmbiente
  fetchImpl?: typeof fetch
  timeoutMs?: number
}

export type ResultadoRevalidacao = {
  solicitada: boolean
  sucesso: boolean
  motivo?: 'sem-url' | 'sem-segredo' | 'erro-de-rede' | 'resposta-nao-ok'
}

/**
 * Descobre a URL base do próprio deployment para a chamada interna.
 * Produção usa SITE_URL; previews da Vercel usam VERCEL_URL (URL única do deployment).
 */
export function urlBaseParaRevalidacao(env: VariaveisAmbiente = process.env): string | null {
  const siteUrl = env.SITE_URL?.trim()
  if (siteUrl) return siteUrl.replace(/\/+$/, '')

  const vercelUrl = env.VERCEL_URL?.trim()
  if (vercelUrl) {
    const semProtocolo = vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')
    return `https://${semProtocolo}`
  }

  return null
}

/**
 * Avisa o próprio site para revalidar um evento. Nunca lança erro:
 * uma falha de revalidação é apenas logada e não desfaz o salvamento no CMS.
 */
export async function revalidarConteudo(
  evento: EventoRevalidacao,
  opcoes: OpcoesRevalidacao = {},
): Promise<ResultadoRevalidacao> {
  const env = opcoes.env ?? process.env
  const fetchImpl = opcoes.fetchImpl ?? fetch
  const timeoutMs = opcoes.timeoutMs ?? TIMEOUT_REVALIDACAO_MS

  const baseUrl = urlBaseParaRevalidacao(env)
  if (!baseUrl) {
    return { solicitada: false, sucesso: false, motivo: 'sem-url' }
  }

  const segredo = env.REVALIDATE_SECRET
  if (!segredo) {
    console.error(`[revalidacao] REVALIDATE_SECRET ausente ao revalidar "${evento}".`)
    return { solicitada: false, sucesso: false, motivo: 'sem-segredo' }
  }

  try {
    const resposta = await fetchImpl(`${baseUrl}/revalidar`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-revalidate-secret': segredo,
      },
      body: JSON.stringify({ evento }),
      cache: 'no-store',
      signal: AbortSignal.timeout(timeoutMs),
    })

    if (!resposta.ok) {
      console.error(
        `[revalidacao] /revalidar respondeu ${resposta.status} para o evento "${evento}".`,
      )
      return { solicitada: true, sucesso: false, motivo: 'resposta-nao-ok' }
    }

    return { solicitada: true, sucesso: true }
  } catch (erro) {
    const mensagem = erro instanceof Error ? erro.message : String(erro)
    console.error(`[revalidacao] Falha ao revalidar "${evento}": ${mensagem}`)
    return { solicitada: true, sucesso: false, motivo: 'erro-de-rede' }
  }
}
