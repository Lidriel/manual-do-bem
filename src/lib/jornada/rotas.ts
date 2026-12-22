/**
 * Rotas da jornada de demonstração no laboratório (Fase 3).
 * Módulo puro. Quando as telas forem promovidas na Fase 4, estes caminhos
 * passam a apontar para as rotas públicas equivalentes (/manual, /raio-x...).
 */

export const BASE_JORNADA = '/laboratorio/jornada'

export const ROTAS_JORNADA = {
  inicio: BASE_JORNADA,
  manual: `${BASE_JORNADA}/manual`,
  raiox: `${BASE_JORNADA}/raio-x`,
  meuManual: `${BASE_JORNADA}/meu-manual`,
  progresso: `${BASE_JORNADA}/progresso`,
  emergencia: `${BASE_JORNADA}/emergencia`,
  privacidade: `${BASE_JORNADA}/privacidade`,
  sobre: `${BASE_JORNADA}/sobre`,
  duvidas: `${BASE_JORNADA}/duvidas`,
  configuracoes: `${BASE_JORNADA}/configuracoes`,
  capitulos: `${BASE_JORNADA}/capitulos`,
  capitulo: (slug: string) => `${BASE_JORNADA}/capitulos/${slug}`,
} as const
