import { describe, expect, it } from 'vitest'

import { laboratorioDisponivel } from '@/lib/laboratorio/disponivel'

describe('laboratorioDisponivel', () => {
  it('desabilita o laboratório em produção', () => {
    expect(laboratorioDisponivel('prod')).toBe(false)
    expect(laboratorioDisponivel(' prod ')).toBe(false)
  })

  it('habilita o laboratório fora de produção', () => {
    expect(laboratorioDisponivel('dev')).toBe(true)
    expect(laboratorioDisponivel('preview')).toBe(true)
    expect(laboratorioDisponivel('ci')).toBe(true)
    expect(laboratorioDisponivel(undefined)).toBe(true)
  })
})
