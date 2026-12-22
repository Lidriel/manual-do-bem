import type { ReactNode } from 'react'

import type { ItemNavegacao, SecaoBarraLateral } from '@/lib/conteudo/tipos'

import { BarraLateral } from './BarraLateral'
import { NavegacaoSite } from './NavegacaoSite'

type ShellPaginaProps = {
  children: ReactNode
  itensNavegacao?: ItemNavegacao[]
  secoesNavegacao?: SecaoBarraLateral[]
  itensRodape?: ItemNavegacao[]
  hrefInicio?: string
  largura?: 'leitura' | 'ampla'
  secaoAdmin?: ReactNode
}

export function ShellPagina({
  children,
  itensNavegacao,
  secoesNavegacao,
  hrefInicio,
  largura = 'leitura',
  secaoAdmin,
}: ShellPaginaProps) {
  const conteudo = (
    <div
      className={[
        'mx-auto flex min-h-dvh w-full flex-1 flex-col gap-8 px-4 py-6 sm:px-8 sm:py-10',
        largura === 'ampla' ? 'max-w-6xl' : 'max-w-5xl',
      ].join(' ')}
    >
      {!secoesNavegacao && itensNavegacao ? (
        <NavegacaoSite itens={itensNavegacao} hrefInicio={hrefInicio} />
      ) : null}

      <main id="conteudo" tabIndex={-1} className="flex flex-1 flex-col gap-10 focus:outline-none">
        {children}
      </main>
    </div>
  )

  return (
    <div className="min-h-dvh bg-fundo">
      <a
        href="#conteudo"
        className="sr-only z-50 bg-destaque px-4 py-3 font-semibold text-destaque-texto focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>

      {secoesNavegacao ? (
        <div className="lg:grid lg:min-h-dvh lg:grid-cols-[264px_minmax(0,1fr)]">
          <BarraLateral secoes={secoesNavegacao} hrefInicio={hrefInicio} secaoAdmin={secaoAdmin} />
          <div className="flex min-w-0 flex-1 flex-col">{conteudo}</div>
        </div>
      ) : (
        conteudo
      )}
    </div>
  )
}
