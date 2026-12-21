import type { CanalEmergencia, ItemNavegacao, OpcaoRaioX } from '@/lib/conteudo/tipos'

/**
 * Dados fictícios do laboratório. Nunca usar como orientação real.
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
