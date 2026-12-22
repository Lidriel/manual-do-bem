import { ProgressoJornada } from '@/components/jornada/ProgressoJornada'
import { getArtigosPublicos } from '@/lib/conteudo/queries'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Progresso')

export default async function JornadaProgressoPage() {
  const artigos = await getArtigosPublicos()

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Progresso
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Artigos lidos e leitura em andamento, guardados somente neste aparelho.
        </p>
      </header>
      <ProgressoJornada capitulos={artigos} />
    </div>
  )
}
