/**
 * Catálogo canônico de tópicos do Manual do BEM (Fase 3).
 * 100% puro: sem fs, sem Payload, sem variáveis de ambiente ou rede.
 * É a única fonte dos slugs (`TOPICOS` + `TopicoSlug`) e dos eixos.
 * O mapa completo (N01–N28) está em docs/FLUXO-ADAPTATIVO.md.
 */

export const EIXOS = [
  'Sobrevivência',
  'Direitos e proteção',
  'Dívidas e crédito',
  'Trabalho e renda',
  'Família, moradia e mobilidade',
  'Armadilhas e hábitos',
  'Crescimento e propósito',
] as const

export type Eixo = (typeof EIXOS)[number]

export const HORIZONTES = {
  1: 'Resolução rápida',
  2: 'Curto prazo',
  3: 'Médio prazo',
  4: 'Longo prazo e complexo',
  5: 'Crescimento e acúmulo',
} as const

export type Horizonte = keyof typeof HORIZONTES

type DefinicaoTopico = {
  slug: string
  nome: string
  eixo: Eixo
  horizonte: Horizonte
  posMvp?: boolean
}

export const TOPICOS = [
  {
    slug: 'socorro',
    nome: 'Socorro e ajuda imediata',
    eixo: 'Sobrevivência',
    horizonte: 1,
  },
  {
    slug: 'beneficios-e-tarifas',
    nome: 'Benefícios e tarifas sociais',
    eixo: 'Sobrevivência',
    horizonte: 1,
  },
  {
    slug: 'orcamento',
    nome: 'Orçamento e para onde vai o dinheiro',
    eixo: 'Sobrevivência',
    horizonte: 1,
  },
  {
    slug: 'cortar-assinaturas',
    nome: 'Cortar assinaturas e taxas',
    eixo: 'Sobrevivência',
    horizonte: 1,
  },
  {
    slug: 'direitos-basicos',
    nome: 'Direitos básicos',
    eixo: 'Direitos e proteção',
    horizonte: 1,
  },
  {
    slug: 'curriculo',
    nome: 'Currículo',
    eixo: 'Trabalho e renda',
    horizonte: 1,
  },
  {
    slug: 'precificacao',
    nome: 'Precificar produtos e comida',
    eixo: 'Trabalho e renda',
    horizonte: 1,
  },
  {
    slug: 'mei',
    nome: 'Abrir MEI',
    eixo: 'Trabalho e renda',
    horizonte: 1,
  },
  {
    slug: 'renda-extra',
    nome: 'Renda extra e bicos',
    eixo: 'Sobrevivência',
    horizonte: 2,
  },
  {
    slug: 'renegociar-dividas',
    nome: 'Renegociar dívidas',
    eixo: 'Dívidas e crédito',
    horizonte: 2,
  },
  {
    slug: 'golpes-financeiros',
    nome: 'Golpes financeiros',
    eixo: 'Armadilhas e hábitos',
    horizonte: 2,
  },
  {
    slug: 'cursos-rapidos',
    nome: 'Cursos rápidos',
    eixo: 'Trabalho e renda',
    horizonte: 2,
  },
  {
    slug: 'emprego-basico',
    nome: 'Emprego básico',
    eixo: 'Trabalho e renda',
    horizonte: 2,
  },
  {
    slug: 'fundo-de-emergencia',
    nome: 'Fundo de emergência',
    eixo: 'Crescimento e propósito',
    horizonte: 3,
  },
  {
    slug: 'nome-sujo',
    nome: 'Limpar o nome sujo',
    eixo: 'Dívidas e crédito',
    horizonte: 3,
  },
  {
    slug: 'vicios-e-bets',
    nome: 'Vícios e bets',
    eixo: 'Armadilhas e hábitos',
    horizonte: 3,
  },
  {
    slug: 'ferramentas-de-trabalho',
    nome: 'Ferramentas de trabalho',
    eixo: 'Trabalho e renda',
    horizonte: 3,
  },
  {
    slug: 'trocar-de-emprego',
    nome: 'Trocar de emprego',
    eixo: 'Trabalho e renda',
    horizonte: 3,
  },
  {
    slug: 'escala-6x1',
    nome: 'Sair de escalas pesadas (6x1)',
    eixo: 'Trabalho e renda',
    horizonte: 4,
  },
  {
    slug: 'dividas-com-agiota',
    nome: 'Dívidas com agiota',
    eixo: 'Dívidas e crédito',
    horizonte: 4,
  },
  {
    slug: 'imposto-familiar',
    nome: 'Sustentar outros familiares',
    eixo: 'Família, moradia e mobilidade',
    horizonte: 4,
  },
  {
    slug: 'creche-e-rede-de-apoio',
    nome: 'Creche e rede de apoio',
    eixo: 'Família, moradia e mobilidade',
    horizonte: 4,
  },
  {
    slug: 'transporte',
    nome: 'Tempo no transporte',
    eixo: 'Família, moradia e mobilidade',
    horizonte: 4,
  },
  {
    slug: 'saude-e-trabalho',
    nome: 'Saúde e trabalho',
    eixo: 'Direitos e proteção',
    horizonte: 4,
  },
  {
    slug: 'moradia',
    nome: 'Moradia e sair do aluguel',
    eixo: 'Família, moradia e mobilidade',
    horizonte: 4,
  },
  {
    slug: 'reserva-maior',
    nome: 'Reserva maior e poupança',
    eixo: 'Crescimento e propósito',
    horizonte: 5,
    posMvp: true,
  },
  {
    slug: 'carreira-e-negocio',
    nome: 'Carreira e negócio próprio',
    eixo: 'Crescimento e propósito',
    horizonte: 5,
    posMvp: true,
  },
  {
    slug: 'realizar-sonho',
    nome: 'Planejar e realizar um sonho',
    eixo: 'Crescimento e propósito',
    horizonte: 5,
    posMvp: true,
  },
] as const satisfies readonly DefinicaoTopico[]

export type Topico = (typeof TOPICOS)[number]
export type TopicoSlug = Topico['slug']

const SLUGS = new Set<string>(TOPICOS.map((topico) => topico.slug))

export function ehTopicoSlug(valor: unknown): valor is TopicoSlug {
  return typeof valor === 'string' && SLUGS.has(valor)
}

export function topicoPorSlug(slug: string): Topico | undefined {
  return TOPICOS.find((topico) => topico.slug === slug)
}

export function nomeDoTopico(slug: string): string {
  return topicoPorSlug(slug)?.nome ?? slug
}

export function ehTopicoPosMvp(topico: Topico): boolean {
  return 'posMvp' in topico && topico.posMvp === true
}
