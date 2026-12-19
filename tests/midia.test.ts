import { describe, expect, it } from 'vitest'

import { Midia } from '@/collections/Midia'

type CampoComNome = { name: string; required?: boolean; validate?: (valor: unknown) => unknown }

const campoAlt = (Midia.fields as CampoComNome[]).find((campo) => campo.name === 'alt')
const campoLegenda = (Midia.fields as CampoComNome[]).find((campo) => campo.name === 'legenda')

describe('coleção Midia', () => {
  it('exige texto alternativo no schema', () => {
    expect(campoAlt?.required).toBe(true)
  })

  it('bloqueia alt vazio, só espaços ou ausente', () => {
    expect(campoAlt?.validate?.('')).not.toBe(true)
    expect(campoAlt?.validate?.('   ')).not.toBe(true)
    expect(campoAlt?.validate?.(null)).not.toBe(true)
    expect(campoAlt?.validate?.(undefined)).not.toBe(true)
  })

  it('aceita alt descritivo', () => {
    expect(campoAlt?.validate?.('Pessoa organizando contas em um caderno')).toBe(true)
  })

  it('define as três variantes finais de imagem em WebP e legenda opcional', () => {
    const upload = typeof Midia.upload === 'object' ? Midia.upload : undefined
    const imageSizes = upload?.imageSizes ?? []
    const nomes = imageSizes.map((tamanho) => tamanho.name)
    expect(nomes).toEqual(['miniatura', 'cartao', 'capa'])
    expect(imageSizes.every((tamanho) => tamanho.formatOptions?.format === 'webp')).toBe(true)
    expect(campoLegenda?.required).toBeFalsy()
  })
})
