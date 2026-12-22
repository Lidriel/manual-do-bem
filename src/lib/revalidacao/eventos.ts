import { z } from 'zod'

/**
 * Eventos que podem disparar revalidação sob demanda.
 * O mapa é fixo no servidor: o endpoint aceita apenas o nome do evento.
 */
export const EVENTOS_REVALIDACAO = [
  'site',
  'midia',
  'artigos',
  'ajuda',
  'sobre',
  'duvidas',
] as const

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
  artigos: {
    tags: ['artigos'],
    paths: [{ path: '/', type: 'layout' }],
  },
  ajuda: {
    tags: ['ajuda'],
    paths: [{ path: '/', type: 'layout' }],
  },
  sobre: {
    tags: ['sobre'],
    paths: [{ path: '/', type: 'layout' }],
  },
  duvidas: {
    tags: ['duvidas'],
    paths: [{ path: '/', type: 'layout' }],
  },
}

export function planejarRevalidacao(evento: EventoRevalidacao): PlanoRevalidacao {
  return PLANOS[evento]
}
