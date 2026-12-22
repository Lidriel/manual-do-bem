import { describe, expect, it } from 'vitest'

import type { CapituloResumo } from '@/lib/conteudo/tipos'
import { TRILHA_GERAL, recomendar } from '@/lib/raio-x/motor'
import type { Perfil } from '@/lib/raio-x/perfil'
import { TOPICOS } from '@/lib/raio-x/topicos'

function catalogoCompleto(): CapituloResumo[] {
  return TOPICOS.map((topico, indice) => ({
    id: indice + 1,
    slug: `cap-${topico.slug}`,
    titulo: topico.nome,
    resumo: 'Demonstração',
    eixo: topico.eixo,
    topicos: [topico.slug],
    tempoLeituraMinutos: 3,
    revisadoEm: '2026-12-01',
  }))
}

const topicosDe = (perfil: Perfil, catalogo = catalogoCompleto()) =>
  recomendar(perfil, catalogo).prioridades.map((item) => item.topico)

describe('motor de recomendação', () => {
  it('perfil vazio devolve a trilha geral, sem prioridades nem alertas', () => {
    const resultado = recomendar({}, catalogoCompleto())
    expect(resultado.prioridades).toEqual([])
    expect(resultado.alertas).toEqual([])
    expect(resultado.trilha.map((item) => item.topico)).toEqual([...TRILHA_GERAL])
    for (const item of resultado.trilha) {
      expect(item.motivo.length).toBeGreaterThan(0)
      expect(item.capitulo.slug).toBe(`cap-${item.topico}`)
    }
  })

  it('emergência coloca o alerta e o capítulo de socorro no topo', () => {
    const resultado = recomendar(
      { emergencia: 'risco-alimentar', dividas: 'atrasadas', filhos: 'um', redeApoio: 'nao' },
      catalogoCompleto(),
    )

    expect(resultado.alertas).toHaveLength(1)
    expect(resultado.alertas[0]).toMatchObject({ tipo: 'emergencia', topico: 'socorro' })
    expect(resultado.prioridades[0].topico).toBe('socorro')
    expect(resultado.prioridades[0].regraId).toBe('R0-emergencia')
    expect(resultado.motivos.socorro).toBe(resultado.prioridades[0].motivo)
    // As demais prioridades continuam aparecendo depois do socorro.
    expect(resultado.prioridades.map((item) => item.topico)).toEqual(
      expect.arrayContaining(['renegociar-dividas', 'creche-e-rede-de-apoio']),
    )
  })

  it('emergência não depende de haver capítulo de socorro no catálogo', () => {
    const catalogo = catalogoCompleto().filter((capitulo) => capitulo.slug !== 'cap-socorro')
    const resultado = recomendar({ emergencia: 'risco-moradia' }, catalogo)
    expect(resultado.alertas).toHaveLength(1)
    expect(resultado.prioridades.some((item) => item.topico === 'socorro')).toBe(false)
  })

  it('monta prioridades de sobrevivência, vícios, dívidas e nome sujo com motivos', () => {
    const resultado = recomendar(
      {
        apertoFinanceiro: 'falta-muito',
        rendaFaixa: 'ate-um-minimo',
        habitos: ['bets'],
        dividas: 'atrasadas',
        nomeSujo: 'sim',
      },
      catalogoCompleto(),
    )

    expect(resultado.prioridades.map((item) => item.topico)).toEqual([
      'beneficios-e-tarifas',
      'orcamento',
      'cortar-assinaturas',
      'renda-extra',
      'vicios-e-bets',
      'renegociar-dividas',
      'nome-sujo',
    ])
    expect(resultado.alertas).toEqual([])
    // Ordem de prioridade: sobrevivência antes de dívidas.
    for (const item of resultado.prioridades) {
      expect(resultado.motivos[item.topico]).toBe(item.motivo)
      expect(item.capitulo.slug).toBe(`cap-${item.topico}`)
    }
    expect(resultado.motivos['vicios-e-bets']).toMatch(/bets/i)
    expect(resultado.motivos['renegociar-dividas']).toMatch(/atrasadas/i)
  })

  it('coloca proteção contra agiota e golpes logo depois da sobrevivência', () => {
    const topicos = topicosDe({ dividaAgiota: 'sim', jaCaiuEmGolpe: 'sim' })
    expect(topicos).toEqual(['dividas-com-agiota', 'golpes-financeiros'])
  })

  it('desempregado recebe currículo, emprego básico e cursos rápidos', () => {
    const topicos = topicosDe({ situacaoTrabalho: 'desempregado' })
    expect(topicos).toEqual(
      expect.arrayContaining([
        'orcamento',
        'renda-extra',
        'curriculo',
        'emprego-basico',
        'cursos-rapidos',
      ]),
    )
    expect(topicos.indexOf('curriculo')).toBeLessThan(topicos.indexOf('emprego-basico'))
    expect(topicos.indexOf('emprego-basico')).toBeLessThan(topicos.indexOf('cursos-rapidos'))
  })

  it('quem vive de bicos recebe MEI, precificação e ferramentas sem duplicar tópicos', () => {
    const topicos = topicosDe({ situacaoTrabalho: 'bicos', apertoFinanceiro: 'falta-muito' })
    expect(topicos).toEqual(
      expect.arrayContaining(['mei', 'precificacao', 'ferramentas-de-trabalho']),
    )
    expect(new Set(topicos).size).toBe(topicos.length)
  })

  it('família e rede de apoio geram creche e imposto familiar', () => {
    const topicos = topicosDe({
      filhos: 'dois-ou-mais',
      filhoPequeno: 'sim',
      redeApoio: 'nao',
      sustentaOutros: 'sim',
    })
    expect(topicos).toEqual(['creche-e-rede-de-apoio', 'imposto-familiar'])
    expect(topicosDe({ filhos: 'um', redeApoio: 'sim' })).toEqual([])
  })

  it('fundo de emergência só aparece com mês equilibrado e sem dívida atrasada', () => {
    expect(topicosDe({ apertoFinanceiro: 'empata' })).toContain('fundo-de-emergencia')
    expect(topicosDe({ apertoFinanceiro: 'sobra-pouco' })).toContain('fundo-de-emergencia')
    expect(topicosDe({ apertoFinanceiro: 'empata', dividas: 'atrasadas' })).not.toContain(
      'fundo-de-emergencia',
    )
    expect(topicosDe({ apertoFinanceiro: 'falta-muito' })).not.toContain('fundo-de-emergencia')
  })

  it('questões estruturais e sonhos têm prioridades próprias', () => {
    expect(
      topicosDe({
        escalaTrabalho: '6x1',
        deslocamento: 'longo',
        problemaSaude: 'afastado',
        moradia: 'aluguel',
      }),
    ).toEqual(['escala-6x1', 'transporte', 'saude-e-trabalho', 'moradia'])

    expect(topicosDe({ sonho: 'casa-propria' })).toEqual(['realizar-sonho'])
    expect(topicosDe({ sonho: 'negocio-proprio' })).toEqual(['carreira-e-negocio'])
    expect(topicosDe({ sonho: 'estudar' })).toEqual(['carreira-e-negocio'])
    expect(topicosDe({ sonho: 'estabilidade' })).toEqual(['reserva-maior'])
    expect(topicosDe({ sonho: 'outro' })).toEqual(['reserva-maior'])
  })

  it('ignora tópicos sem capítulo publicado e slugs desconhecidos no catálogo', () => {
    const catalogo: CapituloResumo[] = [
      {
        id: 1,
        slug: 'so-um',
        titulo: 'Só um',
        resumo: 'Demo',
        eixo: 'Sobrevivência',
        topicos: ['topico-que-nao-existe', 'beneficios-e-tarifas', 'orcamento'],
        tempoLeituraMinutos: 2,
        revisadoEm: '2026-12-01',
      },
    ]
    const resultado = recomendar(
      { apertoFinanceiro: 'falta-muito', dividas: 'sem-controle', emergencia: 'risco-saude' },
      catalogo,
    )

    // Dois tópicos apontam para o mesmo capítulo: aparece uma vez, com os motivos juntos.
    expect(resultado.prioridades.map((item) => item.topico)).toEqual(['beneficios-e-tarifas'])
    expect(resultado.prioridades.every((item) => item.capitulo.slug === 'so-um')).toBe(true)
    expect(resultado.prioridades[0]?.motivo).toContain('Benefícios')
    expect(resultado.motivos.orcamento).toBeTruthy()
    expect(resultado.trilha.map((item) => item.topico)).toEqual(['orcamento'])
    expect(resultado.alertas).toHaveLength(1)
  })

  it('não repete capítulos nas prioridades quando o catálogo agrupa vários tópicos', () => {
    const resultado = recomendar(
      { apertoFinanceiro: 'falta-muito', rendaFaixa: 'ate-um-minimo', dividas: 'atrasadas' },
      [
        {
          id: 1,
          slug: 'cap-unico',
          titulo: 'Capítulo único',
          resumo: 'Demo',
          eixo: 'Sobrevivência',
          topicos: ['beneficios-e-tarifas', 'orcamento', 'cortar-assinaturas'],
          tempoLeituraMinutos: 4,
          revisadoEm: '2026-12-01',
        },
      ],
    )
    expect(resultado.prioridades).toHaveLength(1)
    expect(resultado.prioridades[0]?.capitulo.slug).toBe('cap-unico')
    expect(resultado.prioridades[0]?.motivo.split('. ').length).toBeGreaterThan(1)
  })

  it('é determinística e não muta o perfil nem o catálogo', () => {
    const perfil: Perfil = {
      apertoFinanceiro: 'falta-muito',
      habitos: ['cigarro'],
      dividas: 'gerenciaveis',
    }
    const catalogo = catalogoCompleto()
    const perfilAntes = JSON.stringify(perfil)
    const catalogoAntes = JSON.stringify(catalogo)

    const primeira = recomendar(perfil, catalogo)
    const segunda = recomendar(perfil, catalogo)

    expect(primeira).toEqual(segunda)
    expect(JSON.stringify(perfil)).toBe(perfilAntes)
    expect(JSON.stringify(catalogo)).toBe(catalogoAntes)
  })

  it('catálogo vazio devolve recomendação vazia sem quebrar', () => {
    const resultado = recomendar({ emergencia: 'risco-pessoal', dividas: 'atrasadas' }, [])
    expect(resultado.alertas).toHaveLength(1)
    expect(resultado.prioridades).toEqual([])
    expect(resultado.trilha).toEqual([])
  })
})
