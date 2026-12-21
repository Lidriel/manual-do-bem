import type { CapituloPublico } from '@/lib/conteudo/tipos'

import { Selo } from '../ui/Selo'
import { BlocoConteudo } from './BlocoConteudo'
import { FontesOficiais } from './FontesOficiais'

type LeituraCapituloProps = {
  capitulo: CapituloPublico
  nivelTitulo?: 1 | 2
}

function formatarData(dataIso: string): string {
  const [ano, mes, dia] = dataIso.split('-')
  if (!ano || !mes || !dia) return dataIso
  return `${dia}/${mes}/${ano}`
}

export function LeituraCapitulo({ capitulo, nivelTitulo = 1 }: LeituraCapituloProps) {
  const Titulo = nivelTitulo === 1 ? 'h1' : 'h2'

  return (
    <article className="flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Selo variante="destaque">{capitulo.eixo}</Selo>
          <span className="text-sm text-texto-suave">
            {capitulo.tempoLeituraMinutos} min de leitura
          </span>
        </div>

        <Titulo className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          {capitulo.titulo}
        </Titulo>

        <p className="text-lg leading-relaxed text-texto-suave text-pretty">{capitulo.resumo}</p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-texto-suave">
          <p>
            Revisado em{' '}
            <time dateTime={capitulo.revisadoEm}>{formatarData(capitulo.revisadoEm)}</time>
          </p>
          <p>{capitulo.topicos.map((topico) => `#${topico}`).join(' · ')}</p>
        </div>
      </header>

      <div className="flex flex-col gap-6 text-[1.0625rem] leading-[1.75] text-texto sm:text-lg">
        {capitulo.blocos.map((bloco, indice) => (
          <BlocoConteudo key={`${bloco.tipo}-${indice}`} bloco={bloco} />
        ))}
      </div>

      <FontesOficiais fontes={capitulo.fontes} />
    </article>
  )
}
