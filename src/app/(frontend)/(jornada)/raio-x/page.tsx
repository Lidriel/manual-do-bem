import { FluxoRaioX } from '@/components/raio-x/FluxoRaioX'
import { getAjudaPublica, getArtigosPublicos } from '@/lib/conteudo/queries'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Raio-X')

export default async function JornadaRaioXPage() {
  const [artigos, ajuda] = await Promise.all([getArtigosPublicos(), getAjudaPublica()])

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Raio-X
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Três etapas curtas para montar o seu manual. Responda no seu ritmo: nenhuma pergunta é
          obrigatória e nada sai deste aparelho.
        </p>
      </header>
      <FluxoRaioX capitulos={artigos} canaisEmergencia={ajuda.canais} />
    </div>
  )
}
