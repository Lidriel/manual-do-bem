'use client'

import { useState } from 'react'

import { CartaoRecomendado } from '@/components/jornada/CartaoRecomendado'
import { useSessaoJornada } from '@/components/jornada/SessaoJornadaProvider'
import { AlertaEmergencia } from '@/components/conteudo/AlertaEmergencia'
import { CampoOpcao } from '@/components/raio-x/CampoOpcao'
import { Botao, BotaoLink } from '@/components/ui/Botao'
import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import type { CanalEmergencia, CapituloResumo } from '@/lib/conteudo/tipos'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'
import { recomendar, type Recomendacao } from '@/lib/raio-x/motor'
import {
  ETAPAS_RAIO_X,
  definirResposta,
  limparRespostasInativas,
  perguntasAtivas,
} from '@/lib/raio-x/perguntas'
import { normalizarPerfil, type CampoPerfil, type Habito, type Perfil } from '@/lib/raio-x/perfil'

type EtapaFluxo = 'introducao' | 'consentimento' | 'perguntas' | 'resultado'

type FluxoRaioXProps = {
  capitulos: CapituloResumo[]
  canaisEmergencia: CanalEmergencia[]
}

export function FluxoRaioX({ capitulos, canaisEmergencia }: FluxoRaioXProps) {
  const sessao = useSessaoJornada()
  const [etapa, setEtapa] = useState<EtapaFluxo>('introducao')
  const [rascunho, setRascunho] = useState<Perfil>({})
  const [indice, setIndice] = useState(0)
  const [salvar, setSalvar] = useState(true)
  const [resultado, setResultado] = useState<Recomendacao | null>(null)

  const perguntas = perguntasAtivas(rascunho)
  const indiceSeguro = Math.min(indice, Math.max(perguntas.length - 1, 0))
  const perguntaAtual = perguntas[indiceSeguro]
  const etapaPergunta = perguntaAtual
    ? ETAPAS_RAIO_X.find((item) => item.id === perguntaAtual.etapa)
    : undefined

  const iniciar = () => {
    setRascunho(sessao.perfil)
    setIndice(0)
    setResultado(null)
    setEtapa('consentimento')
  }

  const responder = (campo: CampoPerfil, valor: string | string[] | undefined) => {
    const proximo = limparRespostasInativas(definirResposta(rascunho, campo, valor))
    setRascunho(proximo)
  }

  const alternarHabito = (valor: string) => {
    const atuais: Habito[] = rascunho.habitos ?? []
    const habito = valor as Habito
    const proximos = atuais.includes(habito)
      ? atuais.filter((item) => item !== habito)
      : [...atuais, habito]
    responder('habitos', proximos.length > 0 ? proximos : undefined)
  }

  const finalizar = () => {
    const perfilFinal = limparRespostasInativas(normalizarPerfil(rascunho))
    sessao.concluirRaioX(perfilFinal, salvar)
    setResultado(recomendar(perfilFinal, capitulos))
    setEtapa('resultado')
  }

  const avancar = () => {
    if (indiceSeguro + 1 >= perguntas.length) {
      finalizar()
      return
    }
    setIndice(indiceSeguro + 1)
  }

  const voltar = () => {
    if (indiceSeguro === 0) {
      setEtapa('consentimento')
      return
    }
    setIndice(indiceSeguro - 1)
  }

  const pular = () => {
    if (!perguntaAtual) return
    const semResposta = limparRespostasInativas(
      definirResposta(rascunho, perguntaAtual.id, undefined),
    )
    setRascunho(semResposta)
    if (indiceSeguro + 1 >= perguntasAtivas(semResposta).length) {
      const perfilFinal = limparRespostasInativas(normalizarPerfil(semResposta))
      sessao.concluirRaioX(perfilFinal, salvar)
      setResultado(recomendar(perfilFinal, capitulos))
      setEtapa('resultado')
      return
    }
    setIndice(indiceSeguro + 1)
  }

  const refazer = () => {
    setRascunho({})
    setIndice(0)
    setResultado(null)
    setEtapa('introducao')
  }

  // Etapa 1 — introdução
  if (etapa === 'introducao') {
    return (
      <Cartao className="flex flex-col gap-5" destaque>
        <Selo variante="destaque">Primeiro passo</Selo>
        <h2 className="font-titulo text-3xl leading-tight font-semibold text-texto text-balance">
          {sessao.temPerfil
            ? 'Você já tem um manual montado. Quer atualizar suas respostas?'
            : 'Vamos montar o seu manual em poucos minutos?'}
        </h2>
        <p className="leading-relaxed text-texto-suave text-pretty">
          São três etapas curtas: o que está urgente agora, como é a sua casa e o seu trabalho, e o
          que pesa no bolso. Todas as perguntas são opcionais e você pode pular qualquer uma.
        </p>
        <ul className="flex list-none flex-col gap-2 p-0 text-sm leading-relaxed text-texto-suave">
          <li className="flex gap-2">
            <span aria-hidden="true" className="text-destaque">
              •
            </span>
            As respostas ficam somente no seu aparelho, nunca são enviadas para a internet.
          </li>
          <li className="flex gap-2">
            <span aria-hidden="true" className="text-destaque">
              •
            </span>
            O manual só mostra capítulos e trechos que combinam com o que você respondeu.
          </li>
          <li className="flex gap-2">
            <span aria-hidden="true" className="text-destaque">
              •
            </span>
            Se houver sinal de emergência, a ajuda vem antes de qualquer outra recomendação.
          </li>
        </ul>
        <div className="flex flex-wrap gap-3">
          <Botao onClick={iniciar}>
            {sessao.temPerfil ? 'Refazer minhas respostas' : 'Começar'}
          </Botao>
          {sessao.temPerfil ? (
            <BotaoLink href={ROTAS_JORNADA.meuManual} variante="secundario">
              Ver meu manual
            </BotaoLink>
          ) : null}
        </div>
      </Cartao>
    )
  }

  // Etapa 2 — consentimento
  if (etapa === 'consentimento') {
    const podeSalvar = sessao.carregado && sessao.armazenamentoDisponivel
    return (
      <Cartao className="flex flex-col gap-5" destaque>
        <Selo variante="destaque">Consentimento</Selo>
        <h2 className="font-titulo text-3xl leading-tight font-semibold text-texto text-balance">
          Onde ficam as suas respostas?
        </h2>
        <p className="leading-relaxed text-texto-suave text-pretty">
          O Manual do BEM não tem login e não envia respostas para nenhum servidor. Você escolhe se
          quer guardar suas respostas neste aparelho para continuar de onde parou.
        </p>
        <ul className="flex list-none flex-col gap-2 p-0 text-sm leading-relaxed text-texto-suave">
          <li className="flex gap-2">
            <span aria-hidden="true" className="text-destaque">
              •
            </span>
            <span>
              <strong className="text-texto">Salvar neste aparelho:</strong> as respostas e o
              progresso ficam guardados no navegador deste aparelho e podem ser apagados quando você
              quiser em Privacidade.
            </span>
          </li>
          <li className="flex gap-2">
            <span aria-hidden="true" className="text-destaque">
              •
            </span>
            <span>
              <strong className="text-texto">Continuar sem salvar:</strong> o manual funciona
              normalmente, mas tudo some quando você fechar ou recarregar a página.
            </span>
          </li>
        </ul>

        {sessao.carregado && !sessao.armazenamentoDisponivel ? (
          <p className="rounded-controle border border-alerta-borda bg-alerta-suave px-4 py-3 text-sm leading-relaxed text-alerta-texto">
            Este navegador está sem armazenamento local disponível. Suas respostas vão funcionar só
            enquanto esta página estiver aberta.
          </p>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Botao
            onClick={() => {
              setSalvar(true)
              setEtapa('perguntas')
            }}
            disabled={!podeSalvar}
          >
            Salvar neste aparelho
          </Botao>
          <Botao
            variante="secundario"
            onClick={() => {
              setSalvar(false)
              setEtapa('perguntas')
            }}
          >
            Continuar sem salvar
          </Botao>
          <Botao variante="fantasma" onClick={() => setEtapa('introducao')}>
            Voltar
          </Botao>
        </div>
        <p className="text-xs leading-relaxed text-texto-suave">
          Saiba mais em{' '}
          <a
            href={ROTAS_JORNADA.privacidade}
            className="inline-flex min-h-11 items-center text-destaque underline decoration-destaque/50 underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
          >
            Privacidade
          </a>
          .
        </p>
      </Cartao>
    )
  }

  // Etapa 4 — resultado
  if (etapa === 'resultado' && resultado) {
    const temPrioridades = resultado.prioridades.length > 0
    const itens = temPrioridades ? resultado.prioridades : resultado.trilha

    return (
      <div className="flex flex-col gap-6">
        {resultado.alertas.map((alerta) => (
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

        <Cartao className="flex flex-col gap-4" destaque>
          <Selo variante="destaque">Resultado</Selo>
          <h2 className="font-titulo text-3xl leading-tight font-semibold text-texto text-balance">
            {temPrioridades ? 'Seu manual está pronto' : 'Sua trilha geral para começar'}
          </h2>
          <p className="leading-relaxed text-texto-suave text-pretty">
            {temPrioridades
              ? 'Estes são os capítulos que mais combinam com o seu momento, na ordem de prioridade: primeiro o que protege a sua vida e o seu dinheiro, depois o que ajuda a crescer.'
              : 'As suas respostas não indicaram uma urgência específica. Comece por estes capítulos base; você pode refazer o Raio-X quando quiser.'}
          </p>
          {sessao.consentimento && sessao.armazenamentoDisponivel ? (
            <p className="rounded-controle border border-borda bg-superficie-alta px-4 py-3 text-sm leading-relaxed text-texto-suave">
              Suas respostas foram salvas somente neste aparelho. Você pode apagá-las quando quiser
              em{' '}
              <a
                href={ROTAS_JORNADA.privacidade}
                className="text-destaque underline decoration-destaque/50 underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
              >
                Privacidade
              </a>
              .
            </p>
          ) : (
            <p className="rounded-controle border border-alerta-borda bg-alerta-suave px-4 py-3 text-sm leading-relaxed text-alerta-texto">
              {salvar
                ? 'Não foi possível salvar neste aparelho. Suas respostas valem só enquanto esta página estiver aberta.'
                : 'Você escolheu continuar sem salvar. Suas respostas valem só enquanto esta página estiver aberta.'}
            </p>
          )}
        </Cartao>

        {itens.length > 0 ? (
          <section aria-labelledby="titulo-prioridades-raiox" className="flex flex-col gap-4">
            <h3
              id="titulo-prioridades-raiox"
              className="font-titulo text-2xl font-semibold text-texto"
            >
              {temPrioridades ? 'Prioridades para você' : 'Comece por aqui'}
            </h3>
            <ol className="flex list-none flex-col gap-4 p-0">
              {itens.map((item, posicao) => (
                <li key={`${item.capitulo.slug}-${item.topico}`}>
                  <CartaoRecomendado item={item} posicao={posicao + 1} />
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <Cartao>
            <p className="text-texto-suave">
              Nenhum capítulo publicado no catálogo de demonstração corresponde a estas respostas
              por enquanto.
            </p>
          </Cartao>
        )}

        <div className="flex flex-wrap gap-3">
          <BotaoLink href={ROTAS_JORNADA.meuManual}>Abrir meu manual</BotaoLink>
          <BotaoLink href={ROTAS_JORNADA.manual} variante="secundario">
            Ver manual completo
          </BotaoLink>
          <Botao variante="secundario" onClick={refazer}>
            Refazer Raio-X
          </Botao>
        </div>
      </div>
    )
  }

  // Etapa 3 — perguntas
  if (!perguntaAtual) {
    return null
  }

  const posicao = indiceSeguro + 1
  const total = perguntas.length
  const selecionada = rascunho[perguntaAtual.id]
  const ehUltima = posicao >= total

  return (
    <Cartao className="flex flex-col gap-5" destaque>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Selo variante="destaque">
            {etapaPergunta?.titulo ?? 'Pergunta'} · {posicao} de {total}
          </Selo>
          {salvar ? (
            <span className="text-xs text-texto-suave">Modo salvar neste aparelho</span>
          ) : (
            <span className="text-xs text-alerta">Modo sem salvar (só nesta sessão)</span>
          )}
        </div>
        <div
          role="progressbar"
          aria-label="Progresso do Raio-X"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={posicao}
          className="h-2 w-full overflow-hidden rounded-full bg-superficie-alta"
        >
          <div
            className="h-full rounded-full bg-destaque transition-[width] duration-200"
            style={{ width: `${(posicao / total) * 100}%` }}
          />
        </div>
      </div>

      <fieldset className="flex flex-col gap-3 border-0 p-0">
        <legend className="font-titulo text-2xl leading-tight font-semibold text-texto text-balance">
          {perguntaAtual.titulo}
        </legend>
        {perguntaAtual.descricao ? (
          <p className="text-sm leading-relaxed text-texto-suave">{perguntaAtual.descricao}</p>
        ) : null}
        {perguntaAtual.condicional ? (
          <p className="text-xs text-texto-suave">
            Esta pergunta aparece por causa das suas respostas anteriores.
          </p>
        ) : null}
        <div className="mt-1 flex flex-col gap-2.5">
          {perguntaAtual.opcoes.map((opcao) => {
            if (perguntaAtual.tipo === 'checkbox') {
              const marcada =
                Array.isArray(selecionada) && (selecionada as string[]).includes(opcao.valor)
              return (
                <CampoOpcao
                  key={opcao.valor}
                  tipo="checkbox"
                  name={perguntaAtual.id}
                  value={opcao.valor}
                  titulo={opcao.titulo}
                  descricao={opcao.descricao}
                  checked={marcada}
                  onChange={() => alternarHabito(opcao.valor)}
                />
              )
            }
            return (
              <CampoOpcao
                key={opcao.valor}
                tipo="radio"
                name={perguntaAtual.id}
                value={opcao.valor}
                titulo={opcao.titulo}
                descricao={opcao.descricao}
                checked={selecionada === opcao.valor}
                onChange={() => responder(perguntaAtual.id, opcao.valor)}
              />
            )
          })}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-3 border-t border-borda pt-4">
        <Botao variante="secundario" onClick={voltar}>
          Voltar
        </Botao>
        <Botao variante="fantasma" onClick={pular}>
          Pular esta pergunta
        </Botao>
        <Botao className="ml-auto" onClick={avancar}>
          {ehUltima ? 'Ver meu resultado' : 'Avançar'}
        </Botao>
      </div>
      <p className="text-xs leading-relaxed text-texto-suave">
        Nenhuma resposta é obrigatória. Suas respostas não saem deste aparelho.
      </p>
    </Cartao>
  )
}
