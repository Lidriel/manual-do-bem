import { describe, expect, it } from 'vitest'

import { normalizarUrlImagem } from '@/lib/conteudo/urls'

describe('normalizarUrlImagem', () => {
  it('mantém URL pública do Vercel Blob', () => {
    const url = 'https://abc.public.blob.vercel-storage.com/x.webp'
    expect(normalizarUrlImagem(url, 'https://manualdobem.com.br')).toBe(url)
  })

  it('converte URL absoluta do próprio site em caminho relativo', () => {
    expect(
      normalizarUrlImagem(
        'https://manualdobem.com.br/api/midia/file/Manual%20do%20Bem2-1200x675.webp',
        'https://manualdobem.com.br',
      ),
    ).toBe('/api/midia/file/Manual%20do%20Bem2-1200x675.webp')
  })

  it('converte URL local do mesmo site em caminho relativo', () => {
    expect(
      normalizarUrlImagem('http://localhost:3000/api/midia/file/a.webp', 'http://localhost:3000'),
    ).toBe('/api/midia/file/a.webp')
  })

  it('mantém caminho relativo como está', () => {
    expect(normalizarUrlImagem('/api/midia/file/a.webp', 'https://manualdobem.com.br')).toBe(
      '/api/midia/file/a.webp',
    )
  })

  it('mantém URL de outro domínio', () => {
    const url = 'https://exemplo.org/imagem.webp'
    expect(normalizarUrlImagem(url, 'https://manualdobem.com.br')).toBe(url)
  })

  it('preserva query string ao normalizar', () => {
    expect(
      normalizarUrlImagem(
        'https://manualdobem.com.br/api/midia/file/a.webp?prefix=x',
        'https://manualdobem.com.br',
      ),
    ).toBe('/api/midia/file/a.webp?prefix=x')
  })
})
