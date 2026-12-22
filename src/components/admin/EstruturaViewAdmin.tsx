import { DefaultTemplate } from '@payloadcms/next/templates'
import type { AdminViewServerProps } from 'payload'
import type { ReactNode } from 'react'

type Props = AdminViewServerProps & {
  children: ReactNode
  collectionSlug?: string
}

/**
 * Envolve uma view administrativa customizada no template padrão do Payload
 * (barra lateral do site + cabeçalho do admin). Views com `path` próprio não
 * recebem esse template automaticamente pelo RootPage.
 */
export function EstruturaViewAdmin({
  children,
  collectionSlug,
  initPageResult,
  i18n,
  params,
  payload,
  searchParams,
  user,
  viewActions,
  viewType,
}: Props) {
  return (
    <DefaultTemplate
      collectionSlug={collectionSlug}
      i18n={i18n}
      locale={initPageResult?.locale}
      params={params}
      payload={payload}
      permissions={initPageResult?.permissions}
      req={initPageResult?.req}
      searchParams={searchParams}
      user={user}
      viewActions={viewActions}
      viewType={viewType}
      visibleEntities={initPageResult?.visibleEntities ?? { collections: [], globals: [] }}
    >
      {children}
    </DefaultTemplate>
  )
}
