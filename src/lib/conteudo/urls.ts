/**
 * Helpers puros de URL para imagens de mídia.
 *
 * O Payload pode gerar URLs absolutas do próprio site (ex.:
 * `https://manualdobem.com.br/api/midia/file/foo.webp`). O `next/image` trata URL
 * absoluta como remota e só aceita `localPatterns` para caminhos relativos, então
 * URLs do mesmo site viram caminho relativo. URLs do Vercel Blob e de outros
 * domínios seguem como estão.
 */

function origem(valor: string | undefined, assumirHttps = false): string | null {
  const bruto = valor?.trim()
  if (!bruto) return null
  const comProtocolo =
    assumirHttps && !/^[a-z][a-z\d+.-]*:\/\//i.test(bruto) ? `https://${bruto}` : bruto
  try {
    return new URL(comProtocolo).origin
  } catch {
    return null
  }
}

export function normalizarUrlImagem(url: string, siteUrl?: string): string {
  if (!/^[a-z][a-z\d+.-]*:\/\//i.test(url)) return url

  let alvo: URL
  try {
    alvo = new URL(url)
  } catch {
    return url
  }

  const origens = new Set<string>()
  if (siteUrl !== undefined) {
    const doSite = origem(siteUrl)
    if (doSite) origens.add(doSite)
  } else {
    const doSite = origem(process.env.SITE_URL)
    if (doSite) origens.add(doSite)
    const daVercel = origem(process.env.VERCEL_URL, true)
    if (daVercel) origens.add(daVercel)
  }

  if (origens.has(alvo.origin)) return `${alvo.pathname}${alvo.search}`
  return url
}
