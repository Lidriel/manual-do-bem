'use client'

import { useMemo } from 'react'

import { AlertaEmergencia } from '@/components/conteudo/AlertaEmergencia'
import { BotaoLink } from '@/components/ui/Botao'
import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import type { CanalEmergencia, CapituloResumo } from '@/lib/conteudo/tipos'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'
import { recomendar } from '@/lib/raio-x/motor'

import { AvisoModoSalvamento } from './AvisoModoSalvamento'
import { CartaoRecomendado } from './CartaoRecomendado'
import { useSessaoJornada } from './SessaoJornadaProvider'

type InicioJornadaProps = {
  capitulos: CapituloResumo[]
  canaisEmergencia: CanalEmergencia[]
}

export function InicioJornada({ capitulos, canaisEmergencia }: InicioJornadaProps) {
  const sessao = useSessaoJornada()
  const { carregado, temPerfil, perfil, progresso } = sessao

  const recomendacao = useMemo(() => recomendar(perfil, capitulos), [perfil, capitulos])

  const capituloEmAndamento = progresso.ultimoCapitulo
    ? capitulos.find((capitulo) => capitulo.slug === progresso.ultimoCapitulo)
    : undefined

  const proximoItem = recomendacao.prioridades[0] ?? recomendacao.trilha[0]

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <h1 className="max-w-4xl font-titulo text-3xl leading-[1.05] font-semibold tracking-tight text-texto text-balance sm:text-6xl">
          O Manual do Bem começa onde você está
        </h1>
        <p className="max-w-3xl text-xl leading-relaxed text-texto text-pretty">
          Entregamos clareza e direcionamento personalizado para você evoluir financeiramente.
        </p>
      </header>

      {recomendacao.alertas.map((alerta) => (
        <AlertaEmergencia
          key={alerta.topico}
          titulo={alerta.titulo}
          texto={alerta.texto}
          canais={canaisEmergencia}
          hrefSocorro={ROTAS_JORNADA.ajuda}
          rotuloSocorro="Ver canais de ajuda"
        />
      ))}

      {!carregado ? (
        <Cartao>
          <p className="text-texto-suave">Carregando o que está guardado neste aparelho…</p>
        </Cartao>
      ) : !temPerfil ? (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch">
          <Cartao className="flex min-w-0 flex-col gap-4" destaque>
            <h2 className="text-center font-titulo text-2xl leading-tight font-semibold text-texto text-balance sm:text-3xl">
              Personalize seu Manual do Bem
            </h2>
            <p className="my-auto text-center leading-relaxed text-texto-suave text-pretty">
              Responda algumas perguntas para filtrar
              <br />
              conteúdo personalizado ao seu momento
            </p>
            <div className="flex justify-center">
              <BotaoLink href={ROTAS_JORNADA.raiox} className="w-64" style={{ fontWeight: 400 }}>
                <span className="font-bold">RAIO-X</span> financeiro
              </BotaoLink>
            </div>
          </Cartao>
          <div className="flex items-center gap-3 lg:flex-col lg:justify-center">
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-borda lg:h-auto lg:min-h-4 lg:w-px lg:flex-1"
            />
            <span className="text-base font-bold tracking-[0.06em] text-texto-suave">OU</span>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-borda lg:h-auto lg:min-h-4 lg:w-px lg:flex-1"
            />
          </div>
          <Cartao className="flex min-w-0 flex-col gap-4">
            <div className="my-auto flex flex-col gap-4">
              <h2 className="text-center font-titulo text-2xl leading-tight font-semibold text-texto text-balance sm:text-3xl">
                Veja todos os artigos
              </h2>
              <p className="text-center leading-relaxed text-texto-suave text-pretty">
                Conheça a qualidade dos artigos sem a
                <br />
                personalização de ordem ou conteúdo
              </p>
            </div>
            <div className="flex justify-center">
              <BotaoLink
                href={ROTAS_JORNADA.artigos}
                variante="secundario"
                className="w-64"
                style={{ fontWeight: 400 }}
              >
                todos os <span className="font-bold">ARTIGOS</span>
              </BotaoLink>
            </div>
          </Cartao>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <Cartao className="flex flex-col gap-4" destaque>
            <Selo variante="destaque">Seu manual</Selo>
            <h2 className="font-titulo text-3xl leading-tight font-semibold text-texto text-balance">
              Seu manual está pronto
            </h2>
            <p className="leading-relaxed text-texto-suave text-pretty">
              {recomendacao.prioridades.length > 0
                ? `Encontramos ${recomendacao.prioridades.length} ${
                    recomendacao.prioridades.length === 1 ? 'prioridade' : 'prioridades'
                  } para o seu momento. Elas aparecem na ordem em que ajudam mais.`
                : 'Suas respostas não indicaram uma urgência específica, então preparamos uma trilha geral para começar pelo essencial.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <BotaoLink href={ROTAS_JORNADA.manual}>Abrir meu manual</BotaoLink>
              <BotaoLink href={ROTAS_JORNADA.raiox} variante="secundario">
                Refazer o Raio-X
              </BotaoLink>
            </div>
            <AvisoModoSalvamento />
          </Cartao>

          {capituloEmAndamento ? (
            <Cartao className="flex flex-col gap-3">
              <Selo>Continuar de onde parei</Selo>
              <h2 className="font-titulo text-2xl leading-tight font-semibold text-texto text-balance">
                {capituloEmAndamento.titulo}
              </h2>
              <p className="text-texto-suave text-pretty">{capituloEmAndamento.resumo}</p>
              <div>
                <BotaoLink
                  href={ROTAS_JORNADA.artigo(capituloEmAndamento.id)}
                  variante="secundario"
                >
                  Continuar lendo
                </BotaoLink>
              </div>
            </Cartao>
          ) : proximoItem ? (
            <section aria-labelledby="titulo-proximo-passo" className="flex flex-col gap-3">
              <h2
                id="titulo-proximo-passo"
                className="font-titulo text-2xl font-semibold text-texto"
              >
                {recomendacao.prioridades.length > 0
                  ? 'Primeira prioridade para você'
                  : 'Comece pela trilha geral'}
              </h2>
              <CartaoRecomendado item={proximoItem} />
            </section>
          ) : null}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <p className="text-center text-sm leading-relaxed text-texto-suave text-pretty sm:text-left">
          Conteúdo educativo. Não substitui atendimento oficial (CRAS, Defensoria, Procon, saúde ou
          emergência).
        </p>

        <Cartao className="flex flex-col gap-3 pl-8 sm:pr-10 sm:pl-16">
          <h2 className="text-center font-titulo text-2xl leading-tight font-semibold text-texto text-balance sm:-mb-1 sm:text-left">
            Precisa de ajuda agora?
          </h2>
          <p className="text-center text-texto-suave text-pretty sm:text-left">
            Acione os serviços de emergência aqui e descubra projetos sociais e atendimentos
            gratuitos perto de você.
          </p>
          <div className="flex justify-center sm:justify-start">
            <BotaoLink
              href={ROTAS_JORNADA.ajuda}
              variante="secundario"
              className="w-64"
              style={{ fontWeight: 400 }}
            >
              canais de <span className="font-bold">AJUDA</span>
            </BotaoLink>
          </div>
        </Cartao>
      </div>
    </div>
  )
}
