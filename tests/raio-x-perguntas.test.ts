import { describe, expect, it } from 'vitest'

import type { CapituloResumo } from '@/lib/conteudo/tipos'
import { recomendar } from '@/lib/raio-x/motor'
import {
  PERGUNTAS,
  ETAPAS_RAIO_X,
  perguntasAtivas,
  perguntasDaEtapa,
  definirResposta,
  limparRespostasInativas,
} from '@/lib/raio-x/perguntas'
import {
  VALORES_HABITOS,
  VALORES_POR_CAMPO,
  condicoesDoPerfil,
  type Perfil,
} from '@/lib/raio-x/perfil'
import { TOPICOS } from '@/lib/raio-x/topicos'

const CATALOGO_COMPLETO: CapituloResumo[] = TOPICOS.map((topico, indice) => ({
  id: indice + 1,
  slug: `cap-${topico.slug}`,
  titulo: topico.nome,
  resumo: 'Demonstração',
  eixo: topico.eixo,
  topicos: [topico.slug],
  tempoLeituraMinutos: 3,
  revisadoEm: '2026-12-01',
}))

describe('perguntas do Raio-X', () => {
  it('cobre exatamente todos os campos do perfil, sem repetir ids', () => {
    const ids = PERGUNTAS.map((pergunta) => pergunta.id)
    expect(new Set(ids).size).toBe(ids.length)
    const campos = [...Object.keys(VALORES_POR_CAMPO), 'habitos'].sort()
    expect([...ids].sort()).toEqual(campos)
  })

  it('usa etapas existentes e opções válidas do perfil', () => {
    const etapas = ETAPAS_RAIO_X.map((etapa) => etapa.id)
    for (const pergunta of PERGUNTAS) {
      expect(etapas).toContain(pergunta.etapa)
      expect(['radio', 'checkbox']).toContain(pergunta.tipo)
      expect(pergunta.opcoes.length).toBeGreaterThanOrEqual(2)
      const valores = pergunta.opcoes.map((opcao) => opcao.valor)
      expect(new Set(valores).size).toBe(valores.length)
      const permitidos: readonly string[] =
        pergunta.id === 'habitos'
          ? VALORES_HABITOS
          : VALORES_POR_CAMPO[pergunta.id as keyof typeof VALORES_POR_CAMPO]
      expect([...valores].sort()).toEqual([...permitidos].sort())
    }
  })

  it('distribui as perguntas nas três etapas', () => {
    expect(perguntasDaEtapa('agora').length).toBeGreaterThan(0)
    expect(perguntasDaEtapa('situacao').length).toBeGreaterThan(0)
    expect(perguntasDaEtapa('rumo').length).toBeGreaterThan(0)
    expect(perguntasDaEtapa('agora').map((p) => p.id)).toEqual([
      'emergencia',
      'apertoFinanceiro',
      'rendaFaixa',
    ])
  })

  it('toda pergunta muda pelo menos uma condição ou recomendação', () => {
    const basePorPergunta: Partial<Record<string, Perfil>> = {
      filhoPequeno: { filhos: 'um' },
      redeApoio: { filhos: 'um' },
      escalaTrabalho: { situacaoTrabalho: 'formal' },
      deslocamento: { situacaoTrabalho: 'formal' },
    }

    for (const pergunta of PERGUNTAS) {
      const base = basePorPergunta[pergunta.id] ?? {}
      const respostas: (string | string[])[] =
        pergunta.tipo === 'checkbox'
          ? [...pergunta.opcoes.map((opcao) => [opcao.valor]), []]
          : pergunta.opcoes.map((opcao) => opcao.valor)

      const saidas = new Set(
        respostas.map((valor) => {
          const perfil: Perfil =
            pergunta.tipo === 'checkbox'
              ? { ...base, habitos: valor as Perfil['habitos'] }
              : ({ ...base, [pergunta.id]: valor } as Perfil)
          const recomendacao = recomendar(perfil, CATALOGO_COMPLETO)
          return JSON.stringify({
            condicoes: condicoesDoPerfil(perfil),
            topicos: recomendacao.prioridades.map((item) => item.topico),
          })
        }),
      )

      expect(saidas.size, `pergunta ${pergunta.id} não altera nada`).toBeGreaterThan(1)
    }
  })

  it('mostra perguntas condicionais só quando o perfil pede', () => {
    const ids = (perfil: Perfil) => perguntasAtivas(perfil).map((pergunta) => pergunta.id)
    expect(ids({})).not.toContain('filhoPequeno')
    expect(ids({ filhos: 'um' })).toEqual(expect.arrayContaining(['filhoPequeno', 'redeApoio']))
    expect(ids({})).not.toContain('escalaTrabalho')
    expect(ids({ situacaoTrabalho: 'formal' })).toEqual(
      expect.arrayContaining(['escalaTrabalho', 'deslocamento']),
    )
    expect(ids({ situacaoTrabalho: 'desempregado' })).not.toContain('escalaTrabalho')
  })

  it('aplica e remove respostas validadas', () => {
    let perfil: Perfil = {}
    perfil = definirResposta(perfil, 'filhos', 'um')
    perfil = definirResposta(perfil, 'filhoPequeno', 'sim')
    expect(perfil).toEqual({ filhos: 'um', filhoPequeno: 'sim' })

    perfil = definirResposta(perfil, 'habitos', ['bets', 'alcool'])
    expect(perfil.habitos).toEqual(['bets', 'alcool'])

    perfil = definirResposta(perfil, 'filhos', 'invalido')
    expect(perfil.filhos).toBeUndefined()

    perfil = definirResposta(perfil, 'filhoPequeno', undefined)
    expect(perfil.filhoPequeno).toBeUndefined()
  })

  it('limpa respostas de perguntas que ficaram inativas', () => {
    const perfil: Perfil = {
      filhos: 'um',
      filhoPequeno: 'sim',
      redeApoio: 'nao',
      situacaoTrabalho: 'formal',
      escalaTrabalho: '6x1',
      regiao: 'interior',
    }

    const semFilhos = limparRespostasInativas({ ...perfil, filhos: 'nenhum' })
    expect(semFilhos).toEqual({
      filhos: 'nenhum',
      situacaoTrabalho: 'formal',
      escalaTrabalho: '6x1',
      regiao: 'interior',
    })

    const desempregado = limparRespostasInativas({ ...perfil, situacaoTrabalho: 'desempregado' })
    expect(desempregado.escalaTrabalho).toBeUndefined()
    expect(desempregado.regiao).toBe('interior')
  })
})
