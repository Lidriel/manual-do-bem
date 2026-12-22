'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'

import type { ItemBarraLateral, SecaoBarraLateral } from '@/lib/conteudo/tipos'

type BarraLateralProps = {
  secoes: SecaoBarraLateral[]
  hrefInicio?: string
  nome?: string
  assinatura?: string
  secaoAdmin?: ReactNode
}

function normalizarCaminho(caminho: string): string {
  if (caminho.length > 1 && caminho.endsWith('/')) return caminho.slice(0, -1)
  return caminho
}

function itemEstaAtivo(item: ItemBarraLateral, caminhoAtual: string): boolean {
  const atual = normalizarCaminho(caminhoAtual)
  const alvo = normalizarCaminho(item.href)
  if (atual === alvo) return true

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
      <span className="font-semibold tracking-wide text-texto">{item.enfase}</span>
      {depois.join(item.enfase)}
    </>
  )
}

function Marca({
  href,
  nome,
  assinatura,
  onNavegar,
}: {
  href: string
  nome: string
  assinatura: string
  onNavegar?: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onNavegar}
      className="inline-flex min-h-11 items-center gap-3 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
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
  )
}

function ConteudoBarra({
  secoes,
  caminhoAtual,
  hrefInicio,
  nome,
  assinatura,
  onNavegar,
  secaoAdmin,
}: {
  secoes: SecaoBarraLateral[]
  caminhoAtual: string
  hrefInicio: string
  nome: string
  assinatura: string
  onNavegar?: () => void
  secaoAdmin?: ReactNode
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-borda px-5 py-4">
        <Marca href={hrefInicio} nome={nome} assinatura={assinatura} onNavegar={onNavegar} />
      </div>

      <nav aria-label="Navegação principal" className="flex flex-1 flex-col py-3">
        {secoes.map((secao, indiceSecao) => (
          <ul
            key={secao.itens.map((item) => item.href).join('|')}
            className={
              indiceSecao > 0
                ? 'mt-3 flex list-none flex-col border-t border-borda pt-3'
                : 'flex list-none flex-col'
            }
          >
            {secao.itens.map((item) => {
              const ativo = itemEstaAtivo(item, caminhoAtual)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavegar}
                    aria-current={ativo ? 'page' : undefined}
                    className={[
                      'flex min-h-11 items-center border-l-2 px-5 py-2 text-[0.95rem] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-destaque',
                      ativo
                        ? 'border-destaque bg-superficie-alta text-texto'
                        : 'border-transparent text-texto-suave hover:border-borda-forte hover:bg-superficie-alta hover:text-texto',
                    ].join(' ')}
                  >
                    <span className="text-pretty">
                      <RotuloItem item={item} />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        ))}
        {secaoAdmin}
      </nav>
    </div>
  )
}

function IconeMenu() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function BarraLateral({
  secoes,
  hrefInicio = '/',
  nome = 'Manual do BEM',
  assinatura = 'Brasileiro Emergente',
  secaoAdmin,
}: BarraLateralProps) {
  const caminhoAtual = usePathname() ?? ''
  // Guarda a rota em que a gaveta foi aberta: ao navegar, ela fecha sozinha.
  const [abertoEm, setAbertoEm] = useState<string | null>(null)
  const aberto = abertoEm === caminhoAtual
  const dialogoRef = useRef<HTMLDialogElement>(null)
  const botaoRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialogo = dialogoRef.current
    if (!dialogo) return
    if (aberto && !dialogo.open) dialogo.showModal()
    if (!aberto && dialogo.open) dialogo.close()
  }, [aberto])

  const abrir = () => setAbertoEm(caminhoAtual)
  const fechar = () => setAbertoEm(null)

  const aoClicarDialogo = (evento: MouseEvent<HTMLDialogElement>) => {
    if (evento.target === evento.currentTarget) fechar()
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-borda bg-fundo px-4 py-2 lg:hidden">
        <Marca href={hrefInicio} nome={nome} assinatura={assinatura} />
        <button
          ref={botaoRef}
          type="button"
          aria-expanded={aberto}
          aria-controls="menu-lateral"
          onClick={abrir}
          className="inline-flex min-h-11 items-center gap-2 border border-borda-forte px-3 text-sm font-semibold text-texto transition-colors hover:bg-superficie-alta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
        >
          <IconeMenu />
          Menu
        </button>
      </header>

      <dialog
        ref={dialogoRef}
        id="menu-lateral"
        aria-label="Menu de navegação"
        onClose={fechar}
        onClick={aoClicarDialogo}
        className="m-0 h-dvh max-h-none w-[min(20rem,85vw)] max-w-none border-0 border-r border-borda bg-fundo p-0 text-texto backdrop:bg-destaque/50 lg:hidden"
      >
        {aberto ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-borda px-4 py-2">
              <span className="font-titulo text-lg font-semibold text-texto">Menu</span>
              <button
                type="button"
                onClick={fechar}
                className="inline-flex min-h-11 items-center border border-borda-forte px-3 text-sm font-semibold text-texto transition-colors hover:bg-superficie-alta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
              >
                Fechar
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <ConteudoBarra
                secoes={secoes}
                caminhoAtual={caminhoAtual}
                hrefInicio={hrefInicio}
                nome={nome}
                assinatura={assinatura}
                onNavegar={fechar}
                secaoAdmin={secaoAdmin}
              />
            </div>
          </div>
        ) : null}
      </dialog>

      <aside className="hidden border-r border-borda bg-fundo lg:sticky lg:top-0 lg:block lg:h-dvh lg:overflow-y-auto">
        <ConteudoBarra
          secoes={secoes}
          caminhoAtual={caminhoAtual}
          hrefInicio={hrefInicio}
          nome={nome}
          assinatura={assinatura}
          secaoAdmin={secaoAdmin}
        />
      </aside>
    </>
  )
}
