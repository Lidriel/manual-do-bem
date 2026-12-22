import { getNavGroups } from '@payloadcms/ui/shared'
import type { PayloadRequest, SanitizedPermissions, ServerProps } from 'payload'

import { eAdmin } from '@/lib/acesso'
import {
  inserirLaboratorioNoGrupo,
  type GrupoNavAdmin,
  type GrupoNavAdminRender,
} from '@/lib/admin/navegacao'

import { NavAdminClient } from './NavAdminClient'

type Props = {
  req?: PayloadRequest
} & ServerProps

const ITEM_LABORATORIO = {
  slug: 'laboratorio',
  type: 'custom' as const,
  label: 'Laboratório',
  href: '/laboratorio',
}

export default async function NavAdmin(props: Props) {
  const { i18n, payload, permissions, req, user, visibleEntities } = props

  if (!payload?.config || !i18n || !visibleEntities) {
    return null
  }

  const permissoes = (permissions ?? {}) as SanitizedPermissions
  const gruposPayload = getNavGroups(permissoes, visibleEntities, payload.config, i18n)

  const gruposBase: GrupoNavAdmin[] = gruposPayload.map((grupo) => ({
    label: grupo.label,
    entities: grupo.entities.map((entidade) => ({
      slug: entidade.slug,
      type: entidade.type,
      label: typeof entidade.label === 'string' ? entidade.label : entidade.slug,
    })),
  }))

  const usuarioAtual = req?.user ?? user
  const gruposFinais = eAdmin(usuarioAtual)
    ? inserirLaboratorioNoGrupo(gruposBase, ITEM_LABORATORIO)
    : gruposBase

  const adminRoute = payload.config.routes.admin.replace(/\/+$/, '')
  const grupos: GrupoNavAdminRender[] = gruposFinais.map((grupo) => ({
    label: grupo.label,
    itens: grupo.entities.map((entidade) => {
      if ('href' in entidade && typeof entidade.href === 'string') {
        return {
          id: `nav-${entidade.slug}`,
          label: entidade.label,
          href: entidade.href,
        }
      }

      const base = entidade.type === 'collections' ? 'collections' : 'globals'
      const id =
        entidade.type === 'collections' ? `nav-${entidade.slug}` : `nav-global-${entidade.slug}`
      return {
        id,
        label: entidade.label,
        href: `${adminRoute}/${base}/${entidade.slug}`,
      }
    }),
  }))

  return <NavAdminClient grupos={grupos} />
}
