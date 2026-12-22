'use client'

import { useEffect, useMemo } from 'react'

import { LeituraCapitulo } from '@/components/conteudo/LeituraCapitulo'
import { Botao, BotaoLink } from '@/components/ui/Botao'
import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import type { CapituloPublico } from '@/lib/conteudo/tipos'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'
import { condicoesDoPerfil } from '@/lib/raio-x/perfil'

import { AvisoModoSalvamento } from './AvisoModoSalvamento'
import { useSessaoJornada } from './SessaoJornadaProvider'

type LeituraCapituloJornadaProps = {
  capitulo: CapituloPublico
}

export function LeituraCapituloJornada({ capitulo }: LeituraCapituloJornadaProps) {
  const sessao = useSessaoJornada()
  const { carregado, temPerfil, perfil, progresso, registrarCapituloAberto, marcarLido } = sessao
  const slug = capitulo.slug

  useEffect(() => {
    if (!carregado) return
    registrarCapituloAberto(slug)
  }, [carregado, slug, registrarCapituloAberto])

  const condicoes = useMemo(() => condicoesDoPerfil(perfil), [perfil])
  const lido = progresso.lidos.includes(slug)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <BotaoLink href={ROTAS_JORNADA.manual} variante="fantasma" className="px-2">
            <span aria-hidden="true">←</span> Manual
          </BotaoLink>
          <Selo variante="alerta">Demonstração · dados fictícios</Selo>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {lido ? <Selo variante="destaque">Lido</Selo> : null}
          {carregado && !lido ? (
            <Botao variante="secundario" onClick={() => marcarLido(slug)}>
              Marcar como lido
            </Botao>
          ) : null}
        </div>
      </div>

      {carregado && temPerfil ? (
        <Cartao className="flex flex-col gap-2 p-4">
          <p className="text-sm leading-relaxed text-texto-suave">
            Este capítulo se adapta ao seu perfil. Os trechos com o selo{' '}
            <Selo variante="destaque">Para você</Selo> aparecem por causa das suas respostas neste
            aparelho.
          </p>
        </Cartao>
      ) : null}

      {carregado && !temPerfil ? (
        <Cartao className="flex flex-col gap-3 p-4">
          <p className="text-sm leading-relaxed text-texto-suave">
            Você está vendo só os trechos gerais deste capítulo. Responda ao Raio-X para ver também
            os trechos feitos para o seu perfil.
          </p>
          <div>
            <BotaoLink href={ROTAS_JORNADA.raiox} variante="secundario">
              Fazer o Raio-X
            </BotaoLink>
          </div>
        </Cartao>
      ) : null}

      <LeituraCapitulo capitulo={capitulo} condicoesAtivas={condicoes} marcarParaVoce />

      <Cartao className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {lido ? (
            <Selo variante="destaque">Capítulo lido</Selo>
          ) : (
            <Botao onClick={() => marcarLido(slug)} disabled={!carregado}>
              Marcar como lido
            </Botao>
          )}
          <BotaoLink href={ROTAS_JORNADA.meuManual} variante="secundario">
            Ver meu manual
          </BotaoLink>
          <BotaoLink href={ROTAS_JORNADA.manual} variante="secundario">
            Ver manual completo
          </BotaoLink>
        </div>
        <AvisoModoSalvamento />
      </Cartao>
    </div>
  )
}
