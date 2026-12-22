import type { PapelUsuario } from '@/lib/acesso'
import type { ItemBarraLateral } from '@/lib/conteudo/tipos'

const ROTAS_CONTEUDO_NATIVAS = [
  '/admin/collections/artigos',
  '/admin/collections/midia',
  '/admin/globals/ajuda',
  '/admin/globals/sobre',
  '/admin/globals/duvidas',
]

const ROTAS_USUARIOS_NATIVAS = ['/admin/collections/usuarios']

/** Atalhos administrativos exibidos na seção ADMIN da barra lateral (site e painel). */
export function itensAdminPorPapel(papel: PapelUsuario | null): ItemBarraLateral[] {
  if (papel === 'admin') {
    return [
      { rotulo: 'PAINEL administrativo', enfase: 'PAINEL', href: '/admin/painel' },
      {
        rotulo: 'CONTEÚDOS adaptativos',
        enfase: 'CONTEÚDOS',
        href: '/admin/conteudo',
        tambemAtivoEm: ROTAS_CONTEUDO_NATIVAS,
      },
      {
        rotulo: 'LABORATÓRIO de design',
        enfase: 'LABORATÓRIO',
        href: '/admin/laboratorio',
      },
      {
        rotulo: 'painel de USUÁRIOS',
        enfase: 'USUÁRIOS',
        href: '/admin/usuarios',
        tambemAtivoEm: ROTAS_USUARIOS_NATIVAS,
      },
      { rotulo: 'INSTRUÇÕES administrativas', enfase: 'INSTRUÇÕES', href: '/admin/instrucoes' },
      { rotulo: 'SAIR', enfase: 'SAIR', href: '/admin/sair' },
    ]
  }

  if (papel === 'editor') {
    return [
      { rotulo: 'PAINEL administrativo', enfase: 'PAINEL', href: '/admin/painel' },
      { rotulo: 'SAIR', enfase: 'SAIR', href: '/admin/sair' },
    ]
  }

  return []
}
