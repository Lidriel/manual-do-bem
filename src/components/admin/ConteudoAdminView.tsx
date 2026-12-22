import { ListView } from '@payloadcms/next/views'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'

import { garantirAcessoViewAdmin } from '@/lib/admin/acesso-view'

import { EstruturaViewAdmin } from './EstruturaViewAdmin'

export default async function ConteudoAdminView(props: AdminViewServerProps) {
  garantirAcessoViewAdmin(props, false)

  const collectionConfig = props.payload.config.collections.find(
    (collection) => collection.slug === 'artigos',
  )
  if (!collectionConfig) notFound()

  const adminRoute = (props.payload.config.routes?.admin ?? '/admin').replace(/\/+$/, '')
  const initPageResult = { ...props.initPageResult, collectionConfig }

  return (
    <EstruturaViewAdmin {...props} collectionSlug="artigos" viewType="list">
      <div className="admin-atalhos" aria-label="Atalhos de conteúdo">
        <p className="admin-atalhos__texto">
          Edite os artigos do manual e as telas de apoio. Cada artigo tem um ID numérico que forma o
          link público <code>/artigos/ID</code>.
        </p>
        <nav aria-label="Outros conteúdos">
          <ul className="admin-atalhos__lista">
            <li>
              <Link href={`${adminRoute}/globals/ajuda`} prefetch={false}>
                Ajuda e emergência
              </Link>
            </li>
            <li>
              <Link href={`${adminRoute}/globals/sobre`} prefetch={false}>
                Sobre
              </Link>
            </li>
            <li>
              <Link href={`${adminRoute}/globals/duvidas`} prefetch={false}>
                Dúvidas
              </Link>
            </li>
            <li>
              <Link href={`${adminRoute}/collections/midia`} prefetch={false}>
                Biblioteca de imagens
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <ListView
        {...props}
        collectionSlug="artigos"
        viewType="list"
        enableRowSelections
        initPageResult={initPageResult}
      />
    </EstruturaViewAdmin>
  )
}
