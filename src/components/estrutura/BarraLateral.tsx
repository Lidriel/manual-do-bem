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
      <span className="bl-emphasis">{item.enfase}</span>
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
    <Link href={href} onClick={onNavegar} className="bl-brand-link">
      <span aria-hidden="true" className="bl-brand-letter">
        B
      </span>
      <span className="bl-brand-text">
        <span className="bl-brand-name">{nome}</span>
        <span className="bl-brand-signature">{assinatura}</span>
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
    <div className="bl-content">
      <div className="bl-brand-wrap">
        <Marca href={hrefInicio} nome={nome} assinatura={assinatura} onNavegar={onNavegar} />
      </div>

      <nav aria-label="Navegação principal" className="bl-nav">
        {secoes.map((secao) => (
          <ul key={secao.itens.map((item) => item.href).join('|')} className="bl-section">
            {secao.itens.map((item) => {
              const ativo = itemEstaAtivo(item, caminhoAtual)
              return (
                <li key={item.href} className="bl-item">
                  <Link
                    href={item.href}
                    onClick={onNavegar}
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
        ))}
        {secaoAdmin}
      </nav>
    </div>
  )
}

function IconeMenu() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="bl-menu-icon" fill="none">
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
      <header className="bl bl-mobile-header">
        <Marca href={hrefInicio} nome={nome} assinatura={assinatura} />
        <button
          ref={botaoRef}
          type="button"
          aria-expanded={aberto}
          aria-controls="menu-lateral"
          onClick={abrir}
          className="bl-menu-button"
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
        className="bl bl-dialog"
      >
        {aberto ? (
          <div className="bl-dialog-content">
            <div className="bl-dialog-top">
              <span className="bl-dialog-title">Menu</span>
              <button type="button" onClick={fechar} className="bl-close-button">
                Fechar
              </button>
            </div>
            <div className="bl-dialog-scroll">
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

      <aside className="bl bl-aside">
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
