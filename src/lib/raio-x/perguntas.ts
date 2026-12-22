/**
 * Perguntas progressivas do Raio-X (Fase 3).
 * Módulo puro: sem fs, sem Payload, sem variáveis de ambiente ou rede.
 * Só entra pergunta que muda uma recomendação ou um trecho condicional.
 * O mapa completo está em docs/FLUXO-ADAPTATIVO.md.
 */

import type { OpcaoRaioX } from '@/lib/conteudo/tipos'

import { normalizarPerfil, type CampoPerfil, type Perfil } from './perfil'

export type EtapaRaioXId = 'agora' | 'situacao' | 'rumo'

export const ETAPAS_RAIO_X = [
  {
    id: 'agora',
    titulo: 'Agora',
    descricao: 'O que está mais urgente no seu momento de vida.',
  },
  {
    id: 'situacao',
    titulo: 'Sua situação',
    descricao: 'Como é a sua casa, a sua família e o seu trabalho hoje.',
  },
  {
    id: 'rumo',
    titulo: 'Armadilhas e rumo',
    descricao: 'O que pesa no bolso e onde você quer chegar.',
  },
] as const satisfies readonly { id: EtapaRaioXId; titulo: string; descricao: string }[]

export type EtapaRaioX = (typeof ETAPAS_RAIO_X)[number]

export type PerguntaRaioX = {
  id: CampoPerfil
  etapa: EtapaRaioXId
  titulo: string
  descricao?: string
  tipo: 'radio' | 'checkbox'
  opcoes: readonly OpcaoRaioX[]
  /** Pergunta só aparece quando o perfil parcial atende à condição. */
  condicional?: (perfil: Perfil) => boolean
}

const trabalhaFora = (perfil: Perfil) =>
  perfil.situacaoTrabalho === 'formal' ||
  perfil.situacaoTrabalho === 'informal' ||
  perfil.situacaoTrabalho === 'bicos'

const temFilhos = (perfil: Perfil) => perfil.filhos === 'um' || perfil.filhos === 'dois-ou-mais'

