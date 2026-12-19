import { describe, expect, it } from 'vitest'

import { segredoConfere } from '@/lib/revalidacao/segredo'

describe('segredoConfere', () => {
  it('aceita segredos iguais', () => {
    expect(segredoConfere('um-segredo-longo-e-forte', 'um-segredo-longo-e-forte')).toBe(true)
  })

  it('rejeita segredos diferentes, inclusive de tamanhos diferentes', () => {
    expect(segredoConfere('curto', 'muito-mais-longo-que-o-outro')).toBe(false)
    expect(segredoConfere('segredo-a', 'segredo-b')).toBe(false)
    expect(segredoConfere('Segredo', 'segredo')).toBe(false)
  })

  it('rejeita valores ausentes ou vazios sem lançar erro', () => {
    expect(segredoConfere(null, 'segredo')).toBe(false)
    expect(segredoConfere(undefined, 'segredo')).toBe(false)
    expect(segredoConfere('', '')).toBe(false)
    expect(segredoConfere('segredo', '')).toBe(false)
    expect(segredoConfere('segredo', undefined)).toBe(false)
  })

  it('lida com caracteres unicode', () => {
    expect(segredoConfere('segredo-çãé-🔐', 'segredo-çãé-🔐')).toBe(true)
    expect(segredoConfere('segredo-çãé-🔐', 'segredo-çãé-🔓')).toBe(false)
  })
})
