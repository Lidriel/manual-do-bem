import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { LeituraCapituloJornada } from '@/components/jornada/LeituraCapituloJornada'
import { getArtigoPublicoPorId, getArtigosPublicos } from '@/lib/conteudo/queries'

import { metadataJornada } from '../../metadata'

type ArtigoPageProps = {
  params: Promise<{ id: string }>
}

// A rota depende de `params` do URL e é estática; não participa da validação de navegação instantânea.
export const instant = false

function lerId(texto: string): number | null {
  if (!/^\d+$/.test(texto)) return null
  const id = Number(texto)
  return Number.isSafeInteger(id) && id > 0 ? id : null
}

export async function generateStaticParams() {
  const artigos = await getArtigosPublicos()
  // Cache Components exige ao menos um parâmetro no build. Sem banco (ex.: CI),
  // o placeholder só valida a rota e cai em notFound(); em runtime os IDs reais são gerados.
  if (artigos.length === 0) return [{ id: '__placeholder__' }]
  return artigos.map((artigo) => ({ id: String(artigo.id) }))
}

export async function generateMetadata({ params }: ArtigoPageProps): Promise<Metadata> {
  const { id } = await params
  const idNumerico = lerId(id)
  const artigo = idNumerico ? await getArtigoPublicoPorId(idNumerico) : null
  return metadataJornada(artigo ? artigo.titulo : 'Artigo não encontrado')
}

export default async function JornadaArtigoPage({ params }: ArtigoPageProps) {
  const { id } = await params
  const idNumerico = lerId(id)
  const artigo = idNumerico ? await getArtigoPublicoPorId(idNumerico) : null
  if (!artigo) notFound()

  return <LeituraCapituloJornada capitulo={artigo} />
}
