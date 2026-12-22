import type { AdminViewServerProps } from 'payload'

import { garantirAcessoViewAdmin } from '@/lib/admin/acesso-view'

import { EstruturaViewAdmin } from './EstruturaViewAdmin'
import { LaboratorioAdmin } from './LaboratorioAdmin'

export default async function LaboratorioAdminView(props: AdminViewServerProps) {
  garantirAcessoViewAdmin(props, true)

  return (
    <EstruturaViewAdmin {...props} viewType="laboratorio">
      <LaboratorioAdmin />
    </EstruturaViewAdmin>
  )
}
