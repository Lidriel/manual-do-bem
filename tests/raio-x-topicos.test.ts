import { describe, expect, it } from 'vitest'

import {
  EIXOS,
  HORIZONTES,
  TOPICOS,
  ehTopicoPosMvp,
  ehTopicoSlug,
  nomeDoTopico,
  topicoPorSlug,
} from '@/lib/raio-x/topicos'

describe('catálogo canônico de tópicos', () => {
  it('tem slugs únicos, em kebab-case', () => {
    const slugs = TOPICOS.map((topico) => topico.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    }
  })

  it('usa apenas eixos e horizontes canônicos', () => {
    for (const topico of TOPICOS) {
      expect(EIXOS).toContain(topico.eixo)
      expect(topico.horizonte in HORIZONTES).toBe(true)
      expect(topico.nome.trim().length).toBeGreaterThan(0)
    }
  })

  it('inclui socorro no horizonte 1 e os três tópicos de crescimento pós-MVP', () => {
    expect(topicoPorSlug('socorro')?.horizonte).toBe(1)
    const posMvp = TOPICOS.filter((topico) => ehTopicoposMvp(topico)).map((t) => t.slug)
    expect(posMvp).toEqual(['reserva-maior', 'carreira-e-negocio', 'realizar-sonho'])
  })

  it('reconhece slugs válidos e ignora desconhecidos', () => {
    expect(ehTopicoSlug('orcamento')).toBe(true)
    expect(ehTopicoSlug('nao-existe')).toBe(false)
    expect(ehTopicoSlug(null)).toBe(false)
    expect(nomeDoTopico('nome-sujo')).toBe('Limpar o nome sujo')
    expect(nomeDoTopico('desconhecido')).toBe('desconhecido')
  })
})

function ehTopicoposMvp(topico: (typeof TOPICOS)[number]) {
  return ehTopicoPosMvp(topico)
}
