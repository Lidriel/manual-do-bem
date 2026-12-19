import type { Access } from 'payload'
import { describe, expect, it } from 'vitest'

import { ConfiguracoesSite } from '@/globals/ConfiguracoesSite'

const chamar = async (regra: Access, user: unknown) =>
  regra({ req: { user } } as unknown as Parameters<Access>[0])

describe('global ConfiguracoesSite', () => {
  it('permite leitura pública', async () => {
    expect(ConfiguracoesSite.access?.read).toBeDefined()
    await expect(chamar(ConfiguracoesSite.access!.read as Access, null)).resolves.toBe(true)
  })

  it('permite alteração apenas para admin', async () => {
    const update = ConfiguracoesSite.access?.update as Access
    await expect(chamar(update, { papel: 'admin' })).resolves.toBe(true)
    await expect(chamar(update, { papel: 'editor' })).resolves.toBe(false)
    await expect(chamar(update, null)).resolves.toBe(false)
  })

  it('usa evento site (helper de revalidação) no hook afterChange', () => {
    expect(ConfiguracoesSite.hooks?.afterChange?.length).toBeGreaterThan(0)
    expect(ConfiguracoesSite.fields.map((campo) => ('name' in campo ? campo.name : ''))).toEqual([
      'nome',
      'descricaoCurta',
      'contato',
    ])
  })
})
