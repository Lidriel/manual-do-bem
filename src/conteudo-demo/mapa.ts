import type { ItemNavegacao } from '@/lib/conteudo/tipos'

/**
 * Índice de demonstração do laboratório.
 * Reflete o mapa de telas e o inventário documentados em docs/DIRECAO-VISUAL.md.
 */

export const MAPA_COMPONENTES_DEMO = [
  { rotulo: 'Direção e tokens', href: '#direcao' },
  { rotulo: 'Botões e links', href: '#componentes' },
  { rotulo: 'Cartões de catálogo', href: '#componentes' },
  { rotulo: 'Leitura de capítulo', href: '#leitura' },
  { rotulo: 'Alerta de emergência', href: '#emergencia' },
  { rotulo: 'Campos do Raio-X', href: '#raio-x' },
]

export const MAPA_TELAS_DEMO = [
  {
    nome: 'Início',
    descricao: 'Chegada com atalhos para o Raio-X, o manual e ajuda imediata.',
    href: '/laboratorio/jornada',
  },
  {
    nome: 'Manual',
    descricao: 'Catálogo de capítulos publicados, organizados por eixo e tópico.',
    href: '/laboratorio/jornada/manual',
  },
  {
    nome: 'Capítulo',
    descricao: 'Leitura com blocos de ação, atenção, fontes oficiais e data de revisão.',
    href: '/laboratorio/jornada/capitulos/quando-o-mes-nao-fecha',
  },
  {
    nome: 'Raio-X',
    descricao: 'Introdução, consentimento, perguntas progressivas e resultado no aparelho.',
    href: '/laboratorio/jornada/raio-x',
  },
  {
    nome: 'Meu manual',
    descricao: 'Plano pessoal com prioridades de sobrevivência e direitos antes de poupar.',
    href: '/laboratorio/jornada/meu-manual',
  },
  {
    nome: 'Progresso',
    descricao: 'Capítulos lidos e leitura em andamento, guardados só neste aparelho.',
    href: '/laboratorio/jornada/progresso',
  },
  {
    nome: 'Emergência',
    descricao: 'Canais oficiais e primeiro capítulo de socorro, sempre a um toque.',
    href: '/laboratorio/jornada/emergencia',
  },
  {
    nome: 'Privacidade',
    descricao: 'O que fica no aparelho, o que nunca é enviado e como apagar seus dados.',
    href: '/laboratorio/jornada/privacidade',
  },
]

export const NAVEGACAO_JORNADA_DEMO: ItemNavegacao[] = [
  { rotulo: 'Início', href: '/laboratorio/jornada' },
  { rotulo: 'Manual', href: '/laboratorio/jornada/manual' },
  { rotulo: 'Raio-X', href: '/laboratorio/jornada/raio-x' },
  { rotulo: 'Meu manual', href: '/laboratorio/jornada/meu-manual' },
  { rotulo: 'Emergência', href: '/laboratorio/jornada/emergencia' },
]

export const RODAPE_JORNADA_DEMO: ItemNavegacao[] = [
  { rotulo: 'Progresso', href: '/laboratorio/jornada/progresso' },
  { rotulo: 'Privacidade', href: '/laboratorio/jornada/privacidade' },
  { rotulo: 'Voltar ao laboratório', href: '/laboratorio' },
]
