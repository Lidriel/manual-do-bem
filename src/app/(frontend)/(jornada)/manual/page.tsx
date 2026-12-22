import { PainelMeuManual } from '@/components/jornada/PainelMeuManual'
import { getAjudaPublica, getArtigosPublicos } from '@/lib/conteudo/queries'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Manual')

export default async function JornadaManualPage() {
  const [artigos, ajuda] = await Promise.all([getArtigosPublicos(), getAjudaPublica()])

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Manual
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Seu plano pessoal na ordem que faz sentido para o seu momento: sobrevivência e direitos
          primeiro, depois dívidas, trabalho e crescimento.
        </p>
      </header>
      <PainelMeuManual capitulos={artigos} canaisEmergencia={ajuda.canais} />
    </div>
  )
}
