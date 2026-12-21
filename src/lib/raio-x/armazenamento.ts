/**
 * Armazenamento local do Raio-X e do progresso (Fase 3).
 * Módulo puro: sem fs, sem Payload, sem variáveis de ambiente ou rede.
 * Regras invioláveis:
 * - nada sai do aparelho do leitor;
 * - só grava depois de consentimento explícito;
 * - estado é versionado e validado ao ler (JSON inválido vira estado vazio);
 * - nenhuma função lança erro: falha de armazenamento volta como estado vazio
 *   ou `false`.
 */

import {
  normalizarProgresso,
  progressoVazio,
  type ProgressoLeitura,
} from '@/lib/progresso/progresso'

import { normalizarPerfil, type Perfil } from './perfil'

export const CHAVE_ESTADO_LOCAL = 'manual-do-bem:estado'
export const VERSAO_ESTADO_LOCAL = 1

export type EstadoLocal = {
  versao: typeof VERSAO_ESTADO_LOCAL
  consentimento: boolean
  perfil: Perfil
  progresso: ProgressoLeitura
  atualizadoEm: string | null
}

/** Interface mínima do `localStorage`, injetável em testes e no fallback. */
export type StorageLike = {
  getItem(chave: string): string | null
  setItem(chave: string, valor: string): void
  removeItem(chave: string): void
}

export function estadoVazio(): EstadoLocal {
  return {
    versao: VERSAO_ESTADO_LOCAL,
    consentimento: false,
    perfil: {},
    progresso: progressoVazio(),
    atualizadoEm: null,
  }
}

function ehRegistro(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor)
}

/**
 * Valida um estado lido do armazenamento. Versão diferente ou formato
 * inválido volta ao estado vazio (sem consentimento).
 */
export function normalizarEstado(entrada: unknown): EstadoLocal {
  if (!ehRegistro(entrada)) return estadoVazio()
  if (entrada.versao !== VERSAO_ESTADO_LOCAL) return estadoVazio()

  const consentimento = entrada.consentimento === true
  if (!consentimento) return estadoVazio()

  return {
    versao: VERSAO_ESTADO_LOCAL,
    consentimento: true,
    perfil: normalizarPerfil(entrada.perfil),
    progresso: normalizarProgresso(entrada.progresso),
    atualizadoEm: typeof entrada.atualizadoEm === 'string' ? entrada.atualizadoEm : null,
  }
}

/**
 * Obtém o `localStorage` do navegador, quando disponível e acessível.
 * Em SSR, teste ou navegador com armazenamento bloqueado, retorna `null`.
 */
export function obterStorageLocal(): StorageLike | null {
  if (typeof window === 'undefined') return null
  try {
    const storage = window.localStorage
    if (!storage) return null
    return storage
  } catch {
    return null
  }
}

/** Lê o estado local. Nunca lança: qualquer problema vira estado vazio. */
export function lerEstadoLocal(storage: StorageLike | null): EstadoLocal {
  if (!storage) return estadoVazio()
  try {
    const bruto = storage.getItem(CHAVE_ESTADO_LOCAL)
    if (!bruto) return estadoVazio()
    return normalizarEstado(JSON.parse(bruto) as unknown)
  } catch {
    return estadoVazio()
  }
}

export type DadosParaGravar = {
  consentimento: boolean
  perfil: Perfil
  progresso: ProgressoLeitura
}

/**
 * Grava o estado somente com consentimento explícito. Retorna `true` quando
 * a gravação aconteceu. Falha de armazenamento (cota, bloqueio) retorna
 * `false` sem lançar; a sessão em memória continua funcionando.
 */
export function gravarEstadoLocal(
  storage: StorageLike | null,
  dados: DadosParaGravar,
  agora: () => string = () => new Date().toISOString(),
): boolean {
  if (!storage || dados.consentimento !== true) return false

  const estado: EstadoLocal = {
    versao: VERSAO_ESTADO_LOCAL,
    consentimento: true,
    perfil: normalizarPerfil(dados.perfil),
    progresso: normalizarProgresso(dados.progresso),
    atualizadoEm: agora(),
  }

  try {
    storage.setItem(CHAVE_ESTADO_LOCAL, JSON.stringify(estado))
    return true
  } catch {
    return false
  }
}

/** Apaga perfil e progresso do aparelho. Retorna `false` se não conseguiu. */
export function apagarEstadoLocal(storage: StorageLike | null): boolean {
  if (!storage) return false
  try {
    storage.removeItem(CHAVE_ESTADO_LOCAL)
    return true
  } catch {
    return false
  }
}

/** Armazenamento em memória simples, usado em testes e como referência. */
export function criarStorageMemoria(inicial: Record<string, string> = {}): StorageLike {
  const dados = new Map<string, string>(Object.entries(inicial))
  return {
    getItem: (chave) => dados.get(chave) ?? null,
    setItem: (chave, valor) => {
      dados.set(chave, valor)
    },
    removeItem: (chave) => {
      dados.delete(chave)
    },
  }
}
