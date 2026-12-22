'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { ItemBarraLateral } from '@/lib/conteudo/tipos'

function normalizarCaminho(caminho: string): string {
  if (caminho.length > 1 && caminho.endsWith('/')) return caminho.slice(0, -1)
  return caminho
}

function itemAdminAtivo(item: ItemBarraLateral, caminhoAtual: string): boolean {
  const atual = normalizarCaminho(caminhoAtual)
  const alvo = normalizarCaminho(item.href)
  if (atual === alvo) return true
  if (alvo.startsWith('/admin/') && alvo !== '/admin/logout') {
    return atual.startsWith(`${alvo}/`)
  }
  return false
}

function RotuloItem({ item }: { item: ItemBarraLateral }) {
  if (!item.enfase || !item.rotulo.includes(item.enfase)) {
    return <>{item.rotulo}</>
  }
  const [antes, ...depois] = item.rotulo.split(item.enfase)
  return (
    <>
      {antes}
      <span className="font-semibold tracking-wide text-texto">{item.enfase}</span>
      {depois.join(item.enfase)}
    </>
  )
}

export function SecaoAdminNav({ itens }: { itens: ItemBarraLateral[] }) {
  const caminhoAtual = usePathname() ?? ''

  return (
    <ul className="mt-3 flex list-none flex-col border-t border-borda pt-3">
      <li className="px-5 pt-1 pb-1.5 text-xs font-semibold tracking-wide text-texto-suave uppercase">
        Admin
      </li>
      {itens.map((item) => {
        const ativo = itemAdminAtivo(item, caminhoAtual)
        const sair = item.href === '/admin/logout'
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              prefetch={false}
              aria-current={ativo ? 'page' : undefined}
              className={[
                'flex min-h-11 items-center border-l-2 px-5 py-2 text-[0.95rem] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-destaque',
                ativo
                  ? 'border-destaque bg-superficie-alta text-texto'
                  : 'border-transparent text-texto-suave hover:border-borda-forte hover:bg-superficie-alta hover:text-texto',
              ].join(' ')}
            >
              <span className="text-pretty">
                {sair ? (
                  <span className="text-texto underline decoration-borda-forte underline-offset-4">
                    {item.rotulo}
                  </span>
                ) : (
                  <RotuloItem item={item} />
                )}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
