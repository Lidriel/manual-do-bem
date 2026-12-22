import type { CapituloPublico } from '@/lib/conteudo/tipos'
import { filtrarBlocosPorPerfil, type CondicaoPerfil } from '@/lib/raio-x/perfil'
import { nomeDoTopico } from '@/lib/raio-x/topicos'

import { Selo } from '../ui/Selo'
import { BlocoConteudo } from './BlocoConteudo'
import { FontesOficiais } from './FontesOficiais'

type LeituraCapituloProps = {
  capitulo: CapituloPublico
  nivelTitulo?: 1 | 2
  /**
   * Condições ativas do perfil local. Quando informado (mesmo vazio), os
   * trechos condicionais (`para`) são filtrados. Quando omitido — como na
   * vitrine visual do laboratório — todos os blocos são exibidos.
   */
  condicoesAtivas?: readonly CondicaoPerfil[]
  /** Marca os trechos condicionais que apareceram por causa do perfil. */
  marcarParaVoce?: boolean
}

function formatarData(dataIso: string): string {
  const [ano, mes, dia] = dataIso.split('-')
  if (!ano || !mes || !dia) return dataIso
  return `${dia}/${mes}/${ano}`
}

export function LeituraCapitulo({
  capitulo,
  nivelTitulo = 1,
  condicoesAtivas,
  marcarParaVoce = false,
}: LeituraCapituloProps) {
  const Titulo = nivelTitulo === 1 ? 'h1' : 'h2'

  const blocos =
    condicoesAtivas === undefined
      ? capitulo.blocos.map((bloco) => ({ bloco, paraVoce: false }))
      : filtrarBlocosPorPerfil(capitulo.blocos, condicoesAtivas)

  return (
    <article className="flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Selo variante="destaque">{capitulo.eixo}</Selo>
          <span className="text-sm text-texto-suave">
            {capitulo.tempoLeituraMinutos} min de leitura
          </span>
        </div>

        <Titulo className="font-titulo text-4xl leading-[1.08] font-semibold tracking-tight text-texto text-balance sm:text-5xl">
          {capitulo.titulo}
        </Titulo>

        <p className="text-lg leading-relaxed text-texto-suave text-pretty">{capitulo.resumo}</p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-texto-suave">
          <p>
            Por <span className="font-semibold text-texto">{capitulo.autor}</span>
          </p>
          <p>
            Revisado em{' '}
            <time dateTime={capitulo.revisadoEm}>{formatarData(capitulo.revisadoEm)}</time>
          </p>
          <p>{capitulo.topicos.map((topico) => `#${nomeDoTopico(topico)}`).join(' · ')}</p>
        </div>
      </header>

      <div className="flex flex-col gap-6 text-[1.0625rem] leading-[1.75] text-texto sm:text-lg">
        {blocos.map(({ bloco, paraVoce }, indice) => {
          const chave = `${bloco.tipo}-${indice}`
          if (paraVoce && marcarParaVoce) {
            return (
              <div
                key={chave}
                className="flex flex-col gap-3 border border-l-4 border-borda border-l-destaque bg-superficie p-4 sm:p-5"
              >
                <Selo variante="destaque">Para você</Selo>
                <BlocoConteudo bloco={bloco} />
              </div>
            )
          }
          return <BlocoConteudo key={chave} bloco={bloco} />
        })}
      </div>

      <FontesOficiais fontes={capitulo.fontes} />
    </article>
  )
}
