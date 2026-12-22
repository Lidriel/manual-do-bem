import { ConfiguracoesJornada } from '@/components/jornada/ConfiguracoesJornada'
import { Selo } from '@/components/ui/Selo'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Configurações')

export default function JornadaConfiguracoesPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Selo variante="alerta">Demonstração · dados fictícios</Selo>
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Configurações
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Aparência, situação dos dados neste aparelho e como apagar o que ficou guardado.
        </p>
      </header>
      <ConfiguracoesJornada />
    </div>
  )
}
