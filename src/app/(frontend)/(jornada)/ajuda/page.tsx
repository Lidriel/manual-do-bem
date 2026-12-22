import { EmergenciaJornada } from '@/components/jornada/EmergenciaJornada'
import { getAjudaPublica, getArtigosPublicos } from '@/lib/conteudo/queries'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Ajuda e emergência')

export default async function JornadaAjudaPage() {
  const [ajuda, artigos] = await Promise.all([getAjudaPublica(), getArtigosPublicos()])
  const artigoSocorro = artigos.find((artigo) => artigo.slug === 'socorro-emergencia')

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Ajuda e emergência
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Quando há risco agora, a ajuda vem antes de qualquer conta.
        </p>
      </header>
      <EmergenciaJornada conteudo={ajuda} canais={ajuda.canais} capituloSocorro={artigoSocorro} />
    </div>
  )
}
