/**
 * Motor de recomendação do Raio-X (Fase 3).
 * Função pura executada no navegador: recebe o perfil local e o catálogo
 * público de capítulos publicados e devolve prioridades, trilha e motivos.
 * Módulo puro: sem fs, sem Payload, sem variáveis de ambiente ou rede.
 * Regras, ordem e motivos estão documentados em docs/FLUXO-ADAPTATIVO.md.
 */

import type { CapituloResumo } from '@/lib/conteudo/tipos'

import { condicoesDoPerfil, type CondicaoPerfil, type Perfil } from './perfil'
import { TOPICOS, type Horizonte, type TopicoSlug } from './topicos'

export type Alerta = {
  tipo: 'emergencia'
  titulo: string
  texto: string
  topico: TopicoSlug
  motivo: string
}

export type ItemRecomendado = {
  regraId: string
  topico: TopicoSlug
  capitulo: CapituloResumo
  motivo: string
  horizonte: Horizonte
}

export type Recomendacao = {
  alertas: Alerta[]
  prioridades: ItemRecomendado[]
  trilha: ItemRecomendado[]
  motivos: Record<string, string>
}

/** Capítulos que formam a trilha geral quando o perfil não gera prioridades. */
export const TRILHA_GERAL: readonly TopicoSlug[] = [
  'orcamento',
  'direitos-basicos',
  'fundo-de-emergencia',
]

const MOTIVOS_TRILHA: Record<string, string> = {
  orcamento: 'Capítulo base para entender quanto entra e quanto sai na sua casa.',
  'direitos-basicos': 'Conhecer seus direitos é proteção em qualquer fase da vida.',
  'fundo-de-emergencia': 'Uma reserva pequena evita que um imprevisto vire dívida.',
}

export type Regra = {
  id: string
  topicos: readonly TopicoSlug[]
  quando: (perfil: Perfil, condicoes: ReadonlySet<CondicaoPerfil>) => boolean
  motivo: string | ((perfil: Perfil) => string)
}

const tem = (condicoes: ReadonlySet<CondicaoPerfil>, ...lista: CondicaoPerfil[]) =>
  lista.some((condicao) => condicoes.has(condicao))

/**
 * Regras em ordem de prioridade. A primeira regra que indica um tópico é a
 * que define o motivo; tópicos repetidos são mostrados uma vez só.
 * R0 (emergência) está sempre no topo.
 */
