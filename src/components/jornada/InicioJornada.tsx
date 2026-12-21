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
        <Selo variante="alerta">Laboratório · jornada fictícia</Selo>
        <h1 className="max-w-3xl font-titulo text-4xl leading-[1.05] font-semibold tracking-tight text-texto text-balance sm:text-6xl">
          Um manual que começa onde você está.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-texto-suave text-pretty">
          Responda algumas perguntas e receba capítulos e trechos na ordem que faz sentido para o
          seu momento: primeiro sobrevivência e direitos, depois dívidas, trabalho e crescimento.
        </p>
      </header>

      {recomendacao.alertas.map((alerta) => (
        <AlertaEmergencia
          key={alerta.topico}
          titulo={alerta.titulo}
          texto={alerta.texto}
          canais={canaisEmergencia}
          nota="Demonstração — canais fictícios"
          hrefSocorro={ROTAS_JORNADA.emergencia}
          rotuloSocorro="Ver canais de emergência"
        />
      ))}

      {!carregado ? (
        <Cartao>
          <p className="text-texto-suave">Carregando o que está guardado neste aparelho…</p>
        </Cartao>
      ) : !temPerfil ? (
        <Cartao className="flex flex-col gap-4" destaque>
          <Selo variante="destaque">Comece pelo Raio-X</Selo>
          <h2 className="font-titulo text-3xl leading-tight font-semibold text-texto text-balance">
            Monte o seu manual em poucos minutos
          </h2>
          <p className="leading-relaxed text-texto-suave text-pretty">
            O Raio-X tem três etapas curtas e todas as perguntas são opcionais. Com as respostas, o
            manual destaca os capítulos e os trechos que mais combinam com a sua vida hoje.
          </p>
          <div className="flex flex-wrap gap-3">
            <BotaoLink href={ROTAS_JORNADA.raiox}>Fazer o Raio-X</BotaoLink>
            <BotaoLink href={ROTAS_JORNADA.manual} variante="secundario">
              Ver manual completo
            </BotaoLink>
          </div>
          <p className="text-sm leading-relaxed text-texto-suave">
            Suas respostas ficam só neste aparelho e podem ser apagadas quando você quiser.
          </p>
        </Cartao>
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
              <BotaoLink href={ROTAS_JORNADA.meuManual}>Abrir meu manual</BotaoLink>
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
                  href={ROTAS_JORNADA.capitulo(capituloEmAndamento.slug)}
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

      <Cartao className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Selo variante="alerta">Emergência</Selo>
          <span className="text-xs text-texto-suave">Sempre a um toque</span>
        </div>
        <h2 className="font-titulo text-2xl leading-tight font-semibold text-texto text-balance">
          Precisa de ajuda agora?
        </h2>
        <p className="text-texto-suave text-pretty">
          Se há risco de fome, de perder a moradia, de violência ou de saúde, a ajuda vem antes de
          qualquer conta.
        </p>
        <div>
          <BotaoLink href={ROTAS_JORNADA.emergencia} variante="secundario">
            Abrir página de emergência
          </BotaoLink>
        </div>
      </Cartao>

      <p className="text-sm leading-relaxed text-texto-suave">
        Esta jornada usa dados fictícios de demonstração e vive apenas no laboratório. Nada do que
        você responde ou lê sai deste aparelho.
      </p>
    </div>
  )
}
