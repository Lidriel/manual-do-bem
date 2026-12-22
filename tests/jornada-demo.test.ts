import { describe, expect, it } from 'vitest'

import { CAPITULOS_DEMO, RESUMOS_CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'
import { CANAIS_EMERGENCIA_DEMO, CONTEUDO_EMERGENCIA_DEMO } from '@/conteudo-demo/emergencia'
import { MAPA_TELAS_APOIO_DEMO, MAPA_TELAS_DEMO } from '@/conteudo-demo/mapa'
import { RODAPE_JORNADA, SECOES_NAVEGACAO_JORNADA } from '@/lib/jornada/navegacao'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'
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
  it('todas as telas do mapa apontam para as rotas públicas na raiz', () => {
    expect(MAPA_TELAS_DEMO.length).toBe(8)
    expect(MAPA_TELAS_DEMO.map((tela) => tela.href)).toEqual([
      '/bem-vindo',
      '/manual',
      '/artigos',
      '/artigos/1',
      '/raio-x',
      '/progresso',
      '/ajuda',
      '/privacidade',
    ])
    expect(MAPA_TELAS_APOIO_DEMO.length).toBe(3)
    expect(MAPA_TELAS_APOIO_DEMO.map((tela) => tela.href)).toEqual([
      '/sobre',
      '/duvidas',
      '/configuracoes',
    ])

    const itensBarra = SECOES_NAVEGACAO_JORNADA.flatMap((secao) => secao.itens)
    for (const item of [...itensBarra, ...RODAPE_JORNADA]) {
      expect(
        item.href.startsWith('/laboratorio') === false,
        `link ainda aponta para o laboratório: ${item.href}`,
      ).toBe(true)
      expect(item.href.startsWith('/'), `link inválido: ${item.href}`).toBe(true)
    }
  })

  it('barra lateral segue exatamente os grupos e a ordem aprovados', () => {
    const grupos = SECOES_NAVEGACAO_JORNADA.map((secao) => secao.itens.map((item) => item.rotulo))
    expect(grupos).toEqual([
      ['BEM-VINDO', 'RAIO-X financeiro'],
      ['seu MANUAL', 'todos os ARTIGOS', 'canais de AJUDA'],
      ['SOBRE o projeto', 'DÚVIDAS frequentes'],
      ['CONFIGURAÇÕES'],
    ])

    const itens = SECOES_NAVEGACAO_JORNADA.flatMap((secao) => secao.itens)
    expect(itens.map((item) => item.href)).toEqual([
      ROTAS_JORNADA.bemVindo,
      ROTAS_JORNADA.raiox,
      ROTAS_JORNADA.manual,
      ROTAS_JORNADA.artigos,
      ROTAS_JORNADA.ajuda,
      ROTAS_JORNADA.sobre,
      ROTAS_JORNADA.duvidas,
      ROTAS_JORNADA.configuracoes,
    ])
  })

  it('rotas públicas usam a parte em maiúscula do rótulo', () => {
    expect(ROTAS_JORNADA.inicio).toBe('/')
    expect(ROTAS_JORNADA.bemVindo).toBe('/bem-vindo')
    expect(ROTAS_JORNADA.raiox).toBe('/raio-x')
    expect(ROTAS_JORNADA.manual).toBe('/manual')
    expect(ROTAS_JORNADA.artigos).toBe('/artigos')
    expect(ROTAS_JORNADA.ajuda).toBe('/ajuda')
    expect(ROTAS_JORNADA.sobre).toBe('/sobre')
    expect(ROTAS_JORNADA.duvidas).toBe('/duvidas')
    expect(ROTAS_JORNADA.configuracoes).toBe('/configuracoes')
    expect(ROTAS_JORNADA.artigo(1)).toBe('/artigos/1')
  })

  it('raiz redireciona para o manual com perfil e para bem-vindo sem perfil', async () => {
    const { rotaInicial } = await import('@/lib/jornada/rotas')
    expect(rotaInicial(true)).toBe('/manual')
    expect(rotaInicial(false)).toBe('/bem-vindo')
  })

  it('conteúdo de emergência está identificado como fictício', () => {
    expect(CONTEUDO_EMERGENCIA_DEMO.nota).toMatch(/fictíc/)
    expect(CONTEUDO_EMERGENCIA_DEMO.primeirosPassos.length).toBeGreaterThan(0)
    expect(CONTEUDO_EMERGENCIA_DEMO.lembretes.length).toBeGreaterThan(0)
    expect(CANAIS_EMERGENCIA_DEMO.length).toBeGreaterThan(0)
  })
})
