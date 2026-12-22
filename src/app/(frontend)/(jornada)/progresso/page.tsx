import { ProgressoJornada } from '@/components/jornada/ProgressoJornada'
import { Selo } from '@/components/ui/Selo'
import { RESUMOS_CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Progresso')

export default function JornadaProgressoPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Selo variante="alerta">Demonstração · dados fictícios</Selo>
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Progresso
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Capítulos lidos e leitura em andamento, guardados somente neste aparelho.
        </p>
      </header>
      <ProgressoJornada capitulos={RESUMOS_CAPITULOS_DEMO} />
    </div>
  )
}
