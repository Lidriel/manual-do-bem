import { describe, expect, it } from 'vitest'

import {
  normalizarAjuda,
  normalizarArtigoPublico,
  normalizarBloco,
  normalizarDuvidas,
  normalizarResumoArtigo,
  normalizarResumosDeArtigos,
  normalizarSobre,
} from '@/lib/conteudo/artigos'

const artigoValido = {
  id: 7,
  titulo: 'Quando o mês não fecha',
  slug: 'quando-o-mes-nao-fecha',
  publicado: true,
  autor: 'Lidriel',
  resumo: 'Um resumo curto.',
  eixo: 'Sobrevivência',
  topicos: ['orcamento', 'topico-desconhecido'],
  tempoLeituraMinutos: 5,
  revisadoEm: '2026-12-01',
  fontes: [{ orgao: 'Órgão', titulo: 'Documento', url: 'https://example.org/fonte' }],
  blocos: [
    {
      blockType: 'paragrafo',
      texto: 'Parágrafo geral.',
    },
    {
      blockType: 'paragrafo',
      texto: 'Parágrafo condicional.',
      para: ['rendaApertada', 'condicao-que-nao-existe'],
    },
    {
      blockType: 'facaAgora',
      titulo: 'Faça agora',
      itens: [{ texto: 'Primeiro passo' }],
      para: ['moraSozinho'],
    },
    {
      blockType: 'atencao',
      texto: 'Atenção!',
    },
    {
      blockType: 'saibaMais',
      texto: 'Saiba mais.',
      link: { rotulo: 'Fonte', url: 'https://example.org/mais' },
    },
  ],
}

describe('normalização de conteúdo do CMS', () => {
  it('mapeia artigo publicado preservando ID numérico e autoria', () => {
    const artigo = normalizarArtigoPublico(artigoValido)
    expect(artigo).not.toBeNull()
    expect(artigo?.id).toBe(7)
    expect(artigo?.slug).toBe('quando-o-mes-nao-fecha')
    expect(artigo?.autor).toBe('Lidriel')
    expect(artigo?.topicos).toEqual(['orcamento'])
    expect(artigo?.fontes).toHaveLength(1)
    expect(artigo?.blocos).toHaveLength(5)
    expect(artigo?.blocos[1]).toEqual({
      tipo: 'paragrafo',
      texto: 'Parágrafo condicional.',
      para: ['rendaApertada'],
    })
    expect(artigo?.blocos[2]).toEqual({
      tipo: 'facaAgora',
      titulo: 'Faça agora',
      itens: ['Primeiro passo'],
      para: ['moraSozinho'],
    })
    expect(artigo?.blocos[4]).toEqual({
      tipo: 'saibaMais',
      texto: 'Saiba mais.',
      link: { rotulo: 'Fonte', url: 'https://example.org/mais' },
    })
  })

  it('ignora artigos não publicados e documentos inválidos', () => {
    expect(normalizarArtigoPublico({ ...artigoValido, publicado: false })).toBeNull()
    expect(normalizarResumoArtigo({ ...artigoValido, id: 'abc' })).toBeNull()
    expect(normalizarResumoArtigo({ ...artigoValido, tempoLeituraMinutos: 0 })).toBeNull()
    expect(normalizarResumoArtigo({ ...artigoValido, titulo: '  ' })).toBeNull()
    expect(normalizarArtigoPublico(null)).toBeNull()
  })

  it('lista somente resumos válidos de artigos publicados, sem blocos', () => {
    const resumos = normalizarResumosDeArtigos([
      artigoValido,
      { ...artigoValido, id: 8, publicado: false },
      { ...artigoValido, id: 9, slug: '' },
    ])
    expect(resumos.map((resumo) => resumo.id)).toEqual([7])
    expect(resumos[0]).not.toHaveProperty('blocos')
    expect(resumos[0]).not.toHaveProperty('fontes')
  })

  it('descarta blocos vazios e aceita blocos sem condição', () => {
    expect(normalizarBloco({ blockType: 'paragrafo', texto: '   ' })).toBeNull()
    expect(normalizarBloco({ blockType: 'desconhecido', texto: 'oi' })).toBeNull()
    expect(normalizarBloco({ blockType: 'paragrafo', texto: 'Oi' })).toEqual({
      tipo: 'paragrafo',
      texto: 'Oi',
    })
  })

  it('normaliza Ajuda, Sobre e Dúvidas vindos do Payload', () => {
    expect(
      normalizarAjuda({
        titulo: 'Precisa de ajuda agora?',
        texto: 'Texto',
        nota: 'Nota',
        primeirosPassos: [{ texto: 'Passo 1' }],
        lembretes: [{ texto: 'Lembrete 1' }],
        canais: [
          { nome: 'CRAS', contato: '188', descricao: 'Orientação', href: 'tel:188' },
          { nome: 'Sem contato' },
        ],
      }),
    ).toEqual({
      titulo: 'Precisa de ajuda agora?',
      texto: 'Texto',
      nota: 'Nota',
      primeirosPassos: ['Passo 1'],
      lembretes: ['Lembrete 1'],
      canais: [{ nome: 'CRAS', contato: '188', descricao: 'Orientação', href: 'tel:188' }],
    })
    expect(normalizarAjuda({ titulo: 'Sem texto' })).toBeNull()

    expect(
      normalizarSobre({
        paragrafos: [{ texto: 'Parágrafo' }],
        principios: [{ titulo: 'Princípio', texto: 'Explicação' }],
        aviso: 'Aviso educativo',
      }),
    ).toEqual({
      paragrafos: ['Parágrafo'],
      principios: [{ titulo: 'Princípio', texto: 'Explicação' }],
      aviso: 'Aviso educativo',
    })
    expect(normalizarSobre({ paragrafos: [], aviso: 'Aviso' })).toBeNull()

    expect(
      normalizarDuvidas({
        itens: [{ pergunta: 'Pergunta?', resposta: 'Resposta.' }, { pergunta: 'Incompleta' }],
      }),
    ).toEqual([{ pergunta: 'Pergunta?', resposta: 'Resposta.' }])
    expect(normalizarDuvidas(null)).toEqual([])
  })
})
