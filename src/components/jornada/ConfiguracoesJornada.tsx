'use client'

import { BotaoLink } from '@/components/ui/Botao'
import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

import { ApagarDadosJornada } from './ApagarDadosJornada'
import { AvisoModoSalvamento } from './AvisoModoSalvamento'
import { useSessaoJornada } from './SessaoJornadaProvider'

export function ConfiguracoesJornada() {
  const sessao = useSessaoJornada()
  const { carregado, consentimento, armazenamentoDisponivel, temPerfil, progresso } = sessao

  if (!carregado) {
    return (
      <Cartao>
        <p className="text-texto-suave">Carregando as configurações deste aparelho…</p>
      </Cartao>
    )
  }

  const lidos = progresso.lidos.length

  return (
    <div className="flex flex-col gap-8">
      <Cartao className="flex flex-col gap-4" destaque>
        <div className="flex flex-wrap items-center gap-2">
          <Selo variante="destaque">Aparência</Selo>
          <span className="text-sm text-texto-suave">Tema claro monocromático</span>
        </div>
        <h2 className="font-titulo text-2xl font-semibold text-texto">Preto no branco</h2>
        <p className="leading-relaxed text-texto-suave text-pretty">
          O Manual do BEM usa tema claro em preto e branco, sem alternância de tema. A urgência
          aparece por bloco invertido, borda grossa, ícone e rótulo — não depende de cor.
        </p>
        <div aria-hidden="true" className="grid grid-cols-2 border border-borda sm:max-w-md">
          <div className="flex min-h-16 items-center justify-center border-r border-borda bg-texto px-3 text-sm font-semibold text-destaque-texto">
            emergência
          </div>
          <div className="flex min-h-16 items-center justify-center border-l-4 border-alerta-borda bg-alerta-suave px-3 text-sm font-semibold text-alerta-texto">
            atenção
          </div>
        </div>
        <p className="text-sm leading-relaxed text-texto-suave">
          Não há preferência de tema guardada neste aparelho: a aparência é sempre esta.
        </p>
      </Cartao>

      <Cartao className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Selo>Dados neste aparelho</Selo>
          <span className="text-sm text-texto-suave">Somente no seu navegador</span>
        </div>
        <h2 className="font-titulo text-2xl font-semibold text-texto">
          O que está guardado neste aparelho
        </h2>
        <ul className="flex list-none flex-col gap-2 p-0 text-sm leading-relaxed text-texto">
          <li>
            <strong className="font-semibold">Respostas do Raio-X:</strong>{' '}
            {temPerfil ? 'um perfil respondido está guardado.' : 'nenhuma resposta guardada.'}
          </li>
          <li>
            <strong className="font-semibold">Progresso de leitura:</strong> {lidos}{' '}
            {lidos === 1 ? 'capítulo marcado como lido' : 'capítulos marcados como lidos'}.
          </li>
          <li>
            <strong className="font-semibold">Modo de uso:</strong>{' '}
            {consentimento && armazenamentoDisponivel
              ? 'salvando neste aparelho com o seu consentimento.'
              : armazenamentoDisponivel
                ? 'sem salvar (só nesta sessão).'
                : 'armazenamento local indisponível neste navegador.'}
          </li>
        </ul>
        <AvisoModoSalvamento />
        <div className="flex flex-wrap gap-3">
          <BotaoLink href={ROTAS_JORNADA.privacidade} variante="secundario">
            Ver privacidade
          </BotaoLink>
          <BotaoLink href={ROTAS_JORNADA.progresso} variante="secundario">
            Ver progresso
          </BotaoLink>
        </div>
      </Cartao>

      <Cartao className="flex flex-col gap-4">
        <h2 className="font-titulo text-2xl font-semibold text-texto">Apagar meus dados</h2>
        <p className="leading-relaxed text-texto-suave text-pretty">
          Você pode apagar a qualquer momento todas as respostas do Raio-X e o progresso de leitura
          guardados neste aparelho. O manual continua funcionando, só que sem os seus dados.
        </p>
        <ApagarDadosJornada />
      </Cartao>
    </div>
  )
}
