import type { FonteOficial } from '@/lib/conteudo/tipos'

type FontesOficiaisProps = {
  fontes: FonteOficial[]
}

export function FontesOficiais({ fontes }: FontesOficiaisProps) {
  if (fontes.length === 0) return null

  return (
    <section aria-label="Fontes e referências" className="border-t border-borda pt-6">
      <h2 className="font-titulo text-lg font-semibold text-texto">Fontes e referências</h2>
      <ul className="mt-3 flex list-none flex-col gap-3 p-0">
        {fontes.map((fonte, indice) => (
          <li key={`${fonte.orgao}-${fonte.titulo}-${indice}`} className="text-sm leading-relaxed">
            <span className="block font-semibold text-texto-suave">{fonte.orgao}</span>
            {fonte.url ? (
              <a
                href={fonte.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center break-words text-destaque underline decoration-destaque/45 underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
              >
                {fonte.titulo}
              </a>
            ) : (
              <span className="text-texto">{fonte.titulo}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
