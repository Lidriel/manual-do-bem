import { z } from 'zod'

/**
 * Eventos que podem disparar revalidação sob demanda.
 * Novos eventos (capitulo, topico, emergencia) entram nas fases seguintes.
 */
export const EVENTOS_REVALIDACAO = ['site', 'midia'] as const

export type EventoRevalidacao = (typeof EVENTOS_REVALIDACAO)[number]

export const esquemaEventoRevalidacao = z
  .object({
    evento: z.enum(EVENTOS_REVALIDACAO),
  })
  .strict()

export type CaminhoRevalidacao = {
  path: string
  type?: 'layout' | 'page'
}

export type PlanoRevalidacao = {
  tags: readonly string[]
  paths: readonly CaminhoRevalidacao[]
}

/**
 * Mapa fixo evento -> tags/paths. O endpoint nunca aceita tags ou paths
 * vindos do corpo da requisição; só o nome do evento.
 */
const PLANOS: Record<EventoRevalidacao, PlanoRevalidacao> = {
  site: {
    tags: ['site'],
    paths: [{ path: '/', type: 'layout' }],
  },
  midia: {
    tags: ['midia'],
    paths: [{ path: '/' }],
  },
}

export function planejarRevalidacao(evento: EventoRevalidacao): PlanoRevalidacao {
  return PLANOS[evento]
}
