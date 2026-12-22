import { FluxoRaioX } from '@/components/raio-x/FluxoRaioX'
import { Selo } from '@/components/ui/Selo'
import { RESUMOS_CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'
import { CANAIS_EMERGENCIA_DEMO } from '@/conteudo-demo/emergencia'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Raio-X')

export default function JornadaRaioXPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Selo variante="alerta">Demonstração · dados fictícios</Selo>
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Raio-X
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Três etapas curtas para montar o seu manual. Responda no seu ritmo: nenhuma pergunta é
          obrigatória e nada sai deste aparelho.
        </p>
      </header>
      <FluxoRaioX capitulos={RESUMOS_CAPITULOS_DEMO} canaisEmergencia={CANAIS_EMERGENCIA_DEMO} />
    </div>
  )
}
