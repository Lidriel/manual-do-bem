/**
 * Rotas públicas da jornada adaptativa.
 * Módulo puro. As telas vivem na raiz do site (route group `(jornada)`).
 * Cada rota pública usa apenas a parte em maiúscula do rótulo da barra lateral.
 */

export const ROTAS_JORNADA = {
  inicio: '/',
  bemVindo: '/bem-vindo',
  raiox: '/raio-x',
  manual: '/manual',
  artigos: '/artigos',
  artigo: (id: number | string) => `/artigos/${id}`,
  progresso: '/progresso',
  ajuda: '/ajuda',
  privacidade: '/privacidade',
  sobre: '/sobre',
  duvidas: '/duvidas',
  configuracoes: '/configuracoes',
} as const

/** Decide a rota inicial: quem já fez o Raio-X vai para o manual; quem não fez, para BEM-VINDO. */
export function rotaInicial(temPerfil: boolean): string {
  return temPerfil ? ROTAS_JORNADA.manual : ROTAS_JORNADA.bemVindo
}
