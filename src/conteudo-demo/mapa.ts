import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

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
    href: ROTAS_JORNADA.inicio,
  },
  {
    nome: 'Manual',
    descricao: 'Catálogo de capítulos publicados, organizados por eixo e tópico.',
    href: ROTAS_JORNADA.manual,
  },
  {
    nome: 'Capítulo',
    descricao: 'Leitura com blocos de ação, atenção, fontes oficiais e data de revisão.',
    href: ROTAS_JORNADA.capitulo('quando-o-mes-nao-fecha'),
  },
  {
    nome: 'Raio-X',
    descricao: 'Introdução, consentimento, perguntas progressivas e resultado no aparelho.',
    href: ROTAS_JORNADA.raiox,
  },
  {
    nome: 'Meu manual',
    descricao: 'Plano pessoal com prioridades de sobrevivência e direitos antes de poupar.',
    href: ROTAS_JORNADA.meuManual,
  },
  {
    nome: 'Progresso',
    descricao: 'Capítulos lidos e leitura em andamento, guardados só neste aparelho.',
    href: ROTAS_JORNADA.progresso,
  },
  {
    nome: 'Emergência',
    descricao: 'Canais oficiais e primeiro capítulo de socorro, sempre a um toque.',
    href: ROTAS_JORNADA.emergencia,
  },
  {
    nome: 'Privacidade',
    descricao: 'O que fica no aparelho, o que nunca é enviado e como apagar seus dados.',
    href: ROTAS_JORNADA.privacidade,
  },
]

export const MAPA_TELAS_APOIO_DEMO = [
  {
    nome: 'Sobre o projeto',
    descricao: 'O que é o Manual do BEM, princípios e aviso educativo.',
    href: ROTAS_JORNADA.sobre,
  },
  {
    nome: 'Dúvidas frequentes',
    descricao: 'Respostas curtas sobre Raio-X, privacidade, gratuidade e emergência.',
    href: ROTAS_JORNADA.duvidas,
  },
  {
    nome: 'Configurações',
    descricao: 'Aparência, dados guardados neste aparelho e opção de apagar tudo.',
    href: ROTAS_JORNADA.configuracoes,
  },
]
