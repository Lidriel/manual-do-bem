/**
 * Decisão pura de acesso às views administrativas customizadas.
 * O Payload considera views customizadas rotas públicas; cada view precisa
 * reconferir sessão e papel no servidor antes de renderizar.
 */

export type ResultadoAcessoViewAdmin = 'login' | 'negado' | 'permitido'

export type DadosAcessoViewAdmin = {
  autenticado: boolean
  admin: boolean
  apenasAdmin?: boolean
}

export function decidirAcessoViewAdmin({
  autenticado,
  admin,
  apenasAdmin = false,
}: DadosAcessoViewAdmin): ResultadoAcessoViewAdmin {
  if (!autenticado) return 'login'
  if (apenasAdmin && !admin) return 'negado'
  return 'permitido'
}