export const REGRAS: readonly Regra[] = [
  {
    id: 'R0-emergencia',
    topicos: ['socorro'],
    quando: (_perfil, condicoes) => tem(condicoes, 'emergencia'),
    motivo:
      'Você sinalizou uma situação de risco agora. Antes de qualquer conta, veja onde buscar ajuda imediata.',
  },

  // R1 — Sobrevivência
  {
    id: 'R1-beneficios',
    topicos: ['beneficios-e-tarifas'],
    quando: (_perfil, condicoes) => tem(condicoes, 'rendaApertada', 'baixaRenda'),
    motivo: 'Benefícios e tarifas sociais podem aliviar as contas do mês agora.',
  },
  {
    id: 'R1-orcamento',
    topicos: ['orcamento'],
    quando: (_perfil, condicoes) => tem(condicoes, 'rendaApertada', 'baixaRenda', 'desempregado'),
    motivo: 'Antes de cortar ou buscar mais renda, vale enxergar para onde o dinheiro está indo.',
  },
  {
    id: 'R1-cortar-assinaturas',
    topicos: ['cortar-assinaturas'],
    quando: (_perfil, condicoes) => tem(condicoes, 'rendaApertada', 'baixaRenda'),
    motivo: 'Pequenos gastos fixos repetidos pesam no fim do mês e são os mais fáceis de cortar.',
  },
  {
    id: 'R1-renda-extra',
    topicos: ['renda-extra'],
    quando: (_perfil, condicoes) =>
      tem(condicoes, 'rendaApertada', 'desempregado', 'fazBicos', 'trabalhoInformal'),
    motivo: 'Uma renda extra, mesmo pequena, pode abrir espaço no mês.',
  },

  // R2 — Proteção contra armadilhas
  {
    id: 'R2-divida-agiota',
    topicos: ['dividas-com-agiota'],
    quando: (_perfil, condicoes) => tem(condicoes, 'dividaAgiota'),
    motivo:
      'Você disse que deve para agiota. Veja primeiro os caminhos de proteção e apoio, com segurança.',
  },
  {
    id: 'R2-golpes',
    topicos: ['golpes-financeiros'],
    quando: (_perfil, condicoes) => tem(condicoes, 'sofreuGolpe'),
    motivo:
      'Você já caiu ou quase caiu em golpe. Reconhecer os sinais evita perder dinheiro de novo.',
  },
  {
    id: 'R2-vicios-e-bets',
    topicos: ['vicios-e-bets'],
    quando: (_perfil, condicoes) => tem(condicoes, 'usaBets', 'temHabitoQueSuga'),
    motivo: (perfil) =>
      perfil.habitos?.includes('bets')
        ? 'Você marcou apostas e bets entre os gastos que sugam seu dinheiro. Aqui você encontra apoio para sair dessa.'
        : 'Você disse que cigarro ou bebida costuma pesar no bolso. Cuidar disso libera dinheiro e saúde.',
  },

  // R3 — Dívidas e nome
  {
    id: 'R3-renegociar',
    topicos: ['renegociar-dividas'],
    quando: (_perfil, condicoes) => tem(condicoes, 'temDividas'),
    motivo: (perfil) =>
      perfil.dividas === 'atrasadas' || perfil.dividas === 'sem-controle'
        ? 'Você tem dívidas atrasadas. Renegociar pode parar os juros e trazer o valor de volta para o seu controle.'
        : 'Você tem dívidas que dá para organizar. Renegociar pode deixar a parcela caber no mês.',
  },
  {
    id: 'R3-nome-sujo',
    topicos: ['nome-sujo'],
    quando: (_perfil, condicoes) => tem(condicoes, 'negativado', 'talvezNegativado'),
    motivo: (perfil) =>
      perfil.nomeSujo === 'sim'
        ? 'Você está com o nome sujo. Limpar o CPF devolve acesso a crédito justo e a serviços básicos.'
        : 'Você não sabe se está negativado. Consultar o CPF de graça é o primeiro passo para limpar o nome.',
  },

  // R4 — Trabalho e renda
  {
    id: 'R4-curriculo',
    topicos: ['curriculo'],
    quando: (_perfil, condicoes) => tem(condicoes, 'desempregado'),
    motivo:
      'Você está sem trabalho. Um currículo simples e direto ajuda a bater nas portas certas.',
  },
  {
    id: 'R4-emprego-basico',
    topicos: ['emprego-basico'],
    quando: (_perfil, condicoes) => tem(condicoes, 'desempregado'),
    motivo: 'Enquanto busca algo fixo, vagas básicas garantem renda mais rápido.',
  },
  {
    id: 'R4-cursos-rapidos',
    topicos: ['cursos-rapidos'],
    quando: (_perfil, condicoes) => tem(condicoes, 'desempregado'),
    motivo: 'Um curso curto e gratuito aumenta suas chances nas próximas vagas.',
  },
  {
    id: 'R4-mei',
    topicos: ['mei'],
    quando: (_perfil, condicoes) => tem(condicoes, 'trabalhoInformal', 'fazBicos'),
    motivo: 'Você já trabalha por conta própria. Abrir MEI pode trazer direitos e nota fiscal.',
  },
  {
    id: 'R4-precificacao',
    topicos: ['precificacao'],
    quando: (_perfil, condicoes) => tem(condicoes, 'fazBicos', 'trabalhoInformal'),
    motivo: 'Você vende produtos ou comida. Precificar certo evita trabalhar no prejuízo.',
  },
  {
    id: 'R4-ferramentas',
    topicos: ['ferramentas-de-trabalho'],
    quando: (_perfil, condicoes) => tem(condicoes, 'fazBicos', 'trabalhoInformal'),
    motivo: 'Um plano para comprar ou consertar ferramentas de trabalho sem cair em dívidas caras.',
  },
  {
    id: 'R4-trocar-emprego',
    topicos: ['trocar-de-emprego'],
    quando: (_perfil, condicoes) =>
      tem(condicoes, 'rendaApertada') &&
      tem(condicoes, 'trabalhaComCarteira', 'trabalhoInformal', 'fazBicos'),
    motivo: 'Você trabalha e o mês ainda está apertado. Trocar de emprego pode melhorar sua renda.',
  },

  // R5 — Família e rede de apoio
  {
    id: 'R5-creche',
    topicos: ['creche-e-rede-de-apoio'],
    quando: (_perfil, condicoes) =>
      tem(condicoes, 'temFilhos') &&
      tem(condicoes, 'filhoPequeno', 'semRedeApoio', 'redeApoioParcial'),
    motivo: (perfil) =>
      perfil.redeApoio === 'nao'
        ? 'Você disse que não tem com quem deixar os filhos. Creche e rede de apoio abrem espaço para trabalhar.'
        : 'Com filho pequeno ou rede de apoio instável, conhecer creches e apoios públicos ajuda a organizar a rotina.',
  },
  {
    id: 'R5-imposto-familiar',
    topicos: ['imposto-familiar'],
    quando: (_perfil, condicoes) => tem(condicoes, 'sustentaOutros'),
    motivo:
      'Outras pessoas dependem da sua renda. Organizar esse apoio evita que tudo pese só em você.',
  },

  // R6 — Estabilização
  {
    id: 'R6-fundo-emergencia',
    topicos: ['fundo-de-emergencia'],
    quando: (_perfil, condicoes) =>
      tem(condicoes, 'rendaEquilibrada') &&
      !tem(condicoes, 'dividasAtrasadas', 'dividaAgiota', 'desempregado'),
    motivo: 'O mês está equilibrado. Guardar um pouco todo mês cria uma reserva para imprevistos.',
  },

  // R7 — Estruturais
  {
    id: 'R7-escala-6x1',
    topicos: ['escala-6x1'],
    quando: (_perfil, condicoes) => tem(condicoes, 'escala6x1'),
    motivo:
      'Você cumpre escala 6x1. Conhecer seus direitos ajuda a planejar uma saída com segurança.',
  },
  {
    id: 'R7-transporte',
    topicos: ['transporte'],
    quando: (_perfil, condicoes) => tem(condicoes, 'longoDeslocamento'),
    motivo: 'Você gasta mais de 2 horas no transporte. Esse tempo custa dinheiro e descanso.',
  },
  {
    id: 'R7-saude',
    topicos: ['saude-e-trabalho'],
    quando: (_perfil, condicoes) => tem(condicoes, 'saudeAfastaTrabalho'),
    motivo:
      'Um problema de saúde está atrapalhando seu trabalho. Conhecer seus direitos protege sua renda.',
  },
  {
    id: 'R7-moradia',
    topicos: ['moradia'],
    quando: (_perfil, condicoes) =>
      tem(condicoes, 'moraDeAluguel', 'financiaCasa', 'semMoradiaFixa'),
    motivo: (perfil) => {
      if (perfil.moradia === 'aluguel') {
        return 'Você mora de aluguel. Planejar a moradia ajuda a saber se e quando é possível sair do aluguel.'
      }
      if (perfil.moradia === 'financiamento') {
        return 'Você paga financiamento da casa. Entender as regras evita surpresas nas parcelas.'
      }
      return 'Você está sem moradia fixa. Conhecer apoios e programas de moradia ajuda a encontrar um lugar seguro.'
    },
  },

  // R8 — Crescimento e propósito (horizonte 5, pós-MVP)
  {
    id: 'R8-sonho-casa',
    topicos: ['realizar-sonho'],
    quando: (_perfil, condicoes) => tem(condicoes, 'sonhoCasa'),
    motivo:
      'Você quer ter a casa própria. Um plano de sonho transforma esse objetivo em passos possíveis.',
  },
  {
    id: 'R8-sonho-carreira',
    topicos: ['carreira-e-negocio'],
    quando: (_perfil, condicoes) => tem(condicoes, 'sonhoNegocio', 'sonhoEstudo'),
    motivo:
      'Você quer crescer no trabalho ou abrir o próprio negócio. Planejar o próximo passo multiplica suas chances.',
  },
  {
    id: 'R8-sonho-estabilidade',
    topicos: ['reserva-maior'],
    quando: (perfil, condicoes) => tem(condicoes, 'sonhoEstabilidade') || perfil.sonho === 'outro',
    motivo:
      'Você busca estabilidade e tranquilidade. Ampliar a reserva protege o que você já conquistou.',
  },
]

