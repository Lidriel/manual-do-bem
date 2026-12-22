import { PainelMeuManual } from '@/components/jornada/PainelMeuManual'
import { Selo } from '@/components/ui/Selo'
import { RESUMOS_CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'
import { CANAIS_EMERGENCIA_DEMO } from '@/conteudo-demo/emergencia'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Meu manual')

export default function JornadaMeuManualPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Selo variante="alerta">Demonstração · dados fictícios</Selo>
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Meu manual
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Seu plano pessoal na ordem que faz sentido para o seu momento: sobrevivência e direitos
          primeiro, depois dívidas, trabalho e crescimento.
        </p>
      </header>
      <PainelMeuManual
        capitulos={RESUMOS_CAPITULOS_DEMO}
        canaisEmergencia={CANAIS_EMERGENCIA_DEMO}
      />
    </div>
  )
}
