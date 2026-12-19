import type { Access } from 'payload'
import { describe, expect, it } from 'vitest'

import {
  acessoAdmin,
  acessoLeituraUsuario,
  acessoPublico,
  acessoStaff,
  eAdmin,
  eStaff,
  negarAcesso,
  obterPapel,
} from '@/lib/acesso'

const chamar = async (regra: Access, user: unknown) =>
  regra({ req: { user } } as unknown as Parameters<Access>[0])

describe('helpers de acesso', () => {
  it('reconhece papéis válidos e ignora valores desconhecidos', () => {
    expect(obterPapel({ papel: 'admin' })).toBe('admin')
    expect(obterPapel({ papel: 'editor' })).toBe('editor')
    expect(obterPapel({ papel: 'super' })).toBeNull()
    expect(obterPapel(null)).toBeNull()
    expect(obterPapel('texto')).toBeNull()
  })

  it('diferencia admin de editor', () => {
    expect(eAdmin({ papel: 'admin' })).toBe(true)
    expect(eAdmin({ papel: 'editor' })).toBe(false)
    expect(eStaff({ papel: 'admin' })).toBe(true)
    expect(eStaff({ papel: 'editor' })).toBe(true)
    expect(eStaff(null)).toBe(false)
  })

  it('aplica as regras básicas por papel', async () => {
    await expect(chamar(acessoAdmin, { papel: 'admin' })).resolves.toBe(true)
    await expect(chamar(acessoAdmin, { papel: 'editor' })).resolves.toBe(false)
    await expect(chamar(acessoStaff, { papel: 'editor' })).resolves.toBe(true)
    await expect(chamar(acessoStaff, null)).resolves.toBe(false)
    await expect(chamar(acessoPublico, null)).resolves.toBe(true)
    await expect(chamar(negarAcesso, { papel: 'admin' })).resolves.toBe(false)
  })

  it('editor só enxerga o próprio usuário; admin enxerga todos', async () => {
    await expect(chamar(acessoLeituraUsuario, { papel: 'admin', id: 1 })).resolves.toBe(true)
    await expect(chamar(acessoLeituraUsuario, { papel: 'editor', id: 7 })).resolves.toEqual({
      id: { equals: 7 },
    })
    await expect(chamar(acessoLeituraUsuario, null)).resolves.toBe(false)
  })
})
