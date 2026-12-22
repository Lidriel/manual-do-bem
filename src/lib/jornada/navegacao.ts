import type { ItemNavegacao, SecaoBarraLateral } from '@/lib/conteudo/tipos'

import { ROTAS_JORNADA } from './rotas'

/**
 * Navegação principal pública da jornada.
 * Compartilhada entre o site e o painel /admin para manter a barra lateral intacta.
 */
export const SECOES_NAVEGACAO_JORNADA: SecaoBarraLateral[] = [
  {
    itens: [
      { rotulo: 'BEM-VINDO', enfase: 'BEM-VINDO', href: ROTAS_JORNADA.inicio },
      { rotulo: 'RAIO-X financeiro', enfase: 'RAIO-X', href: ROTAS_JORNADA.raiox },
    ],
  },
  {
    itens: [
      { rotulo: 'seu MANUAL', enfase: 'MANUAL', href: ROTAS_JORNADA.meuManual },
      {
        rotulo: 'todos os ARTIGOS',
        enfase: 'ARTIGOS',
        href: ROTAS_JORNADA.manual,
        tambemAtivoEm: [ROTAS_JORNADA.capitulos],
      },
      { rotulo: 'canais de AJUDA', enfase: 'AJUDA', href: ROTAS_JORNADA.emergencia },
    ],
  },
  {
    itens: [
      { rotulo: 'SOBRE o projeto', enfase: 'SOBRE', href: ROTAS_JORNADA.sobre },
      { rotulo: 'DÚVIDAS frequentes', enfase: 'DÚVIDAS', href: ROTAS_JORNADA.duvidas },
    ],
  },
  {
    itens: [
      {
        rotulo: 'CONFIGURAÇÕES',
        enfase: 'CONFIGURAÇÕES',
        href: ROTAS_JORNADA.configuracoes,
        tambemAtivoEm: [ROTAS_JORNADA.privacidade, ROTAS_JORNADA.progresso],
      },
    ],
  },
]

export const RODAPE_JORNADA: ItemNavegacao[] = [
  { rotulo: 'Progresso', href: ROTAS_JORNADA.progresso },
  { rotulo: 'Privacidade', href: ROTAS_JORNADA.privacidade },
]
