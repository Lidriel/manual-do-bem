import type { CapituloResumo } from '@/lib/conteudo/tipos'

import { BotaoLink } from '../ui/Botao'
import { Cartao } from '../ui/Cartao'
import { Selo } from '../ui/Selo'

type CartaoCapituloProps = {
  capitulo: CapituloResumo
  href?: string
}

export function CartaoCapitulo({ capitulo, href = '#' }: CartaoCapituloProps) {
  return (
    <Cartao className="flex h-full flex-col gap-4" destaque>
      <div className="flex flex-wrap items-center gap-2">
        <Selo variante="destaque">{capitulo.eixo}</Selo>
        <span className="text-sm text-texto-suave">{capitulo.tempoLeituraMinutos} min</span>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-titulo text-2xl leading-tight font-semibold text-texto text-balance">
          {capitulo.titulo}
        </h3>
        <p className="text-texto-suave text-pretty">{capitulo.resumo}</p>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
        <p className="text-xs text-texto-suave">
          Revisado em {capitulo.revisadoEm.split('-').reverse().join('/')}
        </p>
        <BotaoLink href={href} variante="fantasma" className="min-h-11 px-2">
          Ler capítulo <span aria-hidden="true">→</span>
        </BotaoLink>
      </div>
    </Cartao>
  )
}