export const PERGUNTAS: readonly PerguntaRaioX[] = [
  // Etapa 1 — Agora
  {
    id: 'emergencia',
    etapa: 'agora',
    titulo: 'Neste momento, alguma destas situações está acontecendo?',
    descricao:
      'Se houver risco agora, a ajuda vem antes de qualquer conta. Você pode pular esta pergunta.',
    tipo: 'radio',
    opcoes: [
      { valor: 'risco-alimentar', titulo: 'Falta comida em casa' },
      {
        valor: 'risco-moradia',
        titulo: 'Estou em risco de perder a moradia',
        descricao: 'Despejo, falta de onde morar ou contas de moradia muito atrasadas.',
      },
      {
        valor: 'risco-saude',
        titulo: 'Preciso de cuidado de saúde agora',
        descricao: 'Estou doente ou preciso de atendimento e não consigo.',
      },
      {
        valor: 'risco-pessoal',
        titulo: 'Estou em situação de risco ou violência',
      },
      { valor: 'nenhuma', titulo: 'Nenhuma dessas agora' },
    ],
  },
  {
    id: 'apertoFinanceiro',
    etapa: 'agora',
    titulo: 'Como está o seu mês hoje?',
    tipo: 'radio',
    opcoes: [
      { valor: 'falta-muito', titulo: 'O dinheiro não fecha o mês' },
      { valor: 'fecha-com-aperto', titulo: 'Fecha com aperto' },
      { valor: 'empata', titulo: 'Empata, sem sobrar muito' },
      { valor: 'sobra-pouco', titulo: 'Sobra um pouco' },
    ],
  },
  {
    id: 'rendaFaixa',
    etapa: 'agora',
    titulo: 'Quanto entra na sua casa por mês, mais ou menos?',
    descricao: 'Uma faixa aproximada basta. Esta resposta fica só no seu aparelho.',
    tipo: 'radio',
    opcoes: [
      { valor: 'ate-um-minimo', titulo: 'Até 1 salário mínimo' },
      { valor: 'um-a-dois', titulo: 'De 1 a 2 salários mínimos' },
      { valor: 'dois-a-quatro', titulo: 'De 2 a 4 salários mínimos' },
      { valor: 'acima-de-quatro', titulo: 'Mais de 4 salários mínimos' },
    ],
  },

  // Etapa 2 — Sua situação
  {
    id: 'moradia',
    etapa: 'situacao',
    titulo: 'Onde você mora hoje?',
    tipo: 'radio',
    opcoes: [
      { valor: 'aluguel', titulo: 'Aluguel' },
      { valor: 'financiamento', titulo: 'Casa financiada' },
      { valor: 'propria', titulo: 'Casa própria quitada' },
      { valor: 'cedida', titulo: 'Casa cedida por família ou amigos' },
      { valor: 'sem-moradia-fixa', titulo: 'Sem moradia fixa' },
    ],
  },
  {
    id: 'moraCom',
    etapa: 'situacao',
    titulo: 'Você mora com quem?',
    tipo: 'radio',
    opcoes: [
      { valor: 'sozinho', titulo: 'Sozinho(a)' },
      { valor: 'parceiro', titulo: 'Com parceiro(a)' },
      { valor: 'familia', titulo: 'Com família' },
      { valor: 'outros', titulo: 'Com outras pessoas' },
    ],
  },
  {
    id: 'filhos',
    etapa: 'situacao',
    titulo: 'Você tem filhos?',
    tipo: 'radio',
    opcoes: [
      { valor: 'nenhum', titulo: 'Não tenho filhos' },
      { valor: 'um', titulo: '1 filho' },
      { valor: 'dois-ou-mais', titulo: '2 filhos ou mais' },
    ],
  },
  {
    id: 'filhoPequeno',
    etapa: 'situacao',
    titulo: 'Algum filho é pequeno e depende de creche ou escola?',
    tipo: 'radio',
    condicional: temFilhos,
    opcoes: [
      { valor: 'sim', titulo: 'Sim' },
      { valor: 'nao', titulo: 'Não' },
    ],
  },
  {
    id: 'redeApoio',
    etapa: 'situacao',
    titulo: 'Você tem com quem deixar os filhos quando precisa trabalhar ou resolver algo?',
    tipo: 'radio',
    condicional: temFilhos,
    opcoes: [
      { valor: 'sim', titulo: 'Sim, tenho com quem contar' },
      { valor: 'as-vezes', titulo: 'Às vezes' },
      { valor: 'nao', titulo: 'Não tenho com quem deixar' },
    ],
  },
  {
    id: 'sustentaOutros',
    etapa: 'situacao',
    titulo: 'Além de você, outras pessoas dependem da sua renda?',
    descricao: 'Pais, irmãos, filhos ou outras pessoas da casa.',
    tipo: 'radio',
    opcoes: [
      { valor: 'sim', titulo: 'Sim' },
      { valor: 'nao', titulo: 'Não' },
    ],
  },
  {
    id: 'situacaoTrabalho',
    etapa: 'situacao',
    titulo: 'Como você trabalha hoje?',
    tipo: 'radio',
    opcoes: [
      { valor: 'formal', titulo: 'Com carteira assinada' },
      { valor: 'informal', titulo: 'Sem carteira (informal)' },
      { valor: 'bicos', titulo: 'Vivo de bicos' },
      { valor: 'desempregado', titulo: 'Estou sem trabalho' },
      { valor: 'aposentado', titulo: 'Aposentado(a) ou afastado(a)' },
    ],
  },
  {
    id: 'escalaTrabalho',
    etapa: 'situacao',
    titulo: 'Que escala você cumpre?',
    tipo: 'radio',
    condicional: trabalhaFora,
    opcoes: [
      { valor: '6x1', titulo: '6x1 ou escala pesada' },
      { valor: 'outra', titulo: 'Outra escala ou horário' },
    ],
  },
  {
    id: 'deslocamento',
    etapa: 'situacao',
    titulo: 'Quanto tempo você gasta indo e voltando do trabalho?',
    tipo: 'radio',
    condicional: trabalhaFora,
    opcoes: [
      { valor: 'curto', titulo: 'Até 1 hora' },
      { valor: 'medio', titulo: 'De 1 a 2 horas' },
      { valor: 'longo', titulo: 'Mais de 2 horas' },
    ],
  },
  {
    id: 'regiao',
    etapa: 'situacao',
    titulo: 'Onde você mora?',
    tipo: 'radio',
    opcoes: [
      { valor: 'capital', titulo: 'Capital' },
      { valor: 'metropolitana', titulo: 'Região metropolitana' },
      { valor: 'interior', titulo: 'Interior' },
    ],
  },
  {
    id: 'genero',
    etapa: 'situacao',
    titulo: 'Como você se identifica?',
    descricao:
      'Usamos isso apenas para mostrar direitos específicos, como licença-maternidade ou paternidade.',
    tipo: 'radio',
    opcoes: [
      { valor: 'mulher', titulo: 'Mulher' },
      { valor: 'homem', titulo: 'Homem' },
      { valor: 'outro', titulo: 'Outro' },
      { valor: 'nao-informar', titulo: 'Prefiro não informar' },
    ],
  },

  // Etapa 3 — Armadilhas e rumo
  {
    id: 'habitos',
    etapa: 'rumo',
    titulo: 'Algum destes gastos costuma sugar o seu dinheiro?',
    descricao: 'Pode marcar mais de um. Se nenhum, é só avançar sem marcar.',
    tipo: 'checkbox',
    opcoes: [
      { valor: 'cigarro', titulo: 'Cigarro' },
      { valor: 'alcool', titulo: 'Bebida alcoólica' },
      { valor: 'bets', titulo: 'Apostas e bets' },
    ],
  },
  {
    id: 'dividas',
    etapa: 'rumo',
    titulo: 'Você tem dívidas hoje?',
    tipo: 'radio',
    opcoes: [
      { valor: 'nenhuma', titulo: 'Não tenho dívidas' },
      { valor: 'gerenciaveis', titulo: 'Tenho dívidas que consigo pagar' },
      { valor: 'atrasadas', titulo: 'Tenho dívidas atrasadas' },
      { valor: 'sem-controle', titulo: 'Tenho dívidas que não sei como pagar' },
    ],
  },
  {
    id: 'nomeSujo',
    etapa: 'rumo',
    titulo: 'Você está com o nome sujo (CPF negativado)?',
    tipo: 'radio',
    opcoes: [
      { valor: 'nao', titulo: 'Não' },
      { valor: 'sim', titulo: 'Sim' },
      { valor: 'nao-sei', titulo: 'Não sei' },
    ],
  },
  {
    id: 'dividaAgiota',
    etapa: 'rumo',
    titulo: 'Você deve para agiota ou para alguém que cobra com ameaça?',
    tipo: 'radio',
    opcoes: [
      { valor: 'nao', titulo: 'Não' },
      { valor: 'sim', titulo: 'Sim' },
    ],
  },
  {
    id: 'jaCaiuEmGolpe',
    etapa: 'rumo',
    titulo: 'Você já caiu ou quase caiu em um golpe financeiro?',
    tipo: 'radio',
    opcoes: [
      { valor: 'nao', titulo: 'Não' },
      { valor: 'sim', titulo: 'Sim' },
      { valor: 'nao-sei', titulo: 'Não sei dizer' },
    ],
  },
  {
    id: 'problemaSaude',
    etapa: 'rumo',
    titulo: 'Algum problema de saúde atrapalha o seu trabalho?',
    tipo: 'radio',
    opcoes: [
      { valor: 'nao', titulo: 'Não' },
      {
        valor: 'acompanhamento',
        titulo: 'Tenho acompanhamento, mas consigo trabalhar',
      },
      { valor: 'atrapalha-trabalho', titulo: 'Sim, atrapalha trabalhar' },
      { valor: 'afastado', titulo: 'Estou afastado(a) por saúde' },
    ],
  },
  {
    id: 'sonho',
    etapa: 'rumo',
    titulo: 'Qual é o seu maior sonho hoje?',
    tipo: 'radio',
    opcoes: [
      { valor: 'casa-propria', titulo: 'Ter a casa própria' },
      { valor: 'negocio-proprio', titulo: 'Ter o próprio negócio' },
      { valor: 'estudar', titulo: 'Estudar e se qualificar' },
      { valor: 'estabilidade', titulo: 'Ter estabilidade e tranquilidade' },
      { valor: 'outro', titulo: 'Outro sonho' },
    ],
  },
]

