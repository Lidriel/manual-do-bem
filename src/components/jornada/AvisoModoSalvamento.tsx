'use client'

import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

import { useSessaoJornada } from './SessaoJornadaProvider'

const CLASSE_LINK =
  'inline-flex min-h-11 items-center text-destaque underline decoration-destaque/50 underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque'

export function AvisoModoSalvamento() {
  const { carregado, consentimento, armazenamentoDisponivel } = useSessaoJornada()
  if (!carregado) return null

  if (consentimento && armazenamentoDisponivel) {
    return (
      <p className="text-sm leading-relaxed text-texto-suave">
        Suas respostas e o seu progresso estão salvos somente neste aparelho.{' '}
        <a href={ROTAS_JORNADA.privacidade} className={CLASSE_LINK}>
          Privacidade
        </a>
      </p>
    )
  }

  if (!armazenamentoDisponivel) {
    return (
      <p className="text-sm leading-relaxed text-alerta">
        Este navegador está sem armazenamento local disponível. O que você responder ou ler fica só
        enquanto esta página estiver aberta.{' '}
        <a href={ROTAS_JORNADA.privacidade} className={CLASSE_LINK}>
          Privacidade
        </a>
      </p>
    )
  }

  return (
    <p className="text-sm leading-relaxed text-alerta">
      Você está no modo sem salvar: respostas e progresso valem só nesta sessão e somem ao fechar ou
      recarregar a página.{' '}
      <a href={ROTAS_JORNADA.privacidade} className={CLASSE_LINK}>
        Privacidade
      </a>
    </p>
  )
}
