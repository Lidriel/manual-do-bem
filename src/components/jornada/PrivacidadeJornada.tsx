'use client'

import { BotaoLink } from '@/components/ui/Botao'
import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

import { ApagarDadosJornada } from './ApagarDadosJornada'
import { AvisoModoSalvamento } from './AvisoModoSalvamento'
import { useSessaoJornada } from './SessaoJornadaProvider'

export function PrivacidadeJornada() {
  const sessao = useSessaoJornada()
  const { carregado, consentimento, armazenamentoDisponivel, temPerfil, progresso } = sessao

  if (!carregado) {
    return (
      <Cartao>
        <p className="text-texto-suave">Verificando o que está guardado neste aparelho…</p>
      </Cartao>
    )
  }

  const lidos = progresso.lidos.length

  return (
    <div className="flex flex-col gap-8">
      <Cartao className="flex flex-col gap-4" destaque>
        <div className="flex flex-wrap items-center gap-2">
          <Selo variante="destaque">Situação agora</Selo>
          <span className="text-sm text-texto-suave">Neste aparelho</span>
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
      </Cartao>

      <div className="grid gap-4 sm:grid-cols-2">
        <Cartao className="flex flex-col gap-3">
          <Selo>Fica só aqui</Selo>
          <h2 className="font-titulo text-xl font-semibold text-texto">
            O que fica neste aparelho
          </h2>
          <ul className="flex list-none flex-col gap-2 p-0 text-sm leading-relaxed text-texto-suave">
            <li>• Respostas do Raio-X e condições que elas ativam.</li>
            <li>• Progresso de leitura: capítulos lidos e último capítulo aberto.</li>
            <li>• A sua escolha de salvar ou não neste aparelho.</li>
          </ul>
          <p className="text-xs leading-relaxed text-texto-suave">
            Tudo fica no <code className="font-mono text-texto">localStorage</code> do navegador, na
            chave <code className="font-mono text-texto">manual-do-bem:estado</code> (versão 1).
          </p>
        </Cartao>

        <Cartao className="flex flex-col gap-3">
          <Selo variante="destaque">Nunca sai daqui</Selo>
          <h2 className="font-titulo text-xl font-semibold text-texto">O que nunca é enviado</h2>
          <ul className="flex list-none flex-col gap-2 p-0 text-sm leading-relaxed text-texto-suave">
            <li>• Suas respostas não vão para servidores, banco de dados ou logs.</li>
            <li>• Não há login, cadastro nem cookies de rastreamento.</li>
            <li>• O endereço da página nunca recebe respostas suas.</li>
            <li>• O cálculo das recomendações acontece no seu próprio navegador.</li>
          </ul>
        </Cartao>
      </div>

      <Cartao className="flex flex-col gap-4">
        <h2 className="font-titulo text-2xl font-semibold text-texto">Apagar meus dados</h2>
        <p className="leading-relaxed text-texto-suave text-pretty">
          Você pode apagar a qualquer momento todas as respostas do Raio-X e o progresso de leitura
          guardados neste aparelho. O manual continua funcionando, só que sem os seus dados.
        </p>
        <ApagarDadosJornada />
      </Cartao>

      <div className="flex flex-wrap gap-3">
        <BotaoLink href={ROTAS_JORNADA.inicio} variante="secundario">
          Voltar ao início
        </BotaoLink>
        <BotaoLink href={ROTAS_JORNADA.raiox} variante="secundario">
          Fazer o Raio-X
        </BotaoLink>
      </div>
    </div>
  )
}
