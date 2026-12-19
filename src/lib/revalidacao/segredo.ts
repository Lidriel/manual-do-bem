import { createHash, timingSafeEqual } from 'node:crypto'

/**
 * Compara o segredo recebido com o esperado em tempo constante.
 *
 * Os dois valores passam por SHA-256 antes do `timingSafeEqual`, o que
 * normaliza o tamanho dos buffers e evita vazar o comprimento do segredo.
 */
export function segredoConfere(
  recebido: string | null | undefined,
  esperado: string | null | undefined,
): boolean {
  if (!recebido || !esperado) return false

  const hashRecebido = createHash('sha256').update(recebido, 'utf8').digest()
  const hashEsperado = createHash('sha256').update(esperado, 'utf8').digest()

  return timingSafeEqual(hashRecebido, hashEsperado)
}
