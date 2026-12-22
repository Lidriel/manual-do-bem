'use client'

import { useNav } from '@payloadcms/ui'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import type { GrupoNavAdminRender } from '@/lib/admin/navegacao'

const CONSULTA_DESKTOP = '(min-width: 1025px)'

function itemAtivo(href: string, pathname: string): boolean {
  if (href === '/admin' || href === '/admin/') {
    return pathname === '/admin' || pathname === '/admin/'
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

function ehDesktopAgora(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(CONSULTA_DESKTOP).matches
}

export function NavAdminClient({ grupos }: { grupos: GrupoNavAdminRender[] }) {
  const { navOpen, setNavOpen, navRef } = useNav()
  const pathname = usePathname()
  const [ehDesktop, setEhDesktop] = useState(true)

  useEffect(() => {
    const consulta = window.matchMedia(CONSULTA_DESKTOP)
    const aplicar = () => {
      setEhDesktop(consulta.matches)
      if (consulta.matches) setNavOpen(true)
    }
    aplicar()
    consulta.addEventListener('change', aplicar)
    return () => consulta.removeEventListener('change', aplicar)
  }, [setNavOpen])

  useEffect(() => {
    if (!ehDesktopAgora()) setNavOpen(false)
  }, [pathname, setNavOpen])

  useEffect(() => {
    if (!navOpen || ehDesktop) return
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setNavOpen(false)
    }
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.body.style.overflow = overflowAnterior
      document.removeEventListener('keydown', aoTeclar)
    }
  }, [ehDesktop, navOpen, setNavOpen])

  const fecharNoMobile = () => {
    if (!ehDesktopAgora()) setNavOpen(false)
  }

  return (
    <aside
      className={['nav', 'admin-nav', navOpen && 'nav--nav-open'].filter(Boolean).join(' ')}
      inert={!ehDesktop && !navOpen ? true : undefined}
      aria-label="Menu do painel"
    >
      <button
        type="button"
        className="admin-nav__overlay"
        aria-label="Fechar menu"
        tabIndex={-1}
        onClick={() => setNavOpen(false)}
      />

      <div className="admin-nav__scroll" ref={navRef}>
        <div className="admin-nav__marca">
          <Link href="/admin" className="admin-nav__marca-link" onClick={fecharNoMobile}>
            <span aria-hidden="true" className="admin-nav__letra">
              B
            </span>
            <span className="admin-nav__marca-texto">
              <span className="admin-nav__nome">Manual do BEM</span>
              <span className="admin-nav__assinatura">Painel administrativo</span>
            </span>
          </Link>
          <button type="button" className="admin-nav__fechar" onClick={() => setNavOpen(false)}>
            Fechar
          </button>
        </div>

        <nav aria-label="Navegação do painel" className="admin-nav__nav">
          {grupos.map((grupo, indiceGrupo) => (
            <div className="admin-nav__grupo" key={`${grupo.label}-${indiceGrupo}`}>
              {grupo.label ? <p className="admin-nav__grupo-rotulo">{grupo.label}</p> : null}
              <ul className="admin-nav__lista">
                {grupo.itens.map((item) => {
                  const ativo = itemAtivo(item.href, pathname)
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        prefetch={false}
                        className={[
                          'admin-nav__item',
                          item.href === '/admin/logout' ? 'admin-nav__sair' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        aria-current={ativo ? 'page' : undefined}
                        onClick={fecharNoMobile}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="admin-nav__rodape">
          <Link href="/" prefetch={false} className="admin-nav__item" onClick={fecharNoMobile}>
            Ver site
          </Link>
          <Link
            href="/admin/logout"
            prefetch={false}
            className="admin-nav__item admin-nav__sair"
            onClick={fecharNoMobile}
          >
            Sair do painel
          </Link>
        </div>
      </div>
    </aside>
  )
}
