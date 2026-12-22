import type { PapelUsuario } from '@/lib/acesso'
import type { ItemBarraLateral } from '@/lib/conteudo/tipos'

/** Atalhos administrativos exibidos na sidebar pública quando há sessão. */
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

export type EntidadeNavAdmin = {
  slug: string
  type: string
  label: string
}

export type GrupoNavAdmin = {
  label: string
  entities: EntidadeNavAdmin[]
}

export type ItemNavAdminCustom = {
  slug: string
  type: 'custom'
  label: string
  href: string
}

export type EntidadeNavAdminFinal = EntidadeNavAdmin | ItemNavAdminCustom

export type GrupoNavAdminFinal = {
  label: string
  entities: EntidadeNavAdminFinal[]
}

/** Estrutura pronta para renderização na barra lateral do painel. */
export type ItemNavAdminRender = {
  id: string
  label: string
  href: string
}

export type GrupoNavAdminRender = {
  label: string
  itens: ItemNavAdminRender[]
}

/**
 * Insere um item custom em um grupo do Payload logo após a entidade indicada.
 * Se o grupo ou a âncora não existirem, adiciona o item ao final do grupo
 * (criando o grupo, se necessário) para nunca esconder o atalho.
 */
export function inserirLaboratorioNoGrupo(
  grupos: GrupoNavAdmin[],
  item: ItemNavAdminCustom,
  opcoes: { grupo?: string; aposSlug?: string } = {},
): GrupoNavAdminFinal[] {
  const nomeGrupo = opcoes.grupo ?? 'Conteúdo'
  const aposSlug = opcoes.aposSlug ?? 'midia'
  const normalizar = (valor: string) =>
    valor
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase()

  // O Payload pode devolver o rótulo do grupo traduzido. Por isso procuramos
  // primeiro pelo nome normalizado e, se não achar, pelo grupo que contém a âncora.
  let indiceGrupo = grupos.findIndex((grupo) => normalizar(grupo.label) === normalizar(nomeGrupo))
  if (indiceGrupo === -1) {
    indiceGrupo = grupos.findIndex((grupo) =>
      grupo.entities.some((entidade) => entidade.slug === aposSlug),
    )
  }

  if (indiceGrupo === -1) {
    return [...grupos, { label: nomeGrupo, entities: [item] }]
  }

  return grupos.map((grupo, indice) => {
    if (indice !== indiceGrupo) return grupo

    const indiceAncora = grupo.entities.findIndex((entidade) => entidade.slug === aposSlug)
    if (indiceAncora === -1) {
      return { ...grupo, entities: [...grupo.entities, item] }
    }

    const entities: EntidadeNavAdminFinal[] = [
      ...grupo.entities.slice(0, indiceAncora + 1),
      item,
      ...grupo.entities.slice(indiceAncora + 1),
    ]
    return { ...grupo, entities }
  })
}
