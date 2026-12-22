import type { Metadata } from 'next'

/** Metadados comuns das telas públicas da jornada (conteúdo de demonstração). */
export function metadataJornada(titulo: string): Metadata {
  return {
    title: titulo,
    description:
      'Manual do BEM: educação socioeconômica e financeira com prioridades para o seu momento, sem promessas de enriquecimento.',
  }
}
