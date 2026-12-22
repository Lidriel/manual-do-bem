/**
 * Rotas públicas da jornada adaptativa.
 * Módulo puro. As telas vivem na raiz do site (route group `(jornada)`).
 */

export const ROTAS_JORNADA = {
  inicio: '/',
  manual: '/manual',
  raiox: '/raio-x',
  meuManual: '/meu-manual',
  progresso: '/progresso',
  emergencia: '/emergencia',
  privacidade: '/privacidade',
  sobre: '/sobre',
  duvidas: '/duvidas',
  configuracoes: '/configuracoes',
  capitulos: '/capitulos',
  capitulo: (slug: string) => `/capitulos/${slug}`,
} as const
