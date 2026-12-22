import type { PapelUsuario } from '@/lib/acesso'
import type { ItemBarraLateral } from '@/lib/conteudo/tipos'

/** Atalhos administrativos exibidos na seção ADMIN da barra lateral (site e painel). */
export function itensAdminPorPapel(papel: PapelUsuario | null): ItemBarraLateral[] {
  if (papel === 'admin') {
    return [
      { rotulo: 'PAINEL administrativo', enfase: 'PAINEL', href: '/admin' },
      { rotulo: 'MÍDIAS do site', enfase: 'MÍDIAS', href: '/admin/collections/midia' },
      { rotulo: 'LABORATÓRIO visual', enfase: 'LABORATÓRIO', href: '/laboratorio' },
      {
        rotulo: 'CONFIGURAÇÕES do site',
        enfase: 'CONFIGURAÇÕES',
        href: '/admin/globals/configuracoes-site',
      },
      { rotulo: 'USUÁRIOS do painel', enfase: 'USUÁRIOS', href: '/admin/collections/usuarios' },
      { rotulo: 'SAIR do painel', enfase: 'SAIR', href: '/admin/logout' },
    ]
  }

  if (papel === 'editor') {
    return [
      { rotulo: 'PAINEL administrativo', enfase: 'PAINEL', href: '/admin' },
      { rotulo: 'SAIR do painel', enfase: 'SAIR', href: '/admin/logout' },
    ]
  }

  return []
}
