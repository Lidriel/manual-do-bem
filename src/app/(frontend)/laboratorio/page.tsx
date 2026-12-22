import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

import { AlertaEmergencia } from '@/components/conteudo/AlertaEmergencia'
import { CartaoCapitulo } from '@/components/conteudo/CartaoCapitulo'
import { LeituraCapitulo } from '@/components/conteudo/LeituraCapitulo'
import { ShellPagina } from '@/components/estrutura/ShellPagina'
import { CampoOpcao } from '@/components/raio-x/CampoOpcao'
import { Botao, BotaoLink } from '@/components/ui/Botao'
import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import {
  CANAIS_EMERGENCIA_DEMO,
  NAVEGACAO_DEMO,
  PERGUNTA_RAIO_X_DEMO,
} from '@/conteudo-demo/emergencia'
import { CAPITULOS_DEMO, RESUMOS_CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'
import { MAPA_COMPONENTES_DEMO, MAPA_TELAS_APOIO_DEMO, MAPA_TELAS_DEMO } from '@/conteudo-demo/mapa'
import { eAdmin } from '@/lib/acesso'
import { obterUsuarioAtual } from '@/lib/auth/sessao'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'
import { decidirAcessoLaboratorio } from '@/lib/laboratorio/acesso'
import { laboratorioDisponivel } from '@/lib/laboratorio/disponivel'

export const instant = false

export const metadata: Metadata = {
  title: 'Laboratório visual',
  description: 'Bancada de trabalho visual do Manual do BEM, com dados fictícios.',
  robots: {
    index: false,
    follow: false,
  },
}

const AMOSTRAS_COR = [
  { nome: 'Fundo', classe: 'bg-fundo', token: '--color-fundo' },
  { nome: 'Superfície alta', classe: 'bg-superficie-alta', token: '--color-superficie-alta' },
  { nome: 'Borda', classe: 'bg-borda', token: '--color-borda' },
  { nome: 'Borda forte', classe: 'bg-borda-forte', token: '--color-borda-forte' },
  { nome: 'Texto', classe: 'bg-texto', token: '--color-texto' },
  { nome: 'Texto suave', classe: 'bg-texto-suave', token: '--color-texto-suave' },
  { nome: 'Destaque suave', classe: 'bg-destaque-suave', token: '--color-destaque-suave' },
  { nome: 'Alerta suave', classe: 'bg-alerta-suave', token: '--color-alerta-suave' },
  { nome: 'Alerta borda', classe: 'bg-alerta-borda', token: '--color-alerta-borda' },
  { nome: 'Emergência suave', classe: 'bg-emergencia-suave', token: '--color-emergencia-suave' },
  { nome: 'Emergência texto', classe: 'bg-emergencia-texto', token: '--color-emergencia-texto' },
  { nome: 'Destaque', classe: 'bg-destaque', token: '--color-destaque' },
]

export default async function LaboratorioPage() {
  const disponivel = laboratorioDisponivel(process.env.APP_ENV)
  const usuario = disponivel ? await obterUsuarioAtual() : null
  const decisao = decidirAcessoLaboratorio({
    disponivel,
    autenticado: Boolean(usuario),
    admin: eAdmin(usuario),
  })

  if (decisao === 'login') redirect('/admin/login')
  if (decisao !== 'permitido') notFound()

  const capituloPrincipal = CAPITULOS_DEMO[0]

  return (
    <ShellPagina itensNavegacao={NAVEGACAO_DEMO} largura="ampla">
      <header className="flex flex-col gap-4">
        <Selo variante="alerta">Laboratório visual · dados fictícios</Selo>
        <h1 className="max-w-3xl font-titulo text-4xl leading-[1.05] font-semibold tracking-tight text-texto text-balance sm:text-6xl">
          Um manual para caber no bolso e na vida real.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-texto-suave text-pretty">
          Bancada de trabalho para validar a direção monocromática, tipografia, componentes e telas
          antes de tocar no CMS. Todo o conteúdo desta página é fictício e existe apenas em
          desenvolvimento e preview.
        </p>
        <div className="flex flex-wrap gap-3">
          <BotaoLink href={ROTAS_JORNADA.inicio}>Abrir a jornada de demonstração</BotaoLink>
          <BotaoLink href="#mapa" variante="secundario">
            Mapa do laboratório
          </BotaoLink>
          <BotaoLink href="#componentes" variante="secundario">
            Ver componentes
          </BotaoLink>
        </div>
      </header>

      <section id="mapa" aria-labelledby="titulo-mapa" className="flex scroll-mt-6 flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Selo>Índice do laboratório</Selo>
          <h2 id="titulo-mapa" className="font-titulo text-3xl font-semibold text-texto">
            Mapa do laboratório
          </h2>
          <p className="max-w-2xl text-texto-suave">
            Atalhos para o que já está validável nesta página e para as telas da jornada adaptativa,
            navegáveis com dados fictícios na Fase 3 e explicadas em{' '}
            <code className="font-mono text-sm text-texto">docs/FLUXO-ADAPTATIVO.md</code>. O
            inventário completo de ferramentas fica em{' '}
            <code className="font-mono text-sm text-texto">docs/DIRECAO-VISUAL.md</code>.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <Cartao className="flex flex-col gap-3">
            <h3 className="font-titulo text-xl font-semibold text-texto">
              Componentes nesta página
            </h3>
            <ul className="flex list-none flex-col p-0">
              {MAPA_COMPONENTES_DEMO.map((item) => (
                <li key={item.rotulo}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-destaque underline decoration-destaque/50 underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </Cartao>

          <Cartao className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="font-titulo text-xl font-semibold text-texto">
                Telas da jornada (demonstração)
              </h3>
              <p className="text-sm text-texto-suave">
                As oito telas da jornada e as três telas de apoio estão navegáveis nas rotas
                públicas pela barra lateral, com dados fictícios de demonstração e perfil apenas
                neste aparelho.
              </p>
            </div>
            <ol className="grid list-none gap-3 p-0 sm:grid-cols-2">
              {MAPA_TELAS_DEMO.map((tela, indice) => (
                <li
                  key={tela.nome}
                  className="flex flex-col gap-1.5 border border-borda bg-superficie-alta p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-titulo text-lg font-semibold text-texto">
                      <span
                        className="mr-1.5 font-sans text-sm text-texto-suave"
                        aria-hidden="true"
                      >
                        {indice + 1}.
                      </span>
                      {tela.nome}
                    </h4>
                    <Selo variante="destaque">Disponível</Selo>
                  </div>
                  <p className="text-sm leading-relaxed text-texto-suave">{tela.descricao}</p>
                  <Link
                    href={tela.href}
                    className="inline-flex min-h-11 items-center self-start text-sm font-medium text-destaque underline decoration-destaque/50 underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
                  >
                    Abrir tela
                    <span aria-hidden="true" className="ml-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-1 border-t border-borda pt-4">
              <h3 className="font-titulo text-xl font-semibold text-texto">
                Telas de apoio (demonstração)
              </h3>
              <p className="text-sm text-texto-suave">
                Acessíveis pela barra lateral da jornada, com o mesmo aviso de demonstração.
              </p>
            </div>
            <ol className="grid list-none gap-3 p-0 sm:grid-cols-3">
              {MAPA_TELAS_APOIO_DEMO.map((tela) => (
                <li
                  key={tela.nome}
                  className="flex flex-col gap-1.5 border border-borda bg-superficie-alta p-3.5"
                >
                  <h4 className="font-titulo text-lg font-semibold text-texto">{tela.nome}</h4>
                  <p className="text-sm leading-relaxed text-texto-suave">{tela.descricao}</p>
                  <Link
                    href={tela.href}
                    className="inline-flex min-h-11 items-center self-start text-sm font-medium text-destaque underline decoration-borda-forte underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
                  >
                    Abrir tela
                    <span aria-hidden="true" className="ml-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </Cartao>
        </div>
      </section>

      <section
        id="direcao"
        aria-labelledby="titulo-direcao"
        className="flex scroll-mt-6 flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <Selo>Fundação</Selo>
          <h2 id="titulo-direcao" className="font-titulo text-3xl font-semibold text-texto">
            Direção visual — Monocromo claro
          </h2>
          <p className="max-w-2xl text-texto-suave">
            Papel branco, tinta preta e cinzas neutros, sem nenhuma cor. Janelas retas de borda
            fina, sem sombra, com tipografia editorial e leitura confortável no celular. Emergência
            vira bloco invertido; atenção usa borda grossa, ícone e rótulo.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              titulo: 'Clareza antes de pressa',
              texto: 'Uma ideia por bloco, frases curtas e ações que cabem no dia de hoje.',
            },
            {
              titulo: 'Dignidade no centro',
              texto: 'Sem julgamento, sem culpa e sem promessa de enriquecimento.',
            },
            {
              titulo: 'Urgência tem prioridade',
              texto: 'Emergência nunca fica escondida no meio de um texto longo.',
            },
          ].map((principio) => (
            <Cartao key={principio.titulo} className="flex flex-col gap-2">
              <h3 className="font-titulo text-xl font-semibold text-texto">{principio.titulo}</h3>
              <p className="text-sm leading-relaxed text-texto-suave">{principio.texto}</p>
            </Cartao>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold tracking-wide text-texto-suave uppercase">
            Paleta e tokens
          </h3>
          <ul className="grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-4">
            {AMOSTRAS_COR.map((cor) => (
              <li
                key={cor.nome}
                className="flex items-center gap-3 border border-borda bg-superficie p-2.5"
              >
                <span
                  aria-hidden="true"
                  className={`size-9 shrink-0 border border-borda ${cor.classe}`}
                />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-texto">{cor.nome}</span>
                  <span className="block truncate font-mono text-[11px] text-texto-suave">
                    {cor.token}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <Cartao className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-titulo text-4xl leading-none font-semibold text-texto sm:text-5xl">
              Título editorial
            </h3>
            <p className="text-sm text-texto-suave">Iowan Old Style / Palatino / Georgia</p>
          </div>
          <div className="border-t border-borda pt-4">
            <p className="text-base leading-relaxed text-texto sm:text-lg">
              Corpo de leitura em pilha do sistema, base de 17–18 px no celular, entrelinha generosa
              e parágrafos curtos para ler no ônibus.
            </p>
            <p className="mt-2 text-sm text-texto-suave">
              Texto de apoio: usados em metadados, datas e orientações dentro dos componentes.
            </p>
          </div>
        </Cartao>
      </section>

      <section
        id="componentes"
        aria-labelledby="titulo-componentes"
        className="flex scroll-mt-6 flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <Selo>Kit inicial</Selo>
          <h2 id="titulo-componentes" className="font-titulo text-3xl font-semibold text-texto">
            Componentes
          </h2>
          <p className="max-w-2xl text-texto-suave">
            Peças reutilizáveis que recebem dados via props. O mesmo componente vai para o
            laboratório (fonte fictícia) e para as rotas reais (CMS) na Fase 4.
          </p>
        </div>

        <Cartao className="flex flex-col gap-4">
          <h3 className="font-titulo text-xl font-semibold text-texto">Botões e links</h3>
          <div className="flex flex-wrap items-center gap-3">
            <Botao>Salvar meus dados</Botao>
            <Botao variante="secundario">Ver depois</Botao>
            <Botao variante="fantasma">Cancelar</Botao>
            <Botao disabled>Indisponível</Botao>
          </div>
          <div className="flex flex-wrap items-center gap-4 border-t border-borda pt-4 text-sm">
            <BotaoLink href="#componentes" variante="secundario">
              Link em botão
            </BotaoLink>
            <a
              href="#componentes"
              className="inline-flex min-h-11 items-center text-destaque underline decoration-destaque/50 underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
            >
              Link em texto
            </a>
          </div>
        </Cartao>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold tracking-wide text-texto-suave uppercase">
            Cartões de catálogo
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {RESUMOS_CAPITULOS_DEMO.map((resumo) => (
              <CartaoCapitulo key={resumo.slug} capitulo={resumo} href="#leitura" />
            ))}
          </div>
        </div>

        <div id="leitura" className="scroll-mt-6">
          <Cartao className="flex flex-col gap-6 p-5 sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-borda pb-4">
              <h3 className="text-sm font-semibold tracking-wide text-texto-suave uppercase">
                Leitura de capítulo
              </h3>
              <Selo variante="alerta">Exemplo fictício</Selo>
            </div>
            <LeituraCapitulo capitulo={capituloPrincipal} nivelTitulo={2} />
          </Cartao>
        </div>

        <div id="emergencia" className="flex scroll-mt-6 flex-col gap-3">
          <h3 className="text-sm font-semibold tracking-wide text-texto-suave uppercase">
            Alerta de emergência
          </h3>
          <AlertaEmergencia
            titulo="Se houver risco agora, procure ajuda antes de continuar lendo."
            texto="Este alerta aparece no topo de qualquer recomendação quando há sinal de emergência, independente das demais respostas."
            canais={CANAIS_EMERGENCIA_DEMO}
            nota="Demonstração — canais fictícios"
            hrefSocorro="#leitura"
          />
        </div>
      </section>

      <section
        id="raio-x"
        aria-labelledby="titulo-raiox"
        className="flex scroll-mt-6 flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <Selo>Raio-X</Selo>
          <h2 id="titulo-raiox" className="font-titulo text-3xl font-semibold text-texto">
            Campos de resposta
          </h2>
          <p className="max-w-2xl text-texto-suave">
            Opções grandes, com alvo de toque confortável e estado selecionado em preto e branco,
            marcado por borda e barra lateral além da cor. As respostas ficam no aparelho e nunca
            são enviadas ao servidor. O fluxo completo está em{' '}
            <Link
              href={ROTAS_JORNADA.raiox}
              className="inline-flex min-h-11 items-center text-destaque underline decoration-destaque/50 underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
            >
              Raio-X de demonstração
            </Link>
            .
          </p>
        </div>

        <Cartao className="flex flex-col gap-5">
          <fieldset className="flex flex-col gap-3 border-0 p-0">
            <legend className="font-titulo text-xl font-semibold text-texto">
              {PERGUNTA_RAIO_X_DEMO.titulo}
            </legend>
            <p className="text-sm text-texto-suave">{PERGUNTA_RAIO_X_DEMO.descricao}</p>
            <div className="flex flex-col gap-2.5">
              {PERGUNTA_RAIO_X_DEMO.opcoes.map((opcao, indice) => (
                <CampoOpcao
                  key={opcao.valor}
                  name="exemplo-radio"
                  value={opcao.valor}
                  titulo={opcao.titulo}
                  descricao={opcao.descricao}
                  defaultChecked={indice === 0}
                />
              ))}
              <CampoOpcao
                name="exemplo-radio"
                value="outro-desabilitado"
                titulo="Opção indisponível"
                descricao="Estado desabilitado para conferir contraste."
                disabled
              />
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-3 border-t border-borda p-0 pt-5">
            <legend className="font-titulo text-xl font-semibold text-texto">
              Pode marcar mais de uma
            </legend>
            <div className="flex flex-col gap-2.5">
              <CampoOpcao
                tipo="checkbox"
                name="exemplo-checkbox"
                value="documentos"
                titulo="Tenho documentos guardados"
                descricao="Exemplo de múltipla escolha."
                defaultChecked
              />
              <CampoOpcao
                tipo="checkbox"
                name="exemplo-checkbox"
                value="comprovantes"
                titulo="Guardo comprovantes de contas"
              />
            </div>
          </fieldset>
        </Cartao>
      </section>
    </ShellPagina>
  )
}
