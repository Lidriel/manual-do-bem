/**
 * Progresso de leitura do leitor (Fase 3).
 * Módulo puro: sem fs, sem Payload, sem variáveis de ambiente ou rede.
 * Fica somente no aparelho, dentro do mesmo estado local versionado do Raio-X.
 */

export type ProgressoLeitura = {
  lidos: string[]
  ultimoCapitulo?: string
}

export function progressoVazio(): ProgressoLeitura {
  return { lidos: [] }
}

function slugValido(valor: unknown): valor is string {
  return typeof valor === 'string' && valor.trim().length > 0
}

/** Valida um progresso vindo de qualquer fonte; descarta lixo sem quebrar. */
export function normalizarProgresso(entrada: unknown): ProgressoLeitura {
  if (typeof entrada !== 'object' || entrada === null || Array.isArray(entrada)) {
    return progressoVazio()
  }

  const bruto = entrada as Record<string, unknown>
  const lidos = Array.isArray(bruto.lidos)
    ? Array.from(new Set(bruto.lidos.filter(slugValido)))
    : []

  const progresso: ProgressoLeitura = { lidos }
  if (slugValido(bruto.ultimoCapitulo)) {
    progresso.ultimoCapitulo = bruto.ultimoCapitulo
  }
  return progresso
}

export function capituloLido(progresso: ProgressoLeitura, slug: string): boolean {
  return progresso.lidos.includes(slug)
}

export function marcarComoLido(progresso: ProgressoLeitura, slug: string): ProgressoLeitura {
  if (!slugValido(slug)) return progresso
  if (progresso.lidos.includes(slug)) return progresso
  return { ...progresso, lidos: [...progresso.lidos, slug] }
}

export function registrarUltimoCapitulo(
  progresso: ProgressoLeitura,
  slug: string,
): ProgressoLeitura {
  if (!slugValido(slug)) return progresso
  if (progresso.ultimoCapitulo === slug) return progresso
  return { ...progresso, ultimoCapitulo: slug }
}

/** Marca o capítulo como lido e o registra como último capítulo aberto. */
export function registrarLeitura(progresso: ProgressoLeitura, slug: string): ProgressoLeitura {
  return marcarComoLido(registrarUltimoCapitulo(progresso, slug), slug)
}

export function limparProgresso(): ProgressoLeitura {
  return progressoVazio()
}
