export type DecisaoAcessoLaboratorio = 'indisponivel' | 'login' | 'negado' | 'permitido'

export type EstadoAcessoLaboratorio = {
  disponivel: boolean
  autenticado: boolean
  admin: boolean
}

/** Regra pura de acesso à vitrine do laboratório. */
export function decidirAcessoLaboratorio({
  disponivel,
  autenticado,
  admin,
}: EstadoAcessoLaboratorio): DecisaoAcessoLaboratorio {
  if (!disponivel) return 'indisponivel'
  if (!autenticado) return 'login'
  if (!admin) return 'negado'
  return 'permitido'
}
