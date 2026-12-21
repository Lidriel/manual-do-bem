import type { Metadata } from 'next'

/** Metadados comuns das telas de demonstração da jornada (fora de índice). */
export function metadataJornada(titulo: string): Metadata {
  return {
    title: `${titulo} · Jornada de demonstração`,
    description:
      'Tela de demonstração da jornada adaptativa do Manual do BEM, com dados fictícios.',
    robots: {
      index: false,
      follow: false,
    },
  }
}
