import { ROTAS_JORNADA } from '@/lib/jornada/rotas'
import type { ItemRecomendado } from '@/lib/raio-x/motor'
import { HORIZONTES } from '@/lib/raio-x/topicos'

import { BotaoLink } from '../ui/Botao'
import { Cartao } from '../ui/Cartao'
import { Selo } from '../ui/Selo'

type CartaoRecomendadoProps = {
  item: ItemRecomendado
  posicao?: number
  lido?: boolean
}

export function CartaoRecomendado({ item, posicao, lido = false }: CartaoRecomendadoProps) {
  return (
    <Cartao className="flex h-full flex-col gap-4" destaque>
      <div className="flex flex-wrap items-center gap-2">
        {posicao ? (
          <span
            aria-hidden="true"
            className="grid size-7 shrink-0 place-items-center rounded-full bg-destaque font-titulo text-sm font-bold text-destaque-texto"
          >
            {posicao}
          </span>
        ) : null}
        <Selo variante="destaque">{HORIZONTES[item.horizonte]}</Selo>
        {lido ? <Selo>Lido</Selo> : null}
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-titulo text-2xl leading-tight font-semibold text-texto text-balance">
          {item.capitulo.titulo}
        </h3>
        <p className="text-texto-suave text-pretty">{item.capitulo.resumo}</p>
      </div>

      <div className="rounded-controle border border-destaque/30 bg-destaque-suave/40 px-4 py-3">
        <p className="text-xs font-semibold tracking-wide text-destaque uppercase">
          Por que aparece para você
        </p>
        <p className="mt-1 text-sm leading-relaxed text-texto text-pretty">{item.motivo}</p>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
        <p className="text-xs text-texto-suave">
          {item.capitulo.tempoLeituraMinutos} min · {item.capitulo.eixo}
        </p>
        <BotaoLink
          href={ROTAS_JORNADA.capitulo(item.capitulo.slug)}
          variante="fantasma"
          className="min-h-11 px-2"
        >
          {lido ? 'Reler capítulo' : 'Ler capítulo'} <span aria-hidden="true">→</span>
        </BotaoLink>
      </div>
    </Cartao>
  )
}
