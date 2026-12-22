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
  if (alvo === '/admin/painel' && atual === '/admin') return true
  if (alvo === '/admin/sair') return false
  if (atual.startsWith(`${alvo}/`)) return true

  return (item.tambemAtivoEm ?? []).some((prefixo) => {
    const base = normalizarCaminho(prefixo)
    return atual === base || atual.startsWith(`${base}/`)
  })
}

function RotuloItem({ item }: { item: ItemBarraLateral }) {
  if (!item.enfase || !item.rotulo.includes(item.enfase)) {
    return <>{item.rotulo}</>
  }

  const [antes, ...depois] = item.rotulo.split(item.enfase)
  return (
    <>
      {antes}
      <span className="bl-emphasis">{item.enfase}</span>
      {depois.join(item.enfase)}
    </>
  )
}

export function SecaoAdminNav({ itens }: { itens: ItemBarraLateral[] }) {
  const caminhoAtual = usePathname() ?? ''

  return (
    <ul className="bl-admin-section">
      <li className="bl-admin-label" aria-hidden="false">
        Admin
      </li>
      {itens.map((item) => {
        const ativo = itemAdminAtivo(item, caminhoAtual)
        return (
          <li key={item.href} className="bl-item">
            <Link
              href={item.href}
              prefetch={false}
              aria-current={ativo ? 'page' : undefined}
              className="bl-link"
            >
              <span className="bl-link-text">
                <RotuloItem item={item} />
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
