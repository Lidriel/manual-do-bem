import { describe, expect, it } from 'vitest'

import { decidirAcessoLaboratorio } from '@/lib/laboratorio/acesso'

describe('decidirAcessoLaboratorio', () => {
  it('mantém o laboratório indisponível em produção, mesmo para admin', () => {
    expect(decidirAcessoLaboratorio({ disponivel: false, autenticado: true, admin: true })).toBe(
      'indisponivel',
    )
    expect(decidirAcessoLaboratorio({ disponivel: false, autenticado: false, admin: false })).toBe(
      'indisponivel',
    )
  })

  it('manda visitante sem sessão para o login', () => {
    expect(decidirAcessoLaboratorio({ disponivel: true, autenticado: false, admin: false })).toBe(
      'login',
    )
  })

  it('nega o laboratório para quem está logado sem ser admin', () => {
    expect(decidirAcessoLaboratorio({ disponivel: true, autenticado: true, admin: false })).toBe(
      'negado',
    )
  })

  it('libera o laboratório apenas para admin autenticado', () => {
    expect(decidirAcessoLaboratorio({ disponivel: true, autenticado: true, admin: true })).toBe(
      'permitido',
    )
  })
})
