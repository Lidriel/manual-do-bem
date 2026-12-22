import { describe, expect, it } from 'vitest'

import {
  EVENTOS_REVALIDACAO,
  esquemaEventoRevalidacao,
  planejarRevalidacao,
} from '@/lib/revalidacao/eventos'

describe('eventos de revalidação', () => {
  it('aceita apenas eventos conhecidos', () => {
    expect(EVENTOS_REVALIDACAO).toEqual(['site', 'midia', 'artigos', 'ajuda', 'sobre', 'duvidas'])
    for (const evento of EVENTOS_REVALIDACAO) {
      expect(esquemaEventoRevalidacao.safeParse({ evento }).success).toBe(true)
    }
    expect(esquemaEventoRevalidacao.safeParse({ evento: 'capitulo' }).success).toBe(false)
    expect(esquemaEventoRevalidacao.safeParse({}).success).toBe(false)
    expect(esquemaEventoRevalidacao.safeParse(null).success).toBe(false)
  })

  it('rejeita campos extras: o corpo só pode trazer o evento', () => {
    expect(esquemaEventoRevalidacao.safeParse({ evento: 'site', paths: ['/admin'] }).success).toBe(
      false,
    )
    expect(esquemaEventoRevalidacao.safeParse({ evento: 'site', tags: ['*'] }).success).toBe(false)
  })

  it('deriva tags e paths do mapa fixo do servidor', () => {
    expect(planejarRevalidacao('site')).toEqual({
      tags: ['site'],
      paths: [{ path: '/', type: 'layout' }],
    })
    expect(planejarRevalidacao('midia')).toEqual({
      tags: ['midia'],
      paths: [{ path: '/' }],
    })
    for (const evento of ['artigos', 'ajuda', 'sobre', 'duvidas'] as const) {
      expect(planejarRevalidacao(evento)).toEqual({
        tags: [evento],
        paths: [{ path: '/', type: 'layout' }],
      })
    }
  })
})
