import Link from 'next/link'

import type { ItemNavegacao } from '@/lib/conteudo/tipos'

type NavegacaoSiteProps = {
  itens: ItemNavegacao[]
  nome?: string
  assinatura?: string
  hrefInicio?: string
}

export function NavegacaoSite({
  itens,
  nome = 'Manual do BEM',
  assinatura = 'Brasileiro Emergente',
  hrefInicio = '/',
}: NavegacaoSiteProps) {
  return (
    <header className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border border-borda bg-fundo px-4 py-3">
        <Link
          href={hrefInicio}
          className="inline-flex min-h-11 items-center gap-3 py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
        >
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center bg-destaque font-titulo text-lg font-bold text-destaque-texto"
          >
            B
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-titulo text-lg font-semibold text-texto">{nome}</span>
            <span className="text-xs text-texto-suave">{assinatura}</span>
          </span>
        </Link>

        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap items-center gap-1">
            {itens.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center border-l-2 border-transparent px-3 text-sm font-medium text-texto-suave transition-colors hover:border-borda-forte hover:bg-superficie-alta hover:text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
                >
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
