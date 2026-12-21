import { describe, expect, it } from 'vitest'

import { CAPITULOS_DEMO, RESUMOS_CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'
import { CANAIS_EMERGENCIA_DEMO, CONTEUDO_EMERGENCIA_DEMO } from '@/conteudo-demo/emergencia'
import { MAPA_TELAS_DEMO, NAVEGACAO_JORNADA_DEMO, RODAPE_JORNADA_DEMO } from '@/conteudo-demo/mapa'
import { CONDICOES, filtrarBlocosPorPerfil } from '@/lib/raio-x/perfil'
import { recomendar } from '@/lib/raio-x/motor'
import { TOPICOS, ehTopicoSlug } from '@/lib/raio-x/topicos'

const idsCondicoes = new Set(CONDICOES.map((condicao) => condicao.id))

describe('catálogo fictício da jornada', () => {
  it('tem slugs únicos e cobre todos os tópicos canônicos', () => {
    const slugs = CAPITULOS_DEMO.map((capitulo) => capitulo.slug)
    expect(new Set(slugs).size).toBe(slugs.length)

    const cobertos = new Set(CAPITULOS_DEMO.flatMap((capitulo) => capitulo.topicos))
    for (const topico of TOPICOS) {
      expect(cobertos.has(topico.slug), `tópico sem capítulo: ${topico.slug}`).toBe(true)
    }
    for (const topico of cobertos) {
      expect(ehTopicoSlug(topico), `tópico desconhecido: ${topico}`).toBe(true)
    }
  })

  it('usa somente condições conhecidas nos blocos condicionais', () => {
    for (const capitulo of CAPITULOS_DEMO) {
      for (const bloco of capitulo.blocos) {
        for (const condicao of bloco.para ?? []) {
          expect(idsCondicoes.has(condicao), `${capitulo.slug} usa ${condicao}`).toBe(true)
        }
      }
    }
  })

  it('marca fontes e datas como demonstração', () => {
    for (const capitulo of CAPITULOS_DEMO) {
      expect(capitulo.revisadoEm).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(capitulo.fontes.length).toBeGreaterThan(0)
      for (const fonte of capitulo.fontes) {
        expect(fonte.orgao).toBe('Fonte de demonstração')
        expect(fonte.url.startsWith('https://example.org/')).toBe(true)
      }
    }
  })

  it('resumos derivam do catálogo completo sem blocos', () => {
    expect(RESUMOS_CAPITULOS_DEMO.length).toBe(CAPITULOS_DEMO.length)
    for (const resumo of RESUMOS_CAPITULOS_DEMO) {
      expect(resumo).not.toHaveProperty('blocos')
      expect(resumo).not.toHaveProperty('fontes')
    }
  })

  it('filtra blocos condicionais de acordo com o perfil', () => {
    const capitulo = CAPITULOS_DEMO.find((item) => item.slug === 'quando-o-mes-nao-fecha')
    expect(capitulo).toBeDefined()
    if (!capitulo) return

    const geral = filtrarBlocosPorPerfil(capitulo.blocos, [])
    const comPerfil = filtrarBlocosPorPerfil(capitulo.blocos, ['rendaApertada', 'moraSozinho'])
    expect(geral.every((item) => item.paraVoce === false)).toBe(true)
    expect(comPerfil.length).toBeGreaterThan(geral.length)
    expect(comPerfil.some((item) => item.paraVoce)).toBe(true)
    expect(comPerfil.filter((item) => !item.paraVoce).length).toBe(geral.length)
  })

  it('motor recomenda trilha geral e emergência com o catálogo fictício', () => {
    const vazio = recomendar({}, RESUMOS_CAPITULOS_DEMO)
    expect(vazio.alertas).toEqual([])
    expect(vazio.trilha.length).toBeGreaterThan(0)
    expect(vazio.trilha.every((item) => item.capitulo.slug.length > 0)).toBe(true)

    const emergencia = recomendar(
      { emergencia: 'risco-alimentar', rendaFaixa: 'ate-um-minimo' },
      RESUMOS_CAPITULOS_DEMO,
    )
    expect(emergencia.alertas[0]?.topico).toBe('socorro')
    expect(emergencia.prioridades[0]?.topico).toBe('socorro')
    expect(emergencia.motivos.socorro).toBeTruthy()
  })
})

describe('navegação e emergência de demonstração', () => {
  it('todas as telas do mapa apontam para o laboratório', () => {
    expect(MAPA_TELAS_DEMO.length).toBe(8)
    for (const tela of MAPA_TELAS_DEMO) {
      expect(tela.href.startsWith('/laboratorio/jornada')).toBe(true)
    }
    for (const item of [...NAVEGACAO_JORNADA_DEMO, ...RODAPE_JORNADA_DEMO]) {
      expect(
        item.href === '/laboratorio' || item.href.startsWith('/laboratorio/jornada'),
        `link fora do laboratório: ${item.href}`,
      ).toBe(true)
    }
  })

  it('conteúdo de emergência está identificado como fictício', () => {
    expect(CONTEUDO_EMERGENCIA_DEMO.nota).toMatch(/fictíc/)
    expect(CONTEUDO_EMERGENCIA_DEMO.primeirosPassos.length).toBeGreaterThan(0)
    expect(CONTEUDO_EMERGENCIA_DEMO.lembretes.length).toBeGreaterThan(0)
    expect(CANAIS_EMERGENCIA_DEMO.length).toBeGreaterThan(0)
  })
})
