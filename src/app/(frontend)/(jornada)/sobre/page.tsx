import { Cartao } from '@/components/ui/Cartao'
import { getSobrePublico } from '@/lib/conteudo/queries'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Sobre o projeto')

export default async function JornadaSobrePage() {
  const sobre = await getSobrePublico()

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Sobre o projeto
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          O que é o Manual do BEM e o que ele se propõe a fazer — e a não fazer.
        </p>
      </header>

      {sobre.paragrafos.length > 0 ? (
        <div className="flex flex-col gap-4">
          {sobre.paragrafos.map((paragrafo) => (
            <p key={paragrafo} className="leading-relaxed text-texto text-pretty">
              {paragrafo}
            </p>
          ))}
        </div>
      ) : null}

      {sobre.principios.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-3">
          {sobre.principios.map((principio) => (
            <Cartao key={principio.titulo} className="flex flex-col gap-2">
              <h2 className="font-titulo text-xl font-semibold text-texto">{principio.titulo}</h2>
              <p className="text-sm leading-relaxed text-texto-suave">{principio.texto}</p>
            </Cartao>
          ))}
        </div>
      ) : null}

      <p className="border border-l-4 border-borda border-l-destaque bg-superficie-alta px-4 py-3 text-sm leading-relaxed text-texto-suave">
        {sobre.aviso}
      </p>
    </div>
  )
}
