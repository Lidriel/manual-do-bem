import { PrivacidadeJornada } from '@/components/jornada/PrivacidadeJornada'
import { Selo } from '@/components/ui/Selo'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Privacidade')

export default function JornadaPrivacidadePage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Selo variante="alerta">Demonstração · dados fictícios</Selo>
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Privacidade
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          O que fica guardado neste aparelho, o que nunca é enviado e como apagar os seus dados.
        </p>
      </header>
      <PrivacidadeJornada />
    </div>
  )
}
