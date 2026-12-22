import { EmergenciaJornada } from '@/components/jornada/EmergenciaJornada'
import { Selo } from '@/components/ui/Selo'
import { RESUMOS_CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'
import { CANAIS_EMERGENCIA_DEMO, CONTEUDO_EMERGENCIA_DEMO } from '@/conteudo-demo/emergencia'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Emergência')

export default function JornadaEmergenciaPage() {
  const capituloSocorro = RESUMOS_CAPITULOS_DEMO.find(
    (capitulo) => capitulo.slug === 'socorro-emergencia',
  )

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Selo variante="alerta">Demonstração · dados fictícios</Selo>
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Emergência
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Quando há risco agora, a ajuda vem antes de qualquer conta.
        </p>
      </header>
      <EmergenciaJornada
        conteudo={CONTEUDO_EMERGENCIA_DEMO}
        canais={CANAIS_EMERGENCIA_DEMO}
        capituloSocorro={capituloSocorro}
      />
    </div>
  )
}
