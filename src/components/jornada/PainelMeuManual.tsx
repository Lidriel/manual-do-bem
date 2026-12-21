'use client'

import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'

import { AlertaEmergencia } from '@/components/conteudo/AlertaEmergencia'
import { Botao, BotaoLink } from '@/components/ui/Botao'
import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import type { CanalEmergencia, CapituloResumo } from '@/lib/conteudo/tipos'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'
import { recomendar } from '@/lib/raio-x/motor'
import { condicoesDoPerfil, rotuloDaCondicao } from '@/lib/raio-x/perfil'

import { AvisoModoSalvamento } from './AvisoModoSalvamento'
import { CartaoRecomendado } from './CartaoRecomendado'
import { useSessaoJornada } from './SessaoJornadaProvider'

type PainelMeuManualProps = {
  capitulos: CapituloResumo[]
  canaisEmergencia: CanalEmergencia[]
}

export function PainelMeuManual({ capitulos, canaisEmergencia }: PainelMeuManualProps) {
  const sessao = useSessaoJornada()
  const router = useRouter()
  const [confirmandoRefazer, setConfirmandoRefazer] = useState(false)
  const { carregado, temPerfil, perfil, progresso } = sessao

  const recomendacao = useMemo(() => recomendar(perfil, capitulos), [perfil, capitulos])
  const condicoes = useMemo(() => condicoesDoPerfil(perfil), [perfil])

  const refazer = () => {
    sessao.limparPerfil()
    setConfirmandoRefazer(false)
    router.push(ROTAS_JORNADA.raiox)
  }

  if (!carregado) {
    return (
      <Cartao>
        <p className="text-texto-suave">Carregando o seu manual deste aparelho…</p>
      </Cartao>
    )
  }

  return (
    <div className="flex flex-col gap-8">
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

      {!temPerfil ? (
        <div className="flex flex-col gap-6">
          <Cartao className="flex flex-col gap-4" destaque>
            <Selo variante="destaque">Manual em branco</Selo>
            <h2 className="font-titulo text-3xl leading-tight font-semibold text-texto text-balance">
              Responda ao Raio-X para montar o seu manual
            </h2>
            <p className="leading-relaxed text-texto-suave text-pretty">
              Ainda não há respostas neste aparelho. O Raio-X leva poucos minutos, todas as
              perguntas são opcionais e nada é enviado para a internet.
            </p>
            <div className="flex flex-wrap gap-3">
              <BotaoLink href={ROTAS_JORNADA.raiox}>Fazer o Raio-X</BotaoLink>
              <BotaoLink href={ROTAS_JORNADA.manual} variante="secundario">
                Ver manual completo
              </BotaoLink>
            </div>
          </Cartao>

          {recomendacao.trilha.length > 0 ? (
            <section aria-labelledby="titulo-trilha-vazia" className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2
                  id="titulo-trilha-vazia"
                  className="font-titulo text-2xl font-semibold text-texto"
                >
                  Trilha geral para começar
                </h2>
                <p className="text-sm leading-relaxed text-texto-suave">
                  Enquanto você não responde ao Raio-X, estes são os capítulos base do manual.
                </p>
              </div>
              <ol className="flex list-none flex-col gap-4 p-0">
                {recomendacao.trilha.map((item, posicao) => (
                  <li key={`${item.capitulo.slug}-${item.topico}`}>
                    <CartaoRecomendado
                      item={item}
                      posicao={posicao + 1}
                      lido={progresso.lidos.includes(item.capitulo.slug)}
                    />
                  </li>
                ))}
              </ol>
            </section>
          ) : null}
        </div>
      ) : (
        <>
          <Cartao className="flex flex-col gap-4" destaque>
            <div className="flex flex-wrap items-center gap-2">
              <Selo variante="destaque">Seu plano</Selo>
              <span className="text-sm text-texto-suave">
                {recomendacao.prioridades.length}{' '}
                {recomendacao.prioridades.length === 1 ? 'prioridade' : 'prioridades'} ·{' '}
                {progresso.lidos.length}{' '}
                {progresso.lidos.length === 1 ? 'capítulo lido' : 'capítulos lidos'}
              </span>
            </div>
            <p className="leading-relaxed text-texto-suave text-pretty">
              A ordem abaixo segue o seu momento: primeiro o que protege a sua vida e o seu
              dinheiro, depois o que ajuda a organizar e crescer. Cada cartão explica por que
              aparece para você.
            </p>
            <AvisoModoSalvamento />

            <details className="rounded-controle border border-borda bg-superficie-alta px-4 py-3">
              <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque">
                O que o seu perfil indica neste aparelho
              </summary>
              {condicoes.length > 0 ? (
                <ul className="mt-2 flex list-none flex-wrap gap-2 p-0">
                  {condicoes.map((condicao) => (
                    <li key={condicao}>
                      <Selo>{rotuloDaCondicao(condicao)}</Selo>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-texto-suave">
                  Nenhuma condição específica ativa. O manual mostra a trilha geral.
                </p>
              )}
            </details>
          </Cartao>

          {recomendacao.prioridades.length > 0 ? (
            <section aria-labelledby="titulo-prioridades" className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2
                  id="titulo-prioridades"
                  className="font-titulo text-2xl font-semibold text-texto"
                >
                  Prioridades para você
                </h2>
                <p className="text-sm leading-relaxed text-texto-suave">
                  Comece pela primeira. Você pode ler na ordem ou escolher o que faz mais sentido
                  para o seu dia.
                </p>
              </div>
              <ol className="flex list-none flex-col gap-4 p-0">
                {recomendacao.prioridades.map((item, posicao) => (
                  <li key={`${item.capitulo.slug}-${item.topico}`}>
                    <CartaoRecomendado
                      item={item}
                      posicao={posicao + 1}
                      lido={progresso.lidos.includes(item.capitulo.slug)}
                    />
                  </li>
                ))}
              </ol>
            </section>
          ) : (
            <section aria-labelledby="titulo-trilha" className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 id="titulo-trilha" className="font-titulo text-2xl font-semibold text-texto">
                  Trilha geral para começar
                </h2>
                <p className="text-sm leading-relaxed text-texto-suave">
                  As suas respostas não indicaram uma urgência específica. Estes capítulos base
                  ajudam a organizar o essencial.
                </p>
              </div>
              <ol className="flex list-none flex-col gap-4 p-0">
                {recomendacao.trilha.map((item, posicao) => (
                  <li key={`${item.capitulo.slug}-${item.topico}`}>
                    <CartaoRecomendado
                      item={item}
                      posicao={posicao + 1}
                      lido={progresso.lidos.includes(item.capitulo.slug)}
                    />
                  </li>
                ))}
              </ol>
            </section>
          )}

          <Cartao className="flex flex-col gap-4">
            <h2 className="font-titulo text-xl font-semibold text-texto">Continuar</h2>
            <div className="flex flex-wrap gap-3">
              <BotaoLink href={ROTAS_JORNADA.manual} variante="secundario">
                Ver manual completo
              </BotaoLink>
              <BotaoLink href={ROTAS_JORNADA.progresso} variante="secundario">
                Ver progresso
              </BotaoLink>
              <Botao variante="secundario" onClick={() => setConfirmandoRefazer(true)}>
                Refazer o Raio-X
              </Botao>
            </div>

            {confirmandoRefazer ? (
              <div className="flex flex-col gap-3 rounded-controle border border-alerta-borda bg-alerta-suave p-4">
                <p className="text-sm leading-relaxed text-alerta-texto">
                  Refazer o Raio-X apaga as suas respostas atuais. O progresso de leitura continua
                  guardado.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Botao onClick={refazer}>Sim, refazer</Botao>
                  <Botao variante="secundario" onClick={() => setConfirmandoRefazer(false)}>
                    Cancelar
                  </Botao>
                </div>
              </div>
            ) : null}
          </Cartao>
        </>
      )}
    </div>
  )
}
