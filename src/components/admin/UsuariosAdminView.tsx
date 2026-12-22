import { ListView } from '@payloadcms/next/views'
import { notFound } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'

import { garantirAcessoViewAdmin } from '@/lib/admin/acesso-view'

import { EstruturaViewAdmin } from './EstruturaViewAdmin'

export default async function UsuariosAdminView(props: AdminViewServerProps) {
  garantirAcessoViewAdmin(props, true)

  const collectionConfig = props.payload.config.collections.find(
    (collection) => collection.slug === 'usuarios',
  )
  if (!collectionConfig) notFound()

  const initPageResult = { ...props.initPageResult, collectionConfig }

  return (
    <EstruturaViewAdmin {...props} collectionSlug="usuarios" viewType="list">
      <ListView
        {...props}
        collectionSlug="usuarios"
        viewType="list"
        enableRowSelections
        initPageResult={initPageResult}
      />
    </EstruturaViewAdmin>
  )
}
