'use client'

import { BotaoLink } from '@/components/ui/Botao'
import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import type { CapituloResumo } from '@/lib/conteudo/tipos'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

import { AvisoModoSalvamento } from './AvisoModoSalvamento'
import { useSessaoJornada } from './SessaoJornadaProvider'

type ProgressoJornadaProps = {
  capitulos: CapituloResumo[]
}

export function ProgressoJornada({ capitulos }: ProgressoJornadaProps) {
  const { carregado, progresso } = useSessaoJornada()

  if (!carregado) {
    return (
      <Cartao>
        <p className="text-texto-suave">Carregando o seu progresso deste aparelho…</p>
      </Cartao>
    )
  }

  const lidos = capitulos.filter((capitulo) => progresso.lidos.includes(capitulo.slug))
  const emAndamento = progresso.ultimoCapitulo
    ? capitulos.find((capitulo) => capitulo.slug === progresso.ultimoCapitulo)
    : undefined
  const total = capitulos.length
  const percentual = total > 0 ? Math.round((lidos.length / total) * 100) : 0

  return (
    <div className="flex flex-col gap-8">
      <Cartao className="flex flex-col gap-4" destaque>
        <div className="flex flex-wrap items-center gap-2">
          <Selo variante="destaque">Neste aparelho</Selo>
          <span className="text-sm text-texto-suave">
            {lidos.length} de {total} capítulos marcados como lidos
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Capítulos lidos"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={lidos.length}
          className="h-2 w-full overflow-hidden rounded-full bg-superficie-alta"
        >
          <div
            className="h-full rounded-full bg-destaque transition-[width] duration-200"
            style={{ width: `${percentual}%` }}
          />
        </div>
        <p className="text-sm leading-relaxed text-texto-suave">
          O progresso funciona mesmo sem responder ao Raio-X. Marcar um capítulo como lido é um
          apoio para acompanhar o seu caminho, não uma cobrança.
        </p>
        <AvisoModoSalvamento />
      </Cartao>

      {emAndamento ? (
        <section aria-labelledby="titulo-continuar" className="flex flex-col gap-4">
          <h2 id="titulo-continuar" className="font-titulo text-2xl font-semibold text-texto">
            Continuar lendo
          </h2>
          <Cartao className="flex flex-col gap-3" destaque>
            <div className="flex flex-wrap items-center gap-2">
              <Selo variante="destaque">{emAndamento.eixo}</Selo>
              {progresso.lidos.includes(emAndamento.slug) ? (
                <Selo>Já lido</Selo>
              ) : (
                <Selo variante="alerta">Em andamento</Selo>
              )}
            </div>
            <h3 className="font-titulo text-2xl leading-tight font-semibold text-texto text-balance">
              {emAndamento.titulo}
            </h3>
            <p className="text-texto-suave text-pretty">{emAndamento.resumo}</p>
            <div>
              <BotaoLink href={ROTAS_JORNADA.capitulo(emAndamento.slug)}>
                {progresso.lidos.includes(emAndamento.slug) ? 'Reler capítulo' : 'Continuar lendo'}
              </BotaoLink>
            </div>
          </Cartao>
        </section>
      ) : null}

      <section aria-labelledby="titulo-lidos" className="flex flex-col gap-4">
        <h2 id="titulo-lidos" className="font-titulo text-2xl font-semibold text-texto">
          Capítulos lidos
        </h2>
        {lidos.length > 0 ? (
          <ul className="flex list-none flex-col gap-3 p-0">
            {lidos.map((capitulo) => (
              <li key={capitulo.slug}>
                <Cartao className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div className="flex min-w-0 flex-col gap-1">
                    <Selo variante="destaque">Lido</Selo>
                    <h3 className="font-titulo text-xl leading-tight font-semibold text-texto text-balance">
                      {capitulo.titulo}
                    </h3>
                    <p className="text-xs text-texto-suave">
                      {capitulo.eixo} · {capitulo.tempoLeituraMinutos} min
                    </p>
                  </div>
                  <BotaoLink
                    href={ROTAS_JORNADA.capitulo(capitulo.slug)}
                    variante="fantasma"
                    className="min-h-11 px-2"
                  >
                    Reler <span aria-hidden="true">→</span>
                  </BotaoLink>
                </Cartao>
              </li>
            ))}
          </ul>
        ) : (
          <Cartao className="flex flex-col gap-3">
            <p className="text-texto-suave">
              Você ainda não marcou nenhum capítulo como lido. Escolha um capítulo do manual e toque
              em “Marcar como lido” ao terminar.
            </p>
            <div>
              <BotaoLink href={ROTAS_JORNADA.manual} variante="secundario">
                Abrir o manual
              </BotaoLink>
            </div>
          </Cartao>
        )}
      </section>

      <div className="flex flex-wrap gap-3">
        <BotaoLink href={ROTAS_JORNADA.meuManual}>Ver meu manual</BotaoLink>
        <BotaoLink href={ROTAS_JORNADA.privacidade} variante="secundario">
          Privacidade e meus dados
        </BotaoLink>
      </div>
    </div>
  )
}
