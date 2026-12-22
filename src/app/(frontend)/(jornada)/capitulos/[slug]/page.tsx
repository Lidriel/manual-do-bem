import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { LeituraCapituloJornada } from '@/components/jornada/LeituraCapituloJornada'
import { CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'

import { metadataJornada } from '../../metadata'

type CapituloPageProps = {
  params: Promise<{ slug: string }>
}

// A rota depende de `params` do URL e é estática; não participa da validação de navegação instantânea.
export const instant = false

export function generateStaticParams() {
  return CAPITULOS_DEMO.map((capitulo) => ({ slug: capitulo.slug }))
}

export async function generateMetadata({ params }: CapituloPageProps): Promise<Metadata> {
  const { slug } = await params
  const capitulo = CAPITULOS_DEMO.find((item) => item.slug === slug)
  return metadataJornada(capitulo ? capitulo.titulo : 'Capítulo não encontrado')
}

export default async function JornadaCapituloPage({ params }: CapituloPageProps) {
  const { slug } = await params
  const capitulo = CAPITULOS_DEMO.find((item) => item.slug === slug)
  if (!capitulo) notFound()

  return <LeituraCapituloJornada capitulo={capitulo} />
}
