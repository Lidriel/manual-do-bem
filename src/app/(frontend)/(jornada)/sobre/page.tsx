import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import { SOBRE_PROJETO_DEMO } from '@/conteudo-demo/apoio'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Sobre o projeto')

export default function JornadaSobrePage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Selo variante="alerta">Demonstração · dados fictícios</Selo>
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Sobre o projeto
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          O que é o Manual do BEM e o que ele se propõe a fazer — e a não fazer.
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {SOBRE_PROJETO_DEMO.paragrafos.map((paragrafo) => (
          <p key={paragrafo} className="leading-relaxed text-texto text-pretty">
            {paragrafo}
          </p>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {SOBRE_PROJETO_DEMO.principios.map((principio) => (
          <Cartao key={principio.titulo} className="flex flex-col gap-2">
            <h2 className="font-titulo text-xl font-semibold text-texto">{principio.titulo}</h2>
            <p className="text-sm leading-relaxed text-texto-suave">{principio.texto}</p>
          </Cartao>
        ))}
      </div>

      <p className="border border-l-4 border-borda border-l-destaque bg-superficie-alta px-4 py-3 text-sm leading-relaxed text-texto-suave">
        {SOBRE_PROJETO_DEMO.aviso}
      </p>
    </div>
  )
}
