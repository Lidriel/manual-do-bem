import { AccountView } from '@payloadcms/next/views'
import type { AdminViewServerProps } from 'payload'

import { garantirAcessoViewAdmin } from '@/lib/admin/acesso-view'

import { EstruturaViewAdmin } from './EstruturaViewAdmin'

export default async function ContaAdminView(props: AdminViewServerProps) {
  garantirAcessoViewAdmin(props, false)

  return (
    <EstruturaViewAdmin {...props} viewType="account">
      <AccountView {...props} />
    </EstruturaViewAdmin>
  )
}
