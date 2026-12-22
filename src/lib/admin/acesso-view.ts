import { notFound, redirect } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'

import { eAdmin } from '@/lib/acesso'

import { decidirAcessoViewAdmin } from './acesso-views'

type PropsDeAcesso = Pick<AdminViewServerProps, 'initPageResult' | 'user'> & {
  payload?: AdminViewServerProps['payload']
}

/**
 * Reconferência de sessão e papel no servidor para views administrativas
 * customizadas. O Payload trata essas rotas como públicas; a guarda fica aqui.
 */
export function garantirAcessoViewAdmin(props: PropsDeAcesso, apenasAdmin: boolean) {
  const usuario = props.initPageResult?.req?.user ?? props.user
  const decisao = decidirAcessoViewAdmin({
    autenticado: Boolean(usuario),
    admin: eAdmin(usuario),
    apenasAdmin,
  })

  const adminRoute = (props.payload?.config?.routes?.admin ?? '/admin').replace(/\/+$/, '')

  if (decisao === 'login') redirect(`${adminRoute}/login`)
  if (decisao === 'negado') notFound()

  return usuario
}