/**
 * Mapeia cada tópico canônico para o primeiro capítulo publicado do catálogo
 * que o cobre. Slugs desconhecidos no catálogo são ignorados.
 */
function mapearTopicos(catalogo: readonly CapituloResumo[]): Map<string, CapituloResumo> {
  const slugsConhecidos = new Set<string>(TOPICOS.map((topico) => topico.slug))
  const mapa = new Map<string, CapituloResumo>()

  for (const capitulo of catalogo) {
    for (const topico of capitulo.topicos) {
      if (!slugsConhecidos.has(topico) || mapa.has(topico)) continue
      mapa.set(topico, capitulo)
    }
  }

  return mapa
}

const HORIZONTE_POR_TOPICO = new Map<string, Horizonte>(
  TOPICOS.map((topico) => [topico.slug, topico.horizonte]),
)

const TEXTO_ALERTA_EMERGENCIA =
  'Se você ou alguém está em risco agora, busque ajuda antes de qualquer conta. Os canais oficiais estão na página de emergência.'

/**
 * Motor de recomendação. Puro e determinístico: não muta o perfil nem o
 * catálogo; tópico sem capítulo no catálogo não gera indicação; perfil sem
 * respostas (ou sem prioridades) recebe a trilha geral.
 */
export function recomendar(perfil: Perfil, catalogo: readonly CapituloResumo[]): Recomendacao {
  const condicoes = new Set(condicoesDoPerfil(perfil))
  const porTopico = mapearTopicos(catalogo)
  const alertas: Alerta[] = []
  const prioridades: ItemRecomendado[] = []
  const vistos = new Set<string>()
  const capitulosVistos = new Map<string, ItemRecomendado>()
  const motivos: Record<string, string> = {}

  const adicionar = (regraId: string, topico: TopicoSlug, motivo: string) => {
    if (vistos.has(topico)) return
    const capitulo = porTopico.get(topico)
    if (!capitulo) return
    vistos.add(topico)
    motivos[topico] = motivo

    // Dois tópicos podem apontar para o mesmo capítulo: mantém um cartão só,
    // com o maior horizonte de prioridade e os motivos complementares juntos.
    const existente = capitulosVistos.get(capitulo.slug)
    if (existente) {
      if (!existente.motivo.includes(motivo)) {
        existente.motivo = `${existente.motivo} ${motivo}`
      }
      return
    }

    const item: ItemRecomendado = {
      regraId,
      topico,
      capitulo,
      motivo,
      horizonte: HORIZONTE_POR_TOPICO.get(topico) ?? 1,
    }
    capitulosVistos.set(capitulo.slug, item)
    prioridades.push(item)
  }

  for (const regra of REGRAS) {
    if (!regra.quando(perfil, condicoes)) continue
    const motivo = typeof regra.motivo === 'function' ? regra.motivo(perfil) : regra.motivo

    if (regra.id === 'R0-emergencia') {
      alertas.push({
        tipo: 'emergencia',
        titulo: 'Você precisa de ajuda agora',
        texto: TEXTO_ALERTA_EMERGENCIA,
        topico: 'socorro',
        motivo,
      })
    }

    for (const topico of regra.topicos) {
      adicionar(regra.id, topico, motivo)
    }
  }

  const trilha: ItemRecomendado[] = []
  const capitulosNaTrilha = new Set<string>()
  for (const topico of TRILHA_GERAL) {
    const capitulo = porTopico.get(topico)
    if (!capitulo) continue
    const motivo = MOTIVOS_TRILHA[topico] ?? 'Capítulo base para começar pelo essencial.'
    if (!(topico in motivos)) motivos[topico] = motivo
    if (capitulosNaTrilha.has(capitulo.slug)) continue
    capitulosNaTrilha.add(capitulo.slug)
    trilha.push({
      regraId: 'trilha-geral',
      topico,
      capitulo,
      motivo,
      horizonte: HORIZONTE_POR_TOPICO.get(topico) ?? 1,
    })
  }

  return { alertas, prioridades, trilha, motivos }
}
