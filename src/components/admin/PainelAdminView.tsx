import { DashboardView } from '@payloadcms/next/views'
import type { AdminViewServerProps } from 'payload'

import { garantirAcessoViewAdmin } from '@/lib/admin/acesso-view'

import { EstruturaViewAdmin } from './EstruturaViewAdmin'

export default async function PainelAdminView(props: AdminViewServerProps) {
  garantirAcessoViewAdmin(props, false)

  return (
    <EstruturaViewAdmin {...props} viewType="dashboard">
      <DashboardView {...props} viewType="dashboard" />
    </EstruturaViewAdmin>
  )
}
