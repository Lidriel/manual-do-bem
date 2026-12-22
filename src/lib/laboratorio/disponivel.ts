/**
 * O laboratório visual é uma ferramenta de trabalho: fica disponível em
 * desenvolvimento e preview, mas nunca no site público de produção.
 */
export function laboratorioDisponivel(appEnv: string | undefined): boolean {
  return appEnv?.trim() !== 'prod'
}
