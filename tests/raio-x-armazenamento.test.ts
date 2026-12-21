import { describe, expect, it } from 'vitest'

import {
  CHAVE_ESTADO_LOCAL,
  VERSAO_ESTADO_LOCAL,
  apagarEstadoLocal,
  criarStorageMemoria,
  estadoVazio,
  gravarEstadoLocal,
  lerEstadoLocal,
  normalizarEstado,
  type StorageLike,
} from '@/lib/raio-x/armazenamento'
import {
  capituloLido,
  marcarComoLido,
  normalizarProgresso,
  registrarLeitura,
  registrarUltimoCapitulo,
} from '@/lib/progresso/progresso'

const AGORA = () => '2026-12-21T12:00:00.000Z'

describe('progresso de leitura', () => {
  it('marca lido, registra último capítulo e não duplica', () => {
    let progresso = normalizarProgresso(null)
    progresso = registrarLeitura(progresso, 'orcamento')
    progresso = marcarComoLido(progresso, 'orcamento')
    progresso = registrarUltimoCapitulo(progresso, 'direitos-basicos')

    expect(progresso).toEqual({
      lidos: ['orcamento'],
      ultimoCapitulo: 'direitos-basicos',
    })
    expect(capituloLido(progresso, 'orcamento')).toBe(true)
    expect(capituloLido(progresso, 'outro')).toBe(false)
  })

  it('descarta lixo na normalização', () => {
    expect(normalizarProgresso({ lidos: ['a', '', 3, 'a'], ultimoCapitulo: 7 })).toEqual({
      lidos: ['a'],
    })
    expect(normalizarProgresso('quebrado')).toEqual({ lidos: [] })
  })
})

describe('armazenamento local versionado', () => {
  it('só grava com consentimento explícito', () => {
    const storage = criarStorageMemoria()

    expect(
      gravarEstadoLocal(
        storage,
        { consentimento: false, perfil: { filhos: 'um' }, progresso: { lidos: [] } },
        AGORA,
      ),
    ).toBe(false)
    expect(storage.getItem(CHAVE_ESTADO_LOCAL)).toBeNull()

    expect(
      gravarEstadoLocal(
        storage,
        { consentimento: true, perfil: { filhos: 'um' }, progresso: { lidos: ['orcamento'] } },
        AGORA,
      ),
    ).toBe(true)

    const lido = lerEstadoLocal(storage)
    expect(lido).toEqual({
      versao: VERSAO_ESTADO_LOCAL,
      consentimento: true,
      perfil: { filhos: 'um' },
      progresso: { lidos: ['orcamento'] },
      atualizadoEm: AGORA(),
    })
  })

  it('grava perfil normalizado (sem campos inválidos)', () => {
    const storage = criarStorageMemoria()
    gravarEstadoLocal(
      storage,
      {
        consentimento: true,
        perfil: { regiao: 'interior', lixo: 'x' } as never,
        progresso: { lidos: ['a', 'a'] },
      },
      AGORA,
    )
    expect(lerEstadoLocal(storage).perfil).toEqual({ regiao: 'interior' })
    expect(lerEstadoLocal(storage).progresso).toEqual({ lidos: ['a'] })
  })

  it('JSON inválido, versão antiga ou sem consentimento voltam ao estado vazio', () => {
    const storage = criarStorageMemoria({
      [CHAVE_ESTADO_LOCAL]: '{não é json',
    })
    expect(lerEstadoLocal(storage)).toEqual(estadoVazio())

    expect(normalizarEstado({ versao: 99, consentimento: true, perfil: { filhos: 'um' } })).toEqual(
      estadoVazio(),
    )
    expect(normalizarEstado({ versao: VERSAO_ESTADO_LOCAL, consentimento: false })).toEqual(
      estadoVazio(),
    )
    expect(
      normalizarEstado({ versao: VERSAO_ESTADO_LOCAL, consentimento: true, perfil: 'x' }),
    ).toEqual({
      ...estadoVazio(),
      consentimento: true,
    })
  })

  it('falha do armazenamento não lança e retorna estado seguro', () => {
    const quebrado: StorageLike = {
      getItem: () => {
        throw new Error('bloqueado')
      },
      setItem: () => {
        throw new Error('cota')
      },
      removeItem: () => {
        throw new Error('bloqueado')
      },
    }

    expect(lerEstadoLocal(quebrado)).toEqual(estadoVazio())
    expect(
      gravarEstadoLocal(
        quebrado,
        { consentimento: true, perfil: {}, progresso: { lidos: [] } },
        AGORA,
      ),
    ).toBe(false)
    expect(apagarEstadoLocal(quebrado)).toBe(false)
    expect(lerEstadoLocal(null)).toEqual(estadoVazio())
  })

  it('apagar tudo remove perfil e progresso do aparelho', () => {
    const storage = criarStorageMemoria()
    gravarEstadoLocal(
      storage,
      { consentimento: true, perfil: { filhos: 'um' }, progresso: { lidos: ['a'] } },
      AGORA,
    )
    expect(storage.getItem(CHAVE_ESTADO_LOCAL)).not.toBeNull()

    expect(apagarEstadoLocal(storage)).toBe(true)
    expect(storage.getItem(CHAVE_ESTADO_LOCAL)).toBeNull()
    expect(lerEstadoLocal(storage)).toEqual(estadoVazio())
  })
})
