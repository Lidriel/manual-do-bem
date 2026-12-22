import Link from 'next/link'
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
  itensRodape,
  hrefInicio,
  largura = 'leitura',
  secaoAdmin,
}: ShellPaginaProps) {
  const conteudo = (
    <div
      className={[
        'mx-auto flex min-h-dvh w-full flex-1 flex-col gap-8 px-4 py-6 sm:px-8 sm:py-10',
        largura === 'ampla' ? 'max-w-4xl' : 'max-w-2xl',
      ].join(' ')}
    >
      {!secoesNavegacao && itensNavegacao ? (
        <NavegacaoSite itens={itensNavegacao} hrefInicio={hrefInicio} />
      ) : null}

      <main id="conteudo" tabIndex={-1} className="flex flex-1 flex-col gap-10 focus:outline-none">
        {children}
      </main>

      <footer className="flex flex-col gap-4 border-t border-borda pt-6 text-sm leading-relaxed text-texto-suave">
        {itensRodape && itensRodape.length > 0 ? (
          <nav aria-label="Navegação de rodapé">
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {itensRodape.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-texto-suave underline decoration-borda-forte underline-offset-4 hover:text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
                  >
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <p>
          Conteúdo educativo. Não substitui CRAS, Defensoria, Procon, serviços de saúde ou
          emergência.
        </p>
      </footer>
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
