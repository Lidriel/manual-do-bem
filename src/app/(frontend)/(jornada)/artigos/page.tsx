import { ManualJornada } from '@/components/jornada/ManualJornada'
import { getArtigosPublicos } from '@/lib/conteudo/queries'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Artigos')

export default async function JornadaArtigosPage() {
  const artigos = await getArtigosPublicos()

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Todos os artigos
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Todos os artigos publicados, organizados por eixo. O Raio-X escolhe por onde começar e
          quais trechos mostrar para cada perfil.
        </p>
      </header>
      <ManualJornada capitulos={artigos} />
    </div>
  )
}
