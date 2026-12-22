'use client'

import { useState } from 'react'

import { Botao } from '@/components/ui/Botao'

import { useSessaoJornada } from './SessaoJornadaProvider'

export function ApagarDadosJornada() {
  const sessao = useSessaoJornada()
  const { consentimento, temPerfil, progresso } = sessao
  const [confirmando, setConfirmando] = useState(false)
  const [resultadoApagamento, setResultadoApagamento] = useState<'ok' | 'falha' | null>(null)

  const lidos = progresso.lidos.length
  const temAlgoGuardado =
    temPerfil || lidos > 0 || Boolean(progresso.ultimoCapitulo) || consentimento

  const apagar = () => {
    const limpou = sessao.apagarTudo()
    setConfirmando(false)
    setResultadoApagamento(limpou ? 'ok' : 'falha')
  }

  return (
    <div className="flex flex-col gap-4">
      <div aria-live="polite">
        {resultadoApagamento === 'ok' ? (
          <p className="border border-destaque bg-destaque-suave px-4 py-3 text-sm text-texto">
            Dados apagados deste aparelho.
          </p>
        ) : null}
        {resultadoApagamento === 'falha' ? (
          <p className="border border-l-4 border-alerta-borda border-l-alerta bg-alerta-suave px-4 py-3 text-sm leading-relaxed text-alerta-texto">
            Não foi possível apagar o armazenamento deste navegador. Os dados em memória foram
            limpos, mas você pode precisar apagar os dados do site nas configurações do navegador.
          </p>
        ) : null}
      </div>

      {!confirmando ? (
        <div>
          <Botao
            variante="secundario"
            onClick={() => {
              setResultadoApagamento(null)
              setConfirmando(true)
            }}
            disabled={!temAlgoGuardado}
          >
            Apagar meus dados
          </Botao>
          {!temAlgoGuardado ? (
            <p className="mt-2 text-sm text-texto-suave">
              Não há dados para apagar neste aparelho agora.
            </p>
          ) : null}
        </div>
      ) : (
        <div className="flex flex-col gap-3 border border-l-4 border-alerta-borda border-l-alerta bg-alerta-suave p-4">
          <p className="text-sm leading-relaxed text-alerta-texto">
            Isso apaga as suas respostas do Raio-X e o progresso de leitura deste aparelho. Não dá
            para desfazer.
          </p>
          <div className="flex flex-wrap gap-3">
            <Botao onClick={apagar}>Apagar tudo</Botao>
            <Botao variante="secundario" onClick={() => setConfirmando(false)}>
              Cancelar
            </Botao>
          </div>
        </div>
      )}
    </div>
  )
}
