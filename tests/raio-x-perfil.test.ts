import { describe, expect, it } from 'vitest'

import {
  CONDICOES,
  condicoesDoPerfil,
  filtrarBlocosPorPerfil,
  normalizarPerfil,
  perfilTemRespostas,
  rotuloDaCondicao,
} from '@/lib/raio-x/perfil'
import type { BlocoConteudo } from '@/lib/conteudo/tipos'

describe('perfil do Raio-X', () => {
  it('normaliza descartando campos e valores desconhecidos', () => {
    const perfil = normalizarPerfil({
      filhos: 'um',
      moradia: 'castelo',
      regiao: 'interior',
      extra: 'ignorado',
      habitos: ['bets', 'bets', 'invalido'],
    })

    expect(perfil).toEqual({ filhos: 'um', regiao: 'interior', habitos: ['bets'] })
    expect(normalizarPerfil(null)).toEqual({})
    expect(normalizarPerfil('texto')).toEqual({})
    expect(normalizarPerfil({ habitos: ['invalido'] })).toEqual({})
  })

  it('detecta perfil vazio', () => {
    expect(perfilTemRespostas({})).toBe(false)
    expect(perfilTemRespostas({ filhos: 'um' })).toBe(true)
  })

  it('deriva condições na ordem do catálogo', () => {
    const condicoes = condicoesDoPerfil({
      emergencia: 'risco-alimentar',
      apertoFinanceiro: 'falta-muito',
      rendaFaixa: 'ate-um-minimo',
      moradia: 'aluguel',
      filhos: 'um',
      filhoPequeno: 'sim',
      redeApoio: 'nao',
      situacaoTrabalho: 'bicos',
      habitos: ['bets', 'cigarro'],
      dividas: 'atrasadas',
      nomeSujo: 'sim',
      dividaAgiota: 'sim',
      jaCaiuEmGolpe: 'nao-sei',
      problemaSaude: 'afastado',
      sonho: 'casa-propria',
    })

    expect(condicoes).toEqual(
      expect.arrayContaining([
        'emergencia',
        'rendaApertada',
        'baixaRenda',
        'moraDeAluguel',
        'temFilhos',
        'filhoPequeno',
        'semRedeApoio',
        'fazBicos',
        'usaBets',
        'fuma',
        'temHabitoQueSuga',
        'temDividas',
        'dividasAtrasadas',
        'negativado',
        'dividaAgiota',
        'sofreuGolpe',
        'saudeAfastaTrabalho',
        'sonhoCasa',
      ]),
    )
    // Ordem estável: segue CONDICOES.
    const ids = CONDICOES.map((condicao) => condicao.id as string)
    const indices = condicoes.map((condicao) => ids.indexOf(condicao))
    expect(indices).toEqual([...indices].sort((a, b) => a - b))
  })

  it('não deriva condições de filhos quando não há filhos', () => {
    const condicoes = condicoesDoPerfil({
      filhos: 'nenhum',
      filhoPequeno: 'sim',
      redeApoio: 'nao',
    })
    expect(condicoes).not.toContain('temFilhos')
    expect(condicoes).not.toContain('filhoPequeno')
    expect(condicoes).not.toContain('semRedeApoio')
  })

  it('tem rótulo em linguagem simples para cada condição', () => {
    for (const condicao of CONDICOES) {
      expect(rotuloDaCondicao(condicao.id).length).toBeGreaterThan(0)
    }
  })
})

describe('filtrarBlocosPorPerfil', () => {
  const blocos: BlocoConteudo[] = [
    { tipo: 'paragrafo', texto: 'Geral' },
    { tipo: 'paragrafo', texto: 'Para quem tem filhos', para: ['temFilhos'] },
    { tipo: 'atencao', texto: 'Aluguel ou interior', para: ['moraDeAluguel', 'interior'] },
  ]

  it('sem perfil mostra só blocos gerais', () => {
    const resultado = filtrarBlocosPorPerfil(blocos, [])
    expect(resultado).toHaveLength(1)
    expect(resultado[0].paraVoce).toBe(false)
  })

  it('mostra bloco condicional quando qualquer condição bate', () => {
    const resultado = filtrarBlocosPorPerfil(blocos, ['interior'])
    expect(resultado.map((item) => item.bloco.tipo)).toEqual(['paragrafo', 'atencao'])
    expect(resultado.map((item) => item.paraVoce)).toEqual([false, true])
  })

  it('mantém blocos gerais e marca condicionais ativos', () => {
    const resultado = filtrarBlocosPorPerfil(blocos, ['temFilhos', 'moraDeAluguel'])
    expect(resultado).toHaveLength(3)
    expect(resultado.every((item, indice) => item.paraVoce === indice > 0)).toBe(true)
  })

  it('trata lista vazia em `para` como bloco geral', () => {
    const resultado = filtrarBlocosPorPerfil([{ tipo: 'paragrafo', texto: 'Sempre', para: [] }], [])
    expect(resultado).toHaveLength(1)
    expect(resultado[0].paraVoce).toBe(false)
  })
})
