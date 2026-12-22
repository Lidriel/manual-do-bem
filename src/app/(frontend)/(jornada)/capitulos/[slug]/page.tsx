import { notFound, redirect } from 'next/navigation'

import { getArtigoPublicoPorSlug } from '@/lib/conteudo/queries'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

type CapituloPageProps = {
  params: Promise<{ slug: string }>
}

// Compatibilidade: os artigos passaram a viver em /artigos/{id}; o slug segue estável para links antigos.
export const instant = false

export default async function JornadaCapituloPage({ params }: CapituloPageProps) {
  const { slug } = await params
  const artigo = await getArtigoPublicoPorSlug(slug)
  if (!artigo) notFound()

  redirect(ROTAS_JORNADA.artigo(artigo.id))
}
