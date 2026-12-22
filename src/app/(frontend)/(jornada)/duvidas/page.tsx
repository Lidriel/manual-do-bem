import { Cartao } from '@/components/ui/Cartao'
import { getDuvidasPublicas } from '@/lib/conteudo/queries'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Dúvidas frequentes')

export default async function JornadaDuvidasPage() {
  const duvidas = await getDuvidasPublicas()

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          Dúvidas frequentes
        </h1>
        <p className="text-lg leading-relaxed text-texto-suave text-pretty">
          Respostas curtas sobre o Raio-X, privacidade, gratuidade e ajuda de emergência.
        </p>
      </header>

      {duvidas.length > 0 ? (
        <div className="flex flex-col border border-borda bg-superficie">
          {duvidas.map((item) => (
            <details key={item.pergunta} className="group border-b border-borda last:border-b-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold text-texto transition-colors hover:bg-superficie-alta focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-destaque [&::-webkit-details-marker]:hidden">
                <span className="text-pretty">{item.pergunta}</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-lg leading-none text-texto-suave"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="px-4 pb-4 text-sm leading-relaxed text-texto-suave text-pretty">
                {item.resposta}
              </p>
            </details>
          ))}
        </div>
      ) : (
        <Cartao>
          <p className="text-texto-suave">As dúvidas frequentes serão publicadas em breve.</p>
        </Cartao>
      )}

      <p className="text-sm leading-relaxed text-texto-suave">
        Em uma emergência real, procure os canais oficiais da sua cidade.
      </p>
    </div>
  )
}