export function perguntasDaEtapa(etapa: EtapaRaioXId): PerguntaRaioX[] {
  return PERGUNTAS.filter((pergunta) => pergunta.etapa === etapa)
}

/** Lista as perguntas visíveis para o perfil parcial, na ordem do fluxo. */
export function perguntasAtivas(perfil: Perfil): PerguntaRaioX[] {
  return PERGUNTAS.filter((pergunta) => !pergunta.condicional || pergunta.condicional(perfil))
}

/** Aplica uma resposta validada pelo catálogo (ou remove com `undefined`). */
export function definirResposta(
  perfil: Perfil,
  campo: CampoPerfil,
  valor: string | string[] | undefined,
): Perfil {
  if (valor === undefined) {
    const proximo = { ...perfil }
    delete proximo[campo]
    return proximo
  }
  return normalizarPerfil({ ...perfil, [campo]: valor })
}

/**
 * Remove respostas de perguntas que deixaram de estar ativas (por exemplo,
 * respostas sobre filhos depois de mudar "tenho filhos" para "não tenho").
 */
export function limparRespostasInativas(perfil: Perfil): Perfil {
  let atual = normalizarPerfil(perfil)

  for (let passo = 0; passo < PERGUNTAS.length; passo++) {
    const ativas = new Set(perguntasAtivas(atual).map((pergunta) => pergunta.id))
    const limpo: Record<string, unknown> = {}
    let removeu = false

    for (const [campo, valor] of Object.entries(atual)) {
      if (ativas.has(campo as CampoPerfil)) {
        limpo[campo] = valor
      } else {
        removeu = true
      }
    }

    if (!removeu) break
    atual = normalizarPerfil(limpo)
  }

  return atual
}
