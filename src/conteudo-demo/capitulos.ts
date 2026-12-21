import type { CapituloPublico, CapituloResumo } from '@/lib/conteudo/tipos'

/**
 * Conteúdo fictício para o laboratório visual.
 * Só pode ser importado por arquivos em src/app/(frontend)/laboratorio/.
 * Nunca usar em rotas públicas, queries, cache ou metadados.
 */

export const CAPITULOS_DEMO: CapituloPublico[] = [
  {
    slug: 'quando-o-mes-nao-fecha',
    titulo: 'Quando o mês não fecha: os primeiros passos',
    resumo:
      'Um roteiro curto para respirar, entender o que é urgente e organizar as contas sem culpa.',
    eixo: 'Sobrevivência',
    topicos: ['Orçamento', 'Dívidas', 'Direitos'],
    tempoLeituraMinutos: 6,
    revisadoEm: '2026-12-10',
    fontes: [
      {
        orgao: 'Fonte de demonstração',
        titulo: 'Documento fictício para validar o layout de fontes',
        url: 'https://example.org/fonte-exemplo',
      },
      {
        orgao: 'Fonte de demonstração',
        titulo: 'Segundo documento fictício de referência',
        url: 'https://example.org/outra-fonte-exemplo',
      },
    ],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Quando o dinheiro não cobre o mês inteiro, a primeira reação costuma ser tentar resolver tudo ao mesmo tempo. Este capítulo de exemplo mostra outra ordem possível: primeiro o que não pode esperar, depois o que pode ser negociado e, por último, o que ajuda a respirar.',
      },
      {
        tipo: 'atencao',
        titulo: 'Antes de tudo',
        texto:
          'Texto fictício de demonstração. Se faltar comida, moradia ou houver risco à saúde, procure os serviços de assistência e emergência da sua cidade antes de pensar em dívidas.',
      },
      {
        tipo: 'paragrafo',
        texto:
          'Liste em uma folha ou no celular as despesas do mês e marque aquelas que, se atrasarem, tiram algo essencial da sua casa. O objetivo não é julgar gastos: é separar o que é prioridade do que pode esperar uma conversa.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Faça agora (exemplo)',
        itens: [
          'Anote as despesas essenciais dos próximos 30 dias.',
          'Veja quais contas podem ser renegociadas ou parceladas.',
          'Guarde os comprovantes e protocolos de cada conversa.',
        ],
      },
      {
        tipo: 'saibaMais',
        titulo: 'Saiba mais',
        texto:
          'Este é um bloco de demonstração para validar leitura, contraste e espaçamento no celular.',
        link: {
          rotulo: 'Ver exemplo de link',
          url: 'https://example.org/saiba-mais',
        },
      },
    ],
  },
  {
    slug: 'seus-direitos-basicos',
    titulo: 'Seus direitos básicos, explicados sem juridiquês',
    resumo:
      'O que checar antes de assinar, pedir ou negar algo, com uma linguagem que cabe no dia a dia.',
    eixo: 'Direitos',
    topicos: ['Direitos', 'Proteção'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-08',
    fontes: [
      {
        orgao: 'Fonte de demonstração',
        titulo: 'Documento fictício para validar o layout de fontes',
        url: 'https://example.org/direitos-exemplo',
      },
    ],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Um direito básico é uma regra que protege você em uma situação concreta: no trabalho, no consumo, na moradia ou no acesso a serviços públicos.',
      },
      {
        tipo: 'saibaMais',
        titulo: 'Onde procurar ajuda',
        texto:
          'Em um capítulo real, este bloco traria canais oficiais e data de revisão. Aqui ele existe apenas para testar o componente.',
      },
    ],
  },
]

export const RESUMOS_CAPITULOS_DEMO: CapituloResumo[] = CAPITULOS_DEMO.map((capitulo) => ({
  slug: capitulo.slug,
  titulo: capitulo.titulo,
  resumo: capitulo.resumo,
  eixo: capitulo.eixo,
  topicos: capitulo.topicos,
  tempoLeituraMinutos: capitulo.tempoLeituraMinutos,
  revisadoEm: capitulo.revisadoEm,
}))
