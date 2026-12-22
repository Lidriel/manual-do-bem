import type { CanalEmergencia, ItemNavegacao, OpcaoRaioX } from '@/lib/conteudo/tipos'

/**
 * Dados fictícios da jornada de demonstração. Nunca usar como orientação real.
 */

export const CANAIS_EMERGENCIA_DEMO: CanalEmergencia[] = [
  {
    nome: 'Canal de demonstração A',
    contato: '000 (fictício)',
    descricao: 'Exemplo de canal para testar o alerta de emergência.',
  },
  {
    nome: 'Canal de demonstração B',
    contato: '000 (fictício)',
    descricao: 'Os contatos reais serão cadastrados no CMS na Fase 5.',
  },
]

export const CONTEUDO_EMERGENCIA_DEMO = {
  titulo: 'Precisa de ajuda agora?',
  texto:
    'Se há risco de fome, de perder a moradia, de violência ou de saúde, a ajuda vem antes de qualquer conta. Esta página é uma demonstração com canais fictícios: na versão real, os contatos oficiais virão do CMS.',
  nota: 'Demonstração — canais fictícios. Em uma emergência real, procure os serviços oficiais da sua cidade.',
  primeirosPassos: [
    'Se houver risco de vida, procure atendimento de emergência ou a delegacia mais próxima.',
    'Se faltar comida ou houver risco de perder a moradia, procure o CRAS da sua cidade.',
    'Se sofrer ameaça ou cobrança abusiva, procure a Defensoria Pública e guarde provas.',
    'Avise uma pessoa de confiança onde você está e peça para acompanhar você.',
  ],
  lembretes: [
    'Você não precisa enfrentar isso sozinho(a).',
    'Dívidas e contas podem esperar depois que a segurança estiver garantida.',
    'Seus dados do Raio-X não são enviados para nenhum serviço: mostre esta tela a quem for ajudar.',
  ],
}

export const NAVEGACAO_DEMO: ItemNavegacao[] = [
  { rotulo: 'Mapa', href: '#mapa' },
  { rotulo: 'Direção', href: '#direcao' },
  { rotulo: 'Componentes', href: '#componentes' },
  { rotulo: 'Raio-X', href: '#raio-x' },
]

export const PERGUNTA_RAIO_X_DEMO = {
  titulo: 'O que mais aperta o seu mês hoje?',
  descricao: 'Pergunta fictícia para validar os campos de seleção do Raio-X.',
  opcoes: [
    {
      valor: 'contas-essenciais',
      titulo: 'Contas essenciais',
      descricao: 'Moradia, comida, água, luz ou transporte.',
    },
    {
      valor: 'dividas',
      titulo: 'Dívidas e juros',
      descricao: 'Parcelas, cartão, empréstimos ou contas atrasadas.',
    },
    {
      valor: 'renda',
      titulo: 'Renda instável',
      descricao: 'Quando o que entra muda muito de um mês para o outro.',
    },
  ] satisfies OpcaoRaioX[],
}
