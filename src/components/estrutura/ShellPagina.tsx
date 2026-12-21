import type { ReactNode } from 'react'

import type { ItemNavegacao } from '@/lib/conteudo/tipos'

import { NavegacaoSite } from './NavegacaoSite'

type ShellPaginaProps = {
  children: ReactNode
  itensNavegacao: ItemNavegacao[]
  largura?: 'leitura' | 'ampla'
}

export function ShellPagina({ children, itensNavegacao, largura = 'leitura' }: ShellPaginaProps) {
  return (
    <div className="min-h-dvh bg-fundo">
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-controle bg-destaque px-4 py-3 font-semibold text-destaque-texto focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>

      <div
        className={[
          'mx-auto flex min-h-dvh w-full flex-col gap-8 px-4 py-5 sm:px-8 sm:py-8',
          largura === 'ampla' ? 'max-w-4xl' : 'max-w-2xl',
        ].join(' ')}
      >
        <NavegacaoSite itens={itensNavegacao} />

        <main
          id="conteudo"
          tabIndex={-1}
          className="flex flex-1 flex-col gap-10 focus:outline-none"
        >
          {children}
        </main>

        <footer className="border-t border-borda pt-6 text-sm leading-relaxed text-texto-suave">
          <p>
            Conteúdo educativo. Não substitui CRAS, Defensoria, Procon, serviços de saúde ou
            emergência.
          </p>
        </footer>
      </div>
    </div>
  )
}
