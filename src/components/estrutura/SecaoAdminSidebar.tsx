import { obterPapel } from '@/lib/acesso'
import { itensAdminPorPapel } from '@/lib/admin/navegacao'
import { obterUsuarioAtual } from '@/lib/auth/sessao'

import { SecaoAdminNav } from './SecaoAdminNav'

export async function SecaoAdminSidebar() {
  const usuario = await obterUsuarioAtual()
  const itens = itensAdminPorPapel(obterPapel(usuario))
  if (itens.length === 0) return null

  return <SecaoAdminNav itens={itens} />
}
