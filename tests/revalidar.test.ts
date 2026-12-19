import { describe, expect, it, vi } from 'vitest'

import {
  revalidarConteudo,
  TIMEOUT_REVALIDACAO_MS,
  urlBaseParaRevalidacao,
} from '@/lib/revalidacao/revalidar'

function fetchFalso(status = 200) {
  return vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
    void url
    void init
    return new Response(JSON.stringify({ revalidado: status === 200 }), { status })
  })
}

describe('urlBaseParaRevalidacao', () => {
  it('prioriza SITE_URL e remove barra final', () => {
    expect(
      urlBaseParaRevalidacao({
        SITE_URL: 'https://manualdobem.com.br///',
        VERCEL_URL: 'preview.vercel.app',
      }),
    ).toBe('https://manualdobem.com.br')
  })

  it('usa VERCEL_URL com https em previews', () => {
    expect(urlBaseParaRevalidacao({ VERCEL_URL: 'manual-do-bem-abc.vercel.app' })).toBe(
      'https://manual-do-bem-abc.vercel.app',
    )
    expect(urlBaseParaRevalidacao({ VERCEL_URL: 'https://manual-do-bem-abc.vercel.app/' })).toBe(
      'https://manual-do-bem-abc.vercel.app',
    )
  })

  it('retorna null sem URL configurada', () => {
    expect(urlBaseParaRevalidacao({})).toBeNull()
  })
})

describe('revalidarConteudo', () => {
  const env = { SITE_URL: 'https://manualdobem.com.br', REVALIDATE_SECRET: 'segredo-interno' }

  it('faz POST autenticado para /revalidar com o evento', async () => {
    const fetchImpl = fetchFalso(200)
    const resultado = await revalidarConteudo('site', {
      env,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    })

    expect(resultado).toEqual({ solicitada: true, sucesso: true })
    expect(fetchImpl).toHaveBeenCalledTimes(1)
    const [url, init] = fetchImpl.mock.calls[0]
    expect(url).toBe('https://manualdobem.com.br/revalidar')
    expect(init?.method).toBe('POST')
    expect(init?.cache).toBe('no-store')
    expect(init?.headers).toMatchObject({
      'content-type': 'application/json',
      'x-revalidate-secret': 'segredo-interno',
    })
    expect(JSON.parse(String(init?.body))).toEqual({ evento: 'site' })
    expect(init?.signal).toBeInstanceOf(AbortSignal)
  })

  it('não chama a rede quando não há URL do site', async () => {
    const fetchImpl = fetchFalso(200)
    const resultado = await revalidarConteudo('midia', {
      env: {},
      fetchImpl: fetchImpl as unknown as typeof fetch,
    })
    expect(resultado).toEqual({ solicitada: false, sucesso: false, motivo: 'sem-url' })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('loga e desiste quando falta o segredo, sem vazar nada', async () => {
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {})
    const fetchImpl = fetchFalso(200)
    const resultado = await revalidarConteudo('site', {
      env: { SITE_URL: 'https://manualdobem.com.br' },
      fetchImpl: fetchImpl as unknown as typeof fetch,
    })
    expect(resultado).toEqual({ solicitada: false, sucesso: false, motivo: 'sem-segredo' })
    expect(fetchImpl).not.toHaveBeenCalled()
    expect(erro).toHaveBeenCalledOnce()
  })

  it('loga erro e não lança quando a resposta não é ok', async () => {
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {})
    const resultado = await revalidarConteudo('site', {
      env,
      fetchImpl: fetchFalso(500) as unknown as typeof fetch,
    })
    expect(resultado).toEqual({ solicitada: true, sucesso: false, motivo: 'resposta-nao-ok' })
    expect(erro).toHaveBeenCalledOnce()
    expect(String(erro.mock.calls[0][0])).not.toContain('segredo-interno')
  })

  it('loga erro e não lança quando a rede falha', async () => {
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {})
    const fetchImpl = vi.fn(async () => {
      throw new Error('ECONNREFUSED')
    })
    const resultado = await revalidarConteudo('site', {
      env,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    })
    expect(resultado).toEqual({ solicitada: true, sucesso: false, motivo: 'erro-de-rede' })
    expect(erro).toHaveBeenCalledOnce()
  })

  it('aborta após o timeout curto e apenas loga', async () => {
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {})
    const fetchImpl = vi.fn(
      (_url: string | URL | Request, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new DOMException('Tempo esgotado', 'AbortError'))
          })
        }),
    )

    const inicio = Date.now()
    const resultado = await revalidarConteudo('site', {
      env,
      fetchImpl: fetchImpl as unknown as typeof fetch,
      timeoutMs: 25,
    })
    const duracao = Date.now() - inicio

    expect(resultado).toEqual({ solicitada: true, sucesso: false, motivo: 'erro-de-rede' })
    expect(erro).toHaveBeenCalledOnce()
    expect(duracao).toBeLessThan(1500)
    expect(TIMEOUT_REVALIDACAO_MS).toBeLessThanOrEqual(5000)
  })
})
