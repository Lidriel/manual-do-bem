import { ManualJornada } from '@/components/jornada/ManualJornada'
import { Selo } from '@/components/ui/Selo'
import { RESUMOS_CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Manual')

export default function JornadaManualPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Selo variante="alerta">Demonstração · dados fictícios</Selo>
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Manual completo
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Todos os capítulos publicados, organizados por eixo. O Raio-X escolhe por onde começar e
          quais trechos mostrar para cada perfil.
        </p>
      </header>
      <ManualJornada capitulos={RESUMOS_CAPITULOS_DEMO} />
    </div>
  )
}
