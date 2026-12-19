import type { Access } from 'payload'

export type PapelUsuario = 'admin' | 'editor'

type UsuarioComPapel = {
  id?: number | string
  papel?: unknown
}

function comoUsuario(usuario: unknown): UsuarioComPapel | null {
  if (typeof usuario === 'object' && usuario !== null) {
    return usuario as UsuarioComPapel
  }
  return null
}

export function obterPapel(usuario: unknown): PapelUsuario | null {
  const papel = comoUsuario(usuario)?.papel
  return papel === 'admin' || papel === 'editor' ? papel : null
}

export function eAdmin(usuario: unknown): boolean {
  return obterPapel(usuario) === 'admin'
}

export function eStaff(usuario: unknown): boolean {
  const papel = obterPapel(usuario)
  return papel === 'admin' || papel === 'editor'
}

/** Acesso total de leitura/escrita apenas para administradores. */
export const acessoAdmin: Access = ({ req: { user } }) => eAdmin(user)

/** Acesso de escrita/leitura administrativa para administradores e editores. */
export const acessoStaff: Access = ({ req: { user } }) => eStaff(user)

/** Leitura pública (conteúdo publicado, mídia, configurações). */
export const acessoPublico: Access = () => true

/** Nega qualquer operação (usado para fechar criação/remoção pelo admin). */
export const negarAcesso: Access = () => false

/**
 * Staff enxerga apenas o próprio usuário; admin enxerga todos.
 * Usado na coleção Usuarios para evitar que um editor liste contas alheias.
 */
export const acessoLeituraUsuario: Access = ({ req: { user } }) => {
  if (eAdmin(user)) return true
  if (eStaff(user)) {
    const id = comoUsuario(user)?.id
    if (id !== undefined) return { id: { equals: id } }
  }
  return false
}
